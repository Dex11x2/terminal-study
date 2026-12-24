// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "تصميم الـ state: أقل حاجة، وفي المكان الصح",
      l: 1,
      n: "القارئ ياخد تصميم ويقسّمه، ويطلّع أقل state، ويحط كل واحدة عند صاحبها، ويبني من ده لعبة وصفحة كاملة.",
      items: [
        {
          cmd: "lifting state up",
          title: "اتنين components محتاجين نفس القيمة",
          desc: R`لو component محتاج state، و component تاني جنبه محتاج نفس القيمة، ارفع الـ state لأقرب أب مشترك. الأب يملك القيمة ويبعتها للاتنين props، ويبعت دالة التغيير للي بيعدّل.

كده فيه مصدر حقيقة واحد، والاتنين دايمًا متفقين. البيانات بتنزل كـ props، والتغييرات بتطلع كـ callbacks.`,
          example: R`const FilterBar = ({ query, onQueryChange }: { query: string; onQueryChange: (q: string) => void }) =>
  <input value={query} onChange={e => onQueryChange(e.target.value)} placeholder="Search" />
function ProductList({ query }: { query: string }) {
  const visible = PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  return <ul>{visible.map(p => <li key={p.id}>{p.name}</li>)}</ul>
}
export default function Shop() {
  const [query, setQuery] = useState('')
  return (
    <main>
      <FilterBar query={query} onQueryChange={setQuery} />
      <ProductList query={query} />
    </main>
  )
}`,
          try: R`عرّف [[PRODUCTS]] كـ array فيها ٥ منتجات بـ id و name. بعدين جرّب تحط [[useState]] جوه FilterBar بدل Shop، وشوف إن ProductList مبقاش يعرف حاجة.`,
          flag: "script",
          deep: {
            why: "الإخوات مبيكلموش بعض في React. البيانات بتمشي في اتجاه واحد من فوق لتحت. فلو اتنين محتاجين نفس القيمة، لازم تبقى عند حد فوقهم الاتنين. ولو كل واحد عمل نسخة لنفسه، هيختلفوا أول ما واحد يتغير.",
            how: R`الخطوات: شيل الـ state من الابن، وحطها في الأب، وابعت القيمة للابن كـ prop، وابعت دالة يناديها لما عايز يغيّر. كده الابن بقى «controlled» من الأب، زي الـ input بالظبط.

تختار الأب إزاي؟ شوف كل الـ components اللي بتقرا القيمة، وأقرب أب مشترك ليهم هو المكان. متطلعش أعلى من كده من غير سبب.

والعكس مهم كمان (state colocation): لو قيمة component واحد بس اللي بيستخدمها، خليها عنده. كل state في أب عالي معناها إن تغييرها بيعمل render لكل اللي تحته. dropdown مفتوح ولا لأ مكانه جوه الـ dropdown، مش في App.

ولما الأب المشترك يبقى بعيد أوي والقيمة بتعدّي على مستويات كتير مبتستخدمهاش (prop drilling)، الحلول بالترتيب: composition (تبعت JSX جاهز)، وبعدين context، وبعدين store زي Zustand. كلهم في المستوى التاني.`,
            when: "فلتر وجدول، أو تابات ومحتوى، أو فورم من كذا خطوة، أو أي حتتين في الشاشة لازم يفضلوا متزامنين.",
            mistakes: R`نسختين من نفس القيمة في مكانين، و [[useEffect]] بيحاول يزامنهم: هيفضلوا يتلخبطوا. وترفع كل حاجة لـ store عام «احتياطي» فكل تغيير صغير يعيد رسم نص التطبيق. والتسمية: الـ prop اسمها [[onQueryChange]] (حدث حصل)، مش [[setQuery]]، عشان الابن ميعرفش الأب بيخزّن إزاي.`
          },
          teach: R`## الفكرة: الخانة والـ list إخوات، والقيمة عند الأب

[[FilterBar]] فيه خانة بحث، و [[ProductList]] بيعرض المنتجات اللي اسمها فيه الكلمة. الاتنين محتاجين نفس الكلمة، فهي عند أبوهم [[Shop]]. استخدمنا [[PRODUCTS]] اللي في الـ solCode (٥ منتجات)، واتشغّل في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. [[FilterBar]]: من غير state

~~~text Shop.tsx
const FilterBar = ({ query, onQueryChange }: { query: string; onQueryChange: (q: string) => void }) =>
  <input value={query} onChange={e => onQueryChange(e.target.value)} placeholder="Search" />
~~~

- الـ component هنا arrow function متخزنة في [[const]] بدل [[function]]. نفس الحاجة. والـ JSX بعد [[=>]] على طول من غير [[return]] ولا [[{ }]]، لأن الـ arrow اللي جسمها expression واحد بترجّعه لوحدها.
- [[query]]: القيمة جاية من الأب، مش من [[useState]] هنا.
- [[onQueryChange]]: دالة الأب. الخانة مش بتغيّر حاجة بنفسها، بتبلّغ بس: «المستخدم كتب كذا».
- [[placeholder]]: النص الرمادي اللي بيظهر والخانة فاضية.

يعني [[FilterBar]] controlled من الأب، زي ما الـ [[<input>]] controlled من الـ state.

## ٢. [[ProductList]]

~~~text Shop.tsx
function ProductList({ query }: { query: string }) {
  const visible = PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  return <ul>{visible.map(p => <li key={p.id}>{p.name}</li>)}</ul>
}
~~~

من جوه لبرة في سطر الـ [[filter]]:

1. [[p.name.toLowerCase()]]: اسم المنتج بحروف صغيرة ([[Phone]] تبقى [[phone]]).
2. [[query.toLowerCase()]]: كلمة البحث بحروف صغيرة.
3. [[.includes(...)]]: الاسم فيه الكلمة؟ فالبحث مش بيفرق بين كبير وصغير.
4. [[PRODUCTS.filter(...)]]: array جديدة باللي الشرط صح ليهم بس.

و [[visible]] بيتحسب وقت الرسم، مش state (درس derived state الجاي). وبعدين [[map]] لـ [[<li>]] بـ [[key={p.id}]].

## ٣. [[Shop]]: صاحب الـ state

~~~text Shop.tsx
export default function Shop() {
  const [query, setQuery] = useState('')
  return (
    <main>
      <FilterBar query={query} onQueryChange={setQuery} />
      <ProductList query={query} />
    </main>
  )
}
~~~

- [[query]] هنا بس، مرة واحدة.
- الخانة بتاخد القيمة و [[setQuery]] كـ [[onQueryChange]]. يعني لما الخانة تنادي [[onQueryChange('ph')]]، ده فعليًا [[setQuery('ph')]].
- الـ list بتاخد نفس القيمة.

### مع كل حرف

1. [[FilterBar]] بينادي [[onQueryChange('p')]].
2. [[Shop]] بيعمل render بـ [[query = 'p']].
3. الاتنين بيترسموا تاني بنفس القيمة الجديدة. مستحيل يختلفوا.

---

## ٤. اللي حصل

~~~text الناتج (Chrome)
initial      ["Laptop","Phone","Headphones","Keyboard","Mouse"]
typed "ph"   ["Phone","Headphones"]
typed "PH"   ["Phone","Headphones"]
cleared      ["Laptop","Phone","Headphones","Keyboard","Mouse"]
~~~

[[PH]] بحروف كبيرة طلّعت نفس النتيجة بسبب [[toLowerCase]] في الناحيتين.

## ٥. تجربة «جرّب»: الـ state جوه الخانة

بدّلنا [[FilterBar]] بـ [[FilterBarAlone]] (اللي في الـ solCode، فيه [[useState]] خاص بيه):

~~~text الناتج (Chrome)
initial      ["Laptop","Phone","Headphones","Keyboard","Mouse"]
typed "ph"   ["Laptop","Phone","Headphones","Keyboard","Mouse"]
~~~

الكتابة شغالة في الخانة، بس الـ list مش حاسة. [[query]] بتاعة الخانة محبوسة جواها، و [[ProductList]] لسه بياخد [[query]] بتاعة [[Shop]] اللي فضلت فاضية. ومفيش طريقة في React إن أخ يكلم أخوه مباشرة.

---

## الخلاصة

| الدور | مين | بياخد إيه |
|---|---|---|
| صاحب الـ state | أقرب أب مشترك ([[Shop]]) | [[useState]] |
| اللي بيعرض | [[ProductList]] | القيمة كـ prop |
| اللي بيغيّر | [[FilterBar]] | القيمة + دالة يبلّغ بيها ([[onQueryChange]]) |

البيانات بتنزل كـ props، والتغييرات بتطلع كـ callbacks.`,
          lines: [
            R`[[FilterBar]] مبقاش عنده state: بياخد القيمة ([[query]]) ودالة التغيير ([[onQueryChange]]) من الأب. كده القيمة في مكان واحد بس، والابن بيعرض ويبلّغ.`,
            R`الخانة بتعرض [[query]] اللي جاية من الأب، ومع كل حرف بتنادي [[onQueryChange]] بالنص الجديد. الأب يغيّر الـ state، فيرسم تاني ويبعت القيمة الجديدة للاتنين.`,
            R`[[ProductList]] بياخد نفس [[query]] كـ prop عشان يفلتر بيها. وده سبب إن الـ state طلعت للأب: الأخين محتاجين نفس القيمة.`,
            R`بيفلتر المنتجات وقت الرسم: الاسم فيه كلمة البحث ولا لأ، و [[toLowerCase]] على الناحيتين عشان «Shoe» و «shoe» يتطابقوا. القيمة محسوبة مش state، فبتتحدّث لوحدها مع [[query]].`,
            R`بيعرض المنتجات اللي فضلت، كل واحد في [[li]] بـ [[key={p.id}]] ثابت، عشان React تعرف مين اتشال ومين فضل لما الفلتر يتغير.`,
            R`قفلة [[ProductList]].`,
            R`[[Shop]] هو الأب المشترك لـ [[FilterBar]] و [[ProductList]]: أقرب component فوق الاتنين، فهو المكان الطبيعي للـ state.`,
            R`[[Shop]] صاحب كلمة البحث. لما تتغير، [[Shop]] بيعيد الرسم ومعاه الابنين بالقيمة الجديدة.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`عنصر واحد يلم الابنين، لأن الـ component لازم يرجّع عنصر واحد من بره.`,
            R`بيبعت القيمة للخانة، وبيبعت [[setQuery]] نفسها كدالة التغيير (من غير [[()]]، عشان تتنادى لما الخانة تتغير مش دلوقتي).`,
            R`وبيبعت نفس القيمة للقايمة. فالخانة والقايمة مستحيل يختلفوا، لأن الاتنين بيقروا من نفس الـ state.`,
            R`قفلة الـ [[main]]: الابنين جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[Shop]].`,
          ],
          sol: R`بالنسخة الصح لو كتبت [[ph]] هتفضل Phone و Headphones بس، وأول ما تمسح يرجع الخمسة. Shop هو اللي شايل [[query]] وبيوزعها: FilterBar ياخدها ويبلّغ بالتغيير، و ProductList ياخدها ويفلتر.

لما تنقل الـ state جوه FilterBar الكتابة بتشتغل عادي، بس ProductList بيعرض الخمسة دايمًا مهما كتبت، لأن القيمة بقت محبوسة جوه FilterBar ومفيش طريق توصل منه لأخوه. الـ data في React بتنزل من الأب للابن بس، فأي قيمة محتاجها اتنين لازم تطلع لأقرب أب مشترك.`,
          solCode: R`const PRODUCTS = [
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Phone' },
  { id: 3, name: 'Headphones' },
  { id: 4, name: 'Keyboard' },
  { id: 5, name: 'Mouse' },
]
// النسخة الغلط: الـ state جوه FilterBar
function FilterBarAlone() {
  const [query, setQuery] = useState('')
  return <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" />
}`
        },
        {
          cmd: "derived state",
          title: "متخزنش في الـ state حاجة تقدر تحسبها",
          desc: R`لو قيمة تقدر تحسبها من props أو state موجودة، احسبها وقت الرسم ومتحطهاش في state تانية: [[fullName]] من الاسم الأول والأخير، و [[total]] من عناصر السلة، والـ list المفلترة من الـ list والبحث.

كل state زيادة لازم تفضل متزامنة مع الأصل، ودي من أشهر مصادر الـ bugs: تعدّل الأصل وتنسى النسخة. والحساب وقت الرسم رخيص، ولو تقيل فعلًا فيه [[useMemo]].`,
          example: R`type Item = { price: number; qty: number }
function Cart({ items }: { items: Item[] }) {
  const [coupon, setCoupon] = useState('')
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const discount = coupon === 'SAVE10' ? subtotal * 0.1 : 0
  const total = subtotal - discount
  return (
    <div>
      <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon" />
      <p>Total: {total.toFixed(2)}</p>
    </div>
  )
}`,
          try: R`اكتبها بالطريقة الغلط: [[const [total, setTotal] = useState(0)]] و [[useEffect(() => setTotal(...), [items, coupon])]]. حط [[console.log]] في الـ render وشوف إنه بقى بيترسم مرتين، والمرة الأولى بالقيمة القديمة.`,
          flag: "script",
          deep: {
            why: "state زيادة معناها مكانين للحقيقة. أول ما حد يغيّر items وينسى يحدّث total، الشاشة تكدب. لما total محسوب، مستحيل يبقى غلط، لأنه بيتحسب من جديد في كل render.",
            how: R`الـ component بيتنادى من الأول مع كل render، فأي [[const]] جواه بيتحسب من أحدث props و state. مفيش حاجة تتزامن.

الطريقة الغلط (state و useEffect بيحدّثها) بتعمل كده: render بـ total القديم، والشاشة تترسم بيه، وبعدين الـ effect يشتغل ويعمل setTotal، فـ render تاني بالقيمة الصح. يعني render زيادة، ولحظة المستخدم ممكن يشوف فيها رقم غلط، وكود أكتر.

نفس الفكرة في حاجة بتتكرر كتير: متخزنش العنصر المختار نفسه ([[selectedProduct]]) لو الـ list ممكن تتحدث. خزّن [[selectedId]] واحسب العنصر: [[products.find(p => p.id === selectedId)]]. لو خزّنت الـ object، والـ list اتحدثت من السيرفر، هتفضل ماسك نسخة قديمة.

ولو الحساب تقيل فعلًا (آلاف العناصر مع sort)، [[useMemo]] بيحفظ النتيجة لحد ما المدخلات تتغير. بس ده تحسين أداء، مش سبب تحطها في state.`,
            when: "أي قيمة معتمدة بالكامل على قيم تانية: مجاميع، وفلاتر، وعدادات، و [[isValid]] للفورم، و [[isEmpty]].",
            mistakes: R`[[useEffect]] كل شغلته setState لقيمة محسوبة. وتخزين الـ object المختار بدل الـ id. و state اسمها [[isEmpty]] جنب [[items]]. وتنسخ prop في state ([[useState(props.items)]]) فتفضل على القيمة الأولى للأبد.`
          },
          teach: R`## الفكرة: state واحدة، و ٣ أرقام محسوبة

[[Cart]] بيعرض إجمالي السلة بعد الخصم. فيه قيمة واحدة بس بتتغير من جوه الـ component: الكوبون اللي المستخدم بيكتبه. الباقي (المجموع، والخصم، والإجمالي) كله محسوب. وعشان نقارن، كتبنا كمان النسخة الغلط اللي في «جرّب» وشغّلنا الاتنين بنفس الخطوات في Vite 8.3 + React 19.2 (وضع التطوير) في Chrome headless.

---

## ١. الـ props والـ state

~~~text Cart.tsx
type Item = { price: number; qty: number }
function Cart({ items }: { items: Item[] }) {
  const [coupon, setCoupon] = useState('')
~~~

- [[items]]: جاية من الأب. كل عنصر سعره ([[price]]) وعدده ([[qty]]، اختصار quantity).
- [[coupon]]: الـ state الوحيدة، لأنها الحاجة الوحيدة اللي مش ممكن تتحسب من حاجة تانية.

## ٢. الحسابات

~~~text Cart.tsx
const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
const discount = coupon === 'SAVE10' ? subtotal * 0.1 : 0
const total = subtotal - discount
~~~

### [[reduce]]

[[items.reduce(fn, 0)]] بتلف على العناصر وتجمّعهم في قيمة واحدة. [[0]] قيمة البداية، والدالة بتاخد اللي اتجمع لحد دلوقتي ([[sum]]) والعنصر الحالي ([[i]])، وترجّع المجموع الجديد. لسلة فيها عنصر واحد [[{ price: 10, qty: 2 }]]:

| الخطوة | [[sum]] | [[i.price * i.qty]] | الراجع |
|---|---|---|---|
| البداية | 0 | | |
| العنصر الأول | 0 | 10 × 2 = 20 | 20 |

### الخصم والإجمالي

- [[coupon === 'SAVE10' ? subtotal * 0.1 : 0]]: لو الكوبون صح، الخصم ١٠٪ ([[0.1]])، غير كده صفر.
- [[subtotal - discount]]: الإجمالي.

التلاتة [[const]]: بيتحسبوا من الأول في **كل** render من أحدث [[items]] و [[coupon]]. مفيش حاجة محتاجة «تتحدّث».

## ٣. العرض

~~~text Cart.tsx
<input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon" />
<p>Total: {total.toFixed(2)}</p>
~~~

[[toFixed(2)]]: رقمين بعد العلامة العشرية كنص، فـ [[27]] تبقى [[27.00]].

---

## ٤. اللي حصل: الصح

بدأنا بعنصر واحد (20)، ضفنا عنصر بـ 10، وكتبنا [[SAVE10]]. وحطينا [[console.log('render good', total)]] في الـ component:

~~~text الـ Console (الصح)
render good 20
render good 20
>> add item
render good 30
render good 30
>> coupon SAVE10
render good 27
render good 27
~~~

كل تغيير = render واحد بالرقم الصح على طول. (كل سطر متكرر مرتين لأن [[<StrictMode>]] في التطوير بينادي الـ component مرتين، درس useState.) و 27 = 30 - 3.

## ٥. اللي حصل: الغلط

~~~text CartBad.tsx
const [total, setTotal] = useState(0)
useEffect(() => {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  setTotal(subtotal - (coupon === 'SAVE10' ? subtotal * 0.1 : 0))
}, [items, coupon])
~~~

[[useEffect]] (درسه في القسم الجاي) بيشغّل الدالة **بعد** ما الشاشة تترسم، كل ما [[items]] أو [[coupon]] يتغيروا.

~~~text الـ Console (الغلط)
render bad 0
render bad 0
render bad 20
render bad 20
>> add item
render bad 20
render bad 20
render bad 30
render bad 30
>> coupon SAVE10
render bad 30
render bad 30
render bad 27
render bad 27
~~~

كل تغيير بقى render **اتنين**، والأول بالرقم القديم:

1. [[items]] اتغيرت، فـ render. [[total]] لسه 20، والشاشة اترسمت بـ 20.
2. بعد الرسم الـ effect اشتغل وعمل [[setTotal(30)]].
3. render تاني بـ 30.

يعني فيه لحظة الشاشة بتقول 20 والسلة فيها 30. والأول خالص بيقول [[0]]. والكود أطول.

---

## الخلاصة

| | محسوب ([[const]]) | state + effect |
|---|---|---|
| renders لكل تغيير | 1 | 2 |
| الرقم في أول render | صح | قديم |
| ممكن يبقى مش متزامن | لأ | لو حد نسي dependency |

> السؤال قبل أي [[useState]]: «أقدر أحسبها من props أو state موجودة؟» لو أيوه، [[const]].`,
          lines: [
            R`شكل العنصر في السلة: سعره وكميته.`,
            R`component السلة: العناصر جاية من الأب كـ prop، فهو مش صاحبها ومش محتاج نسخة منها في state.`,
            R`الـ state الوحيدة هنا: الكوبون اللي المستخدم بيكتبه. ده الحاجة الوحيدة اللي مينفعش تتحسب من حاجة تانية.`,
            R`المجموع: [[reduce]] بتلف على العناصر وتجمّع السعر × الكمية، وبتبدأ من [[0]]. محسوب من [[items]] في كل render مش state، فلو الأب غيّر كمية المجموع يتحدّث لوحده.`,
            R`الخصم 10% لو الكوبون [[SAVE10]] بالظبط، غير كده صفر. محسوب برضه، من [[coupon]] و [[subtotal]].`,
            R`الإجمالي النهائي من الاتنين. لو كنت حطيته في state وحدّثته بـ effect، كان هيبقى فيه render بيعرض رقم قديم، وممكن تنسى تحدّثه في حالة من الحالات.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`عنصر بيلم خانة الكوبون والإجمالي.`,
            R`خانة controlled للكوبون: كل حرف يغيّر [[coupon]]، فـ React تعيد الرسم وكل الحسابات اللي فوق تتعمل من جديد بالقيمة الجديدة.`,
            R`بيعرض الإجمالي برقمين عشريين ([[toFixed(2)]] بترجع نص زي [[90.00]]). الرقم بيتحسب من جديد مع كل render، فمستحيل يبقى قديم.`,
            R`قفلة الـ [[div]]: الخانة والإجمالي جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[Cart]].`,
          ],
          sol: R`بالطريقة الغلط هتشوف في الـ console حاجة زي [[render 0]] ثم [[render 20]] أول ما الصفحة تفتح، ولما الـ items تتغير [[render 20]] ثم [[render 30]]. يعني كل تغيير = render بالقيمة القديمة، وبعدين effect يعمل set، وبعدين render تاني بالصح. الـ render الأول ده ممكن يبان للمستخدم كـ flash لرقم غلط، وفي Strict Mode العدد بيتضاعف.

بالحساب وقت الرسم ([[const total = ...]]) كل تغيير = render واحد بالرقم الصح على طول، ومفيش state محتاجة تتزامن. لو الحساب تقيل فعلًا لفّه في [[useMemo]]، بس برضه مش state.`
        }
      ]
    }
]);
