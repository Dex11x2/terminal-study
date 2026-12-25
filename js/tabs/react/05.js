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
            how: R`الـ component بيتنادى من الأول مع كل رسمة، فأي [[const]] جواه بيتحسب من أحدث props و state. مفيش خطوة «حدّث الإجمالي» تتنسي، لأن مفيش إجمالي محفوظ.`,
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

النسخة اترسمت **مرتين لكل تغيير**، والأولى بالرقم القديم. والرقم القديم ده ممكن يوصل للعين. جرّبنا ٤٠ تغيير ورا بعض وصوّرنا اللي على الشاشة: لما التغيير جه من timer (زي رد السيرفر)، الرقم الغلط ظهر في 20 مرة. ومع الضغطات في 4.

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
{ name: 'أسنان',                          1: { name: 'أسنان', childIds: [3, 4] }
  children: [{ name: 'كشف' }, …] }        3: { name: 'كشف', childIds: [] }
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
  const parent = Object.values(draft).find(n => n.childIds.includes(id))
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

الـ set مكانها الـ events. الحالتين دول نادرين، والتالت غالبًا أبسط: احسب، أو صفّر بـ [[key]].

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
            R`الفاتورة.`,
            R`أصل: العدد اللي المستخدم اختاره من كل خدمة.`,
            R`أصل تاني: اللي كتبه في الكوبون.`,
            R`محسوبة: سعر × عدد لكل خدمة، ومجموعين.`,
            R`محسوبة من اللي فوقها: 10٪ لو الكوبون مظبوط.`,
            R`وصف الشاشة.`,
            R`عنصر واحد بيلم الكل.`,
            R`الضغطة بتغيّر العدد بس، ومحدش بيقول للإجمالي حاجة.`,
            R`خانة controlled للكوبون.`,
            R`آخر حساب مكتوب في مكانه، من غير اسم.`,
            R`قفلة الـ [[<main>]].`,
            R`قفلة القوس.`,
            R`قفلة [[Bill]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**خلّي ولا امسح؟** صفحة حجز بدأت كده. قدام كل سطر اكتب: «أصل»، أو «تتحسب من…»، أو «تتلم مع…». (من قسم ١ لـ ٥)

~~~jsx
const [search, setSearch] = useState('')
const [results, setResults] = useState([])        // الخدمات اللي فيها كلمة البحث
const [pickedIds, setPickedIds] = useState([])
const [pickedCount, setPickedCount] = useState(0)
const [firstName, setFirstName] = useState('')
const [lastName, setLastName] = useState('')
const [fullName, setFullName] = useState('')
const [isSending, setIsSending] = useState(false)
const [isSent, setIsSent] = useState(false)
const [openService, setOpenService] = useState(null) // object الخدمة المفتوحة
~~~`,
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
                  { say: R`«ممكن تقفلوا» بتظهر لما كله يخلص، وبتختفي لو رجّعت واحدة`, run: R`const s = () => text().includes('ممكن تقفلوا'); if (s()) return false; await click($$('input')[1]); if (s()) return false; await click($$('input')[2]); if (!s()) return false; await click($$('button')[0]); if (!s()) return false; await click($$('input')[0]); return !s()` },
                  { say: R`مهمة جديدة خلصانة في [[tasks.js]]: من أول رسمة «خلص 2 من 4»`, run: R`exports('tasks').tasks.push({ id: 9, title: 'سقّي الزرع', isDone: true }); const c = await render('App'); return (c.querySelector('h3')?.textContent.match(/\d+/g) || []).join() === '2,4'` },
                  { say: R`تغيير واحد = رسمة واحدة، والحساب بيتعمل مرة (مفيش نسخة بتلحق القايمة)`, run: R`const a = exports('tasks').tasks, v = a[0].isDone; let n = 0; Object.defineProperty(a[0], 'isDone', { get() { n++; return v }, enumerable: true, configurable: true }); const c = await render('App'), first = n, was = renders('App'); n = 0; await click(c.querySelectorAll('input')[1]); return first > 0 && renders('App') - was === 1 && n < first * 2` }
                ],
                bad: [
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

**الغلطة الشائعة:** تزوّد [[setDone]] في [[handleRemove]]. الشاشة بتتصلح، والرقم 1 لسه مكتوب بالإيد: زوّد مهمة خلصانة في [[tasks.js]] وهتلاقيه غلط من أول رسمة.` },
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
                  { say: R`أول ما تفتح «اختار خدمة»، وبعد الاختيار والزيادة التفاصيل بآخر سعر`, run: R`if (!text('h3').includes('اختار خدمة')) return false; await click($$('section button')[1]); if (!/تنضيف.*450/.test(text('h3'))) return false; await click($$('main > button, main > div > button')[0]); return /تنضيف.*500/.test(text('h3'))` },
                  { say: R`خدمة قبلها وقفت: المختارة زي ما هي. وقفت هي: «اختار خدمة»`, run: R`const stop = () => $$('button').find(x => x.textContent.includes('وقّف')); await click($$('section button')[1]); await click(stop()); if (!/تنضيف.*450/.test(text('h3'))) return false; await click(stop()); return text('h3').includes('اختار خدمة') && $$('section button').length === 1` },
                  { say: R`قايمة تانية خالص بأسامي وأسعار تانية: التفاصيل من آخر قايمة وصلت`, run: R`const c = await render('Services', { services: [{ id: 7, name: 'قص', price: 120 }, { id: 8, name: 'صبغة', price: 600 }] }), h = () => c.querySelector('h3')?.textContent || ''; await click(c.querySelectorAll('button')[1]); if (!/صبغة.*600/.test(h())) return false; await c.set({ services: [{ id: 8, name: 'صبغة كاملة', price: 650 }] }); return /صبغة كاملة.*650/.test(h())` },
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
            { lvl: "تطبيق", t: R`**6 أفراد في ميعاد فيه 3:** في ميعاد 5:00 وصّل العدد لـ 5، وبعدها اختار 6:00: 5 من 3، وزرار + لسه شغال. المطلوب العدد ميعدّيش المتاح. ولو رجع لـ 5:00 يلاقي اختياره. (من «للرجوع»)`,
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
                  { say: R`أي حد تاني: من 8 لـ 2 لـ 8، والعدد من 1 لحد المتاح`, run: R`const c = await render('Seats', { max: 8 }), b = i => c.querySelectorAll('button')[i], n = () => c.querySelector('b')?.textContent; if (!b(0).disabled) return false; for (let i = 0; i < 9; i++) if (!b(1).disabled) await click(b(1)); if (n() !== '8') return false; await c.set({ max: 2 }); if (n() !== '2' || !b(1).disabled) return false; await c.set({ max: 8 }); return n() === '8'` }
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
              done: R`«أسنان» تسيب 3 محفوظين. وشجرة من ٤ مستويات بتتشال من نصها صح، واللي دخل للدالة زي ما هو.`,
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
                  { say: R`شجرة من ٤ مستويات: الشيل من النص بياخد كل اللي تحته، والباقي كامل`, run: R`const t = { 0: { id: 0, childIds: [10, 20] }, 10: { id: 10, childIds: [11] }, 11: { id: 11, childIds: [12, 13] }, 12: { id: 12, childIds: [14] }, 13: { id: 13, childIds: [] }, 14: { id: 14, childIds: [] }, 20: { id: 20, childIds: [21] }, 21: { id: 21, childIds: [] } }; const r = exports('tree').removeNode(t, 11); return !!r && Object.keys(r).join() === '0,10,20,21' && r[10].childIds.length === 0 && r[0].childIds.join() === '10,20' && r[20].childIds.join() === '21'` },
                  { say: R`عنصر من غير أولاد: هو بس اللي بيتشال، والأب مش بيشاور عليه`, run: R`const t = { 0: { id: 0, childIds: [1, 2, 3] }, 1: { id: 1, childIds: [] }, 2: { id: 2, childIds: [] }, 3: { id: 3, childIds: [] } }; const r = exports('tree').removeNode(t, 2); return !!r && Object.keys(r).join() === '0,1,3' && r[0].childIds.join() === '1,3'` },
                  { say: R`الـ object اللي دخل للدالة زي ما هو بعدها، بكل اللي جواه`, run: R`const t = structuredClone(exports('tree').first), was = JSON.stringify(t); const r = exports('tree').removeNode(t, 1); return !!r && r !== t && JSON.stringify(t) === was` }
                ],
                bad: [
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
        }
      ]
    }
]);
