// تكملة تاب quality: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/quality/01.js (شرح حقول الدرس في أوله)
MORE("quality", [
    {
      t: "أخضر مش معناه شغّال",
      l: 3,
      n: "أداة قالت صفر وهي مشافتش الداتا، وحفظ نجح والشغل ضاع، وضغطة من الكود بتعدّي وضغطة الإيد بتقع",
      goal: [R`لما كل حاجة تبقى خضرا، تعرف تثبت إن الأخضر ده معناه إيه: اتنفّذ؟ وسأل السؤال اللي المستخدم بيسأله؟ وبالطريقة اللي المستخدم بيعملها؟`],
      items: [
        {
          cmd: "0 نتيجة مش دليل",
          title: R`«صفر غلطات» من أداة مشافتش حاجة أصلًا`,
          pre: [{ to: "quality/اختبار كويس", why: R`شكل الاختبار الواضح. هنا الاختبار اللي بيعدّي من غير ما يتنفّذ` }, { to: "node/process.argv و parseArgs", why: R`الأداة بتقرا اختياراتها من هناك` }, "node/exit codes و process.exitCode"],
          learn: R`تفرّق بين «فحصت ولقيت صفر» و «مفحصتش حاجة»، وتخلّي أدواتك واختباراتك تقول شافت كام حاجة، وتقع لو العدد صفر.`,
          out: R`نفس الداتا: الأداة القديمة بتقول [[0 problems]] وبتخرج بـ 0، والجديدة بتقول [[3 problems in 5 items, 2 files]]. واختبار «أخضر» طلع متنفّذش منه سطر.`,
          desc: R`سكربت بيفحص أسعار المنيو قبل النشر. شغّلناه على ملف المشروبات: [[0 problems]]، والأمر خرج بـ 0. نشرنا، والقهوة ظاهرة للزباين بـ [[-20]] جنيه.

الأداة مكانتش بتكذب: هي **مفحصتش ولا ملف**، وصفر حاجة فيها صفر غلطات. نفس الفخ في اختبار بيخرج بدري، ولفّة على قايمة فاضية، وفحص بيقرا نص الداتا. الأربعة لونهم أخضر.`,
          example: R`node check-menu.js --files data/drinks.json
node check-menu.js --files drinks.json
grep -n "files" check-menu.js
node check-menu2.js --files data/drinks.json
node --test "tests/*.test.js"`,
          try: R`خد أي أمر فحص عندك في المشروع (lint، أو اختبارات، أو سكربت) وشغّله على مسار **مش موجود**. لو خرج بـ 0 وقال «تمام»، فأنت مش عارف هو كان بيقول «تمام» على إيه الشهر اللي فات.`,
          deep: {
            why: R`الأخضر بيقفل الموضوع، ومحدش بيراجع حاجة نجحت. فأداة بتقول صفر وهي مشافتش الداتا أخطر من أداة بتقع: اللي بتقع حد بيصلّحها في ساعتها.`,
            how: R`أي فحص شكله كده: هات القايمة، صفّيها، لف عليها، عدّ الغلط. لو القايمة طلعت فاضية من أول خطوتين، اللفّة مبتشتغلش ولا مرة، والعدّاد بيفضل على صفر، وده بالظبط شكل النجاح.

فالصفر محتاج رقم تاني جنبه: **صفر من كام؟** [[0 of 5]] خبر كويس، و [[0 of 0]] عطل.`,
            when: R`أول ما أداة ترجّع نتيجة فاضية من غير خطأ. وأول مرة تشغّل أداة جديدة. ولما تكتب انت سكربت فيه فلتر أو لفّة. وفي الـ CI بالذات، لأن محدش بيقرا الناتج طول ما هو أخضر.`,
            mistakes: R`[[if (!tool) return;]] في أول الاختبار: بيتسجّل نجاح. [[2>/dev/null]] مع أداة بتشتكي إن الملف مش موجود. [[| wc -l]] و [[| head]]: كود الخروج بيبقى بتاع آخر أمر، فغلطة [[grep]] بتضيع. تعتبر [[exit 0]] معناها «اتفحص». وتقرا أول حقل اسمه مناسب من object وتسيب اللي جنبه.`
          },
          teach: R`## المعمل

مطعم معمل اسمه «السفرة»، ومنيو في ملفين:

~~~json data/drinks.json
{
  "featured": [{ "name": "عصير مانجو", "price": 0 }],
  "items": [{ "name": "شاي", "price": 15 }, { "name": "قهوة", "price": -20 }]
}
~~~

~~~json data/meals.json
{
  "featured": [],
  "items": [{ "name": "كشري", "price": 45 }, { "name": "", "price": 60 }]
}
~~~

بالعين كده: المانجو بصفر، والقهوة بالسالب، ووجبة من غير اسم. **٣ غلطات.** افتكر الرقم.

~~~js check-menu.js (القديم)
const fs = require("node:fs");
const path = require("node:path");

const args = process.argv.slice(2);
const only = args[args.indexOf("--files") + 1];
const wanted = (file) => !args.includes("--files") || path.basename(file) === only;

let bad = 0;
for (const file of fs.readdirSync("data").map((f) => path.join("data", f)).filter(wanted)) {
  const menu = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const item of menu.items) {
    if (!item.name || item.price <= 0) { console.log($__bt$__{file}: $__{item.name || "(no name)"} $__{item.price}$__bt); bad++; }
  }
}
console.log($__bt$__{bad} problems$__bt);
process.exitCode = bad ? 1 : 0;
~~~

- [[args.indexOf("--files") + 1]]: مكان الكلمة اللي بعد [[--files]].
- [[path.basename(file)]]: اسم الملف لوحده من غير الفولدر ([[drinks.json]]).
- [[wanted]]: لو مفيش [[--files]] هات الكل، ولو فيه هات اللي اسمه زيه.

---

## العرض

~~~text node check-menu.js --files data/drinks.json
0 problems
exit 0
~~~

والقهوة بـ [[-20]] في الملف ده بالظبط. سطر [[exit]] ده من [[echo "exit $?"]] بعد الأمر.

## التضييق: أبسط قيمة ممكنة

لما أداة ترجّع فاضي، متبدأش من الداتا. ابدأ من السؤال: **هي شافت الداتا؟** وأسرع تجربة إنك تبسّط الفلتر لحد ما يرجّع حاجة:

~~~text node check-menu.js --files drinks.json
data\drinks.json: قهوة -20
1 problems
exit 1
~~~

نفس الملف، بالاسم من غير الفولدر، ولقى الغلطة. يبقى المشكلة في **المقارنة**. نشوفها:

~~~text grep -n "files" check-menu.js
5:const only = args[args.indexOf("--files") + 1];
6:const wanted = (file) => !args.includes("--files") || path.basename(file) === only;
~~~

السبب: السطر ٦ بيقارن [["drinks.json"]] بـ [["data/drinks.json"]]. مش متساويين، فالقايمة فضيت، واللفّة ملفّتش.

## وفيه غلطة تانية لسه مستخبية

من غير فلتر خالص الأداة قالت [[2 problems]]، واحنا عدّينا ٣. المانجو فين؟ في [[featured]]، والكود بيقرا [[menu.items]] بس. نفس الفكرة بشكل أصعب: الأداة شافت **نص** الداتا، وقالت رقم شكله معقول.

الاتنين اتكشفوا بنفس الطريقة: عندنا رقم من **بره الأداة** (عدّينا بإيدينا) وقارنّاه.

---

## التصليح

~~~js check-menu2.js
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");

const USAGE = "usage: node check-menu2.js [--files name.json]";
const stop = (why) => { console.error($__bt$__{why}\n$__{USAGE}$__bt); process.exit(2); };

let only;
try { only = parseArgs({ options: { files: { type: "string" }, help: { type: "boolean" } } }).values; }
catch (e) { stop(e.message); }
if (only.help) { console.log(USAGE); process.exit(0); }

const all = fs.readdirSync("data").filter((f) => f.endsWith(".json"));
const files = only.files ? all.filter((f) => f === path.basename(only.files)) : all;
if (files.length === 0) stop($__btno file matches "$__{only.files ?? "data/*.json"}" ($__{all.length} files: $__{all.join(", ")})$__bt);

let seen = 0, bad = 0;
for (const file of files) {
  const menu = JSON.parse(fs.readFileSync(path.join("data", file), "utf8"));
  for (const [section, list] of Object.entries(menu)) {
    for (const item of list) {
      seen++;
      if (!item.name || item.price <= 0) { console.log($__bt$__{file} $__{section}: $__{item.name || "(no name)"} $__{item.price}$__bt); bad++; }
    }
  }
}
console.log($__bt$__{bad} problems in $__{seen} items, $__{files.length} files$__bt);
process.exitCode = bad ? 1 : 0;
~~~

أربع حاجات اتغيّرت:

1. **الفلتر بيتطبّع:** [[path.basename(only.files)]] بيقبل الاسم والمسار الاتنين.
2. **فلتر مش مطابق = خطأ:** رسالة بتقول الموجود إيه، وخروج بـ 2. الرقم 2 متعارف عليه لـ «استخدمتني غلط»، و 1 لـ «لقيت مشاكل».
3. **بيقرا كل الأقسام:** [[Object.entries(menu)]] بيلف على [[featured]] و [[items]] وأي قسم يتزوّد بكرة.
4. **الملخص فيه المقام:** «كام غلطة **في كام صنف**».

~~~text الناتج
$ node check-menu2.js
drinks.json featured: عصير مانجو 0
drinks.json items: قهوة -20
meals.json items: (no name) 60
3 problems in 5 items, 2 files
exit 1

$ node check-menu2.js --files drink.json
no file matches "drink.json" (2 files: drinks.json, meals.json)
usage: node check-menu2.js [--files name.json]
exit 2

$ node check-menu2.js --hepl
Unknown option '--hepl'
usage: node check-menu2.js [--files name.json]
exit 2
~~~

الأخيرة هدية من [[parseArgs]]: أي اختيار غريب بيرمي error. النسخة القديمة مع [[--help]] كانت بتشغّل الفحص كله وكأنك مكتبتش حاجة. في أداة فحص ده مضحك، وفي أداة بتمسح أو بتبعت ده كارثة. فأي أداة متعرفهاش: اقرا أولها قبل ما تجرّب [[--help]] عليها.

**حل مرفوض:** تكتب في الـ README «استخدم الاسم من غير الفولدر». هتنسى بعد شهر، والأداة هتقولك «تمام».

---

## نفس الفخ في الاختبارات

~~~js test/quiet.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");

const has = (tool) => spawnSync(tool, ["-version"]).status === 0;
const videos = [];

test("the ad video is 10 seconds", () => {
  if (!has("ffprobe-lab")) return;
  assert.equal(1, 2);
});
test("every video has a title", () => {
  for (const v of videos) assert.ok(v.title);
});
~~~

~~~text node --test test/quiet.test.js
✔ the ad video is 10 seconds
✔ every video has a title
ℹ pass 2
ℹ skipped 0
~~~

جوه الأول [[assert.equal(1, 2)]]، ومستحيل يعدّي لو وصلناله! الأداة [[ffprobe-lab]] مش متسطبة، فـ [[return]] خرج من الاختبار، واختبار خلص من غير error = نجاح. والتاني لفّ على [[videos]] الفاضية صفر مرة.

~~~js test/loud.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");

const has = (tool) => spawnSync(tool, ["-version"]).status === 0;
const videos = [];

test("the ad video is 10 seconds", (t) => {
  if (!has("ffprobe-lab")) {
    assert.ok(!process.env.CI, "ffprobe-lab must be installed in CI");
    return t.skip("ffprobe-lab is not installed");
  }
  assert.equal(1, 2);
});
test("every video has a title", () => {
  assert.ok(videos.length > 0, "no videos to check");
  for (const v of videos) assert.ok(v.title);
});
~~~

~~~text node --test test/loud.test.js
﹣ the ad video is 10 seconds # ffprobe-lab is not installed
✖ every video has a title
  AssertionError [ERR_ASSERTION]: no videos to check
ℹ pass 0
ℹ fail 1
ℹ skipped 1
~~~

- [[t.skip("السبب")]]: متعدّش نجاح، بتتعدّ لوحدها في [[skipped]] ومعاها السبب.
- [[!process.env.CI]]: على جهازك مقبول إن الأداة ناقصة. على الـ CI لأ، فبيقع. GitHub Actions بيحط [[CI=true]] لوحده.
- [[videos.length > 0]] **قبل** اللفّة: سطر واحد بيقفل فخ القايمة الفاضية.

وأداة الاختبار نفسها عندها نفس الفخ. الفولدر هنا اسمه [[test]]، وكتبنا [[tests]]:

~~~text node --test "tests/*.test.js"
ℹ tests 0
ℹ pass 0
ℹ fail 0
exit 0
~~~

صفر اختبار، وخروج بـ 0. لو السطر ده في الـ CI، العلامة خضرا للأبد. (اتشغّل على Node 24.22. وغيرها بيتصرّف غير كده، من الوثائق ومجرّبناهوش هنا: Vitest و Jest بيقعوا لو ملقوش ولا ملف، إلا لو كتبت [[--passWithNoTests]].)

---

## الخلاصة

| اللي شفته | اسأل | اكتب في الأداة |
|---|---|---|
| [[0 problems]] | من كام؟ | العدد اللي اتفحص في آخر سطر |
| فلتر رجّع فاضي | جرّب أبسط قيمة | فلتر مش مطابق = خطأ و exit 2 |
| اختبار أخضر جديد | لو كسرته بيقع؟ | [[t.skip]] بسبب، مش [[return]] |
| لفّة على قايمة | القايمة فيها حاجة؟ | [[length > 0]] قبلها |
| اختيار مكتوب غلط | الأداة اشتكت؟ | [[parseArgs]] |`,
          lines: [
            R`العرض: صفر غلطات، على ملف فيه غلطة باينة بالعين.`,
            R`نفس الملف بأبسط قيمة للفلتر. لقى الغلطة، يبقى الفلتر هو اللي كان بيفضّي القايمة.`,
            R`اقرا سطر المقارنة نفسه. [[-n]] بيطبع رقم السطر.`,
            R`الأداة المتصلّحة بتقبل المسار الكامل، وبتقول فحصت كام صنف في كام ملف.`,
            R`نفس الفخ في [[node --test]]: نمط مش مطابق لأي ملف بيطلّع صفر اختبار ويخرج بـ 0.`,
          ],
          sol: R`أكتر تلات نتايج هتقابلهم: أداة خرجت بـ 0 على مسار غلط (زوّد شرط العدد)، وأداة قالت «No files matching» وخرجت بغير صفر (كده تمام)، وسكربت فيه [[| wc -l]] ضيّع الغلطة ([[set -o pipefail]] في أوله).

اتشغّل على Node 24.22 في Git Bash على ويندوز، فالمسارات طالعة بـ [[\]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[src/cart.js]] فيه [[TODO]] واحدة ومفيهوش [[FIXME]]. والفولدر اسمه [[src]] مش [[scr]]. إيه الناتج وكود الخروج لكل سطر؟

~~~bash zero.sh
grep -c "TODO" src/cart.js;  echo "exit $?"
grep -c "FIXME" src/cart.js; echo "exit $?"
grep -c "TODO" scr/cart.js;  echo "exit $?"
grep -r "TODO" scr 2>/dev/null | wc -l;  echo "exit $?"
~~~`, done: R`عرفت أنهي سطرين بيطبعوا [[0]]، وأنهي واحد فيهم «صفر بجد».`, sol: R`~~~text bash zero.sh
1
exit 0
0
exit 1
grep: scr/cart.js: No such file or directory
exit 2
0
exit 0
~~~

| السطر | طبع | خرج بـ | معناه |
|---|---|---|---|
| ١ | [[1]] | 0 | لقى |
| ٢ | [[0]] | 1 | دوّر وملقاش: صفر بجد |
| ٣ | خطأ | 2 | معرفش يدوّر |
| ٤ | [[0]] | 0 | **نفس الغلطة اللي في ٣، ومتغطية مرتين** |

[[grep]] مؤدّب: عنده كود لكل حالة من التلاتة. السطر الرابع رمى الأدب ده: [[2>/dev/null]] رمى الرسالة، و [[| wc -l]] رمى الكود، لأن كود خروج الأنبوبة هو كود آخر أمر فيها، و [[wc]] نجح في إنه يعدّ صفر سطر.

وخد بالك من ٢: [[exit 1]] هنا مش فشل. لو السكربت فيه [[set -e]] هيقف عنده، فاكتب [[grep -c "FIXME" src/cart.js || true]] لو الصفر هو اللي انت عايزه.` },
            { lvl: 'تطبيق', t: R`**ابني بوابة:** [[gate.mjs <أقل عدد> <ملفات…>]] يشغّل الاختبارات ويقع لو العدد اللي **نجح** أقل من الرقم، حتى لو مفيش ولا فشل. جرّبها على [[quiet]] و [[loud]]، ومن غير أي ملف.`, done: R`من غير ملفات خرجت بـ 1 بدل 0. وعرفت ليه [[quiet]] لسه بيعدّي منها.`, sol: R`~~~js gate.mjs
import { run } from "node:test";

const least = Number(process.argv[2] ?? 1);
const files = process.argv.slice(3);
const count = { pass: 0, fail: 0, skip: 0 };

const stream = run({ files, concurrency: 1 });
stream.on("test:pass", (t) => { if (t.details.type !== "suite") count[t.skip !== undefined ? "skip" : "pass"]++; });
stream.on("test:fail", (t) => { count.fail++; console.log("failed:", t.name); });
for await (const _ of stream);

console.log(count);
if (count.pass < least) console.log($__btonly $__{count.pass} tests passed, expected at least $__{least}$__bt);
process.exitCode = count.fail || count.pass < least ? 1 : 0;
~~~

~~~text الناتج
$ node gate.mjs 2 test/quiet.test.js
{ pass: 2, fail: 0, skip: 0 }
exit 0
$ node gate.mjs 2 test/loud.test.js
failed: every video has a title
{ pass: 0, fail: 1, skip: 1 }
only 0 tests passed, expected at least 2
exit 1
$ node gate.mjs 1
{ pass: 0, fail: 0, skip: 0 }
only 0 tests passed, expected at least 1
exit 1
~~~

- [[run]] من [[node:test]] بيشغّل ملفات الاختبار من الكود، وبيرجّع stream من الأحداث. [[test:pass]] بيطلع للمتخطّى كمان، وساعتها [[t.skip]] متعرّفة، فبنعدّه لوحده.
- [[for await (const _ of stream);]] لفّة فاضية بتستنى لحد ما الأحداث تخلص.
- البوابة مسكت «مفيش اختبارات» و «اتخطّى»، ومسكتش [[quiet]]: من بره مفيش أي فرق بين اختبار نجح واختبار خرج بدري. ده لازم يتصلّح **جوه** الاختبار.

الرقم بتكتبه بإيدك وتزوّده مع الوقت. لو قلّ فجأة، يبقى فيه ملف مبقاش بيتشغّل.` },
            { lvl: 'تحدي', t: R`**صلّح:** API شات بيرجّع الفولدر كده: [[{ pinned: […], include: […], exclude: […] }]]، والمتثبّتين موجودين في [[pinned]] **بس**. الكود بيقرا [[include]] لوحدها، وبيقول إن نور بره كل الفولدرات. صلّحه، وخلّيه يقع بنفسه لو الـ API زوّدت بكرة قايمة رابعة.`, done: R`الجديد بيقول هنا بس. ولو زوّدت [[archived]] بيرمي error فيه اسم القايمة.`, sol: R`~~~js folders.js
const folder = { id: 7, title: "عملاء", pinned: ["نور"], include: ["سارة", "كريم"], exclude: [] };
const active = ["نور", "سارة", "كريم", "هنا"];

const outside = (members) => active.filter((name) => !members.includes(name));
console.log("old:", outside(folder.include));

const KNOWN = { pinned: true, include: true, exclude: false };
function membersOf(folder) {
  const out = [];
  for (const [key, value] of Object.entries(folder)) {
    if (!Array.isArray(value)) continue;
    if (!(key in KNOWN)) throw new Error($__btfolder $__{folder.id}: unknown list "$__{key}" ($__{value.length})$__bt);
    if (KNOWN[key]) out.push(...value);
  }
  return out;
}
console.log("new:", outside(membersOf(folder)));
try { membersOf({ ...folder, archived: ["هنا"] }); } catch (e) { console.log(e.message); }
~~~

~~~text الناتج
old: [ 'نور', 'هنا' ]
new: [ 'هنا' ]
folder 7: unknown list "archived" (1)
~~~

التصليح القريب سطر: [[[...folder.pinned, ...folder.include]]]. بيحل النهارده ويرجّع نفس الفخ مع أول حقل جديد.

[[KNOWN]] بيسجّل قرار عن كل قايمة: دي أعضاء ولا لأ. و [[exclude: false]] معناها «شفتها وعارف إنها مش أعضاء»، وده غير «معرفش عنها حاجة». أي array مش في الجدول بيوقّف البرنامج باسمها وعددها.

ومش كل برنامج يستاهل الصرامة دي: تطبيق للزباين الأحسن فيه إنه يسجّل تحذير ويكمّل. الصرامة مكانها الجرد والتقارير، اللي نتيجتها الغلط هتتصدّق.` },
          ],
          ref: [
            { t: "Node.js: Test runner, skipping tests", url: "https://nodejs.org/api/test.html" },
            { t: "Node.js: util.parseArgs()", url: "https://nodejs.org/api/util.html" },
            { t: "grep(1): EXIT STATUS", url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
            { t: "GitHub Docs: Default environment variables", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/variables" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`mkdir src test; echo '// TODO: tax' > src/cart.js
grep -c FIXME src/cart.js; echo "really zero: exit $?"
grep -c TODO scr/cart.js 2>/dev/null; echo "wrong path: exit $?"
grep -r TODO scr 2>/dev/null | wc -l | tr -d ' '; echo "hidden: exit $?"
printf 'const { test } = require("node:test");\ntest("quiet", () => { if (!process.env.NOPE) return; throw new Error("no"); });\ntest("loud", (t) => t.skip("no tool"));\n' > test/a.test.js
node --test --test-reporter=tap test/a.test.js | grep -E "^(ok|# (pass|skipped))"`, expect: [R`really zero: exit 1`, R`wrong path: exit 2`, R`hidden: exit 0`, R`ok 1 - quiet`, R`# pass 1`, R`# skipped 1`] },
          ],
        },
        {
          cmd: "احفظ وافتح تاني",
          title: R`الحفظ نجح والشغل ضاع: اختبر الرحلة كلها، مش كل محطة لوحدها`,
          pre: [{ to: "quality/toEqual و toThrow و rejects", why: R`المقارنة العميقة اللي هنقارن بيها قبل وبعد` }, "node/fs/promises"],
          learn: R`تكتب اختبار رحلة كاملة (احفظ، افتح، عدّل، احفظ، افتح)، وتصمّم ملف بيانات بيستحمل نسخة قديمة، ونسخة أجدد، وعنصر تالف.`,
          out: R`تطبيق اختباراته ٢ من ٢ خضرا وبيرجّع اللوحة **فاضية**. والرحلة كشفته في سطر، ونسخة جديدة بتعدّي ٥ اختبارات رحلة.`,
          desc: R`تطبيق كروت بسيط. اختبار الكارت أخضر، واختبار الحفظ أخضر، والرسالة بتقول «اتحفظ». بعد يومين المستخدم فتح اللوحة: العنوان موجود، ومفيش ولا كارت.

كل محطة اتسألت لوحدها «شغلك تمام؟» وقالت آه. محدش سأل السؤال اللي المستخدم بيسأله: **لو قفلت وفتحت، هلاقي شغلي؟**`,
          example: R`test("save, open: the same board", () => {
  const before = full();
  save(file, before);
  assert.deepEqual(open(file), { board: before, skipped: [] });
});`,
          try: R`خد أي حاجة تطبيقك بيحفظها ([[localStorage]] أو ملف أو صف في جدول)، واعمل عنصر فيه **كل** الحقول مليانة. احفظه، واقراه، وقارنهم بـ [[deepEqual]]. الحقل اللي هيقع غالبًا تاريخ أو حاجة قيمتها [[undefined]].`,
          flag: "script",
          deep: {
            why: R`غلطات الحفظ مبتبانش يوم ما بتحصل. بتبان بعد أسبوع، لما المستخدم يفتح ملف، والنسخة السليمة بقالها أسبوع مش موجودة. ودي من الغلطات القليلة اللي مبتتصلّحش بتحديث.`,
            how: R`الحفظ ترجمة: من شكل الداتا في الذاكرة لنص، والفتح ترجمة عكسية. أي معلومة وقعت في أول ترجمة، التانية مش هتعرف ترجّعها، ومحدش فيهم هيشتكي. فالدليل الوحيد إنك تعمل الاتنين ورا بعض وتقارن بالأصل.

وفيه سؤال تاني: إيه **المصدر** وإيه **المحسوب** منه؟ النص اللي المستخدم كتبه مصدر، والـ HTML محسوب. احفظ المصدر، واحسب الباقي كل مرة. لو حفظت المحسوب بس، المستخدم هيشوف شغله ومش هيعرف يعدّله.`,
            when: R`أي حاجة بتتكتب وتتقري: ملفات، و [[localStorage]]، و export/import، و API فيه [[POST]] وبعده [[GET]]. وأول ما تزوّد حقل جديد: زوّده في عنصر الاختبار الأول، وشوف الرحلة بتقع.`,
            mistakes: R`اختبار الحفظ بيسأل «الملف موجود؟». عنصر اختبار نص حقوله فاضية، فاللي ضاع مبيبانش. تقارن بـ [[JSON.stringify]] على الناحيتين (الاتنين بيضيّعوا نفس الحاجة). تقرا نسخة أجدد «على قد ما تقدر» وتحفظ فوقها، فتمسح حقول متعرفهاش. و [[try { … } catch { return empty }]] حوالين الفتح: الملف التالف بيبان لوحة فاضية، وأول حفظ بيمسح الأصل.`
          },
          teach: R`## التطبيق القديم

~~~js board.js (القديم)
const fs = require("node:fs");

const toHtml = (md) => md.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

function newBoard(title) {
  return { title, cards: new Map() };
}
function addCard(board, id, { text, due }) {
  board.cards.set(id, { html: toHtml(text), due });
}
function save(file, board) {
  fs.writeFileSync(file, JSON.stringify(board));
  return true;
}
function open(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
module.exports = { newBoard, addCard, save, open };
~~~

- [[Map]] قاموس: مفتاح (رقم الكارت) وقيمة (الكارت).
- [[toHtml]] بتحوّل [[**كلمة**]] لخط تقيل. و [[(.+?)]] = أي كلام، أقصر حتة ممكنة، و [[$1]] = اللي اتمسك.

واختباراته:

~~~js board.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { newBoard, addCard, save } = require("./board.js");

test("a card shows bold text", () => {
  const b = newBoard("شغل البيت");
  addCard(b, "c1", { text: "كلّم **السباك**", due: new Date("2027-01-10T00:00:00Z") });
  assert.equal(b.cards.get("c1").html, "كلّم <b>السباك</b>");
});
test("a board is saved", () => {
  assert.equal(save("tmp-board.json", newBoard("شغل البيت")), true);
  assert.ok(fs.existsSync("tmp-board.json"));
});
~~~

~~~text node --test board.test.js
✔ a card shows bold text
✔ a board is saved
ℹ pass 2
ℹ fail 0
~~~

---

## العرض

احفظ لوحة فيها كارت، وافتحها:

~~~text الناتج
{
  title: 'شغل البيت',
  cards: Map(1) {
    'c1' => { html: 'كلّم <b>السباك</b>', due: 2027-01-10T00:00:00.000Z }
  }
}
{ title: 'شغل البيت', cards: {} }
~~~

الأول قبل الحفظ، والتاني بعد الفتح. الكارت راح، ومفيش error واحد.

## التضييق: في الحفظ ولا في الفتح؟

ملف واحد بيفصل بينهم. افتحه بعينك:

~~~text cat tmp-board.json
{"title":"شغل البيت","cards":{}}
~~~

الكارت مش في الملف أصلًا، يبقى **الحفظ** هو اللي ضيّعه، والفتح بريء. السبب: [[JSON.stringify]] مبيعرفش [[Map]]، فبيكتبها [[{}]] في سكوت. JSON فيه ٦ أنواع بس: نص، ورقم، و true/false، و null، و array، و object. أي حاجة تانية بتتحوّل أو بتقع (أول تمرين فيه القايمة).

## الاختبار اللي كان ناقص

~~~js trip.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { newBoard, addCard, save, open } = require("./board.js");

test("save, open, and it is the same board", () => {
  const before = newBoard("شغل البيت");
  addCard(before, "c1", { text: "كلّم **السباك**", due: new Date("2027-01-10T00:00:00Z") });
  save("tmp-board.json", before);
  assert.deepEqual(open("tmp-board.json"), before);
});
~~~

~~~text node --test trip.test.js (مختصر)
✖ save, open, and it is the same board
  + actual - expected
    {
  +   cards: {},
  -   cards: Map(1) {
  -     'c1' => {
  -       due: 2027-01-10T00:00:00.000Z,
  -       html: 'كلّم <b>السباك</b>'
  -     }
  -   },
      title: 'شغل البيت'
    }
~~~

سطور [[-]] هي اللي كان المفروض يرجع، و [[+]] اللي رجع.

---

## غلطة تانية الاختبار ده مش هيشوفها

بص على الكارت: متخزّن فيه [[html]] بس. النص اللي المستخدم كتبه [[كلّم **السباك**]] اترمى وقت الإضافة. حتى لو صلّحنا الـ [[Map]]، زرار «عدّل» هيفتحله [[<b>]] بدل كلامه.

الرحلة الأولى بتسأل «رجع زي ما كان؟»، والإجابة آه: رجع ناقص زي ما كان ناقص. محتاجين رحلة أطول، زي اللي المستخدم بيعملها: **افتح، عدّل، احفظ، افتح تاني.**

---

## التصميم الجديد

~~~js board.js
const fs = require("node:fs");

const VERSION = 2;
const toHtml = (md) => md.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

function newBoard(title) {
  return { title, cards: new Map() };
}
function addCard(board, id, { text, due = null }) {
  board.cards.set(id, { text, due });
}
const view = (card) => toHtml(card.text);

function save(file, board) {
  const cards = [...board.cards].map(([id, c]) => ({ id, text: c.text, due: c.due?.toISOString() ?? null }));
  fs.writeFileSync(file, JSON.stringify({ version: VERSION, title: board.title, cards }, null, 2));
}

function readCard(c) {
  if (typeof c?.id !== "string" || typeof c.text !== "string") throw new Error("no id or text");
  const due = c.due == null ? null : new Date(c.due);
  if (due && Number.isNaN(due.getTime())) throw new Error($__btbad date "$__{c.due}"$__bt);
  return [c.id, { text: c.text, due }];
}

function open(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const version = data.version ?? 1;
  if (version > VERSION) throw new Error($__btmade by a newer version (file version $__{version}, this app reads up to $__{VERSION})$__bt);
  const board = newBoard(data.title), skipped = [];
  const list = version === 1 ? [] : data.cards;   // version 1 wrote its cards as {}: they were never in the file
  for (const c of list) {
    try { board.cards.set(...readCard(c)); }
    catch (e) { skipped.push({ id: c?.id, why: e.message }); }
  }
  return { board, skipped };
}
module.exports = { newBoard, addCard, view, save, open };
~~~

| القرار | السطر | ليه |
|---|---|---|
| المصدر بس بيتحفظ | [[{ text, due }]] | الـ HTML بيتحسب في [[view]] كل مرة |
| ترجمة صريحة | [[[...board.cards].map(…)]] | قايمة عادية JSON بيعرفها، بدل [[Map]] |
| التاريخ نص ثابت | [[toISOString()]] | وبيرجع [[Date]] في [[readCard]] |
| رقم نسخة | [[version: 2]] | عشان الفتح يعرف بيقرا إيه |
| ملف من غير رقم = نسخة ١ | [[data.version ?? 1]] | ملفات زمان لسه بتتفتح، بعنوانها ومن غير كروت |
| ملف أجدد = رفض | [[throw new Error("made by a newer version…")]] | أحسن من إنه يفتحه ناقص ويحفظ فوقه |
| كارت تالف | [[skipped.push(…)]] | عنصر واحد ميضيّعش اللوحة كلها |

[[c.due?.toISOString() ?? null]]: لو فيه تاريخ حوّله، ولو مفيش اكتب [[null]]. من غيرها كان هيبقى [[undefined]]، و JSON بيشيل الحقل كله.

وليه الرفض مع الملف الأجدد، والتساهل مع الكارت التالف؟ التالف احنا **عارفين** إنه تالف وبنقول للمستخدم مين. أما الملف الأجدد فيه حاجات احنا مش عارفين بوجودها أصلًا، فمش هنعرف نقول إيه اللي ضاع.

## الخمس رحلات

~~~js trip.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { newBoard, addCard, view, save, open } = require("./board.js");

const file = "tmp-board.json";
const full = () => {
  const b = newBoard("شغل البيت");
  addCard(b, "c1", { text: "كلّم **السباك**", due: new Date("2027-01-10T00:00:00Z") });
  addCard(b, "c2", { text: "من غير ميعاد" });
  return b;
};

test("save, open: the same board", () => {
  const before = full();
  save(file, before);
  assert.deepEqual(open(file), { board: before, skipped: [] });
});
test("open, edit, save, open: the source is still there", () => {
  save(file, full());
  const { board } = open(file);
  board.cards.get("c1").text += " **النهارده**";
  save(file, board);
  assert.equal(view(open(file).board.cards.get("c1")), "كلّم <b>السباك</b> <b>النهارده</b>");
});
test("a version 1 file still opens", () => {
  fs.writeFileSync(file, '{"title":"شغل البيت","cards":{}}');
  assert.deepEqual(open(file), { board: newBoard("شغل البيت"), skipped: [] });
});
test("a file from a newer app is refused, with the reason", () => {
  fs.writeFileSync(file, '{"version":3,"title":"جديد","cards":[]}');
  assert.throws(() => open(file), { message: "made by a newer version (file version 3, this app reads up to 2)" });
});
test("one bad card does not lose the board", () => {
  fs.writeFileSync(file, '{"version":2,"title":"x","cards":[{"id":"a","text":"سليم","due":null},{"id":"b","text":"تالف","due":"بكرة"}]}');
  const { board, skipped } = open(file);
  assert.equal(board.cards.size, 1);
  assert.deepEqual(skipped, [{ id: "b", why: 'bad date "بكرة"' }]);
});
~~~

~~~text node --test trip.test.js
✔ save, open: the same board
✔ open, edit, save, open: the source is still there
✔ a version 1 file still opens
✔ a file from a newer app is refused, with the reason
✔ one bad card does not lose the board
ℹ pass 5
ℹ fail 0
~~~

[[full()]] بترجّع لوحة فيها كل الاحتمالات: كارت بميعاد وكارت من غير. ملف النسخة الأولى مكتوب **بالنص** جوه الاختبار، مش متولّد من [[save]]، لأن [[save]] الجديدة عمرها ما هتطلّع نسخة ١. والنص ده منسوخ بالحرف من [[cat]] اللي فوق، مش من دماغنا. وده فرق بيوجع: لو كنا ألّفنا «ملف قديم» شكله معقول ([["cards":[…]]])، الاختبار كان هيبقى أخضر من غير سطر [[version === 1]]، وأول مستخدم عنده ملف قديم بجد كان هيشوف:

~~~text
TypeError: data.cards is not iterable
~~~

[[{}]] مش قايمة، فـ [[for…of]] مبتعرفش تلف عليها.

وخد بالك من حدود التصليح: كروت النسخة الأولى **مش هترجع**، لأنها عمرها ما دخلت الملف. احنا وقّفنا الخسارة، ومرجّعناش اللي ضاع، ولازم المستخدم يتقاله كده بصراحة.

**بديل مرفوض:** نصلّح الـ [[Map]] ونسيب الباقي. كان هيقفل البلاغ ده، والبلاغ اللي بعده كان هيبقى «مش عارف أعدّل الكارت».

## ميرجعش تاني

كل ملف مستخدم حقيقي وقع مرة (بعد ما تشيل منه أي بيانات شخصية) يدخل فولدر [[fixtures]]، واختبار واحد يلف عليهم ويفتحهم. بعد سنة ده بيبقى أغلى فولدر في المشروع.`,
          lines: [
            R`الاسم بيقول الرحلة، مش الدالة.`,
            R`لوحة كل حقولها مليانة: ميعاد، وكارت من غير ميعاد، ونص فيه تنسيق.`,
            R`أول نص الرحلة: من الذاكرة لملف.`,
            R`النص التاني، والمقارنة بالأصل. [[deepEqual]] من [[node:assert/strict]] بتقارن الأنواع كمان: [[Map]] غير [[{}]]، و [[Date]] غير النص بتاعه.`,
            R`قفلة الاختبار.`,
          ],
          sol: R`لو كله رجع زي ما هو، زوّد في العنصر: [[Date]]، وحقل [[undefined]]، ورقم جاي من قسمة على حاجة ناقصة ([[NaN]]). غالبًا واحد منهم موجود في تطبيقك ومحدش جرّبه.

اتشغّل على Node 24.22.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كل قيمة هتعدّي على [[JSON.stringify]] وبعدها [[JSON.parse]]. اكتب هترجع إيه قبل ما تشغّل.

~~~js json.js
const values = {
  date: new Date("2027-01-10T00:00:00Z"),
  map: new Map([["a", 1]]),
  set: new Set([1, 2]),
  undef: undefined,
  nan: 5 / undefined,
  infinity: 1 / 0,
  hole: [1, undefined, 3],
};
const back = JSON.parse(JSON.stringify(values));
for (const key of Object.keys(values)) console.log(key.padEnd(9), values[key], "->", key in back ? back[key] : "(gone)");
try { JSON.stringify({ big: 10n }); } catch (e) { console.log("bigint   ", e.message); }
~~~`, done: R`عرفت أنهي قيمة بتختفي خالص، وأنهي واحدة بس بتقول إنها مش نافعة.`, sol: R`~~~text node json.js
date      2027-01-10T00:00:00.000Z -> 2027-01-10T00:00:00.000Z
map       Map(1) { 'a' => 1 } -> {}
set       Set(2) { 1, 2 } -> {}
undef     undefined -> (gone)
nan       NaN -> null
infinity  Infinity -> null
hole      [ 1, undefined, 3 ] -> [ 1, null, 3 ]
bigint    Do not know how to serialize a BigInt
~~~

أخطر واحد هو الأول، لأنه شكله رجع سليم. اللي على الشمال [[Date]] واللي على اليمين **نص**: أول ما تنده [[back.date.getTime()]] هتقع بـ [[is not a function]]، في صفحة تانية خالص.

و [[NaN]] و [[Infinity]] بيبقوا [[null]]: يعني حسبة غلط في الإجمالي بتتحفظ «مفيش إجمالي». و [[BigInt]] بس هو اللي بيرمي error، وده أحسنهم.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[loadSettings(file)]] بترجّع إعدادات سليمة **دايمًا**: ملف مش موجود، أو مقطوع في النص، أو قيمة من نوع غلط، أو [[null]]. وترجّع كمان سبب المشكلة لو الملف كان تالف. الإعدادات: [[theme]] و [[fontSize]] و [[sound]].`, done: R`الخمس حالات رجّعوا إعدادات كاملة، والملف المقطوع بس هو اللي معاه سبب.`, sol: R`~~~js settings.js
const fs = require("node:fs");

const DEFAULTS = { theme: "light", fontSize: 16, sound: true };

function loadSettings(file) {
  let saved = {}, problem = null;
  try { saved = JSON.parse(fs.readFileSync(file, "utf8")) ?? {}; }
  catch (e) { if (e.code !== "ENOENT") problem = e.message; }
  const out = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS)) {
    if (typeof saved[key] === typeof DEFAULTS[key]) out[key] = saved[key];
  }
  return { settings: out, problem };
}
module.exports = { loadSettings };

if (require.main === module) {
  const tries = { "good": '{"theme":"dark","fontSize":18}', "wrong type": '{"theme":"dark","fontSize":"big"}', "cut in half": '{"theme":"da', "null": "null" };
  for (const [name, text] of Object.entries(tries)) {
    fs.writeFileSync("s.json", text);
    console.log(name.padEnd(12), JSON.stringify(loadSettings("s.json")));
  }
  fs.rmSync("s.json");
  console.log("no file".padEnd(12), JSON.stringify(loadSettings("s.json")));
}
~~~

~~~text node settings.js
good         {"settings":{"theme":"dark","fontSize":18,"sound":true},"problem":null}
wrong type   {"settings":{"theme":"dark","fontSize":16,"sound":true},"problem":null}
cut in half  {"settings":{"theme":"light","fontSize":16,"sound":true},"problem":"Unterminated string in JSON at position 12 (line 1 column 13)"}
null         {"settings":{"theme":"light","fontSize":16,"sound":true},"problem":null}
no file      {"settings":{"theme":"light","fontSize":16,"sound":true},"problem":null}
~~~

مفيش إعداد يستاهل إن التطبيق ميفتحش. بنبدأ من الافتراضي، ونقبل من الملف القيم اللي نوعها مظبوط بس، وحقل غلط مبيرميش الباقي معاه ([[theme]] فضلت [[dark]]).

[[ENOENT]] = الملف مش موجود، وده أول تشغيل عادي، مش مشكلة. و [[?? {}]] عشان ملف مكتوب فيه [[null]] بيعدّي من [[JSON.parse]] وبعدها [[saved[key]]] كانت هترمي.

الغلطة الشائعة: [[{ ...DEFAULTS, ...saved }]] وبس. سطر جميل، وبيدخّل [["fontSize": "big"]] للتطبيق.` },
            { lvl: 'تحدي', t: R`**الفخ اللي في التصليح نفسه:** [[open]] الجديدة بتتخطى الكارت التالف. طيب المستخدم فتح، وعدّل حاجة، وحفظ. الكارت التالف راح فين؟ أثبت المشكلة برقم، وبعدين اكتب [[openSafely]] تحلها.`, done: R`عندك رقمين: كام كارت في الملف بعد الحفظ، وكام في النسخة اللي اتشالت على جنب.`, sol: R`~~~js keep.js
const fs = require("node:fs");
const { save, open } = require("./board.js");

function openSafely(file) {
  const { board, skipped } = open(file);
  if (skipped.length) {
    const copy = $__bt$__{file}.before-repair$__bt;
    if (!fs.existsSync(copy)) fs.copyFileSync(file, copy);
    console.log($__bt$__{skipped.length} card could not be read: $__{skipped.map((s) => $__bt$__{s.id} ($__{s.why})$__bt).join(", ")}. The original is in $__{copy}$__bt);
  }
  return board;
}

const file = "tmp-bad.json";
const bad = '{"version":2,"title":"x","cards":[{"id":"a","text":"سليم","due":null},{"id":"b","text":"تالف","due":"بكرة"}]}';
const count = (f) => JSON.parse(fs.readFileSync(f, "utf8")).cards.length;

fs.writeFileSync(file, bad);
save(file, open(file).board);
console.log("open + save:       cards in the file:", count(file));

fs.writeFileSync(file, bad);
save(file, openSafely(file));
console.log("openSafely + save: cards in the file:", count(file), "| in the copy:", count($__bt$__{file}.before-repair$__bt));
fs.rmSync(file); fs.rmSync($__bt$__{file}.before-repair$__bt);
~~~

~~~text node keep.js
open + save:       cards in the file: 1
1 card could not be read: b (bad date "بكرة"). The original is in tmp-bad.json.before-repair
openSafely + save: cards in the file: 1 | in the copy: 2
~~~

[[skipped]] في الذاكرة بس، فأول حفظ بيمسح الكارت من الملف للأبد. التساهل في الفتح اتحوّل لمسح داتا، ومن غير ولا رسالة.

الحل: قبل ما نكتب فوق ملف مقريناهوش كله، ناخد نسخة، ونقول للمستخدم مكانها ومين الناقص. و [[existsSync]] قبل النسخ عشان الفتحة التانية (بعد الحفظ) متكتبش النسخة الناقصة فوق الكاملة.

حل تاني كويس: تسيب الكارت التالف في اللوحة زي ما هو ([[raw]])، وتكتبه في الحفظ من غير ما تلمسه. ده أحسن للمستخدم وأصعب في الكود.` },
          ],
          ref: [
            { t: "MDN: JSON.stringify()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify" },
            { t: "Node.js: assert.deepStrictEqual()", url: "https://nodejs.org/api/assert.html" },
            { t: "MDN: Map", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`import assert from "node:assert/strict";
const trip = (x) => JSON.parse(JSON.stringify(x));
const same = (x) => { try { assert.deepEqual(trip(x), x); return "same"; } catch { return "lost"; } };
console.log("map", same({ a: new Map([[1, 2]]) }), JSON.stringify(trip({ a: new Map([[1, 2]]) })));
console.log("date", same({ a: new Date(0) }), typeof trip({ a: new Date(0) }).a);
console.log("nan", same({ a: NaN }), "plain", same({ a: [1, "x", null, true] }));`, expect: [R`map lost {"a":{}}`, R`date lost string`, R`nan lost plain same`] },
          ],
        },
        {
          cmd: "dispatchEvent ولا ضغطة حقيقية",
          title: R`٢ من ٢ أخضر، والزرار مش بيشتغل بالماوس`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`بنكتب اختبارات Playwright بنفس الشكل` }, { to: "quality/الضغطة راحت لعنصر تاني", why: R`هناك الضغطة وصلت لعنصر غلط، وهنا وصلت للصح والترتيب هو اللي بايظ` }],
          learn: R`تعرف الأحداث اللي بتطلع من ضغطة ماوس واحدة بالترتيب، وليه [[dispatchEvent]] و [[el.click()]] بيعدّوا على كود بيقع مع إيد المستخدم، وتطبع الترتيب ده بنفسك لما حاجة تتصرّف بغرابة.`,
          out: R`مشغّل فيديو: اختبارين بأحداث متألّفة خضر، ونفس الاختبارين بماوس حقيقي حمر. وسكربت من ٢٥ سطر بيطبع كل حدث والحالة ساعتها، والسبب باين فيه من غير تخمين.`,
          desc: R`مشغّل فيديو في صفحة: زرار «إيقاف»، وزرار «ملاحظة» بتدوس بعده على الصورة وتكتب. الاختبارات خضرا. صاحب الموقع جرّب بإيده: الإيقاف **مش بيوقّف**، وخانة الملاحظة بتظهر وتختفي قبل ما يكتب حرف.

الاختبار كان بيبعت حدث [[click]] لوحده. إيد المستخدم بتبعت [[mousedown]] وبعده [[mouseup]] وبعده [[click]]، والمتصفح نفسه بينقل الـ focus في النص. الباج كان عايش في الحتة اللي الاختبار بيعدّي من فوقها.`,
          example: R`await page.locator("#toggle").dispatchEvent("click");
await page.locator("#toggle").click();
await page.keyboard.type("مشهد حلو");
await page.keyboard.press("Tab");`,
          try: R`دوّر في اختباراتك: [[grep -rnE "dispatchEvent|\.click\(\)\)|\.value = |force: true" tests]]. كل سطر يطلع، اسأل: المستخدم بيعمل ده إزاي بإيده؟ وبدّله بـ [[locator.click()]] أو [[fill]] أو [[keyboard]]، وشوف مين هيقع.`,
          flag: "script",
          deep: {
            why: R`الأحداث المتألّفة أسرع وأسهل، ومبتقعش عشان عنصر متغطّي أو بيتحرّك، وده بالظبط سبب إنها بتعدّي على أعطال المستخدم بيشوفها.`,
            how: R`حدث متألّف = نداء للـ handler بتاعك. ضغطة حقيقية = المتصفح بيعمل شغله هو كمان: بيحسب مين تحت الماوس، وبيبعت [[mousedown]]، وبينقل الـ focus (ده اسمه default action)، وبيبعت [[mouseup]]، وبعدها [[click]].

[[locator.click()]] في Playwright بيحرّك ماوس حقيقي جوه المتصفح، فكل ده بيحصل. و [[dispatchEvent("click")]] بيبعت آخر حدث بس، ومن غير أي default action. ونفس الكلام على [[fireEvent.click]] في Testing Library، وعندهم [[user-event]] للأقرب للحقيقي.`,
            when: R`كل حاجة فيها focus، أو سحب، أو قايمة بتقفل لما تدوس بره، أو كيبورد، تتجرّب مرة بضغط حقيقي. واختبارات الدوال والحسابات تفضل زي ما هي: مش محتاجة متصفح أصلًا.`,
            mistakes: R`نفس الفعل على [[mousedown]] في الأب وعلى [[click]] في الابن: بيتنفّذ مرتين وبيلغي نفسه. تحل سباق focus بـ [[setTimeout]]. تكتب [[force: true]] لما الضغطة تقع، وتقفل العين الوحيدة اللي كانت شايفة. [[div]] بـ [[onclick]] مكان زرار. واختبار بيتأكد إن حاجة **محصلتش**، من غير ما يتأكد الأول إن الصفحة شغالة.`
          },
          teach: R`## الصفحة

فولدر جديد فيه [[npm init -y]] و [[npm i -D @playwright/test]]. الإعدادات بتشغّل Chrome المتسطب عندك، وكل الملفات اللي بعدها في فولدر جواه اسمه [[click]]:

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  reporter: "list",
  workers: 1,
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

~~~html player.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مشغّل</title>
<style>
  #stage { position: relative; width: 480px; height: 270px; background: #1f2937; color: #fff; }
  #bar { position: absolute; inset: auto 0 0 0; padding: 8px; background: #111827; }
  .note { position: absolute; }
</style>
</head>
<body>
<div id="stage">
  <div id="bar"><button id="toggle">تشغيل</button> <button id="add">ملاحظة</button></div>
</div>
<script src="player.js"></script>
</body>
</html>
~~~

~~~js player.js (القديم)
const stage = document.querySelector("#stage"), button = document.querySelector("#toggle");
let playing = false, adding = false;

function setPlaying(on) {
  playing = on;
  button.textContent = on ? "إيقاف" : "تشغيل";
}

button.addEventListener("click", () => setPlaying(!playing));
document.querySelector("#add").addEventListener("click", () => { adding = true; });

stage.addEventListener("mousedown", (e) => {
  if (playing) setPlaying(false);
  if (adding && e.target === stage) openNote(e.offsetX, e.offsetY);
});

function openNote(x, y) {
  adding = false;
  const input = document.createElement("input");
  input.className = "note";
  input.setAttribute("aria-label", "نص الملاحظة");
  input.style.cssText = $__btleft:$__{x}px;top:$__{y}px$__bt;
  input.addEventListener("blur", () => { if (!input.value) input.remove(); });
  stage.append(input);
  input.focus();
}
~~~

- [[stage]] الصورة كلها، والشريط اللي فيه الزراير **جواها**.
- دوسة على الصورة وهو شغّال بتوقّفه، زي أي مشغّل.
- زرار «ملاحظة» بيخلّي أول دوسة بعده على الصورة تفتح خانة كتابة مكانها.
- [[blur]] = الخانة فقدت الـ focus. لو فاضية بتتشال، عشان متفضلش خانات فاضية على الصورة.

كل سطر لوحده منطقي. دي بالظبط الأعطال اللي بتعدّي من مراجعة الكود.

---

## الاختبارات الخضرا

~~~js fake.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("click/player.html").href));

test("pause stops the player", async ({ page }) => {
  const button = page.locator("#toggle");
  await button.dispatchEvent("click");
  await expect(button).toHaveText("إيقاف");
  await button.dispatchEvent("click");
  await expect(button).toHaveText("تشغيل");
});

test("a note opens where I press", async ({ page }) => {
  await page.locator("#add").dispatchEvent("click");
  await page.locator("#stage").dispatchEvent("mousedown", { bubbles: true });
  await expect(page.getByLabel("نص الملاحظة")).toBeFocused();
});
~~~

~~~text npx playwright test click/fake.spec.mjs
  ok 1 › pause stops the player
  ok 2 › a note opens where I press
  2 passed
~~~

## نفس الاختبارين بإيد حقيقية

~~~js real.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("click/player.html").href));

test("pause stops the player", async ({ page }) => {
  await page.getByRole("button", { name: "تشغيل" }).click();
  await page.getByRole("button", { name: "إيقاف" }).click();
  await expect(page.locator("#toggle")).toHaveText("تشغيل");
});

test("a note opens where I press, and takes what I type", async ({ page }) => {
  await page.getByRole("button", { name: "ملاحظة" }).click();
  await page.locator("#stage").click({ position: { x: 100, y: 80 } });
  await page.keyboard.type("مشهد حلو");
  await expect(page.getByLabel("نص الملاحظة")).toHaveValue("مشهد حلو");
});
~~~

~~~text npx playwright test click/real.spec.mjs (مختصر)
  x  1 › pause stops the player
     Expected: "تشغيل"
     Received: "إيقاف"
  x  2 › a note opens where I press, and takes what I type
     Expected: "مشهد حلو"
     Error: element(s) not found
  2 failed
~~~

البلاغين اتعادوا بالحرف. دلوقتي نعرف ليه.

---

## التضييق: اطبع كل حدث والحالة ساعتها

مينفعش نحط [[debugger]] هنا: الوقوف في النص بينقل الـ focus لوحده وبيغيّر الناتج. فنتفرّج من بره:

~~~js trace.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("console", (m) => console.log(m.text()));
await page.goto(pathToFileURL(process.argv[2]).href);
await page.evaluate(() => {
  const name = (el) => el?.id || el?.className || el?.tagName?.toLowerCase();
  for (const type of ["mousedown", "focusin", "focusout", "mouseup", "click"]) {
    window.addEventListener(type, (e) => console.log($__bt  $__{type.padEnd(9)} on $__{name(e.target)}  [$__{document.querySelector("#toggle").textContent}]$__bt), true);
  }
});

console.log("real click on the button, while playing:");
await page.locator("#toggle").dispatchEvent("click");
console.log("  ---- playing, now the real one");
await page.locator("#toggle").click();
console.log("after:", await page.locator("#toggle").textContent());

console.log("real click on the stage, adding a note:");
await page.locator("#add").dispatchEvent("click");
await page.locator("#stage").click({ position: { x: 100, y: 80 } });
console.log("after: notes =", await page.locator(".note").count());
await browser.close();
~~~

- [[page.on("console")]] بينقل أي [[console.log]] من الصفحة للترمنال.
- آخر [[true]] في [[addEventListener]] = capture: بنشوف الحدث وهو **نازل**، قبل ما أي handler في الصفحة يشتغل. فاللي بين القوسين هو الحالة **قبل** الحدث ده.
- [[focusin]] و [[focusout]] زي [[focus]] و [[blur]]، بس بيطلعوا لفوق فنقدر نسمعهم من [[window]].

~~~text node click/trace.mjs click/player.html
real click on the button, while playing:
  click     on toggle  [تشغيل]
  ---- playing, now the real one
  mousedown on toggle  [إيقاف]
  focusin   on toggle  [تشغيل]
  mouseup   on toggle  [تشغيل]
  click     on toggle  [تشغيل]
after: إيقاف
real click on the stage, adding a note:
  click     on add  [إيقاف]
  mousedown on stage  [إيقاف]
  focusout  on toggle  [تشغيل]
  focusin   on note  [تشغيل]
  mouseup   on stage  [تشغيل]
  click     on stage  [تشغيل]
after: notes = 0
~~~

**الأول، الإيقاف:** اقرا العمود الأخير. عند [[mousedown]] المشغّل شغّال (مكتوب «إيقاف»). الحدث طلع من الزرار للصورة اللي حواليه، والصورة وقّفت الفيديو: السطر اللي بعده بقى «تشغيل». وبعدين [[click]] وصل للزرار، فعكس الحالة تاني وشغّله. الاتنين اشتغلوا، وكل واحد لغى التاني.

**التاني، الملاحظة:** [[mousedown]] على الصورة فتح الخانة وحط فيها الـ focus ([[focusin on note]]). وبعد ما الـ handler خلص، المتصفح عمل شغله هو: دوست على مكان مش بيتكتب فيه، يبقى الـ focus يتشال من الخانة. [[blur]] اشتغل والخانة فاضية، فاتشالت. [[notes = 0]].

ليه مفيش سطر [[focusout on note]] في الناتج؟ لأن [[blur]] بييجي قبل [[focusout]]، والـ handler بتاعنا شال الخانة من الصفحة في [[blur]]، فالحدث اللي بعده حصل لعنصر مبقاش في الصفحة ومطلعش لـ [[window]]. زوّد [["blur"]] في قايمة الأحداث في [[trace.mjs]] وهتشوف السطر الناقص: [[blur on note]]، قبل [[mouseup]] على طول.

الاختبار المتألّف مشافش أي واحدة، لأن [[dispatchEvent("click")]] مفيش قبله [[mousedown]]، و [[dispatchEvent("mousedown")]] مفيش بعده default action.

---

## التصليح

~~~js player-fixed.js (الجزء اللي اتغيّر)
stage.addEventListener("mousedown", (e) => {
  if (e.target.closest("#bar")) return;
  if (playing) return setPlaying(false);
  if (adding) {
    e.preventDefault();
    openNote(e.offsetX, e.offsetY);
  }
});
~~~

- [[e.target.closest("#bar")]]: الدوسة جت من الشريط؟ الشريط صاحبها، والصورة ملهاش دعوة. **كل حدث ليه صاحب واحد.**
- [[return setPlaying(false)]]: الدوسة اللي وقّفت الفيديو متعملش حاجة تانية.
- [[e.preventDefault()]] على [[mousedown]] بيقول للمتصفح «متنقلش الـ focus». فالخانة بتفضل ماسكاه.

زوّدنا اختبار للقاعدة التانية:

~~~js
test("a press on the picture while playing only pauses", async ({ page }) => {
  await page.getByRole("button", { name: "ملاحظة" }).click();
  await page.getByRole("button", { name: "تشغيل" }).click();
  await expect(page.locator("#toggle")).toHaveText("إيقاف");
  await page.locator("#stage").click({ position: { x: 100, y: 80 } });
  await expect(page.locator("#toggle")).toHaveText("تشغيل");
  await expect(page.locator(".note")).toHaveCount(0);
});
~~~

~~~text الناتج
  ok 1 › pause stops the player
  ok 2 › a note opens where I press, and takes what I type
  ok 3 › a press on the picture while playing only pauses
  3 passed
~~~

(الأول والتاني من [[real.spec.mjs]] زي ما هم. غيّر سطر الـ [[script]] في [[player.html]] لـ [[player-fixed.js]] وشغّلهم.)

### الفخ اللي وقعنا فيه واحنا بنكتبه

الاختبار التالت كان من غير السطر اللي فيه [["إيقاف"]]. وفي أول تشغيلة، اسم ملف الـ [[script]] كان غلط، والصفحة اشتغلت **من غير JavaScript خالص**: الاتنين الأولانيين وقعوا، والتالت طلع أخضر! الزرار مكتوب عليه «تشغيل» من الـ HTML، ومفيش ملاحظات، فكل شروطه متحققة على صفحة ميتة. أي اختبار بيثبت إن حاجة **محصلتش** محتاج قبلها سطر يثبت إن الحاجة كانت ممكن تحصل.

### الحل اللي رفضناه

[[setTimeout(() => input.focus(), 50)]] بدل [[preventDefault]]. جرّبناه، والاختبار التاني فضل واقع: الخانة اتشالت في الـ [[blur]] قبل الخمسين مللي ما يخلصوا. ولو كانت لحقت، أول حرفين هيضيعوا مع أي حد بيكتب بسرعة. التأخير بيخبّي الترتيب الغلط، مبيصلّحوش.

---

## الخلاصة

| بدل | اكتب | عشان |
|---|---|---|
| [[dispatchEvent("click")]] | [[locator.click()]] | الأحداث كلها بترتيبها |
| [[el.value = "x"]] | [[fill]] أو [[pressSequentially]] | القواعد والـ handlers بتشتغل |
| [[debugger]] في مشكلة focus | سكربت بيطبع الأحداث | الوقوف بيغيّر الناتج |
| نفس الفعل في مكانين | صاحب واحد للحدث | مرتين = صفر |
| «محصلش» لوحدها | «كان شغّال» وبعدها «محصلش» | صفحة ميتة بتعدّي |`,
          lines: [
            R`متألّف: بينده على الـ handlers بـ [[click]] بس. الماوس متحركش، ومفيش focus.`,
            R`حقيقي: بيستنى العنصر يبقى ظاهر وثابت ومش متغطّي، وبعدها [[mousedown]] و [[mouseup]] و [[click]].`,
            R`كيبورد حقيقي: الحروف بتروح للي معاه الـ focus **دلوقتي**، مش للخانة اللي في دماغك. ده اللي كشف الباج التاني.`,
            R`تتنقل زي مستخدم من غير ماوس. لو الـ focus راح على حاجة غلط، هتبان.`,
          ],
          sol: R`أكتر حاجة هتطلع: [[el.click()]] جوه [[page.evaluate]]، اتكتبت يوم ما الضغطة العادية وقعت بـ [[intercepts pointer events]]. الرسالة دي كانت البلاغ نفسه: فيه حاجة فوق الزرار.

اتشغّل على Playwright 1.66.1 و Chrome على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب الأحداث اللي هتتسجّل لكل حركة، وقيمة خانة الكود اللي حدها ٤ حروف في الآخر.

~~~html keys.html
<!doctype html>
<meta charset="utf-8">
<button id="b">زرار</button>
<div id="d" onclick="log.push('div clicked')">شكله زرار</div>
<input id="code" maxlength="4" aria-label="الكود">
<script>
const log = [];
for (const type of ["mousedown", "mouseup", "click", "dblclick", "keydown"]) {
  document.querySelector("#b").addEventListener(type, () => log.push(type));
}
</script>
~~~

الحركات: [[click()]]، و [[dispatchEvent("click")]]، و [[dblclick()]]، و Enter على الزرار، و Tab بعد الزرار. وبعدها «123456» في الخانة بـ [[el.value =]]، وبمفاتيح حقيقية، وبـ [[fill()]].`, done: R`عرفت أنهي طريقة بتعدّي من [[maxlength]]، وإن Enter بيطلّع [[click]].`, sol: R`~~~js keys.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(pathToFileURL("click/keys.html").href);
const show = async (what) => console.log(what.padEnd(22), JSON.stringify(await page.evaluate("log.splice(0)")));

await page.locator("#b").click(); await show("click()");
await page.locator("#b").dispatchEvent("click"); await show("dispatchEvent(click)");
await page.locator("#b").dblclick(); await show("dblclick()");
await page.locator("#b").press("Enter"); await show("Enter");
await page.locator("#d").click(); await show("div click()");
await page.locator("#b").focus(); await page.keyboard.press("Tab");
console.log("Tab after the button goes to:", await page.evaluate("document.activeElement.id"));

const code = page.locator("#code");
await code.evaluate((el) => { el.value = "123456"; }); console.log("el.value = …         ", await code.inputValue());
await code.fill(""); await code.pressSequentially("123456"); console.log("real keys             ", await code.inputValue());
await code.fill("123456"); console.log("fill()                ", await code.inputValue());
await browser.close();
~~~

~~~text node click/keys.mjs
click()                ["mousedown","mouseup","click"]
dispatchEvent(click)   ["click"]
dblclick()             ["mousedown","mouseup","click","mousedown","mouseup","click","dblclick"]
Enter                  ["keydown","click"]
div click()            ["div clicked"]
Tab after the button goes to: code
el.value = …          123456
real keys              1234
fill()                 1234
~~~

- [[dblclick]] فيه **اتنين** [[click]] كاملين قبله. لو عندك فعل على [[click]] وفعل على [[dblclick]]، الأول هيتنفّذ مرتين.
- Enter على زرار بيطلّع [[click]] من غير أي [[mousedown]]. فلو كل شغلك على [[mousedown]]، مستخدم الكيبورد مش هيعرف يدوس.
- Tab عدّى من على الـ [[div]] وراح للخانة: شكله زرار، والكيبورد مش شايفه.
- [[el.value = "123456"]] دخّلت ٦ أرقام في خانة حدها ٤، يعني الاختبار بيجرّب حالة مستحيلة المستخدم يوصلها.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** زرار «ضيف للسلة» معمول بـ [[<div onclick>]]. اكتب اختبارين: واحد بينده من الكود، وواحد بالكيبورد ([[Tab]] وبعده [[Enter]]). شغّلهم على الـ [[div]]، وبعدين على [[<button>]] حقيقي.`, done: R`الـ [[div]] وقع في الكيبورد بس، والزرار عدّى الاتنين.`, sol: R`~~~html menu.html
<!doctype html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<title>السلة</title>
<div class="btn" onclick="add()">ضيف للسلة</div>
<p>في السلة: <output>0</output></p>
<script>
function add() { document.querySelector("output").textContent++; }
</script>
</html>
~~~

وفي [[menu-fixed.html]] السطر ده بس: [[<button onclick="add()">ضيف للسلة</button>]].

~~~js menu.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

for (const file of ["menu.html", "menu-fixed.html"]) {
  test.describe(file, () => {
    test.beforeEach(({ page }) => page.goto(pathToFileURL($__btclick/$__{file}$__bt).href));

    test("from code", async ({ page }) => {
      await page.getByText("ضيف للسلة").evaluate((el) => el.click());
      await expect(page.locator("output")).toHaveText("1");
    });
    test("from the keyboard", async ({ page }) => {
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(page.locator("output")).toHaveText("1");
    });
  });
}
~~~

~~~text npx playwright test click/menu.spec.mjs
  ok 1 › menu.html › from code
  x  2 › menu.html › from the keyboard
       Expected: "1"
       Received: "0"
  ok 3 › menu-fixed.html › from code
  ok 4 › menu-fixed.html › from the keyboard
~~~

[[<button>]] بيديك ببلاش: بياخد focus بـ Tab، وبيشتغل بـ Enter و Space، وقارئ الشاشة بيقول عليه «زرار». عشان تعمل ده بـ [[div]] محتاج [[tabindex]] و [[role]] و handler للكيبورد، ولسه هتنسى حاجة.

والاختبار الأول أخضر على النسختين، يعني مبيفرّقش بين صفحة ناس بتعرف تستخدمها وصفحة لأ.` },
            { lvl: 'تحدي', t: R`**قارن بالدليل:** زميلك اقترح يحل باج الملاحظة بـ [[setTimeout(() => document.querySelector(".note")?.focus(), 50)]] مكان [[e.preventDefault()]]. شغّل عليه نفس الاختبارات التلاتة، واكتبله رد في ٣ سطور.`, done: R`عندك ناتج الاختبارات على نسخته، والرد فيه السبب مش «مبحبش الـ setTimeout».`, sol: R`النسخة بتاعته، والباقي زي [[player-fixed.js]] بالظبط:

~~~js late.js (الجزء اللي اتغيّر)
  if (adding) {
    openNote(e.offsetX, e.offsetY);
    setTimeout(() => document.querySelector(".note")?.focus(), 50);
  }
~~~

و [[late.html]] نسخة من الصفحة بتنده [[late.js]]، و [[late.spec.mjs]] نفس الاختبارات التلاتة على [[late.html]].

~~~text npx playwright test click/late.spec.mjs
  ok 1 › pause stops the player
  x  2 › a note opens where I press, and takes what I type
  ok 3 › a press on the picture while playing only pauses
  1 failed
  2 passed
~~~

الرد:

> جرّبته، والاختبار التاني لسه بيقع: الخانة بتتشال في الـ blur قبل الـ 50ms، فمبقاش فيه حاجة ناخدلها focus.
> ولو شلنا الـ blur هنخسر تنضيف الخانات الفاضية، والحروف اللي بتتكتب في أول 50ms هتروح لمكان تاني.
> preventDefault على mousedown بيمنع نقل الـ focus من الأول، فمفيش سباق نكسبه أصلًا.

[[?.]] في اقتراحه علامة لوحدها: كاتبها عارف إن الخانة ممكن متبقاش موجودة. لما تلاقي نفسك بتكتبها، اسأل ليه ممكن تكون راحت.` },
          ],
          ref: [
            { t: "Playwright: Actions (click, dispatching events)", url: "https://playwright.dev/docs/input" },
            { t: "MDN: Element: mousedown event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/mousedown_event" },
            { t: "MDN: Event.preventDefault()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault" },
            { t: "Testing Library: user-event", url: "https://testing-library.com/docs/user-event/intro/" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`// the same order without a browser: a press reaches the parent's handler, then the button's
const button = new EventTarget(), stage = new EventTarget();
let playing = true;
stage.addEventListener("mousedown", () => { if (playing) playing = false; });
button.addEventListener("click", () => { playing = !playing; });
button.dispatchEvent(new Event("click"));
console.log("click only: playing =", playing);
playing = true;
stage.dispatchEvent(new Event("mousedown")); button.dispatchEvent(new Event("click"));
console.log("press then click: playing =", playing);`, expect: [R`click only: playing = false`, R`press then click: playing = true`] },
          ],
        },
      ]
    },
]);
