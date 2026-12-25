// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "تصميم الـ state: أقل حاجة، وفي المكان الصح",
      l: 1,
      n: "هتاخد تصميم وتقسّمه، وتطلّع أقل state، وتحط كل واحدة عند صاحبها، وتبني من ده لعبة وصفحة كاملة.",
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
          try: R`اكتب «تنضيف»: القايمة بقت اتنين. انقل سطر [[useState]] من [[App]] لـ [[SearchBox]]، وشيل القيمتين من الـ props. قبل ما تكتب، قول: الخانة هتشتغل؟ والقايمة؟`,
          flag: "script",
          deep: {
            why: R`الإخوات مبيشوفوش بعض: البيانات بتنزل من الأب لابنه بس. فالقيمة اللي محتاجها اتنين لازم تبقى فوقهم. ولو كل واحد مسك نسخة، هيتفقوا لحد أول تغيير.`,
            how: R`الابن بينادي دالة الأب، والأب بيعمل set عنده، فبيترسم هو واللي تحته، وكل ابن بيستلم القيمة الجديدة في نفس الرسمة. مفيش لحظة واحد فيهم فيها قديم والتاني جديد.`,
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

~~~text حرف واحد في خانة الدولار
MoneyField (دولار)   onChange('7')          بيبلّغ لفوق
App                  setEgp(7 * 50)         بيغيّر عنده
MoneyField (جنيه)    value = 350            بتنزل prop
MoneyField (دولار)   value = 350 / 50       بتنزل prop
~~~

### مصدر واحد لكل قيمة

في الصندوق الأول كان فيه رقمين. دلوقتي رقم واحد، والتاني قسمة. مينفعش يختلفوا، لأن مفيش اتنين. الوثائق بتسميها single source of truth: كل قيمة ليها **component واحد مالكها**، وغيره بياخدها منه.

و [[MoneyField]] مبقاش بيقرر حاجة: بيعرض اللي أبوه بعته، وبيبلّغه. component زي ده بيتسمى «controlled»، زي الخانة اللي ماسكاها [[value]].

---

## ٢. الرفع ممكن يغيّر شكل الـ state

في الصندوق اللي فوق، فضّي الدولار واكتب **1.5** حرف حرف. طلعت 15، والجنيه 750. دولار ونص بقوا خمستاشر.

~~~text النقطة راحت فين
كتبت    [egp]          خانة الدولار (egp / 50)
1       1 * 50 = 50    1
1.      1. * 50 = 50   1        الرقم 1. هو 1، فالنقطة اتمسحت
15      15 * 50 = 750  15
~~~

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
            R`وصف الشاشة.`,
            R`عنصر واحد بيلم الابنين.`,
            R`القيمة نازلة، و [[setQuery]] نفسها هي دالة التبليغ، من غير أقواس.`,
            R`ونفس القيمة للقايمة.`,
            R`قفلة الـ [[<main>]].`,
            R`قفلة القوس.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين المالك؟** دي شجرة صفحة حجز، وجنب كل component اللي بيعرضه أو بيغيّره. لكل قيمة من الخمسة اكتب مكانها، أو اكتب «مش state». (من قسم ١ و ٣)

~~~text الشجرة
App
├── Header
│   └── Basket        عدد الخدمات اللي اتضافت
├── Filters           خانة البحث
└── ServiceList       الخدمات اللي فيها كلمة البحث
    └── ServiceCard   زرار «ضيف»، و«التفاصيل» بتفتح وتقفل
~~~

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
                  { say: R`كله مقفول في الأول، وفتح التاني بيقفل الأول`, run: R`if ($$('.answer').length || $$('button').length !== 3) return false; await click($$('button')[0]); if ($$('.answer').length !== 1) return false; await click($$('button')[1]); return $$('.answer').length === 1 && text('.answer').includes('لينك')` },
                  { say: R`دوسة على المفتوح بتقفله، ودوسة تالتة بتفتحه`, run: R`await click($$('button')[2]); if ($$('.answer').length !== 1) return false; await click($$('button')[2]); if ($$('.answer').length) return false; await click($$('button')[2]); return $$('.answer').length === 1 && text('.answer').includes('سن 4')` },
                  { say: R`سؤال جديد في [[faq.js]] بيمشي بنفس القاعدة`, run: R`exports('faq').faq.push({ id: 'pay', title: 'الدفع؟', answer: 'كاش أو كارت.' }); const c = await render('App'), b = i => c.querySelectorAll('button')[i], a = () => [...c.querySelectorAll('.answer')].map(x => x.textContent).join('|'); if (c.querySelectorAll('button').length !== 4) return false; await click(b(0)); await click(b(3)); const last = a(); await click(b(1)); return last === 'كاش أو كارت.' && a() === 'من لينك الرسالة.'` },
                  { say: R`[[Question]] لسه component برّه [[App]]، والـ Console من غير أحمر`, run: R`await click($$('button')[0]); return !!component('Question') && made('App').some(x => x.name === 'Question') && logs('error').length === 0` }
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
                  { say: R`الكتابة بتفلتر، والكلام باين في الخانة`, run: R`if (!$('input') || $$('li').length !== 4) return false; await type('input', 'تنضيف عميق'); return $('input').value === 'تنضيف عميق' && $$('li').length === 1` },
                  { say: R`«امسح» بيفضّي الخانة ويرجّع القايمة، والكتابة بعده شغالة`, run: R`await type('input', 'تنضيف'); await click('#clear'); if ($('input').value !== '' || $$('li').length !== 4) return false; await type('input', 'كشف'); return $('input').value === 'كشف' && $$('li').length === 1` },
                  { say: R`«الأشعة» بتكتب «أشعة» في الخانة كمان`, run: R`await type('input', 'كشف'); await click('#xray'); return $('input').value === 'أشعة' && $$('li').length === 1 && text('li').includes('بانوراما')` },
                  { say: R`[[SearchBox]] لوحده بيعرض [[query]] اللي بتتبعتله، حتى لما تتغير`, run: R`const got = []; const box = await render('SearchBox', { query: 'سلمى', onQueryChange: v => got.push(v) }); const input = box.matches('input') ? box : box.querySelector('input'); if (!input || input.value !== 'سلمى') return false; await box.set({ query: 'كريم' }); return input.isConnected && input.value === 'كريم'` },
                  { say: R`نفس الخانة وانت بتكتب: الـ focus ميضيعش`, run: R`const box = $('input'); box.focus(); await type('input', 'كش'); return !!box && $('input') === box && document.activeElement === box` }
                ],
                bad: [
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
                  { say: R`[[Stepper]] بيعرض اللي أبوه يقوله: مفيش عدد محفوظ جواه`, run: R`const list = made('App').filter(x => x.name === 'Stepper'); if (list.length !== 2 || !component('Stepper')) return false; const s = await render('Stepper', list[0].props); await click(s.querySelectorAll('button')[1]); return s.querySelector('b').textContent.trim() === '0'` }
                ],
                bad: [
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
- [[free]] محسوبة: مفيش state تالتة للمجموع، فمفيش حاجة تنسى تنقّصها.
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
                  { say: R`[[Header]] و [[ServiceCard]] لسه بيترسموا من [[App]]، والـ Console من غير أحمر`, run: R`await click($$('.card button')[0]); const names = made('App').map(x => x.name); return !!component('Header') && !!component('ServiceCard') && names.includes('Header') && names.filter(x => x === 'ServiceCard').length === 3 && logs('error').length === 0` }
                ],
                bad: [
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
- **الغلطة الشائعة:** تزوّد عدّاد في [[App]] وتسيب [[isPicked]] في الكارت. الرقم هيمشي صح، و«امسح الكل» هيصفّره والكروت لسه مكتوب عليها «شيل».` }
          ],
          sol: R`الخانة شغالة، والقايمة واقفة على الأربعة. الـ state بقت جوه [[SearchBox]]، ومفيش سكة منه لأخوه: الـ props بتنزل بس. (لو نسيت تشيل [[query.trim()]] من القايمة هتقع: [[query]] بقت [[undefined]].)`,
          ref: [{ t: "React: Sharing State Between Components", url: "https://react.dev/learn/sharing-state-between-components" }, { t: "React: Quick Start, Sharing data between components", url: "https://react.dev/learn#sharing-data-between-components" }]
        },
        {
          cmd: "derived state",
          title: "متخزنش في الـ state حاجة تقدر تحسبها",
          desc: R`لو قيمة تقدر تحسبها من props أو state موجودة، احسبها وقت الرسم ومتحطهاش في state تانية: [[fullName]] من الاسم الأول والأخير، و [[total]] من عناصر السلة، والـ list المفلترة من الـ list والبحث.

كل state زيادة لازم تفضل متزامنة مع الأصل، ودي من أشهر مصادر الـ bugs: تعدّل الأصل وتنسى النسخة. والحساب وقت الرسم رخيص، ولو تقيل فعلًا فيه [[useMemo]].`,
          example: R`type Item = { price: number; qty: number }
function Cart({ items }: { items: Item[] }) {
  const [coupon, setCoupon] = useState('')
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const discount = coupon === 'SAVE10' ? subtotal * 0.1 : 0
  const total = subtotal - discount
  return (
    <div>
      <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon" />
      <p>Total: {total.toFixed(2)}</p>
    </div>
  )
}`,
          try: R`اكتبها بالطريقة الغلط: [[const [total, setTotal] = useState(0)]] و [[useEffect(() => setTotal(...), [items, coupon])]]. حط [[console.log]] في الـ render وشوف إنه بقى بيترسم مرتين، والمرة الأولى بالقيمة القديمة.`,
          flag: "script",
          deep: {
            why: "state زيادة معناها مكانين للحقيقة. أول ما حد يغيّر items وينسى يحدّث total، الشاشة تكدب. لما total محسوب، مستحيل يبقى غلط، لأنه بيتحسب من جديد في كل render.",
            how: R`الـ component بيتنادى من الأول مع كل render، فأي [[const]] جواه بيتحسب من أحدث props و state. مفيش حاجة تتزامن.

الطريقة الغلط (state و useEffect بيحدّثها) بتعمل كده: render بـ total القديم، والشاشة تترسم بيه، وبعدين الـ effect يشتغل ويعمل setTotal، فـ render تاني بالقيمة الصح. يعني render زيادة، ولحظة المستخدم ممكن يشوف فيها رقم غلط، وكود أكتر.

نفس الفكرة في حاجة بتتكرر كتير: متخزنش العنصر المختار نفسه ([[selectedProduct]]) لو الـ list ممكن تتحدث. خزّن [[selectedId]] واحسب العنصر: [[products.find(p => p.id === selectedId)]]. لو خزّنت الـ object، والـ list اتحدثت من السيرفر، هتفضل ماسك نسخة قديمة.

ولو الحساب تقيل فعلًا (آلاف العناصر مع sort)، [[useMemo]] بيحفظ النتيجة لحد ما المدخلات تتغير. بس ده تحسين أداء، مش سبب تحطها في state.`,
            when: "أي قيمة معتمدة بالكامل على قيم تانية: مجاميع، وفلاتر، وعدادات، و [[isValid]] للفورم، و [[isEmpty]].",
            mistakes: R`[[useEffect]] كل شغلته setState لقيمة محسوبة. وتخزين الـ object المختار بدل الـ id. و state اسمها [[isEmpty]] جنب [[items]]. وتنسخ prop في state ([[useState(props.items)]]) فتفضل على القيمة الأولى للأبد.`
          },
          teach: R`## الفكرة: state واحدة، و ٣ أرقام محسوبة

[[Cart]] بيعرض إجمالي السلة بعد الخصم. فيه قيمة واحدة بس بتتغير من جوه الـ component: الكوبون اللي المستخدم بيكتبه. الباقي (المجموع، والخصم، والإجمالي) كله محسوب. وعشان نقارن، كتبنا كمان النسخة الغلط اللي في «جرّب» وشغّلنا الاتنين بنفس الخطوات في Vite 8.3 + React 19.2 (وضع التطوير) في Chrome headless.

---

## ١. الـ props والـ state

~~~text Cart.tsx
type Item = { price: number; qty: number }
function Cart({ items }: { items: Item[] }) {
  const [coupon, setCoupon] = useState('')
~~~

- [[items]]: جاية من الأب. كل عنصر سعره ([[price]]) وعدده ([[qty]]، اختصار quantity).
- [[coupon]]: الـ state الوحيدة، لأنها الحاجة الوحيدة اللي مش ممكن تتحسب من حاجة تانية.

## ٢. الحسابات

~~~text Cart.tsx
const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
const discount = coupon === 'SAVE10' ? subtotal * 0.1 : 0
const total = subtotal - discount
~~~

### [[reduce]]

[[items.reduce(fn, 0)]] بتلف على العناصر وتجمّعهم في قيمة واحدة. [[0]] قيمة البداية، والدالة بتاخد اللي اتجمع لحد دلوقتي ([[sum]]) والعنصر الحالي ([[i]])، وترجّع المجموع الجديد. لسلة فيها عنصر واحد [[{ price: 10, qty: 2 }]]:

| الخطوة | [[sum]] | [[i.price * i.qty]] | الراجع |
|---|---|---|---|
| البداية | 0 | | |
| العنصر الأول | 0 | 10 × 2 = 20 | 20 |

### الخصم والإجمالي

- [[coupon === 'SAVE10' ? subtotal * 0.1 : 0]]: لو الكوبون صح، الخصم ١٠٪ ([[0.1]])، غير كده صفر.
- [[subtotal - discount]]: الإجمالي.

التلاتة [[const]]: بيتحسبوا من الأول في **كل** render من أحدث [[items]] و [[coupon]]. مفيش حاجة محتاجة «تتحدّث».

## ٣. العرض

~~~text Cart.tsx
<input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon" />
<p>Total: {total.toFixed(2)}</p>
~~~

[[toFixed(2)]]: رقمين بعد العلامة العشرية كنص، فـ [[27]] تبقى [[27.00]].

---

## ٤. اللي حصل: الصح

بدأنا بعنصر واحد (20)، ضفنا عنصر بـ 10، وكتبنا [[SAVE10]]. وحطينا [[console.log('render good', total)]] في الـ component:

~~~text الـ Console (الصح)
render good 20
render good 20
>> add item
render good 30
render good 30
>> coupon SAVE10
render good 27
render good 27
~~~

كل تغيير = render واحد بالرقم الصح على طول. (كل سطر متكرر مرتين لأن [[<StrictMode>]] في التطوير بينادي الـ component مرتين، درس useState.) و 27 = 30 - 3.

## ٥. اللي حصل: الغلط

~~~text CartBad.tsx
const [total, setTotal] = useState(0)
useEffect(() => {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  setTotal(subtotal - (coupon === 'SAVE10' ? subtotal * 0.1 : 0))
}, [items, coupon])
~~~

[[useEffect]] (درسه في القسم الجاي) بيشغّل الدالة **بعد** ما الشاشة تترسم، كل ما [[items]] أو [[coupon]] يتغيروا.

~~~text الـ Console (الغلط)
render bad 0
render bad 0
render bad 20
render bad 20
>> add item
render bad 20
render bad 20
render bad 30
render bad 30
>> coupon SAVE10
render bad 30
render bad 30
render bad 27
render bad 27
~~~

كل تغيير بقى render **اتنين**، والأول بالرقم القديم:

1. [[items]] اتغيرت، فـ render. [[total]] لسه 20، والشاشة اترسمت بـ 20.
2. بعد الرسم الـ effect اشتغل وعمل [[setTotal(30)]].
3. render تاني بـ 30.

يعني فيه لحظة الشاشة بتقول 20 والسلة فيها 30. والأول خالص بيقول [[0]]. والكود أطول.

---

## الخلاصة

| | محسوب ([[const]]) | state + effect |
|---|---|---|
| renders لكل تغيير | 1 | 2 |
| الرقم في أول render | صح | قديم |
| ممكن يبقى مش متزامن | لأ | لو حد نسي dependency |

> السؤال قبل أي [[useState]]: «أقدر أحسبها من props أو state موجودة؟» لو أيوه، [[const]].`,
          lines: [
            R`شكل العنصر في السلة: سعره وكميته.`,
            R`component السلة: العناصر جاية من الأب كـ prop، فهو مش صاحبها ومش محتاج نسخة منها في state.`,
            R`الـ state الوحيدة هنا: الكوبون اللي المستخدم بيكتبه. ده الحاجة الوحيدة اللي مينفعش تتحسب من حاجة تانية.`,
            R`المجموع: [[reduce]] بتلف على العناصر وتجمّع السعر × الكمية، وبتبدأ من [[0]]. محسوب من [[items]] في كل render مش state، فلو الأب غيّر كمية المجموع يتحدّث لوحده.`,
            R`الخصم 10% لو الكوبون [[SAVE10]] بالظبط، غير كده صفر. محسوب برضه، من [[coupon]] و [[subtotal]].`,
            R`الإجمالي النهائي من الاتنين. لو كنت حطيته في state وحدّثته بـ effect، كان هيبقى فيه render بيعرض رقم قديم، وممكن تنسى تحدّثه في حالة من الحالات.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`عنصر بيلم خانة الكوبون والإجمالي.`,
            R`خانة controlled للكوبون: كل حرف يغيّر [[coupon]]، فـ React تعيد الرسم وكل الحسابات اللي فوق تتعمل من جديد بالقيمة الجديدة.`,
            R`بيعرض الإجمالي برقمين عشريين ([[toFixed(2)]] بترجع نص زي [[90.00]]). الرقم بيتحسب من جديد مع كل render، فمستحيل يبقى قديم.`,
            R`قفلة الـ [[div]]: الخانة والإجمالي جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[Cart]].`,
          ],
          sol: R`بالطريقة الغلط هتشوف في الـ console حاجة زي [[render 0]] ثم [[render 20]] أول ما الصفحة تفتح، ولما الـ items تتغير [[render 20]] ثم [[render 30]]. يعني كل تغيير = render بالقيمة القديمة، وبعدين effect يعمل set، وبعدين render تاني بالصح. الـ render الأول ده ممكن يبان للمستخدم كـ flash لرقم غلط، وفي Strict Mode العدد بيتضاعف.

بالحساب وقت الرسم ([[const total = ...]]) كل تغيير = render واحد بالرقم الصح على طول، ومفيش state محتاجة تتزامن. لو الحساب تقيل فعلًا لفّه في [[useMemo]]، بس برضه مش state.`
        }
      ]
    }
]);
