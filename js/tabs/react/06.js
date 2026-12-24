// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الفورمات والصفحات",
      l: 2,
      n: "فورم بـ validation حقيقي، وصفحات كل واحدة ليها URL، وصفحات محتاجة تسجيل دخول",
      items: [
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
          cmd: "react-hook-form + zod",
          title: "فورم فيه validation ورسايل خطأ من غير state لكل خانة",
          desc: R`react-hook-form بيدير الفورم كله: القيم، والأخطاء، وحالة الإرسال، من غير render مع كل حرف. و zod بيوصف شكل البيانات مرة واحدة، و [[zodResolver]] بيربطهم، فمن نفس الـ schema بيطلع الـ validation والـ type بتاع TypeScript.

[[register('email')]] بيوصّل الخانة، و [[handleSubmit]] مبينادي دالتك غير لو البيانات سليمة، و [[formState.errors]] فيه رسالة كل خانة. والأخطاء اللي بتيجي من السيرفر (باسورد غلط، أو إيميل مستخدم) بتتحط في نفس المكان بـ [[setError]]، فتظهر زي أي خطأ validation.`,
          example: R`import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({ email: z.email('Enter a valid email'), password: z.string().min(8, 'At least 8 characters') })
type LoginInput = z.infer<typeof schema>

export function LoginForm({ onLogin }: { onLogin: (data: LoginInput) => Promise<Response> }) {
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<LoginInput>({ resolver: zodResolver(schema) })
  async function onSubmit(data: LoginInput) {
    const res = await onLogin(data)
    if (res.status === 401) setError('password', { message: 'Wrong email or password' })
    else if (!res.ok) setError('root.server', { message: 'Server error, try again' })
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <input type="email" aria-label="Email" {...register('email')} />
      <input type="password" aria-label="Password" {...register('password')} />
      {(errors.email || errors.password) && <p role="alert">{errors.email?.message ?? errors.password?.message}</p>}
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
      <button disabled={isSubmitting}>Log in</button>
    </form>
  )
}`,
          try: R`[[npm i react-hook-form zod @hookform/resolvers]]، وابعت onLogin بترد بعد ثانيتين: [[() => new Promise(r => setTimeout(() => r(new Response(null, { status: 401 })), 2000))]]. جرّب باسورد ٣ حروف (رسالة zod ومفيش طلب)، وبعدين بيانات سليمة: الزرار يتقفل ثانيتين وبعدين «Wrong email or password». اكتب حرف زيادة في الباسورد وشوف الرسالة بتروح فين. وبعدين غيّر الـ status لـ 500.`,
          flag: "script",
          deep: {
            why: R`فورم فيه ٨ خانات بـ controlled inputs معناه ٨ state، و onChange لكل واحدة، و validation مكتوب بإيدك، ورسايل، و isSubmitting، وكل حرف بيعيد رسم الفورم كله. والـ backend بيكتب نفس قواعد الـ validation تاني. وأخطاء السيرفر بتتعرض في toast منفصل بعيد عن الخانة الغلط. RHF و zod بيحلّوا التلاتة.`,
            how: R`[[register('email')]] بيرجّع [[name]] و [[onChange]] و [[onBlur]] و [[ref]]، والـ spread بيحطهم على الخانة. RHF بيقرا القيم من الـ DOM عن طريق الـ ref، يعني uncontrolled، فمفيش render مع كل حرف. والـ component بيعيد الرسم بس لما حاجة انت بتقراها من [[formState]] تتغير (زي [[errors]] أو [[isSubmitting]])، لأن formState مراقَب: اللي مش بتقراه مش بيتتبع.

[[handleSubmit(onSubmit)]] بيعمل preventDefault، ويمرر القيم على الـ resolver (يعني [[schema.parse]])، لو فيه أخطاء يحطها في errors ويعمل focus على أول خانة غلط، ولو سليمة ينادي onSubmit بالبيانات بعد ما zod حوّلها. و isSubmitting بتفضل true طول ما الـ promise بتاعة onSubmit شغالة، عشان كده الـ await مهم.

الـ validation افتراضيًا بيحصل عند الإرسال، وبعد أول محاولة بيتعاد مع كل تغيير عشان الرسالة تختفي أول ما المستخدم يصلّح. و [[mode: 'onBlur']] بيغيّر ده.

[[setError('password', ...)]] بيحط خطأ على خانة بعينها، وبيتمسح لوحده أول ما الخانة تتعاد validation (المستخدم كتب حرف)، وده اللي انت عايزه: «الباسورد غلط» ملوش معنى بعد ما غيّره. أما [[root.server]] فخطأ مش تبع خانة، بيتمسح مع أول submit جديد. ولو السيرفر رجّع أخطاء لكل خانة (زي [[{ fieldErrors: { email: [...] } }]])، لف عليها ونادي setError لكل واحدة (الدرس الجاي بعد الجاي).

في Zod 4 [[z.email()]] بقت top-level ([[z.string().email()]] لسه شغالة بس deprecated)، والرسالة ممكن تتبعت string مباشرة. و [[z.infer<typeof schema>]] بيطلّع الـ type، فمفيش interface منفصل يتلخبط مع الـ schema.

والـ components اللي مش input عادي (date picker من مكتبة، أو select من shadcn) بتستخدم [[<Controller>]]، والـ lists اللي بتكبر وتصغر [[useFieldArray]] (الدرس الجاي). وأحسن حاجة: الـ schema نفسها تتحط في ملف مشترك والـ backend يعمل بيها parse للـ body.`,
            when: "أي فورم فيه أكتر من ٣ خانات أو validation حقيقي: تسجيل، ودفع، وإعدادات، وفورم admin لمنتج.",
            mistakes: R`الـ validation في الفرونت بس، والـ API بيقبل أي حاجة. ونسيان [[noValidate]] فرسايل المتصفح تطلع قبل رسايلك. و [[type="number"]] من غير [[z.coerce.number()]] أو [[valueAsNumber]]، فالقيمة بتوصل string والـ schema ترفض. و onSubmit مش بترجع promise (نسيت await) فـ isSubmitting بترجع false على طول والمستخدم يدوس مرتين. و [[setError]] على اسم خانة مش موجود في الفورم، فالرسالة متظهرش في أي حتة. وتقول «إيميل مش موجود» أو «باسورد غلط» كل واحدة لوحدها في صفحة الدخول: كده بتقول للمهاجم أنهي إيميلات متسجلة، فرسالة واحدة للاتنين.`
          },
          teach: R`## الفكرة: zod يوصف البيانات، و RHF يدير الفورم

ده فورم دخول فيه ٣ أنواع رسايل: غلط في الشكل (zod بيقوله قبل أي طلب)، وغلط من السيرفر في خانة (باسورد غلط)، وغلط عام من السيرفر. والخانات uncontrolled، فمفيش render مع كل حرف. اتشغّل في Vite 8.3 + React 19.3 + react-hook-form 7.89 + zod 4.6 + @hookform/resolvers 5.9، في Chrome headless والكتابة بـ Playwright.

---

## ١. الـ imports

~~~text LoginForm.tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
~~~

| الـ import | من فين | دوره |
|---|---|---|
| [[useForm]] | [[react-hook-form]] (RHF) | الـ hook اللي بيدير الفورم كله |
| [[zodResolver]] | [[@hookform/resolvers/zod]] | الجسر: بيخلي RHF يستخدم schema بتاعة zod في الـ validation |
| [[z]] | [[zod]] | كل أدوات وصف البيانات |

التلاتة بيتسطبوا بـ [[npm i react-hook-form zod @hookform/resolvers]].

## ٢. الـ schema والـ type

~~~text LoginForm.tsx
const schema = z.object({ email: z.email('Enter a valid email'), password: z.string().min(8, 'At least 8 characters') })
type LoginInput = z.infer<typeof schema>
~~~

- [[z.object({...})]]: «object فيه الخانات دي».
- [[z.email('...')]]: نص لازم يبقى إيميل صحيح، والنص بين القوسين رسالة الخطأ. (في Zod 4 بقت كده، والقديمة [[z.string().email()]] لسه شغالة بس deprecated.)
- [[z.string().min(8, '...')]]: نص، طوله ٨ على الأقل.
- [[typeof schema]]: نوع المتغير [[schema]] في TypeScript. و [[z.infer<...>]] بيطلّع منه نوع البيانات: [[{ email: string; password: string }]]. كده الـ type والقواعد مكتوبين مرة واحدة.

## ٣. [[useForm]]

~~~text LoginForm.tsx
const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<LoginInput>({ resolver: zodResolver(schema) })
~~~

- [[useForm<LoginInput>]]: الفورم ده شكل بياناته [[LoginInput]]، فـ TypeScript هيتأكد من أسماء الخانات.
- [[resolver: zodResolver(schema)]]: الـ validation من الـ schema.
- اللي بناخده (destructuring):

| الاسم | بيعمل إيه |
|---|---|
| [[register]] | بيوصّل خانة بالفورم |
| [[handleSubmit]] | بيلف دالة الإرسال بتاعتنا |
| [[setError]] | يحط خطأ بإيدنا (من السيرفر) |
| [[formState: { errors, isSubmitting }]] | [[errors]] رسايل كل خانة، و [[isSubmitting]] الطلب شغال ولا لأ |

[[formState: { errors, isSubmitting }]] ده destructuring متداخل: خد [[formState]] ومنه خد الاتنين دول.

## ٤. [[onSubmit]] وأخطاء السيرفر

~~~text LoginForm.tsx
async function onSubmit(data: LoginInput) {
  const res = await onLogin(data)
  if (res.status === 401) setError('password', { message: 'Wrong email or password' })
  else if (!res.ok) setError('root.server', { message: 'Server error, try again' })
}
~~~

- الدالة دي مش بتتنادى غير لو zod قال البيانات سليمة.
- [[await onLogin(data)]]: الأب بيبعت ويرجّع [[Response]] (نفس اللي [[fetch]] بيرجّعه).
- [[res.status === 401]]: 401 = Unauthorized، يعني البيانات غلط. [[setError('password', ...)]] بيحط الرسالة على خانة الباسورد، كأنها جاية من zod.
- [[!res.ok]]: [[ok]] بـ [[true]] لو الـ status من 200 لـ 299. أي فشل تاني (500 مثلًا) يروح [[root.server]]: خطأ مش تبع خانة. [[root]] مكان RHF المخصص للأخطاء العامة، و [[server]] اسم احنا اخترناه.

## ٥. الـ JSX

~~~text LoginForm.tsx
<form onSubmit={handleSubmit(onSubmit)} noValidate>
  <input type="email" aria-label="Email" {...register('email')} />
  <input type="password" aria-label="Password" {...register('password')} />
  {(errors.email || errors.password) && <p role="alert">{errors.email?.message ?? errors.password?.message}</p>}
  {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
  <button disabled={isSubmitting}>Log in</button>
</form>
~~~

- [[handleSubmit(onSubmit)]]: بيرجّع handler بيعمل [[preventDefault]]، ويشغّل zod، ولو فيه أخطاء يحطها في [[errors]] ويعمل focus على أول خانة غلط، ولو سليمة ينادي [[onSubmit]].
- [[noValidate]]: يقفل رسايل المتصفح الجاهزة (اللي شفناها في الدرس اللي فات) عشان رسايلنا هي اللي تظهر.
- [[{...register('email')}]]: [[register]] بيرجّع object فيه [[name]] و [[onChange]] و [[onBlur]] و [[ref]]، والـ [[...]] (spread) بيحطهم كلهم props على الخانة. RHF بيقرا القيمة من الـ DOM عن طريق الـ [[ref]].
- [[A && <p>]]: لو [[A]] بـ [[true]] ارسم الـ [[<p>]]، غير كده ولا حاجة.
- [[errors.email?.message ?? errors.password?.message]]: [[?.]] لو [[errors.email]] مش موجود رجّع [[undefined]] بدل ما تقع. و [[??]] لو اللي على الشمال [[undefined]] أو [[null]] خد اللي على اليمين. يعني رسالة الإيميل، ولو مفيش فرسالة الباسورد.
- [[role="alert"]]: قارئ الشاشة بيقرا الرسالة أول ما تظهر.
- [[disabled={isSubmitting}]]: الزرار مقفول طول ما [[onSubmit]] شغالة، فمحدش يدوس مرتين.

---

## ٦. اللي حصل

[[onLogin]] بتطبع إنها اتنادت وترد بعد ثانيتين بـ 401. وفي كل خطوة طبعنا الرسايل وحالة الزرار والخانة اللي عليها الـ focus:

~~~text الناتج (Chrome، 401)
bad email + 3-char pw          alerts=["Enter a valid email"] disabled=false focus=Email
fixed email                    alerts=["At least 8 characters"] disabled=false focus=Email
fixed password                 alerts=[] disabled=false focus=Password
0.3s after submit              alerts=[] disabled=true focus=null
2.3s after submit              alerts=["Wrong email or password"] disabled=false focus=null
typed one more char            alerts=[] disabled=false focus=Password
~~~

~~~text الـ Console
[log] onLogin called {"email":"sara@example.com","password":"secret123"}
~~~

| الخطوة | ليه |
|---|---|
| إيميل [[sara]] وباسورد ٣ حروف | zod لقى الاتنين غلط، والـ JSX بيعرض أول واحدة. الـ focus راح لأول خانة غلط. و [[onLogin]] متنادتش |
| صلّحنا الإيميل | بعد أول submit، RHF بيعيد الـ validation مع كل تغيير، فرسالة الإيميل راحت وظهرت رسالة الباسورد |
| صلّحنا الباسورد | مفيش أخطاء |
| بعد الإرسال بـ 0.3s | [[isSubmitting]] بـ [[true]]، الزرار مقفول |
| بعد 2.3s | الـ 401 وصل، و [[setError]] حط الرسالة مكان رسايل zod بالظبط |
| كتبنا حرف | الخانة اتعاد الـ validation بتاعها وطلعت سليمة، فخطأ السيرفر اتمسح لوحده |

(الـ console بتاع Chrome طبّع كمان نصيحة إن خانة الباسورد يبقى عليها [[autocomplete="current-password"]]، ودي تحسين مش خطأ.)

### بـ 500

~~~text الناتج (Chrome، 500)
2.3s after submit              alerts=["Server error, try again"] disabled=false focus=null
typed one more char            alerts=["Server error, try again"] disabled=false focus=Password
~~~

خطأ الـ [[root.server]] مش تبع خانة، فالكتابة مش بتمسحه. بيتمسح مع الـ submit الجاي.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[z.object]] + [[z.infer]] | القواعد والـ type من مكان واحد |
| [[zodResolver(schema)]] | RHF يستخدم zod |
| [[{...register('x')}]] | يوصّل الخانة (uncontrolled عن طريق ref) |
| [[handleSubmit(onSubmit)]] | validation الأول، و onSubmit بس لو سليم |
| [[setError('field')]] | خطأ سيرفر تحت الخانة، بيتمسح لما المستخدم يعدّلها |
| [[setError('root.server')]] | خطأ عام، بيتمسح مع الـ submit الجاي |
| [[isSubmitting]] | true طول ما الـ promise بتاعة onSubmit شغالة، فلازم [[await]] |`,
          lines: [
            R`[[useForm]] هو الـ hook الرئيسي في react-hook-form (RHF): بيمسك قيم الخانات والأخطاء وحالة الإرسال، ومن غير ما يعمل re-render مع كل حرف.`,
            R`[[zodResolver]] جاي من مكتبة منفصلة ([[@hookform/resolvers]]): هو الوصلة اللي بتخلي RHF يتحقق من البيانات بـ schema مكتوبة بـ zod بدل قواعد تكتبها على كل خانة.`,
            R`[[z]] هو كل zod: منه بتبني وصف البيانات ([[z.object]] و [[z.string]] وغيرهم).`,
            R`الـ schema: [[email]] لازم يبقى إيميل صحيح و [[password]] نص ٨ حروف على الأقل، والنص اللي في كل قاعدة هو رسالة الخطأ اللي هتظهر للمستخدم. القواعد كلها في مكان واحد، مش متفرقة على الخانات.`,
            R`[[z.infer]] بيطلّع نوع TypeScript من الـ schema نفسها: [[{ email: string; password: string }]]. فلو ضفت خانة للـ schema، النوع بيتحدّث لوحده ومفيش نسختين يبعدوا عن بعض.`,
            R`الـ component بياخد [[onLogin]] اللي بتبعت الطلب وترجّع الـ [[Response]] زي ما هي. كده الفورم هو اللي يقرأ الـ status ويقرر يعرض أنهي رسالة، والـ API يتبدّل في الاختبار بسهولة.`,
            R`[[useForm]] بالـ resolver بيرجّع: [[register]] تربط كل خانة، و [[handleSubmit]] تلف دالة الإرسال، و [[setError]] تحط خطأ بإيدك (جاي من السيرفر)، ومن [[formState]] الأخطاء و [[isSubmitting]]. والـ component بيعمل re-render لما حاجة من اللي قريتها من [[formState]] تتغير بس.`,
            R`الدالة اللي هتبعت البيانات. [[handleSubmit]] مش هتناديها غير لو zod قال إن البيانات سليمة، فـ [[data]] هنا مضمونة إنها بالنوع [[LoginInput]].`,
            R`بتبعت وتستنى الرد. طول ما الـ [[await]] ده شغال، RHF بيخلي [[isSubmitting]] بـ [[true]]، وده اللي بيقفل الزرار تحت فمحدش يدوس مرتين ويبعت طلبين.`,
            R`لو السيرفر رد 401 (بيانات غلط)، بنحط خطأ على خانة [[password]] بنفسنا، فيظهر في نفس مكان رسايل zod بالظبط ومن غير كود عرض جديد.`,
            R`أي رد تاني مش ناجح (500 مثلًا): خطأ عام تحت [[root.server]]. الـ [[root]] في RHF للأخطاء اللي مش تبع خانة معينة، فمبتمنعش الإرسال الجاي.`,
            R`قفلة [[onSubmit]].`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان الـ JSX مكتوب على كذا سطر.`,
            R`[[handleSubmit(onSubmit)]] بترجّع handler جاهز: بيعمل [[preventDefault]]، ويشغّل zod، ويعرض الأخطاء أو ينادي [[onSubmit]]. هنا الأقواس صح لأن [[handleSubmit]] بترجّع دالة. و [[noValidate]] بيقفل رسايل المتصفح المدمجة (بتاعة [[type="email"]]) عشان رسايل zod هي اللي تظهر لوحدها.`,
            R`[[register('email')]] بترجّع object فيه [[name]] و [[onChange]] و [[onBlur]] و [[ref]]، و [[{...}]] بتفردهم كـ props على الـ input. كده RHF بيقرا القيمة من الـ DOM بالـ ref وقت الحاجة، والخانة تفضل uncontrolled. و [[aria-label]] اسم الخانة لقارئ الشاشة وللاختبارات.`,
            R`نفس الربط لخانة الباسورد تحت اسم [[password]]، و [[type="password"]] بيخبي الحروف. الاسم لازم يطابق اسم الخانة في الـ schema بالظبط، وإلا zod هيشوفها فاضية.`,
            R`لو فيه خطأ على الإيميل أو الباسورد، بنعرض رسالة واحدة: رسالة الإيميل لو موجودة، وإلا رسالة الباسورد. الرسالة دي ممكن تكون من zod أو من [[setError]] بتاعة 401. و [[role="alert"]] بيخلي قارئ الشاشة يقراها أول ما تظهر.`,
            R`الخطأ العام بتاع السيرفر، بيظهر بس لو [[setError('root.server')]] اتنادت. و [[?.]] لأن [[errors.root]] بتبقى [[undefined]] في العادي.`,
            R`الزرار بيتقفل طول ما الإرسال شغال. ومن غير [[type]] جوه فورم فهو submit، والضغطة بتشغّل [[handleSubmit]].`,
            R`قفلة الـ [[form]]: كل الخانات والزراير اللي فوق جواه، فالـ submit بيلمّهم كلهم.`,
            R`قفلة القوس اللي اتفتح بعد [[return]].`,
            R`قفلة [[LoginForm]].`,
          ],
          sol: R`الباسورد القصير: «At least 8 characters» تظهر ومفيش أي طلب (onLogin متنادتش). البيانات السليمة: الزرار بيبقى disabled ثانيتين، وبعدين «Wrong email or password» تحت الخانات. أول ما تكتب حرف في الباسورد الرسالة بتختفي، لأن RHF بيعيد الـ validation مع كل تغيير بعد أول submit، والخانة بقت سليمة فخطأ السيرفر بيتمسح.

مع 500 تظهر «Server error, try again» بدل رسالة الباسورد، وبتفضل لحد الـ submit الجاي.

لو الزرار مبيتقفلش، onSubmit مش بتستنى الـ promise (ناقص [[await]]). ولو الرسالة مش ظاهرة خالص، اتأكد إن اسم الخانة في setError هو نفسه اللي في register.`,
          solCode: R`<LoginForm
  onLogin={() => new Promise<Response>(r => setTimeout(() => r(new Response(null, { status: 401 })), 2000))}
/>
// وللتجربة التانية: { status: 500 }`
        },
        {
          cmd: "useFieldArray و Controller",
          title: "فورم فيه lines بتزيد وتقل، وخانات من مكتبات مش input عادي",
          desc: R`[[useFieldArray]] بيدير array جوه الفورم: فاتورة فيها أصناف، أو منتج ليه variants، أو أرقام تليفون. بيدّيك [[fields]] ترسمها، و [[append]] و [[remove]] و [[move]]، وكل خانة بتتسجّل باسم فيه الـ index: [[register($__btlines.$__{index}.item$__bt)]]، يعني [[lines.0.item]].

و [[<Controller>]] للخانات اللي مبتقبلش [[ref]] ولا [[onChange(event)]] عادي: date picker بيرجّع Date، أو Select من shadcn بيرجّع string في [[onValueChange]]، أو rich text editor. الـ Controller بيدّيك [[field.value]] و [[field.onChange]] و [[field.onBlur]] وانت توصّلهم للمكتبة.`,
          example: R`import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  customer: z.string().min(1, 'Required'),
  dueDate: z.date({ error: 'Pick a date' }),
  lines: z.array(z.object({ item: z.string().min(1, 'Required'), qty: z.number().int().positive() })).min(1, 'Add at least one line'),
})
type Invoice = z.infer<typeof schema>

export function InvoiceForm({ onSave }: { onSave: (data: Invoice) => void }) {
  const { register, control, handleSubmit, formState: { errors } } = useForm<Invoice>({
    resolver: zodResolver(schema),
    defaultValues: { customer: '', lines: [{ item: '', qty: 1 }] },
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'lines' })
  return (
    <form onSubmit={handleSubmit(onSave)} noValidate>
      <input aria-label="Customer" {...register('customer')} />
      <Controller control={control} name="dueDate" render={({ field }) => <DatePicker value={field.value} onChange={field.onChange} onBlur={field.onBlur} />} />
      {errors.dueDate && <p role="alert">{errors.dueDate.message}</p>}
      {fields.map((field, index) => (
        <div key={field.id}>
          <input aria-label={$__btItem $__{index + 1}$__bt} {...register($__btlines.$__{index}.item$__bt)} />
          <input aria-label={$__btQty $__{index + 1}$__bt} type="number" {...register($__btlines.$__{index}.qty$__bt, { valueAsNumber: true })} />
          <button type="button" onClick={() => remove(index)}>Remove</button>
        </div>
      ))}
      {errors.lines?.root && <p role="alert">{errors.lines.root.message}</p>}
      <button type="button" onClick={() => append({ item: '', qty: 1 })}>Add line</button>
      <button>Save</button>
    </form>
  )
}`,
          try: R`اعمل [[DatePicker]] بسيط: [[<input type="date">]] بياخد [[value?: Date]] ويرجّع في onChange [[new Date(e.target.value)]] لو فيه قيمة و [[undefined]] لو الحقل فاضي (من غيرها مسح التاريخ بيوقّع الصفحة). شغّل الفورم: امسح السطر الوحيد ودوس Save واقرا الرسايل. بعدين ضيف سطرين، واكتب في التاني [[Pen]] و [[3]]، واطبع البيانات في onSave. وأخيرًا امسح السطر الأول من سطرين مكتوبين، واتأكد إن اللي فضل ظاهر هو نفسه اللي بيتبعت.`,
          flag: "script",
          deep: {
            why: R`الفواتير، والطلبات، والـ variants، وأسئلة الاستبيان، كلها lists جوه فورم، والمستخدم بيضيف ويمسح ويرتّب. لو عملتها بـ [[useState]] لـ array بإيدك، هتكتب منطق الإضافة والمسح والـ ids والأخطاء لكل سطر، وهتتلخبط مع RHF. وخانات المكتبات (date pickers و selects و color pickers) مبتشتغلش مع [[register]] لأنها مش [[<input>]] حقيقي.`,
            how: R`[[useFieldArray({ control, name: 'lines' })]] بيقرا الـ array من الفورم ويرجّع [[fields]]: نفس العناصر ومعاها [[id]] ثابت بيعمله هو. الـ id ده هو الـ key الصح، مش الـ index، لأن لما تمسح سطر من النص الـ indexes بتتزحلق (نفس درس key في المستوى الأول). و [[append]] و [[remove]] بيعدّلوا قيم الفورم نفسها، والـ validation بيشوف الـ array كلها.

الأسماء المتداخلة: [[lines.1.qty]] بيقول لـ RHF «خانة qty في السطر التاني»، و TypeScript بيتحقق من الاسم ده من نوع الفورم، فلو كتبت [[lines.1.qtty]] هيطلع error. و [[valueAsNumber: true]] بيحوّل النص لرقم قبل zod، وإلا [[z.number()]] هيرفض.

أخطاء الـ array ليها مكانين: [[errors.lines?.[1]?.item]] لخطأ في سطر معين، و [[errors.lines?.root]] للقاعدة على الـ array كلها ([[min(1)]]).

الـ Controller: بدل ref، بيسجّل الخانة ويدّيك [[field]] فيه [[value]] و [[onChange]] (بياخد القيمة نفسها مش event) و [[onBlur]] و [[name]] و [[ref]] (لو المكتبة بتقبل ref، ابعته عشان الـ focus على أول خطأ يشتغل). و [[fieldState]] فيه [[error]] و [[isDirty]] للخانة دي. ولأن القيمة بقت في state الـ Controller، الخانة دي بقت controlled وبتعيد رسم نفسها بس مع كل تغيير، مش الفورم كله.

و [[z.date({ error: 'Pick a date' })]] في Zod 4: [[error]] هو الاسم الجديد لـ [[required_error]] و [[invalid_type_error]] القديمة.`,
            when: R`أي فورم فيه عدد متغير من العناصر (أصناف، ومرفقات، وروابط سوشيال، وأوقات عمل)، وأي خانة من مكتبة UI (shadcn Select و DatePicker و Combobox، و react-select، ومحررات النصوص).`,
            mistakes: R`[[key={index}]] بدل [[field.id]]: أي state جوه السطر (مفتوح، أو focus، أو state بتاعة picker) بتتزحلق للسطر الغلط لما تمسح من النص. و [[register]] على component من مكتبة ملوش ref ولا onChange عادي: القيمة بتفضل undefined. وتنسى [[defaultValues]] للـ array فأول render مفيش أسطر. و [[type="number"]] من غير [[valueAsNumber]]. وتستخدم [[watch()]] للفورم كله عشان تحسب الإجمالي، فكل حرف يعيد رسم كل حاجة: [[useWatch({ control, name: 'lines' })]] في component صغير للإجمالي بس أحسن.`
          },
          teach: R`## الفكرة: list جوه الفورم، وخانة مش input عادي

فاتورة: اسم عميل، وتاريخ استحقاق من «date picker»، وعدد أسطر بيزيد ويقل. [[useFieldArray]] بيدير الأسطر، و [[Controller]] بيوصّل الـ date picker بالفورم. اتشغّل في Vite 8.3 + React 19.3 + react-hook-form 7.89 + zod 4.6 في Chrome headless، والكتابة بـ Playwright، و [[DatePicker]] هو اللي في الـ solCode.

---

## ١. الـ schema

~~~text InvoiceForm.tsx
const schema = z.object({
  customer: z.string().min(1, 'Required'),
  dueDate: z.date({ error: 'Pick a date' }),
  lines: z.array(z.object({ item: z.string().min(1, 'Required'), qty: z.number().int().positive() })).min(1, 'Add at least one line'),
})
type Invoice = z.infer<typeof schema>
~~~

- [[z.string().min(1, 'Required')]]: نص مش فاضي.
- [[z.date({ error: 'Pick a date' })]]: لازم **object من نوع Date** (مش نص زي [['2026-11-01']]). [[error]] في Zod 4 رسالة أي فشل هنا: فاضي ([[undefined]]) أو Date بايظ.
- [[z.array(z.object({...}))]]: array كل عنصر فيها object بالشكل ده. جوه: [[item]] نص مش فاضي، و [[qty]] رقم [[int()]] (صحيح) و [[positive()]] (أكبر من صفر).
- [[.min(1, '...')]] على الـ array نفسها: عنصر واحد على الأقل.

جرّبنا الـ schema لوحدها بـ [[safeParse]] على بيانات غلط، ودي الرسايل اللي طلعت (كل واحدة بالـ path بتاعها):

~~~text node
dueDate: Pick a date
lines.0.item: Required
lines.0.qty: Too small: expected number to be >0
lines.1.qty: Invalid input: expected number, received NaN
~~~

الـ path [[lines.0.item]] هو نفسه الاسم اللي هنسجّل بيه الخانة تحت.

## ٢. [[useForm]] و [[defaultValues]]

~~~text InvoiceForm.tsx
const { register, control, handleSubmit, formState: { errors } } = useForm<Invoice>({
  resolver: zodResolver(schema),
  defaultValues: { customer: '', lines: [{ item: '', qty: 1 }] },
})
~~~

- [[control]]: الجديد هنا. object داخلي بيربط الفورم بأي hook أو component تاني من RHF ([[useFieldArray]] و [[Controller]]).
- [[defaultValues]]: القيم الأولى. من غيرها [[lines]] هتبقى [[undefined]] ومفيش ولا سطر يترسم. و [[dueDate]] مش موجود فيها، فبيبدأ [[undefined]].

## ٣. [[useFieldArray]]

~~~text InvoiceForm.tsx
const { fields, append, remove } = useFieldArray({ control, name: 'lines' })
~~~

- [[name: 'lines']]: الـ array اللي هيديرها.
- [[fields]]: نفس عناصر [[lines]]، ومع كل واحد [[id]] بيعمله RHF ومبيتغيرش طول عمر السطر.
- [[append(obj)]]: يضيف سطر في الآخر. [[remove(i)]]: يمسح السطر رقم [[i]]. (وفيه كمان [[move]] و [[insert]] و [[swap]].)

## ٤. الخانات العادية

~~~text InvoiceForm.tsx
<input aria-label="Customer" {...register('customer')} />
~~~

نفس الدرس اللي فات.

## ٥. [[Controller]] للـ date picker

~~~text InvoiceForm.tsx
<Controller control={control} name="dueDate" render={({ field }) => <DatePicker value={field.value} onChange={field.onChange} onBlur={field.onBlur} />} />
{errors.dueDate && <p role="alert">{errors.dueDate.message}</p>}
~~~

- [[register]] بيفترض [[<input>]] حقيقي: بيحط [[ref]] ويقرا القيمة من الـ DOM، و [[onChange]] بياخد event. الـ date picker بتاع أي مكتبة بيرجّع **Date** مش event، فده مش هينفع.
- [[Controller]] بيمسك القيمة هو، ويدّيك في [[render]] object اسمه [[field]]:

| الحاجة | معناها |
|---|---|
| [[field.value]] | القيمة الحالية ([[Date]] أو [[undefined]]) |
| [[field.onChange(v)]] | ادّيله القيمة الجديدة نفسها (مش event) |
| [[field.onBlur()]] | الخانة اتسابت (عشان [[mode: 'onBlur']] و [[touched]]) |

- [[render={({ field }) => ...}]]: دالة بترجّع JSX، و [[({ field })]] destructuring للـ object اللي Controller بيبعته.

### الـ [[DatePicker]] من الـ solCode

~~~text DatePicker.tsx
value={value ? value.toISOString().slice(0, 10) : ''}
onChange={e => onChange(e.target.value ? new Date(e.target.value) : undefined)}
~~~

- [[<input type="date">]] قيمته نص [[YYYY-MM-DD]]. [[toISOString()]] بيرجّع [['2026-11-01T00:00:00.000Z']]، و [[.slice(0, 10)]] أول ١٠ حروف.
- [[new Date('2026-11-01')]]: نص لـ Date. ولو الخانة اتمسحت ([[e.target.value]] فاضي) نبعت [[undefined]]. [[new Date('')]] كان هيعمل Invalid Date، و [[toISOString()]] عليه بيرمي، وده اللي حصل لما جرّبنا النسخة القديمة ومسحنا التاريخ:

~~~text الـ Console
[pageerror] Invalid time value
[warning] An error occurred in the <DatePicker> component.
~~~

بالنسخة الحالية: المسح يرجّع [[undefined]]، و Save يعرض [["Pick a date"]].

## ٦. الأسطر

~~~text InvoiceForm.tsx
{fields.map((field, index) => (
  <div key={field.id}>
    <input aria-label={$__btItem $__{index + 1}$__bt} {...register($__btlines.$__{index}.item$__bt)} />
    <input aria-label={$__btQty $__{index + 1}$__bt} type="number" {...register($__btlines.$__{index}.qty$__bt, { valueAsNumber: true })} />
    <button type="button" onClick={() => remove(index)}>Remove</button>
  </div>
))}
~~~

- [[key={field.id}]]: الـ id الثابت، مش [[index]]. لما تمسح السطر الأول، التاني يبقى index صفر، بس الـ id بتاعه هو هو، فـ React عارفة إن ده نفس السطر.
- النص بين علامتين backtick ده template literal: [[$__{index}]] جواه بيتبدل بقيمة [[index]]. فالسطر الأول اسمه [[lines.0.item]] والتاني [[lines.1.item]]: نقطة ورقم يعني «العنصر ده في الـ array».
- [[{ valueAsNumber: true }]]: الخانة [[type="number"]] قيمتها في الـ DOM **نص** ([['3']]). الـ option ده بيخلي RHF ياخدها رقم ([[3]]) قبل zod، وإلا [[z.number()]] هيرفض.
- [[type="button"]] على Remove: من غيره الزرار جوه فورم يبقى submit، وكل مسح يبعت الفورم.

## ٧. خطأ الـ array و Add و Save

~~~text InvoiceForm.tsx
{errors.lines?.root && <p role="alert">{errors.lines.root.message}</p>}
<button type="button" onClick={() => append({ item: '', qty: 1 })}>Add line</button>
<button>Save</button>
~~~

- [[errors.lines?.root]]: الخطأ اللي على الـ array **كلها** (القاعدة [[min(1)]]). وأخطاء سطر بعينه في [[errors.lines?.[0]?.item]]، والمثال مش بيعرضها.
- [[append(...)]] لازم ياخد سطر كامل بالقيم الأولى.

---

## ٨. اللي حصل

[[onSave]] بتطبع البيانات، وطبعنا أسماء وقيم كل الـ inputs والرسايل في كل خطوة:

~~~text الناتج (Chrome)
initial inputs           ["customer=","=","lines.0.item=","lines.0.qty=1"]
removed line, Save       ["Pick a date","Add at least one line"] focus=Customer
two lines                ["customer=Acme","=2026-11-01","lines.0.item=Mug","lines.0.qty=1","lines.1.item=Pen","lines.1.qty=3"]
removed first            ["customer=Acme","=2026-11-01","lines.0.item=Pen","lines.0.qty=3"]
item empty, qty 0        [] focus=Item 1
~~~

~~~text الـ Console
>> Save 2 lines
[log] saved {"customer":"Acme","dueDate":"2026-11-01T00:00:00.000Z","lines":[{"item":"Mug","qty":1},{"item":"Pen","qty":3}]} dueDate instanceof Date: true
>> Save after remove
[log] saved {"customer":"Acme","dueDate":"2026-11-01T00:00:00.000Z","lines":[{"item":"Pen","qty":3}]} dueDate instanceof Date: true
~~~

| الخطوة | اللي حصل وليه |
|---|---|
| initial | خانة التاريخ ملهاش [[name]] (مش متسجلة بـ register)، والسطر الأول [[lines.0]] من الـ defaultValues |
| مسحنا السطر و Save | رسالة التاريخ ورسالة الـ array. الـ customer فاضي برضه بس مفيش سطر بيعرض رسالته، والـ focus راح عليه لأنه أول خانة غلط |
| سطرين | الأسماء بالـ index: [[lines.0]] و [[lines.1]] |
| Save | [[qty]] رقم مش نص، و [[dueDate]] من نوع Date ([[instanceof Date]] بـ true). وفي الـ JSON بيظهر نص لأن [[JSON.stringify]] بيحوّل الـ Date |
| مسحنا Mug | Pen بقى [[lines.0]] وكميته [[3]] اتنقلت معاه، والـ Save بعت سطر واحد |
| item فاضي و qty صفر | ولا رسالة ظاهرة (المثال مش بيعرض أخطاء الأسطر)، بس الـ Save اتمنع والـ focus راح على [[Item 1]] |

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[control]] | بيربط useFieldArray و Controller بالفورم |
| [[useFieldArray({ control, name })]] | [[fields]] للرسم، و [[append]] و [[remove]] للتعديل |
| [[key={field.id}]] | id ثابت للسطر، مش الـ index |
| [[lines.$__{index}.item]] | اسم خانة جوه سطر |
| [[valueAsNumber: true]] | نص الـ number input يبقى رقم قبل zod |
| [[Controller]] + [[field]] | لأي خانة مبتقبلش ref أو بترجّع قيمة مش event |
| [[errors.lines.root]] | خطأ الـ array كلها، و [[errors.lines[i].x]] خطأ سطر |`,
          lines: [
            R`من RHF: [[useForm]] للفورم، و [[useFieldArray]] لـ list خانات بتزيد وتقل (أسطر الفاتورة)، و [[Controller]] لربط component مش input عادي (زي date picker).`,
            R`[[zodResolver]] من [[@hookform/resolvers]]: بيخلي RHF يتحقق من الفورم كله بالـ schema اللي هنكتبها بـ zod.`,
            R`[[z]] من zod، اللي هنبني بيه وصف الفاتورة كلها، بما فيها الـ array بتاعة الأسطر.`,
            R`بداية الـ schema: object فيه تلات خانات، والقواعد ورسايلها كلها هنا.`,
            R`[[customer]] نص لازم يبقى فيه حرف واحد على الأقل، يعني إجباري، والرسالة [[Required]] لو فاضي. ([[z.string()]] لوحدها بتقبل النص الفاضي.)`,
            R`[[z.date]] بتطلب [[Date]] حقيقي مش نص زي [[2026-01-05]]، لأن الـ date picker بيرجّع [[Date]]. و [[error]] هي الرسالة لو القيمة مش [[Date]] (زي لما تبقى فاضية).`,
            R`[[lines]] array، كل عنصر فيها object: [[item]] نص إجباري و [[qty]] رقم صحيح ([[int]]) أكبر من صفر ([[positive]]). و [[.min(1)]] على الـ array نفسها بتمنع فاتورة من غير أي سطر، ورسالتها بتطلع على الـ array كلها مش على سطر.`,
            R`قفلة الـ schema.`,
            R`نوع الفاتورة من الـ schema: [[{ customer: string; dueDate: Date; lines: { item: string; qty: number }[] }]]، فالـ form والـ [[onSave]] الاتنين بيستخدموا نفس النوع.`,
            R`الـ component بياخد [[onSave]]: [[handleSubmit]] هتناديها بالفاتورة بعد ما zod يوافق بس.`,
            R`[[useForm]] بيرجّع [[register]] للخانات العادية، و [[control]] وده الـ object اللي [[useFieldArray]] و [[Controller]] لازم ياخدوه عشان يتربطوا بنفس الفورم، و [[handleSubmit]] والأخطاء.`,
            R`الـ resolver: كل تحقق في الفورم بيعدّي على الـ schema.`,
            R`القيم الأولى: عميل فاضي، وسطر واحد فيه صنف فاضي وكمية 1. من غير [[defaultValues]] للـ array، الفورم هيبدأ من غير ولا سطر، و [[fields]] هتبقى فاضية.`,
            R`قفلة إعدادات [[useForm]].`,
            R`[[useFieldArray]] على خانة [[lines]]: [[fields]] الأسطر اللي هترسمها (كل واحد معاه [[id]] ثابت بتعمله RHF)، و [[append]] تضيف سطر في الآخر، و [[remove(index)]] تشيل سطر. استخدم دول بدل ما تعدّل الـ array بإيدك عشان RHF يفضل عارف القيم والأخطاء.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان الـ JSX مكتوب على كذا سطر.`,
            R`[[handleSubmit(onSave)]] بتتحقق بالـ schema وتنادي [[onSave]] بالبيانات السليمة بس. و [[noValidate]] بيقفل رسايل المتصفح عشان رسايل zod تظهر لوحدها.`,
            R`خانة عادية: [[register('customer')]] بيدّيها [[name]] و [[onChange]] و [[onBlur]] و [[ref]]، فـ RHF يقرا القيمة من غير re-render مع كل حرف.`,
            R`الـ [[DatePicker]] component مش input، فمينفعش ياخد [[ref]] و [[register]]. [[Controller]] بيربطه بالفورم: [[render]] بتاخد [[field]] اللي فيه القيمة الحالية ([[field.value]]) و [[field.onChange]] اللي لازم تتنادى بالـ [[Date]] الجديدة، و [[field.onBlur]] عشان RHF يعرف إن الخانة اتلمست.`,
            R`رسالة خطأ التاريخ تظهر بس لو zod رفض [[dueDate]]، و [[role="alert"]] عشان قارئ الشاشة يقراها.`,
            R`بنرسم سطر لكل عنصر في [[fields]]، و [[index]] رقمه (0 و 1 و...) اللي هنستخدمه في أسماء الخانات وفي [[remove]].`,
            R`الـ [[key]] بيقول لـ React مين ده من الـ render اللي فات. بنستخدم [[field.id]] لأنه ثابت للسطر مهما اتحرك. لو استخدمت [[index]] ومسحت السطر الأول، React هيفتكر إن السطر التاني هو الأول ويحط فيه قيم غلط أو يحتفظ بـ state في المكان الغلط.`,
            R`اسم الخانة فيه رقم السطر: [[lines.0.item]] و [[lines.1.item]]، و RHF بيفهم النقط دي كمسار جوه الـ object، فالقيمة بتروح [[lines[0].item]] بالظبط. والـ [[aria-label]] برضه فيه الرقم عشان كل خانة اسمها مختلف.`,
            R`خانة الكمية بنفس الطريقة، و [[valueAsNumber: true]] بتخلي RHF يحوّل النص اللي في الخانة لرقم قبل ما zod يشوفه. من غيرها [[qty]] هتوصل [["3"]] نص و [[z.number()]] هترفضه. (الخانة الفاضية بتبقى [[NaN]] وبرضه zod بيرفضها.)`,
            R`زرار مسح السطر ده بـ [[remove(index)]]. و [[type="button"]] مهم: من غيره الزرار جوه الفورم هيبقى submit ويبعت الفورم بدل ما يمسح.`,
            R`قفلة الـ div بتاع السطر الواحد في الفاتورة.`,
            R`قفلة الـ arrow function بتاعة الـ [[map]]، وقفلة الـ [[{}]] اللي فتحت كود JS جوه الـ JSX.`,
            R`خطأ على الـ array كلها، زي «Add at least one line» لما كل الأسطر تتمسح. RHF بيحط أخطاء الـ array نفسها في [[errors.lines.root]]، وأخطاء كل سطر في [[errors.lines[0].item]] مثلًا.`,
            R`زرار إضافة سطر جديد في الآخر بقيم أولى كاملة (لازم تبعت كل الخانات). و [[type="button"]] عشان ميبعتش الفورم.`,
            R`زرار الإرسال: من غير [[type]] جوه فورم فهو submit، فبيشغّل [[handleSubmit(onSave)]].`,
            R`قفلة الـ [[form]]: كل الخانات والزراير اللي فوق جواه، فالـ submit بيلمّهم كلهم.`,
            R`قفلة القوس اللي اتفتح بعد [[return]].`,
            R`قفلة [[InvoiceForm]].`,
          ],
          sol: R`لما تمسح السطر الوحيد وتدوس Save يظهر «Add at least one line» و «Pick a date» (والـ customer فاضي كمان، بس المثال مفيهوش سطر بيعرض رسالته، فهتلاقي الـ focus راح على خانته بس). بعد ما تكمّل، onSave بتوصلها بيانات فيها سطرين [[{ item: 'Mug', qty: 1 }]] و [[{ item: 'Pen', qty: 3 }]]، والكمية رقم مش نص، و [[dueDate]] من نوع Date.

لما تمسح الأول من [[Mug]] و [[Pen]]، اللي يفضل ظاهر [[Pen]] واللي يتبعت سطر واحد [[{ item: 'Pen', qty: 3 }]] (الكمية اتنقلت مع السطر). ومعلومة: لو جرّبت [[key={index}]] في الفورم البسيط ده هتلاقي النتيجة نفسها، لأن RHF بيرجع يكتب القيم في الخانات بعد المسح. المشكلة بتظهر أول ما السطر يبقى component ليه state جوه (سطر مفتوح ولا مقفول، أو date picker ليه state داخلية، أو animation): الـ state دي بتتزحلق للسطر اللي بعده، زي درس key بالظبط. عشان كده الـ docs بتاعة RHF بتقول [[field.id]] دايمًا.

لو الكمية وصلت [[NaN]] أو zod قال «expected number»، ناقصك [[valueAsNumber]].`,
          solCode: R`function DatePicker({ value, onChange, onBlur }: { value?: Date; onChange: (d?: Date) => void; onBlur: () => void }) {
  return (
    <input
      aria-label="Due date"
      type="date"
      value={value ? value.toISOString().slice(0, 10) : ''}
      onChange={e => onChange(e.target.value ? new Date(e.target.value) : undefined)}
      onBlur={onBlur}
    />
  )
}
<InvoiceForm onSave={data => console.log(data)} />`
        },
        {
          cmd: "zod مشتركة مع الـ API",
          title: "schema واحدة للفورم وللـ API، وأخطاء السيرفر ترجع تحت الخانة الصح",
          desc: R`الـ validation في الفرونت للـ UX بس، والسيرفر لازم يتحقق تاني لأن أي حد يقدر يبعت request من غير الفورم. بدل ما تكتب القواعد مرتين، حط الـ schema في ملف مشترك ([[shared/schemas/signup.ts]]) والفرونت والـ API الاتنين يعملوا import منه.

والـ API لما يرفض يرجّع الأخطاء بنفس أسماء الخانات ([[z.flattenError(error).fieldErrors]])، والفورم يلف عليها بـ [[setError]]. كده «الإيميل ده متسجل» بتظهر تحت خانة الإيميل، مش في toast بعيد.`,
          example: R`// shared/schemas/signup.ts
import { z } from 'zod'
export const signupSchema = z.object({ email: z.email('Enter a valid email'), password: z.string().min(8, 'At least 8 characters') })
export type SignupInput = z.infer<typeof signupSchema>
// server: Express route (أو Route Handler في Next)
app.post('/api/signup', async (req, res) => {
  const parsed = signupSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ fieldErrors: z.flattenError(parsed.error).fieldErrors })
  if (await users.exists(parsed.data.email)) return res.status(409).json({ fieldErrors: { email: ['Email already registered'] } })
  res.status(201).json(await users.create(parsed.data))
})
// client: نفس الـ schema في الفورم، وأخطاء السيرفر لكل خانة
async function onSubmit(data: SignupInput) {
  const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  if (res.ok) return onDone()
  const body: { fieldErrors?: Partial<Record<keyof SignupInput, string[]>> } = await res.json().catch(() => ({}))
  for (const [field, messages] of Object.entries(body.fieldErrors ?? {})) setError(field as keyof SignupInput, { message: messages?.[0] })
  if (!body.fieldErrors) setError('root.server', { message: 'Something went wrong, try again' })
}`,
          try: R`اعمل ملف [[signup.ts]] فيه الـ schema، واستخدمه في فورم بـ [[zodResolver(signupSchema)]]. شغّل API صغير (Express أو MSW) بيرجّع 409 للإيميل [[taken@example.com]]. سجّل بيه وشوف الرسالة تحت خانة الإيميل. بعدين ابعت للـ API مباشرة بـ curl إيميل غلط وباسورد قصير وحقل زيادة [[role: "admin"]]، واقرا الرد.`,
          flag: "script",
          deep: {
            why: R`لو القواعد مكتوبة مرتين، هيختلفوا: الفرونت يقول الباسورد ٨ حروف والـ API يقبل ٦، أو العكس فالمستخدم يعدّي الفورم ويترفض من غير ما يعرف ليه. و «الإيميل متسجل» مينفعش يتعرف غير في السيرفر، فلازم طريق يرجّع بيه الخطأ للخانة الصح.`,
            how: R`zod مالوش علاقة بالمتصفح ولا بـ Node، فنفس الملف بيشتغل في الاتنين. في monorepo بيبقى package ([[packages/shared]] وتستورده [[@acme/shared]])، وفي Next.js ملف في [[lib/schemas]] بيستخدمه الفورم الـ client والـ Server Action الاتنين. المهم الملف ده ميعملش import لحاجة server-only (Prisma مثلًا)، وإلا هتدخل الـ bundle بتاع المتصفح.

[[safeParse]] مبترميش: بترجّع [[{ success, data }]] أو [[{ success: false, error }]]. و [[data]] هنا بعد التنضيف: zod بيشيل أي key مش في الـ schema (زي [[role]])، فمحدش يقدر يبعت [[role: 'admin']] ويتحفظ في الداتابيز (mass assignment). و [[z.flattenError(error)]] في Zod 4 بترجّع [[{ formErrors, fieldErrors: { email: ['...'] } }]]، وده شكل مناسب يرجع للفرونت كما هو.

في الفرونت، الـ response ليه تلات حالات: نجح، أو أخطاء لكل خانة (400 من zod أو 409 من قاعدة بيزنس)، أو حاجة تانية (500 أو الشبكة وقعت أو رد مش JSON، ومن هنا الـ [[.catch(() => ({}))]]). الأخطاء لكل خانة بتروح لـ setError بنفس الاسم، والباقي [[root.server]].

والرسايل: خليها في الـ schema بالإنجليزي أو كمفاتيح ترجمة ([['errors.email']]) والفرونت يترجمها بـ [[t(message)]]، عشان السيرفر ميعرفش لغة المستخدم.`,
            when: R`أي فورم ليه endpoint بتاعك: تسجيل، وطلب، وإعدادات. وأهم ما يكون في Next.js، لأن الـ Server Action والفورم في نفس المشروع، فمفيش عذر للتكرار.`,
            mistakes: R`validation في الفرونت بس، و API بيعمل [[db.user.create({ data: req.body })]]: أي حد يبعت [[role]] أو [[isVerified]]. والملف المشترك بيعمل import لـ Prisma أو [[process.env]] فيكسر build المتصفح أو يسرّب أسرار. والـ API بيرجّع رسالة نصية واحدة ([[Email taken]]) والفرونت مش عارف يحطها فين. و [[setError]] لأسماء مش موجودة في الفورم (السيرفر قال [[user_email]] والفورم [[email]]). وتعتمد إن أخطاء السيرفر دايمًا JSON: الـ proxy أو Nginx ممكن يرجّع HTML في 502.`
          },
          teach: R`## الفكرة: نفس الـ schema في المتصفح وفي السيرفر

المثال ٣ ملفات في صندوق واحد: الـ schema المشتركة، و route في Express بيتحقق بيها، و [[onSubmit]] في الفورم بيرجّع أخطاء السيرفر تحت خاناتها. اتشغّل كله: Express 5.2 بـ [[tsx]] على port 4797، والفورم في Vite 8.3 + React 19.3 + react-hook-form 7.89 + zod 4.6 (Vite بيعمل proxy لـ [[/api]] على الـ API)، والطلبات بـ curl وبـ Chrome headless.

---

## ١. الملف المشترك

~~~text shared/schemas/signup.ts
import { z } from 'zod'
export const signupSchema = z.object({ email: z.email('Enter a valid email'), password: z.string().min(8, 'At least 8 characters') })
export type SignupInput = z.infer<typeof signupSchema>
~~~

- نفس القواعد والرسايل اللي في درس react-hook-form، بس في ملف لوحده وعليه [[export]].
- [[export type]]: النوع كمان بيتصدّر، فالفورم والـ API الاتنين يستخدموه.
- الملف ده بيعمل import لـ zod بس. لو عمل import لـ Prisma أو [[process.env]]، الحاجات دي هتدخل الـ bundle بتاع المتصفح.

## ٢. الـ route في السيرفر

~~~text server/index.ts
app.post('/api/signup', async (req, res) => {
  const parsed = signupSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ fieldErrors: z.flattenError(parsed.error).fieldErrors })
  if (await users.exists(parsed.data.email)) return res.status(409).json({ fieldErrors: { email: ['Email already registered'] } })
  res.status(201).json(await users.create(parsed.data))
})
~~~

### [[app.post(path, handler)]]

Express: لما ييجي طلب [[POST]] على [[/api/signup]]، شغّل الدالة دي. [[req]] الطلب، و [[res]] الرد. و [[req.body]] بيبقى object لأن السيرفر فيه [[app.use(express.json())]] اللي بيحوّل الـ JSON.

### [[signupSchema.safeParse(req.body)]]

- [[parse]] بيرمي error لو البيانات غلط، و [[safeParse]] **مبيرميش**: بيرجّع [[{ success: true, data }]] أو [[{ success: false, error }]].
- [[parsed.data]] بعد التنضيف: zod بيشيل أي key مش في الـ schema.

### [[z.flattenError(parsed.error).fieldErrors]]

الـ error بتاع zod فيه list مفصّلة من المشاكل. [[z.flattenError]] (Zod 4) بيحوّلها لـ [[{ formErrors: [], fieldErrors: { email: ['...'] } }]]: كل خانة ومعاها array رسايلها. بناخد [[fieldErrors]] ونرجّعه.

### الـ status codes

| الكود | معناه | هنا |
|---|---|---|
| 400 | Bad Request: البيانات نفسها غلط | zod رفض |
| 409 | Conflict: البيانات سليمة بس بتتعارض مع حاجة موجودة | الإيميل متسجل، ودي قاعدة مينفعش تتعرف غير في السيرفر |
| 201 | Created: اتعمل حاجة جديدة | المستخدم اتعمل |

و [[return res.status(...).json(...)]]: الـ [[return]] بيوقف الدالة بعد الرد.

في تجربتنا [[users]] object صغير في الذاكرة فيه [[taken@example.com]] من الأول، و [[create]] بيطبع اللي وصله.

## ٣. الـ API بـ curl

~~~bash
curl -s -i -X POST http://localhost:4797/api/signup -H 'Content-Type: application/json' -d '{"email":"x","password":"1","role":"admin"}'
~~~

[[-X POST]] نوع الطلب، و [[-H]] header بيقول إن الـ body JSON، و [[-d]] الـ body، و [[-i]] بيطبع الـ status. اتشغّل في Git Bash على Windows:

~~~text الناتج
HTTP/1.1 400 Bad Request
{"fieldErrors":{"email":["Enter a valid email"],"password":["At least 8 characters"]}}
~~~

مفيش كلمة عن [[role]]: zod مبيعترضش على الـ keys الزيادة، بيتجاهلها. ونفس الطلب ببيانات سليمة ومعاها [[role: "admin"]]:

~~~text الناتج
HTTP/1.1 201 Created
{"id":"u2","email":"sara@example.com"}
~~~

~~~text log السيرفر
create() got {"email":"sara@example.com","password":"secret123"}
~~~

[[role]] موصلش لـ [[create]] خالص. ده اللي بيحمي من mass assignment (حد يبعت [[role: 'admin']] ويتحفظ). والإيميل المتسجل:

~~~text الناتج
HTTP/1.1 409 Conflict
{"fieldErrors":{"email":["Email already registered"]}}
~~~

نفس الشكل بالظبط اللي zod بيرجّعه، فالفرونت يتعامل معاهم بنفس الكود.

---

## ٤. [[onSubmit]] في الفورم

~~~text SignupForm.tsx
async function onSubmit(data: SignupInput) {
  const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  if (res.ok) return onDone()
~~~

- الدالة بتتنادى بعد ما [[zodResolver(signupSchema)]] وافق في المتصفح، يعني نفس الـ schema اتحققت مرتين.
- [[fetch]] بنفس شكل الـ curl. [[res.ok]] بـ true لأي status من 200 لـ 299.

~~~text SignupForm.tsx
  const body: { fieldErrors?: Partial<Record<keyof SignupInput, string[]>> } = await res.json().catch(() => ({}))
~~~

من جوه لبرة:

- [[keyof SignupInput]]: أسماء الخانات: [['email' | 'password']].
- [[Record<keyof SignupInput, string[]>]]: object لكل خانة array رسايل.
- [[Partial<...>]]: كل الخانات اختيارية (ممكن ييجي خطأ للإيميل بس).
- [[fieldErrors?]]: الـ [[?]] يعني الحقل نفسه ممكن ميبقاش موجود.
- [[res.json().catch(() => ({}))]]: لو الرد مش JSON (proxy رجّع HTML أو نص)، [[res.json()]] بيرمي، و [[.catch]] يرجّع object فاضي بدل ما الفورم يقع. الأقواس حوالين [[{}]] عشان الـ arrow function ترجّع object مش block فاضي.

~~~text SignupForm.tsx
  for (const [field, messages] of Object.entries(body.fieldErrors ?? {})) setError(field as keyof SignupInput, { message: messages?.[0] })
  if (!body.fieldErrors) setError('root.server', { message: 'Something went wrong, try again' })
}
~~~

- [[body.fieldErrors ?? {}]]: لو مفيش، object فاضي فالـ loop ميلفّش.
- [[Object.entries(obj)]]: أزواج [[[key, value]]]، و [[for (const [field, messages] of ...)]] بيفك كل زوج.
- [[field as keyof SignupInput]]: [[Object.entries]] بيدّي الـ key نوع [[string]]، فبنقول لـ TypeScript إنه اسم خانة.
- [[messages?.[0]]]: أول رسالة، و [[?.]] لو الـ array مش موجودة.
- مفيش [[fieldErrors]] خالص؟ رسالة عامة في [[root.server]].

---

## ٥. اللي حصل في المتصفح

زودنا على الفورم [[aria-invalid={!!errors.email}]] ورسالة تحت كل خانة. [[!!]] بيحوّل أي قيمة لـ true أو false.

~~~text الناتج (Chrome)
taken email              ["Email already registered"] aria-invalid=true
typed a char             [] aria-invalid=false
new email                [] aria-invalid=false
~~~

~~~text الـ Console
[net] POST /api/signup -> 409
[error] Failed to load resource: the server responded with a status of 409 (Conflict)
[net] POST /api/signup -> 201
[log] signed up!
~~~

- الـ 409 رجع، والرسالة ظهرت **تحت خانة الإيميل** والخانة اتعلّمت invalid. (سطر [[error]] ده Chrome بيطبعه لأي رد 4xx، مش error في الكود.)
- أول حرف اتكتب: الخانة اتعاد الـ validation بتاعها فالرسالة راحت.
- إيميل جديد: 201 و [[onDone]] اتنادت.

### السيرفر واقف

وقفنا الـ API وبعتنا تاني:

~~~text الـ Console
[net] 502 content-type=text/plain body=""
alerts ["Something went wrong, try again"]
~~~

الـ proxy رجّع 502 بـ body فاضي مش JSON. [[res.json()]] رمى، والـ [[.catch]] رجّع [[{}]]، فمفيش [[fieldErrors]] وظهرت الرسالة العامة.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| ملف schema مشترك | القواعد والرسايل والـ type مرة واحدة للاتنين |
| [[safeParse]] في السيرفر | مبيرميش، والـ [[data]] من غير keys زيادة |
| [[z.flattenError(e).fieldErrors]] | أخطاء لكل خانة بنفس أسماء الفورم |
| 409 بنفس الشكل | قواعد السيرفر بتمشي في نفس الطريق |
| [[res.json().catch(() => ({}))]] | رد مش JSON ميوقعش الفورم |
| [[setError(field)]] لكل خانة، و [[root.server]] للباقي | كل رسالة في مكانها |

الـ validation في الفرونت للـ UX، والسيرفر هو الحماية.`,
          lines: [
            R`السطور دي ملف مشترك بيستورده الـ frontend والـ backend الاتنين (زي [[shared/signup.ts]])، عشان قواعد التحقق تتكتب مرة واحدة بس.`,
            R`الـ schema بنفس القواعد ونفس الرسايل للاتنين: الفورم بيستخدمها في [[zodResolver]] والسيرفر في [[safeParse]]. لو غيّرت الحد الأدنى للباسورد هنا، الاتنين بيتغيروا مع بعض ومفيش فرصة يختلفوا.`,
            R`[[SignupInput]] النوع المطلع من الـ schema، فالفورم والـ API بيتكلموا بنفس الشكل، و TypeScript هيشتكي في الناحيتين لو حد غيّر اسم خانة.`,
            R`route في السيرفر (Express هنا) بيستقبل طلب [[POST]] على [[/api/signup]]. التحقق في الفورم لوحده مش كفاية، لأن أي حد يقدر يبعت طلب مباشرة من غير ما يعدّي على الفورم.`,
            R`[[safeParse]] بيتحقق من [[req.body]] من غير ما يرمي error: بيرجّع [[{ success: true, data }]] أو [[{ success: false, error }]]. و [[z.object]] افتراضيًا بيشيل أي key مش في الـ schema، فلو حد بعت [[isAdmin: true]] مش هيوصل لـ [[parsed.data]].`,
            R`لو البيانات غلط: status 400 ومعاه [[fieldErrors]]، و [[z.flattenError]] بتحوّل الخطأ لـ object كل key فيه اسم خانة وقيمته array رسايل، زي [[{ password: ['At least 8 characters'] }]]. وده نفس شكل الأسماء اللي الفورم عارفها.`,
            R`قاعدة مينفعش تتعمل في المتصفح: الإيميل متسجل قبل كده. بنرد 409 (Conflict) بنفس شكل [[fieldErrors]]، فالفورم بيتعامل معاها بنفس الكود اللي بيتعامل بيه مع 400.`,
            R`نجح: 201 (Created) ونعمل المستخدم بـ [[parsed.data]] بس، اللي هي البيانات بعد ما zod نضّفها، مش [[req.body]] الخام.`,
            R`قفلة الـ route.`,
            R`في ناحية الفورم: الدالة اللي [[handleSubmit]] بتناديها بعد ما [[zodResolver]] وافق على البيانات بنفس الـ schema، فالطلب ده مش هيتبعت وفيه أخطاء معروفة.`,
            R`بنبعت البيانات JSON: [[method: 'POST']]، و header [[Content-Type]] عشان السيرفر يعرف يقرا الـ body كـ JSON، و [[JSON.stringify]] لأن [[fetch]] مبيبعتش objects مباشرة.`,
            R`[[res.ok]] بتبقى [[true]] لأي status من 200 لـ 299. لو نجح بننادي [[onDone()]] (تحويل لصفحة تانية مثلًا) و [[return]] عشان باقي الدالة ميتنفذش.`,
            R`بنقرا الرد كـ JSON. و [[.catch(() => ({}))]] عشان لو السيرفر رد بصفحة HTML (زي 502 من proxy) الـ [[res.json()]] هترمي، فبنعتبر الرد فاضي بدل ما الفورم يقع. والنوع بيقول إن [[fieldErrors]] ممكن تكون موجودة ومفاتيحها أسماء خانات الفورم.`,
            R`بنلف على كل خانة جاية من السيرفر، ونحط أول رسالة ليها بـ [[setError]] تحت نفس اسم الخانة، فرسالة «Email already registered» تظهر تحت خانة الإيميل بالظبط زي رسايل zod.`,
            R`لو الرد مفيهوش [[fieldErrors]] خالص (500 مثلًا أو مش JSON)، بنحط رسالة عامة في [[root.server]] عشان المستخدم ميفضلش مستني من غير ما يعرف حصل إيه.`,
            R`قفلة [[onSubmit]].`,
          ],
          sol: R`الإيميل [[taken@example.com]] المفروض يطلع «Email already registered» تحت خانة الإيميل نفسها، والخانة تتعلّم ([[aria-invalid]] لو حاططه). ولو كتبت فيها حرف الرسالة بتختفي.

الـ curl هيرجّع 400 وشكله:
[[{"fieldErrors":{"email":["Enter a valid email"],"password":["At least 8 characters"]}}]]
مفيش حاجة عن [[role]]، لأن zod بيتجاهل الـ keys اللي مش في الـ schema. ولو بعت بيانات سليمة ومعاها role، الـ [[parsed.data]] هيطلع من غير role. لو عايز ترفض الطلب كله لو فيه keys زيادة استخدم [[z.strictObject]].

لو الرسالة ظهرت في «Something went wrong»، الـ API مش بيرجّع [[fieldErrors]] بنفس الشكل، أو الـ Content-Type مش JSON.`,
          solCode: R`curl -s -X POST http://localhost:4000/api/signup \
  -H 'Content-Type: application/json' \
  -d '{"email":"x","password":"1","role":"admin"}'
# {"fieldErrors":{"email":["Enter a valid email"],"password":["At least 8 characters"]}}

// MSW بدل API حقيقي:
http.post('/api/signup', async ({ request }) => {
  const body = (await request.json()) as { email: string }
  if (body.email === 'taken@example.com') {
    return HttpResponse.json({ fieldErrors: { email: ['Email already registered'] } }, { status: 409 })
  }
  return HttpResponse.json({ id: 'u1' }, { status: 201 })
})`
        },
        {
          cmd: "React Router",
          title: "صفحات كتير في تطبيق واحد، وكل صفحة ليها URL",
          desc: R`React Router بيربط كل URL بـ component. بتعرّف الـ routes في array، والـ layout route بيرسم الأجزاء الثابتة (header و sidebar) و [[<Outlet />]] مكان الصفحة، و [[:id]] في الـ path بيتقري بـ [[useParams]].

النسخة الحالية (v8) كل حاجة فيها من [[react-router]]، و RouterProvider من [[react-router/dom]]. الباكدج القديمة [[react-router-dom]] كانت مجرد re-export في v7 واتشالت في v8، فلو لقيتها في مشروع قديم غيّر الـ imports بس.`,
          example: R`import { createBrowserRouter, Link, Outlet, useParams } from 'react-router'
import { RouterProvider } from 'react-router/dom'

const Layout = () => <><nav><Link to="/">Home</Link> <Link to="/products/42">Product 42</Link></nav><Outlet /></>
function Product() {
  const { id } = useParams()
  return <h1>Product {id}</h1>
}
const router = createBrowserRouter([
  { path: '/', Component: Layout, children: [
    { index: true, Component: Home },
    { path: 'products/:id', Component: Product },
    { path: '*', Component: NotFound },
  ] },
])
export default function App() { return <RouterProvider router={router} /> }`,
          try: R`[[npm i react-router]]، واعمل Home و NotFound بسطر واحد لكل واحد. افتح [[/products/7]] و [[/xyz]]. وبعدين غيّر Link لـ [[<a href>]] وشوف الصفحة كلها بتعمل reload.`,
          flag: "script",
          deep: {
            why: "SPA معناها صفحة HTML واحدة. من غير router، كل «الصفحات» على نفس الـ URL: الـ Back مش شغال، ومتقدرش تبعت لحد رابط منتج، والـ refresh يرجّعك للبداية. React Router بيخلي الـ URL هو اللي بيقرر إيه اللي يترسم.",
            how: R`[[<Link>]] بيرسم [[<a>]] عادي، بس لما تدوس عليه بيمنع الـ reload، ويغيّر الـ URL بـ [[history.pushState]]، والـ router يطابق الـ URL الجديد مع الـ routes ويرسم الشجرة المناسبة. الـ Back والـ Forward شغالين عادي.

الـ routes متداخلة: [[/products/42]] بيطابق Layout وبعدين Product جواه، و Layout بيرسم Product مكان [[<Outlet />]]. ولما تتنقل بين صفحتين تحت نفس الـ Layout، الـ Layout مبيتشالش، فالـ state بتاعته (sidebar مفتوح مثلًا) بتفضل. و [[index: true]] الصفحة اللي تظهر على مسار الأب بالظبط، و [[*]] أي حاجة ملهاش route.

React Router ليه تلات أوضاع: declarative ([[<BrowserRouter>]] و [[<Routes>]] و [[<Route>]] جوه JSX)، و data mode (اللي في المثال: [[createBrowserRouter]])، و framework mode (plugin لـ Vite فيه SSR و type-safety، زي Remix القديمة). الـ data mode بيضيف loaders: [[loader: ({ params }) => getProduct(params.id)]] على الـ route، بيشتغل قبل ما الصفحة تترسم، والـ component يقرا النتيجة بـ [[useLoaderData()]]. ولو الـ loader رجّع [[redirect('/login')]] بيحوّل قبل ما حاجة تظهر.

و [[useNavigate()]] للتنقل من الكود (بعد إرسال فورم)، و [[useSearchParams()]] لـ [[?page=2&q=mug]] (درس URL state في المستوى التالت).

والسيرفر لازم يرجّع [[index.html]] لأي مسار مش ملف: في Nginx [[try_files $uri /index.html]] (تاب nginx). من غيرها refresh على [[/products/42]] يدّي 404.`,
            when: "أي SPA فيها أكتر من شاشة. وفي Next.js الراوتنج بالفولدرات ومش محتاج React Router (تاب Next.js).",
            mistakes: R`[[<a href="/cart">]] جوه التطبيق: reload كامل والـ state كلها بتروح. ومفيش route لـ [[*]] فالمسار الغلط يطلع صفحة فاضية (في الـ declarative mode) أو شاشة الخطأ الافتراضية «Unexpected Application Error! 404 Not Found» (في الـ data mode). وفي مشروع حقيقي كل route من ٢٥ كان مكتوب [[<MainLayout><Page /></MainLayout>]] بإيده بدل layout route واحد فيه Outlet. وخلط [[react-router-dom]] و [[react-router]] بنسخ مختلفة في نفس المشروع.`
          },
          teach: R`## الفكرة: الـ URL هو اللي يقرر إيه اللي يترسم

React Router بيبص على الـ URL ويطابقه مع list من الـ routes، ويرسم الـ components المطابقة جوه بعض. المثال: Layout ثابت فيه روابط، وتحته صفحة الرئيسية أو صفحة منتج أو 404. اتشغّل في Vite 8.3 + React 19.3 + react-router 8.4 في Chrome headless، والتنقل بـ Playwright، و Home و NotFound من الـ solCode.

---

## ١. الـ imports

~~~text App.tsx
import { createBrowserRouter, Link, Outlet, useParams } from 'react-router'
import { RouterProvider } from 'react-router/dom'
~~~

| الاسم | بيعمل إيه |
|---|---|
| [[createBrowserRouter]] | بيعمل router من array routes، وبيستخدم الـ URL الحقيقي في المتصفح |
| [[Link]] | رابط بيغيّر الصفحة من غير reload |
| [[Outlet]] | المكان اللي الصفحة الابن هتترسم فيه |
| [[useParams]] | يقرا الأجزاء المتغيرة من الـ URL ([[:id]]) |
| [[RouterProvider]] | بيرسم الـ router. من [[react-router/dom]] لأنه خاص بـ react-dom |

اتسطب بـ [[npm i react-router]]. والباكدج القديمة [[react-router-dom]] آخر نسخة ليها على npm دلوقتي 7.18.4 (شغّلنا [[npm view react-router-dom dist-tags]])، يعني مفيش منها v8.

## ٢. الـ Layout

~~~text App.tsx
const Layout = () => <><nav><Link to="/">Home</Link> <Link to="/products/42">Product 42</Link></nav><Outlet /></>
~~~

- [[<Link to="/products/42">]]: بيترسم [[<a href="/products/42">]] عادي (عشان الـ right click و «فتح في تاب جديد» يشتغلوا)، بس لما تدوس عليه بيمنع الـ reload ويغيّر الـ URL بـ [[history.pushState]].
- [[<Outlet />]]: «هنا ارسم الابن المطابق». لو الـ URL [[/products/42]]، هنا هتترسم [[Product]].

## ٣. صفحة المنتج

~~~text App.tsx
function Product() {
  const { id } = useParams()
  return <h1>Product {id}</h1>
}
~~~

[[useParams()]] بيرجّع object فيه كل [[:اسم]] في الـ path. الـ route [[products/:id]] والـ URL [[/products/42]]، فالنتيجة [[{ id: '42' }]]: **نص** مش رقم. لو محتاجه رقم: [[Number(id)]].

## ٤. الـ routes

~~~text App.tsx
const router = createBrowserRouter([
  { path: '/', Component: Layout, children: [
    { index: true, Component: Home },
    { path: 'products/:id', Component: Product },
    { path: '*', Component: NotFound },
  ] },
])
~~~

- كل route object: [[path]] و [[Component]] (اسم الـ component نفسه، مش [[<Layout />]]).
- [[children]]: routes جوه routes. الـ path بتاعهم بيتكمّل على الأب: [['products/:id']] جوه [['/']] يبقى [[/products/:id]]. والأب بيرسم الابن مكان الـ [[Outlet]].
- [[index: true]]: الابن اللي يترسم لما الـ URL هو مسار الأب بالظبط ([[/]]).
- [[:id]]: جزء متغير، أي حاجة مكانه تطابق.
- [[*]]: أي حاجة ملهاش route تاني. React Router بيختار أدق route مطابق، فالترتيب في الـ array مش مهم.

| الـ URL | اللي بيترسم |
|---|---|
| [[/]] | Layout ← Home |
| [[/products/42]] | Layout ← Product ([[id = '42']]) |
| [[/xyz]] | Layout ← NotFound |

## ٥. التطبيق

~~~text App.tsx
export default function App() { return <RouterProvider router={router} /> }
~~~

[[router]] متعرّف **برا** الـ component، فبيتعمل مرة واحدة بس مش مع كل render.

---

## ٦. اللي حصل

زودنا على الـ Layout زرار عداد عشان نشوف الـ state بتفضل ولا لأ، و [[console.log]] في Product.

### [[/products/7]] و [[/xyz]]

~~~text الـ HTML
/products/7:  <nav><a href="/" data-discover="true">Home</a> <a href="/products/42" data-discover="true">Product 42</a> <button>count 0</button></nav><h1>Product 7</h1>
/xyz:         <nav>...</nav><h1>Page not found</h1>
~~~

الـ [[<Link>]] اترسم [[<a>]] حقيقي ([[data-discover]] علامة بيحطها React Router). و NotFound اترسم **جوه** الـ Layout، لأن [[*]] ابن [['/']].

### [[Link]]: من [[/]]، دوسنا العداد مرتين وبعدين Product 42

~~~text الناتج
<nav>...<button>count 2</button></nav><h1>Product 42</h1>
url=/products/42 documents loaded=0
[log] useParams id = "42" string
~~~

- صفر طلبات document: الصفحة متحمّلتش من السيرفر تاني.
- العداد فضل 2: الـ Layout متشالش، اتبدل اللي جوه الـ Outlet بس.
- [[id]] نوعه [[string]].
- و Back رجّعنا لـ Home والعداد لسه 2.

### [[<a href>]] بدل Link

~~~text الناتج
<nav>...<button>count 0</button></nav><h1>Product 42</h1>
url=/products/42 documents loaded=1
[net] document /products/42
~~~

reload كامل: طلب document جديد، وكل الـ JavaScript اتحمّل من الأول، والعداد رجع صفر.

### من غير route [[*]]

شلنا سطر [[*]] وفتحنا [[/xyz]]:

~~~text الـ HTML
<h2>Unexpected Application Error!</h2><h3 style="font-style: italic;">404 Not Found</h3><p>💿 Hey developer 👋</p>...
~~~

الـ data mode بيعرض شاشة الخطأ الافتراضية مكان التطبيق كله، حتى الـ Layout.

> refresh على [[/products/7]] في [[vite]] أو [[vite preview]] بيشتغل لأن Vite بيرجّع [[index.html]] لأي مسار. على سيرفر حقيقي لازم تعمل نفس الـ fallback (في Nginx [[try_files $uri /index.html]])، وإلا 404 من السيرفر نفسه.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[createBrowserRouter([...])]] | الـ routes كـ data، برا الـ component |
| [[children]] + [[<Outlet />]] | layout ثابت والصفحة بتتبدل جواه، والـ state بتاعته بتفضل |
| [[index: true]] | الصفحة على مسار الأب بالظبط |
| [[:id]] + [[useParams()]] | جزء متغير، وقيمته دايمًا نص |
| [[*]] | 404 بتاعتك بدل شاشة الخطأ الافتراضية |
| [[<Link to>]] | تنقل من غير reload، و [[<a href>]] reload كامل |`,
          lines: [
            R`من [[react-router]]: [[createBrowserRouter]] يبني الـ router من array routes، و [[Link]] لروابط بتغيّر الصفحة من غير reload، و [[Outlet]] مكان الصفحة الحالية، و [[useParams]] يقرا الأجزاء المتغيرة من الـ URL.`,
            R`[[RouterProvider]] بيتجاب من [[react-router/dom]] في تطبيق المتصفح، لأن النسخة دي مربوطة بـ react-dom. هو الـ component اللي بيشغّل الـ router ويرسم الصفحة المطابقة.`,
            R`الـ Layout: شريط روابط ثابت في كل الصفحات، و [[<Outlet />]] تحته بيترسم مكانه الـ route الابن المطابق للـ URL الحالي. [[Link to]] بيغيّر الـ URL ويرسم الصفحة الجديدة من غير ما المتصفح يطلب الصفحة من السيرفر تاني، عكس [[<a href>]] العادي.`,
            R`component صفحة المنتج، اللي هيترسم جوه الـ [[Outlet]] لما الـ URL يبقى [[/products/42]].`,
            R`[[useParams]] بيرجّع object فيه الأجزاء المتغيرة في المسار، والاسم [[id]] جاي من [[:id]] في تعريف الـ route. القيمة دايمًا نص ([["42"]]) فلو محتاجها رقم اعمل [[Number(id)]]. ولما تروح من منتج لمنتج تاني، نفس الـ component بيتعمل له re-render بالـ [[id]] الجديد.`,
            R`بيعرض رقم المنتج اللي في الـ URL. في التطبيق الحقيقي هنا بتجيب بيانات المنتج بالـ [[id]] ده.`,
            R`قفلة [[Product]].`,
            R`بنبني الـ router مرة واحدة برا أي component، من array فيها تعريف الـ routes. لو اتعمل جوه component، هيتعمل router جديد مع كل render وكل حاجة هتتصفّر.`,
            R`الـ route الأب على [[/]]: [[Component: Layout]] بيترسم لكل الصفحات، و [[children]] الصفحات اللي هتظهر جوه الـ [[Outlet]] بتاعه.`,
            R`[[index: true]] يعني الـ route ده بيتعرض لما الـ URL يبقى مسار الأب بالظبط ([[/]])، من غير أي حاجة بعده.`,
            R`[[products/:id]]: الـ [[:]] معناها إن الجزء ده متغير، فـ [[/products/42]] و [[/products/abc]] الاتنين بيطابقوا، والقيمة بتوصل لـ [[useParams]] باسم [[id]]. والمسار من غير [[/]] في الأول لأنه بيتكمّل على مسار الأب.`,
            R`[[path: '*']] بيطابق أي مسار ملوش route تاني، فـ [[NotFound]] تبقى صفحة 404 جوه الـ Layout. من غيره، المسار الغلط هيعرض صفحة error افتراضية من المكتبة.`,
            R`قفلة array الأولاد، وقفلة object الـ route الأب.`,
            R`قفلة الـ array وقفلة [[createBrowserRouter(...)]].`,
            R`الـ component الرئيسي بيرسم [[RouterProvider]] بالـ router اللي عملناه، وده بيسمع لتغييرات الـ URL ويرسم الـ route المطابق.`,
          ],
          sol: R`[[/products/7]] بيعرض الـ nav وتحته «Product 7»، لأن الـ Layout بيترسم والـ [[Outlet]] مكانه الصفحة المطابقة، و [[useParams]] بيطلّع [[id: '7']] كنص. [[/xyz]] مفيش route مطابق غير [[*]] فبيظهر NotFound جوه الـ Layout.

مع [[Link]]: تاب Network مفيهوش طلب document جديد، والـ URL بيتغير والصفحة بتتبدل فورًا. مع [[<a href>]]: طلب document كامل، و JS بيتحمّل من الأول، وأي state (زي عداد) بترجع صفر. ولو عملت refresh على [[/products/7]] في [[npm run preview]] واشتغل، ده لأن Vite بيرجع [[index.html]] لأي مسار. على سيرفر حقيقي لازم تعمل نفس الـ fallback، وإلا هتاخد 404.`,
          solCode: R`const Home = () => <h1>Home</h1>
const NotFound = () => <h1>Page not found</h1>`
        },
        {
          cmd: "protected route",
          title: "امنع صفحة عن اللي مش مسجّل دخول",
          desc: R`الـ protected route component بيتأكد من حالة الدخول قبل ما يرسم الصفحة: لو لسه بيتحقق يعرض loading، ولو مش داخل يحوّله لـ [[/login]] بـ [[<Navigate replace />]] ومعاه الصفحة اللي كان رايحها، عشان يرجعله بعد الدخول.

خد بالك: ده UX بس، مش حماية. أي حد يقدر يفتح DevTools ويغيّر الـ state. الحماية الحقيقية إن الـ API يرفض أي طلب من غير جلسة صالحة وصلاحية صح.`,
          example: R`import { Navigate, Outlet, useLocation } from 'react-router'

export function RequireAuth({ role }: { role?: 'admin' }) {
  const { user, isLoading } = useAuth()
  const location = useLocation()
  if (isLoading) return <FullPageSpinner />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (role && user.role !== role) return <Navigate to="/403" replace />
  return <Outlet />
}
// في الـ routes: { Component: RequireAuth, children: [{ path: 'dashboard', Component: Dashboard }] }
// وفي صفحة الدخول بعد النجاح (navigate من useNavigate):
const from = (useLocation().state as { from?: string } | null)?.from ?? '/'
navigate(from, { replace: true })`,
          try: R`اعمل [[useAuth]] بيرجّع [[isLoading: true]] ثانيتين وبعدين user. امسح سطر الـ isLoading وشوف إن المستخدم الداخل بيتحوّل للـ login في أول ثانيتين ويفضل هناك رغم إن الـ user وصل بعدها.`,
          flag: "script",
          deep: {
            why: "صفحات زي الـ dashboard والـ checkout مالهاش معنى من غير مستخدم، والأحسن تحوّله للدخول بدل ما يشوف صفحة فاضية أو errors. ولما يدخل يرجع للمكان اللي كان عايزه، مش للصفحة الرئيسية.",
            how: R`route من غير [[path]] بس فيه [[children]] اسمه layout route: بيلف مجموعة صفحات، ويرسم [[<Outlet />]] لو مسموح. كده بتحمي عشر صفحات بمكان واحد.

[[<Navigate>]] بيعمل تحويل وقت الرسم. و [[replace]] بيستبدل الصفحة المحمية في الـ history بدل ما يضيف، فلما المستخدم يدوس Back من صفحة الدخول ميرجعش للمحمية فيتحوّل تاني (loop). و [[state]] بيعدّي بيانات للصفحة الجاية من غير ما تظهر في الـ URL.

الـ isLoading مهمة: بعد refresh التطبيق لسه مايعرفش المستخدم (بيطلب [[/api/me]] بالـ cookie). لو حكمت إنه «مش داخل» في اللحظة دي، هتحوّل ناس داخلين فعلًا.

في الـ data mode تقدر تعمل الفحص في loader أو middleware (بقى default في v8)، وترجّع [[redirect('/login')]] قبل ما الصفحة تترسم خالص.

والصلاحيات في الفرونت شكل بس: إخفاء زرار «امسح» عن المستخدم العادي كويس للـ UX، بس الـ endpoint نفسه لازم يرفض. أي حد يقدر يبعت الـ request من curl.`,
            when: "Dashboard، و checkout، وإعدادات الحساب، ولوحة الأدمن (بـ role).",
            mistakes: R`مفيش حالة loading فبيحصل flicker. ومن غير [[replace]] فالـ Back بيعمل loop. وتحمي في الفرونت بس والـ API مفتوح. وتخزين الـ JWT في localStorage: أي XSS يسرقه، والأأمن httpOnly cookie (تاب أمان الموقع). وفي مشروع حقيقي كان الـ role بيتقارن بـ [['ADMIN']] و [['admin']] الاتنين، لأن الـ backend والفرونت مش متفقين على الشكل: وحّده في مكان واحد.`
          },
          teach: R`## الفكرة: route بيلف الصفحات ويقرر يرسمها ولا يحوّل

[[RequireAuth]] component بيتحط كـ layout route فوق الصفحات المحمية. قبل ما يرسم الصفحة بيسأل ٣ أسئلة بالترتيب: لسه بنتحقق؟ داخل؟ عنده الصلاحية؟ اتشغّل في Vite 8.3 + React 19.3 + react-router 8.4 في Chrome headless، و [[useAuth]] هو اللي في الـ solCode (بيرجّع [[isLoading: true]] ثانيتين وبعدين Sara).

---

## ١. الـ imports

~~~text RequireAuth.tsx
import { Navigate, Outlet, useLocation } from 'react-router'
~~~

| الاسم | بيعمل إيه |
|---|---|
| [[Navigate]] | component أول ما يترسم بيحوّل لمسار تاني |
| [[Outlet]] | مكان الصفحة الابن (درس React Router) |
| [[useLocation]] | بيرجّع المكان الحالي: [[pathname]] و [[search]] و [[state]] |

## ٢. التعريف والقراية

~~~text RequireAuth.tsx
export function RequireAuth({ role }: { role?: 'admin' }) {
  const { user, isLoading } = useAuth()
  const location = useLocation()
~~~

- [[role?: 'admin']]: prop اختيارية ([[?]])، لو اتبعتت لازم تبقى [['admin']].
- [[useAuth()]]: حالة الدخول من أي مكان (context أو store أو query). المهم ترجّع حاجتين: [[user]] و [[isLoading]].
- [[location.pathname]]: المسار اللي المستخدم كان رايحه، زي [[/dashboard]].

## ٣. الأسئلة التلاتة

~~~text RequireAuth.tsx
if (isLoading) return <FullPageSpinner />
if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
if (role && user.role !== role) return <Navigate to="/403" replace />
return <Outlet />
~~~

1. **[[isLoading]]**: بعد refresh التطبيق لسه ميعرفش المستخدم (بيسأل السيرفر). «لسه مش عارف» غير «مش داخل»، فبنعرض spinner ومنحكمش.
2. **[[!user]]**: مش داخل. [[<Navigate>]] بيحوّل لـ [[/login]]:
  - [[replace]]: بيستبدل الصفحة الحالية في الـ history بدل ما يضيف واحدة. فالـ Back من صفحة الدخول ميرجعش للمحمية (اللي هتحوّله تاني).
  - [[state={{ from: ... }}]]: بيانات بتتبعت للصفحة الجاية من غير ما تظهر في الـ URL. الأقواس المزدوجة: الخارجية JSX، والداخلية object.
3. **[[role && user.role !== role]]**: لو الـ route طالب role والمستخدم مش عنده، صفحة ممنوع.
4. كله تمام: [[<Outlet />]] يرسم الصفحة المطلوبة.

## ٤. في الـ routes

~~~text routes.ts
{ Component: RequireAuth, children: [{ path: 'dashboard', Component: Dashboard }] }
~~~

route **من غير [[path]]**: مش بيزوّد حاجة على الـ URL، هو بس بيلف أولاده. كل صفحة تحطها في [[children]] بقت محمية.

## ٥. الرجوع بعد الدخول

~~~text Login.tsx
const from = (useLocation().state as { from?: string } | null)?.from ?? '/'
navigate(from, { replace: true })
~~~

من جوه لبرة:

- [[useLocation().state]]: الـ [[state]] اللي [[Navigate]] بعته. نوعه [[unknown]] لأن أي حد ممكن يبعت أي حاجة.
- [[as { from?: string } | null]]: بنقول لـ TypeScript شكله المتوقع، أو [[null]] لو المستخدم فتح [[/login]] مباشرة.
- [[?.from]]: لو [[null]] متقعش، رجّع [[undefined]].
- [[?? '/']]: مفيش؟ الرئيسية.
- [[navigate]] جاية من [[useNavigate()]]: تنقل من الكود. و [[replace: true]] بيشيل صفحة الدخول من الـ history، فالـ Back بعد الدخول ميرجعش لها.

---

## ٦. اللي حصل

فتحنا [[/dashboard]] مباشرة وصوّرنا الـ URL والـ HTML على مراحل:

~~~text الناتج (مع سطر isLoading)
t=0                url=/dashboard  html=<p>Loading...</p>
t=1s               url=/dashboard  html=<p>Loading...</p>
t=2.5s             url=/dashboard  html=<h1>Dashboard</h1>
~~~

### من غير سطر [[isLoading]]

~~~text الناتج
t=0                url=/login  html=<h1>Login</h1><p>from=/dashboard</p><button>Log in</button>
t=1s               url=/login  html=<h1>Login</h1><p>from=/dashboard</p><button>Log in</button>
t=2.5s             url=/login  html=<h1>Login</h1><p>from=/dashboard</p><button>Log in</button>
~~~

أول render [[user]] لسه [[null]]، فالـ Navigate حوّل على طول. بعد ثانيتين المستخدم كان هيوصل، بس [[RequireAuth]] اتشال من الشجرة أصلًا، فمحدش رجّعنا. و [[from=/dashboard]] بيبيّن إن الـ [[state]] وصل لصفحة الدخول.

### [[replace]] والـ Back

فتحنا [[/]]، وبعدين رحنا [[/dashboard]] (من غير isLoading فاتحوّلنا)، ودوسنا Back:

~~~text الناتج
opened /                   url=/  history.length=3
went to /dashboard         url=/login  history.length=4
Back                       url=/  history.length=4
~~~

الـ history زاد خانة واحدة بس ([[/login]] خد مكان [[/dashboard]])، والـ Back رجّعنا لـ [[/]] مباشرة. من غير [[replace]] كان هيرجع لـ [[/dashboard]] اللي تحوّل تاني لـ [[/login]]: loop.

### الصلاحية

route [[admin]] ملفوف في [[<RequireAuth role="admin" />]]، والمستخدم role بتاعه [['user']]:

~~~text الناتج
t=2.5s             url=/403  html=<h1>Forbidden</h1>
~~~

---

## الخلاصة

| السؤال | لو آه | ليه |
|---|---|---|
| [[isLoading]]؟ | spinner | متحكمش قبل ما تعرف |
| [[!user]]؟ | [[<Navigate to="/login" replace state>]] | التحويل، ومن غير loop، ومعاه الرجوع |
| role مش مطابق؟ | [[<Navigate to="/403" replace />]] | ممنوع |
| غير كده | [[<Outlet />]] | ارسم الصفحة |

ده UX بس: الـ API هو اللي لازم يرفض أي طلب من غير جلسة أو صلاحية، لأن أي حد يقدر يغيّر الـ state من DevTools أو يبعت الطلب بـ curl.`,
          lines: [
            R`[[Navigate]] component بيحوّل لصفحة تانية أول ما يترسم، و [[Outlet]] مكان الصفحة المحمية، و [[useLocation]] بيدّيك الـ URL الحالي.`,
            R`component بيتحط كـ route أب حوالين الصفحات المحمية (layout route)، فبدل ما تحمي كل صفحة لوحدها بتحميهم كلهم مرة واحدة. و [[role]] اختياري: لو اتبعت [[admin]] الصفحات دي للأدمن بس.`,
            R`بنقرا المستخدم وحالة التحميل من مكان الـ auth (context أو store أو query). المهم إن فيه [[isLoading]]، لأن أول ما الصفحة تفتح احنا لسه منعرفش هو داخل ولا لأ.`,
            R`المكان الحالي ([[location.pathname]] زي [[/orders/7]])، عشان نبعته لصفحة الدخول ونرجّع المستخدم لنفس الصفحة بعد ما يدخل.`,
            R`لسه بنتحقق من الدخول: بنعرض spinner ومنحكمش. لو حكمنا دلوقتي و [[user]] لسه [[null]]، المستخدم الداخل فعلًا هيتحوّل للـ login مع كل refresh.`,
            R`مش داخل: [[<Navigate to="/login">]] بيحوّله. و [[replace]] بيستبدل الصفحة المحمية في الـ history بدل ما يضيف عليها، فزرار Back ميرجعوش لصفحة هتحوّله تاني (loop). و [[state]] بيبعت المسار اللي كان رايحه مع التحويل من غير ما يظهر في الـ URL.`,
            R`داخل بس الـ route محتاج [[admin]] ودوره مش كده: صفحة 403 (ممنوع)، و [[replace]] لنفس السبب. ده تحسين للواجهة بس، والسيرفر لازم يرفض الطلبات برضه.`,
            R`عدّى كل الفحوص: [[<Outlet />]] بيرسم الـ route الابن المطلوب (الصفحة المحمية نفسها).`,
            R`قفلة [[RequireAuth]].`,
            R`في صفحة الدخول: بنقرا [[state]] اللي اتبعت مع التحويل. [[as]] بتدّيله نوع، لأن نوعه في المكتبة [[any]] و TypeScript مش هيمسك أي غلطة في اسم الخانة، و [[?.]] لأن اللي فتح صفحة الدخول مباشرة ملوش [[state]]، و [[?? '/']] يرجّع الرئيسية في الحالة دي.`,
            R`بعد ما الدخول ينجح، [[navigate]] (من [[useNavigate()]]) بيوديه للصفحة اللي كان عايزها. و [[replace: true]] بيشيل صفحة الدخول من الـ history، فلو داس Back ميرجعش للـ login وهو داخل.`,
          ],
          sol: R`بالسطر موجود: spinner ثانيتين وبعدين الـ dashboard. من غيره: أول render الـ user لسه null، فالـ Navigate يحوّلك لـ [[/login]] على طول، وبعد ثانيتين الـ user يوصل بس انت خلاص بقيت في صفحة الـ login، و RequireAuth مش مترسوم أصلًا عشان يرجّعك.

«لسه مش عارف» غير «مش مسجّل». أي auth بيتقري من سيرفر أو من storage بشكل async محتاج حالة loading منفصلة. ولو لقيت إن الـ login بيرجّعك للـ dashboard بعد ما تسجّل، ده الـ [[state.from]] شغال صح.`,
          solCode: R`function useAuth() {
  const [state, setState] = useState<{ user: User | null; isLoading: boolean }>({ user: null, isLoading: true })
  useEffect(() => {
    const id = setTimeout(() => setState({ user: { id: 1, name: 'Sara', role: 'admin' }, isLoading: false }), 2000)
    return () => clearTimeout(id)
  }, [])
  return state
}`
        },
        {
          cmd: "textarea بتاكل الـ Enter والمسافات",
          title: R`خانة «سطر لكل عنصر» بتاكل الـ Enter والمسافات، والاختبار بيقول إنها شغالة`,
          pre: ["react/controlled input", "react/derived state"],
          learn: R`تعمل خانة قايمة بتتكتب فيها براحتك وتتحفظ نضيفة، وتعرف ليه [[fill]] في الاختبار بيعدّي على خانة محدش يقدر يكتب فيها.`,
          out: R`نفس الخانة: [[fill]] بيدّي سطرين سليمين، والكيبورد بيدّي [[2eggsmilk]].`,
          desc: R`فورم وصفات، وخانة المكوّنات: «كل مكوّن في سطر». اختبار Playwright أخضر من أول يوم. أول واحد جرّب يضيف وصفة كتب [[2 eggs]]، وداس Enter، وكتب [[milk]]. اللي ظهر قدامه: [[2eggsmilk]].

مفيش خطأ في الـ Console. الخانة بتمسح المسافة والـ Enter وانت بتدوسهم.`,
          example: R`<textarea
  value={lines.join("\n")}
  onChange={(e) => onChange(e.target.value.split("\n"))}
/>`,
          try: R`في أي فورم عندك فيه [[trim()]] أو [[filter(Boolean)]] أو تنسيق رقم جوه [[onChange]]: اكتب بالكيبورد حرف حرف، وفي النص مسافة وسطر فاضي. اللي كتبته هو اللي ظهر؟`,
          flag: "script",
          deep: {
            why: R`الـ controlled input قيمته بترجع من الـ state مع كل حرف. فأي تنضيف في [[onChange]] مش بيحصل «بعد» الكتابة، بيحصل **في نصها**.`,
            how: R`وانت بتكتب، النص بيعدّي على حالات ناقصة: سطر لسه فاضي، ومسافة لسه مجاش بعدها حرف. التنضيف شايفهم زبالة وبيشيلهم، و React بترسم الناتج مكان اللي كتبته.

والحل نفس قاعدة السحب والجذب (تاب js): خزّن **المصدر** زي ما اتكتب، واحسب النضيف لما تحتاجه: وقت الحفظ.`,
            when: R`قوايم سطر بسطر، تاجات بفاصلة، أرقام تليفون، مبالغ بفواصل، أكواد بحروف كبيرة.`,
            mistakes: R`تختبر بـ [[fill]] بس. تعمل state تانية للنص وتزامنها مع القايمة بـ [[useEffect]]: مصدرين للحقيقة، وواحد هيسبق. وتنسى تنضّف خالص، فيتحفظ سطر فاضي في الآخر.`
          },
          teach: R`## الخانتين جنب بعض

~~~js lines.js
// تنضيف القايمة: بيتنادى وقت الحفظ بس
export const cleanLines = (lines) => lines.map((line) => line.trim()).filter(Boolean);
~~~

~~~jsx App.jsx
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { cleanLines } from "./lines.js";

function EatsKeys({ lines, onChange }) {
  return (
    <textarea
      id="bad"
      rows={4}
      value={lines.join("\n")}
      onChange={(e) => onChange(cleanLines(e.target.value.split("\n")))}
    />
  );
}

function KeepsKeys({ lines, onChange }) {
  return (
    <textarea
      id="good"
      rows={4}
      value={lines.join("\n")}
      onChange={(e) => onChange(e.target.value.split("\n"))}
    />
  );
}

function RecipeForm() {
  const [bad, setBad] = useState([]);
  const [good, setGood] = useState([]);
  const [saved, setSaved] = useState("");

  function save(event) {
    event.preventDefault();
    setSaved(JSON.stringify({ bad, good: cleanLines(good) }));
  }

  return (
    <form onSubmit={save}>
      <label>بتاكل: <EatsKeys lines={bad} onChange={setBad} /></label>
      <label>سليمة: <KeepsKeys lines={good} onChange={setGood} /></label>
      <button>احفظ</button>
      <output>{saved}</output>
    </form>
  );
}

createRoot(document.querySelector("#root")).render(<RecipeForm />);
~~~

الفرق بينهم كلمة واحدة في [[onChange]]: الأولى بتنادي [[cleanLines]] مع كل حرف، والتانية بتقسّم بس.

---

## التضييق: الخانة شغالة ولا لأ؟

الاختبار بيقول أيوه واليوزر بيقول لأ. جرّبت الطريقتين على الخانتين:

~~~text
                      بتاكل                سليمة
fill("2 eggs\nmilk")  "2 eggs\nmilk"       "2 eggs\nmilk"
كتابة بالكيبورد       "2eggsmilk"          "2 eggs\nmilk "
~~~

[[fill]] بيحط النص كله مرة واحدة، فـ [[onChange]] بيتنادى **مرة** على نص كامل ونضيف. الكيبورد بيناديها ١٢ مرة، وكل مرة النص ناقص:

| دست | الخانة فيها | بعد [[cleanLines]] |
|---|---|---|
| [[2]] | [[2]] | [[2]] |
| مسافة | [[2␣]] | [[2]]، المسافة في الآخر راحت |
| [[e]] | [[2e]] | [[2e]] |
| … | | |
| Enter | [[2eggs⏎]] | [[2eggs]]، السطر الفاضي راح |

مفيش طريقة تكتب بيها مسافة: كل مسافة بتبقى آخر حرف لحظة ما بتتكتب.

---

## الحل

- الـ state فيها السطور **زي ما اتكتبت**: [[e.target.value.split("\n")]]. و [[join("\n")]] بيرجّع نفس النص بالحرف، فالخانة مبتحسّش بحاجة.
- [[cleanLines(good)]] في [[save]]، مرة واحدة.

~~~text بعد «احفظ»
{"bad":["2eggsmilk"],"good":["2 eggs","milk"]}
~~~

المسافة اللي بعد [[milk]] راحت في الحفظ، من غير ما تضايق حد وهو بيكتب.

**ولو عايز تعرض العدد وهو بيكتب** («٣ مكوّنات»)، احسبه: [[cleanLines(lines).length]]. متخزّنوش.

**اللي اترفض:** [[useState]] للنص و [[useState]] للقايمة و [[useEffect]] بينهم. شغال، بس لو القايمة اتغيّرت من برّه (زرار «امسح الكل»)، هتلاقي نفسك بتزامن في الاتجاهين.

---

## المنع

اختبار بكيبورد حقيقي لأي خانة فيها منطق في [[onChange]]:

~~~js Playwright
await page.getByLabel("المكوّنات").click();
await page.keyboard.type("2 eggs");
await page.keyboard.press("Enter");
await page.keyboard.type("milk");
await expect(page.getByLabel("المكوّنات")).toHaveValue("2 eggs\nmilk");
~~~

وفي Testing Library نفس الفرق: [[userEvent.type]] بيكتب حرف حرف، و [[fireEvent.change]] زي [[fill]].`,
          lines: [
            R`خانة نص بكذا سطر. قيمتها كلها جاية من الـ props، فهي controlled.`,
            R`القايمة بتتحوّل لنص، كل عنصر في سطر. لازم ترجّع نفس اللي اتكتب بالحرف.`,
            R`تقسيم بس. من غير [[trim]] ومن غير [[filter]]: السطر الفاضي ده المستخدم لسه هيكتب فيه.`,
            R`في React الـ textarea بتتقفل كده، والنص بييجي في [[value]] مش بين الوسمين زي HTML.`,
          ],
          sol: R`أشهر واحدة هتلاقيها: خانة سعر فيها [[Number(e.target.value)]] جوه [[onChange]]. اكتب [[12.5]]: لحظة النقطة، [[Number("12.")]] بترجّع [[12]]، والنقطة بتختفي، فبتبقى [[125]].

(في [[type="number"]] المتصفح بيداري الحالة دي شوية. في [[type="text"]] بتبان على طول.)

اتشغّل في React 19.3 مبني بـ esbuild، في Chrome.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** خانة كود خصم: [[onChange={(e) => setCode(e.target.value.trim().toUpperCase())}]]. دي بتكسر الكتابة؟ فكّر في [[trim]] لوحدها و [[toUpperCase]] لوحدها.`, done: R`فرّقت بين الاتنين، وقلت كل واحدة بتضايق إمتى.`, sol: R`كود الخصم مفيهوش مسافات أصلًا، فـ [[trim]] هنا **مبتكسرش**، وبتفيد: اللي نسخ [[" SAVE10"]] من رسالة هيتقبل منه.

[[toUpperCase]] مبتضيّعش ولا حرف، فاللي بيكتب من الأول للآخر مش هيحس بحاجة. بس ليها مضايقة تانية: النص اللي راجع غير اللي في الخانة، فالمتصفح بيرمي المؤشر **لآخر الخانة**. كتبت [[save10]]، ورجعت لأولها، وكتبت [[xyz]]:

~~~text
متوقع: XYZSAVE10
طلع:   XSAVE10YZ
~~~

**القاعدة مش «ممنوع تلمس القيمة»:** اسأل «فيه نص ناقص صحيح، التنضيف ده بيمسحه؟». في الكود لأ. في اسم من كلمتين أيوه: المسافة اللي في النص كانت آخر حرف في لحظة ما.

والأنضف: خزّن اللي اتكتب زي ما هو، و [[style={{ textTransform: "uppercase" }}]] للشكل، و [[trim().toUpperCase()]] وقت الإرسال. المؤشر بيفضل مكانه.` },
            { lvl: 'تطبيق', t: R`**ابني:** خانة تاجات بفاصلة: «سفر، أكل، تصوير». تحتها الشارات بتظهر وانت بتكتب، والحفظ من غير فراغات ولا تكرار. القارئ ممكن يكتب الفاصلة العربي [[،]] أو الإنجليزي.`, done: R`بتكتب «سفر، أكل» بالكيبورد براحتك، والشارات اتنين، والفاصلة في الآخر مبتعملش شارة فاضية.`, sol: R`~~~jsx Tags.jsx
import { useState } from "react";

const toTags = (text) => [...new Set(text.split(/[,،]/).map((t) => t.trim()).filter(Boolean))];

export function Tags({ onSave }) {
  const [text, setText] = useState("");
  const tags = toTags(text);
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(tags); }}>
      <input aria-label="التاجات" value={text} onChange={(e) => setText(e.target.value)} />
      {tags.map((tag) => <span key={tag}>{tag}</span>)}
      <button>احفظ</button>
    </form>
  );
}
~~~

~~~text toTags على حالات صعبة (Node)
"سفر، أكل" → [ 'سفر', 'أكل' ]
"سفر، " → [ 'سفر' ]
"سفر,سفر ، أكل,," → [ 'سفر', 'أكل' ]
"  " → []
~~~

- الـ state هي **النص**، والشارات بتتحسب مع كل render (درس «derived state»).
- [[[,،]]] في الـ regex: أي واحدة من الفاصلتين.
- [[new Set]] بيشيل المكرر، ومن غيره الـ [[key]] هيتكرر و React هتشتكي.` },
            { lvl: 'تحدي', t: R`**لصقة واحدة بدل ٤٠ فورم:** أخصائية عندها استبيان ٤٠ سؤال في ورقة. اكتب [[parseQuestions(text)]]: السطر العادي سؤال، واللي يبدأ بـ [[-]] اختيار للي فوقه، و [[= 3]] في آخره درجته. الترقيم في أول السؤال بيتشال، والأرقام ممكن تبقى عربي. وخد بالك: «أقل من ٥ ساعات» تفضل زي ما هي.`, done: R`السؤالين طلعوا بدرجاتهم، والأخطاء بتقول رقم السطر.`, sol: R`~~~js parse.js
const NUMBERING = /^[\d٠-٩۰-۹]+\s*[-.)]\s*/;       // "1. " أو "٢- "
const POINTS = /\s*=\s*([\d٠-٩۰-۹]+)\s*$/;          // "= 3" في آخر السطر

const toNumber = (text) => Number(text.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0));

export function parseQuestions(text) {
  const questions = [];
  const errors = [];
  text.split("\n").forEach((raw, i) => {
    let line = raw.trim();
    if (!line) return;
    if (!line.startsWith("-")) {
      questions.push({ text: line.replace(NUMBERING, ""), options: [] });
      return;
    }
    line = line.slice(1).trim();
    const question = questions.at(-1);
    if (!question) return errors.push($__btسطر $__{i + 1}: اختيار من غير سؤال فوقه$__bt);
    const points = line.match(POINTS);
    question.options.push({ text: line.replace(POINTS, ""), points: points ? toNumber(points[1]) : 0 });
  });
  for (const q of questions) if (q.options.length < 2) errors.push($__bt«$__{q.text}»: محتاج اختيارين على الأقل$__bt);
  return { questions, errors };
}
~~~

~~~js parse-run.mjs
import { parseQuestions } from "./parse.js";
const text = $__bt1. بتنام كام ساعة؟
- أقل من ٥ ساعات = 0
- من 5 لـ 8 = ٣

٢- بتشرب مية قد إيه؟
- قليل
- كتير = 2$__bt;
console.dir(parseQuestions(text), { depth: null });
console.log(parseQuestions("- تايه = 1\n٣) سؤال لوحده").errors);
console.log("٢- بتشرب".replace(/^\d+\s*[-.)]\s*/u, ""), "|", "٢- بتشرب".replace(/^[\d٠-٩۰-۹]+\s*[-.)]\s*/, ""));
~~~

~~~text node parse-run.mjs
{
  questions: [
    {
      text: 'بتنام كام ساعة؟',
      options: [
        { text: 'أقل من ٥ ساعات', points: 0 },
        { text: 'من 5 لـ 8', points: 3 }
      ]
    },
    {
      text: 'بتشرب مية قد إيه؟',
      options: [ { text: 'قليل', points: 0 }, { text: 'كتير', points: 2 } ]
    }
  ],
  errors: []
}
[
  'سطر 1: اختيار من غير سؤال فوقه',
  '«سؤال لوحده»: محتاج اختيارين على الأقل'
]
٢- بتشرب | بتشرب
~~~

- **[[\d]] في JavaScript الأرقام الإنجليزي بس**، حتى مع [[u]]. آخر سطر في الناتج بيثبتها: [[٢-]] فضلت مكانها مع [[\d]]، واتشالت مع [[[\d٠-٩۰-۹]]].
- **التحويل للإنجليزي على الدرجة بس**، بعد ما اتقصّت من السطر. لو حوّلت النص كله الأول، «٥ ساعات» هتبقى «5 ساعات» في السؤال نفسه.
- الدالة صافية: نص داخل، ونتيجة وأخطاء خارج. فالخانة تفضل بتخزّن النص الخام، والمعاينة تحتها [[parseQuestions(text)]] مع كل render، وزرار الحفظ مقفول طول ما [[errors.length > 0]].
- وقت الحفظ: ابعت الأسئلة باختياراتها في طلب واحد، والسيرفر يحفظهم في transaction، عشان ميفضلش سؤال من غير اختيارات لو النص التاني وقع.` },
          ],
          ref: [
            { t: "React: <textarea>", url: "https://react.dev/reference/react-dom/components/textarea" },
            { t: "React: Choosing the state structure", url: "https://react.dev/learn/choosing-the-state-structure" },
            { t: "Playwright: Text input و Type characters", url: "https://playwright.dev/docs/input" },
            { t: "Testing Library: user-event", url: "https://testing-library.com/docs/user-event/intro" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`const clean = (text) => text.split("\n").map((s) => s.trim()).filter(Boolean).join("\n");
const type = (onChange) => [..."2 eggs\nmilk"].reduce((shown, key) => onChange(shown + key), "");
console.log("one go:", JSON.stringify(clean("2 eggs\nmilk")));
console.log("key by key:", JSON.stringify(type(clean)));
console.log("raw state:", JSON.stringify(type((text) => text)));`, expect: ["one go: \"2 eggs\\nmilk\"", "key by key: \"2eggsmilk\"", "raw state: \"2 eggs\\nmilk\""] },
          ],
        },
        {
          cmd: "باقة جديدة مبتظهرش: خمس أسباب ورا بعض",
          title: R`«بضيف باقة من لوحة التحكم ومبتظهرش»: خمس أسباب ورا بعض، وكل واحد مخبّي اللي بعده`,
          pre: ["react/zod مشتركة مع الـ API", "react/lifting state up", "react/useEffect"],
          learn: R`تمشي ورا البيانات من الزرار للداتابيز وترجع للصفحة، وتعرف تفصل بين «متحفظتش» و «اتحفظت ومش ظاهرة»، وتتعامل مع [[null]] والمفاتيح الزيادة في zod.`,
          out: R`قبل: [[حصلت مشكلة]] والقايمة زي ما هي. بعد: الباقة في القايمة وفي الصفحة الرئيسية، والحفظ مرتين مبيكررهاش.`,
          desc: R`منصة كورسات. صاحبها قال جملة واحدة: «باعمل باقة جديدة ومفيش مكان أحط السعر، ولما بوقف باقة قديمة لسه ظاهرة للناس».

الطبيعي تفتح كود الصفحة. بس الجملة فيها على الأقل مشكلتين، ومحدش عارف الباقة وقفت فين في السكة: الفورم؟ الـ API؟ الداتابيز؟ العرض؟`,
          example: R`const createPlan = z.strictObject({
  title: z.string().min(1),
  badge: badge.nullable().optional(),
  benefits: z.array(z.string()).optional(),
});
const updatePlan = createPlan.partial();`,
          try: R`افتح schema الإنشاء و schema التعديل لنفس الحاجة في مشروعك، وحطهم جنب بعض. فيه مفتاح في واحدة ومش في التانية؟`,
          flag: "script",
          deep: {
            why: R`الأخطاء دي بتتراكم: كل واحد لوحده كان هيبان في دقيقة. بس الأول وقّف الطلب، فالأربعة اللي وراه محدش وصلهم.`,
            how: R`[[z.object]] ليه عادتين مش باينين:

- [[.optional()]] بتقبل إن المفتاح **مش موجود** أو [[undefined]]. [[null]] حاجة تانية: محتاجة [[.nullable()]]. و JSON مفيهوش [[undefined]] أصلًا، فـ «مفيش» بتوصل غالبًا [[null]].
- المفتاح اللي مش في الـ schema **بيتشال في صمت**. ده بيحمي من [[role: "admin"]]، وبيخبّي عليك مفتاح نسيته. [[z.strictObject]] بترفضه وتقول اسمه.`,
            when: R`أي شكوى شكلها «بعمل كذا ومفيش حاجة بتحصل»: طلب، مستخدم، منتج، صورة.`,
            mistakes: R`تبدأ من الشاشة. تكتب [[catch]] بترمي رسالة السيرفر. تصلّح أول سبب وتقول خلصت. وتجرّب الإنشاء على الداتا الحقيقية وتنسى باقة اسمها «تجربة» قدام الناس.`
          },
          teach: R`## السؤال الأول: اتحفظت ولا لأ؟

قبل أي كود، عدّ اللي في الداتابيز. لو الباقة هناك، المشكلة في العرض. لو مش هناك، كل كود العرض بريء. هنا العدد متغيّرش من شهر: **الإنشاء نفسه بيفشل.**

المعمل: سيرفر بداتا في الذاكرة، وصفحة React.

~~~js server.mjs
import http from "node:http";
import fs from "node:fs";
import { z } from "zod";

const badge = z.object({ label: z.string() });   // شارة على الكارت: «الأوفر»

const createPlan = z.object({
  title: z.string().min(1),
  badge: badge.optional(),
});
const updatePlan = z.object({
  title: z.string().min(1).optional(),
  badge: badge.nullable().optional(),
  benefits: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
});

const plans = [
  { id: 1, title: "شهري", benefits: ["كل الكورسات"], badge: null, isActive: true, prices: [{ months: 1, price: 150 }] },
  { id: 2, title: "سنوي", benefits: ["كل الكورسات", "شهادة"], badge: null, isActive: true, prices: [{ months: 12, price: 1200 }] },
];

async function api(req, id) {
  let body = "";
  for await (const chunk of req) body += chunk;
  if (req.method === "GET") return [200, plans];
  const parsed = (id ? updatePlan : createPlan).safeParse(JSON.parse(body));
  if (!parsed.success) return [400, { errors: parsed.error.issues.map((i) => $__bt$__{i.path.join(".")}: $__{i.message}$__bt) }];
  if (id) return [200, Object.assign(plans.find((p) => p.id === id), parsed.data)];
  const plan = { id: plans.length + 1, benefits: [], badge: null, isActive: true, prices: [], ...parsed.data };
  plans.push(plan);
  return [201, plan];
}

http.createServer(async (req, res) => {
  const [, , , id] = req.url.split("/");
  if (req.url.startsWith("/api/plans")) {
    const [status, data] = await api(req, Number(id));
    res.writeHead(status, { "content-type": "application/json" });
    return res.end(JSON.stringify(data));
  }
  const file = req.url === "/out.js" ? "out.js" : "index.html";
  res.writeHead(200, { "content-type": file === "out.js" ? "text/javascript" : "text/html; charset=utf-8" });
  res.end(fs.readFileSync(file));
}).listen(4873, () => console.log("http://localhost:4873"));
~~~

~~~jsx App.jsx
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

async function send(method, url, body) {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.errors.join("، "));
  return data;
}

const toLines = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean);

function PlanModal({ editData, onClose }) {
  const [title, setTitle] = useState(editData?.title ?? "");
  const [benefits, setBenefits] = useState(editData?.benefits.join("\n") ?? "");
  const [error, setError] = useState("");
  const isEdit = Boolean(editData);

  async function save() {
    try {
      const body = { title, badge: null, benefits: toLines(benefits) };
      if (isEdit) await send("PATCH", "/api/plans/" + editData.id, body);
      else await send("POST", "/api/plans", body);
    } catch {
      setError("حصلت مشكلة");
    }
  }

  return (
    <dialog open>
      <input aria-label="الاسم" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea aria-label="المميزات" value={benefits} onChange={(e) => setBenefits(e.target.value)} />
      {isEdit && <button>زوّد مدة وسعر</button>}
      <button onClick={save}>احفظ</button>
      <button onClick={onClose}>اقفل</button>
      <p role="alert">{error}</p>
    </dialog>
  );
}

function Home({ plans }) {
  const shown = plans.filter((p) => [1, 2].includes(p.id));
  return <ul id="home">{shown.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}

function Dashboard() {
  const [plans, setPlans] = useState([]);
  const [open, setOpen] = useState(false);
  useEffect(() => { fetch("/api/plans").then((r) => r.json()).then(setPlans); }, []);
  return (
    <main>
      <button onClick={() => setOpen(true)}>باقة جديدة</button>
      <ul id="list">{plans.map((p) => <li key={p.id}>{p.title} ({p.benefits.length} مميزات)</li>)}</ul>
      <h2>الصفحة الرئيسية</h2>
      <Home plans={plans} />
      {open && <PlanModal onClose={() => setOpen(false)} />}
    </main>
  );
}

createRoot(document.querySelector("#root")).render(<Dashboard />);
~~~

~~~bash
npm i react react-dom zod esbuild
npx esbuild App.jsx --bundle --jsx=automatic --outfile=out.js
node server.mjs
~~~

[[index.html]] فيه [[<div id="root">]] و [[<script src="/out.js">]] بس. و [[toLines]] هي نفس تنضيف درس «textarea بتاكل الـ Enter والمسافات»: وقت الحفظ بس.

---

## السبب ١: [[null]] مش «مش موجود»

الشاشة بتقول «حصلت مشكلة». الـ [[catch]] رمت الرسالة الحقيقية. ابعت نفس الطلب من غيرها (DevTools › Network › Copy as cURL):

~~~text POST /api/plans   {"title":"3 months","badge":null,"benefits":["certificate"]}
{"errors":["badge: Invalid input: expected object, received null"]}  400
~~~

الفورم بيبعت [[badge: null]] يعني «من غير شارة»، والـ schema بتقول [[badge.optional()]].

(في Zod 3 نفس الرسالة: [[Expected object, received null]].)

## السبب ٢: مفتاح اتشال في صمت

شلت [[badge]] من الطلب عشان أكمّل:

~~~text POST /api/plans   {"title":"3 months","benefits":["certificate"]}
{"id":3,"benefits":[],"badge":null,"isActive":true,"prices":[],"title":"3 months"}  201
~~~

**٢٠١، نجاح**، و [[benefits]] فاضية! [[createPlan]] مفيهاش [[benefits]] أصلًا، و [[updatePlan]] فيها. اتنين كتبوهم في يومين مختلفين.

لو كنت وقفت عند السبب الأول، كنت هتسلّم شغل بيضيّع المميزات.

**الحل للاتنين:** schema واحدة، والتعديل مشتق منها:

~~~js server-fixed.mjs (الجزء اللي اتغيّر)
const createPlan = z.strictObject({
  title: z.string().min(1),
  badge: badge.nullable().optional(),
  benefits: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
  prices: z.array(z.strictObject({ months: z.number().int().positive(), price: z.number().positive() })).optional(),
});
const updatePlan = createPlan.partial();
~~~

[[.partial()]] بتخلّي كل المفاتيح اختيارية، فمستحيل واحدة تنسى مفتاح في التانية. و [[strictObject]] بتصرخ لو الفورم بعت اسم غلط:

~~~text POST   {"title":"x","benefitz":["a"]}
{"errors":[": Unrecognized key: \"benefitz\""]}  400
~~~

---

## الأسباب ٣ و ٤ و ٥: في React

~~~jsx App-fixed.jsx
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

async function send(method, url, body) {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.errors.join("، "));
  return data;
}

const toLines = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean);

function PlanModal({ editData, onClose }) {
  const [planId, setPlanId] = useState(editData?.id ?? null);
  const [title, setTitle] = useState(editData?.title ?? "");
  const [benefits, setBenefits] = useState(editData?.benefits.join("\n") ?? "");
  const [error, setError] = useState("");

  async function save() {
    try {
      const body = { title, badge: null, benefits: toLines(benefits) };
      if (planId) await send("PATCH", "/api/plans/" + planId, body);
      else setPlanId((await send("POST", "/api/plans", body)).id);
      setError("");
    } catch (e) {
      setError("متحفظتش: " + e.message);
    }
  }

  return (
    <dialog open>
      <input aria-label="الاسم" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea aria-label="المميزات" value={benefits} onChange={(e) => setBenefits(e.target.value)} />
      {planId && <button onClick={() => send("PATCH", "/api/plans/" + planId, { prices: [{ months: 3, price: 400 }] })}>زوّد مدة وسعر</button>}
      <button onClick={save}>احفظ</button>
      <button onClick={onClose}>اقفل</button>
      <p role="alert">{error}</p>
    </dialog>
  );
}

function Home({ plans }) {
  const shown = plans.filter((p) => p.isActive && p.prices.length > 0);
  return <ul id="home">{shown.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}

function Dashboard() {
  const [plans, setPlans] = useState([]);
  const [open, setOpen] = useState(false);
  const load = () => fetch("/api/plans").then((r) => r.json()).then(setPlans);
  useEffect(() => { load(); }, []);
  return (
    <main>
      <button onClick={() => setOpen(true)}>باقة جديدة</button>
      <ul id="list">{plans.map((p) => <li key={p.id}>{p.title} ({p.benefits.length} مميزات)</li>)}</ul>
      <h2>الصفحة الرئيسية</h2>
      <Home plans={plans} />
      {open && <PlanModal onClose={() => { setOpen(false); load(); }} />}
    </main>
  );
}

createRoot(document.querySelector("#root")).render(<Dashboard />);
~~~

**٣. «مفيش مكان أحط السعر».** زرار السعر كان [[isEdit && …]]، و [[isEdit]] جاية من [[editData]] اللي الأب بعتها. الباقة الجديدة بقى ليها id في السيرفر، والـ props متعرفش. الحل [[planId]] في state: بتبدأ من [[editData]]، وبتتملي بعد الإنشاء. ومعاها اتحلت حاجة محدش اشتكى منها: الحفظ مرتين كان هيعمل باقتين، ودلوقتي التانية [[PATCH]].

**٤. القفل من غير تحميل.** القايمة اتجابت مرة لما الصفحة فتحت. دلوقتي [[onClose]] بتنادي [[load()]].

> زرار السعر هنا بيبعت سعر ثابت (٣ شهور بـ ٤٠٠) عشان المعمل يفضل قصير. في الحقيقة هو فورم فيه المدة والسعر، وفشله بيتعرض زي فشل [[save]].

**٥. «بوقفها ولسه ظاهرة».** الصفحة الرئيسية كانت بتختار بـ ids مكتوبة في الكود: [[[1, 2].includes(p.id)]]. فلا الجديدة هتظهر أبدًا، ولا الموقوفة هتختفي. الحل: [[p.isActive && p.prices.length > 0]].

---

## التأكيد: نفس الخطوات قبل وبعد

سكربت متصفح: باقة جديدة، احفظ مرتين، زوّد سعر، اقفل، وبعدين وقّف «سنوي»:

| | قبل | بعد |
|---|---|---|
| الرسالة | حصلت مشكلة | (فاضية) |
| زرار السعر | مش موجود | موجود |
| القايمة | شهري، سنوي | شهري، سنوي، ٣ شهور |
| الصفحة الرئيسية | شهري، سنوي | شهري، سنوي، ٣ شهور |
| بعد وقف «سنوي» | شهري، **سنوي** | شهري، ٣ شهور |

**المنع:** اختبار واحد ماشي السكة كلها: أنشئ من الشاشة، واقراها من الصفحة العامة. لا اختبار الفورم لوحده ولا الـ API لوحده كان هيشوف الخمسة.`,
          lines: [
            R`[[strictObject]]: مفتاح مش معروف = خطأ باسمه، مش مسح في صمت.`,
            R`الاسم نص، و [[min(1)]] بترفض النص الفاضي: من غيرها باقة من غير اسم هتتحفظ عادي.`,
            R`[[nullable]] بتقبل [[null]]، و [[optional]] بتقبل إنه مش موجود. محتاجين الاتنين.`,
            R`المميزات، قايمة نصوص. ده المفتاح اللي كان ناقص في الإنشاء.`,
            R`قفلة الـ schema.`,
            R`التعديل = نفس الـ schema وكله اختياري. مكان واحد يتعدّل.`,
          ],
          sol: R`لو لقيت فرق، قرّر الأول هو مقصود ولا نسيان. فيه مفاتيح بتتبعت في الإنشاء بس (زي [[ownerId]]): دي بتتشال صراحة: [[createPlan.omit({ ownerId: true }).partial()]].

كل اللي فوق اتشغّل على React 19.3 و Zod 4.6 و Node 24، والخطوات في Chrome.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** لكل schema: هتقبل [[{}]]؟ و [[{ note: null }]]؟ و [[{ note: "" }]]؟ (أ) [[z.string().optional()]] (ب) [[z.string().nullable()]] (ج) [[z.string().nullish()]]`, done: R`جدول ٣ × ٣ كتبته قبل التشغيل.`, sol: R`~~~js nulls.mjs
import { z } from "zod";
const schemas = { optional: z.string().optional(), nullable: z.string().nullable(), nullish: z.string().nullish() };
for (const [name, note] of Object.entries(schemas)) {
  const row = [{}, { note: null }, { note: "" }].map((body) => (z.object({ note }).safeParse(body).success ? "✓" : "✗"));
  console.log(name.padEnd(10), "{} " + row[0], " null " + row[1], ' "" ' + row[2]);
}
~~~

~~~text
optional   {} ✓  null ✗  "" ✓
nullable   {} ✗  null ✓  "" ✓
nullish    {} ✓  null ✓  "" ✓
~~~

- [[nullish()]] = الاتنين مع بعض.
- [[nullable()]] لوحدها بترفض [[{}]]: المفتاح **لازم** يكون موجود، حتى لو [[null]].
- النص الفاضي نص. لو مش عايزه: [[.min(1)]].` },
            { lvl: 'تطبيق', t: R`**اختبر من غير ما توسّخ:** عايز تتأكد إن الصفحة الرئيسية بتعرض باقة جديدة وتخفي الموقوفة، والسيرفر عليه داتا حقيقية. اكتب اختبار Playwright بيبدّل رد [[/api/plans]] في المتصفح بس.`, done: R`الصفحة عرضت باقتك الوهمية، والسيرفر معرفش عنها حاجة.`, sol: R`~~~js home.test.mjs
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const plan = (id, title, isActive) => ({ id, title, isActive, benefits: [], badge: null, prices: [{ months: 1, price: 50 }] });

await page.route("**/api/plans", (route) => route.fulfill({ json: [plan(91, "وهمية شغالة", true), plan(92, "وهمية واقفة", false)] }));
await page.goto("http://localhost:4873");
await page.locator("#home li").first().waitFor();
console.log("الصفحة:", await page.locator("#home li").allTextContents());
await browser.close();

const real = await fetch("http://localhost:4873/api/plans").then((r) => r.json());
console.log("السيرفر:", real.map((p) => p.title));
~~~

~~~text node home.test.mjs
الصفحة: [ 'وهمية شغالة' ]
السيرفر: [ 'شهري', 'سنوي' ]
~~~

- محتاج [[npm i playwright-core]]، و [[channel: "chrome"]] بيشغّل Chrome اللي عندك من غير تنزيل متصفح تاني. والسيرفر لازم يكون شغال.
- [[page.route]] بيمسك الطلب قبل ما يخرج من المتصفح، و [[fulfill]] بيرد من عندك.
- **اكتب الـ pattern بعد ما تشوف الرابط الحقيقي.** [["**/api/plans"]] مش هيمسك [[/api/plans?lang=ar&t=…]]. اطبع الأول: [[page.on("request", (r) => console.log(r.url()))]].
- لو الـ pattern غلط، الاختبار هيشوف الداتا الحقيقية ويقولك «الميزة مكسورة»، وهي سليمة.` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لصاحب المنصة (مش مبرمج) رد من ٤ سطور: إيه اللي كان بيحصل، واتأكدت إزاي، ويجرّب إيه بنفسه. من غير ولا كلمة تقنية.`, done: R`فيه خطوات يعملها بنفسه، ومفيهوش «اتصلحت» لوحدها.`, sol: R`نموذج:

> الباقة الجديدة ماكانتش بتتحفظ أصلًا، والرسالة اللي كانت بتظهر ماكانتش بتقول السبب. ولما كانت بتوقف باقة، الصفحة الرئيسية ماكانتش بتسأل لوحة التحكم، كانت بتعرض باقتين ثابتين.
>
> عملت باقة تجربة، وحطيت لها سعر، وظهرت للزوار، ووقفتها فاختفت، ومسحتها.
>
> جرّب: ضيف باقة، واحفظ، ودوس «زوّد مدة وسعر» من نفس الشباك، وافتح الصفحة الرئيسية. وبعدين وقّفها وافتحها تاني.

ليه كده: السطر التاني دليل مش وعد، والتالت بيخليه يكتشف لو فيه سبب **سادس** لسه محدش شافه.` },
          ],
          ref: [
            { t: "Zod: Objects (strictObject, partial)", url: "https://zod.dev/api?id=objects" },
            { t: "Zod: Nullables", url: "https://zod.dev/api?id=nullables" },
            { t: "React: useState", url: "https://react.dev/reference/react/useState" },
            { t: "Playwright: Mock APIs", url: "https://playwright.dev/docs/mock" },
          ],
        },
      ]
    }
]);
