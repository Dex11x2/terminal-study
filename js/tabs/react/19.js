// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "لوحة الإدارة واللغات",
      l: 2,
      n: "القارئ يبني لوحة بيانات فعلية بجدول ورسوم، شغالة عربي وإنجليزي، واتجاهها مظبوط.",
      items: [
        {
          cmd: "TanStack Table",
          title: "جدول بـ sort و filter و pagination من السيرفر (TanStack Table v9)",
          desc: R`TanStack Table مكتبة headless: مبترسمش أي HTML، بتدّيك الصفوف والأعمدة والـ state (الترتيب والفلتر والصفحة) وانت ترسم [[<table>]] بالشكل اللي عايزه، ومع shadcn بتحطهم في [[<Table>]] و [[<TableRow>]] بتوعه. ولما البيانات كبيرة، الترتيب والفلترة والتقسيم بيحصلوا على السيرفر: [[manualSorting]] و [[manualPagination]] و [[manualFiltering]] بيقولوا للجدول «متعملش حاجة بنفسك»، والـ state بتروح في الـ key بتاع React Query.

v9 (نزلت ٢٠٢٦) غيّرت الـ API: [[useTable]] بدل [[useReactTable]]، والـ features بتتسجّل صريحة بـ [[tableFeatures({...})]]، و [[<table.FlexRender>]] للرسم. أغلب الكود الموجود (ومنه أمثلة shadcn القديمة) v8، فخد بالك من الفرق في آخر الدرس.`,
          example: R`import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { createColumnHelper, rowSortingFeature, rowPaginationFeature, columnFilteringFeature, tableFeatures, useTable, type SortingState, type PaginationState, type ColumnFiltersState } from '@tanstack/react-table'

type Order = { id: string; customer: string; total: number; status: 'paid' | 'pending' }
const features = tableFeatures({ rowSortingFeature, rowPaginationFeature, columnFilteringFeature })
const col = createColumnHelper<typeof features, Order>()
const columns = col.columns([
  col.accessor('customer', { header: 'Customer' }),
  col.accessor('total', { header: 'Total', cell: info => info.getValue().toLocaleString('ar-EG') }),
  col.accessor('status', { header: 'Status', enableSorting: false }),
])
const EMPTY: Order[] = []
export function OrdersTable() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 20 })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const toFirstPage = () => setPagination(p => ({ ...p, pageIndex: 0 }))
  const query = useQuery({ queryKey: ['orders', { pagination, sorting, columnFilters }], queryFn: () => fetchOrders(pagination, sorting, columnFilters), placeholderData: keepPreviousData })
  const table = useTable({
    features, columns,
    data: query.data?.rows ?? EMPTY,
    rowCount: query.data?.rowCount,
    getRowId: row => row.id,
    state: { sorting, pagination, columnFilters },
    onSortingChange: updater => { setSorting(updater); toFirstPage() },
    onPaginationChange: setPagination,
    onColumnFiltersChange: updater => { setColumnFilters(updater); toFirstPage() },
    manualSorting: true, manualPagination: true, manualFiltering: true,
  })
  return (
    <>
      <input aria-label="Filter customer" value={(table.getColumn('customer')?.getFilterValue() as string) ?? ''} onChange={e => table.getColumn('customer')?.setFilterValue(e.target.value)} />
      <table>
        <thead>{table.getHeaderGroups().map(g => <tr key={g.id}>{g.headers.map(h => <th key={h.id}><button onClick={h.column.getToggleSortingHandler()} disabled={!h.column.getCanSort()}><table.FlexRender header={h} /></button></th>)}</tr>)}</thead>
        <tbody>{table.getRowModel().rows.map(row => <tr key={row.id}>{row.getAllCells().map(cell => <td key={cell.id}><table.FlexRender cell={cell} /></td>)}</tr>)}</tbody>
      </table>
      <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</button>
      <span>Page {pagination.pageIndex + 1} of {table.getPageCount()}</span>
      <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</button>
    </>
  )
}`,
          try: R`[[npm i @tanstack/react-table]]، واكتب [[fetchOrders]] يبني [[?page=1&size=20&sort=total:desc&customer=a]] ويرجّع [[{ rows, rowCount }]]، واعمل handler في MSW. دوس Next، وبعدين عنوان Total، وبعدين اكتب في الفلتر، وتابع الطلبات في Network ورقم الصفحة. وضيف [[aria-sort]] على الـ [[<th>]].`,
          flag: "script",
          deep: {
            why: R`لوحات الأدمن كلها جداول: طلبات، ومستخدمين، ومنتجات، بآلاف الصفوف. الترتيب والفلترة والـ pagination بإيدك معناهم state كتير و bugs (الصفحة مبترجعش لـ 1 مع فلتر جديد، والترتيب على الصفحة الحالية بس). المكتبة بتدير الـ state والمنطق، وانت بتتحكم في الشكل بالكامل.`,
            how: R`الـ features: v9 مبتضمّنش كل حاجة افتراضيًا (عشان الحجم)، فبتسجّل اللي محتاجه. من غير [[rowSortingFeature]]، [[getToggleSortingHandler]] مش موجودة أصلًا. ولو الترتيب على الفرونت (بيانات قليلة)، بتسجّل كمان [[sortedRowModel: createSortedRowModel()]]. هنا مش محتاجينه لأن [[manualSorting]].

الـ state: كل slice (sorting و pagination و columnFilters) في [[useState]]، وبتتبعت في [[state]] ومعاها [[on*Change]]. الـ callback بياخد updater (قيمة أو دالة)، و setState بتاعة React بتقبل الاتنين. والـ state نفسها في الـ queryKey، فأي تغيير بيعمل طلب جديد، و [[keepPreviousData]] بيسيب الصفحة القديمة ظاهرة لحد ما الجديدة توصل بدل ما الجدول يفضى.

الـ manual: [[manualPagination]] معناها «الـ data اللي جاية دي الصفحة الحالية بالفعل»، و [[rowCount]] بيقوله العدد الكلي عشان [[getPageCount()]] و [[getCanNextPage()]] يتحسبوا. ومع manual، الجدول مبيرجّعش الصفحة لـ 0 لوحده لما الترتيب أو الفلتر يتغير، عشان كده [[toFirstPage()]] في الـ callbacks (من غيرها: تبقى في صفحة ٢ وتفلتر فتشوف صفحة ٢ من النتايج الجديدة).

الترتيب: أول دوسة على عمود رقمي بتبقى desc (TanStack بيبدأ الأرقام من الأكبر)، والنصوص asc. و [[enableSorting: false]] للأعمدة اللي مبتترتبش.

v8 مقابل v9: في v8 كنت تكتب [[useReactTable({ data, columns, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel() })]] و [[flexRender(header.column.columnDef.header, header.getContext())]] و [[createColumnHelper<Order>()]]. في v9 [[useTable({ features, columns, data })]] و [[<table.FlexRender header={h} />]] و [[createColumnHelper<typeof features, Order>()]]، والـ core row model تلقائي. وفيه [[useLegacyTable]] في [[@tanstack/react-table/legacy]] كجسر مؤقت للنقل.

والـ data و columns و features لازم مراجعهم ثابتة (برا الـ component أو من الـ query)، و [[EMPTY]] ثابتة لنفس السبب: [[?? []]] جوه الـ render بيعمل array جديدة كل مرة والجدول يعيد حساب كل حاجة.`,
            when: R`أي جدول فيه أكتر من كام صف وفيه ترتيب أو فلترة أو اختيار صفوف. من السيرفر لما البيانات أكتر من اللي ينفع يتحمّل مرة واحدة (آلاف)، ومن الفرونت لما تبقى مئات. ولو محتاج Excel كامل (تعديل خلايا، و grouping ضخم)، AG Grid.`,
            mistakes: R`[[manualPagination]] من غير [[rowCount]] فعدد الصفحات غلط. والـ state مش في الـ queryKey فالجدول بيتغير والبيانات لأ. وتنسى ترجع لصفحة 1 مع فلتر جديد. وتنسخ [[query.data.rows]] في useState. و [[data: query.data?.rows ?? []]] جوه الـ render. والفلتر بيعمل طلب مع كل حرف: debounce قيمة الفلتر (زي درس custom hook) قبل ما تحطها في الـ state. ونسخ مثال v8 من النت في مشروع v9 (أو العكس) وتستغرب إن [[getCoreRowModel]] مش موجودة.`
          },
          teach: R`## الفكرة: الجدول بيرسم، والسيرفر بيرتّب ويقسّم ويفلتر

[[OrdersTable]] جدول طلبات فيه ٣ حاجات بيتحكم فيها المستخدم: الترتيب (دوسة على عنوان عمود)، والفلتر (خانة اسم العميل)، والصفحة (Previous و Next). التلت حاجات دول state عندنا، وبتتبعت للسيرفر في الـ URL، والسيرفر بيرجّع ٢٠ صف بس ومعاهم العدد الكلي. TanStack Table هنا شغلته يدير الـ state ويحسب «فيه صفحة جاية؟» و «العمود ده بيترتب؟»، ويسيبلك الـ HTML.

اتشغّل في Vite 8.3 + React 19.3 + TanStack Table 9.2.6 + React Query 5.104 في Chrome headless (بـ Playwright)، والسيرفر fetch مزيف فيه ٤٥ طلب وبيسجّل كل URL بيوصله.

---

## ١. الـ imports

~~~text OrdersTable.tsx
import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
~~~

- [[useState]] للـ state بتاعة الجدول.
- [[useQuery]] بيجيب البيانات ويكيّشها (درس useQuery). و [[keepPreviousData]] دالة جاهزة بنستخدمها تحت عشان الجدول ميفضاش وهو بيجيب الصفحة الجديدة.

~~~text OrdersTable.tsx
import { createColumnHelper, rowSortingFeature, rowPaginationFeature, columnFilteringFeature, tableFeatures, useTable, type SortingState, type PaginationState, type ColumnFiltersState } from '@tanstack/react-table'
~~~

| الاسم | هو إيه |
|---|---|
| [[useTable]] | الـ hook اللي بيعمل الجدول (اسمه في v8 كان [[useReactTable]]) |
| [[tableFeatures]] | بتجمع الـ features اللي هتسجّلها |
| [[rowSortingFeature]] و [[rowPaginationFeature]] و [[columnFilteringFeature]] | الترتيب والصفحات والفلترة. v9 مبيحطش أي feature لوحده عشان الـ bundle يفضل صغير |
| [[createColumnHelper]] | بيساعدك تعرّف الأعمدة بأنواع TypeScript صح |
| [[type SortingState]] وأخواتها | أنواع بس. كلمة [[type]] جوه الـ import معناها «ده نوع، امسحه من الـ JavaScript النهائي» |

---

## ٢. شكل الصف والأعمدة (برا الـ component)

~~~text OrdersTable.tsx
type Order = { id: string; customer: string; total: number; status: 'paid' | 'pending' }
~~~

كل طلب جاي من السيرفر شكله كده. [[status: 'paid' | 'pending']] معناها الحالة واحدة من الكلمتين دول بس (union type).

~~~text OrdersTable.tsx
const features = tableFeatures({ rowSortingFeature, rowPaginationFeature, columnFilteringFeature })
const col = createColumnHelper<typeof features, Order>()
~~~

- [[features]]: object فيه التلت features. [[{ rowSortingFeature, ... }]] اختصار لـ [[{ rowSortingFeature: rowSortingFeature, ... }]].
- [[typeof features]]: «نوع المتغير ده». الـ helper محتاج يعرف الـ features عشان TypeScript يعرف إن [[enableSorting]] مثلًا موجودة (لأن الترتيب متسجّل)، ومحتاج [[Order]] عشان يعرف أسماء الخانات.

~~~text OrdersTable.tsx
const columns = col.columns([
  col.accessor('customer', { header: 'Customer' }),
  col.accessor('total', { header: 'Total', cell: info => info.getValue().toLocaleString('ar-EG') }),
  col.accessor('status', { header: 'Status', enableSorting: false }),
])
~~~

- [[col.accessor('customer', ...)]]: عمود بيقرا الخانة [[customer]] من كل صف. ولو كتبت اسم مش موجود في [[Order]] (زي [['name']]) TypeScript بيرفض. واسم الخانة بيبقى الـ [[id]] بتاع العمود، وده اللي هيروح للسيرفر في الترتيب والفلتر.
- [[header]]: النص اللي في رأس العمود.
- [[cell]]: دالة بترسم الخلية. [[info.getValue()]] بترجّع قيمة الخانة ([[number]] هنا)، و [[toLocaleString('ar-EG')]] بتكتبها بأرقام عربي وفاصل آلاف. من التشغيل: [[1000]] طلعت «١٬٠٠٠» و [[8919]] طلعت «٨٬٩١٩».
- [[enableSorting: false]]: العمود ده مش بيترتب، فالزرار بتاعه هيبقى disabled.

~~~text OrdersTable.tsx
const EMPTY: Order[] = []
~~~

array فاضية **ثابتة** للوقت اللي مفيش فيه بيانات. ليه مش [[[]]] جوه الـ render؟ لأن [[[]]] بتعمل array جديدة كل render، والجدول بيقارن بالمرجع، فيفتكر إن الـ data اتغيرت ويعيد حساب كل حاجة. ونفس السبب الأعمدة والـ features برا الـ component.

---

## ٣. الـ state

~~~text OrdersTable.tsx
const [sorting, setSorting] = useState<SortingState>([])
const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 20 })
const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
~~~

| الـ state | شكلها | مثال بعد ما المستخدم يعمل حاجة |
|---|---|---|
| [[sorting]] | array من [[{ id, desc }]] | [[[{ id: 'total', desc: true }]]] |
| [[pagination]] | [[{ pageIndex, pageSize }]] | [[{ pageIndex: 1, pageSize: 20 }]] يعني الصفحة التانية |
| [[columnFilters]] | array من [[{ id, value }]] | [[[{ id: 'customer', value: 'a' }]]] |

[[pageIndex]] بيبدأ من [[0]] (index = رقم الترتيب من صفر)، عشان كده تحت بنكتب [[pageIndex + 1]] للمستخدم وللسيرفر.

~~~text OrdersTable.tsx
const toFirstPage = () => setPagination(p => ({ ...p, pageIndex: 0 }))
~~~

دالة بترجّع لأول صفحة. [[p => ...]] updater بياخد الـ pagination الحالية، و [[{ ...p, pageIndex: 0 }]] object جديد فيه كل خانات [[p]] (الـ [[...]] اسمه spread) بس [[pageIndex]] بقت 0. يعني [[pageSize]] تفضل زي ما هي.

---

## ٤. الطلب

~~~text OrdersTable.tsx
const query = useQuery({ queryKey: ['orders', { pagination, sorting, columnFilters }], queryFn: () => fetchOrders(pagination, sorting, columnFilters), placeholderData: keepPreviousData })
~~~

- [[queryKey]]: اسم الكاش. حطينا فيه التلت states، فأي تغيير في الصفحة أو الترتيب أو الفلتر يبقى key جديد، يعني React Query يعمل طلب جديد لوحده. ولو رجعت لصفحة شفتها قبل كده، بتيجي من الكاش.
- [[queryFn]]: الدالة اللي بتجيب (تحت في الـ solCode).
- [[placeholderData: keepPreviousData]]: وقت ما الـ key الجديد لسه بيتحمّل، اعرض بيانات الـ key اللي فات. من غيرها الجدول يفضى لحظة مع كل دوسة Next.

---

## ٥. [[useTable]]: ربط كل ده بالجدول

~~~text OrdersTable.tsx
const table = useTable({
  features, columns,
  data: query.data?.rows ?? EMPTY,
  rowCount: query.data?.rowCount,
  getRowId: row => row.id,
~~~

- [[features, columns]]: اختصار [[features: features, columns: columns]].
- [[query.data?.rows]]: [[?.]] (optional chaining) معناها «لو [[query.data]] لسه [[undefined]] (أول تحميل) متقعش، رجّع [[undefined]]». و [[?? EMPTY]] معناها «لو اللي على الشمال [[undefined]] أو [[null]] خد [[EMPTY]]».
- [[rowCount]]: العدد الكلي اللي على السيرفر (٤٥ هنا). الجدول مش شايف غير ٢٠ صف، فمن غير الرقم ده ميعرفش يحسب عدد الصفحات.
- [[getRowId]]: بيقول للجدول id كل صف يتاخد منين. من غيره الـ id بيبقى ترتيب الصف في [[data]] ([["0"]] و [["1"]]...)، فالصف اللي في أول الصفحة بياخد نفس الـ id أيًا كان الطلب اللي فيه. معاه الـ id بيبقى [[id]] الطلب نفسه ([["a"]] و [["b"]] في تجربتنا بدل [["0"]] و [["1"]])، فـ [[key={row.id}]] تحت بيمشي مع الطلب لما الترتيب أو الصفحة تتغير، وأي state جوه الصف (checkbox مختار مثلًا) متتنقلش لطلب تاني.

~~~text OrdersTable.tsx
  state: { sorting, pagination, columnFilters },
  onSortingChange: updater => { setSorting(updater); toFirstPage() },
  onPaginationChange: setPagination,
  onColumnFiltersChange: updater => { setColumnFilters(updater); toFirstPage() },
~~~

ده اسمه **controlled state**: الجدول مش بيمسك الـ state لنفسه، بيقراها من [[state]]، ولما المستخدم يدوس حاجة بينادي [[on...Change]] وانت اللي بتحدّث.

- [[updater]]: الجدول بيبعت يا إما القيمة الجديدة، يا إما دالة بتحسبها من القديمة. و [[setSorting]] بتاعة React بتقبل الشكلين، فبنباصيه زي ما هو.
- مع الترتيب والفلتر بننادي [[toFirstPage()]] كمان. ليه؟ لو انت في صفحة ٢ وغيرت الترتيب، المفروض تشوف أول النتايج الجديدة مش صفحة ٢ منها.
- [[onPaginationChange: setPagination]]: هنا مفيش حاجة زيادة، فبنباصي [[setPagination]] على طول.

~~~text OrdersTable.tsx
  manualSorting: true, manualPagination: true, manualFiltering: true,
})
~~~

[[manual]] معناها «متعملهاش انت». من غيرها الجدول هيرتّب ويقسّم ويفلتر الـ ٢٠ صف اللي معاه، وده غلط لأنهم صفحة واحدة من ٤٥. مع [[manual]] بيعتبر [[data]] هي النتيجة النهائية ويرسمها زي ما هي.

---

## ٦. الـ JSX

### خانة الفلتر

~~~text OrdersTable.tsx
<input aria-label="Filter customer" value={(table.getColumn('customer')?.getFilterValue() as string) ?? ''} onChange={e => table.getColumn('customer')?.setFilterValue(e.target.value)} />
~~~

من جوه لبرة:

1. [[table.getColumn('customer')]]: هات عمود العميل. ممكن يرجّع [[undefined]] لو الاسم غلط، عشان كده [[?.]].
2. [[.getFilterValue()]]: قيمة الفلتر الحالية من [[columnFilters]]. نوعها [[unknown]] (الجدول ميعرفش انت حاطط إيه)، فـ [[as string]] بتقول لـ TypeScript «أنا عارف إنها نص».
3. [[?? '']]: لو مفيش فلتر، الخانة فاضية مش [[undefined]] (عشان الخانة تفضل controlled).
4. [[setFilterValue(e.target.value)]]: مع كل حرف، الجدول بيحسب الـ [[columnFilters]] الجديدة وينادي [[onColumnFiltersChange]].
5. [[aria-label]]: اسم الخانة لقارئ الشاشة، لأن مفيش [[<label>]].

### الـ headers

~~~text OrdersTable.tsx
<thead>{table.getHeaderGroups().map(g => <tr key={g.id}>{g.headers.map(h => <th key={h.id}><button onClick={h.column.getToggleSortingHandler()} disabled={!h.column.getCanSort()}><table.FlexRender header={h} /></button></th>)}</tr>)}</thead>
~~~

- [[getHeaderGroups()]]: صفوف الـ headers. هنا صف واحد، بس لو فيه أعمدة متجمعة تحت عنوان واحد بيبقوا أكتر. كل صف [[<tr>]]، وكل [[h]] جواه [[<th>]].
- [[h.column.getToggleSortingHandler()]]: بيرجّع دالة جاهزة للـ [[onClick]] بتقلب الترتيب: مفيش، وبعدين اتجاه، وبعدين العكس، وبعدين مفيش تاني.
- [[!h.column.getCanSort()]]: [[!]] يعني «عكس». العمود اللي مبيترتبش ([[status]]) الزرار بتاعه disabled.
- [[<table.FlexRender header={h} />]]: بيرسم الـ [[header]] اللي كتبته في الأعمدة، سواء نص أو دالة بترجّع JSX.

### الصفوف

~~~text OrdersTable.tsx
<tbody>{table.getRowModel().rows.map(row => <tr key={row.id}>{row.getAllCells().map(cell => <td key={cell.id}><table.FlexRender cell={cell} /></td>)}</tr>)}</tbody>
~~~

[[getRowModel().rows]] الصفوف النهائية اللي هتترسم (مع [[manual]] هي نفس [[data]]). و [[key={row.id}]] هو [[id]] الطلب بفضل [[getRowId]] اللي فوق. و [[row.getAllCells()]] خلية لكل عمود، و [[FlexRender cell]] بينادي الـ [[cell]] اللي في تعريف العمود (عشان كده Total طالع بالعربي).

### الصفحات

~~~text OrdersTable.tsx
<button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</button>
<span>Page {pagination.pageIndex + 1} of {table.getPageCount()}</span>
<button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</button>
~~~

- [[previousPage()]] و [[nextPage()]] بيغيّروا [[pageIndex]] عن طريق [[onPaginationChange]].
- [[getPageCount()]]: [[Math.ceil(rowCount / pageSize)]]، يعني ٤٥ ÷ ٢٠ = ٢.٢٥ وبتتقرّب لفوق: ٣ صفحات. ([[Math.ceil]] = تقريب لفوق.)
- [[getCanNextPage()]]: «فيه صفحة بعد دي؟» محسوبة من نفس الرقم.

---

## ٧. الـ solCode: [[fetchOrders]]

~~~text OrdersTable.tsx
async function fetchOrders(p: PaginationState, s: SortingState, f: ColumnFiltersState): Promise<{ rows: Order[]; rowCount: number }> {
  const params = new URLSearchParams({ page: String(p.pageIndex + 1), size: String(p.pageSize) })
~~~

- [[async]] و [[Promise<...>]]: الدالة بترجّع promise هتبقى [[{ rows, rowCount }]].
- [[URLSearchParams]]: object بيبني الجزء اللي بعد [[?]] في الـ URL ويعمل encoding للحروف الخاصة. [[String(...)]] لأن القيم لازم تبقى نصوص. والـ [[+ 1]] عشان السيرفر بيعد الصفحات من 1.

~~~text OrdersTable.tsx
  if (s[0]) params.set('sort', $__bt$__{s[0].id}:$__{s[0].desc ? 'desc' : 'asc'}$__bt)
  for (const filter of f) params.set(filter.id, String(filter.value))
~~~

- [[s[0]]]: أول (ووحيد) ترتيب. لو الـ array فاضية بيبقى [[undefined]] والـ [[if]] متدخلش.
- الـ template string بتعمل [[total:desc]]. و [[? :]] هو الـ ternary: لو [[desc]] true اكتب [[desc]]، وإلا [[asc]].
- [[for (const filter of f)]]: لف على كل فلتر وحطه باسم العمود: [[customer=a]].

~~~text OrdersTable.tsx
  const res = await fetch($__bt/api/orders?$__{params}$__bt)
  if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt)
  return res.json()
}
~~~

[[$__{params}]] بتنادي [[params.toString()]] لوحدها. و [[res.ok]] بتبقى [[false]] لو الـ status مش 2xx، فبنرمي error عشان React Query يعرف إن الطلب فشل (fetch نفسه مبيرميش error على 404 أو 500).

---

## ٨. التشغيل: الطلبات اللي وصلت للسيرفر بالترتيب

| اللي عملناه | الـ URL اللي اتبعت | اللي ظهر |
|---|---|---|
| فتح الصفحة | [[/api/orders?page=1&size=20]] | «Page 1 of 3»، و Previous مقفول، و Status مقفول |
| Next | [[/api/orders?page=2&size=20]] | «Page 2 of 3» |
| دوسة على Total | [[/api/orders?page=1&size=20&sort=total%3Adesc]] | رجع لصفحة 1، وأول صف «٤٩٬٤٣٦» (الأكبر) |
| دوسة تانية على Total | [[...&sort=total%3Aasc]] | الأصغر الأول «١٬٠٠٠» |
| Next | [[/api/orders?page=2&size=20&sort=total%3Aasc]] | «Page 2 of 3» |
| كتبنا [[a]] في الفلتر | [[/api/orders?page=1&size=20&sort=total%3Aasc&customer=a]] | رجع لصفحة 1، و «Page 1 of 2» |
| كتبنا [[al]] | [[...&customer=al]] | «Page 1 of 1» و ٥ صفوف |

حاجات تلاحظها:

- [[%3A]] هي الـ [[:]] بعد الـ encoding بتاع [[URLSearchParams]]. السيرفر لما يقرا الـ param بيرجّعها [[total:desc]].
- أول دوسة على Total (رقم) طلعت [[desc]]، وأول دوسة على Customer (نص) طلعت [[asc]]: TanStack بيبدأ الأرقام من الأكبر والنصوص من الأول.
- الترتيب والفلتر رجّعوا الصفحة لـ 1 بسبب [[toFirstPage()]].
- كل حرف في الفلتر عمل طلب. في التطبيق الحقيقي اعمل debounce للقيمة.

وبعد ما ضفنا الـ [[aria-sort]] من الـ try على الـ [[<th>]]، الـ headers بعد الدوسة الأولى كانت:

~~~text الناتج (Chrome)
["Customer", "Total[descending]", "Status(disabled)"]
~~~

وفي الـ Console وقت الفلترة (dev بس) طلع تحذير:

~~~text الـ Console
filterFn 'includesString' (auto) for column 'customer' is not registered
~~~

ده لأن [[setFilterValue]] بيدوّر على دالة الفلترة الافتراضية للنصوص، واحنا مسجّلناش دوال فلترة على الفرونت لأن السيرفر هو اللي بيفلتر. مع [[manualFiltering]] ملوش أي تأثير على النتيجة، ومبيظهرش في الـ production build.

---

## v8 مقابل v9

| | v8 (أغلب الأمثلة على النت) | v9 (الدرس ده) |
|---|---|---|
| الـ hook | [[useReactTable]] | [[useTable]] |
| الـ features | كلها موجودة | بتسجّلها بـ [[tableFeatures]] |
| الـ row model الأساسي | [[getCoreRowModel: getCoreRowModel()]] لازم | تلقائي |
| الرسم | [[flexRender(h.column.columnDef.header, h.getContext())]] | [[<table.FlexRender header={h} />]] |
| الـ helper | [[createColumnHelper<Order>()]] | [[createColumnHelper<typeof features, Order>()]] |

وللنقل بالتدريج فيه [[useLegacyTable]] من [[@tanstack/react-table/legacy]].

---

## الخلاصة

| الحتة | دورها |
|---|---|
| ٣ [[useState]] | الترتيب والصفحة والفلتر عندك انت (controlled) |
| الـ state في الـ [[queryKey]] | أي تغيير = طلب جديد |
| [[keepPreviousData]] | الجدول ميفضاش بين الصفحات |
| [[manual...: true]] + [[rowCount]] | السيرفر بيعمل الشغل، والجدول بيحسب عدد الصفحات من العدد الكلي |
| [[toFirstPage()]] | ترتيب أو فلتر جديد يرجّعك لأول صفحة |
| [[EMPTY]] والأعمدة برا الـ component | مراجع ثابتة، فمفيش حساب على الفاضي |`,
          lines: [
            R`[[useState]] هيمسك state الجدول التلاتة: الترتيب والصفحة والفلاتر. احنا اللي ماسكينها مش الجدول، عشان نقدر نحطها في الـ queryKey ونبعتها للسيرفر.`,
            R`[[useQuery]] بيجيب صفحة البيانات من السيرفر ويكيّشها، و [[keepPreviousData]] دالة جاهزة بتسيب الصفحة القديمة ظاهرة وانت مستني الجديدة، فالجدول ميفضاش ويرعش مع كل ضغطة.`,
            R`من TanStack Table v9: [[createColumnHelper]] لتعريف الأعمدة بأنواع صح، والـ features التلاتة اللي هنسجّلها، و [[tableFeatures]] اللي بتجمعها، و [[useTable]] الـ hook نفسه. والأنواع التلاتة هي شكل كل state: [[SortingState]] الأعمدة واتجاه ترتيبها، و [[PaginationState]] رقم الصفحة وحجمها، و [[ColumnFiltersState]] الفلاتر.`,
            R`شكل الصف الواحد اللي جاي من السيرفر. الـ helper بيستخدمه عشان [[col.accessor('customer')]] يتأكد إن الحقل موجود فعلًا، و [[info.getValue()]] يعرف إن [[total]] رقم.`,
            R`بيسجّل الـ features اللي الجدول محتاجها بس: الترتيب والصفحات والفلترة. v9 مبيحطش أي feature لوحده عشان الـ bundle يفضل صغير، فمن غير [[rowSortingFeature]] مثلًا دالة [[getToggleSortingHandler]] مش هتبقى موجودة أصلًا. ومعمول برّه الـ component عشان مرجعه يفضل ثابت.`,
            R`helper بيعرف الـ features ونوع الصف [[Order]]، فكل عمود بتعرّفه بيه بيتأكد من اسم الحقل ونوع قيمته وانت بتكتب، مش لما الصفحة تقع.`,
            R`قايمة الأعمدة، معمولة برّه الـ component عشان مرجعها يفضل ثابت. لو اتعرّفت جوه هتتعمل array جديدة مع كل render، والجدول يفتكر إن الأعمدة اتغيرت ويعيد حساب كل حاجة.`,
            R`عمود بيقرا [[customer]] من كل صف، و [[header]] النص اللي فوقه. ومن غير [[cell]] الخلية بتعرض القيمة زي ما هي. ده العمود اللي هنربط بيه خانة الفلتر تحت.`,
            R`عمود [[total]]، و [[cell]] دالة بتقرر الخلية تتعرض إزاي: [[info.getValue()]] بيرجّع الرقم، و [[toLocaleString('ar-EG')]] بيكتبه بأرقام عربي وفاصل آلاف (12500 تبقى ١٢٬٥٠٠). القيمة نفسها بتفضل رقم، فالترتيب مبيتأثرش بالتنسيق.`,
            R`عمود الحالة، و [[enableSorting: false]] بيقفل الترتيب عليه، فـ [[getCanSort()]] بترجّع [[false]] وزرار العنوان بتاعه هيبقى مقفول تحت. مفيد لعمود السيرفر مبيعرفش يرتّب بيه.`,
            R`قفلة قايمة الأعمدة.`,
            R`array فاضية ثابتة برّه الـ component، نستخدمها لحد ما البيانات توصل. لو كتبنا array فاضية جديدة جوه الـ render هتبقى array مختلفة مع كل render، والجدول بيقارن بالمرجع فيفتكر إن الـ data اتغيرت ويعيد حساب الصفوف كل مرة.`,
            R`الـ component اللي بيجمع كل حاجة: الـ state والطلب والجدول والرسم.`,
            R`الترتيب الحالي، بيبدأ فاضي يعني «زي ما السيرفر يرجّع». لما المستخدم يدوس عنوان عمود بيبقى فيه عنصر زي [[{ id: 'total', desc: true }]].`,
            R`الصفحة الحالية: [[pageIndex]] بيبدأ من 0 (عشان كده المعروض للمستخدم [[pageIndex + 1]])، و [[pageSize]] عدد الصفوف في الصفحة. الاتنين بيتبعتوا للسيرفر.`,
            R`الفلاتر الحالية، فاضية في الأول. لما حد يكتب في خانة الفلتر بيبقى فيها عنصر فيه id العمود والكلام المكتوب.`,
            R`دالة صغيرة بترجّع لأول صفحة وتسيب [[pageSize]] زي ما هو، وبتستخدم updater ([[p => ...]]) عشان تبني على آخر قيمة. محتاجينها لأن مع [[manualPagination]] الجدول مبيرجّعش لصفحة 0 لوحده لما الترتيب أو الفلتر يتغير.`,
            R`الـ queryKey فيه الـ state التلاتة، فأي تغيير في الترتيب أو الصفحة أو الفلتر يبقى key جديد وطلب جديد، ولو رجعت لصفحة شفتها قبل كده بتيجي من الكاش فورًا. و [[placeholderData: keepPreviousData]] بيسيب الصفحة القديمة ظاهرة لحد ما الجديدة توصل بدل ما الجدول يفضى.`,
            R`بيبني الجدول من الإعدادات اللي جاية ويرجّع object فيه كل اللي محتاجينه للرسم: الـ headers والصفوف ودوال الصفحات. مبيرسمش أي HTML (headless)، والرسم علينا تحت.`,
            R`الـ features المسجّلة والأعمدة، والاتنين ثابتين برّه الـ component.`,
            R`الصفوف اللي السيرفر رجّعها للصفحة الحالية، ولو لسه مفيش رد بنبعت [[EMPTY]] الثابتة. و [[?.]] لأن [[query.data]] بيبقى [[undefined]] في أول تحميل.`,
            R`العدد الكلي للصفوف عند السيرفر، مش عدد الصفحة دي بس. من غيره الجدول ميعرفش في كام صفحة، فـ [[getPageCount()]] و [[getCanNextPage()]] يطلعوا غلط.`,
            R`بيقول للجدول ياخد id كل صف من [[id]] الطلب. من غيره الـ id بيبقى ترتيب الصف في [[data]] (0 و 1 و...)، فلما الصفحة أو الترتيب يتغير، [[key]] بتاع أول صف يفضل [["0"]] مع إن الطلب اللي فيه اتغير، و React يعيد استخدام نفس الـ [[<tr>]] وأي state جواه لطلب تاني.`,
            R`بنقول للجدول إن الـ state دي احنا اللي ماسكينها (controlled)، فهو بيقراها من هنا بدل ما يمسك نسخة جواه. وده اللي بيخلي نفس القيم تروح للجدول وللـ queryKey.`,
            R`لما المستخدم يغيّر الترتيب الجدول بينادي الدالة دي بـ updater (قيمة أو دالة)، و [[setSorting]] بتاعة React بتقبل الاتنين. وبعدها بنرجع لأول صفحة، لأن صفحة 5 من ترتيب قديم ملهاش معنى في الترتيب الجديد.`,
            R`تغيير الصفحة (Next و Previous) بيروح لـ [[setPagination]] مباشرة، ومن غير رجوع لأول صفحة طبعًا.`,
            R`فلتر جديد: حدّث الفلاتر وارجع لأول صفحة، عشان لو كنت في صفحة 7 والفلتر الجديد نتايجه صفحتين متشوفش صفحة فاضية.`,
            R`بنقول للجدول «متعملش انت الترتيب ولا التقسيم ولا الفلترة، الـ data اللي جاية دي جاهزة من السيرفر». من غيرهم الجدول هيرتّب ويقسّم ويفلتر الـ 20 صف اللي عنده بس، والنتيجة تبقى غلط.`,
            R`قفلة إعدادات [[useTable]].`,
            R`بداية الـ JSX، والقوس عشان يتكتب على كذا سطر.`,
            R`Fragment بيلم الفلتر والجدول وزراير الصفحات من غير ما يزوّد عنصر في الـ DOM، لأن الـ component لازم يرجّع حاجة واحدة.`,
            R`خانة controlled مربوطة بعمود العميل: [[getFilterValue()]] بيرجّع الفلتر الحالي، ولو مفيش بيرجّع [[undefined]] فـ [[?? '']] بتخليها نص فاضي. و [[setFilterValue]] بتنادي [[onColumnFiltersChange]] اللي فوق مع كل حرف، فيتعمل طلب جديد (في مشروع حقيقي حط debounce). و [[aria-label]] اسم للخانة يقراه قارئ الشاشة.`,
            R`عنصر الجدول العادي في HTML. TanStack مبيرسمش حاجة، فاحنا اللي بنكتب [[<table>]] و [[<thead>]] و [[<tbody>]].`,
            R`[[getHeaderGroups()]] بيرجّع صفوف العناوين (صف واحد هنا)، ولكل عنوان [[<th>]] جواه زرار. [[getToggleSortingHandler()]] بتتنادى وقت الرسم عشان ترجّع handler جاهز، والـ handler ده هو اللي بيتحط في [[onClick]] ويقلب الترتيب (تصاعدي، تنازلي، من غير). و [[disabled]] لو [[getCanSort()]] رجّعت [[false]] زي عمود الحالة. و [[<table.FlexRender header={h} />]] بيرسم العنوان زي ما اتعرّف في العمود. والـ [[key]] على كل [[tr]] و [[th]] عشان React يعرف كل عنصر لما القايمة تتغير.`,
            R`[[getRowModel().rows]] صفوف الصفحة الحالية، ولكل صف [[getAllCells()]] بترجّع خلاياه بترتيب الأعمدة، و [[<table.FlexRender cell={cell} />]] بيرسم الخلية بالـ [[cell]] اللي في تعريف العمود (زي الرقم العربي). و [[key={row.id}]] هنا [[id]] الطلب نفسه بفضل [[getRowId]] اللي فوق، فكل [[<tr>]] بيمشي مع طلبه، و [[cell.id]] فريد لكل خلية في الصف.`,
            R`قفلة الجدول. زراير الصفحات اللي تحت برّه الـ [[<table>]] عشان مش صفوف بيانات.`,
            R`[[previousPage()]] بترجع صفحة واحدة عن طريق [[onPaginationChange]]. و [[disabled]] لما [[getCanPreviousPage()]] تبقى [[false]]، يعني احنا في أول صفحة. والـ arrow function عشان تتنادى مع الضغطة مش وقت الرسم.`,
            R`[[pageIndex + 1]] لأن العدّ بيبدأ من 0 والمستخدم بيعد من 1. و [[getPageCount()]] بيتحسب من [[rowCount]] و [[pageSize]]: 45 صف على 20 يبقوا 3 صفحات.`,
            R`[[nextPage()]] بتروح للصفحة اللي بعدها، والزرار مقفول لما [[getCanNextPage()]] تبقى [[false]] (آخر صفحة)، وده بيتحسب صح بس عشان بعتنا [[rowCount]].`,
            R`قفلة الـ Fragment اللي لافف الفلتر والجدول والزراير.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[OrdersTable]].`,
          ],
          sol: R`الطلبات بالترتيب (متجرّبة في اختبار بـ MSW):
[[?page=1&size=20]] ثم Next [[?page=2&size=20]] ثم دوسة Total [[?page=1&size=20&sort=total%3Adesc]] (رجع لصفحة 1، وأول دوسة على رقم desc، و [[%3A]] هي الـ [[:]] بعد الـ encoding)، ثم حرف في الفلتر [[...&customer=a]]. ومع [[rowCount: 45]] بيكتب «Page 1 of 3».

الـ [[aria-sort]]: [[ascending]] أو [[descending]] من [[h.column.getIsSorted()]]، ومش موجودة لو مش متربّت. من غير [[toFirstPage]] هتلاقي الترتيب بيبعت [[page=2]].`,
          solCode: R`async function fetchOrders(p: PaginationState, s: SortingState, f: ColumnFiltersState): Promise<{ rows: Order[]; rowCount: number }> {
  const params = new URLSearchParams({ page: String(p.pageIndex + 1), size: String(p.pageSize) })
  if (s[0]) params.set('sort', $__bt$__{s[0].id}:$__{s[0].desc ? 'desc' : 'asc'}$__bt)
  for (const filter of f) params.set(filter.id, String(filter.value))
  const res = await fetch($__bt/api/orders?$__{params}$__bt)
  if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt)
  return res.json()
}
// <th aria-sort={h.column.getIsSorted() === 'asc' ? 'ascending' : h.column.getIsSorted() === 'desc' ? 'descending' : undefined}>`
        },
        {
          cmd: "react-i18next",
          title: "تطبيق بأكتر من لغة",
          desc: R`react-i18next بيحط كل النصوص في ملفات JSON لكل لغة، وفي الـ component بتنادي [[t('cart.title')]] بدل ما تكتب النص. [[useTranslation]] بيدّيك [[t]] و [[i18n]]، و [[i18n.changeLanguage('ar')]] بيغيّر اللغة وكل component بيستخدم t بيعيد الرسم.

المتغيرات بتتكتب [[{{name}}]] جوه النص، والجمع بيتظبط لوحده حسب [[count]] بلواحق زي [[_one]] و [[_other]]، والعربي ليه ٦ أشكال. وفي Next.js الأشهر next-intl، وتفاصيله في تاب Next.js.`,
          example: R`import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'

i18n.use(initReactI18next).init({
  lng: 'ar',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  resources: {
    en: { translation: { greeting: 'Hello {{name}}', items_one: '{{count}} item', items_other: '{{count}} items' } },
    ar: { translation: { greeting: 'أهلًا {{name}}', items_zero: 'مفيش حاجة', items_one: 'حاجة واحدة', items_two: 'حاجتين', items_few: '{{count}} حاجات', items_many: '{{count}} حاجة', items_other: '{{count}} حاجة' } },
  },
})
function Header({ name, count }: { name: string; count: number }) {
  const { t, i18n } = useTranslation()
  return <header>{t('greeting', { name })} · {t('items', { count })} <button onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}>EN/AR</button></header>
}`,
          try: R`[[npm i i18next react-i18next]]، وحط الـ init في [[src/i18n.ts]] واعمله import في [[main.tsx]]. جرّب count بـ 0 و 1 و 2 و 3 و 11 بالعربي وشوف الشكل بيتغير. (النتيجة: مفيش حاجة، وحاجة واحدة، وحاجتين، و 3 حاجات، و 11 حاجة.)`,
          flag: "script",
          deep: {
            why: "لو النصوص مكتوبة جوه الـ components، إضافة لغة معناها تعدّل كل ملف. ولو عملت [[lang === 'ar' ? ... : ...]] في كل حتة، الكود بيتملى شروط والجمع بيطلع غلط. ملفات ترجمة منفصلة معناها المترجم يشتغل من غير ما يلمس الكود.",
            how: R`i18next هو المحرك (مش مربوط بـ React)، و react-i18next بيربطه بـ React عن طريق [[initReactI18next]]. الـ init بيتعمل مرة واحدة في ملف لوحده ويتعمله import في [[main.tsx]] قبل App.

[[useTranslation]] بيشترك في event [[languageChanged]]، فلما تنادي changeLanguage كل component بيستخدمه بيعيد الرسم. و [[t('key')]] بيدوّر في اللغة الحالية، ولو المفتاح مش موجود يروح لـ fallbackLng، ولو مش موجود خالص يرجّع المفتاح نفسه كنص (عشان تلاحظه).

الجمع مبني على [[Intl.PluralRules]] بتاع المتصفح: للإنجليزي one و other، وللعربي zero و one و two و few (3 لـ 10) و many (11 لـ 99) و other. انت بتكتب [[t('items', { count })]] وهو بيختار اللاحقة.

[[escapeValue: false]] لأن React أصلًا بتعمل escape لأي نص، فمن غيرها هتشوف [[&amp;]] بدل [[&]].

في مشروع أكبر، الترجمات في [[public/locales/ar/common.json]] وبتتحمّل بـ i18next-http-backend وقت الحاجة، ومقسّمة namespaces (common و checkout و dashboard). والتحميل ده async، و react-i18next افتراضيًا بيستخدم Suspense، فلازم [[<Suspense>]] فوق. و i18next-browser-languagedetector بيختار اللغة من cookie أو localStorage أو المتصفح.

ولو الجملة فيها link أو bold في النص، [[<Trans>]] بيسمحلك تحط JSX جوه الترجمة. والأرقام والتواريخ بـ [[Intl.NumberFormat]] و [[Intl.DateTimeFormat]] حسب اللغة.`,
            when: "أي تطبيق هيبقى فيه أكتر من لغة، حتى لو «بعدين». نقل النصوص من الكود بعد ما يكبر أصعب بكتير.",
            mistakes: R`تبني الجملة من حتت [[t('hello') + ' ' + name]]: ترتيب الكلام في العربي مختلف، استخدم [[{{name}}]]. و [[count + ' items']] بإيدك بدل الجمع. و http backend من غير Suspense فالتطبيق يقع أو يفضل فاضي. وفي مشروع حقيقي كان [[preload]] للغتين وكل الـ ١١ namespace من أول تحميل: ٢٢ ملف JSON قبل ما الصفحة تظهر، وده عكس فكرة التحميل وقت الحاجة.`
          },
          teach: R`## الفكرة: النصوص في قاموس، والـ component بيطلبها بالمفتاح

المثال جزئين: إعداد بيتعمل مرة واحدة ([[init]])، و component اسمه [[Header]] بيطلب النصوص بالمفتاح بدل ما يكتبها. اتشغّل في Vite + React 19.3 مع i18next 26.4 و react-i18next 17.0 في Chrome headless (الـ init في [[src/i18n.ts]] والـ component في ملف تاني، زي ما الـ try بيقول)، ورسمنا [[Header]] ست مرات بـ [[count]] من 0 لـ 100.

---

## ١. الـ imports

~~~text i18n.ts
import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
~~~

- [[i18next]]: المحرك نفسه. مش عارف حاجة عن React، بيشيل الترجمات ويرجّع النص المطلوب. و [[i18n]] (اختصار internationalization: حرف i، و 18 حرف، وحرف n) هو الـ instance الجاهز اللي المكتبة بتصدّره كـ default.
- [[react-i18next]]: الربط مع React. [[initReactI18next]] plugin، و [[useTranslation]] الـ hook اللي الـ components بتستخدمه.

## ٢. [[i18n.use(initReactI18next).init({...})]]

بتتقري من الشمال لليمين: [[use]] بيسجّل الـ plugin ويرجّع نفس الـ [[i18n]]، فتقدر تكمّل عليه بـ [[.init(...)]] في نفس السطر (ده اسمه chaining). والـ plugin هو اللي بيخلي [[useTranslation]] يلاقي الـ instance ده من غير ما تبعته لكل component.

جوه الـ object:

| الخانة | معناها |
|---|---|
| [[lng: 'ar']] | اللغة اللي التطبيق يبدأ بيها |
| [[fallbackLng: 'en']] | لو مفتاح مش موجود في العربي، دوّر عليه في الإنجليزي |
| [[interpolation: { escapeValue: false }]] | متحوّلش [[&]] لـ [[&amp;]]، React بتعمل كده لوحدها |
| [[resources]] | الترجمات نفسها |

### ليه [[escapeValue: false]]؟

جربنا في Node من غيرها: نص فيه [[{{x}}]] وبعتنا [[x: 'B & C']]:

~~~text الناتج (Node، escapeValue سايبينها الافتراضي)
A & B &amp; C
~~~

i18next حوّل الـ [[&]] اللي جاية من المتغير لـ [[&amp;]] عشان يحمي HTML. بس React كمان بتحمي أي نص بتعرضه، فلو سبتها المستخدم هيشوف [[&amp;]] حرفيًا على الشاشة.

### شكل [[resources]]

~~~text resources
en:  { translation: { greeting: ..., items_one: ..., items_other: ... } }
ar:  { translation: { greeting: ..., items_zero: ..., ..., items_other: ... } }
~~~

ثلاث طبقات: اللغة ([[en]] و [[ar]])، وبعدين الـ namespace (هنا [[translation]]، وده الاسم الافتراضي اللي i18next بيدوّر فيه)، وبعدين المفاتيح. في مشروع حقيقي كل لغة في ملف JSON لوحدها، بس الشكل هو هو.

---

## ٣. المتغيرات: [[{{name}}]]

~~~text resources
greeting: 'Hello {{name}}'
greeting: 'أهلًا {{name}}'
~~~

القوسين المزدوجين معناهم «هنا هيتحط متغير اسمه name». الجملة كلها في ملف الترجمة، فالمترجم يقدر يحط الاسم في أي مكان يناسب اللغة، مش لازم في الآخر.

## ٤. الجمع: [[items_one]] و [[items_other]]

انت مش بتكتب [[t('items_one')]]. انت بتكتب [[t('items', { count })]]، و i18next بيسأل المتصفح «الرقم ده في اللغة دي يبقى أنهي فئة؟» عن طريق [[Intl.PluralRules]] (الـ Intl ده جزء من JavaScript نفسها لأي حاجة ليها علاقة باللغات)، وبعدين يضيف اسم الفئة للمفتاح.

سألنا [[Intl.PluralRules]] في Node 24 مباشرة:

~~~text الناتج
ar:  0:zero  1:one  2:two  3:few  10:few  11:many  99:many  100:other  102:other
en:  0:other  1:one  2:other
فئات العربي: [ 'zero', 'one', 'two', 'few', 'many', 'other' ]
~~~

يعني الإنجليزي ليه فئتين بس (one للواحد، و other لأي حاجة تانية حتى الصفر)، والعربي ست فئات. عشان كده الإنجليزي فيه مفتاحين والعربي فيه ستة. لاحظ إن 100 و 102 «other» مش «many»: الـ many من 11 لـ 99 بس.

و [[{{count}}]] جوه النص هو نفس الـ count اللي بعته، فـ [[items_few]] بيطلع «3 حاجات».

---

## ٥. الـ component

~~~text Header
function Header({ name, count }: { name: string; count: number }) {
~~~

بياخد props اتنين. الجزء بعد [[:]] هو الـ type بتاع TypeScript: [[name]] نص و [[count]] رقم.

~~~text Header
const { t, i18n } = useTranslation()
~~~

[[useTranslation()]] بيرجّع object، وبنفكّه (destructuring) لاتنين:

- [[t]] (اختصار translate): الدالة اللي بتحوّل المفتاح لنص.
- [[i18n]]: نفس الـ instance بتاع الإعداد، عشان نقرا اللغة الحالية ونغيّرها.

والأهم: الـ hook بيشترك في تغيير اللغة، فلما اللغة تتغير الـ component ده بيعيد الرسم لوحده.

~~~text Header
{t('greeting', { name })} · {t('items', { count })}
~~~

[[{ name }]] اختصار [[{ name: name }]]. الـ object التاني في [[t]] فيه قيم المتغيرات، و [[count]] بالذات ليه معنى خاص: هو اللي بيختار شكل الجمع.

~~~text Header
<button onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}>EN/AR</button>
~~~

- [[i18n.language]]: اللغة الحالية.
- [[شرط ? أ : ب]]: لو الشرط صح خد أ، غير كده ب. يعني لو عربي روح إنجليزي والعكس.
- [[changeLanguage]]: بيغيّر اللغة ويبعت event، وكل component بيستخدم [[useTranslation]] بيعيد الرسم.

---

## ٦. اللي ظهر في المتصفح

~~~text الشاشة (Chrome headless، count = 0 و 1 و 2 و 3 و 11 و 100)
أهلًا Sara · مفيش حاجة EN/AR
أهلًا Sara · حاجة واحدة EN/AR
أهلًا Sara · حاجتين EN/AR
أهلًا Sara · 3 حاجات EN/AR
أهلًا Sara · 11 حاجة EN/AR
أهلًا Sara · 100 حاجة EN/AR
~~~

وبعد ما دوسنا EN/AR في واحد منهم بس:

~~~text الشاشة بعد الضغط
Hello Sara · 0 items EN/AR
Hello Sara · 1 item EN/AR
Hello Sara · 2 items EN/AR
Hello Sara · 3 items EN/AR
Hello Sara · 11 items EN/AR
Hello Sara · 100 items EN/AR
~~~

الست اتغيروا مع بعض، لأن اللغة واحدة لكل التطبيق مش لكل component. والصفر في الإنجليزي «0 items» لأن فئته other.

### المفتاح الناقص

~~~text الناتج (Node: bye موجودة في en بس، و nope مش موجودة خالص)
t('bye')   →  Bye
t('nope')  →  nope
~~~

[[bye]] مش في العربي، فـ [[fallbackLng]] جابها من الإنجليزي. و [[nope]] مش في أي لغة، فرجع المفتاح نفسه كنص: لو شفت اسم مفتاح على الشاشة، يبقى الترجمة ناقصة.

---

## ٧. الـ solCode: [[main.tsx]]

~~~text main.tsx
import './i18n'
~~~

import من غير أسماء: معناه «شغّل الملف ده وبس». الملف بيعمل [[init]]، فلازم يتشغّل قبل أول component. لو نسيته، [[t('items')]] هيرجّع [[items]].

~~~text main.tsx
createRoot(document.getElementById('root')!).render(<App />)
~~~

[[!]] بعد [[getElementById(...)]] بتقول لـ TypeScript «متأكد إن العنصر موجود، مش null».

---

## الخلاصة

| الحاجة | الطريقة |
|---|---|
| إعداد مرة واحدة | [[i18n.use(initReactI18next).init({...})]] في ملف لوحده، import في main |
| نص في component | [[const { t } = useTranslation()]] و [[t('key')]] |
| متغير جوه النص | [[{{name}}]] في الترجمة و [[t('key', { name })]] |
| جمع | مفاتيح بـ [[_one]] و [[_other]] (والعربي ٦)، و [[t('key', { count })]] |
| تغيير اللغة | [[i18n.changeLanguage('en')]] |

> متبنيش الجملة من حتت بـ [[+]]، ومتكتبش الجمع بإيدك. خلّي الجملة كلها في الترجمة.`,
          lines: [
            R`بيجيب المكتبة الأساسية [[i18next]]: هي اللي شايلة الترجمات واللغة الحالية وبتعرف تختار شكل الجمع المناسب للرقم. هي نفسها مش تبع React، فنفس الإعداد ينفع في Node أو أي framework.`,
            R`[[initReactI18next]] هو الـ plugin اللي بيوصّل الـ instance بتاع i18next بـ React، فأي component يلاقيه من غير ما تبعته props. و [[useTranslation]] هو الـ hook اللي الـ component بيستخدمه عشان ياخد دالة الترجمة [[t]].`,
            R`[[use]] بيسجّل الـ plugin، و [[init]] بيشغّل المحرك بالإعدادات اللي في الـ object. الكود ده بيتكتب مرة واحدة في ملف لوحده (زي [[i18n.ts]]) وتعمله import في [[main.tsx]] قبل ما ترسم التطبيق، عشان أول render يلاقي الترجمة جاهزة.`,
            R`اللغة اللي التطبيق يبدأ بيها. في مشروع حقيقي غالبًا بتيجي من اختيار المستخدم المحفوظ أو من لغة المتصفح بدل ما تبقى مكتوبة ثابتة.`,
            R`لو مفتاح مش موجود في ترجمة العربي، i18next بيدوّر عليه في الإنجليزي بدل ما يعرض اسم المفتاح نفسه (زي [[greeting]]) للمستخدم. ده بيحميك لما تضيف نص جديد وتنسى تترجمه: يظهر إنجليزي بدل كلمة غريبة.`,
            R`i18next افتراضيًا بيعمل escape للمتغيرات (يحوّل [[<]] لـ [[&lt;]]). React أصلًا بتعمل escape لأي نص في JSX، فلو سبتها شغالة اسم فيه [[<]] هيظهر على الشاشة [[&lt;]] حرفيًا. قفلها آمن هنا بس عشان النتيجة رايحة لـ JSX مش لـ [[innerHTML]].`,
            R`الترجمات نفسها، مقسومة بكود اللغة وجوه كل لغة namespace اسمه [[translation]] (الافتراضي). مكتوبة هنا جوه الكود عشان المثال يبقى ملف واحد؛ في مشروع حقيقي بتبقى ملف JSON لكل لغة، وممكن تتحمّل من السيرفر بـ backend plugin.`,
            R`ترجمة الإنجليزي: [[{{name}}]] مكان فاضي بيتملي بالقيمة وقت النداء. والجمع ليه مفتاحين بس: [[items_one]] للرقم 1، و [[items_other]] لأي رقم تاني حتى الصفر. i18next بيختار اللاحقة ([[_one]] ولا [[_other]]) لوحده من قواعد [[Intl.PluralRules]] للغة.`,
            R`ترجمة العربي ليها ستة أشكال جمع: [[_zero]] للصفر، و [[_one]] للواحد، و [[_two]] للاتنين، و [[_few]] من 3 لـ 10، و [[_many]] من 11 لـ 99، و [[_other]] لـ 100 وما بعدها. لو نسيت شكل منهم، الرقم ده هيروح للـ [[fallbackLng]] ويطلع «3 items» بالإنجليزي وسط صفحة عربي.`,
            R`قفلة [[resources]].`,
            R`قفلة الـ object وقفلة نداء [[init]].`,
            R`component عادي بياخد [[name]] و [[count]] كـ props. النص اللي هيظهر بيتبني من الترجمة مش من كلام مكتوب في الـ JSX، فنفس الـ component يشتغل بأي لغة من غير تعديل.`,
            R`[[t]] هي دالة الترجمة: تديها المفتاح ترجعلك النص باللغة الحالية. و [[i18n]] هو الـ instance نفسه، بتستخدمه عشان تغيّر اللغة أو تقرا [[i18n.language]]. الـ hook ده مشترك في حدث تغيير اللغة، فأي component بيستخدمه بيعيد الرسم لوحده أول ما اللغة تتغير.`,
            R`[[t('greeting', { name })]] بيحط الاسم مكان [[{{name}}]]، و [[t('items', { count })]] بيختار شكل الجمع حسب الرقم (لازم اسم الخاصية يبقى [[count]] بالظبط، غيره i18next مش هيعرف إنه جمع). والزرار بينادي [[changeLanguage]] جوه arrow function، فبيتنفذ وقت الضغط مش وقت الرسم، وكل component بيستخدم [[useTranslation]] بيعيد الرسم باللغة الجديدة.`,
            R`قفلة [[Header]].`,
          ],
          sol: R`بالعربي: [[0]] «مفيش حاجة»، [[1]] «حاجة واحدة»، [[2]] «حاجتين»، [[3]] «3 حاجات»، [[11]] «11 حاجة»، ولو جربت [[100]] «100 حاجة». i18next بيسأل [[Intl.PluralRules('ar')]] عن الفئة (zero و one و two و few من 3 لـ 10، و many من 11 لـ 99، و other للباقي) وبيضيف الـ suffix للـ key. ودوسة EN/AR بتقلب لـ «Hello Sara · 3 items».

لو شفت كلمة [[items]] نفسها على الشاشة، يبقى الـ init متعملوش import في [[main.tsx]]، أو مبعتش [[count]] أصلًا. ولو شفت «3 حاجة»، يبقى [[items_few]] ناقصة ووقع على other.`,
          solCode: R`// src/main.tsx
import './i18n'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)`
        },
        {
          cmd: "RTL",
          title: "اقلب اتجاه الصفحة مع العربي",
          desc: R`لما اللغة تبقى عربي لازم [[<html dir="rtl" lang="ar">]]، والمتصفح بعدها بيقلب ترتيب النص والـ flex والـ grid لوحده. والاتجاه دايمًا محسوب من اللغة، مش state لوحده: [[i18n.dir()]] بيرجّع [[rtl]] أو [[ltr]].

والـ CSS اكتبه بالخصائص المنطقية: [[margin-inline-start]] بدل [[margin-left]]، وفي Tailwind [[ms-4]] و [[pe-2]] و [[text-start]] بدل [[ml-4]] و [[pr-2]] و [[text-left]]. كده نفس الكلاس يشتغل صح في الاتجاهين.`,
          example: R`import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export function useDocumentDirection() {
  const { i18n } = useTranslation()
  const dir = i18n.dir(i18n.language)
  useEffect(() => {
    document.documentElement.lang = i18n.language
    document.documentElement.dir = dir
  }, [i18n.language, dir])
  return dir
}
function PriceRow({ label, price }: { label: string; price: string }) {
  return <div className="flex justify-between gap-2 ps-4 text-start"><span>{label}</span><bdi dir="ltr">{price}</bdi></div>
}`,
          try: R`نادي الـ hook في App، واقلب اللغة، وشوف الـ flex بيتقلب لوحده. بعدين حط رقم تليفون [[+20 100 000 0000]] جوه جملة عربي من غير [[<bdi>]] وشوف العلامة بتروح فين.`,
          flag: "script",
          deep: {
            why: "العربي مش ترجمة نصوص بس: الصفحة كلها بتتقلب. لو كاتب [[margin-left]] و [[left: 0]] و [[text-align: left]] في كل حتة، هتقضي أيام تكتب overrides لـ [[[dir=rtl]]]، وكل component جديد هيتنسي.",
            how: R`[[dir]] على [[<html>]] بيحدد الاتجاه الأساسي للصفحة. الـ flex بـ [[row]] بيمشي مع اتجاه السطر، فبيتقلب لوحده، ونفس الكلام للـ grid وترتيب الأعمدة في الجداول.

الخصائص المنطقية بتقول «البداية» و «النهاية» بدل «شمال» و «يمين»: [[margin-inline-start]] بتبقى شمال في الإنجليزي ويمين في العربي. و Tailwind v4 عنده [[ms-*]] و [[me-*]] و [[ps-*]] و [[pe-*]] و [[start-*]] و [[end-*]] و [[text-start]]، و variant [[rtl:]] للحاجات اللي لازم تتقلب يدوي زي أيقونة سهم ([[rtl:rotate-180]]). تفاصيل CSS في تاب HTML و CSS.

الأرقام والإيميلات والأكواد جوه نص عربي ممكن تتلخبط بسبب خوارزمية الاتجاه (bidi): [[+20]] ممكن تطلع [[20+]]. [[<bdi>]] أو [[dir="ltr"]] على العنصر بيعزل اتجاهه.

الـ effect هنا مبرر، لأن [[<html>]] برا شجرة React. والاتجاه محسوب من اللغة في كل render، فمستحيل يختلفوا. و [[lang]] مهم لقارئ الشاشة والخطوط والـ hyphenation.

ومكتبات كتير محتاجة تعرف: carousels ليها prop اسمه [[rtl]]، و charts (recharts) ممكن تحتاج [[reversed]] على المحور. وفي Next.js حط [[dir]] و [[lang]] على [[<html>]] في الـ root layout من السيرفر، فمفيش وميض.`,
            when: "أي تطبيق فيه عربي. وحتى لو التطبيق عربي بس، اكتب logical properties من الأول.",
            mistakes: R`[[ml-4]] و [[left-0]] في كل حتة وبعدين patches. ونسيان [[lang]]. وأيقونات أسهم متتقلبش. وفي مشروع حقيقي كان فيه hook بيخزّن isRTL في state، و [[forceUpdate]]، و [[setTimeout]] بـ 50ms عشان «كل الـ components تعيد الرسم»، وكمان component تاني بيعمل نفس الشغل بـ [[requestAnimationFrame]]: كل ده بدل قيمة محسوبة من اللغة و effect واحد.`
          },
          teach: R`## الفكرة: الاتجاه بيتحسب من اللغة، وبيتكتب على [[<html>]]

المثال حاجتين: hook اسمه [[useDocumentDirection]] بيحط [[lang]] و [[dir]] على [[<html>]] كل ما اللغة تتغير، و component اسمه [[PriceRow]] مكتوب بكلاسات Tailwind «منطقية» بتشتغل في الاتجاهين من غير أي شرط. اتشغّل في Vite + React 19.3 + react-i18next 17 + Tailwind 4.3 في Chrome headless، بنفس إعداد i18n بتاع الدرس اللي فات (بيبدأ بالعربي)، وجوه div عرضه 400px.

---

## ١. الـ imports

~~~text useDocumentDirection.tsx
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
~~~

[[useEffect]] عشان هنعدّل حاجة برا React ([[<html>]] نفسه)، و [[useTranslation]] عشان نعرف اللغة، والأهم إن الـ component يعيد الرسم لما تتغير.

## ٢. الـ hook

~~~text useDocumentDirection.tsx
export function useDocumentDirection() {
  const { i18n } = useTranslation()
  const dir = i18n.dir(i18n.language)
~~~

- [[export]]: عشان ملفات تانية تقدر تعمله import. واسمه بيبدأ بـ [[use]] لأنه بينادي hooks جواه، وده شرط React.
- [[i18n.dir(lang)]]: دالة جاهزة في i18next بتعرف اللغات اللي بتتكتب من اليمين (العربي والعبري والفارسي وغيرهم) وبترجّع [[rtl]] أو [[ltr]]. جربناها في Node:

~~~text الناتج (i18next 26 في Node)
dir('ar') = rtl    dir('ar-EG') = rtl    dir('he') = rtl    dir('en') = ltr
~~~

[[rtl]] = right to left، و [[ltr]] = left to right. ولاحظ إن [[dir]] متغير عادي محسوب في كل render، مش [[useState]]. لو عملته state هيبقى عندك حاجتين لازم يفضلوا متطابقين (اللغة والاتجاه)، وده باب للـ bugs.

## ٣. الـ effect

~~~text useDocumentDirection.tsx
  useEffect(() => {
    document.documentElement.lang = i18n.language
    document.documentElement.dir = dir
  }, [i18n.language, dir])
  return dir
}
~~~

- [[document.documentElement]] هو عنصر [[<html>]] نفسه. React بترسم جوه [[<div id="root">]] بس، فمعندهاش طريقة تحط attribute على [[<html>]] من JSX. عشان كده effect: ده بالظبط استخدامه، مزامنة حاجة برا React.
- [[lang]] لقارئ الشاشة (عشان ينطق بالعربي) والخطوط. و [[dir]] هو اللي بيقلب الصفحة.
- [[[i18n.language, dir]]]: الـ dependencies. الـ effect بيتعاد لما واحدة منهم تتغير بس، مش كل render.
- [[return dir]]: لو component محتاج يعرف الاتجاه (زي carousel عنده prop اسمه rtl).

---

## ٤. [[PriceRow]]: الكلاسات

~~~text PriceRow
<div className="flex justify-between gap-2 ps-4 text-start">
~~~

| الكلاس | الـ CSS | في الاتجاهين |
|---|---|---|
| [[flex]] | [[display: flex]] | العناصر جنب بعض، وبتمشي مع اتجاه السطر |
| [[justify-between]] | [[justify-content: space-between]] | الأول في البداية والتاني في النهاية |
| [[gap-2]] | [[gap: 0.5rem]] | مسافة 8px بينهم |
| [[ps-4]] | [[padding-inline-start: 1rem]] | padding في «البداية»: شمال في الإنجليزي ويمين في العربي |
| [[text-start]] | [[text-align: start]] | محاذاة للبداية |

الـ s في [[ps]] = start. ولو كتبت [[pl-4]] (l = left) هتبقى شمال دايمًا حتى في العربي.

## ٥. [[<bdi dir="ltr">]]

~~~text PriceRow
<span>{label}</span><bdi dir="ltr">{price}</bdi>
~~~

[[bdi]] = Bidirectional Isolate: عنصر بيقول للمتصفح «اللي جوايا اتجاهه لوحده، متخلطوش باللي حواليه». و [[dir="ltr"]] بيحدد إن اتجاهه شمال ليمين.

---

## ٦. اللي حصل في المتصفح

قسنا مكان الـ label والسعر من شمال الصف، والـ padding المحسوب:

~~~text Chrome headless، الصف عرضه 400px
عربي:     <html lang="ar" dir="rtl">   label عند 350px   السعر عند 0px     padding-right: 16px  padding-left: 0px
إنجليزي:  <html lang="en" dir="ltr">   label عند 16px    السعر عند 342px   padding-left: 16px   padding-right: 0px
~~~

نفس الـ JSX ونفس الكلاسات، والـ flex اتقلب لوحده: الـ label بقى يمين في العربي، و [[ps-4]] بقت padding يمين. مفيش ولا [[if (rtl)]] في الكود.

### الرقم من غير [[<bdi>]]

حطينا نفس الرقم في جملتين عربي، وقرينا ترتيب الحروف على الشاشة من الشمال لليمين:

~~~text ترتيب الرقم على الشاشة (من الشمال لليمين)
من غير bdi:  0000 000 100 20+
بـ bdi:       +20 100 000 0000
~~~

ليه؟ المتصفح بيرتّب النص بخوارزمية اسمها bidi (Unicode Bidirectional Algorithm). كل رقم لوحده بيتكتب شمال ليمين، بس المسافات و [[+]] حروف «محايدة» بتاخد اتجاه اللي حواليها، واللي حواليها عربي. فالمجموعات نفسها اترتبت من اليمين للشمال، والـ [[+]] راحت ناحية اليمين. [[<bdi dir="ltr">]] بيعزل الرقم كله كحتة واحدة شمال ليمين.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| الاتجاه | [[i18n.dir(i18n.language)]] محسوب، مش state |
| تطبيقه على الصفحة | effect بيكتب [[lang]] و [[dir]] على [[document.documentElement]] |
| margin و padding | [[ms-*]] و [[me-*]] و [[ps-*]] و [[pe-*]] بدل [[ml]] و [[mr]] و [[pl]] و [[pr]] |
| محاذاة | [[text-start]] و [[text-end]] |
| رقم أو إيميل جوه عربي | [[<bdi dir="ltr">]] |

> الـ flex والـ grid بيتقلبوا لوحدهم مع [[dir]]. اللي بيبوّظ العربي هو أي حاجة مكتوب فيها left أو right صريحة.`,
          lines: [
            R`[[useEffect]] هو المكان الصح عشان تعدّل حاجة برا شجرة React، زي عنصر [[<html>]] نفسه: React مش بترسمه، فمحدش هيغيّر الـ attributes بتاعته غيرك.`,
            R`منه هناخد [[i18n]] عشان نعرف اللغة الحالية. والأهم إن الـ hook ده بيخلي الـ component اللي بيستخدمه يعيد الرسم لما اللغة تتغير، فالاتجاه يتحسب من جديد.`,
            R`custom hook اسمه بيبدأ بـ [[use]] عشان قواعد الـ hooks تنطبق عليه وتقدر تنادي جواه hooks تانية. بتناديه مرة واحدة في أعلى التطبيق (زي [[App]])، فيفضل يزامن اتجاه الصفحة مع اللغة طول ما التطبيق مفتوح.`,
            R`بناخد الـ instance بس من غير [[t]] لأننا مش بنترجم نص هنا. ولأن [[useTranslation]] مشترك في تغيير اللغة، الـ component اللي نادى الـ hook بيعيد الرسم مع [[changeLanguage]] والسطور اللي تحت بتتنفذ تاني باللغة الجديدة.`,
            R`[[i18n.dir]] بترجّع [[rtl]] للغات اللي بتتكتب من اليمين زي العربي والعبري، و [[ltr]] لغيرها، وبتفهم كمان أكواد زي [[ar-EG]]. أحسن من إنك تكتب [[language === 'ar']] بإيدك وتنسى لغة تانية.`,
            R`بنعدّل الـ DOM جوه effect مش في جسم الـ component، لأن جسم الـ component المفروض يحسب ويرجّع JSX بس. الـ effect بيتنفذ بعد ما React تحط التغييرات في الصفحة، وده المكان المسموح فيه side effects.`,
            R`بيحط [[lang]] على عنصر [[<html>]]. قارئ الشاشة بيستخدمه عشان ينطق بالنطق العربي الصح، والمتصفح بيستخدمه في اختيار الخط وتقسيم الكلام، ومحركات البحث بتعرف لغة الصفحة منه.`,
            R`[[dir="rtl"]] على [[<html>]] بيقلب اتجاه الصفحة كلها مرة واحدة: النص بيبدأ من اليمين، والـ flex بيرتب من اليمين، والخصائص المنطقية زي [[padding-inline-start]] بتتقلب لوحدها. من غيره هتحتاج تعكس كل عنصر بإيدك.`,
            R`الـ dependency array: الـ effect بيتعاد بس لما اللغة أو الاتجاه يتغيروا، مش مع كل render. لو شلت الـ array خالص هيتنفذ بعد كل render على الفاضي، ولو خليتها فاضية هيتنفذ مرة واحدة بس وتغيير اللغة بعد كده مش هيقلب الصفحة.`,
            R`بنرجّع الاتجاه عشان لو component محتاجه في حساباته (يقلب أيقونة سهم مثلًا، أو يبعته لمكتبة charts) ياخده من هنا من غير ما يحسبه تاني.`,
            R`قفلة الـ hook [[useDocumentDirection]].`,
            R`component صغير لصف فيه عنوان على ناحية وسعر على الناحية التانية، بياخد الاتنين كـ props نصوص.`,
            R`كلاسات Tailwind: [[ps-4]] يعني padding-inline-start (يمين في RTL وشمال في LTR)، و [[text-start]] يعني محاذاة لبداية السطر، فالاتنين بيتقلبوا لوحدهم مع [[dir]] بعكس [[pl-4]] و [[text-left]] الثابتين. و [[<bdi dir="ltr">]] بيعزل السعر عن اتجاه الكلام اللي حواليه، عشان رقم زي [[EGP 1,250.00]] أو علامة سالب ميتلخبطش ترتيبها وسط جملة عربي.`,
            R`قفلة [[PriceRow]].`,
          ],
          sol: R`بعد ما تقلب لعربي، في Elements هتلاقي [[<html lang="ar" dir="rtl">]]، والـ flex اتقلب لوحده: الـ label بقى يمين والسعر شمال، و [[ps-4]] بقت padding من اليمين. ولما ترجع إنجليزي كل حاجة ترجع.

الرقم من غير [[<bdi>]] في جملة عربي هيتعرض كده: [[0000 000 100 20+]]. العلامة بتروح لآخر الرقم من ناحية اليمين وترتيب المجموعات بيتقلب، لأن الـ + والمسافات بياخدوا اتجاه الكلام العربي اللي حواليهم. [[<bdi dir="ltr">]] بيعزل الرقم فيتعرض [[+20 100 000 0000]] صح.`
        },
        {
          cmd: "Recharts",
          title: "charts responsive بتدعم العربي و RTL",
          desc: R`Recharts بيرسم charts بـ SVG من components: [[<BarChart data>]] و [[<XAxis dataKey>]] و [[<YAxis>]] و [[<Tooltip>]] و [[<Bar dataKey>]]. و [[<ResponsiveContainer>]] بيخلي الـ chart ياخد عرض الأب.

في العربي: SVG مبيقلبش مع [[dir="rtl"]]، فالمحور الأفقي لسه من الشمال لليمين. بتقلبه بنفسك: [[reversed]] على XAxis عشان أول شهر يبقى يمين، و [[orientation="right"]] على YAxis. والأرقام بـ [[Intl.NumberFormat('ar-EG')]].`,
          example: R`import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

type Point = { month: string; sales: number }
const fmt = new Intl.NumberFormat('ar-EG', { notation: 'compact' })
export function SalesChart({ data, dir }: { data: Point[]; dir: 'rtl' | 'ltr' }) {
  const rtl = dir === 'rtl'
  return (
    <div style={{ width: '100%', height: 300 }} dir="ltr">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" reversed={rtl} />
          <YAxis orientation={rtl ? 'right' : 'left'} tickFormatter={v => fmt.format(v)} width={56} />
          <Tooltip formatter={v => fmt.format(Number(v))} />
          <Bar dataKey="sales" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}`,
          try: R`[[npm i recharts]]، وارسم الـ chart بـ ٦ شهور بأسماء عربي ([[يناير]] و [[فبراير]]...) وأرقام بالآلاف، مرة [[dir="ltr"]] ومرة [[rtl]]. صغّر الشاشة لعرض موبايل. وجرّب تشيل [[dir="ltr"]] من الـ div وشوف الـ tooltip والنصوص.`,
          flag: "script",
          deep: {
            why: R`كل dashboard فيه charts، ولو التطبيق عربي، chart بيقرا من الشمال لليمين جوه صفحة كلها يمين لشمال بيلخبط القارئ (أحدث شهر على الشمال). ومكتبات الـ charts نادرًا ما بتدعم RTL لوحدها، فلازم تعرف تقلب المحاور بنفسك.`,
            how: R`[[ResponsiveContainer]] بيقيس الأب بـ ResizeObserver ويدّي الـ chart العرض والطول. عشان كده الأب لازم يبقى ليه ارتفاع (هنا 300)، وإلا الارتفاع صفر ومفيش حاجة تظهر.

[[reversed]] على XAxis بيعكس ترتيب القيم على المحور (أول عنصر في الـ data على اليمين). و [[orientation="right"]] بيحط محور القيم يمين. والـ margin ثابتة من الناحيتين عشان الأرقام متتقصش. و [[dir="ltr"]] على الـ wrapper بيمنع اتجاه الصفحة يأثر على حسابات الـ SVG والـ tooltip جواه، والنصوص العربي نفسها بتترسم صح جوه SVG.

[[notation: 'compact']] بيحوّل 125000 لـ «١٢٥ ألف» بالعربي، فالمحور ميتزحمش. و [[fill="var(--chart-1)"]] لون من CSS variable، فالـ dark mode بيغيّره من غير ما تلمس الـ chart (shadcn charts ماشية بنفس الفكرة).

Recharts تقيلة (بتجيب d3 modules)، فحطها في chunk لوحدها أو lazy (درس vite.config ودرس lazy و Suspense)، ولفّها في ErrorBoundary لأن data بشكل غلط ممكن توقّعها.

وفي الاختبارات: jsdom مفيهوش أحجام، فالـ chart مبيرسمش أي حاجة في Vitest العادي (جرّبناه وطلع SVG فاضي). اختبر الحسابات اللي بتطلّع الـ data لوحدها، والشكل بـ visual regression (الدرس الأخير).`,
            when: R`Dashboards وتقارير: مبيعات بالشهر، وتوزيع الطلبات، ومقارنات. ولأعداد نقط كبيرة جدًا (آلاف بتتحدث لحظيًا) مكتبة بـ Canvas (ECharts مثلًا) أسرع من SVG.`,
            mistakes: R`ResponsiveContainer جوه أب من غير ارتفاع، فالـ chart مش ظاهر ومفيش error. ونسيان الـ RTL فأحدث شهر على الشمال. وأرقام إنجليزي جنب نصوص عربي في نفس المحور. وتحميل Recharts في الـ bundle الرئيسي لصفحة الدخول. و data جاية من API فيها strings بدل أرقام ([["1500"]])، فالـ bars بتطلع غلط أو مبتظهرش: حوّلها في الـ queryFn أو [[select]].`
          },
          teach: R`## الفكرة: chart أعمدة بيتقلب لوحده في العربي

[[SalesChart]] بياخد مبيعات كل شهر ويرسمها أعمدة. ولو [[dir]] بـ [[rtl]]، بيقلب المحور الأفقي (أول شهر يمين) ويحط محور الأرقام يمين. اتشغّل في Vite 8.3 + React 19.3 + Recharts 3.10 في Chrome headless، بالـ data اللي في الـ solCode، والـ chart بعرض 600 بكسل جوه صفحة [[dir="rtl"]].

---

## ١. الـ import والنوع والتنسيق

~~~text SalesChart.tsx
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
~~~

كل حتة في الـ chart component لوحدها، وبتركّبهم جوه بعض زي HTML:

| الـ component | بيرسم إيه |
|---|---|
| [[ResponsiveContainer]] | مش بيرسم، بيقيس الأب ويدّي الـ chart مقاسه |
| [[BarChart]] | الـ chart نفسه (SVG)، وبياخد الـ data |
| [[CartesianGrid]] | خطوط الشبكة في الخلفية |
| [[XAxis]] و [[YAxis]] | المحور الأفقي والرأسي |
| [[Tooltip]] | المربع اللي بيظهر لما تقف على عمود |
| [[Bar]] | الأعمدة نفسها |

~~~text SalesChart.tsx
type Point = { month: string; sales: number }
const fmt = new Intl.NumberFormat('ar-EG', { notation: 'compact' })
~~~

- [[Point]]: كل نقطة شهر ورقم.
- [[Intl.NumberFormat]]: أداة جاهزة في JavaScript لتنسيق الأرقام حسب اللغة. [[ar-EG]] عربي مصر (أرقام ٠١٢٣)، و [[notation: 'compact']] بتختصر الأرقام الكبيرة. اتعملت مرة برا الـ component لأن إنشاءها مكلّف شوية.

~~~text الناتج (Node 24)
fmt.format(42000)    ٤٢ ألف
fmt.format(125000)   ١٢٥ ألف
fmt.format(1500000)  ١٫٥ مليون
fmt.format(999)      ٩٩٩
~~~

---

## ٢. الـ component والـ wrapper

~~~text SalesChart.tsx
export function SalesChart({ data, dir }: { data: Point[]; dir: 'rtl' | 'ltr' }) {
  const rtl = dir === 'rtl'
~~~

بياخد الـ data والاتجاه، و [[rtl]] boolean بنستخدمه تحت كذا مرة.

~~~text SalesChart.tsx
    <div style={{ width: '100%', height: 300 }} dir="ltr">
      <ResponsiveContainer>
~~~

- [[style={{ ... }}]]: القوسين الأولانيين معناهم «JavaScript جوه JSX»، والتانيين object الـ style. [[height: 300]] يعني 300px.
- [[ResponsiveContainer]] بياخد [[100%]] من العرض والطول بتوع الأب. لو الأب ملوش ارتفاع، الـ chart ارتفاعه صفر ومش بيترسم. جربناها: أب من غير height طلع فيه [[<div style="width: 0px; height: 0px">]] و صفر SVG، ومن غير أي error في الـ Console.
- [[dir="ltr"]] هنا مقصود رغم إن الصفحة عربي. هنشوف تحت إيه اللي بيحصل من غيره.

---

## ٣. الـ chart والمحاور

~~~text SalesChart.tsx
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
~~~

- [[data]]: الـ array. كل عنصر فيها عمود.
- [[margin]]: مسافة بالبكسل حوالين الرسم من الأربع نواحي، متساوية يمين وشمال عشان المحور يقعد في أي ناحية.
- [[strokeDasharray="3 3"]]: الخط متقطع، ٣ بكسل مرسوم و ٣ فاضي. و [[vertical={false}]] يعني الخطوط الأفقية بس.

~~~text SalesChart.tsx
          <XAxis dataKey="month" reversed={rtl} />
~~~

[[dataKey="month"]]: اسم الخانة اللي بتتكتب تحت كل عمود. و [[reversed]] بيعكس ترتيبها: أول عنصر في الـ data يروح آخر المحور (يمين).

~~~text SalesChart.tsx
          <YAxis orientation={rtl ? 'right' : 'left'} tickFormatter={v => fmt.format(v)} width={56} />
~~~

- [[orientation]]: المحور يمين ولا شمال.
- [[tickFormatter]]: دالة بتاخد كل رقم على المحور وترجّع النص اللي هيتكتب. هنا بنستخدم [[fmt]] فيبقى «٢٠ ألف» بدل [[20000]].
- [[width={56}]]: عرض المحور بالبكسل، كفاية لـ «٨٠ ألف».

~~~text SalesChart.tsx
          <Tooltip formatter={v => fmt.format(Number(v))} />
          <Bar dataKey="sales" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
~~~

- [[formatter]] نفس الفكرة للـ tooltip. [[Number(v)]] لأن نوع [[v]] في TypeScript ممكن يبقى رقم أو نص.
- [[dataKey="sales"]]: طول العمود من الخانة دي.
- [[fill="var(--chart-1)"]]: اللون من CSS variable، فلو الـ dark mode غيّر [[--chart-1]] الأعمدة بتتغير لوحدها.
- [[radius={[4, 4, 0, 0]}]]: تدوير الأركان بالترتيب: فوق شمال، فوق يمين، تحت يمين، تحت شمال. يعني الراس مدور والرجل لأ.

---

## ٤. الناتج: [[rtl]] و [[ltr]] جنب بعض

قرينا مكان كل نص في الـ SVG بالبكسل (x من شمال الـ chart):

~~~text الناتج (Chrome)
rtl: يناير@482  فبراير@392  مارس@307  أبريل@224  مايو@142  يونيو@54  ٠@544  ٢٠ ألف@544  ٤٠ ألف@544 ...
ltr: يناير@111  فبراير@192  مارس@278  أبريل@365  مايو@454  يونيو@537  ٠@64  ٢٠ ألف@32  ٤٠ ألف@32 ...
~~~

| | [[ltr]] | [[rtl]] |
|---|---|---|
| يناير | شمال (111) | يمين (482) |
| يونيو | يمين (537) | شمال (54) |
| أرقام المحور | شمال (32) | يمين (544) |

والـ tooltip لما وقفنا على عمود يناير:

~~~text الناتج (Chrome)
يناير

sales : ٤٢ ألف
~~~

[[sales]] هو اسم الـ [[dataKey]]. ولو عايز اسم عربي حط [[name="المبيعات"]] على [[<Bar>]].

وفي عرض موبايل (375px) الـ SVG بقى عرضه 359 بدل 600 لوحده، لأن [[ResponsiveContainer]] بيسمع لتغيير مقاس الأب.

---

## ٥. من غير [[dir="ltr"]] على الـ wrapper

شلناه والصفحة لسه [[rtl]]. أسماء الشهور فضلت في مكانها، بس أرقام المحور اتحركت **جوه** الرسم:

~~~text الناتج (Chrome)
بـ dir="ltr":  ٢٠ ألف@544  (برا الأعمدة، على المحور)
من غيره:      ٢٠ ألف@504  (فوق آخر عمود)
~~~

والـ tooltip اتقلب ترتيبه فبقى «sales : ٤٢ ألف» مكتوب من اليمين. السبب: اتجاه الصفحة بيأثر على [[text-anchor]] بتاع نصوص الـ SVG، و Recharts بيحسب أماكنها على أساس [[ltr]]. فالـ wrapper بـ [[ltr]] ثابت، والقلب بنعمله احنا بـ [[reversed]] و [[orientation]].

---

## الخلاصة

| الحتة | ليه |
|---|---|
| أب بـ [[height]] ثابت | [[ResponsiveContainer]] بياخد مقاسه منه، ومن غيره الـ chart صفر ومفيش error |
| [[dir="ltr"]] على الـ wrapper | حسابات الـ SVG تفضل صح |
| [[reversed]] على [[XAxis]] | أول شهر يمين في العربي |
| [[orientation="right"]] على [[YAxis]] | الأرقام يمين في العربي |
| [[Intl.NumberFormat('ar-EG', { notation: 'compact' })]] | «٤٢ ألف» بدل 42000 |
| [[var(--chart-1)]] | الألوان من الثيم |`,
          lines: [
            R`الـ components اللي هنبني بيها الـ chart: [[ResponsiveContainer]] بيقيس الأب، و [[BarChart]] الـ chart نفسه، و [[Bar]] الأعمدة، و [[XAxis]] و [[YAxis]] المحورين، و [[Tooltip]] المربع اللي بيظهر وقت الـ hover، و [[CartesianGrid]] خطوط الخلفية. Recharts بيبني الـ chart من components بتتحط جوه بعض زي HTML.`,
            R`شكل النقطة الواحدة في الـ data: [[month]] اسم الشهر اللي هيتكتب تحت العمود، و [[sales]] الرقم اللي بيحدد طول العمود. لازم يبقى رقم فعلًا؛ لو الـ API رجّع [["1500"]] كنص حوّله الأول.`,
            R`بيعمل منسّق أرقام مرة واحدة برّه الـ component (عمله جوه كل render تقيل). [[ar-EG]] بيكتب بأرقام عربي، و [[notation: 'compact']] بيختصر: 12000 تبقى «١٢ ألف» و 1500000 تبقى «١٫٥ مليون»، فالأرقام متاخدش مساحة كبيرة على المحور.`,
            R`الـ component بياخد [[data]] (قايمة النقط) و [[dir]] اتجاه الصفحة. بنبعت الاتجاه كـ prop صريح لأن الـ SVG مبيقلبش لوحده مع [[dir="rtl"]]، فلازم نقلب المحاور بنفسنا.`,
            R`[[rtl]] بقت [[true]] أو [[false]]، عشان نستخدمها في المحورين تحت بدل ما نكرر المقارنة [[dir === 'rtl']] مرتين.`,
            R`بداية الـ JSX، والقوس عشان يتكتب على كذا سطر.`,
            R`الأب لازم يبقى ليه ارتفاع ثابت (هنا 300px)، لأن [[ResponsiveContainer]] بياخد مقاس الأب، ولو الأب ارتفاعه صفر الـ chart مش هيظهر ومن غير أي error. و [[dir="ltr"]] بيمنع اتجاه الصفحة العربي يلخبط حسابات الـ SVG والـ tooltip جوه، والقلب الحقيقي بنعمله تحت بالـ props. (القوسين في [[style]]: الأولانيين «JS جوه JSX» والتانيين الـ object.)`,
            R`بيقيس الأب (بـ ResizeObserver) ويدّي الـ chart العرض والطول، ولما الشاشة تصغر أو تكبر الـ chart يترسم تاني بالمقاس الجديد. هو مش بيرسم حاجة بنفسه.`,
            R`chart أعمدة بيرسم [[data]]. و [[margin]] مسافة جوه الـ SVG من كل ناحية، ومتساوية يمين وشمال عشان الأرقام والأسماء متتقصش في أي اتجاه.`,
            R`خطوط خلفية متقطعة ([[strokeDasharray="3 3"]] يعني 3px خط و 3px فراغ)، و [[vertical={false}]] بيشيل الخطوط الرأسية ويسيب الأفقية بس، فالعين تقارن ارتفاع الأعمدة من غير زحمة.`,
            R`المحور الأفقي، و [[dataKey="month"]] بيقول له يكتب [[month]] بتاعة كل نقطة تحت عمودها. و [[reversed={rtl}]] بيعكس الترتيب في العربي، فأول شهر يبقى على اليمين وأحدث شهر على الشمال زي ما القارئ العربي متوقع.`,
            R`محور القيم: [[orientation]] بيحطه يمين في العربي وشمال في الإنجليزي. و [[tickFormatter]] دالة بتتنادى على كل رقم مكتوب على المحور، فيتكتب بالتنسيق العربي المختصر. و [[width={56}]] عرض ثابت للمحور عشان الأرقام الطويلة متتقصش.`,
            R`المربع اللي بيظهر لما تقف على عمود، و [[formatter]] بيكتب القيمة فيه بنفس تنسيق المحور. [[Number(v)]] لأن Recharts بيبعت القيمة بنوع عام (ممكن تبقى نص)، فبنحوّلها رقم قبل ما ننسّقها.`,
            R`الأعمدة نفسها: [[dataKey="sales"]] بيحدد طول كل عمود، و [[fill]] لونه من CSS variable فيتغير مع الـ theme (light و dark) من غير ما تعدّل الـ chart. و [[radius]] بيدوّر الركنين اللي فوق بس (فوق شمال، فوق يمين، تحت يمين، تحت شمال).`,
            R`قفلة [[BarChart]]، وكل اللي جواه (المحاور والأعمدة والـ tooltip) بيترسم في نفس الـ SVG.`,
            R`قفلة [[ResponsiveContainer]] اللي بيدّي الـ chart مقاس الأب.`,
            R`قفلة الـ div الأب.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[SalesChart]].`,
          ],
          sol: R`في [[ltr]]: يناير على الشمال ومحور الأرقام شمال. في [[rtl]]: يناير على اليمين وآخر شهر على الشمال، ومحور الأرقام على اليمين، والأرقام «٥٠ ألف» بدل 50000. في عرض موبايل الـ chart بيصغر مع الشاشة.

لو الـ chart مش ظاهر خالص، الأب ملوش ارتفاع. ولو شلت [[dir="ltr"]] من الـ wrapper، أرقام المحور بتدخل جوه الرسم فوق آخر عمود، وسطر الـ tooltip بيتقلب. (متجرّب في Chrome بـ Recharts 3.10.)`,
          solCode: R`const data = [
  { month: 'يناير', sales: 42000 },
  { month: 'فبراير', sales: 51000 },
  { month: 'مارس', sales: 38000 },
  { month: 'أبريل', sales: 64000 },
  { month: 'مايو', sales: 72000 },
  { month: 'يونيو', sales: 69000 },
]
<SalesChart data={data} dir="rtl" />
<SalesChart data={data} dir="ltr" />`
        }
      ]
    }
]);
