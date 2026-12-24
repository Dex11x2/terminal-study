// تكملة تاب node: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/node/01.js (شرح حقول الدرس في أوله)
MORE("node", [
    {
      t: "الشغل اليومي",
      l: 2,
      n: "البيئة، والبورتات، والمكتبات لما تبوظ، ومديرين الباكدجات التانيين",
      projects: [
        { lvl: 'صغير', t: R`فاحص الـ .env`, what: R`[[env-check.mjs]] بيقرا [[.env.example]] و [[.env]] بـ [[util.parseEnv]]، ويطبع المفاتيح الناقصة من [[.env]] والزيادة اللي مش في المثال، ويخرج بـ 1 لو فيه ناقص. ومن غير ما يطبع ولا قيمة (أسرار). من درس .env.`, done: R`لو شلت [[DATABASE_URL]] من [[.env]] بيطبع «ناقص: DATABASE_URL» و exit 1، ولو كله موجود بيطبع «تمام» و exit 0، و [[grep]] على الناتج مفيهوش ولا قيمة سر.` },
        { lvl: 'صغير', t: R`سيرفر بيدوّر على بورت فاضي`, what: R`سيرفر [[node:http]] بيبدأ من [[PORT]] أو 3000، ولو [[EADDRINUSE]] يجرّب البورت اللي بعده لحد ٥ مرات، ويطبع البورت اللي اشتغل عليه، ولو كلهم مشغولين يطبع رسالة واضحة ويخرج بـ 1. من درس البورت مشغول.`, done: R`وسيرفر تاني ماسك 3456، سيرفرك بيطبع «3456 مشغول، بجرّب 3457» وبعدها «شغال على 3457».` },
        { lvl: 'متوسط', t: R`تقرير صحة المكتبات الأسبوعي`, what: R`سكربت بيشغّل [[npm outdated --json]] و [[npm audit --json]] بـ [[spawnSync]] (الاتنين بيخرجوا بـ 1 لما فيه حاجة، فمتعتبرهوش فشل)، ويطلّع Markdown فيه جدول المكتبات القديمة (current/wanted/latest) وعدد الثغرات لكل severity. من درس outdated / update / audit.`, done: R`على مشروع فيه [[ms@2.0.0]] و [[lodash@4.17.20]] التقرير فيه سطرين في الجدول وسطر «high: 1»، وعلى مشروع محدّث بيقول «كله محدّث، 0 ثغرات».` },
        { lvl: 'متوسط', t: R`مكتبة اختبارات لمشروع قديم`, what: R`خد ملف فيه ٣–٥ دوال من مشروع قديم عندك واكتبله ملف [[*.test.js]] بـ [[node:test]] و [[node:assert/strict]]: حالة عادية وحالة طرفية لكل دالة، و [[mock.fn]] لأي دالة بتبعت حاجة برا، وسكربت [[test]] و [[test:cov]] بـ [[--experimental-test-coverage]]. من درس node --test.`, done: R`[[npm test]] بيعدّي، و [[test:cov]] بيطبع جدول الـ coverage و funcs % فوق 80، ولو بوّظت سطر في دالة بالقصد اختبار واحد على الأقل بيقع.` },
        { lvl: 'كبير', t: R`npm doctor للفريق`, what: R`أداة [[npm-health.mjs]] بتجمع في تقرير واحد: نسخ Node و npm، وفيه lock ولا لأ و [[npm ci --dry-run]] بيعدّي ولا لأ، و [[npm ls --all --json]] فيه [[problems]] ولا لأ، والمكتبات المتكررة بنسخ مختلفة (زي [[ms@2.0.0]] و [[ms@2.1.3]] مع [[debug@2]])، و [[npm audit --audit-level=high]]، والإعدادات المهمة من [[.npmrc]] ([[legacy-peer-deps]] و [[save-exact]] و [[engine-strict]]). بتكتب [[health.json]] وتخرج بـ 1 لو فيه حاجة حمرا، وفيها [[--fix]] بيعمل [[npm ci]].`, done: R`على مشروع سليم كل البنود خضرا و exit 0. وكل حالة من دول بتطلع حمرا لوحدها و exit 1: lock مش متطابق، و [[legacy-peer-deps=true]] في [[.npmrc]]، وثغرة high. والتقرير بيتكتب تاني من غير ما يكرر حاجة لو شغّلتها مرتين.`, ext: R`اعمل منها GitHub Action بتعلّق التقرير على كل PR، وزوّد مقارنة بين التقرير ده واللي قبله («ثغرة جديدة دخلت مع الـ PR ده»).` },
        { lvl: 'كبير', t: R`monorepo صغير بـ npm workspaces`, what: R`جذر فيه [[workspaces]] و [[packages/shared]] (دوال مشتركة واختبارات [[node:test]]) و [[apps/api]] (سيرفر [[node:http]] بيستخدم [[@lab/shared]]) و [[apps/cli]]. سكربتات الجذر: [[test]] بيشغّل كل الاختبارات بـ [[--workspaces --if-present]]، و [[dev]] بيشغّل الـ api بـ [[--watch --env-file-if-exists=.env]]، و [[.npmrc]] فيه [[save-exact=true]].`, done: R`[[npm ci]] من الجذر بيعمل [[node_modules]] واحد فيه [[@lab/shared]] symlink، و [[npm test]] بيعدّي في الكل، وتعديل في shared بيبان في الـ api من غير install تاني.`, ext: R`زوّد [[packages/config]] فيه إعدادات مشتركة، وانقله لـ pnpm (وحدة monorepo بـ pnpm) وقارن حجم [[node_modules]] ووقت التسطيب.` },
        { lvl: 'فكرة', t: R`أداة بتوفّر عليك صباح كل يوم`, what: R`فكّر في أول ١٠ دقايق من شغلك اليومي على مشروع Node (pull، و install لو الـ lock اتغيّر، والـ .env ناقصه حاجة، والبورت مشغول، وتشغيل dev) واعملهم أمر واحد بيعمل كل خطوة بس لو محتاجاها، ويقولك عمل إيه وساب إيه.`, done: R`شغّلته يومين ورا بعض: أول مرة عمل install لأن الـ lock اتغيّر، والمرة التانية قال «الـ lock زي ما هو، مفيش install»، وكل خطوة ليها سطر في الناتج.`, ext: R`خليه يقرا خطوات إضافية من ملف [[morning.json]] في المشروع، ويبعتلك إشعار لو [[npm audit]] لقى ثغرة جديدة.` },
      ],
      items: [
        {
          cmd: "node --test",
          title: "الاختبارات من غير jest",
          desc: "Node فيه test runner مبني (مستقر من Node 20)، فمش محتاج تسطّب jest عشان تختبر دوالك. بتكتب [[test()]] من [[node:test]] و [[assert]] من [[node:assert/strict]] في ملفات اسمها [[*.test.js]]، و [[node --test]] بيلاقيها ويشغّلها ويطبع اللي نجح واللي فشل، ويخرج بـ exit code مش صفر لو حاجة فشلت فالـ CI يقف.",
          example: R`node --test
node --test --watch
node --test --test-name-pattern="login"
node --test --experimental-test-coverage`,
          try: "اعمل math.test.js فيه test لدالة sum، وشغّله، وبعدين بوّظ الدالة وشوف الفشل.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[sum = (a, b) => a + b]] والاختبار [[assert.equal(sum("2", 3), 5)]] بـ [[node:assert/strict]]. هيعدّي؟ ولو لأ، الرسالة هتقول إيه؟`, done: R`وقع بـ [[AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:]] و [['23' !== 5]]، والملخص [[ℹ fail 1]] و exit 1: [["2" + 3]] بيلزق نصوص.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[assert.equal({ a: 1 }, { a: 1 })]] وقع. اقرا الرسالة وصلّحه.`, done: R`الرسالة [[Values have same structure but are not reference-equal]]: [[equal]] بيقارن بالمرجع، والحل [[assert.deepEqual]] (في [[assert/strict]] ده [[deepStrictEqual]]) وعدّى.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الاختبار ده بيعدّي وهو غلط: [[test("no await", () => { slow().then(v => assert.equal(v, 3)); })]] و [[slow]] بترجّع 2 بعد 50ms. شغّله واقرا السطر اللي بيبدأ بـ ℹ، وصلّحه.`, done: R`قبل التصليح: [[✔ no await]] بس ومعاه [[Error: Test "no await" ... generated asynchronous activity after the test ended]]. بعد [[async () => assert.equal(await slow(), 3)]] بقى [[✖]] زي ما المفروض، وبعد ما صلّحت الرقم لـ 2 عدّى.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** دالة [[total(items)]] بتجمع [[price * qty]]. اكتب ٣ اختبارات: فاضي = 0، واتنين = 25، و [[mock.fn]] بيتأكد إن دالة [[send]] اتنادت مرتين وتاني مرة بـ [["b"]] من [[send.mock.calls[1].arguments]].`, done: R`[[node --test total.test.js]] طبع ٣ [[✔]] و [[ℹ pass 3]] و [[ℹ fail 0]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** شغّل [[node --test --experimental-test-coverage]] على [[sum.js]] فيه ٣ دوال في سطر واحد كل واحدة، واختباراتك بتنادي [[total]] بس. بص على [[line %]] و [[funcs %]]. ليه الرقمين مختلفين كده؟`, done: R`الجدول طلّع [[line % 100.00]] و [[funcs % 50.00]]: كل دالة في سطر واحد فالسطر «اتغطّى» حتى لو الدالة متنادتش. يعني نسبة السطور لوحدها بتكدب، وبص على funcs و branch.` },
            { lvl: 'تحدي', t: R`**محاكاة:** تذكير بيتبعت بعد ساعة. اكتب اختبار بـ [[t.mock.timers.enable({ apis: ["setTimeout"] })]] و [[t.mock.timers.tick(3_600_000)]] بيتأكد إن التذكير اتبعت، من غير ما تستنى ساعة.`, done: R`الاختبار بيعدّي في أقل من ثانية ([[duration_ms]] صغير)، ولو شلت [[tick]] بيقع، ولو خليت الـ tick أقل من ساعة بـ 1ms بيقع برضه.` },
          ],
          deep: {
            why: "مشروع صغير أو سكربت مش محتاج jest وإعداداته. الاختبارات موجودة جوه Node نفسه.",
            how: "[[node --test]] من غير ملفات بيدوّر في المشروع (ماعدا [[node_modules]]) على ملفات أساميها زي [[*.test.js]] و [[*.test.mjs]] و [[*_test.js]] و [[test-*.js]]، وأي ملف جوه فولدر اسمه [[test]]، وملف زي [[helper.mjs]] برّه الأسامي دي مش بيتشغّل. كل ملف بيشتغل في process لوحده، فلو ملف ساب متغير global أو timer مش هيأثر على التاني. [[--watch]] بيعيد الاختبارات مع كل حفظ. [[--test-name-pattern]] بياخد regex ويشغّل الاختبارات اللي اسمها مطابق بس. والـ coverage لسه experimental وبيطبع جدول في الآخر. ولو حطيته في [[scripts.test]]، [[npm test]] بيشغّله.",
            when: "مكتبات ومنطق backend وسكربتات. لـ React components، Vitest أنسب.",
            mistakes: "تنسى await مع test async فيعدّي وهو فاشل. وتستخدم assert العادي بدل strict."
          },
          teach: R`## اختبارات من غير ما تسطّب حاجة

Node فيه أداة اختبارات جواه: [[node:test]] بتكتب بيها الاختبار، و [[node:assert/strict]] بتقارن بيها، و [[node --test]] بيلاقي الملفات ويشغّلها. اتشغّل على ويندوز 11 (Node 24.19)، والفرق في Node 22 اتجرّب على [[node:22-slim]].

---

## الملفات

~~~text math.js
export function sum(a, b) {
  return a + b;
}
~~~

[[export]] بيخلي الدالة متاحة لملفات تانية (المشروع [["type": "module"]]).

~~~text math.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { sum } from "./math.js";

test("sum adds two numbers", () => {
  assert.equal(sum(2, 3), 5);
});

test("login rejects empty password", () => {
  assert.equal("".length > 0, false);
});
~~~

| السطر | معناه |
|---|---|
| [[import { test } from "node:test"]] | هات دالة [[test]]. [[node:]] معناها موديول جاي مع Node مش من npm |
| [[import assert from "node:assert/strict"]] | أدوات المقارنة، النسخة strict |
| [[import { sum } from "./math.js"]] | الدالة اللي هنختبرها. [[./]] يعني من نفس الفولدر |
| [[test("اسم", () => {...})]] | اختبار ليه اسم، والكود جوه الـ arrow function |
| [[assert.equal(sum(2, 3), 5)]] | لو [[sum(2, 3)]] مش [[5]] بالظبط، الاختبار يفشل |

[[strict]] يعني المقارنة بـ [[===]]: [[assert.equal("5", 5)]] بيفشل. في النسخة العادية القديمة بيعدّي، ودي حاجة بتخبّي bugs.

---

## ١. [[node --test]]

~~~text الناتج
✔ sum adds two numbers (0.6666ms)
✔ login rejects empty password (0.1238ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 79.5935
~~~

- [[✔]] نجح، وجنبه الوقت.
- [[tests 2]] / [[pass 2]] / [[fail 0]]: العدد والناجح والفاشل.
- [[suites]] مجموعات اختبارات ([[describe]])، معندناش.
- [[duration_ms]] الوقت كله، ومعظمه تشغيل process للملف (كل ملف اختبار بيشتغل في process لوحده).

Node لقى الملف لوحده لأن اسمه بيخلص بـ [[.test.js]]. الأسامي اللي بيدوّر عليها: [[*.test.js]] و [[*-test.js]] و [[*_test.js]] وأي ملف جوه فولدر [[test]] (ومعاهم [[.mjs]] و [[.cjs]]).

### لما يفشل

غيّرت [[a + b]] لـ [[a - b]]:

~~~text الناتج
✖ sum adds two numbers (1.4841ms)
✔ login rejects empty password (0.3774ms)
ℹ tests 2
ℹ pass 1
ℹ fail 1
...
✖ failing tests:

test at math.test.js:5:1
✖ sum adds two numbers (1.4841ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  -1 !== 5

      at TestContext.<anonymous> (file:///C:/Users/ali/ltest/math.test.js:6:10)
~~~

[[-1 !== 5]]: الدالة رجّعت [[-1]] (2 - 3) والمتوقع [[5]]. و [[math.test.js:6:10]] مكان الـ assert اللي فشل. والأمر خرج بـ exit code 1، فالـ CI بيقف.

### Node 22 قصاد 24

على Node 22 لما الناتج مش رايح لترمنال (pipe أو ملف أو CI)، الشكل بيبقى TAP:

~~~text الناتج (Node 22، من غير ترمنال)
TAP version 13
# Subtest: sum adds two numbers
ok 1 - sum adds two numbers
~~~

على Node 24 طلع بالشكل اللي فوق ([[✔]]) حتى والناتج رايح لـ pipe.

---

## ٢. [[node --test --watch]]

بيشغّل الاختبارات، ويفضل مستني، ومع أي تعديل في الملفات بيعيد:

~~~text الناتج (بعد تعديل math.js)
Restarted at 10/6/2026, 4:03:32 PM
✖ sum adds two numbers (1.4855ms)
...
~~~

Ctrl+C للخروج.

---

## ٣. [[node --test --test-name-pattern="login"]]

بيشغّل الاختبارات اللي **اسمها** فيه [[login]] بس (والقيمة ممكن تبقى regex):

~~~text الناتج
✔ login rejects empty password (0.7253ms)
ℹ tests 1
ℹ pass 1
~~~

---

## ٤. [[node --test --experimental-test-coverage]]

[[coverage]] = نسبة الكود اللي الاختبارات شغّلته. و [[experimental]] يعني لسه مش stable.

~~~text الناتج (آخره)
ℹ start of coverage report
ℹ ----------------------------------------------------------
ℹ file      | line % | branch % | funcs % | uncovered lines
ℹ ----------------------------------------------------------
ℹ math.js   | 100.00 |   100.00 |  100.00 |
ℹ ----------------------------------------------------------
ℹ all files | 100.00 |   100.00 |  100.00 |
~~~

| العمود | معناه |
|---|---|
| [[line %]] | نسبة السطور اللي اتنفذت |
| [[branch %]] | نسبة الفروع (كل [[if]] ليه فرعين) |
| [[funcs %]] | نسبة الدوال اللي اتنادت |
| [[uncovered lines]] | أرقام السطور اللي ماتنفذتش |

ملفات الاختبار نفسها مش بتتحسب، و 100% معناها كل سطر اتنفذ، مش إن كل حالة اتختبرت.

---

## ٥. اختبارات فولدر واحد: متكتبش اسم الفولدر

~~~text node --test prices   (وجواه add.test.js و sub.test.js)
Error: Cannot find module 'C:\lab\prices'
✖ prices (76.248ms)
ℹ tests 1
ℹ pass 0
~~~

[[node --test]] بياخد **ملفات** أو نمط، مش فولدر. فخد الاسم على إنه ملف وحاول يشغّله. الكتابة الصح:

~~~bash
node --test "prices/**/*.test.js"
~~~

علامات التنصيص بتسيب النمط لـ Node يفكّه بنفسه، فبيشتغل زي بعض في PowerShell و Bash.

وفيه حالتين أخطر من الخطأ ده، لأنهم **أخضر**:

| الأمر | اللي حصل |
|---|---|
| [[node --test lib]] وجوه الفولدر [[index.js]] | شغّل التطبيق نفسه وكتب [[✔ lib]] و [[pass 1]]، ومفيش ولا اختبار |
| [[node --test "nope/**/*.test.js"]] والنمط مش بيطابق حاجة | [[tests 0]] و exit code 0 |

الأولى لأن أي ملف بيخلص من غير error بيتحسب اختبار ناجح. والتانية معناها إن غلطة إملا في مسار جوه الـ CI بتطلع خضرا للأبد. عشان كده بص على سطر [[ℹ tests]] مش على اللون بس: الرقم ده منطقي؟

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[node --test]] | لاقي ملفات الاختبار وشغّلها |
| [[node --test "dir/**/*.test.js"]] | اختبارات فولدر واحد (اسم الفولدر لوحده مش هينفع) |
| [[--watch]] | أعد مع كل تعديل |
| [[--test-name-pattern="x"]] | الاختبارات اللي اسمها فيه x |
| [[--experimental-test-coverage]] | نسبة التغطية |

> حط [["test": "node --test"]] في scripts، و [[npm test]] يشغّله.`,
          lines: [
            R`بيدوّر في المشروع على ملفات الاختبار بالأسامي المعروفة ([[*.test.js]] و [[*.test.mjs]] وأي ملف جوه فولدر [[test]]) ويشغّل كل ملف في process لوحده، ويطبع [[✔]] للناجح و [[✖]] للفاشل. لو أي اختبار فشل الأمر بيخرج بـ exit code مش صفر، فالـ CI يقف.`,
            R`[[--watch]] بيخلي الـ runner يفضل شغال ويعيد الاختبارات كل ما تحفظ ملف، فتشوف النتيجة وانت بتكتب من غير ما ترجع للترمنال. بتقفله بـ Ctrl+C، ومتحطوش في الـ CI لأنه مبيخلصش.`,
            R`[[--test-name-pattern]] بيشغّل بس الاختبارات اللي اسمها (النص اللي في [[test("...")]]) فيه [[login]]، والباقي بيتسكب. مفيد لما اختبار واحد فاشل ومش عايز تستنى الكل كل مرة، والقيمة regex مش لازم الاسم كامل.`,
            R`بيشغّل الاختبارات وفي الآخر يطبع جدول coverage: لكل ملف نسبة السطور والـ branches والدوال اللي الاختبارات عدّت عليها، والسطور اللي محدش جرّبها. لسه experimental، فالأرقام والشكل ممكن يتغيروا بين النسخ.`,
          ],
          sol: R`الحل: [[math.js]] فيه [[sum]]، و [[math.test.js]] بـ [[node:test]] و [[node:assert/strict]]. [[node --test]] في الترمنال بيطبع [[✔ sum adds two numbers]] ومعاه الوقت، وتحت [[ℹ tests 1]] و [[ℹ pass 1]] و [[ℹ fail 0]]. (في Node 22 لو الناتج رايح لملف أو pipe بيطلع بشكل TAP: [[ok 1 - sum adds two numbers]]. في Node 24 بيفضل بالشكل ده في الحالتين.)

لما تبوّظ الدالة لـ [[a - b]]: [[✖ sum adds two numbers]] وتحتها [[Expected values to be strictly equal:]] و [[-1 !== 5]]، ومكان الـ assert في الملف، و [[fail 1]]، و exit code 1.

لو [[node --test]] ما لقاش الملف: الاسم لازم يطابق [[*.test.js]] أو [[*-test.js]] أو [[*_test.js]] أو يكون جوه فولدر [[test]]. ولو طلع [[Cannot use import statement outside a module]] ضيف [["type": "module"]] أو سمّي الملفات [[.mjs]].`,
          solCode: R`// math.js
export function sum(a, b) {
  return a + b;
}

// math.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { sum } from "./math.js";

test("sum adds two numbers", () => {
  assert.equal(sum(2, 3), 5);
});`
        },
        {
          cmd: "node مباشرة",
          title: "REPL و -e و --watch",
          desc: "[[node]] لوحدها بتفتح REPL تجرّب فيه JavaScript. [[-e]] ينفّذ سطر. [[-p]] ينفّذ ويطبع الناتج. و [[--watch]] (من Node 18) بيعيد تشغيل الملف مع كل تعديل، بديل nodemon من غير تسطيب.",
          example: R`node
node -e "console.log(1 + 1)"
node -p "require('./package.json').version"
node --watch server.js
node --check server.js`,
          try: "افتح REPL وجرّب [[process.env.PATH.split(':')]] و [[os.cpus().length]] بعد [[const os = require('os')]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في الـ REPL ([[node]] لوحده) اكتب [[1+1]] وبعدين [[_ * 10]]. إيه اللي هيطلع؟ وإزاي تخرج؟`, done: R`طلع [[2]] وبعدين [[20]]: [[_]] بيشيل آخر ناتج. وخرجت بـ [[.exit]] أو Ctrl+D (أو Ctrl+C مرتين).` },
            { lvl: 'سريع', t: R`**قارن وقيس:** [[node --check]] على ملف فيه [[if (a {]] وعلى ملف فيه [[console.log(notDefined)]]. مين اللي اتمسك؟`, done: R`الأول طلّع [[SyntaxError: Unexpected token '{']] و exit 1، والتاني [[--check]] عدّاه بـ exit 0 ووقع بس لما اتشغّل بـ [[ReferenceError: notDefined is not defined]]: [[--check]] بيفحص الـ syntax بس.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[node -e 'console.log(process.argv)' a b]]. فيه كام عنصر؟ وفين اسم السكربت؟`, done: R`٣ عناصر: مسار node.exe وبعدين [['a']] و [['b']]، ومفيش اسم ملف لأن الكود جاي من [[-e]]. عشان كده [[process.argv.slice(2)]] بيبوظ مع [[-e]] (بيضيّع [[a]]).` },
            { lvl: 'تطبيق', t: R`**ابني:** ٣ one-liners بـ [[node -p]]: نسخة المشروع من package.json، وعدد السطور في ملف ([[readFileSync(f,"utf8").split("\n").length]])، ومجموع عمود الأرقام في [[prices.txt]].`, done: R`التلات سطور بيطبعوا الرقم الصح، وجرّبت كل واحد على ملف فيه سطر فاضي في الآخر وعرفت إن [[split]] بيعدّه سطر زيادة.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** شغّل [[node --watch w.js]] والملف فيه [[console.log("v1")]]، وبعدين غيّره لـ [[v2]] وانت سايبه. اكتب السطور اللي هتطلع بالترتيب.`, done: R`طلع [[v1]] و [[Completed running 'w.js'. Waiting for file changes before restarting...]] وبعد التعديل [[Restarting 'w.js']] و [[v2]] (اتجرّب على Node 22 في Docker).` },
          ],
          deep: {
            why: "مش كل حاجة محتاجة ملف. تجرّب سطر JavaScript، أو تقرا قيمة من JSON، أو تشغّل السيرفر بحيث يعيد التشغيل مع كل تعديل.",
            how: R`[[node]] لوحدها REPL (Read Eval Print Loop): بتكتب JavaScript وبيتنفذ سطر سطر. [[.exit]] أو Ctrl+D للخروج. مفيد تجرّب regex أو date أو API مكتبة.

[[-e]] (eval) بينفّذ الكود اللي بين علامات التنصيص. [[-p]] (print) نفس الحاجة وبيطبع الناتج، فـ [[node -p "require('./package.json').version"]] بيطلّع النسخة من غير jq.

[[--watch]] بيراقب الملف والملفات اللي بيستوردها، ويعيد التشغيل مع أي تعديل. بديل nodemon مبني في Node 18.11 وأحدث. و [[--watch-path]] لمراقبة فولدر معين.

[[--check]] بيتأكد إن الملف syntax سليم من غير ما يشغّله.`,
            when: "REPL لتجربة سريعة. -p في السكربتات. --watch في التطوير.",
            mistakes: "double quotes جوه -e مع double quotes بره فتتعارض. استخدم double بره و single جوه: ده اللي بيشتغل في bash و PowerShell 7 و 5.1. العكس (single بره و double جوه) بيشتغل في bash، بس Windows PowerShell 5.1 بيشيل الـ double اللي جوه فالكود يوصل مكسور."
          },
          teach: R`## ٥ طرق تكلّم بيها [[node]]

من غير ملف ([[node]] و [[-e]] و [[-p]])، أو بملف بس بطريقة مختلفة ([[--watch]] و [[--check]]). اتشغّل على ويندوز 11 (Node 24.19) في Git Bash و PowerShell 7 و Windows PowerShell 5.1، في مشروع فيه package.json نسخته [[1.0.0]].

---

## ١. [[node]] لوحدها: الـ REPL

REPL اختصار Read Eval Print Loop: «اقرا السطر، نفّذه، اطبع ناتجه، وارجع استنى». بيظهر:

~~~text الناتج
Welcome to Node.js v24.19.0.
Type ".help" for more information.
>
~~~

[[>]] معناها «مستنيك». جرّبت السطور دي واحد واحد:

~~~text جلسة REPL
> 1 + 1
2
> const os = require("os")
undefined
> os.cpus().length
16
> os.cpus.length
0
~~~

| السطر | ليه الناتج كده |
|---|---|
| [[1 + 1]] | الـ REPL بيطبع ناتج أي expression لوحده من غير [[console.log]] |
| [[const os = require("os")]] | [[require]] بيحمّل موديول [[os]] (معلومات الجهاز). تعريف متغير مالوش قيمة، فبيطبع [[undefined]] وده طبيعي |
| [[os.cpus().length]] | [[os.cpus()]] بترجّع array فيها عنصر لكل logical processor، و [[.length]] عددهم. الجهاز ده ١٦ |
| [[os.cpus.length]] | من غير [[()]] انت بتسأل عن الدالة نفسها مش ناتجها. [[.length]] للدالة = عدد الـ parameters بتاعتها = 0 |

وللخروج: [[.exit]] أو Ctrl+D (على لينكس) أو Ctrl+C مرتين.

---

## ٢. [[node -e "console.log(1 + 1)"]]

[[-e]] اختصار eval: نفّذ الكود ده.

~~~text الناتج
2
~~~

بيطبع لأن الكود فيه [[console.log]]. نفس الكلام من غيره [[node -e "1 + 1"]] مابيطبعش حاجة: اتحسب واترمى.

---

## ٣. [[node -p "require('./package.json').version"]]

[[-p]] اختصار print: نفّذ **واطبع الناتج**.

من جوه لبرة:

1. [[require('./package.json')]]: [[require]] بيقرا ملف JSON ويحوّله object. [[./]] يعني من الفولدر اللي انت فيه.
2. [[.version]]: هات الحقل [[version]] منه.
3. [[-p]] يطبعه.

~~~text الناتج
1.0.0
~~~

ده بيطلّع أي قيمة من package.json من غير [[jq]]. وبيشتغل حتى لو المشروع [["type": "module"]]، لأن الكود اللي بعد [[-e]] و [[-p]] بيتعامل CommonJS افتراضيًا.

### علامات التنصيص على ويندوز

القاعدة: علامتين [[" "]] برا، ومفردة [[' ']] جوه. الأمر ده اشتغل في bash و PowerShell 7 و 5.1. لكن العكس (مفردة برا ودبل جوه):

~~~powershell
node -e 'console.log("dq inside")'
~~~

~~~text الناتج
PowerShell 7:  dq inside
PowerShell 5.1:
console.log(dq inside)
            ^^
SyntaxError: missing ) after argument list
~~~

Windows PowerShell 5.1 شال علامات التنصيص الدبل اللي جوه وهو بيبعت الكلام لـ node، فالكود وصل مكسور. فالقاعدة الآمنة في كل الشيلات: دبل برا ومفردة جوه.

---

## ٤. [[node --watch server.js]]

[[--watch]] بيشغّل الملف، ويراقبه هو وكل ملف بيستورده، ولما واحد يتغير يقفل العملية ويشغّلها تاني:

~~~text الناتج (وبعد ما ضفت سطر في server.js)
listening on 3919
Change detected in 'C:\\Users\\ali\\w\\server.js'
Restarting 'server.js'
listening on 3919
~~~

ده بديل nodemon من غير تسطيب. وبيفضل شغال لحد Ctrl+C.

---

## ٥. [[node --check server.js]]

[[--check]] بيقرا الملف ويتأكد إن الـ syntax سليم **من غير ما يشغّله**. ملف سليم: مفيش ناتج و exit 0. ملف فيه [[const x = ;]]:

~~~text الناتج
C:\Users\ali\myapp\broken.js:1
const x = ;
          ^

SyntaxError: Unexpected token ';'
~~~

و exit 1. بيمسك غلطات الكتابة بس، مش الغلطات اللي بتحصل وقت التشغيل زي [[document is not defined]].

---

## الخلاصة

| الأمر | بيعمل إيه | بيطبع لوحده؟ |
|---|---|---|
| [[node]] | REPL سطر سطر | أيوه |
| [[node -e "..."]] | نفّذ كود | لأ، لازم [[console.log]] |
| [[node -p "..."]] | نفّذ واطبع | أيوه |
| [[node --watch f.js]] | شغّل وأعد مع كل تعديل | |
| [[node --check f.js]] | افحص الـ syntax بس | لو فيه غلطة |

> دبل برا ومفردة جوه، وافتكر [[()]] لما تنادي دالة.`,
          lines: [
            R`[[node]] من غير ملف بيفتح REPL: بتكتب سطر JavaScript وتدوس Enter فيطبع الناتج على طول. مفيد تجرّب دالة أو تتأكد من سلوك حاجة في ثانية، وبتخرج بـ [[.exit]] أو Ctrl+C مرتين.`,
            R`[[-e]] (اختصار eval) بينفّذ الكود اللي بين علامتين التنصيص ويقفل، ومش بيطبع غير اللي انت طبعته بـ [[console.log]]، فهنا بيطلع [[2]]. بتستخدمه في سكربت أو CI لما تحتاج سطر JS واحد من غير ما تعمل ملف.`,
            R`[[-p]] زي [[-e]] بس بيطبع ناتج آخر تعبير لوحده. [[require('./package.json')]] بيقرا الملف كـ object، و [[.version]] بياخد خانة النسخة، فبيطبع زي [[1.0.0]]: سطر مفيد في سكربتات النشر.`,
            R`[[--watch]] بيشغّل [[server.js]] ويراقب الملف وأي ملف هو بيستورده، ولما تحفظ تعديل بيقفل العملية ويشغّلها من جديد. ده موجود في Node نفسه من غير ما تسطّب nodemon.`,
            R`[[--check]] بيقرا الملف ويتأكد إن الـ syntax سليم من غير ما ينفّذ ولا سطر. لو فيه غلطة زي [[let x = ;]] بيطبع [[SyntaxError]] ومكانها ويخرج بـ 1، ولو سليم مبيطبعش حاجة ويخرج بـ 0. مش بيمسك أخطاء وقت التشغيل زي متغير مش معرّف.`,
          ],
          sol: R`[[process.env.PATH.split(':')]] بيرجّع array فيها كل فولدر في الـ PATH بالترتيب، زي [[[ '/root/.local/bin', '/usr/local/bin', '/usr/bin', ... ]]]. و [[const os = require('os')]] بيطبع [[undefined]] (ودا طبيعي في الـ REPL، الـ declarations مالهاش قيمة). و [[os.cpus().length]] بيرجّع عدد الأنوية، زي [[4]] أو [[8]].

خلي بالك من الأقواس: [[os.cpus.length]] من غير [[()]] بيرجّع [[0]]، لأنه طول الدالة نفسها مش الـ array. غلطة بتحصل كتير. و [[.exit]] أو Ctrl+D مرتين للخروج.

وعلى ويندوز الفاصل في PATH هو [[;]] مش [[:]]، فالـ split هيرجّع عنصر واحد طويل. الصح اللي بيشتغل في الاتنين [[process.env.PATH.split(require('path').delimiter)]].`
        },
        {
          cmd: ".env و متغيرات البيئة",
          title: "الإعدادات بره الكود",
          desc: "الإعدادات اللي بتختلف من جهاز لجهاز (البورت، ورابط الداتابيز، والمفاتيح السرية) مبتتكتبش في الكود. الكود بيقرا [[process.env.PORT]]، والقيمة جاية من البيئة: من الترمنال، أو من ملف .env اللي مش بيدخل Git. Node 20.6 وأحدث بيقرا الملف مباشرة بـ [[--env-file]] من غير مكتبة dotenv.",
          example: R`PORT=4000 node server.js
node --env-file=.env server.js
node -e "console.log(process.env.DATABASE_URL)"
cp .env.example .env
grep -v '^#' .env | cut -d= -f1`,
          try: "اعمل .env فيه PORT=4000 وشغّل السيرفر بـ [[--env-file]] واتأكد إنه فتح على 4000.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[.env]] فيه [[PORT=4000]] و [[DEBUG=false]]. إيه ناتج [[process.env.PORT + 1]]؟ وهل [[if (process.env.DEBUG)]] هيدخل؟`, done: R`[[40001]] (نص اتلزق فيه 1)، و [[if]] دخل لأن [["false"]] نص مش فاضي. الحل [[Number(process.env.PORT)]] و [[process.env.DEBUG === "true"]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[node --env-file=nope.env show.js]] والملف مش موجود. اقرا الرسالة والـ exit code، وبعدين خليه يكمّل من غير الملف.`, done: R`طلع [[node: nope.env: not found]] (على ويندوز بمسار node.exe قبلها) و exit 9، و [[--env-file-if-exists=nope.env]] طبع [[nope.env not found. Continuing without it.]] وكمّل.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[.env]] فيه [[PORT=4000]]، وانت شغّلت [[PORT=9999 node --env-file=.env -p "process.env.PORT"]]. مين بيكسب؟`, done: R`طبع [[9999]] على Node 24 و 22: المتغير اللي جاي من البيئة بيكسب على الملف، فالسيرفر يقدر يغيّر أي قيمة من غير ما يلمس [[.env]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[.env]] فيه تعليق، و [[NAME="Sara Ali"]]، و [[GREETING=hello # inline]]، و [[EMPTY=]]، و [[MULTI="line1\nline2"]]، و [[export TOKEN=abc]]. اطبع كل واحد بـ [[JSON.stringify]] بعد [[--env-file]].`, done: R`[["Sara Ali"]] من غير علامات التنصيص، و [["hello"]] من غير التعليق، و [[""]] للفاضي، و [["line1\nline2"]] بسطر جديد حقيقي، و [["abc"]] (الـ [[export]] اتشال)، وكلهم [[string]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[config.mjs]] بيقرا [[process.env]] ويرجّع object متأكد منه: [[port]] رقم بين 1 و 65535، و [[debug]] boolean من [["true"/"false"]] بس، و [[databaseUrl]] لازم موجود. ولو فيه غلط يرمي error فيه **كل** الأخطاء مرة واحدة.`, done: R`[[PORT=abc DEBUG=yes node app.mjs]] من غير [[DATABASE_URL]] بيطبع ٣ أخطاء في رسالة واحدة و exit 1، وبالقيم الصح بيطبع [[{ port: 4000, debug: false, ... }]] بأنواع صح.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من وثائق Node: [[process.loadEnvFile()]] و [[util.parseEnv()]] بيعملوا إيه، وإمتى تستخدم كل واحد بدل [[--env-file]]؟ جرّب الاتنين.`, done: R`[[process.loadEnvFile('.env')]] حط القيم في [[process.env]] وطبعت [[Sara Ali]]، و [[util.parseEnv('A=1\nB="x y"')]] رجّع [[{ A: '1', B: 'x y' }]] من غير ما يلمس [[process.env]] (ينفع لأداة بتفحص ملف .env).` },
          ],
          deep: {
            why: "الباسوردات والمفاتيح مينفعش تتكتب في الكود ولا تدخل Git. وبتختلف بين جهازك والسيرفر. بتتحط في البيئة، والكود بيقراها.",
            how: R`[[process.env]] object فيه كل متغيرات البيئة اللي العملية اتشغّلت بيها. [[PORT=4000 node server.js]] بيضيف PORT للبيئة للأمر ده بس.

ملف [[.env]] (سطر لكل متغير) مش بيتقري لوحده. تقليديًا مكتبة dotenv بتقراه وتحطه في process.env. من Node 20.6 فيه [[--env-file=.env]] مبني، من غير مكتبة. وفي Next.js الإطار بيقراه لوحده.

القيم كلها نصوص. [[process.env.PORT]] هي "4000" مش 4000، فحوّلها لو هتحسب بيها.

[[.env.example]] بيدخل Git بالأسامي من غير قيم، و [[.env]] في .gitignore. والأمر الأخير بيطلّع أسامي المتغيرات من .env عشان تقارنها بالـ example.

في Docker المتغيرات بتيجي من env_file أو -e. وعلى pm2 من ecosystem file أو .env.`,
            when: "كل مشروع من أول يوم: .env و .env.example و .gitignore.",
            mistakes: "متغير في .env والكود بيقراه undefined: نسيت --env-file أو dotenv، أو المتغير بعد ما الكود قراه. dotenv لازم في أول سطر قبل أي import بيستخدم البيئة."
          },
          teach: R`## القيم بتيجي من برا الكود

الكود بيقرا [[process.env.PORT]]، والقيمة جاية من البيئة اللي البرنامج اتشغّل فيها: من الترمنال، أو من ملف [[.env]] بـ [[--env-file]]. اتشغّل على ويندوز 11 (Node 24.19) في Git Bash و PowerShell، وعلى لينكس جوه [[node:22-slim]].

---

## السيرفر اللي بنجرّب عليه

~~~text server.js
import http from "node:http";
const port = process.env.PORT || 3000;
http.createServer((req, res) => res.end("ok\n")).listen(port, () => console.log("listening on " + port));
~~~

- [[process.env]] object فيه كل متغيرات البيئة.
- [[process.env.PORT || 3000]]: [[||]] معناها «لو اللي على الشمال فاضي أو undefined، خد اللي على اليمين». يعني 3000 لو محدش حدد PORT.
- السطر التالت: سيرفر بيرد بـ [[ok]] على أي طلب، ويسمع على البورت، ويطبع رسالة لما يقوم.

وملف [[.env]]: سطر لكل متغير بالشكل [[اسم=قيمة]]، من غير مسافات حوالين [[=]]:

~~~text .env
# server
PORT=3921
DATABASE_URL=postgres://app:secret@localhost:5432/app
~~~

---

## ١. [[PORT=4000 node server.js]]

في bash، [[اسم=قيمة]] قبل الأمر على نفس السطر بيحط المتغير **للأمر ده بس**:

~~~text الناتج (Git Bash، بـ PORT=3922)
listening on 3922
~~~

PowerShell مش بيفهم الشكل ده. المقابل:

~~~powershell
$env:PORT = 3923
node -e "console.log(process.env.PORT, typeof process.env.PORT)"
Remove-Item Env:PORT
~~~

~~~text الناتج
3923 string
~~~

[[$env:PORT]] بيحط المتغير للترمنال كله لحد ما يتقفل، عشان كده [[Remove-Item Env:PORT]] بيشيله. ولاحظ [[string]]: القيم كلها نصوص، حتى لو كتبتها رقم.

---

## ٢. [[node --env-file=.env server.js]]

[[--env-file]] (من Node 20.6) بيقرا الملف قبل ما الكود يبدأ ويحط القيم في [[process.env]]، من غير مكتبة dotenv:

~~~text الناتج
listening on 3921
~~~

و [[curl localhost:3921]] رد [[ok]].

### لو المتغير موجود في البيئة كمان

~~~bash
PORT=9999 node --env-file=.env -e "console.log(process.env.PORT)"
~~~

~~~text الناتج
9999
~~~

البيئة بتكسب على الملف. فلو السيرفر فتح على بورت غير اللي في [[.env]]، اتأكد إن مفيش [[PORT]] متعرّف في الترمنال.

### لو الملف مش موجود

~~~text الناتج
لينكس:  node: nope.env: not found
ويندوز: C:\Program Files\nodejs\node.exe: nope.env: not found
~~~

بيقف على طول بـ exit code 9. ولو عايز الملف اختياري: [[--env-file-if-exists=nope.env]] بيطبع [[nope.env not found. Continuing without it.]] ويكمّل.

---

## ٣. [[node -e "console.log(process.env.DATABASE_URL)"]]

~~~text الناتج
من غير --env-file:  undefined
مع --env-file=.env: postgres://app:secret@localhost:5432/app
~~~

الملف مش بيتقري لوحده. وجوده جنب الكود مش كفاية.

---

## ٤. [[cp .env.example .env]]

[[cp]] (copy) بينسخ الملف. [[.env.example]] بيدخل Git وفيه الأسامي بقيم وهمية، و [[.env]] الحقيقي في [[.gitignore]]. أول ما حد يعمل clone ينسخه ويحط قيمه. في PowerShell: [[Copy-Item .env.example .env]] (و [[cp]] اختصار ليه هناك برضه).

---

## ٥. [[grep -v '^#' .env | cut -d= -f1]]

من الشمال لليمين:

| الحتة | بتعمل إيه |
|---|---|
| [[grep -v '^#' .env]] | [[-v]] اعكس: كل السطور **إلا** اللي بتبدأ بـ [[#]] ([[^]] = أول السطر) |
| [[|]] | ابعت الناتج للي بعده |
| [[cut -d= -f1]] | قطّع كل سطر عند [[=]] ([[-d]] delimiter) وخد الحتة الأولى ([[-f1]] field 1) |

~~~text الناتج
PORT
DATABASE_URL
~~~

الأسامي من غير القيم السرية، فتقارنها بـ [[.env.example]] أو تبعتها لحد. في PowerShell:

~~~powershell
Get-Content .env | Where-Object { $_ -notmatch '^#' } | ForEach-Object { ($_ -split '=')[0] }
~~~

نفس الناتج: [[Where-Object]] بيفلتر، و [[$_]] السطر الحالي، و [[-split '=']] بيقطّع، و [[[0]]] أول حتة.

---

## الخلاصة

| عايز | bash | PowerShell |
|---|---|---|
| متغير لأمر واحد | [[PORT=4000 node server.js]] | [[$env:PORT=4000]] وبعدين الأمر |
| اقرا .env | [[node --env-file=.env server.js]] | نفس الأمر |
| مين يكسب | البيئة على الملف | نفس الكلام |

> القيم نصوص دايمًا ([[Number(process.env.PORT)]] لو هتحسب)، و [[.env]] عمره ما يدخل Git.`,
          lines: [
            R`[[PORT=4000]] قبل الأمر بيحط المتغير ده في بيئة الأمر ده بس، فالكود يلاقيه في [[process.env.PORT]]، والترمنال نفسه مش بيتغير. الشكل ده في bash و zsh بس؛ في PowerShell: [[$env:PORT=4000; node server.js]]، وهناك المتغير بيفضل في الجلسة كلها مش للأمر ده بس.`,
            R`[[--env-file]] بيخلي Node يقرا [[.env]] قبل ما يشغّل الكود ويحط كل [[KEY=value]] في [[process.env]]، من غير مكتبة dotenv. لو الملف مش موجود بيقف بـ [[.env: not found]]، ولو المتغير متحدد في الترمنال كمان، قيمة الترمنال هي اللي بتكسب.`,
            R`بيطبع قيمة [[DATABASE_URL]] من البيئة الحالية. لو طبع [[undefined]] يبقى المتغير مش متحدد هنا، وده بيحصل كتير لأن [[node -e]] لوحده مش بيقرا [[.env]]: لازم تضيف [[--env-file=.env]] أو تصدّر المتغير في الترمنال.`,
            R`بينسخ [[.env.example]] (النموذج اللي في Git ومفيهوش أسرار) لملف [[.env]] جديد تحط فيه قيمك. [[.env]] نفسه لازم يبقى في [[.gitignore]]، لأنه فيه باسوردات ومفاتيح. على PowerShell: [[Copy-Item .env.example .env]].`,
            R`[[grep -v '^#']] بيشيل السطور اللي بتبدأ بـ [[#]] (التعليقات)، و [[cut -d= -f1]] بيقطع كل سطر عند أول [[=]] وياخد الجزء الأول، فيطلع أسامي المتغيرات بس من غير القيم. مفيد تقارن بيه [[.env]] بـ [[.env.example]] أو تبعت القايمة لحد من غير ما تسرّب أسرار.`,
          ],
          sol: R`مع سيرفر بيقرا [[process.env.PORT || 3000]] و [[.env]] فيه [[PORT=4000]]: [[node --env-file=.env server.js]] بيطبع [[listening on 4000]]، و [[curl localhost:4000]] بيرد.

لو فتح على 3000: يا الكود بيقرا اسم تاني ([[process.env.port]] بحروف صغيرة مختلف)، يا نسيت [[--env-file]]، يا فيه [[PORT]] متعرّف في الترمنال أصلًا (القيمة اللي في البيئة بتكسب على الملف؛ اتأكد بـ [[echo $PORT]]).

ولو الملف مش موجود، Node بيقع على طول بـ [[node: nope.env: not found]]. لو عايز الملف يبقى اختياري استخدم [[--env-file-if-exists]] (في النسخ الحديثة). والغلط الشائع: [[PORT = 4000]] بمسافات أو في آخر السطر تعليق من غير مسافة قبله، فالقيمة تتقري غلط.`,
          solCode: R`// server.js
import http from "node:http";
const port = process.env.PORT || 3000;
http.createServer((req, res) => res.end("ok\n")).listen(port, () => console.log("listening on " + port));

// الترمنال
echo "PORT=4000" > .env
node --env-file=.env server.js`
        },
        {
          cmd: "البورت مشغول",
          title: "EADDRINUSE",
          desc: "الرسالة الأشهر: [[listen EADDRINUSE: address already in use :::3000]]. يعني عملية تانية (غالبًا نسخة قديمة من سيرفرك فضلت شغالة في ترمنال تاني أو في الخلفية) ماسكة البورت، والبورت الواحد مينفعش يسمع عليه غير برنامج واحد. الحل إنك تلاقي رقم العملية دي وتقفلها، أو تشغّل سيرفرك على بورت تاني.",
          example: R`lsof -i :3000
kill -9 $(lsof -t -iTCP:3000 -sTCP:LISTEN)
npx -y kill-port 3000
PORT=3001 npm run dev`,
          try: "شغّل السيرفر مرتين في ترمنالين وشوف الرسالة، وبعدين اقفل الأول بـ kill-port.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سيرفر ماسك بورت 3456، وشغّلت تاني [[http.createServer().listen(3456)]] من غير [[on("error")]]. أول سطر في الخطأ هيبقى إيه؟ والـ exit code؟`, done: R`[[Error: listen EADDRINUSE: address already in use :::3456]] ومعاه [[Emitted 'error' event on Server instance]] و [[code: 'EADDRINUSE']]، و exit 1. الـ [[:::]] معناها كل عناوين IPv6 (وIPv4 معاها).` },
            { lvl: 'تطبيق', t: R`**ابني:** [[listen(port, tries)]] بيسمع على [[error]] بـ [[once]]، ولو [[EADDRINUSE]] يجرّب [[port + 1]] لحد ٥ مرات.`, done: R`والبورت 3456 مشغول طبع [[3456 مشغول، بجرّب 3457]] و [[شغال على 3457]]، ولو أي error تاني بيطبع رسالته ويخرج بـ 1.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[server.listen(0)]] بيسمع على بورت كام؟ وإزاي تعرفه؟`, done: R`نظام التشغيل اختار بورت فاضي عشوائي، و [[server.address().port]] رجّعه (طلع أكبر من 1024). ده اللي بتستخدمه في الاختبارات عشان متتخانقش على بورت.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** على ويندوز من غير [[lsof]]: اكتب أمرين يجيبوا رقم الـ process اللي ماسك 3000 ([[Get-NetTCPConnection -LocalPort 3000 -State Listen]] و [[netstat -ano | findstr :3000]]) وأمر يجيب اسمه ([[Get-Process -Id]]).`, done: R`شغّلت سيرفر Node على 3000 والأوامر رجّعت نفس الـ PID في الاتنين واسم البرنامج [[node]]، وقفلته بـ [[Stop-Process -Id <PID>]] (مش [[taskkill /IM node.exe]] اللي بيقفل كل Node عندك).` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه [[kill -9]] على البورت حل وحش كعادة، وإيه اللي بيسيب البورت مشغول أصلًا (terminal اتقفل وسيرفر لسه شغال، و [[--watch]] قديم، و Docker ماسكه)؟ اكتب ٣ أسطر.`, done: R`كتبت إن [[-9]] مبيدّيش البرنامج فرصة يقفل نضيف (الاتصالات والملفات، شوف درس SIGINT و SIGTERM)، وإن الأحسن تعرف مين ماسك البورت الأول (ممكن يكون container أو سيرفر تاني مهم)، وتقفله بـ SIGTERM.` },
          ],
          deep: {
            why: "شغّلت السيرفر، وقفلت الترمنال أو الـ hot reload وقع، والعملية القديمة لسه ماسكة البورت. اللي بعدها بتفشل بـ EADDRINUSE.",
            how: R`نظام التشغيل بيسمح لعملية واحدة تسمع على بورت. الرسالة بتقولك أنهي بورت. [[lsof -i :3000]] بيقولك مين ماسكه ورقمها (PID).

[[lsof -t]] بيطلّع الرقم بس، و [[$( )]] بيحطه في kill. و [[-9]] هنا مقبول لأنها عملية تطوير معلّقة.

[[npx kill-port 3000]] نفس الحاجة بأمر واحد، وبيشتغل على ويندوز كمان (على ويندوز lsof مش موجود، بدلها [[netstat -ano]] و [[taskkill]]).

الأسهل أحيانًا: شغّل على بورت تاني. لو الكود بيقرا [[process.env.PORT || 3000]]، [[PORT=3001 npm run dev]] بيحل.

وفي الإنتاج، EADDRINUSE معناه غالبًا نسختين من التطبيق شغالين (pm2 و docker مثلًا)، وده لازم يتحقق مش يتقفل.`,
            when: "كل ما تشوف الرسالة. وقبل ما تشغّل السيرفر لو مش متأكد.",
            mistakes: "تقفل أي عملية على البورت من غير ما تشوف هي إيه. على السيرفر ممكن تقفل الإنتاج."
          },
          teach: R`## EADDRINUSE: حد تاني ماسك البورت

نظام التشغيل بيسمح لبرنامج واحد بس يسمع على البورت (على نفس العنوان). لو سيرفر قديم لسه شغال، الجديد بيقع. الدرس اتجرّب على لينكس جوه [[node:22-slim]] (بعد [[apt-get install lsof]]) وعلى ويندوز 11 على بورت 3917 بتاعي، عشان ماقفلش حاجة تانية على الجهاز.

---

## الرسالة

شغّلت السيرفر مرتين:

~~~text الناتج
listening on 3000
Error: listen EADDRINUSE: address already in use :::3000
  code: 'EADDRINUSE',
  errno: -98,
  syscall: 'listen',
  address: '::',
  port: 3000
~~~

| الحتة | معناها |
|---|---|
| [[EADDRINUSE]] | Error ADDRess IN USE: العنوان مستخدم |
| [[listen]] | الخطوة اللي وقعت: السيرفر بيحاول يسمع |
| [[:::3000]] | [[::]] كل العناوين (IPv6 وبيشمل IPv4)، و [[:3000]] البورت |
| [[errno: -98]] | رقم الخطأ من لينكس. على ويندوز طلع [[-4091]] لنفس الخطأ |

---

## ١. [[lsof -i :3000]]

[[lsof]] = list open files. في لينكس كل اتصال شبكة بيتعامل كملف، و [[-i :3000]] فلتر: اللي على بورت 3000.

~~~text الناتج
COMMAND PID USER   FD   TYPE  DEVICE SIZE/OFF NODE NAME
node    227 root   18u  IPv6 2319332      0t0  TCP *:3000 (LISTEN)
~~~

| العمود | القيمة | معناها |
|---|---|---|
| [[COMMAND]] | node | اسم البرنامج. **بص عليه قبل ما تقفل** |
| [[PID]] | 227 | Process ID، رقم العملية |
| [[USER]] | root | بيوزر مين |
| [[NAME]] | [[*:3000 (LISTEN)]] | كل العناوين، بورت 3000، بيسمع |

---

## ٢. [[kill -9 $(lsof -t -iTCP:3000 -sTCP:LISTEN)]]

من جوه لبرة:

1. [[lsof -t -iTCP:3000 -sTCP:LISTEN]]: [[-t]] (terse) بيطبع الـ PID بس، و [[-iTCP:3000]] اتصالات TCP على بورت 3000، و [[-sTCP:LISTEN]] اللي **بيسمع** بس، يعني السيرفر. ليه مش [[-i :3000]] وخلاص؟ لأنها بتجيب كمان أي برنامج **متصل** بالبورت. جرّبناها في Ubuntu: سيرفر وعميل متصل بيه، [[-i :3000]] طلّعت الرقمين، و [[-sTCP:LISTEN]] طلّعت السيرفر بس. فمن غيرها [[kill -9]] كانت هتقتل المتصفح أو أي حاجة فاتحة الصفحة:

~~~text الناتج
227
~~~

2. [[$( )]]: نفّذ اللي جوه وحط ناتجه مكانه، فالأمر بقى [[kill -9 227]].
3. [[kill -9]]: ابعت signal رقم 9 (SIGKILL) يقفل العملية على طول من غير ما تنضّف.

~~~text الناتج
bash: line 1:   227 Killed                  node srv.js
~~~

وبعدها [[lsof -i :3000]] مابيطبعش حاجة. [[-9]] مقبول هنا لأنه سيرفر تطوير معلّق، بس في الإنتاج جرّب [[kill]] من غير رقم الأول (SIGTERM) عشان التطبيق يقفل نضيف.

---

## ٣. [[npx -y kill-port 3000]]

باكدج بتعمل الخطوتين في أمر واحد، وعلى ويندوز كمان:

~~~text الناتج (ويندوز، بورت 3917)
Process on port 3917 killed
~~~

### على ويندوز بإيدك

~~~powershell
Get-NetTCPConnection -LocalPort 3917 -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess
~~~

~~~text الناتج
LocalAddress LocalPort OwningProcess
------------ --------- -------------
::                3917         42640
~~~

[[OwningProcess]] هو الـ PID. بعدها [[Get-Process -Id 42640]] يقولك اسمه، و [[Stop-Process -Id 42640]] يقفله. ومن CMD:

~~~cmd
netstat -ano | findstr :3917
~~~

~~~text الناتج
  TCP    0.0.0.0:3917           0.0.0.0:0              LISTENING       36648
  TCP    [::]:3917              [::]:0                 LISTENING       36648
~~~

آخر عمود الـ PID، و [[taskkill /PID 36648 /F]] يقفله.

---

## ٤. [[PORT=3001 npm run dev]]

بدل ما تقفل حاجة، شغّل على بورت تاني. ده بيشتغل لأن الكود بيقرا [[process.env.PORT || 3000]]. في PowerShell: [[$env:PORT=3001; npm run dev]].

---

## الخلاصة

| الخطوة | لينكس والماك | ويندوز |
|---|---|---|
| مين ماسك البورت | [[lsof -i :3000]] | [[Get-NetTCPConnection -LocalPort 3000]] أو [[netstat -ano | findstr :3000]] |
| اقفله | [[kill -9 PID]] | [[Stop-Process -Id PID]] أو [[taskkill /PID PID /F]] |
| أمر واحد | [[npx -y kill-port 3000]] | نفس الأمر |
| أو بورت تاني | [[PORT=3001 npm run dev]] | [[$env:PORT=3001; npm run dev]] |

> اقرا اسم البرنامج قبل ما تقفل. ولو [[lsof]] مطلّعش حاجة والبورت مشغول، البرنامج بيوزر تاني: [[sudo lsof -i :3000]].`,
          lines: [
            R`[[lsof]] بيعرض الملفات والاتصالات المفتوحة، و [[-i :3000]] يقصرها على أي اتصال شبكة فيه بورت 3000، فيطلع اسم البرنامج ([[COMMAND]]) ورقمه ([[PID]]). موجود على لينكس والماك؛ على ويندوز: [[Get-NetTCPConnection -LocalPort 3000]] بيدّيك [[OwningProcess]].`,
            R`[[-t]] بيخلي [[lsof]] يطبع أرقام العمليات بس، و [[$(...)]] بيحطها مكانها في أمر [[kill]]. [[-iTCP:3000 -sTCP:LISTEN]] بتجيب اللي **بيسمع** على البورت بس (السيرفر)، مش أي برنامج متصل بيه زي المتصفح: [[-i :3000]] لوحدها كانت هتجيب الاتنين وتقتلهم. [[-9]] بيقتل العملية فورًا من غير ما تقفل نفسها نضيف، فجرّب [[kill]] من غير [[-9]] الأول.`,
            R`[[kill-port]] أداة صغيرة بتعمل الخطوتين في أمر واحد: تلاقي اللي ماسك البورت وتقفله، وبتشتغل على ويندوز ولينكس والماك. [[-y]] بتوافق على تنزيلها من غير ما npx يسألك.`,
            R`بدل ما تقفل اللي شغال، شغّل سيرفرك على 3001. ده بيشتغل بس لو الكود أو الأداة بيقرا [[process.env.PORT]] (Next بيقراه لوحده، و Express لو الكود فيه [[process.env.PORT]])؛ Vite مثلًا مش بيقراه، وهناك [[npm run dev -- --port 3001]].`,
          ],
          sol: R`التاني بيقع على طول:

[[Error: listen EADDRINUSE: address already in use :::3000]] (أو [[0.0.0.0:3000]] حسب الإعداد) ومعاها [[code: 'EADDRINUSE']] و [[port: 3000]].

[[lsof -i :3000]] بيطلّع السطر بتاع الأول: [[node 1564 you ... TCP *:3000 (LISTEN)]] والرقم التاني هو الـ PID. و [[npx -y kill-port 3000]] بيطبع [[Process on port 3000 killed]]، وبعدها [[lsof -i :3000]] مش بيطبع حاجة، وتقدر تشغّل التاني.

قبل ما تقتل، بص على اسم البرنامج في lsof: ممكن يبقى حاجة تانية مش سيرفرك القديم (Docker أو مشروع تاني). ولو [[lsof]] ما طلّعش حاجة والبورت لسه مشغول، شغّله بـ [[sudo]] لأن البرنامج ممكن يكون بيوزر تاني. وعلى ويندوز: [[netstat -ano | findstr :3000]].`
        },
        {
          cmd: "outdated / update / audit",
          title: "تحديث المكتبات بأمان",
          desc: "[[outdated]] بيوريك ٣ أعمدة: الحالية، والمسموحة (Wanted) حسب ^ و ~، والأحدث (Latest). [[update]] بيحدّث لحد Wanted بس. للانتقال لنسخة رئيسية جديدة لازم تسطّبها بالاسم. و [[audit]] للثغرات.",
          example: R`npm outdated
npm update
npm install react@latest react-dom@latest
npm audit
npm audit fix
npx npm-check-updates -u`,
          try: "شغّل [[npm outdated]] على مشروع قديم واقرا الأعمدة التلاتة. لاحظ إن Latest ممكن يكون أعلى من Wanted.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** مشروع فيه [[ms@2.0.0]] و [[lodash@4.17.20]] بـ [[^]]. إيه اللي هيظهر في عواميد Current و Wanted و Latest في [[npm outdated]]؟ والـ exit code؟`, done: R`[[lodash 4.17.20 4.18.1 4.18.1]] و [[ms 2.0.0 2.1.3 2.1.3]]، و exit 1 (عشان كده [[npm outdated]] في CI بيفشّل الخطوة).` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** بعد [[npm update]] على نفس المشروع: النسخ في node_modules بقت كام؟ و package.json اتغيّر؟`, done: R`[[npm ls]] بقى [[lodash@4.18.1]] و [[ms@2.1.3]]، بس package.json فضل [[^4.17.20]] و [[^2.0.0]]: npm 11 بيحدّث الـ lock و node_modules بس جوه الـ range.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** شغّل [[npm audit]] على المشروع ده قبل التحديث. كام ثغرة وإيه درجتها؟ وجرّب [[npm audit --audit-level=critical]] و [[npm audit --json]].`, done: R`طلع [[1 high severity vulnerability]] في lodash مع لينكات GHSA و exit 1، و [[--audit-level=critical]] رجّع exit 0 (مفيش critical)، وبعد التحديث [[metadata.vulnerabilities]] كلها 0.` },
            { lvl: 'تحدي', t: R`**ابني:** [[outdated-report.mjs]] بيشغّل [[npm outdated --json]] بـ [[spawnSync]] ويطبع جدول بالمكتبات اللي فيها تحديث major بس (الرقم الأول في [[latest]] أكبر من [[current]]).`, done: R`السكربت مبيعتبرش exit 1 بتاع outdated فشل، وعلى مشروع فيه [[react@17]] مثلًا بيطبعها، ومبيطبعش [[ms 2.0.0 → 2.1.3]] لأنها مش major.` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه [[npm audit fix --force]] خطر؟ واكتب الخطوات اللي بتعملها لما audit يقول «high» في مكتبة انت مش مستخدمها مباشرة.`, done: R`كتبت إن [[--force]] ممكن يعمل تحديث major يكسر الكود، والخطوات: [[npm why <pkg>]] تعرف مين جابها، وبعدين تحدّث الأب، ولو مفيش [[overrides]] في package.json، وبعدين [[npm test]].` },
          ],
          deep: {
            why: "المكتبات بتتحدّث كل أسبوع. لو سبتها شهور، التحديث بيبقى مؤلم. ولو حدّثت كل حاجة مرة واحدة من غير فهم، حاجة هتبوظ.",
            how: R`[[outdated]] بيعرض جدول: Current اللي عندك، Wanted أعلى نسخة مسموحة حسب ^ و ~ في package.json، Latest آخر نسخة نزلت. لو Wanted أقل من Latest، فيه major جديد.

[[update]] بيرفع لـ Wanted بس ويحدّث الـ lock. آمن نسبيًا لأنه في حدود semver.

major جديد: تسطّبه بالاسم [[react@latest]]، وتقرا changelog الأول، وتجرّب. مكتبات كتير ليها migration guide.

[[npx npm-check-updates -u]] بيعدّل package.json لآخر نسخ كل حاجة بما فيها major. قوي وخطير: استخدمه في branch وشغّل الاختبارات.

[[audit]] بيقارن الـ lock بقاعدة ثغرات. [[audit fix]] بيحدّث في حدود semver. لو الثغرة محتاجة major، بيقولك وميعملش، و [[--force]] بيعمل بس ممكن يكسر.`,
            when: "outdated شهريًا. audit في CI. major updates واحدة واحدة في branch.",
            mistakes: "[[audit fix --force]] على الإنتاج. وتحديث ١٠ مكتبات major مرة واحدة فمش عارف مين اللي كسر."
          },
          teach: R`## ٣ أسئلة عن المكتبات

[[outdated]]: فيه أحدث؟ [[update]]: حدّث في الحدود المسموحة. [[audit]]: فيه ثغرات؟ اتشغّل على ويندوز 11 (npm 11.17) في مشروع فيه [[express@4.18.2]] و [[ms@2.0.0]]، والاتنين مكتوبين بـ [[^]].

---

## ١. [[npm outdated]]

~~~text الناتج
Package  Current  Wanted  Latest  Location              Depended by
express   4.18.2  4.22.3   5.2.1  node_modules/express  lout
ms         2.0.0   2.1.3   2.1.3  node_modules/ms       lout
~~~

| العمود | معناه | express |
|---|---|---|
| [[Current]] | المتسطب دلوقتي | 4.18.2 |
| [[Wanted]] | أعلى نسخة يسمح بيها المدى في package.json ([[^4.18.2]]) | 4.22.3 |
| [[Latest]] | آخر نسخة منشورة | 5.2.1 |
| [[Location]] | مكانها | |
| [[Depended by]] | مين طالبها (هنا المشروع نفسه) | |

لما Wanted أقل من Latest زي express، يبقى فيه major جديد (5) مش هتوصله بالتحديث العادي. و ms الاتنين متساويين، فالتحديث العادي يوصلها للآخر. والأمر بيخرج بـ exit code 1 لو فيه حاجة قديمة، فينفع يتحط في CI.

---

## ٢. [[npm update]]

~~~text الناتج: npm outdated بعده
Package  Current  Wanted  Latest  Location              Depended by
express   4.22.3  4.22.3   5.2.1  node_modules/express  lout
~~~

express طلع لـ Wanted ووقف، و ms اختفت من الجدول لأنها بقت على الآخر. وخد بالك: package.json **ماتغيرش**، لسه [[^4.18.2]] و [[^2.0.0]]. اللي اتغير الـ lock و node_modules.

---

## ٣. [[npm install react@latest react-dom@latest]]

الطريقة الوحيدة توصل لـ major جديد: تسطّبه بالاسم. على مشروعنا [[npm install express@latest]] خلّى [[npm ls express]] يقول [[express@5.2.1]] و package.json [[^5.2.1]]. و react و react-dom لازم يتحدّثوا **مع بعض** لأن نسخهم لازم تطابق. قبلها اقرا دليل الترقية.

---

## ٤. [[npm audit]]

بيقارن كل نسخة في الـ lock بقاعدة الثغرات المعروفة:

~~~text الناتج (جزء)
body-parser  <=1.20.6 || 2.0.0-beta.1 - 2.0.2
Severity: high
body-parser vulnerable to denial of service when url encoding is enabled - https://github.com/advisories/GHSA-qwcr-r2fm-qrc7
fix available via $__btnpm audit fix$__bt
node_modules/body-parser
  express  <=4.22.2 || 5.0.0-alpha.1 - 5.0.1
  Depends on vulnerable versions of body-parser
  ...

7 vulnerabilities (3 low, 1 moderate, 3 high)
~~~

| السطر | معناه |
|---|---|
| [[body-parser <=1.20.6]] | النسخ المصابة |
| [[Severity: high]] | الخطورة: low / moderate / high / critical |
| [[denial of service]] | نوع الثغرة: حد يقدر يوقّع السيرفر |
| [[GHSA-...]] | رقم التحذير على GitHub، فيه التفاصيل |
| [[fix available via npm audit fix]] | فيه نسخة آمنة جوه المدى المسموح |
| [[Depends on vulnerable versions]] | express نفسه مش فيه الثغرة، بس جايب مكتبات فيها |

انت ماسطّبتش body-parser؛ جت مع express. ([[npm why]] في الدرس الجاي.)

---

## ٥. [[npm audit fix]]

~~~text الناتج
changed 13 packages, and audited 69 packages in 2s

found 0 vulnerabilities
~~~

غيّر ١٣ باكدج لنسخ آمنة **في حدود semver**، فـ express بقى 4.22.3 ومفيش major اتغير. لو الحل محتاج major، [[audit fix]] بيقولك ومش بيعمله، و [[--force]] بيعمله غصب ويكسر.

---

## ٦. [[npx npm-check-updates -u]]

[[npm-check-updates]] (اختصاره ncu) أداة بتقارن package.json بآخر النسخ. من غير [[-u]] بتعرض بس:

~~~text الناتج
 ms  ^2.0.0  →  ^2.1.3

Major   Potentially breaking API changes
 express  ^4.18.2  →  ^5.2.1

Run npx npm-check-updates -u to upgrade package.json
~~~

ومع [[-u]] (upgrade) بتكتب في package.json:

~~~text package.json بعدها
"express": "^5.2.1",
"ms": "^2.1.3"
~~~

وبعدها لازم [[npm install]] عشان يتسطّبوا. قسّمت الـ majors لوحدها ([[Potentially breaking]] = ممكن تكسر)، فاعملها في branch وشغّل الاختبارات.

---

## الخلاصة

| الأمر | بيغيّر package.json؟ | بيعدّي major؟ |
|---|---|---|
| [[npm outdated]] | لأ (بيعرض بس) | |
| [[npm update]] | لأ | لأ |
| [[npm i x@latest]] | أيوه | أيوه، لمكتبة واحدة |
| [[npm audit fix]] | لأ غالبًا | لأ |
| [[npm audit fix --force]] | ممكن | أيوه، من غير ما يسألك |
| [[npx npm-check-updates -u]] | أيوه | أيوه، للكل |

> major واحد في المرة، بعد ما تقرا الـ changelog.`,
          lines: [
            R`بيطبع جدول بالمكتبات اللي فيها أحدث: [[Current]] المتسطبة، و [[Wanted]] أعلى نسخة مسموحة بالـ [[^]] أو [[~]] في package.json، و [[Latest]] آخر نسخة منشورة. لو [[Wanted]] و [[Latest]] مختلفين يبقى فيه major جديد مش هييجي لوحده.`,
            R`بيحدّث المكتبات لحد [[Wanted]] بس (جوه حدود [[^]] و [[~]])، ويحدّث [[node_modules]] و [[package-lock.json]]. مش بيعدّي major جديد، ومش بيغيّر الأرقام المكتوبة في [[package.json]] نفسه، فالتغيير بيبان في الـ lock بس.`,
            R`لأن الـ major الجديد مش بييجي بـ [[update]]، لازم تطلبه بالاسم و [[@latest]]. [[react]] و [[react-dom]] لازم يتحدّثوا مع بعض بنفس النسخة، وإلا التطبيق يقع بـ error إن النسختين مش متطابقين.`,
            R`بيقارن كل المكتبات في الـ lock (حتى اللي جاية مع مكتبات تانية) بقاعدة ثغرات npm ويطبع كل ثغرة ودرجتها ([[low]] لحد [[critical]]) وإزاي تتصلّح. لو لقى ثغرات بيخرج بـ exit code مش صفر، فممكن تحطه في CI.`,
            R`بيحدّث المكتبات اللي فيها ثغرات لنسخة متصلّحة بس لو التحديث جوه حدود semver (مش بيكسر). اللي محتاج major مش بيلمسه؛ [[--force]] بيعمله بس ممكن يكسر المشروع، فشغّل الاختبارات بعدها.`,
            R`[[npm-check-updates]] أداة بتغيّر الأرقام في [[package.json]] لآخر نسخة لكل المكتبات حتى الـ major، و [[-u]] معناها «اكتب التغيير في الملف» (من غيرها بتعرض بس). بعدها لازم [[npm install]]، واعملها في branch لوحده لأن majors كتير مرة واحدة ممكن تكسر حاجات.`,
          ],
          sol: R`على مشروع فيه [[express@4.18.2]] بـ [[^]]:

[[Package  Current  Wanted  Latest]] وتحتها [[express  4.18.2  4.22.3  5.2.1]]. Current المتسطب فعلًا، و Wanted أعلى نسخة يسمح بيها الـ [[^4.18.2]] في package.json، و Latest آخر نسخة منشورة. Latest أعلى من Wanted لأنها major جديدة (5)، و [[npm update]] هيوصل لـ 4.22.3 بس.

والنقلة لـ 5 قرار منك: [[npm i express@latest]] واقرا دليل الترقية، لأن فيه breaking changes. و [[npm audit]] على نفس المشروع طلّع ثغرات high في [[body-parser]] و [[cookie]] و [[qs]] كلها جاية من express القديم، و [[fix available via npm audit fix]] لأن النسخة الآمنة جوه نفس الـ major.

الغلط الشائع: [[npm audit fix --force]] من غير ما تقرا، وهو ممكن ينقلك major جديدة ويكسر المشروع.`
        },
        {
          cmd: "ls / why / dedupe",
          title: "مين جاب المكتبة دي",
          desc: R`لما تسطّب مكتبة، هي بتجيب معاها مكتبات هي محتاجاها، وهكذا، فـ node_modules بيبقى فيه مئات المكتبات انت مسطّبتش غير كام واحدة منهم. الأوامر دي بتفهّمك الشجرة دي.

[[npm ls --depth=0]] بيعرض المكتبات اللي انت سطّبتها مباشرة بس (المستوى الأول). [[npm ls lodash]] بيوريك كل مكان lodash موجود فيه في الشجرة ومين جابه. [[npm why lodash]] نفس المعلومة بشكل أوضح: «موجودة لأن مكتبة X محتاجاها، و X موجودة لأنك سطّبتها». ده مهم لما [[npm audit]] يقولك فيه ثغرة في مكتبة عمرك ما سمعت عنها.

[[npm dedupe]] بيحاول يشيل النسخ المكررة من نفس المكتبة لو النسخ متوافقة، فـ node_modules يصغر. و [[du -sh node_modules]] بيطبع حجمه الكلي ([[-s]] المجموع بس، و [[-h]] بشكل مقروء).`,
          example: R`npm ls --depth=0
npm ls lodash
npm why lodash
npm dedupe
du -sh node_modules`,
          try: "اكتب [[npm why]] لأي مكتبة ظهرت في [[npm audit]] عشان تعرف انت مسطّبها ولا جاية مع مكتبة تانية.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سطّب [[debug@2.6.9]] و [[ms@2.1.3]]. كام نسخة من ms هتبقى في node_modules؟ اتأكد بـ [[npm ls ms]].`, done: R`نسختين: [[ms@2.1.3]] في الجذر و [[ms@2.0.0]] تحت [[debug/node_modules]]، لأن debug 2.6.9 طالب [[ms@"2.0.0"]] بالظبط.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** [[npm why ms]] على نفس المشروع. اقرا الناتج وقول مين طالب كل نسخة وبأي range.`, done: R`[[ms@2.0.0]] جاية من [[debug@2.6.9]] بـ [[ms@"2.0.0"]]، و [[ms@2.1.3]] من [[the root project]] بـ [[^2.1.3]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** جرّب [[npm dedupe --dry-run]]، وبعدين حدّث [[debug@4.4.3]] وعدّ نسخ ms بـ [[find node_modules -path "*ms/package.json"]].`, done: R`dedupe قال [[up to date]] (مينفعش يدمج 2.0.0 و ^2.1.3)، وبعد debug 4 [[npm ls ms]] بقى فيه [[ms@2.1.3 deduped]] والعدّ نسخة واحدة: الحل كان تحديث الأب مش dedupe.` },
            { lvl: 'تحدي', t: R`**ابني:** [[dupes.mjs]] بيشغّل [[npm ls --all --json]] ويلف على الشجرة كلها (recursion) ويطبع أي مكتبة ليها أكتر من نسخة، والنسخ جنبها.`, done: R`على مشروع debug@2 + ms@2.1.3 طبع [[ms: 2.0.0, 2.1.3]]، وبعد تحديث debug مطبعش حاجة.` },
          ],
          deep: {
            why: "npm audit بيقولك ثغرة في مكتبة عمرك ما سمعت عنها. جت منين؟ ومين محتاجها؟ من غير ما تعرف مش هتعرف تحلها.",
            how: R`المكتبات ليها مكتبات. express محتاج ٣٠ مكتبة، وكل واحدة محتاجة غيرها. [[npm ls]] بيرسم الشجرة دي، و [[--depth=0]] المستوى الأول بس (اللي انت سطّبته).

[[npm ls lodash]] بيوريك كل مكان lodash موجود فيه في الشجرة، ومن خلال مين. لو ظهرت ٣ مرات بنسخ مختلفة، ده طبيعي: npm بيسطّب نسخ متعددة لو المكتبات طلبت نسخ متعارضة.

[[npm why]] نفس المعلومة بشكل أوضح: «lodash موجود لأن X محتاجها، و X موجود لأنك سطّبته».

[[dedupe]] بيحاول يقلل النسخ المكررة لو semver يسمح، فـ node_modules يصغر.

وحل ثغرة في مكتبة فرعية: يا تحدّث المكتبة الأم، يا [[overrides]] في package.json تجبر نسخة معينة.`,
            when: "بعد audit. لما node_modules ضخم. لما فيه نسختين من react في الشجرة (وده بيعمل errors غريبة).",
            mistakes: "تحاول تحدّث مكتبة فرعية مباشرة بـ install، فتبقى في dependencies بتاعتك وتتلخبط الشجرة أكتر."
          },
          teach: R`## شجرة node_modules

انت بتسطّب مكتبتين، و node_modules بيبقى فيه عشرات. الأوامر دي بتقولك مين جاب مين. اتشغّلت على ويندوز 11 (npm 11.17) في مشروع فيه [[express@4.18.2]] و [[ms@2.0.0]] بس. ومكتبة [[ms]] (بتحوّل [["2 days"]] لملّي ثانية) مثال حلو لأن express نفسه محتاجها بنسختين.

---

## ١. [[npm ls --depth=0]]

[[ls]] = list. و [[--depth=0]] أول مستوى بس: اللي انت سطّبته.

~~~text الناتج
lout@1.0.0 C:\Users\ali\lout
+-- express@4.18.2
$__bt-- ms@2.0.0
~~~

السطر الأول المشروع نفسه ومكانه، و [[+--]] و [[$__bt--]] فروع الشجرة ([[$__bt--]] آخر فرع). من غير [[--depth=0]] بيرسم الشجرة كلها، ودي مئات السطور.

---

## ٢. [[npm ls lodash]]

بيرسم بس الفروع اللي بتوصل للمكتبة دي. المشروع ده مفيهوش lodash، فجرّبتها على [[ms]]:

~~~text الناتج: npm ls ms
lout@1.0.0 C:\Users\ali\lout
+-- express@4.18.2
| +-- debug@2.6.9
| | $__bt-- ms@2.0.0 deduped
| $__bt-- send@0.18.0
|   $__bt-- ms@2.1.3
$__bt-- ms@2.0.0
~~~

اقراها كده:

- [[ms@2.0.0]] في الآخر: انت سطّبتها.
- [[debug@2.6.9]] (جوه express) محتاج ms، و [[deduped]] معناها «بيستخدم نفس النسخة اللي فوق ومش متكررة».
- [[send@0.18.0]] محتاج [[ms@2.1.3]]، نسخة تانية، فـ npm حطها جوه [[node_modules/send/node_modules/ms]] خاصة بيه.

يعني نفس المكتبة موجودة بنسختين في نفس المشروع، وده طبيعي.

---

## ٣. [[npm why lodash]]

نفس المعلومة بالعكس: من المكتبة لفوق، لحد [[the root project]]. ([[npm explain]] هو نفس الأمر.)

~~~text الناتج: npm why cookie
cookie@0.5.0
node_modules/cookie
  cookie@"0.5.0" from express@4.18.2
  node_modules/express
    express@"^4.18.2" from the root project
~~~

اقراها من فوق لتحت: cookie 0.5.0 موجودة لأن express طلب [[0.5.0]] بالظبط، و express موجود لأن المشروع طلب [[^4.18.2]]. فلو [[npm audit]] قال إن cookie فيها ثغرة، الحل تحديث express، مش تسطيب cookie لوحدها.

ولمكتبة مش موجودة:

~~~text الناتج: npm why lodash
npm error No dependencies found matching lodash
~~~

و exit code 1.

---

## ٤. [[npm dedupe]]

dedupe = de-duplicate: بيحاول يخلّي المكتبات تتشارك نسخة واحدة لو المدى بيسمح. على مشروعنا الشجرة بعده **زي ما هي**: [[ms@2.0.0]] و [[ms@2.1.3]] لسه موجودين. ليه؟ [[debug]] طالب [[2.0.0]] بالظبط و [[send]] طالب [[2.1.3]] بالظبط، ومفيش نسخة واحدة ترضي الاتنين. dedupe بيفيد لما الطلبات [[^]] ومتداخلة.

---

## ٥. [[du -sh node_modules]]

[[du]] = disk usage. [[-s]] المجموع بس من غير كل فولدر، و [[-h]] human readable (بـ K و M و G).

~~~text الناتج (Git Bash)
3.5M	node_modules
~~~

في PowerShell:

~~~powershell
[math]::Round((Get-ChildItem node_modules -Recurse -File | Measure-Object Length -Sum).Sum / 1MB, 1)
~~~

~~~text الناتج
2.1
~~~

ليه 3.5 و 2.1؟ PowerShell جمع أحجام الملفات نفسها (٦٢٢ ملف)، و [[du]] بيعد المساحة اللي اتحجزت على الديسك، والديسك بيحجز لكل ملف بلوكات (غالبًا ٤ كيلو)، فملف حجمه 300 byte بياخد 4K. الملفات الصغيرة الكتير بتفرق.

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| سطّبت إيه بنفسي؟ | [[npm ls --depth=0]] |
| المكتبة دي فين في الشجرة؟ | [[npm ls اسم]] |
| مين جابها وليه؟ | [[npm why اسم]] |
| قلّل التكرار | [[npm dedupe]] |
| الحجم | [[du -sh node_modules]] |

> نسختين من نفس المكتبة عادي. نسختين من [[react]] مش عادي (بيعمل errors غريبة)، و [[npm ls react]] بيكشفها.`,
          lines: [
            R`[[npm ls]] بيرسم شجرة المكتبات، و [[--depth=0]] بيقصرها على المستوى الأول: اللي انت سطّبته بنفسك ومكتوب في [[package.json]]. كده تشوف النسخ المتسطبة فعلًا من غير مئات السطور.`,
            R`لما تدّيه اسم، بيوريك كل مكان [[lodash]] موجود فيه في الشجرة، والسلسلة اللي جابته (مكتبتك ← مكتبة جواها ← lodash). لو طلعت أكتر من نسخة يبقى مكتبات مختلفة طالبة نسخ مختلفة.`,
            R`[[why]] اسم تاني لـ [[npm explain]]: بيقولك [[lodash]] موجود ليه، وبأنهي نسخة، ومين طالبه وبأنهي مدى نسخ. ده أول أمر لما [[npm audit]] يقولك فيه ثغرة في مكتبة عمرك ما سطّبتها، عشان تعرف تحدّث مين.`,
            R`بيحاول يقلّل النسخ المكررة: لو مكتبتين طالبين lodash بمديين متوافقين، بيخليهم يستخدموا نسخة واحدة في أول [[node_modules]] بدل نسختين. النتيجة [[node_modules]] أصغر و lock أنضف، ومش بيغيّر package.json.`,
            R`[[du]] بيحسب المساحة على الديسك، و [[-s]] يطبع المجموع بس مش كل فولدر، و [[-h]] بالـ MB والـ GB بدل البايتات. مفيد تعرف [[node_modules]] واخد كام قبل وبعد [[dedupe]]. (لينكس والماك و Git Bash؛ PowerShell مفيهوش [[du]].)`,
          ],
          sol: R`على مشروع فيه express 4 قديم، [[npm audit]] قال إن [[cookie <0.7.0]] فيها ثغرة. و [[npm why cookie]] رد:

[[cookie@0.5.0]] ← [[cookie@"0.5.0" from express@4.18.2]] ← [[express@"^4.18.2" from the root project]]. يعني انت ما سطّبتش cookie، هي جاية مع express. والحل مش إنك تسطّب cookie لوحدها، الحل تحدّث express.

لو السلسلة انتهت بـ [[from the root project]] على طول تحت المكتبة نفسها، يبقى انت اللي مسطّبها في package.json. ولو [[npm why]] رجّع أكتر من مسار، يبقى مكتبات مختلفة طالباها بنسخ مختلفة، وساعتها [[npm dedupe]] ممكن يقلّل النسخ. ولو قال [[No dependencies found matching]] يبقى الاسم مكتوب غلط أو المكتبة مش متسطبة أصلًا.`
        },
        {
          cmd: "node_modules بايظ",
          title: "الحل الكلاسيكي",
          desc: "أعراض: مكتبة موجودة ومش بتتلاقى، أو errors غريبة بعد pull، أو مكتبة native (bcrypt، sharp) بتقع. الحل غالبًا مسح node_modules والـ cache والتسطيب من الأول.",
          example: R`rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm rebuild
npm cache verify`,
          try: "جرّب [[npm rebuild]] الأول لو المشكلة في مكتبة native، قبل ما تمسح كل حاجة.",
          practice: [
            { lvl: 'سريع', t: R`**محاكاة:** امسح [[node_modules/ms/index.js]] بإيدك (كأن التسطيب اتقطع)، وشغّل [[node -e "require('ms')"]] و [[npm ls]]. مين لاحظ؟`, done: R`node وقع بـ [[Error: Cannot find module '...node_modules\ms\index'. Please verify that the package.json has a valid "main" entry]]، و [[npm ls]] خرج بـ 0 كأن كله تمام: هو بيقرا package.json بس مش كل الملفات.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** في نفس الحالة جرّب [[npm install]] الأول وبعدين [[npm ci]]. مين صلّحها؟`, done: R`[[npm install]] قال [[found 0 vulnerabilities]] والملف لسه ناقص (شايف إن ms@2.1.3 متسطّبة)، و [[npm ci]] مسح node_modules وسطّب من الأول، و [[require('ms')('2h')]] رجّع [[7200000]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** رتّب الحلول من الأخف للأتقل وقول كل واحد بيحل إيه: [[npm ci]]، و [[npm rebuild]]، و [[rm -rf node_modules]] و install، ومسح [[package-lock.json]]، و [[npm cache clean --force]]. وليه مسح الـ lock آخر حاجة؟`, done: R`الترتيب فيه سبب لكل خطوة، ومنهم إن [[rebuild]] للمكتبات اللي فيها كود native بعد تغيير نسخة Node، وإن مسح الـ lock بيغيّر نسخ كل المكتبات مرة واحدة فبيدخّل باجات جديدة.` },
            { lvl: 'تحدي', t: R`**ابني:** [[verify-modules.mjs]] بيلف على كل [[node_modules/*/package.json]] ويتأكد إن الملف اللي في [[main]] (أو [[index.js]] لو مفيش) موجود فعلًا.`, done: R`بعد ما مسحت [[ms/index.js]] السكربت طبع [[ms: main مش موجود]] و exit 1، و [[npm ls]] كان ساكت في نفس الحالة.` },
          ],
          deep: {
            why: "node_modules فيه آلاف الملفات، وبيتلخبط: تسطيب اتقطع في النص، أو تبديل نسخة Node، أو pull غيّر الـ lock. الأعراض غريبة ومش مرتبطة بكودك.",
            how: R`أعراض المشكلة: [[Cannot find module]] لمكتبة موجودة في package.json، أو [[invalid ELF header]] / [[was compiled against a different Node.js version]] لمكتبة native.

المكتبات الـ native (bcrypt، sharp، better-sqlite3) فيها كود مترجم لنظامك ونسخة Node بتاعتك. لو بدّلت نسخة Node بـ nvm، الكود المترجم مبقاش متوافق. [[npm rebuild]] بيعيد ترجمتهم من غير ما يمسح حاجة، وده أول حاجة تجرّبها.

لو مفيش فايدة: امسح node_modules والـ lock، ونضّف الكاش، وسطّب من الأول. مسح الـ lock بيغيّر النسخ، فلو المشروع مشترك امسح node_modules بس وشغّل [[npm ci]].

[[cache verify]] بيتأكد إن كاش npm سليم من غير ما يمسحه.`,
            when: "errors في مكتبات مش في كودك. بعد تبديل نسخة Node. بعد pull كبير.",
            mistakes: "مسح الـ lock في مشروع فريق فتغيّر نسخ الكل. ومسح node_modules قبل ما تجرّب rebuild."
          },
          teach: R`## من الأخف للأتقل

لما مكتبة تقع وانت ماغيرتش كودك، الحل بالترتيب: [[npm rebuild]] الأول، وبعدين تمسح node_modules، والـ lock في الآخر خالص. المثال مكتوب بترتيب المسح الكامل، والشرح بالترتيب الصح. اتجرّب على لينكس (ubuntu:24.04 جوه Docker مع nvm و Node 22 و 24)، لأن [[npm cache clean]] بيمسح كاش npm بتاع الجهاز كله وماينفعش يتجرّب على جهاز حد.

---

## ١. [[npm rebuild]]: جرّبه الأول

بعض المكتبات (bcrypt و sharp و better-sqlite3) فيها كود C++ لازم يتبني (compile) لنظامك ونسخة Node بتاعتك. لو بدّلت النسخة، الكود المبني ممكن مايشتغلش، ودا شكل الرسالة (من الـ docs):

~~~text الشكل
was compiled against a different Node.js version using NODE_MODULE_VERSION 127.
This version of Node.js requires NODE_MODULE_VERSION 137.
~~~

[[NODE_MODULE_VERSION]] رقم بيتغير مع كل major في Node:

~~~bash
node -p "process.versions.modules"
~~~

~~~text الناتج
Node 22:  127
Node 24:  137
~~~

[[npm rebuild]] بيعيد بناء المكتبات دي لنسختك من غير ما يمسح حاجة. جرّبته على better-sqlite3 بعد ما بدّلت من 22 لـ 24، وأول مرة وقع:

~~~text الناتج
npm error gyp ERR! find Python
npm error gyp ERR! find Python checking if "python3" can be used
npm error gyp ERR! find Python - executable path is ""
~~~

[[node-gyp]] الأداة اللي بتبني الكود ده، ومحتاجة Python و make و مترجم C++. بعد [[apt-get install python3 make g++]]:

~~~text الناتج
rebuilt dependencies successfully
~~~

> ملحوظة من نفس التجربة: better-sqlite3 13 اشتغل على 24 حتى قبل الـ rebuild. مش كل مكتبة native بتقع لما تبدّل النسخة، بس لما تقع، دي أول خطوة.

---

## ٢. [[rm -rf node_modules package-lock.json]]

- [[rm]] = remove. [[-r]] recursive (الفولدر وكل اللي جواه)، و [[-f]] force (من غير أسئلة ولا error لو مش موجود).

في مشروع فريق امسح [[node_modules]] بس وسيب الـ lock، وبعدها [[npm ci]]. مسح الـ lock معناه كل مكتبة تتحدّث لأعلى نسخة في المدى مرة واحدة، والمشكلة الأصلية تستخبى وسط تغييرات تانية.

في PowerShell:

~~~powershell
Remove-Item -Recurse -Force node_modules
~~~

---

## ٣. [[npm cache clean --force]]

npm بيحتفظ بكل باكدج نزّلها في كاش (على ويندوز [[C:\Users\ali\AppData\Local\npm-cache]]، وعلى لينكس [[~/.npm/_cacache]]). [[clean]] بيمسحه كله، و [[--force]] لازمة لأن npm بيعتبر ده مش محتاج غالبًا:

~~~text الناتج
npm warn using --force Recommended protections disabled.
~~~

وبعدها كل تسطيب بينزّل من النت تاني. نادرًا ما الكاش يكون السبب.

---

## ٤. [[npm install]]

بعد المسح بيسطّب من الأول:

~~~text الناتج
found 0 vulnerabilities
~~~

---

## ٥. [[npm cache verify]]

بيفحص الكاش ويشيل الحاجات البايظة أو اللي مالهاش لازمة، من غير ما يمسحه:

~~~text الناتج (قبل clean)
Cache verified and compressed (~/.npm/_cacache)
Content verified: 4 (12243338 bytes)
Index entries: 4
Finished in 0.047s
~~~

~~~text الناتج (بعد clean)
Content verified: 0 (0 bytes)
Index entries: 0
~~~

[[Content verified: 4]] = ٤ باكدجات اتفحصت (حوالي ١٢ ميجا)، وبعد [[clean]] بقى صفر.

---

## الترتيب الصح

| الخطوة | الأمر | بيلمس |
|---|---|---|
| ١ | [[npm rebuild]] | المكتبات الـ native بس |
| ٢ | امسح [[node_modules]] و [[npm ci]] | node_modules |
| ٣ | [[npm cache verify]] أو [[clean --force]] | كاش npm |
| ٤ | امسح الـ lock و [[npm install]] | كل النسخ (آخر حل) |

## الخلاصة

اقرا الرسالة الأول: [[NODE_MODULE_VERSION]] يبقى rebuild، و [[gyp ERR! find Python]] يبقى ناقصك build tools، و [[Cannot find module]] لمكتبة موجودة في package.json يبقى node_modules ناقص.`,
          lines: [
            R`[[rm -rf]] بيمسح الفولدر والملف من غير ما يسأل. مسح الـ lock معناه إن npm هيحسب كل النسخ من جديد (ممكن ياخد أحدث من اللي كانت)، فده للمشروع بتاعك لوحدك؛ في مشروع فريق امسح [[node_modules]] بس وخلي الـ lock يثبّت النسخ.`,
            R`بيمسح كاش npm اللي في فولدر المستخدم (نسخ المكتبات المتنزّلة قبل كده). npm بيرفض يمسحه من غير [[--force]] لأن الكاش بيصلّح نفسه عادة وده نادرًا لما يكون الحل؛ استخدمه بس لو التسطيب بيفشل بـ [[EINTEGRITY]] أو ملفات بايظة.`,
            R`بيسطّب كل حاجة من الأول: بيعمل [[node_modules]] جديد، ولو الـ lock اتمسح بيعمل واحد جديد بأحدث النسخ المسموحة. بعدها شغّل المشروع والاختبارات، وبص على [[git diff]] للـ lock قبل commit.`,
            R`بيعيد تشغيل سكربتات التسطيب وبناء المكتبات اللي فيها كود C++ (native addons زي [[bcrypt]] و [[sharp]]) على نسخة Node الحالية. أول حل لما تغيّر نسخة Node وتلاقي error فيه [[NODE_MODULE_VERSION]]، لأنه أسرع بكتير من مسح كل حاجة.`,
            R`بيفحص الكاش: بيتأكد إن كل ملف فيه سليم وبيشيل اللي مش محتاجه، ويطبع عدد الملفات والمساحة. ده الأمر الآمن اللي تجرّبه قبل [[cache clean --force]].`,
          ],
          sol: R`[[npm rebuild]] لما ينجح بيطبع [[rebuilt dependencies successfully]]. ودي خطوة أسرع وأخف من المسح، ومش بتلمس الـ lock.

الحالة اللي بيحلها: غيّرت نسخة Node بـ nvm ومكتبة native زي bcrypt أو better-sqlite3 بتقع بـ [[was compiled against a different Node.js version using NODE_MODULE_VERSION 127. This version of Node.js requires NODE_MODULE_VERSION 137]] (الأرقام حسب النسخ). الـ rebuild بيعيد ترجمتها لنسختك الحالية. ولو المكتبة محتاجة build tools ومش موجودة هتلاقي errors من [[node-gyp]] زي [[gyp ERR! find Python]]، وساعتها سطّب [[build-essential]] و python.

لو [[npm rebuild]] ما حلّش، ساعتها [[rm -rf node_modules]] و [[npm install]] (من غير ما تمسح الـ lock في الأول). مسح [[package-lock.json]] آخر حل، لأنه بيحدّث كل المكتبات مرة واحدة ويخبّي السبب الحقيقي.`
        },
        {
          cmd: "ERESOLVE و legacy-peer-deps",
          title: "تعارض الـ peer dependencies",
          desc: R`[[npm ERR! ERESOLVE unable to resolve dependency tree]] معناها مكتبة بتقول «أنا شغالة مع react 18» وانت عندك 19. [[--legacy-peer-deps]] بيخلي npm يتجاهل الكلام ده ويسطّب، وده بيخبي المشكلة مش بيحلها.

الصح إنك تعرف مين المتعارض، وتحدّث المكتبة لنسخة بتدعم اللي عندك. ولو مفيش، [[overrides]] وانت عارف انت بتعمل إيه.`,
          example: R`npm install
npm explain react
npm view react-day-picker peerDependencies
npm install react-day-picker@latest
npm install --legacy-peer-deps
echo "legacy-peer-deps=true" >> .npmrc`,
          try: "في مشروع تجربة سطّب react@19 وبعدين مكتبة قديمة معمولة لـ react 17، واقرا رسالة ERESOLVE لحد ما تفهم مين طالب إيه.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** عندك [[react@18.3.1]] وكتبت [[npm i react-dom@19.0.0]]. اقرا رسالة npm وطلّع منها ٣ حاجات: مين موجود، ومين طالب إيه، والاقتراح.`, done: R`[[Found: react@18.3.1]]، و [[peer react@"^19.0.0" from react-dom@19.0.0]]، والاقتراح «retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution».` },
            { lvl: 'تطبيق', t: R`**محاكاة:** نفّذ الاقتراح الغلط: [[npm i react-dom@19.0.0 --legacy-peer-deps]]، وبعدين [[npm ls]]، وبعدين شغّل [[renderToString]] من [[react-dom/server]].`, done: R`التسطيب عدّى و [[npm ls]] خرج بـ 0 من غير أي تحذير، بس التشغيل وقع بـ [[Error: Incompatible React versions: The "react" and "react-dom" packages must have the exact same version]]: المشكلة اتأجلت للـ runtime.` },
            { lvl: 'تطبيق', t: R`**صلّح:** نفس المشروع، الحل الصح: [[npm view react-dom@19.0.0 peerDependencies]]، وبعدين نسخة react-dom اللي بتطابق react 18.`, done: R`[[npm view]] طلّع [[{ react: '^19.0.0' }]]، و [[npm i react-dom@18.3.1]] عدّى من غير flags، و [[renderToString]] رجّع [[<b>x</b>]].` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من وثائق npm، إيه الفرق بين [[--force]] و [[--legacy-peer-deps]] و [[overrides]]؟ واكتب [[overrides]] بيجبر مكتبة فرعية على نسخة معينة.`, done: R`كتبت الفرق (legacy بيتجاهل peers خالص، و force بيسطّب ولو فيه تعارض، و overrides بيغيّر النسخة اللي في الشجرة بإرادتك)، ومثال overrides اتسطّب و [[npm ls <pkg>]] بيوري النسخة الجديدة.` },
          ],
          deep: {
            why: "الرسالة طويلة ومخيفة، فالناس بتنسخ أول حل على النت: legacy-peer-deps. التسطيب بيعدّي، والمشكلة بتظهر بعدين وقت التشغيل في شكل error ملهوش علاقة.",
            how: R`الـ [[peerDependencies]] مش مكتبة المكتبة محتاجاها جواها، دي مكتبة لازم «انت» تكون مسطّبها، زي plugin لـ React محتاج React نفسه. المكتبة بتقول النسخ اللي اتجرّبت معاها.

من npm 7، npm بيسطّب الـ peers لوحده وبيرفض لو فيه تعارض. رسالة ERESOLVE فيها سطرين مهمين: [[Found:]] اللي عندك، و [[Could not resolve dependency: peer ...]] اللي المكتبة عايزاه ومين طالبه.

[[npm explain]] (هو نفسه npm why) بيوريك مين جايب الباكدج. و [[npm view ... peerDependencies]] بيوريك آخر نسخة من المكتبة بتدعم إيه، وغالبًا الحل تحديثها.

[[--legacy-peer-deps]] بيرجّع سلوك npm 6: يتجاهل الـ peers خالص. و [[--force]] أسوأ: بيسطّب نسخ متعارضة. لو مضطر، حط [[legacy-peer-deps=true]] في .npmrc بتاع المشروع بدل الفلاج، عشان جهازك والـ CI والـ Dockerfile يمشوا بنفس الطريقة ويطلعوا نفس الـ lock.`,
            when: "أول ما تشوف ERESOLVE. اقرا الرسالة الأول، ودوّر على نسخة أحدث من المكتبة قبل أي فلاج.",
            mistakes: "في مشروع حقيقي كان الـ Dockerfile فيه npm ci --legacy-peer-deps، فالـ build بيعدّي وتعارض النسخ متخبّي لحد ما يوقع وقت التشغيل. وغلطة تانية: الفلاج على جهازك بس، فالـ lock يطلع مختلف و npm ci في الـ CI يفشل."
          },
          teach: R`## مكتبة بتقول «أنا مش مضمونة مع النسخة دي»

[[peerDependencies]] مكتبات **انت** لازم تكون مسطّبها عشان المكتبة تشتغل، زي plugin لـ React محتاج React. والمكتبة بتكتب النسخ اللي اتجرّبت عليها. لو نسختك برا المدى، npm بيرفض بـ ERESOLVE. اتجرّب على ويندوز 11 (npm 11.17): [[react@19]] وبعدين [[react-day-picker@8.9.1]].

---

## ١. [[npm install]]: الرسالة

~~~text الناتج
npm error code ERESOLVE
npm error ERESOLVE unable to resolve dependency tree
npm error
npm error While resolving: lpeer@1.0.0
npm error Found: react@19.3.0
npm error node_modules/react
npm error   react@"^19.3.0" from the root project
npm error
npm error Could not resolve dependency:
npm error peer react@"^16.8.0 || ^17.0.0 || ^18.0.0" from react-day-picker@8.9.1
npm error node_modules/react-day-picker
npm error   react-day-picker@"8.9.1" from the root project
npm error
npm error Fix the upstream dependency conflict, or retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution.
~~~

اقرا ٣ حاجات بس:

| السطر | معناه |
|---|---|
| [[Found: react@19.3.0]] | اللي عندك |
| [[peer react@"^16.8.0 || ^17.0.0 || ^18.0.0"]] | اللي المكتبة بتقبله. [[||]] = «أو»، يعني 16 أو 17 أو 18 |
| [[from react-day-picker@8.9.1]] | مين اللي طالب |

19 مش في القايمة. والسطر الأخير بيقترح الفلاجين، وبيقولك بنفسه إن النتيجة [[incorrect (and potentially broken)]]: غلط وممكن تبوظ.

---

## ٢. [[npm explain react]]

~~~text الناتج
react@19.3.0
node_modules/react
  react@"^19.3.0" from the root project
~~~

react جاية من المشروع مباشرة، يعني انت اللي اخترت 19. لو كانت جاية من مكتبة تانية كانت هتظهر في السلسلة.

---

## ٣. [[npm view react-day-picker peerDependencies]]

بيسأل الـ registry: المكتبة دي بتقبل إيه؟

~~~text الناتج: npm view react-day-picker@8.9.1 peerDependencies
{ react: '^16.8.0 || ^17.0.0 || ^18.0.0', 'date-fns': '^2.28.0' }
~~~

~~~text الناتج: npm view react-day-picker peerDependencies (آخر نسخة)
{ react: '>=16.8.0', '@types/react': '>=16.8.0' }
~~~

~~~text الناتج: npm view react-day-picker@8 peerDependencies --json (آخر 8.x)
"react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0",
~~~

يعني النسخ الأحدث (حتى جوه 8) ضافت 19. المشكلة في النسخة القديمة اللي اخترناها، مش في المكتبة.

---

## ٤. [[npm install react-day-picker@latest]]

~~~text الناتج
found 0 vulnerabilities
~~~

[[npm ls react-day-picker]] قال [[react-day-picker@10.0.2]]، من غير أي فلاج. ده الحل الصح في أغلب الحالات (ولو مش عايز تنقل major، [[@8]] كانت هتكفي).

---

## ٥. [[npm install --legacy-peer-deps]]

[[legacy]] = قديم: «اتصرف زي npm 6 واتجاهل الـ peers خالص». على النسخة القديمة 8.9.1:

~~~text الناتج
found 0 vulnerabilities
~~~

عدّى. بس بص [[npm ls]] شايف إيه:

~~~text الناتج
+-- react-day-picker@8.9.1
| $__bt-- react@19.3.0 deduped invalid: "^16.8.0 || ^17.0.0 || ^18.0.0" from node_modules/react-day-picker
$__bt-- react@19.3.0 invalid: ...

npm error code ELSPROBLEMS
~~~

[[invalid]]: التعارض لسه موجود، الفلاج بس سكّت التسطيب. ممكن تشتغل وممكن تقع وقت التشغيل.

---

## ٦. [[echo "legacy-peer-deps=true" >> .npmrc]]

- [[>>]] ضيف في آخر الملف (و [[>]] كان هيمسحه الأول).
- [[.npmrc]] إعدادات npm للمشروع ده.

بعدها [[npm config get legacy-peer-deps]] بيقول [[true]]، وكل [[npm install]] و [[npm ci]] (على جهازك والـ CI والـ Dockerfile) بيمشوا بنفس الإعداد، فالـ lock يطلع واحد.

### على Windows PowerShell 5.1 خد بالك

نفس السطر في PowerShell 5.1 كتب الملف UTF-16، و npm ماعرفش يقراه:

~~~text الناتج
npm warn Unknown project config "��l e g a c y - p e e r - d e p s ". ...
false
~~~

في PowerShell 7 اتكتب UTF-8 واشتغل. وفي الاتنين ده شغال:

~~~powershell
Add-Content .npmrc "legacy-peer-deps=true"
~~~

---

## الخلاصة

| الخطوة | الأمر |
|---|---|
| اقرا Found و peer و from | الرسالة نفسها |
| مين جايب المكتبة | [[npm explain اسم]] |
| النسخ الأحدث بتقبل إيه | [[npm view اسم peerDependencies]] |
| الحل الصح | [[npm install اسم@latest]] (أو آخر نسخة في نفس الـ major) |
| آخر حل | [[legacy-peer-deps=true]] في [[.npmrc]] المشروع |`,
          lines: [
            R`ده التسطيب العادي اللي بيقف بـ [[ERESOLVE unable to resolve dependency tree]]. متقفش عند السطر الأول: [[Found]] بيقولك النسخة اللي عندك (مثلًا react 19)، و [[Could not resolve dependency]] بعده بيقولك مين طالب نسخة تانية وبأنهي مدى.`,
            R`بيوريك [[react]] موجود ليه وبأنهي نسخة، وكل مكتبة طالباه كـ peer وبأنهي مدى. كده تعرف مين بالظبط اللي مش متوافق بدل ما تخمّن من رسالة الـ error.`,
            R`[[peerDependencies]] هي النسخ اللي المكتبة بتقول إنها بتشتغل معاها من المكتبات اللي انت المفروض تسطّبها (هنا react). لو المدى مفيهوش نسختك، يبقى النسخة دي من المكتبة لسه مش داعمة react بتاعك.`,
            R`غالبًا المكتبة نزّلت نسخة أحدث بتدعم react الجديد، فتحديثها بيحل المشكلة من جذرها. اتأكد الأول بـ [[npm view react-day-picker@latest peerDependencies]] إن الجديدة بتدعم نسختك فعلًا.`,
            R`[[--legacy-peer-deps]] بيخلي npm يتجاهل الـ peerDependencies كلها زي npm 6، فالتسطيب يعدّي. المشكلة مش بتتحل: المكتبة ممكن تقع وقت التشغيل لو مش متوافقة فعلًا، والإعداد ده مش بيتسجّل في أي ملف، فزميلك والـ CI هيقفوا عند نفس الـ error.`,
            R`[[>>]] بيضيف السطر في آخر [[.npmrc]] بتاع المشروع (ويعمله لو مش موجود)، فكل [[npm install]] و [[npm ci]] للفريق والـ CI يستخدم نفس الإعداد. ده لما تكون جرّبت ومتأكد إن المكتبة شغالة، واكتب جنبه في الـ README ليه.`,
          ],
          sol: R`مع [[react@19]] وبعدين [[react-day-picker@8.9.1]]:

[[npm error code ERESOLVE]] و [[ERESOLVE unable to resolve dependency tree]] و [[Found: react@19.3.0]] ([[react@"^19.3.0" from the root project]]) و [[Could not resolve dependency:]] و [[peer react@"^16.8.0 || ^17.0.0 || ^18.0.0" from react-day-picker@8.9.1]].

القراية: الـ Found هو اللي عندك، والـ peer هو اللي المكتبة بتقول إنها بتشتغل معاه. المكتبة دي ما اتجربتش على React 19. الحل الأول تشوف نسخة أحدث: [[npm view react-day-picker@8 peerDependencies]] بيوريك إن آخر 8.x ضافت [[^19.0.0]]، فـ [[npm i react-day-picker@8]] نجح من غير أي flag.

[[--legacy-peer-deps]] بيسطّب وخلاص، والمكتبة ممكن تشتغل وممكن تقع وقت التشغيل. استخدمه لما تتأكد إن مفيش نسخة متوافقة وجرّبت بنفسك، مش كأول حل.`
        },
        {
          cmd: "pnpm و yarn",
          title: "بدائل npm و corepack",
          desc: "نفس الفكرة بأوامر شبه متطابقة. pnpm أسرع وبيوفر مساحة (بيشارك المكتبات بين المشاريع). [[corepack]] بيدير نسخهم، وبييجي مع Node لحد 24 بس، ومن Node 25 بتسطّبه بـ [[npm i -g corepack]]. والمشروع بيحدد مديره في حقل [[packageManager]].",
          example: R`corepack enable
pnpm install
pnpm add express
pnpm dlx create-next-app
npm pkg set packageManager=pnpm@9.12.0`,
          try: "لو المشروع فيه pnpm-lock.yaml استخدم pnpm، ولو yarn.lock استخدم yarn. متخلطش، كل واحد ليه lock مختلف.",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** نسخة corepack اللي جاية مع Node بتاعك كام؟ وجرّب [[npx -y pnpm@9.12.0 --version]] من غير تسطيب global.`, done: R`[[corepack --version]] طبع [[0.36.0]] على Node 24.22.1، والتاني طبع [[9.12.0]]. وعرفت من وثائق Node إن corepack مش جاي مع Node 25 وما بعده.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس package.json فيه express: سطّبه بـ npm في فولدر وبـ [[npx -y pnpm@9.12.0 install]] في فولدر تاني. قارن الوقت وشكل [[node_modules]] (فيه [[.pnpm]]؟).`, done: R`عندك رقمين للوقت، ولقيت إن pnpm بيحط المكتبات في [[node_modules/.pnpm]] ويعمل links، وإن [[require]] لمكتبة مش مكتوبة في package.json بيقع مع pnpm وبيعدّي مع npm (phantom dependency).` },
            { lvl: 'تحدي', t: R`**اشرحها:** فريق فيه ناس بتستخدم npm وناس pnpm على نفس الريبو. إيه اللي بيحصل للـ lock files؟ وإزاي [[packageManager]] و corepack بيمنعوا ده؟`, done: R`كتبت إن هيبقى فيه [[package-lock.json]] و [[pnpm-lock.yaml]] بنسخ مختلفة، وإن [[packageManager: pnpm@9.12.0]] مع corepack بيخلي الكل يستخدم نفس الأداة بنفس النسخة.` },
          ],
          deep: {
            why: "مشروع هتشتغل عليه بيستخدم pnpm، أو عايز تسطيب أسرع ومساحة أقل. لازم تعرف الفرق وإزاي متخلطش.",
            how: R`التلاتة بيقروا نفس package.json. الفرق في التسطيب والـ lock: npm بيعمل package-lock.json، و yarn بيعمل yarn.lock، و pnpm بيعمل pnpm-lock.yaml. المشروع بيستخدم واحد بس، وتعرفه من ملف الـ lock الموجود.

pnpm بيحفظ كل نسخة من كل مكتبة مرة واحدة على الجهاز، و node_modules بتاع كل مشروع بيشاور عليها بلينكات. فمشروع جديد بيتسطّب في ثواني وبياخد مساحة قليلة جدًا. وكمان صارم: مكتبة مش في package.json مش هتقدر تستوردها حتى لو موجودة كفرعية.

[[corepack]] (جاي مع Node لحد 24، ومن 25 بيتسطّب بـ npm i -g corepack) بيسطّب ويشغّل النسخة الصح من pnpm أو yarn حسب حقل [[packageManager]] في package.json. فمش محتاج تسطّبهم عام.

الأوامر شبه بعض: [[pnpm add]] بدل install باسم، و [[pnpm dlx]] بدل npx، والباقي نفسه.`,
            when: "pnpm لمشاريعك الجديدة لو عايز سرعة. والمشاريع الموجودة: اللي فيها.",
            mistakes: R`npm install في مشروع pnpm: بيعمل package-lock جنب pnpm-lock وبيبوّظ node_modules. شوف الـ lock الأول.

في مشروع حقيقي كان الـ CI فيه [[pnpm/action-setup]] بـ [[version: 10]]، وفي نفس الوقت [[packageManager]] في package.json بنسخة تانية، والاتنين لما يختلفوا الـ action بيفشل. سيب النسخة في packageManager بس، والـ action بيقراها لوحده. وفي مشروع تاني كان [[corepack enable]] في الـ CI من غير packageManager أصلًا، فكل run بياخد أي نسخة pnpm متاحة.`
          },
          teach: R`## نفس package.json، أداة تانية

pnpm و yarn بيقروا نفس package.json زي npm، بس ليهم lock مختلف وطريقة تسطيب مختلفة. و [[corepack]] بيجيب النسخة الصح منهم. اتجرّب على لينكس جوه [[node:22-slim]] (corepack 0.36 جاي معاه)، لأن [[corepack enable]] بيكتب ملفات في فولدر Node على الجهاز (على ويندوز في [[C:\Program Files\nodejs]] ومحتاج أدمن).

---

## ١. [[corepack enable]]

~~~bash
which pnpm
corepack enable
which pnpm
ls -l $(which pnpm)
~~~

~~~text الناتج
(قبل: ولا حاجة)
/usr/local/bin/pnpm
lrwxrwxrwx 1 root root 41 Oct  6 13:14 /usr/local/bin/pnpm -> ../lib/node_modules/corepack/dist/pnpm.js
~~~

قبلها [[pnpm]] مش موجود. بعدها بقى فيه [[pnpm]] (و [[yarn]]) كـ symlink ([[->]] يعني بيشاور على) لسكربت تبع corepack. فلما تكتب [[pnpm]]، corepack هو اللي بيشتغل الأول ويقرر أنهي نسخة pnpm يشغّل.

> corepack جاي مع Node لحد 24. من Node 25 مش جاي، ومحتاج [[npm i -g corepack]] الأول.

---

## بعدها على طول: آخر سطر في المثال [[npm pkg set packageManager=pnpm@9.12.0]]

شغّلته قبل باقي الأوامر لأنه اللي بيحدد النسخة:

~~~text package.json
"packageManager": "pnpm@9.12.0"
~~~

~~~bash
pnpm --version
~~~

~~~text الناتج
9.12.0
~~~

corepack قرا الحقل، ونزّل pnpm 9.12.0 بالظبط وشغّلها. أي حد في الفريق مع [[corepack enable]] هياخد نفس النسخة. (عملت [[COREPACK_ENABLE_DOWNLOAD_PROMPT=0]] عشان مايسألش «أنزّل؟» جوه Docker.)

---

## ٢. [[pnpm install]]

زي [[npm install]]: بيقرا package.json ويسطّب. بيعمل [[pnpm-lock.yaml]] بدل [[package-lock.json]].

---

## ٣. [[pnpm add express]]

[[add]] بدل [[install اسم]]:

~~~text الناتج
Progress: resolved 66, reused 0, downloaded 66, added 66, done

dependencies:
+ express 5.2.1

Done in 2.9s
~~~

| الكلمة | معناها |
|---|---|
| [[resolved 66]] | حسب ٦٦ باكدج محتاجهم |
| [[reused 0]] | ولا واحد كان موجود في المخزن (أول مرة على الجهاز ده) |
| [[downloaded 66]] | نزّلهم كلهم |

### node_modules بتاع pnpm شكله مختلف

~~~text الناتج: ls -la node_modules
.modules.yaml
.pnpm
express -> .pnpm/express@5.2.1/node_modules/express
~~~

- [[express]] بس على أول مستوى، مش الـ ٦٦. فلو كودك عمل [[import]] لمكتبة مش في package.json، pnpm مش هيلاقيها (npm كان هيلاقيها بالصدفة).
- [[express]] لينك لـ [[.pnpm/express@5.2.1/...]]، والملفات نفسها لينكات لمخزن واحد على الجهاز. فالمشروع التاني اللي محتاج express 5.2.1 هيقول [[reused]] بدل [[downloaded]].

---

## ٤. [[pnpm dlx create-next-app]]

[[dlx]] = download and execute، زي [[npx]] بالظبط. جرّبتها بـ [[pnpm dlx cowsay hi]] وطلعت نفس البقرة.

---

## لو غلطت وشغّلت npm في مشروع pnpm

~~~text الناتج: npm install
npm warn ERESOLVE overriding peer dependency
npm warn While resolving: accepts@2.0.0
npm warn Found: peer eslint-plugin-import@">=2.18.0" from eslint-config-standard@14.1.1
npm warn node_modules/.pnpm/accepts@2.0.0/node_modules/accepts/node_modules/eslint-config-standard
...
~~~

npm دخل جوه [[.pnpm]] وبدأ يقرا حاجات مش بتاعته، وعمل [[package-lock.json]] جنب [[pnpm-lock.yaml]]. امسح الـ lock الجديد ومتعملوش commit.

---

## الأوامر جنب بعض

| npm | pnpm | yarn |
|---|---|---|
| [[npm install]] | [[pnpm install]] | [[yarn]] |
| [[npm install express]] | [[pnpm add express]] | [[yarn add express]] |
| [[npm install -D x]] | [[pnpm add -D x]] | [[yarn add -D x]] |
| [[npm run dev]] | [[pnpm dev]] | [[yarn dev]] |
| [[npx x]] | [[pnpm dlx x]] | [[yarn dlx x]] |
| [[package-lock.json]] | [[pnpm-lock.yaml]] | [[yarn.lock]] |

(عمود yarn من الـ docs، ماتجربش هنا.)

## الخلاصة

بص على ملف الـ lock قبل أي أمر، وثبّت الأداة ونسختها في [[packageManager]].`,
          lines: [
            R`[[corepack]] أداة جاية مع Node لحد 24، و [[enable]] بيعمل أوامر [[pnpm]] و [[yarn]] بتعدّي عليه الأول، فيشغّل النسخة المكتوبة في [[packageManager]] بتاع المشروع. على ويندوز محتاج صلاحيات أدمن لأنه بيكتب في فولدر Node، ومن Node 25 بتسطّبه بـ [[npm i -g corepack]].`,
            R`بيسطّب كل المكتبات من [[package.json]] زي [[npm install]]، بس بيعمل [[pnpm-lock.yaml]] بدل [[package-lock.json]]، وبيحط المكتبات مرة واحدة في store على الجهاز ويربطها، فأسرع وأقل مساحة. متخلطش مديرين في مشروع واحد: يبقى عندك lock اتنين.`,
            R`[[add]] في pnpm (وفي yarn) هو اللي بيضيف مكتبة جديدة لـ dependencies، زي [[npm install express]] بالظبط بس الاسم مختلف، وبيكتبها في [[package.json]] والـ lock بتاع pnpm. والـ [[-D]] نفسها لـ devDependencies.`,
            R`[[dlx]] بتنزّل الأداة مؤقتًا وتشغّلها من غير ما تتسطب في المشروع، بالظبط زي [[npx]]. هنا بتعمل مشروع Next جديد بآخر نسخة من [[create-next-app]] (في yarn الحديث: [[yarn dlx]]).`,
            R`بيكتب في [[package.json]] خانة [[packageManager]] باسم المدير ونسخته بالظبط، فـ corepack يشغّل [[pnpm@9.12.0]] لكل الفريق والـ CI. من غيرها كل جهاز بيستخدم أي نسخة pnpm عنده، وشكل الـ lock يختلف بينهم.`,
          ],
          sol: R`الإجابة إنك تبص على ملف الـ lock قبل أي أمر:

[[package-lock.json]] يبقى [[npm ci]] أو [[npm install]]. [[pnpm-lock.yaml]] يبقى [[pnpm install]]. [[yarn.lock]] يبقى [[yarn]]. و [[bun.lock]] يبقى bun. وكمان حقل [["packageManager": "pnpm@9.12.0"]] في package.json بيقولك الأداة والنسخة، ومع [[corepack enable]] الأمر [[pnpm]] بيستخدم النسخة دي بالظبط.

لو غلطت وعملت [[npm install]] في مشروع pnpm: هيتعمل [[package-lock.json]] جديد جنب [[pnpm-lock.yaml]]، والنسخ ممكن تختلف عن اللي الفريق شغال بيها. امسح الملف الجديد ومتعملوش commit. ولو المشروع فيه [[workspace:*]] npm غالبًا هيقع بـ [[Unsupported URL Type "workspace:"]]، ودي علامة إنه pnpm.`
        },
        {
          cmd: "workspaces و link",
          title: "مشروع فيه أكتر من باكدج",
          desc: "monorepo: فولدر فيه api و web و shared. الـ workspaces بتخلي npm يسطّب الكل مرة واحدة ويربط shared بالباقي كلينك. و [[npm link]] لتجربة مكتبة بتطوّرها في مشروع تاني.",
          example: R`npm init -w packages/shared
npm install -w apps/api express
npm run build --workspaces
npm run dev -w apps/web
npm link ../my-lib`,
          try: R`اعمل مشروع فيه [[workspaces: ["apps/*", "packages/*"] ]] وشوف إن node_modules واحد في الجذر.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** بعد [[npm init -w packages/shared -y]] و [[npm init -w apps/api -y]]، إيه اللي هيبقى في [[workspaces]] في package.json الجذر؟`, done: R`[[npm pkg get workspaces]] طلّع [[["packages/shared", "apps/api"]]]: npm زوّدهم لوحده.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[packages/shared/index.js]] فيه [[exports.hi]]، وسمّيه [[@lab/shared]]، وسطّبه في الـ api بـ [[npm i @lab/shared -w apps/api]]، واستخدمه من جوه [[apps/api]].`, done: R`[[node_modules/@lab/shared]] طلع symlink للفولدر، و [[node -p "require('@lab/shared').hi('api')"]] من جوه apps/api طبع [[hi api]]، و dependencies بتاعة الـ api فيها [[@lab/shared: ^1.0.0]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[npm run test --workspaces --if-present]] وقع رغم إن [[--if-present]] موجود. ليه؟`, done: R`لأن [[npm init -y]] بيحط سكربت test افتراضي [[echo "Error: no test specified" && exit 1]]، فالسكربت «موجود» وبيفشل ([[npm error workspace @lab/shared@1.0.0]]). الحل تمسحه أو تكتب اختبار حقيقي.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** طوّر مكتبة صغيرة بـ [[npm link]] مرة، وبـ workspaces مرة. اكتب الفرق في: هل لازم تعمل link تاني بعد [[npm ci]]؟ وهل زميلك بياخد نفس الإعداد من git؟`, done: R`لقيت إن [[npm link]] بيضيع بعد [[npm ci]] ومش متسجّل في الريبو، و workspaces متسجّلة في package.json فأي حد يعمل clone بياخدها.` },
          ],
          deep: {
            why: "عندك API و web و كود مشترك بينهم (types، وvalidation). تنسخ المشترك في الاتنين؟ يتفرق. تنشره كباكدج؟ تقيل. الـ workspaces بيخليهم مشروع واحد.",
            how: R`في package.json الجذر: [[workspaces: ["apps/*", "packages/*"] ]]. كل فولدر جواهم مشروع بـ package.json بتاعه. [[npm install]] في الجذر بيسطّب الكل في node_modules واحد، وبيعمل لينك لكل workspace باسمه، فـ [[apps/api]] بيستورد [[@myapp/shared]] كأنها مكتبة، وأي تعديل فيها بيظهر فورًا.

[[-w]] (workspace) بيوجّه الأمر لمشروع فرعي: [[npm install -w apps/api express]] بيضيف express لـ api بس. [[--workspaces]] على الكل.

[[npm link]] لحالة تانية: مكتبة بتطوّرها في فولدر منفصل وعايز تجرّبها في مشروع. بيعمل لينك من node_modules للفولدر بتاعها.

للـ monorepos الكبيرة فيه أدوات فوق ده (Turborepo، Nx) بتشغّل الـ builds بالترتيب وبتعمل كاش.`,
            when: "لما يبقى عندك كود مشترك بين مشروعين. وقبل كده، مشروع واحد أبسط.",
            mistakes: "مشروع فرعي فيه node_modules خاص بيه بالغلط، فنسختين من react. وتنسى npm link بعد ما تخلص فيفضل المشروع بيشاور على فولدر محلي."
          },
          teach: R`## مشروع واحد فيه كذا باكدج

[[workspaces]] حقل في package.json الجذر بيقول «الفولدرات دي مشاريع جوه المشروع». npm بيسطّب الكل في [[node_modules]] واحد ويعمل لينك لكل واحد باسمه. اتجرّب على ويندوز 11 (npm 11.17)، و [[npm link]] على لينكس جوه [[node:22-slim]] لأنه بيعمل لينك في فولدر الباكدجات العامة بتاع الجهاز.

---

## الأول: الجذر

~~~powershell
npm init -y
npm pkg set "workspaces[0]=apps/*" "workspaces[1]=packages/*"
~~~

[[workspaces[0]]] أول عنصر في array اسمها workspaces. والنتيجة:

~~~text package.json (الجذر)
"workspaces": [
  "apps/*",
  "packages/*"
]
~~~

[[*]] يعني «أي فولدر جوه». فـ [[apps/api]] و [[apps/web]] و [[packages/shared]] كلهم workspaces.

---

## ١. [[npm init -w packages/shared]]

- [[-w]] اختصار [[--workspace]]: «الأمر ده لـ workspace معين».
- [[init]] مع [[-w]] بيعمل الفولدر و package.json جواه (ضفت [[-y]] عشان مايسألش).

~~~text الناتج
added 1 package in 528ms
~~~

[[added 1 package]]: الباكدج الجديدة نفسها اتربطت في [[node_modules]] الجذر. وعملت بنفس الطريقة [[apps/api]] و [[apps/web]].

---

## ٢. [[npm install -w apps/api express]]

express اتكتب في [[apps/api/package.json]] بس:

~~~text apps/api/package.json
"dependencies": {
  "express": "^5.2.1"
}
~~~

بس اتسطّب في [[node_modules]] **الجذر**. و [[apps/api]] نفسها فيها [[package.json]] بس، من غير node_modules ولا lock.

### اللينكات

~~~powershell
Get-ChildItem node_modules | Where-Object LinkType | Select-Object Name, LinkType, Target
~~~

~~~text الناتج
Name   LinkType Target
----   -------- ------
api    Junction C:\Users\ali\mono\apps\api
shared Junction C:\Users\ali\mono\packages\shared
web    Junction C:\Users\ali\mono\apps\web
~~~

[[Junction]] نوع لينك لفولدرات على ويندوز (على لينكس symlink). يعني [[node_modules/shared]] مش نسخة، ده نفس الفولدر. جرّبت:

~~~text packages/shared/index.js
module.exports = { hello: (n) => "hello " + n };
~~~

~~~text apps/api/index.js
const { hello } = require("shared");
console.log(hello("api"));
~~~

~~~text الناتج: node apps/api/index.js
hello api
~~~

[[require("shared")]] باسمها كأنها من npm، وأي تعديل في shared بيظهر على طول.

### الشجرة

~~~text الناتج: npm ls --depth=0
mono@1.0.0 C:\Users\ali\mono
+-- api@1.0.0 -> .\apps\api
| $__bt-- express@5.2.1
+-- shared@1.0.0 -> .\packages\shared
$__bt-- web@1.0.0 -> .\apps\web
~~~

---

## ٣. [[npm run build --workspaces]]

[[--workspaces]] = شغّل السكربت في **كل** الـ workspaces (اللي عنده السكربت):

~~~text الناتج
> api@1.0.0 build
> echo building $npm_package_name

building $npm_package_name

> web@1.0.0 build
...
> shared@1.0.0 build
...
~~~

بالترتيب، واحد ورا التاني. ([[$npm_package_name]] اتطبع زي ما هو لأن السكربتات على ويندوز بتشتغل بـ cmd، ودا موضوع درس «npm scripts».) وفيه اختصار [[-ws]] بس npm 11 طلّع عليه تحذير إنه هيتشال، فاكتبها كاملة.

---

## ٤. [[npm run dev -w apps/web]]

~~~text الناتج
> web@1.0.0 dev
> echo dev in web

dev in web
~~~

[[-w]] بالمسار ([[apps/web]]) أو بالاسم ([[web]]).

---

## ٥. [[npm link ../my-lib]]

حالة تانية: مكتبة في فولدر منفصل (مش workspace)، وعايز تجرّبها في مشروع قبل ما تنشرها.

~~~text الناتج (node:22-slim)
node_modules/my-lib -> ../../my-lib
/usr/local/lib/node_modules/my-lib -> ../../../../w/my-lib
~~~

عمل لينكين: واحد في المشروع، وواحد في فولدر الباكدجات العامة للجهاز (ده سبب إني ماجربتهوش على ويندوز). ولما عدّلت [[my-lib/index.js]]:

~~~text الناتج
from my-lib v1
from my-lib v2 (edited)
~~~

التعديل ظهر من غير أي تسطيب. ولما تخلص: [[npm unlink my-lib]] بيشيل اللينك من المشروع.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[npm init -y -w packages/shared]] | workspace جديد |
| [[npm install -w apps/api express]] | مكتبة لـ workspace واحد (والتسطيب في الجذر) |
| [[npm run build --workspaces]] | السكربت في الكل |
| [[npm run dev -w apps/web]] | السكربت في واحد |
| [[npm link ../my-lib]] | اربط فولدر برا المشروع |

> التسطيب دايمًا من الجذر بـ [[-w]]. [[npm install]] جوه [[apps/api]] نفسها بيعمل lock و node_modules تانيين.`,
          lines: [
            R`[[-w]] (workspace) بيعمل فولدر [[packages/shared]] فيه [[package.json]] جديد، ويضيف المسار ده لخانة [[workspaces]] في [[package.json]] الأساسي. كده npm يعرف إن ده باكدج من المشروع ويربطه في [[node_modules]] بدل ما يدوّر عليه في npm.`,
            R`بيضيف express في [[package.json]] بتاع [[apps/api]] بس، فالـ web مش هيبان عنده كـ dependency. التسطيب نفسه بيروح [[node_modules]] اللي في جذر المشروع، والـ lock واحد للكل.`,
            R`[[--workspaces]] بيشغّل سكربت [[build]] في كل workspace واحد ورا التاني. لو workspace مفيهوش [[build]] الأمر بيفشل عنده، فضيف [[--if-present]] عشان يتخطاه.`,
            R`[[-w apps/web]] بيشغّل [[dev]] في الـ workspace ده بس، من جذر المشروع من غير [[cd]]. مفيد لما عايز تشغّل الواجهة لوحدها وانت شغال على حاجة فيها.`,
            R`بيربط فولدر [[../my-lib]] جوه [[node_modules]] بتاع مشروعك كـ symlink بدل نسخة من npm، فأي تعديل في المكتبة يبان على طول من غير نشر. افتكر تشيله بـ [[npm unlink]] بعد التجربة، وأول [[npm install]] ممكن يشيل الربط من غير ما تاخد بالك.`,
          ],
          sol: R`بعد [[npm pkg set workspaces]] و [[npm init -w packages/shared]] و [[npm init -w apps/api]] و [[npm install -w apps/api ms]]:

في الجذر [[node_modules]] واحد، وفيه [[ms]] نفسها، وفيه كمان [[api -> ../apps/api]] و [[shared -> ../packages/shared]] كـ symlinks. و [[apps/api]] فيها [[package.json]] بس، من غير node_modules. و [[package-lock.json]] واحد في الجذر.

والـ [[ms]] اتكتبت في [[apps/api/package.json]] مش في package.json بتاع الجذر. أي باكدج تقدر تعمل [[import]] لـ [[shared]] باسمها كأنها متسطبة من npm.

الغلط الشائع: تعمل [[npm install]] جوه [[apps/api]] نفسها، فيتعمل lock و node_modules تانيين جواها. التسطيب دايمًا من الجذر بـ [[-w]]. ولو apps/api عندها node_modules، غالبًا عشان نسخة مختلفة من مكتبة موجودة في الجذر، ودا عادي.`,
          solCode: R`npm init -y
npm pkg set "workspaces[0]=apps/*" "workspaces[1]=packages/*"
npm init -y -w packages/shared
npm init -y -w apps/api
npm install -w apps/api ms
ls -la node_modules | grep -E "api|shared|ms"`
        },
        {
          cmd: ".npmrc",
          title: "إعدادات npm و registries خاصة",
          desc: "ملف إعدادات npm: في المشروع أو في [[~/.npmrc]]. فيه الـ registry، والتوكن للباكدجات الخاصة (GitHub Packages)، وإعدادات زي [[save-exact]] اللي بتخلي التسطيب بنسخ ثابتة من غير ^.",
          example: R`npm config list
npm config set save-exact true
npm config get registry
echo "//npm.pkg.github.com/:_authToken=TOKEN" >> ~/.npmrc
echo "@myorg:registry=https://npm.pkg.github.com" >> .npmrc`,
          try: "فعّل [[save-exact]] وسطّب مكتبة وشوف النسخة اتكتبت من غير ^.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[.npmrc]] في المشروع فيه [[save-exact=true]]. بعد [[npm i ms@2.1.3]] package.json هيبقى فيه إيه؟`, done: R`[["ms": "2.1.3"]] من غير [[^]]، و [[npm config get save-exact]] رجّع [[true]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[.npmrc]] فيه [[save-exact=false]] وانت شغّلت [[npm_config_save_exact=true npm config get save-exact]]. مين بيكسب؟`, done: R`طبع [[true]]: متغير البيئة [[npm_config_*]] أقوى من ملف المشروع، وده اللي الـ CI بيستخدمه عشان يغيّر إعداد من غير ما يلمس الملف.` },
            { lvl: 'تحدي', t: R`**محاكاة:** زوّد [[@lab:registry=https://npm.example.test/]] في [[.npmrc]]، وجرّب [[npm config get @lab:registry]] و [[npm i @lab/thing]]. وقول التوكن المفروض يتحط فين ومينفعش يتحط فين.`, done: R`الأول رجّع الرابط، والتاني وقع بـ [[npm error code ENOTFOUND]] و [[syscall getaddrinfo]] (الدومين مش موجود)، وكتبت إن التوكن في [[~/.npmrc]] أو [[$__{NPM_TOKEN}]] من البيئة، مش في [[.npmrc]] اللي في الريبو.` },
          ],
          deep: {
            why: "محتاج تغيّر سلوك npm: نسخ ثابتة، أو registry خاص للشركة، أو توكن لباكدجات خاصة على GitHub Packages.",
            how: R`npm بيقرا الإعدادات من ٣ أماكن بالترتيب: [[.npmrc]] في المشروع، وبعدين [[~/.npmrc]] بتاعك، وبعدين الافتراضي. [[config list]] بيوريك النتيجة، و [[config set]] بيكتب في ملفك.

[[save-exact=true]]: التسطيب يكتب [[4.18.2]] بدل [[^4.18.2]]. ناس كتير بتفضّله عشان مفيش مفاجآت.

الباكدجات الخاصة: [[@myorg:registry=...]] في .npmrc بتاع المشروع بيقول «أي باكدج بتبدأ بـ @myorg هاتها من هنا». والتوكن في [[~/.npmrc]] بتاعك (مش في المشروع، عشان ميدخلش Git). وفي CI التوكن من secret.

[[engine-strict=true]] بيخلي npm يرفض التسطيب لو نسخة Node مش مطابقة لـ engines، بدل مجرد تحذير.`,
            when: "save-exact في مشاريعك. الـ registry والتوكن لما تستخدم باكدجات خاصة.",
            mistakes: "التوكن في .npmrc بتاع المشروع وبيترفع على Git. دايمًا في ~/.npmrc أو متغير بيئة."
          },
          teach: R`## ملف إعدادات npm

[[.npmrc]] سطور [[اسم=قيمة]]. npm بيقراه من مكانين أساسيين: [[.npmrc]] جنب package.json (المشروع)، و [[~/.npmrc]] في فولدر اليوزر (ليك انت في كل المشاريع). اتجرّب على لينكس جوه [[node:22-slim]] لأن أوامر المثال بتكتب في [[~/.npmrc]]، وعلى ويندوز 11 بإعداد المشروع بس.

---

## ١. [[npm config list]]

~~~text الناتج (container جديد)
; node bin location = /usr/local/bin/node
; node version = v22.23.3
; npm local prefix = /app
; npm version = 10.9.9
; cwd = /app
; HOME = /root
; Run $__btnpm config ls -l$__bt to show all defaults.
~~~

السطور اللي بتبدأ بـ [[;]] معلومات مش إعدادات. ومفيش إعدادات لأن مفيش [[.npmrc]] لسه. [[npm local prefix]] جذر المشروع اللي npm شايفه، و [[HOME]] فين [[~/.npmrc]].

---

## ٢. [[npm config set save-exact true]]

بيكتب في [[~/.npmrc]] (الملف بتاعك):

~~~text ~/.npmrc
save-exact=true
~~~

وبعدها [[npm i ms]] كتب في package.json:

~~~text package.json
"ms": "2.1.3"
~~~

من غير [[^]]. ده بيأثر على اللي هتسطّبه بعد كده بس، مش على اللي موجود.

### للمشروع بس

على ويندوز جرّبتها كده:

~~~powershell
npm config set save-exact true --location=project
~~~

[[--location=project]] = اكتب في [[.npmrc]] المشروع مش ملفك. الملف اتعمل جنب package.json وفيه [[save-exact=true]]، و [[npm config get save-exact]] قال [[true]]. ده اللي بيدخل Git ويمشي على الفريق كله. وملفك الشخصي فين:

~~~powershell
npm config get userconfig
~~~

~~~text الناتج
C:\Users\ali\.npmrc
~~~

---

## ٣. [[npm config get registry]]

~~~text الناتج
https://registry.npmjs.org/
~~~

الـ registry الافتراضي اللي npm بينزّل منه.

---

## ٤. [[echo "//npm.pkg.github.com/:_authToken=TOKEN" >> ~/.npmrc]]

- [[>>]] ضيف سطر في آخر الملف.
- [[//npm.pkg.github.com/]] السطر ده يخص الـ registry ده بس.
- [[:_authToken=]] التوكن اللي بيتبعت معاه. [[TOKEN]] هنا مكان التوكن الحقيقي.

في [[~/.npmrc]] **بتاعك**، مش بتاع المشروع، عشان مايدخلش Git.

---

## ٥. [[echo "@myorg:registry=https://npm.pkg.github.com" >> .npmrc]]

[[@myorg]] scope: أي باكدج اسمها بيبدأ بـ [[@myorg/]] تيجي من GitHub Packages، والباقي من npm العادي. ده في [[.npmrc]] المشروع لأن الفريق كله محتاجه، ومفيهوش أسرار.

### بعد الاتنين

~~~text الناتج: npm config list
; "user" config from /root/.npmrc

//npm.pkg.github.com/:_authToken = (protected)
save-exact = true
save-prefix = ""

; "project" config from /app/.npmrc

@myorg:registry = "https://npm.pkg.github.com"
~~~

- [[(protected)]]: npm مش بيطبع التوكن، كويس.
- كل قسم مكتوب جاي منين ([[user]] و [[project]]).
- [[save-prefix = ""]] npm ضافها لوحده مع [[save-exact]]: الحرف اللي قبل النسخة بقى فاضي بدل [[^]].

و [[npm config get @myorg:registry]] رجّع [[https://npm.pkg.github.com]].

> على Windows PowerShell 5.1 متكتبش في [[.npmrc]] بـ [[echo ... >>]]: الملف بيتكتب UTF-16 و npm مش بيعرف يقراه (اتجرّب في درس ERESOLVE). استخدم [[Add-Content .npmrc "..."]] أو [[npm config set ... --location=project]].

---

## الخلاصة

| الإعداد | فين | ليه |
|---|---|---|
| [[save-exact=true]] | المشروع ([[--location=project]]) | قاعدة للفريق |
| [[@myorg:registry=...]] | المشروع | الكل محتاجه ومفيهوش سر |
| [[_authToken=...]] | [[~/.npmrc]] بتاعك أو متغير بيئة | سر |
| [[engine-strict=true]] | المشروع | ارفض نسخة Node غلط |

> في الـ repo استخدم [[_authToken=$__{NPM_TOKEN}]] والقيمة من البيئة.`,
          lines: [
            R`بيطبع الإعدادات اللي مش افتراضية، ومجمّعة حسب جاية منين: ملف المشروع، ولا [[~/.npmrc]] بتاعك، ولا متغيرات البيئة. أول أمر لما npm يتصرف عندك مختلف عن زميلك.`,
            R`بيخلي أي [[npm install]] بعد كده يكتب النسخة بالظبط زي [[4.18.2]] بدل [[^4.18.2]]. خلي بالك إنه بيتكتب في [[~/.npmrc]] بتاعك (على كل مشاريعك)، ولو عايزه للمشروع والفريق ضيف [[--location=project]].`,
            R`بيطبع الـ registry اللي npm بينزّل منه، والافتراضي [[https://registry.npmjs.org/]]. لو مكتبة بتطلع [[E404]] أو التسطيب بطيء جدًا، اتأكد إنك مش متوجّه لـ registry تاني (mirror شركة مثلًا) من غير ما تعرف.`,
            R`بيضيف التوكن بتاع GitHub Packages في [[~/.npmrc]] بتاعك ([[~]] = فولدر المستخدم) مش في المشروع، عشان التوكن ميتعملوش commit ويتسرّب. الجزء قبل [[:_authToken]] هو عنوان الـ registry اللي التوكن ده بيتبعت له بس.`,
            R`بيقول لـ npm إن أي باكدج اسمها بيبدأ بـ [[@myorg/]] تتنزّل من GitHub Packages، والباقي يفضل من npm العادي. السطر ده في [[.npmrc]] المشروع ويدخل Git عادي لأنه مفيهوش أسرار.`,
          ],
          sol: R`[[npm config set save-exact true --location=project]] بيكتب [[save-exact=true]] في [[.npmrc]] جنب package.json. وبعدها [[npm i ms]] كتب [["ms": "2.1.3"]] من غير [[^]]، و [[npm config get save-exact]] بيطبع [[true]].

من غير [[--location=project]]، [[npm config set]] بيكتب في [[~/.npmrc]] بتاعك، فيأثر على كل مشاريعك وزمايلك مش هياخدوه. لو عايزها قاعدة للفريق، خليها في [[.npmrc]] المشروع واعملها commit.

الغلط الشائع: تفتكر إن save-exact بيثبّت المكتبات الموجودة؛ هو بيأثر على اللي هتسطبه بعد كده بس. والـ lock هو اللي فعلًا بيثبّت كل النسخ. ومتحطش توكن حقيقي في [[.npmrc]] اللي في الـ repo، استخدم [[$__{NPM_TOKEN}]] والقيمة من البيئة.`
        }
      ]
    }
]);
