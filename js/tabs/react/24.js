// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الرسم على السيرفر",
      l: 2,
      n: "القارئ يرسم React على سيرفر Node بإيده: HTML كامل، و streaming، و static، ويقرا خطأ hydration ويصلّحه.",
      items: [
        {
          cmd: "SSR و hydration",
          title: "SSR يعني إيه في React، والـ hydration بيعمل إيه؟",
          desc: R`SSR إن الـ components تترسم HTML على السيرفر ([[renderToString]] زمان، و [[renderToPipeableStream]] أو [[renderToReadableStream]] دلوقتي مع streaming)، فالمستخدم ومحركات البحث بيشوفوا المحتوى قبل ما الـ JS يتحمّل. بعدين في المتصفح، [[hydrateRoot]] بترسم نفس الـ components وتربط الـ events بالـ DOM الموجود بدل ما تعمله من جديد، ودي الـ hydration. لازم الناتج يبقى هو هو في الاتنين، وإلا hydration mismatch. SPA زي Vite مفيهاش SSR: الـ HTML فاضي ([[<div id="root">]]) والمتصفح بيرسم كل حاجة. وفي Next.js ده بيحصل لوحده، ومع Server Components فيه طبقة تانية (تاب Next.js، أسئلة الانترفيو).`,
          example: R`// server
const html = renderToString(<App url={req.url} />)
res.send($__bt<div id="root">$__{html}</div><script src="/client.js"></script>$__bt)
// client
hydrateRoot(document.getElementById('root')!, <App url={location.pathname + location.search} />)
// SPA: createRoot(document.getElementById('root')!).render(<App />)`,
          try: R`افتح موقع Next.js ومشروع Vite، واعمل View Source على الاتنين: فين المحتوى؟ وبعدين في Next، اقفل JavaScript من DevTools (Command menu > Disable JavaScript) واعمل refresh: إيه اللي شغال وإيه اللي لأ؟`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم الفرق بين «فين الـ HTML بيتعمل» و «إمتى الصفحة تبقى تفاعلية»، وده أساس أي نقاش عن Next.js والأداء والـ SEO.",
            how: R`الترتيب: السيرفر بيبعت HTML كامل (المستخدم بيشوف المحتوى بسرعة، FCP و LCP أحسن)، وبعدين الـ JS يتحمّل، وبعدين hydration (لحد ما تخلص الزراير شكلها موجود بس مبتشتغلش). الـ streaming بيبعت الـ HTML على أجزاء مع Suspense، و selective hydration في React 18 بيعمل hydration للجزء اللي المستخدم داس عليه الأول. أسباب الـ mismatch: [[Date.now()]]، و [[Math.random()]]، و [[window]] في الـ render، و localStorage، و HTML مش صالح. والحل القيم الخاصة بالمتصفح في effect بعد الـ hydration.`,
            when: R`«SSR ولا CSR؟»، و «ليه الزرار مش شغال في أول ثانية؟» (لسه متعملّهاش hydration)، و «إيه اللي بيعمل hydration error؟»، و «SSR بيحسّن الـ SEO إزاي؟».`,
            mistakes: R`«SSR معناه مفيش JS». و «hydration يعني الـ render من الأول» (لأ، بيعيد استخدام الـ DOM). و «SPA مينفعش تتأرشف خالص» (جوجل بيشغّل JS بس أبطأ وأقل ضمانًا).`
          },
          teach: R`## الفكرة: الـ HTML يتعمل على السيرفر، والـ events تتربط في المتصفح

المثال ٣ أجزاء: سطرين على السيرفر، وسطر في المتصفح، وتعليق بيوري الـ SPA للمقارنة. جربنا الجزء الأول بـ [[renderToString]] في Node 24، والتاني بـ [[hydrateRoot]] في Chrome headless (React 19.3)، على component فيه عنوان وزرار عداد:

~~~text App.tsx (للتجربة)
export function App({ url }: { url: string }) {
  const [n, setN] = useState(0)
  return <main><h1>Page {url}</h1><button onClick={() => setN(n + 1)}>Clicked {n}</button></main>
}
~~~

---

## ١. على السيرفر: [[renderToString]]

~~~text المثال
// server
const html = renderToString(<App url={req.url} />)
~~~

[[renderToString]] من [[react-dom/server]] بتنادي الـ components وترجّع النتيجة **نص HTML** بدل ما ترسم في DOM. و [[req.url]] الـ path اللي المستخدم طلبه (من Express مثلًا)، عشان السيرفر يعرف يرسم أنهي صفحة.

~~~text الناتج (Node 24، url = /orders)
<main><h1>Page <!-- -->/orders</h1><button>Clicked <!-- -->0</button></main>
~~~

حاجتين تلاحظهم:

- [[<!-- -->]]: تعليق HTML فاضي بين «Page» و [[/orders]]. ده لأنهم في JSX نصين منفصلين (نص ثابت و [[{url}]])، و React بتعلّم الحد بينهم عشان وقت الـ hydration تعرف تطابق كل نص.
- مفيش [[onClick]] في الـ HTML. الـ HTML شكل بس، والزرار لسه ميعملش حاجة.

~~~text المثال
res.send($__bt<div id="root">$__{html}</div><script src="/client.js"></script>$__bt)
~~~

بنحط الـ HTML جوه الصفحة، ومعاه [[<script>]] بيحمّل كود الـ React للمتصفح. ([[$__{html}]] جوه الـ template string بتحط قيمة المتغير.)

## ٢. في المتصفح: [[hydrateRoot]]

~~~text المثال
// client
hydrateRoot(document.getElementById('root')!, <App url={location.pathname + location.search} />)
~~~

- [[document.getElementById('root')!]]: الـ div اللي فيه الـ HTML الجاهز. [[!]] بتقول لـ TypeScript «مش null».
- [[location.pathname + location.search]]: نفس اللي السيرفر شافه في [[req.url]] (الـ path ومعاه الـ query، زي [[/orders?page=2]])، عشان الناتج يطلع **نفس** الـ HTML. لو بعتنا [[location.pathname]] بس، المتصفح هيرسم [[Page /orders]] والسيرفر رسم [[Page /orders?page=2]]: جربناها بـ [[renderToString]] و [[hydrateRoot]] في jsdom، وطلع hydration error و [[same <button> node: false]]، ومع [[+ location.search]] مفيش error والزرار نفس العنصر.
- [[hydrateRoot]] بترسم الـ components في الذاكرة، وبدل ما تعمل DOM جديد بتمشي على الـ DOM الموجود وتربط فيه الـ events. ده الـ hydration.

جربنا: دوسنا الزرار قبل الـ hydration، وبعدين عملنا hydration، ودوسنا تاني:

~~~text الناتج (Chrome)
before hydration, click -> Clicked 0
same <button> node after hydration: true
after hydration, click -> Clicked 1
~~~

- قبل الـ hydration الزرار ظاهر بس مبيعملش حاجة (ده اللي المستخدم بيحسه في أول ثانية في موقع SSR).
- [[true]]: نفس عنصر الزرار، React معملتش واحد جديد.
- بعدها [[onClick]] اشتغل.

## ٣. الـ SPA

~~~text المثال
// SPA: createRoot(document.getElementById('root')!).render(<App />)
~~~

في مشروع Vite عادي [[index.html]] فيه [[<div id="root"></div>]] فاضي، و [[createRoot]] بيعمل كل الـ DOM من الصفر في المتصفح. يعني لحد ما الـ JS يتحمّل ويشتغل، الصفحة بيضا.

---

## ٤. الـ hydration mismatch

خلّينا الـ component يكتب [[Math.random()]] في [[<p>]]. السيرفر طلّع رقم، والمتصفح طلّع رقم تاني:

~~~text الناتج (Chrome)
Hydration failed because the server rendered text didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:
- A server/client branch $__btif (typeof window !== 'undefined')$__bt.
- Variable input such as $__btDate.now()$__bt or $__btMath.random()$__bt ...
same <button> node after hydration: false
~~~

React لاقت الناتج مختلف، فرمت الـ HTML ورسمت الجزء ده من الأول في المتصفح ([[false]]: عنصر جديد). يعني خسرت فايدة الـ SSR للجزء ده. الحل: أي قيمة خاصة بالمتصفح ([[Date.now()]] و [[Math.random()]] و [[window]] و localStorage) تتحط في [[useEffect]] بعد الـ hydration.

---

## الخلاصة

| | SSR + hydration | SPA |
|---|---|---|
| الـ HTML الأول | فيه المحتوى | [[<div id="root"></div>]] فاضي |
| بيترسم فين | [[renderToString]] أو [[renderToPipeableStream]] على السيرفر | [[createRoot]] في المتصفح |
| التفاعل | بعد [[hydrateRoot]] | بعد ما الـ JS يشتغل |
| شرط | السيرفر والمتصفح يطلّعوا نفس الناتج | مفيش |
| من غير JS | المحتوى ظاهر واللينكات شغالة | صفحة بيضا |`,
          lines: [
            R`على السيرفر: [[renderToString]] بيشغّل الـ components ويطلّع HTML جاهز كنص. بنبعتله [[req.url]] عشان يرسم الصفحة اللي اتطلبت. المستخدم بيشوف المحتوى قبل ما الـ JS ينزل، بس الزراير لسه مش شغالة. (الـ effects مبتشتغلش على السيرفر.)`,
            R`بيبعت HTML الصفحة وجواه الـ HTML اللي اترسم، ومعاه [[<script>]] بتاع الـ client اللي هيشغّل React في المتصفح. والـ id لازم يبقى [[root]] لأن ده اللي الـ client هيدوّر عليه.`,
            R`في المتصفح: [[hydrateRoot]] بيرسم نفس الـ App ويمشي على الـ HTML الموجود بدل ما يبنيه من الأول، ويربط الـ events بالعناصر اللي موجودة. لازم أول render في المتصفح يطلع نفس HTML السيرفر، وإلا React بيطلّع hydration error؛ عشان كده بنبعت [[location.pathname + location.search]]، وده نفس [[req.url]] اللي السيرفر رسم بيه (الـ path والـ query). لو بعتنا [[pathname]] بس والـ URL فيه [[?page=2]]، النص هيختلف و React يرمي الـ HTML ويرسم من الأول. وفي SPA من غير SSR بتستخدم [[createRoot]] اللي بيرسم من الصفر.`,
          ],
          sol: R`View Source في Next: المحتوى كله موجود كـ HTML. في Vite: [[<div id="root"></div>]] فاضي وملفات JS بس. من غير JavaScript: صفحة Next بتظهر بالمحتوى واللينكات العادية شغالة (تنقل كامل)، بس أي زرار بيعتمد على onClick مش شغال (إلا الفورمات اللي بـ Server Actions، بتتبعت كفورم عادي). وموقع Vite صفحة بيضا.`
        }
      ]
    }
]);
