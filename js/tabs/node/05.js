// تكملة تاب node: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/node/01.js (شرح حقول الدرس في أوله)
MORE("node", [
    {
      t: "Node runtime",
      l: 2,
      n: "المكتبات المبنية في Node: الملفات والمسارات، و process والإشارات، وتشغيل برامج تانية بأمان، و Buffer، و EventEmitter و worker_threads",
      projects: [
        { lvl: 'صغير', t: R`عدّاد تشغيل ما بيتبوّظش`, what: R`سكربت بيزوّد [[runs]] في [[state.json]] كل مرة يتشغّل، بيكتب في ملف مؤقت و [[rename]]، ولو الملف مش موجود يبدأ من 0، ولو JSON بايظ يطبع اسم الملف ويخرج بـ 1 من غير ما يمسحه. من درس fs/promises و exit codes.`, done: R`٣ تشغيلات ورا بعض بتدّي [[runs: 3]]، و [[{bad]] في الملف بتطلّع «state.json بايظ» و exit 1 والملف زي ما هو.` },
        { lvl: 'صغير', t: R`أداة [[tree]] صغيرة`, what: R`[[tree.mjs <dir>]] بيلف بـ [[readdir({ recursive: true, withFileTypes: true })]] ويطبع الشجرة بمسافات، والفولدرات الأول، ويتخطّى [[node_modules]] و [[.git]]، وفي الآخر عدد الملفات والحجم الكلي. من درس الفولدرات و path.`, done: R`على مشروع Node بيطبع الشجرة من غير node_modules، والعدد والحجم بيطابقوا [[Get-ChildItem -Recurse -File | Measure-Object Length -Sum]] (لو استبعدت نفس الفولدرات).` },
        { lvl: 'متوسط', t: R`مراقب فولدر بيبني لوحده`, what: R`[[watch-build.mjs]] بيراقب [[content/]] بـ [[fs.watch]] (recursive)، ولأي [[.md]] اتغيّر يستنى 200ms (debounce) ويحوّل كل الملفات لـ [[dist/*.html]] (عنوان من أول سطر [[#]] وباقي السطور فقرات)، ويطبع «built N files in X ms»، و Ctrl+C بيوقفه نضيف بـ AbortController. من درس fs.watch و SIGINT.`, done: R`حفظ ملف من VS Code (حدثين change) بيعمل build واحد بس، وملف [[.txt]] مبيعملش build، و Ctrl+C بيطبع «stopped» و exit 0.` },
        { lvl: 'متوسط', t: R`[[git]] من Node بأمان`, what: R`[[changed.mjs <ref>]] بيشغّل [[git diff --name-only --end-of-options <ref>]] بـ [[execFile]] (مش exec)، ويطبع الملفات اللي اتغيّرت مجمّعة بالامتداد، ويرفض أي ref فيه حاجة غير حروف وأرقام و [[/._-~^]]. من درس execFile و spawn و command injection.`, done: R`[[node changed.mjs HEAD~3]] بيطبع الملفات بالامتداد، و [[node changed.mjs "--output=x.txt"]] بيرفض قبل ما يشغّل git ومفيش ملف [[x.txt]] اتعمل.` },
        { lvl: 'كبير', t: R`أداة باك أب متينة`, what: R`[[backup.mjs --src <dir> --dest <dir> [--keep 5] [--dry-run]]] بـ [[parseArgs]]: بتعمل [[tar -czf]] بـ [[spawn]] لاسم فيه التاريخ، وتمسح القديم وتسيب آخر [[--keep]]، وتكتب سطر JSON في [[backup.log]] لكل تشغيل (وقت، وحجم، ونتيجة). فيها usage واضح مع أي option غلط (exit 2)، و exit 1 لو tar فشل (والملف الناقص بيتمسح)، و SIGINT/SIGTERM بيستنوا tar يخلص أو يقتلوه ويمسحوا الناقص، وبتمنع تشغيلين مع بعض بملف lock.`, done: R`٧ تشغيلات بـ [[--keep 5]] بتسيب ٥ ملفات، و [[--src]] مش موجود بيطلّع رسالة و exit 1 من غير ملف ناقص، و Ctrl+C في النص مبيسيبش [[.tgz]] بايظ، وتشغيل تاني والأول شغال بيقول «في نسخة شغالة (pid ...)» و exit 1، و [[--dry-run]] بيطبع اللي هيتعمل بس.`, ext: R`زوّد [[--verify]] بيعمل [[tar -tzf]] على الملف ويقارن عدد الملفات، وإشعار لو فشل، ومهمة مجدولة (درس جدولة المهام).` },
        { lvl: 'كبير', t: R`محلّل لوج كبير بالـ streams`, what: R`[[logstat.mjs <file|->]] بيقرا لوج (ممكن مئات الـ MB أو [[.gz]]) بـ [[createReadStream]] و [[createGunzip]] و [[readline]]، ويطلّع: عدد كل level، وأبطأ ١٠ requests، وعدد الأخطاء في كل دقيقة. الذاكرة ثابتة مهما كبر الملف، و [[-]] بيقرا من stdin، و [[--json]] للـ CI، والسطور البايظة بتتعدّ مش بتوقّع الأداة، و EPIPE مع [[| head]] مبيطلعش stack trace.`, done: R`على ملف ٧٣ MB فيه مليون ونص سطر الـ RSS فضل حوالي ٧٠ MB والنتيجة طابقت [[readFile]] (اللي خد ٢٦٠ MB)، ونفس الملف [[.gz]] بيدّي نفس الأرقام، و [[node logstat.mjs big.log | head -3]] بيقفل ساكت بـ exit 0.`, ext: R`زوّد [[--follow]] يقرا السطور الجديدة زي [[tail -f]]، وشغّل الحساب على أكتر من ملف بـ worker_threads وقيس الفرق.` },
        { lvl: 'فكرة', t: R`أداة نظام بتحل مشكلة عندك`, what: R`اختار حاجة بتعملها بإيدك على الملفات أو البرامج (ترتيب صور بالتاريخ، أو ضغط فولدر قديم، أو تشغيل [[ffmpeg]] على فيديوهات كتير، أو مراقبة فولدر تنزيلات) واعملها أداة Node بـ fs و child_process و parseArgs، فيها [[--dry-run]] و exit codes صح وإغلاق نضيف.`, done: R`استخدمتها أسبوع على ملفاتك الحقيقية، و [[--dry-run]] طابق اللي اتعمل فعلًا، ومفيش ملف اتمسح أو اتكتب فوقه من غير ما تطلب.`, ext: R`خليها تشتغل على ويندوز ولينكس (اختبرها في [[docker run --rm node:22-slim]])، وانشرها كـ CLI (وحدة «مشروع: أداة سطر أوامر»).` },
      ],
      items: [
        {
          cmd: "fs/promises",
          title: "تقرا وتكتب ملفات من غير ما تبوّظها",
          desc: R`[[node:fs/promises]] هي النسخة الـ async من fs: [[readFile]] و [[writeFile]] و [[appendFile]] و [[rename]]، وكلها بترجّع promise تعملها [[await]]. ولو كتبت [[utf8]] في القراية بترجع نص، من غيرها بترجع Buffer.

وحاجتين بيفرّقوا السكربت المحترم عن التاني: الملف اللي مش موجود بتتعامل معاه بـ [[err.code === "ENOENT"]] مش بتبلع أي error. والملف المهم (config أو داتا) بتكتبه في ملف مؤقت وبعدين [[rename]]، فلو العملية وقعت في النص الملف الأصلي ميبقاش نصه مكتوب.`,
          example: R`import { readFile, writeFile, rename, appendFile } from "node:fs/promises";

async function loadConfig(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return { port: 3000 };
    throw err;
  }
}

async function saveJson(file, data) {
  const tmp = file + ".tmp";
  await writeFile(tmp, JSON.stringify(data, null, 2) + "\n");
  await rename(tmp, file);
}

const config = await loadConfig("config.json");
config.runs = (config.runs ?? 0) + 1;
await saveJson("config.json", config);
await appendFile("app.log", $__btrun $__{config.runs}\n$__bt);
console.log(config);`,
          try: R`احفظه كـ [[config-demo.mjs]] في فولدر فاضي وشغّله ٣ مرات: [[runs]] لازم يزيد و [[app.log]] يطول سطر كل مرة. وبعدين اكتب [[{bad]] في config.json وشغّله تاني، وقرر: الأحسن يرجع للقيم الافتراضية ولا يقع؟ وعدّل [[loadConfig]] بحيث الرسالة تقول اسم الملف البايظ.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[a.txt]] فيه [[hi]]. إيه اللي هيطبعه [[console.log(await readFile("a.txt"))]] من غير [[utf8]]؟`, done: R`[[<Buffer 68 69>]]: من غير encoding بترجع بايتات، و [[68]] و [[69]] هم [[h]] و [[i]] بالـ hex.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[const data = readFile("a.txt", "utf8"); JSON.parse(data)]]. اقرا الخطأ واعرف الكلمة الناقصة.`, done: R`الخطأ [[SyntaxError: Unexpected token 'o', "[object Promise]" is not valid JSON]]: [[data]] كانت promise، والناقص [[await]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** إيه رسالة [[JSON.parse]] لملف فاضي؟ ولملف فيه [[{bad]]؟ ولملف مش موجود (اطبع [[err.code]])؟`, done: R`الفاضي: [[Unexpected end of JSON input]]، و [[{bad]]: [[Expected property name or '}' in JSON at position 1 (line 1 column 2)]]، والمش موجود: [[ENOENT]] ورسالته فيها المسار (على ويندوز المسار الكامل، وعلى لينكس زي ما كتبته).` },
            { lvl: 'تطبيق', t: R`**محاكاة:** دالة [[bump()]] بتقرا [[{ runs }]] وتزوّده وتكتبه. شغّلها ٢٠ مرة مع بعض بـ [[Promise.all]]، ومرة ٢٠ مرة ورا بعض بـ [[for]] و [[await]]. [[runs]] هيبقى كام؟`, done: R`ورا بعض: 20. مع بعض: 1 أو 2 (اتجرّب ٦ مرات)، ومرة وقع بـ [[Unexpected end of JSON input]] لأن قراية جت والملف لسه بيتكتب. الحل: طابور (كتابة واحدة في المرة) أو قاعدة بيانات.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** ١٠٠ [[appendFile("log.txt", ...)]] مع بعض بـ [[Promise.all]]. عدّ السطور على ويندوز، وفي Docker على فولدر جوه الـ container، وفي Docker على فولدر ويندوز متشارك بـ [[-v]].`, done: R`على ويندوز وجوه الـ container: 100 سطر. على الـ bind mount من ويندوز: 25 سطر بس في تجربتنا. يعني «append آمن» بيعتمد على نظام الملفات، والحل كتابة من مكان واحد (stream واحد مفتوح).` },
            { lvl: 'تحدي', t: R`**ابني:** [[saveJson(file, data, { backups: 3 })]]: قبل ما تكتب، انقل النسخة الحالية لـ [[file.1]] و [[file.1]] لـ [[file.2]]... لحد 3، وبعدين اكتب في [[.tmp]] و [[rename]].`, done: R`بعد ٥ حفظات فيه [[data.json]] و [[data.json.1]] و [[.2]] و [[.3]] بس، وكل واحد فيه النسخة الصح (الأقدم في [[.3]])، ومفيش [[.tmp]] فاضل.` },
          ],
          flag: "script",
          deep: {
            why: R`أي سكربت أو سيرفر بيقرا config أو بيكتب نتيجة أو لوج. والغلطات هنا مش بتبان غير في أسوأ وقت: config بايظ السيرفر اشتغل بيه بالقيم الافتراضية من غير ما حد يعرف، أو ملف JSON فضل نصه مكتوب لأن الـ deploy قفل العملية وهي بتكتب.`,
            how: R`[[readFile(file, "utf8")]] بيقرا الملف كله في الذاكرة ويرجّعه نص. ده تمام لـ config أو JSON صغير. لملف كبير (لوج بالجيجا أو CSV ضخم) القراية دي بتملى الرام، والحل streams (في «تاب Backend بـ Node»).

الـ errors بتاعة fs فيها [[code]]: [[ENOENT]] مش موجود، و [[EACCES]] مفيش صلاحية، و [[EISDIR]] ده فولدر مش ملف. في المثال [[ENOENT]] بس هو اللي بيرجّع القيم الافتراضية، وأي حاجة تانية (زي JSON بايظ، اللي بيرمي [[SyntaxError]]) بتطلع لفوق وتوقف التشغيل، ودا اللي انت عايزه.

[[writeFile]] بيمسح الملف ويكتب من الأول، فلو العملية اتقفلت في النص الملف بيفضل ناقص. الحل: اكتب [[config.json.tmp]] وبعدين [[rename]] على الاسم الأصلي. الـ rename على نفس الـ filesystem بيحصل مرة واحدة (atomic)، فأي حد بيقرا الملف هيلاقي النسخة القديمة كاملة أو الجديدة كاملة.

[[appendFile]] بيضيف في آخر الملف وبيعمله لو مش موجود. و [[JSON.stringify(data, null, 2)]] بمسافتين عشان الملف يتقري ويبان كويس في git diff.

ولقراية JSON ثابت وقت التحميل فيه كمان [[import cfg from "./config.json" with { type: "json" }]]، شغال في Node 22 الحديث و 24 من غير تحذير. بس ده بيتقري مرة واحدة ومش بيشوف تعديلات بعد التشغيل.`,
            when: "config و seed data وملفات صغيرة بتقراها أو بتولّدها. الكتابة عن طريق ملف مؤقت لأي ملف لو اتبوّظ هتزعل عليه. و readFileSync مقبولة في أول سطور سكربت CLI، مش جوه route في سيرفر.",
            mistakes: R`[[catch {}]] فاضي أو بيرجّع default لأي error، فـ config بايظ أو صلاحيات غلط بتعدّي بصمت. وتنسى [[utf8]] فتطبع [[<Buffer 7b 22 ...>]] بدل النص. و [[readFileSync]] جوه request handler بيوقف السيرفر كله لحد ما القراية تخلص.

سؤال انترفيو: «إزاي تكتب ملف من غير ما يتبوّظ لو العملية وقعت؟»: ملف مؤقت على نفس الـ filesystem وبعدين rename، لأن الـ rename atomic والـ writeFile لأ.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيقرا ملف [[config.json]] (ولو مش موجود ياخد قيم افتراضية)، ويزوّد عدّاد [[runs]] واحد، ويحفظ الملف بطريقة آمنة، ويضيف سطر في ملف لوج. يعني ٣ دوال: قراية، وكتابة آمنة، وإضافة. هنفكّه جزء جزء.

اتشغّل بـ Node 24 على ويندوز (PowerShell) وبـ Node 22 في [[docker run --rm node:22-slim]]، والناتج واحد.

---

## ١. سطر الـ import

~~~text config-demo.mjs
import { readFile, writeFile, rename, appendFile } from "node:fs/promises";
~~~

- [[node:fs/promises]] مكتبة الملفات المبنية في Node. [[node:]] في الأول بيقول «دي من Node نفسه، مش من node_modules». و [[fs]] اختصار **file system**، و [[/promises]] النسخة اللي كل دوالها بترجّع promise.
- الأقواس [[{ }]] بتاخد ٤ دوال بالاسم من المكتبة بدل ما تاخدها كلها.
- الملف امتداده [[.mjs]] عشان Node يعامله كـ ES module (يعني [[import]] و [[await]] بره أي دالة يشتغلوا).

---

## ٢. [[loadConfig]]: اقرا، وفرّق بين الأخطاء

~~~text config-demo.mjs
async function loadConfig(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return { port: 3000 };
    throw err;
  }
}
~~~

### السطر الأهم، من جوه لبرة

1. [[readFile(file, "utf8")]] بيقرا الملف كله. [[utf8]] معناها «رجّعه نص». من غيرها بيرجع **Buffer** (بايتات)، وده اللي طلع لما جرّبنا من غير utf8:

~~~text readFile من غير "utf8"
<Buffer 72 75 6e 20 31 0a 72 75 6e 20 32 0a ...>
~~~

2. [[await]] استنى لحد ما القراية تخلص وخد النتيجة (النص).
3. [[JSON.parse(...)]] حوّل النص لـ object في JavaScript.
4. [[return]] رجّعه.

### الـ catch

لو أي خطوة من دول رمت error، بنروح للـ catch. والـ error اللي جاي من fs فيه خانة [[code]] بتقول السبب:

| [[err.code]] | معناه | جرّبناه بـ |
|---|---|---|
| [[ENOENT]] | الملف مش موجود (Error NO ENTry) | [[readFile("nope.txt")]] |
| [[EISDIR]] | ده فولدر مش ملف | [[readFile(".")]] |
| [[EACCES]] | مفيش صلاحية | (من الـ docs) |

- [[if (err.code === "ENOENT") return { port: 3000 };]] الملف مش موجود؟ عادي، أول تشغيل. رجّع القيم الافتراضية. و [[===]] مقارنة بالقيمة والنوع.
- [[throw err;]] أي حاجة تانية: ارميها لفوق. يعني JSON بايظ أو صلاحيات غلط **يوقفوا** السكربت، ودا الصح.

---

## ٣. [[saveJson]]: اكتب من غير ما تبوّظ الملف

~~~text config-demo.mjs
async function saveJson(file, data) {
  const tmp = file + ".tmp";
  await writeFile(tmp, JSON.stringify(data, null, 2) + "\n");
  await rename(tmp, file);
}
~~~

- [[const tmp = file + ".tmp"]] اسم ملف مؤقت جنب الأصلي: [[config.json.tmp]].
- [[JSON.stringify(data, null, 2)]] العكس بتاع parse: object لنص. التاني [[null]] مكان دالة فلترة مش محتاجينها، والتالت [[2]] مسافتين للتنسيق. الفرق:

~~~text من غير 2 ، وبـ 2
{"port":3000,"runs":1}

{
  "port": 3000,
  "runs": 1
}
~~~

- [[+ "\n"]] سطر جديد في آخر الملف (Git والمحررات بيحبوا ده).
- [[writeFile(tmp, ...)]] بيكتب في المؤقت. لو العملية ماتت هنا، الأصلي سليم.
- [[rename(tmp, file)]] بيغيّر اسم المؤقت للأصلي **في خطوة واحدة** (atomic): اللي بيقرا هيلاقي القديم كامل أو الجديد كامل، عمره ما يلاقي نص ملف.

---

## ٤. الجزء اللي بيشتغل

~~~text config-demo.mjs
const config = await loadConfig("config.json");
config.runs = (config.runs ?? 0) + 1;
await saveJson("config.json", config);
await appendFile("app.log", $__btrun $__{config.runs}\n$__bt);
console.log(config);
~~~

- [[await]] هنا بره أي دالة: اسمها **top-level await**، ومسموحة في ES modules بس.
- [[config.runs ?? 0]] الـ [[??]] معناها «لو اللي على الشمال [[undefined]] أو [[null]]، خد اللي على اليمين». أول مرة مفيش runs، فبتبقى 0، و [[+ 1]] = 1.
- [[appendFile]] بيضيف في **آخر** الملف، وبيعمل الملف لو مش موجود.
- العلامة اللي حوالين [[run $__{config.runs}\n]] اسمها backtick، والنص ده **template literal**: [[$__{...}]] جواه بيتحط مكانه قيمة المتغير، و [[\n]] سطر جديد.

---

## ٥. نشغّل ٣ مرات

~~~bash
node config-demo.mjs
node config-demo.mjs
node config-demo.mjs
~~~

~~~text الناتج
{ port: 3000, runs: 1 }
{ port: 3000, runs: 2 }
{ port: 3000, runs: 3 }
~~~

والملفات بعدها:

~~~text config.json
{
  "port": 3000,
  "runs": 3
}
~~~

~~~text app.log
run 1
run 2
run 3
~~~

ومفيش [[config.json.tmp]] في الفولدر: الـ rename شاله.

### ولو الـ config بايظ؟

كتبنا [[{bad]] في config.json:

~~~text الناتج (Node 24 على ويندوز)
SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)
    at JSON.parse (<anonymous>)
    at loadConfig (file:///C:/Users/ali/demo/config-demo.mjs:5:17)
~~~

و exit code 1. الـ error ده من [[JSON.parse]] مش من fs، فملوش [[code]] = ENOENT، فاترمى لفوق. السكربت وقف بدل ما يشتغل بإعدادات غلط. ونفس الرسالة بالظبط طلعت من Node 22 على لينكس.

---

## ملخص

| الدالة | بتعمل إيه | المهم فيها |
|---|---|---|
| [[readFile(f, "utf8")]] | تقرا الملف كله كنص | من غير utf8 ترجع Buffer |
| [[writeFile(f, text)]] | تمسح وتكتب من الأول | مش آمنة لو العملية وقعت في النص |
| [[rename(a, b)]] | تغيّر الاسم في خطوة واحدة | دي اللي بتخلي الكتابة آمنة |
| [[appendFile(f, text)]] | تضيف في الآخر | بتعمل الملف لو مش موجود |

## الخلاصة

- اسأل عن [[err.code]] بالظبط، ومتبلعش أي error.
- ملف مهم = اكتب في [[.tmp]] وبعدين [[rename]].
- كل الدوال دي بترجّع promise، فمن غير [[await]] السطر اللي بعدها هيشتغل قبل ما تخلص.`,
          lines: [
            R`بيجيب من [[node:fs/promises]] (مكتبة الملفات المبنية في Node، مش محتاجة تسطيب) أربع دوال كلها بترجّع Promise: [[readFile]] تقرا، و [[writeFile]] تكتب، و [[rename]] تغيّر الاسم، و [[appendFile]] تضيف في الآخر. الـ [[node:]] في الأول بتأكد إنها المكتبة المبنية مش باكدج من npm بنفس الاسم.`,
            R`دالة [[async]] بتاخد مسار ملف وترجّع الـ config كـ object. [[async]] لازمة عشان نقدر نستخدم [[await]] جواها، وأي حد بيناديها لازم يعمل [[await]] برضه.`,
            R`[[try]] بتفتح بلوك لو أي سطر جواه رمى error، التنفيذ بينط لـ [[catch]] بدل ما البرنامج يقع. هنا محتاجينها لأن الملف ممكن ميبقاش موجود أو يبقى فيه JSON بايظ.`,
            R`[[await readFile]] بيستنى لحد ما الملف يتقري كله، و [[utf8]] بيخليه يرجّع نص بدل Buffer (بايتات خام)، وده اللي محتاجينه لأن الملف نص. و [[JSON.parse]] بتحوّل النص لـ object، ولو الـ JSON بايظ بترمي [[SyntaxError]] ونروح للـ [[catch]].`,
            R`لو حاجة جوه [[try]] رمت error، بنوصل هنا، و [[err]] هو الـ error نفسه بكل معلوماته (الرسالة و [[code]]).`,
            R`[[ENOENT]] كود الـ error اللي معناه «الملف أو الفولدر مش موجود». ده متوقع أول مرة البرنامج يشتغل، فبدل ما نقع بنرجّع إعدادات افتراضية فيها [[port: 3000]].`,
            R`أي error تاني (JSON بايظ، أو مفيش صلاحية قراية) مش طبيعي، فبنرميه تاني لفوق عشان يبان. لو بلعناه ورجّعنا الافتراضي، هتشتغل بإعدادات غلط ومش هتعرف ليه.`,
            R`قفلة الـ [[catch]].`,
            R`قفلة [[loadConfig]].`,
            R`دالة بتكتب أي data كـ JSON في ملف بطريقة متسبش الملف نص مكتوب لو البرنامج وقع في النص.`,
            R`اسم ملف مؤقت جنب الأصلي ([[config.json.tmp]]). لازم يكون في نفس الفولدر (نفس الديسك)، لأن [[rename]] بين ديسكين مختلفين بيفشل بـ [[EXDEV]] بدل ما يبدّل الملف في خطوة واحدة.`,
            R`[[JSON.stringify(data, null, 2)]] بيحوّل الـ object لنص: الـ [[null]] معناها «من غير فلترة للمفاتيح»، و [[2]] مسافتين لكل مستوى عشان الملف يبقى مقروء. والـ [[\n]] في الآخر عشان أغلب المحررات و git بيحبوا الملف يخلص بسطر جديد. كله بيتكتب في المؤقت مش الأصلي.`,
            R`[[rename]] بيحط المؤقت مكان الأصلي في خطوة واحدة، فأي حد بيقرا [[config.json]] يا هيلاقي القديم كامل يا الجديد كامل. لو كتبنا على الأصلي مباشرة والكهربا قطعت في النص، الملف هيفضل نصه مكتوب و JSON بايظ.`,
            R`قفلة [[saveJson]].`,
            R`بيقرا الإعدادات من [[config.json]]، أو ياخد الافتراضي لو الملف مش موجود. الـ [[await]] هنا في أول مستوى في الملف (top-level await) ودي شغالة في ملفات ESM بس ([[.mjs]] أو [[type: module]]).`,
            R`بيزوّد عداد [[runs]] واحد. الـ [[??]] معناها «لو [[config.runs]] [[undefined]] أو [[null]] خد 0»، فأول تشغيل يبقى 1 بدل [[NaN]] (لأن [[undefined + 1]] بيطلّع [[NaN]]).`,
            R`بيحفظ الـ config بعد التعديل بالطريقة الآمنة (مؤقت ثم rename). الـ [[await]] لازمة عشان السطر اللي بعده ميبدأش قبل ما الحفظ يخلص.`,
            R`[[appendFile]] بيضيف السطر في آخر [[app.log]] من غير ما يمسح اللي قبله، ولو الملف مش موجود بيعمله. الـ [[\n]] عشان كل تشغيل يبقى في سطر لوحده.`,
            R`بيطبع الـ config النهائي، زي [[{ port: 3000, runs: 1 }]] أول مرة، والعداد بيزيد واحد مع كل تشغيل، فتتأكد إن الحفظ اشتغل فعلًا.`,
          ],
          sol: R`التشغيلات التلاتة الأولى بتطبع [[{ port: 3000, runs: 1 }]] وبعدين 2 وبعدين 3، و [[app.log]] فيه [[run 1]] و [[run 2]] و [[run 3]] كل واحد في سطر. أول مرة الملف مكانش موجود فرجع [[ENOENT]] والدالة رجّعت القيم الافتراضية.

مع [[{bad]] السكربت بيقع بـ [[SyntaxError: Expected property name or '}' in JSON at position 1]] و exit code 1. ودا الصح: config بايظ لازم يوقف التشغيل، مش يشتغل بالقيم الافتراضية وانت فاكر إن إعداداتك اتطبقت. المشكلة الوحيدة إن الرسالة مش بتقول أنهي ملف. الحل تحت بيفصل القراية عن الـ parse، ويرمي error جديد فيه اسم الملف ومعاه [[cause]] الأصلي.

الغلط الشائع: تحط [[JSON.parse]] جوه نفس الـ try وتعمل [[catch { return defaults }]] لأي حاجة، فالملف البايظ يعدّي بصمت.`,
          solCode: R`import { readFile } from "node:fs/promises";

async function loadConfig(file) {
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch (err) {
    if (err.code === "ENOENT") return { port: 3000 };
    throw err;
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error($__bt$__{file} is not valid JSON: $__{err.message}$__bt, { cause: err });
  }
}

console.log(await loadConfig("config.json"));
// Error: config.json is not valid JSON: Expected property name or '}' in JSON at position 1 ...`
        },
        {
          cmd: "path و import.meta.dirname",
          title: "المسار نسبةً لمين؟",
          desc: R`[[readFile("config.json")]] بيدوّر على الملف في الفولدر اللي انت شغّلت منه node ([[process.cwd()]])، مش الفولدر اللي فيه السكربت. عشان كده السكربت يشتغل من جوه فولدره ويقع من أي مكان تاني.

الحل: ابني المسار من مكان الملف نفسه. في ESM ده [[import.meta.dirname]] (Node 20.11 وأحدث)، وفي CommonJS [[__dirname]]. و [[node:path]] بيركّب المسارات صح على لينكس وويندوز: [[join]] و [[resolve]] و [[basename]] و [[extname]].`,
          example: R`import path from "node:path";
import { readFile } from "node:fs/promises";

const configPath = path.join(import.meta.dirname, "config.json");
const config = JSON.parse(await readFile(configPath, "utf8"));
console.log(config.port);

console.log(path.basename("/srv/app/photo.final.png"));
console.log(path.extname("photo.final.png"));
console.log(path.parse("/srv/app/photo.png").name);
console.log(path.join("uploads", "../../etc/passwd"));

function safeJoin(root, userPath) {
  root = path.resolve(root);
  const full = path.resolve(root, userPath);
  if (!full.startsWith(root + path.sep)) throw new Error("path traversal: " + userPath);
  return full;
}
console.log(safeJoin("/srv/uploads", "a/b.png"));
console.log(safeJoin("/srv/uploads", "../../etc/passwd"));`,
          try: R`حط السكربت و [[config.json]] فيه [[{"port":4000}]] في فولدر، واعمل [[cd /]] وشغّله بالمسار الكامل: لازم يطبع 4000. بعدين بدّل [[configPath]] بـ [["config.json"]] بس وشغّله من نفس المكان. وجرّب [[safeJoin]] بـ [["/etc/passwd"]] و [["../uploads-old/x.png"]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على ويندوز، إيه ناتج [[path.join("a", "/b")]] و [[path.resolve("a", "/b")]]؟ وعلى لينكس؟`, done: R`ويندوز: [[a\b]] و [[C:\b]]. لينكس: [[a/b]] و [[/b]]. [[join]] بيلزق، و [[resolve]] بيبدأ من الأول عند أي مسار مطلق.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[path.extname(".env")]] و [[path.extname("archive.tar.gz")]] و [[path.extname("Makefile")]] و [[path.basename("a/b.tar.gz", ".gz")]].`, done: R`[[""]] و [[.gz]] و [[""]] و [[b.tar]]: الملف اللي بيبدأ بنقطة ملوش امتداد، و [[extname]] بياخد آخر نقطة بس.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[safeJoin]] اللي بيقارن بـ [[full.startsWith(root)]] من غير [[path.sep]]. جرّبه بـ [["../uploads-old/x.png"]] و root = [[/srv/uploads]].`, done: R`عدّى ورجّع [[/srv/uploads-old/x.png]] (على ويندوز [[C:\srv\uploads-old\x.png]]): فولدر جنب uploads اسمه بيبدأ بنفس الحروف. بعد [[root + path.sep]] رمى [[path traversal]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** سكربت فيه [[readFile("config.json")]] وسكربت فيه [[path.join(import.meta.dirname, "config.json")]]. شغّل الاتنين من فولدرهم ومن [[cd ..]].`, done: R`من فولدرهم الاتنين اشتغلوا، ومن برا الأول وقع بـ [[ENOENT]] والتاني اشتغل: الأول نسبةً لـ [[process.cwd()]] والتاني نسبةً لمكان الملف.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[changeExt(p, ext)]] بترجّع نفس المسار بامتداد جديد: [[("docs/a.md", ".html") → docs/a.html]] و [[("a.tar.gz", ".zip") → a.tar.zip]] و [[(".env", ".bak") → .env.bak]]. استخدم [[path.parse]] و [[path.format]].`, done: R`التلات حالات صح على ويندوز ولينكس (الفاصل بتاع كل نظام)، وكتبت ليه [[.env]] بقت [[.env.bak]] مش [[.bak]] ([[parse]] بيعتبر [[.env]] اسم مش امتداد).` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** إمتى تستخدم [[path.posix]] حتى على ويندوز؟ (فكّر في URL، ومسار جوه zip أو S3، و git). وجرّب [[path.posix.join("uploads", "../x")]] و [[path.win32.join("uploads", "../x")]].`, done: R`الاتنين رجّعوا [[x]]، وكتبت إن أي مسار مش على الديسك (رابط، مفتاح S3، مسار جوه أرشيف) لازم [[/]] فبتستخدم [[path.posix]] عشان ميطلعش [[\]] على ويندوز.` },
          ],
          flag: "script",
          deep: {
            why: R`«شغال لما أشغّله بإيدي ومش شغال من cron أو pm2 أو Docker»: غالبًا مسار نسبي، لأن الأدوات دي بتشغّل من فولدر تاني. والمسارات اللي فيها كلام جاي من اليوزر (اسم ملف مرفوع، أو [[?file=]] في URL) هي باب path traversal: اليوزر يبعت [[../../etc/passwd]] ويقرا أي ملف على السيرفر.`,
            how: R`أي مسار نسبي في fs بيتحسب من [[process.cwd()]]، يعني الفولدر اللي الـ process اتشغّلت منه. [[import.meta.dirname]] بيرجّع فولدر الملف الحالي و [[import.meta.filename]] الملف نفسه (الاتنين في Node 20.11 وأحدث). قبلهم كنت بتكتب [[path.dirname(fileURLToPath(import.meta.url))]]، وهتلاقيها كتير في كود قديم.

[[path.join]] بيلزق الأجزاء بالفاصل الصح ([[/]] على لينكس و [[\]] على ويندوز) وبيبسّط [[..]]. [[path.resolve]] بيطلّع مسار مطلق: بيبدأ من cwd، وأي جزء مطلق في النص بيبدأ من عنده من جديد، فـ [[path.resolve("/srv/uploads", "/etc/passwd")]] بترجع [[/etc/passwd]].

[[basename]] اسم الملف، و [[extname]] الامتداد الأخير بس ([[.png]] من [[photo.final.png]])، و [[path.parse]] بيرجّع object فيه [[dir]] و [[name]] و [[ext]].

[[safeJoin]] هو الحماية من path traversal: حوّل المسار لمطلق، واتأكد إنه لسه جوه الفولدر المسموح. والمقارنة مع [[root + path.sep]] مش [[root]] بس، عشان [[/srv/uploads-old]] بيبدأ بـ [[/srv/uploads]] كنص وهو فولدر تاني.`,
            when: "أي ملف السكربت بيقراه جنبه (config، templates، seed data): من import.meta.dirname. وأي مسار فيه جزء جاي من اليوزر: safeJoin أو ما يشبهه، أو الأحسن متستخدمش اسم اليوزر خالص وخزّن باسم انت اللي عامله (uuid).",
            mistakes: R`تركّب المسار بـ [[+ "/" +]] فيبوظ على ويندوز. وتفتكر [[path.join]] بتحمي من [[..]]: هي بتبسّطها بس، فـ [[path.join("uploads", "../../etc/passwd")]] بترجع [[../etc/passwd]] عادي. وتستخدم [[__dirname]] في ملف ESM فيطلع [[__dirname is not defined in ES module scope]].

سؤال انترفيو: «إيه هو path traversal وإزاي تمنعه؟»: resolve لمسار مطلق وتأكد إنه جوه الفولدر المسموح، أو متبنيش المسار من كلام اليوزر أصلًا.`
          },
          teach: R`## السؤال اللي الدرس بيجاوبه

لما تكتب [[readFile("config.json")]]، Node بيدوّر على الملف فين؟ مش جنب السكربت، لكن في الفولدر اللي **انت واقف فيه** وانت بتشغّل node. المثال فيه ٣ أجزاء: نقرا ملف جنب السكربت صح، ونجرّب دوال [[path]] الصغيرة، ونعمل دالة بتحمي من مسار جاي من اليوزر.

اتشغّل على ويندوز (Node 24) ولينكس ([[docker run --rm node:22-slim]]).

---

## ١. مسار نسبي لمين؟ [[process.cwd()]]

[[cwd]] اختصار **current working directory**، يعني الفولدر الحالي. أي مسار مش بيبدأ بـ [[/]] (أو [[C:\]]) بيتحسب منه.

جرّبنا: السكربت و config.json جوه [[/app]]، بس شغّلناه من [[/]] بنسخة بتقرا [["config.json"]] على طول:

~~~bash
cd /
node /app/rel.mjs
~~~

~~~text الناتج
Error: ENOENT: no such file or directory, open 'config.json'
~~~

دوّر في [[/config.json]] مش [[/app/config.json]]. ودي نفس مشكلة cron و pm2 و Docker: بيشغّلوا من فولدر تاني.

---

## ٢. ابني المسار من مكان الملف

~~~text paths.mjs
import path from "node:path";
import { readFile } from "node:fs/promises";

const configPath = path.join(import.meta.dirname, "config.json");
const config = JSON.parse(await readFile(configPath, "utf8"));
console.log(config.port);
~~~

- [[import path from "node:path"]] مكتبة المسارات كلها في متغير اسمه [[path]].
- [[import.meta]] object بيحطه Node في كل ES module فيه معلومات عن الملف نفسه. و [[import.meta.dirname]] الفولدر اللي فيه الملف (Node 20.11+)، و [[import.meta.filename]] الملف نفسه.
- [[path.join(a, b)]] بيلزق الأجزاء بالفاصل الصح للنظام.

جرّبنا نطبعهم:

~~~text الناتج
لينكس:   /app   /app/[eval1]
ويندوز:  C:\Users\ali\demo   C:\Users\ali\demo\[eval1]
~~~

([[[eval1]]] لأننا جرّبنا بـ [[node -e]]، فمفيش ملف حقيقي.) ولاحظ الفاصل: [[/]] على لينكس و [[\]] على ويندوز. عشان كده [[path.join]] أحسن من [[+ "/" +]].

ودلوقتي بالسكربت الصح، ومن [[/]] برضه، و config.json فيه [[{"port":4000}]]:

~~~text الناتج
4000
~~~

### ولو الملف CommonJS؟

في ملف [[.js]] عادي (CommonJS، اللي فيه [[require]]) الاسم [[__dirname]]. وفي ES module مش موجود:

~~~text الناتج لو كتبت __dirname في ملف .mjs
ReferenceError: __dirname is not defined in ES module scope
~~~

---

## ٣. دوال path الصغيرة

~~~text paths.mjs
console.log(path.basename("/srv/app/photo.final.png"));
console.log(path.extname("photo.final.png"));
console.log(path.parse("/srv/app/photo.png").name);
console.log(path.join("uploads", "../../etc/passwd"));
~~~

~~~text الناتج (لينكس)
photo.final.png
.png
photo
../etc/passwd
~~~

| الدالة | رجّعت | ليه |
|---|---|---|
| [[basename]] | [[photo.final.png]] | آخر جزء: اسم الملف من غير الفولدرات |
| [[extname]] | [[.png]] | الامتداد **الأخير** بس، مش [[.final.png]] |
| [[parse(...).name]] | [[photo]] | [[parse]] بيرجّع object، و [[name]] الاسم من غير امتداد |
| [[join("uploads", "../../etc/passwd")]] | [[../etc/passwd]] | [[..]] يعني «اطلع فولدر لفوق». أول [[..]] لغت uploads، والتانية فضلت |

و [[path.parse]] كامل بيرجّع ده:

~~~text الناتج
{ root: '/', dir: '/srv/app', base: 'photo.png', ext: '.png', name: 'photo' }
~~~

السطر الأخير هو الدرس: [[join]] **بيبسّط** [[..]] بس، مش بيمنعها. على ويندوز نفس النتيجة بالفاصل التاني: [[..\etc\passwd]].

---

## ٤. [[safeJoin]]: الحماية من path traversal

**path traversal** يعني اليوزر يبعت اسم ملف فيه [[../]] عشان يخرج بره الفولدر المسموح ويقرا أي ملف على السيرفر.

~~~text paths.mjs
function safeJoin(root, userPath) {
  root = path.resolve(root);
  const full = path.resolve(root, userPath);
  if (!full.startsWith(root + path.sep)) throw new Error("path traversal: " + userPath);
  return full;
}
~~~

سطر سطر:

1. [[root = path.resolve(root)]] حوّل الفولدر المسموح نفسه لمسار مطلق كامل. على لينكس [[/srv/uploads]] بيفضل زي ما هو، وعلى ويندوز بيبقى [[C:\srv\uploads]].
2. [[path.resolve(root, userPath)]] بيركّب ويطلّع مسار **مطلق** (من أول الديسك) بعد ما يبسّط [[..]]. ولو [[userPath]] نفسه مطلق ([[/etc/passwd]])، resolve بيبدأ من عنده ويرمي root خالص.
3. [[full.startsWith(root + path.sep)]] هل المسار الناتج بيبدأ بالفولدر المسموح **ومعاه الفاصل**؟ [[path.sep]] هو [[/]] على لينكس و [[\]] على ويندوز. و [[!]] قدامها يعني «لو لأ».
4. [[throw new Error(...)]] ارفض. وإلا [[return full]].

### ليه سطر ١ مهم؟ جرّبناه على ويندوز من غيره

~~~text الناتج على ويندوز من غير root = path.resolve(root)
deny path traversal: a/b.png
deny path traversal: ../../etc/passwd
...
~~~

كله اترفض، حتى الاسم السليم. لأن [[full]] بقى [[C:\srv\uploads\a\b.png]]، و [[root + path.sep]] كان [[/srv/uploads\]]، والنصين مش بيبدأوا ببعض. بعد السطر ده الاتنين بقوا بنفس الشكل.

### ليه [[+ path.sep]]؟

~~~text الناتج
path.resolve("/srv/uploads", "../uploads-old/x.png")  =  /srv/uploads-old/x.png
~~~

[[/srv/uploads-old/x.png]] بيبدأ بالنص [[/srv/uploads]]، بس هو فولدر تاني خالص. لما نقارن بـ [[/srv/uploads/]] (بالفاصل) بيترفض.

### الناتج على النظامين

~~~text لينكس
ok   /srv/uploads/a/b.png
deny path traversal: ../../etc/passwd
deny path traversal: /etc/passwd
deny path traversal: ../uploads-old/x.png
ok   /srv/uploads/c.png
~~~

~~~text ويندوز
ok   C:\srv\uploads\a\b.png
deny path traversal: ../../etc/passwd
deny path traversal: /etc/passwd
deny path traversal: ../uploads-old/x.png
ok   C:\srv\uploads\c.png
~~~

(دي من الحل اللي بيجرّب ٥ مدخلات. المثال نفسه بيقف عند [[../../etc/passwd]] لأن الـ error مش ممسوك.)

---

## ملخص

| الحاجة | بتعمل إيه |
|---|---|
| [[process.cwd()]] | الفولدر اللي اتشغّل منه node، وأي مسار نسبي بيتحسب منه |
| [[import.meta.dirname]] | فولدر الملف الحالي (ESM). وفي CommonJS [[__dirname]] |
| [[path.join]] | يلزق بالفاصل الصح ويبسّط [[..]]، مش بيحمي |
| [[path.resolve]] | يطلّع مسار مطلق، والجزء المطلق في النص يبدأ من جديد |
| [[path.sep]] | [[/]] أو [[\]] حسب النظام |

## الخلاصة

- ملف جنب السكربت: [[path.join(import.meta.dirname, "...")]]، مش اسم لوحده.
- كلام من اليوزر في مسار: resolve للاتنين، وقارن بـ [[root + path.sep]].
- والأحسن: متستخدمش اسم اليوزر خالص في المسار، خزّن باسم انت عامله.`,
          lines: [
            R`بيجيب مكتبة [[path]] المبنية في Node، ودي بتركّب وتفكّك مسارات الملفات صح على كل نظام: بتستخدم [[\]] على ويندوز و [[/]] على لينكس والماك. ده أأمن من إنك تلزق نصوص بـ [[+]] وتحط الفاصل بإيدك.`,
            R`بيجيب [[readFile]] من نسخة الملفات اللي بترجّع Promise، عشان نقرا ملف الـ config بـ [[await]].`,
            R`[[import.meta.dirname]] هو مسار الفولدر اللي فيه الملف ده نفسه (Node 20.11+)، و [[path.join]] بيضيف له [[config.json]] بالفاصل الصح. لو كتبت [[readFile("config.json")]] بس، المسار بيتحسب من الفولدر اللي انت شغّلت منه node، فلو شغّلته من فولدر تاني هيقولك [[ENOENT]].`,
            R`[[await readFile]] بيقرا الملف كنص ([[utf8]])، و [[JSON.parse]] بيحوّله object نقدر نقرا منه [[config.port]]. لو الملف فيه JSON بايظ السطر ده بيرمي [[SyntaxError]] وفيه مكان الغلطة.`,
            R`بيطبع قيمة [[port]] من الملف، فتتأكد إن الملف اتقري من المكان الصح حتى لو شغّلت السكربت من أي فولدر.`,
            R`[[basename]] بياخد آخر جزء في المسار بس: اسم الملف بامتداده [[photo.final.png]] من غير الفولدرات اللي قبله. مفيد لما تعرض اسم ملف لليوزر أو تحفظه بنفس اسمه.`,
            R`[[extname]] بيرجّع الامتداد من آخر نقطة: [[.png]] بالنقطة، مش [[.final.png]]. لو الاسم من غير نقطة بيرجّع نص فاضي، فمتعتمدش عليه لوحده عشان تعرف نوع الملف لأن أي حد يقدر يسمّي ملف [[virus.png]].`,
            R`[[parse]] بيفكّك المسار لـ object فيه [[dir]] و [[base]] و [[ext]] و [[name]]، و [[.name]] هو الاسم من غير امتداد: [[photo]]. مفيد لما تعمل ملف جديد بنفس الاسم وامتداد تاني (زي [[photo.webp]]).`,
            R`[[join]] بيبسّط الـ [[..]] (يرجع فولدر لورا) فالناتج [[../etc/passwd]] (على ويندوز [[..\etc\passwd]])، يعني برّه [[uploads]] خالص. ده بيثبت إن [[join]] مش بيحميك لو جزء من المسار جاي من اليوزر.`,
            R`دالة بتاخد الفولدر المسموح ([[root]]) ومسار جاي من اليوزر، وترجّع المسار الكامل بس لو فاضل جوه الفولدر ده.`,
            R`الفولدر المسموح نفسه يتحوّل لمسار مطلق: على ويندوز [[/srv/uploads]] بيبقى [[C:\srv\uploads]]. من غير السطر ده المقارنة اللي تحت بتقارن مسار مطلق بمسار مش مطلق، فبترفض كل حاجة على ويندوز.`,
            R`[[resolve(root, userPath)]] بيركّب المسار ويحسب كل الـ [[..]] ويطلّع مسار مطلق نهائي، فـ [[../../etc/passwd]] بيبقى [[/etc/passwd]] فعلًا. كده نقدر نقارن المكان الحقيقي اللي هنقرا منه.`,
            R`[[startsWith(root + path.sep)]] بيتأكد إن المسار الكامل بيبدأ بالفولدر المسموح وبعده فاصل. الفاصل مهم: من غيره [[/srv/uploads-old]] كان هيعدّي لأنه بيبدأ بـ [[/srv/uploads]]. لو برّه بنرمي error بدل ما نقرا ملف مش من حقه.`,
            R`لو عدّى الفحص، بنرجّع المسار المطلق الآمن، واللي بينادي الدالة يقرا أو يكتب فيه وهو مطمّن إنه جوه [[root]].`,
            R`قفلة [[safeJoin]].`,
            R`مسار عادي جوه الفولدر: بيرجّع [[/srv/uploads/a/b.png]] على لينكس، و [[C:\srv\uploads\a\b.png]] على ويندوز لأن [[resolve]] بيكمّل المسار بالـ drive الحالي.`,
            R`مسار بيحاول يطلع برّه بـ [[../..]]: الدالة بترمي [[Error: path traversal: ../../etc/passwd]] والبرنامج بيقف، وده المطلوب. في سيرفر حقيقي بتمسك الـ error ده وترجّع 400 بدل ما توقّع السيرفر.`,
          ],
          sol: R`من [[/]] السكربت بيطبع 4000، لأن [[configPath]] مبني من [[import.meta.dirname]]. لما تبدّله بـ [["config.json"]] بس بيقع بـ [[ENOENT: no such file or directory, open 'config.json']]، لأنه بيدوّر في [[/]] (الـ cwd). ودي بالظبط مشكلة cron و pm2.

[[safeJoin]] مع [["/etc/passwd"]] مرفوض: [[path.resolve]] بيبدأ من المسار المطلق ويطلّع [[/etc/passwd]]. و [["../uploads-old/x.png"]] مرفوض برضه، مع إن [[/srv/uploads-old/x.png]] بيبدأ بـ [[/srv/uploads]] كنص، لأننا بنقارن بـ [[/srv/uploads/]] بالفاصل. ولو شلت [[path.sep]] من المقارنة هتعدّي، ودا الغلط اللي عايزك تشوفه. أما [["a/../../uploads/c.png"]] فمسموح لأنه بعد التبسيط لسه جوه الفولدر.

على ويندوز نفس القرارات بالظبط، بس المسارات المسموحة بتطلع [[C:\srv\uploads\a\b.png]] و [[C:\srv\uploads\c.png]]. وده سبب سطر [[root = path.resolve(root)]]: من غيره [[root]] بيفضل [[/srv/uploads]] والمسار بيبقى [[C:\srv\...]]، فالمقارنة بتفشل وكل حاجة بتترفض حتى [["a/b.png"]] (جرّبناها على Node 24).`,
          solCode: R`import path from "node:path";

function safeJoin(root, userPath) {
  root = path.resolve(root);
  const full = path.resolve(root, userPath);
  if (!full.startsWith(root + path.sep)) throw new Error("path traversal: " + userPath);
  return full;
}

for (const input of ["a/b.png", "../../etc/passwd", "/etc/passwd", "../uploads-old/x.png", "a/../../uploads/c.png"]) {
  try {
    console.log("ok  ", safeJoin("/srv/uploads", input));
  } catch (err) {
    console.log("deny", err.message);
  }
}
// ok   /srv/uploads/a/b.png
// deny path traversal: ../../etc/passwd
// deny path traversal: /etc/passwd
// deny path traversal: ../uploads-old/x.png
// ok   /srv/uploads/c.png`
        },
        {
          cmd: "الفولدرات: mkdir و readdir و rm",
          title: "فولدرات جوه فولدرات من غير أخطاء",
          desc: R`[[mkdir(dir, { recursive: true })]] بيعمل الفولدر واللي قبله، ومبيزعلش لو موجود. و [[readdir]] مع [[recursive: true]] و [[withFileTypes: true]] بيلف على الشجرة كلها ويقولك ده ملف ولا فولدر. و [[rm]] مع [[recursive]] و [[force]] زي [[rm -rf]]. و [[glob]] من [[node:fs/promises]] بيدوّر بنمط زي [[**/*.csv]] من غير مكتبة.`,
          example: R`import { mkdir, readdir, stat, rm, writeFile, glob } from "node:fs/promises";

await mkdir("out/reports/2026", { recursive: true });
await writeFile("out/reports/2026/jan.csv", "id,total\n1,50\n");
await writeFile("out/notes.txt", "hi");

const entries = await readdir("out", { recursive: true, withFileTypes: true });
for (const e of entries) {
  if (e.isFile()) console.log("file", e.parentPath + "/" + e.name);
}

const info = await stat("out/notes.txt");
console.log(info.size, info.mtime instanceof Date);

for await (const f of glob("out/**/*.csv")) console.log("glob", f);

await rm("out", { recursive: true, force: true });
await rm("out", { recursive: true, force: true });
console.log("clean");`,
          try: R`شغّله مرتين ورا بعض: المفروض ميطلعش أي error. بعدين شيل [[recursive: true]] من [[mkdir]] وشغّل، وشيل [[force: true]] من الـ [[rm]] التاني وشغّل، وسجّل الـ [[code]] بتاع كل error.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[mkdir("x/y/z")]] من غير recursive والـ x مش موجود، و [[mkdir("x")]] مرتين، و [[rm("nothere")]]، و [[rm("x")]] على فولدر. اكتب الـ [[code]] لكل واحدة.`, done: R`[[ENOENT]] و [[EEXIST]] و [[ENOENT]] و [[ERR_FS_EISDIR]] (على Node 24 و 22).` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[mkdir(dir, { recursive: true })]] بترجّع إيه لما الفولدر موجود؟ ولما بتعمل فولدرات جديدة؟`, done: R`موجود: [[undefined]]. جديد: مسار **أول** فولدر اتعمل (على ويندوز بشكل [[\\?\C:\...]])، وده بيقولك هل عملت حاجة فعلًا.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[readdir("r", { recursive: true })]] على فولدر فيه ملفين وفولدرين متداخلين. كام اسم هيرجع؟ وشكل المسارات على ويندوز ولينكس؟`, done: R`٥ أسامي: الفولدرات والملفات مع بعض (عشان كده [[withFileTypes]] و [[isFile()]])، والمسارات [[a\2.md]] على ويندوز و [[a/2.md]] على لينكس.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[sizes.mjs <dir>]] بيلف على كل الملفات ويجمع الحجم بالامتداد، ويطبع جدول متترتب من الأكبر: [[.png 3 ملف 1.2 MB]].`, done: R`على فولدر مشروع حقيقي الأرقام طابقت [[du]] أو [[Get-ChildItem]] تقريبًا، والملفات اللي من غير امتداد ليها سطر [[(بدون)]].` },
            { lvl: 'تحدي', t: R`**محاكاة:** تنضيف لوجات قديمة: اعمل ٣ ملفات، وخلي واحد قديم ١٠ أيام بـ [[utimes]]، واكتب سكربت بيمسح اللي أقدم من ٧ أيام بـ [[stat().mtimeMs]]، ومعاه [[--dry-run]].`, done: R`[[--dry-run]] طبع [[1.md]] بس ومسحش حاجة، ومن غيره اتمسح [[1.md]] والباقي فضل.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** [[glob]] من [[node:fs/promises]]: من إمتى stable؟ وبيرجّع مسارات بـ [[\]] ولا [[/]] على ويندوز؟ جرّب [[for await (const f of glob("**/*.md"))]].`, done: R`[[typeof glob]] بـ [[function]] على 24 و 22، ولقيت من وثائق Node النسخة اللي بقى فيها stable، وجرّبت شكل المسارات على ويندوز بنفسك.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربتات التصدير والـ build والـ backup كلها بتعمل فولدرات وتلف على ملفات وتمسح. والنسخة «البسيطة» بتقع في أول مرة الفولدر مش موجود، أو تاني مرة لما يبقى موجود. الـ options دي بتخلي السكربت يتشغّل أي عدد مرات بنفس النتيجة (idempotent).`,
            how: R`[[mkdir]] من غير [[recursive]] بيقع بـ [[ENOENT]] لو الأب مش موجود وبـ [[EEXIST]] لو الفولدر موجود. مع [[recursive: true]] الاتنين مش مشكلة، زي [[mkdir -p]].

[[readdir]] لوحده بيرجّع أسامي بس في مستوى واحد. [[withFileTypes: true]] بيرجّع objects فيها [[isFile()]] و [[isDirectory()]] و [[name]] و [[parentPath]] (الفولدر اللي فيه). و [[recursive: true]] (من Node 20) بينزل في كل الفولدرات. والترتيب مش مضمون، فلو محتاجه رتّب بنفسك.

[[stat]] بيرجّع الحجم بالبايت ([[size]]) ووقت آخر تعديل ([[mtime]] كـ Date) و [[isDirectory()]].

[[glob]] async iterator فبتلف عليه بـ [[for await]]. كان experimental في أول Node 22، وبقى stable في نسخ 22 الحديثة و 24، فلو لقيت تحذير ExperimentalWarning حدّث Node أو استخدم مكتبة [[fast-glob]].

[[rm]] مع [[recursive: true]] بيمسح الفولدر باللي فيه، و [[force: true]] بيخليه ميقعش لو مش موجود. نفس خطورة [[rm -rf]]: لو المسار جاي من متغير فاضي أو غلط، بيمسح اللي مكتوب.`,
            when: "مجلد output قبل ما تكتب فيه، وتنضيف build أو ملفات مؤقتة، ولف على ملفات لتحويلها أو ضغطها أو رفعها.",
            mistakes: R`[[existsSync]] قبل [[mkdir]] بدل [[recursive]]: كود أطول وبرضه ممكن يقع لو حاجة تانية عملت الفولدر في النص (race). و [[rm]] بمسار مبني من متغير ممكن يبقى فاضي. واستخدام [[fs.rmdir]] القديم بـ recursive، وده deprecated لصالح [[rm]].`
          },
          teach: R`## السكربت بيعمل إيه؟

بيبني شجرة فولدرات صغيرة، ويحط فيها ملفين، ويلف عليها ويطبع الملفات، ويقرا معلومات ملف، ويدوّر بنمط، وفي الآخر يمسح كل حاجة. والمهم: لو شغّلته **مرتين ورا بعض** ميطلعش ولا error. ده اللي بيعمله كل option في المثال.

اتشغّل على ويندوز (Node 24) ولينكس ([[docker run --rm node:22-slim]]).

---

## ١. الـ import

~~~text dirs.mjs
import { mkdir, readdir, stat, rm, writeFile, glob } from "node:fs/promises";
~~~

٦ دوال من مكتبة الملفات: [[mkdir]] (make directory) و [[readdir]] (read directory) و [[stat]] (status: معلومات ملف) و [[rm]] (remove) و [[writeFile]] و [[glob]].

---

## ٢. [[mkdir]] بـ [[recursive: true]]

~~~text dirs.mjs
await mkdir("out/reports/2026", { recursive: true });
~~~

- التاني argument object فيه options. [[recursive: true]] معناها: اعمل كل فولدر ناقص في السكة ([[out]] ثم [[out/reports]] ثم [[out/reports/2026]])، ولو موجودين متزعلش. زي [[mkdir -p]] في لينكس.

من غيرها، الحل بيجرّب الحالتين:

~~~text الناتج
ENOENT
EEXIST
~~~

- [[ENOENT]]: [[mkdir("x/y/z")]] والأب [[x/y]] مش موجود.
- [[EEXIST]] (Error EXISTs): الفولدر موجود أصلًا.

---

## ٣. نكتب ملفين

~~~text dirs.mjs
await writeFile("out/reports/2026/jan.csv", "id,total\n1,50\n");
await writeFile("out/notes.txt", "hi");
~~~

ملف CSV جوه الشجرة (الـ [[\n]] سطر جديد، فالملف سطرين)، وملف في أول [[out]] فيه حرفين [[hi]].

---

## ٤. [[readdir]] على الشجرة كلها

~~~text dirs.mjs
const entries = await readdir("out", { recursive: true, withFileTypes: true });
for (const e of entries) {
  if (e.isFile()) console.log("file", e.parentPath + "/" + e.name);
}
~~~

### من غير options

[[readdir("out")]] لوحده بيرجّع أسامي بس، ومستوى واحد:

~~~text الناتج
[ 'notes.txt', 'reports' ]
~~~

مش عارف [[reports]] ده ملف ولا فولدر، ومش شايف اللي جواه.

### [[withFileTypes: true]]

بيرجّع object اسمه **Dirent** (directory entry) لكل عنصر بدل الاسم:

~~~text الناتج (لينكس)
Dirent { name: 'notes.txt', parentPath: 'out', path: 'out', [Symbol(type)]: 1 }
~~~

فيه [[name]] الاسم، و [[parentPath]] الفولدر اللي هو فيه، ودوال [[isFile()]] و [[isDirectory()]]. (خانة [[path]] القديمة اتشالت من العرض في Node 24 لأنها deprecated، استخدم [[parentPath]].)

### [[recursive: true]]

ينزل في كل الفولدرات اللي جوه (من Node 20).

### الـ loop

- [[for (const e of entries)]] لف على كل عنصر، واسمه [[e]] جوه الـ loop.
- [[if (e.isFile())]] الملفات بس، والفولدرات نتخطاها.
- [[e.parentPath + "/" + e.name]] المسار الكامل.

~~~text الناتج (لينكس)
file out/notes.txt
file out/reports/2026/jan.csv
~~~

~~~text الناتج (ويندوز)
file out/notes.txt
file out\reports\2026/jan.csv
~~~

على ويندوز [[parentPath]] جاي بـ [[\]] وإحنا لازقين [[/]] بإيدنا، فالمسار طلع مخلوط. بيشتغل (ويندوز بيقبل الاتنين)، بس لو هتعرضه أو تقارنه استخدم [[path.join(e.parentPath, e.name)]] من الدرس اللي فات. والترتيب مش مضمون: لو محتاجه رتّب بنفسك.

---

## ٥. [[stat]]: معلومات ملف

~~~text dirs.mjs
const info = await stat("out/notes.txt");
console.log(info.size, info.mtime instanceof Date);
~~~

~~~text الناتج
2 true
~~~

- [[info.size]] الحجم بالبايت: [[hi]] حرفين = ٢ بايت.
- [[info.mtime]] (modification time) وقت آخر تعديل. و [[instanceof Date]] بيسأل «هل ده object من نوع Date؟»، والإجابة [[true]]، فتقدر تعمل عليه أي حاجة بتاعة التواريخ.

---

## ٦. [[glob]]: دوّر بنمط

~~~text dirs.mjs
for await (const f of glob("out/**/*.csv")) console.log("glob", f);
~~~

- النمط [[out/**/*.csv]]: [[**]] أي عدد فولدرات (حتى صفر)، و [[*.csv]] أي ملف آخره .csv.
- [[glob]] بيرجّع النتايج واحدة واحدة (async iterator)، عشان كده [[for await]] مش [[for]] عادي.

~~~text الناتج
لينكس:   glob out/reports/2026/jan.csv
ويندوز:  glob out\reports\2026\jan.csv
~~~

glob بيرجّع بفاصل النظام.

---

## ٧. [[rm]] مرتين

~~~text dirs.mjs
await rm("out", { recursive: true, force: true });
await rm("out", { recursive: true, force: true });
console.log("clean");
~~~

- [[recursive: true]] امسح الفولدر باللي جواه. من غيرها [[rm]] مبيمسحش فولدر.
- [[force: true]] لو مش موجود متقعش. المرة التانية الفولدر مش موجود، و [[force]] هي اللي بتخليها تعدّي. من غيرها: [[ENOENT]] (التالت في ناتج الحل).

النسخة دي هي [[rm -rf]] بتاعة Node: بتمسح من غير ما تسأل، فاتأكد إن المسار مش جاي من متغير ممكن يبقى فاضي أو غلط.

---

## الناتج كامل (لينكس، وزيه في التشغيل التاني)

~~~text الناتج
file out/notes.txt
file out/reports/2026/jan.csv
2 true
glob out/reports/2026/jan.csv
clean
~~~

## ملخص الـ options

| الدالة | الـ option | من غيره |
|---|---|---|
| [[mkdir]] | [[recursive: true]] | [[ENOENT]] لو الأب ناقص، [[EEXIST]] لو موجود |
| [[readdir]] | [[withFileTypes: true]] | أسامي بس، متعرفش ملف ولا فولدر |
| [[readdir]] | [[recursive: true]] | مستوى واحد بس |
| [[rm]] | [[recursive: true]] | مبيمسحش فولدر |
| [[rm]] | [[force: true]] | [[ENOENT]] لو مش موجود |

## الخلاصة

- الـ options دي بتخلي السكربت **idempotent**: تشغّله أي عدد مرات، نفس النتيجة ومفيش error.
- مش محتاج [[existsSync]] قبل كل عملية.
- [[glob]] و [[for await]] للبحث بنمط من غير مكتبة.`,
          lines: [
            R`بيجيب من [[node:fs/promises]] كل اللي هنحتاجه: [[mkdir]] تعمل فولدر، و [[readdir]] تقرا محتواه، و [[stat]] معلومات ملف، و [[rm]] تمسح، و [[writeFile]] تكتب، و [[glob]] تدوّر بنمط (موجودة من Node 22). كلها بترجّع Promise فبنستخدمها بـ [[await]].`,
            R`[[recursive: true]] بيعمل [[out]] و [[reports]] و [[2026]] مرة واحدة لو مش موجودين، ومش بيرمي error لو الفولدر موجود أصلًا. من غيرها [[mkdir]] بتفشل بـ [[ENOENT]] لو [[out]] مش موجود، وبـ [[EEXIST]] لو الفولدر موجود.`,
            R`بيكتب ملف CSV صغير جوه آخر فولدر في الشجرة، عشان يبقى فيه ملف في العمق نشوفه في القراية. [[writeFile]] مش بتعمل فولدرات، فلو السطر اللي قبله مكانش موجود كانت هتفشل.`,
            R`بيكتب ملف [[notes.txt]] في أول مستوى جوه [[out]]، فيبقى عندنا ملفات في مستويات مختلفة نختبر بيها القراية المتداخلة.`,
            R`[[recursive: true]] بيقرا [[out]] وكل الفولدرات اللي جواه مش المستوى الأول بس، و [[withFileTypes: true]] بيرجّع objects بتعرف هي ملف ولا فولدر، بدل أسامي نصوص بس. من غير التانية كنت هتحتاج [[stat]] لكل اسم عشان تعرف نوعه.`,
            R`بيلف على كل عنصر رجع من [[readdir]]، ملفات وفولدرات مع بعض.`,
            R`[[isFile()]] بيسيب الفولدرات ويطبع الملفات بس، و [[parentPath]] الفولدر اللي فيه الملف، و [[name]] اسمه، فيطلع زي [[out/reports/2026/jan.csv]]. على ويندوز [[parentPath]] جاي بـ [[\]] فالمسار بيطلع مخلوط [[out\reports\2026/jan.csv]]، و [[path.join]] أحسن من [[+ "/"]].`,
            R`قفلة الـ [[for]].`,
            R`[[stat]] بيرجّع معلومات عن الملف من غير ما يقرا محتواه: الحجم، وتاريخ آخر تعديل، وهو ملف ولا فولدر. لو الملف مش موجود بيرمي [[ENOENT]].`,
            R`[[size]] الحجم بالبايت (هنا 2 لأن [[hi]] حرفين)، و [[mtime]] وقت آخر تعديل وهو object من نوع [[Date]]، فالـ [[instanceof]] بيطبع [[true]]. بتستخدمهم مثلًا عشان تعرف الملف اتغير من آخر مرة ولا لأ.`,
            R`[[glob]] بيدوّر بنمط: [[**]] أي عدد فولدرات، و [[*.csv]] أي ملف امتداده csv. بيرجّع النتايج واحدة واحدة (async iterator)، فلازم [[for await]] مش [[for]] العادية، ولو استخدمت العادية هيقولك إنه مش iterable.`,
            R`[[rm]] بـ [[recursive: true]] بيمسح الفولدر وكل اللي جواه، و [[force: true]] بيخليه ميرميش error لو الفولدر مش موجود. خلي بالك: مفيش سلة مهملات ولا سؤال تأكيد، فالمسار لازم يكون متأكد منه.`,
            R`نفس الأمر تاني والفولدر اتمسح خلاص: بفضل [[force: true]] مبيحصلش error. من غيرها كان هيرمي [[ENOENT]]، ودي فايدة [[force]] في سكربتات التنضيف اللي بتتشغل أكتر من مرة.`,
            R`بيطبع [[clean]] في الآخر، فلو شفتها تعرف إن كل الخطوات اللي فوق عدّت من غير error.`,
          ],
          sol: R`الناتج في المرتين:

[[file out/notes.txt]] و [[file out/reports/2026/jan.csv]] (الترتيب ممكن يختلف)، وبعدين [[2 true]] (الملف ٢ بايت)، و [[glob out/reports/2026/jan.csv]]، و [[clean]].

من غير [[recursive]] في [[mkdir]]: [[ENOENT]] لأن [[out]] و [[out/reports]] مش موجودين. ولو عملتهم بإيدك وشغّلت تاني: [[EEXIST]]. ومن غير [[force]] في الـ rm التاني: [[ENOENT]] لأن الفولدر اتمسح في السطر اللي قبله.

الغلط الشائع إنك تحل ده بـ [[if (!existsSync(...))]] قبل كل عملية. الـ options أقصر وأصح.`,
          solCode: R`import { mkdir, rm } from "node:fs/promises";

for (const fn of [
  () => mkdir("x/y/z"),
  () => mkdir("x/y/z", { recursive: true }).then(() => mkdir("x/y/z")),
  () => rm("nope", { recursive: true }),
]) {
  await fn().catch((err) => console.log(err.code));
}
await rm("x", { recursive: true, force: true });
// ENOENT
// EEXIST
// ENOENT`
        },
        {
          cmd: "fs.watch",
          title: "اعمل حاجة لما ملف يتغير",
          desc: R`[[watch]] من [[node:fs/promises]] بيرجّع async iterator: كل ما ملف في الفولدر يتعمل أو يتعدل أو يتمسح بيدّيك event. [[recursive: true]] بيراقب الفولدرات اللي جوه (شغال على لينكس من Node 20)، و [[signal]] من AbortController بيوقف المراقبة.

الأحداث مش نضيفة: الحفظ الواحد ممكن يطلّع أكتر من event، والنوع [[rename]] أو [[change]] بس. فبتعمل debounce وتعيد الشغل مرة واحدة.`,
          example: R`import { watch } from "node:fs/promises";

const ac = new AbortController();
setTimeout(() => ac.abort(), 60_000);

try {
  for await (const event of watch("content", { recursive: true, signal: ac.signal })) {
    console.log(event.eventType, event.filename);
  }
} catch (err) {
  if (err.name !== "AbortError") throw err;
}
console.log("stopped watching");`,
          try: R`اعمل فولدر [[content]] وشغّل السكربت، ومن ترمنال تاني اعمل ملف، وعدّله، وغيّر اسمه بـ [[mv]]، واحفظ ملف من VS Code. عدّ الأحداث في كل حالة. وبعدين اكتب نسخة بتعمل [[rebuild()]] مرة واحدة بعد ما التعديلات تهدى ٢٠٠ms، وبتتجاهل أي ملف مش [[.md]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** بتراقب فولدر وكتبت فيه ملف جديد بـ [[writeFile]]، وبعدين كتبت فيه تاني. كام حدث في كل مرة؟`, done: R`ملف جديد: [[rename:a.md]] و [[change:a.md]]. كتابة تانية: [[change]] مرتين (ويندوز ولينكس). عشان كده لازم debounce.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** غيّرت اسم [[a.md]] لـ [[b.md]] وانت بتراقب. الأحداث هتبقى إيه؟`, done: R`ويندوز: [[rename:a.md]] و [[rename:b.md]]. لينكس: [[rename:b.md]] و [[rename:a.md]] و [[change:b.md]]. الترتيب والعدد بيختلفوا، فاعتمد على إنك تقرا الحالة من الديسك مش على نوع الحدث.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[debounce(fn, 200)]] وحوّل المراقب بحيث [[rebuild()]] تتنادى مرة واحدة بعد ما الأحداث تهدى، ومعاها أسامي الملفات اللي اتغيّرت (في [[Set]]).`, done: R`حفظ من VS Code (حدثين) طبع [[rebuild: a.md]] مرة واحدة، و ٥ ملفات اتعملوا مع بعض طبعوا rebuild واحد فيه الخمسة.` },
            { lvl: 'تحدي', t: R`**محاكاة:** شغّل نفس المراقب جوه [[docker run -v]] على فولدر من ويندوز، وعدّل ملف من ويندوز. وبعدين جرّب [[fs.watchFile(f, { interval: 500 }, ...)]] على نفس الملف.`, done: R`[[fs.watch]] مطلّعش ولا حدث، و [[watchFile]] (polling) لقط التعديل بعد نص ثانية تقريبًا. ده الحل لما الأحداث مش بتوصل، والتمن CPU أكتر.` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه [[event.filename]] ممكن يبقى [[null]] أو اسم ملف مؤقت زي [[a.md~]] أو [[.a.md.swp]]؟ واكتب الفلتر اللي بتحطه قبل ما تبني.`, done: R`كتبت إن المحررات بتكتب في ملف مؤقت وبعدين rename، وإن بعض الأنظمة مبتبعتش الاسم، والفلتر بيرفض [[null]] وأي حاجة مش [[.md]] وأي اسم بيبدأ بنقطة أو بينتهي بـ [[~]].` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت بيبني صفحات من ملفات Markdown، أو بيعيد توليد types لما schema تتغير، أو بيعالج أي ملف يتحط في فولدر inbox. محتاج تعرف إن ملف اتغير من غير ما تفحص الفولدر كل ثانية.`,
            how: R`[[watch]] بيستخدم نظام التنبيهات بتاع الـ OS (inotify على لينكس، FSEvents على ماك)، فمش بيستهلك CPU وهو مستني. كل event فيه [[eventType]] ([[rename]] لما ملف يتعمل أو يتمسح أو اسمه يتغير، و [[change]] لما محتواه يتغير) و [[filename]] نسبة للفولدر اللي بتراقبه، وممكن يبقى null في حالات نادرة.

المحررات بتحفظ بطرق مختلفة: بعضها يكتب ملف مؤقت ويعمل rename، فبتشوف rename بدل change، وأحيانًا event مرتين. عشان كده متعتمدش على نوع الحدث: اعتبر أي event «حاجة اتغيرت، راجع». والـ debounce (clearTimeout ثم setTimeout) بيجمع الأحداث اللي ورا بعض في شغلة واحدة.

[[signal]] بيخلي [[ac.abort()]] يوقف الـ loop برمي [[AbortError]]، واللي بنمسكه ونكمّل. من غير signal الـ loop مبيخلصش والعملية فاضلة شغالة، ودا المطلوب في watcher بيشتغل طول الوقت.

جوه Docker على ويندوز أو WSL مع bind mount الأحداث ممكن متوصلش خالص (نفس مشكلة nodemon في درس [[node --watch --env-file]]). ولمشروع كبير أو محتاج دقة على كل الأنظمة، مكتبة [[chokidar]] بتعالج الحالات دي. ولو عايز تعيد تشغيل السيرفر نفسه مع كل تعديل، ده [[node --watch]] مش fs.watch.`,
            when: "أدوات تطوير صغيرة: rebuild أو regenerate أو copy لما ملف يتغير. مش لمعالجة ملفات في الإنتاج بالآلاف (استخدم queue).",
            mistakes: R`تعمل الشغل التقيل مع كل event فيتنفّذ ٣ مرات لكل حفظ. وتعتمد على [[eventType === "change"]] فتفوّت المحررات اللي بتعمل rename. وتنسى إن [[filename]] نسبي للفولدر مش مسار كامل.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيقعد يراقب فولدر [[content]] واللي جواه، وكل ما ملف يتعمل أو يتعدل أو يتمسح يطبع سطر فيه نوع الحدث واسم الملف. وبعد دقيقة بيوقف المراقبة لوحده ويطبع [[stopped watching]].

للتجربة شغّلناه بمهلة ٣.٥ ثانية بدل دقيقة، ومعاه سكربت bash بيعمل تعديلات بفاصل ٠.٤ ثانية. على ويندوز (Node 24، Git Bash) وعلى لينكس ([[docker run --rm node:22-slim]]).

---

## ١. الـ import و [[AbortController]]

~~~text watch.mjs
import { watch } from "node:fs/promises";

const ac = new AbortController();
setTimeout(() => ac.abort(), 60_000);
~~~

- [[watch]] من النسخة الـ promises، ودي بترجّع الأحداث واحد واحد.
- [[AbortController]] أداة مبنية (نفس اللي في المتصفح مع fetch) وظيفتها **إلغاء** عملية شغالة. فيها حاجتين: [[ac.signal]] بتديها للعملية، و [[ac.abort()]] بتضغط بيها «إلغاء».
- [[setTimeout(fn, 60_000)]] شغّل الدالة بعد ٦٠ ألف ميلي ثانية = دقيقة. و [[_]] في الرقم للقراية بس ([[60_000]] هو [[60000]]).

---

## ٢. الـ loop

~~~text watch.mjs
try {
  for await (const event of watch("content", { recursive: true, signal: ac.signal })) {
    console.log(event.eventType, event.filename);
  }
} catch (err) {
  if (err.name !== "AbortError") throw err;
}
console.log("stopped watching");
~~~

من جوه لبرة:

1. [[watch("content", {...})]] راقب فولدر content. و [[recursive: true]] والفولدرات اللي جواه كمان. و [[signal: ac.signal]] اربط المراقبة بالـ controller.
2. [[for await (const event of ...)]] استنى أول حدث، نفّذ الـ body، واستنى اللي بعده... للأبد، لحد ما يحصل abort.
3. كل [[event]] فيه [[eventType]] (يا [[rename]] يا [[change]] بس) و [[filename]] (اسم الملف **نسبةً لـ content**، مش مسار كامل).
4. لما [[ac.abort()]] يتنادى، الـ loop بيرمي error اسمه [[AbortError]]. الـ catch بيقول: لو هو ده، تمام، كمّل. و [[!==]] يعني «لا يساوي».
5. بعد الـ try/catch: [[stopped watching]].

---

## ٣. الأحداث الحقيقية: ويندوز ولينكس مش زي بعض

| اللي عملناه | ويندوز | لينكس (Docker) |
|---|---|---|
| [[echo a > content/a.md]] (ملف جديد) | [[rename a.md]] ثم [[change a.md]] | [[rename a.md]] |
| [[echo b >> content/a.md]] (إضافة) | [[change a.md]] | [[change a.md]] |
| [[mv content/a.md content/b.md]] | [[rename a.md]] و [[rename b.md]] و [[change b.md]] | [[rename b.md]] و [[rename a.md]] و [[change b.md]] |
| [[mkdir content/sub]] وجواه ملف على طول | [[rename sub]] و [[rename sub\c.md]] و [[change sub\c.md]] و [[change sub]] | [[rename sub]] بس |
| [[rm content/b.md]] | [[rename b.md]] | [[rename b.md]] |

وفي الحالتين آخر سطر [[stopped watching]] بعد المهلة.

نقرا الجدول:

- [[rename]] مش معناها «اتغيّر اسمه» بس: معناها إن الملف **ظهر أو اختفى** (اتعمل، اتمسح، اتنقل). و [[change]] المحتوى اتغير.
- عدد الأحداث مختلف بين الأنظمة لنفس الفعل، فمتعتمدش على النوع ولا العدد. اعتبر أي حدث «حاجة اتغيرت، راجع».
- على ويندوز [[filename]] للملف اللي جوه فولدر فرعي جه [[sub\c.md]] بالفاصل بتاع ويندوز.
- على لينكس الملف اللي اتعمل جوه [[sub]] **فوراً** بعد ما الفولدر اتعمل مظهرش: Node لسه مكانش بدأ يراقب الفولدر الجديد. ودي من الحالات اللي مكتبة زي [[chokidar]] بتعالجها.

---

## ٤. الحل: debounce

~~~text sol.mjs
let timer;
function rebuild() {
  console.log("rebuild at", new Date().toISOString().slice(11, 19));
}

for await (const { filename } of watch("content", { recursive: true })) {
  if (!filename || !filename.endsWith(".md")) continue;
  clearTimeout(timer);
  timer = setTimeout(rebuild, 200);
}
~~~

- [[const { filename }]] بدل [[event]]: بناخد خانة filename بس من الـ object (اسمها destructuring).
- [[!filename ||]] لو filename فاضي (null، بيحصل نادرًا) أو ...، و [[!filename.endsWith(".md")]] مش ملف markdown، يبقى [[continue]]: اتخطى للحدث اللي بعده.
- [[clearTimeout(timer)]] الغي الموعد القديم لو موجود.
- [[timer = setTimeout(rebuild, 200)]] واعمل موعد جديد بعد ٢٠٠ms.

النتيجة: ٥ أحداث ورا بعض كل واحد بيلغي اللي قبله، فـ rebuild بيشتغل **مرة واحدة** بعد ما الدنيا تهدى ٢٠٠ms.

جرّبناه على ويندوز: ٥ إضافات ورا بعض في [[a.md]]، وملف [[tmp.swp]]، وبعد ثانية إضافة كمان:

~~~text الناتج
rebuild at 12:54:25
rebuild at 12:54:26
~~~

مرتين بس: مرة للخمسة، ومرة للأخيرة. و [[tmp.swp]] اتجاهل. والوقت: [[toISOString()]] بيطلّع [[2026-10-06T12:54:27.779Z]]، و [[.slice(11, 19)]] بياخد من الحرف ١١ لـ ١٩ = [[12:54:27]] (بتوقيت UTC، عشان كده الـ [[Z]]).

---

## ملخص

| الجزء | دوره |
|---|---|
| [[watch(dir, { recursive })]] | يرجّع الأحداث واحد واحد |
| [[for await]] | يستنى كل حدث |
| [[signal]] و [[ac.abort()]] | يوقف المراقبة برمي [[AbortError]] |
| [[eventType]] | [[rename]] (ظهر أو اختفى) أو [[change]] (المحتوى) |
| debounce | [[clearTimeout]] ثم [[setTimeout]]، فالشغل يحصل مرة |

## الخلاصة

- الأحداث بتختلف بين ويندوز ولينكس والمحررات. متبنيش منطق على نوعها أو عددها.
- دايمًا debounce قبل الشغل التقيل.
- لإعادة تشغيل سيرفر مع كل تعديل: [[node --watch]]، مش fs.watch.`,
          lines: [
            R`بيجيب [[watch]] من نسخة الـ Promise، ودي بترجّع async iterator: بتلف عليه بـ [[for await]] وكل لفة حدث تغيير جديد، بدل الـ callbacks في [[fs.watch]] القديمة.`,
            R`[[AbortController]] أداة مبنية لإلغاء العمليات الطويلة: بنبعت [[signal]] بتاعه لـ [[watch]]، ولما ننادي [[abort()]] المراقبة بتقف. من غيره الـ loop مش هتخلص أبدًا والبرنامج يفضل شغال.`,
            R`بعد 60 ثانية ([[60_000]]، والـ [[_]] بس عشان الرقم يتقري) بننادي [[abort()]] فالمراقبة تقف. في برنامج حقيقي بتناديها لما توصل إشارة إغلاق زي SIGINT بدل وقت ثابت.`,
            R`[[try]] لأن [[abort()]] بيخلّي الـ loop ترمي error اسمه [[AbortError]]، ومحتاجين نمسكه عشان البرنامج ميقعش.`,
            R`[[recursive: true]] بيراقب [[content]] وكل الفولدرات اللي جواه، و [[signal: ac.signal]] بيربط المراقبة بالـ controller. الـ [[for await]] بتستنى لحد ما يحصل تغيير، وكل تغيير بيدخل كـ [[event]].`,
            R`[[eventType]] نوعه: [[rename]] (ملف اتعمل أو اتمسح أو اتغير اسمه) أو [[change]] (المحتوى اتغير)، و [[filename]] الاسم نسبةً لـ [[content]]. خلي بالك: حفظ واحد في محرر ممكن يطلّع أكتر من حدث، فلو هتعمل حاجة تقيلة استنى شوية (debounce).`,
            R`قفلة الـ [[for await]].`,
            R`لما [[abort()]] يتنادى، الـ loop بترمي error وبنوصل هنا.`,
            R`[[AbortError]] هو اللي احنا عاملينه بإيدنا، فمتوقع ونتجاهله. أي error تاني (زي إن الفولدر [[content]] مش موجود فـ [[ENOENT]]) بنرميه تاني عشان يبان.`,
            R`قفلة الـ [[catch]].`,
            R`بيتطبع بعد ما المراقبة تقف بالـ abort، فتتأكد إن البرنامج كمّل بعد الـ loop بدل ما يقع.`,
          ],
          sol: R`لما تعمل ملف بـ [[echo a > content/a.md]] هتشوف [[rename a.md]] (وأحيانًا [[change a.md]] وراه). التعديل بـ [[>>]]: [[change a.md]]. و [[mv content/a.md content/b.md]]: [[rename a.md]] و [[rename b.md]]. والحفظ من VS Code ممكن يطلّع حدث أو اتنين حسب الإعدادات. العدد بيختلف بين الأنظمة والنسخ، ودي النقطة.

في الحل: أي حدث لملف [[.md]] بيلغي الـ timer القديم ويبدأ واحد جديد، فخمس تعديلات ورا بعض بتطلّع [[rebuild at ...]] مرة واحدة. والـ [[tmp.swp]] بيتجاهل. الغلط الشائع: تحط [[rebuild()]] جوه الـ loop مباشرة فيشتغل مع كل حدث.`,
          solCode: R`import { watch } from "node:fs/promises";

let timer;
function rebuild() {
  console.log("rebuild at", new Date().toISOString().slice(11, 19));
}

for await (const { filename } of watch("content", { recursive: true })) {
  if (!filename || !filename.endsWith(".md")) continue;
  clearTimeout(timer);
  timer = setTimeout(rebuild, 200);
}`
        },
        {
          cmd: "process.argv و parseArgs",
          title: "arguments سكربت الـ CLI من غير مكتبة",
          desc: R`[[process.argv]] array: أول عنصر مسار node، والتاني مسار السكربت، والباقي اللي اليوزر كتبه، وكله نصوص. للـ flags زي [[--out file]] و [[-v]]، [[parseArgs]] من [[node:util]] (stable من Node 20) بيعمل الشغل من غير commander.

وكمان في [[process]]: [[process.env]] متغيرات البيئة (درس [[.env و متغيرات البيئة]])، و [[process.cwd()]] الفولدر الحالي، و [[process.pid]] رقم العملية.`,
          example: R`import { parseArgs } from "node:util";

console.log(process.argv.slice(2));

const { values, positionals } = parseArgs({
  options: {
    out: { type: "string", short: "o", default: "report.csv" },
    verbose: { type: "boolean", short: "v" },
    limit: { type: "string" },
  },
  allowPositionals: true,
});

const limit = Number(values.limit ?? 100);
if (!Number.isInteger(limit)) {
  console.error("--limit must be a number");
  process.exit(2);
}
console.log({ values, positionals, limit });
console.log(process.env.NODE_ENV ?? "development", process.cwd(), process.pid > 0);`,
          try: R`احفظه كـ [[report.mjs]] وشغّله بـ [[node report.mjs orders.json -v --out=x.csv --limit 5]]، وبعدين بـ [[--limit abc]]، وبعدين بـ [[--colour]]، وبعدين [[node report.mjs a -- -v]]. واطبع [[echo $?]] بعد كل واحدة. وبعدين حوّل الـ error بتاع option غلط لرسالة usage واضحة بدل stack trace، وضيف [[-h]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[parseArgs]] فيه [[--out]] و [[-v]] و [[--limit]]. إيه اللي هيحصل مع [[--colour]]؟ ومع [[--limit]] من غير قيمة؟`, done: R`[[ERR_PARSE_ARGS_UNKNOWN_OPTION]] و [[Unknown option '--colour']]، و [[ERR_PARSE_ARGS_INVALID_OPTION_VALUE]] و [[Option '--limit <value>' argument missing]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[node report.mjs --limit -5]] بيقع. اقرا الرسالة واعرف إزاي تبعت رقم سالب.`, done: R`الرسالة [[Option '--limit' argument is ambiguous]] ومعاها «To specify an option argument starting with a dash use '--limit=-XYZ'»، و [[--limit=-5]] رجّع [[limit: "-5"]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[-vvv]] و [[--verbose=yes]] و [[--no-verbose]] و [[a -- -v]]. إيه اللي هيرجع في كل واحدة؟`, done: R`[[-vvv]] = [[verbose: true]] (مش عدّاد)، و [[--verbose=yes]] = خطأ [[does not take an argument]]، و [[--no-verbose]] = خطأ unknown إلا لو [[allowNegative: true]] فيبقى [[false]]، و [[-- -v]] = [[-v]] بقت positional.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[--tag a --tag b]] لازم يرجع array. زوّد [[multiple: true]] واطبع [[values.tag]]، وبعدين خلي [[--limit]] رقم صحيح بين 1 و 1000 وإلا usage و exit 2.`, done: R`[[values.tag]] = [[["a", "b"]]]، و [[--limit 0]] و [[--limit abc]] و [[--limit 5.5]] كلهم بيطبعوا usage و exit 2، و [[--limit 50]] بيعدّي.` },
            { lvl: 'تحدي', t: R`**refactor:** حوّل أي error من [[parseArgs]] (اللي [[code]] بتاعه بيبدأ بـ [[ERR_PARSE_ARGS]]) لرسالة سطر واحد + usage + exit 2، وأي error تاني يفضل stack trace و exit 1.`, done: R`[[--colour]] بيطبع «option مش معروف: --colour» والـ usage و exit 2 من غير stack trace، وخطأ برمجي جوه السكربت لسه بيطبع stack و exit 1.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** [[tokens: true]] في parseArgs بيرجّع إيه؟ استخدمه عشان تعرف الـ option اتكتب طويل ([[--verbose]]) ولا قصير ([[-v]]).`, done: R`[[tokens]] array فيه [[{ kind: "option", name, rawName, index }]]، و [[rawName]] بيفرّق [[-v]] عن [[--verbose]]، وطبعت الاتنين.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربتات الـ seed والتصدير والـ migration محتاجة parameters. قراية [[process.argv[2]]] بالترتيب بتنفع لـ argument واحد، وبعدها بتبقى هشة: اليوزر يكتب الـ flags بترتيب تاني أو [[--out=x]] بدل [[--out x]] فالسكربت يفهم غلط.`,
            how: R`[[process.argv.slice(2)]] بيشيل مسار node والسكربت ويسيب اللي اليوزر كتبه. الشيل هو اللي بيقسّم على المسافات وبيشيل علامات التنصيص قبل ما Node يشوف حاجة.

[[parseArgs]] بياخد وصف الـ options: [[type]] يا [[string]] يا [[boolean]]، و [[short]] الحرف المختصر، و [[default]]. وبيفهم [[--out x.csv]] و [[--out=x.csv]] و [[-o x.csv]] و [[-v]]. و [[allowPositionals]] بيسمح بـ arguments من غير اسم (زي اسم الملف) وبترجع في [[positionals]]. وأي حاجة بعد [[--]] بتتعامل كـ positional حتى لو بتبدأ بـ [[-]].

من غير ما تقوله، [[strict]] شغال: option مش معروف أو string من غير قيمة بيرمي [[ERR_PARSE_ARGS_UNKNOWN_OPTION]] أو شبهه. ودا كويس (typo زي [[--colour]] مبيعدّيش بصمت)، بس امسكه واطبع usage.

القيم كلها نصوص: [[type: "number"]] مش موجود، فبتحوّل بـ [[Number()]] وتتحقق بنفسك. و exit code 2 هو العرف لـ «استخدام غلط».

[[values]] object من غير prototype (بيتطبع Object: null prototype)، عادي تقرا منه زي أي object.`,
            when: "أي سكربت فيه أكتر من argument أو flag. لو محتاج subcommands وhelp أوتوماتيك ومكمّلات، commander أو yargs.",
            mistakes: R`[[if (process.argv[2] === "--verbose")]] فالترتيب يبقى إجباري. ونسيان إن [[--limit 5]] بيرجع [["5"]] نص فالمقارنة [[limit > 10]] تشتغل بالصدفة. وتسيب الـ error بتاع parseArgs يطلع stack trace لليوزر.`
          },
          teach: R`## السكربت بيعمل إيه؟

سكربت CLI بيقرا اللي اليوزر كتبه بعد اسمه في الترمنال: اسم ملف، و [[--out]] لملف الناتج، و [[-v]] للتفاصيل، و [[--limit]] رقم. بيطبع الكلام الخام الأول، وبعدين اللي فهمه، وبيرفض لو [[--limit]] مش رقم.

اتشغّل على لينكس ([[docker run --rm node:22-slim]]) وعلى ويندوز في PowerShell 7 و Windows PowerShell 5.1.

---

## ١. [[process.argv]]: الكلام الخام

[[argv]] اختصار **argument vector**، يعني قايمة الـ arguments. جرّبنا ملف سطر واحد [[console.log(process.argv)]]:

~~~bash
node argv.mjs orders.json -v "two words"
~~~

~~~text الناتج (لينكس)
[ '/usr/local/bin/node', '/app/argv.mjs', 'orders.json', '-v', 'two words' ]
~~~

~~~text الناتج (ويندوز)
[ 'C:\\Program Files\\nodejs\\node.exe', 'C:\\Users\\ali\\args\\argv.mjs', 'orders.json', '-v' ]
~~~

- أول عنصر مسار node نفسه، والتاني مسار السكربت. الاتنين ملهمش لازمة غالبًا.
- [['two words']] عنصر **واحد**: الشيل هو اللي بيقسّم على المسافات وبيشيل علامات التنصيص، قبل ما Node يشوف حاجة.
- كله نصوص.

~~~text report.mjs
console.log(process.argv.slice(2));
~~~

[[.slice(2)]] بياخد من العنصر رقم ٢ لحد الآخر (العد من صفر)، يعني اللي اليوزر كتبه بس.

---

## ٢. [[parseArgs]]: افهم الـ flags

~~~text report.mjs
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  options: {
    out: { type: "string", short: "o", default: "report.csv" },
    verbose: { type: "boolean", short: "v" },
    limit: { type: "string" },
  },
  allowPositionals: true,
});
~~~

### [[options]]: وصف كل flag

| الخانة | معناها | مثال |
|---|---|---|
| المفتاح ([[out]]) | اسم الـ flag الطويل | [[--out]] |
| [[type: "string"]] | لازم بعده قيمة | [[--out x.csv]] أو [[--out=x.csv]] |
| [[type: "boolean"]] | موجود = [[true]]، ملوش قيمة | [[--verbose]] |
| [[short: "o"]] | حرف مختصر بشرطة واحدة | [[-o x.csv]] |
| [[default]] | القيمة لو اليوزر مكتبهوش | [[report.csv]] |

مفيش [[type: "number"]]: النوعين بس string و boolean.

### [[allowPositionals: true]]

**positional** = argument من غير اسم، بيتعرف بمكانه (زي [[orders.json]]). من غير الخانة دي، أي كلمة من غير [[--]] بترمي error.

### [[const { values, positionals } = ...]]

parseArgs بيرجّع object فيه خانتين، والأقواس دي بتطلّع كل خانة في متغير بنفس اسمها (destructuring).

---

## ٣. اتحقق من الرقم بنفسك

~~~text report.mjs
const limit = Number(values.limit ?? 100);
if (!Number.isInteger(limit)) {
  console.error("--limit must be a number");
  process.exit(2);
}
~~~

- [[values.limit ?? 100]] لو مش مكتوب ([[undefined]]) خد 100.
- [[Number(...)]] حوّل النص لرقم. [[Number("5")]] = 5، و [[Number("abc")]] = [[NaN]] (Not a Number).
- [[Number.isInteger]] هل رقم صحيح؟ [[NaN]] لأ، و [[2.5]] لأ.
- [[console.error]] بيكتب على **stderr** (قناة الأخطاء) مش stdout، فلو حد بيعمل [[> out.txt]] الرسالة متدخلش في الملف.
- [[process.exit(2)]] اخرج فورًا بـ code 2، وده العرف لـ «استخدام غلط».

---

## ٤. السطرين الأخيرين

~~~text report.mjs
console.log({ values, positionals, limit });
console.log(process.env.NODE_ENV ?? "development", process.cwd(), process.pid > 0);
~~~

[[{ values, positionals, limit }]] اختصار لـ [[{ values: values, ... }]]. و [[process.env.NODE_ENV]] متغير بيئة، و [[process.cwd()]] الفولدر الحالي، و [[process.pid]] رقم العملية (أكبر من صفر دايمًا، فبيطبع [[true]]).

---

## ٥. التجارب كلها (لينكس)

### التشغيل العادي

~~~bash
node report.mjs orders.json -v --out=x.csv --limit 5
~~~

~~~text الناتج
[ 'orders.json', '-v', '--out=x.csv', '--limit', '5' ]
{
  values: [Object: null prototype] { verbose: true, out: 'x.csv', limit: '5' },
  positionals: [ 'orders.json' ],
  limit: 5
}
development /app true
~~~

- [[limit: '5']] جوه values **نص** (بين [['']])، و [[limit: 5]] بره رقم بعد [[Number()]].
- [[[Object: null prototype]]] object من غير الدوال الموروثة اللي أي object عادي بياخدها. بتقرا منه عادي.
- [[development]] لأن NODE_ENV مش متعرّف. وبـ [[NODE_ENV=production node report.mjs]] طلعت [[production]].

### رقم غلط

~~~bash
node report.mjs --limit abc; echo "exit $?"
~~~

~~~text الناتج
[ '--limit', 'abc' ]
--limit must be a number
exit 2
~~~

[[$?]] في bash = exit code آخر أمر. و [[--limit 2.5]] نفس النتيجة.

### flag مش معروف

~~~bash
node report.mjs --colour; echo "exit $?"
~~~

~~~text الناتج
TypeError [ERR_PARSE_ARGS_UNKNOWN_OPTION]: Unknown option '--colour'. To specify a positional argument starting with a '-', place it at the end of the command after '--', as in '-- "--colour"
    at checkOptionUsage (node:internal/util/parse_args/parse_args:102:13)
    ...
exit 1
~~~

parseArgs بيشتغل **strict** من غير ما تقوله: typo مبيعدّيش بصمت. بس الـ stack trace ده مش لليوزر، والحل بيمسكه ويطبع usage. و [[--out]] من غير قيمة نفس الفكرة بـ [[ERR_PARSE_ARGS_INVALID_OPTION_VALUE]]: [[Option '-o, --out <value>' argument missing]].

### [[--]]

~~~bash
node report.mjs a -- -v
~~~

~~~text الناتج
{
  values: [Object: null prototype] { out: 'report.csv' },
  positionals: [ 'a', '-v' ],
  limit: 100
}
~~~

أي حاجة بعد [[--]] positional حتى لو بتبدأ بشرطة، فـ [[-v]] بقى اسم مش flag. و [[out]] جه من الـ default.

### على ويندوز

نفس النتايج، والفرق إن exit code بيتقرا بـ [[$LASTEXITCODE]] في PowerShell بدل [[$?]] (اللي في PowerShell معناها نجح ولا لأ، true أو false):

~~~powershell
node report.mjs --limit abc; "exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7 و 5.1)
[ '--limit', 'abc' ]
--limit must be a number
exit: 2
~~~

وتعريف المتغير في PowerShell بيبقى [[$env:NODE_ENV="production"; node report.mjs]] (وطبع [[production]] برضه)، بس خلي بالك إنه بيفضل متعرّف في الترمنال ده لحد ما تقفله، مش للأمر ده بس زي bash.

---

## ٦. الحل: usage بدل stack trace

الحل بيحط parseArgs جوه [[try]]، وفي الـ [[catch]] يطبع [[err.message]] والـ usage ويخرج بـ 2. وزوّد flag [[help]] بـ [[short: "h"]]. جرّبناه على لينكس:

| الأمر | الناتج | exit |
|---|---|---|
| [[node sol.mjs --colour]] | سطر [[Unknown option '--colour'...]] ثم [[Usage: report ...]] | 2 |
| [[node sol.mjs -h]] | [[Usage: report [--out file] [--limit n] [-v] <input.json>]] | 0 |
| [[node sol.mjs]] (من غير ملف) | الـ usage | 2 |
| [[node sol.mjs in.json -v]] | [[{ input: 'in.json', verbose: true, out: 'report.csv' }]] | 0 |

## الخلاصة

- [[process.argv.slice(2)]] = اللي اليوزر كتبه، نصوص بس.
- [[parseArgs]] بيفهم [[--x v]] و [[--x=v]] و [[-x v]] بأي ترتيب، وبيرفض المجهول.
- الأرقام حوّلها واتحقق منها بنفسك، واخرج بـ 2 لو الاستخدام غلط.`,
          lines: [
            R`بيجيب [[parseArgs]] من [[node:util]] المبنية (Node 18.3+)، ودي بتحلّل الـ arguments زي [[--out file.csv]] و [[-v]] من غير مكتبة زي yargs أو commander.`,
            R`[[process.argv]] array فيها كل اللي في سطر الأمر: أول عنصر مسار node، والتاني مسار السكربت، وبعدهم اللي اليوزر كتبه. [[slice(2)]] بيشيل أول اتنين، فتشوف اللي اليوزر كتبه بس، زي [[data.csv]] و [[-v]].`,
            R`بننادي [[parseArgs]] ونفكّ الناتج لاتنين: [[values]] فيها الـ options اللي اتفهمت ([[--out]] وأخواتها)، و [[positionals]] الكلام اللي من غير اسم (زي [[data.csv]]). من غير ما تدّيها [[args]] بتقرا [[process.argv]] لوحدها.`,
            R`[[options]] بتعرّف كل option مسموح بيه ونوعه. أي option مش متعرّف هنا (زي [[--nope]]) بيوقع البرنامج بـ [[ERR_PARSE_ARGS_UNKNOWN_OPTION]]، وده بيمنع غلطة كتابة إنها تعدّي في صمت.`,
            R`[[out]] نوعه [[string]] يعني لازم بعده قيمة ([[--out x.csv]] أو [[--out=x.csv]])، و [[short: "o"]] بيسمح بـ [[-o x.csv]]، و [[default]] القيمة لو اليوزر مكتبهوش.`,
            R`[[boolean]] معناها flag من غير قيمة: لو موجود [[values.verbose]] بتبقى [[true]]، ولو مش موجود بتبقى [[undefined]] (مش [[false]] إلا لو حطيت [[default: false]]). و [[-v]] اختصاره.`,
            R`[[limit]] نوعه [[string]] لأن [[parseArgs]] مفيهاش نوع number: [[--limit 5]] بيوصل النص [[5]] مش الرقم، فلازم تحوّله بنفسك تحت.`,
            R`قفلة [[options]].`,
            R`[[allowPositionals]] بيسمح بكلام من غير [[--]] قبله (زي اسم الملف). من غيرها أي كلمة زي [[data.csv]] بتوقع البرنامج بـ [[ERR_PARSE_ARGS_UNEXPECTED_POSITIONAL]].`,
            R`قفلة نداء [[parseArgs]].`,
            R`[[Number]] بيحوّل النص لرقم، و [[?? 100]] بتحط 100 لو اليوزر مكتبش [[--limit]]. لو كتب كلام زي [[abc]] الناتج بيبقى [[NaN]] والسطر اللي بعده بيمسكه.`,
            R`[[Number.isInteger]] بيرجّع [[false]] لـ [[NaN]] وللكسور زي [[5.5]]، فبنرفض أي حاجة مش رقم صحيح قبل ما نستخدمها.`,
            R`[[console.error]] بيكتب على stderr مش stdout، فالرسالة تبان في الترمنال حتى لو اليوزر حوّل الناتج لملف بـ [[>]]، ومش بتخلط الداتا. والرسالة بتقول بالظبط الغلطة فين.`,
            R`بيخرج فورًا بـ exit code 2، وده المتعارف عليه في أدوات يونكس لـ «اتكتبت غلط» (و 1 لـ «حصل فشل وانا شغال»). السكربت أو الـ CI اللي بينادي الأداة يقدر يفرق بين الحالتين.`,
            R`قفلة الـ [[if]].`,
            R`بيطبع اللي اتفهم عشان تشوف بعينك: مثلًا [[data.csv -v --limit 5]] بيطلّع [[values]] فيها [[verbose: true]] و [[limit: '5']] نص، و [[positionals]] فيها [[data.csv]]، و [[limit]] بعد التحويل رقم 5.`,
            R`حاجات تانية من [[process]]: [[process.env.NODE_ENV]] متغير البيئة ([[development]] لو مش متحدد)، و [[process.cwd()]] الفولدر اللي اتشغّل منه الأمر (مش فولدر السكربت)، و [[process.pid]] رقم العملية عند نظام التشغيل.`,
          ],
          sol: R`الأول: [[values]] فيها [[verbose: true, out: 'x.csv', limit: '5']] (لاحظ [['5']] نص)، و [[positionals]] فيها [['orders.json']]، و [[limit: 5]]، و exit 0.

[[--limit abc]]: [[--limit must be a number]] و exit 2. [[--colour]]: stack trace فيه [[ERR_PARSE_ARGS_UNKNOWN_OPTION]] و exit 1، ودا اللي هتصلّحه. [[a -- -v]]: [[verbose]] مش موجودة، و [[positionals]] فيها [['a', '-v']] لأن اللي بعد [[--]] مش flags. وكمان [[out: 'report.csv']] من الـ default.

بعد الحل: [[--colour]] بيطبع سطر السبب والـ usage ويخرج بـ 2، و [[-h]] بيطبع usage ويخرج بـ 0، ومن غير ملف بيخرج بـ 2.`,
          solCode: R`import { parseArgs } from "node:util";

const usage = "Usage: report [--out file] [--limit n] [-v] <input.json>";
let args;
try {
  args = parseArgs({
    options: {
      out: { type: "string", short: "o", default: "report.csv" },
      verbose: { type: "boolean", short: "v" },
      limit: { type: "string" },
      help: { type: "boolean", short: "h" },
    },
    allowPositionals: true,
  });
} catch (err) {
  console.error(err.message + "\n" + usage);
  process.exit(2);
}

const { values, positionals } = args;
if (values.help) {
  console.log(usage);
  process.exit(0);
}
if (positionals.length !== 1) {
  console.error(usage);
  process.exit(2);
}
console.log({ input: positionals[0], ...values });`
        },
        {
          cmd: "exit codes و process.exitCode",
          title: "السكربت فشل، والـ CI فاكره نجح",
          desc: R`الـ exit code هو الطريقة الوحيدة اللي CI أو bash أو Docker يعرفوا بيها إن سكربتك فشل: 0 نجاح، وأي رقم تاني فشل. Node بيخرج بـ 1 لوحده لو فيه exception أو promise اترفض من غير catch.

وللخروج بفشل بنفسك: [[process.exitCode = 1]] أحسن من [[process.exit(1)]] في آخر السكربت. الأولانية بتسيب اللي فاضل يخلص (اللوج يتكتب، الاتصالات تتقفل) وتخرج بالرقم ده. التانية بتقفل فورًا، وممكن تقطع output لسه مكتبش.`,
          example: R`const failed = ["a.csv"];
if (failed.length) {
  console.error($__bt$__{failed.length} file(s) failed$__bt);
  process.exitCode = 1;
}
setTimeout(() => console.log("cleanup still runs"), 100);
process.on("exit", (code) => console.log("exit with", code));`,
          try: R`شغّله وبعدين [[echo $?]]. وبعدين قارن الأمرين دول: [[node -e 'process.stdout.write("x".repeat(5e6)); process.exit(0)' | wc -c]] ونفس الأمر بـ [[process.exitCode = 0]] بدل [[process.exit(0)]]. وجرّب [[node -e 'throw new Error("x")'; echo $?]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الـ exit code لـ [[throw new Error()]] و [[Promise.reject()]] من غير catch، و [[process.exitCode = 5; throw new Error()]].`, done: R`1 و 1 و 1: الـ exception بيكسب على [[exitCode]] اللي اتحط قبله.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[process.exit(300)]] و [[process.exit(-1)]]: الشيل هيشوف كام على لينكس وكام على ويندوز؟`, done: R`لينكس: 44 و 255 (الرقم بيتقص لـ 8 bit: 300 − 256 = 44). ويندوز: 300 و 4294967295. خلّي أكوادك من 0 لـ 125 عشان تبقى نفس الحاجة في كل مكان.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** جوه [[process.on("exit")]] فيه [[setTimeout(() => console.log("never"), 0)]] و [[console.log("sync ok")]]. إيه اللي هيتطبع؟`, done: R`[[sync ok]] بس: الـ timer عمره ما بيشتغل جوه exit. أي تنضيف async (قفل DB، رفع لوج) مكانه قبل الخروج مش في exit.` },
            { lvl: 'تحدي', t: R`**ابني:** [[main()]] بالشكل ده: [[main().catch(err => { console.error(err.message); process.exitCode = err.exitCode ?? 1; })]]، ومعاه [[class UsageError extends Error]] بـ [[exitCode = 2]]. جرّب خطأ عادي وخطأ usage.`, done: R`الخطأ العادي exit 1 والـ usage exit 2، والرسالة سطر واحد مش stack trace، وأي [[setTimeout]] للتنضيف لسه بيتنفّذ.` },
            { lvl: 'تحدي', t: R`**اشرحها:** exit code 137 في Docker و 143 و 130 و 13 في Node: كل واحد معناه إيه وبتعمل إيه لما تشوفه؟`, done: R`137 = SIGKILL (غالبًا الذاكرة خلصت أو [[docker stop]] عدّى مهلته)، و 143 = SIGTERM اتقفل بيه، و 130 = Ctrl+C، و 13 = top-level await مخلصش، ولكل واحد الخطوة الجاية.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت migration أو import فشل في نص الشغل وطبع error، بس خرج بـ 0، فالـ pipeline كمّل على deploy. أو سكربت بيطبع JSON كبير لـ [[jq]] والناتج بيوصل ناقص من غير سبب واضح. الاتنين مشاكل exit.`,
            how: R`الأرقام المعروفة: 0 نجاح. 1 فشل عام (وده اللي Node بيستخدمه مع uncaught exception و unhandled rejection). 2 عرف لـ «استخدام غلط». 13 في Node معناه top-level await مخلصش (promise محدش هيحلّه). و [[128 + رقم الإشارة]] لو العملية اتقتلت بإشارة: 130 من Ctrl+C (SIGINT)، و 143 من SIGTERM، و 137 من SIGKILL (وغالبًا OOM killer في Docker).

[[process.exit(n)]] بيوقف العملية حالًا: timers و I/O لسه مخلصوش بيتلغوا. والأخطر: لو stdout رايح لـ pipe أو ملف، الكتابة فيه async، فـ [[process.exit]] ممكن يقطعها. في التجربة اللي تحت على لينكس الـ output بيوصل حاجة زي 65536 بايت بس من ٥ مليون (الرقم بيتغير من تشغيل للتاني). وعلى ويندوز الكتابة في الـ pipe sync، فوصل الـ ٥ مليون كاملين في تجربتنا.

[[process.exitCode = 1]] بيسجّل الرقم بس، والعملية بتخلص طبيعي لما مفيش شغل فاضل، وبتخرج بيه. ولو حصل error بعدها، الـ error بيكسب.

[[process.on("exit")]] بيتنادى قبل الخروج بالـ code، بس جواه sync بس: أي await أو setTimeout مش هيتنفّذ.`,
            when: "أي سكربت في CI أو cron أو Docker: exitCode عند الفشل. process.exit للخروج الفوري الحقيقي (usage غلط في الأول، أو مهلة إغلاق خلصت).",
            mistakes: R`[[catch (err) { console.error(err) }]] في آخر السكربت من غير exitCode، فالـ error يتطبع والـ CI يعدّي. و [[process.exit(0)]] في آخر سكربت بيطبع كتير لـ pipe فالناتج يتقطع. و async في [[on("exit")]].

سؤال انترفيو: «exit code 137 معناه إيه؟»: 128 + 9، العملية اتقتلت بـ SIGKILL، وفي Docker ده غالبًا الذاكرة خلصت.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيمثّل سكربت معالجة ملفات خلص وفيه ملف فشل. بيطبع السبب، ويسجّل إن السكربت **فشل** (exit code 1)، بس من غير ما يقفل فورًا: فيه شغل تنضيف لسه هيتنفّذ بعد ١٠٠ms، وفي الآخر خالص بيطبع الـ code اللي هيخرج بيه.

اتشغّل على لينكس ([[docker run --rm node:22-slim]]) وعلى ويندوز في PowerShell 7.

---

## الأول: يعني إيه exit code؟

كل برنامج لما يخلص بيسيب **رقم** للي شغّله. [[0]] = نجح، وأي رقم تاني = فشل. ده الشيء الوحيد اللي CI و bash و Docker بيبصوا عليه؛ مش بيقروا الكلام اللي اتطبع.

| الرقم | معناه |
|---|---|
| [[0]] | نجاح |
| [[1]] | فشل عام. Node بيخرج بيه لو فيه exception أو promise اترفض من غير catch |
| [[2]] | عرف لـ «استخدام غلط» (arguments غلط) |
| [[13]] | Node: top-level await مخلصش أبدًا |
| [[130]] / [[143]] / [[137]] | اتقفل بإشارة: 128 + رقمها (SIGINT=2، SIGTERM=15، SIGKILL=9) |

---

## ١. الكود سطر سطر

~~~text fail.mjs
const failed = ["a.csv"];
if (failed.length) {
  console.error($__bt$__{failed.length} file(s) failed$__bt);
  process.exitCode = 1;
}
setTimeout(() => console.log("cleanup still runs"), 100);
process.on("exit", (code) => console.log("exit with", code));
~~~

- [[const failed = ["a.csv"]]] array فيه ملف واحد فشل (في الحقيقة هيتملى من الشغل).
- [[if (failed.length)]] [[length]] عدد العناصر = 1، وأي رقم غير صفر بيتحسب true.
- [[console.error(...)]] اطبع على stderr. والنص template literal: [[$__{failed.length}]] بيتحط مكانه 1.
- [[process.exitCode = 1]] **سجّل** إن الخروج هيبقى بـ 1. مش بيقفل حاجة: السكربت بيكمّل عادي.
- [[setTimeout(..., 100)]] شغل لسه فاضل بعد ١٠٠ms (زي كتابة لوج أو قفل اتصال بالقاعدة).
- [[process.on("exit", (code) => ...)]] اسمع الحدث [[exit]]: Node بيناديه قبل ما يخرج خالص، ومعاه الـ code.

### نشغّل

~~~bash
node fail.mjs; echo "exit $?"
~~~

~~~text الناتج
1 file(s) failed
cleanup still runs
exit with 1
exit 1
~~~

الترتيب: الرسالة، وبعد ١٠٠ms التنضيف، وبعدين Node لقى مفيش شغل فاضل فخرج، ونادى [[exit]] بـ 1. وآخر سطر من [[echo $?]] (bash): 1.

### على ويندوز

~~~powershell
node fail.mjs; "LASTEXITCODE=$LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7)
1 file(s) failed
cleanup still runs
exit with 1
LASTEXITCODE=1
~~~

---

## ٢. ولو استخدمنا [[process.exit(1)]]؟

نفس الملف بـ [[process.exit(1);]] مكان [[process.exitCode = 1;]]:

~~~text الناتج
1 file(s) failed
exit 1
~~~

لا [[cleanup still runs]] ولا [[exit with 1]]. [[process.exit]] بيقفل **حالًا**: الـ timer اتلغى. وسطر [[process.on("exit")]] نفسه متنفّذش أصلًا، لأن الخروج حصل قبل ما نوصله.

---

## ٣. الـ output اللي بيتقطع

~~~bash
node -e 'process.stdout.write("x".repeat(5e6)); process.exit(0)' | wc -c
node -e 'process.stdout.write("x".repeat(5e6)); process.exitCode = 0' | wc -c
~~~

- [[node -e '...']] شغّل الكود المكتوب على طول من غير ملف.
- [[process.stdout.write]] اكتب على stdout، و [["x".repeat(5e6)]] حرف x متكرر ٥ مليون مرة ([[5e6]] = 5 × 10⁶).
- [[| wc -c]] ابعت الناتج لـ [[wc]] (word count) و [[-c]] عدّ البايتات.

~~~text الناتج (لينكس، ٥ مرات بـ process.exit)
81920
65536
81920
65536
81920
~~~

~~~text الناتج (لينكس، بـ process.exitCode)
5000000
~~~

لما stdout رايح لـ **pipe** على لينكس، الكتابة async: Node بيبعت حتة، ويستنى الطرف التاني يقرا، ويبعت اللي بعدها. [[process.exit]] قفل في النص، فوصل ٦٤ أو ٨٠ كيلو بس، ورقم مختلف كل مرة. و [[exitCode]] سابه يخلص فوصل كله.

وعلى ويندوز (Git Bash) نفس السطر بـ [[process.exit]] وصل [[5000000]] كاملين ٣ مرات: الكتابة في الـ pipe هناك sync. يعني الغلطة دي مش هتظهر عندك وهتظهر على السيرفر.

---

## ٤. Node بيخرج بإيه لوحده؟

~~~bash
node -e 'throw new Error("x")' 2>/dev/null; echo $?
node -e 'Promise.reject(new Error("r"))' 2>/dev/null; echo $?
~~~

~~~text الناتج
1
1
~~~

[[2>/dev/null]] بيرمي الـ stderr (رسالة الـ error) عشان نشوف الرقم بس. exception أو promise مرفوض من غير catch = 1.

وملف [[.mjs]] فيه [[await new Promise(() => {})]] (promise عمره ما هيخلص):

~~~text الناتج
Warning: Detected unsettled top-level await at file:///app/tla.mjs:1
13
~~~

---

## ملخص

| الطريقة | بتعمل إيه | الشغل اللي فاضل |
|---|---|---|
| [[process.exitCode = 1]] | تسجّل الرقم بس | بيخلص، وبعدين الخروج |
| [[process.exit(1)]] | تقفل حالًا | بيتلغى، والـ output ممكن يتقطع |
| [[process.on("exit")]] | آخر حاجة قبل الخروج | جواه كود sync بس |

## الخلاصة

- الـ CI بيعرف إنك فشلت من الرقم، مش من الكلام. اطبع السبب **و** حط [[exitCode]].
- في آخر سكربت: [[exitCode]]. و [[process.exit]] للخروج الفوري المقصود (usage غلط في الأول، أو مهلة خلصت).
- على ويندوز الرقم في [[$LASTEXITCODE]]، وعلى لينكس [[$?]].`,
          lines: [
            R`ليستة بأسامي الملفات اللي فشلت، هنا ملف واحد عشان نجرّب حالة الفشل. في سكربت حقيقي بتتملا وانت بتلف على الملفات.`,
            R`لو الليستة فيها أي حاجة ([[length]] أكبر من صفر بيتحسب [[true]])، يبقى لازم نبلّغ بالفشل.`,
            R`بيطبع على stderr عدد الملفات اللي فشلت، فاللي شغّل الأداة يشوف السبب. الـ [[$__{failed.length}]] جوه backticks بيحط الرقم جوه النص.`,
            R`[[process.exitCode = 1]] بيسجّل إن البرنامج هيخرج بفشل لما يخلص لوحده، من غير ما يقفله دلوقتي. كده أي شغل فاضل (كتابة لوج، قفل اتصال) بيكمّل، والـ CI أو الشيل يشوف 1 في الآخر ويعرف إن فيه مشكلة.`,
            R`قفلة الـ [[if]].`,
            R`timer بيطبع بعد 100ms. بيتنفّذ لأننا استخدمنا [[exitCode]]: لو كنا عملنا [[process.exit(1)]] فوق، البرنامج كان هيقفل فورًا والسطر ده مكانش اتطبع أبدًا، وأي كتابة في ملف كانت هتتقطع.`,
            R`الحدث [[exit]] بيتنادى آخر حاجة قبل ما العملية تقفل، ومعاه الـ code النهائي، فهنا بيطبع [[exit with 1]]. جوه الـ handler ده كود متزامن بس: أي [[await]] أو timer جواه مش هيستنى.`,
          ],
          sol: R`الناتج: [[1 file(s) failed]] ثم [[cleanup still runs]] ثم [[exit with 1]]، و [[echo $?]] بيطبع 1. لو كنت كتبت [[process.exit(1)]] بدل exitCode، سطر الـ cleanup مكانش هيتطبع.

المقارنة: بـ [[process.exit(0)]] الـ [[wc -c]] بيطلّع 65536 (أو رقم تاني أقل من ٥ مليون حسب الجهاز)، وبـ [[process.exitCode = 0]] بيطلّع 5000000 كاملين. و [[throw]] بيطلّع 1.

الغلط الشائع إنك تفتكر [[console.log]] sync دايمًا: على الترمنال أيوه، بس لما الـ output رايح لـ pipe ممكن يبقى async على لينكس.`,
          solCode: R`node -e 'process.stdout.write("x".repeat(5e6)); process.exit(0)' | wc -c
# 65536
node -e 'process.stdout.write("x".repeat(5e6)); process.exitCode = 0' | wc -c
# 5000000
node -e 'throw new Error("x")' 2>/dev/null; echo $?
# 1`
        },
        {
          cmd: "SIGINT و SIGTERM",
          title: "Ctrl+C وإشارة الإغلاق في سكربت شغال",
          desc: R`Ctrl+C بيبعت [[SIGINT]]، و Docker و pm2 و systemd و Kubernetes بيبعتوا [[SIGTERM]] لما عايزين يقفلوا العملية. من غير معالج Node بيقفل فورًا، والشغلة اللي في النص بتتقطع. [[process.on("SIGTERM", fn)]] بيخليك تخلص الشغلة الحالية الأول.

الدرس ده عن الفكرة في أي سكربت أو worker. تطبيقها على سيرفر HTTP ([[server.close()]] و unhandled rejections) في درس [[الإغلاق النضيف]] في المستوى ٣.`,
          example: R`let stopping = false;

async function shutdown(signal) {
  if (stopping) {
    console.log("forced exit");
    process.exit(1);
  }
  stopping = true;
  console.log($__bt$__{signal}: finishing current job...$__bt);
  setTimeout(() => process.exit(1), 10_000).unref();
  await new Promise((r) => setTimeout(r, 500));
  console.log("done, bye");
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

console.log("pid", process.pid);
setInterval(() => { if (!stopping) console.log("working..."); }, 300);`,
          try: R`شغّله واضغط Ctrl+C مرة واحدة، وبعدين شغّله واضغطها مرتين بسرعة. ومن ترمنال تاني: [[kill -TERM <pid>]] ثم [[kill -9 <pid>]]. وبعد كل مرة [[echo $?]].`,
          practice: [
            { lvl: 'سريع', t: R`**محاكاة:** [[docker run -d node:22-slim node -e "setInterval(()=>{},1000)"]] وبعدين [[docker stop]] وقيس الوقت والـ exit code. وبعدين نفس الحاجة بـ [[--init]].`, done: R`من غير [[--init]]: الـ stop خد 11 ثانية و exit 137 (Node كـ PID 1 من غير معالج مبيقفلش بـ SIGTERM، فـ Docker استنى ١٠ ثواني وقتله). مع [[--init]]: صفر ثانية و exit 143.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس الـ container بس الكود فيه [[process.on("SIGTERM", () => { console.log("got SIGTERM"); process.exit(0) })]]. الوقت والـ code واللوج؟`, done: R`صفر ثانية و exit 0 و [[docker logs]] فيه [[got SIGTERM]]. يعني المعالج لوحده كفاية حتى من غير [[--init]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** على ويندوز، [[child.kill("SIGTERM")]] لـ child فيه [[process.on("SIGTERM")]]. المعالج هيشتغل؟ وعلى لينكس؟`, done: R`ويندوز: لأ، الـ child اتقفل فورًا ([[code=null signal=SIGTERM]] ومفيش «handler ran»). لينكس: المعالج اشتغل و [[code=0]]. يعني الإغلاق النضيف بـ SIGTERM بيتجرّب على لينكس أو Docker.` },
            { lvl: 'تحدي', t: R`**ابني:** worker بياخد jobs من array كل 300ms. أول SIGINT: يبطّل ياخد جديد ويخلص اللي في إيده ويخرج بـ 0. تاني SIGINT: يخرج فورًا بـ 1. ومهلة ٥ ثواني لو الـ job علّق.`, done: R`Ctrl+C مرة: «finishing job 7» وبعدها «bye» و exit 0. مرتين بسرعة: «forced» و exit 1. وjob بيعلّق: بعد ٥ ثواني «timeout» و exit 1.` },
            { lvl: 'تحدي', t: R`**محاكاة:** container بـ [[npm start]] (السكربت [[node server.js]] والسيرفر فيه معالج SIGTERM بيطبع «node got SIGTERM»). اعمل [[docker stop]] وبص على الوقت والـ exit code واللوج.`, done: R`على node:22-slim (npm 10.9.9): الـ stop خد ثانية، و exit 1، واللوج فيه [[npm error signal SIGTERM]] و [[npm error command sh -c node server.js]]، و «node got SIGTERM» **مااتطبعش**: الإغلاق النضيف ضاع. الحل [[CMD ["node", "server.js"] ]] في الـ Dockerfile.` },
          ],
          flag: "script",
          deep: {
            why: R`worker بيعالج طابور، أو سكربت import بيكتب في القاعدة: لو اتقفل في النص بيسيب صف نصه متسجّل، أو job اتاخدت ومخلصتش. ومع كل deploy بيحصل ده لو العملية مش بتسمع SIGTERM.`,
            how: R`الإشارة رسالة من النظام للعملية. أشهرها: [[SIGINT]] (رقم 2) من Ctrl+C. [[SIGTERM]] (15) «اقفل بأدب»، ودي الافتراضية بتاعة [[kill]] و [[docker stop]]. [[SIGKILL]] (9) قفل إجباري من الكيرنل، ومفيش عملية تقدر تمسكه أو تتجاهله.

أول ما تعمل [[process.on("SIGINT")]] Node بيبطّل يقفل لوحده مع الإشارة دي: انت مسؤول تخرج. عشان كده لازم [[process.exit]] في الآخر.

الـ pattern: flag [[stopping]] يوقف أخد شغل جديد، وتستنى الشغلة الحالية تخلص، وتخرج بـ 0. ومهلة ([[setTimeout]] بـ [[unref]]) تخرج بـ 1 لو الشغلة علّقت، لأن Docker هيبعت SIGKILL بعد ١٠ ثواني بأي حال. وإشارة تانية وانت بتقفل معناها «اليوزر مستعجل»، فبتخرج فورًا.

من غير معالج، Node بيقفل بـ exit code 130 مع SIGINT و 143 مع SIGTERM (128 + رقم الإشارة). ومع SIGKILL دايمًا 137.

في Docker: لو الـ CMD بتاعك [[npm start]] أو shell script، الإشارة ممكن تروح لـ npm أو sh مش لـ node. ولو node هو PID 1 من غير init، بيتعامل مع الإشارات بشكل مختلف. التفاصيل في «تاب Docker»، والخلاصة: الـ CMD بصيغة الـ array اللي بتشغّل node مباشرة، مع [[--init]] أو tini. وعلى ويندوز SIGTERM مش مدعوم زي لينكس، و SIGINT بس اللي بيشتغل من الترمنال.`,
            when: "أي عملية طويلة: سيرفر، worker، consumer لطابور، سكربت import. السكربت اللي بيخلص في ثانية مش محتاج.",
            mistakes: R`تمسك SIGINT وتنسى [[process.exit]] فـ Ctrl+C يبطّل يشتغل. ومفيش مهلة فالإغلاق يعلّق لحد SIGKILL. وتحاول تمسك SIGKILL. و async شغل جوه [[process.on("exit")]] بدل معالج الإشارة.

سؤال انترفيو: «graceful shutdown إزاي؟»: وقّف استقبال شغل جديد، خلّص الجاري بمهلة، اقفل الاتصالات، اخرج بالـ code الصح.`
          },
          teach: R`## السكربت بيعمل إيه؟

worker بيطبع [[working...]] كل ٣٠٠ms للأبد. لما يجيله أمر قفل (Ctrl+C أو [[kill]] أو [[docker stop]])، مش بيموت على طول: بيبطّل ياخد شغل جديد، ويستنى الشغلة الحالية تخلص (هنا نص ثانية)، ويخرج بـ 0. ولو جاله أمر قفل تاني وهو بيقفل، بيخرج فورًا.

اتجرّب على لينكس ([[docker run --rm node:22-slim]]): شغّلنا الـ worker في الخلفية وبعتناله إشارات بـ [[kill]]. ويندوز مختلف، وده في الآخر.

---

## الأول: يعني إيه إشارة (signal)؟

رسالة صغيرة من نظام التشغيل للعملية، ليها اسم ورقم:

| الإشارة | رقمها | مين بيبعتها | العملية تقدر تمسكها؟ |
|---|---|---|---|
| [[SIGINT]] | 2 | Ctrl+C في الترمنال (INT = interrupt) | أيوه |
| [[SIGTERM]] | 15 | [[kill]] و [[docker stop]] و systemd و pm2 (TERM = terminate) | أيوه |
| [[SIGKILL]] | 9 | [[kill -9]]، والـ OOM killer لما الذاكرة تخلص | **لأ**، الكيرنل بيقتلها |

(الأرقام من [[kill -l 2 15 9]] اللي طبعت [[INT]] و [[TERM]] و [[KILL]].)

---

## ١. الـ flag والمعالج

~~~text worker.mjs
let stopping = false;

async function shutdown(signal) {
  if (stopping) {
    console.log("forced exit");
    process.exit(1);
  }
  stopping = true;
~~~

- [[let stopping = false]] متغير (let مش const لأنه هيتغير) بيقول «هل بدأنا نقفل؟».
- [[async function shutdown(signal)]] الدالة اللي هتتنادى مع الإشارة، و Node بيديها اسم الإشارة ([["SIGINT"]] أو [["SIGTERM"]]). و [[async]] عشان نقدر نستخدم [[await]] جواها.
- لو [[stopping]] already true، يبقى دي **تاني** إشارة: اليوزر مستعجل، [[process.exit(1)]] فورًا.
- غير كده: [[stopping = true]] وكمّل.

## ٢. المهلة والانتظار

~~~text worker.mjs
  console.log($__bt$__{signal}: finishing current job...$__bt);
  setTimeout(() => process.exit(1), 10_000).unref();
  await new Promise((r) => setTimeout(r, 500));
  console.log("done, bye");
  process.exit(0);
}
~~~

- السطر الأول بيطبع اسم الإشارة جوه template literal.
- [[setTimeout(() => process.exit(1), 10_000)]] **مهلة**: لو الشغلة علّقت ١٠ ثواني، اخرج بفشل. ليه ١٠؟ لأن [[docker stop]] بيستنى ١٠ ثواني افتراضيًا وبعدين بيبعت SIGKILL.
- [[.unref()]] بيقول لـ Node: «التايمر ده ميمنعكش تخرج». من غيره، العملية هتفضل عايشة لحد ما الـ ١٠ ثواني يخلصوا حتى لو الشغل خلص.
- [[await new Promise((r) => setTimeout(r, 500))]] استنى نص ثانية. دي محاكاة للشغلة الحالية: promise بيتحل ([[r]] = resolve) بعد ٥٠٠ms.
- [[process.exit(0)]] خلصنا بنجاح. **لازم** هنا: أول ما بتسمع للإشارة Node بيبطّل يقفل لوحده، والـ [[setInterval]] اللي تحت عمره ما هيخلص.

## ٣. التسجيل والشغل

~~~text worker.mjs
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

console.log("pid", process.pid);
setInterval(() => { if (!stopping) console.log("working..."); }, 300);
~~~

- [[process.on("SIGINT", shutdown)]] لما SIGINT توصل، نادي shutdown. ونفس الدالة لـ SIGTERM.
- [[process.pid]] رقم العملية (process id)، عشان تعرف تبعتلها [[kill]].
- [[setInterval(fn, 300)]] نفّذ fn كل ٣٠٠ms. و [[if (!stopping)]] بعد ما نبدأ نقفل، مفيش شغل جديد.

---

## ٤. التجارب (لينكس)

كل تجربة: [[node worker.mjs &]] (الـ [[&]] بيشغّله في الخلفية)، و [[P=$!]] ([[$!]] = PID آخر عملية اشتغلت في الخلفية)، و [[sleep 0.7]]، وبعدين الإشارة، و [[wait $P; echo "exit $?"]] (استنى لما يخلص واطبع الـ code).

### SIGTERM

~~~bash
kill -TERM $P
~~~

~~~text الناتج
pid 8
working...
working...
SIGTERM: finishing current job...
done, bye
exit 0
~~~

### SIGINT مرة (زي Ctrl+C)

~~~text الناتج
SIGINT: finishing current job...
done, bye
exit 0
~~~

### SIGINT مرتين ورا بعض

~~~bash
kill -INT $P; sleep 0.1; kill -INT $P
~~~

~~~text الناتج
SIGINT: finishing current job...
forced exit
exit 1
~~~

التانية وصلت والأولى لسه مستنية نص الثانية، فـ [[stopping]] كانت true.

### SIGKILL

~~~bash
kill -9 $P
~~~

~~~text الناتج
bash: line 5:    33 Killed                  node worker.mjs
exit 137
~~~

ولا سطر من الكود اتطبع: SIGKILL مبيوصلش للعملية أصلًا. و 137 = 128 + 9.

### من غير معالج خالص

ملف تاني من غير [[process.on]]:

~~~text الناتج
SIGTERM  →  exit 143   (128 + 15)
SIGINT   →  exit 130   (128 + 2)
~~~

Node قفل على طول، والشغلة اللي كانت في النص اتقطعت.

---

## ٥. وعلى ويندوز؟

ويندوز معندوش إشارات زي لينكس. اللي جرّبناه على Node 24: شغّلنا الـ worker، ومن عملية تانية [[process.kill(pid, "SIGTERM")]] وبعدين نفس الحاجة بـ [[SIGINT]]:

~~~text الناتج على ويندوز (للاتنين)
pid 48476
working...
working...
working...
working...
exit 1
~~~

ولا [[finishing current job]] ولا [[done, bye]]: على ويندوز [[process.kill]] بيقتل العملية على طول مهما كانت الإشارة. والـ docs بتاعة Node بتقول إن Ctrl+C في ترمنال ويندوز بيوصل كـ SIGINT والمعالج بيشتغل، بس SIGTERM مش بيوصل أبدًا. ومعظم السيرفرات بتشتغل على لينكس (أو Docker)، فدي اللي تختبر عليها.

---

## ملخص

| الحالة | الناتج | exit |
|---|---|---|
| SIGTERM أو SIGINT مرة | يخلّص الشغلة ويقفل | 0 |
| إشارة تانية وهو بيقفل | [[forced exit]] | 1 |
| الشغلة علّقت ١٠ ثواني | المهلة تقفله | 1 |
| SIGKILL | يموت فورًا | 137 |
| من غير معالج | يموت فورًا | 130 أو 143 |

## الخلاصة

- [[process.on("SIGTERM")]] = انت مسؤول تخرج، فمتنساش [[process.exit]].
- flag يوقف الشغل الجديد، ومهلة بـ [[unref]]، وإشارة تانية = خروج فوري.
- SIGKILL محدش يقدر يمسكه، فلازم تخلص قبل ما الـ ١٠ ثواني بتوع Docker يخلصوا.`,
          lines: [
            R`متغير بيفتكر إحنا بدأنا نقفل ولا لسه. فايدته إن الشغل المتكرر يبطّل ياخد شغل جديد، وإن إشارة تانية تتعامل مختلف عن الأولى.`,
            R`دالة واحدة بنستخدمها للإشارتين، وبتاخد اسم الإشارة ([[SIGINT]] أو [[SIGTERM]]) عشان تطبعه. [[async]] لأنها بتستنى الشغل الحالي يخلص.`,
            R`لو [[stopping]] بقت [[true]] يبقى دي إشارة تانية وصلت واحنا لسه بنقفل (اليوزر داس Ctrl+C مرتين).`,
            R`بيطبع إنه خروج إجباري، عشان اللي بيقرا اللوج يعرف إن الإغلاق متمّش نضيف.`,
            R`بيخرج فورًا بـ 1 من غير ما يستنى الشغل. من غير الحالة دي، اليوزر اللي داس Ctrl+C تاني هيفضل مستني ومش عارف يقفل البرنامج.`,
            R`قفلة الـ [[if]].`,
            R`بنعلّم إننا بدأنا نقفل، فالـ [[setInterval]] اللي تحت يبطّل يطبع (يعني يبطّل ياخد شغل جديد)، وأي إشارة جاية تروح للحالة اللي فوق.`,
            R`بيطبع اسم الإشارة اللي وصلت وإننا بنخلّص الشغلة الحالية. في سيرفر حقيقي ده السطر اللي بيبيّن في اللوج إن الإغلاق كان مقصود مش crash.`,
            R`مهلة أمان: لو الإغلاق علّق أكتر من 10 ثواني، اخرج بـ 1 غصب عنه. [[unref()]] بيقول لـ Node «متستناش الـ timer ده»، فلو الإغلاق خلص بدري البرنامج مش هيفضل مستني الـ 10 ثواني.`,
            R`بيستنى الشغلة الحالية تخلص، وهنا محاكاة بنص ثانية. في برنامج حقيقي بيبقى [[await server.close()]] أو استنى آخر رسالة تتعالج، عشان متقطعش شغل في النص.`,
            R`بيطبع إن الإغلاق خلص نضيف، فاللوج يبيّن إن كل الشغل اتقفل صح.`,
            R`بيخرج بـ 0 (نجاح)، فـ Docker أو pm2 يعرفوا إن ده إغلاق طبيعي مش crash ومحتاجش يتسجّل كمشكلة.`,
            R`قفلة [[shutdown]].`,
            R`[[SIGINT]] الإشارة اللي بتتبعت لما تدوس Ctrl+C في الترمنال. أول ما تحط listener ليها، Node بيبطّل يقفل لوحده ويسيب القرار للدالة بتاعتك، فلازم هي اللي تعمل [[process.exit]].`,
            R`[[SIGTERM]] الإشارة اللي Docker و Kubernetes و pm2 و [[kill]] بيبعتوها عشان يقولوا «اقفل». Docker بيستنى 10 ثواني وبعدين يقتل البرنامج بـ SIGKILL. على ويندوز مفيش SIGTERM حقيقي، فالسطر ده بيفرق على لينكس والماك و Docker.`,
            R`بيطبع رقم العملية ([[pid]]) عشان تجرّب من ترمنال تاني [[kill -TERM 1234]] (مكان 1234 الرقم اللي اتطبع) وتشوف الإغلاق النضيف بعينك.`,
            R`شغل متكرر كل 300ms بيطبع [[working...]] لحد ما [[stopping]] تبقى [[true]]. ده اللي بيخلي البرنامج فاضل شغال (من غير timer أو سيرفر كان هيخلص لوحده)، وبيبيّن إن الشغل الجديد بيقف أول ما الإغلاق يبدأ.`,
          ],
          sol: R`Ctrl+C مرة: [[SIGINT: finishing current job...]] وبعد نص ثانية [[done, bye]] و exit 0. مرتين بسرعة: بعد رسالة الـ SIGINT تطلع [[forced exit]] و exit 1.

[[kill -TERM]]: نفس الكلام بـ [[SIGTERM: ...]] و exit 0. [[kill -9]]: العملية بتموت من غير أي رسالة، والشيل بيقول [[Killed]] و [[echo $?]] بيطبع 137، لأن SIGKILL مبيوصلش للكود أصلًا.

ولو شلت الـ [[process.on]] الاتنين: Ctrl+C بيقفل فورًا بـ 130، و SIGTERM بـ 143. الغلط الشائع: تتوقع إن الـ [[exit]] event بيتنادى مع SIGKILL، ودا مش بيحصل.`,
          solCode: R`node worker.mjs &
PID=$!
kill -TERM $PID; wait $PID; echo $?
# SIGTERM: finishing current job...
# done, bye
# 0
node worker.mjs & PID=$!
kill -9 $PID; wait $PID; echo $?
# Killed
# 137`
        },
        {
          cmd: "execFile و spawn",
          title: "شغّل git أو tar أو ffmpeg من Node",
          desc: R`[[node:child_process]] بيشغّل برامج تانية. [[execFile(cmd, args)]] للأوامر القصيرة: بيستنى لحد ما تخلص ويرجّعلك stdout و stderr كنص، ومع [[promisify]] بتعمله await. [[spawn(cmd, args)]] للطويلة أو اللي output بتاعها كبير: بيرجّعلك الـ process نفسها و streams، و [[stdio: "inherit"]] بيخلي الـ output يظهر في ترمنالك مباشرة.

في الاتنين الأمر لوحده والـ arguments في array. مفيش shell في النص.`,
          example: R`import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

const { stdout } = await run("git", ["--version"]);
console.log("git:", stdout.trim());

try {
  await run("ls", ["/no/such/dir"], { timeout: 5000 });
} catch (err) {
  console.log("failed:", err.code, err.stderr.trim());
}

const child = spawn("tar", ["-czvf", "backup.tgz", "uploads"], { stdio: "inherit" });
child.on("error", (err) => console.error("could not start:", err.message));
child.on("close", (code) => console.log("tar exited with", code));`,
          try: R`اعمل فولدر [[uploads]] فيه ملف وشغّل السكربت. بعدين غيّر [["tar"]] لـ [["tarr"]] وشوف أنهي event اشتغل. وبعدين اكتب دالة [[sh(cmd, args)]] بـ spawn بترجّع promise: تنجح لو exit code صفر، وترمي error فيه الـ code لو لأ.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[spawn("tarr", ["-x"])]] (برنامج مش موجود). أنهي event هيشتغل؟ وإيه الـ code؟`, done: R`[[error]] بـ [[ENOENT]] و [[spawn tarr ENOENT]]، وبعده [[close]] برقم سالب (-4058 على ويندوز، -2 على لينكس). من غير [[on("error")]] العملية كلها كانت هتقع.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[execFile("npm", ["-v"])]] شغال على لينكس وبيقع على ويندوز. اعرف الخطأ، وجرّب [[npm.cmd]]، وبعدين [[shell: true]].`, done: R`ويندوز: [[spawn npm ENOENT]]، و [[npm.cmd]] من غير shell: [[spawn EINVAL]] (Node بيمنع تشغيل .cmd من غير shell من 2024 لأسباب أمان)، و [[shell: true]] اشتغل وطبع النسخة بس معاه [[DEP0190]] warning على Node 24.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[execFile]] لأمر بيطبع 2 مليون حرف و [[maxBuffer: 1024 * 1024]]. وأمر بينام ٥ ثواني و [[timeout: 300]]. إيه اللي في [[err]]؟`, done: R`الأول: [[ERR_CHILD_PROCESS_STDIO_MAXBUFFER]] و [[stdout maxBuffer length exceeded]]. التاني: [[killed=true signal=SIGTERM code=null]]. للـ output الكبير استخدم [[spawn]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[sh(cmd, args)]] بـ [[spawn]] بترجّع promise: تنجح بـ [[{ stdout, stderr }]] لو exit 0، وترمي error فيه [[code]] و [[stderr]] لو لأ، وترمي [[ENOENT]] لو البرنامج مش موجود.`, done: R`[[await sh(process.execPath, ["-e", "console.error('boom'); process.exit(3)"])]] رمت error فيه [[code=3]] و [[stderr="boom\n"]]، و [[sh("tarr", [])]] رمت ENOENT من غير ما تعلّق.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** [[stdio: "inherit"]] مقابل [[stdio: "pipe"]] لأمر بيطبع progress بألوان (زي [[npm install]] أو [[git clone --progress]]). إيه اللي بيتغيّر في الشكل؟ وفي إمكانية إنك تقرا الناتج؟`, done: R`مع inherit الألوان وسطر الـ progress ظاهرين بس مش قادر تقرا الناتج في الكود، ومع pipe قادر تقراه بس الأداة غالبًا بتطفي الألوان لأن stdout مش terminal ([[isTTY]]).` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه Node بقى بيرفض [[.cmd]] و [[.bat]] من غير [[shell: true]] على ويندوز، وليه [[shell: true]] مع args بيطلّع DEP0190؟ اربطهم بدرس command injection.`, done: R`كتبت إن ملفات .bat بتتشغّل بـ cmd.exe اللي بيفسّر [[&]] و [[|]] فالـ args ممكن تبقى أوامر، وإن [[shell: true]] بيلزق الـ args في نص واحد من غير escape، فالاتنين نفس خطر الـ injection.` },
          ],
          flag: "script",
          deep: {
            why: R`حاجات كتير أسهل تعملها بالبرنامج الجاهز: [[pg_dump]] للـ backup، و [[ffmpeg]] للفيديو، و [[git]] في سكربت release، و [[tar]] للضغط. وأي سكربت بيعمل كده محتاج يعرف الأمر فشل ولا نجح، ويشوف الـ output من غير ما يملى الرام.`,
            how: R`[[execFile]] بيشغّل الملف مباشرة (من غير shell) وبيجمع الـ output كله في الذاكرة. لو الـ exit code مش صفر الـ promise بيترفض، والـ error فيه [[code]] (exit code) و [[stdout]] و [[stderr]]. و [[timeout]] بيقتل الأمر لو طوّل. وفيه [[maxBuffer]] (افتراضي ١ ميجا): لو الـ output أكبر، الأمر بيتقتل والـ promise بيترفض.

[[spawn]] مبيجمعش حاجة: [[child.stdout]] و [[child.stderr]] streams بتقرا منها وقت ما البيانات تيجي، أو [[stdio: "inherit"]] يوصّلهم بترمنالك. ودا المناسب لأمر بيطبع كتير أو شغال دقايق (build، backup، ffmpeg). وعايز تعرف النتيجة: [[close]] event بالـ code.

لو البرنامج مش موجود: [[error]] event بـ [[ENOENT]] (وفي execFile الـ promise بيترفض بـ [[err.code === "ENOENT"]]). ومع spawn لازم تسمع [[error]]، وإلا العملية كلها تقع.

البيئة: الابن بياخد [[process.env]] بتاعك افتراضيًا. و [[cwd]] بيحدد الفولدر اللي يشتغل فيه، و [[env]] لو عايز تديله متغيرات مختلفة.

ولو محتاج shell فعلًا (pipes و globs): الدرس اللي بعده، وفيه ليه ده خطر.`,
            when: "execFile: أمر قصير و output صغير (git rev-parse، ffprobe، convert). spawn: طويل أو output كبير أو محتاج تشوفه live. جوه API request: لأ لو ممكن، حطه في job.",
            mistakes: R`تتجاهل الـ exit code فالـ backup «نجح» وهو فاضي. ومتسمعش [[error]] في spawn فبرنامج ناقص على السيرفر يوقّع التطبيق. و execFile لأمر بيطبع ميجات فيتقتل بسبب maxBuffer. و [[execSync]] جوه سيرفر بيوقف كل الطلبات لحد ما يخلص.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيشغّل ٣ برامج من جوه Node: [[git --version]] ويقرا اللي طبعه، و [[ls]] على فولدر مش موجود ويمسك الفشل، و [[tar]] يضغط فولدر [[uploads]] والـ output يظهر في الترمنال. أول اتنين بـ [[execFile]] (استنى وهات الناتج)، والتالت بـ [[spawn]] (شغّل وسيبه يطبع).

اتشغّل على ويندوز (Node 24، و git و ls و tar بتوع Git for Windows) وعلى لينكس ([[docker run --rm node:22-slim]] بعد ما سطّبنا git جوه الـ container).

---

## ١. الـ imports و [[promisify]]

~~~text run.mjs
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
~~~

- [[node:child_process]] مكتبة تشغيل برامج تانية. البرنامج اللي بتشغّله اسمه **child** (ابن)، و Node هو الـ parent.
- [[execFile]] الأصلية شغالة بـ callback (دالة بتتنادى لما تخلص)، مش promise. [[promisify]] بتلفها وترجّع نسخة بترجّع promise، فتقدر تعمل [[await run(...)]].

---

## ٢. [[execFile]]: شغّل واستنى النتيجة

~~~text run.mjs
const { stdout } = await run("git", ["--version"]);
console.log("git:", stdout.trim());
~~~

- أول argument اسم البرنامج [["git"]]، والتاني **array** فيه الـ arguments، كل واحد عنصر لوحده. مفيش shell بيقسّم أو يفسّر حاجة.
- [[await]] استنى لحد ما git يخلص. النتيجة object فيه [[stdout]] و [[stderr]] كنصوص، وبناخد [[stdout]] بس.
- [[.trim()]] يشيل المسافات والسطر الجديد اللي في الآخر.

~~~text الناتج
ويندوز:  git: git version 2.56.0.windows.1
لينكس:   git: git version 2.39.5
~~~

### لما الأمر يفشل

~~~text run.mjs
try {
  await run("ls", ["/no/such/dir"], { timeout: 5000 });
} catch (err) {
  console.log("failed:", err.code, err.stderr.trim());
}
~~~

- التالت argument options: [[timeout: 5000]] لو طوّل أكتر من ٥ ثواني اقتله.
- لو الـ exit code مش صفر، الـ promise **بيترفض**، فبنروح للـ catch.
- [[err.code]] هنا الـ exit code بتاع ls، و [[err.stderr]] رسالة الخطأ اللي ls طبعها.

~~~text الناتج (نفسه على النظامين)
failed: 2 ls: cannot access '/no/such/dir': No such file or directory
~~~

ls بيخرج بـ 2 لما مش لاقي اللي طلبته.

---

## ٣. [[spawn]]: شغّل وسيبه يتكلم

~~~text run.mjs
const child = spawn("tar", ["-czvf", "backup.tgz", "uploads"], { stdio: "inherit" });
child.on("error", (err) => console.error("could not start:", err.message));
child.on("close", (code) => console.log("tar exited with", code));
~~~

### الأمر نفسه

[[tar -czvf backup.tgz uploads]]: [[c]] create (اعمل أرشيف)، [[z]] اضغطه بـ gzip، [[v]] verbose (اطبع كل ملف)، [[f backup.tgz]] اسم الملف الناتج، و [[uploads]] اللي هيتضغط.

### الـ options

[[stdio: "inherit"]]: [[stdio]] = القنوات التلاتة (stdin و stdout و stderr). [[inherit]] يعني «الابن ياخد نفس قنوات الأب»، فاللي tar بيطبعه يظهر في ترمنالك على طول ومش بيتجمع في الذاكرة.

### الـ events

[[spawn]] مبيرجّعش promise. بيرجّع الـ [[child]] نفسه، وده EventEmitter (درس EventEmitter تحت):

- [[error]] البرنامج **مقدرش يبدأ** أصلًا (مش موجود مثلًا).
- [[close]] البرنامج خلص وقنواته اتقفلت، ومعاه الـ exit code.

~~~text الناتج (ويندوز ولينكس)
uploads/
uploads/a.txt
tar exited with 0
~~~

أول سطرين tar نفسه طبعهم (بسبب [[v]] و [[inherit]])، والتالت من الـ close.

### برنامج مش موجود

غيّرنا [["tar"]] لـ [["tarr"]]:

~~~text الناتج
could not start: spawn tarr ENOENT
tar exited with -4058     (ويندوز)
tar exited with -2        (لينكس)
~~~

[[error]] اشتغل بـ ENOENT، و [[close]] اشتغل **برضه** بـ code سالب مختلف حسب النظام. عشان كده [[error]] هو اللي تعتمد عليه في «البرنامج مش موجود»، ولو مسمعتلوش العملية كلها بتقع.

---

## ٤. الحل: [[sh()]] بترجّع promise

~~~text sol.mjs
function sh(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit", ...opts });
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error($__bt$__{cmd} failed: code=$__{code} signal=$__{signal}$__bt));
    });
  });
}
~~~

- [[opts = {}]] قيمة افتراضية لو محدش بعت options.
- [[new Promise((resolve, reject) => ...)]] بنعمل promise بإيدنا: نادي [[resolve()]] للنجاح و [[reject(err)]] للفشل.
- [[{ stdio: "inherit", ...opts }]] الـ [[...]] (spread) بيفرد options اللي اتبعتت جوه الـ object، فتقدر تغيّر [[cwd]] مثلًا.
- [[child.on("error", reject)]] مقدرش يبدأ = فشل.
- [[close]] بياخد [[code]] و [[signal]] (لو اتقتل بإشارة). صفر = نجاح، غير كده error فيه الاتنين.

~~~text الناتج (ويندوز ولينكس)
backup ok
tar: no-such-folder: Cannot stat: No such file or directory
tar: Exiting with failure status due to previous errors
tar failed: code=2 signal=null
ENOENT spawn tarr ENOENT
~~~

---

## ملخص

| | [[execFile]] | [[spawn]] |
|---|---|---|
| بيرجّع | النتيجة كلها لما يخلص (promise مع promisify) | الـ child فورًا، والنتيجة من events |
| الـ output | نص في الذاكرة (حد أقصى [[maxBuffer]] ١ ميجا) | streams، أو [[inherit]] للترمنال |
| الفشل | الـ promise بيترفض وفيه [[code]] و [[stderr]] | [[close]] بـ code غير صفر |
| البرنامج مش موجود | يترفض بـ [[ENOENT]] | [[error]] event بـ [[ENOENT]] |
| مناسب لـ | أوامر قصيرة بناتج صغير | أوامر طويلة أو بتطبع كتير |

## الخلاصة

- الأمر لوحده والـ arguments في array، ومفيش shell.
- [[execFile]] = «هات الناتج»، و [[spawn]] = «شغّل وسيبه».
- مع spawn: اسمع [[error]] دايمًا، واتأكد إن [[code === 0]] قبل ما تقول «نجح».`,
          lines: [
            R`بيجيب دالتين من [[node:child_process]] (المكتبة اللي بتشغّل برامج تانية): [[execFile]] بتشغّل برنامج وتجمّع كل خرجه وترجّعهولك في الآخر، و [[spawn]] بتشغّله وتديك الخرج أول بأول.`,
            R`[[promisify]] بتحوّل دالة شغالة بـ callback ([[err, result]]) لدالة بترجّع Promise، عشان نستخدم [[await]] بدل callbacks متداخلة.`,
            R`[[run]] بقت نسخة من [[execFile]] بترجّع Promise بـ [[{ stdout, stderr }]] لو البرنامج خرج بـ 0، وبترفض (reject) لو خرج بأي رقم تاني.`,
            R`بيشغّل [[git]] مباشرة (من غير shell)، والـ arguments في array كل عنصر لوحده، فمحدش يقدر يحشر أمر تاني جواهم. [[await]] بيستنى لحد ما git يخلص، و [[{ stdout }]] بياخد الخرج كنص.`,
            R`[[stdout]] بيوصل بالسطر الجديد اللي git طبعه في الآخر، و [[trim()]] بيشيله عشان الطباعة تبقى في سطر واحد زي [[git: git version 2.x]].`,
            R`[[try]] لأن الأمر اللي جاي هيفشل، و [[run]] بترمي error لما البرنامج يخرج بكود مش صفر.`,
            R`[[ls]] على فولدر مش موجود بيخرج بـ 2 على لينكس، فالـ promise بيترفض. [[timeout: 5000]] معناها لو البرنامج علّق أكتر من 5 ثواني Node يقتله ويرفض بـ error فيه [[killed: true]]، عشان سكربتك ميعلّقش معاه.`,
            R`بنوصل هنا لما البرنامج يخرج بكود مش صفر، أو لو البرنامج نفسه مش موجود (على ويندوز [[ls]] مش برنامج فبيطلع [[ENOENT]]).`,
            R`[[err.code]] هو الـ exit code كرقم (2 هنا)، أو نص زي [[ENOENT]] لو البرنامج مش لاقيه. و [[err.stderr]] فيه رسالة الخطأ اللي البرنامج طبعها، وده أهم حاجة تسجّلها.`,
            R`قفلة الـ [[catch]].`,
            R`أمر طويل (ضغط فولدر كامل) فبنستخدم [[spawn]] مش [[execFile]] اللي بيجمّع الخرج كله في الذاكرة. [[-czvf]]: c اعمل أرشيف، و z اضغطه gzip، و v اطبع كل ملف، و f اسم الملف. و [[stdio: "inherit"]] بيخلي خرج tar يطلع في ترمنالك مباشرة.`,
            R`[[error]] بيتبعت لما البرنامج مقدرش يبدأ أصلًا (مش متسطب، أو مش في الـ PATH). من غير الـ listener ده، [[spawn]] لبرنامج مش موجود بيوقع سكربتك كله بـ error مش ممسوك.`,
            R`[[close]] بيتبعت بعد ما البرنامج يخلص وكل الخرج بتاعه يتقفل، ومعاه الـ exit code: 0 يعني نجح. لو اتقتل بإشارة الـ code بيبقى [[null]].`,
          ],
          sol: R`الناتج: [[git: git version 2.x]]، ثم [[failed: 2 ls: cannot access '/no/such/dir': No such file or directory]]، ثم أسامي الملفات من tar ([[uploads/]] و [[uploads/a.txt]]) و [[tar exited with 0]]، والملف [[backup.tgz]] اتعمل.

مع [["tarr"]]: بيتطبع [[could not start: spawn tarr ENOENT]]، و [[close]] بيتنادى برضه بـ code سالب ([[-2]] على لينكس)، مش null ولا 1. عشان كده الـ error event هو اللي تعتمد عليه في «البرنامج مش موجود».

في الحل، tar على فولدر مش موجود بيطبع رسالته على الترمنال (inherit) والـ promise بيترفض بـ [[tar failed: code=2 signal=null]]. والغلط الشائع: [[resolve]] في [[exit]] أو [[close]] من غير ما تبص على الـ code.`,
          solCode: R`import { spawn } from "node:child_process";

function sh(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit", ...opts });
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error($__bt$__{cmd} failed: code=$__{code} signal=$__{signal}$__bt));
    });
  });
}

await sh("tar", ["-czf", "backup.tgz", "uploads"]);
console.log("backup ok");
await sh("tar", ["-czf", "backup2.tgz", "no-such-folder"]).catch((err) => console.error(err.message));
await sh("tarr", ["status"]).catch((err) => console.error(err.code, err.message));`
        },
        {
          cmd: "command injection",
          title: "exec بنص فيه كلام اليوزر",
          desc: R`[[exec("wc -l " + name)]] بيبعت النص كله لـ shell ([[/bin/sh -c]])، والـ shell بيفهم [[;]] و [[&&]] و [[|]] و [[$()]]. فلو [[name]] جاي من اليوزر وفيه [[; rm -rf ~]]، ده أمر تاني بيتنفّذ بصلاحيات السيرفر. ودي command injection.

الحل: [[execFile]] أو [[spawn]] بـ args array، فالكلام بيوصل للبرنامج كـ argument واحد حرفيًا من غير shell. وحتى كده، argument بيبدأ بـ [[-]] ممكن البرنامج يفهمه option (argument injection)، فبتحط [[--]] أو [[--end-of-options]] قبله.`,
          example: R`import { exec, execFile } from "node:child_process";
import { promisify } from "node:util";
const sh = promisify(exec);
const run = promisify(execFile);

const name = "notes.txt; echo HACKED > pwned.txt";

const bad = await sh($__btwc -l $__{name}$__bt);
console.log("exec:", bad.stdout.trim());

try {
  await run("wc", ["-l", name]);
} catch (err) {
  console.log("execFile:", err.stderr.trim());
}

const ref = "--output=stolen.txt";
await run("git", ["log", ref]);
try {
  await run("git", ["log", "--end-of-options", ref]);
} catch (err) {
  console.log("git:", err.stderr.trim().split("\n")[0]);
}`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على ويندوز، [[exec("type " + name)]] و [[name = "notes.txt & echo HACKED > pwned.txt"]]. هيتعمل [[pwned.txt]]؟`, done: R`أيوه: [[type]] طبع محتوى notes.txt وبعده cmd.exe نفّذ [[echo HACKED > pwned.txt]]. على ويندوز الفاصل [[&]] بدل [[;]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حد «صلّح» الكود بـ [[execFile("wc", ["-l", name], { shell: true })]]. آمن؟ جرّب بنفس الـ name.`, done: R`لأ: [[pwned.txt]] اتعمل تاني على ويندوز ولينكس. [[shell: true]] بيرجّع الـ shell، فـ execFile بقى زي exec.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[execFile(process.execPath, ["-e", "console.log(process.argv[1])", name])]] بنفس الـ name الخطير. إيه اللي هيتطبع؟`, done: R`اتطبع النص زي ما هو [[notes.txt & echo HACKED > pwned.txt]] ومفيش ملف اتعمل: من غير shell الـ arg بيوصل حتة واحدة، والعلامات مالهاش معنى.` },
            { lvl: 'تحدي', t: R`**ابني:** [[safeFileArg(name)]] بترفض أي اسم مش [[^[\w.\- ]+$]] أو بيبدأ بـ [[-]] أو فيه [[..]]، واستخدمها قبل [[execFile("wc", ["-l", "--", name])]].`, done: R`[["notes.txt"]] و [["تقرير 2026.txt"]]... خد بالك: [[\w]] مبيشملش العربي، فقررت تضيف [[\p{L}]] مع flag [[u]] أو ترفض العربي وكتبت ليه، و [["-n"]] و [["../x"]] و [["a;b"]] اترفضوا.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بـ [[node:test]] اكتب ٥ اختبارات لـ [[countLines(name)]] الآمنة: اسم عادي، واسم فيه [[;]]، واسم فيه [[$(whoami)]]، واسم بيبدأ بـ [[--]]، واسم مش موجود. وكلهم لازم يتأكدوا إن مفيش ملف جديد اتعمل في الفولدر.`, done: R`الخمسة بيعدّوا على ويندوز ولينكس، وكل اختبار بيقارن [[readdir]] قبل وبعد، ولما رجّعت [[exec]] بالقصد اختبارين على الأقل وقعوا.` },
          ],
          flag: "script",
          try: R`في فولدر تجربة فاضي: [[git init]]، واعمل commit فاضي ([[git commit --allow-empty -m init]])، واعمل [[notes.txt]] فيه سطرين، وشغّل السكربت. بعدين [[ls]]: هتلاقي ملفين محدش طلبهم. وبعدين اكتب [[countLines(name)]] و [[logFor(ref)]] آمنين، وجرّبهم بنفس المدخلات دي وبـ [["--help"]].`,
          deep: {
            why: R`أي feature بتشغّل برنامج على كلام جاي من اليوزر (اسم ملف مرفوع يتحوّل بـ ffmpeg أو ImageMagick، أو branch في أداة deploy، أو domain في أداة ping) ممكن تتحوّل لتنفيذ أوامر على السيرفر. دي من أخطر الثغرات لأن المهاجم بياخد shell بصلاحيات تطبيقك، ومن أول ما بتتقري في أي code review أو security audit.`,
            how: R`[[exec]] و [[execSync]] و [[spawn]] مع [[shell: true]] كلهم بيشغّلوا [[/bin/sh -c "النص"]]. الـ shell بيحلّل النص: [[;]] بيفصل أوامر، و [[$(...)]] و backticks بينفّذوا، و [[>]] بيكتب ملفات. في المثال النص بقى [[wc -l notes.txt; echo HACKED > pwned.txt]]، أمرين.

[[execFile("wc", ["-l", name])]] مفيهوش shell: Node بيشغّل wc مباشرة ويدّيله [[name]] كـ argument واحد، فـ wc بيدوّر على ملف اسمه حرفيًا [[notes.txt; echo HACKED > pwned.txt]] ومش بيلاقيه. مفيش escaping تعمله بإيدك وتغلط فيه.

بس الـ array مش بيحميك من إن البرنامج نفسه يفهم الـ argument كـ option. [[git log --output=stolen.txt]] بيكتب الـ log في ملف في أي مسار. والحل: [[--end-of-options]] في git (أو [[--]] في أغلب أدوات يونكس زي [[wc -l -- name]])، بعدها كل حاجة بتتعامل كاسم مش option. وكمان validation: allowlist للحروف ([[/^[\w.-]+$/]]) وارفض اللي بيبدأ بـ [[-]].

في Node 24، [[spawn]] أو [[execFile]] مع [[shell: true]] و args array بيطلّع [[DEP0190]] DeprecationWarning لأن الـ args بتتلزق في النص من غير escaping، فهي نفس خطورة exec. وعلى ويندوز، تشغيل [[.bat]] أو [[.cmd]] بـ spawn من غير shell بقى بيرفض من تحديث أمني في 2024 لنفس السبب.`,
            when: "دايمًا execFile أو spawn بـ array لما أي جزء من الأمر مش ثابت. exec مقبولة بس لأوامر ثابتة بالكامل انت كاتبها (زي سكربت build عندك). والأحسن لو فيه مكتبة Node بتعمل الشغل (sharp للصور مثلًا) متشغّلش برنامج خالص.",
            mistakes: R`تعمل escaping بإيدك ([[replace(/;/g, "")]]) وتنسى [[$()]] أو [[|]] أو newline. وتحط [[shell: true]] في spawn «عشان الأمر يشتغل». وتفتكر إن الـ array كفاية وتنسى argument injection بـ [[-]].

سؤال انترفيو: «إيه الفرق بين exec و execFile؟»: exec بيعدّي على shell فعرضة لـ command injection ومحدود بـ buffer، و execFile بيشغّل البرنامج مباشرة بـ args منفصلة.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيوريك ثغرتين بعينك، في فولدر تجربة فاضي. الأولى **command injection**: اسم ملف «جاي من اليوزر» فيه أمر مستخبي، و [[exec]] بينفّذه. والتانية **argument injection**: حتى من غير shell، كلمة بتبدأ بـ [[--]] بتخلي git يكتب ملف في أي حتة. وبين الاتنين، نفس الاسم مع [[execFile]] مبيعملش أي ضرر.

اتجرّب على لينكس ([[docker run --rm node:22-slim]] وجواه git) في فولدر فيه [[git init]] و commit فاضي و [[notes.txt]] فيه سطرين. وعلى ويندوز النتيجة مختلفة، وده في جزء لوحده.

---

## ١. التجهيز

~~~text inj.mjs
import { exec, execFile } from "node:child_process";
import { promisify } from "node:util";
const sh = promisify(exec);
const run = promisify(execFile);

const name = "notes.txt; echo HACKED > pwned.txt";
~~~

- [[exec]] بتاخد **نص واحد** وتديه لـ shell ينفّذه: [[/bin/sh -c "النص"]] على لينكس، و [[cmd.exe]] على ويندوز.
- [[execFile]] بتاخد البرنامج و array arguments، من غير shell (الدرس اللي فات).
- [[name]] بيمثّل كلام جاي من فورم أو URL. اليوزر كتب اسم ملف، وبعده [[;]] وأمر تاني.

---

## ٢. [[exec]]: الـ shell بيفسّر النص

~~~text inj.mjs
const bad = await sh($__btwc -l $__{name}$__bt);
console.log("exec:", bad.stdout.trim());
~~~

النص اللي وصل للـ shell بعد ما [[$__{name}]] اتحط مكانه:

~~~text النص الكامل
wc -l notes.txt; echo HACKED > pwned.txt
~~~

والـ shell بيقرا الرموز دي كأوامر، مش كلام:

| الرمز | معناه للـ shell |
|---|---|
| [[;]] | خلص الأمر ده وابدأ اللي بعده |
| [[>]] | اكتب الناتج في ملف (وامسح اللي فيه) |
| [[&&]] و [[|]] و [[$()]] | أمر بعد أمر لو نجح، وابعت الناتج لأمر، ونفّذ أمر جوه أمر |

فاتنفّذ أمرين: [[wc -l notes.txt]] (عدّ السطور) و [[echo HACKED > pwned.txt]] (اعمل ملف).

~~~text الناتج
exec: 2 notes.txt
~~~

شكله سليم تمامًا! بس [[ls]] بعدها:

~~~text الناتج
notes.txt
pwned.txt
stolen.txt
~~~

و [[pwned.txt]] فيه [[HACKED]]. لو بدل echo كان [[rm -rf ~]] أو [[curl ... | sh]]، كان اتنفّذ بصلاحيات السيرفر.

---

## ٣. [[execFile]]: نفس الاسم، من غير shell

~~~text inj.mjs
try {
  await run("wc", ["-l", name]);
} catch (err) {
  console.log("execFile:", err.stderr.trim());
}
~~~

[[name]] كله وصل لـ wc كـ argument **واحد** حرفيًا، فـ wc دوّر على ملف اسمه كده بالظبط:

~~~text الناتج
execFile: wc: 'notes.txt; echo HACKED > pwned.txt': No such file or directory
~~~

مفيش shell، فمفيش حد يفهم [[;]] أو [[>]]. والـ promise اترفض لأن wc خرج بـ 1، فمسكناه.

---

## ٤. argument injection: الـ array مش كفاية

~~~text inj.mjs
const ref = "--output=stolen.txt";
await run("git", ["log", ref]);
~~~

مفيش shell هنا، بس git نفسه شاف [[--output=stolen.txt]] كـ **option**: «اكتب الـ log في الملف ده». فاتعمل [[stolen.txt]]:

~~~text stolen.txt (أول ٣ سطور)
commit 06a4cfb81bcacc464b4fff26399a3d549fa3470a
Author: t <t@example.com>
Date:   Tue Oct 6 13:05:10 2026 +0000
~~~

اليوزر كان المفروض يبعت اسم branch، فبعت option بيكتب في أي مسار على السيرفر.

### الحل: [[--end-of-options]]

~~~text inj.mjs
try {
  await run("git", ["log", "--end-of-options", ref]);
} catch (err) {
  console.log("git:", err.stderr.trim().split("\n")[0]);
}
~~~

[[--end-of-options]] بتقول لـ git: «أي حاجة بعدي اسم، مش option». فـ git اعتبر [[--output=stolen.txt]] اسم branch، ورفض:

~~~text الناتج
git: fatal: option '--output=stolen.txt' must come before non-option arguments
~~~

و [[.split("\n")[0]]] بتقطّع الرسالة على السطور وتاخد الأول بس. وفي أغلب أدوات يونكس (wc و cat و rm) نفس الفكرة اسمها [[--]] لوحدها.

---

## ٥. على ويندوز: نفس الثغرة بشكل تاني

على ويندوز [[exec]] بيستخدم [[cmd.exe]] (طبعنا [[process.env.ComSpec]] وطلع [[C:\WINDOWS\system32\cmd.exe]]). و cmd مبيعرفش [[;]] كفاصل، بس بيعرف [[>]]. جرّبنا نفس المثال على Node 24 (و [[wc]] جاي من Git for Windows، لأنه مش جزء من ويندوز):

~~~text الناتج على ويندوز
Error: Command failed: wc -l notes.txt; echo HACKED > pwned.txt
wc: 'notes.txt;': No such file or directory
wc: echo: No such file or directory
wc: HACKED: No such file or directory
~~~

cmd اعتبر [[notes.txt;]] و [[echo]] و [[HACKED]] أسامي ملفات لـ wc، بس نفّذ [[> pwned.txt]]: الملف **اتعمل** وجواه [[0 total]] (ناتج wc). والفاصل في cmd هو [[&]]، فجرّبنا [["notes.txt & echo HACKED > pwned.txt"]]:

~~~text الناتج على ويندوز
"2 notes.txt\n"
~~~

و [[pwned.txt]] فيه [[HACKED]]. يعني نفس الثغرة بالظبط، بس بحرف تاني. أي محاولة تمنع حروف بعينها بإيدك هتنسى واحد.

وتشغيل [[spawn]] أو [[execFile]] بـ [[shell: true]] ومعاه array بقى بيطلّع تحذير في Node 24:

~~~text الناتج (Node 24 على ويندوز)
(node:13508) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
~~~

---

## ٦. الحل الكامل

~~~text sol.mjs
async function countLines(name) {
  if (!/^[\w.-]+$/.test(name) || name.startsWith("-")) throw new Error("bad file name: " + name);
  const { stdout } = await run("wc", ["-l", "--", name]);
  return Number.parseInt(stdout, 10);
}
~~~

### الـ regex حتة حتة: [[/^[\w.-]+$/]]

| الجزء | معناه |
|---|---|
| [[/ ... /]] | بداية ونهاية الـ regex |
| [[^]] | من أول النص |
| [[[\w.-]]] | حرف واحد من: [[\w]] (حروف إنجليزي وأرقام و [[_]]) أو [[.]] أو [[-]] |
| [[+]] | مرة أو أكتر |
| [[$]] | لحد آخر النص |

يعني الاسم كله لازم يبقى من الحروف دي بس: مفيش مسافة ولا [[;]] ولا [[/]]. و [[.test(name)]] بترجّع true أو false. و [[name.startsWith("-")]] نرفض كمان أي اسم بيبدأ بشرطة (زي [[--help]]).

### الباقي

- [[["-l", "--", name]]] الـ [[--]] قبل الاسم: حماية تانية لو حاجة عدّت.
- [[Number.parseInt(stdout, 10)]] wc بيطبع [[2 notes.txt]]، و parseInt بياخد الرقم اللي في الأول ويقف عند المسافة. و [[10]] يعني بالعشري.

~~~text الناتج (لينكس وويندوز)
2
bad file name: notes.txt; echo HACKED > pwned.txt
bad file name: --help
06a4cfb init

fatal: option '--output=stolen.txt' must come before non-option arguments
~~~

و [[logFor]] بيستخدم [[--end-of-options]]، فـ [[HEAD]] بيرجّع الـ log ([[--oneline -5]] = آخر ٥ commits سطر لكل واحد)، و [[--output=stolen.txt]] مرفوض ومفيش ملف اتعمل.

---

## ملخص

| الطريقة | shell؟ | command injection | argument injection |
|---|---|---|---|
| [[exec("wc -l " + name)]] | أيوه | **معرّض** | معرّض |
| [[execFile("wc", ["-l", name])]] | لأ | محمي | **معرّض** |
| [[execFile("wc", ["-l", "--", name])]] + validation | لأ | محمي | محمي |

## الخلاصة

- كلام من اليوزر = [[execFile]] أو [[spawn]] بـ array، مش [[exec]] ولا [[shell: true]].
- وقبل الاسم [[--]] أو [[--end-of-options]]، و allowlist للحروف.
- ويندوز مش أأمن: cmd ليه رموزه هو كمان ([[&]] و [[>]] و [[|]]).`,
          lines: [
            R`بيجيب [[exec]] اللي بتشغّل الأمر كنص كامل جوه shell ([[/bin/sh]] على لينكس و [[cmd.exe]] على ويندوز)، و [[execFile]] اللي بتشغّل البرنامج مباشرة من غير shell. الفرق بينهم هو موضوع الدرس كله.`,
            R`بيجيب [[promisify]] من [[node:util]] عشان نحوّل الدالتين لنسخ بترجّع Promise ونستخدم [[await]] بدل callbacks.`,
            R`[[sh]] نسخة Promise من [[exec]]: بتاخد نص الأمر كله، والـ shell هو اللي بيقسّمه ويفهم الرموز الخاصة زي [[;]] و [[>]] و [[&]].`,
            R`[[run]] نسخة Promise من [[execFile]]: بتاخد اسم البرنامج و array بالـ arguments، وكل عنصر بيوصل للبرنامج زي ما هو بالظبط.`,
            R`اسم ملف كأنه جاي من فورم أو API. الـ [[;]] بتفصل بين أمرين في الـ shell، فاللي بعدها أمر تاني بيعمل ملف [[pwned.txt]]. في الحقيقة ممكن يبقى أي أمر بصلاحيات السيرفر.`,
            R`[[exec]] بيبني النص [[wc -l notes.txt; echo HACKED > pwned.txt]] ويدّيه لـ shell، فالـ shell بينفّذ أمرين: [[wc]] وبعده [[echo]] اللي بيعمل الملف. ده هو الـ command injection: كلام اليوزر بقى كود.`,
            R`بيطبع خرج [[wc]] بس: [[2 notes.txt]]، كأن كل حاجة تمام، والأمر التاني اتنفّذ في صمت. يعني مش هتعرف إن فيه اختراق من الخرج، وده اللي بيخلي الثغرة خطيرة.`,
            R`[[try]] لأن [[wc]] هيفشل في السطر الجاي، و [[run]] بترمي error لما البرنامج يخرج بكود مش صفر.`,
            R`نفس الاسم بس بـ [[execFile]]: مفيش shell، فالاسم كله بالـ [[;]] و [[>]] بيوصل لـ [[wc]] كـ argument واحد، و [[wc]] بيدوّر على ملف بالاسم الغريب ده كله. الأمر التاني عمره ما بيتنفّذ.`,
            R`[[wc]] مش لاقي ملف بالاسم ده فبيخرج بـ 1، والـ promise بيترفض وبنوصل هنا. ده الفشل الآمن اللي احنا عايزينه.`,
            R`بيطبع رسالة [[wc]] من [[err.stderr]]: [[No such file or directory]] ومعاها الاسم كامل، وده بيثبت إن الاسم اتعامل كاسم ملف مش كأوامر.`,
            R`قفلة الـ [[catch]].`,
            R`[[ref]] كأنه اسم branch جاي من اليوزر، بس بيبدأ بـ [[--]]. أي برنامج بيفهم الكلام اللي بيبدأ بـ [[-]] كـ option، فده نوع تاني من الهجوم اسمه argument injection.`,
            R`حتى بـ [[execFile]] ومن غير shell: [[git]] شاف [[--output=stolen.txt]] واعتبره option، فكتب الـ log في ملف [[stolen.txt]]. يعني [[execFile]] لوحده مش كفاية لو اليوزر يقدر يبدأ الكلام بـ [[-]].`,
            R`[[try]] لأن git هيرفض الأمر الجاي ويخرج بفشل، ومحتاجين نمسك الـ error.`,
            R`[[--end-of-options]] بيقول لـ git «اللي بعدي مش options مهما كان شكله»، فـ [[--output=stolen.txt]] بيتعامل كاسم ref. وفي أغلب أدوات يونكس (wc و cat و rm) نفس الفكرة اسمها [[--]] لوحدها.`,
            R`git رفض الأمر وخرج بفشل، فبنوصل هنا. ده المطلوب: مفيش ملف اتعمل، ومفيش option اتنفّذ.`,
            R`[[split("\n")]] بيقطّع رسالة git على السطور، و [[0]] اللي بين القوسين ياخد أول سطر، فيطبع [[fatal: option '--output=stolen.txt' must come before non-option arguments]]. يعني git فهمه كاسم مش option، فالحماية اشتغلت.`,
            R`قفلة الـ [[catch]].`,
          ],
          sol: R`الناتج: [[exec: 2 notes.txt]] (كأن مفيش حاجة)، ثم [[execFile: wc: 'notes.txt; echo HACKED > pwned.txt': No such file or directory]]، ثم [[git: fatal: option '--output=stolen.txt' must come before non-option arguments]]. و [[ls]] بيوريك [[pwned.txt]] فيه [[HACKED]]، و [[stolen.txt]] فيه الـ git log. الأول command injection والتاني argument injection مع إنك مستخدمتش shell.

في الحل: [[countLines("notes.txt")]] بترجع 2، والاسم اللي فيه [[;]] و [[--help]] مرفوضين قبل ما أي برنامج يشتغل. و [[logFor("HEAD")]] بيرجع الـ log، و [[--output=stolen.txt]] git بيرفضه ومفيش ملف بيتعمل.

الغلط الشائع إنك تصلّح الأول بس (exec لـ execFile) وتفتكر خلاص.

على ويندوز [[exec]] بيشغّل [[cmd.exe]] مش sh، فـ [[;]] مش فاصل والسطر الأول بيرمي error (wc مش لاقي [[notes.txt;]])، بس [[> pwned.txt]] بيتنفّذ برضه والملف بيتعمل. ولو الاسم فيه [[&]] بدل [[;]] الأمر التاني بيتنفّذ كامل. يعني نفس الثغرة بحروف تانية.`,
          solCode: R`import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);

async function countLines(name) {
  if (!/^[\w.-]+$/.test(name) || name.startsWith("-")) throw new Error("bad file name: " + name);
  const { stdout } = await run("wc", ["-l", "--", name]);
  return Number.parseInt(stdout, 10);
}

async function logFor(ref) {
  const { stdout } = await run("git", ["log", "--oneline", "-5", "--end-of-options", ref]);
  return stdout;
}

console.log(await countLines("notes.txt"));
for (const name of ["notes.txt; echo HACKED > pwned.txt", "--help"]) {
  await countLines(name).catch((err) => console.log(err.message));
}
console.log(await logFor("HEAD"));
await logFor("--output=stolen.txt").catch((err) => console.log(err.stderr.trim()));`
        },
        {
          cmd: "Buffer و encoding",
          title: "بايتات مش حروف: utf8 و base64 و hex",
          desc: R`[[Buffer]] هو البايتات الخام: اللي بيرجع من [[readFile]] من غير encoding، ومن الـ network، ومن crypto. والنص بيتحوّل لبايتات بـ encoding: [[utf8]] للكلام (الحرف العربي ٢ بايت)، و [[base64]] و [[base64url]] عشان تبعت بايتات جوه نص (JSON أو URL أو header)، و [[hex]] للـ hashes والـ debugging.

يعني [[text.length]] عدد الحروف، و [[Buffer.byteLength(text)]] عدد البايتات، وفي العربي مش نفس الرقم.`,
          example: R`const text = "سلام";
const buf = Buffer.from(text, "utf8");
console.log(buf);
console.log(text.length, buf.length, Buffer.byteLength(text));

console.log(buf.toString("hex"));
console.log(buf.toString("base64"));
const bytes = Buffer.from([251, 255, 191]);
console.log(bytes.toString("base64"), bytes.toString("base64url"));
console.log(Buffer.from("2LPZhNin2YU=", "base64").toString("utf8"));

console.log(buf.subarray(0, 3).toString("utf8"));

const decoder = new TextDecoder("utf-8");
const part1 = decoder.decode(buf.subarray(0, 3), { stream: true });
const part2 = decoder.decode(buf.subarray(3));
console.log(part1 + part2);`,
          try: R`احسب عدد الحروف وعدد البايتات لـ «مرحبا يا عالم»، وحوّلها base64 وارجعها للنص واتأكد إنها زي الأصل. واطبع أول ٥ بايتات كنص وشوف إيه اللي بيطلع. وجرّب [[Buffer.from("zz", "hex")]] و [[btoa("سلام")]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** «مرحبا يا عالم»: [[length]] كام و [[Buffer.byteLength]] كام و [[[...t].length]] كام؟`, done: R`13 و 24 و 13: ١١ حرف عربي × ٢ بايت + مسافتين.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Buffer.from(t).subarray(0, 5).toString()]] لنفس النص.`, done: R`[["مر�"]]: ٥ بايت = حرفين ونص، والنص الأخير بقى [[�]] (replacement character).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** بيانات جاية حتتين: [[s.subarray(0, 3)]] و [[s.subarray(3)]] من «سلام»، والكود بيعمل [[toString()]] لكل حتة ويلزقهم.`, done: R`طلع [[س��ام]] لأن حرف اتقسم بين الحتتين. الحل [[Buffer.concat(chunks).toString()]] (طلع [[سلام]]) أو [[TextDecoder]] بـ [[stream: true]] أو [[setEncoding("utf8")]] على الـ stream.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[const sub = orig.subarray(0, 1); sub[0] = 74]] و [[orig]] = [["hello"]]. [[orig.toString()]] هيبقى إيه؟`, done: R`[[Jello]]: [[subarray]] مش نسخة، بيشاور على نفس البايتات. للنسخة [[Buffer.from(orig.subarray(0, 1))]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[Buffer.from("zz", "hex")]] و [[Buffer.from("abz", "hex")]] و [[btoa("سلام")]] و [[timingSafeEqual]] على بافرين طولهم مختلف.`, done: R`[[<Buffer >]] فاضي من غير error، و [[<Buffer ab>]] (وقف عند أول حرف غلط)، و [[InvalidCharacterError: Invalid character]]، و [[ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH]]. يعني hex غلط بيعدّي ساكت، فاتأكد من الطول بنفسك.` },
            { lvl: 'تحدي', t: R`**مسألة:** اقرا header ملف PNG: أول ٨ بايت لازم [[89 50 4E 47 0D 0A 1A 0A]]، والعرض والطول في البايتات 16–23 كـ [[readUInt32BE]]. اكتب [[pngSize(buf)]] بترجّع [[{ width, height }]] أو [[null]].`, done: R`على أي صورة PNG عندك رجّعت نفس الأبعاد اللي في خصائص الملف، وعلى ملف مش PNG رجّعت [[null]]، و [[readUInt16LE]] مقابل [[BE]] على [[01 00]] بيدّوا 1 و 256 (عشان تفهم ليه BE هنا).` },
          ],
          flag: "script",
          deep: {
            why: R`حدود الحجم في القاعدة والـ APIs بالبايت مش بالحروف: [[VARCHAR]] في MySQL بالحروف لكن حدود SMS و headers و S3 metadata بالبايت، فاسم عربي ٥٠ حرف ممكن يبقى ١٠٠ بايت. و base64 في كل حتة: Basic auth، و data URLs للصور، و JWT (base64url)، والملفات جوه JSON. ولو قطّعت بايتات في نص حرف عربي، يطلعلك [[�]] في الـ UI.`,
            how: R`[[Buffer.from(text, "utf8")]] بيحوّل النص لبايتات. في UTF-8 الحروف الإنجليزية بايت واحد، والعربي ٢، والإيموجي ٤. [[buf.toString(enc)]] العكس. و [[console.log(buf)]] بيعرض البايتات hex: [[<Buffer d8 b3 d9 84 ...>]].

[[base64]] بيمثّل كل ٣ بايتات بـ ٤ حروف من (A-Z a-z 0-9 + /) و [[=]] في الآخر للتكملة، فالحجم بيزيد حوالي الثلث. [[base64url]] نفس الفكرة بـ [[-]] و [[_]] بدل [[+]] و [[/]] ومن غير [[=]]، عشان يتحط في URL أو اسم ملف من غير escaping، ودا اللي JWT بيستخدمه. [[hex]] كل بايت حرفين، ودا شكل الـ hashes ([[sha256]]).

[[subarray]] بيقطّع بالبايت مش بالحرف. لو القطع جه في نص حرف، الـ toString بيحط [[�]] (replacement character) مكان البايت الناقص. ده بيحصل لما تقرا stream على دفعات وتعمل toString لكل دفعة. الحل [[TextDecoder]] بـ [[stream: true]]: بيحتفظ بالبايت الناقص لحد الدفعة الجاية. و [[setEncoding("utf8")]] على الـ streams بيعمل نفس الحاجة.

[[Buffer]] subclass من [[Uint8Array]]، فأي API بتاخد Uint8Array (زي fetch و Web Crypto) بتاخده. و [[Buffer.concat]] بيلزق كذا buffer.`,
            when: "ملفات binary (صور، PDF)، و crypto (hash و HMAC والتوقيعات)، و base64 للـ auth و data URLs، والتحقق من حجم بالبايت قبل ما تبعت.",
            mistakes: R`[[btoa]] و [[atob]] مع نص عربي: بيرموا [[InvalidCharacterError]] لأنهم للـ Latin1 بس، فاستخدم Buffer. و [[Buffer.from("zz", "hex")]] بيرجع buffer فاضي من غير error، فـ hex بايظ بيعدّي بصمت. وتقارن [[text.length]] بحد بالبايت. و [[new Buffer()]] القديم deprecated وغير آمن، استخدم [[Buffer.from]] و [[Buffer.alloc]].

سؤال انترفيو: «base64 تشفير؟»: لأ، encoding. أي حد يفكّه، ومش بيحمي أي حاجة.`
          },
          teach: R`## السكربت بيعمل إيه؟

بياخد كلمة «سلام» ويحوّلها **بايتات**، ويوريك إن ٤ حروف = ٨ بايت، ويكتب نفس البايتات بـ ٣ أشكال نصية (hex و base64 و base64url) ويرجعها، وفي الآخر يقطّع البايتات في نص حرف ويوريك المشكلة وحلها.

اتشغّل على ويندوز (Node 24) والناتج هو هو على لينكس، لأن ده حساب مش بيعتمد على النظام.

---

## الأول: حرف ولا بايت؟

الكمبيوتر بيخزّن **بايتات** بس: أرقام من 0 لـ 255. والـ **encoding** هو الاتفاق «الحرف ده = البايتات دي». [[UTF-8]] هو الاتفاق المستخدم في كل حتة تقريبًا:

| الحرف | البايتات (hex) | العدد |
|---|---|---|
| [[A]] | [[41]] | ١ |
| [[س]] | [[d8 b3]] | ٢ |
| [[😀]] | [[f0 9f 98 80]] | ٤ |

(كلهم من [[Buffer.from(...)]] اللي تحت.) و hex يعني كل بايت مكتوب برقمين بالـ base 16 (0-9 و a-f)، فـ [[ff]] = 255.

---

## ١. نص لبايتات

~~~text buf.mjs
const text = "سلام";
const buf = Buffer.from(text, "utf8");
console.log(buf);
console.log(text.length, buf.length, Buffer.byteLength(text));
~~~

~~~text الناتج
<Buffer d8 b3 d9 84 d8 a7 d9 85>
4 8 8
~~~

- [[Buffer.from(text, "utf8")]] حوّل النص لبايتات بـ UTF-8.
- [[console.log(buf)]] Node بيعرض الـ Buffer كبايتات hex. ٨ بايتات، كل حرفين = حرف عربي: [[d8 b3]] = س، [[d9 84]] = ل، [[d8 a7]] = ا، [[d9 85]] = م.
- [[text.length]] = ٤ حروف، و [[buf.length]] و [[Buffer.byteLength(text)]] = ٨ بايت.

> ليه ده يهمك؟ أي حد بالبايت (حجم header، أو SMS، أو عمود في قاعدة) هيتملى بنص عربي أسرع من الإنجليزي بالضعف.

وخلي بالك: [[length]] في JavaScript مش «عدد الحروف» بالظبط. [["😀".length]] طلعت [[2]] مش 1، لأن الإيموجي بياخد خانتين جوه JavaScript.

---

## ٢. نفس البايتات كنص: hex و base64

~~~text buf.mjs
console.log(buf.toString("hex"));
console.log(buf.toString("base64"));
~~~

~~~text الناتج
d8b3d984d8a7d985
2LPZhNin2YU=
~~~

- [[toString("hex")]] نفس البايتات اللي فوق لازقة في بعض. ده شكل الـ hashes (زي sha256).
- [[toString("base64")]] طريقة تانية: كل **٣ بايتات** بتتكتب **٤ حروف** من ٦٤ حرف (A-Z و a-z و 0-9 و [[+]] و [[/]]). ٨ بايتات = ٣ + ٣ + ٢، فالمجموعة الأخيرة ناقصة بايت، فبيتحط [[=]] في الآخر (padding).

ليه base64؟ عشان تحط بايتات (صورة، مفتاح، ملف) جوه حاجة بتقبل نص بس: JSON، أو URL، أو header.

### [[+]] و [[/]] مشكلة في الـ URL

~~~text buf.mjs
const bytes = Buffer.from([251, 255, 191]);
console.log(bytes.toString("base64"), bytes.toString("base64url"));
~~~

~~~text الناتج
+/+/ -_-_
~~~

- [[Buffer.from([251, 255, 191])]] بايتات بالأرقام مباشرة (اخترناها عشان تطلّع [[+]] و [[/]]).
- [[base64]] طلّع [[+/+/]]. والحرفين دول ليهم معنى في URL ([[/]] فاصل، و [[+]] مسافة).
- [[base64url]] نفس الحاجة بـ [[-]] و [[_]] بدلهم ومن غير [[=]]. ودا اللي JWT بيستخدمه.

مثال تاني على الـ padding: [[Buffer.from("Hi")]] (٢ بايت) بـ base64 = [[SGk=]] وبـ base64url = [[SGk]] من غير [[=]]. و [["Hi!"]] (٣ بايت بالظبط) = [[SGkh]] من غير padding خالص.

---

## ٣. والعكس: base64 لنص

~~~text buf.mjs
console.log(Buffer.from("2LPZhNin2YU=", "base64").toString("utf8"));
~~~

~~~text الناتج
سلام
~~~

[[Buffer.from(نص, "base64")]] افهم النص ده كـ base64 ورجّعه بايتات، و [[.toString("utf8")]] البايتات لحروف. أي حد يقدر يعمل كده، فـ base64 **مش تشفير**.

---

## ٤. القطع في نص حرف

~~~text buf.mjs
console.log(buf.subarray(0, 3).toString("utf8"));
~~~

~~~text الناتج
س�
~~~

[[subarray(0, 3)]] خد البايتات من 0 لحد قبل 3: [[d8 b3 d9]]. أول اتنين = س، والتالت [[d9]] نص حرف «ل» من غير نصه التاني. ف [[toString]] حط مكانه [[�]] (اسمه replacement character).

ده بيحصل في الحقيقة لما تقرا ملف أو response على دفعات (chunks)، والدفعة تخلص في نص حرف عربي، وتعمل toString لكل دفعة لوحدها.

### الحل: [[TextDecoder]] بـ [[stream: true]]

~~~text buf.mjs
const decoder = new TextDecoder("utf-8");
const part1 = decoder.decode(buf.subarray(0, 3), { stream: true });
const part2 = decoder.decode(buf.subarray(3));
console.log(part1 + part2);
~~~

- [[TextDecoder]] أداة مبنية (نفسها في المتصفح) بتحوّل بايتات لنص.
- [[{ stream: true }]] معناها «لسه فيه دفعات جاية». لو آخر الدفعة حرف ناقص، احتفظ بيه ومتطبعش [[�]]. فـ [[part1]] طلعت [["س"]] بس (جرّبناها لوحدها).
- الدفعة التانية من غير stream (دي الأخيرة): بتكمّل [[d9]] اللي اتحفظ بـ [[84]] = ل، وبعدها ام.

~~~text الناتج
سلام
~~~

---

## الناتج كامل

~~~text الناتج
<Buffer d8 b3 d9 84 d8 a7 d9 85>
4 8 8
d8b3d984d8a7d985
2LPZhNin2YU=
+/+/ -_-_
سلام
س�
سلام
~~~

## ملخص الـ encodings

| الاسم | بيستخدم إيه | الحجم | فين |
|---|---|---|---|
| [[utf8]] | حروف أي لغة | ١ لـ ٤ بايت للحرف | الكلام العادي |
| [[hex]] | 0-9 و a-f | حرفين لكل بايت | hashes و debugging |
| [[base64]] | A-Z a-z 0-9 + / = | ٤ حروف لكل ٣ بايت (+ الثلث تقريبًا) | data URLs و Basic auth وملفات في JSON |
| [[base64url]] | نفسه بـ - و _ ومن غير = | نفسه | URLs و JWT |

## الخلاصة

- [[text.length]] حروف، و [[Buffer.byteLength(text)]] بايتات، وفي العربي الضعف.
- base64 encoding مش تشفير.
- لما تقرا على دفعات: [[TextDecoder]] بـ [[stream: true]] أو [[setEncoding("utf8")]]، مش toString لكل دفعة.
- [[btoa]] و [[atob]] بيقعوا مع العربي ([[btoa("سلام")]] رمت [[InvalidCharacterError]])، استخدم Buffer.`,
          lines: [
            R`نص عربي 4 حروف. هنستخدمه نوضّح إن عدد الحروف غير عدد البايتات اللي بتتخزن أو تتبعت على الشبكة.`,
            R`[[Buffer.from(text, "utf8")]] بيحوّل النص لبايتات بترميز UTF-8، وده الترميز اللي الملفات والشبكة بيستخدموه غالبًا. في UTF-8 الحرف العربي بياخد 2 بايت، والإنجليزي 1.`,
            R`بيطبع البايتات بالـ hex: [[<Buffer d8 b3 d9 84 d8 a7 d9 85>]]، 8 أرقام، كل اتنين ورا بعض حرف عربي واحد ([[d8 b3]] هي [[س]]).`,
            R`[[text.length]] بيعدّ الحروف (4)، و [[buf.length]] و [[Buffer.byteLength]] بيعدّوا البايتات (8). ده بيفرق لما تحط [[Content-Length]] أو تحدد أقصى حجم: لو استخدمت [[length]] بتاع النص هتحسب العربي غلط.`,
            R`[[toString("hex")]] بيكتب البايتات كنص hex في سطر واحد [[d8b3d984d8a7d985]]. بتستخدمه لما تطبع hash أو مفتاح أو تقارن بايتات بعينك.`,
            R`[[base64]] بيحوّل البايتات لنص فيه حروف وأرقام و [[+]] و [[/]] بس، والناتج [[2LPZhNin2YU=]]. ده الشكل اللي بيتحط في JSON أو headers أو data URLs لأنها مبتقبلش بايتات خام، والـ [[=]] في الآخر padding.`,
            R`3 بايتات مختارين عشان ناتجهم في base64 يطلع فيه [[+]] و [[/]]، وهما الحرفين اللي بيعملوا مشكلة في الروابط.`,
            R`[[base64]] بيطلّع [[+/+/]]، و [[base64url]] بيطلّع [[-_-_]]: نفس الداتا بس [[+]] بقت [[-]] و [[/]] بقت [[_]] ومن غير [[=]]. استخدم [[base64url]] في أي حاجة رايحة رابط أو JWT، لأن [[+]] و [[/]] ليهم معنى في الـ URL.`,
            R`العكس: [[Buffer.from(..., "base64")]] بيرجّع البايتات من نص base64، و [[toString("utf8")]] بيقراها نص، فيطبع [[سلام]]. لو قريتها بترميز غلط هتطلع حروف غريبة.`,
            R`[[subarray(0, 3)]] بياخد أول 3 بايتات بس: حرف [[س]] كامل (2 بايت) ونص حرف [[ل]]. النص الناقص مش حرف صالح، فـ [[toString]] بيحط مكانه [[�]]. ده اللي بيحصل لو قريت stream على دفعات وحوّلت كل دفعة لنص لوحدها.`,
            R`[[TextDecoder]] بيحوّل بايتات لنص، وبيفتكر البايتات الناقصة من الدفعة اللي فاتت لو استخدمته بـ [[stream: true]]. ده الحل الصح لما الداتا جاية على أجزاء (ملف أو شبكة).`,
            R`[[stream: true]] معناها «لسه فيه بايتات جاية»، فبيطلّع [[س]] بس ويحتفظ بنص الحرف التاني عنده بدل ما يحط [[�]].`,
            R`الدفعة الأخيرة من غير [[stream: true]]: بيكمّل نص الحرف اللي كان شايله ويطلّع [[لام]]، وبما إنها الأخيرة بيفضّي اللي عنده.`,
            R`بيلزق الدفعتين فيطبع [[سلام]] كاملة من غير [[�]]، عكس محاولة [[subarray]] اللي فوق.`,
          ],
          sol: R`«مرحبا يا عالم»: 13 حرف (11 عربي ومسافتين) و 24 بايت (11 × 2 + 2). الـ base64 [[2YXYsdit2KjYpyDZitinINi52KfZhNmF]] ولما ترجعه بيطابق الأصل. أول ٥ بايتات كنص: [[مر�]]، حرفين كاملين ونص حرف.

[[Buffer.from("zz", "hex")]] بيرجع [[<Buffer >]] فاضي من غير error. و [[btoa("سلام")]] بيرمي [[InvalidCharacterError]].

الغلط الشائع إنك تتوقع [[text.length]] يبقى 24، أو تفتكر إن [[subarray(0, 5)]] بيدّيك ٥ حروف.`,
          solCode: R`const text = "مرحبا يا عالم";
const buf = Buffer.from(text);
console.log(text.length, buf.length); // 13 24

const b64 = buf.toString("base64");
console.log(b64);
console.log(Buffer.from(b64, "base64").toString() === text); // true

console.log(buf.subarray(0, 5).toString()); // مر�
console.log(Buffer.from("ab").toString("hex"), Buffer.from("zz", "hex").length); // 6162 0`
        },
        {
          cmd: "EventEmitter في Node",
          title: "on و emit و error event",
          desc: R`كتير من Node مبني على [[EventEmitter]] من [[node:events]]: الـ streams، و [[http.Server]]، و [[child_process]] (الـ [[close]] و [[error]] اللي في درس [[execFile و spawn]])، و [[process]] نفسه. بتسجّل بـ [[on]] وبتعلن بـ [[emit]]، والفكرة والتنفيذ بإيدك في «تاب JavaScript» المستوى ٣ (درس [[EventEmitter]]).

اللي خاص بـ Node: event اسمه [[error]] من غير listener بيوقّع العملية كلها. و [[once()]] بتحوّل event لـ promise تعملها await.`,
          example: R`import { EventEmitter, once } from "node:events";

class Importer extends EventEmitter {
  run(rows) {
    for (const row of rows) {
      if (!row.id) {
        this.emit("error", new Error("row without id"));
        return;
      }
      this.emit("row", row);
    }
    this.emit("done", rows.length);
  }
}

const imp = new Importer();
imp.on("row", (row) => console.log("saved", row.id));
imp.on("error", (err) => console.error("import failed:", err.message));

setTimeout(() => imp.run([{ id: 1 }, { id: 2 }]), 0);
const [count] = await once(imp, "done");
console.log("total", count);

new Importer().run([{}]);`,
          try: R`شغّله: السطر الأخير لازم يوقّع العملية، ليه؟ بعدين جرّب [[await once(bus, "ready")]] على emitter بيعمل [[emit("error", ...)]] قبل ready، وسجّل listenerين على نفس الحدث واطبع حاجة قبل وبعد [[emit]] عشان تعرف sync ولا async.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[log("before"); e.emit("x"); log("after")]] و [[x]] ليه listenerين بيطبعوا 1 و 2. الترتيب؟ وإيه اللي [[emit]] بيرجّعه لحدث مالوش listeners؟`, done: R`[[before]] ثم 1 ثم 2 ثم [[after]]: emit sync. و [[emit]] بيرجّع [[false]] لو مفيش listeners و [[true]] لو فيه.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[emit("error", new Error("boom"))]] من غير listener، و [[emit("error", "just text")]].`, done: R`الأول رمى الـ Error نفسه ([[boom]])، والتاني رمى [[ERR_UNHANDLED_ERROR]] و [[Unhandled error. ('just text')]]. في الحالتين العملية تقع لو مفيش catch.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[r.on("t", () => log("x")); r.off("t", () => log("x"))]]. كام listener فاضل؟ ليه؟ وصلّحه.`, done: R`[[listenerCount("t")]] = 1: دالتين شكلهم واحد بس كل واحدة object مختلف. الحل تحفظ الدالة في متغير وتديه لـ on و off.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** زوّد ١١ listener على نفس الحدث. إيه اللي هيطلع؟ وده error ولا warning؟`, done: R`warning: [[MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 data listeners added to [EventEmitter]. MaxListeners is 10]] والكود كمّل. غالبًا معناه إنك بتعمل [[on]] جوه حاجة بتتكرر.` },
            { lvl: 'تحدي', t: R`**ابني:** [[Downloader extends EventEmitter]] بيحاكي تنزيل ملف ١٠ حتت: [[progress]] بـ النسبة، و [[done]] بالحجم، و [[error]] لو حتة رقمها 7 «فشلت» بالقصد. واستخدم [[once(dl, "done")]] بـ try/catch.`, done: R`طبع progress من 10% لـ 60%، وبعدين [[once]] رمى الـ error ([[once]] بيرفض لو [[error]] جه قبل الحدث)، ومن غير الحتة البايظة وصل لـ 100% و done.` },
            { lvl: 'تحدي', t: R`**اشرحها:** إمتى تستخدم EventEmitter وإمتى promise أو async iterator؟ اكتب مثال لكل واحد من Node نفسه.`, done: R`EventEmitter لحاجة بتحصل كذا مرة (data على stream، و request على server)، و promise لنتيجة واحدة (readFile)، و async iterator لسلسلة بالترتيب (readline، و [[on(emitter, "x")]] من node:events).` },
          ],
          flag: "script",
          deep: {
            why: R`هتقابل events في كل حتة في Node حتى لو عمرك ما كتبت class بيورّث EventEmitter: [[stream.on("data")]] و [[child.on("close")]] و [[server.on("error")]]. ولو مش عارف قاعدة الـ error event، سيرفر بيقع كله بسبب error في stream واحد.`,
            how: R`[[emit(name, ...args)]] بينادي كل الـ listeners المسجّلين على الاسم ده، بالترتيب، sync: قبل ما [[emit]] يرجع. يعني listener تقيل بيأخّر اللي عمل emit.

[[error]] ليه قاعدة خاصة: لو اتعمله emit ومفيش ولا listener عليه، الـ emit نفسه بيرمي الـ error، ولو محدش مسكه العملية بتقع. عشان كده أي stream أو socket أو child process لازم يبقى عليه [[on("error")]].

[[once(emitter, name)]] من [[node:events]] بترجّع promise بيتحل أول ما الحدث يحصل، بـ array فيه الـ args. ولو [[error]] حصل الأول، الـ promise بيترفض. مفيد عشان تستنى [[ready]] أو [[close]] أو [[listening]] بـ await.

[[emitter.once(name, fn)]] (method) listener بيشتغل مرة واحدة وبيتشال. و [[off]] أو [[removeListener]] يشيل listener. ولو سجلت أكتر من ١٠ على نفس الحدث بيظهر [[MaxListenersExceededWarning]]، وغالبًا ده leak (بتسجّل في كل request ومبتشيلش).`,
            when: "استهلاك الـ events بتاعة Node (streams و child processes والسيرفر) دايمًا. وتعمل emitter بنفسك لـ class بيعلن عن تقدّم شغل طويل (import، upload). لإشعارات بين services أو كذا instance، queue أو Redis pub/sub مش EventEmitter.",
            mistakes: R`مفيش [[on("error")]] على stream أو child process. وتفتكر [[emit]] async فتتوقع الكود اللي بعده يشتغل الأول. وتسجّل listener جوه request handler على object عام فيبقوا آلاف.`
          },
          teach: R`## السكربت بيعمل إيه؟

class اسمه [[Importer]] بيلف على صفوف ويعلن عن كل حاجة بتحصل: صف اتحفظ ([[row]])، أو خلص ([[done]])، أو فيه مشكلة ([[error]]). والكود اللي بره بيسمع للإعلانات دي. وفي الآخر instance تاني **من غير** listener للـ error، وده بيوقّع العملية كلها، عن قصد.

اتشغّل على ويندوز (Node 24) ولينكس ([[docker run --rm node:22-slim]])، نفس الناتج.

---

## الأول: الفكرة في سطرين

- [[on(اسم, دالة)]] = «لما الحدث ده يحصل، نادي الدالة دي». الدالة اسمها **listener**.
- [[emit(اسم, بيانات)]] = «الحدث ده حصل، ومعاه البيانات دي». فكل الـ listeners المسجّلين على الاسم بيتنادوا.

---

## ١. الـ class

~~~text ev.mjs
import { EventEmitter, once } from "node:events";

class Importer extends EventEmitter {
  run(rows) {
    for (const row of rows) {
      if (!row.id) {
        this.emit("error", new Error("row without id"));
        return;
      }
      this.emit("row", row);
    }
    this.emit("done", rows.length);
  }
}
~~~

- [[extends EventEmitter]] الـ class بيورث كل دوال EventEmitter ([[on]] و [[emit]] و [[once]] ...). فأي Importer يقدر يعلن ويتسمعله.
- [[run(rows)]] method بتاخد array صفوف.
- [[if (!row.id)]] لو الصف ملوش [[id]] (أو قيمته فاضية): [[this.emit("error", new Error(...))]] أعلن error ومعاه object الخطأ، و [[return]] وقّف.
- [[this.emit("row", row)]] صف تمام، أعلن عنه ومعاه الصف نفسه.
- بعد الـ loop: [[this.emit("done", rows.length)]] خلصنا، ومعانا العدد.
- [[this]] جوه الـ method = الـ instance نفسه.

---

## ٢. الاستماع

~~~text ev.mjs
const imp = new Importer();
imp.on("row", (row) => console.log("saved", row.id));
imp.on("error", (err) => console.error("import failed:", err.message));
~~~

- [[new Importer()]] instance جديد.
- listener لـ [[row]]: بياخد الصف اللي اتبعت مع emit ويطبع الـ id.
- listener لـ [[error]]. ده مش زينة: من غيره، أي [[emit("error")]] بيوقّع البرنامج (هنشوف تحت).

---

## ٣. [[once]]: استنى حدث كـ promise

~~~text ev.mjs
setTimeout(() => imp.run([{ id: 1 }, { id: 2 }]), 0);
const [count] = await once(imp, "done");
console.log("total", count);
~~~

- [[once(imp, "done")]] (الدالة من [[node:events]]) بترجّع promise بيتحل أول ما [[done]] يحصل. والقيمة **array** فيه كل اللي اتبعت مع emit: هنا [[[2]]].
- [[const [count] = ...]] خد أول عنصر من الـ array في متغير اسمه count.
- ليه [[setTimeout(..., 0)]]؟ لأن [[emit]] **sync**: لو ناديت [[imp.run(...)]] على طول، الـ [[done]] هيحصل ويخلص قبل ما نوصل لسطر [[once]]، والـ promise هيستنى للأبد. setTimeout بيأجّل run لحد ما الكود الحالي يخلص، فـ once يلحق يسجّل.

جرّبنا النسخة الغلط (run من غير setTimeout):

~~~text الناتج
saved 1
saved 2
Warning: Detected unsettled top-level await at file:///C:/Users/ali/ev/ev-sync.mjs:21
const [count] = await once(imp, "done");
~~~

و exit code 13 (top-level await مخلصش). الصفوف اتحفظت، بس [[total]] عمره ما اتطبع.

---

## ٤. السطر الأخير: error من غير listener

~~~text ev.mjs
new Importer().run([{}]);
~~~

instance جديد **ملوش** [[on("error")]]، وصف [[{}]] ملوش id. فالناتج كامل:

~~~text الناتج
saved 1
saved 2
total 2
file:///C:/Users/ali/ev/ev.mjs:7
        this.emit("error", new Error("row without id"));
                           ^

Error: row without id
    at Importer.run (file:///C:/Users/ali/ev/ev.mjs:7:28)
Emitted 'error' event on Importer instance at:
    at Importer.run (file:///C:/Users/ali/ev/ev.mjs:7:14)
~~~

و exit code 1. القاعدة الخاصة بـ Node: [[emit("error")]] ومفيش ولا listener على [[error]] = الـ emit نفسه بيرمي الـ error، ومحدش مسكه، فالعملية وقعت. وسطر [[Emitted 'error' event on Importer instance]] بيقولك ده جه منين.

ودا اللي بيحصل مع أي stream أو child process أو socket من غير [[on("error")]].

---

## ٥. الحل: [[once]] بيترفض بالـ error، و [[emit]] sync

~~~text sol.mjs
const bus = new EventEmitter();
setTimeout(() => bus.emit("error", new Error("db down")), 10);

try {
  await once(bus, "ready");
} catch (err) {
  console.log("once rejected:", err.message);
}

bus.on("order", (o) => console.log("email for", o.id));
bus.on("order", (o) => console.log("invoice for", o.id));
console.log("before emit");
bus.emit("order", { id: 7 });
console.log("after emit", bus.listenerCount("order"));
~~~

~~~text الناتج
once rejected: db down
before emit
email for 7
invoice for 7
after emit 2
~~~

- [[once(bus, "ready")]] كان مستني ready، بس error حصل الأول فالـ promise **اترفض**، ومسكناه.
- الترتيب [[before emit]] ثم الـ listenerين ثم [[after emit]]: [[emit]] بينادي كل الـ listeners **بالترتيب وقبل ما يرجع**. يعني listener تقيل بيأخّر اللي عمل emit.
- [[listenerCount("order")]] عدد المسجّلين = 2.

### حاجتين كمان جرّبناهم

~~~text الناتج
once got 1 2
true false 0
~~~

ده من [[e.once("hi", fn)]] (الـ method مش الدالة): بيشتغل مرة واحدة ويتشال. أول [[emit("hi", 1, 2)]] رجّع [[true]] (فيه حد سمع)، والتاني [[false]]، والعدد بقى 0.

ولما سجّلنا ١١ listener على نفس الحدث:

~~~text الناتج
(node:41956) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 x listeners added to [EventEmitter]. MaxListeners is 10.
~~~

مش error، تحذير إنك غالبًا بتسجّل في كل request ومبتشيلش ([[off]]).

---

## ملخص

| الحاجة | بتعمل إيه |
|---|---|
| [[on(name, fn)]] | سجّل listener |
| [[emit(name, ...args)]] | نادي كل الـ listeners بالترتيب، sync |
| [[once(emitter, name)]] (دالة) | promise بيتحل بأول حدث (array args)، ويترفض لو [[error]] جه الأول |
| [[emitter.once(name, fn)]] (method) | listener لمرة واحدة |
| [[error]] من غير listener | بيرمي ويوقّع العملية |

## الخلاصة

- أي stream أو child أو socket: [[on("error")]] دايمًا.
- [[emit]] sync، فاللي بعده بيشتغل **بعد** كل الـ listeners.
- [[await once(...)]] لازم يتسجّل **قبل** ما الحدث يحصل.`,
          lines: [
            R`بيجيب من [[node:events]]: [[EventEmitter]] الكلاس اللي بيعمل [[on]] و [[emit]]، و [[once]] دالة بترجّع Promise بيتحل أول ما حدث معيّن يحصل، عشان نستناه بـ [[await]].`,
            R`[[extends EventEmitter]] بيدّي الكلاس [[on]] و [[emit]] و [[once]] جاهزين، فيقدر يعلن عن اللي بيحصل وهو شغال، واللي بيستخدمه يسمع اللي يهمه من غير ما الكلاس يعرف هو مين.`,
            R`دالة [[run]] بتاخد array صفوف (زي اللي جاية من ملف CSV) وتعالجهم واحد واحد.`,
            R`بتلف على الصفوف بالترتيب، وكل صف هيتعلن عنه أو يوقّف الشغل لو فيه مشكلة.`,
            R`[[!row.id]] بتبقى [[true]] لو [[id]] مش موجود أو قيمته فاضية أو صفر. صف من غير [[id]] مينفعش يتحفظ، فبنعتبره خطأ.`,
            R`[[emit("error", ...)]] اسم حدث خاص في Node: لو حد سامعه بيتنادى عادي، ولو **محدش** سامعه Node بيرمي الـ error ويوقّع البرنامج كله. ابعت دايمًا object من نوع [[Error]] مش نص، عشان يبقى فيه stack.`,
            R`[[return]] بتوقّف [[run]] كلها، فالصفوف اللي بعده متتعالجش وحدث [[done]] ميتبعتش. لو كان [[continue]] كان هيسيب الصف ده بس ويكمّل.`,
            R`قفلة الـ [[if]].`,
            R`بيعلن إن صف اتعالج ويبعت الصف نفسه، وكل listener على [[row]] بيتنادى بيه فورًا قبل ما الـ loop تكمّل (الـ emit متزامن).`,
            R`قفلة الـ [[for]].`,
            R`بعد كل الصفوف: بيعلن [[done]] ومعاه العدد، فاللي مستني النهاية يعرف إن الشغل خلص وكام صف.`,
            R`قفلة [[run]].`,
            R`قفلة الكلاس.`,
            R`object جديد من [[Importer]]، ولسه محدش سامع أي حدث منه.`,
            R`بيسجّل دالة تتنادى مع كل [[row]] وتطبع [[saved 1]] و [[saved 2]]، بتاخد الصف اللي اتبعت مع الـ emit. ممكن تسجّل أكتر من listener لنفس الحدث، وكلهم يتنادوا بالترتيب.`,
            R`listener لحدث [[error]]: بيطبع الرسالة بدل ما البرنامج يقع. أي EventEmitter ممكن يبعت [[error]] لازم يبقى ليه listener ليه، وإلا أول error يوقّع العملية كلها.`,
            R`[[setTimeout(..., 0)]] بيأجّل [[run]] لبعد السطر اللي بعده. لازم كده لأن [[run]] متزامنة وبتبعت [[done]] فورًا: لو اتنادت قبل ما [[once]] يبدأ يسمع، الحدث هيعدّي ومحدش سامعه، والـ [[await]] هيستنى للأبد (Node يقفل بـ exit code 13 وتحذير unsettled top-level await).`,
            R`[[once(imp, "done")]] بيرجّع Promise بيتحل أول مرة [[done]] يتبعت، والقيمة array بكل اللي اتبعت معاه، فـ [[const [count] =]] بياخد أول واحد (2). ولو [[error]] اتبعت وهو مستني، الـ Promise بيترفض.`,
            R`بيطبع [[total 2]] بعد ما [[done]] وصل، يعني [[await]] استنى الشغل كله يخلص.`,
            R`object جديد من غير listener لـ [[error]] وصف من غير [[id]]: [[emit("error")]] بيرمي الـ error والعملية بتقع بـ exit code 1 ورسالة [[Emitted 'error' event on Importer instance]]. ده بيثبت ليه السطر 16 لازم.`,
          ],
          sol: R`الناتج: [[saved 1]] و [[saved 2]] و [[total 2]]، وبعدين العملية بتقع بـ [[Error: row without id]] ومعاه [[Emitted 'error' event on Importer instance]] و exit 1. السبب: الـ Importer التاني ملوش [[on("error")]]، فالـ emit رمى الـ error. لو ضفت listener، الرسالة تتطبع وتكمّل.

[[once(bus, "ready")]] لما [[error]] يحصل الأول بيترفض، والـ catch بيطبع [[once rejected: db down]]. والترتيب: [[before emit]] ثم الـ listenerين ثم [[after emit 2]]، لأن الـ emit sync.`,
          solCode: R`import { EventEmitter, once } from "node:events";

const bus = new EventEmitter();
setTimeout(() => bus.emit("error", new Error("db down")), 10);

try {
  await once(bus, "ready");
} catch (err) {
  console.log("once rejected:", err.message);
}

bus.on("order", (o) => console.log("email for", o.id));
bus.on("order", (o) => console.log("invoice for", o.id));
console.log("before emit");
bus.emit("order", { id: 7 });
console.log("after emit", bus.listenerCount("order"));`
        },
        {
          cmd: "streams و pipeline",
          title: "ملف لوج ٧٣ MB من غير ما الذاكرة تنفجر",
          desc: R`الـ stream هو داتا بتيجي **حتة حتة** (chunks) بدل ما تتقري كلها مرة واحدة. [[readFile]] بيحط الملف كله في الذاكرة، فملف ٧٣ MB بياخد أكتر من ٢٠٠ MB RAM، وملف أكبر من حوالي ٥١٢ MB مبيتقريش كنص أصلًا. الـ stream بيقرا ٦٤ KB، تشتغل عليهم، وبعدين اللي بعدهم، فالذاكرة ثابتة مهما كبر الملف.

في Node أربع أنواع: **Readable** (بتقرا منه: [[createReadStream]]، و [[process.stdin]]، والـ request في السيرفر)، و **Writable** (بتكتب فيه: [[createWriteStream]]، و [[process.stdout]]، والـ response)، و **Transform** (بياخد ويطلّع بعد ما يغيّر: [[createGzip]])، و **Duplex** (الاتنين، زي socket).

والأداتين اللي هتستخدمهم كل يوم: [[readline]] عشان تلف على الملف **سطر سطر** بـ [[for await]]، و [[pipeline]] من [[node:stream/promises]] عشان توصّل streams في بعض (قراية ← ضغط ← كتابة) وهو اللي بيقفلهم كلهم ويرجّعلك الخطأ لو أي حتة وقعت. الـ [[.pipe()]] القديم مبيعملش ده.`,
          example: R`import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";
import { createInterface } from "node:readline";

const file = process.argv[2] ?? "big.log";

let errors = 0;
const rl = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
for await (const line of rl) if (line.includes(" ERROR ")) errors++;
console.log("errors:", errors);

await pipeline(createReadStream(file), createGzip(), createWriteStream(file + ".gz"));
console.log("gzip done, rss MB:", Math.round(process.memoryUsage().rss / 1024 / 1024));`,
          lines: [
            R`من [[node:fs]] بناخد نسخ الـ stream: [[createReadStream]] بيفتح الملف ويقراه حتة حتة (٦٤ KB كل مرة افتراضيًا)، و [[createWriteStream]] بيكتب حتة حتة.`,
            R`[[pipeline]] من [[node:stream/promises]] (النسخة اللي بترجّع promise فتعملها [[await]]): بتوصّل كذا stream ورا بعض وبتقفلهم كلهم لو حصل خطأ في أي واحد.`,
            R`[[createGzip]] من [[node:zlib]] stream من نوع Transform: بياخد بايتات عادية ويطلّع بايتات مضغوطة بصيغة gzip، نفس اللي بيعمله [[gzip]] في لينكس.`,
            R`[[createInterface]] من [[node:readline]] بياخد أي Readable ويقسمه سطور، حتى لو السطر اتقسم بين حتتين في النص.`,
            R`اسم الملف من الترمنال ([[process.argv[2]]])، ولو مكتبتش حاجة [[??]] بيستخدم [[big.log]].`,
            R`عدّاد للسطور اللي فيها [[ERROR]]، بيبدأ من صفر.`,
            R`بنعمل readline على stream الملف. [[crlfDelay: Infinity]] بيخلي [[\r\n]] (سطر ويندوز) يتحسب سطر واحد مش سطرين لو الـ [[\r]] و [[\n]] جم في حتتين مختلفين.`,
            R`[[for await]] بيلف على السطور واحد واحد ومستني اللي بعده يوصل من الديسك. في أي لحظة الذاكرة فيها حتة واحدة بس، مش الملف كله.`,
            R`بعد ما الملف خلص بنطبع العدد: [[errors: 30000]] لملف فيه مليون ونص سطر.`,
            R`[[pipeline]] بيوصّل تلاتة: يقرا الملف، ويضغطه، ويكتب [[big.log.gz]]. ولو الملف مش موجود أو الديسك اتملى، الـ [[await]] بيرمي الخطأ والـ streams التلاتة بيتقفلوا.`,
            R`بنطبع الذاكرة اللي البرنامج واخدها ([[rss]] بالبايت، وقسمنا على ١٠٢٤ مرتين عشان MB): حوالي ٨٠ MB لملف ٧٣ MB، ومش هتزيد لو الملف بقى ٧ GB.`,
          ],
          teach: R`## السكربت بيعمل إيه؟

بياخد ملف لوج كبير، وبيعدّ السطور اللي فيها [[ERROR]] من غير ما يقراه كله في الذاكرة، وبعدين بيضغطه لـ [[.gz]] بنفس الطريقة. كل الأرقام هنا من Node 24.22.1 على ويندوز ١١، ومن [[docker run --rm node:22-slim]] (Node 22.23.3).

---

## الأول: نعمل ملف كبير نجرّب عليه

~~~js make-log.mjs
import { createWriteStream } from "node:fs";
const out = createWriteStream("big.log");
for (let i = 0; i < 1_500_000; i++) {
  const level = i % 50 === 0 ? "ERROR" : "INFO";
  if (!out.write("2026-11-03 10:00 " + level + " request " + i + " took " + (i % 900) + "ms\n")) {
    await new Promise((r) => out.once("drain", r));
  }
}
out.end();
~~~

- [[out.write(...)]] بيرجّع [[false]] لما الـ buffer الداخلي اتملى (الديسك أبطأ من الـ loop). ساعتها بنستنى حدث [[drain]] قبل ما نكمّل. ده اسمه **backpressure**، ومن غيره الـ loop هيحط مليون ونص سطر في الذاكرة قبل ما يتكتبوا.
- [[out.end()]] بيقول «خلصت»، فالملف يتقفل بعد آخر حتة.

~~~text اتشغّل
node make-log.mjs
ls -la big.log      →  72235520 بايت (حوالي ٧٣ MB)
~~~

---

## ١. readFile مقابل stream: قسنا

~~~js
// الطريقة اللي بتقرا كله
const text = await readFile("big.log", "utf8");
const n = text.split("\n").filter((l) => l.includes(" ERROR ")).length;
~~~

| الطريقة | النتيجة | الذاكرة (RSS) ويندوز | الذاكرة لينكس |
|---|---|---|---|
| [[readFile]] و [[split]] | 30000 | 264 MB | 215 MB |
| [[readline]] على [[createReadStream]] | 30000 | 70 MB | 68 MB |
| [[pipeline]] للضغط | 7.5 MB ناتج | 66–84 MB | 73–102 MB |

نفس النتيجة، والذاكرة ربعها. والأهم إن رقم الـ stream **ثابت**: لو الملف ٧ GB هيفضل حوالي ٧٠ MB، و [[readFile]] مش هيقدر أصلًا:

~~~text اتشغّل: أكبر نص V8 بيقبله
node -e "Buffer.alloc(0x1fffffe8 + 1, 97).toString()"
ERR_STRING_TOO_LONG Cannot create a string longer than 0x1fffffe8 characters
~~~

يعني أي ملف أكبر من حوالي ٥١٢ MB ([[0x1fffffe8]] حرف) [[readFile(..., "utf8")]] بيقع عليه. و [[readFile]] أسرع شوية في الملفات الصغيرة (٢٠٨ms مقابل ٣٥٦ms هنا)، فاستخدمه لـ config و JSON صغير، والـ stream لأي حاجة ممكن تكبر.

---

## ٢. السكربت سطر سطر وناتجه

~~~text اتشغّل (ويندوز)
node logs.mjs
errors: 30000
gzip done, rss MB: 84
~~~

و [[big.log.gz]] طلع 7510170 بايت (حوالي ١٠٪ من الأصل، لأن اللوج متكرر جدًا).

---

## ٣. الأخطاء: pipeline مقابل pipe

~~~bash
node logs.mjs nope.log
~~~

~~~text الناتج
[Error: ENOENT: no such file or directory, open '...\nope.log'] {
  errno: -4058,
  code: 'ENOENT',
  syscall: 'open',
~~~

و exit 1، لأن الـ readline رمى الخطأ في [[for await]]. ومع [[pipeline]] نفس الحاجة: الخطأ بيوصل للـ [[await]] فتمسكه بـ [[try/catch]]. **بس خد بالك:** [[createWriteStream("out.gz")]] بيفتح الملف الأول، فبعد الفشل [[out.gz]] بيفضل موجود **وحجمه 0**. لازم تمسحه في الـ catch.

أما [[.pipe()]] القديم:

~~~js
const src = createReadStream("nope.log");
src.on("error", (e) => console.log("src error only:", e.code));
src.pipe(createWriteStream("out2.txt"));
~~~

الخطأ بيوصل للـ source بس، والـ writable مبيتقفلش ولا بيعرف. ولو نسيت [[on("error")]] العملية كلها بتقع. عشان كده: [[pipeline]] دايمًا.

---

## ٤. Transform بتاعك، والأسهل: async generator

~~~js
import { Transform, Readable } from "node:stream";
const upper = new Transform({
  transform(chunk, enc, cb) { cb(null, chunk.toString().toUpperCase()); },
});
await pipeline(Readable.from(["ahmed\n", "sara\n"]), upper, process.stdout);
~~~

~~~text الناتج
AHMED
SARA
~~~

و [[pipeline]] بيقبل **async generator** في النص بدل class كاملة:

~~~js
async function* onlyErrors(source) {
  for await (const chunk of source)
    for (const line of chunk.toString().split("\n")) if (line.includes("ERROR")) yield line + "\n";
}
await pipeline(Readable.from(["a INFO\nb ERROR\n", "c ERROR\n"]), onlyErrors, process.stdout);
~~~

~~~text الناتج
b ERROR
c ERROR
~~~

> **فخ:** [[chunk.toString()]] على حتة من ملف حقيقي ممكن يقطع حرف عربي في النص (شوف درس [[Buffer و encoding]])، وممكن يقطع **سطر** في النص. في الملفات الحقيقية استخدم [[readline]] أو [[setEncoding("utf8")]]، والكود اللي فوق ينفع لأن كل حتة فيها سطور كاملة.

---

## ٥. backpressure: write بيقولك «استنى»

~~~js
const slow = new Writable({ highWaterMark: 16 * 1024, write(chunk, enc, cb) { setTimeout(cb, 1); } });
for (let i = 0; i < 100; i++) if (!slow.write(Buffer.alloc(1024))) falses++;
~~~

~~~text اتشغّل
writes: 100 returned false: 85 writableLength: 102400
~~~

بعد أول ١٦ KB كل [[write]] رجّع [[false]]، والـ ١٠٠ KB كلهم قاعدين في الذاكرة مستنيين. في ملف حقيقي من غير ما تستنى [[drain]] الرقم ده بيبقى GB. [[pipeline]] و [[for await]] بيعملوا الاستنا ده لوحدهم.

---

## ٦. EPIPE: لما اللي بيقرا منك يقفل

~~~bash
node lines-bad.mjs | head -1
~~~

السكربت بيطبع ٥ سطور بينهم 50ms. [[head -1]] بياخد أول سطر ويقفل، فالكتابة اللي بعدها بتقع:

~~~text ويندوز
line 1
Error: EPIPE: broken pipe, write
~~~

~~~text لينكس
line 1
Error: write EPIPE
~~~

و exit 1. أي أداة CLI بتطبع كتير لازم يبقى فيها:

~~~js
process.stdout.on("error", (err) => {
  if (err.code === "EPIPE") process.exit(0);
  throw err;
});
~~~

وبعدها [[node lines.mjs | head -1]] طبع [[line 1]] وخرج بـ 0 على الاتنين.

---

## الخلاصة

| عايز | استخدم |
|---|---|
| ملف صغير (config، JSON) | [[readFile]] |
| ملف ممكن يكبر، سطر سطر | [[readline]] + [[for await]] |
| من stream لـ stream (ضغط، نسخ، رفع) | [[pipeline]] من [[node:stream/promises]] |
| تغيّر الداتا في النص | async generator جوه [[pipeline]]، أو [[Transform]] |
| تكتب كتير بإيدك | استنى [[drain]] لما [[write]] يرجّع [[false]] |
| أداة بتطبع لـ pipe | امسك [[EPIPE]] على [[process.stdout]] |

الـ request والـ response في سيرفر [[node:http]] streams برضه، وده اللي هتشوفه في درس [[node:http سيرفر من غير مكتبة]] ودرس [[رفع ملف من غير مكتبة]].`,
          try: R`اعمل [[make-log.mjs]] من الشرح وشغّله، وبعدين احفظ المثال كـ [[logs.mjs]] وشغّله. قارن الـ RSS بتاعه بسكربت تاني بيعمل [[readFile]] و [[split]] على نفس الملف. وبعدين شغّله على ملف مش موجود، وشوف [[big.log.gz]] أو الملف الفاضي اللي بيفضل، وعدّل السكربت يمسحه في [[catch]].`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** على [[big.log]] (٧٣ MB)، اطبع [[process.memoryUsage().rss]] بعد [[readFile]] + [[split]]، وبعد [[readline]]. اكتب الرقمين والنتيجة.`, done: R`نفس العدد (30000) في الاتنين، والـ RSS حوالي ٢٦٤ MB مقابل ٧٠ MB على ويندوز (٢١٥ و ٦٨ على لينكس). الرقم بتاعك ممكن يختلف شوية بس النسبة قريبة.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[pipeline(createReadStream("nope.log"), createGzip(), createWriteStream("out.gz"))]] جوه try/catch. إيه الـ [[code]]؟ وهل [[out.gz]] هيبقى موجود؟`, done: R`[[ENOENT]]، و [[out.gz]] موجود وحجمه 0: الـ writable اتفتح قبل ما الـ readable يفشل. ضفت [[rm("out.gz", { force: true })]] في الـ catch.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[createReadStream("nope.log").pipe(createWriteStream("out2.txt"))]] من غير أي [[on("error")]]. شغّله، وبعدين صلّحه بـ [[pipeline]].`, done: R`القديم وقع بـ [[Unhandled 'error' event]] و ENOENT و exit 1، والجديد مسك الخطأ في catch وطبع رسالة واحدة واضحة.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[node lines-bad.mjs | head -1]] بيطلّع stack trace. زوّد معالج [[EPIPE]] واتأكد من الـ exit code.`, done: R`قبل: [[Error: EPIPE: broken pipe, write]] على ويندوز و [[Error: write EPIPE]] على لينكس و exit 1. بعد: [[line 1]] بس و exit 0 على الاتنين.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[grep.mjs <word> [file]]]: لو فيه ملف يقراه بـ stream، ولو مفيش يقرا من [[process.stdin]]، ويطبع السطور اللي فيها الكلمة ورقم السطر.`, done: R`[[node grep.mjs ERROR big.log | head -3]] بيطبع ٣ سطور ويقفل بـ exit 0، و [[type big.log | node grep.mjs ERROR]] (أو [[cat]]) بيدّي نفس الناتج، والذاكرة تحت ١٠٠ MB.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** من [[big.log]]: طلّع متوسط [[took]] وأبطأ ٥ requests من غير ما تحط كل السطور في array. الأبطأ ٥ بتتحفظ في array طوله ٥ بس.`, done: R`الأبطأ كلهم [[took 899ms]] (requests رقم 899 و 1799 و 2699 و 3599 و 4499)، والمتوسط 449.44ms، والذاكرة زي الـ readline العادي.` },
          ],
          deep: {
            why: R`أول مرة سيرفر أو سكربت بيقرا ملف عميل ٢ GB أو لوج شهر كامل، [[readFile]] بيوقّعه بـ «heap out of memory» أو [[ERR_STRING_TOO_LONG]]. والـ streams هي الطريقة اللي Node نفسه بيشتغل بيها: الـ request والـ response، والـ child_process stdout، والـ sockets كلهم streams، فلازم تفهمها عشان تفهم أي حاجة فيها شبكة.`,
            how: R`الـ Readable جواه buffer بحد اسمه [[highWaterMark]] (٦٤ KB للملفات، ١٦ KB للـ objects العادية). لما حد بيقرا (بـ [[for await]] أو [[pipe]] أو حدث [[data]]) الـ stream بيملا الـ buffer تاني من المصدر. والـ Writable ليه buffer برضه: [[write()]] بيحط فيه ويرجّع [[true]] لو لسه تحت الحد و [[false]] لو عدّاه، وحدث [[drain]] بيقول «فضيت». [[pipeline]] بيربط ده ببعضه: بيوقّف القراية لما الكتابة متأخرة، ويكمّل لما [[drain]] ييجي، ولو أي حتة رمت error بيعمل [[destroy]] للكل ويرفض الـ promise. و [[readline]] بيلم الحتت لحد ما يلاقي [[\n]] ويطلّع سطر كامل.`,
            when: R`أي ملف مش عارف حجمه: لوجات، و CSV من عميل، و backups، وملفات مرفوعة. ونسخ أو ضغط أو تشفير ملف ([[createGzip]] و [[createCipheriv]])، وأي بيانات بتتنقل بين الشبكة والديسك (تنزيل ملف لـ disk، أو رفع ملف من disk). ومش محتاجها لملف config صغير، أو JSON لازم تقراه كله عشان تعمله parse.`,
            mistakes: R`[[.pipe()]] من غير ما تمسك الأخطاء على كل stream. و [[chunk.toString()]] على حتة فيها عربي مقطوع (بيطلع [[�]]). و [[split("\n")]] على الحتة نفسها فالسطر اللي في الآخر بيتقسم نصين. و [[write()]] في loop من غير ما تبص على الـ [[false]]. وتنسى إن [[createWriteStream]] بيعمل الملف حتى لو المصدر فشل. وأداة CLI من غير معالج EPIPE.`,
          },
          sol: R`[[node logs.mjs]] طبع [[errors: 30000]] و [[gzip done, rss MB: 84]] على ويندوز (102 في Docker)، و [[big.log.gz]] = 7510170 بايت. ونسخة [[readFile]] على نفس الملف وصلت ٢٦٤ MB. وعلى ملف مش موجود: [[ENOENT]] و exit 1. لو استخدمت [[pipeline]] للضغط لوحده، الملف الناتج بيفضل بحجم 0 بعد الفشل.`,
          solCode: R`import { rm } from "node:fs/promises";
try {
  await pipeline(createReadStream(file), createGzip(), createWriteStream(file + ".gz"));
} catch (err) {
  await rm(file + ".gz", { force: true });
  console.error("فشل:", err.code, err.message);
  process.exitCode = 1;
}`,
          flag: "script",
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import { createReadStream, createWriteStream, writeFileSync, readFileSync } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip, gunzipSync } from "node:zlib";
import { createInterface } from "node:readline";
let text = "";
for (let i = 0; i < 1000; i++) text += "2026-11-03 " + (i % 50 === 0 ? "ERROR" : "INFO") + " request " + i + "\n";
writeFileSync("app.log", text);
let errors = 0;
for await (const line of createInterface({ input: createReadStream("app.log"), crlfDelay: Infinity })) if (line.includes(" ERROR ")) errors++;
console.log("errors:", errors);
await pipeline(createReadStream("app.log"), createGzip(), createWriteStream("app.log.gz"));
console.log("same after gunzip:", gunzipSync(readFileSync("app.log.gz")).toString() === text);
try { await pipeline(createReadStream("nope.log"), createGzip(), createWriteStream("x.gz")); } catch (err) { console.log("pipeline failed:", err.code); }`, expect: [R`errors: 20`, R`same after gunzip: true`, R`pipeline failed: ENOENT`] },
          ],
        },
        {
          cmd: "ملف gz كبير سطر سطر",
          title: R`ملف 14 ميجا جواه 700: اقراه مضغوط، سطر سطر، ومن غير ما تاخد القيمة الغلط`,
          pre: ["node/streams و pipeline", "files/.jsonl"],
          learn: R`تدوّر في ملف JSONL مضغوط أكبر من الذاكرة من غير ما تفكّه على الهارد، وتمسك الملف الناقص، وتعرف إمتى التسريع مالوش لازمة.`,
          out: R`نص مليون سطر في حوالي 5 ثواني و 94 ميجا رام، بدل 2307.`,
          desc: R`مورّد بعتلك قايمة منتجاته: [[feed.jsonl.gz]]، 14 ميجا. كل سطر منتج. عايز سعر تلات منتجات بس.

لو فكّيته هياخد 700 ميجا على الهارد. ولو قريته كله في الذاكرة هياخد 2.3 جيجا، ومع ملف أكبر شوية Node بيرفض خالص. وفيه فخ تالت أهدى: هتلاقي المنتج، وبسعر منتج تاني.`,
          example: R`import fs from "node:fs";
import { createInterface } from "node:readline";
import { createGunzip } from "node:zlib";
const input = fs.createReadStream("feed.jsonl.gz").pipe(createGunzip());
let count = 0;
for await (const line of createInterface({ input, crlfDelay: Infinity })) count++;
console.log(count);`,
          try: R`قبل ما تفتح أي [[.gz]]: [[gzip -l file.gz]] يقولك حجمه بعد الفك، و [[zcat file.gz | head -1]] يوريك أول سطر. (من Git Bash أو Linux. صور Alpine فيها gzip مختصر مفيهوش [[-l]]. ولو الملف أكبر من 4 جيجا بعد الفك، الرقم في نسخ gzip القديمة بيطلع غلط.)`,
          flag: "script",
          deep: {
            why: R`ملفات البيانات الكبيرة بتتوزّع مضغوطة، والنسبة بتفرق جدًا: قسنا ملفات كود وتوثيق وطلعت حوالي 3 مرات، ولوج سيرفر متولّد 9 مرات، وملف الدرس (وصفه متكرر) 50 مرة. فحجم الملف اللي نزّلته مبيقولش حاجة عن اللي هيحصل للذاكرة.`,
            how: R`[[createReadStream]] بيقرا حتة، و [[createGunzip]] بيفكّها، و [[readline]] بيقصّها سطور. الحتة بتترمي قبل ما اللي بعدها تيجي، فالذاكرة ثابتة مهما كبر الملف.

و JSONL معمولة للحكاية دي: كل سطر JSON كامل لوحده. ملف JSON واحد كبير (array) مينفعش معاه كده من غير مكتبة.`,
            when: R`تصدير داتابيز، لوج قديم متقلّم، قواميس وقوايم مورّدين، أي [[.jsonl.gz]] أو [[.csv.gz]] أو [[.log.gz]].`,
            mistakes: R`[[gunzipSync]] على ملف متعرفش حجمه. regex بياخد أول [[name]] في السطر. تنسى إن [[.pipe]] مبيوصّلش الأخطاء. وتكتب فلتر «للسرعة» من غير ما تقيس.`
          },
          teach: R`## الملف

~~~js make.mjs (بيعمل ملف زي بتاع المورّد)
import fs from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const count = Number(process.argv[2] ?? 500_000);
const KINDS = ["دفتر", "قلم", "شنطة", "مسطرة", "مقلمة"];
const name = (i) => $__bt$__{KINDS[i % 5]} $__{i}$__bt;

function* lines() {
  for (let i = 0; i < count; i++) {
    const near = [1, 2, 3].map((d) => ({ id: (i + d) % count, name: name((i + d) % count) }));
    const item = { id: i, near, name: name(i), price: 500 + ((i * 37) % 9000), stock: (i * 7) % 40, about: "وصف طويل للمنتج. ".repeat(40) };
    yield JSON.stringify(item) + "\n";
  }
}
await pipeline(Readable.from(lines()), createGzip({ level: 6 }), fs.createWriteStream("feed.jsonl.gz"));
~~~

شغّله بـ [[node make.mjs]] (وبعدين هنعمل ملف أكبر بـ [[node make.mjs 750000]]).

~~~text أول سطر
{"id":0,"near":[{"id":1,"name":"قلم 1"},{"id":2,"name":"شنطة 2"},{"id":3,"name":"مسطرة 3"}],"name":"دفتر 0","price":500,…}
~~~

~~~text gzip -l feed.jsonl.gz
         compressed        uncompressed  ratio uncompressed_name
           14098705           699758336  98.0% feed.jsonl
~~~

---

## الطريقة اللي بتقع

~~~js whole.mjs
import fs from "node:fs";
import { gunzipSync } from "node:zlib";

const text = gunzipSync(fs.readFileSync("feed.jsonl.gz")).toString("utf8");
console.log(text.split("\n").length);
console.log(Math.round(process.resourceUsage().maxRSS / 1024), "ميجا");
~~~

على 500 ألف سطر بتشتغل، وبتاخد **2307 ميجا**. على 750 ألف ([[node make.mjs 750000]]، والملف المضغوط 21 ميجا بس):

~~~text
Error: Cannot create a string longer than 0x1fffffe8 characters
  code: 'ERR_STRING_TOO_LONG'
~~~

الـ string في Node ليه حد: حوالي 536 مليون حرف. رام أكتر مش هتحلها.

---

## سطر سطر

~~~js lines.mjs
import fs from "node:fs";
import { createInterface } from "node:readline";
import { pipeline } from "node:stream";
import { createGunzip } from "node:zlib";

export function lines(file) {
  const input = pipeline(fs.createReadStream(file), createGunzip(), () => {});
  return createInterface({ input, crlfDelay: Infinity });
}
~~~

ليه [[pipeline]] مش [[.pipe]] زي المثال اللي فوق؟ [[.pipe]] بتوصّل البيانات بس. لو الملف مش موجود، الـ error بيطلع من [[createReadStream]]، ومحدش سامعه، فالبرنامج بيقع حتى لو حاطط [[try]]. [[pipeline]] بتوصّل الأخطاء كمان. (التمرين التاني.)

---

## الفخ: لقيت المنتج، بسعر غيره

عايزين تلات منتجات من نص مليون. الفكرة: [[JSON.parse]] لكل سطر خسارة، ناخد الاسم بـ regex الأول ونعمل parse للمطلوب بس.

~~~js find.mjs
import { lines } from "./lines.mjs";

const wanted = new Set(["دفتر 77000", "قلم 123456", "مقلمة 499999"]);
const mode = process.argv[2];
const start = performance.now();
let parsed = 0, read = 0;
const found = [];

for await (const line of lines("feed.jsonl.gz")) {
  read++;
  if (mode === "first") {
    const name = line.match(/"name":"([^"]*)"/)?.[1]; // أول name في السطر
    if (!wanted.has(name)) continue;
  } else if (mode === "last") {
    const name = line.match(/\],"name":"([^"]*)","price"/)?.[1]; // name بتاع المنتج نفسه
    if (!wanted.has(name)) continue;
  } else if (mode === "count") continue; // قراية وفك ضغط بس
  const item = JSON.parse(line);
  parsed++;
  if (mode !== "all" || wanted.has(item.name)) found.push(item);
}

const s = ((performance.now() - start) / 1000).toFixed(1);
const mb = Math.round(process.resourceUsage().maxRSS / 1024);
console.log($__bt$__{mode}: قرا $__{read}، عمل parse لـ $__{parsed}، $__{s} ثانية، $__{mb} ميجا$__bt);
for (const f of found) console.log("  ", f.id, f.name, f.price);
~~~

~~~text
node find.mjs all
all: قرا 500000، عمل parse لـ 500000، 4.8 ثانية، 93 ميجا
   77000 دفتر 77000 5500
   123456 قلم 123456 5372
   499999 مقلمة 499999 5463

node find.mjs first
first: قرا 500000، عمل parse لـ 3، 5.4 ثانية، 94 ميجا
   76999 مقلمة 76999 5463
   123455 دفتر 123455 5335
   499998 مسطرة 499998 5426
~~~

[[first]] رجّع تلات نتايج، من غير error، وكلهم **غلط**. أول [["name"]] في السطر مش اسم المنتج: ده اسم أول منتج في [[near]] (المنتجات القريبة). فلقى «دفتر 77000» جوه سطر المنتج اللي قبله.

العدد كان مظبوط (3 من 3)، وده اللي بيخلّيها تعدّي. اللي بيمسكها: اطبع الاسم اللي **رجع** وقارنه باللي طلبته.

[[last]] بيثبّت المكان: [[],"name":"…","price"]] يعني الاسم اللي بعد القايمة وقبل السعر. بيرجّع الصح.

---

## طب الفلتر وفّر إيه؟

~~~text تلات مرات لكل واحد، على نفس الجهاز
count (فك وقراية بس، ولا parse)    5.2   5.7   6.4 ثانية
all   (parse لكل سطر)              4.6   4.8   5.2
last  (parse لـ 3 بس)              5.3   5.3   12.0
~~~

(الـ 12 دي الجهاز كان مشغول فيها بحاجة تانية. عشان كده بنقيس كذا مرة، وبنقارن **أقل** رقم في كل صف.)

**ولا حاجة.** الوقت كله في فك الضغط وتقطيع السطور، و [[JSON.parse]] مش باين جنبهم. يعني كتبنا regex حسّاس لترتيب المفاتيح، واتحمّلنا خطر النتيجة الغلط، ومكسبناش ثانية.

**فاستخدم [[all]].** الفلتر يستاهل لو السطر نفسه كبير جدًا، أو الـ parse بيطلّع آلاف الـ objects في السطر. قيس الأول بـ [[count]]: ده تقريبًا أحسن رقم ممكن توصله. لو [[all]] قريب منه، مفيش حاجة تتسرّع. (عندنا [[all]] طلع حتى أسرع سِنّة من [[count]]، واتكرر لما أعدنا القياس. السبب مقسناهوش، بس المعنى واحد: وقت الـ parse أصغر من فرق القياس.)`,
          lines: [
            R`قراية الملف حتة حتة.`,
            R`بيقطّع أي stream لسطور، حتى لو السطر مقسوم بين حتتين.`,
            R`بيفك gzip وهو ماشي.`,
            R`الملف المضغوط داخل، والنص المفكوك طالع. مفيش ملف مؤقت على الهارد.`,
            R`عدّاد السطور، بيبدأ من صفر وبيزيد مع كل سطر.`,
            R`لفّة على السطور واحد واحد. [[crlfDelay]] عشان سطور ويندوز ([[\r\n]]) تتحسب سطر واحد.`,
            R`عدد السطور في الآخر.`,
          ],
          sol: R`[[zcat]] و [[head]] مع بعض مش بيفكّوا الملف كله: [[head]] بيقفل بعد أول سطر، و [[zcat]] بيقف.

الأرقام من [[node:24-alpine]]، والوقت بيتغيّر من تشغيلة لتشغيلة وهتلاقيه مختلف عندك. قارن الأنماط ببعض على نفس الجهاز.`,
          practice: [
            { lvl: 'سريع', t: R`**تستاهل؟** زميلك عنده نفس الأداة على ملف تاني وقاس: [[count]] خد 6 ثواني، و [[all]] خد 41، و [[last]] خد 7. نصيحتك ليه زي نصيحة الدرس؟ والملف ده شكله إيه غالبًا؟`, done: R`قرار بالأرقام، وتخمين لشكل السطر.`, sol: R`لأ، هنا العكس. الـ parse بياخد 35 ثانية من 41، والفلتر بيشيلهم تقريبًا كلهم. يستاهل.

الشكل المتوقع: سطور فيها objects كتير متداخلة (قاموس فيه كل تصريفات الكلمة مثلًا)، مش نص طويل. النص الطويل [[JSON.parse]] بيعدّيه بسرعة؛ الـ objects الكتير هي اللي بتكلّف.

والشرط زي ما هو: الـ regex يثبّت المكان، وتقارن الاسم بعد الـ parse. سطر واحد: [[if (item.name !== name) throw …]]. (أرقام التمرين افتراضية، مش من المعمل.)` },
            { lvl: 'تطبيق', t: R`**تلات ملفات بايظة:** ملف مقطوع من النص، وملف مش موجود، وملف اسمه [[.gz]] وهو نص عادي. الأداة تقول لكل واحد: وقفت بعد كام سطر، وإيه الكود. جرّبها مرة بـ [[lines.mjs]]، ومرة بنسخة فيها [[.pipe]].`, done: R`بـ [[pipeline]] التلاتة اتقالوا بهدوء، وبـ [[.pipe]] واحد فيهم وقّع البرنامج رغم الـ [[try]].`, sol: R`~~~bash
head -c 5000000 feed.jsonl.gz > cut.jsonl.gz
echo '{"id":1}' > plain.jsonl.gz
~~~

~~~js cut.mjs
const { lines } = await import(process.argv[2]);

let read = 0;
try {
  for await (const line of lines(process.argv[3])) read++;
  console.log($__btخلص: $__{read} سطر$__bt);
} catch (e) {
  console.log($__btالملف ناقص بعد $__{read} سطر: $__{e.code}$__bt);
  process.exitCode = 1;
}
~~~

~~~text
node cut.mjs ./lines.mjs cut.jsonl.gz      الملف ناقص بعد 177505 سطر: Z_BUF_ERROR
node cut.mjs ./lines.mjs missing.gz        الملف ناقص بعد 0 سطر: ENOENT
node cut.mjs ./lines.mjs plain.jsonl.gz    الملف ناقص بعد 0 سطر: Z_DATA_ERROR
~~~

بـ [[fs.createReadStream(file).pipe(createGunzip())]] الأول والتالت نفس الناتج، والتاني:

~~~text
      throw er; // Unhandled 'error' event
Error: ENOENT: no such file or directory, open 'missing.gz'
~~~

والملف المقطوع هو الأخطر: **177505 سطر سليم وصلوا قبل الـ error**. لو بتكتب في داتابيز وانت ماشي، نص الشغل اتسجّل. اكتب في مكان مؤقت، وبدّله في الآخر لو الملف خلص سليم.` },
            { lvl: 'تحدي', t: R`**قراية وكتابة مع بعض:** طلّع ملف [[empty.jsonl.gz]] فيه المنتجات اللي خلصت ([[stock]] بصفر) بالاسم والسعر بس، وفي نفس المرور اطبع لكل نوع: كام منتج وكام خلصان. من غير array فيها كل المنتجات.`, done: R`ملف جديد عدده 12500 سطر، والرام تحت 200 ميجا.`, sol: R`~~~js empty.mjs
import fs from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";
import { lines } from "./lines.mjs";

const groups = {};

async function* outOfStock() {
  for await (const line of lines("feed.jsonl.gz")) {
    const { id, name, price, stock } = JSON.parse(line);
    const kind = name.split(" ")[0];
    const g = (groups[kind] ??= { count: 0, empty: 0 });
    g.count++;
    if (stock > 0) continue;
    g.empty++;
    yield JSON.stringify({ id, name, price }) + "\n";
  }
}

await pipeline(Readable.from(outOfStock()), createGzip(), fs.createWriteStream("empty.jsonl.gz"));
console.table(groups);
console.log(Math.round(process.resourceUsage().maxRSS / 1024), "ميجا");
~~~

~~~text
┌─────────┬────────┬───────┐
│ (index) │ count  │ empty │
├─────────┼────────┼───────┤
│ دفتر    │ 100000 │ 12500 │
│ قلم     │ 100000 │ 0     │
│ شنطة    │ 100000 │ 0     │
│ مسطرة   │ 100000 │ 0     │
│ مقلمة   │ 100000 │ 0     │
└─────────┴────────┴───────┘
92 ميجا
~~~

~~~text zcat empty.jsonl.gz | wc -l
12500
~~~

- **generator بيطلّع السطر المطلوب بـ [[yield]]:** [[pipeline]] بتسحب منه على قد ما الهارد بيقدر يكتب. لو الكتابة أبطأ، القراية بتستنى، فالذاكرة متتمليش.
- **الملخّص في نفس اللفّة:** مرور واحد على 700 ميجا بدل اتنين.
- **التأكيد من بره:** [[zcat | wc -l]] عدّ الملف الناتج، ونفس الرقم في الجدول. (كل الخلصان دفاتر، صدفة من طريقة عمل الملف.)` },
          ],
          ref: [
            { t: "Node.js: zlib", url: "https://nodejs.org/api/zlib.html" },
            { t: "Node.js: stream.pipeline()", url: "https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback" },
            { t: "Node.js: readline, read a file line by line", url: "https://nodejs.org/api/readline.html#example-read-file-stream-line-by-line" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: "import { gzipSync, createGunzip } from 'node:zlib';\nimport { Readable } from 'node:stream';\nimport { createInterface } from 'node:readline';\nconst text = '{\"near\":[{\"name\":\"b\"}],\"name\":\"a\",\"price\":5}\\n'.repeat(3);\nlet n = 0, first = '';\nfor await (const line of createInterface({ input: Readable.from([gzipSync(text)]).pipe(createGunzip()) })) { n++; first = line.match(/\"name\":\"([^\"]*)\"/)[1]; }\nconsole.log(n, first, JSON.parse(text.split('\\n')[0]).name);", expect: ["3 b a"] },
          ],
        },
        {
          cmd: "event loop",
          title: "مين بيتنفّذ الأول، وليه سطر واحد تقيل بيوقّف السيرفر كله",
          desc: R`Node بيشغّل الـ JavaScript بتاعك على **thread واحد**. الـ event loop هو اللف اللي بيعمله Node: يخلّص الكود اللي شغال دلوقتي للآخر، وبعدين يشوف مين جاهز (timer وقته جه، أو ملف خلص يتقري، أو request وصل) وينادي الـ callback بتاعه، وهكذا لحد ما مفيش حاجة فاضلة فيخرج.

النتيجة الأولى: **الكود الـ sync بيخلص الأول دايمًا**، وبعده الـ microtasks ([[process.nextTick]] و [[.then]] بتاع الـ promises)، وبعدهم المراحل: timers ([[setTimeout]]) ← I/O (الملفات والشبكة) ← check ([[setImmediate]]).

النتيجة التانية والأهم: أي حساب تقيل في callback (loop على مليون عنصر، أو [[JSON.parse]] لملف ضخم، أو regex بيلف) **بيوقّف كل حاجة**: ولا request بيترد ولا timer بيشتغل لحد ما يخلص. في التجربة تحت، timer طالب 100ms اشتغل بعد 500ms عشان loop واحد.

والنتيجة التالتة: الـ [[await]] ورا بعض بيستنى كل واحد يخلص، و [[Promise.all]] بيشغّلهم مع بعض: ٣ طلبات كل واحد 200ms خدوا 609ms ورا بعض و 202ms مع بعض.`,
          example: R`import { readFile } from "node:fs";

console.log("1 sync start");
setTimeout(() => console.log("5 setTimeout 0"), 0);
setImmediate(() => console.log("6 setImmediate"));
Promise.resolve().then(() => console.log("4 promise.then"));
process.nextTick(() => console.log("3 nextTick"));
readFile(import.meta.filename, () => {
  console.log("7 readFile callback");
  setTimeout(() => console.log("9 timeout inside I/O"), 0);
  setImmediate(() => console.log("8 immediate inside I/O"));
});
console.log("2 sync end");`,
          lines: [
            R`[[readFile]] نسخة الـ callback من [[node:fs]]: هنستخدمها عشان نشوف callback جاي من مرحلة الـ I/O.`,
            R`كود sync عادي: بيتطبع على طول، أول حاجة.`,
            R`[[setTimeout(fn, 0)]] مش «دلوقتي»: معناها «في مرحلة الـ timers الجاية، بعد صفر ms على الأقل». فبيستنى الكود الحالي والـ microtasks.`,
            R`[[setImmediate]] بيتحط في مرحلة الـ check، اللي بتيجي بعد مرحلة الـ I/O في كل لفة.`,
            R`[[Promise.resolve().then(fn)]] microtask: بيتنفّذ أول ما الكود الـ sync الحالي يخلص، قبل أي timer.`,
            R`[[process.nextTick]] microtask بتاع Node: قايمة لوحدها. في ملف CommonJS بتتنفّذ قبل الـ promises، وفي ES module ([[.mjs]]) بتيجي بعدهم (شوف الشرح).`,
            R`بنطلب نقرا الملف ده نفسه ([[import.meta.filename]] مساره)، والـ callback هيتنادى في مرحلة الـ I/O لما القراية تخلص.`,
            R`جوه callback الـ I/O: بنطبع إننا وصلنا هنا.`,
            R`timer جديد اتعمل وإحنا في مرحلة الـ I/O: لازم يستنى اللفة الجاية عشان مرحلة الـ timers عدّت خلاص.`,
            R`immediate جديد من جوه الـ I/O: مرحلة الـ check جاية على طول بعد الـ I/O في نفس اللفة، فده بيسبق الـ timer اللي فوقه **دايمًا**.`,
            R`قفلة الـ callback بتاع [[readFile]].`,
            R`آخر سطر sync: بيتطبع تاني حاجة، قبل كل الـ callbacks اللي فوقه رغم إنه مكتوب تحتهم.`,
          ],
          teach: R`## السكربت بيعمل إيه؟

بيسجّل callbacks في كل الأماكن اللي Node بيأجّل فيها الشغل، وكل واحدة بتطبع رقم. الأرقام هي الترتيب اللي هيحصل فعلًا، مش ترتيب السطور في الملف. اتشغّل ٣٠ مرة على Node 24.22.1 (ويندوز) و ٣٠ مرة على Node 22.23.3 ([[docker run --rm node:22-slim]]).

---

## ١. الصورة: لفة واحدة من الـ event loop

~~~text
   الكود الـ sync كله (الملف من أوله لآخره)
           │
           ▼
   microtasks: nextTick  ثم  promises  (لحد ما يفضوا خالص)
           │
   ┌───────▼────────┐
   │ timers          │  setTimeout / setInterval اللي وقتها جه
   │ pending         │  callbacks نظام متأجلة
   │ poll (I/O)      │  ملفات، شبكة، child_process — وبيستنى هنا لو مفيش حاجة تانية
   │ check           │  setImmediate
   │ close           │  socket.on("close") وما شابه
   └───────┬────────┘
           │  (بعد كل callback: microtasks تاني)
           └──► لفة جديدة، لحد ما مفيش timers ولا I/O ولا handles فاضلة → Node يخرج
~~~

---

## ٢. الناتج

~~~text اتشغّل: node loop.mjs
1 sync start
2 sync end
4 promise.then
3 nextTick
5 setTimeout 0
6 setImmediate
7 readFile callback
8 immediate inside I/O
9 timeout inside I/O
~~~

### الحاجة الأولى الغريبة: 4 قبل 3

في ملف [[.mjs]] الـ promise طلع قبل [[nextTick]]. السبب: الـ ES module نفسه بيتشغّل جوه promise job، فلما الكود الـ sync يخلص Node بيكمّل قايمة الـ promises الأول، وبعدين يفضّي قايمة الـ nextTick. نفس الملف كـ CommonJS ([[loop.cjs]] بـ [[require]] و [[__filename]]):

~~~text اتشغّل: node loop.cjs
1 sync start
2 sync end
3 nextTick
4 promise.then
~~~

الاتنين على Node 24 و 22. يعني متبنيش كود بيعتمد على الترتيب بين الاتنين.

### الحاجة التانية: 5 و 6 مش مضمونين

~~~text ٣٠ تشغيل على ويندوز
  27 مرة:  5 setTimeout 0  ثم  6 setImmediate
   3 مرات: 6 setImmediate  ثم  5 setTimeout 0
~~~

وعلى لينكس الـ ٣٠ طلعوا 5 قبل 6، بس ده مش ضمان. السبب: [[setTimeout(fn, 0)]] فعليًا 1ms، ولو اللفة الأولى بدأت قبل ما الـ 1ms تعدّي الـ timer مش جاهز، فالـ immediate يسبقه.

### والحاجة المضمونة: 8 قبل 9 دايمًا

جوه callback الـ I/O، الـ check (immediate) جاي على طول في نفس اللفة، والـ timers في اللفة الجاية. لو عايز «بعد الـ I/O على طول» استخدم [[setImmediate]].

---

## ٣. الـ blocking: قسناه

~~~js block.mjs
const start = performance.now();
setTimeout(() => console.log("timer wanted 100ms, ran after", Math.round(performance.now() - start), "ms"), 100);
const end = Date.now() + 500;
while (Date.now() < end) {}
~~~

~~~text الناتج (ويندوز ولينكس)
timer wanted 100ms, ran after 500 ms
~~~

الـ [[while]] ده هو أي حساب تقيل. لو ده سيرفر، كل request وصل في النص ده استنى نص ثانية. وتقدر تقيسه في الإنتاج بـ [[monitorEventLoopDelay]]:

~~~js
import { monitorEventLoopDelay } from "node:perf_hooks";
const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();
// ... الشغل ...
h.disable();
console.log("max:", Math.round(h.max / 1e6), "ms  p50:", Math.round(h.percentile(50) / 1e6), "ms");
~~~

~~~text الناتج مع نفس الـ loop
max: 500 ms  p50: 16 ms      (ويندوز)
max: 508 ms  p50: 10 ms      (لينكس)
~~~

الأرقام بالـ nanoseconds فبنقسم على مليون. [[max]] كبير يعني فيه حاجة بتوقّف الـ loop، والحل في درس [[worker_threads]] أو تقسيم الشغل.

### nextTick ممكن يجوّع الـ loop

~~~js
let n = 0;
setTimeout(() => console.log("timeout after", n, "ticks"), 0);
(function spin() { if (++n < 1e6) process.nextTick(spin); })();
~~~

~~~text الناتج
timeout after 1000000 ticks, 94 ms
~~~

الـ timer اللي طالب صفر استنى مليون nextTick: قايمة الـ microtasks لازم تفضى قبل أي مرحلة. لو الـ spin ده من غير حد، الـ timer عمره ما هيشتغل.

---

## ٤. async: ورا بعض ولا مع بعض؟

~~~js
import { setTimeout as sleep } from "node:timers/promises";
for (const ms of [200, 200, 200]) await sleep(ms);           // ورا بعض
await Promise.all([200, 200, 200].map((ms) => sleep(ms)));   // مع بعض
~~~

~~~text الناتج
sequential: 609 ms
Promise.all: 202 ms
~~~

| الأداة | بتعمل إيه | لو واحد فشل |
|---|---|---|
| [[await]] ورا بعض | الواحد يستنى اللي قبله | بيقف عنده |
| [[Promise.all]] | الكل مع بعض | بيرفض **فورًا** بأول خطأ ([[all rejects: fast fail]] حتى والتاني لسه شغال) |
| [[Promise.allSettled]] | الكل مع بعض | بيستنى الكل، وكل واحد [[fulfilled]] أو [[rejected]] |
| [[Promise.race]] / [[any]] | أول واحد يخلص / أول واحد ينجح | — |

استخدم «ورا بعض» لما كل خطوة محتاجة نتيجة اللي قبلها، أو لما مش عايز تضرب سيرفر بـ ١٠٠٠ request مرة واحدة. و [[Promise.all]] لحاجات مستقلة.

---

## ٥. promise محدش مسكه

~~~bash
node -e "Promise.reject(new Error('r'))"; echo $?
~~~

بيطبع الخطأ وبيخرج بـ 1 (من Node 15). و [[process.on("unhandledRejection")]] ينفع للوج قبل الخروج، مش عشان تكمّل كأن مفيش حاجة.

---

## الخلاصة

- الكود الـ sync بيخلص الأول، وبعده الـ microtasks، وبعدهم المراحل.
- متعتمدش على الترتيب بين [[setTimeout(0)]] و [[setImmediate]] في الملف الرئيسي، ولا بين [[nextTick]] والـ promises.
- أي حساب تقيل = السيرفر واقف. قيسه بـ [[monitorEventLoopDelay]]، وانقله لـ worker.
- [[Promise.all]] للحاجات المستقلة، و [[allSettled]] لما عايز نتيجة الكل حتى لو فيه فشل.`,
          try: R`احفظ المثال كـ [[loop.mjs]] وشغّله ١٠ مرات واكتب أي ترتيب اتغيّر. بعدين اعمل منه [[loop.cjs]] (بـ [[require]] و [[__filename]]) وقارن مكان [[nextTick]]. وبعدين زوّد قبل آخر سطر [[const end = Date.now() + 300; while (Date.now() < end) {}]] وقيس الـ timer اتأخر قد إيه.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب الترتيب اللي هيتطبع من [[console.log("A"); setTimeout(() => console.log("B")); Promise.resolve().then(() => console.log("C")); console.log("D")]] قبل ما تشغّله.`, done: R`[[A D C B]]: الـ sync الأول، وبعده الـ promise (microtask)، وبعده الـ timer.` },
            { lvl: 'سريع', t: R`**قارن وقيس:** شغّل [[loop.mjs]] و [[loop.cjs]] وقارن أول ٤ سطور.`, done: R`الـ mjs: [[4 promise.then]] قبل [[3 nextTick]]، والـ cjs: [[3]] قبل [[4]]. على Node 24.22.1 و 22.23.3 الاتنين.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** سيرفر [[node:http]] فيه [[/slow]] بيعمل [[while]] لمدة ثانيتين و [[/fast]] بيرد على طول. افتح [[/slow]] وبعده [[/fast]] على طول من ترمنال تاني بـ [[curl -w "%{time_total}"]].`, done: R`[[/fast]] (اتبعت بعد [[/slow]] بـ 0.2 ثانية) خد 1.78 ثانية مش أجزاء من الثانية: الاستنا مكانش في [[/fast]]، كان في الـ loop الواقف. وبعد ما نقلت الحساب لـ worker، [[/fast]] رجع يرد على طول.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** ٣ [[sleep(200)]] ورا بعض مقابل [[Promise.all]]، وبعدين [[Promise.all]] فيه واحد بيرفض بعد 10ms وواحد بيخلص بعد 50ms.`, done: R`609ms مقابل 202ms، و [[Promise.all]] رفض بـ [[fast fail]] من غير ما يستنى الـ 50ms، و [[allSettled]] رجّع [[fulfilled,rejected]].` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[for (const id of ids) results.push(await fetchUser(id))]] لـ ٥٠ يوزر بياخد ١٠ ثواني. خليه يشغّل ٥ في المرة بس (مش ٥٠ مع بعض عشان السيرفر التاني ميقعش) من غير مكتبة.`, done: R`كتبت [[mapLimit(items, 5, fn)]]، و ٥٠ طلب وهمي كل واحد 200ms خدوا حوالي 2026ms (١٠ دفعات)، وعدد اللي شغالين مع بعض عمره ما عدّى ٥ (اطبعه).` },
            { lvl: 'تحدي', t: R`**اشرحها:** ارسم لفة الـ event loop بالمراحل الخمسة والـ microtasks، وحط فيها مكان كل سطر من [[loop.mjs]]، وقول ليه 8 قبل 9 مضمون و 5 و 6 لأ.`, done: R`الرسمة فيها الـ microtasks بعد كل callback، و 8 و 9 في مكانهم (check في نفس اللفة، و timers في اللفة اللي بعدها)، وسبب 5 و 6: الـ timer محتاج 1ms تعدّي قبل أول لفة.` },
          ],
          deep: {
            why: R`أغلب مشاكل الأداء في Node مش «Node بطيء»، دي «حاجة واقفة على الـ thread الوحيد»: [[JSON.parse]] لـ response ضخم، أو [[bcrypt]] sync، أو loop على كل اليوزرز في الذاكرة. والفهم ده هو اللي بيخليك تعرف ليه [[await]] جوه [[for]] بطيء، وليه [[setTimeout]] مش دقيق، وليه السيرفر مبيردش وهو مش واقع.`,
            how: R`Node مبني على libuv: مكتبة C بتلف بالمراحل (timers، و pending callbacks، و poll، و check، و close)، وفي مرحلة الـ poll بتسأل نظام التشغيل (epoll على لينكس، و IOCP على ويندوز، و kqueue على ماك) «إيه اللي جاهز؟». الملفات و DNS وبعض الـ crypto بتتعمل في thread pool جوه libuv (٤ threads افتراضيًا، [[UV_THREADPOOL_SIZE]])، بس الـ callback بتاعها بيرجع للـ thread الرئيسي. وبعد كل callback بيفضّي V8 قايمتين: [[nextTick]] و microtasks الـ promises. والعملية بتخرج لما مفيش أي handle «مربوط» ([[ref]]): timer أو server أو socket، وعشان كده [[timer.unref()]] بيخلي timer ميمنعش الخروج.`,
            when: R`لما سيرفر بيبطأ فجأة تحت الحمل: قيس [[monitorEventLoopDelay]] قبل ما تزوّد سيرفرات. ولما بتكتب لوجيك بيعتمد على الترتيب (cache بيتملى، أو حدث لازم ييجي بعد الـ setup). ولما بتختار بين [[await]] ورا بعض و [[Promise.all]]، وبين [[setImmediate]] و [[setTimeout(0)]] لتقسيم شغل تقيل لحتت صغيرة.`,
            mistakes: R`تفتكر [[setTimeout(fn, 0)]] بيتنفّذ فورًا. أو تحط حساب CPU تقيل جوه request handler. أو [[await]] جوه [[for]] لحاجات مستقلة فتاخد ٥٠ ضعف الوقت. أو [[Promise.all]] على ١٠٠٠٠ request فتوقّع السيرفر التاني. أو [[nextTick]] recursive من غير حد. أو تعتمد على ترتيب [[nextTick]] والـ promises وانت مش عارف الملف ESM ولا CJS. أو [[readFileSync]] جوه سيرفر.`,
          },
          sol: R`الناتج من [[loop.mjs]]: [[1 2 4 3 5 6 7 8 9]] غالبًا، و ٣ مرات من ٣٠ على ويندوز [[6]] قبل [[5]]. و [[loop.cjs]] بيطبع [[3]] قبل [[4]]. والـ busy loop بتاع 300ms بيأخّر الـ setTimeout(0) لحوالي 300ms، وبتاع 500ms أخّر timer الـ 100ms لـ 500ms.`,
          solCode: R`// loop.cjs: نفس الملف بـ CommonJS
const { readFile } = require("node:fs");
console.log("1 sync start");
process.nextTick(() => console.log("3 nextTick"));
Promise.resolve().then(() => console.log("4 promise.then"));
console.log("2 sync end");
// 1 sync start / 2 sync end / 3 nextTick / 4 promise.then`,
          flag: "script",
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import { readFile } from "node:fs";
console.log("1 sync start");
setTimeout(() => console.log("5 setTimeout 0"), 0);
setImmediate(() => console.log("6 setImmediate"));
Promise.resolve().then(() => console.log("4 promise.then"));
process.nextTick(() => console.log("3 nextTick"));
readFile(import.meta.filename, () => {
  console.log("7 readFile callback");
  setTimeout(() => console.log("9 timeout inside I/O"), 0);
  setImmediate(() => console.log("8 immediate inside I/O"));
});
console.log("2 sync end");
// 5 و 6 ترتيبهم مش مضمون في الملف الرئيسي، فبنفحص بس الترتيب المضمون جوه الـ I/O
const seen = []; const log0 = console.log; console.log = (m) => { seen.push(m); log0(m); };
process.on("exit", () => { const at = (k) => seen.findIndex((m) => m.startsWith(k)); log0("inside I/O, immediate before timeout:", at("7 ") < at("8 ") && at("8 ") < at("9 ")); });`, expect: [R`1 sync start
2 sync end
4 promise.then
3 nextTick`, R`inside I/O, immediate before timeout: true`] },
          ],
        },
        {
          cmd: "worker_threads",
          title: "حساب تقيل من غير ما السيرفر يقف",
          desc: R`Node بيشغّل الـ JavaScript بتاعك على thread واحد. أي حساب CPU تقيل (hash كتير، صورة، ملف ضخم بيتعمله parse) بيوقف كل حاجة تانية لحد ما يخلص: ولا request تترد ولا timer يشتغل. [[worker_threads]] بتشغّل الحساب ده على thread تاني ليه event loop بتاعه، وبتكلّمه بـ [[postMessage]].

الدرس ده الفكرة بس. إمتى worker ولا cluster ولا كذا نسخة ورا load balancer في «تاب Backend بـ Node».`,
          example: R`import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

if (isMainThread) {
  const tick = setInterval(() => console.log("main thread still responsive"), 200);
  const worker = new Worker(new URL(import.meta.url), { workerData: 38 });
  worker.once("message", (result) => {
    console.log("fib =", result);
    clearInterval(tick);
  });
  worker.once("error", (err) => console.error("worker crashed:", err));
} else {
  parentPort.postMessage(fib(workerData));
}`,
          try: R`شغّله وعدّ رسايل «still responsive». بعدين اكتب نسخة بتحسب [[fib(38)]] على الـ main thread مباشرة بنفس الـ [[setInterval]]، وقارن. وجرّب 40 بدل 38 في الاتنين.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[setInterval]] كل 100ms بيعدّ، وبعدين [[fib(40)]] على الـ main thread. كام tick حصلت وهو بيحسب؟ وبعدين نفس الحساب في Worker.`, done: R`الـ main: حوالي 1180ms و 0 ticks (كل حاجة وقفت). الـ Worker: نفس الوقت تقريبًا و 11–12 tick: الحساب مبقاش أسرع، الـ main بقى فاضي يرد.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** worker بيبعت [[parentPort.postMessage({ f: () => 1 })]]. إيه الخطأ؟`, done: R`[[DataCloneError: () => 1 could not be cloned.]]: الرسايل بتتنسخ (structured clone)، والدوال مبتتنسخش. ابعت داتا بس.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** بعت [[{ n: 1 }]] للـ worker، وهو غيّره لـ 99 ورجّعه. [[obj.n]] في الـ main كام؟`, done: R`1، والراجع 99: كل جهة معاها نسخة. (لو عايز ذاكرة مشتركة فعلًا: [[SharedArrayBuffer]].)` },
            { lvl: 'تحدي', t: R`**ابني:** pool صغير: [[run(n)]] بيوزّع شغل على [[availableParallelism() - 1]] workers ويرجّع promise، والطابور بيستنى لو كلهم مشغولين. احسب [[fib(35)]] ٨ مرات.`, done: R`الـ ٨ خلصوا في وقت أقل من ٨ × وقت واحدة (اكتب الرقمين)، وworker بيقع بـ [[throw]] بيرفض الـ promise بتاعته بس ومبيوقعش الـ pool.` },
            { lvl: 'تحدي', t: R`**اشرحها:** ليه worker_threads مش حل لـ «السيرفر بطيء عشان بيستنى القاعدة»؟ وإمتى child_process أحسن من worker؟`, done: R`كتبت إن الاستنا I/O مش CPU والـ event loop أصلًا مش واقف فيه، وإن child_process أحسن لما الشغل برنامج تاني (ffmpeg) أو محتاج عزل كامل (crash أو ذاكرة لوحده).` },
          ],
          flag: "script",
          deep: {
            why: R`سيرفر Node بيخدم آلاف الطلبات على thread واحد لأن أغلب الشغل انتظار (قاعدة، network) والانتظار مبيوقفش حاجة. بس request واحد بيعمل حساب تقيل بيوقف كل الباقيين. والـ async مش بيحل ده: [[async function]] فيها حساب sync لسه بتوقف الـ thread.`,
            how: R`[[new Worker(file)]] بيشغّل الملف في thread جديد: V8 isolate لوحده، بذاكرته و event loop بتاعه. في المثال نفس الملف بيشتغل مرتين، و [[isMainThread]] بيفرّق: الـ main بيعمل worker، والـ worker بيحسب.

[[workerData]] بيوصل للـ worker وقت إنشائه، و [[parentPort.postMessage]] بيرجّع النتيجة، والـ main بيستقبلها بـ [[message]] event (EventEmitter تاني). الداتا بتتنسخ (structured clone) مش بتتشارك، زي Web Workers في المتصفح (في «تاب JavaScript»). ولمشاركة فعلية فيه [[SharedArrayBuffer]]، ونادرًا ما تحتاجه.

إنشاء worker ليه تكلفة (عشرات الميلي ثانية وذاكرة)، فلو هتعمل ده مع كل request، استخدم pool (مكتبة زي [[piscina]]) بعدد قريب من [[os.availableParallelism()]].

والـ I/O مش محتاج workers: قراية ملفات و network و queries بتتعمل في الخلفية أصلًا (libuv). الـ worker للـ CPU بس.`,
            when: "حساب CPU أكتر من عشرات الميلي ثانية جوه سيرفر: توليد PDF أو صور في الذاكرة، ضغط، parse لملفات كبيرة، hash كتير. لو ينفع يستنى، job في queue أحسن. ولو عايز كل الـ cores تخدم requests، كذا process (cluster أو pm2 أو كذا container) مش workers.",
            mistakes: R`تستخدم worker لـ I/O (query أو fetch) فتزود تعقيد من غير فايدة. وتعمل worker جديد لكل request. وتفتكر إن الـ objects بتتشارك فتعدّل في object في الـ worker وتستنى التغيير يبان في الـ main.

سؤال انترفيو: «Node single-threaded؟»: الـ JavaScript بتاعك على thread واحد، بس libuv عنده thread pool للـ I/O التقيل (fs و dns و crypto)، و worker_threads بتدّيك threads لكودك.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيحسب [[fib(38)]]، حساب تقيل عن قصد (نص ثانية تقريبًا)، على **thread تاني**. وفي نفس الوقت الـ thread الأساسي بيطبع «لسه برد» كل ٢٠٠ms. لو الرسايل ظهرت والحساب شغال، يبقى الـ main مكانش واقف. والملف واحد بيشتغل مرتين: مرة كـ main ومرة كـ worker.

اتشغّل على ويندوز (Node 24، جهاز ١٦ logical processor) ولينكس ([[docker run --rm node:22-slim]]).

---

## الأول: ليه أصلًا؟

Node بيشغّل الـ JavaScript بتاعك على **thread واحد** (خط تنفيذ واحد). طول ما فيه كود sync شغال، ولا timer يشتغل ولا request تترد. الانتظار (قاعدة أو network) مش مشكلة لأنه بيحصل في الخلفية، إنما **الحساب** بيمسك الـ thread.

---

## ١. الـ import والحساب التقيل

~~~text fib-worker.mjs
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}
~~~

| الاسم | معناه |
|---|---|
| [[Worker]] | class بيعمل thread جديد |
| [[isMainThread]] | [[true]] لو الكود ده شغال في الـ main، [[false]] جوه worker |
| [[parentPort]] | جوه الـ worker: القناة اللي بيكلّم بيها الـ main |
| [[workerData]] | جوه الـ worker: البيانات اللي الـ main بعتها وهو بيعمله |

و [[fib]] (فيبوناتشي): كل رقم = مجموع اللي قبله. [[? :]] (ternary) معناها «لو [[n < 2]] رجّع n، وإلا رجّع المجموع». والدالة بتنادي نفسها مرتين في كل خطوة من غير ما تفتكر نتايج، فعدد النداءات بيتضاعف تقريبًا مع كل رقم: fib(38) عشرات الملايين من النداءات.

---

## ٢. فرع الـ main

~~~text fib-worker.mjs
if (isMainThread) {
  const tick = setInterval(() => console.log("main thread still responsive"), 200);
  const worker = new Worker(new URL(import.meta.url), { workerData: 38 });
  worker.once("message", (result) => {
    console.log("fib =", result);
    clearInterval(tick);
  });
  worker.once("error", (err) => console.error("worker crashed:", err));
}
~~~

- [[setInterval(..., 200)]] اطبع كل ٢٠٠ms. ده «جهاز القياس» بتاعنا. و [[tick]] رقم التايمر عشان نوقفه.
- [[new Worker(new URL(import.meta.url), ...)]]: [[import.meta.url]] مسار الملف الحالي كـ URL ([[file:///...]])، و [[new URL(...)]] بيحوّله object يفهمه Worker. يعني «شغّل **نفس الملف** ده في thread جديد».
- [[{ workerData: 38 }]] ابعت 38 للـ worker.
- [[worker.once("message", ...)]] لما الـ worker يبعت حاجة: اطبعها و [[clearInterval(tick)]] وقّف التايمر. من غير الـ clear العملية مش هتخلص أبدًا.
- [[worker.once("error", ...)]] لو الـ worker وقع (Worker هو EventEmitter، والـ error من غير listener بيوقّع كل حاجة).

## ٣. فرع الـ worker

~~~text fib-worker.mjs
} else {
  parentPort.postMessage(fib(workerData));
}
~~~

نفس الملف، بس هنا [[isMainThread]] = false، فبيدخل الـ else: احسب [[fib(38)]] وابعت النتيجة بـ [[postMessage]]. الحساب ده بيمسك thread الـ worker، مش الـ main.

---

## ٤. النتيجة

~~~bash
node fib-worker.mjs
~~~

~~~text الناتج (ويندوز ولينكس)
main thread still responsive
main thread still responsive
fib = 39088169
~~~

رسالتين: الحساب خد حوالي نص ثانية (الأمر كله [[0.545s]] بـ [[time]] على ويندوز)، والتايمر كل ٢٠٠ms، فلحق يطبع مرتين.

### نفس الحساب على الـ main

~~~text main.mjs
const tick = setInterval(() => console.log("main thread still responsive"), 200);
console.time("fib");
console.log("fib =", fib(38));
console.timeEnd("fib");
clearInterval(tick);
~~~

[[console.time("fib")]] و [[console.timeEnd("fib")]] بيقيسوا الوقت بينهم ويطبعوه بنفس الاسم.

~~~text الناتج
ويندوز:  fib = 39088169
         fib: 388.889ms
لينكس:   fib = 39088169
         fib: 372.542ms
~~~

**ولا رسالة**. التايمر كان المفروض يشتغل مرة على الأقل في الـ ٣٨٠ms، بس الـ thread كان مشغول، وأول ما فضي كنا عملنا [[clearInterval]].

### مع 40

| | worker | main |
|---|---|---|
| رسايل «still responsive» | ٥ | صفر |
| النتيجة | [[fib = 102334155]] | [[fib = 102334155]]، في [[996.997ms]] |

ثانية كاملة السيرفر كان هيبقى ميت فيها لو الحساب على الـ main.

---

## ٥. الداتا بتتنسخ، مش بتتشارك

[[workerData]] و [[postMessage]] بيبعتوا **نسخة** (اسمها structured clone). لو الـ worker عدّل object جاله، الـ main مش هيشوف التعديل. وكل worker عنده ذاكرته و event loop بتاعه، فعمله بياخد وقت وذاكرة؛ لو هتعمل ده مع كل request استخدم pool (مكتبة زي [[piscina]]) بعدد قريب من [[os.availableParallelism()]] (طلعت [[16]] على جهاز التجربة).

---

## ملخص

| الحاجة | فين | بتعمل إيه |
|---|---|---|
| [[new Worker(file, { workerData })]] | main | thread جديد وابعتله داتا |
| [[isMainThread]] | الاتنين | انا فين؟ |
| [[workerData]] | worker | الداتا اللي جاتله |
| [[parentPort.postMessage(x)]] | worker | ابعت للـ main |
| [[worker.on("message")]] | main | استقبل |
| [[worker.on("error")]] | main | الـ worker وقع |

## الخلاصة

- حساب CPU تقيل على الـ main = كل حاجة واقفة. [[async]] قدام الدالة مش بيحل ده.
- worker للحساب بس. الـ I/O (ملفات، network، queries) أصلًا مش بيوقّف حاجة.
- الداتا بتتنسخ، ومتعملش worker جديد لكل request.`,
          lines: [
            R`بيجيب من [[node:worker_threads]]: [[Worker]] تعمل thread جديد، و [[isMainThread]] بتقولك انت في الـ main ولا جوه worker، و [[parentPort]] قناة الـ worker عشان يبعت للـ main، و [[workerData]] الداتا اللي الـ main بعتها وهو بيعمله.`,
            R`دالة fibonacci بالـ recursion من غير ما تحفظ النتايج، فبتاخد ثواني على CPU عمدًا. ده بيمثّل أي حساب تقيل (ضغط صور، تشفير، تحليل ملف كبير) يوقّف السيرفر لو اشتغل في الـ main thread.`,
            R`لو [[n]] أقل من 2 بترجّعه زي ما هو (fib(0)=0 و fib(1)=1)، وإلا بتنادي نفسها مرتين وتجمع. عدد النداءات بيتضاعف مع كل رقم، فـ 38 بيعمل ملايين النداءات.`,
            R`قفلة [[fib]].`,
            R`نفس الملف بيشتغل مرتين: مرة كـ main ومرة جوه الـ worker. [[isMainThread]] بتفرّق بينهم: [[true]] في التشغيل الأول اللي انت عملته بـ [[node]].`,
            R`timer كل 200ms بيطبع إن الـ main لسه بيرد. لو الحساب كان في الـ main الرسالة دي مكانتش هتظهر خالص لحد ما يخلص، لأن الـ main مشغول ومش فاضي للـ timers ولا للطلبات.`,
            R`[[new Worker]] بيشغّل ملف في thread تاني، و [[new URL(import.meta.url)]] هو مسار الملف ده نفسه، فالـ worker بيشغّل نفس الكود. [[workerData: 38]] بيتنسخ ويوصل للـ worker في [[workerData]].`,
            R`[[once("message")]] بيسمع أول رسالة بس من الـ worker، والـ [[result]] هو اللي الـ worker بعته بـ [[postMessage]] (هنا رقم fib). [[once]] لأننا مستنيين نتيجة واحدة، مش بث مستمر.`,
            R`بيطبع النتيجة اللي جت من الـ worker: [[fib = 39088169]]. الرقم اتحسب في thread تاني والـ main فضل يطبع رسايله في نفس الوقت.`,
            R`بيوقّف الـ timer، لأن طول ما فيه [[setInterval]] شغال البرنامج مش هيخلص لوحده. الـ worker نفسه بيخلص لما الكود بتاعه يخلص.`,
            R`قفلة الـ callback بتاع [[message]].`,
            R`لو حصل error جوه الـ worker (مثلًا exception في الحساب)، بيوصل هنا كـ [[error]] بدل ما يوقّع الـ main. من غير الـ listener ده، error الـ worker بيوقّع العملية كلها.`,
            R`الفرع ده بيشتغل جوه الـ worker بس (لما [[isMainThread]] تبقى [[false]]).`,
            R`بيحسب [[fib(38)]] على القيمة اللي اتبعتت، و [[postMessage]] بيبعت النتيجة للـ main فتوصل في حدث [[message]] فوق. الداتا بتتنسخ مش بتتشارك، فالـ worker ميقدرش يغيّر متغيرات الـ main.`,
            R`قفلة الـ [[if]]/[[else]].`,
          ],
          sol: R`بالـ worker: رسالتين أو تلاتة «main thread still responsive» (كل ٢٠٠ms والحساب بياخد حوالي نص ثانية) وبعدين [[fib = 39088169]]. الـ main كان فاضي يرد طول الوقت.

على الـ main مباشرة: [[fib = 39088169]] و [[fib: ~400ms]] ومفيش ولا رسالة، لأن الـ timer مقدرش يشتغل والـ thread مشغول، والحساب خلص قبل ما نلغي الـ interval. مع 40 الفرق أوضح: ثانية أو أكتر متوقف.

الغلط الشائع إنك تحط [[async]] قدام [[fib]] وتفتكر ده هيحل المشكلة. الحساب sync ولسه هيوقف الـ thread.`,
          solCode: R`function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

const tick = setInterval(() => console.log("main thread still responsive"), 200);
console.time("fib");
console.log("fib =", fib(38));
console.timeEnd("fib");
clearInterval(tick);
// fib = 39088169
// fib: 409.174ms   (ولا رسالة responsive)`
        },
        {
          cmd: "node:http سيرفر من غير مكتبة",
          title: "API صغيرة بـ http.createServer: routes و JSON و status codes",
          desc: R`Express و Hono و Fastify كلهم مبنيين على [[node:http]]. لما تكتب سيرفر بيه مباشرة مرة واحدة، بتفهم هم بيعملولك إيه: [[http.createServer((req, res) => ...)]] بيدّيك دالة واحدة بتتنادى مع **كل** request، و [[req]] فيه [[method]] و [[url]] و [[headers]] والـ body كـ stream، و [[res]] بتكتب فيه الـ status والـ headers والـ body.

مفيش router: انت اللي بتقارن [[url.pathname]] و [[req.method]]. ومفيش body parser: انت اللي بتجمع الـ body حتة حتة وتعمله [[JSON.parse]]، وبتحط حد للحجم عشان حد ميبعتلكش ١ GB. ومفيش error handler: لو رميت error جوه الدالة ومسكتهوش، الـ request بيفضل معلّق.

السيرفر اللي تحت فيه ٥ حاجات كل API محتاجاها: [[/health]] للـ monitoring، و GET بـ query ([[?q=]])، و POST بـ JSON body متأكدين منه، و status code صح لكل حالة (200 و 201 و 400 و 404 و 405 و 413 و 422 و 500)، و [[try/catch]] واحد بيمسك الكل.`,
          example: R`import http from "node:http";

const notes = [{ id: 1, text: "اشتري لبن" }];
const MAX_BODY = 1024 * 1024;

function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(body) });
  res.end(body);
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error("body too large"), { status: 413 });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("invalid JSON"), { status: 400 });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  console.log(req.method, url.pathname);
  try {
    if (url.pathname === "/health") return send(res, 200, { ok: true });
    if (url.pathname === "/notes" && req.method === "GET") {
      const q = url.searchParams.get("q") ?? "";
      return send(res, 200, notes.filter((n) => n.text.includes(q)));
    }
    if (url.pathname === "/notes" && req.method === "POST") {
      const body = await readJson(req);
      if (typeof body?.text !== "string" || !body.text.trim()) return send(res, 422, { error: "text is required" });
      const note = { id: notes.length + 1, text: body.text.trim() };
      notes.push(note);
      return send(res, 201, note);
    }
    if (url.pathname === "/notes") return send(res, 405, { error: "method not allowed" });
    send(res, 404, { error: "not found" });
  } catch (err) {
    send(res, err.status ?? 500, { error: err.status ? err.message : "internal error" });
    if (!err.status) console.error(err);
  }
});

server.listen(Number(process.env.PORT ?? 3000), () => console.log("listening on", server.address().port));`,
          lines: [
            R`[[node:http]] المكتبة المبنية في Node للسيرفرات والـ clients بتوع HTTP. مفيش [[npm install]]، والـ [[node:]] قدام الاسم بتقول «دي من Node نفسه مش من node_modules».`,
            R`الداتا في الذاكرة: array فيه نوتة واحدة. في مشروع حقيقي دي قاعدة بيانات، والفكرة إنها بتضيع لما السيرفر يقفل.`,
            R`أكبر body هنقبله: ١ MB ([[1024 * 1024]] بايت). أي حاجة أكبر هنرفضها بـ 413 بدل ما نحطها في الذاكرة.`,
            R`دالة مساعدة بتبعت أي object كـ JSON بـ status code معين، عشان منكررش نفس التلات سطور في كل route.`,
            R`[[JSON.stringify(data)]] بيحوّل الـ object لنص JSON.`,
            R`[[writeHead]] بيكتب سطر الحالة والـ headers. [[content-type]] بيقول للـ client «ده JSON بـ UTF-8» (من غير [[charset]] بعض الـ clients بيبوّظوا العربي)، و [[content-length]] لازم يبقى عدد **البايتات** مش الحروف، فبنستخدم [[Buffer.byteLength]] (كلمة «لبن» ٣ حروف و ٦ بايت).`,
            R`[[res.end(body)]] بيبعت الـ body ويقفل الـ response. لو نسيته الـ client هيفضل مستني لحد الـ timeout.`,
            R`قفلة [[send]].`,
            R`دالة بتقرا الـ body بتاع الـ request وترجّعه object، أو ترمي error فيه الـ status المناسب.`,
            R`عدّاد للبايتات اللي وصلت لحد دلوقتي.`,
            R`الحتت (Buffers) بنجمعها في array ونلزقها في الآخر.`,
            R`[[req]] stream من نوع Readable، فـ [[for await]] بيدّينا الـ body حتة حتة وهي بتوصل من الشبكة (شوف درس [[streams و pipeline]]).`,
            R`بنزوّد حجم الحتة دي على العدّاد.`,
            R`لو عدّى الحد، بنرمي error ونوقف القراية فورًا. [[Object.assign]] بيحط [[status: 413]] على الـ error نفسه عشان الـ catch يعرف يرد بإيه. ده بيحمي من حد بيبعت body ضخم ولا بيكدب في [[content-length]].`,
            R`الحتة سليمة، فبنحطها مع اللي قبلها.`,
            R`قفلة الـ loop: كده الـ body كله وصل.`,
            R`[[JSON.parse]] بيرمي error لو النص مش JSON، فبنحطه في try.`,
            R`[[Buffer.concat]] بيلزق الحتت بايتات الأول وبعدين [[toString("utf8")]]. لو حوّلنا كل حتة لنص لوحدها، حرف عربي اتقسم بين حتتين هيبوظ.`,
            R`الـ [[catch]] من غير متغير (مش محتاجين تفاصيل الخطأ بتاع JSON).`,
            R`بنرمي error مفهوم بـ [[status: 400]] (Bad Request: الـ client بعت حاجة مش JSON).`,
            R`قفلة الـ try/catch.`,
            R`قفلة [[readJson]].`,
            R`[[http.createServer]] بياخد دالة بتتنادى مع كل request. خليناها [[async]] عشان نقدر نعمل [[await]] جواها.`,
            R`[[req.url]] فيه المسار والـ query بس ([[/notes?q=x]])، فبنديه base وهمي عشان [[new URL]] يقبله ويفصّله: [[pathname]] و [[searchParams]].`,
            R`لوج بسيط لكل request: [[GET /notes]]. في الإنتاج بيبقى JSON فيه الوقت والـ status والمدة (درس لوج الـ webhooks).`,
            R`try واحد حوالين كل الـ routes، عشان أي خطأ يوصل لمكان واحد ويرجع رد بدل ما الـ request يعلّق.`,
            R`[[/health]] بيرد [[{ ok: true }]] بـ 200. الـ load balancer و Docker و uptime monitors بيسألوه كل شوية. [[return]] عشان منكمّلش للـ routes اللي تحت.`,
            R`[[GET /notes]]: بنقارن المسار **و** الـ method مع بعض.`,
            R`[[searchParams.get("q")]] بيرجّع قيمة [[?q=]] بعد ما يفك الـ encoding (العربي في الرابط بيوصل [[%D9%84...]] وبيرجع «لبن»)، ولو مش موجودة [[null]] فـ [[??]] بيخليها نص فاضي.`,
            R`بنفلتر بالكلمة، والنص الفاضي موجود في أي نص فبيرجّع الكل. الرد array.`,
            R`قفلة الـ GET.`,
            R`[[POST /notes]]: هنا بنضيف نوتة جديدة من الـ body.`,
            R`[[await readJson(req)]]: لو الـ body كبير أو مش JSON هيرمي، والـ catch اللي تحت يرد 413 أو 400.`,
            R`[[body?.text]]: الـ [[?.]] مهم: JSON صالح زي [[null]] أو [[5]] ممكن يوصل، و [[null.text]] كان هيرمي TypeError ويرجع 500 (اتجرّب). ولو النص مش string أو فاضي بعد [[trim]]، بنرد 422 (Unprocessable: JSON سليم بس الداتا غلط).`,
            R`بنعمل النوتة الجديدة: [[id]] = العدد + 1، والنص من غير المسافات الزيادة.`,
            R`بنحطها في الـ array.`,
            R`[[201 Created]] هو الكود الصح لـ «اتعمل حاجة جديدة»، ومعاه النوتة نفسها عشان الـ client ياخد الـ id.`,
            R`قفلة الـ POST.`,
            R`المسار [[/notes]] موجود بس الـ method مش GET ولا POST (زي DELETE): ده 405 Method Not Allowed مش 404.`,
            R`أي مسار تاني: 404. السطر ده بيتنفّذ بس لو مفيش [[return]] فوقه اشتغل.`,
            R`أي error اترمى فوق بيوصل هنا.`,
            R`لو الـ error بتاعنا (فيه [[status]]) بنرجّع رسالته، ولو مش بتاعنا (باج) بنرد 500 برسالة عامة: متبعتش رسالة الخطأ الحقيقية للـ client لأنها ممكن تكشف تفاصيل السيرفر.`,
            R`وبنطبع الباج الحقيقي في اللوج بس، عشان انت تشوفه والـ client لأ.`,
            R`قفلة الـ catch.`,
            R`قفلة الدالة بتاعة [[createServer]].`,
            R`[[listen]] بيبدأ يستقبل على البورت من [[PORT]] أو 3000. الـ callback بيتنادى لما البورت يتفتح فعلًا، و [[server.address().port]] بيقول البورت الحقيقي (مفيد لو [[PORT=0]]).`,
          ],
          teach: R`## السكربت بيعمل إيه؟

API صغيرة لنوتات: تشوفهم، وتدوّر فيهم، وتضيف واحدة. من غير ولا مكتبة. كل الردود تحت اتشغّلت بـ [[curl]] على Node 24.22.1 (ويندوز)، والـ status codes نفسها اتأكدت على Node 22.23.3 بسكربت [[fetch]] في Docker.

~~~bash
PORT=3999 node server.mjs
~~~

---

## ١. كل حالة وردها

~~~bash
curl -i http://127.0.0.1:3999/health
~~~

~~~text الناتج
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8
content-length: 11
Date: Tue, 03 Nov 2026 16:39:15 GMT
Connection: keep-alive

{"ok":true}
~~~

[[Date]] و [[Connection: keep-alive]] Node بيحطهم لوحده. keep-alive معناها الاتصال بيفضل مفتوح لـ requests تانية (أسرع)، وده سبب إن السيرفر مبيقفلش على طول لما تعمل [[server.close()]] لو فيه client فاتح.

| الطلب | الرد |
|---|---|
| [[GET /notes]] | [[200]] ومعاه كل النوتات: [[[{"id":1,"text":"اشتري لبن"}]]] |
| [[GET /notes?q=لبن]] (curl بيبعته [[%D9%84%D8%A8%D9%86]]) | [[200]] ونفس النوتة: [[searchParams]] فك الـ encoding |
| [[POST]] بـ [[{"text":"  ذاكر Node  "}]] | [[201 Created]] و [[{"id":2,"text":"ذاكر Node"}]] (المسافات اتشالت) |
| [[POST]] بـ [[{bad]] | [[400 Bad Request]] لأن النص مش JSON: [[{"error":"invalid JSON"}]] |
| [[POST]] بـ [[{"text":""}]] أو [[null]] أو [[[] ]] أو [[5]] | [[422 Unprocessable Entity]] و [[text is required]] |
| [[DELETE /notes]] | [[405 Method Not Allowed]]: المسار موجود والـ method لأ |
| [[GET /nope]] | [[404 Not Found]]: مفيش route بالاسم ده |
| [[POST]] بـ body ١.١ MB | [[413 Payload Too Large]] أول ما العدّاد عدّى ١ MB: [[body too large]] |

~~~bash
curl -X POST http://127.0.0.1:3999/notes -H "content-type: application/json" -d '{"text":"  ذاكر Node  "}'
~~~

ولما بعتنا الـ body الكبير بـ [[--data-binary @bigbody.txt]]، curl طبع الأول [[HTTP/1.1 100 Continue]] وبعدين [[413]]: curl بيسأل «أبعت؟» قبل الـ body الكبير، والسيرفر قال آه وبعدين رفضه وهو بيعدّ.

---

## ٢. الباج اللي لقيناه وإحنا بنجرّب

أول نسخة كان فيها [[typeof body.text]] من غير [[?.]]. والـ body [[null]] (JSON صالح!):

~~~text اللوج
TypeError: Cannot read properties of null (reading 'text')
    at Server.<anonymous> (file:///.../server.mjs:38:23)
~~~

والـ client خد [[{"error":"internal error"}]] بـ 500. الـ catch الواحد هو اللي منع السيرفر يقع أو الـ request يعلّق، بس 500 معناها «باج عندنا». بعد [[body?.text]] بقى 422. **أي input جاي من برا ممكن يبقى أي شكل JSON**، مش بس الشكل اللي انت متوقعه. (وده سبب مكتبات زي zod، شوف درس Hono + zod.)

---

## ٣. اختبره من Node نفسه: بورت 0 و fetch

~~~js
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
const r = await fetch(base + "/notes", { method: "POST", body: "{bad" });
console.log(r.status);   // 400
server.close();
~~~

[[listen(0)]] بيخلي نظام التشغيل يختار بورت فاضي، فالاختبارات متتخانقش على 3000. ده نفس اللي في حقل الفحص الأوتوماتيك للدرس ده، وطلّع [[codes 200 201 400 422 405 404]] على الاتنين.

---

## ٤. الحاجات اللي المكتبات بتعملها وانت دلوقتي بتعملها بإيدك

| الحاجة | هنا | في Express / Hono |
|---|---|---|
| routing | [[if (pathname === ... && method === ...)]] | [[app.get("/notes", ...)]] و [[:id]] في المسار |
| body | [[readJson]] بحد ١ MB | [[express.json({ limit })]] / [[c.req.json()]] |
| الأخطاء | [[try/catch]] واحد | error middleware / [[app.onError]] |
| validation | [[typeof]] بإيدك | zod / schemas |
| headers أمان و CORS | مش موجودة | helmet و cors middleware |

الكود اللي فوق كويس لأداة داخلية أو webhook صغير أو تجربة. لما الـ routes تبقى ١٠ وفيها [[:id]] و auth و CORS، استخدم مكتبة (درس [[Hono]] في التاب ده).

---

## ٥. فخاخ

- [[content-length]] بالحروف بدل البايتات: العربي بيتقطع عند الـ client.
- نسيت [[res.end()]] في فرع: الـ request بيعلّق لحد الـ timeout.
- [[return]] نسيته قبل [[send]]: الكود بيكمّل ويحاول يكتب تاني، فـ Node يرمي [[ERR_HTTP_HEADERS_SENT]]، والـ catch اللي بيحاول يرد 500 بيرمي تاني، فالسيرفر كله بيقع (جرّبناها).
- [[JSON.parse]] من غير حد للحجم: أي حد يقدر يملا الذاكرة.
- رسالة الخطأ الحقيقية في الرد: بتكشف مسارات وأسامي جداول.
- السيرفر بيسمع على [[127.0.0.1]] جوه Docker: مش هيتشاف من برا (درس [[--host و Network URL]]).

## الخلاصة

[[createServer]] = دالة واحدة لكل request. انت اللي بتعمل routing وقراية الـ body بحد، وبترد بالكود الصح، وبتمسك كل الأخطاء في مكان واحد.`,
          try: R`احفظ المثال كـ [[server.mjs]] وشغّله، وجرّب كل سطر في جدول الحالات بـ [[curl -i]] (أو [[Invoke-RestMethod]] في PowerShell). بعدين زوّد [[GET /notes/:id]] بـ [[pathname.match(/^\/notes\/(\d+)$/)]] يرجّع النوتة أو 404، و [[DELETE /notes/:id]] يرجّع 204 من غير body.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب الـ status code المتوقع قبل ما تبعت: [[POST]] بـ [[{bad]]، و [[POST]] بـ [[{"text":5}]]، و [[DELETE /notes]]، و [[GET /nope]].`, done: R`[[400]] و [[422]] و [[405]] و [[404]]، وكلهم طلعوا كده بـ [[curl -i]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** شيل [[?.]] من [[body?.text]] وابعت [[-d 'null']]. إيه اللي في اللوج وإيه اللي الـ client شافه؟`, done: R`اللوج: [[TypeError: Cannot read properties of null (reading 'text')]]، والـ client: [[{"error":"internal error"}]] بـ 500. بعد ما رجّعت [[?.]] بقى 422.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[GET /notes/:id]] و [[DELETE /notes/:id]] بـ regex على [[pathname]]، والـ id لازم رقم ([[/notes/abc]] = 404).`, done: R`[[GET /notes/1]] = 200 والنوتة، و [[/notes/99]] = 404، و [[DELETE /notes/1]] = 204 من غير body، وبعدها [[GET /notes/1]] = 404.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شيل [[return]] من قبل [[send(res, 200, { ok: true })]] في [[/health]] وابعت [[GET /health]]. إيه اللي حصل في اللوج؟`, done: R`الـ client خد [[200 OK]]، بس الكود كمّل لحد [[send(res, 404, ...)]] فرمى [[Error [ERR_HTTP_HEADERS_SENT]: Cannot write headers after they are sent to the client]]، والـ catch حاول يبعت 500 فرمى تاني، والسيرفر **كله وقع** (اتجرّب على Node 24.22.1). سطر [[return]] واحد ناقص قفل الخدمة لكل الناس.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بـ [[node:test]] شغّل السيرفر على [[listen(0)]] في [[before]]، واكتب ٦ اختبارات بـ [[fetch]] لكل status في الجدول، و [[server.close()]] في [[after]].`, done: R`[[node --test]] طبع ٦ [[✔]] و [[ℹ fail 0]] وخلص في أقل من ثانية (نسخة باختبارين خلصت في 149ms). ولو علّق في مشروعك بعد الاختبارات، غالبًا فيه connection keep-alive مفتوح، و [[server.closeAllConnections()]] قبل [[close]] بيحلها.` },
            { lvl: 'تحدي', t: R`**محاكاة:** زوّد rate limit بسيط: كل IP ([[req.socket.remoteAddress]]) ليه ٥ requests في الدقيقة، والسادس 429 ومعاه header [[retry-after]] بالثواني. جرّبه بـ loop من ٧ requests.`, done: R`أول ٥ ردوا 200، والسادس والسابع 429 و [[retry-after]] رقم بين 1 و 60، وبعد دقيقة رجع يرد 200.` },
          ],
          deep: {
            why: R`كل framework بيخبّي نفس الحاجات دي، ولما حاجة تبوظ (request بيعلّق، أو body بيتقطع، أو [[ERR_HTTP_HEADERS_SENT]]) لازم تعرف اللي تحت. وفيه حالات مش محتاج فيها مكتبة أصلًا: health check لـ worker، أو webhook endpoint واحد، أو سيرفر داخلي صغير، أو mock server في الاختبارات.`,
            how: R`[[http.createServer]] بيعمل [[net.Server]] بيقبل اتصالات TCP، وكل اتصال بيعدّي على HTTP parser (llhttp) بيطلّع الـ method والـ url والـ headers، ويعمل [[IncomingMessage]] (اللي هو [[req]]، Readable stream للـ body) و [[ServerResponse]] (اللي هو [[res]]، Writable stream). الـ handler بتاعك بيتنادى أول ما الـ headers توصل، **قبل** الـ body، وعشان كده لازم تقرا الـ body بـ [[for await]]. و [[writeHead]] بيحجز الـ headers، وأول [[write]] أو [[end]] بيبعتهم، وبعدها أي محاولة تغيّرهم ترمي [[ERR_HTTP_HEADERS_SENT]]. وفيه timeouts جاهزة: [[server.requestTimeout]] (٣٠٠ ثانية افتراضيًا) و [[server.headersTimeout]] و [[keepAliveTimeout]] (٥ ثواني).`,
            when: R`سيرفر صغير بـ ٢–٥ routes من غير auth معقّد، أو webhook receiver، أو health/metrics endpoint جنب worker، أو سيرفر وهمي في الاختبارات. ولما المشروع يكبر (params في المسار، و middleware، و CORS، و validation، و OpenAPI) استخدم Hono أو Fastify أو Express، وهتعرف هم بيعملوا إيه بالظبط.`,
            mistakes: R`[[content-length]] بـ [[body.length]] (حروف مش بايتات). وتنسى [[res.end()]] في فرع. وتنسى [[return]] فترد مرتين. و [[JSON.parse]] على body من غير حد للحجم. وتثق في شكل الـ JSON ([[null.text]]). وترجّع [[err.message]] الحقيقي للـ client. وتستخدم 404 مكان 405 و 400 مكان 422. وتقارن [[req.url === "/notes"]] فـ [[/notes?q=x]] ميطابقش.`,
          },
          sol: R`الردود كلها في جدول الشرح، واتجرّبت بـ curl على ويندوز. للـ [[:id]]: [[const m = url.pathname.match(/^\/notes\/(\d+)$/)]]، ولو [[m]] موجود [[notes.find((n) => n.id === Number(m[1]))]]، ولو مش لاقيها 404. و [[DELETE]] بيرد [[res.writeHead(204); res.end()]] من غير body.`,
          solCode: R`const m = url.pathname.match(/^\/notes\/(\d+)$/);
if (m) {
  const i = notes.findIndex((n) => n.id === Number(m[1]));
  if (i === -1) return send(res, 404, { error: "not found" });
  if (req.method === "GET") return send(res, 200, notes[i]);
  if (req.method === "DELETE") { notes.splice(i, 1); res.writeHead(204); return res.end(); }
  return send(res, 405, { error: "method not allowed" });
}`,
          flag: "script",
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import http from "node:http";
const notes = [];
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const send = (s, d) => { res.writeHead(s, { "content-type": "application/json" }); res.end(JSON.stringify(d)); };
  if (url.pathname === "/health") return send(200, { ok: true });
  if (url.pathname !== "/notes") return send(404, { error: "not found" });
  if (req.method !== "POST") return send(405, { error: "method not allowed" });
  const chunks = [];
  for await (const c of req) chunks.push(c);
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString()); } catch { return send(400, { error: "invalid JSON" }); }
  if (typeof body?.text !== "string" || !body.text.trim()) return send(422, { error: "text is required" });
  notes.push(body.text);
  send(201, { id: notes.length });
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
const codes = [];
for (const [path, init] of [["/health"], ["/notes", { method: "POST", body: '{"text":"hi"}' }], ["/notes", { method: "POST", body: "{bad" }], ["/notes", { method: "POST", body: "null" }], ["/notes", { method: "DELETE" }], ["/nope"]]) {
  codes.push((await fetch(base + path, init)).status);
}
console.log("codes", codes.join(" "));
server.close();`, expect: [R`codes 200 201 400 422 405 404`] },
          ],
        },
        {
          cmd: "403 لكل ملف على ويندوز",
          title: R`سيرفر ملفات بيرجّع 403 لكل حاجة: مقارنة المسارات كنص`,
          pre: ["node/node:http سيرفر من غير مكتبة", "node/path و import.meta.dirname"],
          learn: R`تكتب فحص «الملف ده جوه الفولدر؟» يشتغل على ويندوز و Linux، وميسيبش فولدر جنبه مكشوف.`,
          out: R`خمس أشكال لنفس المسار، ونفس الإجابات على النظامين.`,
          desc: R`سيرفر ملفات صغير شغال عند زميلك على Linux. شغّلته على ويندوز: **كل** طلب بيرجّع 403، حتى الصفحة الرئيسية. الملفات موجودة، ومفيش مشكلة صلاحيات.

السطر اللي بيرفض هو سطر الأمان نفسه. ولما تبص عليه كويس، هتلاقيه غلطان في الاتجاهين: بيرفض السليم، وبيقبل حاجة مكانش ينفع يقبلها.`,
          example: R`import path from "node:path";
const root = "C:/work/site";
const file = path.join(root, "index.html");
console.log(file, file.startsWith(root));`,
          try: R`دوّر في مشروعك على [[startsWith(]] جنب كلمة path أو root أو dir: [[grep -rn "startsWith(" src]]. كل واحد فيهم جرّب عليه [["./public"]] وفولدر جنبه اسمه بيبدأ بنفس الحروف.`,
          flag: "script",
          deep: {
            why: R`فحص أمان بيقع بـ «ارفض كله» بيتشال. حد مستعجل بيمسح السطر عشان الموقع يشتغل، والفولدر كله بقى مفتوح بـ [[..]]. فالفحص لازم يكون صح، مش بس صارم.`,
            how: R`نفس الفولدر بيتكتب بكذا شكل: [[public]] و [[./public]] و [[C:/site/public]] و [[C:\site\public]]. و [[path.join]] بينضّف: بيشيل [[./]]، وعلى ويندوز بيقلب كل [[/]] لـ [[\]]. فبتقارن نص اتنضّف بنص لسه خام.

و [[startsWith]] بتشوف حروف، مش فولدرات: [[public-old]] بيبدأ بـ [[public]]، فبالنسبة لها هو «جواه»، مع إنه فولدر تاني جنبه.`,
            when: R`أي كود بياخد اسم ملف من بره ويفتحه: سيرفر ملفات، تنزيل مرفقات، فك ضغط، أداة بتاخد مسار من سطر الأوامر.`,
            mistakes: R`تقلب [[/]] لـ [[\]] بإيدك وتنسى Linux. تنضّف ناحية واحدة. تمسح الفحص. تختبر بـ [[/../secret]] من المتصفح وتطمّن، والمتصفح نفسه هو اللي شالها قبل ما تطلع.`
          },
          teach: R`## المعمل

~~~text الفولدر
public/index.html       <h1>مشتل الريحان</h1>
public/style.css
public-old/notes.txt    فولدر قديم جنبه، مش للنشر
secret.txt
~~~

~~~js serve.js
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const root = process.argv[2];
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css" };

export function find(root, url) {
  const name = decodeURIComponent(url.split("?")[0]);
  const file = path.join(root, name === "/" ? "index.html" : name);
  if (!file.startsWith(root)) return { status: 403 };
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return { status: 404 };
  return { status: 200, file };
}

if (root) {
  http.createServer((req, res) => {
    const { status, file } = find(root, req.url);
    if (status !== 200) return res.writeHead(status).end(String(status));
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  }).listen(8155, "127.0.0.1", () => console.log("http://127.0.0.1:8155"));
}
~~~

~~~bash
node serve.js ./public
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8155/     # 403
~~~

---

## التضييق

**١. 403 مين اللي قايلها؟** سيرفر الملفات ده مفيهوش صلاحيات ولا مستخدمين. في الكود كله مكان واحد بيرجّع 403. يعني القرار عندنا، مش عند ويندوز.

**٢. اطبع الطرفين اللي بيتقارنوا:**

~~~text windows
C:\work\site\index.html false
~~~

~~~text linux، نفس السكربت
C:/work/site/index.html true
~~~

[[root]] فيه [[/]]، و [[path.join]] رجّع [[\]]. نفس المكان، وحروف مختلفة.

**٣. هي مشكلة ويندوز بس؟** جرّبنا الدالة بكل شكل ممكن تكتب بيه الفولدر، على النظامين. العمود الأخير ملف في [[public-old]]، ولازم يترفض:

| الفولدر مكتوب | الصفحة الرئيسية | [[/..%2fpublic-old%2fnotes.txt]] |
|---|---|---|
| [[public]] | 200 | **200** |
| [[./public]] | **403** على النظامين | 403 |
| كامل بـ [[/]] على ويندوز | **403** | 403 |
| كامل بـ [[\]] على ويندوز | 200 | **200** |
| كامل على Linux | 200 | **200** |

مفيش ولا صف سليم. المشكلة ظهرت على ويندوز، بس [[./public]] بيقع على Linux برضه. والأخطر: **كل مرة الموقع اشتغل، الفولدر اللي جنبه كان مكشوف**.

**السبب:** سؤال عن مكان («جوه؟») اتجاوب بمقارنة حروف.

---

## الحل: اسأل [[path]] مش النص

~~~js serve-fixed.js (الدالة بس)
export function find(root, url) {
  let name;
  try { name = decodeURIComponent(url.split("?")[0]); } catch { return { status: 400 }; }
  const base = path.resolve(root);
  const file = path.join(base, name === "/" ? "index.html" : name);
  const inside = path.relative(base, file);
  if (inside.startsWith("..") || path.isAbsolute(inside)) return { status: 403 };
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return { status: 404 };
  return { status: 200, file };
}
~~~

- **[[path.resolve(root)]]** بيحوّل أي شكل لمسار كامل نضيف بشكل النظام. من هنا الطرفين بنفس اللغة.
- **[[path.relative(base, file)]]** بيجاوب: «إزاي أوصل من الفولدر للملف؟». لو لازم أطلع لفوق الأول، الإجابة بتبدأ بـ [[..]]. و [[public-old]] من [[public]] هي [[../public-old]]، فاتقفلت.
- **[[isAbsolute]]** لويندوز: مفيش طريق نسبي من [[C:]] لـ [[D:]]، فبيرجّع المسار كامل.
- **[[try]] حوالين [[decodeURIComponent]]:** عنوان بايظ زي [[/%zz]] بيخلّيها ترمي [[URIError: URI malformed]]، وفي السيرفر القديم الطلب الواحد ده كان بيوقّع البرنامج كله. جرّبناها.

ملحوظة: ملف اسمه نفسه بيبدأ بنقطتين (زي [[..notes.css]]) هيترفض برضه. نادر، ولو عندك واحد، الشرط الأدق [[inside === ".." || inside.startsWith(".." + path.sep)]].

**اللي اترفض:**

- [[root.replaceAll("/", "\\")]]: بتصلّح ويندوز، وتسيب [[./public]] و [[public-old]].
- [[file.startsWith(base + path.sep)]] بعد [[resolve]]: سليمة، وهتشوفها كتير. [[relative]] بتقول المعنى أوضح.
- مسح الفحص: [[..%2f]] بيعدّي من [[decodeURIComponent]] وبيطلع بره.

**التأكيد:** اختبار فيه كل أشكال الفولدر، بيشتغل على النظامين. ده التمرين التاني.`,
          lines: [
            R`مكتبة المسارات اللي جوه Node. بتشتغل بقواعد النظام اللي هي عليه.`,
            R`فولدر مكتوب بـ [[/]]، زي ما ناس كتير بتكتبه على ويندوز، وده مسموح.`,
            R`[[join]] بيلزق وينضّف: على ويندوز الناتج كله [[\]].`,
            R`على ويندوز [[false]] مع إن الملف جوه الفولدر فعلًا.`,
          ],
          sol: R`لو لقيت واحد، أسرع تصليح إنك تعمل [[path.resolve]] للطرفين، وتقارن بـ [[path.relative]].

ولو بتستخدم مكتبة جاهزة (Express أو sirv) الفحص ده جواها. الدرس لما تكتبه بإيدك. اتجرّب على Node 24 على ويندوز وفي [[node:24-alpine]].`,
          practice: [
            { lvl: 'سريع', t: R`**شوف النظامين من جهاز واحد:** [[path.win32]] و [[path.posix]] موجودين في أي Node. توقّع السطرين قبل ما تشغّل:

~~~js join.mjs
import path from "node:path";

for (const [name, p] of [["windows", path.win32], ["linux", path.posix]]) {
  console.log(name, p.join("C:/work/site", "index.html"), p.join("./public", "a.css"), p.relative("/srv/site", "/srv/site-old/x"));
}
~~~`, done: R`توقعت [[public\a.css]] من غير [[./]]، وعرفت العمود التالت ليه بيبدأ بـ نقطتين.`, sol: R`~~~text على أي نظام
windows C:\work\site\index.html public\a.css ..\site-old\x
linux C:/work/site/index.html public/a.css ../site-old/x
~~~

- [[./]] اختفت في الاتنين. عشان كده [["./public"]] بتقع على Linux كمان.
- [[site-old]] مش جوه [[site]]، و [[relative]] عارفة ده مع إن الحروف بتبدأ زي بعض.
- [[path.win32]] بتخلّيك تختبر سلوك ويندوز في CI شغال على Linux.` },
            { lvl: 'تطبيق', t: R`**اختبار بكل الأشكال:** خمس طرق لكتابة نفس الفولدر، وخمس عناوين لكل واحد: صفحتين موجودين، وواحد مش موجود، ومحاولتين يطلعوا بره. شغّله على القديم والجديد.`, done: R`القديم بيعدّي في شكل واحد من خمسة، والجديد في الخمسة، على ويندوز و Linux.`, sol: R`~~~js find.test.js
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

const { find } = await import(process.env.IMPL ?? "./serve.js");
const full = path.resolve("public");

// نفس الفولدر مكتوب بأشكال، والمطلوب من كل عنوان
const ROOTS = { "نسبي": "public", "نسبي بـ ./": "./public", "كامل": full, "كامل بـ /": full.replaceAll("\\", "/"), "بـ / في الآخر": full + path.sep };
const URLS = { "/": 200, "/style.css?v=2": 200, "/no.html": 404, "/..%2fsecret.txt": 403, "/..%2fpublic-old%2fnotes.txt": 403 };

for (const [shape, root] of Object.entries(ROOTS)) {
  test(shape, () => {
    const got = Object.fromEntries(Object.keys(URLS).map((u) => [u, find(root, u).status]));
    assert.deepEqual(got, URLS);
  });
}
~~~

~~~text node --test find.test.js      (أول خمس سطور، من غير الوقت)
✖ نسبي
✖ نسبي بـ ./
✖ كامل
✖ كامل بـ /
✔ بـ / في الآخر
~~~

~~~text IMPL=./serve-fixed.js node --test find.test.js
✔ نسبي
✔ نسبي بـ ./
✔ كامل
✔ كامل بـ /
✔ بـ / في الآخر
~~~

نفس العلامات على ويندوز و Linux. السطر التاني شكل Bash. في PowerShell: [[$env:IMPL = "./serve-fixed.js"; node --test find.test.js]]، وبعدها [[Remove-Item Env:IMPL]] عشان ترجع للقديم.

الوحيد اللي عدّى في القديم هو اللي آخره [[/]]: الشرطة دي بالصدفة قفلت [[public-old]].

[[%2f]] مهمة: لو كتبت [[/../secret.txt]] في المتصفح أو في [[curl]] العادي، هما اللي بينضّفوها قبل ما يبعتوا، والاختبار يعدّي من غير ما يختبر حاجة. (في curl فيه [[--path-as-is]].)` },
            { lvl: 'تحدي', t: R`**لينك جوه الفولدر:** حد عمل جوه [[public]] لينك اسمه [[docs]] بيشاور على فولدر خاص بره. الدالة الجديدة هتقول إيه؟ اثبتها، واقفلها.`, done: R`[[find]] رجّعت 200 لملف بره الفولدر، والنسخة الجديدة 403.`, sol: R`~~~js link.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { find } from "./serve-fixed.js";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "links-"));
fs.mkdirSync(path.join(dir, "public"));
fs.mkdirSync(path.join(dir, "private"));
fs.writeFileSync(path.join(dir, "public", "index.html"), "ok");
fs.writeFileSync(path.join(dir, "private", "salaries.csv"), "lab");
// junction: لينك لفولدر، بيشتغل على ويندوز من غير صلاحية أدمن
fs.symlinkSync(path.join(dir, "private"), path.join(dir, "public", "docs"), "junction");

export function findReal(root, url) {
  const found = find(root, url);
  if (found.status !== 200) return found;
  const inside = path.relative(fs.realpathSync(root), fs.realpathSync(found.file));
  return inside.startsWith("..") || path.isAbsolute(inside) ? { status: 403 } : found;
}

const root = path.join(dir, "public");
for (const url of ["/", "/docs/salaries.csv"]) {
  console.log(url, "find:", find(root, url).status, " findReal:", findReal(root, url).status);
}
fs.rmSync(dir, { recursive: true });
~~~

~~~text على النظامين
/ find: 200  findReal: 200
/docs/salaries.csv find: 200  findReal: 403
~~~

[[relative]] بتحسب على الأسامي: [[public/docs/salaries.csv]] اسمه جوه الفولدر. و [[realpathSync]] بتمشي ورا اللينكات وترجّع المكان الحقيقي.

**تعملها دايمًا؟** لو الفولدر فيه ملفات من ناس تانية (رفع، أو فك ضغط)، آه. لو ملفاتك انت وفيه لينكات انت عاملها بقصد، ممكن تكسرها، فقرّر. والفحص بيحصل قبل الفتح بلحظة، فلو حد يقدر يغيّر الفولدر في نفس الوقت، محتاج عزل أقوى من سطر كود.` },
          ],
          ref: [
            { t: "Node.js: path.relative()", url: "https://nodejs.org/api/path.html#pathrelativefrom-to" },
            { t: "Node.js: path.resolve()", url: "https://nodejs.org/api/path.html#pathresolvepaths" },
            { t: "OWASP: Path Traversal", url: "https://owasp.org/www-community/attacks/Path_Traversal" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: "import path from 'node:path';\nconsole.log(path.win32.join('C:/work/site', 'index.html').startsWith('C:/work/site'));\nconsole.log(path.posix.join('./public', 'a.css').startsWith('./public'));\nconsole.log(path.posix.relative('/srv/site', '/srv/site-old/x'));", expect: ["false\nfalse\n../site-old/x"] },
          ],
        },
        {
          cmd: "رفع ملف من غير مكتبة",
          title: "multipart/form-data بـ node:http و Request.formData: حد للحجم، ونوع حقيقي، واسم آمن",
          desc: R`لما فورم فيه [[<input type="file">]] بيتبعت، المتصفح بيبعت body نوعه [[multipart/form-data]]: كل حقل في «جزء» لوحده، والأجزاء مفصولة بنص عشوائي اسمه **boundary** مكتوب في الـ [[content-type]]. والجزء بتاع الملف فيه اسمه زي ما اليوزر سمّاه، ونوعه زي ما المتصفح **خمّنه**، وبعدين البايتات.

من Node 18 فيه [[Request]] و [[FormData]] و [[File]] نفس بتوع المتصفح، فتقدر تلف الـ [[req]] بتاع [[node:http]] في [[new Request(...)]] وتعمل [[.formData()]]، وهو اللي يفك الأجزاء. من غير multer ولا busboy.

بس فك الأجزاء هو أسهل حتة. الصعب هو الأمان، والتلاتة دول لازم يبقوا في أي رفع: **حد للحجم** وانت بتقرا (مش من [[content-length]] بس، لأنه ممكن يبقى مش موجود: جرّبنا [[Transfer-Encoding: chunked]] وعدّى ملف ٣ MB من حد ٢ MB)، و **نوع حقيقي** من أول بايتات الملف (magic bytes)، مش من الامتداد ولا الـ [[type]] اللي الـ client بعته، و **اسم انت اللي بتعمله** ([[randomUUID]])، عمرك ما تستخدم اسم اليوزر في المسار.`,
          example: R`import http from "node:http";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";

const UPLOADS = path.join(import.meta.dirname, "uploads");
const MAX = 2 * 1024 * 1024;
const TYPES = { png: [0x89, 0x50, 0x4e, 0x47], jpg: [0xff, 0xd8, 0xff], pdf: [0x25, 0x50, 0x44, 0x46] };
await mkdir(UPLOADS, { recursive: true });

function kindOf(bytes) {
  for (const [ext, sig] of Object.entries(TYPES)) if (sig.every((b, i) => bytes[i] === b)) return ext;
  return null;
}

async function* limited(stream, max) {
  let size = 0;
  for await (const chunk of stream) {
    size += chunk.length;
    if (size > max * 10) throw Object.assign(new Error("file too large"), { status: 413 });
    if (size <= max) yield chunk;
  }
  if (size > max) throw Object.assign(new Error("file too large"), { status: 413 });
}

function reply(res, status, data) {
  if (!res.req.complete) res.setHeader("connection", "close");
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

http.createServer(async (req, res) => {
  if (req.method !== "POST" || req.url !== "/upload") return reply(res, 404, { error: "not found" });
  if (!req.headers["content-type"]?.startsWith("multipart/form-data")) return reply(res, 415, { error: "send multipart/form-data" });
  if (Number(req.headers["content-length"] ?? 0) > MAX) return reply(res, 413, { error: "file too large" });
  let form;
  try {
    const webReq = new Request("http://local/upload", { method: "POST", headers: req.headers, body: limited(req, MAX), duplex: "half" });
    form = await webReq.formData();
  } catch (err) {
    return reply(res, err.status ?? 400, { error: err.status ? err.message : "bad multipart body" });
  }
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return reply(res, 422, { error: "field file is required" });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const ext = kindOf(bytes);
  if (!ext) return reply(res, 415, { error: "only png, jpg, pdf" });
  const name = randomUUID() + "." + ext;
  await writeFile(path.join(UPLOADS, name), bytes);
  console.log("saved", name, file.size, "bytes, client name:", JSON.stringify(file.name));
  reply(res, 201, { name, size: file.size, title: form.get("title") ?? "" });
}).listen(Number(process.env.PORT ?? 3000), () => console.log("upload server ready"));`,
          lines: [
            R`[[node:http]] للسيرفر نفسه، زي درس [[node:http سيرفر من غير مكتبة]].`,
            R`[[mkdir]] عشان نتأكد إن فولدر الرفع موجود، و [[writeFile]] عشان نحفظ الملف.`,
            R`[[randomUUID]] من [[node:crypto]] بيطلّع اسم عشوائي زي [[6f55add0-7c0c-45f7-...]] مستحيل يتكرر أو يتخمّن، وده اللي هنسمّي بيه الملف.`,
            R`[[path]] عشان نبني مسار الفولدر بالفاصل الصح لكل نظام.`,
            R`فولدر [[uploads]] جنب ملف السيرفر نفسه ([[import.meta.dirname]])، مش نسبةً للمكان اللي شغّلت منه node. ومهم يبقى **برا** أي فولدر بيتعرض كـ static، عشان ملف مرفوع ميتشغّلش كصفحة.`,
            R`أقصى حجم: ٢ MB بالبايت. ده للـ body كله (الملف والحقول والـ boundaries).`,
            R`أول بايتات كل نوع مسموح (الـ magic bytes أو signature): PNG بيبدأ بـ [[89 50 4E 47]] (يعني [[\x89PNG]])، و JPEG بـ [[FF D8 FF]]، و PDF بـ [[%PDF]]. ده النوع الحقيقي مهما كان الاسم أو الامتداد.`,
            R`بنعمل الفولدر مرة واحدة وقت التشغيل. [[recursive: true]] بيخليها متزعلش لو موجود (درس الفولدرات). و [[await]] في أول الملف مسموح لأنه ES module.`,
            R`دالة بتبص على أول بايتات الملف وترجّع امتداده الحقيقي أو [[null]].`,
            R`بتلف على الأنواع، ولكل نوع [[every]] بيتأكد إن كل بايت في الـ signature زي البايت اللي في نفس المكان في الملف. أول نوع يطابق بيرجع اسمه.`,
            R`مفيش ولا نوع طابق: الملف مش مسموح بيه حتى لو اسمه [[photo.png]].`,
            R`قفلة [[kindOf]].`,
            R`async generator بياخد stream ويطلّعه زي ما هو حتة حتة، بس بيعدّ البايتات وهي معدّية. ده الحد **الحقيقي** للحجم، لأنه بيشتغل حتى لو الـ client مبعتش [[content-length]] أو كدب فيه.`,
            R`عدّاد البايتات اللي عدّت لحد دلوقتي.`,
            R`[[for await]] على الـ request: كل حتة بتوصل من الشبكة.`,
            R`بنزوّد حجم الحتة دي على العدّاد.`,
            R`عدّى **عشر أضعاف** الحد؟ ده حد بيغرّقنا، فبنرمي error فيه [[status: 413]] ونبطّل نقرا خالص. الـ [[throw]] جوه [[for await]] بيقفل الـ request، فـ [[reply]] هتقفل الاتصال كمان (الشرح ٤).`,
            R`لسه تحت الحد: [[yield]] بيسلّم الحتة للي بيقرا (اللي هو الـ Request). فوق الحد بشوية: **بنقرا ونرمي** من غير ما نسلّم، عشان الـ client يخلّص بعت ويقرا ردنا (الشرح ٤).`,
            R`قفلة الـ loop.`,
            R`الـ body خلص: لو كان أكبر من الحد بنرمي 413 دلوقتي. الـ error بيوصل لـ [[formData()]] فبترفض، والـ catch تحت بيرد 413، والاتصال سليم ويتعاد استخدامه.`,
            R`قفلة [[limited]].`,
            R`دالة الرد JSON بـ status معين، زي [[send]] في درس السيرفر.`,
            R`لو بنرد قبل ما الـ body يتقري كله ([[res.req]] هو الـ request، و [[complete]] بتبقى [[false]] لحد ما آخر بايت يتقري: فحص [[content-length]] أو عشر أضعاف الحد)، بنقول للـ client «متستخدمش الاتصال ده تاني». من غيرها fetch بيرجّعه للـ pool والطلب اللي بعده بيقع بـ [[ECONNRESET]] (الشرح ٤).`,
            R`الـ headers: JSON بـ UTF-8 عشان العنوان العربي ([[title]]) يوصل سليم.`,
            R`بنبعت الـ object كنص JSON ونقفل الرد.`,
            R`قفلة [[reply]].`,
            R`السيرفر: دالة واحدة لكل request.`,
            R`أي حاجة غير [[POST /upload]] بترجع 404.`,
            R`الـ content-type لازم يبدأ بـ [[multipart/form-data]] (وبعده [[; boundary=...]]). JSON أو أي حاجة تانية: 415 Unsupported Media Type. و [[?.]] عشان لو الـ header مش موجود أصلًا.`,
            R`فحص سريع قبل ما نقرا أي حاجة: لو الـ client قال من الأول إن الحجم أكبر من الحد، بنرفض على طول من غير ما نستقبل ٢ GB. ولو الـ header مش موجود ([[?? 0]]) بنعدّي ونعتمد على [[limited]].`,
            R`المتغير اللي هيشيل الحقول بعد ما تتفك.`,
            R`فك الـ multipart ممكن يفشل (body بايظ أو كبير)، فجوه try.`,
            R`بنلف [[req]] بتاع Node في [[Request]] بتاع الويب: نفس الـ headers (فيها الـ boundary)، والـ body هو [[limited(req, MAX)]] مش [[req]] مباشرة. و [[duplex: "half"]] لازم في Node لما الـ body stream.`,
            R`[[formData()]] بيقرا الـ body كله ويفكه لـ [[FormData]]: النصوص نصوص، والملفات [[File]] objects. **خد بالك:** ده بيحط الملف كله في الذاكرة، فالحد ده مهم جدًا (ولملفات بالـ GB شوف الـ deep).`,
            R`أي فشل: لو الـ error بتاعنا (فيه [[status]]) بنرد بيه (413)، ولو من الـ parser (body مش multipart سليم: [[Failed to parse body as FormData]]) بنرد 400.`,
            R`بنرجّع الرد وبنخرج من الدالة.`,
            R`قفلة الـ catch.`,
            R`[[form.get("file")]] بيجيب الحقل اللي اسمه [[file]] في الفورم ([[name="file"]] في الـ input). لو مش موجود [[null]].`,
            R`لازم يبقى [[File]] فعلًا (مش نص حد بعته في حقل اسمه file) ومش فاضي، وإلا 422.`,
            R`بنجيب البايتات كـ [[Uint8Array]] عشان نبص على أولها ونكتبها.`,
            R`النوع الحقيقي من البايتات. [[file.type]] (اللي الـ client بعته) وامتداد [[file.name]] مش بنثق فيهم خالص.`,
            R`مش PNG ولا JPEG ولا PDF: 415. ملف PHP اسمه [[fake.png]] وجاي بـ [[type=image/png]] اتمسك هنا.`,
            R`الاسم اللي هيتحفظ بيه: UUID عشوائي والامتداد **الحقيقي**. اسم اليوزر ممكن يبقى [[../../server.mjs]] أو فيه حروف ممنوعة على ويندوز.`,
            R`بنكتب الملف في فولدر الرفع. [[path.join]] هنا آمن لأن [[name]] إحنا اللي عاملينه.`,
            R`لوج: الاسم الجديد، والحجم، والاسم الأصلي بـ [[JSON.stringify]] عشان لو فيه حروف غريبة تبان (وده المكان الوحيد اللي بنستخدمه فيه).`,
            R`201 Created، ومعاه الاسم الجديد عشان الـ client يستخدمه بعد كده، والحجم، والعنوان (حقل نص عادي في نفس الفورم، و [[?? ""]] لو مش موجود).`,
            R`بيسمع على [[PORT]] أو 3000 ويطبع إنه جاهز.`,
          ],
          teach: R`## السكربت بيعمل إيه؟

سيرفر بـ endpoint واحد [[POST /upload]] بيستقبل فورم فيه ملف وعنوان، ويقبل PNG و JPEG و PDF بس لحد ٢ MB، ويحفظ الملف باسم عشوائي في [[uploads/]]. اتجرّب بـ [[curl -F]] على Node 24.22.1 (ويندوز)، وبـ [[fetch]] و [[FormData]] على Node 22.23.3 في Docker.

---

## ١. شكل الـ multipart من جوه

سيرفر بيطبع الـ body زي ما هو، و [[curl -F "title=رحلة" -F "file=@note.txt;type=text/plain"]]:

~~~text اللي وصل فعلًا
content-type: multipart/form-data; boundary=------------------------jdAZcYGZ1DOoI8bVSTVono

--------------------------jdAZcYGZ1DOoI8bVSTVono
Content-Disposition: form-data; name="title"

رحلة
--------------------------jdAZcYGZ1DOoI8bVSTVono
Content-Disposition: form-data; name="file"; filename="note.txt"
Content-Type: text/plain

hello

--------------------------jdAZcYGZ1DOoI8bVSTVono--
~~~

- الـ boundary جاي في الـ header، وكل جزء بيبدأ بـ [[--]] + الـ boundary، والآخر بينتهي بـ [[--]] زيادة.
- كل جزء ليه headers صغيرة: [[name]] اسم الحقل، و [[filename]] اسم الملف عند اليوزر، و [[Content-Type]] اللي الـ client **قال** عليه.
- البايتات بعد سطر فاضي. عشان كده تكتب parser بإيدك صعب: البايتات نفسها ممكن يبقى فيها أي حاجة، ولازم تدوّر على الـ boundary في binary.

[[Request.formData()]] بيعمل ده كله.

---

## ٢. الحالات: اتجرّبت كلها

~~~bash
curl -F "title=صورة" -F "file=@pic.png" http://127.0.0.1:3997/upload
~~~

| اللي اتبعت | الرد |
|---|---|
| [[pic.png]] حقيقي (٥٠٨ بايت) و [[title=صورة]] | [[201]] و [[{"name":"<uuid>.png","size":508,"title":"صورة"}]] |
| [[fake.png]] فيه [[<?php echo 1; ?>]] و [[type=image/png]] | [[415]] لأن أول بايتات مش PNG: [[only png, jpg, pdf]] |
| [[pic.png]] بس [[filename=../../evil.png]] | [[201]]، واتحفظ باسم UUID، واللوج كتب [[client name: "../../evil.png"]] |
| [[big.pdf]] ٣ MB | [[413]] من فحص [[content-length]] قبل أي قراية |
| [[big.pdf]] و [[-H "Transfer-Encoding: chunked"]] | [[413]] من [[limited]] (من غيره كان اتحفظ، شوف تحت) |
| حقل [[title]] بس، من غير ملف | [[422]] لأن حقل الملف ناقص: [[field file is required]] |
| [[content-type: application/json]] | [[415]] قبل ما نقرا الـ body: [[send multipart/form-data]] |
| [[boundary=zzz]] و body [[garbage]] | [[400]] لأن الـ parser ملقاش الـ boundary: [[bad multipart body]] |
| [[GET /upload]] | [[404]] لأن الـ endpoint بيقبل POST بس |

---

## ٣. الثغرة اللي لقيناها وإحنا بنجرّب

أول نسخة كان فيها فحص [[content-length]] بس، و [[body: req]] على طول. ده بيبان كفاية، لحد ما الـ client يبعت من غير الـ header:

~~~bash
curl -H "Transfer-Encoding: chunked" -F "file=@big.pdf" http://127.0.0.1:3997/upload
~~~

~~~text الناتج (النسخة القديمة)
{"name":"76adb0b4-....pdf","size":3145737,"title":""}
~~~

ملف ٣ MB اتحفظ وإحنا قايلين ٢ MB. مع chunked مفيش [[content-length]]، فـ [[Number(undefined ?? 0)]] = 0 والفحص عدّى. الحل هو [[limited]]: بيعدّ وهو بيقرا، فمفيش طريقة يتلف حواليه. وبعده نفس الأمر رجّع [[{"error":"file too large"}]].

---

## ٤. رفضت في نص الملف؟ كمّل اقرا للآخر

فحص الدرس الأوتوماتيك وقع مرة على macOS بـ [[TypeError: fetch failed]] وتحتها [[read ECONNRESET]] بعد ٦ ثواني، ولما اتعاد عدّى في 144ms. النسخة الأولى من [[limited]] كانت بترمي الـ 413 أول ما الحد يتعدّى. ده بيعمل مشكلتين:

1. [[throw]] جوه [[for await]] على [[req]] بيقفل الـ request (destroy)، فالسيرفر بيبطّل يقرا والـ client لسه بيبعت باقي الملف. على جهاز بطيء الـ client بياخد reset بدل ما يقرا الـ 413.
2. الاتصال ده [[fetch]] بيرجّعه للـ pool كأنه سليم (keep-alive)، فالطلب **اللي بعده** بيتبعت على اتصال ميت ويقع بـ [[ECONNRESET]].

أول إصلاح جرّبناه كان [[connection: close]] مع أي 413، ووقع على ubuntu وويندوز في الـ CI بـ [[write ECONNABORTED]]: قفلنا الاتصال والـ client لسه بيكتب. الإصلاح الصح هو اللي الدرس عليه دلوقتي:

- **فوق الحد بشوية** (لحد عشر أضعاف): كمّل اقرا وارمي البايتات، ورد 413 بعد ما الـ body يخلص. الـ client بيخلّص بعت ويقرا الرد، والاتصال بيفضل سليم.
- **فوق عشر أضعاف، أو [[content-length]] كبير من الأول:** متستقبلش، ورد 413 ومعاه [[connection: close]] ([[req.complete]] بـ [[false]]) عشان الاتصال ميتعادش استخدامه. هنا الـ client ممكن ياخد reset بدل الـ 413، وده التمن المقبول لإنك رفضت تستقبل ملف ضخم.

اتجرّب ٤٠ لفة بـ fetch والحد 1 KB، كل لفة: صورة، و ٤ KB، و ٩ KB، و ٣ MB بـ [[content-length]]، و ٣ MB من غير الفحص ده، ومن غير ملف:

| الحالة | Node 24.22.1 ويندوز | Node 22.23.5 Docker |
|---|---|---|
| الصورة (الطلب اللي بعد الكبير) | [[201]] ×40 | [[201]] ×40 |
| ٤ KB و ٩ KB (اتقروا للآخر) | [[413]] ×40 | [[413]] ×40 |
| ٣ MB (اترفضوا من غير قراية) | [[ECONNRESET]] ×40 | [[413]] ×40 |
| من غير ملف | [[422]] ×40 | [[422]] ×40 |

ومن غير [[connection: close]] على الحالة الضخمة: الصورة اللي بعدها وقعت **٣٩ من ٤٠** بـ [[ECONNRESET]] على ويندوز. ده بالظبط اللي وقّع الفحص على macOS.

---

## ٥. client بـ Node: fetch و FormData

~~~js client.mjs
import { readFile } from "node:fs/promises";
const fd = new FormData();
fd.append("title", "صورة");
fd.append("file", new Blob([await readFile("pic.png")]), "pic.png");
const r = await fetch("http://127.0.0.1:3997/upload", { method: "POST", body: fd });
console.log(r.status, await r.text());
~~~

~~~text الناتج (Node 22.23.3 في Docker)
201 {"name":"fdda085c-....png","size":508,"title":"صورة"}
415 {"error":"only png, jpg, pdf"}
413 {"error":"file too large"}
422 {"error":"field file is required"}
~~~

[[fetch]] بيعمل الـ boundary والـ [[content-type]] لوحده لما الـ body يبقى [[FormData]]. **متحطش [[content-type]] بإيدك**، هتنسى الـ boundary والسيرفر مش هيعرف يفك.

---

## ٦. من الفورم في المتصفح

~~~html
<form action="/upload" method="post" enctype="multipart/form-data">
  <input name="title">
  <input type="file" name="file" accept="image/png,image/jpeg,application/pdf">
  <button>ارفع</button>
</form>
~~~

من غير [[enctype="multipart/form-data"]] المتصفح بيبعت اسم الملف بس. و [[accept]] بيسهّل على اليوزر، بس مش أمان: أي حد يقدر يبعت أي حاجة بـ curl.

---

## ٧. لما الملفات تبقى كبيرة

[[formData()]] بيحط الملف كله في الذاكرة. لـ ٢ MB ده تمام. لفيديوهات بالـ GB: يا إما parser بيكتب على الديسك وهو بيقرا (busboy، أو [[@fastify/multipart]])، يا إما الأحسن: الـ client يرفع **مباشرة** لـ S3 أو R2 بـ presigned URL، والسيرفر بتاعك ميشوفش البايتات أصلًا.

## الخلاصة

| الخطر | الحماية هنا |
|---|---|
| ملف ضخم يملا الذاكرة | [[content-length]] للرفض السريع + [[limited]] للحد الحقيقي |
| الـ client ياخد reset أو اتصال ميت يتعاد استخدامه | اقرا باقي الملف لحد ١٠× الحد ورد 413، وأكتر من كده [[connection: close]] |
| ملف خطير باسم بريء | النوع من الـ magic bytes، مش [[file.type]] ولا الامتداد |
| path traversal في الاسم | [[randomUUID()]] والامتداد الحقيقي |
| الملف يتشغّل من السيرفر | [[uploads/]] برا الفولدر الـ static |`,
          try: R`احفظ السيرفر وشغّله بـ [[PORT=3997]]، واعمل ملف [[pic.png]] حقيقي (أي صورة) وملف [[fake.png]] فيه نص. جرّب كل سطر في جدول الحالات بـ [[curl -F]]، وبعدين شيل [[limited]] وخلي [[body: req]] وجرّب الـ chunked وشوف الملف الكبير اتحفظ. ورجّعه.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في الـ multipart اللي فوق، الـ boundary كام شرطة في أول كل جزء مقارنةً بالـ header؟ وآخر سطر فيه إيه زيادة؟`, done: R`الجزء بيبدأ بـ [[--]] + الـ boundary (يعني شرطتين زيادة عن اللي في الـ header)، وآخر سطر فيه [[--]] كمان في الآخر عشان يقول «خلصت».` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** client بيعمل [[fetch(url, { method: "POST", headers: { "content-type": "multipart/form-data" }, body: fd })]]. إيه اللي هيرجع؟ وليه؟`, done: R`السيرفر رد 400 [[bad multipart body]]: الـ header اللي كتبته مفيهوش boundary، فالـ parser مش عارف يقسم. الحل تشيل الـ header وتسيب fetch يعمله.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** شيل [[limited]] وارجع لـ [[body: req]]، وابعت [[big.pdf]] (٣ MB) مرة عادي ومرة بـ [[-H "Transfer-Encoding: chunked"]].`, done: R`عادي: 413 من فحص [[content-length]]. chunked: 201 و [[size":3145737]] واتحفظ. وبعد ما رجّعت [[limited]] الاتنين 413.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** شيل سطر [[connection: close]] من [[reply]]، وابعت بـ fetch ٤٠ لفة والحد 1 KB: صورة، و ٤ KB، و ٣ MB، ومن غير ملف. وعدّ ردود الصورة.`, done: R`على ويندوز (Node 24.22.1) الصورة وقعت ٣٩ من ٤٠ بـ [[ECONNRESET]]: الاتصال اللي اتقفل فيه الـ request رجع للـ pool. وبالنسخة اللي في الدرس ٤٠ من ٤٠ [[201]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[GET /files/:name]] بيرجّع الملف المرفوع: الاسم لازم يطابق [[/^[0-9a-f-]{36}\.(png|jpg|pdf)$/]]، والـ [[content-type]] من الامتداد، و [[x-content-type-options: nosniff]].`, done: R`الاسم اللي رجع من الرفع بيفتح الصورة في المتصفح، و [[/files/../server.mjs]] و [[/files/abc.png]] بيرجعوا 404 من غير ما يلمسوا الديسك.` },
            { lvl: 'تحدي', t: R`**ابني:** أكتر من ملف في نفس الفورم بـ [[form.getAll("file")]]: حد ٥ ملفات، وكل واحد بيتفحص نوعه لوحده، والرد array بنتيجة كل ملف (اتحفظ أو اترفض وليه).`, done: R`٣ ملفات (صورة و fake و pdf) رجّعوا ٣ نتايج: 2 اتحفظوا وواحد [[only png, jpg, pdf]]، و ٦ ملفات رجّعوا 422 من غير ما يتحفظ ولا واحد.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بـ [[node:test]] و [[listen(0)]] و [[fetch]] و [[FormData]]: ٥ اختبارات (صورة سليمة 201، و PHP باسم png 415، و ٤ KB مع حد 1 KB 413، و من غير ملف 422، و body بايظ 400)، ولازم الاختبار يتأكد إن [[uploads/]] فيه ملف واحد بس في الآخر.`, done: R`الخمسة بيعدّوا على ويندوز وفي [[node:22-slim]] (زي فحص الدرس الأوتوماتيك اللي طلّع [[codes 201 415 413 422 400]])، والفولدر فيه ملف واحد.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** قبل ما تختار تصليح، جرّبهم كلهم مرة واحدة. اكتب [[compare.mjs]]: سيرفر بيرفض أي body أكبر من 1 KB بـ ٦ طرق مختلفة، و client بيبعت طلب كبير وبعده على طول [[GET /ping]]. وعدّ إيه اللي رجع لكل واحد. وشغّله على ويندوز وعلى لينكس.`, done: R`جدول ٦ طرق × حجمين، وعرفت مين بيخسّر الـ client الـ 413، وعلى أنهي نظام بس.`, sol: R`~~~js compare.mjs
// node compare.mjs [rounds]     which way of refusing a big body leaves the NEXT request alone?
import http from "node:http";
const LIMIT = 1024, rounds = Number(process.argv[2] ?? 40);

async function count(source, stopEarly) {              // read, and stop at the limit or go on to the end
  let size = 0;
  for await (const part of source) { size += part.length; if (stopEarly && size > LIMIT) break; }
  return size;
}
const refuse = (res, headers = {}) => res.writeHead(413, headers).end("too big");
const ways = {
  "read nothing":        async (req, res) => refuse(res),
  "read nothing, close": async (req, res) => refuse(res, { connection: "close" }),
  "stop reading":        async (req, res) => { await count(req, true); refuse(res); },
  "stop, then resume":   async (req, res) => { await count(req.iterator({ destroyOnReturn: false }), true); refuse(res); req.resume(); },
  "stop, then close":    async (req, res) => { await count(req.iterator({ destroyOnReturn: false }), true); refuse(res, { connection: "close" }); },
  "read to the end":     async (req, res) => { if (await count(req, false) > LIMIT) refuse(res); },
};
const why = (e) => e.name === "TimeoutError" ? "no answer in 2s" : e.cause?.code ?? e.cause?.message ?? e.message;
const add = (table, key) => { table[key] = (table[key] ?? 0) + 1; };

for (const [name, way] of Object.entries(ways)) {
  for (const kb of [8, 3000]) {
    const server = http.createServer((req, res) => {
      if (req.url === "/ping") return res.end("pong");
      way(req, res).catch(() => refuse(res));
    });
    await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
    const base = $__bthttp://127.0.0.1:$__{server.address().port}$__bt;
    const big = {}, next = {};
    for (let i = 0; i < rounds; i++) {
      await fetch(base + "/upload", { method: "POST", body: new Uint8Array(kb * 1024), signal: AbortSignal.timeout(2000) }).then(async (r) => { await r.text(); add(big, r.status); }, (e) => add(big, why(e)));
      await fetch(base + "/ping", { signal: AbortSignal.timeout(2000) }).then(async (r) => { await r.text(); add(next, r.status); }, (e) => add(next, why(e)));
    }
    console.log(name.padEnd(20), String(kb).padStart(5) + " KB", " big:", JSON.stringify(big), " next:", JSON.stringify(next));
    server.closeAllConnections(); server.close();
  }
}
process.exit(0);
~~~

~~~bash
node compare.mjs 20
docker run --rm -v "$PWD:/lab:ro" node:24-alpine node /lab/compare.mjs 20
~~~

(التاني من PowerShell أو لينكس. في Git Bash حط قبله [[MSYS_NO_PATHCONV=1]].)

~~~text ويندوز، Node 24 (سطور الـ 8 KB كلها 413 و 200، شلتها)
read nothing          3000 KB  big: {"413":20}  next: {"200":20}
read nothing, close   3000 KB  big: {"413":2,"ECONNRESET":18}  next: {"200":20}
stop reading          3000 KB  big: {"413":10,"no answer in 2s":10}  next: {"200":20}
stop, then resume     3000 KB  big: {"413":20}  next: {"200":20}
stop, then close      3000 KB  big: {"413":1,"ECONNRESET":19}  next: {"200":20}
read to the end       3000 KB  big: {"413":20}  next: {"200":20}
~~~

~~~text لينكس، Node 22 و 24 (١٠ لفات)
كل السطور: big: {"413":10}  next: {"200":10}
~~~

**اقرا الجدول:**

- **على لينكس كل الطرق «شغالة».** لو جرّبت هناك بس، هتختار أي واحدة وتقول تمام. نفس الكود على ويندوز بيضيّع الـ 413 من ١٨ client من ٢٠.
- [[connection: close]] والـ client لسه بيبعت: الاتصال اتقفل، والـ client خد [[ECONNRESET]] بدل ما يقرا «الملف كبير».
- [[break]] جوه [[for await]] على [[req]] بيقفل الـ request من وراك. نص الطلبات فضلت مستنية رد. عشان كده المهلة [[AbortSignal.timeout]] موجودة: من غيرها السكربت نفسه وقف دقايق.
- [[req.iterator({ destroyOnReturn: false })]] ومعاها [[req.resume()]] نجحوا هنا. بس في سيرفر الدرس الـ body داخل [[new Request(...)]]، وهناك مكفّوش. فالمقارنة بتفرز الاختيارات، والحكم الأخير على الكود الحقيقي.

**تفاصيل بتخلي التجربة صادقة:**

- الطلب التاني [[/ping]]، مش [[/upload]] تاني. أول تجربة عملتها كان الطلب التاني رايح لنفس الـ handler، فرد 400 لوحده، وافتكرت إن باقي الملف اتقري كأنه request جديد. كان استنتاج غلط كامل، سببه إن الطلب ملوش إجابة صح معروفة.
- سيرفر جديد لكل سطر، فمفيش اتصال قديم بيأثر على اللي بعده.
- حجمين. الـ 8 KB بيوصل كله قبل الرد، فكل الطرق بتنجح معاه، واختبار بملف صغير مش هيوريك حاجة.

**الغلطة الشائعة:** تجرّب تصليح واحد، ينجح مرة على جهازك، وتعمله push. إصلاح [[connection: close]] عدّى كده، ووقع في الـ CI.` }
          ],
          deep: {
            why: R`رفع الملفات من أخطر الأماكن في أي تطبيق: ملف PHP أو HTML باسم صورة بيتشغّل من السيرفر أو بيعمل XSS، واسم [[../../]] بيكتب فوق ملفات السيرفر، وملف ٥ GB بيوقّعه. والمكتبات بتحل الـ parsing بس، القرارات الأمنية (الحجم والنوع والاسم والمكان) انت اللي بتاخدها في أي حالة.`,
            how: R`[[new Request(url, { body, duplex: "half" })]] في Node بيستخدم undici، وبيقبل أي async iterable كـ body. [[formData()]] بيقرا الـ body كله وبيدوّر على الـ boundary اللي في الـ [[content-type]]، ولكل جزء بيقرا الـ headers بتوعه: لو فيه [[filename]] يعمل [[File]] (Blob ليه [[name]] و [[type]] و [[size]])، ولو لأ يعمل string. ولما الـ generator بتاعنا يرمي error، undici بيوقف القراية ويرفض الـ promise بنفس الـ error، فالـ [[status]] بيوصل للـ catch. والـ magic bytes ثابتة في بداية كل صيغة (PNG: [[89 50 4E 47 0D 0A 1A 0A]]، و JPEG: [[FF D8 FF]]، و PDF: [[25 50 44 46]] يعني [[%PDF]]، و ZIP و DOCX: [[50 4B 03 04]]).`,
            when: R`صور البروفايل، والمستندات، وإيصالات الدفع، والـ CSV للاستيراد: أي ملف صغير لحد كام MB. ولما الملفات كبيرة أو كتير: presigned URL لـ S3 أو R2 والسيرفر بيدّي إذن بس، أو parser بيكتب على الديسك (busboy). وفي Express أو Fastify: multer أو [[@fastify/multipart]] بنفس قواعد الأمان.`,
            mistakes: R`تثق في [[file.type]] أو الامتداد. وتحفظ بـ [[file.name]] ([[path.join(UPLOADS, "../../x")]] بيطلع برا الفولدر). وتعتمد على [[content-length]] لوحده (chunked بيعدّيه). وتحفظ في [[public/]] اللي بيتعرض static. وتكتب [[content-type]] بإيدك في الـ client. وتنسى [[enctype]] في الفورم. وتستخدم [[formData()]] لملفات بالـ GB فالذاكرة تخلص. وترمي 413 في نص الملف: الـ request بيتقفل، والـ client ياخد reset، والطلب اللي بعده يقع على اتصال ميت (كمّل اقرا للآخر، ولو ضخم اقفل الاتصال).`,
          },
          sol: R`الحالات كلها في جدول الشرح. لما شلت [[limited]]، [[curl -H "Transfer-Encoding: chunked" -F "file=@big.pdf"]] رجّع [[size":3145737]] واتحفظ، ولما رجّعته رجّع [[{"error":"file too large"}]]. واسم [[../../evil.png]] اتحفظ بـ UUID، ومفيش أي ملف اتكتب برا [[uploads/]].`,
          solCode: R`// client.mjs: نفس الاختبار من Node
import { readFile } from "node:fs/promises";
const fd = new FormData();
fd.append("title", "صورة");
fd.append("file", new Blob([await readFile("pic.png")]), "pic.png");
const r = await fetch("http://127.0.0.1:3997/upload", { method: "POST", body: fd });
console.log(r.status, await r.text());
// 201 {"name":"<uuid>.png","size":508,"title":"صورة"}`,
          flag: "script",
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import http from "node:http";
const MAX = 1024;
async function* limited(stream, max) {
  let size = 0;
  for await (const chunk of stream) {
    size += chunk.length;
    if (size > max * 10) throw Object.assign(new Error("file too large"), { status: 413 });
    if (size <= max) yield chunk;
  }
  if (size > max) throw Object.assign(new Error("file too large"), { status: 413 });
}
const server = http.createServer(async (req, res) => {
  const reply = (s) => {
    if (!res.req.complete) res.setHeader("connection", "close");
    res.writeHead(s); res.end(String(s));
  };
  let form;
  try {
    form = await new Request("http://local/", { method: "POST", headers: req.headers, body: limited(req, MAX), duplex: "half" }).formData();
  } catch (err) { return reply(err.status ?? 400); }
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return reply(422);
  const b = new Uint8Array(await file.arrayBuffer());
  reply(b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 ? 201 : 415);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + server.address().port;
const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 0, 0]);
const cases = [new Blob([png]), new Blob(["<?php echo 1; ?>"]), new Blob([new Uint8Array(4000)]), null];
const codes = [];
for (const blob of cases) {
  const fd = new FormData();
  fd.append("title", "test");
  if (blob) fd.append("file", blob, "x.png");
  const r = await fetch(url, { method: "POST", body: fd });
  codes.push(r.status);
  if (r.status === 413) console.log("413 connection:", r.headers.get("connection"));
}
codes.push((await fetch(url, { method: "POST", headers: { "content-type": "multipart/form-data; boundary=zzz" }, body: "garbage" })).status);
console.log("codes", codes.join(" "));
server.close();`, expect: [R`413 connection: keep-alive`, R`codes 201 415 413 422 400`] },
          ],
        },
        {
          cmd: "WebRTC بين جهازين من Node",
          title: "وصلة مباشرة بـ node-datachannel: الـ offer والـ answer، وأنواع الـ candidates، و STUN و TURN، والـ VPN، والـ backpressure",
          desc: R`عايز برنامجين Node على جهازين في مكانين مختلفين يكلموا بعض **على طول**، من غير ما الداتا تعدّي على سيرفر في النص. المشكلة إن كل جهاز ورا راوتر، والراوتر مبيدخّلش حد من بره. WebRTC بيحل ده: الجهازين بيتعرّفوا عن طريق سيرفر صغير (signaling)، وبعدها يفتحوا طريق مباشر بينهم.

في الدرس هتبني الوصلة، وهتشوفها في معمل فيه راوترين حقيقيين: مرة الطريق المباشر بيشتغل، ومرة مبيشتغلش غير عن طريق TURN. وبعدها الفخاخ اللي وقّعتنا: VPN بياخد الترافيك، ورسالة أكبر من الحد، وقناة بتتقفل لوحدها عشان محدش ماسكها.`,
          example: R`import ndc from 'node-datachannel';
const a = new ndc.PeerConnection('a', { iceServers: [] });
const b = new ndc.PeerConnection('b', { iceServers: [] });
a.onLocalDescription((sdp, type) => b.setRemoteDescription(sdp, type));
b.onLocalDescription((sdp, type) => a.setRemoteDescription(sdp, type));
a.onLocalCandidate((candidate, mid) => b.addRemoteCandidate(candidate, mid));
b.onLocalCandidate((candidate, mid) => a.addRemoteCandidate(candidate, mid));
let incoming;
b.onDataChannel((dc) => {
  incoming = dc;
  dc.onMessage((text) => dc.sendMessage($__btpong to $__{text}$__bt));
});
const chat = a.createDataChannel('chat');
chat.onOpen(() => chat.sendMessage('hello'));
chat.onMessage((text) => {
  console.log(text);
  a.close(); b.close(); ndc.cleanup();
});`,
          lines: [
            R`المكتبة. بتتسطّب بـ [[npm i node-datachannel]]، وجواها libdatachannel (مكتوبة C++) جاهزة للنظام بتاعك.`,
            R`أول طرف. [[PeerConnection]] = «طرف واحد من الوصلة». [['a']] اسم للّوج بس، و [[iceServers: []]] يعني من غير STUN ولا TURN (الطرفين على نفس الجهاز).`,
            R`الطرف التاني. حطيناهم في برنامج واحد عشان نشوف الفكرة من غير شبكة.`,
            R`أول ما [[a]] يجهّز وصفه (الـ offer)، بنسلّمه لـ [[b]]. السطر ده هو الـ signaling كله: توصيل نص من طرف للتاني.`,
            R`و [[b]] بيرد بوصفه (الـ answer)، وبيرجع لـ [[a]].`,
            R`كل عنوان [[a]] يلاقيه لنفسه (candidate) بيتبعت لـ [[b]]. [[mid]] = العنوان ده تبع أنهي جزء من الـ SDP.`,
            R`ونفس الكلام في الاتجاه التاني.`,
            R`متغير هيمسك القناة. من غيره القناة ممكن تتقفل لوحدها (القسم ٧).`,
            R`[[b]] مبيعملش قناة، هو بيستقبل اللي [[a]] فتحها.`,
            R`بنمسك القناة في المتغير.`,
            R`أي رسالة تيجي بنرد عليها.`,
            R`نهاية الـ callback بتاع القناة.`,
            R`[[a]] بيفتح قناة اسمها [[chat]]. اللحظة دي هي اللي بتبدأ كل حاجة: المكتبة بتعمل الـ offer لوحدها.`,
            R`مينفعش تبعت قبل [[onOpen]]: الوصلة لسه بتتفتح.`,
            R`الناحية دي بتسمع برضه: القناة رايح جاي، فالرد بيوصل على نفس القناة اللي بعتنا منها.`,
            R`بيطبع [[pong to hello]]، يعني الرسالة راحت للطرف التاني ورجعت منه.`,
            R`قفل الطرفين، و [[ndc.cleanup()]] بتقفل الـ threads بتاعة المكتبة، من غيرها البرنامج ممكن ميخرجش.`,
            R`نهاية الـ callback.`,
          ],
          try: R`شغّل المثال، وبعدين امسح سطر [[a.onLocalCandidate]] و [[b.onLocalCandidate]] الاتنين وزوّد [[a.onStateChange((s) => console.log("a", s))]] وشغّله تاني: هيطبع [[a connecting]]، وبعد حوالي ٤٠ ثانية [[a failed]]، والبرنامج مش هيخرج لوحده (Ctrl+C). الطرفين عندهم الوصف بس محدش عارف عنوان التاني. ده اللي بيحصل لما الـ signaling يضيّع رسايل.`,
          pre: [{ to: "node/EventEmitter في Node", why: R`كل حاجة هنا events: وصل وصف، اتفتحت قناة، جت رسالة` }, { to: "net/nat", why: R`ليه الجهاز اللي ورا راوتر محدش بيوصله من بره` }],
          teach: R`## ١. الكلمات الأول

| الكلمة | يعني إيه |
|---|---|
| **peer** | طرف من الاتنين |
| **SDP** | نص بيوصف الطرف: بصمة شهادته، وكلمة سر مؤقتة للوصلة، ونوع القنوات |
| **offer / answer** | الـ SDP بتاع اللي بدأ، والـ SDP بتاع اللي رد |
| **signaling** | الطريقة اللي بتوصّل بيها النصين دول بين الطرفين. WebRTC **مبيحددهاش**: WebSocket أو HTTP أو حتى تنسخهم بإيدك |
| **ICE** | عملية تجميع العناوين وتجربتها لحد ما اتنين يشتغلوا مع بعض |
| **candidate** | عنوان واحد ([[ip:port]]) ممكن الطرف يتوصّل عليه |
| **STUN** | سيرفر بيقولك «أنا شايفك جاي من العنوان ده» |
| **TURN** | سيرفر بينقل الداتا نفسها لما المباشر يفشل |
| **data channel** | القناة اللي بتبعت فيها، مشفّرة لوحدها (DTLS) |

سيرفر الـ signaling بيشوف الـ SDP بس. الرسايل نفسها مبتعدّيش عليه. بس لو حد غيّر الـ SDP وهو معدّي، يقدر يقعد في النص، وعلاج ده درس لوحده: [[ربط جهاز بـ QR وتوقيع]] في كورس الأمان.

---

## ٢. سيرفر الـ signaling

~~~js signal.mjs
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });
const peers = {};
const waiting = { caller: [], answerer: [] };

wss.on('connection', (ws, req) => {
  const role = req.url.slice(1);
  if (!(role in waiting)) return ws.close();
  const other = role === 'caller' ? 'answerer' : 'caller';
  peers[role] = ws;
  for (const text of waiting[role].splice(0)) ws.send(text);

  ws.on('message', (data) => {
    const text = data.toString();
    const m = JSON.parse(text);
    console.log($__bt$__{role} -> $__{other}: $__{m.kind} ($__{text.length} bytes)$__bt);
    if (peers[other]?.readyState === 1) peers[other].send(text);
    else waiting[other].push(text);
  });
  ws.on('close', () => delete peers[role]);
});
console.log('signaling on 8080');
~~~

- كل طرف بيفتح WebSocket باسم دوره: [[/caller]] أو [[/answerer]]، واللي ييجي من واحد يروح للتاني زي ما هو.
- **[[waiting]]:** لو طرف بعت قبل ما التاني يوصل، الرسايل بتستنى. من غيرها أول offer بيضيع والوصلة بتفضل واقفة من غير أي error.
- **[[role in waiting]]:** أي دور تالت بيتقفل عليه.

---

## ٣. الطرف نفسه

~~~js peer.mjs
import ndc from 'node-datachannel';
import WebSocket from 'ws';

const role = process.argv[2];
const { SIGNAL = 'ws://127.0.0.1:8080', ICE = '', BIND, POLICY } = process.env;

const t0 = performance.now();
const log = (...a) => console.log($__bt$__{Math.round(performance.now() - t0)}ms$__bt, ...a);
const ws = new WebSocket($__bt$__{SIGNAL}/$__{role}$__bt);
const send = (m) => ws.send(JSON.stringify(m));

const pc = new ndc.PeerConnection(role, {
  iceServers: ICE ? ICE.split(',') : [],
  ...(BIND && { bindAddress: BIND }),
  ...(POLICY && { iceTransportPolicy: POLICY }),
});
pc.onLocalDescription((sdp, type) => send({ kind: type, sdp }));
pc.onLocalCandidate((candidate, mid) => {
  log('candidate', candidate.replace(/^a=candidate:/, ''));
  send({ kind: 'candidate', candidate, mid });
});
pc.onGatheringStateChange((s) => log('gathering', s));
pc.onStateChange((s) => {
  log('state', s);
  if (s === 'connected') {
    const { local, remote } = pc.getSelectedCandidatePair();
    log($__btroute $__{local.type} $__{local.address}:$__{local.port} -> $__{remote.type} $__{remote.address}:$__{remote.port}$__bt);
  }
  if (s === 'failed') finish(1);
});

ws.on('message', (data) => {
  const m = JSON.parse(data);
  if (m.kind === 'candidate') pc.addRemoteCandidate(m.candidate, m.mid);
  else pc.setRemoteDescription(m.sdp, m.kind);
});
ws.on('error', (e) => { log('signaling', e.message); finish(1); });

let channel; // hold it: an unreferenced channel is garbage collected and closes
function talk(dc) {
  channel = dc;
  dc.onMessage((text) => {
    log('got', text);
    if (role === 'answerer') dc.sendMessage($__btpong to "$__{text}"$__bt);
    else finish(0);
  });
}
if (role === 'caller') {
  ws.on('open', () => {
    const dc = pc.createDataChannel('chat');
    dc.onOpen(() => { ws.close(); dc.sendMessage('hello'); });
    talk(dc);
  });
} else {
  pc.onDataChannel(talk);
}

function finish(code) {
  setTimeout(() => {
    pc.close();
    ws.terminate();
    ndc.cleanup();
    process.exit(code);
  }, 300);
}
setTimeout(() => { log('timeout'); finish(1); }, 40_000).unref();
~~~

- **نفس الملف للطرفين.** الفرق سطر واحد: [[caller]] بيعمل [[createDataChannel]]، و [[answerer]] بيستنى [[onDataChannel]].
- **[[iceServers]]:** بتيجي من متغير البيئة [[ICE]] مفصولة بفاصلة، عشان نجرّب من غير ما نعدّل كود.
- **[[getSelectedCandidatePair()]]:** بعد [[connected]] بتقولك الوصلة ماشية منين لفين. **اطبعها دايمًا**: من غيرها مش هتعرف إنت مباشر ولا على TURN.
- **[[ws.close()]] بعد [[onOpen]]:** الـ signaling خلص شغله. الرسالة بتوصل وهو مقفول، وده إثبات إن الطريق مباشر.

### على جهاز واحد

~~~bash
npm i ws node-datachannel
node signal.mjs              # ترمنال ١
node peer.mjs answerer       # ترمنال ٢
node peer.mjs caller         # ترمنال ٣
~~~

~~~text سيرفر الـ signaling (ويندوز 11، Node 24، node-datachannel 0.33.7)
signaling on 8080
caller -> answerer: offer (504 bytes)
caller -> answerer: candidate (102 bytes)
...
answerer -> caller: answer (504 bytes)
answerer -> caller: candidate (102 bytes)
...
~~~

~~~text طرف الـ caller (آخره)
28ms state connecting
39ms state connected
43ms got pong to "hello"
~~~

---

## ٤. إزاي تقرا سطر candidate

~~~text
1 1 UDP 2114977791 10.10.1.50 42032 typ host
2 1 UDP 1678769919 203.0.113.101 42032 typ srflx raddr 0.0.0.0 rport 0
3 1 UDP 1048063 203.0.113.20 49289 typ relay raddr 0.0.0.0 rport 0
~~~

بالترتيب: رقم، و component، والبروتوكول، و **الأولوية**، والعنوان، والبورت، و [[typ]] = النوع:

| النوع | العنوان ده بتاع مين | جه منين | بيشتغل إمتى |
|---|---|---|---|
| [[host]] | الكارت في جهازك | من النظام | الطرفين على نفس الشبكة |
| [[srflx]] | الراوتر بتاعك من بره | سيرفر STUN قالك | الراوترين بيسمحوا بالمباشر |
| [[prflx]] | عنوان اتكشف وقت التجربة نفسها | من باكت جت من الطرف التاني | زي srflx |
| [[relay]] | سيرفر TURN | TURN حجزهولك | دايمًا تقريبًا، بس كل الداتا بتلف |

بص على الأولوية: host أعلى من srflx، وده أعلى بكتير من relay. يعني ICE بيجرّب المباشر الأول، و TURN آخر حل.

---

## ٥. المعمل: راوترين وإنترنت في Docker

شبكتين بيت وكافيه، كل واحدة ورا راوتر بيعمل NAT، وفي النص «إنترنت» عليه الـ signaling وسيرفر coturn (بيشتغل STUN و TURN مع بعض).

~~~text
answerer 10.10.1.50 ── router-home 203.0.113.101 ──┐
                                                   ├── signal 203.0.113.10 / turn 203.0.113.20
caller   10.10.2.50 ── router-cafe 203.0.113.102 ──┘
~~~

~~~dockerfile Dockerfile
FROM node:24-alpine
RUN apk add --no-cache iproute2 iptables
WORKDIR /app
COPY package.json ./
RUN npm i ws node-datachannel
COPY *.mjs ./
~~~

~~~yaml compose.yaml
name: rtc-lab

x-peer: &peer
  image: lab-rtc
  build: .
  cap_add: [NET_ADMIN]
  init: true
  environment: &env
    SIGNAL: ws://203.0.113.10:8080
    ICE: $__{ICE:-}
    POLICY: $__{POLICY:-}

x-router: &router
  image: lab-rtc
  cap_add: [NET_ADMIN]
  init: true
  sysctls: { net.ipv4.ip_forward: 1 }
  command:
    - sh
    - -c
    - |
      iptables -t nat -A POSTROUTING -s $$LAN -j MASQUERADE $__{NAT:-}
      iptables -P INPUT DROP
      iptables -P FORWARD DROP
      iptables -A FORWARD -s $$LAN -j ACCEPT
      iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
      sleep infinity

services:
  signal:
    image: lab-rtc
    init: true
    command: node signal.mjs
    networks: { internet: { ipv4_address: 203.0.113.10 } }
  turn:
    image: coturn/coturn:alpine
    command: -n --log-file=stdout --realm=lab.test --lt-cred-mech --user=lab:lab-pass --listening-ip=203.0.113.20 --relay-ip=203.0.113.20
    networks: { internet: { ipv4_address: 203.0.113.20 } }
  router-home:
    <<: *router
    environment: { LAN: 10.10.1.0/24 }
    networks:
      home: { ipv4_address: 10.10.1.2 }
      internet: { ipv4_address: 203.0.113.101 }
  router-cafe:
    <<: *router
    environment: { LAN: 10.10.2.0/24 }
    networks:
      cafe: { ipv4_address: 10.10.2.2 }
      internet: { ipv4_address: 203.0.113.102 }
  answerer:
    <<: *peer
    command: sh -c "ip route replace default via 10.10.1.2 && node peer.mjs answerer"
    networks: { home: { ipv4_address: 10.10.1.50 } }
    depends_on: [signal, turn, router-home]
  caller:
    <<: *peer
    command: sh -c "ip route replace default via 10.10.2.2 && node peer.mjs caller"
    networks: { cafe: { ipv4_address: 10.10.2.50 } }
    depends_on: [signal, turn, router-cafe, answerer]

networks:
  home: { ipam: { config: [{ subnet: 10.10.1.0/24, gateway: 10.10.1.1 }] } }
  cafe: { ipam: { config: [{ subnet: 10.10.2.0/24, gateway: 10.10.2.1 }] } }
  internet: { ipam: { config: [{ subnet: 203.0.113.0/24, gateway: 203.0.113.1 }] } }
~~~

- **[[ip route replace default via 10.10.1.2]]:** بنخلّي الجهاز يخرج من الراوتر بتاعنا مش من Docker. محتاجة [[NET_ADMIN]]، وده جوه الكونتينر بس.
- **[[MASQUERADE]]:** الراوتر بيبدّل عنوان الجهاز بعنوانه هو. ومعاها [[--random-fully]] (من متغير [[NAT]]) بيختار بورت عشوائي **لكل وجهة**، وده تقليد للراوترات المتشددة وشبكات الموبايل.
- **[[FORWARD DROP]] وبعدها السماح بـ [[ESTABLISHED]]:** محدش من بره بيدخل غير لو الجهاز كلّمه الأول.
- **[[INPUT DROP]]:** شكلها زيادة، ومن غيرها المعمل بيكدب. القسم ٦.

~~~bash
docker compose build signal
docker compose up -d signal turn router-home router-cafe

STUN=stun:203.0.113.20:3478
TURN=$STUN,turn:lab:lab-pass@203.0.113.20:3478
call() {                       # مكالمة جديدة من الأول بالـ ICE اللي تديهولها
  docker compose rm -sf caller answerer
  docker compose restart signal
  ICE=$1 docker compose up --exit-code-from caller caller answerer | grep -E 'route|failed'
}
call ""                        # من غير STUN
call $STUN

export NAT=--random-fully      # الراوترات تتعمل من جديد بالقاعدة المتشددة
docker compose up -d router-home router-cafe
call $STUN
call $TURN
~~~

- **[[rm -sf]] و [[restart signal]]:** عشان مفيش رسالة من المكالمة اللي فاتت تفضل مستنية في السيرفر وتلخبط الجديدة.
- **[[export NAT]]** مش بتأثر على راوتر شغال: لازم [[up -d]] بعدها، و Compose بيشوف إن الأمر اتغيّر فبيعمله من جديد.

النتايج الأربعة (كل واحدة اتشغّلت):

| الراوتر | [[ICE]] | النتيجة |
|---|---|---|
| عادي | فاضي | [[state failed]] بعد ٤٠ ثانية: كل طرف عارف عنوان داخلي بس |
| عادي | STUN | [[route srflx 203.0.113.102:36473 -> srflx 203.0.113.101:42032]] في ٩٩ms |
| [[--random-fully]] | STUN | [[state failed]]: البورت اللي STUN شافه مش هو اللي الراوتر بيستخدمه مع الطرف التاني |
| [[--random-fully]] | STUN و TURN | [[route prflx 203.0.113.102:20013 -> relay 203.0.113.20:49289]] في ٣٣٦ms |

أوقات صف TURN بيطلع [[relay -> relay]] بدل [[prflx -> relay]]: حسب أنهي زوج رد الأول، والاتنين معدّيين على السيرفر. الخلاصة: **STUN لوحده مش كفاية لمنتج حقيقي.** جزء من الناس مش هيوصلوا غير بـ TURN.

> متستناش [[failed]]: ٤٠ ثانية كتير على مستخدم. اعمل timeout بتاعك (١٥ ثانية مثلًا) ورسالة واضحة.

---

## ٦. فخ المعمل: الـ STUN فشل مع راوتر عادي

أول تشغيل كان من غير سطر [[INPUT DROP]]، والوصلة المباشرة فشلت مع إن كل حاجة صح. التضييق كان من جدول الـ NAT في الراوتر:

~~~text docker compose exec router-home cat /proc/net/nf_conntrack
udp 17 29 src=203.0.113.102 dst=203.0.113.101 sport=16578 dport=56521 [UNREPLIED] ...
udp 17 29 src=10.10.1.50 dst=203.0.113.102 sport=56521 dport=56576 [UNREPLIED] ...
~~~

- **اللي ظاهر:** جهازنا بيبعت للطرف التاني على [[56576]] (البورت اللي STUN قاله)، بس باكتات الطرف التاني جاية من [[16578]]. يعني راوتر الكافيه غيّر البورت مع إنه راوتر عادي، والاتنين [[UNREPLIED]]: كل واحد بيخبط على باب غلط.
- **التفسير:** باكت جهازنا وصلت راوتر الكافيه قبل ما جهاز الكافيه يبعت. الراوتر قبلها كأنها ليه هو، فالمكان ده في الجدول اتحجز، ولما جهاز الكافيه بعت، الـ NAT اضطر يختار بورت تاني.
- **الإثبات:** [[iptables -P INPUT DROP]] بترمي الباكت دي من غير ما تحجز مكان. زوّدنا السطر ده بس، والوصلة فتحت في ٩٩ms. وراوترات البيوت بتقفل اللي جاي من بره أصلًا.

الدرس: لو المعمل فشل، **شوف المعمل شبه الواقع ولا لأ** قبل ما تغيّر كودك.

---

## ٧. فخ: القناة بتتقفل لوحدها

في تجربة نقل ٤٠ MB المستقبِل موصلوش ولا بايت، من غير error، ومرات تانية طلع [[DataChannel is closed]]. السبب كان في السطر ده:

~~~js
b.onDataChannel((dc) => dc.onMessage(receive));   // مفيش حد ماسك dc بعد السطر ده
~~~

الـ [[dc]] مفيش متغير بيشاور عليه، فالـ garbage collector شاله، ولما اتشال القناة اتقفلت. في التجارب الصغيرة الـ GC مبيشتغلش، فالكود بيبان سليم. الإثبات، بـ GC بإيدينا:

~~~js gc.mjs
import ndc from 'node-datachannel';
const keep = process.argv[2] === 'keep';
const a = new ndc.PeerConnection('a', { iceServers: [] }), b = new ndc.PeerConnection('b', { iceServers: [] });
for (const [me, other] of [[a, b], [b, a]]) {
  me.onLocalDescription((sdp, type) => other.setRemoteDescription(sdp, type));
  me.onLocalCandidate((c, mid) => other.addRemoteCandidate(c, mid));
}
const held = []; let n = 0;
b.onDataChannel((dc) => { if (keep) held.push(dc); dc.onMessage(() => n++); });
const dc = a.createDataChannel('data');
dc.onClosed(() => console.log('sender: channel closed'));
dc.onOpen(() => {
  const t = setInterval(() => { try { dc.sendMessage('tick'); } catch (e) { console.log(e.message); clearInterval(t); } }, 100);
  setTimeout(() => { console.log('received before gc', n); globalThis.gc(); }, 1050);
  setTimeout(() => { console.log('received after', n); process.exit(0); }, 2100);
});
~~~

~~~text node --expose-gc gc.mjs    ثم    node --expose-gc gc.mjs keep
received before gc 9
sender: channel closed
sendMessage() called on destroyed channel
received after 9

received before gc 9
received after 19
~~~

القاعدة: أي [[pc]] أو [[dc]] لازم يفضل في متغير أو [[Set]] طول ما هو شغال.

---

## ٨. حجم الرسالة والـ backpressure

للرسالة حد (هنا [[262144]] بايت، يعني 256 KB)، وأكبر من كده بترمي error. وكمان لو بعت فيديو كبير مرة واحدة، أي ضغطة زرار بعده بتستنى وراه في الطابور. فبنقطّع: كل حتة 16 KB، أول بايت فيها بيقول «دي آخر حتة ولا لأ».

~~~js bulk.mjs
import ndc from 'node-datachannel';

const PIECE = 16 * 1024 - 1;
const LAST = 1;
const LIMIT = process.argv[2] === 'wait' ? 1024 * 1024 : Infinity;

const a = new ndc.PeerConnection('a', { iceServers: [] });
const b = new ndc.PeerConnection('b', { iceServers: [] });
for (const [me, other] of [[a, b], [b, a]]) {
  me.onLocalDescription((sdp, type) => other.setRemoteDescription(sdp, type));
  me.onLocalCandidate((c, mid) => other.addRemoteCandidate(c, mid));
}

let parts = [];
let incoming; // keep it: a channel nobody holds is garbage collected and closes
b.onDataChannel((channel) => {
  incoming = channel;
  channel.onMessage(receive);
});
function receive(m) {
  parts.push(m.subarray(1));
  if (!(m[0] & LAST)) return;
  const whole = Buffer.concat(parts);
  parts = [];
  if (whole.length > 100) return console.log($__btfile $__{whole.length} bytes, ok: $__{whole.equals(file)}$__bt);
  console.log($__btkey waited $__{Date.now() - Number(whole)}ms$__bt);
  setTimeout(() => { a.close(); b.close(); ndc.cleanup(); process.exit(0); }, 100);
}

const file = Buffer.alloc(40 * 1024 * 1024, 'ab');
const dc = a.createDataChannel('data');

const drained = () => new Promise((resolve) => {
  if (dc.bufferedAmount() <= LIMIT) return resolve();
  dc.setBufferedAmountLowThreshold(LIMIT / 2);
  dc.onBufferedAmountLow(resolve);
});

async function send(buf) {
  let peak = 0;
  for (let at = 0; at < buf.length; at += PIECE) {
    const last = at + PIECE >= buf.length ? LAST : 0;
    dc.sendMessageBinary(Buffer.concat([Buffer.from([last]), buf.subarray(at, at + PIECE)]));
    peak = Math.max(peak, dc.bufferedAmount());
    if (LIMIT < Infinity) await drained();
  }
  return peak;
}

dc.onOpen(async () => {
  console.log('max message', dc.maxMessageSize());
  try {
    dc.sendMessageBinary(file);
  } catch (e) {
    console.log('one piece:', e.message);
  }
  const peak = await send(file);
  console.log($__btqueued at most $__{(peak / 1024 / 1024).toFixed(1)} MB$__bt);
  await send(Buffer.from(String(Date.now())));
});
~~~

~~~text node bulk.mjs all    ثم    node bulk.mjs wait
max message 262144
one piece: libdatachannel error while sending data channel message: Message size exceeds limit
queued at most 6.1 MB
file 41943040 bytes, ok: true
key waited 256ms

max message 262144
one piece: libdatachannel error while sending data channel message: Message size exceeds limit
queued at most 1.0 MB
file 41943040 bytes, ok: true
key waited 73ms
~~~

- **[[bufferedAmount()]]:** كام بايت لسه في الطابور عندك. ده مقياس «الشبكة لاحقة عليا ولا لأ».
- **[[setBufferedAmountLowThreshold]] و [[onBufferedAmountLow]]:** «ناديني لما الطابور ينزل عن كذا»، فبنقف نستنى بدل ما نملا الرام.
- **ده اسمه backpressure:** اللي بيبعت بيهدّى على سرعة اللي بيستقبل. نفس فكرة [[streams و pipeline]].
- الـ ٤٠ MB اتبعتت في الحالتين، بس الزرار استنى ٢٥٦ms من غيره و ٧٣ms بيه. وده على جهاز واحد؛ على شبكة بطيئة الفرق بالثواني.

---

## ٩. الـ VPN بياخد الوصلة

لو الجهاز عليه VPN بيمشّي كل الترافيك فيه، STUN هيقولك عنوان سيرفر الـ VPN مش عنوان بيتك، والوصلة هتلف حوالين العالم. اتقاس على ويندوز 11 وVPN شغال (العناوين متبدّلة للخصوصية):

~~~js gather.mjs
import ndc from 'node-datachannel';

const { ICE = '', BIND } = process.env;
const t0 = performance.now();
const pc = new ndc.PeerConnection('probe', {
  iceServers: ICE ? ICE.split(',') : [],
  ...(BIND && { bindAddress: BIND }),
});
pc.onLocalCandidate((c) => {
  const [, , , , address, port, , type] = c.split(' ');
  console.log(type.padEnd(6), address, port);
});
pc.onGatheringStateChange((s) => {
  if (s !== 'complete') return;
  console.log($__btcomplete in $__{Math.round(performance.now() - t0)}ms$__bt);
  setTimeout(() => { pc.close(); ndc.cleanup(); process.exit(0); }, 50);
});
pc.createDataChannel('probe');
~~~

~~~text node gather.mjs
host   192.168.1.20 63586
host   10.99.0.2 63586
srflx  198.51.100.7 39294        <- سيرفر الـ VPN
complete in 1202ms
~~~

~~~text BIND=192.168.1.20
host   192.168.1.20 63589
srflx  203.0.113.44 63589        <- راوتر البيت
complete in 73ms
~~~

[[bindAddress]] بتقول للمكتبة «اخرجي من الكارت ده بس». وعشان تجيب عنوان الكارت الحقيقي في PowerShell:

~~~powershell
$phys = (Get-NetAdapter -Physical | Where-Object Status -eq 'Up').ifIndex
$route = Get-NetRoute -AddressFamily IPv4 -DestinationPrefix '0.0.0.0/0' |
  Where-Object { $phys -contains $_.ifIndex } |
  Sort-Object { $_.RouteMetric + $_.InterfaceMetric } | Select-Object -First 1
(Get-NetIPAddress -InterfaceIndex $route.ifIndex -AddressFamily IPv4 | Select-Object -First 1).IPAddress
~~~

خدت ٢٫٤ ثانية، فاحفظ النتيجة ومتشغّلهاش كل وصلة، وهاتها من جديد لما الكروت تتغيّر.

### على لينكس الـ bind لوحده مش كفاية

كونتينر بكارتين، والـ default من الأول ([[10.10.1.60]])، والمطلوب يخرج من التاني ([[10.10.2.60]]):

~~~text
--- no bind
srflx  203.0.113.101 58414
--- bind                          (BIND=10.10.2.60)
host   10.10.2.60 50266
srflx  203.0.113.101 50266        <- لسه خارج من الراوتر الأول
--- bind + rule
host   10.10.2.60 37164
srflx  203.0.113.102 37164        <- دلوقتي صح
~~~

لينكس بيختار الكارت من جدول التوجيه حسب **الوجهة**، مش حسب عنوان المرسل. فلازم قاعدة تقوله «اللي جاي من العنوان ده ليه جدول لوحده»:

~~~bash
ip route add default via 10.10.2.2 table 100
ip rule add from 10.10.2.60 table 100
~~~

> متعملش كده في شبكة شغل الـ VPN فيها إجباري: ده خروج بره النفق، وصاحب الشبكة هو اللي يقرر.

---

## الخلاصة

| عايز | استخدم |
|---|---|
| الطرفين يتعرّفوا | signaling بأي طريقة، والرسايل اللي سبقت تستنى |
| مباشر من ورا راوتر | STUN |
| اللي المباشر مش شغال عندهم | TURN، وده بيكلّف bandwidth |
| تعرف ماشي منين | [[getSelectedCandidatePair()]] |
| رسايل كبيرة | تقطيع وعلامة آخر حتة وحد أقصى للتجميع |
| ميتملاش الرام | [[bufferedAmount()]] و [[onBufferedAmountLow]] |
| تتخطى نفق VPN على جهازك | [[bindAddress]]، وعلى لينكس معاه [[ip rule]] |`,
          deep: {
            why: R`السيرفر اللي في النص بيزوّد وقت وبيكلّف bandwidth، وبيشوف الداتا لو مش مشفّرة من طرف لطرف. الوصلة المباشرة بتشيل التلاتة. نفس التقنية جوه مكالمات المتصفح، فالطرف التاني ممكن يبقى صفحة ويب بـ [[RTCPeerConnection]] من غير ما تسطّب حاجة.`,
            how: R`كل طرف بيجمع عناوينه، ويبعتها للتاني، وبعدين الاتنين **يبعتوا لبعض في نفس الوقت**. باكت خارجة من عندك بتفتح في الراوتر بتاعك مكان للرد، والطرف التاني بيعمل زيها. أول زوج عناوين يرد من الناحيتين بيكسب. وبعدها DTLS بيشفّر، و SCTP بيرتّب الرسايل ويعيد اللي ضاع.`,
            when: R`شاشة أو صوت أو ملفات كبيرة بين جهازين، وألعاب، وأي حاجة محتاجة تأخير قليل. ولو الرسايل صغيرة وقليلة، WebSocket على سيرفر أبسط بكتير. ومش لسيرفر لسيرفر: دول ليهم عناوين عامة أصلًا.`,
            mistakes: R`تفتكر STUN بينقل داتا (هو بيقولك عنوانك بس). وتطلع من غير TURN وتقول «شغال عندي». وتكتب كلمة سر TURN ثابتة في كود الصفحة (بتتعمل مؤقتة من السيرفر). وتسيب [[dc]] من غير متغير ماسكه. وتبعت من غير ما تبص على [[bufferedAmount]]. وتختبر على نفس الشبكة بس: كله هيبقى [[host]].`,
          },
          sol: R`اتشغّل بـ node-datachannel 0.33.7 و ws 8 على Node 24: على ويندوز 11، وفي Docker ([[node:24-alpine]]) براوترات iptables و coturn 4.19. الأرقام بالمللي ثانية بتتغيّر من تشغيل للتاني، الأنواع ([[host]] و [[srflx]] و [[relay]]) هي اللي ثابتة. لما تخلص: [[docker compose down]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** تلات عملاء بعتولك سطر الـ route. قول لكل واحد: الداتا ماشية منين، ومين بيدفع bandwidth؟
١) [[route host 192.168.1.5:50100 -> host 192.168.1.9:50222]]
٢) [[route srflx 203.0.113.102:36473 -> srflx 203.0.113.101:42032]]
٣) [[route prflx 203.0.113.102:20013 -> relay 203.0.113.20:49289]]`, done: R`قلت لكل سطر مباشر ولا لأ، وعرفت مين فيهم بيعدّي على سيرفرك.`, sol: R`~~~text الإجابة
١) نفس الشبكة. كارت لكارت، والإنترنت مش داخل في الموضوع.
٢) شبكتين مختلفتين ومباشر: من راوتر لراوتر. سيرفرك مبيشوفش حاجة.
٣) طرف منهم على TURN: كل بايت رايح جاي على 203.0.113.20، وإنت اللي بتدفعه.
~~~

- كفاية طرف **واحد** يبقى [[relay]] عشان الداتا كلها تعدّي على السيرفر.
- [[prflx]] مش نوع مشكلة: عنوان اتكشف وقت التجربة، لأن الراوتر استخدم بورت غير اللي STUN شافه.
- اطبع السطر ده في اللوج بتاعك من أول يوم. شكوى «بطيء» بتتحل نصها بمعرفة أنهي صف فيهم.` },
            { lvl: 'تطبيق', t: R`**اثبت إن TURN شغال قبل ما تحتاجه:** في المعمل العادي (من غير [[--random-fully]]) المباشر بينجح دايمًا، فلو TURN بايظ مش هتعرف. اجبر الوصلة تمشي عليه.`, done: R`سطر الـ route طلع [[relay -> relay]]، ومفيش ولا candidate نوعه host أو srflx.`, sol: R`~~~bash
POLICY=relay ICE=turn:lab:lab-pass@203.0.113.20:3478 \
  docker compose up --exit-code-from caller caller answerer
~~~

~~~text الناتج
caller-1    | 31ms candidate 3 1 UDP 1048063 203.0.113.20 49225 typ relay raddr 0.0.0.0 rport 0
caller-1    | 148ms route relay 203.0.113.20:49225 -> relay 203.0.113.20:62731
caller-1    | 153ms got pong to "hello"
~~~

- [[iceTransportPolicy: 'relay']] بترمي أي عنوان مش من TURN. في المتصفح نفس الاسم بالظبط في [[RTCPeerConnection]].
- حطها في فحص بيشتغل كل يوم: كلمة سر TURN بتخلص مدتها، والسيرفر بيقف، والناس اللي على شبكات سهلة مش هيبلّغوك.
- وفيه ناس بتشغّلها طول الوقت للخصوصية: الطرف التاني مبيشوفش عنوانك، بس كله على حسابك.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[split(buf)]] بتقطّع لحتت 16 KB وأول بايت في كل حتة [[1]] لو الأخيرة، و [[joiner(done)]] بتجمّعهم. اختبر: 0 و 1 و 16383 و 16384 و 100000 بايت، ورسالة مبتخلصش.`, done: R`كل الأحجام رجعت زي ما هي، والرسالة اللي مبتخلصش وقفت عند ٤ MB.`, sol: R`~~~js split.mjs
const PIECE = 16 * 1024 - 1;
const MAX = 4 * 1024 * 1024;

export function split(buf) {
  const out = [];
  let at = 0;
  do {
    const end = Math.min(at + PIECE, buf.length);
    out.push(Buffer.concat([Buffer.from([end === buf.length ? 1 : 0]), buf.subarray(at, end)]));
    at = end;
  } while (at < buf.length);
  return out;
}

export function joiner(done) {
  let parts = [], size = 0;
  return (piece) => {
    size += piece.length - 1;
    if (size > MAX) throw new Error('message too big');
    parts.push(piece.subarray(1));
    if (piece[0] !== 1) return;
    const whole = Buffer.concat(parts);
    parts = [];
    size = 0;
    done(whole);
  };
}

for (const n of [0, 1, PIECE, PIECE + 1, 100_000]) {
  const original = Buffer.alloc(n, 'xyz');
  const pieces = split(original);
  let back;
  pieces.forEach(joiner((whole) => (back = whole)));
  console.log(String(n).padStart(6), 'bytes,', pieces.length, 'pieces, same:', back.equals(original));
}
try {
  const feed = joiner(() => {});
  while (true) feed(Buffer.alloc(PIECE + 1));
} catch (e) {
  console.log('endless message:', e.message);
}
~~~

~~~text الناتج
     0 bytes, 1 pieces, same: true
     1 bytes, 1 pieces, same: true
 16383 bytes, 1 pieces, same: true
 16384 bytes, 2 pieces, same: true
100000 bytes, 7 pieces, same: true
endless message: message too big
~~~

- **[[do … while]]** مش [[while]]: الرسالة الفاضية لازم تتبعت حتة واحدة، وإلا الطرف التاني ميعرفش إن فيه رسالة.
- [[PIECE]] هي 16 KB ناقص ١ عشان بايت العلامة يدخل جوه الـ 16 KB.
- **[[MAX]] أهم سطر:** من غيره طرف بايظ أو مؤذي بيبعت حتت من غير آخر حتة لحد ما الرام تخلص.
- الكود ده بيعتمد إن القناة مرتّبة. لو فتحتها بـ [[unordered: true]] لازم رقم لكل حتة.` },
            { lvl: 'تحدي', t: R`**ابني أداة:** [[nat.mjs]] بتسأل سيرفرين STUN من **نفس الـ socket** وتقارن البورت اللي كل واحد شافه: نفس البورت = المباشر ممكن، مختلف = محتاج TURN. من غير أي مكتبة، بـ [[node:dgram]].`, done: R`في المعمل قالت STUN كفاية مع الراوتر العادي، و TURN مع [[--random-fully]].`, sol: R`~~~js nat.mjs
import dgram from 'node:dgram';
import crypto from 'node:crypto';

const MAGIC = 0x2112a442;
const socket = dgram.createSocket('udp4');

function ask(host, port) {
  const id = crypto.randomBytes(12);
  const head = Buffer.alloc(8);
  head.writeUInt16BE(0x0001, 0);
  head.writeUInt32BE(MAGIC, 4);
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error($__btno answer from $__{host}$__bt)), 3000);
    socket.on('message', function got(m) {
      if (!m.subarray(8, 20).equals(id)) return;
      clearTimeout(timer);
      socket.off('message', got);
      for (let at = 20; at < m.length;) {
        const type = m.readUInt16BE(at), size = m.readUInt16BE(at + 2);
        if (type === 0x0020) {
          const p = m.readUInt16BE(at + 6) ^ (MAGIC >>> 16);
          const ip = (m.readUInt32BE(at + 8) ^ MAGIC) >>> 0;
          return resolve($__bt$__{[24, 16, 8, 0].map((s) => (ip >>> s) & 255).join('.')}:$__{p}$__bt);
        }
        at += 4 + Math.ceil(size / 4) * 4;
      }
      reject(new Error('no mapped address in the answer'));
    });
    socket.send(Buffer.concat([head, id]), port, host);
  });
}

const seen = [];
for (const server of process.argv.slice(2)) {
  const [host, port] = server.split(':');
  seen.push(await ask(host, Number(port)));
  console.log(server, 'sees me as', seen.at(-1));
}
console.log(new Set(seen).size === 1 ? 'same port: STUN is enough' : 'port changes per target: you need TURN');
socket.close();
~~~

~~~bash
# سيرفر STUN تاني على الإنترنت بتاع المعمل
docker run -d --name rtc-stun2 --network rtc-lab_internet --ip 203.0.113.21 \
  coturn/coturn:alpine -n --log-file=stdout --listening-ip=203.0.113.21
docker run --rm --init --cap-add NET_ADMIN --network rtc-lab_home lab-rtc \
  sh -c "ip route replace default via 10.10.1.2 && node nat.mjs 203.0.113.20:3478 203.0.113.21:3478"
~~~

~~~text الناتج: راوتر عادي، وبعده --random-fully
203.0.113.20:3478 sees me as 203.0.113.101:44788
203.0.113.21:3478 sees me as 203.0.113.101:44788
same port: STUN is enough

203.0.113.20:3478 sees me as 203.0.113.101:52719
203.0.113.21:3478 sees me as 203.0.113.101:51992
port changes per target: you need TURN
~~~

- طلب STUN عشرين بايت: النوع [[0x0001]]، والطول صفر، ورقم ثابت (magic cookie)، و id عشوائي عشان تعرف الرد بتاع مين.
- العنوان في الرد متعمل عليه XOR بالرقم الثابت (XOR-MAPPED-ADDRESS، نوعه [[0x0020]])، عشان فيه راوترات بتدوّر على عناوين جوه الباكت وتغيّرها.
- [[>>> 0]] عشان نتيجة الـ XOR في JavaScript ممكن تطلع سالبة.
- «STUN كفاية» معناها ناحيتك إنت بس. لو الطرف التاني متشدد، ممكن برضه تحتاج TURN.` },
          ],
          ref: [
            { t: "node-datachannel: API", url: "https://github.com/murat-dogan/node-datachannel/blob/master/API.md" },
            { t: "MDN: WebRTC protocols (ICE, STUN, TURN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols" },
            { t: "RFC 8489: STUN", url: "https://www.rfc-editor.org/rfc/rfc8489" },
            { t: "coturn", url: "https://github.com/coturn/coturn" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const PIECE = 16 * 1024 - 1;
const split = (buf) => {
  const out = [];
  let at = 0;
  do {
    const end = Math.min(at + PIECE, buf.length);
    out.push(Buffer.concat([Buffer.from([end === buf.length ? 1 : 0]), buf.subarray(at, end)]));
    at = end;
  } while (at < buf.length);
  return out;
};
for (const n of [0, PIECE, PIECE + 1, 100000]) {
  const pieces = split(Buffer.alloc(n, "xyz"));
  const back = Buffer.concat(pieces.map((p) => p.subarray(1)));
  console.log(n, "bytes", pieces.length, "pieces", back.equals(Buffer.alloc(n, "xyz")));
}`, expect: [R`0 bytes 1 pieces true`, R`16383 bytes 1 pieces true`, R`16384 bytes 2 pieces true`, R`100000 bytes 7 pieces true`] },
          ],
        },
        {
          cmd: "بث أبطأ من الوصلة: حد للي لسه موصلش",
          title: "ضغطة بتوصل بعد ٥ ثواني: الفيديو سابقها في الطابور، والشبكة سليمة",
          desc: R`برنامج بيبعت فيديو شاشة، وعلى نفس الاتصال بيبعت ضغطات وأوامر. على شبكة البيت تمام. على نت الموبايل: كل ضغطة بتتأخر أكتر من اللي قبلها، لحد ما البرنامج يبان معلّق.

1. **قيس المصدر الأول:** هل اللي بيضغط الفيديو ملاحق أصلًا؟ [[ffmpeg]] بيقولها في [[speed=]].
2. **احسب:** بتنتج كام في الثانية، والوصلة بتشيل كام؟
3. **السبب:** الفرق بينهم بيتكوّم في طابور، والضغطة بتقف في آخره.
4. **الحل:** حد أقصى للي اتبعت ولسه متأكدش وصوله. اللي فوق الحد **يتساب**، لأن الفريم اللي بعده أحدث منه.`,
          example: R`ffmpeg -nostdin -hide_banner -loglevel error -stats -f lavfi -i testsrc2=size=3840x2160:rate=30 -t 6 -c:v libx264 -preset slower -b:v 1500k -f null -
ffmpeg -nostdin -hide_banner -loglevel error -stats -f lavfi -i testsrc2=size=3840x2160:rate=30 -t 6 -c:v libx264 -preset ultrafast -tune zerolatency -b:v 1500k -f null -
node compare.mjs
node grace.mjs`,
          lines: [
            R`فيديو متولّد ([[testsrc2]]) بـ 4K، وبيتضغط ويترمي ([[-f null -]]). مفيش شبكة ولا ملف، فالسرعة هي سرعة الضغط بس. طلع [[speed=0.513x]]: أبطأ من الحقيقة.`,
            R`نفس الفيديو بإعدادات البث المباشر. طلع [[speed=3.56x]]: ملاحق وزيادة.`,
            R`نفس البث على وصلة ١ ميجابت وهمية: من غير حد، وبحد، وبحد مع تنزيل الجودة.`,
            R`وصلة بطيئة أول ثانيتين بس: نحكم من البداية، ولا نستنى ٣ ثواني؟`,
          ],
          try: R`في [[compare.mjs]] زوّد سطر بـ [[cap: 400_000]]. الضغطات هترجع تتأخر: حد كبير = طابور كبير. احسب: ٤٠٠ ألف على ١٢٥ ألف = كام ثانية؟`,
          pre: [{ to: "node/streams و pipeline", why: R`backpressure جوه نفس البرنامج. هنا بين جهازين` }, { to: "node/WebRTC بين جهازين من Node", why: R`الـ data channel اللي الكلام ده بيتطبّق عليه` }],
          teach: R`## ١. قبل ما تتهم الشبكة: المصدر ملاحق؟

~~~text الناتج (180 فريم = 6 ثواني فيديو)
4K   slower      frame=  180 fps= 16 … speed=0.513x elapsed=0:00:11.56
4K   ultrafast   frame=  180 fps=107 … speed=3.56x elapsed=0:00:01.68
720p slower      frame=  180 fps= 63 … speed=2.08x elapsed=0:00:02.84
720p ultrafast   frame=  180 fps=0.0 … speed=23.8x elapsed=0:00:00.25
~~~

- **[[speed=]]** أقل من [[1x]] = المشكلة عندك: دقيقة فيديو محتاجة أكتر من دقيقة ضغط. مفيش شبكة هتصلّح ده.
- **[[fps=0.0]]** في آخر سطر مش عطل: التشغيل خلص في ربع ثانية، قبل ما يلحق يحسب. اقرا [[speed]]، أو طوّل المدة.
- **فخ [[-re]]:** بتخلّي ffmpeg يقرا بسرعة الحقيقة، فـ [[speed]] بيطلع حوالي [[1x]] (طلع [[1.08x]]) مهما كان جهازك قوي. وأي مصدر مباشر زي الكاميرا كده. وإنت بتقيس، شيلها.
- المصدر [[testsrc2]] مش شاشتك: للقياس مش محتاج تصوّر حاجة حقيقية.

لو [[speed]] مريح، انزل للخطوة اللي بعدها.

---

## ٢. الحسبة

| | في الثانية |
|---|---|
| فريم ٢٥٬٠٠٠ بايت × ١٠ فريم | ٢٥٠٬٠٠٠ بايت |
| وصلة ١ ميجابت | ١٢٥٬٠٠٠ بايت |
| بيتكوّم | ١٢٥٬٠٠٠ بايت |

كل ثانية بتزوّد ثانية تأخير. مش بيستقر، بيكبر. وده الفرق عن شبكة «بطيئة»: لو التأخير **ثابت** دي مسافة، ولو **بيزيد** ده طابور.

---

## ٣. المعمل

~~~js link.mjs
// وصلة وهمية: بتوصّل عدد معيّن من البايتات في الثانية، حاجة ورا حاجة بالترتيب
export function slowLink(speedAt, onArrive) {
  const queue = [];
  let busy = false;
  const next = () => {
    const item = queue.shift();
    busy = Boolean(item);
    if (item) setTimeout(() => { onArrive(item); next(); }, (item.bytes / speedAt()) * 1000);
  };
  return (item) => { queue.push(item); if (!busy) next(); };
}
~~~

~~~js stream.mjs
import { slowLink } from './link.mjs';
const LEVELS = [25_000, 12_500, 6_000];   // بايت للفريم: مع ١٠ فريم في الثانية = 2 و 1 و 0.5 ميجابت

export async function run({ speed = () => 125_000, cap = Infinity, adapt = false, grace = 3000, seconds = 10 }) {
  const start = performance.now();
  const now = () => Math.round(performance.now() - start);
  let unacked = 0, level = 0, bad = 0, sent = 0, skipped = 0;
  const clicks = [], changes = [];
  const link = slowLink(() => speed(now()), (item) => {
    unacked -= item.bytes;                              // الطرف التاني قال «وصل»
    if (item.kind === 'click') clicks.push(now() - item.at);
  });
  const send = (kind, bytes) => { unacked += bytes; link({ kind, bytes, at: now() }); };

  const video = setInterval(() => {
    const bytes = LEVELS[level];
    if (unacked + bytes <= cap) { send('frame', bytes); sent++; return; }
    skipped++;                                          // الفريم ده فات، اللي بعده أحدث منه
    if (!adapt || now() < grace) return;
    if (++bad >= 5 && level < LEVELS.length - 1) { level++; bad = 0; changes.push($__bt$__{now()}ms: $__{LEVELS[level]}$__bt); }
  }, 100);
  const click = setInterval(() => send('click', 50), 1000);
  await new Promise((done) => setTimeout(done, seconds * 1000));
  clearInterval(video); clearInterval(click);
  return { clicks: clicks.join(' '), sent, skipped, waiting: unacked, changes: changes.join(', ') };
}
~~~

~~~js compare.mjs
import { run } from './stream.mjs';
console.log('no limit', await run({}));
console.log('cap', await run({ cap: 40_000 }));
console.log('cap + adapt', await run({ cap: 40_000, adapt: true }));
process.exit();
~~~

~~~text الناتج ([[clicks]] = تأخير كل ضغطة بالمللي ثانية، في ١٠ ثواني)
no limit {
  clicks: '960 1793 2638 3711 4549',
  sent: 92, skipped: 0, waiting: 1100200, changes: ''
}
cap {
  clicks: '184 46 122 187 49 139 93 170 32',
  sent: 46, skipped: 46, waiting: 25000, changes: ''
}
cap + adapt {
  clicks: '200 155 16 93 78 61 46 122 107',
  sent: 73, skipped: 19, waiting: 25000, changes: '4009ms: 12500'
}
~~~

**من غير حد:** كل ضغطة متأخرة حوالي ٩٠٠ms عن اللي قبلها، وخمسة بس وصلوا من تسعة. وفي الآخر فيه مليون و ١٠٠ ألف بايت مستنيين: لو وقفت كل حاجة، الشاشة هتفضل تتحرك حوالي ٩ ثواني كمان بفيديو قديم.

**بحد ٤٠ ألف:** أسوأ ضغطة ١٨٧ms. المتوقع من الحسبة: أسوأ حالة ٤٠ ألف ÷ ١٢٥ ألف = ٣٢٠ms.

والمقابل: نص الفريمات اتساب. وده صح في بث مباشر: محدش عايز يشوف الشاشة من ٥ ثواني.

**ومع تنزيل الجودة:** بعد ما ٥ فريمات اتسابت، الفريم نزل للنص، فاتبعت ٧٣ بدل ٤٦. نفس الاستجابة، وحركة أنعم.

---

## ٤. ليه نستنى ٣ ثواني؟

أول ما الاتصال يفتح، السرعة لسه بتطلع، وأول فريم فيديو كبير. لو حكمت من هنا هتنزّل الجودة من غير لازمة:

~~~js grace.mjs
import { run } from './stream.mjs';
const speed = (ms) => (ms < 2000 ? 30_000 : 500_000);   // أول ثانيتين بطيئة وبعدها سريعة
console.log('grace 0', await run({ speed, cap: 40_000, adapt: true, grace: 0 }));
console.log('grace 3000', await run({ speed, cap: 40_000, adapt: true }));
process.exit();
~~~

~~~text الناتج
grace 0    { sent: 79, skipped: 13, changes: '650ms: 12500, 1619ms: 6000' }
grace 3000 { sent: 71, skipped: 21, changes: '' }
~~~

من غير سماح: نزل لأقل جودة في أول ثانيتين، والوصلة بقت سريعة، والصورة فضلت وحشة. بالسماح: فريمات أكتر اتسابت في الأول، والجودة فضلت كاملة. **الحد شغال طول الوقت**، اللي بيستنى هو قرار الجودة بس.

---

## ٥. البدايل

| البديل | ليه لأ لوحده |
|---|---|
| اتصال منفصل للأوامر | مفيد، بس الوصلة نفسها واحدة: الفيديو لسه مالي الطابور في الراوتر |
| أولوية للأوامر في الطابور بتاعك | بتساعد للي **لسه عندك**. اللي اتبعت خلاص مش هترجّعه |
| جودة أقل ثابتة | بتظلم اللي نته سريع، ولسه بتقع مع الأبطأ |
| buffer أكبر | بيزوّد التأخير نفسه |

وفي [[RTCDataChannel]] و [[WebSocket]] فيه [[bufferedAmount]]: اللي لسه عندك ومخرجش. ابدأ بيها، بس هي مبتشوفش اللي خرج ولسه في الطريق. الرد «وصل» من الطرف التاني بيشوف الاتنين.

## الخلاصة

| شفت | يعني |
|---|---|
| [[speed]] أقل من ١x | الضغط نفسه بطيء: [[preset]] أسرع أو مقاس أصغر |
| تأخير بيزيد مع الوقت | طابور بيكبر: حط حد |
| تأخير ثابت | مسافة أو VPN بعيد. الحد مش هيفرق |
| الصورة وحشة من أول ثانية ومبتتحسنش | قرار الجودة اتاخد بدري |`,
          deep: {
            why: R`المستخدم بيسامح في صورة أقل وضوحًا، ومبيسامحش في ضغطة ملهاش رد. وأي برنامج بيخلط بيانات كتير وأوامر صغيرة على نفس الوصلة هيقابل ده: ألعاب، ومكالمات، ورفع ملفات في الخلفية.`,
            how: R`التأخير = اللي قدامك في الطابور ÷ سرعة الوصلة. [[send]] مبترفضش: بتحط في الذاكرة وترجع فورًا، فمفيش error يقولك إنك سابق الوصلة. لما تحط حد على المجموع، بتحط حد على التأخير نفسه: الحد بالبايت ÷ السرعة = أسوأ انتظار. فالحد بيتحسب من التأخير اللي تقبله، مش رقم بالحظ.`,
            when: R`سيب الفريم الزيادة في الحاجات اللي الجديد فيها بيلغي القديم: شاشة، ومكان المؤشر، وأرقام مباشرة. لكن في ملف أو رسالة أو ترمنال **متسيبش حاجة**: وقّف القراية من المصدر لحد ما فيه مكان (تمرين ٢). ومع H.264، فريم متساب بيبوّظ اللي بعده، فلازم تسيب لحد الـ keyframe الجاي أو تطلب واحد.`,
            mistakes: R`تقيس على شبكة البيت بس. وتقيس السرعة بـ [[-re]]. وتحط الحد على عدد الفريمات مش البايتات. وتنزّل الجودة ومفيش طريق ترجّعها (تمرين ٣). وتحسب الفيديو وتنسى إن رفع ملف في نفس الوقت بياكل نفس الوصلة.`,
          },
          sol: R`اتشغّل على ويندوز 11 بـ Node 24.22 و ffmpeg 9.0.2. الوصلة محاكاة بـ [[setTimeout]] مش شبكة حقيقية: بتوري شكل الطابور، ومبتوريش ضياع الحزم. الأرقام بتتغيّر شوية كل مرة، والشكل ثابت. (الناتج اتلمّ في سطور أقل.)`,
          practice: [
            { lvl: 'سريع', t: R`**احسب:** الوصلة ٢ ميجابت (٢٥٠ ألف بايت في الثانية). عايز أسوأ ضغطة ٢٠٠ms. الحد كام بايت؟ وأكبر فريم مسموح بيه كام لو عايز ١٥ فريم في الثانية؟`, done: R`طلّعت ٥٠ ألف للحد، وحوالي ١٦ ألف للفريم.`, sol: R`~~~text الحساب
الحد   = 250,000 × 0.2  = 50,000 بايت
الفريم = 250,000 ÷ 15   = 16,666 بايت
~~~

- الفريم لازم يبقى أصغر من الحد بكتير. لو الحد أصغر من فريم واحد، مفيش فريم هيتبعت أبدًا، وده باج حقيقي: صورة سودا من غير error.
- إنت مش عارف السرعة مقدمًا، فالحسبة دي بتديك رقم البداية، والتعديل التلقائي بيكمّل.` },
            { lvl: 'تطبيق', t: R`**رفع ملف مش لازم يعطّل الضغطات:** ملف مليون بايت على نفس الوصلة. قارن: كله مرة واحدة، وقطع ٦٤ ألف بحد ١٢٨ ألف، وقطع ١٦ ألف بحد ٣٢ ألف. هنا مينفعش تسيب ولا بايت.`, done: R`الضغطة نزلت من ٧٫٧ ثانية لأقل من ٣٠٠ms، ووقت الملف كله متغيّرش تقريبًا.`, sol: R`~~~js upload.mjs
import { slowLink } from './link.mjs';
const FILE = 1_000_000;

function upload({ chunk, cap }) {
  return new Promise((finish) => {
    const start = performance.now(), ms = () => Math.round(performance.now() - start);
    let unacked = 0, left = FILE, arrived = 0, fileMs, clickMs;
    const link = slowLink(() => 125_000, (item) => {
      unacked -= item.bytes;
      if (item.kind === 'click') clickMs = ms() - item.at;
      else { arrived += item.bytes; if (arrived === FILE) fileMs = ms(); fill(); }
      if (fileMs && clickMs !== undefined) finish({ fileMs, clickMs });
    });
    const send = (kind, bytes) => { unacked += bytes; link({ kind, bytes, at: ms() }); };
    function fill() {
      while (left > 0 && unacked + chunk <= cap) { const bytes = Math.min(chunk, left); left -= bytes; send('file', bytes); }
    }
    fill();
    setTimeout(() => send('click', 50), 1000);
  });
}
console.log('no limit     ', await upload({ chunk: 16_000, cap: Infinity }));
console.log('64 KB, cap 128', await upload({ chunk: 64_000, cap: 128_000 }));
console.log('16 KB, cap 32 ', await upload({ chunk: 16_000, cap: 32_000 }));
~~~

~~~text الناتج
no limit      { fileMs: 8695, clickMs: 7702 }
64 KB, cap 128 { fileMs: 8175, clickMs: 570 }
16 KB, cap 32  { fileMs: 8718, clickMs: 264 }
~~~

- الفرق عن الفيديو: مفيش [[skipped]]. [[fill]] بتقف لما الحد يتملى، وبتتنادى تاني مع كل «وصل».
- الملف خد نفس الوقت تقريبًا في التلاتة: الوصلة مشغولة طول الوقت في كل الحالات. إنت مخسرتش سرعة.
- متصغّرش القطع أوي: كل قطعة ليها رسالة ورد. وعلى وصلة بعيدة، حد صغير بيخلّي الوصلة واقفة مستنية الرد.` },
            { lvl: 'تحدي', t: R`**رجّع الجودة لوحدها:** الوصلة وحشة ٦ ثواني وبعدين كويسة. زوّد عدّاد [[good]]: بعد ٣٠ فريم ورا بعض عدّوا، اطلع درجة.`, done: R`شفت نزول مرتين وبعدهم طلوع مرتين لحد ٢٥ ألف.`, sol: R`في [[stream-up.mjs]] (نسخة من [[stream.mjs]]) زوّد [[good = 0]] مع المتغيرات، وغيّر سطر الإرسال:

~~~js
    if (unacked + bytes <= cap) {
      send('frame', bytes); sent++;
      if (adapt && ++good >= 30 && level > 0) { level--; good = 0; changes.push($__bt$__{now()}ms: $__{LEVELS[level]}$__bt); }
      return;
    }
    good = 0;
~~~

~~~js up.mjs
import { run } from './stream-up.mjs';
const speed = (ms) => (ms < 6000 ? 60_000 : 500_000);   // زحمة ٦ ثواني وبعدها الوصلة رجعت
console.log(await run({ speed, cap: 40_000, adapt: true, seconds: 14 }));
process.exit();
~~~

~~~text الناتج
clicks: '401 263 124 525 406 108 16 15 15 32 16 16 63'
sent: 99, skipped: 30, waiting: 0
changes: '3563ms: 12500, 4972ms: 6000, 8217ms: 12500, 11466ms: 25000'
~~~

- النزول بعد ٥ والطلوع بعد ٣٠ **عن قصد**: نزول سريع عشان الاستجابة، وطلوع بطيء عشان متفضلش تتنطط بين درجتين.
- [[good = 0]] مع كل فريم متساب: محتاجين ٣٠ **ورا بعض**.
- الضغطات اللي وصلت لـ ٥٢٥ms: الوصلة هنا ٦٠ ألف بايت بس، والحد ثابت على ٤٠ ألف، يعني أسوأ حالة ٦٦٧ms. نسخة أحسن تحسب الحد من السرعة المقاسة.` },
          ],
          ref: [
            { t: "MDN: RTCDataChannel.bufferedAmount", url: "https://developer.mozilla.org/en-US/docs/Web/API/RTCDataChannel/bufferedAmount" },
            { t: "MDN: WebSocket.bufferedAmount", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/bufferedAmount" },
            { t: "ffmpeg: الخيارات (-stats و -re)", url: "https://ffmpeg.org/ffmpeg.html" },
            { t: "Node.js: Backpressuring in Streams", url: "https://nodejs.org/en/learn/modules/backpressuring-in-streams" },
          ],
        },
        {
          cmd: "الحدث فات قبل الـ listener",
          title: "أول رسالة بتضيع ساعات: الاتصال فتح قبل ما تقوله «ناديني لما تفتح»",
          desc: R`كود بيفتح اتصال، ويحمّل إعدادات، وبعدين يقول «لما يفتح ابعت hello». على جهازك تمام. وعند حد تاني [[hello]] مبتوصلش، ومفيش error.

الحدث بيتنده **مرة**، وللي مستني ساعتها بس. لو الاتصال فتح وإنت لسه بتحمّل الإعدادات، الحدث حصل ومحدش سمعه، والـ listener اللي ركّبته بعده مستني حاجة عدّت.

الحل خطوتين بالترتيب: **ركّب الـ listener، وبعدها اقرا الحالة دلوقتي.** ورسايل بتيجي أول ما يفتح؟ ركّب بتاعها في نفس سطر الإنشاء.`,
          example: R`import { EventEmitter } from 'node:events';
const channel = Object.assign(new EventEmitter(), { state: 'connecting' });
const open = () => { channel.state = 'open'; channel.emit('open'); };
open();
channel.once('open', () => console.log('naive: sent hello'));
const whenOpen = (run) => (channel.state === 'open' ? run() : channel.once('open', run));
whenOpen(() => console.log('fixed: sent hello'));`,
          lines: [
            R`نفس الـ [[EventEmitter]] اللي تحت [[net]] و [[http]] و [[child_process]].`,
            R`قناة صغيرة ليها حالة تتقري، زي [[readyState]].`,
            R`لما تفتح: الحالة بتتغيّر **الأول**، وبعدين الحدث.`,
            R`فتحت بدري، قبل ما حد يستنى.`,
            R`الكود اللي فيه الباج: مستني حدث عدّى. السطر ده عمره ما هيطبع.`,
            R`الحل: لو مفتوحة خلاص اشتغل دلوقتي، ولو لأ استنى الحدث.`,
            R`بيطبع [[fixed: sent hello]]. ده السطر الوحيد في الناتج.`,
          ],
          try: R`انقل سطر [[open();]] لآخر الملف. الاتنين هيطبعوا. يعني الكود الغلط بيشتغل لما الترتيب يبقى في صالحه، وده بالظبط اللي بيحصل على جهازك.`,
          pre: [{ to: "node/EventEmitter في Node", why: R`[[on]] و [[once]] و [[emit]]` }, { to: "node/event loop", why: R`ليه الحدث مبيقطعش كود شغال` }],
          teach: R`## ١. المعمل: نفس الكود مرتين

سيرفر وعميل حقيقيين، والفرق الوحيد وقت تحميل الإعدادات:

~~~js late.mjs
import net from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';

const server = net.createServer((s) => s.on('data', (d) => console.log('server got:', String(d)))).listen(0, '127.0.0.1');
await new Promise((ready) => server.once('listening', ready));
const settings = Number(process.argv[2]);          // تحميل الإعدادات بياخد كام ms

const socket = net.connect(server.address().port, '127.0.0.1');
if (settings) await sleep(settings);
socket.on('connect', () => socket.write('hello'));
await sleep(300);
console.log('connecting:', socket.connecting, 'readyState:', socket.readyState);
process.exit();
~~~

~~~text
$ node late.mjs 0
server got: hello
connecting: false readyState: open

$ node late.mjs 50
connecting: false readyState: open
~~~

في المرة التانية الاتصال **مفتوح وسليم**، و [[hello]] متبعتتش.

---

## ٢. التضييق

| # | السؤال | الفحص | طلع إيه |
|---|---|---|---|
| ١ | الاتصال فتح أصلًا؟ | اطبع [[readyState]] متأخر شوية | [[open]]: الشبكة بريئة |
| ٢ | الدالة اتنادت؟ | [[console.log]] أول سطر فيها | لأ |
| ٣ | الـ listener اتركّب إمتى؟ | log قبل [[.on]] وعند الفتح | بعد ما فتح |

**مفتوح والدالة متنادتش** = الحدث فات. وعلامة تانية: زوّد [[sleep]] قبل الـ listener. لو العطل بقى يحصل كل مرة، لقيت السبب. ده أحسن من إنك تستنى يظهر بالصدفة.

### ليه [[0]] بيشتغل دايمًا؟

كود JavaScript اللي ماشي مبيتقطعش. طول ما مفيش [[await]] بين الإنشاء والـ listener، الحدث ميقدرش يحصل في النص. أول [[await]] بيفتح الباب، حتى لو ثانية من ألف. فالباج بيدخل يوم ما حد يزوّد [[await]] «بريء» في النص.

---

## ٣. الحل

~~~js when-open.mjs
import net from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';

function whenOpen(socket, run) {
  if (socket.connecting) socket.once('connect', run);
  else if (socket.readyState === 'open') run();
}

const server = net.createServer((s) => s.on('data', (d) => console.log('server got:', String(d)))).listen(0, '127.0.0.1');
await new Promise((ready) => server.once('listening', ready));
for (const settings of [0, 50]) {
  const socket = net.connect(server.address().port, '127.0.0.1');
  if (settings) await sleep(settings);
  whenOpen(socket, () => socket.write($__bthello after $__{settings}ms$__bt));
  await sleep(100);
}
process.exit();
~~~

~~~text الناتج
server got: hello after 0ms
server got: hello after 50ms
~~~

لو فيه أكتر من خيط، أو مكتبة بتنده الحدث من برّه JavaScript (زي القنوات في Android)، الترتيب لازم يبقى: **ركّب، وبعدين اقرا**. لو قريت الأول، الاتصال ممكن يفتح بين القراية والتركيب. وساعتها الدالة ممكن تتنادى مرتين، فخليها تشتغل مرة بس (الـ Promise بتعمل ده لوحدها، تمرين ٢).

### والرسايل؟

الحالة ينفع تقراها تاني. الرسالة لأ:

~~~js messages.mjs
class Channel extends EventTarget {
  readyState = 'connecting';
  constructor() {
    super();
    setTimeout(() => {
      this.readyState = 'open';
      this.dispatchEvent(new Event('open'));
      this.dispatchEvent(new MessageEvent('message', { data: 'welcome' }));
    }, 10);
  }
}
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const late = new Channel();
await wait(50);
late.addEventListener('message', (e) => console.log('late got', e.data));
console.log('late', late.readyState);

const early = new Channel(), inbox = [];
early.addEventListener('message', (e) => inbox.push(e.data));
await wait(50);
console.log('early', early.readyState, inbox);
~~~

~~~text الناتج
late open
early open [ 'welcome' ]
~~~

[[late]] عرف إنه مفتوح، و [[welcome]] راحت. فـ listener الرسايل بيتركّب مع الإنشاء، حتى لو هتخزّن بس (تمرين ٣).

الـ streams في Node (زي [[net.Socket]]) أحن شوية: البيانات بتستنى في buffer لحد أول [[on('data')]]. إنما [[EventEmitter]] عادي و [[WebSocket]] و [[RTCDataChannel]] مبيستنوش.

| البديل | ليه لأ |
|---|---|
| [[setTimeout(send, 500)]] | تخمين: كتير على السريع، وقليل على البطيء |
| تلف كل ١٠٠ms تشوف الحالة | بيشتغل، بس بتأخير وكود زيادة، ومبينقذش الرسايل |
| تنقل تحميل الإعدادات قبل الاتصال | كويس وبسيط لو ينفع، بس بيرجع مع أول [[await]] جديد |

---

## ٤. فين تاني؟

- [[DOMContentLoaded]]: سكربت اتحمّل متأخر. الحل نفسه: اقرا [[document.readyState]].
- صورة من الكاش: [[load]] ممكن يعدّي قبلك. اقرا [[img.complete]].
- عملية ابن ماتت بسرعة: ركّب [[exit]] و [[error]] في السطر اللي بعد [[spawn]].

## الخلاصة

| القاعدة | ليه |
|---|---|
| ركّب، وبعدين اقرا الحالة | الحدث بيقول «اتغيّر»، مش «دلوقتي إيه» |
| listener الرسايل مع الإنشاء | الرسالة مبتتعادش |
| مفيش [[await]] بين الاتنين | هو اللي بيفتح الفجوة |
| لو الباج بيظهر ساعات، زوّد تأخير | هيبقى يحصل كل مرة وتقدر تصلّحه |`,
          deep: {
            why: R`الباج بيختفي على جهاز سريع أو شبكة محلية بشكل معيّن، وبيظهر عند المستخدم. ومفيش error لأن من وجهة نظر المكتبة كل حاجة نجحت.`,
            how: R`[[emit]] بيلف على قايمة المستمعين الموجودين دلوقتي وينادي عليهم، ومبيحتفظش بحاجة. مفيش ذاكرة للأحداث. الحالة ([[readyState]]) هي الذاكرة. و Promise بتجمع الاتنين: لو خلصت خلاص، [[then]] بتشتغل برضه. عشان كده تحويل «افتح» لـ Promise بيقفل الباب ده. والرسايل ملهاش حالة تتقري بعدين، فالذاكرة بتاعتها لازم تعملها إنت: قايمة بتخزّن لحد ما حد يستلم.`,
            when: R`أي حاجة بتحصل مرة: فتح اتصال، وتحميل، وجاهزية، وخروج عملية. مش محتاجه لأحداث بتتكرر زي حركة الماوس: اللي فات منها ملوش قيمة.`,
            mistakes: R`تزوّد [[setTimeout]] وتقول اتحلت. وتفحص الحالة من غير ما تركّب listener (بيشتغل لو مفتوح، وبيضيع لو لسه). وتنسى حالة [[closed]]: هتستنى للأبد. وتستلم القناة من مكتبة وتفترض إنها لسه بتفتح.`,
          },
          sol: R`اتشغّل بـ Node 24.22 على ويندوز 11، من غير مكتبات. [[messages.mjs]] بيقلّد قناة المتصفح بـ [[EventTarget]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أنهي سطر فيه خطر؟

~~~js
// أ
const a = net.connect(80, host);  a.on('connect', go);
// ب
const b = net.connect(80, host);  const user = await getUser();  b.on('connect', go);
// ج
const user2 = await getUser();  const c = net.connect(80, host);  c.on('connect', go);
~~~`, done: R`اخترت (ب) بس، وقلت إيه اللي بين السطرين.`, sol: R`~~~text الإجابة
ب
~~~

- في (أ) و (ج) مفيش [[await]] بين الإنشاء والتركيب، فالحدث ميقدرش يسبق.
- في (ب) لو [[getUser]] خدت وقت أطول من الاتصال، [[go]] مش هتتنادى.
- ومعاه خطر أكبر: لو الاتصال فشل وقت الـ [[await]]، مفيش [[on('error')]]، و Node بيقفل البرنامج.` },
            { lvl: 'تطبيق', t: R`**اكتب:** [[opened(channel)]] بترجّع Promise: بتنجح لو القناة مفتوحة خلاص أو فتحت بعدين، وبتفشل لو اتقفلت قبل ما تفتح. جرّبها على تلات قنوات بعد ٥٠ms.`, done: R`quick و slow طلعوا open، و broken طلّعت رسالة خطأ بدل ما تستنى للأبد.`, sol: R`~~~js opened.mjs
class Channel extends EventTarget {
  readyState = 'connecting';
  constructor(ms, end = 'open') {
    super();
    setTimeout(() => { this.readyState = end === 'open' ? 'open' : 'closed'; this.dispatchEvent(new Event(end)); }, ms);
  }
}
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

function opened(channel) {
  return new Promise((resolve, reject) => {
    const check = () => {
      if (channel.readyState === 'open') resolve(channel);
      if (channel.readyState === 'closed') reject(new Error('channel closed before it opened'));
    };
    channel.addEventListener('open', check, { once: true });
    channel.addEventListener('close', check, { once: true });
    check();
  });
}
const quick = new Channel(10), slow = new Channel(100), broken = new Channel(10, 'close');
await wait(50);
for (const [name, channel] of Object.entries({ quick, slow, broken })) {
  console.log(name, await opened(channel).then(() => 'open', (error) => error.message));
}
~~~

~~~text الناتج
quick open
slow open
broken channel closed before it opened
~~~

- [[check]] واحدة بتتنادى من تلات أماكن: حدثين، ومرة دلوقتي. مفيش كود متكرر.
- الـ Promise بتتحسم مرة واحدة، فلو [[check]] اتنادت مرتين مفيش ضرر.
- [[broken]] هي الحالة اللي الناس بتنساها. في الواقع زوّد مهلة كمان.` },
            { lvl: 'تطبيق', t: R`**متضيّعش رسالة:** [[keepUntilReady(channel)]] تخزّن أي رسالة لحد ما الكود يبقى جاهز، وبعدها تسلّم القديم بالترتيب وتكمّل عادي.`, done: R`welcome و room is lab اتسلّموا بالترتيب، و live وصلت بعدهم.`, sol: R`~~~js inbox.mjs
import { EventEmitter } from 'node:events';
function keepUntilReady(channel) {
  const waiting = [];
  let handler = null;
  channel.on('message', (m) => (handler ? handler(m) : waiting.push(m)));
  return (run) => { handler = run; for (const m of waiting.splice(0)) run(m); };
}
const channel = new EventEmitter();
const onMessage = keepUntilReady(channel);
channel.emit('message', 'welcome');
channel.emit('message', 'room is lab');
onMessage((m) => console.log('got', m));
channel.emit('message', 'live');
~~~

~~~text الناتج
got welcome
got room is lab
got live
~~~

- [[on]] بتتركّب جوه الدالة، يعني مع الإنشاء. الكود الجاهز متأخر بياخد [[onMessage]].
- [[splice(0)]] بتاخد كل اللي مستني وتفضّي القايمة، فمفيش رسالة تتسلّم مرتين.
- في برنامج حقيقي حط حد لحجم [[waiting]]: لو محدش بقى جاهز أبدًا، القايمة هتكبر.` },
          ],
          ref: [
            { t: "Node.js: Events", url: "https://nodejs.org/api/events.html" },
            { t: "Node.js: net.Socket", url: "https://nodejs.org/api/net.html#class-netsocket" },
            { t: "MDN: RTCDataChannel.readyState", url: "https://developer.mozilla.org/en-US/docs/Web/API/RTCDataChannel/readyState" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import { EventEmitter } from "node:events";
const channel = Object.assign(new EventEmitter(), { state: "connecting" });
const open = () => { channel.state = "open"; channel.emit("open"); };
open();
let naive = 0, fixed = 0;
channel.once("open", () => naive++);
const whenOpen = (run) => (channel.state === "open" ? run() : channel.once("open", run));
whenOpen(() => fixed++);
console.log("naive", naive, "fixed", fixed);`, expect: [R`naive 0 fixed 1`] },
          ],
        }
      ]
    }
]);
