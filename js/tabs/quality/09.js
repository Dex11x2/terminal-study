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
        }
      ]
    },
]);
