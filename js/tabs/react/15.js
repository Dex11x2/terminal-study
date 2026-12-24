// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "صفحات كتير: React Router",
      l: 2,
      n: "القارئ يبني تطبيق بصفحات ولينكات محمية، وبيانات بتتحمّل مع الصفحة، وفورمات وأخطاء لكل route.",
      items: [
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
        }
      ]
    }
]);
