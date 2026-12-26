// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "أحداث المتصفح والعالم اللي برّه React",
      l: 1,
      n: "هتعمل تفاعل حقيقي: سحب بالماوس وبالصباع، وتنقّل بالأسهم، ولزق من Excel. وهتركّب React جنب كود قديم أو مكتبة مش React.",
      pre: [{ to: "react/انتشار الـ events", why: R`مين بيسمع الحدث، وبأنهي ترتيب` }, { to: "react/useRef", why: R`تمسك عنصر، وتحفظ حاجة من غير رسم` }, { to: "react/useEffect", why: R`توصّل حاجة برّه React، وتفصلها` }],
      goal: [
        R`تعمل سحب شغال بالماوس وبالصباع وبالقلم، ومعاه طريق من غير سحب.`,
        R`تخلّي جدول كامل ياخد وقفة Tab واحدة، والتنقل جواه بالأسهم في الاتجاه الصح.`,
        R`تستقبل لزق من Excel وتحوّله لبيانات، من غير ما تثق في HTML جاي من برّه.`,
        R`تعرض صور مبتحرّكش الصفحة ومبتسيبش علامة مكسورة.`,
        R`تركّب React في صفحة قديمة، وتركّب مكتبة أو custom element جوه React، من غير ما حد يكسر شغل التاني.`
      ],
      projects: [
        { lvl: "صغير", dir: "row-menu", t: R`قايمة أوامر بالزرار اليمين`,
          what: R`طابور انتظار، والزرار اليمين على أي اسم يفتح قايمة أوامر **مكان الماوس**. من درسين «mouse و pointer events» و «keyboard و focus events».
• تلات أوامر: «نادي»، و «خليه آخر الدور»، و «شيله من الدور».
• زرار ⋮ في كل صف بنفس القايمة، للي على الموبايل.
• القايمة متطلعش برّه الشاشة، حتى جنب الحافة.
• الأسهم بتتنقل جواها، و Esc بتقفل.
• لما تقفل، المؤشر يرجع للصف.`,
          done: R`يمين على آخر اسم جنب الحافة: القايمة كلها باينة. بالأسهم وصلت لـ «شيله» ودست Enter: الاسم اختفى والعدد نقص. و Esc رجّعتك لـ ⋮. ودوسة تانية على ⋮ بتقفل. والصفحة لو طويلة: scroll بيقفلها.`,
          ext: R`اكتب أول حرف من الأمر، والمؤشر يروحله. وبعدها أمر جواه قايمة تانية («أجّل ← ساعة / بكرة»): السهم اللي بيفتحها شمال ولا يمين؟`,
          ready: R`المستنيين:

~~~ts src/patients.ts
export type Patient = { id: number; name: string }

export const firstPatients: Patient[] = [
  { id: 1, name: 'سلمى حسن' },
  { id: 2, name: 'كريم علي' },
  { id: 3, name: 'منى فؤاد' },
  { id: 4, name: 'خالد سعيد' },
]
~~~`,
          sol: R`**الشكل النهائي.** يمين على أي اسم، أو ⋮:

~~~react 420 App.tsx
import { useRef, useState, type MouseEvent } from 'react'
import { firstPatients, type Patient } from './patients'
import RowMenu, { type Place } from './RowMenu'
import './App.css'

export default function App() {
  const [patients, setPatients] = useState(firstPatients)
  const [menu, setMenu] = useState<{ patient: Patient; place: Place } | null>(null)
  const [message, setMessage] = useState('')
  const titleRef = useRef<HTMLHeadingElement>(null)

  function handleContextMenu(e: MouseEvent<HTMLLIElement>, patient: Patient) {
    e.preventDefault()
    const opener = e.currentTarget.querySelector('button')!
    setMenu({ patient, place: { x: e.clientX, y: e.clientY, opener } })
  }

  function handleMore(e: MouseEvent<HTMLButtonElement>, patient: Patient) {
    if (menu?.patient.id === patient.id) {
      e.currentTarget.focus()
      return
    }
    const box = e.currentTarget.getBoundingClientRect()
    setMenu({ patient, place: { x: box.left, y: box.bottom, opener: e.currentTarget } })
  }

  function handleLast(patient: Patient) {
    setPatients((all) => [...all.filter((p) => p.id !== patient.id), patient])
    setMessage(patient.name + ' بقى آخر الدور')
  }

  function handleRemove(patient: Patient) {
    setPatients((all) => all.filter((p) => p.id !== patient.id))
    setMessage(patient.name + ' خرج من الدور')
    titleRef.current!.focus()
  }

  return (
    <main className="page">
      <h1 ref={titleRef} tabIndex={-1}>
        الدور ({patients.length})
      </h1>
      <p role="status">{message || 'الزرار اليمين على أي اسم، أو ⋮'}</p>
      <ul className="queue">
        {patients.map((patient) => (
          <li key={patient.id} onContextMenu={(e) => handleContextMenu(e, patient)}>
            <span>{patient.name}</span>
            <button
              type="button"
              aria-label={'أوامر ' + patient.name}
              aria-haspopup="menu"
              aria-expanded={menu?.patient.id === patient.id}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => handleMore(e, patient)}
            >
              ⋮
            </button>
          </li>
        ))}
      </ul>
      {menu && (
        <RowMenu
          label={'أوامر ' + menu.patient.name}
          place={menu.place}
          onClose={() => setMenu(null)}
          commands={[
            { label: 'نادي', onPick: () => setMessage('اتنادى على ' + menu.patient.name) },
            { label: 'خليه آخر الدور', onPick: () => handleLast(menu.patient) },
            { label: 'شيله من الدور', onPick: () => handleRemove(menu.patient) },
          ]}
        />
      )}
    </main>
  )
}
//// RowMenu.tsx
import { useLayoutEffect, useRef, type KeyboardEvent } from 'react'

export type Place = { x: number; y: number; opener: HTMLElement }
type Command = { label: string; onPick: () => void }
type RowMenuProps = { label: string; place: Place; commands: Command[]; onClose: () => void }

export default function RowMenu({ label, place, commands, onClose }: RowMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const menu = menuRef.current!
    const { width, height } = menu.getBoundingClientRect()
    const { clientWidth, clientHeight } = document.documentElement
    menu.style.left = Math.max(8, Math.min(place.x, clientWidth - width - 8)) + 'px'
    menu.style.top = Math.max(8, Math.min(place.y, clientHeight - height - 8)) + 'px'
    menu.querySelector('button')!.focus()

    const close = () => place.opener.focus({ preventScroll: true })
    window.addEventListener('scroll', close, { once: true })
    return () => window.removeEventListener('scroll', close)
  }, [place])

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') place.opener.focus()
    const items = [...e.currentTarget.querySelectorAll('button')]
    const i = items.findIndex((item) => item === document.activeElement)
    const last = items.length - 1
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    items[next].focus()
  }

  return (
    <div
      ref={menuRef}
      className="menu"
      role="menu"
      aria-label={label}
      onKeyDown={handleKeyDown}
      onContextMenu={(e) => e.preventDefault()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onClose()
      }}
    >
      {commands.map((command) => (
        <button
          key={command.label}
          type="button"
          role="menuitem"
          tabIndex={-1}
          onClick={() => {
            place.opener.focus()
            command.onPick()
          }}
        >
          {command.label}
        </button>
      ))}
    </div>
  )
}
//// patients.ts helper
export type Patient = { id: number; name: string }

export const firstPatients: Patient[] = [
  { id: 1, name: 'سلمى حسن' },
  { id: 2, name: 'كريم علي' },
  { id: 3, name: 'منى فؤاد' },
  { id: 4, name: 'خالد سعيد' },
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
.queue { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.queue li { display: flex; gap: 10px; align-items: center; justify-content: space-between; padding: 8px 14px; border: 1px solid #e2d6b8; border-radius: 12px; background: #faf6ec; }
.queue span { min-width: 0; }
.queue button { flex: none; width: 44px; height: 44px; padding: 0; font-size: 22px; line-height: 1; }
.page .menu { position: fixed; z-index: 1; display: grid; min-width: 180px; padding: 6px; border: 1px solid #b9a77f; border-radius: 12px; background: #fff; box-shadow: 0 10px 30px rgb(0 0 0 / 0.2); }
.page .menu button { border: 0; border-radius: 8px; min-height: 44px; text-align: start; }
.page .menu button:hover, .page .menu button:focus { background: #17323a; color: #fff; }
~~~

**ليه كده:**

- **القايمة بتتقاس الأول، وبعدها تتحط:** [[useLayoutEffect]] بيشتغل قبل ما الشاشة تترسم. [[Math.min]] بتمنعها تعدّي الحافة، و [[Math.max]] بتسيب 8 بيكسل من الناحية التانية.
- **[[opener]] في الـ state:** القايمة عارفة هترجّع المؤشر لمين، سواء اتفتحت من الصف أو من ⋮.
- **القفل في مكان واحد:** [[onBlur]]. المؤشر خرج من القايمة؟ اقفل. فـ Esc والاختيار بينقلوا المؤشر بس، والقفل بييجي لوحده.
- **scroll بيقفلها:** القايمة ثابتة على الشاشة، والصفوف بتتحرك تحتها. لو فضلت مفتوحة، هتقف جنب مريض تاني والأمر هيتنفّذ على الأول. رجوع المؤشر لـ ⋮ بيقفلها، و [[preventScroll]] عشان الصفحة متنطش مكانها.
- **«شيله» شال الصف، و ⋮ بتاعه راح معاه:** المؤشر بيروح للعنوان.
- **[[tabIndex={-1}]] على الأوامر:** التنقل جوه القايمة بالأسهم، و Tab بتخرج منها.
- **[[onMouseDown]] بـ [[preventDefault]] على ⋮:** بتمنع المؤشر ينتقل مع نزول الزرار، فالـ click يلاقي القايمة لسه مفتوحة ويقفلها.

**الغلطات اللي هتقابلك:** من غير [[onMouseDown]]: الدوسة التانية على ⋮ بتقفل القايمة وتفتحها في نفس اللحظة. و [[left: e.clientX]] على طول: على شاشة 390 القايمة وصلت لـ 554. و [[onClose()]] لوحدها مع Esc: المؤشر راح على [[<body>]].

**اتجرّب** في Chrome مع StrictMode: بالماوس، و Shift+F10، والأسهم من الأول للآخر، ويمين على صف والقايمة مفتوحة على غيره. وعلى 320 × 420 القايمة كلها باينة.` },
        { lvl: "صغير", dir: "phone-paste", t: R`رقم الموبايل بينضف لوحده`,
          what: R`خانة موبايل بتنضّف الرقم لوحدها، مهما كان منسوخ منين. من درس «drag و clipboard».
• تاخد أي واحد من دول: [[+20 100 123 4567]]، و [[٠١٠٠-١٢٣-٤٥٦٧]]، و «سلمى 0100 123 4567 بعد العصر».
• تكتب [[01001234567]]، وتقول خدته منين.
• حروف مبتبانش بتتنسخ مع الرقم: متوقّعش الخانة.
• كلام مفيهوش رقم يتلزق عادي.`,
          done: R`الخمس سطور اللي في الصفحة بيدّوا رقم سليم من ١١ رقم. وكلام من غير رقم بيتلزق عادي. ورقم ناقص: رسالة. ورقم قومي من ١٤ رقم: مش موبايل. و ١٤ اختبار خضرا.`,
          ext: R`رسالة فيها رقمين: اعرض الاتنين والمستخدم يختار. وبعدها زوّد السحب: ظلّل سطر واسحبه على الخانة. كام سطر من [[handlePaste]] هينفع زي ما هو؟`,
          ready: R`السطور اللي هتجرّب بيها. الرابع فيه حروف مبتبانش، فانسخه زي ما هو:

~~~ts src/samples.ts
export const samples = [
  '+20 100 123 4567',
  '٠١٠٠-١٢٣-٤٥٦٧',
  'سلمى حسن 0100 123 4567 بعد العصر',
  '\u202a+20 111 222\u200e3344\u202c',
  '0020 (0)122 333 4455',
]
~~~`,
          sol: R`**الشكل النهائي.** دوس على سطر من اللي تحت (بيتحدد كله)، وانسخه، والزقه فوق:

~~~react 460 App.tsx
import { useState, type SubmitEvent } from 'react'
import { findPhone } from './phone'
import PhoneField from './PhoneField'
import { samples } from './samples'
import './App.css'

export default function App() {
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const clean = findPhone(phone)
    setResult(clean === null ? 'الرقم ده مش موبايل مصري كامل' : 'هنكلمك على ' + clean)
  }

  return (
    <main className="page">
      <h1>رقم المريض</h1>
      <form onSubmit={handleSubmit}>
        <PhoneField value={phone} onValueChange={setPhone} />
        <button className="strong">احفظ</button>
      </form>
      <p role="status">{result}</p>
      <h2>انسخ من هنا وجرّب</h2>
      <ul className="samples">
        {samples.map((sample) => (
          <li key={sample}>
            <bdi>{sample}</bdi>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// PhoneField.tsx
import { useId, useState, type ClipboardEvent } from 'react'
import { findPhone, toPlain } from './phone'

type PhoneFieldProps = { value: string; onValueChange: (value: string) => void }

export default function PhoneField({ value, onValueChange }: PhoneFieldProps) {
  const id = useId()
  const [pasted, setPasted] = useState('')

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData('text/plain')
    const phone = findPhone(text)
    if (phone === null) return
    e.preventDefault()
    onValueChange(phone)
    setPasted(phone === text ? '' : text.trim())
  }

  return (
    <div className="field">
      <label htmlFor={id}>الموبايل</label>
      <input
        id={id}
        type="tel"
        dir="ltr"
        autoComplete="tel"
        aria-describedby={id + '-note'}
        value={value}
        onPaste={handlePaste}
        onChange={(e) => {
          onValueChange(toPlain(e.target.value).replace(/[^\d+\s-]/g, ''))
          setPasted('')
        }}
      />
      <p id={id + '-note'} role="status">
        {pasted ? 'خدنا الرقم من: «' + pasted.slice(0, 60) + '»' : 'اكتبه، أو الزق أي كلام فيه الرقم'}
      </p>
    </div>
  )
}
//// phone.ts
const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export function toPlain(text: string) {
  return text.replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
}

export function findPhone(text: string) {
  const joined = toPlain(text).replace(/[^\d+\p{L}]/gu, '')
  const match = joined.match(/(?<!\d)(?:(?:\+|00)?20)?0?(1[0125]\d{8})(?!\d)/)
  return match ? '0' + match[1] : null
}
//// samples.ts helper
export const samples = [
  '+20 100 123 4567',
  '٠١٠٠-١٢٣-٤٥٦٧',
  'سلمى حسن 0100 123 4567 بعد العصر',
  '\u202a+20 111 222\u200e3344\u202c',
  '0020 (0)122 333 4455',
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
.page form { display: flex; flex-wrap: wrap; gap: 10px; align-items: start; }
.field { flex: 1 1 240px; display: grid; gap: 4px; }
.field label { font-weight: 700; }
.field input { width: 100%; min-height: 44px; text-align: right; }
.field p { margin: 0; min-height: 26px; font-size: 14px; }
.page form button { min-height: 44px; margin-top: 30px; }
.samples { margin: 8px 0 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.samples li { padding: 8px 14px; border-radius: 10px; background: #faf6ec; user-select: all; }
~~~

**الاختبارات.** الأدوات نزلت في «ابدأ إزاي»، و [[vite.config.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library»:

~~~ts src/phone.test.ts
import { expect, it } from 'vitest'
import { findPhone } from './phone'

it.each([
  ['+20 100 123 4567', '01001234567'],
  ['٠١٠٠-١٢٣-٤٥٦٧', '01001234567'],
  ['سلمى حسن 0100 123 4567 بعد العصر', '01001234567'],
  ['\u202a+20 111 222\u200e3344\u202c', '01112223344'],
  ['0020 (0)122 333 4455', '01223334455'],
  ['1001234567', '01001234567'],
  ['201001234567', '01001234567'],
])('%s', (text, phone) => {
  expect(findPhone(text)).toBe(phone)
})

it.each(['', 'بعد العصر', '0100 123 456', '0100 123 45678', '02 2345 6789', '29001011234567', '501001234567'])(
  'مش موبايل: %s',
  (text) => {
    expect(findPhone(text)).toBeNull()
  },
)
~~~

~~~powershell
npm test -- --run
~~~

لازم تشوف [[14 passed]].

**ليه كده:**

- **بنشيل كل حاجة مش رقم ولا حرف ولا +:** [[\p{L}]] يعني «حرف بأي لغة». الحروف اللي مبتبانش (بتحدد اتجاه الكلام) مش حروف، فبتروح مع الشرط والمسافات من غير ما تعدّهم.
- **والحروف بتفضل:** عشان «شقة 5 ت 0100…» ميبقاش رقم واحد طويل.
- **[[(?!\d)]] و [[(?<!\d)]]:** مفيش رقم بعده، ومفيش رقم قبله. من غيرهم [[29001011234567]] (رقم قومي) كان هيطلع منه [[01011234567]]، وده موبايل حد تاني.
- **[[findPhone]] برّه الـ component:** فاتجرّبت من غير متصفح، واستخدمناها في اللزق وفي الحفظ.
- **مش لاقي رقم؟ [[return]] قبل [[preventDefault]]:** والمتصفح يلزق عادي.
- **[[dir="ltr"]]:** الـ [[+]] بتفضل في الأول.

**الغلطات اللي هتقابلك:** [[replace(/[\s().-]/g, '')]]: بتبان شغالة، وبتفشل مع السطر الرابع. و [[type="number"]]: بيشيل الصفر اللي في الأول.

**وحاجة خسرناها:** Ctrl+Z بعد لزق نضيف مبترجّعش القديم، لأن الكود هو اللي كتب، مش المتصفح. عشان كده السطر اللي تحت الخانة بيقول الرقم جه منين.

**اتجرّب** في Chrome: الخمس سطور بحدث لزق مصنوع، وكتابة عربي وحروف مع بعض، وكلام من ٩٢ حرف على 320 من غير scroll بالعرض.` },
        { lvl: "متوسط", dir: "slots-grid", t: R`جدول مواعيد من غير ماوس`,
          what: R`جدول لتلات دكاترة وخمس مواعيد، وموظف الاستقبال بيشتغل بالكيبورد بس. من درس «keyboard و focus events».
• الأسهم بتتنقل بين المواعيد، و Tab بتقف مرة واحدة على الجدول.
• Enter بتفتح خانة الاسم **في نفس المكان**، و Enter تاني بيحفظ.
• Esc بيرجع من غير حفظ، و Delete بيلغي الحجز.
• المؤشر ميضعش ولا مرة بين الزرار والخانة.`,
          done: R`سيب الماوس. Tab، وسهم شمال، و Enter، واسم، و Enter: اتحجز، والمؤشر على نفس الميعاد. احجز ٣ ورا بعض كده. وافتح خانة، واكتب نص اسم، وروح لتاب تاني وارجع: الاسم والمؤشر مكانهم. و ٥ اختبارات خضرا.`,
          ext: R`ابدأ الكتابة من غير Enter، زي Excel: أول حرف يفتح الخانة ويتكتب فيها. وخلّي بالك من العربي والياباني. وبعدها Ctrl+C و Ctrl+V من خانة لخانة.`,
          ready: R`الدكاترة والمواعيد:

~~~ts src/schedule.ts
export const doctors = ['د. سلمى', 'د. كريم', 'د. منى']
export const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

// المفتاح: رقم الصف، وبعده رقم العمود
export const firstBookings: Record<string, string> = { '0-1': 'خالد سعيد', '2-3': 'هدى مراد' }
~~~`,
          sol: R`**الشكل النهائي.** Tab، وبعدها الأسهم و Enter:

~~~react 380 App.tsx
import { useState } from 'react'
import { doctors, firstBookings, hours } from './schedule'
import SlotsGrid, { type Bookings } from './SlotsGrid'
import './App.css'

export default function App() {
  const [bookings, setBookings] = useState<Bookings>(firstBookings)
  const taken = Object.values(bookings).filter((name) => name !== '').length

  function handleBook(key: string, name: string) {
    setBookings((all) => ({ ...all, [key]: name }))
  }

  return (
    <main className="page">
      <h1>مواعيد بكرة</h1>
      <p role="status">
        محجوز {taken} من {doctors.length * hours.length}
      </p>
      <SlotsGrid bookings={bookings} onBook={handleBook} />
      <p className="help">الأسهم للتنقل، و Enter للحجز، و Delete للإلغاء، و Esc للرجوع.</p>
    </main>
  )
}
//// SlotsGrid.tsx
import { useRef, useState, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import Slot from './Slot'
import { doctors, hours } from './schedule'

export type Bookings = Record<string, string>
type SlotsGridProps = { bookings: Bookings; onBook: (key: string, name: string) => void }

export default function SlotsGrid({ bookings, onBook }: SlotsGridProps) {
  const tableRef = useRef<HTMLTableElement>(null)
  const [active, setActive] = useState('0-0')
  const [editing, setEditing] = useState<string | null>(null)

  function focusSlot(key: string) {
    tableRef.current!.querySelector<HTMLButtonElement>('[data-key="' + key + '"]')?.focus()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTableElement>) {
    if (!(e.target instanceof HTMLButtonElement) || e.altKey || e.ctrlKey || e.metaKey) return
    const [row, col] = active.split('-').map(Number)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    if (e.key === 'Delete' && bookings[active]) onBook(active, '')
    const next = {
      ArrowDown: [row + 1, col],
      ArrowUp: [row - 1, col],
      ArrowRight: [row, col + step],
      ArrowLeft: [row, col - step],
      Home: [row, 0],
      End: [row, hours.length - 1],
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    focusSlot(next.join('-'))
  }

  function handleHeldEnter(e: KeyboardEvent<HTMLTableElement>) {
    if (e.key !== 'Enter' || !e.repeat) return
    e.preventDefault()
    e.stopPropagation()
  }

  function handleDone(key: string, name: string | null) {
    if (name !== null) onBook(key, name)
    flushSync(() => setEditing(null))
    focusSlot(key)
  }

  return (
    <div className="scroll">
      <table
        ref={tableRef}
        role="grid"
        aria-label="مواعيد بكرة"
        onKeyDownCapture={handleHeldEnter}
        onKeyDown={handleKeyDown}
      >
        <thead>
          <tr>
            <td></td>
            {hours.map((hour) => (
              <th key={hour} scope="col">
                {hour}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor, row) => (
            <tr key={doctor}>
              <th scope="row">{doctor}</th>
              {hours.map((hour, col) => {
                const key = row + '-' + col
                return (
                  <td key={hour}>
                    <Slot
                      slotKey={key}
                      label={doctor + ' ' + hour}
                      name={bookings[key] ?? ''}
                      isActive={key === active}
                      isEditing={key === editing}
                      onActive={() => setActive(key)}
                      onEdit={() => setEditing(key)}
                      onDone={(name) => handleDone(key, name)}
                      onLeave={(name) => {
                        onBook(key, name)
                        setEditing(null)
                      }}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
//// Slot.tsx
import { useState } from 'react'

type SlotProps = {
  slotKey: string
  label: string
  name: string
  isActive: boolean
  isEditing: boolean
  onActive: () => void
  onEdit: () => void
  onDone: (name: string | null) => void
  onLeave: (name: string) => void
}

export default function Slot({ slotKey, label, name, isActive, isEditing, ...on }: SlotProps) {
  if (isEditing) return <NameInput label={label} name={name} onDone={on.onDone} onLeave={on.onLeave} />

  return (
    <button
      type="button"
      data-key={slotKey}
      className={name ? 'slot taken' : 'slot'}
      aria-label={label + (name ? '، محجوز: ' + name : '، فاضي')}
      tabIndex={isActive ? 0 : -1}
      onFocus={on.onActive}
      onClick={on.onEdit}
    >
      {name || '+'}
    </button>
  )
}

type NameInputProps = Pick<SlotProps, 'label' | 'name' | 'onDone' | 'onLeave'>

function NameInput({ label, name, onDone, onLeave }: NameInputProps) {
  const [draft, setDraft] = useState(name)

  return (
    <input
      autoFocus
      className="slot"
      aria-label={'اسم المريض، ' + label}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return
        if (e.key === 'Enter') {
          e.preventDefault()
          onDone(draft.trim())
        }
        if (e.key === 'Escape') onDone(null)
      }}
      onBlur={() => {
        if (document.hasFocus()) onLeave(draft.trim())
      }}
    />
  )
}
//// schedule.ts helper
export const doctors = ['د. سلمى', 'د. كريم', 'د. منى']
export const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

// المفتاح: رقم الصف، وبعده رقم العمود
export const firstBookings: Record<string, string> = { '0-1': 'خالد سعيد', '2-3': 'هدى مراد' }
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
.page { max-width: 760px; }
.scroll { overflow-x: auto; padding: 4px; }
.page table { border-collapse: separate; border-spacing: 6px; }
.page th { padding: 4px 8px; white-space: nowrap; }
.page .slot { width: 104px; height: 44px; padding: 0 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.page .taken { background: #cfe8e2; border-color: #0b7a6f; font-weight: 700; }
.help { font-size: 14px; }
~~~

**الاختبارات.** زي مشروع «confirm-dialog»: [[vite.config.ts]]، و [[src/test/setup.ts]]:

~~~ts src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)
~~~

~~~tsx src/App.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from './App'

const slot = (name: RegExp) => screen.getByRole('button', { name })

function open() {
  document.documentElement.style.direction = 'rtl'
  render(<App />)
  return userEvent.setup()
}

it('Tab بتقف مرة واحدة على الجدول', async () => {
  const user = open()
  await user.tab()
  expect(slot(/سلمى 4:00/)).toHaveFocus()
  await user.tab()
  expect(document.body).toHaveFocus()
})

it('السهم الشمال للميعاد اللي بعده، ومبيخرجش من الحافة', async () => {
  const user = open()
  await user.tab()
  await user.keyboard('{ArrowRight}{ArrowUp}')
  expect(slot(/سلمى 4:00/)).toHaveFocus()
  await user.keyboard('{ArrowLeft}{ArrowDown}')
  expect(slot(/كريم 4:30/)).toHaveFocus()
})

it('Enter بيحجز، والمؤشر بيرجع للخانة', async () => {
  const user = open()
  await user.tab()
  await user.keyboard('{Enter}ليلى{Enter}')
  expect(slot(/سلمى 4:00، محجوز: ليلى/)).toHaveFocus()
  expect(screen.getByRole('status')).toHaveTextContent('محجوز 3 من 15')
})

it('إيدك طوّلت على Enter: الخانة بتفتح مرة وتفضل مفتوحة', async () => {
  const user = open()
  await user.tab()
  await user.keyboard('{Enter}')
  const input = screen.getByRole('textbox')
  for (let i = 0; i < 3; i++) fireEvent.keyDown(input, { key: 'Enter', repeat: true })
  expect(input).toHaveFocus()
  expect(screen.getByRole('status')).toHaveTextContent('محجوز 2 من 15')
})

it('Esc بيرجع من غير حجز، و Delete بيلغي', async () => {
  const user = open()
  await user.tab()
  await user.keyboard('{Enter}ليلى{Escape}')
  expect(slot(/سلمى 4:00، فاضي/)).toHaveFocus()
  await user.keyboard('{ArrowLeft}{Delete}')
  expect(slot(/سلمى 4:30، فاضي/)).toHaveFocus()
})
~~~

~~~powershell
npm test -- --run
~~~

لازم تشوف [[5 passed]].

**ليه كده:**

- **[[active]] و [[editing]] اتنين:** مين عليه المؤشر، ومين مفتوح للكتابة. الأولى بتفضل لما التانية ترجع [[null]].
- **[[flushSync]] في [[handleDone]]:** الزرار مش موجود طول ما الخانة مفتوحة. لازم React يرسمه **دلوقتي**، عشان السطر اللي بعده يلاقيه ويديله المؤشر.
- **[[e.preventDefault()]] مع Enter:** المؤشر بيتنقل للزرار في نص الدوسة، فالمتصفح يكمّل نفس الـ Enter عليه، ويفتح الخانة تاني.
- **[[instanceof HTMLButtonElement]]:** أحداث الخانة بتطلع للجدول كمان. من غير الشرط، سهم وانت بتكتب بينطّك لميعاد تاني، و Delete على حرف بيلغي الحجز كله.
- **[[isComposing]] و 229:** اسم بالياباني ميتحفظش نصه.
- **[[handleHeldEnter]]:** إيدك طوّلت على Enter؟ من غيرها الخانة بتفتح وتقفل وتفتح. [[onKeyDownCapture]] بتسمع وهي نازلة، قبل ما الخانة تسمع.
- **[[document.hasFocus()]] في [[onBlur]]:** راح لتاب تاني يجيب الاسم من واتساب؟ ده [[blur]] كمان، بس الصفحة كلها هي اللي سابها. منحفظش نص اسم.
- **[[Pick<SlotProps, …>]]:** الأنواع الأربعة دي من [[SlotProps]]، من غير ما تكتبها تاني.
- **[[onLeave]] مش [[onDone]]:** داس بالماوس على ميعاد تاني؟ احفظ، ومتخطفش المؤشر منه.
- **[[aria-label]] فيه الدكتور والميعاد والحالة:** قارئ الشاشة مش شايف رأس الجدول.

**الغلطات اللي هتقابلك:** [[setEditing(null)]] من غير [[flushSync]]: المؤشر على [[<body>]]، والأسهم ماتت. و Enter من غير [[preventDefault]]: الخانة بتقفل وتفتح، وبتفتكر إنها مقفلتش أصلًا.

**اتجرّب.** الاختبارات ٥ من ٥، وكل كسر وقّع اللي بيحرسه. وفي Chrome بالكيبورد: Tab بتقف مرة، و Esc مبتحفظش، وحجز وإلغاء من غير ماوس. وعلى 320 الجدول بس هو اللي بيعمل scroll، والخانة اللي عليها المؤشر بتبان.` },
        { lvl: "متوسط", dir: "paste-schedule", t: R`كشف كامل من Excel`,
          what: R`العيادة بتستلم كشف بكرة في Excel: اسم، وموبايل، وميعاد. الموظف ينسخ الصفوف ويلزقها هنا، ويراجعها قبل ما تتضاف. من درس «drag و clipboard».
• كل صف يظهر وجنبه «سليم» أو السبب.
• الصف يتصلّح في مكانه، والسبب يتغيّر في لحظتها.
• Excel بيشيل الصفر اللي في أول الموبايل: رجّعه.
• الميعاد بييجي [[4:30:00 PM]]: خليه [[4:30]].
• صفين على نفس الميعاد: التاني يتقال عليه «متكرر».
• «ضيف السليم» بتضيف السليم بس، والباقي يفضل.`,
          done: R`لزقت خمس صفوف بعنوان: خمسة في المراجعة، والعنوان اتساب، والصفر رجع. صلّحت ميعاد: بقى «سليم» في لحظتها. كتبت موبايل بمسافات وخرجت من الخانة: اتنضف. «ضيف السليم» أضافهم، والباقي مستني. و ٨ اختبارات خضرا.`,
          ext: R`اكتب في Excel خانة فيها سطرين (Alt+Enter) والزقها: هتكسر الـ [[split]]. النص جاي شكله إيه؟ وبعدها قارن بمكتبة CSV زي Papa Parse.`,
          ready: R`الكشف. الصقه في Excel أو Google Sheets، وبعدها انسخ الخانات من هناك (أو انسخه من هنا على طول، بين الأعمدة Tab):

~~~text rows.txt
الاسم	الموبايل	الميعاد
سلمى حسن	1001112223	4:30:00 PM
كريم علي	1112223334	4:00
منى فؤاد	100111	5:00
هدى مراد	01001112225	17:30
ليلى سمير	01001112226	4:30
~~~

و [[phone.ts]] من مشروع «phone-paste». معملتوش؟ ده:

~~~ts src/phone.ts
const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export function toPlain(text: string) {
  return text.replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
}

export function findPhone(text: string) {
  const joined = toPlain(text).replace(/[^\d+\p{L}]/gu, '')
  const match = joined.match(/(?<!\d)(?:(?:\+|00)?20)?0?(1[0125]\d{8})(?!\d)/)
  return match ? '0' + match[1] : null
}
~~~`,
          sol: R`**الشكل النهائي.** انسخ الكشف من «ملفات جاهزة»، والزقه:

~~~react 560 App.tsx
import { useRef, useState, type ClipboardEvent } from 'react'
import { parseRows, problemOf, type Row } from './parse'
import Review from './Review'
import './App.css'

export default function App() {
  const [booked, setBooked] = useState<Row[]>([{ id: 0, name: 'خالد سعيد', phone: '01001234567', hour: '4:00' }])
  const [rows, setRows] = useState<Row[]>([])
  const [message, setMessage] = useState('')
  const pasteRef = useRef<HTMLTextAreaElement>(null)
  const bookedRef = useRef<HTMLHeadingElement>(null)

  function handlePaste(e: ClipboardEvent<HTMLTextAreaElement>) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const added = parseRows(text)
    setRows([...rows, ...added])
    setMessage('وصل ' + added.length + ' صفوف. راجعهم')
  }

  function handleChange(id: number, change: Partial<Row>) {
    setRows(rows.map((row) => (row.id === id ? { ...row, ...change } : row)))
  }

  function handleRemove(id: number) {
    setRows(rows.filter((row) => row.id !== id))
    pasteRef.current!.focus()
  }

  function handleAdd() {
    const good = rows.filter((row) => problemOf(row, rows, booked) === '')
    setBooked([...booked, ...good])
    setRows(rows.filter((row) => !good.includes(row)))
    setMessage('اتضاف ' + good.length)
    bookedRef.current!.focus()
  }

  return (
    <main className="page">
      <h1>كشف بكرة</h1>
      <label className="paste">
        الزق الصفوف من Excel هنا
        <textarea ref={pasteRef} rows={2} onPaste={handlePaste} />
      </label>
      <p role="status">{message}</p>
      {rows.length > 0 && (
        <Review rows={rows} booked={booked} onChange={handleChange} onRemove={handleRemove} onAdd={handleAdd} />
      )}
      <h2 ref={bookedRef} tabIndex={-1}>
        المحجوز ({booked.length})
      </h2>
      <ul className="booked">
        {[...booked]
          .sort((a, b) => a.hour.localeCompare(b.hour))
          .map((row) => (
            <li key={row.id}>
              <b>{row.hour}</b> {row.name} <span dir="ltr">{row.phone}</span>
            </li>
          ))}
      </ul>
    </main>
  )
}
//// Review.tsx
import { cleanHour, problemOf, type Row } from './parse'
import { findPhone } from './phone'

type ReviewProps = {
  rows: Row[]
  booked: Row[]
  onChange: (id: number, change: Partial<Row>) => void
  onRemove: (id: number) => void
  onAdd: () => void
}

export default function Review({ rows, booked, onChange, onRemove, onAdd }: ReviewProps) {
  const problems = rows.map((row) => problemOf(row, rows, booked))
  const good = problems.filter((problem) => problem === '').length

  return (
    <section aria-label="مراجعة الصفوف">
      <ul className="rows">
        {rows.map((row, i) => (
          <li key={row.id} className={problems[i] ? 'wrong' : undefined}>
            <input
              aria-label={'اسم الصف ' + (i + 1)}
              value={row.name}
              onChange={(e) => onChange(row.id, { name: e.target.value })}
            />
            <input
              aria-label={'موبايل الصف ' + (i + 1)}
              dir="ltr"
              value={row.phone}
              onChange={(e) => onChange(row.id, { phone: e.target.value })}
              onBlur={() => onChange(row.id, { phone: findPhone(row.phone) ?? row.phone })}
            />
            <input
              aria-label={'ميعاد الصف ' + (i + 1)}
              dir="ltr"
              value={row.hour}
              onChange={(e) => onChange(row.id, { hour: e.target.value })}
              onBlur={() => onChange(row.id, { hour: cleanHour(row.hour) })}
            />
            <span>{problems[i] || 'سليم'}</span>
            <button type="button" aria-label={'شيل الصف ' + (i + 1)} onClick={() => onRemove(row.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="strong" disabled={good === 0} onClick={onAdd}>
        ضيف السليم ({good} من {rows.length})
      </button>
    </section>
  )
}
//// parse.ts
import { toPlain, findPhone } from './phone'

export type Row = { id: number; name: string; phone: string; hour: string }

export const hours = ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30']
let nextId = 1

export function cleanHour(text: string) {
  const match = toPlain(text)
    .trim()
    .match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(?:PM|م)?$/i)
  if (!match) return text.trim()
  const hour = Number(match[1])
  return (hour > 12 ? hour - 12 : hour) + ':' + match[2]
}

export function parseRows(text: string): Row[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '')
  const cells = lines.map((line) => line.split('\t').map((cell) => cell.trim()))
  if (cells[0]?.[1] && !/\d/.test(toPlain(cells[0].join('')))) cells.shift()
  return cells.map(([name = '', phone = '', hour = '']) => ({
    id: nextId++,
    name,
    phone: findPhone(phone) ?? phone,
    hour: cleanHour(hour),
  }))
}

function problemAlone(row: Row, booked: Row[]) {
  if (row.name === '') return 'الاسم ناقص'
  if (findPhone(row.phone) !== row.phone) return 'الموبايل مش كامل'
  if (!hours.includes(row.hour)) return 'مفيش ميعاد كده'
  if (booked.some((b) => b.hour === row.hour)) return 'الميعاد محجوز'
  return ''
}

export function problemOf(row: Row, rows: Row[], booked: Row[]) {
  const own = problemAlone(row, booked)
  if (own !== '') return own
  const first = rows.find((r) => r.hour === row.hour && problemAlone(r, booked) === '')!
  return first === row ? '' : 'متكرر مع ' + first.name
}
//// phone.ts helper
const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export function toPlain(text: string) {
  return text.replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
}

export function findPhone(text: string) {
  const joined = toPlain(text).replace(/[^\d+\p{L}]/gu, '')
  const match = joined.match(/(?<!\d)(?:(?:\+|00)?20)?0?(1[0125]\d{8})(?!\d)/)
  return match ? '0' + match[1] : null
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
.page { max-width: 760px; }
.paste { display: grid; gap: 6px; font-weight: 700; }
.paste textarea { font: inherit; box-sizing: border-box; width: 100%; padding: 8px 12px; border: 2px dashed #0b7a6f; border-radius: 12px; }
.rows, .booked { list-style: none; margin: 0 0 12px; padding: 0; display: grid; gap: 8px; }
.rows li { display: grid; grid-template-columns: 1fr 1fr 80px 130px 40px; gap: 6px; align-items: center; padding: 8px; border: 1px solid #0b7a6f; border-radius: 12px; }
.rows input { width: 100%; min-width: 0; }
.rows .wrong { border-color: #b3261e; background: #fdf1ef; }
.rows .wrong span { color: #b3261e; font-weight: 700; }
.rows button { padding: 6px 0; }
.page h2 { margin: 24px 0 8px; }
.booked li { padding: 8px 14px; border-radius: 10px; background: #faf6ec; }
@media (max-width: 560px) { .rows li { grid-template-columns: 1fr 1fr; } }
~~~

**الاختبارات.** زي مشروع «slots-grid»: [[vite.config.ts]]، و [[src/test/setup.ts]]:

~~~ts src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)
~~~

~~~ts src/parse.test.ts
import { expect, it } from 'vitest'
import { parseRows, problemOf } from './parse'

const clean = (text: string) => parseRows(text).map(({ name, phone, hour }) => [name, phone, hour].join(' | '))

it('الصفر اللي Excel شاله بيرجع، والعنوان بيتساب', () => {
  expect(clean('الاسم\tالموبايل\tالميعاد\r\nسلمى\t1001112223\t4:30:00 PM\r\n')).toEqual(['سلمى | 01001112223 | 4:30'])
})

it('سطور فاضية، وخانة ناقصة، ونظام 24', () => {
  expect(clean('كريم\t٠١١١٢٢٢٣٣٣٤\t17:00\r\n\r\nمنى\t\t')).toEqual(['كريم | 01112223334 | 5:00', 'منى |  | '])
})

it('أول صف ناقص مش عنوان: بيفضل للمراجعة', () => {
  expect(clean('منى\t\t\nكريم\t01112223334\t5:00')).toEqual(['منى |  | ', 'كريم | 01112223334 | 5:00'])
})

it('الصف البايظ مبيحجزش الميعاد من اللي بعده', () => {
  const rows = parseRows('سلمى\t0100\t4:30\nكريم\t01001112224\t4:30')
  expect(rows.map((row) => problemOf(row, rows, []))).toEqual(['الموبايل مش كامل', ''])
})

it('كل صف وسببه', () => {
  const rows = parseRows(
    'سلمى\t01001112223\t4:30\nكريم\t01001112224\t4:30\nمنى\t0100\t5:00\nهدى\t01001112225\t9:00\n\t01001112226\t6:00',
  )
  const booked = parseRows('خالد\t01001234567\t4:00')
  expect(rows.map((row) => problemOf(row, rows, booked))).toEqual([
    '',
    'متكرر مع سلمى',
    'الموبايل مش كامل',
    'مفيش ميعاد كده',
    'الاسم ناقص',
  ])
})
~~~

~~~tsx src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from './App'

it('لزق، وتصليح، وإضافة السليم بس', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('textbox', { name: /الزق/ }))
  await user.paste('سلمى\t1001112223\t4:30\r\nكريم\t1001112224\t4:00\r\n')
  expect(screen.getByText('الميعاد محجوز')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'ضيف السليم (1 من 2)' }))
  const hour = screen.getByRole('textbox', { name: 'ميعاد الصف 1' })
  await user.clear(hour)
  await user.type(hour, '5:00')
  await user.click(screen.getByRole('button', { name: 'ضيف السليم (1 من 1)' }))
  expect(screen.getByRole('heading', { name: 'المحجوز (3)' })).toBeInTheDocument()
})

it('اللي بتكتبه بإيدك بيتنضف لما تخرج من الخانة', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('textbox', { name: /الزق/ }))
  await user.paste('سلمى\t100\t9:00\r\n')
  const phone = screen.getByRole('textbox', { name: 'موبايل الصف 1' })
  await user.clear(phone)
  await user.type(phone, '0100 111 2223')
  const hour = screen.getByRole('textbox', { name: 'ميعاد الصف 1' })
  await user.clear(hour)
  await user.type(hour, '٥:٠٠')
  await user.tab()
  expect(phone).toHaveValue('01001112223')
  expect(hour).toHaveValue('5:00')
  expect(screen.getByText('سليم')).toBeInTheDocument()
})

it('كلمة عادية بتتلزق في الخانة', async () => {
  const user = userEvent.setup()
  render(<App />)
  const box = screen.getByRole('textbox', { name: /الزق/ })
  await user.click(box)
  await user.paste('ملحوظة')
  expect(box).toHaveValue('ملحوظة')
})
~~~

~~~powershell
npm test -- --run
~~~

لازم تشوف [[8 passed]].

**ليه كده:**

- **السبب مش محفوظ في الـ state:** [[problemOf]] بتتحسب مع كل render. صلّحت ميعاد صف؟ اللي كان «متكرر» معاه بيتصلّح لوحده.
- **[[id]] من عندك لكل صف، مش رقمه:** الصفوف بتتشال من النص، والخانة اللي بتكتب فيها لازم تفضل هي.
- **[[findPhone(row.phone) !== row.phone]]:** نفس الدالة بتنضّف وبتفحص. الرقم سليم لو تنضيفه مغيّرش فيه حاجة.
- **وبتنضّف مرتين:** وقت اللزق، ولما تخرج من الخانة ([[onBlur]]). اللي بيصلّح بإيده بيكتب مسافات وأرقام عربي هو كمان.
- **أول سطر عنوان لو خانة الموبايل فيها كلام، ومفيش ولا رقم في السطر.** مريض باسمه بس؟ بيفضل للمراجعة.
- **«متكرر» على التاني بس:** والأول لازم يكون سليم. صف موبايله ناقص مبيحجزش الميعاد من اللي بعده.
- **المؤشر:** بعد «ضيف» بيروح لعنوان المحجوز، وبعد × بيرجع لخانة اللزق. الزرار اللي كان عليه اتشال أو اتقفل.

**الغلطات اللي هتقابلك:** تحفظ [[problem]] جوه الصف وقت اللزق: بتصلّح، والسبب القديم لسه مكتوب. و «ضيف الكل» من غير مراجعة: حجزين الساعة 4:30. وتنضيف في المتصفح بس: السيرفر لازم يفحص هو كمان.

**اتجرّب.** الاختبارات ٨ من ٨، وكل كسر وقّع اللي بيحرسه. وفي Chrome بنص بشكل Excel (بحدث لزق مصنوع، مش من Excel نفسه): دوبل كليك على «ضيف» مضافش مرتين، واسم من ٤٠ حرف على 320 من غير scroll بالعرض.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: لوحة مواعيد بالسحب وبالكيبورد`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. شاشة الاستقبال هتزيد لوحة «مواعيد النهارده»: صف لكل ساعة شغل، والحجز يتنقل لميعاده.
• **بالسحب:** الصفوف الفاضية بس تنوّر وتستقبل. كلمة متظللة، أو كارت من فرع تاني، مينزلوش.
• **ومن غير سحب:** زرار «انقل»، وبعده «هنا» عند الميعاد. بالماوس، أو بالصباع، أو بالأسهم و Enter. و Esc بترجّع.
• **المؤشر ميضيعش:** بعد النقل يقف على الحجز في مكانه الجديد.
• **حجز واحد في الساعة،** والمشغول ميستقبلش.
• **الصفحة ثابتة:** ولا صف يتحرك من مكانه لما السحب يبدأ.
• **اللوحة والطابور قايمة واحدة:** الحجز الجديد ينزل في «من غير ميعاد»، والملغي يختفي، واللي اتنادى يفضل في ميعاده «جوه دلوقتي».`,
          done: R`افتح شاشة الاستقبال، واسحب كريم لـ «5 العصر»: نزل، والرسالة قالت ميعاده. اسحبه على ميعاد سلمى: رجع مكانه. امسك سلمى وسيبها في مكانها: لسه ١٠. دلوقتي سيب الماوس: قف على «انقل كريم»، ودوس Enter، وبعدها السهم لتحت مرتين، و Enter: اتنقل، والمؤشر لسه عليه. دوس Enter تاني وبعدها Esc: مكانه. دوس «انقل» عند سلمى، وبعدها «نادي اللي بعده»: «الحجز ده اتنادى أو اتلغى»، والصفوف طفت. وفي صالون ورد انقل منة لـ «5 العصر»، وارجع لعيادة النخيل: مفيش حاجة اتغيرت. و [[npm run check]] أخضر.`,
          ext: R`«صبغة» بتاخد ساعتين: خلّي [[moveTo]] ترفض الميعاد لو الساعة اللي بعده مشغولة، والصف التاني يبان محجوز. المدة موجودة في [[serviceMinutes]]. وجرّب حالتين: آخر ساعة في اليوم، ونقل نهى من ١١ لـ ١٠، والساعة اللي بعدها هي نفسها اللي واقفة فيها. أو زرار «رجّعه» بعد كل نقل، يرجّع الحجز لميعاده القديم لو لسه فاضي.`,
          ready: R`الأول branch للشغل:

~~~powershell
git switch -c day-board
~~~

الـ CSS جاهز. السطور دي في آخر الملف بعد سطر فاضي، والباقي زي ما هو:

~~~css src/App.css (في الآخر، بعد سطر فاضي)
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
~~~

وبعدها نافذتين terminal في فولدر [[dork]]، وسيبهم شغالين:

~~~powershell
npm run api
~~~

~~~powershell
npm run dev
~~~

الموقع بيفتح زي ما كان. اللوحة هتظهر في آخر قسم ٤، وقبلها كل خطوة بتسيب الشاشة شغالة.`,
          sol: R`**الشكل النهائي.** دوس «شاشة الاستقبال»، وانزل تحت الطابور. السحب شغال هنا كمان. الصندوق مفيهوش سيرفر، فبحث المواعيد والشات بديل:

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
import type { Booking } from '../queue'
import Button from '../ui/Button'

type BookingRowProps = {
  booking: Booking
  canDelay: boolean
  onArrive: () => void
  onDelay: () => void
  onEdit: () => void
  onCancel: () => void
}

export default function BookingRow({ booking, canDelay, onArrive, onDelay, onEdit, onCancel }: BookingRowProps) {
  const { number, service, hasArrived, patient } = booking

  return (
    <li className={hasArrived ? 'arrived' : undefined}>
      <b>#{number}</b>
      <p>
        <bdi>{patient.name}</bdi>، {service}
        {patient.phone !== '' && <small dir="ltr">{patient.phone}</small>}
      </p>
      <Button aria-label={'وصل ' + patient.name} aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </Button>
      <Button aria-label={'أجّل ' + patient.name} isBlocked={!canDelay} onClick={onDelay}>
        أجّل
      </Button>
      <Button aria-label={'عدّل ' + patient.name} onClick={onEdit}>
        عدّل
      </Button>
      <Button aria-label={'الغي ' + patient.name} onClick={onCancel}>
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
import { lineOf, type DeskData } from '../queue'
import HourRow from './HourRow'
import VisitCard from './VisitCard'

type DayBoardProps = {
  branchId: string
  hours: number[]
  desk: DeskData
  onChange: (change: (desk: DeskData) => DeskData) => void
}

const titleOf = (hour: number | null) => (hour === null ? 'من غير ميعاد' : hourText(hour))

export default function DayBoard({ branchId, hours, desk, onChange }: DayBoardProps) {
  const [picked, setPicked] = useState<{ number: number; isMoving: boolean } | null>(null)
  const tableRef = useRef<HTMLTableElement>(null)

  const booking = desk.queue.find((b) => b.number === picked?.number)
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
                    key={b.number}
                    booking={b}
                    isInside={b === desk.current}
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
import { callNext, delay, peopleText, type Booking, type DeskData } from '../queue'
import { takeNumber } from '../server'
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
  desk: DeskData
  onChange: (change: (desk: DeskData) => DeskData) => void
}

export default function Desk({ branchId, services, hours, desk, onChange }: DeskProps) {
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

  function changeQueue(change: (queue: Booking[]) => Booking[]) {
    onChange((old) => ({ ...old, queue: change(old.queue) }))
  }

  function handleBook(service: string, name: string, phone: string) {
    const booking = { number: takeNumber(branchId), service, hour: null, hasArrived: false, patient: { name, phone } }
    changeQueue((old) => [...old, booking])
  }

  function handleArrive(number: number) {
    flushSync(() => {
      changeQueue((old) => old.map((b) => (b.number === number ? { ...b, hasArrived: !b.hasArrived } : b)))
    })
    if (filter !== 'all') countRef.current?.focus() // السطر راح للقايمة التانية
  }

  function handleSave(name: string, phone: string) {
    changeQueue((old) => old.map((b) => (b.number === editing?.number ? { ...b, patient: { name, phone } } : b)))
    setEditing(null)
  }

  function handleCancel() {
    flushSync(() => {
      changeQueue((old) => old.filter((b) => b.number !== canceling?.number))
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
          <Button look="strong" isBlocked={arrived.length === 0} onClick={() => onChange(callNext)}>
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
        </p>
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
            onEdit={() => setEditing(b)}
            onCancel={() => setCanceling(b)}
          />
        ))}
      </ol>

      <DayBoard branchId={branchId} hours={hours} desk={desk} onChange={onChange} />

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
        رقم {canceling?.number}، {canceling?.service}. لو رجع، هياخد رقم جديد في آخر الطابور.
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
import { restartNumbers } from '../server'
import { hasSlotsServer } from '../slots'
import ErrorBoundary from '../ui/ErrorBoundary'
import { Tab, TabList, TabPanel, Tabs } from '../ui/Tabs'
import BranchNotes from './BranchNotes'
import Chat from './Chat'
import Desk from './Desk'
import NewDay from './NewDay'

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
      <Tabs value={openId} onValueChange={setOpenId}>
        <TabList label="الفروع">
          {branches.map((b) => (
            <Tab key={b.id} value={b.id}>
              {b.name} ({desks[b.id].queue.length})
            </Tab>
          ))}
        </TabList>

        {branches.map((b) => (
          <TabPanel key={b.id} value={b.id}>
            <div className="desk-head">
              <h1>استقبال {b.name}</h1>
              <NewDay branchName={b.name} waiting={desks[b.id].queue.length} onStart={() => handleNewDay(b.id)} />
            </div>
            <ErrorBoundary key={desks[b.id].day} title={'طابور ' + b.name}>
              <Desk
                branchId={b.id}
                services={deskServices[b.id]}
                hours={hoursOf(b)}
                desk={desks[b.id]}
                onChange={(change) => onDeskChange(b.id, change)}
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
  isMoving: boolean
  onDragStart: (e: DragEvent) => void
  onDragEnd: () => void
  onPick: () => void
}

export default function VisitCard({ booking, isInside, isMoving, onDragStart, onDragEnd, onPick }: VisitCardProps) {
  const { number, service, patient } = booking

  return (
    <div
      className={isMoving ? 'visit moving' : 'visit'}
      draggable={!isInside}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <b>#{number}</b>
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
//// queue.ts
export type Booking = {
  number: number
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

## ١. الميعاد جوه الحجز

**المشكلة:** الشاشة بتقول مين بعد مين، ومبتقولش مين جاي الساعة كام. كريم كلّمكم وقال «هاجي ٥»؟ مفيش مكان تكتبها فيه.

**وليه مش قايمة مواعيد لوحدها؟** كانت هتبقى قايمتين فيهم نفس الناس. الغيت كريم من الطابور؟ لازم تفتكر تشيله من التانية. ندهت سلمى، عدّلت اسم، بدأت يوم جديد؟ نفس الحكاية. فالميعاد خانة في الحجز، واللوحة شكل تاني لنفس الطابور. الحاجات دي كلها هتوصلها من غير سطر كود.

~~~ts src/queue.ts (اللي اتغير)
// في type Booking، تحت سطر service
  hour: number | null // null: من غير ميعاد

// في firstDesks، مكان الحجوزات بتاعة عيادة النخيل
      { number: 24, service: 'كشف', hour: 10, hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
      { number: 25, service: 'متابعة', hour: null, hasArrived: false, patient: { name: 'كريم', phone: '' } },
      { number: 26, service: 'تنضيف', hour: 11, hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },

// ومكان بتوع صالون ورد
      { number: 11, service: 'صبغة', hour: 11, hasArrived: true, patient: { name: 'نهى', phone: '0100 000 0011' } },
      { number: 12, service: 'قص وتصفيف', hour: null, hasArrived: false, patient: { name: 'منة', phone: '' } },
~~~

TypeScript دلوقتي بيعلّم على كل مكان بيعمل حجز من غير [[hour]]. اتنين في الاختبارات هنظبطهم في قسم ٥، واتنين في الموقع: الاستقبال، وصفحة الزائر. اللي بيحجز لسه ملوش ميعاد، فالاتنين [[null]]:

~~~tsx src/components/Desk.tsx (handleBook)
// مكان سطر const booking
    const booking = { number: takeNumber(branchId), service, hour: null, hasArrived: false, patient: { name, phone } }
~~~

~~~tsx src/components/BookVisit.tsx (handleSend)
// مكان سطر queue
        queue: [...old.queue, { number, service: draft.service, hour: null, hasArrived: false, patient }],
~~~

**والميعاد مبيغيّرش الدور.** «نادي اللي بعده» لسه بتنده أول واحد وصل. دي طريقة شغل المكان ده. مكان تاني بينده بالميعاد؟ التغيير في [[callNext]] بس.

**شغّل وشوف:** نفس الشاشة، والحجز لسه شغال.

## ٢. القاعدة في مكان واحد

**ليه ملف لوحده؟** السحب والزرار طريقين لنفس النقلة. لو كل واحد فيهم كتب «الساعة فاضية؟» بنفسه، هيختلفوا في يوم.

~~~ts src/board.ts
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
~~~

- **رفض = نفس الـ [[desk]] اللي دخلت.** زي [[callNext]] لما محدش وصل. فالسؤال والتنفيذ function واحدة: رجّعت حاجة جديدة؟ يبقى ينفع.
- **[[lineOf]] مش [[queue]]:** اللي جوه عند الدكتور لسه واخد ساعته. بـ [[queue]] بس كانت هتبان فاضية، وتحط عليه حد.
- **[[to]] مش ميعاد:** العيادة بتقفل ٩ بالليل، فآخر صف ٨.

**شغّل وشوف:** نفس الشاشة. الملف لسه محدش بيستخدمه.

## ٣. الكارت والصف

**ليه مفيش state للنقل هنا؟** الكارت بيقول «اتمسكت»، والصف بيقول «نزل عندي». مين بيتنقل ورايح فين شغل اللوحة، لأن الصفوف كلها محتاجة تعرفه.

~~~tsx src/components/VisitCard.tsx
import type { DragEvent } from 'react'
import type { Booking } from '../queue'
import Button from '../ui/Button'

type VisitCardProps = {
  booking: Booking
  isInside: boolean
  isMoving: boolean
  onDragStart: (e: DragEvent) => void
  onDragEnd: () => void
  onPick: () => void
}

export default function VisitCard({ booking, isInside, isMoving, onDragStart, onDragEnd, onPick }: VisitCardProps) {
  const { number, service, patient } = booking

  return (
    <div
      className={isMoving ? 'visit moving' : 'visit'}
      draggable={!isInside}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <b>#{number}</b>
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
          onClick={onPick}
        >
          {isMoving ? 'سيبه' : 'انقل'}
        </Button>
      )}
    </div>
  )
}
~~~

- **اللي جوه مبيتسحبش ومفيهوش زرار:** دوره جه، ونقله ملوش معنى.
- **[[data-stop]] و [[data-number]]:** علامتين هتدوّر بيهم اللوحة على الزراير. القيمة [[undefined]] يعني الخانة متتكتبش خالص.

~~~tsx src/components/HourRow.tsx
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
~~~

- **[[preventDefault]] في [[onDragOver]] هي القبول** (درس «drag و clipboard»). الصف المشغول مبيوصلهاش، فالمتصفح بيرفض لوحده.
- **[[isOver]] هنا مش في اللوحة:** محدش غير الصف ده محتاجها.
- **شرط [[contains]]:** وانت معدّي فوق زرار «هنا» المتصفح بيقول «خرجت من الصف». من غير الشرط اللون بيرعش.
- **[[as Node | null]]:** نوع [[relatedTarget]] في React أوسع من اللي [[contains]] بتاخده.

**شغّل وشوف:** نفس الشاشة. الاتنين هيظهروا في القسم الجاي.

## ٤. اللوحة

**ليه طريقين؟** السحب محتاج إيد ثابتة وماوس. معيار WCAG 2.5.7 (اسمه Dragging Movements) بيطلب طريق **بالدوس** من غير سحب، وبيقول إن الكيبورد لوحده ميكفيش: اللي على شاشة لمس ممكن ميكونش معاه كيبورد. زرار «انقل» بيغطي الاتنين، والسحب اختصار فوقه.

**وليه مش pointer events؟** كانت هتشتغل بالصباع كمان. بس الشكل اللي بيمشي مع الماوس، ومعرفة الصف اللي تحته، ونزول الصفحة لوحدها عند الطرف، كل ده هتكتبه بإيدك. [[draggable]] بيديهولك، والصباع ليه «انقل».

**وليه مش [[<select>]] زي الدرس؟** في Chrome على ويندوز السهم على [[<select>]] مقفولة بيختار على طول: كل دوسة سهم تنقل الحجز لساعة، من غير ما تأكّد. ومش بتوريك مين جنبك في اليوم.

**والصفحة متتحركش وقت بداية السحب.** صف «من غير ميعاد» فيه كروت، ولما سلمى تتمسك بينوّر وينزل فيه زرار «هنا». لو الصف كبر، كل اللي تحته هيتزحلق من تحت الماوس، وسلمى تنزل في ساعة محدش اختارها. عشان كده الـ CSS حاجز مكان الزرار من الأول، وسطر الرسالة طوله ثابت، وزراير الكارت بعرض واحد.

~~~tsx src/components/DayBoard.tsx
import { useRef, useState, type DragEvent, type KeyboardEvent, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { moveTo } from '../board'
import { hourText } from '../format'
import { lineOf, type DeskData } from '../queue'
import HourRow from './HourRow'
import VisitCard from './VisitCard'

type DayBoardProps = {
  branchId: string
  hours: number[]
  desk: DeskData
  onChange: (change: (desk: DeskData) => DeskData) => void
}

const titleOf = (hour: number | null) => (hour === null ? 'من غير ميعاد' : hourText(hour))

export default function DayBoard({ branchId, hours, desk, onChange }: DayBoardProps) {
  const [picked, setPicked] = useState<{ number: number; isMoving: boolean } | null>(null)
  const tableRef = useRef<HTMLTableElement>(null)

  const booking = desk.queue.find((b) => b.number === picked?.number)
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
                    key={b.number}
                    booking={b}
                    isInside={b === desk.current}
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
~~~

- **[[picked]] فيها رقم، مش الحجز:** الحجز بييجي من الطابور مع كل رسمة. اتنادى أو اتلغى وانت بتنقله؟ [[moving]] تبقى [[undefined]]، والصفوف تطفي، والرسالة تقول ليه. حصلت بعد النقل؟ الرسالة ترجع زي أول ما فتحت.
- **[[canGo]] بتسأل [[moveTo]] نفسها:** الصف اللي منوّر هو اللي هينفّذ. مفيش قاعدة تانية.
- **[[typeOf]] فيها الفرع والرقم:** طول الطريق المتصفح بيوريك [[types]] بس، و [[getData]] فاضية. فاللي محتاج تسأل عنه في الطريق اكتبه في اسم النوع. كده كلمة متظللة، وكارت من فرع تاني، وحجز غير اللي بتنقله، كلهم مرفوضين بسؤال واحد. وكارت من شباك تاني كمان، إلا لو نفس الفرع ونفس الرقم، وساعتها بيتنقل اللي انت اخترته هنا. والأسماء دي بتبقى حروف صغيرة دايمًا، فالـ [[id]] بتاع الفرع لازم يبقى كده.
- **[[onDragEnd]] بتيجي لو سبته بره أو دست Esc.** في النقل الناجح الكارت القديم اتشال قبلها، فمبتوصلش. عشان كده [[handlePlace]] بتقفل النقل بنفسها.
- **[[flushSync]] مرتين لنفس السبب:** المؤشر رايح لزرار لسه مترسمش. مرة لـ «هنا»، ومرة للحجز في مكانه الجديد.
- **[[stops]]:** زراير «هنا» ومعاهم «سيبه»، بترتيب الصفحة. السهم بيمشي فيهم، و«انقل» بتبدأ من اللي بعد الحجز. فـ Enter مرتين تأجّله لأول ساعة فاضية بعده. مفيش بعده؟ بتقف على اللي قبله، فاقرا الزرار قبل Enter التانية.
- **الأسهم على الـ [[<section>]]:** [[Button]] مبياخدش [[onKeyDown]]، والحدث بيطلع للأب. و [[tabIndex]] عشان الدوسة على صف متطلّعش المؤشر بره اللوحة، و Esc تفضل مسموعة. دوست بره اللوحة خالص؟ «سيبه» هي اللي بترجّع.
- **[[handleClick]]:** كريم خرج من «من غير ميعاد»، فالصف قصر، واللي تحته طلع. تاني دوسة في الدبل كليك وقعت على صف تاني، وخدت المؤشر معاها. [[e.detail]] أكبر من ١ يعني تاني دوسة، فالمؤشر يرجع للحجز.
- **[[<table>]]:** ساعة وقدامها حجز. و [[scope="row"]] بتقول إن الساعة عنوان الصف، فقارئ الشاشة يعرف الحجز ده بتاع إمتى.

وصّلها، والساعات الأول، من بيانات الفرع. TypeScript هيعترض لحد ما تعمل اللي بعدها، والشاشة شغالة:

~~~tsx src/components/Reception.tsx (اللي اتغير)
// فوق import بتاع data
import { hoursOf } from '../board'

// في <Desk>، تحت services
                hours={hoursOf(b)}
~~~

وبعدها [[Desk]] بتستقبلها، وترسم اللوحة تحت الطابور:

~~~tsx src/components/Desk.tsx (اللوحة)
// تحت import بتاع BookingRow
import DayBoard from './DayBoard'

// في DeskProps، تحت services
  hours: number[]

// مكان سطر function Desk
export default function Desk({ branchId, services, hours, desk, onChange }: DeskProps) {

// تحت </ol>، بعد سطر فاضي
      <DayBoard branchId={branchId} hours={hours} desk={desk} onChange={onChange} />
~~~

**شغّل وشوف:** اللوحة تحت الطابور: كريم في «من غير ميعاد»، وسلمى ١٠، وهبة ١١. اسحب كريم، وبعدها انقله من الكيبورد.

## ٥. الاختبارات

القاعدة الأول، من غير صفحة:

~~~ts src/board.test.ts
import { expect, it } from 'vitest'
import { hoursOf, moveTo } from './board'
import type { Booking, DeskData } from './queue'

function visit(number: number, hour: number | null): Booking {
  return { number, service: 'كشف', hour, hasArrived: true, patient: { name: 'رقم ' + number, phone: '' } }
}

const desk: DeskData = { day: 2, current: visit(3, 9), queue: [visit(4, 10), visit(5, null)] }

it('ساعات الشغل: ساعة القفل مش ميعاد', () => {
  expect(hoursOf({ from: 14, to: 18 })).toEqual([14, 15, 16, 17])
})

it('بينقل الحجز ده بس، والترتيب والباقي زي ما هم', () => {
  const next = moveTo(desk, 5, 11)

  expect(next).toEqual({ ...desk, queue: [visit(4, 10), visit(5, 11)] })
  expect(desk.queue[1].hour).toBeNull()
})

it('«من غير ميعاد» بتشيل أي عدد', () => {
  expect(moveTo(desk, 4, null).queue.map((b) => b.hour)).toEqual([null, null])
})

it.each([
  ['ميعاد حجز تاني', 5, 10],
  ['ميعاد اللي جوه دلوقتي', 5, 9],
  ['ميعاده هو', 4, 10],
  ['من غير ميعاد أصلًا', 5, null],
  ['اللي جوه مبيتنقلش', 3, 11],
  ['حجز اتلغى', 8, 11],
])('%s: نفس الـ desk', (_, number, hour) => {
  expect(moveTo(desk, number, hour)).toBe(desk)
})
~~~

وبعدها اللوحة. jsdom مفيهوش سحب، فبنبعت أحداثه بنفسنا، ومعاها شنطة صغيرة بدل [[dataTransfer]]:

~~~tsx src/components/DayBoard.test.tsx
import { createEvent, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it } from 'vitest'
import { callNext, type Booking, type DeskData } from '../queue'
import DayBoard from './DayBoard'

function visit(number: number, name: string, hour: number | null): Booking {
  return { number, service: 'كشف', hour, hasArrived: true, patient: { name, phone: '' } }
}

const first: DeskData = { day: 0, current: null, queue: [visit(1, 'سلمى', 9), visit(2, 'كريم', null)] }

function Page() {
  const [desk, setDesk] = useState(first)
  return (
    <>
      <button onClick={() => setDesk(callNext)}>نادي</button>
      <DayBoard branchId="nakheel" hours={[9, 10, 11]} desk={desk} onChange={setDesk} />
    </>
  )
}

const button = (name: string) => screen.getByRole('button', { name })
const row = (title: string) => screen.getByRole('row', { name: new RegExp('^' + title) })
const draggable = () => screen.queryAllByText((_, el) => el?.getAttribute('draggable') === 'true')
const people = () => screen.getAllByRole('row').map((r) => within(r).queryByText(/^#/)?.textContent ?? '')

// jsdom مفيهوش سحب: بنبعت أحداثه بإيدنا، ومعاها شنطة صغيرة
function bag() {
  const data: Record<string, string> = {}
  return {
    effectAllowed: '',
    setData: (type: string, text: string) => {
      data[type] = text
    },
    get types() {
      return Object.keys(data)
    },
  }
}

function dragOver(title: string, dataTransfer: object) {
  const event = createEvent.dragOver(row(title), { dataTransfer })
  fireEvent(row(title), event)
  return event.defaultPrevented // true: الصف بيستقبل
}

function dragOut(title: string, to: HTMLElement) {
  const event = createEvent.dragLeave(row(title)) // حدث عادي: jsdom مفيهوش DragEvent، و relatedTarget بتضيع. بنحطها بإيدنا
  fireEvent(row(title), Object.assign(event, { relatedTarget: to }))
}

it('«انقل»: الفاضي بس بيستقبل، والمؤشر على أول ميعاد بعده، وبعد النقل معاه', async () => {
  const user = userEvent.setup()
  render(<Page />)

  await user.click(button('انقل كريم'))
  expect(screen.getAllByRole('button', { name: /^حط كريم/ })).toHaveLength(2)
  expect(button('حط كريم في «10 الصبح»')).toHaveFocus()

  await user.keyboard('{ArrowDown}{Enter}')
  expect(people()).toEqual(['', '#1', '', '#2'])
  expect(button('انقل كريم')).toHaveFocus()
  expect(screen.getByRole('status')).toHaveTextContent('حجز كريم بقى 11 الصبح.')
  expect(screen.queryByRole('button', { name: /^حط/ })).not.toBeInTheDocument()

  await user.keyboard('{Enter}') // آخر ميعاد: مفيش بعده، فاللي قبله
  expect(button('حط كريم في «10 الصبح»')).toHaveFocus()
})

it('Esc بترجّع المؤشر على «انقل»، ومفيش حاجة اتنقلت', async () => {
  const user = userEvent.setup()
  render(<Page />)

  await user.click(button('انقل كريم'))
  await user.keyboard('{Escape}')

  expect(screen.getByRole('status')).toHaveTextContent('اسحب الحجز على ميعاده')
  expect(people()).toEqual(['#2', '#1', '', ''])
  expect(button('انقل كريم')).toHaveFocus()
  expect(screen.queryByRole('button', { name: /^حط/ })).not.toBeInTheDocument()

  await user.click(button('انقل كريم'))
  await user.click(screen.getByText('11 الصبح')) // داس على الصف مش على الزرار: Esc لسه مسموعة
  await user.keyboard('{Escape}')
  expect(button('انقل كريم')).toHaveFocus()
})

it('دبل كليك على «هنا»، وتاني دوسة وقعت على صف تاني: المؤشر على الحجز', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('انقل كريم'))
  await user.click(button('حط كريم في «10 الصبح»'))

  await user.click(screen.getByText('11 الصبح'))
  expect(button('انقل كريم')).not.toHaveFocus()
  fireEvent.click(screen.getByText('11 الصبح'), { detail: 2 })
  expect(button('انقل كريم')).toHaveFocus()
})

it('السهم بيوصل لـ «سيبه»، وبيقف عند الآخر، والصفحة متتحركش تحته', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('انقل كريم'))

  await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
  const last = button('حط كريم في «11 الصبح»')
  expect(last).toHaveFocus()
  const down = createEvent.keyDown(last, { key: 'ArrowDown' })
  fireEvent(last, down)
  expect(down.defaultPrevented).toBe(true)

  await user.keyboard('{ArrowUp}{ArrowUp}')
  expect(button('سيب كريم مكانه')).toHaveFocus()
  await user.keyboard('{ArrowUp}')
  expect(button('سيب كريم مكانه')).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(screen.getByRole('status')).toHaveTextContent('اسحب الحجز على ميعاده')
  expect(button('انقل كريم')).toHaveFocus()
})

it('Enter لسه مدوسة من «انقل»: مبتحطش الحجز لوحدها', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('انقل كريم'))

  const held = createEvent.keyDown(button('حط كريم في «10 الصبح»'), { key: 'Enter', repeat: true })
  fireEvent(button('حط كريم في «10 الصبح»'), held)

  expect(held.defaultPrevented).toBe(true)
})

it('اتنادى وانت بتنقله: الشاشة بتقول، ومبقاش بيتنقل', async () => {
  const user = userEvent.setup()
  render(<Page />)
  expect(draggable()).toHaveLength(2)
  await user.click(button('انقل سلمى'))
  await user.click(button('نادي'))

  expect(screen.getByRole('status')).toHaveTextContent('الحجز ده اتنادى أو اتلغى.')
  expect(screen.queryByRole('button', { name: /^حط/ })).not.toBeInTheDocument()
  expect(row('9 الصبح')).toHaveTextContent('سلمى، كشفجوه دلوقتي')
  expect(screen.queryByRole('button', { name: 'انقل سلمى' })).not.toBeInTheDocument()
  expect(draggable()).toHaveLength(1)

  await user.click(button('انقل كريم'))
  expect(screen.queryByRole('button', { name: 'حط كريم في «9 الصبح»' })).not.toBeInTheDocument()
})

it('مفيش ميعاد فاضي: بيقولها، والمؤشر مكانه', async () => {
  const user = userEvent.setup()
  render(<DayBoard branchId="nakheel" hours={[9]} desk={first} onChange={() => {}} />)

  await user.click(button('انقل كريم'))

  expect(screen.getByRole('status')).toHaveTextContent('حجز كريم: مفيش ميعاد فاضي.')
  expect(button('سيب كريم مكانه')).toHaveFocus()
})

it('السحب: نفس النتيجة ونفس المؤشر', async () => {
  const user = userEvent.setup()
  render(<Page />)
  const dataTransfer = bag()

  fireEvent.dragStart(screen.getByText('#2'), { dataTransfer })
  expect(dragOver('9 الصبح', dataTransfer)).toBe(false)
  expect(dragOver('10 الصبح', dataTransfer)).toBe(true)
  expect(row('10 الصبح')).toHaveClass('over')
  const drop = createEvent.drop(row('10 الصبح'), { dataTransfer })
  fireEvent(row('10 الصبح'), drop)
  expect(drop.defaultPrevented).toBe(true) // من غيرها متصفحات بتفتح المسحوب كصفحة

  expect(people()).toEqual(['', '#1', '#2', ''])
  expect(button('انقل كريم')).toHaveFocus()
  expect(screen.getByRole('status')).toHaveTextContent('حجز كريم بقى 10 الصبح.')
  expect(dataTransfer.effectAllowed).toBe('move')

  await user.keyboard('{Enter}{Enter}{Enter}') // راح 11، وبيختار تاني
  expect(row('10 الصبح')).toHaveClass('free', { exact: true }) // الكلاس ده بس، من غير over
})

it('ساب السحب بره: كله زي ما كان', () => {
  render(<Page />)
  fireEvent.dragStart(screen.getByText('#2'), { dataTransfer: bag() })
  fireEvent.dragEnd(screen.getByText('#2'))

  expect(screen.getByRole('status')).toHaveTextContent('اسحب الحجز على ميعاده')
  expect(people()).toEqual(['#2', '#1', '', ''])
  expect(screen.queryByRole('button', { name: /^حط/ })).not.toBeInTheDocument()
})

it.each(['text/plain', 'application/x-dork-ward-2', 'application/x-dork-nakheel-1'])(
  'وانت بتنقل كريم، «%s» مبينزلش',
  async (type) => {
    const user = userEvent.setup()
    render(<Page />)
    await user.click(button('انقل كريم'))

    expect(dragOver('10 الصبح', { types: [type] })).toBe(false)
    expect(dragOver('10 الصبح', { types: ['application/x-dork-nakheel-2'] })).toBe(true)
  },
)

it('عدّى فوق زرار جوه الصف: لسه منوّر. خرج من الصف: طفى', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('انقل كريم'))
  dragOver('10 الصبح', { types: ['application/x-dork-nakheel-2'] })

  dragOut('10 الصبح', button('حط كريم في «10 الصبح»'))
  expect(row('10 الصبح')).toHaveClass('over')
  dragOut('10 الصبح', row('11 الصبح'))
  expect(row('10 الصبح')).not.toHaveClass('over')
})

it('بينقل كريم، ودوس «انقل» عند سلمى: سلمى هي اللي بتتنقل. اتنادت بعد ما اتنقلت؟ الرسالة ترجع للأول', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('انقل كريم'))
  await user.click(button('انقل سلمى'))
  await user.click(button('حط سلمى في «11 الصبح»'))
  expect(people()).toEqual(['#2', '', '', '#1'])

  await user.click(button('نادي'))
  expect(screen.getByRole('status')).toHaveTextContent('اسحب الحجز على ميعاده')
})
~~~

وأهم حاجة التوصيل. حجز في الفرع التاني يغيّر الأول غلطة مفيش اختبار فوق بيشوفها:

~~~tsx src/components/Reception.test.tsx (في الآخر، بعد سطر فاضي)
const hour = (title: string) => screen.getByRole('row', { name: new RegExp('^' + title) })
const openTab = (name: string) => screen.getByRole('tab', { name: new RegExp('^' + name) })

it('لوحة كل فرع بتاعته: ساعاته، وحجوزاته، والنقل فيه هو', async () => {
  const user = userEvent.setup()
  render(<Page />)
  expect(screen.getAllByRole('row')).toHaveLength(13)
  await user.click(button('انقل كريم'))

  await user.click(openTab('صالون ورد'))
  expect(screen.queryByRole('button', { name: /^حط/ })).not.toBeInTheDocument()
  await user.click(button('انقل منة'))
  const over = createEvent.dragOver(hour('5 العصر'), { dataTransfer: { types: ['application/x-dork-ward-12'] } })
  fireEvent(hour('5 العصر'), over)
  expect(over.defaultPrevented).toBe(true)
  await user.click(button('حط منة في «5 العصر»'))
  expect(hour('5 العصر')).toHaveTextContent('منة')
  await user.click(openTab('مركز خطوة'))
  expect(screen.getAllByRole('row')).toHaveLength(9)

  await user.click(openTab('عيادة النخيل'))
  expect(hour('5 العصر')).not.toHaveTextContent('منة')
  await user.click(button('حط كريم في «5 العصر»'))
  expect(hour('5 العصر')).toHaveTextContent('كريم')
  await user.click(openTab('صالون ورد'))
  expect(hour('5 العصر')).toHaveTextContent('#12منة')
})

it('الطابور واللوحة قايمة واحدة: حجز، وتعديل، ونداء، وإلغاء وانت بتنقل، ويوم جديد', async () => {
  const user = userEvent.setup()
  render(<Page />)

  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), 'طارق{Enter}')
  expect(hour('من غير ميعاد')).toHaveTextContent('طارق')

  await user.click(button('عدّل هبة'))
  await user.type(within(screen.getByRole('dialog')).getByRole('textbox', { name: 'الاسم' }), ' علي{Enter}')
  expect(hour('11 الصبح')).toHaveTextContent('هبة علي')

  await user.click(button('نادي اللي بعده'))
  expect(hour('10 الصبح')).toHaveTextContent('سلمى، كشفجوه دلوقتي')

  await user.click(button('انقل كريم'))
  await user.click(button('الغي كريم'))
  await user.click(button('الغي الحجز'))
  expect(hour('من غير ميعاد')).not.toHaveTextContent('كريم')
  expect(panel().getByText('الحجز ده اتنادى أو اتلغى.')).toBeInTheDocument()

  await user.click(button('ابدأ يوم جديد'))
  await user.click(button('امسح وابدأ'))
  expect(screen.getAllByRole('row').filter((r) => within(r).queryByText(/^#/))).toEqual([])
  expect(screen.getAllByRole('row')).toHaveLength(13)
})

it('الميعاد مبيغيّرش الدور: النداء لأول واحد وصل، مش لأقرب ميعاد', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('انقل هبة'))
  await user.keyboard('{ArrowUp}{ArrowUp}{Enter}')
  expect(hour('9 الصبح')).toHaveTextContent('هبة')

  await user.click(button('نادي اللي بعده'))

  expect(screen.getByRole('complementary')).toHaveTextContent('سلمى')
})

it('فرعين بيتنقل فيهم حجز، ونفس الرقم: المؤشر في الفرع المفتوح', async () => {
  const user = userEvent.setup()
  const desk = (name: string, hour: number | null) => ({
    day: 1,
    current: null,
    queue: [{ number: 1, service: 'كشف', hour, hasArrived: false, patient: { name, phone: '' } }],
  })
  render(<Page first={{ ...firstDesks, nakheel: desk('كريم', 20), ward: desk('منة', null) }} />)
  await user.click(openTab('صالون ورد'))
  await user.click(button('انقل منة'))

  await user.click(openTab('عيادة النخيل'))
  await user.click(button('انقل كريم')) // في آخر ميعاد: مفيش بعده هنا، والتاني متخبي
  expect(button('حط كريم في «7 بالليل»')).toHaveFocus()

  await user.click(openTab('صالون ورد'))
  await user.click(button('حط منة في «11 الصبح»'))
  expect(hour('11 الصبح')).toHaveTextContent('منة')
  expect(button('انقل منة')).toHaveFocus()
})

it('«وصل» و«عدّل» مبيشيلوش الميعاد', async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(button('وصل سلمى'))
  await user.click(button('عدّل سلمى'))
  await user.keyboard('{Enter}')
  expect(hour('10 الصبح')).toHaveTextContent('سلمى')
})
~~~

وتعديل صغير في تلات اختبارات قديمة:

~~~tsx src/App.test.tsx (اللي اتغير)
// تحت سطر «وصل منى»
  expect(screen.getByRole('row', { name: /^من غير ميعاد/ })).toHaveTextContent('منى')
~~~

~~~ts src/queue.test.ts (اللي اتغير)
// مكان سطر return
  return { number, service: 'كشف', hour: null, hasArrived, patient: { name: 'رقم ' + number, phone: '' } }
~~~

~~~tsx src/components/BookingRow.test.tsx (اللي اتغير)
// مكان <BookingRow …/>
    <BookingRow
      booking={{ number: 25, service: 'كشف', hour: null, hasArrived: false, patient }}
      {...{ canDelay, ...calls }}
    />,
~~~

~~~powershell
npx vitest run
npm run check
~~~

لازم تشوف [[184 passed]]: ١٥٦ من اللي عندك، و ٢٨ جداد.

## الملفات

~~~text dork
src/board.test.ts                    جديد
src/board.ts                         جديد
src/components/DayBoard.test.tsx     جديد
src/components/DayBoard.tsx          جديد
src/components/HourRow.tsx           جديد
src/components/VisitCard.tsx         جديد
src/App.css                          اتغير
src/App.test.tsx                     اتغير
src/components/BookVisit.tsx         اتغير
src/components/BookingRow.test.tsx   اتغير
src/components/Desk.tsx              اتغير
src/components/Reception.test.tsx    اتغير
src/components/Reception.tsx         اتغير
src/queue.test.ts                    اتغير
src/queue.ts                         اتغير
~~~

وباقي الملفات زي ما هي.

## اتجرّب

**٦١ كسرة، سطر في كل مرة.** أهمهم:

| الكسرة | وقع |
|---|---|
| [[lineOf(desk)]] في [[moveTo]] بقت [[desk.queue]] | «ميعاد اللي جوه دلوقتي: نفس الـ desk» |
| [[branchId]] اتشالت من [[typeOf]] | «وانت بتنقل كريم، «text/plain» مبينزلش» وأخواته |
| شرط [[types]] اتشال من الصف | نفسهم |
| [[onDragEnd]] مبتعملش حاجة | «ساب السحب بره: كله زي ما كان» |
| شرط [[contains]] اتشال | «عدّى فوق زرار جوه الصف: لسه منوّر» |
| [[flushSync]] اتشالت من [[handlePick]] أو [[handlePlace]] | اختبار «انقل» الأول، بتاع المؤشر |
| [[draggable]] للي جوه كمان | «اتنادى وانت بتنقله» |
| [[onDeskChange(b.id, …)]] بقت لأول فرع دايمًا | «لوحة كل فرع بتاعته» |
| [[<DayBoard>]] خدت فرع مكتوب بالإيد | «لوحة كل فرع بتاعته» |
| الزرار بيتدوّر عليه في الصفحة كلها، مش في الجدول | «فرعين بيتنقل فيهم حجز، ونفس الرقم» |
| Esc بتقول «بقى …» مع إن مفيش حاجة اتنقلت | «Esc بترجّع المؤشر على «انقل»» |
| [[tabIndex]] اتشالت | نفسه: الدوسة على الصف بتسكّت Esc |
| [[hour: null]] في [[BookVisit]] بقت 9 | «حجز من الموقع بيوصل للاستقبال» |

اتنين منهم الاختبارات مبتمسكهمش:

- **[[preventScroll]] اتشالت:** jsdom مفيهوش scroll، فالصفحة اللي بتنط مبتبانش.
- **[[<bdi>]] اتشالت:** النص هو هو، والفرق في مكان النقطة في اسم زي [[Omar Jr.]].

**والـ CSS كله بره الاختبارات.** jsdom مبيحسبش أماكن، فصف بيتزحلق وقت بداية السحب مفيش اختبار هيشوفه. دي كانت غلطة حقيقية هنا: مسكنا سلمى وسيبناها في مكانها، نزلت ٩.

**والسحب في الاختبارات أحداث بنبعتها إحنا.** الاختبار ميعرفش إن المتصفح هيرفض النزول من غير [[preventDefault]]، هو بيسأل عنها بس. والشنطة بتاعتنا مش زي بتاعة المتصفح: مبتصغّرش الحروف، و [[drop]] بتيجي من غير ما حد يقبل. فاسحب بإيدك مرة بعد كل تعديل في الصف.

**وده اللي شفناه في Chrome، بماوس بيحرّكه سكريبت، في التطوير مع StrictMode وفي الـ build:**

- **نزل على ميعاد مشغول، أو على ميعاده، أو بره:** مكانه، والصفوف طفت. و Esc في نص السحب جرّبها بإيدك: السكريبت بيقلّدها بس.
- **اتمسك واتساب من غير ما يتحرك:** ولا صف اتزحلق، على 1240 و 390 و 320، ومحدش اتنقل.
- **نزل فوق زرار «هنا» نفسه:** زي الصف بالظبط.
- **عنوان متظلل اتسحب وانت بتنقل كريم:** الصف مانوّرش، ومفيش حاجة اتنقلت. وكارت من شباك تاني جرّبناه بنوعه بس، مش بشباكين.
- **سلمى اتنادت وكارتها في النص:** منزلتش، والسحب اللي بعده اشتغل عادي.
- **دبل كليك على «انقل» وعلى «هنا»:** نقلة واحدة، والمؤشر على الحجز. تاني دوسة وقعت على صف تاني، و [[handleClick]] رجّعته.
- **Enter مدوسة على «انقل»:** فتحت المواعيد بس، ومحطتهوش في أول واحد.
- **تاب فرع تاني في نص النقل:** لوحته هادية. ترجع تلاقي كريم لسه بيتنقل.
- **اللمس** (محاكاة موبايل): دوستين. السحب باللمس متجرّبش، وعشان كده «انقل» مش زيادة.
- **٨ حجوزات في مركز خطوة، والتاسع:** «مفيش ميعاد فاضي»، والمؤشر على «سيبه».
- **اسم ٤٠ حرف من غير مسافة** على 320 و 390: مفيش scroll بالعرض.

## لما يبقى فيه سيرفر حقيقي

- **اتنين موظفين، ونفس الساعة:** كل شاشة شايفاها فاضية. السيرفر هو اللي يحكم، بقيد في قاعدة البيانات: فرع ويوم وساعة مرة واحدة. اللي خسر حجزه يرجع مكانه، والرسالة تقول ليه. إزاي النقلة تبان في لحظتها وترجع لو اترفضت؟ ده موضوع الوحدة الجاية.
- **المواعيد في الذاكرة:** refresh بيرجّعها للأول، زي الطابور كله.
- **بحث المواعيد في الموقع ميعرفش اللوحة:** أرقامه مكتوبة في [[server/slots.js]]. لازم الاتنين يقروا من مكان واحد.
- **ساعة ١٧ مش ميعاد كامل:** محتاج تاريخ، والمنطقة الزمنية بتاعة الفرع. وساعتها تقدر تقفل الساعات اللي عدّت، هنا لسه بتستقبل. ومكان بيقفل بعد نص الليل [[hoursOf]] هترجّعله قايمة فاضية.
- **مين نقل إيه؟** النقل من غير سؤال لأنه بيترجع بنقلة تانية. بس السيرفر يسجّل مين نقل وإمتى، ويبلّغ العميل إن ميعاده اتغيّر.

**الغلطات اللي هتقابلك:** تقبل [[text/plain]]، فأي كلمة متظللة تنقل حجز. تنضّف في [[onDragEnd]] بس، فالصفوف تفضل منوّرة بعد كل نقل ناجح. وتكتب [[useState(desk.queue)]] جوه اللوحة: دي القايمة التانية اللي هربنا منها.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "book-widget", t: R`«احجز» في أي صفحة HTML`,
          what: R`عيادة عندها صفحة HTML عادية: لا Vite ولا npm. عايزين يكتبوا [[<book-widget doctor="د. سلمى">]] ويطلع حجز شغال. ابدأ من درس «React مع كود مش React».
• custom element جواه [[createRoot]].
• لما حد يحجز، صفحتهم تعرف.
• يتبني **ملف JS واحد** اسمه ثابت.
• العنصر بيتشال ويرجع، والـ [[doctor]] بيتغيّر. مين بينضّف؟`,
          done: R`[[npm run build]]، وبعدها افتح [[dist/clinic.html]] بدوبل كليك، من غير سيرفر: حجزين لدكتورين. حجزت واحد: الصفحة كتبت «عرفت»، والتاني زي ما هو.`,
          ext: R`الـ CSS بتاع الصفحة ممكن يبوّظ شكلك. حط الـ React جوه shadow root: [[createRoot(this.attachShadow({ mode: 'open' }))]]. الـ CSS بتاعك هيوصل لجوه إزاي؟`,
          ready: R`صفحة العيادة، في [[public]]. Vite بينسخ اللي جواه لـ [[dist]] زي ما هو، فالصفحة هتلاقي [[booking.js]] جنبها:

~~~html public/clinic.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8">
    <title>عيادة النور</title>
    <script defer src="booking.js"></script>
  </head>
  <body>
    <h1>عيادة النور</h1>
    <book-widget doctor="د. سلمى"></book-widget>
    <book-widget doctor="د. كريم"></book-widget>
    <p id="log">لسه مفيش حجز.</p>
    <script>
      document.addEventListener('booked', (e) => {
        document.getElementById('log').textContent = 'الصفحة القديمة عرفت: ' + e.detail.doctor + ' ' + e.detail.hour
      })
    </script>
  </body>
</html>
~~~`,
          sol: R`**الشكل النهائي.** الصفحة هنا متعملة من [[old-page.ts]] بس عشان تتجرّب جوه الموقع:

~~~react 400 main.tsx
import './old-page'
import './widget'
//// widget.tsx
import { createRoot, type Root } from 'react-dom/client'
import BookWidget from './BookWidget'
import './widget.css'

class BookWidgetElement extends HTMLElement {
  static observedAttributes = ['doctor']
  #root: Root | null = null

  connectedCallback() {
    this.#root ??= createRoot(this)
    this.#render()
  }

  attributeChangedCallback() {
    this.#render()
  }

  disconnectedCallback() {
    queueMicrotask(() => {
      if (this.isConnected) return
      this.#root?.unmount()
      this.#root = null
    })
  }

  #render() {
    const doctor = this.getAttribute('doctor') ?? 'أي دكتور'
    this.#root?.render(<BookWidget key={doctor} doctor={doctor} onBook={(hour) => this.#tell(doctor, hour)} />)
  }

  #tell(doctor: string, hour: string) {
    this.dispatchEvent(new CustomEvent('booked', { bubbles: true, detail: { doctor, hour } }))
  }
}

if (!customElements.get('book-widget')) customElements.define('book-widget', BookWidgetElement)
//// BookWidget.tsx
import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
type BookWidgetProps = { doctor: string; onBook: (hour: string) => void }

export default function BookWidget({ doctor, onBook }: BookWidgetProps) {
  const [booked, setBooked] = useState<string | null>(null)

  if (booked)
    return (
      <p role="status">
        اتحجز مع {doctor}، الساعة {booked}
      </p>
    )

  return (
    <fieldset>
      <legend>احجز مع {doctor}</legend>
      {hours.map((hour) => (
        <button
          key={hour}
          type="button"
          onClick={() => {
            setBooked(hour)
            onBook(hour)
          }}
        >
          {hour}
        </button>
      ))}
    </fieldset>
  )
}
//// widget.css
book-widget { display: block; margin: 12px 0; color: #17323a; }
book-widget fieldset { display: flex; flex-wrap: wrap; gap: 8px; border: 1px solid #0b7a6f; border-radius: 12px; padding: 10px 14px; background: #fff; }
book-widget legend { padding: 0 6px; font-weight: 700; }
book-widget button { font: inherit; color: inherit; min-height: 44px; padding: 0 18px; border: 0; border-radius: 10px; background: #ffc247; cursor: pointer; }
book-widget button:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
book-widget p { margin: 0; padding: 10px 14px; border-radius: 12px; background: #cfe8e2; }
//// old-page.ts helper
document.getElementById('root')!.innerHTML = $__bt
  <main style="font-family: Tahoma, sans-serif; padding: 16px; background: #fff; color: #222">
    <h2>عيادة النور</h2>
    <p>صفحة HTML قديمة. الحجز اللي تحت هو الجديد.</p>
    <book-widget doctor="د. سلمى"></book-widget>
    <book-widget doctor="د. كريم"></book-widget>
    <p id="log">لسه مفيش حجز.</p>
  </main>$__bt

document.addEventListener('booked', (e) => {
  const { doctor, hour } = (e as CustomEvent<{ doctor: string; hour: string }>).detail
  document.getElementById('log')!.textContent = 'الصفحة القديمة عرفت: ' + doctor + ' ' + hour
})
~~~

**البناء:** ملف واحد باسم ثابت.

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: 'src/widget.tsx',
      output: { format: 'iife', entryFileNames: 'booking.js' },
    },
  },
})
~~~

~~~powershell
npm run build
~~~

~~~text الناتج
dist/booking.js  219.33 kB │ gzip: 68.69 kB
~~~

ملف JS واحد، والـ CSS جواه. وجنبه اللي في [[public]]. افتح [[dist/clinic.html]] بدوبل كليك.

**ليه كده:**

- **[[format: 'iife']]:** كود بيشتغل بـ [[<script defer>]] عادي. الناتج الافتراضي module، والمتصفح بيرفضه من ملف مفتوح بدوبل كليك.
- **[[connectedCallback]] بتعمل الـ root مرة،** و [[??=]] بتخلّيها متعملوش تاني لو العنصر اتنقل.
- **[[queueMicrotask]] في [[disconnectedCallback]]:** نقل عنصر من مكان لمكان = خرج ودخل ورا بعض. بنستنى لحظة ونسأل [[isConnected]]: لسه برّه؟ ساعتها ننضّف.
- **[[key={doctor}]]:** دكتور جديد يعني حجز من الأول.
- **[[CustomEvent]] بـ [[bubbles: true]]:** الصفحة بتسمع مرة واحدة على [[document]] لكل النسخ.
- **أسماء الـ CSS كلها تحت [[book-widget]]:** فمش هتلمس زراير الصفحة. العكس مش مضمون، وده الـ [[ext]].

**امتى متعملوش كده:** ٦٩ كيلو (مضغوط) عشان تلات زراير كتير. ده بيستاهل لما الـ widget يكبر، أو يتحط في مواقع كتير.

**الغلطات اللي هتقابلك:** [[unmount()]] على طول في [[disconnectedCallback]]: نقلنا العنصر بعد الحجز، والحجز اختفى. ومن غير [[key]]: غيّرنا الدكتور، وطلع «اتحجز مع د. منى» وهو كان حاجز مع غيرها. و [[<script type="module">]] في [[clinic.html]]: الصفحة من غير حجز، والـ Console فيه [[blocked by CORS policy]].

**اتجرّب** في Chrome: الملف المبني مفتوح من الجهاز من غير سيرفر، والنسختين مستقلتين، والنقل والشيل والرجوع، وتغيير الدكتور.` }
      ],
      items: [
        {
          cmd: "mouse و pointer events",
          title: "الماوس واللمس والقلم: جدول الأحداث كله، وإمتى pointer تكفي",
          learn: R`تعمل حاجة تتشد بالماوس وبالصباع بكود واحد، وتعرف ليه السحب بيقف في نصه، وإمتى الصباع بيبقى scroll، وتعمل قايمة زرار يمين ليها طريق تاني.`,
          out: R`حافة حجز بتتشد فتطوّل الميعاد، شغالة بالماوس وعلى الموبايل.`,
          pre: [{ to: "react/انتشار الـ events", why: R`[[target]] و [[currentTarget]] والطلوع للأب` }, { to: "react/useRef", why: R`نقطة بداية السحب بتتحفظ من غير رسم` }],
          desc: R`الـ pointer events عيلة واحدة للماوس والصباع والقلم: [[onPointerDown]] و [[onPointerMove]] و [[onPointerUp]]. للضغطة العادية [[onClick]] كفاية، وأول ما الموضوع يبقى فيه سحب محتاج العيلة دي، ومعاها سطرين الناس بتنساهم.`,
          example: R`import { useRef, useState } from 'react'

export default function PlanPin() {
  const [spot, setSpot] = useState({ x: 80, y: 40 })
  const startRef = useRef(null)

  function moveTo(x, y) {
    setSpot({ x: Math.max(0, Math.min(160, x)), y: Math.max(0, Math.min(90, y)) })
  }

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX - spot.x, y: e.clientY - spot.y }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    moveTo(e.clientX - startRef.current.x, e.clientY - startRef.current.y)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div style={{ position: 'relative', width: 200, height: 120, background: '#cfe8e2' }}>
        <b
          style={{ position: 'absolute', left: spot.x, top: spot.y, width: 40, height: 30, background: '#17323a', color: '#fff', touchAction: 'none' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onLostPointerCapture={handleLost}
        >
          الباب
        </b>
      </div>
      <button onClick={() => moveTo(spot.x + 10, spot.y)}>يمين</button>
      <button onClick={() => moveTo(spot.x - 10, spot.y)}>شمال</button>
      <button onClick={() => moveTo(spot.x, spot.y - 10)}>فوق</button>
      <button onClick={() => moveTo(spot.x, spot.y + 10)}>تحت</button>
    </main>
  )
}`,
          try: R`شغّل المثال في [[react-lab]]، وشد «الباب» بسرعة لبرّه الرسمة خالص. وبعدها امسح سطر [[setPointerCapture]] وشد بسرعة تاني. توقّع: هيقف فين في كل مرة؟`,
          flag: "script",
          deep: {
            why: R`نص اللي بيفتحوا صفحتك ماسكين موبايل، والسحب المكتوب بـ [[onMouseMove]] مبيوصلهمش أصلًا. عيلة واحدة بتغنيك عن كودين لنفس الحركة.`,
            how: R`المتصفح بيبعت الحدث للعنصر اللي تحت المؤشر. [[setPointerCapture]] بيغيّر القاعدة دي للمؤشر ده بس: كل أحداثه تروح للعنصر اللي مسكه لحد ما يترفع أو يتلغي. و [[touch-action]] بتقول للمتصفح قبل اللمسة إنهي حركة بتاعته وإنهي بتاعتك، لأنه بيقرر بسرعة ومبيستناش الـ JavaScript.`,
            when: R`سحب، أو رسم، أو تكبير. ضغطة: [[onClick]]، وهي كمان اللي بتيجي من الكيبورد. رقم بين حدين: [[<input type="range">]] فيه كل ده جاهز.`,
            mistakes: R`سحب بـ [[onMouseMove]] (المشكلة فوق). [[onPointerMove]] من غير capture (قسم ٢). تنسى [[touch-action]] وتجرّب على الكمبيوتر بس (قسم ٣). تخلّي الأمر في الزرار اليمين أو في السحب لوحده من غير طريق تاني (قسم ٥).`
          },
          teach: R`## المشكلة: الحافة مش بتتشد

جدول المواعيد: كل حجز مربع، وتشد حافته الغامقة لتحت فالكشف يطوّل. امسكها وشد:

~~~react 260 شد الحافة الغامقة لتحت App.jsx
import { useRef, useState } from 'react'

const block = { width: 220, background: '#cfe8e2', color: '#17323a', display: 'grid', alignContent: 'space-between' }
const edge = { height: 12, background: '#0b7a6f', cursor: 'ns-resize' }

export default function App() {
  const [minutes, setMinutes] = useState(30)
  const startRef = useRef(null)

  function handleDown(e) {
    console.log('مسكت')
    startRef.current = { y: e.clientY, minutes }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    console.log('حركة')
    const steps = Math.round((e.clientY - startRef.current.y) / 30)
    setMinutes(Math.max(15, Math.min(90, startRef.current.minutes + steps * 15)))
  }

  function handleUp() {
    console.log('سبت')
    startRef.current = null
  }

  return (
    <main>
      <div style={{ ...block, height: minutes * 2 }}>
        سلمى، {minutes} دقيقة
        <div id="edge" style={edge} onMouseDown={handleDown} onMouseMove={handleMove} onMouseUp={handleUp} />
      </div>
    </main>
  )
}
~~~

~~~text الـ Console
مسكت
حركة
حركة
~~~

وسكت. المتصفح بيبعت الحركة **للعنصر اللي تحت الماوس**، والحافة ١٢ بيكسل، فالماوس خرج منها على طول. حتى «سبت» مجتش.

وعلى الموبايل أسوأ: ولا سطر.

---

## ١. نفس الضغطة، بالماوس وبالصباع

صندوق بيسجّل. اضغط بالماوس، وبعدها شغّل وضع الموبايل في DevTools (‏[[Ctrl+Shift+M]]) واضغط تاني:

~~~react 110 اضغط، وعدّ السطور App.jsx
const names = ['onPointerDown', 'onPointerUp', 'onMouseDown', 'onMouseUp', 'onTouchStart', 'onTouchEnd', 'onClick']

export default function App() {
  const handlers = Object.fromEntries(names.map(name => [name, e => console.log(name, e.pointerType ?? '')]))

  return <button {...handlers}>نادي</button>
}
~~~

| | بالماوس | بالصباع |
|---|---|---|
| 1 | [[onPointerDown mouse]] | [[onPointerDown touch]] |
| 2 | [[onMouseDown]] | [[onTouchStart]] |
| 3 | [[onPointerUp mouse]] | [[onPointerUp touch]] |
| 4 | [[onMouseUp]] | [[onTouchEnd]] |
| 5 | [[onClick]] | [[onMouseDown]] |
| 6 | | [[onMouseUp]] |
| 7 | | [[onClick]] |

- **pointer** جت في الاتنين، وفي وقتها. و [[e.pointerType]] بتقول [[mouse]] أو [[touch]] أو [[pen]].
- **mouse** مع الصباع تقليد: المتصفح بيبعتها **بعد** ما ترفع إيدك، عشان المواقع القديمة. ولو الصباع اتحرّك، مبيبعتهاش خالص.
- **[[onClick]]** في الآخر دايمًا هنا، وبتيجي كمان من [[Enter]].

فالقاعدة: ضغطة [[onClick]]، وسحب pointer. و [[onTouchStart]] وأخواتها هتقابلهم في كود قديم.

---

## ٢. امسك المؤشر: [[setPointerCapture]]

~~~react 260 شد، واخرج برّه خالص App.jsx
import { useRef, useState } from 'react'

const block = { width: 220, background: '#cfe8e2', color: '#17323a', display: 'grid', alignContent: 'space-between' }
const edge = { height: 24, background: '#0b7a6f', cursor: 'ns-resize', touchAction: 'none' }

export default function App() {
  const [minutes, setMinutes] = useState(30)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, y: e.clientY, minutes }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const steps = Math.round((e.clientY - startRef.current.y) / 30)
    setMinutes(Math.max(15, Math.min(90, startRef.current.minutes + steps * 15)))
  }

  return (
    <main>
      <div style={{ ...block, height: minutes * 2 }}>
        سلمى، {minutes} دقيقة
        <div
          id="edge"
          style={edge}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={e => {
            if (startRef.current?.id !== e.pointerId) return
            console.log('اتلغت')
            setMinutes(startRef.current.minutes)
          }}
          onGotPointerCapture={() => console.log('مسكت')}
          onLostPointerCapture={e => {
            if (startRef.current?.id !== e.pointerId) return
            console.log('سبت')
            startRef.current = null
          }}
        />
      </div>
      <button onClick={() => setMinutes(Math.min(90, minutes + 15))}>+ 15</button>{' '}
      <button onClick={() => setMinutes(Math.max(15, minutes - 15))}>- 15</button>
    </main>
  )
}
~~~

- [[setPointerCapture(e.pointerId)]]: «كل أحداث المؤشر ده تيجيلي أنا، مهما راح». و [[pointerId]] رقم المؤشر: كل صباع ليه رقم.
- **صباع تاني على الحافة؟** ليه [[pointerId]] تاني. [[isPrimary]] بتبدأ مع الأول بس، و [[id]] بتسجّل **مين** بدأ، والباقي سيبه. من غيرهم، التاني وهو بيترفع بيقفل سحب الأول، ولو المتصفح لغى بعدها: [[TypeError]].
- [[startRef]]: بدأنا منين. ref لأنها مبتظهرش على الشاشة.
- [[e.button !== 0]]: الزرار اليمين بيبعت [[onPointerDown]] هو كمان.
- الحافة بقت ٢٤ بيكسل. على ١٢ وتحتها زرار، Chrome كان بيحسب لمسة الصباع على الزرار.

### [[onGotPointerCapture]] و [[onLostPointerCapture]]

الأولى لما العنصر يمسك، والتانية لما المؤشر يترفع **أو** يتلغي. فهي أضمن مكان تقفل فيه السحب، بدل ما تكتبه مرتين.

### زراير + و -

السحب صعب على ناس كتير، ومستحيل من الكيبورد. أي حاجة بتتشد لازم ليها طريق من غير شد.

---

## ٣. الصباع بيعمل scroll: [[touch-action]]

شيل [[touchAction: 'none']] من الصندوق اللي فوق، وشد في وضع الموبايل:

~~~text الـ Console من غير touchAction
مسكت
اتلغت
سبت
~~~

الكشف فضل 30. بعد حركتين المتصفح قرر «ده scroll» وأخد الصباع منك. [[onPointerCancel]] يعني «السحبة دي اتلغت، مش خلصت»، فارجع للقيمة القديمة.

[[touch-action: none]] على **الحافة بس** بتقوله: الحركة هنا بتاعتي. متحطهاش على القايمة كلها، وإلا مش هيعرف ينزل في الصفحة. وللسحب بالعرض [[touch-action: pan-y]]: بالطول للمتصفح، وبالعرض ليك.

---

## ٤. دخل وخرج: [[onMouseEnter]] ولا [[onMouseOver]]؟

عدّي الماوس على الاسم، ومنه للزرار:

~~~react 110 من الاسم للزرار App.jsx
export default function App() {
  return (
    <article
      onMouseEnter={() => console.log('enter')}
      onMouseLeave={() => console.log('leave')}
      onMouseOver={() => console.log('over')}
      onMouseOut={() => console.log('out')}
    >
      <b>سلمى، ٤ العصر</b> <button>نادي</button>
    </article>
  )
}
~~~

~~~text وانت بتتنقل جوه الكارت بس
over
enter
out
over
~~~

[[over]] و [[out]] بيطلعوا من الأولاد، فكل خطوة جوه الكارت بتبعتهم. [[enter]] و [[leave]] للكارت كله: مرة وهو داخل ومرة وهو خارج. وده اللي بتعوزه غالبًا.

والصباع مبيقفش فوق حاجة، فاللي بيظهر بالوقوف لازم يظهر بطريقة تانية كمان.

---

## ٥. الزرار اليمين: [[onContextMenu]]

~~~react 170 يمين على الكارت، أو ⋮ App.jsx
import { useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <article onContextMenu={e => { e.preventDefault(); setOpen(true) }}>
        سلمى، ٤ العصر <button aria-label="أوامر سلمى" aria-expanded={open} onClick={() => setOpen(!open)}>⋮</button>
      </article>
      {open && <p><button>أجّل</button> <button>الغي</button></p>}
    </main>
  )
}
~~~

[[preventDefault]] بتمنع قايمة المتصفح. والحدث بييجي كمان من الكيبورد: [[Shift+F10]]، والمؤشر على ⋮. بس على الموبايل محدش يضمنه، فزرار ⋮ مش زينة: هو الطريق اللي بيوصل للكل.

---

## الخلاصة

| عايز | استخدم |
|---|---|
| ضغطة | [[onClick]] |
| سحب | [[onPointerDown]] و [[Move]]، و [[setPointerCapture]]، و [[touch-action]] |
| السحب خلص | [[onLostPointerCapture]]، و [[onPointerCancel]] ترجّع |
| وقف فوق حاجة | [[onMouseEnter]] و [[onMouseLeave]]، ومعاهم طريق تاني |
| قايمة | [[onContextMenu]] وزرار ظاهر |

---

## للرجوع: كل حدث بييجي إمتى

الترتيب والمواعيد من تشغيل Chrome 159 على ويندوز مع React 19.3.1.

### أحداث الماوس

| الحدث | بييجي إمتى | لاحظ |
|---|---|---|
| [[onMouseDown]] | أول ما الزرار ينزل | [[e.button]]: ‏0 شمال، 1 النص، 2 يمين |
| [[onMouseUp]] | أول ما يترفع، على اللي تحت الماوس ساعتها | قبل [[onClick]] |
| [[onMouseMove]] | كل حركة فوق العنصر | [[e.buttons]] صفر يعني محدش دايس |
| [[onMouseEnter]] و [[onMouseLeave]] | دخل العنصر أو خرج منه كله | مبيطلعوش، وملهمش [[Capture]] |
| [[onMouseOver]] و [[onMouseOut]] | العنصر أو أي ابن جواه | بيطلعوا |
| [[onDoubleClick]] | بعد **تاني** [[onClick]] | الأمر بتاع [[onClick]] بيتنفّذ مرتين قبلها. والكيبورد ملوش دوستين، فاللي فيها يبقى ليه زرار كمان |
| [[onAuxClick]] | أي زرار غير الشمال. [[e.button]]: ‏1 النص، 2 اليمين | مبيبعتوش [[onClick]]. نادر تحتاجها: دوسة النص اللي بتفتح تاب جديد جاهزة في [[<a>]] |
| [[onContextMenu]] | بعد رفع الزرار اليمين، أو [[Shift+F10]] | [[preventDefault]] بتمنع القايمة |

### أحداث الـ pointer

| الحدث | بييجي إمتى | لاحظ |
|---|---|---|
| [[onPointerDown]] | زرار نزل، أو صباع لمس | قبل [[onMouseDown]] و [[onTouchStart]] |
| [[onPointerMove]] | حركة، حتى من غير دوس بالماوس | الصباع: طول ما هو لامس بس |
| [[onPointerUp]] | اترفع | مبتجيش لو اتلغى |
| [[onPointerCancel]] | المتصفح أخد المؤشر (scroll مثلًا) | مفيش [[onPointerUp]] بعدها |
| [[onPointerEnter]] و [[onPointerLeave]] | زي بتوع الماوس. الصباع: مع أول لمسة، ومع الرفع | مبيطلعوش |
| [[onPointerOver]] و [[onPointerOut]] | زيهم، ومن الأولاد كمان | [[Out]] بتيجي بعد [[Cancel]] برضه. نادر تحتاجهم: لما listener واحد على الأب بيسأل «أنهي ابن؟» |
| [[onGotPointerCapture]] | العنصر مسك المؤشر | مع الصباع بتيجي لوحدها: المتصفح بيمسكه للعنصر اللي اتلمس |
| [[onLostPointerCapture]] | بعد الرفع أو الإلغاء | آخر حاجة في السحب |

### أحداث اللمس

| الحدث | بييجي إمتى |
|---|---|
| [[onTouchStart]] | صباع لمس، بعد [[onPointerDown]] |
| [[onTouchMove]] | بيتحرّك. وبتكمّل حتى والصفحة بتعمل scroll |
| [[onTouchEnd]] | اترفع |
| [[onTouchCancel]] | النظام قطع اللمسة، بعد [[onPointerCancel]] |

[[e.touches]] كل الصوابع اللي على الشاشة، و [[e.targetTouches]] اللي على العنصر ده، و [[e.changedTouches]] اللي اتغيّر دلوقتي.

### [[onScroll]] و [[onWheel]]

- **[[onScroll]]**: اللي جوه العنصر اتحرّك، بأي طريقة: عجلة، أو صباع، أو كيبورد. الأب مبيسمعهاش. والمكان في [[e.currentTarget.scrollTop]].
- **[[onWheel]]**: العجلة لفت، حتى لو مفيش حاجة اتحركت. [[e.deltaY]] قد إيه.

[[preventDefault]] في [[onWheel]] مبتمنعش الـ scroll، والـ Console فيه:

~~~text
Unable to preventDefault inside passive event listener invocation.
~~~

React بتسمع العجلة واللمس بـ [[passive: true]]، وده وعد للمتصفح إنك مش هتوقفه. محتاج توقفه (زوم على خريطة)؟ اسمع بنفسك:

~~~jsx
useEffect(() => {
  const map = mapRef.current
  function handleWheel(e) {
    e.preventDefault()
    setZoom(z => Math.max(1, Math.min(4, z - e.deltaY / 500)))
  }
  map.addEventListener('wheel', handleWheel, { passive: false })
  return () => map.removeEventListener('wheel', handleWheel)
}, [])
~~~

### خانات الـ event

| الخانة | فيها |
|---|---|
| [[clientX]] و [[clientY]] | المكان من أول الشاشة. و [[pageX]] من أول الصفحة، و [[screenX]] من أول شاشة الجهاز |
| [[movementX]] و [[movementY]] | اتحرّك قد إيه من الحركة اللي فاتت |
| [[ctrlKey]] و [[shiftKey]] و [[altKey]] و [[metaKey]] | مين كان مضغوط معاها |
| [[relatedTarget]] | مع الدخول والخروج: العنصر التاني. لو برّه React، [[onMouseLeave]] بتدّيك [[window]] مش عنصر |
| [[pointerId]] و [[pointerType]] و [[isPrimary]] | أنهي مؤشر، ونوعه، وهو أول صباع ولا لأ |
| [[pressure]] و [[tiltX]] و [[tiltY]] و [[twist]] | للقلم: الضغط والميل. الماوس وهو دايس [[pressure]] بتاعه 0.5 |
| [[deltaX]] و [[deltaY]] و [[deltaZ]] و [[deltaMode]] | للعجلة: قد إيه، وبأنهي وحدة (0 بيكسل). [[deltaZ]] صفر في أي ماوس عادي |
| [[detail]] و [[view]] | رقم الدوسة (الكيبورد 0)، والـ [[window]] اللي حصل فيها |

### كل أنواع الـ handlers

النوع بيقول الـ [[e]] فيه إيه زيادة. في TypeScript بتكتب [[React.DragEvent<HTMLElement>]] وهكذا.

| النوع | الأحداث | الزيادة |
|---|---|---|
| [[MouseEvent]] | [[onClick]] و [[onMouseEnter]] و [[onContextMenu]] | الجدول اللي فوق |
| [[PointerEvent]] | [[onPointerDown]] وأخواتها | [[pointerId]] و [[pointerType]] |
| [[TouchEvent]] | [[onTouchStart]] وأخواتها | [[touches]] |
| [[WheelEvent]] | [[onWheel]] | [[deltaY]] و [[deltaMode]] |
| [[KeyboardEvent]] | [[onKeyDown]] و [[onKeyUp]] | درس «keyboard و focus events» |
| [[FocusEvent]] | [[onFocus]] و [[onBlur]] | [[relatedTarget]] |
| [[CompositionEvent]] | [[onCompositionStart]] وأخواتها | [[data]] |
| [[InputEvent]] | [[onBeforeInput]] | [[data]] |
| [[DragEvent]] | [[onDragStart]] وأخواتها | [[dataTransfer]]. درس «drag و clipboard» |
| [[ClipboardEvent]] | [[onCopy]] و [[onCut]] و [[onPaste]] | [[clipboardData]]. نفس الدرس |
| [[AnimationEvent]] | [[onAnimationStart]] و [[onAnimationIteration]] و [[onAnimationEnd]] | [[animationName]] و [[elapsedTime]] بالثواني، و [[pseudoElement]] (نادر: الحركة على [[::before]]) |
| [[TransitionEvent]] | [[onTransitionEnd]] | [[propertyName]] و [[elapsedTime]] و [[pseudoElement]]. بتيجي مرة لكل خاصية اتحركت |
| [[UIEvent]] | [[onScroll]] | مفيش. اقرا من [[e.currentTarget.scrollTop]] |
| [[SyntheticEvent]] (في الوثائق [[Event]]) | [[onLoad]] و [[onError]] وأحداث الفيديو | مفيش |

### الـ event object بتاع React

| الخانة | فيها |
|---|---|
| [[target]] و [[currentTarget]] | مين بدأ، ومين بيسمع (درس «انتشار الـ events»). [[nativeEvent.currentTarget]] حاجة تانية: React بتسمع من عنصر الـ root |
| [[nativeEvent]] | حدث المتصفح نفسه. ساعات نوعه غير: [[onMouseLeave]] جاية من [[mouseout]] |
| [[preventDefault()]] و [[isDefaultPrevented()]] و [[defaultPrevented]] | امنع، واتمنع ولا لأ. و [[cancelable]]: ينفع يتمنع أصلًا؟ |
| [[stopPropagation()]] و [[isPropagationStopped()]] | وقّف الطلوع، ووقف ولا لأ |
| [[bubbles]] و [[eventPhase]] | بيطلع ولا لأ، ونازل (1) ولا طالع (3). نادر تحتاجهم: عندنا [[eventPhase]] بـ 3 حتى على العنصر اللي اتداس، لأن React بتسمع من فوق. قارن [[target]] بـ [[currentTarget]] بدالها |
| [[persist()]] و [[isPersistent()]] | مبيعملوش حاجة على الويب. في كود قديم بس |
| [[isTrusted]] و [[timeStamp]] و [[type]] | من مستخدم ولا من كود، وإمتى، واسمه |

### الـ [[ref]] callback

[[ref]] بتاخد function كمان: React بتناديها بالعنصر لما يدخل الصفحة، وتنادي الـ cleanup اللي رجّعتها لما يخرج. ولو الـ function جديدة مع كل render، بتتنادى cleanup وبعدها setup في كل render. ومن غير cleanup بتيجي تاني بـ [[null]]. وفي StrictMode بتتشغّل مرة زيادة وانت بتطوّر: setup، و cleanup، و setup. الشرح في درس «DOM refs».`,
          lines: [
            R`state للمكان، و ref لبداية السحب.`,
            R`رسمة العيادة، وعليها علامة بتتحرّك.`,
            R`المكان رقمين: بالعرض وبالطول.`,
            R`مين بيشد، وبدأ منين. [[null]] يعني محدش.`,
            R`السحب والزراير الاتنين بينادوها.`,
            R`العلامة متخرجش برّه الرسمة من أي ناحية.`,
            R`كده المكان الجديد اتسجّل.`,
            R`المؤشر نزل على العلامة.`,
            R`الزرار الشمال أو أول صباع بس.`,
            R`من هنا كل حركة تيجي للعلامة، حتى برّه.`,
            R`رقم المؤشر، والفرق بينه وبين العلامة.`,
            R`السحب بدأ، ولسه مفيش رسم.`,
            R`كل حركة، بسحب أو من غير.`,
            R`مش اللي بدأ السحب؟ سيبه.`,
            R`مكان المؤشر ناقص الفرق، فالعلامة مبتنطّش.`,
            R`قفلة [[handleMove]].`,
            R`اترفع أو اتلغى، والعلامة سابته.`,
            R`خلص اللي بدأ هو بس، مش أي صباع.`,
            R`قفلة [[handleLost]].`,
            R`من هنا الرسمة والزراير.`,
            R`عنصر واحد حوالين الرسمة والزراير.`,
            R`الرسمة. [[relative]] عشان المكان يتحسب منها.`,
            R`العلامة نفسها، وهي اللي بتتشد.`,
            R`[[touchAction]] بتخلي الصباع يشد بدل ما ينزّل الصفحة.`,
            R`بيمسك المؤشر ويسجّل البداية.`,
            R`بتتنادى طول السحب، من أي مكان.`,
            R`آخر حاجة في أي سحب.`,
            R`قفلة أول الـ tag، وبعدها اللي جواه.`,
            R`الكلمة اللي على العلامة.`,
            R`قفلة العلامة، وبعدها قفلة الرسمة.`,
            R`قفلة الرسمة، وبعدها الزراير الأربعة.`,
            R`نفس النقلة من غير شد: ١٠ بيكسل.`,
            R`الناحية التانية، بنفس الحدود.`,
            R`[[y]] بتكبر لتحت، فلفوق بنطرح.`,
            R`والأخير بينزّلها لتحت 10 بيكسل.`,
            R`قفلة [[<main>]] وكل اللي جواه.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الزرار ده بيسمع ٤ أحداث. اكتب اللي هيتطبع لما: (أ) تدوس دوستين سريعتين، (ب) تدوس بالزرار اليمين، (ج) تقف عليه بـ Tab وتدوس [[Enter]]. وبعدها شغّله في [[react-lab]]. (من قسم ١ و «أحداث الماوس»)

~~~jsx src/App.jsx
export default function App() {
  return (
    <button
      onClick={e => console.log('click', e.detail)}
      onDoubleClick={() => console.log('double')}
      onAuxClick={() => console.log('aux')}
      onContextMenu={() => console.log('menu')}
    >
      سلمى
    </button>
  )
}
~~~`,
              done: R`كتبت التلات إجابات قبل ما تشغّل، وعرفت سبب أي واحدة طلعت غير اللي توقعته.`,
              sol: R`~~~text الـ Console
(أ) click 1
    click 2
    double
(ب) aux
    menu
(ج) click 0
~~~

- الدوستين بيبعتوا [[onClick]] مرتين **قبل** [[onDoubleClick]]. لو الدوسة بتفتح والدوستين بتعدّل الاسم، الاسم هيتفتح ويتقفل قبل التعديل. فمتحطش أمرين مختلفين على نفس العنصر كده.
- [[e.detail]] رقم الدوسة. والكيبورد بيبعت 0: كده تعرف إن مفيش ماوس.
- اليمين مبيبعتش [[onClick]].
- **على ماك** قايمة اليمين بتيجي مع نزول الزرار، فممكن [[menu]] تسبق [[aux]] (من MDN، متجرّبتش عندنا).` },
            { lvl: "تطبيق", t: R`**المقبض اللي بيفلت.** العمود بيتوسّع لما تشد ↔ للشمال، بس بيقف أول ما الماوس يسبق المقبض، ومش شغال بالصباع خالص. حوّله لـ pointer. (من قسم ٢ و ٣)`,
              done: R`شد ٦٠ بيكسل: العمود زاد ٦٠ والماوس برّه. المتصفح لغى السحبة: رجع للعرض اللي بدأ منه. والزرار اليمين مبيسحبش، وصباع تاني على المقبض مبيغيّرش حاجة.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleUp() {
    startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize' }}
          onMouseDown={handleDown}
          onMouseMove={handleMove}
          onMouseUp={handleUp}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`,
                checks: [
                  { say: R`شد 60 بيكسل للشمال، والمؤشر برّه المقبض: العمود زاد 60`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10); await move(190, 30); await move(140, 80); return first === 160 && w() === 220` },
                  { say: R`سبت: الحركة بعدها مبتغيّرش. وشدة تانية بتكمّل من العرض الجديد`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10); await move(160, 10); await end('pointerup', 160, 10); fire(g(), 'pointermove', 100, 10, { buttons: 0 }); await wait(15); if (w() !== 200) return false; await down(g(), 160, 10); await move(150, 10); return w() === 210` },
                  { say: R`المتصفح لغى السحبة: العمود رجع للعرض اللي بدأت منه، والسحب وقف`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10); await move(160, 10); await end('pointerup', 160, 10); await down(g(), 160, 10); await move(140, 10); if (w() !== 220) return false; await end('pointercancel', 0, 0); const a = w(); fire(g(), 'pointermove', 100, 10, { buttons: 0 }); await wait(15); return a === 200 && w() === 200` },
                  { say: R`صباع تاني نزل على المقبض واترفع: الأول مكمّل كأن مفيش حاجة`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); const o = { pointerType: 'touch' }; await down(g(), 200, 10, o); await move(180, 10, o); await other(g(), 210, 10); const a = w(); await move(150, 10, o); return a === 180 && w() === 210` },
                  { say: R`الزرار اليمين مبيبدأش سحب`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10, { button: 2, buttons: 2 }); await move(140, 10); const a = w(); await end('pointerup', 140, 10, { button: 2, buttons: 0 }); await down(g(), 200, 10); await move(190, 10); return a === 160 && w() === 170` },
                  { say: R`الصباع: [[touch-action]] على المقبض، ومش على العمود كله`, run: R`const t = s => getComputedStyle($(s)).touchAction; return t('#grip') !== 'auto' && t('#grip') !== 'pan-x' && t('#notes') === 'auto' && t('main') === 'auto'` }
                ],
                bad: [
                  { why: "pointer من غير capture", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "مفيش حاجة بتحصل مع الإلغاء: العمود فضل على اللي وصله", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "الإلغاء بيرجّع لرقم مكتوب باليد", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(160)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "السحب بيخلص في [[onPointerUp]] بس، فبعد الإلغاء لسه شغال", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onPointerUp={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "أي زرار بيسحب", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (!e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "من غير رقم المؤشر: الصباع التاني وهو بيترفع قفل سحب الأول", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "[[touchAction]] على العمود كله: الصفحة مبتنزلش من عليه", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, touchAction: 'none', display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "نسي [[touchAction]]", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` }
                ],
                also: [R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'none' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={e => { handleCancel(e); handleLost(e) }}
          onPointerUp={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const [start, setStart] = useState(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setStart({ id: e.pointerId, x: e.clientX, width })
  }

  function handleMove(e) {
    if (start?.id !== e.pointerId) return
    const next = start.width + start.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (start?.id === e.pointerId) setWidth(start.width)
  }

  function handleLost(e) {
    if (start?.id === e.pointerId) setStart(null)
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null || !e.isPrimary) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (e.isPrimary) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (e.isPrimary) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { id: e.pointerId, x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current?.id !== e.pointerId) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleCancel(e) {
    if (startRef.current?.id === e.pointerId) setWidth(startRef.current.width)
  }

  function handleLost(e) {
    if (startRef.current?.id === e.pointerId) startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={handleCancel}
          onLostPointerCapture={handleLost}
        >
          ↔
        </span>
      </div>
    </main>
  )
}
~~~

- في صفحة عربي العمود بيكبر ناحية الشمال، و [[clientX]] بتقل ناحية الشمال. عشان كده الطرح بالعكس.
- [[pan-y]] على المقبض: الحركة بالعرض ليك، وبالطول لسه scroll.
- [[onLostPointerCapture]] قفلت الحالتين، و [[onPointerCancel]] زادت إنها ترجّع العرض.
- [[id]] في التلاتة: صباع تاني على المقبض ليه أحداث هو كمان، ومن غير الرقم رفعه كان هيقفل سحب الأول.
- **الغلطة الشائعة:** تنقل [[onMouseUp]] لـ [[onPointerUp]] وخلاص. الإلغاء مفيهوش [[onPointerUp]]، فالمقبض هيفضل ماسك.` },
            { lvl: "تطبيق", t: R`**قايمة لكل صف.** الزرار اليمين على صف يفتح زرار «نادي» جنبه، وزرار ⋮ في الصف يعمل نفس الحاجة. قايمة واحدة بس مفتوحة في المرة. (من قسم ٥)`,
              done: R`يمين على كريم: «نادي» ظهرت عنده هو. يمين على منى: اتنقلت. ⋮ بتفتح وتقفل، واسمها «أوامر كريم». والزرار اليمين في خانة الملحوظة لسه بيفتح قايمة المتصفح.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id}>
            {b.name}{' '}
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}`,
                checks: [
                  { say: R`يمين على كريم بيفتح «نادي» عنده، ومن غير قايمة المتصفح`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); const p = await right(li(1)); return p && calls().length === 1 && li(1).contains(calls()[0])` },
                  { say: R`يمين على منى بعده: قايمة واحدة، وعند منى`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); await right(li(1)); await right(li(2)); return calls().length === 1 && li(2).contains(calls()[0])` },
                  { say: R`زرار ⋮ في كل صف باسم صاحبه، بيفتح ويقفل`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); const d = [0, 1, 2].map(dots); if (d.some(x => !x)) return false; if (!['سلمى', 'كريم', 'منى'].every((n, i) => d[i].getAttribute('aria-label').includes(n))) return false; await click(dots(1)); const a = calls().length === 1 && li(1).contains(calls()[0]); await click(dots(1)); return a && calls().length === 0` },
                  { say: R`«نادي» بتنادي صاحب الصف، والقايمة بتقفل`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); await right(li(2)); await click(calls()[0]); return text('[role=status]').includes('منى') && calls().length === 0` },
                  { say: R`الزرار اليمين في خانة الملحوظة لسه بتاع المتصفح`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); const a = await right($('input')); const b = await right(li(0)); return a === false && b === true` }
                ],
                bad: [
                  { why: "نسي [[preventDefault]]: القايمتين فوق بعض", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "من غير ⋮: الموبايل ملوش طريق", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "المنع على الصفحة كلها", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main onContextMenu={e => e.preventDefault()}>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "القايمة مبتقفلش بعد الاختيار", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "[[onAuxClick]] بدل [[onContextMenu]]: قايمة المتصفح بتفتح كمان", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onAuxClick={() => setOpenId(b.id)}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "كل الزراير اسمها واحد", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label="أوامر" aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

function Row({ onOpen, children }) {
  function handleMenu(e) {
    e.preventDefault()
    onOpen()
  }
  return <li onContextMenu={handleMenu}>{children}</li>
}

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <Row key={b.id} onOpen={() => setOpenId(b.id)}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </Row>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}`,
                  R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={b.name + ': أوامر'} aria-expanded={openId === b.id} onClick={() => setOpenId(now => (now === b.id ? null : b.id))}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}
~~~

- state واحدة ([[openId]]) فيها **مين** مفتوح، فمستحيل اتنين يبقوا مفتوحين.
- [[onContextMenu]] على الـ [[<li>]]: أي حتة في الصف، والمنع للصف ده بس.
- **الغلطة الشائعة:** المنع على الصفحة كلها. اللي عايز يلزق في خانة أو يصحح كلمة، قايمته راحت.` },
            { lvl: "تطبيق", t: R`**طلب مع كل حركة.** كل كارت بيطلب ملف صاحبه لما تقف عليه. عدّي الماوس من الاسم للزرار وانت جوه نفس الكارت، وعدّ السطور في الـ Console. خلّيها وقفة واحدة بطلب واحد. (من قسم ٤)`,
              done: R`التنقل جوه الكارت مبيطلبش. من كارت لكارت: طلب لكل واحد، والأول بيقفل. ولو خرجت ودخلت تاني، طلب جديد.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleOver() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseOver={handleOver} onMouseOut={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}`,
                checks: [
                  { say: R`وقفة على سلمى: الملحوظة ظهرت بطلب واحد، ولما خرجت اختفت`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); const a = !!info(0) && asks('سلمى') === 1; await go(name(0), $('#other')); return a && !info(0)` },
                  { say: R`من الاسم للزرار وراجع: لسه ظاهرة، ونفس الطلب`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); await go(name(0), btn(0)); const a = !!info(0); await go(btn(0), name(0)); return a && !!info(0) && asks('سلمى') === 1` },
                  { say: R`من سلمى لكريم على طول: الأولى قفلت، وطلب واحد لكريم`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); await go(name(0), btn(1)); return !info(0) && !!info(1) && asks('سلمى') === 1 && asks('كريم') === 1` },
                  { say: R`خرج ودخل تاني: طلب جديد`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); await go(name(0), $('#other')); await go($('#other'), btn(0)); return !!info(0) && asks('سلمى') === 2` }
                ],
                bad: [
                  { why: "مسك [[onMouseOver]] ومنع الطلب التاني: مبيطلبش لما ترجع", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  const [asked, setAsked] = useState(false)

  function handleEnter() {
    if (!asked) console.log('طلب ملف ' + name)
    setAsked(true)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter} onMouseLeave={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` },
                  { why: "دخول بـ enter، وخروج لسه بـ [[onMouseOut]]: بتختفي وانت جوه", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter} onMouseOut={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` },
                  { why: "شال الخروج: مبتختفيش", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` },
                  { why: "السمع على الاسم بس: الزرار برّه الحسبة", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card">
      <b onMouseEnter={handleEnter} onMouseLeave={() => setOpen(false)}>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onPointerEnter={handleEnter} onPointerLeave={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseOver={e => { if (!e.currentTarget.contains(e.relatedTarget)) handleEnter() }} onMouseOut={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter} onMouseLeave={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}
~~~

- [[onMouseOver]] بيطلع من كل ابن. من الاسم للزرار: خروج من ابن ودخول ابن، فالكارت سمع الاتنين وطلب تاني.
- [[onMouseEnter]] و [[onMouseLeave]] بيسألوا عن الكارت كله.
- **الغلطة الشائعة:** تغيّر واحدة وتنسى التانية. enter مع out: الملحوظة بتختفي أول ما تتحرك جوه الكارت.
- على الموبايل مفيش وقوف. لو الملحوظة مهمة، زوّد زرار يفتحها.` },
            { lvl: "تحدي", t: R`**توقيع المريض.** اللوحة بترسم الخطوط اللي في [[lines]]: كل خط array نقط بشكل [["10,20"]]. خلّي المؤشر يرسم: كل دوسة خط جديد، ولو خرج برّه اللوحة الخط يكمّل. (من قسم ٢ و ٣)`,
              done: R`خطين منفصلين. الحركة من غير دوس مبترسمش. اللمسة اللي المتصفح لغاها بتشيل خطها هي بس. كف الإيد اللي لمس وانت بتوقّع ملوش نقط في الخط. و «امسح» بتفضّي.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f' }}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}`,
                checks: [
                  { say: R`دوسة وحركتين: خط واحد بـ 3 نقط، محسوبين من أول اللوحة`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await move(...at(50, 45)); const l = lines(); return l.length === 1 && l[0].join(' ') === '10,20 30,40 50,45'` },
                  { say: R`سبت وبدأت من مكان تاني: خطين منفصلين`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await end('pointerup', ...at(30, 40)); fire(svg(), 'pointermove', ...at(99, 99), { buttons: 0 }); await wait(15); await down(svg(), ...at(100, 20)); await move(...at(120, 40)); const l = lines(); return l.length === 2 && l[0].length === 2 && l[1].join(' ') === '100,20 120,40'` },
                  { say: R`الحركة من غير دوس مبترسمش`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); fire(svg(), 'pointermove', ...at(30, 30), { buttons: 0 }); await wait(20); const a = lines().length; await down(svg(), ...at(10, 20)); return a === 0 && lines().length === 1` },
                  { say: R`الصباع: اللوحة ليك، ولو المتصفح لغى اللمسة خطها بس بيتشال`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); if (getComputedStyle(svg()).touchAction !== 'none') return false; await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await end('pointerup', 0, 0); await down(svg(), ...at(60, 60)); await move(...at(70, 70)); await end('pointercancel', 0, 0); fire(svg(), 'pointermove', ...at(90, 90), { buttons: 0 }); await wait(15); const l = lines(); return l.length === 1 && l[0].join(' ') === '10,20 30,40'` },
                  { say: R`كف لمس اللوحة واترفع وانت بترسم: خط واحد بنقطك انت بس، ومكمّل`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); const o = { pointerType: 'touch' }; await down(svg(), ...at(10, 20), o); await move(...at(30, 40), o); await other(svg(), ...at(200, 100)); await move(...at(50, 45), o); const l = lines(); return l.length === 1 && l[0].join(' ') === '10,20 30,40 50,45'` },
                  { say: R`«امسح» بتفضّي، وتقدر توقّع من جديد`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
// another finger lands on el, moves and lifts: the browser gives it to el by itself
const other = async (el, x, y) => { const two = { pointerId: 2, pointerType: 'touch', isPrimary: false }; fire(el, 'pointerdown', x, y, two); held.set(2, el); fire(el, 'pointermove', x - 40, y + 30, two); fire(el, 'pointerup', x - 40, y + 30, two); held.delete(2); fire(el, 'lostpointercapture', x - 40, y + 30, two); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await end('pointerup', 0, 0); await click('button'); const a = lines().length; await down(svg(), ...at(5, 5)); await move(...at(6, 7)); return a === 0 && lines().length === 1 && lines()[0].join(' ') === '5,5 6,7'` }
                ],
                bad: [
                  { why: "من غير capture: الخط بيتقطع برّه اللوحة", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "[[pointOf(e)]] جوه الـ updater: [[currentTarget]] بقى [[null]] ساعتها", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    setLines(all => [...all.slice(0, -1), [...all.at(-1), pointOf(e)]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "كله خط واحد: الدوسة الجديدة بتكمّل القديم", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines(lines.length ? [[...lines[0], pointOf(e)]] : [[pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "الإلغاء بيمسح كل الخطوط", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines([])}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "مش عارف مين بيرسم: نقط الكف دخلت في الخط", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current === null) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "النقط محسوبة من أول الشاشة", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX) + ',' + Math.round(e.clientY)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "بيرسم من غير دوس", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (lines.length === 0) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!e.isPrimary || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (e.isPrimary) setLines(all => all.slice(0, -1))
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    const point = pointOf(e)
    setLines(all => [...all, [point]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    const point = pointOf(e)
    setLines(all => all.map((l, i) => (i === all.length - 1 ? [...l, point] : l)))
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = e.pointerId
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (drawingRef.current !== e.pointerId) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  function handleCancel(e) {
    if (drawingRef.current === e.pointerId) setLines(all => all.slice(0, -1))
  }

  function handleLost(e) {
    if (drawingRef.current === e.pointerId) drawingRef.current = null
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={handleCancel}
        onLostPointerCapture={handleLost}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}
~~~

- النقطة اتحسبت **برّه** الـ updater. [[e.currentTarget]] موجودة وقت الحدث بس، والـ updater ممكن يتنادى بعدها.
- الخط الأخير بيتعمل من جديد بنسخة، والباقي زي ما هو.
- [[drawingRef]] فيها **رقم** اللي بيرسم، مش [[true]]: اللي بيوقّع على تابلت كفه بيلمس اللوحة.
- الـ [[key={i}]] هنا سليمة: الخطوط بتزيد وتنقص من الآخر، ومفيش فيها state.
- **الغلطة الشائعة:** تنسى الإلغاء، فأول scroll بالصباع بيسيب نقطة في التوقيع.` }
          ],
          sol: R`مع الـ capture العلامة بتوصل لحافة الرسمة وتقف عليها، والماوس برّه. من غيره بتقف مكانها أول ما الماوس يسبقها. و [[onLostPointerCapture]] مبتجيش، فلو رجعت بالماوس فوقها من غير ما تدوس، بتمشي معاه.`,
          ref: [
            { t: "react.dev: Common components (mouse and pointer events)", url: "https://react.dev/reference/react-dom/components/common#handling-pointer-events" },
            { t: "react.dev: PointerEvent handler function", url: "https://react.dev/reference/react-dom/components/common#pointerevent-handler" },
            { t: "MDN: Pointer events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events" },
            { t: "MDN: setPointerCapture()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture" },
            { t: "MDN: touch-action", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action" },
            { t: "W3C: Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" }
          ]
        },
        {
          cmd: "keyboard و focus events",
          title: "الكيبورد والـ focus والكتابة العربي واليابانية",
          learn: R`تخلّي جدول كامل ياخد وقفة Tab واحدة والأسهم تتنقل جواه في الاتجاه الصح، وتعرف المؤشر خرج من الجزء كله ولا اتنقل جواه، وتخلّي Enter متبعتش كلمة لسه بتتكتب.`,
          out: R`جدول مواعيد من ١٢ خانة، توصل لأي واحدة فيه وتختارها من غير ماوس.`,
          pre: [{ to: "react/events", why: R`[[onChange]] وإرسال الفورم` }, { to: "react/compound components", why: R`وقفة Tab واحدة والأسهم في صف تابات` }, { to: "react/DOM refs", why: R`[[focus()]] على عنصر` }],
          desc: R`أي حاجة بتتعمل بالماوس لازم تتعمل من الكيبورد. هنا هتستخدم [[onKeyDown]] و [[tabIndex]] عشان تتنقل، و [[onFocus]] و [[onBlur]] عشان تعرف المؤشر فين، وأحداث الـ composition عشان الناس اللي بتركّب الحرف من كذا دوسة.`,
          example: R`import { useState } from 'react'

const days = ['السبت', 'الحد', 'الاتنين']

export default function DayPicker() {
  const [active, setActive] = useState(0)

  function handleKeyDown(e) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.firstChild.focus()
  }

  return (
    <ul onKeyDown={handleKeyDown}>
      {days.map((day, i) => (
        <li key={day}>
          <button tabIndex={i === active ? 0 : -1} onFocus={() => setActive(i)}>{day}</button>
        </li>
      ))}
    </ul>
  )
}`,
          try: R`حط خانة قبل القايمة وخانة بعدها، وامشي بـ Tab من الأولى للتانية: كام دوسة؟ وبعدها امسح [[onFocus]]، واتنقل بالسهم لتحت مرتين. توقّع: هتقف فين؟`,
          flag: "script",
          deep: {
            why: R`فيه ناس مبتقدرش تمسك ماوس، وموظف الاستقبال السريع مبيرفعش إيده من الكيبورد. والصفحة اللي ٤٠ خانة فيها ٤٠ وقفة Tab محدش بيكمّلها.`,
            how: R`زرار Tab بيقف على كل عنصر الـ [[tabIndex]] بتاعه صفر. واحد بس في المجموعة بياخد 0 والباقي -1، والسهم بينقل المؤشر بـ [[focus()]]. ولما العنصر ياخد المؤشر، [[onFocus]] بتسجّل إنه هو اللي بقى 0، فالماوس والكيبورد بيوصلوا لنفس الـ state. ولو خرجت بـ Tab ورجعت، بتقف على آخر واحد كنت عليه.`,
            when: R`مجموعة عناصر شبه بعض: جدول، وقايمة، وتقويم، وشريط أدوات. تلات زراير عاديين؟ سيب Tab يعدّي عليهم.`,
            mistakes: R`السهم الشمال هو «اللي قبله» في صفحة عربي (قسم ١). [[onBlur]] على الأب من غير [[relatedTarget]] (قسم ٣). [[e.isComposing]] في React: مش موجودة، ومفيش تحذير (قسم ٤). مسح بـ [[Delete]] من غير [[e.repeat]]: إيدك طوّلت، والقايمة فضيت (قسم ٢). [[tabIndex={3}]]: بتبوّظ ترتيب الصفحة كلها (قسم ١).`
          },
          teach: R`## المشكلة: ١٣ دوسة عشان توصل للزرار

سيب الماوس. دوس في خانة الاسم، ووصّل لزرار «أكّد» بـ Tab بس، وعدّ:

~~~react 260 من الخانة لـ «أكّد» بـ Tab App.jsx
const doctors = ['د. سلمى', 'د. كريم', 'د. منى']
const hours = ['4:00', '4:30', '5:00', '5:30']

export default function App() {
  return (
    <main>
      <input aria-label="الاسم" placeholder="الاسم" />
      {doctors.map(doctor => (
        <p key={doctor}>
          {doctor} {hours.map(hour => <button key={hour}>{hour}</button>)}
        </p>
      ))}
      <button>أكّد</button>
    </main>
  )
}
~~~

١٣. ولو الجدول أسبوع كامل، اللي بالكيبورد مش هيكمّل. في التابات (درس «compound components») كان عندك صف واحد. هنا صفوف وأعمدة.

---

## ١. وقفة واحدة للجدول: [[tabIndex]]

| | زرار Tab | [[focus()]] من الكود |
|---|---|---|
| [[tabIndex={0}]] | بيقف عليه في مكانه | آه |
| [[tabIndex={-1}]] | بيعدّيه | آه |
| [[tabIndex={3}]] | بيروحله **قبل** الصفحة كلها | آه |

التالتة متستخدمهاش: ترتيب الصفحة بيبقى غير اللي على الشاشة. (مثال وثائق React نفسه فيه [[tabIndex={1}]]، والوثائق في وصف الـ prop بتقول 0 و -1 بس.)

خانة واحدة 0 والباقي -1، والأسهم بتنقل:

~~~react 300 Tab، وبعدها الأسهم و Home و End App.jsx
import { useState } from 'react'

const doctors = ['د. سلمى', 'د. كريم', 'د. منى']
const hours = ['4:00', '4:30', '5:00', '5:30']

export default function App() {
  const [active, setActive] = useState('0-0')
  const [picked, setPicked] = useState('')

  function handleKeyDown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    const [row, col] = e.target.dataset.at.split('-').map(Number)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = {
      ArrowDown: [row + 1, col],
      ArrowUp: [row - 1, col],
      ArrowRight: [row, col + step],
      ArrowLeft: [row, col - step],
      Home: [row, 0],
      End: [row, hours.length - 1],
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    e.currentTarget.querySelector('[data-at="' + next.join('-') + '"]')?.focus()
  }

  return (
    <main>
      <input aria-label="الاسم" placeholder="الاسم" />
      <div style={{ overflowX: 'auto' }}>
        <table role="grid" aria-label="مواعيد بكرة" style={{ whiteSpace: 'nowrap' }} onKeyDown={handleKeyDown}>
          <tbody>
            {doctors.map((doctor, row) => (
              <tr key={doctor}>
                <th>{doctor}</th>
                {hours.map((hour, col) => {
                  const at = row + '-' + col
                  return (
                    <td key={hour}>
                      <button
                        data-at={at}
                        tabIndex={at === active ? 0 : -1}
                        aria-pressed={at === picked}
                        onFocus={() => setActive(at)}
                        onClick={() => setPicked(at)}
                      >
                        {hour}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button>أكّد</button>
    </main>
  )
}
~~~

~~~text الخانة اللي عليها المؤشر بعد كل دوسة
Tab         د. سلمى 4:00
ArrowLeft   د. سلمى 4:30
ArrowDown   د. كريم 4:30
End         د. كريم 5:30
ArrowLeft   د. كريم 5:30
Tab         أكّد
Shift+Tab   د. كريم 5:30
~~~

- **listener واحد على الجدول:** الحدث بيطلع، و [[e.target]] هي الخانة.
- **السهم الشمال = اللي بعده** عشان الصفحة عربي. نفس سطر [[getComputedStyle]] بتاع التابات.
- **[[onFocus]] هي اللي بتسجّل**، مش السهم. فلو حد داس بالماوس على 5:00، الأسهم بتكمّل من عندها.
- **على الحافة بيقف:** [[querySelector]] ملقتش خانة، و [[?.]] سكتت. الجدول مبيلفّش زي التابات.
- [[role="grid"]]: قارئ الشاشة بيعرف إن التنقل هنا بالأسهم. و Enter والمسافة شغالين لوحدهم، لأنها [[<button>]].

---

## ٢. [[onKeyDown]] و [[onKeyUp]]

~~~react 100 اكتب حرف، وسيب إيدك على حرف App.jsx
export default function App() {
  return (
    <input
      aria-label="اكتب"
      onKeyDown={e => console.log('down', e.key, e.code, e.repeat ? 'متكررة' : '')}
      onKeyUp={e => console.log('up', e.key, e.code)}
    />
  )
}
~~~

- **[[down]]** بتتكرر طول ما إيدك نازلة، و [[e.repeat]] بتقول دي تكرار. للمسح والإرسال خد الأولى بس. و **[[up]]** مرة واحدة.
- [[preventDefault]] بتنفع في [[down]] بس: لما [[up]] تيجي الحرف اتكتب.
- **[[key]]** اللي اتكتب («س»)، و **[[code]]** مكان الزرار ([[KeyS]]) مهما كانت اللغة. للأسهم و Enter استخدم [[key]]. واختصار فيه حرف؟ درس «Ctrl+S واقف على الكيبورد العربي» في كورس JavaScript.
- الاتنين بيوصلوا بس لو المؤشر **جوه** العنصر.

---

## ٣. خرج، ولا اتنقل جواه؟ [[onBlur]] و [[relatedTarget]]

كارت بيتحفظ لما تخلّص وتخرج منه. دوس Tab من الاسم للموبايل، وبعدها برّه:

~~~react 170 Tab من الاسم للموبايل، وبعدها برّه App.jsx
export default function App() {
  function handleFocus(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) console.log('دخل الكارت')
    console.log('على', e.target === e.currentTarget ? 'الكارت نفسه' : e.target.name)
  }

  function handleBlur(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) console.log('خرج من الكارت: نحفظ')
  }

  return (
    <main>
      <section tabIndex={-1} onFocus={handleFocus} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" /> <input name="phone" aria-label="الموبايل" />
      </section>
      <p><button>برّه الكارت</button></p>
    </main>
  )
}
~~~

~~~text الـ Console
دخل الكارت
على name
على phone
خرج من الكارت: نحفظ
~~~

- في React الاتنين بيطلعوا للأب، فالكارت بيسمع كل خانة جواه.
- **[[e.relatedTarget]]** الطرف التاني: في [[onBlur]] رايح فين، وفي [[onFocus]] جاي منين. جوه الكارت؟ اتنقل بس. برّه؟ دخل أو خرج.
- **[[null]]** معناها مكان مبياخدش المؤشر، أو تاب تاني. و [[contains(null)]] بـ [[false]]: خرج.
- **[[tabIndex={-1}]] على الكارت:** من غيرها، الدوسة على فاضي **جوه** الكارت بتيجي [[null]]، فتتحسب خروج. جرّب: دوس جنب الخانتين، وامسحها ودوس تاني.

---

## ٤. Enter اللي بعتت نص كلمة

في الياباني والصيني الحرف بيتركّب من كذا دوسة، والكيبورد بيعرض اقتراحات، و **Enter بتختار الاقتراح**. اسمها composition. الجدول ده من محاكاة كتابة 二 في Chrome، والترتيب على جهازك ممكن يختلف:

| الحدث | المكتوب | [[e.nativeEvent.isComposing]] |
|---|---|---|
| [[onCompositionStart]] | | |
| [[onChange]] | ｎ | true |
| [[onChange]] | に | true |
| [[onKeyDown Enter]] | | **true** |
| [[onCompositionEnd]] | 二 | |
| [[onKeyDown Enter]] | | false |

لو خانة الشات بتبعت مع أي Enter، الرسالة هتتبعت بـ [[に]]. الحل حسب الخانة:

- **سطر واحد:** [[<input>]] جوه [[<form onSubmit>]]، ومن غير [[onKeyDown]] خالص. المتصفح عارف Enter دي للاقتراح ولا للإرسال.
- **[[<textarea>]]:** مفيهاش إرسال بـ Enter، فبتكتبه انت:

~~~jsx
function handleKeyDown(e) {
  if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
  e.preventDefault()
  send()
}
~~~

- **[[keyCode === 229]]** معناها «الكيبورد الياباني هو اللي أخد الدوسة». في متصفحات [[compositionend]] بتيجي قبل الـ Enter، فـ [[isComposing]] بتبقى [[false]] والـ [[keyCode]] لسه 229 (من MDN).
- **[[e.isComposing]]** من غير [[nativeEvent]] بـ [[undefined]]: React مش ناقلاها، ومفيش تحذير.

**والعربي؟** على كيبورد الكمبيوتر الحرف بييجي جاهز ومفيش composition. على الموبايل كيبوردات كتير بتركّب الكلمة كلها بأي لغة، و [[key]] ممكن تيجي [[Unidentified]] (من MDN، متجرّبتش عندنا). فاللي اتكتب خده من [[onChange]]، مش من [[onKeyDown]].

---

## الخلاصة

| عايز | تكتب |
|---|---|
| وقفة Tab واحدة لمجموعة | [[tabIndex]]: واحد 0 والباقي -1، و [[onFocus]] بتسجّل مين |
| تنقّل | [[onKeyDown]] على الأب، و [[e.key]]، والاتجاه من الصفحة |
| خرج من الجزء كله | [[!e.currentTarget.contains(e.relatedTarget)]] |
| Enter بتبعت | [[<form>]]. وفي [[<textarea>]]: الشرط اللي في قسم ٤ |

---

## للرجوع: كل حدث وبييجي إمتى

من تشغيل Chrome 159 مع React 19.3.1. دوسة على «س» بالترتيب: [[onKeyDown]]، [[onBeforeInput]]، [[onChange]]، [[onKeyUp]]، [[onSelect]].

### أحداث الكيبورد والـ focus

| الحدث | بييجي إمتى | لاحظ |
|---|---|---|
| [[onKeyDown]] | الزرار نزل، وبيتكرر | [[e.repeat]] بتقول دي تكرار |
| [[onKeyUp]] | اترفع | بتيجي للي عليه المؤشر **ساعتها**، حتى لو [[down]] كانت عند غيره |
| [[onFocus]] | العنصر أو حاجة جواه أخدت المؤشر | بتطلع في React |
| [[onBlur]] | المؤشر سابه | قبل [[onFocus]] بتاعة التاني |

[[onKeyPress]] قديمة. الوثائق بتقول [[onKeyDown]] أو [[onBeforeInput]] بدالها.

### أحداث التركيب (composition)

| الحدث | بييجي إمتى | [[e.data]] |
|---|---|---|
| [[onCompositionStart]] | بدأ يركّب | فاضية |
| [[onCompositionUpdate]] | مع كل تغيير. نادر تحتاجها: لو بتعرض اقتراحات وهو لسه بيركّب | اللي متركّب لحد دلوقتي |
| [[onCompositionEnd]] | اختار أو لغى | النص النهائي |

### [[onBeforeInput]]: قبل ما الحرف يتكتب

[[e.data]] الحرف اللي جاي، و [[preventDefault]] بتمنعه. بس مبتيجيش مع المسح، وفي التركيب بتيجي مرة في الآخر. دي نسخة من عند React مش [[beforeinput]] بتاعة المتصفح (الاسم واحد، والوثائق منبّهة). للتنضيف العادي [[onChange]] أبسط.

### [[onSelect]]: التحديد اتغيّر

المؤشر اتنقل أو جزء اتحدد جوه خانة: [[e.target.selectionStart]] و [[selectionEnd]]. بتيجي مع الأسهم وبعد كل حرف، مش مع التظليل بس. تنفع لزرار «خلّي المتحدد Bold».

### خانات الـ KeyboardEvent

| الخانة | فيها |
|---|---|
| [[key]] و [[code]] و [[repeat]] | الحرف، والمكان، وتكرار ولا لأ |
| [[ctrlKey]] و [[shiftKey]] و [[altKey]] و [[metaKey]] | مضغوط معاها ولا لأ. [[metaKey]] هي Cmd أو زرار ويندوز |
| [[getModifierState('CapsLock')]] | تنبّه إن Caps شغالة وهو بيكتب كلمة السر |
| [[location]] | شمال ولا يمين (في [[Shift]])، ولا لوحة الأرقام |
| [[keyCode]] | رقم الزرار، من زمان. لسه مفيد في حاجة واحدة: 229 (قسم ٤) |
| [[which]] و [[charCode]] | زيه، وفي كود قديم بس |`,
          lines: [
            R`محتاجين نفتكر مين عليه الدور في Tab.`,
            R`الأيام، وكل يوم زرار.`,
            R`قايمة بتتنقل فيها بالسهمين.`,
            R`رقم الزرار اللي Tab بتقف عليه.`,
            R`بتسمع لأي زرار جوه القايمة.`,
            R`تحت يعني اللي بعده، وفوق يعني اللي قبله.`,
            R`أي زرار تاني سيبه للمتصفح.`,
            R`من غيرها الصفحة بتنزل مع السهم.`,
            R`وصل للآخر؟ [[?.]] بتسكت ومبيحصلش حاجة.`,
            R`كده المؤشر اتنقل، والـ state لسه.`,
            R`من هنا شكل القايمة على الشاشة.`,
            R`listener واحد على الأب، والحدث بيطلعله.`,
            R`صف لكل يوم، و [[i]] رقمه.`,
            R`الاسم فريد، فينفع [[key]] هنا.`,
            R`واحد بس بـ 0. و [[onFocus]] بتسجّل مين أخد المؤشر.`,
            R`قفلة صف اليوم الواحد.`,
            R`قفلة الـ [[map]] بتاعة الأيام.`,
            R`قفلة القايمة، وآخر عنصر فيها.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب اللي هيتطبع لما: (أ) المؤشر في الخانة وتكتب [[a]]، (ب) تروح للزرار بـ Tab وتدوس Enter (دوسة Tab نفسها بتطبع إيه؟)، (ج) تدوس على مكان فاضي في الصفحة وتكتب [[a]]. وبعدها شغّله في [[react-lab]]. (من قسم ٢)

~~~jsx src/App.jsx
export default function App() {
  return (
    <main onKeyDown={e => console.log('main', e.key)}>
      <input aria-label="الاسم" onKeyDown={e => console.log('input', e.key)} />
      <button onClick={() => console.log('click')}>أكّد</button>
    </main>
  )
}
~~~`,
              done: R`كتبت التلات إجابات قبل ما تشغّل، وعرفت سبب أي واحدة طلعت غير اللي توقعته.`,
              sol: R`~~~text الـ Console
(أ) input a
    main a
(ب) input Tab
    main Tab
    main Enter
    click
(ج) مفيش
~~~

- الحدث بيبدأ من العنصر اللي عليه المؤشر، ويطلع. و Tab نفسها [[keydown]] عادية، بتيجي للخانة **اللي سايبها**.
- المتصفح بيحوّل Enter على [[<button>]] لـ click لوحده، بعد الـ keydown.
- في (ج) المؤشر على [[body]]، فالحدث عمره ما بيدخل [[<main>]]. لو عايز اختصار شغّال في أي مكان، بيتسمع على [[document]] في effect (درس «useEffect»).
- **الغلطة الشائعة:** تحط اختصار الصفحة كلها على [[<main>]]، وتستغرب إنه مبيشتغلش غير بعد ما تدوس في خانة.` },
            { lvl: "تطبيق", t: R`**بيحفظ وانت لسه جوه.** الكارت بيحفظ مع كل خانة تسيبها، حتى لو رايح للخانة اللي جنبها. خلّيه يحفظ مرة واحدة لما المؤشر يخرج من الكارت كله، وبس لو فيه حاجة اتغيّرت. والدوسة على فاضي **جوه** الكارت مش خروج. (من قسم ٣)`,
              done: R`من الاسم للموبايل: مفيش حفظ. خرجت بعد تعديل: حفظ واحد بآخر كلام. خرجت من غير تعديل: ولا حاجة. دوسة على فاضي جوه الكارت: مفيش حفظ. وبرّه الكارت أو تاب تاني: ده خروج.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur() {
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}`,
                checks: [
                  { say: R`من الاسم للموبايل بعد تعديل: مفيش حفظ`, run: R`const inp = n => $('[name=' + n + ']'), leave = async (from, to) => { Object.defineProperty(document, 'activeElement', { configurable: true, get: () => to ?? document.body }); from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to })); if (to) to.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: from })); await wait(20); delete document.activeElement }
const inside = async () => { const c = $('#card'), m = new MouseEvent('mousedown', { bubbles: true, cancelable: true }), to = c.hasAttribute('tabindex') ? c : null; c.dispatchEvent(m); if (!m.defaultPrevented) await leave(inp('phone'), to); return !m.defaultPrevented && to ? c : inp('phone') }
const type = async (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(15) }
const saves = () => logs().filter(l => l.includes('حفظ')); await type(inp('name'), 'سلمى علي'); await leave(inp('name'), inp('phone')); return saves().length === 0 && inp('name').value === 'سلمى علي'` },
                  { say: R`الخروج بعد تعديل خانتين: حفظ واحد فيه الاتنين`, run: R`const inp = n => $('[name=' + n + ']'), leave = async (from, to) => { Object.defineProperty(document, 'activeElement', { configurable: true, get: () => to ?? document.body }); from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to })); if (to) to.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: from })); await wait(20); delete document.activeElement }
const inside = async () => { const c = $('#card'), m = new MouseEvent('mousedown', { bubbles: true, cancelable: true }), to = c.hasAttribute('tabindex') ? c : null; c.dispatchEvent(m); if (!m.defaultPrevented) await leave(inp('phone'), to); return !m.defaultPrevented && to ? c : inp('phone') }
const type = async (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(15) }
const saves = () => logs().filter(l => l.includes('حفظ')); await type(inp('name'), 'سلمى علي'); await leave(inp('name'), inp('phone')); await type(inp('phone'), '0111'); await leave(inp('phone'), $('#out')); return saves().length === 1 && saves()[0].includes('سلمى علي') && saves()[0].includes('0111')` },
                  { say: R`دخل وخرج من غير تعديل: مفيش حفظ`, run: R`const inp = n => $('[name=' + n + ']'), leave = async (from, to) => { Object.defineProperty(document, 'activeElement', { configurable: true, get: () => to ?? document.body }); from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to })); if (to) to.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: from })); await wait(20); delete document.activeElement }
const inside = async () => { const c = $('#card'), m = new MouseEvent('mousedown', { bubbles: true, cancelable: true }), to = c.hasAttribute('tabindex') ? c : null; c.dispatchEvent(m); if (!m.defaultPrevented) await leave(inp('phone'), to); return !m.defaultPrevented && to ? c : inp('phone') }
const type = async (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(15) }
const saves = () => logs().filter(l => l.includes('حفظ')); await leave(inp('name'), $('#out')); return saves().length === 0 && (await type(inp('name'), 'منى'), await leave(inp('name'), $('#out')), saves().length === 1)` },
                  { say: R`دوسة على فاضي جوه الكارت: مفيش حفظ، والخروج بعدها بيحفظ مرة`, run: R`const inp = n => $('[name=' + n + ']'), leave = async (from, to) => { Object.defineProperty(document, 'activeElement', { configurable: true, get: () => to ?? document.body }); from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to })); if (to) to.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: from })); await wait(20); delete document.activeElement }
const inside = async () => { const c = $('#card'), m = new MouseEvent('mousedown', { bubbles: true, cancelable: true }), to = c.hasAttribute('tabindex') ? c : null; c.dispatchEvent(m); if (!m.defaultPrevented) await leave(inp('phone'), to); return !m.defaultPrevented && to ? c : inp('phone') }
const type = async (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(15) }
const saves = () => logs().filter(l => l.includes('حفظ')); await type(inp('phone'), '0122'); const from = await inside(), a = saves().length; await leave(from, $('#out')); return a === 0 && saves().length === 1 && saves()[0].includes('0122')` },
                  { say: R`المؤشر راح لمكان مش معروف (فاضي برّه الكارت): بيحفظ`, run: R`const inp = n => $('[name=' + n + ']'), leave = async (from, to) => { Object.defineProperty(document, 'activeElement', { configurable: true, get: () => to ?? document.body }); from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to })); if (to) to.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: from })); await wait(20); delete document.activeElement }
const inside = async () => { const c = $('#card'), m = new MouseEvent('mousedown', { bubbles: true, cancelable: true }), to = c.hasAttribute('tabindex') ? c : null; c.dispatchEvent(m); if (!m.defaultPrevented) await leave(inp('phone'), to); return !m.defaultPrevented && to ? c : inp('phone') }
const type = async (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(15) }
const saves = () => logs().filter(l => l.includes('حفظ')); await type(inp('phone'), '0122'); await leave(inp('phone'), null); return saves().length === 1 && saves()[0].includes('0122')` },
                  { say: R`خروج تاني من غير جديد مبيحفظش، وتعديل جديد بيحفظ`, run: R`const inp = n => $('[name=' + n + ']'), leave = async (from, to) => { Object.defineProperty(document, 'activeElement', { configurable: true, get: () => to ?? document.body }); from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to })); if (to) to.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: from })); await wait(20); delete document.activeElement }
const inside = async () => { const c = $('#card'), m = new MouseEvent('mousedown', { bubbles: true, cancelable: true }), to = c.hasAttribute('tabindex') ? c : null; c.dispatchEvent(m); if (!m.defaultPrevented) await leave(inp('phone'), to); return !m.defaultPrevented && to ? c : inp('phone') }
const type = async (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(15) }
const saves = () => logs().filter(l => l.includes('حفظ')); await type(inp('phone'), '0122'); await leave(inp('phone'), $('#out')); await leave(inp('name'), $('#out')); const a = saves().length; await type(inp('phone'), '0133'); await leave(inp('phone'), $('#out')); return a === 1 && saves().length === 2` }
                ],
                bad: [
                  { why: "الكارت من غير [[tabIndex]]: الدوسة على فاضي جواه اتحسبت خروج", code: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (patient.name === saved.name && patient.phone === saved.phone) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}` },
                  { why: "[[relatedTarget]] فاضية اتحسبت «لسه جوه»: الدوسة على فاضي ضيّعت التعديل", code: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (!e.relatedTarget || e.currentTarget.contains(e.relatedTarget)) return
    if (patient.name === saved.name && patient.phone === saved.phone) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}` },
                  { why: "[[e.target]] بدل [[e.currentTarget]]: الخانة مفيهاش الخانة التانية", code: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.target.contains(e.relatedTarget)) return
    if (patient.name === saved.name && patient.phone === saved.phone) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}` },
                  { why: "شرط التغيير ناقص: بيحفظ كل خروج", code: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}` },
                  { why: "قارن الـ object نفسه بالقديم، ومسجّلش اللي اتحفظ", code: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (patient === saved) return
    console.log('حفظ', patient.name, patient.phone)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}` },
                  { why: "الحفظ على خانة الموبايل بس", code: R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (patient.name === saved.name && patient.phone === saved.phone) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" tabIndex={-1}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" onBlur={handleBlur} value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (patient === saved) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [dirty, setDirty] = useState(false)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
    setDirty(true)
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (!dirty) return
    console.log('حفظ', patient.name, patient.phone)
    setDirty(false)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    const card = e.currentTarget
    setTimeout(() => {
      if (card.contains(document.activeElement)) return
      if (patient.name === saved.name && patient.phone === saved.phone) return
      console.log('حفظ', patient.name, patient.phone)
      setSaved(patient)
    })
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (patient.name === saved.name && patient.phone === saved.phone) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" onMouseDown={e => e.target === e.currentTarget && e.preventDefault()} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [patient, setPatient] = useState({ name: 'سلمى', phone: '0100' })
  const [saved, setSaved] = useState(patient)

  function handleChange(e) {
    setPatient({ ...patient, [e.target.name]: e.target.value })
  }

  function handleBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    if (patient.name === saved.name && patient.phone === saved.phone) return
    console.log('حفظ', patient.name, patient.phone)
    setSaved(patient)
  }

  return (
    <main>
      <section id="card" tabIndex={-1} onBlur={handleBlur}>
        <input name="name" aria-label="الاسم" value={patient.name} onChange={handleChange} />
        <input name="phone" aria-label="الموبايل" value={patient.phone} onChange={handleChange} />
      </section>
      <button id="out">برّه الكارت</button>
    </main>
  )
}
~~~

- [[contains(null)]] بـ [[false]]، فالدوسة على مكان فاضي برّه الكارت طلعت خروج من غير شرط زيادة.
- [[tabIndex={-1}]] على الكارت: الدوسة على فاضي جواه بتدّي المؤشر للكارت نفسه، و [[contains]] بتقول «لسه جوه».
- [[saved]] آخر حاجة اتحفظت. مقارنتها باللي مكتوب بتقول فيه جديد ولا لأ.
- **الغلطة الشائعة:** تكتب [[!e.relatedTarget]] مع «لسه جوه». اللي يعدّل ويروح لتاب تاني، تعديله بيضيع.` },
            { lvl: "تطبيق", t: R`**السهم واقف عند المحجوز.** المواعيد بتتنقل بالأسهم، بس فيها عيبين: السهم الشمال بيرجع لورا، والميعاد المحجوز [[disabled]] فالسهم مبيعدّيهوش. ولما تحجز اللي واقف عليه، المجموعة كلها بتخرج من Tab. (من قسم ١)`,
              done: R`من ٤:٠٠ والسهم الشمال: ٤:٣٠ (محجوز، وقارئ الشاشة بيقول كده)، وبعده ٥:٠٠. الدوس على المحجوز مبيحجزش. وبعد أي حجز لسه فيه وقفة Tab واحدة.`,
              work: { react: true, h: 120, file: "App.jsx",
                start: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}`,
                checks: [
                  { say: R`السهم الشمال بيروح للميعاد اللي بعده، واليمين بيرجّع`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const b = i => $$('button')[i], stops = () => $$('button').filter(x => x.tabIndex === 0 && !x.disabled).length, off = i => b(i).disabled || b(i).getAttribute('aria-disabled') === 'true', books = h => logs().filter(l => l.includes('حجز') && l.includes(h)).length; await go(b(2)); await key(at(), 'ArrowLeft'); const a = at() === b(3); await key(at(), 'ArrowRight'); return a && at() === b(2)` },
                  { say: R`السهم بيقف على المحجوز وبيعدّيه`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const b = i => $$('button')[i], stops = () => $$('button').filter(x => x.tabIndex === 0 && !x.disabled).length, off = i => b(i).disabled || b(i).getAttribute('aria-disabled') === 'true', books = h => logs().filter(l => l.includes('حجز') && l.includes(h)).length; await go(b(0)); await key(at(), 'ArrowLeft'); const a = at() === b(1); await key(at(), 'ArrowLeft'); return a && at() === b(2) && off(1) && !off(2)` },
                  { say: R`الدوس على المحجوز مبيحجزش، وعلى الفاضي بيحجز مرة`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const b = i => $$('button')[i], stops = () => $$('button').filter(x => x.tabIndex === 0 && !x.disabled).length, off = i => b(i).disabled || b(i).getAttribute('aria-disabled') === 'true', books = h => logs().filter(l => l.includes('حجز') && l.includes(h)).length; await click(b(1)); await click(b(3)); await click(b(3)); return books('4:30') === 0 && books('5:30') === 1 && off(3)` },
                  { say: R`بعد ما تحجز اللي واقف عليه: لسه وقفة Tab واحدة، والأسهم مكمّلة`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const b = i => $$('button')[i], stops = () => $$('button').filter(x => x.tabIndex === 0 && !x.disabled).length, off = i => b(i).disabled || b(i).getAttribute('aria-disabled') === 'true', books = h => logs().filter(l => l.includes('حجز') && l.includes(h)).length; await go(b(2)); await click(b(2)); const a = off(2) && stops() === 1 && b(2).tabIndex === 0; await go(b(2)); await key(b(2), 'ArrowLeft'); return a && at() === b(3) && stops() === 1` },
                  { say: R`السهم مبينزّلش الصفحة، وباقي الزراير سايبها للمتصفح`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const b = i => $$('button')[i], stops = () => $$('button').filter(x => x.tabIndex === 0 && !x.disabled).length, off = i => b(i).disabled || b(i).getAttribute('aria-disabled') === 'true', books = h => logs().filter(l => l.includes('حجز') && l.includes(h)).length; await go(b(0)); const x = await key(at(), 'ArrowLeft'), y = await key(at(), 'Tab'), z = await key(at(), 'Enter'); return x.defaultPrevented && !y.defaultPrevented && !z.defaultPrevented` }
                ],
                bad: [
                  { why: "[[aria-disabled]] من غير شرط: المحجوز بيتحجز تاني", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}` },
                  { why: "لسه [[disabled]]", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}` },
                  { why: "الاتجاه لسه بالعكس", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}` },
                  { why: "شال [[onFocus]]: السهم بيحسب من الأول كل مرة", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}` },
                  { why: "شال [[disabled]] ونسي يقول إنه محجوز", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}` },
                  { why: "منع كل الزراير، فـ Tab و Enter ماتوا", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    e.preventDefault()
    if (step === undefined) return
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl' ? 1 : -1
    const step = { ArrowLeft: rtl, ArrowRight: -rtl }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    const buttons = [...e.currentTarget.querySelectorAll('button')]
    buttons[buttons.indexOf(e.target) + step]?.focus()
  }

  function handleBook(hour) {
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => !booked.includes(hour) && handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}`]
              },
              sol: R`~~~react 120 الحل App.jsx
import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00', '5:30', '6:00']

export default function App() {
  const [active, setActive] = useState(0)
  const [booked, setBooked] = useState(['4:30'])

  function handleKeyDown(e) {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    e.currentTarget.children[active + step]?.focus()
  }

  function handleBook(hour) {
    if (booked.includes(hour)) return
    console.log('حجز', hour)
    setBooked([...booked, hour])
  }

  return (
    <main>
      <div role="toolbar" aria-label="مواعيد د. سلمى" onKeyDown={handleKeyDown}>
        {hours.map((hour, i) => (
          <button
            key={hour}
            aria-disabled={booked.includes(hour)}
            tabIndex={i === active ? 0 : -1}
            onFocus={() => setActive(i)}
            onClick={() => handleBook(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </main>
  )
}
~~~

- [[disabled]] بتخلّي [[focus()]] متعملش حاجة، وبتشيل الزرار من Tab. [[aria-disabled]] بتقول لقارئ الشاشة «مش متاح» وبتسيب المؤشر يقف عليه.
- بس [[aria-disabled]] كلام: الدوسة لسه شغالة، فالشرط في [[handleBook]] واجب.
- **الغلطة الشائعة:** تغيّر الـ prop وتنسى الشرط، والميعاد يتحجز مرتين.` },
            { lvl: "تطبيق", t: R`**شات بيبعت بـ Enter.** دلوقتي أي Enter بتبعت: نص كلمة ياباني، ورسالة فاضية، و Shift+Enter كمان. ظبّطه. (من قسم ٤)`,
              done: R`Enter بتبعت وبتفضّي الخانة ومبتسيبش سطر فاضي. Shift+Enter سطر جديد. Enter بتاعة الاقتراح مبتبعتش، لا أثناء التركيب ولا بعده على طول. والفاضية مبتتبعتش.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}`,
                checks: [
                  { say: R`Enter بتبعت، والخانة بتفضى من غير سطر جديد`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const box = () => $('textarea'), msgs = () => $$('li').map(l => l.textContent), comp = async (t, data) => { box().dispatchEvent(new CompositionEvent(t, { bubbles: true, data })); await wait(10) }; await type(box(), 'وصلت'); const e = await key(box(), 'Enter'); return msgs().join() === 'وصلت' && box().value === '' && e.defaultPrevented` },
                  { say: R`Shift+Enter سيبها للمتصفح: سطر جديد`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const box = () => $('textarea'), msgs = () => $$('li').map(l => l.textContent), comp = async (t, data) => { box().dispatchEvent(new CompositionEvent(t, { bubbles: true, data })); await wait(10) }; await type(box(), 'سطر'); const e = await key(box(), 'Enter', { shiftKey: true }); return msgs().length === 0 && !e.defaultPrevented && (await key(box(), 'Enter'), msgs().length === 1)` },
                  { say: R`Enter اللي بتختار الاقتراح مبتبعتش، واللي بعدها بتبعت`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const box = () => $('textarea'), msgs = () => $$('li').map(l => l.textContent), comp = async (t, data) => { box().dispatchEvent(new CompositionEvent(t, { bubbles: true, data })); await wait(10) }; await comp('compositionstart', ''); await type(box(), 'に'); const e = await key(box(), 'Enter', { isComposing: true, keyCode: 229 }); await comp('compositionend', '二'); await type(box(), '二'); const a = msgs().length === 0 && !e.defaultPrevented; await key(box(), 'Enter'); return a && msgs().join() === '二'` },
                  { say: R`نفس الـ Enter بعد ما التركيب خلص ([[keyCode]] لسه 229): مبتبعتش`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const box = () => $('textarea'), msgs = () => $$('li').map(l => l.textContent), comp = async (t, data) => { box().dispatchEvent(new CompositionEvent(t, { bubbles: true, data })); await wait(10) }; await comp('compositionstart', ''); await type(box(), 'に'); await comp('compositionend', '二'); await type(box(), '二'); const e = await key(box(), 'Enter', { keyCode: 229 }); const a = msgs().length === 0 && !e.defaultPrevented; await key(box(), 'Enter', { keyCode: 13 }); return a && msgs().join() === '二'` },
                  { say: R`فاضية أو مسافات: مبتتبعتش، ومبتسيبش سطر`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const box = () => $('textarea'), msgs = () => $$('li').map(l => l.textContent), comp = async (t, data) => { box().dispatchEvent(new CompositionEvent(t, { bubbles: true, data })); await wait(10) }; const e = await key(box(), 'Enter'); await type(box(), '   '); await key(box(), 'Enter'); const a = msgs().length === 0 && e.defaultPrevented; await type(box(), 'تمام'); await key(box(), 'Enter'); return a && msgs().length === 1` },
                  { say: R`الحروف العادية بتتكتب`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const box = () => $('textarea'), msgs = () => $$('li').map(l => l.textContent), comp = async (t, data) => { box().dispatchEvent(new CompositionEvent(t, { bubbles: true, data })); await wait(10) }; const e = await key(box(), 'س'); await type(box(), 'س'); return !e.defaultPrevented && box().value === 'س' && msgs().length === 0 && (await key(box(), 'Enter'), msgs().length === 1)` }
                ],
                bad: [
                  { why: "[[isComposing]] لوحدها: التركيب خلص قبل الـ Enter بلحظة، والرسالة اتبعتت", code: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return
    e.preventDefault()
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}` },
                  { why: "[[e.isComposing]] من غير [[nativeEvent]]: [[undefined]]، فالشرط مبيمنعش", code: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return
    e.preventDefault()
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}` },
                  { why: "نسي [[preventDefault]]: سطر فاضي بيفضل في الخانة", code: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}` },
                  { why: "المنع قبل الشرط: Shift+Enter ماتت", code: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter') return
    e.preventDefault()
    if (e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}` },
                  { why: "نسي الفاضية", code: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
    e.preventDefault()
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}` },
                  { why: "المنع لكل الزراير: الخانة مبتكتبش", code: R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    e.preventDefault()
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
    e.preventDefault()
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229 || e.which === 229) return
    e.preventDefault()
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  const [composing, setComposing] = useState(false)

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || composing || e.keyCode === 229) return
    e.preventDefault()
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} onCompositionStart={() => setComposing(true)} onCompositionEnd={() => setComposing(false)} />
    </main>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
    e.preventDefault()
    if (draft.trim() === '') return
    setSent([...sent, draft])
    setDraft('')
  }

  return (
    <main>
      <ul>
        {sent.map((line, i) => <li key={i} style={{ whiteSpace: 'pre-line' }}>{line}</li>)}
      </ul>
      <textarea aria-label="رسالة" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
    </main>
  )
}
~~~

- كل أسباب «سيبها للمتصفح» في سطر واحد، **قبل** [[preventDefault]]. والفاضية بعده: بنمنع السطر ومنبعتش.
- [[isComposing]] للي لسه بيركّب، و 229 للمتصفح اللي قفل التركيب قبل الـ Enter بلحظة (من MDN).
- **الغلطة الشائعة:** [[e.isComposing]]. مفيش error، وكل حاجة شغالة عندك بالعربي، واللي بيكتب ياباني رسايله بتطلع مقطّعة.
- **إزاي تجرّبها:** زوّد Japanese في إعدادات اللغة في ويندوز، واكتب [[ni]]، ودوس مسافة وبعدها Enter.` },
            { lvl: "تحدي", t: R`**امسح وكمّل.** القايمة بتتنقل بالأسهم، و Delete بتشيل اللي واقف عليه. بس بعد المسح المؤشر بيضيع: الأسهم بتبطّل، و Tab مبتلاقيش القايمة. ولما تصلّحها، إيدك لو طوّلت على Delete هتمسح الكل: خلّيها واحد لكل دوسة. (من قسم ١)`,
              done: R`مسحت كريم: المؤشر على منى. مسحت آخر واحد: المؤشر على اللي قبله. ودايمًا واحد بس بياخد Tab. وإيدك نازلة على Delete: واحد بس بيتمسح. ولو فضيت: «الدور فاضي» من غير أخطاء.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete') {
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}`,
                checks: [
                  { say: R`مسحت كريم: اتشال، والمؤشر على منى. والصفحة لما تفتح مبتخطفش المؤشر`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const li = () => $$('li'), names = () => li().map(l => l.textContent.trim()).join(' '), one = () => li().filter(l => l.tabIndex === 0).length, who = () => at() === document.body ? 'body' : at().textContent.trim(); if (at() !== document.body) return false; await go(li()[1]); await key(at(), 'Delete'); return names() === 'سلمى منى' && who() === 'منى' && one() === 1` },
                  { say: R`مسحت الأخير: المؤشر على اللي قبله`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const li = () => $$('li'), names = () => li().map(l => l.textContent.trim()).join(' '), one = () => li().filter(l => l.tabIndex === 0).length, who = () => at() === document.body ? 'body' : at().textContent.trim(); await go(li()[2]); await key(at(), 'Delete'); return names() === 'سلمى كريم' && who() === 'كريم' && one() === 1` },
                  { say: R`مسحتين ورا بعض، وبعدها السهم شغال`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const li = () => $$('li'), names = () => li().map(l => l.textContent.trim()).join(' '), one = () => li().filter(l => l.tabIndex === 0).length, who = () => at() === document.body ? 'body' : at().textContent.trim(); await go(li()[0]); await key(at(), 'Delete'); const a = who() === 'كريم'; await key(at(), 'ArrowDown'); const b = who() === 'منى'; await key(at(), 'Delete'); return a && b && names() === 'كريم' && who() === 'كريم' && one() === 1` },
                  { say: R`إيدك نازلة على Delete: واحد بس بيتمسح، والدوسة الجديدة بتمسح`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const li = () => $$('li'), names = () => li().map(l => l.textContent.trim()).join(' '), one = () => li().filter(l => l.tabIndex === 0).length, who = () => at() === document.body ? 'body' : at().textContent.trim(); await go(li()[0]); await key(at(), 'Delete'); await key(at(), 'Delete', { repeat: true }); await key(at(), 'Delete', { repeat: true }); const a = names() === 'كريم منى'; await key(at(), 'Delete'); return a && names() === 'منى'` },
                  { say: R`مسح الكل: «الدور فاضي»، ومن غير أخطاء`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const li = () => $$('li'), names = () => li().map(l => l.textContent.trim()).join(' '), one = () => li().filter(l => l.tabIndex === 0).length, who = () => at() === document.body ? 'body' : at().textContent.trim(); for (let i = 0; i < 3; i++) { await go(li()[0]); await key(at(), 'Delete') } return li().length === 0 && text('main').includes('الدور فاضي') && errors().length === 0` },
                  { say: R`بعد دوسة ماوس على منى، Delete بتشيل منى`, run: R`const key = async (el, k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); el.dispatchEvent(e); await wait(25); return e }
const at = () => document.activeElement
const go = async el => { el.focus(); await wait(25) }
const li = () => $$('li'), names = () => li().map(l => l.textContent.trim()).join(' '), one = () => li().filter(l => l.tabIndex === 0).length, who = () => at() === document.body ? 'body' : at().textContent.trim(); await go(li()[2]); await go(li()[0]); await go(li()[2]); await key(at(), 'Delete'); return names() === 'سلمى كريم'` }
                ],
                bad: [
                  { why: "سجّل مين بعده في الـ state، والمؤشر نفسه راح لـ [[body]]", code: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[i + 1] ?? rows[i - 1]
      const after = patients[i + 1] ?? patients[i - 1]
      setActiveId(after?.id)
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` },
                  { why: "من غير [[e.repeat]]: إيدك طوّلت، والقايمة فضيت", code: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete') {
      const next = rows[i + 1] ?? rows[i - 1]
      next?.focus()
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` },
                  { why: "المؤشر بيتنقل من effect من غير شرط: خطفه أول ما الصفحة فتحت", code: R`import { useEffect, useRef, useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  const listRef = useRef(null)

  useEffect(() => {
    listRef.current.querySelector('[tabindex="0"]')?.focus()
  }, [patients])

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[i + 1] ?? rows[i - 1]
      if (next) setActiveId(patients[i + 1]?.id ?? patients[i - 1].id)
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul ref={listRef} role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` },
                  { why: "نسي إن الأخير ملوش بعده", code: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[i + 1]
      next?.focus()
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` },
                  { why: "دايمًا بيرجع لأول واحد", code: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[0]
      next?.focus()
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` },
                  { why: "من غير [[?.]]: مسح آخر واحد بيرمي error", code: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[i + 1] ?? rows[i - 1]
      next.focus()
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` },
                  { why: "[[focus()]] بعد المسح بس من الـ render القديم، وعلى العنصر اللي بيتشال", code: R`import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[i + 1] ?? rows[i - 1]
      setPatients(patients.filter(p => p.id !== activeId))
      rows[i].focus()
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import { flushSync } from 'react-dom'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const list = e.currentTarget
      flushSync(() => setPatients(patients.filter(p => p.id !== activeId)))
      const next = list.children[i] ?? list.children[i - 1]
      next?.focus()
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}`,
                  R`import { useEffect, useRef, useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  const listRef = useRef(null)
  const goRef = useRef(null)

  useEffect(() => {
    if (goRef.current === null) return
    const rows = listRef.current.children
    const row = rows[Math.min(goRef.current, rows.length - 1)]
    goRef.current = null
    row?.focus()
  }, [patients])

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      goRef.current = i
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul ref={listRef} role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [patients, setPatients] = useState(first)
  const [activeId, setActiveId] = useState(1)

  function handleKeyDown(e) {
    const rows = [...e.currentTarget.children]
    const i = patients.findIndex(p => p.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      rows[e.key === 'ArrowDown' ? i + 1 : i - 1]?.focus()
    }
    if (e.key === 'Delete' && !e.repeat) {
      const next = rows[i + 1] ?? rows[i - 1]
      next?.focus()
      setPatients(patients.filter(p => p.id !== activeId))
    }
  }

  return (
    <main>
      <ul role="listbox" aria-label="الدور" onKeyDown={handleKeyDown}>
        {patients.map(p => (
          <li
            key={p.id}
            role="option"
            aria-selected={p.id === activeId}
            tabIndex={p.id === activeId ? 0 : -1}
            onFocus={() => setActiveId(p.id)}
          >
            {p.name}
          </li>
        ))}
      </ul>
      {patients.length === 0 && <p>الدور فاضي</p>}
    </main>
  )
}
~~~

- لما العنصر اللي عليه المؤشر يتشال، المتصفح بيرجّع المؤشر لـ [[body]] من غير ما يقولك. وساعتها [[onKeyDown]] بتاعة القايمة مبتسمعش حاجة.
- الحل: انقل المؤشر **قبل** المسح. [[next]] عنصر موجود وهيفضل موجود، و [[onFocus]] بتاعته بتسجّله.
- [[!e.repeat]]: المؤشر بقى على اللي بعده، فالتكرار كان هيمسحه هو كمان.
- **الغلطة الشائعة:** تغيّر [[activeId]] بس. الـ [[tabIndex]] بيبقى صح، بس المؤشر مش عليه. [[tabIndex=0]] معناها «يقدر ياخد المؤشر»، مش «المؤشر عليه».` }
          ],
          sol: R`دوستين Tab: واحدة للقايمة وواحدة للخانة اللي بعدها. ومن غير [[onFocus]] الـ [[active]] بيفضل 0، فأول سهم بينقلك للحد، والتاني بيحسب من الصفر تاني، فبتفضل على الحد ومبتوصلش للاتنين.`,
          ref: [
            { t: "react.dev: Handling focus events", url: "https://react.dev/reference/react-dom/components/common#handling-focus-events" },
            { t: "react.dev: Handling keyboard events", url: "https://react.dev/reference/react-dom/components/common#handling-keyboard-events" },
            { t: "W3C: Grid pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/" },
            { t: "MDN: KeyboardEvent.isComposing", url: "https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing" },
            { t: "MDN: keydown events with IME", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event#keydown_events_with_ime" }
          ]
        },
        {
          cmd: "drag و clipboard",
          title: "سحب وإفلات، ولزق جدول من Excel",
          learn: R`تنقل عنصر من مكان لمكان بالسحب، وتدّي اللي مش بيسحب طريق تاني، وتاخد صفوف منسوخة من Excel وتحوّلها لبيانات.`,
          out: R`لوحة مواعيد تنقل فيها الحجز بالسحب أو بالكيبورد، وخانة تلزق فيها كشف كامل.`,
          pre: [{ to: "react/mouse و pointer events", why: R`إيه اللي بيحصل للمؤشر` }, { to: "react/keyboard و focus events", why: R`[[relatedTarget]]، والمؤشر اللي بيضيع` }, { to: "react/immutable updates", why: R`تغيير عنصر واحد بنسخة` }, { to: "js/drag and drop و progress", why: R`سحب ملف من الجهاز على الصفحة` }],
          desc: R`المتصفح عنده سحب جاهز: بيعمل صورة ماشية مع الماوس، وبيشيل معاها بيانات. هنا هتشغّله في React، وتعمل جنبه طريق من غير سحب، وتستقبل نص ملزوق من برنامج تاني.`,
          example: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function Waiting() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function handleOver(e) {
    if (e.dataTransfer.types.includes(TYPE)) e.preventDefault()
  }

  function handleDrop(e) {
    e.preventDefault()
    const name = e.dataTransfer.getData(TYPE)
    setNames(names.filter(n => n !== name))
  }

  return (
    <main>
      {names.map(name => (
        <p key={name} draggable onDragStart={e => e.dataTransfer.setData(TYPE, name)}>{name}</p>
      ))}
      <section onDragOver={handleOver} onDrop={handleDrop}>ارمي هنا اللي مشي</section>
    </main>
  )
}`,
          try: R`(١) امسح [[onDragOver]] واسحب «كريم» للمنطقة. (٢) رجّعها، واكتب «منى» في خانة، وظلّل الكلمة واسحبها هي للمنطقة. (٣) خلّي [[TYPE]] بـ [['text/plain']] وكرّر (٢). توقّع: هيحصل إيه في كل مرة؟`,
          flag: "script",
          deep: {
            why: R`نقل حجز من ساعة لساعة بفورم خمس خطوات. بالسحب حركة واحدة. و ٤٠ مريض في ملف Excel محدش هيكتبهم تاني بإيده.`,
            how: R`السحب بيبدأ من [[draggable]]، و [[dataTransfer]] شنطة بتمشي مع الماوس: بتتملي بنص في [[onDragStart]] وتتفتح في [[onDrop]] في المكان التاني. المتصفح هو اللي بيحرّك الصورة، و React بتعرف بالأحداث بس، فالنقل الحقيقي سطر [[setState]] عندك. واللزق نفس الفكرة: [[clipboardData]] شنطة فيها نفس الكلام بكذا شكل.`,
            when: R`السحب ده لنقل حاجة من مكان لمكان على الكمبيوتر. شد مقبض، أو رسم، أو سحب بالصباع: pointer events من درس «mouse و pointer events».`,
            mistakes: R`[[onDrop]] مبتتناداش (قسم ١). بتستنى [[onDragEnd]] ومبتجيش (قسم ١). السحب هو الطريق الوحيد (قسم ٢). بتسحب بنوع [[text/plain]]، فأي كلمة متظللة من أي صفحة بتنزل عندك (قسم ١). بتقرا الـ HTML الملزوق (قسم ٣).`
          },
          teach: R`## المشكلة: [[onDrop]] موجودة، ومفيش حاجة بتحصل

اسحب «كريم» لـ ٥:٠٠ وسيبه. وبص في الـ Console:

~~~react 200 اسحب كريم لـ 5:00 App.jsx
export default function App() {
  return (
    <main>
      <p draggable onDragStart={() => console.log('بدأ السحب')} onDragEnd={() => console.log('خلص السحب')}>
        كريم
      </p>
      <section style={{ border: '2px dashed #0b7a6f', padding: 24 }} onDrop={() => console.log('نزل عند 5:00')}>
        5:00
      </section>
    </main>
  )
}
~~~

بدأ، وخلص، ومنزلش. زوّد السطر ده للـ [[<section>]] وجرّب تاني:

~~~jsx
onDragOver={e => e.preventDefault()}
~~~

أي عنصر بيرفض السحب إلا لو قال إنه بيقبل. و [[preventDefault]] في [[onDragOver]] هي اللي بتقول. مفيش error ومفيش تحذير لو نسيتها.

---

## ١. لوحة المواعيد: [[dataTransfer]]

~~~react 330 انقل سلمى وكريم بين المواعيد App.jsx
import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'
const isBooking = e => e.dataTransfer.types.includes(TYPE)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])
  const [over, setOver] = useState(null)

  function handleLeave(e, hour) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    setOver(now => (now === hour ? null : now))
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    setOver(null)
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8, background: over === hour ? '#7fc8bd' : 'none' }}
          onDragEnter={e => isBooking(e) && setOver(hour)}
          onDragLeave={e => handleLeave(e, hour)}
          onDragOver={e => isBooking(e) && e.preventDefault()}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p
              key={b.id}
              draggable
              onDragStart={e => {
                e.dataTransfer.setData(TYPE, b.id)
                e.dataTransfer.effectAllowed = 'move'
              }}
              onDragEnd={() => setOver(null)}
            >
              {b.name}
            </p>
          ))}
        </section>
      ))}
    </main>
  )
}
~~~

- **نوع باسمك:** [[text/x-booking]] اسم من عندنا. أي كلمة متظللة في أي صفحة بتتسحب وفيها [[text/plain]]. لو بتقبل [[text/plain]]، كلمة «1» من ملف مفتوح جنبك بتنقل سلمى.
- **الشنطة نص بس:** حطينا [[1]] وطلعت [["1"]]، فلازم [[Number]]. وابعت الـ id، مش الـ object.
- **مقفولة في الطريق:** في [[onDragOver]] الـ [[getData]] بترجّع نص فاضي. اللي ينفع تشوفه [[types]]، وعشان كده القبول بيها.
- **بتنوّر وتطفي؟** الخروج من [[<section>]] لـ [[<p>]] جواه بيبعت [[onDragLeave]]. نفس شرط الكارت من درس «keyboard و focus events». ودخول الجديد بييجي **قبل** خروج القديم، فالخروج بيطفي نفسه هو بس.
- **[[onDragEnd]] مجتش مع النقل الناجح.** سلمى راحت [[<section>]] تاني، فالـ [[<p>]] القديم اتشال، والحدث كان رايحله. عشان كده [[setOver(null)]] في [[onDrop]] **كمان**. لو نزلت برّه أو دست Esc، [[onDragEnd]] بتيجي.
- أول ما السحب يبدأ المتصفح بيبعت [[onPointerCancel]]: يا سحب المتصفح، يا سحبك انت من درس «mouse و pointer events».

---

## ٢. نفس النقلة من غير سحب

السحب محتاج ماوس وإيد ثابتة. اللي بالكيبورد، واللي إيده بترتعش، واللي على موبايل مفيهوش سحب، محتاجين طريق تاني **لنفس الأمر**:

~~~react 300 Tab للقايمة، واختار 5:00 بالسهم App.jsx
import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])
  const [movedId, setMovedId] = useState(null)
  const moved = bookings.find(b => b.id === movedId)

  function handleMove(id, hour) {
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
    setMovedId(id)
  }

  return (
    <main>
      {hours.map(hour => (
        <section key={hour} style={{ borderBottom: '1px solid #0b7a6f', padding: 8 }}>
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id}>
              {b.name}{' '}
              <select
                aria-label={'انقل ' + b.name}
                autoFocus={b.id === movedId}
                value={hour}
                onChange={e => handleMove(b.id, e.target.value)}
              >
                {hours.map(h => <option key={h}>{h}</option>)}
              </select>
            </p>
          ))}
        </section>
      ))}
      <p role="status">{moved && moved.name + ' اتنقلت لـ ' + moved.hour}</p>
    </main>
  )
}
~~~

- الـ [[<select>]] اللي كنت عليها اتشالت مع الـ [[<section>]] القديم. [[autoFocus]] بترجّع المؤشر للجديدة. امسحها واختار مرتين ورا بعض: التانية مبتشتغلش، لأن المؤشر ضاع.
- [[role="status"]] بتقول النتيجة للي مش شايف الشاشة.
- في اللوحة الحقيقية الاتنين مع بعض، وبينادوا نفس الـ [[handleMove]].

---

## ٣. لزق صفوف من Excel: [[onPaste]]

ظلّل الجدول ده بالماوس وانسخه، والزقه في الخانة. وعندك Excel؟ انسخ منه كام خانة:

~~~react 260 انسخ الجدول والزقه تحت App.jsx
import { useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([])

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    console.log(e.clipboardData.types.join(' | '), JSON.stringify(text))
    if (!text.includes('\t')) return
    e.preventDefault()
    const lines = text.replace(/\r?\n$/, '').split(/\r?\n/)
    setRows(lines.map(line => line.split('\t')))
  }

  return (
    <main>
      <table border="1">
        <tbody>
          <tr><td>سلمى</td><td>01000000001</td><td>4:00</td></tr>
          <tr><td>كريم</td><td>01000000002</td><td>4:30</td></tr>
        </tbody>
      </table>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      <ol>{rows.map((cells, i) => <li key={i}>{cells.join(' / ')}</li>)}</ol>
    </main>
  )
}
~~~

- **الجدول بيتنسخ نص:** [[\t]] بين الخانات وسطر جديد بين الصفوف. ويندوز بيكتب السطر الجديد [[\r\n]]، فـ [[split('\n')]] لوحدها بتسيب [[\r]] في آخر خانة.
- **[[trim()]] لأ:** لو آخر خانة في الجدول فاضية هتمسح الـ [[\t]] بتاعتها، والصف الأخير يطلع ناقص خانة.
- **من غير [[\t]]؟** كلمة، أو عمود واحد: سيبها تتلزق.
- **خانة جواها سطر جديد؟** Excel بيحطها بين علامتين [["]]، والـ [[split]] بيكسرها لصفين. كشف فيه ملاحظات طويلة محتاج مكتبة، زي Papa Parse بـ [[delimiter: '\t']] (من وثائقها).
- **[[text/html]] موجودة كمان، ومتلمسهاش.** دي صفحة كتبها برنامج تاني، وممكن موقع تاني. عرضها بـ [[dangerouslySetInnerHTML]] بيشغّل اللي جواها (درس «dangerouslySetInnerHTML»). الـ [[text/plain]] كفاية هنا.
- واللي ملزوق بيانات من برّه: راجع كل صف (الاسم فاضي؟ الميعاد موجود؟) قبل ما تحفظه.

(تجاربنا هنا بحدث [[paste]] مصنوع بنص زي بتاع Excel. من Excel نفسه الـ [[types]] عندك ممكن يبقى فيها أكتر.)

---

## الخلاصة

| عايز | تكتب |
|---|---|
| العنصر يتسحب | [[draggable]]، و [[setData]] بنوع باسمك في [[onDragStart]] |
| المكان يقبل | النوع بتاعك في [[types]]؟ [[preventDefault]] في [[onDragOver]]، و [[onDrop]] بتستلم |
| اللي مش بيسحب | [[<select>]] أو زراير تنادي نفس الـ function |
| كشف ملزوق | [[getData('text/plain')]]، سطور، وبعدها [[\t]] |

---

## للرجوع: السحب والنسخ

كله من تشغيل Chrome 159 مع React 19.3.1، والسحب بماوس حقيقي. اللي من الوثائق بس مكتوب جنبه.

### أحداث السحب بالترتيب

| الحدث | عند مين | بييجي إمتى |
|---|---|---|
| [[onDragStart]] | المسحوب | أول ما الماوس يتحرك وهو دايس. املا الشنطة هنا |
| [[onDrag]] | المسحوب | كل شوية طول السحب. نادرًا ما تحتاجها |
| [[onDragEnter]] | المكان | دخل فوقه أو فوق حاجة جواه |
| [[onDragOver]] | المكان | بتتكرر، حتى لو الماوس واقف (من MDN). متعملش فيها شغل تقيل |
| [[onDragLeave]] | المكان | خرج منه أو من حاجة جواه |
| [[onDrop]] | المكان | نزل، والمكان كان قابل |
| [[onDragEnd]] | المسحوب | خلص بأي نتيجة، إلا لو العنصر نفسه اتشال من الصفحة |

### خانات [[e.dataTransfer]]

| الخانة | فيها |
|---|---|
| [[setData(type, text)]] و [[getData(type)]] | الكتابة في [[onDragStart]] بس، والقراية في [[onDrop]] بس |
| [[types]] | الأنواع اللي جوه، متاحة طول الطريق |
| [[files]] | ملفات من الجهاز (درس «drag and drop و progress» في JavaScript) |
| [[effectAllowed]] و [[dropEffect]] | نقل ولا نسخ: شكل المؤشر. وفي [[onDragEnd]] لو [[dropEffect]] بـ [["none"]] يبقى منزلش |
| [[setDragImage(node, x, y)]] | صورة غير صورة العنصر (من الوثائق) |

### [[onCopy]] و [[onCut]] و [[onPaste]]

| الحدث | بييجي إمتى | تعمل فيه إيه |
|---|---|---|
| [[onCopy]] | قبل النسخ | [[e.clipboardData.setData('text/plain', …)]] و [[preventDefault]] مع بعض، عشان المنسوخ يبقى اللي انت كاتبه |
| [[onCut]] | قبل القص | زيها، وعليك تمسح الأصل بنفسك |
| [[onPaste]] | قبل ما يتلزق | [[getData]]، و [[clipboardData.files]] لصورة منسوخة |

زرار «انسخ» مش محتاجهم: [[navigator.clipboard.writeText]]. وممكن ترفض، فاكتب «اتنسخ» بعد الـ [[await]] بس (درس «Clipboard و Geolocation و Share» في كورس JavaScript).`,
          lines: [
            R`القايمة هتنقص لما حد ينزل في المنطقة.`,
            R`اسم النوع بتاعنا، عشان نعرف حاجتنا من الغريب.`,
            R`الـ component بتاع قايمة المستنيين.`,
            R`التلات أسماء اللي مستنيين.`,
            R`بتتنادى طول ما فيه مسحوب فوق المنطقة.`,
            R`مريض من عندنا؟ «بقبل». أي حاجة تانية مرفوضة.`,
            R`قفلة [[handleOver]].`,
            R`بتتنادى لما المسحوب ينزل.`,
            R`من غيرها المتصفح ممكن يفتح المسحوب.`,
            R`بنفتح الشنطة وناخد الاسم.`,
            R`نسخة من القايمة من غيره.`,
            R`قفلة [[handleDrop]].`,
            R`من هنا الأسماء والمنطقة.`,
            R`الأسماء والمنطقة جوه عنصر واحد.`,
            R`كل اسم في القايمة هيبقى سطر.`,
            R`[[draggable]] بتخلّيه يتسحب، والاسم بيدخل الشنطة أول السحب.`,
            R`قفلة الـ [[map]] بتاعة الأسماء.`,
            R`[[onDragOver]] بتقبل أو ترفض، و [[onDrop]] بتستلم.`,
            R`قفلة [[<main>]] وكل اللي جواه.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** ده اللي جه من Excel، صفين. اكتب اللي هيتطبع بالحرف، وبعدها شغّله في الـ Console. فيه كام حاجة غلط في النتيجة؟ (من قسم ٣)

~~~js
const text = 'سلمى\t4:00\r\nكريم\t4:30\r\n'
console.log(JSON.stringify(text.split('\n').map(line => line.split('\t'))))
~~~`,
              done: R`كتبت الناتج قبل ما تشغّل، ولقيت الغلطتين، وغيّرت الـ [[split]] لحد ما طلعوا صفين نضاف.`,
              sol: R`~~~text الـ Console
[["سلمى","4:00\r"],["كريم","4:30\r"],[""]]
~~~

غلطتين:

- [[\r]] لزقت في الميعاد. على الشاشة مش باينة، بس [["4:00\r" === "4:00"]] بـ [[false]]، فالحجز مش هيلاقي ميعاده.
- صف تالت فاضي، من السطر الجديد اللي في الآخر.

~~~js
const rows = text.replace(/\r?\n$/, '').split(/\r?\n/).map(line => line.split('\t'))
console.log(JSON.stringify(rows))
~~~

~~~text الـ Console
[["سلمى","4:00"],["كريم","4:30"]]
~~~

**الغلطة الشائعة:** تطبع [[rows]] في الصفحة وتشوفها سليمة. الحروف اللي مبتبانش بتظهر في [[JSON.stringify]].` },
            { lvl: "تطبيق", t: R`**الميعاد المشغول.** اللوحة دي مبتقبلش أي سحب. شغّلها، بس الميعاد اللي فيه حد يرفض، ونص مسحوب من صفحة تانية ميحركش حجز، حتى لو كان «1». (من قسم ١)`,
              done: R`سلمى راحت ٥:٠٠. كريم على ميعاد فيه حد: رجع مكانه، والمؤشر قال ممنوع وهو فوقيه. وكلمة «1» متظللة ومسحوبة من برّه مبتنقلش سلمى.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData('text/plain', b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}`,
                checks: [
                  { say: R`سلمى لـ 5:00: اتنقلت، وكريم مكانه`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const at = i => $$('section')[i], card = n => $$('[draggable=true]').find(p => p.textContent.includes(n)), where = n => $$('section').findIndex(s => s.textContent.includes(n)); const ok = await drag(card('سلمى'), at(2)); return ok && where('سلمى') === 2 && where('كريم') === 1` },
                  { say: R`كريم على ميعاد سلمى: الميعاد بيرفض من وهو فوقيه`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const at = i => $$('section')[i], card = n => $$('[draggable=true]').find(p => p.textContent.includes(n)), where = n => $$('section').findIndex(s => s.textContent.includes(n)); const ok = await drag(card('كريم'), at(0)); return !ok && await drag(card('سلمى'), at(1)) === false && where('كريم') === 1 && where('سلمى') === 0 && await drag(card('كريم'), at(2)) === true` },
                  { say: R`الميعاد اللي فضي بيقبل، واللي اتملى بيرفض`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const at = i => $$('section')[i], card = n => $$('[draggable=true]').find(p => p.textContent.includes(n)), where = n => $$('section').findIndex(s => s.textContent.includes(n)); await drag(card('سلمى'), at(2)); const no = await drag(card('كريم'), at(2)); const yes = await drag(card('كريم'), at(0)); return !no && yes && where('كريم') === 0 && where('سلمى') === 2` },
                  { say: R`نص من برّه، حتى «1»: مفيش حجز اتغيّر، ومفيش أخطاء`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const at = i => $$('section')[i], card = n => $$('[draggable=true]').find(p => p.textContent.includes(n)), where = n => $$('section').findIndex(s => s.textContent.includes(n)); await drag(null, at(2), 'أي كلام'); const same = where('سلمى') === 0 && where('كريم') === 1; await drag(card('سلمى'), at(2)); await drag(null, at(0), '1'); return same && errors().length === 0 && where('سلمى') === 2 && where('كريم') === 1` },
                  { say: R`اسم واحد لكل حجز: النقل مش نسخ`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const at = i => $$('section')[i], card = n => $$('[draggable=true]').find(p => p.textContent.includes(n)), where = n => $$('section').findIndex(s => s.textContent.includes(n)); await drag(card('سلمى'), at(2)); return $$('[draggable=true]').length === 2 && where('سلمى') === 2` }
                ],
                bad: [
                  { why: "بيقبل أي ميعاد: اتنين في نفس الساعة", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings.every(b => b.hour !== hour)
    if (isBooking) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}` },
                  { why: "الرفض في [[onDrop]] بس: المتصفح لسه بيقول «ينفع»", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings.every(b => b.hour !== hour)
    if (isBooking) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    if (bookings.some(b => b.hour === hour)) return
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}` },
                  { why: "النوع [[text/plain]]: كلمة «1» من أي صفحة بتنقل سلمى", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/plain'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings.every(b => b.hour !== hour)
    if (isBooking && isFree) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}` },
                  { why: "نسي [[Number]]: مفيش id بيطابق", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings.every(b => b.hour !== hour)
    if (isBooking && isFree) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = e.dataTransfer.getData(TYPE)
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}` },
                  { why: "حط [[preventDefault]] في [[onDragEnter]] بس", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings.every(b => b.hour !== hour)
    if (isBooking && isFree) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragEnter={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}` },
                  { why: "بيقفل الميعاد الأول بس", code: R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings[0].hour !== hour
    if (isBooking && isFree) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = e.dataTransfer.getData(TYPE)
    setBookings(bookings.map(b => (String(b.id) === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => { if (!bookings.some(b => b.hour === hour)) e.preventDefault() }}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
        const isFree = bookings.every(b => b.hour !== hour)
    if (isFree) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const [kind, id] = e.dataTransfer.getData('text/plain').split(':')
    if (kind !== 'booking') return
    setBookings(bookings.map(b => (b.id === Number(id) ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData('text/plain', 'booking:' + b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useState } from 'react'

const hours = ['4:00', '4:30', '5:00']
const TYPE = 'text/x-booking'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: '4:00' },
    { id: 2, name: 'كريم', hour: '4:30' },
  ])

  function handleOver(e, hour) {
    const isBooking = e.dataTransfer.types.includes(TYPE)
    const isFree = bookings.every(b => b.hour !== hour)
    if (isBooking && isFree) e.preventDefault()
  }

  function handleDrop(e, hour) {
    e.preventDefault()
    const id = Number(e.dataTransfer.getData(TYPE))
    setBookings(bookings.map(b => (b.id === id ? { ...b, hour } : b)))
  }

  return (
    <main>
      {hours.map(hour => (
        <section
          key={hour}
          style={{ border: '2px dashed #0b7a6f', padding: 8 }}
          onDragOver={e => handleOver(e, hour)}
          onDrop={e => handleDrop(e, hour)}
        >
          {hour}
          {bookings.filter(b => b.hour === hour).map(b => (
            <p key={b.id} draggable onDragStart={e => e.dataTransfer.setData(TYPE, b.id)}>{b.name}</p>
          ))}
        </section>
      ))}
    </main>
  )
}
~~~

- القبول والرفض سطر واحد: بتنادي [[preventDefault]] في [[onDragOver]] أو لأ. والمتصفح بيغيّر شكل المؤشر لوحده.
- نوع باسمك: اللي مش حجز مبيدخلش من الأول. ومع [[text/plain]] كانت «1» من أي صفحة هتبقى سلمى.
- **الغلطة الشائعة:** ترفض في [[onDrop]] بس. اللي بيسحب شايف «ينفع»، وبيسيب، ومفيش حاجة بتحصل.
- والسيرفر لازم يراجع برضه: ممكن حد تاني حجز ٥:٠٠ من ثانية.` },
            { lvl: "تطبيق", t: R`**رتّب من غير ماوس.** الترتيب بالسحب شغال. زوّد في كل صف زرار ▲ اسمه «قدّم كريم» وزرار ▼ اسمه «أخّر كريم». (من قسم ٢)`,
              done: R`«قدّم كريم»: بقى الأول، والمؤشر لسه على نفس الزرار. ودوسة كمان وهو الأول: مفيش حاجة، والمؤشر مكانه. والسحب لسه شغال.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>
        </li>
      ))}
    </ol>
  )
}`,
                checks: [
                  { say: R`«قدّم كريم» و «أخّر سلمى» بينقلوا خطوة`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const names = () => $$('li span').map(s => s.textContent).join(' '), li = i => $$('li')[i], btn = l => $$('button').find(b => b.getAttribute('aria-label') === l), press2 = async l => { const b = btn(l); if (!b) return false; b.focus(); b.click(); await wait(25); return document.activeElement === btn(l) && !btn(l).disabled }; await press2('قدّم كريم'); const a = names() === 'كريم سلمى منى'; await press2('أخّر سلمى'); return a && names() === 'كريم منى سلمى'` },
                  { say: R`المؤشر فضل على الزرار، حتى لما وصل للأول`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const names = () => $$('li span').map(s => s.textContent).join(' '), li = i => $$('li')[i], btn = l => $$('button').find(b => b.getAttribute('aria-label') === l), press2 = async l => { const b = btn(l); if (!b) return false; b.focus(); b.click(); await wait(25); return document.activeElement === btn(l) && !btn(l).disabled }; const a = await press2('قدّم منى'), n1 = names(), b = await press2('قدّم منى'); return a && b && n1 === 'سلمى منى كريم' && names() === 'منى سلمى كريم'` },
                  { say: R`دوسة زيادة على الحافة مبتغيّرش الترتيب`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const names = () => $$('li span').map(s => s.textContent).join(' '), li = i => $$('li')[i], btn = l => $$('button').find(b => b.getAttribute('aria-label') === l), press2 = async l => { const b = btn(l); if (!b) return false; b.focus(); b.click(); await wait(25); return document.activeElement === btn(l) && !btn(l).disabled }; await press2('قدّم سلمى'); await press2('أخّر منى'); return $$('button').length === 6 && names() === 'سلمى كريم منى' && errors().length === 0` },
                  { say: R`السحب لسه شغال، والنص الغريب مبيغيّرش حاجة`, run: R`const ev = (el, t, bag, o = {}) => { const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: bag, ...o }); el.dispatchEvent(e); return e }
const drag = async (from, to, text) => { const bag = new DataTransfer(); if (from) ev(from, 'dragstart', bag); else bag.setData('text/plain', text); await wait(15); ev(to, 'dragenter', bag); await wait(15)
  const ok = ev(to, 'dragover', bag).defaultPrevented; await wait(10); if (ok) ev(to, 'drop', bag); else ev(to, 'dragleave', bag, { relatedTarget: document.body }); await wait(15); if (from && from.isConnected) ev(from, 'dragend', bag); await wait(20); return ok }
const names = () => $$('li span').map(s => s.textContent).join(' '), li = i => $$('li')[i], btn = l => $$('button').find(b => b.getAttribute('aria-label') === l), press2 = async l => { const b = btn(l); if (!b) return false; b.focus(); b.click(); await wait(25); return document.activeElement === btn(l) && !btn(l).disabled }; await drag(li(2), li(0)); const a = names() === 'منى سلمى كريم'; await drag(null, li(2), 'منى'); return a && names() === 'منى سلمى كريم' && $$('button').length === 6` }
                ],
                bad: [
                  { why: "[[disabled]] عند الحافة: المؤشر ضاع أول ما وصل", code: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}` },
                  { why: "من غير حدود: الأول بينط للآخر", code: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} aria-disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}` },
                  { why: "[[key={i}]]: المؤشر فضل على الصف القديم", code: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={i}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} aria-disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}` },
                  { why: "كل الزراير اسمها ▲ و ▼", code: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}` },
                  { why: "شال السحب", code: R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} aria-disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}`,
                  R`import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    setNames(all => {
      if (to < 0 || to >= all.length) return all
      const rest = all.filter(n => n !== name)
      return [...rest.slice(0, to), name, ...rest.slice(to)]
    })
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} aria-disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useState } from 'react'

const TYPE = 'text/x-patient'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])

  function move(name, to) {
    if (to < 0 || to >= names.length) return
    const next = names.filter(n => n !== name)
    next.splice(to, 0, name)
    setNames(next)
  }

  return (
    <ol>
      {names.map((name, i) => (
        <li
          key={name}
          draggable
          onDragStart={e => e.dataTransfer.setData(TYPE, name)}
          onDragOver={e => e.dataTransfer.types.includes(TYPE) && e.preventDefault()}
          onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData(TYPE), i) }}
        >
          <span>{name}</span>{' '}
          <button aria-label={'قدّم ' + name} aria-disabled={i === 0} onClick={() => move(name, i - 1)}>▲</button>
          <button aria-label={'أخّر ' + name} aria-disabled={i === names.length - 1} onClick={() => move(name, i + 1)}>▼</button>
        </li>
      ))}
    </ol>
  )
}
~~~

- الزراير والسحب بينادوا نفس [[move]]، فالحدود متكتوبة مرة واحدة.
- React نقلت الصف نفسه عشان [[key]] ثابتة، ورجّعت المؤشر عليه بعد النقل.
- **الغلطة الشائعة:** [[disabled]] على الحافة. الزرار اللي إيدك عليه بيموت، والمؤشر بيسيبه: [[document.activeElement]] بقت [[body]]، والأسهم و Enter ملهمش حد يسمعهم. [[aria-disabled]] بتقول «مفيش تاني» وبتسيبه مكانه.` },
            { lvl: "تطبيق", t: R`**لزق الكشف.** اللزق بيدخّل صفوف فاضية، ومسافات، وصف من غير موبايل، وكلمة عادية بتبقى مريض. خلّيه ينضّف: الناقص يتساب ويتعدّ. (من قسم ٣)`,
              done: R`صفين سليمين اتزوّدوا على سلمى، بالاسم والموبايل بس. وصف من غير موبايل: «صفوف ناقصة اتسابت: ١». وكلمة عادية اتلزقت في الخانة ومبقتش مريض.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    const rows = text.split('\n').map(line => {
      const [name, phone] = line.split('\t')
      return { name, phone }
    })
    setPatients([...patients, ...rows])
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}`,
                checks: [
                  { say: R`صفين من ويندوز: اتزوّدوا نضاف، والخانة متلزقش فيها`, run: R`const paste = async (t, h) => { const d = new DataTransfer(); d.setData('text/plain', t); if (h) d.setData('text/html', h); const e = new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }); $('textarea').dispatchEvent(e); await wait(25); return e.defaultPrevented }, li = () => $$('li').map(l => l.textContent); const p = await paste('كريم\t01000000002\r\nمنى\t01000000003\r\n', '<table></table>'); return p && JSON.stringify(li()) === JSON.stringify(['سلمى: 01000000001', 'كريم: 01000000002', 'منى: 01000000003'])` },
                  { say: R`صف ناقص: اتساب واتعدّ. والسطر الفاضي مش محسوب`, run: R`const paste = async (t, h) => { const d = new DataTransfer(); d.setData('text/plain', t); if (h) d.setData('text/html', h); const e = new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }); $('textarea').dispatchEvent(e); await wait(25); return e.defaultPrevented }, li = () => $$('li').map(l => l.textContent); await paste('كريم\t01000000002\r\nمنى\t\r\n\t01000000009\r\n\r\n'); const s = text('[role=status]') ?? ''; return li().length === 2 && /[2٢]/.test(s)` },
                  { say: R`المسافات حوالين الكلام بتتشال`, run: R`const paste = async (t, h) => { const d = new DataTransfer(); d.setData('text/plain', t); if (h) d.setData('text/html', h); const e = new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }); $('textarea').dispatchEvent(e); await wait(25); return e.defaultPrevented }, li = () => $$('li').map(l => l.textContent); await paste(' كريم \t 01000000002 \n'); return li()[1] === 'كريم: 01000000002'` },
                  { say: R`كلمة عادية: بتتلزق في الخانة، ومبتبقاش مريض`, run: R`const paste = async (t, h) => { const d = new DataTransfer(); d.setData('text/plain', t); if (h) d.setData('text/html', h); const e = new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }); $('textarea').dispatchEvent(e); await wait(25); return e.defaultPrevented }, li = () => $$('li').map(l => l.textContent); const p = await paste('ملحوظة للدكتور'); return !p && li().length === 1 && (await paste('كريم\t0100'), li().length === 2)` },
                  { say: R`لزقتين ورا بعض: الاتنين موجودين، والعدّاد بتاع الأخيرة`, run: R`const paste = async (t, h) => { const d = new DataTransfer(); d.setData('text/plain', t); if (h) d.setData('text/html', h); const e = new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }); $('textarea').dispatchEvent(e); await wait(25); return e.defaultPrevented }, li = () => $$('li').map(l => l.textContent); await paste('كريم\t0100\nخالد\t'); await paste('منى\t0111'); return li().length === 3 && !$('[role=status]')` }
                ],
                bad: [
                  { why: "[[split]] بـ [[\\n]] من غير trim: [[\\r]] في الموبايل", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.split('\n').filter(line => line.trim() !== '').map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: phone ?? '' }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients([...patients, ...good])
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}` },
                  { why: "منع كل لزق: الكلمة العادية مبتتلزقش", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    e.preventDefault()
    if (!text.includes('\t')) return
    const rows = text.split(/\r?\n/).filter(line => line.trim() !== '').map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: (phone ?? '').trim() }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients([...patients, ...good])
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}` },
                  { why: "الناقص دخل القايمة", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.split(/\r?\n/).filter(line => line.trim() !== '').map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: (phone ?? '').trim() }
    })
    const good = rows
    setPatients([...patients, ...good])
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}` },
                  { why: "اللي ملزوق مسح القديم", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.split(/\r?\n/).filter(line => line.trim() !== '').map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: (phone ?? '').trim() }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients(good)
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}` },
                  { why: "العدّاد بيجمع اللي فات", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.split(/\r?\n/).filter(line => line.trim() !== '').map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: (phone ?? '').trim() }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients([...patients, ...good])
    setSkipped(skipped + rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.split(/\r?\n/).filter(line => line.trim() !== '').map(line => {
      const [name = '', phone = ''] = line.split('\t').map(cell => cell.trim())
      return { name, phone }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients([...patients, ...good])
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.trim().split('\n').filter(line => line.trim()).map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: (phone ?? '').trim() }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients([...patients, ...good])
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([{ name: 'سلمى', phone: '01000000001' }])
  const [skipped, setSkipped] = useState(0)

  function handlePaste(e) {
    const text = e.clipboardData.getData('text/plain')
    if (!text.includes('\t')) return
    e.preventDefault()
    const rows = text.split(/\r?\n/).filter(line => line.trim() !== '').map(line => {
      const [name, phone] = line.split('\t')
      return { name: name.trim(), phone: (phone ?? '').trim() }
    })
    const good = rows.filter(row => row.name !== '' && row.phone !== '')
    setPatients([...patients, ...good])
    setSkipped(rows.length - good.length)
  }

  return (
    <main>
      <textarea aria-label="الصق الكشف" onPaste={handlePaste} />
      {skipped > 0 && <p role="status">صفوف ناقصة اتسابت: {skipped}</p>}
      <ul>{patients.map((p, i) => <li key={i}>{p.name}: {p.phone}</li>)}</ul>
    </main>
  )
}
~~~

- الترتيب مهم: كلمة عادية؟ اخرج **قبل** [[preventDefault]].
- [[phone ?? '']]: صف من خلية واحدة ملوش خانة تانية، و [[undefined.trim()]] كان هيرمي error.
- **الغلطة الشائعة:** تسيب الناقص من غير ما تقول. الموظف لزق ٤٠ ودخل ٣٨، ومش عارف.
- [[key={i}]] سليمة هنا: القايمة بتزيد من الآخر بس.` },
            { lvl: "تحدي", t: R`**النسخ جاب الزراير معاه.** ظلّل صفين وانسخهم: كلمة «إلغاء» بتتنسخ مع كل صف، وبتبقى عمود في Excel. خلّي النسخ ياخد الاسم والموبايل بس، من الصفوف المتظللة. ولو المتظلل في صف واحد (رقم موبايل مثلًا)، سيبه للمتصفح.

[[getSelection().containsNode(node, true)]] بتقول العنصر ده فيه حتة متظللة ولا لأ. وصفوف الجدول في [[e.currentTarget.tBodies[0].rows]]. (من قسم ٣، وجدول [[onCopy]] في «للرجوع»)`,
              done: R`ظلّلت صفين ولزقتهم في الخانة: سطرين، ومن غير «إلغاء». وظلّلت رقم واحد: الرقم بس. وظلّلت كله: التلاتة.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}`,
                checks: [
                  { say: R`أول صفين متظللين: سطرين بالاسم والموبايل، ومن غير «إلغاء»`, run: R`const all = ['سلمى\t01000000001', 'كريم\t01000000002', 'منى\t01000000003'], rows = (...n) => n.map(i => all[i]).join(' | ')
const copy = async (r1, c1, r2, c2) => { const tr = $$('tbody tr'), a = tr[r1].cells[c1].firstChild, b = tr[r2].cells[c2].firstChild; getSelection().setBaseAndExtent(a, r1 === r2 ? 0 : 1, b, b.length)
  const bag = new DataTransfer(), e = new ClipboardEvent('copy', { clipboardData: bag, bubbles: true, cancelable: true }); a.parentElement.dispatchEvent(e); await wait(15); return { own: e.defaultPrevented, text: bag.getData('text/plain').trim().split(/\r?\n/).join(' | ') } }; const r = await copy(0, 0, 1, 1); return r.own && r.text === rows(0, 1)` },
                  { say: R`التاني والتالت: هما بس`, run: R`const all = ['سلمى\t01000000001', 'كريم\t01000000002', 'منى\t01000000003'], rows = (...n) => n.map(i => all[i]).join(' | ')
const copy = async (r1, c1, r2, c2) => { const tr = $$('tbody tr'), a = tr[r1].cells[c1].firstChild, b = tr[r2].cells[c2].firstChild; getSelection().setBaseAndExtent(a, r1 === r2 ? 0 : 1, b, b.length)
  const bag = new DataTransfer(), e = new ClipboardEvent('copy', { clipboardData: bag, bubbles: true, cancelable: true }); a.parentElement.dispatchEvent(e); await wait(15); return { own: e.defaultPrevented, text: bag.getData('text/plain').trim().split(/\r?\n/).join(' | ') } }; const r = await copy(1, 0, 2, 1); return r.own && r.text === rows(1, 2)` },
                  { say: R`رقم واحد متظلل: المتصفح هو اللي بينسخ`, run: R`const all = ['سلمى\t01000000001', 'كريم\t01000000002', 'منى\t01000000003'], rows = (...n) => n.map(i => all[i]).join(' | ')
const copy = async (r1, c1, r2, c2) => { const tr = $$('tbody tr'), a = tr[r1].cells[c1].firstChild, b = tr[r2].cells[c2].firstChild; getSelection().setBaseAndExtent(a, r1 === r2 ? 0 : 1, b, b.length)
  const bag = new DataTransfer(), e = new ClipboardEvent('copy', { clipboardData: bag, bubbles: true, cancelable: true }); a.parentElement.dispatchEvent(e); await wait(15); return { own: e.defaultPrevented, text: bag.getData('text/plain').trim().split(/\r?\n/).join(' | ') } }; const r = await copy(1, 1, 1, 1); return !r.own && r.text === '' && (await copy(0, 0, 1, 1)).own` },
                  { say: R`التلاتة، وبعد ما كريم يتلغي: الاتنين الباقيين`, run: R`const all = ['سلمى\t01000000001', 'كريم\t01000000002', 'منى\t01000000003'], rows = (...n) => n.map(i => all[i]).join(' | ')
const copy = async (r1, c1, r2, c2) => { const tr = $$('tbody tr'), a = tr[r1].cells[c1].firstChild, b = tr[r2].cells[c2].firstChild; getSelection().setBaseAndExtent(a, r1 === r2 ? 0 : 1, b, b.length)
  const bag = new DataTransfer(), e = new ClipboardEvent('copy', { clipboardData: bag, bubbles: true, cancelable: true }); a.parentElement.dispatchEvent(e); await wait(15); return { own: e.defaultPrevented, text: bag.getData('text/plain').trim().split(/\r?\n/).join(' | ') } }; const a = await copy(0, 0, 2, 1); await click($$('td button')[1]); const b = await copy(0, 0, 1, 1); return a.text === rows(0, 1, 2) && b.text === rows(0, 2)` }
                ],
                bad: [
                  { why: "[[setData]] من غير [[preventDefault]]: المتصفح نسخ اللي على الشاشة برضه", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients.filter((p, i) => selection.containsNode(rows[i], true))
    if (picked.length < 2) return
    e.clipboardData.setData('text/plain', picked.map(p => p.name + '\t' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}` },
                  { why: "بينسخ الجدول كله، مش المتظلل", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients
    if (picked.length < 2) return
    e.preventDefault()
    e.clipboardData.setData('text/plain', picked.map(p => p.name + '\t' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}` },
                  { why: "[[containsNode]] من غير [[true]]: الصف اللي نصه بس متظلل بيتساب", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients.filter((p, i) => selection.containsNode(rows[i]))
    if (picked.length < 2) return
    e.preventDefault()
    e.clipboardData.setData('text/plain', picked.map(p => p.name + '\t' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}` },
                  { why: "مسافات بدل [[\\t]]: كله في خانة واحدة في Excel", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients.filter((p, i) => selection.containsNode(rows[i], true))
    if (picked.length < 2) return
    e.preventDefault()
    e.clipboardData.setData('text/plain', picked.map(p => p.name + ' ' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}` },
                  { why: "رقم واحد متظلل، والصف كله اتنسخ", code: R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients.filter((p, i) => selection.containsNode(rows[i], true))
    e.preventDefault()
    e.clipboardData.setData('text/plain', picked.map(p => p.name + '\t' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients.filter((p, i) => selection.getRangeAt(0).intersectsNode(rows[i]))
    if (picked.length < 2) return
    e.preventDefault()
    e.clipboardData.setData('text/plain', picked.map(p => p.name + '\t' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const lines = [...e.currentTarget.querySelectorAll('tbody tr')]
      .filter(row => selection.containsNode(row, true))
      .map(row => row.cells[0].textContent + '\t' + row.cells[1].textContent)
    if (lines.length > 1) {
      e.preventDefault()
      e.clipboardData.setData('text', lines.join('\r\n'))
    }
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'سلمى', phone: '01000000001' },
    { id: 2, name: 'كريم', phone: '01000000002' },
    { id: 3, name: 'منى', phone: '01000000003' },
  ])

  function handleCopy(e) {
    const selection = getSelection()
    const rows = e.currentTarget.tBodies[0].rows
    const picked = patients.filter((p, i) => selection.containsNode(rows[i], true))
    if (picked.length < 2) return
    e.preventDefault()
    e.clipboardData.setData('text/plain', picked.map(p => p.name + '\t' + p.phone).join('\n'))
  }

  return (
    <main>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ whiteSpace: 'nowrap' }} onCopy={handleCopy}>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td><button onClick={() => setPatients(patients.filter(x => x.id !== p.id))}>إلغاء</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <textarea aria-label="الزق هنا وشوف" />
    </main>
  )
}
~~~

- الاتنين مع بعض: [[setData]] بتكتب اللي هيتنسخ، و [[preventDefault]] بتمنع المتصفح يكتب بتاعه.
- صف واحد متظلل: اللي بينسخ عايز الكلمة اللي ظلّلها، مش الصف.
- **الغلطة الشائعة:** تنسى [[preventDefault]]. مفيش error، و «إلغاء» لسه بتتنسخ، وتفتكر إن [[setData]] مش شغالة.` }
          ],
          sol: R`(١) ولا حاجة: الاسم بيرجع مكانه، ومفيش error. (٢) المؤشر بيقول ممنوع: شنطة الكلمة المتظللة فيها [[text/plain]] ومفيهاش النوع بتاعنا. (٣) «منى» بتتشال من القايمة، ومحدش سحب منى! نفس النص دخل من نفس الباب.`,
          ref: [
            { t: "react.dev: common components, props and handler types", url: "https://react.dev/reference/react-dom/components/common" },
            { t: "MDN: HTML Drag and Drop API", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API" },
            { t: "MDN: Element paste event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/paste_event" },
            { t: "W3C: Dragging Movements (WCAG 2.5.7)", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements" }
          ]
        },
        {
          cmd: "contentEditable",
          title: "نص بيتعدّل في مكانه: contentEditable",
          learn: R`تخلّي عنوان يتعدّل في مكانه من غير خانة، وتقرا اللي اتكتب في الوقت الصح، وتعرف إمتى الـ [[<input>]] أحسن.`,
          out: R`عنوان تدوس عليه وتكتب، Enter تحفظه، و Esc ترجّع القديم.`,
          pre: [{ to: "react/controlled input", why: R`[[value]] و [[onChange]]: الطريقة العادية` }, { to: "react/keyboard و focus events", why: R`[[onBlur]]، و Enter مع الياباني` }, { to: "react/reconciliation", why: R`React بتغيّر اللي اختلف بس` }],
          desc: R`[[contentEditable]] بتخلّي أي عنصر ينكتب فيه، والمتصفح هو اللي بيغيّر الـ DOM من غير ما React تعرف. هنا هتقسم الشغل بينهم: المتصفح يكتب، وانت تقرا لما يخلص، والقديم يرجع لو غيّر رأيه.`,
          example: R`import { useState } from 'react'

export default function NoteTitle() {
  const [title, setTitle] = useState('ملاحظة جديدة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  return (
    <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur}>
      {title}
    </h3>
  )
}`,
          try: R`امسح العنوان كله ودوس برّه: رجع. دلوقتي خلّي السطر [[setTitle(title)]] بدل [[e.currentTarget.textContent = title]] وكرّر. توقّع: هيرجع؟`,
          flag: "script",
          deep: {
            why: R`عنوان كشف أو اسم قايمة بيتغيّر مرة في الشهر. فورم وزرار «تعديل» عشانه كتير، والناس متعودة تدوس على الاسم وتكتب.`,
            how: R`في الـ [[<input>]] الكلام خاصية اسمها [[value]]، و React ماسكاها. هنا الكلام عناصر جوه الصفحة، والمتصفح بيغيّرها بإيده: بيزوّد نص، ويشيل، ويعمل عناصر. و React لسه فاكرة العناصر اللي هي عملتها، ومبتبصش على الصفحة تاني. فطول ما المستخدم بيكتب، الاتنين مختلفين، ولازم انت اللي تقول إمتى يتفقوا: [[onBlur]].`,
            when: R`عنوان أو اسم قصير بيتعدّل في مكانه، وشكله لازم يفضل زي ما هو. غير كده [[<input>]] أو [[<textarea>]]. و Bold وصور جوه الكلام: مكتبة محرر.`,
            mistakes: R`state مع كل حرف (المشكلة). عنصر من React جوه الجزء اللي بيتعدّل (قسم ٢). «ارجع للقديم» بـ [[setTitle(title)]] (قسم ٣). بتستنى [[onChange]] أو بتقرا [[value]]: الاتنين مش موجودين هنا (قسم ١).`
          },
          teach: R`## المشكلة: حروف بتتكتب بالعكس

دوس في آخر العنوان، واكتب مسافة وبعدها [[abc]]:

~~~react 130 اكتب abc في آخر العنوان App.jsx
import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف')

  return (
    <main>
      <h3
        contentEditable
        suppressContentEditableWarning
        onInput={e => setTitle(e.currentTarget.textContent)}
      >
        {title}
      </h3>
      <p>اتحفظ: {title}</p>
    </main>
  )
}
~~~

طلعت [[cba]]، وقبل «كشف» كمان! مع كل حرف الـ state اتغيّر، فـ React كتبت النص تاني، والمتصفح رجّع المؤشر لأول السطر. فكل حرف بيدخل قبل اللي قبله.

---

## ١. سيب المتصفح يكتب، واقرا في الآخر

~~~react 130 دوس على العنوان وعدّله، ودوس برّه App.jsx
import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  return (
    <main>
      <h3
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        onBlur={e => setTitle(e.currentTarget.textContent)}
      >
        {title}
      </h3>
      <p>اتحفظ: {title}</p>
    </main>
  )
}
~~~

- **[[onBlur]]:** الـ state بيتغيّر مرة، بعد ما يخلص. مفيش render وهو بيكتب، فالمؤشر مكانه.
- **[[textContent]]:** ده مش [[<input>]]. مفيش [[value]]، و [[onChange]] مبتجيش. اللي بيقول «اتكتب حرف» اسمه [[onInput]].
- **[["plaintext-only"]]:** نص بس. مع [[contentEditable]] لوحدها، Enter بتعمل [[<div>]] جوه العنوان، واللزق بيجيب ألوانه وروابطه معاه.

---

## ٢. جوه الجزء اللي بيتعدّل: نص، ومفيش عناصر

كلمة «مستعجل» هنا عنصر من React. امسح العنوان كله بالكيبورد، واكتب أي كلمة، وبعدها دوس الزرار:

~~~react 150 امسح كل العنوان، وبعدها دوس الزرار App.jsx
import { useState } from 'react'

export default function App() {
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning>
        {urgent && <b>مستعجل: </b>}
        كشف متابعة
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
    </main>
  )
}
~~~

~~~text الـ error، والصفحة بتفضى
NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.
~~~

المستخدم مسح الـ [[<b>]] من الصفحة، و React متعرفش. ولما جت تشيلها ملقتهاش. طلّعها برّه الجزء اللي بيتعدّل:

~~~jsx
<h3>
  {urgent && <b>مستعجل: </b>}
  <span contentEditable="plaintext-only" suppressContentEditableWarning>{title}</span>
</h3>
~~~

وده اللي التحذير بيقوله. [[suppressContentEditableWarning]] بتسكّته، فمتكتبهاش غير لما اللي جوه يبقى نص واحد:

~~~text التحذير
A component is $__btcontentEditable$__bt and contains $__btchildren$__bt managed by React. It is now your
responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated.
This is probably not intentional.
~~~

---

## ٣. ترجّع القديم

حد مسح العنوان وخرج، وعايز ترجّع «كشف متابعة». [[setTitle(title)]] مبتعملش حاجة: نفس القيمة، يعني مفيش render، والشاشة بتفضل فاضية. اكتب في الصفحة بإيدك:

~~~jsx
if (text === '') e.currentTarget.textContent = title
else setTitle(text)
~~~

ده من المرات القليلة اللي بتكتب فيها في الـ DOM: المتصفح غيّره من ورا React، فانت اللي بترجّعه.

---

## ٤. إمتى متستخدمهاش

- **خانة في فورم:** [[<input>]] أو [[<textarea>]]. فيهم [[label]] و [[required]] والإرسال، وهنا هتعمل كل ده بإيدك.
- **عنوان ممكن يبقى [[<input>]] من غير border:** نفس الشكل، ومن غير أي قاعدة من دول.
- **Bold وصور وروابط:** مكتبة محرر. الوثائق مسمّية Lexical.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| نص بيتعدّل في مكانه | [[contentEditable="plaintext-only"]]، وجواه نص واحد |
| تقرا اللي اتكتب | [[e.currentTarget.textContent]] في [[onBlur]] |
| ترجّع القديم | [[e.currentTarget.textContent = title]] |
| تسكّت التحذير | [[suppressContentEditableWarning]]، بعد ما اللي جوه يبقى نص بس |`,
          lines: [
            R`محتاجين مكان نحفظ فيه العنوان.`,
            R`الـ component بتاع عنوان الملاحظة.`,
            R`آخر عنوان اتحفظ، مش اللي بيتكتب دلوقتي.`,
            R`بتتنادى لما المؤشر يخرج من العنوان.`,
            R`اللي على الشاشة فعلًا، من غير مسافات الأطراف.`,
            R`فاضي؟ القديم بيرجع على الشاشة بإيدنا.`,
            R`فيه كلام؟ يتحفظ، والـ render بيكتبه.`,
            R`قفلة [[handleBlur]].`,
            R`من هنا شكل العنوان على الشاشة.`,
            R`بيتكتب فيه نص بس، وبيتقري لما تخرج منه.`,
            R`نص واحد جوه، ومفيش عناصر معاه.`,
            R`قفلة العنوان، وهو كل اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** المؤشر في آخر «كشف»، وكتبت مسافة و 2، وبعدها دست برّه. اكتب السطور اللي هتتطبع بالترتيب، وبعدها شغّله في [[react-lab]]. (من قسم ١)

~~~jsx src/App.jsx
export default function App() {
  return (
    <main>
      <h3
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        onChange={() => console.log('change')}
        onInput={e => console.log('input', e.currentTarget.textContent)}
        onBlur={e => console.log('blur', e.currentTarget.value, e.currentTarget.textContent)}
      >
        كشف
      </h3>
    </main>
  )
}
~~~`,
              done: R`كتبت السطور قبل ما تشغّل، وعرفت مين مجاش خالص، ومين جه بـ [[undefined]].`,
              sol: R`~~~text الـ Console
input كشف
input كشف 2
blur undefined كشف 2
~~~

- مرة [[input]] لكل دوسة: الأولى المسافة (مش باينة في آخر السطر)، والتانية 2.
- [[change]] مجتش: [[onChange]] بتاعة الـ [[<input>]] و [[<textarea>]] و [[<select>]].
- [[value]] بـ [[undefined]]: الـ [[<h3>]] ملوش [[value]]. الكلام في [[textContent]].
- **الغلطة الشائعة:** تنقل كود الـ [[<input>]] زي ما هو. مفيش error: [[onChange]] ساكتة، والحفظ بـ [[undefined]].` },
            { lvl: "تطبيق", t: R`**الزرار بيفضّي الصفحة.** امسح العنوان كله واكتب غيره، ودوس «مستعجل؟»: الصفحة فضيت. ولو عدّلت من غير ما تمسح، «مستعجل:» بتتحفظ جوه العنوان. صلّح الاتنين. (من قسم ٢)`,
              done: R`غيّرت العنوان ودست الزرار مرتين: «مستعجل:» راحت وجت، والعنوان الجديد مكانه. و «اتحفظ» فيها العنوان بس.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        onBlur={e => setTitle(e.currentTarget.textContent)}
      >
        {urgent && <b>مستعجل: </b>}
        {title}
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`العنوان اتكتب من الأول، والزرار بيشيل «مستعجل:» من غير أخطاء`, run: R`const box = () => $('[contenteditable]'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), head = () => text('h3').trim(), edit = async t => { box().focus(); box().textContent = t; box().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(15); box().blur(); await wait(25) }, flip = () => click($('button')); await edit('استشارة'); await flip(); return errors().length === 0 && head() === 'استشارة' && saved() === 'استشارة'` },
                  { say: R`«مستعجل:» مبتدخلش في اللي اتحفظ`, run: R`const box = () => $('[contenteditable]'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), head = () => text('h3').trim(), edit = async t => { box().focus(); box().textContent = t; box().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(15); box().blur(); await wait(25) }, flip = () => click($('button')); const a = box().textContent; await edit(a + ' تانية'); return saved() === 'كشف متابعة تانية' && head().startsWith('مستعجل:')` },
                  { say: R`الزرار مرتين: راحت ورجعت، قدام العنوان`, run: R`const box = () => $('[contenteditable]'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), head = () => text('h3').trim(), edit = async t => { box().focus(); box().textContent = t; box().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(15); box().blur(); await wait(25) }, flip = () => click($('button')); await edit('استشارة'); await flip(); await flip(); return head() === 'مستعجل: استشارة' && $$('h3 b').length === 1` },
                  { say: R`نص بس، ومن غير تحذير`, run: R`const box = () => $('[contenteditable]'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), head = () => text('h3').trim(), edit = async t => { box().focus(); box().textContent = t; box().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(15); box().blur(); await wait(25) }, flip = () => click($('button')); return box().getAttribute('contenteditable') === 'plaintext-only' && !logs().some(l => l.includes('contentEditable')) && (await edit('جديد'), saved() === 'جديد')` }
                ],
                bad: [
                  { why: "شال الكلمة من اللي بيتحفظ، والـ [[<b>]] لسه جوه: الصفحة لسه بتفضى", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        onBlur={e => setTitle(e.currentTarget.textContent.replace('مستعجل: ', ''))}
      >
        {urgent && <b>مستعجل: </b>}
        {title}
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "الـ [[contentEditable]] فضلت على الـ [[<h3>]] كمان", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning>
        {urgent && <b>مستعجل: </b>}
        <span
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          onBlur={e => setTitle(e.currentTarget.textContent)}
        >
          {title}
        </span>
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "شال الكلمة خالص عشان يريّح دماغه", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3>
        <span
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          onBlur={e => setTitle(e.currentTarget.textContent)}
        >
          {title}
        </span>
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "الكلمة بقت جزء من النص اللي بيتعدّل", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3>
        <span
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          onBlur={e => setTitle(e.currentTarget.textContent)}
        >
          {urgent ? 'مستعجل: ' + title : title}
        </span>
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3>
        <b hidden={!urgent}>{urgent ? 'مستعجل: ' : ''}</b>
        <span
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          onBlur={e => setTitle(e.currentTarget.textContent)}
        >
          {title}
        </span>
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3>
        {urgent && <b>مستعجل: </b>}
        <span
          key="title"
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          onBlur={e => setTitle(e.currentTarget.innerText)}
        >
          {title}
        </span>
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')
  const [urgent, setUrgent] = useState(true)

  return (
    <main>
      <h3>
        {urgent && <b>مستعجل: </b>}
        <span
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          onBlur={e => setTitle(e.currentTarget.textContent)}
        >
          {title}
        </span>
      </h3>
      <button onClick={() => setUrgent(!urgent)}>مستعجل؟</button>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}
~~~

- الـ [[<b>]] بقت برّه الـ [[<span>]] اللي بيتعدّل. المستخدم مش هيوصل لها، فـ React بتلاقيها مكانها.
- و [[textContent]] بقت العنوان بس، فمفيش كلمة زيادة بتتحفظ.
- **الغلطة الشائعة:** تشيل الكلمة بـ [[replace]] وتسيب الـ [[<b>]] جوه. الحفظ بقى سليم، والصفحة لسه بتفضى أول ما حد يمسح الكلمة بإيده.` },
            { lvl: "تطبيق", t: R`**قايمة ملاحظات بتتعدّل في مكانها.** الكود منقول من [[<input>]]، والتعديل مبيوصلش للسطر اللي تحت. خلّي كل ملاحظة تتحفظ لما تخرج منها، واللي تتفضّى تتشال. (من قسم ١)`,
              done: R`عدّلت «أشعة»، وخرجت: السطر اللي تحت اتغيّر، والباقي زي ما هو. مسحت «تحليل دم» كلها وخرجت: اتشالت من المكانين.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleChange(e, note) {
    const text = e.target.value
    setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onChange={e => handleChange(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`تعديل التانية بيتحفظ لما تخرج، مش وانت بتكتب`, run: R`const li = i => $$('li')[i], saved = () => text('#saved').trim(), put = async (i, t) => { li(i).focus(); li(i).textContent = t; li(i).dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }, out = async i => { li(i).blur(); await wait(25) }; await put(1, 'أشعة صدر'); const a = saved() === 'تحليل دم، أشعة، متابعة بعد أسبوع'; await out(1); return a && saved() === 'تحليل دم، أشعة صدر، متابعة بعد أسبوع'` },
                  { say: R`ملاحظتين ورا بعض: الاتنين موجودين`, run: R`const li = i => $$('li')[i], saved = () => text('#saved').trim(), put = async (i, t) => { li(i).focus(); li(i).textContent = t; li(i).dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }, out = async i => { li(i).blur(); await wait(25) }; await put(0, 'تحليل سكر'); await out(0); await put(2, 'متابعة بكرة'); await out(2); return saved() === 'تحليل سكر، أشعة، متابعة بكرة' && li(0).textContent === 'تحليل سكر'` },
                  { say: R`اللي اتفضّت (أو مسافات) اتشالت، والباقي سليم`, run: R`const li = i => $$('li')[i], saved = () => text('#saved').trim(), put = async (i, t) => { li(i).focus(); li(i).textContent = t; li(i).dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }, out = async i => { li(i).blur(); await wait(25) }; await put(0, ' '); await out(0); return $$('li').length === 2 && saved() === 'أشعة، متابعة بعد أسبوع' && li(0).textContent === 'أشعة' && errors().length === 0` },
                  { say: R`بعد المسح، التعديل بيروح للملاحظة الصح`, run: R`const li = i => $$('li')[i], saved = () => text('#saved').trim(), put = async (i, t) => { li(i).focus(); li(i).textContent = t; li(i).dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }, out = async i => { li(i).blur(); await wait(25) }; await put(0, ''); await out(0); await put(0, 'أشعة صدر'); await out(0); return saved() === 'أشعة صدر، متابعة بعد أسبوع'` }
                ],
                bad: [
                  { why: "لسه [[value]]: [[undefined]]، والملاحظة اختفت من السطر", code: R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.value ?? ''
    if (text === '') setNotes(notes.filter(n => n.id !== note.id))
    else setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBlur={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}` },
                  { why: "لسه [[onChange]]: مبتجيش هنا خالص", code: R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') setNotes(notes.filter(n => n.id !== note.id))
    else setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onChange={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}` },
                  { why: "[[onInput]]: بيحفظ مع كل حرف، والمؤشر بينط", code: R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') setNotes(notes.filter(n => n.id !== note.id))
    else setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onInput={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}` },
                  { why: "الفاضية فضلت سطر فاضي", code: R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent.trim()
    setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBlur={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}` },
                  { why: "نسي [[trim]]: ملاحظة كلها مسافات فضلت", code: R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent
    if (text === '') setNotes(notes.filter(n => n.id !== note.id))
    else setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBlur={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent.trim()
    if (text === note.text) return
    if (text === '') setNotes(notes.filter(n => n.id !== note.id))
    else setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBlur={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent.trim()
    setNotes(all => all.map(n => (n.id === note.id ? { ...n, text } : n)).filter(n => n.text !== ''))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBlur={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'تحليل دم' },
    { id: 2, text: 'أشعة' },
    { id: 3, text: 'متابعة بعد أسبوع' },
  ])

  function handleBlur(e, note) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') setNotes(notes.filter(n => n.id !== note.id))
    else setNotes(notes.map(n => (n.id === note.id ? { ...n, text } : n)))
  }

  return (
    <main>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBlur={e => handleBlur(e, note)}
          >
            {note.text}
          </li>
        ))}
      </ul>
      <p id="saved">{notes.map(n => n.text).join('، ')}</p>
    </main>
  )
}
~~~

- اتغيّر حاجتين: الحدث بقى [[onBlur]]، والقراية بقت [[textContent]].
- المسح هنا أمان: React بتشيل الـ [[<li>]] نفسها، ودي هي اللي عملتها ولسه مكانها. اللي بيكسر هو عنصر React **جوه** الجزء اللي بيتعدّل.
- **الغلطة الشائعة:** [[onInput]] بدل [[onChange]]. السطر اللي تحت بيتحدّث، وبتفتكر إنها اتحلّت، والحروف بتتعكس.` },
            { lvl: "تحدي", t: R`**العنوان اللي حروفه بتتعكس.** اكتب حرفين ورا بعض في العنوان وشوف بيروحوا فين. صلّحه، وخلّي Enter تحفظ، و Esc ترجّع القديم، والفاضي ميتحفظش. (من أقسام ١ و ٣، و Enter مع الياباني من درس «keyboard و focus events»)`,
              done: R`كتبت كلمة: مكانها. Enter: اتحفظت من غير سطر جديد. Esc: رجع القديم على الشاشة وفي «اتحفظ». ومسحت كله وخرجت: رجع القديم. والتحذير اختفى.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  return (
    <main>
      <h3 contentEditable onInput={e => setTitle(e.currentTarget.textContent)}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`وانت بتكتب مفيش حفظ، ولما تخرج بيتحفظ`, run: R`const h = () => $('h3'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), put = async t => { h().focus(); h().textContent = t; h().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }
const key = async (k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); h().dispatchEvent(e); await wait(25); return e.defaultPrevented }, out = async () => { h().blur(); await wait(25) }; await put('كشف جديد'); const a = saved() === 'كشف متابعة'; await out(); return a && saved() === 'كشف جديد' && h().textContent === 'كشف جديد'` },
                  { say: R`Enter بتحفظ وبتخرج، ومن غير سطر جديد`, run: R`const h = () => $('h3'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), put = async t => { h().focus(); h().textContent = t; h().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }
const key = async (k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); h().dispatchEvent(e); await wait(25); return e.defaultPrevented }, out = async () => { h().blur(); await wait(25) }; await put('استشارة'); const p = await key('Enter'); return p && saved() === 'استشارة' && document.activeElement !== h()` },
                  { say: R`Enter اللي بتختار اقتراح ياباني: مبتخرجش، لا أثناء التركيب ولا بعده بلحظة`, run: R`const h = () => $('h3'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), put = async t => { h().focus(); h().textContent = t; h().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }
const key = async (k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); h().dispatchEvent(e); await wait(25); return e.defaultPrevented }, out = async () => { h().blur(); await wait(25) }; await put('二'); const p = await key('Enter', { isComposing: true, keyCode: 229 }), q = await key('Enter', { keyCode: 229 }); const a = !p && !q && saved() === 'كشف متابعة'; await key('Enter', { keyCode: 13 }); return a && saved() === '二'` },
                  { say: R`Esc بترجّع القديم على الشاشة، ومبتحفظش`, run: R`const h = () => $('h3'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), put = async t => { h().focus(); h().textContent = t; h().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }
const key = async (k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); h().dispatchEvent(e); await wait(25); return e.defaultPrevented }, out = async () => { h().blur(); await wait(25) }; await put('غلط'); await key('Escape'); await out(); const a = h().textContent === 'كشف متابعة' && saved() === 'كشف متابعة'; await put('تاني'); await out(); return a && saved() === 'تاني'` },
                  { say: R`الفاضي (أو مسافات) بيرجّع القديم`, run: R`const h = () => $('h3'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), put = async t => { h().focus(); h().textContent = t; h().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }
const key = async (k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); h().dispatchEvent(e); await wait(25); return e.defaultPrevented }, out = async () => { h().blur(); await wait(25) }; await put('  '); await out(); const a = h().textContent === 'كشف متابعة' && saved() === 'كشف متابعة'; await put('تاني'); await out(); return a && saved() === 'تاني'` },
                  { say: R`نص بس، ومن غير تحذير`, run: R`const h = () => $('h3'), saved = () => text('#saved').replace('اتحفظ:', '').trim(), put = async t => { h().focus(); h().textContent = t; h().dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(20) }
const key = async (k, o = {}) => { const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o }); h().dispatchEvent(e); await wait(25); return e.defaultPrevented }, out = async () => { h().blur(); await wait(25) }; return h().getAttribute('contenteditable') === 'plaintext-only' && errors().length === 0 && !logs().some(l => l.includes('contentEditable'))` }
                ],
                bad: [
                  { why: "Esc خرجت من غير ما ترجّع النص، فالخروج حفظه", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "الفاضي: ساب الـ state، والشاشة فضلت فاضية", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text !== '') setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "[[setTitle(title)]] عشان يرجّع: نفس القيمة، فـ React معملتش حاجة", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') setTitle(title)
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "Enter من غير [[preventDefault]]: سطر جديد في العنوان", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "[[isComposing]] لوحدها: التركيب خلص قبل الـ Enter بلحظة، والعنوان اتحفظ ناقص", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "لسه بيحفظ مع كل حرف", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onInput={e => setTitle(e.currentTarget.textContent)} onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` },
                  { why: "[[contentEditable]] من غير [[\"plaintext-only\"]]", code: R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = ''
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') {
      e.currentTarget.textContent = title
      return
    }
    setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('كشف متابعة')

  function handleBlur(e) {
    const text = e.currentTarget.textContent.trim()
    if (text === '') e.currentTarget.textContent = title
    else setTitle(text)
  }

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
    if (e.key === 'Escape') {
      e.currentTarget.textContent = title
      e.currentTarget.blur()
    }
  }

  return (
    <main>
      <h3 contentEditable="plaintext-only" suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKeyDown}>{title}</h3>
      <p id="saved">اتحفظ: {title}</p>
    </main>
  )
}
~~~

- الكتابة غيّرت الـ DOM، و React مش عارفة. لو الـ state متغيّرش، هي شايفة إن مفيش حاجة تتعمل، فالشاشة بتفضل على اللي اتكتب. عشان كده الرجوع بـ [[textContent]] بإيدك.
- Esc بترجّع النص **قبل** [[blur()]]، لأن [[blur()]] بتنادي [[handleBlur]] على طول.
- **الغلطة الشائعة:** [[setTitle(title)]] عشان «ترجّع القديم». نفس القيمة، يعني مفيش render.
- عنوان في [[<input>]] مكانش هيحتاج ولا سطر من دول.` }
          ],
          sol: R`لأ، بيفضل فاضي. [[setTitle(title)]] نفس القيمة اللي في الـ state، فـ React شايفة إن مفيش حاجة اتغيّرت ومبتكتبش في الصفحة. هي متعرفش إن المستخدم مسح.`,
          ref: [
            { t: "react.dev: contentEditable و suppressContentEditableWarning", url: "https://react.dev/reference/react-dom/components/common#common-props" },
            { t: "MDN: contenteditable", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable" },
            { t: "Lexical", url: "https://lexical.dev/docs/intro" }
          ]
        },
        {
          cmd: "img",
          title: "الصور في React: التحميل والخطأ والأولوية",
          learn: R`تعمل صورة ليها بديل لو وقعت، من غير ما تقع في لفّة طلبات، وتحجز مكانها قبل ما توصل، وتأجّل الصور اللي تحت.`,
          out: R`صورة دكتور بتقلب لحرف من اسمه لو اللينك بايظ، والصفحة ثابتة وهي بتحمّل.`,
          pre: [{ to: "react/events", why: R`[[onError]] زي أي حدث` }, { to: "react/useState", why: R`نفتكر إن الصورة وقعت` }, { to: "css/img", why: R`مقاس الصورة و [[object-fit]]` }],
          desc: R`الصورة بتيجي بعد الصفحة، وساعات مبتجيش. المتصفح بيبلّغك بحدثين: [[onLoad]] وصلت، و [[onError]] وقعت. وعليك كام prop: مكانها يتحجز قبل ما توصل، والصور اللي تحت متعطّلش اللي فوق.`,
          example: R`import { useState } from 'react'

export default function Avatar({ name = 'سلمى', src = '/photos/salma.jpg' }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) {
    return <span className="letter" role="img" aria-label={name}>{name[0]}</span>
  }

  return (
    <img
      src={src}
      alt={name}
      width={48}
      height={48}
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  )
}`,
          try: R`اللينك هنا مش موجود، فهيظهر حرف «س». غيّر [[loading]] لـ [["eager"]]، وبعدها امسح سطر [[onError]]. توقّع: هتشوف إيه في كل مرة؟ وإيه اللي مكتوب مكان الصورة؟`,
          flag: "script",
          deep: {
            why: R`صور المستخدمين بتقع: اتمسحت، أو اللينك خلصت مدته. ومربع مكسور جنب اسم الدكتور شكله موقع بايظ.`,
            how: R`React بتحط الـ props على عنصر [[<img>]]، والمتصفح هو اللي بيحمّل. لو فشل بيبعت [[error]]، وانت بتسجّل **اللينك** اللي وقع في الـ state، فالـ render اللي بعده يرسم البديل. ولما ييجي لينك جديد مبيبقاش هو اللي متسجّل، فالصورة بتتجرّب من الأول.`,
            when: R`أي صورة لينكها جاي من بيانات. صورة ثابتة في المشروع ([[import logo]]) مبتقعش، بس [[width]] و [[height]] محتاجاهم برضه.`,
            mistakes: R`البديل لينك كمان، ومتغيّر في الـ DOM: لفّة (قسم ١). state بـ [[true]] من غير ما تقول لأنهي لينك (قسم ١). من غير [[width]] و [[height]] (قسم ٢). [[lazy]] على أول صورة (قسم ٣). [[src=""]] (قسم ٤).`
          },
          teach: R`## المشكلة: لينك واحد وقع

صورة كريم اتمسحت من السيرفر (هنا اللينك بايظ من الأول، عشان يقع عندك من غير نت):

~~~react 150 صورة سليمة وصورة وقعت App.jsx
const green = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><circle cx="40" cy="40" r="40" fill="teal"/></svg>'
)

export default function App() {
  return (
    <main>
      <img src={green} alt="د. سلمى" onLoad={() => console.log('وصلت')} />
      <img src="data:image/png,broken" alt="د. كريم" onError={() => console.log('وقعت')} />
    </main>
  )
}
~~~

مربع مكسور جنبه الـ [[alt]]. الـ [[alt]] هو أول بديل، وقارئ الشاشة بيقراه في كل الأحوال. صورة للزينة بس؟ [[alt=""]].

---

## ١. بديل مبيلفّش: [[onError]] و state

الكود ده هتلاقيه في كل حتة:

~~~jsx
<img src={photo} alt={name} onError={e => { e.currentTarget.src = '/photos/default.png' }} />
~~~

طب لو [[default.png]] وقعت هي كمان؟ [[onError]] تاني، فـ [[src]] تاني، فـ [[onError]]… قسناها على سيرفر محلي: **٦٥ طلب في ثانيتين**، وعلى جهاز أسرع ممكن تبقى ميات. ومبتقفش. ده غير إن React مش عارفة إنك غيّرت [[src]].

خلّي الـ state تقول، والبديل ميبقاش طلب أصلًا:

~~~react 230 بدّل بين الدكاترة App.jsx
import { useState } from 'react'

const green = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><circle cx="40" cy="40" r="40" fill="teal"/></svg>'
)

function Avatar({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) {
    return (
      <span
        role="img"
        aria-label={name}
        style={{ display: 'inline-grid', placeItems: 'center', width: 80, height: 80, background: '#cfe8e2', color: '#17323a' }}
      >
        {name[0]}
      </span>
    )
  }
  return <img src={src} alt={name} width={80} height={80} onError={() => setFailedSrc(src)} />
}

export default function App() {
  const [doctor, setDoctor] = useState({ name: 'كريم', src: 'data:image/png,broken' })

  return (
    <main>
      <Avatar name={doctor.name} src={doctor.src} />
      <p>{doctor.name}</p>
      <button onClick={() => setDoctor({ name: 'سلمى', src: green })}>سلمى</button>{' '}
      <button onClick={() => setDoctor({ name: 'كريم', src: 'data:image/png,broken' })}>كريم</button>{' '}
      <button onClick={() => setDoctor({ name: 'منى', src: null })}>منى</button>
    </main>
  )
}
~~~

- **بنسجّل اللينك، مش [[true]].** لو كتبت [[setFailed(true)]] هتبدّل من كريم لسلمى وتشوف حرف مكان صورتها السليمة: نفس الـ component، ونفس الـ state (درس «key»).
- [[!src]]: منى ملهاش صورة خالص، فمفيش طلب.
- البديل حرف وخلفية: مفيش حاجة تقع. و [[role="img"]] مع [[aria-label]] مكان الـ [[alt]]: من غيرهم قارئ الشاشة بيقول «ك» والاسم ضاع.
- لازم البديل صورة؟ حطها في المشروع بـ [[import]]، ونفس الشرط بيحميك: [[src]] وقع مرة، والبديل ملوش [[onError]].

---

## ٢. الصفحة بتنط: [[width]] و [[height]]

الصورة لسه جاية، والمتصفح مش عارف طولها، فبيسيبلها **صفر**. حمّل، وبص على زرار «احجز»:

~~~react 260 حمّل، وشوف الزرار App.jsx
import { useState } from 'react'

const clinic = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120"><rect width="200" height="120" fill="teal"/></svg>'
)

export default function App() {
  const [src, setSrc] = useState(null)
  const [sized, setSized] = useState(false)
  const size = sized ? { width: 200, height: 120 } : {}

  return (
    <main>
      <label>
        <input type="checkbox" checked={sized} onChange={e => setSized(e.target.checked)} /> بالمقاس
      </label>{' '}
      <button onClick={() => { setSrc(null); setTimeout(() => setSrc(clinic), 700) }}>حمّل</button>
      <div><img src={src} alt="" {...size} /></div>
      <button>احجز</button>
    </main>
  )
}
~~~

في صفحة حقيقية بصورة ٤٠٠ × ٣٠٠، الزرار نزل **٢٨٦ بيكسل** لما الصورة وصلت. اللي كان رايح يدوس عليه داس على حاجة تانية. وبالمقاس: صفر. الأرقام من غير [[px]].

والصورة بعرض الشاشة؟ سيب الـ [[width]] و [[height]] الأصليين، وزوّد في الـ CSS [[width: 100%; height: auto]]. المتصفح بياخد منهم **النسبة** ويحجز صح (جرّبناها: الزرار متحركش). الاسم الرسمي للنطة layout shift، ودرس «CLS» في كورس CSS بيقيسها.

---

## ٣. ستين صورة في صفحة: [[loading]] و [[fetchPriority]]

(القسم ده محتاج صور على سيرفر، فالمربع اللي هنا مينفعوش. الأرقام من تشغيلنا، والخطوات تحت.)

| صفحة بـ ٦٠ صورة | طلبات أول ما فتحت |
|---|---|
| من غير حاجة | 60 |
| [[loading="lazy"]] | 6 بس، والباقي مع الـ scroll |

ومع الـ scroll الباقي بييجي قبل ما توصله. والمتصفح هو اللي بيقرر «قبل» دي قد إيه، حسب سرعة النت.

- **[[lazy]] على اللي تحت بس.** أول صورة في الصفحة من غيرها، لأن المتصفح بيستنى يعرف مكانها قبل ما يطلبها.
- **[[fetchPriority="high"]]** للصورة الكبيرة اللي فوق، واحدة بس. الصور بتبدأ بأولوية Low عندنا في الـ Network، ودي بدأت High. لو ادّيتها لكله، مفيش حد أهم من حد.

**جرّبها:** في [[react-lab]] حط صورة في [[public/photos]]، وارسمها ٦٠ مرة بـ [[?n=]] مختلفة ([[src={'/photos/a.jpg?n=' + i}]]) وبـ [[width]] و [[height]]. افتح DevTools، تاب Network، وفلتر Img. حمّل بـ [[lazy]] ومن غيرها، وعدّ. وكليك يمين على العناوين وزوّد عمود Priority.

---

## ٤. اللينك لسه مجاش: نص فاضي، و children

~~~text الـ Console لو src نص فاضي
An empty string ("") was passed to the src attribute. This may cause the browser to download
the whole page again over the network. To fix this, either do not render the element at all or
pass null to src instead of an empty string.
~~~

البيانات لسه بتحمّل و [[photo]] بـ [['']]؟ متبدأهاش بنص فاضي، ابدأها بـ [[null]]، أو مترسمش الـ [[<img>]]. React بتشيل الـ attribute كده كده، بس الخانة لسه من غير صورة ومن غير [[onError]].

و [[<img>]] ملهاش محتوى. لو كتبت جواها حاجة، الصفحة كلها بتقع:

~~~text الـ error
img is a void element tag and must neither have $__btchildren$__bt nor use $__btdangerouslySetInnerHTML$__bt.
~~~

الكلام اللي عايزه فوق الصورة بييجي جنبها، في أب واحد (درس «position: absolute» في CSS).

---

## الخلاصة

| عايز | تكتب |
|---|---|
| بديل لو وقعت | [[onError]] بتسجّل اللينك في state، والبديل مش طلب |
| الصفحة متنطش | [[width]] و [[height]] دايمًا |
| الصور اللي تحت | [[loading="lazy"]] |
| أهم صورة | [[fetchPriority="high"]]، ومن غير [[lazy]] |
| اللينك لسه مجاش | [[null]]، مش [['']] |

---

## للرجوع: كل props الـ [[<img>]]

| الـ prop | بتعمل إيه |
|---|---|
| [[src]] و [[alt]] | اللينك، والكلام اللي بيتقري ويظهر لو وقعت |
| [[width]] و [[height]] | رقم من غير [[px]]. بيحجزوا المكان |
| [[loading]] | [["eager"]] (الافتراضي) أو [["lazy"]] |
| [[fetchPriority]] | [["auto"]] و [["high"]] و [["low"]]. الـ P كابيتال |
| [[decoding]] | [["async"]]: ارسم الباقي ومتستناش فك الصورة. [["sync"]]: الاتنين مع بعض. [["auto"]] (الافتراضي): المتصفح يقرر. نادر تحتاجها |
| [[srcSet]] و [[sizes]] | نفس الصورة بكذا حجم، والمتصفح يختار (تحت) |
| [[crossOrigin]] و [[referrerPolicy]] و [[useMap]] | صورة هتتقري في [[<canvas>]]، وإيه اللي يتبعت عنك، وخريطة لينكات. نادرين |

### [[onLoad]] و [[onError]]

بييجوا مع [[<img>]] و [[<iframe>]] و [[<script>]] و [[<link>]]. (و [[<object>]] و [[<embed>]]، والاتنين قدام ونادرين.) مفيهمش سبب الوقوع: 404 ولا نت فصل، نفس الحدث. في [[onLoad]]: [[e.currentTarget.naturalWidth]] مقاس الصورة الأصلي. وفي React بيطلعوا للأب، فـ [[onLoad]] على [[<div>]] سمعت الصورة اللي جواه. و [[<video>]] ليه أحداثه: [[onLoadedData]] و [[onCanPlay]].

### [[srcSet]] و [[sizes]]: المتصفح يختار الحجم

~~~jsx
<img
  src="/photos/clinic-400.jpg"
  srcSet="/photos/clinic-400.jpg 400w, /photos/clinic-800.jpg 800w, /photos/clinic-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 400px"
  width={400} height={300} alt="العيادة"
/>
~~~

| الشاشة | نزّل | من غير [[sizes]] |
|---|---|---|
| عرضها 800، عادية | 400 | 800 |
| عرضها 800، بكسلاتها دبل | 800 | 1600 |
| موبايل 390، دبل | 800 | 800 |

من غير [[sizes]] المتصفح بيفترض إن الصورة بعرض الشاشة كلها.

### على السيرفر، ومع View Transition

لو الصفحة بتترسم على السيرفر، React بتزوّد [[<link rel="preload" as="image">]] لأي [[<img>]]، فالمتصفح يطلبها بدري. إلا اللي عليها [[loading="lazy"]] أو [[fetchPriority="low"]]، أو جوه [[<picture>]] أو [[<noscript>]]، أو لينكها [[data:]] (شغّلنا الستة بـ [[renderToString]]). ومن الوثائق: ممكن تتبعت في header اسمه [[Link]] بدل الـ tag. وعايز صورة بدري بإيدك؟ [[preload(src, { as: 'image' })]] من [[react-dom]].

ومع [[<ViewTransition>]] (من الوثائق): React بتستنى الصورة لحد ٥٠٠ ملّي ثانية قبل الحركة. اللي بيلغي الانتظار [[loading="lazy"]] أو وجود [[onLoad]]. أما [[fetchPriority="low"]] فلأ.`,
          lines: [
            R`محتاجين نفتكر أنهي لينك وقع.`,
            R`كل واحد باسمه وصورته. القيم دي للتجربة.`,
            R`اللينك اللي وقع، أو [[null]].`,
            R`مفيش لينك، أو هو نفسه اللي وقع قبل كده.`,
            R`أول حرف من الاسم. مش طلب، فمش هيقع. وقارئ الشاشة بيقول الاسم كله.`,
            R`قفلة الشرط، ومن بعده الصورة.`,
            R`اللينك تمام لحد دلوقتي، ارسم الصورة.`,
            R`عنصر المتصفح العادي، والـ props اللي جاية بتاعته.`,
            R`لو اتغيّر، المتصفح بيحمّل الجديد.`,
            R`بيتقري لو الصورة مظهرتش.`,
            R`رقم، من غير [[px]].`,
            R`مع العرض بيحجز المكان.`,
            R`متحمّلش غير لما تقرّب.`,
            R`وقعت؟ سجّل أنهي لينك، وارسم من جديد.`,
            R`مفيش محتوى جواها، فبتتقفل على طول.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** (أ) إيه اللي هيتطبع أول ما الصفحة تفتح؟ (ب) دوس «عدّاد» تلات مرات: كام مرة [[load]] تاني؟ (ج) دوس «بدّل»: إيه اللي هيتطبع؟ شغّله في [[react-lab]]. (من قسم ١ و «[[onLoad]] و [[onError]]»)

~~~jsx src/App.jsx
import { useState } from 'react'

const square = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="' + color + '"/></svg>'
)

export default function App() {
  const [n, setN] = useState(0)
  const [color, setColor] = useState('teal')

  return (
    <div onLoad={() => console.log('div')}>
      <img src={square(color)} alt="" onLoad={() => console.log('img')} />
      <button onClick={() => setN(n + 1)}>عدّاد {n}</button>
      <button onClick={() => setColor('orange')}>بدّل</button>
    </div>
  )
}
~~~`,
              done: R`كتبت التلات إجابات قبل ما تشغّل، وعرفت سبب أي واحدة طلعت غير اللي توقعته.`,
              sol: R`~~~text الـ Console (من غير StrictMode)
(أ) img
    div
(ب) ولا مرة
(ج) img
    div
~~~

- [[load]] بييجي لما **اللينك** يتحمّل، مش مع كل render. الـ render رجّع نفس [[src]]، فالعنصر محدش لمسه.
- وفي React بيطلع للأب، فـ [[div]] سمعت. في الـ DOM العادي مبيطلعش.
- **الغلطة الشائعة:** تحط «الصورة وصلت» في state، وتفتكر إنها هترجع «بتحمّل» لوحدها مع اللينك الجديد. الحدث بيقول وصلت بس. «بدأت» دي عليك.` },
            { lvl: "تطبيق", t: R`**معرض العيادة.** الصور كلها [[lazy]] ومن غير مقاس ولا وصف. ظبّطها: كل صورة 80 في 80، والأولى أهم واحدة. (من قسم ٢ و ٣)`,
              done: R`كل الصور ليها [[width]] و [[height]] و [[alt]] (والرابعة زينة: [[alt=""]]). والأولى بتتحمّل على طول بأولوية عالية، والباقي [[lazy]].`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map(photo => <img key={photo.id} src={photo.src} loading="lazy" />)}
    </main>
  )
}`,
                checks: [
                  { say: R`كل صورة حاجزة مكانها: 80 في 80`, run: R`return $$('img').length === 4 && $$('img').every(i => i.getAttribute('width') === '80' && i.getAttribute('height') === '80')` },
                  { say: R`الأولى على طول، والباقي [[lazy]]`, run: R`const l = $$('img').map(i => i.loading); return l[0] !== 'lazy' && l.slice(1).every(x => x === 'lazy')` },
                  { say: R`الأولى بس أولويتها عالية`, run: R`const f = $$('img').map(i => i.fetchPriority); return f[0] === 'high' && f.slice(1).every(x => x !== 'high')` },
                  { say: R`الوصف: تلاتة بكلامهم، والرابعة [[alt=""]]`, run: R`const a = $$('img').map(i => i.getAttribute('alt')); return a[0] === 'واجهة العيادة' && a[1] === 'أوضة الانتظار' && a[2] === 'أوضة الكشف' && a[3] === ''` }
                ],
                bad: [
                  { why: "[[high]] لكله", code: R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          height={80}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority="high"
        />
      ))}
    </main>
  )
}` },
                  { why: "الأولى لسه [[lazy]]", code: R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          height={80}
          loading="lazy"
          fetchPriority={i === 0 ? 'high' : undefined}
        />
      ))}
    </main>
  )
}` },
                  { why: "الزينة من غير [[alt]] خالص: قارئ الشاشة بيقرا اللينك", code: R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text || undefined}
          width={80}
          height={80}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : undefined}
        />
      ))}
    </main>
  )
}` },
                  { why: "العرض بس", code: R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : undefined}
        />
      ))}
    </main>
  )
}` },
                  { why: "[[fetchpriority]] صغيرة، بـ [[high]] على كله", code: R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          height={80}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchpriority="high"
        />
      ))}
    </main>
  )
}` }
                ],
                also: [R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          height={80}
          loading={i === 0 ? undefined : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'low'}
        />
      ))}
    </main>
  )
}`,
                  R`const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map(photo => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          height={80}
          loading={photo === photos[0] ? 'eager' : 'lazy'}
          fetchPriority={photo === photos[0] ? 'high' : 'auto'}
        />
      ))}
    </main>
  )
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [
  { id: 1, src: pic('teal'), text: 'واجهة العيادة' },
  { id: 2, src: pic('orange'), text: 'أوضة الانتظار' },
  { id: 3, src: pic('purple'), text: 'أوضة الكشف' },
  { id: 4, src: pic('gray'), text: '' },
]

export default function App() {
  return (
    <main>
      {photos.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.text}
          width={80}
          height={80}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : undefined}
        />
      ))}
    </main>
  )
}
~~~

- [[undefined]] معناها «متحطش الـ attribute»، فالمتصفح بيرجع لـ [[auto]].
- المقاس بيمنع النطة، و [[loading]] بيمنع الطلب، و [[fetchPriority]] بترتّب اللي اتطلب. تلات مشاكل مختلفة.
- **الغلطة الشائعة:** [[lazy]] على كله عشان «أسرع». الأولى باينة على طول، فالتأجيل بيأخّرها هي.` },
            { lvl: "تطبيق", t: R`**«بتحمّل…» مبتختفيش.** خلّي الكلمة تظهر لحد ما الصورة توصل، ولو وقعت يتكتب «الصورة مش موجودة». وبدّل بين الدكاترة: كل واحد يبدأ من الأول. (من قسم ١)`,
              done: R`سلمى: الصورة ظهرت والكلمة راحت. كريم: «بتحمّل…» لحظة، وبعدها صورته. منى: «الصورة مش موجودة»، ومفيش مربع مكسور باين. ورجوع لسلمى سليم.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  return (
    <figure>
      <img src={src} alt={name} width={80} height={80} />
      <figcaption>بتحمّل…</figcaption>
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}`,
                checks: [
                  { say: R`الصورة وصلت: باينة، ومن غير «بتحمّل»`, run: R`const cap = () => $('figcaption') ? text('figcaption') : '', btn = i => $$('button')[i], seen = () => +getComputedStyle($('img')).opacity > 0 && $('img').offsetParent !== null && getComputedStyle($('img')).visibility !== 'hidden'; return await until(() => cap() === '' && seen(), 3000)` },
                  { say: R`التبديل بيبدأ بـ «بتحمّل…»، وبعدها الصورة`, run: R`const cap = () => $('figcaption') ? text('figcaption') : '', btn = i => $$('button')[i], seen = () => +getComputedStyle($('img')).opacity > 0 && $('img').offsetParent !== null && getComputedStyle($('img')).visibility !== 'hidden'; await until(() => cap() === '', 3000); let a = false, hid = false; const mo = new MutationObserver(() => { if ($('img') && $('img').alt === 'كريم' && cap().includes('بتحمّل')) { a = true; hid = hid || $('img').loading === 'lazy' && !$('img').getClientRects().length } }); mo.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); btn(1).click(); await until(() => a, 1500); mo.disconnect(); if (hid) throw Error('الصورة lazy ومخفية بـ display: none، والمتصفح مش بيطلبها كده أول مرة'); return a && await until(() => cap() === '' && seen(), 3000)` },
                  { say: R`اللينك البايظ: «الصورة مش موجودة»، والمربع المكسور مش باين`, run: R`const cap = () => $('figcaption') ? text('figcaption') : '', btn = i => $$('button')[i], seen = () => +getComputedStyle($('img')).opacity > 0 && $('img').offsetParent !== null && getComputedStyle($('img')).visibility !== 'hidden'; btn(2).click(); return await until(() => cap().includes('مش موجودة') && !cap().includes('بتحمّل') && (!$('img') || !seen()), 3000)` },
                  { say: R`بعد البايظ، سلمى بترجع سليمة`, run: R`const cap = () => $('figcaption') ? text('figcaption') : '', btn = i => $$('button')[i], seen = () => +getComputedStyle($('img')).opacity > 0 && $('img').offsetParent !== null && getComputedStyle($('img')).visibility !== 'hidden'; btn(2).click(); await until(() => cap().includes('مش موجودة'), 3000); btn(0).click(); return await until(() => cap() === '' && seen(), 3000)` }
                ],
                bad: [
                  { why: "من غير [[key]]: بعد منى، سلمى بتبدأ بـ «مش موجودة»، وكريم من غير «بتحمّل»", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ opacity: status === 'done' ? 1 : 0 }}
        onLoad={() => setStatus('done')}
        onError={() => setStatus('failed')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}` },
                  { why: "الـ [[<img>]] مبتترسمش غير لما توصل، فعمرها ما بتوصل", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      {status === 'done' && <img src={src} alt={name} onLoad={() => setStatus('done')} onError={() => setStatus('failed')} />}
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={doctors[i].src} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}` },
                  { why: "[[display: none]] مع [[lazy]]: المتصفح مبيطلبهاش أول مرة", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        loading="lazy" style={{ display: status === 'done' ? 'block' : 'none' }}
        onLoad={() => setStatus('done')}
        onError={() => setStatus('failed')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={doctors[i].src} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}` },
                  { why: "نسي الوقوع: «بتحمّل…» للأبد", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ opacity: status === 'done' ? 1 : 0 }}
        onLoad={() => setStatus('done')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={doctors[i].src} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}` },
                  { why: "المربع المكسور لسه باين", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ opacity: status === 'loading' ? 0 : 1 }}
        onLoad={() => setStatus('done')}
        onError={() => setStatus('failed')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={doctors[i].src} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [result, setResult] = useState({ src: null, status: 'loading' })
  const status = result.src === src ? result.status : 'loading'

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ opacity: status === 'done' ? 1 : 0 }}
        onLoad={() => setResult({ src, status: 'done' })}
        onError={() => setResult({ src, status: 'failed' })}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ visibility: status === 'done' ? 'visible' : 'hidden' }}
        onLoad={() => setStatus('done')}
        onError={() => setStatus('failed')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={doctors[i].src} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ visibility: status === 'done' ? 'visible' : 'hidden', opacity: status === 'done' ? 1 : 0 }}
        onLoad={() => setStatus('done')}
        onError={() => setStatus('failed')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={i} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: pic('orange') },
  { name: 'منى', src: 'data:image/png,broken' },
]

function Photo({ src, name }) {
  const [status, setStatus] = useState('loading')

  return (
    <figure>
      <img
        src={src}
        alt={name}
        width={80}
        height={80}
        style={{ opacity: status === 'done' ? 1 : 0 }}
        onLoad={() => setStatus('done')}
        onError={() => setStatus('failed')}
      />
      {status === 'loading' && <figcaption>بتحمّل…</figcaption>}
      {status === 'failed' && <figcaption>الصورة مش موجودة</figcaption>}
    </figure>
  )
}

export default function App() {
  const [i, setI] = useState(0)

  return (
    <main>
      <Photo key={doctors[i].src} src={doctors[i].src} name={doctors[i].name} />
      {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
    </main>
  )
}
~~~

- الـ [[<img>]] موجودة من الأول وشفافة. لازم تبقى في الصفحة عشان المتصفح يطلبها.
- [[key]] باللينك: دكتور جديد يعني Photo جديدة، والـ state بتبدأ من «loading».
- **الغلطة الشائعة:** [[{done && <img />}]]. مستنيها توصل عشان ترسمها، وهي مش هتوصل غير لما تترسم.
- و [[display: none]] مع [[loading="lazy"]] نفس الفخ: مش باينة، فالمتصفح مبيطلبهاش. وممكن تشتغل عندك بالصدفة لو نفس اللينك اتحمّل قبل كده في الصفحة، وتقع عند أول زائر.` },
            { lvl: "تطبيق", t: R`**العدّاد اللي بينسى.** أربع صور أشعة، واللي فوق بيعدّ اللي وصل. ساعات بيقف على ١ أو ٢ والصور كلها قدامك، واللي وقعت مش محسوبة. (من قسم ١)`,
              done: R`«وصلت 3، ووقعت 1، من 4»، كل مرة تحمّل فيها الصفحة.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(done + 1)}
        />
      ))}
    </main>
  )
}`,
                checks: [
                  { say: R`3 وصلوا و 1 وقعت`, run: R`const nums = () => (text('[role=status]').match(/\d+/g) || []).map(Number), idle = async () => { await until(() => nums()[0] + nums()[1] >= 4, 3000).catch(() => {}); await wait(30) }; await idle(); return nums().join() === '3,1,4'` },
                  { say: R`صورتين وصلوا في نفس اللحظة: الاتنين اتحسبوا`, run: R`const nums = () => (text('[role=status]').match(/\d+/g) || []).map(Number), idle = async () => { await until(() => nums()[0] + nums()[1] >= 4, 3000).catch(() => {}); await wait(30) }; await idle(); const [d] = nums(), g = $$('img').filter(i => i.naturalWidth); g[0].dispatchEvent(new Event('load')); g[1].dispatchEvent(new Event('load')); await wait(40); const m = nums()[0]; if (m === d + 1) return false; $$('img').find(i => !i.naturalWidth).dispatchEvent(new Event('load')); g[0].dispatchEvent(new Event('load')); await wait(40); return nums()[0] !== m` },
                  { say: R`واتنين وقعوا مع بعض: الاتنين اتحسبوا`, run: R`const nums = () => (text('[role=status]').match(/\d+/g) || []).map(Number), idle = async () => { await until(() => nums()[0] + nums()[1] >= 4, 3000).catch(() => {}); await wait(30) }; await idle(); const [d, f] = nums(), i = $$('img'); i[0].dispatchEvent(new Event('error')); i[1].dispatchEvent(new Event('error')); await wait(40); return nums()[1] > f + 1 && nums()[0] <= d` }
                ],
                bad: [
                  { why: "[[done + 1]]: الاتنين قروا نفس القديم", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(done + 1)}
          onError={() => setFailed(n => n + 1)}
        />
      ))}
    </main>
  )
}` },
                  { why: "نفس الغلطة في اللي وقعوا", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(n => n + 1)}
          onError={() => setFailed(failed + 1)}
        />
      ))}
    </main>
  )
}` },
                  { why: "الواقعة اتحسبت وصلت", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(n => n + 1)}
          onError={() => setDone(n => n + 1)}
        />
      ))}
    </main>
  )
}` },
                  { why: "نسي [[onError]]", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(n => n + 1)}
        />
      ))}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main onLoad={() => setDone(n => n + 1)} onError={() => setFailed(n => n + 1)}>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
        />
      ))}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [{ done, failed }, setCount] = useState({ done: 0, failed: 0 })

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setCount(c => ({ ...c, done: c.done + 1 }))}
          onError={() => setCount(c => ({ ...c, failed: c.failed + 1 }))}
        />
      ))}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(new Set())
  const [failed, setFailed] = useState(new Set())

  return (
    <main>
      <p role="status">وصلت {done.size}، ووقعت {failed.size}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(ids => new Set(ids).add(i))}
          onError={() => setFailed(ids => new Set(ids).add(i))}
        />
      ))}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [status, setStatus] = useState({})
  const done = Object.values(status).filter(s => s === 'done').length
  const failed = Object.values(status).filter(s => s === 'failed').length

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setStatus(all => ({ ...all, [i]: 'done' }))}
          onError={() => setStatus(all => ({ ...all, [i]: 'failed' }))}
        />
      ))}
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const photos = [pic('teal'), pic('orange'), 'data:image/png,broken', pic('purple')]

export default function App() {
  const [done, setDone] = useState(0)
  const [failed, setFailed] = useState(0)

  return (
    <main>
      <p role="status">وصلت {done}، ووقعت {failed}، من {photos.length}</p>
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={'أشعة ' + (i + 1)}
          width={60}
          height={60}
          onLoad={() => setDone(n => n + 1)}
          onError={() => setFailed(n => n + 1)}
        />
      ))}
    </main>
  )
}
~~~

- أحداث الصور بتيجي ورا بعض من غير render بينهم، فـ [[done]] اللي في الـ closure قديمة. درس «setState» بنفس العلاج.
- **الغلطة الشائعة:** تجرّبها بصورة واحدة وتقول شغالة. الغلطة بتظهر لما الصور بتبقى في الـ cache، وبيوصلوا كلهم مع بعض.
- حل أقصر: [[onLoad]] و [[onError]] على [[<main>]]، لأنهم بيطلعوا في React.` },
            { lvl: "تحدي", t: R`**«جرّب تاني».** صورة كريم وقعت، وبعدها أي دكتور تختاره بيطلع حرف. صلّح ده، وزوّد جنب الحرف زرار «جرّب تاني» لما الصورة تقع. (من قسم ١)`,
              done: R`كريم: حرف وزرار. الزرار بيرجّع الـ [[<img>]] بنفس اللينك، ولو وقعت تاني الزرار بيرجع. سلمى: صورتها. منى ملهاش صورة: حرف **من غير** زرار، ومن غير تحذير.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failed, setFailed] = useState(false)

  if (failed) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailed(true)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}`,
                checks: [
                  { say: R`كريم: حرف وزرار «جرّب تاني»`, run: R`const nav = i => $$('nav button')[i], again = () => $$('main button').find(b => b.textContent.includes('تاني')), img = () => $('img'), letter = () => $('.letter')?.textContent ?? '', settle = async () => { await until(() => !img() || img().complete && img().naturalWidth, 3000).catch(() => {}); await wait(30) }; await settle(); return letter().startsWith('ك') && !!again() && !img()` },
                  { say: R`من كريم لسلمى: صورتها هي`, run: R`const nav = i => $$('nav button')[i], again = () => $$('main button').find(b => b.textContent.includes('تاني')), img = () => $('img'), letter = () => $('.letter')?.textContent ?? '', settle = async () => { await until(() => !img() || img().complete && img().naturalWidth, 3000).catch(() => {}); await wait(30) }; await settle(); nav(0).click(); await until(() => img(), 3000); await settle(); return img()?.alt === 'سلمى' && !again()` },
                  { say: R`«جرّب تاني» بيطلب نفس اللينك من جديد، ولو وقعت الزرار بيرجع`, run: R`const nav = i => $$('nav button')[i], again = () => $$('main button').find(b => b.textContent.includes('تاني')), img = () => $('img'), letter = () => $('.letter')?.textContent ?? '', settle = async () => { await until(() => !img() || img().complete && img().naturalWidth, 3000).catch(() => {}); await wait(30) }; await settle(); const ev = new Promise(r => document.addEventListener('error', e => e.target.nodeName === 'IMG' && r(e.target.getAttribute('src')), { capture: true, once: true })); again().click(); const src = await Promise.race([ev, wait(3000)]); await settle(); return src === 'data:image/png,broken' && letter() !== '' && !!again()` },
                  { say: R`منى ملهاش صورة: حرف بس، ومن غير تحذير`, run: R`const nav = i => $$('nav button')[i], again = () => $$('main button').find(b => b.textContent.includes('تاني')), img = () => $('img'), letter = () => $('.letter')?.textContent ?? '', settle = async () => { await until(() => !img() || img().complete && img().naturalWidth, 3000).catch(() => {}); await wait(30) }; await settle(); nav(2).click(); await until(() => letter().startsWith('م'), 3000); return !again() && !img() && !logs().some(l => l.includes('empty string'))` },
                  { say: R`صورة سليمة وقعت مرة: «جرّب تاني» بترجّعها`, run: R`const nav = i => $$('nav button')[i], again = () => $$('main button').find(b => b.textContent.includes('تاني')), img = () => $('img'), letter = () => $('.letter')?.textContent ?? '', settle = async () => { await until(() => !img() || img().complete && img().naturalWidth, 3000).catch(() => {}); await wait(30) }; await settle(); nav(0).click(); await until(() => img(), 3000); await settle(); img().dispatchEvent(new Event('error')); await until(() => again(), 3000); again().click(); await until(() => img(), 3000); await settle(); return img()?.alt === 'سلمى' && !again()` }
                ],
                bad: [
                  { why: "[[true]] من غير اللينك: سلمى بتطلع حرف", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrc, setFailed] = useState(false)

  if (!src) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  if (failedSrc) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailed(false)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailed(true)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}` },
                  { why: "الزرار عند منى كمان", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailedSrc(null)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailedSrc(src)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}` },
                  { why: "الزرار مبيعملش طلب جديد", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  if (failedSrc === src) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailedSrc(src)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailedSrc(src)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}` },
                  { why: "مسك أول واحدة وقعت بس", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  if (failedSrc === src) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailedSrc(null)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailedSrc(doctors[1].src)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}` },
                  { why: "[[src=\"\"]] لمنى بدل الحرف", code: R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (failedSrc === src) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailedSrc(null)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src ?? ''} alt={name} width={60} height={60} onError={() => setFailedSrc(src)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failed, setFailed] = useState(false)

  if (!src) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  if (failed) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailed(false)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailed(true)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar key={doctors[i].name} name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrcs, setFailedSrcs] = useState([])

  if (!src) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  if (failedSrcs.includes(src)) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailedSrcs(failedSrcs.filter(s => s !== src))}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailedSrcs([...failedSrcs, src])} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'

const pic = color => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="' + color + '"/></svg>'
)

const doctors = [
  { name: 'سلمى', src: pic('teal') },
  { name: 'كريم', src: 'data:image/png,broken' },
  { name: 'منى', src: null },
]

function Avatar({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src) return <b className="letter" role="img" aria-label={name}>{name[0]}</b>
  if (failedSrc === src) {
    return (
      <span>
        <b className="letter" role="img" aria-label={name}>{name[0]}</b> <button onClick={() => setFailedSrc(null)}>جرّب تاني</button>
      </span>
    )
  }
  return <img src={src} alt={name} width={60} height={60} onError={() => setFailedSrc(src)} />
}

export default function App() {
  const [i, setI] = useState(1)

  return (
    <main>
      <Avatar name={doctors[i].name} src={doctors[i].src} />
      <nav>
        {doctors.map((d, n) => <button key={d.name} onClick={() => setI(n)}>{d.name}</button>)}
      </nav>
    </main>
  )
}
~~~

- الـ [[<img>]] اتشالت لما وقعت. لما بترجع بتبقى عنصر جديد، والمتصفح بيطلب من الأول. من غير حيلة في اللينك.
- تلات حالات: ملوش صورة، ووقعت، وتمام. لكل واحدة [[return]] لوحدها.
- **الغلطة الشائعة:** [[true]] في الـ state. الـ component بيتعاد استخدامه للدكتور الجديد، فالوقعة القديمة بتلزق فيه.
- متعملهاش تجرّب لوحدها كل ثانية: لو السيرفر واقع، كل اللي فاتحين الصفحة هيضربوه مع بعض.` }
          ],
          sol: R`مع [["eager"]] نفس الحرف: الفرق في **إمتى** بيطلب، مش في النتيجة. ومن غير [[onError]] بيظهر المربع المكسور ومكتوب جنبه «سلمى»، الـ [[alt]]. محدش بلّغ الـ state، فالـ component فاكر إن كله تمام.`,
          ref: [
            { t: "react.dev: <img>", url: "https://react.dev/reference/react-dom/components/img" },
            { t: "MDN: <img>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img" },
            { t: "web.dev: Browser-level image lazy loading", url: "https://web.dev/articles/browser-level-image-lazy-loading" },
            { t: "web.dev: Optimize resource loading with Fetch Priority", url: "https://web.dev/articles/fetch-priority" }
          ]
        },
        {
          cmd: "React مع كود مش React",
          title: "ركّب React في صفحة موجودة، وركّب مكتبة أو custom element جوه React",
          learn: R`تعرف ليه مكتبة قديمة بتوقّع صفحة React وتغلّفها صح، وتدخّل React في صفحة HTML شغالة، وتبعت بيانات لـ custom element وتسمع أحداثه.`,
          out: R`شريط أيام من مكتبة مش React بيتكلم مع الـ state، و «احجز» بـ React جوه صفحة قديمة.`,
          pre: [{ to: "react/createRoot", why: R`حتتين React في صفحة HTML` }, { to: "react/createPortal", why: R`ترسم في عنصر تاني` }, { to: "react/useEffect", why: R`تشغيل المكتبة وتنضيفها` }, { to: "js/customElements.define", why: R`إزاي بيتعمل tag جديد` }],
          desc: R`مش كل اللي على الصفحة بتاعك: مكتبة خرايط، وصفحة من ١٠ سنين، و tag جاهز من فريق تاني. القاعدة واحدة: **كل عنصر ليه صاحب واحد**، يا React يا الكود التاني.`,
          example: R`import { useEffect, useRef } from 'react'

// دي المكتبة: بتكتب جوه العنصر اللي تديهولها
function startClock(node) {
  const tick = () => (node.textContent = new Date().toLocaleTimeString('ar-EG'))
  tick()
  const timer = setInterval(tick, 1000)
  return () => clearInterval(timer)
}

export default function Clock() {
  const boxRef = useRef(null)

  useEffect(() => startClock(boxRef.current), [])

  return <p ref={boxRef} />
}`,
          try: R`زوّد state في [[Clock]] بزرار بيعدّ، ودوس عليه كام مرة: الساعة هتفضل؟ وبعدها حط جوه الـ [[<p>]] رقم العدّاد [[{n}]]، ودوس تاني. توقّع: مين هيكسب؟`,
          flag: "script",
          deep: {
            why: R`محدش بيرمي موقع شغال عشان يجرّب React. بتدخل بحتة، وبتكبر. وفيه مكتبات (خرايط، ومحررات) عمرها ما هتتكتب بـ React.`,
            how: R`React فاكرة الـ DOM اللي عملته. لما تيجي تغيّر، بتنادي [[removeChild]] و [[insertBefore]] على العناصر اللي **فاكراها**، من غير ما تبص هي فين دلوقتي. فلو حد نقلهم لأب تاني، بيرمي. ولو رتّبهم في نفس المكان، بتفضل الشاشة غير الـ state ومحدش بيشتكي. ولو العنصر فاضي عندها، عمرها ما بتبص جواه. عشان كده العنصر الفاضي هو مكان المكتبة الآمن.`,
            when: R`قبل ما تغلّف مكتبة، دوّر على نسختها لـ React. الغلاف للي ملوش نسخة، أو لحاجة عملها فريقك.`,
            mistakes: R`المكتبة نقلت عنصر React رسمه (المشكلة). نسيت الـ cleanup (قسم ١). portal في عنصر فيه كلام (قسم ٣). object لـ custom element معندوش الـ property (قسم ٤).`
          },
          teach: R`## المشكلة: مكتبة «بتحط صندوق حوالين كل صف»

دوس «اللي بعده»:

~~~react 220 دوس «اللي بعده» App.jsx
import { useEffect, useRef, useState } from 'react'

// المكتبة: بتحط كل صف في صندوق
function addBoxes(list) {
  for (const row of [...list.children]) {
    const box = document.createElement('div')
    box.style.border = '1px solid teal'
    row.before(box)
    box.append(row)
  }
}

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى'])
  const listRef = useRef(null)

  useEffect(() => addBoxes(listRef.current), [])

  return (
    <main>
      <button onClick={() => setNames(names.slice(1))}>اللي بعده</button>
      <div ref={listRef}>{names.map(name => <p key={name}>{name}</p>)}</div>
    </main>
  )
}
~~~

~~~text الـ Console، والصفحة فضيت
NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.
~~~

React راحت تشيل «سلمى» من الـ [[<div>]] بتاعها، لقيتها جوه صندوق. والـ error ده ملوش سطر غلط في كودك. دوّر على **مين غيرك لمس الـ DOM**: مكتبة، أو إضافة في المتصفح، أو ترجمة الصفحة (بتلف الكلام في عناصر جديدة).

جرّبنا كل نوع لوحده:

| المكتبة عملت إيه جوه اللي React رسمه | النتيجة |
|---|---|
| زوّدت عنصر في الآخر | مبيقعش، بس صفوف React الجديدة بتيجي **بعده** |
| غيّرت كلام صف بـ [[innerHTML]] | ساكت، وحسب شكل الصف. [[{name}]] لوحدها: أول تغيير من React بيمسح شغل المكتبة. و [[{name}: {n}]]: الصف مبيتحدّثش تاني |
| رتّبت الصفوف جوه نفس الأب | ساكت: الترتيب على الشاشة غير اللي في الـ state |
| شالت صف، أو نقلته لأب تاني، أو لفّته | أول ما React تشيله أو تنقله: [[NotFoundError]]، والصفحة بتفضى |

التلاتة الساكتين أصعب: مفيش error يقولك دوّر فين.

---

## ١. عنصر فاضي للمكتبة، و effect

سلّمها عنصر React مبترسمش جواه حاجة. زي [[floor-map]] في مشاريع الـ effects، وهنا الناحيتين بيتكلموا:

~~~react 300 دوس على يوم، و «آخر يوم»، و «شيل الشريط» App.jsx
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createDayStrip } from './day-strip'

const days = ['السبت', 'الحد', 'الاتنين']
const free = { السبت: 3, الحد: 0, الاتنين: 7 }

function DayStrip({ day, onPick, children }) {
  const boxRef = useRef(null)
  const [strip, setStrip] = useState(null)
  const handlePick = useEffectEvent(onPick)

  useEffect(() => {
    const created = createDayStrip(boxRef.current, { days, onPick: picked => handlePick(picked) })
    setStrip(created)
    return () => created.destroy()
  }, [])

  useEffect(() => strip?.setDay(day), [strip, day])

  return (
    <div ref={boxRef}>
      {strip && createPortal(children, strip.footer)}
    </div>
  )
}

export default function App() {
  const [day, setDay] = useState('السبت')
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <DayStrip day={day} onPick={setDay}><b>{day}:</b> {free[day]} فاضي</DayStrip>}
      <button onClick={() => setDay('الاتنين')}>آخر يوم</button>{' '}
      <button onClick={() => setShow(!show)}>{show ? 'شيل الشريط' : 'رجّعه'}</button>
    </main>
  )
}
//// day-strip.js helper
export function createDayStrip(node, { days, onPick }) {
  const bar = document.createElement('div')
  const footer = document.createElement('p')
  for (const day of days) {
    const button = document.createElement('button')
    button.textContent = day
    button.onclick = () => onPick(day)
    bar.append(button)
  }
  node.append(bar, footer)
  return {
    footer,
    setDay(day) {
      for (const button of bar.children) button.style.fontWeight = button.textContent === day ? 'bold' : 'normal'
    },
    destroy() {
      node.replaceChildren()
    },
  }
}
~~~

- **تشغيل وتنضيف:** effect بـ [[[]]]، والـ cleanup بتنادي [[destroy]]. من غيرها StrictMode بيوريك شريطين.
- **من React للمكتبة:** effect تاني، بيبعت [[day]] كل ما تتغيّر.
- **من المكتبة لـ React:** [[onPick]]، ملفوفة بـ [[useEffectEvent]] عشان الشريط ميتبنيش من جديد مع كل render.

---

## ٢. React جوه عنصر عملته المكتبة

السطر اللي تحت الشريط ([[footer]]) المكتبة هي اللي عملته، بس الكلام اللي جواه بيرسمه React بـ [[createPortal]]. العنصر مش موجود غير بعد ما المكتبة تشتغل، فبيتحفظ في **state** مش ref: لما يوصل، محتاجين render جديد يرسم فيه.

كده بالظبط بتحط component جوه popup بتاع خريطة.

---

## ٣. React جوه صفحة مش React

### جزء من صفحة

درس «createRoot» عمل حتتين بـ root لكل واحدة. بس كل root عالم لوحده: مفيش state مشتركة. لو الحتتين بيتكلموا، root **واحد** و portal للتانية:

~~~react 230 دوس «احجز»، وبص على الرقم فوق main.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'

document.getElementById('root').innerHTML = $__bt
  <h2>عيادة النور</h2>
  <p>فاضل النهارده: <b id="left"></b></p>
  <div id="booking">بنحمّل…</div>
  <p>العنوان: شارع 9.</p>$__bt

function Booking() {
  const [left, setLeft] = useState(5)

  return (
    <>
      <button disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      {createPortal(<>{left} مواعيد</>, document.getElementById('left'))}
    </>
  )
}

createRoot(document.getElementById('booking')).render(<Booking />)
~~~

- [[createRoot]] **بيمسح** اللي في العنصر: «بنحمّل…» راحت لوحدها.
- [[createPortal]] **بيزوّد** عليه. حط «…» جوه [[<b id="left">]] وشوف: «…5 مواعيد». فخلّي عنصر الـ portal فاضي من الأول.

**ومشروع قديم، أبدأ منين؟**

- جرّب [[<div />]] في ملف JavaScript عندك. اشتغلت؟ أدواتك بتفهم JSX، و [[npm install react react-dom]] كفاية. [[SyntaxError]]؟ زوّد Vite. و Rails و Django و Laravel ليهم تركيبة جاهزة معاه (من الوثائق).
- الصفحة القديمة بتاخد الناتج بـ [[<script>]]. اسم الملف بيتغيّر مع كل build، فيا تثبّته (مشروع «فكرة» في الآخر)، يا Vite يكتب الأسماء في [[manifest.json]] والسيرفر يقراها ([[build.manifest]]).

### قسم كامل من الموقع

الموقع القديم زي ما هو، وكل اللي تحت [[/booking/]] تطبيق React لوحده. قول لـ Vite العنوان:

~~~js vite.config.js
export default defineConfig({ base: '/booking/', plugins: [react()] })
~~~

في [[dist/index.html]] الملفات بقت [[/booking/assets/…]] بدل [[/assets/…]]. وفي السيرفر وجّه أي طلب تحت [[/booking/]] للمجلد ده. مثلًا في nginx، والمجلد في [[/var/www/booking]]:

~~~nginx
location /booking/ {
  root /var/www;
  try_files $uri /booking/index.html;
}
~~~

الملف موجود؟ يتبعت. مش موجود ([[/booking/today]])؟ React هي اللي بترد. نسيت [[base]]؟ صفحة بيضا، وملفات الـ JS بـ 404. والقسم بـ Next.js؟ نفس الفكرة، واسمها [[basePath]].

---

## ٤. Custom elements

أي tag فيه شَرطة ([[-]]) بيتعامل كـ custom element:

~~~react 260 دوس على ساعة App.jsx
import { useState } from 'react'
import './hours-picker'

export default function App() {
  const [hours, setHours] = useState(['4:00', '4:30', '5:00'])

  return (
    <main>
      <hours-picker
        hours={hours}
        onhour-pick={e => setHours(hours.filter(h => h !== e.detail))}
      />
      <p>فاضل {hours.length}</p>
    </main>
  )
}
//// hours-picker.js helper
class HoursPicker extends HTMLElement {
  #hours = []

  get hours() {
    return this.#hours
  }

  set hours(list) {
    console.log('وصل', typeof list, 'والـ attribute:', this.getAttribute('hours'))
    this.#hours = list
    this.replaceChildren(...list.map(hour => {
      const button = document.createElement('button')
      button.textContent = hour
      button.onclick = () => this.dispatchEvent(new CustomEvent('hour-pick', { detail: hour }))
      return button
    }))
  }
}

if (!customElements.get('hours-picker')) customElements.define('hours-picker', HoursPicker)
~~~

الـ [[if]] عشان Vite: كل حفظ ممكن يشغّل الملف تاني، و [[define]] مرتين لنفس الاسم بترمي error. ولو غيّرت الـ class نفسها، اعمل Refresh.

### الـ props: attribute ولا property؟

React بتسأل: العنصر عنده property بالاسم ده؟ آه، بتحط فيها القيمة **زي ما هي**. لأ، بتكتبها attribute، والـ attribute نص بس:

| الـ class فيها [[hours]] | [[hours={['4:00', '5:00']}]] وصلت |
|---|---|
| آه | array حقيقية |
| لأ | [["4:00,5:00"]]. ولو object: [["[object Object]"]] |

نفس الأذى لو ملف [[customElements.define]] اتحمّل **بعد** أول render: React سألت والعنصر لسه غريب، فكتبت نص. الـ [[import]] بتاعه يبقى في الأول.

### الأحداث: [[on]] وبعدها الاسم بالحرف

الحدث اسمه [[hour-pick]]، فالـ prop [[onhour-pick]]. و [[onHourPick]] مش هتسمع حاجة، ومن غير تحذير. والداتا في [[e.detail]].

---

## الخلاصة

| عندك | تعمل |
|---|---|
| مكتبة بتغيّر الـ DOM | عنصر فاضي، و effect بتشغّل، و cleanup بتشيل |
| عنصر من المكتبة، والمحتوى React | العنصر في state، و [[createPortal]] |
| حتت React في صفحة قديمة | root واحد، و portal للباقي |
| قسم كامل | [[base]]، والسيرفر بيوجّه |
| custom element | props زي ما هي، و [[on]] + اسم الحدث بالحرف |

---

## للرجوع: Custom elements بالتفصيل

### اللي بيوصل للعنصر

من تشغيل React 19.3.1:

| كتبت | وصل |
|---|---|
| property موجودة | القيمة نفسها، **قبل** ما العنصر يدخل الصفحة، وبتتبعت تاني لو اتغيّرت |
| [[open={true}]] و [[closed={false}]] | [[open=""]]، والتانية مش موجودة خالص |
| [[label={5}]] | [["5"]] |
| [[className="big"]] | [[class="big"]] |
| function من غير property | ولا حاجة |

### [[slot]]

عنصر عنده shadow DOM فيه أماكن بأسماء. الابن بيقول مكانه بـ [[slot]]، و React بتعدّيها زي ما هي. (جوه React نفسها مش محتاجها: ابعت JSX في prop، زي [[<Layout left={<Sidebar />} />]].)

~~~jsx
<info-card>
  <h3 slot="title">د. سلمى</h3>
  <p>من غير slot: بيروح للمكان اللي ملوش اسم</p>
</info-card>
~~~

### [[is]]

عنصر عادي متوسّع: [[<button is="fancy-button">]]، مع [[customElements.define('fancy-button', FancyButton, { extends: 'button' })]]. شغالة في Chrome، بس React بتعامله زي أي [[<button>]]: الـ object بيوصل [["[object Object]"]]، و [[onhour-pick]] مبتسمعش (شغّلناها على 19.3.1، والوثائق بتقول غير كده). و Safari رافضها (من MDN). فمتبنيش عليها.

### في TypeScript

TypeScript مش عارفة الـ tag. عرّفه مرة:

~~~ts src/elements.d.ts
import type { DetailedHTMLProps, HTMLAttributes } from 'react'

type HoursPickerProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  hours: string[]
  'onhour-pick'?: (e: CustomEvent<string>) => void
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'hours-picker': HoursPickerProps
    }
  }
}
~~~

### React Native جوه تطبيق موبايل موجود

نفس الفكرة على Android و iOS: شاشة واحدة بـ React Native جوه تطبيق قديم. الخطوات في [[reactnative.dev]]، صفحة Integration with Existing Apps (من الوثائق، متجرّبتش عندنا).`,
          lines: [
            R`مكان المكتبة، وتشغيلها بعد الرسم.`,
            R`مكتبة صغيرة، ومتعرفش React.`,
            R`بتكتب الوقت جوه العنصر على طول.`,
            R`أول كتابة، من غير ما تستنى ثانية.`,
            R`وبعدها بتكتب الوقت الجديد كل ثانية.`,
            R`بترجّع function بتوقّف الساعة.`,
            R`قفلة المكتبة.`,
            R`من هنا كود React بتاعك.`,
            R`العنصر اللي هنسلّمه للمكتبة.`,
            R`شغّلها مرة. واللي رجعت هي الـ cleanup.`,
            R`فاضي من ناحية React، فمش هتلمسه تاني.`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** العنصر ده عنده property واحدة اسمها [[info]]. اكتب الخمس سطور بالترتيب، وبعدها شغّله في [[react-lab]] ودوس على «سلمى». (من قسم ٤)

~~~jsx src/App.jsx
class PatientTag extends HTMLElement {
  info = 'فاضي'

  connectedCallback() {
    console.log('info', JSON.stringify(this.info))
    console.log('count', JSON.stringify(this.getAttribute('count')))
    console.log('tags', JSON.stringify(this.getAttribute('tags')))
    this.textContent = 'سلمى'
    this.onclick = () => this.dispatchEvent(new CustomEvent('tag-click', { detail: 7 }))
  }
}
if (!customElements.get('patient-tag')) customElements.define('patient-tag', PatientTag)

export default function App() {
  return (
    <patient-tag
      info={{ id: 7 }}
      count={3}
      tags={['سكر', 'ضغط']}
      ontag-click={e => console.log('حدث', e.detail)}
      onTagClick={() => console.log('حدث تاني')}
    />
  )
}
~~~`,
              done: R`كتبت السطور قبل ما تشغّل، وعرفت مين وصل object، ومين وصل نص، ومين مجاش خالص.`,
              sol: R`~~~text الـ Console (من غير StrictMode)
info {"id":7}
count "3"
tags "سكر,ضغط"
حدث 7
~~~

أربعة، مش خمسة:

- [[info]] موجودة في الـ class، فوصلت object، وقبل [[connectedCallback]].
- [[count]] و [[tags]] مش موجودين، فبقوا attributes: نص.
- [[onTagClick]] بتسمع حدث اسمه [[TagClick]]، ومحدش بيبعته. **الغلطة الشائعة:** تكتبها كده عشان متعوّد، ومفيش تحذير يقولك.
- في StrictMode التلات سطور الأولى مرة واحدة برضه: العنصر دخل الصفحة مرة.` },
            { lvl: "تطبيق", t: R`**نجوم زيادة.** مكتبة النجوم متغلّفة غلط: كل دوسة بتزوّد شريط، و «امسح» مبتطفّيش النجوم. صلّح [[Stars]] من غير ما تلمس [[stars.js]]. (من قسم ١)`,
              done: R`شريط واحد مهما دوست، والـ Console فيه «اتعمل» مرة. «امسح» بتطفّي الخمسة. دوسة تانية على نفس النجمة بتمسح. و «اخفي» بتطبع «اتشال».`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useEffect, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)

  useEffect(() => {
    createStars(boxRef.current, { onRate })
  })

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}`,
                checks: [
                  { say: R`3 منوّرين من الأول، وشريط واحد بعد كام دوسة`, run: R`const bars = () => $$('.bar').length, shown = () => $$('.bar button').map(b => b.textContent).join(''), star = async n => { $$('.bar')[0].children[n - 1].click(); await wait(40) }, count = w => logs().filter(l => l.includes(w)).length; await wait(20); const a = shown(); await star(5); await star(2); return a === '★★★☆☆' && bars() === 1 && shown() === '★★☆☆☆' && text('p').includes('2')` },
                  { say: R`«امسح» في React بتوصل للمكتبة`, run: R`const bars = () => $$('.bar').length, shown = () => $$('.bar button').map(b => b.textContent).join(''), star = async n => { $$('.bar')[0].children[n - 1].click(); await wait(40) }, count = w => logs().filter(l => l.includes(w)).length; await wait(20); await click('#clear'); await wait(30); return shown() === '☆☆☆☆☆' && bars() === 1` },
                  { say: R`الشريط متبناش من جديد مع كل دوسة`, run: R`const bars = () => $$('.bar').length, shown = () => $$('.bar button').map(b => b.textContent).join(''), star = async n => { $$('.bar')[0].children[n - 1].click(); await wait(40) }, count = w => logs().filter(l => l.includes(w)).length; await wait(20); const before = count('اتعمل'); await star(4); await star(1); await click('#clear'); return count('اتعمل') === before && bars() === 1 && text('p').includes('0')` },
                  { say: R`دوسة تانية على نفس النجمة بتمسح، كل مرة`, run: R`const bars = () => $$('.bar').length, shown = () => $$('.bar button').map(b => b.textContent).join(''), star = async n => { $$('.bar')[0].children[n - 1].click(); await wait(40) }, count = w => logs().filter(l => l.includes(w)).length; await wait(20); await star(4); await star(4); const a = text('p').includes('0'); await star(4); const b = text('p').includes('4'); await star(4); return a && b && text('p').includes('0')` },
                  { say: R`«اخفي» بتنضّف، و «اظهر» بترجّع نفس التقييم`, run: R`const bars = () => $$('.bar').length, shown = () => $$('.bar button').map(b => b.textContent).join(''), star = async n => { $$('.bar')[0].children[n - 1].click(); await wait(40) }, count = w => logs().filter(l => l.includes(w)).length; await wait(20); await star(2); await click('#toggle'); await wait(30); const gone = bars() === 0 && count('اتشال') >= 1; await click('#toggle'); await wait(30); return gone && bars() === 1 && shown() === '★★☆☆☆'` }
                ],
                bad: [
                  { why: "من غير cleanup: الشريط راح من الصفحة بس المكتبة محدش قالها", code: R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: n => handleRate(n) })
    starsRef.current = stars
  }, [])

  useEffect(() => starsRef.current.set(value), [value])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}` },
                  { why: "[[onRate]] من أول render: التانية على نفس النجمة مبتمسحش", code: R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: onRate })
    starsRef.current = stars
    return () => stars.destroy()
  }, [])

  useEffect(() => starsRef.current.set(value), [value])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}` },
                  { why: "[[onRate]] في الـ dependencies: شريط جديد مع كل render", code: R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: onRate })
    starsRef.current = stars
    return () => stars.destroy()
  }, [onRate])

  useEffect(() => starsRef.current.set(value), [value])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}` },
                  { why: "نسي يبعت القيمة للمكتبة", code: R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: n => handleRate(n) })
    starsRef.current = stars
    return () => stars.destroy()
  }, [])


  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}` },
                  { why: "بعتها مرة واحدة في الأول", code: R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: n => handleRate(n) })
    starsRef.current = stars
    return () => stars.destroy()
  }, [])

  useEffect(() => starsRef.current.set(value), [])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}` }
                ],
                also: [R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const [stars, setStars] = useState(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const made = createStars(boxRef.current, { onRate: n => handleRate(n) })
    setStars(made)
    return () => made.destroy()
  }, [])

  useEffect(() => stars?.set(value), [stars, value])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}`,
                  R`import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const latestRef = useRef(onRate)

  useEffect(() => {
    latestRef.current = onRate
  })

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: n => latestRef.current(n) })
    starsRef.current = stars
    return () => stars.destroy()
  }, [])

  useEffect(() => starsRef.current.set(value), [value])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { createStars } from './stars'

function Stars({ value, onRate }) {
  const boxRef = useRef(null)
  const starsRef = useRef(null)
  const handleRate = useEffectEvent(onRate)

  useEffect(() => {
    const stars = createStars(boxRef.current, { onRate: n => handleRate(n) })
    starsRef.current = stars
    return () => stars.destroy()
  }, [])

  useEffect(() => starsRef.current.set(value), [value])

  return <div ref={boxRef} />
}

export default function App() {
  const [rate, setRate] = useState(3)
  const [show, setShow] = useState(true)

  return (
    <main>
      {show && <Stars value={rate} onRate={n => setRate(n === rate ? 0 : n)} />}
      <p>التقييم: {rate}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
      <button id="toggle" onClick={() => setShow(!show)}>اخفي / اظهر</button>
    </main>
  )
}
//// stars.js helper
export function createStars(node, { onRate }) {
  console.log('اتعمل')
  const bar = document.createElement('div')
  bar.className = 'bar'
  for (let n = 1; n <= 5; n++) {
    const star = document.createElement('button')
    star.textContent = '☆'
    star.onclick = () => onRate(n)
    bar.append(star)
  }
  node.append(bar)
  return {
    set(value) {
      ;[...bar.children].forEach((star, i) => (star.textContent = i < value ? '★' : '☆'))
    },
    destroy() {
      console.log('اتشال')
      bar.remove()
    },
  }
}
~~~

- effect للحياة (اتعمل، اتشال)، و effect للقيمة. كل واحدة بـ dependencies بتاعتها.
- [[useEffectEvent]]: المكتبة ماسكة function واحدة من الأول للآخر، وجواها بتنادي آخر [[onRate]].
- ترتيب الاتنين مهم: اللي بتبني فوق، عشان [[starsRef]] تبقى مليانة.
- **الغلطة الشائعة:** تحط [[onRate]] في الـ dependencies عشان ESLint تسكت. الأب بيعمل function جديدة كل render، فالشريط بيتهد ويتبني مع كل دوسة.` },
            { lvl: "تطبيق", t: R`**الرقم في الصفحة القديمة.** «فاضل» مكتوب في الـ HTML القديم، والكود بيحدّثه بـ [[innerHTML]] من الـ handler، فبيطلع متأخر واحد، و «الغي حجز» مبتغيّروش. خلّي React يرسمه. (من قسم ٣)`,
              done: R`أول ما الصفحة تفتح: «5 مواعيد»، من غير «بنحسب…». كل دوسة بتغيّره في لحظتها، والإلغاء كمان. وعند الصفر: «مفيش مواعيد».`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'
import { leftNode } from './old-page'

export default function App() {
  const [left, setLeft] = useState(5)

  function handleBook() {
    setLeft(left - 1)
    leftNode.innerHTML = left + ' مواعيد'
  }

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={handleBook}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')`,
                checks: [
                  { say: R`من الأول «5 مواعيد»، و «بنحسب…» راحت`, run: R`const left = () => document.getElementById('left').textContent.trim(); await wait(20); return left() === '5 مواعيد'` },
                  { say: R`حجز بينقّص على طول، وإلغاء بيرجّع`, run: R`const left = () => document.getElementById('left').textContent.trim(); await wait(20); await click('#book'); await click('#book'); const a = left(); await click('#cancel'); return a === '3 مواعيد' && left() === '4 مواعيد'` },
                  { say: R`عند الصفر: «مفيش مواعيد»، والزرار مقفول`, run: R`const left = () => document.getElementById('left').textContent.trim(); await wait(20); for (let i = 0; i < 5; i++) await click('#book'); return left() === 'مفيش مواعيد' && $('#book').disabled` },
                  { say: R`باقي الصفحة القديمة زي ما هو`, run: R`const left = () => document.getElementById('left').textContent.trim(); await wait(20); await click('#book'); const p = document.getElementById('old-page'); return p.querySelector('h3').textContent === 'عيادة النور' && p.textContent.includes('فاضل:') && left() === '4 مواعيد'` }
                ],
                bad: [
                  { why: "نسي يفضّي المكان: «بنحسب…5 مواعيد»", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leftNode } from './old-page'

export default function App() {
  const [left, setLeft] = useState(5)

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
      {createPortal(left === 0 ? 'مفيش مواعيد' : left + ' مواعيد', leftNode)}
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')` },
                  { why: "الـ portal في الصفحة القديمة كلها، مش في مكان الرقم", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leftNode } from './old-page'

leftNode.replaceChildren()

export default function App() {
  const [left, setLeft] = useState(5)

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
      {createPortal(left === 0 ? 'مفيش مواعيد' : left + ' مواعيد', leftNode.parentNode)}
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')` },
                  { why: "نسي حالة الصفر", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leftNode } from './old-page'

leftNode.replaceChildren()

export default function App() {
  const [left, setLeft] = useState(5)

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
      {createPortal(left + ' مواعيد', leftNode)}
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')` },
                  { why: "الرقم جوه [[<main>]] كمان، والقديم لسه مكانه", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leftNode } from './old-page'

leftNode.replaceChildren()

export default function App() {
  const [left, setLeft] = useState(5)

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
      <b>{left} مواعيد</b>
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { leftNode } from './old-page'

export default function App() {
  const [left, setLeft] = useState(5)

  useEffect(() => {
    leftNode.textContent = left === 0 ? 'مفيش مواعيد' : left + ' مواعيد'
  }, [left])

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')`,
                  R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leftNode } from './old-page'

leftNode.textContent = ''

export default function App() {
  const [left, setLeft] = useState(5)

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
      {createPortal(<span>{left === 0 ? 'مفيش مواعيد' : $__bt$__{left} مواعيد$__bt}</span>, leftNode)}
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leftNode } from './old-page'

leftNode.replaceChildren()

export default function App() {
  const [left, setLeft] = useState(5)

  return (
    <main>
      <button id="book" disabled={left === 0} onClick={() => setLeft(left - 1)}>احجز</button>
      <button id="cancel" disabled={left === 5} onClick={() => setLeft(left + 1)}>الغي حجز</button>
      {createPortal(left === 0 ? 'مفيش مواعيد' : left + ' مواعيد', leftNode)}
    </main>
  )
}
//// old-page.js helper
// الصفحة القديمة: السيرفر بعتها كده
let page = document.getElementById('old-page')
if (!page) {
  page = document.createElement('header')
  page.id = 'old-page'
  document.body.prepend(page)
}
page.innerHTML = '<h3>عيادة النور</h3><p>فاضل: <b id="left">بنحسب…</b></p>'

export const leftNode = document.getElementById('left')
~~~

- الرقم بقى جزء من الـ render: أي [[setLeft]] من أي مكان بتوصله.
- [[createPortal]] بيزوّد على اللي موجود، فالمكان بيتفضّى مرة، برّه الـ component.
- effect بيكتب [[textContent]] حل سليم برضه، والعنصر ساعتها بتاعك انت مش بتاع React. الـ portal بيكسب أول ما المحتوى يبقى فيه زرار أو component.
- **الغلطة الشائعة:** تكتب [[left]] بعد [[setLeft]] في نفس الـ handler. دي لسه القيمة القديمة.` },
            { lvl: "تطبيق", t: R`**العنصر مش سامع.** فريق تاني سلّمك [[<rate-input>]]: عنده [[labels]] (array) و [[value]] (رقم)، وبيبعت حدث [[rate-change]]. وصّله صح من غير ما تلمس ملفه. (من قسم ٤)`,
              done: R`تلات اختيارات ظاهرين. دوست «كويس»: اتنوّرت، وتحت «اخترت: كويس». و «امسح» بترجّع الكل فاضي.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={JSON.stringify(labels)} value={String(rate)} onRateChange={e => setRate(e.detail)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)`,
                checks: [
                  { say: R`تلات اختيارات فاضيين من الأول`, run: R`const opt = () => $$('rate-input button').map(b => b.textContent), pick = async i => { $$('rate-input button')[i]?.click(); await wait(40) }, line = () => text('main p'); await wait(20); return opt().join('|') === '○ وحش|○ كويس|○ ممتاز' && line() === 'لسه مقيّمتش'` },
                  { say: R`اختيار بيوصل لـ React وبيرجع للعنصر`, run: R`const opt = () => $$('rate-input button').map(b => b.textContent), pick = async i => { $$('rate-input button')[i]?.click(); await wait(40) }, line = () => text('main p'); await wait(20); await pick(1); return opt()[1] === '● كويس' && opt().filter(t => t.startsWith('●')).length === 1 && line() === 'اخترت: كويس'` },
                  { say: R`تغيير الرأي، وبعده «امسح»`, run: R`const opt = () => $$('rate-input button').map(b => b.textContent), pick = async i => { $$('rate-input button')[i]?.click(); await wait(40) }, line = () => text('main p'); await wait(20); await pick(1); await pick(2); const a = line() === 'اخترت: ممتاز' && opt()[1] === '○ كويس'; await click('#clear'); await wait(30); return a && opt().every(t => t.startsWith('○')) && opt().length === 3 && line() === 'لسه مقيّمتش'` },
                  { say: R`وصلوا array ورقم، مش نص`, run: R`const opt = () => $$('rate-input button').map(b => b.textContent), pick = async i => { $$('rate-input button')[i]?.click(); await wait(40) }, line = () => text('main p'); await wait(20); await pick(0); const el = $('rate-input'); return Array.isArray(el.labels) && el.value === 1 && el.getAttribute('labels') === null` }
                ],
                bad: [
                  { why: "اسم الحدث بشكل React", code: R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={labels} value={rate} onRateChange={e => setRate(e.detail)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)` },
                  { why: "الـ array اتبعتت نص", code: R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={labels.join(',')} value={rate} onrate-change={e => setRate(e.detail)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)` },
                  { why: "الرقم اتبعت نص: مفيش اختيار بيتنوّر", code: R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={labels} value={String(rate)} onrate-change={e => setRate(e.detail)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)` },
                  { why: "بيقرا [[e.target.value]]: ده القديم، مش اللي اتداس", code: R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={labels} value={rate} onrate-change={e => setRate(e.target.value)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)` },
                  { why: "بيسمع ومبيرجّعش القيمة للعنصر", code: R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={labels} onrate-change={e => setRate(e.detail)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  const elRef = useRef(null)

  useEffect(() => {
    const el = elRef.current
    const listen = e => setRate(e.detail)
    el.addEventListener('rate-change', listen)
    return () => el.removeEventListener('rate-change', listen)
  }, [])

  return (
    <main>
      <rate-input labels={labels} value={rate} ref={elRef} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)`,
                  R`import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  function handleRate({ detail }) {
    setRate(detail)
  }

  return (
    <main>
      <rate-input labels={labels} value={rate} onrate-change={handleRate} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useState } from 'react'
import './rate-input'

const labels = ['وحش', 'كويس', 'ممتاز']

export default function App() {
  const [rate, setRate] = useState(0)

  return (
    <main>
      <rate-input labels={labels} value={rate} onrate-change={e => setRate(e.detail)} />
      <p>{rate === 0 ? 'لسه مقيّمتش' : 'اخترت: ' + labels[rate - 1]}</p>
      <button id="clear" onClick={() => setRate(0)}>امسح</button>
    </main>
  )
}
//// rate-input.js helper
class RateInput extends HTMLElement {
  #value = 0
  #labels = []

  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
    this.draw()
  }

  get labels() {
    return this.#labels
  }
  set labels(labels) {
    this.#labels = labels
    this.draw()
  }

  draw() {
    if (!Array.isArray(this.#labels)) {
      this.textContent = 'labels لازم array، وصل ' + typeof this.#labels
      return
    }
    this.replaceChildren(...this.#labels.map((label, i) => {
      const button = document.createElement('button')
      button.textContent = (this.#value === i + 1 ? '● ' : '○ ') + label
      button.onclick = () => this.dispatchEvent(new CustomEvent('rate-change', { detail: i + 1 }))
      return button
    }))
  }
}

if (!customElements.get('rate-input')) customElements.define('rate-input', RateInput)
~~~

- [[labels]] و [[value]] موجودين في الـ class بـ [[set]]، فـ React بتحطهم properties زي ما هما.
- [[on]] + [[rate-change]] بالحرف، بالشَرطة.
- الـ [[addEventListener]] في effect شغالة برضه. دي الطريقة اللي هتلاقيها في كود قبل React 19.
- **الغلطة الشائعة:** [[JSON.stringify]] «عشان أبعت array». كانت لازمة زمان مع الـ attributes، ودلوقتي بتبوّظ.` },
            { lvl: "تحدي", t: R`**«احجز» جوه الـ popup.** الخريطة مكتبة، وكل دبوس بيفتح popup. الـ «احجز» اللي جواه مكتوب بـ [[innerHTML]]، فمبيعملش حاجة. خلّي React يرسم اللي جوه الـ popup. (من قسم ٢)`,
              done: R`المعادي ← «احجز» ← بقت «اتحجز»، وفوق «حجزت في 1 فرع». دبوس الدقي: «احجز» من جديد. رجعت للمعادي: لسه «اتحجز». و × بتقفل من غير أخطاء.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useEffect, useRef, useState } from 'react'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked] = useState([])
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => {
        node.innerHTML = '<b>فرع ' + place + '</b> <button class="book">احجز</button>'
      },
      onClose: () => {},
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}`,
                checks: [
                  { say: R`دبوس بيفتح popup فيه اسم الفرع وزرار`, run: R`const pin = async i => { $$('.pin')[i].click(); await wait(40) }, pop = () => $('.popup')?.textContent ?? '', book = async () => { $('.popup .book')?.click(); await wait(40) }, total = () => text('[role=status]'); await wait(20); await pin(0); return pop().includes('فرع المعادي') && !!$('.popup .book')` },
                  { say: R`«احجز» جوه بتغيّر العدد برّه، والزرار بيقفل`, run: R`const pin = async i => { $$('.pin')[i].click(); await wait(40) }, pop = () => $('.popup')?.textContent ?? '', book = async () => { $('.popup .book')?.click(); await wait(40) }, total = () => text('[role=status]'); await wait(20); await pin(0); await book(); return total().includes('1') && $('.popup .book').disabled && pop().includes('اتحجز')` },
                  { say: R`دبوس تاني: محتواه هو، والأول لسه محجوز لما ترجعله`, run: R`const pin = async i => { $$('.pin')[i].click(); await wait(40) }, pop = () => $('.popup')?.textContent ?? '', book = async () => { $('.popup .book')?.click(); await wait(40) }, total = () => text('[role=status]'); await wait(20); await pin(0); await book(); await pin(1); const a = pop().includes('الدقي') && !pop().includes('المعادي') && !$('.popup .book').disabled; await pin(0); return a && pop().includes('اتحجز') && $$('.popup').length === 1` },
                  { say: R`× بتقفل، وتقدر تفتح تاني، ومن غير أخطاء`, run: R`const pin = async i => { $$('.pin')[i].click(); await wait(40) }, pop = () => $('.popup')?.textContent ?? '', book = async () => { $('.popup .book')?.click(); await wait(40) }, total = () => text('[role=status]'); await wait(20); await pin(2); await click('.x'); const a = !$('.popup') && !$('.book'); await pin(2); await book(); return a && pop().includes('طنطا') && total().includes('1') && errors().length === 0` },
                  { say: R`الدبابيس تلاتة بعد كل ده`, run: R`const pin = async i => { $$('.pin')[i].click(); await wait(40) }, pop = () => $('.popup')?.textContent ?? '', book = async () => { $('.popup .book')?.click(); await wait(40) }, total = () => text('[role=status]'); await wait(20); await pin(0); await book(); await pin(1); await book(); return $$('.pin').length === 3 && total().includes('2')` }
                ],
                bad: [
                  { why: "الـ popup في ref: مفيش render يرسم فيه", code: R`import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked, setBooked] = useState([])
  const popupRef = useRef(null)
  const popup = popupRef.current
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => (popupRef.current = { place, node }),
      onClose: () => (popupRef.current = null),
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <>
          <b>فرع {popup.place}</b>{' '}
          <button className="book" disabled={booked.includes(popup.place)} onClick={() => setBooked([...booked, popup.place])}>
            {booked.includes(popup.place) ? 'اتحجز' : 'احجز'}
          </button>
        </>,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}` },
                  { why: "الـ [[booked]] في الـ dependencies: الخريطة بتتبني، والـ popup بيختفي بعد الحجز", code: R`import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked, setBooked] = useState([])
  const [popup, setPopup] = useState(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => setPopup({ place, node }),
      onClose: () => setPopup(null),
    })
    return () => map.destroy()
  }, [booked])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <>
          <b>فرع {popup.place}</b>{' '}
          <button className="book" disabled={booked.includes(popup.place)} onClick={() => setBooked([...booked, popup.place])}>
            {booked.includes(popup.place) ? 'اتحجز' : 'احجز'}
          </button>
        </>,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}` },
                  { why: "المكان كله بدل جسم الـ popup: زرار × راح", code: R`import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked, setBooked] = useState([])
  const [popup, setPopup] = useState(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => { node.parentNode.replaceChildren(node); setPopup({ place, node }) },
      onClose: () => setPopup(null),
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <>
          <b>فرع {popup.place}</b>{' '}
          <button className="book" disabled={booked.includes(popup.place)} onClick={() => setBooked([...booked, popup.place])}>
            {booked.includes(popup.place) ? 'اتحجز' : 'احجز'}
          </button>
        </>,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}` },
                  { why: "الحجز بيمسح اللي قبله", code: R`import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked, setBooked] = useState([])
  const [popup, setPopup] = useState(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => setPopup({ place, node }),
      onClose: () => setPopup(null),
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <>
          <b>فرع {popup.place}</b>{' '}
          <button className="book" disabled={booked.includes(popup.place)} onClick={() => setBooked([popup.place])}>
            {booked.includes(popup.place) ? 'اتحجز' : 'احجز'}
          </button>
        </>,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked, setBooked] = useState([])
  const [place, setPlace] = useState(null)
  const [node, setNode] = useState(null)
  const popup = node && { place, node }
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (p, n) => {
        setPlace(p)
        setNode(n)
      },
      onClose: () => setNode(null),
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <>
          <b>فرع {popup.place}</b>{' '}
          <button className="book" disabled={booked.includes(popup.place)} onClick={() => setBooked([...booked, popup.place])}>
            {booked.includes(popup.place) ? 'اتحجز' : 'احجز'}
          </button>
        </>,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}`,
                  R`import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

function Branch({ place, booked, onBook }) {
  return (
    <div>
      <b>فرع {place}</b>{' '}
      <button className="book" disabled={booked} onClick={onBook}>{booked ? 'اتحجز' : 'احجز'}</button>
    </div>
  )
}

export default function App() {
  const [booked, setBooked] = useState([])
  const [popup, setPopup] = useState(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => setPopup({ place, node }),
      onClose: () => setPopup(null),
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <Branch place={popup.place} booked={booked.includes(popup.place)} onBook={() => setBooked([...booked, popup.place])} />,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createMap } from './branch-map'

const places = ['المعادي', 'الدقي', 'طنطا']

export default function App() {
  const [booked, setBooked] = useState([])
  const [popup, setPopup] = useState(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const map = createMap(mapRef.current, {
      places,
      onOpen: (place, node) => setPopup({ place, node }),
      onClose: () => setPopup(null),
    })
    return () => map.destroy()
  }, [])

  return (
    <main>
      <p role="status">حجزت في {booked.length} فرع</p>
      <div ref={mapRef} />
      {popup && createPortal(
        <>
          <b>فرع {popup.place}</b>{' '}
          <button className="book" disabled={booked.includes(popup.place)} onClick={() => setBooked([...booked, popup.place])}>
            {booked.includes(popup.place) ? 'اتحجز' : 'احجز'}
          </button>
        </>,
        popup.node,
      )}
    </main>
  )
}
//// branch-map.js helper
export function createMap(node, { places, onOpen, onClose }) {
  let popup = null

  function open(place) {
    popup?.remove()
    popup = document.createElement('div')
    popup.className = 'popup'
    const close = document.createElement('button')
    close.className = 'x'
    close.textContent = '×'
    close.onclick = () => {
      popup.remove()
      popup = null
      onClose()
    }
    const body = document.createElement('div')
    popup.append(close, body)
    node.append(popup)
    onOpen(place, body)
  }

  for (const place of places) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.textContent = '📍 ' + place
    pin.onclick = () => open(place)
    node.append(pin)
  }
  return { destroy: () => node.replaceChildren() }
}
~~~

- الـ popup بيتعمل ويتهد من المكتبة، و React بيرسم جوه الجسم اللي استلمه بس.
- الـ state فوق، في [[App]]: عشان كده «اتحجز» بتفضل لما تقفل الـ popup وتفتحه.
- [[onOpen]] و [[onClose]] بينادوا setters بس، ومبيقروش state، فالـ dependencies فاضية من غير كدب.
- **الغلطة الشائعة:** تحط [[node]] في ref. اتحفظ، بس مفيش render جديد، فالـ popup بيفضل فاضي لحد ما حاجة تانية تتغيّر.` }
          ],
          sol: R`الساعة بتفضل شغالة مع العدّاد: الـ [[<p>]] عند React فاضي، فمفيش حاجة تتغيّر جواه. ولما حطيت [[{n}]] بقى للعنصر صاحبين: كل دوسة بتكتب الرقم مكان الوقت، وبعد ثانية المكتبة بتكتب الوقت مكان الرقم. مفيش error، بس الاتنين بيمسحوا بعض.`,
          ref: [
            { t: "react.dev: Add React to an Existing Project", url: "https://react.dev/learn/add-react-to-an-existing-project" },
            { t: "react.dev: createPortal, non-React DOM nodes", url: "https://react.dev/reference/react-dom/createPortal#rendering-react-components-into-non-react-dom-nodes" },
            { t: "react.dev: Custom HTML elements", url: "https://react.dev/reference/react-dom/components#custom-html-elements" },
            { t: "Vite: Public base path", url: "https://vite.dev/guide/build#public-base-path" },
            { t: "MDN: is attribute", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/is" }
          ]
        }
      ]
    }
]);
