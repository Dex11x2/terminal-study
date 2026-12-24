// تكملة تاب sweng: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/sweng/01.js (شرح حقول الدرس في أوله)
MORE("sweng", [
    {
      t: "الـ debugging والـ codebase",
      l: 3,
      n: "طريقة ثابتة تلاقي بيها أي bug، و git bisect بالاختبار، وإزاي تفهم مشروع مش بتاعك في أول أسبوع",
      items: [
        {
          cmd: "debugging method",
          title: "تلاقي الـ bug بخطوات مش بتخمين",
          desc: R`الـ debugging مش إنك تغيّر حاجات عشوائي لحد ما الـ bug يختفي. هو طريقة بـ ٦ خطوات: reproduce (اعيده بإيدك كل مرة)، و minimal repro (شيل كل حاجة ملهاش علاقة لحد ما يفضل أصغر حاجة بتعيده)، و hypothesis (فرضية واحدة تقدر تثبتها أو تنفيها)، و bisect (لو كان شغال قبل كده، لاقي أنهي تغيير كسره)، و fix، و regression test.

المثال bug حقيقي الشكل: فاتورة طلعت NaN، والطريقة بتوصلك للسبب في دقايق.`,
          example: R`// ١ reproduce: طلب #812 إجماليه في الفاتورة NaN، والطلبات التانية سليمة
const order812 = { items: [{ price: "1,200", qty: 1 }, { price: "50", qty: 2 }] };
const total = (items: { price: string; qty: number }[]) => items.reduce((t, i) => t + Number(i.price) * i.qty, 0);
console.log(total(order812.items)); // NaN

// ٢ minimal repro: شيل حاجة حاجة لحد ما يفضل أصغر سطر بيطلّع الـ bug
console.log(Number("50"), Number("1,200")); // 50 NaN

// ٣ hypothesis: الأسعار جاية من ملف CSV فيه فاصلة الآلاف، و Number مبيفهمهاش
// ٤ fix عند الحدود (وقت الـ import)، وبعدها regression test
const parsePrice = (raw: string) => Number(raw.replaceAll(",", ""));
console.log(parsePrice("1,200")); // 1200`,
          try: R`خد bug مفتوح عندك (أو اعمل واحد: في مشروع React، خلّي API يرجّع [[price]] كـ string في منتج واحد). قبل ما تلمس الكود، اكتب في ملف ٤ سطور: خطوات الإعادة، وأصغر repro، وفرضيتك، والتجربة اللي هتثبتها أو تنفيها. نفّذ التجربة، ولو الفرضية طلعت غلط، اكتب اللي عرفته وفرضية جديدة. وفي الآخر صلّح واكتب regression test.`,
          sol: R`الملف الكويس شكله كده: «١. افتح الطلب #812، الإجمالي NaN (بيحصل كل مرة). ٢. [[Number('1,200')]] بيطلّع NaN لوحده. ٣. الفرضية: الأسعار اللي فوق الألف جاية من الـ CSV بفاصلة. التجربة: عِد الطلبات اللي فيها NaN، هل كلها فيها منتج فوق ١٠٠٠؟ ٤. آه، ٣٧ من ٣٧».

لاحظ إن التجربة بتقدر تنفي الفرضية: لو لقيت طلب NaN مفيهوش منتج فوق ١٠٠٠، الفرضية غلط أو ناقصة. الفرضية اللي مينفعش تنفيها («حاجة غلط في الداتا») مش فرضية.

والتصليح مكانه الحدود: وقت ما الـ CSV بيدخل، مش في [[total]]. لو صلّحت في [[total]]، كل مكان تاني بيقرا السعر هيبقى فيه نفس الـ bug. والـ regression test على [[parsePrice]]: [[expect(parsePrice('1,200')).toBe(1200)]]، ومعاه حالة لنص مش رقم خالص ([['abc']]) عشان تقرر يرمي ولا يرجّع NaN (درس «fail fast»).

الغلط الشائع: تحط [[|| 0]] بعد [[Number(...)]] والـ NaN يختفي. كده الفاتورة بقت غلط بسكوت بدل ما تبقى غلط باين.`,
          flag: "script",
          deep: {
            why: R`من غير طريقة، الـ debugging بيبقى تخمين: تغيّر حاجة، وتجرّب، وتغيّر حاجة تانية، وبعد ساعتين الـ bug اختفى ومش عارف ليه، ومعاك ٥ تعديلات مش عارف أنهي فيهم المهم. والطريقة بتخلي كل خطوة تقلّل المساحة اللي بتدوّر فيها، زي البحث الثنائي. وكمان بتخليك تشرح لحد تاني انت فين («أعدته، وصغّرته لسطر واحد، وفرضيتي كذا»)، وده اللي الـ senior بيسأل عنه لما تطلب مساعدة.`,
            how: R`١. reproduce: لو مش قادر تعيده، مش هتعرف إنك صلّحته. اجمع: الخطوات، والداتا (الطلب #812 بالظبط)، والبيئة (متصفح، وإنتاج ولا local). ولو بيحصل ساعات بس، ده في حد ذاته معلومة (race condition، أو كاش، أو وقت).

٢. minimal repro: شيل نص الحاجات وشوف لسه بيحصل ولا لأ. هنا من طلب كامل لـ [[Number('1,200')]]. في الفرونت: component لوحده، أو sandbox صغير. وده غالبًا بيحل الـ bug لوحده، ولو محلّهوش، ده اللي تحطه في issue أو سؤال.

٣. hypothesis: جملة فيها «لأن»، وتجربة نتيجتها ممكن تنفيها. والأدوات: [[console.log]] في النقط المهمة، أو breakpoint في VS Code أو DevTools (تاب VS Code)، و Network tab للـ requests، واللوجات.

٤. bisect: لو كان شغال الأسبوع اللي فات، متقراش الكود، لاقي الـ commit (الدرس الجاي).

٥. fix: أصغر تعديل في المكان الصح (غالبًا الحدود).

٦. regression test (درس «regression test»).

ولو علقت أكتر من ساعة: اشرح المشكلة بصوت عالي لحد أو لبطة مطاطية (rubber duck debugging). غالبًا وانت بتشرح «المفروض ده يرجّع كذا...» بتلاقي الافتراض الغلط.`,
            when: "أي bug مش واضح من أول نظرة. ولو الـ bug في الإنتاج والمستخدمين متأثرين، الأولوية: وقّف الضرر الأول (revert أو feature flag)، وبعدين الطريقة دي بهدوء.",
            mistakes: R`تصلّح قبل ما تعيده، فمش عارف إذا كان التصليح عمل حاجة. وتغيّر ٣ حاجات مرة واحدة. وتفترض إن المكتبة أو الـ framework فيه bug: ممكن، بس غالبًا لأ، وقبل ما تفتح issue عندهم اعمل minimal repro. وتسيب [[console.log]] في الـ commit. وفي الانترفيو، سؤال «احكيلي عن أصعب bug صلّحته» بيدوّر على الطريقة دي بالظبط: إزاي أعدته، وإزاي صغّرته، والفرضيات اللي طلعت غلط، وإيه اللي عملته عشان ميرجعش.`
          },
          teach: R`## الفكرة

فاتورة طلب #812 طلعت [[NaN]]. المثال بيمشي على الخطوات بالترتيب: يعيد الـ bug، ويصغّره لسطر واحد، ويحط فرضية، ويصلّح. هنشغّل كل خطوة ونشوف الناتج. اتشغّل بـ [[npx tsx]] على Node 24.19 (ويندوز).

---

## ١. reproduce: اعيده بالداتا الحقيقية

~~~text debug.ts
const order812 = { items: [{ price: "1,200", qty: 1 }, { price: "50", qty: 2 }] };
const total = (items: { price: string; qty: number }[]) => items.reduce((t, i) => t + Number(i.price) * i.qty, 0);
console.log(total(order812.items)); // NaN
~~~

- [[order812]]: الطلب بالظبط زي ما هو في الداتابيز، مش طلب اخترعناه. لاحظ إن [[price]] نص.
- [[total]]: نفس حسبة الإنتاج: لكل صنف [[Number(i.price) * i.qty]] ويتجمع بـ [[reduce]] من صفر.

~~~text الناتج
NaN
~~~

[[NaN]] (Not a Number) معناها «حسبة طلّعت حاجة مش رقم». ودلوقتي الـ bug بيحصل كل مرة نشغّل، وده شرط قبل أي حاجة تانية: لو مش قادر تعيده، مش هتعرف إنك صلّحته.

---

## ٢. minimal repro: صغّره

شيل حاجة حاجة. الأول نشوف كل صنف لوحده:

~~~text الناتج: order812.items.map((i) => Number(i.price) * i.qty)
[ NaN, 100 ]
~~~

الصنف التاني سليم، والأول هو المشكلة. نصغّر أكتر لسطر واحد:

~~~text debug.ts
console.log(Number("50"), Number("1,200"));
~~~

~~~text الناتج
50 NaN
~~~

[[Number]] بيفهم [["50"]]، ومبيفهمش [["1,200"]] لأن الفاصلة مش جزء من أي رقم بالنسبة له. وليه الإجمالي كله بقى NaN مش بس الصنف ده؟ لأن أي حسبة فيها [[NaN]] بتطلّع [[NaN]]:

~~~text الناتج: NaN + 100
NaN
~~~

فـ [[NaN]] واحد في أول الـ reduce «بيعدي» كل اللي بعده.

---

## ٣. hypothesis: فرضية تقدر تنفيها

> الأسعار جاية من ملف CSV فيه فاصلة الآلاف، و Number مبيفهمهاش.

دي فرضية لأن فيها «لأن»، ولأن ليها تجربة ممكن تنفيها: لو كل الطلبات اللي فيها NaN فيها منتج سعره فوق ١٠٠٠ (يعني فيه فاصلة)، الفرضية صح. لو لقيت طلب NaN مفيهوش، الفرضية غلط أو ناقصة.

---

## ٤. fix عند الحدود

~~~text debug.ts
const parsePrice = (raw: string) => Number(raw.replaceAll(",", ""));
console.log(parsePrice("1,200")); // 1200
~~~

- [[raw.replaceAll(",", "")]]: بدّل كل فاصلة بنص فاضي، يعني امسحها. [[replaceAll]] بتبدّل كل الأماكن ([[replace]] بنص عادي بتبدّل أول واحدة بس).
- وبعدين [[Number]] على [["1200"]].

~~~text الناتج
1200
~~~

والتصليح مكانه وقت قراية الـ CSV (الحدود)، مش جوه [[total]]: لو صلّحت في [[total]]، كل مكان تاني بيقرا السعر هيفضل فيه نفس الـ bug.

---

## ٥. فخ: [[|| 0]]

~~~text الناتج: parsePrice("abc"), Number("1,200") || 0
NaN 0
~~~

[[|| 0]] بيخفي الـ NaN ويحط صفر، فالفاتورة تطلع رقم **غلط** بسكوت بدل ما تطلع NaN باين. والنص اللي مش رقم خالص ([["abc"]]) لسه NaN بعد [[parsePrice]]، فقرر: ترمي خطأ (fail fast) ولا ترجّع NaN؟ واكتب للقرار ده regression test.

---

## الخلاصة

| الخطوة | السؤال | في المثال |
|---|---|---|
| reproduce | بيحصل كل مرة؟ | [[total(order812.items)]] = NaN |
| minimal repro | أصغر حاجة بتعيده؟ | [[Number("1,200")]] = NaN |
| hypothesis | ليه، وإزاي أنفيها؟ | فاصلة الآلاف من الـ CSV |
| bisect | كان شغال قبل كده؟ | الدرس الجاي |
| fix | أصغر تعديل في المكان الصح | [[parsePrice]] وقت الـ import |
| regression test | يفضل متصلّح؟ | [[expect(parsePrice("1,200")).toBe(1200)]] |

- متغيّرش حاجات عشوائي: كل تجربة بتثبت أو بتنفي فرضية واحدة.
- لو علقت، اشرح المشكلة بصوت عالي لحد (rubber duck): غالبًا هتلاقي الافتراض الغلط وانت بتشرح.`,
          lines: [
            "الطلب بالظبط اللي فيه المشكلة، بالداتا الحقيقية.",
            "نفس حسبة الإنتاج.",
            "بيطبع NaN: أعدنا الـ bug.",
            "أصغر repro: الرقم العادي شغال، واللي فيه فاصلة NaN.",
            "التصليح: شيل الفواصل قبل التحويل، ومكانه وقت قراية الـ CSV.",
            "بيطبع [[1200]]."
          ]
        },
        {
          cmd: "bisect بالاختبار",
          title: "تخلّي Git يلاقي الـ commit اللي كسر الحاجة لوحده",
          desc: R`لو الحاجة كانت شغالة في نسخة قديمة، مش محتاج تفهم الكود عشان تلاقي السبب. اكتب اختبار صغير بيعيد الـ bug، وسيبه untracked (متعملوش commit)، و [[git bisect run]] بيعدّي على الـ commits بالبحث الثنائي ويشغّل الاختبار في كل واحد، ويقولك أول commit وقع فيه.

أوامر bisect الأساسية في تاب Git، درس «git bisect». هنا بنوصّله باختبار vitest.`,
          example: R`git bisect start HEAD v1.4.0
git bisect run npx vitest run tests/repro-812.test.ts
git show refs/bisect/bad --stat
git bisect log
git bisect reset`,
          try: R`في repo تجربة: commit فيه [[price.js]] بـ [[exports.total = (items) => items.reduce((t, i) => t + i.price * i.qty, 0)]] واعمله tag [[v1]]. بعدين اعمل ٧ commits صغيرة، وفي الخامس غيّر [[*]] لـ [[+]]. اكتب [[tests/repro-812.test.ts]] بيتأكد إن [[total([{ price: 100, qty: 2 }])]] بـ 200، ومتعملوش commit. وبعدين شغّل أوامر المثال مع [[v1]].`,
          sol: R`bisect بياخد حوالي ٣ خطوات لـ ٧ commits، وفي الآخر بيطبع [[<hash> is the first bad commit]] (و Git 2.56 بيكتبها [[is the first 'bad' commit]]) ومعاه رسالة الـ commit الخامس والملفات اللي اتغيرت. [[git show refs/bisect/bad]] بيوريك الـ diff بتاعه قبل الـ reset، وهتلاقي فيه [[i.price + i.qty]].

الاختبار لازم يفضل untracked: Git بيسيب الملفات untracked مكانها وهو بيتنقل بين الـ commits، فالاختبار موجود في كل خطوة حتى في commits أقدم منه. ولو عملته commit، هيختفي في الـ commits القديمة. و [[node_modules]] نفس الكلام (ignored)، بس لو الـ dependencies اتغيرت بين الـ commits، ممكن تحتاج [[npm ci]] في script.

والفخ: لو الاختبار بيقع لسبب تاني في commit قديم (import لدالة لسه متعملتش مثلًا)، bisect هيعتبره bad ويوصلك لـ commit غلط. الحل script بيرجع [[125]] في الحالة دي، و bisect بيفهمها «skip الـ commit ده». وبعد ما تخلص، ماتنساش [[git bisect reset]]، وإلا هتفضل على detached HEAD.`,
          deep: {
            why: R`في مشروع فيه ١٠٠٠ commit بين آخر نسخة شغالة ودلوقتي، bisect بيلاقي الـ commit في حوالي ١٠ خطوات (log2 1000). ولما الخطوات أوتوماتيك باختبار، ده دقيقة بدل يوم. والـ commit اللي لقيته بيقولك مين غيّر إيه وليه (الرسالة والـ PR)، وده غالبًا بيوضّح السبب أسرع من قراية الكود كله.`,
            how: R`[[git bisect start HEAD v1.4.0]]: الأول bad والتاني good. و bisect بيعمل checkout لـ commit في النص.

[[git bisect run <command>]]: بيشغّل الأمر في كل خطوة. exit code 0 يبقى good، و 125 skip، وأي حاجة تانية من 1 لـ 127 bad. و vitest بيرجع 1 لو اختبار وقع، فبيتوصّل مباشرة.

[[refs/bisect/bad]] بيشاور على أول commit وحش بعد ما bisect يخلص، و [[git bisect log]] بيطبع كل الخطوات (تقدر تحطها في الـ issue).

ولأن bisect بيفترض إن الـ bug ظهر مرة واحدة وفضل، commits صغيرة كل واحد فيها شغال لوحده بتخلي bisect دقيق. commit فيه ٤٠ ملف بيقولك «السبب في الـ ٤٠ دول». ده سبب تاني للـ commits الصغيرة في درس «refactor بأمان».

ولو بتستخدم squash merge، كل PR بيبقى commit واحد على main، فـ bisect بيوصلك للـ PR، وده غالبًا كفاية.`,
            when: "الـ regressions: حاجة كانت شغالة في نسخة معروفة وبقت مش شغالة، ومش واضح ليه. ومش مفيد لـ bug موجود من الأول.",
            mistakes: R`تعمل commit للاختبار قبل الـ bisect. وتنسى [[git bisect reset]]. وتختار good commit مش متأكد إنه سليم فعلًا (جرّبه الأول). واختبار flaky بيدّي نتيجة مختلفة كل مرة، فـ bisect بيوصلك لأي commit. وفي الانترفيو، إنك تذكر [[git bisect run]] مع اختبار لما تتسأل عن debugging regression بيفرّقك عن اللي بيقول «هقرا الكود».`
          },
          teach: R`## الفكرة

عملنا التمرين بتاع «جرّب» بالظبط في repo تجريبي: [[price.js]] سليم في tag اسمه [[v1]]، وبعده ٧ commits، والخامس كسر الحسبة. واختبار صغير بيعيد الـ bug، متسابه untracked. وبعدين شغّلنا أوامر المثال واحد واحد (مع [[v1]] مكان [[v1.4.0]]). اتشغّل بـ Git 2.56 و Vitest 5.0 على ويندوز.

---

## ١. التجهيز

~~~text الناتج: git log --oneline
7127fdb docs: note 7
42979ec docs: note 6
ba8780f refactor: tidy price math
54aa510 docs: note 4
a3979dd docs: note 3
e87f358 docs: note 2
6bb3f48 docs: note 1
7175b57 feat: price total
~~~

الـ commit [[ba8780f]] غيّر [[i.price * i.qty]] لـ [[i.price + i.qty]]. واسمه «refactor» يعني محدش هيشك فيه. والاختبار:

~~~text tests/repro-812.test.ts
it("total multiplies price by qty (#812)", () => {
  expect(total([{ price: 100, qty: 2 }])).toBe(200);
});
~~~

~~~text الناتج: npx vitest run tests/repro-812.test.ts (على HEAD)
AssertionError: expected 102 to be 200 // Object.is equality
~~~

١٠٠ + ٢ = ١٠٢ بدل ١٠٠ × ٢. و [[git status --short]] بيقول [[?? tests/]]: الـ [[??]] معناها untracked (Git مش متابعه).

---

## ٢. [[git bisect start HEAD v1]]

- [[bisect]] اختصار binary search: بيقسم الـ commits نصين، يجرّب اللي في النص، ويرمي النص اللي مش فيه المشكلة.
- [[start <bad> <good>]]: أول واحد فيه الـ bug ([[HEAD]]، اللي انت واقف عليه)، والتاني كان سليم ([[v1]]).

~~~text الناتج
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[a3979dd...] docs: note 3
~~~

Git نقلك على commit في النص ([[note 3]]) وقالك فاضل حوالي خطوتين. ٧ commits بالبحث الثنائي ≈ ٣ تجارب، بدل ٧ لو جرّبت واحد واحد.

---

## ٣. [[git bisect run npx vitest run tests/repro-812.test.ts]]

[[run]] بيشغّل الأمر في كل خطوة لوحده، ويحكم من الـ exit code (الرقم اللي البرنامج بيخرج بيه):

| exit code | bisect بيفهمه |
|---|---|
| 0 | good (الاختبار عدّى) |
| 125 | skip (الـ commit ده مينفعش يتجرّب) |
| 1 لـ 127 (غير 125) | bad |

و Vitest بيخرج بـ 0 لو كله عدّى و 1 لو اختبار وقع، فبيتوصّل على طول. الملخص:

~~~text الناتج
[a3979dd...] docs: note 3
      Tests  1 passed (1)
[ba8780f...] refactor: tidy price math
      Tests  1 failed (1)
[54aa510...] docs: note 4
      Tests  1 passed (1)
ba8780f28ff093d4756e3785e090cb198352544d is the first 'bad' commit
    refactor: tidy price math
 price.js | 2 +-
bisect found first 'bad' commit
~~~

٣ تجارب، ووصل للـ commit الصح. ونسخ Git الأقدم (زي 2.43 اللي في Ubuntu 24.04) بتكتب [[is the first bad commit]] من غير علامات التنصيص.

ليه الاختبار لازم يفضل untracked؟ Git وهو بيتنقل بين الـ commits بيسيب الملفات اللي مش بيتابعها في مكانها، فالاختبار موجود في كل خطوة، حتى في commits أقدم منه. لو كنت عملته commit، كان هيختفي في الـ commits القديمة.

---

## ٤. [[git show refs/bisect/bad --stat]]

- [[refs/bisect/bad]]: اسم بيشاور على أول commit وحش لقاه bisect.
- [[--stat]]: بيعرض الملفات اللي اتغيرت وعدد السطور، من غير الـ diff كله.

~~~text الناتج
commit ba8780f28ff093d4756e3785e090cb198352544d
    refactor: tidy price math

 price.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

ملف واحد وسطر واحد: الـ commits الصغيرة هي اللي بتخلي النتيجة دقيقة كده.

---

## ٥. [[git bisect log]]

~~~text الناتج
git bisect start 'HEAD' 'v1'
# good: [a3979dd...] docs: note 3
git bisect good a3979dd...
# bad: [ba8780f...] refactor: tidy price math
git bisect bad ba8780f...
# good: [54aa510...] docs: note 4
git bisect good 54aa510...
# first 'bad' commit: [ba8780f...] refactor: tidy price math
~~~

كل خطوة اتعملت، تنسخها في الـ issue. (الـ hashes متقصّرة هنا.)

---

## ٦. [[git bisect reset]]

~~~text الناتج
Previous HEAD position was 54aa510 docs: note 4
Switched to branch 'master'
~~~

بيرجّعك للـ branch اللي كنت عليه. من غيره هتفضل على detached HEAD (واقف على commit مش على branch).

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git bisect start HEAD v1]] | الـ bug في HEAD، و v1 كانت سليمة |
| [[git bisect run <أمر>]] | يجرّب كل خطوة لوحده بالـ exit code |
| [[git show refs/bisect/bad --stat]] | أول commit وحش والملفات |
| [[git bisect log]] | الخطوات، للـ issue |
| [[git bisect reset]] | ارجع للـ branch |

- اختبار صغير untracked بيعيد الـ bug + [[bisect run]] = Git بيلاقي السبب من غير ما تقرا الكود.
- لو commit قديم بيقع لسبب تاني (import لحاجة لسه متعملتش)، خلّي الـ script يخرج بـ 125 عشان bisect يعمل skip.`,
          lines: [
            "ابدأ: HEAD فيه الـ bug، و v1.4.0 كانت سليمة.",
            "في كل خطوة شغّل الاختبار ده. أخضر = good، أحمر = bad. الملف untracked فموجود في كل commit.",
            "بعد ما يخلص: وريني أول commit وحش والملفات اللي غيّرها.",
            "الخطوات اللي bisect عملها، تنسخها في الـ issue.",
            "ارجع للـ branch بتاعك."
          ]
        },
        {
          cmd: "المتذبذب معلومة",
          title: R`اختبار بيقع مرة ويعدّي مرة: قبل ما تعيد تشغيله، اسأله ليه`,
          pre: [{ to: "sweng/regression test", why: R`اختبار بيثبّت العيب قبل تصليحه` }, { to: "node/node --test", why: R`بيشغّل الملفات دي` }],
          learn: R`تقيس اختبار متذبذب (flaky) بيقع قد إيه، وتلاقي الحاجة اللي بتتغيّر بين المرتين، وتثبّتها في اختبار بيقع كل مرة، وتعرف إمتى العيب في الكود وإمتى في الاختبار.`,
          out: R`اختبار بيقع ٥ أو ٦ من كل ٣٠، ومرة على Linux وقع ٠ من ٣٠ والعيب موجود. بقى اختبار ثابت بيقع كل مرة، وعيب عند المستخدم اتصلّح: خط مرسوم بسرعة مبيتمسكش.`,
          desc: R`الـ CI أحمر على تعديل في صفحة تانية خالص. دوست Re-run، بقى أخضر، وعملت merge. مين اللي كان غلطان؟

مرات العيب في الاختبار نفسه. ومرات الاختبار شاف عيب حقيقي بيحصل ساعات، وانت طفّيت النور.`,
          example: R`node many.mjs 30 route.test.mjs
node look.mjs
node --test fixed-points.test.mjs`,
          lines: [
            R`شغّله ٣٠ مرة وعدّ. «بيقع ساعات» مش رقم.`,
            R`اطبع اللي بيتغيّر من مرة لمرة، مش النتيجة بس.`,
            R`اختبار جديد القيمة الوحشة مكتوبة فيه بالإيد، فبيقع كل مرة لحد ما الكود يتصلّح.`,
          ],
          try: R`افتح آخر run اتعمله re-run في مشروعك. فيه حد كتب السبب في أي حتة، ولا اتنسى؟`,
          flag: "script",
          deep: {
            why: R`الاختبار بيشغّل نفس الكود بنفس المدخلات. لو النتيجة اتغيّرت، يبقى فيه مدخل تالت انت مش شايفه: الوقت، أو الترتيب، أو أرقام عشوائية، أو حاجة سايباها تشغيلة قبلها. والمدخل ده موجود عند المستخدم كمان.`,
            how: R`الطريقة ٤ خطوات: **عدّ** (كام من كام)، و**اطبع** المدخل المستخبي، و**ثبّته** بالقيمة الوحشة، وبعدين اسأل: **القيمة دي ممكن تحصل للمستخدم؟** لو آه، العيب في الكود. لو لأ، العيب في الاختبار.

الخطوة التانية هي اللي بتتنسى. الناس بتبص على «عدّى / وقع»، ودي نتيجة. المفيد هو القيم اللي طلّعتها: قارن قيم مرة وقعت بقيم مرة عدّت، والفرق بينهم هو المدخل المستخبي.`,
            when: R`أول مرة يقع من غير سبب، والدليل لسه في اللوج. بعد شهر هيبقى «آه الاختبار ده بيعمل كده».`,
            mistakes: R`[[retries: 3]] كحل: بيخلّي العيب اللي بيحصل ٥٪ يعدّي تقريبًا كل مرة. تزوّد المدة. تعلن النصر بعد تشغيلة خضرا واحدة. وتمسح الاختبار لأنه «مزعج».`
          },
          teach: R`## الخط والاختبار

خريطة بترسم عليها طريقك بصباعك، وتقدر تدوس على الخط بعد كده عشان تفتح تفاصيله.

~~~js route.mjs
const REACH = 8;   // pixels: how near the finger must be to touch the line

export class Route {
  points = [];
  add(x, y) { this.points.push({ x, y }); }
  touches(x, y) {
    return this.points.some((p) => Math.hypot(p.x - x, p.y - y) <= REACH);
  }
}
~~~

كل حركة صباع بتضيف نقطة. و [[touches]] بتقول: فيه نقطة أقرب من ٨ بيكسل للمكان ده؟ [[Math.hypot(س, ص)]] هي المسافة بين نقطتين.

والاختبار بيرسم زي الإيد، ويدوس في النص:

~~~js route.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
import { Route } from "./route.mjs";

const FRAME = 1000 / 60;   // the screen reports the finger 60 times a second, on its own clock
const nextFrame = () => wait(FRAME - (performance.now() % FRAME));

test("a line drawn on the map can be touched in its middle", async () => {
  const route = new Route(), t0 = performance.now();
  route.add(0, 50);
  for (let x = 0; x < 200;) {
    await nextFrame();
    x = Math.min(200, (performance.now() - t0) * 1.2);   // the finger moves 1.2 pixels every millisecond
    route.add(x, 50);
  }
  assert.ok(route.touches(100, 50));
});
~~~

الشاشة بتبلّغ مكان الصباع ٦٠ مرة في الثانية، بساعتها هي. و [[nextFrame]] بتستنى البلاغ الجاي: [[performance.now() % FRAME]] هي اللي فات من البلاغ الأخير، والباقي هو اللي بنستناه. الصباع ماشي ١٫٢ بيكسل كل مللي، وبينزل في **أي لحظة** بين بلاغين.

النهارده الاختبار وقع، والتعديل كان في كلام الفوتر.

## ١. عدّ

~~~js many.mjs
// node many.mjs <times> <test file>: how often does it fail?
import { spawnSync } from "node:child_process";
const [times, file] = process.argv.slice(2);
let failed = 0;
for (let i = 0; i < Number(times); i++) if (spawnSync(process.execPath, ["--test", file]).status !== 0) failed++;
console.log($__bt$__{failed} of $__{times} failed$__bt);
~~~

[[spawnSync]] بتشغّل أمر وتستناه، و [[process.execPath]] هو مسار [[node]] اللي شغال دلوقتي. و [[status]] غير صفر معناها الاختبار وقع.

~~~text node many.mjs 30 route.test.mjs (٣ مرات ورا بعض على ويندوز)
6 of 30 failed
5 of 30 failed
5 of 30 failed
~~~

~~~text نفس الأمر ٣ مرات في node:24-alpine
0 of 30 failed
2 of 30 failed
4 of 30 failed
~~~

شوف أول سطر على Linux: **٣٠ مرة خضرا والعيب موجود.** لو كنت صلّحت حاجة قبلها كنت هتحلف إن التصليح نفع. افتكر الرقم ده لما نوصل للإثبات.

## ٢. اطبع اللي بيتغيّر

مكان الضغطة ثابت، والكود ثابت. اللي بيتغيّر توقيت البلاغات، يعني **أماكن النقط**. فبدل «عدّى / وقع»، اطبع النقط القريبة من مكان الضغطة:

~~~js look.mjs
import { setTimeout as wait } from "node:timers/promises";
import { Route } from "./route.mjs";

const FRAME = 1000 / 60, nextFrame = () => wait(FRAME - (performance.now() % FRAME));
for (let run = 1; run <= 8; run++) {
  await wait(Math.random() * 50);                        // every run starts at another moment
  const route = new Route(), t0 = performance.now();
  route.add(0, 50);
  for (let x = 0; x < 200;) { await nextFrame(); x = Math.min(200, (performance.now() - t0) * 1.2); route.add(x, 50); }
  const near = route.points.map((p) => p.x).filter((x) => Math.abs(x - 100) < 30).map((x) => x.toFixed(0));
  console.log($__btrun $__{run}: $__{route.points.length} points, near 100: $__{near.join(" ")}$__bt, route.touches(100, 50) ? "" : "  <- MISSED");
}
~~~

~~~text node look.mjs
run 1: 12 points, near 100: 72 90 109 128   <- MISSED
run 2: 11 points, near 100: 74 93 112 
run 3: 12 points, near 100: 74 92 112 
run 4: 12 points, near 100: 75 93 112 
run 5: 12 points, near 100: 76 94 112 
run 6: 12 points, near 100: 73 92 110 129   <- MISSED
run 7: 11 points, near 100: 75 94 112 
run 8: 12 points, near 100: 74 93 112 
~~~

السبب بقى مكتوب قدامك. بين كل نقطتين حوالي ١٩ بيكسل، والضغطة بتمسك ٨ من كل ناحية. لما أقرب نقطة تقع على 93 الضغطة تمسك، ولما تقع على 90 و 109 مفيش واحدة قريبة: الصباع في نص الخط بالظبط، والكود بيقول «مفيش خط هنا». الاختبار بيعدّي أو يقع حسب اللحظة اللي الصباع نزل فيها.

(الأرقام متقرّبة، وهتطلع عندك غير دي. و 92 مرة عدّت ومرة وقعت: واحدة فيهم 92.1 والتانية 91.7 مثلًا، والحد 92.)

## ٣. القيمة دي ممكن تحصل للمستخدم؟

~~~js chance.mjs
import { Route } from "./route-old.mjs";

for (const speed of [0.5, 1, 1.2, 2, 3]) {          // pixels in one millisecond
  const gap = speed * 16;
  let missed = 0;
  for (let i = 0; i < 1000; i++) {
    const route = new Route();
    for (let x = (i / 1000) * gap - gap; x < 200; x += gap) route.add(x, 50);
    if (!route.touches(100, 50)) missed++;
  }
  console.log($__btspeed $__{speed}$__bt.padEnd(10), $__btgap $__{gap}$__bt.padEnd(9), $__btmissed $__{(missed / 10).toFixed(1)}%$__bt);
}
~~~

انسخ [[route.mjs]] القديم باسم [[route-old.mjs]] الأول، عشان هنحتاجه بعد التصليح.

~~~text node chance.mjs
speed 0.5  gap 8     missed 0.0%
speed 1    gap 16    missed 0.0%
speed 1.2  gap 19.2  missed 16.6%
speed 2    gap 32    missed 49.9%
speed 3    gap 48    missed 66.6%
~~~

بيجرّب ١٠٠٠ بداية مختلفة لكل سرعة، من غير ساعة: النقط بتتحسب ومبتتستناش. إيد سريعة شوية ([[speed 2]]، يعني ٢ بيكسل كل مللي)، **ونص الضغطات في نص الخط مبتمسكوش**. المستخدم عنده العيب ده من زمان، وبيدوس تاني وخلاص. الاختبار هو اللي كان بيقول الحقيقة.

---

## ٤. ثبّته

مفيش ساعة ولا انتظار. نقطتين بعيد عن بعض، مكتوبين بالإيد:

~~~js fixed-points.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { Route } from "./route.mjs";

const line = (...points) => { const r = new Route(); for (const [x, y] of points) r.add(x, y); return r; };

test("a fast hand leaves two far points: the middle is still the line", () => {
  assert.ok(line([0, 50], [200, 50]).touches(100, 50));
});
test("near is a touch, far is not", () => {
  const r = line([0, 0], [100, 100]);
  assert.deepEqual([r.touches(50, 58), r.touches(50, 70)], [true, false]);
});
test("past the end is not the line", () => {
  assert.equal(line([0, 50], [200, 50]).touches(215, 50), false);
});
test("a single dot can be touched", () => {
  const r = line([30, 30]);
  assert.deepEqual([r.touches(33, 30), r.touches(60, 30)], [true, false]);
});
test("two equal points are a dot, not a crash", () => {
  assert.equal(line([30, 30], [30, 30]).touches(33, 30), true);
});
test("an empty line touches nothing", () => {
  assert.equal(line().touches(0, 0), false);
});
~~~

~~~text على الكود القديم: node --test fixed-points.test.mjs (مختصر)
✖ a fast hand leaves two far points: the middle is still the line
✖ near is a touch, far is not
✔ past the end is not the line
✔ a single dot can be touched
✔ two equal points are a dot, not a crash
✔ an empty line touches nothing
~~~

بيقع **كل مرة**. ده الاختبار اللي ينفع تصلّح عليه.

## ٥. الحل: المسافة للخط مش للنقطة

~~~js route.mjs
const REACH = 8;   // pixels: how near the finger must be to touch the line

// how far is p from the piece of line a–b?
function distance(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, length2 = dx * dx + dy * dy;
  const t = length2 === 0 ? 0 : Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length2));
  return Math.hypot(a.x + t * dx - p.x, a.y + t * dy - p.y);
}

export class Route {
  points = [];
  add(x, y) { this.points.push({ x, y }); }
  touches(x, y) {
    return this.points.some((a, i) => distance({ x, y }, a, this.points[i + 1] ?? a) <= REACH);
  }
}
~~~

[[t]] بتقول أقرب مكان على القطعة: 0 عند أولها، و 1 عند آخرها، و 0.5 في نصها. و [[Math.min]] و [[Math.max]] بيمنعوه يطلع برّه الطرفين.

~~~text node --test fixed-points.test.mjs ، وبعدها node many.mjs 60 route.test.mjs
ℹ pass 6
ℹ fail 0
0 of 60 failed
~~~

**الإثبات هو الـ ٦ الثابتين، مش الـ ٦٠.** شفنا ٣٠ من ٣٠ خُضر والعيب موجود.

### هاجم الحل

| جرّبنا | الناتج |
|---|---|
| بدل المعادلة، نكبّر [[REACH]] لـ 20 | ٣ اختبارات وقعت: لسه السريع بيفلت، وبقى يمسك الخط وانت بعيد عنه |
| نشيل [[length2 === 0]] | ٢ وقعوا: نقطة لوحدها، ونقطتين فوق بعض (قسمة على صفر بترجّع [[NaN]]، و [[NaN <= 8]] بـ [[false]]) |

و [[retries]] في الـ CI؟ مش محتاجة تجربة: بتغيّر لون الاختبار ومبتلمسش [[touches]]، فالمستخدم زي ما هو. وتاني تمرين بيحسب بتخبّي قد إيه.

والاختبار القديم؟ سيبه أو امسحه، مبقاش بيضيف. لو سبته متعتمدش عليه.

---

## ولما العيب يبقى في الاختبار؟

| اللي بيتغيّر | العلامة | التثبيت |
|---|---|---|
| الوقت | بيقع آخر الشهر، أو نص الليل | الوقت يدخل كمدخل، أو [[mock.timers]] |
| سايب وراه حاجة | بيعدّي لوحده ويقع مع الباقي (أو العكس) | كل اختبار يبني بياناته، وينضّف وراه |
| الترتيب | [[Promise.all]] أو قراءة من داتابيز من غير [[ORDER BY]] | رتّب، أو قارن من غير ترتيب |
| عشوائي | [[Math.random]] | ثبّت البذرة (seed) واطبعها لما يقع |
| شاشة وشبكة | بيقع والجهاز مشغول | استنى علامة مش مدة |

### ثبّت المتغير قبل ما تحكم على تجربة

نفس الفكرة برّه الاختبارات. جرّبت حاجة مرتين، وقعت مرة وعدّت مرة: متقولش «اتصلّحت». اكتب إيه اللي كان مختلف، وثبّته، وعيد. ولو معرفتش تثبّته (ماوس حد بيحرّكه، شبكة مشغولة)، اكتب «عدّت والمؤشر ثابت»، مش «شغالة». دي أقوى، بس لسه مش إثبات.

---

## الخلاصة

- عدّ، واطبع، وثبّت، واسأل عن المستخدم. بالترتيب ده.
- تشغيلة خضرا مش دليل. اختبار بيقع كل مرة وبعدين بيعدّي كل مرة، دليل.
- [[Re-run]] مسموح لو كتبت اللي حصل في issue ومعاه اللوج. من غير كده انت بترمي المعلومة.`,
          sol: R`لو مش لاقي سبب مكتوب، ده هو الجواب. افتح اللوج بتاع أول محاولة (GitHub بيحتفظ بيها: قايمة [[Latest]] فوق في صفحة الـ run، واختار Attempt #1)، واكتب issue فيه ٣ سطور: اسم الاختبار، والرسالة بالحرف، والحاجة اللي شاكك إنها بتتغيّر.

لو السبب ملف مشترك بين اختبارين، شوف «اختبار flaky بملف مشترك» في تاب quality: هناك العيب في الاختبارات، وهنا في الكود.

اتشغّل على Node 24.22 على ويندوز، والعدّ كمان في [[node:24-alpine]].`,
          practice: [
            { lvl: 'تطبيق', t: R`**شات أحدث رسالة فيه مش أول واحدة. ساعات.** الاختبار بيقع كتير جدًا. عدّ، ولاقي المدخل المستخبي، وثبّته، وصلّح.

~~~js chat.mjs
export class Chat {
  messages = [];
  send(text) { this.messages.push({ text, at: Date.now() }); }
  newestFirst() { return [...this.messages].sort((a, b) => b.at - a.at).map((m) => m.text); }
}
~~~

~~~js chat.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { setImmediate as breath } from "node:timers/promises";
import { Chat } from "./chat.mjs";

test("the newest message is first", async () => {
  const chat = new Chat();
  for (const text of ["السلام عليكم", "المحل فاتح؟", "رد لو سمحت"]) {
    chat.send(text);
    await breath();
  }
  assert.equal(chat.newestFirst()[0], "رد لو سمحت");
});
~~~`, done: R`عندك اختبار من غير انتظار بيقع كل مرة على القديم، وبعد التصليح ٠ من ٤٠.`, sol: R`~~~text node many.mjs 40 chat.test.mjs (مرتين، على الكود القديم)
37 of 40 failed
37 of 40 failed
~~~

المدخل المستخبي: [[Date.now()]] بالمللي، والـ ٣ رسايل بيتبعتوا في نفس المللي. الأرقام متساوية، والـ [[sort]] بيسيب المتساويين **بترتيبهم الأصلي**، يعني الأقدم الأول. والمرات القليلة اللي عدّت، الساعة قلبت قبل آخر رسالة.

التثبيت: الساعة واقفة بالقصد.

~~~js chat-same.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { Chat } from "./chat.mjs";

test("three messages in the same millisecond", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 5000 });
  const chat = new Chat();
  chat.send("1"); chat.send("2");
  chat.send("3");
  assert.deepEqual(chat.newestFirst(), ["3", "2", "1"]);
});
~~~

[[t.mock.timers.enable]] بتخلّي [[Date.now()]] ترجّع ٥٠٠٠ لحد ما الاختبار يخلص. على القديم [[✖]] كل مرة. والحل: الترتيب من عدّاد، والوقت للعرض بس.

~~~js chat.mjs
export class Chat {
  messages = [];
  #next = 1;
  send(text) { this.messages.push({ text, at: Date.now(), n: this.#next++ }); }
  newestFirst() { return [...this.messages].sort((a, b) => b.n - a.n).map((m) => m.text); }
}
~~~

~~~text node --test chat-same.test.mjs ، وبعدها node many.mjs 40 chat.test.mjs
✔ three messages in the same millisecond
0 of 40 failed
~~~

**المستخدم بيشوفه؟** آه: مزامنة بعد انقطاع بتدخّل ٢٠ رسالة في مللي واحدة. **والمرفوض:** [[wait(5)]] بين الرسايل في الاختبار. هيخضر، والشات لسه بيلخبط. وفي الداتابيز نفس القصة: [[ORDER BY created_at DESC, id DESC]].` },
            { lvl: 'سريع', t: R`**احسبها:** اختبار بيكشف عيب حقيقي بيحصل ١٠٪ من المرات. حد حط [[retries: 2]] (يعني ٣ محاولات). الـ CI هيبقى أحمر كام مرة في الألف؟ ولو شغّلت الاختبار ٣٠ مرة من غير retries، احتمال يطلعوا كلهم خُضر كام؟`, done: R`كتبت الرقمين، وعرفت ليه «شغّلته ٣٠ مرة» مش إثبات لعيب نادر.`, sol: R`~~~bash في الترمنال
node -p "(0.1 ** 3 * 1000).toFixed(1) + ' في الألف، و ' + (0.9 ** 30 * 100).toFixed(1) + '%'"
~~~

~~~text الناتج
1.0 في الألف، و 4.2%
~~~

- عشان الـ CI يحمرّ لازم يقع **٣ مرات ورا بعض**: ‏0.1 × 0.1 × 0.1. العيب اللي عند واحد من كل عشرة بقى بيظهرلك مرة في الألف.
- و ٣٠ مرة خضرا بتحصل ٤٪ من المرات والعيب زي ما هو. ولو بيحصل ٢٪ بس، يبقى [[0.98 ** 30]] يعني ٥٥٪: أغلب الوقت مش هتشوفه.

الـ [[retries]] ينفع لو التقرير بيكتب «flaky» جنب اللي عدّى في التانية، وحد بيقراه.` },
            { lvl: 'تحدي', t: R`**العيب اللي ورا العيب:** بعد التصليح، الخط بقى ممكن يتخزّن بنقط أقل بكتير، لأن النقط اللي على استقامة واحدة ملهاش لازمة. اكتب [[simple(points, allowed)]] بتشيلهم، واختبارات تثبت إن الصباع مش هيحس بفرق، ومنها خط **بيرجع لنقطة بدايته**.`, done: R`٣٠١ نقطة بقوا أقل من ٤٠، وأقل من ٣٪ من اللمسات اتغيّرت، والشكل المقفول مختفاش.`, sol: R`~~~js simple.mjs

const away = (p, a, b) => {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  return length === 0 ? Math.hypot(p.x - a.x, p.y - a.y) : Math.abs((b.x - a.x) * (a.y - p.y) - (a.x - p.x) * (b.y - a.y)) / length;
};
// keeps the ends, and the point that is farthest from the straight line between them, again and again
export function simple(points, allowed = 1) {
  if (points.length < 3) return points;
  const a = points[0], b = points.at(-1);
  let far = 0, at = 0;
  points.forEach((p, i) => { const d = away(p, a, b); if (d > far) { far = d; at = i; } });
  if (far <= allowed) return [a, b];
  return [...simple(points.slice(0, at + 1), allowed).slice(0, -1), ...simple(points.slice(at), allowed)];
}
~~~

الفكرة (اسمها Ramer–Douglas–Peucker): ارسم مستقيم من أول نقطة لآخر نقطة. أبعد نقطة عنه لو قريبة، شيل كل اللي في النص. ولو بعيدة، تفضل، وتعيد على النصين.

~~~js simple.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { Route } from "./route.mjs";
import { simple } from "./simple.mjs";

const wave = Array.from({ length: 301 }, (_, x) => ({ x, y: 60 + 40 * Math.sin(x / 40) }));

test("fewer points, and a finger feels the same line", () => {
  const all = new Route(), few = new Route();
  all.points = wave; few.points = simple(wave);
  let different = 0, checked = 0;
  for (let x = 0; x <= 300; x += 3) for (let y = 0; y <= 120; y += 3) { checked++; if (all.touches(x, y) !== few.touches(x, y)) different++; }
  console.log($__bt$__{wave.length} -> $__{few.points.length} points, $__{different} of $__{checked} touches changed$__bt);
  assert.ok(few.points.length < 40 && different / checked < 0.03);
});
test("a corner stays", () => {
  const corner = [{ x: 0, y: 0 }, { x: 50, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 50 }, { x: 100, y: 100 }];
  assert.deepEqual(simple(corner), [corner[0], corner[2], corner[4]]);
});
test("one point, or none", () => {
  assert.deepEqual([simple([]), simple([wave[0]])], [[], [wave[0]]]);
});
test("a drop that starts and ends at its one corner does not vanish", () => {
  const drop = Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * 2 * Math.PI; return { x: 50 * Math.sin(t / 2) * Math.sin(t), y: 50 - 50 * Math.cos(t) }; });
  drop[40] = drop[0];
  console.log("drop:", drop.length, "->", simple(drop).length);
  assert.ok(simple(drop).length > 6);
});
~~~

~~~text node --test simple.test.mjs (مختصر)
301 -> 16 points, 21 of 4141 touches changed
drop: 41 -> 17
ℹ pass 4
ℹ fail 0
~~~

السطر المهم [[length === 0]]. في شكل مقفول، أول نقطة هي آخر نقطة، والمستقيم طوله صفر، والقسمة بترجّع [[NaN]]. و [[NaN > far]] بـ [[false]]، فولا نقطة «أبعد»، والشكل كله بيتشال:

~~~text من غير length === 0
drop: 41 -> 2
✖ a drop that starts and ends at its one corner does not vanish
~~~

والعيب ده كان هيستخبى ورا القديم: مع [[touches]] القديمة، نقط أقل معناها خط مبيتمسكش أصلًا، فمحدش كان هيفكّر يقلّل. **كل ما تصلّح عيب، جرّب اللي كان مستخبي وراه.**` },
          ],
          ref: [
            { t: "Martin Fowler: Eradicating Non-Determinism in Tests", url: "https://martinfowler.com/articles/nonDeterminism.html" },
            { t: "Google Testing Blog: Flaky Tests at Google", url: "https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html" },
            { t: "Playwright: Retries", url: "https://playwright.dev/docs/test-retries" },
            { t: "GitHub Docs: Re-running workflows and jobs", url: "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs" },
            { t: "Node.js: Mocking timers and dates", url: "https://nodejs.org/api/test.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const distance = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy; const t = l === 0 ? 0 : Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)); return Math.hypot(a.x + t * dx - p.x, a.y + t * dy - p.y); };
const a = { x: 0, y: 50 }, b = { x: 200, y: 50 }, p = { x: 100, y: 50 };
console.log(Math.min(...[a, b].map((q) => Math.hypot(q.x - p.x, q.y - p.y))), distance(p, a, b), distance({ x: 215, y: 50 }, a, b), distance({ x: 3, y: 50 }, a, a));`, expect: [R`100 0 15 3`] },
          ],
        },
        {
          cmd: "متغير محسوب ومحدش بيستخدمه",
          title: R`مشترك جدّد بدري، والأيام اللي كانت فاضلاله راحت`,
          pre: [{ to: "sweng/DRY", why: R`قاعدة واحدة مكتوبة في ٣ أماكن` }, { to: "sweng/regression test", why: R`اختبار بيثبّت العيب قبل تصليحه` }],
          learn: R`تعرف من الأرقام بس الكود بدأ العدّ منين، وتلاقي كل نسخ القاعدة الواحدة، وتاخد «متغير محدش بيقراه» كدليل على bug، وتكتب دالة وقت بتتختبر من غير ما تستنى.`,
          out: R`مشترك فاضله ٨ أيام ودفع ٦٠: كان بياخد ٦٠ من الاستقبال و ٦٠ من الموقع و ٦٨ من لوحة المدير. بعد التصليح ٦٨ من التلاتة، ومعاها تقرير باللي خسروا أيام قبل كده.`,
          desc: R`هاني مشترك في جيم. فاضله ٨ أيام، وعدّى على الاستقبال ودفع ٦٠ يوم كمان. المفروض ٦٨. الإيصال طلع بـ ٦٠.

المدير جرّب بنفسه من لوحته: طلعت ٦٨. «شغالة عندي».`,
          example: R`node left.mjs
grep -rn "extends what is left" src
npx tsc --noUnusedLocals
node --test renewed-until.test.mjs`,
          lines: [
            R`نفس التجديد من كل باب، والرقم جنب الرقم.`,
            R`كل مكان مكتوب فيه نفس القاعدة. التعليق نفسه منسوخ، وده بيسهّل تلاقيهم.`,
            R`المترجم بيقول أنهي متغيرات اتحسبت ومحدش قراها.`,
            R`القاعدة في دالة واحدة، و «دلوقتي» بيدخل كقيمة، فالنتيجة ثابتة.`,
          ],
          try: R`شغّل [[npx tsc --noEmit --noUnusedLocals]] على مشروعك (أو قاعدة [[no-unused-vars]] في eslint). قبل ما تمسح أي متغير طلعلك، اسأل: مين كان المفروض يستخدمه؟`,
          sol: R`ثلاث إجابات ممكنة لكل متغير: بقايا من refactor (امسحه)، أو قيمة بتتجاهلها بالقصد (سمّيها بـ [[_]] في أولها)، أو **خطوة ناقصة**. التالتة هي اللي بندوّر عليها.

اتشغّل على Node 24.22 (بيشغّل [[.ts]] على طول) و TypeScript 7.1 على ويندوز.`,
          flag: "script",
          deep: {
            why: R`العيب ده مبيوقّعش حاجة ومبيطلّعش error. المشترك بيلاحظ لو عدّ على صوابعه، وأغلبهم مبيعدّوش. واللي بياخد باله بيخسر ثقته، لأن التجديد البدري **عقابه** أيام أقل.`,
            how: R`القاعدة: البداية هي الأبعد بين «دلوقتي» و «آخر يوم مدفوع». [[Math.max]] بين رقمين.

حد كتب نص القاعدة: حسب [[oldEnd]]، وبعدين السطر اللي تحته بدأ من [[now]]. التعليق بيقول extends، والمتغير موجود، فاللي بيراجع الكود بعينه بيشوف كل الكلام الصح ويعدّي. والقاعدة متكررة في ٣ ملفات، فواحد اتكتب صح واتنين لأ، ومفيش حاجة بتقارنهم ببعض.`,
            when: R`أي حاجة بتتمدّ: اشتراك، ضمان، حجز، صلاحية token، مهلة. وأي وقت رقمين من بابين مختلفين يطلعوا مش زي بعض.`,
            mistakes: R`تصلّح الباب اللي اشتكوا منه بس. تمسح المتغير عشان التحذير يسكت. تختبر بمشترك **خلصان** بس، والاتنين بيدّوا نفس الرقم معاه. و [[new Date()]] جوه الدالة، فالاختبار نتيجته بتتغيّر كل يوم.`
          },
          teach: R`## المشروع

~~~text الملفات
package.json              {"type": "module"}
tsconfig.json
left.mjs                  التجربة
src/member.ts
src/desk.ts               الاستقبال
src/online.ts             الموقع بعد الدفع
src/admin.ts              لوحة المدير
~~~

[[npm init -y]]، و [[npm pkg set type=module]]، و [[npm i -D typescript]].

~~~json tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noEmit": true,
    "target": "es2023",
    "module": "nodenext",
    "allowImportingTsExtensions": true,
    "types": []
  },
  "include": ["src"]
}
~~~

~~~ts src/member.ts
export type Member = { name: string; paidUntil: Date | null };
export const DAY = 24 * 60 * 60 * 1000;
~~~

~~~ts src/desk.ts
import { DAY, type Member } from "./member.ts";

// a new payment extends what is left
export function renewAtDesk(member: Member, days: number): Member {
  const oldEnd = member.paidUntil ?? new Date();
  return { ...member, paidUntil: new Date(Date.now() + days * DAY) };
}
~~~

~~~ts src/online.ts
import { DAY, type Member } from "./member.ts";

// a new payment extends what is left
export function renewOnline(member: Member, days: number): Member {
  const now = new Date();
  const oldEnd = member.paidUntil && member.paidUntil > now ? member.paidUntil : now;
  const paidUntil = new Date(now.getTime() + days * DAY);
  return { ...member, paidUntil };
}
~~~

~~~ts src/admin.ts
import { DAY, type Member } from "./member.ts";

// a new payment extends what is left
export function renewByAdmin(member: Member, days: number): Member {
  const start = Math.max(Date.now(), member.paidUntil?.getTime() ?? 0);
  return { ...member, paidUntil: new Date(start + days * DAY) };
}
~~~

[[DAY]] هو اليوم بالمللي ثانية، لأن [[Date.now()]] بترجّع مللي. و [[??]] يعني «لو الشمال [[null]] خد اليمين». و [[{ ...member, paidUntil }]] نسخة من المشترك بتاريخ جديد.

اقراهم تاني. الغلط ظاهر، ومع كده بيعدّي على العين.

---

## ١. الرقم بيقول الكود بدأ منين

المتوقع ٦٨، واللي طلع ٦٠. الفرق **٨ بالظبط**: كل اللي كان فاضله. مش يوم ناقص (كان هيبقى فرق توقيت أو تقريب)، ومش صفر (كان هيبقى معناه إن التجديد متسجّلش). يبقى العدّ بدأ من «دلوقتي» بدل «آخر يوم مدفوع».

ده فرض. وعشان نختبره محتاجين نشوف كل الأبواب، لأن المدير طلعله رقم تاني:

~~~js left.mjs
import { DAY } from "./src/member.ts";
import { renewAtDesk } from "./src/desk.ts";
import { renewOnline } from "./src/online.ts";
import { renewByAdmin } from "./src/admin.ts";

const hany = { name: "هاني", paidUntil: new Date(Date.now() + 8 * DAY) };
const left = (m) => Math.round((m.paidUntil - Date.now()) / DAY);

console.log("before:", left(hany), "days left. Pays for 60");
for (const renew of [renewAtDesk, renewOnline, renewByAdmin]) console.log(renew.name.padEnd(12), left(renew(hany, 60)), "days left");
~~~

~~~text node left.mjs
before: 8 days left. Pays for 60
renewAtDesk  60 days left
renewOnline  60 days left
renewByAdmin 68 days left
~~~

«شغالة عندي» كانت صح. المدير جرّب الباب الوحيد السليم. **لما نفس العملية ليها كذا باب، جرّب الباب اللي اشتكوا منه.**

## ٢. كام نسخة من القاعدة؟

~~~text grep -rn "extends what is left" src
src/admin.ts:3:// a new payment extends what is left
src/desk.ts:3:// a new payment extends what is left
src/online.ts:3:// a new payment extends what is left
~~~

(في PowerShell: [[Select-String "extends what is left" src/*.ts]].)

الشكوى جت من الاستقبال، والموقع فيه نفس العيب ومحدش اشتكى لسه. لو التعليق مكانش منسوخ، دوّر على الحاجة اللي القاعدة لازم تلمسها: [[paidUntil:]] أو اسم العمود.

## ٣. الدليل: متغير اتحسب ومحدش قراه

~~~text npx tsc --noUnusedLocals
src/desk.ts(5,9): error TS6133: 'oldEnd' is declared but its value is never read.
src/online.ts(6,9): error TS6133: 'oldEnd' is declared but its value is never read.
~~~

الملفين البايظين، وبس. و [[npx tsc]] من غير الفلاج كان بيقول تمام.

**السبب:** حد حسب نهاية الاشتراك، ونسي يبدأ منها. متغير محسوب ومحدش بيستخدمه معناه غالبًا إن الكود كان ناوي يعمل حاجة ومعملهاش.

---

## التصليح

المغري إننا نعدّل سطر في [[desk.ts]] وسطر في [[online.ts]]. هيشتغل النهارده. بس التلات نسخ لسه تلاتة، وده بالظبط اللي خلّاهم يختلفوا. القاعدة تتكتب مرة:

~~~ts src/renewed-until.ts
import { DAY } from "./member.ts";

// the later of "now" and "what is already paid", plus the new days. The only place that knows this rule
export function renewedUntil(paidUntil: Date | string | null, days: number, now: Date = new Date()): Date {
  if (!Number.isInteger(days) || days <= 0) throw new RangeError($__btdays must be a whole number above 0, got $__{days}$__bt);
  const paid = paidUntil === null ? 0 : new Date(paidUntil).getTime();
  if (Number.isNaN(paid)) throw new RangeError($__btnot a date: $__{paidUntil}$__bt);
  return new Date(Math.max(now.getTime(), paid) + days * DAY);
}
~~~

- [[now]] بيدخل من برّه، وقيمته الافتراضية دلوقتي. في الشغل مش هتبعته، وفي الاختبار هتثبّته.
- [[paidUntil]] ممكن تيجي [[null]] (عمره ما اشترك)، أو نص (JSON مبيعرفش [[Date]]).
- [[paid === NaN]] عمرها ما بتتحقق، فالفحص بـ [[Number.isNaN]]. ومن غيره: [[Math.max(now, NaN)]] بترجّع [[NaN]]، ويتكتب تاريخ بايظ في القاعدة.
- [[Number.isInteger("60")]] بـ [[false]]. من غيره [["60" * DAY]] كانت هتشتغل بالصدفة، و [[-60]] كانت هتسحب من المشترك.

والأبواب التلاتة بقوا سطر:

~~~ts src/desk.ts
import type { Member } from "./member.ts";
import { renewedUntil } from "./renewed-until.ts";

export const renewAtDesk = (member: Member, days: number): Member => ({ ...member, paidUntil: renewedUntil(member.paidUntil, days) });
~~~

[[online.ts]] و [[admin.ts]] زيه بالظبط، باسم [[renewOnline]] و [[renewByAdmin]].

~~~text node left.mjs
before: 8 days left. Pays for 60
renewAtDesk  68 days left
renewOnline  68 days left
renewByAdmin 68 days left
~~~

## الاختبار

~~~js renewed-until.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { renewedUntil } from "./src/renewed-until.ts";

const now = new Date("2027-05-10T09:00:00Z");
const day = (date) => date.toISOString().slice(0, 10);

for (const [name, paidUntil, end] of [
  ["8 days left: they stay his", new Date("2027-05-18T09:00:00Z"), "2027-07-17"],
  ["ended last month: starts today", new Date("2027-04-02T09:00:00Z"), "2027-07-09"],
  ["ends this very second", now, "2027-07-09"],
  ["never paid before", null, "2027-07-09"],
  ["the date came as text", "2027-05-18T09:00:00Z", "2027-07-17"],
]) test(name, () => assert.equal(day(renewedUntil(paidUntil, 60, now)), end));

test("the date you pass in is not changed", () => {
  const paidUntil = new Date("2027-05-18T09:00:00Z");
  renewedUntil(paidUntil, 60, now);
  assert.equal(paidUntil.toISOString(), "2027-05-18T09:00:00.000Z");
});
test("bad days or a bad date stop here, not in the database", () => {
  for (const days of [0, -60, 1.5, NaN, "60", undefined]) assert.throws(() => renewedUntil(null, days, now), RangeError);
  assert.throws(() => renewedUntil("18/05/2027", 60, now), RangeError);
});
~~~

أول ٥ حالات جدول: اسم، وآخر يوم مدفوع، والنهاية المتوقعة. النهايات محسوبة بالإيد على تقويم، مش منسوخة من ناتج الكود. لو نسختها منه، الاختبار بيقول «الكود بيعمل اللي بيعمله».

~~~text node --test renewed-until.test.mjs
✔ 8 days left: they stay his (1.3964ms)
✔ ended last month: starts today (0.168ms)
✔ ends this very second (0.2474ms)
✔ never paid before (0.1522ms)
✔ the date came as text (0.2124ms)
✔ the date you pass in is not changed (0.2114ms)
✔ bad days or a bad date stop here, not in the database (0.8023ms)
~~~

### بيمسك العيب فعلًا؟

رجّعنا الغلطة بالقصد: [[now.getTime()]] مكان [[Math.max(now.getTime(), paid)]].

~~~text node --test renewed-until.test.mjs (مختصر)
✖ 8 days left: they stay his
✔ ended last month: starts today
✔ ends this very second
✔ never paid before
✖ the date came as text
✔ the date you pass in is not changed
✔ bad days or a bad date stop here, not in the database
~~~

شوف مين فضل أخضر: المشترك الخلصان والجديد. لو كنا اختبرنا بيهم بس، العيب كان هيعدّي.

والمرة دي [[npx tsc --noUnusedLocals]] **سكت**، لأن [[paid]] بتتقري في فحص [[NaN]]. التحذير دليل لما يظهر، وسكوته مش دليل على حاجة. الاختبار هو الحارس.

---

## دفعتين في نفس اللحظة

هاني دفع من الموبايل، ومراته دفعت له من الاستقبال. المفروض ٨ + ٦٠ + ٦٠ = ١٢٨. الدالة سليمة، والمشكلة في اللي حواليها: «اقرا التاريخ، احسب، اكتب».

~~~js race.mjs
import { DatabaseSync } from "node:sqlite";
import { setTimeout as wait } from "node:timers/promises";
import { DAY } from "./src/member.ts";
import { renewedUntil } from "./src/renewed-until.ts";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE members (name TEXT PRIMARY KEY, paid_until INTEGER)");
const now = Date.now();
const read = () => db.prepare("SELECT paid_until FROM members WHERE name = 'هاني'").get().paid_until;

async function readThenWrite(days) {
  const paidUntil = new Date(read());
  await wait(20);                                       // the payment service is answering
  db.prepare("UPDATE members SET paid_until = ? WHERE name = 'هاني'").run(renewedUntil(paidUntil, days).getTime());
}
async function oneStatement(days) {
  await wait(20);
  db.prepare("UPDATE members SET paid_until = max(coalesce(paid_until, 0), ?) + ? WHERE name = 'هاني'").run(Date.now(), days * DAY);
}
for (const renew of [readThenWrite, oneStatement]) {
  db.prepare("INSERT OR REPLACE INTO members VALUES ('هاني', ?)").run(now + 8 * DAY);
  await Promise.all([renew(60), renew(60)]);            // paid on his phone, and his wife paid at the desk
  console.log(renew.name.padEnd(14), Math.round((read() - now) / DAY), "days left");
}
~~~

~~~text node race.mjs
readThenWrite  68 days left
oneStatement   128 days left
~~~

[[readThenWrite]]: الاتنين قروا ٨، والاتنين كتبوا ٦٨. دفع مرتين وخد مرة. و [[oneStatement]] بيخلّي القاعدة تقرا وتكتب في أمر واحد، فالتاني بيبدأ من نتيجة الأول. في Postgres:

~~~sql
UPDATE members SET paid_until = greatest(paid_until, now()) + interval '60 days' WHERE id = 7;
~~~

[[greatest]] في Postgres بتتجاهل [[NULL]]، فالجديد بيبدأ من دلوقتي (اتجرّب على Postgres 18). بس كده القاعدة رجعت مكتوبة مرتين، في TypeScript وفي SQL. فاختار واحدة: لو التجديد بيتكتب في القاعدة على طول، سيب SQL هي القاعدة، واختبرها على قاعدة حقيقية بنفس الـ ٥ حالات.

ولو **نفس** الدفعة وصلت مرتين (بوابات الدفع بتعيد الإشعار)، الأمر ده هيمدّ مرتين. دي حمايتها رقم الدفعة [[UNIQUE]]: درس «إعادة الإرسال والتكرار» في تاب node.

---

## ميرجعش تاني

- [["noUnusedLocals": true]] في [[tsconfig.json]]، و [[npx tsc]] في الـ CI.
- الملفات بتنادي [[renewedUntil]] وبس. لو شفت [[* DAY]] في باب جديد في الـ review، ده السؤال.
- اللي خسروا أيام قبل التصليح ليهم حق عندك. آخر تمرين بيطلّعهم.

## الخلاصة

- الفرق نفسه معلومة: ناقص ٨ يعني «كل اللي فاضل»، مش «حاجة غلط».
- قاعدة واحدة في ٣ أماكن هتختلف. الشكوى من باب، والتصليح للكل.
- متغير محسوب ومحدش بيقراه: اسأل كان المفروض يعمل إيه، قبل ما تمسحه.
- الوقت يدخل كقيمة. والحالة اللي بتفرّق هي اللي لسه **فاضله** أيام.`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح:** ٣ ملفات، كل واحد فيه متغير محدش بيقراه. في أنهي واحد تمسحه، وفي أنهي واحد هو العيب؟

~~~ts odd.ts
export function total(prices: number[], discount: number) {
  const sum = prices.reduce((a, b) => a + b, 0);
  const off = sum * discount;
  return sum;
}
export function area(w: number, h: number) {
  const half = w / 2;
  return w * h;
}
export function firstName(full: string) {
  const [first, last] = full.split(" ");
  return first;
}
~~~`, done: R`المترجم طلّع ٣ أسامي، وكتبت قرار وسبب لكل واحد.`, sol: R`~~~text npx tsc --noEmit --noUnusedLocals --ignoreConfig odd.ts
odd.ts(3,9): error TS6133: 'off' is declared but its value is never read.
odd.ts(7,9): error TS6133: 'half' is declared but its value is never read.
odd.ts(11,17): error TS6133: 'last' is declared but its value is never read.
~~~

([[--ignoreConfig]] لأن TypeScript 7 بيرفض اسم ملف والمشروع فيه [[tsconfig.json]].)

- [[off]]: **ده العيب.** الخصم اتحسب ومتخصمش، والزبون بيدفع السعر كامل. التصليح [[return sum - off;]].
- [[half]]: محدش محتاجه، والدالة صح من غيره. امسحه.
- [[last]]: تجاهل مقصود. اكتبها [[const [first] = full.split(" ");]].

الغلطة إنك تعمل «امسح كل الـ unused» مرة واحدة من المحرر: كنت هتمسح الدليل الوحيد على إن الخصم مبيتخصمش.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** الدالة سليمة واختباراتها خُضر. مشترك في القاهرة مدفوعله لحد أول دقيقة في ١ أكتوبر ٢٠٢٧، وجدّد ٦٠ يوم. الشاشة هتكتبله آخر يوم كام؟ (٦٠ يوم بعد ١ أكتوبر = ٣٠ نوفمبر.)

~~~js clock.mjs
import { renewedUntil } from "./src/renewed-until.ts";

const cairo = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", dateStyle: "medium", timeStyle: "short" });
const paidUntil = new Date("2027-10-01T00:00:00+03:00");           // the first minute of 1 October in Cairo
const end = renewedUntil(paidUntil, 60, new Date("2027-09-20T12:00:00Z"));
console.log(cairo.format(paidUntil), "->", cairo.format(end));
~~~`, done: R`شغّلته وعرفت راح فين اليوم، وكتبت نسخة بتطلّع ٣٠ نوفمبر.`, sol: R`~~~text node clock.mjs
1 Oct 2027, 00:00 -> 29 Nov 2027, 23:00
~~~

مصر بترجّع الساعة لورا آخر أكتوبر، فاليوم ده كان ٢٥ ساعة. إحنا زوّدنا ٦٠ × ٢٤ ساعة بالظبط، فوقفنا قبل نص الليل بساعة، والشاشة بتعرض **يوم** أقل.

لو المعنى «آخر يوم يدخل فيه»، خزّنه يوم مش لحظة:

~~~js day.mjs
// the last day he may enter, as a day and not as a moment: "2027-10-01"
export function renewedDay(paidUntil, days, today) {
  const start = paidUntil && paidUntil > today ? paidUntil : today;
  const d = new Date(start + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
console.log(renewedDay("2027-10-01", 60, "2027-09-20"), renewedDay("2027-08-01", 60, "2027-09-20"), renewedDay(null, 60, "2027-09-20"));
~~~

~~~text node day.mjs
2027-11-30 2027-11-19 2027-11-19
~~~

- [["2027-10-01" > "2027-09-20"]]: نصوص بالشكل سنة-شهر-يوم ترتيبها الأبجدي هو ترتيبها الزمني.
- [[Z]] و [[setUTCDate]]: الحساب كله على UTC، وده مفيهوش توقيت صيفي. و [[setUTCDate]] بتلفّ على الشهر الجاي لوحدها.
- [[today]] بتيجي من برّه بتاريخ القاهرة، مش تاريخ السيرفر.

في القاعدة العمود يبقى [[date]] مش [[timestamptz]].` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** العيب اتصلّح النهارده. اكتب [[owed.mjs]] بيقرا سجل التجديدات ويقول مين خسر أيام وكام ومن أنهي باب.

~~~text renewals.csv
paid_at,member,by,left_before,days,left_after
2027-03-02,هاني,desk,8,60,60
2027-03-04,منال,admin,15,60,75
2027-03-09,رامي,online,0,30,30
2027-03-11,سلوى,online,21,60,60
2027-03-12,هاني,desk,50,60,60
2027-03-15,نجوى,desk,-6,30,30
~~~

([[left_before]] بالسالب يعني كان خلصان من أيام.)`, done: R`طلع اتنين بس، وواحد منهم خسر مرتين، والمشترك اللي كان خلصان مش في القايمة.`, sol: R`~~~js owed.mjs
// node owed.mjs <renewals.csv>: who lost days, and how many
import fs from "node:fs";

const [head, ...lines] = fs.readFileSync(process.argv[2], "utf8").trim().split(/\r?\n/);
const names = head.split(","), owed = new Map();
for (const line of lines) {
  const r = Object.fromEntries(line.split(",").map((v, i) => [names[i], v]));
  const [before, days, after] = [r.left_before, r.days, r.left_after].map((v) => (v?.trim() ? Number(v) : NaN));
  const lost = Math.max(0, before) + days - after;
  if (!Number.isFinite(lost)) throw new Error("bad line: " + line);
  if (lost > 0) owed.set(r.member, [...(owed.get(r.member) ?? []), { lost, by: r.by, at: r.paid_at }]);
}
for (const [member, list] of owed) console.log(member, "+" + list.reduce((n, x) => n + x.lost, 0), "days:", list.map((x) => $__bt$__{x.at} at $__{x.by} ($__{x.lost})$__bt).join(", "));
~~~

~~~text node owed.mjs renewals.csv
هاني +58 days: 2027-03-02 at desk (8), 2027-03-12 at desk (50)
سلوى +21 days: 2027-03-11 at online (21)
~~~

- [[Math.max(0, …)]] على [[left_before]]: نجوى كانت خلصانة من ٦ أيام، ومن غيرها كانت هتطلع «مديونة بـ ٦».
- [[Map]] بيجمّع لكل مشترك، وهاني ليه سطرين.
- خانة ناقصة أو فاضية بتوقف السكربت. والفاضية هي الفخ: [[Number("")]] بـ صفر مش [[NaN]]، فسطر [[left_after]] بتاعه فاضي كان هيطلع «خسر ٦٨ يوم».

كلهم من [[desk]] و [[online]]، ومفيش ولا واحد من [[admin]]. ده تأكيد مستقل للتشخيص: لو كان طلع حد من [[admin]]، يبقى فيه سبب تاني لسه منعرفوش.

والتعويض نفسه يتكتب كحركة جديدة («+٨ أيام، تصحيح»)، مش تعديل على السطر القديم. وراجع القايمة مع صاحب الشغل قبل ما تنفّذ.` },
          ],
          ref: [
            { t: "TypeScript: noUnusedLocals", url: "https://www.typescriptlang.org/tsconfig/noUnusedLocals.html" },
            { t: "typescript-eslint: no-unused-vars", url: "https://typescript-eslint.io/rules/no-unused-vars/" },
            { t: "MDN: Date.prototype.setUTCDate()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCDate" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const DAY = 86400000, now = Date.parse("2027-05-10T09:00:00Z");
const old = (paid, days) => now + days * DAY;
const fixed = (paid, days) => Math.max(now, paid ?? 0) + days * DAY;
const left = (t) => (t - now) / DAY;
for (const [name, paid] of [["8 left", now + 8 * DAY], ["ended", now - 30 * DAY], ["new", null]]) console.log(name + ":", left(old(paid, 60)), left(fixed(paid, 60)));`, expect: [R`8 left: 60 68`, R`ended: 60 60`, R`new: 60 60`] },
          ],
        },
        {
          cmd: "codebase مش بتاعك",
          title: "أول أسبوع في مشروع ضخم محدش شرحهولك",
          desc: R`متحاولش تقرا المشروع كله من فوق لتحت. اختار حاجة واحدة المستخدم بيعملها (مثلًا «يطبّق كوبون») وتتبعها من الزرار في الـ UI لحد الصف في الداتابيز وراجع. بعد مسار واحد كامل، هتبقى فاهم الطبقات والأسماء والـ conventions أكتر من يومين قراية.

وقبلها ١٥ دقيقة على الحاجات اللي بتقول «المشروع ده بيشتغل إزاي»: README، و [[package.json]] (الـ scripts)، والـ CI، و ADRs لو فيه.`,
          example: R`cat README.md
npm run
ls docs/adr
git log --oneline -15
git grep -n "Apply coupon" -- src
git grep -n "/api/coupons" -- src
git grep -n "applyCoupon(" -- src
git log --oneline -5 -- src/server/coupons.ts
git blame -L 40,60 src/server/coupons.ts`,
          try: R`في مشروع open source Next أو Express (أو مشروع الشغل)، اختار زرار واحد، وتتبعه لحد الداتابيز بأوامر المثال، واكتب المسار في ملف [[notes.md]]: كل خطوة فيها الملف والدالة. وحط breakpoint (أو [[console.log]]) في كل محطة وشغّل التطبيق واتأكد إن الـ request فعلًا عدّى من هناك. وفي الآخر اكتب ٣ أسئلة مش عارف إجابتها.`,
          sol: R`[[notes.md]] الكويس شكله كده:

«زرار Apply في [[CouponBox.tsx:18]] بينادي [[useCoupon().apply]]. ده بيعمل [[POST /api/coupons/apply]] ([[lib/api.ts]]). الـ route في [[app/api/coupons/apply/route.ts]]، بتعمل validate بـ zod وبتنادي [[couponService.apply]] ([[server/coupons.ts:42]]). الـ service بتقرا من [[prisma.coupon.findUnique]]، وبتحسب بـ [[applyCoupon]] (pure، في [[lib/pricing.ts]])، وبتكتب في [[order.discount]]. الـ response بيرجع [[{ total, discount }]]، والـ hook بيحدّث الـ state.»

والأسئلة: «ليه الكوبون بيتحسب في السيرفر والفرونت الاتنين؟»، «مين بيعمل الكوبونات؟ مفيش admin UI»، «[[order.discount]] بيتحسب تاني وقت الدفع ولا بيتصدّق؟». الأسئلة دي بتوديها لحد في الفريق مرة واحدة ومكتوبة، أحسن من ١٠ رسايل متفرقة.

لو محطة من المحطات مااتنفذتش في الـ breakpoint، يبقى فيه طريق تاني انت مشفتوش (feature flag، أو route قديمة). وده من أهم الاكتشافات. والغلط الشائع إنك تفضل تقرا أسبوع من غير ما تشغّل حاجة، أو تبدأ تعمل refactor في أول يوم.`,
          deep: {
            why: R`في أول شغلانة، الكود غالبًا أكبر من اللي شفته قبل كده بـ ١٠٠ مرة، ومحدش عنده وقت يشرحهولك سطر سطر. اللي بيقرا المشروع ملف ملف بيغرق، لأن مفيش سياق يربط الحاجات. وتتبع مسار واحد بيدّيك الهيكل كله في مثال حقيقي: فين الـ routes، وإزاي الـ validation، وفين البيزنس، وإزاي الوصول للداتابيز. وكل feature بعد كده غالبًا نفس الشكل.`,
            how: R`الترتيب:

١. الصورة الكبيرة (ربع ساعة): README بيقول إزاي تشغّله. و [[npm run]] من غير اسم بيطبع كل الـ scripts (dev و test و migrate و seed). والـ CI ([[.github/workflows]]) بيقولك إيه اللي لازم يعدّي. و [[docs/adr]] (Architecture Decision Records) لو موجود: ملفات قصيرة كل واحد بيقول قرار كبير وليه اتاخد («ليه Postgres مش Mongo»). و [[git log]] بيوريك المشروع ماشي في أنهي اتجاه.

٢. مسار واحد: ابدأ من نص ظاهر في الـ UI ([[git grep "Apply coupon"]])، ومنه للـ handler، ومنه للـ URL، ومنه للـ route على السيرفر، وللـ service، وللداتابيز. [[git grep]] بيدوّر في الملفات المتتبعة بس، فمش هيغرق في [[node_modules]]. وفي VS Code، F12 (Go to Definition) و Shift+F12 (Find All References) أسرع (تاب VS Code).

٣. التاريخ: [[git log -- file]] بيقولك مين بيشتغل على الملف ده، و [[git blame -L]] بيقولك مين كتب السطور دي وفي أنهي commit، ومنه للـ PR اللي فيه النقاش. «ليه الكود ده غريب كده؟» إجابته غالبًا في الـ PR.

٤. الاختبارات: الاختبارات أحسن توثيق للسلوك المتوقع. اقرا اختبارات الـ module قبل الكود.

٥. أول مهمة: غالبًا bug صغير أو تعديل. متعملش refactor للي مش عاجبك في أول أسبوعين: ممكن فيه سبب مش شايفه، واسأل الأول.`,
            when: "أول أسبوع في أي شغلانة أو مشروع open source، وكل مرة تمسك جزء من المشروع مالمستوش قبل كده.",
            mistakes: R`تقرا من غير ما تشغّل: شغّل التطبيق يوم ١، والـ breakpoint بيقولك الحقيقة، مش القراية. وتستنى أسبوع عشان تسأل «عشان مايبانش إني مش فاهم»: الفريق متوقع أسئلة، والسؤال المكتوب بعد ما جرّبت («عملت كذا ولقيت كذا، ومش فاهم ليه كذا») بيبان كويس جدًا. وتحكم على الكود بسرعة («ده مكتوب وحش»). وتنسى تكتب اللي فهمته: الـ notes دي ممكن تبقى أول PR ليك في README. وفي الانترفيو لو اتسألت «هتعمل إيه أول أسبوع؟»: شغّل المشروع، واقرا الـ README والـ CI، وتتبع مسار واحد، واسأل أسئلة مكتوبة، وخد مهمة صغيرة.`
          },
          teach: R`## الفكرة

الأوامر في المثال نوعين: أول ٤ بيدّوك الصورة الكبيرة في ربع ساعة، والباقي بيتتبع مسار واحد (زرار «Apply coupon») من الـ UI لحد السيرفر، وبعدين بيسأل التاريخ ليه الكود كده. عملنا مشروع صغير بنفس الشكل في repo تجريبي وشغّلنا الأوامر بالترتيب. اتشغّل بـ Git 2.56 و npm 11 في Git Bash على ويندوز.

---

## ١. الصورة الكبيرة

### [[cat README.md]]

[[cat]] بيطبع الملف. الـ README أول حاجة: إزاي تشغّل المشروع.

~~~text الناتج
# Shop

npm install
npm run dev
~~~

### [[npm run]]

من غير اسم script، بيطبع كل الـ scripts اللي في [[package.json]] واللي كل واحد بيشغّله:

~~~text الناتج
Lifecycle scripts included in shop:
  test
    vitest run
available via $__btnpm run$__bt:
  dev
    next dev
  db:migrate
    prisma migrate dev
  db:seed
    tsx prisma/seed.ts
~~~

في دقيقة عرفت: Next، و Vitest، و Prisma، وفيه seed للداتا. و [[test]] لوحده فوق لأنه «lifecycle script» ليه اختصار ([[npm test]]).

### [[ls docs/adr]]

~~~text الناتج
0001-use-postgres.md
0002-coupons-on-server.md
~~~

ADR اختصار Architecture Decision Record: ملف قصير لكل قرار كبير وليه اتاخد. الاسم التاني لوحده بيجاوب سؤال هتسأله بعدين: الكوبون بيتحسب في السيرفر.

### [[git log --oneline -15]]

- [[--oneline]]: كل commit في سطر: الـ hash المختصر والعنوان.
- [[-15]]: آخر ١٥ بس.

~~~text الناتج
acbf198 fix(coupons): 404 for unknown codes
a648724 feat(coupons): apply endpoint
9647477 feat(coupons): coupon box UI
a07f748 chore: init
~~~

بيوريك الشغل ماشي فين دلوقتي (الكوبونات).

---

## ٢. مسار واحد بـ [[git grep]]

[[git grep]] بيدوّر في الملفات اللي Git بيتابعها بس، فمش هيغرق في [[node_modules]]. و [[-n]] بيطبع رقم السطر، و [[-- src]] يعني «دوّر جوه [[src]] بس» (الـ [[--]] بتفصل بين الكلام اللي بتدوّر عليه والمسارات).

### من النص الظاهر في الـ UI

~~~text الناتج: git grep -n "Apply coupon" -- src
src/components/CouponBox.tsx:2:  return <button onClick={onApply}>Apply coupon</button>;
~~~

[[ملف:سطر:]] وبعدين السطر نفسه. ابدأ دايمًا بنص المستخدم شايفه، لأنه مكتوب في مكان واحد غالبًا.

### للـ URL

~~~text الناتج: git grep -n "/api/coupons" -- src
src/lib/api.ts:2:  fetch("/api/coupons/apply", { method: "POST", body: JSON.stringify({ code }) });
src/server/coupons.ts:2:// route: /api/coupons/apply
~~~

الـ URL هو الخيط اللي بيوصّل الفرونت بالباك: نفس النص في الاتنين.

> في Git Bash على ويندوز، أي argument بيبدأ بـ [[/]] بيتحوّل لمسار ويندوز قبل ما يوصل للأمر، فـ [["/api/coupons"]] بقت مسار جوه فولدر Git ومطلعش ولا نتيجة. الحل: دوّر على [["api/coupons"]] من غير الـ [[/]] الأولانية، أو شغّل الأمر من PowerShell، أو حط [[MSYS_NO_PATHCONV=1]] قبله. جرّبنا التلاتة وطلّعوا نفس الناتج اللي فوق.

### للدالة اللي بتحسب

~~~text الناتج: git grep -n "applyCoupon(" -- src
src/lib/pricing.ts:1:export function applyCoupon(subtotal: number, percent: number) {
src/server/coupons.ts:42:  return { total: applyCoupon(subtotal, coupon.percent) };
~~~

الـ [[(]] بعد الاسم بتخلّي البحث يلاقي التعريف والنداءات بس، مش أي كلمة فيها [[applyCoupon]]. ودلوقتي المسار كامل: زرار ← [[api.ts]] ← [[/api/coupons/apply]] ← [[coupons.ts:42]] ← [[pricing.ts]].

---

## ٣. ليه الكود كده؟

### [[git log --oneline -5 -- src/server/coupons.ts]]

نفس [[git log]]، بس الـ commits اللي لمست الملف ده بس:

~~~text الناتج
acbf198 fix(coupons): 404 for unknown codes
a648724 feat(coupons): apply endpoint
~~~

### [[git blame -L 40,44 src/server/coupons.ts]]

[[blame]] بيقول لكل سطر: آخر commit غيّره، ومين، وإمتى. و [[-L 40,44]] من السطر ٤٠ لـ ٤٤ بس:

~~~text الناتج
a648724 (teach 2026-10-08 14:31:46 +0300 40)   const coupon = await findCoupon(code);
acbf198 (teach 2026-10-08 14:31:46 +0300 41)   if (!coupon) return { error: "invalid", status: 404 };
a648724 (teach 2026-10-08 14:31:46 +0300 42)   return { total: applyCoupon(subtotal, coupon.percent) };
~~~

السطر ٤١ مختلف: جه من [[acbf198]] (تصليح الـ 404). [[git show acbf198]] بيوريك الـ commit كله ورسالته، وده غالبًا اللي فيه «ليه».

---

## الخلاصة

| الأمر | السؤال اللي بيجاوبه |
|---|---|
| [[cat README.md]] | أشغّله إزاي؟ |
| [[npm run]] | إيه الأدوات والأوامر المتاحة؟ |
| [[ls docs/adr]] | إيه القرارات الكبيرة؟ |
| [[git log --oneline -15]] | الشغل ماشي فين؟ |
| [[git grep -n "..." -- src]] | الحاجة دي مكتوبة فين؟ |
| [[git log -- <ملف>]] | مين لمس الملف ده؟ |
| [[git blame -L]] | السطر ده جه منين؟ |

- تتبّع مسار واحد كامل بدل ما تقرا المشروع كله.
- شغّل التطبيق وحط breakpoint أو [[console.log]] في كل محطة، عشان تتأكد إن الطلب فعلًا بيعدّي منها.
- اكتب الأسئلة اللي ملهاش إجابة، وابعتها مرة واحدة لحد في الفريق.`,
          lines: [
            "إزاي بيشتغل، وإزاي بيتشغّل.",
            "من غير اسم script: بيطبع كل الـ scripts المتاحة.",
            "قرارات المعمارية وأسبابها، لو موجودة.",
            "آخر ١٥ commit: الفريق شغال على إيه دلوقتي.",
            "ابدأ من نص ظاهر في الـ UI: فين الزرار.",
            "من الـ component للـ URL اللي بيبعتله، وتلاقي الاتنين: الفرونت والـ route.",
            "من الـ route للـ service: مين بينادي الدالة دي.",
            "مين غيّر الملف ده مؤخرًا وليه.",
            "مين كتب السطور دي وفي أنهي commit، ومنه للـ PR."
          ]
        }
      ]
    }
]);
