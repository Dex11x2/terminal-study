// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Transitions و Actions: الإرسال على طريقة React 19",
      l: 1,
      n: "القارئ يبعت ويعدّل ويمسح من غير ما الشاشة تهنّج، ومن غير useState لكل pending وخطأ، والشاشة بتسبق السيرفر.",
      items: [
        {
          cmd: "useTransition و useDeferredValue",
          title: "خانة البحث متهنّجش وهي بتفلتر list تقيلة",
          desc: R`React بتقسم التحديثات لنوعين: عاجلة (الحرف اللي بيتكتب لازم يظهر فورًا) ومش عاجلة (النتايج ممكن تتأخر شوية). [[useDeferredValue(query)]] بيدّيك نسخة من القيمة «متأخرة»: الخانة بتستخدم [[query]] وبتتحدث فورًا، والـ list التقيلة بتستخدم [[deferredQuery]] وبتترسم في الخلفية، ولو المستخدم كتب حرف تاني React بترمي الـ render القديم وتبدأ بالجديد.

و [[useTransition]] نفس الفكرة بس من ناحية الـ setState: [[startTransition(() => setTab('reports'))]] بتقول «التغيير ده مش عاجل»، و [[isPending]] بيقولك إنه لسه شغال عشان تعرض مؤشر.`,
          example: R`import { memo, useDeferredValue, useState, useTransition } from 'react'

const Results = memo(function Results({ query }: { query: string }) {
  const visible = ITEMS.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  return <ul>{visible.map(item => <li key={item}>{item}</li>)}</ul>
})
export function SearchPage() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery
  return (
    <>
      <input aria-label="Search" value={query} onChange={e => setQuery(e.target.value)} />
      <div style={{ opacity: isStale ? 0.5 : 1 }}><Results query={deferredQuery} /></div>
    </>
  )
}
export function Tabs() {
  const [tab, setTab] = useState<'home' | 'reports'>('home')
  const [isPending, startTransition] = useTransition()
  return <button onClick={() => startTransition(() => setTab('reports'))}>Reports {isPending && '…'}</button>
}`,
          try: R`خد [[SlowSearch]] من درس Profiler، وخلي كل [[<li>]] بطيء بعمد ([[const start = performance.now(); while (performance.now() - start < 0.2) {}]]). اكتب بسرعة وحس بالتهنيج. بعدين طبّق [[useDeferredValue]] و [[memo]] زي المثال، وكرّر. وجرّب تشيل الـ memo بس وسيب الـ deferred.`,
          flag: "script",
          deep: {
            why: R`لما كل حرف بيعمل render لـ list فيها آلاف العناصر، المتصفح مش بيلحق يرسم الحرف نفسه غير لما الـ list تخلص، فالمستخدم يحس إن الكيبورد بيهنّج (INP وحش). الحل القديم كان debounce: بيستنى المستخدم يقف، فالنتايج بتتأخر حتى على جهاز سريع. الـ deferred value بيدّي الجهاز السريع نتايج فورية، والجهاز البطيء خانة سلسة ونتايج متأخرة شوية.`,
            how: R`لما [[query]] يتغير، React بتعمل render عاجل الأول بالـ [[deferredQuery]] القديمة: الخانة بتتحدث، و [[Results]] بياخد نفس الـ prop القديمة فالـ memo بيتخطاه، فالـ render ده سريع جدًا. بعدين React بتعمل render تاني في الخلفية بالقيمة الجديدة. الـ render ده ممكن يتقطع: لو حرف جديد جه، React بترميه وتبدأ من الأول.

عشان كده الـ [[memo]] على Results جزء أساسي: من غيره الـ render العاجل نفسه هيرسم الـ list (لأن الأب اترسم)، والتأجيل ملوش لازمة. (مع React Compiler ده بيحصل لوحده.)

[[isStale]] بمقارنة القيمتين بيعرّفك إن النتايج المعروضة قديمة، فتعمل opacity أو spinner صغير بدل ما تفضّي الشاشة.

[[useTransition]]: أي setState جوه [[startTransition]] بيتعلّم «transition»، فمبيوقفش التفاعل، ولو فيه Suspense (lazy page أو useSuspenseQuery) React بتسيب الشاشة القديمة ظاهرة بدل ما تعرض الـ fallback، و [[isPending]] بيبقى true لحد ما يخلص. في React 19 الـ callback ممكن يبقى async (دي الـ Actions). والـ router (React Router و Next) بيعمل التنقل جوه transition لوحده.

الفرق: useTransition لما انت اللي بتنادي setState، و useDeferredValue لما القيمة جاية لك (prop أو من hook تاني) ومش في إيدك تلف الـ setState.

والاتنين مش بيخلّوا الحساب أسرع: الـ list لسه بتاخد نفس الوقت، هم بس بيخلوها متوقفش الحاجات العاجلة. لو الـ list نفسها ضخمة، الحل virtualization (الدرس الجاي).`,
            when: R`فلترة أو بحث في list كبيرة على الفرونت، و charts بتتحسب من input، و tabs بتفتح محتوى تقيل، والتنقل لصفحات lazy. ومش للـ controlled input نفسه: قيمة الخانة لازم تفضل عاجلة.`,
            mistakes: R`تلف [[setQuery]] بتاع الخانة نفسها في startTransition: الكتابة نفسها بتتأخر وتتلخبط. و useDeferredValue من غير memo على الجزء التقيل، فمفيش فرق. وتستخدمها بدل debounce لطلبات الشبكة: الـ deferred بيقلل الـ renders مش الطلبات، ولو الـ query رايحة لـ API لسه محتاج debounce أو React Query بـ key. وتفتكر إنها بتسرّع الحساب نفسه.`
          },
          teach: R`## الفكرة: الخانة عاجلة، والـ list تستنى

[[SearchPage]] خانة بحث بتفلتر list تقيلة. بدل ما الـ list تترسم مع كل حرف قبل ما الحرف نفسه يظهر، بنديها نسخة «متأخرة» من النص ([[deferredQuery]])، فالخانة بتتحدث فورًا والـ list بتلحق بعدين. و [[Tabs]] نفس الفكرة من ناحية الـ setState بـ [[useTransition]].

اتشغّل في Vite 8.3 + React 19.3 (وضع التطوير) في Chrome headless: [[ITEMS]] ٢٠٠٠ عنصر، وكل [[<li>]] هو [[SlowItem]] من الـ solCode (بياخد 0.2ms عن قصد، يعني الـ list كلها حوالي ٤٠٠ms). كتبنا [[duct]] بـ Playwright (حرف كل 30ms، وكل الـ ٢٠٠٠ عنصر فيهم [[duct]] فالـ list مبتصغرش) بتلات طرق: من غير تأجيل، وبالمثال زي ما هو، وبالتأجيل من غير [[memo]].

---

## ١. الـ import

~~~text المثال
import { memo, useDeferredValue, useState, useTransition } from 'react'
~~~

كل حاجة من [[react]] نفسها، مفيش مكتبة.

## ٢. الجزء التقيل ملفوف في memo

~~~text المثال
const Results = memo(function Results({ query }: { query: string }) {
  const visible = ITEMS.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  return <ul>{visible.map(item => <li key={item}>{item}</li>)}</ul>
})
~~~

- نفس الفلترة بتاعة درس Profiler، بس في component لوحده بياخد [[query]] كـ prop.
- [[memo]] هنا **شرط**: هتشوف تحت ليه.

## ٣. القيمتين

~~~text المثال
const [query, setQuery] = useState('')
const deferredQuery = useDeferredValue(query)
const isStale = query !== deferredQuery
~~~

- [[query]]: النص الحقيقي، بيتحدث مع كل حرف.
- [[useDeferredValue(query)]]: بيرجّع نسخة من [[query]] «متأخرة». لما [[query]] تتغير، React بترسم الأول والنسخة دي لسه بالقيمة القديمة (render سريع)، وبعدين ترسم render تاني في الخلفية بالقيمة الجديدة. ولو جه حرف جديد والـ render اللي في الخلفية لسه مخلصش، React بترميه وتبدأ بالجديد.
- [[isStale]]: [[!==]] يعني «مش متساويين». لو مختلفين، يبقى اللي معروض في الـ list قديم.

## ٤. الـ JSX

~~~text المثال
<input aria-label="Search" value={query} onChange={e => setQuery(e.target.value)} />
<div style={{ opacity: isStale ? 0.5 : 1 }}><Results query={deferredQuery} /></div>
~~~

- [[aria-label="Search"]]: اسم للخانة يقراه قارئ الشاشة (ومنه بنلاقيها في الاختبارات).
- الخانة بتاخد [[query]] (عاجلة)، و [[Results]] بياخد [[deferredQuery]] (متأخرة).
- [[isStale ? 0.5 : 1]]: ternary، «لو قديمة خليها باهتة نص شفافية، غير كده عادي». [[opacity]] من 0 (مختفي) لـ 1 (ظاهر خالص).

### ليه الـ memo شرط؟

مع كل حرف، [[SearchPage]] بيعيد الرسم (الـ state بتاعته اتغيرت). في الـ render العاجل ده [[deferredQuery]] لسه القديمة، فـ [[Results]] بياخد نفس الـ prop. [[memo]] بيشوف ده ويتخطاه، فالـ render العاجل بياخد ميلي ثواني. من غير memo، Results هيترسم في الـ render العاجل كابن للأب، والـ ٤٠٠ms راجعة.

---

## ٥. البطء المقصود (الـ solCode)

~~~text solCode
function SlowItem({ text }: { text: string }) {
  const start = performance.now()
  while (performance.now() - start < 0.2) { /* بطء مقصود للتجربة */ }
  return <li>{text}</li>
}
~~~

- [[performance.now()]]: الوقت بالميلي ثانية بدقة عالية.
- [[while (...) {}]]: لفة فاضية لحد ما يعدّي 0.2ms. ده بيحاكي component تقيل، والمتصفح مش بيقدر يعمل أي حاجة تانية وهي شغالة.
- [[/* ... */]]: تعليق جوه السطر.
- و [[Results]] في الـ solCode بيرسم [[<SlowItem key={item} text={item} />]] بدل [[<li>]].

---

## ٦. اللي حصل

قسنا لكل حرف الوقت من الـ [[input]] event لحد أول frame بعده (يعني الحرف بان امتى):

| الطريقة | وقت كل حرف لحد ما يبان | الكتابة كلها (٤ حروف) | renders لـ Results |
|---|---|---|---|
| من غير تأجيل ([[query]] للـ list) | 542 و 541 و 537 و 542 ms | 2294ms | 4 |
| المثال ([[deferredQuery]] + [[memo]]) | 37 و 27 و 30 و 38 ms | 222ms | 4 بدأوا، واحد بس اتعرض |
| [[deferredQuery]] من غير [[memo]] | 547 و 536 و 542 و 538 ms | 2310ms | 8 |

وتتبعنا الـ list اتعرضت إمتى (النص في الخانة، وعدد الـ [[li]]، والـ opacity):

~~~text الناتج (المثال)
["d",2000,"0.5"]
["duct",2000,"1"]
~~~

- من غير تأجيل: كل حرف استنى الـ list كلها (نص ثانية) قبل ما يظهر. الكيبورد «بيهنّج».
- بالمثال: الحروف ظهرت في حوالي 30ms. الـ list بقت باهتة بعد أول حرف، ومظهرتش النتايج الوسطانية ([[du]] و [[duc]])، ونطت على طول لـ [[duct]] لما المستخدم وقف. الـ renders اللي في الخلفية بتاعة [[du]] و [[duc]] بدأت واترمت.
- من غير memo: التأجيل شغال (الـ list نطت برضه)، بس كل حرف رسم Results مرتين (عاجل + خلفية = 8)، والعاجل لوحده ٥٠٠ms. يعني ولا فرق للمستخدم.

---

## ٧. [[useTransition]]

~~~text المثال
const [tab, setTab] = useState<'home' | 'reports'>('home')
const [isPending, startTransition] = useTransition()
return <button onClick={() => startTransition(() => setTab('reports'))}>Reports {isPending && '…'}</button>
~~~

- [[useState<'home' | 'reports'>]]: النوع union: القيمة يا [['home']] يا [['reports']] بس.
- [[useTransition()]] بيرجّع حاجتين: [[isPending]] (true وفيه transition شغال) و [[startTransition]].
- [[startTransition(() => setTab('reports'))]]: أي setState جوه الدالة دي بيتعلّم «مش عاجل».
- [[{isPending && '…'}]]: لو [[isPending]] بـ true اعرض [['…']]، لو false مبيترسمش حاجة.

رسمنا تحت الزرار محتوى التاب، وتاب Reports بياخد 300ms. سجّلنا الصفحة بعد الدوسة:

~~~text الناتج
3ms    Reports …  | home
307ms  Reports    | reports ready
~~~

بعد 3ms الزرار بقى «Reports …» والتاب القديم ([[home]]) لسه ظاهر، وبعد ما الـ render التقيل خلص التاب الجديد ظهر والنقط اختفت. المستخدم شاف رد فعل فوري بدل شاشة واقفة.

---

## الخلاصة

| | [[useDeferredValue(value)]] | [[useTransition()]] |
|---|---|---|
| بتستخدمه لما | القيمة جاية لك (prop أو state) | انت اللي بتنادي setState |
| بيرجّع | نسخة متأخرة من القيمة | [[isPending]] و [[startTransition]] |
| تعرف إنه شغال بـ | [[value !== deferred]] | [[isPending]] |

- الجزء التقيل لازم يتخطى الـ render العاجل: [[memo]] (أو React Compiler).
- مبيسرّعوش الحساب: بيخلوه ميوقفش الكتابة والدوس. والـ input نفسه دايمًا عاجل.`,
          lines: [
            R`[[memo]] عشان الـ list متتعادش غير لما الـ prop بتاعها يتغير، و [[useDeferredValue]] بيدّي نسخة متأخرة من قيمة، و [[useTransition]] بيعلّم تحديث state إنه مش عاجل، و [[useState]] للقيم نفسها.`,
            R`الجزء التقيل ملفوف في [[memo]]، وده شرط عشان التأجيل يفرق: في الـ render العاجل الـ [[query]] اللي واصله لسه القيمة القديمة، فـ [[memo]] بيتخطاه والخانة تتحدث فورًا. من غير [[memo]] هيترسم في الـ render العاجل برضه والتقطيع يرجع.`,
            R`بيفلتر آلاف العناصر مع كل قيمة جديدة لـ [[query]]، و [[toLowerCase]] على الناحيتين عشان البحث ميفرقش بين الحروف الكبيرة والصغيرة. ده الشغل التقيل اللي عايزينه يتأخر.`,
            R`بيرسم [[<li>]] لكل نتيجة. [[key={item}]] بيعرّف React كل عنصر بقيمته، فلما الفلترة تشيل عناصر React تعرف مين اتشال ومين فضل بدل ما تعيد بناء الكل. الـ key لازم يكون فريد، والأسماء هنا مختلفة.`,
            R`قفلة الدالة وقفلة [[memo]].`,
            R`الصفحة: خانة بحث فوق، والنتايج تحت.`,
            R`القيمة العاجلة: الخانة بتستخدمها، فكل حرف بيظهر فورًا مهما كانت النتايج تقيلة.`,
            R`[[useDeferredValue]] بيرجّع نسخة من [[query]] بتتأخر: لما [[query]] يتغير، React الأول ترسم و [[deferredQuery]] لسه القديمة (فالخانة تتحدث فورًا)، وبعدين تعمل render تاني في الخلفية بالقيمة الجديدة، وتقطعه لو المستخدم كتب حرف كمان. في أول render بيرجّع نفس القيمة.`,
            R`لو القيمتين مختلفين يبقى الـ render اللي بالقيمة الجديدة لسه مخلصش، والنتايج اللي على الشاشة تبع كلام قديم. بنحسبه وقت الرسم بدل ما نخزنه في state.`,
            R`بداية الـ JSX، والقوس عشان الـ JSX اللي على كذا سطر يتقري كله كقيمة [[return]].`,
            R`Fragment بيلم الخانة والنتايج من غير عنصر زيادة في الـ DOM.`,
            R`controlled input: [[value={query}]] بيخلي الخانة تعرض الـ state، و [[onChange]] بيحدّثها مع كل حرف. ولأن [[setQuery]] تحديث عاجل عادي الخانة عمرها ما تتأخر. و [[aria-label]] بيدّي الخانة اسم لقارئ الشاشة لأن مفيش [[<label>]].`,
            R`النتايج بتاخد [[deferredQuery]] مش [[query]]، فهي اللي بتتأخر. والـ div بيبقى باهت ([[opacity: 0.5]]) طول ما [[isStale]] بـ [[true]]، فالمستخدم يعرف إن النتايج بتتحدث. الأقواس المزدوجة في [[style]]: الأولى للـ JavaScript جوه JSX والتانية الـ object نفسه.`,
            R`قفلة الـ Fragment اللي لامم الخانة والنتايج.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[SearchPage]].`,
            R`مثال تاني: [[useTransition]] للحالة اللي إنت فيها اللي بتنادي الـ set بنفسك (مش جايلك قيمة من برا)، زي تغيير تاب بيرسم صفحة تقيلة.`,
            R`state التاب الحالي، والنوع union من القيمتين بس، فـ TypeScript يرفض [[setTab('settings')]] مثلًا.`,
            R`[[startTransition]] بتلف الـ set وتعلّمه إنه مش عاجل، فـ React ترسمه في الخلفية وتسيب الشاشة القديمة شغالة وتقدر تقطعه لو جه تحديث عاجل. و [[isPending]] بيبقى [[true]] من لحظة البداية لحد ما الـ render الجديد يخلص.`,
            R`الضغط بيبدأ transition جواه [[setTab('reports')]]: التاب القديم يفضل ظاهر وبيرد على المستخدم لحد ما الجديد يجهز، بدل ما الصفحة تتجمد. و [[{isPending && '…'}]] بيعرض [[…]] جنب الكلمة وهو شغال؛ ولما [[isPending]] تبقى [[false]] React مبترسمش حاجة مكانها.`,
            R`قفلة [[Tabs]].`,
          ],
          sol: R`من غير أي حاجة: كل حرف بيظهر متأخر، وأحيانًا حرفين يظهروا مع بعض. مع useDeferredValue و memo: الحروف بتظهر فورًا، والـ list بتبقى باهتة لحظة وبعدين تتحدث، ولو كتبت بسرعة الـ list بتقفز للنتيجة الأخيرة من غير ما تعدّي على الوسطانية.

من غير الـ memo (والـ deferred موجود): التهنيج راجع تقريبًا زي الأول، لأن الـ render العاجل بيرسم الـ list برضه كابن للصفحة. ده أهم درس في التجربة.

في الـ Profiler هتشوف commits سريعة للخانة، و commits أطول للـ list بعدها، وبعضها متلغي.`,
          solCode: R`function SlowItem({ text }: { text: string }) {
  const start = performance.now()
  while (performance.now() - start < 0.2) { /* بطء مقصود للتجربة */ }
  return <li>{text}</li>
}
const Results = memo(function Results({ query }: { query: string }) {
  const visible = ITEMS.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  return <ul>{visible.map(item => <SlowItem key={item} text={item} />)}</ul>
})`
        },
        {
          cmd: "form actions",
          title: "React 19: action على الفورم، و useActionState و useOptimistic من غير Next",
          desc: R`في React 19 تقدر تدّي [[<form action={fn}>]] دالة (حتى في Vite من غير سيرفر)، و React بتناديها بالـ [[FormData]] جوه transition، وبتعمل reset للفورم لما تخلص بنجاح. و [[useActionState(action, initial)]] بيدّيك الـ state اللي الـ action رجّعتها (أخطاء أو نتيجة) و [[isPending]]، و [[useFormStatus()]] في أي component جوه الفورم يعرف إنه بيتبعت.

و [[useOptimistic(value, reducer)]] بيعرض قيمة متفائلة وانت مستني الـ action، وبترجع للقيمة الحقيقية لوحدها لما الـ action تخلص، سواء نجحت أو فشلت. في Next.js نفس الـ hooks مع Server Actions (تاب Next.js، درس useActionState).`,
          example: R`import { useActionState, useOptimistic } from 'react'
import { useFormStatus } from 'react-dom'

type State = { error: string | null; saved: string | null; email: string }
function SubmitButton() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
}
export function NewsletterForm({ subscribe }: { subscribe: (email: string) => Promise<void> }) {
  const [state, formAction, isPending] = useActionState(async (_prev: State, formData: FormData): Promise<State> => {
    const email = String(formData.get('email') ?? '').trim()
    if (!email.includes('@')) return { error: 'Enter a valid email', saved: null, email }
    try {
      await subscribe(email)
      return { error: null, saved: email, email: '' }
    } catch {
      return { error: 'Server error, try again', saved: null, email }
    }
  }, { error: null, saved: null, email: '' })
  return (
    <form action={formAction}>
      <input name="email" aria-label="Email" defaultValue={state.email} />
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.saved && !isPending && <p role="status">Subscribed {state.saved}</p>}
    </form>
  )
}
export function LikeButton({ likes, onLike }: { likes: number; onLike: () => Promise<void> }) {
  const [optimisticLikes, addOptimistic] = useOptimistic(likes, (current, delta: number) => current + delta)
  async function likeAction() {
    addOptimistic(1)
    await onLike()
  }
  return <form action={likeAction}><button>♥ {optimisticLikes}</button></form>
}`,
          try: R`ارسم NewsletterForm بـ subscribe بتستنى ثانيتين. اكتب «bad» وابعت: الرسالة تظهر والنص يفضل في الخانة. امسح [[defaultValue={state.email}]] وكرّر: النص بيتمسح مع الخطأ. بعدين ارسم LikeButton جوه أب عنده [[likes]] في state، و onLike بتفشل مرة وتنجح مرة (وفي النجاح الأب يزوّد likes)، ودوس.`,
          flag: "script",
          deep: {
            why: R`الفورم العادي في React فيه كود بيتكرر: [[e.preventDefault()]]، و isSubmitting، و try/catch، و state للخطأ، و reset بعد النجاح، وزرار مقفول. الـ Actions بتعمل الدورة دي جاهزة، ومع Next.js نفس الفورم بيشتغل حتى قبل ما الـ JS يتحمّل. و useOptimistic بيدّيك الـ optimistic update من غير كاش ومن غير rollback بإيدك.`,
            how: R`[[action={fn}]] على [[<form>]]: React بتمنع الإرسال العادي وتنادي fn بـ [[FormData]] (كل خانة ليها name). وده بيحصل جوه transition، فالواجهة مبتهنّجش، وأي [[useFormStatus]] تحته بيقول [[pending: true]]. و [[useFormStatus]] بيقرا حالة الفورم الأب، فلازم يتنادى في component جوه [[<form>]] مش في الـ component اللي بيرسم الفورم نفسه.

[[useActionState(fn, initial)]] بيلف الـ action: fn بتاخد الـ state اللي فاتت والـ FormData، واللي بترجّعه بيبقى [[state]] الجديدة. الأخطاء المتوقعة (validation، وإيميل مستخدم) بترجع كقيمة مش throw: أي throw بيروح لأقرب ErrorBoundary. و [[isPending]] true طول ما شغالة، وطلبات ورا بعض بتتنفذ بالترتيب.

الـ reset: بعد ما الـ action تخلص، React بتعمل [[form.reset()]] للـ uncontrolled inputs، يعني كل خانة ترجع لـ defaultValue بتاعها. ده كويس بعد النجاح، ومزعج بعد الخطأ (المستخدم يكتب تاني من الأول). الحل في المثال: الـ state بترجّع الإيميل اللي اتكتب، و [[defaultValue={state.email}]]، فالـ reset بيرجّع الخانة لنفس النص في الخطأ، ولفاضي في النجاح (متجرّب).

[[useOptimistic(likes, reducer)]]: طول ما مفيش action شغالة، [[optimisticLikes]] = [[likes]]. جوه action، [[addOptimistic(1)]] بيعرض [[likes + 1]] فورًا. لما الـ action تخلص، React بترمي القيمة المتفائلة وترجع لـ [[likes]] الحقيقية: لو الأب زوّدها (نجاح) تفضل 11، لو لأ (فشل) ترجع 10 لوحدها. و addOptimistic لازم تتنادى جوه action أو transition، وإلا React بتطبع warning.

والفرق عن React Query: useOptimistic للحالات البسيطة اللي الـ state فيها في component واحد، و [[onMutate]] بتاع Query لما نفس البيانات معروضة في كذا مكان من الكاش.`,
            when: R`فورمات بسيطة لحد متوسطة في React 19 (اشتراك، وتعليق، وإعدادات)، وأي فورم في Next.js مع Server Actions. و useOptimistic لـ like و toggle وإضافة تعليق. ولفورم كبير بـ validation لحظي ورسايل لكل خانة، react-hook-form لسه أقوى (وممكن يتجمع مع actions).`,
            mistakes: R`[[useFormStatus]] في نفس الـ component اللي بيرسم الـ form فيرجّع دايمًا false. و throw للأخطاء المتوقعة فالصفحة تروح للـ ErrorBoundary بدل رسالة تحت الخانة. ونسيان الـ reset: المستخدم يفقد اللي كتبه بعد خطأ. و [[value]] (controlled) على الخانات مع actions، فالـ reset ملوش أثر والـ state متلخبطة. و [[addOptimistic]] برا action. و [[onSubmit]] و [[action]] الاتنين على نفس الفورم.`
          },
          teach: R`## الفكرة: الفورم بياخد دالة، و React بتعمل الباقي

[[NewsletterForm]] فورم اشتراك من غير [[onSubmit]] ولا [[preventDefault]] ولا [[useState]] للخطأ أو للتحميل: [[<form action={formAction}>]] بيبعت الـ FormData لدالة، و [[useActionState]] بيمسك اللي الدالة رجّعته، و [[useFormStatus]] بيعرف إن الفورم بيتبعت. و [[LikeButton]] بيزوّد الرقم فورًا بـ [[useOptimistic]] قبل ما الطلب يخلص.

اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، بالـ LikeHost اللي في الـ solCode، و [[subscribe]] بتستنى ثانيتين (وخلّيناها تفشل في المرة التانية عشان نشوف الـ catch).

---

## ١. الـ imports

~~~text المثال
import { useActionState, useOptimistic } from 'react'
import { useFormStatus } from 'react-dom'
~~~

[[useFormStatus]] من [[react-dom]] مش [[react]]، لأنه مربوط بعنصر [[<form>]] في الـ DOM.

## ٢. شكل الـ state

~~~text المثال
type State = { error: string | null; saved: string | null; email: string }
~~~

- [[error]]: رسالة خطأ أو [[null]].
- [[saved]]: الإيميل اللي اشترك أو [[null]].
- [[email]]: النص اللي هيرجع في الخانة بعد ما الـ action تخلص (هتفهم ليه تحت).

## ٣. زرار بيعرف حالة الفورم

~~~text المثال
function SubmitButton() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
}
~~~

- [[useFormStatus()]]: بيقرا حالة أقرب [[<form>]] **فوقه**. عشان كده هو component لوحده جوه الفورم، مش في NewsletterForm نفسه (هناك الفورم تحته مش فوقه، فـ [[pending]] هتفضل false).
- [[disabled={pending}]]: الزرار مقفول وهو بيتبعت، فمفيش ضغطتين.
- [[<button>]] من غير [[type]] جوه فورم = submit.

## ٤. الـ action

~~~text المثال
const [state, formAction, isPending] = useActionState(async (_prev: State, formData: FormData): Promise<State> => {
~~~

- [[useActionState(fn, initial)]] بيرجّع ٣ حاجات: [[state]] (آخر حاجة [[fn]] رجّعتها، أو [[initial]] في الأول)، و [[formAction]] (نسخة ملفوفة من fn تحطها على الفورم)، و [[isPending]].
- [[async]]: الدالة بترجّع promise، فينفع جواها [[await]].
- [[_prev]]: الـ state اللي فاتت (مش محتاجينها، فالـ [[_]] في أول الاسم عرف إنها مش مستخدمة).
- [[formData: FormData]]: كل خانات الفورم اللي ليها [[name]]. React بتبعتها لوحدها.
- [[: Promise<State>]]: الدالة بترجّع (بعد الانتظار) State.

~~~text المثال
const email = String(formData.get('email') ?? '').trim()
if (!email.includes('@')) return { error: 'Enter a valid email', saved: null, email }
~~~

- [[formData.get('email')]]: قيمة الخانة اللي [[name="email"]]. نوعها [[string | File | null]]، فـ [[?? '']] و [[String(...)]] بيضمنوا نص.
- [[.trim()]]: شيل المسافات من الأول والآخر.
- الخطأ المتوقع بيرجع **كقيمة** مش [[throw]]. ومعاه [[email]] اللي اتكتب.

~~~text المثال
try {
  await subscribe(email)
  return { error: null, saved: email, email: '' }
} catch {
  return { error: 'Server error, try again', saved: null, email }
}
~~~

- [[try / catch]]: لو [[subscribe]] رمت error، الـ catch بيمسكها ويرجّع رسالة بدل ما الصفحة تقع. ([[catch]] من غير [[(e)]] مسموح لو مش محتاج الـ error نفسه.)
- النجاح: [[email: '']] عشان الخانة تفضى.

~~~text المثال
}, { error: null, saved: null, email: '' })
~~~

القيمة الأولى لـ [[state]].

## ٥. الـ JSX

~~~text المثال
<form action={formAction}>
  <input name="email" aria-label="Email" defaultValue={state.email} />
  <SubmitButton />
  {state.error && <p role="alert">{state.error}</p>}
  {state.saved && !isPending && <p role="status">Subscribed {state.saved}</p>}
</form>
~~~

- [[action={formAction}]]: React بتمنع الإرسال العادي (مفيش reload)، وتنادي الدالة بالـ FormData جوه transition.
- [[defaultValue={state.email}]]: الخانة uncontrolled. بعد ما الـ action تخلص، React بتعمل [[form.reset()]]، يعني كل خانة ترجع لـ [[defaultValue]] بتاعها. وبما إن [[defaultValue]] = [[state.email]]: بعد الخطأ ترجع للنص اللي اتكتب، وبعد النجاح تفضى.
- [[role="alert"]] و [[role="status"]]: قارئ الشاشة بيقرا الرسالة لوحده لما تظهر.
- [[!isPending]]: متعرضش «Subscribed» القديمة وفيه إرسال جديد شغال.

### اللي حصل

~~~text الناتج (Chrome)
   843ms submit "bad"           input="bad"      button="Save"       disabled=false  msg="Enter a valid email"
  1110ms submit a@b.com         input="a@b.com"  button="Saving..."  disabled=true   msg="Enter a valid email"
  3221ms after 2s               input=""         button="Save"       disabled=false  msg="Subscribed a@b.com"
  5475ms c@d.com (server fails) input="c@d.com"  button="Save"       disabled=false  msg="Server error, try again"
~~~

- [[bad]]: الرسالة ظهرت والنص فضل في الخانة.
- [[a@b.com]]: الزرار بقى «Saving...» ومقفول على طول. والرسالة القديمة لسه ظاهرة لأن [[state]] مبتتغيرش غير لما الـ action تخلص.
- بعد ثانيتين: «Subscribed a@b.com» والخانة فضيت.
- الطلب اللي فشل: الـ catch رجّع الرسالة، والإيميل فضل في الخانة.

ومن غير [[defaultValue={state.email}]]:

~~~text الناتج (Chrome)
submit "bad"   input=""   msg="Enter a valid email"
~~~

الخطأ ظهر بس الخانة اتمسحت: الـ reset بيحصل بعد أي action، ناجحة أو لأ.

---

## ٦. [[useOptimistic]]

~~~text المثال
export function LikeButton({ likes, onLike }: { likes: number; onLike: () => Promise<void> }) {
  const [optimisticLikes, addOptimistic] = useOptimistic(likes, (current, delta: number) => current + delta)
~~~

- [[useOptimistic(value, reducer)]]: بيرجّع [[optimisticLikes]] (اللي هيتعرض) و [[addOptimistic]] (تضيف تعديل متفائل).
- طول ما مفيش action شغالة: [[optimisticLikes]] = [[likes]] بالظبط.
- الـ reducer [[(current, delta) => current + delta]]: لما تنادي [[addOptimistic(1)]]، React بتنادي الـ reducer بالقيمة الحالية و [[1]].

~~~text المثال
async function likeAction() {
  addOptimistic(1)
  await onLike()
}
return <form action={likeAction}><button>♥ {optimisticLikes}</button></form>
~~~

- [[addOptimistic(1)]]: الرقم يزيد على الشاشة فورًا.
- [[await onLike()]]: الطلب الحقيقي. لما يخلص، الـ action خلصت، و React بترمي التعديل المتفائل وترجع لـ [[likes]] اللي جاية من الأب.
- [[<form action={likeAction}>]]: الـ action لازم تبقى جوه action أو transition عشان [[addOptimistic]] يشتغل، والفورم بيوفر ده.

### الـ solCode: أب بيفشل مرة وينجح مرة

~~~text solCode
const [likes, setLikes] = useState(10)
const attempt = useRef(0)
async function onLike() {
  await new Promise(r => setTimeout(r, 1000))
  attempt.current++
  if (attempt.current % 2 === 1) return // فشل: مفيش تحديث
  setLikes(l => l + 1)
}
~~~

- [[new Promise(r => setTimeout(r, 1000))]]: promise بتخلص بعد ثانية، يعني «استنى ثانية».
- [[attempt]]: ref بيعد المحاولات (مش ظاهر، فمش state).
- [[% 2 === 1]]: المحاولة الفردية (1، 3...) «تفشل»: ترجع من غير ما تزوّد. الزوجية تزوّد [[likes]].

~~~text الناتج (Chrome)
click 1: right after = ♥ 11
click 1: after 1.2s  = ♥ 10
click 2: right after = ♥ 11
click 2: after 1.2s  = ♥ 11
~~~

- الدوسة الأولى: 11 فورًا، والطلب «فشل» فالأب فضل 10، والرقم رجع 10 لوحده. مفيش rollback كتبناه.
- التانية: 11 فورًا، والأب زوّد فعلًا، فالرقم الحقيقي بقى 11 وفضل.

---

## الخلاصة

| الأداة | بتدّيك |
|---|---|
| [[<form action={fn}>]] | FormData، من غير preventDefault، جوه transition، و reset بعد ما تخلص |
| [[useActionState(fn, initial)]] | [[state]] اللي fn رجّعتها، و [[formAction]]، و [[isPending]] |
| [[useFormStatus()]] | [[pending]] للفورم اللي فوقه (في component جوه الفورم) |
| [[useOptimistic(value, reducer)]] | قيمة متفائلة وقت الـ action، وترجع للحقيقية لوحدها |

- الأخطاء المتوقعة ترجع كقيمة، مش [[throw]].
- الـ reset بيمسح الخانات: رجّع اللي اتكتب في الـ state واستخدمه [[defaultValue]].`,
          lines: [
            R`[[useActionState]] بيشغّل دالة (action) لما الفورم يتبعت ويحفظ اللي بترجّعه كـ state ومعاه [[isPending]]، و [[useOptimistic]] بيعرض قيمة مؤقتة على الشاشة لحد ما الـ action تخلص. الاتنين من React 19.`,
            R`ده من [[react-dom]] مش [[react]] لأنه خاص بعنصر [[<form>]] في الـ DOM. بيقول لأي component جوه الفورم هل الفورم ده بيتبعت دلوقتي.`,
            R`شكل اللي الـ action بترجّعه كل مرة: [[error]] رسالة خطأ أو [[null]]، و [[saved]] الإيميل اللي اتسجّل أو [[null]]، و [[email]] القيمة اللي الخانة ترجع لها بعد الإرسال.`,
            R`زرار الإرسال في component لوحده، ودي مش مسألة ترتيب وبس: [[useFormStatus]] بيقرا حالة أقرب [[<form>]] **فوقه** في الشجرة، فلازم يتنادى في component مترسوم جوه الفورم، مش في الـ component اللي بيرسم الفورم نفسه.`,
            R`[[pending]] بيبقى [[true]] من ساعة ما الفورم يتبعت لحد ما الـ action تخلص، والزرار بيترسم تاني لما يتغير. لو ناديت [[useFormStatus]] في [[NewsletterForm]] نفسه (برّه الفورم) هيرجّع [[false]] على طول.`,
            R`وقت الإرسال الزرار بيتقفل فالمستخدم ميعرفش يبعت مرتين، والنص بيتغير لـ «Saving...» عشان يعرف إن فيه حاجة شغالة. ومن غير [[type]] الزرار اللي جوه فورم بيبقى [[submit]] تلقائي، فالضغطة بتبعت الفورم.`,
            R`قفلة [[SubmitButton]].`,
            R`فورم الاشتراك. [[subscribe]] جاي من الأب، ودي الدالة اللي بتكلم السيرفر فعلًا وبترجّع Promise؛ بنستقبلها كـ prop عشان الفورم ميعرفش تفاصيل الـ API، ونقدر نختبره بدالة وهمية.`,
            R`بيرجّع تلاتة: [[state]] آخر حاجة الـ action رجّعتها، و [[formAction]] نسخة ملفوفة من الـ action هنحطها على الفورم، و [[isPending]] هل لسه شغالة. الـ action بتاخد الـ state اللي فاتت (مش محتاجينها فاسمها [[_prev]]) و [[FormData]] فيها كل خانات الفورم، واللي بترجّعه بيبقى [[state]] الجديدة ويعمل re-render.`,
            R`[[get('email')]] بتقرا الخانة اللي [[name]] بتاعها [[email]]. بترجّع [[null]] لو مش موجودة، فـ [[String(... ?? '')]] بتضمن إن معانا نص، و [[trim]] بتشيل المسافات اللي في الأول والآخر.`,
            R`خطأ متوقع (المستخدم كتب غلط) بنرجّعه كقيمة في الـ state مش بـ [[throw]]، فيظهر تحت الخانة. وبنرجّع [[email]] اللي كتبه عشان الفورم بيعمل reset بعد كل action، والخانة ترجع بنفس الكلام بدل ما تتمسح.`,
            R`بنحاول نكلم السيرفر، ولو رمى error نمسكه تحت ونحوّله لرسالة بدل ما يطلع للـ error boundary ويشيل الصفحة.`,
            R`بيستنى طلب الاشتراك يخلص. وطول ما احنا مستنيين، [[isPending]] و [[pending]] بتاع الزرار قيمتهم [[true]].`,
            R`نجح: مفيش خطأ، و [[saved]] فيه الإيميل عشان رسالة النجاح، و [[email]] فاضي فالـ reset يفضّي الخانة للاشتراك الجاي.`,
            R`لو [[subscribe]] رمت (السيرفر واقع أو النت قطع) بنيجي هنا. من غير اسم متغير بعد [[catch]] لأننا مش هنستخدم الـ error نفسه.`,
            R`رسالة للمستخدم، والإيميل يفضل في الخانة عشان يدوس Save تاني من غير ما يكتبه من الأول.`,
            R`قفلة الـ [[catch]].`,
            R`التاني لـ [[useActionState]] هو الـ state الأولى قبل أي إرسال: مفيش خطأ ولا نجاح، والخانة فاضية.`,
            R`بداية الـ JSX. القوس بيخلي الـ JSX ينفع يتكتب على كذا سطر من غير ما JS يحط [[;]] بعد [[return]] لوحده ويرجّع [[undefined]].`,
            R`بنحط [[formAction]] على [[action]] بتاع الفورم، و React بيمنع الـ reload لوحده، ويجمع الخانات في [[FormData]]، وينادي الـ action جوه transition. فمفيش [[onSubmit]] ولا [[preventDefault]]. وبعد ما الـ action تخلص React بيعمل reset للخانات الـ uncontrolled.`,
            R`[[name]] هو المفتاح اللي [[formData.get]] بتقرا بيه. الخانة uncontrolled ([[defaultValue]] مش [[value]])، فالمتصفح ماسك الكلام ومفيش re-render مع كل حرف، ولما الفورم يعمل reset بيرجّعها لـ [[state.email]] الجديدة. و [[aria-label]] اسم للخانة يقراه قارئ الشاشة، لأن مفيش label ظاهر.`,
            R`الزرار مترسوم جوه الـ [[<form>]]، فـ [[useFormStatus]] اللي جواه يقدر يشوف حالة الفورم ده.`,
            R`لو فيه خطأ بيتعرض: [[&&]] بترسم الـ [[<p>]] بس لو [[state.error]] نص مش فاضي. و [[role="alert"]] بيخلي قارئ الشاشة يقرا الرسالة أول ما تظهر.`,
            R`رسالة النجاح بتظهر لو فيه إيميل اتسجّل ومفيش إرسال جديد شغال، فمتفضلش ظاهرة وانت بتبعت تاني. و [[role="status"]] بيتقري بهدوء من غير ما يقاطع المستخدم.`,
            R`قفلة الفورم؛ أي خانة أو زرار جواه بيتبعت معاه وبيشوف حالته.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[NewsletterForm]].`,
            R`زرار like بيزوّد الرقم على الشاشة فورًا قبل ما السيرفر يرد. [[likes]] القيمة الحقيقية من الأب، و [[onLike]] الطلب اللي بيسجّل الـ like.`,
            R`[[optimisticLikes]] هي اللي بنعرضها: في العادي بتساوي [[likes]]، ووقت الـ action بتبقى [[likes]] زائد كل اللي اتضاف بـ [[addOptimistic]]، والدالة التانية بتقول إزاي يتطبّق التعديل. أول ما الـ action تخلص القيمة المتفائلة بتتشال وترجع [[likes]]، فلو الأب محدّثش [[likes]] الرقم بيرجع زي ما كان.`,
            R`الـ action اللي هتتحط على الفورم. [[addOptimistic]] لازم يتنادى جوه action أو transition، وده متحقق هنا لأن React بينادي أي دالة على [[<form action>]] جوه transition.`,
            R`بيزوّد 1 على الشاشة فورًا من غير ما يستنى الشبكة، فالضغطة تحس إنها سريعة.`,
            R`بيبعت الطلب ويستنى، وطول ما هو شغال الرقم المتفائل ظاهر. لما يخلص القيمة المتفائلة بتتشال، فالمفروض الأب يكون حدّث [[likes]] بالرقم الجديد (من الكاش أو الـ state)، وإلا الرقم يرجع للقديم.`,
            R`قفلة [[likeAction]].`,
            R`فورم صغير فيه زرار بس: الضغطة بتبعت الفورم، فـ React ينادي [[likeAction]] جوه transition، وده اللي بيخلي [[useOptimistic]] يشتغل. والزرار بيعرض [[optimisticLikes]] مش [[likes]].`,
            R`قفلة [[LikeButton]].`,
          ],
          sol: R`«bad»: رسالة «Enter a valid email» والنص «bad» فاضل في الخانة. إيميل سليم: الزرار «Saving...» ومقفول ثانيتين، وبعدين «Subscribed a@b.com» والخانة فاضية. من غير [[defaultValue={state.email}]]: الخطأ بيظهر والخانة بتتمسح، لأن React بتعمل reset بعد أي action خلصت.

LikeButton: الرقم بيبقى ♥ 11 فورًا. لو onLike فشلت (والأب مزوّدش)، بيرجع ♥ 10 لوحده لما الـ promise تخلص. لو نجحت والأب زوّد، بيفضل 11. (الاتنين متجرّبين في اختبار بـ user-event.)`,
          solCode: R`function LikeHost() {
  const [likes, setLikes] = useState(10)
  const attempt = useRef(0)
  async function onLike() {
    await new Promise(r => setTimeout(r, 1000))
    attempt.current++
    if (attempt.current % 2 === 1) return // فشل: مفيش تحديث
    setLikes(l => l + 1)
  }
  return <LikeButton likes={likes} onLike={onLike} />
}
<NewsletterForm subscribe={() => new Promise(r => setTimeout(r, 2000))} />`
        }
      ]
    }
]);
