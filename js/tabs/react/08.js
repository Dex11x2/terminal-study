// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "نفس الـ effect بعقل: memo، وقيم قديمة، و effects ملهاش لازمة",
      l: 1,
      n: "القارئ يشيل الـ effect الزيادة، ويقلل الـ dependencies بتغيير الكود مش بتسكيت الـ linter، ويستخدم memo لما القياس يقول.",
      items: [
        {
          cmd: "useMemo و useCallback",
          title: "احفظ نتيجة حساب أو دالة بين الـ renders",
          desc: R`[[useMemo]] بيحفظ نتيجة حساب ومبيعيدوش غير لما الـ dependencies تتغير، و [[useCallback]] نفس الفكرة للدالة نفسها. الاتنين للأداء بس: الكود لازم يشتغل صح من غيرهم.

بيفرقوا في حالتين: حساب تقيل فعلًا (فلترة وترتيب آلاف العناصر)، أو قيمة بتتبعت لـ component ملفوف في [[memo]] أو بتتحط في dependencies بتاعة effect، فمحتاج مرجعها يفضل ثابت. غير كده بيزوّدوا تعقيد من غير فايدة، ومع React Compiler غالبًا مش هتكتبهم خالص.`,
          example: R`function ProductsPage({ products, query }: { products: Product[]; query: string }) {
  const [sort, setSort] = useState<'price' | 'name'>('name')
  const visible = useMemo(
    () => products
      .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => (sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name))),
    [products, query, sort]
  )
  const handleAdd = useCallback((id: string) => addToCart(id), [])
  return <ProductGrid items={visible} onAdd={handleAdd} onSort={setSort} />
}
const ProductGrid = memo(function ProductGrid({ items, onAdd, onSort }: GridProps) {
  return <Grid items={items} onAdd={onAdd} onSort={onSort} />
})`,
          try: R`حط [[console.time('filter')]] و [[console.timeEnd('filter')]] حوالين الفلترة من غير useMemo، بـ ٢٠ منتج وبعدين بـ ٢٠ ألف. شوف الرقم الأول يستاهل useMemo ولا لأ.`,
          flag: "script",
          deep: {
            why: "كل render بيعيد كل الحسابات ويعمل كل الدوال من جديد. غالبًا ده رخيص ومش فارق. بس لو الحساب تقيل، أو لو component تحت بيعتمد على إن الـ prop «هي هي» عشان يتخطى الـ render، محتاج تحفظ النتيجة.",
            how: R`React بتحفظ في الـ hook القيمة والـ dependencies. في الـ render الجاي تقارن كل dependency بـ [[Object.is]]: لو كلها زي ما هي ترجّع القيمة المحفوظة، ولو لأ تنادي الدالة تاني.

[[useCallback(fn, deps)]] هو بالظبط [[useMemo(() => fn, deps)]]: بيحفظ الدالة نفسها مش نتيجتها. فايدته الوحيدة إن المرجع يفضل ثابت، وده مهم في حالتين: الدالة بتروح لـ [[memo]] component (وإلا الـ memo مش هيشوف props زي ما هي أبدًا)، أو الدالة dependency في effect.

في المثال [[sort]] بعد [[filter]] آمنة لأن filter رجّعت array جديدة، فمش بنرتّب الـ products الأصلية.

و useMemo مش ضمان: React ممكن ترمي الكاش (مثلًا في التطوير أو مستقبلًا)، فمتعتمدش عليه لحاجة لازم تحصل مرة واحدة. ده للأداء بس.

وقيس الأول: لو [[console.time]] بيقول أقل من 1ms، useMemo مش هيفرق. ومع React Compiler (درس React Compiler في المستوى التالت) الـ memoization بيتعمل لوحده وقت الـ build، فالكود الجديد غالبًا مش محتاج الاتنين.`,
            when: "حساب بياخد وقت ملحوظ مع بيانات كبيرة، أو props لـ [[memo]] component، أو قيمة context (عشان الـ consumers ميعيدوش الرسم على الفاضي)، أو dependency في effect.",
            mistakes: R`تلف كل حاجة في useMemo «احتياطي»: كود أصعب، وذاكرة، ومقارنات، ومفيش فايدة. و useCallback لدالة رايحة لـ [[<button>]] عادي: الزرار مش memo فمش فارق. و dependencies ناقصة فترجع قيمة قديمة. و useMemo لحاجة فيها side effect.`
          },
          teach: R`## الفكرة: متعيدش اللي ملوش لازمة

كل render بيشغّل جسم الـ component من أوله لآخره: كل حساب بيتعاد، وكل دالة بتتعمل من جديد. [[useMemo]] بيقول لـ React «افتكري نتيجة الحساب ده، ومتعيديهوش غير لو حاجة من دول اتغيرت»، و [[useCallback]] نفس الكلام بس للدالة نفسها. اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، والضغط بـ Playwright. (شغّلناه من غير Strict Mode عشان كل سطر يتطبع مرة واحدة.)

---

## ١. الـ props والـ state

~~~text ProductsPage.tsx
function ProductsPage({ products, query }: { products: Product[]; query: string }) {
  const [sort, setSort] = useState<'price' | 'name'>('name')
~~~

- [[{ products, query }]]: الـ props متفكوكة (destructuring)، وبعد [[:]] نوعهم في TypeScript: [[Product[]]] يعني array من المنتجات، و [[query]] نص البحث.
- [[useState<'price' | 'name'>('name')]]: طريقة الترتيب. [[<'price' | 'name'>]] بيقول لـ TypeScript إن القيمة واحدة من الكلمتين دول بس، والبداية [[name]].

## ٢. [[useMemo]]: الحساب المحفوظ

~~~text ProductsPage.tsx
const visible = useMemo(
  () => products
    .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name))),
  [products, query, sort]
)
~~~

[[useMemo]] بياخد حاجتين:

1. **دالة من غير parameters** ([[() => ...]]) بترجّع النتيجة. React هي اللي بتناديها، مش انت.
2. **array الـ dependencies**: كل القيم من برا اللي الدالة بتستخدمها، هنا [[products]] و [[query]] و [[sort]].

جوه الدالة، من جوه لبرة:

### [[.filter(...)]]

- [[p.name.toLowerCase()]]: اسم المنتج بحروف صغيرة، عشان [[Mug]] و [[mug]] يبقوا زي بعض.
- [[.includes(query.toLowerCase())]]: الاسم فيه كلمة البحث؟ لو [[query]] فاضي، [[includes('')]] دايمًا [[true]]، فكل المنتجات بتعدّي.
- [[filter]] بترجّع **array جديدة** فيها اللي عدّى بس.

### [[.sort(...)]]

- [[sort]] بتاخد دالة مقارنة [[(a, b) => رقم]]: لو الرقم سالب [[a]] قبل [[b]]، لو موجب العكس.
- [[sort === 'price' ? ... : ...]]: الـ [[? :]] (ternary) يعني «لو كذا خد الأولى، غير كده خد التانية».
- [[a.price - b.price]]: ترتيب بالسعر من الأرخص.
- [[a.name.localeCompare(b.name)]]: مقارنة نصوص بالترتيب الأبجدي حسب اللغة.
- [[sort]] بتعدّل الـ array اللي اتنادت عليها في مكانها. هنا ده آمن لأنها بتتنادى على الـ array الجديدة اللي [[filter]] عملتها، مش على [[products]] الأصلية.

### الـ dependencies

لما الـ component يترسم تاني، React بتقارن كل dependency بقيمتها اللي فاتت بـ [[Object.is]] (مقارنة مرجع للـ objects والـ arrays، وقيمة للأرقام والنصوص). لو الـ ٣ زي ما هما، بترجّع [[visible]] القديمة بالظبط (نفس الـ array)، من غير ما تنادي الدالة.

## ٣. [[useCallback]]: الدالة المحفوظة

~~~text ProductsPage.tsx
const handleAdd = useCallback((id: string) => addToCart(id), [])
~~~

- من غير [[useCallback]]، [[(id) => addToCart(id)]] بتتعمل دالة جديدة كل render. نفس الكود، بس **مرجع** جديد، و [[Object.is]] بيقول إنها مختلفة.
- [[useCallback(fn, deps)]] بيرجّع نفس الدالة طول ما الـ deps زي ما هي. هي بالظبط [[useMemo(() => fn, deps)]].
- الـ deps فاضية لأن الدالة مش بتستخدم أي حاجة من جوه الـ component.

## ٤. [[setSort]] من غير حاجة

~~~text ProductsPage.tsx
return <ProductGrid items={visible} onAdd={handleAdd} onSort={setSort} />
~~~

دالة الـ set اللي بيرجّعها [[useState]] مرجعها ثابت من React طول عمر الـ component، فبتتبعت على طول.

## ٥. [[memo]]: اللي بيستفيد من كل ده

~~~text ProductsPage.tsx
const ProductGrid = memo(function ProductGrid({ items, onAdd, onSort }: GridProps) {
  return <Grid items={items} onAdd={onAdd} onSort={onSort} />
})
~~~

[[memo(Component)]] بيرجّع نسخة من الـ component بتقارن الـ props الجديدة بالقديمة (كل prop بـ [[Object.is]])، ولو كلها زي ما هي **بتتخطى الـ render**. وده سبب وجود الـ useMemo والـ useCallback فوق: من غيرهم [[items]] و [[onAdd]] مرجع جديد كل مرة، فالـ memo مبيلاقيش props زي ما هي أبدًا.

---

## ٦. اللي حصل

حطينا الصفحة في App فيه خانة البحث وزرار [[tick]] بيغيّر state ملهاش علاقة بالمنتجات، و [[console.log]] جوه دالة الـ useMemo وجوه [[ProductGrid]]. ٤ منتجات: Mug و Pen و Lamp و Map.

~~~text الـ Console (Chrome)
[log] filter+sort run 1
[log] ProductGrid render Lamp|Map|Mug|Pen
>> tick
>> type m
[log] filter+sort run 2
[log] ProductGrid render Lamp|Map|Mug
>> By price
[log] filter+sort run 3
[log] ProductGrid render Map|Mug|Lamp
~~~

| الحدث | الحساب اتعاد؟ | ProductGrid اترسم؟ | ليه |
|---|---|---|---|
| أول render | أيوه | أيوه | مفيش حاجة محفوظة لسه |
| [[tick]] | لأ | لأ | الـ deps الـ ٣ زي ما هي، فـ [[visible]] نفس الـ array، و [[handleAdd]] نفس الدالة |
| كتبنا [[m]] | أيوه | أيوه | [[query]] اتغيرت. و Lamp فيها m |
| By price | أيوه | أيوه | [[sort]] اتغيرت: Map (20) ثم Mug (50) ثم Lamp (300) |

### من غير [[useCallback]]

شلنا الـ useCallback بس وسيبنا الـ useMemo، ودوسنا [[tick]] مرتين:

~~~text الـ Console
>> tick
[log] ProductGrid render Lamp|Map|Mug|Pen
>> tick
[log] ProductGrid render Lamp|Map|Mug|Pen
~~~

الحساب مش بيتعاد (useMemo لسه موجود)، بس [[ProductGrid]] بيترسم مع كل tick، لأن [[onAdd]] بقت دالة جديدة. prop واحدة اتغيرت تكفي إن الـ memo يعيد الرسم.

---

## ٧. يستاهل ولا لأ؟ قيس

قسنا الفلترة والترتيب من غير useMemo بـ [[performance.now()]] في Chrome headless، ٥ مرات لكل حجم (الأرقام بتختلف حسب الجهاز):

~~~text الناتج
20:    6.30ms  0.00ms  0.00ms  0.00ms  0.00ms
20000: 3.90ms  3.70ms  3.00ms  2.00ms  2.10ms
~~~

- أول مرة في الـ 20 كانت بطيئة لأن المتصفح بيجهّز [[localeCompare]] أول مرة. بعدها أقل من 0.1ms: useMemo مش هتفرق.
- الـ 20 ألف بياخدوا 2 لـ 4ms **في كل render**. docs React بتقول: لو الحساب بياخد 1ms أو أكتر، useMemo تستاهل.

> useMemo مبتسرّعش أول render، هي بتوفّر الـ renders اللي بعده. ومع React Compiler (درس في المستوى التالت) الـ memoization ده بيتعمل لوحده.

---

## الخلاصة

| | بيحفظ | بيتعاد لما | فايدته |
|---|---|---|---|
| [[useMemo(() => calc, deps)]] | نتيجة الحساب | dependency تتغير | حساب تقيل، أو مرجع ثابت لـ object أو array |
| [[useCallback(fn, deps)]] | الدالة نفسها | dependency تتغير | مرجع ثابت لدالة رايحة لـ [[memo]] أو لـ effect |
| [[memo(Component)]] | آخر render | prop تتغير بـ [[Object.is]] | يتخطى render الابن |

الاتنين للأداء بس: شيلهم والكود لازم يشتغل صح برضه.`,
          lines: [
            R`component صفحة بياخد من الأب prop اسمه [[products]] (كل المنتجات) و prop اسمه [[query]] (كلمة البحث). أي مرة الأب يبعت قيم جديدة، أو الـ state هنا تتغير، الدالة دي كلها بتتنادى تاني من أولها.`,
            R`state للترتيب، بادئة بـ [[name]]. الـ type [[ 'price' | 'name' ]] بيمنع إنك تكتب [[setSort('date')]] بالغلط. وكل [[setSort]] بقيمة مختلفة بتعمل re-render للصفحة.`,
            R`[[useMemo]] بتحفظ ناتج الحساب بين الـ renders: أول مرة بتشغّل الدالة وتفتكر الناتج، والمرات الجاية بترجّع نفس الناتج (نفس الـ array بنفس المرجع) من غير ما تحسب، طالما الـ dependencies زي ما هي.`,
            R`الدالة اللي بتحسب: بتبدأ من [[products]] اللي جاية من الأب. لازم تبقى دالة ([[() =>]]) عشان [[useMemo]] هي اللي تقرر تشغّلها إمتى، مش إنت.`,
            R`[[filter]] بتسيب المنتجات اللي اسمها فيه كلمة البحث. و [[toLowerCase]] على الناحيتين عشان «Mug» و «mug» يتطابقوا. والمهم إن [[filter]] بترجّع array **جديدة**، والأصلية زي ما هي.`,
            R`بترتّب الـ array الجديدة اللي طلعت من [[filter]]، حسب السعر لو [[sort]] بـ [[price]]، أو بالاسم بـ [[localeCompare]] (اللي بتعرف ترتّب الحروف صح). لو كنت عملت [[products.sort]] مباشرة كنت هتبوّظ الـ prop بتاع الأب، لأن [[sort]] بتعدّل في نفس الـ array.`,
            R`الـ dependency array: React بتقارن كل قيمة فيها بقيمتها في الـ render اللي فات بـ [[Object.is]]، ولو واحدة اتغيرت بس بتعيد الحساب. لو نسيت [[sort]] هنا، تغيير الترتيب مش هيبان، لأنك هتاخد الناتج القديم المحفوظ.`,
            R`قفلة [[useMemo(...)]]: الدالة الأول، وبعدها الـ deps.`,
            R`[[useCallback]] بترجّع **نفس الدالة** (نفس المرجع) في كل render طالما الـ deps متغيرتش، والـ [[[]]] الفاضية معناها «طول عمر الـ component». ده مهم عشان [[ProductGrid]] ملفوف في [[memo]]: لو [[handleAdd]] اتعملت جديدة كل render، [[memo]] هيشوف prop اتغير ويرسم تاني. ولو الدالة بتقرا state، لازم تحطها في الـ deps وإلا هتقرا قيمة قديمة.`,
            R`الصفحة بتبعت لـ [[ProductGrid]] الـ list المحفوظة والدالة الثابتة. و [[setSort]] نفسها React ضامنة إن مرجعها ثابت طول عمر الـ component، فمش محتاجة [[useCallback]]. وبكده لو الصفحة اترسمت لسبب تاني، الـ props التلاتة بنفس المراجع.`,
            R`قفلة [[ProductsPage]].`,
            R`[[memo]] بيلف الـ component: قبل ما React يرسمه، بيقارن كل prop بقيمته اللي فاتت بـ [[Object.is]]، ولو كلهم زي ما هم بيستخدم الرسمة القديمة. من غير الـ [[useMemo]] و [[useCallback]] اللي فوق، الـ [[memo]] ده ملوش لازمة، لأن array جديدة أو دالة جديدة كل مرة = prop «اتغير».`,
            R`بيرسم الـ [[Grid]] الحقيقي ويعدّي له الـ props زي ما هي. السطر ده مبيتنفذش خالص لما [[memo]] يقرر يتخطى الـ render.`,
            R`قفلة الدالة اللي جوه [[memo]]، وقفلة نداء [[memo(...)]] نفسه.`,
          ],
          sol: R`الأرقام بتختلف حسب الجهاز، بس هتلاقي حاجة زي: ٢٠ منتج أقل من [[0.1ms]]، و ٢٠ ألف منتج كذا ms (على جهازنا حوالي 5ms). القاعدة العملية من docs React: لو الحساب بياخد 1ms أو أكتر بشكل متكرر، useMemo تستاهل. تحت كده الـ memo نفسها (مقارنة الـ deps وحفظ النتيجة) تكاد تبقى بنفس التكلفة، والكود بقى أصعب في القراية.

جرّب كمان بـ CPU throttling 4x من تاب Performance، لأن جهاز المستخدم غالبًا أبطأ من جهازك. والغلطة الشائعة: تقيس في dev وتفتكرها نفس الإنتاج، أو تقيس أول مرة بس، لأن useMemo مبتسرّعش أول render، هي بتوفر الـ renders اللي بعده.`,
          solCode: R`console.time('filter')
const visible = products
  .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  .sort((a, b) => (sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name)))
console.timeEnd('filter')
// اعمل ٢٠ ألف منتج للتجربة:
const products = Array.from({ length: 20_000 }, (_, i) => ({ id: String(i), name: 'Product ' + i, price: i % 1000 }))`
        },
        {
          cmd: "React.memo",
          title: "memo و referential equality: ليه الـ memo بتاعك مش شغال",
          desc: R`[[memo(Component)]] بيخلي الكومبوننت يتخطى الـ render لو كل الـ props زي القديمة بالظبط ([[Object.is]] لكل prop). الأرقام والنصوص بتتقارن بالقيمة، بس الـ objects والـ arrays والدوال بالمرجع: [[{ color: 'red' }]] مكتوبة في الـ JSX بتبقى object جديد كل render، فالـ memo بيشوفها «اتغيرت» ويرسم.

عشان memo يشتغل، كل prop مش primitive لازم مرجعها يفضل ثابت: متعرّفة برا الـ component، أو [[useMemo]] و [[useCallback]]، أو جاية من state. ومع React Compiler ده بيحصل لوحده (الدرس الجاي).`,
          example: R`const MemoWithObject = memo(function MemoWithObject({ style }: { style: { color: string } }) {
  return <p style={style}>obj</p>
})
const MemoWithFn = memo(function MemoWithFn({ onPick }: { onPick: () => void }) {
  return <button onClick={onPick}>pick</button>
})
const RED = { color: 'red' }
export function Parent() {
  const [count, setCount] = useState(0)
  const onPick = useCallback(() => console.log('pick'), [])
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>count {count}</button>
      <MemoWithObject style={{ color: 'red' }} />
      <MemoWithObject style={RED} />
      <MemoWithFn onPick={onPick} />
      <MemoWithFn onPick={() => console.log('pick')} />
    </>
  )
}`,
          try: R`حط [[console.log]] في الاتنين، ودوس count. عد مين من الأربعة بيترسم. وبعدين افتح React DevTools > Profiler، اعمل Record ودوس، ودوس على أي component بيترسم: «Why did this render?» بتقول بالظبط أنهي prop اتغيرت (لازم تفعّل «Record why each component rendered» من الإعدادات).`,
          flag: "script",
          deep: {
            why: R`memo أشهر أداة أداء في React وأكتر واحدة بتتستخدم غلط: ناس بتلف component في memo وتبعتله [[onClick={() => ...}]]، فالـ memo بيقارن كل render ويلاقيها اتغيرت ويرسم برضه. يعني دفعت تمن المقارنة ومأخدتش حاجة. لازم تفهم الـ referential equality عشان تعرف ليه.`,
            how: R`[[memo(C)]] بيرجّع component جديد بيحتفظ بآخر props. في كل render للأب بيقارن كل prop بالقديمة بـ [[Object.is]] (shallow: مش بيدخل جوه الـ objects). لو كلها زي ما هي بيرجّع آخر ناتج من غير ما ينادي C. تقدر تبعت دالة مقارنة تانية [[memo(C, (prev, next) => ...)]] بس نادرًا ما ده فكرة كويسة.

في المثال: [[style={{ color: 'red' }}]] object جديد كل render فبيترسم. [[style={RED}]] ثابت لأنه متعرّف برا الـ component مرة واحدة، فبيتخطى. [[onPick]] من useCallback بـ [[[]]] نفس الدالة كل مرة، فبيتخطى. والـ arrow function في الـ JSX جديدة كل مرة، فبيترسم.

و [[children]] كمان prop: [[<Memoized><p>hi</p></Memoized>]] الـ [[<p>]] بيتعمل جديد كل render، فالـ memo مش هيشتغل. وأي context الـ component بيقراه بيعدّي الـ memo: لو قيمة الـ context اتغيرت بيرسم حتى لو الـ props زي ما هي.

memo بيستاهل لما: الكومبوننت تقيل فعلًا (list كبيرة، chart، محرر)، وبيعيد الرسم كتير بنفس الـ props، والـ props بسيطة أو تقدر تثبّتها. غير كده، المقارنة نفسها تكلفة، والكود بيبقى أصعب.`,
            when: R`بعد ما القياس (Profiler) يقول إن component معين بياخد وقت وبيترسم على الفاضي. وفي مشروع شغال بـ React Compiler، غالبًا مش هتكتب memo خالص.`,
            mistakes: R`memo على component بيستلم دالة arrow أو object أو array جديدة كل مرة. و memo على component صغير رخيص «احتياطي». و useCallback لدالة رايحة لـ [[<button>]] عادي (مش memo). و deep compare بـ [[JSON.stringify]] في دالة المقارنة: أبطأ من الـ render نفسه غالبًا. وتنسى إن الـ context بيعدّي memo. وسؤال انترفيو: «ليه component ملفوف في memo بيعيد الرسم؟» (prop مرجعها بيتغير، أو children، أو context، أو state جواه).`
          },
          teach: R`## الفكرة: memo بيقارن بالمرجع، مش بالشكل

المثال فيه component واحد بياخد object ([[MemoWithObject]]) وواحد بياخد دالة ([[MemoWithFn]])، الاتنين ملفوفين في [[memo]]، وكل واحد مرسوم مرتين: مرة بـ prop مرجعها ثابت، ومرة بـ prop بتتعمل جديدة كل render. نشوف مين الـ memo بتاعه بيشتغل.

اتشغّل في Vite 8.3 + React 19.3 (وضع التطوير) في Chrome headless، بالـ [[console.log]] اللي في الـ solCode، وضفنا prop اسمها [[tag]] لـ MemoWithFn عشان نعرف أنهي نسخة اللي اترسمت.

---

## ١. يعني إيه «زي القديمة»؟ [[Object.is]]

[[memo]] بيقارن كل prop بالقديمة بـ [[Object.is(a, b)]]. جرّبناها في Node:

~~~text Node
Object.is('same', 'same')                 true
Object.is(3, 3)                           true
Object.is({color:'red'}, {color:'red'})   false
Object.is(RED, RED)                       true
Object.is(() => 1, () => 1)               false
~~~

- النصوص والأرقام (primitives) بتتقارن بالقيمة.
- الـ objects والدوال بتتقارن بالمرجع: «هل ده نفس الـ object في الذاكرة؟». اتنين شكلهم واحد بس كل واحد اتعمل لوحده = مختلفين.

ده اللي اسمه **referential equality**.

---

## ٢. الـ components الملفوفة

~~~text المثال
const MemoWithObject = memo(function MemoWithObject({ style }: { style: { color: string } }) {
  return <p style={style}>obj</p>
})
~~~

- [[memo(...)]]: بياخد component ويرجّع component جديد بيفتكر آخر props. قبل أي render بيقارنهم، ولو كله زي ما هو بيرجّع آخر ناتج من غير ما ينادي الدالة.
- [[function MemoWithObject]]: دالة ليها اسم (مش arrow مجهولة)، عشان الاسم يظهر في React DevTools.
- [[{ style }: { style: { color: string } }]]: prop واحدة اسمها [[style]]، نوعها object فيه [[color]] نص.
- [[style={style}]]: الـ [[style]] في JSX بياخد object (مش نص CSS).

~~~text المثال
const MemoWithFn = memo(function MemoWithFn({ onPick }: { onPick: () => void }) {
  return <button onClick={onPick}>pick</button>
})
~~~

- [[() => void]]: نوع «دالة مبتاخدش حاجة ومبترجعش حاجة».

## ٣. الحاجات الثابتة

~~~text المثال
const RED = { color: 'red' }
~~~

متعرّف **برا** أي component، فبيتعمل مرة واحدة لما الملف يتحمّل، ومرجعه ثابت للأبد.

~~~text المثال
const onPick = useCallback(() => console.log('pick'), [])
~~~

- [[useCallback(fn, deps)]]: بيرجّع نفس الدالة في كل render طول ما الـ deps زي ما هي.
- [[[]]]: مفيش deps، فالدالة بتتعمل مرة واحدة وبتفضل هي هي.

## ٤. الأربع نسخ

~~~text المثال
<MemoWithObject style={{ color: 'red' }} />
<MemoWithObject style={RED} />
<MemoWithFn onPick={onPick} />
<MemoWithFn onPick={() => console.log('pick')} />
~~~

| السطر | الـ prop في كل render | الـ memo |
|---|---|---|
| [[style={{ color: 'red' }}]] | object جديد (القوس الخارجي للـ JSX، والداخلي object) | بيرسم |
| [[style={RED}]] | نفس الـ object | بيتخطى |
| [[onPick={onPick}]] | نفس الدالة من useCallback | بيتخطى |
| [[onPick={() => ...}]] | arrow جديدة | بيرسم |

---

## ٥. اللي حصل

~~~text الـ Console
render MemoWithObject inline
render MemoWithObject RED
render MemoWithFn useCallback
render MemoWithFn arrow
>> click count 0
render MemoWithObject inline
render MemoWithFn arrow
>> click count 1
render MemoWithObject inline
render MemoWithFn arrow
~~~

- أول ٤ سطور: الـ mount، كله بيترسم.
- مع كل دوسة: اتنين بس، اللي واخد object مكتوب في الـ JSX ([[inline]]) واللي واخد arrow. التانيين اتخطوا.
- [[style === RED ? 'RED' : 'inline']] في الـ solCode: بتقارن المرجع بـ [[===]] (زي Object.is هنا) عشان نعرف أنهي نسخة اللي بتطبع.

### نفس الكود بـ React Compiler

~~~text الـ Console (بالـ compiler)
>> click count 0
>> click count 1
~~~

ولا render: الـ compiler ثبّت الـ object والـ arrow لوحده (درس «React Compiler»).

---

## الخلاصة

- [[memo]] = مقارنة shallow لكل prop بـ [[Object.is]]، مش بيدخل جوه الـ objects.
- أي [[{...}]] أو [[[...]]] أو [[() => ...]] مكتوبة في الـ JSX = prop جديدة كل render = الـ memo بيرسم برضه.
- ثبّت المرجع: برا الـ component، أو [[useMemo]] / [[useCallback]]، أو state. أو سيب React Compiler يعملها.
- [[children]] prop برضه، و context بيعدّي الـ memo.`,
          lines: [
            R`[[memo]] بيلف الـ component فـ React تقارن الـ props الجديدة بالقديمة قبل ما ترسمه، ولو كلها نفس القيمة ([[Object.is]]) تتخطاه. الـ prop هنا object، وده اللي هيكشف المشكلة. والدالة ليها اسم عشان تظهر باسمها في React DevTools.`,
            R`بيحط الـ object كـ [[style]] على [[<p>]]. شكل الـ component نفسه مش مهم؛ المهم هل React هتعيد رسمه ولا لأ.`,
            R`قفلة الدالة وقفلة [[memo]].`,
            R`نفس الفكرة بس الـ prop دالة. الدوال في JavaScript objects برضه، فبتتقارن بالمرجع مش بالكود اللي جواها.`,
            R`بيدّي الدالة نفسها للزرار ([[onClick={onPick}]] مش [[onClick={onPick()}]])، فبتتنادى وقت الضغط بس مش وقت الرسم.`,
            R`قفلة الدالة وقفلة [[memo]] التاني.`,
            R`object متعرّف مرة واحدة برا أي component، فمرجعه ثابت للأبد: كل render بيبعت نفس الـ object بالظبط، فمقارنة [[memo]] تنجح.`,
            R`الأب اللي هنعيد رسمه بالزرار، ونشوف أنهي نسخة من الأربعة بتترسم معاه.`,
            R`state هدفها الوحيد إنها تتغير: كل [[setCount]] بتعيد تشغيل [[Parent]] من أولها، فأي object أو arrow مكتوبة جواها بتتعمل جديدة.`,
            R`[[useCallback]] بيرجّع نفس الدالة في كل render طالما الـ dependencies متغيرتش، والـ array هنا فاضية فمرجعها ثابت طول عمر الـ component. لو الدالة بتستخدم state أو props لازم تحطهم في الـ array، وإلا هتقرا قيم قديمة.`,
            R`بداية الـ JSX، وكل اللي جواه بيتحسب من جديد مع كل render للأب.`,
            R`Fragment بيلم الزرار والأربع نسخ من غير عنصر زيادة في الـ DOM.`,
            R`بيزوّد [[count]] بالـ updater، فـ [[Parent]] يعيد الرسم ونشوف مين تحته اترسم معاه (بالـ Profiler في React DevTools أو [[console.log]] جوه كل component).`,
            R`الأقواس الأولى معناها «JavaScript جوه JSX» والتانية object. الـ object ده بيتعمل جديد مع كل render للأب فمرجعه مختلف، و [[memo]] بيشوف prop اتغير ويرسم كل مرة؛ يعني الـ memo هنا شغال على الفاضي.`,
            R`نفس الـ object اللي برا الـ component في كل render، فـ [[Object.is]] بترجّع [[true]] والـ memo بيتخطى الرسم.`,
            R`الدالة اللي من [[useCallback]]، نفس المرجع كل render، فالـ memo بيتخطى.`,
            R`arrow مكتوبة جوه الـ JSX بتتعمل دالة جديدة مع كل render حتى لو الكود جواها هو هو، فالـ memo بيرسم كل مرة. ده أشهر سبب إن [[memo]] «مش شغال».`,
            R`قفلة الـ Fragment اللي لامم العناصر.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[Parent]].`,
          ],
          sol: R`مع كل دوسة count اتنين بس بيترسموا: [[MemoWithObject]] اللي واخد [[{{ color: 'red' }}]] مكتوب في الـ JSX، و [[MemoWithFn]] اللي واخد arrow function. التانيين (RED و onPick من useCallback) بيتخطوا.

في الـ Profiler، «Why did this render?» للأول بتقول «Props changed: (style)» وللتاني «Props changed: (onPick)»، ومع إن القيمة «هي هي» في عينك، المرجع جديد.

ولو شغّلت نفس الكود بـ React Compiler، الاتنين دول كمان هيتخطوا، لأن الـ compiler بيثبّت الـ object والـ arrow لوحده.`,
          solCode: R`const MemoWithObject = memo(function MemoWithObject({ style }: { style: { color: string } }) {
  console.log('render MemoWithObject', style === RED ? 'RED' : 'inline')
  return <p style={style}>obj</p>
})
const MemoWithFn = memo(function MemoWithFn({ onPick }: { onPick: () => void }) {
  console.log('render MemoWithFn')
  return <button onClick={onPick}>pick</button>
})
// بعد دوسة count:
// render MemoWithObject inline
// render MemoWithFn`
        },
        {
          cmd: "You Might Not Need an Effect",
          title: "أغلب الـ effects اللي بتكتبها ملهاش لازمة",
          desc: R`لو مفيش نظام برا React في الموضوع، غالبًا مش محتاج effect. تلات حالات بتتكرر: قيمة محسوبة من state (احسبها وقت الرسم)، وحاجة بتحصل بسبب ضغطة المستخدم (حطها في الـ handler)، و state لازم تتصفّر لما prop تتغير (استخدم [[key]]).

الـ effect بيشتغل بعد الرسم، فأي setState جواه معناها render زيادة، ولحظة الشاشة بتظهر فيها بقيمة قديمة. وكل effect زيادة مكان جديد للـ bugs.`,
          example: R`// غلط: state محسوبة و effect بيزامنها
const [visible, setVisible] = useState<Todo[]>([])
useEffect(() => setVisible(todos.filter(t => !t.done)), [todos])
// صح: احسبها وانت بترسم
const visibleTodos = todos.filter(t => !t.done)

// غلط: effect مستني state عشان يبعت الطلب
useEffect(() => { if (submitted) postOrder(cart) }, [submitted, cart])
// صح: ابعت في الـ handler نفسه، انت عارف السبب هناك
function handleBuy() { postOrder(cart) }

// غلط: effect يفضّي التعليق لما المستخدم يتغير
useEffect(() => setComment(''), [userId])
// صح: key جديد يعني component جديد بـ state فاضية
<Profile userId={userId} key={userId} />`,
          try: R`دوّر في أي مشروع عندك على [[useEffect]] جواه [[set]] بس ومفيش fetch ولا subscription. جرّب تشيله وتحسب القيمة وقت الرسم أو تنقله للـ handler.`,
          flag: "script",
          deep: {
            why: "الـ effect أداة للمزامنة مع حاجة برا React. لما تستخدمه كـ «لما X يتغير اعمل Y» جوه React نفسها، بتعمل سلسلة renders صعب تتتبعها، وبتلاقي الشاشة بتومض بقيم قديمة، والـ bug بيبقى «ساعات بيحصل».",
            how: R`الدورة في النسخة الغلط: render بـ visible القديمة، والشاشة تترسم بيها، وبعدين الـ effect يشتغل ويعمل setVisible، فـ render تاني بالصح. ولو فيه effect تاني معتمد على visible، سلسلة. النسخة الصح render واحد والقيمة صح من أوله.

الأحداث: لما الطلب يتبعت من effect مستني [[submitted]]، الكود بقى مش عارف ليه بيبعت. لو المستخدم رجع للصفحة والـ state لسه true، هيبعت تاني. في الـ handler انت عارف بالظبط إن المستخدم داس «اشتري»، فابعت هناك.

الـ reset بـ key: React بتعتبر [[<Profile key="1">]] و [[<Profile key="2">]] components مختلفين، فلما الـ key يتغير بتشيل القديم بكل الـ state اللي جواه وتعمل جديد. أنضف من effect بيصفّر كل state لوحدها.

وحالة كمان: لو الابن بيبلّغ الأب بتغيير، ناديه في نفس الـ handler اللي غيّر الـ state، مش في effect بيراقبها.

وفي مشروع حقيقي كان فيه hook للـ RTL فيه [[isRTL]] كـ state، و effect بيحدّثها من اللغة، وعداد [[forceUpdate]]، و [[setTimeout]] بـ 50ms «عشان نضمن كل الـ components تعيد الرسم». كل ده بدل سطر واحد محسوب: [[const isRTL = i18n.language === 'ar']]. الجزء الوحيد اللي محتاج effect فعلًا هو تغيير [[dir]] على عنصر [[<html>]]، لأنه برا React.`,
            when: "قبل ما تكتب أي effect اسأل: فيه نظام برا React؟ (شبكة، أو DOM برا الـ component، أو timer، أو مكتبة). لو لأ، غالبًا مكانه الـ render أو الـ handler.",
            mistakes: R`effects متسلسلة كل واحد بيعمل setState للي بعده. و «لما الصفحة تفتح» تعمل حاجة المفروض تحصل لما المستخدم يدوس. و [[setTimeout]] عشان «تجبر» render. و effect يزامن prop مع state.`
          },
          teach: R`## الفكرة: ٣ أزواج «غلط وصح»

المثال ٣ حالات، كل حالة فيها effect ملوش لازمة والبديل بتاعه. السطور حتت من components مش ملفات كاملة. عشان نشوف الفرق فعلًا، حطينا الحالة الأولى والتالتة في components حقيقية فيها [[console.log]] في الـ render، وشغّلناها في Vite 8.3 + React 19.2 (وضع التطوير، فكل سطر بيتكرر مرتين بسبب Strict Mode) في Chrome headless.

السؤال اللي بيفرز الحالات: **هل فيه حاجة برا React؟** (شبكة، أو DOM برا الـ component، أو timer، أو مكتبة.) لو لأ، غالبًا مش محتاج effect.

---

## ١. قيمة محسوبة

~~~text غلط
const [visible, setVisible] = useState<Todo[]>([])
useEffect(() => setVisible(todos.filter(t => !t.done)), [todos])
~~~

~~~text صح
const visibleTodos = todos.filter(t => !t.done)
~~~

- [[todos.filter(t => !t.done)]]: المهام اللي [[done]] بتاعها [[false]]. [[!]] بتقلب.
- في الغلط: state جديدة + effect كل شغلته ينسخ نتيجة الـ filter فيها كل ما [[todos]] يتغير.
- في الصح: [[const]] بيتحسب في كل render.

شغّلنا الاتنين جنب بعض على مهمتين (واحدة خلصانة)، وبعدين ضفنا مهمة:

~~~text الـ Console
effect version renders, visible = 0
derived version renders, visible = 1
effect version renders, visible = 1
>> add todo
effect version renders, visible = 1
derived version renders, visible = 2
effect version renders, visible = 2
~~~

(شلنا التكرار بتاع Strict Mode.) نسخة الـ effect اترسمت **مرتين** في كل مرة، والأولى بالرقم الغلط: [[0]] في الأول، و [[1]] بعد الإضافة والصح [[2]]. النسخة المحسوبة مرة واحدة بالرقم الصح.

---

## ٢. حاجة بسبب ضغطة

~~~text غلط
useEffect(() => { if (submitted) postOrder(cart) }, [submitted, cart])
~~~

~~~text صح
function handleBuy() { postOrder(cart) }
~~~

- في الغلط: الضغطة بتعمل [[setSubmitted(true)]]، والـ effect «مستني» يشوف [[submitted]] بقت true عشان يبعت. و [[postOrder]] هنا دالة افتراضية بتبعت الطلب للسيرفر.
- المشكلة: الـ effect مش عارف **ليه** [[submitted]] true. وهو كمان معتمد على [[cart]]: لو السلة اتغيرت و [[submitted]] لسه true، الطلب هيتبعت **تاني**.
- في الصح: [[handleBuy]] هو الـ [[onClick]] بتاع زرار «اشتري». بيتنادى مرة لكل ضغطة، وانت عارف السبب بالظبط.

القاعدة: لو الكود بيحصل **لأن المستخدم عمل حاجة**، مكانه الـ handler. لو بيحصل **لأن الـ component ظهر على الشاشة**، ده effect.

---

## ٣. تصفير state لما prop تتغير

~~~text غلط
useEffect(() => setComment(''), [userId])
~~~

~~~text صح
<Profile userId={userId} key={userId} />
~~~

[[Profile]] فيه خانة تعليق ([[comment]] state). لما تفتح بروفايل مستخدم تاني، المفروض الخانة تبقى فاضية.

- في الغلط: effect بيفضّيها كل ما [[userId]] يتغير.
- في الصح: [[key={userId}]] على الـ component نفسه. [[key]] مش بس للـ lists: React بتعتبر [[<Profile key={1}>]] و [[<Profile key={2}>]] **اتنين مختلفين**. فلما الـ key يتغير بتشيل القديم بكل الـ state اللي جواه وتعمل جديد من الصفر.

كتبنا [[hi]] في الخانة وبعدين بدّلنا لمستخدم 2:

~~~text الـ Console (effect)
>> switch to user 2
Profile(effect) user 2 comment = "hi"
Profile(effect) user 2 comment = ""
~~~

~~~text الـ Console (key)
>> switch to user 2
Profile(key) user 2 comment = ""
~~~

(من غير تكرار Strict Mode.) بالـ effect، بروفايل مستخدم 2 اترسم الأول **بتعليق مستخدم 1** ([[hi]])، وبعدين اتصلّح. بالـ key اترسم فاضي من أول مرة. وفي الحالتين الخانة في الآخر فاضية، الفرق في اللحظة اللي في النص وفي الـ render الزيادة.

---

## الخلاصة

| لو عايز... | متعملش | اعمل |
|---|---|---|
| قيمة من state أو props | state + effect بيعمل set | [[const x = ...]] وقت الرسم |
| حاجة لما المستخدم يدوس | effect مستني flag | في الـ handler |
| تصفّر state الـ component لما prop تتغير | effect بيعمل set لكل state | [[key={prop}]] |
| تتكلم مع حاجة برا React | | effect، ودي شغلته |`,
          lines: [
            R`الغلط: state زيادة بنخزن فيها نسخة مفلترة من [[todos]]. أي قيمة تقدر تحسبها من props أو state موجودين مش محتاجة state، لأن كده بقى عندك نسختين لازم يفضلوا متطابقين.`,
            R`effect كل شغلته ينسخ قيمة محسوبة. React بترسم الأول بالقايمة القديمة، وبعدين الـ effect يشتغل ويعمل [[setVisible]] فيبقى فيه render تاني: الشاشة بتعرض قيمة قديمة للحظة والشغل بيتعمل مرتين.`,
            R`الصح: [[const]] عادي بيتحسب جوه الـ render نفسه، فهو دايمًا من [[todos]] الحالية ومفيش render زيادة. لو الحساب تقيل فعلًا، لفّه في [[useMemo]].`,
            R`الغلط: effect بيبعت الطلب لما flag [[submitted]] يبقى true. المشكلة إنه مش عارف ليه اتغير: لو [[cart]] اتغيرت بعد الإرسال والـ flag لسه true، الطلب هيتبعت تاني.`,
            R`الصح: الإرسال نتيجة ضغطة، فمكانه الـ event handler نفسه. بيحصل مرة واحدة لحظة الضغط، من غير flag ولا effect.`,
            R`الغلط: بيصفّر التعليق لما [[userId]] يتغير. بس الـ effect بيشتغل بعد الرسم، فالشاشة بتظهر ببروفايل المستخدم الجديد والتعليق القديم للحظة، وبعدين render تاني.`,
            R`الصح: [[key]] بالـ [[userId]]. لما الـ key يتغير React بتعتبره component تاني خالص: ترمي القديم بكل الـ state بتاعته وتعمل واحد جديد بـ state فاضية، من غير ولا effect.`,
          ],
          sol: R`مفيش ناتج واحد هنا لأنه على الكود بتاعك، بس اللي المفروض تلاقيه: effects شكلها [[useEffect(() => setX(f(y)), [y])]]، وده حساب تحوّله لـ [[const x = f(y)]]. أو effect مستني flag زي submitted عشان يعمل حاجة، وده مكانه الـ handler. أو effect بيعمل reset لـ state لما prop تتغير، وده [[key]].

بعد الشيل: عدد الـ renders بيقل (افتح React DevTools > Profiler وقارن)، ومفيش لحظة بتبان فيها قيمة قديمة. اللي يفضل effect: fetch (أو أحسن React Query)، و subscriptions (WebSocket، و [[addEventListener]] على window)، و timers، ومزامنة حاجة برا React زي [[document.title]]. لو الـ effect فيه set بس وملوش cleanup ولا بيكلم حاجة برا، غالبًا ملوش لازمة.`,
          solCode: R`// قبل
const [fullName, setFullName] = useState('')
useEffect(() => setFullName(first + ' ' + last), [first, last])
// بعد
const fullName = first + ' ' + last`
        },
        {
          cmd: "stale closure",
          title: "الـ effect أو الـ interval شايف قيمة قديمة: ليه وإزاي تصلّحه؟",
          desc: R`كل render ليه نسخة خاصة بيه من الـ props والـ state والدوال (closure). الـ effect أو الـ handler اللي اتعمل في render معين شايف قيم الـ render ده بس. لو الـ effect اشتغل مرة ([[[]]]) وجواه [[setInterval]] بيقرا [[count]]، هيفضل شايف [[count]] بتاعة أول render (0) للأبد. الحل حسب الحالة: حط القيمة في الـ dependencies (والـ effect يتعاد)، أو استخدم الـ updater [[setCount(c => c + 1)]] فمش محتاج تقرا القيمة أصلًا، أو [[useEffectEvent]] (React 19.2) للجزء اللي محتاج أحدث قيمة من غير ما يعيد تشغيل الـ effect، أو ref.`,
          example: R`useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(id)
}, [])
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000)
  return () => clearInterval(id)
}, [])`,
          try: R`اكتب الاتنين في component وشوف الأول واقف عند 1 للأبد. وبعدين اشرح ليه [[eslint-disable-next-line react-hooks/exhaustive-deps]] على الأول كان هيخبّي الـ bug.`,
          flag: "script",
          deep: {
            why: "أشهر bug في الـ hooks، وبيختبر إنك فاهم إن الـ component دالة بتتنادى من الأول كل مرة، مش object عايش.",
            how: R`نقط أكتر: الـ linter [[exhaustive-deps]] موجود عشان يمنع ده، وتسكيته غالبًا غلط. و [[useEffectEvent]]: [[const onTick = useEffectEvent(() => log(count))]] دالة بتشوف أحدث قيم ومبتتحطش في الـ deps، للأجزاء اللي «event» جوه effect (زي analytics بالـ theme الحالي وانت فاتح اتصال بـ roomId). والـ objects والدوال في الـ deps بتتقارن بالمرجع فبتعمل loop (درس dependency array).`,
            when: R`«ليه العداد واقف عند 1؟»، و «إمتى تستخدم الـ updater function؟»، و «إيه اللي بيحصل لو شلت dependency عشان الـ effect بيشتغل كتير؟»، و «useEffectEvent بيحل إيه؟».`,
            mistakes: R`«React bug». و «هحط count في الـ deps» من غير ما تلاحظ إن الـ interval هيتعمل ويتلغي كل ثانية (شغال بس مش أنضف حل). و «useRef لكل حاجة» كأول حل.`
          },
          teach: R`## الفكرة: كل render ليه نسخته من [[count]]

المثال فيه effect-ين شبه بعض. الأول عداد واقف عند 1، والتاني شغال. جربناهم الاتنين في نفس الصفحة في Vite + React 19.3 في Chrome headless، والـ lint بـ oxlint 1.87 (الـ linter اللي مشروع Vite الجديد جاي بيه).

---

## ١. الأول: الـ bug

~~~text المثال
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(id)
}, [])
~~~

- [[setInterval(fn, 1000)]]: نادي [[fn]] كل 1000 millisecond (ثانية)، وبترجّع رقم [[id]] تقدر توقفه بيه.
- [[return () => clearInterval(id)]]: الـ cleanup، بيوقف الـ interval لما الـ component يتشال.
- [[[]]]: الـ effect ده بيشتغل **مرة واحدة** بعد أول render.

فين المشكلة؟ الدالة [[() => setCount(count + 1)]] اتعملت جوه أول render، و [[count]] في أول render كانت [[0]]. الدالة دي «قفلت» على القيمة دي (ده معنى closure: دالة فاكرة المتغيرات اللي كانت حواليها لما اتعملت). والـ effect مبيتعادش، فالـ interval فاضل بنفس الدالة القديمة للأبد:

| الثانية | [[count]] اللي الدالة شايفاها | اللي بيتنادى | النتيجة |
|---|---|---|---|
| ١ | 0 | [[setCount(0 + 1)]] | 1 |
| ٢ | 0 (لسه) | [[setCount(0 + 1)]] | 1 |
| ٣ | 0 | [[setCount(0 + 1)]] | 1 |

## ٢. التاني: الحل

~~~text المثال
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000)
  return () => clearInterval(id)
}, [])
~~~

الفرق كله في [[c => c + 1]]: ده updater. انت مش بتقول «خليها 1»، انت بتقول «خد آخر قيمة وزوّد واحد». React هي اللي بتدّي [[c]] القيمة الحالية وقت التنفيذ، فالدالة مش محتاجة تقرا [[count]] خالص، و [[[]]] هنا صح.

~~~text الناتج (Chrome، كل ثانية)
stale 1  fixed 2
stale 1  fixed 3
stale 1  fixed 4
stale 1  fixed 5
~~~

(fixed سابق بواحد لأننا بدأنا نقرا بعد ما الصفحة اتحملت بشوية.)

---

## ٣. الـ linter كان قال

~~~text الناتج (oxlint)
src/i/l6.tsx:5:43: error react-hooks(exhaustive-deps): React Hook useEffect has a missing dependency: 'count' help: Either include it or remove the dependency array.
~~~

[[exhaustive-deps]] بيدوّر على أي قيمة من الـ render مستخدمة جوه الـ effect ومش في الـ deps. لو كتبت فوق السطر [[// eslint-disable-next-line react-hooks/exhaustive-deps]] التحذير بيختفي (جربناها، oxlint بيحترم نفس التعليق)، **والـ bug بيفضل**. الأداة كانت بتشاور على المشكلة بالظبط.

---

## ٤. الحلول التانية وإمتى

| الحل | إمتى |
|---|---|
| updater [[setX(x => ...)]] | لما الحاجة الوحيدة اللي محتاجها القيمة القديمة للـ state نفسها (زي هنا) |
| [[count]] في الـ deps | شغال، بس الـ interval بيتلغي ويتعمل كل ثانية، مش أنضف حاجة |
| [[useEffectEvent]] (React 19.2) | جزء جوه الـ effect محتاج أحدث قيمة (زي analytics بالـ theme الحالي) ومينفعش يعيد تشغيل الـ effect |
| [[useRef]] | آخر حل: [[ref.current]] بيتقرا وقت التنفيذ، بس React مبتعرفش إنه اتغير |

---

## الخلاصة

- الـ component دالة بتتنادى من الأول كل render، وكل render ليه نسخة من الـ props والـ state.
- effect بـ [[[]]] شايف قيم أول render بس.
- الحل الأنضف هنا الـ updater، لأنه مش محتاج يقرا القيمة.
- تسكيت [[exhaustive-deps]] بيخبّي الـ bug مش بيصلّحه.`,
          lines: [
            R`الـ effect ده هيشتغل مرة واحدة بعد أول render بس، لأن الـ deps تحت فاضية. والدالة اللي جواه شايلة (closure) قيم أول render.`,
            R`كل ثانية [[setInterval]] بينادي الدالة دي. بس [[count]] اللي جواها هو اللي كان موجود في أول render (يعني 0) ومبيتحدّثش أبدًا، فكل مرة بتقول «خليها 0 + 1»: العداد بيوصل 1 ويقف هناك. ده الـ stale closure: دالة شايلة قيمة قديمة من render فات.`,
            R`الـ cleanup: React بينادي [[clearInterval]] لما الـ component يتشال، فالـ interval ميفضلش شغال وينادي [[setCount]] على component مش موجود.`,
            R`الـ deps فاضية، فالـ effect مش بيتعاد ومش بياخد [[count]] الجديد. الـ linter ([[react-hooks/exhaustive-deps]]) كان هيحذّرك إن [[count]] ناقصة. ولو ضفتها هيشتغل صح، بس الـ interval هيتلغي ويتعمل من جديد كل ثانية.`,
            R`الحل الصح: نفس الـ effect، بس من غير ما الدالة اللي جواه تحتاج [[count]] خالص.`,
            R`[[c => c + 1]] اسمها updater function: React بيناديها بآخر قيمة حقيقية للـ state وقت التحديث، مش القيمة اللي الـ closure شايلها. فالعداد بيزيد كل ثانية رغم إن الـ effect اتعمل مرة واحدة.`,
            R`نفس الـ cleanup: بيوقف الـ interval لما الـ component يتشال (وفي Strict Mode بيتنادى بين التشغيلتين وقت التطوير).`,
            R`الـ deps فاضية وده صح هنا، لأن الدالة جوه الـ effect مبتقراش أي قيمة من الـ render، فمفيش حاجة تبقى قديمة. والـ linter مش هيشتكي.`,
          ],
          sol: R`الأول بيعرض 1 ويقف: كل ثانية بيحط [[0 + 1]]. التاني بيعد 1، 2، 3. تسكيت الـ linter على الأول كان هيشيل التحذير بس والـ bug يفضل، لأن المشكلة إن الـ effect بيقرا قيمة من الـ render ومش معلن عنها. الإجابة في الانترفيو: «الـ closure بتاع أول render، والحل الـ updater لأنه مش محتاج يقرا القيمة».`
        },
        {
          cmd: "useLayoutEffect",
          title: "useEffect ولا useLayoutEffect؟",
          desc: R`الاتنين بيشتغلوا بعد ما React تعدّل الـ DOM، والفرق إمتى: [[useLayoutEffect]] بيشتغل قبل ما المتصفح يرسم الشاشة (sync)، و [[useEffect]] بعد الرسم. فلو محتاج تقيس عنصر وتغيّر حاجة على أساسه (مكان tooltip، أو ارتفاع textarea) قبل ما المستخدم يشوف، useLayoutEffect بيمنع الوميض: المستخدم مش هيشوف الـ tooltip في المكان الغلط لحظة. بس لأنه بيوقف الرسم، أي شغل تقيل فيه بيبطّأ الصفحة، فالقاعدة: useEffect دايمًا، و useLayoutEffect بس لقياس الـ layout وتعديله. وعلى السيرفر مبيشتغلش خالص.`,
          example: R`function Tooltip({ anchor, children }: { anchor: DOMRect; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(anchor.bottom)
  const { top: anchorTop, bottom: anchorBottom, left } = anchor
  useLayoutEffect(() => {
    const height = ref.current!.getBoundingClientRect().height
    const fitsBelow = anchorBottom + height <= window.innerHeight
    setTop(fitsBelow ? anchorBottom : anchorTop - height)
  }, [anchorTop, anchorBottom])
  return <div ref={ref} style={{ position: 'fixed', top, left }}>{children}</div>
}`,
          try: R`حط الـ Tooltip ده قريب من آخر الشاشة، وغيّر [[useLayoutEffect]] لـ [[useEffect]]، واعمل CPU throttling 6x: هتلاقي الـ tooltip بيظهر تحت لحظة وبعدين ينط فوق.`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم دورة render ثم commit ثم paint، وإن الأداة الأقوى مش دايمًا الأحسن.",
            how: R`الترتيب: render (حساب الـ JSX)، و commit (تعديل الـ DOM)، و useLayoutEffect (sync، والمتصفح لسه مرسمش)، و paint، و useEffect. أي setState جوه useLayoutEffect بيعمل render تاني sync قبل الـ paint، فالمستخدم بيشوف النتيجة النهائية بس. ومكتبات الـ positioning (Floating UI) بتستخدمه. وفي SSR بيطبع warning زمان (React 18) لأنه مبيشتغلش على السيرفر، و [[useInsertionEffect]] نوع تالت لمكتبات CSS-in-JS بس.`,
            when: R`«ليه الـ tooltip بيومض؟»، و «ترتيب الـ effects إيه؟»، و «useLayoutEffect في Next.js بيعمل إيه؟».`,
            mistakes: R`«useLayoutEffect أسرع فاستخدمه دايمًا» (هو بيوقف الرسم). وجلب بيانات جواه. ونسيان إنه مش بيشتغل على السيرفر. وتحط object زي [[DOMRect]] في الـ deps، فالـ effect يتعاد مع كل render لأن الأب بيبعت object جديد؛ حط الأرقام نفسها. وتصحح المكان في اتجاه واحد بس ([[if (...) setTop(...)]])، فلو العنصر اتحرك الـ tooltip يفضل في المكان القديم.`
          },
          teach: R`## الفكرة: نقيس قبل ما المستخدم يشوف

[[Tooltip]] بيظهر تحت العنصر اللي بيشاور عليه. لو مفيش مكان تحت (هيخرج برا الشاشة)، بيتنقل فوقه. عشان يعرف، لازم يتعمل الأول ويتقاس، وده اللي [[useLayoutEffect]] بيعمله قبل ما المتصفح يرسم.

جربناه في Vite + React 19.3 في Chrome headless: الشاشة ارتفاعها 600، والزرار تحت خالص (طرفه التحتاني عند 590)، والـ tooltip ٣ سطور. وسجّلنا مكان الـ tooltip في كل فريم بيترسم (بـ [[requestAnimationFrame]]، اللي بيتنادى مرة قبل رسم كل فريم).

---

## ١. الـ props والـ ref والـ state

~~~text المثال
function Tooltip({ anchor, children }: { anchor: DOMRect; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(anchor.bottom)
  const { top: anchorTop, bottom: anchorBottom, left } = anchor
~~~

- [[anchor: DOMRect]]: مكان العنصر اللي بيشاور عليه، من [[getBoundingClientRect()]]: فيه [[top]] و [[bottom]] و [[left]] بالبكسل من أول الشاشة.
- [[ref]]: عشان نوصل لـ div الـ tooltip نفسه ونقيسه (درس useRef).
- [[top]]: المكان الرأسي، ومبدئيًا [[anchor.bottom]] يعني تحت العنصر على طول. الـ [[useState]] بيقرا القيمة دي أول render بس، فالـ effect تحت هو اللي بيحسب المكان الصح كل مرة.
- [[const { top: anchorTop, bottom: anchorBottom, left } = anchor]]: بنطلّع الأرقام من الـ [[DOMRect]] في متغيرات (و [[top: anchorTop]] بيغيّر الاسم عشان ميتلخبطش مع الـ state [[top]]). ليه؟ عشان نحط **أرقام** في الـ deps مش الـ object: الأب غالبًا بينادي [[getBoundingClientRect()]] في كل render، وده بيرجّع object جديد كل مرة حتى لو العنصر مكانه زي ما هو، فلو الـ deps فيها [[anchor]] نفسه كان الـ effect هيتعاد مع كل render. الأرقام بتتقارن بقيمتها، فالـ effect بيتعاد بس لو العنصر اتحرك فعلًا.

## ٢. القياس

~~~text المثال
  useLayoutEffect(() => {
    const height = ref.current!.getBoundingClientRect().height
    const fitsBelow = anchorBottom + height <= window.innerHeight
    setTop(fitsBelow ? anchorBottom : anchorTop - height)
  }, [anchorTop, anchorBottom])
~~~

- [[ref.current!]]: الـ div، و [[!]] لأننا متأكدين إنه اترسم (الـ effect بيشتغل بعد تعديل الـ DOM).
- [[.height]]: ارتفاع الـ tooltip الحقيقي بعد ما اترسم بالنص بتاعه.
- [[window.innerHeight]]: ارتفاع الشاشة الظاهرة.
- [[fitsBelow]]: هل تحت العنصر + ارتفاع الـ tooltip لسه جوه الشاشة؟
- [[setTop(...)]]: لو فيه مكان تحت حطه تحت ([[anchorBottom]])، غير كده فوق ([[anchorTop - height]]). بنحدد المكان **في الحالتين** كل مرة: لو كتبنا [[setTop]] للحالة اللي فوق بس، والعنصر اتحرك بعد كده لمكان فيه مساحة تحت، الـ tooltip هيفضل في المكان القديم. ولو القيمة الجديدة هي نفس القديمة، React مبيعملش render تاني.
- الـ deps فيها [[anchorTop]] و [[anchorBottom]]: الـ effect بيتعاد لما العنصر يتحرك لفوق أو لتحت بس.

## ٣. الرسم

~~~text المثال
  return <div ref={ref} style={{ position: 'fixed', top, left }}>{children}</div>
}
~~~

[[position: 'fixed']] يعني [[top]] و [[left]] محسوبين من الشاشة نفسها، زي أرقام [[DOMRect]] بالظبط. و [[top]] لوحدها اختصار [[top: top]] (الـ state)، و [[left]] اختصار [[left: left]] (اللي طلّعناه من [[anchor]]).

---

## ٤. الترتيب: إمتى كل حاجة بتشتغل

| الخطوة | اللي بيحصل |
|---|---|
| ١. render | React تنادي [[Tooltip]] وتحسب الـ JSX ([[top]] = تحت) |
| ٢. commit | تعدّل الـ DOM |
| ٣. [[useLayoutEffect]] | sync، والمتصفح **لسه مرسمش**. لو فيه [[setTop]] هنا، React تعمل render تاني على طول |
| ٤. paint | المتصفح يرسم الشاشة |
| ٥. [[useEffect]] | بعد الرسم |

## ٥. الناتج: مكان الـ tooltip في كل فريم

~~~text الناتج (Chrome، الشاشة 600)
useEffect       [590, 497, 497, 497, ...]
useLayoutEffect [497, 497, 497, 497, ...]

CPU throttling 6x:
useEffect       [590, 590, 497, 497, ...]
useLayoutEffect [497, 497, 497, ...]
~~~

- [[590]] = تحت الزرار، يعني الـ tooltip ظاهر ومقصوص من آخر الشاشة.
- [[497]] = فوق الزرار (طرفه فوق عند 590 ناقص ارتفاع الـ tooltip). الفرق 93 هو ارتفاع الـ tooltip + ارتفاع الزرار.
- بـ [[useEffect]]: أول فريم اترسم والـ tooltip تحت، وبعدين نط فوق. ومع CPU أبطأ ٦ مرات (زي موبايل ضعيف) فضل تحت فريمين. ده الوميض.
- بـ [[useLayoutEffect]]: من أول فريم فوق. التصحيح حصل قبل أي رسم.
- ونفس النتيجة لما فتحناه بدوسة على الزرار.

---

## ٦. ليه مش [[useLayoutEffect]] دايمًا؟

لأنه بيوقف الرسم لحد ما يخلص. أي شغل تقيل فيه (أو جلب بيانات) الشاشة كلها بتستناه. ومبيشتغلش على السيرفر خالص في SSR. عشان كده القاعدة: [[useEffect]] دايمًا، و [[useLayoutEffect]] بس لما تقيس الـ layout وتعدّل عليه قبل ما المستخدم يشوف. ومكتبات الـ positioning زي Floating UI بتستخدمه لنفس السبب.

---

## الخلاصة

- الاتنين بعد تعديل الـ DOM. [[useLayoutEffect]] قبل الرسم، و [[useEffect]] بعده.
- قياس وتعديل مكان أو حجم = [[useLayoutEffect]]، فمفيش وميض.
- أي حاجة تانية = [[useEffect]].`,
          lines: [
            R`tooltip بياخد [[anchor]]، وده مكان ومقاس العنصر اللي بيشاور عليه (نتيجة [[getBoundingClientRect()]])، و [[children]] المحتوى اللي جواه.`,
            R`ref عشان نقيس ارتفاع الـ tooltip نفسه بعد ما يترسم في الـ DOM، لأن الارتفاع بيعتمد على المحتوى ومنقدرش نعرفه قبل الرسم.`,
            R`مكان الـ tooltip الرأسي، وبيبدأ تحت العنصر مباشرة ([[anchor.bottom]]). الـ [[useState]] بيقرا القيمة دي أول render بس، فالـ effect تحت هو اللي بيحسب المكان الصح كل ما العنصر يتحرك.`,
            R`بنطلّع الأرقام من الـ [[DOMRect]] في متغيرات ([[top: anchorTop]] بيغيّر الاسم عشان ميتلخبطش مع الـ state [[top]]). ليه؟ عشان نحط أرقام في الـ deps مش الـ object: الأب غالبًا بينادي [[getBoundingClientRect()]] في كل render وده بيرجّع object جديد كل مرة، فالـ effect كان هيتعاد مع كل render حتى لو العنصر مكانه زي ما هو.`,
            R`[[useLayoutEffect]] بيشتغل بعد ما React يحدّث الـ DOM وقبل ما المتصفح يرسم الشاشة. فلو غيّرنا الـ state جواه، الـ render الجديد بيحصل قبل ما المستخدم يشوف أي حاجة. مع [[useEffect]] كان المستخدم هيشوف الـ tooltip تحت لحظة وبعدين ينط فوق (وميض).`,
            R`بيقيس ارتفاع الـ tooltip الحقيقي. [[!]] بيقول لـ TypeScript إن [[current]] مش [[null]]، وده صح هنا لأن React بيربط الـ ref بالعنصر قبل ما الـ layout effect يشتغل.`,
            R`هل فيه مكان تحت؟ لو طرف العنصر التحتاني + ارتفاع الـ tooltip لسه أقل من أو يساوي [[window.innerHeight]] (ارتفاع الجزء الظاهر من الشاشة)، يبقى الـ tooltip هيظهر كله تحت.`,
            R`بنحدد المكان في الحالتين كل مرة: تحت العنصر لو فيه مكان، غير كده فوقه ([[anchorTop - height]]). لو كنا بنكتب [[setTop]] للحالة اللي فوق بس، والعنصر اتحرك بعد كده لمكان فيه مساحة تحت، الـ tooltip كان هيفضل فوق في المكان القديم. ولو القيمة نفس القديمة React مبيعملش render تاني، ولو اتغيرت الـ render ده بيحصل قبل الرسم فمفيش وميض.`,
            R`الـ deps أرقام مش object، فبتتقارن بقيمتها: الـ effect بيتعاد بس لما العنصر يتحرك لفوق أو لتحت فعلًا، مش مع كل render للأب.`,
            R`الـ tooltip بـ [[position: 'fixed']]، يعني مكانه بالنسبة للشاشة نفسها، وده نفس النظام اللي [[getBoundingClientRect()]] بيرجّع بيه الأرقام. و [[top]] جاي من الـ state، و [[left]] اختصار [[left: left]] من العنصر. والـ [[ref]] عليه عشان القياس اللي فوق.`,
            R`قفلة [[Tooltip]].`,
          ],
          sol: R`بـ useEffect والـ throttling: فريم أو اتنين الـ tooltip تحت العنصر ومقصوص من الشاشة، وبعدين ينط فوق. بـ useLayoutEffect: بيظهر فوق على طول. الإجابة: «useLayoutEffect بيشتغل بعد تعديل الـ DOM وقبل الـ paint، فالتصحيح بيبان في نفس الفريم».`
        }
      ]
    }
]);
