// تكملة تاب quality: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/quality/01.js (شرح حقول الدرس في أوله)
MORE("quality", [
    {
      t: "قضايا: الأداة بتقول حاجة والصفحة حاجة تانية",
      l: 3,
      n: "حالات من اختبار صفحات بمتصفح أوتوماتيك: ضغطة راحت لعنصر تاني، وتمارين بتقبل أي إجابة، وصورة شاشة مزاحة والصفحة سليمة",
      goal: [R`لما أداة اختبار أو تصوير تقول «شغال» أو «بايظ»، تعرف تثبت في دقيقة الغلطة في الصفحة ولا في الأداة، قبل ما تعدّل سطر.`],
      items: [
        {
          cmd: "الضغطة راحت لعنصر تاني",
          title: R`«الزرار مش شغال»، والاختبار هو اللي داس على حاجة تانية`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`بتلاقي العنصر بالدور والاسم. هنا هنشوف إمتى بيلاقي واحد تاني` }, "quality/playwright.config.ts"],
          learn: R`تعرف الضغطة وقعت على إيه بالظبط، وتفرّق بين غلطة في الاختبار وغلطة في الصفحة نفسها اليوزر هيقابلها.`,
          out: R`تلات اختبارات خضرا وكل واحد داس على عنصر غلط، وبعدها نفس التلاتة متصلّحين: اتنين كانوا غلطة اختبار، وواحد كان باج حقيقي في الصفحة.`,
          desc: R`صفحة إعدادات فيها زرار «حفظ» وسويتش وزرار «إضافة رابط». كتبنا تلات اختبارات، وكلهم أخضر، بس لما طبعنا حالة الصفحة بعد كل ضغطة: اتحفظت الصفحة كلها بدل الكارت، والسويتش متحركش، واتفتح إعلان بدل ما يتضاف رابط.

[[click()]] بيرجع بنجاح لما **الضغطة تتنفّذ**. مبيقولش إنها وقعت على اللي في دماغك، ولا إن حاجة اتغيّرت.`,
          example: R`import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
const file = process.env.PAGE ?? "page.html";
test.beforeEach(({ page }) => page.goto(pathToFileURL(file).href));
const stack = (locator) => locator.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2)
    .map((e) => e.tagName.toLowerCase() + (e.id && "#" + e.id));
});
test("saves the card", async ({ page }) => {
  await page.getByRole("button", { name: "حفظ", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("اتحفظ الكارت");
});`,
          try: R`خد أي اختبار عندك فيه [[click()]] وبعده مفيش [[expect]] على حاجة اتغيّرت في الصفحة. زوّد السطر. ولو وقع، اطبع [[stack(locator)]] قبل الضغطة وشوف مين فوق.`,
          flag: "script",
          deep: {
            why: R`الوقت بيضيع في المكان الغلط: بتقرا كود الزرار ساعة وهو سليم. أو العكس وأسوأ: تزوّد [[force: true]] عشان الاختبار يعدّي، والزرار فعلًا متغطّي عند الناس ومحدش قادر يدوسه.`,
            how: R`المتصفح مبيدوسش على «عنصر»، بيدوس على **نقطة**. واللي فوق في النقطة دي هو اللي بياخد الضغطة. عشان كده Playwright بيعمل قبل كل [[click()]] فحوصات: العنصر ظاهر، وثابت، وشغال، وهو (أو حاجة جواه) اللي فوق في نقطة الضغط. لو حد تاني فوق، بيستنى ويعيد لحد ما الوقت يخلص، وبيكتبلك مين: [[intercepts pointer events]].

[[force: true]] بيشيل الفحوصات دي، فالضغطة بتروح للي فوق في سكوت. وأدوات تانية كتير بتدوس بالإحداثيات ومبتفحصش أصلًا.`,
            when: R`أول ما حد (أو أداة) يقول «دوست ومحصلش حاجة». وكل ما تلاقي نفسك هتكتب [[force: true]] أو [[.first()]] أو [[dispatchEvent("click")]].`,
            mistakes: R`تصدّق إن الأمر رجع من غير error. [[force: true]] كحل أول. [[.first()]] عشان تسكّت رسالة [[strict mode]]. تزوّد [[waitForTimeout]] والمشكلة مش توقيت. و [[dispatchEvent("click")]] على زرار متغطّي: بيشغّل الـ handler ويثبت إن الكود شغال، مش إن اليوزر يقدر يوصله.`
          },
          teach: R`## الصفحة

~~~html page.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>إعدادات المتجر</title>
<style>
  body { margin: 0; padding: 24px; font: 16px system-ui; min-height: 600px; }
  .switch { position: relative; display: inline-block; width: 44px; height: 24px; vertical-align: middle; }
  .switch input { position: absolute; inset: 0; margin: 0; opacity: 0; }
  .track { position: absolute; inset: 0; border-radius: 12px; background: #94a3b8; }
  input:checked + .track { background: #0f766e; }
  #add { position: fixed; left: 24px; bottom: 24px; }
  #promo { position: fixed; left: 0; bottom: 0; width: 260px; height: 110px; background: #fde68a; }
</style>
</head>
<body>
  <nav><button id="all">حفظ الكل</button></nav>
  <main id="card">جاري التحميل…</main>
  <p>إشعارات الإيميل
    <span class="switch">
      <input id="mail" type="checkbox" aria-label="إشعارات الإيميل">
      <span class="track"></span>
    </span>
  </p>
  <button id="add">إضافة رابط</button>
  <div id="promo">عرض الأسبوع <button id="close">إخفاء العرض</button></div>
  <p role="status" id="status">مفيش حاجة اتعملت</p>
<script>
  const say = (text) => { document.querySelector("#status").textContent = text; };
  setTimeout(() => {
    document.querySelector("#card").innerHTML = '<button id="save">حفظ</button>';
    document.querySelector("#save").onclick = () => say("اتحفظ الكارت");
  }, 800);
  document.querySelector("#all").onclick = () => say("اتحفظت كل الصفحة");
  document.querySelector("#add").onclick = () => say("اتضاف رابط");
  document.querySelector("#promo").onclick = () => say("فتحت العرض");
  document.querySelector("#close").onclick = (e) => { e.stopPropagation(); document.querySelector("#promo").remove(); };
</script>
</body>
</html>
~~~

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 5000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

- [[channel: "chrome"]] بيشغّل Chrome اللي متسطب عندك، فمش محتاج تنزّل متصفح Playwright.
- [[actionTimeout]] مهم هنا: من غيره الضغطة بتستنى لحد ما وقت الاختبار كله يخلص، والرسالة بتبقى [[Test timeout of 5000ms exceeded.]] وبس. بيه بتشوف **السبب**.

## الاختبارات اللي بتكدب

~~~js tests/wrong.spec.mjs
import { test } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("page.html").href));
const status = async (page) => console.log("   status:", await page.getByRole("status").textContent());

test("save the card", async ({ page }) => {
  await page.getByRole("button", { name: "حفظ" }).click();
  await status(page);
});

test("turn the switch on", async ({ page }) => {
  await page.locator(".track").click();
  console.log("   checked:", await page.getByRole("checkbox").isChecked());
});

test("add a link", async ({ page }) => {
  await page.getByRole("button", { name: "إضافة رابط" }).click({ force: true });
  await status(page);
});
~~~

~~~text npx playwright test wrong
   status: اتحفظت كل الصفحة
  ok 1 tests\wrong.spec.mjs:7:1 › save the card (695ms)
   checked: false
  ok 2 tests\wrong.spec.mjs:12:1 › turn the switch on (228ms)
   status: فتحت العرض
  ok 3 tests\wrong.spec.mjs:17:1 › add a link (191ms)

  3 passed (2.0s)
~~~

تلاتة أخضر، وتلاتة غلط. ومن غير سطور الطباعة مكناش هنعرف.

---

## ترتيب الفحص

**١. اقرا الصفحة بعد الضغطة، مش رجوع الأمر.** إيه اللي اتغيّر فعلًا؟ لو اتغيّرت حاجة **تانية** (حالتنا الأولى والتالتة)، يبقى الضغطة شغالة وراحت لغيره. ولو متغيّرش أي حاجة، ممكن تكون وقعت على عنصر مالوش handler (التانية).

**٢. مين فوق في النقطة دي؟** ده بيقفل نص الاحتمالات في سطر:

~~~js
const stack = (locator) => locator.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2)
    .map((e) => e.tagName.toLowerCase() + (e.id && "#" + e.id));
});
~~~

- [[getBoundingClientRect()]] مكان العنصر ومقاسه على الشاشة، ومنه بنحسب نقطة النص.
- [[document.elementsFromPoint(x, y)]] كل العناصر اللي في النقطة دي، **اللي فوق الأول**. الأول هو اللي هياخد الضغطة.

~~~text الناتج
السويتش:  span  >  input#mail  >  span  >  p  >  body  >  html
الزرار:   div#promo  >  button#add  >  html
~~~

لو العنصر بتاعك (أو حاجة جواه) مش أول واحد، لقيت السبب.

**٣. واليوزر، هيحصله نفس الكلام؟** ده السؤال اللي بيحدد هتصلّح الاختبار ولا الصفحة. جرّب بإيدك بالماوس في متصفح عادي.

---

## الحالة ١: الاسم بيتطابق كجزء

[[{ name: "حفظ" }]] بتطابق «حفظ الكل» كمان. والغريب إن Playwright عنده حماية من ده (الـ strict mode: لو لقى اتنين يرفض)، فليه عدّت؟

لأن زرار «حفظ» بيظهر بعد 800ms. وقت الضغطة كان فيه **واحد بس** مطابق، وهو الغلط. لو استنينا الزرار يظهر:

~~~text الناتج
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'حفظ' }) resolved to 2 elements:
    1) <button id="all">حفظ الكل</button> aka getByRole('button', { name: 'حفظ الكل' })
    2) <button id="save">حفظ</button> aka getByRole('button', { name: 'حفظ', exact: true })
~~~

يعني نفس السطر بيدوس على الغلط على جهاز، وبيقع على جهاز أسرع. الحل [[exact: true]]: الاسم كله بالظبط، وساعتها بيستنى الزرار الصح لحد ما يظهر.

**اللي اترفض:** [[.first()]]. بيسكّت الرسالة، وبيدوس «حفظ الكل» كل مرة.

## الحالة ٢: السويتش، وده باج في الصفحة

الـ checkbox الحقيقي [[opacity: 0]] وفوقه [[span.track]] مرسوم. ضغطة الماوس بتقع على الـ span، ومفيش حاجة بتربطه بالـ checkbox. فتحنا الصفحة ودوسنا بالماوس: **مفيش حاجة بتحصل لليوزر كمان**. الكيبورد بس (Tab وبعدين Space) شغال.

| الطريقة | الصفحة القديمة | بعد [[label]] | بعد [[pointer-events: none]] |
|---|---|---|---|
| ضغطة ماوس على السويتش | متحركش | اتحرك | اتحرك |
| [[check()]] | [[intercepts pointer events]] | [[intercepts pointer events]] | اتحرك |
| [[check({ force: true })]] | [[did not change its state]] | اتحرك | اتحرك |

تصليحين للصفحة، والاتنين بيخلّوا الماوس يشتغل:
- [[<label class="switch">]] بدل [[<span class="switch">]]: الضغطة على أي حاجة جوه الـ label بتروح للـ input اللي جواه.
- [[pointer-events: none]] على [[.track]]: الشكل بيبقى شفاف للماوس، والضغطة بتنزل للـ input اللي تحته. ده اللي اخترناه عشان [[check()]] كمان يعدّي من غير [[force]].

**اللي اترفض:** [[click({ force: true })]] في الاختبار. على الصفحة القديمة بيرجع بنجاح والسويتش زي ما هو. ولو مضطر لـ force، استخدم [[check({ force: true })]]: دي على الأقل بتقرا الحالة بعدها، وبتقول:

~~~text الناتج
locator.check: Clicking the checkbox did not change its state
~~~

## الحالة ٣: حاجة واقفة فوق الزرار

من غير [[force]] الرسالة بتقول الاسم صريح:

~~~text الناتج
TimeoutError: locator.click: Timeout 1500ms exceeded.
  - locator resolved to <button id="add">إضافة رابط</button>
    - element is visible, enabled and stable
    - <div id="promo">…</div> intercepts pointer events
~~~

[[visible]] هنا معناها «له مقاس ومش مخفي»، مش «باين للعين». واليوزر عنده نفس الزحمة، بس عنده حل: يقفل الإعلان. فالاختبار يعمل زيه بالظبط: يقفله، وبعدين يدوس. (ولو الإعلان مالوش زرار قفل، ده باج في الصفحة.)

---

## الاختبارات بعد التصليح

~~~js tests/settings.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

const file = process.env.PAGE ?? "page.html";
test.beforeEach(({ page }) => page.goto(pathToFileURL(file).href));

test("saves the card", async ({ page }) => {
  await page.getByRole("button", { name: "حفظ", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("اتحفظ الكارت");
});

test("turns the mail switch on", async ({ page }) => {
  const mail = page.getByRole("checkbox", { name: "إشعارات الإيميل" });
  await mail.check();
  await expect(mail).toBeChecked();
});

test("adds a link", async ({ page }) => {
  await page.getByRole("button", { name: "إخفاء العرض" }).click();
  await page.getByRole("button", { name: "إضافة رابط" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف رابط");
});
~~~

ونسخة الصفحة المتصلّحة [[fixed.html]] فيها فرق واحد:

~~~css
.track { position: absolute; inset: 0; pointer-events: none; border-radius: 12px; background: #94a3b8; }
~~~

~~~text npx playwright test settings   (الصفحة القديمة)
  ok 1 tests\settings.spec.mjs:7:1 › saves the card (1.1s)
  x  2 tests\settings.spec.mjs:12:1 › turns the mail switch on (1.8s)
  ok 3 tests\settings.spec.mjs:18:1 › adds a link (761ms)
~~~

~~~text PAGE=fixed.html npx playwright test settings
  ok 1 tests\settings.spec.mjs:7:1 › saves the card (1.1s)
  ok 2 tests\settings.spec.mjs:12:1 › turns the mail switch on (228ms)
  ok 3 tests\settings.spec.mjs:18:1 › adds a link (245ms)
  3 passed (2.6s)
~~~

الاختبار التاني وقع على الصفحة القديمة، **وده الصح**: هو كده بيمسك الباج بدل ما يداريه.

## ميرجعش تاني

| القاعدة | بتمنع |
|---|---|
| بعد كل [[click()]] فيه [[expect]] على حاجة اتغيّرت | أخضر من غير ما حاجة تحصل |
| [[exact: true]] لأي اسم قصير («حفظ»، «حذف»، «تعديل») | المطابقة بالجزء |
| [[force: true]] ممنوعة من غير comment بيقول ليه | باج متداري |
| [[actionTimeout]] في الإعدادات | رسالة timeout من غير سبب |`,
          lines: [
            R`[[test]] و [[expect]] من Playwright: الـ [[expect]] ده بيستنى الشرط يتحقق.`,
            R`بيحوّل مسار ملف لعنوان [[file:///…]]، عشان نفتح الصفحة من غير سيرفر.`,
            R`الصفحة اللي هنختبرها، وتتغيّر من برّه: [[PAGE=fixed.html]].`,
            R`افتح الصفحة قبل كل اختبار، فكل واحد بيبدأ من حالة نضيفة.`,
            R`[[evaluate]] بتشغّل الدالة **جوه الصفحة** وبتدّيها العنصر نفسه.`,
            R`مكان العنصر ومقاسه على الشاشة دلوقتي.`,
            R`كل اللي موجودين في نقطة النص، اللي فوق الأول.`,
            R`اسم كل عنصر والـ id بتاعه لو ليه واحد، عشان الناتج يتقري.`,
            R`قفلة الدالة. بترجّع array من نصوص.`,
            R`اسم الاختبار بيقول النتيجة اللي اليوزر مستنيها.`,
            R`[[exact: true]]: «حفظ» بالظبط، مش «حفظ الكل». وبيستنى لحد ما يظهر.`,
            R`الدليل: الصفحة نفسها قالت إن **الكارت** هو اللي اتحفظ.`,
            R`قفلة الاختبار.`,
          ],
          sol: R`لو العنصر بتاعك أول واحد في [[stack]] ومع كده مفيش حاجة بتحصل، يبقى الضغطة وصلت والمشكلة في الكود: الـ handler متركّبش لسه، أو فيه error في الـ console. ساعتها بس افتح كود الزرار.

اتشغّل على Playwright 1.66.1 و Chrome المتسطب على ويندوز، بـ headless.`,
          practice: [
            { lvl: 'سريع', t: R`**اختار صح:** صفحة فيها كارتين، «قميص أطفال» وبعده «قميص»، وفي كل واحد زرار «تعديل». عايز تعديل «قميص» بالظبط. جرّب التلاتة: [[.first()]]، و [[filter({ hasText: "قميص" })]]، وفلتر على العنوان بـ [[exact]].

~~~html cards.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>المنتجات</title></head>
<body>
<article><h2>قميص أطفال</h2><button onclick="say('أطفال')">تعديل</button></article>
<article><h2>قميص</h2><button onclick="say('رجالي')">تعديل</button></article>
<p role="status"></p>
<script>const say = (t) => { document.querySelector("[role=status]").textContent = t; };</script>
</body>
</html>
~~~`, done: R`اتنين وقعوا وعارف ليه، والتالت كتب «رجالي».`, sol: R`~~~js tests/cards.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("cards.html").href));

test("first", async ({ page }) => {
  await page.getByRole("button", { name: "تعديل" }).first().click();
  await expect(page.getByRole("status")).toHaveText("رجالي");
});

test("filter by text", async ({ page }) => {
  await page.getByRole("article").filter({ hasText: "قميص" }).getByRole("button", { name: "تعديل" }).click();
});

test("filter by the exact heading", async ({ page }) => {
  const title = page.getByRole("heading", { name: "قميص", exact: true });
  await page.getByRole("article").filter({ has: title }).getByRole("button", { name: "تعديل" }).click();
  await expect(page.getByRole("status")).toHaveText("رجالي");
});
~~~

~~~text الناتج (مختصر)
  x  1 first                          Expected: "رجالي"   Received: "أطفال"
  x  2 filter by text                 strict mode violation: … resolved to 2 elements
  ok 3 filter by the exact heading
~~~

- [[.first()]] داس على الكارت الغلط من غير أي اعتراض. اللي مسكه هو سطر [[toHaveText]] بعده.
- [[hasText]] بيطابق جزء من النص هو كمان، و «قميص أطفال» جواها «قميص».
- [[filter({ has: title })]] معناها: «الـ article اللي **جواه** العنوان ده». والعنوان نفسه [[exact]]، فبيفضل كارت واحد.` },
            { lvl: 'تطبيق', t: R`**فحص عام:** اكتب اختبار واحد يلف على كل زراير ولينكات و inputs الصفحة، ويطلّع أي عنصر حاجة تانية واقفة فوق نقطة نصّه. شغّله على [[page.html]]. (انتبه: input جوه [[label]] مش متغطّي، الضغطة على الـ label بتوصله.)`, done: R`على الصفحة القديمة طلّع اتنين بالاسم ومين فوقهم.`, sol: R`~~~js tests/covered.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

const file = process.env.PAGE ?? "page.html";

test("nothing sits on top of a button", async ({ page }) => {
  await page.goto(pathToFileURL(file).href);
  await expect(page.locator("#save")).toBeVisible();
  const covered = await page.locator("button, a[href], input, select, textarea").evaluateAll((els) => els.flatMap((el) => {
    el.scrollIntoView({ block: "center" });
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return [];
    const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    if (el.contains(top) || top?.closest("label")?.control === el) return [];
    return [$__bt$__{el.id} <- $__{top?.tagName.toLowerCase()}.$__{top?.id || top?.className}$__bt];
  }));
  expect(covered).toEqual([]);
});
~~~

~~~text الناتج
    - Array []
    + Array [
    +   "mail <- span.track",
    +   "add <- div.promo",
    + ]
~~~

- [[toBeVisible]] في الأول عشان الزرار اللي بيتأخر يدخل في العدّ. من غيره الفحص بيلف على صفحة ناقصة ويقول تمام.
- [[scrollIntoView]] لازم: [[elementFromPoint]] بيرجّع [[null]] لأي نقطة برّه الشاشة، وكنت هتاخد إنذارات كدابة على كل اللي تحت.
- [[el.contains(top)]]: لو اللي فوق أيقونة **جوه** الزرار، دي تبعه.
- [[label.control]] هو الـ input اللي الـ label بيشغّله. على نسخة الـ [[label]] من الصفحة، [["mail"]] بيختفي من القايمة ويفضل [["add"]] لوحده.

[["add"]] هنا إنذار صحيح: الإعلان فعلًا مغطّي زرار شغل أول ما الصفحة تفتح. يا تنقله، يا تقرر إنه مقبول وتشيله من الفحص بسطر مكتوب فيه ليه.` },
            { lvl: 'تحدي', t: R`**إعلان بيظهر على مزاجه:** ساعات موجود وساعات لأ، فـ «اقفله الأول» بتقع لما ميكونش موجود. خلّي اختبار «إضافة رابط» يعدّي في الحالتين من غير [[if]] ومن غير [[force]]. اعمل [[nopromo.html]] (نفس الصفحة من غير الإعلان) وجرّب على الاتنين.`, done: R`نفس الملف أخضر على الصفحتين، وبيطبع إنه قفل الإعلان مرة في واحدة وصفر في التانية.`, sol: R`~~~js tests/banner.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test("adds a link, whatever the banner does", async ({ page }) => {
  const promo = page.getByRole("button", { name: "إخفاء العرض" });
  let closed = 0;
  await page.addLocatorHandler(promo, async () => { closed += 1; await promo.click(); });
  await page.goto(pathToFileURL(process.env.PAGE ?? "page.html").href);
  await page.getByRole("button", { name: "إضافة رابط" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف رابط");
  console.log("closed", closed);
});
~~~

~~~text على page.html
closed 1
  ok 1 tests\banner.spec.mjs:4:1 › adds a link, whatever the banner does (719ms)
~~~

~~~text مع PAGE=nopromo.html
closed 0
  ok 1 tests\banner.spec.mjs:4:1 › adds a link, whatever the banner does (645ms)
~~~

[[addLocatorHandler(locator, fn)]]: «قبل أي فعل أو [[expect]]، لو العنصر ده ظاهر، شغّل الدالة دي». ففيه شرط، بس Playwright هو اللي بيفحصه في الوقت الصح.

ليه مش [[if (await promo.isVisible())]]؟ لأنها بتبص مرة واحدة، والإعلان ممكن يظهر بعدها بلحظة. ومتستخدمش الطريقة دي لحاجة اليوزر المفروض يشوفها ويقرر فيها (رسالة تأكيد حذف مثلًا): كده بتخبّي خطوة من الـ flow.` },
          ],
          ref: [
            { t: "Playwright: Auto-waiting and actionability", url: "https://playwright.dev/docs/actionability" },
            { t: "Playwright: Locators, strictness and filtering", url: "https://playwright.dev/docs/locators#strictness" },
            { t: "Playwright: page.addLocatorHandler", url: "https://playwright.dev/docs/api/class-page#page-add-locator-handler" },
            { t: "MDN: Document.elementsFromPoint()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/elementsFromPoint" },
          ],
        },
        {
          cmd: "جرّب الإجابة الغلط الأول",
          title: R`تمارين بتقبل أي إجابة، والاختبار اللي بيجرّب الصح بس مش شايف`,
          pre: [{ to: "quality/401 للسبب الغلط", why: R`اختبار أخضر على كود مفيهوش الفحص أصلًا` }, "node/node --test"],
          learn: R`تكتب اختبار واحد يلف على كل تمارين الصفحة: كام إجابة غلط لازم تترفض، وبعدها كل إجابة صح لازم تتقبل، وتثبت إنه بيمسك مصحّح مكسور.`,
          out: R`مصحّح فيه ٣ باجات: اختبار «الصح بس» ٥ من ٥ أخضر. والاختبار الجديد بيطلّع بالاسم إيه الإجابات الغلط اللي اتقبلت.`,
          desc: R`صفحة تمارين Git: أكمل، واختار، ورتّب. قبل النشر لفّينا على كل تمرين وحطّينا الإجابة الصح، وكله قال «صح». نشرنا، وأول قارئ داس «صحّح» والخانة **فاضية**، والصفحة قالتله «صح».

اختبار الإجابة الصح بيسأل نص السؤال بس: «المصحّح بيقبل الصح؟». دالة سطرها الوحيد [[return true]] بتعدّيه. النص التاني، وهو شغلة المصحّح أصلًا: «بيرفض الغلط؟».`,
          example: R`for (const ex of EXERCISES) {
  test(ex.id, () => {
    const right = rightAnswers(ex);
    const accepted = wrongAnswers(ex).filter((bad) => grade(ex, bad) !== false);
    assert.deepEqual(accepted, [], "wrong answers were accepted");
    for (const good of right) assert.equal(grade(ex, good), true);
  });
}`,
          try: R`عندك أي دالة بترد بآه أو لأ (فحص إيميل، كوبون، صلاحية)؟ خلّيها ترجّع [[true]] على طول وشغّل اختباراتك. لو فضلت خضرا، مفيش اختبار بيجرّب الرفض.`,
          flag: "script",
          deep: {
            why: R`القارئ اللي إجابته الغلط اتقبلت مش هيشتكي: هيفتكر إنه فهم. ودي أسوأ غلطة في صفحة تعليم، ومفيش error ولا بلاغ هيقولك عليها.`,
            how: R`أي مصحّح دالة بترجّع آه أو لأ، فمحتاج الناحيتين. والغلط له أشكال كتير، فبنولّده بالكود حسب نوع التمرين:

- **أكمل:** فاضي، ومسافة، وأول حرف، والكلمة ناقصة حرف وزايدة حرف، وإجابة تمرين تاني.
- **اختار:** كل الاختيارات التانية، و «مختارش حاجة».
- **رتّب:** بالعكس، وأول اتنين متبدّلين، وناقص خطوة.

ولأنه بيلف على **البيانات**، التمرين اللي هتزوّده بكرة داخل في الفحص من غير ما تكتب سطر.`,
            when: R`أي صفحة فيها قايمة حاجات من نفس النوع: أسئلة، وفورم فيها قواعد لكل خانة، وكوبونات، وصلاحيات لكل دور. ولازم في الـ CI، مش مرة قبل النشر.`,
            mistakes: R`إجابة غلط واحدة من نوع [["xxx"]]: دي بيرفضها حتى المصحّح المكسور، والباج في اللي **قريب** من الصح. تجرّب الصح الأول وبس. لفّة على قايمة فاضية: صفر تمارين وكله أخضر. نوع جديد من غير توليد غلط يعدّي في سكوت (خلّيه يرمي error). و «غلط» متولّد طلع صح بالصدفة (آخر تمرين).`
          },
          teach: R`## الصفحة والمصحّح

~~~js exercises.js
const EXERCISES = [
  { id: "status", kind: "fill", q: "الأمر اللي بيعرض الملفات المتغيّرة: git ____", answer: ["status"] },
  { id: "branch", kind: "fill", q: "الأمر اللي بينقلك لفرع: git ____ main", answer: ["switch", "checkout"] },
  { id: "undo", kind: "choose", q: "عايز ترجّع commit اتعمله push. تستخدم إيه؟", options: ["git revert", "git reset --hard", "git clean"], answer: 0 },
  { id: "remote", kind: "choose", q: "أنهي أمر بيجيب الجديد من غير ما يدمجه؟", options: ["git pull", "git fetch"] },
  { id: "publish", kind: "order", q: "رتّب خطوات نشر تعديل", parts: ["git add .", "git commit", "git push"], answer: [0, 1, 2] },
];
if (typeof module !== "undefined") module.exports = { EXERCISES };
~~~

~~~js grade.js (القديم)
const clean = (s) => String(s ?? "").trim().toLowerCase();

function grade(ex, given) {
  if (ex.kind === "fill") return ex.answer.some((a) => a.includes(clean(given)));
  if (ex.kind === "choose") return given == ex.answer;
  if (ex.kind === "order") return [...given].sort().join() === [...ex.answer].sort().join();
}
if (typeof module !== "undefined") module.exports = { grade };
~~~

السطر الأخير في الملفين بيخلّي نفس الملف يشتغل في المكانين: في الصفحة بـ [[<script src>]] عادي، وفي Node بـ [[require]]. كده الاختبار بيجرّب **نفس الكود** اللي القارئ بيشغّله، مش نسخة منه.

اقرا [[grade]] تاني قبل ما تكمّل: شايف الباجات؟

## اختبار الصح بس

~~~js test/right.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EXERCISES } = require("../exercises.js");
const { grade } = require("../grade.js");

for (const ex of EXERCISES) {
  test($__bt$__{ex.id}: the right answer is accepted$__bt, () => {
    const right = ex.kind === "fill" ? ex.answer[0] : ex.answer;
    assert.equal(grade(ex, right), true);
  });
}
~~~

~~~text node --test test/right.test.js
✔ status: the right answer is accepted
✔ branch: the right answer is accepted
✔ undo: the right answer is accepted
✔ remote: the right answer is accepted
✔ publish: the right answer is accepted
ℹ pass 5
ℹ fail 0
~~~

---

## الخطوة ١: ولّد الغلط

~~~js answers.js
const { EXERCISES } = require("./exercises.js");

function rightAnswers(ex) {
  if (ex.answer === undefined) throw new Error($__bt$__{ex.id}: no answer in the data$__bt);
  return ex.kind === "fill" ? ex.answer : [ex.answer];
}

function wrongAnswers(ex) {
  if (ex.kind === "fill") {
    const word = ex.answer[0];
    const others = EXERCISES.filter((e) => e.kind === "fill" && e.id !== ex.id).flatMap((e) => e.answer);
    return ["", " ", word[0], word.slice(0, -1), word + "x", ...others];
  }
  if (ex.kind === "choose") return [undefined, ...ex.options.keys()].filter((i) => i !== ex.answer);
  if (ex.kind === "order") {
    const [a, b, ...rest] = ex.answer;
    return [[...ex.answer].reverse(), [b, a, ...rest], ex.answer.slice(0, -1), []];
  }
  throw new Error($__bt$__{ex.id}: no wrong answers for kind "$__{ex.kind}"$__bt);
}
module.exports = { rightAnswers, wrongAnswers };
~~~

- [[ex.options.keys()]] أرقام الاختيارات: 0 و 1 و 2.
- [[undefined]] في «اختار» معناها القارئ داس «صحّح» من غير ما يختار.
- آخر [[throw]]: نوع تمرين جديد محدش كتبله إجابات غلط لازم **يوقّع** الفحص، مش يعدّي منه.

## الخطوة ٢: الغلط الأول، وبعده الصح

~~~js test/all.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EXERCISES } = require("../exercises.js");
const { grade } = require("../grade.js");
const { rightAnswers, wrongAnswers } = require("../answers.js");

test("there is something to try", () => assert.ok(EXERCISES.length > 0));

for (const ex of EXERCISES) {
  test(ex.id, () => {
    const right = rightAnswers(ex);
    const accepted = wrongAnswers(ex).filter((bad) => grade(ex, bad) !== false);
    assert.deepEqual(accepted, [], "wrong answers were accepted");
    for (const good of right) assert.equal(grade(ex, good), true, $__btrefused: $__{good}$__bt);
  });
}
~~~

بنجمع كل الغلط اللي اتقبل ونقارنه بقايمة فاضية، بدل [[assert]] جوه اللفّة: كده الرسالة بتعرض **كله** مرة واحدة، مش أول واحد بس.

~~~text node --test test/all.test.js (مختصر)
✔ there is something to try
✖ status    wrong answers were accepted   actual: [ '', ' ', 's', 'statu' ]
✖ branch    wrong answers were accepted   actual: [ '', ' ', 's', 'switc' ]
✔ undo
✖ remote    Error: remote: no answer in the data
✖ publish   wrong answers were accepted   actual: [ [ 2, 1, 0 ], [ 1, 0, 2 ] ]
~~~

| التمرين | اللي حصل | السبب |
|---|---|---|
| [[status]] و [[branch]] | الخانة الفاضية صح | [["status".includes("")]] دايمًا [[true]]: السؤال معكوس |
| [[publish]] | أي ترتيب صح | [[sort()]] على الاتنين قبل المقارنة بتمسح الترتيب نفسه |
| [[remote]] | «مختارتش حاجة» صح | التمرين ناقص [[answer]]، و [[undefined == undefined]] |

[[remote]] أحسن مثال: الباج في **البيانات** مش في الكود. واختبار الصح بس قال عليه أخضر، لأنه خد الإجابة «الصح» [[undefined]] وقارنها بـ [[undefined]].

## الخطوة ٣: التصليح

~~~js grade.js
const clean = (s) => String(s ?? "").trim().toLowerCase();

function grade(ex, given) {
  if (ex.answer === undefined) throw new Error($__bt$__{ex.id}: no answer in the data$__bt);
  if (ex.kind === "fill") return ex.answer.includes(clean(given));
  if (ex.kind === "choose") return given === ex.answer;
  if (ex.kind === "order") return given.join() === ex.answer.join();
  throw new Error($__bt$__{ex.id}: unknown kind "$__{ex.kind}"$__bt);
}
if (typeof module !== "undefined") module.exports = { grade };
~~~

هنا [[ex.answer.includes(…)]] على **array**: «الكلمة دي واحدة من الإجابات؟»، ومطابقة كاملة. القديمة كانت [[includes]] على **نص**: «الكلام ده جزء منها؟». نفس الاسم وسؤالين مختلفين.

وفي [[exercises.js]] زوّدنا [[answer: 1]] لتمرين [[remote]].

~~~text الناتج
✔ there is something to try
✔ status
✔ branch
✔ undo
✔ remote
✔ publish
ℹ pass 6
ℹ fail 0
~~~

---

## الخطوة ٤: مرة على الصفحة نفسها

المصحّح سليم، بس فاضل اللي بينه وبين القارئ: الخانة والزرار والرسالة.

~~~html quiz.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>تمارين Git</title></head>
<body>
<main></main>
<script src="exercises.js"></script>
<script src="grade.js"></script>
<script>
for (const ex of EXERCISES.filter((e) => e.kind === "fill")) {
  const form = document.createElement("form");
  form.dataset.id = ex.id;
  form.innerHTML = $__bt<label>$__{ex.q} <input name="given"></label> <button>صحّح</button> <output></output>$__bt;
  form.onsubmit = (e) => {
    e.preventDefault();
    const ok = grade(ex, form.given.value);
    form.querySelector("output").textContent = ok ? "صح" : "جرّب تاني";
    form.querySelector("button").disabled = true;
  };
  document.querySelector("main").append(form);
}
</script>
</body>
</html>
~~~

~~~js page.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import data from "./exercises.js";
import answers from "./answers.js";

const fills = data.EXERCISES.filter((e) => e.kind === "fill");

test("a wrong answer is refused, then the right one is accepted", async ({ page }) => {
  await page.goto(pathToFileURL("quiz.html").href);
  await expect(page.locator("form[data-id]")).toHaveCount(fills.length);
  for (const ex of fills) {
    const form = page.locator($__btform[data-id="$__{ex.id}"]$__bt);
    for (const [given, say] of [[answers.wrongAnswers(ex)[3], "جرّب تاني"], [answers.rightAnswers(ex)[0], "صح"]]) {
      await form.getByRole("textbox").fill(given);
      await form.getByRole("button", { name: "صحّح" }).click();
      await expect(form.locator("output"), $__bt$__{ex.id}: $__{given}$__bt).toHaveText(say);
    }
  }
});
~~~

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testMatch: "page.spec.mjs",
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

~~~text npx playwright test
  x  1 page.spec.mjs:8:1 › a wrong answer is refused, then the right one is accepted
    TimeoutError: locator.click: Timeout 1500ms exceeded.
      - locator resolved to <button disabled>صحّح</button>
      - element is not enabled
~~~

باج رابع، ومبيبانش غير لما تكمّل بعد الغلط: بعد أي محاولة الزرار بيقفل، فاللي غلط **مش هيعرف يصلّح إجابته**. لو كنا جرّبنا الصح بس، أو كل إجابة في صفحة جديدة، مكانش هيظهر. التصليح سطر:

~~~js
form.querySelector("button").disabled = ok;
~~~

~~~text الناتج
  ok 1 page.spec.mjs:8:1 › a wrong answer is refused, then the right one is accepted (1.1s)
  1 passed (2.0s)
~~~

كل أشكال الغلط بتتجرّب في Node (أجزاء من الثانية)، وعلى الصفحة غلطة واحدة قريبة وإجابة صح لكل تمرين. و [[toHaveCount]] بيتأكد إن الصفحة رسمت كل التمارين، مش اختبرنا اللي ظهر منها.

## ميرجعش تاني

- [[node --test]] في الـ CI: أي تمرين جديد بيتفحص لوحده.
- المصحّح نفسه بيرمي error لو [[answer]] ناقصة أو النوع غريب. الأول كان بيرد من غير صوت.
- كل فترة اكسر المصحّح بالقصد وشوف الفحص بيقع (التمرين التالت).`,
          lines: [
            R`لفّة على البيانات نفسها: تمرين جديد = اختبار جديد من غير كود.`,
            R`اختبار لكل تمرين باسمه، فلما يقع تعرف أنهي واحد.`,
            R`الإجابات الصح. وبترمي error لو التمرين ناقص [[answer]].`,
            R`كل الغلط اللي **اتقبل**. [[!== false]] مش [[=== true]]: حتى [[undefined]] مش رفض.`,
            R`لازم القايمة فاضية. ولو لأ، الرسالة بتعرض الإجابات بنصّها.`,
            R`وبعدها كل صيغة صح، مش أول واحدة بس: [[switch]] و [[checkout]].`,
            R`قفلة الاختبار.`,
            R`قفلة اللفّة.`,
          ],
          sol: R`أكتر مكان هتلاقي فيه الباج ده: فحص اسمه [[isValid…]] أو [[can…]]، واختباراته كلها بتبدأ بـ «accepts». زوّد لكل واحدة أختها «refuses»، بأقرب حاجة غلط للصح.

اتشغّل على Node 24.22 و Playwright 1.66.1 و Chrome على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**نوع جديد:** تمرين «اختار كل الأوامر اللي مبتغيّرش حاجة»، والإجابة أكتر من واحدة. المصحّح: [[ex.answer.every((i) => given.includes(i))]]. اكتب الإجابات الغلط للنوع ده، وشوف أنهي واحدة بتعدّي منه.`, done: R`مسكت اتنين بيتقبلوا غلط، وصلّحت المصحّح.`, sol: R`~~~js multi.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");

const ex = { id: "safe", options: ["git status", "git log", "git clean -f", "git push --force"], answer: [0, 1] };

const gradeOld = (ex, given) => ex.answer.every((i) => given.includes(i));
const grade = (ex, given) => given.length === ex.answer.length && ex.answer.every((i) => given.includes(i));

function wrongAnswers(ex) {
  const all = [...ex.options.keys()];
  return [[], ex.answer.slice(1), all, all.filter((i) => !ex.answer.includes(i)), [...ex.answer, all.find((i) => !ex.answer.includes(i))]];
}

for (const [name, fn] of [["old", gradeOld], ["new", grade]]) {
  test(name, () => {
    assert.equal(fn(ex, [1, 0]), true);
    assert.deepEqual(wrongAnswers(ex).filter((bad) => fn(ex, bad)), []);
  });
}
~~~

~~~text الناتج (مختصر)
✖ old    actual: [ [ 0, 1, 2, 3 ], [ 0, 1, 2 ] ]
✔ new
~~~

القديم بيسأل «الصح موجود؟» ومبيسألش «ومفيش زيادة؟». فاللي يعلّم على **كل** المربعات ياخد صح في أي سؤال، ومنهم [[git push --force]]. مقارنة العدد بتقفلها.

و [[[1, 0]]] في الاختبار: نفس الاختيارات بترتيب تاني لازم تتقبل، لأن الترتيب هنا مالوش معنى.` },
            { lvl: 'تطبيق', t: R`**اكسر المصحّح بالقصد:** اكتب [[mutants.js]] فيه ٥ نسخ مكسورة من [[grade.js]] (بيقبل كله، وجزء من الكلمة، وأول حرف بس، وأي ترتيب، وبيرفض كله). كل نسخة شغّل عليها الاختبارين، واطبع مين مسكها. والملف يرجع زي ما كان حتى لو السكربت وقع.`, done: R`الاختبار الكامل مسك الخمسة، واختبار الصح بس مسك واحد.`, sol: R`~~~js mutants.js
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

const MUTANTS = [
  ["accept everything", /function grade\(ex, given\) \{/, "function grade(ex, given) { return true;"],
  ["part of the word", "ex.answer.includes(clean(given))", "ex.answer.some((a) => a.includes(clean(given)))"],
  ["first letter only", "ex.answer.includes(clean(given))", "ex.answer.some((a) => a[0] === clean(given)[0])"],
  ["any order", "given.join() === ex.answer.join()", "[...given].sort().join() === [...ex.answer].sort().join()"],
  ["refuse everything", /function grade\(ex, given\) \{/, "function grade(ex, given) { return false;"],
];
const file = "grade.js";
const good = fs.readFileSync(file, "utf8");
const passes = (suite) => spawnSync("node", ["--test", suite]).status === 0;

let survived = 0;
try {
  for (const [name, from, to] of MUTANTS) {
    const bad = good.replace(from, to);
    if (bad === good) throw new Error($__bt"$__{name}" changed nothing$__bt);
    fs.writeFileSync(file, bad);
    const right = passes("test/right.test.js"), all = passes("test/all.test.js");
    survived += all;
    console.log(name.padEnd(18), "right only:", right ? "missed" : "caught", "| all:", all ? "missed" : "caught");
  }
} finally {
  fs.writeFileSync(file, good);
}
process.exitCode = survived;
~~~

~~~text node mutants.js
accept everything  right only: missed | all: caught
part of the word   right only: missed | all: caught
first letter only  right only: missed | all: caught
any order          right only: missed | all: caught
refuse everything  right only: caught | all: caught
~~~

الجدول ده هو الدرس كله: اختبار الصح بس مبيمسكش غير المصحّح اللي **بيرفض** زيادة.

- [[finally]] بترجّع الملف الأصلي حتى لو حصل error في النص.
- [["changed nothing"]]: لو النص اللي بتدوّر عليه اتغيّر، [[replace]] مبتعملش حاجة في سكوت، والنسخة «المكسورة» تبقى سليمة.
- [[process.exitCode = survived]]: لو نسخة عدّت، الأمر بيقع في الـ CI.` },
            { lvl: 'تحدي', t: R`**«غلط» طلع صح:** تمرين ترتيب خطواته [[npm test]] ثم [[git add .]] ثم [[npm test]] تاني. ولّد «بالعكس» وشغّله على [[grade]]. المصحّح رفضه، والاختبار أخضر. القارئ شايف إيه؟ مين الغلطان: المولّد ولا المصحّح؟`, done: R`المصحّح بيقارن الكلام اللي القارئ شايفه، والمولّد مبيطلّعش ترتيب شكله صح.`, sol: R`~~~js twins.js
const { grade } = require("./grade.js");
const ex = { id: "retry", kind: "order", parts: ["npm test", "git add .", "npm test"], answer: [0, 1, 2] };

const show = (order) => order.map((i) => ex.parts[i]).join(" > ");
for (const given of [[0, 1, 2], [2, 1, 0], [1, 0, 2]]) {
  const byText = show(given) === show(ex.answer);
  console.log(show(given), "| grade:", grade(ex, given), "| by text:", byText);
}
~~~

~~~text الناتج
npm test > git add . > npm test | grade: true | by text: true
npm test > git add . > npm test | grade: false | by text: true
git add . > npm test > npm test | grade: false | by text: false
~~~

أول سطرين **نفس الكلام على الشاشة**، وواحد صح والتاني غلط: القارئ حط [[npm test]] التانية مكان الأولى، ومستحيل يعرف الفرق.

الغلطان الاتنين. المصحّح بيقارن أرقام القارئ مش شايفها، فالمقارنة لازم تبقى بالنص ([[show(given) === show(ex.answer)]]). والمولّد افترض إن «بالعكس» دايمًا غلط، فلازم يشيل أي ترتيب نصّه زي الصح: [[.filter((o) => show(o) !== show(ex.answer))]].

والفخ الأكبر: الاختبار كان **أخضر** وهو بيحرس الباج. فحص الغلط ممتاز لما الغلط يكون غلط فعلًا؛ أول ما تولّده بالكود، راجع عيّنة منه بعينك.` },
          ],
          ref: [
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
            { t: "MDN: String.prototype.includes()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes" },
            { t: "MDN: Array.prototype.includes()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes" },
            { t: "Playwright: Assertions", url: "https://playwright.dev/docs/test-assertions" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const word = "status";
const old = (s) => word.includes(s.trim()), now = (s) => ["status"].includes(s.trim());
for (const [name, f] of [["old", old], ["new", now]])
  console.log(name, JSON.stringify(["", "s", "statu", "statusx"].filter(f)), f("status"));
const sorted = (a, b) => [...a].sort().join() === [...b].sort().join();
console.log("order", sorted([2, 1, 0], [0, 1, 2]), [2, 1, 0].join() === [0, 1, 2].join());`, expect: [R`old ["","s","statu"] true`, R`new [] true`, R`order true false`] },
          ],
        },
        {
          cmd: "الصورة بايظة والصفحة سليمة",
          title: R`السكرين شوت الأوتوماتيك طالع مقصوص: قيس قبل ما تلمس الـ CSS`,
          pre: ["quality/الضغطة راحت لعنصر تاني", { to: "css/iframe sandbox و allow", why: R`[[sandbox]] بيمنع إيه، وليه مش هنشيله عشان صورة` }],
          learn: R`تعرف برقمين الصورة المقصوصة سببها الصفحة ولا المتصفح الأوتوماتيك، في حالتين مشهورتين: iframe على شاشة مكبّرة، وصورة موبايل من سطر الأوامر.`,
          out: R`صفحة سليمة، وصورتين غلط ليها: واحدة الكلام مختفي منها، وواحدة مقصوصة من اليمين. وبعدها نفس الصفحة متصوّرة صح، من غير ولا تعديل في الـ CSS.`,
          desc: R`سكربت بيصوّر الصفحات كل ليلة. طلّع صورة فيها كارت الفاتورة فاضي، وصورة تانية المفروض عرض موبايل 400 والكلام فيها مقصوص. أول رد فعل: نزوّد [[padding]] ونظبط العرض لحد ما الصورة تتعدل.

كان هيبوّظ الصفحة عند الناس، لأن الصفحة عندهم سليمة. الغلط في **الظروف اللي الأداة رسمت فيها الصفحة**: عرض تاني غير اللي انت طالبه. وده بيتعرف برقم واحد: [[innerWidth]] من جوه الصفحة.`,
          example: R`SCALE=1.25 node shot.mjs
SCALE=1 node shot.mjs
chrome --headless=new --window-size=400,600 --dump-dom "file:///C:/lab/card.html"
chrome --headless=new --window-size=600,300 --screenshot=C:/lab/wrapped.png "file:///C:/lab/narrow.html"`,
          try: R`في أي سكربت تصوير عندك، اطبع [[innerWidth]] من جوه الصفحة قبل الصورة. هو نفس الرقم اللي انت طالبه؟ ولو فيه iframe، اطبعه من جواه كمان.`,
          deep: {
            why: R`الصورة شكلها دليل قاطع، فمحدش بيشك فيها. وبتعدّل في CSS سليم عشان ترضي الأداة، والناس هي اللي بتدفع.`,
            how: R`الصفحة بتترسم على **عرض**، والصورة بتتاخد بـ **مقاس**. المفروض يبقوا زي بعض، وفيه حالتين بيفترقوا:

- **iframe معزول:** [[sandbox]] من غير [[allow-same-origin]] بيخلّي Chrome يشغّل الـ iframe في process لوحده. الأداة بتقلّد شاشة تكبيرها ١، والتقليد بيوصل للصفحة، والـ process التاني بيفضل حاسب بتكبير الجهاز.
- **شباك ضيق:** Chrome مبيصغّرش الشباك عن حوالي 500. فلما تطلب 400، الصفحة بتترسم على 504 والصورة بتتقص على 400.`,
            when: R`أي مرة الصورة الأوتوماتيك غير اللي في متصفحك. وقبل ما تعتمد على صور كمرجع مقارنة ([[toHaveScreenshot]]).`,
            mistakes: R`تعدّل الـ CSS عشان الصورة. تصدّق مقاس ملف الصورة: 400 بكسل عرض مش معناها إن الصفحة اترسمت على 400. تشيل [[sandbox]] من الـ iframe عشان الصورة تظبط، وده كان بيحميك. وتقيس من برّه الـ iframe بس: المكان والمقاس من برّه سليمين.`
          },
          teach: R`## المعمل

~~~html card.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<style>
  body { margin: 0; font: 20px system-ui; background: #f1f5f9; }
  h1 { margin: 0; padding: 16px; font-size: 20px; color: #fff; background: #0f766e; }
  p { margin: 0; padding: 16px; }
</style>
</head>
<body>
<h1>فاتورة رقم 41</h1>
<p>عرض الصفحة: <b></b></p>
<script>
const show = () => { document.querySelector("b").textContent = innerWidth + "px"; };
addEventListener("resize", show);
show();
</script>
</body>
</html>
~~~

~~~html page.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><style>
  body { margin: 0; padding: 20px; background: #fff; }
  iframe { display: block; width: 1240px; height: 260px; border: 0; }
</style></head>
<body><iframe id="f" sandbox="allow-scripts" src="card.html"></iframe></body>
</html>
~~~

الكارت بيكتب عرضه بنفسه، فالصورة هتقولنا الرقم.

~~~js shot.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const args = process.env.SCALE ? [$__bt--force-device-scale-factor=$__{process.env.SCALE}$__bt] : [];
const browser = await chromium.launch({ channel: "chrome", args });
const page = await browser.newPage({ viewport: { width: 1280, height: 320 } });
await page.goto(pathToFileURL("page.html").href);

const box = await page.locator("iframe").evaluate((el) => el.getBoundingClientRect().toJSON());
const inside = await page.frames()[1].evaluate(() => innerWidth);
console.log("iframe on the page:", box.width, "from x =", box.x);
console.log("width inside it:   ", inside);
console.log("ratio:             ", inside / box.width);

await page.screenshot({ path: $__btshot-$__{process.env.SCALE ?? "auto"}.png$__bt });
await browser.close();
~~~

[[--force-device-scale-factor=1.25]] بيقول للمتصفح «الشاشة دي مكبّرة 125%»، زي إعداد Display scale في ويندوز. كده نعمل الحالة على أي جهاز.

---

## الحالة ١: الكارت فاضي

الصورة على 1.25: الشريط الأخضر موجود، والكلام كله مختفي. وعلى 1 كله ظاهر.

الترتيب ده بيضيّق من برّه لجوه:

**١. مكان الـ iframe نفسه سليم؟** آه: عرضه 1240 وبيبدأ من 20. يبقى CSS الصفحة برّه الموضوع.

**٢. واللي جواه شايف عرض كام؟**

~~~text SCALE=1.25 node shot.mjs
iframe on the page: 1240 from x = 20
width inside it:    1550
ratio:              1.25
~~~

اللي جوه اترسم على 1550 في مكان عرضه 1240. الصفحة عربي، فالكلام بيبدأ من اليمين، يعني من عند بكسل 1550، **برّه** الجزء الباين. صفحة إنجليزي كانت هتبان سليمة تقريبًا، فالغلطة بتستخبى.

**٣. النسبة رقم معروف؟** 1550 ÷ 1240 = **1.25** بالظبط. ده رقم تكبير الشاشة، مش غلطة CSS. غلطات الـ CSS مبتطلعش نسب نضيفة كده.

**٤. أكّد من غير الأداة:** نفس التكبير، بـ Chrome نفسه من غير Playwright:

~~~bash
chrome --headless=new --force-device-scale-factor=1.25 --window-size=1280,320 \
  --screenshot=C:/lab/real.png "file:///C:/lab/page.html"
~~~

الصورة طلعت سليمة، والكارت كاتب [[1240px]]. يبقى اليوزر اللي شاشته 125% مش عنده مشكلة، والعيب في التقليد.

جرّبنا نغيّر حاجة واحدة كل مرة، والنتيجة:

| الـ iframe | تكبير المتصفح | تكبير الصفحة المقلّدة | العرض جواه |
|---|---|---|---|
| [[sandbox="allow-scripts"]] | 1.25 | 1 | **1550** |
| نفسه + [[allow-same-origin]] | 1.25 | 1 | 1240 |
| من غير [[sandbox]] | 1.25 | 1 | 1240 |
| [[sandbox="allow-scripts"]] | 1.25 | 1.25 | 1240 |
| [[sandbox="allow-scripts"]] | 1 | 1 | 1240 |

يعني محتاج الاتنين مع بعض: iframe معزول، وتكبيرين مختلفين.

### التصليح

خلّي الرقمين زي بعض، وثبّتهم بإيدك بدل ما الجهاز يقرر:

~~~js
const browser = await chromium.launch({ channel: "chrome", args: ["--force-device-scale-factor=1"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 320 }, deviceScaleFactor: 1 });
~~~

**اللي اترفض:** تعديل الـ CSS (هيبوّظ الصفحة عند الناس). و [[allow-same-origin]] «عشان الصورة»: مع [[allow-scripts]] الاتنين سوا على صفحة من نفس الموقع، اللي جوه يقدر يوصل لصفحتك ويشيل الـ [[sandbox]] نفسه.

---

## الحالة ٢: موبايل مقصوص

~~~bash
chrome --headless=new --window-size=400,300 --screenshot=C:/lab/narrow.png "file:///C:/lab/card.html"
~~~

الصورة طلعت 400 بكسل فعلًا، ومقصوصة من اليمين. والكارت كاتب جواها: **504px**. القياس على كذا عرض، بـ [[--dump-dom]] (بيطبع الصفحة بعد ما الـ JavaScript يشتغل):

~~~text ويندوز، Chrome 159
--window-size=400   عرض الصفحة: 504px
--window-size=480   عرض الصفحة: 504px
--window-size=520   عرض الصفحة: 504px
--window-size=600   عرض الصفحة: 582px
--window-size=1280  عرض الصفحة: 1262px
~~~

حاجتين هنا: فيه حد أدنى حوالي 500 (بيتغيّر شوية بين الأجهزة)، و [[--window-size]] مقاس **الشباك** مش الصفحة، فحتى 1280 مطلعتش 1280.

### التصليح: iframe بيعمل العرض

~~~html narrow.html
<!doctype html>
<meta charset="utf-8">
<style>body { margin: 0; } iframe { display: block; width: 400px; height: 300px; border: 0; }</style>
<iframe src="card.html"></iframe>
~~~

~~~bash
chrome --headless=new --window-size=600,300 --screenshot=C:/lab/wrapped.png "file:///C:/lab/narrow.html"
~~~

الشباك واسع، والصفحة جوه iframe عرضه 400، فالـ layout والـ media queries شغالين على 400 حقيقي. والكارت كاتب [[400px]].

ولو عندك Playwright أصلًا، مش محتاج اللفة دي: [[newPage({ viewport: { width: 400, height: 300 } })]] طلّعت [[400px]] على طول، لأنه بيقلّد مقاس الصفحة مش الشباك. وكذلك وضع الأجهزة في DevTools.

---

## القاعدة

| السؤال | الأمر | لو الإجابة غلط |
|---|---|---|
| الصفحة اترسمت على العرض اللي طلبته؟ | [[innerWidth]] من جوه | الأداة |
| والـ iframe؟ | [[innerWidth]] من **جواه** قصاد عرضه من برّه | الأداة، وبص على النسبة |
| متصفح حقيقي بنفس العرض بيعمل كده؟ | شوفها بإيدك | آه = الصفحة. لأ = الأداة |

التالت هو الحكم. لو العيب موجود في متصفح حقيقي بنفس العرض، ساعتها بس افتح الـ CSS.`,
          lines: [
            R`المتصفح تكبيره 125% والصفحة مقلّدة على 1: الحالة البايظة. النسبة هتطلع 1.25.`,
            R`الاتنين 1: النسبة 1 والصورة سليمة، من غير أي تعديل في الصفحة.`,
            R`[[--dump-dom]] بيطبع الـ HTML بعد التشغيل، فتقرا العرض الحقيقي اللي الصفحة كتبته: 504 مش 400.`,
            R`الحل من غير Playwright: شباك 600 وجواه iframe عرضه 400.`,
          ],
          sol: R`[[chrome]] هنا اسم مختصر. على ويندوز المسار الكامل [["/c/Program Files/Google/Chrome/Application/chrome.exe"]] في Git Bash، وزوّد [[--user-data-dir]] على فولدر مؤقت عشان ميدخلش في Chrome المفتوح عندك. ومسار الصورة لازم يبقى كامل.

اتشغّل على Chrome 159 headless و Playwright 1.66.1 على ويندوز. على جهازنا (125%) الـ headless بدأ من تكبير 1 لوحده من غير العلم، فلو سكربتك سليم على جهاز وبايظ على جهاز، دوّر على الفرق ده الأول.`,
          practice: [
            { lvl: 'سريع', t: R`**احسبها قبل ما تشغّل:** iframe معزول عرضه 1240. هيشوف كام جواه لو تكبير المتصفح 1.5 والصفحة المقلّدة 1؟ ولو المتصفح 1 والصفحة [[deviceScaleFactor: 1.25]]؟ ولو 1.5 و 1.25؟`, done: R`تلات أرقام، والقاعدة في سطر.`, sol: R`~~~text الناتج من التشغيل
1.5  و 1      1860
1    و 1.25    992
1.5  و 1.25   1488
~~~

القاعدة: العرض جواه = 1240 × (تكبير المتصفح ÷ تكبير الصفحة المقلّدة).

التانية أهمهم: طلع **أصغر** من مكانه (992)، فالكارت بيترسم كأنه على شاشة أضيق، وممكن يقلب على شكل التابلت من غير ما حد يفهم ليه. وبتحصل لما تطلب صور «Retina» بـ [[deviceScaleFactor: 2]] والمتصفح لسه على 1.` },
            { lvl: 'تطبيق', t: R`**حارس قبل الصورة:** دالة [[checkFrames(page)]] تلف على كل الـ iframes، وترمي error لو العرض من جوه غير العرض من برّه، والرسالة تقول النسبة. جرّبها على تكبير 1.25 و 1.`, done: R`وقفت على 1.25 برسالة فيها [[x1.25]]، وعدّت على 1.`, sol: R`~~~js guard.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

// throws when a frame was laid out at another width than its box on the page
export async function checkFrames(page) {
  for (const frame of page.frames().slice(1)) {
    const el = await frame.frameElement();
    const box = await el.evaluate((e) => e.clientWidth);
    const inside = await frame.evaluate(() => innerWidth);
    if (Math.abs(inside - box) > 1) throw new Error($__bt$__{frame.url().split("/").pop()}: box $__{box}px, inside $__{inside}px (x$__{(inside / box).toFixed(2)}): the picture is wrong, not the page$__bt);
  }
}

for (const scale of [1.25, 1]) {
  const browser = await chromium.launch({ channel: "chrome", args: [$__bt--force-device-scale-factor=$__{scale}$__bt] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 320 } });
  await page.goto(pathToFileURL("page.html").href);
  try { await checkFrames(page); console.log(scale, "ok"); }
  catch (e) { console.log(scale, e.message); }
  await browser.close();
}
~~~

~~~text node guard.mjs
1.25 card.html: box 1240px, inside 1550px (x1.25): the picture is wrong, not the page
1 ok
~~~

- [[page.frames()]] أولها الصفحة نفسها، فبنبدأ من بعدها. و [[frameElement()]] بيرجّع عنصر الـ [[<iframe>]] من برّه.
- [[clientWidth]] من غير الإطار، عشان [[border]] الـ iframe ميعملش إنذار كداب. والسماحية بكسل عشان التقريب.
- نادي عليها قبل كل [[screenshot]]: سكربت بيقف أحسن من مية صورة غلط محدش راجعها.` },
            { lvl: 'تحدي', t: R`**من غير مكتبات:** سكربت Node ياخد مسار Chrome، وملف، وكام عرض ([[320 400 768]])، ويطلّع صورة لكل عرض بـ layout حقيقي. استخدم حيلة الـ iframe، وفولدر profile مؤقت يتمسح في الآخر.`, done: R`٣ صور، وفي كل واحدة الكارت كاتب نفس الرقم اللي في اسمها.`, sol: R`~~~js widths.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , chrome, file, ...widths] = process.argv;
const profile = fs.mkdtempSync(path.resolve("profile-"));
for (const w of widths.map(Number)) {
  const wrapper = path.resolve($__btwrap-$__{w}.html$__bt);
  fs.writeFileSync(wrapper, $__bt<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{display:block;border:0}</style><iframe src="$__{path.basename(file)}" style="width:$__{w}px;height:600px"></iframe>$__bt);
  const run = (...extra) => execFileSync(chrome, ["--headless=new", $__bt--user-data-dir=$__{profile}$__bt, $__bt--window-size=$__{w + 200},600$__bt, ...extra, pathToFileURL(wrapper).href], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  run($__bt--screenshot=$__{path.resolve($__bt$__{w}.png$__bt)}$__bt);
  console.log(w, "->", $__bt$__{w}.png$__bt);
  fs.unlinkSync(wrapper);
}
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
~~~

~~~text الناتج
320 -> 320.png
400 -> 400.png
768 -> 768.png
~~~

فتحنا [[320.png]]: الكارت كاتب [[320px]]، والكلام كامل. وعلى يمينه مساحة بيضا، لأن الشباك أعرض من الـ iframe بـ 200.

- [[execFileSync]] بياخد الأمر والـ arguments منفصلين، فمسار فيه مسافات ([[Program Files]]) مبيتكسرش.
- صفحة الغلاف بتتكتب **جنب** الملف وانت واقف في فولدره، عشان [[src]] يوصله.
- [[maxRetries]]: على ويندوز Chrome بيقفل ملفاته بعد لحظة، فالمسح من أول مرة ممكن يقع.` },
          ],
          ref: [
            { t: "MDN: iframe sandbox", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox" },
            { t: "Playwright: Emulation", url: "https://playwright.dev/docs/emulation" },
            { t: "Chrome Headless mode", url: "https://developer.chrome.com/docs/chromium/headless" },
          ],
        }
      ]
    },
]);
