// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "React Compiler",
      l: 2,
      n: "القارئ يشغّل الـ compiler على مشروع جديد أو قديم، ويعرف إيه اتـ compile وإيه لأ وليه، ويطفّيه على حتة لو عملت مشكلة.",
      items: [
        {
          cmd: "React Compiler",
          title: "React Compiler: الـ memoization لوحده وقت الـ build، وإمتى تشيل useMemo",
          desc: R`React Compiler بيقرا الـ components والـ hooks وقت الـ build ويضيف memoization لوحده: كل قيمة محسوبة، وكل object و arrow function، وكل عنصر JSX بيتحفظ ومبيتعملش تاني غير لما اللي بيعتمد عليه يتغير. النتيجة إن أغلب الـ renders الزيادة بتختفي من غير ما تكتب [[memo]] ولا [[useMemo]] ولا [[useCallback]].

نزل v1.0 stable في أكتوبر ٢٠٢٥، وبيشتغل مع React 17 و 18 و 19. في Vite بتضيفه كـ Babel preset، وفي Next.js [[reactCompiler: true]]، و eslint-plugin-react-hooks الجديد فيه قواعده.`,
          example: R`// npm i -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler
// vite.config.ts (مع @vitejs/plugin-react 6)
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
export default defineConfig({ plugins: [react(), babel({ presets: [reactCompilerPreset()] })] })
// next.config.ts: const nextConfig = { reactCompiler: true }
// الكود الجديد: من غير memo ولا useMemo ولا useCallback
function ProductsPage({ products, query }: { products: Product[]; query: string }) {
  const visible = products.filter(p => p.name.includes(query))
  const handleAdd = (id: string) => addToCart(id)
  return <ProductGrid items={visible} onAdd={handleAdd} />
}
// component مش آمن للـ compiler؟ استثنيه لحد ما تصلّحه:
function LegacyWidget() {
  'use no memo'
  return <div ref={legacyRef} />
}`,
          try: R`خد مثال درس «إمتى بيعيد الرسم» (Plain و ExpensiveChild بـ console.log)، وشغّله من غير الـ compiler وعد الـ renders مع دوسة count. بعدين ضيف الـ preset واعمل restart لـ [[npm run dev]]، ودوس تاني. وافتح React DevTools: الـ components اللي اتعملها compile عليها علامة «Memo ✨».`,
          flag: "script",
          deep: {
            why: R`الـ memoization اليدوي مرهق وبيتنسي: dependencies ناقصة، و useCallback في مكان مش محتاجه، و memo مكسور بسبب prop واحدة. والكود بيبقى مليان لف حوالين كل حاجة. الـ compiler بيعمل ده بدقة أعلى من البني آدم (بيحفظ على مستوى القيمة الواحدة، حتى عناصر JSX جوه الـ return)، والكود بيرجع بسيط.`,
            how: R`الـ compiler بيحلل كل component كدالة: إيه القيم اللي بتعتمد على إيه. وبيطلّع كود بيستخدم cache صغير جوه الـ component ([[react/compiler-runtime]]): لو [[products]] و [[query]] زي ما هم، [[visible]] بترجع من الكاش، و [[handleAdd]] نفس الدالة، وعنصر [[<ProductGrid ... />]] نفسه نفس الـ object، فـ React بتتخطى رسمه. ده متجرّب: مثال «إمتى بيعيد الرسم» بالـ compiler مبيرسمش Plain ولا ExpensiveChild ولا حتى MemoWithObject اللي واخد object مكتوب في الـ JSX.

بيعتمد إنك ماشي على قواعد React: الـ components pure، ومفيش تعديل للـ props أو الـ state في المكان، ومفيش قراية لـ [[ref.current]] وقت الرسم، والـ hooks بتتنادى بنفس الترتيب. لو لقى component بيكسر القواعد بيتخطاه (بيسيبه زي ما هو) بدل ما يبوّظه، و eslint-plugin-react-hooks (v6 وبعده) فيه قواعد زي [[react-hooks/purity]] و [[react-hooks/refs]] و [[react-hooks/immutability]] بتقولك فين المشاكل دي حتى لو مش مركّب الـ compiler.

إعداد Vite اتغير: مع [[@vitejs/plugin-react]] 6 (Vite 8) بقى [[reactCompilerPreset()]] مع [[@rolldown/plugin-babel]]، والشكل القديم [[react({ babel: { plugins: ['babel-plugin-react-compiler'] } })]] لـ plugin-react 5 وقبله. وفيه خيار [[react({ compiler: true })]] بنسخة Rust بس لسه experimental. و [[compilationMode: 'annotation']] بيخليه يشتغل بس على الـ components اللي فيها [['use memo']]، مفيد لو بتدخّله في مشروع كبير تدريجيًا.

وuseMemo و useCallback؟ للكود الجديد: متكتبهمش، إلا كـ escape hatch لما محتاج تحكم دقيق (قيمة dependency في effect لازم تفضل ثابتة). للكود الموجود: الـ docs بتقول سيبهم أو اختبر كويس قبل ما تشيلهم، لأن شيلهم ممكن يغيّر ناتج الـ compile.`,
            when: R`أي مشروع React جديد في ٢٠٢٦: فعّله من الأول. ومشروع قديم: ركّب قواعد eslint الأول وصلّح اللي بتطلّعه، وبعدين فعّل الـ compiler (أو annotation mode لأجزاء معينة) واختبر.`,
            mistakes: R`تفتكر إن الـ compiler بيصلّح كود مش pure: هو بيتخطاه، فمش هتاخد الفايدة. وتشيل كل useMemo من مشروع قديم مرة واحدة من غير اختبار. وتقرا [[ref.current]] أو تعدّل object جاي من props وقت الرسم، فالـ compiler يتخطى الـ component بصمت. ومكتبات بتعتمد على إن الـ component بيعيد الرسم كل مرة (زي بعض المكتبات اللي بترجّع object mutable من hook)، فالشاشة ممكن متتحدثش: دي بتستثنيها بـ [['use no memo']]. وتنسى الـ restart بعد تغيير الـ config. وسؤال انترفيو في ٢٠٢٦: «لسه محتاج useMemo؟» الإجابة: مع الـ compiler غالبًا لأ، وبرضه لازم تفهم الـ referential equality عشان تقرا الكود القديم وتفهم ليه component اتخطى.`
          },
          teach: R`## الفكرة: نفس الكود، والـ build بيضيف الـ memo

المثال ٣ حتت: إعداد Vite عشان الـ compiler يشتغل، و component مكتوب عادي من غير أي memo، و component مستثنى بـ [['use no memo']]. اتجرّب في مشروع Vite 8.3 + React 19.3 + [[@vitejs/plugin-react]] 6.1 + [[babel-plugin-react-compiler]] 1.0، في Chrome headless، مرة من غير الـ compiler ومرة بيه.

---

## ١. التسطيب

~~~bash
npm i -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler
~~~

- [[npm i]] اختصار [[npm install]]، و [[-D]] يعني devDependency: محتاجينه وقت الـ build بس، مش جوه الكود اللي بيوصل للمتصفح.
- [[babel-plugin-react-compiler]]: الـ compiler نفسه، مكتوب كـ plugin لـ Babel (أداة بتقرا JavaScript وتحوّله لـ JavaScript تاني).
- [[@babel/core]]: Babel نفسه.
- [[@rolldown/plugin-babel]]: Vite 8 بيستخدم Rolldown (bundler مكتوب بـ Rust) ومبيشغّلش Babel لوحده، فده plugin بيشغّل Babel جواه.

## ٢. [[vite.config.ts]]

~~~text vite.config.ts
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
export default defineConfig({ plugins: [react(), babel({ presets: [reactCompilerPreset()] })] })
~~~

- [[import react, { reactCompilerPreset }]]: من نفس الـ package حاجتين: الـ default export (الـ plugin العادي، سمّيناه [[react]]) واسم تاني بين [[{ }]] هو [[reactCompilerPreset]].
- [[react()]]: الـ plugin العادي بتاع React (JSX و Fast Refresh).
- [[reactCompilerPreset()]]: preset (مجموعة إعدادات Babel جاهزة) فيها الـ compiler، ومتظبطة إنها تشتغل على ملفات React بس.
- [[babel({ presets: [...] })]]: شغّل Babel بالـ preset ده.

بعد أي تغيير في الـ config لازم تقفل [[npm run dev]] وتشغّله تاني.

و [[// next.config.ts: const nextConfig = { reactCompiler: true }]]: في Next.js مفيش الكلام ده كله، سطر واحد في الإعدادات (لسه محتاج تسطّب [[babel-plugin-react-compiler]]، من الـ docs).

---

## ٣. component عادي

~~~text المثال
function ProductsPage({ products, query }: { products: Product[]; query: string }) {
  const visible = products.filter(p => p.name.includes(query))
  const handleAdd = (id: string) => addToCart(id)
  return <ProductGrid items={visible} onAdd={handleAdd} />
}
~~~

- [[Product[]]]: array من [[Product]] (نوع عرّفناه [[{ id: string; name: string }]]).
- [[products.filter(p => ...)]]: array جديد فيه المنتجات اللي اسمها فيه [[query]]. من غير compiler ده array جديد كل render.
- [[handleAdd]]: arrow جديدة كل render.
- [[<ProductGrid items={visible} onAdd={handleAdd} />]]: يعني من غير compiler، ProductGrid بياخد props جديدة كل مرة، وحتى لو لفّيته في [[memo]] هيترسم.

### الـ compiler طلّع إيه؟

ده الكود اللي Vite بعته للمتصفح فعلًا لـ ProductsPage (شلنا سطور الـ debug بتاعة التطوير):

~~~text ProductsPage بعد الـ compile
const $ = _c(8);
const { products, query } = t0;
let t1;
if ($[1] !== products || $[2] !== query) {
  ...
  t1 = products.filter(t2);
  $[1] = products;
  $[2] = query;
  $[3] = t1;
} else {
  t1 = $[3];
}
const visible = t1;
const handleAdd = _temp;
let t2;
if ($[6] !== visible) {
  t2 = _jsxDEV(ProductGrid, { items: visible, onAdd: handleAdd });
  $[6] = visible;
  $[7] = t2;
} else {
  t2 = $[7];
}
return t2;
~~~

- [[_c(8)]]: من [[react/compiler-runtime]]، بيدّي الـ component array صغير ([[$]]) فيه ٨ خانات بيفضل موجود بين الـ renders. ده الكاش.
- [[if ($[1] !== products || $[2] !== query)]]: لو [[products]] أو [[query]] اتغيروا عن آخر مرة ([[||]] = «أو»)، احسب الفلتر من جديد واحفظه. غير كده خد [[$[3]]] القديم. ده زي [[useMemo]] بالظبط، من غير ما تكتبه.
- [[const handleAdd = _temp]]: الدالة مبتعتمدش على أي حاجة من الـ component، فالـ compiler طلّعها برا خالص كدالة واحدة ثابتة.
- [[if ($[6] !== visible)]]: حتى عنصر JSX نفسه بيتحفظ. لو [[visible]] زي ما هي، بيرجّع نفس الـ object، و React لما بتلاقي نفس العنصر بتتخطى رسم ProductGrid.

### التجربة

ProductGrid فيه [[console.log('render ProductGrid', items.length)]]، والأب فيه زرار count (مالوش دعوة بالمنتجات) وزرار بيغيّر [[query]]:

| الدوسة | من غير compiler | بالـ compiler |
|---|---|---|
| count (مرتين) | [[render ProductGrid 2]] مع كل دوسة | ولا سطر |
| query | [[render ProductGrid 1]] | [[render ProductGrid 1]] |

لما [[query]] اتغيرت فعلًا، الاتنين رسموا (الفلتر لازم يتعاد). لما حاجة مش ليها علاقة اتغيرت، الـ compiler منع الـ render. ونفس الكلام في درس «إمتى بيعيد الرسم»: بالـ compiler دوسة count مرسمتش غير Parent.

---

## ٤. [['use no memo']]

~~~text المثال
function LegacyWidget() {
  'use no memo'
  return <div ref={legacyRef} />
}
~~~

- [['use no memo']]: نص لوحده أول سطر في الدالة (directive، زي [['use client']]). الـ compiler بيشوفه ويسيب الدالة زي ما هي.

وده فعلًا اللي طلع في الكود المبعوت: [[function LegacyWidget() { "use no memo"; return _jsxDEV("div", { ref: legacyRef }) }]] من غير [[_c]] خالص. استخدمه مؤقتًا لـ component بيبوظ مع الـ compiler لحد ما تصلّحه.

---

## ٥. الـ solCode: قواعد eslint

~~~bash
npm i -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler eslint-plugin-react-hooks@latest
~~~

[[@latest]] بعد اسم الـ package: هات آخر نسخة (اتسطّب 7.1.1).

~~~text eslint.config.js
import reactHooks from 'eslint-plugin-react-hooks'
export default [
  reactHooks.configs.flat.recommended,
]
~~~

- [[eslint.config.js]]: ملف إعدادات ESLint الجديد (flat config): array كل عنصر فيه مجموعة إعدادات.
- [[reactHooks.configs.flat.recommended]]: القواعد الموصى بيها. في 7.1.1 فيها [[rules-of-hooks]] و [[exhaustive-deps]] القديمين، وجنبهم قواعد الـ compiler: [[purity]] و [[refs]] و [[immutability]] و [[set-state-in-render]] و [[static-components]] وغيرهم.

جرّبناها على component فيه كسر لقواعد React:

~~~text Bad.jsx
const renders = useRef(0)
renders.current++
const id = Math.random()
return <p id={id}>{renders.current}</p>
~~~

~~~text الناتج (eslint)
4:3   error  Error: Cannot access refs during render        react-hooks/refs
6:14  error  Error: Cannot call impure function during render  react-hooks/purity
7:22  error  Error: Cannot access refs during render        react-hooks/refs
✖ 4 problems (4 errors, 0 warnings)
~~~

- [[4:3]] يعني سطر ٤، عمود ٣.
- [[refs]]: قرايتك أو كتابتك لـ [[ref.current]] وقت الرسم (سطر ٤ طلع مرتين: مرة للقراية ومرة للكتابة، فبقوا ٤ مشاكل).
- [[purity]]: [[Math.random()]] بيطلّع رقم مختلف كل render، والـ component المفروض يطلّع نفس الناتج لنفس الـ props.

الـ components اللي فيها حاجات زي دي هي اللي الـ compiler بيتخطاها، فصلّحها الأول.

---

## الخلاصة

| | من غير compiler | بالـ compiler |
|---|---|---|
| حساب في الـ render | كل مرة، إلا لو [[useMemo]] | محفوظ لحد ما الـ inputs تتغير |
| object و arrow في الـ JSX | جديد كل مرة | نفس المرجع |
| عنصر JSX لـ child | جديد كل مرة | نفسه، فالـ child بيتخطى |
| component بيكسر القواعد | شغال | بيتساب زي ما هو |

- Vite 8: [[babel({ presets: [reactCompilerPreset()] })]] جنب [[react()]]. Next.js: [[reactCompiler: true]].
- [['use no memo']] استثناء مؤقت.
- قواعد [[eslint-plugin-react-hooks]] بتقولك إيه اللي مانع الـ compiler.`,
          lines: [
            R`[[defineConfig]] من [[vite]] بيدّيك autocomplete وفحص أنواع للإعدادات في [[vite.config.ts]]، ومبيغيّرش أي سلوك وقت التشغيل.`,
            R`[[react]] هو الـ plugin العادي (JSX و Fast Refresh)، و [[reactCompilerPreset]] export جاهز من نفس الحزمة (الإصدار 6) فيه إعداد الـ compiler، فمش محتاج تكتبه بإيدك.`,
            R`الإصدار 6 من [[@vitejs/plugin-react]] مبقاش بيشغّل Babel لوحده، والـ compiler لسه Babel plugin، فـ [[@rolldown/plugin-babel]] هو اللي بيشغّل Babel جوه Vite 8 (اللي بيستخدم Rolldown).`,
            R`[[react()]] زي ما هو، وجنبه [[babel()]] بالـ preset. الـ preset فيه filter بيخلي Babel يشتغل بس على الملفات اللي فيها اسم بيبدأ بحرف كبير أو [[use]] (يعني شكلها فيها components أو hooks)، فباقي الملفات متتبطّأش.`,
            R`component مكتوب عادي من غير [[memo]] ولا [[useMemo]] ولا [[useCallback]]. الـ compiler وقت الـ build بيقرا الكود ده ويضيف الـ caching لوحده.`,
            R`من غير compiler الفلترة دي بتتنفذ في كل render. الـ compiler بيحطها في cache ويعيد حسابها بس لو [[products]] أو [[query]] اتغيروا، زي [[useMemo]] بالظبط بس من غير ما تكتب الـ dependencies.`,
            R`دالة مش بتستخدم أي props أو state، فالـ compiler بيطلّعها برا الـ component خالص كدالة واحدة ثابتة (في الكود الناتج اسمها [[_temp]]). كده مرجعها ثابت من غير [[useCallback]].`,
            R`الـ compiler بيحفظ الـ element ده كمان ومش بيعمله جديد غير لو [[visible]] اتغير، فـ React تلاقي نفس الـ element وتتخطى [[ProductGrid]] كأنه ملفوف في [[memo]].`,
            R`قفلة [[ProductsPage]].`,
            R`component فيه كود قديم الـ compiler ميضمنش سلوكه. الـ compiler بيفترض إن الـ components بتتبع قواعد React (pure، ومبتعدّلش حاجات من برا وقت الرسم)، واللي بيكسرها ممكن الشاشة بتاعته متتحدثش بعد الـ caching.`,
            R`directive: نص لوحده في أول الدالة زي [['use client']]، بيقول للـ compiler يسيب الـ component ده زي ما هو من غير أي cache. ده حل مؤقت لحد ما تصلّح الكود، مش حاجة تسيبها على طول.`,
            R`بيرسم [[div]] مربوط بـ [[legacyRef]] (ref جاي من الكود القديم برا الـ component). ولأن الـ directive فوقه، الكود الناتج للـ component ده مفيهوش [[_c]] خالص: بيتنفذ زي ما اتكتب في كل render.`,
            R`قفلة [[LegacyWidget]].`,
          ],
          sol: R`من غير الـ compiler: كل دوسة count بتطبع [[render Plain]] و [[render ExpensiveChild]]. بعد الـ compiler والـ restart: الدوسة بتغيّر رقم الزرار بس، ومفيش ولا log من التانيين، وفي DevTools جنب اسم كل component علامة [[Memo ✨]].

لو مفيش علامة Memo، الـ preset مش شغال: اتأكد إن [[@rolldown/plugin-babel]] و [[@babel/core]] و [[babel-plugin-react-compiler]] متركّبين، وإنك عملت restart. ولو component معين مفيهوش العلامة والباقي فيه، الـ compiler اتخطاه لأنه شايف فيه كسر لقواعد React: شغّل eslint بقواعد react-hooks الجديدة وشوف بيقول إيه.`,
          solCode: R`npm i -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler eslint-plugin-react-hooks@latest

// eslint.config.js
import reactHooks from 'eslint-plugin-react-hooks'
export default [
  reactHooks.configs.flat.recommended,
]`
        }
      ]
    }
]);
