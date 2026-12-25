// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الفورمات: كل خانة وكل حالة",
      l: 1,
      n: "هتبني فورم حجز كامل: كل خانة controlled أو uncontrolled عن قصد، و labels مربوطة، وحالات الشاشة مكتوبة قبل الكود.",
      items: [
        {
          cmd: "controlled input",
          title: "خلي قيمة الخانة في إيد React",
          learn: R`تخلّي أي خانة (نص، و checkbox، و radio) تعرض اللي في الـ state وتحدّثه، وتصلّح خانة مبتكتبش، وتوقف تحذير «uncontrolled to be controlled»، وتخدم فورم كامل بدالة واحدة.`,
          out: R`شاشة تعديل حجز: كل خانة فيها شغالة، ودالة واحدة ماسكاهم.`,
          pre: [{ to: "react/events", why: R`[[onChange]] و [[e.target.value]]` }, { to: "react/immutable updates", why: R`[[...form]] عشان باقي الخانات متضيعش` }],
          desc: R`الـ controlled input خانة قيمتها جاية من الـ state، وكل تغيير فيها بيرجع للـ state. كتبت واحدة في «events» من غير ما نقف عندها. هنا هتعرف القاعدة اللي وراها، وإزاي بتتطبق على الـ checkbox والـ radio، وليه خانة بتتجمد وترفض الكتابة.`,
          example: R`import { useState } from 'react'

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)

  return (
    <form>
      <label>الإيميل <input type="email" value={email} onChange={e => setEmail(e.target.value)} /></label>
      <label><input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} /> موافق على الشروط</label>
      <button disabled={!email.includes('@') || !agreed}>سجّل</button>
      <button type="button" onClick={() => { setEmail(''); setAgreed(false) }}>فضّي</button>
    </form>
  )
}`,
          try: R`في صندوق قسم ١ خلّي السطر [[setName(e.target.value.trim())]]، واكتب «منى علي» حرف حرف. المسافة راحت فين؟`,
          flag: "script",
          deep: {
            why: R`لما القيمة في الـ state، أي حتة في الـ component تقدر تستخدمها وانت بتكتب: تقفل زرار، أو تعدّ الحروف، أو تفلتر قايمة، أو تفضّي الفورم بسطر.`,
            how: R`مع كل حرف المتصفح بيغيّر الخانة وينادي [[onChange]]. بعد ما دالتك تخلص، React بتقارن اللي في الخانة بالـ [[value]] بتاعة آخر رسمة، ولو مختلفين بترجّع الـ [[value]]. فلو الـ state متغيرتش، الحرف بيتشال قبل ما تشوفه.`,
            when: R`لما الشاشة محتاجة القيمة وانت بتكتب. ولو محتاجها وقت الإرسال بس، الدرس الجاي فيه طريقة أقصر.`,
            mistakes: R`[[value]] من غير [[onChange]] (قسم ٣). و [[value]] على checkbox بدل [[checked]] (قسم ٢). وقيمة بدأت [[undefined]] (قسم ٤). وتنضيف جوه [[onChange]] (التجربة تحت): مكانه وقت الإرسال. وتعتمد على الفحص اللي في الصفحة بس: السيرفر لازم يفحص تاني.`
          },
          teach: R`## المشكلة: خانات مبتردش عليك

شاشة تعديل حجز. البيانات وصلت وظهرت في مكانها. جرّب تغيّر الاسم، أو تعلّم «وصلت»، أو تكتب في الملحوظة:

~~~react 190 حاول تغيّر أي حاجة App.jsx
const booking = { name: 'سلمى', hasArrived: false, note: 'أول زيارة' }

export default function App() {
  return (
    <main>
      <p><label>الاسم <input value={booking.name} /></label></p>
      <p><label><input type="checkbox" checked={booking.hasArrived} /> وصلت</label></p>
      <p><label>ملحوظة <textarea value={booking.note} /></label></p>
    </main>
  )
}
~~~

ولا خانة اتحركت. الخانات مش مقفولة، و React هي اللي بترجّع القيمة القديمة بعد كل حرف. اقرا التحذير الأول، وتعالى نشوف هي بتعمل كده ليه.

---

## ١. [[value]] أمر، مش قيمة أولى

[[value={name}]] معناها: «الخانة دي مكتوب فيها [[name]]، دلوقتي ودايمًا». فلو عايزها تتغير، غيّر [[name]] نفسها:

~~~react 160 اكتب ٤ حروف، وعدّ الرسمات App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  console.log('رسمة والاسم', JSON.stringify(name))
  return (
    <main>
      <label>الاسم <input value={name} onChange={e => setName(e.target.value)} /></label>
      <p>{name === '' ? 'لسه مكتبتش' : 'أهلًا ' + name + '، اسمك ' + name.length + ' حروف'}</p>
      <button onClick={() => setName('زائر')}>من غير اسم</button>
    </main>
  )
}
~~~

الدايرة بتلف مع كل حرف:

1. المتصفح بيكتب الحرف، و [[onChange]] بتتنادى.
2. [[setName]] بتحفظ النص كله ([[e.target.value]]).
3. رسمة جديدة، و [[value={name}]] بتقول نفس اللي في الخانة، فالحرف بيثبت.

خانة زي دي اسمها **controlled**: الـ state ماسكاها. فكرة واحدة بتدّيك ٣ حاجات: السطر اللي تحت بيتغير وانت بتكتب، والزرار بيكتب في الخانة من غير ما يلمسها، و ٤ حروف يعني ٤ رسمات زيادة. الرسمات دي مش مشكلة في فورم عادي.

---

## ٢. كل نوع بيتمسك من مكان

[[<input>]] من غير [[type]] خانة نص. والنوع هو اللي بيغيّر شكلها، وبيغيّر كمان الـ prop اللي بتمسكها منها:

~~~react 210 نص و checkbox و radio App.jsx
import { useState } from 'react'

export default function App() {
  const [phone, setPhone] = useState('')
  const [isFirst, setIsFirst] = useState(false)
  const [service, setService] = useState('check')

  return (
    <main>
      <p><label>الموبايل <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label></p>
      <p><label><input type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} /> أول زيارة</label></p>
      <p>
        <label><input type="radio" name="service" value="check" checked={service === 'check'} onChange={e => setService(e.target.value)} /> كشف</label>{' '}
        <label><input type="radio" name="service" value="clean" checked={service === 'clean'} onChange={e => setService(e.target.value)} /> تنضيف</label>
      </p>
      <p>{phone || 'من غير رقم'}، {isFirst ? 'أول زيارة' : 'جه قبل كده'}، {service}</p>
    </main>
  )
}
~~~

| النوع | بتمسكه بـ | وبتقرا من |
|---|---|---|
| نص وإخواته، و [[<textarea>]] | [[value]]: نص | [[e.target.value]] |
| checkbox | [[checked]]: آه أو لأ | [[e.target.checked]] |
| radio | [[checked]] على كل واحد، بسؤال «أنا المختار؟» | [[e.target.value]] |

في الـ radio الاتنين موجودين، وكل واحد له شغلة: [[checked]] بيقول متعلّم ولا لأ، و [[value]] هي **الاسم** اللي هيتحفظ لو اتعلّم. و [[name]] واحدة بتخلّيهم مجموعة، فالأسهم في الكيبورد بتنقّل بينهم.

---

## ٣. الخانة مبتكتبش: اسأل نفسك عايز إيه

### خانة نص، أو textarea

في الوثائق اسمها «My text input doesn't update when I type into it»، وللـ textarea نفس العنوان. ودي رسالتها:

~~~text الـ Console
You provided a $__btvalue$__bt prop to a form field
without an $__btonChange$__bt handler.
This will render a read-only field.
If the field should be mutable use $__btdefaultValue$__bt.
Otherwise, set either $__btonChange$__bt or $__btreadOnly$__bt.
~~~

الرسالة فيها التلات تصليحات، وكل واحد معناه مختلف:

| عايز | اكتب |
|---|---|
| تتعدّل، والشاشة تعرف | [[value]] ومعاها [[onChange]] |
| قيمة أولى بس، والباقي على المتصفح | [[defaultValue]] بدل [[value]] (الدرس الجاي) |
| للقراية فعلًا | [[value]] ومعاها [[readOnly]] |

### الـ checkbox مبيتعلّمش

نفس الرسالة بكلمتين مختلفتين: [[checked]] بدل [[value]]، و [[defaultChecked]] بدل [[defaultValue]]. والتصليحات هي هي. لو كتبت [[onChange]] ولسه مش مظبوط، بص انت بتقرا إيه: [[e.target.value]] في الـ checkbox هي النص [['on']] دايمًا، فبيتعلّم مرة وميرجعش.

---

## ٤. القيمة بدأت [[undefined]]

البيانات ساعات بتوصل متأخر، أو بتوصل ناقصة. دوس «سلمى»، وبعدها «كريم» (الرقم عنده مش متسجّل):

~~~react 170 سلمى، وبعدها كريم App.jsx
import { useState } from 'react'

export default function App() {
  const [booking, setBooking] = useState({})
  return (
    <main>
      <p>
        <button onClick={() => setBooking({ name: 'سلمى', phone: '0100 000 0001' })}>سلمى</button>{' '}
        <button onClick={() => setBooking({ name: 'كريم' })}>كريم</button>
      </p>
      <label>
        موبايل {booking.name}{' '}
        <input value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} />
      </label>
    </main>
  )
}
~~~

رقم سلمى فضل قدام كريم. [[value={undefined}]] عند React معناها «مش ماسكاها»، فبتسيب اللي مكتوب زي ما هو. وده اللي التحذيرين بيقولوه: مرة [[uncontrolled input to be controlled]] ومرة العكس.

التصليح: القيمة نص من أول رسمة لآخر رسمة، [[value={booking.phone ?? '']]}. العلامة [[??]] بتاخد اللي بعدها لو اللي قبلها [[null]] أو [[undefined]]. صلّح الصندوق وجرّب.

---

## ٥. دالة واحدة لكل الخانات

٦ خانات مش محتاجين ٦ دوال. ادّي كل خانة [[name]] زي اسم خانتها في الـ object، والدالة تسأل: مين اللي اتغير؟

~~~react 220 غيّر أي خانة App.jsx
import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', note: '', isFirst: false })

  function handleChange(e) {
    const { name, type, value, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <main>
      <p><label>الاسم <input name="name" value={form.name} onChange={handleChange} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={form.note} onChange={handleChange} /></label></p>
      <p><label><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /> أول زيارة</label></p>
      <code>{JSON.stringify(form)}</code>
    </main>
  )
}
~~~

[[[name]: …]] جوه object معناها «المفتاح اسمه اللي في المتغير [[name]]». فخانة [[name="note"]] بتكتب في [[form.note]]. لو الاسمين مش زي بعض، هيتضاف مفتاح جديد والخانة هتفضل متجمدة من غير أي رسالة.

---

## الخلاصة

| الحالة | اللي تكتبه أو تدوّر عليه |
|---|---|
| خانة controlled | [[value]] أو [[checked]] من الـ state، ومعاها [[onChange]] بيحدّثها |
| الخانة متجمدة | ناقصها [[onChange]]، أو الـ set بيحفظ حاجة غير اللي اتكتب |
| القيمة ممكن متبقاش موجودة | [[value={x ?? '']]}، و [[checked={x ?? false}]] |
| خانات كتير | object واحد، و [[name]] لكل خانة، و [[[e.target.name]]] |

---

## للرجوع: أنواع [[<input>]] وخصائصه

النوع كله بيتكتب زي HTML (درس «أنواع input كلها» في كورس CSS)، والفرق في React إن الأسامي المركّبة camelCase.

| [[type]] | في React |
|---|---|
| [[text]] و [[search]] و [[email]] و [[tel]] و [[url]] و [[password]] | [[value]] نص |
| [[number]] و [[range]] | [[value]] **نص برضه**: حوّله بـ [[Number()]]. وفي نص الكتابة ([[1e]]) بيبقى فاضي |
| [[date]] و [[time]] و [[color]] | [[value]] نص بشكل ثابت: [['2027-03-14']] و [['15:30']] و [['#ffc247']] |
| [[file]] | uncontrolled دايمًا: المتصفح مبيخلّيش الكود يكتب فيها |

| الخاصية | بتعمل إيه |
|---|---|
| [[min]] و [[max]] و [[step]] | حدود الرقم أو التاريخ |
| [[minLength]] و [[maxLength]] و [[pattern]] و [[required]] | فحص المتصفح وقت الإرسال، و [[maxLength]] بتوقّف الكتابة كمان |
| [[placeholder]] | مثال باهت بيختفي مع أول حرف، ومش بديل للـ label |
| [[autoComplete]] | [["tel"]] أو [["name"]]: المتصفح يملا اللي حافظه |
| [[list]] | [[id]] بتاع [[<datalist>]] فيه اقتراحات |
| [[accept]] | أنواع الملفات في [[type="file"]] |
| [[formAction]] | على زرار إرسال: وجهة غير بتاعة الفورم |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`فورم بخانتين.`,
            R`الإيميل بيبدأ نص فاضي، مش [[undefined]].`,
            R`والموافقة بتبدأ «لأ».`,
            R`وصف الشاشة.`,
            R`الفورم بيلم الخانات والزراير.`,
            R`الخانة بتعرض الـ state، وكل حرف بيحدّثها.`,
            R`الـ checkbox بيتمسك من [[checked]]، وبيتقري من [[e.target.checked]].`,
            R`مقفول لحد ما الشرطين يتحققوا، والحساب مع كل رسمة.`,
            R`زرار عادي بيرجّع الاتنين لأول قيمة، فالخانات بتفضى.`,
            R`قفلة الفورم.`,
            R`قفلة القوس.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** خمس خانات في نفس الصفحة، و [[name]] state قيمتها [['كريم']]. لكل واحدة: فيها إيه أول ما الصفحة تفتح؟ وهتكتب فيها عادي؟ وفيه تحذير؟ اكتب ٥ سطور قبل ما تفتح الحل. (من قسم ١ و ٣)

~~~jsx
<input value={name} onChange={e => setName(e.target.value)} />
<input value={name} />
<input value={name} readOnly />
<input value={name} onChange={() => console.log('حرف')} />
<input value={name} onChange={e => setName(e.target.value.slice(0, 5))} />
~~~`,
              done: R`٥ إجابات، وكل «مبتكتبش» جنبها السبب.`,
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('كريم')
  return (
    <main>
      <p>١ <input value={name} onChange={e => setName(e.target.value)} /></p>
      <p>٢ <input value={name} /></p>
      <p>٣ <input value={name} readOnly /></p>
      <p>٤ <input value={name} onChange={() => console.log('حرف')} /></p>
      <p>٥ <input value={name} onChange={e => setName(e.target.value.slice(0, 5))} /></p>
    </main>
  )
}
~~~

الخمسة بيبدأوا «كريم»، ولما تكتب في الأولى كلهم بيتغيروا معاها: state واحدة.

| | بتكتب؟ | تحذير؟ | ليه |
|---|---|---|---|
| ١ | آه | لأ | الدايرة كاملة |
| ٢ | لأ | آه | مفيش [[onChange]] |
| ٣ | لأ | لأ | قلت لـ React إنها للقراية |
| ٤ | لأ | لأ | فيه [[onChange]]، ومبتحدّثش الـ state |
| ٥ | لحد ٥ حروف | لأ | الحرف السادس مبيدخلش الـ state |

**الغلطة الشائعة:** رقم ٤. React بتتأكد إن الدالة موجودة، ومبتعرفش هي بتعمل إيه. فخانة متجمدة من غير تحذير معناها: بص جوه الـ [[onChange]].` },
            { lvl: "سريع", t: R`**صلّح الشاشة:** الاسم مبيتكتبش، و«أول زيارة» بيتعلّم ومبيرجعش. و«فضّي» لازم يفضل شغال على الاتنين. (من قسم ٢ و ٣)`,
              done: R`الاسم بيتكتب، والـ checkbox بيتعلّم ويرجع، والسطر اللي تحت بيمشي معاهم، و«فضّي» بيرجّع كله، والـ Console من غير أحمر.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)

  return (
    <main>
      <p><label>الاسم <input id="name" value={name} /></label></p>
      <p><label><input id="first" type="checkbox" value={isFirst} onChange={e => setIsFirst(e.target.value)} /> أول زيارة</label></p>
      <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button>
    </main>
  )
}`,
                checks: [
                  { say: R`الاسم بيبدأ «كريم»، وبيتكتب حرف حرف، وبمسافة: «منى علي»`, run: R`if (!$('#name') || $('#name').value !== 'كريم') return false; await type('#name', 'منى علي'); return $('#name').value === 'منى علي' && text('#out').startsWith('منى علي')` },
                  { say: R`دوسة على «أول زيارة» بتعلّمها، والتانية بترجّعها`, run: R`const box = $('#first'); if (!box || !$('#out')) return false; await click(box); const on = $('#first').checked && text('#out').includes('أول زيارة'); await click('#first'); return on && !$('#first').checked && text('#out').includes('جه قبل كده')` },
                  { say: R`«فضّي» بيفضّي الخانة، وبيشيل علامة الـ checkbox من على الشاشة كمان`, run: R`if (!$('#name') || !$('#first') || !$('button')) return false; await type('#name', 'منى'); await click('#first'); await click('button'); return $('#name').value === '' && !$('#first').checked && text('#out').includes('جه قبل كده')` },
                  { say: R`الـ Console من غير أحمر، والخانتين لسه مكانهم`, run: R`if (!$('#name') || !$('#first')) return false; await type('#name', 'منى'); await click('#first'); await click('button'); return logs('error').length === 0` }
                ],
                bad: [
                  { why: "checked موجودة، ولسه بيقرا e.target.value: النص on بيفضل آه", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.value)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "الـ checkbox من غير checked: الـ state صح، والعلامة بتفضل بعد «فضّي»", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><input id="first" type="checkbox" onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "readOnly سكّتت التحذير، والخانة لسه متجمدة", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} readOnly /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "defaultValue مع onChange: شكلها شغالة، و«فضّي» مبيوصلهاش", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" defaultValue={name} onChange={e => setName(e.target.value)} /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "trim جوه onChange: المسافة مبتتكتبش", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} onChange={e => setName(e.target.value.trim())} /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Out({ name, isFirst }) { return <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p> }
export default function App() {
  const [form, setForm] = useState({ name: 'كريم', isFirst: false })
  return <main><input id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><input id="first" type="checkbox" checked={form.isFirst} onChange={() => setForm(f => ({ ...f, isFirst: !f.isFirst }))} />
    <Out {...form} /><button onClick={() => setForm({ name: '', isFirst: false })}>فضّي</button></main>
}`] },
              sol: R`~~~react 190 App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)

  return (
    <main>
      <p><label>الاسم <input id="name" value={name} onChange={e => setName(e.target.value)} /></label></p>
      <p><label><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} /> أول زيارة</label></p>
      <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button>
    </main>
  )
}
~~~

- الاسم كان ناقصه [[onChange]] بس.
- الـ checkbox كان فيه غلطتين: [[value]] بدل [[checked]]، و [[e.target.value]] بدل [[e.target.checked]]. النص [['on']] بيتحسب «آه» كل مرة.
- **نص الحل:** تصلّح القراية وتسيب [[checked]] ناقصة. الكتابة هتبان شغالة، و«فضّي» هيغيّر السطر ويسيب العلامة على الشاشة.` },
            { lvl: "تطبيق", t: R`**الرقم اللي بيلزق:** «زوّد فرد» شغال أول ما الصفحة تفتح. اكتب 3 في الخانة ودوسه: بقى 31. صلّحه، وخلّي الخانة تتمسح من غير ما الإجمالي يبقى NaN. (من «للرجوع»: [[number]] بيرجّع نص)`,
              done: R`كتبت 3 ودوست: 4 أفراد و 200 جنيه. ومسحت الخانة: الإجمالي 0.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(2)

  return (
    <main>
      <label>عدد الأفراد <input id="count" type="number" min="1" value={count} onChange={e => setCount(e.target.value)} /></label>{' '}
      <button onClick={() => setCount(count + 1)}>زوّد فرد</button>
      <p id="total">الإجمالي: {count * 50} جنيه</p>
    </main>
  )
}`,
                checks: [
                  { say: R`أول ما تفتح: [[2]] و [[100]] جنيه، ودوسة تخلّيهم [[3]] و [[150]]`, run: R`if (!$('#count') || !$('#total')) return false; if (Number($('#count').value) !== 2 || !/\b100\b/.test(text('#total'))) return false; await click('button'); return Number($('#count').value) === 3 && /\b150\b/.test(text('#total'))` },
                  { say: R`كتبت [[3]] ودوست: [[4]] و [[200]] جنيه، ودوسة كمان: [[5]]`, run: R`if (!$('#count') || !$('#total')) return false; await type('#count', '3'); await click('button'); if (Number($('#count').value) !== 4 || !/\b200\b/.test(text('#total'))) return false; await click('button'); return Number($('#count').value) === 5` },
                  { say: R`مسحت الخانة: فضيت، والإجمالي [[0]] مش NaN، والـ Console من غير أحمر`, run: R`if (!$('#count') || !$('#total')) return false; await type('#count', ''); return ['', '0'].includes($('#count').value) && /(^|\D)0 جنيه/.test(text('#total')) && logs('error').length === 0` }
                ],
                bad: [
                  { why: "updater من غير تحويل: لسه بيلزق", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => setCount(e.target.value)} /><button onClick={() => setCount(c => c + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` },
                  { why: "parseInt على خانة فاضية: NaN", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => setCount(parseInt(e.target.value))} /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` },
                  { why: "الفاضي مرفوض: الخانة مبتتمسحش", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => { if (e.target.value !== '') setCount(Number(e.target.value)) }} /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` },
                  { why: "onChange اتشال: الزرار شغال، والخانة متجمدة", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} readOnly /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => setCount(Number(e.target.value))} /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}`, R`import { useState } from 'react'
export default function App() {
  const [text, setText] = useState('2')
  const people = Number(text)
  return <main><input id="count" type="number" min="1" value={text} onChange={e => setText(e.target.value)} /><button onClick={() => setText(String(people + 1))}>زوّد فرد</button><p id="total">الإجمالي: {people * 50} جنيه</p></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState('2')
  const people = Number(count)

  return (
    <main>
      <label>عدد الأفراد <input id="count" type="number" min="1" value={count} onChange={e => setCount(e.target.value)} /></label>{' '}
      <button onClick={() => setCount(String(people + 1))}>زوّد فرد</button>
      <p id="total">الإجمالي: {people * 50} جنيه</p>
    </main>
  )
}
~~~

- [[e.target.value]] نص حتى في [[type="number"]]. و [['3' + 1]] بتلزّق: [['31']]. أما [['3' * 50]] فبتتحسب، عشان كده الإجمالي كان بيبان سليم لحد ما تدوس.
- الـ state هنا نص، زي اللي في الخانة بالظبط، والرقم بيتحسب منه. [[Number('')]] صفر، فالفاضي مبيبقاش NaN.
- لو عملت [[parseInt(e.target.value)]] الفاضي بيبقى [[NaN]]، و React بتكتب تحذير أحمر.` },
            { lvl: "تطبيق", t: R`**اختار الخدمة:** ارسم radio لكل خدمة في [[services]]، والسعر تحتهم بتاع المختارة. أول خدمة متعلّمة لوحدها، و«ارجع للأول» بيرجّع لها. (من قسم ٢، ودرس «map في JSX»)`,
              done: R`زوّدت خدمة رابعة في [[services.js]] فظهرت، واختيار واحدة بيشيل اللي قبلها، و«ارجع للأول» بيرجّع العلامة والسعر.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)

  return (
    <main>
      <h3>الخدمة</h3>
      <p id="price">السعر: {service.price} جنيه</p>
      <button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]`,
                checks: [
                  { say: R`radio لكل خدمة، واسمها جنبها جوه [[<label>]]، والأولى بس متعلّمة`, run: R`const all = $$('input[type=radio]'), names = exports('services').services.map(s => s.name); return all.length === names.length && all.every((r, i) => r.labels.length > 0 && r.labels[0].textContent.includes(names[i])) && all.map(r => r.checked).join() === 'true,false,false'` },
                  { say: R`اخترت التالتة: السعر [[100]] جنيه، وهي بس المتعلّمة`, run: R`const all = $$('input[type=radio]'); if (all.length < 3) return false; await click(all[1]); if (!/\b450\b/.test(text('#price'))) return false; await click(all[2]); return /\b100\b/.test(text('#price')) && $$('input[type=radio]').map(r => r.checked).join() === 'false,false,true'` },
                  { say: R`«ارجع للأول» بينقل العلامة والسعر`, run: R`const all = $$('input[type=radio]'); if (all.length < 3) return false; await click(all[2]); await click('button'); return /\b300\b/.test(text('#price')) && $$('input[type=radio]').map(r => r.checked).join() === 'true,false,false'` },
                  { say: R`كلهم مجموعة واحدة: نفس الـ [[name]]`, run: R`const all = $$('input[type=radio]'); return all.length === 3 && !!all[0].name && all.every(r => r.name === all[0].name)` },
                  { say: R`خدمة رابعة في [[services.js]] بتظهر وبتتختار، والـ Console من غير أحمر`, run: R`exports('services').services.push({ id: 'xray', name: 'أشعة', price: 220 }); const app = await render('App'); const all = [...app.querySelectorAll('input[type=radio]')]; if (all.length !== 4) return false; await click(all[3]); return /\b220\b/.test(app.querySelector('#price').textContent) && logs('error').length === 0` }
                ],
                bad: [
                  { why: "من غير value: بيقرا النص on، والصفحة بتقع", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  return <main>{services.map(s => <label key={s.id}><input type="radio" name="service" checked={s.id === serviceId} onChange={e => setServiceId(e.target.value)} /> {s.name}</label>)}<p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` },
                  { why: "defaultChecked: السعر بيرجع والعلامة لأ", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  return <main>{services.map((s, i) => <label key={s.id}><input type="radio" name="service" value={s.id} defaultChecked={i === 0} onChange={e => setServiceId(e.target.value)} /> {s.name}</label>)}<p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` },
                  { why: "من غير name: React ماسكة العلامة، والأسهم مش بتنقّل", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  return <main>{services.map(s => <label key={s.id}><input type="radio" value={s.id} checked={s.id === serviceId} onChange={e => setServiceId(e.target.value)} /> {s.name}</label>)}<p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` },
                  { why: "التلاتة مكتوبين بالإيد: الخدمة الرابعة مبتظهرش", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  const pick = e => setServiceId(e.target.value)
  return <main>
    <label><input type="radio" name="s" value="check" checked={serviceId === 'check'} onChange={pick} /> كشف</label>
    <label><input type="radio" name="s" value="clean" checked={serviceId === 'clean'} onChange={pick} /> تنضيف</label>
    <label><input type="radio" name="s" value="follow" checked={serviceId === 'follow'} onChange={pick} /> متابعة</label>
    <p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'
const Choice = ({ service, isOn, onPick }) => <p><input id={service.id} type="radio" name="service" checked={isOn} onChange={onPick} /> <label htmlFor={service.id}>{service.name}</label></p>
export default function App() {
  const [index, setIndex] = useState(0)
  return <main>{services.map((s, i) => <Choice key={s.id} service={s} isOn={i === index} onPick={() => setIndex(i)} />)}<p id="price">السعر: {services[index].price} جنيه</p><button onClick={() => setIndex(0)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)

  return (
    <main>
      <h3>الخدمة</h3>
      {services.map(s => (
        <label key={s.id}>
          <input
            type="radio"
            name="service"
            value={s.id}
            checked={s.id === serviceId}
            onChange={e => setServiceId(e.target.value)}
          />{' '}
          {s.name}{' '}
        </label>
      ))}
      <p id="price">السعر: {service.price} جنيه</p>
      <button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]
~~~

- كل radio بيسأل نفسه [[s.id === serviceId]]، فواحد بس ممكن يرد بآه.
- [[value={s.id}]] هي اللي بترجع في [[e.target.value]]. من غيرها بيرجع النص [['on']]، و [[find]] مش هتلاقي خدمة بالاسم ده، فالصفحة تقع.
- **[[name]]:** من غيرها الاختيار هيشتغل بالماوس، لأن React ماسكة العلامة. اللي بيستخدم الكيبورد هو اللي هيتعطّل: الأسهم مش هتتنقّل بين الاختيارات.` },
            { lvl: "تطبيق", t: R`**رقم حد تاني:** «حجز 24» فيه موبايل، و«حجز 25» مفيهوش، و«حجز 26» موبايله [[null]]. افتح 24 وبعده 25: رقم سلمى لسه في الخانة، ولو حفظت هيتسجّل لكريم. صلّح الشاشة، وسيب [[bookings.js]] زي ما هو: ده اللي السيرفر بيبعته. (من قسم ٤)`,
              done: R`أي حجز من غير رقم خانته فاضية وبتتكتب، والـ Console من غير أحمر من أول ما الصفحة تفتح.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { bookings } from './bookings'

export default function App() {
  const [booking, setBooking] = useState({})

  return (
    <main>
      <p>
        {bookings.map(b => (
          <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>
        ))}
      </p>
      <p><label>الاسم <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /></label></p>
      <p><label>الموبايل <input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></label></p>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]`,
                checks: [
                  { say: R`فتحت 24: «سلمى» ورقمها`, run: R`const b = $$('button'); if (b.length < 3 || !$('#name') || !$('#phone')) return false; await click(b[0]); return $('#name').value === 'سلمى' && $('#phone').value === '0100 000 0001'` },
                  { say: R`وبعدها 25: «كريم»، وخانة الموبايل فاضية. و 26 زيها`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[0]); await click(b[1]); const karim = $('#name').value === 'كريم' && $('#phone').value === ''; await click(b[0]); await click(b[2]); return karim && $('#name').value === 'هبة' && $('#phone').value === ''` },
                  { say: R`كتبت رقم لكريم فثبت، واسمه فضل`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[1]); await type('#phone', '0111 222'); return $('#phone').value === '0111 222' && $('#name').value === 'كريم'` },
                  { say: R`الـ Console من غير أحمر، من أول الصفحة ولحد ما تفتح التلاتة وتكتب`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[0]); await click(b[1]); await type('#phone', '01'); await click(b[2]); await type('#name', 'هبة علي'); return logs('error').length === 0` },
                  { say: R`[[bookings.js]] زي ما هو: 25 من غير موبايل، و 26 [[null]]`, run: R`const all = exports('bookings').bookings; return all.length === 3 && all[1].phone === undefined && all[2].phone === null` }
                ],
                bad: [
                  { why: "قيمة ابتدائية بس: 25 لسه undefined", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` },
                  { why: "key للخانة: بتفضى، وبتفضل uncontrolled لحد أول حرف", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" key={booking.id} value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` },
                  { why: "البيانات نفسها اتغيّرت بالإيد", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم', phone: '' },
  { id: 26, name: 'هبة', phone: '' }
]` },
                  { why: "String(phone): الخانة فيها كلمة undefined", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={String(booking.phone)} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` }
                ],
                also: [R`import { useState } from 'react'
import { bookings } from './bookings'
const blank = { name: '', phone: '' }
export default function App() {
  const [booking, setBooking] = useState(blank)
  const open = b => setBooking({ ...b, phone: b.phone || '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => open(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'
import { bookings } from './bookings'

export default function App() {
  const [booking, setBooking] = useState({})

  return (
    <main>
      <p>
        {bookings.map(b => (
          <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>
        ))}
      </p>
      <p><label>الاسم <input id="name" value={booking.name ?? ''} onChange={e => setBooking({ ...booking, name: e.target.value })} /></label></p>
      <p><label>الموبايل <input id="phone" value={booking.phone ?? ''} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></label></p>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]
~~~

- [[?? '']] بتغطي الاتنين: الناقص ([[undefined]]) والـ [[null]]. فالخانة دايمًا بتاخد نص، ودايمًا controlled.
- **التصليح اللي شكله كفاية:** تبدأ الـ state بـ [[{ name: '', phone: '' }]]. ده بيسكّت أول تحذير بس. حجز 25 بيستبدل الـ object كله، فالرقم بيرجع [[undefined]]، ورقم سلمى بيفضل.
- **[[key]] على الخانة:** بتفضّيها، والـ [[value]] لسه [[undefined]]، فالتحذير بيطلع مع أول حرف.` },
            { lvl: "تحدي", t: R`**٤ دوال في واحدة:** الشاشة شغالة، بس كل خانة ليها state ودالة. خلّيها object واحد ودالة واحدة، و«فضّي» يرجّع لـ [[emptyForm]]. (من قسم ٥)`,
              done: R`[[useState]] مرة واحدة، وتغيير خانة مبيمسحش التانيين، و«فضّي» شغال حتى بعد كذا تعديل.`,
              work: { react: true, h: 270, file: "App.jsx",
                start: R`import { useState } from 'react'

const emptyForm = { name: '', phone: '', note: '', isFirst: false }

export default function App() {
  const [name, setName] = useState(emptyForm.name)
  const [phone, setPhone] = useState(emptyForm.phone)
  const [note, setNote] = useState(emptyForm.note)
  const [isFirst, setIsFirst] = useState(emptyForm.isFirst)

  function handleClear() {
    setName('')
    setPhone('')
    setNote('')
    setIsFirst(false)
  }

  return (
    <main>
      <p><label>الاسم <input name="name" value={name} onChange={e => setName(e.target.value)} /></label></p>
      <p><label>الموبايل <input name="phone" value={phone} onChange={e => setPhone(e.target.value)} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p><label><input name="isFirst" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} /> أول زيارة</label></p>
      <p id="out">{name} | {phone} | {note} | {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={handleClear}>فضّي</button>
    </main>
  )
}`,
                checks: [
                  { say: R`غيّرت الأربعة ورا بعض: كلهم ظاهرين في السطر`, run: R`const all = ['[name=name]', '[name=phone]', '[name=note]', '[name=isFirst]']; if (all.some(s => !$(s))) return false; await type(all[0], 'منى علي'); await type(all[1], '0100'); await type(all[2], 'حساسية بنج'); await click(all[3]); const t = text('#out'); return ['منى علي', '0100', 'حساسية بنج', 'أول زيارة'].every(x => t.includes(x))` },
                  { say: R`الـ checkbox بيتعلّم ويرجع، والنصوص متتأثرش`, run: R`if (!$('[name=isFirst]') || !$('[name=name]')) return false; await type('[name=name]', 'منى'); await click('[name=isFirst]'); await click('[name=isFirst]'); return !$('[name=isFirst]').checked && text('#out').includes('جه قبل كده') && $('[name=name]').value === 'منى'` },
                  { say: R`«فضّي» بيرجّع الأربعة، حتى لو كتبت وفضّيت مرتين`, run: R`for (let i = 0; i < 2; i++) { if (!$('[name=note]')) return false; await type('[name=note]', 'كلام'); await type('[name=phone]', '01'); await click('[name=isFirst]'); await click('button'); if ($('[name=note]').value !== '' || $('[name=phone]').value !== '' || $('[name=isFirst]').checked) return false } return true` },
                  { say: R`[[useState]] اتنادت مرة واحدة، والـ Console من غير أحمر`, run: R`if (!$('[name=name]')) return false; await type('[name=name]', 'م'); return (src.replace(/\/\/.*$/gm, '').match(/useState\s*\(/g) || []).length === 1 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "من غير ...form: تغيير خانة بيمسح التانيين", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { const { name, type, value, checked } = e.target; setForm({ [name]: type === 'checkbox' ? checked : value }) }
  return <main><input name="name" value={form.name ?? ''} onChange={handleChange} /><input name="phone" value={form.phone ?? ''} onChange={handleChange} /><textarea name="note" value={form.note ?? ''} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst ?? false} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` },
                  { why: "value لكل الأنواع: الـ checkbox بيحفظ on", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  return <main><input name="name" value={form.name} onChange={handleChange} /><input name="phone" value={form.phone} onChange={handleChange} /><textarea name="note" value={form.note} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` },
                  { why: "كتابة جوه الـ object القديم: emptyForm نفسه اتوسّخ، فـ «فضّي» بيرجّع الكلام", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { const { name, type, value, checked } = e.target; form[name] = type === 'checkbox' ? checked : value; setForm({ ...form }) }
  return <main><input name="name" value={form.name} onChange={handleChange} /><input name="phone" value={form.phone} onChange={handleChange} /><textarea name="note" value={form.note} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` },
                  { why: "name ناقصة على الملحوظة: متجمدة ومن غير رسالة", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { const { name, type, value, checked } = e.target; setForm({ ...form, [name]: type === 'checkbox' ? checked : value }) }
  return <main><input name="name" value={form.name} onChange={handleChange} /><input name="phone" value={form.phone} onChange={handleChange} /><textarea name="notes" value={form.note} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState({ ...emptyForm })
  const set = (key, value) => setForm(f => ({ ...f, [key]: value }))
  const bind = key => ({ name: key, value: form[key], onChange: e => set(key, e.target.value) })
  return <main><input {...bind('name')} /><input {...bind('phone')} /><textarea {...bind('note')} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={e => set('isFirst', e.target.checked)} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm({ ...emptyForm })}>فضّي</button></main>
}`] },
              sol: R`~~~react 270 App.jsx
import { useState } from 'react'

const emptyForm = { name: '', phone: '', note: '', isFirst: false }

export default function App() {
  const [form, setForm] = useState(emptyForm)

  function handleChange(e) {
    const { name, type, value, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <main>
      <p><label>الاسم <input name="name" value={form.name} onChange={handleChange} /></label></p>
      <p><label>الموبايل <input name="phone" value={form.phone} onChange={handleChange} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={form.note} onChange={handleChange} /></label></p>
      <p><label><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /> أول زيارة</label></p>
      <p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={() => setForm(emptyForm)}>فضّي</button>
    </main>
  )
}
~~~

- «فضّي» بقى سطر، ومش هينسى خانة تتزوّد بعدين.
- **[[form[name] = value]] وبعدها [[setForm({ ...form })]]** شكلها شغالة. بس أول رسمة [[form]] هي [[emptyForm]] نفسها، فكتبت في النسخة «الفاضية»، و«فضّي» بيرجّع كلامك.
- الـ checkbox محتاج [[checked]]، فالدالة بتسأل عن [[type]].` }
          ],
          sol: R`القيمة بقت «منىعلي». المسافة بتتكتب في آخر النص، و [[trim]] بتشيلها قبل ما تتحفظ، فالـ state مبيتغيرش، و React بترجّع الخانة «منى». خزّن اللي اتكتب زي ما هو، ونضّفه لما تبعت: [[onBook(name.trim())]].`,
          ref: [{ t: "React: <input>", url: "https://react.dev/reference/react-dom/components/input" }, { t: "React: Updating Objects in State (a single event handler)", url: "https://react.dev/learn/updating-objects-in-state#using-a-single-event-handler-for-multiple-fields" }, { t: "MDN: input types", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input" }]
        },
        {
          cmd: "uncontrolled و FormData",
          title: "سيب المتصفح يمسك قيم الفورم واقراها وقت الإرسال",
          learn: R`تعمل فورم من غير ولا state للخانات، وتلمّ كل اللي فيه مرة واحدة، وتبدأه بقيم محفوظة وترجع لها، وتفرّق بين زرار بيبعت وزرار بيمسح، وتقول انت رسالة الخانة الناقصة.`,
          out: R`فورم من ٦ خانات بيتكتب فيه من غير ولا رسمة، وبيوصّل object جاهز.`,
          pre: [{ to: "react/controlled input", why: R`الطريقة التانية، وتمنها رسمة لكل حرف` }, { to: "js/FormData و URLSearchParams", why: R`بيلمّ خانات الفورم بالـ [[name]]` }, { to: "react/events", why: R`[[onSubmit]] و [[preventDefault]]` }],
          desc: R`الـ uncontrolled input خانة المتصفح هو اللي ماسك قيمتها، زي أي صفحة HTML. انت بتدّيها قيمة أولى بـ [[defaultValue]] لو عايز، وبتقرا الفورم كله مرة واحدة وقت الإرسال بـ [[new FormData(form)]]. أغلب الفورمات مش محتاجة أكتر من كده.`,
          example: R`export default function ContactForm({ onSend }) {
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    await onSend(Object.fromEntries(new FormData(form)))
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>الإيميل <input name="email" type="email" required /></label>
      <label>الرسالة <textarea name="message" required minLength={10} /></label>
      <button>ابعت</button>
    </form>
  )
}`,
          try: R`في صندوق قسم ١ امسح [[name="note"]] واكتب ملحوظة وابعت: إيه اللي وصل؟ رجّعها، وامسح [[type="button"]] من «عادي» في صندوق قسم ٣ ودوسه.`,
          flag: "script",
          deep: {
            why: R`المتصفح بيعرف يمسك القيم ويفحصها من قبل React. لما الشاشة مش محتاجة القيمة غير وقت الإرسال، الـ state لكل خانة كود زيادة ورسمات زيادة من غير فايدة.`,
            how: R`React بتحط القيمة الأولى لما الخانة تتعمل، وبعدها مبتلمسش اللي مكتوب. و [[FormData]] بتلف على كل خانة ليها [[name]] وتاخد اللي فيها دلوقتي.`,
            when: R`فورم بيتبعت مرة: تواصل، أو تسجيل دخول، أو إعدادات بزرار «احفظ». ولما عدد الخانات يكبر.`,
            mistakes: R`خانة من غير [[name]]: مبتوصلش ومن غير رسالة (قسم ١). و [[e.currentTarget]] بعد [[await]] (قسم ١). وزرار «امسح» من غير [[type]] (قسم ٣). و [[e.preventDefault()]] في [[onInvalid]] من غير ما تقول إيه الناقص (قسم ٤). و [[value]] و [[defaultValue]] على نفس الخانة.`
          },
          teach: R`## المشكلة: ٤ حروف، و ٤ رسمات محدش طلبهم

نفس الفورم مرتين. فوق controlled، وتحت من غير [[value]] ولا [[onChange]]. اكتب «كريم» في أول خانة من كل واحد، وعدّ السطور:

~~~react 250 اكتب كريم فوق، وبعدها تحت App.jsx
import { useState } from 'react'

const fields = ['الاسم', 'الموبايل', 'المدينة', 'الشغل', 'الدكتور', 'ملحوظة']

function Controlled() {
  const [form, setForm] = useState({})
  console.log('رسمة: controlled')
  return (
    <form>
      {fields.map(f => (
        <input key={f} placeholder={f} size="8" value={form[f] ?? ''} onChange={e => setForm({ ...form, [f]: e.target.value })} />
      ))}
    </form>
  )
}

function Uncontrolled() {
  console.log('رسمة: uncontrolled')
  return <form>{fields.map(f => <input key={f} name={f} placeholder={f} size="8" />)}</form>
}

export default function App() {
  return <main><h4>controlled</h4><Controlled /><h4>uncontrolled</h4><Uncontrolled /></main>
}
~~~

فوق ٤ رسمات، وتحت صفر، والحروف اتكتبت في الاتنين عادي. الشاشة هنا مبتستخدمش القيم وانت بتكتب، فالرسمات والـ [[onChange]] دفعناهم من غير ما ناخد حاجة.

---

## ١. سيبه للمتصفح، ولمّه مرة واحدة

~~~react 260 املا وابعت App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    console.log(JSON.stringify(data))
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p>
        <label><input type="radio" name="service" value="check" defaultChecked /> كشف</label>{' '}
        <label><input type="radio" name="service" value="clean" /> تنضيف</label>
      </p>
      <p><label>ملحوظة <textarea name="note" /></label></p>
      <p><label><input type="checkbox" name="first" /> أول زيارة</label></p>
      <button type="submit">احجز</button>
    </form>
  )
}
~~~

~~~text الـ Console (اسم وملحوظة، والـ checkbox متعلّم)
{"name":"كريم","service":"check","note":"تليفون الصبح","first":"on"}
~~~

- **[[name]] هي المفتاح.** خانة من غيرها مش هتوصل، ومن غير أي رسالة.
- [[new FormData(form)]] بتاخد اللي مكتوب دلوقتي، و [[Object.fromEntries]] بتحوّله object عادي.
- الـ checkbox المتعلّم بيوصل [["on"]]، واللي مش متعلّم **مبيوصلش خالص**. اسأل عنه بـ [[data.first === 'on']].
- [[form.reset()]] بترجّع كل خانة لقيمتها الأولى.

### [[e.currentTarget]] قبل أي [[await]]

[[currentTarget]] هو العنصر اللي عليه الـ handler: الفورم. حفظناه في متغير لأنه بيبقى [[null]] أول ما الجزء اللي قبل [[await]] يخلص:

~~~text الـ Console (لو كتبت e.currentTarget.reset() بعد await)
TypeError: Cannot read properties of null (reading 'reset')
~~~

> من React 19 الطريقة المفضّلة للإرسال اسمها [[action]]، وبتعمل [[reset]] لوحدها. درس «form actions» بيشرحها، وهي مبنية على [[FormData]] دي. و [[onSubmit]] شغالة في كل النسخ.

---

## ٢. قيمة أولى: [[defaultValue]] و [[defaultChecked]]

شاشة إعدادات بتبدأ باللي محفوظ. اكتب اسم تاني، ودوس «ارجع للمحفوظ». بعدها دوس «السيرفر بعت كريم» وراقب الخانة، ودوس «ارجع للمحفوظ» تاني:

~~~react 190 جرّب بالترتيب App.jsx
import { useState } from 'react'

export default function App() {
  const [saved, setSaved] = useState({ name: 'سلمى', sms: true })
  return (
    <form onReset={() => console.log('الفورم رجع لأوله')}>
      <p><label>الاسم <input name="name" defaultValue={saved.name} /></label></p>
      <p><label><input type="checkbox" name="sms" defaultChecked={saved.sms} /> ابعتلي رسالة</label></p>
      <button type="reset">ارجع للمحفوظ</button>{' '}
      <button type="button" onClick={() => setSaved({ name: 'كريم', sms: false })}>السيرفر بعت كريم</button>
    </form>
  )
}
~~~

- النص بياخد [[defaultValue]]، والـ checkbox والـ radio بياخدوا [[defaultChecked]].
- لما القيمة الأولى اتغيرت، **الخانة متحركتش**: React مبتكتبش فوق كلامك. بس نقطة الرجوع اتغيرت، فالـ reset بعدها جاب «كريم».
- عايز الخانة نفسها تتغير فورًا؟ يا إما controlled، يا إما [[key]] جديدة للفورم.

---

## ٣. الزرار جوه الفورم: إرسال، أو مسح، أو عادي

أي [[<button>]] جوه فورم من غير [[type]] بيبعته. حتى لو مكتوب عليه «امسح». دوس التلاتة:

~~~react 150 دوس التلاتة App.jsx
export default function App() {
  return (
    <form
      onSubmit={e => { e.preventDefault(); console.log('الفورم اتبعت') }}
      onReset={() => console.log('الفورم اتمسح')}
    >
      <p><input name="name" placeholder="الاسم" /></p>
      <button>من غير type</button>{' '}
      <button type="reset">امسح</button>{' '}
      <button type="button" onClick={() => console.log('ضغطة وبس')}>عادي</button>
    </form>
  )
}
~~~

| [[type]] | بيعمل إيه | بتسمعه بـ |
|---|---|---|
| [[submit]] (الافتراضي) | يبعت | [[onSubmit]] على الفورم |
| [[reset]] | يرجّع القيم الأولى | [[onReset]] على الفورم |
| [[button]] | ولا حاجة لوحده | [[onClick]] عليه |

لو عملت [[<Button>]] من عندك، اكتب جواه [[type="button"]]، وخلّي اللي عايز إرسال يطلبه.

---

## ٤. الفحص على المتصفح، والكلام عليك: [[onInvalid]]

[[required]] و [[type="email"]] و [[minLength]] بيمنعوا الإرسال، و [[onSubmit]] مبتتناديش. بس الرسالة بلغة المتصفح وشكله. ابعت الفورم فاضي:

~~~react 250 ابعته فاضي App.jsx
import { useState } from 'react'

export default function App() {
  const [errors, setErrors] = useState({})

  function handleInvalid(e) {
    e.preventDefault()
    const { name, validity } = e.target
    setErrors(old => ({ ...old, [name]: validity.valueMissing ? 'الخانة دي لازمة' : 'راجع المكتوب هنا' }))
  }

  return (
    <form
      onSubmit={e => { e.preventDefault(); console.log('اتبعت') }}
      onInvalid={handleInvalid}
      onChange={e => setErrors({ ...errors, [e.target.name]: undefined })}
    >
      <p><label>الإيميل <input name="email" type="email" required /></label> {errors.email}</p>
      <p><label>الفرع <select name="branch" required><option value="">اختار</option><option>النخيل</option></select></label> {errors.branch}</p>
      <p><label>السبب <textarea name="reason" required /></label> {errors.reason}</p>
      <button>ابعت</button>
    </form>
  )
}
~~~

[[onInvalid]] بتتنادى مرة **لكل خانة غلط**، input أو select أو textarea. وفي React بتطلع لفوق، فدالة واحدة على الفورم سمعت التلاتة (في DOM العادي الحدث ده مبيطلعش). عشان كده [[setErrors]] بتاخد دالة: ٣ تحديثات ورا بعض، وكل واحد بيبني على اللي قبله.

[[preventDefault]] هنا شالت فقاعة المتصفح، وشالت معاها حاجة مفيدة: المتصفح كان بينقل الـ focus لأول خانة غلط. فلو الفورم قصير ورسالة المتصفح كفاية، سيبها له.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| كل القيم وقت الإرسال | [[Object.fromEntries(new FormData(form))]] |
| الخانة توصل | [[name]] عليها |
| قيمة أولى | [[defaultValue]]، أو [[defaultChecked]] |
| ترجّع الفورم لأوله | [[form.reset()]]، أو [[<button type="reset">]] |
| زرار مش للإرسال | [[type="button"]] |
| رسالتك انت | [[onInvalid]] على الفورم |

---

## للرجوع: [[FormData]] بالتفصيل

| محتاج | تكتب |
|---|---|
| خانة واحدة | [[data.get('name')]]، ولو مش موجودة [[null]] |
| كذا قيمة بنفس الاسم (checkboxes) | [[data.getAll('days')]]. و [[Object.fromEntries]] بتسيب آخر واحدة بس |
| موجودة ولا لأ | [[data.has('first')]] |
| اللي مبيدخلش | خانة من غير [[name]]، أو [[disabled]]، أو checkbox مش متعلّم |

في TypeScript [[data.get('name')]] نوعها نص، أو ملف، أو [[null]]. لو متأكد إنها نص: [[String(data.get('name'))]].`,
          lines: [
            R`فورم، والأب بيقوله يبعت إزاي.`,
            R`[[async]] عشان نستنى الإرسال.`,
            R`المتصفح ميعيدش تحميل الصفحة.`,
            R`الفورم في متغير قبل [[await]].`,
            R`كل خانة ليها [[name]] في object، وابعته واستنى.`,
            R`وصل: رجّع الخانات لأولها.`,
            R`قفلة الدالة.`,
            R`وصف الشاشة.`,
            R`الإرسال بيتسمع على الفورم.`,
            R`المتصفح بيمنع الفاضي واللي مش إيميل.`,
            R`و ١٠ حروف على الأقل.`,
            R`زرار من غير [[type]] بيبعت.`,
            R`قفلة الفورم.`,
            R`قفلة القوس.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** المستخدم فتح الفورم وداس «ابعت» من غير ما يلمس حاجة. إيه اللي هيتطبع في السطرين؟ (من قسم ١ وللرجوع)

~~~jsx
<form onSubmit={handleSubmit}>
  <input name="name" defaultValue="منى" />
  <input placeholder="الموبايل" defaultValue="0100" />
  <input name="branch" defaultValue="النخيل" disabled />
  <input type="checkbox" name="days" value="sat" defaultChecked />
  <input type="checkbox" name="days" value="sun" defaultChecked />
  <input type="checkbox" name="sms" />
  <button>ابعت</button>
</form>

console.log(JSON.stringify(Object.fromEntries(data)))
console.log(data.getAll('days').join(), data.has('sms'))
~~~`,
              done: R`كتبت السطرين، وجنب كل خانة ناقصة السبب.`,
              sol: R`~~~react 190 App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    console.log(JSON.stringify(Object.fromEntries(data)))
    console.log(data.getAll('days').join(), data.has('sms'))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><input name="name" defaultValue="منى" /> <input placeholder="الموبايل" defaultValue="0100" /></p>
      <p><input name="branch" defaultValue="النخيل" disabled /></p>
      <p>
        <label><input type="checkbox" name="days" value="sat" defaultChecked /> السبت</label>{' '}
        <label><input type="checkbox" name="days" value="sun" defaultChecked /> الحد</label>{' '}
        <label><input type="checkbox" name="sms" /> رسالة</label>
      </p>
      <button>ابعت</button>
    </form>
  )
}
~~~

~~~text الـ Console
{"name":"منى","days":"sun"}
sat,sun false
~~~

- الموبايل ملوش [[name]]. و [[branch]] عليها [[disabled]]. و [[sms]] مش متعلّم. التلاتة برّه.
- [[days]] موجودة مرتين، و [[Object.fromEntries]] سابت الأخيرة: المفتاح في الـ object واحد. [[getAll]] بترجّع الاتنين.
- **الغلطة الشائعة:** تفتكر إن السبت «مش متعلّم». هو متعلّم ووصل، وضاع في التحويل.` },
            { lvl: "سريع", t: R`**صلّح ٣ شكاوي:** «دوست احجز فالصفحة رجعت من الأول»، و«الموبايل بيوصل فاضي»، و«امسح بيبعت حجز فاضي بدل ما يمسح». (من قسم ١ و ٣)`,
              done: R`حجزين ورا بعض ظاهرين باسمهم ورقمهم، و«امسح» بيفضّي الخانتين ومبيزوّدش سطر.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [bookings, setBookings] = useState([])

  function handleSubmit(e) {
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBookings([...bookings, data])
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p><label>الاسم <input id="name" name="name" /></label></p>
        <p><label>الموبايل <input id="phone" /></label></p>
        <button id="send">احجز</button>{' '}
        <button id="clear">امسح</button>
      </form>
      <ol>
        {bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}
      </ol>
    </main>
  )
}`,
                checks: [
                  { say: R`حجزت «منى» فظهرت، والصفحة مرجعتش من الأول`, run: R`if (!$('#name') || !$('#send')) return false; await type('#name', 'منى'); await click('#send'); await wait(30); return $$('li').length === 1 && text('li').includes('منى')` },
                  { say: R`الموبايل بيظهر جنب الاسم`, run: R`if (!$('#phone') || !$('#send')) return false; await type('#name', 'منى'); await type('#phone', '0100 5'); await click('#send'); await wait(30); return $$('li').length === 1 && text('li').includes('0100 5')` },
                  { say: R`«امسح» بيفضّي الخانتين من غير ما يحجز، وقبله حجز واحد لسه مكانه`, run: R`if (!$('#clear') || !$('#phone')) return false; await type('#name', 'منى'); await click('#send'); await wait(30); await type('#name', 'كريم'); await type('#phone', '01'); await click('#clear'); await wait(30); return $('#name').value === '' && $('#phone').value === '' && $$('li').length === 1` },
                  { say: R`Enter جوه الخانة بيحجز برضه، والحجزين تحت بعض`, run: R`if (!$('#name') || !$('#send')) return false; await type('#name', 'منى'); await press('#name', 'Enter'); await wait(30); await type('#name', 'كريم'); await press('#name', 'Enter'); await wait(30); return $$('li').length === 2 && text('ol').includes('منى') && text('ol').includes('كريم')` }
                ],
                bad: [
                  { why: "امسح type=button من غير ما يعمل حاجة", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleSubmit(e) { e.preventDefault(); setBookings([...bookings, Object.fromEntries(new FormData(e.currentTarget))]) }
  return <main><form onSubmit={handleSubmit}><input id="name" name="name" /><input id="phone" name="phone" /><button id="send">احجز</button><button id="clear" type="button">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` },
                  { why: "الإرسال اتنقل لـ onClick، والفورم من غير onSubmit: الصفحة بتعيد تحميل", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleClick(e) { setBookings([...bookings, Object.fromEntries(new FormData(e.currentTarget.form))]) }
  return <main><form><input id="name" name="name" /><input id="phone" name="phone" /><button id="send" onClick={handleClick}>احجز</button><button id="clear" type="reset">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` },
                  { why: "الموبايل لسه من غير name", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleSubmit(e) { e.preventDefault(); setBookings([...bookings, Object.fromEntries(new FormData(e.currentTarget))]) }
  return <main><form onSubmit={handleSubmit}><input id="name" name="name" /><input id="phone" /><button id="send">احجز</button><button id="clear" type="reset">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` },
                  { why: "احجز type=button و onClick: Enter مبقاش يحجز", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function book(form) { setBookings([...bookings, Object.fromEntries(new FormData(form))]) }
  return <main><form onSubmit={e => e.preventDefault()}><input id="name" name="name" /><input id="phone" name="phone" /><button id="send" type="button" onClick={e => book(e.currentTarget.form)}>احجز</button><button id="clear" type="reset">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    setBookings(old => [...old, { name: data.get('name'), phone: data.get('phone') }])
    e.target.reset()
  }
  return <main><form onSubmit={handleSubmit}><input id="name" name="name" /><input id="phone" name="phone" /><button id="send" type="submit">احجز</button><button id="clear" type="button" onClick={e => e.currentTarget.form.reset()}>امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}`] },
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

export default function App() {
  const [bookings, setBookings] = useState([])

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBookings([...bookings, data])
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p><label>الاسم <input id="name" name="name" /></label></p>
        <p><label>الموبايل <input id="phone" name="phone" /></label></p>
        <button id="send">احجز</button>{' '}
        <button id="clear" type="reset">امسح</button>
      </form>
      <ol>
        {bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}
      </ol>
    </main>
  )
}
~~~

- [[e.preventDefault()]] أول سطر: من غيره المتصفح بيبعت الفورم بنفسه، والـ state تروح.
- الموبايل عليه [[id]] ومن غير [[name]]. الـ [[id]] للـ label والـ CSS، والـ [[name]] للبيانات.
- «امسح» كان زرار إرسال زي أخوه. [[type="reset"]] بيخلّي المتصفح يمسح، ومن غير ولا سطر JavaScript.
- **الغلطة:** تنقل الحجز لـ [[onClick]] وتسيب الفورم من غير [[onSubmit]]: الصفحة لسه بتعيد تحميل.` },
            { lvl: "تطبيق", t: R`**استبيان بعد الزيارة:** فورم uncontrolled فيه: رأيك (textarea، [[name="note"]])، و ٣ checkboxes اسمهم [[liked]] (قيمهم: النضافة، والدقة، والمعاملة). لما يتبعت، اكتب تحته في [[#out]] اللي عجبه كله مفصول بـ «، »، أو «ولا حاجة»، وبعده رأيه. والفورم يفضى. (من قسم ١ وللرجوع)`,
              done: R`اخترت اتنين فالاتنين ظهروا، والكتابة مبترسمش [[App]] ولا مرة.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'

const options = ['النضافة', 'الدقة', 'المعاملة']

export default function App() {
  const [answer, setAnswer] = useState(null)

  return (
    <main>
      <form>
        <button>ابعت</button>
      </form>
      {answer !== null && <p id="out">عجبه: …</p>}
    </main>
  )
}`,
                checks: [
                  { say: R`٣ checkboxes باسم [[liked]]، وكل واحد عنده label، و textarea باسم [[note]]`, run: R`const all = $$('input[type=checkbox][name=liked]'); return all.length === 3 && all.every(c => c.labels.length > 0 && c.labels[0].textContent.trim() !== '') && !!$('textarea[name=note]')` },
                  { say: R`علّمت الأولى والتالتة وكتبت رأيك: الاتنين والرأي ظهروا، والتانية لأ`, run: R`const all = $$('input[name=liked]'); if (all.length < 3 || !$('textarea')) return false; await click(all[0]); await click(all[2]); await type('textarea', 'شكرًا ليكم'); await click('button'); await wait(30); const t = $('#out') ? text('#out') : ''; return t.includes('النضافة') && t.includes('المعاملة') && !t.includes('الدقة') && t.includes('شكرًا ليكم')` },
                  { say: R`من غير ولا اختيار: «ولا حاجة»`, run: R`if (!$('textarea')) return false; await type('textarea', 'عادي'); await click('button'); await wait(30); return !!$('#out') && text('#out').includes('ولا حاجة') && text('#out').includes('عادي')` },
                  { say: R`بعد الإرسال الفورم فاضي ومفيش حاجة متعلّمة`, run: R`const all = $$('input[name=liked]'); if (all.length < 3 || !$('textarea')) return false; await click(all[1]); await type('textarea', 'تمام'); await click('button'); await wait(30); return !!$('#out') && $('textarea').value === '' && $$('input[name=liked]').every(c => !c.checked)` },
                  { say: R`الكتابة والاختيار من غير ولا رسمة لـ [[App]]`, run: R`const all = $$('input[name=liked]'); if (all.length < 3 || !$('textarea')) return false; const before = renders('App'); await type('textarea', 'كلام'); await click(all[0]); return renders('App') === before` }
                ],
                bad: [
                  { why: "Object.fromEntries: آخر اختيار بس اللي بيوصل", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setAnswer(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" value={o} /> {o}</label>)}<textarea name="note" /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked ?? 'ولا حاجة'}. {answer.note}</p>}</main>
}` },
                  { why: "من غير value: كلهم بيوصلوا on", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setAnswer({ liked: d.getAll('liked'), note: d.get('note') }); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" /> {o}</label>)}<textarea name="note" /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked.join('، ') || 'ولا حاجة'}. {answer.note}</p>}</main>
}` },
                  { why: "الملحوظة state: رسمة مع كل حرف", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  const [note, setNote] = useState('')
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setAnswer({ liked: d.getAll('liked'), note }); setNote(''); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" value={o} /> {o}</label>)}<textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked.join('، ') || 'ولا حاجة'}. {answer.note}</p>}</main>
}` },
                  { why: "array فاضية بتتحسب آه: «ولا حاجة» مبتظهرش", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setAnswer({ liked: d.getAll('liked'), note: d.get('note') }); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" value={o} /> {o}</label>)}<textarea name="note" /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked ? answer.liked.join('، ') : 'ولا حاجة'}. {answer.note}</p>}</main>
}` }
                ],
                also: [R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [line, setLine] = useState(null)
  return (
    <main>
      <form onSubmit={e => {
        e.preventDefault()
        const form = e.currentTarget, data = new FormData(form), picked = data.getAll('liked')
        setLine('عجبه: ' + (picked.length === 0 ? 'ولا حاجة' : picked.join('، ')) + ' / ' + data.get('note'))
        form.reset()
      }}>
        {options.map((o, i) => <p key={o}><input id={'o' + i} type="checkbox" name="liked" value={o} /><label htmlFor={'o' + i}>{o}</label></p>)}
        <textarea name="note" />
        <button type="submit">ابعت</button>
      </form>
      {line && <p id="out">{line}</p>}
    </main>
  )
}`] },
              sol: R`~~~react 260 App.jsx
import { useState } from 'react'

const options = ['النضافة', 'الدقة', 'المعاملة']

export default function App() {
  const [answer, setAnswer] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setAnswer({ liked: data.getAll('liked'), note: data.get('note') })
    form.reset()
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p>
          {options.map(o => (
            <label key={o}><input type="checkbox" name="liked" value={o} /> {o} </label>
          ))}
        </p>
        <p><label>رأيك <textarea name="note" /></label></p>
        <button>ابعت</button>
      </form>
      {answer !== null && <p id="out">عجبه: {answer.liked.join('، ') || 'ولا حاجة'}. {answer.note}</p>}
    </main>
  )
}
~~~

- الـ state هنا للإجابة **بعد** الإرسال، مش للخانات.
- [[getAll('liked')]] بترجّع array بكل المتعلّم. [[Object.fromEntries]] كانت هتسيب آخر واحد بس.
- [[value={o}]] على كل checkbox. من غيرها كلهم بيوصلوا [["on"]].
- مفيش اختيار يعني array فاضية، ودي بتتحسب «آه». [[join]] عليها بترجّع نص فاضي، والفاضي «لأ»، فـ [[||]] بتكمّل بـ «ولا حاجة».` },
            { lvl: "تطبيق", t: R`**السيرفر بطيء، وبيغلط:** [[sendNote]] بتاخد ٣٠٠ms، وبترفض أول مرة. الشاشة بتقول «جرّب تاني» حتى لما الملحوظة توصل، والخانة مبتفضاش، وضغطتين ورا بعض بيبعتوا مرتين. صلّح التلاتة، ولو الإرسال فشل فعلًا الكلام ميضيعش. (من قسم ١، ودرس «try و catch و finally» في كورس JavaScript)`,
              done: R`أول إرسال: رسالة والكلام مكانه. التاني: «وصلت» والخانة فاضية. والزرار مقفول طول ما بيبعت.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'
import { sendNote } from './server'

export default function App() {
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const note = new FormData(e.currentTarget).get('note')
    try {
      await sendNote(note)
      e.currentTarget.reset()
      setMessage('وصلت')
    } catch {
      setMessage('النت قطع. جرّب تاني')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>ملحوظة <textarea name="note" required /></label></p>
      <button>ابعت</button>
      <p role="status">{message}</p>
    </form>
  )
}
//// server.js
export const inbox = []
export let calls = 0

export function sendNote(note) {
  calls += 1
  const isFirst = calls === 1
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFirst) return reject(new Error('offline'))
      inbox.push(note)
      resolve()
    }, 300)
  })
}`,
                checks: [
                  { say: R`أول إرسال فشل: «جرّب تاني»، والكلام لسه في الخانة`, run: R`if (!$('textarea')) return false; await type('textarea', 'حساسية بنج'); await click('button'); return await until(() => text('[role=status]').includes('جرّب تاني')) && $('textarea').value === 'حساسية بنج'` },
                  { say: R`التاني وصل: «وصلت»، والخانة فضيت، والكلام عند السيرفر`, run: R`if (!$('textarea')) return false; await type('textarea', 'حساسية بنج'); await click('button'); await until(() => text('[role=status]').includes('جرّب تاني')); await click('button'); const ok = await until(() => text('[role=status]').includes('وصلت')); await wait(30); return ok && $('textarea').value === '' && exports('server').inbox.join() === 'حساسية بنج'` },
                  { say: R`٣ ضغطات ورا بعض: إرسال واحد، والزرار بيرجع يشتغل بعده`, run: R`if (!$('textarea')) return false; await type('textarea', 'كلام'); await click('button'); await click('button'); await click('button'); if (exports('server').calls !== 1) return false; await until(() => text('[role=status]').includes('جرّب تاني')); await wait(30); return !!$('button') && !$('button').disabled` },
                  { say: R`بعد إرسال نجح مفيش «جرّب تاني»، والملحوظة عند السيرفر مرة واحدة`, run: R`if (!$('textarea')) return false; await type('textarea', 'كلام'); await click('button'); await until(() => text('[role=status]').includes('جرّب تاني')); await click('button'); await wait(450); return !text('[role=status]').includes('جرّب') && exports('server').inbox.length === 1 && errors('event').length === 0` }
                ],
                bad: [
                  { why: "reset قبل await: الفشل بيضيّع الكلام", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget, note = new FormData(form).get('note')
    form.reset()
    setIsSending(true)
    try { await sendNote(note); setMessage('وصلت') } catch { setMessage('النت قطع. جرّب تاني') }
    setIsSending(false)
  }
  return <form onSubmit={handleSubmit}><textarea name="note" /><button disabled={isSending}>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` },
                  { why: "الفورم اتحفظ، والزرار مفتوح: ٣ إرسالات", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    try { await sendNote(new FormData(form).get('note')); form.reset(); setMessage('وصلت') } catch { setMessage('النت قطع. جرّب تاني') }
  }
  return <form onSubmit={handleSubmit}><textarea name="note" /><button>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` },
                  { why: "الزرار بيرجع يشتغل بعد النجاح بس: بعد الفشل بيفضل مقفول", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setIsSending(true)
    try { await sendNote(new FormData(form).get('note')); form.reset(); setMessage('وصلت'); setIsSending(false) } catch { setMessage('النت قطع. جرّب تاني') }
  }
  return <form onSubmit={handleSubmit}><textarea name="note" /><button disabled={isSending}>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` },
                  { why: "disabled على الـ textarea قبل ما القيمة تتقري: بيوصل null", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setIsSending(true)
    await null
    try { await sendNote(new FormData(form).get('note')); form.reset(); setMessage('وصلت') } catch { setMessage('النت قطع. جرّب تاني') }
    setIsSending(false)
  }
  return <form onSubmit={handleSubmit}><textarea name="note" disabled={isSending} /><button disabled={isSending}>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` }
                ],
                also: [R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [status, setStatus] = useState('idle')
  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.target, note = new FormData(form).get('note')
    setStatus('sending')
    try { await sendNote(note); setStatus('sent'); form.reset() } catch { setStatus('failed') }
  }
  const words = { idle: '', sending: 'بنبعت…', sent: 'وصلت', failed: 'النت قطع. جرّب تاني' }
  return <form onSubmit={handleSubmit}><textarea name="note" readOnly={status === 'sending'} /><button>ابعت</button><p role="status">{words[status]}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }`] },
              sol: R`~~~react 180 App.jsx
import { useState } from 'react'
import { sendNote } from './server'

export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const note = new FormData(form).get('note')
    setIsSending(true)
    try {
      await sendNote(note)
      form.reset()
      setMessage('وصلت')
    } catch {
      setMessage('النت قطع. جرّب تاني')
    }
    setIsSending(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>ملحوظة <textarea name="note" required /></label></p>
      <button disabled={isSending}>{isSending ? 'بنبعت…' : 'ابعت'}</button>
      <p role="status">{message}</p>
    </form>
  )
}
//// server.js
export const inbox = []
export let calls = 0

export function sendNote(note) {
  calls += 1
  const isFirst = calls === 1
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFirst) return reject(new Error('offline'))
      inbox.push(note)
      resolve()
    }, 300)
  })
}
~~~

- الباج الأصلي أخبث من شكله: الإرسال **نجح**، وبعده [[e.currentTarget.reset()]] رمت TypeError، والـ [[catch]] بلعه وقال «جرّب تاني». فالمستخدم بعت نفس الملحوظة تاني.
- [[form.reset()]] بعد [[await]]: لو فشل، السطر مبيتنفذش والكلام بيفضل.
- [[setIsSending(false)]] برّه [[try]]، فالزرار بيرجع في الحالتين.
- [[disabled]] على الزرار بيوقف Enter كمان: المتصفح مبيبعتش بزرار مقفول.` },
            { lvl: "تحدي", t: R`**ارجع لآخر حفظ:** إعدادات الفرع بتبدأ من [[saved]]. «احفظ» بيحدّث [[saved]] (والسطر اللي تحت)، و«ارجع للمحفوظ» بيرجّع الخانات **لآخر حفظ**، مش لأول مرة. من غير [[value]] ولا [[onChange]]، ومن غير state للخانات. وكل رجوع يكتب «رجعت» في الـ Console. (من قسم ٢ و ٣)`,
              done: R`غيّرت وحفظت، وغيّرت تاني ورجعت: طلع اللي اتحفظ، مش القيمة الأصلية.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })

  return (
    <form>
      <p><label>تليفون الفرع <input id="phone" name="phone" /></label></p>
      <p><label><input id="sms" type="checkbox" name="sms" /> رسالة قبل الدور</label></p>
      <button id="save">احفظ</button>{' '}
      <button id="back">ارجع للمحفوظ</button>
      <p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p>
    </form>
  )
}`,
                checks: [
                  { say: R`الخانتين بيبدأوا من المحفوظ، وبيتغيروا عادي`, run: R`if (!$('#phone') || !$('#sms')) return false; const first = $('#phone').value === '0100 000 0009' && $('#sms').checked; await type('#phone', '0111'); await click('#sms'); return first && $('#phone').value === '0111' && !$('#sms').checked` },
                  { say: R`«احفظ» بيحدّث السطر، والمكتوب بيفضل في الخانة`, run: R`if (!$('#phone') || !$('#save') || !$('#out')) return false; await type('#phone', '0111 1'); await click('#sms'); await click('#save'); await wait(30); return text('#out').includes('0111 1') && text('#out').includes('من غير رسالة') && $('#phone').value === '0111 1' && !$('#sms').checked` },
                  { say: R`غيّرت من غير حفظ ورجعت: الأصل. و«رجعت» في الـ Console`, run: R`if (!$('#phone') || !$('#back')) return false; await type('#phone', '0122'); await click('#sms'); await click('#back'); await wait(30); return $('#phone').value === '0100 000 0009' && $('#sms').checked && logs().filter(l => l.includes('رجعت')).length === 1 && text('#out').includes('0100 000 0009')` },
                  { say: R`حفظت، وغيّرت، ورجعت: **آخر حفظ**`, run: R`if (!$('#phone') || !$('#save') || !$('#back')) return false; await type('#phone', '0111 1'); await click('#sms'); await click('#save'); await wait(30); await type('#phone', '0122'); await click('#sms'); await click('#back'); await wait(30); return $('#phone').value === '0111 1' && !$('#sms').checked` },
                  { say: R`الكتابة من غير ولا رسمة، والـ Console من غير أحمر`, run: R`if (!$('#phone') || $('#phone').value === '') return false; const before = renders('App'); await type('#phone', '0155'); return renders('App') === before && logs('error').length === 0` }
                ],
                bad: [
                  { why: "القيمة الأولى مكتوبة بالإيد: الرجوع لأول مرة، مش لآخر حفظ", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setSaved({ phone: d.get('phone'), sms: d.has('sms') }) }
  return <form onSubmit={handleSubmit} onReset={() => console.log('رجعت')}><input id="phone" name="phone" defaultValue="0100 000 0009" /><input id="sms" type="checkbox" name="sms" defaultChecked /><button id="save">احفظ</button><button id="back" type="reset">ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` },
                  { why: "d.get('sms') بترجّع on أو null، و fromEntries بتسيبها ناقصة: القراية صح والـ checkbox من غير defaultChecked", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  function handleSubmit(e) { e.preventDefault(); setSaved(Object.fromEntries(new FormData(e.currentTarget))) }
  return <form onSubmit={handleSubmit} onReset={() => console.log('رجعت')}><input id="phone" name="phone" defaultValue={saved.phone} /><input id="sms" type="checkbox" name="sms" /><button id="save">احفظ</button><button id="back" type="reset">ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` },
                  { why: "controlled: شغال، وبيرسم مع كل حرف", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  const [form, setForm] = useState(saved)
  return <form onSubmit={e => { e.preventDefault(); setSaved(form) }}><input id="phone" name="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /><input id="sms" type="checkbox" checked={form.sms} onChange={e => setForm({ ...form, sms: e.target.checked })} /><button id="save">احفظ</button><button id="back" type="button" onClick={() => { console.log('رجعت'); setForm(saved) }}>ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` },
                  { why: "«ارجع» من غير type: بيحفظ بدل ما يرجّع", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setSaved({ phone: d.get('phone'), sms: d.has('sms') }) }
  return <form onSubmit={handleSubmit}><input id="phone" name="phone" defaultValue={saved.phone} /><input id="sms" type="checkbox" name="sms" defaultChecked={saved.sms} /><button id="save">احفظ</button><button id="back" onClick={() => console.log('رجعت')}>ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  const save = e => { e.preventDefault(); const f = e.target; setSaved({ phone: f.phone.value, sms: f.sms.checked }) }
  return <form onSubmit={save}><input id="phone" name="phone" defaultValue={saved.phone} /><input id="sms" type="checkbox" name="sms" defaultChecked={saved.sms} /><button id="save" type="submit">احفظ</button><button id="back" type="button" onClick={e => { e.currentTarget.form.reset(); console.log('رجعت') }}>ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })

  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setSaved({ phone: data.get('phone'), sms: data.has('sms') })
  }

  return (
    <form onSubmit={handleSubmit} onReset={() => console.log('رجعت')}>
      <p><label>تليفون الفرع <input id="phone" name="phone" defaultValue={saved.phone} /></label></p>
      <p><label><input id="sms" type="checkbox" name="sms" defaultChecked={saved.sms} /> رسالة قبل الدور</label></p>
      <button id="save">احفظ</button>{' '}
      <button id="back" type="reset">ارجع للمحفوظ</button>
      <p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p>
    </form>
  )
}
~~~

- الحفظ غيّر [[saved]]، فـ [[defaultValue]] اتغيرت. الخانة متلمستش، ونقطة الرجوع اتحركت معاها. ده اللي «ارجع» محتاجه بالظبط.
- الـ checkbox المقفول مبيوصلش، فـ [[data.has('sms')]] بترجّع آه أو لأ من غير حسابات.
- كل ده بـ state واحدة، وهي المحفوظ. الخانات عند المتصفح.` }
          ],
          sol: R`من غير [[name]] الملحوظة اختفت من الـ object، والخانة شكلها سليم على الشاشة. و«عادي» من غير [[type="button"]] طبع سطرين: «ضغطة وبس» وبعدها «الفورم اتبعت»، لأنه بقى زرار إرسال.`,
          ref: [{ t: "React: Reading the input values when submitting a form", url: "https://react.dev/reference/react-dom/components/input#reading-the-input-values-when-submitting-a-form" }, { t: "React: <form>, submission with an event handler", url: "https://react.dev/reference/react-dom/components/form#handle-form-submission-with-an-event-handler" }, { t: "React: Common props (onReset)", url: "https://react.dev/reference/react-dom/components/common" }, { t: "MDN: FormData", url: "https://developer.mozilla.org/en-US/docs/Web/API/FormData" }]
        },
        {
          cmd: "controlled ولا uncontrolled؟",
          title: "الفرق بين controlled و uncontrolled components، وتختار إمتى؟",
          learn: R`تسأل سؤال واحد قدام كل خانة: الشاشة محتاجة القيمة إمتى؟ وتخلط الطريقتين في فورم واحد عن قصد، وتصفّر كل نوع بطريقته، وتتعامل مع خانة الملف.`,
          out: R`فورم فيه خانة بتعدّ حروفها، والباقي من غير ولا رسمة، وبيفضى كله بزرار واحد.`,
          pre: [{ to: "react/controlled input", why: R`الطريقة الأولى` }, { to: "react/uncontrolled و FormData", why: R`الطريقة التانية` }, { to: "react/reconciliation", why: R`[[key]] جديدة بتعمل عنصر جديد` }],
          desc: R`Controlled يعني قيمة الخانة في الـ state، و React بتكتبها. Uncontrolled يعني المتصفح ماسكها، وانت بتقراها لما تحتاجها. الاتنين صح، والاختيار لكل خانة لوحدها. الدرس ده بيقارنهم على نفس الشغلانة: التصفير، وعدد الرسمات، والملفات. وده كمان سؤال مقابلات ثابت.`,
          example: R`<input name="phone" defaultValue={saved.phone} />
<textarea name="note" value={note} onChange={e => setNote(e.target.value)} />
<input name="photo" type="file" />`,
          try: R`في صندوق قسم ٣ امسح [[setNote('')]] من [[handleSubmit]]، واكتب ملحوظة واحجز: إيه اللي فضي وإيه اللي فضل؟`,
          flag: "script",
          deep: {
            why: R`السؤال بيبان إنه عن الأداء، وهو عن مكان الحقيقة: لو القيمة في مكانين، حد فيهم هيبقى قديم.`,
            how: R`خانة ليها [[value]]: React بتكتب الـ state جواها مع كل رسمة. وخانة من غيرها: React بتحط [[defaultValue]] مرة لما تعملها، وتسيبها.`,
            when: R`في المقابلة ابدأ بالسؤال «الشاشة محتاجة القيمة إمتى؟»، وبعده مثال لكل ناحية، وبعده خانة الملف. لو سألوك «ليه react-hook-form رسماتها أقل؟»: لأن خاناتها uncontrolled في الأصل.`,
            mistakes: R`«uncontrolled غلط» أو «controlled بطيء دايمًا»: الجملتين غلط (قسم ١ و ٢). ونسخة من [[defaultValue]] مستني تتحرك لوحدها (المشكلة). وخانة ملف بـ [[value]] من الـ state (قسم ٤).`
          },
          teach: R`## المشكلة: زرار «صفّر» سمّع في خانة، وساب التانية

الأب عنده زرار بيفضّي كل حاجة. اكتب أي اسم في التلات خانات، ودوس «صفّر»:

~~~react 220 اكتب في التلاتة وصفّر App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('سلمى')
  const [first, setFirst] = useState('سلمى')
  const [round, setRound] = useState(0)

  function reset() {
    setName('')
    setFirst('')
    setRound(round + 1)
  }

  return (
    <main>
      <p><label>controlled <input value={name} onChange={e => setName(e.target.value)} /></label></p>
      <p><label>uncontrolled <input defaultValue={first} /></label></p>
      <p><label>uncontrolled و key <input key={round} defaultValue={first} /></label></p>
      <button onClick={reset}>صفّر</button>
    </main>
  )
}
~~~

الأولى فضيت، والتالتة فضيت، والتانية **لسه فيها كلامك**. الـ state الأولانية هي الخانة نفسها. أما [[defaultValue]] فقيمة أولى، والخانة التانية عدّت المرحلة دي. التالتة اتصفّرت لأن [[key]] جديدة يعني خانة جديدة، والجديدة بتبدأ من [[defaultValue]].

---

## ١. السؤال: الشاشة محتاجة القيمة إمتى؟

| الشاشة محتاجاها | مثال | اختار |
|---|---|---|
| **مع كل حرف** | عدّاد حروف، بحث بيفلتر، زرار بيفتح لما تكمّل | controlled |
| **وخانة بتغيّر خانة** | الفرع بيحدد الدكاترة | controlled للي بيأثر |
| **وقت الإرسال بس** | تواصل، دخول، إعدادات | uncontrolled |
| **ملف** | صورة الأشعة | uncontrolled، وملوش غيره |

الطريقة صفة **للخانة**، مش للفورم. اسأل عن كل خانة لوحدها.

---

## ٢. التمن: ١٠ حروف بكام رسمة؟

تحت فيه طريقة تالتة: خانة controlled، بس الـ state بتاعتها في component صغير لوحدها. اكتب ١٠ حروف في كل واحدة وراقب مين بيترسم:

~~~react 210 ١٠ حروف في كل خانة App.jsx
import { useState } from 'react'

const names = Array.from({ length: 200 }, (_, i) => 'حجز ' + (i + 1))

function NoteField() {
  const [note, setNote] = useState('')
  console.log('رسمة: NoteField بس')
  return <input placeholder="في component لوحدها" value={note} onChange={e => setNote(e.target.value)} />
}

export default function App() {
  const [note, setNote] = useState('')
  console.log('رسمة: App والـ 200 سطر')
  return (
    <main>
      <p><input placeholder="controlled في App" value={note} onChange={e => setNote(e.target.value)} /></p>
      <p><NoteField /></p>
      <p><input placeholder="uncontrolled" name="note" /></p>
      <details><summary>الحجوزات</summary>{names.map(n => <p key={n}>{n}</p>)}</details>
    </main>
  )
}
~~~

| الخانة | رسمات لـ ١٠ حروف | اللي بيترسم |
|---|---|---|
| controlled في [[App]] | 10 | الشاشة كلها |
| controlled في component صغير | 10 | الخانة بس |
| uncontrolled | 0 | ولا حاجة |

في فورم عادي، العشر رسمات دول محدش بيحس بيهم. التمن بيبان لما الـ state تكون فوق شاشة تقيلة، وساعتها **انقل الـ state لتحت** قبل ما تغيّر الطريقة.

---

## ٣. الاتنين في نفس الفورم

الملحوظة ليها عدّاد، فهي controlled. الاسم والموبايل محدش محتاجهم قبل الإرسال، فسيبهم للمتصفح:

~~~react 270 املا واحجز App.jsx
import { useState } from 'react'

const MAX = 40

export default function App() {
  const [note, setNote] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    console.log(JSON.stringify(Object.fromEntries(new FormData(form))))
    form.reset()
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" required /></label></p>
      <p><label>الموبايل <input name="phone" type="tel" /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>{note.length} من {MAX}</p>
      <button disabled={note.length > MAX}>احجز</button>
    </form>
  )
}
~~~

~~~text الـ Console
{"name":"كريم","phone":"0100","note":"تليفون الصبح"}
~~~

- الخانة الـ controlled اللي ليها [[name]] بتوصل في [[FormData]] زي أخواتها: القيمة في الـ DOM برضه.
- **التصفير نصين:** [[form.reset()]] للي عند المتصفح، و [[setNote('')]] للي عندك. انسى واحد، ونص الفورم هيفضل مليان.
- اللي ممنوع هو الخلط على **نفس الخانة**: [[value]] و [[defaultValue]] سوا، أو تبدأ من غير قيمة وبعدين تاخد واحدة.

---

## ٤. الملف: uncontrolled وبس

اختار أي صورة، وبعدها دوس «شيله»:

~~~react 200 اختار ملف وشيله App.jsx
import { useState } from 'react'

export default function App() {
  const [file, setFile] = useState(null)
  return (
    <form onReset={() => setFile(null)}>
      <p><label>الأشعة <input type="file" name="photo" onChange={e => {
        console.log(e.target.value)
        setFile(e.target.files[0] ?? null)
      }} /></label></p>
      <p>{file ? file.name + '، ' + Math.ceil(file.size / 1024) + 'KB' : 'مفيش ملف'}</p>
      <button type="reset">شيله</button>
    </form>
  )
}
~~~

~~~text الـ Console
C:\fakepath\xray.png
~~~

[[e.target.value]] مسار مزيّف: المتصفح مش هيقول للموقع الملف فين على جهازك. الملف نفسه في [[e.target.files]]. ومحدش يقدر يحط فيها قيمة من الكود، لأن موقع يكتب المسار ويبعت الفورم هيسرق ملفات. لو كتبت [[value={file.name}]]:

~~~text الـ Console
Failed to set the 'value' property on 'HTMLInputElement':
This input element accepts a filename, which may only be
programmatically set to the empty string.
~~~

الـ state هنا **نسخة للعرض**، والخانة هي الأصل. عشان كده [[onReset]] بتفضّي النسخة كمان.

---

## الخلاصة

| | controlled | uncontrolled |
|---|---|---|
| **القيمة عند** | الـ state | المتصفح |
| **القيمة الأولى** | [[useState('سلمى')]] | [[defaultValue]] |
| **القراية** | المتغير، في أي وقت | [[FormData]] وقت الإرسال |
| **التصفير** | [[setName('')]] | [[form.reset()]] أو [[key]] جديدة |
| **١٠ حروف** | ١٠ رسمات | صفر |

القراية من خانة uncontrolled قبل الإرسال ليها أداة اسمها ref، ودرسها «useRef».`,
          lines: [
            R`uncontrolled: بتبدأ بالمحفوظ، وبتتقري وقت الإرسال.`,
            R`controlled عشان الشاشة بتعدّ حروفها، و [[name]] بيوصّلها مع الباقي.`,
            R`الملف: المتصفح بس اللي يحط فيه قيمة.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اختار وقول ليه:** ٧ خانات. جنب كل واحدة اكتب controlled أو uncontrolled، وجملة سبب. (من قسم ١ و ٤)

1. إيميل وباسورد في صفحة دخول.
2. خانة بحث فوق جدول الحجوزات، والجدول بيتفلتر وانت بتكتب.
3. باسورد جديد، وتحته شريط «ضعيف، متوسط، قوي».
4. صورة البطاقة.
5. ٩ خانات بيانات العيادة، وزرار «احفظ».
6. كود خصم، وزرار «طبّق» مقفول لحد ما يبقى ٦ حروف.
7. «سبب الإلغاء»، والسبب بيتبعت مع زرار «الغي الحجز».`,
              done: R`كل خانة جنبها سبب بيقول الشاشة محتاجة القيمة إمتى.`,
              sol: R`| الخانة | الاختيار | الشاشة محتاجاها إمتى |
|---|---|---|
| 1 | uncontrolled | وقت الإرسال بس |
| 2 | controlled | مع كل حرف: الجدول بيتغير |
| 3 | controlled | مع كل حرف: الشريط |
| 4 | uncontrolled | ملف، وملوش غيره |
| 5 | uncontrolled | وقت «احفظ»، والقيم الأولى بـ [[defaultValue]] |
| 6 | controlled | مع كل حرف: الزرار |
| 7 | uncontrolled | وقت الضغطة |

- في 1 الـ controlled شغال برضه، ومش غلط. بس هتكتب state و [[onChange]] لقيم محدش بيبص عليها.
- في 6 ممكن تستغنى عن الـ state بـ [[minLength={6}]]، والمتصفح يمنع الإرسال. الفرق إن الزرار هيفضل مفتوح.
- **الغلطة:** تختار للفورم كله. في 5 لو خانة واحدة بقى ليها عدّاد، هي لوحدها اللي بتبقى controlled.` },
            { lvl: "تطبيق", t: R`**خانة واحدة بس تستاهل state:** الفورم ده كله controlled، وكل حرف في أي خانة بيرسم [[App]]. الشاشة محتاجة عدد حروف الملحوظة بس. خلّي الباقي عند المتصفح، والإرسال يفضّي **الأربعة**. (من قسم ٣)`,
              done: R`الكتابة في الاسم والموبايل والفرع من غير رسمات، والعدّاد شغال، وبعد «احجز» الأربعة رجعوا لأولهم والعدّاد 0.`,
              work: { react: true, h: 300, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', phone: '', branch: 'النخيل', note: '' })
  const [last, setLast] = useState(null)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setLast(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" value={form.name} onChange={handleChange} /></label></p>
      <p><label>الموبايل <input name="phone" value={form.phone} onChange={handleChange} /></label></p>
      <p><label>الفرع <input name="branch" value={form.branch} onChange={handleChange} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={form.note} onChange={handleChange} /></label></p>
      <p id="count">{form.note.length} حرف</p>
      <button>احجز</button>
      {last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}
    </form>
  )
}`,
                checks: [
                  { say: R`الكتابة في الاسم والموبايل والفرع من غير ولا رسمة لـ [[App]]`, run: R`const all = ['name', 'phone', 'branch'].map(n => $('[name=' + n + ']')); if (all.some(x => !x)) return false; const before = renders('App'); for (const x of all) await type(x, 'سلمى'); return renders('App') === before && all.every(x => x.value === 'سلمى')` },
                  { say: R`العدّاد بيمشي مع الملحوظة`, run: R`if (!$('[name=note]') || !$('#count')) return false; const first = text('#count').includes('0'); await type('[name=note]', 'بعد 5'); return first && text('#count').includes('5 حرف') && $('[name=note]').value === 'بعد 5'` },
                  { say: R`«احجز» بيوصّل الأربعة`, run: R`if (!$('[name=name]') || !$('[name=note]')) return false; await type('[name=name]', 'منى'); await type('[name=phone]', '0100'); await type('[name=branch]', 'الميدان'); await type('[name=note]', 'الصبح'); await click('button'); await wait(30); const t = $('#last') ? text('#last') : ''; return ['منى', '0100', 'الميدان', 'الصبح'].every(x => t.includes(x))` },
                  { say: R`وبعده الأربعة رجعوا لأولهم: الفرع «النخيل»، والباقي فاضي، والعدّاد 0`, run: R`if (!$('[name=name]') || !$('[name=note]')) return false; await type('[name=name]', 'منى'); await type('[name=phone]', '0100'); await type('[name=branch]', 'الميدان'); await type('[name=note]', 'الصبح'); await click('button'); await wait(30); return !!$('#last') && $('[name=name]').value === '' && $('[name=phone]').value === '' && $('[name=branch]').value === 'النخيل' && $('[name=note]').value === '' && text('#count').startsWith('0 ')` }
                ],
                bad: [
                  { why: "form.reset من غير setNote: الملحوظة فضلت", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset() }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` },
                  { why: "setNote من غير form.reset: الباقي فضل", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); setNote('') }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` },
                  { why: "الملحوظة من غير name: مبتوصلش", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset(); setNote('') }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><textarea value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` },
                  { why: "الفرع بـ value ثابتة: متجمد", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset(); setNote('') }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" value="النخيل" onChange={() => {}} /><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` }
                ],
                also: [R`import { useState } from 'react'
function Note() {
  const [note, setNote] = useState('')
  return <><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p></>
}
export default function App() {
  const [last, setLast] = useState(null)
  const [round, setRound] = useState(0)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); setRound(r => r + 1) }
  return <main><form key={round} onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><Note /><button>احجز</button></form>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</main>
}`] },
              sol: R`~~~react 300 App.jsx
import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setLast(Object.fromEntries(new FormData(form)))
    form.reset()
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p><label>الموبايل <input name="phone" /></label></p>
      <p><label>الفرع <input name="branch" defaultValue="النخيل" /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p id="count">{note.length} حرف</p>
      <button>احجز</button>
      {last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}
    </form>
  )
}
~~~

- الـ state بقت سؤال واحد: «الملحوظة فيها كام حرف؟». و [[handleChange]] راحت خالص.
- [[form.reset()]] بترجّع الفرع لـ «النخيل» لوحدها، لأنه [[defaultValue]].
- **الغلطتين:** تنسى [[setNote('')]] فالملحوظة تفضل، أو تنسى [[form.reset()]] فالتلاتة يفضلوا. فورم مخلوط يعني تصفير مخلوط.
- فيه حل تاني: [[key]] للفورم كله تزيد مع كل حجز، فكله يتعمل من جديد بالـ state اللي جواه.` },
            { lvl: "تطبيق", t: R`**ملف عميل بيوري بيانات غيره:** الموظف بيدوس على اسم العميل، والفورم المفروض يتملي ببياناته. دوس على كريم: الخانات لسه بتاعة سلمى، ولو حفظ هيكتب بياناتها فوقه. صلّحها **من غير** [[value]] ومن غير state زيادة. (من المشكلة)`,
              done: R`كل عميل بيفتح ببياناته، وكلام مكتوب من غير حفظ مبيروحش لعميل تاني، والمحفوظ بيرجع لما ترجعله.`,
              work: { react: true, h: 250, file: "App.jsx",
                start: R`import { useState } from 'react'
import { firstClients } from './clients'

export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c)))
  }

  return (
    <main>
      {clients.map(c => (
        <button key={c.id} className="client" aria-pressed={c.id === id} onClick={() => setId(c.id)}>
          {c.name}
        </button>
      ))}
      <form onSubmit={handleSubmit}>
        <p><label>الموبايل <input name="phone" defaultValue={client.phone} /></label></p>
        <p><label>ملحوظة <input name="note" defaultValue={client.note} /></label></p>
        <button id="save">احفظ</button>
      </form>
    </main>
  )
}
//// clients.js
export const firstClients = [
  { id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' },
  { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' },
  { id: 12, name: 'منى', phone: '0111', note: '' }
]`,
                checks: [
                  { say: R`دوست على كريم: موبايله وملحوظته ظهروا، وبعده منى`, run: R`const b = () => $$('.client'); if (b().length < 3 || !$('[name=phone]')) return false; await click(b()[1]); const a = $('[name=phone]').value === '0111' && $('[name=note]').value === 'حساسية بنج'; await click(b()[2]); return a && $('[name=phone]').value === '0111' && $('[name=note]').value === ''` },
                  { say: R`كتبت لسلمى من غير حفظ ورحت لكريم: كلامها مراحش معاك`, run: R`const b = () => $$('.client'); if (b().length < 3 || !$('[name=note]')) return false; await type('[name=note]', 'كلام سلمى'); await click(b()[1]); return $('[name=note]').value === 'حساسية بنج'` },
                  { say: R`حفظت لكريم ورجعتله: المحفوظ موجود، وسلمى زي ما هي`, run: R`const b = () => $$('.client'); if (b().length < 3 || !$('#save')) return false; await click(b()[1]); await type('[name=phone]', '0155'); await click('#save'); await wait(20); await click(b()[0]); const s = $('[name=phone]').value === '0100'; await click(b()[1]); return s && $('[name=phone]').value === '0155'` },
                  { say: R`الكتابة من غير ولا رسمة، والخانة مبتتعملش من جديد وانت بتكتب`, run: R`const el = $('[name=phone]'); if (!el || $$('.client').length < 3) return false; await click($$('.client')[1]); const now = $('[name=phone]'), before = renders('App'); await type(now, '01'); return renders('App') === before && $('[name=phone]') === now && now.value === '01'` }
                ],
                bad: [
                  { why: "key على خانة واحدة: التانية لسه بتاعة سلمى", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c))) }
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<form onSubmit={handleSubmit}><input key={id} name="phone" defaultValue={client.phone} /><input name="note" defaultValue={client.note} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` },
                  { why: "نسخة state للخانات: شغالة، وبترسم مع كل حرف", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const [form, setForm] = useState(clients[0])
  function pick(c) { setId(c.id); setForm(c) }
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => pick(c)}>{c.name}</button>)}<form onSubmit={e => { e.preventDefault(); setClients(clients.map(c => (c.id === id ? form : c))) }}><input name="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /><input name="note" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` },
                  { why: "الـ key هي الموبايل: كريم ومنى نفس الرقم، فالفورم متغيرش", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c))) }
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<form key={client.phone} onSubmit={handleSubmit}><input name="phone" defaultValue={client.phone} /><input name="note" defaultValue={client.note} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` },
                  { why: "value من client من غير onChange: الخانة متجمدة", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<form onSubmit={e => { e.preventDefault(); setClients(clients) }}><input name="phone" value={client.phone} /><input name="note" value={client.note} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` }
                ],
                also: [R`import { useState } from 'react'
import { firstClients } from './clients'
function ClientForm({ client, onSave }) {
  return <form onSubmit={e => { e.preventDefault(); onSave(Object.fromEntries(new FormData(e.target))) }}><input name="phone" defaultValue={client.phone} /><input name="note" defaultValue={client.note} /><button id="save">احفظ</button></form>
}
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<ClientForm key={'c' + id} client={clients.find(c => c.id === id)} onSave={data => setClients(old => old.map(c => (c.id === id ? { ...c, ...data } : c)))} /></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]`] },
              sol: R`~~~react 250 App.jsx
import { useState } from 'react'
import { firstClients } from './clients'

export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c)))
  }

  return (
    <main>
      {clients.map(c => (
        <button key={c.id} className="client" aria-pressed={c.id === id} onClick={() => setId(c.id)}>
          {c.name}
        </button>
      ))}
      <form key={id} onSubmit={handleSubmit}>
        <p><label>الموبايل <input name="phone" defaultValue={client.phone} /></label></p>
        <p><label>ملحوظة <input name="note" defaultValue={client.note} /></label></p>
        <button id="save">احفظ</button>
      </form>
    </main>
  )
}
//// clients.js
export const firstClients = [
  { id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' },
  { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' },
  { id: 12, name: 'منى', phone: '0111', note: '' }
]
~~~

- التصليح كلمة واحدة: [[key={id}]] على الفورم. عميل جديد يعني فورم جديد، وكل خانة بتبدأ من [[defaultValue]] بتاعته.
- الـ [[key]] هنا هوية: «الفورم ده بتاع مين؟». [[id]] مبيتغيرش بالحفظ، فالخانات مبتتعملش من جديد وانت شغال.
- **الغلطة:** [[key={client.phone}]]. كريم ومنى أخوات بنفس الرقم، فالفورم مش هيتغير بينهم، وملحوظة كريم هتفضل لمنى.
- التمن: الكلام اللي متحفظش بيضيع لما تبدّل. لو ده يضايق، اسأل قبل ما تبدّل.` },
            { lvl: "تحدي", t: R`**«شيله» مبيشيلش:** خانة ملف بتوري اسمه. «شيله» بيمسح الاسم من الشاشة، والملف لسه في الخانة وبيتبعت. وملف فوق 100KB المفروض يترفض برسالة فيها «كبير» ومن غير ما يفضل في الخانة. صلّح الاتنين. (من قسم ٤)

الشرط بيحط في الخانة ملف متجهز. انت جرّب بصورة من عندك.`,
              done: R`شيلت الملف وبعت: «مفيش ملف». وملف كبير بيطلع رسالته، والخانة فاضية. وبعده ملف صغير بيتقبل والرسالة بتروح.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [file, setFile] = useState(null)
  const [sent, setSent] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const photo = new FormData(e.currentTarget).get('photo')
    setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الأشعة <input type="file" name="photo" onChange={e => setFile(e.target.files[0])} /></label></p>
      {file && (
        <p id="picked">
          {file.name} <button type="button" id="remove" onClick={() => setFile(null)}>شيله</button>
        </p>
      )}
      <p role="alert"></p>
      <button id="send">ابعت</button>
      <p id="sent">{sent}</p>
    </form>
  )
}`,
                checks: [
                  { say: R`ملف صغير: اسمه بيظهر، وبيتبعت`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]') || !$('#send')) return false; await put('xray.png', 2000); const a = $('#picked') && text('#picked').includes('xray.png'); await click('#send'); await wait(30); return !!a && text('#sent').includes('xray.png')` },
                  { say: R`«شيله»: الاسم راح، والخانة نفسها فضيت، والإرسال بيقول «مفيش ملف»`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]') || !$('#send')) return false; await put('xray.png', 2000); if (!$('#remove')) return false; await click('#remove'); await wait(30); const gone = !document.body.textContent.includes('xray.png') && $('input[type=file]').files.length === 0; await click('#send'); await wait(30); return gone && text('#sent').includes('مفيش ملف')` },
                  { say: R`ملف 101KB: رسالة فيها «كبير»، ومفيش اسم، والخانة فاضية. و 100KB بالظبط بيعدّي`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]')) return false; await put('big.png', 101 * 1024); const no = !!$('[role=alert]') && text('[role=alert]').includes('كبير') && !$('#picked') && $('input[type=file]').files.length === 0; await put('edge.png', 100 * 1024); return no && !!$('#picked') && text('#picked').includes('edge.png')` },
                  { say: R`بعد الرفض اخترت ملف صغير: اتقبل، والرسالة راحت`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]')) return false; await put('big.png', 300 * 1024); await put('ok.png', 500); return !!$('#picked') && text('#picked').includes('ok.png') && !document.body.textContent.includes('كبير') && $('input[type=file]').files.length === 1` }
                ],
                bad: [
                  { why: "الرسالة طلعت والملف لسه في الخانة", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState(''), [round, setRound] = useState(0)
  function pick(e) { const f = e.target.files[0]; if (f.size > 100 * 1024) { setError('الملف كبير'); setFile(null); return } setError(''); setFile(f) }
  function handleSubmit(e) { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }
  return <form onSubmit={handleSubmit}><input key={round} type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={() => { setFile(null); setRound(round + 1) }}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` },
                  { why: "الإرسال بيبص على الـ state: الرسالة صح، والخانة لسه فيها الملف", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState('')
  function pick(e) { const f = e.target.files[0]; if (f.size > 100 * 1024) { setError('الملف كبير'); setFile(null); e.target.value = ''; return } setError(''); setFile(f) }
  return <form onSubmit={e => { e.preventDefault(); setSent(file ? 'اتبعت: ' + file.name : 'مفيش ملف') }}><input type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={() => setFile(null)}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` },
                  { why: "الرسالة مبتروحش بعد ملف سليم", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState(''), [round, setRound] = useState(0)
  function clear() { setFile(null); setRound(r => r + 1) }
  function pick(e) { const f = e.target.files[0]; if (f.size > 100 * 1024) { setError('الملف كبير'); clear(); return } setFile(f) }
  function handleSubmit(e) { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }
  return <form onSubmit={handleSubmit}><input key={round} type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={clear}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` },
                  { why: "الحد بـ 1000 مش 1024: ملف 100KB اترفض", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState(''), [round, setRound] = useState(0)
  function clear() { setFile(null); setRound(r => r + 1) }
  function pick(e) { const f = e.target.files[0]; if (f.size > 100000) { setError('الملف كبير'); clear(); return } setError(''); setFile(f) }
  function handleSubmit(e) { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }
  return <form onSubmit={handleSubmit}><input key={round} type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={clear}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState('')
  function pick(e) {
    const f = e.target.files[0]
    setError('')
    if (f && f.size > 100 * 1024) { setError('الملف كبير'); e.target.value = ''; setFile(null) } else setFile(f)
  }
  return <form onReset={() => setFile(null)} onSubmit={e => { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }}><input type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="reset" id="remove">شيله</button></p>}{error && <p role="alert">{error}</p>}<button id="send">ابعت</button><p id="sent">{sent}</p></form>
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

const MAX = 100 * 1024

export default function App() {
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')
  const [round, setRound] = useState(0)

  function clear() {
    setFile(null)
    setRound(round + 1)
  }

  function handlePick(e) {
    const picked = e.target.files[0]
    if (picked && picked.size > MAX) {
      setError('الملف كبير: آخره 100KB')
      clear()
      return
    }
    setError('')
    setFile(picked ?? null)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const photo = new FormData(e.currentTarget).get('photo')
    setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الأشعة <input key={round} type="file" name="photo" onChange={handlePick} /></label></p>
      {file && (
        <p id="picked">
          {file.name} <button type="button" id="remove" onClick={clear}>شيله</button>
        </p>
      )}
      <p role="alert">{error}</p>
      <button id="send">ابعت</button>
      <p id="sent">{sent}</p>
    </form>
  )
}
~~~

- الخانة هي الأصل، والـ [[file]] نسخة للعرض. «شيله» كان بيمسح النسخة بس.
- [[key={round}]] بتجيب خانة ملف جديدة فاضية، من غير ما تلمس باقي الفورم. [[form.reset()]] كانت هتفضّي الاسم والموبايل معاها.
- [[e.target.value = '']] جوه الـ handler حل سليم برضه: الفاضي هو القيمة الوحيدة المسموح بيها.
- [[picked ?? null]]: لو فتح نافذة الاختيار وقفلها، ممكن [[files]] تبقى فاضية.
- فورم من غير ملف بيوصّل ملف حجمه 0، مش [[null]]. عشان كده السؤال عن [[size]].
- الفحص ده راحة للمستخدم. السيرفر لازم يفحص الحجم تاني.` }
          ],
          sol: R`الاسم والموبايل فضيوا، والملحوظة فضلت: [[form.reset()]] مسحت اللي عند المتصفح، والـ state لسه فيها الكلام، وهي اللي بتقول الخانة دي فيها إيه.`,
          ref: [{ t: "React: <input>, controlling an input with a state variable", url: "https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable" }, { t: "React: Sharing state, controlled and uncontrolled components", url: "https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components" }, { t: "React: Resetting state with a key", url: "https://react.dev/learn/preserving-and-resetting-state#resetting-a-form-with-a-key" }, { t: "MDN: <input type=\"file\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file" }]
        },
        {
          cmd: "select",
          title: "القوايم المنسدلة: اختيار واحد، وكذا اختيار، والقيمة الابتدائية",
          learn: R`تبني [[<select>]] من بيانات، وتبدأه على اختيار معيّن أو على «اختار…»، وتمسكه من الـ state، وتقرا كذا اختيار مرة واحدة من غير ما يضيع منهم حاجة.`,
          out: R`قايمة فروع من array بتبدأ صح، وقايمة خدمات بيتختار منها كذا واحدة ومجموعها تحتها.`,
          pre: [{ to: "react/controlled input", why: R`[[value]] مع [[onChange]]` }, { to: "react/uncontrolled و FormData", why: R`[[defaultValue]] و [[getAll]]` }, { to: "react/key", why: R`الاختيارات طالعة من [[map]]` }],
          desc: R`[[<select>]] في React بيتمسك زي أي خانة: [[value]] مع [[onChange]]، أو [[defaultValue]] والمتصفح يكمّل. الفرق عن HTML إن الاختيار الابتدائي بيتكتب على القايمة نفسها، مش على [[<option>]]. والدرس بيبدأ بباج بيعدّي من الكل: القايمة بتقول حاجة، والكود بيقول حاجة تانية.`,
          example: R`<label>
  الفرع
  <select value={branchId} onChange={e => setBranchId(e.target.value)}>
    <option value="" disabled>اختار الفرع</option>
    {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
  </select>
</label>`,
          try: R`في صندوق قسم ٣ دوس على اختيار من غير Ctrl. كام واحد فضل متعلّم؟ وفي صندوق قسم ١ امسح [[value={b.id}]] من الـ [[<option>]] واختار فرع.`,
          flag: "script",
          deep: {
            why: R`في HTML كل [[<option>]] بيقول عن نفسه «أنا المختار». في React القيمة ليها مكان واحد، على القايمة، زي أي خانة: فمتحتاجش تلف على الاختيارات عشان تغيّرها.`,
            how: R`React بتقارن [[value]] القايمة بـ [[value]] كل [[<option>]] كنص، وبتعلّم اللي زيها. لو مفيش ولا واحد زيها، المتصفح بيعرض أول اختيار متاح.`,
            when: R`٥ اختيارات أو أكتر من قايمة معروفة: فرع، مدينة، شهر. لو ٢ أو ٣ فالـ radio أوضح لأنه بيبيّن كله. ولو المستخدم هيختار كذا واحد، غالبًا checkboxes أسهل.`,
            mistakes: R`[[value]] مش موجودة في الاختيارات (المشكلة). و [[selected]] على [[<option>]] (قسم ٢). ومقارنة [[e.target.value]] برقم (قسم ١). و [[e.target.value]] مع [[multiple]] (قسم ٣). و [[value]] من غير [[onChange]]: القايمة بترجع لاختيارها كل مرة.`
          },
          teach: R`## المشكلة: القايمة بتقول «النخيل»، والكود بيقول فاضي

افتح الصندوق ومتلمسش حاجة. المستخدم شايف الفرع اللي عايزه، فداس «احجز» على طول:

~~~react 190 دوس احجز من غير ما تختار App.jsx
import { useState } from 'react'

export default function App() {
  const [branch, setBranch] = useState('')
  return (
    <main>
      <label>
        الفرع{' '}
        <select value={branch} onChange={e => setBranch(e.target.value)}>
          <option value="nakheel">النخيل</option>
          <option value="midan">الميدان</option>
        </select>
      </label>{' '}
      <button onClick={() => console.log('الفرع:', JSON.stringify(branch))}>احجز</button>
      <p>الـ state: {JSON.stringify(branch)}</p>
    </main>
  )
}
~~~

الـ state بتقول [[""]]، ومفيش اختيار قيمته [[""]]. فالمتصفح عرض أول واحد، ومن غير أي تحذير، والحجز راح من غير فرع. والأسوأ: عشان يختار «النخيل» بجد لازم يختار حاجة تانية ويرجع.

**القاعدة:** قيمة الـ state لازم تكون واحدة من الاختيارات. عندك حلّين: ابدأ بـ [['nakheel']]، أو زوّد اختيار قيمته [[""]] (قسم ٢).

---

## ١. الـ [[<option>]]: كلام للعين، و [[value]] للكود

~~~react 190 اختار، وبص على الـ Console App.jsx
import { useState } from 'react'

const branches = [
  { id: 7, name: 'النخيل' },
  { id: 9, name: 'الميدان' },
  { id: 12, name: 'الكورنيش' }
]

export default function App() {
  const [branchId, setBranchId] = useState(9)

  function handleChange(e) {
    console.log(typeof e.target.value, e.target.value)
    setBranchId(Number(e.target.value))
  }

  const branch = branches.find(b => b.id === branchId)
  return (
    <main>
      <label>
        الفرع{' '}
        <select value={branchId} onChange={handleChange}>
          {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </label>
      <p>هنستناك في {branch.name}</p>
    </main>
  )
}
~~~

- الكلام جوه [[<option>]] للمستخدم، و [[value]] هو اللي بيوصل للكود وللفورم. من غير [[value]] الكلام نفسه بيبقى القيمة، فلو حد غيّر الاسم على الشاشة، البيانات هتتغير معاه.
- [[e.target.value]] **نص دايمًا**: [["9"]] مش [[9]]. من غير [[Number]] الـ [[find]] بترجّع [[undefined]]، و [[branch.name]] بتوقّع الصفحة.
- الـ [[<label>]] حوالين القايمة: الضغط على «الفرع» بيوقف عليها، وقارئ الشاشة بيقول «الفرع» وبعدها الاختيار الحالي.

---

## ٢. أول اختيار بيتكتب على القايمة

في HTML بتكتب [[selected]] على الـ [[<option>]]. في React هيشتغل أول رسمة، ومعاه تحذير:

~~~text الـ Console
Use the $__btdefaultValue$__bt or $__btvalue$__bt
props on <select> instead of
setting $__btselected$__bt on <option>.
~~~

مكانه على [[<select>]]: [[defaultValue]] لو المتصفح هيمسكها، أو [[value]] لو الـ state. وده فورم فيه الاتنين اللي هتحتاجهم. ابعته زي ما هو، وبعدها اختار فرع:

~~~react 200 ابعت من غير ما تختار App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    console.log(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الفرع <select name="branch" defaultValue="" required>
        <option value="" disabled>اختار الفرع</option>
        <option value="nakheel">النخيل</option>
        <option value="midan">الميدان</option>
      </select></label></p>
      <p><label>الميعاد <select name="slot" defaultValue="evening">
        <option value="morning">الصبح</option>
        <option value="evening">بالليل</option>
        <option value="night" disabled>بعد ١٠ (مقفول)</option>
      </select></label></p>
      <button>احجز</button>
    </form>
  )
}
~~~

- «بالليل» ظهر من الأول، ومش هو أول اختيار.
- «اختار الفرع» قيمته [[""]]، و [[required]] بيشوفها فاضية فبيمنع الإرسال. و [[disabled]] عليه بيمنع حد يرجعله بعد ما اختار.
- [[disabled]] على أي اختيار بيبيّنه باهت ومبيتختارش. مفيد لميعاد اتملى: المستخدم يعرف إنه موجود.
- وقت الإرسال القايمة بتوصل بـ [[name]] بتاعها، زي أي خانة: [[{"branch":"midan","slot":"evening"}]].

---

## ٣. كذا اختيار: [[multiple]]

دوس على اختيار، وبعده Ctrl (أو Cmd على Mac) ودوس على غيره:

~~~react 260 اختار اتنين بـ Ctrl App.jsx
import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 }
]

export default function App() {
  const [picked, setPicked] = useState(['check'])

  function handleChange(e) {
    const all = [...e.target.selectedOptions].map(o => o.value)
    console.log('value:', e.target.value, '| selectedOptions:', all.join('، '))
    setPicked(all)
  }

  const total = services.filter(s => picked.includes(s.id)).reduce((sum, s) => sum + s.price, 0)
  return (
    <main>
      <label>
        الخدمات<br />
        <select multiple size="3" value={picked} onChange={handleChange}>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <p>المجموع {total} جنيه</p>
    </main>
  )
}
~~~

~~~text الـ Console (كشف وأشعة)
value: check |
selectedOptions: check، xray
~~~

- [[value]] و [[defaultValue]] بقوا **array**.
- [[e.target.value]] بيقول **أول واحد بس**. الكل في [[e.target.selectedOptions]]، وفي الفورم [[data.getAll('services')]].
- ضغطة عادية بتمسح كل اللي قبلها، وأغلب الناس متعرفش Ctrl. قبل ما تستخدمها، جرّب checkboxes بنفس الـ [[name]].

---

## الخلاصة

| عايز | تكتب |
|---|---|
| القيمة في الـ state | [[<select value={x} onChange={…}>]] |
| قيمة أولى والمتصفح يكمّل | [[<select defaultValue="evening">]] |
| «اختار…» في الأول | [[<option value="" disabled>]]، والـ state [[""]] |
| القيمة رقم | [[Number(e.target.value)]] |
| كذا اختيار | [[multiple]] و [[selectedOptions]]، أو [[getAll]] |

---

## للرجوع: خصائص [[<select>]] و [[<option>]]

| الخاصية | بتعمل إيه | مثال |
|---|---|---|
| [[autoFocus]] على القايمة | الصفحة بتفتح و الـ focus عليها | أول خانة في نافذة «غيّر الفرع» |
| [[disabled]] على القايمة | باهتة كلها، ومبتوصلش وقت الإرسال | الدكاترة قبل ما يختار فرع |
| [[onInput]] | بتتنادى مع كل اختيار، قبل [[onChange]] بلحظة. في React استخدم [[onChange]] | كود قديم منقول |
| [[size]] | كام سطر باين من غير ما تفتحها | [[size="3"]] فوق |
| [[label]] على [[<option>]] | كلام يتعرض بدل اللي جواه | نادر |

### اللي ينفع جوه القايمة

[[<option>]]، و [[<optgroup label="…">]] عنوان لمجموعة، و [[<hr />]] خط فاصل. وكمان components من عندك، طالما آخرها [[<option>]] عليها [[value]]:

~~~react 150 مجموعتين App.jsx
const clinics = [
  { area: 'وسط البلد', branches: ['الميدان', 'المحطة'] },
  { area: 'البحر', branches: ['الكورنيش'] }
]

function BranchOptions({ branches }) {
  return branches.map(name => <option key={name} value={name}>{name}</option>)
}

export default function App() {
  return (
    <label>
      الفرع{' '}
      <select name="branch" defaultValue="الكورنيش">
        {clinics.map(c => (
          <optgroup key={c.area} label={c.area}><BranchOptions branches={c.branches} /></optgroup>
        ))}
      </select>
    </label>
  )
}
~~~`,
          lines: [
            R`الـ label حوالين القايمة، فهي اسمها.`,
            R`الكلام اللي بيتقري.`,
            R`الاختيار من الـ state، والتغيير بيرجع لها.`,
            R`أول ما الصفحة تفتح: قيمته [[""]] زي الـ state، ومبيتختارش تاني.`,
            R`اختيار لكل فرع: [[key]] لـ React، و [[value]] للكود، والاسم للعين.`,
            R`قفلة القايمة.`,
            R`قفلة الـ label.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الفورم فتح، والمستخدم داس «ابعت» من غير ما يلمس حاجة. كل قايمة هتوصل بإيه؟ (من المشكلة وقسم ١ وللرجوع)

~~~jsx
<select name="a"><option>كاش</option><option value="card">فيزا</option></select>
<select name="b" defaultValue="card"><option>كاش</option><option value="card">فيزا</option></select>
<select name="c" defaultValue="wallet"><option value="cash">كاش</option><option value="card">فيزا</option></select>
<select name="d" disabled><option value="cash">كاش</option></select>
<select name="e" defaultValue=""><option value="" disabled>اختار</option><option value="cash">كاش</option></select>
<select name="f" multiple defaultValue={['cash', 'card']}>
  <option value="cash">كاش</option>
  <option value="card">فيزا</option>
</select>
~~~`,
              done: R`٦ إجابات: قيمة، أو «مش هتوصل»، وجنب كل واحدة السبب.`,
              sol: R`~~~react 260 App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    const pairs = [...new FormData(e.currentTarget)]
    console.log(pairs.map(([name, value]) => name + '=' + value).join(' '))
  }

  return (
    <form onSubmit={handleSubmit}>
      <select name="a"><option>كاش</option><option value="card">فيزا</option></select>{' '}
      <select name="b" defaultValue="card"><option>كاش</option><option value="card">فيزا</option></select>{' '}
      <select name="c" defaultValue="wallet"><option value="cash">كاش</option><option value="card">فيزا</option></select>{' '}
      <select name="d" disabled><option value="cash">كاش</option></select>{' '}
      <select name="e" defaultValue=""><option value="" disabled>اختار</option><option value="cash">كاش</option></select>{' '}
      <select name="f" multiple size="2" defaultValue={['cash', 'card']}>
        <option value="cash">كاش</option>
        <option value="card">فيزا</option>
      </select>{' '}
      <button>ابعت</button>
    </form>
  )
}
~~~

~~~text الـ Console
a=كاش b=card c=cash f=cash f=card
~~~

- **a:** من غير [[value]] الكلام نفسه بيوصل.
- **c:** مفيش «wallet»، فالمتصفح اختار الأول. وصلت قيمة محدش طلبها، ومن غير تحذير.
- **d:** قايمة [[disabled]] مبتوصلش.
- **e:** مبتوصلش خالص، مش بتوصل فاضية: الاختيار المتعلّم عليه [[disabled]]. عشان كده بتزوّد [[required]].
- **f:** سطر لكل اختيار، وبتقراهم بـ [[getAll('f')]].` },
            { lvl: "سريع", t: R`**صلّح القايمة:** المفروض تفتح على «د. منى» بسعرها، ولما أختار غيرها السعر يتغير. دلوقتي السعر ثابت، والـ Console فيه تحذير، ولما جرّبت أصلّحها الصفحة وقعت بـ [[Cannot read properties of undefined]]. (من قسم ١ و ٢)`,
              done: R`كل دكتور بسعره، والـ Console من غير أحمر.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'
import { doctors } from './doctors'

export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)

  return (
    <main>
      <label>
        الدكتور{' '}
        <select>
          {doctors.map(d => (
            <option key={d.id} selected={d.id === doctorId}>{d.name}</option>
          ))}
        </select>
      </label>
      <p id="price">{doctor.price} جنيه</p>
    </main>
  )
}
//// doctors.js
export const doctors = [
  { id: 3, name: 'د. كريم', price: 200 },
  { id: 5, name: 'د. منى', price: 300 },
  { id: 8, name: 'د. سلمى', price: 250 }
]`,
                checks: [
                  { say: R`القايمة بتفتح على «د. منى» وسعرها 300`, run: R`const s = $('select'); return !!s && s.selectedOptions[0].textContent === 'د. منى' && text('#price').includes('300')` },
                  { say: R`اخترت «د. سلمى»: القايمة ثبتت عليها، والسعر 250`, run: R`const s = $('select'); if (!s) return false; await type(s, s.options[2].value); await wait(20); return s.selectedOptions[0].textContent === 'د. سلمى' && text('#price').includes('250')` },
                  { say: R`وصول الكود للدكتور بالـ id: قيمة كل اختيار هي رقمه`, run: R`return $$('option').map(o => o.value).join() === '3,5,8'` },
                  { say: R`الـ Console من غير أحمر بعد اختيارين`, run: R`const s = $('select'); if (!s) return false; await type(s, s.options[0].value); await type(s, s.options[1].value); await wait(20); return text('#price').includes('300') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "من غير Number: find بترجّع undefined والصفحة تقع", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)
  return <main><select value={doctorId} onChange={e => setDoctorId(e.target.value)}>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` },
                  { why: "value من غير onChange: القايمة بترجع لمنى", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)
  return <main><select value={doctorId}>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` },
                  { why: "onChange اتحطت و selected لسه مكانها: التحذير موجود", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)
  return <main><select onChange={e => setDoctorId(Number(e.target.value))}>{doctors.map(d => <option key={d.id} value={d.id} selected={d.id === doctorId}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` },
                  { why: "الاسم هو القيمة: دكتورين بنفس الاسم هيتلخبطوا", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [name, setName] = useState('د. منى')
  const doctor = doctors.find(d => d.name === name)
  return <main><select value={name} onChange={e => setName(e.target.value)}>{doctors.map(d => <option key={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` }
                ],
                also: [R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId, setDoctorId] = useState('5')
  const doctor = doctors.find(d => String(d.id) === doctorId)
  return <main><label htmlFor="doc">الدكتور</label><select id="doc" defaultValue={doctorId} onChange={e => setDoctorId(e.target.value)}>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'
import { doctors } from './doctors'

export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)

  return (
    <main>
      <label>
        الدكتور{' '}
        <select value={doctorId} onChange={e => setDoctorId(Number(e.target.value))}>
          {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </label>
      <p id="price">{doctor.price} جنيه</p>
    </main>
  )
}
//// doctors.js
export const doctors = [
  { id: 3, name: 'د. كريم', price: 200 },
  { id: 5, name: 'د. منى', price: 300 },
  { id: 8, name: 'د. سلمى', price: 250 }
]
~~~

- [[selected]] راحت، و [[value]] و [[onChange]] على القايمة: فالسعر والقايمة من نفس الـ state.
- [[value={d.id}]] على كل اختيار، و [[Number]] في الـ handler: القايمة بترجّع [["8"]]، والبيانات فيها [[8]].
- **الوقعة اللي في الشكوى** هي نسيان [[Number]]: [[find]] مش بتلاقي [["8"]]، فـ [[doctor]] بقت [[undefined]].
- الاسم كقيمة بيشتغل النهارده، وبيقع أول ما يبقى فيه دكتورين اسمهم «د. منى».` },
            { lvl: "تطبيق", t: R`**قايمة بتتحكم في قايمة:** اختار الفرع، فقايمة الدكاترة تعرض دكاترته بس. قبل اختيار الفرع قايمة الدكاترة مقفولة. «احجز» مقفول لحد ما الاتنين يتختاروا، وبيكتب في [[#out]]: الدكتور والفرع. لو غيّر الفرع بعد ما اختار دكتور، الدكتور القديم ميفضلش. (من المشكلة وقسم ٢)`,
              done: R`النخيل ← د. منى ← رجعت للميدان: قايمة الدكاترة على «اختار الدكتور»، و«احجز» اتقفل.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { branches } from './branches'

export default function App() {
  const [branchId, setBranchId] = useState('')
  const [doctor, setDoctor] = useState('')
  const [out, setOut] = useState('')

  return (
    <main>
      <p><label>الفرع <select id="branch">
      </select></label></p>
      <p><label>الدكتور <select id="doctor">
      </select></label></p>
      <button>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]`,
                checks: [
                  { say: R`في الأول: ٣ فروع و«اختار» فوقهم، والدكاترة مقفولة، و«احجز» مقفول`, run: R`const b = $('#branch'), d = $('#doctor'); if (!b || !d || !$('button')) return false; return b.value === '' && b.options.length === 4 && ['النخيل', 'الميدان', 'الكورنيش'].every(n => [...b.options].some(o => o.textContent.includes(n))) && d.disabled && $('button').disabled` },
                  { say: R`اخترت النخيل: دكتورينه بس، ولسه على «اختار الدكتور»`, run: R`const b = $('#branch'); if (!b || b.options.length < 4) return false; await type(b, 'nakheel'); await wait(20); const d = $('#doctor'), names = [...d.options].map(o => o.textContent).join(); return !d.disabled && d.value === '' && names.includes('د. منى') && names.includes('د. كريم') && !names.includes('د. سلمى') && $('button').disabled` },
                  { say: R`الاتنين متختارين: «احجز» بيكتب الدكتور واسم الفرع`, run: R`const b = $('#branch'); if (!b || b.options.length < 4) return false; await type(b, 'midan'); await type('#doctor', 'د. سلمى'); await wait(20); if ($('button').disabled) return false; await click('button'); await wait(20); return text('#out').includes('د. سلمى') && text('#out').includes('الميدان')` },
                  { say: R`غيّرت الفرع بعد الدكتور: الاختيار رجع فاضي و«احجز» اتقفل، حتى لو نفس الاسم موجود في الفرع الجديد`, run: R`const b = $('#branch'); if (!b || b.options.length < 4) return false; await type(b, 'nakheel'); await type('#doctor', 'د. منى'); await type(b, 'corniche'); await wait(20); return $('#doctor').value === '' && $('button').disabled` },
                  { say: R`بيانات تانية في [[branches]]: القايمتين مشيوا وراها`, run: R`const f = exports('branches').branches; f.push({ id: 'new', name: 'المحطة', doctors: ['د. ليلى'] }); const b = $('#branch'); if (!b || b.options.length < 4) return false; await type(b, 'midan'); await wait(20); if (b.options.length < 5) return false; await type(b, 'new'); await wait(20); return [...$('#doctor').options].some(o => o.textContent.includes('د. ليلى'))` }
                ],
                bad: [
                  { why: "الدكتور مبيتصفّرش: القايمة بتعرض حد، والـ state فيها حد تاني", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [doctor, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)
  return <main><select id="branch" value={branchId} onChange={e => setBranchId(e.target.value)}><option value="" disabled>اختار</option>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}><option value="" disabled>اختار</option>{branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!branch || !doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` },
                  { why: "التصفير بفحص وجود الاسم: د. منى في الفرعين، ففضلت", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [picked, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)
  const doctor = branch && branch.doctors.includes(picked) ? picked : ''
  return <main><select id="branch" value={branchId} onChange={e => setBranchId(e.target.value)}><option value="" disabled>اختار</option>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}><option value="" disabled>اختار</option>{branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` },
                  { why: "من غير «اختار»: القايمة بتعرض أول واحد والـ state فاضية", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [doctor, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)
  return <main><select id="branch" value={branchId} onChange={e => { setBranchId(e.target.value); setDoctor('') }}>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}>{branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` },
                  { why: "كل الدكاترة ظاهرين مهما كان الفرع", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [doctor, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId), all = [...new Set(branches.flatMap(b => b.doctors))]
  return <main><select id="branch" value={branchId} onChange={e => { setBranchId(e.target.value); setDoctor('') }}><option value="" disabled>اختار</option>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}><option value="" disabled>اختار</option>{all.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` }
                ],
                also: [R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [choice, setChoice] = useState({ branch: '', doctor: '' })
  const [out, setOut] = useState('')
  const branch = branches.find(b => b.id === choice.branch)
  return (
    <main>
      <label>الفرع <select id="branch" value={choice.branch} onChange={e => setChoice({ branch: e.target.value, doctor: '' })}>
        <option value="">اختار الفرع</option>
        {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select></label>
      <label>الدكتور <select id="doctor" disabled={!branch} value={choice.doctor} onChange={e => setChoice({ ...choice, doctor: e.target.value })}>
        <option value="">اختار الدكتور</option>
        {(branch?.doctors ?? []).map(d => <option key={d}>{d}</option>)}
      </select></label>
      <button disabled={choice.doctor === ''} onClick={() => setOut(choice.doctor + '، فرع ' + branch.name)}>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'
import { branches } from './branches'

export default function App() {
  const [branchId, setBranchId] = useState('')
  const [doctor, setDoctor] = useState('')
  const [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)

  function handleBranch(e) {
    setBranchId(e.target.value)
    setDoctor('')
  }

  return (
    <main>
      <p><label>الفرع <select id="branch" value={branchId} onChange={handleBranch}>
        <option value="" disabled>اختار الفرع</option>
        {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select></label></p>
      <p><label>الدكتور <select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}>
        <option value="" disabled>اختار الدكتور</option>
        {branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}
      </select></label></p>
      <button disabled={!doctor} onClick={() => setOut(doctor + ' في فرع ' + branch.name)}>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]
~~~

- التصفير جوه [[handleBranch]]، جنب السبب: الفرع اتغير يعني الدكتور القديم ملوش معنى.
- **من غيره:** اخترت د. كريم من النخيل ورحت الميدان. القايمة هتعرض د. سلمى (أول اختيار متاح)، والـ state لسه فيها د. كريم، و«احجز» مفتوح: هتحجز عند حد مش ظاهر. ده باج «المشكلة» بالظبط.
- فحص «هل الاسم موجود في الفرع الجديد؟» مش كفاية: د. منى في فرعين، ومواعيدها هناك غير هنا.
- [[branch]] محسوبة من [[branchId]]، مش state تالتة.` },
            { lvl: "تطبيق", t: R`**فاتورة من كذا خدمة:** قايمة [[multiple]] ممسوكة من الـ state، وتحتها سطر لكل خدمة متختارة عليه زرار «شيل»، والمجموع في [[#total]]. «شيل» لازم يشيلها من القايمة كمان. مفيش اختيار: المجموع 0. (من قسم ٣)`,
              done: R`٣ خدمات بـ Ctrl: ٣ سطور ومجموعهم. وشيلت واحدة فالقايمة نفسها شالت علامتها.`,
              work: { react: true, h: 280, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [picked, setPicked] = useState([])

  return (
    <main>
      <label>
        الخدمات<br />
        <select multiple size="4" value={picked} onChange={e => setPicked(e.target.value)}>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <ul></ul>
      <p id="total">0 جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]`,
                checks: [
                  { say: R`اخترت كشف وأشعة: سطرين باسمهم، والمجموع 350`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('check', 'xray'); const t = $$('li').map(l => l.textContent).join(' '); return $$('li').length === 2 && t.includes('كشف') && t.includes('أشعة') && text('#total').includes('350')` },
                  { say: R`القايمة نفسها لسه متعلّم عليها الاتنين`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('check', 'fill'); return $('select').multiple && [...$('select').selectedOptions].map(o => o.value).join() === 'check,fill' && $$('li').length === 2` },
                  { say: R`«شيل» على أول سطر: راح من تحت ومن القايمة، والمجموع نقص`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('check', 'clean', 'xray'); if ($$('li button').length !== 3) return false; await click($$('li button')[0]); await wait(20); return $$('li').length === 2 && [...$('select').selectedOptions].map(o => o.value).join() === 'clean,xray' && text('#total').includes('500')` },
                  { say: R`شيلت كله: مفيش سطور، والمجموع 0، والـ Console من غير أحمر`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('clean'); const had = $$('li').length === 1 && text('#total').includes('350'); await pick(); return had && $$('li').length === 0 && text('#total').trim().startsWith('0') && logs('error').length === 0` },
                  { say: R`السعر من [[services]]: اتغيّر هناك فاتغيّر هنا`, run: R`const f = exports('services').services; f[1].price = 75; const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('clean', 'check'); return text('#total').includes('275')` }
                ],
                bad: [
                  { why: "[e.target.value]: أول اختيار بس", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  return <main><select multiple value={picked} onChange={e => setPicked([e.target.value])}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{chosen.map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{chosen.reduce((n, s) => n + s.price, 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` },
                  { why: "defaultValue: «شيل» مبيلمسش القايمة", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  return <main><select multiple defaultValue={picked} onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{chosen.map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{chosen.reduce((n, s) => n + s.price, 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` },
                  { why: "بيضيف على القديم: اللي اتشال من القايمة بيفضل تحت", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  return <main><select multiple value={picked} onChange={e => setPicked([...new Set([...picked, ...[...e.target.selectedOptions].map(o => o.value)])])}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{chosen.map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{chosen.reduce((n, s) => n + s.price, 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` },
                  { why: "السعر مكتوب بالإيد في object تاني", code: R`import { useState } from 'react'
import { services } from './services'
const prices = { check: 200, clean: 350, xray: 150, fill: 400 }
export default function App() {
  const [picked, setPicked] = useState([])
  return <main><select multiple value={picked} onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{services.filter(s => picked.includes(s.id)).map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{picked.reduce((n, id) => n + prices[id], 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState(() => [])
  let total = 0
  const rows = []
  for (const s of services) {
    if (!picked.includes(s.id)) continue
    total += s.price
    rows.push(<li key={s.id}><span>{s.name}: {s.price}</span><button type="button" onClick={() => setPicked(old => old.filter(id => id !== s.id))}>شيل</button></li>)
  }
  return (
    <main>
      <select multiple aria-label="الخدمات" value={picked} onChange={e => setPicked(Array.from(e.currentTarget.options).filter(o => o.selected).map(o => o.value))}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name} ({s.price})</option>)}
      </select>
      <ul>{rows}</ul>
      <p id="total">{total} جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]`] },
              sol: R`~~~react 280 App.jsx
import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  const total = chosen.reduce((sum, s) => sum + s.price, 0)

  return (
    <main>
      <label>
        الخدمات<br />
        <select
          multiple
          size="4"
          value={picked}
          onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}
        >
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <ul>
        {chosen.map(s => (
          <li key={s.id}>
            {s.name}: {s.price}{' '}
            <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button>
          </li>
        ))}
      </ul>
      <p id="total">{total} جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]
~~~

- البداية كانت بتحط نص مكان array، و React بتشتكي: [[The $__btvalue$__bt prop supplied to <select> must be an array if $__btmultiple$__bt is true.]]
- [[selectedOptions]] مش array حقيقية، عشان كده [[[...]]] قبل [[map]].
- الـ state فيها الأرقام المميزة بس. الاسم والسعر والمجموع محسوبين من [[services]].
- «شيل» بيغيّر الـ state، والقايمة controlled فبتمشي وراها. مع [[defaultValue]] كانت هتفضل متعلّمة.
- **على الموبايل** القايمة دي بتفتح نافذة اختيار، وعلى الكمبيوتر محتاجة Ctrl. في صفحة لعملاء عاديين اعمل نفس الـ state بـ checkboxes.` },
            { lvl: "تحدي", t: R`**قايمة لأي بيانات:** اعمل [[SelectField]] برّه [[App]]، بتاخد [[label]] و [[options]] (كل واحد [[{ id, name }]]) و [[value]] و [[onChange]]. بتبدأ بـ «اختار…» لما [[value]] تبقى [[null]]، وبتنادي [[onChange]] بالـ **id الأصلي** (رقم يفضل رقم). وبعدها استخدمها مرتين في [[App]]: الفرع والدكتور. (من قسم ١ و ٢)`,
              done: R`القايمتين شغالين، والسطر اللي تحت طابع [[number]] للاتنين.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]

function SelectField({ label, options, value, onChange }) {
  return null
}

export default function App() {
  const [branchId, setBranchId] = useState(null)
  const [doctorId, setDoctorId] = useState(31)

  return (
    <main>
      <p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`[[SelectField]] متعرّفة برّه [[App]]، ومستخدمة فيها مرتين`, run: R`return !!component('SelectField') && made('App').filter(x => x.name === 'SelectField').length === 2 && $$('select').length === 2` },
                  { say: R`كل قايمة ليها label باسمها، والفرع على «اختار»، والدكتور على د. منى`, run: R`const s = $$('select'); if (s.length !== 2) return false; return s[0].labels.length === 1 && s[0].labels[0].textContent.includes('الفرع') && s[1].labels.length === 1 && s[1].labels[0].textContent.includes('الدكتور') && s[0].selectedOptions[0].textContent.includes('اختار') && s[1].selectedOptions[0].textContent.includes('د. منى')` },
                  { say: R`اخترت من الاتنين: السطر فيه الرقمين بنوع [[number]]`, run: R`const s = $$('select'); if (s.length !== 2) return false; await type(s[0], s[0].options[2].value); await type(s[1], s[1].options[2].value); await wait(20); return text('#out').replace(/\s+/g, ' ').includes('number 2 / number 32')` },
                  { say: R`بيانات تانية: ids نص، والـ id بيرجع نص زي ما هو`, run: R`const got = []; const q = await render('SelectField', { label: 'الخدمة', options: [{ id: 'xray', name: 'أشعة' }, { id: '7', name: 'كشف' }], value: null, onChange: v => got.push(v) }); const s = q && (q.matches('select') ? q : q.querySelector('select')); if (!s) return false; await type(s, s.options[2].value); return got.length === 1 && got[0] === '7'` },
                  { say: R`مفيش أحمر في الـ Console، ولا [[null]] على القايمة`, run: R`const s = $$('select'); if (s.length !== 2) return false; await type(s[0], s[0].options[1].value); await wait(20); return logs('error').length === 0 && text('#out').includes('number 1')` }
                ],
                bad: [
                  { why: "Number(e.target.value) على كله: id النص بيبقى رقم أو NaN", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <label>{label} <select value={value ?? ''} onChange={e => onChange(Number(e.target.value))}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` },
                  { why: "value={null} على القايمة: تحذير", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <label>{label} <select value={value} onChange={e => onChange(options.find(o => String(o.id) === e.target.value).id)}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` },
                  { why: "id ثابت للـ label: القايمة التانية ملهاش اسم", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <p><label htmlFor="sel">{label}</label><select id="sel" value={value ?? ''} onChange={e => onChange(options.find(o => String(o.id) === e.target.value).id)}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></p>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` },
                  { why: "onChange={onChange}: الأب بياخد الحدث بدل الـ id", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <label>{label} <select value={value ?? ''} onChange={onChange}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={e => setBranchId(e.target.value)} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={e => setDoctorId(e.target.value)} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
const SelectField = ({ label, options, value, onChange }) => {
  const at = options.findIndex(o => o.id === value)
  return (
    <label>
      {label}
      <select value={at} onChange={e => { if (e.target.value !== '-1') onChange(options[e.target.value].id) }}>
        <option value={-1}>اختار {label}</option>
        {options.map((o, i) => <option key={o.id} value={i}>{o.name}</option>)}
      </select>
    </label>
  )
}
export default function App() {
  const [branchId, setBranchId] = useState(null)
  const [doctorId, setDoctorId] = useState(31)
  return (
    <>
      <SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} />
      <SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} />
      <p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p>
    </>
  )
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]

function SelectField({ label, options, value, onChange }) {
  function handleChange(e) {
    const option = options.find(o => String(o.id) === e.target.value)
    onChange(option.id)
  }

  return (
    <label>
      {label}{' '}
      <select value={value ?? ''} onChange={handleChange}>
        <option value="" disabled>اختار…</option>
        {options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
      </select>
    </label>
  )
}

export default function App() {
  const [branchId, setBranchId] = useState(null)
  const [doctorId, setDoctorId] = useState(31)

  return (
    <main>
      <p><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /></p>
      <p><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /></p>
      <p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p>
    </main>
  )
}
~~~

- الـ component عارفة إن المتصفح بيرجّع نص، فهي اللي بتترجم. الأب بيبعت رقم وبياخد رقم، ومش محتاج يعرف إن فيه [[<select>]] جوه.
- [[find]] في [[options]] بدل [[Number]]: بيرجّع الـ id بنوعه الأصلي، فبتنفع مع أي بيانات.
- [[value ?? '']]: [[null]] عند الأب يعني «لسه»، والقايمة عايزة [[""]]. من غيرها React بتطبع [[$__btvalue$__bt prop on $__btselect$__bt should not be null.]]
- الـ label حوالين القايمة، فمفيش [[id]] يتكرر لما نستخدمها مرتين.` }
          ],
          sol: R`واحد بس: الضغطة العادية بتمسح الباقي وتعلّم اللي تحت الماوس. ومن غير [[value]] الـ Console طبع اسم الفرع، و [[Number]] بتاعته [[NaN]]، فـ [[find]] مرجّعتش حاجة والصفحة وقعت على [[branch.name]].`,
          ref: [{ t: "React: <select>", url: "https://react.dev/reference/react-dom/components/select" }, { t: "React: <option>", url: "https://react.dev/reference/react-dom/components/option" }, { t: "MDN: <select>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select" }, { t: "MDN: selectedOptions", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement/selectedOptions" }]
        }
      ]
    }
]);
