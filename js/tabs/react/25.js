// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Server Components و Server Functions",
      l: 2,
      n: "القارئ يفهم الحد بين السيرفر والمتصفح، ويقرر كل component فين، ويكتب mutation آمنة، ويقرا مشروع Next بثقة.",
      items: [
        {
          cmd: "HydrationBoundary",
          title: "React Query مع Next.js App Router: هات البيانات على السيرفر وكمّل في المتصفح",
          desc: R`في Next.js تقدر تعمل prefetch في Server Component: تعمل [[QueryClient]] جديد للطلب ده، وتجيب البيانات بـ [[queryClient.query]]، وتبعت الكاش للمتصفح بـ [[<HydrationBoundary state={dehydrate(queryClient)}>]]. الـ Client Component اللي تحت بيستخدم [[useQuery]] عادي بنفس الـ key، ويلاقي البيانات جاهزة من أول render: الـ HTML فيه البيانات، ومفيش loading، ومفيش طلب تاني.

وبعد كده الـ query بتشتغل عادي في المتصفح: refetch، و invalidate بعد mutation، و polling. ده الفرق عن إنك تبعت البيانات كـ props.`,
          example: R`// app/get-query-client.ts
import { QueryClient, environmentManager } from '@tanstack/react-query'
const makeQueryClient = () => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
let browserQueryClient: QueryClient | undefined
export function getQueryClient() {
  if (environmentManager.isServer()) return makeQueryClient()
  return (browserQueryClient ??= makeQueryClient())
}
// app/providers.tsx ('use client' في أول سطر): <QueryClientProvider client={getQueryClient()}>{children}</QueryClientProvider>
// app/products/[id]/page.tsx (Server Component)
import { dehydrate, HydrationBoundary, QueryClient, noop } from '@tanstack/react-query'
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const queryClient = new QueryClient()
  await queryClient.query({ queryKey: productKeys.detail(Number(id)), queryFn: () => getProductFromDb(Number(id)) }).catch(noop)
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductDetails id={Number(id)} />
    </HydrationBoundary>
  )
}
// ProductDetails ('use client'): const { data } = useQuery(productQueries.detail(id))`,
          try: R`في مشروع Next (تاب Next.js)، اعمل الصفحة دي، و [[ProductDetails]] client component بيعرض الاسم وزرار «حدّث» بيعمل [[invalidateQueries]]. افتح View Source: الاسم موجود في الـ HTML. افتح Network وقت التحميل: مفيش طلب للـ API من المتصفح. دوس «حدّث»: طلب من المتصفح. بعدين شيل الـ HydrationBoundary وقارن.`,
          flag: "script",
          deep: {
            why: R`الـ Server Components بتجيب البيانات أسرع (جنب الداتابيز) وبتطلّعها في الـ HTML، بس مبتعرفش تعمل refetch ولا optimistic update ولا polling. و React Query في المتصفح بيعرف كل ده بس بيبدأ بـ loading. الاتنين مع بعض: السيرفر يملا الكاش في أول تحميل، والمتصفح يكمّل. ومفيد جدًا لو الكود ده جاي من SPA قديمة كلها React Query: تنقلها لـ Next من غير ما تعيد كتابة الـ components.`,
            how: R`[[dehydrate(queryClient)]] بيحوّل الكاش لـ object عادي (keys و data و وقت الجلب)، و Next بيبعته للمتصفح كـ prop للـ HydrationBoundary (اللي هو client component). في المتصفح، HydrationBoundary بيحط البيانات دي في الـ QueryClient بتاع المتصفح قبل ما الأولاد يترسموا، فـ useQuery يلاقيها.

ليه [[staleTime]] أكبر من صفر؟ لأن البيانات جاية بوقت جلبها من السيرفر، ولو staleTime صفر، أول ما الـ component يعمل mount في المتصفح هيعتبرها قديمة ويطلبها تاني على طول. دقيقة مثلًا بتمنع الطلب الزيادة ده.

ليه [[getQueryClient]] بالشكل ده؟ على السيرفر لازم client جديد لكل طلب، وإلا بيانات مستخدم ممكن تتسرب لطلب مستخدم تاني. في المتصفح client واحد طول عمر الصفحة. ولو عملته بـ [[useState(() => new QueryClient())]] من غير Suspense فوقه، React ممكن ترمي الـ state لو حاجة عملت suspend في أول render فتعمل client جديد وتضيّع الكاش، عشان كده الـ docs بتقترح المتغير على مستوى الـ module في المتصفح. و [[environmentManager.isServer()]] هو البديل الجديد لـ [[isServer]] (لسه موجود بس deprecated).

في Server Component متعملش [[fetch('/api/...')]] لنفسك: نادي الدالة اللي بتكلم الداتابيز مباشرة (تاب Next.js، درس DAL). و [[.catch(noop)]] لأن لو الـ prefetch فشل، الـ client component هيجرّب تاني ويعرض الخطأ بنفسه. وكل صفحة ليها HydrationBoundary بتاعها بالبيانات اللي هي جابتها بس.

ومتعرضش نتيجة الـ query في الـ Server Component نفسه وفي الـ client component مع بعض: لما المتصفح يعمل refetch، الـ client هيتحدث والـ server component لأ، فالشاشة تختلف مع نفسها.`,
            when: R`تطبيق Next.js فيه صفحات تفاعلية بتتحدث (dashboards، و lists بفلاتر، وأي حاجة فيها mutations كتير)، أو نقل SPA بـ React Query لـ Next. لو الصفحة بتعرض بيانات ومش بتتغير في المتصفح، Server Component لوحده أبسط ومفيش داعي لـ React Query.`,
            mistakes: R`QueryClient واحد global على السيرفر: بيانات المستخدمين بتتخلط. و staleTime صفر فالمتصفح بيطلب نفس البيانات تاني فورًا. والـ key في الـ prefetch مختلف عن اللي في useQuery (مثلًا [[id]] string هنا و number هناك: [[['products','detail','5']]] غير [[['products','detail',5]]])، فالـ prefetch راح على الفاضي. وتعمل fetch لـ API route من Server Component في نفس التطبيق. وتنسى إن الـ data لازم تبقى serializable: Date بتوصل string، و Map و class instances بيبوظوا.`
          },
          teach: R`## الفكرة: السيرفر يملا الكاش، والمتصفح يكمّل بيه

الصفحة Server Component بتجيب المنتج من الداتابيز، وتحطه في QueryClient، وتبعت الكاش ده للمتصفح جوه [[HydrationBoundary]]. و [[ProductDetails]] client component بيستخدم [[useQuery]] عادي، فيلاقي البيانات جاهزة.

اتشغّل كمشروع Next.js 16.4 حقيقي ([[next build]] ثم [[next start]]) مع TanStack Query 5.104 و React 19.3، وفتحناه في Chrome headless. [[getProductFromDb]] دالة بتطبع سطر في لوج السيرفر وترجّع المنتج ومعاه [[loadedAt]] (وقت الجلب) عشان نعرف البيانات جت منين، و [[productQueries.detail]] بيعمل fetch لـ route [[/api/products/:id]] في نفس المشروع، و [[ProductDetails]] هو الـ solCode.

---

## ١. [[app/get-query-client.ts]]

~~~text app/get-query-client.ts
import { QueryClient, environmentManager } from '@tanstack/react-query'
const makeQueryClient = () => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
let browserQueryClient: QueryClient | undefined
export function getQueryClient() {
  if (environmentManager.isServer()) return makeQueryClient()
  return (browserQueryClient ??= makeQueryClient())
}
~~~

- [[makeQueryClient]]: دالة بتعمل client جديد بـ [[staleTime]] دقيقة. ليه مش صفر؟ البيانات جاية من السيرفر لسه، ولو صفر المتصفح هيعتبرها قديمة أول ما الـ component يركب ويطلبها تاني.
- [[let browserQueryClient: QueryClient | undefined]]: متغير على مستوى الملف، فاضي في الأول.
- [[environmentManager.isServer()]]: [[true]] لو الكود شغال على السيرفر (مفيش [[window]]). على السيرفر: client **جديد** لكل نداء، عشان كل request ليه كاش لوحده وبيانات مستخدم متوصلش لمستخدم تاني.
- [[a ??= b]]: لو [[a]] null أو undefined حط فيه [[b]]، وفي الحالتين رجّع [[a]]. فالمتصفح بيعمل client مرة واحدة ويرجّعه كل مرة.

## ٢. [[app/providers.tsx]]

~~~text app/providers.tsx
'use client'
<QueryClientProvider client={getQueryClient()}>{children}</QueryClientProvider>
~~~

[['use client']] في أول سطر بيقول لـ Next إن الملف ده client component (فيه context، فلازم). و [[children]] باقي التطبيق. والـ layout بيلف الصفحات بـ [[<Providers>]].

## ٣. الصفحة: [[app/products/[id]/page.tsx]]

~~~text page.tsx
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
~~~

- Server Component، و [[async]] مسموحة هنا بس (مش في client components).
- [[[id]]] في اسم الفولدر معناه جزء متغير في الـ URL، فـ [[/products/5]] يدّي [[id = '5']]. وفي Next الجديد [[params]] Promise، فلازم [[await]].
- [[id]] **نص**، عشان كده [[Number(id)]] في كل مكان: الـ key لازم يبقى [[5]] رقم زي اللي في الـ client، مش [['5']].

~~~text page.tsx
const queryClient = new QueryClient()
await queryClient.query({ queryKey: productKeys.detail(Number(id)), queryFn: () => getProductFromDb(Number(id)) }).catch(noop)
~~~

- client جديد للطلب ده بس.
- [[queryClient.query]]: هات وحط في الكاش. الـ key هو هو بتاع [[productQueries.detail]]، بس الـ queryFn بتكلم الداتابيز مباشرة بدل fetch للـ API.
- [[.catch(noop)]]: لو فشل كمّل عادي، والـ client هيجرّب ويعرض الخطأ.

~~~text page.tsx
<HydrationBoundary state={dehydrate(queryClient)}>
  <ProductDetails id={Number(id)} />
</HydrationBoundary>
~~~

- [[dehydrate(queryClient)]]: بتحوّل الكاش لـ object عادي يتبعت (JSON).
- [[HydrationBoundary]]: client component بياخد الـ object ده ويحطه في الـ QueryClient بتاع المتصفح **قبل** ما الأولاد يترسموا.

## ٤. [[ProductDetails]] (الـ solCode)

~~~text ProductDetails.tsx
const { data, isPending } = useQuery(productQueries.detail(id))
const queryClient = useQueryClient()
if (isPending) return <p>Loading...</p>
...
<button onClick={() => queryClient.invalidateQueries({ queryKey: productKeys.detail(id) })}>حدّث</button>
~~~

ولا سطر مختلف عن SPA عادية. «حدّث» بيعمل invalidate، فالـ query تتجاب تاني من المتصفح.

---

## ٥. اللي حصل لما اتشغّل

### الـ HTML اللي السيرفر بعته ([[curl]])

~~~text curl -s http://localhost:5801/products/5
<h1>Chair</h1>
... "status":"success","fetchStatus":"idle"},"queryKey":["products","detail",5],"queryHash":"[\"products\",\"detail\",5]"} ...
~~~

الاسم موجود في الـ HTML نفسه (ده اللي View Source بيوريه)، والكاش المتحوّل جوه الصفحة بالـ key والحالة.

### في المتصفح

~~~text Network و الشاشة (Chrome headless)
  230ms [error] Failed to load resource: 404      ← favicon.ico، مش موجود في المشروع
 1728ms الشاشة: Chair | 2026-10-07T06:42:11.424Z | حدّث
 1760ms >> click حدّث
 1778ms >> GET /api/products/5
 2587ms الشاشة: Chair | 2026-10-07T06:42:13.181Z | حدّث
~~~

~~~text لوج السيرفر
[server] getProductFromDb 5      ← الصفحة (curl)
[server] getProductFromDb 5      ← الصفحة (Chrome)
[server] getProductFromDb 5      ← route الـ API بعد «حدّث»
~~~

- وقت التحميل: **ولا** طلب [[/api/]] من المتصفح. الـ useQuery لقى البيانات من الـ boundary، و fresh (جوه الدقيقة).
- «حدّث»: طلب من المتصفح، و [[loadedAt]] اتغير من غير reload. يعني الـ query «حية» في المتصفح.

### من غير HydrationBoundary

خلّينا الصفحة ترجّع [[<ProductDetails />]] على طول من غير prefetch:

~~~text curl
<p>Loading...</p>
~~~

~~~text Network
  109ms >> GET /api/products/5      ← المتصفح بيجيب بنفسه بعد الـ hydration
~~~

الـ HTML فيه «Loading...» مكان الاسم، والبيانات بتيجي بطلب زيادة بعد ما الـ JavaScript يشتغل.

---

## الخلاصة

| الخطوة | فين | بتعمل إيه |
|---|---|---|
| [[new QueryClient()]] | السيرفر، لكل request | كاش فاضي للطلب ده |
| [[queryClient.query({ key, queryFn: من الداتابيز })]] | السيرفر | يملا الكاش |
| [[dehydrate]] + [[HydrationBoundary]] | السيرفر ← المتصفح | الكاش يتبعت مع الصفحة |
| [[useQuery]] بنفس الـ key | المتصفح | يلاقيها فورًا، وبعدها refetch و invalidate عادي |

> نفس الـ key بالظبط (رقم مش نص)، و [[staleTime]] أكبر من صفر، و client جديد لكل request على السيرفر.`,
          lines: [
            R`السطور دي ملف مشترك (زي [[get-query-client.ts]]): [[QueryClient]] الكاش، و [[environmentManager]] بيقولك الكود ده شغال على السيرفر ولا في المتصفح.`,
            R`دالة بتعمل client جديد بـ [[staleTime]] دقيقة. ده مهم مع الـ SSR: لو [[staleTime]] بـ [[0]]، البيانات اللي السيرفر لسه جايبها هتبقى stale أول ما توصل المتصفح، فيطلبها تاني على الفاضي.`,
            R`متغير على مستوى الملف هيشيل client المتصفح الوحيد. بيبدأ [[undefined]] لحد ما أول حد يطلبه.`,
            R`الدالة اللي أي component بيناديها عشان ياخد الـ client المناسب للمكان اللي شغال فيه.`,
            R`على السيرفر: client جديد مع كل نداء (يعني كل طلب). لو كان واحد مشترك، الكاش بتاع مستخدم هيفضل في ذاكرة السيرفر ويتبعت لمستخدم تاني بعده.`,
            R`في المتصفح: [[??=]] بتعمل الـ client بس لو المتغير لسه [[undefined]]، وبعد كده بترجّع نفسه دايمًا. لو عملت واحد جديد كل مرة، أي re-render أو suspend أثناء أول تحميل هيبدأ بكاش فاضي والبيانات تضيع.`,
            R`قفلة [[getQueryClient]].`,
            R`السطور دي في ملف الصفحة نفسها: [[dehydrate]] بيحوّل الكاش لـ object عادي ينفع يتبعت، و [[HydrationBoundary]] بيحطه في كاش المتصفح، و [[noop]] نتجاهل بيها خطأ الجلب.`,
            R`صفحة Next.js (App Router) وهي Server Component، فـ [[async]] مسموحة والكود بيشتغل على السيرفر بس. و [[params]] في Next 15 وما بعده [[Promise]]، فلازم [[await]].`,
            R`بنستنى الـ [[params]] وناخد منها [[id]]، ودايمًا نص لأنه جاي من الـ URL.`,
            R`client جديد للطلب ده بس، فبيانات المستخدم ده متوصلش لحد تاني.`,
            R`بنجيب المنتج ونحطه في الكاش. الـ key لازم يبقى **بالظبط** نفس اللي الـ client component هيستخدمه، و [[Number(id)]] مهم: لو حطيت [[id]] نص الـ key هيبقى [[['products', 'detail', '5']]] مش [[5]]، والمتصفح مش هيلاقيه ويطلب تاني. و [[.catch(noop)]] عشان لو فشل الصفحة تترسم برضه، والـ client هيحاول بنفسه.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان الـ JSX مكتوب على كذا سطر.`,
            R`[[dehydrate(queryClient)]] بيطلّع الكاش كله في object بيتبعت مع الـ HTML، و [[HydrationBoundary]] بيحطه في كاش المتصفح قبل ما الأولاد يترسموا، فأي [[useQuery]] جواه بيلاقي البيانات.`,
            R`client component (أول سطر فيه [['use client']]) بيستخدم [[useQuery]] عادي بنفس الـ key: البيانات موجودة من أول render ومفيش loading، وبعدها refetch و invalidate شغالين زي أي query.`,
            R`قفلة [[HydrationBoundary]]: البيانات اللي اتبعتت متاحة لكل اللي جواه.`,
            R`قفلة القوس اللي اتفتح بعد [[return]].`,
            R`قفلة الصفحة.`,
          ],
          sol: R`View Source فيه اسم المنتج جوه الـ HTML، لأن الـ client component اترسم على السيرفر (SSR) والكاش كان مليان. في Network وقت أول تحميل مفيش طلب لـ API المنتجات من المتصفح. زرار «حدّث» بيعمل طلب من المتصفح والاسم يتحدث من غير reload.

من غير HydrationBoundary: الـ HTML فيه «Loading» مكان الاسم، والمتصفح بيعمل الطلب بعد الـ hydration. ولو لقيت الطلب بيتعمل في المتصفح رغم الـ boundary، يا إما staleTime صفر، يا إما الـ key مختلف (string و number).`,
          solCode: R`'use client'
import { useQuery, useQueryClient } from '@tanstack/react-query'

export function ProductDetails({ id }: { id: number }) {
  const { data, isPending } = useQuery(productQueries.detail(id))
  const queryClient = useQueryClient()
  if (isPending) return <p>Loading...</p>
  return (
    <>
      <h1>{data?.name}</h1>
      <button onClick={() => queryClient.invalidateQueries({ queryKey: productKeys.detail(id) })}>حدّث</button>
    </>
  )
}`
        },
        {
          cmd: "unit ولا e2e في Next",
          title: "Next.js: إيه اللي يتختبر بـ Vitest وإيه اللي محتاج متصفح حقيقي",
          desc: R`Vitest و Testing Library بيختبروا الـ Client Components كويس، والدوال العادية (utils و schemas و DAL بـ داتابيز اختبار). بس الـ async Server Components لسه مش مدعومة في Testing Library ([[render(<Page />)]] لـ component بيعمل [[await]] مش هيشتغل)، والـ Server Actions والـ proxy والـ caching محتاجين Next نفسه شغال.

التقسيمة العملية: منطق الـ Server Action في دالة عادية تتختبر unit (بـ mock للـ session والداتابيز أو داتابيز اختبار)، والـ client components بـ Testing Library، والرحلات المهمة كاملة (تسجيل، ودخول، ودفع) بـ Playwright على [[next build && next start]]. تفاصيل Playwright والـ CI في تاب «فحص الكود».`,
          example: R`// lib/orders.ts: المنطق في دالة عادية
export async function placeOrder(input: unknown, deps: { userId: string | null; db: OrdersDb }) {
  if (!deps.userId) return { ok: false as const, error: 'unauthorized' }
  const parsed = orderSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const, error: 'invalid', fieldErrors: z.flattenError(parsed.error).fieldErrors }
  const order = await deps.db.create({ ...parsed.data, userId: deps.userId })
  return { ok: true as const, id: order.id }
}
// app/actions.ts: الـ action رفيع، بيجمع الـ deps وينادي
// 'use server'; export async function placeOrderAction(fd: FormData) { const s = await verifySession(); return placeOrder(Object.fromEntries(fd), { userId: s?.userId ?? null, db }) }
// lib/orders.test.ts
it('rejects guests and invalid input', async () => {
  const db = { create: vi.fn() }
  expect(await placeOrder({ productId: 'p1', qty: 1 }, { userId: null, db })).toEqual({ ok: false, error: 'unauthorized' })
  expect((await placeOrder({ qty: 0 }, { userId: 'u1', db })).ok).toBe(false)
  expect(db.create).not.toHaveBeenCalled()
})
// e2e/checkout.spec.ts (Playwright)
test('guest is redirected to login at checkout', async ({ page }) => {
  await page.goto('/checkout')
  await expect(page).toHaveURL(/\/login/)
})`,
          try: R`خد Server Action عندك في مشروع Next (أو اعمل واحد للطلبات)، وطلّع منطقه في دالة زي [[placeOrder]] بتاخد الـ userId والـ db كـ arguments. اكتب ٣ اختبارات Vitest: ضيف مرفوض، و input غلط، وطلب سليم بيرجّع id. بعدين اكتب اختبار Playwright واحد للرحلة كلها.`,
          flag: "script",
          deep: {
            why: R`في Next.js جزء كبير من الكود بقى على السيرفر، ومش كله بيتختبر بنفس الطريقة. لو حاولت تختبر كل حاجة بـ Testing Library هتصطدم بـ async Server Components، ولو كل حاجة بـ e2e الاختبارات هتبقى بطيئة وهشة. التقسيم الصح بيخلي أغلب الاختبارات سريعة، وقليل منها بطيء بس بيغطي اللي مينفعش يتغطى غير كده.`,
            how: R`الـ Server Action في الآخر دالة async على السيرفر. لو حطيت فيها [[cookies()]] و [[prisma]] و [[revalidatePath]] مباشرة، اختبارها محتاج [[vi.mock]] لـ [[next/headers]] و [[next/cache]] والداتابيز. الأسهل: الـ action يبقى «رفيع» (يقرا الـ session، ويحوّل الـ FormData، وينادي، ويعمل revalidate)، والمنطق كله في دالة بتاخد اللي محتاجاه كـ arguments. دي بتتختبر زي أي دالة. وده نفس فكرة الـ DAL في تاب Next.js.

الـ Client Components: زي أي React component، بـ [[renderWithProviders]]. ولو بتستخدم [[useRouter]] من [[next/navigation]]، اعمله [[vi.mock('next/navigation', ...)]] يرجّع [[push: vi.fn()]]، أو استخدم mock جاهز زي next-router-mock. و [[next/image]] و [[next/link]] بيترسموا عادي في jsdom غالبًا.

الـ async Server Components: الـ docs بتاعة Next نفسها بتقول استخدم e2e ليها. في حالات بسيطة ناس بتعمل [[render(await Page())]] (بتنادي الدالة وتستنى الـ JSX وترسمه)، وده بيشتغل لو مفيش جواها async components تانية ولا حاجات server-only، بس هش.

الـ e2e: Playwright بيشغّل متصفح حقيقي على [[next start]] (مش dev، عشان الكاش والـ static بيتصرفوا زي الإنتاج)، و [[webServer]] في [[playwright.config.ts]] بيشغّل السيرفر قبل الاختبارات. استخدمه للرحلات اللي لو وقعت الشركة هتخسر: الدخول، والتسجيل، والدفع، والصلاحيات. والـ API الخارجي (بوابة الدفع مثلًا) بيتعمله mock بـ [[page.route]] أو بيئة sandbox.`,
            when: R`في أي مشروع Next: Vitest لكل حاجة فيها منطق (دوال، و schemas، و hooks، و client components)، و Playwright لـ ٥ لـ ١٠ رحلات مهمة، وسيب الباقي.`,
            mistakes: R`[[render(<Page />)]] لـ async Server Component وتستغرب الـ error. و Server Action ضخم كل حاجة جواه فمحدش بيختبره. و e2e لكل زرار في الموقع: ساعة CI وبيفشل عشوائي. و e2e على [[next dev]] فالسلوك مختلف عن الإنتاج (الكاش والـ static). و mock لكل حاجة في اختبار الـ action لحد ما الاختبار مبقاش بيختبر غير الـ mocks. وسؤال انترفيو: «هرم الاختبارات في Next؟» unit كتير للمنطق، و component tests للواجهة، و e2e قليل للرحلات الحرجة.`
          },
          teach: R`## الفكرة: المنطق في دالة عادية تتختبر في مللي ثواني، والرحلة كلها في متصفح حقيقي

المثال ٤ حتت: دالة [[placeOrder]] فيها كل منطق الطلب، و Server Action رفيع بينادها (في تعليق)، واختبار Vitest للدالة من غير Next خالص، واختبار Playwright بيفتح صفحة الدفع في متصفح. اتشغّل كده:

- [[placeOrder]] واختباراتها: Vitest 5.0 في Node، بـ zod 4.6. [[orderSchema]] و [[OrdersDb]] مش في المثال، فعرّفناهم: [[productId]] نص مش فاضي، و [[qty]] رقم صحيح من 1 وطالع.
- اختبار Playwright: [[@playwright/test]] 1.63 على Chrome المتسطب. ومعندناش مشروع Next هنا، فشغلناه على سيرفر Node صغير بيعمل نفس السلوك: [[/checkout]] من غير cookie اسمها session بيرد redirect لـ [[/login]]. الـ Server Action نفسه ([[verifySession]] و [[next start]]) من docs Next.js، مش متجرّب هنا.

---

## ١. [[placeOrder]]: المنطق

~~~text lib/orders.ts
export async function placeOrder(input: unknown, deps: { userId: string | null; db: OrdersDb }) {
~~~

- [[input: unknown]]: البيانات جاية من فورم، يعني من المستخدم، فمش بنثق في شكلها. [[unknown]] بيجبرك تفحصها قبل ما تستخدمها.
- [[deps]] (اختصار dependencies): الحاجات اللي الدالة بتعتمد عليها: مين المستخدم ([[string | null]]: id أو null لو ضيف)، والداتابيز. بدل ما الدالة تجيبهم بنفسها ([[cookies()]] و [[prisma]])، بتاخدهم كـ arguments. ده اللي بيخلّي الاختبار يبعت داتابيز وهمية.

~~~text lib/orders.ts
if (!deps.userId) return { ok: false as const, error: 'unauthorized' }
~~~

مفيش مستخدم؟ ارجع على طول من غير ما تلمس الداتابيز. و [[as const]] بيخلي TypeScript يعتبر [[ok]] قيمته [[false]] بالظبط مش أي boolean، فاللي بينادي يقدر يكتب [[if (result.ok)]] و TypeScript يعرف إن [[id]] موجود جوه.

~~~text lib/orders.ts
const parsed = orderSchema.safeParse(input)
if (!parsed.success) return { ok: false as const, error: 'invalid', fieldErrors: z.flattenError(parsed.error).fieldErrors }
~~~

- [[safeParse]]: يفحص من غير ما يرمي error، ويرجّع [[{ success: true, data }]] أو [[{ success: false, error }]].
- [[z.flattenError(error).fieldErrors]]: يحوّل الخطأ لـ object كل خانة فيه array رسايل. جربنا [[{ qty: 0 }]]:

~~~text الناتج
{"ok":false,"error":"invalid","fieldErrors":{"productId":["Invalid input: expected string, received undefined"],"qty":["Too small: expected number to be >=1"]}}
~~~

~~~text lib/orders.ts
const order = await deps.db.create({ ...parsed.data, userId: deps.userId })
return { ok: true as const, id: order.id }
~~~

[[...parsed.data]] بيفرد البيانات اللي اتفحصت، ونضيف عليها [[userId]] من الـ session، مش من الفورم (عشان محدش يعمل طلب باسم حد تاني).

## ٢. الـ Server Action الرفيع (تعليق في المثال)

~~~text app/actions.ts
'use server'
export async function placeOrderAction(fd: FormData) {
  const s = await verifySession()
  return placeOrder(Object.fromEntries(fd), { userId: s?.userId ?? null, db })
}
~~~

- [[Object.fromEntries(fd)]]: يحوّل الـ FormData لـ object عادي.
- [[s?.userId ?? null]]: لو مفيش session خد null.

الـ action مفيهوش أي قرار: بيجمع الـ deps وينادي. فمفيش حاجة مهمة فيه محتاجة اختبار.

---

## ٣. اختبار Vitest

~~~text lib/orders.test.ts
const db = { create: vi.fn() }
expect(await placeOrder({ productId: 'p1', qty: 1 }, { userId: null, db })).toEqual({ ok: false, error: 'unauthorized' })
expect((await placeOrder({ qty: 0 }, { userId: 'u1', db })).ok).toBe(false)
expect(db.create).not.toHaveBeenCalled()
~~~

- [[{ create: vi.fn() }]]: داتابيز وهمية، [[create]] بتسجّل النداءات بس.
- [[toEqual]]: مقارنة عميقة (نفس المفاتيح ونفس القيم)، مش [[toBe]] اللي بيقارن إنه نفس الـ object في الذاكرة.
- الأقواس في [[(await placeOrder(...)).ok]]: استنى الأول، وبعدين اقرا [[ok]].
- وفي الحالتين [[create]] متنادتش.

### الـ solCode: الطلب السليم

~~~text lib/orders.test.ts
const db = { create: vi.fn().mockResolvedValue({ id: 'o1' }) }
const result = await placeOrder({ productId: 'p1', qty: 2 }, { userId: 'u1', db })
expect(result).toEqual({ ok: true, id: 'o1' })
expect(db.create).toHaveBeenCalledWith({ productId: 'p1', qty: 2, userId: 'u1' })
~~~

[[mockResolvedValue(x)]]: الدالة الوهمية بترجّع promise بتخلص بـ x، زي الداتابيز الحقيقية. و [[toHaveBeenCalledWith]] بيتأكد إن [[userId]] اتضاف.

~~~text npx vitest run src/lib/orders.test.ts --reporter=verbose
 ✓ src/lib/orders.test.ts > rejects guests and invalid input 6ms
 ✓ src/lib/orders.test.ts > creates an order for a signed-in user 1ms
      Tests  2 passed (2)
   Duration  452ms
~~~

6ms و 1ms: مفيش Next ولا داتابيز ولا شبكة.

---

## ٤. اختبار Playwright

~~~text e2e/checkout.spec.ts
test('guest is redirected to login at checkout', async ({ page }) => {
  await page.goto('/checkout')
  await expect(page).toHaveURL(/\/login/)
})
~~~

- [[test]] و [[expect]] هنا من [[@playwright/test]]، مش Vitest.
- [[({ page })]]: Playwright بيدّيك تاب متصفح جديد ونضيف لكل اختبار.
- [[page.goto('/checkout')]]: افتح الصفحة. المسار نسبي، بيتكمّل على [[baseURL]] من الإعداد.
- [[toHaveURL(/\/login/)]]: الـ URL فيه [[/login]]. [[/.../]] regex، و [[\/]] يعني [[/]] نفسها. وبيستنى ويعيد (افتراضيًا لحد ٥ ثواني) لحد ما يتحقق، عشان الـ redirect ممكن ياخد لحظة.

~~~text npx playwright test
Running 1 test using 1 worker
  ok 1 e2e\checkout.spec.ts:2:1 › guest is redirected to login at checkout (282ms)
  1 passed (2.0s)
~~~

وعشان نشوف شكل الفشل، بعتنا cookie session فالسيرفر معملش redirect (وقللنا الـ timeout لثانيتين):

~~~text الناتج
Error: expect(page).toHaveURL(expected) failed
Expected pattern: /\/login/
Received string:  "http://localhost:5808/checkout"
Timeout: 2000ms
~~~

### الـ [[webServer]] في الإعداد (الـ solCode)

~~~text playwright.config.ts
webServer: { command: 'npm run build && npm run start', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }
~~~

- [[command]]: Playwright بيشغّل الأمر ده قبل الاختبارات، ويقفله بعدها. [[build]] و [[start]] مش [[dev]]، عشان التطبيق يتصرف زي الإنتاج.
- [[url]]: يستنى لحد ما الرابط ده يرد، وبعدين يبدأ.
- [[reuseExistingServer: !process.env.CI]]: على جهازك لو السيرفر شغال أصلًا استخدمه، وفي الـ CI (المتغير [[CI]] موجود) شغّل واحد جديد دايمًا.

في التجربة نفس الشكل بالظبط بس [[command: 'node e2e/server.mjs']]، و Playwright شغّله وقفله لوحده: بعد الاختبار البورت مكانش فيه حد بيسمع.

---

## الخلاصة

| الكود | يتختبر بـ | ليه |
|---|---|---|
| منطق Server Action | Vitest على دالة بتاخد [[deps]] | مللي ثواني، من غير Next |
| Client Components | Vitest + Testing Library | زي أي React |
| async Server Components | Playwright | Testing Library لسه مش بيدعمها |
| رحلة كاملة (دخول، دفع) | Playwright على [[next build && next start]] | الكاش والـ redirects زي الإنتاج |

> لو الـ action فيه قرار (مين مسموح له، والبيانات صح ولا لأ)، طلّعه في دالة بتاخد اللي محتاجاه كـ arguments.`,
          lines: [
            R`دالة الـ business logic بتاعة إنشاء الطلب، مفصولة عن الـ Server Action. بتاخد [[input]] نوعه [[unknown]] (جاي من المستخدم ومحدش ضامن شكله)، و [[deps]] فيها المستخدم الحالي والداتابيز. لأنهم arguments، الاختبار يقدر يبعت بدايل وهمية من غير Next ولا داتابيز حقيقية.`,
            R`لو مفيش مستخدم داخل، ارجع فورًا بـ [[unauthorized]] قبل أي حاجة تانية. [[as const]] بتخلي نوع [[ok]] هو [[false]] بالظبط مش [[boolean]]، فاللي بينادي يقدر يفرّق بين النجاح والفشل في TypeScript.`,
            R`[[safeParse]] بتتأكد من الـ input بنفس الـ zod schema اللي الفورم بيستخدمها، ومبترميش: بترجّع [[success]] ومعاها يا البيانات يا الخطأ.`,
            R`لو البيانات غلط رجّع [[invalid]] ومعاها [[fieldErrors]]: object فيه رسايل الأخطاء لكل خانة (زي [[qty]])، بيطلّعه [[z.flattenError]] من خطأ zod، فالفورم يعرض كل رسالة تحت خانتها.`,
            R`هنا بس بنكتب في الداتابيز، بالبيانات اللي zod نضّفها ([[parsed.data]]) ومعاها [[userId]] من الـ session مش من الـ input، عشان محدش يبعت [[userId]] حد تاني.`,
            R`نجح: رجّع [[ok: true]] و [[id]] الطلب الجديد، عشان الـ Server Action يحوّل لصفحة الطلب مثلًا.`,
            R`قفلة [[placeOrder]].`,
            R`اختبار Vitest عادي بينادي الدالة مباشرة، من غير Next ولا سيرفر ولا متصفح، فبيخلص في مللي ثواني.`,
            R`داتابيز وهمية فيها [[create]] بس كدالة وهمية بتسجّل النداءات، لأن ده كل اللي [[placeOrder]] بتستخدمه من الداتابيز.`,
            R`بيانات سليمة بس [[userId: null]] (ضيف): لازم ترجّع [[unauthorized]] بالظبط. [[toEqual]] بتقارن الـ object بالقيمة مش بالمرجع، فلو اترجّعت خاصية زيادة أو ناقصة الاختبار يفشل.`,
            R`مستخدم داخل بس [[qty: 0]] ومن غير [[productId]]: الـ schema لازم ترفض. بنبص على [[ok]] بس، لأن نص رسايل zod ممكن يتغير ومش هو اللي بنختبره.`,
            R`في الحالتين ولا مرة اتكتب في الداتابيز. ده بيضمن إن الشروط فعلًا بتوقف قبل [[create]]، مش بترجّع خطأ بعد ما الطلب اتعمل.`,
            R`قفلة اختبار Vitest.`,
            R`ده ملف تاني خالص: اختبار Playwright بيشغّل متصفح حقيقي على التطبيق وهو شغال. [[page]] هو الـ tab اللي Playwright بيديهولك، والاختبار ده بيغطي اللي الـ unit test مش بيشوفه: الـ proxy والـ redirect والـ cookies مع بعض.`,
            R`افتح صفحة الدفع من غير ما تعمل login، كأن ضيف كتب اللينك بإيده.`,
            R`[[toHaveURL]] بتستنى (لحد 5 ثواني افتراضيًا) لحد ما عنوان الصفحة يطابق الـ regex، فالتحويل لصفحة الدخول بيتأكد من غير sleep. والـ [[\/]] عشان الشرطة المايلة جوه regex لازم تتعمل escape.`,
            R`قفلة اختبار Playwright.`,
          ],
          sol: R`الاختبارات التلاتة بيعدّوا في مللي ثواني من غير Next ولا داتابيز. الضيف: [[{ ok: false, error: 'unauthorized' }]] و [[db.create]] متناداش. الـ input الغلط: [[ok: false]] ومعاه [[fieldErrors]]. السليم: [[db.create]] اتنادى بالبيانات ومعاها [[userId]]، والنتيجة [[{ ok: true, id }]].

اختبار Playwright بيعدّي لو الـ proxy أو الصفحة بتعمل redirect للدخول. لو فشل بـ timeout على [[toHaveURL]]، غالبًا الصفحة بتعرض رسالة «سجّل دخول» من غير redirect، فغيّر الاختبار يدوّر على النص بدل الـ URL، أو قرر إيه السلوك الصح.`,
          solCode: R`it('creates an order for a signed-in user', async () => {
  const db = { create: vi.fn().mockResolvedValue({ id: 'o1' }) }
  const result = await placeOrder({ productId: 'p1', qty: 2 }, { userId: 'u1', db })
  expect(result).toEqual({ ok: true, id: 'o1' })
  expect(db.create).toHaveBeenCalledWith({ productId: 'p1', qty: 2, userId: 'u1' })
})

// playwright.config.ts
// webServer: { command: 'npm run build && npm run start', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }`
        }
      ]
    }
]);
