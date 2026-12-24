// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الفورمات: كل خانة وكل حالة",
      l: 1,
      n: "القارئ يبني فورم حجز كامل: كل نوع خانة controlled أو uncontrolled عن قصد، و labels مربوطة، وحالات الشاشة مكتوبة قبل الكود.",
      items: [
        {
          cmd: "controlled input",
          title: "خلي قيمة الخانة في إيد React",
          desc: R`الـ controlled input قيمته جاية من state ([[value={email}]]) وكل تغيير بيرجع للـ state ([[onChange]]). كده React هي مصدر الحقيقة: تقدر تتحقق وانت بتكتب، وتعطّل الزرار، وتفضّي الفورم بسطر.

كل نوع input ليه الـ prop بتاعه: [[value]] للنص والـ select والـ textarea، و [[checked]] للـ checkbox والـ radio.`,
          example: R`function SignupForm() {
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)
  return (
    <form>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
      <button disabled={!email.includes('@') || !agreed}>Sign up</button>
      <button type="button" onClick={() => { setEmail(''); setAgreed(false) }}>Reset</button>
    </form>
  )
}`,
          try: R`غيّر الـ onChange لـ [[setEmail(e.target.value.trim())]] وخلّي الخانة مؤقتًا [[type="text"]] (الـ email input بيشيل المسافات اللي في الأطراف لوحده، فمش هيبان فيه)، وحاول تكتب «a b»: مش هتعرف تكتب المسافة. ده ليه الـ trim مكانه وقت الإرسال.`,
          flag: "script",
          deep: {
            why: "لما القيمة في state، أي حتة في الـ component تقدر تقراها وانت بتكتب: تعطّل زرار، أو تعرض عدد الحروف، أو تفلتر list، أو تفضّي الفورم بعد الإرسال. لو القيمة في الـ DOM بس، لازم تروح تقراها منه.",
            how: R`مع كل حرف: المتصفح بيغيّر الخانة، و onChange بيتنادى، و setEmail بتحدّث الـ state، و React تعمل render وتحط [[value]] الجديدة. ولو الـ onChange رفض التغيير (مثلًا منع الأرقام)، React هترجّع القيمة القديمة للخانة.

لو حطيت [[value]] من غير onChange، الخانة بتبقى read-only و React بتحذّرك. ولو [[value]] بدأت [[undefined]] (مثلًا [[user?.name]] قبل ما البيانات توصل) وبعدين بقت نص، React بتحذّرك إن الـ input اتحوّل من uncontrolled لـ controlled. الحل [[value={name ?? ''}]].

لفورم فيه خانات كتير، handler واحد بيكفي: كل input ليه [[name]]، و [[setForm(f => ({ ...f, [e.target.name]: e.target.value }))]]. و [[e.target.value]] دايمًا string حتى في [[type="number"]]، فحوّلها بـ [[Number()]].

وكل حرف معناه render للـ component. ده عادي لفورم صغير. في فورم كبير أو input جوه صفحة تقيلة، react-hook-form (المستوى التاني) بيقلل الـ renders.`,
            when: "لما تحتاج القيمة وانت بتكتب: validation لحظي، أو زرار يتفعّل ويتقفل، أو search بيفلتر. ولو محتاجها وقت الإرسال بس، uncontrolled أبسط (المستوى التاني).",
            mistakes: R`[[trim()]] أو تنسيق في الـ onChange بيمنع المستخدم يكتب طبيعي. و [[value]] بتبدأ undefined. و [[value]] على checkbox بدل [[checked]]. والـ validation في المتصفح بس: السيرفر لازم يتحقق تاني، لأن أي حد يقدر يبعت request من غير الفورم.`
          },
          teach: R`## الفكرة: خانتين في state، وزرار بيتفعّل منهم

[[SignupForm]] فيه خانة إيميل و checkbox موافقة. القيمتين في state، فالزرار يقدر يقرر يتفعّل ولا لأ وانت بتكتب، و Reset يفضّيهم بسطر. اتشغّل في Vite 8.3 + React 19.2 في Chrome headless، والكتابة بـ Playwright حرف حرف زي الكيبورد.

---

## ١. الـ state

~~~text SignupForm.tsx
const [email, setEmail] = useState('')
const [agreed, setAgreed] = useState(false)
~~~

قيمة لكل خانة: نص فاضي للإيميل، و [[false]] للـ checkbox.

---

## ٢. خانة الإيميل

~~~text SignupForm.tsx
<input type="email" value={email} onChange={e => setEmail(e.target.value)} />
~~~

الدايرة اللي بتحصل مع كل حرف:

1. انت بتكتب حرف، والمتصفح بيغيّر الخانة.
2. [[onChange]] بيتنادى، و [[e.target.value]] فيها النص الجديد كله.
3. [[setEmail(...)]] بتحفظه في الـ state، و React بتعمل render.
4. [[value={email}]] بيحط القيمة دي في الخانة.

يعني الخانة بتعرض **اللي في الـ state بس**. ده معنى controlled: React هي اللي ماسكة القيمة، مش المتصفح.

## ٣. الـ checkbox

~~~text SignupForm.tsx
<input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
~~~

نفس الدايرة، بس الـ checkbox قيمته [[checked]] (true أو false) مش [[value]]. ولاحظ [[e.target.checked]] مش [[e.target.value]].

---

## ٤. الزرار

~~~text SignupForm.tsx
<button disabled={!email.includes('@') || !agreed}>Sign up</button>
~~~

من جوه لبرة:

- [[email.includes('@')]]: النص فيه [[@]]؟ [[true]] أو [[false]].
- [[!]] قدامها: اقلبها. يعني «مفيهوش @».
- [[!agreed]]: «مش موافق».
- [[||]]: «أو». فالزرار [[disabled]] لو الإيميل مفيهوش @ **أو** مش موافق.

وده بيتحسب من جديد مع كل render، يعني مع كل حرف.

## ٥. Reset

~~~text SignupForm.tsx
<button type="button" onClick={() => { setEmail(''); setAgreed(false) }}>Reset</button>
~~~

- [[type="button"]]: عشان ميبعتش الفورم (درس events).
- [[() => { ...; ... }]]: arrow function فيها أكتر من سطر، فبين [[{ }]] و [[;]] بينهم. والاتنين set بيعملوا render واحد (batching).

---

## ٦. اللي حصل

~~~text الناتج (Chrome)
initial          email=""            checked=false  SignUp disabled=true
typed sara       email="sara"        checked=false  SignUp disabled=true
typed @x.com     email="sara@x.com"  checked=false  SignUp disabled=true
checked          email="sara@x.com"  checked=true   SignUp disabled=false
reset            email=""            checked=false  SignUp disabled=true
~~~

الزرار اتفعّل بس لما الشرطين اتحققوا، و Reset رجّع كله في ضغطة.

---

## ٧. تجربة «جرّب»: [[trim()]] في الـ onChange

غيّرنا الخانة لـ [[type="text"]] والـ onChange لـ [[setEmail(e.target.value.trim())]]، وكتبنا [[a b]]:

~~~text الناتج
value after typing "a b": "ab"
~~~

بعد [[a]] ومسافة، الـ onChange استلم [[a ]] (بمسافة)، و [[trim]] شالها، فالـ state بقت [[a]]، فالخانة رجعت [[a]]. المسافة اتكتبت واتمسحت في نفس اللحظة. التنضيف مكانه وقت الإرسال (الـ solCode).

---

## ٨. تحذيرين هتشوفهم

~~~text الـ Console
You provided a $__btvalue$__bt prop to a form field without an $__btonChange$__bt handler. This will render a read-only field. ...
~~~

ده لما تكتب [[value="..."]] من غير [[onChange]]: الخانة مش هتتكتب فيها خالص.

~~~text الـ Console
A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, ...
~~~

ده لما [[value={user?.name}]] تبدأ [[undefined]] (البيانات لسه موصلتش) وبعدين تبقى نص. [[value={undefined}]] بالنسبة لـ React يعني «مش controlled». الحل: [[value={user?.name ?? ''}]]، و [[??]] معناها «لو اللي قبلي [[null]] أو [[undefined]] خد اللي بعدي».

---

## الخلاصة

| النوع | الـ prop | من الـ event |
|---|---|---|
| text و email و textarea و select | [[value]] | [[e.target.value]] |
| checkbox و radio | [[checked]] | [[e.target.checked]] |

> [[value]] + [[onChange]] دايمًا مع بعض، والقيمة الأولى عمرها ما تبقى [[undefined]].`,
          lines: [
            R`component فورم التسجيل. كل خانة فيه هتبقى controlled: React هي اللي ماسكة قيمتها.`,
            R`الإيميل في state بيبدأ فاضي. كل حرف بيتكتب بيغيّر الـ state، فـ React بتعيد رسم الفورم.`,
            R`والموافقة على الشروط [[boolean]] بتبدأ [[false]] (مش متعلّمة).`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`بداية الفورم اللي بيلم الخانات والزراير.`,
            R`[[value={email}]] بيخلي الخانة تعرض الـ state دايمًا، و [[onChange]] بيرجّع كل حرف للـ state. الدورة دي هي معنى controlled: الـ state هي مصدر الحقيقة، فتقدر تمسح أو تغيّر القيمة من الكود في أي وقت.`,
            R`الـ checkbox مبيستخدمش [[value]]؛ بيستخدم [[checked]]، والقيمة الجديدة في [[e.target.checked]] (true أو false). لو قريت [[e.target.value]] هتاخد النص [[on]] دايمًا.`,
            R`الزرار مقفول لحد ما الإيميل يبقى فيه [[@]] والشروط متعلّمة. الشرط بيتحسب من الـ state في كل render، فبيتفتح ويتقفل لوحده مع الكتابة. (ده فحص سريع للمستخدم، والسيرفر لازم يفحص تاني.)`,
            R`بيرجّع الاتنين لأول قيمة، والخانات تتمسح على الشاشة لأنها بتعرض الـ state. ومن غير [[type="button"]] كان هيبقى submit (ده الافتراضي جوه form) ويبعت الفورم.`,
            R`قفلة الفورم: الخانتين والزرارين جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[SignupForm]].`,
          ],
          sol: R`هتكتب «a» وبعدين space فتختفي على طول، وبعدين «b»، فالقيمة [[ab]]. كل ضغطة بتعدّي على trim، والمسافة في آخر النص بتتشال قبل ما تترسم، والخانة بتعرض القيمة اللي في الـ state بس. (لو رجعت بالمؤشر لنص الكلام وكتبت space هتتكتب، لأنها مش في الطرف.)

ده بيوريك إن الـ controlled input معناه إن الـ state هي الحقيقة الوحيدة: أي تحويل في onChange بيتطبّق على كل حرف. خزّن اللي المستخدم كتبه زي ما هو، ونضّفه وقت الـ submit.`,
          solCode: R`<input type="email" value={email} onChange={e => setEmail(e.target.value)} />
// ووقت الإرسال:
function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  signup({ email: email.trim(), agreed })
}`
        },
        {
          cmd: "uncontrolled و FormData",
          title: "سيب المتصفح يمسك قيم الفورم واقراها وقت الإرسال",
          desc: R`الـ uncontrolled input قيمته في الـ DOM نفسه مش في state. بتدّيله [[defaultValue]] كقيمة أولى، ووقت الإرسال بتقرا الفورم كله مرة واحدة بـ [[new FormData(form)]]، ومهم يبقى لكل input [[name]].

أبسط وأخف من controlled لفورم عادي، لأن مفيش render مع كل حرف. واختار controlled لما تحتاج القيمة وانت بتكتب: validation لحظي، أو خانة بتأثر على حاجة تانية في الشاشة.`,
          example: R`function ContactForm({ onSend }: { onSend: (data: Record<string, string>) => Promise<void> }) {
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    await onSend(Object.fromEntries(new FormData(form)) as Record<string, string>)
    form.reset()
  }
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required defaultValue="you@example.com" />
      <textarea name="message" required minLength={10} />
      <button>Send</button>
    </form>
  )
}`,
          try: R`امسح سطر [[const form]] واستخدم [[e.currentTarget.reset()]] بعد الـ await: هتلاقي error إن currentTarget بقى null. وبعدين امسح [[name]] من الـ textarea وشوف إن message اختفت من البيانات.`,
          flag: "script",
          deep: {
            why: "مش كل فورم محتاج state لكل خانة. فورم تواصل أو تسجيل دخول محتاج القيم مرة واحدة وقت الإرسال. المتصفح أصلًا بيمسك القيم وبيعمل validation ([[required]] و [[type=\"email\"]] و [[minLength]])، فليه تكرر ده في React؟",
            how: R`React بتحط [[defaultValue]] مرة واحدة لما العنصر يتعمل، وبعدها بتسيب الخانة للمتصفح. لو غيّرت defaultValue بعدين مش هيحصل حاجة. عشان تعمل reset لقيم جديدة، غيّر [[key]] الفورم أو استخدم [[form.reset()]].

[[new FormData(form)]] بيلم كل عنصر ليه [[name]]: النصوص كـ string، والملفات كـ File، والـ checkbox بيظهر بس لو متعلّم (وقيمته [[on]] لو ملوش value). ولو فيه أكتر من قيمة بنفس الاسم استخدم [[fd.getAll('tags')]]. و [[Object.fromEntries]] بيحوّله object، بس لو الاسم متكرر بياخد آخر واحد.

ليه [[const form = e.currentTarget]] قبل الـ await؟ لأن [[currentTarget]] بيرجع null بعد ما الـ event يخلص. أي كود بعد await بقى برا الـ event، فلازم تحفظ العنصر الأول.

والـ validation بتاع المتصفح بيمنع الإرسال ويعرض رسالته، و [[:invalid]] في CSS بيلوّن الخانة. ولو محتاج رسايل بشكلك، react-hook-form (الدرس الجاي) بيشتغل uncontrolled برضه بس بيدّيك تحكم كامل. وفي React 19 تقدر تدّي [[action]] للفورم مباشرة فتوصلك الـ FormData وبيعمل reset لوحده (درس form actions في المستوى التالت).`,
            when: "فورم بيتقري مرة واحدة: تسجيل دخول، وتواصل، وإعدادات بتتحفظ بزرار. ورفع ملفات ([[<input type=\"file\">]] دايمًا uncontrolled).",
            mistakes: R`[[value]] و [[defaultValue]] على نفس الخانة. وتنسى [[name]] فالقيمة متوصلش. واستخدام [[e.currentTarget]] بعد await. والاعتماد على validation المتصفح بس: السيرفر لازم يتحقق تاني.`
          },
          teach: R`## الفكرة: المتصفح يمسك القيم، وانت تقراها مرة واحدة

في الـ controlled input القيمة في state وكل حرف بيعمل render. هنا العكس: الخانات **uncontrolled**، يعني القيمة عايشة في الـ DOM والمتصفح هو اللي بيمسكها، وانت بتلم الفورم كله مرة واحدة وقت الإرسال بـ [[FormData]]. اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، والكتابة والضغط بـ Playwright.

---

## ١. الـ component ونوع [[onSend]]

~~~text ContactForm.tsx
function ContactForm({ onSend }: { onSend: (data: Record<string, string>) => Promise<void> }) {
~~~

- [[onSend]]: دالة الأب هي اللي بتبعت فعلًا (fetch مثلًا)، والفورم مالوش دعوة.
- [[Record<string, string>]]: نوع TypeScript لـ object مفاتيحه نصوص وقيمه نصوص، زي [[{ email: '...', message: '...' }]].
- [[Promise<void>]]: الدالة async، بترجّع promise مفيهاش قيمة. ده اللي بيخلينا نعمل [[await]] ونستنى الإرسال يخلص.

## ٢. الـ handler

~~~text ContactForm.tsx
async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const form = e.currentTarget
  await onSend(Object.fromEntries(new FormData(form)) as Record<string, string>)
  form.reset()
}
~~~

### [[e: FormEvent<HTMLFormElement>]]

نوع حدث الإرسال في React، و [[<HTMLFormElement>]] بيقول إن العنصر اللي عليه الحدث فورم، فـ [[e.currentTarget]] نوعه [[HTMLFormElement]].

### [[e.preventDefault()]]

الفورم في المتصفح لما يتبعت بيعمل reload للصفحة (أو يروح لـ [[action]] بتاعه). السطر ده بيمنع ده، عشان احنا اللي هنبعت بـ JavaScript.

### [[const form = e.currentTarget]]

[[currentTarget]] هو العنصر اللي الـ handler متسجّل عليه (الفورم). بنحفظه في متغير **قبل** الـ [[await]]، لأن [[currentTarget]] بيرجع [[null]] أول ما الجزء المتزامن من الـ handler يخلص. أي كود بعد [[await]] بيشتغل بعدين، برا الحدث.

### [[Object.fromEntries(new FormData(form))]]، من جوه لبرة

1. [[new FormData(form)]]: بيلف على كل خانة في الفورم **ليها [[name]]** وياخد قيمتها الحالية من الـ DOM. النتيجة أزواج [[name, value]]: [[email]] و [[message]].
2. [[Object.fromEntries(...)]]: بيحوّل الأزواج دي لـ object عادي: [[{ email: '...', message: '...' }]].
3. [[as Record<string, string>]]: الـ FormData ممكن تحتوي ملفات ([[File]])، فـ TypeScript بيقول القيم [[string | File]]. احنا عارفين إن مفيش ملفات هنا، فبنقوله يعتبرها نصوص.

### [[await onSend(...)]] ثم [[form.reset()]]

استنى الإرسال، وبعدين [[reset()]]: دالة المتصفح بترجّع كل خانة لقيمتها الأولى ([[defaultValue]]).

## ٣. الـ JSX

~~~text ContactForm.tsx
<form onSubmit={handleSubmit}>
  <input name="email" type="email" required defaultValue="you@example.com" />
  <textarea name="message" required minLength={10} />
  <button>Send</button>
</form>
~~~

- [[onSubmit]] على الفورم مش [[onClick]] على الزرار: كده الإرسال بـ Enter كمان شغال.
- [[name]]: الاسم اللي هيظهر في البيانات. من غيره الخانة مش هتتبعت.
- [[type="email"]] و [[required]] و [[minLength={10}]]: validation المتصفح نفسه. لو مش متحقق، المتصفح بيمنع الإرسال ويعرض رسالة، و [[onSubmit]] مبيتناديش أصلًا.
- [[defaultValue]]: قيمة أولى بس. مفيش [[value]] ولا [[onChange]]، فـ React مبتتحكمش في الخانة بعد كده.
- [[<button>]] جوه فورم نوعه [[submit]] من غير ما تكتب.

---

## ٤. اللي حصل

[[onSend]] بتطبع البيانات وتستنى 100ms. طبعنا [[currentTarget]] قبل الـ await وبعده:

~~~text الـ Console (Chrome)
>> Send empty message
validity: Please fill out this field.
>> Send "short"
validity: Please lengthen this text to 10 characters or more (you are currently using 5 characters).
>> Send valid
[log] before await, currentTarget = FORM
[log] sent {"email":"you@example.com","message":"Hello there, I need help"}
[log] after await, currentTarget = null
[log] reset done
after: email=you@example.com message=""
~~~

- أول ضغطتين: المتصفح منع الإرسال ([[handleSubmit]] متنادتش، مفيش [[sent]])، و [[validity]] رسالة Chrome نفسها.
- الإرسال السليم: البيانات وصلت object فيه الخانتين.
- [[currentTarget]] كان [[FORM]] قبل الـ await، وبقى [[null]] بعده. عشان كده حفظناه.
- بعد [[reset()]]: الإيميل رجع [[you@example.com]] (الـ defaultValue) مش فاضي، والرسالة فضيت.

### [[e.currentTarget.reset()]] بعد الـ await

~~~text الـ Console
[pageerror] Cannot read properties of null (reading 'reset')
~~~

والفورم مفضيش. ده الـ [[TypeError]] اللي في التجربة.

### من غير [[name]] على الـ textarea

~~~text الـ Console
[log] sent {"email":"you@example.com"}
~~~

الرسالة اتكتبت و [[required]] لسه شغال، بس [[FormData]] مبتلمّش غير اللي ليه [[name]].

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[defaultValue]] | قيمة أولى، والمتصفح يمسك الباقي |
| [[name]] | المفتاح في البيانات، ومن غيره الخانة مش بتتبعت |
| [[e.preventDefault()]] | يمنع الـ reload |
| [[const form = e.currentTarget]] | قبل أي [[await]]، لأنه بيبقى [[null]] بعدها |
| [[Object.fromEntries(new FormData(form))]] | الفورم كله في object واحد |
| [[form.reset()]] | يرجّع الخانات للـ defaultValue |
| [[required]] و [[minLength]] و [[type="email"]] | validation المتصفح، والسيرفر لازم يتحقق تاني |`,
          lines: [
            R`component فورم تواصل بياخد من الأب prop اسمه [[onSend]]: دالة async بتستلم البيانات كـ object نصوص وترجّع Promise. الفورم مش عارف البيانات رايحة فين (API ولا غيره)، وده بيخليه سهل تختبره بدالة وهمية.`,
            R`handler الإرسال، و [[async]] عشان هنستنى [[onSend]] تخلص قبل ما نفضّي الفورم. و [[FormEvent<HTMLFormElement>]] بيقول لـ TypeScript إن [[e.currentTarget]] هو الفورم نفسه.`,
            R`بيمنع المتصفح من سلوكه الافتراضي: إنه يبعت الفورم ويعمل reload للصفحة كلها. من غيره، الصفحة هتتعمل لها refresh قبل ما الكود اللي بعده يكمّل وأي state هتضيع.`,
            R`بنحفظ الفورم في متغير **قبل** أي [[await]]. React بتحط [[currentTarget]] على الـ event طول ما الـ handler شغال بشكل متزامن بس، وبعد أول [[await]] بيبقى [[null]]، فـ [[e.currentTarget.reset()]] بعد الـ await كانت هترمي error.`,
            R`[[new FormData(form)]] بيقرا قيمة كل خانة ليها [[name]] من الـ DOM مباشرة، و [[Object.fromEntries]] بيحوّلها object زي [[{ email: '...', message: '...' }]]. الخانة اللي ملهاش [[name]] مش هتتبعت. و [[await]] بيوقف هنا لحد ما الإرسال يخلص، ولو [[onSend]] رمت error السطر اللي بعده مش هيتنفذ فالكلام مش هيضيع.`,
            R`بيرجّع كل خانة لقيمتها الأولى ([[defaultValue]]) بعد ما الإرسال نجح. ده method بتاع الفورم في المتصفح نفسه، ومش محتاج أي state.`,
            R`قفلة [[handleSubmit]].`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان الـ JSX متقسّم على كذا سطر.`,
            R`[[onSubmit]] بيتنادى لما الفورم يتبعت بأي طريقة: الضغط على الزرار أو Enter جوه خانة. لاحظ إننا بنعدّي [[handleSubmit]] نفسها مش [[handleSubmit()]]، لأن الأقواس هتشغّلها وقت الرسم مش وقت الإرسال.`,
            R`خانة uncontrolled: مفيش [[value]] ولا [[onChange]]، و [[defaultValue]] بتحط القيمة الأولى بس والمتصفح يمسك الباقي، فالكتابة مبتعملش re-render. و [[type="email"]] و [[required]] بيخلوا المتصفح يرفض الإرسال ويعرض رسالة لو فاضية أو مش إيميل، و [[name]] هو اسم الخانة في [[FormData]].`,
            R`نفس الفكرة لخانة الرسالة: [[required]] و [[minLength={10}]] (رقم بين أقواس عشان ده JSX)، فالمتصفح مش هيبعت الفورم لو أقل من ١٠ حروف.`,
            R`زرار جوه [[form]] من غير [[type]] بيبقى [[type="submit"]] افتراضيًا، فالضغط عليه بيبعت الفورم ويشغّل [[onSubmit]]. لو عايز زرار جوه الفورم ميبعتش، اكتب له [[type="button"]].`,
            R`قفلة الـ [[form]]: كل الخانات والزراير اللي فوق جواه، فالـ submit بيلمّهم كلهم.`,
            R`قفلة القوس اللي اتفتح بعد [[return]].`,
            R`قفلة [[ContactForm]].`,
          ],
          sol: R`بعد الـ await هتلاقي [[TypeError: Cannot read properties of null (reading 'reset')]]. [[currentTarget]] بيشاور على العنصر اللي الـ handler متسجّل عليه طول ما الـ event شغال بس، وبعد ما الجزء المتزامن يخلص بيبقى null. الـ await كده خرج من الـ event، عشان كده بتخزن [[e.currentTarget]] في متغير قبله.

من غير [[name]] على الـ textarea البيانات هتبقى [[{ email: 'you@example.com' }]] بس: FormData بتجمع الخانات اللي ليها name بس، مش id ولا label. ولو [[required]] لسه عليها المتصفح هيمنع الإرسال لو فاضية، لكن القيمة مش هتوصلك برضه.`
        },
        {
          cmd: "controlled ولا uncontrolled؟",
          title: "الفرق بين controlled و uncontrolled components، وتختار إمتى؟",
          desc: R`Controlled: قيمة الخانة جاية من state ([[value]] مع [[onChange]])، فـ React مصدر الحقيقة، وتقدر تتحقق وانت بتكتب وتغيّر القيمة من الكود. Uncontrolled: الـ DOM بيمسك القيمة ([[defaultValue]])، وبتقراها وقت الإرسال بـ FormData أو ref، وده أخف (مفيش render مع كل حرف). react-hook-form uncontrolled من جوه عشان الأداء، و Actions في React 19 بتشتغل بـ FormData. أختار controlled لما محتاج القيمة لحظيًا (زرار بيتقفل، أو بحث بيفلتر، أو خانة بتأثر على خانة)، و uncontrolled أو RHF للفورمات العادية. ونفس الفكرة في الـ components بتاعتي: أدعم الاتنين بـ [[value]] و [[defaultValue]] (درس controlled ولا uncontrolled API).`,
          example: R`<input value={email} onChange={e => setEmail(e.target.value)} />
<input name="email" defaultValue="" />
<input type="file" name="avatar" />`,
          try: R`اكتب فورم بخانتين بالطريقتين، وحط [[console.log('render')]] واكتب ١٠ حروف في كل واحد. وبعدين اشرح ليه [[<input type="file">]] دايمًا uncontrolled.`,
          flag: "script",
          deep: {
            why: "بيختبر إنك بتختار الأداة حسب الحاجة، وفاهم تمن كل اختيار (renders مقابل تحكم).",
            how: R`نقط أكتر: التحذير «A component is changing an uncontrolled input to be controlled» بيجي لما [[value]] تبدأ [[undefined]] وبعدين تبقى نص (الحل [[?? '']]). و [[value]] من غير onChange بيعمل الخانة read-only. والـ file input قيمته [[File]] والمتصفح مبيسمحش للكود يحطها لأسباب أمان. و reset للـ uncontrolled بـ [[form.reset()]] أو تغيير الـ key.`,
            when: R`«ليه react-hook-form أسرع من Formik؟» (uncontrolled وrenders أقل)، و «إزاي تعمل reset لفورم uncontrolled؟»، و «صمم API لـ component بتاعك يدعم الاتنين».`,
            mistakes: R`«uncontrolled غلط ودايمًا استخدم controlled». و «controlled أبطأ دايمًا» (لفورم صغير الفرق مش محسوس). ونسيان الـ file input.`
          },
          teach: R`## الفكرة: مين ماسك القيمة، React ولا المتصفح؟

المثال ٣ خانات، كل واحدة شكل. جربناهم في Vite + React 19.3 في Chrome headless، ومع [[console.log('render ...')]] في كل component، وكتبنا ١٠ حروف في كل خانة.

---

## ١. controlled

~~~text المثال
<input value={email} onChange={e => setEmail(e.target.value)} />
~~~

- [[value={email}]]: القيمة اللي ظاهرة في الخانة **جاية من state**. React هي مصدر الحقيقة.
- [[onChange]]: مع كل حرف، [[e.target.value]] (النص اللي في الخانة دلوقتي) بيروح لـ [[setEmail]]، فيحصل render، والخانة تتعرض بالقيمة الجديدة.

لو شلت [[onChange]]، الخانة بتبقى read-only لأن [[value]] ثابتة والكتابة مش بترجع لها. ولو [[email]] بدأت [[undefined]] وبعدين بقت نص، React بتطلع warning «A component is changing an uncontrolled input to be controlled»، والحل [[value={email ?? ''}]].

## ٢. uncontrolled

~~~text المثال
<input name="email" defaultValue="" />
~~~

- [[defaultValue]]: قيمة **أولى** بس. بعدها المتصفح بيمسك القيمة، و React مبتعرفش انت كتبت إيه.
- [[name="email"]]: الاسم اللي هتقرا بيه القيمة وقت الإرسال:

~~~text وقت الإرسال
new FormData(form).get('email')
~~~

## ٣. الملف: دايمًا uncontrolled

~~~text المثال
<input type="file" name="avatar" />
~~~

جربنا نحط قيمة فيه من JavaScript:

~~~text الناتج (Chrome)
InvalidStateError: Failed to set the 'value' property on 'HTMLInputElement': This input element accepts a filename, which may only be programmatically set to the empty string.
~~~

يعني المسموح بس [['']] (تفضيته). ليه؟ لو موقع يقدر يكتب مسار ملف ويبعت الفورم، يقدر يسرق ملف من جهازك من غير ما تختاره. فمينفعش [[value]] من state، وبتقراه من [[FormData]] أو ref.

---

## ٤. الناتج: كام render؟

~~~text الناتج (Chrome) بعد ١٠ حروف في كل خانة
controlled    10 renders
uncontrolled  0 renders
submit:       submitted email = abcdefghij
~~~

الـ uncontrolled اترسم مرة واحدة بس لما الصفحة فتحت، والكتابة مكلّفتش أي render، والقيمة وصلت كاملة وقت الإرسال من [[FormData]].

---

## ٥. تختار إمتى؟

| محتاج | استخدم |
|---|---|
| القيمة لحظيًا: زرار بيتقفل، بحث بيفلتر وانت بتكتب، خانة بتأثر على خانة | controlled |
| فورم عادي بيتقري وقت الإرسال | uncontrolled أو react-hook-form (uncontrolled من جوه، عشان كده renders أقل) |
| Actions في React 19 | بتاخد [[FormData]]، يعني uncontrolled |
| ملف | uncontrolled دايمًا |
| reset لفورم uncontrolled | [[form.reset()]] أو غيّر الـ [[key]] |

ولو بتعمل component لغيرك: ادعم الاتنين، [[value]] + [[onChange]] أو [[defaultValue]] (درس controlled ولا uncontrolled API).

---

## الخلاصة

- controlled: [[value]] + [[onChange]]، render مع كل حرف، وتحكم كامل.
- uncontrolled: [[defaultValue]] + [[name]]، المتصفح ماسك القيمة، وبتقراها وقت الإرسال.
- الفرق في الأداء مش محسوس في فورم صغير. اختار حسب محتاج القيمة إمتى.`,
          lines: [
            "controlled: القيمة من state وكل حرف بيرجع لها، يعني render مع كل حرف.",
            "uncontrolled: قيمة أولى والمتصفح يمسك الباقي، وتتقري بالـ name وقت الإرسال.",
            "الملفات دايمًا uncontrolled: الكود ميقدرش يحط ملف في الخانة."
          ],
          sol: R`الـ controlled بيطبع render مع كل حرف (١٠ مرات)، والـ uncontrolled مرة واحدة بس. الـ file input: المتصفح مش بيسمح لـ JavaScript يحط قيمة فيه (غير إنه يفضّيه)، عشان موقع ميقدرش يختار ملف من جهازك ويرفعه من غير ما تختاره انت، فمينفعش يبقى [[value]] من state.`
        }
      ]
    }
]);
