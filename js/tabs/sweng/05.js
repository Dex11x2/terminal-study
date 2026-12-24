// تكملة تاب sweng: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/sweng/01.js (شرح حقول الدرس في أوله)
MORE("sweng", [
    {
      t: "الاختبارات بالـ TDD",
      l: 3,
      n: "red ثم green ثم refactor، واختبار لكل bug، وتختبر السلوك مش التفاصيل، وتوزّع الاختبارات صح",
      items: [
        {
          cmd: "red green refactor",
          title: "تكتب الاختبار الأول، وتشوفه بيفشل، وبعدين الكود",
          desc: R`TDD (Test-Driven Development) دورة صغيرة بتتكرر كل كام دقيقة: red: اكتب اختبار واحد لسلوك لسه مش موجود، وشغّله وشوفه بيفشل. green: اكتب أقل كود يخليه يعدّي، حتى لو شكله وحش. refactor: نضّف الكود والاختبارات خضرا. وبعدين الاختبار اللي بعده.

المثال ميزة الكوبون بعد ٤ دورات، والاختبارات بالترتيب اللي اتكتبت بيه. كل اختبار زوّد سلوك واحد، والكود كبر خطوة خطوة معاه. والخطوات نفسها مكتوبة في «إزاي».`,
          example: R`import { describe, it, expect } from "vitest";

type Coupon = { kind: "percent" | "fixed"; value: number; minOrder?: number };

export function applyCoupon(subtotal: number, coupon: Coupon): number {
  if (coupon.minOrder !== undefined && subtotal < coupon.minOrder) throw new Error("MIN_ORDER_NOT_MET");
  const discount = coupon.kind === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
  return Math.max(0, subtotal - discount);
}

describe("applyCoupon", () => {
  it("percent coupon takes a percentage off", () => {
    expect(applyCoupon(200, { kind: "percent", value: 10 })).toBe(180);
  });
  it("fixed coupon takes a fixed amount off", () => {
    expect(applyCoupon(200, { kind: "fixed", value: 50 })).toBe(150);
  });
  it("never goes below zero", () => {
    expect(applyCoupon(30, { kind: "fixed", value: 50 })).toBe(0);
  });
  it("rejects orders under the minimum", () => {
    expect(() => applyCoupon(99, { kind: "fixed", value: 20, minOrder: 100 })).toThrow("MIN_ORDER_NOT_MET");
  });
});`,
          try: R`كمّل الميزة بالـ TDD: الكوبون ليه تاريخ انتهاء [[expiresAt]]. شغّل [[npx vitest]] (بيفضل شغال ويعيد مع كل حفظ). اكتب الاختبار الأول بس ([[rejects an expired coupon]]) وشوفه أحمر، وبعدين أقل كود يخضّره، وبعدين اختبار «قبل الانتهاء بثانية شغال»، وبعدين «كوبون من غير تاريخ مبينتهيش». ممنوع تكتب سطر في [[applyCoupon]] من غير اختبار أحمر بيطلبه. وخلّي الوقت parameter عشان الاختبار ميعتمدش على النهارده.`,
          sol: R`أول اختبار أحمر، والرسالة غالبًا [[expected [Function] to throw an error]] لأن الدالة لسه مبترميش. أقل كود يخضّره: [[if (coupon.expiresAt && now >= coupon.expiresAt) throw new Error('COUPON_EXPIRED')]]، و [[now]] parameter تالت قيمته الافتراضية [[new Date()]]، فالكود اللي بينادي الدالة ماتغيرش والاختبار بيبعت وقت ثابت.

الاختبار التاني («قبل الانتهاء بثانية») غالبًا هيطلع أخضر من أول مرة. ده عادي ومعناه إن الكود اللي فات غطّاه، بس اتأكد إنه فعلًا بيختبر حاجة: غيّر [[>=]] لـ [[>]] مؤقتًا وشوف مين يحمرّ. لو ولا اختبار احمرّ، يبقى الحد نفسه (لحظة الانتهاء بالظبط) مش متغطي، وده اللي الاختبار التاني في الحل بيغطيه.

والترتيب مهم: الانتهاء قبل الحد الأدنى، عشان الكوبون المنتهي يقول «منتهي» حتى لو الطلب صغير. ده قرار بيزنس، والاختبار بقى بيوثّقه. الغلط الشائع إنك تستخدم [[new Date()]] جوه الدالة وتختبر بكوبون [[expiresAt: new Date('2020-01-01')]]، فالاختبار بيعدّي النهارده بس «الكوبون الصالح» في الاختبار هيبقى منتهي يوم ما تاريخه يعدّي.`,
          solCode: R`import { it, expect } from "vitest";

type Coupon = { kind: "percent" | "fixed"; value: number; minOrder?: number; expiresAt?: Date };

export function applyCoupon(subtotal: number, coupon: Coupon, now = new Date()): number {
  if (coupon.expiresAt && now >= coupon.expiresAt) throw new Error("COUPON_EXPIRED");
  if (coupon.minOrder !== undefined && subtotal < coupon.minOrder) throw new Error("MIN_ORDER_NOT_MET");
  const discount = coupon.kind === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
  return Math.max(0, subtotal - discount);
}

const endOfSept = new Date("2026-09-30T21:00:00Z");
const coupon: Coupon = { kind: "fixed", value: 50, expiresAt: endOfSept };

it("accepts the coupon before it expires", () => {
  expect(applyCoupon(200, coupon, new Date("2026-09-30T20:59:59Z"))).toBe(150);
});
it("rejects the coupon at the expiry moment and after", () => {
  expect(() => applyCoupon(200, coupon, endOfSept)).toThrow("COUPON_EXPIRED");
});
it("coupons without expiresAt never expire", () => {
  expect(applyCoupon(200, { kind: "fixed", value: 50 }, new Date("2099-01-01"))).toBe(150);
});`,
          flag: "script",
          deep: {
            why: R`لما تكتب الاختبار الأول، بتضطر تقرر شكل الدالة من ناحية اللي هيستخدمها (الاسم، والـ parameters، وبترجع إيه وبترمي إيه) قبل ما تغرق في التفاصيل. والاختبار اللي شفته أحمر قبل ما يخضر اختبار انت متأكد إنه بيختبر حاجة. أما الاختبار اللي اتكتب بعد الكود وعدّى من أول مرة، ممكن يكون بيعدّي مهما حصل (نسيت [[await]]، أو بتقارن الحاجة بنفسها). وفي الآخر بيطلعلك كود كل سطر فيه وراه اختبار.`,
            how: R`الدورات اللي طلّعت المثال:

١. red: اختبار الـ percent. الدالة مش موجودة، فالملف مش بيشتغل. green: [[return subtotal * 0.9]]. أيوه، hardcoded. ده بيأكد إن الاختبار والتوصيل شغالين.

٢. red: اختبار الـ fixed ([[expected 180 to be 150]]). دلوقتي الكود مضطر يفرّق بين النوعين ويستخدم [[coupon.value]] بجد. green: الـ ternary. refactor: اسم [[discount]] للنتيجة.

٣. red: ٣٠ بكوبون ٥٠ طلّع [[-20]]. green: [[Math.max(0, ...)]].

٤. red: الحد الأدنى ([[expected [Function] to throw an error]]). green: الـ if في الأول.

الفكرة في خطوة ١ اسمها «fake it till you make it»: الاختبار التاني هو اللي بيجبرك تعمم (triangulation). وده بيمنعك تكتب كود لحالات محدش طلبها.

عمليًا: [[npx vitest]] من غير [[run]] بيشتغل في وضع watch، فكل حفظ بيعيد الاختبارات المتأثرة في أقل من ثانية، ودي اللي بتخلي الدورة كل دقيقتين ممكنة. وكتابة الاختبارات نفسها ([[describe]] و [[expect]] و mocks) في تاب «فحص الكود»، درس «vitest».`,
            when: "أحسن حاجة للمنطق اللي ليه قواعد واضحة: الأسعار والخصومات والصلاحيات والتحقق والـ parsing، وأي bug fix (الدرس الجاي). وأقل فايدة في UI لسه بتجرّب شكله، أو لما بتستكشف API جديد ومش عارف هيرجّع إيه: جرّب الأول، وبعدين اكتب الاختبارات، أو ارمي التجربة وابدأ بـ TDD.",
            mistakes: R`تكتب ١٠ اختبارات مرة واحدة وبعدين الكود: دي مش TDD، ده مجرد اختبارات الأول، وبتضيّع الدورة الصغيرة. وتنط الـ refactor لأن «الاختبارات خضرا خلاص»، فالكود بيفضل بحالة الـ green الأولى الوحشة. ومتشوفش الاختبار أحمر، فمش عارف إنه ممكن يفشل أصلًا. وفي الانترفيو لو اتسألت «بتعمل TDD؟»: الإجابة الصادقة أحسن من «دايمًا». قول إنك بتستخدمها للمنطق وللـ bug fixes، واشرح red ثم green ثم refactor بمثال زي ده.`
          },
          teach: R`## الفكرة

المثال هو الشكل النهائي بعد ٤ دورات TDD. هنا هنرجع بالزمن ونعيد الدورات الأربعة فعلًا: كل مرة نضيف اختبار واحد، ونشغّل ونشوف الأحمر برسالته الحقيقية، ونكتب أقل كود يخضّره. اتشغّل بـ Vitest 5.0 على Node 24.19، ويندوز.

---

## ١. الأسماء الأول

| الكلمة | معناها |
|---|---|
| red | اختبار لسلوك مش موجود، وبيفشل |
| green | أقل كود يخلي الاختبار يعدّي |
| refactor | تنضيف والاختبارات خضرا |
| [[describe]] | مجموعة اختبارات تحت اسم واحد |
| [[it("...", () => {...})]] | اختبار واحد، والاسم جملة بتوصف السلوك |
| [[expect(x).toBe(y)]] | [[x]] لازم يساوي [[y]] بالظبط |

ونوع الكوبون:

~~~text coupon.test.ts
type Coupon = { kind: "percent" | "fixed"; value: number; minOrder?: number };
~~~

[[kind]] نسبة أو مبلغ ثابت، و [[value]] القيمة، و [[minOrder?]] حد أدنى اختياري للطلب.

---

## ٢. الدورة ١: النسبة

**red**: اكتب الاختبار بس، والدالة مش موجودة:

~~~text coupon.test.ts
it("percent coupon takes a percentage off", () => {
  expect(applyCoupon(200, { kind: "percent", value: 10 })).toBe(180);
});
~~~

~~~text الناتج: npx vitest run
× percent coupon takes a percentage off
ReferenceError: applyCoupon is not defined
~~~

**green**: أقل كود ممكن، حتى لو «غش»:

~~~text coupon.test.ts
function applyCoupon(subtotal: number, coupon: Coupon): number { return subtotal * 0.9; }
~~~

~~~text الناتج
Tests  1 passed (1)
~~~

أيوه الـ ١٠٪ مكتوبة بإيدنا. ده اسمه «fake it till you make it»: الخطوة دي بتأكد إن الاختبار والتوصيل شغالين، والاختبار الجاي هو اللي هيجبرنا نعمم.

---

## ٣. الدورة ٢: المبلغ الثابت

**red**:

~~~text coupon.test.ts
it("fixed coupon takes a fixed amount off", () => {
  expect(applyCoupon(200, { kind: "fixed", value: 50 })).toBe(150);
});
~~~

~~~text الناتج
× fixed coupon takes a fixed amount off
AssertionError: expected 180 to be 150 // Object.is equality
Tests  1 failed | 1 passed (2)
~~~

الكود المكتوب بإيدنا طلّع ١٨٠ لأي كوبون. دلوقتي مضطرين نفرّق بين النوعين ونستخدم [[coupon.value]] بجد (ده اسمه triangulation: مثالين بيجبروك على الحل العام).

**green** و **refactor**:

~~~text coupon.test.ts
const discount = coupon.kind === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
return subtotal - discount;
~~~

الـ ternary: لو نسبة، [[الإجمالي × النسبة ÷ ١٠٠]]، غير كده المبلغ زي ما هو. والاسم [[discount]] جه في خطوة الـ refactor.

~~~text الناتج
Tests  2 passed (2)
~~~

---

## ٤. الدورة ٣: مينزلش تحت صفر

**red**: كوبون ٥٠ على طلب ٣٠:

~~~text الناتج
× never goes below zero
AssertionError: expected -20 to be +0 // Object.is equality
Tests  1 failed | 2 passed (3)
~~~

([[+0]] هي طريقة Vitest في كتابة الصفر.)

**green**: [[return Math.max(0, subtotal - discount);]]. [[Math.max]] بترجّع الأكبر، فأي رقم سالب يبقى صفر.

---

## ٥. الدورة ٤: الحد الأدنى

**red**:

~~~text coupon.test.ts
it("rejects orders under the minimum", () => {
  expect(() => applyCoupon(99, { kind: "fixed", value: 20, minOrder: 100 })).toThrow("MIN_ORDER_NOT_MET");
});
~~~

لاحظ [[() => applyCoupon(...)]]: بنبعت **دالة** لـ [[expect]] مش النتيجة، عشان Vitest هو اللي ينادي ويمسك الخطأ. و [[toThrow("...")]] بتتأكد إن الرسالة فيها النص ده.

~~~text الناتج
× rejects orders under the minimum
AssertionError: expected [Function] to throw an error
Tests  1 failed | 3 passed (4)
~~~

**green**: سطر في أول الدالة:

~~~text coupon.test.ts
if (coupon.minOrder !== undefined && subtotal < coupon.minOrder) throw new Error("MIN_ORDER_NOT_MET");
~~~

[[!== undefined]] مش [[if (coupon.minOrder)]]، عشان حد أدنى [[0]] ميتعاملش كأنه مش موجود.

~~~text الناتج: npx vitest run --reporter=verbose
 ✓ applyCoupon > percent coupon takes a percentage off
 ✓ applyCoupon > fixed coupon takes a fixed amount off
 ✓ applyCoupon > never goes below zero
 ✓ applyCoupon > rejects orders under the minimum
      Tests  4 passed (4)
~~~

وده بالظبط المثال. كل سطر في الدالة موجود عشان اختبار طلبه.

---

## ٦. حل التمرين: تاريخ الانتهاء

~~~text sol.test.ts
export function applyCoupon(subtotal: number, coupon: Coupon, now = new Date()): number {
  if (coupon.expiresAt && now >= coupon.expiresAt) throw new Error("COUPON_EXPIRED");
~~~

- [[now = new Date()]]: الوقت parameter بقيمة افتراضية. الكود اللي بينادي مش محتاج يتغير، والاختبار بيبعت وقت ثابت فميعتمدش على النهارده.
- [[now >= coupon.expiresAt]]: مقارنة تاريخين بـ [[>=]] بتشتغل لأن JavaScript بيحوّلهم لأرقام (ms من ١٩٧٠).
- السطر ده **قبل** سطر الحد الأدنى: الكوبون المنتهي يقول «منتهي» حتى لو الطلب صغير.
- [["2026-09-30T21:00:00Z"]]: الـ [[Z]] في الآخر معناها UTC. وده نص الليل بتوقيت القاهرة (UTC+3 في الصيف).

~~~text الناتج: npx vitest run --reporter=verbose
 ✓ accepts the coupon before it expires
 ✓ rejects the coupon at the expiry moment and after
 ✓ coupons without expiresAt never expire
      Tests  3 passed (3)
~~~

### الاختبار بيختبر حاجة فعلًا؟

غيّرنا [[>=]] لـ [[>]] عمدًا:

~~~text الناتج
× rejects the coupon at the expiry moment and after
AssertionError: expected [Function] to throw an error
Tests  1 failed | 2 passed (3)
~~~

الاختبار التاني مسك الغلطة، لأنه بيختبر لحظة الانتهاء بالظبط. لو محدش احمرّ، كان الحد ده مش متغطي.

---

## الخلاصة

| الدورة | الأحمر قال | الأخضر زوّد |
|---|---|---|
| ١ | [[applyCoupon is not defined]] | [[return subtotal * 0.9]] |
| ٢ | [[expected 180 to be 150]] | فرق بين النوعين |
| ٣ | [[expected -20 to be +0]] | [[Math.max(0, ...)]] |
| ٤ | [[expected [Function] to throw an error]] | الحد الأدنى |

- اختبار واحد في المرة، وشوفه أحمر قبل ما تكتب الكود.
- أقل كود يخضّره، والاختبار الجاي هو اللي يجبرك تعمم.
- [[npx vitest]] من غير [[run]] بيعيد الاختبارات مع كل حفظ، فالدورة بتاخد دقيقة أو اتنين.`,
          lines: [
            "vitest.",
            "شكل الكوبون: نسبة أو مبلغ، وحد أدنى اختياري.",
            "الدالة بعد ٤ دورات.",
            "الدورة ٤: الطلب أقل من الحد الأدنى؟ ارمي.",
            "الدورة ٢: الخصم نسبة ولا مبلغ ثابت.",
            "الدورة ٣: الإجمالي مينزلش تحت صفر.",
            "قفلة.",
            "الاختبارات بالترتيب اللي اتكتبت بيه.",
            "الدورة ١: أول سلوك.",
            "٢٠٠ بخصم ١٠٪ = ١٨٠.",
            "قفلة.",
            "الدورة ٢: ده اللي أجبر الكود يفرّق بين النوعين.",
            "٢٠٠ ناقص ٥٠.",
            "قفلة.",
            "الدورة ٣: حالة حدّية.",
            "كوبون ٥٠ على طلب ٣٠: صفر، مش سالب.",
            "قفلة.",
            "الدورة ٤: قاعدة بيزنس جديدة.",
            "[[toThrow]] محتاج دالة ([[() =>]]) عشان vitest هو اللي يناديها ويمسك الخطأ.",
            "قفلة.",
            "قفلة."
          ]
        },
        {
          cmd: "regression test",
          title: "كل bug بيتصلّح معاه اختبار يمنعه يرجع",
          desc: R`الـ regression test اختبار بيعيد الـ bug بالظبط، واتكتب قبل التصليح. الترتيب: اكتب الاختبار، وشوفه أحمر (يعني فعلًا مسك الـ bug)، وبعدين صلّح، وشوفه أخضر. واسمه فيه رقم الـ issue، فاللي يقراه بعد سنة يعرف جه منين.

والفكرة إن كل bug اتصلّح يفضل متصلّح: لو حد رجّع نفس الغلطة بعد ٦ شهور وهو بيعمل refactor، الـ CI هيقوله قبل ما يوصل للعميل.`,
          example: R`import { it, expect } from "vitest";

// الـ bug #142: «كوبون FLAT50 مش بيشتغل على طلب 200 بالظبط، والإعلان بيقول من 200»
export function applyFlat50(subtotal: number): number {
  return subtotal >= 200 ? subtotal - 50 : subtotal;
}

it("FLAT50 applies at exactly 200 (bug #142)", () => {
  expect(applyFlat50(200)).toBe(150);
});
it("FLAT50 does not apply under 200", () => {
  expect(applyFlat50(199.99)).toBe(199.99);
});`,
          try: R`خد آخر bug صلّحته في مشروعك (أو اعمل واحد: غيّر [[>=]] لـ [[>]] في المثال). اكتب اختبار بيعيده، وتأكد إنه أحمر على الكود القديم: [[git stash]] للتصليح، شغّل الاختبار، وبعدين [[git stash pop]] وشغّله تاني. واعمل commit فيه الاتنين بعنوان زي [[fix(coupon): FLAT50 applies at 200 (#142)]].`,
          sol: R`على الكود القديم ([[>]]) الاختبار الأول يقع بـ [[expected 200 to be 150]]، وبعد التصليح الاتنين خضر. الاختبار التاني مهم زي الأول: بيثبّت الحد من الناحية التانية، عشان محدش «يصلّح» الـ bug بإنه يشيل الشرط خالص.

لو الاختبار بتاعك كان أخضر على الكود القديم، يبقى مش بيعيد الـ bug، ولازم تغيّره. وده بالظبط سبب إنك تشوفه أحمر الأول. ولو الـ bug كان في مكان صعب يتختبر (الدالة جواها داتابيز أو وقت)، أول خطوة إنك تطلّع الحتة دي لدالة تتختبر (دروس «pure functions» و «dependency injection»).

والـ commit الواحد اللي فيه الاختبار والتصليح بيخلي أي حد يعمل revert للتصليح يلاقي الاختبار بيقع قدامه.`,
          flag: "script",
          deep: {
            why: R`الـ bugs مش بتتوزع بالعدل: الأماكن اللي فيها bug مرة غالبًا فيها منطق صعب أو حدود ملخبطة، فبترجع تبوظ تاني. والـ bug اللي رجع بعد ما اتقفل أسوأ من الأول، لأن العميل بيفقد الثقة، والفريق بيدوّر على حاجة كانوا فاكرينها اتحلت. والاختبار بيحوّل التصليح من «افتكروا متعملوش كده تاني» لحاجة الـ CI بيفرضها.`,
            how: R`الخطوات:

١. اعيد الـ bug يدويًا، وافهم المدخل بالظبط اللي بيعمله (هنا ٢٠٠ بالظبط).

٢. اكتب الاختبار بأصغر مدخل بيعيده، والاسم فيه الـ issue: [[(bug #142)]].

٣. شغّله وشوفه أحمر. الرسالة لازم تبقى نفس المشكلة اللي العميل شافها (١٥٠ متوقع، ٢٠٠ طلع)، مش خطأ تاني زي import غلط.

٤. صلّح أقل حاجة، وشوفه أخضر، وشغّل كل الاختبارات عشان التصليح ميكسرش حاجة تانية.

٥. اسأل: فيه حالات شبهها؟ ٢٠٠ بالظبط بتقول إن الحدود عمومًا ممكن تكون غلط، فبص على باقي الحدود في نفس الملف (الشحن المجاني من ٥٠٠؟).

ومستوى الاختبار يبقى على قد الـ bug: bug في حسبة يبقى unit test. bug في شكل الـ response يبقى integration test على الـ API. bug إن الزرار مبيظهرش على الموبايل يبقى e2e (تاب «فحص الكود»). والدرس الجاي بيشرح إزاي تختار.`,
            when: "كل bug fix، من غير استثناء تقريبًا. الاستثناء الوحيد اللي ممكن تقبله: bug في config أو نص، والتصليح نفسه أوضح من أي اختبار. وحتى دي، فكّر: ينفع lint rule أو فحص في CI يمسكها؟",
            mistakes: R`تكتب الاختبار بعد التصليح ومتشغّلوش على القديم، فمش عارف إذا كان بيمسك الـ bug أصلًا. وتسمّيه [[test 142]] أو [[fix works]]: الاسم لازم يقول السلوك الصح، والرقم معلومة زيادة. وتختبر الحالة اللي حصلت بس (٢٠٠) وتنسى الناحية التانية (١٩٩.٩٩). وفي الانترفيو لو اتسألت «بتعمل إيه لما تصلّح bug؟»: اعيده، واكتب اختبار أحمر، وصلّح، وتأكد إن الاختبار أخضر والباقي سليم، وشوف لو فيه حالات شبهه.`
          },
          teach: R`## الفكرة

العميل قال إن كوبون FLAT50 مش بيشتغل على طلب ٢٠٠ بالظبط. المثال هو التصليح ومعاه اختبارين: واحد بيعيد الـ bug بالظبط، وواحد بيثبّت الحد من الناحية التانية. هنفك الكود، وبعدين نثبت إن الاختبار فعلًا بيمسك الـ bug: نشغّله على الكود القديم (أحمر) وعلى التصليح (أخضر). اتشغّل بـ Vitest 5.0 و Git في repo تجريبي على ويندوز (Node 24.19).

---

## ١. الدالة بعد التصليح

~~~text flat50.test.ts
export function applyFlat50(subtotal: number): number {
  return subtotal >= 200 ? subtotal - 50 : subtotal;
}
~~~

- [[شرط ? قيمة : قيمة]]: ternary، يعني if صغيرة بترجّع قيمة.
- [[>= 200]]: «٢٠٠ أو أكتر». الكود القديم كان [[> 200]] («أكتر من ٢٠٠»)، فـ ٢٠٠ بالظبط مكانتش بتاخد خصم، والإعلان بيقول «من ٢٠٠». الـ bug كله حرف واحد.

---

## ٢. الاختبارين

~~~text flat50.test.ts
it("FLAT50 applies at exactly 200 (bug #142)", () => {
  expect(applyFlat50(200)).toBe(150);
});
it("FLAT50 does not apply under 200", () => {
  expect(applyFlat50(199.99)).toBe(199.99);
});
~~~

- الاسم الأول بيقول **السلوك الصح** ورقم الـ issue ([[#142]])، فاللي يقراه بعد سنة يعرف جه منين.
- [[200]]: أصغر مدخل بيعيد الـ bug، الحد بالظبط.
- الاختبار التاني بيثبّت الناحية التانية: أقل من ٢٠٠ بقرش مفيش خصم. من غيره، حد ممكن «يصلّح» الـ bug بإنه يشيل الشرط خالص، والاختبار الأول هيفضل أخضر.

---

## ٣. نثبت إن الاختبار بيمسك الـ bug

في repo تجريبي: commit فيه الكود القديم ([[> 200]])، وبعدين التصليح في الـ working tree من غير commit.

~~~text الناتج: npx vitest run (بالتصليح)
 ✓ FLAT50 applies at exactly 200 (bug #142)
 ✓ FLAT50 does not apply under 200
      Tests  2 passed (2)
~~~

[[git stash]] بيشيل التعديلات اللي لسه متعملهاش commit ويحفظها على جنب، فالملف يرجع للكود القديم:

~~~bash
git stash
npx vitest run
~~~

~~~text الناتج
 × FLAT50 applies at exactly 200 (bug #142)
 ✓ FLAT50 does not apply under 200
AssertionError: expected 200 to be 150 // Object.is equality
      Tests  1 failed | 1 passed (2)
~~~

الرسالة هي نفس اللي العميل شافه: متوقع ١٥٠ وطلع ٢٠٠. ده اللي بيأكد إن الاختبار بيعيد الـ bug ده بالذات، مش خطأ تاني زي import غلط. وبعدين:

~~~bash
git stash pop
~~~

[[pop]] بيرجّع التعديلات اللي اتحفظت، والاختبارات ترجع خضرا.

---

## ٤. الـ commit

~~~bash
git commit -am "fix(coupon): FLAT50 applies at 200 (#142)"
~~~

- [[-a]]: ضيف كل الملفات المتتبعة اللي اتغيرت. و [[-m]]: الرسالة.
- [[fix(coupon):]]: نوع التغيير ومكانه (Conventional Commits، تاب Git).
- التصليح والاختبار في commit واحد: لو حد عمل revert للتصليح بعدين، الاختبار هيقع قدامه في الـ CI.

---

## الخلاصة

| الخطوة | ليه |
|---|---|
| اكتب الاختبار قبل التصليح | عشان يسجّل الـ bug مش التصليح |
| شوفه أحمر على الكود القديم | لو أخضر، يبقى مش بيعيد الـ bug |
| صلّح وشوفه أخضر | وشغّل كل الاختبارات |
| اختبار للحد من الناحية التانية | يمنع «تصليح» بيشيل الشرط |
| commit واحد فيه الاتنين | الـ revert يتمسك |

- كل bug اتصلّح يفضل متصلّح، لأن الـ CI بيشغّل اختباره على كل PR.
- مستوى الاختبار على قد الـ bug: حسبة يبقى unit، شكل الـ response يبقى integration، UI يبقى e2e.`,
          lines: [
            "vitest.",
            "الدالة بعد التصليح: [[>=]] بدل [[>]].",
            "٢٠٠ أو أكتر؟ اخصم ٥٠.",
            "قفلة.",
            "الـ regression test: الاسم بيقول السلوك الصح، ورقم الـ issue.",
            "٢٠٠ بالظبط لازم تبقى ١٥٠. على الكود القديم كانت بتطلع ٢٠٠.",
            "قفلة.",
            "الحد من الناحية التانية، عشان التصليح ميعدّيش الشرط خالص.",
            "أقل من ٢٠٠ بقرش: مفيش خصم.",
            "قفلة."
          ]
        },
        {
          cmd: "اختبر السلوك",
          title: "اختبار بيقع لما تغيّر الكود مع إن مفيش حاجة باظت",
          desc: R`الاختبار الكويس بيقع لما السلوك يبوظ، ومبيقعش لما تغيّر التفاصيل. عشان كده بيختبر اللي حد من برا شايفه: الـ return، والخطأ اللي اترمى، واللي اتبعت برا (إيميل أو request أو صف في الداتابيز). ومش بيختبر الخانات الـ private، ولا إن دالة داخلية اتنادت، ولا ترتيب الخطوات جوه.

والـ mocks نفس القاعدة: mock للحدود (الإيميل، والدفع، والـ API الخارجي)، مش للدوال بتاعتك. ولما تعمل mock، اتأكد من اللي راح للحد ده (اتبعت لمين وفيه إيه)، مش من إن حاجة جوه اتنادت.`,
          example: R`import { it, expect, vi } from "vitest";

class Cart {
  private lines = new Map<string, { price: number; qty: number }>();
  add(sku: string, price: number) {
    const qty = (this.lines.get(sku)?.qty ?? 0) + 1;
    this.lines.set(sku, { price, qty });
  }
  total() {
    return [...this.lines.values()].reduce((sum, l) => sum + l.price * l.qty, 0);
  }
}
async function checkout(cart: Cart, email: string, send: (to: string, text: string) => Promise<void>) {
  await send(email, $__btYour total is $__{cart.total()} EGP$__bt);
}

// هش: expect((cart as any).lines.length).toBe(2)
// كان بيعدّي لما lines كانت array، ووقع لما بقت Map، مع إن السلوك مااتغيرش

it("adding the same item twice doubles the total", () => {
  const cart = new Cart();
  cart.add("book", 100);
  cart.add("book", 100);
  expect(cart.total()).toBe(200);
});

it("emails the total on checkout", async () => {
  const cart = new Cart();
  cart.add("book", 100);
  const send = vi.fn(async () => {});
  await checkout(cart, "you@example.com", send);
  expect(send).toHaveBeenCalledWith("you@example.com", "Your total is 100 EGP");
});`,
          try: R`افتح اختبارات مشروعك ودوّر على ٣ علامات: [[as any]] أو أقواس زي [[obj['secret'].size]] عشان توصل لحاجة private، و [[vi.spyOn]] على method من نفس الـ class اللي بتختبرها، و [[toHaveBeenCalledTimes]] على دالة داخلية. لكل واحد اكتب: السلوك اللي المستخدم شايفه هنا إيه؟ وأعد كتابة واحد بحيث يختبره. وبعدين اعمل refactor صغير جوه الكود (غيّر array لـ Map مثلًا) وشوف الاختبار الجديد لسه أخضر.`,
          sol: R`اللي هتلاقيه غالبًا اختبار زي [[expect(service['cache'].size).toBe(1)]] أو [[expect(taxSpy).toHaveBeenCalled()]]. السؤال لكل واحد: «ليه ده مهم للي بيستخدم الكود؟». الـ cache مهم لأن النداء التاني ميروحش للـ API تاني، فالاختبار الصح: نادِ مرتين، واتأكد إن الـ fetch الـ mock (الحد) اتنادى مرة واحدة. و [[calculateTax]] مهمة لأن الإجمالي فيه ضريبة، فالاختبار الصح: [[expect(total).toBe(114)]].

بعد الـ refactor الجوّاني، الاختبار الجديد لازم يفضل أخضر من غير ما تلمسه. لو احتجت تعدّله، يبقى لسه بيعرف تفاصيل. والعكس برضه: اكسر السلوك عمدًا (اشيل الضريبة) وتأكد إنه احمرّ.

الغلط اللي بيحصل في الاتجاه التاني: تبطّل تستخدم mocks خالص وتبعت إيميلات حقيقية من الاختبارات. الـ mock للحدود صح ومطلوب، و [[toHaveBeenCalledWith]] على الـ mailer بيختبر سلوك فعلًا: «العميل وصله إيميل فيه الإجمالي».`,
          flag: "script",
          deep: {
            why: R`الاختبارات المفروض تخليك تغيّر الكود بثقة. الاختبار اللي بيعرف التفاصيل بيعمل العكس: كل refactor بيحمّر ٢٠ اختبار مع إن مفيش حاجة باظت، فالفريق بيتعلم يعدّل الاختبارات أوتوماتيك لحد ما تخضر، ويوم ما يبقى فيه bug حقيقي بيعدّلوه برضه. ده أسوأ من إن مفيش اختبارات، لأنه بيدّيك ثقة مزيفة وبيبطّأك.`,
            how: R`اسأل: «لو حد بيستخدم الـ module ده من برا، إيه اللي يفرق معاه؟». دي الحاجات اللي بتختبرها:

الـ return أو الخطأ اللي اترمى، زي [[cart.total()]].

الـ state اللي باينة من برا عن طريق الـ API العام، مش عن طريق خانات private.

الـ side effects عند الحدود: الإيميل اتبعت لمين وفيه إيه، والـ request راح لأنهي URL، والصف اتكتب في الداتابيز. هنا الـ mock ([[vi.fn()]]) مكانه، و [[toHaveBeenCalledWith]] بيتأكد من اللي عدّى الحد.

وفي React نفس الفكرة بالظبط: Testing Library بتخليك تدوّر بالنص والـ role ([[getByRole('button', { name: 'Apply' })]]) زي المستخدم، مش بالـ state ولا بأسماء الـ components (تاب React، في الاختبارات).

والـ snapshots اللي بتسجّل HTML كامل من التفاصيل برضه: أي تغيير في class بيحمّرها. استخدمها لمخرج صغير مستقر، مش كبديل عن assertions.`,
            when: "مع كل اختبار بتكتبه. وأهم ما يكون لما بتكتب اختبارات لكود هيتعمله refactor قريب، زي درس «refactor بأمان»: هناك الاختبار لازم يعدّي من غير تعديل.",
            mistakes: R`تعمل mock لكل dependency حتى الدوال الـ pure بتاعتك، فالاختبار بيختبر إن الـ mocks بتكلم بعض. وتعمل [[export]] لدالة داخلية أو تخلي خانة public «عشان الاختبار». و ١٠ assertions على كل خطوة جوه بدل assertion واحد على النتيجة. وفي الانترفيو، سؤال «إيه الفرق بين mock و stub و fake؟» بيتسأل كتير: الـ stub بيرجّع قيمة ثابتة، والـ fake implementation حقيقي بس بسيط (الـ repo في الذاكرة)، والـ mock بيسجّل النداءات عشان تتأكد منها. والإجابة الأقوى إنك تزوّد: «وبستخدم الـ mock عند الحدود بس».`
          },
          teach: R`## الفكرة

المثال فيه كارت جواه [[Map]] (كانت array واتغيرت في refactor)، ودالة checkout بتبعت إيميل. واختبارين: واحد بيختبر الإجمالي (سلوك)، وواحد بيختبر الإيميل اللي خرج (حد). هنفك الكود، وبعدين نشغّل الاختبار «الهش» المتعلّق في المثال ونشوفه بيقع مع إن مفيش حاجة باظت. اتشغّل بـ Vitest 5.0 على Node 24.19، ويندوز.

---

## ١. الكارت

~~~text cart.test.ts
class Cart {
  private lines = new Map<string, { price: number; qty: number }>();
  add(sku: string, price: number) {
    const qty = (this.lines.get(sku)?.qty ?? 0) + 1;
    this.lines.set(sku, { price, qty });
  }
  total() {
    return [...this.lines.values()].reduce((sum, l) => sum + l.price * l.qty, 0);
  }
}
~~~

- [[private lines]]: [[private]] معناها محدش برّه الـ class المفروض يلمسها. دي تفاصيل.
- [[new Map<string, {...}>()]]: [[Map]] جدول مفتاح وقيمة. المفتاح [[sku]] (كود المنتج، Stock Keeping Unit)، والقيمة السعر والكمية.
- [[this.lines.get(sku)?.qty ?? 0]]: هات السطر بتاع المنتج، و [[?.]] لو مش موجود ترجّع [[undefined]] من غير ما تقع، و [[?? 0]] تخليها صفر. وبعدين [[+ 1]].
- [[[...this.lines.values()]]]: [[values()]] بترجّع القيم، والـ spread بيحوّلهم array عشان نقدر نعمل [[reduce]].

---

## ٢. الـ checkout: الحد

~~~text cart.test.ts
async function checkout(cart: Cart, email: string, send: (to: string, text: string) => Promise<void>) {
  await send(email, $__btYour total is $__{cart.total()} EGP$__bt);
}
~~~

[[send]] جاية من برّه (dependency injection). ده **الحد**: المكان اللي الكود بتاعنا بيكلّم العالم منه (الإيميل). هنا بس الـ mock له لازمة.

---

## ٣. الاختبار الهش

~~~text المتعلّق في المثال
expect((cart as any).lines.length).toBe(2)
~~~

- [[cart as any]]: بيقفل فحص TypeScript عشان يوصل للخانة الـ private.
- بيعدّ السطور بـ [[.length]]. ده كان شغال لما [[lines]] كانت array:

~~~text الناتج: نسخة الـ array
Tests  1 passed (1)
~~~

وبعد ما بقت [[Map]] (والسلوك هو هو):

~~~text الناتج: نسخة الـ Map
× brittle: peeks at private lines
AssertionError: expected undefined to be 2 // Object.is equality
~~~

[[Map]] مفيهاش [[length]] (فيها [[size]])، فطلع [[undefined]]. الاختبار وقع، والكارت لسه بيحسب صح. ده اختبار بيوقّف أي refactor من غير ما يحمي أي حاجة.

---

## ٤. اختبار السلوك

~~~text cart.test.ts
it("adding the same item twice doubles the total", () => {
  const cart = new Cart();
  cart.add("book", 100);
  cart.add("book", 100);
  expect(cart.total()).toBe(200);
});
~~~

بيستخدم الـ API العام بس ([[add]] و [[total]])، زي ما أي كود تاني بيستخدم الكارت. والاسم جملة بيفهمها أي حد في الفريق. عدّى مع الـ array ومع الـ Map من غير ما يتعدّل.

---

## ٥. اختبار الحد بـ mock

~~~text cart.test.ts
const send = vi.fn(async () => {});
await checkout(cart, "you@example.com", send);
expect(send).toHaveBeenCalledWith("you@example.com", "Your total is 100 EGP");
~~~

- [[vi.fn(...)]]: بيعمل دالة مزيفة (mock) بتسجّل كل نداء ليها وبالـ arguments اللي جت.
- [[toHaveBeenCalledWith(...)]]: الدالة اتنادت بالقيم دي بالظبط. ده بيختبر اللي **عدّى الحد**: الإيميل راح لمين وفيه إيه.

~~~text الناتج: npx vitest run --reporter=verbose
 ✓ beh/cart.test.ts > adding the same item twice doubles the total 3ms
 ✓ beh/cart.test.ts > emails the total on checkout 2ms
      Tests  2 passed (2)
~~~

ولو الرسالة اتغيرت (جرّبنا نتوقع [[USD]])، Vitest بيوريك الفرق بالظبط:

~~~text الناتج
AssertionError: expected "vi.fn()" to be called with arguments: [ 'you@example.com', …(1) ]
Received:
  1st vi.fn() call:
  [
    "you@example.com",
-   "Your total is 100 USD",
+   "Your total is 100 EGP",
  ]
Number of calls: 1
~~~

[[-]] المتوقع، و [[+]] اللي حصل فعلًا.

---

## الخلاصة

| اختبر | متختبرش |
|---|---|
| الـ return ([[cart.total()]]) | الخانات الـ private ([[lines]]) |
| الخطأ اللي اترمى | إن دالة داخلية اتنادت |
| اللي عدّى الحد (الإيميل، الـ request) | ترتيب الخطوات جوه |

- الاختبار الكويس بيقع لما السلوك يبوظ، ومبيقعش لما التفاصيل تتغير.
- mock للحدود بس (إيميل، دفع، API خارجي)، واتأكد من اللي راح له.
- [[as any]] في اختبار عشان توصل لحاجة private علامة إن الاختبار بيعرف تفاصيل.`,
          lines: [
            "vitest، و [[vi]] للـ mock.",
            "الكارت.",
            "التفاصيل الداخلية: Map. كانت array، واتغيرت في refactor.",
            "إضافة صنف.",
            "لو موجود زوّد الكمية، لو لأ ابدأ من ١.",
            "احفظ.",
            "قفلة.",
            "الإجمالي: ده السلوك اللي حد من برا شايفه.",
            "اجمع السعر في الكمية.",
            "قفلة.",
            "قفلة الـ class.",
            "الـ checkout بيستلم دالة الإرسال (الحد) من برا.",
            "بيبعت الإجمالي للعميل.",
            "قفلة.",
            "اختبار سلوك: الاسم نفسه جملة بيفهمها أي حد في الفريق.",
            "كارت جديد.",
            "نفس الكتاب...",
            "...مرتين.",
            "بنختبر الإجمالي، مش شكل الـ Map. الاختبار ده عدّى قبل الـ refactor وبعده من غير تعديل.",
            "قفلة.",
            "اختبار الحد: الإيميل.",
            "كارت.",
            "صنف واحد.",
            "mock للإرسال بس، مش لحاجة جوه الكارت.",
            "نفّذ.",
            "اتأكد من اللي عدّى الحد: لمين، وفيه إيه بالظبط.",
            "قفلة."
          ]
        },
        {
          cmd: "واجهة من غير شاشة",
          title: R`تختبر السحب والضغط من غير متصفح ولا ماوس`,
          pre: [{ to: "sweng/اختبر السلوك", why: R`تختبر اللي بيطلع، مش الخطوات اللي جوه` }, { to: "js/addEventListener", why: R`يعني إيه حدث ماوس، ومين بيسمعه` }, { to: "node/node --test", why: R`بيشغّل ملفات الاختبار` }],
          learn: R`تفصل قرار الواجهة («الحركة دي معناها إيه؟») عن الرسم والحفظ، وتختبر ضغطة وسحبة و Escape بقايمة أحداث، وتعرف إيه اللي النوع ده من الاختبار مش هيشوفه.`,
          out: R`٦ اختبارات لقايمة بتتسحب في أقل من ربع ثانية، وواحد منهم مسك زرار جديد نسي وضع الاختيار.`,
          desc: R`قايمة أغاني: ضغطة تشغّل، وسحبة ترتّب، و Escape ترجّع كل حاجة مكانها. إزاي تختبر ده في CI من غير شاشة؟ أو والمتصفح مستخبي ورا شبابيك تانية وبيبطّأ الرسم؟

الحل مش أداة أقوى بتحرّك الماوس. الحل إن **القرار** يبقى دالة عادية: يدخلها حدث، ويطلع منها «الحالة الجديدة، والمطلوب يتعمل».`,
          example: R`const [next, actions] = handle(state, { type: "up", y: 60 });
for (const a of actions) doIt[a.do](a);`,
          lines: [
            R`الدالة بتاخد الحالة والحدث، وترجّع حالة جديدة وقايمة أوامر. مبترسمش، ومبتشغّلش، ومبتحفظش.`,
            R`التنفيذ في مكان واحد برّه الدالة. وفي الاختبار مبننفّذش حاجة: بنقرا القايمة وبس.`,
          ],
          try: R`افتح أكبر event handler في مشروعك، وعلّم السطور اللي بتقرّر والسطور اللي بتنفّذ (حفظ، رسم، طلب). لو ملخبطين في بعض، ده اللي مانعك تختبره.`,
          flag: "script",
          deep: {
            why: R`اختبار بيحرّك ماوس حقيقي محتاج شاشة، ومحدش يلمس الجهاز، وشباك في الوش. نافذة متغطية ممكن مترسمش بانتظام، فالضغطة توصل مرة ومرة لأ. ساعتها **الفشل مش دليل على عيب، والنجاح مش دليل على سلامة**.`,
            how: R`اسم الشكل ده «قلب بيقرّر وقشرة بتنفّذ» (functional core, imperative shell). القلب دوال نتيجتها من مدخلاتها بس، فاختبارها سهل. والقشرة رفيعة: بتترجم حدث المتصفح لكائن صغير، وتنفّذ اللي اتطلب.

الأوامر بيانات ([[{ do: "play", id: "b" }]]) مش نداء دالة، فتقدر تقارنها بـ [[deepEqual]]. ولو الأمر كان نداء دالة، كنت هتحتاج دالة وهمية لكل حاجة الواجهة بتعملها، وتسأل كل واحدة «اتنادى عليكي؟».`,
            when: R`أي تفاعل فيه حالات: سحب، رسم، اختصارات، wizard بخطوات، لعبة. فورم فيه خانتين وزرار مش محتاج ده.`,
            mistakes: R`تبعت «ارفع» من غير «اضغط» قبلها وتقول الاختبار عدّى. القلب يقرا [[Date.now()]] أو الـ DOM من جواه. القشرة تكبر وتاخد قرارات. وتشيل كل اختبارات المتصفح: القشرة نفسها لسه محتاجة واحد.`
          },
          teach: R`## القايمة

جرّبها: دوس على أغنية، واسحب واحدة مكان التانية، وفعّل «اختار كذا أغنية» ودوس تاني.

~~~view 270 قايمة التشغيل
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>قايمة التشغيل</title>
<style>
  body { font: 16px/40px system-ui; margin: 16px; }
  ul { list-style: none; margin: 0; padding: 0; width: 300px; touch-action: none; user-select: none; cursor: grab; }
  li { height: 40px; box-sizing: border-box; padding: 0 12px; border-bottom: 1px solid #cbd5e1; }
  li.held { background: #fef3c7; } li.picked { background: #ccfbf1; }
</style>
</head>
<body>
<ul aria-label="الأغاني"></ul>
<label><input type="checkbox"> اختار كذا أغنية</label>
<p role="status">دوس على أغنية، أو اسحبها</p>
<script type="module">
  const ROW = 40;
  const SHAKE = 5;   // pixels: a hand that moves less than this meant to click

  const start = (songs) => ({ songs, selecting: false, selected: [], press: null });
  const boxOf = (state, id) => ({ x: 0, y: state.songs.findIndex((s) => s.id === id) * ROW, w: 300, h: ROW });

  const rowAt = (state, y) => Math.min(state.songs.length - 1, Math.max(0, Math.floor(y / ROW)));

  // one event in, a new state and a list of things to do out. Nothing is played or saved here
  function handle(state, e) {
    if (e.type === "down") {
      if (e.y < 0 || e.y >= state.songs.length * ROW) return [state, []];
      return [{ ...state, press: { id: state.songs[rowAt(state, e.y)].id, y: e.y, moved: false, before: state.songs } }, []];
    }
    if (!state.press) return [state, []];
    const { press } = state;
    if (e.type === "cancel") return [{ ...state, songs: press.before, press: null }, []];
    if (e.type === "move") {
      if (!press.moved && Math.abs(e.y - press.y) < SHAKE) return [state, []];
      const song = state.songs.find((s) => s.id === press.id);
      const songs = state.songs.filter((s) => s !== song).toSpliced(rowAt(state, e.y), 0, song);
      return [{ ...state, songs, press: { ...press, moved: true } }, []];
    }
    const calm = { ...state, press: null };
    if (press.moved) return [calm, [{ do: "save-order", ids: calm.songs.map((s) => s.id) }]];
    return pressSong(calm, press.id);
  }

  function pressSong(state, id) {
    if (!state.selecting) return [state, [{ do: "play", id }]];
    const selected = state.selected.includes(id) ? state.selected.filter((s) => s !== id) : [...state.selected, id];
    return [{ ...state, selected }, []];
  }

  const list = document.querySelector("ul"), status = document.querySelector("[role=status]");
  let state = start([{ id: "a", name: "نسمة بحري" }, { id: "b", name: "سنبلة" }, { id: "c", name: "مركب ورق" }]);

  const doIt = {   // the only place where things really happen
    "play": ({ id }) => { status.textContent = "شغال: " + state.songs.find((s) => s.id === id).name; },
    "save-order": ({ ids }) => { status.textContent = "اتحفظ الترتيب: " + ids.join(" "); },
  };
  function draw() {
    list.replaceChildren(...state.songs.map((s) => Object.assign(document.createElement("li"), {
      textContent: s.name, className: s.id === state.press?.id ? "held" : state.selected.includes(s.id) ? "picked" : "",
    })));
  }
  function send(type, e) {
    if (e && (!e.isPrimary || e.button > 0)) return;   // the first finger, and the left button
    const [next, actions] = handle(state, { type, y: e ? e.clientY - list.getBoundingClientRect().top : 0 });
    if (next !== state) { state = next; draw(); }   // same object: nothing changed, nothing to draw
    for (const a of actions) doIt[a.do](a);
  }
  list.onpointerdown = (e) => { list.setPointerCapture(e.pointerId); send("down", e); };
  list.onpointermove = (e) => send("move", e);
  list.onpointerup = (e) => send("up", e);
  list.onpointercancel = () => send("cancel");
  onkeydown = (e) => { if (e.key === "Escape") send("cancel"); };
  document.querySelector("input").onchange = (e) => { state = { ...state, selecting: e.target.checked, selected: [] }; draw(); };
  draw();
</script>
</body>
</html>
~~~

نفس الضغطة ليها ٣ معاني: تشغيل، أو أول سحبة، أو اختيار. اللي بيفرّق هو **اللي حصل قبلها**. ده القرار اللي عايزين نختبره.

## القلب: حدث داخل، وأوامر طالعة

~~~js playlist.mjs
export const ROW = 40;
const SHAKE = 5;   // pixels: a hand that moves less than this meant to click

export const start = (songs) => ({ songs, selecting: false, selected: [], press: null });
export const boxOf = (state, id) => ({ x: 0, y: state.songs.findIndex((s) => s.id === id) * ROW, w: 300, h: ROW });

const rowAt = (state, y) => Math.min(state.songs.length - 1, Math.max(0, Math.floor(y / ROW)));

// one event in, a new state and a list of things to do out. Nothing is played or saved here
export function handle(state, e) {
  if (e.type === "down") {
    if (e.y < 0 || e.y >= state.songs.length * ROW) return [state, []];
    return [{ ...state, press: { id: state.songs[rowAt(state, e.y)].id, y: e.y, moved: false, before: state.songs } }, []];
  }
  if (!state.press) return [state, []];
  const { press } = state;
  if (e.type === "cancel") return [{ ...state, songs: press.before, press: null }, []];
  if (e.type === "move") {
    if (!press.moved && Math.abs(e.y - press.y) < SHAKE) return [state, []];
    const song = state.songs.find((s) => s.id === press.id);
    const songs = state.songs.filter((s) => s !== song).toSpliced(rowAt(state, e.y), 0, song);
    return [{ ...state, songs, press: { ...press, moved: true } }, []];
  }
  const calm = { ...state, press: null };
  if (press.moved) return [calm, [{ do: "save-order", ids: calm.songs.map((s) => s.id) }]];
  return pressSong(calm, press.id);
}

function pressSong(state, id) {
  if (!state.selecting) return [state, [{ do: "play", id }]];
  const selected = state.selected.includes(id) ? state.selected.filter((s) => s !== id) : [...state.selected, id];
  return [{ ...state, selected }, []];
}
~~~

اقراه بالترتيب ده:

- **الحالة** كائن واحد: الأغاني، ووضع الاختيار، و [[press]] (الضغطة اللي لسه مترفعتش، أو [[null]]).
- [[down]]: بنسجّل الضغطة على مين وفين، وبنحتفظ بالترتيب القديم في [[before]] عشان Escape.
- [[move]]: أقل من ٥ بيكسل من مكان الضغطة تبقى رعشة إيد مش سحب. وبعد كده الأغنية بتتنقل لمكان المؤشر.
- [[up]]: لو كان فيه سحب نطلب حفظ الترتيب، ولو لأ نروح لـ [[pressSong]].
- [[cancel]]: الترتيب القديم يرجع، ومفيش أي طلب.

[[toSpliced(مكان, 0, أغنية)]] بترجّع نسخة جديدة فيها الأغنية في مكانها، من غير ما تلمس القديمة. وده مهم: [[before]] ماسكة القايمة القديمة، ولو عدّلناها مش هنعرف نرجع.

---

## القشرة: بتترجم وبتنفّذ

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>قايمة التشغيل</title>
<style>
  body { font: 16px/40px system-ui; margin: 16px; }
  ul { list-style: none; margin: 0; padding: 0; width: 300px; touch-action: none; user-select: none; cursor: grab; }
  li { height: 40px; box-sizing: border-box; padding: 0 12px; border-bottom: 1px solid #cbd5e1; }
  li.held { background: #fef3c7; } li.picked { background: #ccfbf1; }
</style>
</head>
<body>
<ul aria-label="الأغاني"></ul>
<label><input type="checkbox"> اختار كذا أغنية</label>
<p role="status">دوس على أغنية، أو اسحبها</p>
<script type="module">
  import { start, handle } from "./playlist.mjs";

  const list = document.querySelector("ul"), status = document.querySelector("[role=status]");
  let state = start([{ id: "a", name: "نسمة بحري" }, { id: "b", name: "سنبلة" }, { id: "c", name: "مركب ورق" }]);

  const doIt = {   // the only place where things really happen
    "play": ({ id }) => { status.textContent = "شغال: " + state.songs.find((s) => s.id === id).name; },
    "save-order": ({ ids }) => { status.textContent = "اتحفظ الترتيب: " + ids.join(" "); },
  };
  function draw() {
    list.replaceChildren(...state.songs.map((s) => Object.assign(document.createElement("li"), {
      textContent: s.name, className: s.id === state.press?.id ? "held" : state.selected.includes(s.id) ? "picked" : "",
    })));
  }
  function send(type, e) {
    if (e && (!e.isPrimary || e.button > 0)) return;   // the first finger, and the left button
    const [next, actions] = handle(state, { type, y: e ? e.clientY - list.getBoundingClientRect().top : 0 });
    if (next !== state) { state = next; draw(); }   // same object: nothing changed, nothing to draw
    for (const a of actions) doIt[a.do](a);
  }
  list.onpointerdown = (e) => { list.setPointerCapture(e.pointerId); send("down", e); };
  list.onpointermove = (e) => send("move", e);
  list.onpointerup = (e) => send("up", e);
  list.onpointercancel = () => send("cancel");
  onkeydown = (e) => { if (e.key === "Escape") send("cancel"); };
  document.querySelector("input").onchange = (e) => { state = { ...state, selecting: e.target.checked, selected: [] }; draw(); };
  draw();
</script>
</body>
</html>
~~~

كل اللي فيها ٣ حاجات: تحويل مكان الماوس لـ [[y]] جوه القايمة، ورسم الحالة، و [[doIt]] اللي بتنفّذ. مفيهاش ولا [[if]] عن معنى الضغطة.

[[isPrimary]] و [[button]] سطر حراسة، ومش قرار: صباع تاني أو زرار الماوس اليمين ميوصلوش للقلب أصلًا. من غيره جرّبنا حاجتين غلط: كليك يمين شغّل أغنية، وصباع تاني لمس القايمة في نص السحبة فمسح [[before]] الأصلية، و Escape مرجّعتش حاجة. والـ ٦ اختبارات مش هتشوف ده، لأنه بيحصل قبل [[handle]].

[[setPointerCapture]] بتخلّي [[pointermove]] و [[pointerup]] يوصلوا للقايمة حتى لو المؤشر خرج برّاها. و [[if (next !== state)]] بترسم بس لما حاجة تتغيّر.

---

## الاختبار: إيد من بيانات

~~~js playlist.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { start, handle, boxOf } from "./playlist.mjs";

const songs = [{ id: "a", name: "نسمة بحري" }, { id: "b", name: "سنبلة" }, { id: "c", name: "مركب ورق" }];
const middle = (state, id) => { const b = boxOf(state, id); return b.y + b.h / 2; };

// plays the events one after the other, the way a hand does, and collects everything the UI asked for
function drive(state, events) {
  const asked = [];
  for (const e of events) {
    const [next, actions] = handle(state, e);
    state = next;
    asked.push(...actions);
  }
  return { state, asked };
}
const click = (y) => [{ type: "move", y }, { type: "down", y }, { type: "up", y }];
const drag = (from, to) => [{ type: "move", y: from }, { type: "down", y: from }, { type: "move", y: (from + to) / 2 }, { type: "move", y: to }, { type: "up", y: to }];

test("a click plays the song under it", () => {
  const s = start(songs);
  assert.deepEqual(drive(s, click(middle(s, "b"))).asked, [{ do: "play", id: "b" }]);
});
test("a drag saves the new order, once, and plays nothing", () => {
  const s = start(songs);
  assert.deepEqual(drive(s, drag(middle(s, "a"), middle(s, "c"))).asked, [{ do: "save-order", ids: ["b", "c", "a"] }]);
});
test("a shaky click is still a click", () => {
  const s = start(songs), y = middle(s, "a");
  assert.deepEqual(drive(s, [{ type: "down", y }, { type: "move", y: y + 3 }, { type: "up", y: y + 3 }]).asked, [{ do: "play", id: "a" }]);
});
test("Escape in the middle puts everything back and saves nothing", () => {
  const s = start(songs);
  const { state, asked } = drive(s, [...drag(middle(s, "a"), middle(s, "c")).slice(0, -1), { type: "cancel" }]);
  assert.deepEqual([state.songs, asked], [songs, []]);
});
test("dropping far below the list means last", () => {
  const s = start(songs);
  assert.deepEqual(drive(s, drag(middle(s, "a"), 9000)).asked, [{ do: "save-order", ids: ["b", "c", "a"] }]);
});
test("while selecting, a click selects and plays nothing", () => {
  const s = { ...start(songs), selecting: true };
  const { state, asked } = drive(s, [...click(middle(s, "a")), ...click(middle(s, "c"))]);
  assert.deepEqual([state.selected, asked], [["a", "c"], []]);
});
~~~

[[drive]] بتلعب الأحداث واحد ورا التاني، وكل حدث بياخد الحالة اللي طلعت من اللي قبله. و [[click]] و [[drag]] بيبنوا نفس الترتيب اللي الإيد بتعمله: حركة، وبعدين ضغط، وبعدين (حركات)، وبعدين رفع.

المكان جاي من [[boxOf]] مش رقم مكتوب بالإيد. لو ارتفاع السطر اتغيّر من ٤٠ لـ ٥٦، الاختبارات تفضل شغالة.

~~~text node --test playlist.test.mjs
✔ a click plays the song under it (2.7314ms)
✔ a drag saves the new order, once, and plays nothing (0.3707ms)
✔ a shaky click is still a click (0.259ms)
✔ Escape in the middle puts everything back and saves nothing (0.2682ms)
✔ dropping far below the list means last (0.2648ms)
✔ while selecting, a click selects and plays nothing (0.2618ms)
~~~

لاحظ إن كل اختبار بيتأكد من حاجتين: **اللي اتطلب، واللي متطلبش**. «السحبة حفظت» نص الحقيقة. النص التاني إنها مشغّلتش أغنية وانت بتسيبها.

---

## حالة: زرار جديد عدّى من فوق القديم

المطلوب: علامة تشغيل دايرية على كل سطر. اللي نفّذها كتب دالة جديدة ونادى عليها آخر [[handle]]:

~~~diff playlist.mjs
-  return pressSong(calm, press.id);
+  return playNow(calm, press.id);
 }
+// the new round button on every row
+const playNow = (state, id) => [state, [{ do: "play", id }]];
~~~

جرّبها بإيده: الأغنية اشتغلت. تمام. وبعدين:

~~~text node --test playlist.test.mjs (مختصر)
✔ dropping far below the list means last
✖ while selecting, a click selects and plays nothing
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
    [
  +   [],
      [
  +     { do: 'play', id: 'a' },
  +     { do: 'play', id: 'c' }
  -     'a',
  -     'c'
      ],
  -   []
    ]
~~~

(جمّعنا كل كائن في سطر واحد عشان يتقري.) في وضع الاختيار، الضغطة بقت تشغّل بدل ما تختار.

**إيه اللي حصل؟** [[pressSong]] كان جواها فرع محدش افتكره: «لو بنختار». المسار الجديد اتعمل **جنبها** مش **فيها**، فالفرع ضاع. وفيه شاهد تاني قال نفس الكلام:

~~~text npx tsc --noEmit --allowJs --checkJs --strict false --noUnusedLocals --target esnext --module nodenext playlist.mjs
playlist.mjs(31,10): error TS6133: 'pressSong' is declared but its value is never read.
~~~

(محتاج [[npm install --save-dev typescript]] في الفولدر.) تحذير «محدش بيستخدمها» **بعد تعديلك مباشرة** معناه غالبًا إنك سبت سلوك وراك. متمسحهاش قبل ما تقرا كل فرع فيها.

**الحل:** الزرار الجديد ينادي على [[pressSong]] نفسها. مسار واحد لكل طرق الضغط. **والمرفوض** إننا ننسخ الفرع جوه [[playNow]]: الاختبار هيخضر، بس بقى عندك نسختين، والتعديل الجاي هينسى واحدة.

---

## اللي الاختبار ده مش شايفه

الـ ٦ علامات الخضرا مبتقولش إن القشرة موصّلة صح. جرّبنا الصفحة بماوس حقيقي مرة:

~~~js serve.mjs
import http from "node:http";
import fs from "node:fs";
const files = { "/": ["index.html", "text/html; charset=utf-8"], "/playlist.mjs": ["playlist.mjs", "text/javascript"] };
http.createServer((req, res) => {
  const f = files[req.url];
  if (!f) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": f[1] }).end(fs.readFileSync(f[0]));
}).listen(4370, "127.0.0.1", () => console.log("http://127.0.0.1:4370"));
~~~

~~~js real.mjs
import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("http://127.0.0.1:4370/");
const status = () => page.getByRole("status").textContent();
await page.getByText("سنبلة").click();
console.log(await status());
await page.getByText("نسمة بحري").hover();
await page.mouse.down();
await page.getByText("مركب ورق").hover({ force: true });
await page.mouse.up();
console.log(await status());
await page.getByRole("checkbox").check();
await page.getByText("سنبلة").click();
console.log(await page.locator(".picked").allTextContents(), "|", await status());
await browser.close();
~~~

~~~text node serve.mjs في ترمنال، و node real.mjs في ترمنال تاني
شغال: سنبلة
اتحفظ الترتيب: b c a
[ 'سنبلة' ] | اتحفظ الترتيب: b c a
~~~

(محتاج Playwright و Chrome: [[npm install --save-dev @playwright/test]].)

والتجربة دي بتمسك حاجات الـ ٦ مش شايفينها. شيل شرط [[if (next !== state)]] من القشرة وخلّيها ترسم مع **كل** حركة: السطر بيتشال ويتحط تاني تحت الماوس، و [[real.mjs]] بيقف ٣٠ ثانية ويقع:

~~~text node real.mjs من غير الشرط (مختصر)
locator.click: Timeout 30000ms exceeded.
    - element was detached from the DOM, retrying
~~~

والـ ٦ لسه خُضر.

| عايز تعرف | الأداة |
|---|---|
| المعنى صح؟ (سحب، اختيار، Escape، حدود) | أحداث على [[handle]]، عشرات الاختبارات |
| الأسلاك متوصّلة؟ | متصفح حقيقي بيدوس، **اختبار أو اتنين** |
| الشكل مظبوط؟ | عينك أو لقطة شاشة |

---

## الخلاصة

- القرار دالة: [[handle(state, event)]] ← حالة جديدة وقايمة أوامر. والتنفيذ في مكان واحد.
- ابعت الأحداث بترتيبها الحقيقي، وهات الأماكن من الكود مش من دماغك.
- اتأكد من اللي حصل ومن اللي **محصلش**.
- قبل ما تبدّل مسار، اقرا كل فروعه. وطوّره هو، متعملش واحد جنبه.
- اختبار متصفح واحد للأسلاك، والباقي هنا.`,
          sol: R`علامة السطر اللي **بيقرّر**: فيه [[if]] عن اللي المستخدم يقصده. وعلامة السطر اللي **بينفّذ**: فيه [[fetch]] أو [[localStorage]] أو [[textContent]] أو [[classList]]. لو لقيت الاتنين في نفس السطر أو نفس الـ [[if]]، ابدأ بيه: خلّيه يرجّع كلمة ([["save"]]) بدل ما ينفّذ، ونفّذ برّه.

اتشغّل على Node 24.22 و TypeScript 7.1 و Playwright 1.66 و Chrome 159 على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**توقّع قبل ما تشغّل.** إيه الأوامر اللي هتطلع من ٣ جولات على قايمة فيها ٣ أغاني (السطر ٤٠ بيكسل): ضغطة ورفعة عند [[y: 130]]، ورفعة عند ٢٠ من غير ضغطة قبلها، وضغطة عند ٢٠ وبعدها ٣ حركات كل واحدة ٤ بيكسل ورفعة؟`, done: R`كتبت توقّعك لكل جولة، وعرفت أنهي واحدة فاجئتك وليه.`, sol: R`~~~js predict.mjs
import { start, handle } from "./playlist.mjs";

const rounds = {
  "ضغطة تحت القايمة": [{ type: "down", y: 130 }, { type: "up", y: 130 }],
  "رفع من غير ضغط": [{ type: "move", y: 20 }, { type: "up", y: 20 }],
  "اتحرك ٤ بيكسل ٣ مرات": [{ type: "down", y: 20 }, { type: "move", y: 24 }, { type: "move", y: 28 }, { type: "move", y: 32 }, { type: "up", y: 32 }],
};
for (const [name, events] of Object.entries(rounds)) {
  let state = start([{ id: "a" }, { id: "b" }, { id: "c" }]);
  const asked = [];
  for (const e of events) {
    const [next, actions] = handle(state, e);
    state = next;
    asked.push(...actions);
  }
  console.log(name, "→", JSON.stringify(asked));
}
~~~

~~~text node predict.mjs
ضغطة تحت القايمة → []
رفع من غير ضغط → []
اتحرك ٤ بيكسل ٣ مرات → [{"do":"save-order","ids":["a","b","c"]}]
~~~

- القايمة ارتفاعها ١٢٠، و ١٣٠ برّاها، فـ [[down]] رجعت من أول سطر ومفيش ضغطة أصلًا.
- مفيش [[press]]، فـ [[move]] و [[up]] ملهمش معنى. ده بيحصل فعلًا: حد ضغط برّه القايمة وساب جوّاها.
- الرعشة بتتقاس من **مكان الضغطة** مش من الحركة اللي قبلها. فأول حركة (٤) رعشة، والتانية (٨) سحب. لو كنا بنقارن بآخر حركة، سحبة بطيئة عمرها ما كانت هتبدأ.

والجولة التالتة فيها حاجة غريبة: طلبت حفظ ترتيب **متغيّرش**. ده التمرين الجاي.` },
            { lvl: 'تطبيق', t: R`**اختبار أحمر الأول:** حد شال الأغنية وحطها في نفس مكانها. مفيش داعي لطلب حفظ. اكتب الاختبار، وشوفه بيقع، وبعدين صلّح.`, done: R`الاختبار وقع وطبع [[save-order]]، وبعد التصليح ٧ من ٧ مع الاختبارات القديمة.`, sol: R`~~~js same-place.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { start, handle } from "./playlist.mjs";

test("dropped back where it was: nothing to save", () => {
  let state = start([{ id: "a" }, { id: "b" }]), asked = [];
  for (const e of [{ type: "down", y: 20 }, { type: "move", y: 60 }, { type: "move", y: 20 }, { type: "up", y: 20 }]) {
    const [next, actions] = handle(state, e);
    state = next; asked.push(...actions);
  }
  assert.deepEqual(asked, []);
});
~~~

قبل التصليح: [[✖]] و الفرق فيه [[do: 'save-order']]. والتصليح مكان سطر [[if (press.moved)]]:

~~~js playlist.mjs
  const changed = calm.songs.some((s, i) => s !== press.before[i]);
  if (press.moved) return [calm, !changed ? [] : [{ do: "save-order", ids: calm.songs.map((s) => s.id) }]];
~~~

~~~text node --test playlist.test.mjs same-place.test.mjs (آخر الناتج)
ℹ pass 7
ℹ fail 0
~~~

**الغلطة المغرية:** [[if (press.moved && changed)]]. لو اتحرك ومتغيّرش حاجة، الكود هينزل لـ [[pressSong]] ويشغّل الأغنية. حد سحب ورجع في كلامه، فاشتغلت له أغنية. اختبار [[asked]] فاضية بيمسك دي كمان.` },
            { lvl: 'تحدي', t: R`**حد من غير ماوس:** زوّد حدث [[{ type: "key", id, by }]]: [[Alt + ↑]] يطلّع الأغنية خطوة ([[by: -1]]) و [[Alt + ↓]] ينزّلها. اكتب الاختبارات الأول، وفيها الحدود، وفيها «بيدوس كيبورد وهو ماسك أغنية بالماوس».`, done: R`١٠ من ١٠: الـ ٤ الجداد والـ ٦ القدام، ومن غير ما تفتح متصفح.`, sol: R`~~~js keys.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { start, handle } from "./playlist.mjs";

const list = () => start([{ id: "a" }, { id: "b" }, { id: "c" }]);

test("Alt + up moves the song one place and saves", () => {
  const [state, asked] = handle(list(), { type: "key", id: "b", by: -1 });
  assert.deepEqual([state.songs.map((s) => s.id), asked], [["b", "a", "c"], [{ do: "save-order", ids: ["b", "a", "c"] }]]);
});
test("the first song cannot go up: nothing changes, nothing is saved", () => {
  const before = list(), [state, asked] = handle(before, { type: "key", id: "a", by: -1 });
  assert.deepEqual([state === before, asked], [true, []]);
});
test("nor the last one down", () => {
  const before = list(), [state, asked] = handle(before, { type: "key", id: "c", by: 1 });
  assert.deepEqual([state === before, asked], [true, []]);
});
test("keys do nothing while a song is held by the mouse", () => {
  const [held] = handle(list(), { type: "down", y: 20 });
  assert.deepEqual(handle(held, { type: "key", id: "b", by: -1 }), [held, []]);
});
~~~

والفرع الجديد قبل سطر [[if (!state.press)]]، لأن الكيبورد مش محتاج ضغطة ماوس قبله:

~~~js playlist.mjs
  if (e.type === "key") {
    const from = state.songs.findIndex((s) => s.id === e.id), to = from + e.by;
    if (state.press || from < 0 || to < 0 || to >= state.songs.length) return [state, []];
    const songs = state.songs.toSpliced(from, 1).toSpliced(to, 0, state.songs[from]);
    return [{ ...state, songs }, [{ do: "save-order", ids: songs.map((s) => s.id) }]];
  }
~~~

~~~text node --test keys.test.mjs playlist.test.mjs (مختصر)
✔ Alt + up moves the song one place and saves (1.4883ms)
✔ the first song cannot go up: nothing changes, nothing is saved (0.1703ms)
✔ nor the last one down (0.1901ms)
✔ keys do nothing while a song is held by the mouse (0.186ms)
ℹ pass 10
ℹ fail 0
~~~

**قبل الكود اتنين من الأربعة كانوا خُضر أصلًا** (بتوع الحدود)، لأن الحدث المجهول مبيعملش حاجة. فلو كنت كتبت الحدود بس، كنت هتفتكر إنك خلصت. والرابع كان أحمر لسبب يستاهل تقف عنده: [[handle]] القديمة بتعتبر أي حدث متعرفوش، وفيه ضغطة ماسكة، كأنه [[up]].

والقشرة ناقصها: كل [[li]] ياخد [[tabIndex = 0]]، و [[onkeydown]] يبعت الحدث، والتركيز يرجع للأغنية بعد الرسم. دي أسلاك، ومكان اختبارها المتصفح.` },
          ],
          ref: [
            { t: "Google Testing Blog: Functional Core, Imperative Shell", url: "https://testing.googleblog.com/2025/10/simplify-your-code-functional-core.html" },
            { t: "MDN: Pointer events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events" },
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
            { t: "TypeScript: noUnusedLocals", url: "https://www.typescriptlang.org/tsconfig/noUnusedLocals.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const handle = (s, e) => {
  if (e.type === "down") return [{ ...s, at: e.y, moved: false }, []];
  if (s.at === null) return [s, []];
  if (e.type === "move") return [{ ...s, moved: s.moved || Math.abs(e.y - s.at) >= 5 }, []];
  return [{ ...s, at: null }, [s.moved ? "save" : "play"]];
};
const drive = (events) => { let s = { at: null, moved: false }, asked = []; for (const [type, y] of events) { const [n, a] = handle(s, { type, y }); s = n; asked.push(...a); } return asked.join() || "nothing"; };
console.log(drive([["down", 20], ["move", 23], ["up", 23]]), drive([["down", 20], ["move", 24], ["move", 28], ["up", 28]]), drive([["up", 20]]));`, expect: [R`play save nothing`] },
          ],
        },
        {
          cmd: "هرم الاختبارات",
          title: "كام اختبار unit وكام integration وكام e2e",
          desc: R`فيه ٣ مستويات: unit بيختبر دالة أو module لوحده في جزء من الثانية، و integration بيختبر أكتر من حتة مع بعض (الـ route والـ service وداتابيز حقيقية)، و e2e بيفتح متصفح ويعمل اللي المستخدم بيعمله. كل ما تطلع لفوق، الاختبار بيثبت أكتر إن الحاجة شغالة، بس أبطأ وأصعب يتصلّح لما يقع.

الهرم (pyramid) بيقول: unit كتير، و integration أقل، و e2e قليل. والـ trophy (من Kent C. Dodds) بيقول: التقل في الـ integration، لأنه أقرب لاستخدام حقيقي ولسه سريع. الاتنين متفقين إن e2e للمسارات المهمة بس.

الدرس ده عن التوزيع. إزاي تكتب كل نوع في تاب «فحص الكود» (vitest و coverage و Playwright).`,
          example: R`# unit: كتير وسريع، للمنطق (الخصم والتحقق والتحويل)
npx vitest run src/lib
# integration: الـ API مع داتابيز اختبار حقيقية
npx vitest run tests/api
# e2e: قليل، للمسارات اللي لو وقعت الشركة بتخسر فلوس
npx playwright test tests/e2e/checkout.spec.ts
# كله في CI على كل PR
npm test`,
          try: R`عِد الاختبارات في مشروعك بكل نوع ([[npx vitest list]] بيطبع أسماء الاختبارات من غير ما يشغّلها، أو عِد الملفات في كل فولدر). وبعدين اكتب أهم ٣ مسارات في التطبيق (مثلًا: تسجيل، وإضافة للكارت، ودفع). لكل مسار: فيه اختبار بيغطيه؟ في أنهي مستوى؟ ولو اتكسر النهارده، أنهي اختبار هيقع؟`,
          sol: R`النتيجة الشائعة في مشاريع الجونيورز واحدة من اتنين: صفر اختبارات، أو unit tests كتير على utils ومفيش ولا اختبار على المسار اللي بيجيب فلوس. التوزيع المعقول لتطبيق ويب عادي: unit للمنطق اللي فيه قواعد (الأسعار، والصلاحيات)، و integration لكل endpoint مهم (بيرد صح، وبيرفض الغلط، وبيكتب في الداتابيز)، و e2e واحد أو اتنين للمسار الأساسي من أوله لآخره.

لو لقيت مسار مهم ولا اختبار بيغطيه، ابدأ بـ integration test عليه (مش e2e)، لأنه أسرع في الكتابة والتشغيل وبيمسك أغلب المشاكل. وضيف e2e لو الـ bug اللي خايف منه في الـ UI نفسه أو في التوصيل بين الفرونت والباك.

والغلط الشائع إنك تحكم بالـ coverage: ٩٠٪ coverage ممكن تبقى كلها في utils، والـ checkout صفر. الـ coverage بيقول السطر اتنفذ، مش إنه اتختبر صح.`,
          deep: {
            why: R`كل اختبار ليه تكلفة (وقت كتابة، ووقت تشغيل في كل PR، وصيانة) وليه قيمة (ثقة إن الحاجة شغالة). الـ e2e قيمته عالية بس تكلفته أعلى: بطيء، ولو وقع ممكن السبب في أي حتة، وأحيانًا بيقع من غير سبب (flaky). الـ unit رخيص جدًا بس ممكن كل الـ units تعدّي والتطبيق مش شغال لأن التوصيل بينهم غلط. التوزيع الصح بيدّيك أكبر ثقة بأقل تكلفة.`,
            how: R`الفرق بين المستويات هو «إيه الحقيقي وإيه المزيف»:

unit: كل الحدود مزيفة (fakes و mocks)، والكود بتاعك بس هو الحقيقي. بيقولك: المنطق صح. مكانه: الدوال الـ pure، والـ services بـ fakes زي درس «dependency injection».

integration: الكود بتاعك والداتابيز حقيقيين، والحاجات الخارجية (الإيميل والدفع) مزيفة. بيقولك: الـ route والـ validation والـ query شغالين مع بعض. الداتابيز غالبًا Postgres في Docker، أو schema منفصلة، وبتتنضف قبل كل اختبار. وللـ Express فيه supertest، ولـ Next بتنادي الـ route handler مباشرة.

e2e: كل حاجة حقيقية ما عدا الخدمات الخارجية (sandbox للدفع). بيقولك: المستخدم يقدر يخلّص المسار. Playwright بيفتح متصفح حقيقي.

والـ trophy بيضيف تحت الكل static analysis: TypeScript و ESLint بيمسكوا كمية bugs من غير ولا اختبار (تاب «فحص الكود»).

وسؤال «أكتب اختبار في أنهي مستوى؟» إجابته: أقل مستوى يقدر يمسك الـ bug اللي خايف منه. حسبة خصم: unit. الـ endpoint بيرجع 400 للداتا الغلط: integration. الزرار مستخبي ورا الـ keyboard على الموبايل: e2e.`,
            when: "لما تبدأ مشروع (قرر الأدوات والفولدرات بدري)، ولما الـ CI يبقى بطيء (غالبًا e2e كتير بيختبر حاجات unit يقدر يختبرها)، ولما bugs بتعدّي من الاختبارات للإنتاج (غالبًا مفيش integration).",
            mistakes: R`e2e لكل حالة validation (١٠ اختبارات بتفتح متصفح عشان تجرّب ١٠ إيميلات غلط)، والصح integration أو unit، و e2e واحد للحالة السعيدة. و integration tests بتشارك داتابيز من غير ما تنضفها، فبتعدّي لوحدها وتقع مع بعض. وتتجاهل الاختبار الـ flaky بـ retry لحد ما يعدّي: ده بيخبّي race condition حقيقي ساعات. وفي الانترفيو لو اتسألت «unit ولا integration ولا e2e؟»: متختارش واحد، اشرح التكلفة والثقة، وإنك بتختار أقل مستوى يمسك الـ bug.`
          },
          teach: R`## الفكرة

الأوامر في المثال بتشغّل كل مستوى من الاختبارات لوحده. عشان نشوف الفرق بعينينا عملنا مشروع صغير فيه دالة سعر (unit) و endpoint بيستخدمها (integration)، وشغّلنا أول أمرين. اتشغّل بـ Vitest 5.0 و Express 5.2 على Node 24.19، ويندوز. أمر Playwright من الـ docs الرسمية (مشغّلناهوش هنا لأنه بينزّل متصفحات).

---

## ١. الـ ٣ مستويات

| المستوى | بيختبر إيه | الحقيقي | المزيف | السرعة |
|---|---|---|---|---|
| unit | دالة أو module لوحده | الكود بتاعك بس | كل الحدود | جزء من الثانية |
| integration | كذا حتة مع بعض: route و service وداتابيز | الكود والداتابيز | الإيميل والدفع | ثواني |
| e2e | اللي المستخدم بيعمله في متصفح | كل حاجة | خدمات برّه (sandbox) | دقايق |

كل ما تطلع لفوق: ثقة أكتر إن الحاجة شغالة فعلًا، بس أبطأ، ولما يقع أصعب تعرف السبب.

---

## ٢. [[npx vitest run src/lib]]: unit

- [[npx]]: شغّل أداة متسطّبة في المشروع.
- [[vitest run]]: شغّل الاختبارات مرة واحدة واخرج (من غير [[run]] بيفضل شغال ويعيد مع كل حفظ).
- [[src/lib]]: شغّل بس الاختبارات اللي مسارها فيه الكلام ده (فلتر).

الاختبار هنا على دالة pure بتزوّد ضريبة ١٤٪:

~~~text الناتج
 ✓ src/lib/pricing.test.ts > adds 14% VAT 1ms
 ✓ src/lib/pricing.test.ts > rounds to the nearest cent 0ms
      Tests  2 passed (2)
   Duration  184ms
~~~

[[1ms]] و [[0ms]] للاختبار الواحد: تقدر يبقى عندك مئات منهم ويخلصوا في ثواني.

---

## ٣. [[npx vitest run tests/api]]: integration

الاختبار هنا بيشغّل سيرفر Express حقيقي على port فاضي ([[app.listen(0)]]: الـ 0 معناه «أي port فاضي»)، ويبعت requests حقيقية بـ [[fetch]]:

~~~text الناتج
 ✓ tests/api/price.test.ts > POST /api/price returns the total with VAT 205ms
 ✓ tests/api/price.test.ts > POST /api/price rejects bad input with 400 4ms
      Tests  2 passed (2)
   Duration  501ms
~~~

لاحظ أول اختبار أخد [[205ms]]: الـ routing والـ JSON parsing والـ validation كلهم اشتغلوا مع بعض. ده اللي الـ unit test مش هيمسكه: لو حد نسي [[express.json()]]، الدالة نفسها سليمة والـ endpoint بايظ. وفي مشروع حقيقي فيه كمان داتابيز اختبار (Postgres في Docker مثلًا) بتتنضف قبل كل اختبار.

---

## ٤. [[npx playwright test tests/e2e/checkout.spec.ts]]: e2e

(من docs Playwright.) [[playwright test]] بيفتح متصفح حقيقي (Chromium و Firefox و WebKit حسب الإعداد)، ويعمل اللي المستخدم بيعمله: يضغط ويكتب ويستنى. الملف [[.spec.ts]] واحد بس هنا: مسار الـ checkout، لأنه لو وقع الشركة بتخسر فلوس. أول مرة لازم [[npx playwright install]] عشان ينزّل المتصفحات.

---

## ٥. [[npm test]]: كله في CI

[[npm test]] بيشغّل الـ script اللي اسمه [[test]] في [[package.json]]، وده اللي بيجمع المستويات. والـ CI بيشغّله على كل PR.

وعشان تعدّ الاختبارات اللي عندك من غير ما تشغّلها:

~~~text الناتج: npx vitest list
src/lib/pricing.test.ts > adds 14% VAT
src/lib/pricing.test.ts > rounds to the nearest cent
tests/api/price.test.ts > POST /api/price returns the total with VAT
tests/api/price.test.ts > POST /api/price rejects bad input with 400
~~~

---

## ٦. الهرم ولا الـ trophy؟

| الشكل | التقل فين |
|---|---|
| pyramid | unit كتير، integration أقل، e2e قليل |
| trophy (Kent C. Dodds) | static analysis تحت الكل (TypeScript و ESLint)، والتقل في الـ integration |

الاتنين متفقين إن e2e للمسارات المهمة بس.

---

## الخلاصة

- اكتب الاختبار في **أقل مستوى يقدر يمسك الـ bug** اللي خايف منه: حسبة يبقى unit، endpoint بيرد صح يبقى integration، زرار مستخبي على الموبايل يبقى e2e.
- مسار مهم من غير ولا اختبار؟ ابدأ بـ integration عليه.
- الـ coverage بيقول السطر اتنفذ، مش إنه اتختبر صح.`,
          lines: [
            "الـ unit tests للدوال والـ services: بتخلص في ثواني حتى لو مئات.",
            "الـ integration tests: بتبعت requests للـ API وبتكتب في داتابيز اختبار.",
            "الـ e2e بـ Playwright: متصفح حقيقي، للـ checkout بس هنا.",
            "الـ CI بيشغّل الكل. و [[test]] في [[package.json]] بيجمعهم."
          ]
        }
      ]
    }
]);
