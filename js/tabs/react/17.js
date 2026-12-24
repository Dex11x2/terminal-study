// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "state التطبيق والتحديث الحي",
      l: 2,
      n: "القارئ يختار مكان كل state بسبب، ويحفظها، ويوصّل تحديثات السيرفر، ويتتبع مشكلة بيانات من أول الشاشة لآخر الـ API.",
      items: [
        {
          cmd: "Zustand",
          title: "store عام صغير من غير providers",
          desc: R`Zustand مكتبة state عام: بتعمل store بـ [[create]] فيه القيم والدوال اللي بتغيّرها، وأي component يقرا منه بـ hook. مفيش Provider تلف بيه التطبيق.

المهم: اقرا بـ selector، [[useCartStore(s => s.items)]]. كده الـ component بيعيد الرسم لما القيمة دي بس تتغير. لو ناديت [[useCartStore()]] من غير selector، هيعيد الرسم مع أي تغيير في الـ store كله.`,
          example: R`import { create } from 'zustand'

type CartState = {
  items: { id: string; qty: number }[]
  add: (id: string) => void
}
export const useCartStore = create<CartState>()(set => ({
  items: [],
  add: id => set(s => {
    const found = s.items.find(i => i.id === id)
    return { items: found ? s.items.map(i => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...s.items, { id, qty: 1 }] }
  }),
}))
// في أي component:
const count = useCartStore(s => s.items.reduce((n, i) => n + i.qty, 0))
const add = useCartStore(s => s.add)`,
          try: R`[[npm i zustand]]، واعمل component بيعرض count وزرار بيعمل add. بعدين اقرا الاتنين مع بعض [[useCartStore(s => ({ count: s.items.length, add: s.add }))]] وشوف الـ error «Maximum update depth exceeded».`,
          flag: "script",
          deep: {
            why: "فيه state كتير components بعيدة عن بعض محتاجاها: السلة (الـ header بيعرض العدد، وصفحة المنتج بتضيف، وصفحة الدفع بتقرا)، والـ sidebar مفتوح ولا لأ، والـ toasts. context ممكن، بس كل تغيير بيعيد رسم كل اللي بيقروه. Zustand بيخلي كل component يشترك في الجزء اللي يهمه بس.",
            how: R`الـ store عايش برا React: object عادي في module، و [[create]] بترجّع hook. الـ hook جواه مبني على [[useSyncExternalStore]]: الـ component بيشترك في الـ store، ومع كل [[set]] Zustand بيشغّل الـ selector بتاع كل component ويقارن النتيجة بالقديمة بـ [[Object.is]]. لو زي ما هي، مفيش render.

[[set]] بتعمل merge على المستوى الأول بس: [[set({ items })]] بتسيب باقي الـ keys زي ما هي، بس جوه items لازم تعمل نسخة بنفسك (immutable). ولو set أخدت دالة، بتاخد الـ state الحالية.

الـ selector اللي بيرجّع object جديد ([[s => ({ a: s.a, b: s.b })]]) بيرجع مرجع جديد كل مرة، فالمقارنة دايمًا «اتغير». في v5 ده بيعمل loop لحد «Maximum update depth exceeded». الحل: selector لكل قيمة، أو [[useShallow]] من [[zustand/shallow]] بيقارن محتوى الـ object مش مرجعه.

وتقدر توصل للـ store برا React خالص: [[useCartStore.getState().add('x')]]. في مشروع حقيقي كان فيه دالة [[toast()]] بتنادي [[useToastStore.getState().push(...)]] من جوه interceptor بتاع axios. ده استخدام نضيف.

وفي نفس المشروع كان فيه store واحد ١١٠٠ سطر شايل كل بيانات السيرفر (موظفين، وإيرادات، ومصروفات) ودوال [[loadX]] لكل واحدة، و ٢٢ component بيقروا بـ [[useDataStore()]] من غير selector. النتيجة: أي تحميل في أي حتة بيعيد رسم كل الصفحات دي. بيانات السيرفر مكانها React Query، و Zustand للـ state بتاعة الفرونت بس.`,
            when: "Client state مشتركة بين components بعيدة: السلة قبل الدفع، وتفضيلات الواجهة، والـ modals و toasts، و wizard من كذا خطوة.",
            mistakes: R`[[useStore()]] من غير selector. و selector بيرجّع object جديد من غير useShallow. وتخزين بيانات السيرفر في الـ store (loading و error و refetch بإيدك). وتعديل الـ state في مكانها جوه set ([[s.items.push(x)]]).`
          },
          teach: R`## الفكرة: object عايش برا React، والـ components بتشترك فيه

[[useCartStore]] store فيه سلة ([[items]]) ودالة [[add]] بتضيف منتج. أي component في أي مكان يقرا منه بـ selector، من غير Provider. اتشغّل في Vite + React 19.3 + Zustand 5.0 في Chrome headless، بـ ٣ components: واحد بيعرض العدد، وواحد فيه زرارين add، وواحد بيقرا الـ store كله من غير selector عشان نقارن.

---

## ١. شكل الـ store: [[type CartState]]

~~~text cartStore.ts
type CartState = {
  items: { id: string; qty: number }[]
  add: (id: string) => void
}
~~~

- [[items]]: array، كل عنصر فيه [[id]] (اسم المنتج) و [[qty]] (الكمية). و [[[]]] بعد النوع معناها «array من ده».
- [[add: (id: string) => void]]: دالة بتاخد id ومبترجّعش حاجة ([[void]]).

الـ store فيه **القيم والدوال اللي بتغيّرها** في مكان واحد.

## ٢. [[create<CartState>()(set => ({...}))]]

~~~text cartStore.ts
export const useCartStore = create<CartState>()(set => ({
~~~

- [[create]] من [[zustand]] بتعمل الـ store وترجّع **hook**، عشان كده اسمه بيبدأ بـ [[use]].
- [[<CartState>]] النوع، وبعده [[()]] فاضية وبعدها [[(...)]] تانية. دي دالتين ورا بعض: الأولى بتاخد النوع بس، والتانية بتاخد الـ store. Zustand عاملها كده عشان TypeScript مبيعرفش ياخد نوع بإيدك ويستنتج الباقي في نفس النداء.
- [[set => ({ ... })]]: دالة Zustand بتناديها مرة واحدة وتدّيها [[set]] (الأداة اللي بتغيّر الـ state)، وهي بترجّع الـ state الأولى. والأقواس [[({ })]] عشان arrow ترجّع object (من غيرها الـ [[{]] تتقري بداية جسم الدالة).

## ٣. [[add]] و [[set(s => ...)]]

~~~text cartStore.ts
  items: [],
  add: id => set(s => {
    const found = s.items.find(i => i.id === id)
    return { items: found ? s.items.map(i => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...s.items, { id, qty: 1 }] }
  }),
~~~

- [[set]] بتاخد دالة بتاخد الـ state الحالية [[s]] وترجّع **الحقول اللي اتغيرت بس**. Zustand بتدمجها مع الباقي (merge)، فـ [[add]] نفسها مبتضيعش.
- [[s.items.find(...)]]: أول عنصر الـ id بتاعه زي المطلوب، أو [[undefined]].
- السطر الطويل من جوه لبرة:
  - [[{ ...i, qty: i.qty + 1 }]]: نسخة من العنصر والكمية زايدة واحد.
  - [[s.items.map(i => (i.id === id ? نسخة : i))]]: array جديدة، العنصر ده بس متغير.
  - [[[...s.items, { id, qty: 1 }]]]: array جديدة فيها القديم وعنصر جديد في الآخر. و [[{ id }]] اختصار [[{ id: id }]].
  - [[found ? الأولى : التانية]]: موجود؟ زوّد. مش موجود؟ ضيف.

كل ده نسخ جديدة، مش تعديل في المكان: Zustand بتقارن بالمرجع زي React.

## ٤. القراية بـ selector

~~~text أي component
const count = useCartStore(s => s.items.reduce((n, i) => n + i.qty, 0))
const add = useCartStore(s => s.add)
~~~

الـ selector دالة بتاخد الـ state كلها وترجّع الحتة اللي الـ component محتاجها.

- [[reduce((n, i) => n + i.qty, 0)]]: بتلف على العناصر وتجمع. [[0]] البداية، و [[n]] المجموع لحد دلوقتي، و [[i]] العنصر الحالي. فـ mug بـ ٢ و pen بـ ١ = [[3]].
- [[s => s.add]]: الدالة نفسها. مرجعها ثابت طول عمر الـ store.

بعد كل [[set]] Zustand بتشغّل selector كل component وتقارن الناتج بالقديم بـ [[Object.is]]. لو هو هو، مفيش render.

---

## ٥. اللي حصل لما اتشغّل

الـ components بتطبع سطر كل render. والسطور متكررة مرتين لأن [[<StrictMode>]] في التطوير بيرسم كل component مرتين، فبصّ عليهم كأنهم مرة.

~~~text الـ Console
render Count 0 / render AddBtn / render Whole 0
>> add mug
render Count 1
render Whole 1
>> add mug
render Count 2
render Whole 1
>> add pen
render Count 3
render Whole 2
~~~

| الـ component | بيقرا | اترسم تاني إمتى |
|---|---|---|
| [[Count]] | [[s => ...reduce]] (رقم) | كل مرة الرقم اتغير |
| [[AddBtn]] | [[s => s.add]] | ولا مرة بعد الأول |
| [[Whole]] | [[useCartStore()]] من غير selector | **كل** [[set]]، حتى لما عدد العناصر فضل ١ |

### من برا React خالص

~~~text الـ Console
useCartStore.getState().items
[{"id":"mug","qty":2},{"id":"pen","qty":1}]
~~~

[[getState()]] بيقرا الـ store من أي ملف عادي (interceptor، أو دالة toast) من غير hook.

### الـ selector اللي بيرجّع object

~~~text Bad.tsx
const { count, add } = useCartStore(s => ({ count: s.items.length, add: s.add }))
~~~

~~~text الـ Console
[error] The result of getSnapshot should be cached to avoid an infinite loop
[pageerror] Maximum update depth exceeded. ...
An error occurred in the <Bad> component.
~~~

الصفحة فضيت. [[({ ... })]] بيعمل object **جديد** كل مرة يتنادى، و [[Object.is]] بين اتنين objects مختلفين = [[false]] دايمًا، فـ React شايفة إن الـ store «اتغير» في كل مرة تسأل، وترسم، وتسأل، لحد ما توقف التطبيق.

### نفس الـ selector جوه [[useShallow]] (الـ solCode)

~~~text الشاشة
Cart (0)
>> click, click
Cart (1)
~~~

[[useShallow]] بيقارن الـ object حقل حقل ([[count]] زي ما هو؟ [[add]] زي ما هي؟) بدل المرجع، فاشتغل. الرقم ١ مش ٢ لأن [[count]] هنا [[items.length]] (عدد المنتجات المختلفة) والضغطتين على mug. وبيتعمل import من [[zustand/react/shallow]] أو [[zustand/shallow]]، الاتنين نفس الدالة.

---

## الخلاصة

| الشكل | بيعمل إيه |
|---|---|
| [[create<T>()(set => ({...}))]] | يعمل الـ store ويرجّع hook |
| [[set(s => ({ حقل }))]] | يغيّر، ويدمج مع الباقي |
| [[useStore(s => s.x)]] | الـ component يعيد الرسم لما [[x]] بس يتغير |
| [[useStore()]] | يعيد الرسم مع أي تغيير |
| [[useShallow]] | لو لازم ترجّع object أو array من الـ selector |
| [[useStore.getState()]] | برا React |

> selector لكل قيمة، وكل قيمة يا رقم يا نص يا دالة يا مرجع موجود في الـ store. أي حاجة بتتعمل جديدة جوه الـ selector محتاجة [[useShallow]].`,
          lines: [
            R`من zustand محتاجين [[create]] بس: بتعمل الـ store وترجّع hook جاهز. مفيش provider ولا context.`,
            R`شكل الـ store كله في type واحد: البيانات والدوال اللي بتغيّرها مع بعض.`,
            R`[[items]] array عناصر السلة، كل عنصر [[id]] المنتج و [[qty]] الكمية.`,
            R`[[add]] دالة جوه الـ store نفسه بتضيف منتج بالـ [[id]]. الـ components بتنادي الدالة دي بدل ما تعدّل [[items]] بنفسها، فالقاعدة (زوّد الكمية لو موجود) في مكان واحد.`,
            R`قفلة الـ type.`,
            R`[[create<CartState>()]] بيعمل الـ store، و [[useCartStore]] هو الـ hook اللي أي component بيقرا بيه. الـ [[()]] الزيادة بعد النوع مطلوبة مع TypeScript عشان النوع يتطبق صح، وخصوصًا لما تضيف middleware زي [[persist]]. و [[set]] الدالة اللي بتغيّر الـ state.`,
            R`القيمة الأولى: سلة فاضية.`,
            R`[[add]] بتنادي [[set]] بدالة بتاخد الـ state الحالية [[s]]، فدايمًا بنحسب على أحدث قيمة حتى لو [[add]] اتنادت مرتين ورا بعض بسرعة.`,
            R`بندوّر هل المنتج ده موجود في السلة.`,
            R`لو موجود: [[map]] بترجّع array جديدة فيها نسخة من العنصر بكمية + 1. لو لأ: array جديدة فيها كل القديم + العنصر الجديد. لازم نسخ جديدة عشان zustand بيقارن المراجع، ولو عدّلت [[s.items]] مباشرة الـ components مش هتعرف إن حاجة اتغيرت. و [[set]] بيدمج الـ object اللي رجّعته مع باقي الـ store (merge على أول مستوى بس)، فـ [[add]] نفسها بتفضل موجودة.`,
            R`قفلة [[set]] وقفلة [[add]].`,
            R`قفلة الـ object وقفلة [[create(...)]].`,
            R`selector: الدالة دي بتتنادى على الـ state وبترجّع رقم (مجموع الكميات). zustand بيعيد رسم الـ component لما الناتج يتغير بس، فلو حاجة تانية في الـ store اتغيرت والعدد زي ما هو، مفيش render. من غير selector ([[useCartStore()]]) الـ component هيترسم مع أي تغيير في الـ store كله.`,
            R`بنقرا الدالة [[add]] بس. مرجعها مبيتغيرش أبدًا، فالسطر ده عمره ما بيسبب re-render، وتقدر تستخدمها في [[onClick={() => add(id)}]].`,
          ],
          sol: R`بـ selectors منفصلة: الرقم بيزيد مع كل add. بالـ object هتلاقي الصفحة وقعت بـ «Maximum update depth exceeded»، وقبلها warning: «The result of getSnapshot should be cached to avoid an infinite loop». الـ selector بيرجّع object جديد كل مرة يتنادى، و Zustand بتقارن بـ [[Object.is]]، فكل مرة شايفة «حاجة جديدة» وتطلب render، والـ render يعمل object جديد، وهكذا.

الحل: selector لكل قيمة زي المثال، أو لف الـ selector بـ [[useShallow]] اللي بيقارن الـ object حقل حقل.`,
          solCode: R`import { useShallow } from 'zustand/react/shallow'

function CartButton() {
  const { count, add } = useCartStore(useShallow(s => ({ count: s.items.length, add: s.add })))
  return <button onClick={() => add('mug')}>Cart ({count})</button>
}`
        },
        {
          cmd: "persist",
          title: "احفظ الـ store في localStorage لوحده",
          desc: R`الـ middleware [[persist]] بيحفظ الـ store في localStorage مع كل تغيير، ويرجّعه لما الصفحة تفتح. بتدّيله [[name]] (المفتاح في التخزين)، و [[partialize]] تختار بيه الحقول اللي تتحفظ بس.

مفيد للثيم، واللغة، والسلة قبل الدخول. ولو غيّرت شكل البيانات في نسخة جديدة، [[version]] و [[migrate]] بيحوّلوا القديم للجديد بدل ما التطبيق يقع.`,
          example: R`import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Settings = { theme: 'light' | 'dark'; lang: 'ar' | 'en'; sidebarOpen: boolean; toggleTheme: () => void }

export const useSettings = create<Settings>()(
  persist(
    set => ({
      theme: 'light', lang: 'ar', sidebarOpen: true,
      toggleTheme: () => set(s => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
    }),
    { name: 'myapp-settings', version: 1, partialize: s => ({ theme: s.theme, lang: s.lang }) }
  )
)`,
          try: R`غيّر الثيم واعمل refresh: باقي. افتح DevTools > Application > Local Storage وبص على [[myapp-settings]]: هتلاقي theme و lang و version، ومفيش sidebarOpen.`,
          flag: "script",
          deep: {
            why: "من غير persist بتكتب loadSettings و saveSettings بإيدك، وتفتكر تنادي save في كل setter، وتتعامل مع JSON بايظ. وفي مشروع حقيقي كان settings store بالشكل ده بالظبط: قراية من localStorage في الأول، و [[saveSettings({ ...get(), theme })]] في كل دالة. persist بيعمل ده في ٣ سطور.",
            how: R`persist بيلف دالة الـ store. لما الـ store يتعمل، بيقرا المفتاح من التخزين ويدمجه فوق القيم الافتراضية (مع localStorage ده بيحصل على طول لأنه متزامن). ومع كل set بيكتب [[partialize(state)]] كـ JSON ومعاه رقم الـ version.

الدوال مش بتتحفظ أصلًا (JSON مبيعرفش دوال)، وبتيجي من الـ store نفسه. و [[partialize]] مهمة عشان متحفظش حاجات مؤقتة: لو حفظت [[isLoading: true]] بالغلط، التطبيق هيفتح المرة الجاية وهو فاكر نفسه بيحمّل.

لو غيّرت شكل البيانات (theme بقت object مثلًا)، زوّد [[version]] واكتب [[migrate(persisted, oldVersion)]] يحوّل القديم. من غيرها المستخدمين القدام هيفتحوا بشكل قديم والتطبيق يقع.

[[storage: createJSONStorage(() => sessionStorage)]] لو عايز التخزين يروح مع قفل التاب. و [[useSettings.persist.clearStorage()]] يمسحه (مثلًا عند الخروج).

والـ side effects زي [[document.documentElement.classList.toggle('dark')]] متحطهاش جوه الـ setters: حطها في effect في component بيقرا theme، أو في [[useSettings.subscribe]]. وفي Next.js التخزين مش موجود على السيرفر، فممكن يحصل hydration mismatch: فيه [[skipHydration]] وتعمل rehydrate في effect.`,
            when: "تفضيلات بتفضل بين الزيارات، وسلة الزائر قبل الدخول، ومسودة wizard طويل.",
            mistakes: R`تحفظ الـ store كله بما فيه loading و errors. وتحفظ توكن أو بيانات حساسة. ومفيش version فتغيير الشكل يوقّع المستخدمين القدام. واتنين stores بنفس الـ name فواحد بيكتب فوق التاني.`
          },
          teach: R`## الفكرة: نفس الـ store، ملفوف في [[persist]]

[[useSettings]] store عادي فيه الثيم واللغة وحالة الـ sidebar ودالة بتقلب الثيم. الفرق الوحيد إنه ملفوف بـ [[persist]]، فكل تغيير بيتكتب في [[localStorage]]، ولما الصفحة تفتح تاني بيرجع. اتشغّل في Vite + React 19.3 + Zustand 5.0 في Chrome headless، مع زرار بيعرض الثيم وبينادي [[toggleTheme]].

---

## ١. الـ imports

~~~text settingsStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
~~~

[[persist]] **middleware**: دالة بتلف دالة الـ store وتزوّد عليها سلوك (هنا الحفظ)، والـ store نفسه مش عارف إنه اتلف. وجاية من [[zustand/middleware]] مش من [[zustand]].

## ٢. النوع

~~~text settingsStore.ts
type Settings = { theme: 'light' | 'dark'; lang: 'ar' | 'en'; sidebarOpen: boolean; toggleTheme: () => void }
~~~

[[|]] بين نصين معناها «يا ده يا ده». فـ [[theme]] مينفعش تبقى غير [['light']] أو [['dark']]، و TypeScript يرفض أي نص تاني.

## ٣. اللفّة: من برا لجوه

~~~text settingsStore.ts
export const useSettings = create<Settings>()(
  persist(
    set => ({ ...الـ store العادي... }),
    { name: 'myapp-settings', version: 1, partialize: s => ({ theme: s.theme, lang: s.lang }) }
  )
)
~~~

| الطبقة | بتاخد | بترجّع |
|---|---|---|
| [[set => ({...})]] | [[set]] | الـ state الأولى، زي درس Zustand |
| [[persist(دالة, options)]] | دالة الـ store والإعدادات | دالة store جديدة بتحفظ وترجّع |
| [[create<Settings>()(...)]] | الدالة اللي persist رجّعها | الـ hook |

و [[()]] الفاضية بعد [[create<Settings>]] لازمة هنا بالذات: من غيرها TypeScript مبيعرفش يوصّل النوع لجوه الـ middleware.

## ٤. جوه الـ store

~~~text settingsStore.ts
theme: 'light', lang: 'ar', sidebarOpen: true,
toggleTheme: () => set(s => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
~~~

- السطر الأول القيم الافتراضية: بتتستخدم أول زيارة، أو لو مفيش حاجة محفوظة.
- [[toggleTheme]]: [[set]] بدالة بتقرا الثيم الحالي وترجّع العكس. مفيش أي سطر حفظ هنا: [[persist]] بيحفظ بعد أي [[set]] لوحده.

## ٥. الـ options

| الخانة | القيمة | معناها |
|---|---|---|
| [[name]] | [['myapp-settings']] | اسم المفتاح في localStorage. لازم يبقى فريد لكل store |
| [[version]] | [[1]] | رقم «شكل» البيانات، بيتحفظ معاها |
| [[partialize]] | [[s => ({ theme: s.theme, lang: s.lang })]] | بتاخد الـ state كلها وترجّع اللي يتحفظ بس |

[[partialize]] هنا سابت [[sidebarOpen]] برا: حالة مؤقتة، كل زيارة تبدأ مفتوحة.

---

## ٦. اللي حصل لما اتشغّل

~~~text الشاشة و localStorage
 929ms الشاشة: theme: light
       localStorage: null
>> click
1235ms الشاشة: theme: dark
       localStorage: {"state":{"theme":"dark","lang":"ar"},"version":1}
>> reload
1842ms الشاشة: theme: dark
~~~

- أول فتحة: مفيش حاجة محفوظة ([[null]])، و persist مبيكتبش غير بعد أول [[set]].
- بعد الضغطة: المحفوظ JSON فيه [[state]] (theme و lang بس) و [[version]]. مفيش [[sidebarOpen]] (partialize شالتها)، ومفيش [[toggleTheme]] (JSON مبيعرفش يحفظ دوال، وهي بتيجي من الـ store نفسه كل مرة).
- بعد الـ reload: dark على طول. localStorage متزامن (synchronous)، فالقيمة المحفوظة بتتقري وقت ما الـ store يتعمل، قبل أول رسم.

### لما المحفوظ بايظ أو قديم

جربنا حالتين بإيدنا:

~~~text localStorage = 'not json{' ثم reload
الشاشة: theme: light
~~~

~~~text localStorage = {"state":{"theme":"dark","lang":"en"},"version":0} ثم reload
[error] State loaded from storage couldn't be migrated since no migrate function was provided
الشاشة: theme: light
~~~

- JSON بايظ: persist تجاهله ورجع للقيم الافتراضية من غير ما التطبيق يقع.
- version قديمة (0) والـ store بقى 1 ومفيش [[migrate]]: Zustand بيطبع error ويتجاهل المحفوظ، فالمستخدم بيخسر إعداداته. عشان كده لما تغيّر الشكل زوّد [[version]] **واكتب** [[migrate(persisted, oldVersion)]] تحوّل القديم. والأسوأ إنك تغيّر الشكل من غير ما تزوّد [[version]]: الشكل القديم يدخل كأنه الجديد.

---

## الخلاصة

| | من غير persist | بـ persist |
|---|---|---|
| بعد refresh | القيم الافتراضية | آخر قيم محفوظة |
| الحفظ | بإيدك في كل setter | بعد كل [[set]] لوحده |
| اللي بيتحفظ | ولا حاجة | اللي [[partialize]] رجّعته، كـ JSON |
| الدوال | موجودة في الـ store | مبتتحفظش، بتيجي من الكود |

> [[name]] فريد، و [[partialize]] للحاجات اللي المفروض تفضل بس، و [[version]] + [[migrate]] أول ما تغيّر الشكل.`,
          lines: [
            R`[[create]] من zustand عشان نعمل الـ store زي العادي.`,
            R`[[persist]] middleware من [[zustand/middleware]]: بيلف الـ store ويحفظه في [[localStorage]] (افتراضيًا) مع كل تغيير، ويقراه تاني لما الصفحة تفتح.`,
            R`شكل الإعدادات: الثيم واللغة وحالة الـ sidebar، ودالة [[toggleTheme]]. الـ type بيوصف كل الـ store حتى الحاجات اللي مش هتتحفظ.`,
            R`[[create<Settings>()]] بالأقواس الزيادة: مطلوبة هنا عشان TypeScript يعرف يطلّع النوع صح لما فيه middleware بيلف الـ store.`,
            R`[[persist]] بياخد حاجتين: دالة الـ store العادية، والإعدادات. وهو اللي بيرجّع للـ [[create]] store متغلّف بالحفظ.`,
            R`نفس دالة الـ store اللي كنت هتكتبها من غير [[persist]]: بتاخد [[set]] وترجّع البيانات والدوال.`,
            R`القيم الافتراضية لأول زيارة. لو فيه قيم محفوظة من قبل في التخزين، [[persist]] بيكتبها فوق دول أول ما الـ store يتعمل.`,
            R`بتقلب الثيم بـ [[set]] زي أي store. مش محتاج تكتب أي كود حفظ: [[persist]] بيلاحظ إن الـ state اتغيرت ويكتبها في [[localStorage]] لوحده.`,
            R`قفلة دالة الـ store.`,
            R`الإعدادات: [[name]] اسم المفتاح في [[localStorage]] (لازم يبقى مميز عشان ميتخانقش مع حاجة تانية)، و [[version]] رقم شكل البيانات المحفوظة، ولو غيّرت الشكل بعدين بتزوّده وتكتب [[migrate]] تحوّل القديم. و [[partialize]] بتختار الخانات اللي تتحفظ بس: الثيم واللغة، و [[sidebarOpen]] يرجع لقيمته الافتراضية مع كل فتحة.`,
            R`قفلة [[persist]].`,
            R`قفلة [[create]]، و [[useSettings]] بقى hook عادي زي أي store.`,
          ],
          sol: R`بعد refresh الثيم فاضل. في Local Storage، key [[myapp-settings]] قيمته:

[[{"state":{"theme":"dark","lang":"ar"},"version":1}]]

مفيش [[sidebarOpen]] لأن [[partialize]] اختار theme و lang بس، ومفيش [[toggleTheme]] لأن الدوال مبتتحفظش في JSON أصلًا. و [[version]] موجودة عشان لو غيّرت شكل الـ state بعدين تكتب [[migrate]]. لو لقيت sidebarOpen محفوظة، الـ partialize مش واصلة (اتكتبت برا الـ options object).`
        },
        {
          cmd: "context ولا store",
          title: "Context ولا Zustand/Redux ولا React Query؟ الـ state بتاعتك مكانها فين؟",
          desc: R`أول سؤال: البيانات دي جاية من السيرفر ولا من الفرونت؟ بيانات السيرفر (منتجات، وطلبات، والمستخدم من API) مكانها React Query أو RTK Query: الكاش والـ refetch والـ loading مشكلتهم. الـ client state: لو component واحد محتاجها، [[useState]] جواه. لو شوية components قريبين، ارفعها للأب. لو كتير وبعيدين وبتتغير نادرًا (ثيم، ولغة، والمستخدم الحالي)، Context. لو كتير وبتتغير كتير وكل واحد محتاج جزء (سلة، ومحرر، و filters معقدة)، store زي Zustand أو Redux، لأن الـ selectors بتخلي كل component يعيد الرسم بس لما الجزء بتاعه يتغير. والـ URL للي المستخدم ممكن يشاركه. Context مش state manager: هو وسيلة توصيل، وأي تغيير في قيمته بيعيد رسم كل اللي بيقروه.`,
          example: R`const { data: products } = useQuery(productQueries.list(filters))
const { theme } = useTheme()
const count = useCartStore(s => s.items.length)
const [open, setOpen] = useState(false)
const [params] = useSearchParams()`,
          try: R`خد تطبيق عندك (أو المشروع اللي بتبنيه) واعمل جدول: كل قطعة state، وجاية منين، ومين بيقراها، وبتتغير قد إيه، وهي فين دلوقتي. لاقي حاجة واحدة في المكان الغلط.`,
          flag: "script",
          deep: {
            why: "سؤال تصميم بيبان منه خبرتك: الناس اللي بتحط كل حاجة في Redux أو كل حاجة في Context بتعمل تطبيقات بطيئة وصعبة. الإجابة الكويسة بتقسّم حسب مصدر البيانات ومعدل التغيير.",
            how: R`ليه Context بطيء للحاجات اللي بتتغير كتير: أي component بيعمل [[useContext]] بيعيد الرسم مع أي تغيير في القيمة، حتى لو بيقرا جزء، ومفيش selectors. تقدر تقسّمه لـ contexts أصغر، بس بعد حد معين ده بيبقى store بإيدك. الـ stores الخارجية مبنية على [[useSyncExternalStore]]: كل component بيشترك بـ selector. وبيانات السيرفر في Redux أو Context معناها إنك بتكتب كاش بإيدك وبتنسى الـ invalidation. ومثال مشاكل حقيقية: context فيه بيانات السلة من API بـ loading و error يدوي، أو store ضخم كل الـ components بتقراه من غير selector (دروس useContext و Zustand).`,
            when: R`«إمتى تستخدم Redux؟»، و «Context بيعمل re-render لإيه؟»، و «server state و client state الفرق؟»، و «لو هتبني checkout من ٣ خطوات، الـ state فين؟» (reducer + context في الصفحة، أو Zustand لو محتاجها تفضل بعد refresh مع persist).`,
            mistakes: R`«Redux عشان التطبيق كبير» من غير سبب. و «Context بدل Redux دايمًا». ونسيان React Query خالص وحط بيانات الـ API في useState و effect. ونسيان الـ URL كمكان للـ state.`
          },
          teach: R`## الفكرة: كل نوع state ليه مكان

المثال ٥ سطور، كل سطر مكان مختلف لـ state مختلفة. مش برنامج كامل: [[productQueries]] و [[useTheme]] و [[useCartStore]] حاجات معمولة في دروس تانية (query key factory و useContext و Zustand). الإجابة في الانترفيو هي إنك تعرف تقول ليه كل سطر في مكانه.

---

## السطر سطر

~~~text المثال
const { data: products } = useQuery(productQueries.list(filters))
~~~

بيانات **سيرفر**: المنتجات عايشة في الـ database، واللي عندك نسخة ممكن تبقى قديمة. React Query بيدير الكاش والـ loading والـ refetch. [[{ data: products }]] معناها «خد خانة [[data]] وسمّيها [[products]]».

~~~text المثال
const { theme } = useTheme()
~~~

client state **قليلة التغيير** وكل التطبيق محتاجها: Context. [[useTheme]] custom hook جواه [[useContext]].

~~~text المثال
const count = useCartStore(s => s.items.length)
~~~

client state **مشتركة وبتتغير كتير**: store زي Zustand. [[s => s.items.length]] اسمه selector: الـ component ده بيقرا رقم واحد بس من الـ store، وبيعيد الرسم لما الرقم ده بس يتغير.

~~~text المثال
const [open, setOpen] = useState(false)
~~~

state **محلية**: مفتوح ولا مقفول، محدش برا الـ component محتاجها.

~~~text المثال
const [params] = useSearchParams()
~~~

state في **الـ URL** (React Router): فلاتر وصفحة وترتيب. بتفضل بعد الـ refresh، وتتبعت في لينك، وزرار Back بيرجّعها.

---

## ليه Context مش لكل حاجة؟ جربناها

عملنا سلة فيها خانة كوبون مرتين: مرة في Context ومرة في Zustand. وفي كل واحدة component تاني بيعرض عدد العناصر بس (مش بيقرا الكوبون). كتبنا [[SAVE10]] (٦ حروف) في كل خانة وعدّينا الـ renders. اتشغّل في Vite + React 19.3 + Zustand 5 في Chrome headless:

~~~text الناتج (Chrome)
context: count badge:  6
context: coupon input: 6
store: count badge:    0
store: coupon input:   6
~~~

- في Context: عداد العناصر اترسم ٦ مرات رغم إن عدد العناصر متغيرش. أي تغيير في قيمة الـ Provider بيعيد رسم **كل** اللي بيعمل [[useContext]]، ومفيش selectors.
- في Zustand: عداد العناصر صفر renders، لأن الـ selector بتاعه رجّع نفس الرقم.

عشان كده Context «وسيلة توصيل» مش state manager. ينفع تقسّمه لـ contexts أصغر، بس بعد حد معين انت كده بتكتب store بإيدك.

---

## الجدول اللي تقوله في الانترفيو

| السؤال | لو الإجابة أيوه |
|---|---|
| جاية من السيرفر؟ | React Query أو RTK Query |
| component واحد بس محتاجها؟ | [[useState]] جواه |
| شوية components قريبين؟ | ارفعها لأقرب أب |
| المستخدم ممكن يشاركها أو يرجع لها بـ Back؟ | الـ URL |
| كل التطبيق ونادرًا ما بتتغير (ثيم، لغة، المستخدم الحالي)؟ | Context |
| مشتركة وبتتغير كتير وكل واحد محتاج جزء (سلة، محرر)؟ | Zustand أو Redux بـ selectors |

---

## الخلاصة

- أول سؤال: سيرفر ولا client؟ بيانات السيرفر مكانها كاش مش [[useState]].
- Context بيعيد رسم كل اللي بيقروه مع أي تغيير، فهو للحاجات البطيئة.
- الـ store بالـ selector بيعيد رسم اللي اتأثر بس.
- الـ URL مكان state كمان، وناس كتير بتنساه.`,
          lines: [
            R`بيانات جاية من السيرفر (المنتجات) مكانها React Query مش state ولا context: هو اللي بيكيّش، ويعيد الطلب لما البيانات تقدم، ويدّيك [[isPending]] و [[error]]. و [[productQueries.list(filters)]] بترجّع الـ key والـ queryFn جاهزين من مكان واحد.`,
            R`الـ theme حاجة قليلة التغيير وكل التطبيق محتاجها، فـ context مناسب. لما تتغير كل اللي بيقرا الـ context بيترسم تاني، وده مقبول لأنها بتتغير نادرًا.`,
            R`client state مشتركة بتتغير كتير (السلة): store زي Zustand بـ selector. الـ [[s => s.items.length]] بيخلي الـ component يترسم تاني بس لو العدد اتغير، مش مع أي تغيير في الـ store؛ و context مبيعرفش يعمل كده.`,
            R`state محلية (القايمة مفتوحة ولا لأ) مكانها جوه الـ component بـ [[useState]]. محدش تاني محتاجها، فمفيش داعي تطلّعها لـ store أو context.`,
            R`حاجة المستخدم ممكن يشاركها أو يرجع لها (فلتر، صفحة، تاب) مكانها الـ URL بـ [[useSearchParams]]، عشان تفضل بعد refresh وتتبعت كلينك.`,
          ],
          sol: R`جدول كويس بيطلع فيه غالبًا حاجة من دول: بيانات API محفوظة في useState أو store (لازم تروح React Query)، أو فلاتر في state بتضيع مع الـ refresh (لازم تروح الـ URL)، أو state في App محدش بيستخدمها غير component واحد تحت (لازم تنزل له)، أو context واحد كبير فيه حاجات بتتغير بسرعات مختلفة (يتقسم). لو ملقتش ولا حاجة، يا إما التطبيق صغير يا إما بص تاني.`
        },
        {
          cmd: "live updates",
          title: "hook بيسمع لتحديثات السيرفر (EventSource أو socket.io) ويحدّث كاش React Query",
          desc: R`لما السيرفر يبعت event (طلب جديد، أو حالة طلب اتغيرت)، مش محتاج state منفصلة للبيانات اللحظية: حدّث كاش React Query مباشرة. [[setQueryData]] للعنصر اللي جه كامل في الـ event، و [[invalidateQueries]] للـ lists عشان تتجاب من جديد. كده كل صفحة بتعرض الطلبات بتتحدث لوحدها، من غير ما تعرف إن فيه realtime أصلًا.

[[EventSource]] (SSE) بيعمل reconnect لوحده، ومناسب لما السيرفر بس هو اللي بيبعت. [[socket.io-client]] للاتجاهين (شات) وبيعمل reconnect كمان. وتفاصيل السيرفر في تاب «APIs متقدمة».`,
          example: R`import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

type Order = { id: string; status: string }
type OrderEvent = { type: 'order.updated'; order: Order } | { type: 'order.created'; order: Order }
export function useLiveOrders(url = '/api/orders/stream') {
  const queryClient = useQueryClient()
  const [status, setStatus] = useState<'connecting' | 'open' | 'reconnecting' | 'closed'>('connecting')
  useEffect(() => {
    const source = new EventSource(url, { withCredentials: true })
    source.onopen = () => {
      setStatus('open')
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    }
    source.onerror = () => setStatus(source.readyState === EventSource.CLOSED ? 'closed' : 'reconnecting')
    source.onmessage = e => {
      const event = JSON.parse(e.data) as OrderEvent
      if (event.type === 'order.updated') queryClient.setQueryData<Order>(['orders', 'detail', event.order.id], event.order)
      queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
    }
    return () => source.close()
  }, [url, queryClient])
  return status
}
// في الـ layout: const status = useLiveOrders(); {status === 'reconnecting' && <Banner>Reconnecting…</Banner>} {status === 'closed' && <Banner>Live updates stopped. Refresh the page.</Banner>}`,
          try: R`اعمل endpoint SSE بسيط (تاب «APIs متقدمة» أو Express: [[res.setHeader('Content-Type', 'text/event-stream')]] و [[res.write('data: ...\n\n')]] كل ٣ ثواني). نادي الـ hook في الـ layout، وافتح صفحة الطلبات وصفحة تفاصيل طلب في تابين. اقفل السيرفر وشغّله تاني وشوف الـ status. وبعدين اكتب اختبار بـ [[renderHook]] و [[vi.stubGlobal('EventSource', FakeEventSource)]].`,
          flag: "script",
          deep: {
            why: R`Dashboards الطلبات، وحالة الشحن، والإشعارات، ولوحة المطبخ في مطعم، كلها محتاجة تتحدث من غير refresh. الـ polling ([[refetchInterval]]) بيبعت طلبات كتير على الفاضي وبيتأخر. الـ push من السيرفر أسرع وأخف، والدمج مع الكاش بيخلي كل الشاشات متسقة من غير ما تكتب state للـ realtime لوحده.`,
            how: R`الـ effect بيفتح الاتصال مرة (أو لما الـ url يتغير) ويقفله في الـ cleanup، ومهم يتنادى في مكان واحد فوق (الـ layout) مش في كل component، وإلا هتفتح اتصال لكل واحد. و [[queryClient]] مرجعه ثابت فمبيعيدش الـ effect.

[[EventSource]] بيعمل reconnect لوحده بعد انقطاع (بعد ثواني، والسيرفر يقدر يحدد المدة بـ [[retry:]])، و [[onerror]] بيتنادى وهو بيحاول فتعرف تعرض banner. ولما يرجع، [[onopen]] بيتنادى تاني، وساعتها بنعمل invalidate لكل الطلبات: أي event حصل وانت مقطوع ضاع، فالأسلم تجيب الحقيقة من جديد. والسيرفر يقدر يبعت الأحداث اللي فاتت لو استخدم [[id:]] والمتصفح بيبعت [[Last-Event-ID]] وهو بيعمل reconnect.

[[setQueryData(['orders','detail', id], order)]] بيحدّث صفحة التفاصيل فورًا من غير طلب، لأن الـ event فيه الطلب كامل. أما الـ lists فمعقدة (ترتيب، وفلاتر، و pagination)، فالـ invalidate أأمن من إنك تعدّل كل list بإيدك: القوايم المعروضة بس هي اللي بتتجاب.

[[withCredentials: true]] بيبعت الـ cookies لو الـ stream على origin تاني. و EventSource مبيقبلش headers، فالـ auth بالـ cookie مش Bearer token.

و socket.io بنفس الشكل: [[const socket = io({ withCredentials: true })]]، و [[socket.on('order.updated', ...)]]، و [[socket.io.on('reconnect', ...)]] للـ invalidate، و [[socket.disconnect()]] في الـ cleanup.`,
            when: R`بيانات بتتغير من برا المستخدم الحالي والمستخدم محتاج يشوفها فورًا: طلبات، وإشعارات، وحالة مهام في الخلفية. ولو التحديث كل دقيقة كفاية، [[refetchInterval]] أبسط ومفيش سيرفر streaming.`,
            mistakes: R`اتصال لكل component بدل واحد في الـ layout. ومفيش cleanup فالاتصالات بتتراكم (وفي Strict Mode بتشوف اتنين). وتحط البيانات اللحظية في useState منفصلة عن الكاش فالصفحات بتختلف. ومفيش invalidate بعد الـ reconnect فالأحداث اللي ضاعت مبتظهرش. وتفتكر إن الـ reconnect بيحصل دايمًا: هو بيحصل لما الاتصال يقع بس، لكن لو السيرفر أو الـ proxy رد بـ status مش 200 (502 مثلًا)، EventSource بيقفل نهائي ([[readyState]] بـ 2) ومبيحاولش تاني، فالـ banner يفضل «Reconnecting» للأبد (متجرّب في Chrome). لو ده وارد، افتح اتصال جديد بإيدك بعد شوية لما [[source.readyState === EventSource.CLOSED]]. و Nginx بيعمل buffer للـ SSE فالأحداث بتوصل متأخرة مع بعض (تاب «APIs متقدمة»). و [[JSON.parse]] من غير ما تتأكد من شكل الـ event.`
          },
          teach: R`## الفكرة: الـ events بتكتب في الكاش، والصفحات بتقرا من الكاش

[[useLiveOrders]] hook بيفتح اتصال واحد بالسيرفر ويفضل سامع. كل ما يوصل event عن طلب، بيحدّث كاش React Query، فأي صفحة بتعرض الطلب ده (بـ [[useQuery]] عادي) بتتحدث لوحدها. والـ hook نفسه بيرجّع حالة الاتصال بس عشان تعرض banner.

اتشغّل في Vite 8.3 + React 19.3 + React Query 5.104 في Chrome headless، مع سيرفر SSE صغير بـ Node على port تاني بيبعت [[order.updated]] للطلب 7 كل 0.7 ثانية، والصفحة فيها [[useQuery]] لتفاصيل الطلب 7 و [[useQuery]] للـ list. والاختبار في الـ solCode اتشغّل بـ Vitest 5 + jsdom.

---

## ١. الأنواع

~~~text useLiveOrders.ts
import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

type Order = { id: string; status: string }
type OrderEvent = { type: 'order.updated'; order: Order } | { type: 'order.created'; order: Order }
~~~

- [[useQueryClient()]]: بيرجّع الـ [[QueryClient]] اللي في الـ Provider، يعني الكاش نفسه، عشان نكتب فيه.
- [[OrderEvent]]: الـ [[|]] معناها «يا ده يا ده» (union). وبما إن كل نوع ليه [[type]] مختلف، لما تكتب [[if (event.type === 'order.updated')]] TypeScript بيعرف انت في أنهي نوع (اسمها discriminated union).

---

## ٢. الـ hook والـ state

~~~text useLiveOrders.ts
export function useLiveOrders(url = '/api/orders/stream') {
  const queryClient = useQueryClient()
  const [status, setStatus] = useState<'connecting' | 'open' | 'reconnecting' | 'closed'>('connecting')
~~~

- [[url = '/api/orders/stream']]: قيمة افتراضية لو ناديته من غير argument.
- [[status]]: حالة الاتصال، أربع قيم بس، وبتبدأ [[connecting]]. و [[closed]] للحالة اللي EventSource بيقفل فيها نهائي (تحت في ٤ و ٥).

---

## ٣. فتح الاتصال

~~~text useLiveOrders.ts
  useEffect(() => {
    const source = new EventSource(url, { withCredentials: true })
~~~

- [[EventSource]]: حاجة جاهزة في المتصفح لـ SSE (Server-Sent Events). بتعمل GET واحد والسيرفر بيسيبه مفتوح ويكتب فيه events بالشكل ده:

~~~text اللي السيرفر بيكتبه
retry: 1000

id: 4
data: {"type":"order.updated","order":{"id":"7","status":"delivered"}}

~~~

كل event سطر [[data:]] وبعده سطر فاضي. و [[id:]] رقم الـ event، و [[retry:]] بيقول للمتصفح يستنى كام millisecond قبل ما يعيد الاتصال.

- [[withCredentials: true]]: ابعت الـ cookies حتى لو السيرفر على origin تاني. في التجربة الصفحة على port 5815 والسيرفر على 5816، والسيرفر سجّل [[cookie=session=abc]] في الطلب. والسيرفر لازم يرد بـ [[Access-Control-Allow-Credentials: true]] و origin محدد (مش [[*]]).

---

## ٤. الأحداث التلاتة

~~~text useLiveOrders.ts
    source.onopen = () => {
      setStatus('open')
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    }
~~~

[[onopen]] بيتنادى أول ما الاتصال يفتح، **وكمان** كل مرة يرجع بعد انقطاع. [[invalidateQueries({ queryKey: ['orders'] })]] بيعلّم كل query الـ key بتاعها بيبدأ بـ [[orders]] إنها قديمة، واللي معروض منها على الشاشة بيتجاب تاني. ليه؟ لو الاتصال كان مقطوع، أي event حصل في الوقت ده ضاع، فنجيب الحقيقة من الأول.

~~~text useLiveOrders.ts
    source.onerror = () => setStatus(source.readyState === EventSource.CLOSED ? 'closed' : 'reconnecting')
~~~

[[onerror]]: الاتصال وقع، بس فيه حالتين. لو [[readyState]] لسه [[CONNECTING]] (0)، EventSource هيحاول لوحده، فالحالة [[reconnecting]]. ولو بقى [[CLOSED]] (2)، يعني السيرفر رد بـ status مش 200 أو content type غلط، EventSource قفل نهائي ومش هيحاول تاني، فالحالة [[closed]] والـ layout يقول للمستخدم يعمل refresh بدل banner «Reconnecting» للأبد.

~~~text useLiveOrders.ts
    source.onmessage = e => {
      const event = JSON.parse(e.data) as OrderEvent
      if (event.type === 'order.updated') queryClient.setQueryData<Order>(['orders', 'detail', event.order.id], event.order)
      queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
    }
~~~

- [[e.data]]: النص اللي بعد [[data:]]. و [[JSON.parse]] بيحوله object. و [[as OrderEvent]] بتقول لـ TypeScript شكله (مش بتتحقق فعلًا، دي ثقة في السيرفر).
- [[setQueryData(key, value)]]: اكتب القيمة في الكاش مباشرة. الـ event فيه الطلب كامل، فصفحة التفاصيل اللي بتقرا [[['orders', 'detail', '7']]] بتتحدث من غير أي طلب للسيرفر.
- [[invalidateQueries({ queryKey: ['orders', 'list'] })]]: الـ lists نجيبها تاني بدل ما نعدّل كل واحدة بإيدنا (ممكن الطلب يتنقل لصفحة تانية أو يخرج من فلتر).

~~~text useLiveOrders.ts
    return () => source.close()
  }, [url, queryClient])
  return status
}
~~~

- الـ cleanup بيقفل الاتصال لما الـ component يتشال، أو قبل ما الـ effect يتعاد لو [[url]] اتغير.
- [[[url, queryClient]]]: [[queryClient]] مرجعه ثابت، فعمليًا الـ effect بيتعاد لو [[url]] بس اتغير.

---

## ٥. التشغيل: إيه اللي حصل ثانية بثانية

~~~text الناتج (Chrome + سيرفر Node)
1.2s  open | detail=pending   | GET /api/orders/7, /api/orders, /api/orders/7
1.9s  open | detail=shipped   | + GET /api/orders
2.6s  open | detail=delivered | + GET /api/orders
--- وقفنا السيرفر
4.3s  reconnecting | detail=delivered
5.2s  Failed to load resource: net::ERR_CONNECTION_REFUSED
6.2s  Failed to load resource: net::ERR_CONNECTION_REFUSED
--- شغّلنا السيرفر تاني
[server] GET /api/orders/stream  last-event-id=4
8.3s  open | detail=pending   | + GET /api/orders/7, /api/orders
9.0s  open | detail=shipped   | + GET /api/orders
~~~

نقرا ده:

| اللي ظهر | السبب |
|---|---|
| [[/api/orders/7]] اتطلب مرتين في الأول | مرة من [[useQuery]] نفسه، ومرة من الـ invalidate في [[onopen]] |
| [[detail]] بقت [[shipped]] ومفيش GET لـ [[/api/orders/7]] | [[setQueryData]] كتبها في الكاش مباشرة |
| GET لـ [[/api/orders]] مع كل event | الـ invalidate بتاع الـ list |
| [[reconnecting]] وبعدين محاولة كل ثانية | [[onerror]]، وEventSource بيعيد لوحده كل [[retry: 1000]] |
| [[last-event-id=4]] | المتصفح بعت آخر [[id:]] وصله في header اسمه [[Last-Event-ID]]، فالسيرفر يقدر يبعت اللي فات |
| بعد الرجوع [[detail=pending]] | [[onopen]] عمل invalidate، والسيرفر رجّع الحالة اللي عنده |

### حالة مش بيرجع فيها لوحده

جربنا endpoint بيرد بـ 502 (زي proxy السيرفر وراه واقع):

~~~text الناتج (Chrome)
onerror readyState=2
after 4s readyState=2
requests to /api/fail: 1
~~~

[[readyState]] بـ [[2]] يعني [[CLOSED]]: لو الرد مش 200 أو مش [[text/event-stream]]، EventSource بيقفل نهائي ومبيحاولش تاني. الـ reconnect التلقائي بيحصل بس لما الاتصال نفسه يقع. عشان كده [[onerror]] بيبص على [[readyState]]: هنا الـ hook بيرجّع [[closed]] مش [[reconnecting]].

---

## ٦. الـ solCode: اختبار من غير سيرفر

~~~text useLiveOrders.test.tsx
class FakeEventSource {
  static last: FakeEventSource
  onopen: (() => void) | null = null
  onerror: (() => void) | null = null
  onmessage: ((e: { data: string }) => void) | null = null
  close = vi.fn()
  readyState = 0
  url: string
  constructor(url: string) { this.url = url; FakeEventSource.last = this }
}
vi.stubGlobal('EventSource', FakeEventSource)
~~~

- class بنفس شكل EventSource اللي الـ hook بيستخدمه: تلات خانات للـ handlers، و [[close]]، و [[readyState]] (0 يعني بيحاول يتصل) عشان [[onerror]] يقراه لو اختبرته.
- [[static last]]: خانة على الـ class نفسها مش على كل نسخة. الـ constructor بيحط فيها آخر نسخة اتعملت، عشان الاختبار يوصل للنسخة اللي الـ hook عملها جواه.
- [[vi.fn()]]: دالة فاضية بتسجّل اتنادت كام مرة (spy).
- [[vi.stubGlobal('EventSource', ...)]]: بدّل [[EventSource]] الحقيقي بتاعنا في الاختبار ده.
- [[url: string]] و [[this.url = url]] بدل [[constructor(public url: string)]]: الاختصار ده (parameter property) ممنوع مع [[erasableSyntaxOnly]] اللي مشروع Vite الجديد بيشغّله، فـ [[npm run build]] كان هيفشل.

~~~text useLiveOrders.test.tsx
it('updates the cache from events', () => {
  const qc = new QueryClient()
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  const { result, unmount } = renderHook(() => useLiveOrders(), { wrapper })
~~~

[[renderHook]] بيشغّل الـ hook جوه component وهمي، و [[wrapper]] بيلفه بالـ Provider عشان [[useQueryClient]] يلاقي كاش (درس renderHook). و [[result.current]] هو آخر حاجة الـ hook رجّعها.

~~~text useLiveOrders.test.tsx
  act(() => FakeEventSource.last.onopen!())
  expect(result.current).toBe('open')
  act(() => FakeEventSource.last.onmessage!({ data: JSON.stringify({ type: 'order.updated', order: { id: '7', status: 'shipped' } }) }))
  expect(qc.getQueryData(['orders', 'detail', '7'])).toEqual({ id: '7', status: 'shipped' })
  unmount()
  expect(FakeEventSource.last.close).toHaveBeenCalled()
})
~~~

- بنادي الـ handlers بإيدينا كأن السيرفر بعت. [[!]] بعد [[onopen]] بتقول لـ TypeScript «مش null» (الـ hook حطها خلاص).
- [[act(...)]]: بيخلي React يخلص كل الـ updates قبل ما نكمّل، فـ [[result.current]] يبقى [[open]].
- [[getQueryData]] بيقرا من الكاش: لو الـ event اتكتب صح هيبقى [[shipped]].
- [[unmount()]] بيشيل الـ component، فالـ cleanup لازم ينادي [[close]].

~~~text الناتج (Vitest 5)
 Test Files  1 passed (1)
      Tests  1 passed (1)
~~~

---

## الخلاصة

| الحتة | ليه |
|---|---|
| اتصال واحد في الـ layout | مش اتصال لكل component |
| [[setQueryData]] للتفاصيل | الـ event فيه البيانات كاملة، فمفيش طلب |
| [[invalidateQueries]] للـ lists | أأمن من تعديلها بإيدك |
| invalidate في [[onopen]] | يغطي اللي ضاع وقت الانقطاع |
| [[return () => source.close()]] | من غيره الاتصالات بتتراكم |
| رد مش 200 | EventSource بيقفل نهائي، فالـ hook بيرجّع [[closed]] |`,
          lines: [
            R`[[useEffect]] عشان فتح الاتصال بالسيرفر حاجة برّه React (side effect) لازم تتفتح بعد الرسم وتتقفل لما الـ component يتشال، و [[useState]] لحالة الاتصال اللي هنعرضها للمستخدم.`,
            R`[[useQueryClient]] بيدّيك الـ [[QueryClient]] اللي فيه كاش React Query كله، فنقدر نعدّل الكاش أو نعلّمه قديم لما حدث يوصل، بدل ما نمسك نسخة تانية من البيانات في state.`,
            R`شكل الطلب اللي بيوصل في الأحداث: [[id]] عشان نعرف نحطه في الكاش الصح، و [[status]] حالته.`,
            R`الأحداث اللي السيرفر ممكن يبعتها، كـ union: كل حدث ليه [[type]] مختلف، فلما تكتب [[if (event.type === 'order.updated')]] TypeScript يعرف شكل الحدث جوه الـ if.`,
            R`custom hook بيتنادى مرة واحدة في الـ layout (مش في كل صفحة)، عشان يبقى فيه اتصال واحد مفتوح للتطبيق كله. والـ [[url]] ليه قيمة افتراضية، فتقدر تبعت غيره في الاختبارات.`,
            R`نفس الـ [[QueryClient]] اللي في الـ [[QueryClientProvider]]. مرجعه ثابت، فوجوده في الـ deps تحت مش هيفتح الاتصال تاني مع كل render.`,
            R`حالة الاتصال عشان نعرضها (زي نقطة خضرا أو «بيحاول يتصل...»)، وليها أربع قيم بس، و [[closed]] معناها إن الاتصال وقف نهائي. بتبدأ [[connecting]]، وكل [[setStatus]] بتعمل re-render للـ component اللي نادى الـ hook.`,
            R`effect بيفتح الاتصال بعد أول render. React بيشغّله تاني بس لو حاجة في الـ deps اتغيرت، فالاتصال مش بيتفتح مع كل render.`,
            R`[[EventSource]] بيفتح اتصال SSE: طلب HTTP واحد بيفضل مفتوح والسيرفر يبعت فيه أحداث كل ما يحب. و [[withCredentials: true]] بيبعت الـ cookies مع الطلب حتى لو الـ stream على domain تاني، عشان السيرفر يعرف المستخدم مين (على نفس الـ origin الـ cookies بتتبعت لوحدها).`,
            R`[[onopen]] بيتنادى كل ما الاتصال يتفتح، أول مرة وكمان بعد كل مرة يرجع فيها بعد انقطاع.`,
            R`بنعلّم الحالة إنها [[open]]، فالـ UI يعرض إن التحديثات اللحظية شغالة.`,
            R`بنعلّم كل الكاش اللي الـ key بتاعه بيبدأ بـ [[orders]] إنه قديم، فالـ queries الظاهرة دلوقتي بتتجاب تاني. ده مهم بعد الانقطاع: أي حدث اتبعت وانت مقطوع ضاع، فبنجيب الحقيقة من السيرفر بدل ما نعتمد على الأحداث.`,
            R`قفلة [[onopen]].`,
            R`لما الاتصال يقطع [[onerror]] بيتنادى، وبنبص على [[readyState]]. لو لسه بيحاول ([[CONNECTING]])، EventSource هيرجع لوحده بعد شوية فبنعرض «reconnecting». لو [[CLOSED]]، يعني السيرفر رد بـ status غلط (زي 401 أو 502) أو content type مش [[text/event-stream]]، والمتصفح قفل الاتصال نهائي ومش هيحاول تاني، فبنرجّع [[closed]] بدل ما نفضل نقول «reconnecting» للأبد.`,
            R`[[onmessage]] بيتنادى مع كل حدث من غير اسم يوصل (الأحداث اللي السيرفر بعتها بـ [[event:]] اسمها لازم تسمعلها بـ [[addEventListener]]). و [[e]] هو الـ MessageEvent.`,
            R`[[e.data]] دايمًا نص، فبنحوّله object بـ [[JSON.parse]]. و [[as OrderEvent]] بيقول لـ TypeScript الشكل بس ومبيتحققش منه وقت التشغيل؛ لو مش واثق في السيرفر اتحقق بـ zod.`,
            R`لو الحدث تحديث لطلب والطلب جه كامل، بنحطه مباشرة في كاش صفحة تفاصيله بـ [[setQueryData]]، فاللي فاتح الصفحة دي يشوف التغيير فورًا من غير طلب جديد. الـ key لازم يبقى هو نفسه اللي صفحة التفاصيل بتستخدمه بالظبط.`,
            R`وفي أي حدث، بنعلّم كل الـ lists قديمة فتتجاب تاني. القايمة ممكن تكون مترتبة أو متفلترة على السيرفر، فتعديلها بإيدنا صعب ومعرّض للغلط، والأسهل نسيب السيرفر يرجّعها صح.`,
            R`قفلة [[onmessage]].`,
            R`الـ cleanup: بيقفل الاتصال لما الـ component يتشال أو قبل ما الـ effect يشتغل تاني بـ [[url]] جديد. من غيره هتفضل اتصالات قديمة مفتوحة، وكل حدث يتعالج مرتين. (في Strict Mode وقت التطوير هتشوف اتصال يتفتح ويتقفل ويتفتح تاني، وده طبيعي.)`,
            R`الـ deps: الاتصال بيتقفل ويتفتح من جديد بس لو [[url]] اتغير. و [[queryClient]] موجود عشان الـ linter، بس مرجعه ثابت فمبيعملش إعادة اتصال.`,
            R`بيرجّع حالة الاتصال، فالـ layout يعرضها للمستخدم.`,
            R`قفلة [[useLiveOrders]].`,
          ],
          sol: R`مع السيرفر شغال: الـ status [[open]]، وأي event [[order.updated]] بيغيّر صفحة التفاصيل فورًا من غير طلب في Network، وصفحة الـ list بتعمل GET لوحدها. لما تقفل السيرفر: الـ status [[reconnecting]] والـ banner يظهر، ولما يرجع [[open]] وطلب جديد للطلبات. ولو الـ endpoint رد بـ 502: الـ status [[closed]] على طول، ومفيش محاولة تانية.

الاختبار (متجرّب): الـ FakeEventSource بيحفظ نفسه في متغير static، فالاختبار ينادي [[onopen]] و [[onmessage]] بإيده جوه [[act]]، ويتأكد إن [[getQueryData(['orders','detail','7'])]] اتحدثت، وإن [[close]] اتنادت بعد [[unmount]].`,
          solCode: R`class FakeEventSource {
  static last: FakeEventSource
  onopen: (() => void) | null = null
  onerror: (() => void) | null = null
  onmessage: ((e: { data: string }) => void) | null = null
  close = vi.fn()
  readyState = 0
  url: string
  constructor(url: string) { this.url = url; FakeEventSource.last = this }
}
vi.stubGlobal('EventSource', FakeEventSource)

it('updates the cache from events', () => {
  const qc = new QueryClient()
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  const { result, unmount } = renderHook(() => useLiveOrders(), { wrapper })
  act(() => FakeEventSource.last.onopen!())
  expect(result.current).toBe('open')
  act(() => FakeEventSource.last.onmessage!({ data: JSON.stringify({ type: 'order.updated', order: { id: '7', status: 'shipped' } }) }))
  expect(qc.getQueryData(['orders', 'detail', '7'])).toEqual({ id: '7', status: 'shipped' })
  unmount()
  expect(FakeEventSource.last.close).toHaveBeenCalled()
})`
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
        }
      ]
    }
]);
