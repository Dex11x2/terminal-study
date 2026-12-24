// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Suspense: التحميل من غير if (loading) في كل حتة",
      l: 1,
      n: "القارئ يقسّم الكود، ويقرا promise في الـ render، ويقرر إيه يظهر الأول وإيه يستنى.",
      items: [
        {
          cmd: "lazy و Suspense",
          title: "قسّم الـ bundle وحمّل الصفحة وقت ما تتفتح",
          desc: R`[[lazy(() => import('./pages/Reports'))]] بيحط كود الصفحة في ملف JS لوحده مبيتحمّلش غير أول مرة الـ component يترسم. و [[<Suspense fallback={...}>]] بيعرض حاجة مكانه لحد ما الملف يوصل.

كده أول تحميل للموقع أصغر وأسرع. وأنسب مكان للتقسيم الـ routes، والحاجات التقيلة اللي مش ظاهرة على طول: محرر، أو charts، أو modal كبير.`,
          example: R`import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router'

const Reports = lazy(() => import('./pages/Reports'))
const routes = [{ path: 'reports', Component: Reports }]

function AppLayout() {
  return (
    <>
      <Header />
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </>
  )
}`,
          try: R`اعمل [[npm run build]] قبل وبعد ما تخلي صفحة تقيلة (فيها recharts مثلًا) lazy، وقارن أحجام الملفات في [[dist/assets]]. وافتح Network وروح للصفحة: هتشوف ملف JS جديد بيتطلب ساعتها.`,
          flag: "script",
          deep: {
            why: R`من غير تقسيم، المستخدم اللي فاتح صفحة الدخول بينزّل كود لوحة الأدمن والتقارير والمحرر، يعني ميجات JS لازم تتحمّل وتتقري قبل ما الصفحة تشتغل، وده بيبان على موبايل بشبكة ضعيفة.`,
            how: R`[[import()]] الـ dynamic بيقول للـ bundler (Vite) «اعمل الملف ده chunk لوحده». و [[lazy]] بيرجّع component أول ما يترسم بيطلب الـ chunk، وطول ما هو مش جاهز بيعمل «suspend»: React بتوقف رسم الجزء ده وتدوّر على أقرب [[<Suspense>]] فوقه وتعرض الـ fallback. لما الملف يوصل، React ترسم تاني. والمرة الجاية الملف متكاش، فمفيش انتظار.

مكان الـ Suspense بيفرق: جوه الـ layout حوالين الـ Outlet معناه الـ header والـ sidebar فاضلين والجزء اللي في النص بس اللي بيستنى. ولما التنقل بيحصل جوه transition (الـ router بيعمل كده)، React بتسيب الصفحة القديمة ظاهرة لحد ما الجديدة تجهز بدل ما تعرض الـ fallback.

[[lazy]] محتاج default export. لو الملف فيه named export: [[lazy(() => import('./X').then(m => ({ default: m.Reports })))]]. وفي data mode بتاع React Router فيه [[lazy]] على الـ route نفسه، بيحمّل الـ component والـ loader مع بعض.

Suspense مش للـ lazy بس: [[use(promise)]]، و [[useSuspenseQuery]] في TanStack Query، و i18next وهو بيحمّل الترجمات، كلهم بيعملوا suspend لأقرب boundary.

وبعد deploy جديد، الـ chunks القديمة ممكن تتمسح، والمستخدم اللي فاتح الموقع من ساعة يطلب ملف مش موجود. error boundary يعرض «فيه تحديث، اعمل reload»، أو سيب الملفات القديمة كام يوم على السيرفر.`,
            when: "كل route تقريبًا، ومكتبات تقيلة بتظهر في مكان واحد (محرر نصوص، وخرائط، و charts).",
            mistakes: R`[[lazy]] جوه جسم component: بيتعمل component جديد كل render فالـ state بتروح. و Suspense واحد فوق خالص، فأي تحميل بيخفي الصفحة كلها. وفي مشروع حقيقي كانت كل الصفحات lazy (كويس) بس الـ Suspense فوق الـ providers والـ router كلهم، وصفحات الدخول متحمّلة عادي «عشان hydration issues» في SPA مفيهاش hydration أصلًا. وتقسيم كل component صغير لوحده: طلبات كتير على الفاضي.`
          },
          teach: R`## الفكرة: الصفحة التقيلة في ملف لوحدها، والـ layout يعرض حاجة مكانها لحد ما توصل

المثال ٣ حاجات: [[lazy]] بيحوّل صفحة [[Reports]] لـ chunk لوحده، و [[routes]] بيحطها في الـ router زي أي component، و [[AppLayout]] فيه [[<Suspense>]] حوالين المكان اللي الصفحة بتترسم فيه. اتشغّل في Vite 8.3 + React 19.3 + React Router 8.4 (بـ [[createBrowserRouter]])، وصفحة Reports فيها chart من recharts 3.10 عشان تبقى تقيلة. [[Header]] و [[PageSkeleton]] عملناهم إحنا: header فيه لينك، و skeleton بيكتب «Loading page...».

---

## ١. الـ imports

~~~text App.tsx
import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router'
~~~

- [[lazy]]: دالة بتعمل component «كسلان»، كوده مش بيتحمّل غير أول مرة يترسم.
- [[Suspense]]: component بيحدد «لو حاجة تحتي لسه بتتحمّل، اعرض الـ fallback».
- [[Outlet]]: المكان اللي الـ router بيرسم فيه الصفحة الحالية جوه الـ layout.

## ٢. [[lazy(() => import('./pages/Reports'))]]

نفكّها من جوه لبرة:

### [[import('./pages/Reports')]]

[[import]] بأقواس، زي دالة، اسمه dynamic import. بيرجّع promise بتخلص لما الملف يتحمّل. والأهم: Vite لما يشوفه وقت الـ build بيفهم إن الملف ده ومكتباته يتحطوا في ملف JS منفصل (chunk). أما [[import Reports from ...]] العادي في أول الملف فبيحطه في الملف الأساسي.

### [[() => ...]]

دالة مش بتتنفذ دلوقتي. [[lazy]] بيحتفظ بيها، ومش بينادها غير أول مرة الـ component يترسم.

### [[const Reports = lazy(...)]]

[[Reports]] بقى component عادي تستخدمه في الـ JSX أو الـ routes. والملف [[pages/Reports]] لازم يعمل [[export default]]، لأن [[lazy]] بياخد الـ default.

## ٣. الـ route

~~~text App.tsx
const routes = [{ path: 'reports', Component: Reports }]
~~~

route عادي: المسار [[reports]] يرسم [[Reports]]. الـ router ميعرفش ولا يهمه إنه lazy. في التجربة حطيناه كـ child تحت route الـ layout:

~~~text App.tsx (من التجربة)
createBrowserRouter([{ path: '/', Component: AppLayout, children: [{ index: true, Component: Home }, ...routes] }])
~~~

[[...routes]] بيفرد عناصر الـ array جوه array الـ children.

---

## ٤. [[AppLayout]]

~~~text App.tsx
<>
  <Header />
  <Suspense fallback={<PageSkeleton />}>
    <Outlet />
  </Suspense>
</>
~~~

- [[<>...</>]]: Fragment، بيجمع عنصرين من غير ما يضيف div في الـ DOM.
- [[<Header />]] **برا** الـ Suspense، فبيفضل ظاهر وقت التحميل.
- [[fallback={<PageSkeleton />}]]: اللي يتعرض مكان [[<Outlet />]] طول ما الصفحة اللي جواه بتتحمّل.

لما [[Reports]] يترسم أول مرة وكوده لسه موصلش، بيعمل «suspend»: React بتوقف رسمه، وتطلع لفوق لحد أقرب [[<Suspense>]]، وتعرض الـ fallback بتاعه. ولما الملف يوصل، ترسم تاني.

---

## ٥. الـ build: قبل وبعد

### بـ [[import]] عادي

~~~text npm run build (Reports بـ import static)
dist/assets/index-Cw86rgYn.js  612.92 kB │ gzip: 187.65 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
~~~

### بـ [[lazy]]

~~~text npm run build (Reports بـ lazy)
dist/assets/Reports-DWAkx-KX.js  299.83 kB │ gzip: 89.24 kB
dist/assets/index-ILT2UrLR.js    312.82 kB │ gzip: 98.71 kB
~~~

قراية الأرقام:

- [[kB]] الحجم بعد الـ minify، و [[gzip]] الحجم اللي بيتنقل فعلًا على الشبكة لو السيرفر بيضغط.
- [[index-*.js]] نزل من حوالي 613kB لـ 313kB: ده كود React و React Router والتطبيق. الـ 300kB التانيين (recharts أساسًا) راحوا لـ [[Reports-*.js]].
- الحروف العشوائية بعد الاسم ([[DWAkx-KX]]) hash من محتوى الملف: لو الكود اتغير الاسم يتغير، فالمتصفح ميستخدمش نسخة قديمة من الكاش.
- الـ warning اختفى، لأن مفيش chunk بقى أكبر من 500kB.

---

## ٦. في المتصفح

شغّلنا [[vite preview]] على الـ build، وأخّرنا ملف Reports عمدًا عشان نشوف اللي بيحصل.

### فتح [[/reports]] على طول

~~~text الطلبات والشاشة
   50ms GET /assets/index-ILT2UrLR.js
  117ms GET /assets/Reports-DWAkx-KX.js
  413ms Shop Reports | Loading page...
 1295ms Shop Reports | Reports  Jan  Feb  Mar ...
~~~

الـ header ظهر، ومكان الصفحة «Loading page...» لحد ما الـ chunk وصل.

### من الصفحة الرئيسية ودوسة على اللينك

~~~text الطلبات والشاشة
   93ms GET /assets/index-ILT2UrLR.js
  668ms Shop Reports | Home
  943ms GET /assets/Reports-DWAkx-KX.js      (بعد الضغط على Reports)
  998ms Shop Reports | Home
 1852ms Shop Reports | Reports  Jan  Feb  Mar ...
~~~

حاجتين مهمين:

1. ملف [[Reports-*.js]] مطلبش خالص وانت في Home. اتطلب لحظة الضغط بس.
2. وقت التحميل الشاشة فضلت على «Home»، مش «Loading page...». ده لأن الـ router بيعمل التنقل جوه transition ([[startTransition]])، و React في الحالة دي بتسيب الصفحة القديمة ظاهرة لحد ما الجديدة تجهز بدل ما تخفيها بـ skeleton. الـ fallback بيظهر لما مفيش صفحة قديمة تتساب (أول تحميل).

ولما رجعنا Home ورجعنا Reports تاني بـ back و forward: مفيش طلب جديد، الملف اتحمّل مرة واحدة.

---

## الخلاصة

| الخطوة | الكود | النتيجة |
|---|---|---|
| افصل الصفحة | [[lazy(() => import('./pages/X'))]] | chunk لوحده في [[dist/assets]] |
| استخدمها | [[{ path: 'x', Component: X }]] | زي أي component |
| حدد الانتظار فين | [[<Suspense fallback={...}>]] حوالين [[<Outlet />]] | الـ header يفضل، والنص بس يستنى |

> import واحد عادي ([[import X from]]) لنفس الملف في أي مكان تاني في التطبيق بيرجّعه للـ bundle الأساسي، والتقسيم بيضيع.`,
          lines: [
            R`[[lazy]] بتحوّل import ديناميكي لـ component تقدر ترسمه عادي، و [[Suspense]] هو اللي بيعرض حاجة مؤقتة ([[fallback]]) لحد ما الـ component ده يجهز.`,
            R`[[Outlet]] من react-router هو المكان اللي الـ route الحالي بيترسم فيه جوه الـ layout. لو المستخدم على [[/reports]]، صفحة [[Reports]] بتترسم مكان [[Outlet]].`,
            R`[[import()]] اللي شكله دالة بيخلي Vite يحط الصفحة دي وكل اللي بتستخدمه في chunk (ملف JS منفصل) مش بيتحمّل مع أول فتح للموقع. و [[lazy]] بتنادي الدالة دي أول مرة [[Reports]] يترسم بس. الملف لازم يعمل [[export default]] للـ component، والسطر لازم يبقى برا أي component؛ لو جوه component هيتعمل [[lazy]] جديد مع كل render والـ state بتاعة الصفحة هتتمسح.`,
            R`الـ component الـ lazy بيتحط في الـ routes زي أي component عادي، والـ router مش محتاج يعرف إنه lazy: أول ما المستخدم يروح [[/reports]] الـ chunk بيتطلب.`,
            R`الـ layout المشترك بين الصفحات: الـ header ثابت، والصفحة اللي بتتغير بتترسم مكان [[Outlet]].`,
            R`بداية الـ JSX، والقوس عشان الـ JSX اللي على كذا سطر يتقري كله كقيمة [[return]].`,
            R`Fragment: بيلم [[Header]] و [[Suspense]] تحت أب واحد (الـ component لازم يرجّع عنصر واحد) من غير ما يضيف [[div]] زيادة في الـ DOM ممكن يبوّظ الـ CSS.`,
            R`الـ header **برا** الـ Suspense، فلما صفحة بتتحمّل الـ fallback بيظهر مكان الصفحة بس والـ header يفضل ظاهر وشغال. لو كان جوه، كان هيختفي مع كل تنقل لصفحة لسه متحمّلتش.`,
            R`حدود الانتظار: لما أي حاجة جوه الـ Suspense بتستنى (هنا الـ chunk بتاع [[Reports]])، React بتعرض [[<PageSkeleton />]] مكان كل اللي جواه لحد ما يجهز. بعد ما الـ chunk يتحمّل مرة، المتصفح والـ [[lazy]] بيحفظوه، فالرجوع لنفس الصفحة بعد كده فوري من غير skeleton.`,
            R`الصفحة الحالية بتترسم هنا، ولأنها جوه الـ Suspense، أي صفحة lazy لسه بتتحمّل بتعرض الـ skeleton بدل ما الشاشة تفضى أو التطبيق يقع.`,
            R`قفلة الـ Suspense: اللي بعدها مش متغطي بالـ fallback ده.`,
            R`قفلة الـ Fragment اللي لامم الـ header والـ Suspense.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[AppLayout]].`,
          ],
          sol: R`قبل: ملف JS واحد كبير. لما جربنا صفحة فيها recharts بـ import عادي طلع [[index-*.js]] حوالي 520kB (158kB gzip) و Vite طلّع warning إن الـ chunk أكبر من 500kB. بعد [[lazy]]: [[index-*.js]] حوالي 222kB و [[Reports-*.js]] لوحده حوالي 300kB. الأرقام عندك هتختلف، بس الفكرة إن تحميل أول صفحة بقى أخف بحجم الصفحة التقيلة.

في Network لما تروح للصفحة هتلاقي [[Reports-*.js]] بيتطلب ساعتها بس، والـ skeleton بيظهر لحظة. لو ملقيتش ملف منفصل، غالبًا الصفحة لسه معمولها import عادي في ملف تاني (import واحد static كفاية يرجّعها للـ bundle الأساسي)، أو الملف مفيهوش [[export default]].`
        }
      ]
    }
]);
