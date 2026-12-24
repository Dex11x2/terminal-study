// كل درس هنا في مكان واحد:
//   cmd      اسم الأمر (ولازم يبقى فريد جوه التاب، لأن التقدم محفوظ بيه)
//   title    العنوان القصير، ودا اللي بيظهر كسؤال في «اختبرني»
//   desc     الشرح. الفقرات مفصولة بسطر فاضي، و [[كلام]] بيتعرض كـ code
//   example  المثال. كل سطر أمر، والسطور اللي بتبدأ بـ # تعليق
//   try      التجربة اللي تعملها بإيدك
//   flag     اختياري: "danger" أو "script" (من غير prompt) أو "keys" أو "term" أو "console"
//   mac      اختياري (bash بس): ["both"|"diff"|"linux", ملاحظة الماك]
//   deep     اختياري: why / how / when / mistakes
//   teach    اختياري: «الشرح خطوة بخطوة»: markdown صغير (## و ### و ~~~lang عنوان ... ~~~ و جداول | و - و 1. و > و ---). القواعد في README
//   lines    اختياري: شرح لكل سطر في المثال بالترتيب، من غير السطور الفاضية والتعليقات
//   sol      اختياري: حل التجربة والناتج المتوقع (بيظهر مقفول تحت «جرّب»)
//   solCode  اختياري: كود الحل، بيتعرض كـ مثال تحت الـ sol
//   check    اختياري: تمرين بيتصحح لوحده في الصفحة
//            JS:  { lang: "js", starter, tests: R`test("..", () => expect(x).toBe(y))`, solution }
//            SQL: { lang: "sql", setup: R`CREATE TABLE ...; INSERT ...`, starter, expect: [[...صفوف]] أو expectSql: R`استعلام مرجعي`, solution, ordered }
//            solution حل مرجعي مش بيظهر، و npm run check بيتأكد إنه بيعدّي الاختبارات. المتاح في tests: test و expect(x).toBe/toEqual/toThrow/toBeTruthy/toBeFalsy
// ولو محتاج تكتب ${ جوه R`...` اكتبها $__{ والصفحة بترجّعها.

TAB("react", {
  label: "React",
  prompt: "$ ",
  lab: R`npm create vite@latest react-lab -- --template react-ts --eslint
cd react-lab && npm i
npm run dev`,
  labText: "مشروع Vite + React + TypeScript هو أسرع مكان تجرّب فيه. و --eslint بتجيب معاه قواعد React الرسمية (درس «VS Code و ESLint و DevTools»). ركّب React DevTools في المتصفح عشان تشوف الـ components والـ state.",
  levels: {"1":["القلب","components و state و effects والفورمات والـ Actions والـ Suspense: كل اللي في مسار Learn الرسمي"],"2":["الشغل الاحترافي","TypeScript والصفحات وبيانات السيرفر والاختبارات والأداء والـ compiler والرسم على السيرفر والنشر"]},
  categories: [
    {
      t: "أول صفحة React، وتنشرها النهارده",
      l: 1,
      n: R`من فولدر فاضي للينك تبعته لحد: تعمل مشروع React، وتكتب الصفحة من components صغيرة كل واحد في ملفه، وتعرف الشاشة البيضا سببها إيه، وتنشر النسخة الأولى. الصفحة هي بداية «دورك»: تطبيق حجز مواعيد لعيادات وصالونات (اسم مخترع) هيكبر معاك وحدة ورا وحدة. الصفحة هنا ثابتة، والتفاعل أول الوحدة الجاية.`,
      pre: [{ to: "css", why: R`الصفحة بتتكتب بنفس عناصر HTML و CSS اللي خدتهم هناك. لو [[<label for>]] أو [[class]] غريبة عليك، ابدأ من هناك` }, { to: "js/import و export", why: R`كل component هنا في ملف، والملفات بتتوصّل بالكلمتين دول` }, { to: "js/object destructuring و spread", why: R`الـ props بتتقري بالطريقة دي في كل درس` }, { to: "js/textContent و classList", why: R`أول درس بيقارن React بتعديل الـ DOM بإيدك` }, { to: "git/GitHub Pages و custom domain", why: R`آخر درس بينشر على Pages` }],
      goal: [
        R`تعمل مشروع Vite فيه React و TypeScript و ESLint، وتقول كل ملف فيه لازمته إيه.`,
        R`تكتب components بـ JSX، وتبعت لها props، وتخلّي component يلف أي محتوى بـ [[children]].`,
        R`تقسّم الصفحة على ملفات، وتقرا شجرة الـ render وشجرة الملفات وتعرف الفرق بينهم.`,
        R`تشخّص الشاشة البيضا من رسالة الـ Console: نسيت [[render]]، ولا الـ [[id]] غلط، ولا بعتّ الدالة بدل الـ element.`,
        R`تنشر الصفحة على GitHub Pages تحت مسار فرعي، والصور والملفات شغالة.`
      ],
      projects: [
        { lvl: "صغير", dir: "branch-card", t: R`كارت فرع بأيقونات SVG`, what: R`كارت واحد لـ «عيادة النخيل» (اسم مخترع): الاسم والتخصص، والمكان والمواعيد وجنب كل واحد أيقونة SVG، وشريط بيبيّن اتحجز قد إيه، وسطر «فاضل كام ميعاد»، وزرار. البيانات كلها في object واحد فوق، والعدد الفاضل وعرض الشريط محسوبين منه. من دروس «مقدمة React والـ Components» و «JSX».`, done: R`غيّرت [[booked]] من 14 لـ 18 فالشريط كبر والسطر بقى «فاضل 2» من غير ما تلمس الـ JSX، والـ Console مفيهوش أحمر، وعلى عرض 360 مفيش scroll أفقي.`, sol: R`**شكله وكوده.** غيّر أرقام [[branch]] من «عدّل وجرّب»:

~~~react 420 App.tsx
import './App.css'

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  )
}

const branch = {
  name: 'عيادة النخيل',
  kind: 'أسنان',
  area: 'المعادي، شارع ٩',
  hours: 'من ٩ الصبح لـ ٩ بالليل',
  booked: 14,
  slots: 20,
}

function BranchCard() {
  const free = branch.slots - branch.booked
  return (
    <article className="branch">
      <header>
        <h2>{branch.name}</h2>
        <span className="kind">{branch.kind}</span>
      </header>
      <p className="line"><PinIcon /> {branch.area}</p>
      <p className="line"><ClockIcon /> {branch.hours}</p>
      <div className="track">
        <div className="fill" style={{ width: (branch.booked / branch.slots) * 100 + '%' }} />
      </div>
      <p className="note">فاضل {free} مواعيد النهارده من {branch.slots}</p>
      <button type="button">احجز دورك</button>
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <BranchCard />
    </main>
  )
}
//// App.css
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; display: grid; justify-content: center; }
.page h2, .page p { margin: 0; }
.branch { box-sizing: border-box; width: min(340px, 100%); background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 26px 6px 26px; padding: 20px; display: grid; gap: 12px; }
.branch header { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.branch h2 { font-size: 22px; }
.kind { background: #17323a; color: #ffd479; border-radius: 99px; padding: 2px 12px; font-size: 14px; }
.line { display: flex; align-items: center; gap: 8px; color: #47606a; }
.track { height: 10px; background: #efe6d3; border-radius: 99px; overflow: hidden; }
.fill { height: 100%; background: #b85a12; }
.note { font-size: 14px; color: #47606a; }
.branch button { font: inherit; font-weight: 700; color: #17323a; background: #ffc247; border: 0; border-radius: 10px; padding: 12px; cursor: pointer; }
.branch button:hover { background: #ffb01f; }
.branch button:focus-visible { outline: 3px solid #17323a; outline-offset: 2px; }
~~~

**هتشوف إيه:** كارت بركنين مدوّرين، والشريط واخد ٧٠٪ (١٤ من ٢٠)، و «فاضل 6 مواعيد النهارده من 20».

**ليه كده:**

- [[PinIcon]] و [[ClockIcon]] كل واحدة component لوحدها: شكل الـ SVG مش بيزحم الكارت، وهتتستخدم تاني. و [[stroke="currentColor"]] معناها «خدي لون الكلام اللي جنبك»، فاللون بيتحدد من الـ CSS.
- [[aria-hidden="true"]]: الأيقونة جنبها كلام بيقول نفس المعنى، فقارئ الشاشة يعدّيها.
- [[free]] محسوبة قبل الـ [[return]]. لو كتبت 6 بإيدك، أول ما الحجوزات تتغير الشاشة هتكذب.
- العرض [[style]] لأنه من الداتا، واللون والاستدارة [[className]] لأنهم ثابتين.

**الغلطات اللي هتقابلك:** تنسخ الـ SVG بـ [[stroke-width]] زي ما هو فيطلع تحذير. وتكتب [[style={{ width: 70 }}]] فتاخد 70px مش ٧٠٪: النسبة لازم نص [['70%']].

**اتقاس إزاي:** في Chrome 159 على عرض 900 و 390: مفيش scroll أفقي، وتباين كل الكلام فوق 4.5، و [[tsc]] و ESLint من غير مشاكل.` },
        { lvl: "صغير", dir: "service-cards", t: R`كروت خدمات بـ props`, what: R`زي المشروع اللي فات، وزوّد عليه الـ props: component واحد [[ServiceCard]] معروض ٤ مرات. بياخد [[name]] و [[minutes]] و [[price]] (ممكن ميتبعتش أو يبقى [[null]])، و [[popular]] اللي بتزوّد شارة «الأكتر طلبًا»، والوصف بييجي في [[children]]. السعر الناقص يتكتب «بيتحدد بعد الكشف» والصفر «مجاني». من دروس «props» و «children».`, done: R`٤ كروت من تعريف واحد، وكل حالة سعر طالعة بكلامها، ولو نسيت [[minutes]] المحرر بيعلّم عليها.`, sol: R`~~~react 520 App.tsx
import type { ReactNode } from 'react'
import './App.css'

type ServiceCardProps = {
  name: string
  minutes: number
  price?: number | null
  popular?: boolean
  children: ReactNode
}

function priceText(price: number | null | undefined) {
  if (price === null || price === undefined) return 'بيتحدد بعد الكشف'
  if (price === 0) return 'مجاني'
  return price + ' جنيه'
}

function ServiceCard({ name, minutes, price, popular = false, children }: ServiceCardProps) {
  return (
    <article className={popular ? 'service popular' : 'service'}>
      {popular ? <span className="flag">الأكتر طلبًا</span> : null}
      <h3>{name}</h3>
      <p className="about">{children}</p>
      <p className="meta"><span>{minutes} دقيقة</span><strong>{priceText(price)}</strong></p>
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <h2>خدمات عيادة النخيل</h2>
      <div className="grid">
        <ServiceCard name="كشف" minutes={20} price={300}>فحص كامل وخطة علاج مكتوبة.</ServiceCard>
        <ServiceCard name="تنضيف" minutes={40} price={450} popular>جير وتلميع، وبتخرج تاكل عادي.</ServiceCard>
        <ServiceCard name="تقويم" minutes={60} price={null}>بيتحسب بعد الأشعة. الخطة على سنة أو أكتر.</ServiceCard>
        <ServiceCard name="متابعة" minutes={10} price={0}>خلال أسبوعين من أي كشف.</ServiceCard>
      </div>
    </main>
  )
}
//// App.css
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; }
.page h2 { margin: 0 0 16px; font-size: 24px; }
.page h3, .page p { margin: 0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
.service { position: relative; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 8px; align-content: start; }
.service h3 { font-size: 19px; }
.about { color: #47606a; line-height: 1.6; }
.meta { display: flex; justify-content: space-between; gap: 10px; border-top: 1px dashed #d9ccb2; padding-top: 10px; font-size: 15px; }
.popular { border: 2px solid #b85a12; }
.flag { justify-self: start; background: #b85a12; color: #fff; border-radius: 99px; padding: 1px 12px; font-size: 13px; }
~~~

**هتشوف إيه:** ٤ كروت بتترص حسب العرض، والتنضيف عليه إطار وشارة، والتقويم «بيتحدد بعد الكشف»، والمتابعة «مجاني».

**ليه كده:**

- [[priceText]] دالة برّه الـ component: بترجّع نص، ومفيهاش JSX. ٣ حالات كل واحدة في سطر، أوضح من ternary جوه ternary.
- [[price?: number | null]]: [[?]] لأنها ممكن متتبعتش، و [[null]] لأن السيرفر هيبعتها كده بعدين.
- [[popular]] لوحدها في [[<ServiceCard popular>]] معناها [[true]]، والافتراضي [[false]].
- الوصف في [[children]] لأنه جملة ممكن بكرة يبقى فيها [[<strong>]] أو لينك.

**الغلطات:** [[price || 'بيتحدد بعد الكشف']] بتخلي المتابعة المجانية «بيتحدد». و [[price = 'بيتحدد']] كقيمة افتراضية مش بتمسك [[null]].

**اتقاس إزاي:** أول نسخة كانت الشارة فيها أبيض على برتقالي فاتح ([[#d9731f]])، وقسنا التباين طلع 3.27 والمطلوب 4.5 للكلام الصغير، فغمّقناه لـ [[#b85a12]].` },
        { lvl: "متوسط", dir: "branch-page", t: R`صفحة فرع كاملة، كل component في ملفه`, what: R`صفحة «صالون ورد»: رأس فيه الاسم وشارة مفتوح أو قافل، و ٣ أقسام (الخدمات، والمواعيد، والعنوان) كلهم بنفس الإطار [[Section]]. استخدم [[ServiceCard]] من المشروع اللي فات زي ما هو، وجدول مواعيد كل صف فيه من [[HoursRow]] بـ Fragment. كل component في ملف جوه [[components]]، والدوال في [[format.ts]]. الكروت مكتوبة واحد واحد (الرسم من array في الوحدة الجاية). من دروس «children» و «ملفات الـ components».`, done: R`[[App.tsx]] مفيهوش غير استيرادات وترتيب الصفحة، والجدول عموديه مظبوطين والـ Console فاضي، و [[npm run build]] بيعدّي، وتقدر ترسم شجرة الـ render على ورقة.`, sol: R`~~~react 780 App.tsx
import BranchHeader from './components/BranchHeader'
import HoursRow from './components/HoursRow'
import Section from './components/Section'
import ServiceCard from './components/ServiceCard'
import './App.css'

export default function App() {
  return (
    <div className="page">
      <BranchHeader name="صالون ورد" kind="صالون" area="المعادي، شارع ٩" isOpen={true} />
      <main>
        <Section title="الخدمات" note="الأسعار للفرع ده بس">
          <div className="grid">
            <ServiceCard name="قص وتصفيف" minutes={45} price={250} popular>غسيل وقص وسشوار.</ServiceCard>
            <ServiceCard name="صبغة" minutes={120} price={null}>السعر حسب الطول واللون.</ServiceCard>
            <ServiceCard name="منيكير" minutes={30} price={120}>تنضيف وطلا أظافر.</ServiceCard>
          </div>
        </Section>
        <Section title="المواعيد">
          <table>
            <tbody>
              <tr><HoursRow day="السبت لـ الأربع" from={10} to={22} /></tr>
              <tr><HoursRow day="الخميس" from={12} to={23} /></tr>
              <tr><HoursRow day="الجمعة" /></tr>
            </tbody>
          </table>
        </Section>
        <Section title="توصلنا إزاي">
          <p>قدّام المكتبة، الدور التاني. فيه أسانسير ومكان للانتظار.</p>
        </Section>
      </main>
    </div>
  )
}
//// components/BranchHeader.tsx
type BranchHeaderProps = { name: string; kind: string; area: string; isOpen: boolean }

function OpenBadge({ isOpen }: { isOpen: boolean }) {
  return <span className={isOpen ? 'badge open' : 'badge'}>{isOpen ? 'مفتوح دلوقتي' : 'قافل'}</span>
}

export default function BranchHeader({ name, kind, area, isOpen }: BranchHeaderProps) {
  return (
    <header className="branch-header">
      <p>{kind} · {area}</p>
      <h1>{name}</h1>
      <OpenBadge isOpen={isOpen} />
    </header>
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
      <p className="meta"><span>{minutes} دقيقة</span><strong>{priceText(price)}</strong></p>
    </article>
  )
}
//// components/HoursRow.tsx
import { hourText } from '../format'

type HoursRowProps = { day: string; from?: number; to?: number }

export default function HoursRow({ day, from, to }: HoursRowProps) {
  const isClosed = from === undefined || to === undefined
  return (
    <>
      <th scope="row">{day}</th>
      <td>{isClosed ? 'أجازة' : hourText(from) + ' لـ ' + hourText(to)}</td>
    </>
  )
}
//// format.ts
export function priceText(price: number | null | undefined) {
  if (price === null || price === undefined) return 'بيتحدد في الفرع'
  if (price === 0) return 'مجاني'
  return price + ' جنيه'
}

export function hourText(hour: number) {
  if (hour === 12) return '12 الضهر'
  return hour < 12 ? hour + ' الصبح' : hour - 12 + ' بالليل'
}
//// App.css
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 860px; margin: 0 auto; }
.page h1, .page h2, .page h3, .page p { margin: 0; }
.branch-header { background: #17323a; color: #fff8e8; border-radius: 0 0 46px 0; padding: 28px 24px; display: grid; gap: 8px; justify-items: start; }
.branch-header p { color: #c9d6d3; }
.branch-header h1 { font-size: 34px; }
.badge { background: #47606a; border-radius: 99px; padding: 3px 14px; font-size: 14px; }
.badge.open { background: #ffc247; color: #17323a; font-weight: 700; }
.section { padding: 26px 24px 4px; }
.section h2 { font-size: 23px; margin-bottom: 4px; }
.section-note { color: #47606a; }
.section > .grid, .section > table { margin-top: 14px; }
table { border-collapse: collapse; width: 100%; max-width: 440px; }
th, td { text-align: start; padding: 10px 0; border-bottom: 1px dashed #d9ccb2; font-weight: 400; }
th { color: #47606a; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
.service { position: relative; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 8px; align-content: start; }
.service h3 { font-size: 19px; }
.about { color: #47606a; line-height: 1.6; }
.meta { display: flex; justify-content: space-between; gap: 10px; border-top: 1px dashed #d9ccb2; padding-top: 10px; font-size: 15px; }
.popular { border: 2px solid #b85a12; }
.flag { justify-self: start; background: #b85a12; color: #fff; border-radius: 99px; padding: 1px 12px; font-size: 13px; }
~~~

~~~text شجرة الـ render
App
├── BranchHeader
│   └── OpenBadge
├── Section (الخدمات)
│   └── ServiceCard × 3
├── Section (المواعيد)
│   └── HoursRow × 3
└── Section (توصلنا إزاي)
~~~

**ترتيب البناء اللي مشينا بيه:** ١) كل حاجة في [[App.tsx]] لحد ما الشكل يظبط. ٢) [[Section]] الأول لأنه بيتكرر. ٣) [[ServiceCard]] من المشروع اللي فات، و [[priceText]] راحت [[format.ts]] عشان جدول أو صفحة تانية تستخدمها. ٤) [[HoursRow]].

**ليه كده:**

- [[OpenBadge]] جوه ملف [[BranchHeader]] ومن غير [[export]]: محدش غيره محتاجه.
- [[HoursRow]] بيرجّع Fragment فيه [[<th>]] و [[<td>]]، لأن [[<tr>]] مبيقبلش [[<div>]] جواه.
- [[<th scope="row">]]: اسم اليوم عنوان الصف، فقارئ الشاشة بيقرا «الخميس، ١٢ الضهر لـ ١١ بالليل».
- الجمعة من غير [[from]] ولا [[to]]، والفحص [[=== undefined]] مش [[!from]]، عشان لو فرع بيفتح ١٢ بالليل ([[0]]) ميتقالش عليه أجازة.

**الغلطات:** [[./format]] من جوه [[components]] مش هتلاقيه، المسار [[../format]]. و [[hourText]] من غير حالة ١٢ بتطلّع «0 بالليل» للضهر.

**اتقاس إزاي:** صفر scroll أفقي على 390، وعنوان [[h1]] واحد و ٣ [[h2]]، و [[tsc]] و ESLint نضاف.` },
        { lvl: "متوسط", dir: "queue-widget", t: R`تذكرة الدور جوه صفحة موجودة`, what: R`«صالون ورد» عنده صفحة HTML قديمة ومش عايز يغيّرها. زوّد فيها حتتين بس بـ React: حالة الفرع، وتذكرة بترسم رقمك وقدّامك كام. كل حتة [[createRoot]] لوحدها على عنصر موجود، والتذكرة بتتحدّث كل ثانيتين (بنقلّد السيرفر) بنداء [[root.render]] لحد «دورك دلوقتي» وتقف. قبل ما React ترسم يبان «بنحمّل رقمك…». لو العنصر مش موجود، رسالة عربي بتقول أنهي id ناقص. مش هتستخدم [[App.tsx]] هنا: البداية [[main.tsx]]. من درس «createRoot».`, done: R`العنوان والفقرات اللي في [[index.html]] متلمستش، والعد بيقف عند «دورك دلوقتي»، ولو مسحت [[id="my-ticket"]] الـ Console بيقول الاسم الناقص.`, sol: R`**شكله** (الصندوق بيحط الصفحة القديمة بـ JavaScript لأنه ملوش [[index.html]]، والملفات الحقيقية تحته):

~~~reactview 420 صفحة الصالون والتذكرة main.tsx
import './page.css'
import { createRoot } from 'react-dom/client'
import BranchStatus from './BranchStatus'
import Ticket from './Ticket'
import './queue.css'

// الصفحة القديمة
document.getElementById('root')!.innerHTML = $__bt
  <h1>صالون ورد</h1>
  <p>شارع ٩، المعادي. <span id="branch-status"></span></p>
  <h2>دورك النهارده</h2>
  <div id="my-ticket">بنحمّل رقمك…</div>
  <p>لو اتأخرت أكتر من ١٠ دقايق الدور بيروح للي بعدك.</p>$__bt

function mustFind(id: string) {
  const node = document.getElementById(id)
  if (!node) throw new Error('الصفحة مفيهاش عنصر id بتاعه ' + id)
  return node
}

createRoot(mustFind('branch-status')).render(<BranchStatus isOpen={true} />)

// الأرقام دي بتيجي من السيرفر في الحقيقة، وهنا بنقلّدها
const ticketRoot = createRoot(mustFind('my-ticket'))
let ahead = 4

function draw() {
  ticketRoot.render(<Ticket number={27} ahead={ahead} />)
}

draw()
const timer = setInterval(() => {
  ahead -= 1
  draw()
  if (ahead === 0) clearInterval(timer)
}, 2000)
//// Ticket.tsx
type TicketProps = { number: number; ahead: number }

export default function Ticket({ number, ahead }: TicketProps) {
  const isYourTurn = ahead === 0
  return (
    <div className={isYourTurn ? 'ticket now' : 'ticket'} role="status">
      <span>رقمك</span>
      <strong>{number}</strong>
      <span>{isYourTurn ? 'دورك دلوقتي، اتفضل' : 'قدّامك ' + ahead}</span>
    </div>
  )
}
//// BranchStatus.tsx
type BranchStatusProps = { isOpen: boolean; closesAt?: string }

export default function BranchStatus({ isOpen, closesAt = '10 بالليل' }: BranchStatusProps) {
  return <mark className={isOpen ? 'open' : 'closed'}>{isOpen ? 'مفتوح لحد ' + closesAt : 'قافل دلوقتي'}</mark>
}
//// queue.css
.ticket { display: inline-grid; justify-items: center; gap: 2px; background: #ffc247; color: #17323a; border-radius: 14px; padding: 14px 34px; border-inline: 6px dotted #fff; }
.ticket strong { font-size: 52px; line-height: 1; }
.ticket.now { background: #0b7a6f; color: #fff; }
mark { border-radius: 99px; padding: 2px 12px; }
mark.open { background: #dff3ee; color: #0b5c53; }
mark.closed { background: #fbe1dd; color: #8c2b1f; }
//// page.css
body { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 560px; margin: 0 auto; padding: 20px; line-height: 1.7; }
h1 { margin: 0; }
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>صالون ورد</title>
    <style>
      body { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 560px; margin: 0 auto; padding: 20px; line-height: 1.7; }
      h1 { margin: 0; }
    </style>
  </head>
  <body>
    <h1>صالون ورد</h1>
    <p>شارع ٩، المعادي. <span id="branch-status"></span></p>
    <h2>دورك النهارده</h2>
    <div id="my-ticket">بنحمّل رقمك…</div>
    <p>لو اتأخرت أكتر من ١٠ دقايق الدور بيروح للي بعدك.</p>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
~~~

~~~tsx src/main.tsx
import { createRoot } from 'react-dom/client'
import BranchStatus from './BranchStatus'
import Ticket from './Ticket'
import './queue.css'

function mustFind(id: string) {
  const node = document.getElementById(id)
  if (!node) throw new Error('الصفحة مفيهاش عنصر id بتاعه ' + id)
  return node
}

createRoot(mustFind('branch-status')).render(<BranchStatus isOpen={true} />)

// الأرقام دي بتيجي من السيرفر في الحقيقة، وهنا بنقلّدها
const ticketRoot = createRoot(mustFind('my-ticket'))
let ahead = 4

function draw() {
  ticketRoot.render(<Ticket number={27} ahead={ahead} />)
}

draw()
const timer = setInterval(() => {
  ahead -= 1
  draw()
  if (ahead === 0) clearInterval(timer)
}, 2000)
~~~

~~~tsx src/Ticket.tsx
type TicketProps = { number: number; ahead: number }

export default function Ticket({ number, ahead }: TicketProps) {
  const isYourTurn = ahead === 0
  return (
    <div className={isYourTurn ? 'ticket now' : 'ticket'} role="status">
      <span>رقمك</span>
      <strong>{number}</strong>
      <span>{isYourTurn ? 'دورك دلوقتي، اتفضل' : 'قدّامك ' + ahead}</span>
    </div>
  )
}
~~~

~~~tsx src/BranchStatus.tsx
type BranchStatusProps = { isOpen: boolean; closesAt?: string }

export default function BranchStatus({ isOpen, closesAt = '10 بالليل' }: BranchStatusProps) {
  return <mark className={isOpen ? 'open' : 'closed'}>{isOpen ? 'مفتوح لحد ' + closesAt : 'قافل دلوقتي'}</mark>
}
~~~

~~~css src/queue.css
.ticket { display: inline-grid; justify-items: center; gap: 2px; background: #ffc247; color: #17323a; border-radius: 14px; padding: 14px 34px; border-inline: 6px dotted #fff; }
.ticket strong { font-size: 52px; line-height: 1; }
.ticket.now { background: #0b7a6f; color: #fff; }
mark { border-radius: 99px; padding: 2px 12px; }
mark.open { background: #dff3ee; color: #0b5c53; }
mark.closed { background: #fbe1dd; color: #8c2b1f; }
~~~


**ليه كده:**

- كل عنصر ليه root، فباقي الصفحة ملك صاحبها. لو مسكت [[<body>]] كله، أول رسمة كانت هتمسح الصفحة.
- [[ticketRoot]] في متغير لأننا بننادي [[render]] عليه تاني. و [[BranchStatus]] من غير متغير لأنه بيترسم مرة.
- [[mustFind]] بدل [[!]]: الـ [[!]] بتسكّت TypeScript بس، ودي بترمي [[الصفحة مفيهاش عنصر id بتاعه my-ticket]]. في صفحة مش بتاعتك العنصر ممكن يتشال في أي يوم.
- [[clearInterval]] عند الصفر: من غيرها هتلاقي «قدّامك -1».
- [[role="status"]]: قارئ الشاشة بيقول التغيير من غير ما ينقل المستخدم من مكانه.

**الغلطات:** تنادي [[createRoot]] جوه [[draw]]: تحذير كل ثانيتين إن العنصر معموله root قبل كده. وتخلّي [[ahead]] متغير الـ component يزوّده جواه وهو بيترسم: ESLint هيمسكها.

**اتقاس إزاي:** سبناها ٨ ثواني، والنص بقى «دورك دلوقتي، اتفضل» والعنوان وفقرة التأخير زي ما هما، وعلى 390 مفيش scroll أفقي.` },
        { lvl: "كبير", dir: "dork", t: R`«دورك»: الصفحة التعريفية، منشورة على لينك`, what: R`أول نسخة من تطبيق الكورس. اعمل المشروع بـ [[npm create vite@latest dork -- --template react-ts --eslint]] (زوّد [[--eslint]] على الأمر اللي في «ابدأ إزاي»). صفحة فيها: رأس بلوجو SVG وروابط للأقسام، ومقدمة فيها تذكرة بمثال، و ٣ خطوات «بيشتغل إزاي»، و ٤ خدمات، و ٣ فروع واحد منهم مليان، و footer. ارجع لـ [[ServiceCard]] و [[Section]] و [[format.ts]] من صفحة الفرع، ولكارت الفرع من أول مشروع وخلّيه بـ props. وبعدين [[base]] و workflow وانشرها على GitHub Pages. ده بيجمع الوحدة كلها.`, done: R`[[npm run lint]] و [[npm run build]] بيعدّوا، والصفحة على [[localhost:4173/dork/]] كل طلباتها 200، وعلى 360 مفيش scroll أفقي، وبالكيبورد توصل لكل لينك وتشوف انت فين. وبعد النشر: لينك فتحته من موبايلك وبعته لحد.`, ext: R`غيّر الاسم والألوان والفروع لحاجة تعرفها. زوّد قسم أسئلة شائعة بـ [[<details>]]، وصورة بـ [[import]]، وتأكد إن الاتنين شغالين تحت المسار الفرعي.`, sol: R`**شجرة الملفات** (اللي مش مذكور جاي من القالب زي ما هو):

~~~text dork
.github/workflows/deploy.yml   النشر مع كل push
index.html                     lang و dir والعنوان والوصف
vite.config.ts                 base
public/favicon.svg
src/main.tsx                   من القالب من غير تغيير
src/index.css                  فاضي
src/App.tsx                    ترتيب الصفحة بس
src/App.css
src/format.ts                  السعر والساعة كلام
src/components/                Header و Logo و Ticket و Section و Step
                               و ServiceCard و BranchCard و Footer
~~~

**ملفات [[src]]، والصفحة شغالة:**

~~~react 900 App.tsx
import BranchCard from './components/BranchCard'
import Footer from './components/Footer'
import Header from './components/Header'
import Section from './components/Section'
import ServiceCard from './components/ServiceCard'
import Step from './components/Step'
import Ticket from './components/Ticket'
import './App.css'

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <section className="hero">
          <div>
            <h1>استنى دورك في البيت، مش في العيادة</h1>
            <p>دورك بيحجزلك رقم في عيادة أو صالون، ويوريك قدّامك كام واحد لحد ما تنزل.</p>
            <a className="cta" href="#branches">اختار الفرع</a>
          </div>
          <Ticket number={27} ahead={3} place="عيادة النخيل" service="كشف" />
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
            <ServiceCard name="كشف أسنان" minutes={20} price={300}>فحص كامل وخطة علاج مكتوبة.</ServiceCard>
            <ServiceCard name="قص وتصفيف" minutes={45} price={250} popular>غسيل وقص وسشوار.</ServiceCard>
            <ServiceCard name="جلسة علاج طبيعي" minutes={50} price={400}>تمارين مع أخصائي.</ServiceCard>
            <ServiceCard name="صبغة" minutes={120} price={null}>السعر حسب الطول واللون.</ServiceCard>
          </div>
        </Section>

        <Section id="branches" title="الفروع">
          <div className="grid">
            <BranchCard name="عيادة النخيل" kind="أسنان" area="المعادي" from={9} to={21} booked={14} slots={20} />
            <BranchCard name="صالون ورد" kind="صالون" area="المعادي" from={10} to={22} booked={9} slots={12} />
            <BranchCard name="مركز خطوة" kind="علاج طبيعي" area="سموحة" from={12} to={20} booked={10} slots={10} />
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
//// components/Header.tsx
import Logo from './Logo'

export default function Header() {
  return (
    <header className="top">
      <p className="brand"><Logo /> دورك</p>
      <nav aria-label="أقسام الصفحة">
        <a href="#how">بيشتغل إزاي</a>
        <a href="#services">الخدمات</a>
        <a href="#branches">الفروع</a>
      </nav>
    </header>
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
//// components/Ticket.tsx
type TicketProps = { number: number; ahead: number; place: string; service: string }

export default function Ticket({ number, ahead, place, service }: TicketProps) {
  return (
    <aside className="ticket" aria-label={'مثال: تذكرة رقم ' + number}>
      <p>{place}، {service}</p>
      <strong>{number}</strong>
      <p>{ahead === 0 ? 'دورك دلوقتي' : 'قدّامك ' + ahead}</p>
    </aside>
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
      <p className="meta"><span>{minutes} دقيقة</span><strong>{priceText(price)}</strong></p>
    </article>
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
      <p className="kind">{kind} · {area}</p>
      <h3>{name}</h3>
      <p className="hours">{hourText(from)} لـ {hourText(to)}</p>
      <div className="track">
        <div className="fill" style={{ width: (booked / slots) * 100 + '%' }} />
      </div>
      <p className="free">{slotsText(free)}</p>
    </article>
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
//// format.ts
export function priceText(price: number | null | undefined) {
  if (price === null || price === undefined) return 'بيتحدد في الفرع'
  if (price === 0) return 'مجاني'
  return price + ' جنيه'
}

export function hourText(hour: number) {
  if (hour === 12) return '12 الضهر'
  return hour < 12 ? hour + ' الصبح' : hour - 12 + ' بالليل'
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

.hero { background: var(--ink); color: #fff8e8; border-radius: 0 0 90px 0; padding: 48px max(24px, calc((100% - 952px) / 2)); display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 32px; align-items: center; }
.hero h1 { font-size: clamp(28px, 5vw, 44px); line-height: 1.3; text-wrap: balance; }
.hero div p { color: #c9d6d3; margin: 14px 0 22px; max-width: 42ch; }
.cta { display: inline-block; background: var(--sun); color: var(--ink); font-weight: 800; text-decoration: none; border-radius: 10px; padding: 12px 26px; }
.page .cta:focus-visible { outline-color: #fff; }

.ticket { justify-self: center; background: var(--sun); color: var(--ink); text-align: center; padding: 22px 46px; border-inline: 9px dotted var(--ink); rotate: -4deg; }
.ticket strong { display: block; font-size: 92px; line-height: 1.05; }

.section { max-width: 952px; margin: 0 auto; padding: 44px 24px 0; }
.section h2 { font-size: 27px; }
.section-note { color: var(--soft); }
.grid, .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; }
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
~~~

**الملفات اللي برّه [[src]]:**

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="دورك: احجز رقمك في العيادة أو الصالون واستنى في البيت." />
    <title>دورك: احجز واستنى في البيت</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
~~~

~~~tsx src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
~~~

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/dork/',
  plugins: [react()],
})
~~~

~~~xml public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <path fill="#ffc247" d="M4 6h24v7a3 3 0 0 0 0 6v7H4v-7a3 3 0 0 0 0-6z"/>
  <path fill="none" stroke="#17323a" stroke-width="2.6" stroke-linecap="round" d="M12 12v8M17 12v8M22 12v8"/>
</svg>
~~~


~~~yaml .github/workflows/deploy.yml
name: Deploy static content to Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: $__{{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - name: Set up Node
        uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: lts/*
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Setup Pages
        uses: actions/configure-pages@45bfe0192ca1faeb007ade9deae92b16b8254a0d # v6.0.0
      - name: Upload artifact
        uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf # v5.0.1
        with:
          path: './dist'
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
~~~


وامسح [[public/icons.svg]] و [[src/assets]] بتوع القالب، محدش بيستخدمهم.

**ترتيب البناء:**

1. المشروع بـ [[--eslint]]، وتنضيف القالب، و [[index.html]]. شغّل وتأكد إن الصفحة بيضا **من غير** أحمر في الـ Console.
2. [[Section]] و [[ServiceCard]] و [[format.ts]] منقولين من صفحة الفرع.
3. [[BranchCard]]: كارت أول مشروع، والـ object بقى props. [[slotsText]] عشان الكلام يتغير مع العدد.
4. [[Header]] و [[Logo]] و [[Ticket]]، وبعدهم الـ CSS.
5. [[base]]، و build، و preview، وفحص الـ Network. وبعدها بس الـ push.

**ليه كده:**

- **الكروت مكتوبة واحد واحد** مع إنها بتتكرر. مقصود: الوحدة الجاية هترسمها من array، وهتشوف بتوفّر إيه.
- [[BranchCard]] بياخد [[booked]] و [[slots]] مش [[free]] جاهزة: الشريط والكلام بيتحسبوا من نفس الرقمين، فمستحيل يختلفوا.
- [[slotsText]] فيها ٥ حالات، لأن «فاضل 1 مواعيد» و «فاضل 2 مواعيد» مش عربي.
- [[Logo]] component بـ SVG جوه الكود: مفيش ملف صورة يقع تحت المسار الفرعي. والـ favicon في [[public]] و Vite بيظبط مساره في [[index.html]].
- [[<a href="#branches">]] لينك جوه الصفحة، فبيشتغل من غير JavaScript ومن غير router.

**غلطتين حصلوا واحنا بنجهّز المشاريع دي:** أول build من Git Bash بـ [[--base=/dork/]] طلع مساراته [[/Program Files/Git/dork/]]، فنقلناها لـ [[vite.config.ts]]. ولون الشارة كان تباينه 3.27 فغمّقناه.

~~~text اتقاس (Chrome 159، الـ build على سيرفر بيقلّد /dork/)
200  /dork/
200  /dork/assets/index-….js
200  /dork/assets/index-….css
200  /dork/favicon.svg
npm run lint                   0 مشاكل
npm run build                  26 module، JavaScript 70 kB بعد gzip
عرض 1200 و 390                 مفيش scroll أفقي
أقل تباين لكلام                فوق 4.5
~~~

(النشر نفسه على GitHub مجربناهوش: خطواته من وثائق Vite و GitHub.)

**سيب المشروع ده زي ما هو.** دي نقطة البداية للوحدة الجاية: هنزوّد عليها تفاعل.` },
        { lvl: "فكرة", dir: "html-to-react", t: R`حوّل صفحة من كورس HTML لـ components`, what: R`خد أي صفحة عملتها في كورس HTML و CSS (منيو، أو portfolio، أو صفحة هبوط) وحوّلها لـ React **من غير ما الشكل يتغير**. قبل ما تكتب، حط خطوط على الصفحة: إيه اللي بيتكرر؟ وإيه اللي إطار؟ وإيه اللي بيتغير جوه كل واحد؟ الأول components، والتاني [[children]]، والتالت props.`, done: R`الصفحتين جنب بعض شكلهم واحد، والـ Console فاضي، وتقدر تزوّد عنصر جديد في القايمة بسطر واحد.`, ext: R`اعمل نفس الحاجة لصفحة أكبر، واكتب في الـ README جدول: كل component، وبيتستخدم كام مرة، وعدد سطور الـ HTML قبل وبعد.`, sol: R`نسخة نموذجية: منيو «مطعم الزيتونة». الجزء ده كان بيتكرر في الـ HTML لكل صنف:

~~~html قبل
<li>
  <h3>كشري<span class="spicy">حار</span></h3>
  <strong>45 جنيه</strong>
  <p>الشطة على جنب.</p>
</li>
~~~

وبعد التحويل:

~~~react 640 App.tsx
import MenuItem from './components/MenuItem'
import MenuPage from './components/MenuPage'
import MenuSection from './components/MenuSection'
import './App.css'

export default function App() {
  return (
    <MenuPage name="مطعم الزيتونة" tagline="أكل بيتي من ٢٠ سنة">
      <MenuSection title="الفطار">
        <MenuItem name="فول بالزيت الحار" price={25}>ومعاه عيش بلدي وطرشي.</MenuItem>
        <MenuItem name="بيض بالبسطرمة" price={60}>بيضتين.</MenuItem>
      </MenuSection>
      <MenuSection title="الغدا">
        <MenuItem name="كشري" price={45} spicy>الشطة على جنب.</MenuItem>
        <MenuItem name="سمك اليوم">السعر على حسب الوزن.</MenuItem>
      </MenuSection>
    </MenuPage>
  )
}
//// components/MenuPage.tsx
import type { ReactNode } from 'react'

type MenuPageProps = { name: string; tagline: string; children: ReactNode }

export default function MenuPage({ name, tagline, children }: MenuPageProps) {
  return (
    <div className="menu">
      <header>
        <h1>{name}</h1>
        <p>{tagline}</p>
      </header>
      <main>{children}</main>
    </div>
  )
}
//// components/MenuSection.tsx
import type { ReactNode } from 'react'

export default function MenuSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul>{children}</ul>
    </section>
  )
}
//// components/MenuItem.tsx
import type { ReactNode } from 'react'

type MenuItemProps = { name: string; price?: number; spicy?: boolean; children: ReactNode }

export default function MenuItem({ name, price, spicy = false, children }: MenuItemProps) {
  return (
    <li>
      <h3>{name}{spicy ? <span className="spicy">حار</span> : null}</h3>
      <strong>{price === undefined ? 'اسأل الجرسون' : price + ' جنيه'}</strong>
      <p>{children}</p>
    </li>
  )
}
//// App.css
.menu { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #2c2f1d; background: #f7f6ea; max-width: 620px; margin: 0 auto; }
.menu h1, .menu h2, .menu h3, .menu p, .menu ul { margin: 0; padding: 0; }
.menu header { background: #56642b; color: #fbfae9; text-align: center; padding: 26px 20px; }
.menu h1 { font-size: 30px; }
.menu section { padding: 22px 24px 8px; }
.menu h2 { font-size: 21px; color: #56642b; border-bottom: 2px solid #56642b; padding-bottom: 6px; }
.menu li { list-style: none; display: grid; grid-template-columns: 1fr auto; gap: 2px 14px; padding: 12px 0; border-bottom: 1px dotted #b9b78f; }
.menu h3 { font-size: 17px; }
.menu li p { grid-column: 1 / -1; color: #62654a; }
.spicy { background: #a8361f; color: #fff; border-radius: 99px; font-size: 12px; font-weight: 400; padding: 1px 10px; margin-inline-start: 8px; }
~~~

**اخترنا التقسيم ده ليه:**

| في الصفحة | بقى | السبب |
|---|---|---|
| الصنف | [[MenuItem]] | بيتكرر، وبيتغير فيه الاسم والسعر و «حار»: props |
| الفطار والغدا | [[MenuSection]] | إطار، واللي جواه أي أصناف: [[children]] |
| الرأس والصفحة | [[MenuPage]] | مرة واحدة، بس بيفضّي [[App]] عشان تبقى فهرس |

- صنف جديد بقى سطر واحد: [[<MenuItem name="ملوخية" price={70}>ومعاها رز.</MenuItem>]].
- **إمتى ده زيادة عن اللزوم؟** لو الصفحة مش هتتغير وفيها ٤ أصناف، الـ HTML الأصلي أخف بـ ٦٨ كيلوبايت من React. التحويل تمرين، وبيبقى مكسب لما المنيو يكبر أو يتغير من لوحة.
- **الغلطات في التحويل:** [[class]] في كل سطر، و [[<br>]] و [[<img>]] من غير قفلة، ومسافات بين عناصر على سطرين بتختفي (استخدم [[{' '}]] أو margin).

**اتقاس إزاي:** على 390 و 900 مفيش scroll أفقي، و [[tsc]] نضيف، والتباين فوق 4.5.` }
      ],
      items: [
        {
          cmd: "مقدمة React والـ Components",
          title: "React بتعمل إيه، والـ component والـ JSX شكلهم إيه من الصفر؟",
          learn: R`React بتشيل عنك إيه بالظبط، وإزاي تكتب component وتستخدمه كذا مرة، وليه اسمه بحرف كبير، وليه مينفعش يتعرّف جوه component تاني.`,
          out: R`صفحة فيها component مكتوب مرة ومعروض مرتين، وكارت بيتغيّر فيه الاسم في ٣ أماكن من غير ولا سطر DOM بإيدك.`,
          pre: [{ to: "js/textContent و classList", why: R`أول مثال بيعدّل الـ DOM بالطريقة دي، عشان نقارن` }],
          desc: R`[[React]] مكتبة JavaScript لبناء واجهات المستخدم. من غيرها، لما داتا تتغير في الصفحة انت اللي بتدوّر على العنصر ([[document.querySelector]]) وتعدّله بإيدك ([[textContent]] و [[classList]])، ومع كل feature الكود ده بيكبر ويتلخبط. في React انت بتوصف الشاشة شكلها إيه، ولما الداتا تتغير React هي اللي بتعدّل الـ DOM. (الفكرة دي بالتفصيل في درس «UI = f(state)».)

الـ component هو حجر البناء: دالة JavaScript عادية اسمها بيبدأ بحرف كبير، وبترجّع شكل حتة من الشاشة. بتعمل component للزرار، وواحد للـ navbar، وواحد لكارت العيادة، وتستخدم كل واحد كذا مرة.

والشكل اللي الـ component بيرجّعه مكتوب بـ [[JSX]]: كلام شبه HTML جوه JavaScript. الرموز الجديدة فيه:
• [[<h1>...</h1>]] جوه [[return]]: ده مش string، ده JSX. أدوات زي Vite بتحوّله لـ JavaScript عادي قبل ما يوصل للمتصفح.
• [[{userName}]]: الأقواس المعقوفة جوه JSX معناها «حط هنا قيمة JavaScript». من غيرها هيطبع كلمة userName نفسها.
• [[<WelcomeBanner />]]: كده بتستخدم component جوه component، كأنه tag. و [[/>]] معناها إن الـ tag قافل نفسه (ملوش محتوى). في JSX أي tag لازم يتقفل.
• [[return (...)]]: لو الـ JSX أكتر من سطر بتحطه بين قوسين.
• [[export default]]: بتطلّع الـ component من الملف عشان ملف تاني يستخدمه.

قواعد JSX كاملة ([[className]] بدل [[class]] وغيرها) في درس «JSX»، وإزاي تبعت داتا لـ component في درس «props».`,
          example: R`// component: دالة اسمها بحرف كبير بترجّع JSX
function WelcomeBanner() {
  const userName = "عبد الرحمن";
  return <h1>أهلًا يا {userName}!</h1>;
}

// App بيستخدم WelcomeBanner كأنه tag، ومرتين
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}`,
          try: R`مش محتاج تسطّب حاجة دلوقتي: في الشرح تحت صندوق فيه المثال ده شغال، ودوس «عدّل وجرّب». غيّر الاسم في [[userName]]، وبعدين امسح الأقواس من [[{userName}]] (خليها [[userName]] بس)، وآخر حاجة غيّر اسم الدالة لـ [[welcomeBanner]] بحرف صغير في الأماكن التلاتة. قبل كل تعديل قول هيحصل إيه.`,
          flag: "script",
          deep: {
            why: R`لما الشاشة تبقى components صغيرة، كل واحد ليه ملف ووظيفة واحدة، تقدر تعدّل كارت العيادة من غير ما تخاف تبوّظ الـ navbar، وتستخدم نفس الزرار في ١٠ صفحات. ودي نفس الطريقة اللي Next.js و React Native شغالين بيها، فاللي هتتعلمه هنا هينفعك هناك.`,
            how: R`المتصفح مبيفهمش JSX. Vite (أو أي أداة build) بيحوّل [[<h1>أهلًا يا {userName}!</h1>]] لنداء دالة عادي بيرجّع object بيوصف العنصر. React بتنادي الـ component، وتاخد الـ objects دي، وتعمل منها عناصر DOM حقيقية في الصفحة. ولما الداتا تتغير بتنادي الـ component تاني وتقارن الناتج الجديد بالقديم، وتعدّل في الـ DOM الحتت اللي اتغيرت بس.

الحرف الكبير مش ذوق: JSX بيعتبر [[<main>]] (حرف صغير) عنصر HTML، و [[<WelcomeBanner />]] (حرف كبير) component بيدوّر عليه في الكود.

و React بتعرف الـ component من **الدالة نفسها**. عشان كده لو الدالة بتتعمل من جديد مع كل رسم (متعرّفة جوه component تاني)، React بتشوفها component جديد كل مرة، وترمي القديم باللي فيه.`,
            when: R`أي واجهة فيها تفاعل وحالات كتير: لوحة تحكم، أو حجز مواعيد، أو تطبيق فيه فورم وفلاتر. لصفحة ثابتة فيها كلام وصور بس، HTML و CSS كفاية. ومش لازم الموقع كله: ينفع React تمسك حتة واحدة في صفحة موجودة (درس «createRoot»).`,
            mistakes: R`تسمّي الـ component بحرف صغير ([[welcomeBanner]])، فـ JSX يعتبره tag HTML مش موجود ومش بيظهر حاجة. تنسى الأقواس حوالين المتغير فيتطبع اسمه. تنسى تقفل الـ tag ([[<WelcomeBanner>]] من غير [[/>]]) فيطلعلك error. تكتب [[return]] في سطر والـ JSX في السطر اللي بعده من غير قوسين: JavaScript بيعتبر الـ return خلصت ويرجّع [[undefined]]. وتعرّف component جوه component، فاللي المستخدم كتبه في الخانات يضيع مع كل رسم.`
          },
          teach: R`## المشكلة: اسم واحد مكتوب في ٣ أماكن

كارت دكتور في تطبيق حجز. اسم الدكتور ظاهر في العنوان وفي الزرار وفي سطر تحتهم. موظف الاستقبال غيّر الدكتور، فلازم التلاتة يتغيروا. بـ JavaScript العادي انت اللي بتوصل لكل مكان وتعدّله:

~~~live 210 بـ JavaScript عادي: دوس «غيّر الدكتور»
<style>
  .card { border: 1px solid #0b7a6f; border-radius: 12px; padding: 14px; max-width: 320px; }
  .card h2 { margin: 0 0 6px; font-size: 20px; }
</style>
<div class="card">
  <h2 id="title">د. سلمى</h2>
  <p id="line">أقرب ميعاد مع د. سلمى بكرة ٥ مساءً</p>
  <button id="book">احجز مع د. سلمى</button>
</div>
<p><button id="change">غيّر الدكتور</button></p>
<script>
  function show(name) {
    document.querySelector('#title').textContent = name;
    document.querySelector('#line').textContent = 'أقرب ميعاد مع ' + name + ' بكرة ٥ مساءً';
    document.querySelector('#book').textContent = 'احجز مع ' + name;
  }
  document.querySelector('#change').onclick = () => show('د. كريم');
</script>
~~~

٣ أماكن، يعني **٣ سطور تعديل** في [[show]]. افتح «عدّل وجرّب» وامسح السطر الأخير منهم، ودوس الزرار: العنوان بقى د. كريم والزرار لسه «احجز مع د. سلمى». مفيش error، والشاشة بتكذب. وكل مكان جديد بيظهر فيه الاسم معناه سطر جديد لازم تفتكره.

نفس الكارت بـ React. ركّز في [[DoctorCard]] بس: الاسم متغير، ومحطوط في مكانه في التلات أماكن.

~~~react 230 بـ React: دوس «غيّر الدكتور» main.tsx
import { createRoot } from 'react-dom/client';
import './card.css';

let name = 'د. سلمى';

function DoctorCard() {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>أقرب ميعاد مع {name} بكرة ٥ مساءً</p>
      <button>احجز مع {name}</button>
      <p><button onClick={change}>غيّر الدكتور</button></p>
    </div>
  );
}

// التلات سطور دول «توصيلة» مؤقتة عشان التجربة، مش اللي هتكتبه في شغلك
const root = createRoot(document.getElementById('root')!);
function draw() { root.render(<DoctorCard />); }
function change() { name = 'د. كريم'; draw(); }

draw();
//// card.css
.card { border: 1px solid #0b7a6f; border-radius: 12px; padding: 14px; max-width: 320px; }
.card h2 { margin: 0 0 6px; font-size: 20px; }
~~~

| | JavaScript عادي | React |
|---|---|---|
| الاسم مكتوب كام مرة في وصف الشاشة؟ | ٣ | ٣ |
| سطور تعديل الـ DOM اللي كتبتها بإيدك | ٣ | ٠ |
| لو زوّدت مكان رابع فيه الاسم | تزوّد سطر في [[show]]، ولو نسيته الشاشة تكذب | تكتب [[{name}]] في مكانه وخلاص |

في الأول بتكتب **خطوات** («هات العنصر ده وغيّر نصه»). وفي React بتكتب **وصف** («العنوان فيه الاسم»)، ولما قلنا لها ترسم تاني هي اللي قارنت وعدّلت الأماكن اللي اتغيرت.

> [[createRoot]] و [[root.render]] هما اللي بيقولوا لـ React ترسم فين، وشرحهم في درس «createRoot». وفي الشغل مش هتنادي [[draw]] بإيدك: لما الداتا تبقى state، React بترسم لوحدها (درس «useState»).

---

## ١. الـ component: حتة من الشاشة ليها اسم

HTML بيديك عناصر جاهزة: [[<h1>]] و [[<button>]] و [[<article>]]. React بتخليك تعمل عناصرك انت: [[<DoctorCard />]] و [[<SearchBar />]] و [[<Footer />]]، وكل واحد جواه الـ HTML بتاعه وشكله وسلوكه. وبعدين تركّبهم في صفحة زي ما بتركّب عناصر HTML:

~~~jsx شكل صفحة كاملة (وصف، مش كود هنشغّله)
<PageLayout>
  <Header>
    <SearchBar />
  </Header>
  <DoctorList />
  <Footer />
</PageLayout>
~~~

كل component بتكتبه مرة، وتستخدمه في أي صفحة وأي عدد مرات. ومفيش سحر تحت: في الآخر كلهم بيطلّعوا نفس عناصر HTML اللي تعرفها.

---

## ٢. تعرّف component: [[WelcomeBanner]] سطر سطر

ده المثال اللي فوق شغال. عدّل فيه وانت بتقرا:

~~~react 170 App.tsx
// component: دالة اسمها بحرف كبير بترجّع JSX
function WelcomeBanner() {
  const userName = "عبد الرحمن";
  return <h1>أهلًا يا {userName}!</h1>;
}

// App بيستخدم WelcomeBanner كأنه tag، ومرتين
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}
~~~

### [[function WelcomeBanner()]]

دالة JavaScript عادية جدًا، مفيش فيها أي حاجة خاصة بـ React غير حاجتين:

- **اسمها بيبدأ بحرف كبير** ([[W]]). ده مش ذوق، ده اللي بيخلي React تعرف إنها component مش عنصر HTML (هنجرّب ده تحت).
- **بترجّع JSX**: وصف لحتة من الشاشة.

القوسين [[()]] فاضيين لأن الـ component ده مش بياخد مدخلات. لما يبقى ليه مدخلات اسمها props (درس «props»).

### [[const userName = "عبد الرحمن";]]

متغير عادي جوه الدالة. أي JavaScript ينفع يتكتب هنا قبل الـ [[return]]: حسابات، أو شروط، أو نداء دوال.

### [[return <h1>أهلًا يا {userName}!</h1>;]]

ده أهم سطر. اللي بعد [[return]] **مش string** (مفيش علامات تنصيص)، ده JSX: كلام شكله HTML جوه ملف JavaScript.

| الحتة | معناها |
|---|---|
| [[<h1>]] ... [[</h1>]] | عنصر HTML عادي: عنوان كبير |
| [[أهلًا يا ]] | نص ثابت بيتكتب زي ما هو |
| [[{userName}]] | الأقواس المعقوفة معناها «هنا قيمة JavaScript»، فبيتحط مكانها «عبد الرحمن» |
| [[!]] | نص ثابت تاني |

---

## ٣. تستخدم component: [[App]]

~~~jsx src/App.tsx
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}
~~~

- [[export default]]: كلام JavaScript مش React. [[export]] يعني «طلّع الدالة دي برا الملف»، و [[default]] يعني «دي الحاجة الأساسية فيه»، فاللي بيستوردها يكتب [[import App from './App']]. (التفاصيل والنوع التاني في درس «ملفات الـ components».)
- [[return (]]: الـ JSX هنا كذا سطر، فبيتحط بين قوسين. من غيرهم، لو كتبت [[return]] لوحدها في سطر، JavaScript بيحط [[;]] لوحده بعدها، والسطور اللي تحت بتتساب والدالة ترجّع [[undefined]].
- [[<main>]]: حرف صغير، يعني عنصر HTML حقيقي. شغلته يلم اللي جواه، لأن الـ [[return]] بيرجّع حاجة واحدة.
- [[<WelcomeBanner />]]: حرف كبير، يعني «نادي الـ component اللي اسمه كده وحط اللي بيرجّعه هنا». و [[/>]] معناها إن الـ tag قافل نفسه، لأن ملوش محتوى بين فتحة وقفلة.
- السطر المكرر: كل [[<WelcomeBanner />]] نسخة مستقلة. React بتنادي الدالة مرة لكل واحدة.

[[App]] هنا اسمه **الأب** (parent)، وكل [[WelcomeBanner]] **ابن** (child). هتشوف الكلمتين دول في كل الكورس.

### المتصفح شايف إيه؟

ده الـ HTML اللي React حطته في الصفحة (من Chrome 159):

~~~text الناتج
<main><h1>أهلًا يا عبد الرحمن!</h1><h1>أهلًا يا عبد الرحمن!</h1></main>
~~~

[[WelcomeBanner]] نفسه مش موجود. الـ component اختفى وفضل اللي رجّعه بس. المتصفح عمره ما سمع عن [[WelcomeBanner]].

---

## ٤. JSX بيتحوّل لإيه؟

المتصفح مبيفهمش JSX. أداة الـ build بتحوّله لـ JavaScript عادي قبل ما تبعته. ده نفس المثال بعد التحويل (طلّعناه بـ TypeScript بإعداد [[jsx: "react-jsx"]]، نفس إعداد قالب Vite، ورجّعنا أكواد الحروف العربي عربي عشان تتقري):

~~~text الناتج بعد التحويل
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
function WelcomeBanner() {
    const userName = "عبد الرحمن";
    return _jsxs("h1", { children: ["أهلًا يا ", userName, "!"] });
}
export default function App() {
    return (_jsxs("main", { children: [_jsx(WelcomeBanner, {}), _jsx(WelcomeBanner, {})] }));
}
~~~

- [[<h1>]] بقت [[_jsxs("h1", ...)]]: **string** فيه اسم العنصر.
- [[<WelcomeBanner />]] بقت [[_jsx(WelcomeBanner, {})]]: **الدالة نفسها** من غير علامات تنصيص.

ده بالظبط سبب الحرف الكبير: الصغير بيتحوّل لاسم عنصر HTML، والكبير بيتحوّل لمتغير بيتدوّر عليه في الكود. والدوال [[jsx]] و [[jsxs]] بيرجّعوا objects بتوصف الشاشة، و React بتعمل منها عناصر DOM.

---

## ٥. اكتب الاسم بحرف صغير وشوف

**توقّع الأول:** الصندوق ده فيه نفس الـ component مرتين، مرة باسم صحيح ومرة بحرف صغير. كام كارت هيظهر؟

~~~react 130 App.jsx
function WelcomeBanner() {
  return <h2>أهلًا يا عبد الرحمن!</h2>;
}

export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <welcomeBanner />
    </main>
  );
}
~~~

واحد بس، والـ Console تحته بيقول ليه. ده اللي في الصفحة وده الكلام:

~~~text الـ DOM (Chrome 159)
<main><h2>أهلًا يا عبد الرحمن!</h2><welcomebanner></welcomebanner></main>
~~~

~~~text الـ Console
<welcomeBanner /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.
The tag <welcomeBanner> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.
~~~

React اعتبرته عنصر HTML اسمه [[welcomebanner]]، والمتصفح عمله عنصر فاضي مبيظهرش حاجة. و [[PascalCase]] يعني كل كلمة في الاسم أولها حرف كبير. وفي مشروع TypeScript، المحرر و [[npm run build]] بيرفضوه قبل ما تفتح الصفحة:

~~~text tsc
error TS2339: Property 'welcomeBanner' does not exist on type 'JSX.IntrinsicElements'.
~~~

[[IntrinsicElements]] هي لستة عناصر HTML اللي TypeScript يعرفها، والاسم ده مش فيها.

---

## ٦. كذا component في ملف واحد، بس مش جوه بعض

ينفع تحط كذا component في نفس الملف، زي [[WelcomeBanner]] و [[App]] فوق. ده مريح لما يبقوا صغيرين أو تبع بعض، ولما الملف يزحم بتنقل الواحد لملفه (درس «ملفات الـ components»). اللي **ممنوع** إنك تكتب تعريف component **جوه** component تاني.

جرّب بنفسك: الصندوق بيرسم [[App]] من جديد كل ٣ ثواني. اكتب كلمتين في الخانة الأولى واستنى، وبعدين اكتب في التانية واستنى.

~~~react 230 اكتب في الخانتين واستنى main.tsx
import { createRoot } from 'react-dom/client';

// صح: متعرّف برّه
function NoteOutside() {
  return <p>متعرّف برّه: <input /></p>;
}

let seconds = 0;

function App() {
  // غلط: متعرّف جوه App
  function NoteInside() {
    return <p>متعرّف جوه: <input /></p>;
  }

  return (
    <main>
      <p>فات {seconds} ثانية</p>
      <NoteOutside />
      <NoteInside />
    </main>
  );
}

const root = createRoot(document.getElementById('root')!);
function draw() { root.render(<App />); }
draw();
setInterval(() => { seconds += 3; draw(); }, 3000);   // كل ٣ ثواني ارسم App تاني
~~~

الخانة الأولى كلامها فاضل. التانية بتفضى كل ٣ ثواني، ولو كنت بتكتب فيها المؤشر بيخرج منها.

**ليه؟** كل مرة [[App]] بتتنادى، سطر [[function NoteInside()]] بيعمل **دالة جديدة**. و React بتعرف الـ component من الدالة نفسها، فبتقول «ده component غير اللي كان هنا»، وترمي القديم بالـ [[<input>]] اللي فيه، وتعمل واحد جديد فاضي. أما [[NoteOutside]] فدالة واحدة اتعملت مرة، فـ React عارفة إنه هو هو.

ومن غير state ولا خانات الغلطة مبتبانش، فمتستناش تشوفها: الـ linter بيمسكها لوحده (درس «VS Code و ESLint و DevTools»). ولو الابن محتاج داتا من الأب، ابعتها له props بدل ما تعرّفه جواه.

---

## ٧. components من أول الصفحة لآخرها

- **الـ root component:** أي تطبيق React بيبدأ من component واحد في الأول، غالبًا [[App]]، وكل الباقي جواه. أدوات زي Vite بتعمله لك مع المشروع.
- **مش للحاجات المتكررة بس.** الزرار component، والـ sidebar component، والصفحة كلها component، حتى لو بتتستخدم مرة واحدة. الفايدة تنظيم الكود مش إعادة الاستخدام بس.
- **الـ frameworks بتزوّد خطوة.** في المشروع اللي هتعمله الدرس الجاي، الـ HTML اللي بيوصل فاضي و React بتملاه بعد ما الـ JavaScript يتحمّل. framework زي Next.js بيعمل الـ HTML من الـ components قبل كده، فالكلام بيبان قبل ما الـ JavaScript يوصل (درس «SSR و hydration»).
- **ومش لازم الموقع كله.** مواقع كتير بتستخدم React في حتت من صفحة HTML موجودة، وساعتها فيه كذا root component بدل واحد (درس «createRoot»).

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| component | دالة اسمها بحرف كبير بترجّع JSX |
| [[<h1>...</h1>]] في [[return]] | JSX، مش string. بيتحوّل لنداء [[jsx("h1", ...)]] |
| [[{userName}]] | حط قيمة JavaScript هنا |
| [[<WelcomeBanner />]] | استخدم component، و [[/>]] قفلة الـ tag |
| حرف صغير | عنصر HTML. حرف كبير: component |
| تعريف component | برّه أي component تاني، على أول السطر في الملف |`,
          lines: [
            R`بيعرّف component اسمه [[WelcomeBanner]]: دالة JavaScript عادية بترجّع شكل حتة من الشاشة. اسمه لازم يبدأ بحرف كبير، لأن React بتعتبر أي tag بحرف صغير عنصر HTML، فـ [[<welcomeBanner />]] هيترسم tag غريب فاضي بدل ما الدالة تتنادى.`,
            R`متغير عادي جوه الدالة، بيتعمل من جديد كل مرة React تنادي الـ component. أي JavaScript ينفع يتكتب هنا قبل الـ [[return]]: حسابات، شروط، تجهيز بيانات.`,
            R`الـ component بيرجّع JSX: شكل شبه HTML مكتوب جوه JavaScript. الأقواس [[{userName}]] معناها «حط قيمة المتغير هنا»، فيظهر «أهلًا يا عبد الرحمن!». من غير الأقواس هتظهر كلمة userName نفسها كنص.`,
            R`قفلة دالة [[WelcomeBanner]].`,
            R`[[App]] هو الـ component الأساسي (الجذر) اللي ملف [[main.tsx]] بيرسمه في الصفحة، وكل الباقي بيتحط جواه. [[export default]] بتخلي ملف تاني يعمله import من غير أقواس: [[import App from './App']].`,
            R`القوس بعد [[return]] عشان الـ JSX أكتر من سطر. من غيره، لو الـ JSX بدأ في السطر اللي بعد [[return]]، JavaScript هتحط [[;]] لوحدها بعد [[return]] والدالة هترجّع [[undefined]] ومش هيظهر حاجة.`,
            R`عنصر HTML عادي (حرف صغير، فـ React بترسمه [[<main>]] في الـ DOM زي ما هو). الـ component بيرجّع حاجة واحدة من بره، فـ [[main]] شايل الاتنين اللي جواه.`,
            R`هنا بنستخدم الـ component كأنه tag: React بتنادي دالة [[WelcomeBanner]] وتحط اللي رجّعته مكانه. الـ [[/>]] معناها إن الـ tag قافل نفسه لأن مفيش حاجة جواه، و JSX بتشترط إن كل tag يتقفل.`,
            R`نفس الـ component مرة تانية: React بتناديه تاني وتعمل نسخة مستقلة. ده معنى إعادة الاستخدام: تكتب مرة وتستخدم في أي مكان.`,
            R`قفلة الـ [[main]]: كل اللي بين الفتحة والقفلة بقى جواه.`,
            R`قفلة قوس الـ JSX اللي اتفتح بعد [[return]]، والـ [[;]] بتنهي جملة الـ return.`,
            R`قفلة دالة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الصفحة دي فيها كام [[<li>]]، وكام مرة دالة [[Slot]] بتتنادى؟ اكتب الرقمين، وبعدين شغّلها. (من قسم ٣ في الشرح)

~~~jsx
function Slot() {
  return <li>ميعاد فاضي</li>;
}
function Day() {
  return <ul><Slot /><Slot /></ul>;
}
export default function App() {
  return <main><Day /><Day /><Slot /></main>;
}
~~~`,
              done: R`كتبت رقم لكل سؤال قبل ما تشوف، وعرفت تتبّع الشجرة من [[App]] لتحت.`,
              sol: R`**٥ [[<li>]]، و [[Slot]] اتنادت ٥ مرات.** كل [[<Day />]] جواها ٢ [[Slot]]، و [[Day]] مستخدمة مرتين (٤)، وفيه [[Slot]] خامسة لوحدها في [[App]].

~~~react 170 عدّ السطور في الـ Console App.jsx
function Slot() {
  console.log('Slot');
  return <li>ميعاد فاضي</li>;
}
function Day() {
  console.log('Day');
  return <ul><Slot /><Slot /></ul>;
}
export default function App() {
  return <main><Day /><Day /><Slot /></main>;
}
~~~

~~~text الـ Console
Day
Slot
Slot
Day
Slot
Slot
Slot
~~~

- الترتيب بيقولك React ماشية إزاي: بتنادي [[Day]] الأولى، وبعدها اللي جواها، وبعدين اللي بعدها.
- **الغلطة الشائعة:** تعدّ [[<Slot />]] المكتوبة في الكود (٣) بدل اللي بتترسم (٥).
- في مشروعك هتشوف كل سطر مرتين، لأن [[main.tsx]] في قالب Vite فيه [[<StrictMode>]]: فحص للتطوير بس بينادي كل component مرتين (درس «pure components»).` },
            { lvl: "سريع", t: R`**ابني:** اكتب component اسمه [[EmptyDay]] بيرجّع [[<p>]] فيها «مفيش مواعيد النهارده»، واستخدمه جوه [[App]] **تلات مرات**: يوم الحد والاتنين والتلات. (من قسم ٢ و ٣)`,
              done: R`الشروط كلها ✓، والجملة مكتوبة في الكود مرة واحدة بس.`,
              work: { react: true, h: 220, file: "App.tsx",
                start: R`export default function App() {
  return (
    <main>
      <h3>الحد</h3>
      <h3>الاتنين</h3>
      <h3>التلات</h3>
    </main>
  );
}`,
                checks: [
                  { say: R`فيه component اسمه [[EmptyDay]] واترسم ٣ مرات`, run: R`return renders('EmptyDay') === 3` },
                  { say: R`الجملة ظاهرة ٣ مرات`, run: R`return $$('main p').filter(p => p.textContent.includes('مفيش مواعيد')).length === 3` },
                  { say: R`وكل واحدة تحت عنوان اليوم بتاعها`, run: R`return $$('h3').length === 3 && $$('h3').every(h => h.nextElementSibling && h.nextElementSibling.tagName === 'P')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return logs('error').length === 0` }
                ] },
              sol: R`~~~react 220 App.tsx
function EmptyDay() {
  return <p>مفيش مواعيد النهارده</p>;
}

export default function App() {
  return (
    <main>
      <h3>الحد</h3>
      <EmptyDay />
      <h3>الاتنين</h3>
      <EmptyDay />
      <h3>التلات</h3>
      <EmptyDay />
    </main>
  );
}
~~~

- [[EmptyDay]] متعرّف **برّه** [[App]]، والجملة مكتوبة فيه مرة واحدة. عايز تغيّرها لـ «اليوم فاضي»؟ سطر واحد والتلات أيام يتغيروا.
- **الغلطة الشائعة:** تنسخ [[<p>]] تلات مرات. الشكل واحد، بس الشرط الأول بيقع لأن مفيش component. ولو كتبته [[<emptyDay />]] مش هيظهر حاجة (قسم ٥).` },
            { lvl: "تطبيق", t: R`**صلّح الكود البايظ:** زرار الحجز مش ظاهر، ومفيش غير العنوان. فيه غلطتين: واحدة هتلاقيها في الـ Console، والتانية JavaScript ساكت عليها. (من قسم ٣ و ٥)`,
              done: R`الزرار ظاهر في الصفحة، والـ Console فاضي.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`function bookButton() {
  return
    <button>احجز دورك</button>;
}

export default function App() {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <bookButton />
    </main>
  );
}`,
                checks: [
                  { say: R`زرار «احجز دورك» ظاهر`, run: R`return $$('main button').some(b => b.textContent.trim() === 'احجز دورك')` },
                  { say: R`الزرار جاي من component اسمه [[BookButton]]`, run: R`return renders('BookButton') === 1` },
                  { say: R`مفيش [[<bookbutton>]] في الصفحة`, run: R`return !$('bookbutton')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return logs('error').length === 0` }
                ] },
              sol: R`~~~react 160 App.jsx
function BookButton() {
  return <button>احجز دورك</button>;
}

export default function App() {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <BookButton />
    </main>
  );
}
~~~

- **الأولى: الحرف الصغير.** [[<bookButton />]] بقى عنصر HTML فاضي، والـ Console قالها: [[start its name with an uppercase letter]]. لازم تتغيّر في التعريف وفي الاستخدام.
- **التانية: [[return]] لوحدها في سطر.** JavaScript بيحط [[;]] بعدها، فالدالة بترجّع [[undefined]]، و React بترسم للـ [[undefined]] ولا حاجة ومن غير أي رسالة. دي كانت مستخبية ورا الأولى: لو صلّحت الحرف بس، الزرار برضه مش هيظهر. الحل إن الـ JSX يبدأ في نفس سطر [[return]]، أو [[return (]] وبعدها السطور.` },
            { lvl: "تطبيق", t: R`**صلّح:** خانة «ملاحظات للدكتور» بتفضى لوحدها كل ثانية وانت بتكتب، مع إن محدش لمسها. شغّلها واكتب، ولاقي السبب وصلّحه من غير ما تلمس آخر ٣ سطور. (من قسم ٦)`,
              done: R`تكتب في الخانة وتستنى، والكلام بيفضل والعدّاد بيكمّل.`,
              work: { react: true, h: 170, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

let waiting = 0;

function App() {
  function NotesBox() {
    return <p>ملاحظات للدكتور: <input /></p>;
  }
  return (
    <main>
      <p id="wait">مستني من {waiting} ثانية</p>
      <NotesBox />
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);`,
                checks: [
                  { say: R`الكلام اللي في الخانة فاضل بعد رسمة تانية`, run: R`await type('input', 'حساسية بنسلين'); await wait(1300); return !!$('input') && $('input').value === 'حساسية بنسلين'` },
                  { say: R`الخانة هي نفس العنصر، مش واحد جديد`, run: R`const a = $('input'); await wait(1300); return !!a && a === $('input')` },
                  { say: R`العدّاد لسه بيزيد`, run: R`const a = text('#wait'); await wait(1300); return text('#wait') !== a` },
                  { say: R`لسه فيه component اسمه [[NotesBox]]`, run: R`return renders('NotesBox') === 1` }
                ] },
              sol: R`~~~react 170 main.jsx
import { createRoot } from 'react-dom/client';

let waiting = 0;

function NotesBox() {
  return <p>ملاحظات للدكتور: <input /></p>;
}

function App() {
  return (
    <main>
      <p id="wait">مستني من {waiting} ثانية</p>
      <NotesBox />
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);
~~~

- التعريف اتنقل برّه [[App]]. دلوقتي [[NotesBox]] دالة واحدة طول عمر الصفحة، فـ React بتلاقي نفس الـ component في نفس المكان وتسيب الـ [[<input>]] في حاله.
- الشرط التاني بيمسك الـ [[<input>]] قبل الرسمة وبعدها ويقارنهم: في الكود البايظ كانوا عنصرين مختلفين.
- **حل بيخبّي المشكلة:** تشيل [[NotesBox]] وتكتب الـ [[<p>]] جوه [[App]] على طول. الكلام هيفضل، بس خسرت الـ component. لو محتاجه في مكانين هترجع لنفس الغلطة، وعشان كده فيه شرط عليه.` },
            { lvl: "تطبيق", t: R`**refactor:** الصفحة شغالة بس كلها في دالة واحدة. قسّمها من غير ما الشكل يتغيّر: [[PageHeader]] فيه العنوان، و [[ClinicCard]] فيه الكارت (مستخدم مرتين)، و [[PageFooter]] فيه آخر سطر. (من قسم ٦ و ٧)`,
              done: R`[[App]] بقى ٤ سطور بتتقري زي فهرس، والصفحة زي ما هي بالظبط.`,
              work: { react: true, h: 260, file: "App.tsx",
                start: R`export default function App() {
  return (
    <main>
      <header><h2>دورك</h2><p>احجز وانت في البيت</p></header>
      <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>
      <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>
      <footer>مفتوح من السبت للخميس</footer>
    </main>
  );
}`,
                checks: [
                  { say: R`[[PageHeader]] و [[PageFooter]] اترسموا مرة، و [[ClinicCard]] مرتين`, run: R`return renders('PageHeader') === 1 && renders('PageFooter') === 1 && renders('ClinicCard') === 2` },
                  { say: R`الصفحة نفس العناصر بنفس الترتيب`, run: R`return [...$('main').children].map(e => e.tagName).join() === 'HEADER,SECTION,SECTION,FOOTER'` },
                  { say: R`التعريفات برّه [[App]] مش جواها`, run: R`const m = src.match(/function App\([^]*?\n\}/); return !!m && !/function (?!App)[A-Z]|const [A-Z]\w* =/.test(m[0])` },
                  { say: R`ونفس الكلام`, run: R`return text('main').replace(/\s+/g, '') === 'دورك احجز وانت في البيت عيادة النخيل أقرب ميعاد: بكرة عيادة النخيل أقرب ميعاد: بكرة مفتوح من السبت للخميس'.replace(/\s+/g, '')` }
                ] },
              sol: R`~~~react 260 App.tsx
function PageHeader() {
  return <header><h2>دورك</h2><p>احجز وانت في البيت</p></header>;
}

function ClinicCard() {
  return <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>;
}

function PageFooter() {
  return <footer>مفتوح من السبت للخميس</footer>;
}

export default function App() {
  return (
    <main>
      <PageHeader />
      <ClinicCard />
      <ClinicCard />
      <PageFooter />
    </main>
  );
}
~~~

- [[PageHeader]] و [[PageFooter]] مستخدمين مرة واحدة، وبرضه يستاهلوا: [[App]] بقى بيقول الصفحة فيها إيه، والتفاصيل في مكانها.
- الـ HTML اللي طلع هو هو، لأن الـ components مبتسيبش أثر في الصفحة (قسم ٣).
- الكارتين لسه نفس الكلام بالظبط. عشان كل واحد ياخد عيادة مختلفة محتاج تبعتله داتا: ده درس «props».` },
            { lvl: "تحدي", t: R`**اشرحها:** زميلك بيقول «React بتعمل نفس اللي [[textContent]] بتعمله، يبقى ليه أتعلمها؟». رد عليه في ٣ أو ٤ جمل بمثال من شغلكم: رقم «عدد المستنيين» ظاهر في عنوان الصفحة وفي الجنب وفي زرار. (من قسم «المشكلة»)`,
              done: R`ردّك فيه الفرق بين «خطوات» و «وصف»، ومثال على الغلطة الصامتة، ومقلتش إن React أسرع.`,
              sol: R`إجابة نموذجية:

> الاتنين في الآخر بيعدّلوا نفس الـ DOM. الفرق مين بيفتكر. مع [[textContent]] كل مرة حد يدخل أو يخرج من الطابور لازم أكتب ٣ سطور تعديل، ولو بعد شهر زوّدنا الرقم في مكان رابع ونسينا سطره، الصفحة هتعرض رقمين مختلفين ومفيش error يقولنا. مع React بكتب الشاشة مرة واحدة كوصف: هنا الرقم، وهنا الرقم. لما الرقم يتغير React بتقارن وتعدّل الأماكن دي هي.

- **ليه من غير «أسرع»؟** React بتعمل شغل زيادة (تنادي الـ components وتقارن) قبل ما تعدّل. سطر [[textContent]] واحد مكتوب صح أسرع منها. الفايدة إن الكود مبيتلخبطش لما الشاشة تكبر.
- **وإمتى زميلك عنده حق؟** صفحة فيها رقم واحد بيتغيّر في مكان واحد: سطر JavaScript كفاية (درس «إمتى framework غلط: الحجم والصيانة والـ accessibility» في كورس JavaScript).` }
          ],
          sol: R`على الصفحة هتلاقي سطرين بخط عنوان كبير، الاتنين: «أهلًا يا عبد الرحمن!».

لما تغيّر الاسم: السطرين بيتغيروا مع بعض، لأن الاسم مكتوب مرة واحدة.

لما تمسح الأقواس: السطرين بيبقوا «أهلًا يا userName!»، الكلمة نفسها مش قيمتها.

لما تغيّر الاسم لـ [[welcomeBanner]] بحرف صغير: السطرين بيختفوا، والـ Console تحت الصندوق فيه تحذير من React إن الـ tag ده مش معروف، ولو قصدك component يبدأ بحرف كبير. React اعتبره عنصر HTML مش component. رجّع الحرف الكبير.

لما تعمل نفس الكلام في مشروع على جهازك (الدرس الجاي) هتلاقي حاجتين زيادة: خط أحمر في VS Code تحت الـ tag لأن TypeScript مش لاقي عنصر HTML بالاسم ده، وممكن الخط يطلع متوسّط أو بلون غريب من ملفات CSS اللي جاية مع القالب.`,
          ref: [{ t: "React: Your First Component", url: "https://react.dev/learn/your-first-component" }, { t: "React: Preserving and Resetting State (components nested in components)", url: "https://react.dev/learn/preserving-and-resetting-state#different-components-at-the-same-position-reset-state" }, { t: "React: Components and Hooks must be pure", url: "https://react.dev/reference/rules/components-and-hooks-must-be-pure" }]
        },
        {
          cmd: "npm create vite",
          title: "ابدأ مشروع جديد وافهم ملفاته",
          learn: R`تعمل مشروع React بأمر واحد، وتعرف كل ملف لازمته إيه (لأنك هتبني مشروع تاني بإيدك من ملفين)، وإمتى تبدأ بـ framework زي Next.js بدل Vite، وليه [[dist]] بيطلع صفحة بيضا لما تفتحه بدبل كليك.`,
          out: R`مشروع شغال على [[localhost:5173]] بيتحدّث وانت بتكتب، ونسخة إنتاج في [[dist]] مفتوحة بـ [[npm run preview]].`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`هتكتب الـ component اللي عملته هناك جوه المشروع` }, { to: "js/import و export", why: R`الصفحة هنا بتتحمّل module ورا module` }],
          desc: R`[[npm create vite@latest]] بيعملك مشروع React جاهز في ثواني: dev server سريع بيحدّث الصفحة وانت بتكتب، و build للإنتاج، و TypeScript لو اخترت [[react-ts]]. و Create React App اتوقف رسميًا من ٢٠٢٥، فمتبدأش بيه.

الملفات المهمة: [[index.html]] فيه [[<div id="root">]] فاضي وبيحمّل [[src/main.tsx]]، و [[src/main.tsx]] بيرسم App جواه، و [[src/App.tsx]] أول component.

وفريق React نفسه بيقول: لو بتبني تطبيق جديد للشغل ابدأ بـ framework (زي Next.js)، ولو بتتعلم الأساس أو مشروعك ليه ظروف خاصة ابدأ من الصفر بأداة build زي Vite. احنا هنا بنتعلم الأساس، فـ Vite.`,
          example: R`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
npm run build
npm run preview`,
          try: R`اعمل المشروع، وافتح [[src/App.tsx]] وغيّر كلمة وانت الصفحة مفتوحة. وبعدين دوس على زرار العدّاد ٣ مرات وغيّر كلمة تانية: توقّع قبلها، الرقم هيفضل ولا يرجع صفر؟ وآخر حاجة [[npm run build]]، وافتح [[dist/index.html]] بدبل كليك واقرا الـ Console.`,
          deep: {
            why: R`React لوحدها مبتعرفش تقرا JSX ولا TypeScript، والمتصفح كمان. محتاج أداة تحوّل الكود وتشغّله وانت بتطوّر، وتجمّعه في ملفات صغيرة للإنتاج. Vite بيعمل الاتنين بأقل إعدادات.`,
            how: R`في التطوير ([[npm run dev]]) Vite مبيجمّعش كودك. بيقدّم كل ملف للمتصفح كـ ES module، ويحوّل TSX لـ JavaScript وقت ما المتصفح يطلبه. ولما تحفظ ملف بيبعت التعديل ده بس (HMR)، و React Fast Refresh بيحافظ على اللي المستخدم عمله، فالعداد مبيرجعش صفر.

في الـ build ([[npm run build]]) بيجمّع كل حاجة في [[dist]]: ملفات JS و CSS متصغّرة وفي اسمها hash، عشان المتصفح يكاشها، ولما الكود يتغير الاسم يتغير. و [[npm run preview]] بيشغّل [[dist]] محليًا عشان تتأكد إن الـ build سليم، مش أكتر.

متغيرات البيئة: Vite بيعرض بس اللي اسمها بيبدأ بـ [[VITE_]] جوه [[import.meta.env]]، وبيحط قيمتها في ملفات JS نفسها. يعني أي حد يفتح الموقع يقدر يقراها.

ولما المشروع يكبر، تقسيم شائع لـ [[src]]: [[components]] للقطع اللي بتتكرر، و [[pages]] للصفحات، و [[lib]] للدوال المساعدة. وأكبر من كده: قسّم حسب الـ feature ([[features/booking]] جواه كل اللي يخص الحجز). وأوامر npm نفسها بالتفصيل في تاب Node.`,
            when: R`أي مشروع React بيشتغل في المتصفح بس (SPA): لوحة أدمن، أو dashboard، أو تطبيق جوه Electron أو Capacitor، وأي وقت بتتعلم فيه. لو محتاج SEO وصفحات بتترسم على السيرفر، Next.js أنسب (تاب Next.js). ولو تطبيق موبايل، Expo (تاب «React Native و Expo»).`,
            mistakes: R`تحط secret في [[VITE_API_SECRET]] وتفتكر إنه مستخبي: هو جوه الـ JS اللي أي حد بينزّله. الأسرار مكانها السيرفر بس. وتشغّل الإنتاج بـ [[vite preview --host 0.0.0.0]]، و Vite نفسه بيقول إن preview مش معمول لسيرفر إنتاج: اعمل build وقدّم [[dist]] بـ Nginx (تاب nginx) أو استضافة static (درس «أول نشر»). وتنسى إن SPA فيها صفحات محتاجة السيرفر يرجّع [[index.html]] لأي مسار، وإلا refresh على [[/doctors/5]] يطلع 404. وتشغّل [[npm run dev]] قبل [[npm install]]: بيطلع [['vite' is not recognized]] على ويندوز، لأن Vite نفسه جوه [[node_modules]].`
          },
          teach: R`## الفكرة: ٦ أوامر، ٣ منهم مرة واحدة في عمر المشروع

أول ٣ أوامر بيعملوا المشروع وبينزّلوا اللي محتاجه، وآخر ٣ هتستخدمهم كل يوم. وبعدهم هنبني نفس المشروع بإيدينا من ملفين، عشان تشوف كل ملف في القالب جه ليه. كله اتشغّل على ويندوز 11 بـ Node 24.22 و npm 11.19، و [[create-vite]] 9.4.2 و Vite 8.4.6 و React 19.3.1 و TypeScript 7.1.2. (Vite محتاج Node من 20.19 أو من 22.12 لفوق.)

---

## ١. [[npm create vite@latest my-app -- --template react-ts]]

### من جوه لبرة

| الحتة | معناها |
|---|---|
| [[npm create vite]] | [[npm create X]] اختصار لـ «نزّل باكدج اسمها [[create-X]] وشغّلها». يعني بيشغّل [[create-vite]] |
| [[@latest]] | آخر إصدار، مش نسخة قديمة متكيّشة عندك |
| [[my-app]] | اسم الفولدر اللي هيتعمل. و [[.]] معناها الفولدر اللي انت فيه |
| [[--]] | «اللي بعدي مش لـ npm، عدّيه للأداة نفسها» |
| [[--template react-ts]] | قالب React + TypeScript. و [[react]] من غير [[-ts]] يبقى JavaScript |

~~~text الناتج
> npx
> cva my-app --template react-ts --no-interactive

create-vite v9.4.2
│
◇  Scaffolding project in C:\Users\ali\...\my-app...
│
└  Done. Now run:

  cd my-app
  npm install
  npm run dev
~~~

[[Scaffolding]] يعني «ببني الهيكل»: نسخ ملفات القالب بس، من غير ما ينزّل حاجة. وفي الترمنال العادي هيسألك أسئلة (تسطّب وتشغّل دلوقتي ولا لأ): اختار No وكمّل بالأوامر. احنا زوّدنا [[--no-interactive]] عشان ميسألش، وعشان كده ظاهرة في الناتج.

> **[[Operation cancelled]] ومفيش مشروع؟** ده طلع لنا لما شغّلنا نفس الأمر تاني والفولدر [[my-app]] موجود وفيه ملفات. غيّر الاسم، أو امسح القديم لو مش محتاجه.

### القوالب، والخيارات اللي تهمك

[[npm create vite@latest -- --help]] بيعرضهم كلهم. لـ React فيه ٤ قوالب: [[react-ts]] و [[react]] و [[react-compiler-ts]] و [[react-compiler]]. وفيه لباقي المكتبات: [[vue]] و [[svelte]] و [[solid]] و [[preact]] و [[lit]] و [[qwik]] و [[vanilla]].

| الخيار | بيعمل إيه |
|---|---|
| [[--eslint]] | يجيب ESLint بقواعد React بدل Oxlint. هنستخدمه من درس «VS Code و ESLint و DevTools» |
| [[--no-interactive]] | متسألش أي سؤال |
| [[--immediate]] | سطّب وشغّل الـ dev server على طول |
| [[--overwrite]] | امسح اللي في الفولدر الأول. **خطر** لو كتبت اسم فولدر فيه شغلك |

> **و React Compiler؟** أداة بتحسّن سرعة الرسم لوحدها وقت الـ build، وفريق React بيشجّع الكل يستخدمها، وقالب [[react-compiler-ts]] بيجيبه جاهز. احنا هنفضل على [[react-ts]] عن قصد: الدروس الجاية بتعدّ الـ components بتترسم كام مرة، والـ compiler بيغيّر العدد. شرحه وتركيبه في درس «React Compiler».

---

## ٢. الملفات اللي اتعملت

~~~text my-app
index.html            الصفحة الوحيدة، فيها <div id="root"></div>
src/main.tsx          نقطة البداية: بيرسم App جوه root
src/App.tsx           أول component
src/App.css           شكل App
src/index.css         شكل الصفحة كلها
src/assets/           صور الكود بيعملها import
public/               ملفات بتتنسخ زي ما هي (favicon.svg)
package.json          اسم المشروع والـ scripts والمكتبات
vite.config.ts        إعدادات Vite (درس «vite.config»)
tsconfig.json         إعدادات TypeScript (ومعاه tsconfig.app.json و tsconfig.node.json)
.oxlintrc.json        إعدادات Oxlint، الـ linter اللي جاي مع القالب
.gitignore            node_modules و dist مش بيترفعوا على Git
README.md
~~~

وده [[src/main.tsx]] كله:

~~~tsx src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
~~~

- [[document.getElementById('root')]]: الـ div الفاضي اللي في [[index.html]]. و [[!]] في الآخر كلام لـ TypeScript بس: «أنا متأكد إنه مش [[null]]».
- [[createRoot(...)]]: «React، الـ div ده بتاعك». و [[.render(<App />)]]: ارسم App جواه. (الاتنين بالتفصيل في درس «createRoot».)
- [[<StrictMode>]]: فحص للتطوير بس، وأول أثر هتشوفه إن كل [[console.log]] جوه component بيتطبع **مرتين**. مش باج، ومش بيحصل في نسخة الإنتاج. ليه وبيمسك إيه: درس «pure components».

> **[[.tsx]] و TypeScript:** TypeScript هو JavaScript زائد **أنواع**: كلام زي [[name: string]] معناه «دي لازم تبقى نص». المحرر بيستخدمه يعلّم على الغلط وانت بتكتب، وبيتشال كله قبل ما الكود يوصل للمتصفح. مش محتاج كورسه دلوقتي: أي نوع هيظهر في الوحدات دي هيتشرح في سطر.

### نضّف القالب قبل ما تبدأ شغلك

القالب جاي بصفحة ترحيب وألوان بتاعته، وهتلخبط شكل صفحتك (كلام متوسّط، وخلفية غامقة لو جهازك على dark). أول حاجة في كل مشروع في الكورس:

1. [[src/App.tsx]]: امسح كل اللي فيه واكتب component بتاعك.
2. [[src/App.css]] و [[src/index.css]]: فضّيهم (سيب الملفات نفسها، لأن [[main.tsx]] بيستورد [[index.css]]).
3. [[index.html]]: [[<html lang="ar" dir="rtl">]]، وغيّر [[<title>]].

---

## ٣. [[npm install]] و [[npm run dev]]

[[npm install]] (أو [[npm i]]) بيقرا [[package.json]] وينزّل كل اللي فيه في [[node_modules]]:

~~~text الناتج
added 29 packages, and audited 30 packages in 7m

9 packages are looking for funding
  run $__btnpm fund$__bt for details

found 0 vulnerabilities
~~~

٢٩ باكدج: React و React DOM و Vite و TypeScript واللي محتاجينه. (الـ 7m من نت بطيء عندنا يومها، العادي ثواني.) وبيعمل كمان [[package-lock.json]]: الإصدارات بالظبط اللي اتنزلت، عشان أي حد ينزّل نفس النسخ.

و [[npm run X]] بيشغّل الـ script اللي اسمه X في [[package.json]]:

~~~json package.json (جزء)
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "oxlint",
  "preview": "vite preview"
}
~~~

يعني [[npm run dev]] = [[vite]]:

~~~text الناتج
  VITE v8.4.6  ready in 794 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
~~~

افتح اللينك. [[use --host to expose]] يعني السيرفر شغال على جهازك بس، وموبايلك على نفس الشبكة مش هيشوفه إلا بـ [[npm run dev -- --host]]. والترمنال بيفضل مشغول، و Ctrl+C بيقفله. ولو 5173 مشغول، Vite بياخد اللي بعده ويكتبه لك، فاقرا الرقم.

---

## ٤. [[npm run build]] و [[npm run preview]]

[[tsc -b && vite build]]: الأول [[tsc -b]] (TypeScript يفحص الأنواع في كل المشروع)، و [[&&]] معناها «لو نجح كمّل»، وبعدين [[vite build]]:

~~~text الناتج
vite v8.4.6 building client environment for production...
✓ 20 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/react-CHdo91hT.svg    4.12 kB │ gzip:  2.06 kB
dist/assets/vite-BF8QNONU.svg     8.70 kB │ gzip:  1.60 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-BJp7vQGc.js   221.01 kB │ gzip: 69.02 kB
✓ built in 194ms
~~~

| الحاجة | معناها |
|---|---|
| [[20 modules transformed]] | ٢٠ ملف (كودك و React نفسها) اتحوّلوا |
| [[index-BJp7vQGc.js]] | كل الـ JavaScript في ملف واحد. [[BJp7vQGc]] ده الـ hash: بصمة من محتوى الملف |
| [[221.01 kB]] | حجمه بعد التصغير، ومعظمه React DOM نفسها |
| [[gzip: 69.02 kB]] | حجمه وهو بيتبعت مضغوط في الشبكة، وده اللي الزائر بينزّله فعلًا |

لو [[tsc]] لقى غلطة أنواع، الـ build بيقف. ده الفرق المهم عن [[npm run dev]] اللي مش بيفحص الأنواع: صفحة شغالة قدامك ممكن الـ build بتاعها يقع.

### الصفحة البيضا اللي كل الناس بتقع فيها

[[dist/index.html]] قدامك، فبتدوس عليه دبل كليك. **توقّع:** هيفتح؟ لأ، صفحة بيضا. وده الـ Console:

~~~text الـ Console (Chrome 159)
Access to script at 'file:///D:/assets/index-BJp7vQGc.js' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: chrome, chrome-experimental-site-token-provider, chrome-extension, chrome-untrusted, data, http, https, isolated-app.
~~~

الـ script مكتوب [[<script type="module" crossorigin src="/assets/...">]]، والمتصفح بيمنع أي module يتحمّل من [[file://]]. ده **CORS**: قواعد «مين يقدر يجيب ملف من مين»، وصفحة من [[file://]] ملهاش عنوان يتوثق فيه، فبيقول [[origin 'null']].

ناس كتير بتقول السبب إن المسار بيبدأ بـ [[/]]. جرّبنا: غيّرنا المسارات لـ [[./assets/...]] فبقت بتشاور على الملف الصح، والصفحة لسه بيضا بنفس الرسالة. المشكلة في [[file://]] نفسه. الحل سيرفر:

~~~bash
npm run preview
~~~

بيشغّل سيرفر صغير بيقدّم [[dist]] زي ما هي على [[http://localhost:4173]]، ونفس الملفات بتشتغل. وهو للتجربة على جهازك بس، مش سيرفر إنتاج.

---

## ٥. نفس المشروع بإيدك، عشان تعرف كل ملف جه ليه

القالب فيه ١٣ حاجة. أقل مشروع React بيشتغل فيه **ملفين**:

~~~bash
mkdir by-hand
cd by-hand
npm init -y
npm install react react-dom
npm install -D vite
mkdir src
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>باليد</title></head>
<body>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>
~~~

~~~jsx src/main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>أهلًا بيك في دورك</h1>;
}

createRoot(document.getElementById('root')).render(<App />);
~~~

~~~bash
npx vite
~~~

واشتغلت: العنوان ظهر، من غير [[vite.config]] ولا أي plugin. حتى الـ JSX اتحوّل، لأن Vite 8 بيفهمه لوحده. يبقى باقي ملفات القالب بتزوّد إيه؟

| الملف | من غيره إيه اللي يحصل؟ |
|---|---|
| [[vite.config.ts]] فيه [[plugins: [react()] ]] | الصفحة بتشتغل، بس كل حفظ بيعمل reload كامل (التجربة تحت) |
| [[tsconfig*.json]] و TypeScript | تكتب [[.jsx]] ومفيش فحص أنواع |
| [[src/App.tsx]] في ملف لوحده | مفيش مشكلة: تنظيم، ولازم عشان التحديث اللحظي |
| [[index.css]] و [[App.css]] | صفحة من غير شكل |
| [[.oxlintrc.json]] | مفيش حد يقولك إنك كسرت قاعدة من قواعد React |

### الـ plugin بيعمل إيه؟ قسناها

عدّاد بيزيد بالضغط، ضغطنا عليه مرتين فبقى [[2]]، وغيّرنا كلمة في [[App.jsx]] وحفظنا:

~~~text الناتج
                      العدّاد بعد الحفظ    الصفحة عملت reload؟
من غير plugin-react          0                  مرة
مع plugin-react              2                  ولا مرة
~~~

الكلمة اتغيرت في الحالتين. بس مع الـ plugin الرقم فضل زي ما هو: ده **Fast Refresh**. تخيّل إنك بتظبط آخر خطوة في فورم من ٤ خطوات، ومن غيره هترجع للأول مع كل حفظ.

### [[index.html]] هو البداية، ومكانه root المشروع

لاحظ إن [[index.html]] في فولدر المشروع نفسه، مش جوه [[public]]. Vite بيعامله زي كود: هو نقطة الدخول، وبيقرا [[<script type="module" src="/src/main.jsx">]] ويمشي وراه لباقي الملفات. والـ [[/]] في أول المسار معناها **root المشروع**: الفولدر اللي شغّلت منه [[vite]]. عايز root تاني؟ [[npx vite some/folder]]، و Vite هيدوّر على [[vite.config]] هناك كمان. وينفع كذا ملف HTML في نفس المشروع (multi-page).

---

## ٦. ليه Vite سريع، وليه لسه فيه build

زمان الأدوات (bundlers) كانت بتجمّع التطبيق كله في ملف واحد **قبل** ما تشوف أي حاجة، وكل ما المشروع يكبر تستنى أكتر. Vite لما ظهر قسّم الشغل نصين:

| | إيه هو | بيتعامل معاه إزاي في التطوير |
|---|---|---|
| **المكتبات** | React وأخواتها، نادر ما تتغيّر | بتتجهّز مرة واحدة وتتخزّن في [[node_modules/.vite/deps]] (**pre-bundling**) |
| **كودك** | ملفاتك في [[src]]، بتتغيّر كل دقيقة | كل ملف بيتحوّل ويتبعت وقت ما المتصفح يطلبه (native ES modules) |

شفناها في تاب Network على مشروع القالب: في [[npm run dev]] الصفحة عملت **٢١ طلب**، منهم [[/src/main.tsx]] و [[/src/App.tsx]] لوحدهم، و [[/node_modules/.vite/deps/react-dom_client.js]] ملف واحد جاهز. ونفس الصفحة من [[dist]] عملت **٨ طلبات** بس.

وده جواب «ليه نعمل build أصلًا طالما التطوير شغال؟»: مئات الملفات الصغيرة على جهازك مش مشكلة، بس على موبايل بشبكة ضعيفة كل import جوه import رحلة زيادة للسيرفر. فالإنتاج لسه بيتجمّع.

- **الأدوات اللي جوه:** زمان Vite كان بيستخدم أداتين (esbuild في التطوير و Rollup في الإنتاج)، وده كان بيطلّع فروق بينهم. من Vite 8 بقى فيه bundler واحد للاتنين اسمه **Rolldown**، ومحوّل واحد اسمه **Oxc**، والاتنين مكتوبين بـ Rust.
- **مين بيبني فوقه:** Nuxt و SvelteKit و Astro و React Router، و Vitest و Storybook، وحتى Laravel. فاللي هتتعلمه هنا هتقابله في أماكن كتير.
- **رايح فين** (من وثائق Vite، تجارب لسه): وضع بيجمّع في التطوير كمان للمشاريع الضخمة (full bundle mode)، و Environment API عشان الـ frameworks تشغّل نفس الكود في المتصفح والسيرفر والـ edge.

---

## ٧. framework ولا من الصفر؟

كلام react.dev الرسمي: لتطبيق جديد ابدأ بـ framework. ولو ظروفك مش راكبة على اللي موجود، أو عايز تتعلم الأساس، ابدأ من الصفر.

### الـ full-stack frameworks اللي فريق React بيرشّحها

| الـ framework | الأمر | لإيه |
|---|---|---|
| Next.js (App Router) | [[npx create-next-app@latest]] | مواقع وتطبيقات full-stack. بيستخدم كل ميزات React |
| React Router | [[npx create-react-router@latest]] | مكتبة الـ routing المشهورة، ومع Vite بتبقى framework كامل |
| Expo | [[npx create-expo-app@latest]] | تطبيقات Android و iOS وويب من كود واحد |

وكلمة full-stack متخوّفكش: التلاتة بيعرفوا يطلّعوا ملفات static ترفعها من غير سيرفر، ولو احتجت سيرفر بعدين تشغّله لصفحة صفحة من غير ما تعيد الكتابة.

### frameworks تانية لسه طالعة

**TanStack Start** (لسه Beta في وثائق React) مبني على TanStack Router، و **RedwoodSDK** جاي بحاجات كتير متسطّبة. الاتنين ماشيين في نفس الاتجاه، بس قبل ما تبني عليهم شغل اتأكد من حالة الإصدار.

### فريق React شايف الـ full-stack إزاي؟

ميزتين في React نفسها محتاجين framework عشان يشتغلوا صح:

- **Server Components:** component بيشتغل على السيرفر بس (أو وقت الـ build)، فيقرا من قاعدة البيانات على طول، وكوده ميوصلش للمتصفح أصلًا.
- **Suspense للبيانات:** تقول «لحد ما الجزء ده يجهز اعرض ده بداله»، جوه نفس شجرة الـ components.

حسب وثائق React، App Router بتاع Next.js هو أكمل تنفيذ للاتنين دلوقتي. الاتنين ليهم دروس: «Server Components» و «lazy و Suspense».

### أدوات الـ build لو هتبدأ من الصفر

| الأداة | البداية | بتتميز بإيه |
|---|---|---|
| **Vite** | [[npm create vite@latest my-app -- --template react-ts]] | إعدادات جاهزة معقولة و plugins كتير. اللي هنكمّل بيه |
| **Parcel** | [[npm install --save-dev parcel]] | من غير ملف إعدادات تقريبًا |
| **Rsbuild** | [[npx create-rsbuild --template react]] | مبني على Rspack |

(لـ React Native الأداة اسمها **Metro**، وبتيجي جاهزة مع Expo. والأمرين بتوع Parcel و Rsbuild من وثائق React، مشغّلناهمش.)

### وهتحل بنفسك إيه؟

أداة الـ build بتديك صفحة واحدة شغالة في المتصفح، والباقي عليك. دي القايمة اللي أي تطبيق بيوصلها، وفين هتتعلم كل واحدة هنا:

| المشكلة | يعني إيه | فين في الكورس |
|---|---|---|
| Routing | كل عنوان URL يفتح شاشته | درس «React Router» |
| Data fetching | تجيب بيانات من سيرفر، بحالات التحميل والخطأ والكاش | درس «useQuery» (TanStack Query). وفيه SWR و RTK Query، ولـ GraphQL: Apollo و Relay |
| Code splitting | الزائر ينزّل كود الشاشة اللي فاتحها بس | درس «lazy و Suspense» |
| طريقة الرسم | **SPA**: كله في المتصفح (اللي عندنا). **SSR**: السيرفر بيبعت HTML جاهز. **SSG**: الـ HTML بيتعمل وقت الـ build. **RSC**: Server Components | درس «SSR و hydration» |

### فكّر في framework قبل ما تبني واحد من غير ما تقصد

الفخ اللي وثائق React بتحذّر منه: تبدأ بـ Vite، وبعد شهر تزوّد router، وبعده data fetching، وبعده SSR… وفي الآخر معاك framework بتاعك انت، محدش غيرك فاهمه، ومفيش حد تسأله. لو عارف من أول يوم إنك محتاج SSR أو SSG أو Server Components، ابدأ بـ framework. ولو متأكد إنك مش هتحتاجهم (لوحة أدمن ورا login مثلًا)، Vite أبسط وأخف.

---

## ٨. حاجات تنفعك من وثائق Vite

| الحاجة | التفاصيل |
|---|---|
| المتصفحات المدعومة | في التطوير: متصفح حديث. في الإنتاج: المتصفحات اللي طلعت من حوالي نص ٢٠٢٣. وللأقدم فيه plugin رسمي: [[@vitejs/plugin-legacy]] |
| تجرّب من غير تسطيب | افتح [[vite.new/react-ts]]: نفس المشروع شغال جوه المتصفح على StackBlitz |
| قوالب المجتمع | لستة Awesome Vite على GitHub، وتنزّل قالب منها بـ [[npx tiged user/project my-project]] |
| سطر الأوامر | [[npx vite --help]] فيه كل الخيارات. أهم اتنين: [[--port 3000]] و [[--open]] (يفتح المتصفح لوحده) |
| نسخة لسه منزلتش | [[npm install -D https://pkg.pr.new/vite@SHA]] بيسطّب commit معيّن من آخر شهر. لتجربة إصلاح باج، مش لشغلك |
| تسأل فين | Discord بتاع Vite ([[chat.vite.dev]]) و GitHub Discussions |

---

## الخلاصة

| الأمر | إمتى | بيعمل إيه |
|---|---|---|
| [[npm create vite@latest my-app -- --template react-ts]] | مرة | ينسخ قالب المشروع |
| [[npm install]] | مرة (وبعد أي تغيير في المكتبات) | ينزّل [[node_modules]] |
| [[npm run dev]] | كل يوم | سيرفر تطوير بتحديث لحظي، من غير فحص أنواع |
| [[npm run build]] | قبل النشر | فحص أنواع ثم [[dist]] متصغّرة بأسامي فيها hash |
| [[npm run preview]] | بعد الـ build | يجرّب [[dist]] محليًا، مش سيرفر إنتاج |
| دبل كليك على [[dist/index.html]] | ولا مرة | صفحة بيضا بسبب CORS على [[file://]] |`,
          lines: [
            R`بيعمل مشروع جديد في فولدر [[my-app]] من قالب React + TypeScript. [[npm create vite]] بيشغّل باكدج [[create-vite]]، و [[@latest]] بيضمن آخر نسخة. الـ [[--]] معناها «اللي بعدي مش لـ npm»، فـ [[--template react-ts]] بيوصل لـ Vite؛ من غيرها npm ممكن ياخده لنفسه والقالب ميتطبقش.`,
            R`ادخل فولدر المشروع اللي اتعمل. كل أوامر [[npm]] الجاية لازم تتشغّل من الفولدر اللي فيه [[package.json]]، وإلا npm هيقولك إنه مش لاقيه.`,
            R`بينزّل كل المكتبات المكتوبة في [[package.json]] (React و Vite و TypeScript) في فولدر [[node_modules]]. القالب بيجي من غيرها، فمن غير الأمر ده [[npm run dev]] هيفشل لأن [[vite]] مش موجود.`,
            R`بيشغّل سيرفر التطوير، عادةً على [[http://localhost:5173]]. أي حفظ في ملف بيظهر في المتصفح على طول من غير refresh (HMR). ده للتطوير بس، ومبيفحصش أنواع TypeScript.`,
            R`بيجهّز نسخة الإنتاج في فولدر [[dist]]: بيفحص الأنواع بـ [[tsc]] الأول، وبعدين بيصغّر الكود ويحط hash في أسامي الملفات عشان المتصفح يكيّشها بأمان. لو فيه غلطة أنواع الـ build بيقف.`,
            R`بيشغّل سيرفر صغير بيقدّم [[dist]] اللي اتعملت (عادةً على [[localhost:4173]])، عشان تتأكد إن نسخة الإنتاج شغالة قبل ما ترفعها. مش سيرفر إنتاج حقيقي، ولازم [[npm run build]] يكون اتعمل قبله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**مراجعة:** وصّل كل ملف بشغلته من غير ما ترجع للشرح: [[index.html]] و [[src/main.tsx]] و [[src/App.tsx]] و [[public/favicon.svg]] و [[vite.config.ts]] و [[package-lock.json]]. وقول أنهي اتنين بس لازمين عشان React تشتغل. (من قسم ٢ و ٥)`,
              done: R`٦ شغلات صح، وقلت إن الأساس صفحة HTML فيها مكان، وملف بينادي [[createRoot]].`,
              sol: R`| الملف | شغلته |
|---|---|
| [[index.html]] | نقطة الدخول: فيها [[<div id="root">]] والـ [[<script>]] اللي بيحمّل [[main.tsx]] |
| [[src/main.tsx]] | بيمسك الـ div ويرسم [[App]] جواه |
| [[src/App.tsx]] | أول component، والباقي بيتفرّع منه |
| [[public/favicon.svg]] | بيتنسخ لـ [[dist]] زي ما هو وبنفس اسمه |
| [[vite.config.ts]] | إعدادات Vite: هنا plugin React اللي بيدّيك Fast Refresh |
| [[package-lock.json]] | الإصدارات بالظبط اللي اتسطّبت |

الاتنين اللازمين: [[index.html]] وملف واحد فيه الـ component و [[createRoot]] (في «بإيدك» كان [[main.jsx]]).

**الغلطة الشائعة:** تفتكر إن [[App.tsx]] اسم مقدس. ده مجرد component، و [[main.tsx]] هو اللي بيستورده بالاسم ده.` },
            { lvl: "تطبيق", t: R`**ابني:** اعمل المشروع بالقالب، ونضّفه بالتلات خطوات، وحط component [[WelcomeBanner]] من الدرس اللي فات في [[src/App.tsx]]. وبعدين اعمل build و preview. (من قسم ١ لـ ٤)`,
              done: R`الصفحة على [[localhost:4173]] فيها العنوان مرتين، من اليمين للشمال، على خلفية بيضا، وعنوان التاب اسمك.`,
              sol: R`~~~bash
npm create vite@latest welcome -- --template react-ts
cd welcome
npm install
npm run dev
~~~

~~~tsx src/App.tsx
function WelcomeBanner() {
  const userName = 'عبد الرحمن'
  return <h1>أهلًا يا {userName}!</h1>
}

export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  )
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>أهلًا</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
~~~

و [[src/index.css]] فاضي. (و [[App.css]] ممكن تمسحه خالص، لأن محدش بقى بيستورده.)

~~~bash
npm run build
npm run preview
~~~

- لو الـ build قال [['App' is declared but its value is never read]] يبقى نسيت [[export default]].
- لو الخلفية غامقة يبقى [[index.css]] لسه فيه ستايل القالب ([[color-scheme: light dark]]).` },
            { lvl: "تطبيق", t: R`**قارن وقيس:** شغّل [[npm run dev]] على مشروع القالب وافتح تاب Network واعمل Refresh وعدّ الطلبات. وبعدين [[npm run build]] و [[npm run preview]] واعمل نفس الحاجة. اكتب جدول بالرقمين، واشرح الفرق في سطرين. (من قسم ٦)`,
              done: R`عندك رقمين، والتطوير أكبر بكتير، وعرفت تلاقي [[App.tsx]] لوحده في الأول ومتلاقيهوش في التاني.`,
              sol: R`اللي طلع عندنا على مشروع القالب من غير تعديل (Chrome 159، كاش فاضي):

~~~text الناتج
npm run dev       21 طلب    منهم /src/main.tsx و /src/App.tsx و /src/App.css
npm run preview    8 طلبات  منهم /assets/index-BJp7vQGc.js واحد فيه كل الكود
~~~

- في التطوير كل ملف طلب لوحده: كودك، و React من [[/node_modules/.vite/deps/]]، وحاجات Vite نفسه ([[/@vite/client]] اللي بيسمع التعديلات).
- في الإنتاج كل الـ JavaScript في ملف، وكل الـ CSS في ملف، والباقي صور.
- **رقمك ممكن يفرق بواحد أو اتنين** (الـ favicon، أو إضافة في المتصفح)، والمهم النسبة. وعلّم على «Disable cache» وإلا هتلاقي [[304]] ومقاسات صفر.` },
            { lvl: "تطبيق", t: R`**صلّح:** زميل بعتلك فولدر [[dist]] على فلاشة وقالك «الموقع مش شغال، صفحة بيضا». فتحته بدبل كليك وطلع أبيض فعلًا. اكتب أول ٣ حاجات تعملها بالترتيب، وجملة ترد بيها عليه. (من قسم ٤)`,
              done: R`أول خطوة عندك الـ Console مش التخمين، وعرفت تشغّله من غير ما تلمس ملف.`,
              sol: R`1. **افتح الـ Console** (F12) قبل أي حاجة. لو لقيت [[blocked by CORS policy]] و [[origin 'null']]، يبقى السبب إنه مفتوح من [[file://]]، والموقع غالبًا سليم.
2. **شغّله من سيرفر.** من جوه مشروعه [[npm run preview]]. ولو معاك [[dist]] بس من غير المشروع: [[npx --yes serve dist]] وافتح اللينك اللي بيطبعه.
3. **لو لسه أبيض من السيرفر**، ساعتها فيه مشكلة بجد: اقرا الرسالة الجديدة في الـ Console (درس «createRoot» فيه أشهرهم).

الرد: «الموقع مش بيتفتح بدبل كليك لأن المتصفح بيمنع ملفات الـ module من [[file://]]. شغّله بـ [[npm run preview]] أو ارفعه على استضافة وهيفتح».

**الغلطة الشائعة:** تروح تحط [[base: './']] في الإعدادات. جرّبناها: المسارات بتتصلّح والصفحة بتفضل بيضا بنفس رسالة CORS.` },
            { lvl: "تحدي", t: R`**اختار وبرّر:** لكل مشروع، Vite ولا Next.js ولا Expo؟ وجملة ليه. (١) لوحة استقبال لعيادة، بـ login ومحدش برّه يشوفها. (٢) موقع للصالون لازم يطلع في Google وكل خدمة ليها صفحة. (٣) تطبيق موبايل للمرضى على Android و iPhone. (٤) انت بتتعلم React. (من قسم ٧)`,
              done: R`٤ اختيارات، وكل سبب مربوط بحاجة في المشروع نفسه مش «ده الأشهر».`,
              sol: R`| المشروع | الاختيار | ليه |
|---|---|---|
| لوحة استقبال ورا login | **Vite** | محركات البحث مش هتشوفها، والموظف بيفتحها مرة ويسيبها. مش محتاج HTML من السيرفر، والنشر ملفات static |
| موقع الصالون | **Next.js** | كل صفحة خدمة محتاجة HTML جاهز فيه الكلام لمحركات البحث ولأول زيارة سريعة، وممكن كله يطلع static |
| تطبيق المرضى | **Expo** | Vite بيطلّع صفحات ويب. Expo بيطلّع تطبيقات Android و iOS بـ React |
| بتتعلم | **Vite** | أقل حاجات بينك وبين React: مفيش routing ولا سيرفر تفهمهم الأول |

**لو اخترت Vite للصالون** الموقع هيشتغل، بس انت اللي هتركّب router وطريقة تطلّع HTML لكل صفحة. ده «framework من غير ما تقصد».` }
          ],
          sol: R`أول ما تحفظ [[App.tsx]] الكلمة بتتغير في المتصفح من غير reload. والعدّاد **فضل ٣**: ده Fast Refresh، بيبدّل كود الـ component ويحافظ على اللي المستخدم عمله.

بعد [[npm run build]] هتلاقي [[dist/index.html]]، وجوه [[dist/assets]] ملفات زي [[index-BJp7vQGc.js]] (حوالي 220kB، و 69kB بعد gzip في القالب الفاضي) و [[index-D64VDMd1.css]]، وجنبهم الصور اللي عملتلها import. الـ hash بيتغير بس لما محتوى الملف يتغير، فالمتصفح يقدر يكيّش الملف. والملفات اللي في [[public]] (زي [[favicon.svg]]) بتتنسخ زي ما هي من غير hash.

ودبل كليك على [[dist/index.html]] طلّع صفحة بيضا، والـ Console قال [[blocked by CORS policy]]: المتصفح بيمنع ملفات الـ module من [[file://]]. افتحها بـ [[npm run preview]] (على 4173) وهي نفسها هتشتغل.`,
          ref: [{ t: "React: Creating a React App", url: "https://react.dev/learn/creating-a-react-app" }, { t: "React: Build a React app from Scratch", url: "https://react.dev/learn/build-a-react-app-from-scratch" }, { t: "Vite: Getting Started", url: "https://vite.dev/guide/" }, { t: "Vite: Why Vite", url: "https://vite.dev/guide/why" }, { t: "Vite: Troubleshooting (CORS error on file://)", url: "https://vite.dev/guide/troubleshooting#built-file-does-not-work-because-of-cors-error" }, { t: "React blog: Sunsetting Create React App", url: "https://react.dev/blog/2025/02/14/sunsetting-create-react-app" }],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 240, run: R`cd "$(mktemp -d)" && npm create vite@latest my-app -- --template react-ts --no-interactive >/dev/null && cd my-app && npm install >/dev/null 2>&1 && npm run build && ls dist && grep -o 'type="module" crossorigin' dist/index.html`, expect: ['modules transformed', 'index.html', 'type="module" crossorigin'] }
          ]
        },
        {
          cmd: "VS Code و ESLint و DevTools",
          title: "جهّز شغلك: المحرر، و ESLint بقواعد React، و React DevTools",
          learn: R`تخلّي المحرر يمسك أغلاط React وانت بتكتب، وتقرا رسالة ESLint سطر سطر، وتظبط شكل الكود لوحده عند الحفظ، وتسطّب React DevTools وتعرف بتوريك إيه.`,
          out: R`[[npm run lint]] بيقع على component متعرّف جوه component، وبيقولك السطر واسم القاعدة، وبعد التصليح بيعدّي.`,
          pre: [{ to: "react/npm create vite", why: R`هتشتغل على المشروع اللي عملته هناك` }, { to: "react/مقدمة React والـ Components", why: R`الغلطة اللي ESLint هيمسكها هنا جرّبتها هناك بإيدك` }, { to: "js/ESLint و Prettier", why: R`الأداتين نفسهم من الأول: ملف الإعدادات، و [[--fix]]، وليه مبيتخانقوش` }],
          desc: R`تلات أدوات هتشتغل معاك كل يوم:
• **ESLint** ومعاه [[eslint-plugin-react-hooks]]: الباكدج الرسمية من فريق React اللي بتفحص «قواعد React» في كودك من غير ما تشغّله. القواعد دي بتمسك أغلاط الشاشة نفسها مبتقولش عليها.
• **Prettier**: بيظبط شكل الكود (مسافات وفواصل) عند الحفظ، فمحدش بيفكّر فيه.
• **React DevTools**: إضافة للمتصفح بتزوّد تاب Components. تاب Elements بيوريك الـ HTML، ودي بتوريك الـ components اللي عملته والـ props بتاعتها.

والمحرر أي واحد تحبه. الكورس بيستخدم VS Code.`,
          example: R`npm create vite@latest dork -- --template react-ts --eslint
cd dork
npm install
npm run lint
npx eslint src/App.tsx
npx prettier --check .
npx prettier --write .`,
          try: R`اعمل المشروع بـ [[--eslint]]، واكتب في [[src/App.tsx]] component متعرّف جوه [[App]] (زي اللي في الشرح)، وافتح الصفحة: شغالة عادي. قبل ما تشغّل [[npm run lint]] قول: هيطلع كام مشكلة، وعلى أنهي سطر؟ وبعدها صلّحها لحد ما يعدّي.`,
          deep: {
            why: R`أغلاط React الصعبة مبتطلّعش رسالة. component متعرّف جوه component بيشتغل ٩ أيام من ١٠، وفي العاشر المستخدم يقولك «الكلام اللي كتبته راح». الـ linter بيقرا الكود نفسه ويلاقي الشكل الغلط قبل ما يوصل لحد. و DevTools للنص التاني: الكود شكله صح، بس الـ component واصله قيمة غير اللي في دماغك.`,
            how: R`ESLint بيحوّل الملف لشجرة (كل كلمة وقوس عقدة)، وكل قاعدة بتدوّر في الشجرة على شكل معيّن. وعشان الملفات TypeScript، [[typescript-eslint]] هي اللي بتقرا الـ syntax بتاعها، وبعدها قواعد React بتشتغل. ومن النسخة ٦ لفوق، [[eslint-plugin-react-hooks]] جواها كمان تحليل React Compiler: بيفهم إن [[BranchCard]] دي component بيتعمل وقت الرسم، مش بيدوّر على نص.

كل قاعدة ليها درجة: [[error]] بيخلي الأمر يخرج بكود 1 (فالـ CI يقف)، و [[warn]] بيطبع بس ويخرج بـ 0.

و React DevTools بتتصل بنسخة React اللي في الصفحة وتقرا منها الشجرة، عشان كده بتشتغل على أي موقع مبني بـ React مش مشروعك بس.`,
            when: R`ESLint في كل مشروع من أول يوم، وفي الـ CI قبل الـ merge. Prettier لو فيه أكتر من واحد بيكتب (أو انت بعد شهرين). React DevTools أول ما تسأل «الـ component ده واصله إيه؟» أو «الحتة دي في الصفحة جاية من أنهي component؟».`,
            mistakes: R`تسكّت القاعدة بـ [[// eslint-disable-next-line]] بدل ما تفهمها: دي أغلاط بتبان عند المستخدم بعدين. وتفتكر إن [[npm run dev]] شغال يعني مفيش مشكلة: لا بيشغّل ESLint ولا بيفحص الأنواع. وتنسخ إعدادات قديمة [[.eslintrc.json]] من الإنترنت في مشروع جديد: ESLint 10 مبيقراهاش. وتزوّد [[--force]] لـ npm لما يقولك [[ERESOLVE]]: الرسالة بتقولك مين مش راكب على مين، اقراها الأول.`
          },
          teach: R`## المشكلة: غلطة والصفحة شغالة

في درس «مقدمة React والـ Components» شفت إن component متعرّف جوه component بيمسح كلام المستخدم. بس بص على ده:

~~~tsx src/App.tsx
export default function App() {
  function BranchCard() {
    return <h2>عيادة النخيل</h2>
  }

  return (
    <main>
      <BranchCard />
    </main>
  )
}
~~~

الصفحة سليمة، والـ Console فاضي، و [[npm run build]] بيعدّي. الغلطة مش هتبان غير لما حد يحط [[<input>]] جوه الكارت بعد شهر. محتاج حد يقرا الكود نفسه. الحد ده هو ESLint، وعلى نفس الملف قال:

~~~text npm run lint
src/App.tsx
  8:8  error  Error: Cannot create components during render

Components created during render will reset their state each time they are created. Declare components outside of render.

   6 |   return (
   7 |     <main>
>  8 |       <BranchCard />
     |        ^^^^^^^^^^ This component is created during render
   9 |     </main>

> 2 |   function BranchCard() {
    |   ^^^^^^^^^^^^^^^^^^^^^^^
> 3 |     return <h2>عيادة النخيل</h2>
> 4 |   }
    | ^^^^ The component is created during render here

  react-hooks/static-components

✖ 1 problem (1 error, 0 warnings)
~~~

(قصّرنا سطور المسار المكررة.) هنركّبه، ونقرا الرسالة دي حتة حتة.

---

## ١. المحرر

**VS Code** من أشهر المحررات، وعليه إضافات لكل اللي تحت. غيره مستخدم كتير في مجتمع React: **WebStorm** (معمول لـ JavaScript، وجاي بأغلب الحاجات دي جواه)، و **Sublime Text** (بيفهم JSX و TypeScript)، و **Vim**. لو واخد على واحد منهم كمّل بيه.

اللي يهم مش الاسم، يهم إن المحرر يعمل حاجتين:

| الميزة | بتعمل إيه | في VS Code |
|---|---|---|
| **Linting** | خط أحمر تحت الغلطة وانت بتكتب | إضافة ESLint الرسمية ([[dbaeumer.vscode-eslint]]) |
| **Formatting** | يظبط شكل الكود عند الحفظ | إضافة Prettier ([[esbenp.prettier-vscode]]) |

---

## ٢. ESLint بقواعد React

### مشروع جديد: كلمة واحدة زيادة

~~~bash
npm create vite@latest dork -- --template react-ts --eslint
cd dork
npm install
npm run lint
~~~

[[--eslint]] بيجيب نفس القالب، بس بـ ESLint و [[eslint-plugin-react-hooks]] متظبطين، و [[npm run lint]] بيشغّل [[eslint .]]. على القالب الفاضي مبيطبعش حاجة ويخرج بكود 0: يعني مفيش مشاكل. **ده الأمر اللي هنبدأ بيه «دورك».**

### مشروع موجود من غير ESLint

لو مشروعك معمول من غير الكلمة دي (زي [[my-app]] من الدرس اللي فات)، هتسطّبه بإيدك. أول محاولة عندنا وقعت، والرسالة دي هتقابلها كتير فتعالى نقراها:

~~~bash
npm install -D eslint typescript-eslint eslint-plugin-react-hooks
~~~

~~~text الناتج (الجزء المهم)
npm error code ERESOLVE
npm error Found: typescript@7.1.2
npm error Could not resolve dependency:
npm error peer typescript@">=4.8.4 <6.1.0" from typescript-eslint@8.77.0
~~~

بالعربي: «[[typescript-eslint]] محتاجة TypeScript أقل من 6.1، وانت عندك 7.1». المحلل اللي ESLint بيقرا بيه TypeScript لسه مدعمش TypeScript 7 (ديسمبر ٢٠٢٦). ولو بصيت في [[package.json]] بتاع قالب [[--eslint]] هتلاقي Vite نفسه مثبّت [[typescript: ~6.0.3]] للسبب ده. فنعمل زيه:

~~~bash
npm install -D typescript@~6.0.3 eslint typescript-eslint eslint-plugin-react-hooks
~~~

ركّبت و [[found 0 vulnerabilities]]، والـ build لسه شغال بعدها. [[-D]] يعني «أدوات تطوير، مش هتوصل للزائر». وبعدين ملف الإعدادات:

~~~js eslint.config.js
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended, reactHooks.configs.flat.recommended],
  },
])
~~~

- [[globalIgnores(['dist'])]]: متفحصش ناتج الـ build، ده مش كود كتبته.
- [[files]]: القواعد دي على ملفات [[.ts]] و [[.tsx]] في أي فولدر.
- [[tseslint.configs.recommended]]: بيخلي ESLint يفهم TypeScript، ومعاه قواعد عامة (زي متغير متعرّف ومش مستخدم).
- [[reactHooks.configs.flat.recommended]]: القواعد الرسمية بتاعة React.

وفي [[package.json]] غيّر سطر الـ script لـ [["lint": "eslint ."]].

> صفحة «Editor Setup» في react.dev لسه بتذكر [[eslint-config-react-app]]. دي باكدج تبع Create React App اللي اتوقف. المهم في كلامهم هو الجزء التاني: «شغّل كل قواعد [[eslint-plugin-react-hooks]]»، وده اللي عملناه.

### اقرا الرسالة

ارجع للناتج اللي في الأول:

| الحتة | معناها |
|---|---|
| [[8:8]] | سطر ٨، حرف ٨. وفي الترمنال اللي جوه VS Code اضغط Ctrl وانت بتدوس على المسار يفتحلك المكان |
| [[error]] | الأمر هيخرج بكود 1، فأي CI هيقف |
| [[Cannot create components during render]] | إيه الغلط |
| [[Components created during render will reset their state…]] | ليه غلط. والـ state هي اللي الـ component فاكره (زي كلام الخانة) |
| [[> 8]] و [[> 2]] | المكانين: فين اتستخدم، وفين اتعرّف |
| [[react-hooks/static-components]] | اسم القاعدة. انسخه وابحث بيه: كل قاعدة ليها صفحة على react.dev |

التصليح إن [[BranchCard]] تطلع برّه [[App]]:

~~~tsx src/App.tsx
function BranchCard() {
  return <h2>عيادة النخيل</h2>
}

export default function App() {
  return (
    <main>
      <BranchCard />
    </main>
  )
}
~~~

~~~text الناتج
npx eslint .   قبل: 1 problem، كود الخروج 1
npx eslint .   بعد: مفيش ناتج، كود الخروج 0
~~~

### القواعد كلها، والـ preset اللي بيجمعها

[[eslint-plugin-react-hooks]] بتفحص **Rules of React**: القواعد اللي React بتعتمد عليها عشان ترسم صح. الـ preset اللي اسمه [[recommended]] بيشغّل ١٦ قاعدة في النسخة 7.1.1 اللي عندنا. متحفظهمش، كل واحدة هتقابلها في درسها:

| القاعدة | بتمسك إيه |
|---|---|
| [[rules-of-hooks]] | [[useState]] وأخواتها جوه [[if]] أو loop |
| [[exhaustive-deps]] | قيمة ناقصة من قايمة الـ dependencies (دي [[warn]]) |
| [[static-components]] | component بيتعمل وقت الرسم |
| [[immutability]] | تعديل props أو state في مكانها |
| [[purity]] | [[Math.random()]] أو [[Date.now()]] وقت الرسم |
| [[globals]] | تعديل متغير برّه الـ component وقت الرسم |
| [[refs]] | قراية أو كتابة ref وقت الرسم |
| [[set-state-in-render]] و [[set-state-in-effect]] | تغيير state في مكان يعمل رسم ورا رسم |
| [[error-boundaries]] | [[try/catch]] حوالين JSX بدل Error Boundary |
| [[use-memo]] و [[preserve-manual-memoization]] | استخدام غلط لـ [[useMemo]] |
| [[incompatible-library]] و [[unsupported-syntax]] | حاجات React Compiler بيعدّيها من غير ما يحسّنها (الاتنين [[warn]]) |
| [[config]] و [[gating]] | إعدادات React Compiler نفسه |

> فيه قواعد منهم جاية من تحليل React Compiler، وبتشتغل حتى لو مش مركّبه. ولما واحدة منهم تطلع في مشروع قديم مش لازم توقف كل حاجة: معناها إن الـ compiler هيعدّي الـ component ده ويحسّن الباقي، فصلّحهم على مهلك.

قايمة react.dev فيها قاعدة زيادة اسمها [[component-hook-factories]]. هي موجودة جوه الباكدج، بس الـ preset في 7.1.1 مش بيشغّلها.

### flat config ولا legacy؟

[[eslint.config.js]] اسمه **flat config**، وهو الوحيد اللي ESLint 10 بيقراه. مشاريع قديمة لسه فيها [[.eslintrc.json]] (اسمه legacy). الباكدج فيها النوعين، والأسامي بتلخبط:

| المشروع | تكتب إيه (7.1.1) |
|---|---|
| [[eslint.config.js]] | [[reactHooks.configs.flat.recommended]] |
| [[.eslintrc.json]] على ESLint قديم | [["extends": ["plugin:react-hooks/recommended"] ]] |

في مقال React 19.2 (والباكدج وقتها نسخة 6) مكتوب إن المشاريع القديمة تغيّر لـ [[recommended-legacy]]. فتّشنا في 7.1.1 والاسم ده **مش موجود**: [[configs]] فيها [[recommended]] و [[recommended-latest]] و [[flat]] بس، و [[recommended]] من غير [[flat]] هو اللي بالشكل القديم. لو لقيت مقال بيقول غير كده، شوف كاتبه على أنهي نسخة.

### و Oxlint اللي جاي مع القالب العادي؟

من غير [[--eslint]]، القالب بيجيب **Oxlint**: linter أسرع مكتوب بـ Rust، وواخد نفس قواعد React. شغّلناه على نفس الملف الغلط:

~~~text npx oxlint (نسخة 1.99.0)
src/App.tsx:8:8: warning react(static-components): Cannot create components during render
~~~

لقاها، بس **[[warning]]**، والأمر خرج بكود 0، يعني الـ CI كان هيعدّيها. مش عيب فيه، دي درجته الافتراضية، وتقدر ترفعها في [[.oxlintrc.json]]:

~~~json .oxlintrc.json (جزء)
"rules": {
  "react/rules-of-hooks": "error",
  "react/static-components": "error"
}
~~~

احنا اخترنا ESLint لأن وثائق React بتشرح القواعد دي بيه، ولأنك هتلاقيه في أغلب المشاريع الموجودة. وفي مشروع كبير الـ lint فيه بطيء، Oxlint اختيار محترم.

---

## ٣. Prettier: الشكل يتظبط لوحده

الملف ده صح ومفيهوش باج، بس شكله يتعب:

~~~tsx قبل
export default function App() {
    const name = "عيادة النخيل"
  return <main><h1   className="title">{ name }</h1><p>كشف ومتابعة</p></main>;
}
~~~

~~~bash
npm install -D prettier
npx prettier --check src/App.tsx
npx prettier --write src/App.tsx
~~~

[[--check]] قال [[Code style issues found in the above file. Run Prettier with --write to fix.]] وخرج بكود 1، و [[--write]] عدّل الملف:

~~~tsx بعد
export default function App() {
  const name = "عيادة النخيل";
  return (
    <main>
      <h1 className="title">{name}</h1>
      <p>كشف ومتابعة</p>
    </main>
  );
}
~~~

### يشتغل عند الحفظ في VS Code

1. افتح Quick Open بـ [[Ctrl+P]] (على الماك [[Cmd+P]])، والصق [[ext install esbenp.prettier-vscode]]، ودوس Enter.
2. افتح الأوامر بـ [[Ctrl+Shift+P]] واكتب [[settings]] ودوس Enter.
3. في خانة البحث اكتب [[format on save]] وعلّم عليها.

دي خطوات وثائق React بالظبط. ولو سألك عن الـ default formatter اختار Prettier. ولو ESLint عندك فيه قواعد شكل وبتتخانق مع Prettier، [[eslint-config-prettier]] بتقفلها (درس «ESLint و Prettier» في كورس JavaScript). وفي الـ CI بتشغّل [[prettier --check .]]: يرفض الـ PR من غير ما يعدّل.

---

## ٤. React DevTools

### التسطيب

- **Chrome و Edge و Firefox:** إضافة رسمية اسمها «React Developer Tools» من متجر المتصفح (اللينكات التلاتة في صفحة المرجع تحت). بعدها افتح أي صفحة مبنية بـ React و [[F12]]، هتلاقي تابين جداد: **Components** و **Profiler** (التاني لقياس السرعة، درس «Profiler»).
- **Safari وأي متصفح تاني:** نسخة لوحدها من npm. [[npm install -g react-devtools]]، وبعدين شغّل [[react-devtools]]، وحط [[<script src="http://localhost:8097"></script>]] أول حاجة في [[<head>]] واعمل Refresh. وامسح السطر ده قبل النشر.
- **React Native:** أداة مدمجة اسمها React Native DevTools بنفس الميزات (لنسخ أقدم من 0.76 استخدم النسخة اللي فوق).

لو مش مسطّبها، React نفسها بتفكّرك. السطر ده بيطلع في Console أي مشروع في التطوير:

~~~text الـ Console
Download the React DevTools for a better development experience: https://react.dev/link/react-devtools
~~~

### بتوريك إيه

Elements بيوريك [[<section>]] و [[<h2>]]. تاب Components بيوريك [[App]] وتحته [[BranchCard]] و [[BranchCard]]، ولما تختار واحد بتشوف الـ **props** بتاعته (القيم اللي الأب بعتها له) والـ **state** (اللي هو فاكره)، وتقدر **تعدّلهم** من هناك. وفي أول التاب فوق زرار تدوس عليه وبعدين تدوس على أي حتة في الصفحة، فيوديك للـ component بتاعها.

> الجزء ده من وثائق React، والإضافة نفسها مش متسطّبة في معملنا. والتجربة اللي تحت انت اللي هتعملها عندك.

**تجربة: غيّر الشاشة من غير ما تلمس الكود.** حط الملف ده في [[src/App.tsx]]:

~~~tsx src/App.tsx
function BranchCard({ name }: { name: string }) {
  return <h2>فرع {name}</h2>
}

export default function App() {
  return (
    <main>
      <BranchCard name="عيادة النخيل" />
      <BranchCard name="صالون ورد" />
    </main>
  )
}
~~~

[[({ name }: { name: string })]] معناها «الـ component بياخد قيمة اسمها name، ونوعها نص» (شرحها في درس «props»). افتح تاب Components، واختار [[BranchCard]] الأول، وغيّر قيمة [[name]]. **قبلها توقّع:** الكارت التاني هيتغير؟ والملف على الديسك؟

اللي مفروض تشوفه (احنا مجربناهاش بالإضافة، ده المتوقع من كلام الوثائق): الكارت الأول بس يتغير، والملف على الديسك زي ما هو، وبعد Refresh يرجع الاسم القديم. لأنك بتغيّر القيمة اللي في ذاكرة الصفحة، مش الكود. ومتجرّبهاش من تاب Elements وتقول «نفس الحاجة»: هناك بتعدّل نص في الـ DOM من ورا React، وهنا بتقول لـ React «القيمة بقت كده» وهي بترسم.

الصندوق ده فيه نفس الفكرة من غير الإضافة: الخانة بره React خالص، وبتغيّر الـ prop، والـ component بيترسم بالقيمة الجديدة:

~~~react 210 غيّر الـ prop من الخانة main.tsx
import { createRoot } from 'react-dom/client';

function BranchCard({ name }: { name: string }) {
  console.log('BranchCard اترسم والاسم:', name);
  return <h2>فرع {name}</h2>;
}

const root = createRoot(document.getElementById('root')!);
function draw(name: string) { root.render(<BranchCard name={name} />); }
draw('عيادة النخيل');

// الخانة دي بتلعب دور DevTools: عنصر عادي بره React
const knob = document.createElement('input');
knob.value = 'عيادة النخيل';
knob.addEventListener('input', () => draw(knob.value));
document.body.append(knob);
~~~

---

## الخلاصة

| الأداة | بتجاوب على | الأمر أو المكان |
|---|---|---|
| ESLint و [[eslint-plugin-react-hooks]] | «كودي كاسر قاعدة من قواعد React؟» | [[npm run lint]] |
| Prettier | «شكل الكود موحّد؟» | [[npx prettier --check .]] و [[--write]] |
| TypeScript | «ببعت النوع الصح؟» | [[npm run build]]، وخطوط VS Code الحمرا |
| React DevTools | «الـ component ده واصله إيه؟» | تاب Components |`,
          lines: [
            R`مشروع جديد من قالب React + TypeScript، و [[--eslint]] بيبدّل Oxlint بـ ESLint ومعاه [[eslint-plugin-react-hooks]] متظبطة، ويثبّت TypeScript على 6.0 عشان المحلل بتاع ESLint يفهمه.`,
            R`ادخل فولدر المشروع. كل اللي جاي بيتشغّل من هنا.`,
            R`بينزّل كل حاجة مكتوبة في [[package.json]]، ومنها ESLint والـ plugins.`,
            R`بيشغّل [[eslint .]] على المشروع كله. من غير ناتج = مفيش مشاكل، ولو فيه [[error]] الأمر بيخرج بكود 1.`,
            R`نفس الفحص على ملف واحد بس، أسرع وانت شغال عليه.`,
            R`بيقول أنهي ملفات شكلها مش متظبط، من غير ما يعدّل حاجة. مناسب للـ CI. ([[npx]] هينزّل Prettier أول مرة لو مش متسطّب في المشروع.)`,
            R`بيعدّل شكل كل الملفات. اعمل commit قبلها أول مرة، عشان تشوف هو غيّر إيه بـ [[git diff]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** من غير ما تشغّل، كام مشكلة ESLint هيلاقيها في الملف ده، وكل واحدة على أنهي سطر وبأنهي قاعدة من الجدول؟ (من «القواعد كلها»)

~~~tsx src/App.tsx
const branch = 'عيادة النخيل'
let visits = 0

function Header() {
  return <h1>دورك</h1>
}

export default function App() {
  visits = visits + 1
  return <main><Header /><p>زيارة رقم {visits}</p></main>
}
~~~`,
              done: R`قلت رقم وسطر لكل مشكلة، وعرفت إن واحدة منهم مش من قواعد React أصلًا.`,
              sol: R`مشكلتين:

~~~text npx eslint . (المهم منه)
1:7  error  'branch' is assigned a value but never used          @typescript-eslint/no-unused-vars
9:3  error  Error: Cannot reassign variables declared outside of the component/hook
            react-hooks/globals
✖ 2 problems (2 errors, 0 warnings)
~~~

- **سطر ١:** [[branch]] متعرّف ومحدش بيستخدمه. دي قاعدة TypeScript عامة، ملهاش علاقة بـ React.
- **سطر ٩:** [[visits]] متغير برّه الـ component، والـ component بيزوّده وهو بيترسم. React ممكن تنادي [[App]] أي عدد مرات، فالرقم مش هيبقى عدد الزيارات. (في التطوير مع StrictMode بيزيد باتنين.) رقم زي ده مكانه السيرفر.
- [[Header]] سليم: متعرّف برّه [[App]]. لو عدّيته مشكلة، ارجع لدرس «مقدمة React والـ Components».` },
            { lvl: "تطبيق", t: R`**صلّح بعد ما تقرا الرسالة:** ده كود «تذكرة الدور»، و ESLint قال عليه:

~~~text npx eslint .
2:29  error  Error: Cannot call impure function during render
      $__btMath.random$__bt is an impure function. Calling an impure function can produce unstable results
      that update unpredictably when the component happens to re-render.
      react-hooks/purity
~~~

[[impure]] يعني كل مرة تناديها بترجّع حاجة مختلفة. شغّل الصندوق وبص على الرقم كام ثانية، وصلّحه عشان الرقم يثبت من أول ما الصفحة تفتح. (من قسم ٢)`,
              done: R`رقم التذكرة ثابت مهما الصفحة اترسمت، والعدّاد اللي تحته لسه بيزيد.`,
              work: { react: true, h: 170, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

let seconds = 0;

function Ticket() {
  const ticket = Math.floor(Math.random() * 900) + 100;
  return <h2 id="ticket">دورك رقم {ticket}</h2>;
}

function App() {
  return (
    <main>
      <Ticket />
      <p id="wait">مستني من {seconds} ثانية</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);`,
                checks: [
                  { say: R`فيه رقم من ٣ خانات في التذكرة`, run: R`return /\d{3}/.test(text('#ticket'))` },
                  { say: R`الرقم مبيتغيرش بعد رسمتين`, run: R`const a = text('#ticket'); await wait(2300); return text('#ticket') === a` },
                  { say: R`العدّاد لسه بيزيد`, run: R`const a = text('#wait'); await wait(1300); return text('#wait') !== a` },
                  { say: R`الرقم لسه عشوائي، مش مكتوب بإيدك`, run: R`return /Math\.random/.test(src)` }
                ] },
              sol: R`~~~react 170 main.jsx
import { createRoot } from 'react-dom/client';

let seconds = 0;
const ticket = Math.floor(Math.random() * 900) + 100;

function Ticket() {
  return <h2 id="ticket">دورك رقم {ticket}</h2>;
}

function App() {
  return (
    <main>
      <Ticket />
      <p id="wait">مستني من {seconds} ثانية</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);
~~~

- السحبة العشوائية بقت **برّه** الـ component، فبتحصل مرة واحدة لما الملف يتحمّل. و [[Ticket]] بيقرا الرقم بس، فكل رسمة بتطلّع نفس الكلام.
- **الغلطة الشائعة:** تحط السطر جوه [[App]] بدل [[Ticket]]. اتنقل، بس لسه بيشتغل مع كل رسمة.
- لو كل تذكرة في الصفحة محتاجة رقم لوحدها، الرقم يبقى state (الوحدة الجاية) أو ييجي من السيرفر. هنا تذكرة واحدة، فالحل ده كفاية.` },
            { lvl: "تطبيق", t: R`**ابني:** في مشروعك زوّد script اسمه [[check]] بيشغّل بالترتيب: ESLint، وبعده Prettier من غير تعديل، وبعده الـ build، ويقف عند أول حاجة تقع. جرّبه والمشروع سليم، وبعدين كسّر قاعدة وجرّبه تاني. (من قسم ٢ و ٣)`,
              done: R`[[npm run check]] بيخرج 0 والمشروع سليم، ومع component متعرّف جوه component بيقف قبل الـ build وبيخرج 1.`,
              sol: R`~~~json package.json (جزء)
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "format": "prettier --write .",
  "check": "npm run lint && prettier --check . && npm run build",
  "preview": "vite preview"
}
~~~

~~~text الناتج والمشروع سليم
> eslint .
Checking formatting...
All matched files use Prettier code style!
> tsc -b && vite build
✓ 16 modules transformed.
✓ built in 240ms
~~~

- [[&&]] هي اللي بتوقّف: الأمر التاني مبيشتغلش غير لو الأول خرج بـ 0. لو كتبت [[;]] في bash كلهم هيشتغلوا، وكود الخروج هيبقى بتاع الأخير بس، فالغلطة تعدّي.
- **أول تشغيل عندنا وقع عند Prettier** على ٧ ملفات من القالب نفسه (القالب مكتوب من غير [[;]]). شغّلنا [[npm run format]] مرة، وعملنا له commit لوحده، وبعدها عدّى.
- ليه الترتيب ده؟ الأسرع الأول: لو فيه غلطة هتعرفها في ثانية بدل ما تستنى الـ build.` },
            { lvl: "تحدي", t: R`**دوّر بنفسك:** افتح صفحة القاعدة [[static-components]] على react.dev، ولاقي الشكل الغلط **التاني** اللي بتمسكه (غير component متعرّف جوه component)، واكتب بكلامك ليه نفس المشكلة وإيه حلّه. (من «اقرا الرسالة»)`,
              done: R`لاقيت المثال، وشرحته في جملتين، وحلّك بيختار بين components موجودة مش بيعمل واحد جديد.`,
              sol: R`الشكل التاني: تختار الـ component وقت الرسم بس **تعمله** هناك:

~~~tsx غلط
function BranchBadge({ type }: { type: string }) {
  const Badge = type === 'clinic'
    ? () => <span>عيادة</span>
    : () => <span>صالون</span>
  return <Badge />
}
~~~

كل [[() => ...]] دي دالة جديدة مع كل رسمة، فـ React بتشوف component جديد كل مرة، زي بالظبط لو كتبته [[function]] جوه. الحل إن الاتنين يتعرّفوا برّه، وجوه تختار بينهم بس:

~~~tsx صح
function ClinicBadge() { return <span>عيادة</span> }
function SalonBadge() { return <span>صالون</span> }

function BranchBadge({ type }: { type: string }) {
  const Badge = type === 'clinic' ? ClinicBadge : SalonBadge
  return <Badge />
}
~~~

الاختيار وقت الرسم مسموح. العمل وقت الرسم هو الممنوع. والصفحة هنا: [[https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components]].` }
          ],
          sol: R`مشكلة **واحدة**، على سطر [[<BranchCard />]] (مكان الاستخدام)، وتحتها في نفس الرسالة سطر التعريف. القاعدة [[react-hooks/static-components]]، والأمر خرج بكود 1:

~~~text الناتج (آخر سطرين)
react-hooks/static-components
✖ 1 problem (1 error, 0 warnings)
~~~

بعد ما تطلّع [[BranchCard]] برّه [[App]]، [[npm run lint]] مبيطبعش غير اسم الأمر، وده معناه مفيش مشاكل. والصفحة شكلها متغيّرش لا قبل ولا بعد، وده المقصود: الـ linter مسك حاجة الشاشة مكانتش هتقولها.`,
          ref: [{ t: "React: Editor Setup", url: "https://react.dev/learn/editor-setup" }, { t: "React: React Developer Tools", url: "https://react.dev/learn/react-developer-tools" }, { t: "React: eslint-plugin-react-hooks", url: "https://react.dev/reference/eslint-plugin-react-hooks" }, { t: "React: static-components", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components" }, { t: "React 19.2: eslint-plugin-react-hooks v6", url: "https://react.dev/blog/2025/10/01/react-19-2#eslint-plugin-react-hooks" }, { t: "React tutorial: React Developer Tools", url: "https://react.dev/learn/tutorial-tic-tac-toe#react-developer-tools" }],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 300, run: R`cd "$(mktemp -d)" && npm create vite@latest dork -- --template react-ts --eslint --no-interactive >/dev/null && cd dork && npm install >/dev/null 2>&1 && npm run lint >/dev/null && echo "template ok"
printf 'export default function App() {\n  function BranchCard() {\n    return <h2>x</h2>\n  }\n  return <BranchCard />\n}\n' > src/App.tsx
npm run lint; echo "exit $?"`, expect: ['template ok', 'react-hooks/static-components', 'exit 1'] }
          ]
        },
        {
          cmd: "JSX",
          title: "قواعد كتابة الـ HTML جوه JavaScript",
          learn: R`تاخد HTML جاهز وتحوّله لـ JSX من غير ولا رسالة حمرا، وتعرف الأقواس [[{ }]] بتشتغل فين، وتكتب CSS بـ [[className]] و [[style]] وتعرف كل واحدة إمتى.`,
          out: R`كارت فرع كامل من HTML حقيقي (label و input و أيقونة SVG) شغال في React والـ Console فاضي.`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`هناك اتقال JSX بيتحوّل لإيه، وليه الحرف الكبير` }],
          desc: R`JSX شكله HTML بس هو JavaScript: كل tag بيتحول لنداء دالة بيرجع object. عشان كده ليه ٣ قواعد: عنصر واحد من برا، وكل tag لازم يتقفل حتى [[<img />]]، وأغلب الأسامي camelCase زي [[onClick]] و [[className]] بدل [[class]].

أي JavaScript بتحطه بين [[{ }]]: متغير، أو حساب، أو نداء دالة. بس لازم يبقى expression (حاجة ليها قيمة)، فـ [[if]] و [[for]] مينفعوش جوه.

والشكل بييجي من مكانين: [[className]] مع ملف CSS للشكل الثابت، و [[style={{ ... }}]] للقيمة اللي بتتحسب من الداتا بس.`,
          example: R`type User = { name: string; avatar: string; isAdmin: boolean }
function Profile({ user }: { user: User }) {
  const initials = user.name.slice(0, 2).toUpperCase()
  return (
    <>
      <img src={user.avatar} alt={user.name} className="avatar" />
      <label htmlFor="bio">Bio</label>
      <textarea id="bio" defaultValue="" />
      <p style={{ color: 'gray', fontSize: 14 }}>{initials}</p>
      {user.isAdmin ? <span>Admin</span> : null}
    </>
  )
}`,
          try: R`في الصندوق اللي في قسم «المثال كله سطر سطر»: غيّر [[className]] لـ [[class]] وشوف الـ Console. وبعدين اكتب [[{user}]] بدل [[{initials}]] جوه الـ [[<p>]]، واقرا الـ error. قبل كل واحدة قول: الصفحة هتفضل شغالة ولا لأ؟`,
          flag: "script",
          deep: {
            why: R`بدل ما تكتب الـ HTML في ملف والمنطق في ملف تاني وتربطهم بـ ids، JSX بيخلي شكل الـ component ومنطقه في مكان واحد، و TypeScript بيفحص الاتنين مع بعض: prop غلط أو متغير مش موجود بيطلع error وانت بتكتب.`,
            how: R`Vite بيحوّل كل tag لنداء دالة: [[<img src={a} />]] بتبقى [[jsx('img', { src: a })]] من [[react/jsx-runtime]]، عشان كده مش محتاج [[import React]] في كل ملف. النتيجة object عادي فيه [[type]] و [[props]]. و JSX حاجة و React حاجة: JSX طريقة كتابة، وفيه مكتبات تانية بتستخدمها من غير React.

ليه [[className]]؟ لأن الـ attributes بتبقى أسامي خانات في object، و [[class]] كلمة محجوزة في JavaScript، واسم الخاصية في الـ DOM نفسه [[className]]. ونفس الكلام لـ [[htmlFor]]. و [[style]] بياخد object مش string، والأسماء camelCase، والرقم بيتزوّد عليه [[px]] إلا في الخصائص اللي ملهاش وحدة زي [[opacity]] و [[lineHeight]] و [[zIndex]].

وجوه [[{ }]]: النصوص والأرقام بتظهر، و [[null]] و [[undefined]] و [[false]] و [[true]] مبيظهروش، والـ array بتتعرض عناصرها ورا بعض. وأي نص بيتعمله escape لوحده، فلو المستخدم كتب [[<script>]] هيظهر كنص ومش هيشتغل. الاستثناء [[dangerouslySetInnerHTML]] (درس «dangerouslySetInnerHTML»).`,
            when: R`في كل component. والتعليق جوه JSX بيتكتب [[{/* كده */}]] لأن [[//]] هيظهر كنص. ولو معاك HTML كبير جاهز (تصميم أو أيقونات)، محوّل زي [[transform.tools/html-to-jsx]] بيعمل التبديلات المملة، وانت بتراجع.`,
            mistakes: R`ترجّع عنصرين جنب بعض من غير Fragment ([[Adjacent JSX elements must be wrapped]]). وتعرض object مباشرة [[{user}]] بدل خاصية منه. وتنسى تقفل [[<input>]] أو [[<br>]]. وتكتب [[if]] جوه [[{ }]]، والصح ternary أو تحسب القيمة قبل الـ return في متغير. وتكتب [[src="{user.avatar}"]] بعلامات تنصيص حوالين الأقواس: كده بعتّ النص نفسه. وتحط كل الشكل في [[style]]: مفيهاش [[:hover]] ولا media queries.`
          },
          teach: R`## ليه الشكل والمنطق في مكان واحد؟

اتعلمت تفصل: HTML في ملف، و CSS في ملف، و JavaScript في ملف. وده كان منطقي لما الصفحة كلام ثابت والـ JavaScript بتزوّد حركة. لكن في تطبيق زي الحجز، **المنطق هو اللي بيقرر الـ HTML**: الزرار «احجز» ولا «محجوز»؟ الكارت فيه علامة «مفتوح» ولا لأ؟ فلو الاتنين في ملفين، كل تعديل بتعمله مرتين وبتنسى واحدة.

React بتقسم بطريقة تانية: مش HTML لوحده و JS لوحده، لأ: **زرار الحجز لوحده** (شكله ومنطقه)، و**القايمة الجانبية لوحدها**. اللي ليه علاقة ببعض بيتغيّر مع بعض، واللي ملوش علاقة مبيتلمسش.

JSX هو اللي بيخليك تكتب الشكل جوه الـ JavaScript. وأحسن طريقة تتعلم قواعده إنك تاخد HTML سليم وتلزقه وتشوف إيه اللي هيزعل.

---

## ١. حوّل HTML حقيقي لـ JSX

ده HTML سليم ١٠٠٪، شغال في أي صفحة:

~~~html كارت الفرع: HTML
<h2 class="name">فرع المعادي</h2>
<label for="phone">الموبايل</label>
<input id="phone" type="tel" maxlength="11">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="teal" stroke-width="2" stroke-linecap="round"><path d="M4 12l5 5L20 6"/></svg>
~~~

لزقناه جوه [[return (...)]] زي ما هو في مشروع Vite 8.4، وصلّحنا رسالة رسالة.

### القاعدة ١: عنصر واحد من برا

أول رسالة، والصفحة كلها مغطّيها شاشة خطأ:

~~~text Vite
[PARSE_ERROR] Adjacent JSX elements must be wrapped in an enclosing tag.
 4 │     <label for="phone">الموبايل</label>
   │     ┬
   │ Help: Did you want a JSX fragment $__bt<>...</>$__bt?
~~~

[[Adjacent]] يعني جنب بعض. كل tag بيتحوّل لنداء دالة بيرجّع object، و [[return]] بترجّع **قيمة واحدة**، زي ما مينفعش تكتب [[return a b]]. الحل تلفّهم في عنصر: [[<section>]] لو ليه معنى، أو [[<>...</>]] (اسمه **Fragment**) لو مش عايز عنصر زيادة في الصفحة. احنا هنلفّ بـ [[<section class="branch" style="border: 1px solid teal; padding: 12px">]].

### القاعدة ٢: كل tag لازم يتقفل

~~~text Vite
[PARSE_ERROR] Expected corresponding JSX closing tag for 'input'.
 6 │       <input id="phone" type="tel" maxlength="11">
   │        ──┬──
   │          ╰──── Opened here
 8 │     </section>
   │       ───┬───
   │          ╰───── Expected $__bt</input>$__bt
~~~

HTML بيسامح: [[<input>]] و [[<img>]] و [[<br>]] ملهمش قفلة، و [[<li>]] ممكن تسيبها مفتوحة. JSX لأ. اللي ملوش محتوى بيتقفل في نفسه: [[<input ... />]].

### القاعدة ٣: أغلب الأسامي camelCase

دلوقتي الكود بيتحوّل، والـ Console فيه ٥ رسايل بنفس الشكل:

~~~text الـ Console
Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?
Invalid DOM property $__btfor$__bt. Did you mean $__bthtmlFor$__bt?
Invalid DOM property $__btmaxlength$__bt. Did you mean $__btmaxLength$__bt?
Invalid DOM property $__btstroke-width$__bt. Did you mean $__btstrokeWidth$__bt?
Invalid DOM property $__btstroke-linecap$__bt. Did you mean $__btstrokeLinecap$__bt?
~~~

الـ attributes بتبقى **أسامي خانات في object**، وبتتقري كمتغيرات. اسم المتغير مينفعش فيه شرطة، ولا يبقى كلمة محجوزة زي [[class]] و [[for]]. فاتكتبوا camelCase بأسامي الـ DOM نفسها. والرسالة بتقولك الاسم الصح، فانسخه.

والغريب إن الصفحة طلعت صح برضه: React 19 حطت [[class="name"]] في الـ HTML. بس متسيبهاش: [[npm run build]] بيقع عليها ([[Property 'class' does not exist on type ... Did you mean 'className'?]]).

### والـ [[style]] مش نص

الرسالة السادسة وقّعت الصفحة خالص:

~~~text الـ Console
The $__btstyle$__bt prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.
~~~

[[style]] بتاخد object. وده الكارت بعد ما بقى صفر رسايل:

~~~react 190 كارت الفرع: JSX App.tsx
export default function App() {
  return (
    <section className="branch" style={{ border: '1px solid teal', padding: 12 }}>
      <h2 className="name">فرع المعادي</h2>
      <label htmlFor="phone">الموبايل</label>{' '}
      <input id="phone" type="tel" maxLength={11} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="teal" strokeWidth="2" strokeLinecap="round">
        <path d="M4 12l5 5L20 6" />
      </svg>
    </section>
  );
}
~~~

ارجّع أي سطر لشكله القديم في «عدّل وجرّب» وشوف رسالته. و [[{' '}]] مسافة مكتوبة بإيدك: JSX بيرمي السطر الجديد والمسافات اللي بين عنصرين على سطرين، فلو عايز مسافة بينهم قولها.

> **HTML كبير؟** فيه محوّلات بتعمل التبديلات دي ([[transform.tools/html-to-jsx]] اللي وثائق React بترشّحه). استخدمها، بس لازم تفهم الناتج عشان تصلّحه.

---

## ٢. [[{ }]]: شباك على JavaScript

### نص ثابت بعلامات تنصيص، وقيمة بأقواس

| الكتابة | بتبعت إيه |
|---|---|
| [[className="avatar"]] | النص [[avatar]] حرفيًا |
| [[src={photo}]] | قيمة المتغير [[photo]] |
| [[maxLength={11}]] | الرقم 11 |

### مكانين بس

الأقواس بتشتغل في مكانين: **جوه الـ tag كنص** ([[<h1>{name}</h1>]])، و**بعد [[=]] على طول** ([[src={photo}]]). الاتنين دول غلط:

~~~react 150 اقرا الـ Console والصفحة App.tsx
const photo = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="teal"/%3E%3C/svg%3E';

export default function App() {
  return (
    <main>
      <img src={photo} alt="صح" width={40} />
      <img src="{photo}" alt="غلط: الأقواس جوه علامات تنصيص" width={40} />
    </main>
  );
}
~~~

الصورة التانية بتدوّر على ملف اسمه حرفيًا [[{photo}]]، ومش هيلاقيه، ومفيش أي رسالة من React لأن ده نص سليم. والغلطة التانية [[<{tag}>]]: اسم الـ tag نفسه مينفعش يبقى جوه أقواس، ودي بتطلع خطأ كتابة. لو محتاج tag متغيّر حطه في متغير أول حرف فيه كبير: [[const Tag = 'h2']] وبعدها [[<Tag>...</Tag>]].

### نادي دالة جوه الأقواس

أي expression ينفع: حساب، أو دالة جاهزة، أو دالة انت كاتبها:

~~~react 150 App.tsx
const visit = new Date('2027-01-14T17:30:00');

function formatVisit(date: Date) {
  return date.toLocaleString('ar-EG', { weekday: 'long', hour: 'numeric', minute: '2-digit' });
}

export default function App() {
  const price = 300;
  return (
    <main>
      <h3>ميعادك: {formatVisit(visit)}</h3>
      <p>الكشف {price} جنيه، ومع التحليل {price + 150}</p>
    </main>
  );
}
~~~

ركّز في [[{formatVisit(visit)}]]: قوسين الدالة موجودين، فاللي بيتحط هو **ناتجها**. لو كتبت [[{formatVisit}]] تبقى بعتّ الدالة نفسها، و React هتقول [[Functions are not valid as a React child]] ومش هتعرض حاجة.

### [[{{ }}]] مش رمز جديد

القوس اللي برّه معناه «هنا JavaScript»، واللي جوه object عادي. أوضح لما تكتبهم على سطور:

~~~react 170 object فيه الكلام والشكل App.tsx
const branch = {
  name: 'صالون ورد',
  theme: { backgroundColor: '#fde8ef', color: '#8a1c4a' },
};

export default function App() {
  return (
    <div style={branch.theme}>
      <h3>{branch.name}</h3>
      <p style={
        {
          fontWeight: 'bold',
          margin: 0
        }
      }>أول ميعاد فاضي: ٤ العصر</p>
    </div>
  );
}
~~~

[[style={branch.theme}]] قوس واحد لأن الـ object موجود في متغير. و [[style={{ ... }}]] قوسين لأنك كتبت الـ object في مكانه. وده اللي بيخلي JSX بسيط: كل الترتيب والتجميع بتعمله بـ JavaScript العادي.

### إيه بيظهر وإيه لأ

| القيمة | بتظهر؟ |
|---|---|
| [[{'نص'}]] و [[{5}]] | آه |
| [[{0}]] | آه، بيظهر [[0]] |
| [[{true}]] و [[{false}]] و [[{null}]] و [[{undefined}]] | لأ، ومفيش error |
| [[{[1, 2, 3]}]] | العناصر ورا بعض: [[123]] |
| [[{user}]] وهو object | لأ، والصفحة بتقع (قسم ٦) |

---

## ٣. الشكل: [[className]] ولا [[style]]؟

### ملف CSS و [[className]]

[[className]] زي [[class]] في HTML بالظبط، والقواعد في ملف CSS عادي. React مبتفرضش طريقة للـ CSS. في Vite بتعمل import للملف من الـ component وخلاص:

~~~react 190 App.tsx
import './App.css';

export default function App() {
  return (
    <article className="branch">
      <h3>عيادة النخيل</h3>
      <span className="badge">مفتوح دلوقتي</span>
    </article>
  );
}
//// App.css
.branch { border: 1px solid #cdd9d6; border-radius: 14px; padding: 16px; max-width: 300px; }
.branch:hover { border-color: #0b7a6f; }
.branch h3 { margin: 0 0 8px; }
.badge { background: #dff3ee; color: #0b5c53; padding: 2px 10px; border-radius: 99px; font-size: 14px; }
~~~

[[import './App.css']] من غير [[from]]: «حمّل الملف ده»، مش «هات منه حاجة». وخد بالك: القواعد دي بتتطبق على **الصفحة كلها** مش على الـ component ده بس، فاسم زي [[.title]] ممكن يتخانق مع component تاني. (في مشروع من غير أداة build، بتحط [[<link rel="stylesheet">]] في [[index.html]] عادي.)

### [[style]]: للقيمة اللي جاية من الداتا

~~~react 200 نسبة الحجز من الداتا، والباقي CSS App.tsx
import './App.css';

const booked = 14;
const total = 20;

export default function App() {
  return (
    <main>
      <p>اتحجز {booked} من {total}</p>
      <div className="track">
        <div className="fill" style={{ width: (booked / total) * 100 + '%' }} />
      </div>
    </main>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; max-width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; }
~~~

عرض الشريط محدش يعرفه وهو بيكتب الـ CSS، فمكانه [[style]]. اللون والاستدارة معروفين من الأول، فمكانهم [[className]]. ده كلام وثائق React: [[style]] للقيم اللي مش معروفة مقدمًا بس، والباقي classes أكفأ. وكمان [[style]] مفيهاش [[:hover]] ولا media queries.

### الرقم بيبقى [[px]]… إلا لما ميبقاش

**توقّع:** الـ object ده فيه ٤ أرقام. كام واحد هياخد [[px]]؟

~~~react 150 بص على الـ Console App.tsx
export default function App() {
  return (
    <div id="box" style={{ width: 200, opacity: 0.5, lineHeight: 2, zIndex: 3 }}>
      كارت باهت
    </div>
  );
}

// بنقرا الـ HTML بعد ما React ترسمه
setTimeout(() => console.log(document.querySelector('#box')!.getAttribute('style')), 100);
~~~

~~~text الـ Console
width: 200px; opacity: 0.5; line-height: 2; z-index: 3;
~~~

واحد بس. React بتزوّد [[px]] على الأرقام، **إلا** في الخصائص اللي مالهاش وحدة أصلًا: [[opacity]] و [[lineHeight]] و [[zIndex]] و [[fontWeight]] و [[flexGrow]] وأخواتهم. ولو عايز وحدة تانية اكتبها نص: [[padding: '1rem']].

### class بشرط، وكذا class

[[className]] نص، فلو عايز class يتزوّد بشرط ابني النص بـ JavaScript:

~~~react 190 App.tsx
import './App.css';

const slots = { four: 'محجوز', five: 'فاضي' };

export default function App() {
  const isBooked = slots.four === 'محجوز';
  const isLast = true;
  return (
    <main>
      <p className={'slot ' + (isBooked ? 'booked' : '')}>٤:٠٠</p>
      <p className={['slot', !isBooked && 'booked', isLast && 'last'].filter(Boolean).join(' ')}>٥:٠٠</p>
    </main>
  );
}
//// App.css
.slot { border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; max-width: 160px; margin: 0 0 8px; }
.booked { background: #eceff0; border-color: #b9c4c2; color: #6a7775; text-decoration: line-through; }
.last { border-style: dashed; }
~~~

- الأول شرط واحد: [[slot booked]] أو [[slot ]].
- التاني لما الشروط تكتر: array فيها الأسامي، و [[filter(Boolean)]] بيشيل اللي طلع [[false]]، و [[join(' ')]] بيلزق الباقي. طلعوا [[slot booked]] و [[slot last]].

ولو ده بيتكرر في كل حتة، فيه مكتبة صغيرة اسمها [[classnames]] وثائق React بتذكرها: [[cn('slot', { booked: isBooked, last: isLast })]].

---

## ٤. خصائص هتقابلها

### [[hidden]]

[[<p hidden>]] العنصر موجود في الـ DOM ومش ظاهر، لا للعين ولا لقارئ الشاشة. وبتقبل قيمة: [[<p hidden={!isOpen}>]]. الفرق بينها وبين إنك متعرضش العنصر أصلًا في درس «conditional rendering».

### [[data-*]] و [[aria-*]]: الشرطة بتفضل

دول الاستثناء من camelCase، بيتكتبوا زي HTML: [[data-branch="maadi"]] و [[aria-label="إغلاق"]].

~~~react 130 App.tsx
export default function App() {
  return <button data-branch="maadi" aria-label="احجز في فرع المعادي">احجز</button>;
}

setTimeout(() => console.log(document.querySelector('button')!.dataset.branch), 100);
~~~

[[data-*]] بيعلّق نص على العنصر، والكود اللي بره React (اختبار، أو أداة إحصائيات) يقراه بـ [[dataset]]. جوه React نادر ما تحتاجه: الـ component عارف الداتا بتاعته من الـ props والـ state، فميخزنهاش في الـ DOM ويرجع يقراها.

### SVG جوه JSX

كل عناصر SVG شغالة: [[<svg>]] و [[<path>]] و [[<circle>]] و [[<linearGradient>]] وغيرهم، بنفس القاعدة: [[stroke-width]] بقت [[strokeWidth]]، و [[text-anchor]] بقت [[textAnchor]]. واللي فيها [[:]] كمان: [[xlink:href]] بقت [[xlinkHref]] (قديمة، و [[href]] لوحدها بتكفي في المتصفحات الحديثة). ولأن الأيقونة بقت JSX، تاخد لونها من الداتا:

~~~react 150 App.tsx
function Tick({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

export default function App() {
  return <p><Tick color="teal" /> اتأكد الحجز <Tick color="crimson" /></p>;
}
~~~

### «React does not recognize the ... prop»

~~~text الـ Console
React does not recognize the $__btisOpen$__bt prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase $__btisopen$__bt instead. If you accidentally passed it from a parent component, remove it from the DOM element.
~~~

معناها: حطيت على عنصر HTML خاصية ملهاش معنى عند المتصفح. أسبابها الأربعة:

| السبب | الحل |
|---|---|
| عدّيت كل الـ props لعنصر بـ [[<div {...props}>]]، ومنهم واحدة بتاعتك | خد اللي يخصك الأول: [[const { isOpen, ...rest } = props]]، وبعدها [[<div {...rest}>]] (درس «props») |
| عايز تعلّق داتا على العنصر | [[data-open="true"]] |
| خاصية جديدة في المتصفح و React لسه متعرفهاش | اكتبها بحروف صغيرة كلها |
| كتبت الـ component بحرف صغير | [[<MyButton />]] مش [[<myButton />]] |

---

## ٥. المثال كله سطر سطر

~~~react 230 App.tsx
type User = { name: string; avatar: string; isAdmin: boolean };

function Profile({ user }: { user: User }) {
  const initials = user.name.slice(0, 2).toUpperCase();
  return (
    <>
      <img src={user.avatar} alt={user.name} className="avatar" />
      <label htmlFor="bio">Bio</label>
      <textarea id="bio" defaultValue="" />
      <p style={{ color: 'gray', fontSize: 14 }}>{initials}</p>
      {user.isAdmin ? <span>Admin</span> : null}
    </>
  );
}

const circle = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Ccircle cx="20" cy="20" r="20" fill="teal"/%3E%3C/svg%3E';

export default function App() {
  return <Profile user={{ name: 'sara', avatar: circle, isAdmin: true }} />;
}
~~~

- [[type User = {...}]]: TypeScript بس. بيوصف شكل الـ object: [[name]] نص، و [[avatar]] نص (لينك الصورة)، و [[isAdmin]] صح أو غلط.
- [[({ user }: { user: User })]]: الـ component بياخد object واحد (الـ props) و [[{ user }]] بتطلّع منه خانة [[user]]، واللي بعد [[:]] نوعها. التفاصيل في درس «props».
- [[slice(0, 2)]] بتاخد أول حرفين: [[sa]]، و [[toUpperCase()]] بتكبّرهم: [[SA]]. أي حساب مكانه هنا قبل الـ [[return]]، مش جوه الـ JSX.
- [[<>]]: عايزين نرجّع ٥ حاجات من غير [[<div>]] زيادة.
- [[htmlFor="bio"]]: بتربط الـ label بالعنصر اللي [[id]] بتاعه [[bio]]، فلو ضغطت على كلمة Bio المؤشر يروح للخانة.
- [[defaultValue]]: قيمة أولى والمتصفح يمسك الباقي (الفرق بينها وبين [[value]] في درس «controlled input»).
- [[{user.isAdmin ? <span>Admin</span> : null}]]: مفيش [[if]] جوه [[{ }]]، لأن [[{ }]] بتاخد **expression** (حاجة ليها قيمة) و [[if]] جملة. فبنستخدم الـ ternary: [[شرط ? لو صح : لو غلط]]. و [[null]] معناها «متعرضش حاجة».

وده اللي وصل للمتصفح (قسمناه سطور، ومن غير لينك الصورة):

~~~text الناتج (Chrome)
<img alt="sara" class="avatar" src="...">
<label for="bio">Bio</label>
<textarea id="bio"></textarea>
<p style="color: gray; font-size: 14px;">SA</p>
<span>Admin</span>
~~~

React رجّعت [[className]] لـ [[class]]، و [[htmlFor]] لـ [[for]]، و [[fontSize: 14]] لـ [[font-size: 14px]]. ومفيش أي عنصر حوالين الكل: الـ Fragment مبيظهرش.

---

## ٦. الـ error اللي هتشوفه كتير: Objects are not valid

اكتب [[{user}]] بدل [[{initials}]] في الصندوق اللي فوق. الصفحة كلها بتختفي، والرسالة:

~~~text الـ Console
Objects are not valid as a React child (found: object with keys {name, avatar, isAdmin}). If you meant to render a collection of children, use an array instead.
~~~

React بتعرف ترسم نص ورقم وعناصر و arrays منهم، لكن object عادي مش عارفة تحوّله لإيه. والرسالة بتقولك الـ object فيه إيه ([[keys {name, avatar, isAdmin}]])، فتعرف هو مين. الحل تختار الخانة: [[{user.name}]]. ونفس الرسالة مع [[Date]]: حوّله لنص الأول، زي [[formatVisit]].

---

## الخلاصة

| HTML | JSX | ليه |
|---|---|---|
| [[class]] و [[for]] | [[className]] و [[htmlFor]] | كلمتين محجوزين |
| [[maxlength]] و [[stroke-width]] | [[maxLength]] و [[strokeWidth]] | أسامي خانات في object |
| [[data-x]] و [[aria-x]] | زي ما هما | استثناء قديم |
| [[style="font-size: 14px"]] | [[style={{ fontSize: 14 }}]] | object، camelCase، والرقم px إلا في اللي من غير وحدة |
| [[<img>]] | [[<img />]] | أي tag لازم يتقفل |
| أكتر من عنصر | [[<>...</>]] | الـ return قيمة واحدة |
| [[if]] | [[? :]] أو متغير قبل الـ return | [[{ }]] بتاخد expression بس |`,
          lines: [
            R`بيوصف شكل بيانات المستخدم لـ TypeScript: الاسم والصورة نصوص، و [[isAdmin]] صح أو غلط. لو حد بعت user ناقصه حاجة، المحرر هيعلّم عليه قبل ما تشغّل.`,
            R`component بياخد prop اسمها [[user]]. الـ [[{ user }]] destructuring: بنطلّع [[user]] من object الـ props على طول بدل ما نكتب [[props.user]] كل مرة.`,
            R`حساب JavaScript عادي قبل الـ [[return]]: أول حرفين من الاسم بحروف كبيرة. بيتحسب من جديد في كل render، فلو الاسم اتغير الحروف تتغير معاه.`,
            R`القوس عشان الـ JSX على كذا سطر؛ من غيره JavaScript هتحط [[;]] بعد [[return]] وترجّع [[undefined]].`,
            R`Fragment: الـ component بيرجّع حاجة واحدة من بره، و [[<>]] بيلم الصورة والـ label والباقي من غير ما يضيف [[div]] زيادة في الـ DOM (اللي ممكن يبوّظ تنسيق flex أو grid).`,
            R`الأقواس [[{user.avatar}]] بتحط قيمة JavaScript في الـ attribute بدل نص ثابت. [[className]] بدل [[class]] لأن [[class]] كلمة محجوزة في JavaScript، والـ [[/>]] لازم لأن JSX مبتقبلش [[<img>]] من غير قفلة زي HTML.`,
            R`[[htmlFor]] بدل [[for]] (برضه كلمة محجوزة)، وبتطلع في الـ DOM [[for="bio"]]: بتربط الـ label بالعنصر اللي [[id]] بتاعه [[bio]]، فالضغط على الكلمة يحط الـ focus في الخانة وقارئ الشاشة يقرا اسمها.`,
            R`[[defaultValue]] قيمة أولى بس، وبعدها المتصفح هو اللي ماسك النص اللي بيتكتب (uncontrolled). لو كتبت [[value=""]] من غير [[onChange]] الخانة هتتقفل ومحدش يقدر يكتب فيها، و React هتطلع warning.`,
            R`[[style]] في JSX بياخد object مش نص: القوس الأول معناه «JavaScript جاي»، والتاني هو الـ object نفسه. أسامي الخصائص camelCase ([[fontSize]] مش [[font-size]])، و [[14]] هنا بتطلع [[14px]]. (مش كل رقم: [[opacity]] و [[lineHeight]] بيفضلوا من غير وحدة.)`,
            R`مفيش [[if]] جوه JSX لأن المكان ده مستني قيمة مش جملة، فبنستخدم [[? :]]: لو أدمن اعرض الـ span، غير كده [[null]] اللي React مبترسمش منها حاجة.`,
            R`قفلة الـ Fragment: كل اللي جواه اترسم من غير عنصر زيادة.`,
            R`قفلة قوس الـ JSX اللي بعد [[return]].`,
            R`قفلة الـ component [[Profile]].`
          ],
          practice: [
            { lvl: "تطبيق", t: R`**صلّح الكود البايظ:** ده HTML متلزّق جوه component. شغّله واقرا، وصلّح لحد ما الكارت يظهر والـ Console يبقى فاضي. (من قسم ١)`,
              done: R`الكارت ظاهر بخانة التاريخ والخط، والـ Console مفيهوش أحمر، والضغط على «اليوم» بيودّي للخانة.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`export default function App() {
  return (
    <h3 class="title">احجز ميعاد</h3>
    <label for="day">اليوم</label>
    <input id="day" type="date" readonly>
    <hr>
    <p style="color: teal; font-weight: bold">الكشف ٣٠٠ جنيه</p>
  );
}`,
                checks: [
                  { say: R`العنوان والخانة والسعر ظاهرين`, run: R`return !!$('h3.title') && !!$('#day') && text().includes('٣٠٠ جنيه')` },
                  { say: R`الـ label مربوط بالخانة`, run: R`return !!$('label') && $('label').htmlFor === 'day'` },
                  { say: R`السعر لونه teal وخطه تقيل`, run: R`const p = $$('p').find(x => x.textContent.includes('٣٠٠')); return !!p && getComputedStyle(p).color === 'rgb(0, 128, 128)' && getComputedStyle(p).fontWeight === '700'` },
                  { say: R`الخانة للقراية بس، وفيه خط فاصل`, run: R`return !!$('#day') && $('#day').readOnly === true && !!$('hr')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h3') && logs('error').length === 0` }
                ] },
              sol: R`~~~react 220 App.jsx
export default function App() {
  return (
    <>
      <h3 className="title">احجز ميعاد</h3>
      <label htmlFor="day">اليوم</label>
      <input id="day" type="date" readOnly />
      <hr />
      <p style={{ color: 'teal', fontWeight: 'bold' }}>الكشف ٣٠٠ جنيه</p>
    </>
  );
}
~~~

- بالترتيب اللي الرسايل بتطلع بيه: [[<>]] حوالين الكل، ثم قفل [[<input />]] و [[<hr />]]، ثم [[className]] و [[htmlFor]] و [[readOnly]]، ثم [[style]] كـ object.
- [[readonly]] بحروف صغيرة الصفحة كانت شغالة بيها، بس فيه رسالة في الـ Console. متكتفيش بإن «شكلها صح».
- **الغلطة الشائعة:** [[style={ color: 'teal' }]] بقوس واحد: خطأ كتابة، لأن القوس الواحد مستني expression.` },
            { lvl: "تطبيق", t: R`**ابني:** كارت خدمة من الـ object ده، من غير ما تكتب أي كلمة أو رقم منه بإيدك في الـ JSX: الاسم في [[h3]]، والمدة، والسعر بعد الخصم محسوب بدالة [[finalPrice]] بتناديها جوه الأقواس. (من قسم ٢)`,
              done: R`الشروط ✓، ولما تغيّر أي رقم في [[service]] الكارت بيتغير لوحده.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

function finalPrice(price, discount) {
  // رجّع السعر بعد ما تشيل منه discount في المية
}

export default function App() {
  return (
    <article>
      <h3>الاسم هنا</h3>
      <p id="time"></p>
      <p id="price"></p>
    </article>
  );
}`,
                checks: [
                  { say: R`الاسم من الـ object`, run: R`return text('h3').trim() === 'تنضيف أسنان'` },
                  { say: R`المدة ظاهرة ومعاها كلمة «دقيقة»`, run: R`return /40/.test(text('#time')) && /دقيقة/.test(text('#time'))` },
                  { say: R`السعر بعد الخصم [[400]]`, run: R`return /(^|\D)400(\D|$)/.test(text('#price'))` },
                  { say: R`الرقم [[400]] مش مكتوب في الكود، والدالة بتتنادى جوه الأقواس`, run: R`return !/400/.test(src) && /\{\s*finalPrice\(/.test(src)` }
                ] },
              sol: R`~~~react 190 App.jsx
const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

function finalPrice(price, discount) {
  return price - (price * discount) / 100;
}

export default function App() {
  return (
    <article>
      <h3>{service.name}</h3>
      <p id="time">{service.minutes} دقيقة</p>
      <p id="price">{finalPrice(service.price, service.discount)} جنيه بدل {service.price}</p>
    </article>
  );
}
~~~

- [[{finalPrice(...)}]] بتتنادى وقت الرسم، والناتج رقم فبيظهر.
- **الغلطة الشائعة:** تنسى [[return]] جوه [[finalPrice]]، فترجّع [[undefined]] والمكان يفضى من غير رسالة.
- لو كتبت [[<h3>service.name</h3>]] من غير أقواس هتشوف الكلمة نفسها.` },
            { lvl: "تطبيق", t: R`**class بشرط و style من الداتا:** شريط «نسبة الإشغال» لعيادة: عرض [[.fill]] = المحجوز من الكل، ولو النسبة ٨٠٪ أو أكتر الشريط ياخد class زيادة اسمها [[busy]]. (من قسم ٣)`,
              done: R`العرض ٨٥٪ والشريط أحمر، ولو غيّرت [[booked]] لـ 5 يبقى ٢٥٪ ومن غير [[busy]].`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import './App.css';

const booked = 17;
const total = 20;

export default function App() {
  return (
    <main>
      <p>محجوز {booked} من {total}</p>
      <div className="track">
        <div className="fill" />
      </div>
    </main>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }`,
                checks: [
                  { say: R`عرض الشريط ٨٥٪ من ٣٠٠`, run: R`const w = $('.fill').getBoundingClientRect().width; return Math.abs(w - 255) < 1` },
                  { say: R`الشريط واخد [[busy]] ولونه أحمر`, run: R`return $('.fill').classList.contains('busy') && getComputedStyle($('.fill')).backgroundColor === 'rgb(192, 57, 43)'` },
                  { say: R`لسه واخد [[fill]]`, run: R`return !!$('.track > .fill')` },
                  { say: R`الـ class والعرض محسوبين من [[booked]] و [[total]]، مش مكتوبين`, run: R`return !/85|255/.test(src) && /booked\s*\/\s*total/.test(src) && !/className="[^"]*busy/.test(src)` }
                ] },
              sol: R`~~~react 170 App.jsx
import './App.css';

const booked = 17;
const total = 20;

export default function App() {
  const percent = (booked / total) * 100;
  return (
    <main>
      <p>محجوز {booked} من {total}</p>
      <div className="track">
        <div className={'fill ' + (percent >= 80 ? 'busy' : '')} style={{ width: percent + '%' }} />
      </div>
    </main>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }
~~~

- [[percent]] محسوب مرة قبل الـ return ومستخدم مرتين، بدل ما الحساب يتكرر جوه الـ JSX.
- [[width: percent + '%']] نص، عشان لو سبته رقم React هتكتب [[85px]].
- المسافة في [['fill ']] مهمة: من غيرها هتطلع class واحدة اسمها [[fillbusy]].
- اللون مكانه الـ class مش [[style]]: عندك حالتين معروفين، مش قيمة من الداتا.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب اللي هيظهر في الصفحة بالظبط لكل سطر، وبعدين شغّل الحل. (من «إيه بيظهر وإيه لأ» و «مكانين بس»)

~~~jsx
const n = 0;
<p>أ: {n}</p>
<p>ب: {n > 0}</p>
<p>ج: {null}{undefined}</p>
<p>د: {[1, 2, 3]}</p>
<p>هـ: {'{n}'}</p>
<p>و: {n + 1} {'+'} 1</p>
~~~`,
              done: R`٦ إجابات مكتوبة قبل التشغيل، وعرفت سطر «أ» ليه مش فاضي.`,
              sol: R`~~~react 230 App.jsx
const n = 0;

export default function App() {
  return (
    <main>
      <p>أ: {n}</p>
      <p>ب: {n > 0}</p>
      <p>ج: {null}{undefined}</p>
      <p>د: {[1, 2, 3]}</p>
      <p>هـ: {'{n}'}</p>
      <p>و: {n + 1} {'+'} 1</p>
    </main>
  );
}
~~~

~~~text الناتج
أ: 0
ب:
ج:
د: 123
هـ: {n}
و: 1 + 1
~~~

- **أ:** الصفر رقم، فبيظهر. دي أصل باج مشهور هتقابله في درس «conditional rendering».
- **ب:** [[n > 0]] قيمتها [[false]]، ومبتظهرش.
- **هـ:** النص [[{n}]] نفسه، لأنه جوه علامات تنصيص. كده بتكتب أقواس حقيقية في الصفحة.` },
            { lvl: "تحدي", t: R`**أيقونة من HTML لـ JSX:** المصمم بعتلك SVG ده. حوّله لـ component اسمه [[ClockIcon]] بياخد لونه من prop اسمها [[color]]، واعرضه مرتين بلونين. (من «SVG جوه JSX»)`,
              done: R`ساعتين بلونين مختلفين، والـ Console فاضي، والرسمة مكتوبة مرة واحدة.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`/* ملف المصمم:
<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="9">
  <path d="M12 7v5l3 3">
</svg>
*/

export default function App() {
  return (
    <p>
      مواعيد العمل
    </p>
  );
}`,
                checks: [
                  { say: R`[[ClockIcon]] اترسم مرتين`, run: R`return renders('ClockIcon') === 2` },
                  { say: R`كل ساعة فيها الدايرة والعقارب`, run: R`return $$('svg').length === 2 && $$('svg').every(s => s.querySelector('circle') && s.querySelector('path'))` },
                  { say: R`اللونين مختلفين`, run: R`const c = $$('svg').map(s => getComputedStyle(s).stroke); return c.length === 2 && c[0] !== c[1] && !c.includes('none')` },
                  { say: R`سُمك الخط وصل للمتصفح`, run: R`return $$('svg').length === 2 && $$('svg').every(s => s.getAttribute('stroke-width') === '2')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('svg').length === 2 && logs('error').length === 0` }
                ] },
              sol: R`~~~react 170 App.jsx
function ClockIcon({ color }) {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export default function App() {
  return (
    <p>
      <ClockIcon color="teal" /> مواعيد العمل <ClockIcon color="orange" />
    </p>
  );
}
~~~

- ٣ أسامي اتغيرت لـ camelCase، و [[<circle>]] و [[<path>]] اتقفلوا في نفسهم. [[viewBox]] كانت camelCase من الأول في SVG نفسه.
- [[aria-hidden="true"]]: الأيقونة زينة جنب كلام، فقارئ الشاشة يعدّيها. وبالشرطة، لأن [[aria-*]] مستثناة.
- في مشروعك بـ TypeScript الـ parameter هيبقى [[({ color }: { color: string })]].` }
          ],
          sol: R`**[[class]]:** الصفحة بتفضل شغالة، والـ Console فيه [[Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?]]. في مشروعك المحرر كمان هيعلّم عليها، و [[npm run dev]] شغال بالصدفة، والـ build ([[tsc -b]]) هيقع.

**[[{user}]]:** الصفحة كلها بتختفي، والرسالة [[Objects are not valid as a React child (found: object with keys {name, avatar, isAdmin})]]. React بترسم نصوص وأرقام و elements و arrays منهم، لكن object عادي متعرفش ترسمه إزاي. الحل إنك تختار الحقل اللي عايزه: [[{user.name}]]. ولو شفت نفس الـ error مع [[Date]]، نفس السبب: حوّله لنص الأول.`,
          ref: [{ t: "React: Writing Markup with JSX", url: "https://react.dev/learn/writing-markup-with-jsx" }, { t: "React: JavaScript in JSX with Curly Braces", url: "https://react.dev/learn/javascript-in-jsx-with-curly-braces" }, { t: "React: Quick Start, Adding styles", url: "https://react.dev/learn#adding-styles" }, { t: "React DOM: Common components (style, hidden, data-*)", url: "https://react.dev/reference/react-dom/components/common" }, { t: "React DOM: Applying CSS styles", url: "https://react.dev/reference/react-dom/components/common#applying-css-styles" }, { t: "React DOM: All SVG components", url: "https://react.dev/reference/react-dom/components#all-svg-components" }, { t: "React: Unknown Prop Warning", url: "https://react.dev/warnings/unknown-prop" }]
        },
        {
          cmd: "props",
          title: "ابعت بيانات من component لـ component",
          learn: R`تبعت أي قيمة من الأب للابن، وتقراها بـ destructuring وقيمة افتراضية (وتعرف إمتى الافتراضي مبيشتغلش)، وتعدّي props بالجملة، وتشوف إن الـ props بتتغيّر من فوق بس.`,
          out: R`كارت خدمة واحد معروض ٤ مرات ببيانات مختلفة، وساعة بتتحدّث كل ثانية والابن مش عارف مين بيحدّثها.`,
          pre: [{ to: "react/JSX", why: R`الأقواس [[{ }]] و [[{{ }}]] من هناك` }, { to: "js/object destructuring و spread", why: R`الـ props بتتقري بيها، وبتتعدّى بـ [[...]]` }, { to: "js/default و rest و spread", why: R`القيمة الافتراضية و [[...rest]] في الـ parameters` }],
          desc: R`الـ props هي مدخلات الـ component، زي arguments الدالة: الأب بيبعتها كـ attributes، والابن بيستلمها في object واحد وبيعمله destructuring.

الـ props للقراية بس، والابن ميعدّلش فيها أبدًا. لما القيمة تتغير، الأب هو اللي بيبعت props جديدة. ولو الـ component محتاج يغيّر حاجة بنفسه، دي state (درس «useState»). والقيم الافتراضية بتتكتب في الـ destructuring نفسه.`,
          example: R`type ButtonProps = {
  label: string
  variant?: 'primary' | 'ghost'
  onClick: () => void
}
function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={$__btbtn btn-$__{variant}$__bt} onClick={onClick}>{label}</button>
}
export default function App() {
  return <Button label="Save" onClick={() => alert('saved')} />
}`,
          try: R`في مشروعك استخدم [[Button]] تلات مرات بـ labels مختلفة وواحد منهم [[variant="ghost"]]. بعدين اكتب [[variant="red"]]، وقبل ما تشوف قول: الصفحة هتقع ولا المحرر بس اللي هيزعل؟`,
          flag: "script",
          deep: {
            why: R`نفس الزرار بيظهر في عشرين مكان بكلام وتصرف مختلف. بدل ما تنسخه عشرين مرة، بتعمله مرة واحدة والفرق يجي من الـ props. والبيانات بتنزل في اتجاه واحد (من الأب للابن)، فلما قيمة تطلع غلط بتعرف تدوّر عليها فين.`,
            how: R`[[<Button label="Save" onClick={fn} />]] بيتحوّل لـ object فيه [[props: { label: 'Save', onClick: fn }]]، و React بتنادي [[Button(props)]] وقت الرسم. النص بيتكتب بين علامات تنصيص، وأي حاجة تانية (رقم، أو دالة، أو object) بين [[{ }]]. و [[<Button disabled />]] من غير قيمة معناها [[disabled={true}]].

لما الأب يترسم من جديد، أولاده بيترسموا وبيستلموا props object جديد، حتى لو القيم نفسها. ده عادي ورخيص غالبًا، وفيه طرق تمنعه لو لزم (درس «إمتى بيعيد الرسم» ودرس «React.memo»).

في وضع التطوير React بتعمل freeze للـ props object، فلو حاولت [[props.label = 'x']] هيرمي error. ده مقصود: الـ component لازم يعامل الـ props كقيمة ثابتة.`,
            when: R`أي بيانات الـ component محتاجها ومش هو صاحبها: النص، والبيانات اللي هيعرضها، والدوال اللي هينادي عليها لما حاجة تحصل (callbacks).`,
            mistakes: R`تعدّل prop جوه الابن. وتنسى القوسين [[{ }]] في [[function Button({ label })]]: [[function Button(label)]] بتاخد الـ object كله في [[label]]، و React بتقول [[Objects are not valid as a React child]]. وتعتمد على القيمة الافتراضية مع [[null]] جاية من السيرفر: مبتشتغلش. وتعدّي [[{...props}]] لعنصر HTML ومعاها حاجة بتاعتك، فيطلع [[React does not recognize the ... prop]]. وفي TypeScript تنسى [[?]] للـ prop الاختيارية، فكل اللي بيستخدم الـ component يضطر يبعتها.`
          },
          teach: R`## المشكلة: تلات كروت، ونفس الكلام

في تمرين الـ refactor في أول درس كان عندنا [[<ClinicCard />]] مرتين، والاتنين «عيادة النخيل»، لأن الاسم مكتوب جوه الـ component. محتاج نفس الكارت باسم وسعر مختلف كل مرة. اعمل الاسم **مدخل** زي أي دالة:

~~~react 260 كارت واحد، تلات خدمات App.tsx
import './App.css';

function ServiceCard({ name, price }: { name: string; price: number }) {
  return (
    <article className="service">
      <h3>{name}</h3>
      <p>{price} جنيه</p>
    </article>
  );
}

export default function App() {
  return (
    <main className="grid">
      <ServiceCard name="كشف" price={300} />
      <ServiceCard name="تنضيف أسنان" price={450} />
      <ServiceCard name="متابعة" price={100} />
    </main>
  );
}
//// App.css
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }
.service { border: 1px solid #cdd9d6; border-radius: 12px; padding: 12px; }
.service h3 { margin: 0 0 6px; font-size: 17px; }
.service p { margin: 0; color: #0b5c53; }
~~~

زوّد خدمة رابعة في «عدّل وجرّب»: سطر واحد.

انت بتستخدم props من أول يوم من غير ما تاخد بالك: [[src]] و [[alt]] و [[className]] و [[width]] في [[<img>]] كلها props. الفرق إن عناصر HTML ليها أسامي محددة من معيار HTML، و **الـ components بتاعتك انت اللي بتختار أساميها**.

---

## ١. الخطوتين: الأب يبعت، والابن يستلم

### الأب بيبعت

~~~tsx
<ServiceCard name="كشف" price={300} doctor={{ name: 'د. سلمى', years: 12 }} />
~~~

النص بين علامات تنصيص، وأي حاجة تانية بين [[{ }]]: رقم، أو object (القوسين الاتنين من درس «JSX»)، أو array، أو دالة. وكلمة لوحدها زي [[<ServiceCard featured />]] معناها [[featured={true}]].

### الابن بيستلم object واحد

React بتنادي [[ServiceCard(props)]]، و [[props]] ده object فيه كل الـ attributes. الشكلين دول نفس الحاجة بالظبط:

~~~tsx
function ServiceCard(props: { name: string; price: number }) {
  return <h3>{props.name}: {props.price}</h3>
}

function ServiceCard({ name, price }: { name: string; price: number }) {
  return <h3>{name}: {price}</h3>
}
~~~

التاني هو اللي هتشوفه في كل حتة: destructuring بيطلّع كل خانة في متغير باسمها. ركّز في القوسين [[{ }]] جوه [[( )]]. من غيرهم [[function ServiceCard(name)]] هياخد الـ object كله في متغير اسمه [[name]].

والأب والابن بقوا مستقلين: تغيّر السعر في الأب من غير ما تفتح ملف الكارت، وتغيّر شكل الكارت من غير ما تعرف مين بيستخدمه.

> **النوع بيتقري إزاي؟** [[: { name: string; price: number }]] بعد القوس معناها «الـ object ده فيه [[name]] نص و [[price]] رقم». ده TypeScript: لو الأب نسي [[price]] أو كتبه نص، المحرر هيعلّم عليه. وبيتشال كله وقت الـ build، المتصفح عمره ما بيشوفه. ولما يطول بنكتبه لوحده فوق باسم، زي [[type ButtonProps = {...}]] في المثال.

---

## ٢. القيمة الافتراضية، والـ [[null]] اللي بيعدّي منها

~~~tsx
function ServiceCard({ name, price = 100 }: Props)
~~~

[[price = 100]] معناها «لو مجاش سعر، خليه 100». **توقّع:** الأربع سطور دول، كل واحد هيعرض كام؟

~~~react 200 قبل ما تبص على النتيجة، اكتب ٤ أرقام App.tsx
type Props = { name: string; price?: number | null };

function Service({ name, price = 100 }: Props) {
  return <p>{name}: {price} جنيه</p>;
}

export default function App() {
  return (
    <main>
      <Service name="مبعتناش سعر" />
      <Service name="بعتنا undefined" price={undefined} />
      <Service name="بعتنا صفر" price={0} />
      <Service name="بعتنا null" price={null} />
    </main>
  );
}
~~~

~~~text الناتج
مبعتناش سعر: 100 جنيه
بعتنا undefined: 100 جنيه
بعتنا صفر: 0 جنيه
بعتنا null:  جنيه
~~~

الافتراضي بيشتغل مع **الناقص و [[undefined]] بس**. [[0]] قيمة حقيقية فبتفضل، و [[null]] كمان بتفضل، وبتظهر فاضية. ودي بتوجع لأن قواعد البيانات بترجّع [[null]] للخانة الفاضية. لو عايز تمسك الاتنين: [[{price ?? 'بيتحدد بعد الكشف'}]] جوه الـ JSX. ([[??]] يعني: لو الشمال [[null]] أو [[undefined]] خد اليمين.)

و [[price?: number | null]]: الـ [[?]] معناها اختياري، والخط الرأسي معناه «أو».

---

## ٣. الـ props بتتغيّر مع الوقت، بس من فوق

الابن ده بيعرض وقت. مفيش جواه أي حاجة بتحسب وقت ولا بتستنى:

~~~react 230 بص على الـ Console كل ثانية main.tsx
import { createRoot } from 'react-dom/client';

let lastProps: object | null = null;

function Clock(props: { time: string; color: string }) {
  console.log('time =', props.time, '| نفس الـ object؟', props === lastProps);
  lastProps = props;   // للتجربة بس: متغيّرش متغيرات برّه الـ component في كودك
  return <h2 style={{ color: props.color }}>{props.time}</h2>;
}

const root = createRoot(document.getElementById('root')!);
function draw() {
  const now = new Date().toLocaleTimeString('ar-EG');
  root.render(<Clock time={now} color="teal" />);
}
draw();
const timer = setInterval(draw, 1000);
setTimeout(() => clearInterval(timer), 5000);   // كفاية ٥ ثواني
~~~

كل سطر في الـ Console فيه وقت جديد، و [[نفس الـ object؟ false]] كل مرة. يعني الـ props **لقطة**: كل رسمة ليها object جديد بقيمه، والقديم بيترمي. الابن مش «بيتحدّث»، ده بيتنادى تاني بمدخلات تانية.

(التلات سطور بتوع [[setInterval]] بيلعبوا دور الأب اللي بيغيّر. في الوحدة الجاية الأب هيبقى component عنده state.)

### طب لو الابن غيّرها بنفسه؟

~~~react 170 App.tsx
function Service(props: { name: string }) {
  props.name = 'مجاني';
  return <p>{props.name}</p>;
}

export default function App() {
  return <Service name="كشف" />;
}
~~~

~~~text الـ Console
Uncaught TypeError: Cannot assign to read only property 'name' of object '#<Object>'
~~~

والصفحة كلها بتختفي. React قافلة الـ object ([[Object.isFrozen(props)]] رجّعت [[true]] عندنا في التطوير). القفل ده في التطوير بس: بنينا نسخة إنتاج من نفس الملف وعرضت «مجاني» من غير أي رسالة. فمتعتمدش عليه، و ESLint بيمسكها قبل كده ([[react-hooks/immutability]]). وليه القاعدة؟ لو الابن غيّر قيمة الأب باعتها، الأب فاكر حاجة والشاشة فيها حاجة تانية.

محتاج تحسب حاجة من الـ prop؟ متغير جديد: [[const label = name.trim()]]. محتاج قيمة المستخدم بيغيّرها؟ دي state.

---

## ٤. تعدّي الـ props بالجملة: [[{...props}]]

أحيانًا component بيلف واحد تاني وبيعدّيله كل اللي جاله:

~~~tsx بالاسم
function FeaturedService({ name, price, minutes }: ServiceProps) {
  return <div className="featured"><ServiceCard name={name} price={price} minutes={minutes} /></div>
}
~~~

~~~tsx بالـ spread
function FeaturedService(props: ServiceProps) {
  return <div className="featured"><ServiceCard {...props} /></div>
}
~~~

[[{...props}]] معناها «حط كل خانات الـ object ده كـ attributes». التانية أقصر، والأولى أوضح: بتقول إيه اللي بيعدّي. وثائق React بتقول استخدمها بحساب: لو لقيتها في كل component تاني، غالبًا محتاج تقسّم بطريقة تانية وتبعت JSX في [[children]] (الدرس الجاي).

### الفخ: تعدّيها لعنصر HTML

~~~react 150 اقرا الـ Console وصلّحها App.tsx
type Props = { featured: boolean; title: string };

function Badge(props: Props) {
  return <span {...props}>{props.featured ? 'الأكتر طلبًا' : 'خدمة'}</span>;
}

export default function App() {
  return <Badge featured={true} title="حجزها ٤٠ واحد الأسبوع ده" />;
}
~~~

~~~text الـ Console (المهم منه)
Received $__bttrue$__bt for a non-boolean attribute $__btfeatured$__bt.
~~~

[[title]] خاصية HTML سليمة، بس [[featured]] بتاعتك انت والـ [[<span>]] ميعرفهاش. خد اللي يخصك، وعدّي الباقي:

~~~tsx
function Badge({ featured, ...rest }: Props) {
  return <span {...rest}>{featured ? 'الأكتر طلبًا' : 'خدمة'}</span>
}
~~~

[[...rest]] بيلم كل اللي متاخدش بالاسم، يعني [[title]] هنا.

---

## ٥. المثال: زرار بدالة جاية من الأب

~~~react 150 App.tsx
type ButtonProps = {
  label: string;
  variant?: 'primary' | 'ghost';
  onClick: () => void;
};

function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={$__btbtn btn-$__{variant}$__bt} onClick={onClick}>{label}</button>;
}

export default function App() {
  return <Button label="Save" onClick={() => alert('saved')} />;
}
~~~

(جوه الدرس [[alert]] بيتكتب في الـ Console بدل ما يفتح شباك.)

| السطر | معناه |
|---|---|
| [[label: string]] | نص، و**إجباري**: لو الأب نسيه TypeScript يعترض |
| [[variant?:]] | [[?]] معناها اختياري |
| [['primary']] والخط الرأسي و [['ghost']] | القيمة لازم تبقى واحدة من النصين دول بالظبط، مش أي string (اسمه union) |
| [[onClick: () => void]] | دالة مبتاخدش حاجة ([[()]]) ومبترجّعش حاجة مهمة ([[void]]) |

- [[$__btbtn btn-$__{variant}$__bt]] ده template literal: [[$__{variant}]] بتتبدّل بقيمة المتغير، فيطلع [[btn btn-primary]].
- [[onClick={onClick}]]: الشمال الـ event بتاع عنصر [[<button>]]، واليمين الدالة اللي الأب بعتها. الابن مش عارف الدالة بتعمل إيه، ومش محتاج. ده الطريق اللي الابن بيبلّغ بيه الأب: البيانات بتنزل props، والأخبار بتطلع بنداء دالة. (التفاصيل في درس «events».)
- [[onClick={() => alert('saved')}]] دالة بتتنادى **وقت الضغط**. لو كتبت [[onClick={alert('saved')}]] الـ alert هيطلع وقت الرسم.

### اللي بيحصل مع [[variant="red"]]

~~~text tsc
error TS2322: Type '"red"' is not assignable to type '"primary" | "ghost" | undefined'.
~~~

المسموح [[primary]] أو [[ghost]] أو [[undefined]] (الأخيرة جت من [[?]]). والصفحة نفسها شغالة والزرار طالع بـ [[btn btn-red]] من غير شكل، لأن Vite في التطوير بيشيل الأنواع من غير ما يفحصها. [[npm run build]] هو اللي بيقع.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[<Button label="Save" />]] | الأب بيبعت، والنص بين علامات تنصيص |
| [[price={300}]] | أي حاجة غير النص بين [[{ }]] |
| [[function Button({ label })]] | الابن بيستلم object ويعمل destructuring |
| [[variant = 'primary']] | قيمة للناقص و [[undefined]] بس، مش [[null]] ولا [[0]] |
| [[{...rest}]] | عدّي الباقي، بعد ما تاخد اللي يخصك |
| الـ props | لقطة للقراية بس. اللي يغيّرها هو الأب |`,
          lines: [
            R`بيعرّف شكل الـ props اللي [[Button]] بيقبلها. فايدته إن أي حد يستخدم الزرار غلط (ينسى label أو يبعت variant مش موجود) المحرر يعلّم عليه على طول.`,
            R`نص الزرار، وإجباري لأن مفيش [[?]] بعد اسمه، فـ [[<Button />]] من غير label هيبقى خطأ في TypeScript.`,
            R`شكل الزرار. الـ [[?]] معناها اختياري، والنوع بيحصر القيم في [['primary']] أو [['ghost']] بس، فلو حد كتب [['danger']] هيتعلّم عليه بدل ما يطلع زرار من غير تنسيق.`,
            R`prop من نوع دالة: الأب بيبعتها، والزرار بيناديها لما يتداس. ده الطريق اللي الابن يبلّغ بيه الأب بحاجة، لأن الـ props بتنزل من الأب للابن بس.`,
            R`قفلة الـ type.`,
            R`بيطلّع الـ props التلاتة بـ destructuring، و [[variant = 'primary']] قيمة افتراضية بتتستخدم لو الأب مبعتش variant (أو بعت [[undefined]]). والـ [[: ButtonProps]] بتربط الـ props بالشكل اللي فوق.`,
            R`الكلاس بيتبني بـ template literal، فيطلع [[btn btn-primary]] أو [[btn btn-ghost]] حسب الـ prop. [[onClick={onClick}]] بيدّي الزرار الدالة نفسها من غير ما يناديها، و [[{label}]] بيحط النص جوه الزرار.`,
            R`قفلة الـ component [[Button]].`,
            R`الأب: الـ component اللي بيستخدم [[Button]] وبيقرر هيبعتله إيه.`,
            R`النص الثابت بيتبعت بين علامات تنصيص ([[label="Save"]])، وأي قيمة JavaScript زي الدالة بتتبعت بين [[{ }]]. مبعتناش variant، فهيبقى [[primary]]. ولو كتبت [[onClick={alert('saved')}]] من غير [[() =>]] الـ alert هيطلع وقت الرسم مش وقت الضغط.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ابني:** خلّي [[DoctorCard]] ياخد [[name]] و [[specialty]] و [[years]]، واعرضه للتلات دكاترة دول: د. سلمى (أسنان، ١٢ سنة)، د. كريم (علاج طبيعي، ٧ سنين)، د. هبة (جلدية، سنة ٢٠). السنين رقم مش نص. (من قسم ١)`,
              done: R`تلات كروت مختلفة من component واحد.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`function DoctorCard() {
  return (
    <article>
      <h3>الاسم</h3>
      <p>التخصص، خبرة ؟ سنة</p>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <DoctorCard />
    </main>
  );
}`,
                checks: [
                  { say: R`[[DoctorCard]] اترسم ٣ مرات`, run: R`return renders('DoctorCard') === 3` },
                  { say: R`التلات أسامي بالترتيب`, run: R`return $$('article h3').map(h => h.textContent.trim()).join('|') === 'د. سلمى|د. كريم|د. هبة'` },
                  { say: R`التخصص والسنين جنب كل اسم`, run: R`const p = $$('article p').map(x => x.textContent); return p.length === 3 && /أسنان/.test(p[0]) && /12/.test(p[0]) && /طبيعي/.test(p[1]) && /7/.test(p[1]) && /جلدية/.test(p[2]) && /20/.test(p[2])` },
                  { say: R`السنين اتبعتت رقم بين أقواس`, run: R`return (src.match(/years=\{\s*\d+\s*\}/g) || []).length === 3` }
                ] },
              sol: R`~~~react 260 App.jsx
function DoctorCard({ name, specialty, years }) {
  return (
    <article>
      <h3>{name}</h3>
      <p>{specialty}، خبرة {years} سنة</p>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <DoctorCard name="د. سلمى" specialty="أسنان" years={12} />
      <DoctorCard name="د. كريم" specialty="علاج طبيعي" years={7} />
      <DoctorCard name="د. هبة" specialty="جلدية" years={20} />
    </main>
  );
}
~~~

- [[years={12}]] رقم، و [[years="12"]] نص. الشكل واحد هنا، بس لو حبيت بعدين تعمل [[years + 1]] النص هيديك [[121]].
- **الغلطة الشائعة:** [[function DoctorCard(name, specialty, years)]] من غير [[{ }]]. الـ component بياخد parameter **واحد**، فـ [[name]] هيبقى الـ object كله والصفحة هتقع.` },
            { lvl: "تطبيق", t: R`**صلّح:** السيرفر بيبعت [[null]] للخدمة اللي سعرها لسه متحددش. الكارت التالت طالع «السعر: جنيه» والرابع «السعر: 0 جنيه». المطلوب: [[null]] والناقص يعرضوا «بيتحدد بعد الكشف»، والصفر يعرض «مجاني». (من قسم ٢)`,
              done: R`الأربع كروت: ٣٠٠ جنيه، بيتحدد بعد الكشف، بيتحدد بعد الكشف، مجاني.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`function Service({ name, price = 'بيتحدد بعد الكشف' }) {
  return <p>{name}، السعر: {price} جنيه</p>;
}

export default function App() {
  return (
    <main>
      <Service name="كشف" price={300} />
      <Service name="تقويم" />
      <Service name="زراعة" price={null} />
      <Service name="استشارة أونلاين" price={0} />
    </main>
  );
}`,
                checks: [
                  { say: R`الكشف ٣٠٠ جنيه`, run: R`return /300 جنيه/.test($$('p')[0].textContent)` },
                  { say: R`التقويم (ناقص) «بيتحدد بعد الكشف» من غير كلمة «جنيه»`, run: R`const t = $$('p')[1].textContent; return t.includes('بيتحدد بعد الكشف') && !t.includes('جنيه')` },
                  { say: R`الزراعة ([[null]]) زيها`, run: R`const t = $$('p')[2].textContent; return t.includes('بيتحدد بعد الكشف') && !t.includes('جنيه')` },
                  { say: R`الصفر بقى «مجاني»`, run: R`const t = $$('p')[3].textContent; return t.includes('مجاني') && !t.includes('0')` },
                  { say: R`[[App]] متغيّرتش: لسه بتبعت [[null]] و [[0]]`, run: R`return /price=\{null\}/.test(src) && /price=\{0\}/.test(src)` }
                ] },
              sol: R`~~~react 230 App.jsx
function priceText(price) {
  if (price === null || price === undefined) return 'بيتحدد بعد الكشف';
  if (price === 0) return 'مجاني';
  return price + ' جنيه';
}

function Service({ name, price }) {
  return <p>{name}، السعر: {priceText(price)}</p>;
}

export default function App() {
  return (
    <main>
      <Service name="كشف" price={300} />
      <Service name="تقويم" />
      <Service name="زراعة" price={null} />
      <Service name="استشارة أونلاين" price={0} />
    </main>
  );
}
~~~

- القيمة الافتراضية اتشالت: كانت بتمسك الناقص بس، والـ [[null]] بيعدّي من جنبها.
- **الحل القصير اللي بيقع:** [[{price || 'بيتحدد بعد الكشف'}]]. الصفر عند [[||]] زي [[null]]، فالاستشارة المجانية هتطلع «بيتحدد بعد الكشف». [[??]] بيفرّق بينهم، بس لسه محتاج حالة «مجاني».
- دالة صغيرة برّه الـ component أوضح من ٣ شروط جوه الـ JSX، وتقدر تختبرها لوحدها.` },
            { lvl: "تطبيق", t: R`**صلّح التحذير:** [[Chip]] بيعدّي كل حاجة لـ [[<span>]]، فالـ Console أحمر. صلّحها بحيث [[tone]] تختار الـ class، وأي خاصية HTML تانية ([[title]] و [[id]]) تفضل واصلة لوحدها من غير ما تكتبها بالاسم. (من قسم ٤)`,
              done: R`الـ Console فاضي، و [[title]] و [[id]] واصلين للـ span، والـ class صح.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import './App.css';

function Chip(props) {
  return <span {...props}>{props.text}</span>;
}

export default function App() {
  return (
    <p>
      <Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد ١٠ مساءً" />{' '}
      <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك ٩" />
    </p>
  );
}
//// App.css
.chip { padding: 2px 12px; border-radius: 99px; }
.green { background: #dff3ee; }
.red { background: #fbe1dd; }`,
                checks: [
                  { say: R`الكلام ظاهر، والاتنين واخدين class اسمها [[chip]]`, run: R`return $$('span.chip').map(s => s.textContent.trim()).join() === 'مفتوح,زحمة'` },
                  { say: R`الأول [[green]] والتاني [[red]]`, run: R`return !!$('span#open.green') && !!$('span#busy.red')` },
                  { say: R`الـ [[title]] واصل للاتنين`, run: R`return $('#open').title === 'لحد ١٠ مساءً' && $('#busy').title === 'قدّامك ٩'` },
                  { say: R`مفيش [[tone]] ولا [[text]] على الـ HTML`, run: R`return !$('span[tone]') && !$('span[text]')` },
                  { say: R`الـ Console فاضي، و [[title]] مش مكتوبة بالاسم جوه [[Chip]]`, run: R`return logs('error').length === 0 && !/title=\{/.test(src)` }
                ] },
              sol: R`~~~react 150 App.jsx
import './App.css';

function Chip({ text, tone, isLive, ...rest }) {
  return <span className={'chip ' + tone} data-live={isLive} {...rest}>{text}</span>;
}

export default function App() {
  return (
    <p>
      <Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد ١٠ مساءً" />{' '}
      <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك ٩" />
    </p>
  );
}
//// App.css
.chip { padding: 2px 12px; border-radius: 99px; }
.green { background: #dff3ee; }
.red { background: #fbe1dd; }
~~~

- ٣ خانات بتاعتنا اتاخدت بالاسم، و [[...rest]] فيها [[id]] و [[title]] بس.
- [[isLive]] لو محتاجها على العنصر (لاختبار مثلًا) بتبقى [[data-live]]. ولو مش محتاجها، خدها ومتستخدمهاش.
- **اللي بيعدّي بالعين:** [[tone]] و [[text]] كلمات بحروف صغيرة، فـ React مطلّعتش عليهم تحذير وحطتهم في الـ HTML. التحذير جه على [[isLive]] بس. يعني «الـ Console فاضي» لوحده مش كفاية.
- مكان [[{...rest}]] مهم: لو جه بعد [[className]] والأب بعت [[className]]، بتاع الأب هيكسب.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** كل سطر، الابن هيستلم إيه بالظبط (القيمة ونوعها)؟ (من قسم ١ و ٢)

~~~jsx
<Box a="5" />
<Box a={5} />
<Box a />
<Box a={{ x: 1 }} />
<Box a={undefined} />        // جوه الابن: function Box({ a = 'فاضي' })
<Box {...{ a: 1 }} a={2} />
~~~`,
              done: R`٦ إجابات قبل التشغيل، وعرفت الأخير ليه ٢ مش ١.`,
              sol: R`~~~react 120 App.jsx
function Box({ a = 'فاضي' }) {
  console.log(typeof a, JSON.stringify(a));
  return null;
}

export default function App() {
  return (
    <>
      <Box a="5" />
      <Box a={5} />
      <Box a />
      <Box a={{ x: 1 }} />
      <Box a={undefined} />
      <Box {...{ a: 1 }} a={2} />
    </>
  );
}
~~~

~~~text الـ Console
string "5"
number 5
boolean true
object {"x":1}
string "فاضي"
number 2
~~~

- الأول والتاني شكلهم واحد على الشاشة، ونوعين مختلفين.
- الأخير: الـ attributes بتتكتب في object بالترتيب من الشمال لليمين، واللي بعد بيكتب فوق اللي قبل. لو قلبتهم ([[a={2} {...{ a: 1 }}]]) الناتج 1.` },
            { lvl: "تحدي", t: R`**مين المفروض يغيّرها؟** الكود ده بيزوّد عدد المستنيين جوه الابن. شغّله واقرا الـ error، وصلّحه من غير ما الابن يكتب في الـ prop: الابن يعرض «قدّامك س»، واللي هو عدد المستنيين **ناقص انت**. (من قسم ٣)`,
              done: R`الصفحة ظاهرة، والرقم صح مع ٥ ومع ١ (اللي يعرض «دورك دلوقتي»)، و ESLint مش هيزعل.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`function Queue(props) {
  props.waiting = props.waiting - 1;
  return <p>قدّامك {props.waiting}</p>;
}

export default function App() {
  return (
    <main>
      <Queue waiting={5} />
      <Queue waiting={1} />
    </main>
  );
}`,
                checks: [
                  { say: R`الأول «قدّامك 4»`, run: R`return !!$('main p') && /قدّامك 4/.test($$('main p')[0].textContent)` },
                  { say: R`التاني «دورك دلوقتي»`, run: R`return $$('main p').length === 2 && $$('main p')[1].textContent.includes('دورك دلوقتي')` },
                  { say: R`الابن مبيكتبش في الـ prop`, run: R`return !/\bwaiting\s*(=[^=>{]|-=|--)|--\s*(props\.)?waiting/.test(src.replace(/waiting=\{/g, ''))` },
                  { say: R`الأب لسه بيبعت ٥ و ١`, run: R`return /waiting=\{5\}/.test(src) && /waiting=\{1\}/.test(src)` }
                ] },
              sol: R`~~~react 150 App.jsx
function Queue({ waiting }) {
  const ahead = waiting - 1;
  return <p>{ahead > 0 ? 'قدّامك ' + ahead : 'دورك دلوقتي'}</p>;
}

export default function App() {
  return (
    <main>
      <Queue waiting={5} />
      <Queue waiting={1} />
    </main>
  );
}
~~~

- [[ahead]] متغير **جديد** محسوب من الـ prop. الـ prop نفسها زي ما الأب بعتها.
- **الحل اللي شكله شغال وهو غلط:** [[function Queue({ waiting }) { waiting = waiting - 1; ... }]]. ده مش بيكتب في الـ object فمفيش error، والرقم بيطلع صح. بس اللي هيقرا الدالة بعدك هيلاقي [[waiting]] معناها اتنين مختلفين في نفس المكان، والشرط التالت بيمسكها.
- وفي الحقيقة، لما واحد يخلّص، اللي بيقلّل الرقم هو **الأب** (أو السيرفر) ويبعت props جديدة.` }
          ],
          sol: R`التلات زراير بيظهروا بالـ labels بتاعتهم. اللي بعتله [[variant="ghost"]] الـ class بتاعه [[btn btn-ghost]]، والباقيين [[btn btn-primary]] لأن الـ default في الـ destructuring اشتغل.

مع [[variant="red"]] الصفحة **بتفضل شغالة** والزرار بياخد [[btn-red]]، والمحرر بيقول: [[Type '"red"' is not assignable to type '"primary" | "ghost" | undefined']]. Vite مبيعملش type check في التطوير، لكن [[npm run build]] هيقع بنفس الـ error. دي فايدة الـ union: الغلطة تتمسك قبل ما توصل للمستخدم.`,
          solCode: R`export default function App() {
  return (
    <>
      <Button label="Save" onClick={() => alert('saved')} />
      <Button label="Cancel" variant="ghost" onClick={() => alert('cancel')} />
      <Button label="Delete" onClick={() => alert('deleted')} />
    </>
  )
}`,
          ref: [{ t: "React: Passing Props to a Component", url: "https://react.dev/learn/passing-props-to-a-component" }, { t: "React: Unknown Prop Warning", url: "https://react.dev/warnings/unknown-prop" }, { t: "React: react-hooks/immutability", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability" }]
        },
        {
          cmd: "children",
          title: "component يلف حوالين أي محتوى (composition)",
          learn: R`تعمل إطار (كارت، أو قسم، أو نافذة) يقبل أي محتوى جواه، وتعرف [[children]] بيوصل شكله إيه في كل حالة، وتستخدم Fragment في كل الأماكن اللي بتقبل حاجة واحدة.`,
          out: R`كارت واحد جواه جدول مرة وفورم مرة، وصف جدول سليم من غير [[<div>]] بيكسره.`,
          pre: [{ to: "react/props", why: R`[[children]] prop زي أي prop، بس بتوصل بطريقة تانية` }, { to: "react/JSX", why: R`الـ Fragment ظهر هناك أول مرة` }],
          desc: R`[[children]] prop خاصة: أي حاجة تكتبها بين فتحة الـ component وقفلته بتوصله فيها. كده تعمل Card أو Modal أو Layout يلف أي محتوى من غير ما يعرف هو إيه.

ودي أساس الـ composition: بدل component واحد ضخم بياخد عشرين prop، بتركّب components صغيرة جوه بعض. ولو محتاج أكتر من «فتحة»، ابعت JSX في props عادية زي [[actions]] أو [[sidebar]].

ولما تحتاج تبعت أو ترجّع كذا عنصر في مكان بيقبل واحد، لفّهم في Fragment: [[<>...</>]].`,
          example: R`import type { ReactNode } from 'react'

function Card({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="card">
      <header>{title} {actions}</header>
      <div className="card-body">{children}</div>
    </section>
  )
}
export default function Orders() {
  return <Card title="Orders" actions={<button>Export</button>}><p>No orders yet.</p></Card>
}`,
          try: R`استخدم نفس Card مرتين: مرة جواه جدول، ومرة جواه فورم. وجرّب تبعت [[actions]] فيها زرارين جوه Fragment، وبعدين ابعتهم في array ([[ [<button/>, <button/>] ]]) وشوف الفرق في الـ Console.`,
          flag: "script",
          deep: {
            why: R`من غير composition بتلاقي نفسك بتعدّي بيانات على components مبتستخدمهاش عشان توصل لحفيد تحت (prop drilling)، أو بتعمل component واحد بياخد [[showHeader]] و [[headerColor]] و [[showFooter]] و... لحد ما يبقى مستحيل يتفهم.`,
            how: R`الـ JSX اللي بين الفتحة والقفلة بيتحط في [[props.children]]: ممكن يبقى نص، أو عنصر واحد، أو array عناصر، أو ميبقاش موجود. والنوع المناسب في TypeScript هو [[ReactNode]]، وبيقبل أي حاجة React تعرف ترسمها.

الـ composition بيحل الـ prop drilling قبل ما تفكر في context: بدل ما [[Layout]] ياخد [[user]] ويعدّيه لـ [[Sidebar]] اللي يعدّيه لـ [[Avatar]]، الصفحة نفسها تكتب [[<Layout sidebar={<Avatar user={user} />}>]]. كده Layout عمره ما لمس user.

وفيه فايدة أداء كمان: العناصر اللي في [[children]] الأب هو اللي عملها. فلو Card عنده state وعمل render، الـ children مبيعملوش render تاني طول ما الأب اللي فوق مغيّرهاش، لأنها نفس الـ objects (هتقيسها في درس «إمتى بيعيد الرسم»).

وخد بالك من الفرق بين [[icon={Star}]] (بتبعت الـ component نفسه، والابن يرسمه [[<Icon />]]) و [[icon={<Star />}]] (بتبعت عنصر جاهز). الاتنين صح بس لازم تعرف بتعمل أنهي.`,
            when: R`Layouts، و Cards، و Modals، و Providers (components بتلف التطبيق كله وتديله حاجة، هتقابلهم بعدين)، وأي component شغلته «يلف» أو «يرتّب» محتوى.`,
            mistakes: R`تكتب [[children.map(...)]]: بتشتغل مع ٣ أولاد وبتقع مع واحد، لأن ساعتها مش array. وتستخدم [[React.Children.map]] و [[cloneElement]] عشان تعدّل الـ children من جوه: هش وبيبوظ لو حد لف الابن في div. وتلف صفوف جدول أو خلايا في [[<div>]] عشان الـ [[return]] ترضى، فتكسر الجدول: استخدم Fragment. وتلجأ لـ context أو store عام بدري، والمشكلة كانت محلولة بإنك تبعت JSX جاهز.`
          },
          teach: R`## المشكلة: الإطار واحد، واللي جواه بيتغيّر

صفحة الفرع فيها ٣ أقسام: الخدمات، والمواعيد، والعنوان. كلهم نفس الإطار (خط، وعنوان، ومسافة)، وكل واحد جواه حاجة مختلفة خالص: كروت، وجدول، وفقرة. لو عملتها props هتكتب [[<Box title="..." text="..." table={...} />]] وكل قسم جديد prop جديدة. الحل إن الإطار **ميعرفش** هو لافف حوالين إيه:

~~~react 330 نفس الإطار، ومحتوى مختلف App.tsx
import type { ReactNode } from 'react';
import './App.css';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Section title="المواعيد">
        <ul>
          <li>السبت للأربع: ٩ لـ ٩</li>
          <li>الخميس: ٩ لـ ٣</li>
        </ul>
      </Section>
      <Section title="العنوان">
        <p>المعادي، قدّام المكتبة. الدور التاني.</p>
        <button>افتح الخريطة</button>
      </Section>
    </main>
  );
}
//// App.css
.section { border-inline-start: 4px solid #0b7a6f; padding: 4px 14px; margin-bottom: 16px; }
.section h3 { margin: 0 0 6px; }
.section ul { margin: 0; padding-inline-start: 20px; }
~~~

اللي بين [[<Section>]] و [[</Section>]] وصل لوحده في prop اسمها [[children]]. تخيّلها فتحة في الإطار، والأب بيملاها. و [[ReactNode]] نوع TypeScript معناه «أي حاجة React تعرف ترسمها»، و [[import type]] يعني بنستورد نوع بس، فالسطر بيتشال كله وقت الـ build.

---

## ١. [[Card]] من المثال: فتحتين

~~~react 200 App.tsx
import type { ReactNode } from 'react';

function Card({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="card">
      <header>{title} {actions}</header>
      <div className="card-body">{children}</div>
    </section>
  );
}

export default function Orders() {
  return <Card title="Orders" actions={<button>Export</button>}><p>No orders yet.</p></Card>;
}
~~~

| الاسم | جاي منين |
|---|---|
| [[title]] | attribute عادي: [[title="Orders"]] |
| [[actions]] | attribute قيمته JSX: [[actions={<button>Export</button>}]]. اسم احنا اخترناه |
| [[children]] | **مش attribute**: أي حاجة بين [[<Card>]] و [[</Card>]]. الاسم ده React محدداه |

الـ [[<button>]] اتعمل في [[Orders]] واتبعت جاهز، و [[Card]] بس اختار مكانه. ولو [[actions]] مبعتتش بتبقى [[undefined]] ومبيترسمش حاجة، فمش محتاج [[if]].

---

## ٢. [[children]] شكله إيه؟ مش array على طول

**توقّع:** ٥ استخدامات لنفس الـ component. في كل واحد [[children]] نوعها إيه؟

~~~react 250 الإجابة في الـ Console App.tsx
import type { ReactNode } from 'react';

function Peek({ label, children }: { label: string; children?: ReactNode }) {
  console.log(label, '→', Array.isArray(children) ? 'array فيها ' + children.length : typeof children);
  return <div>{children}</div>;
}

export default function App() {
  return (
    <main>
      <Peek label="ابن واحد"><p>كشف</p></Peek>
      <Peek label="تلات أولاد"><p>كشف</p><p>متابعة</p><p>تنضيف</p></Peek>
      <Peek label="نص">كلام بس</Peek>
      <Peek label="من غير حاجة" />
      <Peek label="نص وقيمة">قدّامك {3} مستنيين</Peek>
    </main>
  );
}
~~~

~~~text الـ Console
ابن واحد → object
تلات أولاد → array فيها 3
نص → string
من غير حاجة → undefined
نص وقيمة → array فيها 3
~~~

**ليه React مش بتعملها array كل مرة وتريّحنا؟** لو فيه ابن واحد، array حواليه تبقى object زيادة في الذاكرة مع كل عنصر في الصفحة. فوثائق React بتقولك: [[children]] «علبة مقفولة»، متعتمدش على شكلها. اعرضها [[{children}]] وخلاص.

واللي بيقع: [[children.map(...)]]. شغالة وانت بتجرّب بـ ٣ كروت، وأول ما يبقى كارت واحد: [[children.map is not a function]]. لو لازم تعدّهم أو تلف كل واحد، فيه [[Children.count]] و [[Children.map]] من [[react]] بتتعامل مع كل الأشكال. بس هي نفسها حل قديم: غالبًا الأحسن تبعت array بيانات وترسمها انت (درس «key»)، أو تلف كل عنصر من الأب.

> العدد بيعدّ اللي **الأب كتبه**، مش اللي هيظهر. [[<MoreRows />]] جوه children عنصر واحد حتى لو بيرجّع ١٠ صفوف.

---

## ٣. Fragment: لما المكان بيقبل حاجة واحدة

### الصف اللي اتكسر

صف جدول عايز خليتين من component. الـ [[return]] عايزة حاجة واحدة، فاللي بييجي على البال [[<div>]]:

~~~react 200 الصف الأول بـ div والتاني بـ Fragment App.jsx
import './App.css';

function CellsInDiv() {
  return <div><td>كشف</td><td>300</td></div>;
}

function CellsInFragment() {
  return <><td>كشف</td><td>300</td></>;
}

export default function App() {
  return (
    <table>
      <thead><tr><th>الخدمة</th><th>السعر بالجنيه</th></tr></thead>
      <tbody>
        <tr><CellsInDiv /></tr>
        <tr><CellsInFragment /></tr>
      </tbody>
    </table>
  );
}
//// App.css
table { border-collapse: collapse; }
th, td { border: 1px solid #9fb6b1; padding: 6px 18px; }
~~~

الصف الأول الخليتين ملزوقين تحت أول عمود، والـ Console بيقول [[In HTML, <div> cannot be a child of <tr>]] (وكمان [[<td> cannot be a child of <div>]]). والتاني كل خلية في عمودها. وده الفرق في الـ DOM:

~~~text الـ DOM
<tr><div><td>كشف</td><td>300</td></div></tr>
<tr><td>كشف</td><td>300</td></tr>
~~~

الـ Fragment **مش بيسيب أثر**: كأن العناصر مكتوبة هناك على طول. ونفس الفايدة مع flex و grid: [[<div>]] زيادة بيبقى هو الابن بدل الكروت، والترتيب يبوظ.

### في متغير، أو في prop

الـ Fragment قيمة زي أي JSX، فينفع تحطه في متغير وتبعته:

~~~react 190 App.tsx
import type { ReactNode } from 'react';

function Dialog({ buttons, children }: { buttons: ReactNode; children: ReactNode }) {
  return <section>{children}<footer>{buttons}</footer></section>;
}

export default function App() {
  const buttons = (
    <>
      <button>آه، الغيه</button>{' '}
      <button>لأ، سيبه</button>
    </>
  );
  return <Dialog buttons={buttons}><p>هتلغي ميعادك بكرة ٥:٣٠؟</p></Dialog>;
}
~~~

لو بعتهم array بدل Fragment ([[ [<button/>, <button/>] ]]) هيتعرضوا، بس الـ Console هيقول [[Each child in a list should have a unique "key" prop]]: أي array عناصر React بتعتبرها قايمة ومحتاجة [[key]] (درس «key»). الـ Fragment مش قايمة، فمفيش تحذير.

### نص مع components

~~~react 130 App.jsx
function Day({ name }) {
  return <strong>{name}</strong>;
}

function Range({ from, to }) {
  return (
    <>
      من <Day name={from} /> لـ <Day name={to} />
    </>
  );
}

export default function App() {
  return <p>العيادة شغالة <Range from="السبت" to="الخميس" />، والجمعة أجازة.</p>;
}
~~~

[[Range]] رجّع نص وعنصرين ونص، من غير أي عنصر حواليهم، فقعدوا جوه الـ [[<p>]] بتاعة الأب في نفس السطر.

### الاسم الكامل: [[<Fragment>]]

[[<>]] اختصار. الأصل:

~~~jsx نفس الحاجة بالظبط
import { Fragment } from 'react';

<Fragment>
  <td>كشف</td>
  <td>300</td>
</Fragment>
~~~

بتحتاج الاسم الكامل في حالتين بس، لأن [[<>]] مبيقبلش attributes:

| الـ prop | لإيه | فين |
|---|---|---|
| [[key]] | قايمة وكل عنصر فيها عبارة عن كذا حاجة (صفين لكل خدمة مثلًا) | درس «key» |
| [[ref]] | توصل للعناصر اللي جواه من غير ما تلفّهم | القسم الجاي |

ومعلومة هتنفعك بعدين: لو component كان مرسوم [[<Child />]] وبقى [[<><Child /></>]]، اللي فاكره (الـ state) **مبيضيعش**، React بتعتبرهم نفس المكان. بس لمستوى واحد: Fragment جوه Fragment بيصفّره.

### [[FragmentInstance]]: مسكة على مجموعة عناصر

[[ref]] هي طريقة React إنها تديك العنصر الحقيقي في الصفحة عشان تتعامل معاه بإيدك (درس «useRef»). ولو حطيتها على [[<Fragment>]] بتديك object اسمه [[FragmentInstance]] فيه دوال بتشتغل على كل العناصر اللي جواه مرة واحدة: [[focus()]] يوقف على أول خانة، و [[scrollIntoView()]] ينزل بالصفحة لحد المجموعة، و [[addEventListener()]]، و [[getClientRects()]] مقاساتهم. متستخدمهاش دلوقتي، بس اعرف إنها موجودة وشوف شكلها:

~~~react 150 App.jsx
import { Fragment } from 'react';

function show(fragment) {
  if (fragment) console.log('عناصر مباشرة:', fragment.getClientRects().length, '| focus:', typeof fragment.focus);
}

export default function App() {
  return (
    <Fragment ref={show}>
      <p>الاسم: <input /></p>
      <p>الموبايل: <input /></p>
    </Fragment>
  );
}
~~~

عدّ ٢: الـ [[<p>]] الاتنين. الخانات اللي جواهم مش أولاد مباشرين. كل دالة بتجربتها في درس «Fragment ref».

---

## ٤. element ولا node؟

هتقابل الكلمتين في الوثائق وفي TypeScript، والفرق بسيط:

- **React element:** ناتج JSX واحد، زي [[<p>كشف</p>]]. الـ object اللي فيه [[type]] و [[props]].
- **React node:** أي حاجة تنفع تترسم: element، أو نص، أو رقم، أو array منهم، أو portal (درس «createPortal»)، أو [[null]] و [[undefined]] و [[true]] و [[false]] (دول بيترسموا ولا حاجة).

كل element هو node، والعكس لأ. جرّب بدالة React اللي بتسأل «ده element؟»:

~~~react 120 App.jsx
import { isValidElement } from 'react';

const values = { 'JSX': <p>كشف</p>, 'رقم': 42, 'نص': 'كشف', 'null': null, 'array': [<p key="1">كشف</p>] };

for (const [name, value] of Object.entries(values)) {
  console.log(name, '→ element؟', isValidElement(value));
}

export default function App() {
  return 42;
}
~~~

~~~text الـ Console
JSX → element؟ true
رقم → element؟ false
نص → element؟ false
null → element؟ false
array → element؟ false
~~~

وبص على الصفحة: [[App]] رجّع [[42]] واترسم عادي، مع إنه مش element. فمتستخدمش [[isValidElement]] عشان تسأل «ينفع يترسم؟». وعشان كده نوع [[children]] و [[actions]] كان [[ReactNode]]: عايزين نقبل أي حاجة تترسم، مش JSX بس.

---

## ٥. لو نسيت المحتوى

[[<Card title="Empty" />]] من غير حاجة جواه:

~~~text tsc
error TS2741: Property 'children' is missing in type '{ title: string; }' but required in type '{ title: string; actions?: ReactNode; children: ReactNode; }'.
~~~

لأن [[children]] في النوع من غير [[?]]، يعني إجبارية. ولو عايزها اختيارية: [[children?: ReactNode]].

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[<Card>...</Card>]] | اللي في النص بيوصل في [[children]] |
| [[actions={<button />}]] | فتحة تانية: prop عادية قيمتها JSX |
| شكل [[children]] | object أو array أو نص أو [[undefined]]. اعرضها، متعملهاش [[map]] |
| [[<>...</>]] | كذا عنصر في مكان بيقبل واحد، ومن غير أثر في الـ DOM |
| [[<Fragment key>]] | الاسم الكامل لما تحتاج [[key]] أو [[ref]] |
| [[ReactNode]] | أي حاجة تترسم. و element هو JSX بس |`,
          lines: [
            R`[[ReactNode]] نوع بيقبل أي حاجة React تعرف ترسمها: JSX، نص، رقم، [[null]]، أو array منهم. [[import type]] لأنه نوع بس، فبيتشال كله من الـ JavaScript النهائي.`,
            R`[[Card]] بياخد 3 props: [[title]] نص، و [[actions]] فتحة اختيارية لأي JSX (زي أزرار)، و [[children]]: الـ prop الخاص اللي React بتملاه لوحدها بأي حاجة تتكتب بين [[<Card>]] و [[</Card>]].`,
            R`بداية الـ JSX، والقوس عشان يبقى على كذا سطر.`,
            R`العنصر الخارجي اللي بيعمل شكل الكارت (الحدود والخلفية من كلاس [[card]] في الـ CSS). كل اللي جواه هيتلف بالشكل ده.`,
            R`العنوان، وجنبه أي JSX اتبعت في [[actions]]. لو الأب مبعتش actions القيمة [[undefined]] و React مبترسمش حاجة مكانها، فمش محتاج [[if]].`,
            R`هنا بيترسم المحتوى اللي الأب حطه بين [[<Card>]] و [[</Card>]]. [[Card]] مش عارف ولا محتاج يعرف ده جدول ولا فقرة: هو بيدّي الإطار بس، فنفس الكارت ينفع لأي محتوى.`,
            R`قفلة الـ [[section]]: كده كل المحتوى اتلف جوه الكارت.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[Card]].`,
            R`صفحة الطلبات: بتستخدم [[Card]] وبتقرر هتحط جواه إيه.`,
            R`[[actions]] بتاخد JSX كقيمة بين [[{ }]] (زرار Export)، واللي بين الفتحة والقفلة ([[<p>No orders yet.</p>]]) بيوصل لـ [[Card]] كـ [[children]]. كده الأب حط محتوى في مكانين مختلفين في الكارت.`,
            R`قفلة [[Orders]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ابني:** component اسمه [[Alert]] بياخد [[title]] ويلف أي محتوى. استخدمه مرتين: مرة جواه جملة «العيادة قافلة الجمعة»، ومرة جواه قايمة فيها بندين. (من قسم «المشكلة»)`,
              done: R`إطارين بنفس الشكل، ومحتوى مختلف، و [[Alert]] مفيهوش ولا كلمة من المحتوى.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import './App.css';

export default function App() {
  return (
    <main>
      <p>العيادة قافلة الجمعة</p>
      <ul>
        <li>هات البطاقة</li>
        <li>تعالى قبل ميعادك بـ ١٠ دقايق</li>
      </ul>
    </main>
  );
}
//// App.css
.alert { border: 1px solid #e0a33a; background: #fff7e6; border-radius: 10px; padding: 10px 14px; margin-bottom: 10px; }
.alert h4 { margin: 0 0 6px; }`,
                checks: [
                  { say: R`[[Alert]] اترسم مرتين، وكل واحد عنصر عليه class اسمها [[alert]]`, run: R`return renders('Alert') === 2 && $$('.alert').length === 2` },
                  { say: R`الجملة جوه الأول`, run: R`return $$('.alert')[0].textContent.includes('العيادة قافلة الجمعة')` },
                  { say: R`القايمة ببنديها جوه التاني`, run: R`return $$('.alert')[1].querySelectorAll('ul > li').length === 2` },
                  { say: R`كل واحد ليه عنوان مختلف في [[h4]]`, run: R`const h = $$('.alert h4').map(x => x.textContent.trim()); return h.length === 2 && h[0] && h[1] && h[0] !== h[1]` },
                  { say: R`[[Alert]] بيستخدم [[children]]`, run: R`return /children/.test(src)` }
                ] },
              sol: R`~~~react 230 App.jsx
import './App.css';

function Alert({ title, children }) {
  return (
    <section className="alert">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Alert title="مواعيد العمل">
        <p>العيادة قافلة الجمعة</p>
      </Alert>
      <Alert title="قبل ما تيجي">
        <ul>
          <li>هات البطاقة</li>
          <li>تعالى قبل ميعادك بـ ١٠ دقايق</li>
        </ul>
      </Alert>
    </main>
  );
}
//// App.css
.alert { border: 1px solid #e0a33a; background: #fff7e6; border-radius: 10px; padding: 10px 14px; margin-bottom: 10px; }
.alert h4 { margin: 0 0 6px; }
~~~

- [[title]] prop عادية لأنها نص قصير بيروح في مكان محدد، والباقي [[children]] لأنه أي شكل.
- **الغلطة الشائعة:** تكتب [[<Alert title="..." />]] مقفولة في نفسها وتحط المحتوى بعدها. كده مش جواها، و [[children]] بتبقى [[undefined]].` },
            { lvl: "تطبيق", t: R`**صلّح الجدول:** المواعيد طالعة في عمود واحد والـ Console أحمر. صلّح [[HoursRow]] من غير ما تلمس [[App]]. (من «الصف اللي اتكسر»)`,
              done: R`كل يوم في عمود وساعاته في التاني، والـ Console فاضي.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import './App.css';

function HoursRow({ day, hours }) {
  return (
    <div>
      <td>{day}</td>
      <td>{hours}</td>
    </div>
  );
}

export default function App() {
  return (
    <table>
      <tbody>
        <tr><HoursRow day="السبت" hours="٩ لـ ٩" /></tr>
        <tr><HoursRow day="الخميس" hours="٩ لـ ٣" /></tr>
      </tbody>
    </table>
  );
}
//// App.css
table { border-collapse: collapse; }
td { border: 1px solid #9fb6b1; padding: 6px 18px; }`,
                checks: [
                  { say: R`كل صف فيه خليتين على طول، من غير حاجة بينهم`, run: R`return $$('tr').length === 2 && $$('tr').every(r => [...r.children].map(c => c.tagName).join() === 'TD,TD')` },
                  { say: R`الخليتين جنب بعض مش تحت بعض`, run: R`return $$('tr').every(r => r.children.length === 2 && Math.abs(r.children[0].getBoundingClientRect().top - r.children[1].getBoundingClientRect().top) < 1)` },
                  { say: R`لسه [[HoursRow]] بيترسم مرتين`, run: R`return renders('HoursRow') === 2` },
                  { say: R`الـ Console من غير أحمر`, run: R`return logs('error').length === 0` }
                ] },
              sol: R`~~~react 200 App.jsx
import './App.css';

function HoursRow({ day, hours }) {
  return (
    <>
      <td>{day}</td>
      <td>{hours}</td>
    </>
  );
}

export default function App() {
  return (
    <table>
      <tbody>
        <tr><HoursRow day="السبت" hours="٩ لـ ٩" /></tr>
        <tr><HoursRow day="الخميس" hours="٩ لـ ٣" /></tr>
      </tbody>
    </table>
  );
}
//// App.css
table { border-collapse: collapse; }
td { border: 1px solid #9fb6b1; padding: 6px 18px; }
~~~

- [[<tr>]] مبتقبلش غير [[<td>]] و [[<th>]]. الـ [[<div>]] كان بيبقى هو الابن الوحيد، والمتصفح لمّ الخليتين جواه.
- حل تاني صح: [[HoursRow]] يرجّع الـ [[<tr>]] كله، و [[App]] تكتب [[<HoursRow />]] بس. ده أنضف لو تقدر تغيّر [[App]]، وساعتها مش محتاج Fragment.` },
            { lvl: "تطبيق", t: R`**فتحتين:** [[Panel]] محتاج رأس فيه عنوان على ناحية وأزرار على الناحية التانية، وتحتهم المحتوى. اعمل prop اسمها [[actions]]، وابعتلها في الأول زرارين، وفي التاني متبعتش حاجة. (من قسم ١ و ٣)`,
              done: R`الأول فيه زرارين فوق، والتاني من غير أزرار ومن غير مكان فاضي غريب، والـ Console فاضي.`,
              work: { react: true, h: 250, file: "App.jsx",
                start: R`import './App.css';

function Panel({ title, children }) {
  return (
    <section className="panel">
      <header><h4>{title}</h4></header>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Panel title="حجوزات النهارده"><p>١٤ حجز</p></Panel>
      <Panel title="ملاحظات"><p>مفيش</p></Panel>
    </main>
  );
}
//// App.css
.panel { border: 1px solid #cdd9d6; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.panel header { display: flex; justify-content: space-between; align-items: center; }
.panel h4, .panel p { margin: 0; }
.actions { display: flex; gap: 6px; }`,
                checks: [
                  { say: R`الأول فيه زرارين في الـ header، والتاني ولا واحد`, run: R`return $$('.panel')[0].querySelectorAll('header button').length === 2 && $$('.panel')[1].querySelectorAll('button').length === 0` },
                  { say: R`الأزرار بعد العنوان مش قبله`, run: R`const p = $$('.panel')[0], h = p.querySelector('h4'), b = p.querySelector('header button'); return !!b && !!(h.compareDocumentPosition(b) & 4)` },
                  { say: R`[[Panel]] مفيهوش كلام الأزرار: جايين من [[App]]`, run: R`const m = src.match(/function Panel[^]*?\n}/); return !!m && !/<button/.test(m[0]) && /actions/.test(m[0])` },
                  { say: R`الـ Console من غير أحمر (لو طلع عن [[key]] يبقى بعتّ array)`, run: R`return $$('header button').length === 2 && logs('error').length === 0` }
                ] },
              sol: R`~~~react 250 App.jsx
import './App.css';

function Panel({ title, actions, children }) {
  return (
    <section className="panel">
      <header>
        <h4>{title}</h4>
        <div className="actions">{actions}</div>
      </header>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Panel title="حجوزات النهارده" actions={<><button>طباعة</button><button>إضافة</button></>}>
        <p>١٤ حجز</p>
      </Panel>
      <Panel title="ملاحظات"><p>مفيش</p></Panel>
    </main>
  );
}
//// App.css
.panel { border: 1px solid #cdd9d6; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.panel header { display: flex; justify-content: space-between; align-items: center; }
.panel h4, .panel p { margin: 0; }
.actions { display: flex; gap: 6px; }
~~~

- [[Panel]] بيقرر **المكان** (جنب العنوان)، و [[App]] بتقرر **المحتوى**. لو بكرة عايز لينك بدل زرار، [[Panel]] مش هيتلمس.
- **البديل اللي بيكبر ويوجع:** [[showPrint={true} showAdd={true} onPrint={...}]]. كل زرار جديد ٢ props جداد جوه [[Panel]].
- في التاني [[actions]] بقت [[undefined]]، والـ [[<div>]] الفاضي عرضه صفر فمبيبانش.` },
            { lvl: "تطبيق", t: R`**لاقي الباج المستخبي:** [[Steps]] بيرقّم أولاده بـ [[children.map]]. شغال مع ٣ خطوات، والصفحة بتقع لما بقت خطوة واحدة. صلّحها باستخدام [[Children]] من [[react]]، وابحث عنها في الوثائق لو محتاج. (من قسم ٢)`,
              done: R`القايمة الأولى فيها ٣ خطوات مترقمة، والتانية واحدة، والصفحة مش بتقع.`,
              work: { react: true, h: 250, file: "App.jsx",
                start: R`function Steps({ children }) {
  return <ol>{children.map((step, i) => <li key={i}>{step}</li>)}</ol>;
}

export default function App() {
  return (
    <main>
      <h4>أول زيارة</h4>
      <Steps>
        <span>سجّل اسمك</span>
        <span>هات التحاليل القديمة</span>
        <span>استنى دورك</span>
      </Steps>
      <h4>متابعة</h4>
      <Steps>
        <span>استنى دورك</span>
      </Steps>
    </main>
  );
}`,
                checks: [
                  { say: R`الصفحة شغالة وفيها قايمتين`, run: R`return $$('ol').length === 2` },
                  { say: R`الأولى ٣ خطوات والتانية واحدة`, run: R`return $$('ol').map(o => o.querySelectorAll('li').length).join() === '3,1'` },
                  { say: R`كل خطوة في [[li]] لوحدها بكلامها`, run: R`return $$('ol')[1].querySelector('li').textContent.trim() === 'استنى دورك'` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('ol').length === 2 && logs('error').length === 0` }
                ] },
              sol: R`~~~react 250 App.jsx
import { Children } from 'react';

function Steps({ children }) {
  return <ol>{Children.map(children, step => <li>{step}</li>)}</ol>;
}

export default function App() {
  return (
    <main>
      <h4>أول زيارة</h4>
      <Steps>
        <span>سجّل اسمك</span>
        <span>هات التحاليل القديمة</span>
        <span>استنى دورك</span>
      </Steps>
      <h4>متابعة</h4>
      <Steps>
        <span>استنى دورك</span>
      </Steps>
    </main>
  );
}
~~~

- [[Children.map]] بتشتغل مع ابن واحد، وكذا ابن، ومن غير أولاد. وبتحط الـ [[key]] لوحدها، فمكتبناهاش.
- **حل بيخبّي المشكلة:** [[ [children].flat().map(...) ]]. بيعدّي هنا، بس بيعتمد على شكل [[children]] من جوه، وده اللي الوثائق بتقول متعملوش.
- **الأحسن من الاتنين في كود جديد:** [[<Steps items={['سجّل اسمك', 'استنى دورك']} />]]، والترقيم جوه من array حقيقية (درس «key»). [[Children]] في وثائق React تحت «Legacy APIs».` },
            { lvl: "سريع", t: R`**اشرحها:** صاحبك كاتب [[<Layout user={user} />]]، و [[Layout]] مبيستخدمش [[user]] خالص، بيعدّيه لـ [[Sidebar]] اللي بيعدّيه لـ [[Avatar]]. اكتبله في ٣ سطور إزاي [[children]] أو prop فيها JSX بتشيل المشواير دي، ومعاهم الشكل الجديد. (من قسم ١)`,
              done: R`كودك فيه [[Avatar]] مكتوب جنب المكان اللي فيه [[user]]، ومفيش ولا component في النص بياخد [[user]].`,
              sol: R`~~~jsx قبل
<Layout user={user} />            // Layout → Sidebar → Avatar، وكلهم شايلين user
~~~

~~~jsx بعد
<Layout sidebar={<Avatar user={user} />}>
  <TodayBookings />
</Layout>
~~~

> [[Layout]] شغلته يقول «هنا الجنب، وهنا المحتوى»، مش يعرف مين المستخدم. فاعمل [[Avatar]] في الصفحة نفسها، المكان اللي [[user]] موجود فيه أصلًا، وابعته **جاهز** في [[sidebar]]. كده لو [[Avatar]] احتاج حاجة زيادة بكرة، هتغيّر سطر واحد بدل تلات ملفات.

لما المشوار يبقى طويل بجد والقيمة محتاجها ناس كتير في أماكن متفرقة، ساعتها درس «useContext».` }
          ],
          sol: R`نفس الإطار (العنوان والزرار فوق) بيتكرر، والجسم هو اللي بيتغير: جدول في مرة وفورم في مرة. Card نفسه متغيرش ولا سطر، لأنه مش عارف ولا محتاج يعرف إيه اللي جواه.

الـ Fragment بيخليك تبعت أكتر من عنصر في prop واحدة من غير div زيادة. ولما بعتهم كـ array اتعرضوا صح، بس الـ Console قال [[Each child in a list should have a unique "key" prop]]. ولو TypeScript اشتكى إن [[children]] ناقصة، يبقى استخدمت Card من غير ما تحط حاجة بين الـ tags.`,
          solCode: R`export function Pages() {
  return (
    <>
      <Card title="Orders" actions={<><button>Export</button><button>Print</button></>}>
        <table>
          <tbody><tr><td>#1001</td><td>250 EGP</td></tr></tbody>
        </table>
      </Card>
      <Card title="New customer">
        <form><input name="name" placeholder="Name" /><button>Save</button></form>
      </Card>
    </>
  )
}`,
          ref: [{ t: "React: Passing JSX as children", url: "https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children" }, { t: "React: Fragment", url: "https://react.dev/reference/react/Fragment" }, { t: "React: Why is the children prop not always an array?", url: "https://react.dev/reference/react/Children#why-is-the-children-prop-not-always-an-array" }, { t: "React: React elements vs React nodes", url: "https://react.dev/reference/react/isValidElement#react-elements-vs-react-nodes" }]
        },
        {
          cmd: "ملفات الـ components",
          title: "قسّم الصفحة على ملفات: import و export، وشجرة الـ render وشجرة الملفات",
          learn: R`تنقل component لملف لوحده في ٣ خطوات، وتختار بين [[export default]] و [[export]] بالاسم، وتقرا رسالة الاستيراد الغلط، وترسم شجرتين لنفس الصفحة: مين جوه مين، ومين بيستورد مين.`,
          out: R`صفحة من ٦ ملفات و ٧ components مرسومين، وعارف ليه الرقمين مختلفين.`,
          pre: [{ to: "js/import و export", why: R`[[import]] و [[export]] نفسهم من JavaScript مش من React` }, { to: "react/children", why: R`السبب إن الشجرتين مختلفين هو [[children]]` }, { to: "react/VS Code و ESLint و DevTools", why: R`تاب Components بيوريك شجرة الـ render` }],
          desc: R`لما ملف [[App.tsx]] يزحم، كل component بيتنقل لملفه: تعمل ملف، وتطلّع الـ component منه بـ [[export]]، وتستورده بـ [[import]] في المكان اللي محتاجه.

فيه نوعين export: [[export default]] (واحد بس في الملف، وبتستورده من غير أقواس وبأي اسم)، و [[export]] بالاسم (أي عدد، وبتستورده بين [[{ }]] وبنفس الاسم). لو خلطتهم الصفحة بتبيضّ.

وبعد التقسيم بيبقى عندك **شجرتين**: شجرة الـ render (component بيرسم component، ودي اللي React شايفاها)، وشجرة الملفات (ملف بيستورد ملف، ودي اللي أداة الـ build شايفاها). بيشبهوا بعض وهما مش واحد.`,
          example: R`// src/components/Header.tsx
export default function Header() {
  return <header><h1>دورك</h1></header>
}

// src/components/BranchCard.tsx
export function BranchCard({ name }: { name: string }) {
  return <article><h3>{name}</h3></article>
}

// src/App.tsx
import Header from './components/Header'
import { BranchCard } from './components/BranchCard'
export default function App() {
  return <><Header /><BranchCard name="عيادة النخيل" /></>
}`,
          try: R`اعمل الملفات التلاتة دول في مشروعك. وبعدين اقلب الاستيرادين عن قصد: حط أقواس على [[Header]] وشيلهم من [[BranchCard]]. اقرا الرسالة في ٣ أماكن: الـ Console، والمحرر، و [[npm run build]]. أنهي واحدة فيهم قالتلك الحل بالنص؟`,
          flag: "script",
          deep: {
            why: R`ملف فيه ٤٠٠ سطر و ١٢ component محدش بيلاقي فيه حاجة، واتنين بيعدّلوا فيه في نفس الوقت بيتخانقوا في Git. لما كل component في ملفه بتفتح اللي عايزه بالاسم، وتستخدمه في صفحة تانية بسطر واحد.`,
            how: R`كل ملف [[.tsx]] هو module: اللي جواه خاص بيه إلا اللي عليه [[export]]. و [[default]] في الحقيقة export اسمه [[default]]، عشان كده بتختار انت الاسم وانت بتستورد. وأداة الـ build بتبدأ من [[main.tsx]] وتمشي ورا كل [[import]]، واللي متوصّلش بالسلسلة دي مش بيدخل [[dist]].

والملف بيتنفّذ **مرة واحدة** مهما اتستورد من كام مكان، لكن الـ component اللي جواه بيتنادى مع كل استخدام.`,
            when: R`انقل component لملفه لما يتستخدم في مكان تاني، أو لما الملف يبقى تقيل عليك وانت بتدوّر فيه. component صغير محدش بيستخدمه غير جاره ([[OpenBadge]] جوه [[BranchCard]]) سيبه معاه في نفس الملف ومن غير [[export]].`,
            mistakes: R`تخلط الاتنين: [[import { Header }]] لملف فيه [[export default]]. وتنسى الـ [[export]] خالص. وتكتب اسم الملف بحرف مختلف ([[./branchCard]] والملف [[BranchCard.tsx]]): شغال على ويندوز وماك، وبيقع على سيرفر Linux. وتكتب [[export default () => <div />]] من غير اسم: في DevTools وفي رسايل الـ error مش هتعرف مين ده. وتنسى [[./]] في أول المسار، فأداة الـ build تدوّر على باكدج في [[node_modules]] بالاسم ده.`
          },
          teach: R`## المشكلة: كله في [[App.tsx]]

صفحة الفرع لحد دلوقتي ٦ components في ملف واحد. عايز تعدّل الكارت بتنزل بالماوس، وعايز تستخدمه في صفحة تانية بتنسخه. وأول ما نسخته بقى عندك نسختين، وهتصلّح واحدة وتنسى التانية.

---

## ١. الـ root component file

الملف اللي فيه أول component اسمه **ملف الـ root component**. في مشروع Vite هو [[src/App.tsx]]، و [[src/main.tsx]] بيستورده ويرسمه. ده اختيار القالب مش قانون: في framework بيعمل routing بالملفات زي Next.js، كل صفحة ليها ملف root لوحدها.

الهدف إن الملف ده يبقى **فهرس**: تفتحه فتعرف الصفحة فيها إيه، والتفاصيل في ملفاتها.

---

## ٢. انقل component لملفه: ٣ خطوات

1. **اعمل** ملف جديد باسم الـ component: [[src/components/Header.tsx]].
2. **طلّع** الـ component منه: [[export default function Header()]].
3. **استورده** في المكان اللي محتاجه: [[import Header from './components/Header']].

ده نفس التقسيم شغال. كل ملف في صندوق، وعدّل في أي واحد:

~~~react 230 صفحة من ٤ ملفات App.tsx
import Header from './components/Header';
import { BranchCard } from './components/BranchCard';

export default function App() {
  return (
    <>
      <Header />
      <BranchCard name="عيادة النخيل" opensAt={9} />
      <BranchCard name="صالون ورد" opensAt={12} />
    </>
  );
}
//// components/Header.tsx
export default function Header() {
  return <header><h2>دورك</h2></header>;
}
//// components/BranchCard.tsx
import { formatHour } from '../format';

function OpenBadge({ hour }: { hour: number }) {
  return <small>بيفتح {formatHour(hour)}</small>;
}

export function BranchCard({ name, opensAt }: { name: string; opensAt: number }) {
  return <article><h3>{name}</h3><OpenBadge hour={opensAt} /></article>;
}
//// format.ts
export function formatHour(hour: number) {
  return hour < 12 ? hour + ' الصبح' : hour === 12 ? '12 الضهر' : hour - 12 + ' بالليل';
}
~~~

- [['./components/Header']]: [[./]] يعني «من الفولدر اللي أنا فيه». و [['../format']] يعني «اطلع فولدر لفوق». من غير نقطة في الأول، بتبقى بتقول «باكدج من [[node_modules]]».
- الامتداد: [['./Header']] و [['./Header.tsx']] الاتنين شغالين مع Vite. قالب Vite كاتبه في [[main.tsx]]، وأغلب المشاريع من غيره. اختار واحد وامشي عليه.
- [[OpenBadge]] من غير [[export]]: محدش محتاجه برّه الملف ده، فمحدش هيستخدمه بالغلط.
- [[format.ts]] مفيهوش JSX ولا component: دالة عادية. فامتداده [[.ts]]. أي ملف فيه JSX لازم [[.tsx]].

---

## ٣. كذا component من نفس الملف

عايز تستخدم [[OpenBadge]] في صفحة تانية لوحدها؟ الملف ينفع يطلّع أكتر من واحد **بالاسم**:

~~~tsx src/components/BranchCard.tsx
export function OpenBadge({ hour }: { hour: number }) { /* ... */ }
export function BranchCard({ name, opensAt }: { name: string; opensAt: number }) { /* ... */ }
~~~

~~~tsx في أي ملف تاني
import { BranchCard, OpenBadge } from './components/BranchCard'
~~~

وينفع كمان واحد [[default]] ومعاه أي عدد بالاسم في نفس الملف: [[import BranchCard, { OpenBadge } from './components/BranchCard']].

---

## ٤. [[default]] ولا بالاسم؟

| | التصدير | الاستيراد |
|---|---|---|
| **Default** | [[export default function Button() {}]] | [[import Button from './Button']] |
| **بالاسم (named)** | [[export function Button() {}]] | [[import { Button } from './Button']] |

| | Default | بالاسم |
|---|---|---|
| كام واحد في الملف؟ | واحد على الأكتر | أي عدد |
| اسم الاستيراد | انت بتختاره. [[import Banana from './Button']] شغالة | لازم نفس الاسم |
| لما تغيّر اسم الـ component | الاستيرادات القديمة بتفضل شغالة بالاسم القديم | كل استيراد قديم بيقع لحد ما تغيّره |

**تستخدم أنهي؟** العرف: ملف فيه component واحد [[default]]، وملف بيطلّع كذا حاجة بالاسم. وفرق كتير بتمشي على نوع واحد بس عشان محدش يفكّر. الاتنين صح، المهم تبقى ثابت. وفي الحالتين **سمّي الـ component**: [[export default () => <p />]] شغالة، بس هتظهر في الأدوات من غير اسم.

### لما تخلطهم

الملف فيه [[export function BranchCard]]، واحنا كتبنا [[import BranchCard from './components/BranchCard']] من غير أقواس. **الصفحة بيضا**، وكل أداة بتقولها بطريقتها:

~~~text ١. الـ Console في npm run dev
Uncaught SyntaxError: The requested module '/src/components/BranchCard.tsx' does not provide an export named 'default'
~~~

~~~text ٢. المحرر و tsc
error TS2613: Module '".../BranchCard"' has no default export. Did you mean to use 'import { BranchCard } from ".../BranchCard"' instead?
~~~

~~~text ٣. vite build
[MISSING_EXPORT] "default" is not exported by "src/components/BranchCard.tsx".
 2 │ import BranchCard from "./components/BranchCard";
   │        ─────┬────
   │             ╰────── Missing export
~~~

التلاتة بيقولوا «الملف مفيهوش default»، و TypeScript بس هو اللي كتبلك السطر الصح. والعكس (أقواس على default) نفس الرسايل، بس مكان [['default']] اسم الـ component. الحل دايمًا نفس السؤال: **افتح الملف وشوف [[export]] مكتوبة إزاي**، وغيّر الاستيراد زيها.

### نفس الغلطة بوش تاني: Element type is invalid

لو الـ component وصل [[undefined]] من طريق تاني (خانة في object مش موجودة مثلًا)، الملفات بتتحمّل عادي و React هي اللي بتقع وقت الرسم:

~~~react 170 App.jsx
import { ClinicCard, SalonCard } from './cards';

const cards = { clinic: ClinicCard, salon: SalonCard };
const Card = cards['clinc'];   // حرف ناقص

export default function App() {
  return <Card />;
}
//// cards.jsx
export function ClinicCard() {
  return <h3>عيادة النخيل</h3>;
}
export function SalonCard() {
  return <h3>صالون ورد</h3>;
}
~~~

~~~text الـ Console
Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: undefined. You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.

Check the render method of $__btApp$__bt.
~~~

اقرا آخر سطرين: [[got: undefined]] يعني المتغير فاضي، و [[Check the render method of $__btApp$__bt]] بيقولك مين اللي بيستخدمه.

---

## ٥. تقسّم إمتى وإزاي

- **ابدأ في ملف واحد.** لما تتعب وانت بتدوّر، أو تحتاج الـ component في مكان تاني، انقله.
- **اسم الملف = اسم الـ component** بنفس الحروف: [[BranchCard.tsx]]. وملف الـ CSS بتاعه جنبه.
- **component واحد أساسي في الملف**، ومعاه الصغيرين اللي محدش غيره بيستخدمهم.
- **الداتا والدوال برّه:** [[format.ts]] و [[data.ts]]. تختبرهم وتستخدمهم من غير React.

### الفخ اللي بيبان يوم النشر: حرف صغير بدل كبير

الملف [[BranchCard.tsx]]، والاستيراد مكتوب [['./components/branchCard']]. على ويندوز وماك نظام الملفات مش بيفرّق بين الكبير والصغير، فـ [[vite build]] عدّى عندنا من غير كلمة. على Linux (وده اللي سيرفرات البناء والاستضافة شغالة عليه) دول اسمين مختلفين، فالملف «مش موجود» (جرّبنا نفس الاستيراد بـ Node على Linux: [[ERR_MODULE_NOT_FOUND]])، والنشر يقع بعد ما كان كله شغال عندك. مين بيمسكها بدري؟ [[tsc]]، وعشان كده [[npm run build]] بيشغّله الأول:

~~~text tsc
error TS1261: Already included file name '.../components/branchCard.tsx' differs from file name '.../components/BranchCard.tsx' only in casing.
~~~

---

## ٦. الصفحة شجرتين

### React شايفة الصفحة شجرة

انت تعرف الأشجار من الـ DOM: عنصر جواه عناصر. React بتعمل نفس الحاجة بالـ components: كل واحد **node**، والسهم من الأب للابن اللي بيرسمه. خد الصفحة دي، وفيها قسم بيلف الكروت بـ [[children]]:

~~~react 270 عدّ السطور في الـ Console App.tsx
import Header from './components/Header';
import Section from './components/Section';
import { BranchCard } from './components/BranchCard';
console.log('ملف: App.tsx');

export default function App() {
  console.log('  رسم: App');
  return (
    <>
      <Header />
      <Section title="الفروع">
        <BranchCard name="عيادة النخيل" />
        <BranchCard name="صالون ورد" />
      </Section>
    </>
  );
}
//// components/Header.tsx
console.log('ملف: Header.tsx');
export default function Header() {
  console.log('  رسم: Header');
  return <h2>دورك</h2>;
}
//// components/Section.tsx
import type { ReactNode } from 'react';
console.log('ملف: Section.tsx');
export default function Section({ title, children }: { title: string; children: ReactNode }) {
  console.log('  رسم: Section');
  return <section><h3>{title}</h3>{children}</section>;
}
//// components/BranchCard.tsx
import { formatHour } from '../format';
console.log('ملف: BranchCard.tsx');
function OpenBadge() {
  console.log('  رسم: OpenBadge');
  return <small>بيفتح {formatHour(9)}</small>;
}
export function BranchCard({ name }: { name: string }) {
  console.log('  رسم: BranchCard', name);
  return <p>{name}، <OpenBadge /></p>;
}
//// format.ts
console.log('ملف: format.ts');
export function formatHour(hour: number) {
  return hour + ' الصبح';
}
~~~

كل ملف فيه [[console.log]] برّه الـ component (بيشتغل لما **الملف** يتحمّل)، وواحد جواه (بيشتغل لما **الـ component** يترسم). **توقّع الأول:** كام سطر «ملف»، وكام سطر «رسم»؟

### شجرة الـ render، وبتنفع في إيه

٧ سطور «رسم»:

~~~text شجرة الـ render: مين بيرسم مين
App
├── Header
└── Section
    ├── BranchCard  (عيادة النخيل)
    │   └── OpenBadge
    └── BranchCard  (صالون ورد)
        └── OpenBadge
~~~

[[App]] هي الـ **root**. واللي قريب منها اسمه **top-level** ([[Section]] و [[Header]])، واللي في الآخر ومفيش تحته حاجة اسمه **leaf** ([[OpenBadge]]). ليه الكلام ده يهمك؟

- **السرعة:** لما component يترسم من جديد، اللي تحته بيترسم معاه. فاللي فوق غالي، والـ leaf رخيص ومتوقع يترسم كتير.
- **البيانات:** الـ props بتنزل على الأسهم دي بس. قيمة غلط في [[OpenBadge]]؟ امشي لفوق سهم سهم.
- **الشجرة دي لقطة:** لو [[App]] عرضت [[Section]] بشرط، الرسمة الجاية ممكن تطلع شجرة تانية.

دي نفس الشجرة اللي تاب Components في React DevTools بيعرضها.

### فين الـ [[<section>]] والـ [[<h2>]]؟

مش في الشجرة دي. شجرة الـ render فيها **components بس**، لأن React نفسها مش مربوطة بالويب: نفس الفكرة بترسم على موبايل بـ React Native، وهناك مفيش [[<section>]] أصلًا. عايز تشوف عناصر HTML؟ دي شجرة الـ DOM، في تاب Elements.

### شجرة الملفات، وبتنفع في إيه

~~~text شجرة الملفات: مين بيستورد مين
main.tsx
└── App.tsx
    ├── components/Header.tsx
    ├── components/Section.tsx
    └── components/BranchCard.tsx
        └── format.ts
~~~

(في الصندوق ٥ سطور «ملف» من غير [[main.tsx]]، لأن الصندوق بيبدأ من [[App]].) نفس الصفحة في مشروع Vite، تاب Network فلترة على [[/src/]]:

~~~text الـ Network
/src/main.tsx
/src/App.tsx
/src/components/Section.tsx
/src/components/BranchCard.tsx
/src/components/Header.tsx
/src/format.ts
~~~

٦ ملفات قصاد ٧ components مرسومين. قارنهم:

| | شجرة الـ render | شجرة الملفات |
|---|---|---|
| الـ node | component مرسوم | ملف (module) |
| السهم | «بيرسم» | «بيستورد» |
| [[BranchCard]] فين؟ | تحت [[Section]]، ومرتين | تحت [[App.tsx]]، ومرة واحدة |
| [[OpenBadge]] | موجود مرتين | مش موجود: مالوش ملف |
| [[format.ts]] | مش موجود: مش component | موجود |

أهم سطر التالت: [[Section]] بيرسم الكروت من غير ما يعرف عنهم حاجة، لأنهم وصلوله في [[children]]. الـ import في [[App.tsx]].

**بتنفع في إيه؟** دي الشجرة اللي أداة الـ build بتمشي عليها من [[main.tsx]] عشان تجمّع [[dist]]. ملف محدش بيستورده مش بيوصل للزائر، ومكتبة تقيلة مستوردة في ملف واحد جوه السلسلة بتوصل **لكل** زائر حتى لو مش هيشوف الجزء بتاعها. فلما الـ bundle يكبر، بتدوّر هنا.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[export default]] | واحد في الملف، وبيتستورد من غير أقواس وبأي اسم |
| [[export]] بالاسم | أي عدد، وبيتستورد بين [[{ }]] وبنفس الاسم |
| [[does not provide an export named]] | خلطت بينهم. افتح الملف وشوف [[export]] مكتوبة إزاي |
| شجرة الـ render | components: للسرعة وتتبّع البيانات |
| شجرة الملفات | modules: لحجم اللي بيوصل للزائر |`,
          lines: [
            R`بيعرّف [[Header]] وبيطلّعه كـ default: الحاجة الأساسية في الملف. اللي بيستورده يكتبه من غير أقواس.`,
            R`الشكل اللي بيرجّعه. الـ component نفسه متغيرش عن لو كان في [[App.tsx]]: النقل مبيغيّرش الكود.`,
            R`قفلة [[Header]].`,
            R`export بالاسم: من غير كلمة [[default]]. الملف ينفع يطلّع كذا واحد كده.`,
            R`بيعرض الاسم اللي جاله في الـ props.`,
            R`قفلة [[BranchCard]].`,
            R`استيراد الـ default: من غير أقواس. [[./components/Header]] مسار من مكان [[App.tsx]] نفسه، والامتداد مش لازم.`,
            R`استيراد بالاسم: بين [[{ }]]، ولازم نفس الاسم اللي في الـ export بالحرف.`,
            R`الـ root component، وطالع كـ default عشان [[main.tsx]] يستورده.`,
            R`[[App]] بقت فهرس للصفحة. الـ Fragment عشان نرجّع الاتنين من غير عنصر زيادة.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "تطبيق", t: R`**قسّم الملف:** انقل [[Price]] لملف [[components/Price.jsx]] (بـ [[default]])، و [[ServiceCard]] لـ [[components/ServiceCard.jsx]] (بالاسم). سطر [[//// اسم-الملف]] بيبدأ ملف جديد في الصندوق ده. (من قسم ٢ و ٤)`,
              done: R`٣ ملفات، والصفحة زي ما هي، و [[App.jsx]] مفيهوش غير استيراد واحد و [[App]].`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`function Price({ value }) {
  return <strong>{value} جنيه</strong>;
}

function ServiceCard({ name, price }) {
  return <article><h3>{name}</h3><Price value={price} /></article>;
}

export default function App() {
  return (
    <main>
      <ServiceCard name="كشف" price={300} />
      <ServiceCard name="متابعة" price={100} />
    </main>
  );
}`,
                checks: [
                  { say: R`الصفحة لسه فيها الكارتين والسعرين`, run: R`return $$('article h3').map(x => x.textContent).join() === 'كشف,متابعة' && $$('article strong').map(x => x.textContent.trim()).join() === '300 جنيه,100 جنيه'` },
                  { say: R`[[Price]] في ملفه و [[export default]]`, run: R`return /\/\/\/\/ components\/Price\.jsx[^]*?export default function Price/.test(src)` },
                  { say: R`[[ServiceCard]] في ملفه و export بالاسم`, run: R`return /\/\/\/\/ components\/ServiceCard\.jsx[^]*?export function ServiceCard/.test(src)` },
                  { say: R`[[ServiceCard.jsx]] بيستورد [[Price]] من جنبه`, run: R`const f = src.split(/^\/\/\/\/ /m).find(x => x.startsWith('components/ServiceCard.jsx')) || ''; return /import Price from ['"]\.\/Price(\.jsx)?['"]/.test(f)` },
                  { say: R`[[App.jsx]] فيه [[App]] بس`, run: R`const f = src.split(/^\/\/\/\/ /m)[0]; return !/function (Price|ServiceCard)/.test(f) && /import \{\s*ServiceCard\s*\} from/.test(f)` }
                ] },
              sol: R`~~~react 210 App.jsx
import { ServiceCard } from './components/ServiceCard';

export default function App() {
  return (
    <main>
      <ServiceCard name="كشف" price={300} />
      <ServiceCard name="متابعة" price={100} />
    </main>
  );
}
//// components/ServiceCard.jsx
import Price from './Price';

export function ServiceCard({ name, price }) {
  return <article><h3>{name}</h3><Price value={price} /></article>;
}
//// components/Price.jsx
export default function Price({ value }) {
  return <strong>{value} جنيه</strong>;
}
~~~

- [[Price]] بيستورده [[ServiceCard]] مش [[App]]، لأن هو اللي بيستخدمه. والمسار [['./Price']] مش [['./components/Price']]: النقطة معناها فولدر **الملف اللي بيستورد**.
- **الغلطة الشائعة:** تنقل الـ component وتنسى الاستيراد في المكان اللي كان بيستخدمه، فيطلع [[Price is not defined]].` },
            { lvl: "سريع", t: R`**صلّح الاستيرادات:** الصفحة مش بتفتح. فيه استيرادين غلط. افتح الملفات تحت وشوف كل [[export]]، وصلّح [[App.jsx]] بس. (من «لما تخلطهم»)`,
              done: R`العنوان والكارت ظاهرين، وملفات [[components]] متلمستش.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { Header } from './components/Header';
import BranchCard from './components/BranchCard';

export default function App() {
  return <><Header /><BranchCard name="عيادة النخيل" /></>;
}
//// components/Header.jsx
export default function Header() {
  return <h2>دورك</h2>;
}
//// components/BranchCard.jsx
export function BranchCard({ name }) {
  return <article>{name}</article>;
}`,
                checks: [
                  { say: R`العنوان والكارت ظاهرين`, run: R`return !!$('h2') && text('h2') === 'دورك' && !!$('article') && text('article') === 'عيادة النخيل'` },
                  { say: R`[[Header.jsx]] لسه [[default]]، و [[BranchCard.jsx]] لسه بالاسم`, run: R`return /export default function Header/.test(src) && /export function BranchCard/.test(src)` }
                ] },
              sol: R`~~~react 150 App.jsx
import Header from './components/Header';
import { BranchCard } from './components/BranchCard';

export default function App() {
  return <><Header /><BranchCard name="عيادة النخيل" /></>;
}
//// components/Header.jsx
export default function Header() {
  return <h2>دورك</h2>;
}
//// components/BranchCard.jsx
export function BranchCard({ name }) {
  return <article>{name}</article>;
}
~~~

- كانوا مقلوبين بالظبط: أقواس على اللي [[default]]، ومن غير أقواس على اللي بالاسم.
- الـ Console بيوقف عند **أول** غلطة بس، فبعد ما تصلّح واحدة هتلاقي التانية. TypeScript في المحرر بيوريك الاتنين مع بعض.
- ليه منغيّرش الـ exports بدل الاستيراد؟ لأن ملفات تانية في المشروع ممكن تكون بتستوردهم صح.` },
            { lvl: "تطبيق", t: R`**ارسم الشجرتين:** لنفس الكود ده، ارسم شجرة الـ render وشجرة الملفات على ورقة، واكتب كل واحدة فيها كام node. (من قسم ٦)

~~~tsx
// App.tsx
import Page from './Page'
import { Stat, StatRow } from './Stat'
export default function App() {
  return <Page><StatRow><Stat n={4} /><Stat n={9} /></StatRow></Page>
}

// Page.tsx
import Footer from './Footer'
export default function Page({ children }) { return <main>{children}<Footer /></main> }

// Stat.tsx
export function StatRow({ children }) { return <div>{children}</div> }
export function Stat({ n }) { return <b>{n}</b> }

// Footer.tsx
export default function Footer() { return <footer>دورك</footer> }
~~~`,
              done: R`رقمين مختلفين، وعرفت تقول [[Footer]] ليه تحت [[Page]] في الاتنين، و [[Stat]] لأ.`,
              sol: R`~~~text شجرة الـ render: ٦
App
└── Page
    ├── StatRow
    │   ├── Stat (4)
    │   └── Stat (9)
    └── Footer
~~~

~~~text شجرة الملفات: ٤ (و ٥ مع main.tsx)
App.tsx
├── Page.tsx
│   └── Footer.tsx
└── Stat.tsx
~~~

اتأكدنا بـ [[console.log]] في كل component:

~~~react 150 App.jsx
import Page from './Page';
import { Stat, StatRow } from './Stat';

export default function App() {
  console.log('App');
  return <Page><StatRow><Stat n={4} /><Stat n={9} /></StatRow></Page>;
}
//// Page.jsx
import Footer from './Footer';
export default function Page({ children }) { console.log('Page'); return <main>{children}<Footer /></main>; }
//// Stat.jsx
export function StatRow({ children }) { console.log('StatRow'); return <div>{children}</div>; }
export function Stat({ n }) { console.log('Stat', n); return <b>{n} </b>; }
//// Footer.jsx
export default function Footer() { console.log('Footer'); return <footer>دورك</footer>; }
~~~

- [[Footer]] بيستورده ويرسمه [[Page]] نفسه، فمكانه واحد في الشجرتين.
- [[Stat]] و [[StatRow]] مكتوبين في [[App.tsx]]، بس وصلوا لـ [[Page]] في [[children]]. فالملف تحت [[App]]، والـ component تحت [[Page]].
- **الغلطة الشائعة:** تعدّ [[Stat]] مرة واحدة في شجرة الـ render. كل استخدام node.` },
            { lvl: "تحدي", t: R`**بيشتغل عندك وبيقع في النشر:** زميلك على ويندوز رفع التعديل، والـ CI (على Linux) وقع بـ [[Could not resolve './components/header' in src/App.tsx]]. الملف موجود وهو شايفه. اكتب السبب، وأمر Git يثبتلك الاسم المتسجّل، والتصليح، وسطر واحد يمنعها تتكرر. (من قسم ٥)`,
              done: R`السبب من جملة واحدة، والأمر بيطبع الاسم بحروفه، والمنع حاجة بتشتغل لوحدها مش «ناخد بالنا».`,
              sol: R`**السبب:** الملف اسمه [[Header.tsx]] والاستيراد مكتوب [[header]]. ويندوز شايفهم واحد، و Linux لأ.

~~~bash الاسم زي ما Git مسجّله
git ls-files src/components
~~~

~~~text الناتج
src/components/BranchCard.tsx
src/components/Header.tsx
src/components/Section.tsx
~~~

**التصليح:** غيّر الاستيراد لـ [['./components/Header']]. ولو الغلط في اسم الملف نفسه، غيّره بـ [[git mv src/components/header.tsx src/components/Header.tsx]]: التغيير من مدير الملفات على ويندوز ممكن Git ميشوفهوش.

**المنع:** [[npm run build]] قبل كل push (فيه [[tsc -b]]، وده اللي طلّع [[TS1261 ... only in casing]] على ويندوز نفسه)، والأحسن في الـ CI كمان. لو زميلك شغّل [[npm run dev]] بس، مفيش حاجة هتقوله.` }
          ],
          sol: R`**الـ Console** قال [[does not provide an export named 'Header']] (أو [['default']])، ووقف عند أول واحدة. **و [[npm run build]]** وقف عند [[tsc]]، وطلّع الاتنين. **والمحرر** عنده نفس كلام [[tsc]]، وهو الوحيد اللي كاتب الحل بالنص: [[Did you mean to use 'import Header from "./components/Header"' instead?]].

رجّع الأقواس لمكانها: [[Header]] من غير، و [[BranchCard]] بأقواس.`,
          ref: [{ t: "React: Importing and Exporting Components", url: "https://react.dev/learn/importing-and-exporting-components" }, { t: "React: Understanding Your UI as a Tree", url: "https://react.dev/learn/understanding-your-ui-as-a-tree" }, { t: "Vite: Troubleshooting (case sensitivity)", url: "https://vite.dev/guide/troubleshooting#no-such-file-or-directory-error-due-to-case-sensitivity" }]
        },
        {
          cmd: "createRoot",
          title: "createRoot: React بتمسك الصفحة منين، وليه الشاشة بيضا؟",
          learn: R`تقرا [[main.tsx]] سطر سطر، وتعرف ٤ أسباب مشهورين للشاشة البيضا من رسالتهم، وتمشي على ترتيب ثابت في التشخيص، وتحط React في حتة من صفحة HTML موجودة.`,
          out: R`أربع نسخ مكسورة من [[main.tsx]] متصلّحة، وعنوان صفحة عادية جواه عدّاد React من غير ما باقي الصفحة يتلمس.`,
          pre: [{ to: "react/npm create vite", why: R`[[main.tsx]] و [[index.html]] شفتهم هناك أول مرة` }, { to: "react/ملفات الـ components", why: R`غلطة الاستيراد سبب تاني للشاشة البيضا` }],
          desc: R`[[createRoot]] هي نقطة التسليم: بتدّي React عنصر من الصفحة، فتبقى هي المسؤولة عن كل اللي جواه. وبعدها [[root.render(<App />)]] بتقولها ترسم إيه هناك.

في تطبيق React كامل بتتنادى مرة واحدة في [[main.tsx]] ومتلمسهاش تاني. بس لو السطرين دول فيهم غلطة، **الشاشة بيضا** ومفيش حاجة في الصفحة تقولك ليه. الإجابة في الـ Console، والدرس ده بيعلّمك تقراها.`,
          example: R`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
const container = document.getElementById('root')
if (!container) throw new Error('مفيش عنصر id بتاعه root في index.html')
const root = createRoot(container)
root.render(
  <StrictMode>
    <App />
  </StrictMode>
)`,
          try: R`في مشروعك افتح [[index.html]] وغيّر [[id="root"]] لـ [[id="app"]] وسيب [[main.tsx]] زي ما هو. قبل ما تبص: الصفحة هيبقى فيها إيه، والرسالة هتشاور على أنهي ملف؟ وبعدين رجّعها، وامسح [[.render(...)]] وشوف: فيه رسالة ولا لأ؟`,
          flag: "script",
          deep: {
            why: R`المتصفح بيفتح HTML، و React بتشتغل على components. لازم حاجة توصّلهم: «اللي بيطلع من الـ components دي يتحط في العنصر ده». وفصلها عن [[App]] مفيد: نفس [[App]] ممكن تترسم في صفحة، أو في اختبار، أو على السيرفر، واللي بيتغير هو نقطة التسليم بس.`,
            how: R`[[createRoot(domNode)]] بتعمل object اسمه root وبتربطه بالعنصر، ومبترسمش حاجة. [[root.render(...)]] بتحط الرسمة في الطابور، وأول رسمة بتمسح أي HTML كان جوه العنصر وتحط ناتج الـ components.

لو ناديت [[render]] تاني على نفس الـ root، React بتقارن الوصف الجديد باللي مرسوم وتعدّل الفرق بس، فالعناصر اللي متغيرتش بتفضل هي هي باللي مكتوب فيها. ده نفس اللي بيحصل لما state تتغير جوه component.`,
            when: R`مرة واحدة في كل تطبيق SPA، والقالب كاتبها لك. وبإيدك في حالتين: تزوّد React لجزء من موقع موجود (WordPress، أو صفحة HTML قديمة)، أو تعمل مشروع من غير قالب. لو الـ HTML جاي مرسوم من السيرفر، الدالة هي [[hydrateRoot]] مش دي (درس «SSR و hydration»).`,
            mistakes: R`تكتب [[root.render(App)]] بدل [[root.render(<App />)]]. وتحط خيارات [[createRoot]] في [[render]]. وتنادي [[createRoot]] مرتين على نفس العنصر بدل ما تنادي [[root.render]] تاني. وتنادي [[root.render]] على root بعد [[unmount]]. وتدوّر على سبب الشاشة البيضا في [[App.tsx]] وانت لسه مقريتش الـ Console.`
          },
          teach: R`## المشكلة: شاشة بيضا، ومفيش أي كلام

عدّلت حاجة، عملت Refresh، والصفحة فاضية. ده شكل React لما تقع: الـ HTML الأصلي مفيهوش غير [[<div id="root"></div>]]، وكل اللي بتشوفه بييجي من JavaScript. لو الـ JavaScript وقف قبل ما يرسم، بيفضل الـ div الفاضي.

الشاشة نفسها شكلها واحد مهما كان السبب. الفرق كله في الـ Console. هنفهم السطور اللي بترسم، وبعدين نكسرها ٤ مرات عن قصد.

---

## ١. السطور اللي بتبدأ كل حاجة

~~~react 170 main.tsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h2>أهلًا بيك في دورك</h2>;
}

const container = document.getElementById('root');
if (!container) throw new Error('مفيش عنصر id بتاعه root في index.html');

const root = createRoot(container);
root.render(<App />);
~~~

- **[[document.getElementById('root')]]**: JavaScript عادي. بيجيب العنصر من [[index.html]]، ولو مش موجود بيرجّع [[null]].
- **سطر [[if]]**: زيادة من عندنا عشان الرسالة تبقى بالعربي وواضحة. القالب بيكتب بداله [[document.getElementById('root')!]]، والـ [[!]] بيسكّت TypeScript بس، مش بيفحص حاجة وقت التشغيل.
- **[[createRoot(container)]]**: «React، اللي جوه العنصر ده بقى بتاعك». بترجّع root، **ولسه مرسمتش حاجة**.
- **[[root.render(<App />)]]**: «ارسم ده جواه».

الاستيراد من [[react-dom/client]] مش من [[react]]: [[react]] فيها أساس الـ components، و [[react-dom]] هي اللي بتعرف تتعامل مع المتصفح.

---

## ٢. أربع شاشات بيضا، وكل واحدة رسالتها

شغّلناهم في مشروع Vite 8.4 و React 19.3.1. في كل صندوق: اقرا الكود الأول وقول الغلطة فين، وبعدين بص على الرسالة، وصلّحه بـ «عدّل وجرّب».

### عملت root ومفيش حاجة ظاهرة

~~~react 100 main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h2>أهلًا بيك في دورك</h2>;
}

const root = createRoot(document.getElementById('root'));
~~~

**الـ Console فاضي.** دي أصعب واحدة: مفيش غلطة، انت عملت الـ root ونسيت تقوله يرسم. [[createRoot]] لوحدها مبترسمش. زوّد [[root.render(<App />);]]. (في مشروع TypeScript الـ build كان هيقولك إن [[root]] متعرّفة ومش مستخدمة.)

### Target container is not a DOM element

~~~react 120 main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h2>أهلًا بيك في دورك</h2>;
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);
~~~

~~~text الـ Console
Uncaught Error: Target container is not a DOM element.
~~~

[[container]] يعني العنصر اللي هترسم فيه، واللي وصل مش عنصر. اطبعه: [[console.log(document.getElementById('app'))]] هتلاقيه [[null]]. الأسباب:

1. الـ [[id]] في الـ HTML غير اللي في الكود. ده أغلبها. (الـ [[!]] بتاع TypeScript خبّاها.)
2. الـ [[<script>]] اشتغل قبل ما العنصر يتعمل. [[<script type="module">]] بيستنى الصفحة لوحده (جرّبناه في [[<head>]] ولقى العنصر)، لكن [[<script>]] عادي في [[<head>]] رجّع [[null]].
3. كتبت [[createRoot(<App />)]]: بعتّ الـ component مكان العنصر، ونفس الرسالة.

### Functions are not valid as a React child

~~~react 120 main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h2>أهلًا بيك في دورك</h2>;
}

const root = createRoot(document.getElementById('root'));
root.render(App);
~~~

~~~text الـ Console
Functions are not valid as a React child. This may happen if you return App instead of <App /> from render. Or maybe you meant to call this function rather than return it.
  root.render(App)
~~~

[[App]] هي الدالة نفسها، و [[<App />]] هو الوصف اللي React بتعرف ترسمه. ونفس الرسالة بتطلع جوه أي component كتبت فيه [[{formatDate}]] ونسيت تناديها: [[{formatDate(day)}]]. لاحظ إن آخر سطر في الرسالة مكتوب فيه المكان.

### You passed a second argument to root.render

~~~react 130 main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h2>أهلًا بيك في دورك</h2>;
}

const root = createRoot(document.getElementById('root'));
root.render(<App />, { onUncaughtError: (error) => console.log(error) });
~~~

~~~text الـ Console
You passed a second argument to root.render(...) but it only accepts one argument.
~~~

دي مش بيضا: الصفحة اترسمت. بس الخيار اللي كتبته **اتجاهل**، فاليوم اللي هتستنى فيه تسجيل الأخطاء مش هيسجّل. الخيارات مكانها [[createRoot(container, { onUncaughtError })]].

### وأسباب تانية من برّه [[main.tsx]]

| الـ Console | السبب | فين |
|---|---|---|
| [[404 (Not Found)]] على ملف [[.tsx]] أو [[.js]] | المسار في [[<script src>]] غلط، أو [[base]] ناقصة بعد النشر | درس «أول نشر» |
| [[does not provide an export named]] | [[default]] و named متلخبطين | درس «ملفات الـ components» |
| [[blocked by CORS policy]] و [[origin 'null']] | الصفحة مفتوحة من [[file://]] | درس «npm create vite» |
| [[Objects are not valid as a React child]] أو أي [[TypeError]] | component وقع وهو بيترسم، ومفيش حد مسك الغلط، فـ React شالت الشجرة كلها | سطر الكود في الرسالة. والحماية في درس «ErrorBoundary» |

---

## ٣. امشي بالترتيب ده كل مرة

1. **الـ Console** (F12). أول رسالة حمرا من فوق هي السبب، واللي تحتها غالبًا توابع.
2. **الـ Console فاضي؟** تاب **Elements**: [[<div id="root">]] موجود؟ وجواه حاجة؟ لو فيه عناصر ومش شايفها، المشكلة CSS (كلام أبيض على أبيض، أو ارتفاع صفر). ولو فاضي، يبقى مفيش [[render]].
3. تاب **Network** و Refresh: ملف [[main]] رجع [[200]]؟ لو [[404]] يبقى المسار.
4. **صغّر:** بدّل [[<App />]] بـ [[<h1>شغال</h1>]] في [[main.tsx]]. ظهرت؟ المشكلة جوه [[App]]. رجّعها وامسح نص اللي جواها، وهكذا لحد ما تمسكها.

ليه Console الأول؟ لأنه بيقولك السبب باسمه في ثانية. اللي بيبدأ بتغيير الكود بالتخمين بيزوّد غلطة تانية فوق الأولى.

---

## ٤. تنادي [[root.render]] تاني: تحديث مش بناء من الأول

**توقّع:** الصندوق ده بينادي [[root.render]] كل ثانية. اكتب اسمك في الخانة. هيفضل؟

~~~react 180 اكتب في الخانة main.tsx
import { createRoot } from 'react-dom/client';

function App({ now }: { now: string }) {
  return (
    <main>
      <h2>{now}</h2>
      <p>اسمك: <input /></p>
    </main>
  );
}

const root = createRoot(document.getElementById('root')!);
function draw() {
  root.render(<App now={new Date().toLocaleTimeString('ar-EG')} />);
}
draw();
setInterval(draw, 1000);
~~~

الكلام فاضل والوقت بيتغير. قسناها: كتبنا «أحمد»، ونادينا [[render]] تلات مرات، وقارنا العناصر قبل وبعد:

~~~text الناتج (Chrome 159)
الخانة هي نفس الـ element؟   true     والكلام: أحمد، والمؤشر لسه فيها
الـ <p> هي نفس الـ element؟   true     النص جواها بس اللي اتغير
~~~

React بنت وصف جديد كامل، وقارنته باللي مرسوم: نفس الشجرة ونفس الأماكن، والفرق نص واحد. فعدّلته وسابت الباقي. **طول ما شكل الشجرة ثابت، اللي المستخدم كتبه بيفضل.**

عمليًا نادر ما تنادي [[render]] أكتر من مرة: الـ components بتغيّر نفسها بالـ state (درس «useState»)، والمقارنة هي هي.

---

## ٥. الواجهة كاملة

### [[createRoot(domNode, options?)]]

| الخيار | بيعمل إيه |
|---|---|
| [[onUncaughtError]] | دالة بتتنادى لما component يقع ومفيش Error Boundary مسكه |
| [[onCaughtError]] | لما Error Boundary يمسكه |
| [[onRecoverableError]] | لما React تلاقي مشكلة وتصلّحها لوحدها |
| [[identifierPrefix]] | بادئة للـ ids اللي [[useId]] بتعملها، عشان لو فيه كذا root في الصفحة ميتخبطوش |

الأول هو اللي هتحتاجه: تبعت أخطاء الزوار لمكان تشوفها فيه.

~~~tsx src/main.tsx
const root = createRoot(container, {
  onUncaughtError: (error, info) => {
    console.error(error)
    sendToServer({ message: String(error), where: info.componentStack })
  },
})
~~~

([[sendToServer]] دالة انت بتكتبها.) لما شغّلناها [[componentStack]] طلع [[at Bad ... at main]]: يعني مين وقع وهو جوه مين. وخد بالك من سطر [[console.error]]: لما تكتب الدالة دي انت بتستبدل التسجيل العادي، ومن غيره الغلطة مبتظهرش في الـ Console خالص.

### [[root.render(reactNode)]]

بتاخد أي حاجة تترسم: JSX، أو نص، أو رقم، أو [[null]] (تفضّي المكان). وبترجّع [[undefined]]. وفيه حاجتين تعرفهم:

- **أول رسمة بتمسح اللي جوه العنصر.** ينفع تستغلها: [[<div id="root"><p>بنحمّل…</p></div>]] الجملة بتظهر لحد ما React ترسم، وبعدها بتختفي لوحدها. (ولو اللي جواه HTML مرسوم من السيرفر استخدم [[hydrateRoot]]، وإلا هيتمسح ويتبني من الأول.)
- **مش بترسم في نفس اللحظة.** السطر اللي بعدها لسه شايف العنصر فاضي:

~~~react 130 main.jsx
import { createRoot } from 'react-dom/client';

const box = document.getElementById('root');
const root = createRoot(box);

root.render(<h2>دورك</h2>);
console.log('على طول:', JSON.stringify(box.textContent));
setTimeout(() => console.log('بعد شوية:', JSON.stringify(box.textContent)), 100);
~~~

~~~text الـ Console
على طول: ""
بعد شوية: "دورك"
~~~

### [[root.unmount()]]

بتشيل كل اللي مرسوم وتفصل React عن العنصر، والـ components بتنضّف وراها. تطبيق React كامل مش بيحتاجها. بتحتاجها لو كود تاني (صفحة قديمة بـ jQuery مثلًا) هيمسح العنصر: ناديها **قبل** ما يتمسح، وإلا الـ components بتفضل شغالة في الذاكرة. وبعدها الـ root ده خلاص: [[root.render]] عليه بترمي [[Cannot update an unmounted root.]]، ولو عايز ترسم تاني اعمل [[createRoot]] جديد لنفس العنصر.

---

## ٦. React في حتة من صفحة موجودة

الصفحة دي HTML عادي. عايزين حتتين بس بـ React: كام واحد مستني، وحالة الفرع. كل حتة ليها [[createRoot]]:

~~~react 220 العنوان والفقرة HTML عادي، والباقي React main.jsx
import { createRoot } from 'react-dom/client';

// الصفحة القديمة: HTML من غير React
document.getElementById('root').innerHTML = $__bt
  <h2>صالون ورد</h2>
  <p>دلوقتي قدّامك <b id="queue"></b>، والفرع <b id="status"></b>.</p>
  <p>العنوان: شارع ٩، المعادي.</p>$__bt;

function Queue({ count }) {
  return <>{count} مستنيين</>;
}
function Status({ open }) {
  return <span style={{ color: open ? 'teal' : 'crimson' }}>{open ? 'مفتوح' : 'قافل'}</span>;
}

const queueRoot = createRoot(document.getElementById('queue'));
const statusRoot = createRoot(document.getElementById('status'));
statusRoot.render(<Status open={true} />);

let count = 5;
queueRoot.render(<Queue count={count} />);
const timer = setInterval(() => {
  count -= 1;
  queueRoot.render(<Queue count={count} />);
  if (count === 0) clearInterval(timer);
}, 1500);
~~~

React مسكت الـ [[<b>]] الاتنين بس، والعنوان والفقرة محدش لمسهم. ده بيخليك تدخّل React في موقع شغال من غير ما تعيد كتابته. قاعدة واحدة: **العنصر اللي سلّمته لـ React متكتبش جواه من برّه** بـ [[innerHTML]] أو jQuery.

ولو ناديت [[createRoot]] مرتين على نفس العنصر، الـ Console بيقولك [[You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before]]: احتفظ بالـ root في متغير ونادي [[render]] عليه.

(ولو تطبيقك كله React وعايز نافذة تظهر برّه الـ [[root]]، ده مش root تاني: درس «createPortal».)

---

## الخلاصة

| الرسالة | التصليح |
|---|---|
| مفيش رسالة، و [[#root]] فاضي | زوّد [[root.render(<App />)]] |
| [[Target container is not a DOM element]] | الـ [[id]]، أو ترتيب الـ script |
| [[Functions are not valid as a React child]] | [[<App />]] بدل [[App]]، أو نادي الدالة |
| [[You passed a second argument to root.render]] | انقل الخيارات لـ [[createRoot]] |
| [[Cannot update an unmounted root]] | [[createRoot]] جديد |`,
          lines: [
            R`[[StrictMode]] component من React بيفحص وقت التطوير بس، ومش بيظهر في الصفحة.`,
            R`[[createRoot]] من [[react-dom/client]]: الجزء اللي بيتعامل مع المتصفح.`,
            R`الـ root component بتاع التطبيق، من ملفه.`,
            R`JavaScript عادي: بيجيب [[<div id="root">]] من [[index.html]]، أو [[null]] لو مش موجود.`,
            R`لو مش موجود وقّف برسالة مفهومة، بدل ما React ترمي رسالة عامة. ومن بعد السطر ده TypeScript عارف إنه مش [[null]]، فمش محتاج [[!]].`,
            R`React استلمت العنصر. لسه مفيش حاجة مرسومة.`,
            R`ابدأ الرسم: كل اللي بين القوسين هيتحط جوه العنصر.`,
            R`فتحة [[StrictMode]]: كل اللي جواه بيتفحص في التطوير.`,
            R`التطبيق نفسه. لازم [[<App />]] مش [[App]].`,
            R`قفلة [[StrictMode]]: كل اللي بين الفتحة والقفلة بياخد الفحص ده.`,
            R`قفلة [[root.render]]. من هنا React هي المسؤولة عن اللي جوه [[#root]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**شخّص من الرسالة بس:** ٤ زمايل بعتولك الـ Console. لكل واحد: السبب في جملة، والسطر اللي هيتغير. (من قسم ٢)

~~~text
(أ) Uncaught Error: Target container is not a DOM element.
(ب) Functions are not valid as a React child. ... root.render(Page)
(ج) الـ Console فاضي، و <div id="root"></div> فاضي في Elements
(د) GET http://localhost:5173/src/man.tsx 404 (Not Found)
~~~`,
              done: R`٤ أسباب و ٤ سطور، من غير ما تقول «يمسح node_modules ويسطّب تاني».`,
              sol: R`| | السبب | التصليح |
|---|---|---|
| أ | [[getElementById]] رجّعت [[null]]: الـ id في [[index.html]] مختلف | وحّد الاسمين: [[id="root"]] و [[getElementById('root')]] |
| ب | بعتّ الدالة مش الـ element | [[root.render(<Page />)]] |
| ج | [[createRoot]] من غير [[render]] | زوّد [[root.render(<App />)]] |
| د | اسم الملف في الـ [[<script>]] غلط | [[<script type="module" src="/src/main.tsx">]] في [[index.html]] |

- في (أ) و (د) الغلط في [[index.html]] مش في الـ components. ناس كتير بتضيّع ساعة في [[App.tsx]].
- (ج) لو الـ div مكانش فاضي كان هيبقى CSS.` },
            { lvl: "تطبيق", t: R`**صلّح [[main]] المكسور:** فيه ٣ غلطات ورا بعض، كل ما تصلّح واحدة تطلع اللي بعدها. (من قسم ٢)`,
              done: R`العنوان ظاهر، والـ Console فاضي، و [[onUncaughtError]] متوصّلة في المكان الصح.`,
              work: { react: true, h: 120, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

function App() {
  return <h2 id="title">لوحة الاستقبال</h2>;
}

function logError(error) {
  console.log('سجّلنا:', error.message);
}

const root = createRoot(document.getElementById('app'));
root.render(App, { onUncaughtError: logError });`,
                checks: [
                  { say: R`العنوان ظاهر`, run: R`return !!$('#title') && text('#title') === 'لوحة الاستقبال'` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('#title') && logs('error').length === 0` },
                  { say: R`[[logError]] متوصّلة بـ [[createRoot]]`, run: R`return /createRoot\([^;]*onUncaughtError\s*:\s*logError/.test(src)` },
                  { say: R`[[root.render]] بتاخد حاجة واحدة`, run: R`return /root\.render\(\s*<App\s*\/>\s*\)/.test(src)` }
                ] },
              sol: R`~~~react 120 main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h2 id="title">لوحة الاستقبال</h2>;
}

function logError(error) {
  console.log('سجّلنا:', error.message);
}

const root = createRoot(document.getElementById('root'), { onUncaughtError: logError });
root.render(<App />);
~~~

- بالترتيب: الـ id، ثم [[App]] ← [[<App />]]، ثم الخيارات.
- **اللي بيقف بدري:** بعد أول غلطتين العنوان بيظهر، والرسالة التالتة لسه في الـ Console. لو سبتها [[logError]] عمرها ما كانت هتتنادى.
- عايز تتأكد إنها متوصّلة؟ ارمي error جوه [[App]] مؤقتًا: [[throw new Error('تجربة')]]، وشوف «سجّلنا: تجربة».` },
            { lvl: "تطبيق", t: R`**React في صفحة موجودة:** الصفحة HTML عادي وفيها مكانين فاضيين: [[#next]] و [[#total]]. ارسم في الأول [[<Next number={27} />]] وفي التاني [[<Total count={41} />]]، من غير ما تلمس باقي الصفحة. (من قسم ٦)`,
              done: R`الرقمين في مكانهم، والعنوان والفقرة الأصليين زي ما هما.`,
              work: { react: true, h: 170, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

document.getElementById('root').innerHTML = $__bt
  <h2 id="old">عيادة النخيل</h2>
  <p>الدور دلوقتي على رقم <b id="next"></b></p>
  <p>النهارده اتحجز <b id="total"></b></p>$__bt;

function Next({ number }) {
  return <mark>{number}</mark>;
}

function Total({ count }) {
  return <>{count} ميعاد</>;
}

// كمّل من هنا`,
                checks: [
                  { say: R`رقم ٢٧ جوه [[#next]]`, run: R`return !!$('#next mark') && text('#next').trim() === '27'` },
                  { say: R`«41 ميعاد» جوه [[#total]]`, run: R`return text('#total').trim() === '41 ميعاد'` },
                  { say: R`العنوان القديم والفقرتين مكانهم`, run: R`return !!$('#old') && text('#old') === 'عيادة النخيل' && $$('#root > p').length === 2` },
                  { say: R`كل component اترسم مرة، والـ Console من غير أحمر`, run: R`return renders('Next') === 1 && renders('Total') === 1 && logs('error').length === 0` }
                ] },
              sol: R`~~~react 170 main.jsx
import { createRoot } from 'react-dom/client';

document.getElementById('root').innerHTML = $__bt
  <h2 id="old">عيادة النخيل</h2>
  <p>الدور دلوقتي على رقم <b id="next"></b></p>
  <p>النهارده اتحجز <b id="total"></b></p>$__bt;

function Next({ number }) {
  return <mark>{number}</mark>;
}

function Total({ count }) {
  return <>{count} ميعاد</>;
}

createRoot(document.getElementById('next')).render(<Next number={27} />);
createRoot(document.getElementById('total')).render(<Total count={41} />);
~~~

- مكان لكل root. لو كتبت [[createRoot(document.getElementById('root'))]] ورسمت الاتنين هناك، أول رسمة هتمسح الصفحة القديمة كلها، والشرط التالت هيقع.
- [[createRoot(...).render(...)]] في سطر واحد كفاية لما مش هتحدّث تاني. لو هتحدّث الرقم، احتفظ بالـ root في متغير.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب ترتيب السطور اللي هتتطبع، وإيه اللي هيبقى في الصفحة في الآخر. (من قسم ٥)

~~~jsx
const box = document.getElementById('root');
const root = createRoot(box);
root.render(<p>واحد</p>);
root.render(<p>اتنين</p>);
console.log('أ', box.innerHTML);
setTimeout(() => {
  console.log('ب', box.innerHTML);
  root.unmount();
  try { root.render(<p>تلاتة</p>); } catch (e) { console.log('ج', e.message); }
}, 100);
~~~`,
              done: R`قلت «أ» هيطبع إيه، وليه «واحد» مظهرتش أبدًا، والصفحة في الآخر فاضية ليه.`,
              sol: R`~~~react 100 main.jsx
import { createRoot } from 'react-dom/client';

const box = document.getElementById('root');
const root = createRoot(box);
root.render(<p>واحد</p>);
root.render(<p>اتنين</p>);
console.log('أ', box.innerHTML);
setTimeout(() => {
  console.log('ب', box.innerHTML);
  root.unmount();
  try { root.render(<p>تلاتة</p>); } catch (e) { console.log('ج', e.message); }
}, 100);
~~~

~~~text الـ Console
أ
ب <p>اتنين</p>
ج Cannot update an unmounted root.
~~~

- **أ** فاضية: [[render]] بتحط الرسمة في الطابور ومبتستناش.
- **واحد** متظهرش: الاتنين اتطلبوا قبل ما React تبدأ، فرسمت آخر وصف بس.
- [[unmount]] فضّت العنصر وقفلت الـ root، فـ [[render]] بعدها بترمي error. عايز ترسم تاني؟ [[createRoot(box)]] جديد.` },
            { lvl: "تحدي", t: R`**اكتب اللي هيمسكها قبلك:** عايز لو أي component وقع، الزائر يشوف «حصلت مشكلة، حدّث الصفحة» بدل الشاشة البيضا، والغلطة تتسجّل. ابدأ من الكود ده في [[src/main.tsx]] في مشروعك (بيقع عن قصد)، واستخدم [[onUncaughtError]]، واعرض الجملة بـ JavaScript عادي في [[#oops]]. (من قسم ٥)

~~~tsx src/main.tsx
import { createRoot } from 'react-dom/client'

const oops = document.createElement('p')
oops.id = 'oops'
document.body.append(oops)

type Service = { name: string }

function Prices({ service }: { service: Service }) {
  return <h2>{service.name}</h2>
}

const fromServer = JSON.parse('null') // السيرفر رجّع null

const root = createRoot(document.getElementById('root')!)
root.render(<Prices service={fromServer} />)
~~~`,
              done: R`الزائر شايف الجملة بدل الصفحة البيضا، والـ Console فيه سطر «سجّلنا» بنص الغلطة واسم الـ component. ولما تصلّح البيانات الجملة متظهرش.`,
              sol: R`السطور اللي قبل [[createRoot]] زي ما هي، والتغيير هنا:

~~~tsx src/main.tsx (آخره)
const root = createRoot(document.getElementById('root')!, {
  onUncaughtError: (error, info) => {
    console.log('سجّلنا:', String(error), info.componentStack)
    oops.textContent = 'حصلت مشكلة، حدّث الصفحة'
  },
})
root.render(<Prices service={fromServer} />)
~~~

~~~text اللي ظهر (Chrome 159، npm run dev)
الصفحة:   حصلت مشكلة، حدّث الصفحة
#root:    فاضي
Console:  سجّلنا: TypeError: Cannot read properties of null (reading 'name')
              at Prices (.../src/main.tsx)
~~~

- الجملة برّه الـ [[#root]]، لأن React لما وقعت فضّت اللي جواه. وعشان كده كتبناها بـ JavaScript عادي: مفيش React نعتمد عليها في اللحظة دي.
- TypeScript معترضش: [[JSON.parse]] بترجّع نوع [[any]] («أي حاجة»)، فالبيانات اللي من برّه بتعدّي من غير فحص. الأنواع بتحمي كودك، مش اللي السيرفر بيبعته.
- **الغلطة الشائعة:** تكتب الجملة في [[index.html]] وتخبّيها بـ CSS وتنسى تظهرها، أو تظهر على طول.
- ده آخر خط دفاع للتطبيق كله. الأحسن إن الجزء اللي وقع بس يختفي وباقي الصفحة تفضل: ده Error Boundary (درس «ErrorBoundary»).` }
          ],
          sol: R`**مع [[id="app"]]:** الصفحة بيضا، والـ Console فيه [[Uncaught Error: Target container is not a DOM element.]]، والسطر اللي بيشاور عليه في [[main.tsx]]، مع إن اللي اتغيّر [[index.html]]. الرسالة بتقولك **فين اتكسر**، مش مين اللي كسره.

**من غير [[.render(...)]]:** الصفحة بيضا و**مفيش ولا رسالة**. مفيش غلطة أصلًا: انت عملت الـ root ومطلبتش رسم. دي الحالة اللي بتخليك تروح Elements وتلاقي [[<div id="root"></div>]] فاضي.`,
          ref: [{ t: "React DOM: createRoot", url: "https://react.dev/reference/react-dom/client/createRoot" }, { t: "React DOM: createRoot, Updating a root component", url: "https://react.dev/reference/react-dom/client/createRoot#updating-a-root-component" }, { t: "React DOM: createRoot, Troubleshooting", url: "https://react.dev/reference/react-dom/client/createRoot#troubleshooting" }, { t: "React: Add React to an Existing Project", url: "https://react.dev/learn/add-react-to-an-existing-project" }]
        },
        {
          cmd: "أول نشر",
          title: "انشر أول نسخة: build و base والصور، ولينك تبعته لحد",
          learn: R`تنشر مشروع Vite على GitHub Pages، وتحط [[base]] صح عشان الملفات متطلعش 404، وتختار بين [[import]] للصورة وفولدر [[public]]، وتفك رسالة [[Minified React error]] برقمها.`,
          out: R`نفس الصفحة شغالة على مسار فرعي [[/dork/]] بصورها، وعندك ملف workflow بينشر مع كل push.`,
          pre: [{ to: "react/npm create vite", why: R`[[npm run build]] و [[dist]] و [[preview]]` }, { to: "react/createRoot", why: R`الشاشة البيضا: هنا سببها 404` }, { to: "git/GitHub Pages و custom domain", why: R`إيه هي Pages، والموقع بيبقى عام، والدومين الخاص` }],
          desc: R`النشر = [[npm run build]] وبعدين تحط فولدر [[dist]] على سيرفر ملفات. مفيش Node ولا React شغالين على السيرفر: دي ملفات static.

اللي بيوقّع أول نشر عند أغلب الناس سطر واحد: على GitHub Pages المشروع بيعيش على [[username.github.io/dork/]]، مش في أول الدومين. و Vite من غير ما تقوله بيكتب مسارات من أول الدومين ([[/assets/...]])، فكله يطلع 404 والصفحة بيضا. الحل [[base: '/dork/']] في [[vite.config.ts]].

ونسخة الإنتاج مختلفة عن اللي بتطوّر عليها: رسايل React فيها متصغّرة لرقم ولينك.`,
          example: R`npm run build
npm run preview
npx vite build --outDir gh-test/dork --emptyOutDir
npx vite preview --outDir gh-test
git add .
git commit -m "deploy: base and Pages workflow"
git push`,
          try: R`من غير ما تحط [[base]]: شغّل السطر التالت والرابع، وافتح [[http://localhost:4173/dork/]] وتاب Network مفتوح. قبلها قول: الصفحة هتظهر؟ وكام طلب هيبقى 404؟ وبعدين زوّد [[base: '/dork/']] وشغّل [[npm run build]] و [[npm run preview]] وقارن.`,
          deep: {
            why: R`الصفحة اللي على [[localhost]] محدش شايفها غيرك. ونشر أول نسخة من أول أسبوع بيطلّع مشاكل المسارات والحروف الكبيرة والصغيرة وهي صغيرة، بدل ما تطلع كلها ليلة التسليم. ومن بعدها كل push بينشر لوحده.`,
            how: R`Vite بيكتب في [[dist/index.html]] مسارات بتبدأ بقيمة [[base]] (والافتراضي [[/]]). المتصفح بيفهم المسار اللي أوله [[/]] إنه «من أول الدومين»، مش من مكان الصفحة. فـ [[/assets/x.js]] على [[username.github.io/dork/]] معناها [[username.github.io/assets/x.js]]، وده مكان مش بتاعك.

الـ workflow على GitHub بيعمل اللي كنت هتعمله بإيدك: ينزّل الكود، و [[npm ci]]، و [[npm run build]]، ويرفع [[dist]] لـ Pages.`,
            when: R`GitHub Pages ممتاز لصفحة تعريفية، أو مشروع في الـ portfolio، أو docs. لو محتاج سيرفر، أو redirects، أو نسخة تجريبية لكل branch، شوف جدول الاستضافات. ولو دومين باسمك (أو موقع اسمه [[username.github.io]])، [[base]] بتفضل [[/]].`,
            mistakes: R`تجرّب بـ [[npm run preview]] من غير [[base]] وتقول «شغال»: preview بيحط الملفات في أول الدومين، فبيخبّي الغلطة. وتكتب [[<img src="/logo.png">]] في JSX والملف في [[public]]: Vite مبيلمسش النص ده، فبيقع تحت [[/dork/]]. وتكتب [[src="./src/assets/x.png"]]: فولدر [[src]] مش بيتنشر أصلًا. وترفع [[dist]] في Git بإيدك مع إن الـ workflow بيعمله. وتشغّل [[npx vite build --base=/dork/]] من Git Bash على ويندوز: هو بيحوّل [[/dork/]] لمسار على الديسك، فاكتبها في [[vite.config.ts]].`
          },
          teach: R`## المشكلة: شغال عندي، وأبيض على اللينك

المشروع ممتاز على جهازك، رفعته على GitHub Pages، وبعت اللينك، والرد «الصفحة فاضية». هنعمل الموقف ده على جهازك من غير ما ننشر حاجة، ونصلّحه، وبعدين خطوات النشر نفسها.

> اللي على GitHub نفسه (الإعدادات والـ workflow) من وثائق Vite و GitHub الرسمية. المسار الفرعي والـ 404 والتصليح اتجرّبوا محليًا على Vite 8.4.6 و Chrome 159، ومنشرناش حاجة فعلًا.

---

## ١. إيه اللي بيتنشر

~~~bash
npm run build
~~~

الناتج في [[dist]]، ودي كل حاجة السيرفر محتاجها. ارفعها على أي مكان بيقدّم ملفات. و [[npm run preview]] بيفتحها على [[localhost:4173]] عشان تتأكد (بورت تاني: [[npm run preview -- --port 8080]]). ده للتجربة بس، وثائق Vite بتقول صراحة إنه مش سيرفر إنتاج.

---

## ٢. جرّب المسار الفرعي على جهازك

ريبو اسمه [[dork]] بيتنشر على [[https://USERNAME.github.io/dork/]]. نقلّد الوضع ده: نبني جوه فولدر اسمه [[dork]]، ونشغّل السيرفر من الفولدر اللي فوقه:

~~~bash
npx vite build --outDir gh-test/dork --emptyOutDir
npx vite preview --outDir gh-test
~~~

~~~text تاب Network على localhost:4173/dork/
200  /dork/
404  /assets/index-DGNrK5qb.css
404  /assets/index-6v5uHBVG.js
404  /favicon.svg
~~~

الـ HTML وصل، والتلات ملفات اللي هو طالبهم لأ. من غير الـ [[.js]] مفيش React، و [[#root]] فاضي. **ده شكل الشاشة البيضا بعد النشر.** بص على المسارات: الصفحة في [[/dork/]] والطلبات رايحة [[/assets/]] في أول الدومين.

> **ليه [[npm run preview]] لوحده مبيبيّنهاش؟** لأنه بيحط [[dist]] في أول الدومين، فـ [[/assets/...]] موجودة. حتى لو فتحت [[/dork/]] عليه هيفتحلك الصفحة سليمة (جرّبناها). الاختبار اللي بيعدّي غلط أسوأ من مفيش اختبار.

---

## ٣. [[base]]: السطر اللي بيصلّحها

~~~ts vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/dork/',
  plugins: [react()],
})
~~~

[[base]] = المسار اللي الموقع هيعيش تحته، بـ [[/]] في الأول وفي الآخر، ونفس اسم الريبو بالحرف.

~~~bash
npm run build
npm run preview
~~~

~~~text تاب Network على localhost:4173/dork/
200  /dork/
200  /dork/assets/index-DGNrK5qb.css
200  /dork/assets/index-xtVanThk.js
200  /dork/assets/hero-CLDdwZDr.png
200  /dork/favicon.svg
~~~

كله 200، وصورة الصفحة ([[hero]]، القسم الجاي) ظهرت كمان: قبل كده محدش طلبها أصلًا، لأن الكود اللي بيرسمها موصلش. و Vite عدّل كمان مسار الـ favicon اللي مكتوب في [[index.html]] لوحده. ومن هنا [[npm run dev]] و [[preview]] الاتنين بيفتحوا على [[/dork/]].

| الموقع هيبقى على | [[base]] |
|---|---|
| [[USERNAME.github.io/dork/]] | [['/dork/']] |
| [[USERNAME.github.io]] (ريبو بالاسم ده) | [['/']]، أو متكتبهاش |
| دومين باسمك | [['/']]، أو متكتبهاش |
| مش عارف لسه | [['./']]: مسارات نسبية لمكان الملف. اشتغلت معانا تحت [[/dork/]] |

---

## ٤. الصور: [[import]] ولا [[public]]؟

### import للصورة من الكود

~~~tsx src/App.tsx
import hero from './assets/hero.png'

export default function App() {
  return <img src={hero} alt="استقبال العيادة" width="120" />
}
~~~

[[hero]] مش الصورة، دي **نص فيه المسار النهائي**. Vite بيظبطه: [[/src/assets/hero.png]] في التطوير، و [[/dork/assets/hero-CLDdwZDr.png]] بعد الـ build. لاحظ حاجتين: [[base]] اتحطت لوحدها، والاسم بقى فيه hash، فلو غيّرت الصورة الاسم يتغير والمتصفح مياخدش القديمة من الكاش. ولو مسحت الملف الـ build بيقع قدامك بدل ما الزائر يشوف صورة مكسورة. ونفس الكلام لـ [[url(...)]] جوه ملف CSS.

والملفات الصغيرة (أقل من 4096 بايت افتراضيًا) بتتحط **جوه** الـ JavaScript نفسه كـ [[data:image/...]] بدل طلب لوحدها. أيقونة ١٣٠ بايت عندنا اختفت من [[dist/assets]] واشتغلت.

### فولدر [[public]]

أي ملف فيه بيتنسخ لـ [[dist]] زي ما هو، بنفس اسمه، من غير hash. استخدمه لـ ٣ حالات: ملف محدش بيذكره في الكود ([[robots.txt]])، أو لازم اسمه يفضل ثابت، أو مش عايز تعمله import. غير كده وثائق Vite بتفضّل الـ import.

الفخ هنا. عندك [[public/favicon.svg]] وكتبت في JSX:

~~~tsx
<img src="/favicon.svg" alt="" />
~~~

~~~text بعد base، تاب Network
404  /favicon.svg
~~~

Vite بيعدّل [[index.html]] والـ imports، بس **مبيلمسش نص مكتوب جوه JSX**. زوّد الـ base بإيدك:

~~~tsx
<img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" />
~~~

[[import.meta.env.BASE_URL]] قيمة Vite بيبدّلها بـ [[/dork/]] وقت الـ build. لازم تتكتب كده بالحرف عشان يلاقيها. وجرّبناها: 200.

| بتكتب | بعد النشر تحت [[/dork/]] |
|---|---|
| [[src={hero}]] من import | شغالة |
| [[src={import.meta.env.BASE_URL + 'x.svg'}]] والملف في [[public]] | شغالة |
| [[src="/x.svg"]] | 404 |
| [[src="./src/assets/hero.png"]] | 404: فولدر [[src]] مش بيتنشر |

(آخر سطر [[npm run preview]] بيخدعك فيه: الطلب بيرجع 200 بس اللي راجع هو [[index.html]]، والصورة مكسورة. على سيرفر ملفات عادي طلع 404.)

### لواحق وطرق تانية

| الكتابة | بترجّع |
|---|---|
| [[import x from './a.svg?no-inline']] | مسار ملف، حتى لو صغير |
| [[import x from './a.svg?inline']] | [[data:...]]، حتى لو كبير |
| [[import x from './note.txt?raw']] | محتوى الملف كنص |
| [[import x from './worklet.js?url']] | مسار ملف من نوع Vite مش بيعتبره صورة |
| [[new URL('./assets/hero.png', import.meta.url).href]] | المسار من غير import، وبتتكتب بـ JavaScript قياسي. النص لازم يبقى مكتوب قدام Vite، مش متغير جاي من بره |

---

## ٥. النشر على GitHub Pages

١. **[[base]]** في [[vite.config.ts]] باسم الريبو (قسم ٣).

٢. **الريبو:** ارفع المشروع على GitHub (كورس Git). [[.gitignore]] بتاع القالب بيمنع [[node_modules]] و [[dist]]، وده صح. على الخطة المجانية Pages للريبوهات الـ public بس، والموقع نفسه بيبقى عام.

٣. **الإعداد:** في الريبو **Settings ← Pages**، وتحت **Build and deployment** من قايمة **Source** اختار **GitHub Actions**.

٤. **الـ workflow:** اعمل الملف ده. من وثائق Vite زي ما هو (قلّلنا التعليقات):

~~~yaml .github/workflows/deploy.yml
name: Deploy static content to Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: $__{{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - name: Set up Node
        uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: lts/*
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Setup Pages
        uses: actions/configure-pages@45bfe0192ca1faeb007ade9deae92b16b8254a0d # v6.0.0
      - name: Upload artifact
        uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf # v5.0.1
        with:
          path: './dist'
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
~~~

| الحتة | معناها |
|---|---|
| [[on: push]] على [[main]] | كل push على main بينشر. و [[workflow_dispatch]] بيزوّد زرار تشغيل بإيدك |
| [[permissions]] | يقرا الكود، ويكتب على Pages، ومفيش غير كده |
| [[concurrency]] | لو عملت push ورا push، القديم يتلغي |
| [[npm ci]] | يسطّب اللي في [[package-lock.json]] بالظبط، فلازم الملف ده يكون مرفوع |
| [[npm run build]] | نفس أمرك، بـ [[tsc]] جواه. غلطة نوع = مفيش نشر |
| [[path: './dist']] | اللي هيتنشر |

(الأرقام الطويلة بعد [[@]] بتثبّت نسخة كل action بالظبط. شرح Actions كله في كورس «GitHub Actions».)

٥. **[[git push]]**، وافتح تاب **Actions** تابع التشغيل. لما يخلص، اللينك بيظهر في نفس التشغيل وفي Settings ← Pages.

### اتنشر وفيه مشكلة؟

| الأعراض | السبب |
|---|---|
| بيضا، وفي Network [[404]] على [[/assets/...]] | [[base]] ناقصة، أو مش نفس اسم الريبو |
| بيضا، وفي Network [[404]] على [[/src/main.tsx]] | بتنشر الكود نفسه مش [[dist]]: غيّر الـ Source لـ GitHub Actions |
| الـ workflow وقع عند [[npm run build]] وهو شغال عندك | حرف كبير وصغير في اسم ملف (درس «ملفات الـ components»)، أو شغّلت [[npm run dev]] بس |
| الصورة بس اللي مكسورة | [[src="/..."]] مكتوبة في JSX |

---

## ٦. رسالة الـ error في الإنتاج: رقم بدل كلام

نفس الغلطة (عرضنا object في JSX) في التطوير وبعد الـ build:

~~~text npm run dev
Uncaught Error: Objects are not valid as a React child (found: object with keys {name, area}). If you meant to render a collection of children, use an array instead.
~~~

~~~text بعد النشر
Uncaught Error: Minified React error #31; visit https://react.dev/errors/31?args[]=object%20with%20keys%20%7Bname%2C%20area%7D for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
~~~

React بتشيل الكلام من نسخة الإنتاج عشان الزائر ميحمّلش رسايل مش ليه. افتح اللينك: صفحة [[react.dev/errors/31]] بتكتب الرسالة كاملة، واللي بعد [[args]] في اللينك هو التفاصيل: [[object with keys {name, area}]]. ولو معاك الرقم بس افتح [[react.dev/errors/]] وبعدها الرقم.

وبعد ما تعرف الرسالة، شغّل نفس الحالة في [[npm run dev]]: هناك بس هتلاقي اسم الـ component والسطر. ومشاكل زي [[key]] ناقصة أو prop مش معروفة تحذيراتها **مش بتطلع في الإنتاج أصلًا**، فـ Console نضيف على الموقع مش معناه كود نضيف.

---

## ٧. استضافات تانية

كلهم نفس الفكرة: أمر الـ build هو [[npm run build]] والفولدر [[dist]]. و [[base]] بتفضل [[/]] لأن بيدّوك دومين فرعي لوحدك (إلا GitLab). الخطوات من وثائق Vite، مجربناهمش:

| الاستضافة | الطريقة |
|---|---|
| GitLab Pages | ملف [[.gitlab-ci.yml]] بيبني وينسخ [[dist]] لفولدر اسمه [[public]]. و [[base: '/REPO/']] زي GitHub |
| Netlify | اربط الريبو من الموقع، أو [[npm i -g netlify-cli]] وبعدها [[netlify init]] و [[netlify deploy --prod]]. كل PR بياخد نسخة تجريبية |
| Vercel | اربط الريبو وهو بيتعرّف على Vite لوحده، أو [[npm i -g vercel]] وبعدها [[vercel]] |
| Cloudflare | Pages: اربط الريبو واختار الـ preset. أو Workers بـ plugin رسمي و [[npx wrangler deploy]] |
| Google Firebase | [[firebase.json]] فيه [["public": "dist"]]، وبعدها [[firebase deploy]] |
| Surge | [[npm i -g surge]] وبعدها [[surge dist]]. أقصر طريق لصفحة تجربة |
| Azure Static Web Apps | إضافة في VS Code بتعملك الـ workflow |
| Render | New ← Static Site، والـ Publish Directory هو [[dist]] |
| Flightcontrol | ليه دليل Vite عنده، ولينكه في صفحة المرجع |
| xmit | استضافة ملفات static، وليها دليل Vite سريع |
| Zephyr Cloud | بيركب في خطوة الـ build نفسها، فكل build (أو تشغيل dev) بيتنشر لوحده |
| EdgeOne Pages | استضافة صفحات static، وليها دليل Vite |

> لما تطبيقك يبقى فيه صفحات ([[/doctors/5]])، الاستضافة لازم ترجّع [[index.html]] لأي مسار. ده موضوع درس «React Router»، ودلوقتي عندك صفحة واحدة.

---

## الخلاصة

| السؤال | الإجابة |
|---|---|
| إيه اللي بيتنشر؟ | [[dist]] بس |
| بيضا و 404 على [[/assets]]؟ | [[base: '/اسم-الريبو/']] |
| أختبر المسار الفرعي إزاي من غير نشر؟ | قبل [[base]]: ابني جوه [[gh-test/dork]] وشغّل [[vite preview --outDir gh-test]]. بعدها: [[npm run preview]] |
| صورة في الكود | [[import]] |
| ملف في [[public]] من JSX | [[import.meta.env.BASE_URL + '...']] |
| [[Minified React error #31]] | [[react.dev/errors/31]] |`,
          lines: [
            R`بيفحص الأنواع وبيعمل نسخة الإنتاج في [[dist]]. ده الفولدر الوحيد اللي بيتنشر.`,
            R`بيفتح [[dist]] على جهازك. بيبيّن مشاكل الـ build، بس من غير [[base]] مش بيبيّن مشكلة المسار الفرعي.`,
            R`نسخة تجربة جوه [[gh-test/dork]]، عشان الصفحة تعيش تحت [[/dork/]] زي GitHub Pages. [[--emptyOutDir]] بتمسح القديم اللي في الفولدر ده الأول. (زوّد [[gh-test]] في [[.gitignore]].)`,
            R`سيرفر من الفولدر اللي فوق، فالصفحة على [[localhost:4173/dork/]]. لو [[base]] ناقصة هتشوف الـ 404 هنا.`,
            R`جهّز كل التعديلات، ومنها [[.github/workflows/deploy.yml]] و [[package-lock.json]].`,
            R`بيسجّل التعديلات دي في commit على جهازك. لسه مفيش حاجة اتنشرت: النشر بيبدأ مع الـ push.`,
            R`ارفع. الـ push على [[main]] بيشغّل الـ workflow، وهو اللي بيبني وينشر.`
          ],
          practice: [
            { lvl: "سريع", t: R`**[[base]] هتبقى إيه؟** (١) ريبو [[salon-ward]] على GitHub Pages. (٢) ريبو اسمه [[ali-dev.github.io]]. (٣) نفس الأول بعد ما ربطته بدومين [[ward.example]]. (٤) نفس المشروع على Netlify. (من قسم ٣)`,
              done: R`٤ قيم بالشرطة في الأول والآخر، وعرفت ليه التالتة اتغيرت مع إن الكود متغيرش.`,
              sol: R`| | [[base]] | ليه |
|---|---|---|
| ١ | [['/salon-ward/']] | project site بيعيش تحت اسم الريبو |
| ٢ | [['/']] | ده user site، في أول الدومين |
| ٣ | [['/']] | الدومين بتاعك أوله الموقع. لو سبت [['/salon-ward/']] هترجع الـ 404 بالعكس |
| ٤ | [['/']] | Netlify بيديك دومين فرعي لوحدك |

**الغلطة الشائعة:** [['salon-ward']] من غير شرط. شغّلناها من غير الشرطة الأولى، و Vite حذّر: [["base" option should start with a slash]].` },
            { lvl: "تطبيق", t: R`**اثبت المشكلة قبل ما تحلها:** على مشروعك، من غير [[base]]، قلّد المسار الفرعي وصوّر تاب Network. وبعدين صلّح وصوّر تاني. (من قسم ٢ و ٣)`,
              done: R`صورتين: واحدة فيها 404 على ملفات [[assets]]، والتانية كلها 200 على نفس العنوان [[/dork/]].`,
              sol: R`~~~bash
npx vite build --outDir gh-test/dork --emptyOutDir
npx vite preview --outDir gh-test
~~~

~~~text قبل
200  /dork/
404  /assets/index-DGNrK5qb.css
404  /assets/index-6v5uHBVG.js
404  /favicon.svg
~~~

زوّد [[base: '/dork/',]] في [[vite.config.ts]]، وبعدين:

~~~bash
npm run build
npm run preview
~~~

~~~text بعد
200  /dork/
200  /dork/assets/index-DGNrK5qb.css
200  /dork/assets/index-xtVanThk.js
200  /dork/assets/hero-CLDdwZDr.png
200  /dork/favicon.svg
~~~

- **متستخدمش [[gh-test]] بعد ما تحط [[base]]:** preview بيقرا [[base]] من الإعدادات ويزوّدها هو كمان، فالصفحة هتبقى على [[/dork/dork/]]، وملفاتها 404 مع إن الإعداد صح (جرّبناها).
- امسح [[gh-test]] لما تخلص، أو زوّده في [[.gitignore]].` },
            { lvl: "تطبيق", t: R`**صلّح الصور:** بعد النشر تحت [[/dork/]]، أنهي سطر من الأربعة شغال وأنهي 404؟ وصلّح الغلط. [[logo.svg]] في [[public]]، و [[map.png]] في [[src/assets]]. (من قسم ٤)

~~~tsx
import map from './assets/map.png'

<img src={map} alt="خريطة" />
<img src="/logo.svg" alt="دورك" />
<img src="./src/assets/map.png" alt="خريطة" />
<img src={import.meta.env.BASE_URL + 'logo.svg'} alt="دورك" />
~~~`,
              done: R`حددت ٢ شغالين و ٢ مكسورين، وكل واحد مكسور كتبتله البديل.`,
              sol: R`| السطر | بعد النشر | التصليح |
|---|---|---|
| ١ | شغال: [[/dork/assets/map-….png]] | |
| ٢ | 404 على [[/logo.svg]] | [[src={import.meta.env.BASE_URL + 'logo.svg'}]]، أو انقله لـ [[src/assets]] واعمله import |
| ٣ | 404: [[src]] مش في [[dist]] | [[src={map}]] |
| ٤ | شغال: [[/dork/logo.svg]] | |

- السطر ٢ شغال في [[npm run dev]] من غير [[base]]، وده اللي بيخلي الغلطة تعدّي لحد يوم النشر.
- قاعدة تريّح: أي صورة الكود بيذكرها، [[import]]. ساعتها [[base]] والـ hash والملف الناقص كلهم على Vite.` },
            { lvl: "تطبيق", t: R`**فك الرسالة:** زائر بعتلك سطر من Console الموقع. اكتب الغلطة بالكلام، وفين هتدوّر في الكود. (من قسم ٦)

~~~text
Uncaught Error: Minified React error #31; visit https://react.dev/errors/31?args[]=object%20with%20keys%20%7Bname%2C%20area%7D
~~~`,
              done: R`كتبت الرسالة الكاملة ومعاها أسامي الخانات، وعارف بتدوّر على إيه في الـ JSX.`,
              sol: R`**الرسالة:** [[Objects are not valid as a React child (found: object with keys {name, area}). If you meant to render a collection of children, use an array instead.]]

- رقم 31 من الصفحة، والتفاصيل من اللينك نفسه: [[%20]] مسافة، و [[%7B]] و [[%7D]] هما [[{ }]]، و [[%2C]] فاصلة. وفي الـ Console: [[decodeURIComponent('object%20with%20keys%20%7Bname%2C%20area%7D')]].
- **هتدوّر على:** object فيه [[name]] و [[area]]، يعني غالبًا الفرع، ومكتوب [[{branch}]] بدل [[{branch.name}]].
- شغّل نفس الصفحة بـ [[npm run dev]] عشان تاخد اسم الـ component والسطر.` },
            { lvl: "تحدي", t: R`**اكتب السكربت اللي يمنعها:** [[check-base.mjs]] بيقرا [[dist/index.html]]، ويتأكد إن كل [[src]] و [[href]] لملف عندك بيبدأ بـ [[/dork/]]، ويخرج بكود 1 لو لأ. جرّبه على build من غير [[base]] وعلى build بيها. (من قسم ٣)`,
              done: R`كود 1 وأسامي المسارات الغلط في الأولى، وكود 0 في التانية.`,
              sol: R`~~~js check-base.mjs
// node check-base.mjs <folder> <base>
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const [folder = 'dist', base = '/dork/'] = process.argv.slice(2)
const html = readFileSync(join(folder, 'index.html'), 'utf8')
const urls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(u => !/^(https?:|data:|#)/.test(u))
const bad = urls.filter(u => !u.startsWith(base))

if (urls.length === 0) { console.log('مفيش ولا مسار: ده مش ناتج build'); process.exit(1) }
for (const u of bad) console.log('غلط:', u)
console.log(bad.length ? bad.length + ' مسار برّه ' + base : urls.length + ' مسارات، كلهم تحت ' + base)
process.exit(bad.length ? 1 : 0)
~~~

~~~text الناتج
node check-base.mjs dist      (من غير base)
غلط: /favicon.svg
غلط: /assets/index-6v5uHBVG.js
غلط: /assets/index-DGNrK5qb.css
3 مسار برّه /dork/            كود الخروج 1

node check-base.mjs dist      (بعد base)
3 مسارات، كلهم تحت /dork/     كود الخروج 0
~~~

- سطر [[urls.length === 0]] مهم: من غيره لو الـ HTML فاضي السكربت هيقول «كله تمام». الفحص اللي ميقدرش يقع مش فحص.
- حطه بعد الـ build في الـ workflow: [[node check-base.mjs]]. وهو بيمسك [[index.html]] بس، مش [[src="/..."]] المكتوبة جوه JSX.
- على Git Bash في ويندوز متكتبش [[/dork/]] في الأمر (هيتحوّل لمسار على الديسك): سيب القيمة الافتراضية.` }
          ],
          sol: R`**من غير [[base]]:** الصفحة بيضا على [[/dork/]]، و [[/dork/]] نفسها 200، و**٣ طلبات 404**: الـ JavaScript والـ CSS والـ favicon. كلهم رايحين لأول الدومين. (لو في [[index.html]] عندك ملفات زيادة العدد هيزيد.)

**بعد [[base: '/dork/']]:** نفس العنوان، وكل الطلبات بقت تحت [[/dork/]] وبترجع 200، والصفحة ظهرت.`,
          ref: [{ t: "Vite: Deploying a Static Site", url: "https://vite.dev/guide/static-deploy" }, { t: "Vite: Static Asset Handling", url: "https://vite.dev/guide/assets" }, { t: "Vite: Public Base Path", url: "https://vite.dev/guide/build#public-base-path" }, { t: "React: Minified errors", url: "https://react.dev/errors" }, { t: "GitHub: Configuring a publishing source for Pages", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" }]
        }
      ]
    }
  ]
});
