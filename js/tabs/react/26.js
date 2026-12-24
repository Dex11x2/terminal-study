// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الكود القديم والترقية",
      l: 2,
      n: "القارئ يفتح مشروع React عمره ٦ سنين: يقراه، ويصلّح فيه من غير ما يكسره، وينقله لـ React 19 خطوة خطوة.",
      items: [
        {
          cmd: "render props و HOCs",
          title: "اقرا الـ patterns القديمة: render props و Higher-Order Components",
          desc: R`قبل الـ hooks (٢٠١٩)، كان فيه طريقتين لمشاركة منطق بين components: الـ render prop، component بياخد دالة وينادها بالبيانات ([[<MouseTracker render={pos => <Cursor {...pos} />} />]])، والـ HOC، دالة بتاخد component وترجّع component جديد ملفوف ([[export default withAuth(Dashboard)]]).

النهارده الاتنين بيتكتبوا custom hook: [[const pos = useMousePosition()]] و [[const { user } = useAuth()]]. بس هتلاقيهم كتير في الكود القديم وفي مكتبات لسه شغالة ([[connect()]] بتاع Redux القديم، و [[withRouter]] بتاع React Router 5، و [[<Formik>{({ values }) => ...}</Formik>]])، فلازم تعرف تقراهم وتحوّلهم.`,
          example: R`// render prop
function MouseTracker({ render }: { render: (pos: { x: number; y: number }) => ReactNode }) {
  const pos = useMousePosition()
  return <>{render(pos)}</>
}
// <MouseTracker render={({ x, y }) => <p>{x}, {y}</p>} />

// HOC
function withAuth<P extends object>(Component: ComponentType<P>) {
  return function WithAuth(props: P) {
    const { user, isLoading } = useAuth()
    if (isLoading) return <Spinner />
    if (!user) return <Navigate to="/login" replace />
    return <Component {...props} />
  }
}
// export default withAuth(Dashboard)

// النهارده: hook
function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return pos
}`,
          try: R`خد الـ HOC ده وحوّله: بدل [[withAuth(Dashboard)]] استخدم [[RequireAuth]] (layout route من درس protected route) أو hook جوه Dashboard. وافتح React DevTools على component ملفوف في ٣ HOCs ([[withAuth(withTheme(withI18n(Page)))]]) وشوف شكل الشجرة.`,
          flag: "script",
          deep: {
            why: R`كود React عمره ٥ سنين أو أكتر مليان HOCs و render props، ولما تشتغل في شركة هتصلّح فيه أو تنقله. ولو مش فاهم إن [[withRouter(connect(mapState)(Component))]] ده component ملفوف مرتين، مش هتعرف منين الـ props جاية. وكمان الـ render prop لسه مستخدم في مكتبات حديثة لما الأب محتاج يرسم حاجة بالبيانات بتاعة الابن ([[<Controller render={({ field }) => ...}>]] في react-hook-form و [[table.Subscribe]] في TanStack).`,
            how: R`الـ render prop: الـ component صاحب المنطق مبيعرفش هيرسم إيه، فبينادي الدالة اللي جاتله بالبيانات ويرسم اللي رجع. نفس الفكرة لو الدالة جت كـ children: [[<Mouse>{pos => ...}</Mouse>]] (function as children). ومشكلتها التداخل: ٣ render props جوه بعض بيعملوا «pyramid» صعب يتقري.

الـ HOC: [[withAuth(Dashboard)]] بيرجّع component جديد بيعمل حاجة (auth check، أو بيحقن props زي [[user]]) وبعدين يرسم الأصلي. المشاكل: الـ props بتتحقن من غير ما تشوفها في الـ JSX (منين [[user]] جت؟)، وتعارض الأسماء لو اتنين HOCs حقنوا نفس الـ prop، والـ DevTools مليانة طبقات ([[WithAuth > WithTheme > Page]])، والـ types في TypeScript صعبة. والـ HOC لازم يتعمل مرة واحدة برا الـ render: [[withAuth(Page)]] جوه component بيعمل component جديد كل render فالـ state بتروح.

الـ hooks حلّت ده: المنطق في دالة، والقيم بتظهر صريحة في الـ component ([[const { user } = useAuth()]])، ومفيش طبقات. لكن الـ render prop لسه أنسب لما الـ component الأب محتاج يتحكم في «الرسم» في نقطة معينة (Controller في RHF، أو Virtualizer في بعض المكتبات)، و HOCs لسه بتتشاف في حاجات زي [[memo()]] نفسه (هو HOC) و [[observer()]] في MobX.`,
            when: R`تقرا وتعدّل كود قديم. ولما تكتب جديد: hooks دايمًا، و render prop بس لو الأب محتاج يدّي «فتحة رسم» بالبيانات بتاعته.`,
            mistakes: R`تعمل HOC جوه render. و HOC بينسى يمرر [[{...props}]] فالـ props بتضيع. وتكتب HOC جديد في ٢٠٢٦ لحاجة hook بيعملها. وتحوّل كود قديم كله مرة واحدة من غير اختبارات. وسؤال انترفيو: «HOC ولا hook؟» الـ hooks بتشارك منطق من غير ما تغيّر الشجرة ومن غير props مخفية، والـ HOC لسه مفيد لما عايز «تلف» component كامل من برا (memo مثلًا).`
          },
          teach: R`## الفكرة: ٣ طرق لمشاركة نفس المنطق

المثال فيه نفس المنطق مكتوب بالـ patterns التلاتة اللي هتقابلها: [[MouseTracker]] (render prop: بيدّي البيانات لدالة إنت بتبعتها)، و [[withAuth]] (HOC: دالة بتلف component)، و [[useMousePosition]] (custom hook: الطريقة النهارده، واللي MouseTracker نفسه بيستخدمها جواه).

اتشغّل في Vite 8.3 + React 19.3 + React Router 8.4 في Chrome headless. [[useAuth]] و [[Spinner]] مش في المثال، فعملنا [[useAuth]] وهمي: بيقول [[isLoading]] لمدة 300ms، وبعدين فيه user ([[Sara]]) لو الـ URL فيه [[user=1]].

---

## ١. render prop

~~~text المثال
function MouseTracker({ render }: { render: (pos: { x: number; y: number }) => ReactNode }) {
  const pos = useMousePosition()
  return <>{render(pos)}</>
}
// <MouseTracker render={({ x, y }) => <p>{x}, {y}</p>} />
~~~

- [[render]]: prop نوعها دالة: بتاخد [[{ x, y }]] وترجّع حاجة تترسم ([[ReactNode]]).
- MouseTracker صاحب المنطق (موقع الماوس)، بس مبيعرفش يرسم إيه. [[render(pos)]] بينادي الدالة اللي جاتله بالبيانات، ويرسم اللي رجّعته.
- [[<>...</>]]: Fragment حوالين الناتج.
- في الاستخدام: [[({ x, y }) => <p>{x}, {y}</p>]]: دالة بتفك الـ object وترجّع [[<p>]]. اللي بيستخدم MouseTracker هو اللي بيقرر الشكل.

~~~text الناتج (Chrome)
at load:                      "0, 0"
after mouse move to (120,45): "120, 45"
~~~

## ٢. HOC (Higher-Order Component)

~~~text المثال
function withAuth<P extends object>(Component: ComponentType<P>) {
  return function WithAuth(props: P) {
    const { user, isLoading } = useAuth()
    if (isLoading) return <Spinner />
    if (!user) return <Navigate to="/login" replace />
    return <Component {...props} />
  }
}
// export default withAuth(Dashboard)
~~~

- [[withAuth]] دالة عادية (مش component): بتاخد component وترجّع component جديد. «Higher-order» يعني دالة بتاخد أو ترجّع دوال.
- [[<P extends object>]]: generic. [[P]] هو نوع الـ props بتاع الـ component الأصلي، و [[extends object]] يعني لازم يبقى object. كده الـ component الجديد بياخد نفس الـ props بالظبط.
- [[ComponentType<P>]]: نوع «أي component بياخد P».
- [[function WithAuth]]: الـ component الجديد، باسم (مش arrow مجهولة) عشان يظهر في React DevTools باسمه.
- جواه: لو بيحمّل اعرض Spinner. لو مفيش user، [[<Navigate to="/login" replace />]] (component من React Router بيعمل redirect أول ما يترسم، و [[replace]] عشان الـ Back ميرجعش للصفحة المحمية). غير كده ارسم الأصلي.
- [[{...props}]]: مرّر كل الـ props للأصلي. لو نسيتها، الـ props بتضيع.

لفّينا [[DashboardOld]] (بياخد [[title]]) بـ [[withAuth]] مرة واحدة برا أي component:

~~~text الناتج (Chrome)
logged in:   at load "loading..."  →  بعد 300ms "Dashboard (HOC)"   url /?l=l13&user=1
logged out:  at load "loading..."  →  بعد 300ms "login page"         url /login
~~~

- [[title]] وصل للأصلي عن طريق [[{...props}]].
- من غير user، الـ HOC ودّانا [[/login]].

## ٣. نفس المنطق كـ hook

~~~text المثال
function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return pos
}
~~~

- [[use]] في أول الاسم: ده custom hook، فينفع تنادي جواه hooks تانية.
- [[useState({ x: 0, y: 0 })]]: الموقع، بيبدأ من الصفر (ده اللي ظهر [["0, 0"]] قبل ما الماوس يتحرك).
- [[useEffect(..., [])]]: مرة واحدة بعد أول رسم: سجّل listener على [[window]] لحدث [[mousemove]].
- [[e.clientX]] و [[e.clientY]]: مكان الماوس بالبكسل من فوق شمال الجزء الظاهر من الصفحة.
- [[return () => window.removeEventListener(...)]]: الـ cleanup: لما الـ component يتشال، شيل الـ listener (لازم نفس الدالة [[onMove]] بالظبط).
- [[return pos]]: الـ hook بيرجّع قيمة بس، مبيرسمش حاجة.

أي component يكتب [[const pos = useMousePosition()]] وياخد الموقع، من غير ما يتلف في حاجة ومن غير ما الشجرة تتغير.

---

## ٤. الـ solCode: من HOC لـ routes

~~~text solCode
// قبل
export default withAuth(Dashboard)

// بعد: الحماية في الـ routes
const router = createBrowserRouter([
  { Component: RequireAuth, children: [{ path: 'dashboard', Component: Dashboard }] },
])
~~~

- [[{ Component: RequireAuth, children: [...] }]]: layout route من غير [[path]]: بيلف كل الـ children. [[RequireAuth]] (درس protected route) فيه نفس الـ if بتاعة الـ HOC، بس بدل [[<Component {...props} />]] بيرسم [[<Outlet />]] (مكان الـ route الابن).
- كل صفحة محتاجة حماية تتحط في [[children]]، من غير ما تلف ولا component بإيدك.

~~~text solCode
function Dashboard() {
  const { user } = useAuth()
  return <h1>Hi {user?.name}</h1>
}
~~~

- لو الصفحة محتاجة المستخدم نفسه: hook صريح. واضح [[user]] جاي منين، بدل prop بيحقنها HOC من غير ما تشوفها.
- [[user?.name]]: [[?.]] لو [[user]] بـ [[null]] متقعش.

~~~text الناتج (Chrome، فتح /dashboard)
logged in:   "Hi Sara"      url /dashboard?l=l13&user=1
logged out:  "login page"   url /login
~~~

---

## الخلاصة

| | render prop | HOC | hook |
|---|---|---|---|
| الشكل | [[<X render={data => ...} />]] | [[withX(Component)]] | [[const data = useX()]] |
| البيانات بتيجي منين | باراميتر الدالة | props مخفية | قيمة صريحة |
| بيغيّر الشجرة | طبقة | طبقة لكل HOC | لأ |
| النهارده | لما الأب يحتاج «فتحة رسم» (Controller في RHF) | تقراه في كود قديم، و [[memo()]] نفسه HOC | الافتراضي لأي منطق مشترك |

- الـ HOC يتعمل مرة واحدة برا الـ render، ويمرر [[{...props}]]، ودالته الداخلية ليها اسم.
- الحماية في React Router: layout route، مش HOC على كل صفحة.`,
          lines: [
            R`render prop: الـ component بياخد prop اسمها [[render]] وهي دالة بتاخد مكان الماوس وترجّع JSX. هو بيوفّر البيانات، واللي بيستخدمه بيقرر يرسم إيه. ده كان الأسلوب المعتاد لمشاركة منطق بين components قبل الـ hooks.`,
            R`المنطق الحقيقي (السماع للماوس) موجود في الـ hook اللي تحت، و [[MouseTracker]] بقى مجرد غلاف حواليه. وده بيوضّح ليه الـ hooks خلّت الـ pattern ده مش محتاجينه كتير.`,
            R`بينادي الدالة اللي جت في الـ prop بمكان الماوس ويرسم الـ JSX اللي رجعت. مع كل حركة [[pos]] بيتغير، فـ MouseTracker يترسم تاني والدالة تتنادى من جديد. والـ Fragment [[<>]] بيلف النتيجة من غير ما يزوّد عنصر في الـ DOM.`,
            R`قفلة [[MouseTracker]].`,
            R`HOC (Higher-Order Component): دالة عادية (مش component) بتاخد component وترجّع component جديد ملفوف بمنطق زيادة، وهنا المنطق «لازم تكون عامل login». [[<P>]] نوع الـ props بتاعة الأصلي، فالجديد بياخد نفس الـ props بالظبط. والاستخدام: [[const SafeDashboard = withAuth(Dashboard)]].`,
            R`الـ component الجديد اللي هيترسم مكان الأصلي، وليه اسم ([[WithAuth]]) عشان يظهر في React DevTools. ونادي [[withAuth]] مرة واحدة برّه أي component؛ لو ناديتها جوه render هيطلع component جديد كل مرة، و React يعمل unmount للقديم ويمسح الـ state بتاعته.`,
            R`المنطق المشترك اللي كل صفحة محمية محتاجاه: مين المستخدم، وهل لسه بنتأكد. بيتكتب مرة هنا بدل ما يتكرر في كل صفحة.`,
            R`لسه بنسأل السيرفر المستخدم عامل login ولا لأ، فبنعرض spinner. من غير السطر ده، أول render [[user]] هيبقى فاضي فالمستخدم يتحوّل لصفحة الدخول حتى لو هو داخل فعلًا.`,
            R`التأكد خلص ومفيش مستخدم: [[Navigate]] بيحوّل لصفحة الدخول. و [[replace]] بيبدّل الصفحة المحمية في الـ history بدل ما يضيف عليها، فزرار back ميرجعش عليها ويتحوّل تاني في loop.`,
            R`المستخدم داخل: بيرسم الـ component الأصلي ويوزّع عليه كل الـ props اللي وصلت بـ [[{...props}]]، فالـ HOC مش بيبان للي بيستخدمه.`,
            R`قفلة [[WithAuth]].`,
            R`قفلة [[withAuth]].`,
            R`نفس منطق الماوس كـ custom hook: أي component يناديه ياخد [[pos]] على طول من غير غلاف ولا دالة render. ده البديل الحديث للـ render props والـ HOCs.`,
            R`مكان الماوس، بيبدأ من 0,0 لحد أول حركة. وكل [[setPos]] بتعمل re-render للـ component اللي بينادي الـ hook.`,
            R`effect لأن السماع لحدث على [[window]] حاجة برّه React (side effect)، فمكانها بعد الرسم مش جوه الـ render نفسه.`,
            R`الدالة اللي هتتنادى مع كل حركة: بتاخد الإحداثيات بالنسبة للجزء الظاهر من الصفحة ([[clientX]] و [[clientY]]) وتحطها في الـ state. بنحطها في متغير عشان نشيلها بنفس المرجع في الـ cleanup.`,
            R`بيسجّل الدالة على الـ [[window]] كله، فأي حركة في أي حتة في الصفحة بتوصل.`,
            R`الـ cleanup: React بينادي الدالة دي لما الـ component يتشال، فالـ listener يتشال معاه. من غيرها الـ listener يفضل شغال وماسك الـ component في الذاكرة (memory leak). ولازم تبعت نفس [[onMove]]؛ دالة جديدة بنفس الكود مش هتشيل حاجة.`,
            R`الـ deps فاضية لأن مفيش قيمة من الـ render جوه الـ effect: يشتغل مرة بعد أول render، والـ cleanup مرة لما الـ component يتشال. (في Strict Mode وقت التطوير React بيشغّله ويعمل cleanup ويشغّله تاني، عشان يكشف لو الـ cleanup ناقص.)`,
            R`بيرجّع مكان الماوس للـ component اللي نادى الـ hook.`,
            R`قفلة [[useMousePosition]].`,
          ],
          sol: R`بعد التحويل: [[Dashboard]] بقى component عادي، والحماية في layout route ([[{ Component: RequireAuth, children: [{ path: 'dashboard', Component: Dashboard }] }]]) أو [[const { user } = useAuth()]] جواه لو محتاج الـ user نفسه. [[export default withAuth(Dashboard)]] اتشالت.

في DevTools مع ٣ HOCs هتشوف ٣ طبقات فوق Page، كل واحدة بالاسم اللي انت ادّيته للدالة الداخلية (عشان كده [[function WithAuth]] بالاسم أحسن من arrow مجهولة، اللي بتظهر «Anonymous»).`,
          solCode: R`// قبل
export default withAuth(Dashboard)

// بعد: الحماية في الـ routes
const router = createBrowserRouter([
  { Component: RequireAuth, children: [{ path: 'dashboard', Component: Dashboard }] },
])
// ولو Dashboard محتاج المستخدم:
function Dashboard() {
  const { user } = useAuth()
  return <h1>Hi {user?.name}</h1>
}`
        },
        {
          cmd: "Redux Toolkit",
          title: "اقرا كود Redux الموجود: createSlice و useSelector و dispatch",
          desc: R`كتير من الشركات عندها تطبيقات React كبيرة مكتوبة بـ Redux، ولازم تعرف تقراها وتعدّل فيها. الشكل الحديث هو Redux Toolkit (RTK): [[createSlice]] بيعمل الـ reducer والـ actions مع بعض، و [[configureStore]] بيعمل الـ store، و [[useSelector]] يقرا جزء، و [[useDispatch]] يبعت action.

الفكرة نفسها بتاعة [[useReducer]] (درس المستوى ده): store واحد للتطبيق كله، والتغيير بيحصل بـ action بيعدّي على reducer. ولو لقيت ملفات فيها [[switch (action.type)]] و [[ADD_TODO = 'ADD_TODO']] و [[connect(mapStateToProps)]]، ده Redux القديم، ونفس الفكرة بكلام أكتر.`,
          example: R`import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'

type CartItem = { id: string; qty: number }
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] as CartItem[] },
  reducers: {
    added(state, action: PayloadAction<string>) {
      const found = state.items.find(i => i.id === action.payload)
      if (found) found.qty++
      else state.items.push({ id: action.payload, qty: 1 })
    },
    cleared(state) { state.items = [] },
  },
})
export const { added, cleared } = cartSlice.actions
export const store = configureStore({ reducer: { cart: cartSlice.reducer } })
type RootState = ReturnType<typeof store.getState>
const useAppSelector = useSelector.withTypes<RootState>()
const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>()
function CartBadge() {
  const count = useAppSelector(s => s.cart.items.reduce((n, i) => n + i.qty, 0))
  const dispatch = useAppDispatch()
  return <button onClick={() => dispatch(cleared())}>Cart ({count})</button>
}
// main.tsx: <Provider store={store}><App /></Provider>  (Provider من react-redux)`,
          try: R`[[npm i @reduxjs/toolkit react-redux]]، ولف App بـ [[<Provider store={store}>]]، واعمل زرار «أضف» بيعمل [[dispatch(added('mug'))]] جنب الـ CartBadge. ركّب إضافة Redux DevTools في المتصفح وشوف كل action بالاسم والـ state قبل وبعد. واكتب [[console.log(added('x'))]] وشوف شكل الـ action.`,
          flag: "script",
          deep: {
            why: R`Redux كان الحل الأشهر للـ state العام من ٢٠١٥ لحد ما hooks و React Query و Zustand انتشروا، فتطبيقات كتير شغالة بيه لحد النهارده، وإعلانات شغل كتير لسه بتطلبه. مش لازم تبدأ بيه مشروع جديد، بس لازم تعرف تقرا slice وتضيف action من غير ما تبوّظ حاجة، وتفهم ليه الكود مكتوب كده.`,
            how: R`الدورة: component بينادي [[dispatch(added('mug'))]]، و [[added('mug')]] بترجّع object [[{ type: 'cart/added', payload: 'mug' }]]. الـ store بيعدّيه على الـ root reducer، اللي بيوديه لـ reducer الـ slice اللي اسمه cart، فيطلّع state جديدة. وكل [[useSelector]] بيتنادى تاني ويقارن نتيجته بالقديمة بـ [[===]]: لو اتغيرت الـ component يعيد الرسم.

جوه [[createSlice]] بتكتب [[found.qty++]] و [[state.items.push]] كأنك بتعدّل في المكان، وده صح هنا بس، لأن RTK بيستخدم Immer: انت بتعدّل «مسودة»، و Immer بيطلّع نسخة جديدة immutable. برا الـ slice (في component أو selector) التعديل ده ممنوع. وممكن ترجّع قيمة جديدة بدل التعديل، بس متعملش الاتنين في نفس الـ reducer.

[[configureStore]] بيضيف لوحده middleware بيكشف لو عدّلت الـ state برا الـ reducer أو حطيت حاجة مش serializable (زي Date أو Promise)، ويوصّل Redux DevTools. و [[useSelector.withTypes<RootState>()]] (react-redux 9) بيعمل hook متعرّف نوعه مرة واحدة بدل ما تكتب النوع في كل component.

الـ selector زي Zustand: [[useSelector(s => s.cart)]] بيعيد الرسم مع أي تغيير في cart، و selector بيرجّع object أو array جديدة كل مرة ([[s => s.items.filter(...)]]) بيعيد الرسم مع كل action في التطبيق كله، وفي التطوير react-redux بيطبع warning لما ده يحصل. الحل [[createSelector]] (memoized) أو ترجّع قيمة بسيطة زي الرقم في المثال.

والشغل الـ async في Redux القديم كان [[createAsyncThunk]] أو redux-saga، وفي RTK الحديث RTK Query (الدرس الجاي).`,
            when: R`مشروع موجود بـ Redux: تعدّل فيه بنفس أسلوبه. في مشروع جديد: بيانات السيرفر بـ React Query أو RTK Query، والـ client state الصغيرة بـ Zustand أو context، و Redux لو الفريق عارفه أو الـ state معقدة جدًا ومحتاج DevTools بـ time travel.`,
            mistakes: R`تعدّل الـ state برا الـ slice ([[const items = useSelector(...); items.push(x)]]). وترجّع قيمة جديدة وتعدّل الـ draft في نفس الـ reducer. و selector بيرجّع array جديدة كل مرة. وتحط بيانات السيرفر (loading و error و data) في slice بإيدك لكل endpoint. و [[useDispatch]] من غير type فالـ thunks تطلع errors في TypeScript. وسؤال انترفيو: «Redux ولا Context؟» context وسيلة توصيل مش state manager، و Redux store خارجي بـ selectors ومش كل consumer بيعيد الرسم مع كل تغيير.`
          },
          teach: R`## الفكرة: store واحد، والتغيير بيحصل بـ action

[[cartSlice]] جزء من الـ store اسمه [[cart]] فيه السلة، وفيه reducer اتنين: [[added]] و [[cleared]]. و [[CartBadge]] بيقرا العدد ويبعت [[cleared]] لما تدوس عليه. اتشغّل في Vite + React 19.3 + Redux Toolkit 2.13 + react-redux 9.3 في Chrome headless، مع زرار «أضف» من الـ solCode، و [[store.subscribe]] بيطبع الـ state بعد كل action.

---

## ١. الـ imports

~~~text cart.ts
import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
~~~

- [[@reduxjs/toolkit]] (RTK): أدوات بناء الـ store. و [[type PayloadAction]] نوع بس، والـ [[type]] قبله بتقول إنه يتشال وقت التشغيل.
- [[react-redux]]: الربط مع React (الـ hooks والـ Provider).
- بيتسطبوا بـ [[npm i @reduxjs/toolkit react-redux]].

## ٢. [[createSlice({...})]]

~~~text cart.ts
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] as CartItem[] },
  reducers: { ... },
})
~~~

| الخانة | معناها |
|---|---|
| [[name]] | اسم الـ slice، وبيبقى أول جزء في اسم كل action ([[cart/added]]) |
| [[initialState]] | القيمة الأولى. [[[] as CartItem[]]] عشان TypeScript يعرف الـ array الفاضية هتشيل إيه |
| [[reducers]] | كل دالة هنا = reducer + action بنفس الاسم |

**reducer** دالة بتاخد الـ state الحالية والـ action، وتطلّع الـ state الجديدة. نفس فكرة [[useReducer]].

## ٣. [[added]]

~~~text cart.ts
added(state, action: PayloadAction<string>) {
  const found = state.items.find(i => i.id === action.payload)
  if (found) found.qty++
  else state.items.push({ id: action.payload, qty: 1 })
},
~~~

- [[action: PayloadAction<string>]]: الـ action شايل [[payload]] نوعه نص (الـ id). **payload** يعني «الحمولة»، البيانات اللي مع الـ action.
- [[found.qty++]] و [[state.items.push(...)]]: تعديل في المكان! ده ممنوع في React عادي، بس مسموح **جوه createSlice بس**. RTK بيستخدم مكتبة Immer: الـ [[state]] اللي جالك «مسودة» (draft)، وأي تعديل فيها Immer بيسجّله ويطلّع منه object جديد. والنتيجة immutable زي ما Redux عايز.

[[cleared(state) { state.items = [] }]]: نفس الفكرة، فضّي الـ array.

وممكن reducer **يرجّع** state جديدة بدل ما يعدّل، بس مش الاتنين مع بعض. جربنا reducer بيعمل [[push]] وبعدين [[return { items: [] }]]:

~~~text الناتج (tsx)
[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.
~~~

## ٤. الـ actions والـ store

~~~text cart.ts
export const { added, cleared } = cartSlice.actions
export const store = configureStore({ reducer: { cart: cartSlice.reducer } })
~~~

- [[cartSlice.actions]]: **action creators** اتعملوا لوحدهم. [[added('x')]] بترجّع object الـ action (تحت).
- [[configureStore]]: بيعمل الـ store. [[reducer: { cart: ... }]] معناه الـ state هيبقى [[{ cart: {...} }]]، وكل slice تحت اسمه. وبيضيف لوحده فحوصات وقت التطوير و Redux DevTools.

## ٥. الأنواع والـ hooks

~~~text cart.ts
type RootState = ReturnType<typeof store.getState>
const useAppSelector = useSelector.withTypes<RootState>()
const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>()
~~~

من جوه لبرة:

- [[store.getState]]: الدالة اللي بترجّع الـ state.
- [[typeof]]: نوعها.
- [[ReturnType<...>]]: نوع اللي بترجّعه. يعني [[RootState]] = شكل الـ state كلها، مستنتج من الـ store نفسه.
- [[.withTypes<RootState>()]]: نسخة من الـ hook متعرّف نوعها مرة واحدة، فـ [[s]] في أي selector معروف إنه [[RootState]].

## ٦. [[CartBadge]]

~~~text CartBadge.tsx
const count = useAppSelector(s => s.cart.items.reduce((n, i) => n + i.qty, 0))
const dispatch = useAppDispatch()
return <button onClick={() => dispatch(cleared())}>Cart ({count})</button>
~~~

- الـ selector بيرجّع **رقم** (مجموع الكميات). react-redux بيقارن بالقديم بـ [[===]]، فالـ component مبيعيدش الرسم غير لما الرقم يتغير.
- [[dispatch(cleared())]]: [[cleared()]] بتعمل الـ action، و [[dispatch]] بتبعته للـ store.

ولازم [[<Provider store={store}>]] (من react-redux) يلف التطبيق، زي ما في الـ solCode.

---

## ٧. اللي حصل لما اتشغّل

~~~text الـ Console والشاشة
[log] {type: cart/added, payload: x}          ← console.log(added('x'))
start: [أضف] [Cart (0)]
>> click أضف
state: {"cart":{"items":[{"id":"mug","qty":1}]}}
[أضف] [Cart (1)]
>> click أضف
state: {"cart":{"items":[{"id":"mug","qty":2}]}}
[أضف] [Cart (2)]
>> click Cart
state: {"cart":{"items":[]}}
[أضف] [Cart (0)]
~~~

- الـ action object عادي: [[type]] = اسم الـ slice + [[/]] + اسم الـ reducer، و [[payload]] = اللي اديته.
- تاني «أضف» لنفس المنتج زوّد [[qty]] لـ ٢ بدل ما يضيف عنصر.
- [[cleared]] رجّع [[items: []]].

### من غير Provider

~~~text الـ Console
[pageerror] could not find react-redux context value; please ensure the component is wrapped in a <Provider>
~~~

### selector بيرجّع array جديدة

~~~text BadSel.tsx
useAppSelector(s => s.cart.items.filter(i => i.qty > 0))
~~~

~~~text الـ Console
[warning] Selector unknown returned a different result when called with the same parameters. This can lead to unnecessary rerenders.
Selectors that return a new reference (such as an object or an array) should be memoized
~~~

[[filter]] بتعمل array جديدة كل مرة، فـ [[===]] دايمًا false والـ component هيعيد الرسم مع أي action في التطبيق. react-redux بيكشف ده في التطوير (بينادي الـ selector مرتين ويقارن). الحل [[createSelector]] أو selector بيرجّع قيمة بسيطة زي الرقم.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[createSlice]] | reducers + actions، والتعديل جواه مسموح (Immer) |
| [[added('mug')]] | [[{ type: 'cart/added', payload: 'mug' }]] |
| [[configureStore]] | الـ store، كل slice تحت اسمه |
| [[<Provider store>]] | يوصّل الـ store للـ components |
| [[useAppSelector(s => ...)]] | يقرا جزء، ويعيد الرسم لما يتغير |
| [[useAppDispatch()]] + [[dispatch(action)]] | يبعت تغيير |

> الدورة: [[dispatch(action)]] ← الـ reducer يطلّع state جديدة ← كل selector يتنادى ← اللي نتيجته اتغيرت يعيد الرسم.`,
          lines: [
            R`من Redux Toolkit (RTK): [[configureStore]] يعمل الـ store بإعدادات جاهزة (DevTools وغيرها)، و [[createSlice]] يعمل reducer و actions مع بعض، و [[PayloadAction]] نوع بيوصف action ومعاه payload.`,
            R`[[useDispatch]] و [[useSelector]] من [[react-redux]]: الـ hooks اللي بتربط الـ components بالـ store (بعد ما التطبيق يتلف بـ [[<Provider store={store}>]]).`,
            R`شكل عنصر في السلة: [[id]] المنتج و [[qty]] الكمية. هنستخدمه عشان نوصف الـ array الفاضية في الـ initialState.`,
            R`[[createSlice]] بيعمل «slice»: جزء من الـ state (السلة هنا) ومعاه الـ reducer والـ actions بتوعه في مكان واحد، بدل ما تكتب action types و action creators و switch بإيدك.`,
            R`الاسم بيبقى أول جزء في [[type]] كل action، فـ [[added]] بيبقى [[cart/added]]. ده اللي بتشوفه في Redux DevTools.`,
            R`القيمة الأولى للسلة. و [[[] as CartItem[]]] لأن TypeScript لوحده هيشوف [[[]]] كـ array ملهاش نوع، فمش هيعرف إن عناصرها [[CartItem]].`,
            R`كل دالة في [[reducers]] بتبقى حاجتين: الـ reducer اللي بيتعامل مع الحدث، و action creator بنفس الاسم بيتعمل لوحده.`,
            R`[[added]] بياخد الـ state الحالية للسلة، و action الـ [[payload]] بتاعه [[string]] (الـ [[id]]). و [[PayloadAction<string>]] بيخلي [[added(5)]] غلطة TypeScript.`,
            R`بندوّر على العنصر في السلة بالـ [[id]] اللي جه في [[action.payload]].`,
            R`موجود؟ بنزوّد الكمية مباشرة بـ [[++]]. التعديل المباشر ده مسموح **جوه** [[createSlice]] بس، لأن RTK بيستخدم Immer: بيسجّل التعديلات على نسخة وهمية ويطلّع منها state جديدة، والأصلية مبتتلمسش. برا الـ slice، التعديل ده هيبوّظ الـ state ومحدش هيعرف إنها اتغيرت.`,
            R`مش موجود؟ [[push]] لعنصر جديد بكمية 1، وبرضه Immer بيحوّلها لـ array جديدة.`,
            R`قفلة [[added]].`,
            R`[[cleared]] بتفضّي السلة. ملهاش payload، فـ [[cleared()]] بتتنادى من غير arguments. وهنا بنحط قيمة جديدة في [[state.items]]، وده برضه شغال مع Immer.`,
            R`قفلة [[reducers]].`,
            R`قفلة [[createSlice]].`,
            R`[[cartSlice.actions]] فيه action creators اتعملوا لوحدهم بنفس أسماء الـ reducers: [[added('mug')]] بترجّع [[{ type: 'cart/added', payload: 'mug' }]]، والـ components بتبعتها بـ [[dispatch]].`,
            R`الـ store: كل slice تحت اسمه، فالسلة بتبقى في [[state.cart]]. و [[configureStore]] بيضيف DevTools و middleware بيكشف التعديل الغلط على الـ state في التطوير.`,
            R`نوع الـ state كلها مستنتج من الـ store نفسه بـ [[ReturnType]]، فلو ضفت slice جديد النوع بيتحدّث لوحده.`,
            R`[[useSelector.withTypes]] بيعمل نسخة من [[useSelector]] نوع الـ state فيها معروف، فـ [[s]] جوه الـ selector بتبقى [[RootState]] من غير ما تكتبها كل مرة.`,
            R`ونفس الحكاية لـ [[useDispatch]]: نسخة نوعها نوع [[dispatch]] بتاع الـ store بالظبط، فبتعرف أنواع الـ actions والـ thunks.`,
            R`component الـ badge اللي بيعرض عدد السلة وبيفضّيها.`,
            R`الـ selector بيحسب مجموع الكميات ويرجّع رقم. [[useSelector]] بيعيد الـ selector بعد كل dispatch ويقارن الناتج بالقديم بـ [[===]]، ولو الرقم زي ما هو مفيش re-render. لو رجّعت object أو array جديدة من الـ selector، الـ component هيترسم مع كل dispatch.`,
            R`[[dispatch]] الدالة اللي بتبعت actions للـ store، ومرجعها ثابت فمبتسببش re-render.`,
            R`الضغطة بتبعت [[cleared()]] (أقواس عشان دي action creator بترجّع الـ action object)، والـ store يفضّي السلة، والـ selector يرجّع [[0]] فالـ badge يتحدّث.`,
            R`قفلة [[CartBadge]].`,
          ],
          sol: R`[[console.log(added('x'))]] بيطبع [[{ type: 'cart/added', payload: 'x' }]]: الـ type معمول من اسم الـ slice واسم الـ reducer. في Redux DevTools هتشوف كل ضغطة «أضف» كـ [[cart/added]] وتحتها الـ diff في الـ state (qty زادت أو عنصر اتضاف)، و [[cart/cleared]] بيرجّع [[items: []]].

الرقم على الـ badge بيزيد مع كل إضافة لنفس المنتج (qty بتزيد، مش عنصر جديد). لو الرقم مش بيتحدث، غالبًا الـ Provider مش لافف الـ component، ووقتها react-redux بيرمي error واضح إن مفيش store.`,
          solCode: R`import { Provider } from 'react-redux'

function AddButton() {
  const dispatch = useAppDispatch()
  return <button onClick={() => dispatch(added('mug'))}>أضف</button>
}
createRoot(document.getElementById('root')!).render(
  <Provider store={store}><AddButton /><CartBadge /></Provider>
)
console.log(added('x')) // { type: 'cart/added', payload: 'x' }`
        },
        {
          cmd: "RTK Query",
          title: "بيانات السيرفر في مشروع Redux: createApi و tags",
          desc: R`RTK Query هو React Query بتاع Redux: بتعرّف الـ API مرة واحدة بـ [[createApi]] (الـ endpoints، والـ queries، والـ mutations)، وهو بيطلّعلك hooks جاهزة زي [[useGetProductsQuery()]] و [[useAddProductMutation()]] فيها الكاش والـ loading ومنع التكرار.

والـ invalidation بالـ tags: الـ query بتقول [[providesTags: ['Product']]]، والـ mutation بتقول [[invalidatesTags: ['Product']]]، فأي إضافة بتخلي كل query عليها نفس الـ tag تتجاب تاني لوحدها.`,
          example: R`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

type Product = { id: number; name: string }
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api', credentials: 'include' }),
  tagTypes: ['Product'],
  endpoints: build => ({
    getProducts: build.query<Product[], void>({ query: () => 'products', providesTags: ['Product'] }),
    addProduct: build.mutation<Product, { name: string }>({ query: body => ({ url: 'products', method: 'POST', body }), invalidatesTags: ['Product'] }),
  }),
})
export const { useGetProductsQuery, useAddProductMutation } = api
// في الـ store: reducer: { [api.reducerPath]: api.reducer, cart: ... }
// و middleware: getDefault => getDefault().concat(api.middleware)
function Products() {
  const { data = [], isLoading, error } = useGetProductsQuery()
  const [addProduct, { isLoading: isAdding }] = useAddProductMutation()
  if (isLoading) return <p>Loading...</p>
  if (error) return <p role="alert">Failed to load</p>
  return <><ul>{data.map(p => <li key={p.id}>{p.name}</li>)}</ul><button disabled={isAdding} onClick={() => addProduct({ name: 'Mug' })}>Add</button></>
}`,
          try: R`ضيف الـ api للـ store بتاع الدرس اللي فات (الـ reducer والـ middleware)، وارسم Products مرتين في نفس الصفحة: طلب واحد بس في Network. دوس Add: هتشوف POST وبعده GET للـ list لوحده. بعدين شيل [[invalidatesTags]] ودوس تاني.`,
          flag: "script",
          deep: {
            why: R`في Redux القديم كل endpoint كان محتاج slice فيها [[loading]] و [[error]] و [[data]]، و thunk بيعمل fetch ويبعت ٣ actions، وكاش بإيدك. ده مئات السطور لكل resource. RTK Query بيعمل ده كله، وبيحط الكاش جوه نفس الـ store، فلو المشروع أصلًا Redux، ده أنسب من إنك تضيف React Query جنبه وتبقى عندك مكتبتين للكاش.`,
            how: R`[[createApi]] بيطلّع reducer (فيه الكاش كله تحت [[state.api]]) و middleware (بيدير عمر الطلبات والـ refetch والـ invalidation)، والاتنين لازم يتضافوا للـ store وإلا الـ hooks مش هتشتغل. و [[baseQuery]] هو الـ fetch المشترك: الـ baseUrl، و [[credentials: 'include']] للـ cookies، و [[prepareHeaders]] لو محتاج توكن.

كل endpoint query ليه key من اسمه والـ arguments: [[useGetProductQuery(5)]] و [[useGetProductQuery(6)]] كاشين منفصلين. لما آخر component بيستخدم الـ key يتشال، الكاش بيفضل ٦٠ ثانية افتراضيًا ([[keepUnusedDataFor]]) وبعدين يتمسح، زي gcTime.

الـ tags: [[providesTags: ['Product']]] بتعلّم نتيجة الـ query. لما mutation فيها [[invalidatesTags: ['Product']]] تنجح، كل query معلّمة بالـ tag ده ومعروضة بتتجاب تاني. ولو عايز دقة أكتر: [[providesTags: (result) => [...result.map(p => ({ type: 'Product', id: p.id })), { type: 'Product', id: 'LIST' }]]] وتعمل invalidate لـ id معين بس.

المقارنة مع React Query: نفس الأفكار (كاش، و dedupe، و invalidation)، بس الـ keys هنا متولدة من الـ endpoint، والـ invalidation بالـ tags بدل مطابقة بداية الـ key. [[isLoading]] هنا معناها أول تحميل، و [[isFetching]] أي طلب.

وفي الاختبارات: [[fetchBaseQuery]] بيعمل [[new Request('/api/...')]]، و Node مبيقبلش URL نسبي هناك، فاختبارات Vitest بتقع بـ «Failed to parse URL» حتى مع MSW. الحل baseUrl كامل في الاختبار ([[new URL('/api', location.origin).href]]) أو من env.`,
            when: R`مشروع Redux موجود ومحتاج يجيب بيانات من API. في مشروع جديد من غير Redux، TanStack Query أشهر ومش محتاج store.`,
            mistakes: R`تنسى [[api.middleware]] في الـ store: في التطوير أول hook بيرمي error «Middleware for RTK-Query API at reducerPath "api" has not been added to the store» والصفحة بتقع، ومن غيره الكاش والـ refetch والـ invalidation مبيشتغلوش أصلًا. و tag في invalidates مش مكتوب في [[tagTypes]]. وتنسخ [[data]] في slice تانية «عشان تعدّل فيها». و [[fetchBaseQuery]] مبيرميش على 4xx و 5xx زي fetch، هو بيرجّعها في [[error]]، فمش محتاج [[res.ok]] هنا بس لازم تعرض الـ error.`
          },
          teach: R`## الفكرة: عرّف الـ API مرة، وخد hooks جاهزة

[[createApi]] بتوصف الـ endpoints (هات المنتجات، ضيف منتج)، وبتطلّع لكل واحد hook. الكاش بيتحفظ جوه الـ Redux store نفسه، و [[tags]] بتربط «الإضافة» بـ «القايمة» فالقايمة تتحدث لوحدها.

اتشغّل في Vite + React 19.3 + Redux Toolkit 2.13 في Chrome headless: الـ store بتاع درس Redux Toolkit ومعاه الـ api (الـ solCode)، و [[<Products />]] مرسوم مرتين، و API تجريبي بيرجّع ٤ منتجات بعد ٣٠٠ms. وضفنا middleware صغير بيطبع اسم كل action.

---

## ١. الـ import

~~~text api.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
~~~

[[/query/react]] هي النسخة اللي بتطلّع React hooks. ([[/query]] من غير react بتعمل الـ API من غير hooks.) ومفيش حاجة تتسطب زيادة: جوه [[@reduxjs/toolkit]].

## ٢. [[createApi({...})]]

~~~text api.ts
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api', credentials: 'include' }),
  tagTypes: ['Product'],
  endpoints: build => ({ ... }),
})
~~~

| الخانة | معناها |
|---|---|
| [[reducerPath]] | اسم الجزء اللي الكاش هيتحفظ فيه في الـ store: [[state.api]] |
| [[baseQuery]] | الدالة اللي كل الطلبات بتعدّي عليها |
| [[fetchBaseQuery({ baseUrl })]] | [[fetch]] جاهز: بيلزق [[/api]] قبل أي مسار، ويحوّل الـ JSON، ويرجّع 4xx و 5xx في [[error]] |
| [[credentials: 'include']] | ابعت الـ cookies مع الطلب (للـ login) |
| [[tagTypes]] | أسماء الـ tags المسموحة، عشان TypeScript يمسك الغلط في الاسم |
| [[endpoints]] | دالة بتاخد [[build]] وترجّع object، كل خانة فيه endpoint |

## ٣. الـ endpoints

~~~text api.ts
getProducts: build.query<Product[], void>({ query: () => 'products', providesTags: ['Product'] }),
~~~

- [[build.query]]: endpoint بيقرا (GET).
- [[<Product[], void>]]: النوع الأول اللي بيرجع، والتاني الـ argument اللي الـ hook بياخده. [[void]] = مفيش.
- [[query: () => 'products']]: المسار، فالطلب [[/api/products]].
- [[providesTags: ['Product']]]: «نتيجتي معلّمة بـ Product».

~~~text api.ts
addProduct: build.mutation<Product, { name: string }>({ query: body => ({ url: 'products', method: 'POST', body }), invalidatesTags: ['Product'] }),
~~~

- [[build.mutation]]: endpoint بيغيّر.
- [[query: body => ({ url, method, body })]]: بياخد الـ argument ويرجّع وصف الطلب. [[body]] بيتحوّل JSON لوحده.
- [[invalidatesTags: ['Product']]]: «لما أنجح، أي query معلّمة بـ Product تبقى قديمة».

## ٤. الـ hooks

~~~text api.ts
export const { useGetProductsQuery, useAddProductMutation } = api
~~~

اتعملوا لوحدهم من الأسماء: [[getProducts]] بقت [[use]] + [[GetProducts]] + [[Query]]، و [[addProduct]] بقت [[useAddProductMutation]].

## ٥. الـ store (الـ solCode)

~~~text store.ts
export const store = configureStore({
  reducer: { cart: cartSlice.reducer, [api.reducerPath]: api.reducer },
  middleware: getDefault => getDefault().concat(api.middleware),
})
~~~

- [[[api.reducerPath]: api.reducer]]: الأقواس المربعة حوالين اسم الخانة معناها «اسمها قيمة المتغير ده»، يعني [[api: api.reducer]].
- [[middleware]]: دالة بتاخد [[getDefault]] (اللي بيرجّع الـ middlewares الافتراضية) وترجّع array. [[.concat(api.middleware)]] بتضيف بتاع RTK Query في الآخر. هو اللي بيدير الطلبات والـ refetch والـ invalidation.

## ٦. [[Products]]

~~~text Products.tsx
const { data = [], isLoading, error } = useGetProductsQuery()
const [addProduct, { isLoading: isAdding }] = useAddProductMutation()
~~~

- [[data = []]]: قيمة افتراضية وقت الـ destructuring، لو [[data]] undefined تبقى array فاضية، فـ [[data.map]] متقعش.
- [[isLoading]] هنا: أول تحميل بس.
- الـ mutation hook بيرجّع **array**: الأولى دالة الإرسال، والتانية object الحالة. و [[{ isLoading: isAdding }]] بيفك [[isLoading]] ويسميها [[isAdding]] عشان متتعارضش مع اللي فوق.

---

## ٧. اللي حصل لما اتشغّل

~~~text Network والـ actions
  249ms action: api/config/middlewareRegistered
  259ms action: api/executeQuery/pending
  265ms >> GET /api/products
  581ms action: api/executeQuery/fulfilled
 1147ms الشاشة: Mug Pen Lamp Desk [Add]   Mug Pen Lamp Desk [Add]
 1187ms >> click Add
 1216ms action: api/executeMutation/pending
 1220ms >> POST /api/products
 1522ms action: api/executeMutation/fulfilled
 1523ms action: api/executeQuery/pending
 1523ms >> GET /api/products
 1837ms action: api/executeQuery/fulfilled
 2235ms الشاشة: Mug Pen Lamp Desk Mug [Add]   (الاتنين)
~~~

~~~text Object.keys(store.getState().api.queries)
getProducts(undefined)
~~~

- **اتنين components وطلب واحد**: الاتنين نفس الـ endpoint ونفس الـ argument، فنفس الكاش. والـ key متولد من الاسم والـ argument: [[getProducts(undefined)]].
- **Add**: POST، وفي نفس الملي ثانية اللي نجح فيها GET جديد لوحده بسبب الـ tag، والقايمتين اتحدثوا.
- كل خطوة action عادي في Redux ([[pending]] ثم [[fulfilled]])، فـ Redux DevTools بيوريها.

### من غير [[invalidatesTags]]

~~~text Network
 1202ms >> POST /api/products
 1514ms << 201 POST
                       (ولا GET)
 2210ms الشاشة: Mug Pen Lamp Desk     ← المنتج الجديد مش ظاهر
~~~

### من غير [[api.middleware]]

~~~text الـ Console
[pageerror] Warning: Middleware for RTK-Query API at reducerPath "api" has not been added to the store.
    You must add the middleware for RTK-Query to function correctly!
~~~

في التطوير الـ hook بيرمي ده كـ error والصفحة بتفضى.

---

## الخلاصة

| TanStack Query | RTK Query |
|---|---|
| [[useQuery({ queryKey, queryFn })]] في أي مكان | endpoints متعرّفة مرة في [[createApi]] |
| الـ key بإيدك | الـ key من اسم الـ endpoint والـ argument |
| [[invalidateQueries]] بالبداية | [[providesTags]] و [[invalidatesTags]] |
| كاش في [[QueryClient]] | كاش جوه الـ Redux store ([[state.api]]) |
| [[isPending]] = مفيش data | [[isLoading]] = أول تحميل |

> اتنين لازم يتضافوا للـ store: [[api.reducer]] تحت [[reducerPath]]، و [[api.middleware]].`,
          lines: [
            R`[[createApi]] بيعرّف كل الـ API في مكان واحد ويطلّع منه hooks، و [[fetchBaseQuery]] نسخة [[fetch]] جاهزة كل الطلبات بتعدّي عليها. الاستيراد من [[/query/react]] لأن النسخة دي بس اللي بتعمل الـ hooks تلقائي.`,
            R`شكل المنتج اللي جاي من الـ API، هيبقى نوع الـ [[data]] في الـ hooks.`,
            R`تعريف الـ API كله: بيرجّع object فيه reducer و middleware لازم تضيفهم للـ store ([[[api.reducerPath]: api.reducer]] في [[reducer]]، و [[api.middleware]] في [[middleware]])، وإلا الكاش والطلبات مش هيشتغلوا.`,
            R`اسم المكان اللي الكاش هيتحفظ فيه جوه الـ Redux store: [[state.api]].`,
            R`كل الطلبات بتعدّي على [[fetchBaseQuery]]: بيلزق [[/api]] قبل أي مسار، ويحوّل الـ JSON، ويرجّع 4xx و 5xx في [[error]] بدل ما يعتبرها نجاح. و [[credentials: 'include']] بيبعت الـ cookies مع كل طلب (للـ login).`,
            R`أسماء الـ tags المسموحة. الـ tag علامة بتربط الـ queries بالـ mutations اللي بتغيّر بياناتها، و TypeScript هيمسك أي اسم tag مكتوب غلط.`,
            R`[[endpoints]] دالة بتاخد [[build]] (اللي فيه [[build.query]] و [[build.mutation]]) وترجّع object، كل خانة فيه endpoint.`,
            R`endpoint قراية: [[<Product[], void>]] يعني بيرجّع array منتجات ومبياخدش argument. [[query: () => 'products']] بيبقى GET على [[/api/products]]، و [[providesTags]] بتعلّم النتيجة دي بـ [[Product]].`,
            R`endpoint تعديل: بياخد [[{ name }]] وبيعمل POST على [[/api/products]] بالـ body ده. و [[invalidatesTags]] معناها إنه لما ينجح، أي query معلّمة بـ [[Product]] بتتجاب تاني لوحدها، فالـ list تظهر فيها المنتج الجديد من غير ما تكتب أي كود تحديث.`,
            R`قفلة الـ object بتاع [[endpoints]] والدالة.`,
            R`قفلة [[createApi]].`,
            R`الـ hooks اتعملت لوحدها من أسماء الـ endpoints: [[getProducts]] بقى [[useGetProductsQuery]]، و [[addProduct]] بقى [[useAddProductMutation]]. لو غيّرت اسم endpoint، اسم الـ hook بيتغير معاه.`,
            R`component بيعرض المنتجات وبيضيف منتج.`,
            R`القراية: الطلب بيبدأ لوحده أول ما الـ component يترسم، والنتيجة متخزنة في الـ store. [[data = []]] default فاضي عشان [[data.map]] تشتغل حتى قبل ما البيانات توصل. و [[isLoading]] بـ [[true]] في أول تحميل بس (مش في الـ refetch، ده [[isFetching]]).`,
            R`الـ mutation hook بيرجّع array: أولها الدالة اللي بتبعت الطلب، وتانيها حالته، وسمّينا [[isLoading]] بتاعها [[isAdding]] عشان ميتخانقش مع [[isLoading]] بتاع القراية.`,
            R`أول تحميل لسه شغال: رسالة تحميل.`,
            R`القراية فشلت: رسالة خطأ ثابتة، و [[role="alert"]] لقارئ الشاشة.`,
            R`القايمة، وزرار الإضافة مقفول طول ما الطلب شغال. الضغطة بتنادي [[addProduct({ name: 'Mug' })]]، ولما تنجح الـ tag بتعمل refetch للـ list لوحدها فالمنتج يظهر.`,
            R`قفلة [[Products]].`,
          ],
          sol: R`Products مرتين: طلب GET واحد. Add: [[POST /api/products]] وبعده [[GET /api/products]] لوحده، والـ list بتتحدث. من غير [[invalidatesTags]]: الـ POST بيحصل والـ list متتحدثش لحد ما تعمل refresh.

في Redux DevTools هتلاقي actions زي [[api/executeQuery/pending]] و [[api/executeQuery/fulfilled]] و [[api/executeMutation/fulfilled]]، والكاش ظاهر تحت [[api.queries]]. لو الـ hooks بترمي error أو مبتعملش refetch، راجع إن الـ reducer والـ middleware الاتنين في الـ store.`,
          solCode: R`import { configureStore } from '@reduxjs/toolkit'
import { api } from './api'

export const store = configureStore({
  reducer: { cart: cartSlice.reducer, [api.reducerPath]: api.reducer },
  middleware: getDefault => getDefault().concat(api.middleware),
})
// <Provider store={store}><Products /><Products /></Provider>`
        }
      ]
    }
]);
