// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الصفحة بتتفاعل: state و events و lists",
      l: 1,
      n: "هتغيّر الشاشة بتغيير الـ state بس: تستقبل events، وترسم list من بيانات، وتعدّل objects و arrays من غير mutation.",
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
            how: R`الضغطة بتنادي [[setWaiting]]. React بتنادي [[App]] تاني، فبترجّع وصف جديد (objects)، و React بتقارنه بالوصف اللي فات وتعدّل في الصفحة اللي اختلف بس.`,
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
            R`قفلة [[<main>]].`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ابني:** الشاشة دي بتعرض العدد بس. زوّد زرار «خلّص واحد» بينقّص، وبيبقى [[disabled]] عند الصفر، وفقرة [[id="note"]] مكتوب فيها «مفيش حد مستني» لو العدد صفر، وغير كده «في الصالة» وجنبها العدد. (من قسم ١)`,
              done: R`الشروط ✓، ومفيش [[document]] في الكود.`,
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
                  { say: R`«خلّص واحد» بينقّص في المكانين`, run: R`const b = $$('button').find(x => x.textContent.includes('خلّص')); if (!b || !$('#note')) return false; await click(b); return text('h2').includes('1') && text('#note').includes('1')` },
                  { say: R`عند الصفر: «مفيش حد مستني»، والزرار مقفول`, run: R`const b = () => $$('button').find(x => x.textContent.includes('خلّص')); if (!b() || !$('#note')) return false; const before = b().disabled; await click(b()); await click(b()); return !before && text('h2').includes('0') && text('#note').includes('مفيش حد مستني') && b().disabled` },
                  { say: R`حجز بعد الصفر بيرجّع كل حاجة`, run: R`const b = () => $$('button').find(x => x.textContent.includes('خلّص')); if (!b() || !$('#note')) return false; await click(b()); await click(b()); await click('#add'); return text('h2').includes('1') && text('#note').includes('1') && !text('#note').includes('مفيش') && !b().disabled` }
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
}` }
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
                  { say: R`ودوسة تانية بترجّع التلاتة`, run: R`await click('button'); if (text('h2') !== 'قافل') return false; await click('button'); const n = $('#note'); return text('h2') === 'مفتوح' && text('button') === 'اقفل الفرع' && (!n || getComputedStyle(n).display === 'none')` }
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
}` }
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
                  { say: R`مفيش [[document]] في الكود`, run: R`return !!$('#top') && !/\bdocument\b/.test(src.replace(/\/\*[^]*?\*\/|\/\/.*/g, ''))` }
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
}` }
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
            how: R`React بتحفظ الـ state برّه الدالة، لكل نسخة على الشاشة لوحدها، وبالترتيب: أول [[useState]] في الدالة ليه الخانة الأولى، والتاني التانية. عشان كده بتتكتب في أول الـ component، مش جوه [[if]] (درس «قواعد الـ hooks»).`,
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

لأ. الـ state مش متعلّقة بالدالة ولا بالسطر، متعلّقة **بالمكان على الشاشة**: نسختين، فذاكرتين. جرّب تنقل السطر لمتغير برّه الدالة ([[let current = 1]] فوق خالص) وهتلاقي الفرعين بياخدوا من نفس الرقم.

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
            R`component عادي.`,
            R`الذاكرة: القيمة في الرسمة دي، ودالة تغييرها. والبداية 1.`,
            R`دالة الضغطة، ومتعرّفة جوه عشان تشوف [[current]].`,
            R`«خلّيها اللي بعدها، وارسم تاني».`,
            R`قفلة الدالة.`,
            R`الشاشة للقيمة دي.`,
            R`عنصر واحد من برّه.`,
            R`الرقم بيتقري من الـ state.`,
            R`الدالة بتتبعت باسمها، من غير [[()]].`,
            R`قفلة القسم.`,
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
                  { say: R`عند 16 الزرار مقفول، وقبلها لأ`, run: R`await click('button'); if ($('button').disabled) return false; await click('button'); return /16\s*من\s*16/.test(text('h3')) && $('button').disabled` },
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
                  { say: R`فرع جديد ([[<Branch name="طنطا" />]]) بيشتغل لوحده من غير ما الأب يبعتله حاجة تانية`, run: R`await click($$('section button')[0]); const b = await render('Branch', { name: 'طنطا' }); if (!/طنطا.*0/.test(text(b))) return false; await click(b.querySelector('button')); return /طنطا.*1/.test(text(b)) && /0/.test(text($$('section h3')[1]))` }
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
}` }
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
                  { say: R`في الأول «ابعت» مقفول، ومفيش «شكرًا»`, run: R`return $('#send').disabled && !text().includes('شكرًا')` },
                  { say: R`اختيار «عادي» بيظهر في [[#picked]]، و«ابعت» بيفتح`, run: R`await click($$('button').find(b => b.textContent.trim() === 'عادي')); return !!$('#picked') && text('#picked').includes('عادي') && !$('#send').disabled` },
                  { say: R`تغيير الرأي: آخر اختيار بس هو اللي ظاهر`, run: R`await click($$('button').find(b => b.textContent.trim() === 'عادي')); await click($$('button').find(b => b.textContent.trim() === 'وحشة')); return text('#picked').includes('وحشة') && !text('#picked').includes('عادي')` },
                  { say: R`بعد الإرسال: «شكرًا» ومعاها الاختيار، ومفيش زراير`, run: R`await click($$('button').find(b => b.textContent.trim() === 'حلوة')); await click('#send'); return !!$('h3') && text('h3').includes('شكرًا') && text('h3').includes('حلوة') && $$('button').length === 0` }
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
            how: R`الـ set بتحط طلب في طابور. بعد ما دالة الضغطة تخلص، React بتنادي الـ component مرة، و [[useState]] بتمشي على الطابور بالترتيب: القيمة بتستبدل، والدالة بتاخد آخر نتيجة وترجّع اللي بعدها.`,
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
  }

  return <button onClick={handleFamily}>حجز عيلة: {waiting}</button>
}
~~~

~~~text الـ Console
بعد التلاتة، waiting = 0
~~~

الشاشة 1، والمتغير لسه 0. [[waiting]] ثابت طول الرسمة دي، فالتلات سطور كلهم [[setWaiting(0 + 1)]]: «خلّيها 1»، «خلّيها 1»، «خلّيها 1».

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

**٢) الشاشة بتتحدّث بعد ما دالتك تخلص.** كذا set في نفس الضغطة = رسمة واحدة، فالمستخدم مش بيشوف نص تغيير.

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

## ٤. My initializer or updater function runs twice

في [[react-lab]] كل ده بيحصل مرتين: الـ component، والـ initializer، والـ updater. السبب [[<StrictMode>]]، وده **مقصود**: دالة سليمة بتدّي نفس الناتج مهما اتنادت، والدالة اللي بتعدّل في حاجة برّاها بتتكشف. دوس ٣ مرات:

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

شيل [[strict]]؟ لأ: في الإنتاج النداء مرة واحدة فعلًا، بس الغلطة فاضلة ومستنية. ودالة الضغطة نفسها بتتنادى مرة واحدة في الحالتين، فالحاجات اللي بتأثر برّه (إرسال، أو رقم جديد) مكانها هناك، مش جوه الـ updater.

---

## ٥. I'm trying to set state to a function, but it gets called

عايز تحفظ **دالة** في الـ state: طريقة عرض السعر. **توقّع** اللي هيحصل:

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
            R`استيراد الـ hook.`,
            R`component عادي.`,
            R`عدد المستنيين، وبيبدأ 0.`,
            R`ضغطة واحدة بتضيف ٣.`,
            R`«خد آخر قيمة وزوّد 1»: من 0 لـ 1.`,
            R`آخر قيمة في الطابور 1، فبتبقى 2.`,
            R`وبقت 3.`,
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
                  { say: R`فردي بعد العيلة: [[5]]`, run: R`await click('#family'); await click('#one'); return text('h3') === '5'` }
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
              done: R`بعد ٣ ضغطات: سطر «بنبني اليوم» واحد بس، والمواعيد 24.`,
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
                  { say: R`و«بنبني اليوم» اتطبعت مرة واحدة`, run: R`for (let i = 0; i < 3; i++) await click('button'); return /21/.test(text('p')) && logs().filter(l => l.includes('بنبني اليوم')).length === 1` }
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
                  { say: R`مفيش [[push]] على اللي جاي للـ updater`, run: R`for (let i = 0; i < 2; i++) await click('button'); const c = src.replace(/\/\*[^]*?\*\/|\/\/.*/g, ''); const m = c.match(/setTickets\(\s*\(?(\w+)\)?\s*=>/); return text('p') === '#1 #2' && (!m || !new RegExp('\\b' + m[1] + '\\.(push|unshift|splice)\\b').test(c))` }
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
          desc: R`الـ events في React بتتكتب camelCase وبتاخد دالة: [[onClick={handleClick}]]. ابعت الدالة نفسها ومتنادهاش: [[onClick={handleClick()}]] بتتنفذ وقت الرسم مش وقت الضغط.

الـ handler بياخد event object، منه [[e.target.value]] في الـ input، و [[e.preventDefault()]] في الفورم عشان الصفحة متعملش reload. ولو محتاج تبعت argument، لفّها في arrow: [[onClick={() => remove(id)}]].`,
          example: R`import { useState, type FormEvent } from 'react'

function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('')
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    onSearch(q.trim())
  }
  return (
    <form onSubmit={handleSubmit}>
      <input value={q} onChange={e => setQ(e.target.value)} />
      <button type="submit">Search</button>
      <button type="button" onClick={() => setQ('')}>Clear</button>
    </form>
  )
}`,
          try: R`امسح [[type="button"]] من زرار Clear واضغطه: هتلاقيه عمل submit للفورم. وبعدين امسح [[e.preventDefault()]] وشوف الصفحة بتعمل reload.`,
          flag: "script",
          deep: {
            why: "الواجهة لازم ترد على المستخدم: ضغطة، أو كتابة، أو إرسال. React بتدّيك طريقة واحدة تكتب بيها الـ events على كل العناصر، بنفس الشكل في كل المتصفحات.",
            how: R`React مش بتحط listener على كل زرار. بتحط listener واحد لكل نوع event على الـ root، ولما event يحصل بتدوّر مين الـ component اللي ليه handler وتناديه (event delegation). والـ [[e]] اللي بيوصلك SyntheticEvent: غلاف حوالين الـ event الأصلي بنفس الـ API ([[preventDefault]] و [[stopPropagation]] و [[target]])، والأصلي موجود في [[e.nativeEvent]].

[[onChange]] في React بيشتغل مع كل حرف، زي event الـ [[input]] في المتصفح، مش زي [[change]] الأصلي اللي بيستنى لما تسيب الخانة.

الزرار جوه form نوعه الافتراضي [[submit]]، فأي زرار مش للإرسال لازم [[type="button"]]. و [[onSubmit]] بيتنادي بالـ Enter كمان، مش بالزرار بس، عشان كده الأحسن تحط منطق الإرسال في onSubmit مش في onClick بتاع الزرار.

والـ handler بيقرا الـ props والـ state من الـ render اللي اتعمل فيه (closure)، فبيشوف القيم اللي كانت ظاهرة وقت ما المستخدم ضغط.`,
            when: "أي تفاعل. والعادة في التسمية: [[handleX]] للدالة جوه الـ component، و [[onX]] للـ prop اللي بيستلمها ([[onSearch]] و [[onClose]]).",
            mistakes: R`[[onClick={setOpen(true)}]] بتتنادى وقت الرسم، فتعمل setState، فـ render، فتتنادى تاني: «Too many re-renders». الصح [[onClick={() => setOpen(true)}]]. وزرار جوه فورم من غير [[type="button"]] بيبعت الفورم. و [[div]] بـ onClick بدل [[button]]: مبيشتغلش بالكيبورد ولا بيوصل لقارئ الشاشة (تفاصيل الـ accessibility في تاب «HTML و CSS»، درس aria).`
          },
          teach: R`## الفكرة: خانة بحث فيها ٣ events

[[SearchBox]] فورم فيه خانة وزرارين. فيه ٣ events: الكتابة ([[onChange]])، والإرسال ([[onSubmit]])، والتفضية ([[onClick]]). عشان نشوفه شغال، الأب بعتله [[onSearch={q => console.log('onSearch:', JSON.stringify(q))}]] ([[JSON.stringify]] عشان المسافات والنص الفاضي يبانوا). اتشغّل في Vite 8.3 + React 19.2 في Chrome headless، والكتابة والضغط اتعملوا بـ Playwright (أداة بتتحكم في المتصفح من كود).

---

## ١. الـ import

~~~text SearchBox.tsx
import { useState, type FormEvent } from 'react'
~~~

[[useState]] دالة، و [[FormEvent]] نوع TypeScript بس (لاحظ [[type]] قدامه)، بيوصف الـ event اللي بيوصل لـ handler الفورم.

## ٢. الـ props والـ state

~~~text SearchBox.tsx
function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('')
~~~

- [[onSearch]]: دالة الأب. نوعها [[(q: string) => void]]: بتاخد نص ومبترجّعش حاجة. اسمها بيبدأ بـ [[on]] لأنها بتتنادى لما حاجة **تحصل**.
- [[q]]: النص اللي في الخانة، وبيبدأ فاضي [['']].

---

## ٣. [[handleSubmit]]

~~~text SearchBox.tsx
function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  onSearch(q.trim())
}
~~~

- [[e]]: الـ event object، React بتبعته لأي handler لوحدها. و [[FormEvent<HTMLFormElement>]] معناها «event جاي من عنصر form». و [[< >]] هنا generic: نوع جوه نوع.
- [[e.preventDefault()]]: «امنع اللي المتصفح بيعمله عادةً». واللي بيعمله مع أي فورم: يبعته لسيرفر ويعمل reload للصفحة.
- [[q.trim()]]: [[trim]] بتشيل المسافات من أول النص وآخره.
- [[onSearch(...)]]: بلّغ الأب.

اسم [[handleSubmit]] بيبدأ بـ [[handle]]: العادة إن الدالة اللي جوه الـ component اسمها [[handleX]]، والـ prop اللي جاية من الأب [[onX]].

---

## ٤. الـ JSX

~~~text SearchBox.tsx
<form onSubmit={handleSubmit}>
  <input value={q} onChange={e => setQ(e.target.value)} />
  <button type="submit">Search</button>
  <button type="button" onClick={() => setQ('')}>Clear</button>
</form>
~~~

| السطر | الـ event | بيحصل إمتى |
|---|---|---|
| [[onSubmit={handleSubmit}]] | إرسال الفورم | ضغطة Search، **أو** Enter جوه الخانة |
| [[onChange={e => setQ(e.target.value)}]] | تغيير الخانة | مع كل حرف. [[e.target]] العنصر نفسه، و [[.value]] النص اللي فيه |
| [[onClick={() => setQ('')}]] | ضغطة | فضّي الخانة |

لاحظ إن الـ events بتتكتب camelCase ([[onSubmit]] مش [[onsubmit]])، وبتاخد **دالة**. [[onSubmit={handleSubmit}]] بتبعت الدالة نفسها من غير أقواس. لو كتبت [[handleSubmit()]] هتتنادى وقت الرسم.

و [[onClick={() => setQ('')}]]: هنا محتاجين نبعت argument ([['']])، فلفّيناها في arrow function. الـ arrow نفسها هي اللي بتتبعت، و [[setQ('')]] جواها بتتنادى وقت الضغط بس.

---

## ٥. اللي حصل

كتبنا [[  react  ]] (بمسافات) ودوسنا Enter، وبعدين ضغطنا Search، وبعدين Clear:

~~~text الـ Console
>> typed
onSearch: "react"
>> click Search
onSearch: "react"
>> click Clear
~~~

- Enter و Search الاتنين نادوا [[onSubmit]]، والمسافات اتشالت.
- Clear فضّى الخانة ومنادهاش، لأنه [[type="button"]].
- الـ URL فضل [[?l=L09]] زي ما هو: مفيش reload.

---

## ٦. التجارب اللي في «جرّب»

### من غير [[type="button"]] على Clear

~~~text الـ Console
>> click Clear
onSearch: ""
~~~

أي [[<button>]] جوه [[<form>]] نوعه الافتراضي [[submit]]. فالضغطة فضّت الخانة **وكمان** بعتت الفورم، و [[onSearch]] اتنادت بنص فاضي. (فاضي مش [[react]]، لأن React خلّصت تفضية الخانة ورسمت قبل ما event الـ submit ييجي.)

### من غير [[e.preventDefault()]]

كتبنا [[react]] ودوسنا Enter:

~~~text الناتج
onSearch: "react"
navigated: http://localhost:5791/?
~~~

[[onSearch]] اتنادت، وبعدها على طول المتصفح بعت الفورم بـ GET لنفس الصفحة: الـ URL بقى ينتهي بـ [[?]] (الخانة ملهاش [[name]] فمفيش حاجة بعد العلامة)، والصفحة عملت reload، فكل الـ state راحت والـ Console اتمسح. (في التجربة دي حتى الـ [[?l=L09c]] بتاعنا ضاع.)

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[onClick={fn}]] | ابعت الدالة، متنادهاش |
| [[onClick={() => fn(x)}]] | لو محتاج argument |
| [[e.target.value]] | النص اللي في الخانة |
| [[e.preventDefault()]] | امنع الـ reload في الفورم |
| [[onSubmit]] | بيشتغل بالزرار وبالـ Enter |
| [[type="button"]] | أي زرار جوه فورم مش للإرسال |`,
          lines: [
            R`[[useState]] عشان نص الخانة، و [[FormEvent]] نوع حدث إرسال الفورم في React. الـ [[type]] قدامه معناها إنه نوع بس وهيتشال من الـ JavaScript النهائي.`,
            R`component بياخد prop اسمها [[onSearch]]: دالة من الأب هيناديها بكلمة البحث. كده [[SearchBox]] مش عارف هيتعمل إيه بالكلمة، والأب هو اللي يقرر (يجيب نتايج، يغيّر الـ URL...).`,
            R`نص الخانة في state بيبدأ فاضي. React بتعيد رسم [[SearchBox]] مع كل حرف لأن الـ state بتتغير.`,
            R`الدالة اللي بتتنادى لما الفورم يتبعت. React بتبعتلها [[e]]: object الحدث، والنوع بيقول إنه جاي من [[form]] فالمحرر يعرف إيه اللي جواه.`,
            R`المتصفح لوحده لما فورم يتبعت بيروح لصفحة جديدة ويعمل reload، فتضيع كل الـ state. السطر ده بيمنع السلوك ده عشان React تكمّل هي.`,
            R`بيبعت الكلمة للأب بعد ما [[trim]] تشيل المسافات من الأول والآخر، فـ «  shoes » تبقى «shoes».`,
            R`قفلة [[handleSubmit]].`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`بنسمع لـ [[onSubmit]] على الفورم مش [[onClick]] على الزرار، لأن الإرسال بيحصل بالضغط على الزرار وبالـ Enter جوه الخانة، والاتنين يوصلوا لنفس الدالة.`,
            R`controlled input: [[value={q}]] بيخلي الخانة تعرض الـ state، و [[onChange]] بيتنادى مع كل حرف و [[e.target.value]] فيه النص الجديد فبيتحط في الـ state. من غير [[onChange]] الخانة هتفضل فاضية ومحدش يقدر يكتب فيها.`,
            R`زرار الإرسال: الضغط عليه بيشغّل [[onSubmit]] بتاع الفورم. وأي [[button]] جوه [[form]] من غير [[type]] بيبقى submit لوحده.`,
            R`[[type="button"]] بيقول «ده زرار عادي مش إرسال»، فالضغط عليه بينادي [[onClick]] بس ومش هيبعت بحث. والـ [[() =>]] لازمة عشان [[setQ('')]] تتنادى وقت الضغط مش وقت الرسم.`,
            R`قفلة الفورم: الخانة والزرارين جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[SearchBox]].`,
          ],
          sol: R`من غير [[type="button"]]، أي زرار جوه form نوعه الافتراضي [[submit]]، فدوسة Clear بتمسح الخانة وكمان بتعمل submit وتنادي onSearch. عشان كده أي زرار جوه فورم مش المقصود بيه الإرسال لازم تكتبله [[type="button"]].

ومن غير [[e.preventDefault()]] المتصفح بيعمل اللي بيعمله مع أي فورم: يبعت GET لنفس الصفحة (هتلاقي [[?]] في آخر الـ URL) ويعمل reload، فكل الـ state بتضيع والـ console بيتمسح. لو لاحظت إن الـ log بتاعك «بيظهر ويختفي»، ده غالبًا السبب.`
        },
        {
          cmd: "conditional rendering",
          title: "اعرض حاجة أو خبّيها حسب الحالة",
          desc: R`مفيش [[if]] جوه JSX، فبتستخدم تلات أشكال: early return قبل الـ JSX لحالات زي loading و error، و ternary [[? :]] لما يبقى فيه اختيارين، و [[&&]] لما يبقى حاجة أو لا شيء.

واحذر من [[&&]] مع الأرقام: [[{count && <Badge />}]] لو count صفر هتطبع 0 على الشاشة. خليها [[{count > 0 && <Badge />}]].`,
          example: R`type Order = { id: string; total: number }
function Orders({ orders, isLoading, error }: { orders: Order[]; isLoading: boolean; error?: string }) {
  if (isLoading) return <p>Loading...</p>
  if (error) return <p role="alert">{error}</p>
  return (
    <section>
      {orders.length === 0 ? <p>No orders yet</p> : <OrderTable rows={orders} />}
      {orders.length > 0 && <p>{orders.length} orders</p>}
    </section>
  )
}`,
          try: R`غيّر السطر الأخير لـ [[{orders.length && <p>...</p>}]] وابعت array فاضية: هتلاقي 0 ظاهر على الشاشة.`,
          flag: "script",
          deep: {
            why: "نفس الـ component بيعرض حاجات مختلفة حسب الحالة: بيحمّل، أو فيه خطأ، أو فاضي، أو فيه بيانات. لو نسيت حالة منهم، المستخدم يشوف صفحة فاضية أو تقع.",
            how: R`جوه [[{ }]] بتحط expression. [[false]] و [[null]] و [[undefined]] و [[true]] مبيترسموش، بس الأرقام بتترسم حتى الصفر، والنص الفاضي مش بيبان.

[[a && b]] في JavaScript بترجع a لو كانت falsy. فـ [[0 && <Badge />]] بترجع 0، و React بترسمه. عشان كده خلي الشرط boolean صريح.

الـ early return ([[if (isLoading) return ...]]) بيخلي الـ JSX الرئيسي نضيف. بس لازم يكون بعد كل الـ hooks: لو فيه [[useState]] بعد الـ return، هيتنادى أحيانًا ومش هيتنادى أحيانًا، و React هتقع بـ «Rendered fewer hooks than expected».

والفرق بين تخبية وشيل: الشرط في JSX بيشيل الـ component من الشجرة، فالـ state اللي جواه بتروح. لو عايزه يفضل فاكر (زي تاب فيه فورم متكتب نصه)، خبّيه بـ CSS ([[hidden]])، أو استخدم [[<Activity mode="hidden">]] اللي نزل في React 19.2 وبيخبّي ويحافظ على الـ state.`,
            when: "Loading و error و empty states في كل صفحة بتجيب بيانات، وأجزاء بتظهر حسب صلاحيات المستخدم.",
            mistakes: R`الـ [[0 &&]]. و hooks بعد early return. و ternary جوه ternary جوه ternary: اطلع بيها لمتغير قبل الـ return أو component صغير. وتنسى الـ empty state، فالمستخدم يشوف جدول فاضي ومش عارف هل لسه بيحمّل ولا مفيش بيانات.`
          },
          teach: R`## الفكرة: ٤ حالات، و ٣ أدوات

[[Orders]] بيعرض طلبات، والطلبات ليها ٤ حالات: بتحمّل، أو فيه خطأ، أو مفيش طلبات، أو فيه. المثال بيستخدم early return لأول اتنين، و ternary و [[&&]] للباقي. [[OrderTable]] مش متعرّف في المثال، فعملنا واحد بسيط بيرسم جدول. وعرضنا [[Orders]] بالـ ٤ حالات جنب بعض في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. الـ props

~~~text Orders.tsx
function Orders({ orders, isLoading, error }: { orders: Order[]; isLoading: boolean; error?: string }) {
~~~

[[orders]] لستة الطلبات، و [[isLoading]] بتحمّل ولا لأ، و [[error?]] رسالة خطأ اختيارية (لو مفيش خطأ بتبقى [[undefined]]).

---

## ٢. الـ early return

~~~text Orders.tsx
if (isLoading) return <p>Loading...</p>
if (error) return <p role="alert">{error}</p>
~~~

[[if]] عادي، **قبل** الـ JSX الأساسي. لو الشرط صح، الـ component يرجّع حاجة صغيرة ويخلص، والباقي مبيتنفذش. ده بيخلي الـ JSX الأساسي نضيف ومش محتاج يفكر في الحالات دي.

- [[if (error)]]: نص فاضي و [[undefined]] الاتنين falsy، فالشرط صح بس لو فيه رسالة فعلًا.
- [[role="alert"]]: بيقول لقارئ الشاشة (برنامج المكفوفين) «اقرا ده على طول».

## ٣. الـ ternary

~~~text Orders.tsx
{orders.length === 0 ? <p>No orders yet</p> : <OrderTable rows={orders} />}
~~~

[[شرط ? أ : ب]]: لو الشرط صح [[أ]]، غير كده [[ب]]. مناسب لما يبقى فيه اختيارين، وده expression فينفع جوه [[{ }]].

## ٤. الـ [[&&]]

~~~text Orders.tsx
{orders.length > 0 && <p>{orders.length} orders</p>}
~~~

[[a && b]] في JavaScript: لو [[a]] falsy، النتيجة [[a]] نفسها. لو truthy، النتيجة [[b]]. يعني:

- [[orders.length > 0]] = [[false]]: النتيجة [[false]]، و React مبترسمش [[false]].
- = [[true]]: النتيجة الـ [[<p>]].

مناسب لـ «حاجة أو ولا حاجة».

---

## ٥. الناتج للـ ٤ حالات

~~~text الناتج (Chrome)
loading    <p>Loading...</p>
error      <p role="alert">Network error</p>
empty      <section><p>No orders yet</p></section>
data       <section><table><tbody><tr><td>A1</td><td>250</td></tr><tr><td>A2</td><td>90</td></tr></tbody></table><p>2 orders</p></section>
~~~

- [[loading]] و [[error]]: مفيش [[<section>]] أصلًا، الـ early return رجّع قبلها.
- [[empty]]: الـ ternary اختار [[No orders yet]]، والـ [[&&]] رجّع [[false]] فمفيش حاجة.
- [[data]]: الجدول، و [[2 orders]].

---

## ٦. تجربة «جرّب»: [[orders.length &&]]

شلنا [[> 0]] وبعتنا array فاضية:

~~~text الناتج
bad-empty  <section><p>No orders yet</p>0</section>
~~~

[[0]] ظهر على الشاشة! لأن [[orders.length]] = [[0]]، و [[0]] falsy، فـ [[0 && ...]] رجّعت [[0]] نفسه، و React بترسم الأرقام. اللي مبيترسمش: [[false]] و [[null]] و [[undefined]] و [[true]] بس. الحل شرط boolean صريح ([[> 0]]) زي المثال الأصلي.

---

## ٧. hooks بعد الـ early return

جرّبنا component فيه [[useState]] قبل الـ [[if]] و [[useState]] تاني بعده. أول render ([[isLoading]] = false) نادى الاتنين، ولما بقت true:

~~~text الـ Console
Rendered fewer hooks than expected. This may be caused by an accidental early return statement.
~~~

والصفحة كلها اختفت. React بتعدّ الـ hooks بالترتيب (درس useState)، والـ render ده نادى واحد بدل اتنين. القاعدة: كل الـ hooks فوق، والـ early returns بعدهم.

---

## الخلاصة

| الأداة | إمتى | مثال |
|---|---|---|
| early return | حالة بتغيّر الشاشة كلها | [[if (isLoading) return <Spinner />]] |
| ternary [[? :]] | اختيارين | فاضي ولا جدول |
| [[&&]] | حاجة أو ولا حاجة | [[count > 0 && <Badge />]] |

> [[&&]] مع رقم = خطر. خلي الشرط boolean.`,
          lines: [
            R`شكل الطلب: id نصي وإجمالي رقم.`,
            R`component بياخد 3 props: الطلبات، و [[isLoading]] لسه بيحمّل ولا لأ، و [[error]] اختياري ([[?]]) فيه رسالة الخطأ لو حصل. الأب هو اللي بيجيب البيانات ويبعتهم.`,
            R`early return: لو لسه بيحمّل، الـ component يرجّع الفقرة دي ويقف، فباقي الكود ميشتغلش على بيانات لسه موصلتش. والـ [[if]] مسموح هنا لأنه قبل الـ JSX، في JavaScript عادي.`,
            R`لو فيه خطأ اعرضه بدل البيانات. [[role="alert"]] بيخلي قارئ الشاشة يقرا الرسالة أول ما تظهر، من غير ما المستخدم يدوّر عليها.`,
            R`الحالة العادية: لا تحميل ولا خطأ، فنعرض البيانات.`,
            R`العنصر اللي بيلم محتوى الطلبات.`,
            R`[[? :]] لما عندك شكلين: لو مفيش طلبات اعرض رسالة، غير كده اعرض الجدول وابعتله الطلبات في [[rows]]. من غيرها المستخدم هيشوف جدول فاضي ومش هيفهم.`,
            R`[[&&]] لما عندك حاجة تظهر أو متظهرش. الشرط [[orders.length > 0]] true أو false صريح، لأن لو كتبت [[orders.length &&]] والقايمة فاضية، React هترسم الرقم [[0]] على الشاشة (الصفر رقم، و React بترسم الأرقام).`,
            R`قفلة الـ [[section]]: كده الرسالة والجدول جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[Orders]].`,
          ],
          sol: R`بـ array فاضية الـ section بيبقى فيه «No orders yet» وجنبها [[0]]. [[0 && <p/>]] نتيجتها [[0]] مش false، و React بترسم الأرقام (بتتجاهل false و null و undefined بس). في React Native ده مش مجرد صفر على الشاشة، ده crash لأن النص لازم يبقى جوه [[<Text>]].

الحل: خلي الشرط boolean صريح، [[orders.length > 0 && ...]] زي المثال الأصلي، أو ternary. ولو شفت [[NaN]] على الشاشة فهو نفس المشكلة مع رقم تاني.`
        },
        {
          cmd: "قواعد الـ hooks",
          title: "ليه الـ hooks مينفعش تتنادى جوه if أو loop؟",
          desc: R`لأن React مبتعرفش الـ hook بالاسم، بتعرفه بترتيبه. أول [[useState]] في الـ component ليه الخانة الأولى في list محفوظة للـ component ده، والتاني التانية، وهكذا. لو hook اتنادى جوه [[if]] ومرة اتنادى ومرة لأ، الترتيب يتزحلق: التاني ياخد خانة الأول، والـ state تتلخبط أو تتمسح، و React ساعات بترمي «Rendered fewer hooks than expected» وساعات لأ (لو مفيش ولا hook قبل الشرط، الـ state بتتمسح من غير أي error). القاعدتين: hooks في أعلى مستوى من الـ component أو custom hook بس (مش جوه if أو loop أو بعد early return أو في دالة عادية)، ومن components أو custom hooks بس. الاستثناء الوحيد [[use()]] في React 19، ينفع جوه if. والـ linter [[react-hooks/rules-of-hooks]] بيمسك ده.`,
          example: R`function Profile({ userId }: { userId?: string }) {
  if (!userId) return <p>Sign in</p>
  const [tab, setTab] = useState('info')
  return <Tabs value={tab} onChange={setTab} />
}
function ProfileFixed({ userId }: { userId?: string }) {
  const [tab, setTab] = useState('info')
  if (!userId) return <p>Sign in</p>
  return <Tabs value={tab} onChange={setTab} />
}`,
          try: R`ارسم [[Profile]] بـ userId ودوس الـ tab، وبعدين غيّر userId لـ undefined، وبعدين رجّعه (بزرار في الأب): الـ tab فضل زي ما هو؟ بعدين زوّد [[useState]] تاني فوق الـ [[if]] وكرر، واقرا الـ error. بعدين اكتب نفس المثال بـ [[useQuery]] جوه [[ids.map]] واعرف ليه [[useQueries]] موجودة.`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم إزاي الـ hooks شغالة من جوه، مش حافظ القاعدة وخلاص.",
            how: R`React بتحفظ لكل component (fiber) linked list من الـ hooks. في كل render بتمشي عليها بالترتيب مع كل نداء. عشان كده الاسم مش مهم والترتيب هو كل حاجة. الـ custom hooks مجرد دوال بتنادي hooks، فالنداءات جواها بتتحسب في ترتيب الـ component اللي ناداها. و [[use(promise)]] و [[use(Context)]] مختلفين لأنهم مش بيحفظوا state في الخانات دي. و React Compiler بيعتمد على القواعد دي عشان يعرف يحلل الكود.`,
            when: R`«ليه hooks ليها قواعد؟»، و «إزاي React بتعرف أنهي state لأنهي useState؟»، و «ينفع hook جوه loop لو عدد اللفات ثابت؟» (تقنيًا بيشتغل، بس القاعدة ممنوع والـ linter هيرفض، واستخدم useQueries أو component لكل عنصر)، و «اكتب useDebounce» (درس custom hook).`,
            mistakes: R`«عشان React قالت كده». و hook بعد early return. و [[use]] في أول اسم دالة مفيهاش hooks، أو العكس دالة فيها hooks من غير use فالـ linter ميفحصهاش.`
          },
          teach: R`## الفكرة: React بتعرف الـ hooks بترتيبهم

المثال component-ين بيعملوا نفس الحاجة: لو مفيش [[userId]] اكتب «Sign in»، وإلا اعرض tabs. الأول فيه [[useState]] **بعد** [[return]] بدري، والتاني قبله. جربناهم في Vite + React 19.3 في Chrome headless، بزرار في الأب بيقلب [[userId]] بين [[u1]] و [[undefined]]، والـ lint بـ oxlint 1.87.

---

## ١. React بتحفظ الـ state فين؟

كل component على الشاشة ليه list من الخانات (في الـ fiber بتاعه). أول hook يتنادى ياخد الخانة ١، التاني الخانة ٢، وهكذا. React **مبتعرفش الاسم** ([[tab]] ولا [[theme]])، بتعرف الترتيب بس. فلازم نفس الـ hooks تتنادى بنفس الترتيب في كل render.

---

## ٢. الأول: الغلط

~~~text المثال
function Profile({ userId }: { userId?: string }) {
  if (!userId) return <p>Sign in</p>
  const [tab, setTab] = useState('info')
  return <Tabs value={tab} onChange={setTab} />
}
~~~

- [[userId?: string]]: الـ [[?]] معناها اختياري، ممكن تبقى [[undefined]].
- [[if (!userId) return ...]]: early return. لو مفيش user الدالة بتخلص هنا، و [[useState]] **مبيتناداش**. يعني مرة hook واحد ومرة صفر.

الـ linter مسكها قبل التشغيل:

~~~text الناتج (oxlint)
error react-hooks(rules-of-hooks): React Hook "useState" is called conditionally. React Hooks must be called in the exact same order in every component render. help: Move the Hook call before the condition, or call it unconditionally and branch inside the Hook/effect instead.
~~~

وفي المتصفح: دوسنا الـ tab فبقى [[orders]]، وبعدين قلبنا [[userId]] لـ [[undefined]] ورجعناه:

~~~text الناتج (Chrome)
info  ->  orders  ->  Sign in  ->  info
~~~

مفيش error، بس الـ tab رجع [[info]]: الـ state اتمسحت من غير ما حد يقولك. ليه مفيش error هنا؟ لأن الـ render اللي فيه «Sign in» منادش ولا hook، فـ React اعتبرت إن الـ component ملوش state، ولما رجع عمل الـ [[useState]] كأنه أول مرة.

### ولو فيه hook قبل الـ return؟

زوّدنا [[const [theme] = useState('light')]] في أول الـ component (قبل الـ [[if]]):

~~~text الناتج (Chrome)
من u1 لـ undefined:   Rendered fewer hooks than expected. This may be caused by an accidental early return statement.
من undefined لـ u1:   Rendered more hooks than during the previous render.
~~~

هنا React لاحظت إن عدد الـ hooks اتغير ورمت error (الصفحة وقعت لولا الـ ErrorBoundary). يعني الكسر ساعات بيعمل crash وساعات بيمسح state بهدوء، والاتنين bug.

## ٣. التاني: الصح

~~~text المثال
function ProfileFixed({ userId }: { userId?: string }) {
  const [tab, setTab] = useState('info')
  if (!userId) return <p>Sign in</p>
  return <Tabs value={tab} onChange={setTab} />
}
~~~

الـ [[useState]] فوق قبل أي شرط، فبيتنادى كل render. الشرط بيأثر على اللي بيترسم بس.

~~~text الناتج (Chrome)
info  ->  orders  ->  Sign in  ->  orders
~~~

الـ tab فضل [[orders]] بعد ما الـ user راح ورجع، لأن الخانة ١ فضلت موجودة طول الوقت.

---

## ٤. القاعدتين

| القاعدة | يعني |
|---|---|
| الـ hooks في أعلى مستوى بس | مش جوه [[if]] أو loop أو بعد [[return]] أو جوه دالة عادية جوه الـ component |
| من components أو custom hooks بس | مش من دالة JavaScript عادية. والـ custom hook اسمه بيبدأ بـ [[use]] عشان الـ linter يفحصه |

والاستثناء الوحيد [[use()]] في React 19 (لـ promise أو Context)، ينفع جوه [[if]] لأنه مش بيحجز خانة state. وعدد متغير من الـ queries؟ [[ids.map(id => useQuery(...))]] بيكسر نفس القاعدة لما عدد الـ ids يتغير، و [[useQueries]] hook واحد بياخد array، فعدد الـ hooks ثابت.

---

## الخلاصة

- React بتربط كل hook بخانة حسب ترتيب النداء، مش الاسم.
- hook بعد early return = الترتيب بيتغير: يا إما error «Rendered fewer/more hooks»، يا إما الـ state بتتمسح من غير صوت.
- كل الـ hooks فوق، والشروط بعدها.
- [[react-hooks/rules-of-hooks]] بيمسكها قبل ما تشغّل.`,
          lines: [
            R`component فيه early return (بيرجع بدري قبل آخره)، وده مثال على الغلطة اللي بتكسر قواعد الـ hooks.`,
            R`لو مفيش [[userId]] الـ component بيرجّع رسالة ويخلص هنا، فأي سطر تحته مش بيتنفّذ في الـ render ده.`,
            R`الـ [[useState]] ده بيتنادى في الـ renders اللي فيها [[userId]] بس. React بيفتكر الـ hooks بترتيب ندائها (أول hook، تاني hook...) مش بأسمائها، فلو العدد اتغير بين render والتاني بيلخبط الـ state أو يرمي «Rendered more hooks than during the previous render». والـ linter ([[react-hooks/rules-of-hooks]]) بيمسكها.`,
            R`بيرسم التابات بالـ state. السطر نفسه سليم؛ المشكلة إنه بيعتمد على [[useState]] اللي مش بيتنادى كل مرة.`,
            R`قفلة [[Profile]].`,
            R`النسخة الصح: نفس الـ component بنفس السلوك للمستخدم، بس الـ hooks بتتنادى كل مرة.`,
            R`الـ [[useState]] في أول الـ component قبل أي [[return]] أو [[if]]، فبيتنادى في كل render بنفس الترتيب. حتى في الـ render اللي هيرجع فيه بدري، الـ hook اتنادى ومحدش اتضرر.`,
            R`الشرط بييجي بعد كل الـ hooks: الـ early return هنا آمن لأن مفيش hooks بعده.`,
            R`بيرسم التابات بالـ state زي الأول؛ [[value]] التاب الحالي و [[onChange={setTab}]] بنبعت الدالة نفسها (من غير ما ننادي عليها) فالتابات تغيّر الـ state لما المستخدم يدوس.`,
            R`قفلة [[ProfileFixed]].`,
          ],
          sol: R`في المثال زي ما هو: غيّر الـ tab لـ orders، وخلّي userId undefined (يظهر «Sign in»)، ورجّعه: مفيش error، بس الـ tab رجع info. الـ render اللي فيه «Sign in» منادش ولا hook، فـ React اعتبرت الـ component ملوش state وعملت الـ useState من الأول. ولو فيه hook تاني قبل الـ if (زي [[const [theme] = useState('light')]])، React بترمي «Rendered fewer hooks than expected. This may be caused by an accidental early return statement.» وهو بيختفي، و «Rendered more hooks than during the previous render.» وهو بيرجع (متجرّب في Chrome بـ React 19.3). و ProfileFixed بيحتفظ بـ orders. و [[ids.map(id => useQuery(...))]] بيكسر نفس القاعدة لما عدد الـ ids يتغير، و [[useQueries]] hook واحد بياخد array، فالعدد بتاع الـ hooks ثابت مهما كان عدد الـ queries.`
        },
        {
          cmd: "key",
          title: "ليه كل عنصر في list محتاج مفتاح ثابت",
          desc: R`لما ترسم list بـ [[map]]، كل عنصر لازم ياخد [[key]] فريد وثابت، غالبًا الـ id اللي جاي من البيانات. React بتستخدمه عشان تعرف مين هو مين بين render والتاني.

الـ index كـ key بيبوّظ الدنيا لما الـ list يتغير ترتيبها أو يتمسح منها عنصر: الـ state والكلام المكتوب في input جوه عنصر بيروح لعنصر تاني. جرّب المثال: اكتب في أول خانة وامسح أول عنصر.`,
          example: R`function Row({ name }: { name: string }) {
  const [note, setNote] = useState('')
  return <li>{name} <input value={note} onChange={e => setNote(e.target.value)} /></li>
}
export default function People() {
  const [people, setPeople] = useState([{ id: 1, name: 'Ali' }, { id: 2, name: 'Mona' }])
  return (
    <>
      <button onClick={() => setPeople(p => p.slice(1))}>Remove first</button>
      <ul>{people.map((p, i) => <Row key={i} name={p.name} />)}</ul>
    </>
  )
}`,
          try: R`اكتب «hello» جنب Ali واضغط Remove first: هتلاقي «hello» بقت جنب Mona. غيّر [[key={i}]] لـ [[key={p.id}]] وجرّب تاني.`,
          flag: "script",
          deep: {
            why: "بين render والتاني React لازم تقرر: العنصر ده هو نفسه اللي كان قبل كده (فتحافظ على الـ state والـ DOM بتاعه) ولا جديد؟ من غير key مفيش غير الترتيب، والترتيب بيتغير.",
            how: R`React بتطابق الأولاد القدام بالجداد عن طريق الـ key. في المثال بـ [[key={i}]]: قبل المسح كان key 0 هو Ali و key 1 هو Mona. بعد المسح Mona بقت في index 0، يعني key 0. React تقول «key 0 لسه موجود، يبقى هو نفس الـ Row»، فتحتفظ بالـ state بتاعه (note = hello) وتغيّر الـ prop بس لـ Mona. و key 1 اختفى، فتشيل الـ Row التاني اللي كان فاضي. النتيجة: hello جنب Mona.

بـ [[key={p.id}]]: key 1 (Ali) اختفى فيتشال بالـ state بتاعه، و key 2 (Mona) لسه موجود بـ state بتاعه. مظبوط.

الـ key لازم يكون فريد بين الإخوات بس، مش في التطبيق كله. ومبيوصلش كـ prop للـ component. ولو بترجع أكتر من عنصر لكل item، استخدم [[<Fragment key={id}>]] بدل [[<>]].

والـ key بيتعمل وقت ما البيانات تتعمل (id من الداتابيز، أو [[crypto.randomUUID()]] لما المستخدم يضيف عنصر)، مش وقت الرسم.

والـ index مقبول في حالة واحدة: list ثابتة عمرها ما هتتغير ترتيبها ولا هيتمسح منها، ومفيش state جوه عناصرها.`,
            when: "أي [[map]] بيطلّع JSX. و React بتطلّع warning في الـ console لو نسيته.",
            mistakes: R`[[key={Math.random()}]] أو [[crypto.randomUUID()]] جوه الـ map: key جديد كل render، فكل عنصر بيتشال ويتعمل من الأول، والـ input بيفقد الـ focus مع كل حرف. وفي مشروع حقيقي كان فيه عشرات [[key={index}]]، منها list صور فيها زرار مسح لكل صورة: طول ما مفيش state جوه العنصر الغلط مش باين، وأول ما تضيف loading للصورة أو animation هيظهر على الصورة الغلط.`
          },
          teach: R`## الفكرة: المثال فيه bug مقصود

[[People]] بيعرض شخصين، وكل صف فيه خانة ملاحظة ليها state خاصة بيها. والـ [[key]] متحط غلط ([[key={i}]]) عشان تشوف المشكلة بعينك. اتشغّل في Vite 8.3 + React 19.2 في Chrome headless، والكتابة والضغط بـ Playwright.

---

## ١. [[Row]]: صف ليه ذاكرة

~~~text People.tsx
function Row({ name }: { name: string }) {
  const [note, setNote] = useState('')
  return <li>{name} <input value={note} onChange={e => setNote(e.target.value)} /></li>
}
~~~

[[name]] جاي من الأب. [[note]] state خاصة بكل نسخة من [[Row]]: لو فيه صفين، فيه [[note]] اتنين منفصلين. والخانة controlled: قيمتها من [[note]] وكل حرف بيرجع لها (درس controlled input).

## ٢. [[People]]: الـ list

~~~text People.tsx
const [people, setPeople] = useState([{ id: 1, name: 'Ali' }, { id: 2, name: 'Mona' }])
~~~

array فيها شخصين، كل واحد ليه [[id]] ثابت.

~~~text People.tsx
<button onClick={() => setPeople(p => p.slice(1))}>Remove first</button>
~~~

[[p.slice(1)]] بترجّع array **جديدة** من العنصر رقم 1 لآخرها، يعني من غير الأول. (الترقيم بيبدأ من 0.)

~~~text People.tsx
<ul>{people.map((p, i) => <Row key={i} name={p.name} />)}</ul>
~~~

- [[people.map((p, i) => ...)]]: [[map]] بتدّي الدالة العنصر ([[p]]) ورقمه في الـ array ([[i]]، اختصار index)، وبترجّع array من JSX، و React بترسمها ورا بعض.
- [[key={i}]]: الغلط. المفتاح هو **المكان** مش **الشخص**.
- [[key]] مش prop عادية: React بتاخدها لنفسها ومبتوصلش لـ [[Row]].

---

## ٣. اللي حصل بـ [[key={i}]]

كتبنا [[hello]] جنب Ali وضغطنا Remove first:

~~~text الناتج (Chrome)
typed hello     ["Ali = \"hello\"","Mona = \"\""]
remove first    ["Mona = \"hello\""]
~~~

Ali اتمسح، بس [[hello]] بقت جنب Mona! React بتطابق القديم بالجديد بالـ key:

| key | قبل المسح | بعد المسح | React فهمت إيه |
|---|---|---|---|
| [[0]] | Ali، note = hello | Mona | «key 0 لسه موجود، يبقى نفس الصف». خلّت الـ state (hello) وغيّرت [[name]] بس |
| [[1]] | Mona، note فاضية | (مش موجود) | «key 1 اختفى». شالت الصف التاني بالـ state بتاعته |

يعني React مسحت الصف **الغلط**، لأن الـ key قالها إن اللي اختفى هو التاني.

## ٤. بـ [[key={p.id}]]

~~~text الناتج (Chrome)
typed hello     ["Ali = \"hello\"","Mona = \"\""]
remove first    ["Mona = \"\""]
~~~

| key | قبل | بعد | React فهمت إيه |
|---|---|---|---|
| [[1]] | Ali، hello | (مش موجود) | Ali اتشال، فشالت صفه بالـ hello |
| [[2]] | Mona، فاضية | Mona | نفس الصف، بنفس الـ state |

مظبوط، لأن الـ key ماشي مع **البيانات** مش مع المكان.

## ٥. من غير [[key]] خالص

~~~text الـ Console
Each child in a list should have a unique "key" prop.

Check the render method of $__btPeople$__bt.
~~~

ومن غير key React بتستخدم الترتيب، يعني نفس مشكلة [[key={i}]] بالظبط، بس على الأقل بتحذّرك. [[key={i}]] بيسكّت التحذير ويسيب الـ bug.

---

## الخلاصة

| الـ key | النتيجة |
|---|---|
| [[p.id]] (من البيانات) | صح دايمًا |
| [[i]] (الترتيب) | الـ state بتتنقل لعنصر تاني لو حصل مسح أو ترتيب أو إضافة في النص |
| [[Math.random()]] جوه الـ map | key جديد كل render: كل صف بيتشال ويتعمل من الأول ويفقد الـ state والـ focus |
| مفيش | تحذير، ونفس سلوك الترتيب |`,
          lines: [
            R`صف في القايمة: بيعرض اسم وخانة ملاحظة. React هتعمل نسخة من [[Row]] لكل شخص.`,
            R`كل نسخة من [[Row]] ليها state خاصة بيها: الملاحظة اللي اتكتبت فيها. React بتربط الـ state دي بالـ [[key]] بتاع الصف ومكانه، مش بالاسم اللي جواه.`,
            R`الصف بيعرض الاسم، وجنبه خانة controlled قيمتها من [[note]]. هنا هيبان الـ bug: الاسم جاي من الـ props، بس الملاحظة جاية من الـ state.`,
            R`قفلة [[Row]].`,
            R`القايمة الأب اللي ماسكة الناس.`,
            R`شخصين، كل واحد ليه [[id]] ثابت جاي مع البيانات، وده اللي المفروض يبقى الـ key.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`Fragment عشان نرجّع الزرار والـ [[ul]] جنب بعض من غير عنصر زيادة.`,
            R`الزرار بيشيل أول شخص: [[slice(1)]] بترجع array جديدة من التاني لآخرها من غير ما تغيّر القديمة، فـ React تعيد الرسم.`,
            R`الغلطة: الـ key هو رقم الترتيب. بعد مسح Ali، بقت Mona في المكان 0، فـ React شايفة [[key=0]] لسه موجود وبتدّيه state الصف القديم: اسم Mona بيظهر جنب الملاحظة اللي اتكتبت لـ Ali. الحل [[key={p.id}]].`,
            R`قفلة الـ Fragment: كل اللي جواه اترسم من غير عنصر زيادة.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[People]].`,
          ],
          sol: R`بـ [[key={i}]]: بعد Remove first هتلاقي «Mona» ومعاها «hello». React شافت إن اللي اتشال هو key [[1]] (آخر واحد)، و key [[0]] لسه موجود، فخلّت الـ state بتاع أول Row (اللي فيه hello) وغيّرت الـ name بس لـ Mona.

بـ [[key={p.id}]]: «Mona» والخانة فاضية، لأن React عرفت إن Row بتاع id 1 هو اللي اتمسح بالـ state بتاعته. القاعدة: الـ key لازم يتبع البيانات مش المكان. الـ index مقبول بس لو الـ list عمرها ما هتترتب أو يتشال منها أو يتضاف في نصها.`
        },
        {
          cmd: "immutable updates",
          title: "عدّل object أو array في الـ state من غير ما تبوّظها",
          desc: R`React بتعرف إن الـ state اتغيرت لما المرجع (reference) يتغير. لو عدّلت نفس الـ array بـ [[push]] أو نفس الـ object بـ [[user.name = 'x']]، المرجع هو هو، فالشاشة ممكن متتحدثش.

القاعدة: اعمل نسخة جديدة. spread [[...]] للـ objects، و [[map]] للتعديل، و [[filter]] للمسح، و array جديدة فيها القديم والجديد للإضافة. ولو الـ state متداخلة أوي، بسّط شكلها أو استخدم immer.`,
          example: R`// جوه component
type Todo = { id: number; text: string; done: boolean }
const [todos, setTodos] = useState<Todo[]>([])
const add = (text: string) =>
  setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
const toggle = (id: number) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
const remove = (id: number) =>
  setTodos(prev => prev.filter(t => t.id !== id))
const [user, setUser] = useState({ name: 'Sara', address: { city: 'Cairo' } })
const moveTo = (city: string) =>
  setUser(prev => ({ ...prev, address: { ...prev.address, city } }))`,
          try: R`اكتب [[toggle]] غلط: [[prev.find(t => t.id === id)!.done = true; return prev]]، وشوف الـ checkbox مش بيتحدث. رجّعها بـ map وقارن.`,
          flag: "script",
          deep: {
            why: "React مش بتفتش جوه الـ objects تشوف إيه اتغير، ده هيبقى بطيء جدًا. بتقارن المرجع بس: قديم ولا جديد. فلو غيّرت جوه نفس الـ object، بالنسبة لها مفيش حاجة حصلت.",
            how: R`[[setTodos(x)]] بتقارن x بالقيمة الحالية بـ [[Object.is]]. نفس المرجع يبقى ممكن تتخطى الـ render. ونفس المقارنة بتستخدمها dependencies الـ effects و [[useMemo]] و [[memo]]، فالتعديل في المكان بيبوّظهم كلهم.

الـ spread بينسخ مستوى واحد بس (shallow copy). في [[user]]، [[{ ...prev }]] بيعمل object جديد بس [[address]] جواه لسه نفس الـ object القديم. عشان كده لما تغيّر city لازم تنسخ address كمان. القاعدة: انسخ كل مستوى في الطريق للحاجة اللي بتغيّرها، وسيب الباقي مشترك.

خد بالك من الدوال اللي بتعدّل في المكان: [[push]] و [[splice]] و [[sort]] و [[reverse]]. بدائلها اللي بترجع نسخة: spread، و [[filter]]، و [[toSorted]] و [[toReversed]] (ES2023)، أو [[slice().sort()]].

ولما الـ state تبقى متداخلة جامد، immer بيخليك تكتب كأنك بتعدّل ([[draft.address.city = city]]) وهو بيطلّع نسخة جديدة صح، و Zustand بيدعمه كـ middleware.`,
            when: "أي state فيها object أو array. والـ updater [[prev => ...]] أأمن لأنه بيشتغل على آخر قيمة حتى لو فيه تحديثات تانية في الطابور.",
            mistakes: R`[[todos.push(x); setTodos(todos)]]: نفس المرجع، فمفيش render. و [[setTodos(todos.sort())]]: [[sort]] عدّلت الـ state الأصلية قبل ما React تشوفها. و [[structuredClone]] للـ state كلها مع كل تعديل: شغال بس بيعمل نسخ ملهوش لازمة ويبوّظ memo لأن كل حاجة بقت جديدة.`
          },
          teach: R`## الفكرة: ٤ عمليات، وكلها بترجّع نسخة جديدة

المثال حتة من component (مش ملف كامل) فيها list مهام ([[todos]]) وبيانات مستخدم ([[user]])، و ٤ دوال: إضافة، وتعديل، ومسح، وتغيير حاجة جوه object جوه object. ولا دالة فيهم بتعدّل القديم: كلهم بيعملوا نسخة. عشان نجرّب، حطيناهم في component فيه زراير و checkboxes، واتشغّل في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. النوع والـ state

~~~text Todos.tsx
type Todo = { id: number; text: string; done: boolean }
const [todos, setTodos] = useState<Todo[]>([])
~~~

[[useState<Todo[]>([])]]: [[< >]] بتقول لـ TypeScript نوع الـ state: [[Todo[]]] يعني array من [[Todo]]. لازمة هنا لأن [[[]]] الفاضية لوحدها مش بتقول هتشيل إيه.

---

## ٢. الإضافة: spread

~~~text Todos.tsx
const add = (text: string) =>
  setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
~~~

- [[prev => ...]]: الـ updater (من درس useState): [[prev]] هي آخر قيمة للـ state.
- [[[...prev, x]]]: array **جديدة**. [[...]] (spread) بيفرد عناصر [[prev]] جواها، وبعدهم العنصر الجديد.
- [[{ id: Date.now(), text, done: false }]]: [[Date.now()]] الوقت بالميلي ثانية، رقم مختلف كل مرة فينفع id في مثال. و [[text]] لوحدها اختصار لـ [[text: text]].

ليه مش [[prev.push(x)]]؟ [[push]] بتعدّل نفس الـ array وترجّع طولها، فالمرجع (reference) هو هو، و React مش هتشوف تغيير.

## ٣. التعديل: [[map]]

~~~text Todos.tsx
const toggle = (id: number) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
~~~

[[map]] بتعدّي على كل عنصر وترجّع **array جديدة** باللي الدالة رجّعته:

- لو ده العنصر المقصود ([[t.id === id]]): object جديد [[{ ...t, done: !t.done }]]، يعني انسخ كل خانات [[t]]، وبعدين اكتب [[done]] فوقها بالعكس ([[!]] بتقلب true و false).
- غير كده: رجّع [[t]] نفسه. العناصر اللي متغيرتش بتفضل نفس الـ objects.

## ٤. المسح: [[filter]]

~~~text Todos.tsx
const remove = (id: number) =>
  setTodos(prev => prev.filter(t => t.id !== id))
~~~

[[filter]] بترجّع array جديدة فيها العناصر اللي الشرط بتاعها [[true]] بس. و [[!==]] «مش بيساوي»، فكله بيفضل ما عدا اللي [[id]] بتاعه ده.

## ٥. object جوه object

~~~text Todos.tsx
const [user, setUser] = useState({ name: 'Sara', address: { city: 'Cairo' } })
const moveTo = (city: string) =>
  setUser(prev => ({ ...prev, address: { ...prev.address, city } }))
~~~

من جوه لبرة:

1. [[{ ...prev.address, city }]]: نسخة من [[address]] و [[city]] الجديدة فوقها.
2. [[{ ...prev, address: ... }]]: نسخة من [[user]]، و [[address]] الجديدة فوق القديمة.
3. [[({ ... })]]: القوسين حوالين الـ object لازمين في arrow function، وإلا JavaScript هيفتكر [[{]] بداية جسم دالة.

ليه نسخنا [[address]] كمان؟ لأن الـ spread بينسخ **مستوى واحد**. جرّبناها في Node:

~~~text الناتج (Node)
> const shallow = { ...prev }
> shallow === prev, shallow.address === prev.address
false true
> const next = { ...prev, address: { ...prev.address, city: 'Alex' } }
> next.address === prev.address, prev.address.city, next.address.city
false Cairo Alex
~~~

[[shallow]] object جديد، بس [[address]] جواه **نفس** الـ object القديم. لو عدّلت فيه هتعدّل في القديم. بالنسخ في المستويين، القديم فضل [[Cairo]] والجديد [[Alex]].

---

## ٦. اللي حصل في المتصفح

بعد كل خطوة طبعنا حالة الـ checkboxes ونص المستخدم:

~~~text الناتج (النسخة الصح)
after add x2         [false,false] Sara - Cairo
toggle first         [true,false]  Sara - Cairo
other state change   [true,false]  Sara - Cairo
moveTo Alex          [true,false]  Sara - Alex
remove last          [true]        Sara - Alex
~~~

([[other state change]] زرار بيغيّر state تانية خالص، ملهاش علاقة بالـ todos.)

### تجربة «جرّب»: [[toggleBad]]

~~~text Todos.tsx
setTodos(prev => { prev.find(t => t.id === id)!.done = true; return prev })
~~~

[[find]] بترجّع أول عنصر الشرط بتاعه صح، و [[!]] بعدها لـ TypeScript: «متأكد إنه مش [[undefined]]». وبعدين عدّلنا [[done]] في **نفس** الـ object ورجّعنا **نفس** الـ array:

~~~text الناتج (toggleBad)
after add x2         [false,false]
toggle first         [false,false]   ← الضغطة ملهاش أثر
other state change   [true,false]    ← اتعلّم فجأة!
~~~

React قارنت [[prev]] باللي رجع بـ [[Object.is]]: نفس المرجع، فمعملتش render. بس البيانات اتغيرت فعلًا، فأول ما state تانية عملت render، الـ checkbox اتعلّم في لحظة ملهاش علاقة بالضغطة.

---

## الدوال اللي بتعدّل في المكان وبدايلها

| بتعدّل القديم (متستخدمهاش على state) | بترجّع نسخة |
|---|---|
| [[push]] | [[[...prev, x]]]: array جديدة فيها القديم و [[x]] في آخرها |
| [[splice]] | [[filter]] عشان تشيل عنصر، أو [[slice]] عشان تاخد جزء، والاتنين بيرجّعوا array جديدة |
| [[sort]] | [[toSorted]] (ES2023): نفس الترتيب بس في نسخة جديدة |
| [[reverse]] | [[toReversed]] (ES2023): نسخة جديدة مقلوبة والأصل زي ما هو |
| [[obj.x = 1]] | [[{ ...obj, x: 1 }]]: object جديد فيه كل خصايص [[obj]] و [[x]] متغيرة |

جرّبنا [[[3, 1, 2].toSorted()]] في Node 24: رجّعت [[[1, 2, 3]]] والأصلية فضلت [[[3, 1, 2]]].

---

## الخلاصة

React مش بتفتش جوه الـ object، بتسأل سؤال واحد: «ده نفس المرجع ولا جديد؟». فأي تغيير لازم يطلّع object أو array جديدة، في كل مستوى في الطريق للحاجة اللي اتغيرت، والباقي يفضل زي ما هو.`,
          lines: [
            R`شكل كل مهمة: [[id]] رقم مميز، والنص، و [[done]] اتعملت ولا لأ.`,
            R`قايمة المهام في state بتبدأ فاضية. الـ [[<Todo[]>]] لازم هنا لأن TypeScript ميعرفش من الـ array الفاضية لوحدها إيه اللي هيتحط جواها.`,
            R`دالة الإضافة: بتاخد نص المهمة الجديدة، والسطر اللي تحت هو جسمها.`,
            R`بنعمل array جديدة: [[...prev]] بيفرد كل المهام القديمة جواها، وبعدهم المهمة الجديدة. لو عملت [[todos.push]] على نفس الـ array، React هتقارن القديم بالجديد وتلاقيهم نفس الـ array فمش هترسم. و [[Date.now()]] id سريع للمثال بس، وممكن يتكرر لو اتضاف عنصرين في نفس الـ millisecond.`,
            R`دالة قلب حالة مهمة واحدة برقمها.`,
            R`[[map]] بترجع array جديدة بنفس الطول: المهمة اللي الـ id بتاعها هو المطلوب بتتعمل منها نسخة [[{ ...t, done: !t.done }]] بـ done مقلوبة، والباقي يرجع زي ما هو. كده العنصر اللي اتغير بس هو اللي اتعمل object جديد.`,
            R`دالة المسح برقم المهمة.`,
            R`[[filter]] بترجع array جديدة فيها كل المهام ما عدا اللي الـ id بتاعها هو ده. بدل [[splice]] اللي بتشيل من نفس الـ array الأصلية فـ React متحسش بالتغيير.`,
            R`state فيها object جواه object. هنا الغلطة الشائعة: النسخ لازم يوصل لحد المستوى اللي بتغيّره.`,
            R`دالة تغيير المدينة: بتاخد اسم المدينة الجديدة.`,
            R`بننسخ [[user]]، وجواه بننسخ [[address]] ونغيّر [[city]] بس. لو كتبت [[{ ...prev, city }]] بس، [[city]] هتتحط جنب [[address]] مش جواه، والمدينة القديمة هتفضل. والقوسين حوالين الـ object عشان الـ arrow function ترجّعه بدل ما تعتبره block.`,
          ],
          sol: R`بالنسخة الغلط الـ checkbox مش بيتعلّم. انت عدّلت الـ object القديم ورجّعت نفس الـ array، فـ React قارنت بـ [[Object.is]] ولقت نفس المرجع، فمعملتش render خالص. والأسوأ إن البيانات نفسها اتغيرت فعلًا، فأول ما أي state تانية تعمل render الـ checkbox يتعلّم فجأة، وده bug صعب تتبعه.

بالـ map كل ضغطة بترجع array جديدة فيها object جديد للعنصر اللي اتغير بس، فالـ render بيحصل والباقي زي ما هو بنفس المرجع (وده اللي بيخلي [[memo]] يشتغل صح بعدين).`,
          solCode: R`// غلط: نفس المرجع، React مش هتعيد الرسم
const toggleBad = (id: number) =>
  setTodos(prev => { prev.find(t => t.id === id)!.done = true; return prev })
// صح: array جديدة و object جديد للعنصر اللي اتغير بس
const toggle = (id: number) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))`
        }
      ]
    }
]);
