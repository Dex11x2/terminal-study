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
cd react-lab
npm install
npm run dev`,
  labText: "الدرس الأول مش محتاج تسطيب: كل صندوق فيه بيشتغل قدامك. والدرس التاني بيعمل react-lab خطوة خطوة، وده الفولدر اللي هتجرّب فيه كل دروس الكورس.",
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
        { lvl: "صغير", dir: "branch-card", t: R`كارت فرع بأيقونات SVG`, what: R`كارت واحد لـ «عيادة النخيل» (اسم مخترع): الاسم والتخصص، والمكان والمواعيد وجنب كل واحد أيقونة SVG، وشريط بيبيّن اتحجز قد إيه، وسطر «فاضل كام ميعاد»، وزرار. البيانات كلها في object واحد فوق، والعدد الفاضل وعرض الشريط محسوبين منه. من دروس «JSX» و «className و style».`, done: R`غيّرت [[booked]] من 14 لـ 18 فالشريط كبر والسطر بقى «فاضل 2» من غير ما تلمس الـ JSX، والـ Console مفيهوش أحمر، وعلى عرض 360 مفيش scroll أفقي.`, sol: R`**شكله وكوده.** غيّر أرقام [[branch]] من «عدّل وجرّب»:

~~~react 420 App.tsx
import './App.css'

function PinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  )
}

const branch = {
  name: 'عيادة النخيل',
  kind: 'أسنان',
  area: 'المعادي، شارع 9',
  hours: 'من 9 الصبح لـ 9 بالليل',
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
      <p className="line">
        <PinIcon /> {branch.area}
      </p>
      <p className="line">
        <ClockIcon /> {branch.hours}
      </p>
      <div className="track">
        <div className="fill" style={{ width: (branch.booked / branch.slots) * 100 + '%' }} />
      </div>
      <p className="note">
        فاضل {free} مواعيد النهارده من {branch.slots}
      </p>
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

**هتشوف إيه:** كارت بركنين مدوّرين، والشريط واخد 70٪ (14 من 20)، و «فاضل 6 مواعيد النهارده من 20».

**ليه كده:**

- [[PinIcon]] و [[ClockIcon]] كل واحدة component لوحدها: شكل الـ SVG مش بيزحم الكارت، وهتتستخدم تاني. ولونهم من الـ CSS بسبب [[currentColor]].
- [[free]] محسوبة قبل الـ [[return]]. لو كتبت 6 بإيدك، أول ما الحجوزات تتغير الشاشة هتكذب.
- العرض [[style]] لأنه من الداتا، واللون والاستدارة [[className]] لأنهم ثابتين.

**الغلطات اللي هتقابلك:** تنسخ الـ SVG بـ [[stroke-width]] زي ما هو فيطلع تحذير. وتكتب [[style={{ width: 70 }}]] فتاخد 70px مش نسبة: النسبة لازم نص [['70%']].

**اتقاس إزاي:** في Chrome 159 على عرض 900 و 390: مفيش scroll أفقي، وتباين كل الكلام فوق 4.5، و [[tsc]] و ESLint من غير مشاكل.` },
        { lvl: "صغير", dir: "service-cards", t: R`كروت خدمات بـ props`, what: R`زي المشروع اللي فات، وزوّد عليه الـ props: component واحد [[ServiceCard]] معروض ٤ مرات. بياخد [[name]] و [[minutes]] و [[price]] (ممكن ميتبعتش أو يبقى [[null]])، و [[popular]] اللي بتزوّد شارة «الأكتر طلبًا»، والوصف بييجي في [[children]]. واكتب نوع الـ props باسم. السعر الناقص يتكتب «بيتحدد بعد الكشف» والصفر «مجاني». من دروس «props» و «children».`, done: R`٤ كروت من تعريف واحد، وكل حالة سعر طالعة بكلامها، ولو نسيت [[minutes]] المحرر بيعلّم عليها.`, sol: R`~~~react 520 App.tsx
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
      <p className="meta">
        <span>{minutes} دقيقة</span>
        <strong>{priceText(price)}</strong>
      </p>
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <h2>خدمات عيادة النخيل</h2>
      <div className="grid">
        <ServiceCard name="كشف" minutes={20} price={300}>
          فحص كامل وخطة علاج مكتوبة.
        </ServiceCard>
        <ServiceCard name="تنضيف" minutes={40} price={450} popular>
          جير وتلميع، وبتخرج تاكل عادي.
        </ServiceCard>
        <ServiceCard name="تقويم" minutes={60} price={null}>
          بيتحسب بعد الأشعة. الخطة على سنة أو أكتر.
        </ServiceCard>
        <ServiceCard name="متابعة" minutes={10} price={0}>
          خلال أسبوعين من أي كشف.
        </ServiceCard>
      </div>
    </main>
  )
}
//// App.css
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; }
.page h2 { margin: 0 0 16px; font-size: 24px; }
.page h3, .page p { margin: 0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 14px; }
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
        { lvl: "متوسط", dir: "branch-page", t: R`صفحة فرع كاملة، كل component في ملفه`, what: R`صفحة «صالون ورد»: رأس فيه الاسم وشارة مفتوح أو قافل، و ٣ أقسام (الخدمات، والمواعيد، والعنوان) كلهم بنفس الإطار [[Section]]. [[ServiceCard]] خده من المشروع اللي فات: انسخ الدالة ونوعها لملف جديد [[components/ServiceCard.tsx]]، وزوّد [[export default]]، وانقل [[priceText]] لـ [[format.ts]] بـ [[export]] واستوردها منه. وجدول مواعيد كل صف فيه من [[HoursRow]] بـ Fragment. كل component في ملف جوه [[components]]. الكروت مكتوبة واحد واحد (الرسم من array في الوحدة الجاية). من دروس «children» و «ملفات الـ components».`, done: R`[[App.tsx]] مفيهوش غير استيرادات وترتيب الصفحة، والجدول عموديه مظبوطين والـ Console فاضي، و [[npm run build]] بيعدّي، وتقدر ترسم شجرة الـ render على ورقة.`, sol: R`~~~react 780 App.tsx
import BranchHeader from './components/BranchHeader'
import HoursRow from './components/HoursRow'
import Section from './components/Section'
import ServiceCard from './components/ServiceCard'
import './App.css'

export default function App() {
  return (
    <div className="page">
      <BranchHeader name="صالون ورد" kind="صالون" area="المعادي، شارع 9" isOpen={true} />
      <main>
        <Section title="الخدمات" note="الأسعار للفرع ده بس">
          <div className="grid">
            <ServiceCard name="قص وتصفيف" minutes={45} price={250} popular>
              غسيل وقص وسشوار.
            </ServiceCard>
            <ServiceCard name="صبغة" minutes={120} price={null}>
              السعر حسب الطول واللون.
            </ServiceCard>
            <ServiceCard name="منيكير" minutes={30} price={120}>
              تنضيف وطلا أظافر.
            </ServiceCard>
          </div>
        </Section>
        <Section title="المواعيد">
          <table>
            <tbody>
              <tr>
                <HoursRow day="السبت لـ الأربع" from={10} to={22} />
              </tr>
              <tr>
                <HoursRow day="الخميس" from={12} to={23} />
              </tr>
              <tr>
                <HoursRow day="الجمعة" />
              </tr>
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
      <p>
        {kind} · {area}
      </p>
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
      <p className="meta">
        <span>{minutes} دقيقة</span>
        <strong>{priceText(price)}</strong>
      </p>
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
  const h = hour % 24 // 24 زي 0: نص الليل
  let part = 'بالليل'
  if (h >= 1 && h < 12) part = 'الصبح'
  if (h >= 12 && h < 15) part = 'الضهر'
  if (h >= 15 && h < 18) part = 'العصر'
  return (h % 12 || 12) + ' ' + part
}
//// App.css
body { margin: 0; }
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
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 14px; }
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

**ترتيب البناء اللي مشينا بيه:** ١) كل حاجة في [[App.tsx]] لحد ما الشكل يظبط. ٢) [[Section]] الأول لأنه بيتكرر. ٣) [[ServiceCard]] و [[priceText]] من المشروع اللي فات. الكلام اللي بيرجع للسعر الناقص بقى «بيتحدد في الفرع»، لأن ده صالون مش عيادة. ٤) [[HoursRow]].

**ليه كده:**

- [[OpenBadge]] جوه ملف [[BranchHeader]] ومن غير [[export]]: محدش غيره محتاجه.
- [[HoursRow]] بيرجّع Fragment فيه [[<th>]] و [[<td>]]، لأن [[<tr>]] مبيقبلش [[<div>]] جواه.
- [[<th scope="row">]]: اسم اليوم عنوان الصف، فقارئ الشاشة بيقرا «الخميس، 12 الضهر لـ 11 بالليل».
- الجمعة من غير [[from]] ولا [[to]]، والفحص [[=== undefined]] مش [[!from]]، عشان لو فرع بيفتح نص الليل ([[0]]) ميتقالش عليه أجازة.
- [[hourText]] هي اللي في درس «ملفات الـ components»، ونتايجها هنا: [[0]] و [[24]] «12 بالليل»، [[9]] «9 الصبح»، [[13]] «1 الضهر»، [[17]] «5 العصر»، [[22]] «10 بالليل».

**الغلطات:** [[./format]] من جوه [[components]] مش هتلاقيه، المسار [[../format]]. وأول نسخة من [[hourText]] كانت [[hour - 12 + ' بالليل']] لأي حاجة بعد الضهر، فمركز بيقفل 5 العصر كان بيطلع «5 بالليل». مبانتش لأن مواعيد الصالون كلها بالليل: جرّب الدالة على ساعات مش في بياناتك.

**اتقاس إزاي:** صفر scroll أفقي على 390، وعنوان [[h1]] واحد و ٣ [[h2]]، و [[tsc]] و ESLint نضاف.` },
        { lvl: "متوسط", dir: "queue-widget", t: R`تذكرة الدور جوه صفحة موجودة`, what: R`«صالون ورد» عنده صفحة HTML قديمة ومش عايز يغيّرها. زوّد فيها حتتين بس بـ React: حالة الفرع، وتذكرة بترسم رقمك وقدّامك كام. كل حتة [[createRoot]] لوحدها على عنصر موجود، والتذكرة بتتحدّث كل ثانيتين (بنقلّد السيرفر) بنداء [[root.render]] لحد «دورك دلوقتي» وتقف. قبل ما React ترسم يبان «بنحمّل رقمك…». لو العنصر مش موجود، رسالة عربي بتقول أنهي id ناقص. مش هتستخدم [[App.tsx]] هنا: البداية [[main.tsx]]. من درس «createRoot».`, done: R`العنوان والفقرات اللي في [[index.html]] متلمستش، والعد بيقف عند «دورك دلوقتي»، ولو مسحت [[id="my-ticket"]] الـ Console بيقول الاسم الناقص.`, sol: R`الصندوق فيه المشروع كله، والصفحة القديمة هي [[index.html]]:

~~~react 420 main.tsx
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
//// index.html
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
    <p>شارع 9، المعادي. <span id="branch-status"></span></p>
    <h2>دورك النهارده</h2>
    <div id="my-ticket">بنحمّل رقمك…</div>
    <p>لو اتأخرت أكتر من 10 دقايق الدور بيروح للي بعدك.</p>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
~~~

**ليه كده:**

- كل عنصر ليه root، فباقي الصفحة ملك صاحبها. لو مسكت [[<body>]] كله، أول رسمة كانت هتمسح الصفحة.
- [[ticketRoot]] في متغير لأننا بننادي [[render]] عليه تاني. و [[BranchStatus]] من غير متغير لأنه بيترسم مرة.
- [[mustFind]] بدل [[!]]: الـ [[!]] بتسكّت TypeScript بس، ودي بترمي [[الصفحة مفيهاش عنصر id بتاعه my-ticket]]. في صفحة مش بتاعتك العنصر ممكن يتشال في أي يوم.
- [[clearInterval]] عند الصفر: من غيرها هتلاقي «قدّامك -1».
- [[role="status"]]: قارئ الشاشة بيقول التغيير من غير ما ينقل المستخدم من مكانه.

**الغلطات:** تنادي [[createRoot]] جوه [[draw]]: تحذير كل ثانيتين إن العنصر معموله root قبل كده. وتخلّي الـ component نفسه ينقّص [[ahead]] وهو بيترسم: ESLint هيمسكها.

**اتقاس إزاي:** سبناها أكتر من ٨ ثواني، والنص بقى «دورك دلوقتي، اتفضل» والعنوان وفقرة التأخير زي ما هما، وعلى 390 مفيش scroll أفقي.` },
        { lvl: "كبير", dir: "dork", t: R`«دورك»: الصفحة التعريفية، منشورة على لينك`, what: R`أول نسخة من تطبيق الكورس، وفولدر [[dork]] بيتعمل هنا لأول مرة وهيفضل معاك لآخر الكورس. صفحة فيها: رأس بلوجو SVG وروابط للأقسام، ومقدمة فيها تذكرة بمثال، و ٣ خطوات «بيشتغل إزاي»، و ٤ خدمات، و ٣ فروع واحد منهم مليان، و footer. انسخ [[ServiceCard]] و [[Section]] و [[format.ts]] من فولدر [[branch-page]]، وكارت الفرع من [[branch-card]] وخلّيه بـ props. قبل ما تبدأ سطّب Prettier واعمل [[.prettierrc]] و script اسمه [[check]]، زي درس «VS Code و ESLint و DevTools». وفي الآخر [[base]] و workflow وانشرها على GitHub Pages. ده بيجمع الوحدة كلها.`, done: R`[[npm run check]] بيعدّي (lint و Prettier و build)، والصفحة على [[localhost:4173/dork/]] كل طلباتها 200، وعلى 360 مفيش scroll أفقي، وبالكيبورد توصل لكل لينك وتشوف انت فين. وبعد النشر: لينك فتحته من موبايلك وبعته لحد.`, ext: R`غيّر الاسم والألوان والفروع لحاجة تعرفها. زوّد قسم أسئلة شائعة بـ [[<details>]]، وصورة بـ [[import]]، وتأكد إن الاتنين شغالين تحت المسار الفرعي.`, sol: R`**شجرة الملفات** (اللي مش مذكور جاي من القالب زي ما هو):

~~~text dork
.github/workflows/deploy.yml   النشر مع كل push
index.html                     lang و dir والعنوان والوصف
vite.config.ts                 base
.prettierrc                    أسلوب الكود
package.json                   زاد عليه format و check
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
            <a className="cta" href="#branches">
              اختار الفرع
            </a>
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
            <ServiceCard name="كشف أسنان" minutes={20} price={300}>
              فحص كامل وخطة علاج مكتوبة.
            </ServiceCard>
            <ServiceCard name="قص وتصفيف" minutes={45} price={250} popular>
              غسيل وقص وسشوار.
            </ServiceCard>
            <ServiceCard name="جلسة علاج طبيعي" minutes={50} price={400}>
              تمارين مع أخصائي.
            </ServiceCard>
            <ServiceCard name="صبغة" minutes={120} price={null}>
              السعر حسب الطول واللون.
            </ServiceCard>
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
      <p className="brand">
        <Logo /> دورك
      </p>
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
      <p>
        {place}، {service}
      </p>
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
      <p className="meta">
        <span>{minutes} دقيقة</span>
        <strong>{priceText(price)}</strong>
      </p>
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
  const h = hour % 24 // 24 زي 0: نص الليل
  let part = 'بالليل'
  if (h >= 1 && h < 12) part = 'الصبح'
  if (h >= 12 && h < 15) part = 'الضهر'
  if (h >= 15 && h < 18) part = 'العصر'
  return (h % 12 || 12) + ' ' + part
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

~~~json .prettierrc
{ "semi": false, "singleQuote": true, "printWidth": 120 }
~~~

~~~json package.json (سطور الـ scripts، والباقي زي ما هو)
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "format": "prettier --write \"src/**/*.{ts,tsx}\"",
  "check": "npm run lint && prettier --check \"src/**/*.{ts,tsx}\" && npm run build",
  "preview": "vite preview"
}
~~~

**ملف النشر** [[.github/workflows/deploy.yml]]: انسخه من درس «أول نشر»، قسم ٥، من غير ولا تعديل. الـ base هي اللي بتعرف اسم الريبو، مش هو.

وامسح [[public/icons.svg]] و [[src/assets]] بتوع القالب، محدش بيستخدمهم.

**ترتيب البناء:**

1. المشروع، وتنضيف القالب، و [[index.html]]، و [[npm install -D prettier]] وملفه. شغّل وتأكد إن الصفحة بيضا **من غير** أحمر في الـ Console.
2. [[Section]] و [[ServiceCard]] و [[format.ts]] منقولين من [[branch-page]] زي ما هم.
3. [[BranchCard]]: كارت [[branch-card]]، والـ object بقى props. [[slotsText]] عشان الكلام يتغير مع العدد.
4. [[Header]] و [[Logo]] و [[Ticket]]، وبعدهم الـ CSS.
5. [[npm run check]]، وبعده [[base]] و build و preview وفحص الـ Network. وبعدها بس الـ push.

**ليه كده:**

- **الكروت مكتوبة واحد واحد** مع إنها بتتكرر. مقصود: الوحدة الجاية هترسمها من array، وهتشوف بتوفّر إيه.
- [[BranchCard]] بياخد [[booked]] و [[slots]] مش [[free]] جاهزة: الشريط والكلام بيتحسبوا من نفس الرقمين، فمستحيل يختلفوا.
- [[slotsText]] فيها ٥ حالات، لأن «فاضل 1 مواعيد» و «فاضل 2 مواعيد» مش عربي.
- [[Logo]] component بـ SVG جوه الكود: مفيش ملف صورة يقع تحت المسار الفرعي. والـ favicon في [[public]] و Vite بيظبط مساره في [[index.html]].
- [[<a href="#branches">]] لينك جوه الصفحة، فبيشتغل من غير JavaScript ومن غير router.

**غلطتين حصلوا واحنا بنجهّز المشاريع دي:** أول build من Git Bash بـ [[--base=/dork/]] طلع مساراته [[/Program Files/Git/dork/]]، فنقلناها لـ [[vite.config.ts]]. وفي إطار عرضه 296 بكسل كلام المقدمة كان بيخرج برّه الخلفية الغامقة، لأن [[minmax(260px, 1fr)]] مبتنزلش عن 260. فبقت [[minmax(min(260px, 100%), 1fr)]].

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
    <MenuPage name="مطعم الزيتونة" tagline="أكل بيتي من 20 سنة">
      <MenuSection title="الفطار">
        <MenuItem name="فول بالزيت الحار" price={25}>
          ومعاه عيش بلدي وطرشي.
        </MenuItem>
        <MenuItem name="بيض بالبسطرمة" price={60}>
          بيضتين.
        </MenuItem>
      </MenuSection>
      <MenuSection title="الغدا">
        <MenuItem name="كشري" price={45} spicy>
          الشطة على جنب.
        </MenuItem>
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
      <h3>
        {name}
        {spicy ? <span className="spicy">حار</span> : null}
      </h3>
      <strong>{price === undefined ? 'اسأل الجرسون' : price + ' جنيه'}</strong>
      <p>{children}</p>
    </li>
  )
}
//// App.css
body { margin: 0; }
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
- **إمتى ده زيادة عن اللزوم؟** لو الصفحة مش هتتغير وفيها ٤ أصناف، الـ HTML الأصلي أخف من React بحوالي ٦٨ كيلوبايت بعد gzip. التحويل تمرين، وبيبقى مكسب لما المنيو يكبر أو يتغير من لوحة.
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
          desc: R`[[React]] مكتبة JavaScript لبناء واجهات المستخدم: انت بتوصف الشاشة شكلها إيه، ولما البيانات تتغير React هي اللي بتعدّل الصفحة. وبتبني الشاشة من **components**: دوال صغيرة، كل واحدة بترجّع حتة من الشاشة، وتستخدمها كأنها tag. هنا هتكتب أول component، وتكسره كام مرة عشان تعرف قواعده.`,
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
          try: R`مش محتاج تسطّب حاجة دلوقتي. في قسم ٢ صندوق فيه المثال ده شغال: دوس «عدّل وجرّب»، وغيّر الاسم في [[userName]]. وبعدين امسح الأقواس من [[{userName}]] (خليها [[userName]] بس). قبل كل تعديل قول هيحصل إيه.`,
          flag: "script",
          deep: {
            why: R`لما الشاشة تبقى components صغيرة، تقدر تعدّل كارت العيادة من غير ما تخاف تبوّظ القايمة اللي فوق، وتستخدم نفس الزرار في ١٠ صفحات. ودي نفس الطريقة اللي Next.js و React Native شغالين بيها.`,
            how: R`React بتنادي الـ component، وتاخد الوصف اللي رجّعه، وتعمل منه عناصر حقيقية في الصفحة. ولما البيانات تتغير بتناديه تاني، وتقارن الوصف الجديد بالقديم، وتعدّل الفرق بس. الوصف object عادي في الذاكرة، فعمله ومقارنته أرخص من إنها تمسح الصفحة وترسمها من الأول.`,
            when: R`أي واجهة فيها تفاعل وحالات كتير: لوحة تحكم، أو حجز مواعيد، أو تطبيق فيه فورم وفلاتر. لصفحة ثابتة فيها كلام وصور بس، HTML و CSS كفاية.`,
            mistakes: R`الأربعة اللي هتقابلهم في الأول: اسم بحرف صغير (قسم ٥)، و [[return]] لوحدها في سطر (قسم ٣)، ومتغير من غير [[{ }]] فيتطبع اسمه، و component متعرّف جوه component (قسم ٦).`
          },
          teach: R`## المشكلة: اسم واحد مكتوب في ٣ أماكن

كارت دكتور في تطبيق حجز. اسم الدكتور ظاهر في العنوان وفي الزرار وفي سطر بينهم. موظف الاستقبال غيّر الدكتور، فلازم التلاتة يتغيروا. بـ JavaScript العادي انت اللي بتوصل لكل مكان وتعدّله:

~~~live 210 بـ JavaScript عادي: دوس «غيّر الدكتور»
<style>
  .card { font-family: system-ui, sans-serif; border: 1px solid #0b7a6f; border-radius: 12px; padding: 14px; max-width: 320px; }
  .card h2 { margin: 0 0 6px; font-size: 20px; }
  .card button { font: inherit; background: #e7f2f0; border: 1px solid #0b7a6f; border-radius: 8px; padding: 6px 12px; }
</style>
<div class="card">
  <h2 id="title">د. سلمى</h2>
  <p id="line">أقرب ميعاد مع د. سلمى بكرة 5 مساءً</p>
  <button id="book">احجز مع د. سلمى</button>
  <p><button id="change">غيّر الدكتور</button></p>
</div>
<script>
  function show(name) {
    document.querySelector('#title').textContent = name;
    document.querySelector('#line').textContent = 'أقرب ميعاد مع ' + name + ' بكرة 5 مساءً';
    document.querySelector('#book').textContent = 'احجز مع ' + name;
  }
  document.querySelector('#change').onclick = () => show('د. كريم');
</script>
~~~

٣ أماكن، يعني **٣ سطور تعديل** في [[show]]. افتح «عدّل وجرّب» وامسح السطر الأخير منهم، ودوس الزرار: العنوان بقى د. كريم والزرار لسه «احجز مع د. سلمى». مفيش error، والشاشة فيها اسمين.

نفس الكارت بـ React، وبنفس الـ CSS. ركّز في [[DoctorCard]] بس: الاسم متغير، ومحطوط في مكانه في التلات أماكن. ([[class]] هنا بتتكتب [[className]]، والسبب في درس «JSX».)

~~~react 230 بـ React: دوس «غيّر الدكتور» main.jsx
import { createRoot } from 'react-dom/client';
import './card.css';

let name = 'د. سلمى';

function DoctorCard() {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>أقرب ميعاد مع {name} بكرة 5 مساءً</p>
      <button>احجز مع {name}</button>
      <p><button onClick={change}>غيّر الدكتور</button></p>
    </div>
  );
}

// السطور دي بتقول لـ React ترسم فين وإمتى. متشغلش بالك بيها دلوقتي
const root = createRoot(document.getElementById('root'));
function draw() { root.render(<DoctorCard />); }
function change() { name = 'د. كريم'; draw(); }

draw();
//// card.css
.card { font-family: system-ui, sans-serif; border: 1px solid #0b7a6f; border-radius: 12px; padding: 14px; max-width: 320px; }
.card h2 { margin: 0 0 6px; font-size: 20px; }
.card button { font: inherit; background: #e7f2f0; border: 1px solid #0b7a6f; border-radius: 8px; padding: 6px 12px; }
~~~

| | JavaScript عادي | React |
|---|---|---|
| سطور تعديل الـ DOM اللي كتبتها بإيدك | ٣ | ٠ |
| لو زوّدت مكان رابع فيه الاسم | تزوّد سطر في [[show]]، ولو نسيته الشاشة تكذب | تكتب [[{name}]] في مكانه وخلاص |

في الأول بتكتب **خطوات** («هات العنصر ده وغيّر نصه»). وفي React بتكتب **وصف** («العنوان فيه الاسم»)، ولما طلبنا منها ترسم تاني هي اللي قارنت وعدّلت الأماكن اللي اتغيرت.

---

## ١. الـ component: حتة من الشاشة ليها اسم

HTML بيديك عناصر جاهزة: [[<h1>]] و [[<button>]] و [[<article>]]. React بتخليك تعمل عناصرك انت، وكل واحد جواه الـ HTML بتاعه وشكله وسلوكه. وبعدين تركّبهم في صفحة زي ما بتركّب عناصر HTML:

~~~jsx شكل صفحة كاملة (وصف، مش كود هنشغّله)
<PageLayout>
  <Header>
    <SearchBar />
  </Header>
  <DoctorList />
  <Footer />
</PageLayout>
~~~

كل component بتكتبه مرة، وتستخدمه في أي صفحة وأي عدد مرات.

---

## ٢. تعرّف component

ده مثال الدرس شغال. عدّل فيه وانت بتقرا:

~~~react 170 App.jsx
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

[[WelcomeBanner]] دالة JavaScript عادية، وفيها حاجتين بس تبع React: **اسمها بيبدأ بحرف كبير**، و**بترجّع JSX**.

اللي بعد [[return]] مش string (مفيش علامات تنصيص). ده **JSX**: كلام شكله HTML جوه ملف JavaScript. و [[{userName}]] معناها «هنا قيمة JavaScript»، فبيتحط مكانها «عبد الرحمن». وأي JavaScript تاني (حساب، أو شرط) مكانه قبل الـ [[return]].

---

## ٣. تستخدمه

[[<WelcomeBanner />]] معناها «نادي الـ component ده وحط اللي بيرجّعه هنا». و [[/>]] قفلة الـ tag، لأن مفيش محتوى جواه. كل واحدة نسخة لوحدها: React بتنادي الدالة مرتين.

- [[App]] هنا اسمه **الأب** (parent)، وكل [[WelcomeBanner]] **ابن** (child).
- [[<main>]] بيلم الاتنين، لأن الـ [[return]] بترجّع حاجة واحدة.
- الـ JSX كذا سطر، فاتحط بين قوسين. من غيرهم، لو [[return]] لوحدها في السطر، JavaScript بيحط [[;]] بعدها، والدالة ترجّع [[undefined]] ومحدش يقولك.

### المتصفح شايف إيه؟

~~~text الـ HTML اللي React حطته (Chrome 159)
<main><h1>أهلًا يا عبد الرحمن!</h1><h1>أهلًا يا عبد الرحمن!</h1></main>
~~~

الـ component نفسه مش موجود، واللي رجّعه بس هو اللي وصل. المتصفح عمره ما سمع عن [[WelcomeBanner]].

---

## ٤. JSX بيتحوّل لإيه؟

المتصفح مبيفهمش JSX. فيه أداة بتحوّله لـ JavaScript عادي قبل ما يوصله (اسمها أداة build، وهتسطّبها الدرس الجاي). ده المثال بعد التحويل، ورجّعنا الحروف العربي عربي عشان تتقري:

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

- [[<h1>]] بقت [[_jsxs("h1", ...)]]: **نص** فيه اسم العنصر.
- [[<WelcomeBanner />]] بقت [[_jsx(WelcomeBanner, {})]]: **الدالة نفسها**، من غير علامات تنصيص.

ده سبب الحرف الكبير: الصغير بيتحوّل لاسم عنصر HTML، والكبير لمتغير بيتدوّر عليه في الكود. والدالتين [[jsx]] و [[jsxs]] بيرجّعوا objects بتوصف الشاشة، و React بتعمل منها عناصر.

---

## ٥. اكتب الاسم بحرف صغير وشوف

**توقّع الأول:** نفس الـ component مرتين، مرة باسمه الصح ومرة بحرف صغير. كام عنوان هيظهر؟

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

واحد بس، والـ Console تحته بيقول ليه:

~~~text الـ Console
<welcomeBanner /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.
The tag <welcomeBanner> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.
~~~

React اعتبرته عنصر HTML، والمتصفح عمل [[<welcomebanner></welcomebanner>]] فاضي مبيظهرش حاجة. و [[PascalCase]] يعني كل كلمة في الاسم أولها حرف كبير.

---

## ٦. كذا component في ملف واحد، بس مش جوه بعض

[[WelcomeBanner]] و [[App]] فوق في نفس الملف، وده عادي. اللي **ممنوع** إنك تكتب تعريف component **جوه** component تاني.

الصندوق ده بيرسم [[App]] من جديد كل ٣ ثواني. اكتب كلمتين في كل خانة واستنى:

~~~react 230 اكتب في الخانتين واستنى main.jsx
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

const root = createRoot(document.getElementById('root'));
function draw() { root.render(<App />); }
draw();
setInterval(() => { seconds += 3; draw(); }, 3000);   // كل 3 ثواني ارسم App تاني
~~~

الخانة الأولى كلامها فاضل. التانية بتفضى كل ٣ ثواني، ولو كنت بتكتب فيها المؤشر بيخرج منها.

**ليه؟** كل مرة [[App]] بتتنادى، سطر [[function NoteInside()]] بيعمل **دالة جديدة**. و React بتعرف الـ component من الدالة نفسها، فبتقول «ده غير اللي كان هنا»، وترمي القديم بالـ [[<input>]] اللي فيه وتعمل واحد فاضي. [[NoteOutside]] دالة واحدة اتعملت مرة، فـ React عارفة إنه هو هو.

ومن غير خانة الغلطة مبتبانش، فمتستناش تشوفها: عرّف كل component على أول السطر في الملف.

---

## ٧. components من أول الصفحة لآخرها

- **الـ root component:** أي تطبيق React بيبدأ من component واحد، غالبًا [[App]]، وكل الباقي جواه.
- **مش للحاجات المتكررة بس.** الزرار component، والقايمة الجانبية component، والصفحة كلها component، حتى لو بتتستخدم مرة واحدة.
- **الـ frameworks بتزوّد خطوة.** في المشروع اللي هتعمله، الـ HTML بيوصل فاضي و React بتملاه بعد ما الـ JavaScript يتحمّل. framework زي Next.js بيعمل الـ HTML من الـ components قبل كده، فالكلام بيبان بدري.
- **ومش لازم الموقع كله.** مواقع كتير بتستخدم React في حتت من صفحة HTML موجودة، وساعتها فيه كذا root component بدل واحد. هتعملها بإيدك في درس «createRoot».

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| component | دالة اسمها بحرف كبير بترجّع JSX |
| [[{userName}]] | حط قيمة JavaScript هنا |
| [[<WelcomeBanner />]] | استخدم الـ component. بحرف صغير يبقى عنصر HTML |
| تعريف component | برّه أي component تاني |`,
          lines: [
            R`تعريف الـ component: دالة عادية، واسمها بحرف كبير.`,
            R`متغير عادي جوه الدالة، قبل الـ [[return]].`,
            R`الـ JSX اللي هيظهر، و [[{userName}]] بيتحط مكانها الاسم.`,
            R`قفلة [[WelcomeBanner]].`,
            R`الـ component الأساسي. [[export default]] بتطلّعه من الملف عشان ملف تاني يستخدمه.`,
            R`القوس عشان الـ JSX الجاي على كذا سطر.`,
            R`عنصر HTML عادي، بيلم اللي جواه.`,
            R`أول استخدام للـ component، ومقفول في نفسه بـ [[/>]].`,
            R`نسخة تانية مستقلة من نفس الـ component.`,
            R`قفلة [[<main>]]، وكل اللي جواه نسختين من الـ component.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الصفحة دي فيها كام [[<li>]]، وكام مرة دالة [[Slot]] بتتنادى؟ اكتب الرقمين، وبعدين شغّلها. (من قسم ٣)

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
- **الغلطة الشائعة:** تعدّ [[<Slot />]] المكتوبة في الكود (٣) بدل اللي بتترسم (٥).` },
            { lvl: "سريع", t: R`**ابني:** اكتب component اسمه [[EmptyDay]] بيرجّع [[<p>]] فيها «مفيش مواعيد النهارده»، واستخدمه جوه [[App]] **تلات مرات**: تحت الحد والاتنين والتلات. (من قسم ٢ و ٣)`,
              done: R`الشروط كلها ✓، والجملة مكتوبة في الكود مرة واحدة بس.`,
              work: { react: true, h: 220, file: "App.jsx",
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
                  { say: R`تحت كل يوم الجملة كاملة: «مفيش مواعيد النهارده»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const h = $$('h3'), p = $$('p').filter(x => ar(x.textContent).includes('مفيش مواعيد النهارده')), before = (a, b) => !!(a.compareDocumentPosition(b) & 4); return h.length === 3 && p.length === 3 && h.every((x, i) => before(x, p[i]) && (!h[i + 1] || before(p[i], h[i + 1])))` },
                  { say: R`الجملة جاية من [[EmptyDay]]، مش مكتوبة في [[App]]`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const seen = x => ar(x.text).includes('مفيش') || Object.values(x.props).some(v => typeof v === 'string' && ar(v).includes('مفيش')); return renders('EmptyDay') > 0 && !made('App').some(seen)` },
                  { say: R`[[EmptyDay]] متعرّف برّه [[App]]`, run: R`return !!component('EmptyDay') && made('App').some(x => x.type === component('EmptyDay'))` }
                ],
                bad: [
                  { why: "EmptyDay فاضي والجملة منسوخة ٣ مرات في App", code: R`function EmptyDay() { return null; }
export default function App() {
  return (
    <main>
      <h3>الحد</h3><p>مفيش مواعيد النهارده</p><EmptyDay />
      <h3>الاتنين</h3><p>مفيش مواعيد النهارده</p><EmptyDay />
      <h3>التلات</h3><p>مفيش مواعيد النهارده</p><EmptyDay />
    </main>
  );
}` },
                  { why: "EmptyDay متعرّف جوه App", code: R`export default function App() {
  function EmptyDay() { return <p>مفيش مواعيد النهارده</p>; }
  return (
    <main>
      <h3>الحد</h3><EmptyDay />
      <h3>الاتنين</h3><EmptyDay />
      <h3>التلات</h3><EmptyDay />
    </main>
  );
}` },
                  { why: "اسمه بحرف صغير", code: R`function emptyDay() { return <p>مفيش مواعيد النهارده</p>; }
export default function App() {
  return (
    <main>
      <h3>الحد</h3><emptyDay />
      <h3>الاتنين</h3><emptyDay />
      <h3>التلات</h3><emptyDay />
    </main>
  );
}` },
                  { why: "نص الجملة بس", code: R`function EmptyDay() { return <p>مفيش مواعيد</p>; }
export default function App() {
  return <main><h3>الحد</h3><EmptyDay /><h3>الاتنين</h3><EmptyDay /><h3>التلات</h3><EmptyDay /></main>;
}` },
                  { why: "الجملة اتكررت ٣ مرات في App كـ prop", code: R`function EmptyDay({ text }) { return <p>{text}</p>; }
export default function App() { return <main><h3>الحد</h3><EmptyDay text="مفيش مواعيد النهارده" /><h3>الاتنين</h3><EmptyDay text="مفيش مواعيد النهارده" /><h3>التلات</h3><EmptyDay text="مفيش مواعيد النهارده" /></main>; }` }
                ],
                also: [R`const EmptyDay = () => <p>مفيش مواعيد النهارده.</p>;

const App = () => <main><h3>الحد</h3><EmptyDay></EmptyDay><h3>الاتنين</h3><EmptyDay /><h3>التلات</h3><EmptyDay /></main>;

export default App;`] },
              sol: R`~~~react 220 App.jsx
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

- الجملة مكتوبة مرة واحدة. عايز تغيّرها لـ «اليوم فاضي»؟ سطر واحد والتلات أيام يتغيروا.
- **الغلطة الشائعة:** تنسخ [[<p>]] تلات مرات. الشكل واحد، بس أي تعديل بقى في ٣ أماكن، زي [[show]] في أول الدرس.` },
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
                  { say: R`زرار «احجز دورك» ظاهر`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return $$('button').some(b => ar(b.textContent) === 'احجز دورك')` },
                  { say: R`والزرار جاي من component اسمه [[BookButton]] متعرّف برّه [[App]]، مش مكتوب في [[App]]`, run: R`return renders('BookButton') === 1 && !!component('BookButton') && !made('App').some(x => x.name === 'button')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h2') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الحرف اتصلّح و return لسه لوحدها", code: R`function BookButton() {
  return
    <button>احجز دورك</button>;
}
export default function App() {
  return <main><h2>عيادة النخيل</h2><BookButton /></main>;
}` },
                  { why: "الزرار اتنقل لـ App و BookButton بقى فاضي", code: R`function BookButton() { return null; }
export default function App() {
  return <main><h2>عيادة النخيل</h2><button>احجز دورك</button><BookButton /></main>;
}` },
                  { why: "BookButton متعرّف جوه App", code: R`export default function App() {
  function BookButton() {
    return <button>احجز دورك</button>;
  }
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <BookButton />
    </main>
  );
}` }
                ],
                also: [R`const BookButton = () => {
  return (
    <button type="button">احجز دورك</button>
  );
};

export default function App() {
  return <main><h2>عيادة النخيل</h2><BookButton></BookButton></main>;
}`] },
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

- **الأولى: الحرف الصغير.** بقى عنصر HTML فاضي، والـ Console قالها: [[start its name with an uppercase letter]]. لازم تتغيّر في التعريف وفي الاستخدام.
- **التانية: [[return]] لوحدها في سطر.** دي كانت مستخبية ورا الأولى: لو صلّحت الحرف بس، الزرار برضه مش هيظهر، ومن غير أي رسالة. خلّي الـ JSX يبدأ في نفس سطر [[return]]، أو [[return (]] وبعدها السطور.` },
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
                  { say: R`العدّاد لسه بيزيد`, run: R`const a = text('#wait'); await wait(1300); return text('#wait') !== a` },
                  { say: R`الخانة لسه جوه component اسمه [[NotesBox]]، مش مكتوبة في [[App]]`, run: R`return renders('NotesBox') === 1 && $$('input').length === 1 && !made('App').some(x => x.name === 'input')` }
                ],
                bad: [
                  { why: "اتنادت كدالة بدل ما تبقى component", code: R`import { createRoot } from 'react-dom/client';
let waiting = 0;
function App() {
  function NotesBox() { return <p>ملاحظات للدكتور: <input /></p>; }
  return <main><p id="wait">مستني من {waiting} ثانية</p>{NotesBox()}</main>;
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);` },
                  { why: "العدّاد وقف بدل ما السبب يتصلّح", code: R`import { createRoot } from 'react-dom/client';
let waiting = 0;
function App() {
  function NotesBox() { return <p>ملاحظات للدكتور: <input /></p>; }
  return <main><p id="wait">مستني من {waiting} ثانية</p><NotesBox /></main>;
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);` },
                  { why: "NotesBox فاضي والخانة منسوخة في App", code: R`import { createRoot } from 'react-dom/client';
let waiting = 0;
function NotesBox() { return null; }
function App() {
  return <main><p id="wait">مستني من {waiting} ثانية</p><p>ملاحظات للدكتور: <input /></p><NotesBox /></main>;
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);` }
                ],
                also: [R`import { createRoot } from 'react-dom/client';

const NotesBox = () => <p>ملاحظات للدكتور: <input /></p>;
let waiting = 0;
const App = () => <main><p id="wait">مستني من {waiting} ثانية</p><NotesBox /></main>;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);`] },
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

- التعريف اتنقل برّه [[App]]. بقى دالة واحدة طول عمر الصفحة، فـ React بتلاقي نفس الـ component في نفس المكان وتسيب الـ [[<input>]] في حاله.
- **حل بيخبّي المشكلة:** تشيل [[NotesBox]] وتكتب الـ [[<p>]] جوه [[App]] على طول. الكلام هيفضل، بس خسرت الـ component، ولو احتجته في مكانين هترجع لنفس الغلطة.` },
            { lvl: "تطبيق", t: R`**refactor:** الصفحة شغالة بس كلها في دالة واحدة. قسّمها من غير ما الشكل يتغيّر: [[PageHeader]] فيه العنوان، و [[ClinicCard]] فيه الكارت (مستخدم مرتين)، و [[PageFooter]] فيه آخر سطر. (من قسم ٦ و ٧)`,
              done: R`[[App]] بقى ٤ سطور بتتقري زي فهرس، والصفحة زي ما هي بالظبط.`,
              work: { react: true, h: 260, file: "App.jsx",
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
                  { say: R`الصفحة نفس العناصر ونفس الكلام`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return [...$('main').children].map(e => e.tagName).join() === 'HEADER,SECTION,SECTION,FOOTER' && ar(text('main')).replace(/ /g, '') === ar('دورك احجز وانت في البيت عيادة النخيل أقرب ميعاد: بكرة عيادة النخيل أقرب ميعاد: بكرة مفتوح من السبت للخميس').replace(/ /g, '')` },
                  { say: R`[[App]] مبقاش فيها [[<header>]] ولا [[<section>]] ولا [[<footer>]]`, run: R`return !made('App').some(x => ['header', 'section', 'footer'].includes(x.name))` },
                  { say: R`والتعريفات برّه [[App]]`, run: R`const mine = made('App').filter(x => typeof x.type === 'function'); return mine.length > 0 && mine.every(x => component(x.name) === x.type)` }
                ],
                bad: [
                  { why: "components فاضية والـ HTML القديم لسه في App", code: R`function PageHeader() { return null; }
function ClinicCard() { return null; }
function PageFooter() { return null; }
export default function App() {
  return (
    <main><PageHeader /><ClinicCard /><ClinicCard /><PageFooter />
      <header><h2>دورك</h2><p>احجز وانت في البيت</p></header>
      <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>
      <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>
      <footer>مفتوح من السبت للخميس</footer>
    </main>
  );
}` },
                  { why: "التعريفات جوه App", code: R`export default function App() {
  let PageHeader=()=><header><h2>دورك</h2><p>احجز وانت في البيت</p></header>;
  let ClinicCard=()=><section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>;
  let PageFooter=()=><footer>مفتوح من السبت للخميس</footer>;
  return <main><PageHeader /><ClinicCard /><ClinicCard /><PageFooter /></main>;
}` }
                ],
                also: [R`const App = () => <main><PageHeader /><ClinicCard /><ClinicCard /><PageFooter /></main>;
const PageHeader = () => <header><h2>دورك</h2><p>احجز وانت في البيت</p></header>;
const ClinicCard = () => <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>;
const PageFooter = () => <footer>مفتوح من السبت للخميس</footer>;
export default App;`] },
              sol: R`~~~react 260 App.jsx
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
- الـ HTML اللي طلع هو هو، لأن الـ components مبتسيبش أثر في الصفحة.
- الكارتين لسه نفس الكلام. عشان كل واحد ياخد عيادة مختلفة محتاج تبعتله بيانات: ده درس «props».` },
            { lvl: "تحدي", t: R`**اشرحها:** زميلك بيقول «React بتعمل نفس اللي [[textContent]] بتعمله، يبقى ليه أتعلمها؟». رد عليه في ٣ أو ٤ جمل بمثال من شغلكم: رقم «عدد المستنيين» ظاهر في عنوان الصفحة وفي الجنب وفي زرار. (من قسم «المشكلة»)`,
              done: R`ردّك فيه الفرق بين «خطوات» و «وصف»، ومثال على الغلطة الصامتة، ومقلتش إن React أسرع.`,
              sol: R`إجابة نموذجية:

> الاتنين في الآخر بيعدّلوا نفس الـ DOM. الفرق مين بيفتكر. مع [[textContent]] كل مرة حد يدخل أو يخرج من الطابور لازم أكتب ٣ سطور تعديل، ولو بعد شهر زوّدنا الرقم في مكان رابع ونسينا سطره، الصفحة هتعرض رقمين مختلفين ومفيش error يقولنا. مع React بكتب الشاشة مرة واحدة كوصف: هنا الرقم، وهنا الرقم. لما الرقم يتغير React بتقارن وتعدّل الأماكن دي هي.

- **ليه من غير «أسرع»؟** React بتعمل شغل زيادة (تنادي الـ components وتقارن) قبل ما تعدّل. سطر [[textContent]] واحد مكتوب صح أسرع منها. الفايدة إن الكود مبيتلخبطش لما الشاشة تكبر.
- **وإمتى زميلك عنده حق؟** صفحة فيها رقم واحد بيتغيّر في مكان واحد: سطر JavaScript كفاية.` }
          ],
          sol: R`لما تغيّر الاسم: السطرين بيتغيروا مع بعض، لأن الاسم مكتوب مرة واحدة.

لما تمسح الأقواس: السطرين بيبقوا «أهلًا يا userName!»، الكلمة نفسها مش قيمتها.`,
          ref: [{ t: "React: Your First Component", url: "https://react.dev/learn/your-first-component" }, { t: "React: Preserving and Resetting State (components nested in components)", url: "https://react.dev/learn/preserving-and-resetting-state#different-components-at-the-same-position-reset-state" }, { t: "React: Components and Hooks must be pure", url: "https://react.dev/reference/rules/components-and-hooks-must-be-pure" }]
        },
        {
          cmd: "npm create vite",
          title: "ابدأ مشروع جديد وافهم ملفاته",
          learn: R`تعمل مشروع React من الترمنال وتجاوب على أسئلته، وتعرف كل ملف لازمته إيه (لأنك هتبني مشروع تاني بإيدك من ملفين)، وليه [[dist]] بيطلع صفحة بيضا لما تفتحه بدبل كليك.`,
          out: R`مشروع [[react-lab]] شغال على [[localhost:5173]] بيتحدّث وانت بتكتب، ونسخة إنتاج في [[dist]] مفتوحة بـ [[npm run preview]].`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`هتحط الـ component اللي عملته هناك جوه المشروع` }, { to: "js/import و export", why: R`الصفحة هنا بتتحمّل module ورا module` }],
          desc: R`الـ component اللي كتبته مبيشتغلش في المتصفح لوحده: محتاج أداة تحوّله وتقدّمه. **Vite** أداة بتعمل ده، ومعاها قالب مشروع React جاهز بأمر واحد. هنا هتعمل [[react-lab]]، الفولدر اللي هتجرّب فيه كل دروس الكورس، وتعرف كل ملف فيه.`,
          example: R`npm create vite@latest react-lab -- --template react-ts --eslint
cd react-lab
npm install
npm run dev
npm run build
npm run preview`,
          try: R`في [[react-lab]] بعد ما نضّفته: شغّل [[npm run dev]]، وفي الـ Console اكتب [[window.mark = 1]]. غيّر الاسم في [[src/App.tsx]] واحفظ، واكتب [[window.mark]]. وبعدين غيّر [[<title>]] في [[index.html]] واحفظ، واكتبها تاني. قبل كل مرة توقّع: العلامة لسه موجودة، ولا الصفحة اتحمّلت من الأول؟`,
          deep: {
            why: R`المتصفح مبيقراش JSX ولا TypeScript. محتاج أداة تحوّل الكود وانت بتكتب، وتجمّعه في ملفات صغيرة للإنتاج. Vite بيعمل الاتنين بأقل إعدادات. (كان فيه أداة قبله اسمها Create React App، واتوقفت رسميًا في ٢٠٢٥، فلو لقيت شرح بيبدأ بيها عدّيه.)`,
            how: R`في التطوير كل ملف بيتبعت للمتصفح لوحده وقت ما يطلبه. ولما تحفظ، Vite بيبعت الملف اللي اتغيّر بس (اسمها HMR)، و Fast Refresh بيبدّل كود الـ component ويحافظ على اللي المستخدم عمله. وفي الـ build كله بيتجمّع ويتصغّر في [[dist]].

**متغيرات البيئة:** المتغيرات اللي بتكتبها في ملف [[.env]]، Vite بيعرض منها اللي اسمها بيبدأ بـ [[VITE_]] بس، في [[import.meta.env]]. ومعاهم ثوابت جاهزة من عنده: [[BASE_URL]] و [[MODE]] و [[DEV]] و [[PROD]] و [[SSR]].`,
            when: R`تطبيق كله في المتصفح (لوحة أدمن، أو أداة ورا login)، وأي وقت بتتعلم فيه. موقع محتاج يطلع في Google أو يتفتح بسرعة من أول زيارة: اقرا آخر درس في الوحدة، «framework ولا من الصفر؟».`,
            mistakes: R`تحط سر في متغير بـ [[VITE_]]: قيمته بتتكتب في ملفات JavaScript نفسها، وأي زائر يقراها. وتشغّل [[npm run dev]] من الفولدر الغلط أو قبل [[npm install]] (التمرين الأخير). وتستخدم [[npm run preview]] كسيرفر إنتاج: وثائق Vite بتقول إنه للتجربة على جهازك بس.`
          },
          teach: R`## المشكلة: المتصفح مش فاهم الـ component

حطينا [[WelcomeBanner]] في ملف [[App.jsx]]، ووصّلناه بصفحة HTML بـ [[<script src="App.jsx">]]. الصفحة بيضا، والـ Console قال:

~~~text الـ Console (Chrome 159)
Uncaught SyntaxError: Unexpected token '<'
~~~

[[<h1>]] مش JavaScript. محتاج أداة تحوّل الـ JSX قبل ما يوصل للمتصفح، وسيرفر يقدّم الناتج. Vite بيعمل الاتنين.

---

## ١. اعمل المشروع

### الأول: TypeScript في سطرين

القالب اللي هنستخدمه اسمه [[react-ts]]. [[ts]] يعني **TypeScript**: JavaScript زائد **أنواع**. النوع كلام زي [[name: string]]، معناه «دي لازم تبقى نص»، والمحرر بيستخدمه يعلّم على الغلط وانت بتكتب، وبيتشال كله قبل المتصفح. ملف فيه JSX وأنواع امتداده [[.tsx]]. وهتكتب أول نوع بإيدك في درس «props».

### الأمر

افتح الترمنال، واعمل فولدر للكورس كله واشتغل من جواه:

~~~bash
mkdir react-course
cd react-course
npm create vite@latest react-lab -- --template react-ts --eslint
~~~

| الحتة | معناها |
|---|---|
| [[npm create vite@latest]] | نزّل أداة [[create-vite]]، آخر إصدار، وشغّلها |
| [[react-lab]] | اسم الفولدر اللي هيتعمل |
| [[--]] | «اللي بعدي مش لـ npm، عدّيه للأداة نفسها» |
| [[--template react-ts]] | قالب React + TypeScript |
| [[--eslint]] | هات معاه ESLint، أداة بتلاقي الأغلاط في الكود. شغلنا عليها الدرس الجاي |

### الأسئلة، وتجاوب إيه

~~~text اللي هيظهر في الترمنال (create-vite 9.4.2)
◆  Add Vite DevTools?
│  ● No
│  ○ Yes
~~~

دوس Enter: الاختيار واقف على No، وده اللي عايزينه.

~~~text السؤال التاني
◆  Install with npm and start now?
│  ● Yes / ○ No
~~~

ده واقف على **Yes**. دوس السهم اليمين فيبقى No، وبعدها Enter. لو دست Enter على طول هيسطّب ويشغّل السيرفر، والترمنال يفضل مشغول: دوس [[Ctrl+C]] وكمّل من [[cd react-lab]].

> **الفولدر موجود قبل كده؟** بيسألك تعمل إيه. سيبها على [[Cancel operation]] وغيّر الاسم. الاختيار التاني [[Remove existing files and continue]] **بيمسح كل اللي في الفولدر**.

---

## ٢. سطّب وشغّل

~~~bash
cd react-lab
npm install
npm run dev
~~~

[[npm install]] بينزّل المكتوب في [[package.json]] في فولدر [[node_modules]].

~~~text npm run dev
  VITE v8.4.6  ready in 423 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
~~~

افتح اللينك (الرقم بيتغيّر لو 5173 مشغول). دي صفحة القالب، والترمنال مشغول بيها لحد [[Ctrl+C]].

**جرّبها وهي لسه زي ما جت:** دوس زرار العدّاد ٣ مرات، وبعدين غيّر [[Get started]] في [[src/App.tsx]] واحفظ. الكلمة اتغيرت من غير reload، والعدّاد **فضل ٣**. ده اسمه **Fast Refresh**: بيبدّل كود الـ component ويحافظ على اللي المستخدم عمله.

> **على ويندوز وطلع [[npm.ps1 cannot be loaded]]؟** PowerShell قافلة السكربتات على جهازك. الحل في درس «ExecutionPolicy» في كورس PowerShell.

---

## ٣. الملفات اللي اتعملت

~~~text react-lab
index.html            الصفحة الوحيدة، فيها <div id="root"></div>
src/main.tsx          نقطة البداية: بيرسم App جوه root
src/App.tsx           أول component
src/App.css           شكل App
src/index.css         شكل الصفحة كلها
src/assets/           صور الكود بيعملها import
public/               ملفات بتتنسخ زي ما هي (favicon.svg)
package.json          اسم المشروع والأوامر والمكتبات
vite.config.ts        إعدادات Vite
tsconfig.json         إعدادات TypeScript (ومعاه ملفين)
eslint.config.js      إعدادات ESLint
.gitignore            node_modules و dist مش بيترفعوا على Git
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

- [[createRoot(...)]] بتقول لـ React «الـ div ده بتاعك»، و [[.render(<App />)]] «ارسم App جواه».
- الـ [[!]] كلام لـ TypeScript بس: «أنا متأكد إن العنصر موجود».
- [[<StrictMode>]] فحص وقت التطوير بس. أول أثر هتشوفه: كل [[console.log]] جوه component بيتطبع **مرتين**. مش باج.

### خريطة الفولدرات في الكورس كله

~~~text react-course
react-lab/       تجارب الدروس. بتكسر فيه وترجّع، ومش بيتنشر
branch-card/     وكل مشروع صغير أو متوسط في فولدر لوحده
dork/            تطبيق الكورس. بيتعمل مرة واحدة، في المشروع الكبير آخر الوحدة، وبيكبر معاك
~~~

---

## ٤. [[npm run build]] و [[npm run preview]]

اقفل السيرفر بـ [[Ctrl+C]]، وانت لسه جوه [[react-lab]]:

~~~bash
npm run build
~~~

الأمر ده في [[package.json]] معناه [[tsc -b && vite build]]: [[tsc]] بيفحص الأنواع ويقف عند أي غلطة، وبعده Vite بيبني:

~~~text الناتج (على صفحة القالب)
✓ 20 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-BJp7vQGc.js   221.01 kB │ gzip: 69.02 kB
✓ built in 263ms
~~~

- الـ JavaScript كله في ملف واحد، ومعظمه React. [[gzip]] هو الحجم اللي الزائر بينزّله فعلًا.
- [[BJp7vQGc]] اسمه **hash**: بصمة من محتوى الملف. المحتوى اتغيّر؟ الاسم يتغيّر، فالمتصفح مياخدش نسخة قديمة من الكاش.

### الصفحة البيضا اللي كل الناس بتقع فيها

[[dist/index.html]] قدامك، فبتدوس عليه دبل كليك. **توقّع:** هيفتح؟ لأ، صفحة بيضا:

~~~text الـ Console (Chrome 159)
Access to script at 'file:///D:/assets/index-BJp7vQGc.js' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: chrome, ..., http, https, ...
~~~

المتصفح بيمنع أي module يتحمّل من [[file://]]. ده **CORS**: قواعد «مين يقدر يجيب ملف من مين». (المسار اللي بيبدأ بـ [[/]] مش السبب: غيّرناه لـ [[./assets/...]] والصفحة فضلت بيضا.) الحل سيرفر:

~~~bash
npm run preview
~~~

بيقدّم [[dist]] زي ما هي على [[http://localhost:4173]]، ونفس الملفات بتشتغل.

---

## ٥. نضّف القالب

شيل اللي مش محتاجه، وإلا هيلخبط شكل صفحتك (كلام متوسّط، وخلفية غامقة لو جهازك على dark). ٣ خطوات، **في أول كل مشروع في الكورس**:

1. [[src/App.tsx]]: امسح كل اللي فيه واكتب component بتاعك.
2. [[src/App.css]] و [[src/index.css]]: فضّيهم، وسيب الملفات نفسها لأن الكود بيستوردهم.
3. [[index.html]]: [[<html lang="ar" dir="rtl">]]، وغيّر [[<title>]].

---

## ٦. نفس المشروع بإيدك، عشان تعرف كل ملف جه ليه

أقل مشروع React بيشتغل فيه **ملفين**. اقفل السيرفر بـ [[Ctrl+C]]، واطلع من [[react-lab]]:

~~~bash
cd ..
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

واشتغلت. Vite بيبدأ من [[index.html]]، ويمشي ورا الـ [[<script>]] لباقي الملفات. والـ [[/]] في أول المسار معناها الفولدر اللي شغّلت منه [[vite]] (اسمه root المشروع). يبقى باقي ملفات القالب بتزوّد إيه؟

| الملف | من غيره إيه اللي يحصل؟ |
|---|---|
| [[vite.config.ts]] فيه [[react()]] | الصفحة بتشتغل، بس كل حفظ بيعمل reload كامل |
| [[tsconfig*.json]] | تكتب [[.jsx]] ومفيش فحص أنواع |
| [[eslint.config.js]] | محدش يقولك إنك كسرت قاعدة من قواعد React |

الأول قسناه: عدّاد وصل [[2]]، وغيّرنا كلمة وحفظنا. من غير الـ plugin رجع [[0]]، ومعاه فضل [[2]].

خلّصت التجربة: [[Ctrl+C]]، وارجع بـ [[cd ../react-lab]]، وامسح فولدر [[by-hand]].

---

## ٧. ليه Vite سريع، وليه لسه فيه build

الأدوات الأقدم كانت بتجمّع التطبيق كله **قبل** ما تشوف أي حاجة. Vite قسّم الشغل نصين:

- **المكتبات** (React وأخواتها) نادر ما تتغيّر: بتتجهّز مرة وتتخزّن في [[node_modules/.vite/deps]].
- **كودك** بيتغيّر كل دقيقة: كل ملف بيتحوّل ويتبعت وقت ما المتصفح يطلبه.

شفناها في تاب Network على صفحة القالب: [[npm run dev]] عملت **٢١ طلب**، منهم [[/src/main.tsx]] و [[/src/App.tsx]] لوحدهم. ونفس الصفحة من [[dist]] عملت **٨** بس. عشان كده فيه build: ملفات كتير على جهازك مش مشكلة، بس على موبايل بشبكة ضعيفة كل import جوه import رحلة زيادة للسيرفر.

---

## الخلاصة

| الأمر | إمتى | بيعمل إيه |
|---|---|---|
| [[npm create vite@latest]] | مرة | ينسخ قالب المشروع |
| [[npm install]] | مرة، وبعد أي تغيير في المكتبات | ينزّل [[node_modules]] |
| [[npm run dev]] | كل يوم | سيرفر تطوير، ومن غير فحص أنواع |
| [[npm run build]] | قبل النشر | فحص أنواع، وبعدها [[dist]] |
| [[npm run preview]] | بعد الـ build | يجرّب [[dist]] على جهازك |

---

## للرجوع: حاجات تنفعك من وثائق Vite

مش محتاجها دلوقتي. الدرس كله اتشغّل على ويندوز 11 بـ Node 24.22 و Vite 8.4.6 و React 19.3.1 و TypeScript 6.0.3، والجدول ده منقول من الوثائق (مشغّلناش منه غير [[--help]]). و Vite 8 محتاج Node من 20.19 أو من 22.12 لفوق.

### اللي جوه Vite، ورايح فين

من Vite 8 فيه أداة تجميع واحدة للتطوير والإنتاج اسمها **Rolldown**، ومحوّل اسمه **Oxc** (قبلها كانوا أداتين، وكان بيطلع فروق بينهم). وفوقه مبني Nuxt و SvelteKit و Astro و React Router و Vitest. واللي جاي حسب وثائقه: وضع بيجمّع في التطوير كمان للمشاريع الضخمة (full bundle mode) ولسه بيجرّبوه، و Environment API عشان الـ frameworks تشغّل نفس الكود في المتصفح والسيرفر، وده موجود ومرحلته release candidate.

### متفرقات

| الحاجة | التفاصيل |
|---|---|
| قوالب تانية | [[npm create vite@latest -- --help]] بيعرضهم. لـ React: [[react]] من غير أنواع، و [[react-compiler-ts]] ومعاه React Compiler. فريق React بينصح بيه، واحنا هنأجله لدرسه، لأن الدروس الجاية بتعدّ كل component بيترسم كام مرة والـ compiler بيغيّر العدد |
| من غير أسئلة | [[--no-interactive]]، للسكربتات. و [[--overwrite]] بيمسح اللي في الفولدر الأول، فخد بالك |
| المتصفحات المدعومة | في الإنتاج: اللي طلعت من حوالي نص ٢٠٢٣. وللأقدم plugin رسمي: [[@vitejs/plugin-legacy]] |
| تجرّب من غير تسطيب | [[vite.new/react-ts]]: نفس المشروع جوه المتصفح |
| قوالب المجتمع | لستة Awesome Vite على GitHub، وتنزّل منها بـ [[npx tiged user/project my-project]] |
| سطر الأوامر | [[npx vite --help]]. أهمهم: [[--port 3000]] و [[--open]]، و [[--host]] عشان تفتح الصفحة من موبايلك على نفس الشبكة ([[npm run dev -- --host]]). و [[npx vite some/folder]] بيغيّر الـ root |
| نسخة لسه منزلتش | [[npm install -D https://pkg.pr.new/vite@SHA]]، لتجربة إصلاح باج مش لشغلك |
| تسأل فين | [[chat.vite.dev]] و GitHub Discussions |`,
          lines: [
            R`بيعمل فولدر [[react-lab]] من قالب React + TypeScript + ESLint. بيتكتب مرة واحدة.`,
            R`ادخل الفولدر. كل اللي بعده بيتشغّل من هنا، من جنب [[package.json]].`,
            R`بينزّل المكتبات المكتوبة في [[package.json]].`,
            R`سيرفر التطوير على [[localhost:5173]]. بيفضل شغال لحد [[Ctrl+C]].`,
            R`بيفحص الأنواع، وبيعمل نسخة الإنتاج في [[dist]].`,
            R`بيفتح [[dist]] على [[localhost:4173]] عشان تتأكد منها.`
          ],
          practice: [
            { lvl: "سريع", t: R`**مراجعة:** وصّل كل ملف بشغلته من غير ما ترجع للشرح: [[index.html]] و [[src/main.tsx]] و [[src/App.tsx]] و [[public/favicon.svg]] و [[vite.config.ts]] و [[package.json]]. وقول أنهي اتنين بس لازمين عشان React ترسم حاجة. (من قسم ٣ و ٦)`,
              done: R`٦ شغلات صح، وقلت إن الأساس صفحة HTML فيها مكان، وملف بينادي [[createRoot]].`,
              sol: R`| الملف | شغلته |
|---|---|
| [[index.html]] | نقطة الدخول: فيها [[<div id="root">]] والـ [[<script>]] اللي بيحمّل [[main.tsx]] |
| [[src/main.tsx]] | بيمسك الـ div ويرسم [[App]] جواه |
| [[src/App.tsx]] | أول component، والباقي بيتفرّع منه |
| [[public/favicon.svg]] | بيتنسخ لـ [[dist]] زي ما هو وبنفس اسمه |
| [[vite.config.ts]] | إعدادات Vite: هنا plugin React اللي بيدّيك Fast Refresh |
| [[package.json]] | الأوامر ([[npm run dev]] وأخواته) والمكتبات |

الاتنين اللازمين: [[index.html]] وملف واحد فيه الـ component و [[createRoot]] (في «بإيدك» كان [[main.jsx]]).

**الغلطة الشائعة:** تفتكر إن [[App.tsx]] اسم مقدس. ده مجرد component، و [[main.tsx]] هو اللي بيستورده بالاسم ده.` },
            { lvl: "تطبيق", t: R`**ابني:** في [[react-lab]]، نضّف القالب بالتلات خطوات، وحط [[WelcomeBanner]] من الدرس اللي فات في [[src/App.tsx]]، وخلّي عنوان التاب «أهلًا بيك في دورك». وبعدين اعمل build و preview. (من قسم ٤ و ٥)`,
              done: R`الصفحة على [[localhost:4173]] فيها العنوان مرتين، من اليمين للشمال، على خلفية بيضا، والتاب مكتوب عليه «أهلًا بيك في دورك».`,
              sol: R`~~~tsx src/App.tsx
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
    <title>أهلًا بيك في دورك</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
~~~

و [[src/index.css]] و [[src/App.css]] فاضيين.

~~~bash
npm run build
npm run preview
~~~

- لو الـ build قال [['App' is declared but its value is never read]] يبقى نسيت [[export default]].
- لو الخلفية غامقة يبقى [[index.css]] لسه فيه ستايل القالب.` },
            { lvl: "تطبيق", t: R`**قارن وقيس:** قسم ٧ بيقول صفحة القالب عملت ٢١ طلب في التطوير و ٨ من [[dist]]. انت نضّفت المشروع. افتح تاب Network وعلّم على Disable cache، وعدّ الطلبات في [[npm run dev]] وبعدها في [[npm run preview]]. قبلها توقّع: مين اللي هيختفي؟ (من قسم ٧)`,
              done: R`عندك رقمين، والاتنين أقل من رقمي القالب، وعارف [[App.tsx]] موجود لوحده في الأول ومش موجود في التاني.`,
              sol: R`اللي طلع عندنا على [[react-lab]] بعد التنضيف (Chrome 159، كاش فاضي):

~~~text الناتج
npm run dev       13 طلب    منهم /src/main.tsx و /src/App.tsx و /src/index.css
npm run preview    3 طلبات  /  و /assets/index-B0BAS2hg.js و /favicon.svg
~~~

- اللي اختفى: الصور التلاتة و [[icons.svg]] وملف [[App.css]] اللي محدش بقى بيستورده. وفي [[dist]] مفيش ملف CSS أصلًا، لأن [[index.css]] فاضي.
- الباقي في التطوير: كودك ملف ملف، و React من [[/node_modules/.vite/deps/]]، وحاجات Vite نفسه ([[/@vite/client]] اللي بيسمع التعديلات).
- **رقمك ممكن يفرق بواحد أو اتنين** (إضافة في المتصفح مثلًا). المهم إن كود التطوير ملفات كتير، والإنتاج ملف واحد.` },
            { lvl: "تطبيق", t: R`**صلّح:** زميل بعتلك فولدر [[dist]] على فلاشة وقالك «الموقع مش شغال، صفحة بيضا». فتحته بدبل كليك وطلع أبيض فعلًا. اكتب أول ٣ حاجات تعملها بالترتيب، وجملة ترد بيها عليه. (من قسم ٤)`,
              done: R`أول خطوة عندك الـ Console مش التخمين، وعرفت تشغّله من غير ما تلمس ملف.`,
              sol: R`1. **افتح الـ Console** (F12) قبل أي حاجة. لو لقيت [[blocked by CORS policy]] و [[origin 'null']]، يبقى السبب إنه مفتوح من [[file://]]، والموقع غالبًا سليم.
2. **شغّله من سيرفر.** من جوه مشروعه [[npm run preview]]. ولو معاك [[dist]] بس من غير المشروع: [[npx --yes serve dist]] وافتح اللينك اللي بيطبعه.
3. **لو لسه أبيض من السيرفر**، ساعتها فيه مشكلة بجد: اقرا الرسالة الجديدة في الـ Console.

الرد: «الموقع مش بيتفتح بدبل كليك لأن المتصفح بيمنع ملفات الـ module من [[file://]]. شغّله بـ [[npm run preview]] أو ارفعه على استضافة وهيفتح».

**الغلطة الشائعة:** تروح تحط [[base: './']] في الإعدادات. المسارات بتتصلّح والصفحة بتفضل بيضا بنفس الرسالة.` },
            { lvl: "تطبيق", t: R`**شخّص من الرسالة بس:** ٣ زمايل كتبوا [[npm run dev]] وطلعلهم دول. لكل واحد: السبب، والأمر اللي يصلّحه. (من قسم ١ و ٢)

~~~text
(1) 'vite' is not recognized as an internal or external command

(2) npm error enoent Could not read package.json: Error: ENOENT: no such file
    or directory, open 'C:\Users\ali\react-course\package.json'

(3) npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running
    scripts is disabled on this system.
~~~`,
              done: R`٣ أسباب و ٣ أوامر، ولا واحد فيهم «امسح كل حاجة وابدأ من الأول».`,
              sol: R`| | السبب | الأمر |
|---|---|---|
| ١ | Vite جوه [[node_modules]]، والفولدر ده لسه متعملش | [[npm install]] وبعدها [[npm run dev]] |
| ٢ | هو واقف في [[react-course]] مش جوه المشروع. المسار في الرسالة بيقول npm دوّر فين | [[cd react-lab]] |
| ٣ | PowerShell قافلة السكربتات على الجهاز، و npm على ويندوز ملف [[.ps1]] | درس «ExecutionPolicy» في كورس PowerShell، أو افتح Git Bash واكتب نفس الأمر |

- في (٢) اقرا آخر حتة في الرسالة: المسار. أغلب رسايل الترمنال فيها **فين** قبل **إيه**.
- **الغلطة الشائعة** في (٢): تكتب [[npm install]] في الفولدر الغلط، فيتعمل [[node_modules]] و [[package.json]] في مكان مش مشروع أصلًا. امسحهم.` }
          ],
          sol: R`بعد [[App.tsx]]: الاسم اتغير، و [[window.mark]] لسه [[1]]. الصفحة متحمّلتش من الأول، Vite بعت الملف ده بس.

بعد [[index.html]]: العنوان اتغير، و [[window.mark]] بقت [[undefined]]. ده ملف الصفحة نفسها مش component، فالحل الوحيد reload كامل، وأي حاجة كنت كاتبها في الصفحة راحت.`,
          ref: [{ t: "Vite: Getting Started", url: "https://vite.dev/guide/" }, { t: "Vite: Why Vite", url: "https://vite.dev/guide/why" }, { t: "Vite: Troubleshooting (CORS error on file://)", url: "https://vite.dev/guide/troubleshooting#built-file-does-not-work-because-of-cors-error" }, { t: "Vite: Env Variables and Modes", url: "https://vite.dev/guide/env-and-mode" }, { t: "React Compiler: Introduction", url: "https://react.dev/learn/react-compiler/introduction" }, { t: "React blog: Sunsetting Create React App", url: "https://react.dev/blog/2025/02/14/sunsetting-create-react-app" }],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 300, run: R`cd "$(mktemp -d)" && npm create vite@latest react-lab -- --template react-ts --eslint --no-interactive >/dev/null && cd react-lab && npm install >/dev/null 2>&1 && npm run build && ls dist && grep -o 'type="module" crossorigin' dist/index.html`, expect: ['modules transformed', 'index.html', 'type="module" crossorigin'] }
          ]
        },
        {
          cmd: "VS Code و ESLint و DevTools",
          title: "جهّز شغلك: المحرر، و ESLint بقواعد React، و React DevTools",
          learn: R`تخلّي المحرر يمسك أغلاط React وانت بتكتب، وتقرا رسالة ESLint حتة حتة، وتظبط شكل الكود لوحده عند الحفظ، وتسطّب React DevTools وتعرف بتوريك إيه.`,
          out: R`[[npm run lint]] بيقع على component متعرّف جوه component، وبيقولك السطر واسم القاعدة، وبعد التصليح بيعدّي.`,
          pre: [{ to: "react/npm create vite", why: R`هتشتغل في [[react-lab]] اللي عملته هناك` }, { to: "react/مقدمة React والـ Components", why: R`الغلطة اللي ESLint هيمسكها هنا جرّبتها هناك بإيدك` }, { to: "js/ESLint و Prettier", why: R`الأداتين نفسهم من الأول: ملف الإعدادات، و [[--fix]]، وليه مبيتخانقوش` }],
          desc: R`تلات أدوات هتشتغل معاك كل يوم. **ESLint** بيقرا كودك ويمسك أغلاط React اللي الشاشة مبتقولش عليها. و **Prettier** بيظبط شكل الكود لوحده. و **React DevTools** إضافة للمتصفح بتوريك الـ components بدل الـ HTML. والمحرر أي واحد تحبه، الكورس بيستخدم VS Code.`,
          example: R`npm run lint
npx eslint src/App.tsx
npm install -D prettier
npx prettier --check "src/**/*.{ts,tsx}"
npx prettier --write "src/**/*.{ts,tsx}"`,
          try: R`في [[react-lab]]، حط في [[src/App.tsx]] الكود اللي في قسم «المشكلة»، وافتح الصفحة: شغالة عادي. قبل ما تشغّل [[npm run lint]] قول: هيطلع كام مشكلة، وعلى أنهي سطر؟ وبعدها صلّحها لحد ما يعدّي، وسيب الملف متصلّح.`,
          deep: {
            why: R`أغلاط React الصعبة مبتطلّعش رسالة: الكود بيشتغل ٩ أيام من ١٠، وفي العاشر المستخدم يقولك «الكلام اللي كتبته راح». ESLint بيقرا الكود نفسه ويلاقي الشكل الغلط قبل ما يوصل لحد. و DevTools للنص التاني: الكود شكله صح، بس الـ component واصله قيمة غير اللي في دماغك.`,
            how: R`ESLint بيحوّل الملف لشجرة (كل كلمة وقوس عقدة)، وكل قاعدة بتدوّر في الشجرة على شكل معيّن. و React DevTools بتتصل بنسخة React اللي في الصفحة وتقرا منها الشجرة والقيم اللي جواها، فبتشتغل على أي موقع مبني بـ React مش مشروعك بس.`,
            when: R`ESLint في كل مشروع من أول يوم، وفي الـ CI قبل الـ merge. Prettier لو فيه أكتر من واحد بيكتب، أو انت بعد شهرين. React DevTools أول ما تسأل «الـ component ده واصله إيه؟».`,
            mistakes: R`تسكّت القاعدة بـ [[// eslint-disable-next-line]] بدل ما تفهمها. وتفتكر إن [[npm run dev]] شغال يعني مفيش مشكلة: لا بيشغّل ESLint ولا بيفحص الأنواع. وتنسخ [[.eslintrc.json]] من شرح قديم في مشروع جديد: ESLint 10 مبيقراهاش.`
          },
          teach: R`## المشكلة: غلطة والصفحة شغالة

component متعرّف جوه component بيمسح كلام المستخدم، وشفتها بعينك في أول درس. بس بص على ده:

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

>  8 |       <BranchCard />
     |        ^^^^^^^^^^ This component is created during render

> 2 |   function BranchCard() {
    |   ^^^^^^^^^^^^^^^^^^^^^^^
> 3 |     return <h2>عيادة النخيل</h2>
> 4 |   }
    | ^^^^ The component is created during render here

  react-hooks/static-components

✖ 1 problem (1 error, 0 warnings)
~~~

(قصّرنا السطور المكررة.) الأداة دي عندك من الدرس اللي فات: جت مع [[--eslint]].

---

## ١. المحرر

**VS Code** من أشهر المحررات. وغيره مستخدم كتير في مجتمع React: **WebStorm** (معمول لـ JavaScript، وجاي بأغلب الحاجات دي جواه)، و **Sublime Text**، و **Vim**. لو واخد على واحد منهم كمّل بيه. اللي يهم إنه يعمل حاجتين:

| الميزة | بتعمل إيه | في VS Code |
|---|---|---|
| **Linting** | خط أحمر تحت الغلطة وانت بتكتب | إضافة ESLint ([[dbaeumer.vscode-eslint]]) |
| **Formatting** | يظبط شكل الكود عند الحفظ | إضافة Prettier ([[esbenp.prettier-vscode]]) |

---

## ٢. ESLint: اقرا الرسالة

[[npm run lint]] في [[react-lab]] بيشغّل [[eslint .]] على المشروع كله. مفيش ناتج = مفيش مشاكل. ولو فيه، نقراها كده:

| الحتة | معناها |
|---|---|
| [[8:8]] | سطر ٨، حرف ٨. في الترمنال اللي جوه VS Code دوس [[Ctrl]] مع المسار يفتحلك المكان |
| [[error]] | الأمر هيخرج بكود 1، فأي CI هيقف. و [[warning]] بيتطبع بس |
| [[Cannot create components during render]] | إيه الغلط |
| [[Components created during render will reset their state…]] | ليه غلط. والـ state هي اللي الـ component فاكره، زي كلام الخانة |
| [[> 8]] و [[> 2]] | المكانين: فين اتستخدم، وفين اتعرّف |
| [[react-hooks/static-components]] | اسم القاعدة. انسخه وابحث بيه: كل قاعدة ليها صفحة على react.dev |

التصليح إن [[BranchCard]] يطلع برّه [[App]]، على أول السطر في الملف. جرّبناها: [[npm run lint]] مبقاش يطبع حاجة، وخرج بكود 0.

القواعد دي جاية من [[eslint-plugin-react-hooks]]، الباكدج الرسمية من فريق React، وقالب [[--eslint]] مشغّل كل اللي فريق React بينصح بيه. كل قاعدة هتقابلها في درسها، ومش محتاج تحفظ أساميهم.

### و TypeScript بيمسك إيه؟

حاجة تانية: هل الاسم والقيمة موجودين أصلًا. اكتب [[<welcomeBanner />]] بحرف صغير، ESLint مش هيقول حاجة، و [[npm run build]] هو اللي بيقف:

~~~text tsc
src/App.tsx(9,7): error TS2339: Property 'welcomeBanner' does not exist on type 'JSX.IntrinsicElements'.
~~~

[[IntrinsicElements]] هي لستة عناصر HTML اللي TypeScript يعرفها، والاسم ده مش فيها. والمحرر بيقول نفس الكلام وانت بتكتب.

---

## ٣. Prettier: الشكل يتظبط لوحده

سطّبه في [[react-lab]]، واعمل جنب [[package.json]] ملف إعدادات بأسلوب القالب والكورس: من غير [[;]]، وبعلامة تنصيص مفردة، وسطر لحد ١٢٠ حرف.

~~~bash
npm install -D prettier
~~~

~~~json .prettierrc
{ "semi": false, "singleQuote": true, "printWidth": 120 }
~~~

الملف ده صح ومفيهوش باج، بس شكله يتعب:

~~~tsx قبل
export default function App() {
    const name = "عيادة النخيل"
  return <main><h1   className="title">{ name }</h1><p>كشف ومتابعة</p></main>;
}
~~~

[[npx prettier --check src/App.tsx]] قال [[Code style issues found in the above file]] وخرج بكود 1، و [[--write]] عدّله:

~~~tsx بعد
export default function App() {
  const name = 'عيادة النخيل'
  return (
    <main>
      <h1 className="title">{name}</h1>
      <p>كشف ومتابعة</p>
    </main>
  )
}
~~~

### يشتغل عند الحفظ في VS Code

1. افتح Quick Open بـ [[Ctrl+P]] (على الماك [[Cmd+P]])، والصق [[ext install esbenp.prettier-vscode]]، ودوس Enter.
2. افتح الأوامر بـ [[Ctrl+Shift+P]] واكتب [[settings]] ودوس Enter.
3. في خانة البحث اكتب [[format on save]] وعلّم عليها.

دي خطوات وثائق React. ولو سألك عن الـ default formatter اختار Prettier. ولو عندك قواعد شكل في ESLint وبتتخانق معاه، [[eslint-config-prettier]] بتقفلها. (صناديق الكورس فيها [[;]] ساعات. Prettier بيوحّد اللي بتلزقه أول ما تحفظ.)

---

## ٤. React DevTools

### التسطيب

- **Chrome و Edge و Firefox:** إضافة رسمية اسمها «React Developer Tools» من متجر المتصفح. بعدها افتح أي صفحة مبنية بـ React و [[F12]]، هتلاقي تابين جداد: **Components** و **Profiler** (التاني لقياس السرعة، بعدين).
- **Safari وأي متصفح تاني:** [[npm install -g react-devtools]]، وبعدين شغّل [[react-devtools]]، وحط [[<script src="http://localhost:8097"></script>]] أول حاجة في [[<head>]] واعمل Refresh. وامسح السطر ده قبل النشر.
- **React Native:** أداة مدمجة اسمها React Native DevTools بنفس الميزات (قبل نسخة 0.76 استخدم اللي فوق).

### بتوريك إيه

تاب Elements بيوريك [[<main>]] و [[<h2>]]. تاب Components بيوريك [[App]] وتحته [[BranchCard]] و [[BranchCard]]، ولما تختار واحد بتشوف الـ **props** بتاعته (القيم اللي الأب بعتها له) والـ **state**، وتقدر **تعدّلهم** من هناك. وفوق فيه زرار تدوس عليه وبعدين تدوس على أي حتة في الصفحة، فيوديك للـ component بتاعها.

> الجزء ده من وثائق React، والإضافة مش متسطّبة في معملنا. التجربة الجاية انت اللي هتعملها.

**غيّر الشاشة من غير ما تلمس الكود.** حط ده في [[src/App.tsx]]:

~~~tsx src/App.tsx
function BranchCard({ name = 'فرع جديد' }) {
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

[[name]] قيمة بيبعتها [[App]] لكل كارت (ده درس «props»). افتح تاب Components، واختار [[BranchCard]] الأول، وغيّر [[name]]. **قبلها توقّع:** الكارت التاني هيتغير؟ والملف على الديسك؟

المتوقع من كلام الوثائق: الأول بس يتغير، والملف زي ما هو، وبعد Refresh يرجع الاسم القديم. انت غيّرت القيمة اللي في ذاكرة الصفحة، مش الكود.

الصندوق ده فيه نفس الفكرة من غير الإضافة: الخانة برّه React، وبتغيّر الـ prop، والـ component بيترسم بالقيمة الجديدة:

~~~react 210 غيّر الـ prop من الخانة main.jsx
import { createRoot } from 'react-dom/client';

function BranchCard({ name }) {
  console.log('BranchCard اترسم والاسم:', name);
  return <h2>فرع {name}</h2>;
}

const root = createRoot(document.getElementById('root'));
function draw(name) { root.render(<BranchCard name={name} />); }
draw('عيادة النخيل');

// الخانة دي بتلعب دور DevTools: عنصر عادي برّه React
const knob = document.createElement('input');
knob.value = 'عيادة النخيل';
knob.addEventListener('input', () => draw(knob.value));
document.body.append(knob);
~~~

---

## الخلاصة

| الأداة | بتجاوب على | الأمر أو المكان |
|---|---|---|
| ESLint | «كودي كاسر قاعدة من قواعد React؟» | [[npm run lint]] |
| TypeScript | «الاسم موجود، والنوع صح؟» | [[npm run build]]، وخطوط المحرر الحمرا |
| Prettier | «شكل الكود موحّد؟» | [[npx prettier --check]] و [[--write]] |
| React DevTools | «الـ component ده واصله إيه؟» | تاب Components |

---

## للرجوع: القواعد، والإعدادات القديمة، و Oxlint

مش محتاجه دلوقتي. ارجعله لما رسالة تقابلك، أو لما تمسك مشروع مش انت اللي عامله.

### القواعد كلها، والـ preset اللي بيجمعها

[[recommended]] في 7.1.1 بيشغّل ١٦ قاعدة:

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

react.dev لسه كاتب معاهم [[component-hook-factories]]، اللي كانت بتمسك دالة بتعمل component أو hook وترجّعه. من نسخة 7.1.0 بقت قاعدة فاضية: شغّلناها بإيدنا على مثال الوثائق نفسه ومطلّعتش حاجة.

### flat config ولا legacy؟

[[eslint.config.js]] اسمه **flat config**، وهو الوحيد اللي ESLint 10 بيقراه. وفيه بتكتب [[reactHooks.configs.flat.recommended]]. في مشروع قديم على ESLint أقدم هتلاقي [[.eslintrc.json]] (اسمه legacy)، وفيه [["extends": ["plugin:react-hooks/recommended"] ]].

مقال React 19.2 بيقول للمشاريع القديمة تكتب [[recommended-legacy]]. فتّشنا في 7.1.1 والاسم ده مش موجود. لو شرح بيقول غير كده، شوف كاتبه على أنهي نسخة.

### مشروع موجود من غير ESLint

~~~bash
npm install -D typescript@~6.0.3 eslint typescript-eslint eslint-plugin-react-hooks
~~~

ليه [[typescript@~6.0.3]]؟ القالب العادي بيجيب TypeScript 7، و [[typescript-eslint]] لسه محتاجة أقل من 6.1 (ديسمبر ٢٠٢٦). من غيرها الأمر بيقف بـ [[npm error code ERESOLVE]]. وبعدين غيّر سطر [["lint"]] في [[package.json]] لـ [["eslint ."]]، واعمل الملف:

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

(صفحة Editor Setup في react.dev بتذكر [[eslint-config-react-app]]. دي تبع Create React App اللي اتوقف.)

### و Oxlint؟

القالب من غير [[--eslint]] بيجيب **Oxlint**: linter أسرع مكتوب بـ Rust، وواخد نفس قواعد React. شغّلناه على نفس الملف الغلط: لقاها، بس كـ [[warning]] وخرج بكود 0، يعني الـ CI كان هيعدّيها. بترفعها في [[.oxlintrc.json]]: [["rules": { "react/static-components": "error" }]]. اخترنا ESLint لأن وثائق React بتشرح بيه، وهتلاقيه في أغلب المشاريع.`,
          lines: [
            R`بيشغّل [[eslint .]] على المشروع كله. من غير ناتج = مفيش مشاكل.`,
            R`نفس الفحص على ملف واحد، أسرع وانت شغال عليه.`,
            R`بيسطّب Prettier في المشروع. [[-D]] يعني أداة تطوير، مش هتوصل للزائر.`,
            R`بيقول أنهي ملفات شكلها مش متظبط، من غير ما يعدّل. مناسب للـ CI.`,
            R`بيعدّل شكلها. اعمل commit قبلها أول مرة، عشان تشوف هو غيّر إيه بـ [[git diff]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** من غير ما تشغّل، ESLint هيلاقي مشكلتين في الملف ده. كل واحدة على أنهي سطر؟ واحدة منهم من جدول قواعد React في آخر الدرس، والتانية قاعدة عامة: أنهي؟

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
              done: R`سطر لكل مشكلة، وعرفت أنهي فيهم ملهاش علاقة بـ React.`,
              sol: R`~~~text npx eslint . (المهم منه)
1:7  error  'branch' is assigned a value but never used          @typescript-eslint/no-unused-vars
9:3  error  Error: Cannot reassign variables declared outside of the component/hook
            react-hooks/globals
✖ 2 problems (2 errors, 0 warnings)
~~~

- **سطر ١:** [[branch]] متعرّف ومحدش بيستخدمه. دي القاعدة العامة، ملهاش علاقة بـ React.
- **سطر ٩:** [[visits]] متغير برّه الـ component، والـ component بيزوّده وهو بيترسم. React ممكن تنادي [[App]] أي عدد مرات، فالرقم مش هيبقى عدد الزيارات. (في التطوير مع StrictMode بيزيد باتنين.) رقم زي ده مكانه السيرفر.
- [[Header]] سليم: متعرّف برّه [[App]].` },
            { lvl: "تطبيق", t: R`**صلّح بعد ما تقرا الرسالة:** ده كود «تذكرة الدور»، و ESLint قال عليه:

~~~text npx eslint .
2:29  error  Error: Cannot call impure function during render
      $__btMath.random$__bt is an impure function. Calling an impure function can produce unstable results
      that update unpredictably when the component happens to re-render.
      react-hooks/purity
~~~

[[impure]] يعني كل مرة تناديها بترجّع حاجة مختلفة. شغّل الصندوق وبص على الرقم كام ثانية، وصلّحه عشان الرقم العشوائي يثبت من أول ما الصفحة تفتح، ومن غير ما ESLint يفضل زعلان. (من قسم ٢)`,
              done: R`رقم التذكرة ثابت مهما الصفحة اترسمت، وبيتغير مع كل فتحة جديدة، والعدّاد اللي تحته لسه بيزيد.`,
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
                  { say: R`فيه رقم من ٣ خانات في التذكرة، ومبيتغيرش بعد رسمتين`, run: R`const a = text('#ticket'); await wait(2300); return /(^|\D)\d{3}(\D|$)/.test(a) && text('#ticket') === a` },
                  { say: R`العدّاد لسه بيزيد`, run: R`const a = text('#wait'); await wait(1300); return text('#wait') !== a` },
                  { say: R`كل ما الصفحة تتفتح من الأول بييجي رقم جديد`, run: R`const seen = new Set(); for (let i = 0; i < 6; i++) { seen.add(text('#ticket')); await remount(); } return seen.size > 1` },
                  { say: R`[[Math.random]] مبتتناداش و component بيترسم، اللي ESLint زعلان منه`, run: R`const real = Math.random, calls = []; Math.random = () => { calls.push(new Error().stack); return real(); }; try { await remount(); await wait(1200); } finally { Math.random = real; } return !calls.some(s => /renderWithHooks|react_stack_bottom_frame|beginWork/.test(s))` }
                ],
                bad: [
                  { why: "رقم ثابت مكتوب بالإيد", code: R`import { createRoot } from 'react-dom/client';
let seconds = 0;
const ticket = 427; // Math.random
function App() { return <main><h2 id="ticket">دورك رقم {ticket}</h2><p id="wait">مستني من {seconds} ثانية</p></main>; }
const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);` },
                  { why: "السطر اتنقل من Ticket لـ App", code: R`import { createRoot } from 'react-dom/client';
let seconds = 0;
function Ticket({ ticket }) { return <h2 id="ticket">دورك رقم {ticket}</h2>; }
function App() {
  const ticket = Math.floor(Math.random() * 900) + 100;
  return <main><Ticket ticket={ticket} /><p id="wait">مستني من {seconds} ثانية</p></main>;
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);` },
                  { why: "الرقم بيتسحب جوه الـ component وبيتخزن برّه: ESLint لسه زعلان", code: R`import { createRoot } from 'react-dom/client';
let seconds = 0;
let ticket;
function Ticket() {
  if (!ticket) ticket = Math.floor(Math.random() * 900) + 100;
  return <h2 id="ticket">دورك رقم {ticket}</h2>;
}
function App() {
  return <main><Ticket /><p id="wait">مستني من {seconds} ثانية</p></main>;
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);` },
                  { why: "نفس الحيلة، والتخزين على الدالة نفسها", code: R`import { createRoot } from 'react-dom/client';
let seconds = 0;
function Ticket() {
  Ticket.n = Ticket.n || Math.floor(Math.random() * 900) + 100;
  return <h2 id="ticket">دورك رقم {Ticket.n}</h2>;
}
function App() {
  return <main><Ticket /><p id="wait">مستني من {seconds} ثانية</p></main>;
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);` }
                ],
                also: [R`import { createRoot } from 'react-dom/client';

function newTicket() {
  return 100 + Math.floor(Math.random() * 900);
}
const App = ({ ticket, seconds }) => <main><h2 id="ticket">دورك رقم {ticket}</h2><p id="wait">مستني من {seconds} ثانية</p></main>;

const root = createRoot(document.getElementById('root')), mine = newTicket();
let seconds = 0;
root.render(<App ticket={mine} seconds={seconds} />);
setInterval(() => { seconds += 1; root.render(<App ticket={mine} seconds={seconds} />); }, 1000);`] },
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
- **الغلطة الشائعة:** تحط السطر جوه [[App]] بدل [[Ticket]]. اتنقل، بس لسه بيشتغل مع كل رسمة.` },
            { lvl: "تطبيق", t: R`**ابني:** في [[react-lab]] زوّد script اسمه [[check]] بيشغّل بالترتيب: ESLint، وبعده Prettier من غير تعديل على ملفات [[src]]، وبعده الـ build، ويقف عند أول حاجة تقع. جرّبه والمشروع سليم، وبعدين كسّر قاعدة وجرّبه تاني، ورجّع الملف. (من قسم ٢ و ٣)`,
              done: R`[[npm run check]] بيخرج 0 والمشروع سليم، ومع component متعرّف جوه component بيقف قبل الـ build وبيخرج 1.`,
              sol: R`~~~json package.json (جزء)
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "format": "prettier --write \"src/**/*.{ts,tsx}\"",
  "check": "npm run lint && prettier --check \"src/**/*.{ts,tsx}\" && npm run build",
  "preview": "vite preview"
}
~~~

~~~text الناتج والمشروع سليم
> eslint .
Checking formatting...
All matched files use Prettier code style!
> tsc -b && vite build
✓ 16 modules transformed.
✓ built in 321ms
~~~

- [[&&]] هي اللي بتوقّف: الأمر التاني مبيشتغلش غير لو الأول خرج بـ 0.
- ولو وقف عند Prettier بعد ما لزقت كود من درس؟ [[npm run format]] وشغّله تاني. من غير [[.prettierrc]] كان هيرفض حتى ملفات القالب، لأنها من غير [[;]].
- ليه الترتيب ده؟ الأسرع الأول: لو فيه غلطة هتعرفها في ثانية بدل ما تستنى الـ build.` },
            { lvl: "تحدي", t: R`**دوّر بنفسك:** افتح صفحة القاعدة [[static-components]] على react.dev، ولاقي الشكل الغلط **التاني** اللي بتمسكه (غير component متعرّف جوه component)، واكتب بكلامك ليه نفس المشكلة وإيه حلّه. (من قسم ٢)`,
              done: R`لاقيت المثال، وشرحته في جملتين، وحلّك بيختار بين components موجودة مش بيعمل واحد جديد.`,
              sol: R`الشكل التاني: تختار الـ component وقت الرسم بس **تعمله** هناك:

~~~jsx غلط
function BranchBadge({ type }) {
  const Badge = type === 'clinic'
    ? () => <span>عيادة</span>
    : () => <span>صالون</span>
  return <Badge />
}
~~~

كل [[() => ...]] دي دالة جديدة مع كل رسمة، فـ React بتشوف component جديد كل مرة، زي بالظبط لو كتبته [[function]] جوه. الحل إن الاتنين يتعرّفوا برّه، وجوه تختار بينهم بس:

~~~jsx صح
function ClinicBadge() { return <span>عيادة</span> }
function SalonBadge() { return <span>صالون</span> }

function BranchBadge({ type }) {
  const Badge = type === 'clinic' ? ClinicBadge : SalonBadge
  return <Badge />
}
~~~

[[Badge]] هنا متغير بيشاور على دالة موجودة، فمفيش حاجة جديدة بتتعمل. والصفحة: [[https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components]].` }
          ],
          sol: R`مشكلة **واحدة**، على سطر ٨ (مكان الاستخدام)، وتحتها في نفس الرسالة سطر التعريف. والأمر خرج بكود 1.

بعد ما تطلّع [[BranchCard]] برّه [[App]]، [[npm run lint]] مبيطبعش غير اسم الأمر. والصفحة شكلها متغيّرش لا قبل ولا بعد: الـ linter مسك حاجة الشاشة مكانتش هتقولها.`,
          ref: [{ t: "React: Editor Setup", url: "https://react.dev/learn/editor-setup" }, { t: "React: React Developer Tools", url: "https://react.dev/learn/react-developer-tools" }, { t: "React: eslint-plugin-react-hooks", url: "https://react.dev/reference/eslint-plugin-react-hooks" }, { t: "React: static-components", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components" }, { t: "React 19.2: eslint-plugin-react-hooks v6", url: "https://react.dev/blog/2025/10/01/react-19-2#eslint-plugin-react-hooks" }, { t: "React tutorial: React Developer Tools", url: "https://react.dev/learn/tutorial-tic-tac-toe#react-developer-tools" }],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 300, run: R`cd "$(mktemp -d)" && npm create vite@latest react-lab -- --template react-ts --eslint --no-interactive >/dev/null && cd react-lab && npm install >/dev/null 2>&1 && npm run lint >/dev/null && echo "template ok"
printf 'export default function App() {\n  function BranchCard() {\n    return <h2>x</h2>\n  }\n  return <BranchCard />\n}\n' > src/App.tsx
npm run lint; echo "exit $?"`, expect: ['template ok', 'react-hooks/static-components', 'exit 1'] }
          ]
        },
        {
          cmd: "JSX",
          title: "قواعد كتابة الـ HTML جوه JavaScript",
          learn: R`تاخد HTML جاهز وتحوّله لـ JSX من غير ولا رسالة حمرا، وتعرف الأقواس [[{ }]] بتشتغل فين وبتقبل إيه، وتقرا أشهر رسالة بتوقّع الصفحة.`,
          out: R`كارت فرع كامل من HTML حقيقي (label و input وأيقونة SVG) شغال في React والـ Console فاضي.`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`هناك اتقال JSX بيتحوّل لإيه، وليه الحرف الكبير` }],
          desc: R`JSX شكله HTML بس هو JavaScript، عشان كده ليه قواعد أشد: عنصر واحد من برّه، وكل tag يتقفل، وأغلب الأسامي camelCase. وفيه حاجة مش في HTML: [[{ }]]، شباك بتحط منه أي قيمة JavaScript جوه الصفحة.`,
          example: R`const branch = { name: 'فرع المعادي', isOpen: true }

export default function App() {
  return (
    <section>
      <h2>{branch.name}</h2>
      <label htmlFor="phone">الموبايل</label>
      <input id="phone" type="tel" maxLength={11} />
      <p style={{ color: 'teal' }}>{branch.isOpen ? 'مفتوح دلوقتي' : 'قافل'}</p>
    </section>
  )
}`,
          try: R`في صندوق قسم ١ رجّع سطر سطر لشكله القديم: [[class]] بدل [[className]]، وبعدين [[<input>]] من غير قفلة. قبل كل واحدة قول: الصفحة هتفضل شغالة ولا لأ؟`,
          flag: "script",
          deep: {
            why: R`شكل الـ component ومنطقه بيبقوا في مكان واحد، والمحرر بيفحص الاتنين مع بعض: متغير مش موجود أو خاصية اسمها غلط بيبانوا وانت بتكتب.`,
            how: R`كل tag بيتحوّل لنداء دالة، والـ attributes بتبقى خانات في object: [[<img src={a} />]] بقت [[jsx('img', { src: a })]]. ومن هنا كل القواعد. و JSX طريقة كتابة بس، وفيه مكتبات تانية بتستخدمها من غير React.

وأي نص جاي من [[{ }]] بيتعرض كنص: لو المستخدم كتب [[<script>]] في اسمه هيظهر مكتوب قدامك، ومش هيشتغل.`,
            when: R`في كل component. والتعليق جوه JSX بيتكتب [[{/* كده */}]]، لأن [[//]] هيظهر كنص في الصفحة.`,
            mistakes: R`علامات تنصيص حوالين الأقواس ([[src="{photo}"]])، فبتبعت النص نفسه ومفيش رسالة. و [[{branch}]] بدل [[{branch.name}]]، فالصفحة تقع. و [[if]] جوه [[{ }]]: المكان ده بياخد قيمة، فاستخدم [[? :]] أو احسب قبل الـ [[return]].`
          },
          teach: R`## ليه الشكل والمنطق في مكان واحد؟

اتعلمت تفصل: HTML في ملف، و JavaScript في ملف. وده منطقي لما الصفحة كلام ثابت. لكن في تطبيق حجز، **المنطق هو اللي بيقرر الـ HTML**: الزرار «احجز» ولا «محجوز»؟ الكارت عليه «مفتوح» ولا لأ؟ لو الاتنين في ملفين، كل تعديل بتعمله مرتين وبتنسى واحدة.

React بتقسم بطريقة تانية: **زرار الحجز لوحده** (شكله ومنطقه)، و**القايمة الجانبية لوحدها**. اللي ليه علاقة ببعض بيتغيّر مع بعض، واللي ملوش علاقة مبيتلمسش. و JSX هو اللي بيخليك تكتب الشكل جوه الـ JavaScript.

---

## ١. حوّل HTML حقيقي لـ JSX

ده HTML سليم ١٠٠٪، شغال في أي صفحة:

~~~html كارت الفرع: HTML
<h2 class="name">فرع المعادي</h2>
<label for="phone">الموبايل</label>
<input id="phone" type="tel" maxlength="11">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="teal" stroke-width="2" stroke-linecap="round"><path d="M4 12l5 5L20 6"/></svg>
~~~

لزقناه جوه [[return (...)]] زي ما هو في مشروع Vite، وصلّحنا رسالة رسالة.

### القاعدة ١: عنصر واحد من برّه

~~~text Vite
[PARSE_ERROR] Adjacent JSX elements must be wrapped in an enclosing tag.
Help: Did you want a JSX fragment $__bt<>...</>$__bt?
~~~

[[Adjacent]] يعني جنب بعض. [[return]] بترجّع **قيمة واحدة**. فلفّهم في عنصر ليه معنى زي [[<section>]]، أو في [[<>...</>]] (اسمه **Fragment**) لو مش عايز عنصر زيادة في الصفحة. احنا هنلفّ بـ [[<section class="branch">]].

### القاعدة ٢: كل tag لازم يتقفل

~~~text Vite
[PARSE_ERROR] Expected corresponding JSX closing tag for 'input'.
~~~

HTML بيسامح في [[<input>]] و [[<img>]] و [[<br>]]. JSX لأ: اللي ملوش محتوى بيتقفل في نفسه، [[<input ... />]].

### القاعدة ٣: أغلب الأسامي camelCase

دلوقتي الكود بيتحوّل، والـ Console فيه ٥ رسايل بنفس الشكل:

~~~text الـ Console
Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?
Invalid DOM property $__btfor$__bt. Did you mean $__bthtmlFor$__bt?
Invalid DOM property $__btmaxlength$__bt. Did you mean $__btmaxLength$__bt?
Invalid DOM property $__btstroke-width$__bt. Did you mean $__btstrokeWidth$__bt?
Invalid DOM property $__btstroke-linecap$__bt. Did you mean $__btstrokeLinecap$__bt?
~~~

الـ attributes بتبقى **أسامي خانات في object**. والاسم ده مينفعش فيه شرطة، و [[class]] و [[for]] كلمتين محجوزين في JavaScript. والرسالة كاتبالك الاسم الصح، فانسخه.

والغريب إن الكارت ظهر سليم برضه. متسيبهاش: [[npm run build]] بيقع عليها ([[Property 'class' does not exist on type ... Did you mean 'className'?]]).

### والـ [[style]] مش نص

الكارت محتاج إطار، فكتبناه زي HTML: [[<section className="branch" style="border: 1px solid teal; padding: 12px">]]. الرسالة دي مش زي اللي فاتت: الكارت كله اختفى.

~~~text الـ Console
The $__btstyle$__bt prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.
~~~

[[style]] بتاخد object. وده الكارت والـ Console فاضي:

~~~react 190 كارت الفرع: JSX App.jsx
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

و [[{' '}]] مسافة مكتوبة بإيدك: JSX بيرمي المسافة اللي بين عنصرين على سطرين. و HTML كبير؟ وثائق React بترشّح محوّل: [[transform.tools/html-to-jsx]]. استخدمه وراجع وراه.

---

## ٢. [[{ }]]: شباك على JavaScript

علامات تنصيص = النص ده حرفيًا ([[id="phone"]]). وأقواس = قيمة JavaScript ([[src={photo}]]). والأقواس بتشتغل في مكانين بس: **جوه الـ tag كنص** ([[<h1>{name}</h1>]])، و**بعد [[=]] على طول**. شوف اللي بيحصل لما تخلط:

~~~react 100 صورة ظهرت وصورة لأ App.jsx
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

التانية بتدوّر على ملف اسمه حرفيًا [[{photo}]]، ومفيش أي رسالة من React لأن ده نص سليم. والغلطة التانية [[<{tag}>]]: اسم الـ tag نفسه مينفعش يبقى جوه أقواس، ودي خطأ كتابة.

### نادي دالة جوه الأقواس

أي حاجة ليها **قيمة** (اسمها expression) بتنفع: حساب، أو [[? :]]، أو دالة انت كاتبها. و [[if]] لأ، لأنها جملة مش قيمة.

~~~react 130 App.jsx
const visit = new Date('2027-01-14T17:30:00');

function formatDay(date) {
  return date.toLocaleDateString('ar-EG', { weekday: 'long' });
}

export default function App() {
  const price = 300;
  return (
    <main>
      <h3>ميعادك يوم {formatDay(visit)}</h3>
      <p>الكشف {price} جنيه، ومع التحليل {price + 150}</p>
    </main>
  );
}
~~~

ركّز في قوسين [[formatDay(visit)]]: اللي بيتحط هو **ناتجها**. من غيرهم ([[{formatDay}]]) بعتّ الدالة نفسها، و React بتقول [[Functions are not valid as a React child]] ومبتعرضش حاجة.

### [[{{ }}]] مش رمز جديد

القوس اللي برّه معناه «هنا JavaScript»، واللي جوه object عادي:

~~~react 150 object فيه الكلام والشكل App.jsx
const branch = {
  name: 'صالون ورد',
  theme: { backgroundColor: '#fde8ef', color: '#8a1c4a' },
};

export default function App() {
  return (
    <div style={branch.theme}>
      <h3>{branch.name}</h3>
      <p style={{ fontWeight: 'bold', margin: 0 }}>أول ميعاد فاضي: 4 العصر</p>
    </div>
  );
}
~~~

[[style={branch.theme}]] قوس واحد لأن الـ object موجود في متغير، و [[style={{ ... }}]] قوسين لأنك كتبته في مكانه.

### إيه بيظهر وإيه لأ

| القيمة | بتظهر؟ |
|---|---|
| نص أو رقم، حتى [[{0}]] | آه |
| [[{true}]] و [[{false}]] و [[{null}]] و [[{undefined}]] | لأ، ومفيش رسالة |
| [[{[1, 2, 3]}]] | العناصر ورا بعض: [[123]] |
| [[{branch}]] وهو object | لأ، والصفحة بتقع (قسم ٤) |

---

## ٣. خصائص هتقابلها

### [[hidden]]

[[<p hidden>]] العنصر موجود في الـ DOM ومش ظاهر، لا للعين ولا لقارئ الشاشة. وبتقبل قيمة: [[<p hidden={!isOpen}>]]. خد بالك من التنصيص: [[hidden="false"]] **بتخبّي** العنصر، لأن أي نص مش فاضي بيتحسب «آه». والـ Console بيقولها:

~~~text الـ Console
Received the string $__btfalse$__bt for the boolean attribute $__bthidden$__bt. The browser will interpret it as a truthy value. Did you mean hidden={false}?
~~~

### [[data-*]] و [[aria-*]]: الشرطة بتفضل

دول الاستثناء من camelCase، بيتكتبوا زي HTML: [[data-branch="maadi"]] و [[aria-label="إغلاق"]]. و [[data-*]] بيعلّق نص على العنصر عشان كود برّه React (اختبار، أو أداة إحصائيات) يقراه بـ [[dataset]]. جوه React نادر ما تحتاجه: الـ component عارف بياناته أصلًا، فميخزنهاش في الـ DOM ويرجع يقراها.

### SVG جوه JSX

كل عناصر SVG شغالة ([[<svg>]] و [[<path>]] و [[<linearGradient>]] وغيرهم) بنفس القاعدة: [[text-anchor]] بقت [[textAnchor]]. واللي فيها [[:]] كمان: [[xlink:href]] بقت [[xlinkHref]] (قديمة، و [[href]] بتكفي). ولما الأيقونة تبقى component، ترسمها مرة وتستخدمها في كل حتة:

~~~react 110 App.jsx
function Tick() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

export default function App() {
  return (
    <main>
      <p style={{ color: 'teal' }}><Tick /> اتأكد الحجز</p>
      <p style={{ color: 'crimson' }}><Tick /> اتأكد الإلغاء</p>
    </main>
  );
}
~~~

[[stroke="currentColor"]] معناها «خدي لون الكلام اللي حواليكي»، فنفس الأيقونة طلعت بلونين. و [[aria-hidden]] لأن الكلام جنبها بيقول نفس المعنى.

---

## ٤. الـ error اللي هتشوفه كتير: Objects are not valid

~~~react 170 crash اقرا الرسالة وصلّحها App.jsx
const branch = { name: 'فرع المعادي', area: 'المعادي' };

export default function App() {
  return <h2>{branch}</h2>;
}
~~~

~~~text الـ Console
Objects are not valid as a React child (found: object with keys {name, area}). If you meant to render a collection of children, use an array instead.
~~~

React بتعرف ترسم نص ورقم وعناصر و arrays منهم. object عادي مش عارفة تحوّله لإيه، فالصفحة كلها بتختفي. والرسالة كاتبالك خاناته ([[keys {name, area}]])، فتعرف هو مين. الحل تختار الخانة: [[{branch.name}]]. ونفس الرسالة بتطلع مع [[Date]]: حوّله لنص الأول، زي [[formatDay]].

---

## الخلاصة

| HTML | JSX | ليه |
|---|---|---|
| [[class]] و [[for]] | [[className]] و [[htmlFor]] | كلمتين محجوزين |
| [[maxlength]] و [[stroke-width]] | [[maxLength]] و [[strokeWidth]] | أسامي خانات في object |
| [[data-x]] و [[aria-x]] | زي ما هما | استثناء |
| [[style="color: teal"]] | [[style={{ color: 'teal' }}]] | object |
| [[<img>]] | [[<img />]] | أي tag لازم يتقفل |
| أكتر من عنصر | [[<>...</>]] | الـ [[return]] قيمة واحدة |`,
          lines: [
            R`بيانات الفرع في object واحد برّه الـ component.`,
            R`الـ component اللي بيرسم كارت الفرع.`,
            R`القوس عشان الـ JSX على كذا سطر.`,
            R`عنصر واحد من برّه، بيلم الباقي.`,
            R`خانة من الـ object. من غير [[.name]] الصفحة بتقع.`,
            R`[[htmlFor]] بتوصل للصفحة [[for]]: الضغط على الكلمة بيودّي للخانة اللي [[id]] بتاعها [[phone]].`,
            R`النص بين علامات تنصيص والرقم بين أقواس، و [[/>]] في الآخر.`,
            R`[[style]] object، والكلام بييجي من [[? :]] لأن [[if]] مش قيمة.`,
            R`قفلة [[<section>]]: كل العناصر بقت جواه.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[App]].`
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
    <p style="color: teal; font-weight: bold">الكشف 300 جنيه</p>
  );
}`,
                checks: [
                  { say: R`العنوان والخانة والخط والسعر ظاهرين`, run: R`return !!$('h3.title') && !!$('#day') && !!$('hr') && text().includes('300 جنيه')` },
                  { say: R`الـ label مربوط بالخانة، والخانة للقراية بس`, run: R`return !!$('label') && $('label').htmlFor === 'day' && $('#day').type === 'date' && $('#day').readOnly === true` },
                  { say: R`السعر لونه teal وخطه تقيل`, run: R`const p = $$('p').find(x => x.textContent.includes('300')); return !!p && getComputedStyle(p).color === 'rgb(0, 128, 128)' && +getComputedStyle(p).fontWeight >= 700` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h3') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "class و for و readonly فضلوا زي HTML، والصفحة شكلها صح", code: R`export default function App() {
  return (<>
    <h3 class="title">احجز ميعاد</h3>
    <label for="day">اليوم</label>
    <input id="day" type="date" readonly />
    <hr />
    <p style={{ color: 'teal', fontWeight: 'bold' }}>الكشف 300 جنيه</p>
  </>);
}` },
                  { why: "style اتشالت بدل ما تتحوّل", code: R`export default function App() {
  return (<>
    <h3 className="title">احجز ميعاد</h3>
    <label htmlFor="day">اليوم</label>
    <input id="day" type="date" readOnly />
    <hr />
    <p>الكشف 300 جنيه</p>
  </>);
}` }
                ],
                also: [R`const priceStyle = { color: 'rgb(0, 128, 128)', fontWeight: 700 };

export default function App() {
  return (
    <section>
      <h3 className="title">احجز ميعاد</h3>
      <label htmlFor="day">اليوم</label>
      <input id="day" type="date" readOnly={true}></input>
      <hr></hr>
      <p style={priceStyle}>الكشف 300 جنيه</p>
    </section>
  );
}`] },
              sol: R`~~~react 220 App.jsx
export default function App() {
  return (
    <>
      <h3 className="title">احجز ميعاد</h3>
      <label htmlFor="day">اليوم</label>
      <input id="day" type="date" readOnly />
      <hr />
      <p style={{ color: 'teal', fontWeight: 'bold' }}>الكشف 300 جنيه</p>
    </>
  );
}
~~~

- بالترتيب اللي الرسايل بتطلع بيه: [[<>]] حوالين الكل، ثم قفل [[<input />]] و [[<hr />]]، ثم [[className]] و [[htmlFor]] و [[readOnly]]، ثم [[style]] كـ object.
- **الغلطة الشائعة:** [[style={ color: 'teal' }]] بقوس واحد: خطأ كتابة، لأن القوس الواحد مستني قيمة.` },
            { lvl: "تطبيق", t: R`**ابني:** كارت خدمة من الـ object ده: الاسم في [[h3]]، والمدة ومعاها «دقيقة»، والسعر بعد الخصم من دالة [[finalPrice]] بتناديها جوه الأقواس. كل كلمة ورقم ييجوا من [[service]]. البيانات والدالة في ملف لوحدهم، [[service.js]]: سطر [[////]] في المربع بيبدأ ملف جديد. (من قسم ٢)`,
              done: R`الشروط ✓، ولما تغيّر أي رقم في [[service]] الكارت بيتغير لوحده.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { service, finalPrice } from './service';

export default function App() {
  return (
    <article>
      <h3>الاسم هنا</h3>
      <p id="time"></p>
      <p id="price"></p>
    </article>
  );
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) {
  // رجّع السعر بعد ما تشيل منه discount في المية
}`,
                checks: [
                  { say: R`الاسم والمدة ومعاها «دقيقة» من [[service]]`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const s = exports('service').service; return ar(text('h3')) === ar(s.name) && new RegExp('(^|\\D)' + s.minutes + '(\\D|$)').test(text('#time')) && ar(text('#time')).includes('دقيقه')` },
                  { say: R`السعر المكتوب هو السعر بعد الخصم`, run: R`const s = exports('service').service; return new RegExp('(^|\\D)' + s.price * (100 - s.discount) / 100 + '(\\D|$)').test(text('#price'))` },
                  { say: R`[[finalPrice]] صح مع أرقام تانية: 200 ناقص 10% يبقى 180، و 80 ناقص 50% يبقى 40`, run: R`const f = exports('service').finalPrice; const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 0.01; return near(f(200, 10), 180) && near(f(80, 50), 40) && near(f(99, 0), 99)` },
                  { say: R`لو غيّرنا كل خانة في [[service]]، الكارت كله بيتغيّر معاها`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const s = exports('service').service, was = { ...s }; Object.assign(s, { name: 'خدمة للتجربة', minutes: 7, price: 300, discount: 50 }); const c = await render('App'), t = ar(c.textContent); Object.assign(s, was); return t.includes(ar('خدمة للتجربة')) && /(^|\D)7(\D|$)/.test(t) && /(^|\D)150(\D|$)/.test(t) && !/(^|\D)(40|400|240)(\D|$)/.test(t)` },
                  { say: R`الكارت بينادي على [[finalPrice]] وبيكتب اللي بترجّعه`, run: R`const m = exports('service'), was = m.finalPrice; let calls = 0; m.finalPrice = () => { calls++; return 1234; }; const c = await render('App'); m.finalPrice = was; return calls > 0 && /1234/.test(text(c))` }
                ],
                bad: [
                  { why: "الكلام والأرقام مكتوبين بالإيد", code: R`import { service, finalPrice } from './service';

export default function App() {
  return <article><h3>تنضيف أسنان</h3><p id="time">40 دقيقة</p><p id="price">{finalPrice(500, 20)} جنيه</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) { return price - (price * discount) / 100; }` },
                  { why: "بتشيل 100 جنيه مش نسبة", code: R`import { service, finalPrice } from './service';

export default function App() {
  return <article><h3>{service.name}</h3><p id="time">{service.minutes} دقيقة</p><p id="price">{finalPrice(service.price, service.discount)} جنيه</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) { return price - 100; }` },
                  { why: "الدالة ناقصها return", code: R`import { service, finalPrice } from './service';

export default function App() {
  return <article><h3>{service.name}</h3><p id="time">{service.minutes} دقيقة</p><p id="price">{finalPrice(service.price, service.discount)} جنيه</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) { price - (price * discount) / 100; }` },
                  { why: "الخصم مكتوب 20 بإيدك", code: R`import { service, finalPrice } from './service';

export default function App() {
  return <article><h3>{service.name}</h3><p id="time">{service.minutes} دقيقة</p><p id="price">{finalPrice(service.price, 20)} جنيه</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) { return price - price * discount / 100; }` },
                  { why: "الحساب في الـ JSX و finalPrice محدش بينادي عليها", code: R`import { service, finalPrice } from './service';

export default function App() {
  return <article><h3>{service.name}</h3><p id="time">{service.minutes} دقيقة</p><p id="price">{service.price - service.price * service.discount / 100} جنيه</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) { return price - price * discount / 100; }` }
                ],
                also: [R`import { service, finalPrice } from './service';

const whitening = { name: 'تبييض', minutes: 40, price: 900, discount: 10 };
export default function App() {
  return <article><h3>{service.name}</h3><p id="time">{service.minutes} دقيقة</p><p id="price">{finalPrice(service.price, service.discount)} جنيه</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) { return price - price * discount / 100; }`, R`import { service, finalPrice } from './service';

// 500 ناقص 20% يعني 400
export default function App() {
  const { name, minutes, price, discount } = service;
  return <article><h3>{name}</h3><p id="time">{$__bt$__{minutes} دقيقة$__bt}</p><p id="price">{$__bt$__{finalPrice(price, discount)} جنيه$__bt}</p></article>;
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export const finalPrice = (price, discount) => price * (1 - discount / 100);`] },
              sol: R`~~~react 190 App.jsx
import { service, finalPrice } from './service';

export default function App() {
  return (
    <article>
      <h3>{service.name}</h3>
      <p id="time">{service.minutes} دقيقة</p>
      <p id="price">{finalPrice(service.price, service.discount)} جنيه بدل {service.price}</p>
    </article>
  );
}
//// service.js
export const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

export function finalPrice(price, discount) {
  return price - (price * discount) / 100;
}
~~~

- [[price - 100]] بتطلّع 400 هنا بالصدفة، وبتقع مع أول رقم تاني. عشان كده الشروط بتجرّب [[finalPrice]] بأرقام مش في الكارت.
- لو كتبت [[finalPrice(service.price, 20)]] الشكل صح النهارده، ويوم ما الخصم يبقى 10 الكارت يقول سعر قديم.
- **الغلطة الشائعة:** تنسى [[return]] جوه [[finalPrice]]، فترجّع [[undefined]] والمكان يفضى من غير رسالة.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب اللي هيظهر في الصفحة بالظبط لكل سطر، وبعدين شغّل الحل. و [[n]] قيمتها صفر. (من «إيه بيظهر وإيه لأ»)

~~~jsx
<p>{n}</p>
<p>{n > 0}</p>
<p>{null}{undefined}</p>
<p>{[1, 2, 3]}</p>
<p>{'{n}'}</p>
<p>{n + 1} {'+'} 1</p>
~~~`,
              done: R`٦ إجابات مكتوبة قبل التشغيل، وعرفت أول سطر ليه مش فاضي.`,
              sol: R`~~~react 230 App.jsx
const n = 0;

export default function App() {
  return (
    <ol>
      <li>{n}</li>
      <li>{n > 0}</li>
      <li>{null}{undefined}</li>
      <li>{[1, 2, 3]}</li>
      <li>{'{n}'}</li>
      <li>{n + 1} {'+'} 1</li>
    </ol>
  );
}
~~~

| السطر | ظهر | ليه |
|---|---|---|
| ١ | [[0]] | الصفر رقم، فبيظهر. ده أصل باج مشهور هتقابله لما تعرض حاجة بشرط |
| ٢ | فاضي | [[n > 0]] قيمتها [[false]] |
| ٣ | فاضي | [[null]] و [[undefined]] مبيظهروش |
| ٤ | [[123]] | عناصر الـ array ورا بعض |
| ٥ | [[{n}]] | جوه علامات تنصيص، فده نص. كده بتكتب أقواس حقيقية في الصفحة |
| ٦ | [[1 + 1]] | [[n + 1]] اتحسبت، والباقي نص |` },
            { lvl: "تطبيق", t: R`**٣ غلطات، وكل واحدة بصوت:** واحدة وقّعت الصفحة، وواحدة في الـ Console بس، وواحدة ساكتة خالص. صلّحهم في [[App.jsx]]، وملف [[branch.js]] سليم. (من قسم ٢ و ٤)`,
              done: R`الاسم واليوم والصورة ظاهرين، والـ Console فاضي.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { branch } from './branch';

function openDay() {
  return new Date('2027-01-16').toLocaleDateString('ar-EG', { weekday: 'long' });
}

export default function App() {
  return (
    <article>
      <img src="{branch.photo}" alt="لوجو الصالون" width={40} />
      <h3>{branch}</h3>
      <p>بيفتح يوم {openDay}</p>
    </article>
  );
}
//// branch.js
export const branch = {
  name: 'صالون ورد',
  photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="crimson"/%3E%3C/svg%3E',
};`,
                checks: [
                  { say: R`اسم الصالون ظاهر`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return !!$('h3') && ar(text('h3')) === 'صالون ورد'` },
                  { say: R`اليوم ظاهر`, run: R`return !!$('p') && /السبت/.test(text('p'))` },
                  { say: R`الصورة وصلت للمتصفح`, run: R`return !!$('img') && await until(() => $('img').complete && $('img').naturalWidth > 0, 1000)` },
                  { say: R`الاسم جاي من [[branch]] واليوم من [[openDay]]، مش مكتوبين بإيدك`, run: R`const b = exports('branch').branch; const was = b.name, day = Date.prototype.toLocaleDateString; b.name = 'اسم تاني'; Date.prototype.toLocaleDateString = () => 'يوم تاني'; try { const c = await render('App'); return c.textContent.includes('اسم تاني') && c.textContent.includes('يوم تاني'); } finally { b.name = was; Date.prototype.toLocaleDateString = day; }` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h3') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الصورة الساكتة محدش خد باله منها", code: R`import { branch } from './branch';

function openDay() { return new Date('2027-01-16').toLocaleDateString('ar-EG', { weekday: 'long' }); }
export default function App() {
  return <article><img src="{branch.photo}" alt="لوجو الصالون" width={40} /><h3>{branch.name}</h3><p>بيفتح يوم {openDay()}</p></article>;
}
//// branch.js
export const branch = { name: 'صالون ورد', photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="crimson"/%3E%3C/svg%3E' };` },
                  { why: "الدالة لسه من غير أقواس", code: R`import { branch } from './branch';

function openDay() { return new Date('2027-01-16').toLocaleDateString('ar-EG', { weekday: 'long' }); }
export default function App() {
  return <article><img src={branch.photo} alt="لوجو الصالون" width={40} /><h3>{branch.name}</h3><p>بيفتح يوم {openDay}</p></article>;
}
//// branch.js
export const branch = { name: 'صالون ورد', photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="crimson"/%3E%3C/svg%3E' };` },
                  { why: "الاسم واليوم مكتوبين بإيدك", code: R`import { branch } from './branch';

function openDay() {
  return new Date('2027-01-16').toLocaleDateString('ar-EG', { weekday: 'long' });
}
export default function App() {
  return (
    <article>
      <img src={branch.photo} alt="لوجو الصالون" width={40} />
      <h3>صالون ورد</h3>
      <p>بيفتح يوم السبت</p>
    </article>
  );
}
//// branch.js
export const branch = {
  name: 'صالون ورد',
  photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="crimson"/%3E%3C/svg%3E',
};` }
                ],
                also: [R`import { branch } from './branch';

function openDay() { return new Date('2027-01-16').toLocaleDateString('ar-EG', { weekday: 'long' }); }
export default function App() {
  const { name, photo } = branch, day = openDay();
  return <article><img src={photo} alt="" width="40" /><h3>{name}</h3><p>{'بيفتح يوم ' + day}</p></article>;
}
//// branch.js
export const branch = { name: 'صالون ورد', photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="crimson"/%3E%3C/svg%3E' };`] },
              sol: R`~~~react 190 App.jsx
import { branch } from './branch';

function openDay() {
  return new Date('2027-01-16').toLocaleDateString('ar-EG', { weekday: 'long' });
}

export default function App() {
  return (
    <article>
      <img src={branch.photo} alt="لوجو الصالون" width={40} />
      <h3>{branch.name}</h3>
      <p>بيفتح يوم {openDay()}</p>
    </article>
  );
}
//// branch.js
export const branch = {
  name: 'صالون ورد',
  photo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="crimson"/%3E%3C/svg%3E',
};
~~~

- **اللي وقّعت:** [[{branch}]] وهو object. الرسالة كاتبة خاناته، فاخترت [[name]].
- **اللي في الـ Console بس:** [[{openDay}]] من غير قوسين. مبانتش غير بعد ما صلّحت الأولى.
- **الساكتة:** علامات التنصيص حوالين الأقواس. [[alt]] ظهر مكان الصورة، وده الدليل الوحيد. «الـ Console فاضي» لوحده مش كفاية.` },
            { lvl: "تحدي", t: R`**أيقونة من HTML لـ JSX:** المصمم بعتلك SVG ده. حوّله لـ component اسمه [[ClockIcon]]، واعرضه مرتين جوه الـ [[<p>]] الموجودين، بحيث كل ساعة تاخد لون السطر بتاعها. (من «SVG جوه JSX»)`,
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
    <main>
      <p style={{ color: 'teal' }}>بنفتح 9 الصبح</p>
      <p style={{ color: 'crimson' }}>بنقفل 9 بالليل</p>
    </main>
  );
}`,
                checks: [
                  { say: R`[[ClockIcon]] اترسم مرتين، مرة في كل سطر، وفيه الدايرة والعقارب`, run: R`return renders('ClockIcon') === 2 && !!component('ClockIcon') && $$('p').length === 2 && $$('p').every(p => p.querySelectorAll('svg circle').length === 1 && p.querySelectorAll('svg path').length === 1)` },
                  { say: R`كل ساعة بلون الكلام اللي جنبها`, run: R`return $$('svg').length === 2 && $$('svg').every(s => getComputedStyle(s).stroke === getComputedStyle(s.closest('p')).color)` },
                  { say: R`كل خصائص الخط اللي في ملف المصمم وصلت للمتصفح: السُمك والأطراف والأركان`, run: R`return $$('svg').length === 2 && $$('svg').every(s => s.getAttribute('stroke-width') === '2' && s.getAttribute('stroke-linecap') === 'round' && s.getAttribute('stroke-linejoin') === 'round')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('svg').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "stroke-width بالشرطة: الشكل صح والـ Console أحمر", code: R`function ClockIcon() {
  return <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>;
}
export default function App() {
  return <main><p style={{ color: 'teal' }}><ClockIcon /> بنفتح 9 الصبح</p><p style={{ color: 'crimson' }}><ClockIcon /> بنقفل 9 بالليل</p></main>;
}` },
                  { why: "اللون فضل أسود زي ملف المصمم", code: R`function ClockIcon() {
  return <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>;
}
export default function App() {
  return <main><p style={{ color: 'teal' }}><ClockIcon /> بنفتح 9 الصبح</p><p style={{ color: 'crimson' }}><ClockIcon /> بنقفل 9 بالليل</p></main>;
}` },
                  { why: "الخصائص اللي طلّعت رسالة اتمسحت بدل ما تتحوّل", code: R`function ClockIcon() {
  return <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>;
}
export default function App() {
  return <main><p style={{ color: 'teal' }}><ClockIcon /> بنفتح 9 الصبح</p><p style={{ color: 'crimson' }}><ClockIcon /> بنقفل 9 بالليل</p></main>;
}` }
                ],
                also: [R`const ClockIcon = ({ color }) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9"></circle>
    <path d="M12 7v5l3 3"></path>
  </svg>
);
export default function App() {
  return <main><p style={{ color: 'teal' }}>بنفتح 9 الصبح <ClockIcon color="teal" /></p><p style={{ color: 'crimson' }}>بنقفل 9 بالليل <ClockIcon color="crimson" /></p></main>;
}`] },
              sol: R`~~~react 170 App.jsx
function ClockIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export default function App() {
  return (
    <main>
      <p style={{ color: 'teal' }}><ClockIcon /> بنفتح 9 الصبح</p>
      <p style={{ color: 'crimson' }}><ClockIcon /> بنقفل 9 بالليل</p>
    </main>
  );
}
~~~

- ٣ أسامي اتغيرت لـ camelCase، و [[<circle>]] و [[<path>]] اتقفلوا في نفسهم. [[viewBox]] كانت camelCase من الأول في SVG نفسه.
- [[#000]] بقت [[currentColor]]: من غيرها الساعتين سود مهما كان لون السطر.` }
          ],
          sol: R`**[[class]]:** الصفحة بتفضل شغالة، والـ Console فيه [[Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?]].

**[[<input>]] من غير قفلة:** الصفحة بتقف خالص، لأن الكود نفسه متحوّلش. دي غلطة كتابة، مش تحذير.`,
          ref: [{ t: "React: Writing Markup with JSX", url: "https://react.dev/learn/writing-markup-with-jsx" }, { t: "React: JavaScript in JSX with Curly Braces", url: "https://react.dev/learn/javascript-in-jsx-with-curly-braces" }, { t: "React DOM: Common components (hidden, data-*)", url: "https://react.dev/reference/react-dom/components/common" }, { t: "React DOM: All SVG components", url: "https://react.dev/reference/react-dom/components#all-svg-components" }]
        },
        {
          cmd: "className و style",
          title: "الشكل في React: ملف CSS بـ className، ولا style؟",
          learn: R`تكتب CSS في ملف وتوصّله بالـ component، وتستخدم [[style]] للقيمة اللي جاية من البيانات بس، وتعرف الرقم فيها بيبقى px إمتى، وتزوّد class بشرط.`,
          out: R`شريط «نسبة الحجز» عرضه محسوب من الأرقام، ولونه بيتغيّر لوحده لما العيادة تزحم.`,
          pre: [{ to: "react/JSX", why: R`[[className]] والـ object جوه [[style={{ }}]] اتشرحوا هناك` }, { to: "css", why: R`القواعد نفسها CSS عادي زي ما خدته` }],
          desc: R`الشكل بييجي من مكانين. **[[className]] مع ملف CSS** لكل اللي معروف وانت بتكتب: الألوان، والمسافات، والـ [[:hover]]. و **[[style]]** للقيمة اللي مش معروفة غير لما البيانات توصل، زي عرض شريط من عدد الحجوزات. الدرس ده بيخليك تختار صح، وتجمع الاتنين.`,
          example: R`import './App.css'

const booked = 14
const total = 20

export default function App() {
  const percent = (booked / total) * 100
  return (
    <div className="track">
      <div className={percent >= 80 ? 'fill busy' : 'fill'} style={{ width: percent + '%' }} />
    </div>
  )
}`,
          try: R`في صندوق «نسبة الحجز» غيّر [[booked]] لـ 5، وبعدها امسح [[+ '%']] من العرض. قبل كل واحدة قول الشريط هيبقى عرضه كام.`,
          flag: "script",
          deep: {
            why: R`لو كل الشكل في [[style]]، مش هتعرف تكتب [[:hover]] ولا media queries، ونفس اللون هيتكرر في ٢٠ مكان. ولو كل الشكل في classes، هتحتاج class لكل عرض من ٠ لـ ١٠٠.`,
            how: R`[[className="fill"]] بتوصل للصفحة [[class="fill"]]، والمتصفح بيدوّر على القاعدة في ملف الـ CSS. و [[style]] بتتكتب على العنصر نفسه كـ inline style، فبتغلب أي class. وملف الـ CSS نفسه Vite هو اللي بيتولاه: بيحطه في الصفحة وقت التطوير، وبيجمّع كل الملفات في ملف [[.css]] واحد في [[dist]].`,
            when: R`اسأل: «القيمة دي معروفة وانا بكتب الـ CSS؟» آه: class. لأ، بتتحسب من البيانات: [[style]]. وحالتين أو تلاتة معروفين (مفتوح، زحمة، قافل) دول classes، حتى لو البيانات هي اللي بتختار.`,
            mistakes: R`تنسى المسافة بين اسمين ([['fill' + 'busy']])، فتطلع class واحدة اسمها [[fillbusy]] ومفيش رسالة. وتكتب [[width: 70]] وانت عايز ٧٠٪، فتطلع 70px. وتفتكر إن [[import './App.css']] بيخلي القواعد للـ component ده بس: بتتطبق على الصفحة كلها.`
          },
          teach: R`## المشكلة: عرض محدش يعرفه

عيادة حجزت ١٤ ميعاد من ٢٠، وعايز شريط متلوّن لحد النسبة دي. لون الشريط واستدارته تعرفهم وانت بتكتب الـ CSS. عرضه لأ: النهارده ٧٠٪، وبكرة حاجة تانية. فمحتاج مكانين للشكل: واحد للثابت، وواحد للي جاي من البيانات.

---

## ١. ملف CSS و [[className]]

[[className]] هي [[class]] بتاعة HTML، والقواعد في ملف CSS عادي. React مبتفرضش طريقة للـ CSS. في Vite بتعمل import للملف من الـ component وخلاص:

~~~react 190 App.jsx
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

[[import './App.css']] من غير [[from]]: «حمّل الملف ده»، مش «هات منه حاجة». وخد بالك: القواعد بتتطبق على **الصفحة كلها** مش على الـ component ده بس، فاسم عام زي [[.title]] ممكن يتخانق مع component تاني. (في صفحة من غير أداة build بتحط [[<link rel="stylesheet">]] في الـ HTML زي زمان.)

---

## ٢. [[style]]: للقيمة اللي جاية من الداتا

~~~react 120 نسبة الحجز App.jsx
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

العرض بس هو اللي في [[style]]، والباقي في الـ class. ده كلام وثائق React: [[style]] للقيم اللي مش معروفة مقدمًا، والـ classes أكفأ لكل حاجة تانية.

### الرقم بيبقى [[px]]… إلا لما ميبقاش

**توقّع:** الـ object ده فيه ٤ أرقام. كام واحد هياخد [[px]]؟

~~~react 90 بص على الـ Console App.jsx
export default function App() {
  return (
    <div id="box" style={{ width: 200, opacity: 0.5, lineHeight: 2, zIndex: 3 }}>
      كارت باهت
    </div>
  );
}

// بنقرا الـ HTML بعد ما React ترسمه
setTimeout(() => console.log(document.querySelector('#box').getAttribute('style')), 100);
~~~

~~~text الـ Console
width: 200px; opacity: 0.5; line-height: 2; z-index: 3;
~~~

واحد بس. React بتزوّد [[px]] على الأرقام، **إلا** في الخصائص اللي ملهاش وحدة أصلًا: [[opacity]] و [[lineHeight]] و [[zIndex]] و [[fontWeight]] و [[flexGrow]] وأخواتهم. وأي وحدة تانية بتتكتب نص: [[padding: '1rem']] و [[width: '70%']].

---

## ٣. class بشرط، وكذا class

[[className]] نص، فلو عايز class يتزوّد بشرط، ابني النص بـ JavaScript. ميعاد ٤ محجوز، و ٥ فاضي وهو آخر ميعاد في اليوم:

~~~react 150 App.jsx
import './App.css';

const fourBooked = true;
const fiveBooked = false;

export default function App() {
  return (
    <main>
      <p className={'slot ' + (fourBooked ? 'booked' : '')}>4:00</p>
      <p className={['slot', fiveBooked && 'booked', 'last'].filter(Boolean).join(' ')}>5:00</p>
    </main>
  );
}
//// App.css
.slot { border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; max-width: 160px; margin: 0 0 8px; }
.booked { background: #eceff0; border-color: #b9c4c2; color: #5b6866; text-decoration: line-through; }
.last { border-style: dashed; }
~~~

**الأول شرط واحد:** [['slot ' + ...]] طلع [[slot booked]]. المسافة اللي بعد [[slot]] مهمة، هي اللي بتفصل الاسمين.

**التاني لما الشروط تكتر.** امشي معاه خطوة خطوة:

| الخطوة | الناتج |
|---|---|
| [[['slot', fiveBooked && 'booked', 'last'] ]] | [[['slot', false, 'last'] ]] |
| [[.filter(Boolean)]] بيشيل اللي مش «آه» | [[['slot', 'last'] ]] |
| [[.join(' ')]] بيلزقهم بمسافة | [['slot last']] |

ولو ده بيتكرر في كل حتة، وثائق React بتذكر مكتبة صغيرة بتعمله: [[classnames]]. مش متاحة في الصندوق، فجرّبها في [[react-lab]]:

~~~bash
npm install classnames
~~~

~~~jsx
import cn from 'classnames'

<p className={cn('slot', fourBooked && 'booked')}>4:00</p>
<p className={cn('slot', { booked: fiveBooked, last: true })}>5:00</p>
~~~

الأول طلع [[slot booked]]، والتاني [[slot last]]: كل خانة في الـ object اسمها class، وقيمتها «يتحط ولا لأ».

---

## الخلاصة

| عايز | تكتب |
|---|---|
| شكل ثابت، أو [[:hover]]، أو media query | [[className]] وملف CSS |
| قيمة بتتحسب من البيانات | [[style={{ width: percent + '%' }}]] |
| رقم من غير وحدة | [[px]]، إلا في [[opacity]] و [[lineHeight]] وأخواتهم |
| class بشرط | [['slot ' + (isBooked ? 'booked' : '')]] |`,
          lines: [
            R`بيحمّل ملف الـ CSS مع الـ component.`,
            R`عدد المواعيد المحجوزة: البيانات اللي الشكل هيتحسب منها.`,
            R`عدد مواعيد اليوم كلها، المحجوز والفاضي.`,
            R`الـ component اللي بيرسم الشريط.`,
            R`النسبة بتتحسب مرة، وهتتستخدم مرتين تحت.`,
            R`القوس عشان الـ JSX على كذا سطر.`,
            R`الخلفية الرمادي: شكلها ثابت، فـ class بس.`,
            R`اللون من class بتتختار بشرط، والعرض من البيانات في [[style]].`,
            R`قفلة الخلفية: الشريط الملوّن بقى جواها.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "تطبيق", t: R`**class بشرط و style من البيانات:** دالة [[bar]] في ملف [[bar.jsx]] بترسم شريط لكل عيادة، وبتتنادى ٣ مرات بأرقام مختلفة. خلّي عرض [[.fill]] = المحجوز من الكل، ولو النسبة ٨٠٪ أو أكتر ياخد كمان class اسمها [[busy]]. والشروط بتجرّبها بعيادات تانية كمان. (من قسم ٢ و ٣)`,
              done: R`الشريط الأول والتالت أحمر، والتاني أخضر، من غير ما تكتب رقم العرض بإيدك.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import './App.css';
import { bar } from './bar';

export default function App() {
  return (
    <main>
      <p>عيادة النخيل: 17 من 20</p>
      {bar(17, 20)}
      <p>صالون ورد: 9 من 12</p>
      {bar(9, 12)}
      <p>مركز خطوة: 8 من 10</p>
      {bar(8, 10)}
    </main>
  );
}
//// bar.jsx
export function bar(booked, total) {
  return (
    <div className="track">
      <div className="fill" />
    </div>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }`,
                checks: [
                  { say: R`العرض ٨٥٪ و ٧٥٪ و ٨٠٪ من الشريط`, run: R`const w = $$('.track > .fill').map(e => Math.round(e.getBoundingClientRect().width)); return w.join() === '255,225,240'` },
                  { say: R`الأول والتالت أحمر، والتاني (٧٥٪) لأ`, run: R`const c = $$('.track > .fill').map(e => getComputedStyle(e).backgroundColor); return c.join('|') === 'rgb(192, 57, 43)|rgb(11, 122, 111)|rgb(192, 57, 43)'` },
                  { say: R`وصح مع أي عيادة تانية: 12 من 20 أخضر، و 4 من 5 أحمر، و 1 من 100 رفيع`, run: R`const f = exports('bar').bar; for (const [b, t, busy] of [[12, 20, 0], [4, 5, 1], [1, 100, 0], [79, 100, 0], [160, 200, 1], [12, 12, 1]]) { const box = await render(el('div', null, f(b, t))), e = box.querySelector('.fill'); if (!e || Math.abs(e.getBoundingClientRect().width - 300 * b / t) > 1 || (getComputedStyle(e).backgroundColor === 'rgb(192, 57, 43)') !== !!busy) throw new Error('مع ' + b + ' من ' + t + ' الشريط مش مظبوط'); } return true` },
                  { say: R`اللون جاي من class اسمها [[busy]]، مش من [[style]]`, run: R`const f = $$('.fill'); return f.length === 3 && f[0].classList.contains('busy') && !f[1].classList.contains('busy') && f.every(e => !e.style.background && !e.style.backgroundColor)` }
                ],
                bad: [
                  { why: "busy مكتوبة على طول من غير شرط", code: R`import './App.css';
import { bar } from './bar';

export default function App() { return <main>{bar(17, 20)}{bar(9, 12)}{bar(8, 10)}</main>; }
//// bar.jsx
export function bar(booked, total) {
  return <div className="track"><div className="fill busy" style={{ width: (booked / total) * 100 + '%' }} /></div>;
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }` },
                  { why: "أكبر من 80 بدل أكبر من أو يساوي", code: R`import './App.css';
import { bar } from './bar';

export default function App() { return <main>{bar(17, 20)}{bar(9, 12)}{bar(8, 10)}</main>; }
//// bar.jsx
export function bar(booked, total) {
  const percent = (booked / total) * 100;
  return <div className="track"><div className={'fill ' + (percent > 80 ? 'busy' : '')} style={{ width: percent + '%' }} /></div>;
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }` },
                  { why: "العرض رقم، فطلع px مش نسبة", code: R`import './App.css';
import { bar } from './bar';

export default function App() { return <main>{bar(17, 20)}{bar(9, 12)}{bar(8, 10)}</main>; }
//// bar.jsx
export function bar(booked, total) {
  const percent = (booked / total) * 100;
  return <div className="track"><div className={'fill ' + (percent >= 80 ? 'busy' : '')} style={{ width: percent }} /></div>;
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }` },
                  { why: "بيقارن العدد المحجوز بـ 8، ومظبوط مع التلات عيادات دول بس", code: R`import './App.css';
import { bar } from './bar';

export default function App() {
  return (
    <main>
      <p>عيادة النخيل: 17 من 20</p>
      {bar(17, 20)}
      <p>صالون ورد: 9 من 12</p>
      {bar(9, 12)}
      <p>مركز خطوة: 8 من 10</p>
      {bar(8, 10)}
    </main>
  );
}
//// bar.jsx
export function bar(booked, total) {
  const percent = (booked / total) * 100;
  return <div className="track"><div className={'fill ' + (total !== 12 ? 'busy' : '')} style={{ width: percent + '%' }} /></div>;
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }` }
                ],
                also: [R`import './App.css';
import { bar } from './bar';

export default function App() { return <main>{bar(17, 20)}{bar(9, 12)}{bar(8, 10)}</main>; }
//// bar.jsx
export const bar = (booked, total) => {
  const isBusy = booked >= total * 0.8;
  return (
    <div className="track">
      <div className={['fill', isBusy && 'busy'].filter(Boolean).join(' ')} style={{ width: $__bt$__{(100 * booked) / total}%$__bt }}></div>
    </div>
  );
};
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }`] },
              sol: R`~~~react 210 App.jsx
import './App.css';
import { bar } from './bar';

export default function App() {
  return (
    <main>
      <p>عيادة النخيل: 17 من 20</p>
      {bar(17, 20)}
      <p>صالون ورد: 9 من 12</p>
      {bar(9, 12)}
      <p>مركز خطوة: 8 من 10</p>
      {bar(8, 10)}
    </main>
  );
}
//// bar.jsx
export function bar(booked, total) {
  const percent = (booked / total) * 100;
  return (
    <div className="track">
      <div className={'fill ' + (percent >= 80 ? 'busy' : '')} style={{ width: percent + '%' }} />
    </div>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }
~~~

- [[percent]] محسوبة مرة ومستخدمة مرتين: للشرط وللعرض.
- [[percent + '%']] نص. لو سبته رقم React هتكتب [[85px]].
- اللون class مش [[style]]: عندك حالتين معروفين، مش قيمة من البيانات.
- [[bar]] دالة عادية بترجّع JSX وبتتنادى جوه الأقواس. الدرس الجاي هتبقى component حقيقي بياخد الأرقام props.` },
            { lvl: "تطبيق", t: R`**صلّح الساكت:** المواعيد المحجوزة مش باينة إنها محجوزة، والـ Console فاضي. وكمان كل ميعاد المفروض يبقى نص عرض الصفحة. فيه غلطة في الـ class وغلطة في العرض. افتح تاب Elements لو احتجت. (من «class بشرط» و «الرقم بيبقى px»)`,
              done: R`المحجوز عليه خط، والاتنين بنص العرض.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import './App.css';

function slot(time, isBooked) {
  return <p className={'slot' + (isBooked ? 'booked' : '')} style={{ width: 50 }}>{time}</p>;
}

export default function App() {
  return (
    <main>
      {slot('4:00', true)}
      {slot('5:00', false)}
    </main>
  );
}
//// App.css
.slot { box-sizing: border-box; border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; margin: 0 0 8px; }
.booked { color: #5b6866; text-decoration: line-through; }`,
                checks: [
                  { say: R`الاتنين واخدين شكل الميعاد: الإطار والاستدارة`, run: R`return $$('main p').length === 2 && $$('main p').every(p => getComputedStyle(p).borderTopLeftRadius === '8px' && getComputedStyle(p).borderTopWidth === '1px')` },
                  { say: R`المحجوز عليه خط، والفاضي لأ`, run: R`const t = $$('main p').map(p => getComputedStyle(p).textDecorationLine); return t.join() === 'line-through,none'` },
                  { say: R`العرض نص الصفحة`, run: R`const near = (a, b) => Math.abs(a - b) < 1, w = $('main').getBoundingClientRect().width; return $$('main p').length === 2 && $$('main p').every(p => { const x = p.getBoundingClientRect().width; return near(x, w / 2) || near(x, innerWidth / 2) || near(x, document.documentElement.clientWidth / 2); })` }
                ],
                bad: [
                  { why: "المسافة اتزوّدت والعرض لسه 50px", code: R`import './App.css';
function slot(time, isBooked) {
  return <p className={'slot ' + (isBooked ? 'booked' : '')} style={{ width: 50 }}>{time}</p>;
}
export default function App() { return <main>{slot('4:00', true)}{slot('5:00', false)}</main>; }
//// App.css
.slot { box-sizing: border-box; border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; margin: 0 0 8px; }
.booked { color: #5b6866; text-decoration: line-through; }` },
                  { why: "booked لوحدها من غير slot", code: R`import './App.css';
function slot(time, isBooked) {
  return <p className={isBooked ? 'booked' : 'slot'} style={{ width: '50%' }}>{time}</p>;
}
export default function App() { return <main>{slot('4:00', true)}{slot('5:00', false)}</main>; }
//// App.css
.slot { box-sizing: border-box; border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; margin: 0 0 8px; }
.booked { color: #5b6866; text-decoration: line-through; }` }
                ],
                also: [R`import './App.css';
function slot(time, isBooked) {
  return <p className={'slot ' + (isBooked ? 'booked' : '')} style={{ width: '50vw' }}>{time}</p>;
}
export default function App() {
  return (
    <main>
      {slot('4:00', true)}
      {slot('5:00', false)}
    </main>
  );
}
//// App.css
.slot { box-sizing: border-box; border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; margin: 0 0 8px; }
.booked { color: #5b6866; text-decoration: line-through; }`, R`import './App.css';
function slot(time, isBooked) {
  return <p className={isBooked ? 'slot booked' : 'slot'}>{time}</p>;
}
export default function App() { return <main>{slot('4:00', true)}{slot('5:00', false)}</main>; }
//// App.css
.slot { box-sizing: border-box; width: 50%; border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; margin: 0 0 8px; }
.booked { color: #5b6866; text-decoration: line-through; }`] },
              sol: R`~~~react 150 App.jsx
import './App.css';

function slot(time, isBooked) {
  return <p className={'slot ' + (isBooked ? 'booked' : '')} style={{ width: '50%' }}>{time}</p>;
}

export default function App() {
  return (
    <main>
      {slot('4:00', true)}
      {slot('5:00', false)}
    </main>
  );
}
//// App.css
.slot { box-sizing: border-box; border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; margin: 0 0 8px; }
.booked { color: #5b6866; text-decoration: line-through; }
~~~

- كانت طالعة class واحدة اسمها [[slotbooked]]، ومفيش قاعدة بالاسم ده. المتصفح مش بيشتكي من class ملهاش قاعدة، فمفيش رسالة.
- [[width: 50]] بقت [[50px]]. النسبة نص: [['50%']].
- النسبة دي معروفة من الأول، فمكانها الأحسن [[width: 50%]] في ملف الـ CSS نفسه. الاتنين صح هنا.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** كل عنصر هيوصل للصفحة بـ [[class]] و [[style]] شكلهم إيه بالظبط؟ (من قسم ٢ و ٣)

~~~jsx
<p className={'a ' + (false ? 'b' : '')} />
<p className={['a', 0 && 'b', 'c'].filter(Boolean).join(' ')} />
<p style={{ marginTop: 8, fontWeight: 700 }} />
<p style={{ width: '50%', padding: 0 }} />
~~~`,
              done: R`٤ إجابات قبل التشغيل، ومنهم أنهي رقم خد [[px]] وأنهي لأ.`,
              sol: R`~~~react 100 App.jsx
export default function App() {
  return (
    <main>
      <p className={'a ' + (false ? 'b' : '')} />
      <p className={['a', 0 && 'b', 'c'].filter(Boolean).join(' ')} />
      <p style={{ marginTop: 8, fontWeight: 700 }} />
      <p style={{ width: '50%', padding: 0 }} />
    </main>
  );
}

setTimeout(() => document.querySelectorAll('main p').forEach(p => console.log(p.outerHTML)), 100);
~~~

~~~text الـ Console
<p class="a "></p>
<p class="a c"></p>
<p style="margin-top: 8px; font-weight: 700;"></p>
<p style="width: 50%; padding: 0px;"></p>
~~~

- الأول فيه مسافة زيادة في الآخر، ومش بتفرق: المتصفح بيقسم الأسامي على المسافات.
- التاني: [[0 && 'b']] قيمتها [[0]]، و [[filter(Boolean)]] شالتها.
- [[fontWeight]] من الخصائص اللي ملهاش وحدة، فـ [[700]] فضلت زي ما هي.` }
          ],
          sol: R`مع 5: العرض ٢٥٪، يعني ربع الشريط.

من غير [[+ '%']]: القيمة بقت رقم [[25]]، فـ React كتبت [[25px]]. الشريط قصير، ومش مربوط بعرض الصفحة، ومفيش أي رسالة.`,
          ref: [{ t: "React: Quick Start, Adding styles", url: "https://react.dev/learn#adding-styles" }, { t: "React DOM: Applying CSS styles", url: "https://react.dev/reference/react-dom/components/common#applying-css-styles" }, { t: "React DOM: How to apply multiple CSS classes conditionally?", url: "https://react.dev/reference/react-dom/components/common#how-to-apply-multiple-css-classes-conditionally" }, { t: "classnames", url: "https://github.com/JedWatson/classnames" }]
        },
        {
          cmd: "props",
          title: "ابعت بيانات من component لـ component",
          learn: R`تبعت أي قيمة من الأب للابن، وتكتب نوع الـ props بـ TypeScript، وتعرف القيمة الافتراضية إمتى مبتشتغلش، وتعدّي props بالجملة من غير تحذير.`,
          out: R`كارت خدمة واحد معروض ٤ مرات ببيانات مختلفة، والمحرر بيعلّم على أي استخدام ناقصه حاجة.`,
          pre: [{ to: "react/JSX", why: R`الأقواس [[{ }]] و [[{{ }}]] من هناك` }, { to: "js/object destructuring و spread", why: R`الـ props بتتقري بيها، وبتتعدّى بـ [[...]]` }, { to: "js/default و rest و spread", why: R`القيمة الافتراضية و [[...rest]] في الـ parameters` }],
          desc: R`الـ props هي مدخلات الـ component، زي arguments الدالة: الأب بيكتبها كـ attributes، والابن بيستلمها في object واحد. وهي للقراية بس: لو قيمة لازم تتغير، الأب هو اللي بيبعت غيرها. وهنا كمان هتكتب أول نوع TypeScript بإيدك.`,
          example: R`type BookButtonProps = {
  label: string
  variant?: 'primary' | 'ghost'
  onClick: () => void
}
function BookButton({ label, variant = 'primary', onClick }: BookButtonProps) {
  return <button className={'btn btn-' + variant} onClick={onClick}>{label}</button>
}
export default function App() {
  return <BookButton label="احجز دورك" onClick={() => alert('اتحجز')} />
}`,
          try: R`في [[react-lab]] حط المثال في [[src/App.tsx]]، واستخدم [[BookButton]] مرتين، واحد منهم [[variant="ghost"]]. بعدين اكتب [[variant="red"]]، وقبل ما تشوف قول: الصفحة هتقع ولا المحرر بس اللي هيزعل؟ وبعدها رجّعها.`,
          flag: "script",
          deep: {
            why: R`نفس الزرار بيظهر في عشرين مكان بكلام وتصرف مختلف. بتعمله مرة واحدة، والفرق ييجي من الـ props. والبيانات بتنزل في اتجاه واحد، فلما قيمة تطلع غلط بتعرف تدوّر فين: عند اللي كتب الـ tag.`,
            how: R`[[<BookButton label="احجز" />]] بيتحوّل لـ object فيه [[props: { label: 'احجز' }]]، و React بتنادي [[BookButton(props)]] وقت الرسم. ولما الأب يترسم من جديد، الابن بيستلم object جديد حتى لو القيم نفسها. وأنواع TypeScript ملهاش دور هنا: بتتشال وقت البناء، فلو السيرفر بعت نص مكان رقم محدش هيمسكه وقت التشغيل.`,
            when: R`أي بيانات الـ component محتاجها ومش هو صاحبها: نص، أو أرقام، أو دالة يناديها لما حاجة تحصل. لو القيمة بتاعته هو وبتتغير مع المستخدم، دي state، وأول الوحدة الجاية.`,
            mistakes: R`تنسى القوسين [[{ }]]: [[function Card(name)]] بتاخد الـ object كله في [[name]]، والصفحة تقع. وتعتمد على القيمة الافتراضية مع [[null]] (قسم ٣). وتعدّي [[{...props}]] لعنصر HTML ومعاها حاجة بتاعتك (قسم ٥). وتنسى [[?]] في النوع، فكل اللي بيستخدم الـ component يضطر يبعتها.`
          },
          teach: R`## المشكلة: تلات كروت، ونفس الكلام

عايز نفس الكارت باسم وسعر مختلف كل مرة. لو الاسم مكتوب جوه الـ component، التلات كروت هيطلعوا نسخة من بعض. اعمل الاسم **مدخل** زي أي دالة:

~~~react 260 كارت واحد، تلات خدمات App.jsx
import './App.css';

function ServiceCard(props) {
  return (
    <article className="service">
      <h3>{props.name}</h3>
      <p>{props.price} جنيه</p>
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

انت بتستخدم props من أول يوم: [[src]] و [[alt]] و [[className]] في [[<img>]] كلها props. الفرق إن عناصر HTML ليها أسامي محددة، و **الـ components بتاعتك انت اللي بتختار أساميها**.

---

## ١. الخطوتين: الأب يبعت، والابن يستلم

**الأب بيبعت.** النص بين علامات تنصيص، وأي حاجة تانية بين [[{ }]]: رقم، أو object، أو دالة. وكلمة لوحدها زي [[<ServiceCard popular />]] معناها [[popular={true}]].

**الابن بيستلم object واحد.** React بتنادي [[ServiceCard(props)]]. الشكلين دول نفس الحاجة:

~~~jsx
function ServiceCard(props) {
  return <h3>{props.name}: {props.price}</h3>
}

function ServiceCard({ name, price }) {
  return <h3>{name}: {price}</h3>
}
~~~

التاني هو اللي هتشوفه في كل حتة: destructuring بيطلّع كل خانة في متغير باسمها. ركّز في [[{ }]] جوه [[( )]]: من غيرهم بتاخد الـ object كله.

والاتنين بقوا مستقلين: تغيّر السعر في الأب من غير ما تفتح ملف الكارت، وتغيّر شكل الكارت من غير ما تعرف مين بيستخدمه.

---

## ٢. نوع الـ props: المحرر يعرف الكارت محتاج إيه

الصناديق فوق [[.jsx]]. انقل الكارت لـ [[src/App.tsx]] في [[react-lab]]، والمحرر هيعلّم على [[name]]: [[Binding element 'name' implicitly has an 'any' type]]، يعني «مقلتليش ده إيه». تعالى نقوله، على ٣ خطوات.

**١) النوع في مكانه.** بعد القوس نقطتين، وبعدهم شكل الـ object:

~~~tsx
function ServiceCard({ name, price }: { name: string; price: number }) {
~~~

فيه زوجين أقواس: الأول بيطلّع الخانات، والتاني بيوصفها.

**٢) النوع باسم.** أول ما يطول، اكتبه لوحده فوق:

~~~tsx src/App.tsx
type ServiceCardProps = {
  name: string
  price: number
  kind?: 'clinic' | 'salon'
}

function ServiceCard({ name, price, kind = 'clinic' }: ServiceCardProps) {
  return <h3 className={kind}>{name}: {price}</h3>
}
~~~

**٣) اختياري، وواحد من كذا.** [[?]] معناها «ممكن متتبعتش». والخط الرأسي معناه «أو»: [[kind]] لازم تبقى واحدة من النصين دول بالظبط.

ودلوقتي اللي بيستخدم الكارت غلط بيتقاله وهو بيكتب. ٣ استخدامات، و [[npm run build]] قال:

~~~text tsc
<ServiceCard name="متابعة" />
  Property 'price' is missing in type '{ name: string; }' but required in type 'ServiceCardProps'.

<ServiceCard name="تنضيف" price="450" />
  Type 'string' is not assignable to type 'number'.

<ServiceCard name="صبغة" price={600} kind="saloon" />
  Type '"saloon"' is not assignable to type '"clinic" | "salon" | undefined'. Did you mean '"salon"'?
~~~

الصفحة نفسها بتشتغل في [[npm run dev]] مع التلاتة، لأن Vite بيشيل الأنواع من غير ما يفحصها. المحرر والـ build هما اللي بيمسكوا.

---

## ٣. القيمة الافتراضية، والـ [[null]] اللي بيعدّي منها

[[price = 100]] في الـ destructuring معناها «لو مجاش سعر، خليه 100». **توقّع:** الأربع سطور دول، كل واحد هيعرض كام؟

~~~react 200 قبل ما تبص على النتيجة، اكتب ٤ أرقام App.jsx
function Service({ name, price = 100 }) {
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

الافتراضي اشتغل مع **الناقص و [[undefined]] بس**. [[0]] قيمة حقيقية فبتفضل، و [[null]] كمان بتفضل، وبتظهر فاضية. ودي بتوجع لأن قواعد البيانات بترجّع [[null]] للخانة الفاضية. لو عايز تمسك الاتنين: [[{price ?? 'بيتحدد بعد الكشف'}]]. ([[??]] يعني: لو الشمال [[null]] أو [[undefined]] خد اليمين.) ونوعها ساعتها [[price?: number | null]].

---

## ٤. الـ props بتتغيّر مع الوقت، بس من فوق

الابن ده بيعرض وقت. مفيش جواه أي حاجة بتحسب وقت ولا بتستنى:

~~~react 230 بص على الـ Console كل ثانية main.jsx
import { createRoot } from 'react-dom/client';

let lastProps = null;

function Clock(props) {
  console.log('time =', props.time, '| نفس الـ object؟', props === lastProps);
  lastProps = props;   // للتجربة بس: متغيّرش متغيرات برّه الـ component في كودك
  return <h2>{props.time}</h2>;
}

const root = createRoot(document.getElementById('root'));
function draw() {
  root.render(<Clock time={new Date().toLocaleTimeString('ar-EG')} />);
}
draw();
const timer = setInterval(draw, 1000);               // ده بيلعب دور الأب
setTimeout(() => clearInterval(timer), 5000);        // كفاية 5 ثواني
~~~

كل سطر فيه وقت جديد، و [[نفس الـ object؟ false]] كل مرة. يعني الـ props **لقطة**: كل رسمة ليها object جديد، والقديم بيترمي. الابن مش «بيتحدّث»، ده بيتنادى تاني بمدخلات تانية.

### طب لو الابن غيّرها بنفسه؟

~~~react 170 crash App.jsx
function Service(props) {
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

React قافلة الـ object، بس **في التطوير بس**: نسخة إنتاج من نفس الملف عرضت «مجاني» من غير أي رسالة. وليه القاعدة أصلًا؟ لو الابن غيّر قيمة الأب باعتها، الأب فاكر حاجة والشاشة فيها حاجة تانية. محتاج تحسب من الـ prop؟ متغير جديد: [[const label = name.trim()]].

---

## ٥. تعدّي الـ props بالجملة (spread)

component بيلف واحد تاني وبيعدّيله كل اللي جاله:

~~~jsx
function FeaturedService(props) {
  return <div className="featured"><ServiceCard {...props} /></div>
}
~~~

[[{...props}]] معناها «حط كل خانات الـ object ده كـ attributes». أقصر من كتابتهم بالاسم، بس مبتقولش إيه اللي بيعدّي. وثائق React بتقول استخدمها بحساب: لو لقيتها في كل component تاني، غالبًا الأحسن تبعت المحتوى جاهز، وده الدرس الجاي.

### «React does not recognize the ... prop»

الفخ إنك تعدّيهم لعنصر HTML:

~~~react 100 اقرا الـ Console وصلّحها App.jsx
function Badge(props) {
  return <span {...props}>{props.isPopular ? 'الأكتر طلبًا' : 'خدمة'}</span>;
}

export default function App() {
  return <Badge isPopular={true} title="حجزها 40 واحد الأسبوع ده" />;
}
~~~

~~~text الـ Console
React does not recognize the $__btisPopular$__bt prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase $__btispopular$__bt instead. If you accidentally passed it from a parent component, remove it from the DOM element.
~~~

[[title]] خاصية HTML سليمة، و [[isPopular]] بتاعتك انت. خد اللي يخصك بالاسم، وعدّي الباقي:

~~~jsx
function Badge({ isPopular, ...rest }) {
  return <span {...rest}>{isPopular ? 'الأكتر طلبًا' : 'خدمة'}</span>
}
~~~

[[...rest]] بيلم كل اللي متاخدش بالاسم. ونفس الرسالة ليها ٣ أسباب تانية: عايز تعلّق نص على العنصر (اكتبه [[data-popular]])، أو خاصية جديدة في المتصفح و React لسه متعرفهاش (اكتبها بحروف صغيرة كلها)، أو كتبت اسم الـ component بحرف صغير.

---

## ٦. دالة كـ prop: زرار بيبلّغ الأب

~~~react 100 دوس وشوف الـ Console App.tsx
type BookButtonProps = {
  label: string;
  variant?: 'primary' | 'ghost';
  onClick: () => void;
};

function BookButton({ label, variant = 'primary', onClick }: BookButtonProps) {
  return <button className={'btn btn-' + variant} onClick={onClick}>{label}</button>;
}

export default function App() {
  return <BookButton label="احجز دورك" onClick={() => alert('اتحجز')} />;
}
~~~

[[() => void]] نوع دالة مبتاخدش حاجة ومبترجّعش حاجة مهمة. الابن بيناديها لما يتداس، ومش عارف هي بتعمل إيه. **البيانات بتنزل props، والأخبار بتطلع بنداء دالة.** (جوه الدرس [[alert]] بيتكتب في الـ Console.)

وخد بالك من [[() =>]]: لو كتبت [[onClick={alert('اتحجز')}]] الـ alert هيطلع وقت الرسم، مش وقت الضغط.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[price={300}]] | أي حاجة غير النص بين [[{ }]] |
| [[function Card({ name })]] | الابن بيستلم object وبياخد منه بالاسم |
| [[name: string]] و [[price?: number]] | إجباري نص، واختياري رقم |
| [[variant = 'primary']] | للناقص و [[undefined]] بس، مش [[null]] ولا [[0]] |
| [[{...rest}]] | عدّي الباقي، بعد ما تاخد اللي يخصك |
| الـ props | لقطة للقراية بس. اللي يغيّرها هو الأب |`,
          lines: [
            R`شكل الـ props باسم، عشان المحرر يفحص أي استخدام.`,
            R`كلام الزرار: نص، وإجباري لأن مفيش [[?]].`,
            R`اختياري بسبب [[?]]، وقيمته واحدة من النصين دول.`,
            R`دالة الأب هيبعتها، والزرار هيناديها.`,
            R`قفلة النوع.`,
            R`بياخد الخانات التلاتة، و [[primary]] لو [[variant]] مجاتش.`,
            R`الـ class بتتبني من [[variant]]، والدالة بتتوصّل من غير ما تتنادى.`,
            R`قفلة [[BookButton]].`,
            R`الأب: هو اللي بيقرر الكلام والتصرف.`,
            R`النص بين تنصيص، والدالة بين أقواس. و [[variant]] مبعتناهاش.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ابني:** خلّي [[DoctorCard]] ياخد [[name]] و [[specialty]] و [[years]]، واعرضه للتلات دكاترة دول بالترتيب: د. سلمى (أسنان، 12 سنة)، د. كريم (علاج طبيعي، 17 سنة)، د. هبة (جلدية، 20 سنة). السنين رقم مش نص. (من قسم ١)`,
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
                  { say: R`[[DoctorCard]] اترسم ٣ مرات`, run: R`if (!component('DoctorCard')) throw new Error('DoctorCard لازم يتعرّف برّه أي component تاني'); return renders('DoctorCard') === 3` },
                  { say: R`التلات أسامي بالترتيب`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return $$('article h3').map(h => ar(h.textContent)).join('|') === 'د. سلمي|د. كريم|د. هبه'` },
                  { say: R`التخصص والسنين جنب كل اسم`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const p = $$('article p').map(x => ar(x.textContent)), n = (t, k) => new RegExp('(^|\\D)' + k + '(\\D|$)').test(t); return p.length === 3 && p[0].includes('اسنان') && n(p[0], 12) && p[1].includes('علاج طبيعي') && n(p[1], 17) && p[2].includes('جلديه') && n(p[2], 20)` },
                  { say: R`الكارت بيكتب أي دكتور تبعتهوله`, run: R`const c = text(await render('DoctorCard', { name: 'د. تجربة', specialty: 'عيون', years: 3 })); return c.includes('د. تجربة') && c.includes('عيون') && /(^|\D)3(\D|$)/.test(c) && !/سلمى|كريم|هبة|أسنان|طبيعي|جلدية/.test(c)` },
                  { say: R`السنين وصلت للابن رقم، مش نص`, run: R`const y = made('App').filter(x => x.name === 'DoctorCard').map(x => x.props.years); return y.length === 3 && y.every(v => typeof v === 'number')` }
                ],
                bad: [
                  { why: "من غير الأقواس: الـ object كله في name", code: R`function DoctorCard(name, specialty, years) {
  return <article><h3>{name}</h3><p>{specialty}، خبرة {years} سنة</p></article>;
}
export default function App() {
  return <main><DoctorCard name="د. سلمى" specialty="أسنان" years={12} /><DoctorCard name="د. كريم" specialty="علاج طبيعي" years={17} /><DoctorCard name="د. هبة" specialty="جلدية" years={20} /></main>;
}` },
                  { why: "السنين نص", code: R`function DoctorCard({ name, specialty, years }) {
  return <article><h3>{name}</h3><p>{specialty}، خبرة {years} سنة</p></article>;
}
export default function App() {
  return <main><DoctorCard name="د. سلمى" specialty="أسنان" years="12" /><DoctorCard name="د. كريم" specialty="علاج طبيعي" years="17" /><DoctorCard name="د. هبة" specialty="جلدية" years="20" /></main>;
}` },
                  { why: "رقم غلط لدكتورة سلمى", code: R`function DoctorCard({ name, specialty, years }) {
  return <article><h3>{name}</h3><p>{specialty}، خبرة {years} سنة</p></article>;
}
export default function App() {
  return <main><DoctorCard name="د. سلمى" specialty="أسنان" years={120} /><DoctorCard name="د. كريم" specialty="علاج طبيعي" years={17} /><DoctorCard name="د. هبة" specialty="جلدية" years={20} /></main>;
}` },
                  { why: "DoctorCard متعرّف جوه App", code: R`export default function App() { function DoctorCard({ name, specialty, years }) { return <article><h3>{name}</h3><p>{specialty}، خبرة {years} سنة</p></article>; } return <main><DoctorCard name="د. سلمى" specialty="أسنان" years={12} /><DoctorCard name="د. كريم" specialty="علاج طبيعي" years={17} /><DoctorCard name="د. هبة" specialty="جلدية" years={20} /></main>; }` }
                ],
                also: [R`const DoctorCard = props => (
  <article><h3>{props.name}</h3><p>{props.specialty}، خبرة {props.years} سنة</p></article>
);
const selma = { name: 'د. سلمى', specialty: 'أسنان', years: 12 };
export default function App() {
  return <main><DoctorCard {...selma} /><DoctorCard name="د. كريم" specialty="علاج طبيعي" years={10 + 7} /><DoctorCard name="د. هبة" specialty="جلدية" years={20} /></main>;
}`] },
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
      <DoctorCard name="د. كريم" specialty="علاج طبيعي" years={17} />
      <DoctorCard name="د. هبة" specialty="جلدية" years={20} />
    </main>
  );
}
~~~

- [[years={12}]] رقم، و [[years="12"]] نص. الشكل واحد هنا، بس لو حبيت بعدين تعمل [[years + 1]] النص هيديك [[121]].
- **الغلطة الشائعة:** [[function DoctorCard(name, specialty, years)]] من غير [[{ }]]. الـ component بياخد parameter **واحد**، فـ [[name]] هيبقى الـ object كله والصفحة هتقع.` },
            { lvl: "تطبيق", t: R`**اكتب النوع:** الـ component ده شغال، بس من غير أنواع. اكتب نوع الـ props بتاعته: الاسم نص، والدقايق رقم، والملاحظة نص ومش كل خدمة ليها ملاحظة، والحالة [['open']] أو [['full']] بس. المربع مبيفحصش الأنواع، فالشروط بتقرا اللي كتبته. (من قسم ٢)`,
              done: R`الشروط ✓. وبعدها الصقه في [[src/App.tsx]] في [[react-lab]]، واعمل [[npm run build]]: مفيش اعتراض.`,
              work: { react: true, h: 190, file: "App.tsx",
                start: R`function ServiceLine({ name, minutes, note, status }) {
  return (
    <p>
      <b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}
    </p>
  );
}

export default function App() {
  return (
    <main>
      <ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" />
      <ServiceLine name="تقويم" minutes={60} status="full" />
    </main>
  );
}`,
                checks: [
                  { say: R`[[name]] نص و [[minutes]] رقم، والاتنين إجباري`, run: R`const c = src.replace(/\/\*[^]*?\*\/|\/\/.*/g, '').replace(/"/g, "'"), alias = n => (c.match(new RegExp('type\\s+' + n + '\\s*=\\s*([^;{]+?)(?=;|\\n\\s*(?:\\n|type|interface|function|const|export|let))')) || [])[1]; const head = c.match(/ServiceLine\b[^=(]*(?:=\s*)?(?:function\s*)?\(([^]*?)\)\s*(?::[^={]+)?(?:=>|\{\s*\n|\{\s*(?:return|const|if))/), named = (head && head[1].match(/:\s*([A-Z]\w*)\s*$/) || c.match(/ServiceLine\s*:\s*(?:React\.)?(?:FC|FunctionComponent)<\s*(\w+)\s*>/) || [])[1], body = named ? (c.match(new RegExp('(?:type\\s+' + named + '\\s*=|interface\\s+' + named + ')\\s*\\{([^]*?)\\}')) || [])[1] : head && (head[1].match(/:\s*\{([^]*)\}\s*$/) || [])[1]; if (!body) throw new Error('النوع مش متوصّل بـ ServiceLine'); const field = n => { const m = body.match(new RegExp('(?:^|[;,\\s])' + n + '\\s*(\\?)?\\s*:\\s*((?:[^;,\\n]|\\n\\s*(?=\\|))+)')); if (!m) return ''; let v = m[2].trim(); for (let i = 0; i < 3 && /^[A-Z]\w*$/.test(v) && alias(v); i++) v = alias(v).trim(); return (m[1] || '') + v.replace(/[()]/g, '').split('|').map(x => x.trim()).filter(Boolean).filter(x => !(m[1] && x === 'undefined')).sort().join('|'); }; return field('name') === 'string' && field('minutes') === 'number'` },
                  { say: R`[[note]] نص واختيارية`, run: R`const c = src.replace(/\/\*[^]*?\*\/|\/\/.*/g, '').replace(/"/g, "'"), alias = n => (c.match(new RegExp('type\\s+' + n + '\\s*=\\s*([^;{]+?)(?=;|\\n\\s*(?:\\n|type|interface|function|const|export|let))')) || [])[1]; const head = c.match(/ServiceLine\b[^=(]*(?:=\s*)?(?:function\s*)?\(([^]*?)\)\s*(?::[^={]+)?(?:=>|\{\s*\n|\{\s*(?:return|const|if))/), named = (head && head[1].match(/:\s*([A-Z]\w*)\s*$/) || c.match(/ServiceLine\s*:\s*(?:React\.)?(?:FC|FunctionComponent)<\s*(\w+)\s*>/) || [])[1], body = named ? (c.match(new RegExp('(?:type\\s+' + named + '\\s*=|interface\\s+' + named + ')\\s*\\{([^]*?)\\}')) || [])[1] : head && (head[1].match(/:\s*\{([^]*)\}\s*$/) || [])[1]; if (!body) throw new Error('النوع مش متوصّل بـ ServiceLine'); const field = n => { const m = body.match(new RegExp('(?:^|[;,\\s])' + n + '\\s*(\\?)?\\s*:\\s*((?:[^;,\\n]|\\n\\s*(?=\\|))+)')); if (!m) return ''; let v = m[2].trim(); for (let i = 0; i < 3 && /^[A-Z]\w*$/.test(v) && alias(v); i++) v = alias(v).trim(); return (m[1] || '') + v.replace(/[()]/g, '').split('|').map(x => x.trim()).filter(Boolean).filter(x => !(m[1] && x === 'undefined')).sort().join('|'); }; return field('note') === '?string'` },
                  { say: R`[[status]] واحدة من [['open']] و [['full']] بس، ومفيش قيمة تالتة`, run: R`const c = src.replace(/\/\*[^]*?\*\/|\/\/.*/g, '').replace(/"/g, "'"), alias = n => (c.match(new RegExp('type\\s+' + n + '\\s*=\\s*([^;{]+?)(?=;|\\n\\s*(?:\\n|type|interface|function|const|export|let))')) || [])[1]; const head = c.match(/ServiceLine\b[^=(]*(?:=\s*)?(?:function\s*)?\(([^]*?)\)\s*(?::[^={]+)?(?:=>|\{\s*\n|\{\s*(?:return|const|if))/), named = (head && head[1].match(/:\s*([A-Z]\w*)\s*$/) || c.match(/ServiceLine\s*:\s*(?:React\.)?(?:FC|FunctionComponent)<\s*(\w+)\s*>/) || [])[1], body = named ? (c.match(new RegExp('(?:type\\s+' + named + '\\s*=|interface\\s+' + named + ')\\s*\\{([^]*?)\\}')) || [])[1] : head && (head[1].match(/:\s*\{([^]*)\}\s*$/) || [])[1]; if (!body) throw new Error('النوع مش متوصّل بـ ServiceLine'); const field = n => { const m = body.match(new RegExp('(?:^|[;,\\s])' + n + '\\s*(\\?)?\\s*:\\s*((?:[^;,\\n]|\\n\\s*(?=\\|))+)')); if (!m) return ''; let v = m[2].trim(); for (let i = 0; i < 3 && /^[A-Z]\w*$/.test(v) && alias(v); i++) v = alias(v).trim(); return (m[1] || '') + v.replace(/[()]/g, '').split('|').map(x => x.trim()).filter(Boolean).filter(x => !(m[1] && x === 'undefined')).sort().join('|'); }; return field('status') === "'full'|'open'"` },
                  { say: R`الصفحة زي ما هي`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); if (!component('ServiceLine')) throw new Error('ServiceLine لازم يتعرّف برّه أي component تاني'); const p = $$('main p').map(x => ar(x.textContent)); return p.length === 2 && p[0].includes('كشف') && p[0].includes('فاضي') && p[0].includes('هات البطاقه') && p[1].includes('تقويم') && p[1].includes('مليان')` }
                ],
                bad: [
                  { why: "النوع مكتوب ومش متوصّل بالـ component", code: R`type ServiceLineProps = { name: string; minutes: number; note?: string; status: 'open' | 'full' };
function ServiceLine({ name, minutes, note, status }) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return <main><ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" /><ServiceLine name="تقويم" minutes={60} status="full" /></main>;
}` },
                  { why: "note إجبارية: الخدمة التانية مش هتعدّي", code: R`type ServiceLineProps = { name: string; minutes: number; note: string; status: 'open' | 'full' };
function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return <main><ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" /><ServiceLine name="تقويم" minutes={60} status="full" /></main>;
}` },
                  { why: "status أي نص", code: R`type ServiceLineProps = { name: string; minutes: number; note?: string; status: string };
function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return <main><ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" /><ServiceLine name="تقويم" minutes={60} status="full" /></main>;
}` },
                  { why: "الدقايق رقم أو نص", code: R`type ServiceLineProps = {
  name: string
  minutes: number | string
  note?: string
  status: 'open' | 'full'
}
function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return (
    <main>
      <ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" />
      <ServiceLine name="تقويم" minutes={60} status="full" />
    </main>
  );
}` },
                  { why: "أي نص بقى مسموح في status", code: R`type ServiceLineProps = {
  name: string
  minutes: number
  note?: string
  status: 'open' | 'full' | string
}
function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return (
    <main>
      <ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" />
      <ServiceLine name="تقويم" minutes={60} status="full" />
    </main>
  );
}` },
                  { why: "قيمة تالتة محدش طلبها", code: R`type ServiceLineProps = {
  name: string
  minutes: number
  note?: string
  status: 'open' | 'full' | 'closed'
}
function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return (
    <main>
      <ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" />
      <ServiceLine name="تقويم" minutes={60} status="full" />
    </main>
  );
}` }
                ],
                also: [R`type Status = 'open' | 'full'
type ServiceLineProps = {
  name: string
  minutes: number
  note?: string
  status: Status
}
function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return (
    <main>
      <ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" />
      <ServiceLine name="تقويم" minutes={60} status="full" />
    </main>
  );
}`, R`function ServiceLine({ name, minutes, note, status }: { status: "full" | "open"; name: string; minutes: number; note?: string }) {
  return <p><b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}</p>;
}
export default function App() {
  return <main><ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" /><ServiceLine name="تقويم" minutes={60} status="full" /></main>;
}`, R`interface Props {
  name: string;
  minutes: number;
  note?: string;
  status: 'open' | 'full';
}
const ServiceLine = (props: Props) => <p><b>{props.name}</b> ({props.minutes} دقيقة) {props.status === 'open' ? 'فاضي' : 'مليان'} {props.note}</p>;
export default function App() {
  return <main><ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" /><ServiceLine name="تقويم" minutes={60} status="full" /></main>;
}`] },
              sol: R`~~~react 190 App.tsx
type ServiceLineProps = {
  name: string;
  minutes: number;
  note?: string;
  status: 'open' | 'full';
};

function ServiceLine({ name, minutes, note, status }: ServiceLineProps) {
  return (
    <p>
      <b>{name}</b> ({minutes} دقيقة) {status === 'open' ? 'فاضي' : 'مليان'} {note}
    </p>
  );
}

export default function App() {
  return (
    <main>
      <ServiceLine name="كشف" minutes={20} status="open" note="هات البطاقة" />
      <ServiceLine name="تقويم" minutes={60} status="full" />
    </main>
  );
}
~~~

- [[note?]] لأن «تقويم» مبعتهاش. من غير [[?]] الـ build بيقف عند السطر ده: [[Property 'note' is missing]].
- [[status: string]] كانت هتعدّي، بس لو حد كتب [["opne"]] الصفحة تقول «مليان» ومحدش يعرف ليه.
- **الغلطة الشائعة:** تكتب النوع فوق وتنسى [[: ServiceLineProps]] جوه القوس. النوع موجود ومحدش بيستخدمه.` },
            { lvl: "تطبيق", t: R`**اقرا tsc وصلّح:** زميلك استخدم [[ServiceLine]] من التمرين اللي فات ٣ مرات، والـ build وقف بـ ٣ رسايل. لكل رسالة اكتب السطر بعد التصليح. (من قسم ٢)

~~~text npm run build
App.tsx(3,8):  error TS2741: Property 'minutes' is missing in type
               '{ name: string; status: "open"; }' but required in type 'ServiceLineProps'.
App.tsx(4,33): error TS2322: Type 'string' is not assignable to type 'number'.
App.tsx(5,47): error TS2820: Type '"opened"' is not assignable to type
               '"open" | "full"'. Did you mean '"open"'?
~~~

~~~tsx App.tsx (سطر ٣ و ٤ و ٥)
      <ServiceLine name="أشعة" status="open" />
      <ServiceLine name="تنضيف" minutes="40" status="full" />
      <ServiceLine name="متابعة" minutes={10} status="opened" />
~~~`,
              done: R`٣ سطور متصلّحة، والنوع نفسه متلمسش.`,
              sol: R`~~~tsx
      <ServiceLine name="أشعة" minutes={15} status="open" />
      <ServiceLine name="تنضيف" minutes={40} status="full" />
      <ServiceLine name="متابعة" minutes={10} status="open" />
~~~

- [[(3,8)]] سطر ٣ حرف ٨. وأول رسالة فيها حتتين مهمين: [[is missing]]، واسم الخانة [[minutes]].
- **not assignable to** معناها «اللي بعتّه مش من النوع المطلوب». الشمال اللي انت بعتّه، واليمين المطلوب.
- **الحل اللي بيخبّي المشكلة:** تغيّر النوع لـ [[minutes?: number | string]] عشان الرسايل تسكت. الكارت بعدها هيعرض « دقيقة» من غير رقم. صلّح اللي بيبعت، مش النوع.` },
            { lvl: "تطبيق", t: R`**صلّح:** السيرفر بيبعت [[null]] للخدمة اللي سعرها لسه متحددش. الكارت التالت طالع «السعر: جنيه» والرابع «السعر: 0 جنيه». المطلوب: [[null]] والناقص يعرضوا «بيتحدد بعد الكشف»، والصفر يعرض «مجاني». (من قسم ٣)`,
              done: R`الأربع كروت: 300 جنيه، بيتحدد بعد الكشف، بيتحدد بعد الكشف، مجاني.`,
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
                  { say: R`الكشف [[300 جنيه]]، وأي سعر تاني بيتكتب رقم ومعاه «جنيه»`, run: R`if (!component('Service')) throw new Error('Service لازم يتعرّف برّه أي component تاني'); const c = text(await render('Service', { name: 'تجربة', price: 75 })); return $$('p').length >= 4 && /300 جنيه/.test($$('p')[0].textContent) && /75 جنيه/.test(c)` },
                  { say: R`الناقص و [[null]]: «بيتحدد بعد الكشف»، من غير كلمة «جنيه»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const p = $$('p').slice(1, 3).map(x => ar(x.textContent)); return p.length === 2 && p.every(t => t.includes('بيتحدد بعد الكشف') && !t.includes('جنيه') && !/null|undefined/.test(t))` },
                  { say: R`الصفر بقى «مجاني»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); const t = ar(text(await render('Service', { name: 'تجربة', price: 0 }))); return t.includes('مجاني') && !t.includes('0') && !t.includes('جنيه') && ar($$('p')[3].textContent).includes('مجاني')` },
                  { say: R`[[App]] متغيّرتش: لسه بتبعت [[null]] و [[0]]`, run: R`const v = made('App').filter(x => x.name === 'Service').map(x => x.props.price); return v.length === 4 && v[0] === 300 && v[1] === undefined && v[2] === null && v[3] === 0` }
                ],
                bad: [
                  { why: "|| بتمسك الصفر كمان", code: R`function Service({ name, price }) {
  return <p>{name}، السعر: {price ? price + ' جنيه' : 'بيتحدد بعد الكشف'}</p>;
}
export default function App() {
  return <main><Service name="كشف" price={300} /><Service name="تقويم" /><Service name="زراعة" price={null} /><Service name="استشارة أونلاين" price={0} /></main>;
}` },
                  { why: "الأب اتغيّر بدل الابن", code: R`function Service({ name, price }) {
  return <p>{name}، السعر: {price}</p>;
}
export default function App() {
  return <main><Service name="كشف" price="300 جنيه" /><Service name="تقويم" price="بيتحدد بعد الكشف" /><Service name="زراعة" price="بيتحدد بعد الكشف" /><Service name="استشارة أونلاين" price="مجاني" /></main>;
}` },
                  { why: "?? من غير حالة مجاني، وجنيه بعد كله", code: R`function Service({ name, price }) {
  return <p>{name}، السعر: {price ?? 'بيتحدد بعد الكشف'} جنيه</p>;
}
export default function App() {
  return <main><Service name="كشف" price={300} /><Service name="تقويم" /><Service name="زراعة" price={null} /><Service name="استشارة أونلاين" price={0} /></main>;
}` }
                ],
                also: [R`const Service = ({ name, price }) => (
  <p>{name}، السعر: {price === 0 ? 'مجاني' : price == null ? 'بيتحدد بعد الكشف' : $__bt$__{price} جنيه$__bt}</p>
);
export default function App() {
  return <main><Service name="كشف" price={300} /><Service name="تقويم" /><Service name="زراعة" price={null} /><Service name="استشارة أونلاين" price={0} /></main>;
}`] },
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
- دالة صغيرة برّه الـ component أوضح من ٣ شروط جوه الـ JSX، وتقدر تختبرها لوحدها. هتستخدمها في المشاريع.` },
            { lvl: "تطبيق", t: R`**صلّح التحذير:** [[Chip]] بيعدّي كل حاجة لـ [[<span>]]، فالـ Console أحمر. كل [[Chip]] ياخد class اسمها [[chip]] ومعاها اسم الـ [[tone]]. و [[text]] و [[tone]] و [[isLive]] بتوعنا احنا، فميوصلوش للـ HTML بأساميهم. وأي خاصية HTML تانية الأب يبعتها توصل، حتى اللي لسه محدش فكّر فيها. (من قسم ٥)`,
              done: R`الـ Console فاضي، و [[id]] و [[title]] واصلين، والـ class صح، ومفيش [[tone]] ولا [[text]] في تاب Elements.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import './App.css';

function Chip(props) {
  return <span {...props}>{props.text}</span>;
}

export default function App() {
  return (
    <p>
      <Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد 10 مساءً" />{' '}
      <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك 9" />
    </p>
  );
}
//// App.css
.chip { padding: 2px 12px; border-radius: 99px; }
.green { background: #dff3ee; }
.red { background: #fbe1dd; }`,
                checks: [
                  { say: R`الأول [[chip green]] والتاني [[chip red]]، والكلام ظاهر`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); if (!component('Chip')) throw new Error('Chip لازم يتعرّف برّه أي component تاني'); return !!$('span#open.chip.green') && !!$('span#busy.chip.red') && ar(text('#open')).includes('مفتوح') && ar(text('#busy')).includes('زحمه')` },
                  { say: R`[[title]] واصل للاتنين، ومفيش [[tone]] ولا [[text]] ولا [[islive]] على الـ HTML`, run: R`return $('#open').title === 'لحد 10 مساءً' && $('#busy').title === 'قدّامك 9' && !$('span[tone], span[text], span[islive]')` },
                  { say: R`خاصية جديدة الأب يزوّدها (زي [[lang]]) توصل من غير ما تعدّل [[Chip]]`, run: R`const c = await render('Chip', { text: 'x', tone: 'green', isLive: true, lang: 'en', tabIndex: 0 }); return !!c.querySelector('span.chip.green[lang=en][tabindex="0"]')` },
                  { say: R`الـ Console من غير أحمر، حتى والأب بيبعت [[isLive]]`, run: R`await render('Chip', { text: 'x', tone: 'red', isLive: true }); return $$('p span').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "isLive لسه رايحة للـ span", code: R`function Chip({ text, tone, ...rest }) {
  return <span className={'chip ' + tone} {...rest}>{text}</span>;
}
export default function App() {
  return <p><Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد 10 مساءً" /> <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك 9" /></p>;
}` },
                  { why: "id و title مكتوبين بالاسم", code: R`function Chip({ text, tone, id, title }) {
  return <span className={'chip ' + tone} id={id} title={title}>{text}</span>;
}
export default function App() {
  return <p><Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد 10 مساءً" /> <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك 9" /></p>;
}` },
                  { why: "isLive اتكتبت islive زي ما الرسالة اقترحت، فوصلت للـ HTML", code: R`import './App.css';

function Chip({ text, tone, isLive, ...rest }) {
  return <span className={'chip ' + tone} islive={String(isLive)} {...rest}>{text}</span>;
}
export default function App() {
  return (
    <p>
      <Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد 10 مساءً" />{' '}
      <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك 9" />
    </p>
  );
}
//// App.css
.chip { padding: 2px 12px; border-radius: 99px; }
.green { background: #dff3ee; }
.red { background: #fbe1dd; }` },
                  { why: "الأب بطّل يبعت isLive، و Chip لسه بيعدّيها", code: R`import './App.css';
function Chip({ text, tone, ...rest }) {
  return <span className={'chip ' + tone} {...rest}>{text}</span>;
}
export default function App() {
  return <p><Chip text="مفتوح" tone="green" id="open" title="لحد 10 مساءً" /> <Chip text="زحمة" tone="red" id="busy" title="قدّامك 9" /></p>;
}
//// App.css
.chip { padding: 2px 12px; }` }
                ],
                also: [R`import './App.css';
const Chip = props => {
  const { text, tone, isLive, ...html } = props;
  return <span {...html} data-live={isLive ? 'yes' : 'no'} className={$__btchip $__{tone}$__bt}>{text}</span>;
};
export default function App() {
  return <p><Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد 10 مساءً" /> <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك 9" /></p>;
}
//// App.css
.chip { padding: 2px 12px; border-radius: 99px; }`] },
              sol: R`~~~react 150 App.jsx
import './App.css';

function Chip({ text, tone, isLive, ...rest }) {
  return <span className={'chip ' + tone} data-live={isLive} {...rest}>{text}</span>;
}

export default function App() {
  return (
    <p>
      <Chip text="مفتوح" tone="green" isLive={true} id="open" title="لحد 10 مساءً" />{' '}
      <Chip text="زحمة" tone="red" isLive={false} id="busy" title="قدّامك 9" />
    </p>
  );
}
//// App.css
.chip { padding: 2px 12px; border-radius: 99px; }
.green { background: #dff3ee; }
.red { background: #fbe1dd; }
~~~

- ٣ خانات بتاعتنا اتاخدت بالاسم، و [[...rest]] فيها الباقي مهما كان.
- [[isLive]] وصلت كـ [[data-live]] عشان حد يستخدمها (اختبار مثلًا). لو محدش محتاجها، متبعتهاش من الأب أصلًا: لو خدتها بالاسم وسبتها، ESLint هيقول [['isLive' is defined but never used]] و [[npm run lint]] هيقع.
- **اللي بيعدّي بالعين:** [[tone]] و [[text]] بحروف صغيرة، فـ React مطلّعتش عليهم تحذير وحطتهم في الـ HTML. التحذير جه على [[isLive]] بس.
- مكان [[{...rest}]] مهم: اللي بعد بيكسب، فلو الأب بعت [[className]] هتغلب بتاعتك.` },
            { lvl: "تحدي", t: R`**مين المفروض يغيّرها؟** [[waiting]] هو عدد المستنيين **ومعاهم انت**، فاللي قدّامك أقل منه بواحد. الكود ده بينقّصه جوه الـ prop نفسها. شغّله واقرا الـ error، وصلّحه: الابن يعرض «قدّامك 4» لما توصله 5، و «دورك دلوقتي» لما توصله 1، من غير ما قيمة [[waiting]] تتغير جواه. (من قسم ٤)`,
              done: R`الصفحة ظاهرة، والرقم صح مع 5 ومع 1، و [[waiting]] معناها واحد من أول الدالة لآخرها.`,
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
                  { say: R`الأول «قدّامك 4»، والتاني «دورك دلوقتي»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); if (!component('Queue')) throw new Error('Queue لازم يتعرّف برّه أي component تاني'); const p = $$('main p').map(x => ar(x.textContent)); return p.length === 2 && /قدامك 4(\D|$)/.test(p[0]) && p[1].includes('دورك دلوقتي')` },
                  { say: R`وصح مع أي عدد: 3 يبقى «قدّامك 2»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return /قدامك 2(\D|$)/.test(ar(text(await render('Queue', Object.freeze({ waiting: 3 }))))) && /قدامك 11(\D|$)/.test(ar(text(await render('Queue', Object.freeze({ waiting: 12 })))))` },
                  { say: R`قيمة [[waiting]] معناها واحد من أول الدالة لآخرها: الحساب في متغير باسم تاني`, run: R`const c = src.replace(/\/\*[^]*?\*\/|\/\/.*/g, ''), names = ['waiting', ...[...c.matchAll(/\bwaiting\s*:\s*([A-Za-z_$][\w$]*)/g)].map(m => m[1])]; return !names.some(n => new RegExp('(?<![\\w$.])(?:props\\.)?' + n + '\\s*(?:[-+*/]=|--|\\+\\+)|(?:--|\\+\\+)\\s*(?:props\\.)?' + n + '\\b|(?<![\\w$.])' + n + '\\s*=(?![=>{])\\s*[^;,\\n}]*[-+]\\s*\\d').test(c))` },
                  { say: R`الأب لسه بيبعت 5 و 1`, run: R`return made('App').filter(x => x.name === 'Queue').map(x => x.props.waiting).join() === '5,1'` }
                ],
                bad: [
                  { why: "waiting بتتنقّص جوه الدالة بعد الـ destructuring", code: R`function Queue({ waiting }) {
  waiting = waiting - 1;
  return <p>{waiting > 0 ? 'قدّامك ' + waiting : 'دورك دلوقتي'}</p>;
}
export default function App() { return <main><Queue waiting={5} /><Queue waiting={1} /></main>; }` },
                  { why: "نفس الغلطة بـ +=", code: R`function Queue({ waiting }) {
  waiting += -1;
  return <p>{waiting > 0 ? 'قدّامك ' + waiting : 'دورك دلوقتي'}</p>;
}
export default function App() { return <main><Queue waiting={5} /><Queue waiting={1} /></main>; }` },
                  { why: "الأب اتغيّر عشان الرقم يطلع", code: R`function Queue({ waiting }) {
  return <p>{waiting > 0 ? 'قدّامك ' + waiting : 'دورك دلوقتي'}</p>;
}
export default function App() { return <main><Queue waiting={4} /><Queue waiting={0} /></main>; }` },
                  { why: "waiting جوه الدالة بقت معناها حاجة تانية", code: R`function Queue(props) {
  const waiting = props.waiting - 1;
  return <p>{waiting > 0 ? 'قدّامك ' + waiting : 'دورك دلوقتي'}</p>;
}
export default function App() {
  return (
    <main>
      <Queue waiting={5} />
      <Queue waiting={1} />
    </main>
  );
}` },
                  { why: "اسم تاني لنفس الـ prop، وبعدين اتغيّر", code: R`function Queue({ waiting: w }) {
  w = w - 1;
  return <p>{w > 0 ? 'قدّامك ' + w : 'دورك دلوقتي'}</p>;
}
export default function App() {
  return (
    <main>
      <Queue waiting={5} />
      <Queue waiting={1} />
    </main>
  );
}` }
                ],
                also: [R`function Queue({ waiting }) {
  const ahead = waiting - 1;
  return <p>{ahead === 0 ? 'دورك دلوقتي' : 'قدامك ' + ahead}</p>;
}
export default function App() {
  return (
    <main>
      <Queue waiting={5} />
      <Queue waiting={1} />
    </main>
  );
}`, R`function Queue(props) {
  const waiting = props.waiting;
  if (waiting === 1) return <p>دورك دلوقتي</p>;
  return <p>قدّامك {waiting - 1}</p>;
}
export default function App() { return <main><Queue waiting={5} /><Queue waiting={1} /></main>; }`, R`function Queue({ waiting = 0 }) {
  let ahead = waiting;
  ahead -= 1;
  return <p>{ahead > 0 ? $__btقدّامك $__{ahead}$__bt : 'دورك دلوقتي'}</p>;
}
export default function App() { return <main><Queue waiting={5} /><Queue waiting={1} /></main>; }`] },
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
- **الحل اللي شكله شغال وهو غلط:** [[function Queue({ waiting }) { waiting = waiting - 1; ... }]]. مفيش error، والرقم بيطلع صح. بس اللي هيقرا الدالة بعدك هيلاقي [[waiting]] معناها اتنين مختلفين في نفس المكان.
- وفي الحقيقة، لما واحد يخلّص، اللي بيقلّل الرقم هو **الأب** (أو السيرفر) ويبعت props جديدة.` }
          ],
          sol: R`الزرارين بيظهروا بكلامهم. اللي بعتله [[variant="ghost"]] الـ class بتاعه [[btn btn-ghost]]، والتاني [[btn btn-primary]] لأن الافتراضي اشتغل.

مع [[variant="red"]] الصفحة **بتفضل شغالة** والزرار بياخد [[btn-red]] من غير شكل، والمحرر و [[npm run build]] هما اللي بيعترضوا: [[Type '"red"' is not assignable to type '"primary" | "ghost" | undefined']]. الغلطة بتتمسك قبل ما توصل للمستخدم.`,
          ref: [{ t: "React: Passing Props to a Component", url: "https://react.dev/learn/passing-props-to-a-component" }, { t: "React: Unknown Prop Warning", url: "https://react.dev/warnings/unknown-prop" }, { t: "React: Using TypeScript", url: "https://react.dev/learn/typescript" }, { t: "React: react-hooks/immutability", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability" }]
        },
        {
          cmd: "children",
          title: "component يلف حوالين أي محتوى (composition)",
          learn: R`تعمل إطار (كارت، أو قسم، أو نافذة) يقبل أي محتوى جواه، وتعرف [[children]] بيوصل شكله إيه في كل حالة، وتستخدم Fragment في كل الأماكن اللي بتقبل حاجة واحدة.`,
          out: R`كارت واحد جواه قايمة مرة وفقرة وزرار مرة، وصف جدول سليم من غير [[<div>]] بيكسره.`,
          pre: [{ to: "react/props", why: R`[[children]] prop زي أي prop، بس بتوصل بطريقة تانية، ونوعها [[ReactNode]] بيتكتب زي الأنواع هناك` }, { to: "react/JSX", why: R`الـ Fragment ظهر هناك أول مرة` }],
          desc: R`[[children]] prop خاصة: أي حاجة تكتبها بين فتحة الـ component وقفلته بتوصله فيها. كده تعمل إطار يلف أي محتوى من غير ما يعرف هو إيه، وتبني الصفحة من قطع صغيرة جوه بعض بدل component واحد بياخد عشرين prop. ده اسمه **composition**.`,
          example: R`import type { ReactNode } from 'react'

type CardProps = { title: string; actions?: ReactNode; children: ReactNode }

function Card({ title, actions, children }: CardProps) {
  return (
    <section className="card">
      <header><b>{title}</b> {actions}</header>
      {children}
    </section>
  )
}
export default function App() {
  return <Card title="حجوزات النهارده" actions={<button>طباعة</button>}><p>مفيش حجوزات لسه.</p></Card>
}`,
          try: R`في صندوق قسم ١ استخدم نفس [[Card]] مرتين: مرة جواه قايمة، ومرة جواه فقرة ومن غير [[actions]]. وبعدين ابعت [[actions]] فيها زرارين جوه Fragment، وبعدها ابعتهم في array ([[ [<button/>, <button/>] ]]) وشوف الفرق في الـ Console.`,
          flag: "script",
          deep: {
            why: R`من غير composition الـ component بياخد [[showHeader]] و [[headerColor]] و [[showFooter]] لحد ما محدش يفهمه. أو بتعدّي بيانات على components مبتستخدمهاش عشان توصل لحد تحت (اسمها prop drilling).`,
            how: R`الـ JSX اللي بين الفتحة والقفلة بيتحط في [[props.children]]، وانت بتقرر مكانه بـ [[{children}]].

والمحتوى ده **الأب هو اللي عمله**، فالإطار بيستلمه جاهز. يعني لو الإطار نفسه اتغيّر واترسم من جديد، اللي جاله في [[children]] مش بيترسم معاه. هتقيسها بنفسك في درس «إمتى بيعيد الرسم».

وفيه فرق بين [[icon={Star}]] (بعتّ الـ component نفسه، والابن هو اللي يرسمه) و [[icon={<Star />}]] (بعتّ عنصر جاهز). الاتنين صح، بس لازم تعرف بتعمل أنهي.`,
            when: R`أي component شغلته «يلف» أو «يرتّب»: كارت، وقسم، ونافذة، وتقسيمة الصفحة كلها.`,
            mistakes: R`تكتب [[children.map(...)]]: بتشتغل مع ٣ أولاد وبتقع مع واحد (قسم ٢). وتلف خلايا جدول في [[<div>]] عشان الـ [[return]] ترضى (قسم ٣). وتقفل الـ component في نفسه [[<Card />]] وتحط المحتوى بعده، فمبيوصلش.`
          },
          teach: R`## المشكلة: الإطار واحد، واللي جواه بيتغيّر

صفحة الفرع فيها ٣ أقسام: الخدمات، والمواعيد، والعنوان. كلهم نفس الإطار (خط، وعنوان، ومسافة)، وكل واحد جواه حاجة مختلفة خالص. لو عملتها props هتكتب [[<Section text="..." table={...} button={...} />]]، وكل قسم جديد prop جديدة. الحل إن الإطار **ميعرفش** هو لافف حوالين إيه:

~~~react 330 نفس الإطار، ومحتوى مختلف App.tsx
import type { ReactNode } from 'react';
import './App.css';

type SectionProps = { title: string; children: ReactNode };

function Section({ title, children }: SectionProps) {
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
          <li>السبت للأربع: 9 لـ 9</li>
          <li>الخميس: 9 لـ 3</li>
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

اللي بين [[<Section>]] و [[</Section>]] وصل لوحده في prop اسمها [[children]]. تخيّلها فتحة في الإطار، والأب بيملاها. و [[ReactNode]] نوع جاهز من React معناه «أي حاجة تترسم»، و [[import type]] يعني بنستورد نوع بس، فالسطر بيتشال كله وقت الـ build.

---

## ١. فتحتين: [[children]]، و prop فيها JSX

محتاج مكان تاني للأزرار جنب العنوان؟ أي prop ينفع قيمتها تبقى JSX:

~~~react 150 App.tsx
import type { ReactNode } from 'react';

type CardProps = { title: string; actions?: ReactNode; children: ReactNode };

function Card({ title, actions, children }: CardProps) {
  return (
    <section className="card">
      <header><b>{title}</b> {actions}</header>
      {children}
    </section>
  );
}

export default function App() {
  return <Card title="حجوزات النهارده" actions={<button>طباعة</button>}><p>مفيش حجوزات لسه.</p></Card>;
}
~~~

| الاسم | جاي منين |
|---|---|
| [[title]] | attribute عادي، قيمته نص |
| [[actions]] | attribute قيمته JSX. الاسم احنا اخترناه |
| [[children]] | في العادي مبيتكتبش كـ attribute: اللي بين الفتحة والقفلة بيوصل فيها. والاسم ده React محدداه |

الـ [[<button>]] اتعمل في [[App]] واتبعت جاهز، و [[Card]] بس اختار مكانه. ولو [[actions]] مبعتتش، [[undefined]] مبيترسمش حاجة، فمش محتاج شرط.

و [[children]] في النوع من غير [[?]] يعني إجبارية. لو كتبت [[<Card title="فاضي" />]] المحرر بيقول [[Property 'children' is missing]].

---

## ٢. [[children]] شكله إيه؟ مش array على طول

**توقّع:** ٥ استخدامات لنفس الـ component. في كل واحد [[children]] نوعها إيه؟

~~~react 250 الإجابة في الـ Console App.jsx
function Peek({ label, children }) {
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

واللي بيقع: [[children.map(...)]]. شغالة وانت بتجرّب بـ ٣ كروت، وأول ما يبقى كارت واحد: [[children.map is not a function]]. هتقابلك كود قديم بيستخدم [[Children.map]] من [[react]]، وهي بتتعامل مع كل الأشكال. في كود جديد الأبسط إن الأب يكتب اللف بنفسه، زي التمرين الرابع.

> العدد بيعدّ اللي **الأب كتبه**، مش اللي هيظهر. [[<MoreRows />]] جوه children عنصر واحد حتى لو بيرجّع ١٠ صفوف.

---

## ٣. Fragment: لما المكان بيقبل حاجة واحدة

### الصف اللي اتكسر

component بيرجّع خليتين في صف جدول. الـ [[return]] عايزة حاجة واحدة، فاللي بييجي على البال [[<div>]]:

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

الصف الأول الخليتين ملزوقين تحت أول عمود، والـ Console بيقول [[In HTML, <div> cannot be a child of <tr>]]. والتاني كل خلية في عمودها:

~~~text الـ DOM
<tr><div><td>كشف</td><td>300</td></div></tr>
<tr><td>كشف</td><td>300</td></tr>
~~~

الـ Fragment **مش بيسيب أثر**: كأن العناصر مكتوبة هناك على طول. ونفس الفايدة مع flex و grid: [[<div>]] زيادة بيبقى هو الابن بدل الكروت، والترتيب يبوظ.

### في متغير، أو في prop

الـ Fragment قيمة زي أي JSX، فينفع تحطه في متغير وتبعته:

~~~react 150 App.jsx
function Dialog({ buttons, children }) {
  return <section>{children}<footer>{buttons}</footer></section>;
}

export default function App() {
  const buttons = (
    <>
      <button>آه، الغيه</button>{' '}
      <button>لأ، سيبه</button>
    </>
  );
  return <Dialog buttons={buttons}><p>هتلغي ميعادك بكرة 5:30؟</p></Dialog>;
}
~~~

لو بعتهم array ([[ [<button/>, <button/>] ]]) هيتعرضوا، بس الـ Console هيقول [[Each child in a list should have a unique "key" prop]]: أي array عناصر React بتعتبرها قايمة. الـ Fragment مش قايمة، فمفيش تحذير.

### نص مع components

~~~react 80 App.jsx
function Range({ from, to }) {
  return (
    <>
      من <strong>{from}</strong> لـ <strong>{to}</strong>
    </>
  );
}

export default function App() {
  return <p>العيادة شغالة <Range from="السبت" to="الخميس" />، والجمعة أجازة.</p>;
}
~~~

[[Range]] رجّع نص وعنصرين، من غير أي حاجة حواليهم، فقعدوا جوه الـ [[<p>]] بتاعة الأب في نفس السطر.

### الاسم الكامل: [[<Fragment>]]

[[<>...</>]] اختصار لـ [[<Fragment>...</Fragment>]]، وبتستورده من [[react]]. بتحتاج الاسم الكامل لما تعوز تحط عليه خاصية، والمسموح اتنين: [[key]] لما ترسم قايمة وكل عنصر فيها كذا حاجة، و [[ref]] لما تعوز تمسك العناصر اللي جواه. كل واحدة ليها وقتها.

---

## ٤. element ولا node؟

هتقابل الكلمتين في الوثائق وفي TypeScript. **React node** أي حاجة تنفع تترسم: element، أو نص، أو رقم، أو array منهم، أو [[null]] و [[undefined]] و [[true]] و [[false]] (دول بيترسموا ولا حاجة). و **React element** ناتج JSX بس، زي [[<p>كشف</p>]] (أو ناتج [[createElement]]، الدالة اللي JSX بيغنيك عنها).

كل element هو node، والعكس لأ. وعشان كده نوع [[children]] و [[actions]] كان [[ReactNode]]: عايزين نقبل النص والرقم كمان، مش JSX بس. (الدالة [[isValidElement]] بتجاوب على «ده element؟»، فمتسألهاش «ده يترسم؟»: [[42]] بتترسم، وهي بترد [[false]].)

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[<Card>...</Card>]] | اللي في النص بيوصل في [[children]] |
| [[actions={<button />}]] | فتحة تانية: prop عادية قيمتها JSX |
| شكل [[children]] | object أو array أو نص أو [[undefined]]. اعرضها، متعملهاش [[map]] |
| [[<>...</>]] | كذا عنصر في مكان بيقبل واحد، ومن غير أثر في الـ DOM |
| [[ReactNode]] | نوع أي حاجة تترسم |`,
          lines: [
            R`نوع بس، فالسطر بيتشال من الـ build.`,
            R`[[actions]] اختيارية، و [[children]] إجبارية، والاتنين أي حاجة تترسم.`,
            R`الإطار بياخد التلاتة بالاسم.`,
            R`القوس عشان الـ JSX على كذا سطر.`,
            R`عنصر الإطار، وشكله من الـ CSS.`,
            R`العنوان، وجنبه الفتحة الأولى. لو فاضية مبيظهرش حاجة.`,
            R`الفتحة التانية: المحتوى اللي الأب كتبه في النص.`,
            R`قفلة الإطار: كل اللي جواه بقى ملفوف.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[Card]].`,
            R`الأب: هو اللي بيملا الفتحتين.`,
            R`زرار في [[actions]]، وفقرة بين الفتحة والقفلة.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ابني:** component اسمه [[Alert]] بياخد [[title]] ويلف أي محتوى. استخدمه مرتين: مرة حوالين الجملة، ومرة حوالين القايمة، وكل واحد بعنوان. العنوان في [[h4]]، والإطار class اسمها [[alert]]. (من قسم «المشكلة»)`,
              done: R`إطارين بنفس الشكل، ومحتوى مختلف، و [[Alert]] مفيهوش ولا كلمة من المحتوى.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import './App.css';

export default function App() {
  return (
    <main>
      <p>العيادة قافلة الجمعة</p>
      <ul>
        <li>هات البطاقة</li>
        <li>تعالى قبل ميعادك بـ 10 دقايق</li>
      </ul>
    </main>
  );
}
//// App.css
.alert { border: 1px solid #e0a33a; background: #fff7e6; border-radius: 10px; padding: 10px 14px; margin-bottom: 10px; }
.alert h4 { margin: 0 0 6px; }`,
                checks: [
                  { say: R`إطارين من [[Alert]]: الجملة جوه الأول، والقايمة ببنديها جوه التاني`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); if (!component('Alert')) throw new Error('Alert لازم يتعرّف برّه أي component تاني'); return renders('Alert') === 2 && $$('.alert').length === 2 && ar($$('.alert')[0].textContent).includes('العياده قافله الجمعه') && $$('.alert')[1].querySelectorAll('ul > li').length === 2` },
                  { say: R`كل واحد ليه عنوان مختلف في [[h4]]، جاي من [[title]]`, run: R`const h = $$('.alert h4').map(x => x.textContent.trim()), t = made('App').filter(x => x.name === 'Alert').map(x => x.props.title); return h.length === 2 && !!h[0] && !!h[1] && h[0] !== h[1] && t.length === 2 && t.every((x, i) => typeof x === 'string' && x.trim() && h[i].includes(x.trim()))` },
                  { say: R`المحتوى مكتوب بين [[<Alert>]] و [[</Alert>]]`, run: R`const a = made('App').filter(x => x.name === 'Alert'); return a.length === 2 && a.every(x => x.props.children != null)` },
                  { say: R`[[Alert]] بيقبل أي حاجة تانية تحطها جواه`, run: R`const c = await render('Alert', { title: 'عنوان' }, 'محتوى للتجربة'), t = text(c); return !!c.querySelector('.alert') && t.includes('محتوى للتجربة') && t.includes('عنوان') && !/الجمعة|البطاقة/.test(t)` }
                ],
                bad: [
                  { why: "المحتوى اتبعت في prop اسمها body", code: R`function Alert({ title, body, children }) {
  return <section className="alert"><h4>{title}</h4>{body}</section>;
}
export default function App() {
  return <main><Alert title="المواعيد" body={<p>العيادة قافلة الجمعة</p>} /><Alert title="قبل ما تيجي" body={<ul><li>هات البطاقة</li><li>تعالى بدري</li></ul>} /></main>;
}` },
                  { why: "Alert مقفولة في نفسها والمحتوى بعدها", code: R`function Alert({ title, children }) {
  return <section className="alert"><h4>{title}</h4>{children}</section>;
}
export default function App() {
  return <main><Alert title="المواعيد" /><p>العيادة قافلة الجمعة</p><Alert title="قبل ما تيجي" /><ul><li>هات البطاقة</li><li>تعالى بدري</li></ul></main>;
}` }
                ],
                also: [R`const Alert = props => (
  <div className="alert box">
    <h4>تنبيه: {props.title}</h4>
    <div>{props.children}</div>
  </div>
);
export default function App() {
  return <main><Alert title="المواعيد">العيادة قافلة الجمعة</Alert><Alert title="قبل ما تيجي"><ul><li>هات البطاقة</li><li>تعالى بدري</li></ul></Alert></main>;
}`] },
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
          <li>تعالى قبل ميعادك بـ 10 دقايق</li>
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
            { lvl: "تطبيق", t: R`**صلّح الجدول:** المواعيد طالعة في عمود واحد والـ Console أحمر. صلّح [[HoursRow]]. (من «الصف اللي اتكسر»)`,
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
        <tr><HoursRow day="السبت" hours="9 لـ 9" /></tr>
        <tr><HoursRow day="الخميس" hours="9 لـ 3" /></tr>
      </tbody>
    </table>
  );
}
//// App.css
table { border-collapse: collapse; }
td { border: 1px solid #9fb6b1; padding: 6px 18px; }`,
                checks: [
                  { say: R`كل صف فيه خليتين جنب بعض، من غير حاجة حواليهم`, run: R`if (!component('HoursRow')) throw new Error('HoursRow لازم يتعرّف برّه أي component تاني'); return $$('tr').length === 2 && $$('tr').every(r => r.children.length === 2 && [...r.children].every(c => /^T[DH]$/.test(c.tagName)) && Math.abs(r.children[0].getBoundingClientRect().top - r.children[1].getBoundingClientRect().top) < 1)` },
                  { say: R`الأيام والساعات زي ما هي، من [[HoursRow]]`, run: R`return renders('HoursRow') === 2 && $$('td, th').map(c => c.textContent.trim()).join('|') === 'السبت|9 لـ 9|الخميس|9 لـ 3' && !made('App').some(x => x.name === 'td' || x.name === 'th')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('tr').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "span بدل div: نفس المشكلة", code: R`function HoursRow({ day, hours }) {
  return <span><td>{day}</td><td>{hours}</td></span>;
}
export default function App() {
  return <table><tbody><tr><HoursRow day="السبت" hours="9 لـ 9" /></tr><tr><HoursRow day="الخميس" hours="9 لـ 3" /></tr></tbody></table>;
}` },
                  { why: "خلية واحدة فيها الاتنين", code: R`function HoursRow({ day, hours }) {
  return <td>{day} {hours}</td>;
}
export default function App() {
  return <table><tbody><tr><HoursRow day="السبت" hours="9 لـ 9" /></tr><tr><HoursRow day="الخميس" hours="9 لـ 3" /></tr></tbody></table>;
}` },
                  { why: "HoursRow فاضي والخلايا في App", code: R`function HoursRow() { return null; }
export default function App() { return <table><tbody><tr><HoursRow /><td>السبت</td><td>9 لـ 9</td></tr><tr><HoursRow /><td>الخميس</td><td>9 لـ 3</td></tr></tbody></table>; }` }
                ],
                also: [R`function HoursRow({ day, hours }) {
  return (
    <>
      <th scope="row">{day}</th>
      <td>{hours}</td>
    </>
  );
}
export default function App() {
  return (
    <table>
      <tbody>
        <tr><HoursRow day="السبت" hours="9 لـ 9" /></tr>
        <tr><HoursRow day="الخميس" hours="9 لـ 3" /></tr>
      </tbody>
    </table>
  );
}`, R`const HoursRow = ({ day, hours }) => <tr><td>{day}</td><td>{hours}</td></tr>;
export default function App() {
  return <table><tbody><HoursRow day="السبت" hours="9 لـ 9" /><HoursRow day="الخميس" hours="9 لـ 3" /></tbody></table>;
}`] },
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
        <tr><HoursRow day="السبت" hours="9 لـ 9" /></tr>
        <tr><HoursRow day="الخميس" hours="9 لـ 3" /></tr>
      </tbody>
    </table>
  );
}
//// App.css
table { border-collapse: collapse; }
td { border: 1px solid #9fb6b1; padding: 6px 18px; }
~~~

- [[<tr>]] مبتقبلش غير [[<td>]] و [[<th>]] (واليوم ممكن يبقى [[<th scope="row">]]، لأنه عنوان الصف). الـ [[<div>]] كان بيبقى هو الابن الوحيد، والمتصفح لمّ الخليتين جواه.
- حل تاني صح: [[HoursRow]] يرجّع الـ [[<tr>]] كله، و [[App]] تكتب [[<HoursRow />]] بس.` },
            { lvl: "تطبيق", t: R`**فتحة تانية بنوعها:** [[Panel]] محتاج مكان للأزرار جنب العنوان، جوه الـ [[<header>]]. زوّد prop اسمها [[actions]] تقبل أي حاجة تترسم ومش إجبارية، واكتب نوعها. ابعت في الأول زرارين، وفي التاني متبعتش حاجة. (من قسم ١ و ٣)`,
              done: R`الأول فيه زرارين فوق، والتاني من غير أزرار، والـ Console فاضي.`,
              work: { react: true, h: 250, file: "App.tsx",
                start: R`import type { ReactNode } from 'react';
import './App.css';

type PanelProps = { title: string; children: ReactNode };

function Panel({ title, children }: PanelProps) {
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
      <Panel title="حجوزات النهارده"><p>14 حجز</p></Panel>
      <Panel title="ملاحظات"><p>مفيش</p></Panel>
    </main>
  );
}
//// App.css
.panel { border: 1px solid #cdd9d6; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.panel header { display: flex; justify-content: space-between; align-items: center; }
.panel h4, .panel p { margin: 0; }`,
                checks: [
                  { say: R`الأول فيه زرارين في الـ [[header]] جنب العنوان، والتاني ولا واحد`, run: R`if (!component('Panel')) throw new Error('Panel لازم يتعرّف برّه أي component تاني'); const p = $$('.panel'); return p.length === 2 && !!p[0].querySelector('header h4') && p[0].querySelectorAll('header button').length === 2 && p[0].querySelectorAll('button').length === 2 && p[1].querySelectorAll('button').length === 0` },
                  { say: R`الأزرار جاية من [[App]] في [[actions]]، والتاني مبعتلوش حاجة`, run: R`const p = made('App').filter(x => x.name === 'Panel'); return p.length === 2 && typeof p[0].props.actions === 'object' && !!p[0].props.actions && p[1].props.actions == null` },
                  { say: R`[[Panel]] بيحط أي حاجة تبعتها في [[actions]] جوه الـ [[header]]`, run: R`const c = await render('Panel', { title: 'تجربة', actions: el('a', { href: '#x' }, 'لينك') }, 'محتوى'); return !!c.querySelector('header a') && c.textContent.includes('محتوى')` },
                  { say: R`نوع [[actions]] مكتوب: أي حاجة تترسم، ومش إجبارية`, run: R`const m = src.replace(/\/\*[^]*?\*\/|\/\/.*/g, '').match(/\bactions\s*(\?)?\s*:\s*([^;,}\n]+)/); if (!m) return false; const t = m[2].split('|').map(x => x.trim()); return t.some(x => /^(React\.)?ReactNode$/.test(x)) && (!!m[1])` },
                  { say: R`الـ Console من غير أحمر (لو طلع عن [[key]] يبقى بعتّ array)`, run: R`return $$('header button').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "Panel هو اللي بيرسم الأزرار، والأب بيبعت true", code: R`import type { ReactNode } from 'react';
function Buttons() { return <><button>طباعة</button><button>إضافة</button></>; }
function Panel({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return <section className="panel"><header><h4>{title}</h4>{actions ? <Buttons /> : null}</header>{children}</section>;
}
export default function App() {
  return <main><Panel title="حجوزات النهارده" actions={true}><p>14 حجز</p></Panel><Panel title="ملاحظات"><p>مفيش</p></Panel></main>;
}` },
                  { why: "الزرارين في array", code: R`import type { ReactNode } from 'react';
function Panel({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return <section className="panel"><header><h4>{title}</h4>{actions}</header>{children}</section>;
}
export default function App() {
  return <main><Panel title="حجوزات النهارده" actions={[<button>طباعة</button>, <button>إضافة</button>]}><p>14 حجز</p></Panel><Panel title="ملاحظات"><p>مفيش</p></Panel></main>;
}` },
                  { why: "actions إجبارية، فالتاني مش هيعدّي في الـ build", code: R`import type { ReactNode } from 'react';
function Panel({ title, actions, children }: { title: string; actions: ReactNode; children: ReactNode }) {
  return <section className="panel"><header><h4>{title}</h4><div>{actions}</div></header>{children}</section>;
}
export default function App() {
  return <main><Panel title="حجوزات النهارده" actions={<><button>طباعة</button><button>إضافة</button></>}><p>14 حجز</p></Panel><Panel title="ملاحظات"><p>مفيش</p></Panel></main>;
}` },
                  { why: "النوع any: المحرر مبقاش بيفحص", code: R`import type { ReactNode } from 'react';
function Panel({ title, actions, children }: { title: string; actions?: any; children: ReactNode }) { return <section className="panel"><header><h4>{title}</h4>{actions}</header>{children}</section>; }
export default function App() { return <main><Panel title="حجوزات النهارده" actions={<><button>طباعة</button><button>إضافة</button></>}><p>14 حجز</p></Panel><Panel title="ملاحظات" ><p>مفيش</p></Panel></main>; }` }
                ],
                also: [R`import type { ReactNode } from 'react';
type PanelProps = { title: string; actions?: ReactNode; children: ReactNode };
function Panel({ title, actions, children }: PanelProps) {
  return <section className="panel"><header>{actions}<h4>{title}</h4></header>{children}</section>;
}
export default function App() {
  return (
    <main>
      <Panel title="حجوزات النهارده" actions={<><button>طباعة</button><button>إضافة</button></>}><p>14 حجز</p></Panel>
      <Panel title="ملاحظات"><p>مفيش</p></Panel>
    </main>
  );
}`, R`import type { ReactNode } from 'react';
interface PanelProps { title: string; actions?: ReactNode; children: ReactNode }
const Panel = (props: PanelProps) => (
  <section className="panel">
    <header><h4>{props.title}</h4><div>{props.actions}</div></header>
    {props.children}
  </section>
);
const print = <span><button>طباعة</button> <button>إضافة</button></span>;
export default function App() {
  return <main><Panel title="حجوزات النهارده" actions={print}><p>14 حجز</p></Panel><Panel title="ملاحظات"><p>مفيش</p></Panel></main>;
}`] },
              sol: R`~~~react 250 App.tsx
import type { ReactNode } from 'react';
import './App.css';

type PanelProps = { title: string; actions?: ReactNode; children: ReactNode };

function Panel({ title, actions, children }: PanelProps) {
  return (
    <section className="panel">
      <header>
        <h4>{title}</h4>
        <div>{actions}</div>
      </header>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Panel title="حجوزات النهارده" actions={<><button>طباعة</button> <button>إضافة</button></>}>
        <p>14 حجز</p>
      </Panel>
      <Panel title="ملاحظات"><p>مفيش</p></Panel>
    </main>
  );
}
//// App.css
.panel { border: 1px solid #cdd9d6; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.panel header { display: flex; justify-content: space-between; align-items: center; }
.panel h4, .panel p { margin: 0; }
~~~

- [[Panel]] بيقرر **المكان** (جنب العنوان)، و [[App]] بتقرر **المحتوى**. لو بكرة عايز لينك بدل زرار، [[Panel]] مش هيتلمس.
- **البديل اللي بيكبر ويوجع:** [[showPrint={true} showAdd={true}]]، والأزرار جوه [[Panel]]. كل زرار جديد prop جديدة وتعديل جواه.
- [[ReactNode]] مش [[string]]: الـ Fragment اللي بعتناه مش نص.` },
            { lvl: "تطبيق", t: R`**لاقي الباج المستخبي:** [[Steps]] بيلف كل ابن في [[<li>]] بـ [[children.map]]. شغال مع ٣ خطوات، والصفحة بتقع بسبب القايمة اللي فيها خطوة واحدة. خلّي [[Steps]] إطار [[<ol>]] بس ميعرفش جواه كام، و [[App]] هي اللي تكتب الـ [[<li>]]. (من قسم ٢)`,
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
                  { say: R`الصفحة شغالة: قايمة فيها ٣ خطوات، وقايمة فيها واحدة`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); if (!component('Steps')) throw new Error('Steps لازم يتعرّف برّه أي component تاني'); return $$('ol').map(o => o.querySelectorAll(':scope > li').length).join() === '3,1' && ar($$('ol')[1].textContent) === 'استني دورك'` },
                  { say: R`الـ [[<li>]] مكتوبين في [[App]]`, run: R`return made('App').filter(x => x.name === 'li').length === 4` },
                  { say: R`[[Steps]] مبيقعش مع أي عدد، حتى لو من غير أولاد خالص`, run: R`const s = await render('Steps'), two = await render('Steps', null, el('li', null, 'أ'), el('li', null, 'ب')); return !!s.querySelector('ol') && !s.querySelector('li') && two.querySelectorAll('ol > li').length === 2` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('ol').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "children اتحولت array بالعافية", code: R`function Steps({ children }) {
  return <ol>{[children].flat().map((step, i) => <li key={i}>{step}</li>)}</ol>;
}
export default function App() {
  return <main><Steps><span>سجّل اسمك</span><span>هات التحاليل القديمة</span><span>استنى دورك</span></Steps><Steps><span>استنى دورك</span></Steps></main>;
}` },
                  { why: "الـ li في المكانين", code: R`function Steps({ children }) {
  return <ol>{Array.isArray(children) ? children.map((s, i) => <li key={i}>{s}</li>) : <li>{children}</li>}</ol>;
}
export default function App() {
  return <main><Steps><li>سجّل اسمك</li><li>هات التحاليل القديمة</li><li>استنى دورك</li></Steps><Steps><li>استنى دورك</li></Steps></main>;
}` }
                ],
                also: [R`const Steps = props => <ol {...props} />;
export default function App() {
  return <main><Steps><li>سجّل اسمك</li><li><span>هات التحاليل القديمة</span></li><li>استنى دورك</li></Steps><Steps><li>استنى دورك</li></Steps></main>;
}`] },
              sol: R`~~~react 250 App.jsx
function Steps({ children }) {
  return <ol>{children}</ol>;
}

export default function App() {
  return (
    <main>
      <h4>أول زيارة</h4>
      <Steps>
        <li>سجّل اسمك</li>
        <li>هات التحاليل القديمة</li>
        <li>استنى دورك</li>
      </Steps>
      <h4>متابعة</h4>
      <Steps>
        <li>استنى دورك</li>
      </Steps>
    </main>
  );
}
~~~

- مع ٣ أولاد [[children]] كانت array، ومع واحد بقت object، و object ملوش [[map]]: [[children.map is not a function]].
- [[Steps]] دلوقتي مبيسألش جواه كام ولا شكلهم إيه، فمفيش حاجة تقع.
- **حل بيخبّي المشكلة:** [[ [children].flat().map(...) ]]. بيعدّي هنا، بس بيعتمد على شكل [[children]] من جوه، ولو مفيش أولاد بيرسم [[<li>]] فاضي.` },
            { lvl: "تحدي", t: R`**اشرحها:** صاحبك كاتب [[<Layout user={user} />]]، و [[Layout]] مبيستخدمش [[user]] خالص، بيعدّيه لـ [[Sidebar]] اللي بيعدّيه لـ [[Avatar]]. اكتبله في ٣ سطور إزاي [[children]] أو prop فيها JSX بتشيل المشاوير دي، ومعاهم الشكل الجديد. (من قسم ١)`,
              done: R`كودك فيه [[Avatar]] مكتوب جنب المكان اللي فيه [[user]]، ومفيش ولا component في النص بياخد [[user]].`,
              sol: R`~~~jsx قبل
<Layout user={user} />            // Layout → Sidebar → Avatar، وكلهم شايلين user
~~~

~~~jsx بعد
<Layout sidebar={<Avatar user={user} />}>
  <TodayBookings />
</Layout>
~~~

> [[Layout]] شغلته يقول «هنا الجنب، وهنا المحتوى»، مش يعرف مين المستخدم. فاعمل [[Avatar]] في الصفحة نفسها، المكان اللي [[user]] موجود فيه أصلًا، وابعته **جاهز** في [[sidebar]]. كده لو [[Avatar]] احتاج حاجة زيادة بكرة، هتغيّر سطر واحد بدل تلات ملفات.` }
          ],
          sol: R`نفس الإطار بيتكرر، والجسم هو اللي بيتغير، و [[Card]] نفسه متغيرش ولا سطر.

الزرارين جوه Fragment ظهروا من غير رسالة. ولما بعتهم كـ array اتعرضوا صح، بس الـ Console قال [[Each child in a list should have a unique "key" prop]].`,
          ref: [{ t: "React: Passing JSX as children", url: "https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children" }, { t: "React: Fragment", url: "https://react.dev/reference/react/Fragment" }, { t: "React: Why is the children prop not always an array?", url: "https://react.dev/reference/react/Children#why-is-the-children-prop-not-always-an-array" }, { t: "React: React elements vs React nodes", url: "https://react.dev/reference/react/isValidElement#react-elements-vs-react-nodes" }]
        },
        {
          cmd: "ملفات الـ components",
          title: "قسّم الصفحة على ملفات: import و export، وشجرة الـ render وشجرة الملفات",
          learn: R`تنقل component لملف لوحده في ٣ خطوات، وتختار بين [[export default]] و [[export]] بالاسم، وتقرا رسالة الاستيراد الغلط، وترسم شجرتين لنفس الصفحة: مين جوه مين، ومين بيستورد مين.`,
          out: R`صفحة من ٦ ملفات و ٧ components مرسومين، وعارف ليه الرقمين مختلفين.`,
          pre: [{ to: "js/import و export", why: R`[[import]] و [[export]] نفسهم من JavaScript مش من React` }, { to: "react/children", why: R`السبب إن الشجرتين مختلفين هو [[children]]` }, { to: "react/VS Code و ESLint و DevTools", why: R`تاب Components بيوريك شجرة الـ render` }],
          desc: R`لما ملف [[App.tsx]] يزحم، كل component بيتنقل لملفه: بيطلع منه بـ [[export]]، ويتجاب بـ [[import]] في المكان اللي محتاجه. وفيه نوعين export، ولو خلطتهم الصفحة بتبيضّ.

وبعد التقسيم بيبقى عندك **شجرتين** بيشبهوا بعض وهما مش واحد: مين بيرسم مين، ومين بيستورد مين.`,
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
          try: R`اعمل الملفات التلاتة دول في [[react-lab]]. وبعدين اقلب الاستيرادين عن قصد: حط أقواس على [[Header]] وشيلهم من [[BranchCard]]. اقرا الرسالة في ٣ أماكن: الـ Console، والمحرر، و [[npm run build]]. أنهي واحدة فيهم قالتلك الحل بالنص؟ وبعدها رجّعهم.`,
          flag: "script",
          deep: {
            why: R`ملف فيه ٤٠٠ سطر و ١٢ component محدش بيلاقي فيه حاجة، واتنين بيعدّلوا فيه في نفس الوقت بيتخانقوا في Git. لما كل component في ملفه بتفتح اللي عايزه بالاسم، وتستخدمه في صفحة تانية بسطر واحد.`,
            how: R`كل ملف [[.tsx]] هو module: اللي جواه خاص بيه إلا اللي عليه [[export]]. و [[default]] في الحقيقة export اسمه [[default]]، عشان كده بتختار انت الاسم وانت بتستورد. والملف بيتنفّذ **مرة واحدة** مهما اتستورد من كام مكان، لكن الـ component اللي جواه بيتنادى مع كل استخدام.`,
            when: R`لما الـ component يتستخدم في مكان تاني، أو لما الملف يبقى تقيل عليك وانت بتدوّر فيه.`,
            mistakes: R`تخلط نوعين الـ export (قسم ٤). وتكتب اسم الملف بحرف مختلف: شغال عندك وبيقع يوم النشر («للرجوع»). وتنسى [[./]] في أول المسار، فأداة الـ build تدوّر على باكدج في [[node_modules]]. وتكتب [[export default () => <div />]] من غير اسم، فمش هتعرف مين ده في DevTools ولا في رسايل الـ error.`
          },
          teach: R`## المشكلة: كله في [[App.tsx]]

٦ components في ملف واحد. عايز تعدّل الكارت بتنزل بالماوس، وعايزه في صفحة تانية بتنسخه، فبقى عندك نسختين هتصلّح واحدة وتنسى التانية.

---

## ١. الـ root component file

الملف اللي فيه أول component اسمه **ملف الـ root component**. في مشروع Vite هو [[src/App.tsx]]، و [[src/main.tsx]] بيستورده ويرسمه. ده اختيار القالب مش قانون: في framework زي Next.js كل صفحة ليها ملف root لوحدها.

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
import { hourText } from '../format';

function OpenBadge({ hour }: { hour: number }) {
  return <small>بيفتح {hourText(hour)}</small>;
}

export function BranchCard({ name, opensAt }: { name: string; opensAt: number }) {
  return <article><h3>{name}</h3><OpenBadge hour={opensAt} /></article>;
}
//// format.ts
export function hourText(hour: number) {
  const h = hour % 24;   // 24 زي 0: نص الليل
  let part = 'بالليل';
  if (h >= 1 && h < 12) part = 'الصبح';
  if (h >= 12 && h < 15) part = 'الضهر';
  if (h >= 15 && h < 18) part = 'العصر';
  return (h % 12 || 12) + ' ' + part;
}
~~~

- [['./components/Header']]: [[./]] يعني «من الفولدر اللي أنا فيه». و [['../format']] يعني «اطلع فولدر لفوق». من غير نقطة في الأول، بتبقى بتقول «باكدج من [[node_modules]]».
- الامتداد اختياري مع Vite: [['./Header']] و [['./Header.tsx']] الاتنين شغالين.
- [[OpenBadge]] من غير [[export]]: محدش محتاجه برّه الملف ده، فمحدش هيستخدمه بالغلط.
- [[format.ts]] دالة عادية من غير JSX، فامتداده [[.ts]]. أي ملف فيه JSX لازم [[.tsx]]. وهتستخدمها في المشاريع.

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

**تستخدم أنهي؟** العرف: ملف فيه component واحد [[default]]، وملف بيطلّع كذا حاجة بالاسم. وفرق كتير بتمشي على نوع واحد بس. الاتنين صح، المهم تبقى ثابت.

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

التلاتة بيقولوا «الملف مفيهوش default»، و TypeScript بس هو اللي كتبلك السطر الصح. الحل دايمًا نفس السؤال: **افتح الملف وشوف [[export]] مكتوبة إزاي**، وغيّر الاستيراد زيها.

---

## ٥. تقسّم إمتى وإزاي

- **ابدأ في ملف واحد**، وانقل لما الملف يتقل أو تحتاج الـ component في مكان تاني.
- **اسم الملف = اسم الـ component** بنفس الحروف: [[BranchCard.tsx]]. وملف الـ CSS بتاعه جنبه.
- **component واحد أساسي في الملف**، ومعاه الصغيرين اللي محدش غيره بيستخدمهم.
- **الداتا والدوال برّه:** [[format.ts]] و [[data.ts]].

وفخ واحد بيبان يوم النشر بس: حرف صغير بدل كبير في اسم الملف. التمرين الأخير عليه، وتفصيله في «للرجوع».

---

## ٦. الصفحة شجرتين

### React شايفة الصفحة شجرة

زي شجرة الـ DOM، بس بالـ components: كل واحد **node**، والسهم من الأب للابن اللي بيرسمه. خد الصفحة دي، وفيها قسم بيلف الكروت بـ [[children]]:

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
import { openText } from '../format';
console.log('ملف: BranchCard.tsx');
function OpenBadge() {
  console.log('  رسم: OpenBadge');
  return <small>{openText(9)}</small>;
}
export function BranchCard({ name }: { name: string }) {
  console.log('  رسم: BranchCard', name);
  return <p>{name}، <OpenBadge /></p>;
}
//// format.ts
console.log('ملف: format.ts');
export function openText(hour: number) {
  return 'بيفتح الساعة ' + hour;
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

- **السرعة:** لما component يترسم من جديد، في العادي اللي تحته بيترسم معاه. فاللي فوق غالي، والـ leaf رخيص. الاستثناء اللي وصل جاهز في [[children]]: لو [[Section]] هي اللي اترسمت لوحدها، الكروت مش بتترسم معاها.
- **البيانات:** الـ props بتيجي من **اللي كتب الـ tag**. اسم غلط في [[BranchCard]]؟ دوّر في [[App]]، لأن هي اللي كتبت [[<BranchCard name=…>]]. [[Section]] فوقه في الشجرة، بس الاسم معدّاش عليها أصلًا.
- **الشجرة دي لقطة:** لو [[App]] عرضت [[Section]] بشرط، الرسمة الجاية ممكن تطلع شجرة تانية.

دي نفس الشجرة اللي تاب Components في React DevTools بيعرضها.

### فين الـ [[<section>]] والـ [[<h2>]]؟

مش في الشجرة دي. فيها **components بس**، لأن React مش مربوطة بالويب: على موبايل بـ React Native مفيش [[<section>]] أصلًا. عناصر HTML في شجرة الـ DOM، تاب Elements.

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

**بتنفع في إيه؟** أداة الـ build بتمشي عليها من [[main.tsx]] عشان تجمّع [[dist]]. ملف محدش بيستورده مش بيوصل للزائر، ومكتبة تقيلة مستوردة في ملف واحد بتوصل **لكل** زائر. فلما الـ [[dist]] يكبر، بتدوّر هنا.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[export default]] | واحد في الملف، وبيتستورد من غير أقواس وبأي اسم |
| [[export]] بالاسم | أي عدد، وبيتستورد بين [[{ }]] وبنفس الاسم |
| [[does not provide an export named]] | خلطت بينهم. افتح الملف وشوف [[export]] مكتوبة إزاي |
| شجرة الـ render | components: للسرعة وتتبّع البيانات |
| شجرة الملفات | modules: لحجم اللي بيوصل للزائر |

---

## للرجوع: حرف صغير بدل كبير، و Element type is invalid

### حرف صغير بدل كبير

الملف [[BranchCard.tsx]]، والاستيراد مكتوب [['./components/branchCard']]. على ويندوز وماك نظام الملفات مش بيفرّق بين الكبير والصغير، فـ [[vite build]] عدّى عندنا من غير كلمة. على Linux (وده اللي سيرفرات البناء شغالة عليه) دول اسمين مختلفين، فالملف «مش موجود»، والنشر يقع بعد ما كان كله شغال عندك. مين بيمسكها بدري؟ [[tsc]]، وعشان كده [[npm run build]] بيشغّله الأول:

~~~text tsc
error TS1261: Already included file name '.../components/branchCard.tsx' differs from file name '.../components/BranchCard.tsx' only in casing.
~~~

### Element type is invalid

نفس الغلطة بوش تاني. لو الـ component وصل [[undefined]] من طريق تاني (خانة في object مش موجودة مثلًا)، الملفات بتتحمّل عادي و React هي اللي بتقع وقت الرسم:

~~~react 170 crash App.jsx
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

اقرا آخر سطرين: [[got: undefined]] يعني المتغير فاضي، و [[Check the render method of $__btApp$__bt]] بيقولك مين اللي بيستخدمه.`,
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
                  { say: R`الصفحة لسه فيها الكارتين والسعرين`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return $$('article h3').map(x => ar(x.textContent)).join() === 'كشف,متابعه' && $$('article strong').map(x => ar(x.textContent)).join() === '300 جنيه,100 جنيه'` },
                  { say: R`[[components/Price.jsx]] بيطلّع [[Price]] بـ [[default]]`, run: R`const ex = f => { try { return exports('components/' + f); } catch { throw new Error('مفيش ملف components/' + f + '.jsx بيشتغل'); } }; const p = ex('Price'); return typeof p.default === 'function' && text(await render(el(p.default, { value: 7 }))).includes('7')` },
                  { say: R`[[components/ServiceCard.jsx]] بيطلّع [[ServiceCard]] بالاسم، وهو اللي بيستخدم [[Price]]`, run: R`const ex = f => { try { return exports('components/' + f); } catch { throw new Error('مفيش ملف components/' + f + '.jsx بيشتغل'); } }; const s = ex('ServiceCard').ServiceCard; if (typeof s !== 'function') return false; const n = renders('Price'); await render(el(s, { name: 'تجربة', price: 5 })); return !!s && made('App').some(x => x.type === s) && ex('ServiceCard').default === undefined && renders('Price') === n + 1` },
                  { say: R`[[App.jsx]] فيه استيراد واحد و [[App]]، ومفيش تعريفات قديمة متسابة`, run: R`const files = Object.fromEntries(rxSplit(src, 'App.jsx').map(f => [f.name, f.code])); const a = files['App.jsx'].replace(/\/\*[^]*?\*\/|\/\/.*/g, ''); return (a.match(/^\s*import\b/gm) || []).length === 1 && !/(?:function|const|let|var|class)\s+(?:Price|ServiceCard)\b/.test(a) && Object.keys(files).filter(f => /\.[jt]sx?$/.test(f)).length === 3` }
                ],
                bad: [
                  { why: "ServiceCard طالع default بدل ما يطلع بالاسم", code: R`import ServiceCard from './components/ServiceCard';
export default function App() {
  return <main><ServiceCard name="كشف" price={300} /><ServiceCard name="متابعة" price={100} /></main>;
}
//// components/ServiceCard.jsx
import Price from './Price';
export default function ServiceCard({ name, price }) { return <article><h3>{name}</h3><Price value={price} /></article>; }
//// components/Price.jsx
export default function Price({ value }) { return <strong>{value} جنيه</strong>; }` },
                  { why: "ServiceCard اتنقل ومعاه Price في نفس الملف", code: R`import { ServiceCard } from './components/ServiceCard';
export default function App() {
  return <main><ServiceCard name="كشف" price={300} /><ServiceCard name="متابعة" price={100} /></main>;
}
//// components/ServiceCard.jsx
function Price({ value }) { return <strong>{value} جنيه</strong>; }
export function ServiceCard({ name, price }) { return <article><h3>{name}</h3><Price value={price} /></article>; }` },
                  { why: "Price اتنقل ومحدش استورده", code: R`import { ServiceCard } from './components/ServiceCard';
export default function App() {
  return <main><ServiceCard name="كشف" price={300} /><ServiceCard name="متابعة" price={100} /></main>;
}
//// components/ServiceCard.jsx
export function ServiceCard({ name, price }) { return <article><h3>{name}</h3><Price value={price} /></article>; }
//// components/Price.jsx
export default function Price({ value }) { return <strong>{value} جنيه</strong>; }` },
                  { why: "استيراد زيادة محدش بيستخدمه", code: R`import Price from './components/Price';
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
export function ServiceCard({ name, price }) { return <article><h3>{name}</h3><Price value={price} /></article>; }
//// components/Price.jsx
export default function Price({ value }) { return <strong>{value} جنيه</strong>; }` }
                ],
                also: [R`import { ServiceCard } from './components/ServiceCard';

export default function App() {
  return (
    <main>
      <ServiceCard name="كشف" price={300} />
      <ServiceCard name="متابعة" price={100} />
    </main>
  );
}
//// ./components/Price.jsx
export default function Price({ value }) {
  return <strong>{value} جنيه</strong>;
}
//// ./components/ServiceCard.jsx
import Price from './Price';
export function ServiceCard({ name, price }) {
  return <article><h3>{name}</h3><Price value={price} /></article>;
}`, R`import { ServiceCard as Card } from './components/ServiceCard.jsx';

const App = () => <main><Card name="كشف" price={300} /><Card name="متابعة" price={100} /></main>;
export default App;
//// components/Price.jsx
const Price = ({ value }) => <strong>{value} جنيه</strong>;

export default Price;
//// components/ServiceCard.jsx
import Money from './Price.jsx';

export const ServiceCard = ({ name, price }) => <article><h3>{name}</h3><Money value={price} /></article>;`] },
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
            { lvl: "سريع", t: R`**صلّح الاستيرادات:** الصفحة مش بتفتح. فيه استيرادين غلط. افتح الملفات تحت وشوف كل [[export]]، وصلّح [[App.jsx]] بس، من غير ما تزوّد [[export]] في أي ملف. (من «لما تخلطهم»)`,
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
                  { say: R`العنوان والكارت ظاهرين`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return !!$('h2') && ar(text('h2')) === 'دورك' && !!$('article') && ar(text('article')) === 'عياده النخيل'` },
                  { say: R`وجايين من [[Header]] و [[BranchCard]]`, run: R`const own = [exports('components/Header').default, exports('components/BranchCard').BranchCard]; let m = []; try { m = made('App'); } catch {} return renders('Header') === 1 && renders('BranchCard') === 1 && m.every(x => x.name !== 'h2' && x.name !== 'article' && (typeof x.type !== 'function' || own.includes(x.type)))` },
                  { say: R`ملفات [[components]] متلمستش: [[Header]] لسه [[default]] بس، و [[BranchCard]] لسه بالاسم بس`, run: R`const k = f => Object.keys(exports('components/' + f)).filter(x => x !== '__esModule').join(); return k('Header') === 'default' && k('BranchCard') === 'BranchCard'` }
                ],
                bad: [
                  { why: "الاستيرادات اتمسحت والـ HTML اتكتب في App", code: R`export default function App() {
  return <><h2>دورك</h2><article>عيادة النخيل</article></>;
}
//// components/Header.jsx
export default function Header() {
  return <h2>دورك</h2>;
}
//// components/BranchCard.jsx
export function BranchCard({ name }) {
  return <article>{name}</article>;
}` },
                  { why: "الـ exports هي اللي اتغيرت", code: R`import { Header } from './components/Header';
import BranchCard from './components/BranchCard';
export default function App() {
  return <><Header /><BranchCard name="عيادة النخيل" /></>;
}
//// components/Header.jsx
export function Header() { return <h2>دورك</h2>; }
//// components/BranchCard.jsx
export default function BranchCard({ name }) { return <article>{name}</article>; }` },
                  { why: "واحدة بس اتصلّحت", code: R`import Header from './components/Header';
import BranchCard from './components/BranchCard';
export default function App() {
  return <><Header /><BranchCard name="عيادة النخيل" /></>;
}
//// components/Header.jsx
export default function Header() { return <h2>دورك</h2>; }
//// components/BranchCard.jsx
export function BranchCard({ name }) { return <article>{name}</article>; }` },
                  { why: "الملفين اتزوّد فيهم export تاني", code: R`import { Header } from './components/Header';
import BranchCard from './components/BranchCard';

export default function App() {
  return <><Header /><BranchCard name="عيادة النخيل" /></>;
}
//// components/Header.jsx
export default function Header() {
  return <h2>دورك</h2>;
}
export { Header };
//// components/BranchCard.jsx
export function BranchCard({ name }) {
  return <article>{name}</article>;
}
export default BranchCard;` }
                ],
                also: [R`import { default as Top } from './components/Header.jsx';
import * as cards from './components/BranchCard.jsx';

export default function App() {
  return <><Top /><cards.BranchCard name="عيادة النخيل" /></>;
}
//// components/Header.jsx
export default function Header() {
  return <h2>دورك</h2>;
}
//// components/BranchCard.jsx
export function BranchCard({ name }) {
  return <article>{name}</article>;
}`] },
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

~~~jsx
// App.jsx
import Page from './Page'
import { Stat, StatRow } from './Stat'
export default function App() {
  return <Page><StatRow><Stat n={4} /><Stat n={9} /></StatRow></Page>
}

// Page.jsx
import Footer from './Footer'
export default function Page({ children }) { return <main>{children}<Footer /></main> }

// Stat.jsx
export function StatRow({ children }) { return <div>{children}</div> }
export function Stat({ n }) { return <b>{n}</b> }

// Footer.jsx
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

~~~text شجرة الملفات: ٤ (و ٥ مع main.jsx)
App.jsx
├── Page.jsx
│   └── Footer.jsx
└── Stat.jsx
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
- [[Stat]] و [[StatRow]] مكتوبين في [[App.jsx]]، بس وصلوا لـ [[Page]] في [[children]]. فالملف تحت [[App]]، والـ component تحت [[Page]].
- **الغلطة الشائعة:** تعدّ [[Stat]] مرة واحدة في شجرة الـ render. كل استخدام node.` },
            { lvl: "تحدي", t: R`**بيشتغل عندك وبيقع في النشر:** زميلك على ويندوز رفع التعديل بعد ما جرّب [[npm run dev]] بس، والـ CI (على Linux) وقف في [[npm run build]] بـ [[TS2307: Cannot find module './components/header' or its corresponding type declarations]]. الملف موجود وهو شايفه. اكتب السبب، وأمر Git يثبتلك الاسم المتسجّل، والتصليح، وسطر واحد يمنعها تتكرر. (من «للرجوع» في آخر الدرس)`,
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

**المنع:** [[npm run check]] بتاع درس الأدوات قبل كل push. جواه [[tsc -b]]، وده بيطلّع [[TS1261 ... only in casing]] على ويندوز نفسه. و [[npm run dev]] لوحده مش هيقوله حاجة.` }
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
          desc: R`[[createRoot]] بتسلّم React عنصر من الصفحة، و [[root.render(<App />)]] بتقولها ترسم إيه جواه. سطرين في [[main.tsx]] بيتكتبوا مرة، بس لو فيهم غلطة **الشاشة بتبيضّ** ومفيش حاجة في الصفحة تقولك ليه. الإجابة في الـ Console، والدرس ده بيعلّمك تقراها.`,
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
          try: R`في [[react-lab]] افتح [[index.html]] وغيّر [[id="root"]] لـ [[id="app"]] وسيب [[main.tsx]] زي ما هو. قبل ما تبص: الصفحة هيبقى فيها إيه، والرسالة هتشاور على أنهي ملف؟ وبعدين رجّعها، وامسح [[.render(...)]] وشوف: فيه رسالة ولا لأ؟ وفي الآخر رجّع الملفين زي ما كانوا.`,
          flag: "script",
          deep: {
            why: R`المتصفح بيفتح HTML، و React بتشتغل على components، ولازم حاجة توصّلهم. وفصلها عن [[App]] مفيد: نفس [[App]] ممكن تترسم في صفحة، أو في اختبار، أو على السيرفر، واللي بيتغير هو نقطة التسليم بس.`,
            how: R`الـ root object بيربط العنصر بشجرة الـ components. [[render]] بتحط الرسمة في الطابور، و React بتقارن الوصف الجديد باللي مرسوم وتعدّل الفرق بس. وده نفس اللي هيحصل بعدين لما component يغيّر نفسه. ولو ناديت [[render]] مرتين ورا بعض قبل ما تبدأ، بترسم آخر وصف بس (التمرين الرابع).`,
            when: R`مرة واحدة في كل تطبيق SPA، والقالب كاتبها لك. وبإيدك في حالتين: تزوّد React لجزء من موقع موجود (WordPress، أو صفحة HTML قديمة)، أو تعمل مشروع من غير قالب. لو الـ HTML جاي مرسوم من السيرفر، الدالة هي [[hydrateRoot]] مش دي.`,
            mistakes: R`الأربعة بتوع قسم ٢، وتنادي [[createRoot]] مرتين على نفس العنصر بدل ما تنادي [[root.render]] تاني. والأكبر منهم: تدوّر على سبب الشاشة البيضا في [[App.tsx]] وانت لسه مقريتش الـ Console.`
          },
          teach: R`## المشكلة: شاشة بيضا، ومفيش أي كلام

عدّلت حاجة، عملت Refresh، والصفحة فاضية. الـ HTML الأصلي مفيهوش غير [[<div id="root"></div>]]، فلو الـ JavaScript وقف قبل ما يرسم بيفضل الـ div الفاضي.

الشاشة شكلها واحد مهما كان السبب، والفرق كله في الـ Console. هنفهم السطور اللي بترسم، وبعدين نكسرها ٤ مرات عن قصد.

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

~~~react 120 crash main.jsx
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
2. الـ [[<script>]] اشتغل قبل ما العنصر يتعمل. [[<script type="module">]] بيستنى الصفحة لوحده ، لكن [[<script>]] عادي في [[<head>]] رجّع [[null]].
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

| الـ Console | السبب |
|---|---|
| [[404 (Not Found)]] على ملف [[.tsx]] أو [[.js]] | المسار في [[<script src>]] غلط، أو الموقع على مسار فرعي (الدرس الجاي) |
| [[does not provide an export named]] | [[default]] و named متلخبطين |
| [[blocked by CORS policy]] و [[origin 'null']] | الصفحة مفتوحة من [[file://]] |
| [[Objects are not valid as a React child]] أو أي [[TypeError]] | component وقع وهو بيترسم، فـ React شالت الشجرة كلها. السطر مكتوب في الرسالة |

---

## ٣. امشي بالترتيب ده كل مرة

1. **الـ Console** (F12). أول رسالة حمرا من فوق هي السبب، واللي تحتها غالبًا توابع.
2. **الـ Console فاضي؟** تاب **Elements**: [[<div id="root">]] موجود؟ وجواه حاجة؟ لو فيه عناصر ومش شايفها، المشكلة CSS (كلام أبيض على أبيض، أو ارتفاع صفر). ولو فاضي، يبقى مفيش [[render]].
3. تاب **Network** و Refresh: ملف [[main]] رجع [[200]]؟ لو [[404]] يبقى المسار.
4. **صغّر:** بدّل [[<App />]] بـ [[<h1>شغال</h1>]] في [[main.tsx]]. ظهرت؟ المشكلة جوه [[App]]. رجّعها وامسح نص اللي جواها، وهكذا لحد ما تمسكها.

الـ Console الأول لأنه بيقول السبب باسمه. اللي بيبدأ بالتخمين بيزوّد غلطة فوق الأولى.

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

الكلام فاضل والوقت بيتغير. قسناها: كتبنا «أحمد»، ونادينا [[render]] ٣ مرات، وقارنا العناصر قبل وبعد:

~~~text الناتج (Chrome 159)
الخانة هي نفس الـ element؟   true     والكلام: أحمد، والمؤشر لسه فيها
الـ <p> هي نفس الـ element؟   true     النص جواها بس اللي اتغير
~~~

React بنت وصف جديد كامل، وقارنته باللي مرسوم، ولقت الفرق نص واحد. فعدّلته وسابت الباقي. **طول ما شكل الشجرة ثابت، اللي المستخدم كتبه بيفضل.**

---

## ٥. خيار واحد هتحتاجه، وتوقيت

**لما component يقع عند زائر**، انت مش شايف الـ Console بتاعه. [[createRoot]] بتاخد خيارات، وأهمهم دالة بتتنادى ساعتها:

~~~tsx src/main.tsx
const root = createRoot(container, {
  onUncaughtError: (error, info) => {
    console.error(error)
    sendToServer({ message: String(error), where: info.componentStack })
  },
})
~~~

([[sendToServer]] دالة انت بتكتبها، و [[componentStack]] بيقول مين وقع وهو جوه مين.) وسطر [[console.error]] مهم: انت بتستبدل التسجيل العادي، ومن غيره الغلطة مبتظهرش في الـ Console خالص.

**و [[render]] مش بترسم في نفس اللحظة.** السطر اللي بعدها لسه شايف العنصر فاضي:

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

---

## ٦. React في حتة من صفحة موجودة

الصفحة دي HTML عادي. عايزين حتتين بس بـ React: كام واحد مستني، وحالة الفرع. كل حتة ليها [[createRoot]]:

~~~react 220 العنوان والفقرة HTML عادي، والباقي React main.jsx
import { createRoot } from 'react-dom/client';

// الصفحة القديمة: HTML من غير React
document.getElementById('root').innerHTML = $__bt
  <h2>صالون ورد</h2>
  <p>دلوقتي قدّامك <b id="queue"></b>، والفرع <b id="status"></b>.</p>
  <p>العنوان: شارع 9، المعادي.</p>$__bt;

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

React مسكت الـ [[<b>]] الاتنين بس. كده تدخّلها في موقع شغال من غير ما تعيد كتابته، بقاعدة واحدة: **العنصر اللي سلّمته لـ React متكتبش جواه من برّه** بـ [[innerHTML]] أو jQuery.

ولو ناديت [[createRoot]] مرتين على نفس العنصر، الـ Console بيقولك [[You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before]]: احتفظ بالـ root في متغير ونادي [[render]] عليه.

---

## الخلاصة

| الرسالة | التصليح |
|---|---|
| مفيش رسالة، و [[#root]] فاضي | زوّد [[root.render(<App />)]] |
| [[Target container is not a DOM element]] | الـ [[id]]، أو ترتيب الـ script |
| [[Functions are not valid as a React child]] | [[<App />]] بدل [[App]]، أو نادي الدالة |
| [[You passed a second argument to root.render]] | انقل الخيارات لـ [[createRoot]] |
| [[Cannot update an unmounted root]] | [[createRoot]] جديد |

---

## للرجوع: باقي خيارات createRoot، و render و unmount

**خيارات [[createRoot(domNode, options)]]:** [[onUncaughtError]] فوق، وفيه كمان:

| الخيار | بيعمل إيه |
|---|---|
| [[onCaughtError]] | بيتنادى لما Error Boundary يمسك غلطة component |
| [[onRecoverableError]] | بيتنادى لما React تلاقي مشكلة وتصلّحها لوحدها |
| [[identifierPrefix]] | بادئة للـ ids اللي [[useId]] بتعملها، عشان لو فيه كذا root في الصفحة ميتخبطوش |

**[[root.render(reactNode)]]** بتاخد أي حاجة تترسم: JSX، أو نص، أو رقم، أو [[null]] (تفضّي المكان). وبترجّع [[undefined]]. **وأول رسمة بتمسح اللي جوه العنصر**، وينفع تستغلها: [[<div id="root"><p>بنحمّل…</p></div>]] الجملة بتظهر لحد ما React ترسم.

**[[root.unmount()]]** بتشيل كل اللي مرسوم وتفصل React عن العنصر. بتحتاجها لو كود تاني (صفحة قديمة بـ jQuery مثلًا) هيمسح العنصر: ناديها **قبل** ما يتمسح، وإلا الـ components بتفضل شغالة في الذاكرة. وبعدها [[root.render]] بترمي [[Cannot update an unmounted root.]]: اعمل [[createRoot]] جديد.`,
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

| | اللي بعتهولك |
|---|---|
| أ | [[Uncaught Error: Target container is not a DOM element.]] |
| ب | [[Functions are not valid as a React child. ... root.render(Page)]] |
| ج | الـ Console فاضي، و [[<div id="root"></div>]] فاضي في Elements |
| د | [[GET http://localhost:5173/src/man.tsx 404 (Not Found)]] |`,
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
                  { say: R`العنوان ظاهر`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); return !!$('#title') && ar(text('#title')) === 'لوحه الاستقبال'` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('#title') && logs('error').length === 0` },
                  { say: R`لما component يقع، [[logError]] هي اللي بتتنادى`, run: R`await breakApp('component وقع للتجربة، و logError متنادتش'); return logs().some(l => l.includes('سجّلنا: component وقع'))` }
                ],
                bad: [
                  { why: "الخيارات لسه في render: العنوان ظاهر ومحدش بيسجّل", code: R`import { createRoot } from 'react-dom/client';
function App() { return <h2 id="title">لوحة الاستقبال</h2>; }
function logError(error) { console.log('سجّلنا:', error.message); }
const root = createRoot(document.getElementById('root'));
root.render(<App />, { onUncaughtError: logError });` },
                  { why: "الخيارات اتمسحت عشان الرسالة تسكت", code: R`import { createRoot } from 'react-dom/client';
function App() { return <h2 id="title">لوحة الاستقبال</h2>; }
function logError(error) { console.log('سجّلنا:', error.message); }
const root = createRoot(document.getElementById('root'));
root.render(<App />);` }
                ],
                also: [R`import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
const App = () => <h2 id="title">لوحة الاستقبال</h2>;
const logError = error => console.log('سجّلنا:', error.message);
const options = { onUncaughtError: error => logError(error) };
const box = document.querySelector('#root');
createRoot(box, options).render(<StrictMode><App /></StrictMode>);`] },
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

const nextRoot = createRoot(document.getElementById('next'));
// كمّل من هنا: ارسم Next، واعمل نفس الكلام لـ Total`,
                checks: [
                  { say: R`رقم 27 جوه [[#next]]`, run: R`return !!$('#next mark') && text('#next').trim() === '27'` },
                  { say: R`«41 ميعاد» جوه [[#total]]`, run: R`return text('#total').trim() === '41 ميعاد'` },
                  { say: R`العنوان القديم والفقرتين مكانهم`, run: R`return !!$('#old') && text('#old') === 'عيادة النخيل' && $$('#root > p').length === 2 && /^الدور دلوقتي/.test(text($$('#root > p')[0])) && /^النهارده اتحجز/.test(text($$('#root > p')[1]))` },
                  { say: R`الرقمين جايين من [[Next]] و [[Total]]، والـ Console من غير أحمر`, run: R`return renders('Next') === 1 && renders('Total') === 1 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "root واحد على الصفحة كلها: مسح اللي فيها", code: R`import { createRoot } from 'react-dom/client';
document.getElementById('root').innerHTML = $__bt<h2 id="old">عيادة النخيل</h2><p>الدور دلوقتي على رقم <b id="next"></b></p><p>النهارده اتحجز <b id="total"></b></p>$__bt;
function Next({ number }) { return <mark>{number}</mark>; }
function Total({ count }) { return <>{count} ميعاد</>; }
createRoot(document.getElementById('root')).render(<><Next number={27} /><Total count={41} /></>);` },
                  { why: "الرقم التاني اتكتب بـ textContent من غير Total", code: R`import { createRoot } from 'react-dom/client';
function Next({ number }) { return <mark>{number}</mark>; }
document.getElementById('root').innerHTML = $__bt<h2 id="old">عيادة النخيل</h2><p>الدور دلوقتي على رقم <b id="next"></b></p><p>النهارده اتحجز <b id="total"></b></p>$__bt;
createRoot(document.getElementById('next')).render(<Next number={27} />);
document.getElementById('total').textContent = '41 ميعاد';` }
                ],
                also: [R`import { createRoot } from 'react-dom/client';
document.getElementById('root').innerHTML = $__bt
  <h2 id="old">عيادة النخيل</h2>
  <p>الدور دلوقتي على رقم <b id="next"></b></p>
  <p>النهارده اتحجز <b id="total"></b></p>$__bt;
const Next = ({ number }) => <mark>{number}</mark>;
const Total = ({ count }) => <>{count} ميعاد</>;
const show = (id, what) => { const root = createRoot(document.querySelector('#' + id)); root.render(what); };
show('total', <Total count={41} />);
show('next', <Next number={27} />);`] },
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

const nextRoot = createRoot(document.getElementById('next'));
nextRoot.render(<Next number={27} />);

createRoot(document.getElementById('total')).render(<Total count={41} />);
~~~

- مكان لكل root. لو كتبت [[createRoot(document.getElementById('root'))]] ورسمت الاتنين هناك، أول رسمة هتمسح الصفحة القديمة كلها، والشرط التالت هيقع.
- [[createRoot(...).render(...)]] في سطر واحد كفاية لما مش هتحدّث تاني. لو هتحدّث الرقم، احتفظ بالـ root في متغير.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب ترتيب السطور اللي هتتطبع، وإيه اللي هيبقى في الصفحة في الآخر. (من قسم ٥، و [[unmount]] في «للرجوع»)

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
- [[unmount]] (في «للرجوع» آخر الدرس) فضّت العنصر وقفلت الـ root، فـ [[render]] بعدها بترمي error. عايز ترسم تاني؟ [[createRoot(box)]] جديد.` },
            { lvl: "تحدي", t: R`**اكتب اللي هيمسكها قبلك:** عايز لو أي component وقع، الزائر يشوف «حصلت مشكلة، حدّث الصفحة» بدل الشاشة البيضا، والغلطة تتسجّل. ابدأ من الكود ده في [[src/main.tsx]] في [[react-lab]] (بيقع عن قصد، وخد نسخة من الملف الأصلي قبلها)، واستخدم [[onUncaughtError]]، واعرض الجملة بـ JavaScript عادي في [[#oops]]. (من قسم ٥)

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
              done: R`الزائر شايف الجملة بدل الصفحة البيضا، والـ Console فيه سطر «سجّلنا» بنص الغلطة واسم الـ component. ولما تصلّح البيانات الجملة متظهرش. وفي الآخر رجّعت [[main.tsx]] الأصلي.`,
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
- ده آخر خط دفاع للتطبيق كله. الأحسن إن الجزء اللي وقع بس يختفي وباقي الصفحة تفضل: ده Error Boundary، وليه درس لوحده بعدين.
- **رجّع [[main.tsx]]:** الكود ده بيقع في كل مرة، فلو سبته كل تجربة جاية في [[react-lab]] هتبان بيضا. (وطول ما هو هناك ESLint بيعلّم عليه بـ [[only-export-components]]: مكان الـ component ملف لوحده، مش [[main.tsx]]، عشان Fast Refresh يشتغل.)` }
          ],
          sol: R`**مع [[id="app"]]:** الصفحة بيضا، والـ Console فيه [[Uncaught Error: Target container is not a DOM element.]]، والسطر اللي بيشاور عليه في [[main.tsx]]، مع إن اللي اتغيّر [[index.html]]. الرسالة بتقولك **فين اتكسر**، مش مين اللي كسره.

**من غير [[.render(...)]]:** الصفحة بيضا و**مفيش ولا رسالة**. مفيش غلطة أصلًا: انت عملت الـ root ومطلبتش رسم. دي الحالة اللي بتخليك تروح Elements وتلاقي [[<div id="root"></div>]] فاضي.`,
          ref: [{ t: "React DOM: createRoot", url: "https://react.dev/reference/react-dom/client/createRoot" }, { t: "React DOM: createRoot, Updating a root component", url: "https://react.dev/reference/react-dom/client/createRoot#updating-a-root-component" }, { t: "React DOM: createRoot, Troubleshooting", url: "https://react.dev/reference/react-dom/client/createRoot#troubleshooting" }, { t: "React: Add React to an Existing Project", url: "https://react.dev/learn/add-react-to-an-existing-project" }]
        },
        {
          cmd: "أول نشر",
          title: "انشر أول نسخة: build و base والصور، ولينك تبعته لحد",
          learn: R`تحط [[base]] صح عشان الملفات متطلعش 404، وتختار بين [[import]] للصورة وفولدر [[public]]، وتفك رسالة [[Minified React error]] برقمها، وتعرف خطوات النشر على GitHub Pages.`,
          out: R`نفس الصفحة شغالة على مسار فرعي بملفاتها وصورها، وعندك ملف workflow بينشر مع كل push.`,
          pre: [{ to: "react/npm create vite", why: R`[[npm run build]] و [[dist]] و [[preview]]` }, { to: "react/createRoot", why: R`الشاشة البيضا: هنا سببها 404` }, { to: "git/GitHub Pages و custom domain", why: R`إيه هي Pages، والموقع بيبقى عام، والدومين الخاص` }],
          desc: R`النشر = [[npm run build]]، وبعدها فولدر [[dist]] يروح على سيرفر ملفات. واللي بيوقّع أول نشر عند أغلب الناس سطر واحد: على GitHub Pages المشروع بيعيش على [[username.github.io/dork/]] مش في أول الدومين، ومن غير [[base]] كل الملفات بتطلع 404 والصفحة بيضا. هنعمل الموقف ده على جهازك في [[react-lab]] ونصلّحه، والنشر نفسه هتعمله في المشروع الكبير.`,
          example: R`npx vite build --outDir gh-test/react-lab --emptyOutDir
npx vite preview --outDir gh-test
npm run build
npm run preview`,
          try: R`في [[react-lab]] ومن غير [[base]]: شغّل أول سطرين من المثال، وافتح [[http://localhost:4173/react-lab/]] وتاب Network مفتوح. قبلها قول: الصفحة هتظهر؟ وكام طلب هيبقى 404؟`,
          deep: {
            why: R`الصفحة اللي على [[localhost]] محدش شايفها غيرك. ونشر أول نسخة بدري بيطلّع مشاكل المسارات والحروف الكبيرة والصغيرة وهي صغيرة، بدل ما تطلع كلها ليلة التسليم.`,
            how: R`المسار اللي أوله [[/]] معناه عند المتصفح «من أول الدومين»، مش من مكان الصفحة. فـ [[/assets/x.js]] على [[username.github.io/dork/]] بيروح [[username.github.io/assets/x.js]]، وده مكان مش بتاعك. و [[base]] بتزوّد [[/dork]] في أول كل مسار Vite بيكتبه: في [[index.html]]، وفي الـ CSS، وفي أي ملف استوردته. واللي انت كاتبه نص بإيدك جوه JSX مبيعرفش عنه حاجة.`,
            when: R`GitHub Pages ممتاز لصفحة تعريفية، أو مشروع في الـ portfolio، أو docs. لو محتاج سيرفر، أو نسخة تجريبية لكل تعديل، شوف «استضافات تانية» في «للرجوع».`,
            mistakes: R`تجرّب بـ [[npm run preview]] من غير [[base]] وتقول «شغال» (قسم ٢). وتنسى الشرطة الأخيرة (قسم ٣). وترفع [[dist]] في Git بإيدك مع إن الـ workflow بيعمله. وتكتب [[npx vite build --base=/dork/]] من Git Bash على ويندوز: بيحوّل [[/dork/]] لمسار على الديسك، فاكتبها في [[vite.config.ts]].`
          },
          teach: R`## المشكلة: شغال عندي، وأبيض على اللينك

رفعت المشروع على GitHub Pages، وبعت اللينك، والرد «الصفحة فاضية». هنعمل الموقف ده على جهازك من غير ما ننشر حاجة، ونصلّحه، وبعدين خطوات النشر.

> المسار الفرعي والـ 404 والتصليح اتجرّبوا في [[react-lab]] على Vite 8.4.6 و Chrome 159. اللي على GitHub والاستضافات التانية من وثائق Vite و GitHub، ومنشرناش حاجة فعلًا.

---

## ١. إيه اللي بيتنشر

[[npm run build]]، وفولدر [[dist]] بس. ملفات static: مفيش Node ولا React شغالين على السيرفر، وأي مكان بيقدّم ملفات ينفع.

---

## ٢. جرّب المسار الفرعي على جهازك

ريبو اسمه [[react-lab]] لو اتنشر هيبقى على [[https://USERNAME.github.io/react-lab/]]. نقلّد الوضع ده: نبني جوه فولدر اسمه [[react-lab]]، ونشغّل السيرفر من الفولدر اللي فوقه.

~~~bash
npx vite build --outDir gh-test/react-lab --emptyOutDir
npx vite preview --outDir gh-test
~~~

~~~text تاب Network على localhost:4173/react-lab/
200  /react-lab/
404  /assets/index-B0BAS2hg.js
404  /favicon.svg
~~~

الـ HTML وصل، والملفات اللي هو طالبها لأ. من غير الـ [[.js]] مفيش React، و [[#root]] فاضي. **ده شكل الشاشة البيضا بعد النشر.** بص على المسارات: الصفحة في [[/react-lab/]] والطلبات رايحة أول الدومين.

> **ليه [[npm run preview]] لوحده مبيبيّنهاش؟** لأنه بيحط [[dist]] في أول الدومين، فـ [[/assets/...]] موجودة. حتى لو فتحت [[/react-lab/]] عليه هيفتحلك الصفحة سليمة (جرّبناها). عشان كده احتجنا الفولدر الزيادة.

خلّصت: [[Ctrl+C]]، و **امسح فولدر [[gh-test]]**. ملف [[.gitignore]] بتاع القالب مش عارفه، فلو سبته هيترفع مع أول commit.

---

## ٣. [[base]]: السطر اللي بيصلّحها

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/react-lab/',
  plugins: [react()],
})
~~~

[[base]] = المسار اللي الموقع هيعيش تحته، ونفس اسم الريبو بالحرف، و [[/]] في الأول وفي الآخر. بعدها [[npm run build]] و [[npm run preview]]:

~~~text تاب Network على localhost:4173/react-lab/
200  /react-lab/
200  /react-lab/assets/index-B0BAS2hg.js
200  /react-lab/favicon.svg
~~~

كله 200. و Vite عدّل مسار الـ favicon اللي مكتوب في [[index.html]] لوحده. ومن هنا [[npm run dev]] و [[preview]] الاتنين بيفتحوا على [[/react-lab/]].

- الموقع على [[USERNAME.github.io/dork/]]: [['/dork/']].
- على [[USERNAME.github.io]] (ريبو بالاسم ده)، أو دومين باسمك: [['/']]، أو متكتبهاش.
- مش عارف لسه: [['./']]، مسارات نسبية لمكان الملف.

**والشرطة الأخيرة؟** لو نسيت الأولى Vite بيحذّرك. لو نسيت الأخيرة ([['/react-lab']]) **مش بيقول حاجة**، والصفحة نفسها بتفتح. اللي بيقع حاجة واحدة، في القسم الجاي.

---

## ٤. الصور: [[import]] ولا [[public]]؟

### import للصورة من الكود

~~~tsx src/App.tsx
import hero from './assets/hero.png'

export default function App() {
  return <img src={hero} alt="استقبال العيادة" width="120" />
}
~~~

[[hero]] مش الصورة، دي **نص فيه المسار النهائي**: [[/react-lab/assets/hero-CLDdwZDr.png]] بعد الـ build. [[base]] اتحطت لوحدها، والاسم فيه hash فالمتصفح مياخدش صورة قديمة من الكاش. ولو مسحت الملف الـ build بيقع قدامك. ونفس الكلام لـ [[url(...)]] جوه ملف CSS. **دي الطريقة الأولى لأي صورة الكود بيذكرها.**

### فولدر [[public]]

أي ملف فيه بيتنسخ لـ [[dist]] زي ما هو، بنفس اسمه. استخدمه لملف محدش بيذكره في الكود ([[robots.txt]])، أو لازم اسمه يفضل ثابت. وتكتب مساره من غير كلمة [[public]]: [[/favicon.svg]].

والفخ هنا. المسار ده Vite بيعدّله في [[index.html]] وفي ملفات CSS، بس **مبيلمسش نص مكتوب جوه JSX**. جرّبنا الأربعة دول تحت [[/react-lab/]]:

| بتكتب في JSX | الطلب | |
|---|---|---|
| [[src={hero}]] من import | [[/react-lab/assets/hero-….png]] | 200 |
| [[src={import.meta.env.BASE_URL + 'favicon.svg'}]] | [[/react-lab/favicon.svg]] | 200 |
| [[src="/favicon.svg"]] | [[/favicon.svg]] | 404 |
| [[src="./src/assets/hero.png"]] | [[/react-lab/src/assets/hero.png]] | 404: فولدر [[src]] مش بيتنشر |

[[import.meta.env.BASE_URL]] قيمة Vite بيبدّلها بالـ [[base]] وقت الـ build، ولازم تتكتب كده بالحرف. وهنا الشرطة الأخيرة بتفرق: مع [['/react-lab']] السطر التاني طلب [[/react-labfavicon.svg]]، وطلع 404 لوحده.

> صفحة Static Assets في وثائق Vite بتقول «اكتب ملفات [[public]] كده دايمًا: [[/icon.png]]». ده صح طول ما [[base]] هي [[/]]، وجوه HTML و CSS. لمسار بتركّبه في الكود، صفحة Public Base Path هي اللي بتقول استخدم [[BASE_URL]].

---

## ٥. النشر على GitHub Pages

الخطوات دي هتعملها على [[dork]] في المشروع الكبير، مش على [[react-lab]]:

1. **[[base]]** في [[vite.config.ts]] باسم الريبو: [['/dork/']].
2. **الريبو:** ارفع المشروع على GitHub (كورس Git). [[.gitignore]] بتاع القالب بيمنع [[node_modules]] و [[dist]]، وده صح. على الخطة المجانية Pages للريبوهات الـ public بس.
3. **الإعداد:** في الريبو **Settings ← Pages**، وتحت **Build and deployment** من قايمة **Source** اختار **GitHub Actions**.
4. **الـ workflow:** اعمل الملف اللي تحت. من وثائق Vite زي ما هو، من غير التعليقات.
5. **[[git push]]**، وافتح تاب **Actions** تابع التشغيل. لما يخلص، اللينك بيظهر فيه وفي Settings ← Pages.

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
| [[permissions]] | ٣ تصاريح: يقرا الكود، ويكتب على Pages، و [[id-token: write]] يطلّع بطاقة هوية بتثبت لـ Pages إن الطلب جاي من الـ workflow ده. متشيلش التالت |
| [[concurrency]] | لو عملت push ورا push، القديم يتلغي |
| [[npm ci]] | يسطّب اللي في [[package-lock.json]] بالظبط، فلازم الملف ده يكون مرفوع |
| [[path: './dist']] | الفولدر اللي هيتنشر، ناتج الـ build |

(الأرقام الطويلة بعد [[@]] بتثبّت نسخة كل action بالظبط.)

---

## ٦. رسالة الـ error في الإنتاج: رقم بدل كلام

نفس الغلطة (عرضنا object في JSX) في التطوير وبعد الـ build:

~~~text npm run dev
Uncaught Error: Objects are not valid as a React child (found: object with keys {name, area}). If you meant to render a collection of children, use an array instead.
~~~

~~~text بعد النشر
Uncaught Error: Minified React error #31; visit https://react.dev/errors/31?args[]=object%20with%20keys%20%7Bname%2C%20area%7D for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
~~~

React بتشيل الكلام من نسخة الإنتاج عشان الزائر ميحمّلش رسايل مش ليه. افتح اللينك، والصفحة بتكتب الرسالة كاملة، واللي بعد [[args]] هو التفاصيل. وبعدين شغّل نفس الحالة في [[npm run dev]]: هناك بس هتلاقي اسم الـ component والسطر. وتحذيرات زي [[class]] بدل [[className]] **مش بتطلع في الإنتاج أصلًا**.

---

---

## الخلاصة

| السؤال | الإجابة |
|---|---|
| إيه اللي بيتنشر؟ | [[dist]] بس |
| بيضا و 404 على [[/assets]]؟ | [[base]] ناقصة: اكتبها باسم الريبو، بالشرطتين |
| صورة في الكود | [[import]] |
| ملف في [[public]] من JSX | الزق قبله [[import.meta.env.BASE_URL]] |
| [[Minified React error #31]] | الرسالة الكاملة على [[react.dev/errors/31]] |

---

## للرجوع: مشاكل بعد النشر، واستضافات تانية، وصور بأسامي متغيرة

### اتنشر وفيه مشكلة؟

| الأعراض | السبب |
|---|---|
| بيضا، وفي Network [[404]] على [[/assets/...]] | [[base]] ناقصة، أو مش نفس اسم الريبو |
| بيضا، وفي Network [[404]] على [[/src/main.tsx]] | بتنشر الكود نفسه مش [[dist]]: غيّر الـ Source لـ GitHub Actions |
| الـ workflow وقع عند [[npm run build]] وهو شغال عندك | حرف كبير وصغير في اسم ملف، أو كنت بتشغّل [[npm run dev]] بس |
| الصورة بس اللي مكسورة | [[src="/..."]] في JSX، أو [[base]] من غير الشرطة الأخيرة |

### استضافات تانية

كلهم [[npm run build]] وفولدر [[dist]]، و [[base]] تفضل [[/]] لأنهم بيدّوك دومين فرعي لوحدك. لو هتختار غير Pages، ابدأ من التلاتة دول:

| الاستضافة | تختارها لما | الطريقة |
|---|---|---|
| Netlify | عايز لينك تجريبي لكل pull request من غير إعداد | اربط الريبو من الموقع. أو [[npm i -g netlify-cli]] وبعدها [[netlify init]] و [[netlify deploy --prod]] |
| Vercel | المشروع ممكن يتنقل لـ Next.js بعدين | اربط الريبو، وبيتعرّف على Vite لوحده. أو [[npm i -g vercel]] وبعدها [[vercel]] |
| Cloudflare Pages | الدومين بتاعك عندهم أصلًا | Workers & Pages، وبعدها Pages، واربط الريبو واختار الـ preset |

> لما تطبيقك يبقى فيه صفحات ([[/doctors/5]])، الاستضافة لازم ترجّع [[index.html]] لأي مسار. دلوقتي عندك صفحة واحدة.

### [[new URL]]: صورة اسمها جاي من متغير

عندك أيقونة لكل خدمة، واسم الملف جاي من البيانات. [[import]] محتاج الاسم مكتوب، فالبديل:

~~~tsx
function iconUrl(name: string) {
  return new URL($__bt./assets/$__{name}.svg$__bt, import.meta.url).href
}

<img src={iconUrl('react')} alt="React" width="40" />
~~~

جرّبناها: Vite حط في [[dist]] كل ملفات [[.svg]] اللي في [[assets]]، والصورة رجعت 200. وليها حدين: الفولدر والامتداد لازم يبقوا مكتوبين في النص (لما بعتنا المسار كله في متغير الـ build عدّى والصورة طلعت 404)، ومش بتشتغل مع الرسم على السيرفر (SSR).

### لواحق الاستيراد

الملفات الصغيرة (أقل من 4096 بايت) بتتحط **جوه** الـ JavaScript نفسه كـ [[data:...]] بدل طلب لوحدها. الرقم بيتغير من [[build.assetsInlineLimit]].

| الكتابة | بترجّع |
|---|---|
| [[import x from './a.svg?no-inline']] | مسار ملف، حتى لو صغير |
| [[import x from './a.svg?inline']] | [[data:...]]، حتى لو كبير |
| [[import x from './note.txt?raw']] | محتوى الملف كنص |
| [[import x from './worklet.js?url']] | مسار ملف من نوع Vite مش بيعتبره صورة |
| [[import W from './job.js?worker']] | كود بيشتغل في الخلفية (Web Worker)، من الوثائق |

ولو TypeScript قالك [[Cannot find module './a.svg']]: ده في مشروع معمول بالإيد. ضيف [["types": ["vite/client"] ]] في [[tsconfig.app.json]]. القالب عاملها.

### باقي الاستضافات في وثائق Vite

**GitLab Pages** زي GitHub: [[base: '/REPO/']]، والملف ده في أول المشروع:

~~~yaml .gitlab-ci.yml
image: node:lts
pages:
  stage: deploy
  cache:
    key:
      files:
        - package-lock.json
      prefix: npm
    paths:
      - node_modules/
  script:
    - npm install
    - npm run build
    - cp -a dist/. public/
  artifacts:
    paths:
      - public
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
~~~

**Google Firebase:** [[npm i -g firebase-tools]]، والملفين دول، وبعد الـ build [[firebase deploy]]:

~~~json firebase.json
{
  "hosting": {
    "public": "dist",
    "ignore": [],
    "rewrites": [{ "source": "**", "destination": "/index.html" }]
  }
}
~~~

~~~json .firebaserc
{ "projects": { "default": "<YOUR_FIREBASE_ID>" } }
~~~

**Cloudflare Workers** (لو هتزوّد API جنب الصفحة): [[npm install --save-dev @cloudflare/vite-plugin]]، وزوّد [[cloudflare()]] في [[plugins]] بتاعة [[vite.config.ts]]، وملف [[wrangler.jsonc]] فيه [[{ "name": "dork" }]]، وبعد الـ build [[npx wrangler deploy]].

| الاستضافة | الطريقة |
|---|---|
| Surge | [[npm i -g surge]] وبعدها [[surge dist]] |
| Render | New ثم Static Site. الأمر [[npm install && npm run build]]، والـ Publish Directory هو [[dist]] |
| Azure Static Web Apps | إضافة Azure Static Web Apps في VS Code بتعملك الـ workflow |
| Flightcontrol | [[flightcontrol.dev/docs/reference/examples/vite]] |
| xmit | [[xmit.dev/guides/vite-quickstart]] |
| Zephyr Cloud | بيركب في خطوة الـ build، فكل build بيتنشر: [[docs.zephyr-cloud.io/bundlers/vite]] |
| EdgeOne Pages | [[pages.edgeone.ai/document/vite]] |`,
          lines: [
            R`نسخة تجربة جوه [[gh-test/react-lab]]، عشان الصفحة تعيش تحت [[/react-lab/]] زي GitHub Pages. و [[--emptyOutDir]] بتفضّي الفولدر ده الأول.`,
            R`سيرفر من الفولدر اللي فوق. لو [[base]] ناقصة هتشوف الـ 404 هنا. وبعدها امسح [[gh-test]].`,
            R`بعد ما حطيت [[base]]: نسخة الإنتاج الحقيقية في [[dist]].`,
            R`بيفتح النسخة دي على [[localhost:4173/react-lab/]]، عشان تتأكد إن كل الطلبات 200.`
          ],
          practice: [
            { lvl: "سريع", t: R`**[[base]] هتبقى إيه؟** (١) ريبو [[salon-ward]] على GitHub Pages. (٢) ريبو اسمه [[ali-dev.github.io]]. (٣) نفس الأول بعد ما ربطته بدومين [[ward.example]]. (٤) نفس المشروع على Netlify. (من قسم ٣)`,
              done: R`٤ قيم بالشرطة في الأول والآخر، وعرفت ليه التالتة اتغيرت مع إن الكود متغيرش.`,
              sol: R`| | [[base]] | ليه |
|---|---|---|
| ١ | [['/salon-ward/']] | الموقع بيعيش تحت اسم الريبو |
| ٢ | [['/']] | الريبو ده بالذات بيتنشر في أول الدومين |
| ٣ | [['/']] | الدومين بتاعك أوله الموقع. لو سبت [['/salon-ward/']] هترجع الـ 404 بالعكس |
| ٤ | [['/']] | Netlify بيديك دومين فرعي لوحدك |

**الغلطة الشائعة:** [['/salon-ward']] من غير الشرطة الأخيرة. الصفحة بتفتح ومفيش تحذير، وأول صورة من [[public]] بـ [[BASE_URL]] تطلع [[/salon-wardlogo.svg]].` },
            { lvl: "تطبيق", t: R`**اثبت المشكلة قبل ما تحلها:** في [[react-lab]]، من غير [[base]]، قلّد المسار الفرعي وصوّر تاب Network. وبعدين صلّح وصوّر تاني. وفي الآخر شيل سطر [[base]]: المشروع ده للتجارب ومش هيتنشر. (من قسم ٢ و ٣)`,
              done: R`صورتين لنفس العنوان [[/react-lab/]]: واحدة فيها 404 على ملف الـ JavaScript، والتانية كلها 200. ومفيش فولدر [[gh-test]] متساب.`,
              sol: R`~~~bash
npx vite build --outDir gh-test/react-lab --emptyOutDir
npx vite preview --outDir gh-test
~~~

~~~text قبل
200  /react-lab/
404  /assets/index-B0BAS2hg.js
404  /favicon.svg
~~~

[[Ctrl+C]]، وامسح [[gh-test]]، وزوّد [[base: '/react-lab/',]] في [[vite.config.ts]]، وبعدين [[npm run build]] و [[npm run preview]]:

~~~text بعد
200  /react-lab/
200  /react-lab/assets/index-B0BAS2hg.js
200  /react-lab/favicon.svg
~~~

- لو عندك CSS في [[App.css]] هتلاقي سطر زيادة لملف [[.css]] في المرتين.
- **متستخدمش [[gh-test]] بعد ما تحط [[base]]:** preview بيزوّدها هو كمان، فالصفحة تبقى على [[/react-lab/react-lab/]]، وملفاتها 404 مع إن الإعداد صح.` },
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
            { lvl: "تطبيق", t: R`**الشرطة الناقصة:** [[BASE_URL + 'logo.svg']] بيطلع [[/dorklogo.svg]] لو حد نسي الشرطة الأخيرة، ومن غير تحذير. اكتب [[publicUrl]] اللي بتستحمل الغلطة: بتاخد الـ base واسم الملف، وترجّع مسار فيه شرطة واحدة بينهم، سواء الشرطة موجودة في آخر الـ base، أو في أول الاسم، أو ناقصة من الاتنين. اكتبها في [[publicUrl.js]]. (من قسم ٤)`,
              done: R`التلات سطور: [[/dork/logo.svg]] مرتين، و [[/logo.svg]].`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
// بتلزق base الموقع باسم ملف من فولدر public
export function publicUrl(base, file) {
  return base + file;
}`,
                checks: [
                  { say: R`التلات مسارات اللي في الصفحة صح`, run: R`return $$('li').map(x => x.textContent).join() === '/dork/logo.svg,/dork/logo.svg,/logo.svg'` },
                  { say: R`وصح مع أسامي تانية: ريبو تاني، وملف جوه فولدر، و base نسبية`, run: R`const f = exports('publicUrl').publicUrl; for (const [b, n, want] of [['/salon-ward', 'map.png', '/salon-ward/map.png'], ['/dork/', '/icons/a.svg', '/dork/icons/a.svg'], ['./', 'a.svg', './a.svg'], ['/', 'robots.txt', '/robots.txt']]) if (f(b, n) !== want) throw new Error('مع ' + b + ' و ' + n + ' رجّعت ' + f(b, n)); return true` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('li').length === 3 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "شرطة زيادة على طول، فبتتكرر", code: R`import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
export function publicUrl(base, file) {
  return base + '/' + file;
}` },
                  { why: "بتصلّح الـ base بس، والاسم اللي أوله شرطة بيتكرر", code: R`import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
export function publicUrl(base, file) {
  return (base.endsWith('/') ? base : base + '/') + file;
}` },
                  { why: "مكتوبة لـ dork بس", code: R`import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
export function publicUrl(base, file) {
  return base === '/' ? '/logo.svg' : '/dork/logo.svg';
}` }
                ],
                also: [R`import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
export const publicUrl = (base, file) => (base + '/' + file).split('/').filter((part, i) => part || i === 0).join('/');`, R`import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
export function publicUrl(base, file) {
  if (!base.endsWith('/')) base += '/';
  if (file.startsWith('/')) return base + file.slice(1);
  return $__bt$__{base}$__{file}$__bt;
}`] },
              sol: R`~~~react 140 App.jsx
import { publicUrl } from './publicUrl';

export default function App() {
  return (
    <ul>
      <li>{publicUrl('/dork/', 'logo.svg')}</li>
      <li>{publicUrl('/dork', 'logo.svg')}</li>
      <li>{publicUrl('/', '/logo.svg')}</li>
    </ul>
  );
}
//// publicUrl.js
// بتلزق base الموقع باسم ملف من فولدر public
export function publicUrl(base, file) {
  const start = base.endsWith('/') ? base : base + '/';
  const name = file.startsWith('/') ? file.slice(1) : file;
  return start + name;
}
~~~

- الشرطة ممكن تيجي من الناحيتين، فكل ناحية ليها سطر.
- **الغلطة الشائعة:** تزوّد [['/']] على طول، فالأولى تبقى [[/dork//logo.svg]].
- في مشروعك هتناديها كده: [[publicUrl(import.meta.env.BASE_URL, 'logo.svg')]]. وبرضه صلّح [[base]] نفسها: الدالة دي حزام أمان، مش بديل عن الإعداد الصح.` },
            { lvl: "تطبيق", t: R`**فك الرسالة:** زائر بعتلك سطر من Console الموقع. اكتب الغلطة بالكلام، وفين هتدوّر في الكود. (من قسم ٦)

~~~text
Uncaught Error: Minified React error #31; visit https://react.dev/errors/31?args[]=object%20with%20keys%20%7Bname%2C%20area%7D
~~~`,
              done: R`كتبت الرسالة الكاملة ومعاها أسامي الخانات، وعارف بتدوّر على إيه في الـ JSX.`,
              sol: R`**الرسالة:** [[Objects are not valid as a React child (found: object with keys {name, area}). If you meant to render a collection of children, use an array instead.]]

- رقم 31 من الصفحة، والتفاصيل من اللينك نفسه: [[%20]] مسافة، و [[%7B]] و [[%7D]] هما [[{ }]]، و [[%2C]] فاصلة. وفي الـ Console: [[decodeURIComponent('object%20with%20keys%20%7Bname%2C%20area%7D')]].
- **هتدوّر على:** object فيه [[name]] و [[area]]، يعني غالبًا الفرع، ومكتوب [[{branch}]] بدل [[{branch.name}]].
- شغّل نفس الصفحة بـ [[npm run dev]] عشان تاخد اسم الـ component والسطر.` },
            { lvl: "تحدي", t: R`**اكتب السكربت اللي يمنعها:** [[check-base.mjs]] بياخد اسم الريبو، ويتأكد إن [[base]] في [[vite.config.ts]] هي [[/الاسم/]] بالشرطتين، وإن كل [[src]] و [[href]] لملف عندك في [[dist/index.html]] بيبدأ بيها، ويخرج بكود 1 لو لأ. جرّبه على ٣ builds: من غير [[base]]، وبـ [[base]] ناقصها الشرطة الأخيرة، وبيها صح. (من قسم ٣)`,
              done: R`كود 1 وسبب مكتوب في الأولى والتانية، وكود 0 في التالتة.`,
              sol: R`~~~js check-base.mjs
// node check-base.mjs <اسم الريبو>      (بعد npm run build)
import { readFileSync } from 'node:fs'

const repo = process.argv[2]
if (!repo) { console.log('اكتب اسم الريبو: node check-base.mjs react-lab'); process.exit(1) }

const want = '/' + repo + '/', bad = []
const base = readFileSync('vite.config.ts', 'utf8').match(/base:\s*['"]([^'"]*)['"]/)?.[1] ?? '/'
if (base !== want) bad.push('base في vite.config.ts: ' + base + ' والمفروض ' + want)

const html = readFileSync('dist/index.html', 'utf8')
const urls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(u => !/^(https?:|data:|#)/.test(u))
if (urls.length === 0) bad.push('dist/index.html مفيهوش ولا مسار: ده مش ناتج build')
for (const u of urls) if (!u.startsWith(want)) bad.push('مسار غلط: ' + u)

console.log(bad.length ? bad.join('\n') : urls.length + ' مسارات، كلهم تحت ' + want)
process.exit(bad.length ? 1 : 0)
~~~

~~~text node check-base.mjs react-lab
من غير base:              base في vite.config.ts: / والمفروض /react-lab/
                          مسار غلط: /favicon.svg
                          مسار غلط: /assets/index-B0BAS2hg.js      كود الخروج 1

base: '/react-lab'        base في vite.config.ts: /react-lab والمفروض /react-lab/
                          كود الخروج 1

base: '/react-lab/'       2 مسارات، كلهم تحت /react-lab/           كود الخروج 0
~~~

- الحالة التانية [[index.html]] فيها سليم: Vite بيصلّح الشرطة هناك، ومش بيصلّحها في [[BASE_URL]]. عشان كده بنقرا الإعداد نفسه كمان.
- سطر [[urls.length === 0]]: من غيره، ملف فاضي هيعدّي ويقول تمام.
- بياخد الاسم من غير شرط، لأن Git Bash على ويندوز بيحوّل [[/react-lab/]] في الأمر لمسار على الديسك.
- وحدّه: مش بيشوف [[src="/..."]] المكتوبة جوه JSX.` }
          ],
          sol: R`الصفحة بيضا، و [[/react-lab/]] نفسها 200، و**طلبين 404**: الـ JavaScript والـ favicon. الاتنين رايحين لأول الدومين. (لو عندك CSS مش فاضي هيبقوا ٣.)

وبعد [[base: '/react-lab/']] و [[npm run build]] و [[npm run preview]]: نفس العنوان، وكل الطلبات تحت [[/react-lab/]] وبترجع 200.`,
          ref: [{ t: "Vite: Deploying a Static Site", url: "https://vite.dev/guide/static-deploy" }, { t: "Vite: Static Asset Handling", url: "https://vite.dev/guide/assets" }, { t: "Vite: Public Base Path", url: "https://vite.dev/guide/build#public-base-path" }, { t: "React: Minified errors", url: "https://react.dev/errors" }, { t: "GitHub: Configuring a publishing source for Pages", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" }]
        },
        {
          cmd: "framework ولا من الصفر؟",
          title: "تبدأ المشروع بـ framework زي Next.js، ولا بـ Vite؟",
          learn: R`تختار لأي مشروع جديد: framework ولا أداة build، وتعرف كل واحدة من اللي على ناحية «من الصفر» معناها إيه، وتقيس بنفسك ليه تحميل حاجة ورا حاجة بيبطّأ الصفحة.`,
          out: R`قرار مكتوب لأربع مشاريع مختلفة، وصفحة وقت تحميلها نزل من ثانية لـ ٨ من عشرة بترتيب أحسن.`,
          pre: [{ to: "react/npm create vite", why: R`Vite وأداة الـ build من هناك` }, { to: "react/أول نشر", why: R`نشرت صفحة static بإيدك، فعارف إيه اللي بيوصل للزائر` }, { to: "js/Promise.all و allSettled", why: R`تجربة التحميل بتستخدمها` }],
          desc: R`نشرت صفحة بـ Vite، وده كان اختيار مناسب للتعلّم. لمشروع شغل، فريق React بيقول: ابدأ بـ **framework** (زي Next.js) لو تطبيق جديد، وابدأ من الصفر بأداة build لو ظروفك مش راكبة على اللي موجود أو عايز تتعلم الأساس. هنا هتعرف الفرق في إيه، ومتى تاخد كل واحد.`,
          example: R`npx create-next-app@latest
npx create-react-router@latest
npx create-expo-app@latest
npm create vite@latest my-app -- --template react-ts`,
          try: R`في صندوق قسم ٢ غيّر وقت البيانات من 600 لـ 100 في المكانين. قبل ما تبص احسب: الشريط الأول هيبقى كام، والتاني كام؟`,
          deep: {
            why: R`الاختيار ده بيتاخد في أول يوم، وتغييره بعد ٣ شهور معناه نقل كل الصفحات. فاسأل السؤالين دول بدري: محركات البحث هتشوف الموقع؟ وحد محتاج سيرفر؟`,
            how: R`framework زي Next.js جواه أداة build، ومعاها حلول راكبة على بعض: الصفحات، والبيانات، وتقسيم الكود، والرسم على السيرفر. أداة الـ build لوحدها بتديك صفحة واحدة شغالة في المتصفح، والباقي عليك. الفرق مش في React نفسها: نفس الـ components بتشتغل في الاتنين، واللي بيتغير هو مين بينادي عليهم وفين.`,
            when: R`framework: موقع لازم يطلع في Google، أو أول زيارة لازم تفتح بسرعة، أو محتاج كود على السيرفر. Vite: لوحة ورا login، أو أداة داخلية، أو حتة React في موقع موجود، أو بتتعلم.`,
            mistakes: R`تختار بالشهرة بدل الاحتياج. وتفتكر إن full-stack framework معناه لازم سيرفر: التلاتة اللي تحت بيعرفوا يطلّعوا ملفات static. وتبدأ بـ Vite لموقع عام، وتزوّد حاجة كل شهر لحد ما يبقى عندك framework محدش غيرك فاهمه.`
          },
          teach: R`## المشكلة: أربع طلبات، ونفس السؤال

لوحة استقبال لعيادة، وموقع عام لصالون، وتطبيق موبايل للمرضى، ومشروع تتعلم فيه. كلهم React. تبدأ كلهم بـ [[npm create vite]]؟ التلاتة الأولانيين هيشتغلوا بشكل أو بآخر، بس واحد منهم مش هيظهر في Google كويس، وواحد مش هينزل على الموبايل أصلًا.

---

## ١. كلام فريق React

تطبيق جديد للشغل؟ ابدأ بـ framework. ودول اللي بيرشّحهم لتطبيق كامل:

| الـ framework | الأمر | لإيه |
|---|---|---|
| Next.js (App Router) | [[npx create-next-app@latest]] | مواقع وتطبيقات بسيرفر ومن غيره |
| React Router | [[npx create-react-router@latest]] | مكتبة الصفحات المشهورة، ومع Vite بتبقى framework كامل |
| Expo | [[npx create-expo-app@latest]] | تطبيقات Android و iOS وويب من كود واحد |

التلاتة بيعرفوا يطلّعوا ملفات static ترفعها زي ما نشرت، ولو احتجت سيرفر بعدين تشغّله لصفحة صفحة.

وفيه اتنين لسه طالعين وماشيين في نفس الاتجاه: **TanStack Start** (لسه Beta في وثائق React) و **RedwoodSDK**. اتأكد من حالة الإصدار قبل ما تبني عليهم شغل.

> الأوامر هنا والأكواد اللي في الجزء الجاي من وثائق React، ومشغّلناهاش. اللي شغّلناه صندوق قسم ٢.

### فريق React شايف الـ full-stack إزاي؟

فيه ميزتين في React نفسها بيبانوا أوضح مع framework. الأولى **Server Components**: component بيشتغل على السيرفر بس، فيقرا من قاعدة البيانات على طول، وكوده ميوصلش للمتصفح:

~~~jsx من وثائق React (متختصر)
async function Talks({ confId }) {
  const talks = await db.Talks.findAll({ confId });
  const videos = talks.map(talk => talk.video);
  return <SearchableVideoList videos={videos} />;
}
~~~

والتانية **Suspense** للبيانات: «لحد ما الجزء ده يجهز، اعرض ده بداله»:

~~~jsx من وثائق React
<Suspense fallback={<TalksLoading />}>
  <Talks confId={conf.id} />
</Suspense>
~~~

الأولى محتاجة framework أو أداة build بتدعمها. التانية بتشتغل من غيره كمان، والـ framework بيوصّلها بالصفحات والسيرفر. وحسب الوثائق، Next.js دلوقتي أكمل تنفيذ للاتنين.

---

## ٢. ومن الصفر: هتحل بنفسك إيه؟

**الأول أداة build.** Vite اللي معاك، أو **Parcel** ([[npm install --save-dev parcel]]، من غير ملف إعدادات تقريبًا)، أو **Rsbuild** ([[npx create-rsbuild --template react]]، مبني على Rspack). ولـ React Native الأداة اسمها **Metro**، وبتيجي جاهزة مع Expo.

**وبعدها اللي أي تطبيق بيوصله:**

| المشكلة | يعني إيه | ترشيح وثائق React |
|---|---|---|
| Routing | كل عنوان URL يفتح شاشته | React Router أو TanStack Router |
| Data fetching | بيانات من سيرفر، ومعاها حالات التحميل والخطأ والكاش | TanStack Query أو SWR أو RTK Query. ولـ GraphQL: Apollo أو Relay |
| Code splitting | الزائر ينزّل كود الصفحة اللي فاتحها بس | قسّم حسب الصفحات (الـ routes) |
| طريقة الرسم | **SPA**: كله في المتصفح، ده اللي عندك. **SSR**: السيرفر بيبعت HTML جاهز. **SSG**: الـ HTML بيتعمل وقت الـ build. **RSC**: Server Components | تختار لكل صفحة لوحدها: صفحة الهبوط SSG، وصفحة فيها أخبار SSR |

### حاجة ورا حاجة: الـ waterfall

الأربعة دول مربوطين ببعض، ودي أشهر نتيجة. component اتقسم لملف لوحده، وبيجيب بياناته بنفسه: المتصفح بينزّل **كوده** الأول، ولما يشتغل يطلب **بياناته**. **توقّع:** الكود ٤٠٠ مللي ثانية والبيانات ٦٠٠. الزائر هيستنى كام في كل طريقة؟

~~~react 230 الشريطين بيتقاسوا قدامك main.jsx
import { createRoot } from 'react-dom/client';

// بنقلّد الشبكة: كل طلب بياخد وقت معلوم
const load = ms => new Promise(done => setTimeout(done, ms));

async function oneByOne() {
  await load(400);                       // الكود
  await load(600);                       // وبعده البيانات
}
async function together() {
  await Promise.all([load(400), load(600)]);
}

function Bar({ label, ms }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <p style={{ margin: 0 }}>{label}: {ms === null ? 'بيتقاس…' : ms + ' ms'}</p>
      <div style={{ background: '#0b7a6f', height: 14, borderRadius: 7, width: (ms || 0) / 4 }} />
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
let first = null, second = null;
function draw() {
  root.render(<><Bar label="ورا بعض" ms={first} /><Bar label="مع بعض" ms={second} /></>);
}
async function measure(job) {
  const start = performance.now();
  await job();
  return Math.round(performance.now() - start);
}

draw();
measure(oneByOne).then(ms => { first = ms; draw(); return measure(together); }).then(ms => { second = ms; draw(); });
~~~

حوالي **1000** قصاد **600**. الأولى اسمها **waterfall**: كل خطوة مستنية اللي قبلها، زي مية نازلة درجة درجة. وعشان كده وثائق React بتنصح تجيب بيانات الصفحة قبل ما تترسم: في الـ router، أو على السيرفر. والـ framework بيعمل ده من نفسه، ودي من أكبر أسباب السرعة فيه.

### فكّر في framework قبل ما تبني واحد من غير ما تقصد

الفخ اللي الوثائق بتحذّر منه: تبدأ بـ Vite، وبعد شهر تزوّد router، وبعده بيانات، وبعده رسم على السيرفر. وفي الآخر معاك framework بتاعك انت، محدش غيرك فاهمه، ومفيش حد تسأله.

لو عارف من أول يوم إنك محتاج SSR أو SSG أو Server Components، ابدأ بـ framework. ولو متأكد إنك مش هتحتاجهم، Vite أبسط وأخف.

---

## الخلاصة

| السؤال | الاختيار |
|---|---|
| محركات البحث لازم تشوفه، أو أول زيارة لازم سريعة | Next.js أو React Router كـ framework |
| تطبيق Android و iOS | Expo |
| ورا login، أو أداة داخلية، أو بتتعلم | Vite |
| كود وبعده بيانات | waterfall: ابدأهم مع بعض |`,
          lines: [
            R`مشروع Next.js جديد. بيسألك كام سؤال، والاختيارات اللي واقف عليها مناسبة للبداية.`,
            R`مشروع React Router في وضع الـ framework، فوق Vite.`,
            R`مشروع Expo: موبايل وويب.`,
            R`الأمر اللي تعرفه: أداة build وقالب، من غير صفحات ولا سيرفر.`
          ],
          practice: [
            { lvl: "تطبيق", t: R`**اختار وبرّر:** لكل مشروع، Vite ولا Next.js ولا Expo؟ وجملة ليه. (١) لوحة استقبال لعيادة، بـ login ومحدش برّه يشوفها. (٢) موقع للصالون لازم يطلع في Google وكل خدمة ليها صفحة. (٣) تطبيق للمرضى على Android و iPhone. (٤) انت بتتعلم React. (من قسم ١ و ٢)`,
              done: R`٤ اختيارات، وكل سبب مربوط بحاجة في المشروع نفسه مش «ده الأشهر».`,
              sol: R`| المشروع | الاختيار | ليه |
|---|---|---|
| لوحة استقبال ورا login | **Vite** | محركات البحث مش هتشوفها، والموظف بيفتحها مرة ويسيبها. مش محتاج HTML من السيرفر، والنشر ملفات static |
| موقع الصالون | **Next.js** | كل صفحة خدمة محتاجة HTML جاهز فيه الكلام لمحركات البحث ولأول زيارة، وممكن كله يطلع static |
| تطبيق المرضى | **Expo** | Vite بيطلّع صفحات ويب. Expo بيطلّع تطبيقات Android و iOS بـ React |
| بتتعلم | **Vite** | أقل حاجات بينك وبين React: مفيش صفحات ولا سيرفر تفهمهم الأول |

**لو اخترت Vite للصالون** الموقع هيشتغل، بس انت اللي هتركّب router وطريقة تطلّع HTML لكل صفحة. ده «framework من غير ما تقصد».` },
            { lvl: "تطبيق", t: R`**قلّل الوقت:** الصفحة بتجيب ٣ حاجات ورا بعض في ثانية. الحجوزات محتاجة رقم المستخدم الأول، والعروض مش محتاجة حد. رتّبهم في [[loadPage]] عشان يخلصوا في حوالي ٨٠٠ مللي ثانية، من غير ما تغيّر الأوقات. (من «الـ waterfall»)`,
              done: R`الوقت حوالي ٨٠٠، والتلات سطور ظاهرين صح، ومحدش طلب الحجوزات من غير رقم المستخدم.`,
              work: { react: true, h: 190, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');

async function loadPage() {
  const user = await getUser();
  const bookings = await getBookings(user.id);
  const offers = await getOffers();
  return { user, bookings, offers };
}

function Page({ data, ms }) {
  return (
    <main>
      <h3>{data.user.name}</h3>
      <p id="bookings">{data.bookings}</p>
      <p id="offers">{data.offers}</p>
      <p>خلصت في <b id="ms">{ms}</b> ms</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
const start = performance.now();
root.render(<p>بنحمّل…</p>);
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));`,
                checks: [
                  { say: R`خلصت في حوالي ٨٠٠ مللي ثانية: لا أكتر من ٩٥٠، ولا أقل من ٧٨٠`, run: R`await until(() => !!$('#ms'), 2000); return !!$('#ms') && +text('#ms') < 950 && +text('#ms') >= 780` },
                  { say: R`الاسم والحجوزات والعروض ظاهرين صح، وكلهم وصلوا [[Page]] جاهزين`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); await until(() => !!$('#ms'), 2000); if (made('Page').some(x => [x.props.children].flat(9).some(c => c && typeof c.then === 'function'))) throw new Error('فيه حاجة وصلت Page وهي لسه promise: ناقصها await'); return ar(text('h3')) === 'مني' && ar(text('#bookings')) === '3 حجوزات' && ar(text('#offers')) === ar('خصم 10% على الكشف')` },
                  { say: R`الحجوزات اتطلبت بعد ما المستخدم وصل، والتلات طلبات كل واحد مرة`, run: R`await until(() => !!$('#ms'), 1500); const real = window.setTimeout, t0 = performance.now(), at = {}; window.setTimeout = (f, ms, ...a) => { if ([200, 300, 500].includes(ms)) (at[ms] = at[ms] || []).push(performance.now() - t0); return real(f, ms, ...a); }; try { await remount(); await until(() => !!$('#ms'), 1800); } finally { window.setTimeout = real; } return [200, 300, 500].every(ms => at[ms] && at[ms].length === 1) && at[500][0] - at[300][0] >= 290` }
                ],
                bad: [
                  { why: "التلاتة في Promise.all، والحجوزات اتطلبت من غير رقم", code: R`import { createRoot } from 'react-dom/client';
const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');
async function loadPage() {
  const [user, bookings, offers] = await Promise.all([getUser(), getBookings(), getOffers()]);
  return { user, bookings, offers };
}
function Page({ data, ms }) {
  return <main><h3>{data.user.name}</h3><p id="bookings">{data.bookings}</p><p id="offers">{data.offers}</p><b id="ms">{ms}</b></main>;
}
const root = createRoot(document.getElementById('root')), start = performance.now();
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));` },
                  { why: "العروض اتقدّمت بس لسه بتتستنى لوحدها", code: R`import { createRoot } from 'react-dom/client';
const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');
async function loadPage() {
  const offers = await getOffers();
  const user = await getUser();
  const bookings = await getBookings(user.id);
  return { user, bookings, offers };
}
function Page({ data, ms }) {
  return <main><h3>{data.user.name}</h3><p id="bookings">{data.bookings}</p><p id="offers">{data.offers}</p><b id="ms">{ms}</b></main>;
}
const root = createRoot(document.getElementById('root')), start = performance.now();
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));` },
                  { why: "رقم المستخدم مكتوب 7 بإيدك", code: R`import { createRoot } from 'react-dom/client';

const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');
async function loadPage() {
  const [user, bookings, offers] = await Promise.all([getUser(), getBookings(7), getOffers()]);
  return { user, bookings, offers };
}
function Page({ data, ms }) {
  return (
    <main>
      <h3>{data.user.name}</h3>
      <p id="bookings">{data.bookings}</p>
      <p id="offers">{data.offers}</p>
      <p>خلصت في <b id="ms">{ms}</b> ms</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
const start = performance.now();
root.render(<p>بنحمّل…</p>);
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));` },
                  { why: "المستخدم اتطلب مرتين", code: R`import { createRoot } from 'react-dom/client';
const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');
async function loadPage() {
  const offers = getOffers();
  const user = await getUser();
  const bookings = await getBookings((await getUser()).id);
  return { user, bookings, offers: await offers };
}
function Page({ data, ms }) { return <main><h3>{data.user.name}</h3><p id="bookings">{data.bookings}</p><p id="offers">{data.offers}</p><b id="ms">{ms}</b></main>; }
const root = createRoot(document.getElementById('root')), start = performance.now();
root.render(<p>بنحمّل…</p>);
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));` },
                  { why: "العروض من غير await: وصلت Page وهي promise", code: R`import { createRoot } from 'react-dom/client';

const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');
async function loadPage() {
  const user = await getUser();
  const bookings = await getBookings(user.id);
  const offers = getOffers();
  return { user, bookings, offers };
}
function Page({ data, ms }) {
  return (
    <main>
      <h3>{data.user.name}</h3>
      <p id="bookings">{data.bookings}</p>
      <p id="offers">{data.offers}</p>
      <p>خلصت في <b id="ms">{ms}</b> ms</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
const start = performance.now();
root.render(<p>بنحمّل…</p>);
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));` }
                ],
                also: [R`import { createRoot } from 'react-dom/client';
const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');
async function loadPage() {
  const offersLater = getOffers();
  const user = await getUser();
  const bookings = await getBookings(user.id);
  return { user, bookings, offers: await offersLater };
}
function Page({ data, ms }) {
  return <main><h3>{data.user.name}</h3><p id="bookings">{data.bookings}</p><p id="offers">{data.offers}</p><b id="ms">{ms}</b></main>;
}
const root = createRoot(document.getElementById('root')), start = performance.now();
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));`] },
              sol: R`~~~react 190 main.jsx
import { createRoot } from 'react-dom/client';

const after = (ms, value) => new Promise(done => setTimeout(() => done(value), ms));
const getUser = () => after(300, { id: 7, name: 'منى' });
const getBookings = userId => after(500, userId === 7 ? '3 حجوزات' : 'مستخدم مش معروف');
const getOffers = () => after(200, 'خصم 10% على الكشف');

async function loadPage() {
  const [{ user, bookings }, offers] = await Promise.all([userWithBookings(), getOffers()]);
  return { user, bookings, offers };
}

async function userWithBookings() {
  const user = await getUser();
  return { user, bookings: await getBookings(user.id) };
}

function Page({ data, ms }) {
  return (
    <main>
      <h3>{data.user.name}</h3>
      <p id="bookings">{data.bookings}</p>
      <p id="offers">{data.offers}</p>
      <p>خلصت في <b id="ms">{ms}</b> ms</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
const start = performance.now();
root.render(<p>بنحمّل…</p>);
loadPage().then(data => root.render(<Page data={data} ms={Math.round(performance.now() - start)} />));
~~~

- المستخدم وبعده حجوزاته لازم ورا بعض: ٣٠٠ + ٥٠٠. العروض ملهاش دعوة، فبدأت معاهم وخلصت وهما شغالين. أقل من ٨٠٠ مستحيل من غير ما حد يخمّن رقم المستخدم.
- **الغلطة الشائعة:** ترمي التلاتة في [[Promise.all]]. أسرع، بس الحجوزات اتطلبت من غير رقم، فطلعت «مستخدم مش معروف».
- أحسن من ده كله إن السيرفر يرجّع التلاتة في طلب واحد. وده اللي الـ framework بيسهّله.` },
            { lvl: "سريع", t: R`**فين كان لازم يقف؟** زميلك عمل موقع الصالون بـ Vite. الشهر الأول زوّد router. التاني TanStack Query. التالت سكربت بيفتح كل صفحة ويحفظ الـ HTML بتاعها عشان Google. الرابع سيرفر Node بيرسم صفحة العروض. كل واحدة فيهم حل لإيه من الجدول؟ وعند أنهي خطوة كان أرخص ينقل لـ framework؟ (من قسم ٢)`,
              done: R`كل خطوة قصادها اسمها، واخترت خطوة وقلت العلامة اللي بتقولك «انت بتبني framework».`,
              sol: R`| الشهر | اللي زوّده | اسمه |
|---|---|---|
| ١ | router | routing |
| ٢ | TanStack Query | data fetching |
| ٣ | سكربت بيحفظ HTML | SSG بإيده |
| ٤ | سيرفر بيرسم | SSR بإيده |

**الشهر التالت.** الـ router والبيانات عاديين في أي مشروع Vite. لكن أول ما احتاج HTML جاهز، بقى محتاج حاجة الـ framework بتعملها من نفسه، والمشروع لسه صغير والنقل سهل. في الرابع بقى عنده سيرفر ورسم وصفحات مربوطين بكود محدش غيره فاهمه.

والأحسن إنه يسأل في أول يوم: «الموقع ده لازم يطلع في Google؟». الإجابة كانت معروفة.` }
          ],
          sol: R`الأول بقى حوالي 500 (٤٠٠ + ١٠٠)، والتاني حوالي 400: مع بعض بيستنوا **الأبطأ** بس، وهو دلوقتي الكود. ورا بعض بيتجمعوا.`,
          ref: [{ t: "React: Creating a React App", url: "https://react.dev/learn/creating-a-react-app" }, { t: "React: Build a React app from Scratch", url: "https://react.dev/learn/build-a-react-app-from-scratch" }, { t: "React: Suspense", url: "https://react.dev/reference/react/Suspense" }]
        }
      ]
    }
  ]
});
