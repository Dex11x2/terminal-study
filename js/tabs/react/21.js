// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الأداء بالقياس: الرسم والتحميل",
      l: 2,
      n: "القارئ يقيس الأول، ويلاقي الـ render الغالي والملف اللي مأخّر الصفحة، ويصلّحهم بأقل تغيير، ويثبت الفرق بأرقام.",
      items: [
        {
          cmd: "Profiler",
          title: "لاقي الـ render البطيء بـ React DevTools Profiler",
          desc: R`قبل ما تحسّن أي حاجة، قيس. تاب Profiler في React DevTools بيسجّل كل commit (كل مرة React طبّقت تغيير) وانت بتستخدم الصفحة، ويوريك لكل commit مين اترسم، وخد قد إيه، وليه.

الـ flamegraph: كل component شريط، وطوله وقته، ولونه (أصفر = بطيء، أزرق = سريع، رمادي = متراسمش). والـ ranked chart بيرتّبهم من الأبطأ. ولو عايز أرقام من الكود نفسه، [[<Profiler id onRender>]] بيديك نفس القياس برمجيًا.`,
          example: R`import { Profiler, type ProfilerOnRenderCallback } from 'react'

const onRender: ProfilerOnRenderCallback = (id, phase, actualDuration, baseDuration) => {
  if (actualDuration > 16) console.warn($__bt[$__{id}] $__{phase} took $__{actualDuration.toFixed(1)}ms (full tree $__{baseDuration.toFixed(1)}ms)$__bt)
}
export function ProductsPage() {
  return (
    <Profiler id="ProductsGrid" onRender={onRender}>
      <ProductsGrid />
    </Profiler>
  )
}
// DevTools: ⚙ > Profiler > Record why each component rendered
// Performance panel في Chrome: React Performance Tracks بتظهر الـ renders على نفس الـ timeline`,
          try: R`خد صفحة فيها list من ٢٠٠٠ عنصر وخانة بحث بتفلترها (من غير useMemo ولا Deferred). افتح Profiler، واعمل Record، واكتب ٥ حروف، ووقّف. لاقي أبطأ commit، ودوس على أصفر component واقرا «Why did this render?». بعدين اعمل CPU throttling 4x من Performance وكرّر.`,
          flag: "script",
          deep: {
            why: R`الحدس في الأداء غلط غالبًا: ناس بتلف كل حاجة في memo وتكون المشكلة الحقيقية component واحد بيفلتر ٥٠٠٠ عنصر مع كل حرف، أو context بيعيد رسم الصفحة كلها. الـ Profiler بيقولك بالرقم مين وليه، فتصلّح حاجة واحدة صح بدل عشرين حاجة مش فارقة.`,
            how: R`الـ Profiler بيسجّل على مستوى الـ commits: كل مرة React عملت render وطبّقته على الـ DOM. فوق يمين فيه شرايط لكل commit (طول الشريط = مدته)، تتنقل بينهم. وفي الـ flamegraph، الشريط الرمادي معناه الـ component ده متراسمش في الـ commit ده (memo نفع، أو مش تحت اللي اتغير).

«Record why each component rendered» (من الإعدادات) بيضيف السبب لكل component: «Props changed: (onAdd)»، أو «Hook 2 changed» (state أو context جوه hook رقم ٢)، أو «The parent component rendered». ده أهم معلومة، لأنها بتقولك تصلّح فين.

و «Highlight updates when components render» في تاب Components بينوّر أي component بيترسم على الصفحة نفسها وانت شغال، أسرع طريقة تلاحظ إن حرف واحد في input بينوّر الصفحة كلها.

[[<Profiler>]]: [[actualDuration]] وقت الـ render ده (بعد الـ memo)، و [[baseDuration]] الوقت المتوقع لو كل حاجة تحته اترسمت من غير memo، فالفرق بينهم بيقولك الـ memo بيوفّر قد إيه. و [[phase]] بيبقى [[mount]] أو [[update]] أو [[nested-update]]. شغال في التطوير، وفي الإنتاج محتاج build خاص بالـ profiling، فمتسيبهوش في كل حتة.

وفي Chrome Performance panel، React 19.2 وبعده بيضيف «React Performance Tracks» في وضع التطوير: الـ renders والـ effects والـ transitions على نفس الـ timeline مع الـ JS والـ layout. و INP (أبطأ تفاعل) بيتقاس من زوار حقيقيين (تاب المتصفح).

و [[16ms]] في المثال لأن الشاشة بـ 60fps عندها حوالي 16ms لكل frame، فأي render أطول بيبان كتقطيع.`,
            when: R`لما حاجة «بتحس إنها تقيلة»: الكتابة بتهنّج، أو فتح tab بياخد ثانية، أو scroll بيقطّع. وقبل وبعد أي تحسين، عشان تثبت إنه فرق. وقيس على build إنتاج ([[npm run build && npm run preview]]) وبـ CPU throttling، لأن التطوير أبطأ بكتير وجهازك أسرع من جهاز المستخدم.`,
            mistakes: R`تحسّن من غير ما تقيس. وتقيس في dev وتفتكر الأرقام هي هي في الإنتاج (dev بيعمل checks كتير و Strict Mode بيرسم مرتين). وتقيس على لابتوب قوي بس. وتسيب [[<Profiler>]] مع console.log في كل صفحة. وتلاقي component أصفر وتلفه في memo من غير ما تقرا «Why did this render»، والسبب context مثلًا فمش هيفرق.`
          },
          teach: R`## الفكرة: قيس بالرقم قبل ما تصلّح

المثال بيلف جزء من الصفحة في [[<Profiler>]]، و React بتنادي دالة [[onRender]] بعد كل commit للجزء ده ومعاها الوقت اللي أخده. لو أطول من 16ms بنطبع تحذير. والـ solCode صفحة بطيئة عن قصد (٢٠٠٠ عنصر بيتفلتروا مع كل حرف) عشان نقيسها.

اتشغّل في Vite 8.3 + React 19.3 (وضع التطوير) في Chrome headless: حطينا [[SlowSearch]] مكان [[ProductsGrid]]، وكتبنا [[uct 1]] حرف حرف بـ Playwright، مرة بسرعة الجهاز العادية ومرة بـ CPU throttling 4x.

---

## ١. الـ import

~~~text المثال
import { Profiler, type ProfilerOnRenderCallback } from 'react'
~~~

- [[Profiler]]: component جاهز من React.
- [[type ProfilerOnRenderCallback]]: كلمة [[type]] قبل الاسم معناها «ده نوع TypeScript بس»، فبيتشال من الكود اللي بيتبعت للمتصفح. النوع ده بيوصف شكل دالة [[onRender]].

## ٢. دالة [[onRender]]

~~~text المثال
const onRender: ProfilerOnRenderCallback = (id, phase, actualDuration, baseDuration) => {
  if (actualDuration > 16) console.warn($__bt[$__{id}] $__{phase} took $__{actualDuration.toFixed(1)}ms (full tree $__{baseDuration.toFixed(1)}ms)$__bt)
}
~~~

- [[: ProfilerOnRenderCallback]]: بنقول لـ TypeScript إن الدالة دي من النوع ده، فهو يعرف أنواع الـ parameters لوحده من غير ما نكتبها.
- الـ parameters بالترتيب (React بتبعتهم كده):

| الاسم | معناه |
|---|---|
| [[id]] | الاسم اللي ادّيته للـ Profiler ([["ProductsGrid"]]) |
| [[phase]] | [["mount"]] أول مرة، [["update"]] أي render بعد كده، [["nested-update"]] لو update حصل جوه effect |
| [[actualDuration]] | الوقت الفعلي بالميلي ثانية للـ render ده (بعد ما memo اتخطى اللي اتخطاه) |
| [[baseDuration]] | تقدير: لو كل اللي تحت الـ Profiler اترسم من غير أي memo هياخد قد إيه |

- [[> 16]]: الشاشة بـ 60 frame في الثانية، يعني 1000 ÷ 60 ≈ 16.7ms لكل frame. أي render أطول من كده المتصفح مش هيلحق يرسم frame في ميعاده، فبيبان تقطيع.
- [[console.warn]]: زي [[console.log]] بس بيظهر أصفر كتحذير.
- النص بين backticks ده template literal: [[$__{...}]] جواه بيحط قيمة. [[toFixed(1)]] بيقرّب الرقم لرقم عشري واحد ويحوّله نص ([[35.912]] تبقى [["35.9"]]).

## ٣. الـ Profiler نفسه

~~~text المثال
<Profiler id="ProductsGrid" onRender={onRender}>
  <ProductsGrid />
</Profiler>
~~~

- [[id]]: اسم يفرّق بين أكتر من Profiler في الصفحة.
- [[onRender]]: الدالة اللي فوق. كل اللي جوه الـ Profiler بيتقاس، واللي برا لأ.
- مبيرسمش أي حاجة زيادة في الـ DOM.

---

## ٤. الصفحة البطيئة (الـ solCode)

~~~text solCode
const ITEMS = Array.from({ length: 2000 }, (_, i) => $__btProduct $__{i}$__bt)
~~~

- [[Array.from({ length: 2000 }, fn)]]: اعمل array من ٢٠٠٠ عنصر، وكل عنصر هو ناتج [[fn]].
- [[(_, i) => ...]]: الـ parameter الأول (القيمة، وهي فاضية هنا) مش محتاجينه فسمّيناه [[_]]، والتاني [[i]] رقم العنصر من 0 لـ 1999.
- الناتج: [["Product 0"]] و [["Product 1"]] ... [["Product 1999"]].

~~~text solCode
const [query, setQuery] = useState('')
const visible = ITEMS.filter(item => item.toLowerCase().includes(query.toLowerCase()))
~~~

- [[toLowerCase()]] على الاتنين: عشان البحث ميفرقش بين capital و small.
- [[includes(query)]]: النص فيه [[query]] في أي مكان؟ ولما [[query]] فاضية، [[includes('')]] دايمًا [[true]]، فكل العناصر بتظهر.
- السطر ده بيتنفذ في **كل** render، مع كل حرف.

~~~text solCode
<input value={query} onChange={e => setQuery(e.target.value)} />
<ul>{visible.map(item => <li key={item}>{item}</li>)}</ul>
~~~

- controlled input: كل حرف بيعمل [[setQuery]]، فالـ component كله بيعيد الرسم، ومعاه كل الـ [[<li>]].
- [[key={item}]]: كل نص فريد، فينفع يبقى key.

---

## ٥. اللي حصل

~~~text الـ Console (سرعة عادية)
[ProductsGrid] mount took 31.9ms (full tree 22.2ms)
>> type u
[ProductsGrid] update took 30.1ms (full tree 28.8ms)
>> type c
[ProductsGrid] update took 27.1ms (full tree 26.3ms)
>> type t
[ProductsGrid] update took 23.9ms (full tree 21.4ms)
>> type (مسافة)
[ProductsGrid] update took 19.7ms (full tree 19.2ms)
>> type 1
li count: 1111
~~~

- أول ٤ حروف ([[u]] و [[uc]] و [[uct]] و [[uct ]]) كل الـ ٢٠٠٠ عنصر لسه مطابقين، فكل حرف بيرسم ٢٠٠٠ [[<li>]] من جديد: ٢٠-٣٠ms، أطول من frame.
- [[uct 1]] فلترت لـ ١١١١ عنصر ([[Product 1]] و [[Product 10]] ... وكل اللي بيبدأ بـ 1)، والـ render بقى أقل من 16ms فمفيش تحذير.
- [[actualDuration]] و [[baseDuration]] قريبين من بعض لأن مفيش ولا memo: كل حاجة بتترسم فعلًا.

~~~text الـ Console (CPU throttling 4x)
[ProductsGrid] mount took 260.2ms (full tree 172.4ms)
>> type u
[ProductsGrid] update took 207.8ms (full tree 202.6ms)
>> type c
[ProductsGrid] update took 159.3ms (full tree 156.0ms)
>> type t
[ProductsGrid] update took 123.9ms (full tree 122.0ms)
>> type (مسافة)
[ProductsGrid] update took 136.0ms (full tree 133.9ms)
>> type 1
[ProductsGrid] update took 60.6ms (full tree 60.0ms)
~~~

نفس الكود على جهاز «أبطأ ٤ مرات» (اللي Chrome بيعمله بـ throttling): الأرقام كبرت أضعاف، وكل حرف بقى بياخد أكتر من عُشر ثانية، وده المستخدم بيحسه تهنيج. ده سبب إنك تقيس بـ throttling: جهازك أسرع من جهاز المستخدم.

### وفي الـ build بتاع الإنتاج؟

عملنا [[vite build]] وفتحنا الناتج بـ [[vite preview]] وكتبنا نفس الحروف: ولا سطر. [[onRender]] مبيتناداش في الـ build العادي للإنتاج، محتاج build خاص بالـ profiling (من الـ docs: [[react-dom/profiling]]). فالـ Profiler ده أداة تطوير.

---

## ٦. التعليقين في الآخر

- [[⚙ > Profiler > Record why each component rendered]]: في React DevTools (إضافة المتصفح)، الإعداد ده بيخلي الـ Profiler يكتب جنب كل component سبب الـ render (prop اتغيرت، أو hook، أو الأب).
- React Performance Tracks: من React 19.2، في وضع التطوير، تاب Performance في Chrome بيعرض الـ renders والـ effects كسطور على نفس الـ timeline (من الـ docs).

---

## الخلاصة

| الأداة | بتقولك إيه |
|---|---|
| DevTools Profiler (flamegraph) | كل commit: مين اترسم، وقد إيه، وليه |
| Highlight updates | مين بيترسم وانت شغال، بلون على الشاشة |
| [[<Profiler onRender>]] | نفس الأرقام من الكود: [[phase]] و [[actualDuration]] و [[baseDuration]] |
| CPU throttling | الأرقام على جهاز أبطأ |

- 16ms = frame واحد على 60fps. أطول من كده = تقطيع.
- [[actualDuration]] قريب من [[baseDuration]] = مفيش memo بيوفّر حاجة.
- قيس قبل وبعد أي تحسين، وعلى جهاز أبطأ من جهازك.`,
          lines: [
            R`[[Profiler]] component مدمج في React بيقيس وقت رسم الجزء اللي جواه، و [[ProfilerOnRenderCallback]] نوع الدالة اللي بتستقبل القياسات، فـ TypeScript يعرف أنواع الـ arguments من غير ما تكتبها.`,
            R`React بتنادي الدالة دي بعد كل مرة الجزء اللي جوه الـ Profiler يتحط في الصفحة (commit). [[id]] اسم الـ Profiler، و [[phase]] يا [[mount]] (أول مرة) يا [[update]] (إعادة رسم)، و [[actualDuration]] الوقت اللي اتصرف فعلًا في الرسم ده بالـ ms، و [[baseDuration]] الوقت التقديري لو الجزء كله اترسم من غير أي memo.`,
            R`16ms تقريبًا مدة frame واحد على شاشة 60Hz، والرسم الأطول من كده المستخدم ممكن يحس بيه تقطيع. فبنطبع الـ renders البطيئة بس بدل ما نغرق الـ console. ولو [[actualDuration]] أقل بكتير من [[baseDuration]] يبقى الـ memo بيوفّر؛ لو قريبين يبقى كل حاجة بتترسم.`,
            R`قفلة [[onRender]].`,
            R`الصفحة اللي فيها الجزء اللي شاكين إنه بطيء. الـ Profiler بيتحط حوالين الجزء ده بس مش التطبيق كله، عشان الأرقام تبقى عن حاجة واحدة واضحة.`,
            R`بداية الـ JSX، والقوس عشان الـ JSX اللي على كذا سطر يتقري كله كقيمة [[return]].`,
            R`[[id]] لازم، وبيوصل كأول argument عشان تعرف القياس جاي منين لو عندك أكتر من Profiler. و [[onRender={onRender}]] بتدّي الدالة نفسها. وخد بالك إن الـ Profiler متقفل في الـ production build العادي، فـ [[onRender]] مش بتتنادى هناك غير بـ profiling build مخصوص.`,
            R`الجزء اللي بيتقاس: أي render لـ [[ProductsGrid]] أو أي component جواه بيدخل في الأرقام اللي بتوصل [[onRender]].`,
            R`قفلة الـ Profiler: اللي برّاها مش بيتقاس.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[ProductsPage]].`,
          ],
          sol: R`في الـ recording هتلاقي commit لكل حرف تقريبًا. الأبطأ غالبًا فيه الـ list بالأصفر أو البرتقالي، و «Why did this render?» هيقول «Props changed: (query)» أو «The parent component rendered». ومع CPU throttling 4x الأرقام بتكبر أضعاف (في تجربتنا على ٢٠٠٠ عنصر: من ٢٠-٣٠ms للحرف لـ ١٢٠-٢٦٠ms)، وده أقرب لموبايل متوسط.

ده بيقولك إن الحل مش memo (الـ prop فعلًا اتغيرت)، الحل إن الـ list تتأجل بـ [[useDeferredValue]] (الدرس الجاي) أو تبقى virtual. لو الأبطأ كان component مش المفروض يتأثر بالبحث أصلًا، يبقى الـ state عالية زيادة أو context بيعيد رسمه.`,
          solCode: R`const ITEMS = Array.from({ length: 2000 }, (_, i) => $__btProduct $__{i}$__bt)

export function SlowSearch() {
  const [query, setQuery] = useState('')
  const visible = ITEMS.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <ul>{visible.map(item => <li key={item}>{item}</li>)}</ul>
    </>
  )
}`
        },
        {
          cmd: "TanStack Virtual",
          title: "list فيها ١٠ آلاف صف: ارسم اللي ظاهر بس",
          desc: R`الـ virtualization معناها إنك بترسم الصفوف اللي ظاهرة في الشاشة بس (ومعاهم كام صف زيادة فوق وتحت)، وباقي الـ list مساحة فاضية بنفس الارتفاع عشان الـ scrollbar يبان صح. ١٠ آلاف صف بقوا ٢٠ عنصر DOM.

[[useVirtualizer]] من [[@tanstack/react-virtual]] بياخد عدد العناصر، والعنصر اللي بيعمل scroll، وارتفاع تقديري لكل صف، ويرجّعلك [[getVirtualItems()]] (اللي المفروض يترسموا دلوقتي ومكان كل واحد) و [[getTotalSize()]] (الارتفاع الكلي).`,
          example: R`import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'

export function VirtualList({ rows }: { rows: { id: string; name: string }[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 5,
  })
  return (
    <div ref={parentRef} style={{ height: 480, overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map(item => (
          <div key={rows[item.index].id} data-index={item.index} ref={virtualizer.measureElement}
            style={{ position: 'absolute', top: 0, insetInlineStart: 0, width: '100%', transform: $__bttranslateY($__{item.start}px)$__bt }}>
            {rows[item.index].name}
          </div>
        ))}
      </div>
    </div>
  )
}`,
          try: R`[[npm i @tanstack/react-virtual]]، واعمل ١٠٠٠٠ صف ([[Array.from({ length: 10000 }, (_, i) => ({ id: String(i), name: $__btRow $__{i}$__bt }))]]). ارسمهم الأول بـ [[map]] عادي وافتح Elements وقيس الوقت في Performance. بعدين بالـ VirtualList، و scroll لتحت خالص، وعد عناصر [[div[data-index]]] في Elements.`,
          flag: "script",
          deep: {
            why: R`كل عنصر DOM ليه تمن: الـ layout والـ style والذاكرة. ١٠ آلاف صف في جدول بـ ٦ أعمدة يعني ٦٠ ألف عنصر، والصفحة بتاخد ثواني تفتح، والـ scroll بيقطّع، وأي تحديث بيعيد حساب الـ layout كله. المستخدم مش شايف غير ٢٠ صف، فمفيش داعي لرسم الباقي.`,
            how: R`الـ virtualizer بيسمع لـ scroll بتاع [[parentRef]]، ومن [[scrollTop]] وارتفاع كل صف بيحسب أول وآخر index ظاهر، ويزوّد [[overscan]] من كل ناحية عشان مفيش فراغ يبان وانت بتعمل scroll بسرعة. [[getVirtualItems()]] بيرجّع لكل واحد [[index]] و [[start]] (مكانه بالبكسل) و [[size]] و [[key]].

الـ div الداخلي ارتفاعه [[getTotalSize()]] فالـ scrollbar بيعبّر عن الـ list كلها، وكل صف [[position: absolute]] و [[translateY(start)]] في مكانه. [[insetInlineStart]] بدل [[left]] عشان يشتغل في RTL.

[[estimateSize]] تقدير أولي. لو الصفوف ارتفاعها مختلف (نص بيلف على سطرين)، [[ref={virtualizer.measureElement}]] مع [[data-index]] بيقيس كل صف بعد ما يترسم ويصحح المواقع. لو كل الصفوف نفس الارتفاع بالظبط، اشيل measureElement واكتب الرقم الصح.

فيه كمان [[useWindowVirtualizer]] لو الصفحة كلها هي اللي بتعمل scroll مش div، و [[horizontal: true]] للأعمدة، ويشتغل مع TanStack Table (الصفوف بتيجي من [[table.getRowModel().rows]]) ومع [[useInfiniteQuery]] (لما آخر virtual item يقرّب من الآخر، [[fetchNextPage]]).

وفي الاختبارات: jsdom مفيهوش layout (كل الأحجام صفر)، فالـ virtualizer مش هيرسم صفوف في Vitest العادي. اختبره في متصفح حقيقي (Playwright أو Vitest browser mode).`,
            when: R`lists وجداول فيها أكتر من كام مية صف بيترسموا مرة واحدة: logs، وسجل معاملات، وقوايم منتجات في لوحة أدمن، وشات طويل. للـ lists اللي تحت ١٠٠ صف، مش محتاج. وقبلها فكّر: هل pagination من السيرفر أنسب؟`,
            mistakes: R`الـ parent من غير ارتفاع ثابت أو [[overflow: auto]]، فمفيش scroll والكل بيترسم أو مفيش حاجة. و [[key={item.index}]] بدل id الصف لو الترتيب بيتغير. و estimateSize بعيد جدًا عن الحقيقة من غير measureElement، فالـ scrollbar بيقفز. و Ctrl+F في المتصفح مش هيلاقي صفوف مش مرسومة، فلو البحث مهم اعمل خانة بحث. ونسيان إن قارئ الشاشة مش شايف غير اللي مرسوم، فضيف [[aria-rowcount]] و [[aria-rowindex]] في الجداول.`
          },
          teach: R`## الفكرة: ١٠٠٠٠ صف في البيانات، وعشرات بس في الـ DOM

[[VirtualList]] صندوق ارتفاعه 480px بيعمل scroll. جواه div فاضي طوله طول الـ list كلها (عشان الـ scrollbar)، وفوقه بنرسم بس الصفوف اللي في مكان الـ scroll دلوقتي، كل واحد في مكانه بالبكسل. [[useVirtualizer]] هو اللي بيحسب «مين ظاهر وفين».

اتشغّل في Vite 8.3 + React 19.3 + [[@tanstack/react-virtual]] 3.14 في Chrome headless، بـ ١٠٠٠٠ صف من الـ solCode، وقارناه بـ [[map]] عادي على نفس الصفوف.

---

## ١. الـ imports والـ ref

~~~text المثال
import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'

export function VirtualList({ rows }: { rows: { id: string; name: string }[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
~~~

- [[@tanstack/react-virtual]]: المكتبة ([[npm i @tanstack/react-virtual]]).
- [[{ id: string; name: string }[]]]: array من objects، كل واحد فيه [[id]] و [[name]].
- [[parentRef]]: ref هيمسك الـ div اللي بيعمل scroll، عشان الـ virtualizer يقرا منه [[scrollTop]] (نزلنا قد إيه) و [[clientHeight]] (ارتفاعه الظاهر).

## ٢. الـ virtualizer

~~~text المثال
const virtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 48,
  overscan: 5,
})
~~~

| الخيار | معناه |
|---|---|
| [[count]] | كام عنصر في الـ list كلها (١٠٠٠٠). مش محتاج البيانات نفسها، العدد بس |
| [[getScrollElement]] | دالة بترجّع العنصر اللي بيعمل scroll. دالة مش قيمة، لأن [[parentRef.current]] بيبقى [[null]] في أول render |
| [[estimateSize]] | ارتفاع تقديري لكل صف بالبكسل (48)، لحد ما يتقاس الحقيقي |
| [[overscan]] | ارسم ٥ صفوف زيادة فوق وتحت الجزء الظاهر، عشان مفيش فراغ يبان وانت بتعمل scroll بسرعة |

## ٣. الصندوق والـ div الطويل

~~~text المثال
<div ref={parentRef} style={{ height: 480, overflow: 'auto' }}>
  <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
~~~

- [[height: 480]]: رقم من غير وحدة في [[style]] React بتعتبره px.
- [[overflow: 'auto']]: لو المحتوى أطول من 480، اعمل scrollbar. من غيره مفيش scroll أصلًا.
- [[getTotalSize()]]: مجموع ارتفاع كل الصفوف (المتقاس منها والمقدّر). ١٠٠٠٠ × 48 = 480000px في الأول. الـ div ده فاضي تقريبًا، بس طوله بيخلي الـ scrollbar صح.
- [[position: 'relative']]: عشان الصفوف اللي جواه [[absolute]] تتحسب مواقعها منه.

## ٤. الصفوف الظاهرة بس

~~~text المثال
{virtualizer.getVirtualItems().map(item => (
  <div key={rows[item.index].id} data-index={item.index} ref={virtualizer.measureElement}
    style={{ position: 'absolute', top: 0, insetInlineStart: 0, width: '100%', transform: $__bttranslateY($__{item.start}px)$__bt }}>
    {rows[item.index].name}
  </div>
))}
~~~

- [[getVirtualItems()]]: array فيه الصفوف اللي المفروض تترسم دلوقتي بس. كل [[item]] فيه [[index]] (رقمه في الـ list الأصلية) و [[start]] (مكانه من فوق بالبكسل) و [[size]].
- [[rows[item.index]]]: نجيب بيانات الصف من الـ array الأصلي برقمه.
- [[key={rows[item.index].id}]]: الـ key من البيانات نفسها مش من الـ index.
- [[data-index={item.index}]]: attribute بيقول للـ virtualizer الـ div ده رقم كام، عشان لما يقيسه يعرف يحط الرقم فين. ([[data-]] أي attribute بتاعك على عنصر HTML.)
- [[ref={virtualizer.measureElement}]]: callback ref: React بتناديه بالعنصر بعد ما يترسم، والـ virtualizer بيقيس ارتفاعه الحقيقي ويصحح المواقع.
- [[position: 'absolute', top: 0]]: كل الصفوف فوق بعض في أول الـ div...
- [[transform: translateY(...px)]]: ...وبعدين كل واحد ينزل لمكانه. [[translateY]] = حرّك على المحور الرأسي.
- [[insetInlineStart: 0]]: زي [[left: 0]] في الإنجليزي و [[right: 0]] في العربي (RTL) لوحده.

---

## ٥. اللي حصل

[[map]] عادي على الـ ١٠٠٠٠ صف (كل صف div ارتفاعه 48) مقابل [[VirtualList]]:

~~~text الناتج (Chrome)
== map عادي    (load 502ms) rows 10000, divs in page 10002
== VirtualList (load 273ms) rows 32, first "Row 0", last "Row 31", divs in page 35
   scroll لآخر الـ list:     rows 32, first "Row 9968", last "Row 9999", transform "translateY(477504px)"
   scrollTop = 240000:      rows 37, first "Row 5015", last "Row 5051"
~~~

- الـ map العادي: ١٠٠٠٠ عنصر في الـ DOM، ونفس العدد في أي مكان في الـ list.
- الـ VirtualList: ٣٢ لـ ٣٧ عنصر بس، والرقم ثابت فوق وتحت ونص.

### ليه ٣٢ مش ٢٠؟

الصفوف هنا فيها نص بس، فارتفاعها الحقيقي 18px مش 48. [[measureElement]] قاسها (الصف التاني بقى [[translateY(18px)]] مش 48)، فـ 480px بقت تشيل حوالي ٢٧ صف + الـ overscan. ولما خلينا ارتفاع كل صف 48px فعلًا:

~~~text الناتج (صفوف 48px)
أول الـ list:           rows 15, "Row 0" .. "Row 14"
scrollTop = 240000:     rows 20, "Row 4995" .. "Row 5014"
~~~

- فوق خالص: ١٠ ظاهرين (480 ÷ 48) + ٥ overscan تحت بس (مفيش حاجة فوق).
- في النص: ١٠ + ٥ فوق + ٥ تحت = ٢٠.
- و [[scrollHeight]] = 480000 بالظبط، لأن التقدير طلع صح.

### وفي Vitest؟

رسمنا نفس الـ component بـ Testing Library في jsdom: [[div[data-index]]] عددهم **0**. jsdom مبيحسبش layout (كل الأحجام صفر)، فالـ virtualizer شايف صندوق ارتفاعه صفر ومبيرسمش حاجة. الـ virtual lists بتتختبر في متصفح حقيقي.

---

## ٦. الـ solCode

~~~text solCode
const rows = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), name: $__btRow $__{i}$__bt }))
~~~

- [[Array.from({ length: 10000 }, fn)]]: array من ١٠٠٠٠ عنصر، كل واحد ناتج [[fn]].
- [[(_, i) => ({ ... })]]: القوسين حوالين الـ object ضروريين، من غيرهم الـ [[{]] بتتفهم بداية جسم دالة.
- [[String(i)]]: الرقم كنص ([["0"]] و [["1"]]...).
- الـ array متعرّفة **برا** الـ component، فبتتعمل مرة واحدة.

[[document.querySelectorAll('div[data-index]').length]] في الـ console: [[querySelectorAll]] بيرجّع كل العناصر اللي بتطابق الـ CSS selector، و [[div[data-index]]] يعني «أي div عليه attribute اسمه data-index».

---

## الخلاصة

| الحتة | ليه |
|---|---|
| صندوق [[height]] + [[overflow: auto]] | من غيره مفيش scroll، فمفيش virtualization |
| div بـ [[getTotalSize()]] | الـ scrollbar يعبّر عن الـ list كلها |
| [[getVirtualItems()]] | الصفوف الظاهرة + overscan بس |
| [[absolute]] + [[translateY(start)]] | كل صف في مكانه الحقيقي |
| [[measureElement]] + [[data-index]] | يقيس الارتفاع الحقيقي لو مختلف عن التقدير |

- عدد العناصر في الـ DOM ثابت تقريبًا مهما كانت الـ list طويلة.
- اختبرها في متصفح، مش jsdom.`,
          lines: [
            R`[[useRef]] عشان نديها للـ virtualizer: لازم يوصل لعنصر الـ DOM اللي بيعمل scroll عشان يقرا مكان الـ scroll وارتفاع الصندوق.`,
            R`hook من [[@tanstack/react-virtual]] بيحسب أنهي صفوف ظاهرة في الصندوق دلوقتي ومكان كل واحد، فترسمهم هما بس بدل آلاف الصفوف.`,
            R`component بياخد كل الصفوف (ممكن عشرات الآلاف) كـ prop. البيانات كلها في الذاكرة، بس الـ DOM هيبقى فيه اللي على الشاشة بس.`,
            R`ref هيتربط بالـ div اللي بيعمل scroll تحت. في أول render بيبقى [[null]]، والـ virtualizer بيقراه بعد الـ mount.`,
            R`بنعمل الـ virtualizer بالإعدادات اللي جاية. هو اللي بيعيد رسم الـ component مع الـ scroll عشان الصفوف الظاهرة تتغير.`,
            R`عدد الصفوف الكلي، عشان يحسب الارتفاع الكلي وآخر index. لو اتغير (فلترة أو صفوف جديدة) الـ virtualizer بيحسب من جديد في الـ render الجاي.`,
            R`دالة (مش العنصر نفسه) بترجّع الصندوق اللي بيعمل scroll؛ دالة لأن [[parentRef.current]] مبيبقاش جاهز غير بعد الـ mount، فالـ virtualizer يناديها لما يحتاجه.`,
            R`ارتفاع تقديري لكل صف بالبكسل، بيستخدمه عشان يحسب الارتفاع الكلي قبل ما يقيس. لو ارتفاع الصفوف مختلف، [[measureElement]] تحت بيصحح التقدير بعد الرسم؛ قرّبه من المتوسط عشان الـ scrollbar ميتنططش.`,
            R`بيرسم 5 صفوف زيادة فوق الظاهر و 5 تحته، عشان لما المستخدم يعمل scroll بسرعة ميشوفش مساحة فاضية قبل ما الصفوف الجديدة تترسم.`,
            R`قفلة إعدادات [[useVirtualizer]].`,
            R`بداية الـ JSX، والقوس عشان الـ JSX اللي على كذا سطر يتقري كله كقيمة [[return]].`,
            R`الصندوق اللي بيعمل scroll: [[ref]] بيربطه بـ [[parentRef]]، وارتفاع ثابت 480px و [[overflow: 'auto']] عشان الـ scroll يحصل جواه هو مش في الصفحة. من غير ارتفاع ثابت الصندوق هيطول بطول المحتوى ومفيش scroll، فالـ virtualization متشتغلش.`,
            R`div داخلي ارتفاعه [[getTotalSize()]] (مجموع ارتفاعات كل الصفوف)، فالـ scrollbar يبان بطول الـ list الحقيقي مع إن الصفوف المرسومة قليلة. و [[position: 'relative']] عشان الصفوف اللي [[absolute]] تتحط بالنسبة له.`,
            R`[[getVirtualItems()]] بترجّع الصفوف الظاهرة بس (ومعاها الـ overscan)، وكل واحد فيه [[index]] مكانه في [[rows]] و [[start]] بُعده عن أول الـ list بالبكسل. بنلف عليهم ونرسم صف لكل واحد.`,
            R`الـ [[key]] من [[id]] الصف في البيانات مش من رقم الـ index، فلما الصفوف تتغير React متخلطش بينهم. [[data-index]] بيقول للـ virtualizer الصف ده رقمه كام، و [[ref={virtualizer.measureElement}]] بيقيس ارتفاعه الحقيقي بعد الرسم ويصحح التقدير؛ من غير [[data-index]] القياس ميعرفش العنصر ده تبع أنهي صف.`,
            R`كل صف [[absolute]] جوه الـ div الداخلي، و [[translateY]] بينزّله لمكانه بالظبط ([[item.start]] بالبكسل). [[insetInlineStart: 0]] بدل [[left: 0]] عشان يتقلب لوحده في RTL، و [[width: '100%']] عشان الصف ياخد عرض الصندوق.`,
            R`محتوى الصف: بنجيب الصف الحقيقي من [[rows]] بالـ [[index]] اللي الـ virtualizer اداهولنا ونعرض اسمه.`,
            R`قفلة div الصف الواحد.`,
            R`قفلة الـ arrow والـ [[map]] والقوس اللي فاتح JavaScript جوه JSX.`,
            R`قفلة الـ div الداخلي الطويل.`,
            R`قفلة الصندوق اللي بيعمل scroll.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[VirtualList]].`,
          ],
          sol: R`بـ map عادي: Elements فيها ١٠٠٠٠ صف، وأول render بياخد مئات الـ ms (في Performance هتلاقي task طويلة بالأحمر). بالـ VirtualList: عشرات الصفوف بس، والرقم ده ثابت تقريبًا حتى وانت في آخر الـ list. لو الصف ارتفاعه 48px فعلًا: ١٥ صف فوق (١٠ ظاهرين في 480px و ٥ overscan تحت) و ٢٠ في النص (٥ زيادة من كل ناحية)، والـ scrollbar بيعبّر عن ٤٨٠ ألف بكسل. ولو الصف نص بس (حوالي 18px)، [[measureElement]] بيقيس الارتفاع الحقيقي فبيترسم حوالي ٣٢ لـ ٣٧ صف، والـ scrollbar بيصغر شوية مع كل قياس (متجرّب في Chrome).

لو مفيش صفوف خالص، الـ parent ملوش ارتفاع. ولو الصفوف فوق بعض، ناقص [[position: absolute]] أو الـ transform.

(الكود ده متجرّب في Chrome headless. في Vitest بـ jsdom نفس الـ component رسم ٠ صف، لأن jsdom مبيحسبش أحجام.)`,
          solCode: R`const rows = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), name: $__btRow $__{i}$__bt }))

export default function App() {
  return <VirtualList rows={rows} />
}
// في الـ console:
// document.querySelectorAll('div[data-index]').length  // 15 لـ 20 لو الصف 48px، وأكتر لو الصفوف أقصر`
        }
      ]
    }
]);
