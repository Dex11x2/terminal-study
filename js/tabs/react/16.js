// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "بيانات السيرفر: TanStack Query",
      l: 2,
      n: "القارئ يشيل كل fetch في effect، وتبقى البيانات متكيّشة ومتحدّثة لوحدها، ويفهم كل طلب خرج ليه.",
      items: [
        {
          cmd: "vite.config",
          title: "ظبط Vite لمشروع حقيقي: proxy و aliases و env و base و حجم الـ bundle",
          desc: R`[[vite.config.ts]] هو المكان اللي بتظبط فيه كل حاجة Vite بيعملها. أول يوم في أي SPA بتكلم API منفصل هتحتاج خمس حاجات: [[server.proxy]] عشان [[/api]] يروح للـ backend من غير CORS وانت بتطوّر، و [[resolve.alias]] عشان تكتب [[@/lib/api]] بدل [[../../../lib/api]]، وملفات [[.env.development]] و [[.env.production]] (و [[--mode]] لأي بيئة تانية)، و [[base]] لو الموقع هيتقدّم من فولدر فرعي زي [[/admin/]]، و [[build.sourcemap]] مع تقسيم الـ chunks عشان تعرف مين تاقل الـ bundle.

الدالة [[defineConfig(({ mode }) => ...)]] بتاخد الـ mode، و [[loadEnv]] بيقرا ملفات الـ env جوه الـ config نفسه، لأن [[import.meta.env]] مش موجود هناك.`,
          example: R`import { defineConfig, loadEnv, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { visualizer } from 'rollup-plugin-visualizer'
import { sentryVitePlugin } from '@sentry/vite-plugin'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: env.BASE_PATH || '/',
    plugins: [
      react(),
      env.ANALYZE === '1' && (visualizer({ filename: 'stats.html', gzipSize: true }) as PluginOption),
      !!env.SENTRY_AUTH_TOKEN && sentryVitePlugin({ org: 'acme', project: 'shop-web', authToken: env.SENTRY_AUTH_TOKEN, sourcemaps: { filesToDeleteAfterUpload: ['./dist/**/*.map'] } }),
    ],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: { proxy: { '/api': { target: env.API_TARGET || 'http://localhost:4000', changeOrigin: true } } },
    build: {
      sourcemap: 'hidden',
      rolldownOptions: {
        output: { codeSplitting: { groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ }, { name: 'charts', test: /node_modules[\\/](recharts|d3-[a-z-]+)[\\/]/ }] } },
      },
    },
  }
})`,
          try: R`في مشروع الـ lab: شغّل أي API على بورت 4000 (أو [[node -e "require('http').createServer((q,r)=>r.end(q.url)).listen(4000)"]])، وحط الـ proxy، وافتح [[http://localhost:5173/api/products?page=2]]: المفروض الرد يبقى [[/api/products?page=2]] من الـ API. بعدين اعمل [[.env.production]] فيه [[VITE_API_URL=https://api.example.com]] و [[.env.staging]] فيه قيمة تانية، واعمل [[npm run build]] مرة و [[npx vite build --mode staging]] مرة، ودوّر على الـ URL جوه [[dist/assets/*.js]] بـ grep. وفي الآخر [[ANALYZE=1 npm run build]] وافتح [[stats.html]].`,
          flag: "script",
          deep: {
            why: R`الـ SPA بتشتغل على [[localhost:5173]] والـ API على [[localhost:4000]]. من غير proxy المتصفح بيعتبرهم origins مختلفة، فلازم تفتح CORS في الـ backend للتطوير بس، والـ cookies (httpOnly و SameSite) بتبقى وجع دماغ. ومع الوقت الـ imports بتبقى [[../../../]]، والـ build بيطلع ملف JS واحد ٢ ميجا ومحدش عارف ليه، والـ staging بيكلم API الإنتاج لأن حد نسي يغيّر URL. كل ده بيتحل في ملف واحد.`,
            how: R`الـ proxy: [[server.proxy]] شغال في [[npm run dev]] بس. أي طلب بيبدأ بـ [[/api]] سيرفر Vite بياخده ويبعته لـ [[target]] ويرجّع الرد، فالمتصفح شايف origin واحد. و [[changeOrigin: true]] بيغيّر header الـ [[Host]] لـ host الـ target (مهم لو الـ API ورا Nginx أو خدمة بتفرّق بالـ host). ولو الـ API مش بيبدأ مساراته بـ [[/api]]، [[rewrite: p => p.replace(/^\/api/, '')]]. وفي الإنتاج مفيش Vite خالص: Nginx هو اللي يعمل نفس الحركة ([[location /api/ { proxy_pass ... }]] في تاب nginx)، فالكود بيكلم [[/api]] في الحالتين.

الـ alias: [[resolve.alias]] بيعلّم Vite إن [[@]] معناها [[src]]، و TypeScript لازم يعرف نفس المعلومة في [[tsconfig.app.json]]: [[paths: { "@/*": ["./src/*"] }]] (من غير [[baseUrl]]: اتشال في TypeScript 7 وبيطلّع error TS5102)، وإلا المحرر هيقولك «Cannot find module». في Vite 8 فيه اختصار: [[resolve: { tsconfigPaths: true }]] بيقرا الـ paths من tsconfig نفسه، فمصدر الحقيقة يبقى واحد. و Vitest بيستخدم نفس الـ config فبيفهم الـ alias لوحده.

الـ env: الـ mode الافتراضي [[development]] مع [[vite]] و [[production]] مع [[vite build]]. Vite بيقرا بالترتيب [[.env]] ثم [[.env.local]] ثم [[.env.production]] (أو اسم الـ mode) ثم [[.env.production.local]]، والأخير بيكسب، والـ [[.local]] مكانها [[.gitignore]]. [[--mode staging]] بيقرا [[.env.staging]] بدل production، بس الـ build لسه build إنتاج (minify وكل حاجة). وجوه الكود [[import.meta.env.VITE_*]] بس، و [[import.meta.env.MODE]] و [[DEV]] و [[PROD]]. أما [[loadEnv(mode, cwd, '')]] بالـ prefix الفاضي فبيرجّع كل المتغيرات للـ config بس (زي [[API_TARGET]] و [[SENTRY_AUTH_TOKEN]])، ومبتدخلش الـ bundle.

الـ base: لو الموقع هيتقدّم على [[https://example.com/admin/]]، [[base: '/admin/']] بيخلي كل الـ assets في [[index.html]] تبدأ بـ [[/admin/assets/...]]. ومع React Router لازم [[basename: '/admin']] في [[createBrowserRouter]] كمان، و Nginx يرجّع [[/admin/index.html]] لأي مسار تحت [[/admin/]].

الـ bundle: Vite 8 بيبني بـ Rolldown. [[rolldownOptions.output.codeSplitting.groups]] بيحط مكتبات معينة في chunk لوحدها: React نادرًا ما بتتغير، فلو في chunk لوحدها المتصفح بيفضل مكاشها بعد كل deploy للكود بتاعك. و [[manualChunks]] بتاع Rollup لسه بيشتغل بس deprecated في Vite 8 (و [[build.rollupOptions]] بقت اسم قديم لـ [[rolldownOptions]]). و [[rollup-plugin-visualizer]] بيطلّع [[stats.html]] فيه treemap: كل مستطيل ملف، ومساحته حجمه، فتلاقي بسرعة إن [[moment]] بكل لغاته أو [[lodash]] كله داخل الـ bundle.

الـ source maps: [[sourcemap: true]] بيحط ملفات [[.map]] جنب الـ JS وتعليق في آخر كل ملف بيشاور عليها، فأي حد يفتح DevTools يشوف الكود الأصلي بالتعليقات. [[sourcemap: 'hidden']] بيطلّع الـ maps من غير التعليق. و Sentry plugin بيرفعها لـ Sentry وقت الـ build، و [[filesToDeleteAfterUpload]] بيمسحها من [[dist]] قبل النشر. النتيجة: الأخطاء في Sentry بتظهر بأسماء ملفاتك وسطورك، والمستخدم مبيوصلش للكود.`,
            when: R`من أول يوم في أي SPA ليها backend منفصل. والـ base لما الفرونت يتنشر تحت مسار (لوحة أدمن على [[/admin]]، أو GitHub Pages على [[/repo-name/]]). والـ visualizer لما الـ build يطلع warning إن chunk أكبر من 500kB، أو قبل ما تضيف مكتبة تقيلة. والـ source maps المخفية لما يكون عندك error tracking (Sentry أو غيره).`,
            mistakes: R`تفتكر إن الـ proxy شغال في الإنتاج: [[vite build]] بيطلّع ملفات static، والـ proxy كان في dev server بس، فالـ [[/api]] يرجع 404 أو [[index.html]]. وتحط الـ API الحقيقي في [[VITE_API_URL]] وتفتكره سر: أي [[VITE_]] بيتكتب جوه الـ JS. وتعمل alias في Vite وتنسى tsconfig (أو العكس)، فالمحرر أو الـ build بيشتكي. و [[--mode analyze]] عشان تحلل الـ bundle: كده [[.env.production]] مبيتقريش والـ build بيطلع بقيم فاضية، والأسلم متغير زي [[ANALYZE=1]] زي المثال. و [[sourcemap: true]] في الإنتاج «عشان نعرف نعمل debug»: الكود كله بقى مكشوف. ومن غير [[base]] الموقع على [[/admin/]] بيفتح صفحة بيضا، لأن [[/assets/index.js]] بيرجع 404. وسؤال انترفيو: «ليه CORS error في الإنتاج بس؟» لأن في التطوير الـ proxy كان مخبّي إن الـ origins مختلفة.`
          },
          teach: R`## الفكرة: ملف واحد بيرجّع object إعدادات

[[vite.config.ts]] ملف TypeScript عادي، بيعمل [[export default]] لـ object إعدادات Vite بيقراه وهو بيشتغل. المثال بيظبط ٦ حاجات: الـ base، والـ plugins، والـ alias، والـ proxy، والـ source maps، وتقسيم الـ bundle. هنمشي عليه من فوق لتحت. كله اتجرّب في مشروع [[react-ts]] جديد على ويندوز 11 (Node 24.19، و Vite 8.3.3، و TypeScript 6.0.3)، بعد [[npm i -D rollup-plugin-visualizer @sentry/vite-plugin]].

---

## ١. الـ imports

~~~text vite.config.ts
import { defineConfig, loadEnv, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { visualizer } from 'rollup-plugin-visualizer'
import { sentryVitePlugin } from '@sentry/vite-plugin'
~~~

| الاسم | جاي منين | شغلته |
|---|---|---|
| [[defineConfig]] | [[vite]] | بيرجّع اللي تديهوله زي ما هو. فايدته الوحيدة إن المحرر يعرف أنواع الإعدادات ويكمّلك |
| [[loadEnv]] | [[vite]] | يقرا ملفات [[.env*]] |
| [[type PluginOption]] | [[vite]] | نوع (type) بس، و [[type]] قدامه معناها إنه بيتشال من الـ JavaScript النهائي |
| [[react]] | [[@vitejs/plugin-react]] | الـ plugin اللي بيحوّل JSX ويشغّل Fast Refresh |
| [[fileURLToPath]] و [[URL]] | [[node:url]] | أدوات Node. [[node:]] معناها «موديول جاي مع Node نفسه» |
| [[visualizer]] | [[rollup-plugin-visualizer]] | بيرسم حجم كل ملف في الـ bundle |
| [[sentryVitePlugin]] | [[@sentry/vite-plugin]] | بيرفع الـ source maps لـ Sentry |

---

## ٢. [[defineConfig(({ mode }) => { ... })]]

~~~text vite.config.ts
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return { ... }
})
~~~

بدل ما نبعت object على طول، بنبعت **دالة**. Vite بيناديها ويديها object فيه [[mode]]، و [[({ mode })]] بتاخد الخانة دي بالـ destructuring.

| الأمر | [[mode]] |
|---|---|
| [[npm run dev]] (يعني [[vite]]) | [[development]]: الافتراضي لسيرفر التطوير، فـ [[loadEnv]] بيقرا [[.env.development]] |
| [[npm run build]] (يعني [[vite build]]) | [[production]]: الافتراضي للـ build، فبيقرا [[.env.production]] |
| [[vite build --mode staging]] | [[staging]]: اسم انت اخترته، فبيقرا [[.env.staging]] بدل ملف الإنتاج |

### [[loadEnv(mode, process.cwd(), '')]]

- [[mode]]: عشان يقرا [[.env]] و [[.env.<mode>]] (والـ [[.local]] بتوعهم).
- [[process.cwd()]]: الفولدر اللي فيه ملفات الـ env (cwd = current working directory، الفولدر اللي انت شغّال منه).
- [['']] (string فاضي): الـ prefix. لو كتبت [[VITE_]] هيرجّع اللي بيبدأ بيها بس. الفاضية معناها «كله»، فيرجّع كمان [[API_TARGET]] و [[SENTRY_AUTH_TOKEN]] و [[ANALYZE]]، ومعاهم متغيرات بيئة الجهاز نفسه.

ليه مش [[import.meta.env]]؟ لأن ده بيتعمل للكود اللي جوه [[src]] بس، والـ config بيشتغل في Node قبله.

---

## ٣. [[base]]

~~~text vite.config.ts
base: env.BASE_PATH || '/',
~~~

[[||]] معناها «لو اللي على الشمال فاضي، خد اللي على اليمين». فلو مفيش [[BASE_PATH]]، الموقع على [[/]]. ولو [[BASE_PATH=/admin/]]، كل المسارات في [[index.html]] بتبقى [[/admin/assets/...]].

---

## ٤. [[plugins]]

~~~text vite.config.ts
plugins: [
  react(),
  env.ANALYZE === '1' && (visualizer({ filename: 'stats.html', gzipSize: true }) as PluginOption),
  !!env.SENTRY_AUTH_TOKEN && sentryVitePlugin({ ... }),
],
~~~

- [[react()]]: دايمًا.
- [[cond && plugin]]: لو الشرط [[false]] العنصر بيبقى [[false]]، و Vite بيتجاهل أي [[false]] في الـ plugins. كده الـ plugin بيشتغل بس لما تطلبه.
- [[env.ANALYZE === '1']]: [[===]] مقارنة صارمة، و القيمة [['1']] string لأن متغيرات البيئة دايمًا نصوص.
- [[as PluginOption]]: «اعتبر ده من نوع PluginOption». بنحطها عشان نوع الـ visualizer مختلف شوية عن نوع Vite.
- [[!!env.SENTRY_AUTH_TOKEN]]: [[!]] بتقلب لـ boolean معكوس، والتانية بترجّعه. النتيجة [[true]] لو فيه توكن، و [[false]] لو [[undefined]] أو فاضي. التوكن بيبقى موجود في CI بس.
- [[filesToDeleteAfterUpload: ['./dist/**/*.map']]]: بعد الرفع امسح كل ملفات [[.map]] من [[dist]]. و [[**]] يعني «أي عدد فولدرات».

---

## ٥. [[resolve.alias]]

~~~text vite.config.ts
resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
~~~

من جوه لبرة:

1. [[import.meta.url]]: عنوان ملف الـ config نفسه، شكله [[file:///C:/.../my-app/vite.config.ts]].
2. [[new URL('./src', ...)]]: [[./src]] بالنسبة للعنوان ده، يعني [[file:///C:/.../my-app/src]].
3. [[fileURLToPath(...)]]: يحوّله لمسار عادي [[C:\...\my-app\src]].
4. [['@': ...]]: أي import بيبدأ بـ [[@]] يتبدّل بالمسار ده.

ولازم TypeScript يعرف نفس الكلام، فضفنا في [[tsconfig.app.json]] جوه [[compilerOptions]]:

~~~text tsconfig.app.json
"paths": { "@/*": ["./src/*"] },
~~~

وبعدها [[import { API_URL } from '@/lib/api']] اشتغل في [[tsc]] وفي Vite. وعن [[baseUrl]] اللي هتلاقيه في مقالات قديمة جنب [[paths]]، جرّبناه:

~~~text tsc 6.0.3 (اللي جاي مع القالب)
error TS5101: Option 'baseUrl' is deprecated and will stop functioning in TypeScript 7.0.
~~~

~~~text tsc 7.0.2
error TS5102: Option 'baseUrl' has been removed. Please remove it from your configuration.
~~~

يعني [[paths]] لوحدها. وفي Vite 8 بديل أقصر للـ alias كله: [[resolve: { tsconfigPaths: true }]]، جرّبناه مكان السطر ده والـ build عدّى، لأنه بيقرا [[paths]] من tsconfig.

---

## ٦. [[server.proxy]]

~~~text vite.config.ts
server: { proxy: { '/api': { target: env.API_TARGET || 'http://localhost:4000', changeOrigin: true } } },
~~~

- [[server]]: إعدادات [[npm run dev]] بس.
- [['/api']]: أي طلب مساره بيبدأ بـ [[/api]].
- [[target]]: ابعته للسيرفر ده ورجّع رده.
- [[changeOrigin: true]]: غيّر header الـ [[Host]] لـ host الـ target.

جرّبناه بسيرفر Node بيرجّع المسار والـ Host اللي وصلوله، على بورت 4791 بدل 4000 عشان ميتخانقش مع حاجة على الجهاز، وبعتنا [[API_TARGET=http://localhost:4791]]. وطلبنا من Vite (مش من الـ API):

~~~text الناتج
GET http://localhost:5793/api/products?page=2
/api/products?page=2 host=localhost:4791
~~~

الطلب راح لبورت Vite، ورجع رد الـ API نفسه، و [[host]] بقى بتاع الـ API بسبب [[changeOrigin]]. والمتصفح شايف origin واحد، فمفيش CORS.

---

## ٧. [[build]]

~~~text vite.config.ts
build: {
  sourcemap: 'hidden',
  rolldownOptions: {
    output: { codeSplitting: { groups: [
      { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
      { name: 'charts', test: /node_modules[\\/](recharts|d3-[a-z-]+)[\\/]/ },
    ] } },
  },
},
~~~

(في المثال كله سطر واحد، وقسمناه هنا عشان يتقري.)

### [[sourcemap: 'hidden']]

ملفات [[.map]] بتربط الكود المتصغّر بكودك الأصلي. [[hidden]] بيعملها من غير ما يكتب في آخر الـ JS سطر بيشاور عليها. قارنّا بـ [[sourcemap: true]]:

~~~text grep -c sourceMappingURL dist/assets/*.js
'hidden':  index-VyEluEqv.js:0   react-EV4rRv3L.js:0
true:      index-VyEluEqv.js:1   react-EV4rRv3L.js:1
~~~

ومع [[true]] آخر الملف بقى [[//# sourceMappingURL=index-VyEluEqv.js.map]]، وده اللي بيخلي DevTools عند أي زاير ينزّل الكود الأصلي.

### الـ regex في [[test]]

[[/node_modules[\\/](react|react-dom|scheduler)[\\/]/]]:

- [[/ ... /]]: regex في JavaScript.
- [[node_modules]]: النص ده حرفيًا.
- [[[\\/]]]: حرف واحد، يا [[\]] (ويندوز) يا [[/]] (لينكس والماك). الـ [[\\]] هي [[\]] واحدة متعملها escape.
- [[(react|react-dom|scheduler)]]: واحدة من التلاتة، والخط الرأسي معناه «أو».

و [[d3-[a-z-]+]] يعني [[d3-]] وبعدها حرف صغير أو [[-]] مرة أو أكتر ([[+]])، زي [[d3-scale]] و [[d3-shape]].

### الناتج

~~~text npm run build
dist/index.html                   0.53 kB │ gzip:  0.32 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-VyEluEqv.js     3.81 kB │ gzip:  1.22 kB │ map:    11.01 kB
dist/assets/react-EV4rRv3L.js   218.84 kB │ gzip: 68.24 kB │ map: 1,044.05 kB
~~~

قبل الإعداد ده كان فيه ملف واحد [[index-BRDr3nmD.js]] بـ 222.52 kB. دلوقتي React لوحدها في [[react-*.js]] (218.84 kB)، وكودك في [[index-*.js]] (3.81 kB بس). لما تعدّل كودك وتنشر، الـ hash بتاع [[index]] بس اللي بيتغير، والمتصفح بيفضل مكيّش ملف React. والـ [[charts]] مطلعش لأن المشروع مفيهوش recharts.

---

## ٨. ملفات الـ env والـ modes

~~~text .env.production
VITE_API_URL=https://api.example.com
~~~

~~~text .env.staging
VITE_API_URL=https://staging-api.example.com
~~~

وفي [[src/lib/api.ts]]: [[export const API_URL = import.meta.env.VITE_API_URL]]. ودوّرنا في الـ JS بعد كل build:

~~~text الناتج
npm run build                    →  https://api.example.com
npx vite build --mode staging    →  https://staging-api.example.com
~~~

القيمة اتكتبت **جوه ملف الـ JS نفسه**، فأي حد بيفتح الموقع يقدر يقراها. و [[API_TARGET]] و [[SENTRY_AUTH_TOKEN]] مش هتلاقيهم، لأنهم من غير [[VITE_]] ومحدش استخدمهم في [[src]].

### [[ANALYZE=1 npm run build]]

[[ANALYZE=1]] قبل الأمر بيحط متغير بيئة للأمر ده بس (في bash و zsh. في PowerShell: [[$env:ANALYZE='1'; npm run build]]). طلع [[stats.html]] (حوالي 180 kB)، افتحه في المتصفح تلاقي treemap: مستطيل لكل ملف، ومساحته حجمه.

---

## الخلاصة

| الإعداد | بيشتغل في | بيحل إيه |
|---|---|---|
| [[base]] | build | موقع تحت مسار فرعي زي [[/admin/]] |
| [[plugins]] بـ [[&&]] | الاتنين | plugins بتشتغل بس لما تطلبها |
| [[resolve.alias]] + [[paths]] | الاتنين + tsconfig | [[@/lib/api]] بدل [[../../../lib/api]] |
| [[server.proxy]] | dev بس | [[/api]] يروح للـ backend من غير CORS |
| [[sourcemap: 'hidden']] | build | maps لـ Sentry من غير ما المتصفح يطلبها |
| [[codeSplitting.groups]] | build | React في ملف لوحدها يفضل مكيّش |
| [[loadEnv(mode, cwd, '')]] | الـ config | يقرا كل المتغيرات، ومبيدخلش الـ bundle إلا [[VITE_]] |`,
          lines: [
            R`بنجيب من [[vite]] تلات حاجات: [[defineConfig]] بيرجّع الإعدادات زي ما هي بس بيخلي المحرر يعرف أنواعها ويكمّلك، و [[loadEnv]] بيقرا ملفات [[.env]] جوه الـ config، و [[type PluginOption]] نوع بس بيتشال من الكود النهائي.`,
            R`الـ plugin الرسمي لـ React: بيحوّل JSX ويشغّل Fast Refresh، يعني لما تعدّل component يتحدّث في المتصفح من غير ما الـ state بتاعته تضيع.`,
            R`أدوات جاية مع Node نفسه ([[node:]] معناها كده). محتاجينهم عشان نحوّل [[./src]] لمسار كامل على الديسك محسوب من مكان ملف الـ config نفسه، مش من الفولدر اللي انت شغّلت منه الأمر.`,
            R`plugin بيعمل ملف [[stats.html]] فيه رسمة لحجم كل مكتبة وكل ملف جوه الـ bundle، عشان تعرف مين اللي مكبّر الموقع قبل ما تقرر تشيل إيه.`,
            R`plugin بيرفع الـ source maps لـ Sentry بعد الـ build، فلما يحصل error عند مستخدم، Sentry يوريك السطر الحقيقي في كودك بدل سطر واحد طويل من الكود المتصغّر.`,
            R`بدل object ثابت، الـ config هنا دالة Vite بتناديها وبتديها [[mode]]: [[development]] مع [[npm run dev]]، و [[production]] مع [[npm run build]]، أو أي اسم تبعته بـ [[--mode]]. كده الإعدادات تقدر تتغير حسب البيئة.`,
            R`بيقرا متغيرات البيئة للـ [[mode]] ده: من [[.env]] ومن ملف الـ mode زي [[.env.production]]، ومن متغيرات النظام نفسه (زي اللي CI بيحطها). التالت [['']] هو الـ prefix: فاضي معناه هات كله مش [[VITE_]] بس. القيم دي بتفضل جوه الـ config ومبتدخلش كود المتصفح.`,
            R`الدالة بترجّع object الإعدادات اللي Vite هيشتغل بيه، وكل اللي جاي جواه.`,
            R`المسار اللي الموقع هيتقدّم منه، و Vite بيحطه قدام كل روابط الملفات في الـ build. الافتراضي [[/]]؛ لو الموقع منشور تحت [[/admin/]] ونسيته، الصفحة هتطلب ملفاتها من الجذر ومش هتلاقيها وتطلع بيضا.`,
            R`بداية قايمة الـ plugins: كل واحد بيضيف لـ Vite قدرة (React، تحليل الحجم، رفع الـ maps)، وبيشتغلوا بالترتيب ده.`,
            R`تشغيل plugin الـ React. من غيره Vite مش هيعمل Fast Refresh للـ components، وكل تعديل هيعمل reload كامل للصفحة ويضيّع الـ state.`,
            R`الـ [[&&]] بتخلي الـ visualizer يدخل بس لما تشغّل بـ [[ANALYZE=1]]؛ غير كده القيمة بتبقى [[false]] و Vite بيتجاهل أي plugin قيمته falsy. و [[as PluginOption]] بس عشان TypeScript يقبل النوع.`,
            R`نفس الحيلة: Sentry يشتغل بس لو [[SENTRY_AUTH_TOKEN]] موجود (عادةً في CI)، فالـ build على جهازك ميحاولش يرفع حاجة. و [[filesToDeleteAfterUpload]] بيمسح ملفات [[.map]] من [[dist]] بعد الرفع، عشان كودك الأصلي ميتنشرش للناس.`,
            R`قفلة قايمة الـ [[plugins]].`,
            R`بيخلي [[@]] اختصار لفولدر [[src]]، فتكتب [[import { api } from '@/lib/api']] بدل [[../../../lib/api]]. ده لـ Vite بس؛ لازم نفس الاختصار في [[paths]] جوه [[tsconfig]]، وإلا TypeScript والمحرر هيقولوا الملف مش موجود.`,
            R`في التطوير بس: أي طلب من المتصفح يبدأ بـ [[/api]] سيرفر Vite يعدّيه للـ backend على [[API_TARGET]] (أو [[localhost:4000]]). المتصفح شايف نفس الـ origin فمفيش مشكلة CORS. و [[changeOrigin]] بيغيّر الـ Host header لعنوان الـ backend، لأن سيرفرات كتير بترفض Host مش بتاعها.`,
            R`بداية إعدادات [[npm run build]]: مبتأثرش على سيرفر التطوير خالص.`,
            R`بيعمل ملفات [[.map]] (اللي بتربط الكود المتصغّر بكودك الأصلي) بس من غير تعليق [[sourceMappingURL]] في آخر ملفات الـ JS، فالمتصفح مبيعرفش مكانها ومبيطلبهاش. الـ maps موجودة عشان Sentry بس.`,
            R`إعدادات Rolldown، الـ bundler اللي Vite الجديد بيعمل بيه الـ build (في Vite القديم كان اسمها [[rollupOptions]]). منها بتتحكم في الملفات الناتجة وتقسيمها.`,
            R`بيقسم الـ bundle لـ chunks بالاسم: React و react-dom و scheduler في ملف [[react]]، ومكتبات الرسوم في ملف [[charts]]. الفايدة إن React نادرًا ما بتتغير، فالمتصفح يفضل مكيّشها لما انت تعدّل كودك بس. والـ regex بيقبل slash أو backslash بين أسامي الفولدرات عشان مسارات ويندوز.`,
            R`قفلة [[rolldownOptions]].`,
            R`قفلة [[build]].`,
            R`قفلة object الإعدادات اللي الدالة بترجّعه.`,
            R`قفلة الدالة وقفلة [[defineConfig]].`,
          ],
          sol: R`الـ proxy صح لو الرد جه من الـ API نفسه ([[/api/products?page=2]]) مش صفحة Vite. لو شفت [[index.html]]، يا إما الـ backend مش شغال على 4000، يا إما المسار في [[proxy]] مش بيطابق.

الـ grep المفروض يلاقي [[https://api.example.com]] في build الإنتاج، وقيمة [[.env.staging]] في build الـ staging، ومش هيلاقي [[SENTRY_AUTH_TOKEN]] ولا [[API_TARGET]] في أي ملف، لأنهم مش بادئين بـ [[VITE_]].

[[stats.html]] بيفتح treemap: المستطيل الكبير غالبًا [[react-dom]]. وملفات [[dist/assets]] هتلاقي فيها [[react-*.js]] لوحده. ولو [[sourcemap: 'hidden']]، هتلاقي ملفات [[.map]] بس آخر ملف الـ JS مفيهوش [[sourceMappingURL]].

لو الـ build وقع بـ «This package is ESM only»، الـ [[package.json]] ناقصه [[type: module]] (قالب Vite بيحطها لوحده).`,
          solCode: R`# .env.production
VITE_API_URL=https://api.example.com
# .env.staging
VITE_API_URL=https://staging-api.example.com

npm run build && grep -o 'https://[a-z.-]*example.com' dist/assets/*.js
npx vite build --mode staging && grep -o 'https://[a-z.-]*example.com' dist/assets/*.js
grep -c sourceMappingURL dist/assets/*.js
ANALYZE=1 npm run build && ls stats.html`
        },
        {
          cmd: "useQuery",
          title: "هات بيانات من السيرفر بكاش و loading و retry جاهزين",
          desc: R`[[useQuery]] بياخد [[queryKey]] (اسم فريد للبيانات دي) و [[queryFn]] (دالة بترجع promise)، ويرجّعلك [[data]] و [[isPending]] و [[error]]. وهو بيتكفّل بالكاش، ومنع الطلبات المكررة، والـ retry، والردود اللي بترجع بترتيب غلط.

الـ key هو هوية البيانات، وأي متغير الـ queryFn معتمد عليه (رقم الصفحة، أو الفلتر، أو الـ id) لازم يبقى جوه الـ key. لما الـ key يتغير Query بيجيب لوحده، ولو رجعت لـ key قديم بيعرض الكاش فورًا.`,
          example: R`import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const queryClient = new QueryClient()

async function getProducts(page: number): Promise<Product[]> {
  const res = await fetch($__bt/api/products?page=$__{page}$__bt)
  if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt)
  return res.json()
}
function Products({ page }: { page: number }) {
  const { data, isPending, error } = useQuery({ queryKey: ['products', page], queryFn: () => getProducts(page) })
  if (isPending) return <p>Loading...</p>
  if (error) return <p role="alert">{error.message}</p>
  return <ul>{data.map(p => <li key={p.id}>{p.name}</li>)}</ul>
}
export const App = () => <QueryClientProvider client={queryClient}><Products page={1} /></QueryClientProvider>`,
          try: R`[[npm i @tanstack/react-query @tanstack/react-query-devtools]]، وحط [[<ReactQueryDevtools />]] جوه الـ provider. ارسم Products مرتين في نفس الصفحة وشوف في Network إنه طلب واحد بس. وبعدين روح لصفحة 2 وارجع لـ 1: البيانات بتظهر على طول.`,
          flag: "script",
          deep: {
            why: R`بيانات السيرفر مش زي state عادية: نسختها الأصلية بعيد، وبتقدم، وناس تانية بتغيّرها. عشان تتعامل معاها صح بإيدك محتاج: loading و error، وإلغاء الطلبات القديمة، وكاش عشان متطلبش نفس الحاجة مرتين، وتحديث لما المستخدم يرجع للتاب، و retry لما الشبكة تهنّج. ده مئات السطور بتتكرر في كل صفحة، و TanStack Query بيعملها كلها.`,
            how: R`[[QueryClient]] جواه كاش: map مفتاحها الـ queryKey بعد ما يتحوّل لنص ثابت (ترتيب مفاتيح الـ object مش فارق). كل [[useQuery]] مشترك في entry في الكاش ده.

أول ما component يطلب key: لو مفيش بيانات، [[isPending]] بتبقى true و queryFn تشتغل. لو فيه بيانات، بترجع فورًا، ولو قديمة (stale) بيعيد الجلب في الخلفية ويحدّث لما يخلص. واتنين components بنفس الـ key في نفس الوقت: طلب واحد بس.

الفرق بين [[isPending]] (لسه مفيش data خالص) و [[isFetching]] (فيه طلب شغال، حتى لو في الخلفية وفيه data قديمة معروضة). في v5 [[isLoading]] بقت معناها [[isPending && isFetching]].

الـ queryFn لازم ترمي error عشان Query يعرف إن الطلب فشل، و fetch مبترميش على 404 و 500، فالـ [[res.ok]] ضروري. ولما يفشل بيعمل retry تلات مرات بتأخير بيزيد (حوالي ٧ ثواني قبل ما الـ error يظهر).

والـ QueryClient يتعمل مرة واحدة: برا الـ component، أو جوه [[useState(() => new QueryClient())]] (ده الشكل الصح في Next.js عشان كل request على السيرفر ياخد كاش لوحده).`,
            when: "أي بيانات جاية من API في component بيشتغل في المتصفح: lists، وصفحات تفاصيل، و dashboards. والأحسن تعمل hook لكل resource: [[useProducts(page)]] بيلف الـ useQuery، فالـ key والـ URL في مكان واحد.",
            mistakes: R`متغير مستخدم في queryFn ومش في الـ key: صفحة 2 بتعرض بيانات صفحة 1 من الكاش. و [[new QueryClient()]] جوه جسم الـ component: كاش جديد كل render. ونسخ data في [[useState]] فتبطل تتحدث. ومفيش [[res.ok]] فالـ 500 بيتعرض كأنه بيانات.`
          },
          teach: R`## الفكرة: الـ component يقول «عايز صفحة ١» والمكتبة تتصرف

[[Products]] بيطلب منتجات صفحة معينة من [[/api/products]] ويعرضها في list. مفيش [[useState]] ولا [[useEffect]] ولا [[fetch]] جوه الـ component نفسه: كله جوه [[useQuery]]. المثال اتشغّل في Vite 8.3 + React 19.3 + TanStack Query 5.104 في Chrome headless، مع API تجريبي بيرجّع ٣ منتجات في الصفحة بعد ٣٠٠ms. والمثال محتاج نوع [[Product]] متعرّف فوقه، زي [[type Product = { id: number; name: string }]].

---

## ١. الـ import

~~~text Products.tsx
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
~~~

| الاسم | هو إيه |
|---|---|
| [[QueryClient]] | class، الـ object بتاعها هو **الكاش** نفسه وإعداداته |
| [[QueryClientProvider]] | component بيحط الـ client في context عشان أي hook تحته يلاقيه |
| [[useQuery]] | الـ hook اللي الـ component بيطلب بيه بيانات |

والمكتبة بتتسطب بـ [[npm i @tanstack/react-query]]. اسمها القديم React Query، وعشان كده هتسمع الاسمين.

## ٢. الكاش: [[const queryClient = new QueryClient()]]

[[new]] بتعمل object من الـ class. السطر ده **برا** أي component عشان يتنفذ مرة واحدة لما الملف يتحمّل. لو حطيته جوه الـ component، كل render هيعمل كاش جديد فاضي، والبيانات تضيع كل شوية.

## ٣. دالة الجلب [[getProducts]]

~~~text Products.tsx
async function getProducts(page: number): Promise<Product[]> {
  const res = await fetch($__bt/api/products?page=$__{page}$__bt)
  if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt)
  return res.json()
}
~~~

- [[async]]: الدالة بترجع **promise**، يعني «وعد» إن النتيجة هتيجي بعدين. و [[Promise<Product[]>]] نوع الرجوع: promise هتطلع array منتجات.
- [[await fetch(...)]]: ابعت الطلب واستنى الرد. الـ URL متكتب بـ template literal، و [[$__{page}]] بتتحط مكانها قيمة [[page]]، فـ [[page = 1]] يطلع [[/api/products?page=1]]. و [[?page=]] اسمه query string، بيبعت معلومة إضافية للسيرفر.
- [[res.ok]]: [[true]] لو الـ status بين 200 و 299. [[fetch]] **مبيرميش** error لما السيرفر يرد بـ 404 أو 500، هو بيرمي بس لو الشبكة نفسها وقعت. فلازم انت ترمي بإيدك عشان [[useQuery]] يعرف إن الطلب فشل.
- [[throw new Error(...)]]: ارمي خطأ رسالته زي [[HTTP 500]].
- [[res.json()]]: حوّل الرد من JSON لـ object. هو كمان promise، والـ [[async]] بتستناه لوحدها لما ترجّعه.

## ٤. الـ component و [[useQuery]]

~~~text Products.tsx
function Products({ page }: { page: number }) {
  const { data, isPending, error } = useQuery({ queryKey: ['products', page], queryFn: () => getProducts(page) })
~~~

[[{ page }: { page: number }]]: الـ props بتاعة الـ component متفكّكة (destructuring)، وبعد النقطتين نوعها.

[[useQuery]] بياخد object فيه حاجتين:

| الحقل | قيمته | ليه |
|---|---|---|
| [[queryKey]] | [[['products', page]]] | اسم البيانات دي في الكاش. فيه [[page]] عشان كل صفحة ليها مكان لوحدها |
| [[queryFn]] | [[() => getProducts(page)]] | الدالة اللي بتجيب البيانات لما مش موجودة أو قديمة |

ليه [[queryFn]] arrow function ومش [[getProducts]] على طول؟ لأن المكتبة بتنادي الـ queryFn وبتديها object معلومات (فيه الـ key و signal للإلغاء). لو كتبت [[queryFn: getProducts]]، الـ object ده هيدخل مكان [[page]].

وبيرجّع object كبير، احنا فكّينا منه ٣:

| الاسم | معناه |
|---|---|
| [[data]] | البيانات لما توصل، و [[undefined]] قبلها |
| [[isPending]] | [[true]] طول ما مفيش data خالص لسه |
| [[error]] | الـ Error اللي اترمى بعد ما كل المحاولات فشلت، أو [[null]] |

## ٥. التلات حالات

~~~text Products.tsx
  if (isPending) return <p>Loading...</p>
  if (error) return <p role="alert">{error.message}</p>
  return <ul>{data.map(p => <li key={p.id}>{p.name}</li>)}</ul>
~~~

- لسه بيحمّل؟ اعرض «Loading...» واخرج.
- فشل؟ اعرض الرسالة. و [[role="alert"]] بيخلي قارئ الشاشة يقراها على طول.
- غير كده، يبقى فيه data. و TypeScript فاهم ده: بعد السطرين اللي فوق نوع [[data]] بقى [[Product[]]] مش [[Product[] | undefined]]، فـ [[data.map]] من غير [[?.]] بتعدّي من [[tsc]] من غير errors (اتجرّب).
- [[data.map(...)]] بتحوّل كل منتج لـ [[<li>]]، و [[key={p.id}]] عشان React تعرف كل عنصر (درس key).

## ٦. الـ Provider

~~~text Products.tsx
export const App = () => <QueryClientProvider client={queryClient}><Products page={1} /></QueryClientProvider>
~~~

[[useQuery]] بيدوّر على أقرب [[QueryClientProvider]] فوقه ويستخدم الكاش اللي فيه. من غيره بيرمي error إن مفيش QueryClient.

---

## ٧. اللي حصل لما اتشغّل

~~~text Network و الشاشة (Chrome headless)
  437ms >> GET /api/products?page=1
  745ms << 200 GET /api/products?page=1
 1928ms الشاشة: <ul><li>Mug</li><li>Pen</li><li>Lamp</li></ul>
~~~

[[>>]] الطلب طالع و [[<<]] الرد راجع. طلب واحد، و ٣٠٠ms بعده الـ list ظهرت.

### نفس الـ component مرتين، وزرارين p1 و p2

رسمنا [[<Products page={page} />]] مرتين جنب بعض، والـ [[page]] في state بيتغير بزرارين:

~~~text Network و الشاشة
  195ms >> GET /api/products?page=1
  175ms الشاشة: Loading...  Loading...
  499ms << 200 GET /api/products?page=1
 1029ms الشاشة: Mug Pen Lamp  Mug Pen Lamp
>> click p2
 1117ms >> GET /api/products?page=2
 1120ms الشاشة: Loading...  Loading...
 1933ms الشاشة: Desk Chair Book  Desk Chair Book
>> click p1
 1959ms >> GET /api/products?page=1
 1962ms الشاشة: Mug Pen Lamp  Mug Pen Lamp
~~~

- **اتنين components وطلب واحد**: الاتنين ليهم نفس الـ key [[['products', 1]]]، فالمكتبة بتبعت طلب واحد وتدّي النتيجة للاتنين (اسمها dedupe).
- **p2**: key جديد مش في الكاش، فـ «Loading...» وطلب جديد.
- **الرجوع لـ p1**: القايمة ظهرت **فورًا** (بعد ٣ms) من الكاش، وفي نفس الوقت طلب GET في الخلفية. ده لأن [[staleTime]] الافتراضي صفر، فالبيانات بتتعرض وتتحدّث بعدها (الدرس الجاي).

### لما السيرفر يرجّع 500

خلّينا الـ API يرجّع 500 على طول، وقرينا الشاشة كل ثانية:

~~~text Network و الشاشة
  208ms >> GET /api/fail      << 500
 1228ms >> GET /api/fail      << 500
 3250ms >> GET /api/fail      << 500
 7270ms >> GET /api/fail      << 500
 1201ms → 6321ms  الشاشة: Loading...
 7331ms           الشاشة: HTTP 500
~~~

٤ طلبات: الأصلي و ٣ retries، والفرق بينهم ١ ثم ٢ ثم ٤ ثواني (بيتضاعف). وطول المدة دي [[isPending]] لسه [[true]]، والـ error ظهر بعد حوالي ٧ ثواني. والرسالة [[HTTP 500]] هي اللي احنا رميناها في [[getProducts]]. ولو شلت سطر [[res.ok]]، [[res.json()]] كان هيحاول يقرا رد الـ 500 كأنه منتجات.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[new QueryClient()]] برا الـ component | الكاش، مرة واحدة للتطبيق |
| [[QueryClientProvider]] | يوصّل الكاش لأي [[useQuery]] تحته |
| [[queryKey]] | اسم البيانات، وفيه كل متغير الـ queryFn بيستخدمه |
| [[queryFn]] | بترجع promise، وترمي error لو الرد مش ناجح |
| [[isPending]] ثم [[error]] ثم [[data]] | بالترتيب ده، فـ TypeScript يعرف إن data موجودة |

> نفس الـ key = نفس البيانات: طلب واحد، وكاش واحد، ولو رجعت ليه بيظهر فورًا.`,
          lines: [
            R`من TanStack Query: [[QueryClient]] هو الكاش اللي بيشيل كل البيانات الجاية من السيرفر، و [[QueryClientProvider]] بيوصّله للـ components، و [[useQuery]] هو الـ hook اللي أي component بيطلب بيه بيانات.`,
            R`بنعمل الكاش مرة واحدة برا أي component. لو اتعمل جوه component، كل render هيعمل كاش جديد فاضي، وكل البيانات اللي اتجابت هتضيع ويتطلب كل حاجة من الأول.`,
            R`دالة الجلب: دالة عادية برا React بتاخد رقم الصفحة وترجّع Promise بـ array منتجات. TanStack Query مش بيعمل الطلب بنفسه، هو بينادي الدالة دي ويمسك نتيجتها.`,
            R`بنطلب الصفحة من الـ API، ورقم الصفحة في الـ query string ([[?page=1]]). [[fetch]] بيرجّع [[Response]] بعد ما الـ headers توصل.`,
            R`[[fetch]] مبيرميش error لما السيرفر يرد 404 أو 500، بيرجّع [[Response]] عادي و [[res.ok]] بـ [[false]]. فلازم نرمي بإيدنا، وإلا TanStack Query هيفتكر إن الطلب نجح ويحط صفحة الخطأ في [[data]]. والرمي ده هو اللي بيشغّل الـ retries و [[error]].`,
            R`بنرجّع الـ body بعد ما يتحوّل من JSON، والـ Promise دي هي اللي بتبقى [[data]] في الـ component.`,
            R`قفلة [[getProducts]].`,
            R`component بيعرض صفحة منتجات، ورقم الصفحة جاي prop من الأب.`,
            R`[[queryKey]] هو اسم البيانات دي في الكاش، و [[page]] جواه فـ [[['products', 1]]] و [[['products', 2]]] كاشين منفصلين، ولما [[page]] تتغير الـ hook بيطلب الصفحة الجديدة لوحده. و [[queryFn]] هي اللي بتتنادى لما البيانات مش في الكاش أو قديمة. الـ component بيعمل re-render لما [[data]] أو حالة التحميل أو الخطأ يتغيروا.`,
            R`[[isPending]] بـ [[true]] طول ما مفيش [[data]] خالص لسه (أول مرة الـ key ده يتطلب). بنرجّع رسالة تحميل ونوقف الرسم هنا. لما تروح لصفحة اتطلبت قبل كده، البيانات بتطلع من الكاش فورًا ومفيش Loading.`,
            R`[[error]] بتتملي بعد ما الطلب يفشل وكل المحاولات تخلص (افتراضيًا ٣ retries تانية قبل ما تستسلم)، ونوعها [[Error]] فـ [[error.message]] موجودة. و [[role="alert"]] لقارئ الشاشة.`,
            R`لحد هنا TypeScript عارف إن [[data]] موجودة (لأننا رجعنا في حالة [[isPending]] والخطأ)، فـ [[data.map]] من غير [[?.]]. و [[key={p.id}]] عشان React يعرف كل عنصر لو الـ list اتغيرت.`,
            R`قفلة [[Products]].`,
            R`بنلف التطبيق بالـ provider ونديله الكاش. أي [[useQuery]] جوه بيدوّر على أقرب [[QueryClientProvider]]، ولو مفيش هيرمي error «No QueryClient set».`,
          ],
          sol: R`Products مرتين = طلب [[GET /api/products?page=1]] واحد بس، لأن الاتنين عندهم نفس الـ queryKey، و React Query بيشارك الطلب الشغال والنتيجة. في الـ Devtools هتلاقي query واحدة [[["products",1]]] وجنبها رقم 2 (عدد اللي بيراقبوها).

لما ترجع من صفحة 2 لـ 1، القايمة بتظهر فورًا من الكاش من غير «Loading...». وممكن تلاقي GET جديد في الخلفية، لأن الـ staleTime الافتراضي صفر، فالبيانات بتتعرض وبتتحدّث بعدها (stale-while-revalidate). لو شفت طلبين في أول تحميل، غالبًا الـ key مختلف بين الاتنين (رقم في واحدة ونص في التانية) أو انت عامل [[new QueryClient()]] جوه component فبيتعمل من جديد كل render.`
        },
        {
          cmd: "staleTime و gcTime",
          title: "البيانات تفضل «طازة» قد إيه، وتفضل في الكاش قد إيه",
          desc: R`[[staleTime]] المدة اللي البيانات بتعتبر فيها طازة: طول ما هي طازة Query مش هيعيد جلبها. الافتراضي صفر، يعني أي mount جديد أو رجوع للتاب بيعمل refetch في الخلفية. و [[gcTime]] المدة اللي البيانات بتفضل فيها في الكاش بعد ما محدش بقى بيستخدمها، والافتراضي ٥ دقايق.

الاتنين مختلفين: stale مش معناها اتمسحت. البيانات القديمة بتتعرض فورًا وفي نفس الوقت بيجيب الجديدة، ودي فكرة stale-while-revalidate.`,
          example: R`const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 2,
      refetchOnWindowFocus: true,
    },
  },
})
useQuery({ queryKey: ['settings'], queryFn: getSettings, staleTime: Infinity })
useQuery({ queryKey: ['orders', 'live'], queryFn: getLiveOrders, refetchInterval: 10_000 })
useQuery({ queryKey: ['user', id], queryFn: () => getUser(id!), enabled: !!id })`,
          try: R`خلي staleTime صفر، وافتح Network، وروح لتاب تاني في المتصفح وارجع: هتلاقي طلب جديد. خليها 60 ثانية وكرّر.`,
          flag: "script",
          deep: {
            why: R`كل نوع بيانات بيتغير بسرعة مختلفة: إعدادات الموقع يمكن مرة في الشهر، وقايمة المنتجات كل يوم، والطلبات الحية كل ثواني. لو كله بيتعامل بنفس الطريقة، يا إما بتطلب كتير على الفاضي، يا إما المستخدم بيشوف بيانات قديمة.`,
            how: R`دورة حياة الـ query: fresh (جديدة) لحد ما staleTime يخلص، وبعدين stale. طول ما فيه component بيستخدمها اسمها active. لما آخر واحد يتشال بقت inactive، ولو فضلت كده مدة gcTime بتتمسح من الكاش.

الـ stale query بيتعاد جلبها في الخلفية لما: component جديد يستخدمها (refetchOnMount)، أو المستخدم يرجع للتاب (refetchOnWindowFocus)، أو النت يرجع (refetchOnReconnect). والـ fresh مبيحصلهاش حاجة من دول. أما invalidate فبيخلي الـ query stale ويجيبها تاني حتى لو لسه fresh، ودي الطريقة اللي بتجبر بيها refetch. يعني staleTime هو اللي بيتحكم في عدد الطلبات.

الاختيار: [[Infinity]] لحاجة مبتتغيرش غير بفعل منك (وانت بتعمل invalidate بعد التعديل). ودقيقة لخمسة لأغلب الـ lists. وصفر مع [[refetchInterval]] للحاجات الحية. و [[enabled: false]] بيوقف الـ query لحد ما شرط يتحقق، زي id لسه موجاش.

وفي الـ pagination، لما الـ key يتغير لصفحة جديدة مش في الكاش، الـ data بتبقى undefined وبيظهر loading. [[placeholderData: keepPreviousData]] بيخلي الصفحة القديمة معروضة لحد ما الجديدة توصل.

في مشروع حقيقي كان الإعداد العام [[staleTime: 60 * 1000]] و [[refetchOnWindowFocus: false]] و [[retry: 2]]. ده اختيار معقول للوحة أدمن، بس خد بالك إن قفل الـ focus refetch معناه إن الأدمن لو ساب التاب ساعة ورجع، هيشوف القديم لحد ما يتنقل.`,
            when: "حدد defaults معقولة في الـ QueryClient، وغيّر لكل query حسب طبيعة بياناتها.",
            mistakes: R`تفتكر إن staleTime هو مدة الكاش (ده gcTime). و staleTime كبير من غير invalidate بعد التعديل، فالمستخدم يعدّل ومش شايف التعديل. وتقفل كل الـ refetch وبعدين تعمل زرار «تحديث» بإيدك. و «ليه بيطلب لما أغيّر التاب؟»: ده الـ feature نفسها، ظبط staleTime بدل ما تقفلها.`
          },
          teach: R`## الفكرة: ساعتين لكل query

كل query في الكاش ليها ساعتين:

- [[staleTime]]: من ساعة ما البيانات وصلت، تفضل **fresh** (طازة) قد إيه. وهي fresh مفيش أي refetch أوتوماتيك.
- [[gcTime]]: من ساعة ما آخر component بيستخدمها اتشال، تفضل في الكاش قد إيه قبل ما تتمسح. [[gc]] اختصار garbage collection، يعني «لم الزبالة».

المثال فيه الإعدادات العامة، وبعدين ٣ queries كل واحدة بتغيّر حاجة لنفسها. اتشغّل في Vite + React 19.3 + TanStack Query 5.104 في Chrome headless، والـ API بيرد بعد ٥٠ms.

---

## ١. [[new QueryClient({ defaultOptions: { queries: {...} } })]]

الـ object ده الإعدادات الافتراضية لكل [[useQuery]] في التطبيق. [[defaultOptions]] فيه قسمين: [[queries]] و [[mutations]]، واحنا بنظبط الـ queries بس. وأي query تقدر تكتب نفس الاسم لنفسها وهو يغلب الافتراضي.

| الإعداد | القيمة | معناها | الافتراضي لو مكتبتهوش |
|---|---|---|---|
| [[staleTime]] | [[60_000]] | البيانات fresh دقيقة | [[0]] |
| [[gcTime]] | [[5 * 60_000]] | تفضل في الكاش ٥ دقايق بعد آخر استخدام | ٥ دقايق |
| [[retry]] | [[2]] | لو الطلب فشل، جرّب كمان مرتين | [[3]] |
| [[refetchOnWindowFocus]] | [[true]] | لو stale، هات الجديد لما المستخدم يرجع للتاب | [[true]] |

- [[60_000]]: الـ [[_]] جوه الرقم مجرد فاصل عشان يتقري (زي ٦٠,٠٠٠)، وقيمته ٦٠٠٠٠. والأوقات كلها بالـ **ms** (ملي ثانية، ١٠٠٠ منها = ثانية)، فـ ٦٠٠٠٠ = دقيقة.
- [[5 * 60_000]]: ٥ دقايق مكتوبة بشكل مفهوم بدل [[300000]].

## ٢. [[staleTime: Infinity]] للإعدادات

~~~text queries.ts
useQuery({ queryKey: ['settings'], queryFn: getSettings, staleTime: Infinity })
~~~

[[Infinity]] رقم في JavaScript معناه «ما لانهاية»، فالبيانات عمرها ما بتبقى stale لوحدها. هتتجاب تاني بس لو انت عملت [[invalidateQueries]] بعد ما تعدّلها.

## ٣. [[refetchInterval: 10_000]] للطلبات الحية

~~~text queries.ts
useQuery({ queryKey: ['orders', 'live'], queryFn: getLiveOrders, refetchInterval: 10_000 })
~~~

هات البيانات كل ١٠ ثواني طول ما فيه component بيعرضها، حتى لو fresh. ده polling.

## ٤. [[enabled: !!id]] لـ query مستنية حاجة

~~~text queries.ts
useQuery({ queryKey: ['user', id], queryFn: () => getUser(id!), enabled: !!id })
~~~

- [[!!id]]: [[!]] مرة بتقلب القيمة لـ boolean معكوس، والتانية بترجّعها. يعني [[!!undefined]] = [[false]] و [[!!'2']] = [[true]]. كده [[enabled]] بقت boolean صريح.
- [[enabled: false]]: الـ query موجودة بس مبتجيبش. حالتها [[pending]] و [[fetchStatus]] بتاعها [[idle]] (مستنية).
- [[id!]]: الـ [[!]] **بعد** الاسم حاجة تانية خالص: بتقول لـ TypeScript «أنا متأكد إن ده مش undefined». آمنة هنا لأن الـ queryFn مش هتتنادى غير لما [[enabled]] تبقى true.
- [[id]] جوه الـ key، فكل يوزر ليه كاش لوحده.

> [[!!id]] بتقع لو الـ id ممكن يبقى [[0]] (لأن [[!!0]] = false). وقتها اكتب [[id !== undefined]] (درس «enabled و useQueries»).

---

## ٥. اللي حصل لما اتشغّل

رسمنا ٤ components: settings و orders و user (والـ id لسه undefined) و products (query عادية بالإعدادات العامة).

### أول تحميل و enabled

~~~text Network و الشاشة
  265ms >> GET /api/categories/10     (settings)
  266ms >> GET /api/todos             (orders)
  266ms >> GET /api/products?page=1   (products)
  762ms الشاشة: user: pending/idle
>> زرار يحط id = '2'
 1682ms >> GET /api/products/2        (user)
 2001ms الشاشة: user: success/idle Pen
~~~

٣ طلبات بس في الأول: الـ user مطلعش طلب لأن [[enabled]] كانت false، وحالته [[pending/idle]]. أول ما الـ id بقى [['2']] الطلب طلع لوحده.

### الرجوع للتاب: [[staleTime: 0]] ولا [[60_000]]؟

Chrome الـ headless مبيغيّرش [[visibilityState]] لما تبدّل تابات، فعملنا اللي المتصفح بيعمله بالظبط: خلّينا [[document.visibilityState]] ترجع [[hidden]] وبعدين [[visible]] وبعتنا event [[visibilitychange]]. ده الـ event اللي TanStack Query بيسمعله.

~~~text staleTime: 0
 1069ms >> tab hidden
 1372ms >> tab visible
 1377ms >> GET /api/todos
 1378ms >> GET /api/products?page=1
~~~

~~~text staleTime: 60_000
  998ms >> tab hidden
 1305ms >> tab visible
                (ولا طلب)
~~~

- بصفر: كل حاجة stale على طول، فالرجوع جاب orders و products تاني. الـ settings **مطلبتش** لأن [[staleTime: Infinity]] بتاعها بيغلب الافتراضي.
- بدقيقة: رجعنا بعد ثانية، فكله لسه fresh ومفيش طلبات.

### [[gcTime]]: الكاش بيتمسح إمتى؟

شلنا component الـ products من الشاشة، وخلّينا [[gcTime: 2000]] (ثانيتين) عشان نشوفها بتتمسح، وقرينا الكاش قبل وبعد:

~~~text الكاش
 1965ms ["settings"]:active  ["orders","live"]:active  ["user",null]:inactive  ["products",1]:inactive  ["user","2"]:active
 4475ms ["settings"]:active  ["orders","live"]:active  ["user","2"]:active
~~~

- [[active]]: فيه component بيستخدمها. [[inactive]]: مفيش.
- [[["products",1]]] بقت inactive أول ما الـ component اتشال، وبعد ثانيتين اتمسحت.
- [[["user",null]]] هي الـ key القديم [[['user', undefined]]] ([[JSON.stringify]] بيكتب undefined جوه array كـ null). أول ما الـ id اتغير الـ key اتغير، فالقديمة بقت inactive واتمسحت هي كمان.

ولو رجع الـ component قبل ما الـ gcTime يخلص، البيانات بتظهر فورًا من الكاش.

### [[refetchInterval]]

~~~text Network
  203ms >> GET /api/todos
10268ms >> GET /api/todos
~~~

بعد ١٠ ثواني بالظبط من أول طلب، الـ orders اتجابت تاني من غير ما حد يعمل حاجة.

---

## الخلاصة

| | [[staleTime]] | [[gcTime]] |
|---|---|---|
| بيبدأ يعدّ إمتى | لما البيانات توصل | لما آخر component يتشال |
| لما يخلص | البيانات تبقى stale (لسه بتتعرض) | البيانات **تتمسح** من الكاش |
| الافتراضي | [[0]] | ٥ دقايق |
| بيتحكم في | عدد الطلبات | الذاكرة، وهل الرجوع هيبقى فوري |

> stale مش معناها «اتمسحت»: معناها «اعرضها، وهات الجديدة في أول فرصة» (component جديد، رجوع للتاب، رجوع النت).`,
          lines: [
            R`بنعمل الكاش بإعدادات افتراضية بتتطبق على كل الـ queries، فمش محتاج تكررها في كل [[useQuery]].`,
            R`[[defaultOptions]] فيه الإعدادات الافتراضية، مقسومة: [[queries]] للقراية و [[mutations]] للتعديل.`,
            R`الإعدادات اللي جاية دي لكل [[useQuery]] في التطبيق، وأي [[useQuery]] يقدر يكتب قيمة غيرها لنفسه.`,
            R`[[staleTime]] بالملي ثانية: البيانات تفضل «fresh» دقيقة بعد ما توصل. طول ما هي fresh، أي component جديد بيطلب نفس الـ key ياخدها من الكاش من غير طلب جديد. الافتراضي [[0]]، يعني بتبقى stale فورًا وأي mount جديد أو رجوع للتاب بيعمل refetch في الخلفية. (و [[60_000]] هي [[60000]]، الـ [[_]] للقراية بس.)`,
            R`[[gcTime]] بيبدأ يتعد لما **آخر** component بيستخدم الـ key يتشال: البيانات تفضل في الكاش ٥ دقايق، ولو حد رجع لها جوه المدة تظهر فورًا. بعدها تتمسح من الذاكرة. ده مختلف عن [[staleTime]]: البيانات ممكن تبقى stale وموجودة في الكاش في نفس الوقت.`,
            R`لو الطلب فشل، حاول تاني مرتين بس (الافتراضي ٣)، والمحاولات بتتأخر بالتدريج (ثانية ثم ٢ ثم ٤...). في الاختبارات بتخليها [[false]] عشان الخطأ يظهر فورًا.`,
            R`لما المستخدم يرجع للتاب أو للنافذة، البيانات اللي stale تتجاب تاني في الخلفية فيشوف أحدث حاجة. ده الافتراضي أصلًا وكتبناه عشان يبان، و [[false]] بتقفله.`,
            R`قفلة [[queries]].`,
            R`قفلة [[defaultOptions]].`,
            R`قفلة إعدادات [[QueryClient]].`,
            R`إعدادات بتتغير نادرًا: [[staleTime: Infinity]] يعني عمرها ما هتبقى stale لوحدها، فمفيش أي refetch تلقائي (لا mount ولا focus). مش هتتجاب تاني غير لما تعمل [[invalidateQueries]] بعد ما تغيّرها.`,
            R`بيانات حية: [[refetchInterval]] بيطلبها كل ١٠ ثواني طول ما فيه component بيستخدمها، والطلبات بتقف لوحدها لما التاب يبقى في الخلفية (إلا لو فعّلت [[refetchIntervalInBackground]]).`,
            R`query معتمدة على قيمة ممكن متكونش موجودة: [[enabled: !!id]] بيمنع الطلب لحد ما [[id]] يبقى قيمة truthy، وساعتها بيشتغل لوحده. و [[!]] بعد [[id]] بتقول لـ TypeScript إنه موجود، وده آمن لأن الدالة مش هتتنادى غير لما [[enabled]] تبقى [[true]]. لو [[id]] ممكن يبقى [[0]] استخدم [[id !== undefined]].`,
          ],
          sol: R`بـ [[staleTime: 0]]: كل ما ترجع للتاب هتلاقي GET جديد لكل query ظاهرة. بـ [[60_000]]: لو رجعت قبل دقيقة من آخر fetch مفيش طلبات، ولو بعدها طلب جديد. [[refetchOnWindowFocus]] بيشتغل بس لو البيانات stale.

لاحظ إن React Query بيسمع لـ [[visibilitychange]]، فلازم تروح لتاب تاني فعلًا مش بس تدوس على DevTools. ولو مش شايف طلبات خالص حتى بصفر، اتأكد إن الـ query عليها component بيعرضها دلوقتي (الـ queries اللي ملهاش observer مبتتعملش refetch)، وإن [[refetchOnWindowFocus]] مش false.`
        },
        {
          cmd: "query key factory",
          title: "رتّب الـ keys والـ queryFn في مكان واحد، و prefetch قبل ما المستخدم يدوس",
          desc: R`لما المشروع يكبر، نفس الـ key بيتكتب في عشر أماكن: [[useQuery]] في صفحة، و [[invalidateQueries]] بعد mutation، و [[setQueryData]] في optimistic update. أي اختلاف حرف واحد ([['product']] و [['products']]) والكاش مبيتحدثش.

الحل object واحد لكل resource فيه دوال بتبني الـ keys بشكل هرمي ([[all]] ثم [[lists]] ثم [[list(filters)]])، و [[queryOptions]] بيجمع الـ key والـ queryFn والإعدادات في object واحد تستخدمه في [[useQuery]] وفي [[queryClient.query]] للـ prefetch، و TypeScript بيعرف نوع الـ data من غير ما تكتبه.`,
          example: R`import { queryOptions, useQuery, useQueryClient, noop } from '@tanstack/react-query'

type Filters = { q?: string; sort?: 'price' | 'name' }
export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: Filters) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: number) => [...productKeys.details(), id] as const,
}
export const productQueries = {
  list: (filters: Filters) => queryOptions({ queryKey: productKeys.list(filters), queryFn: () => api.getProducts(filters) }),
  detail: (id: number) => queryOptions({ queryKey: productKeys.detail(id), queryFn: () => api.getProduct(id), staleTime: 60_000 }),
}
function ProductLink({ id, children }: { id: number; children: string }) {
  const queryClient = useQueryClient()
  return <Link to={$__bt/products/$__{id}$__bt} onMouseEnter={() => queryClient.query(productQueries.detail(id)).catch(noop)}>{children}</Link>
}
function ProductPage({ id }: { id: number }) {
  const { data } = useQuery(productQueries.detail(id))
  return <h1>{data?.name}</h1>
}
// بعد تعديل منتج: queryClient.invalidateQueries({ queryKey: productKeys.lists() })`,
          try: R`اعمل الـ factory لـ products، واستخدمه في صفحة list وصفحة تفاصيل. افتح React Query Devtools، وعدّي الماوس على لينك منتج من غير ما تدوس: هتلاقي [[["products","detail",5]]] ظهر في الكاش. ادخل الصفحة: مفيش loading. بعدين اعمل invalidate بـ [[productKeys.lists()]] وشوف مين اتعلّم stale ومين لأ.`,
          flag: "script",
          deep: {
            why: R`الـ keys هي «عنوان» البيانات في الكاش، والـ invalidation بيطابق بالبداية. لو الـ keys عشوائية، مش هتعرف تقول «كل الـ lists بتاعة المنتجات» من غير ما تمسح التفاصيل كمان، أو هتنسى key في مكان. والـ prefetch بيشيل الـ loading من التنقل: لما المستخدم يحط الماوس على لينك، فيه ١٠٠ لـ ٣٠٠ms قبل ما يدوس، وده كفاية تجيب البيانات.`,
            how: R`الهرم: [[['products']]] ثم [[['products', 'list']]] ثم [[['products', 'list', { q: 'mug' }]]]، و [[['products', 'detail', 5]]]. فـ [[invalidateQueries({ queryKey: productKeys.lists() })]] بتطابق كل الـ lists بأي فلتر ومبتلمسش التفاصيل، و [[productKeys.all]] بتطابق كل حاجة تخص المنتجات. و [[as const]] بيخلي النوع tuple ثابت بدل [[string[]]].

[[queryOptions({...})]] مبتعملش حاجة وقت التشغيل غير إنها ترجّع نفس الـ object، بس بتربط نوع الـ data بالـ key (DataTag)، فـ [[queryClient.getQueryData(productQueries.detail(5).queryKey)]] بيعرف إن الناتج [[Product | undefined]].

[[queryClient.query(options)]] بيجيب البيانات ويحطها في الكاش ويرجّع promise بالـ data. لو فيه نسخة لسه fresh (جوه staleTime) بيرجّعها من غير طلب، عشان كده الـ detail فيه [[staleTime: 60_000]]: من غيره كل hover هيعمل طلب جديد. و [[.catch(noop)]] لأن الـ prefetch مش مهم يفشل بصوت، والصفحة نفسها هتعرض الخطأ لو حصل. في كود v5 القديم هتلاقي [[prefetchQuery]] (مبترميش أصلًا) و [[fetchQuery]] و [[ensureQueryData]]: لسه شغالين بس بقوا deprecated لصالح [[query]] في آخر نسخ v5.

أماكن الـ prefetch: [[onMouseEnter]] و [[onFocus]] على اللينك، أو في [[loader]] بتاع React Router قبل ما الصفحة تترسم، أو على السيرفر في Next.js (درس HydrationBoundary).`,
            when: R`أول ما يبقى عندك أكتر من ٣ queries لنفس الـ resource، أو أي invalidate بعد mutation. والـ prefetch للروابط اللي المستخدم غالبًا هيدوس عليها (صفحة التفاصيل من list، والصفحة الجاية في pagination).`,
            mistakes: R`keys مكتوبة بإيد في كل مكان وبأشكال مختلفة. و [[['products', filters]]] للـ list و [[['products', id]]] للتفاصيل: invalidate للـ lists هيمسح التفاصيل معاها وبالعكس. و prefetch من غير staleTime فكل hover طلب. و object فلاتر فيه [[undefined]] مرة ومش موجود مرة: Query بيعتبرهم نفس الـ key (بيتجاهل undefined في الـ hash)، فده مش bug، بس ترتيب الـ array مهم: [[['list', 1]]] غير [[[1, 'list']]].`
          },
          teach: R`## الفكرة: الـ keys تتكتب مرة واحدة، وكل الباقي يناديها

المثال ٣ حاجات: [[productKeys]] بيبني كل الـ keys بتاعة المنتجات، و [[productQueries]] بيجمع الـ key مع الـ queryFn، و [[ProductLink]] بيجيب تفاصيل المنتج أول ما الماوس يعدّي على اللينك. اتشغّل في Vite + React 19.3 + TanStack Query 5.104 + React Router 8.4 في Chrome headless، بصفحة فيها list ولينك لمنتج رقم ٥، والـ API بيرد بعد ٣٠٠ms. و [[api.getProducts]] و [[api.getProduct]] دوال fetch عادية زي درس useQuery.

---

## ١. [[productKeys]]: هرم الـ keys

~~~text productKeys.ts
export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: Filters) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: number) => [...productKeys.details(), id] as const,
}
~~~

كل key مبني على اللي فوقه بـ [[...]] (spread، بيفرد عناصر الـ array جوه array جديدة):

| النداء | الناتج |
|---|---|
| [[productKeys.all]] | [[['products']]]: الجذر، و invalidate بيه بيلمس كل حاجة تخص المنتجات |
| [[productKeys.lists()]] | [[['products', 'list']]]: كل الـ lists مهما كانت فلاترها، والتفاصيل مش جواه |
| [[productKeys.list({ q: 'mug' })]] | [[['products', 'list', { q: 'mug' }]]]: list واحدة بالفلتر ده، وكل فلتر مختلف ليه كاش لوحده |
| [[productKeys.details()]] | [[['products', 'detail']]]: كل صفحات التفاصيل مع بعض |
| [[productKeys.detail(5)]] | [[['products', 'detail', 5]]]: تفاصيل المنتج رقم 5 بس |

- [[all]] قيمة ثابتة، والباقي **دوال** لأنهم بياخدوا حاجة (أو عشان يتقروا بنفس الشكل).
- [[as const]]: من غيره TypeScript بيشوف [[['products']]] كـ [[string[]]] (أي عدد نصوص). معاه بيشوفه tuple ثابت [[readonly ['products']]]، فيعرف كل خانة فيها إيه بالظبط.
- [[Filters]]: نوع الفلاتر، [[q]] كلمة بحث و [[sort]] الترتيب، والـ [[?]] معناها «اختياري».

ليه الهرم؟ لأن [[invalidateQueries]] بيطابق بالبداية. فـ [[lists()]] بيطابق كل الـ lists بأي فلتر ومبيلمسش التفاصيل.

## ٢. [[productQueries]] و [[queryOptions]]

~~~text productQueries.ts
export const productQueries = {
  list: (filters: Filters) => queryOptions({ queryKey: productKeys.list(filters), queryFn: () => api.getProducts(filters) }),
  detail: (id: number) => queryOptions({ queryKey: productKeys.detail(id), queryFn: () => api.getProduct(id), staleTime: 60_000 }),
}
~~~

[[queryOptions({...})]] بترجّع نفس الـ object اللي اديته لها، من غير أي تغيير وقت التشغيل. فايدتها في TypeScript بس: بتربط نوع الـ data بالـ key. اتجرّب بـ [[tsc]]:

~~~text tcheck.ts
const d = qc.getQueryData(productQueries.detail(5).queryKey)
const bad: string = d
~~~

~~~text الناتج (tsc)
error TS2322: Type 'Product | undefined' is not assignable to type 'string'.
~~~

يعني TypeScript عرف لوحده إن الـ key ده بيرجّع [[Product | undefined]] من غير ما تكتب [[<Product>]].

و [[staleTime: 60_000]] في التفاصيل بس: عشان الـ prefetch ميتكررش مع كل hover (تحت).

## ٣. [[ProductLink]]: prefetch مع الماوس

~~~text ProductLink.tsx
function ProductLink({ id, children }: { id: number; children: string }) {
  const queryClient = useQueryClient()
  return <Link to={$__bt/products/$__{id}$__bt} onMouseEnter={() => queryClient.query(productQueries.detail(id)).catch(noop)}>{children}</Link>
}
~~~

- [[children]]: النص اللي بين فتحة وقفلة الـ component، هنا اسم المنتج.
- [[<Link to>]]: لينك React Router بينقل من غير reload للصفحة.
- [[onMouseEnter]]: event بيشتغل أول ما الماوس يدخل على العنصر.
- [[queryClient.query(options)]]: هات البيانات وحطها في الكاش، ورجّع promise بالـ data. لو اللي في الكاش لسه fresh، بترجّعه من غير طلب.
- [[.catch(noop)]]: [[noop]] (no operation) دالة فاضية بتيجي مع المكتبة. لو الـ prefetch فشل، تجاهل بهدوء: الصفحة نفسها هتجرّب وتعرض الخطأ.

## ٤. [[ProductPage]]

~~~text ProductPage.tsx
const { data } = useQuery(productQueries.detail(id))
return <h1>{data?.name}</h1>
~~~

نفس الـ options بالظبط، فنفس الـ key. لو الـ prefetch خلّص، [[data]] موجودة من أول render. و [[data?.name]] بـ [[?.]] لأنها ممكن تبقى undefined لو دخل الصفحة من غير hover.

---

## ٥. اللي حصل لما اتشغّل

~~~text Network والكاش
 2004ms cache: ["products","list",{"q":"mug"}]:stale
 2013ms >> hover Chair
 2074ms >> GET /api/products/5
 2591ms cache: ["products","list",{"q":"mug"}]:stale  ["products","detail",5]:fresh
 2592ms >> hover again
                                (ولا طلب)
 2920ms >> click
 2958ms الشاشة: <h1>Chair</h1>
~~~

- الـ hover جاب منتج ٥ وحطه في الكاش fresh.
- hover تاني: مفيش طلب، لأنه لسه جوه الـ [[staleTime]] (دقيقة).
- الضغطة: العنوان ظهر بعد ٣٨ms من غير «Loading» ومن غير طلب.
- الـ list الـ key بتاعها فيه الـ object [[{"q":"mug"}]] زي ما هو، و stale على طول لأن الـ staleTime بتاعها الافتراضي (صفر).

### invalidate بـ [[lists()]] ثم بـ [[all]] (زي الـ solCode)

~~~text Network
>> invalidateQueries({ queryKey: productKeys.lists() })
 3293ms >> GET /api/products?page=1&q=mug
>> invalidateQueries({ queryKey: productKeys.all })
 4026ms >> GET /api/products?page=1&q=mug
 4027ms >> GET /api/products/5
~~~

- [[lists()]] = [[['products', 'list']]]: طابق الـ list بس، والتفاصيل متلمستش.
- [[all]] = [[['products']]]: طابق الاتنين واتجابوا تاني.
- و [[detail(5)]] كانت هتطابق منتج ٥ بس.

في الـ solCode فيه [[await]] قبل كل invalidate: [[invalidateQueries]] بترجّع promise بيخلص لما الـ refetch يخلص، فلو عايز تعمل حاجة بعد ما البيانات الجديدة توصل استناه.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[productKeys]] | كل الـ keys من مكان واحد، بشكل هرمي |
| [[as const]] | الـ key يبقى tuple ثابت النوع |
| [[queryOptions]] | key + queryFn + إعدادات في object واحد، والنوع مربوط بالـ key |
| [[queryClient.query(...)]] | prefetch: هات للكاش لو مش fresh |
| [[staleTime]] على التفاصيل | الـ hover المتكرر ميعملش طلبات |

> لو عايز تعمل invalidate لحاجة، اسأل نفسك «أنهي مستوى في الهرم؟» وانادي الدالة بتاعته، متكتبش الـ array بإيدك.`,
          lines: [
            R`[[queryOptions]] helper بيجمع key و queryFn وإعدادات في object واحد ونوعه مربوط بالـ key، و [[useQuery]] و [[useQueryClient]] الـ hooks العادية، و [[noop]] دالة فاضية مبتعملش حاجة، هنستخدمها نتجاهل بيها خطأ الـ prefetch.`,
            R`شكل الفلاتر اللي ممكن الـ list تتفلتر بيها: كلمة بحث وطريقة ترتيب، والاتنين اختياريين ([[?]]).`,
            R`الـ factory: object واحد بيطلّع كل الـ keys بتاعة المنتجات. بدل ما كل component يكتب [[['products', 'list', filters]]] بإيده ويغلط في حرف، الكل بينادي من هنا، ولو غيّرت شكل الـ key بتغيّره في مكان واحد.`,
            R`الجذر [[['products']]]، وكل الـ keys اللي تحت بتبدأ بيه. فـ [[invalidateQueries({ queryKey: productKeys.all })]] بيلمس كل حاجة تخص المنتجات مرة واحدة، لأن الـ invalidate بيطابق بداية الـ key. و [[as const]] بيخلي النوع tuple ثابت [[readonly ['products']]] مش [[string[]]].`,
            R`[[['products', 'list']]]: بداية كل الـ lists مهما كانت فلاترها. بتنفع لما تضيف منتج: تعمل invalidate للـ lists كلها من غير ما تلمس صفحات التفاصيل. و [[...]] بيفرد عناصر [[all]] جوه array جديدة.`,
            R`key list واحدة بفلاتر معينة: [[['products', 'list', { q: 'mug' }]]]. الـ object جوه الـ key بيتقارن بالمحتوى مش بالمرجع، فـ [[{ q: 'mug' }]] جديد في كل render بيوصل لنفس الكاش، وكل فلتر مختلف ليه كاش لوحده.`,
            R`[[['products', 'detail']]]: بداية كل صفحات التفاصيل، عشان تعمل invalidate لكل التفاصيل مع بعض لو احتجت.`,
            R`key منتج واحد: [[['products', 'detail', 5]]]. ده اللي صفحة المنتج والـ prefetch الاتنين هيستخدموه، فلازم يطلع بالظبط نفس الشكل من الاتنين.`,
            R`قفلة [[productKeys]].`,
            R`خطوة أكبر: بدل keys بس، object فيه الـ queries كاملة. كل واحدة بترجّع key و [[queryFn]] وإعداداتها مع بعض، فمحدش يقدر يستخدم الـ key ده مع دالة جلب غلط.`,
            R`الـ list: [[queryOptions]] بتربط الـ key بالـ [[queryFn]]، فـ TypeScript بيعرف إن [[data]] اللي هترجع من [[useQuery(productQueries.list(f))]] نوعها نفس ناتج [[api.getProducts]].`,
            R`التفاصيل بنفس الطريقة، ومعاها [[staleTime: 60_000]]: البيانات تفضل fresh دقيقة. ده اللي بيخلي الـ hover المتكرر على نفس اللينك ميعملش طلب جديد كل مرة، لأن الكاش لسه fresh.`,
            R`قفلة [[productQueries]].`,
            R`component لينك بيجيب بيانات المنتج قبل ما المستخدم يدوس عليه (prefetch). [[children]] نص اللينك.`,
            R`بناخد الكاش عشان نملاه بإيدنا قبل ما صفحة المنتج تترسم.`,
            R`[[onMouseEnter]] بيتنادى لما الماوس يدخل على اللينك. [[queryClient.query]] بتجيب البيانات وتحطها في الكاش، أو ترجّع اللي في الكاش من غير طلب لو لسه fresh. ولأنها بترجّع Promise بترفض لو الطلب فشل، [[.catch(noop)]] بتسكّتها، لأن فشل الـ prefetch مش مشكلة: الصفحة نفسها هتطلب تاني. و [[to]] بـ template literal عشان الـ [[id]] يدخل في المسار.`,
            R`قفلة [[ProductLink]].`,
            R`صفحة التفاصيل، و [[id]] جاي prop.`,
            R`نفس [[productQueries.detail(id)]] اللي الـ prefetch استخدمها، يعني نفس الـ key بالظبط. لو الـ prefetch خلص، الـ [[data]] موجودة من أول render ومفيش Loading خالص. ولو لسه مخلصش، [[useQuery]] بيستنى نفس الطلب بدل ما يبعت تاني.`,
            R`بنعرض الاسم، و [[?.]] لأن [[data]] ممكن تبقى [[undefined]] لو المستخدم فتح الصفحة مباشرة من غير hover.`,
            R`قفلة [[ProductPage]].`,
          ],
          sol: R`لما تعدّي الماوس، الـ Devtools يظهر فيها [[["products","detail",5]]] وحالتها fresh. لما تدوس، الصفحة بتعرض الاسم على طول من غير «Loading»، وفي Network مفيش طلب جديد لو دخلت جوه الدقيقة.

بعد [[invalidateQueries({ queryKey: productKeys.lists() })]]: كل الـ queries اللي بتبدأ بـ [[["products","list"]]] بقت stale واللي معروض منها اتجاب تاني، والـ detail فضلت fresh. ولو عملت invalidate بـ [[productKeys.all]] الاتنين يتعلّموا.

لو كل hover بيعمل طلب، الـ staleTime ناقص من options التفاصيل.`,
          solCode: R`const queryClient = useQueryClient()
// بعد تعديل منتج:
await queryClient.invalidateQueries({ queryKey: productKeys.lists() })   // الـ lists بس
await queryClient.invalidateQueries({ queryKey: productKeys.detail(5) }) // المنتج ده بس
await queryClient.invalidateQueries({ queryKey: productKeys.all })       // كل حاجة تخص المنتجات`
        },
        {
          cmd: "URL state",
          title: "الفلاتر والصفحة والترتيب في الـ URL مش في useState",
          desc: R`الـ state اللي المستخدم ممكن يحب يشاركها أو يرجعلها (البحث، والفلتر، والترتيب، ورقم الصفحة، والتاب المفتوح) مكانها الـ URL: [[/products?q=mug&sort=price-asc&page=2]]. كده الـ refresh مبيضيعهاش، والرابط بيتبعت لحد فيفتح نفس النتيجة، والـ Back بيرجع للفلتر اللي قبله.

في React Router [[useSearchParams()]] بيدّيك [[params]] (URLSearchParams) و [[setParams]]. الـ URL هو مصدر الحقيقة، وكل حاجة بتتحسب منه وقت الرسم.`,
          example: R`import { useSearchParams } from 'react-router'

const SORTS = ['newest', 'price-asc', 'price-desc'] as const
type Sort = (typeof SORTS)[number]
export function useProductFilters() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const page = Math.max(1, Number(params.get('page')) || 1)
  const sortParam = params.get('sort')
  const sort: Sort = SORTS.includes(sortParam as Sort) ? (sortParam as Sort) : 'newest'
  function update(patch: Record<string, string | number | null>) {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === '') next.delete(k)
        else next.set(k, String(v))
      }
      if (!('page' in patch)) next.delete('page')
      return next
    }, { replace: 'q' in patch })
  }
  return { q, page, sort, update }
}
// const { q, page, sort, update } = useProductFilters()
// useQuery({ queryKey: ['products', { q, page, sort }], ... })
// <input value={q} onChange={e => update({ q: e.target.value })} />`,
          try: R`اعمل صفحة فيها خانة بحث و select للترتيب وزرار «الصفحة الجاية» بالـ hook ده، واعرض [[{ q, page, sort }]]. جرّب: اختار ترتيب، وروح صفحة ٣، واعمل refresh، وانسخ الـ URL في تاب جديد، ودوس Back. وافتح [[?page=-5&sort=hack]] بإيدك. وبعدين اكتب كلمة من ٥ حروف ودوس Back: رجعت فين؟`,
          flag: "script",
          deep: {
            why: R`فلتر في [[useState]] بيضيع مع أي refresh، والمستخدم بيبعت لزميله رابط «شوف الطلبات دي» فيفتح صفحة فاضية، والـ Back بيطلّعه من الصفحة كلها بدل ما يرجّع الفلتر. ولو الفلتر في state وفي الـ URL الاتنين، هيختلفوا. الـ URL كمصدر حقيقة واحد بيحل ده، وبيخلي الصفحة قابلة للـ bookmark والـ SEO.`,
            how: R`[[params.get('page')]] بترجّع string أو null، فكل قيمة لازم تتحول وتتحقق: [[Number()]] لرقم مع حد أدنى، و list مسموحة للـ sort. أي حد يقدر يكتب أي حاجة في الـ URL، فمتثقش فيه (ولو القيم كتير، zod schema للـ search params بتعمل ده في سطر).

[[setParams(prev => next)]] بياخد دالة زي setState، فبتبني على الـ params الحالية وتغيّر اللي عايزه بس بدل ما تمسح الباقي. و [[setParams]] بيعمل navigation: الـ URL بيتغير و React Router بيعيد رسم كل اللي بيقرا الـ params.

قرارين مهمين: أي فلتر جديد بيرجّع الصفحة لـ 1 (وإلا تبقى في صفحة ٥ من نتايج بقى فيها صفحتين). و [[replace: true]] للكتابة في خانة البحث، عشان كل حرف ميعملش entry في الـ history والـ Back يرجع حرف حرف، بينما تغيير الترتيب أو الصفحة push عادي فالـ Back يرجّعه.

القيم الافتراضية مش بتتكتب في الـ URL ([[next.delete]] لما القيمة فاضية)، فالـ URL يفضل نضيف. والـ key بتاع React Query فيه نفس القيم، فكل تركيبة فلاتر ليها كاش، والـ Back بيرجّع النتيجة فورًا.

في Next.js نفس الفكرة: [[searchParams]] prop في الصفحة (Server Component) أو [[useSearchParams]] من [[next/navigation]] في client component و [[router.replace]] (تاب Next.js، درس searchParams). ومكتبة [[nuqs]] بتعمل ده بأنواع وparsers جاهزة في الاتنين.`,
            when: R`أي حاجة بتغيّر «إيه اللي معروض» والمستخدم ممكن يشاركه: بحث، وفلاتر، وترتيب، و pagination، والتاب المفتوح، والـ item المختار في master/detail. ومش لحاجات مؤقتة (dropdown مفتوح، أو hover، أو نص فورم لسه بيتكتب).`,
            mistakes: R`نسخ الـ params في [[useState]] ومزامنتها بـ effect. و [[setParams({ sort })]] بـ object فبيمسح q و page. ومفيش validation فـ [[?page=abc]] بتبعت [[NaN]] للـ API. وكل حرف في البحث بيعمل push فالـ Back بقى مستحيل. ومبترجعش لصفحة 1 مع فلتر جديد. وتحط بيانات كبيرة أو حساسة في الـ URL (بتتسجل في logs السيرفر والـ history).`
          },
          teach: R`## الفكرة: الـ URL هو الـ state

[[useProductFilters]] hook بيقرا البحث والصفحة والترتيب من الـ query string ([[?q=mug&sort=price-asc&page=2]]) بدل [[useState]]، وبيدّيك دالة [[update]] بتغيّرهم في الـ URL نفسه. الـ refresh والرابط المتبعت والـ Back كلهم بيشتغلوا لوحدهم، لأن مفيش state غير الـ URL.

اتشغّل في Vite 8.3 + React 19.3 + React Router 8.4 في Chrome headless، بالـ [[Filters]] اللي في الـ solCode جوه [[createBrowserRouter]]. ملحوظة على الـ URLs تحت: [[l=l10]] باراميتر بتاع صفحة التجربة عندنا، وسيبناه عشان تشوف إن [[update]] بيحافظ على أي param مش بتاعه.

---

## ١. الـ import والترتيب المسموح

~~~text المثال
import { useSearchParams } from 'react-router'

const SORTS = ['newest', 'price-asc', 'price-desc'] as const
type Sort = (typeof SORTS)[number]
~~~

- [[useSearchParams]]: hook من React Router للجزء اللي بعد [[?]] في الـ URL.
- [[as const]]: بيخلي TypeScript يفتكر القيم نفسها ([['newest']] ...) مش «array نصوص» وخلاص، والـ array تبقى readonly.
- [[typeof SORTS]]: نوع الـ array. و [[[number]]] بعده: «نوع أي عنصر فيها». النتيجة: [[Sort]] = [['newest' | 'price-asc' | 'price-desc']].

## ٢. القراية من الـ URL

~~~text المثال
const [params, setParams] = useSearchParams()
const q = params.get('q') ?? ''
const page = Math.max(1, Number(params.get('page')) || 1)
const sortParam = params.get('sort')
const sort: Sort = SORTS.includes(sortParam as Sort) ? (sortParam as Sort) : 'newest'
~~~

- [[params]]: object من نوع [[URLSearchParams]] (جاهز في المتصفح). [[params.get('q')]] بترجّع النص أو [[null]] لو مش موجود.
- [[?? '']]: لو [[null]] خد نص فاضي.
- الصفحة من جوه لبرة:

| الخطوة | [[?page=3]] | مفيش page | [[?page=abc]] | [[?page=-5]] |
|---|---|---|---|---|
| [[params.get('page')]] | [['3']] | [[null]] | [['abc']] | [['-5']] |
| [[Number(...)]] | 3 | 0 | [[NaN]] | -5 |
| لو falsy خد 1 | 3 | 1 | 1 | -5 |
| [[Math.max(1, ...)]] | 3 | 1 | 1 | 1 |

[[||]] بياخد اليمين لو الشمال «falsy» (0 و [[NaN]] منهم)، و [[Math.max]] بيرجّع الأكبر فبيمنع أي حاجة أقل من 1. (و [[?page=2.5]] بتعدّي 2.5، فلو عايز رقم صحيح لفّها في [[Math.floor]].)

- [[SORTS.includes(sortParam as Sort)]]: القيمة من القايمة المسموحة؟ [[as Sort]] عشان TypeScript يقبل يدوّر بنص ممكن يبقى أي حاجة. لو لأ، [['newest']].

## ٣. [[update]]

~~~text المثال
function update(patch: Record<string, string | number | null>) {
  setParams(prev => {
    const next = new URLSearchParams(prev)
~~~

- [[Record<string, string | number | null>]]: object مفاتيحه نصوص وقيمه نص أو رقم أو null. يعني [[update({ sort: 'price-asc' })]] أو [[update({ page: 3 })]] أو [[update({ q: null })]].
- [[setParams(prev => ...)]]: زي updater بتاع setState: بتاخد الـ params الحالية وترجّع الجديدة.
- [[new URLSearchParams(prev)]]: نسخة جديدة، عشان منعدّلش القديمة.

~~~text المثال
for (const [k, v] of Object.entries(patch)) {
  if (v === null || v === '') next.delete(k)
  else next.set(k, String(v))
}
~~~

- [[Object.entries(patch)]]: بيحوّل [[{ sort: 'x', page: 2 }]] لـ [[[['sort','x'], ['page',2]]]]، و [[const [k, v]]] بيفك كل زوج.
- فاضية؟ [[delete]] تشيلها من الـ URL خالص (عشان [[?q=]] متفضلش معلّقة). غير كده [[set]] بعد [[String(v)]] لأن الـ URL نصوص بس.

~~~text المثال
  if (!('page' in patch)) next.delete('page')
  return next
}, { replace: 'q' in patch })
~~~

- [['page' in patch]]: هل الـ patch فيه مفتاح اسمه page؟ لو لأ (غيّرت بحث أو ترتيب)، امسح الصفحة، فترجع 1.
- [[{ replace: 'q' in patch }]]: التاني لـ setParams. [[replace: true]] بيكتب مكان الـ entry الحالي في الـ history بدل ما يزوّد واحد. بيبقى [[true]] بس لما بنغيّر البحث.

---

## ٤. اللي حصل

~~~text الناتج (Chrome)
open            /?l=l10                          {"q":"","page":1,"sort":"newest"}
sort price-asc  /?l=l10&sort=price-asc           {"q":"","page":1,"sort":"price-asc"}
Next page       /?l=l10&sort=price-asc&page=2    {"q":"","page":2,"sort":"price-asc"}
Next page       /?l=l10&sort=price-asc&page=3    {"q":"","page":3,"sort":"price-asc"}
reload          /?l=l10&sort=price-asc&page=3    {"q":"","page":3,"sort":"price-asc"}
Back            /?l=l10&sort=price-asc&page=2    {"q":"","page":2,"sort":"price-asc"}
Forward         /?l=l10&sort=price-asc&page=3    {"q":"","page":3,"sort":"price-asc"}
typed mugs!     /?l=l10&sort=price-asc&q=mugs!   {"q":"mugs!","page":1,"sort":"price-asc"}
Back            /?l=l10&sort=price-asc&page=2    {"q":"","page":2,"sort":"price-asc"}
~~~

- الـ default ([[newest]] و page 1 و q فاضي) مش مكتوب في الـ URL.
- [[l=l10]] فضل في كل خطوة: [[update]] بيبني على [[prev]].
- الـ reload رجّع نفس الحالة بالظبط، لأنها في الـ URL.
- Back و Forward بيتنقلوا بين الصفحات والترتيب (push).
- الكتابة: ٥ حروف ومفيش ولا entry جديد ([[history.length]] فضل 5). حتى أول حرف عمل replace للـ entry اللي كنا فيه (صفحة ٣)، والصفحة اتشالت. فالـ Back ودّانا صفحة ٢، اللي قبله.

وفي تاب جديد، URL متلعوب فيه:

~~~text الناتج
?page=-5&sort=hack   {"q":"","page":1,"sort":"newest"}
?page=abc            {"q":"","page":1,"sort":"newest"}
~~~

من غير crash، والقيم الغلط رجعت للـ default.

---

## ٥. الـ solCode: الصفحة

~~~text solCode
<input aria-label="Search" value={q} onChange={e => update({ q: e.target.value })} />
<select aria-label="Sort" value={sort} onChange={e => update({ sort: e.target.value })}>
  {SORTS.map(s => <option key={s}>{s}</option>)}
</select>
<button onClick={() => update({ page: page + 1 })}>Next page</button>
<output>{JSON.stringify({ q, page, sort })}</output>
~~~

- الخانة والـ select controlled، وقيمتهم جاية من الـ URL. الـ [[onChange]] مبيعملش setState، بيعمل [[update]].
- [[<option key={s}>{s}</option>]]: من غير [[value]]، قيمة الـ option هي النص بتاعه.
- [[<output>]]: عنصر HTML لعرض ناتج. و [[JSON.stringify]] بيحوّل الـ object لنص.

والتعليقين في آخر المثال: [[queryKey: ['products', { q, page, sort }]]] يعني كل تركيبة فلاتر ليها كاش في React Query، فالـ Back بيعرض النتيجة القديمة فورًا.

---

## الخلاصة

| الحاجة | فين |
|---|---|
| القراية | [[params.get]] + تحويل + تحقق (الـ URL مش مضمون) |
| الكتابة | [[setParams(prev => ...)]] على نسخة من القديم |
| القيمة الفاضية | [[delete]] من الـ URL |
| فلتر جديد | امسح [[page]] |
| البحث | [[replace: true]]، والباقي push |

- مصدر حقيقة واحد: الـ URL. متنسخهوش في [[useState]].
- replace بيكتب مكان الـ entry الحالي، فالـ Back بيرجّع للي قبل ما تبدأ.`,
          lines: [
            R`hook من React Router بيقرا ويكتب الـ query string (الجزء اللي بعد [[?]] في الـ URL). الفلاتر لما تتحط هناك الصفحة تفضل زي ما هي بعد refresh، واللينك يتبعت لحد فيشوف نفس النتيجة بالظبط.`,
            R`القيم الوحيدة المسموحة للترتيب. [[as const]] بيخلي TypeScript يعرف القيم التلاتة بأسمائها بدل «أي string»، وكمان بيخلي الـ array للقراية بس.`,
            R`النوع بيتطلع من الـ array نفسها، فيبقى [[newest]] أو [[price-asc]] أو [[price-desc]] بس. لو ضفت قيمة للـ array النوع بيتحدّث لوحده، فمفيش مكانين لازم تفتكر تعدّلهم.`,
            R`custom hook بيلم كل فلاتر صفحة المنتجات في مكان واحد: قراية القيم من الـ URL وتصحيحها، ودالة واحدة تغيّرها. أي component في الصفحة يناديه ياخد نفس القيم.`,
            R`[[params]] object من نوع [[URLSearchParams]] فيه القيم الحالية، و [[setParams]] بتغيّر الـ URL. لما الـ URL يتغير (من الكود أو من زرار back) الـ component اللي بينادي الـ hook بيترسم تاني بالقيم الجديدة.`,
            R`[[get]] بترجّع [[null]] لو الـ param مش موجود، و [[??]] بتحوّلها لنص فاضي. كده [[q]] دايمًا string وتنفع [[value]] لـ input من غير ما يبقى uncontrolled ساعات و controlled ساعات.`,
            R`الـ URL ممكن يتكتب بإيد المستخدم وفيه أي حاجة. [[Number]] بتحوّل النص لرقم: [[null]] بتبقى 0 و [[abc]] بتبقى [[NaN]]، والاتنين بيبقوا 1 بـ [[|| 1]]. و [[Math.max(1, ...)]] بتمنع الأرقام السالبة. الكسر زي 2.5 بيعدّي، فلو عايزه صحيح لفّه في [[Math.floor]].`,
            R`الترتيب زي ما هو مكتوب في الـ URL: نص أو [[null]]. لسه مش موثوق، فمش بنحطه في متغير نوعه [[Sort]] قبل ما نتأكد منه.`,
            R`بنتأكد إن القيمة واحدة من المسموحة، ولو لأ (حد كتب [[sort=hack]] أو مفيش sort أصلًا) بنرجع لـ [[newest]]. الـ [[as Sort]] بس عشان TypeScript يقبل يدوّر بنص عادي جوه array أنواعها محددة؛ الأمان الحقيقي جاي من الـ check نفسه وقت التشغيل.`,
            R`دالة واحدة تغيّر أي عدد من الفلاتر مرة واحدة، زي [[update({ q: 'mug' })]] أو [[update({ page: 3 })]]. و [[null]] معناها «شيل الفلتر ده».`,
            R`بنبعت لـ [[setParams]] دالة بتاخد الـ params الحالية وترجّع الجديدة، فبنعدّل على اللي موجود بدل ما نكتب الـ URL من الصفر ونمسح فلاتر تانية. خلي بالك: دي مش زي [[setState]]؛ لو ناديتها مرتين في نفس اللحظة التانية مش بتبني على نتيجة الأولى، عشان كده بنجمع التغييرات كلها في [[patch]] واحد.`,
            R`نسخة جديدة من الـ params الحالية. بنعدّل على النسخة ونرجّعها بدل ما نعدّل [[prev]] نفسه، زي قاعدة الـ immutable updates في الـ state.`,
            R`بنلف على كل مفتاح وقيمة في الـ [[patch]]، فالدالة تشتغل مع فلتر واحد أو عشرة.`,
            R`قيمة [[null]] أو نص فاضي معناها شيل الـ param خالص من الـ URL، بدل ما يفضل [[?q=]] فاضي يوسّخ اللينك.`,
            R`[[set]] بتحط القيمة أو تبدّل القديمة لو موجودة. [[String(v)]] لأن الـ URL كله نصوص، فالرقم 3 بيتكتب نص [["3"]].`,
            R`قفلة الـ [[for]].`,
            R`لو التغيير مش في رقم الصفحة نفسها (بحث جديد أو ترتيب جديد)، بنشيل [[page]] فترجع لأول صفحة. من غيره ممكن تبقى في صفحة 7 وتبحث عن حاجة نتايجها صفحة واحدة، فتشوف صفحة فاضية.`,
            R`بنرجّع الـ params الجديدة، و React Router بيكتبها في الـ URL، والـ component يترسم بالقيم الجديدة.`,
            R`التاني هو options الـ navigation. لو التغيير في البحث ([[q]]) بنعمل [[replace]]: نبدّل الـ entry الحالي في الـ history بدل ما نضيف واحد مع كل حرف، فزرار back يرجع للصفحة اللي قبل البحث مش حرف حرف. باقي التغييرات (صفحة، ترتيب) بتضيف entry جديد، فـ back يرجع خطوة واحدة.`,
            R`قفلة [[update]].`,
            R`بيرجّع القيم بعد ما اتصححت ودالة التغيير، فالـ component يستخدم [[q]] و [[page]] و [[sort]] وهو ضامن إنها سليمة ومن غير checks تانية.`,
            R`قفلة الـ hook.`,
          ],
          sol: R`بعد اختيار الترتيب والصفحة ٣: الـ URL [[?sort=price-asc&page=3]]، والـ refresh والتاب الجديد بيفتحوا نفس الحالة. Back بيرجّعك لصفحة ٢ أو للترتيب اللي قبله. [[?page=-5&sort=hack]] بيعرض [[{"q":"","page":1,"sort":"newest"}]] من غير crash (متجرّب في اختبار بـ MemoryRouter).

كتابة كلمة من ٥ حروف مبتزوّدش ولا entry في الـ history: كل حرف replace، حتى أول حرف بيكتب مكان الـ entry اللي كنت فيه. فالـ Back مش بيرجع حرف حرف، بيرجعك للـ entry اللي **قبل** اللي بدأت تكتب فيه (متجرّب في Chrome: كنت في صفحة ٣ وكتبت، فالـ Back ودّاك صفحة ٢، وصفحة ٣ نفسها اتبدلت بالبحث). وأي حرف في البحث بيشيل [[page]] من الـ URL.

لو الـ Back بيرجع حرف حرف، الـ [[replace]] ناقص. ولو اختيار الترتيب مسح البحث، انت بتبعت object بدل ما تبني على [[prev]].`,
          solCode: R`export function Filters() {
  const { q, page, sort, update } = useProductFilters()
  return (
    <>
      <input aria-label="Search" value={q} onChange={e => update({ q: e.target.value })} />
      <select aria-label="Sort" value={sort} onChange={e => update({ sort: e.target.value })}>
        {SORTS.map(s => <option key={s}>{s}</option>)}
      </select>
      <button onClick={() => update({ page: page + 1 })}>Next page</button>
      <output>{JSON.stringify({ q, page, sort })}</output>
    </>
  )
}`
        },
        {
          cmd: "useMutation",
          title: "ابعت تعديل للسيرفر وحدّث الكاش بعده",
          desc: R`[[useMutation]] للطلبات اللي بتغيّر بيانات (POST و PUT و DELETE). بيدّيك [[mutate]] تناديها من الـ handler، و [[isPending]] و [[error]] لحالة الطلب.

بعد النجاح، البيانات اللي في الكاش بقت قديمة. أسهل حل [[invalidateQueries]]: بتعلّم كل queries بتبدأ بالـ key ده إنها stale، واللي معروض منها على الشاشة بيتجاب تاني على طول.`,
          example: R`function DeleteButton({ id }: { id: string }) {
  const queryClient = useQueryClient()
  const remove = useMutation({
    mutationFn: async () => {
      const res = await fetch($__bt/api/products/$__{id}$__bt, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    onError: err => toast(err.message),
  })
  return <button onClick={() => remove.mutate()} disabled={remove.isPending}>{remove.isPending ? 'Deleting...' : 'Delete'}</button>
}`,
          try: R`حط الزرار جنب كل منتج في الـ list بتاعة درس useQuery، وامسح منتج وشوف في Network: DELETE وبعده GET للـ list لوحده. غيّر الـ key في invalidate لـ [[['product']]] (من غير s) وشوف إن الـ list مبقتش بتتحدث.`,
          flag: "script",
          deep: {
            why: R`بعد أي تعديل، فيه ٣ حاجات لازم تحصل: الزرار يتقفل وهو بيبعت، والخطأ يظهر لو فشل، وكل مكان بيعرض البيانات دي يتحدث. من غير useMutation بتكتب loading و error بإيدك، وبتنسى تحدّث list في صفحة تانية.`,
            how: R`[[mutate(variables)]] بتشغّل [[mutationFn]]، والترتيب: [[onMutate]] قبل الطلب، وبعده [[onSuccess]] أو [[onError]]، وفي الآخر [[onSettled]] في الحالتين. وتقدر تحط callbacks في [[mutate(vars, { onSuccess })]] نفسها، بس دي مبتتناداش لو الـ component اتشال قبل ما الطلب يخلص.

و [[mutateAsync]] بترجع promise، مفيدة لو عايز await (بعد ما تحفظ روح لصفحة تانية)، بس لازم try/catch وإلا الـ error هيبقى unhandled.

[[invalidateQueries({ queryKey: ['products'] })]] بتطابق بالبادية: [[['products', 1]]] و [[['products', { q: 'mug' }]]] الاتنين. ولو عايز key بالظبط [[exact: true]]. والـ queries المعروضة بيتعاد جلبها على طول، والباقي لما حد يستخدمها.

ولو رجّعت الـ promise من onSuccess (زي المثال، الـ arrow بترجع نتيجة invalidate)، [[isPending]] بتفضل true لحد ما الـ list الجديدة توصل، فالزرار ميتفتحش والـ list لسه قديمة.

بديل الـ invalidate: لو السيرفر رجّع العنصر بعد التعديل، [[queryClient.setQueryData(['product', id], updated)]] تحطه في الكاش مباشرة من غير طلب تاني.

والـ mutations مبتعملش retry افتراضيًا (عكس الـ queries)، وده صح: مش عايز طلب دفع يتبعت مرتين.`,
            when: "أي POST أو PUT أو PATCH أو DELETE من component. وفي مشروع حقيقي كان فيه hooks عامة زي [[useCreateMutation(endpoint, queryKey)]] بتعمل invalidate بعد النجاح، وده pattern كويس يوفر تكرار.",
            mistakes: R`شكل الـ key في invalidate مختلف عن اللي في useQuery ([[['product']]] و [[['products']]])، فمفيش حاجة بتتحدث. واستخدام useQuery لطلب POST. و mutateAsync من غير try/catch. ومفيش onError فالمستخدم يدوس ومش عارف فشل ولا لأ.`
          },
          teach: R`## الفكرة: «ابعت التعديل، وبعدها قول للكاش إنه قديم»

[[DeleteButton]] زرار بيمسح منتج من السيرفر. [[useMutation]] بيمسك حالة الطلب (شغال، فشل)، و [[invalidateQueries]] بيخلي الـ list تتجاب تاني بعد النجاح. حطينا الزرار جنب كل منتج في list درس useQuery، واتشغّل في Vite + React 19.3 + TanStack Query 5.104 في Chrome headless، والـ API بيرد بعد ٣٠٠ms. و [[toast]] في المثال دالة من مكتبة إشعارات (زي sonner)، في التجربة خلّيناها [[console.log]].

---

## ١. [[useQueryClient()]]

~~~text DeleteButton.tsx
const queryClient = useQueryClient()
~~~

بيرجّع نفس الـ [[QueryClient]] اللي في الـ Provider فوق. محتاجينه عشان نوصل للكاش ونعمل invalidate. ومتعملش [[new QueryClient()]] هنا: ده هيبقى كاش تاني خالص ومفيهوش الـ list.

## ٢. [[useMutation({...})]]

بياخد object فيه الدالة اللي بتعدّل، والـ callbacks اللي تشتغل بعدها، ويرجّع object سميناه [[remove]].

### [[mutationFn]]

~~~text DeleteButton.tsx
mutationFn: async () => {
  const res = await fetch($__bt/api/products/$__{id}$__bt, { method: 'DELETE' })
  if (!res.ok) throw new Error('Delete failed')
},
~~~

- [[fetch(url, { method: 'DELETE' })]]: التاني هو الـ options. [[method]] نوع الطلب، والافتراضي GET. و DELETE معناها «امسح الحاجة اللي في العنوان ده».
- [[if (!res.ok) throw]]: نفس قاعدة useQuery. [[fetch]] مبيرميش على 500، فلو مرميناش، الـ mutation هتفتكر إنها نجحت.
- الدالة مبترجّعش حاجة: المسح ملوش نتيجة نستخدمها.

### [[onSuccess]]

~~~text DeleteButton.tsx
onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
~~~

بتشتغل لو [[mutationFn]] خلصت من غير error. [[invalidateQueries]] بتعلّم كل query الـ key بتاعها **بيبدأ** بـ [[['products']]] إنها stale، واللي معروض منهم على الشاشة بيتجاب تاني على طول. فـ [[['products', 1]]] و [[['products', 2]]] الاتنين يتطابقوا.

والـ arrow هنا مكتوبة من غير [[{ }]]، فهي **بترجّع** الـ promise بتاع [[invalidateQueries]]. ده مهم تحت.

### [[onError]]

~~~text DeleteButton.tsx
onError: err => toast(err.message),
~~~

بتشتغل لو الدالة رمت. و [[err]] هو الـ Error اللي رميناه، فـ [[err.message]] = [[Delete failed]].

## ٣. الزرار

~~~text DeleteButton.tsx
<button onClick={() => remove.mutate()} disabled={remove.isPending}>{remove.isPending ? 'Deleting...' : 'Delete'}</button>
~~~

- [[remove.mutate()]]: شغّل الـ mutation. ومكتوبة جوه arrow عشان تتنادى وقت الضغط، مش وقت الرسم.
- [[remove.isPending]]: [[true]] طول ما الطلب شغال. [[disabled]] بيقفل الزرار فالمستخدم ميدوسش مرتين.
- [[شرط ? أ : ب]]: لو الشرط true خد [[أ]]، غير كده [[ب]]. فالنص بيتغير لـ «Deleting...».

---

## ٤. اللي حصل لما اتشغّل

### مسح Lamp

~~~text Network و الشاشة
 1067ms >> click Delete على Lamp
 1136ms >> DELETE /api/products/3
 1191ms الشاشة: Mug, Pen, Lamp [Deleting...] (disabled)
 1454ms << 204 DELETE /api/products/3
 1454ms >> GET /api/products?page=1
 1497ms الشاشة: Mug, Pen, Lamp [Deleting...] (disabled)
 1762ms << 200 GET /api/products?page=1
 1809ms الشاشة: Mug, Pen, Desk
~~~

- [[204]] يعني نجح ومفيش body. في نفس الملي ثانية [[onSuccess]] اشتغلت وطلع GET للـ list.
- لاحظ [[1497ms]]: المسح خلص بس الزرار لسه «Deleting...». ده لأن [[onSuccess]] رجّعت الـ promise، فالمكتبة استنته، و [[isPending]] فضلت true لحد ما الـ list الجديدة وصلت. لو كانت فضلت مفتوحة، المستخدم كان هيشوف Lamp بزرار Delete عادي لـ ٣٠٠ms ويدوس تاني.
- الـ list الجديدة فيها Desk مكان Lamp، لأن صفحة ١ = أول ٣ منتجات.

### نفس الكلام بـ [[['product']]] (من غير s)

~~~text Network و الشاشة
 1080ms >> DELETE /api/products/3
 1388ms << 204 DELETE /api/products/3
 1464ms الشاشة: Mug, Pen, Lamp [Delete]
 2294ms الشاشة: Mug, Pen, Lamp [Delete]
~~~

المسح حصل على السيرفر بس مفيش GET بعده، و Lamp لسه ظاهرة. المطابقة عنصر عنصر: [['product']] مش بداية [['products', 1]].

### لما السيرفر يرفض

~~~text Network و الـ Console
 1159ms >> DELETE /api/fail
 1475ms << 500 DELETE /api/fail
 1476ms [log] toast: Delete failed
 1532ms الشاشة: Mug, Pen, Lamp [Delete]
~~~

طلب **واحد** بس: الـ mutations مبتعملش retry افتراضيًا (عكس الـ queries اللي بتحاول ٣ مرات). و [[onError]] اشتغلت، والزرار رجع مفتوح.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[useQueryClient()]] | الكاش اللي في الـ Provider |
| [[mutationFn]] | الطلب نفسه، ويرمي لو فشل |
| [[onSuccess]] → [[invalidateQueries]] | علّم الـ queries القديمة، والمعروض يتجاب تاني |
| [[onError]] | قول للمستخدم |
| [[mutate()]] و [[isPending]] | شغّل، واقفل الزرار وهو شغال |

> الـ key في invalidate لازم يكون **بداية** الـ key اللي في useQuery بالظبط، حرف بحرف.`,
          lines: [
            R`component زرار بيمسح منتج، و [[id]] جاي prop. الـ mutation (أي تعديل على السيرفر) عايشة جوه الزرار نفسه.`,
            R`[[useQueryClient]] بيرجّع نفس الكاش اللي اتحط في [[QueryClientProvider]]. محتاجينه عشان بعد المسح نقول للكاش إن list المنتجات بقت قديمة.`,
            R`[[useMutation]] للتعديلات (POST و PUT و DELETE). عكس [[useQuery]]، مش بتشتغل لوحدها أول ما الـ component يترسم: بتستنى لحد ما تنادي [[mutate]].`,
            R`[[mutationFn]] الدالة اللي بتعمل التعديل نفسه، و [[async]] عشان بترجّع Promise. لما ترمي error الـ mutation بتبقى فاشلة.`,
            R`طلب [[DELETE]] على المنتج ده. والـ [[id]] جاي من الـ props عن طريق الـ closure، فمش محتاجين نبعته لـ [[mutate]].`,
            R`[[fetch]] مبيرميش على 4xx و 5xx، فبنرمي بإيدنا. من غير السطر ده، المسح الفاشل هيتحسب نجاح و [[onSuccess]] هيشتغل.`,
            R`قفلة [[mutationFn]].`,
            R`بعد النجاح: [[invalidateQueries]] بيعلّم كل query الـ key بتاعها بيبدأ بـ [[['products']]] إنها stale، واللي معروض منهم على الشاشة بيتجاب تاني فورًا، فالمنتج الممسوح يختفي من الـ list. ولأن الـ arrow بترجّع الـ Promise، الـ mutation بتفضل [[isPending]] لحد ما الـ refetch يخلص.`,
            R`بعد الفشل: بنعرض رسالة الخطأ ([[toast]] هنا أي دالة إشعارات عندك). [[err]] هو الـ error اللي رميناه في [[mutationFn]].`,
            R`قفلة إعدادات [[useMutation]].`,
            R`الضغطة بتنادي [[remove.mutate()]] اللي بتشغّل [[mutationFn]]. و [[onClick={() => remove.mutate()}]] بـ arrow عشان النداء يحصل وقت الضغط مش وقت الرسم. و [[isPending]] بـ [[true]] طول ما الطلب شغال: بيقفل الزرار فمفيش مسح مرتين، ويغيّر النص لـ «Deleting...». وكل تغيير في حالة الـ mutation بيعمل re-render للزرار.`,
            R`قفلة [[DeleteButton]].`,
          ],
          sol: R`لما تمسح: [[DELETE /api/products/3]] وبعده على طول [[GET /api/products?page=1]] لوحده، والمنتج يختفي من القايمة. الـ invalidate بيعلّم كل query مفتاحها بيبدأ بـ [[['products']]] إنها stale، واللي معروض منهم بيتجاب من جديد.

بـ [[['product']]] هتلاقي الـ DELETE بس، والمنتج يفضل ظاهر لحد ما تعمل refresh. المطابقة بالـ prefix عنصر عنصر، و [[product]] مش نفس [[products]]. عشان كده الفرق بيعمل query key factory، فالمفاتيح تيجي من مكان واحد بدل ما تتكتب بإيدك.`
        },
        {
          cmd: "optimistic update",
          title: "حدّث الشاشة قبل ما السيرفر يرد، وارجع لو فشل",
          desc: R`التحديث المتفائل: بتعدّل الكاش على طول كأن الطلب نجح، فالمستخدم يشوف النتيجة من غير ما يستنى. لو السيرفر رفض، بترجّع النسخة القديمة اللي حفظتها. مناسب لحاجات غالبًا بتنجح: like، و checkbox، وترتيب بالسحب.

في TanStack Query بتعمله في [[onMutate]]: تلغي أي جلب شغال، وتحفظ القديم، وتكتب الجديد. و [[onError]] يرجّع القديم، و [[onSettled]] يعمل invalidate عشان تتأكد إنك متطابق مع السيرفر.`,
          example: R`const queryClient = useQueryClient()
const toggleDone = useMutation({
  mutationFn: (todo: Todo) => api.patch($__bt/todos/$__{todo.id}$__bt, { done: !todo.done }),
  onMutate: async (todo) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] })
    const previous = queryClient.getQueryData<Todo[]>(['todos'])
    queryClient.setQueryData<Todo[]>(['todos'], old =>
      old?.map(t => (t.id === todo.id ? { ...t, done: !t.done } : t)))
    return { previous }
  },
  onError: (_err, _todo, result) => queryClient.setQueryData(['todos'], result?.previous),
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
})`,
          try: R`خلي الـ API يرفض كل مرة تالتة، واعمل throttling على Slow 3G. دوس checkbox: هيتعلّم على طول، وفي المرة الفاشلة هيرجع لوحده بعد ثانية.`,
          flag: "script",
          deep: {
            why: "انتظار السيرفر عشان checkbox يتعلّم بيخلي التطبيق يحسس إنه بطيء، حتى لو الطلب ٣٠٠ms. أغلب التعديلات دي بتنجح، فمنطقي تعرض النتيجة على طول وتتعامل مع الفشل النادر.",
            how: R`[[cancelQueries]] الأول: لو فيه refetch شغال لـ todos، ممكن يرجع بعد ما كتبت النسخة المتفائلة ويكتب فوقها بالبيانات القديمة من السيرفر. الإلغاء بيمنع ده.

[[getQueryData]] بتاخد snapshot من اللي في الكاش، و [[setQueryData]] بتكتب النسخة الجديدة (بنفس قواعد الـ immutable updates)، وكل component بيستخدم ['todos'] بيتحدث على طول.

اللي بترجّعه من onMutate بيوصل لـ onSuccess و onError كـ argument تالت، ولـ onSettled كـ argument رابع (بعد data و error و variables)، وفي الـ docs الجديدة اسمه onMutateResult. وفي v5 الجديدة كل callback بياخد كمان argument أخير فيه [[client]]، فتقدر تستخدمه بدل useQueryClient.

[[onSettled]] بيعمل invalidate في الحالتين: لو نجح، السيرفر ممكن حسب حاجات تانية (updatedAt مثلًا)، ولو فشل تتأكد إن الكاش رجع مظبوط.

فيه طريقة أبسط لما النتيجة بتظهر في مكان واحد بس: متلمسش الكاش، واعرض [[mutation.variables]] وانت [[isPending]] (عنصر جديد باهت مثلًا). ولو فشل، الـ variables لسه موجودة تعرض جنبها «حاول تاني».

وفي React 19 فيه [[useOptimistic]] بنفس الفكرة للـ Actions (درس form actions في المستوى التالت).

وفي مشروع حقيقي، ترتيب المنتجات بالسحب (dnd-kit) كان بيعمل الفكرة دي بإيده: [[arrayMove]] على الـ state، وبعدين يبعت الترتيب الجديد، ولو فشل يرجّع الـ list القديمة. الفكرة صح، والفرق إن مع Query الكاش واحد لكل الصفحات.`,
            when: "تعديلات صغيرة غالبًا بتنجح وتأثيرها واضح: like، و toggle، وإعادة ترتيب، ومسح عنصر من list. مش للدفع ولا أي حاجة لو فشلت المستخدم لازم يعرف بوضوح.",
            mistakes: R`مفيش rollback فالشاشة بتفضل تكدب بعد الفشل. ومفيش cancelQueries فالنسخة المتفائلة بتتمسح. وتحديث متفائل لحاجات السيرفر بيحسبها (السعر بعد الخصم) فالرقم يتغير مرتين. ومفيش onSettled فالكاش ممكن يفضل مختلف عن السيرفر.`
          },
          teach: R`## الفكرة: اكتب في الكاش الأول، واسأل السيرفر بعدين

[[toggleDone]] mutation بتقلب [[done]] بتاعة todo. بدل ما تستنى السيرفر، [[onMutate]] بيكتب النتيجة في الكاش على طول، فالـ checkbox يتعلّم في نفس اللحظة. لو السيرفر رفض، [[onError]] يرجّع النسخة القديمة.

اتشغّل في Vite + React 19.3 + TanStack Query 5.104 في Chrome headless: list فيها checkbox لكل todo بتقرا [[useQuery({ queryKey: ['todos'] })]]، و [[api.patch]] بيبعت PATCH لسيرفر تجريبي بيرد بعد ثانية وبيرفض كل طلب تالت (زي الـ solCode بس بطلب حقيقي، عشان الـ GET يرجّع اللي اتحفظ فعلًا).

---

## ١. [[mutationFn]]: الطلب الحقيقي

~~~text Todos.tsx
mutationFn: (todo: Todo) => api.patch($__bt/todos/$__{todo.id}$__bt, { done: !todo.done }),
~~~

بتاخد الـ todo اللي اتداس عليه (هو اللي هيتبعت في [[mutate(t)]])، وتبعت [[PATCH]] بالقيمة المقلوبة. PATCH يعني «عدّل حقول معينة بس»، و [[!todo.done]] عكس القيمة الحالية.

## ٢. [[onMutate]]: قبل ما الطلب يطلع

~~~text Todos.tsx
onMutate: async (todo) => {
  await queryClient.cancelQueries({ queryKey: ['todos'] })
  const previous = queryClient.getQueryData<Todo[]>(['todos'])
  queryClient.setQueryData<Todo[]>(['todos'], old =>
    old?.map(t => (t.id === todo.id ? { ...t, done: !t.done } : t)))
  return { previous }
},
~~~

بتاخد نفس الـ variables بتاعة [[mutationFn]]. وهي [[async]] عشان فيها [[await]].

### خطوة ١: [[cancelQueries]]

لو فيه GET شغال دلوقتي لـ todos (refetch في الخلفية)، هيرجع بالبيانات **القديمة** بعد ما نكتب التعديل، ويكتب فوقه. [[cancelQueries]] بيقول للكاش «تجاهل نتيجة أي جلب شغال للـ key ده». وفيه [[await]] لأنها بترجع promise.

### خطوة ٢: [[getQueryData]]

بتقرا اللي في الكاش دلوقتي من غير طلب. [[<Todo[]>]] بيقول لـ TypeScript نوعه. ده الـ snapshot اللي هنرجع له لو فشلنا.

### خطوة ٣: [[setQueryData]]

بتكتب في الكاش. التاني دالة بتاخد القيمة القديمة [[old]] وترجّع الجديدة، وأي component بيقرا [[['todos']]] بيعيد الرسم على طول.

من جوه لبرة:

- [[{ ...t, done: !t.done }]]: object جديد فيه كل حقول [[t]] ([[...]] اسمها spread)، و [[done]] مقلوبة.
- [[t.id === todo.id ? جديد : t]]: لو ده العنصر اللي اتداس عليه خد النسخة الجديدة، غير كده سيبه زي ما هو.
- [[old?.map(...)]]: اعمل array جديدة بالشكل ده. و [[?.]] لو [[old]] لسه [[undefined]] (الكاش فاضي) يرجّع undefined من غير error.

ليه نسخة جديدة ومش [[t.done = true]]؟ نفس قاعدة الـ immutable updates: React بتعرف إن حاجة اتغيرت لما المرجع يتغير.

### خطوة ٤: [[return { previous }]]

[[{ previous }]] اختصار [[{ previous: previous }]]. اللي [[onMutate]] بترجّعه المكتبة بتشيله وتدّيه للـ callbacks اللي بعده.

## ٣. [[onError]]: رجّع القديم

~~~text Todos.tsx
onError: (_err, _todo, result) => queryClient.setQueryData(['todos'], result?.previous),
~~~

بتاخد: الـ error، والـ variables (الـ todo)، واللي [[onMutate]] رجّعه (سميناه [[result]]). الـ [[_]] في أول الاسم عُرف معناه «مش هستخدمه»، ومحتاجينه بس عشان نوصل للتالت بالترتيب. و [[result?.previous]] بـ [[?.]] لأن لو [[onMutate]] نفسها وقعت، مش هيبقى فيه result.

## ٤. [[onSettled]]: في الحالتين

~~~text Todos.tsx
onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
~~~

settled يعني «خلص»، نجح أو فشل. بتجيب النسخة الحقيقية من السيرفر عشان الكاش يتطابق معاه في الآخر.

---

## ٥. اللي حصل لما اتشغّل: ٣ ضغطات

~~~text Network و الشاشة
 1131ms >> ضغطة ١
 1167ms >> PATCH /api/todos/1
 1213ms [x] Learn Query          ← بعد ٣٠ms، قبل الرد
 2182ms << 200 PATCH
 2183ms >> GET /api/todos         ← onSettled
 2685ms [x] Learn Query
 2687ms >> ضغطة ٢
 2732ms [ ] Learn Query          ← فورًا
 3713ms << 200 PATCH
 4199ms >> ضغطة ٣
 4244ms [x] Learn Query          ← فورًا برضه
 5216ms << 500 PATCH              ← السيرفر رفض
 5216ms >> GET /api/todos         ← onSettled
 5307ms [ ] Learn Query          ← onError رجّعها
~~~

- كل ضغطة الشاشة اتغيرت بعد ٣٠ms، والرد جه بعد ثانية.
- التالتة: [[500]]، و [[onError]] رجّع [[previous]] فالـ checkbox اتشال تاني، و [[onSettled]] جاب القايمة من السيرفر واتأكد إنها [[done: false]].

## ٦. ليه [[cancelQueries]]؟ التجربة من غيرها

خلّينا الـ GET ياخد ٥٠٠ms، ودوسنا «refresh» (invalidate) وبعده بـ ١٠٠ms دوسنا الـ checkbox، يعني الـ GET القديم لسه في السكة:

~~~text مع cancelQueries
 1458ms >> GET /api/todos     (refresh)
 1574ms >> click checkbox
 1821ms [x] Learn Query
 1964ms << 200 GET             ← نتيجته اتجاهلت
 2040ms [x] Learn Query
 2616ms << 200 PATCH
 3130ms << 200 GET             (onSettled)
 3302ms [x] Learn Query
~~~

~~~text من غير cancelQueries
 1468ms >> GET /api/todos     (refresh)
 1572ms >> click checkbox
 1811ms [x] Learn Query
 1985ms << 200 GET             ← كتب القديم فوق التعديل
 2030ms [ ] Learn Query        ← اتشال لوحده!
 2608ms << 200 PATCH
 3120ms << 200 GET             (onSettled)
 3317ms [x] Learn Query        ← رجع اتعلّم
~~~

من غيرها الـ checkbox اتعلّم، واتشال، واتعلّم تاني في ثانية ونص، والمستخدم مش فاهم حاجة. لاحظ إن الـ GET وصل في الحالتين في Network: [[cancelQueries]] بتخلي الكاش يتجاهل النتيجة (ولو الـ queryFn بتستخدم [[signal]] بتلغي الطلب نفسه كمان).

---

## الخلاصة

| الـ callback | إمتى | بيعمل إيه |
|---|---|---|
| [[onMutate]] | قبل الطلب | الغي الجلب الشغال، احفظ القديم، اكتب الجديد، رجّع القديم |
| [[mutationFn]] | الطلب نفسه | PATCH للسيرفر |
| [[onError]] | لو فشل | رجّع اللي [[onMutate]] حفظته |
| [[onSettled]] | في الحالتين | invalidate عشان تتطابق مع السيرفر |

> الترتيب في [[onMutate]] مهم: cancel، ثم get، ثم set، ثم return.`,
          lines: [
            R`بناخد الكاش عشان هنقرا ونكتب فيه بإيدنا قبل ما السيرفر يرد.`,
            R`mutation بتقلب حالة [[done]] بتاعة todo. الفكرة إن الشاشة تتغير فورًا، والطلب يكمّل في الخلفية.`,
            R`الطلب الحقيقي للسيرفر: PATCH بالقيمة المعكوسة. و [[todo]] هو اللي هيتبعت لـ [[toggleDone.mutate(todo)]].`,
            R`[[onMutate]] بتتنادى **قبل** [[mutationFn]] مباشرة وبنفس الـ [[todo]]. هنا بنعدّل الكاش، وأي حاجة بترجعها بتوصل لـ [[onError]] و [[onSettled]] بعدين.`,
            R`بنلغي أي طلب جلب شغال لـ [[todos]] دلوقتي. لو سبناه، ممكن يرجع بالنسخة القديمة من السيرفر بعد ما عدّلنا الكاش، ويكتب فوق التعديل فالـ checkbox يرجع لوحده. و [[await]] عشان الإلغاء يخلص قبل ما نكمّل.`,
            R`بنحفظ نسخة من الـ list زي ما هي دلوقتي، عشان لو الطلب فشل نرجّعها. [[getQueryData]] بيقرا من الكاش بس، من غير أي طلب.`,
            R`[[setQueryData]] بيكتب في الكاش مباشرة، وكل component بيستخدم [[['todos']]] بيعمل re-render فورًا بالقيمة الجديدة. الدالة بتاخد القيمة القديمة ([[old]]) وترجّع الجديدة.`,
            R`بنرجّع array **جديدة**: العنصر ده بس نسخة فيها [[done]] مقلوبة، والباقي زي ما هو. و [[?.]] عشان لو الكاش لسه فاضي ([[old]] بـ [[undefined]]) منرميش error. التعديل المباشر على [[old]] مش هيخلي الشاشة تتحدّث.`,
            R`بنرجّع النسخة القديمة جوه object، وده بيوصل كـ argument تالت لـ [[onError]] (ورابع لـ [[onSettled]]).`,
            R`قفلة [[onMutate]].`,
            R`لو الطلب فشل: بنكتب النسخة المحفوظة في الكاش تاني، فالـ checkbox يرجع لحالته قبل الضغطة. [[result]] هو اللي [[onMutate]] رجّعته، و [[_err]] و [[_todo]] الـ [[_]] في أولهم معناها إننا مش محتاجينهم.`,
            R`[[onSettled]] بتتنادى بعد النجاح أو الفشل. بنعمل [[invalidate]] عشان نجيب النسخة الحقيقية من السيرفر، فلو السيرفر غيّر حاجة تانية (زي تاريخ التعديل) أو التخمين بتاعنا كان غلط، الكاش يتصلّح.`,
            R`قفلة [[useMutation]].`,
          ],
          sol: R`أول ضغطتين: الـ checkbox بيتعلّم (أو يتشال) فورًا وبيفضل كده. التالتة: بيتغير فورًا برضه، ولما الطلب يفشل بعد ثانية [[onError]] بيرجّع [[previous]] فيرجع لحالته القديمة، وبعدين [[onSettled]] بيجيب القايمة من السيرفر عشان يتأكد.

لو الـ checkbox رجع للقديمة وبعدين اتعلّم تاني لوحده، غالبًا نسيت [[cancelQueries]] فـ refetch قديم رجع فوق التعديل المتفائل. ولو مرجعش خالص بعد الفشل، يبقى onMutate مش بيرجّع [[{ previous }]] أو onError بيقرا اسم غلط.`,
          solCode: R`let calls = 0
const api = {
  async patch(url: string, body: { done: boolean }) {
    await new Promise(r => setTimeout(r, 1000))
    if (++calls % 3 === 0) throw new Error('Server rejected ' + url)
    return body
  },
}`
        },
        {
          cmd: "enabled و useQueries",
          title: "query مستنية نتيجة query تانية، وعدد queries متغير",
          desc: R`الـ dependent query: لو الطلب التاني محتاج حاجة من رد الأول (المنتج وبعدين الفئة بتاعته)، خلي التاني [[enabled: categoryId !== undefined]]. كده مش هيشتغل لحد ما القيمة توصل، وبعدها يشتغل لوحده.

و [[useQueries]] لما عدد الـ queries نفسه متغير (قارن بين ٢ أو ٥ منتجات حسب اختيار المستخدم): مينفعش تنادي [[useQuery]] جوه loop لأن الـ hooks لازم تتنادى بنفس العدد كل render، فبتدّيله array من الـ options، و [[combine]] يجمع النتايج في شكل واحد.`,
          example: R`import { useQuery, useQueries } from '@tanstack/react-query'

export function ProductWithCategory({ id }: { id: number }) {
  const product = useQuery(productQueries.detail(id))
  const categoryId = product.data?.categoryId
  const category = useQuery({
    queryKey: ['categories', categoryId],
    queryFn: () => api.getCategory(categoryId!),
    enabled: categoryId !== undefined,
  })
  return <p>{product.data?.name ?? '...'} in {category.data?.name ?? '...'}</p>
}
export function Compare({ ids }: { ids: number[] }) {
  const { products, pending } = useQueries({
    queries: ids.map(id => productQueries.detail(id)),
    combine: results => ({
      products: results.flatMap(r => (r.data ? [r.data] : [])),
      pending: results.some(r => r.isPending),
    }),
  })
  if (pending) return <p>Loading...</p>
  return <p>{products.map(p => p.name).join(' vs ')}</p>
}`,
          try: R`ارسم [[ProductWithCategory]] وافتح Network: هتشوف طلب المنتج وبعده طلب الفئة، مش مع بعض. شيل [[enabled]] وشوف طلب [[/api/categories/undefined]]. بعدين ارسم [[Compare]] بـ [[[1, 2, 3]]] واتأكد إن التلات طلبات طالعين مع بعض (مش ورا بعض)، ولو الـ 1 كان في الكاش من صفحة تانية مبيتطلبش.`,
          flag: "script",
          deep: {
            why: R`بيانات كتير مترابطة: المستخدم وبعدين الطلبات بتاعته، والطلب وبعدين عنوان الشحن. والقوايم المتغيرة (مقارنة منتجات، و dashboard فيه widgets المستخدم بيختارها) محتاجة عدد queries يتغير. لو عملت ده بـ effect و fetch بإيدك، هتكتب loading لكل واحد وتنسى الكاش.`,
            how: R`[[enabled: false]] بيخلي الـ query في حالة [[isPending]] و [[fetchStatus: 'idle']]: مستنية ومش بتجيب. أول ما القيمة تبقى true بتشتغل. خد بالك إن [[isPending]] بيفضل true طول ما هي disabled، عشان كده [[isLoading]] (يعني pending و fetching مع بعض) أدق لو عايز spinner بس وقت التحميل الفعلي. وبديل أنضف في TypeScript: [[queryFn: categoryId === undefined ? skipToken : () => api.getCategory(categoryId)]]، و [[skipToken]] بيعمل نفس شغل enabled ومن غير الـ [[!]].

الـ dependent queries معناها waterfall: الطلب التاني مبيبدأش غير لما الأول يخلص. أحيانًا ده ضروري، بس لو تقدر تخلي الـ API يرجّع الفئة مع المنتج، أو الفرونت يعرف الـ categoryId من الـ URL، اعمل كده.

[[useQueries]] بيعمل observer لكل عنصر، وكل واحد ليه entry في الكاش بالـ key بتاعه، فنفس المنتج اللي في صفحة تانية مبيتطلبش تاني. والطلبات بتطلع بالتوازي. و [[combine]] بيتنادى مع كل تغيير ويرجّع الشكل اللي انت عايزه، ونتيجته بتتثبت (structural sharing) فمبتعملش object جديد لو مفيش حاجة اتغيرت.`,
            when: R`enabled: query معتمدة على رد query تانية، أو على اختيار المستخدم (بحث مبيبدأش غير بعد ٣ حروف)، أو على تسجيل الدخول. useQueries: أي عدد queries بيتحدد وقت التشغيل.`,
            mistakes: R`[[ids.map(id => useQuery(...))]]: عدد الـ hooks بيتغير مع الـ ids، و React هتقع أو تخلط الـ state. و [[enabled: !!categoryId]] والـ id ممكن يبقى [[0]] فعلًا، فمبتشتغلش أبدًا. و categoryId مش في الـ key فكل المنتجات بتشوف نفس الفئة من الكاش. و spinner على [[isPending]] لـ query disabled، فيفضل يلف للأبد لو الشرط عمره ما اتحقق.`
          },
          teach: R`## الفكرة: query تستنى، وعدد queries بيتغير

المثال component اتنين:

- [[ProductWithCategory]]: بيجيب المنتج، ومن رده ياخد [[categoryId]]، وبعدها بس يجيب الفئة.
- [[Compare]]: بياخد array ids ويجيب كل المنتجات دي مع بعض، مهما كان عددها.

اتشغّل في Vite + React 19.3 + TanStack Query 5.104 في Chrome headless، والـ API بيرد بعد ٣٠٠ms. و [[productQueries.detail]] هو نفسه بتاع درس query key factory (فيه [[staleTime: 60_000]])، و [[api.getCategory]] بيجيب [[/api/categories/:id]].

---

## ١. المنتج الأول

~~~text ProductWithCategory.tsx
const product = useQuery(productQueries.detail(id))
const categoryId = product.data?.categoryId
~~~

مفكّكناش النتيجة هنا، سبناها object اسمه [[product]] عشان فيه اتنين queries في نفس الـ component. و [[product.data?.categoryId]]: لو [[data]] لسه undefined، [[?.]] بيرجّع undefined بدل ما يرمي error. يعني [[categoryId]] نوعه [[number | undefined]].

## ٢. الفئة، مستنية

~~~text ProductWithCategory.tsx
const category = useQuery({
  queryKey: ['categories', categoryId],
  queryFn: () => api.getCategory(categoryId!),
  enabled: categoryId !== undefined,
})
~~~

- [[categoryId]] في الـ key: كل فئة ليها كاش لوحدها. ولما يتغير من undefined لـ 10، ده key جديد.
- [[categoryId!]]: الـ [[!]] بعد الاسم بتقول لـ TypeScript «مش undefined». آمنة لأن الـ queryFn مش هتشتغل غير لما [[enabled]] تبقى true.
- [[enabled: categoryId !== undefined]]: boolean. طول ما هو false الـ query موجودة بس مبتجيبش. ومكتوب [[!== undefined]] مش [[!!categoryId]] عشان لو الـ id = [[0]]، [[!!0]] = false والـ query عمرها ما هتشتغل.

## ٣. العرض

~~~text ProductWithCategory.tsx
return <p>{product.data?.name ?? '...'} in {category.data?.name ?? '...'}</p>
~~~

[[أ ?? ب]]: لو [[أ]] null أو undefined خد [[ب]]. فكل حتة بتعرض «...» لحد ما بياناتها توصل.

---

## ٤. اللي حصل: [[enabled]] موجودة

بنقرا [[status/fetchStatus]] بتاع query الفئة كل ٢٥٠ms:

~~~text Network و الشاشة
  263ms >> GET /api/products/3
  288ms ... in ...        category: pending/idle
  572ms << 200 GET /api/products/3
  575ms >> GET /api/categories/10
  816ms Lamp in ...       category: pending/fetching
 1082ms Lamp in Kitchen   category: success/idle
~~~

| status / fetchStatus | معناها |
|---|---|
| [[pending/idle]] | مفيش data، ومش بتجيب: مستنية [[enabled]] |
| [[pending/fetching]] | مفيش data، وبتجيب دلوقتي |
| [[success/idle]] | الـ data وصلت، ومفيش طلب شغال |

[[status]] بيقول «فيه data ولا لأ»، و [[fetchStatus]] بيقول «فيه طلب شغال ولا لأ». و [[isPending]] = [[status === 'pending']]، عشان كده هي true وهي [[idle]]: لو حطيت spinner عليها لـ query شرطها عمره ما اتحقق، هيلف للأبد. [[isLoading]] = pending **و** fetching مع بعض.

والطلبين ورا بعض: الفئة بدأت بعد ٣ms من رد المنتج. ده waterfall، وهو هنا لازم لأن الـ id جاي من الرد.

### من غير [[enabled]]

~~~text Network
  208ms >> GET /api/products/3
  209ms >> GET /api/categories/undefined
  512ms << 404 GET /api/categories/undefined
  515ms >> GET /api/categories/10
~~~

الطلبين طلعوا مع بعض، والتاني بـ [[undefined]] في الـ URL ورجع 404. وبعدين لما الـ id وصل الـ key اتغير فطلع الطلب الصح. شغّال في الآخر، بس فيه طلب زبالة و error في الـ console.

### بـ [[skipToken]] (الـ solCode)

~~~text ProductWithCategory.tsx
queryFn: categoryId === undefined ? skipToken : () => api.getCategory(categoryId),
~~~

[[skipToken]] قيمة خاصة من المكتبة: لما تحطها مكان الـ queryFn، الـ query بتتوقف زي [[enabled: false]]. والفرق إن TypeScript جوه الفرع التاني عارف إن [[categoryId]] رقم (اتأكدنا فوقه إنه مش undefined)، فمش محتاج [[!]]. النتيجة في Network زي [[enabled]] بالظبط: [[pending/idle]]، وبعدين طلب الفئة بعد المنتج.

---

## ٥. [[useQueries]] و [[combine]]

~~~text Compare.tsx
const { products, pending } = useQueries({
  queries: ids.map(id => productQueries.detail(id)),
  combine: results => ({
    products: results.flatMap(r => (r.data ? [r.data] : [])),
    pending: results.some(r => r.isPending),
  }),
})
~~~

- [[queries]]: array options. [[ids.map(...)]] بتعمل options لكل id. ده hook **واحد** مهما كان العدد، فقاعدة «نفس عدد الـ hooks كل render» متكسرتش.
- [[combine]]: بتاخد array النتايج (واحدة لكل query، زي اللي useQuery بيرجّعه) وترجّع الشكل اللي انت عايزه. واللي بترجّعه هو اللي [[useQueries]] بيرجّعه.
- [[r.data ? [r.data] : []]] جوه [[flatMap]]: اللي وصل يبقى array فيها عنصر، واللي لسه يبقى array فاضية، و [[flatMap]] تفردهم. النتيجة المنتجات اللي وصلت بس، من غير undefined.
- [[results.some(r => r.isPending)]]: [[true]] لو **أي** واحدة لسه.

~~~text Compare.tsx
if (pending) return <p>Loading...</p>
return <p>{products.map(p => p.name).join(' vs ')}</p>
~~~

[[join(' vs ')]] بيلزق الأسامي بالنص ده بينهم.

## ٦. اللي حصل: Compare

الصفحة الأول عرضت منتج ١ (فدخل الكاش)، وبعدين بدّلناها بـ [[<Compare ids={[1, 2, 3]} />]]، وبعدين زوّدنا ٤:

~~~text Network و الشاشة
  224ms >> GET /api/products/1          (الصفحة الأولى)
 1125ms Mug in Kitchen
 1168ms >> compare [1,2,3]
 1191ms >> GET /api/products/2
 1192ms >> GET /api/products/3
 1194ms Loading...
 1705ms Mug vs Pen vs Lamp
 1709ms >> ids [1,2,3,4]
 1721ms >> GET /api/products/4
 2230ms Mug vs Pen vs Lamp vs Desk
~~~

- مفيش طلب لمنتج ١: كان في الكاش وجوه الـ [[staleTime]]. كل عنصر في [[useQueries]] ليه entry بالـ key بتاعه، نفس اللي useQuery العادي بيستخدمه.
- ٢ و ٣ طلعوا في نفس الملي ثانية تقريبًا: بالتوازي مش ورا بعض.
- لما الـ array كبرت، طلب واحد للجديد بس.

---

## الخلاصة

| المشكلة | الحل |
|---|---|
| query محتاجة قيمة لسه موجتش | [[enabled: x !== undefined]] أو [[skipToken]] |
| spinner لـ query ممكن تبقى disabled | [[isLoading]] مش [[isPending]] |
| عدد queries بيتحدد وقت التشغيل | [[useQueries({ queries: [...] })]] |
| عايز النتايج في شكل واحد | [[combine]] |

> متناديش [[useQuery]] جوه [[map]] أو [[if]]: عدد الـ hooks لازم يفضل ثابت.`,
          lines: [
            R`[[useQuery]] لـ query واحدة، و [[useQueries]] لعدد queries مش معروف غير وقت التشغيل. الاتنين من [[@tanstack/react-query]].`,
            R`component بيعرض منتج والفئة بتاعته، والفئة مش معروفة غير بعد ما المنتج يوصل (طلبين معتمدين على بعض).`,
            R`بنجيب المنتج بنفس الـ options بتاعة صفحة التفاصيل ([[productQueries.detail]])، فلو كان في الكاش هيطلع فورًا.`,
            R`الـ [[categoryId]] من رد المنتج. أول render [[product.data]] بتبقى [[undefined]]، فالـ [[?.]] بيخلي [[categoryId]] بـ [[undefined]] بدل ما يرمي error.`,
            R`query الفئة: مكتوبة كاملة هنا بدل helper، عشان نوضّح [[enabled]].`,
            R`الـ [[categoryId]] جوه الـ key، فلما يتغير من [[undefined]] لرقم، ده key جديد والطلب يبدأ.`,
            R`دالة الجلب. الـ [[!]] بتقول لـ TypeScript إن [[categoryId]] مش [[undefined]]، وده آمن هنا لأن الدالة مش هتتنادى غير لما [[enabled]] تبقى [[true]].`,
            R`[[enabled]] بتوقف الـ query لحد ما الشرط يبقى [[true]]: طول ما [[categoryId]] مجاش، مفيش طلب وحالتها [[pending]] و [[idle]]. أول ما يوصل، الـ re-render بيخلي [[enabled]] بـ [[true]] والطلب يبدأ لوحده. واستخدمنا [[!== undefined]] بدل [[!!categoryId]] عشان الفئة رقم [[0]] متتعاملش كـ «مفيش».`,
            R`قفلة إعدادات query الفئة.`,
            R`بنعرض اللي وصل من الاتنين، و [[?? '...']] بتعرض نقط مكان أي حاجة لسه مجتش. كل query بتعمل re-render لما توصل، فالاسمين بيظهروا على مرحلتين.`,
            R`قفلة [[ProductWithCategory]].`,
            R`component بيقارن عدد منتجات بيتحدد وقت التشغيل ([[ids]] ممكن تبقى 2 أو 5). مينفعش تنادي [[useQuery]] جوه loop، لأن عدد الـ hooks لازم يفضل ثابت بين الـ renders.`,
            R`[[useQueries]] hook واحد بيشغّل أي عدد queries بالتوازي، وعدد الـ hooks في الـ component بيفضل واحد مهما [[ids]] اتغيرت.`,
            R`query لكل [[id]] بنفس [[productQueries.detail]]، فنفس الـ key بتاع صفحة التفاصيل: المنتجات اللي اتفتحت قبل كده بتطلع من الكاش، واللي هيتجاب هنا هيبقى جاهز لما تفتح صفحته.`,
            R`[[combine]] بتاخد array النتايج وترجّع الشكل اللي الـ component محتاجه بدل array نتايج خام. والـ component بيعمل re-render لما ناتجها يتغير.`,
            R`المنتجات اللي وصلت بس: [[flatMap]] بترجّع [[[r.data]]] للي وصل و [[[]]] للي لسه، فالـ [[undefined]] ميدخلش في الـ list.`,
            R`[[pending]] بـ [[true]] لو لسه فيه أي واحدة مجتش، عشان نعرض Loading لحد ما الكل يوصل.`,
            R`قفلة الـ object وقفلة [[combine]].`,
            R`قفلة إعدادات [[useQueries]].`,
            R`لسه فيه منتج بيتحمّل: رسالة تحميل بدل مقارنة ناقصة.`,
            R`كله وصل: الأسماء متوصّلة بـ « vs » زي [[Mug vs Cap]].`,
            R`قفلة [[Compare]].`,
          ],
          sol: R`في Network طلب [[/api/products/3]] الأول، ولما يرجع يطلع [[/api/categories/10]]، والنص بيبقى «P3 in ...» وبعدين «P3 in Kitchen». من غير [[enabled]] هتلاقي طلب [[/api/categories/undefined]] في الأول (غالبًا 404) وبعده الطلب الصح.

الـ Compare: التلات طلبات بيبدأوا في نفس اللحظة في الـ waterfall بتاع Network. ولو فتحت صفحة المنتج 1 قبلها، مش هتلاقي طلب ليه (لو لسه جوه الـ staleTime).`,
          solCode: R`<ProductWithCategory id={3} />
<Compare ids={[1, 2, 3]} />
// نفس الشرط بـ skipToken بدل enabled:
import { skipToken } from '@tanstack/react-query'
useQuery({
  queryKey: ['categories', categoryId],
  queryFn: categoryId === undefined ? skipToken : () => api.getCategory(categoryId),
})`
        },
        {
          cmd: "useInfiniteQuery",
          title: "infinite scroll و «حمّل أكتر» بـ cursor",
          desc: R`[[useInfiniteQuery]] بيحفظ كل الصفحات اللي اتحمّلت في entry واحد في الكاش ([[data.pages]])، وبيدّيك [[fetchNextPage]] و [[hasNextPage]]. انت بتقوله إزاي يعرف الصفحة الجاية من آخر رد: [[getNextPageParam: last => last.nextCursor]]، ولو رجّعت [[null]] أو [[undefined]] يبقى مفيش أكتر.

الـ cursor (آخر id شفته) أحسن من [[page=3]] للـ feeds: لو عناصر جديدة اتضافت فوق وانت بتقلّب، الصفحات بالرقم بتتزحلق وتشوف نفس العنصر مرتين. شرح الـ cursor في الـ API نفسه في تاب «بناء مشروع كامل».`,
          example: R`import { useInfiniteQuery, infiniteQueryOptions } from '@tanstack/react-query'

type Page = { items: Product[]; nextCursor: number | null }
export const feedQuery = () => infiniteQueryOptions({
  queryKey: ['products', 'feed'],
  queryFn: ({ pageParam, signal }) => getJSON<Page>($__bt/api/feed?cursor=$__{pageParam}&limit=20$__bt, signal),
  initialPageParam: 0,
  getNextPageParam: last => last.nextCursor,
})
export function Feed() {
  const { data, error, isPending, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(feedQuery())
  if (isPending) return <p>Loading...</p>
  if (error) return <p role="alert">{error.message}</p>
  const items = data.pages.flatMap(p => p.items)
  return (
    <>
      <ul>{items.map(p => <li key={p.id}>{p.name}</li>)}</ul>
      {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? 'Loading more...' : 'Load more'}
        </button>
      )}
    </>
  )
}`,
          try: R`اعمل API (أو handler في MSW) بيرجّع ٥ عناصر على صفحات من ٢، و [[nextCursor]] بيبقى [[null]] في الآخر. دوس «Load more» لحد ما الزرار يختفي، وشوف الطلبات في Network. بعدين خلي الزرار يتدايس لوحده لما يظهر على الشاشة بـ IntersectionObserver.`,
          flag: "script",
          deep: {
            why: R`الـ feeds والتعليقات وسجل الطلبات بتتعرض كـ list بتكبر مع الـ scroll. لو عملتها بـ [[useQuery]] و state فيها array بتضيف عليها، هتكتب منطق الدمج، والـ loading لكل صفحة، ومنع الطلب المكرر، وهتضيع كل ده لو المستخدم خرج ورجع. useInfiniteQuery بيعمل ده ويكاش الصفحات كلها.`,
            how: R`أول مرة بينادي [[queryFn({ pageParam: initialPageParam })]]. لما تنادي [[fetchNextPage()]]، بيحسب [[getNextPageParam(lastPage, allPages)]] ويجيب الصفحة دي ويضيفها لـ [[data.pages]]، ولو فيه طلب شغال بالفعل مبيبعتش تاني. و [[hasNextPage]] بتبقى false لما getNextPageParam ترجّع null أو undefined.

الـ refetch (رجعت للتاب والبيانات stale، أو invalidate) بيعيد جلب الصفحات كلها بالترتيب من الأول، عشان الـ cursors ممكن تكون اتغيرت. لو المستخدم حمّل ٣٠ صفحة، ده ٣٠ طلب، و [[maxPages: 5]] بيحدد كام صفحة تتحفظ.

[[signal]] جوه الـ queryFn بيلغي الطلب لو الـ query اتلغت (component اتشال، أو cancelQueries). و [[infiniteQueryOptions]] زي [[queryOptions]] بالظبط بس للنوع ده، عشان تستخدم نفس التعريف في hook وفي [[queryClient.infiniteQuery]] للـ prefetch.

الـ infinite scroll الأوتوماتيك: عنصر فاضي في آخر الـ list، و IntersectionObserver (أو hook زي [[useInView]] من react-intersection-observer) بينادي [[fetchNextPage()]] لما يظهر، بشرط [[hasNextPage && !isFetchingNextPage]]. ولو الـ list هتوصل آلاف العناصر، اجمعها مع TanStack Virtual (المستوى التالت).`,
            when: R`Feeds، وتعليقات، وإشعارات، و «حمّل أكتر» في أي list بتكبر. للجداول اللي فيها «صفحة ٣ من ١٠» وأرقام صفحات، [[useQuery]] بـ [[page]] في الـ key و [[placeholderData: keepPreviousData]] أنسب.`,
            mistakes: R`[[initialPageParam]] ناقص (إجباري في v5). و getNextPageParam بيرجّع [[0]] أو [['']] كـ cursor أخير وانت فاكره «مفيش»: الـ falsy مش كفاية، لازم null أو undefined بالظبط. و [[data.pages.map]] من غير flat فتلاقي array جوه array. و IntersectionObserver بينادي fetchNextPage في loop لأن العنصر لسه ظاهر بعد ما الصفحة وصلت وهي صغيرة. وتنسى إن الـ refetch بيجيب كل الصفحات، فالـ list الطويلة جدًا بتعمل طلبات كتير لما المستخدم يرجع للتاب.`
          },
          teach: R`## الفكرة: entry واحد في الكاش، جواه array صفحات

[[Feed]] بيعرض list منتجات وزرار «Load more». كل ضغطة بتجيب صفحة كمان وتضيفها تحت. الـ API بيرجّع مع كل صفحة [[nextCursor]]: المكان اللي الصفحة الجاية تبدأ منه، أو [[null]] لو خلصت.

اتشغّل في Vite + React 19.3 + TanStack Query 5.104 في Chrome headless، على API فيه ٥ عناصر (Item A لـ Item E)، وغيّرنا [[limit=20]] لـ [[limit=2]] زي الـ try عشان نشوف أكتر من صفحة. و [[getJSON]] في المثال دالة صغيرة لازم تعملها: [[fetch(url, { signal })]] وبعدها [[res.ok]] و [[res.json()]] زي درس useQuery.

---

## ١. شكل الصفحة

~~~text feed.ts
type Page = { items: Product[]; nextCursor: number | null }
~~~

كل رد من السيرفر: عناصر الصفحة، و cursor للي بعدها. [[number | null]] يعني «رقم أو null».

## ٢. [[infiniteQueryOptions({...})]]

~~~text feed.ts
export const feedQuery = () => infiniteQueryOptions({
  queryKey: ['products', 'feed'],
  queryFn: ({ pageParam, signal }) => getJSON<Page>($__bt/api/feed?cursor=$__{pageParam}&limit=20$__bt, signal),
  initialPageParam: 0,
  getNextPageParam: last => last.nextCursor,
})
~~~

زي [[queryOptions]] بس للـ infinite query: بتجمع التعريف في مكان واحد وتربط الأنواع.

| الخانة | معناها |
|---|---|
| [[queryKey]] | key **واحد** لكل الصفحات، مش key لكل صفحة |
| [[queryFn]] | بتجيب صفحة واحدة. بتاخد object، فكّينا منه [[pageParam]] و [[signal]] |
| [[initialPageParam: 0]] | الـ [[pageParam]] بتاع أول صفحة. إجباري في v5 |
| [[getNextPageParam]] | بتاخد آخر صفحة وصلت وترجّع [[pageParam]] الجاية. [[null]] أو [[undefined]] = مفيش أكتر |

- [[pageParam]]: الـ cursor بتاع الصفحة دي. أول مرة [[0]]، وبعدين اللي [[getNextPageParam]] رجّعه.
- [[signal]]: [[AbortSignal]]، إشارة بتقول للـ [[fetch]] «اتلغيت، اقفل الطلب». المكتبة بتشغّلها لو الـ component اتشال والطلب لسه شغال.
- [[getJSON<Page>]]: الـ [[<Page>]] نوع الرد.
- [[last => last.nextCursor]]: آخر صفحة فيها الـ cursor الجاي جاهز من السيرفر.

## ٣. الـ hook

~~~text Feed.tsx
const { data, error, isPending, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(feedQuery())
~~~

| الاسم | معناه |
|---|---|
| [[data.pages]] | array، كل عنصر فيها رد صفحة واحدة ([[Page]]) |
| [[fetchNextPage()]] | هات الصفحة الجاية |
| [[hasNextPage]] | [[getNextPageParam]] رجّعت قيمة مش null؟ |
| [[isFetchingNextPage]] | فيه صفحة جاية بتتحمّل دلوقتي |
| [[isPending]] و [[error]] | زي useQuery، للصفحة الأولى |

## ٤. العرض

~~~text Feed.tsx
const items = data.pages.flatMap(p => p.items)
~~~

[[data.pages]] شكلها [[[{ items: [A, B] }, { items: [C, D] }]]]. [[flatMap]] بتاخد [[items]] من كل صفحة وتفردهم في array واحدة [[[A, B, C, D]]]. لو استخدمت [[map]] بس، كانت هتطلع array جوه array.

~~~text Feed.tsx
{hasNextPage && (
  <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
    {isFetchingNextPage ? 'Loading more...' : 'Load more'}
  </button>
)}
~~~

- [[شرط && (JSX)]]: لو الشرط false، React مبترسمش حاجة. فالزرار يختفي لما الصفحات تخلص.
- [[<>...</>]] حوالين الـ list والزرار: Fragment، بيجمع أكتر من عنصر من غير ما يزوّد [[div]].

---

## ٥. اللي حصل لما اتشغّل

~~~text Network و الشاشة
  232ms >> GET /api/feed?cursor=0&limit=2
  233ms >> GET /api/feed?cursor=0&limit=2
  234ms xx FAILED /api/feed?cursor=0&limit=2 net::ERR_ABORTED
  535ms << 200 GET /api/feed?cursor=0&limit=2
  972ms الشاشة: A, B [Load more]
 1017ms >> click
 1079ms >> GET /api/feed?cursor=2&limit=2
 1142ms الشاشة: A, B [Loading more...] (disabled)
 1561ms الشاشة: A, B, C, D [Load more]
 1567ms >> click
 1577ms >> GET /api/feed?cursor=4&limit=2
 2045ms الشاشة: A, B, C, D, E        ← الزرار اختفى
~~~

~~~text data.pages.map(p => p.nextCursor)
[2,4,null]
~~~

- أول طلب طلع مرتين واتلغى واحد ([[ERR_ABORTED]]): ده [[<StrictMode>]] في التطوير بيركّب الـ component ويشيله ويركّبه، و [[signal]] لغى الطلب الأول. بعد الـ build هتلاقي طلب واحد.
- الـ cursors [[0]] ثم [[2]] ثم [[4]]، وآخر صفحة فيها عنصر واحد و [[nextCursor: null]]، فـ [[hasNextPage]] بقت false.
- القديم فضل معروض وهو بيحمّل: [[isPending]] متغيرتش، اللي اتغير [[isFetchingNextPage]] بس.

## ٦. الـ solCode: الـ scroll بيحمّل لوحده

### [[LoadMoreSentinel]]

~~~text LoadMoreSentinel.tsx
const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onVisible() }, { rootMargin: '200px' })
observer.observe(el)
return () => observer.disconnect()
~~~

- [[IntersectionObserver]]: API في المتصفح بيقولك إمتى عنصر دخل الشاشة أو خرج منها. بياخد دالة بتتنادى بـ array تغييرات، و [[([entry])]] بتاخد أول واحد.
- [[entry.isIntersecting]]: العنصر ظاهر دلوقتي.
- [[rootMargin: '200px']]: اعتبره ظاهر قبل ما يوصل بـ ٢٠٠ بكسل، فالتحميل يبدأ بدري.
- [[observe(el)]] ابدأ راقب، و [[disconnect()]] في الـ cleanup وقّف.
- [[if (!el || !enabled) return]]: لو مفيش أكتر أو فيه صفحة بتحمّل، متراقبش. ده اللي بيمنع الـ loop.
- الـ [[div]] فاضي في آخر الـ list، و [[aria-hidden]] بيخبيه عن قارئ الشاشة.

حطيناه بدل الزرار بـ [[enabled={hasNextPage && !isFetchingNextPage}]]:

~~~text Network
  535ms << 200 GET cursor=0
  947ms >> GET /api/feed?cursor=2&limit=2
 1254ms >> GET /api/feed?cursor=4&limit=2
 1716ms الشاشة: A, B, C, D, E
~~~

مفيش ضغطات: الصفحة صغيرة فالـ div فضل ظاهر، وكل مرة صفحة توصل [[enabled]] ترجع true والـ observer يتعمل من جديد ويحمّل اللي بعدها، لحد [[null]]. ولاحظ إن كل طلب بدأ **بعد** ما اللي قبله خلص، بفضل [[!isFetchingNextPage]].

### الـ MSW handler

اتشغّل في Node بـ [[setupServer]] من [[msw/node]] بنفس الـ ٥ عناصر:

~~~text الناتج
cursor=0 {"items":[{"id":1,"name":"Item A"},{"id":2,"name":"Item B"}],"nextCursor":2}
cursor=2 {"items":[{"id":3,"name":"Item C"},{"id":4,"name":"Item D"}],"nextCursor":4}
cursor=4 {"items":[{"id":5,"name":"Item E"}],"nextCursor":null}
~~~

- [[url.searchParams.get('cursor')]]: قيمة [[?cursor=]] كنص، و [[Number(...)]] بيحوّلها رقم.
- [[all.slice(cursor, cursor + limit)]]: العناصر من [[cursor]] لحد قبل [[cursor + limit]].
- [[cursor + limit < all.length ? cursor + limit : null]]: لو فيه عناصر بعد كده رجّع مكانها، غير كده [[null]].

---

## الخلاصة

| useQuery | useInfiniteQuery |
|---|---|
| [[data]] = الرد | [[data.pages]] = array ردود |
| key لكل صفحة | key واحد لكل الصفحات |
| مفيش pageParam | [[initialPageParam]] و [[getNextPageParam]] إجباريين |
| [[refetch]] بس | [[fetchNextPage]] و [[hasNextPage]] و [[isFetchingNextPage]] |

> آخر صفحة لازم ترجّع [[null]] أو [[undefined]] بالظبط، و [[flatMap]] قبل العرض.`,
          lines: [
            R`[[useInfiniteQuery]] زي [[useQuery]] بس بيشيل صفحات كتير تحت key واحد ويعرف يجيب اللي بعدها، و [[infiniteQueryOptions]] بيعرّف الـ options دي مرة واحدة بنوعها، زي [[queryOptions]].`,
            R`شكل رد صفحة واحدة من الـ API: العناصر، و [[nextCursor]] اللي بنطلب بيه الصفحة اللي بعدها، أو [[null]] لو مفيش أكتر.`,
            R`بنعرّف الـ query في دالة مستقلة عشان نستخدمها في الـ component وفي أي prefetch بنفس الإعدادات بالظبط.`,
            R`key **واحد** لكل الصفحات: الصفحات كلها بتتحفظ جوه نفس الكاش في [[data.pages]]، مش key لكل صفحة زي [[useQuery]].`,
            R`بتجيب صفحة واحدة. بتاخد object، فكّينا منه [[pageParam]] (الـ cursor بتاع الصفحة دي) و [[signal]] اللي TanStack Query بيلغي بيه الطلب لو الـ component اتشال أو الـ query اتلغت. و [[getJSON]] دالة مساعدة بتعمل [[fetch]] وتقرا الـ JSON.`,
            R`الـ [[pageParam]] بتاع أول صفحة. ده إجباري في v5، وهو اللي بيتبعت لـ [[queryFn]] في أول طلب ([[cursor=0]]).`,
            R`بعد ما كل صفحة توصل، الدالة دي بتاخد آخر صفحة وترجّع الـ [[pageParam]] بتاع الجاية. لو رجّعت [[null]] أو [[undefined]]، [[hasNextPage]] بتبقى [[false]] والزرار يختفي.`,
            R`قفلة [[infiniteQueryOptions]].`,
            R`الـ component اللي بيعرض الـ feed.`,
            R`من الـ hook: [[data]] فيها كل الصفحات، و [[error]] و [[isPending]] للصفحة الأولى، و [[fetchNextPage]] تجيب الجاية، و [[hasNextPage]] فيه أكتر ولا لأ، و [[isFetchingNextPage]] صفحة جاية بتتحمّل دلوقتي. وكل ما صفحة توصل الـ component بيعمل re-render.`,
            R`أول صفحة لسه مجتش، ومفيش أي [[data]]. لما بنحمّل صفحات بعدها [[isPending]] بتفضل [[false]] والعناصر القديمة بتفضل ظاهرة.`,
            R`الطلب فشل بعد الـ retries: رسالة الخطأ، و [[role="alert"]] لقارئ الشاشة. بعد السطرين دول TypeScript عارف إن [[data]] موجودة.`,
            R`[[data.pages]] array، كل عنصر فيها رد صفحة ([[Page]]). [[flatMap]] بتلم الـ [[items]] بتاعة كل الصفحات في list واحدة نرسمها.`,
            R`بداية الـ JSX، بين قوسين لأنه أكتر من سطر.`,
            R`Fragment ([[<>]]) عشان نرجّع الـ list والزرار مع بعض من غير div زيادة في الصفحة.`,
            R`بنرسم كل العناصر من كل الصفحات. [[key={p.id}]] ثابت لكل منتج، فلما صفحة جديدة تتضاف React بيضيف العناصر الجديدة بس ومبيعيدش بناء القديمة.`,
            R`الزرار يظهر بس لو [[hasNextPage]] بـ [[true]]، يعني [[getNextPageParam]] رجّعت cursor. الـ [[&&]] بترجّع [[false]] لو مفيش، و React مبيرسمش [[false]].`,
            R`الضغطة بتنادي [[fetchNextPage()]] اللي بتطلب الصفحة بالـ cursor الجاي وتضيفها في آخر [[data.pages]]. و [[disabled={isFetchingNextPage}]] بيقفل الزرار وهي بتتحمّل، فالضغطتين ورا بعض ميطلبوش نفس الصفحة مرتين. والـ arrow عشان [[onClick={fetchNextPage}]] كانت هتبعت الـ event نفسه كـ argument.`,
            R`نص الزرار بيتغير حسب الحالة، فالمستخدم يعرف إن فيه حاجة بتتحمّل.`,
            R`قفلة الـ [[button]]، والنص اللي فوق هو اللي جواه.`,
            R`قفلة الأقواس والـ [[{}]] بتاعة الشرط [[hasNextPage &&]].`,
            R`قفلة الـ Fragment اللي لامم الـ list والزرار.`,
            R`قفلة القوس اللي اتفتح بعد [[return]].`,
            R`قفلة [[Feed]].`,
          ],
          sol: R`مع ٥ عناصر وصفحات من ٢: أول تحميل عنصرين، وبعدين ٤، وبعدين ٥ والزرار يختفي. الطلبات في Network تلاتة بالترتيب: [[cursor=0]] ثم [[cursor=2]] ثم [[cursor=4]].

الـ IntersectionObserver الصح بيشترط [[hasNextPage && !isFetchingNextPage]] قبل ما ينادي، وبيتقفل في الـ cleanup. لو شفت طلبات كتير ورا بعض لنفس الـ cursor أو loop، الشرط ناقص. ولو الزرار مش بيختفي أبدًا، الـ API بيرجّع [[nextCursor: 0]] أو رقم بدل [[null]].`,
          solCode: R`import { useEffect, useRef } from 'react'

function LoadMoreSentinel({ onVisible, enabled }: { onVisible: () => void; enabled: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onVisible() }, { rootMargin: '200px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [onVisible, enabled])
  return <div ref={ref} aria-hidden="true" />
}
// جوه Feed بدل الزرار:
// <LoadMoreSentinel enabled={hasNextPage && !isFetchingNextPage} onVisible={() => fetchNextPage()} />

// MSW handler للتجربة:
http.get('/api/feed', ({ request }) => {
  const url = new URL(request.url)
  const cursor = Number(url.searchParams.get('cursor')), limit = Number(url.searchParams.get('limit'))
  const items = all.slice(cursor, cursor + limit)
  return HttpResponse.json({ items, nextCursor: cursor + limit < all.length ? cursor + limit : null })
})`
        },
        {
          cmd: "useSuspenseQuery",
          title: "خلي Suspense و ErrorBoundary يمسكوا الـ loading والـ error",
          desc: R`[[useSuspenseQuery]] زي [[useQuery]] بس [[data]] مضمونة: مفيش [[isPending]] ولا [[undefined]]. لو البيانات لسه مجتش، الـ component بيعمل suspend وأقرب [[<Suspense fallback>]] فوقه يعرض الـ skeleton، ولو الطلب فشل الخطأ بيترمي لأقرب ErrorBoundary.

كده الـ component بيكتب الحالة الناجحة بس، والـ loading والـ error بيتحددوا مرة واحدة في الـ layout. و [[useSuspenseQueries]] و [[useSuspenseInfiniteQuery]] بنفس الفكرة.`,
          example: R`import { Suspense } from 'react'
import { useSuspenseQuery, QueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'

function ProductTitle({ id }: { id: number }) {
  const { data } = useSuspenseQuery(productQueries.detail(id))
  return <h1>{data.name}</h1>
}
export function ProductPage({ id }: { id: number }) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary onReset={reset} fallbackRender={({ resetErrorBoundary }) => <button onClick={resetErrorBoundary}>Try again</button>}>
          <Suspense fallback={<TitleSkeleton />}>
            <ProductTitle id={id} />
          </Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  )
}`,
          try: R`ارسم [[ProductPage]] وخلي الـ API ياخد ثانية: هتشوف الـ skeleton. خليه يرجّع 500: هتشوف زرار Try again (بعد الـ retries، فخلي [[retry: false]] وانت بتجرّب). بعدين حط اتنين [[ProductTitle]] بـ ids مختلفة جوه نفس الـ Suspense وشوف في Network الطلبين طالعين مع بعض ولا ورا بعض.`,
          flag: "script",
          deep: {
            why: R`كل component بـ useQuery بيبدأ بـ [[if (isPending)]] و [[if (error)]]، والـ TypeScript بيخليك تكتب [[data?.]] في كل حتة. ولما صفحة فيها ٥ أجزاء كل واحد بيجيب بياناته، بتشوف ٥ spinners بيظهروا ويختفوا في أوقات مختلفة. Suspense بيخليك تقرر «الجزء ده كله يستنى مع بعض ويعرض skeleton واحد».`,
            how: R`لما الـ data مش في الكاش، [[useSuspenseQuery]] بيرمي promise. React بتمسكها، وتدوّر على أقرب Suspense فوق وتعرض الـ fallback، ولما الـ promise تخلص ترسم تاني والـ data موجودة. ولو فشل، بيرمي الـ error وقت الرسم فالـ ErrorBoundary يمسكه (مش زي useQuery اللي بيرجّعه كقيمة).

[[QueryErrorResetBoundary]] بيدّيك [[reset]] بتصفّر حالة الخطأ في الـ queries اللي تحتها، فلما المستخدم يدوس Try again الـ query تتجاب من جديد بدل ما ترمي نفس الخطأ القديم من الكاش على طول.

خد بالك من الـ waterfall: لو فيه اتنين [[useSuspenseQuery]] في نفس الـ component، الأول بيعمل suspend فالتاني مبيتناداش أصلًا لحد ما الأول يخلص، يعني ورا بعض. الحل [[useSuspenseQueries]] للاتنين مع بعض، أو components منفصلة جنب بعض (React 19 بيبدأ الأخوات مع بعض)، أو prefetch قبلها. و [[enabled]] مش موجود هنا لأن data لازم تبقى موجودة، فالـ query المعتمدة على تانية بتتكتب في component ابن.

وفي Next.js App Router ده مع HydrationBoundary (الدرس الجاي) بيخلي الـ component ياخد البيانات من الـ prefetch بتاع السيرفر من غير suspend خالص.`,
            when: R`صفحات وأجزاء عايز الـ loading بتاعها يتحكم فيه من الـ layout، ولما تستخدم Suspense بالفعل (lazy routes أو Next.js streaming). لـ component صغير لوحده، useQuery العادي أبسط.`,
            mistakes: R`Suspense واحد فوق الصفحة كلها، فأي query بطيئة تخفي كل حاجة. واتنين useSuspenseQuery ورا بعض في نفس الـ component والمستخدم مستني الاتنين بالتتابع. و ErrorBoundary من غير QueryErrorResetBoundary فـ Try again مبيعملش حاجة. وتستخدم [[throwOnError]] مع useSuspenseQuery: هو أصلًا بيرمي. ونسيان إن الـ retries بتحصل قبل ما الـ boundary يشوف الخطأ، فالـ skeleton يفضل ٧ ثواني تقريبًا.`
          },
          teach: R`## الفكرة: الـ component يكتب النجاح بس، والأب يقرر الباقي

[[ProductTitle]] بيعرض اسم منتج بـ [[useSuspenseQuery]]، ومفيهوش ولا [[if]]: لو البيانات لسه، الـ component «بيستنى» (suspend) و [[<Suspense>]] فوقه يعرض الـ skeleton. ولو فشل، [[ErrorBoundary]] فوقه يعرض «Try again». و [[ProductPage]] هو اللي بيرتّب الطبقات دي.

اتشغّل في Vite + React 19.3 + TanStack Query 5.104 + react-error-boundary 6.1 في Chrome headless. الـ API بيرد بعد ثانية، والـ QueryClient فيه [[retry: false]] زي الـ try عشان الخطأ يظهر على طول. و [[TitleSkeleton]] component بسيط بيعرض «loading title...».

---

## ١. الـ imports

~~~text ProductPage.tsx
import { Suspense } from 'react'
import { useSuspenseQuery, QueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'
~~~

| الاسم | جاي منين | دوره |
|---|---|---|
| [[Suspense]] | React | يعرض [[fallback]] طول ما فيه حاجة تحته مستنية |
| [[useSuspenseQuery]] | TanStack Query | زي useQuery، بس بيستنى بدل ما يرجّع isPending |
| [[QueryErrorResetBoundary]] | TanStack Query | بيدّي دالة [[reset]] بتمسح أخطاء الـ queries اللي تحته |
| [[ErrorBoundary]] | مكتبة react-error-boundary ([[npm i react-error-boundary]]) | يمسك أي error اترمى وقت الرسم تحته |

## ٢. [[ProductTitle]]

~~~text ProductPage.tsx
function ProductTitle({ id }: { id: number }) {
  const { data } = useSuspenseQuery(productQueries.detail(id))
  return <h1>{data.name}</h1>
}
~~~

[[data.name]] من غير [[?.]]: نوع [[data]] هنا [[Product]] مش [[Product | undefined]]، لأن السطر اللي بعد الـ hook مش هيتنفذ غير والبيانات موجودة. وبياخد نفس [[productQueries.detail]] بتاع درس query key factory.

إزاي بيستنى؟ لو مفيش data في الكاش، الـ hook بيبدأ الطلب و**بيرمي** الـ promise بتاعه. React بتمسكها، وتعرض أقرب [[fallback]]، ولما الـ promise تخلص ترسم الـ component من الأول وساعتها الـ data موجودة. ولو الطلب فشل، بيرمي الـ error نفسه، فيوصل لأقرب ErrorBoundary.

## ٣. [[ProductPage]]: الطبقات من برا لجوه

~~~text ProductPage.tsx
<QueryErrorResetBoundary>
  {({ reset }) => (
    <ErrorBoundary onReset={reset} fallbackRender={({ resetErrorBoundary }) => <button onClick={resetErrorBoundary}>Try again</button>}>
      <Suspense fallback={<TitleSkeleton />}>
        <ProductTitle id={id} />
      </Suspense>
    </ErrorBoundary>
  )}
</QueryErrorResetBoundary>
~~~

1. [[QueryErrorResetBoundary]]: الـ children بتوعه **دالة** مش JSX (اسمها render prop). بيناديها ويدّيها [[{ reset }]].
2. [[ErrorBoundary]]:
  - [[fallbackRender]]: دالة بترسم بدل الأولاد لو حصل error. بتاخد [[resetErrorBoundary]]، اللي لما تتنادى الـ boundary يحاول يرسم الأولاد تاني.
  - [[onReset={reset}]]: قبل ما يرسم تاني، نادي [[reset]] بتاعة Query، فالـ query تتجاب من جديد بدل ما ترمي نفس الخطأ المحفوظ.
3. [[Suspense fallback]]: الـ skeleton طول ما [[ProductTitle]] مستني.

الترتيب مهم: الـ ErrorBoundary **برا** الـ Suspense، فيمسك أخطاء أي حاجة جواه.

---

## ٤. اللي حصل لما اتشغّل

### API بطيء (ثانية)

~~~text Network و الشاشة
  487ms >> GET /api/products/3
  468ms → 1467ms  loading title...
 1499ms << 200 GET /api/products/3
 1779ms <h1>Lamp</h1>
~~~

### API بيرجّع 500، وبعدين رجع يشتغل

~~~text Network و الشاشة
  234ms >> GET /api/fail
  442ms << 500
  536ms [error] Error: HTTP 500 ... The above error occurred in the <ProductTitle> component.
 1032ms [Try again]
 1090ms >> الـ API رجع، click Try again
 1144ms >> GET /api/products/3
 1146ms loading title...
 2459ms <h1>Lamp</h1>
~~~

React بتطبع الـ error في الـ console حتى لو boundary مسكه، ده عادي في التطوير. والضغطة عملت طلب جديد، و skeleton، وبعدين العنوان.

### نفس الكلام من غير [[onReset={reset}]]

~~~text Network و الشاشة
 1052ms [Try again]
 1098ms >> click Try again
 1124ms [error] Error: HTTP 500 ...
 1128ms [Try again]
 2449ms [Try again]
~~~

ولا طلب طلع. الـ ErrorBoundary رسم الأولاد تاني، بس الـ query لسه في حالة error في الكاش، فرمت نفس الخطأ القديم على طول. ده ليه [[QueryErrorResetBoundary]] موجود.

---

## ٥. الـ solCode: أخوات ولا ورا بعض؟

~~~text أخوات: <ProductTitle id={1} /> و <ProductTitle id={2} /> جوه نفس الـ Suspense
  277ms >> GET /api/products/1
  288ms >> GET /api/products/2
 1282ms << 200 /1     1297ms << 200 /2
 1563ms <h1>Mug</h1><h1>Pen</h1>
~~~

~~~text TwoTitles: اتنين useSuspenseQuery في نفس الـ component
  287ms >> GET /api/products/1
 1287ms << 200 /1
 1289ms >> GET /api/products/2      ← بدأ بعد ما الأول خلص
 1877ms loading title...            (لسه)
~~~

~~~text useSuspenseQueries({ queries: [detail(1), detail(2)] })
  275ms >> GET /api/products/1
  275ms >> GET /api/products/2
 1557ms <p>Mug / Pen</p>
~~~

- **الأخوات**: React بدأت الاتنين مع بعض، وظهروا مع بعض لأنهم تحت نفس الـ Suspense (ثانية واحدة).
- **[[TwoTitles]]**: أول hook رمى promise، فالسطر التاني متنفذش أصلًا لحد ما الأول خلص. طلبين ورا بعض = ثانيتين. ده الـ waterfall.
- **[[useSuspenseQueries]]**: hook واحد بيبدأ الاتنين، وبيرجّع array نتايج بنفس الترتيب ([[[a, b]]]). ثانية واحدة.

---

## الخلاصة

| useQuery | useSuspenseQuery |
|---|---|
| [[data]] ممكن undefined | [[data]] موجودة دايمًا وقت ما الـ component يترسم، فمفيش [[?.]] |
| [[if (isPending)]] جوه الـ component | [[<Suspense fallback>]] فوقه بيعرض الـ loading بداله |
| [[if (error)]] جوه الـ component | [[ErrorBoundary]] فوقه بيمسك الخطأ، ومعاه [[QueryErrorResetBoundary]] عشان «Try again» يعيد الطلب |
| [[enabled]] موجودة | مفيش [[enabled]]: الـ query لازم تشتغل، فلو الـ id لسه مجاش متحطش الـ component أصلًا |

> اتنين [[useSuspenseQuery]] في نفس الـ component = طلبين ورا بعض. استخدم [[useSuspenseQueries]] أو components أخوات.`,
          lines: [
            R`[[Suspense]] من React: بيعرض [[fallback]] طول ما فيه component تحته «مستني» بيانات، وبيعرض الأولاد أول ما يخلصوا.`,
            R`[[useSuspenseQuery]] زي [[useQuery]] بس بدل ما يرجّع [[isPending]] بيوقّف الرسم ويخلي أقرب [[Suspense]] يعرض الـ loading. و [[QueryErrorResetBoundary]] بيدّي دالة [[reset]] بتمسح أخطاء الـ queries اللي تحته عشان تتطلب تاني.`,
            R`[[ErrorBoundary]] من مكتبة [[react-error-boundary]] (React نفسها مفيهاش component جاهز بالاسم ده): بيمسك أي error اترمى وقت رسم اللي تحته ويعرض بداله الـ fallback.`,
            R`component صغير بيعرض عنوان المنتج بس، وهو اللي هيتوقف لحد ما البيانات توصل.`,
            R`[[data]] هنا مضمونة إنها موجودة: لو لسه مجتش، الـ hook مبيرجعش أصلًا (الـ component بيتوقف و [[Suspense]] يعرض الـ fallback)، ولو الطلب فشل بيرمي الـ error لأقرب [[ErrorBoundary]]. فمفيش [[undefined]] ولا [[isPending]] ولا [[error]] تتعامل معاهم هنا.`,
            R`بنعرض الاسم من غير أي [[if]] ولا [[?.]]: الـ component ده بيكتب الحالة الناجحة بس، والتحميل والخطأ اتنقلوا للي فوقه.`,
            R`قفلة [[ProductTitle]].`,
            R`الصفحة: هنا بنقرر شكل الـ loading والـ error، مش جوه [[ProductTitle]].`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان الـ JSX مكتوب على كذا سطر.`,
            R`[[QueryErrorResetBoundary]] بيلف الجزء ده عشان يدّيله [[reset]] اللي بتصفّر أخطاء الـ queries اللي جواه. من غيره، «Try again» هيرسم الـ component تاني بس الـ query لسه في حالة خطأ فيرمي نفس الـ error فورًا.`,
            R`الأولاد هنا دالة (render prop) بتاخد [[{ reset }]] وترجّع الـ JSX.`,
            R`[[ErrorBoundary]] بيمسك الخطأ ويعرض زرار «Try again» بدل الصفحة. [[resetErrorBoundary]] بيرجّع الـ boundary يرسم الأولاد تاني، و [[onReset={reset}]] بيصفّر الـ queries في نفس اللحظة، فالطلب يتعاد فعلًا.`,
            R`[[Suspense]] جوه الـ [[ErrorBoundary]]: طول ما [[ProductTitle]] مستني، [[TitleSkeleton]] هو اللي بيظهر مكانه بس، وباقي الصفحة طبيعي.`,
            R`الـ component اللي ممكن يتوقف أو يرمي، وبيترسم عادي أول ما البيانات توصل.`,
            R`قفلة [[Suspense]]: اللي جواه بس هو اللي بيتبدّل بالـ skeleton.`,
            R`قفلة [[ErrorBoundary]]: أي error جوه الحدود دي بيظهر مكانه زرار Try again.`,
            R`قفلة الدالة اللي بتاخد [[reset]]، والـ [[{}]] اللي حواليها.`,
            R`قفلة [[QueryErrorResetBoundary]]، اللي بيدّي [[reset]] لكل اللي جواه.`,
            R`قفلة القوس اللي اتفتح بعد [[return]].`,
            R`قفلة [[ProductPage]].`,
          ],
          sol: R`مع API بطيء: الـ skeleton ثانية وبعدين العنوان، ومفيش أي [[if]] للـ loading جوه ProductTitle. مع 500 و [[retry: false]]: زرار Try again على طول، ولو خليت الـ API يرجع يشتغل ودوست، العنوان يظهر. من غير [[onReset={reset}]] هتلاقي الزرار بيعرض نفس الخطأ تاني فورًا.

اتنين ProductTitle جنب بعض جوه نفس الـ Suspense: الطلبين بيطلعوا مع بعض لأنهم components أخوات. لو حطيت الاتنين [[useSuspenseQuery]] في component واحد، هتشوف الطلب التاني بيبدأ بعد ما الأول يخلص (waterfall).`,
          solCode: R`<Suspense fallback={<TitleSkeleton />}>
  <ProductTitle id={1} />
  <ProductTitle id={2} />
</Suspense>

// الـ waterfall اللي تتجنبه:
function TwoTitles() {
  const a = useSuspenseQuery(productQueries.detail(1)) // بيعمل suspend هنا
  const b = useSuspenseQuery(productQueries.detail(2)) // مبيبدأش غير بعد ما الأول يخلص
  return <p>{a.data.name} / {b.data.name}</p>
}
// الحل: useSuspenseQueries({ queries: [productQueries.detail(1), productQueries.detail(2)] })`
        }
      ]
    }
]);
