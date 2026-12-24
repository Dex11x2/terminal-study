// تكملة تاب node: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/node/01.js (شرح حقول الدرس في أوله)
MORE("node", [
    {
      t: "سكربتات التطوير",
      l: 2,
      n: "سيرفر بيعيد نفسه، و TypeScript من غير build، وكذا سيرفر في ترمنال واحد، وموقعك على الموبايل",
      projects: [
        { lvl: 'صغير', t: R`سكربت dev من غير مكتبات`, what: R`مشروع API صغير فيه [[dev: node --watch --env-file-if-exists=.env src/server.js]] و [[start: node src/server.js]]، و [[.env.example]] متسجّل في git و [[.env]] لأ. من درس node --watch --env-file.`, done: R`تعديل [[src/server.js]] أو [[.env]] بيطبع [[Restarting]] والسيرفر بيرجع بالقيمة الجديدة، و [[npm start]] من غير [[.env]] بيشتغل بالقيم الافتراضية.` },
        { lvl: 'صغير', t: R`سكربت إداري بـ TypeScript`, what: R`[[scripts/stats.ts]] بيقرا ملف JSON فيه طلبات ويطبع عددها ومجموعها، بأنواع ([[type Order = {...}]]) ومن غير enum، ويتشغّل بـ [[node scripts/stats.ts]] على Node 24 أو [[npx tsx]] على أي نسخة. من درس npx tsx.`, done: R`[[node scripts/stats.ts orders.json]] بيطبع العدد والمجموع، ولو زوّدت [[enum]] بيقع بـ [[ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]] وبتعرف تشيله.` },
        { lvl: 'متوسط', t: R`باك وفرونت في أمر واحد`, what: R`[[dev]] بيشغّل [[api]] (سيرفر [[node:http]] على 4000) و [[web]] (سيرفر ملفات ثابتة على 5173) بـ [[concurrently -k -n api,web]]، والـ web بيستنى الـ api بـ [[wait-on tcp:127.0.0.1:4000]]. من درس concurrently و wait-on.`, done: R`[[npm run dev]] بيطبع سطور [[[api]]] و [[[web]]] بألوان، والـ web مبيبدأش قبل الـ api، ولو الـ api وقع الاتنين بيقفلوا و exit غير صفر.` },
        { lvl: 'متوسط', t: R`طابع الـ Network URL`, what: R`سكربت [[urls.mjs <port>]] بيطبع زي Vite: [[Local: http://localhost:<port>]] وسطر [[Network:]] لكل كارت IPv4 مش internal من [[os.networkInterfaces()]]، ويتجاهل كروت WSL و Docker الافتراضية لو اسمها فيه [[vEthernet]]. من درس --host و Network URL.`, done: R`السكربت بيطبع عنوان الواي فاي بتاعك، وفتحته من الموبايل على نفس الشبكة وسيرفر سامع على [[0.0.0.0]] (وبعد قاعدة الفايروول لو ويندوز).` },
        { lvl: 'كبير', t: R`مشغّل dev بتاعك (mini nodemon)`, what: R`[[devrun.mjs <file>]] بيشغّل الملف بـ [[spawn(process.execPath, [file])]] ويراقب فولدر [[src]] و [[.env]] بـ [[fs.watch]] (recursive)، ولما ملف يتغيّر يستنى 200ms (debounce) ويقفل الـ child بـ SIGTERM ويستنى يقفل فعلًا وبعدين يشغّله تاني بـ [[--env-file-if-exists]]. بيطبع سبب كل restart، ولو الـ child وقع بيستنى تعديل مش بيعيد على طول (عشان ميعملش loop)، و Ctrl+C بيقفل الاتنين.`, done: R`٥ تعديلات ورا بعض في ثانية بيعملوا restart واحد بس، والـ child القديم بيتقفل قبل الجديد (مفيش EADDRINUSE)، والملف اللي فيه syntax error بيطبع «وقع، مستني تعديل» ومبيعيدش لوحده.`, ext: R`زوّد [[--ignore]] لفولدرات، و [[--legacy]] بيعمل polling بـ [[fs.watchFile]] للحالة اللي أحداث الملفات مش بتوصل فيها (Docker على ويندوز)، وقارن الـ CPU بين الطريقتين.` },
        { lvl: 'فكرة', t: R`بيئة تطوير بأمر واحد لمشروعك`, what: R`خد مشروع حقيقي عندك فيه أكتر من حاجة لازم تشتغل (قاعدة بيانات في Docker، و API، وفرونت، و worker) واعمل [[npm run dev]] واحد بيشغّلهم بالترتيب الصح ويستنى كل واحد يجهز، ويطبع الروابط كلها في الآخر.`, done: R`زميل عمل clone و [[npm ci]] و [[npm run dev]] واشتغل عنده من غير ما يسألك، و Ctrl+C قفل كل حاجة من غير ما يسيب بروسيس شغال.`, ext: R`زوّد [[dev:check]] بيتأكد من البورتات والـ .env قبل ما يبدأ، و [[docker compose]] للخدمات بدل ما تتسطّب على الجهاز.` },
        { lvl: 'كبير', t: R`فاحص بيئة التطوير قبل التشغيل`, what: R`[[predev.mjs]] بيتشغّل في [[predev]] وبيفحص: نسخة Node، و [[.env]] فيه كل مفاتيح [[.env.example]]، والبورتات 4000 و 5173 فاضية (بيحاول [[listen]] ويقفل)، و [[node_modules]] أحدث من [[package-lock.json]] (بالـ mtime). كل فحص بسطر أخضر أو أحمر وسبب وحل، ولو فيه أحمر بيخرج بـ 1 فـ dev ميبدأش.`, done: R`كل حالة من الأربعة بتطلع أحمر لوحدها لما تعملها بالقصد (تمسح مفتاح، تمسك البورت بسيرفر تاني، تعدّل الـ lock)، و dev مبيبدأش، ولما كله سليم dev بيبدأ في أقل من ثانية زيادة.`, ext: R`خليه يقترح الأمر اللي يصلّح ([[npm ci]]، أو البورت اللي فاضي)، وخيار [[--fix]] بينفّذه.` },
      ],
      items: [
        {
          cmd: "node --watch --env-file",
          title: "سيرفر تطوير بيعيد نفسه من غير مكتبات",
          desc: R`زمان سكربت dev كان محتاج nodemon عشان يعيد التشغيل و dotenv عشان يقرا .env. من Node 20 وأحدث الاتنين جوه Node: [[--watch]] و [[--env-file]]. ولمشروع TypeScript، [[tsx watch]] بيعمل نفس الحاجة لملفات .ts.

وفي الإنتاج مفيش watch: بتعمل build بـ tsc وتشغّل الـ JS، والمتغيرات جاية من البيئة مش من ملف.`,
          example: R`"scripts": {
  "dev": "node --watch --env-file=.env src/server.js",
  "dev:ts": "tsx watch src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js",
  "db:seed": "node --env-file=.env prisma/seed.js"
}
# جوه container على ويندوز (أحداث الملفات مش بتوصل)
# nodemon --legacy-watch --watch src --ext js,json src/server.js`,
          try: "حوّل سكربت dev في مشروع بيستخدم nodemon و dotenv لـ [[node --watch --env-file=.env]]، وشيل المكتبتين من package.json، واتأكد إن التعديل بيعيد التشغيل.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[node --watch --env-file=.env app.js]] شغال و [[app.js]] بيطبع [[process.env.MSG]]. لو غيّرت [[MSG]] في [[.env]] من [[one]] لـ [[two]]، السيرفر هيعمل restart؟`, done: R`أيوه: طبع [[Change detected in '...\.env']] (على Node 24) و [[Restarting 'app.js']] و [[MSG = two]]. Node بيراقب ملف الـ env كمان (اتجرّب على 24.22.1 ويندوز و 22.23.3 لينكس).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[node app.js --env-file=.env]] (الـ flag **بعد** اسم الملف) و [[MSG]] طالع [[undefined]]. ليه؟ وجرّب نفس الحاجة بملف مش موجود [[node app.js --env-file=nope.env]].`, done: R`الـ flag بعد اسم الملف بيروح للسكربت في [[process.argv]] ومبيتقريش، فـ [[MSG]] بـ [[undefined]]. والغريب إن الملف المش موجود لسه بيوقّع Node بـ [[nope.env: not found]] و exit 9 (على 24.22.1 و 22.23.3). الحل: الـ flags قبل اسم الملف دايمًا.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** شغّل [[node --watch]] جوه [[docker run]] على ملفات من ويندوز بـ [[-v]] (bind mount)، وعدّل الملف من ويندوز. حصل restart؟ وبعدين جرّب نفس الحاجة والملفات جوه الـ container نفسه.`, done: R`على الـ bind mount من ويندوز مفيش ولا restart (أحداث الملفات مش بتعدّي)، وجوه الـ container الـ restart اشتغل عادي. ده سبب [[--legacy-watch]] في nodemon (polling).` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[node --help]]: إيه الفرق بين [[--watch]] و [[--watch-path]] و [[--watch-preserve-output]]؟ وإيه اللي بيحصل لو استخدمت [[--watch-path=src]] والملف اللي بتشغّله برا [[src]]؟`, done: R`كتبت التلاتة، وجرّبت إن [[--watch-path]] بيراقب الفولدر ده بس بدل الملفات اللي اتعمل لها import، و [[--watch-preserve-output]] بيمنع مسح الشاشة عند الـ restart.` },
          ],
          flag: "script",
          deep: {
            why: "كل مكتبة زيادة في devDependencies نسخة تتحدّث وثغرة محتملة. الحاجتين دول بقوا في Node نفسه، فالسكربت أبسط والمشروع أخف.",
            how: R`[[--watch]] بيراقب الملف اللي شغّلته وكل ملف بيستورده، وأول ما واحد يتغير بيقفل العملية ويشغّلها تاني. و [[--watch-path=src]] لو عايز تراقب فولدر بعينه.

[[--env-file=.env]] بيقرا الملف قبل ما الكود يبدأ ويحط القيم في process.env. لو المتغير موجود في البيئة أصلًا، اللي في البيئة بيكسب. ولو الملف مش موجود، Node بيقف بخطأ، وده سبب إنك متحطوش في start بتاع الإنتاج.

[[tsx]] بيشغّل TypeScript مباشرة: بيشيل الأنواع بـ esbuild وبيشغّل الـ JS، من غير ما يفحص الأنواع خالص (الفحص خطوة لوحدها في الـ CI). و [[tsx watch]] زي node --watch. في الإنتاج: [[tsc]] بيطلّع dist، و [[node dist/index.js]] بيشغّله، أسرع في البداية ومن غير devDependencies.

nodemon لسه ليه مكان: جوه Docker على ويندوز أو WSL مع bind mount، أحداث تغيير الملفات مش بتوصل للـ container، فـ [[--legacy-watch]] (أو [[-L]]) بيخليه يفحص الملفات كل شوية (polling). و [[--ext]] بيحدد الامتدادات.`,
            when: "أي مشروع Node جديد: node --watch للـ JS، و tsx watch للـ TypeScript. و nodemon -L لو الـ watch مش بيحس بالتعديل جوه container.",
            mistakes: "‏--env-file في سكربت start على السيرفر، فالتطبيق بيقع لو .env مش موجود أو بياخد قيم قديمة منه. و tsx في الإنتاج بدل build، فالتشغيل أبطأ ومحتاج devDependencies على السيرفر."
          },
          teach: R`## سكربتات dev من غير nodemon ولا dotenv

المثال حتة من [[scripts]] في package.json، مش أوامر بتتكتب في الترمنال. كل سطر سكربت بتشغّله بـ [[npm run الاسم]]. اتجرّب على ويندوز 11 (Node 24.19) في مشروع [["type": "module"]] فيه [[src/server.js]] و [[src/index.ts]] و [[prisma/seed.js]]، و [[.env]]:

~~~text .env
PORT=3931
DATABASE_URL=postgres://localhost/dev
~~~

---

## ١. [["dev": "node --watch --env-file=.env src/server.js"]]

| الحتة | بتعمل إيه |
|---|---|
| [[--watch]] | أعد التشغيل لما الملف أو حاجة بيستوردها تتغير |
| [[--env-file=.env]] | اقرا [[.env]] في [[process.env]] قبل ما الكود يبدأ |
| [[src/server.js]] | الملف |

~~~text الناتج: npm run dev (وبعدين تعديل في server.js)
> ldev@1.0.0 dev
> node --watch --env-file=.env src/server.js

listening on 3931
Change detected in 'C:\\Users\\ali\\ldev\\src\\server.js'
Restarting 'src/server.js'
listening on 3931
~~~

فتح على 3931 من [[.env]] من غير dotenv، وقام تاني لوحده بعد التعديل من غير nodemon.

---

## ٢. [["dev:ts": "tsx watch src/index.ts"]]

[[tsx]] باكدج (في devDependencies) بتشغّل TypeScript مباشرة، و [[watch]] نفس فكرة [[--watch]]:

~~~text الناتج
> ldev@1.0.0 dev:ts
> tsx watch src/index.ts

ts app on 3000
4:17:15 PM [tsx] change in ./src\index.ts Rerunning...
ts app on 3000
~~~

[[3000]] مش 3931 لأن [[tsx watch]] هنا مش بيقرا [[.env]]. والـ [[:]] في الاسم [[dev:ts]] مجرد عادة لتجميع السكربتات، مالهاش معنى عند npm.

---

## ٣. [["build": "tsc"]]

[[tsc]] بيحوّل [[.ts]] لـ [[.js]] حسب [[tsconfig.json]]. أنا كتبته كده:

~~~text tsconfig.json
{ "compilerOptions": { "module": "nodenext", "target": "esnext", "rootDir": "src", "outDir": "dist", "types": ["node"], "strict": true } }
~~~

- [[rootDir: src]] الكود فين، و [[outDir: dist]] الناتج يروح فين.
- [[types: ["node"]]] حمّل أنواع Node (من [[@types/node]]) عشان [[process]] يبقى معروف.

~~~text الناتج
> ldev@1.0.0 build
> tsc
~~~

مفيش كلام = مفيش أخطاء، وطلع [[dist/index.js]].

> [[tsc --init]] في TypeScript 7 بيعمل ملف فيه [["types": []]]، ومعاه أول build قال [[error TS2591: Cannot find name 'process'. Do you need to install type definitions for node?]] حتى و [[@types/node]] متسطّب. الحل [["types": ["node"]]].

---

## ٤. [["start": "node dist/index.js"]]

~~~text الناتج
> ldev@1.0.0 start
> node dist/index.js

ts app on 3000
~~~

مفيش [[--env-file]] ولا [[--watch]]: القيم في الإنتاج جاية من بيئة السيرفر. [[PORT=8080 npm start]] طبع [[ts app on 8080]].

---

## ٥. [["db:seed": "node --env-file=.env prisma/seed.js"]]

سكربت لمرة واحدة محتاج [[DATABASE_URL]]:

~~~text الناتج
seeding postgres://localhost/dev
~~~

ولما مسحت [[.env]]:

~~~text الناتج
node: .env: not found
~~~

ده السبب إن [[--env-file]] مايتحطش في [[start]]: على السيرفر مفيش [[.env]] غالبًا، والتطبيق هيقف قبل ما يبدأ.

---

## السطرين المتعلّقين: nodemon جوه container

~~~text
nodemon --legacy-watch --watch src --ext js,json src/server.js
~~~

جوه Docker على ويندوز مع bind mount، أحداث تغيير الملفات مش بتوصل للـ container. [[--legacy-watch]] ([[-L]]) بيخلي nodemon يفحص الملفات كل شوية بنفسه (polling)، و [[--watch src]] الفولدر، و [[--ext js,json]] الامتدادات (من الـ docs، ماتجربش هنا).

---

## الخلاصة

| السكربت | على | بيقرا .env؟ | بيعيد نفسه؟ |
|---|---|---|---|
| [[dev]] | جهازك | أيوه | أيوه |
| [[dev:ts]] | جهازك | لأ (هنا) | أيوه |
| [[build]] | CI والسيرفر | | |
| [[start]] | السيرفر | لأ، من البيئة | لأ |
| [[db:seed]] | جهازك | أيوه | |`,
          lines: [
            R`بداية خانة [[scripts]] في [[package.json]]: كل مفتاح جواها اسم بتشغّله بـ [[npm run]]، وقدامه الأمر اللي بيتنفّذ. ده JSON، فالأسامي والأوامر لازم بين علامتين تنصيص مزدوجة، وفاصلة بين كل سطر والتاني ماعدا الأخير.`,
            R`[[npm run dev]] بيشغّل السيرفر بـ [[--watch]] (يعيد التشغيل مع كل حفظ) و [[--env-file=.env]] (يقرا المتغيرات من الملف قبل ما الكود يبدأ). كده مش محتاج nodemon ولا dotenv، بس لازم Node 20.6+ ولو [[.env]] مش موجود السيرفر مش هيقوم.`,
            R`نفس الفكرة لمشروع TypeScript: [[tsx watch]] بيشغّل ملف [[.ts]] مباشرة ويعيد تشغيله مع كل تعديل. [[tsx]] مش بيعمل type check، فالأخطاء في الأنواع مش هتوقفه؛ ده شغل [[tsc]] في سكربت تاني.`,
            R`[[tsc]] هو compiler بتاع TypeScript: بيقرا [[tsconfig.json]] ويطلّع ملفات JS في الفولدر اللي في [[outDir]] (هنا [[dist]])، ولو فيه error في الأنواع بيطبعه ويخرج بفشل، فالـ build يقف قبل ما كود غلط يتنشر.`,
            R`بيشغّل الناتج المبني بـ Node عادي من غير watch ومن غير [[--env-file]]، لأن على السيرفر المتغيرات بتيجي من البيئة نفسها (Docker أو لوحة الاستضافة) مش من ملف في المشروع. لو نسيت [[npm run build]] الأول، [[dist/index.js]] مش هيبقى موجود.`,
            R`سكربت بتشغّله مرة واحدة يدوي ([[npm run db:seed]]) يملا الداتابيز بداتا أولية، ومحتاج [[--env-file]] عشان يلاقي [[DATABASE_URL]]. مفيش فاصلة في آخره لأنه آخر مفتاح، وفاصلة زيادة هنا بتبوّظ الـ JSON كله.`,
            R`قفلة خانة [[scripts]].`,
          ],
          sol: R`الحل: [["dev": "node --watch --env-file=.env src/server.js"]]، و [[npm uninstall nodemon dotenv]]، وتشيل [[import "dotenv/config"]] أو [[require("dotenv").config()]] من أول الكود.

لما تشغّل [[npm run dev]] وتعدّل ملف، هتشوف في الترمنال [[Restarting 'src/server.js']] والسيرفر يقوم تاني. و [[--watch]] بيراقب الملفات اللي السيرفر عملها import بس، فتعديل في README مش هيعمل restart.

لو شلت dotenv والـ متغيرات بقت [[undefined]]: نسيت [[--env-file]] في سكربت تاني زي [[db:seed]] أو [[start]]. وخلي بالك إن [[--watch]] مش بيراقب [[.env]] نفسه في كل النسخ؛ لو غيّرت .env اعمل restart بإيدك أو ضيف [[--watch-path]]. ولو السطر قال [[bad option]]، نسخة Node قديمة (محتاج 20.6+ للـ env-file و 22 عشان الاتنين يبقوا stable).`
        },
        {
          cmd: "npx tsx",
          title: "شغّل ملف TypeScript على طول",
          desc: R`سكربت إداري بـ TypeScript (فحص القاعدة، عمل أدمن، تنضيف داتا) مش محتاج build. [[npx tsx scripts/x.ts]] بيشغّله مباشرة وبيستخدم نفس الأنواع و Prisma client اللي في المشروع.

ولو هتشغّله على السيرفر جوه container، اتأكد إن tsx والسكربت نفسه موجودين في الـ image أصلًا.`,
          example: R`npx tsx scripts/check-db.ts
npx tsx scripts/create-admin.ts --email you@example.com
# في package.json: "db:validate": "tsx scripts/validate-schema.ts"
npm run db:validate
docker compose exec app ls scripts node_modules/.bin/tsx
docker compose exec app npx tsx scripts/run-fix.ts`,
          try: "اكتب scripts/hello.ts فيه type وسطر console.log، وشغّله بـ [[npx tsx]]، وبعدين حط فيه خطأ أنواع واضح ولاحظ إنه برضه بيشتغل.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على Node 24، [[node ok.ts]] والملف فيه [[const a: number = 5]] ودالة بأنواع. هيشتغل من غير tsx؟ وعلى [[node:22-slim]]؟`, done: R`اشتغل على الاتنين وطبع [[hi ts 5]]: Node بيشيل الأنواع لوحده (type stripping) في 24.22.1 و 22.23.3.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[en.ts]] فيه [[enum Color { Red, Green }]]. شغّله بـ [[node en.ts]] واقرا الخطأ، وبعدين بـ [[npx -y tsx@4.23.15 en.ts]].`, done: R`node طلّع [[SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode]]، و tsx طبع [[1]]. الحل مع node: [[const Color = { Red: 0, Green: 1 } as const]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[bad.ts]] فيه [[const n: number = "oops"]]. إيه اللي هيحصل مع [[node bad.ts]] ومع [[tsx]]؟`, done: R`الاتنين طبعوا [[oops]] من غير ولا error: لا node ولا tsx بيفحصوا الأنواع. الفحص بـ [[npx tsc --noEmit]] بس، وده لازم يبقى خطوة في CI.` },
            { lvl: 'تحدي', t: R`**ابني:** [[scripts/import-users.ts]] بيقرا CSV فيه [[name,email]]، ويتأكد من كل سطر (الإيميل فيه [[@]])، ويطبع عدد الصح والغلط، وبيتشغّل بـ [[node]] من غير build. وزوّد [[check:types]] في package.json بـ [[tsc --noEmit]].`, done: R`[[node scripts/import-users.ts users.csv]] بيطبع «٣ صح، ١ غلط (سطر ٤)»، و [[npm run check:types]] بيمسك لو غيّرت نوع حاجة غلط حتى لو التشغيل نفسه عدّى.` },
          ],
          deep: {
            why: "مشروعك TypeScript، والسكربتات الصغيرة عايزة تستورد من الكود نفسه. تكتبها JS تخسر الأنواع، وتعمل لها build كل مرة تعب. tsx بيشغّلها زي ما هي.",
            how: R`tsx بيحوّل الـ TS لـ JS في الذاكرة بـ esbuild ويشغّله بـ Node، وبيفهم ESM و CommonJS والـ paths. مش بيفحص الأنواع، فالسكربت ممكن يشتغل وفيه خطأ أنواع، والفحص شغل tsc.

[[npx tsx]] بيستخدم النسخة اللي في devDependencies. لو مش متسطّبة، npx هيسألك ينزّلها، ومن غير ترمنال تفاعلي (CI أو سكربت) مبيسألش أصلًا: بيفترض yes وينزّل آخر نسخة من النت من غير ما تاخد بالك، أو يفشل لو مفيش نت. عشان كده حطها في devDependencies، والأحسن سكربت في package.json زي [[db:validate]] عشان الفريق كله يشغّله بنفس الشكل.

جوه container الإنتاج: الـ image غالبًا متبنية من غير devDependencies، أو standalone في Next، فلا tsx موجود ولا فولدر scripts. أول أمر docker في المثال بيتأكد قبل ما تعتمد عليه. الحلول: stage منفصلة للأدوات، أو تكتب السكربتات الحرجة .mjs عادية.

[[ts-node]] البديل القديم: أبطأ لأنه بيفحص الأنواع، ومشاكله مع ESM كتير.`,
            when: "سكربتات seed وفحص القاعدة والصيانة في مشروع TypeScript. مش لتشغيل السيرفر في الإنتاج.",
            mistakes: "تفترض إن السكربت شغال عشان tsx مطلعش خطأ، وهو فيه خطأ أنواع. وتكتب في دليل التشغيل «docker compose exec app npx tsx ...» والـ image مفيهاش tsx ولا السكربت، فالأمر بيفشل يوم ما تحتاجه."
          },
          teach: R`## شغّل [[.ts]] من غير build

[[tsx]] بيشيل الأنواع من الملف ويشغّل الـ JS اللي فاضل، من غير ما يفحص الأنواع. اتجرّب على ويندوز 11 (Node 24.19، tsx 4.23 و TypeScript 7.0 في devDependencies)، وجزء الـ container على [[node:22-slim]].

---

## ١. [[npx tsx scripts/check-db.ts]]

[[npx]] بيلاقي [[tsx]] في [[node_modules/.bin]] بتاع المشروع ويشغّله على الملف. جرّبته على ملف أنواعه غلط عن قصد:

~~~text scripts/hello.ts
type User = { name: string; age: number };
const u: User = { name: "Sara", age: "28" };
console.log("hello", u.name, typeof u.age);
~~~

- [[type User = {...}]] شكل الـ object: [[name]] نص و [[age]] رقم.
- [[const u: User]] المتغير ده لازم يطابق الشكل، بس [[age]] نص [["28"]]: غلط.
- [[typeof u.age]] بيطبع النوع الحقيقي وقت التشغيل.

~~~text الناتج: npx tsx scripts/hello.ts
hello Sara string
~~~

و exit 0. tsx شغّله عادي ولا قال حاجة عن الغلطة.

---

## ٢. [[npx tsx scripts/create-admin.ts --email you@example.com]]

اللي بعد اسم الملف بيوصل للسكربت في [[process.argv]]:

~~~text scripts/create-admin.ts
import { parseArgs } from "node:util";
const { values } = parseArgs({ options: { email: { type: "string" } } });
console.log("creating admin:", values.email);
~~~

[[parseArgs]] (جوه Node) بيقرا [[--email قيمة]] ويحطها في [[values.email]]:

~~~text الناتج
creating admin: you@example.com
~~~

---

## ٣. [[npm run db:validate]]

السكربت في package.json: [["db:validate": "tsx scripts/validate-schema.ts"]]. جرّبته على [[hello.ts]]:

~~~text الناتج
> ldev@1.0.0 db:validate
> tsx scripts/hello.ts

hello Sara string
~~~

جوه السكربت مفيش [[npx]] لأن npm بيضيف [[node_modules/.bin]] للـ PATH لوحده. وده أحسن من [[npx tsx]] في دليل التشغيل: لو tsx مش متسطّب، السكربت يقع بوضوح بدل ما [[npx]] ينزّل أي نسخة من النت.

---

## الفحص خطوة لوحدها: [[tsc --noEmit]]

~~~powershell
npx tsc --noEmit --strict scripts/hello.ts
~~~

~~~text الناتج (TypeScript 7، والمشروع فيه tsconfig.json)
error TS5112: tsconfig.json is present but will not be loaded if files are specified on commandline. Use '--ignoreConfig' to skip this error.
~~~

TypeScript 7 بيرفض تديله اسم ملف والمشروع فيه [[tsconfig.json]]. الحل اللي بيقوله:

~~~powershell
npx tsc --noEmit --strict --ignoreConfig scripts/hello.ts
~~~

~~~text الناتج
scripts/hello.ts(2,33): error TS2322: Type 'string' is not assignable to type 'number'.
~~~

[[(2,33)]] سطر ٢ حرف ٣٣، عند [["28"]]. (في فولدر من غير tsconfig الأمر الأولاني بيدّي نفس الـ error على طول.) الأحسن في مشروع حقيقي تضيف [[scripts]] في [[include]] بتاع tsconfig وتشغّل [[npx tsc --noEmit]] من غير أسماء ملفات.

---

## ٤. [[docker compose exec app ls scripts node_modules/.bin/tsx]]

- [[docker compose exec app]] نفّذ أمر جوه container الخدمة [[app]] اللي شغالة.
- [[ls scripts node_modules/.bin/tsx]] الفولدر والأداة موجودين؟

ماعنديش compose شغال هنا، فجرّبت نفس السؤال على container Node فاضي (زي image إنتاج متبنية من غير devDependencies):

~~~text الناتج
ls: cannot access 'scripts': No such file or directory
ls: cannot access 'node_modules/.bin/tsx': No such file or directory
~~~

exit 2. لو ده الناتج، الأمر الأخير هيفشل.

---

## ٥. [[docker compose exec app npx tsx scripts/run-fix.ts]]

بيشغّل السكربت جوه الـ container، فبيوصل لقاعدة البيانات بنفس متغيرات البيئة اللي التطبيق شايفها. بيشتغل بس لو الخطوة ٤ لقت الاتنين.

---

## الخلاصة

| | [[tsx]] | [[tsc --noEmit]] |
|---|---|---|
| بيشغّل الكود | أيوه | لأ |
| بيفحص الأنواع | لأ | أيوه |
| إمتى | سكربتات وتطوير | CI وقبل الـ commit |

> «السكربت اشتغل» مش معناه إن الأنواع صح.`,
          lines: [
            R`بيشغّل ملف [[.ts]] مباشرة بـ tsx: بيترجم TypeScript في الذاكرة ويشغّله بـ Node من غير ما تعمل build ولا تكتب ملفات JS. مناسب لسكربتات صيانة زي فحص الاتصال بالداتابيز، و [[npx]] بيستخدم نسخة tsx اللي في المشروع لو موجودة.`,
            R`أي حاجة بعد اسم الملف بتوصل للسكربت في [[process.argv]] زي أي برنامج Node، فالسكربت يقرا [[--email]] وقيمتها (بـ [[parseArgs]] مثلًا). كده نفس السكربت يشتغل لأي إيميل من غير ما تعدّل الكود.`,
            R`لو السكربت متسجّل في [[package.json]] (مثلًا [[db:validate]] قدامه [[tsx scripts/validate.ts]])، بتشغّله باسمه. أحسن من الأمر الطويل لأن الفريق كله يشغّله بنفس الطريقة، والاسم بيوضح هو بيعمل إيه.`,
            R`[[docker compose exec app]] بيشغّل أمر جوه container الخدمة [[app]] الشغالة، و [[ls]] هنا بيتأكد إن فولدر [[scripts]] وملف [[tsx]] موجودين جواه. مهم لأن صورة الإنتاج غالبًا متبنية بـ [[--omit=dev]] فـ tsx (devDependency) مش موجود فيها، أو فولدر scripts مش متنسخ.`,
            R`بيشغّل السكربت جوه container التطبيق نفسه، فيستخدم نفس متغيرات البيئة والشبكة اللي التطبيق شايفها (زي اسم خدمة الداتابيز). لو شغّلته من جهازك مش هيلاقي [[db]] كاسم host.`,
          ],
          sol: R`[[scripts/hello.ts]] فيه [[type User = { name: string; age: number }]] وسطر بيطبع. [[npx tsx scripts/hello.ts]] بيطبع [[hello Sara]].

بعد ما تحط [[age: "28"]] (نص بدل رقم): [[tsx]] برضه بيشتغل ويطبع [[hello Sara string]] و exit 0. tsx بيشيل الأنواع ويشغّل، مش بيفحصها. نفس الملف مع [[npx tsc --noEmit --strict scripts/hello.ts]] بيقول [[error TS2322: Type 'string' is not assignable to type 'number'.]] (ولو المشروع فيه tsconfig.json، TypeScript 7 بيرفض اسم الملف بـ [[error TS5112]]؛ ضيف [[--ignoreConfig]].)

الدرس: tsx للتشغيل السريع، و [[tsc --noEmit]] في CI أو قبل الـ commit للفحص. والغلط الشائع إنك تعتمد على إن «السكربت اشتغل» كدليل إن الأنواع صح.`,
          solCode: R`// scripts/hello.ts
type User = { name: string; age: number };
const u: User = { name: "Sara", age: "28" };
console.log("hello", u.name, typeof u.age);

// الترمنال
npx tsx scripts/hello.ts
npx tsc --noEmit --strict scripts/hello.ts`
        },
        {
          cmd: "concurrently و wait-on",
          title: "كذا سيرفر في ترمنال واحد وبالترتيب",
          desc: R`الباك إند والفرونت في مشروع واحد، ومش عايز تفتح ترمنالين. [[concurrently]] بيشغّل كذا أمر مع بعض بألوان وأسامي، و [[-k]] بيقفلهم كلهم لو واحد وقف. و [[wait-on]] بيستنى بورت أو URL يفتح قبل ما يشغّل الأمر اللي بعده.

و [[cross-env]] بيحط متغير بيئة بطريقة شغالة على ويندوز ولينكس.`,
          example: R`"scripts": {
  "dev": "concurrently -k -n api,web -c blue,green \"npm:dev:api\" \"npm:dev:web\"",
  "dev:api": "node --watch --env-file=.env api/server.js",
  "dev:web": "wait-on tcp:127.0.0.1:4000 && cross-env VITE_API_URL=http://localhost:4000 vite --strictPort"
}`,
          try: "سطّب [[npm i -D concurrently wait-on cross-env]]، وحط السكربتات دي، وشغّل [[npm run dev]]، وبعدين Ctrl+C مرة واحدة واتأكد إن البورتين اتقفلوا.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[concurrently -k -n api,web]] وفيه api بيخرج بـ [[process.exit(2)]] بعد 800ms و web شغال على طول. إيه آخر ٣ سطور؟ والـ exit code؟`, done: R`[[[api] node api.js exited with code 2]] وبعده [[--> Sending SIGTERM to other processes..]] و [[[web] node web.js exited with code 1]]، و exit 1 (اتجرّب بـ concurrently 10.0.6).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[wait-on -t 1500 tcp:127.0.0.1:4999]] ومفيش حاجة على البورت. إيه اللي هيحصل؟ وليه [[-t]] مهم في CI؟`, done: R`بعد ثانية ونص طلع [[Error: Timed out waiting for: tcp:127.0.0.1:4999]] و exit 1 (wait-on 9.5.1). من غير [[-t]] الـ CI كان هيفضل مستني لحد ما الـ job يتقتل بعد ساعات.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[wait-port.mjs <port> <ms>]] من غير مكتبات: بيحاول [[net.connect]] كل 200ms لحد ما يتصل أو الوقت يخلص، ويخرج بـ 0 أو 1.`, done: R`من غير سيرفر بيخرج بـ 1 بعد الوقت بالظبط تقريبًا، ومع سيرفر بيتشغّل بعد ثانية بيخرج بـ 0 أول ما يفتح.` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه [[cross-env NODE_ENV=production node x.js]] بدل [[NODE_ENV=production node x.js]] في package.json؟ وإيه البديل من غير مكتبة في Node 20+؟`, done: R`كتبت إن [[VAR=x cmd]] صيغة sh ومبتشتغلش في cmd.exe اللي npm بيستخدمه على ويندوز، وإن البديل [[node --env-file]] أو قراءة القيمة جوه الكود.` },
          ],
          flag: "script",
          deep: {
            why: "من غير الأدوات دي: ترمنال للـ API وترمنال للفرونت، والفرونت بيقوم قبل الـ API فأول طلبات بتفشل، ولما تقفل واحد التاني بيفضل ماسك البورت.",
            how: R`[[concurrently]] بيشغّل كل أمر في عملية لوحده وبيجمع الخرج في ترمنال واحد، وقبل كل سطر اسم العملية ([[-n]]) بلون ([[-c]]). و [[npm:dev:api]] اختصار لـ [[npm run dev:api]]، و [[npm:dev:*]] بيشغّل كل السكربتات اللي بتبدأ بـ dev:.

[[-k]] (kill-others): أول ما عملية تخرج، الباقي يتقفل. من غيره لو الـ API وقع بخطأ، الفرونت يفضل شغال وانت فاكر كل حاجة تمام.

[[wait-on]] بيفضل يحاول لحد ما المورد يبقى جاهز: [[tcp:127.0.0.1:4000]] بورت مفتوح، [[http://localhost:4000/health]] رد 2xx، أو ملف اتعمل. وبعدين [[&&]] بتشغّل اللي بعده.

في مشروع حقيقي لتطبيق Electron كان نفس النمط: vite و [[wait-on tcp:5199 && electron .]]، عشان نافذة Electron متفتحش على صفحة فاضية قبل ما Vite يقوم.

[[cross-env]]: سطر [[VITE_API_URL=... vite]] شغال في bash بس، وسكربتات npm على ويندوز بتشتغل بـ cmd. cross-env بيخليها تشتغل في الاتنين.`,
            when: "مشروع فيه أكتر من عملية وقت التطوير: API وفرونت، أو Vite و Electron، أو سيرفر و worker.",
            mistakes: R`[[wait-on tcp:localhost:4000]] وسيرفرك سامع على 127.0.0.1: من Node 17 localhost ممكن يتحل لـ ::1 (IPv6)، فـ wait-on يستنى للأبد. اكتب 127.0.0.1 صريح. وغلطة تانية: Vite لقى البورت مشغول فقام على بورت تاني، والـ wait-on لسه مستني البورت القديم، عشان كده [[--strictPort]] بيخليه يفشل بدل ما يغيّر.`
          },
          teach: R`## ٣ سكربتات بيشتغلوا مع بعض

[[dev]] بيشغّل الاتنين التانيين في نفس الوقت. [[dev:api]] سيرفر Node، و [[dev:web]] بيستنى الـ API يفتح وبعدين يشغّل Vite. اتجرّب على ويندوز 11 (Node 24.19، Vite 8.3) بعد [[npm i -D concurrently wait-on cross-env]]، و [[api/server.js]] سيرفر بيسمع على [[127.0.0.1]] والبورت من [[.env]] ([[PORT=4000]]).

---

## ١. [[dev:api]]

~~~text
"dev:api": "node --watch --env-file=.env api/server.js"
~~~

سيرفر بيعيد نفسه مع كل تعديل ويقرا [[.env]] (درس «node --watch --env-file»).

---

## ٢. [[dev:web]]

~~~text
"dev:web": "wait-on tcp:127.0.0.1:4000 && cross-env VITE_API_URL=http://localhost:4000 vite --strictPort"
~~~

بالترتيب:

| الحتة | بتعمل إيه |
|---|---|
| [[wait-on tcp:127.0.0.1:4000]] | حاول تتصل بالبورت ده كل شوية، ولما يقبل اخرج بنجاح |
| [[&&]] | كمّل بس لو wait-on نجح |
| [[cross-env VITE_API_URL=...]] | حط المتغير ده للأمر اللي بعده، بطريقة شغالة في cmd و sh |
| [[vite]] | سيرفر التطوير |
| [[--strictPort]] | لو 5173 مشغول اقع، متروحش لبورت تاني |

[[tcp:]] = اتصال على البورت. ممكن كمان [[http://localhost:4000/health]] (يستنى رد 2xx) أو اسم ملف.

ليه [[cross-env]]؟ [[VITE_API_URL=... vite]] شكل bash، و npm على ويندوز بيشغّل السكربتات بـ cmd اللي مش فاهمه. و [[VITE_]] في أول الاسم لازمة عشان Vite يعدّي المتغير لكود المتصفح في [[import.meta.env.VITE_API_URL]].

---

## ٣. [[dev]]

~~~text
"dev": "concurrently -k -n api,web -c blue,green \"npm:dev:api\" \"npm:dev:web\""
~~~

| الحتة | معناها |
|---|---|
| [[concurrently]] | شغّل كذا أمر مع بعض في ترمنال واحد |
| [[-k]] | kill-others: لو واحد خرج، اقفل الباقي |
| [[-n api,web]] | الأسامي اللي بتظهر قبل كل سطر |
| [[-c blue,green]] | لون كل اسم |
| [[\"npm:dev:api\"]] | [[npm:]] اختصار [[npm run]]. و [[\"]] علامة تنصيص جوه نص JSON |

### الناتج

~~~text الناتج: npm run dev
> concurrently -k -n api,web -c blue,green "npm:dev:api" "npm:dev:web"

[api] > node --watch --env-file=.env api/server.js
[web] > wait-on tcp:127.0.0.1:4000 && cross-env VITE_API_URL=http://localhost:4000 vite --strictPort
[api] api on 4000
[web]   VITE v8.3.3  ready in 269 ms
[web]   ➜  Local:   http://localhost:5173/
~~~

الاتنين بدأوا مع بعض، بس Vite ماقامش غير بعد [[api on 4000]]. و [[curl 127.0.0.1:4000]] رد [[api ok]].

### القفل

وقفت [[web]] من برا (بـ [[timeout]]، اللي بيبعت SIGTERM):

~~~text الناتج
[web] npm run dev:web exited with code 143
--> Sending SIGTERM to other processes..
[api] npm run dev:api exited with code 143
~~~

[[143]] = 128 + 15، و 15 رقم SIGTERM: يعني «اتقفل بإشارة» مش «وقع بخطأ». وبسبب [[-k]] concurrently قفل [[api]] لوحده، وبعدها [[netstat]] مالقاش حاجة على 4000 ولا 5173. مع Ctrl+C الرقم بيبقى SIGINT بدل 143، والفكرة واحدة.

---

## الخلاصة

| الأداة | المشكلة اللي بتحلها |
|---|---|
| [[concurrently -k]] | ترمنال واحد، وقفلة واحدة للكل |
| [[wait-on]] | الفرونت مايقومش قبل الـ API |
| [[cross-env]] | متغير بيئة في سكربت شغال على ويندوز ولينكس |
| [[--strictPort]] | Vite مايغيّرش البورت من وراك |

> اكتب [[127.0.0.1]] صريح في wait-on: [[localhost]] ممكن يتحل لـ [[::1]] والسيرفر سامع على IPv4 بس.`,
          lines: [
            R`بداية خانة [[scripts]] في [[package.json]]، وجواها تلات سكربتات: واحد بيشغّل الاتنين، وواحد لكل جزء.`,
            R`[[concurrently]] بيشغّل أكتر من أمر في نفس الترمنال. [[-n api,web]] بيحط اسم قدام كل سطر خرج، و [[-c blue,green]] لون لكل اسم، و [[-k]] لو واحد وقع بيقفل التاني بدل ما يفضل شغال لوحده. و [[npm:dev:api]] اختصار لـ [[npm run dev:api]]، والـ [[\"]] لأن علامات التنصيص جوه نص JSON.`,
            R`الـ API بيشتغل بـ [[--watch]] فيعيد نفسه مع كل حفظ، و [[--env-file=.env]] بيقرا الإعدادات. اسمه [[dev:api]] والـ [[:]] مجرد جزء من الاسم بيجمّع السكربتات المرتبطة.`,
            R`[[wait-on tcp:127.0.0.1:4000]] بيستنى لحد ما البورت 4000 يقبل اتصال (يعني الـ API قام فعلًا)، وبعدين [[&&]] بتكمّل. [[cross-env]] بيحط [[VITE_API_URL]] بطريقة شغالة على ويندوز ولينكس، و [[--strictPort]] بيخلي Vite يقف بـ error لو البورت مشغول بدل ما يروح لبورت تاني من غير ما تاخد بالك.`,
            R`قفلة خانة [[scripts]].`,
          ],
          sol: R`[[npm run dev]] بيطبع سطور كل واحد بلونه واسمه: [[[api] api on 4000]] وبعدين [[[web]]] بيستنى لحد ما البورت يفتح، ويقوم Vite بـ [[VITE_API_URL]] مظبوط.

Ctrl+C مرة واحدة: [[[api] npm run dev:api exited with code SIGINT]] و [[--> Sending SIGTERM to other processes..]] و [[[web] npm run dev:web exited with code SIGINT]]. وبعدها [[lsof -i :4000 -i :5173]] مش بيطبع حاجة: البورتين اتقفلوا.

لو بعد Ctrl+C لقيت بورت لسه مفتوح، يبقى [[-k]] ناقصة، وبعدها [[npm run dev]] التاني هيقع بـ EADDRINUSE. ولو [[web]] فضل مستني للأبد، اتأكد إن الـ api فعلًا على [[127.0.0.1:4000]] (لو بيسمع على IPv6 بس أو بورت تاني [[wait-on]] مش هيلاقيه). و [[--strictPort]] بيخلي Vite يقع لو 5173 مشغول بدل ما يفتح على 5174 من غير ما تاخد بالك.`
        },
        {
          cmd: "--host و Network URL",
          title: "افتح موقعك من الموبايل وهو لسه على جهازك",
          desc: R`سيرفر التطوير غالبًا بيسمع على localhost بس، فالموبايل مش شايفه. [[--host]] في Vite (أو [[-H 0.0.0.0]] في Next) بيخليه يسمع على كل الكروت، ويطبع سطر [[Network: http://192.168.1.x:5173]]. افتحه من موبايل على نفس الواي فاي.

ولو الصفحة مش بتفتح: الفايروول على جهازك غالبًا هو اللي مانع.`,
          example: R`npm run dev -- --host
npm run dev -- -H 0.0.0.0
ipconfig
hostname -I
# ويندوز (PowerShell أدمن): افتح البورت للشبكة الخاصة بس
New-NetFirewallRule -DisplayName "dev 5173" -Direction Inbound -Protocol TCP -LocalPort 5173 -Profile Private -Action Allow`,
          try: "شغّل مشروع Vite بـ [[--host]]، وافتح رابط Network من موبايلك، وعدّل كلمة في الصفحة وشوف الموبايل بيتحدّث لوحده.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سيرفر جوه Docker بيسمع على [[127.0.0.1:8080]] و [[docker run -p 18080:8080]]. [[curl http://127.0.0.1:18080]] من جهازك هيرد؟ وبـ [[0.0.0.0]]؟`, done: R`بـ [[127.0.0.1]] طلع [[curl: (52) Empty reply from server]]، وبـ [[0.0.0.0]] رد [[hello from 0.0.0.0]]. نفس الفكرة بالظبط مع الموبايل: localhost جوه الجهاز ده بس.` },
            { lvl: 'تطبيق', t: R`**ابني:** سطر Node بيطبع زي Vite: لكل كارت في [[os.networkInterfaces()]] نوعه [[IPv4]] ومش [[internal]]، اطبع [[http://<address>:5173]] واسم الكارت.`, done: R`طبع سطر لـ [[Wi-Fi]] وسطر لكارت WSL الافتراضي ([[vEthernet]])، وعرفت إن عنوان الواي فاي هو اللي الموبايل يفتحه.` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه [[--host]] على سيرفر تطوير في كافيه أو شبكة شغل عامة خطر؟ وإزاي قاعدة الفايروول بـ [[-Profile Private]] بتقلّل الخطر ده؟`, done: R`كتبت إن أي حد على نفس الشبكة يقدر يفتح سيرفر التطوير (ومعاه أحيانًا source maps وأخطاء مفصّلة)، وإن [[Private]] بيفتح البورت على الشبكات اللي انت معلّمها خاصة بس (البيت)، مش العامة.` },
          ],
          deep: {
            why: "الموقع شكله تمام في DevTools بمقاس موبايل، وعلى الموبايل الحقيقي الكيبورد بيغطي الفورم، واللمس مختلف، والخط أصغر. التجربة على جهاز حقيقي قبل الرفع بتوفّر كتير.",
            how: R`الـ [[--]] بتعدّي الفلاج للأداة نفسها مش لـ npm. Vite افتراضيًا على localhost بس، و [[--host]] بيخليه 0.0.0.0 (تقدر تحطها في vite.config: [[server.host: true]]). Next dev بيطبع Network لوحده غالبًا، و [[-H 0.0.0.0]] بيضمنها. ونفس الفلاج ده لازم جوه Docker، وإلا البورت المنشور مش هيوصل للسيرفر (شوف درس 127.0.0.1 و 0.0.0.0 في bash).

عنوان جهازك على الشبكة: [[ipconfig]] على ويندوز (IPv4 Address)، و [[hostname -I]] على لينكس. الاتنين لازم على نفس الشبكة.

ويندوز بيمنع الاتصالات الداخلة افتراضيًا، خصوصًا لو الشبكة متسجّلة Public. القاعدة في المثال بتفتح البورت على الشبكات الخاصة بس، فمش هيتفتح وانت على واي فاي كافيه.

Next الجديد ممكن يحذّر أو يمنع طلبات التطوير الجاية من origin تاني (زي IP جهازك من الموبايل)، والحل تضيفه في [[allowedDevOrigins]] في next.config.`,
            when: "قبل ما تسلّم أي صفحة للموبايل. ولما تورّي شغلك لحد جنبك من غير deploy.",
            mistakes: R`الفرونت بيكلّم [[http://localhost:4000]] للـ API: على الموبايل localhost هو الموبايل نفسه، فالصفحة تفتح والداتا لأ. استخدم proxy في Vite أو مسار نسبي. وميزات زي الكاميرا والموقع محتاجة secure context: localhost بيتحسب آمن، إنما http على IP لأ، فمحتاج tunnel بـ HTTPS. وواي فاي الضيوف بيعزل الأجهزة عن بعض، فمفيش حاجة هتوصل مهما عملت.`
          },
          teach: R`## خلّي سيرفر التطوير يسمع على الشبكة

سيرفر التطوير افتراضيًا بيسمع على جهازك بس. [[--host]] بيفتحه لأي جهاز على نفس الشبكة، والموبايل يفتح الموقع بـ IP جهازك. اتجرّب على ويندوز 11 بـ Vite 8.3 (على بورت 5291 عشان ماتعارضش مع حاجة شغالة)، و Next وسطر الفايروول من الـ docs.

---

## ١. [[npm run dev -- --host]]

[[--]] بتعدّي [[--host]] لـ vite نفسه مش لـ npm. من غيره:

~~~text الناتج
  ➜  Local:   http://localhost:5291/
  ➜  Network: use --host to expose
~~~

~~~cmd
netstat -ano | findstr :5291
~~~

~~~text الناتج
  TCP    [::1]:5291             [::]:0                 LISTENING       2220
~~~

[[[::1]]] هو localhost في IPv6: الجهاز ده بس. ومع [[--host]]:

~~~text الناتج
  ➜  Local:   http://localhost:5291/
  ➜  Network: http://192.168.1.15:5291/  Wi-Fi
  ➜  Network: http://172.24.160.1:5291/  vEthernet (WSL (Hyp…
~~~

~~~text الناتج: netstat
  TCP    0.0.0.0:5291           0.0.0.0:0              LISTENING       43516
  TCP    [::]:5291              [::]:0                 LISTENING       43516
~~~

[[0.0.0.0]] و [[[::]]] = كل كروت الشبكة. و Vite طبع رابط لكل كارت: [[Wi-Fi]] ده اللي الموبايل يستخدمه، و [[vEthernet (WSL ...)]] شبكة داخلية بين ويندوز و WSL مالهاش لازمة هنا.

---

## ٢. [[npm run dev -- -H 0.0.0.0]]

نفس الفكرة في Next: [[-H]] اختصار hostname، و [[0.0.0.0]] كل الكروت. (من الـ docs، Next ماتجربش هنا.)

---

## ٣. [[ipconfig]]: عنوانك على ويندوز

~~~text الناتج (جزء)
Wireless LAN adapter Wi-Fi:
   IPv4 Address. . . . . . . . . . . : 192.168.1.15
Ethernet adapter vEthernet (WSL (Hyper-V firewall)):
   IPv4 Address. . . . . . . . . . . : 172.24.160.1
~~~

خد [[IPv4 Address]] تحت الكارت اللي انت متوصل بيه (هنا [[Wi-Fi]]). عناوين [[192.168.x.x]] عناوين شبكة البيت، مش ظاهرة على النت.

---

## ٤. [[hostname -I]]: عنوانك على لينكس

[[-I]] (حرف كبير) كل عناوين الجهاز:

~~~text الناتج (جوه container)
172.17.0.3
~~~

هنا ده عنوان الـ container جوه شبكة Docker. على لابتوب لينكس هيطلع عنوانه على الواي فاي.

---

## ٥. [[New-NetFirewallRule ...]] (ماتشغّلش هنا)

بيضيف قاعدة دايمة في فايروول ويندوز، ومحتاج PowerShell أدمن، فشرحه من الـ docs:

| الحتة | معناها |
|---|---|
| [[-DisplayName "dev 5173"]] | الاسم اللي هتلاقيها بيه بعدين |
| [[-Direction Inbound]] | اتصالات جاية لجهازك |
| [[-Protocol TCP -LocalPort 5173]] | البورت ده بس |
| [[-Profile Private]] | على الشبكات المتسجلة Private بس (البيت) |
| [[-Action Allow]] | اسمح |

وقبلها شوف شبكتك متسجّلة إيه:

~~~powershell
Get-NetConnectionProfile | Select-Object NetworkCategory
~~~

~~~text الناتج
NetworkCategory
---------------
         Public
~~~

على الجهاز ده الواي فاي متسجّل [[Public]]، فالقاعدة بـ [[-Profile Private]] مش هتفرق لحد ما تغيّر الشبكة لـ Private من إعدادات ويندوز. وتشيلها لما تخلص بـ [[Remove-NetFirewallRule -DisplayName "dev 5173"]].

---

## الخلاصة

| الخطوة | ويندوز | لينكس |
|---|---|---|
| افتح السيرفر للشبكة | [[npm run dev -- --host]] | نفس الأمر |
| عنوانك | [[ipconfig]] | [[hostname -I]] |
| الفايروول | [[New-NetFirewallRule]] (أدمن) | غالبًا مفتوح، أو [[ufw]] |

> الموبايل لازم على نفس الواي فاي، والكود لازم مايكلّمش [[localhost]] للـ API: localhost على الموبايل هو الموبايل نفسه.`,
          lines: [
            R`الـ [[--]] بتعدّي [[--host]] لـ Vite نفسه مش لـ npm. Vite افتراضيًا بيسمع على localhost بس (جهازك لوحده)، و [[--host]] من غير قيمة بيخليه يسمع على كل كروت الشبكة ويطبع سطر [[Network: http://192.168.x.x:5173]] تفتحه من الموبايل.`,
            R`نفس الفكرة في Next: [[-H]] (hostname) بـ [[0.0.0.0]] معناها «اسمع على كل كروت الشبكة»، فأي جهاز على نفس الواي فاي يقدر يفتح [[http://IP-جهازك:3000]]. لازم برضه جوه Docker، وإلا البورت المنشور مش هيوصل للسيرفر.`,
            R`على ويندوز بيطبع إعدادات الشبكة، والسطر اللي يهمك [[IPv4 Address]] تحت كارت الـ Wi-Fi (زي [[192.168.1.20]]): ده العنوان اللي الموبايل يكتبه. تجاهل كروت [[vEthernet]] لأنها شبكات داخلية لـ WSL و Docker.`,
            R`على لينكس بيطبع كل عناوين IP بتاعة الجهاز في سطر واحد، وأولهم غالبًا اللي على الشبكة المحلية. مش موجود على الماك؛ هناك [[ipconfig getifaddr en0]].`,
            R`بيعمل قاعدة في فايروول ويندوز تسمح بالاتصالات الداخلة ([[Inbound]]) على TCP بورت 5173، و [[-Profile Private]] يعني على الشبكات اللي معلّمها «خاصة» (البيت) بس، مش واي فاي الكافيه. محتاج PowerShell كأدمن، ومن غيره الموبايل ممكن ميوصلش رغم إن Vite طبع رابط Network.`,
          ],
          sol: R`مع [[npm run dev -- --host]] Vite بيطبع سطرين: [[➜ Local: http://localhost:5173/]] و [[➜ Network: http://192.168.1.15:5173/]]. الموبايل على نفس الواي فاي بيفتح رابط Network، ولما تحفظ تعديل في الكود الصفحة على الموبايل بتتحدث لوحدها (HMR).

لو الموبايل مش بيفتح: يا مش على نفس الشبكة (أو شبكة ضيوف معزولة)، يا فايروول ويندوز بيقفل البورت (ودا سطر [[New-NetFirewallRule]] في المثال، والشبكة لازم تكون Private مش Public). ولو بتشتغل في WSL، الـ IP اللي Vite طلّعه هو IP الـ WSL الداخلي؛ استخدم IP ويندوز من [[ipconfig]] مع [[networkingMode=mirrored]]، أو port forwarding.

ولو الصفحة فتحت بس الـ API calls فشلت، يبقى الكود بيكلم [[localhost:4000]]، والـ localhost على الموبايل هو الموبايل نفسه. استخدم الـ proxy بتاع Vite أو IP الجهاز.`
        },
{
          cmd: "تعديل مئات السطور بسكربت: list ثم apply",
          title: "تعدّل ملف كبير بسكربت من غير ما سطر يروح مكان سطر",
          pre: ["js/regex: classes و quantifiers", "git/git diff"],
          learn: "تقسم التعديل الجماعي لخطوتين: لستة تتراجع، وتنفيذ بيرفض أي حاجة مش متوقعة، وتكشف عدّاد غلط من رقم أكبر من المتوقع، وتثبت إن الـ diff فيه اللي قصدته بس، وتعرف مين اتأثر بالتعديل من الكود اللي بيقرا نفس الملف، وتثبت إن الفحص الجديد بيقع قبل ما تعتمد عليه.",
          out: "ملف اتعدّل كله، ومعاه ٣ أدلة: الـ diff نضيف، واللي بيقرا الملف متغيرش، والفحص بيمسك الناقص.",
          desc: R`عندك ملف جمل، وكل جملة ناقصها ترجمة. بالإيد هتنسى، وبـ find and replace هتكسر. السكربت أحسن، بس سكربت غلط بيبوّظ ٣٠٠ سطر في ثانية.

الطريقة: [[list]] بتطلّع السطور الناقصة في ملف، وانت بتملاه، و [[apply]] بتدخّله. وبين كل خطوة والتانية فيه دليل. المثال ٦ سطور عشان تشوف كله، ونفس السكربت بيشتغل على ألف.`,
          example: R`node tr.mjs list book.js todo.json
node tr.mjs apply book.js todo.json
node only-added.mjs book.js
node compare.mjs game.mjs book.js
node check.mjs book.js`,
          lines: [
            R`بيكتب السطور اللي محتاجة تعديل في [[todo.json]]: رقم السطر، ونصه، ومكان فاضي للترجمة. الملف الأصلي مش بيتلمس.`,
            "بيدخّل اللي مليته. لو أي سطر مش زي ما كان وقت اللستة، بيرفض كله ومش بيكتب حاجة.",
            "بيقرا الـ diff ويتأكد إن كل سطر اتغيّر زاد في آخره بس.",
            "بيشغّل اللعبة اللي بتقرا نفس الملف، على النسخة القديمة والجديدة، ويطبع الفرق.",
            "الفحص اللي هيفضل بعد كده: أي جملة جديدة من غير ترجمة بتوقعه."
          ],
          try: R`اعمل الملفات من الشرح، ونفّذ [[list]]. قبل ما تملا الترجمة، بص على آخر ٦ عناصر في [[todo.json]]. فيهم سطور مش جمل. ليه؟`,
          teach: R`## الفكرة

| الخطوة | السؤال اللي بتجاوبه |
|---|---|
| [[list]] | أنهي سطور بالظبط هتتغيّر؟ |
| [[apply]] | هي هي السطور اللي راجعتها؟ |
| [[only-added]] | اتغيّر حاجة تانية؟ |
| [[compare]] | مين بيقرا الملف ده، واتأثر إزاي؟ |
| [[check]] | لو حد نسي بكرة، مين هيقول؟ |

---

## ١. المعمل

فولدر فاضي فيه ملف اسمه [[book.js]]: دليل جمل لفندق. جملة واحدة مترجمة، والباقي لأ. الجمل اللي جوه صندوق [[:::say]] بس هي اللي محتاجة ترجمة:

~~~json package.json
{ "name": "phrasebook", "private": true, "type": "module" }
~~~

~~~js book.js
export const desk = String.raw$__bt# At the desk
:::say
I have a booking for two nights.
Which floor is my room on?
Here is your key. || اتفضل المفتاح.
:::
Learn the first three by heart.
:::note
The desk is open all night.
:::$__bt;

export const breakfast = String.raw$__bt# Breakfast
:::say
When does breakfast start?
Can I have tea with milk?
No sugar, please.
:::
:::note
Tea is free. Coffee is not.
:::
:::say
Could we sit by the window?
:::$__bt;

export const pages = [desk, breakfast];
console.assert(pages.length === 2, "two pages");
~~~

اعمل commit **قبل أي سكربت**. ده زرار الرجوع: [[git checkout book.js]] بيرجّع الملف.

~~~bash
git init -b main
git add package.json book.js
git commit -m "phrasebook"
~~~

---

## ٢. [[list]]: والرقم اللي مكانش منطقي

أول نسخة من السكربت:

~~~js tr.mjs
// node tr.mjs list <file> <todo.json>    write every line that still needs a translation
// node tr.mjs apply <file> <todo.json>   add the ones you filled in
import fs from "node:fs";

const [mode, file, todoFile] = process.argv.slice(2);
const text = fs.readFileSync(file, "utf8");
const eol = text.includes("\r\n") ? "\r\n" : "\n";       // keep the line ends the file already has
const lines = text.split(eol);

const missing = new Map();                             // line number -> text
let kind = "";                                         // the box we are inside, "" when outside
lines.forEach((line, i) => {
  const open = line.match(/^:::([a-z]+)$/);
  if (open) kind = open[1];
  else if (/^:::$/.test(line)) kind = "";
  else if (kind === "say" && !line.includes(" || ")) missing.set(i + 1, line);
});

if (mode === "list") {
  const todo = [...missing].map(([line, text]) => ({ line, text, ar: "" }));
  fs.writeFileSync(todoFile, JSON.stringify(todo, null, 1));
  console.log($__bt$__{todo.length} lines need a translation -> $__{todoFile}$__bt);
} else if (mode === "apply") {
  const edits = JSON.parse(fs.readFileSync(todoFile, "utf8")).filter((e) => e.ar.trim());
  const wrong = edits.filter((e) => !missing.has(e.line));
  if (wrong.length) {
    for (const e of wrong) console.error($__btrefused $__{e.line}: not in the list$__bt);
    process.exit(1);                                   // all or nothing: no line was written yet
  }
  for (const e of edits) lines[e.line - 1] += " || " + e.ar.trim();
  fs.writeFileSync(file, lines.join(eol));
  console.log($__btadded $__{edits.length}, left $__{missing.size - edits.length}$__bt);
}
~~~

~~~bash
node tr.mjs list book.js todo.json
~~~

~~~text
11 lines need a translation -> todo.json
~~~

عد بعينك: ٦ جمل ناقصة، مش ١١. **رقم أكبر من المتوقع؟ متصدّقوش. اطبع عيّنة.** آخر ٦ في [[todo.json]]:

~~~text
22 "Could we sit by the window?"
23 ":::$__bt;"
24 ""
25 "export const pages = [desk, breakfast];"
26 "console.assert(pages.length === 2, \"two pages\");"
27 ""
~~~

السكربت فضل فاكر نفسه جوه الصندوق لحد آخر الملف. السبب: آخر صندوق بيقفل بـ [[:::$__bt;]]، و [[/^:::$/]] بتقبل السطر اللي فيه [[:::]] **لوحدها** بس.

الحل يوصف القفلة صح: [[:::]] مش بعدها اسم صندوق.

~~~js tr.mjs
  else if (/^:::(?![a-z])/.test(line)) kind = "";
~~~

[[(?![a-z])]] معناها «واللي بعدها مش حرف». دلوقتي [[6 lines need a translation]].

لو كنا كمّلنا على ١١، كنا هنزوّد ترجمة على سطر [[export]].

---

## ٣. [[apply]]: الرقم لوحده مش كفاية

افتح [[todo.json]] واملا [[ar]]. اللي تسيبه فاضي السكربت بيعدّيه، فتقدر تشتغل على دفعات:

~~~json todo.json
 {
  "line": 3,
  "text": "I have a booking for two nights.",
  "ar": "عندي حجز لليلتين."
 },
~~~

مليت أول ٥. وفي نفس الوقت زميلك زوّد جملة [[Is toast included?]] بعد سطر ١٤. نفّذ:

~~~text
added 5, left 2
~~~

نجح؟ بص في الملف:

~~~text
When does breakfast start? || الفطار بيبدأ إمتى؟
Is toast included? || ممكن شاي بلبن؟
Can I have tea with milk? || من غير سكر، لو سمحت.
~~~

كل ترجمة بعد الجملة الجديدة راحت للسطر اللي قبلها، ومن غير أي error. السكربت كان بيسأل «رقم ١٥ في اللستة؟» وهو فعلًا في اللستة، بس جملة تانية.

**الحل:** قارن النص كمان. النسخة النهائية من السكربت:

~~~js tr.mjs
// node tr.mjs list <file> <todo.json>    write every line that still needs a translation
// node tr.mjs apply <file> <todo.json>   add the ones you filled in
import fs from "node:fs";

const [mode, file, todoFile] = process.argv.slice(2);
const text = fs.readFileSync(file, "utf8");
const eol = text.includes("\r\n") ? "\r\n" : "\n";       // keep the line ends the file already has
const lines = text.split(eol);

const missing = new Map();                             // line number -> text
let kind = "";                                         // the box we are inside, "" when outside
lines.forEach((line, i) => {
  const open = line.match(/^:::([a-z]+)$/);
  if (open) kind = open[1];
  else if (/^:::(?![a-z])/.test(line)) kind = "";
  else if (kind === "say" && !line.includes(" || ")) missing.set(i + 1, line);
});

if (mode === "list") {
  const todo = [...missing].map(([line, text]) => ({ line, text, ar: "" }));
  fs.writeFileSync(todoFile, JSON.stringify(todo, null, 1));
  console.log($__bt$__{todo.length} lines need a translation -> $__{todoFile}$__bt);
} else if (mode === "apply") {
  const edits = JSON.parse(fs.readFileSync(todoFile, "utf8")).filter((e) => e.ar.trim());
  const wrong = edits.filter((e) => missing.get(e.line) !== e.text);
  if (wrong.length) {
    for (const e of wrong) console.error($__btrefused $__{e.line}: expected "$__{e.text}", found "$__{missing.get(e.line)}"$__bt);
    process.exit(1);                                   // all or nothing: no line was written yet
  }
  for (const e of edits) lines[e.line - 1] += " || " + e.ar.trim();
  fs.writeFileSync(file, lines.join(eol));
  console.log($__btadded $__{edits.length}, left $__{missing.size - edits.length}$__bt);
}
~~~

رجّع الملف بـ [[git checkout book.js]]، وزوّد جملة زميلك تاني في نفس المكان. نفس الموقف بالنسخة دي:

~~~text
refused 15: expected "Can I have tea with milk?", found "Is toast included?"
refused 16: expected "No sugar, please.", found "Can I have tea with milk?"
~~~

ورفض **كله**، حتى الأسطر السليمة. مفيش نص تعديل. في شغلك الحقيقي: اعمل [[list]] جديدة في ملف باسم تاني، وانقل ترجماتك.

في المعمل، شيل جملة زميلك ودخّل الخمسة:

~~~bash
git checkout book.js
node tr.mjs apply book.js todo.json
~~~

~~~text
added 5, left 1
~~~

وفيه سطر تاني بيحميك في ويندوز: [[eol]]. بعد [[git checkout]] الملف ممكن يرجع سطوره بـ [[\r\n]]، والسكربت بيكتشف ده ويحافظ عليه.

---

## ٤. الـ diff فيه اللي قصدته بس؟

٦ سطور تقراهم بعينك. ٣٠٠ لأ. القاعدة عندنا بسيطة: كل سطر اتغيّر المفروض يبقى **القديم وفي آخره ترجمة**. خلي سكربت يتأكد:

~~~js only-added.mjs
// node only-added.mjs <file>    every changed line may only gain " || ..." at its end
import { execFileSync } from "node:child_process";
const diff = execFileSync("git", ["diff", "-U0", "--", process.argv[2]], { encoding: "utf8" }).split(/\r?\n/);
const pick = (sign) => diff.filter((l) => l[0] === sign && !l.startsWith(sign.repeat(3))).map((l) => l.slice(1));
const before = pick("-"), after = pick("+");
const bad = after.filter((line, i) => !line.startsWith(before[i] + " || "));
console.log($__bt$__{after.length} lines changed, $__{bad.length} not a plain addition$__bt);
for (const l of bad) console.log("  " + l);
process.exitCode = bad.length || before.length !== after.length ? 1 : 0;
~~~

[[-U0]] بتطلّع السطور المتغيّرة من غير السطور اللي حواليها. والنتيجة على ٥ سطور:

~~~text
5 lines changed, 0 not a plain addition
~~~

ولما غيّرت كلمة في جملة عن قصد ([[sugar]] بقت [[salt]]):

~~~text
5 lines changed, 1 not a plain addition
  No salt, please. || من غير سكر، لو سمحت.
~~~

---

## ٥. مين بياكل من الملف ده؟

الملف سليم. بس فيه لعبة «رتّب الكلمات» بتقرا نفس الملف، وبتاخد الجمل اللي من ٤ لـ ٨ كلمات:

~~~js game.mjs
// node game.mjs <book.js>    the sentences the "put the words in order" game will show
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { pages } = await import(pathToFileURL(resolve(process.argv[2])));
for (const page of pages)
  for (const box of page.matchAll(/^:::say\n([\s\S]*?)^:::/gm))
    for (const line of box[1].trim().split("\n")) {
      const words = line.split(" ");
      if (words.length >= 4 && words.length <= 8) console.log(words.join(" "));
    }
~~~

قبل ما تقيس، دخّل الجملة السادسة (سطر ٢٢) كدفعة تانية: اعمل اللستة الجديدة، واملا [[ar]] في [[todo2.json]]، ونفّذ:

~~~bash
node tr.mjs list book.js todo2.json
node tr.mjs apply book.js todo2.json
~~~

أول أمر بيقول [[1 lines need a translation]]، والتاني بعد ما تملاها [[added 1, left 0]].

محدش لمس اللعبة. فمحدش هيفكّر فيها. السكربت ده بيشغّلها على النسخة اللي في آخر commit وعلى اللي على الجهاز:

~~~js compare.mjs
// node compare.mjs <script> <file>    what does the script print for the committed file, and for the one on disk?
import { execFileSync } from "node:child_process";
import fs from "node:fs";
const [script, file] = process.argv.slice(2);
const old = "old-" + file;
fs.writeFileSync(old, execFileSync("git", ["show", "HEAD:./" + file]));
const run = (f) => execFileSync("node", [script, f], { encoding: "utf8" }).trim().split("\n");
const a = run(old), b = run(file);
fs.rmSync(old);
console.log($__bt$__{a.length} before, $__{b.length} now$__bt);
for (const l of a) if (!b.includes(l)) console.log("- " + l);
for (const l of b) if (!a.includes(l)) console.log("+ " + l);
~~~

~~~bash
node compare.mjs game.mjs book.js
~~~

~~~text
6 before, 2 now
- I have a booking for two nights.
- Which floor is my room on?
- When does breakfast start?
- Can I have tea with milk?
- Could we sit by the window?
+ When does breakfast start? || الفطار بيبدأ إمتى؟
~~~

الترجمة اتحسبت كلمات. فـ ٤ جمل بقوا أطول من ٨ واختفوا، وجملة طالعة نصها عربي. **الداتا سليمة، واللعبة اتكسرت.** التصليح في اللعبة: خد اللي قبل [[||]].

~~~js game.mjs
      const words = line.split(" || ")[0].split(" ");         // the sentence only
~~~

وبعدها [[6 before, 6 now]] ومفيش سطر فرق.

> **💡 دوّر على كل اللي بيقرا الملف** بـ [[git grep -n "book.js"]] قبل ما تغيّر شكله، مش بعد ما حد يشتكي.

---

## ٦. الفحص اللي بيفضل، وإثبات إنه بيقع

~~~js check.mjs
// node check.mjs <book.js>    every line in a :::say box has a translation
import fs from "node:fs";
let kind = "", seen = 0, bad = 0;
fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/).forEach((line, i) => {
  const open = line.match(/^:::([a-z]+)$/);
  if (open) kind = open[1];
  else if (/^:::(?![a-z])/.test(line)) kind = "";
  else if (kind === "say") {
    seen++;
    if (!/ \|\| \S/.test(line)) { bad++; console.log($__bt$__{process.argv[2]}:$__{i + 1}: no translation: $__{line}$__bt); }
  }
});
console.log($__bt$__{seen} lines checked, $__{bad} without a translation$__bt);
process.exitCode = bad || !seen ? 1 : 0;                // zero lines checked is a failure too
~~~

~~~text
7 lines checked, 0 without a translation
~~~

ده مش دليل. فحص مكسور بيقول نفس الكلام. **اكسر الملف عن قصد**: امسح ترجمة سطر ١٦ من المحرر وشغّله:

~~~text
book.js:16: no translation: No sugar, please.
7 lines checked, 1 without a translation
~~~

قال السطر الصح، والـ exit code بقى 1. رجّع الترجمة وشغّله تاني: صفر.

وليه بيطبع **عدد اللي فحصه**؟ كتبت [[Say]] بدل [[say]] في الشرط، ومن غير حتة [[!seen]]:

~~~text
0 lines checked, 0 without a translation
~~~

والـ exit code صفر، يعني «ناجح». فحص مفحصش ولا سطر. عشان كده صفر سطور = فشل.

---

## خلاصة

1. commit الأول، وبعدين [[list]]، وراجع **العدد** وعيّنة.
2. [[apply]] يقارن النص مش الرقم بس، ويا كله يا ولا حاجة.
3. الـ diff بسكربت، بقاعدة تقدر تقولها في جملة.
4. قارن اللي **بيقرا** الملف قبل وبعد.
5. فحص جديد؟ شوفه بيقع مرة قبل ما تصدّقه.`,
          deep: {
            why: "التعديل الجماعي غلطته مش بتبان: كل السطور شكلها سليم، والغلط إن المعنى راح لسطر تاني، أو برنامج تاني بيقرا الملف واتكسر. فمحتاج دليل من كل ناحية.",
            how: R`السكربت بيقرا الملف سطر سطر ومعاه حالة واحدة: أنا جوه أنهي صندوق. [[list]] بتحفظ رقم ونص. [[apply]] بتبني نفس اللستة من الملف **الحالي** وتقارن. لو طابقت كله بتكتب الملف مرة واحدة في الآخر، فمستحيل يقف في النص. والمقارنة بتستخدم [[git show HEAD:./book.js]]: نسخة الـ commit من غير ما تغيّر ملفاتك.`,
            when: "ترجمة، أو تغيير اسم حقل في مئات الملفات، أو إضافة attribute لكل صورة، أو نقل صيغة بيانات. ولو التعديل «نفس الكلمة بنفس الكلمة» وبس، [[git grep -l]] مع [[sed]] أسرع.",
            mistakes: R`تصدّق رقم من غير ما تطبع عيّنة. وتعتمد على رقم السطر لوحده والملف بيتعدّل من حد تاني. وتعمل commit للسكربت والتعديل مع حاجة تانية، فمتعرفش تراجع. وتنادي [[list]] تاني قبل [[apply]]: هتكتب فوق [[todo.json]] وتضيّع اللي مليته. وتكتب فحص وعمرك ما شفته أحمر.`
          },
          sol: R`لأن [[/^:::$/]] مشافتش قفلة آخر صندوق ([[:::$__bt;]])، فالسكربت فضل في وضع [[say]] لحد آخر الملف. فخد القفلة نفسها، والسطور الفاضية، والكود اللي بعدها.

العلامة كانت الرقم: ٦ جمل بالعين، و ١١ في النتيجة.`,
          ref: [
            { t: "Node.js: fs", url: "https://nodejs.org/api/fs.html" },
            { t: "Git: git-diff", url: "https://git-scm.com/docs/git-diff" },
            { t: "MDN: Negative lookahead", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion" }
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "bash", run: R`echo '{ "type": "module" }' > package.json
cat > tr.mjs <<'JS'
// node tr.mjs list <file> <todo.json>    write every line that still needs a translation
// node tr.mjs apply <file> <todo.json>   add the ones you filled in
import fs from "node:fs";

const [mode, file, todoFile] = process.argv.slice(2);
const text = fs.readFileSync(file, "utf8");
const eol = text.includes("\r\n") ? "\r\n" : "\n";       // keep the line ends the file already has
const lines = text.split(eol);

const missing = new Map();                             // line number -> text
let kind = "";                                         // the box we are inside, "" when outside
lines.forEach((line, i) => {
  const open = line.match(/^:::([a-z]+)$/);
  if (open) kind = open[1];
  else if (/^:::(?![a-z])/.test(line)) kind = "";
  else if (kind === "say" && !line.includes(" || ")) missing.set(i + 1, line);
});

if (mode === "list") {
  const todo = [...missing].map(([line, text]) => ({ line, text, ar: "" }));
  fs.writeFileSync(todoFile, JSON.stringify(todo, null, 1));
  console.log($__bt$__{todo.length} lines need a translation -> $__{todoFile}$__bt);
} else if (mode === "apply") {
  const edits = JSON.parse(fs.readFileSync(todoFile, "utf8")).filter((e) => e.ar.trim());
  const wrong = edits.filter((e) => missing.get(e.line) !== e.text);
  if (wrong.length) {
    for (const e of wrong) console.error($__btrefused $__{e.line}: expected "$__{e.text}", found "$__{missing.get(e.line)}"$__bt);
    process.exit(1);                                   // all or nothing: no line was written yet
  }
  for (const e of edits) lines[e.line - 1] += " || " + e.ar.trim();
  fs.writeFileSync(file, lines.join(eol));
  console.log($__btadded $__{edits.length}, left $__{missing.size - edits.length}$__bt);
}
JS
printf '# Desk\n:::say\nOne.\nTwo.\n:::$__bt;\nconst x = 1;\n' > book.js
node tr.mjs list book.js todo.json
node -e 'const fs=require("fs");const t=JSON.parse(fs.readFileSync("todo.json"));t.forEach((e)=>e.ar="x "+e.line);fs.writeFileSync("todo.json",JSON.stringify(t))'
printf '# Desk\n:::say\nNew.\nOne.\nTwo.\n:::$__bt;\nconst x = 1;\n' > book.js
node tr.mjs apply book.js todo.json || echo refused`, expect: ["2 lines need a translation", 'refused 3: expected "One.", found "New."', "refused"] }
          ],
          practice: [
            { lvl: 'سريع', t: R`**رتّب ووضّح:** زميلك عنده ٤٠٠ منتج وعايز يزوّد حقل [[weight]] لكل واحد. دي خطواته بالترتيب: شغّل السكربت، عمل commit، فتح الموقع وبص على منتج، قال «تمام». إيه اللي ناقص، وفين مكانه؟`, done: "٤ حاجات ناقصة على الأقل، كل واحدة بمكانها.", sol: R`1. **قبل السكربت:** commit نضيف. من غيره مش هيعرف يفرّق تعديل السكربت من تعديله هو.
2. **قبل التنفيذ:** لستة وعدد. ٤٠٠ متوقع. لو طلعوا ٤١٣، فيه ١٣ حاجة مش منتجات.
3. **بعد التنفيذ، قبل الـ commit:** فحص على الـ diff كله، مش منتج واحد. القاعدة: كل سطر جديد هو سطر [[weight]] وبس.
4. **قبل الـ commit:** مين بيقرا ملف المنتجات؟ التصدير لـ CSV، والـ API، والفاتورة. قارن ناتج كل واحد قبل وبعد.
5. **في الآخر:** فحص بيمنع منتج جديد من غير [[weight]]، ويتجرّب بمنتج ناقص عن قصد.

الغلطة الأساسية: «بصيت على واحد» اتعاملت كأنها «بصيت على الكل».` },
            { lvl: 'تطبيق', t: R`**اكسر الحماية:** النسخة النهائية من [[apply]] بتقارن الرقم والنص. فيه حالة لسه بتعدّي غلط أو بترفض من غير داعي؟ فكّر في: جملتين نفس النص، وترجمة فيها [[ || ]]، وسطور [[\r\n]]. جرّب واحدة.`, done: "حالة واحدة مجرّبة بالناتج، ورأيك تصلّحها ولا لأ.", sol: R`جربت التلاتة:

**[[||]] جوه الترجمة: بتعدّي، وده غلط.** كتبت [[أوضتي || في الدور الكام؟]]، فدخلت زي ما هي، والسطر بقى فيه فاصلين. أي كود بياخد «اللي بعد أول [[||]]» هيقرا [[أوضتي]] بس. وحتى [[check.mjs]] شايفها سليمة. تستاهل تصليح، سطر واحد في [[apply]]:

~~~js tr.mjs
  const wrong = edits.filter((e) => missing.get(e.line) !== e.text || e.ar.includes("||"));
~~~

رفضها، بس الرسالة مضللة: [[expected "Which floor..."]] و [[found]] نفس النص. لو هتسيب الشرط ده، افصله برسالة لوحده.

**جملتين نفس النص: مش مشكلة.** لو سطر ٣ و ٤ نفس الجملة والملف اتزحزح سطر، ترجمة ٣ ممكن تقع على ٤. النص واحد، فالترجمة واحدة. دي مشكلة بس لو نفس الجملة ليها معنيين في مكانين.

**سطور [[\r\n]]: سليمة، وعشان سطر [[eol]].** على ويندوز [[git checkout]] ممكن يرجّع الملف بـ [[\r\n]]. السكربت اشتغل على ٦ سطور، وفضل في الملف [[\r]] على كل سطر من الـ ٢٦. ولو كان بيقسم على [[\n]] بس: [[0 lines need a translation]]. الـ [[\r]] بتفضل في آخر السطر، فـ [[/^:::([a-z]+)$/]] مبتطابقش. صفر من غير error، وده أخطر من ١١.` },
            { lvl: 'تطبيق', t: R`**حوّل [[compare.mjs]]:** زوّد اختيار يقارن بـ commit معيّن مش [[HEAD]]، زي [[node compare.mjs game.mjs book.js HEAD~1]]. ومن غيره يفضل [[HEAD]].`, done: "بيقارن بأي commit، والاستخدام القديم شغال.", sol: R`سطرين اتغيّروا:

~~~js compare.mjs
const [script, file, rev = "HEAD"] = process.argv.slice(2);
~~~

~~~js compare.mjs
fs.writeFileSync(old, execFileSync("git", ["show", $__bt$__{rev}:./$__{file}$__bt]));
~~~

[[rev = "HEAD"]] قيمة افتراضية: مكتبتش حاجة؟ نفس السلوك القديم. جربته بعد ما عملت commit للترجمة وبعده commit للعبة، واللعبة لسه من غير تصليح:

~~~text
$ node compare.mjs game.mjs book.js
2 before, 2 now
$ node compare.mjs game.mjs book.js HEAD~2
6 before, 2 now
- I have a booking for two nights.
- Which floor is my room on?
- When does breakfast start?
- Can I have tea with milk?
- Could we sit by the window?
+ When does breakfast start? || الفطار بيبدأ إمتى؟
~~~

بص على الأول: [[2 before, 2 now]] شكلها سليم، والمشكلة موجودة! بعد الـ commit النسختين متساويين. عشان كده قارن **قبل** الـ commit، أو ارجع لـ commit من قبل التعديل.

وبعد تصليح اللعبة: [[6 before, 6 now]] من غير أي سطر فرق.` },
            { lvl: 'تحدي', t: R`**فحص على الفحص:** اكتب [[check.test.mjs]] بيثبت ٣ حاجات أوتوماتيك: [[check.mjs]] بينجح على ملف سليم، وبيقع لما ترجمة تتمسح، وبيقع على ملف مفيهوش ولا صندوق [[say]]. كل ده في ملفات مؤقتة من غير ما تلمس [[book.js]].`, done: "node --test بيطلّع ٣ ناجحين، وبيقع لو شلت !seen من check.mjs.", sol: R`~~~js check.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "check-"));
test.after(() => fs.rmSync(dir, { recursive: true }));

function check(text) {
  const file = path.join(dir, "book.js");
  fs.writeFileSync(file, text);
  const r = spawnSync(process.execPath, ["check.mjs", file], { encoding: "utf8" });
  return { code: r.status, out: r.stdout };
}
const box = (...lines) => ["# Desk", ":::say", ...lines, ":::"].join("\n");

test("a full book passes", () => {
  assert.equal(check(box("Good morning. || صباح الخير.")).code, 0);
});
test("a missing translation fails and names the line", () => {
  const r = check(box("Good morning. || صباح الخير.", "Good night."));
  assert.equal(r.code, 1);
  assert.match(r.out, /:4: no translation: Good night\./);
});
test("a book with no say box fails", () => {
  assert.equal(check("# Desk\n:::note\nHello\n:::").code, 1);
});
~~~

~~~bash
node --test
~~~

~~~text
✔ a full book passes (53.2979ms)
✔ a missing translation fails and names the line (46.3774ms)
✔ a book with no say box fails (49.5492ms)
ℹ tests 3
ℹ pass 3
ℹ fail 0
~~~

(اختصرت باقي العدادات، والأوقات هتختلف.) وبعد ما شلت [[|| !seen]] من [[check.mjs]]:

~~~text
✔ a full book passes (52.1427ms)
✔ a missing translation fails and names the line (49.4973ms)
✖ a book with no say box fails (48.4427ms)
~~~

- [[spawnSync]] بيشغّل الفحص زي ما الـ CI هيشغّله: أمر، وناتج، و exit code. فبتختبر اللي الناس بتستخدمه، مش دالة جواه.
- [[process.execPath]] هو نفس الـ node اللي شغال، فمش بتعتمد على الـ PATH.
- الاختبار التاني بيتأكد من **رقم السطر** كمان. فحص بيقع بسطر غلط بيضيّع وقت زي اللي مش بيقع.` }
          ]
        },
        {
          cmd: "افحص القارئ بأرقام الوثيقة نفسها",
          title: "حالة: سكربت قرا جدول من PDF، والإجمالي طلع مظبوط بالصدفة",
          pre: ["files/.pdf", { to: "js/regex: classes و quantifiers", why: R`السكربت بيمسك سطور الجدول بـ regex` }],
          learn: "تحوّل جدول PDF لنص وتقراه بسكربت، وتستخدم الأرقام اللي الوثيقة كاتباها عن نفسها كأنها test، وتعرف ليه مقارنة الإجمالي لوحده مش كفاية، وتفرّق بين غلطة في السكربت وطريقة عدّ مختلفة في الوثيقة",
          out: "ملف goals.json فيه ١٠٧ هدف، وكل رقم فيه مطابق لملحق الوثيقة.",
          desc: R`معاك PDF من ٦ صفحات: دليل متطوعين فيه جداول أهداف، وعايزهم JSON. السكربت بيطلّع قايمة شكلها كويس. بس إزاي تعرف إنه **مسابش** سطر، ومخترعش سطر؟ مش هتعدّ مية سطر بعينك.

في آخر الدليل ملحق: «الأهداف بالأرقام»، كام هدف في كل قسم ومستوى. الوثيقة كاتبة الإجابة عن نفسها. دي أحسن test ممكن تلاقيه، ومحدش بيبص عليها.`,
          example: R`docker run --rm -v "$PWD:/lab" -w /lab alpine sh -c "apk add -q poppler-utils && pdftotext -layout guide.pdf guide.txt"
node parse.mjs
node check.mjs`,
          lines: [
            R`بيحوّل الـ PDF لنص. [[-layout]] بيحافظ على مكان الأعمدة بمسافات.`,
            "بيقرا الجداول ويكتب goals.json.",
            "بيقارن اللي اتقرا باللي الملحق بيقوله، قسم قسم ومستوى مستوى."
          ],
          try: R`افتح أي PDF رسمي فيه جداول (دليل، أو تقرير، أو منهج)، ودوّر على أرقام بتوصف الوثيقة نفسها: «١٢ وحدة»، «٤٨ سؤال»، جدول ملخص. دي الـ test بتاعتك.`,
          teach: R`## ١. الوثيقة

عشان تجرّب بنفسك، السكربت ده بيعمل الدليل (كله مخترع):

~~~js make.mjs
// node make.mjs     an invented guide: a page of rules, four areas, and a table of numbers at the end
import fs from "node:fs";
const areas = {
  Kitchen: ["knives", "the oven", "the cold room", "food labels", "the dish washer"],
  Garden: ["hand tools", "the water pump", "young plants", "the compost", "the fence"],
  Workshop: ["the band saw", "wood glue", "safety glasses", "the paint shelf", "the drill"],
  Office: ["the phone line", "invoices", "the shared calendar", "the printer", "visitor cards"],
};
const verbs = {
  L1: ["Names the parts of {} and points to them", "Keeps {} clean after every use"],
  L2: ["Checks {} with the printed list and writes down what is missing", "Shows a new member how to use {} without help from the trainer"],
  L3: ["Plans the yearly repair of {}, compares three offers and explains the choice in a short report"],
};
const more = { Kitchen: ["L1", 2], Garden: ["L2", 1], Workshop: ["L3", 3], Office: ["L1", 1] };
const rows = {};
for (const [area, things] of Object.entries(areas)) {
  rows[area] = Object.entries(verbs).flatMap(([level, lines]) => lines.flatMap((line) => things.map((t) => [level, line.replace("{}", t), "a" + (1 + things.indexOf(t))])));
  const [level, n] = more[area];
  for (let i = 0; i < n; i++) rows[area].push([level, $__btReads the notice about $__{things[i]} and asks one question$__bt, "a" + (i + 6)]);
  rows[area].sort((a, b) => a[0].localeCompare(b[0]));
}
rows.Office.find((r) => r[1].startsWith("Checks invoices"))[2] = "a2, a4";      // one goal, two activities

const table = (list) => $__bt<table><tr><th>Level</th><th>Goal</th><th>Activity</th></tr>$__{list.map((r) => $__bt<tr>$__{r.map((c) => $__bt<td>$__{c}</td>$__bt).join("")}</tr>$__bt).join("")}</table>$__bt;
const count = (list, level) => list.filter((r) => r[0] === level).reduce((n, r) => n + r[2].split(",").length, 0);
const annex = Object.entries(rows).map(([area, list]) => { const c = ["L1", "L2", "L3"].map((l) => count(list, l)); return [area, ...c, c[0] + c[1] + c[2]]; });
fs.writeFileSync("guide.html", $__bt<!doctype html><html lang="en"><meta charset="utf-8"><title>Volunteer guide</title>
<style>body{font:11pt Arial} section{break-after:page} table{width:100%;border-collapse:collapse} td,th{border:1px solid #999;padding:3pt;vertical-align:top} td:first-child{width:12%} td:last-child{width:14%}</style>
<section><h1>How to read this guide</h1><p>Every table has a level, a goal and an activity. An example:</p>$__{table([["L1", "Opens the window in the morning", "a0"], ["L2", "Reports a broken lamp to the office", "a0"]])}</section>
$__{Object.entries(rows).map(([area, list]) => $__bt<section><h1>Area: $__{area}</h1>$__{table(list)}</section>$__bt).join("\n")}
<h1>Annex: goals in numbers</h1><table><tr><th>Area</th><th>L1</th><th>L2</th><th>L3</th><th>All</th></tr>$__{annex.map((r) => $__bt<tr>$__{r.map((c) => $__bt<td>$__{c}</td>$__bt).join("")}</tr>$__bt).join("")}</table></html>
$__bt);
console.log(annex.map((r) => r.join(" ")).join("\n"));
~~~

اعمله، واطبعه PDF بـ Chrome:

~~~powershell
node make.mjs
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new "--user-data-dir=$PWD\prof" --no-pdf-header-footer "--print-to-pdf=$PWD\guide.pdf" "$PWD\guide.html"
docker run --rm -v "$__{PWD}:/lab" -w /lab alpine sh -c "apk add -q poppler-utils && pdftotext -layout guide.pdf guide.txt"
~~~

(لينكس: [[google-chrome]] بدل المسار، و [[sudo apt install poppler-utils]] بدل Docker.)

أول النص:

~~~text guide.txt
How to read this guide
Every table has a level, a goal and an activity. An example:

     Level                                           Goal           Activity
L1            Opens the window in the morning                  a0
L2            Reports a broken lamp to the office              a0
Area: Kitchen
     Level                                          Goal                                             Activity
L1           Names the parts of knives and points to them                                       a1
~~~

والملحق في الآخر:

~~~text
Annex: goals in numbers
   Area         L1        L2       L3        All
Kitchen    12        10        5        27
Garden     10        11        5        26
Workshop   10        10        8        28
Office     11        11        5        27
~~~

> **فخ قبل ما نبدأ:** Git for Windows بييجي معاه أمر [[pdftotext]]، بس ده **برنامج تاني** بنفس الاسم (Xpdf 4.06). على نفس الملف طلّع الملحق أسامي في سطر وأرقام في سطر. اللي على لينكس اسمه Poppler (هنا 25.12). شوف مين عندك بـ [[pdftotext -v]]. الدرس ماشي على Poppler.

---

## ٢. المحاولة الأولى: العمود بيبدأ عند عنوانه

~~~js parse1.mjs
// first try: the columns start where their titles start
import fs from "node:fs";
export function parse(text) {
  const goals = [];
  let area = "?", goalAt, activityAt;
  for (const line of text.split(/\r?\n|\f/)) {
    if (line.startsWith("Area: ")) { area = line.slice(6).trim(); continue; }
    if (/^\s*Level\s+Goal\s+Activity/.test(line)) { goalAt = line.indexOf("Goal"); activityAt = line.indexOf("Activity"); continue; }
    if (goalAt === undefined || !line.trim()) continue;
    const level = line.slice(0, goalAt).trim(), goal = line.slice(goalAt, activityAt).trim();
    if (level) goals.push({ area, level, goal, activities: [line.slice(activityAt).trim()] });
  }
  return goals;
}
if (process.argv[1] === import.meta.filename) {
  const goals = parse(fs.readFileSync("guide.txt", "utf8"));
  console.log(goals.length, "goals,", new Set(goals.map((g) => g.level)).size, "levels");
  console.log(goals.slice(0, 3));
}
~~~

~~~text
136 goals, 120 levels
~~~

١٢٠ مستوى! المفروض ٣. الناتج فيه مستويات زي [[L1           Names the parts of knives and points to]].

**السبب:** بص على كلمة [[Goal]] فوق. عنوان العمود متوسّط، والكلام تحته بيبدأ من الشمال. فمكان العنوان مش مكان البيانات. **الدرس:** ابدأ من صف فيه قيمة معروفة ([[L1]])، مش من العنوان.

---

## ٣. المحاولة التانية: شكلها سليم

الصف بيبدأ بـ [[L1]] أو [[L2]] أو [[L3]]، وبينتهي برقم نشاط، وبينهم مسافتين أو أكتر. والسطر اللي بيبدأ بمسافات تكملة للهدف اللي قبله:

~~~js parse2.mjs
// second try: a row starts with a value we know (L1, L2, L3)
export function parse(text) {
  const goals = [];
  let area = "?";
  for (const line of text.slice(0, text.indexOf("Annex:")).split(/\r?\n|\f/)) {
    if (line.startsWith("Area: ")) { area = line.slice(6).trim(); continue; }
    const row = /^(L\d)\s+(.+?)\s{2,}(a\d+(?:, a\d+)*)\s*$/.exec(line);
    if (row) goals.push({ area, level: row[1], goal: row[2], activities: row[3].split(", ") });
    else if (/^\s+\S/.test(line) && !/Level\s+Goal/.test(line)) goals.at(-1).goal += " " + line.trim();   // the goal goes on
  }
  return goals;
}
~~~

~~~text
108 goals, 3 levels
~~~

٣ مستويات، والأهداف مقروءة كويس. وإجمالي الملحق: 27 + 26 + 28 + 27 = **108**. مطابق! نخلص؟

لأ. قارن خانة خانة:

~~~js check.mjs
// node check.mjs [parser file]     what we read, next to what the guide says about itself
import fs from "node:fs";
import { annex } from "./parse.mjs";
const { parse } = await import("./" + (process.argv[2] ?? "parse.mjs"));
const text = fs.readFileSync("guide.txt", "utf8");
const goals = parse(text), said = annex(text);
if (Object.keys(said).length === 0) throw new Error("the annex could not be read: nothing to compare with");
let bad = 0;
for (const area of new Set([...Object.keys(said), ...goals.map((g) => g.area)])) {
  const mine = ["L1", "L2", "L3"].map((l) => goals.filter((g) => g.area === area && g.level === l).length);
  mine.push(goals.filter((g) => g.area === area).length);
  const theirs = said[area] ?? [0, 0, 0, 0], same = mine.join() === theirs.join();
  if (!same) bad++;
  console.log(same ? "✓" : "✗", String(area).padEnd(9), "read", mine.join(" ").padEnd(14), "guide says", theirs.join(" "));
}
process.exitCode = bad ? 1 : 0;
~~~

~~~bash
node check.mjs parse2.mjs
~~~

~~~text
✓ Kitchen   read 12 10 5 27     guide says 12 10 5 27
✓ Garden    read 10 11 5 26     guide says 10 11 5 26
✓ Workshop  read 10 10 8 28     guide says 10 10 8 28
✗ Office    read 11 10 4 25     guide says 11 11 5 27
✗ ?         read 1 1 0 2        guide says 0 0 0 0
~~~

الإجمالي 108 كان **صدفة**: اتنين زيادة، واتنين ناقصين. تلات مشاكل مستخبية ورا رقم صح:

1. **الاتنين الزيادة** من قسم [[?]]: دول صفوف **المثال** في صفحة «إزاي تقرا الدليل». مش أهداف أصلًا.
2. **Office L3 ناقص واحد.** ده الصف:

~~~text
L3           Plans the yearly repair of invoices, compares three offers and explains the choice a2
             in a short report
~~~

السطر مليان على آخره، فقبل [[a2]] مسافة **واحدة**. والـ regex عايز اتنين. الصف اتنسى في السكوت. والأوحش: سطر التكملة بتاعه اتلزق في الهدف اللي قبله، فبقى [[...in a short report in a short report]].

3. **Office L2 ناقص واحد.** ده هنرجعله.

---

## ٤. النسخة الأخيرة

~~~js parse.mjs
import fs from "node:fs";

export function parse(text) {
  const from = text.search(/^\f?Area: /m), to = text.search(/^\f?Annex:/m);        // the example is before, the numbers after
  if (from < 0 || to < 0) throw new Error("this is not the guide we know");
  const goals = [];
  let area;
  for (const line of text.slice(from, to).split(/\r?\n|\f/)) {
    if (!line.trim() || /^\s*Level\s+Goal\s+Activity\s*$/.test(line)) continue;
    const title = /^Area: (.+)$/.exec(line), row = /^(L\d)\s+(.+?)\s+(a\d+(?:, a\d+)*)\s*$/.exec(line);
    if (title) area = title[1].trim();
    else if (row) goals.push({ area, level: row[1], goal: row[2], activities: row[3].split(", ") });
    else if (/^\s/.test(line)) goals.at(-1).goal += " " + line.trim();              // second line of the same goal
    else throw new Error("I do not understand this line: " + line);
  }
  return goals;
}

export function annex(text) {
  const rows = text.slice(text.search(/^\f?Annex:/m)).matchAll(/^(\w+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$/gm);
  return Object.fromEntries([...rows].map(([, area, ...n]) => [area, n.map(Number)]));
}

if (process.argv[1] === import.meta.filename) {
  const goals = parse(fs.readFileSync("guide.txt", "utf8"));
  fs.writeFileSync("goals.json", JSON.stringify(goals, null, 1));
  console.log(goals.length, "goals saved");
}
~~~

اللي اتغيّر:

- بيقرا من أول [[Area:]] لحد [[Annex:]] بس، فالمثال برا.
- قبل رقم النشاط [[\s+]] مش [[\s{2,}]]. مش هيتلخبط، لأن آخر السطر لازم يبقى [[a]] وبعدها رقم.
- **أهم سطر:** [[else throw]]. أي سطر مش مفهوم بيوقف السكربت ويتطبع. في النسخة التانية كان بيتنسى في السكوت، وده أصل المشكلة.

~~~text node check.mjs
✓ Kitchen   read 12 10 5 27     guide says 12 10 5 27
✓ Garden    read 10 11 5 26     guide says 10 11 5 26
✓ Workshop  read 10 10 8 28     guide says 10 10 8 28
✗ Office    read 11 10 5 26     guide says 11 11 5 27
~~~

---

## ٥. الفرق اللي فاضل: مين الغلطان؟

فاضل Office L2: قرينا ١٠ والملحق بيقول ١١. قبل ما «تصلّح» السكربت، اقرا الـ ١٠ في الدليل. كلهم موجودين. بس واحد شكله غريب:

~~~text
L2           Checks invoices with the printed list and writes down what is missing             a2, a4
~~~

هدف واحد في **نشاطين**. الملحق بيعدّ «كام مرة هدف ظهر في نشاط»، واحنا بنعدّ «كام هدف». الاتنين صح، والسؤال مختلف. وعشان متبقاش مجرد نظرية، عدّ بطريقتهم:

~~~js places.mjs
import fs from "node:fs";
import { parse, annex } from "./parse.mjs";
const text = fs.readFileSync("guide.txt", "utf8"), goals = parse(text);
for (const [area, theirs] of Object.entries(annex(text))) {
  const places = ["L1", "L2", "L3"].map((l) => goals.filter((g) => g.area === area && g.level === l).reduce((n, g) => n + g.activities.length, 0));
  places.push(places.reduce((a, b) => a + b));
  console.log(places.join() === theirs.join() ? "✓" : "✗", area.padEnd(9), places.join(" "));
}
console.log("goals in more than one place:", goals.filter((g) => g.activities.length > 1).map((g) => $__bt$__{g.area}: $__{g.goal} ($__{g.activities.join(", ")})$__bt));
~~~

~~~text
✓ Kitchen   12 10 5 27
✓ Garden    10 11 5 26
✓ Workshop  10 10 8 28
✓ Office    11 11 5 27
goals in more than one place: [
  'Office: Checks invoices with the printed list and writes down what is missing (a2, a4)'
]
~~~

كده ١٦ خانة من ١٦، والفرق له اسم وسطر. **متكتبش استثناء من غير ما تثبته كده**: «زوّد واحد في Office» كان هيخضّر الفحص ويخبّي أي غلطة جاية هناك.

---

## خلاصة

1. قبل ما تكتب القارئ، دوّر على الأرقام اللي الوثيقة كاتباها عن نفسها.
2. قارن أصغر خانة، مش الإجمالي. غلطتين بيلغوا بعض.
3. سطر مش مفهوم = error، مش سكوت.
4. الفرق مش دايمًا عندك. بس أثبت السبب بالعدّ.`,
          deep: {
            why: "القارئ الغلط أخطر من اللي بيقع: بيطلّع JSON سليم الشكل، والبيانات الناقصة بتبان بعد شهور عند مستخدم.",
            how: R`الـ PDF مفيهوش «جدول». فيه أوامر رسم: الكلمة دي في المكان ده. [[pdftotext -layout]] بيحاول يرصّ الكلام بمسافات زي ما هو على الصفحة، فعدد المسافات بيتغير حسب طول الكلام. عشان كده المسافات دليل ضعيف، والقيم المعروفة ([[L1]] و [[a2]]) دليل قوي.`,
            when: R`أي استيراد من ملف مش انت اللي عامله: PDF، أو Excel، أو صفحة ويب. والـ «ملحق» ممكن يبقى: عدد الصفوف في آخر كشف الحساب، ورصيد أول وآخر المدة، و [[total]] في رد API، وترقيم الأسئلة نفسه.`,
            mistakes: R`تقارن الإجمالي بس. تقيس الأعمدة بمكان العنوان. تكتب [[if (!match) continue]] من غير ما تعدّ اللي اتساب. تعدّل القارئ لحد ما الرقم يطابق من غير ما تفهم الفرق. وتثق في أمر عشان اسمه نفس الاسم.`
          },
          sol: R`أمثلة من وثائق كتير: كشف حساب (رصيد أول + الداخل - الخارج = رصيد آخر)، ومنهج («الوحدة فيها ٦ دروس»)، وفاتورة (مجموع السطور = الإجمالي قبل الضريبة)، وقايمة مرقّمة (آخر رقم = عدد العناصر، ومفيش رقم ناقص في النص). لو مفيش أي رقم، عدّ صفحتين بإيدك واكتبهم في الـ test.`,
          ref: [
            { t: "Poppler: pdftotext manual", url: "https://manpages.debian.org/stable/poppler-utils/pdftotext.1.en.html" },
            { t: "Xpdf: pdftotext", url: "https://www.xpdfreader.com/pdftotext-man.html" },
            { t: "Chrome: Headless mode, print to PDF", url: "https://developer.chrome.com/docs/automation-and-testing/headless" }
          ],
          ci: [
            { os: ["ubuntu", "windows", "macos"], sh: "bash", run: R`cat > guide.txt <<'T'
How to read this guide
     Level                   Goal                    Activity
L1          Opens the window in the morning        a0
Area: Kitchen
     Level                   Goal                    Activity
L1          Names the knives and points to them    a1
L2          Checks the oven with the printed list  a2
            and writes down what is missing
L2          Checks the cold room every Sunday morning a3
Area: Office
     Level                   Goal                    Activity
L1          Answers the phone with the club name   a1
L3          Plans the yearly repair of the printer a2, a4
            and compares three offers
Annex: goals in numbers
  Area      L1       L2       L3      All
Kitchen     1        2        0       3
Office      1        0        2       3
T
cat > parse.mjs <<'JS'
import fs from "node:fs";

export function parse(text) {
  const from = text.search(/^\f?Area: /m), to = text.search(/^\f?Annex:/m);        // the example is before, the numbers after
  if (from < 0 || to < 0) throw new Error("this is not the guide we know");
  const goals = [];
  let area;
  for (const line of text.slice(from, to).split(/\r?\n|\f/)) {
    if (!line.trim() || /^\s*Level\s+Goal\s+Activity\s*$/.test(line)) continue;
    const title = /^Area: (.+)$/.exec(line), row = /^(L\d)\s+(.+?)\s+(a\d+(?:, a\d+)*)\s*$/.exec(line);
    if (title) area = title[1].trim();
    else if (row) goals.push({ area, level: row[1], goal: row[2], activities: row[3].split(", ") });
    else if (/^\s/.test(line)) goals.at(-1).goal += " " + line.trim();              // second line of the same goal
    else throw new Error("I do not understand this line: " + line);
  }
  return goals;
}

export function annex(text) {
  const rows = text.slice(text.search(/^\f?Annex:/m)).matchAll(/^(\w+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$/gm);
  return Object.fromEntries([...rows].map(([, area, ...n]) => [area, n.map(Number)]));
}

if (process.argv[1] === import.meta.filename) {
  const goals = parse(fs.readFileSync("guide.txt", "utf8"));
  fs.writeFileSync("goals.json", JSON.stringify(goals, null, 1));
  console.log(goals.length, "goals saved");
}
JS
cat > parse2.mjs <<'JS'
// second try: a row starts with a value we know (L1, L2, L3)
export function parse(text) {
  const goals = [];
  let area = "?";
  for (const line of text.slice(0, text.indexOf("Annex:")).split(/\r?\n|\f/)) {
    if (line.startsWith("Area: ")) { area = line.slice(6).trim(); continue; }
    const row = /^(L\d)\s+(.+?)\s{2,}(a\d+(?:, a\d+)*)\s*$/.exec(line);
    if (row) goals.push({ area, level: row[1], goal: row[2], activities: row[3].split(", ") });
    else if (/^\s+\S/.test(line) && !/Level\s+Goal/.test(line)) goals.at(-1).goal += " " + line.trim();   // the goal goes on
  }
  return goals;
}
JS
cat > check.mjs <<'JS'
// node check.mjs [parser file]     what we read, next to what the guide says about itself
import fs from "node:fs";
import { annex } from "./parse.mjs";
const { parse } = await import("./" + (process.argv[2] ?? "parse.mjs"));
const text = fs.readFileSync("guide.txt", "utf8");
const goals = parse(text), said = annex(text);
if (Object.keys(said).length === 0) throw new Error("the annex could not be read: nothing to compare with");
let bad = 0;
for (const area of new Set([...Object.keys(said), ...goals.map((g) => g.area)])) {
  const mine = ["L1", "L2", "L3"].map((l) => goals.filter((g) => g.area === area && g.level === l).length);
  mine.push(goals.filter((g) => g.area === area).length);
  const theirs = said[area] ?? [0, 0, 0, 0], same = mine.join() === theirs.join();
  if (!same) bad++;
  console.log(same ? "✓" : "✗", String(area).padEnd(9), "read", mine.join(" ").padEnd(14), "guide says", theirs.join(" "));
}
process.exitCode = bad ? 1 : 0;
JS
cat > places.mjs <<'JS'
import fs from "node:fs";
import { parse, annex } from "./parse.mjs";
const text = fs.readFileSync("guide.txt", "utf8"), goals = parse(text);
for (const [area, theirs] of Object.entries(annex(text))) {
  const places = ["L1", "L2", "L3"].map((l) => goals.filter((g) => g.area === area && g.level === l).reduce((n, g) => n + g.activities.length, 0));
  places.push(places.reduce((a, b) => a + b));
  console.log(places.join() === theirs.join() ? "✓" : "✗", area.padEnd(9), places.join(" "));
}
console.log("goals in more than one place:", goals.filter((g) => g.activities.length > 1).map((g) => $__bt$__{g.area}: $__{g.goal} ($__{g.activities.join(", ")})$__bt));
JS
node check.mjs parse2.mjs || echo "second try: exit $?"
node check.mjs || echo "last version: exit $?"
node places.mjs`, expect: ["second try: exit 1", "✓ Kitchen   read 1 2 0 3", "✗ Office    read 1 0 1 2", "last version: exit 1", "✓ Office    1 0 2 3"] }
          ],
          practice: [
            { lvl: 'سريع', t: R`**لاقي السطر:** من غير ما تشغّل حاجة، قول النسخة التانية ([[parse2.mjs]]) هتقرا كام هدف من النص ده، وأنهي سطر هيتنسى. وبعدين احفظه [[guide.txt]] في فولدر جديد وشغّل [[check.mjs]] بالنسختين.

~~~text guide.txt
How to read this guide
     Level                   Goal                    Activity
L1          Opens the window in the morning        a0
Area: Kitchen
     Level                   Goal                    Activity
L1          Names the knives and points to them    a1
L2          Checks the oven with the printed list  a2
            and writes down what is missing
L2          Checks the cold room every Sunday morning a3
Area: Office
     Level                   Goal                    Activity
L1          Answers the phone with the club name   a1
L3          Plans the yearly repair of the printer a2, a4
            and compares three offers
Annex: goals in numbers
  Area      L1       L2       L3      All
Kitchen     1        2        0       3
Office      1        0        2       3
~~~`, done: "توقّعت الرقم واسم الهدف اللي ضاع، وطلعوا صح.", sol: R`هتقرا **٤**: المثال ([[Opens the window]])، و [[Names the knives]]، و [[Checks the oven]]، و [[Answers the phone]].

~~~text node check.mjs parse2.mjs
✗ Kitchen   read 1 1 0 2        guide says 1 2 0 3
✗ Office    read 1 0 0 1        guide says 1 0 2 3
✗ ?         read 1 0 0 1        guide says 0 0 0 0
~~~

~~~text node check.mjs
✓ Kitchen   read 1 2 0 3        guide says 1 2 0 3
✗ Office    read 1 0 1 2        guide says 1 0 2 3
~~~

اللي ضاعوا اتنين: [[Checks the cold room every Sunday morning a3]] و [[Plans the yearly repair of the printer a2, a4]]. قبل [[a3]] و [[a2]] مسافة واحدة.

والقديمة قرت ٤ والملحق بيقول ٦. النسخة الأخيرة بتقرا ٥، والسادس هو [[a2, a4]]: هدف في مكانين. [[places.mjs]] بيطلّع الاتنين ✓.` },
            { lvl: 'تطبيق', t: R`**خلي الفحص يقع بإيدك:** test عمره ما وقع قدامك مش دليل. اعمل ٣ نسخ خربانة من [[guide.txt]]: (١) امسح هدف من Garden، (٢) كرّر هدف في Workshop، (٣) اكتب سطر [[NOTE: closed on Friday]] وسط Kitchen. وشغّل الفحص على كل واحدة، ورجّع الأصل بينهم.`, done: "التلاتة وقعوا، وكل واحدة بشكل مختلف يقولك المشكلة فين.", sol: R`~~~js break.mjs
import fs from "node:fs";
import { spawnSync } from "node:child_process";
const good = fs.readFileSync("guide.txt", "utf8");
const lines = good.split("\n"), at = (from, text) => lines.findIndex((l, i) => i > lines.findIndex((x) => x.includes(from)) && l.includes(text));
const change = (i, remove, ...add) => lines.toSpliced(i, remove, ...add).join("\n");
const cases = {
  "one goal gone": change(at("Area: Garden", "Keeps the fence"), 1),
  "one goal twice": change(at("Area: Workshop", "Keeps wood glue"), 0, lines[at("Area: Workshop", "Keeps wood glue")]),
  "a line we do not know": change(at("Area: Kitchen", "Keeps knives"), 0, "NOTE: closed on Friday"),
};
try {
  for (const [name, text] of Object.entries(cases)) {
    fs.writeFileSync("guide.txt", text);
    const run = spawnSync("node", ["check.mjs"], { encoding: "utf8" });
    const said = (run.stdout + run.stderr).split("\n").filter((l) => /^(✗ (?!Office)|Error)/.test(l)).join("\n  ");
    console.log($__bt$__{name}: exit $__{run.status}\n  $__{said}$__bt);
  }
} finally { fs.writeFileSync("guide.txt", good); }
~~~

~~~text
one goal gone: exit 1
  ✗ Garden    read 9 11 5 25      guide says 10 11 5 26
one goal twice: exit 1
  ✗ Workshop  read 11 10 8 29     guide says 10 10 8 28
a line we do not know: exit 1
  Error: I do not understand this line: NOTE: closed on Friday
~~~

الأول والتاني بيتمسكوا بالأرقام، والتالت بـ [[else throw]]. لو شلت الـ [[throw]]، النسخة التالتة هتعدّي خضرا، والملحوظة اللي في الوثيقة محدش هيعرف بيها.

لاحظ كمان إن الفحص **مش** هيمسك هدف اتمسح والتاني اتكرر في نفس القسم والمستوى. الأرقام بتقول «كام»، مش «مين». لو ده يهمك، زوّد فحص تكرار على النص نفسه.` },
            { lvl: 'تحدي', t: R`**وثيقة تانية، نفس الفكرة:** كشف حساب نصي مخترع: رصيد أول المدة، وعمليات (+ داخل و - خارج)، ورصيد بعد كل عملية، ورصيد آخر المدة. اكتب [[bank.mjs]] بيقراه، ويستخدم الأرصدة نفسها عشان يقول **أنهي سطر** اتقرا غلط، مش بس «فيه غلط».`, done: "مع كشف سليم بيقول OK، ومع رقم متغيّر بيقول رقم السطر.", sol: R`~~~text bank.txt
Opening balance                       2,500.00
02 Sep  Salary              6,000.00  8,500.00
03 Sep  Rent               (3,200.00) 5,300.00
05 Sep  Groceries            (418.35) 4,881.65
09 Sep  Refund                 120.10  5,001.75
Closing balance                       5,001.75
~~~

~~~js bank.mjs
import fs from "node:fs";
const cents = (s) => Math.round(Number(s.replace(/[(),]/g, "")) * 100) * (s.startsWith("(") ? -1 : 1);
const show = (n) => (n / 100).toFixed(2);
let balance, bad = 0, closed = false;
fs.readFileSync(process.argv[2] ?? "bank.txt", "utf8").trimEnd().split(/\r?\n/).forEach((line, i) => {
  const [last, before] = line.match(/\(?[\d,]+\.\d\d\)?/g)?.reverse() ?? [];
  if (!last) throw new Error($__btline $__{i + 1}: no amount: $__{line}$__bt);
  if (line.startsWith("Opening")) { balance = cents(last); return; }
  if (line.startsWith("Closing")) closed = true;
  const expected = balance + (closed ? 0 : cents(before));
  if (expected !== cents(last)) { bad++; console.log($__bt✗ line $__{i + 1}: $__{line.trim()}\n    expected $__{show(expected)}, the page says $__{show(cents(last))}$__bt); }
  balance = cents(last);                               // go on from the page, so one mistake is one line
});
if (!closed) { bad++; console.log("✗ the closing balance is missing: is the last page here?"); }
console.log(bad ? $__bt$__{bad} problem(s)$__bt : "OK, every line agrees with its balance");
process.exitCode = bad ? 1 : 0;
~~~

~~~text
$ node bank.mjs
OK, every line agrees with its balance
$ node bank.mjs bad.txt      (418.35 بقت 481.35)
✗ line 4: 05 Sep  Groceries            (481.35) 4,881.65
    expected 4818.65, the page says 4881.65
1 problem(s)
$ node bank.mjs cut.txt      (من غير آخر سطر)
✗ the closing balance is missing: is the last page here?
1 problem(s)
~~~

ده أقوى من الملحق: الرصيد بعد كل عملية بيفحص **كل سطر لوحده**، فبيقولك المكان بالظبط. والأقواس ([[(3,200.00)]]) معناها سالب في كشوف كتير، ولو نسيتها الرصيد هيقولك من أول سطر فيه. ولو الصفحة الأخيرة ناقصة، السكربت بيقولها: مفيش رصيد آخر المدة.

والحساب بالقروش كأرقام صحيحة، لأن [[0.1 + 0.2]] مش [[0.3]] في JavaScript، والمقارنة كانت هتقع من غير غلطة.` }
          ]
        },
        {
          cmd: "هات القايمة من مصدرها مش من دماغك",
          title: "قايمة كل دوال Object: من الذاكرة ١٩ واتنين منهم مش موجودين، ومن بيانات MDN خمسة وتلاتين",
          pre: ["node/افحص القارئ بأرقام الوثيقة نفسها", { to: "js/regex: classes و quantifiers", why: R`هنفرّق بين نوعين من الأسامي بـ regex` }],
          learn: "تلاقي نسخة JSON من مرجع رسمي بدل ما تنقل من الصفحة، وتنزّل ملف بـ [[curl]] وتبقى متأكد إنه الملف، مش صفحة خطأ، وتكشف غلطات قرايتك للبيانات الرسمية بمصدر تاني مستقل، وتعرف كل أسامي الملفات في ريبو بطلب واحد",
          out: "official.txt فيه ٣٥ اسم، وكل واحد فيهم موجود فعلًا في Node اللي عندك.",
          desc: R`بتعمل ورقة مراجعة لكل دوال [[Object]]، أو منهج، أو قايمة اختيارات في برنامج. أسهل طريقة: تكتب اللي فاكره، أو تسأل AI. النتيجة هتبقى شكلها كاملة، وناقصها النص، وفيها أسامي مش موجودة.

الأسامي دي مكتوبة في مكان رسمي، وغالبًا بصيغة JSON. هنجيبها، ونقارن، ونتأكد إننا قرينا صح.`,
          example: R`curl -sfL -o data.json https://unpkg.com/@mdn/browser-compat-data/data.json
node official.mjs Object
node exists.mjs
node compare.mjs`,
          lines: [
            R`بيانات التوافق بتاعة MDN كملف واحد، ٢١ ميجا، من غير [[npm install]]. وكل حرف في [[-sfL]] ليه لازمة.`,
            R`بيكتب official.txt: كل اسم، ومكانه (على [[Object]] نفسها ولا على الـ prototype).`,
            "بيسأل Node نفسه: الأسامي دي موجودة عندك؟",
            "بيقارن باللي كتبته من دماغك."
          ],
          try: R`قبل ما تكمّل: اكتب في [[memory.txt]] كل دوال [[Object]] اللي فاكرها، اسم في كل سطر ([[Object.keys]] و [[Object.prototype.toString]])، من غير ما تبص في حتة.`,
          teach: R`## ١. القايمة اللي من الدماغ

~~~text memory.txt
Object.keys
Object.values
Object.entries
Object.assign
Object.freeze
Object.isFrozen
Object.seal
Object.create
Object.defineProperty
Object.getPrototypeOf
Object.setPrototypeOf
Object.getOwnPropertyNames
Object.fromEntries
Object.clone
Object.merge
Object.prototype.hasOwnProperty
Object.prototype.toString
Object.prototype.valueOf
Object.prototype.isPrototypeOf
~~~

١٩ اسم، وشكلها محترمة. افتكرها، هنرجعلها.

---

## ٢. فين النسخة اللي بيقراها الكمبيوتر؟

قبل ما تنسخ من صفحة ويب، دوّر على البيانات اللي وراها:

| المصدر | إيه فيه | منين |
|---|---|---|
| [[@mdn/browser-compat-data]] | كل اسم في JavaScript و CSS و HTML والـ Web APIs: لينك المواصفة، وقديم ولا لأ، ومن أنهي نسخة | ملف واحد من [[unpkg.com]] |
| أي صفحة MDN + [[/index.json]] | العنوان، وملخص في سطرين، والأقسام | نفس لينك الصفحة |
| أي ريبو على GitHub | كل مسارات الملفات | [[api.github.com/repos/…/git/trees/HEAD?recursive=1]] |

حزم npm كلها موجودة ملف ملف على [[unpkg.com]]، فمش محتاج تعمل مشروع وتنزّل الحزمة عشان ملف.

**فخ الـ curl.** نفس الأمر بأربع أشكال، واتجرّبوا:

| الأمر | الاسم في اللينك | exit | اللي اتحفظ في الملف |
|---|---|---|---|
| [[curl -s]] | [[data.json]] | 0 | [[Redirecting to /@mdn/…@8.1.14/data.json]] |
| [[curl -sf]] | [[data.json]] | 0 | نفس الجملة! |
| [[curl -sL]] | [[dataa.json]] (غلطة) | 0 | [[Not found: /@mdn/…@8.1.14/dataa.json]] |
| [[curl -sfL]] | [[dataa.json]] (غلطة) | 22 | مفيش ملف |

- [[-L]]: امشي ورا التحويل. من غيرها بتحفظ جملة «Redirecting»، و [[-f]] مبتشتكيش، لأن 302 مش error.
- [[-f]]: ‏404 يبقى فشل، مش ملف.
- الاتنين مع بعض، وإلا هتكتشف بعدين إن [[JSON.parse]] واقع على كلمة [[Not found]].

على ويندوز اكتب [[curl.exe]]: في Windows PowerShell 5.1 كلمة [[curl]] لوحدها alias لـ [[Invoke-WebRequest]]، أمر تاني خالص. في PowerShell 7 الاتنين نفس البرنامج.

---

## ٣. القراية الأولى، وغلطتها

في الملف [[javascript.builtins.Object]] تحته مفتاح لكل اسم. عايزين نعرف: دي [[Object.keys]] ولا [[Object.prototype.toString]]؟ لينك المواصفة بيقول: [[#sec-object.keys]] و [[#sec-object.prototype.tostring]].

~~~js official1.mjs
// first try
import fs from "node:fs";
const data = JSON.parse(fs.readFileSync("data.json", "utf8"));
const names = Object.entries(data.javascript.builtins.Object).filter(([key]) => key !== "__compat")
  .map(([key, { __compat: c }]) => (/prototype/i.test(c.spec_url) ? "Object.prototype." : "Object.") + key);
fs.writeFileSync("official.txt", names.join("\n") + "\n");
console.log(names.length, "names");
~~~

~~~text
36 names
~~~

البيانات رسمية، والسكربت ٧ سطور. هتصدّق؟ عندنا مصدر تاني مستقل خالص: **Node نفسه**. الدوال دي موجودة جواه، فنسأله:

~~~js exists.mjs
// node exists.mjs     is every name in the list really there, in this Node?
import fs from "node:fs";
const names = fs.readFileSync("official.txt", "utf8").trim().split("\n").map((l) => l.split(" ")[0]);
const missing = names.filter((name) => {
  const path = name.split("."), last = path.pop();
  const owner = path.reduce((o, k) => o[k], globalThis);
  return !Object.hasOwn(owner, last);
});
const [builtin] = names[0].split("."), listed = new Set(names);
const extra = [["", globalThis[builtin]], ["prototype.", globalThis[builtin].prototype]].filter(([, o]) => o)
  .flatMap(([p, o]) => Object.getOwnPropertyNames(o).map((k) => $__bt$__{builtin}.$__{p}$__{k}$__bt))
  .filter((n) => !listed.has(n));
console.log("in the list, not in Node:", missing.join(", ") || "none");
console.log("in Node, not in the list:", extra.join(", ") || "none");
~~~

~~~text node exists.mjs
in the list, not in Node: Object.Object, Object.prototype.defineGetter, Object.prototype.defineSetter, Object.prototype.getPrototypeOf, Object.prototype.lookupGetter, Object.prototype.lookupSetter, Object.prototype.proto, Object.prototype.setPrototypeOf
in Node, not in the list: Object.length, Object.name, Object.prototype, Object.getPrototypeOf, Object.setPrototypeOf, Object.prototype.__defineGetter__, Object.prototype.__defineSetter__, Object.prototype.__lookupGetter__, Object.prototype.__lookupSetter__, Object.prototype.__proto__
~~~

السكربت بيعمل اتجاهين. السطر الأول: لكل اسم في القايمة، [[path.reduce]] بيمشي من [[globalThis]] خطوة خطوة ([[Object]] وبعدها [[prototype]])، و [[Object.hasOwn]] بيسأل آخر خطوة: الاسم ده عندك إنت، مش موروث؟ السطر التاني بالعكس: [[getOwnPropertyNames]] بيجيب كل اللي في Node، ونشيل منه اللي في القايمة.

٨ غلط من ٣٦، والبيانات بريئة. **القراية** هي الغلط:

1. [[Object.prototype.getPrototypeOf]]: الـ regex كان [[/prototype/i]]، واللينك [[#sec-object.getprototypeof]] فيه كلمة prototype جوه الاسم نفسه! المطلوب [[.prototype.]] بنقطتين.
2. [[Object.Object]]: ده الـ constructor، ليه صفحة لوحده. مش دالة.
3. [[defineGetter]]: المفتاح في الملف اسم مختصر. الاسم الحقيقي [[__defineGetter__]]، ومكتوب في اللينك.

---

## ٤. النسخة الصح

~~~js official.mjs
// node official.mjs Object     every method and property of a built-in object, from MDN's data
import fs from "node:fs";
const builtin = process.argv[2] ?? "Object";
const { __meta, javascript } = JSON.parse(fs.readFileSync("data.json", "utf8"));
const names = [];
for (const [key, { __compat: c }] of Object.entries(javascript.builtins[builtin])) {
  if (key === "__compat" || key === builtin || key.startsWith("@@")) continue;      // the object itself, its constructor, symbols
  const anchor = [c.spec_url].flat()[0]?.split("#")[1] ?? "";                         // sec-object.prototype.valueof
  const onPrototype = /^sec-\w+\.prototype[.-]|-instances-/.test(anchor);
  const real = anchor.match(/__\w+__$/)?.[0] ?? key;                                  // the key is "proto", the name is "__proto__"
  names.push({ name: $__bt$__{builtin}.$__{onPrototype ? "prototype." : ""}$__{real}$__bt, old: c.status.deprecated });
}
fs.writeFileSync("official.txt", names.map((n) => n.name + (n.old ? " (deprecated)" : "")).join("\n") + "\n");
console.log($__bt$__{names.length} names, data $__{__meta.version} from $__{__meta.timestamp.slice(0, 10)}$__bt);
~~~

- [[[c.spec_url].flat()[0]]]: اللينك ساعات نص وساعات قايمة. كده الاتنين واحد.
- [[/^sec-\w+\.prototype[.-]/]]: لازم [[.prototype]] ييجي بعد اسم الـ object على طول. والنص التاني من الـ regex، [[-instances-]]، عشان حاجات زي [[length]] بتاعة الـ Array: لينكها [[#sec-properties-of-array-instances-length]].
- بيطبع نسخة البيانات وتاريخها. القايمة دي بتتغير، والرقم من غير تاريخ ملوش معنى.

~~~text
35 names, data 8.1.14 from 2026-12-17
in the list, not in Node: none
in Node, not in the list: Object.length, Object.name, Object.prototype
~~~

التلاتة اللي في Node ومش في القايمة موجودين على **أي** function، مش بتوع [[Object]]. كده كل فرق ليه تفسير.

---

## ٥. والذاكرة عملت إيه؟

~~~js compare.mjs
import fs from "node:fs";
const read = (f) => fs.readFileSync(f, "utf8").trim().split(/\r?\n/).map((l) => l.split(" ")[0]);
const mine = read("memory.txt"), official = read("official.txt");
console.log("I invented:", mine.filter((n) => !official.includes(n)).join(", "));
const forgot = official.filter((n) => !mine.includes(n));
console.log($__btI forgot $__{forgot.length} of $__{official.length}:$__bt, forgot.join(", "));
~~~

~~~text
I invented: Object.clone, Object.merge
I forgot 18 of 35: Object.prototype.constructor, Object.prototype.__defineGetter__, Object.defineProperties, ...
~~~

(سطر [[I forgot]] أطول من كده، قصّيته.) نسيت النص، ومنهم [[Object.groupBy]] و [[Object.hasOwn]]، اللي الناس بتستخدمهم كل يوم. أما [[clone]] و [[merge]] فدوال مشهورة في مكتبات زي lodash، مش في [[Object]] نفسه. لو كنت حطيتهم في درس، القارئ هياخد [[TypeError]].

**عايز سطر شرح لكل اسم؟** خده من MDN برضه:

~~~js pages.mjs
// node pages.mjs Object.groupBy Object.hasOwn     the official one-line description of each
for (const name of process.argv.slice(2)) {
  const page = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/" + name.replace("prototype.", "").replace(".", "/");
  const res = await fetch(page + "/index.json");
  if (!res.ok) { console.log(name, "->", res.status); continue; }
  const { doc } = await res.json();
  console.log(doc.title, "|", doc.summary.replace(/\s+/g, " ").slice(0, 110));
  await new Promise((r) => setTimeout(r, 300));
}
~~~

~~~text node pages.mjs Object.groupBy Object.hasOwn Object.prototype.valueOf Object.clone
Object.groupBy() | The Object.groupBy() static method groups the elements of a given iterable according to the string values retu
Object.hasOwn() | The Object.hasOwn() static method returns true if the specified object has the indicated property as its own p
Object.prototype.valueOf() | The valueOf() method of Object instances converts the this value to an object. This method is meant to be over
Object.clone -> 404
~~~

الـ 404 في الآخر فحص مجاني لاسم مش موجود.

**عايز فهرس قسم كامل؟** نفس الـ JSON فيه [[doc.sidebarHTML]]، القايمة الجانبية بكل لينكاتها وعناوينها الرسمية:

~~~js section.mjs
// node section.mjs Web/HTML/Reference/Elements     every page under a section of MDN, with its official title
const section = process.argv[2];
const res = await fetch($__bthttps://developer.mozilla.org/en-US/docs/$__{section}/index.json$__bt);
if (!res.ok) throw new Error($__bt$__{res.status} $__{section}$__bt);
const { doc } = await res.json();
const text = (html) => html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const all = new Map([...doc.sidebarHTML.matchAll(/<a [^>]*href="([^"#]+)"[^>]*>(.*?)<\/a>/gs)].map((m) => [m[1], text(m[2])]));
const mine = [...all].filter(([url]) => url.startsWith($__bt/en-US/docs/$__{section}/$__bt));
console.log($__bt$__{mine.length} pages here, $__{all.size} in the whole menu$__bt);
for (const [url, title] of mine.slice(0, 5)) console.log(" ", title, "|", url.split("/").pop());
~~~

~~~text
$ node section.mjs Web/HTML/Reference/Elements
163 pages here, 260 in the whole menu
  <a> | a
  <abbr> | abbr
  <acronym> | acronym
  <address> | address
  <area> | area
~~~

العناوين جاية HTML، فـ [[text()]] بتشيل الـ tags، وبعدها تفك [[&lt;]] و [[&gt;]] (وإلا اسم العنصر يبان [[&lt;a&gt;]])، و [[&amp;]] آخر واحدة. والـ [[Map]] بيشيل اللينك المتكرر. والفلتر مهم: القايمة الجانبية بتاعة **كل** HTML، مش القسم بس.

ولو هتنشر النص نفسه: كلام MDN رخصته CC-BY-SA، يعني لازم تذكر المصدر.

---

## خلاصة

1. القايمة الكاملة ليها مصدر. دوّر على JSON قبل ما تنسخ من صفحة.
2. [[curl -sfL]]، وبص على حجم الملف.
3. بيانات رسمية + قراية غلط = قايمة غلط شكلها رسمي. لازم مصدر تاني.
4. اكتب نسخة البيانات وتاريخها جنب الرقم.`,
          deep: {
            why: "الذاكرة (وأي AI) بتطلّع اللي متكرر، مش الكامل. والنقص مبيبانش: محدش بيشتكي من سطر مش موجود.",
            how: R`[[__compat]] جوه كل مفتاح فيه: [[mdn_url]]، و [[spec_url]]، و [[status]] ([[deprecated]] و [[experimental]] و [[standard_track]])، و [[support]] لكل متصفح و Node. الموقع نفسه بيرسم جدول التوافق منها. وفيه مفاتيح مش أسامي أصلًا، ملاحظات عن سلوك (تمرين ٢). وساعات [[mdn_url]] فيه [[#]]، يعني قسم جوه صفحة تانية، زي [[JSON.json_superset]]. لو بتعمل درس لكل مفتاح، دي مش درس لوحدها.`,
            when: "منهج، أو ورقة مراجعة، أو autocomplete، أو قايمة دول أو عملات أو مناطق زمنية، أو «ندعم كل كذا».",
            mistakes: R`تنسخ من صفحة فتاخد نص القايمة اللي ظاهر. تعمل regex واسع على لينك. تثق في عدد لأنه «شكله معقول». وتجيب البيانات مرة وتنساها سنتين: احفظ السكربت جنب القايمة، مش القايمة بس.`
          },
          sol: R`قارن ملفك بـ [[compare.mjs]]. المهم مش الرقم، المهم **نوع** اللي نسيته: غالبًا الجديد ([[groupBy]] و [[hasOwn]]) والنادر ([[isExtensible]]). ولو سطر [[I invented]] طلع فاضي، برافو.`,
          ref: [
            { t: "MDN browser-compat-data: schema", url: "https://github.com/mdn/browser-compat-data/blob/main/schemas/compat-data-schema.md" },
            { t: "GitHub REST: get a tree", url: "https://docs.github.com/en/rest/git/trees#get-a-tree" },
            { t: "curl: --fail and --location", url: "https://curl.se/docs/manpage.html" },
            { t: "MDN: attributions and licensing", url: "https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license" }
          ],
          ci: [
            { os: ["ubuntu", "windows", "macos"], sh: "bash", run: R`cat > data.json <<'J'
{ "__meta": { "version": "lab", "timestamp": "2026-01-01T00:00:00Z" }, "javascript": { "builtins": { "Object": {
  "__compat": { "spec_url": "x#sec-object-objects", "status": { "deprecated": false } },
  "Object": { "__compat": { "spec_url": "x#sec-object-constructor", "status": { "deprecated": false } } },
  "getPrototypeOf": { "__compat": { "spec_url": "x#sec-object.getprototypeof", "status": { "deprecated": false } } },
  "valueOf": { "__compat": { "spec_url": "x#sec-object.prototype.valueof", "status": { "deprecated": false } } },
  "proto": { "__compat": { "spec_url": "x#sec-object.prototype.__proto__", "status": { "deprecated": true } } }
} } } }
J
cat > official1.mjs <<'JS'
// first try
import fs from "node:fs";
const data = JSON.parse(fs.readFileSync("data.json", "utf8"));
const names = Object.entries(data.javascript.builtins.Object).filter(([key]) => key !== "__compat")
  .map(([key, { __compat: c }]) => (/prototype/i.test(c.spec_url) ? "Object.prototype." : "Object.") + key);
fs.writeFileSync("official.txt", names.join("\n") + "\n");
console.log(names.length, "names");
JS
cat > official.mjs <<'JS'
// node official.mjs Object     every method and property of a built-in object, from MDN's data
import fs from "node:fs";
const builtin = process.argv[2] ?? "Object";
const { __meta, javascript } = JSON.parse(fs.readFileSync("data.json", "utf8"));
const names = [];
for (const [key, { __compat: c }] of Object.entries(javascript.builtins[builtin])) {
  if (key === "__compat" || key === builtin || key.startsWith("@@")) continue;      // the object itself, its constructor, symbols
  const anchor = [c.spec_url].flat()[0]?.split("#")[1] ?? "";                         // sec-object.prototype.valueof
  const onPrototype = /^sec-\w+\.prototype[.-]|-instances-/.test(anchor);
  const real = anchor.match(/__\w+__$/)?.[0] ?? key;                                  // the key is "proto", the name is "__proto__"
  names.push({ name: $__bt$__{builtin}.$__{onPrototype ? "prototype." : ""}$__{real}$__bt, old: c.status.deprecated });
}
fs.writeFileSync("official.txt", names.map((n) => n.name + (n.old ? " (deprecated)" : "")).join("\n") + "\n");
console.log($__bt$__{names.length} names, data $__{__meta.version} from $__{__meta.timestamp.slice(0, 10)}$__bt);
JS
cat > exists.mjs <<'JS'
// node exists.mjs     is every name in the list really there, in this Node?
import fs from "node:fs";
const names = fs.readFileSync("official.txt", "utf8").trim().split("\n").map((l) => l.split(" ")[0]);
const missing = names.filter((name) => {
  const path = name.split("."), last = path.pop();
  const owner = path.reduce((o, k) => o[k], globalThis);
  return !Object.hasOwn(owner, last);
});
const [builtin] = names[0].split("."), listed = new Set(names);
const extra = [["", globalThis[builtin]], ["prototype.", globalThis[builtin].prototype]].filter(([, o]) => o)
  .flatMap(([p, o]) => Object.getOwnPropertyNames(o).map((k) => $__bt$__{builtin}.$__{p}$__{k}$__bt))
  .filter((n) => !listed.has(n));
console.log("in the list, not in Node:", missing.join(", ") || "none");
console.log("in Node, not in the list:", extra.join(", ") || "none");
JS
node official1.mjs; node exists.mjs | head -1
node official.mjs; node exists.mjs | head -1; cat official.txt`, expect: ["not in Node: Object.Object, Object.prototype.getPrototypeOf, Object.prototype.proto", "3 names, data lab from 2026-01-01", "in the list, not in Node: none", "Object.prototype.__proto__ (deprecated)"] }
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** زميلك كتب في سكربت [[curl -s -o countries.json https://…/countries.json]]، وبعده بأسبوع الموقع نقل الملف. اكتب إيه اللي هيحصل في ٣ حالات: الموقع بيرد 301 للمكان الجديد، والموقع بيرد 404، والموقع بيرد 200 بصفحة HTML. وأنهي حالة [[-sfL]] **مش** هتمسكها؟`, done: "٣ إجابات، والحالة اللي محتاجة فحص زيادة.", sol: R`| الحالة | [[-s]] بس | [[-sfL]] |
|---|---|---|
| 301 | بيحفظ جسم التحويل، و exit 0 | بينزّل من المكان الجديد |
| 404 | بيحفظ صفحة الخطأ **فوق الملف القديم السليم**، و exit 0 | exit 22، والملف القديم زي ما هو |
| 200 بـ HTML | بيحفظ HTML | **بيحفظ HTML برضه** |

التالتة محتاجة تبص على المحتوى. والآمن تنزّل في ملف مؤقت، وتتأكد، وبعدين تبدّل:

~~~bash
curl -sfL -o new.json "$URL" && node -e 'JSON.parse(require("fs").readFileSync("new.json", "utf8"))' && mv new.json countries.json
~~~

أي خطوة تفشل، [[&&]] بتوقف، والملف القديم لسه شغال.` },
            { lvl: 'تطبيق', t: R`**الفروق ليها أنواع:** شغّل [[official.mjs]] و [[exists.mjs]] على [[Map]]. هيطلع ٤ أسامي «مش في Node». صنّفهم من [[data.json]]: غلطة في الـ regex بتاعنا، ولا مش اسم أصلًا، ولا دالة جديدة لسه مجتش عندك؟ واكتب نسخة بتقول ده لوحدها.`, done: "كل واحد من الأربعة ليه سبب، والسكربت بيقول الدالة الجديدة جاية في Node كام.", sol: R`~~~text node official.mjs Map && node exists.mjs     (Node 24.22.1)
14 names, data 8.1.14 from 2026-12-17
in the list, not in Node: Map.prototype.getOrInsert, Map.prototype.getOrInsertComputed, Map.key_equality_for_zeros, Map.size
in Node, not in the list: Map.length, Map.name, Map.prototype, Map.prototype.constructor, Map.prototype.size
~~~

- [[Map.size]] و [[Map.prototype.size]] في السطرين: **الـ regex**. اللينك [[#sec-get-map.prototype.size]]، فيه [[get-]] زيادة لأنها getter.
- [[key_equality_for_zeros]]: **مش اسم**. ملحوظة عن سلوك، ومكتوبة بـ [[_]].
- [[getOrInsert]] و [[getOrInsertComputed]]: **جديدة**. [[support.nodejs]] بيقول 26.

~~~js official2.mjs
// node official2.mjs Map     the same list, with the version of Node that has each name
import fs from "node:fs";
const builtin = process.argv[2] ?? "Map";
const { javascript } = JSON.parse(fs.readFileSync("data.json", "utf8"));
const here = process.versions.node.split(".").map(Number);
const older = (v) => { const [a, b = 0] = v.split(".").map(Number); return a < here[0] || (a === here[0] && b <= here[1]); };
for (const [key, { __compat: c }] of Object.entries(javascript.builtins[builtin])) {
  if (key === "__compat" || key === builtin || key.startsWith("@@")) continue;
  const anchor = [c.spec_url].flat()[0]?.split("#")[1] ?? "";
  if (/^[a-z]+(_[a-z]+)+$/.test(key)) { console.log("a note, not a name: ", key, "|", c.description); continue; }
  const onPrototype = /^sec-(get-)?\w+\.prototype[.-]|-instances-/.test(anchor);
  const since = [c.support.nodejs].flat()[0]?.version_added;
  const ready = typeof since === "string" && older(since.replace("≤", ""));
  if (!ready) console.log("not in this Node yet:", $__bt$__{builtin}.$__{onPrototype ? "prototype." : ""}$__{key}$__bt, "| Node", since || "none so far");
  if (key === "size") console.log("fixed:               ", $__bt$__{builtin}.$__{onPrototype ? "prototype." : ""}$__{key}$__bt);
}
~~~

~~~text node official2.mjs Map
not in this Node yet: Map.prototype.getOrInsert | Node 26.0.0
not in this Node yet: Map.prototype.getOrInsertComputed | Node 26.0.0
a note, not a name:  key_equality_for_zeros | Key equality for -0 and 0
fixed:                Map.prototype.size
~~~

الغلطة الشائعة إنك تشيل الأربعة عشان الفحص يخضر. اتنين منهم أهم حاجة في القايمة: دوال رسمية، ولو كتبتها في درس من غير رقم النسخة، القارئ هيجربها ومش هتشتغل.` },
            { lvl: 'تحدي', t: R`**كل ملفات ريبو بطلب واحد:** اكتب [[files.mjs]] بياخد [[owner/repo]] و pattern، ويطبع عدد الملفات المطابقة وأول ٥. وخد بالك من الريبوهات الضخمة: الرد فيه علامة بتقول إنه ناقص. لاقي ريبو العلامة فيه [[true]].`, done: "بيشتغل على ريبو عادي، وبيحذّرك مع ريبو ضخم، وبيقول 404 بوضوح مع اسم غلط.", sol: R`~~~js files.mjs
// node files.mjs owner/repo "<pattern>"     every matching path in a repo, with one request
const [repo, pattern] = process.argv.slice(2);
const res = await fetch($__bthttps://api.github.com/repos/$__{repo}/git/trees/HEAD?recursive=1$__bt);
if (!res.ok) throw new Error($__bt$__{res.status} $__{(await res.json()).message}$__bt);
const { tree, truncated } = await res.json();
if (truncated) console.error("WARNING: the list is cut, GitHub did not send every path");
const found = tree.filter((t) => t.type === "blob" && new RegExp(pattern).test(t.path));
console.log($__bt$__{found.length} of $__{tree.length} entries$__bt);
for (const { path } of found.slice(0, 5)) console.log(" ", path);
~~~

~~~text
$ node files.mjs mdn/browser-compat-data '^css/properties/.*grid.*\.json$'
16 of 3456 entries
  css/properties/-webkit-line-grid.json
  css/properties/grid-area.json
  css/properties/grid-auto-columns.json
  css/properties/grid-auto-flow.json
  css/properties/grid-auto-rows.json
$ node files.mjs torvalds/linux '^Documentation/.*\.rst$'
WARNING: the list is cut, GitHub did not send every path
4119 of 71340 entries
  ...
~~~

- [[recursive=1]] بيجيب كل المستويات. الـ endpoint التاني [[/contents/<folder>]] بيجيب فولدر واحد، فهتبعت طلب لكل فولدر.
- **[[truncated]] هي أهم سطر.** ريبو Linux أكبر من اللي GitHub بيبعته في رد واحد. من غير الفحص، ٤١١٩ كان هيبان رقم نهائي، وهو أقل من الحقيقة. نفس فكرة الدرس: الرد شكله كامل ومش كامل.
- [[type === "blob"]] يعني ملف. الفولدر نوعه [[tree]].

من غير تسجيل دخول، GitHub بيسمح بعدد محدود من الطلبات في الساعة (٦٠ حسب الـ docs). هنا طلب واحد بيكفي.` }
          ]
        },
        {
          cmd: "فاحص اللينكات الميتة",
          title: R`كل لينك في الدروس شغال؟ والصفحة اللي بتفتح مش هي، والعنوان اللي اتنقل، والـ anchor اللي اختفى`,
          pre: [{ to: "web/Status codes", why: R`الفرق بين 200 و 301 و 302 و 404` }, { to: "js/Promise.all و allSettled", why: R`كذا طلب في نفس الوقت` }, { to: "web/الرابط بيرجّع 200 والملف مش موجود", why: R`ليه الـ 200 مش دليل لوحده` }],
          learn: R`تلم اللينكات من ملفات Markdown، وتفحص كل صفحة مرة بـ ٤ عمّال، وتفرّق بين ميت ومتنقل و «معرفتش أحكم»، وتتأكد إن الـ [[#anchor]] لسه موجود، وتصلّح المصدر من غير ما الـ diff ينفجر.`,
          out: R`أول نسخة (٧ سطور) غلطت في ٦ لينكات من ١٢. الأداة بتقول على ٩ صفحات: ٧ محتاجين بصّة، وكل واحد معاه السبب والملف.`,
          desc: R`موقع دروس فيه مئات اللينكات لمراجع برّه. المواقع بتنقل صفحاتها من غير ما تقولك، والقارئ بيدوس ويلاقي «مش موجود».

«ابعت طلب وشوف 200» بتاخد ٧ سطور. وبتغلط في الناحيتين: بتقول «ميت» على شغال، و «تمام» على لينك بيودّي في حتة غلط.`,
          example: R`node links.mjs docs
node moved.mjs sources.json
git diff --stat`,
          lines: [
            R`كل لينك في ملفات [[.md]] اللي في الفولدر، وكل صفحة بتتطلب مرة. بيخرج بـ 1 لو فيه حاجة تتصلّح، و 2 لو ملقاش لينكات أصلًا.`,
            R`العنوان القديم يبقى الجديد في ملف الداتا، ومفيش حرف تاني يتغيّر.`,
            R`التأكيد: سطر واحد اتغيّر، مش الملف كله.`,
          ],
          try: R`افتح README في مشروعك، ودوس على ٣ لينكات فيهم [[#]]. الصفحة وقفت عند العنوان، ولا فضلت في أولها؟`,
          sol: R`لو فضلت في أولها، الـ anchor اختفى: العنوان اتغيّر أو اتقسم لصفحتين. المتصفح مبيقولش حاجة، وأي فحص بالـ status بيقول 200.

اتشغّل على Node 24.22 على ويندوز. [[fs.globSync]] محتاجة Node 22 أو أحدث.`,
          flag: "script",
          deep: {
            why: R`لينك ميت في درس أو README بيقول للقارئ «الكلام ده قديم». ومحدش بيبلّغ عنه: بيقفل الصفحة وبيمشي.`,
            how: R`٣ خطوات منفصلة: **لمّ** (نص ← عناوين من غير تكرار)، و**اسأل** (كل صفحة مرة، بمهلة، ومن غير ما تمشي ورا التحويل)، و**احكم** (٥ أحكام مش ٢).

أهم حكم هو [[ASK]]: «معرفتش». موقع رفض السكربت بـ 403 ممكن يكون شغال عند الناس. لو كتبته «ميت»، حد هيشيل لينك سليم.`,
            when: R`كل أسبوع في CI بجدول. مش مع كل commit: مواقع الناس بتقع، وتعديلك مالوش ذنب يبقى أحمر.`,
            mistakes: R`[[Promise.all]] على ٥٠٠ لينك مرة واحدة: الموقع هيحظرك. [[HEAD]] بدل [[GET]]: أسرع، بس مش هتشوف الـ anchor. تصلّح الملف المتولّد بدل مصدره. و [[JSON.parse]] ثم [[stringify]] عشان تغيّر سطر.`
          },
          teach: R`## موقع مرجعي فيه عيوب المواقع الحقيقية

سيرفر محلي، عشان نعرف الإجابة الصح قبل ما نفحص:

~~~js site.mjs
// a small reference site with the bad habits of real ones
import http from "node:http";

const html = (body) => [200, {}, $__bt<!doctype html><title>المرجع</title>$__{body}$__bt];
let open = 0, most = 0;

function answer(path, req) {
  if (path === "/guide") return html($__bt<h2 id=start>البداية</h2><h2 id="التركيب">التركيب</h2><p>$__{"شرح ".repeat(300)}</p>$__bt);
  if (path === "/spec-1999") return html($__bt<a name="chapter-4"></a><h2>الفصل الرابع</h2><p>$__{"text ".repeat(300)}</p>$__bt);
  if (path === "/manual") return [301, { location: "/guide" }, ""];
  if (path === "/forms") {
    const lang = req.headers["accept-language"] ?? "*";     // "*" means: any language
    if (lang !== "*" || req.url.includes("lang=")) return html("شرح الفورم ".repeat(100));
    return [302, { location: "/forms?lang=" + ["sv", "ko", "pt"][Math.floor(Math.random() * 3)] }, ""];
  }
  if (path === "/api") return [200, {}, '<title>Moved</title><script>location.replace("/guide")</script>'];
  if (path === "/circle") return [302, { location: "/circle" }, ""];
  if (path === "/robots-only") return [403, {}, "no robots"];
  if (path === "/slow") return null;                      // never answers
  return [404, {}, "not here"];
}
http.createServer(async (req, res) => {
  most = Math.max(most, ++open);
  res.on("close", () => { open--; });
  await new Promise((r) => setTimeout(r, 120));
  const { pathname } = new URL(req.url, "http://x");
  if (pathname === "/most") { res.end(String(most)); most = 0; return; }
  const a = answer(pathname, req);
  if (a) res.writeHead(a[0], { "content-type": "text/html; charset=utf-8", ...a[1] }).end(a[2]);
}).listen(4390, "127.0.0.1", () => console.log("http://127.0.0.1:4390"));
~~~

وملفين دروس:

~~~md docs/html.md
# الصفحة

ابدأ من [الدليل](http://127.0.0.1:4390/guide#start)، وبعدين [التركيب](http://127.0.0.1:4390/guide#%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A%D8%A8).
والدليل كله هنا: http://127.0.0.1:4390/guide.
الفورم: <http://127.0.0.1:4390/forms>، وكل دالة في [المرجع](http://127.0.0.1:4390/api).
~~~

~~~md docs/old.md
# مراجع قديمة

- [الكتاب](http://127.0.0.1:4390/manual)
- [المواصفة](http://127.0.0.1:4390/spec-1999#chapter-4)
- [الدليل، الاختبارات](http://127.0.0.1:4390/guide#testing)
- [الملحق](http://127.0.0.1:4390/appendix)
- [الدايرة](http://127.0.0.1:4390/circle) و [البطيء](http://127.0.0.1:4390/slow) و [المقفول](http://127.0.0.1:4390/robots-only)
~~~

[[%D8%A7…]] دي كلمة «التركيب» مكتوبة زي ما بتتكتب في العناوين (كل حرف عربي ٢ byte، وكل byte بـ [[%]]).

---

## النسخة الأولى: ٧ سطور

~~~js first.mjs
import fs from "node:fs";

const files = fs.globSync("docs/**/*.md");
const links = files.flatMap((f) => fs.readFileSync(f, "utf8").match(/https?:\/\/[^\s<>()"']+/g) ?? []);
for (const link of links) {
  const r = await fetch(link, { signal: AbortSignal.timeout(2000) }).catch((e) => ({ status: e.name }));
  console.log(r.status === 200 ? "ok  " : "DEAD", r.status, link);
}
~~~

~~~text node first.mjs (و node site.mjs شغال في ترمنال تاني)
ok   200 http://127.0.0.1:4390/guide#start
ok   200 http://127.0.0.1:4390/guide#%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A%D8%A8
DEAD 404 http://127.0.0.1:4390/guide.
ok   200 http://127.0.0.1:4390/forms
ok   200 http://127.0.0.1:4390/api
ok   200 http://127.0.0.1:4390/manual
ok   200 http://127.0.0.1:4390/spec-1999#chapter-4
ok   200 http://127.0.0.1:4390/guide#testing
DEAD 404 http://127.0.0.1:4390/appendix
DEAD TimeoutError http://127.0.0.1:4390/circle
DEAD TimeoutError http://127.0.0.1:4390/slow
DEAD 403 http://127.0.0.1:4390/robots-only
~~~

شكله مقنع. راجعه على السيرفر:

| اللينك | قال | الحقيقة |
|---|---|---|
| [[/guide.]] | ميت | شغال. النقطة بتاعة الجملة مش بتاعة اللينك |
| [[/robots-only]] | ميت | بيرفض السكربتات، والناس بتفتحه |
| [[/slow]] | ميت | مردّش في ثانيتين. مش نفس الكلام |
| [[/manual]] | تمام | اتنقل، و [[fetch]] مشيت ورا التحويل من غير ما تقول |
| [[/guide#testing]] | تمام | الصفحة موجودة، والمكان لأ |
| [[/api]] | تمام | صفحة من سطر بتنقلك بـ JavaScript |

---

## الأداة

~~~js links.mjs
// node links.mjs <folder>: every link of the .md files, checked once.  0: all fine, 1: something to fix, 2: nothing to check
import fs from "node:fs";
import path from "node:path";

const AT_ONCE = 4, WAIT = 2000, SMALL = 300;
const LINK = /https?:\/\/(?:[^\s<>()"']|\([^\s<>()]*\))+/g;      // one pair of ( ) may be part of the address
const root = process.argv[2] ?? "docs";
const report = [];

// 1. collect: page -> Map(anchor -> files that use it)
const pages = new Map();
for (const file of fs.globSync("**/*.md", { cwd: root })) {
  for (const [raw] of fs.readFileSync(path.join(root, file), "utf8").matchAll(LINK)) {
    let url, anchor;
    try {
      url = new URL(raw.replace(/[.,;:!؟،؛]+$/, ""));           // the full stop belongs to the sentence
      anchor = decodeURIComponent(url.hash.slice(1));
    } catch { report.push(["BAD", raw, "not an address", [file]]); continue; }
    url.hash = "";
    if (!pages.has(url.href)) pages.set(url.href, new Map());
    const anchors = pages.get(url.href);
    anchors.set(anchor, [...(anchors.get(anchor) ?? []), file]);
  }
}
if (!pages.size && !report.length) { console.error($__btno links in $__{root}: wrong folder?$__bt); process.exit(2); }

// 2. ask: one page, one answer
async function ask(url) {
  try {
    const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(WAIT), headers: { "accept-language": "ar,en;q=0.8" } });
    if (r.status >= 300 && r.status < 400) {
      const to = new URL(r.headers.get("location") ?? "", url).href;
      return to === url ? { say: "DEAD", why: "goes round to itself" } : { say: "MOVED", why: to };
    }
    if (r.status === 404 || r.status === 410) return { say: "DEAD", why: r.status };
    if (r.status !== 200) return { say: "ASK", why: $__bt$__{r.status}, open it by hand$__bt };
    return { say: "ok", body: await r.text() };
  } catch (e) {
    return { say: "ASK", why: e.name === "TimeoutError" ? $__btno answer in $__{WAIT / 1000}s$__bt : e.cause?.code ?? e.message };
  }
}
const escape = (s) => s.replace(/[.*+?^$__{}()|[\]\\]/g, "\\$&");
const has = (body, anchor) => new RegExp($__bt\\s(?:id|name)\\s*=\\s*(["']?)$__{escape(anchor)}\\1(?=[\\s>/])$__bt).test(body);

// 3. a few workers take the next page from one counter
const list = [...pages];
let next = 0;
async function worker() {
  while (next < list.length) {
    const [url, anchors] = list[next++];
    const { say, why, body } = await ask(url);
    if (say !== "ok") { report.push([say, url, why, [...anchors.values()].flat()]); continue; }
    if (body.length < SMALL) report.push(["LOOK", url, $__btonly $__{body.length} characters: $__{body.match(/<title>(.*?)<\/title>/)?.[1] ?? "no title"}$__bt, [...anchors.values()].flat()]);
    for (const [anchor, files] of anchors) if (anchor && !has(body, anchor)) report.push(["ANCHOR", $__bt$__{url}#$__{anchor}$__bt, "the page is fine, the place is not in it", files]);
  }
}
await Promise.all(Array.from({ length: AT_ONCE }, worker));

for (const [say, url, why, files] of report.sort()) console.log(say.padEnd(7), url, "\n         ", why, "| in", [...new Set(files)].join(", "));
console.log($__bt$__{list.length} pages, $__{report.length} to look at$__bt);
process.exitCode = report.length ? 1 : 0;
~~~

### ١. اللم

- [[LINK]]: العنوان بيقف عند مسافة أو قوس أو علامة تنصيص. والجزء التاني [[\([^\s<>()]*\)]] بيسمح بزوج أقواس جواه، لأن عناوين زي [[/Set_(math)]] موجودة.
- [[/[.,;:!؟،؛]+$/]]: علامات الترقيم في الآخر بتاعة الجملة.
- [[url.hash]] هو اللي بعد [[#]]. بنشيله من العنوان ونحتفظ بيه لوحده، لأن [[#]] عمرها ما بتتبعت للسيرفر. فتلات لينكات لنفس الصفحة = طلب واحد.
- [[decodeURIComponent]] بترجّع [[%D8…]] عربي. وبترمي خطأ مع [[#100%]]، فلينك واحد مكتوب غلط كان هيوقّع الأداة كلها. عشان كده [[BAD]].

### ٢. السؤال

- [[redirect: "manual"]]: متمشيش ورا التحويل، قولّي رايح فين. و [[new URL(location, url)]] لأن [[location]] ممكن ييجي [[/guide]] بس.
- [[accept-language]]: شوف الفرق:

~~~text curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://127.0.0.1:4390/forms (٣ مرات)
302 http://127.0.0.1:4390/forms?lang=pt
302 http://127.0.0.1:4390/forms?lang=sv
302 http://127.0.0.1:4390/forms?lang=sv
~~~

~~~text نفسه ومعاه -H 'accept-language: ar,en;q=0.8'
200
~~~

المتصفح بيبعت لغة صاحبه، و [[curl]] مبيبعتش حاجة، و [[fetch]] بتاعة Node بتبعت [[accept-language: *]]، يعني «أي لغة». فالموقع بيخمّن. شيلنا الـ [[headers]] من [[links.mjs]] وشغّلناها مرتين:

~~~text node links.mjs docs من غير accept-language (سطر الفورم بس)
MOVED   http://127.0.0.1:4390/forms 
          http://127.0.0.1:4390/forms?lang=pt | in html.md
MOVED   http://127.0.0.1:4390/forms 
          http://127.0.0.1:4390/forms?lang=sv | in html.md
~~~

«اتنقل» على لينك سليم، وكل مرة بعنوان مختلف.

- المهلة، ورفض الاتصال، و 403 و 500: كلهم [[ASK]]. الميت المؤكد 404 و 410 وبس.

### ٣. الـ anchor

[[has]] بتدوّر على [[id=]] **أو** [[name=]]: صفحات قديمة بتكتب [[<a name="chapter-4">]]. وعلامات التنصيص اختيارية، لأن HTML المضغوط بيكتب [[id=start]]. و [[(?=[\s>/])]] عشان [[#star]] ميعدّيش على [[id=start]].

### ٤. العمّال

[[next]] عدّاد واحد، و ٤ دوال [[worker]] كل واحدة بتاخد الرقم اللي عليه الدور. مفيش طابور ولا مكتبة: Node بينفّذ JavaScript في خط واحد، فـ [[list[next++]]] مبتتقسمش بين اتنين. السيرفر بيعدّ أقصى طلبات مفتوحة: طلعت **4** بالظبط.

~~~text node links.mjs docs
ANCHOR  http://127.0.0.1:4390/guide#testing 
          the page is fine, the place is not in it | in old.md
ASK     http://127.0.0.1:4390/robots-only 
          403, open it by hand | in old.md
ASK     http://127.0.0.1:4390/slow 
          no answer in 2s | in old.md
DEAD    http://127.0.0.1:4390/appendix 
          404 | in old.md
DEAD    http://127.0.0.1:4390/circle 
          goes round to itself | in old.md
LOOK    http://127.0.0.1:4390/api 
          only 63 characters: Moved | in html.md
MOVED   http://127.0.0.1:4390/manual 
          http://127.0.0.1:4390/guide | in old.md
9 pages, 7 to look at
~~~

١٢ لينك بقوا ٩ صفحات، والوقت من ٥٫٨ ثانية لـ ٢٫٣ (المهلة لوحدها ٢).

### هاجمها

~~~md odd/odd.md
[نسبة](http://127.0.0.1:4390/guide#100%) و https:// لوحدها
[قوس](http://127.0.0.1:4390/guide_(old)) و (شوف http://127.0.0.1:4390/guide)
[بدايات](http://127.0.0.1:4390/guide#star) و [مش شغال](http://127.0.0.1:4999/x)
~~~

~~~text node links.mjs odd ، وبعدها على فولدر فاضي
ANCHOR  http://127.0.0.1:4390/guide#star 
          the page is fine, the place is not in it | in odd.md
ASK     http://127.0.0.1:4999/x 
          ECONNREFUSED | in odd.md
BAD     http://127.0.0.1:4390/guide#100% 
          not an address | in odd.md
DEAD    http://127.0.0.1:4390/guide_(old) 
          404 | in odd.md
3 pages, 4 to look at

no links in empty: wrong folder?
exit 2
~~~

الفولدر الفاضي بيقول «غلط» مش «كله تمام»: لو حد غيّر اسم [[docs]]، الفحص كان هيفضل أخضر للأبد.

**اللي لسه مش شايفاه:** دايرة من صفحتين (أ بتودّي لـ ب، و ب لـ أ) بتطلع [[MOVED]] مش [[DEAD]]. وصفحة بيبنيها JavaScript مفيهاش [[id]] في الـ HTML، فالـ anchor بتاعها هيطلع [[ANCHOR]] وهو شغال. ولينكات أمثلة زي [[http://localhost:3000]] هتطلع [[ASK]]. دي أحكام «بص عليها»، مش «امسح».

---

## التصليح: المصدر، ومن غير ضوضاء

في مشاريع كتير صفحة اللينكات مش مكتوبة بالإيد، بتتولّد من ملف داتا. [[mksrc.mjs]] بيعمل ملف داتا للتجربة فيه ٢٠٠ مرجع، و [[build.mjs]] بيولّد منه [[pages/list.md]]:

~~~js mksrc.mjs
// builds a data file like the ones people keep by hand: one record on one line
import fs from "node:fs";
const names = ["guide", "manual", "manual-2", "forms", "spec-1999"];
const rows = Array.from({ length: 200 }, (_, i) => $__bt  { "id": $__{i + 1}, "title": "مرجع $__{i + 1}", "url": "http://127.0.0.1:4390/$__{names[i % 5]}$__{i < 5 ? "" : "?v=" + i}" }$__bt);
fs.writeFileSync("sources.json", "[\n" + rows.join(",\n") + "\n]\n");
~~~

~~~js build.mjs
import fs from "node:fs";
const rows = JSON.parse(fs.readFileSync("sources.json", "utf8"));
fs.mkdirSync("pages", { recursive: true });
fs.writeFileSync("pages/list.md", rows.map((r) => $__bt- [$__{r.title}]($__{r.url})$__bt).join("\n") + "\n");
~~~

(شغّلهم في فولدر git جديد، واعمل commit لـ [[sources.json]] عشان الـ diff يبان.) لو صلّحت [[list.md]] بإيدك، أول [[node build.mjs]] هيرجّع القديم. صلّح [[sources.json]]. وأول محاولة:

~~~js by-parse.mjs
import fs from "node:fs";
const rows = JSON.parse(fs.readFileSync("sources.json", "utf8"));
for (const r of rows) if (r.url === "http://127.0.0.1:4390/manual") r.url = "http://127.0.0.1:4390/guide";
fs.writeFileSync("sources.json", JSON.stringify(rows, null, 2));
~~~

~~~text node by-parse.mjs ، وبعدها git diff --stat
 sources.json | 1202 ++++++++++++++++++++++++++++++++++++++++++++++++----------
 1 file changed, 1001 insertions(+), 201 deletions(-)
~~~

لينك واحد اتغيّر، و ١٠٠١ سطر في الـ diff: [[stringify]] كتبت الملف بتنسيقها هي. محدش هيراجع ده، ولو فيه غلطة مش هتبان. استبدل كنص:

~~~js moved.mjs
// node moved.mjs <file.json>: old address -> new address, and nothing else in the file changes
import fs from "node:fs";

const MOVED = { "http://127.0.0.1:4390/manual": "http://127.0.0.1:4390/guide" };
const file = process.argv[2];
let text = fs.readFileSync(file, "utf8"), n = 0;
for (const [old, now] of Object.entries(MOVED)) {
  const parts = text.split(JSON.stringify(old));          // with its quotes: /manual never touches /manual-2
  n += parts.length - 1;
  text = parts.join(JSON.stringify(now));
}
JSON.parse(text);                                         // still JSON, or stop before writing
fs.writeFileSync(file, text);
console.log(n, "changed");
if (!n) process.exitCode = 1;
~~~

~~~text git checkout sources.json ، وبعدها node moved.mjs sources.json ، و git diff -U0 (مختصر)
1 changed
-  { "id": 2, "title": "مرجع 2", "url": "http://127.0.0.1:4390/manual" },
+  { "id": 2, "title": "مرجع 2", "url": "http://127.0.0.1:4390/guide" },
~~~

[[JSON.stringify(old)]] بتحط علامات التنصيص حوالين العنوان، فـ [["…/manual"]] مبتلمسش [["…/manual-2"]]. جرّبنا [[replaceAll]] من غيرها: ٨٠ سطر اتغيّروا بدل واحد، و ٤٠ منهم بقوا [[/guide-2]]، صفحة عمرها ما كانت موجودة. و [[JSON.parse(text)]] قبل الكتابة: لو النص بقى مش JSON، بيقف والملف زي ما هو.

---

## الخلاصة

- خمس أحكام: ميت، اتنقل، المكان اختفى، بص عليه، معرفتش. «200 ولا لأ» بتغلط في الناحيتين.
- صفحة واحدة = طلب واحد، و ٤ مع بعض، وبمهلة.
- ابعت [[accept-language]].
- صلّح المصدر، كنص، وشوف [[git diff --stat]].
- صفر لينكات = غلطة، مش نجاح.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** غيّر [[AT_ONCE]] لـ 1 وبعدين لـ 9، وشغّل بـ [[time]]. الوقت هيبقى كام في كل مرة؟ (كل رد بياخد ١٢٠ مللي، والبطيء ٢ ثانية.) وليه مش ٩ أسرع بكتير؟`, done: R`٣ أرقام، وجملة بتقول إيه اللي بيحدد الوقت بعد ٤ عمّال.`, sol: R`~~~text time node links.mjs docs
AT_ONCE = 1    real 0m3.274s
AT_ONCE = 4    real 0m2.380s
AT_ONCE = 9    real 0m2.197s
~~~

- **عامل واحد:** ٨ ردود × ١٢٠ مللي + ثانيتين للبطيء ≈ ٣ ثواني.
- **٤ و ٩:** الاتنين واقفين عند ثانيتين، لأن الوقت الكلي مينزلش عن أبطأ طلب. زيادة العمّال مبتعملش حاجة غير إنها بتتقل على الموقع.

لو عايزه أسرع، المهلة هي اللي تتلمس، مش العمّال. وده بتمن: مواقع بطيئة شغالة هتطلع [[ASK]].` },
            { lvl: 'تطبيق', t: R`**ابني:** استثناءات ليها سبب وليها آخر. ملف [[ignore.json]] فيه [[url]] و [[why]] و [[until]]. اللينك اللي فيه ميطلعش في التقرير لحد التاريخ ده، وبعدها يرجع. واستثناء على لينك مبقاش موجود في الدروس يتقال عليه.`, done: R`[[robots-only]] اختفى من التقرير، والاستثناء المنتهي رجّع [[slow]]، والاستثناء اللي ملوش لينك اتطبع.`, sol: R`~~~json ignore.json
[
  { "url": "http://127.0.0.1:4390/robots-only", "why": "بيرفض السكربتات. اتفتح باليد 2026-12-20 وشغال", "until": "2099-01-01" },
  { "url": "http://127.0.0.1:4390/slow", "why": "صيانة عندهم", "until": "2026-06-01" },
  { "url": "http://127.0.0.1:4390/deleted-page", "why": "بيرجّع 500 ساعات", "until": "2099-01-01" }
]
~~~

بعد [[await Promise.all(…)]] في [[links.mjs]]، ومكان [[for]] اللي بتطبع وسطر العدد وسطر [[exitCode]]:

~~~js links.mjs (آخر الملف)
const today = new Date().toISOString().slice(0, 10);
const ignore = JSON.parse(fs.readFileSync("ignore.json", "utf8"));
const quiet = new Set(ignore.filter((x) => x.until >= today).map((x) => x.url));
const left = report.filter(([, url]) => !quiet.has(url));

for (const [say, url, why, files] of left.sort()) console.log(say.padEnd(7), url, "\n         ", why, "| in", [...new Set(files)].join(", "));
for (const x of ignore) if (!pages.has(x.url.split("#")[0])) console.log("UNUSED ", x.url, "\n          not in any file now, delete it from ignore.json");
console.log($__bt$__{list.length} pages, $__{left.length} to look at, $__{report.length - left.length} ignored$__bt);
process.exitCode = left.length ? 1 : 0;
~~~

~~~text node links.mjs docs (آخر الناتج)
UNUSED  http://127.0.0.1:4390/deleted-page 
          not in any file now, delete it from ignore.json
9 pages, 6 to look at, 1 ignored
~~~

- [[split("#")[0]]]: الصفحات متخزّنة من غير الـ anchor، فاستثناء على [[/guide#testing]] من غيرها كان هيشتغل **و** يتقال عليه «مبيتستخدمش».
- [[until]] نص بالشكل سنة-شهر-يوم، فالمقارنة بـ [[>=]] صح من غير [[Date]].
- [[why]] إجباري في الـ review: «403» مش سبب، «اتفتح باليد يوم كذا وشغال» سبب.
- الغلطة الشائعة قايمة استثناءات بتكبر ومبتنقصش. التاريخ بيخليها تتراجع لوحدها.` },
            { lvl: 'تحدي', t: R`**اختبار للأداة نفسها:** من غير ما تلمس [[site.mjs]]. اكتب [[links.test.mjs]] بيشغّل سيرفر على بورت فاضي، ويعمل فولدر مؤقت فيه ملف [[.md]]، ويشغّل [[links.mjs]] كأمر، ويتأكد من: لينك سليم = خروج 0، و anchor ناقص = خروج 1، وفولدر فاضي = خروج 2.`, done: R`٤ اختبارات خُضر، ولو شلت سطر [[has(body, anchor)]] واحد منهم بيقع.`, sol: R`~~~js links.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";

let server, base, folder;
before(async () => {
  server = http.createServer((req, res) => (req.url === "/page" ? res.end($__bt<h2 id="here">x</h2>$__{"text ".repeat(100)}$__bt) : res.writeHead(404).end()));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = "http://127.0.0.1:" + server.address().port;
  folder = fs.mkdtempSync(path.join(os.tmpdir(), "links-"));
});
after(() => { server.close(); server.closeAllConnections(); fs.rmSync(folder, { recursive: true }); });

function check(text) {
  fs.writeFileSync(path.join(folder, "a.md"), text);
  return new Promise((done) => execFile(process.execPath, ["links.mjs", folder], (error, out, err) => done({ code: error?.code ?? 0, says: out + err })));
}
test("a good page and a good place: 0", async () => {
  assert.equal((await check($__bt[a]($__{base}/page#here)$__bt)).code, 0);
});
test("the place is not in the page: 1", async () => {
  const { code, says } = await check($__bt[a]($__{base}/page#gone)$__bt);
  assert.equal(code, 1);
  assert.match(says, /^ANCHOR/);
});
test("the page is gone: 1", async () => {
  const { code, says } = await check($__btsee $__{base}/nothing.$__bt);
  assert.equal(code, 1);
  assert.match(says, /^DEAD .*\/nothing /);
});
test("no links at all: 2, not a green light", async () => {
  assert.equal((await check("كلام من غير لينكات")).code, 2);
});
~~~

~~~text node --test links.test.mjs
✔ a good page and a good place: 0 (180.2498ms)
✔ the place is not in the page: 1 (144.6092ms)
✔ the page is gone: 1 (134.2884ms)
✔ no links at all: 2, not a green light (72.7617ms)
~~~

- [[listen(0)]]: النظام بيختار بورت فاضي، فالاختبار ميتخانقش مع حاجة شغالة.
- [[execFile]] مش [[spawnSync]]: السيرفر في **نفس** البروسيس. [[spawnSync]] بتوقّف Node كله لحد ما الأمر يخلص، فالسيرفر مش هيرد، وكل اللينكات هتطلع [[no answer]]. دي الغلطة اللي بتضيّع ساعة هنا.
- بنتأكد من كود الخروج **ومن** الكلمة، لأن أداة وقعت بـ [[SyntaxError]] بتخرج بـ 1 برضه.` },
          ],
          ref: [
            { t: "MDN: Request.redirect", url: "https://developer.mozilla.org/en-US/docs/Web/API/Request/redirect" },
            { t: "MDN: Accept-Language", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language" },
            { t: "MDN: Location", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Location" },
            { t: "MDN: AbortSignal.timeout()", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`import http from "node:http";
const server = http.createServer((q, s) => (q.url === "/old" ? s.writeHead(301, { location: "/new" }).end() : s.end('<h2 id=start>x</h2>')));
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
const followed = await fetch(base + "/old"), asked = await fetch(base + "/old", { redirect: "manual" });
const body = await followed.text(), has = (a) => new RegExp("\\s(?:id|name)\\s*=\\s*([\"']?)" + a + "\\1(?=[\\s>/])").test(body);
console.log(followed.status, "|", asked.status, new URL(asked.headers.get("location"), base).pathname, "|", has("start"), has("star"));
server.close(); server.closeAllConnections();`, expect: [R`200 | 301 /new | true false`] },
          ],
        },
      ]
    }
]);
