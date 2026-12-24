// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "TypeScript مع React، وفورمات الشغل",
      l: 2,
      n: "القارئ يكتب أنواع props و hooks و events من غير any، ويعمل فورم كبير بـ validation مشتركة مع السيرفر.",
      items: [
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
        }
      ]
    }
]);
