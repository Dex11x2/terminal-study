// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "أول نسخة متختبرة",
      l: 1,
      n: "هتكتب لفورم الحجز اختبارات بتستخدمه زي إنسان، ومفيش نشر من غيرها.",
      items: [
        {
          cmd: "Vitest + Testing Library",
          title: "أول اختبار لكومبوننت: ارسمه، ودوّر عليه، واتأكد",
          desc: R`اختبار الكومبوننت بيعمل تلات حاجات: يرسمه في DOM وهمي ([[jsdom]] أو [[happy-dom]] جوه Node)، ويدوّر على العناصر زي ما المستخدم بيشوفها ([[screen.getByRole('button', { name: 'Increment' })]])، ويتأكد من النتيجة ([[toBeInTheDocument]] و [[toHaveTextContent]]).

الأدوات: Vitest بيشغّل الاختبارات ويفهم إعدادات Vite نفسها، و [[@testing-library/react]] بيرسم ويدّيك [[screen]]، و [[@testing-library/jest-dom]] بيضيف matchers للـ DOM. أوامر [[vitest]] نفسها (watch و run و coverage) في تاب «فحص الكود».`,
          example: R`// npm i -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()], test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] } })
// src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
afterEach(() => cleanup())
// src/components/Counter.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { it, expect } from 'vitest'
import { Counter } from './Counter'
it('starts at the given number and increments on click', () => {
  render(<Counter start={5} />)
  expect(screen.getByText('Count: 5')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
  expect(screen.getByText('Count: 6')).toBeInTheDocument()
})`,
          try: R`في مشروع الـ lab اعمل [[Counter]] بياخد [[start]] ويعرض [[Count: {count}]] وزرار Increment. ركّب الأدوات، واعمل الملفات التلاتة، وضيف [[scripts.test: "vitest"]]، وشغّل [[npm test]]. بعدين غيّر النص في الكومبوننت لـ [[Total: ]] واقرا رسالة الفشل: Testing Library بيطبع الـ DOM كله عشان تشوف إيه اللي اترسم فعلًا.`,
          flag: "script",
          deep: {
            why: R`الـ components بتتغير كل يوم: refactor، أو مكتبة جديدة، أو حد بيصلّح bug في مكان ويكسر مكان. اختبار بيرسم الكومبوننت ويضغط عليه بيقولك في ثواني إن «الزرار لسه بيزوّد» من غير ما تفتح المتصفح. وفي الـ take-home assignments، الاختبارات من أول الحاجات اللي المراجع بيدوّر عليها.`,
            how: R`Vitest بيشغّل كل ملف [[*.test.tsx]] في Node. [[environment: 'jsdom']] بيعمل [[window]] و [[document]] وهميين (مفيش رسم حقيقي ولا layout: أحجام العناصر كلها صفر). و [[happy-dom]] بديل أسرع بس أقل اكتمالًا، والاتنين بيتركّبوا لوحدهم كـ package. وبيقرا [[vite.config]] أو [[vitest.config.ts]]، فالـ aliases والـ plugin بتاع React شغالين من غير إعداد تاني.

[[render(<Counter />)]] بيعمل root جديد في [[document.body]] ويرسم فيه، و [[screen]] بيدوّر في [[document.body]] كله. و [[fireEvent.click]] بيبعت event واحد بس (الدرس الجاي بعد الجاي فيه user-event الأدق). و React Testing Library بيلف الـ render والـ events في [[act()]] لوحده، فالتحديثات بتتطبق قبل السطر اللي بعده.

ملف الـ setup بيتنفذ قبل كل ملف اختبار: [[@testing-library/jest-dom/vitest]] بيضيف [[toBeInTheDocument]] و [[toHaveValue]] و [[toBeDisabled]] و [[toHaveAttribute]] لـ expect. و [[cleanup()]] بيشيل اللي اترسم بعد كل اختبار: Testing Library بيعمل ده لوحده لو [[globals: true]]، ومن غيرها لازم تكتبه، وإلا عناصر الاختبار الأول هتفضل موجودة في التاني وتلاقي «Found multiple elements».

ولو هتستخدم [[describe]] و [[it]] من غير import، ضيف [[globals: true]] في الـ config و [["types": ["vitest/globals", "@testing-library/jest-dom"]]] في tsconfig.`,
            when: R`أي component فيه منطق: شروط عرض، أو فورم، أو حالات loading و error، أو حسابات. الكومبوننت اللي بيعرض props وخلاص ممكن ميستاهلش. وابدأ بالأجزاء اللي لو باظت هتكلّف فلوس (الـ checkout، والتسجيل، والصلاحيات).`,
            mistakes: R`تختبر تفاصيل التنفيذ: قيمة state جوه الكومبوننت أو اسم دالة داخلية، فأي refactor يكسر الاختبار والسلوك لسه صح. وتنسى [[environment: 'jsdom']] فتاخد [[document is not defined]]. وتنسى ملف الـ setup فـ [[toBeInTheDocument]] مش موجودة. و [[container.querySelector('.btn-primary')]] بدل [[getByRole]]: الكلاس بيتغير مع كل تعديل ديزاين. وتفتكر إن jsdom بيرسم: أي حاجة معتمدة على الأحجام (virtual lists، و charts، و IntersectionObserver) مش هتشتغل فيه، ودي مكانها اختبار في متصفح حقيقي.`
          },
          teach: R`## الفكرة: ٣ ملفات، وكل اختبار ٣ خطوات

المثال فيه ٣ ملفات ورا بعض: إعداد Vitest ([[vitest.config.ts]])، وملف بيتنفذ قبل الاختبارات ([[src/test/setup.ts]])، والاختبار نفسه ([[Counter.test.tsx]]). والكومبوننت [[Counter]] موجود في الـ solCode. اتشغّل في مشروع Vite + React 19.3 بـ Vitest 5.0 و jsdom 30 و @testing-library/react 16.3 و @testing-library/jest-dom 7.0، على ويندوز.

---

## ١. التركيب: [[npm i -D ...]]

~~~powershell
npm i -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
~~~

[[-D]] = [[--save-dev]]: المكتبات دي بتتسجّل في [[devDependencies]]، يعني للتطوير بس ومش بتدخل في الموقع اللي بيتنشر.

| المكتبة | دورها |
|---|---|
| [[vitest]] | بيلاقي ملفات الاختبار ويشغّلها ويطبع النتيجة |
| [[jsdom]] | متصفح «وهمي» مكتوب بـ JavaScript: فيه [[document]] و [[window]] جوه Node |
| [[@testing-library/react]] | بيدّيك [[render]] اللي بيرسم الـ component، و [[screen]] اللي بيدوّر في الصفحة، و [[fireEvent]] اللي بيبعت events |
| [[@testing-library/dom]] | الأساس اللي react بيعتمد عليه (لازم يتركّب معاه) |
| [[@testing-library/jest-dom]] | بيضيف لـ [[expect]] matchers خاصة بالـ DOM زي [[toBeInTheDocument]] و [[toHaveTextContent]] |
| [[@testing-library/user-event]] | للدرس بعد الجاي |

---

## ٢. [[vitest.config.ts]]

~~~text vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()], test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] } })
~~~

- [[defineConfig]] من [[vitest/config]] (مش من [[vite]]): نفس دالة Vite بس TypeScript بيعرف فيها خانة [[test]].
- [[plugins: [react()]]]: نفس الـ plugin بتاع Vite، عشان JSX يتحوّل صح.
- [[environment: 'jsdom']]: شغّل الاختبارات جوه DOM وهمي. الافتراضي [[node]]، ومفيهوش [[document]].
- [[setupFiles]]: ملفات تتنفذ قبل كل ملف اختبار.

جربنا نشغّل نفس الاختبار بـ [[--environment node]]:

~~~text الناتج
× starts at the given number and increments on click
ReferenceError: document is not defined
~~~

## ٣. [[setup.ts]]

~~~text src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
afterEach(() => cleanup())
~~~

- السطر الأول import من غير أسماء: بيشغّل ملف بيضيف matchers جديدة لـ [[expect]] بتاع Vitest. من غيره:

~~~text الناتج (من غير setupFiles)
× starts at the given number and increments on click
Error: Invalid Chai property: toBeInTheDocument
~~~

Chai هي مكتبة الـ assertions اللي جوه [[expect]] بتاع Vitest، وبتقولك إنها متعرفش الـ matcher ده.

- [[afterEach(() => cleanup())]]: بعد كل اختبار ([[it]]) شيل كل اللي [[render]] رسمه. عملنا ملف فيه اختبارين كل واحد بيرسم Counter، من غير الـ cleanup:

~~~text الناتج (من غير cleanup)
× second
TestingLibraryElementError: Found multiple elements with the role "button"
~~~

الـ Counter بتاع الاختبار الأول لسه في الـ DOM، فبقى فيه زرارين.

---

## ٤. الاختبار سطر سطر

~~~text Counter.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { it, expect } from 'vitest'
import { Counter } from './Counter'
~~~

- [[render]]: يرسم component في [[document.body]].
- [[screen]]: object فيه دوال بحث بتدوّر في [[document.body]] كله.
- [[fireEvent]]: يبعت event للعنصر.
- [[it(name, fn)]]: اختبار واحد. الاسم جملة بتوصف السلوك، وهي اللي بتظهر في الناتج.
- [[expect(x)]]: «اتأكد إن x ...»، وبعده الـ matcher.

~~~text Counter.test.tsx
render(<Counter start={5} />)
~~~

**الخطوة ١: ارسم.** نفس الـ JSX اللي هتكتبه في التطبيق.

~~~text Counter.test.tsx
expect(screen.getByText('Count: 5')).toBeInTheDocument()
~~~

**الخطوة ٢: دوّر واتأكد.** [[getByText]] بيدوّر على عنصر النص بتاعه كله «Count: 5». ولو ملقاش بيرمي error على طول، فالاختبار يفشل هنا. و [[toBeInTheDocument()]] بيتأكد إنه جوه الصفحة.

> في الـ DOM الـ [[<p>]] ده فيه text nodes اتنين: «Count: » و «5» (لأن [[{count}]] حتة لوحدها في JSX). [[getByText]] بيقارن بالنص الكامل للعنصر، فبيلاقيه عادي.

~~~text Counter.test.tsx
fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
expect(screen.getByText('Count: 6')).toBeInTheDocument()
~~~

**الخطوة ٣: اعمل حاجة واتأكد من النتيجة.** [[getByRole('button', { name: 'Increment' })]] يعني «زرار اسمه Increment»، زي ما المستخدم أو قارئ الشاشة يشوفه. [[fireEvent.click]] بيدوسه، و Testing Library بيستنى React تطبّق التحديث قبل السطر اللي بعده، فالنص بقى 6.

---

## ٥. التشغيل

~~~powershell
npx vitest run src/components/Counter.test.tsx --reporter=verbose
~~~

[[run]]: شغّل مرة واحدة واخرج (من غيرها [[vitest]] بيفضل شغال ويعيد مع كل حفظ: watch). و [[--reporter=verbose]]: اعرض كل اختبار باسمه.

~~~text الناتج
 ✓ src/components/Counter.test.tsx > starts at the given number and increments on click 118ms
 Test Files  1 passed (1)
      Tests  1 passed (1)
   Duration  1.26s (environment 69%, setup 15%, tests 11%, transform 4%, import 1%)
~~~

اللي يلفت النظر في [[Duration]]: ٦٩٪ من الوقت راح في تجهيز jsdom، والاختبار نفسه ١١٪.

### لما الاختبار يفشل

غيّرنا النص في الكومبوننت لـ [[Total: ]]:

~~~text الناتج
 FAIL  src/components/Counter.test.tsx > starts at the given number and increments on click
TestingLibraryElementError: Unable to find an element with the text: Count: 5. ...
<body>
  <div>
    <div>
      <p>
        Total:
        5
      </p>
      <button>
        Increment
      </button>
    </div>
  </div>
</body>
 ❯ src/components/Counter.test.tsx:6:17
      6|   expect(screen.getByText('Count: 5')).toBeInTheDocument()
       |                 ^
~~~

Testing Library طبع الـ DOM اللي اترسم فعلًا، و Vitest شاور على السطر اللي فشل. الـ [[<div>]] الخارجي ده اللي [[render]] عمله وحط الكومبوننت جواه.

---

## ٦. الـ solCode

[[Counter]] نفسه: [[useState(start)]] بقيمة أولى من الـ prop، و [[{ start = 0 }]] معناها لو الـ prop مجاش خده 0، و [[start?: number]] الـ [[?]] معناها إن الـ prop اختياري. و [[setCount(c => c + 1)]] بياخد القيمة الحالية ويزوّدها.

وفي [[package.json]]: [["test": "vitest"]] بيخلي [[npm test]] يشغّله في وضع watch، و [["test:run": "vitest run"]] للـ CI.

---

## الخلاصة

| الخطوة | الكود |
|---|---|
| ارسم | [[render(<Counter start={5} />)]] |
| دوّر زي المستخدم | [[screen.getByRole('button', { name: 'Increment' })]] و [[getByText]] |
| اعمل حاجة | [[fireEvent.click(...)]] |
| اتأكد | [[expect(...).toBeInTheDocument()]] |

| الخطأ | السبب |
|---|---|
| [[document is not defined]] | خانة [[environment: 'jsdom']] ناقصة من [[vitest.config.ts]]، فالاختبار شغال في Node من غير DOM |
| [[Invalid Chai property: toBeInTheDocument]] | ملف الـ setup مش متسجّل أو ناقصه import الـ jest-dom |
| [[Found multiple elements]] بين اختبارين | الـ cleanup ناقص |`,
          lines: [
            R`بنجيب [[defineConfig]] من [[vitest/config]] مش من [[vite]]، عشان TypeScript يعرف خانة [[test]] ويكمّلها لك. ده ملف [[vitest.config.ts]] جنب [[package.json]]، وبيتقري قبل أي اختبار.`,
            R`نفس الـ plugin اللي Vite بيستخدمه عشان يحوّل JSX و TSX. من غيره ملف الاختبار اللي فيه [[<Counter />]] مش هيتفهم، أو هيتحوّل بإعدادات مختلفة عن التطبيق الحقيقي.`,
            R`[[plugins]] زي التطبيق. [[environment: 'jsdom']] بيدّي كل اختبار [[document]] و [[window]] وهميين جوه Node؛ من غيرها [[render]] هيرمي [[document is not defined]]. و [[setupFiles]] ملف بيتنفذ قبل كل ملف اختبار، فيه الإعداد اللي كل الاختبارات محتاجاه.`,
            R`ده أول سطر في ملف الـ setup: بيضيف لـ [[expect]] matchers للـ DOM زي [[toBeInTheDocument]] و [[toHaveTextContent]] و [[toBeDisabled]]. لازم المسار اللي آخره [[/vitest]] عشان يتسجّل في expect بتاع Vitest؛ من غيره هتشوف [[Invalid Chai property: toBeInTheDocument]].`,
            R`[[cleanup]] بيشيل كل اللي [[render]] رسمه من الـ [[document]]. Testing Library بتناديه لوحدها بس لو [[afterEach]] موجودة كـ global (يعني [[globals: true]] في الإعداد)؛ هنا مش مفعّلة فبننادي إحنا.`,
            R`[[afterEach]] بتسجّل دالة تتنفذ بعد كل اختبار. لازم import صريح من [[vitest]] لأننا مش مفعّلين [[globals]].`,
            R`بعد كل اختبار الـ DOM يرجع فاضي. من غيره الـ components من الاختبار اللي فات بتفضل مرسومة، فاختبار تاني بيدوّر على نفس الزرار يلاقي اتنين ويرمي [[Found multiple elements]].`,
            R`ده أول ملف الاختبار نفسه. [[render]] بيرسم الـ component في الـ document الوهمي، و [[screen]] فيه دوال البحث على الصفحة كلها ([[getByText]] و [[getByRole]] وغيرهم)، و [[fireEvent]] بيبعت event واحد لعنصر زي click.`,
            R`[[it]] بتعرّف اختبار واحد باسم ودالة، و [[expect]] بتاخد قيمة وتتأكد منها بـ matcher؛ لو مطلعتش زي المتوقع الاختبار يفشل ويقولك المتوقع والفعلي.`,
            R`الـ component اللي بنختبره، بنعمله import زي ما التطبيق بيعمل. الاختبار بيتعامل معاه من برا بس: يرسمه ويدوس عليه ويبص على الشاشة، من غير ما يقرا الـ state بتاعته.`,
            R`اسم الاختبار جملة بتوصف السلوك اللي المستخدم يشوفه، فلما يفشل تقرا في الـ output بالظبط إيه اللي اتكسر. والدالة اللي بعده هي جسم الاختبار.`,
            R`بيرسم [[Counter]] بـ prop [[start]] قيمته 5 جوه [[document.body]]. [[render]] ملفوف في [[act]]، فبعد السطر ده العنصر موجود والـ effects اتنفذت.`,
            R`[[getByText]] بيدوّر على عنصر نصه [[Count: 5]] بالظبط، ولو ملقاهوش بيرمي error فورًا فالاختبار يفشل هنا ومعاه شكل الـ DOM في الرسالة. و [[toBeInTheDocument]] بتأكد إنه فعلًا جوه الصفحة.`,
            R`[[getByRole]] بيلاقي الزرار بدوره ([[button]]) واسمه اللي قارئ الشاشة بيقوله، زي ما المستخدم بيلاقيه، مش بـ class أو id ممكن يتغيروا. و [[fireEvent.click]] بيبعت click واحد عليه، فالـ handler يشتغل والـ state يتغير.`,
            R`بعد الضغط بندوّر من جديد على النص الجديد. [[fireEvent]] ملفوف في [[act]]، فالـ re-render خلص قبل السطر ده ومش محتاج تستنى.`,
            R`قفلة الاختبار [[it]].`,
          ],
          sol: R`[[npm test]] المفروض يطبع ملف واحد واختبار واحد passed، ويفضل شغال (watch). لما تغيّر النص لـ [[Total:]]، الاختبار بيفشل بـ «Unable to find an element with the text: Count: 5» وتحته الـ DOM اللي اترسم فعلًا ([[<p>Total: 5</p>]])، فتعرف على طول هل المشكلة في الكومبوننت ولا في الاختبار.

لو شفت «document is not defined» فالـ environment ناقصة. ولو «Invalid Chai property: toBeInTheDocument» فالـ setup file مش متسجّل أو مش بيعمل import لـ [[jest-dom/vitest]].`,
          solCode: R`// src/components/Counter.tsx
import { useState } from 'react'

export function Counter({ start = 0 }: { start?: number }) {
  const [count, setCount] = useState(start)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  )
}
// package.json
// "scripts": { "test": "vitest", "test:run": "vitest run" }`
        },
        {
          cmd: "textarea بتاكل الـ Enter والمسافات",
          title: R`خانة «سطر لكل عنصر» بتاكل الـ Enter والمسافات، والاختبار بيقول إنها شغالة`,
          pre: ["react/controlled input", "react/derived state"],
          learn: R`تعمل خانة قايمة بتتكتب فيها براحتك وتتحفظ نضيفة، وتعرف ليه [[fill]] في الاختبار بيعدّي على خانة محدش يقدر يكتب فيها.`,
          out: R`نفس الخانة: [[fill]] بيدّي سطرين سليمين، والكيبورد بيدّي [[2eggsmilk]].`,
          desc: R`فورم وصفات، وخانة المكوّنات: «كل مكوّن في سطر». اختبار Playwright أخضر من أول يوم. أول واحد جرّب يضيف وصفة كتب [[2 eggs]]، وداس Enter، وكتب [[milk]]. اللي ظهر قدامه: [[2eggsmilk]].

مفيش خطأ في الـ Console. الخانة بتمسح المسافة والـ Enter وانت بتدوسهم.`,
          example: R`<textarea
  value={lines.join("\n")}
  onChange={(e) => onChange(e.target.value.split("\n"))}
/>`,
          try: R`في أي فورم عندك فيه [[trim()]] أو [[filter(Boolean)]] أو تنسيق رقم جوه [[onChange]]: اكتب بالكيبورد حرف حرف، وفي النص مسافة وسطر فاضي. اللي كتبته هو اللي ظهر؟`,
          flag: "script",
          deep: {
            why: R`الـ controlled input قيمته بترجع من الـ state مع كل حرف. فأي تنضيف في [[onChange]] مش بيحصل «بعد» الكتابة، بيحصل **في نصها**.`,
            how: R`وانت بتكتب، النص بيعدّي على حالات ناقصة: سطر لسه فاضي، ومسافة لسه مجاش بعدها حرف. التنضيف شايفهم زبالة وبيشيلهم، و React بترسم الناتج مكان اللي كتبته.

والحل نفس قاعدة السحب والجذب (تاب js): خزّن **المصدر** زي ما اتكتب، واحسب النضيف لما تحتاجه: وقت الحفظ.`,
            when: R`قوايم سطر بسطر، تاجات بفاصلة، أرقام تليفون، مبالغ بفواصل، أكواد بحروف كبيرة.`,
            mistakes: R`تختبر بـ [[fill]] بس. تعمل state تانية للنص وتزامنها مع القايمة بـ [[useEffect]]: مصدرين للحقيقة، وواحد هيسبق. وتنسى تنضّف خالص، فيتحفظ سطر فاضي في الآخر.`
          },
          teach: R`## الخانتين جنب بعض

~~~js lines.js
// تنضيف القايمة: بيتنادى وقت الحفظ بس
export const cleanLines = (lines) => lines.map((line) => line.trim()).filter(Boolean);
~~~

~~~jsx App.jsx
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { cleanLines } from "./lines.js";

function EatsKeys({ lines, onChange }) {
  return (
    <textarea
      id="bad"
      rows={4}
      value={lines.join("\n")}
      onChange={(e) => onChange(cleanLines(e.target.value.split("\n")))}
    />
  );
}

function KeepsKeys({ lines, onChange }) {
  return (
    <textarea
      id="good"
      rows={4}
      value={lines.join("\n")}
      onChange={(e) => onChange(e.target.value.split("\n"))}
    />
  );
}

function RecipeForm() {
  const [bad, setBad] = useState([]);
  const [good, setGood] = useState([]);
  const [saved, setSaved] = useState("");

  function save(event) {
    event.preventDefault();
    setSaved(JSON.stringify({ bad, good: cleanLines(good) }));
  }

  return (
    <form onSubmit={save}>
      <label>بتاكل: <EatsKeys lines={bad} onChange={setBad} /></label>
      <label>سليمة: <KeepsKeys lines={good} onChange={setGood} /></label>
      <button>احفظ</button>
      <output>{saved}</output>
    </form>
  );
}

createRoot(document.querySelector("#root")).render(<RecipeForm />);
~~~

الفرق بينهم كلمة واحدة في [[onChange]]: الأولى بتنادي [[cleanLines]] مع كل حرف، والتانية بتقسّم بس.

---

## التضييق: الخانة شغالة ولا لأ؟

الاختبار بيقول أيوه واليوزر بيقول لأ. جرّبت الطريقتين على الخانتين:

~~~text
                      بتاكل                سليمة
fill("2 eggs\nmilk")  "2 eggs\nmilk"       "2 eggs\nmilk"
كتابة بالكيبورد       "2eggsmilk"          "2 eggs\nmilk "
~~~

[[fill]] بيحط النص كله مرة واحدة، فـ [[onChange]] بيتنادى **مرة** على نص كامل ونضيف. الكيبورد بيناديها ١٢ مرة، وكل مرة النص ناقص:

| دست | الخانة فيها | بعد [[cleanLines]] |
|---|---|---|
| [[2]] | [[2]] | [[2]] |
| مسافة | [[2␣]] | [[2]]، المسافة في الآخر راحت |
| [[e]] | [[2e]] | [[2e]] |
| … | | |
| Enter | [[2eggs⏎]] | [[2eggs]]، السطر الفاضي راح |

مفيش طريقة تكتب بيها مسافة: كل مسافة بتبقى آخر حرف لحظة ما بتتكتب.

---

## الحل

- الـ state فيها السطور **زي ما اتكتبت**: [[e.target.value.split("\n")]]. و [[join("\n")]] بيرجّع نفس النص بالحرف، فالخانة مبتحسّش بحاجة.
- [[cleanLines(good)]] في [[save]]، مرة واحدة.

~~~text بعد «احفظ»
{"bad":["2eggsmilk"],"good":["2 eggs","milk"]}
~~~

المسافة اللي بعد [[milk]] راحت في الحفظ، من غير ما تضايق حد وهو بيكتب.

**ولو عايز تعرض العدد وهو بيكتب** («٣ مكوّنات»)، احسبه: [[cleanLines(lines).length]]. متخزّنوش.

**اللي اترفض:** [[useState]] للنص و [[useState]] للقايمة و [[useEffect]] بينهم. شغال، بس لو القايمة اتغيّرت من برّه (زرار «امسح الكل»)، هتلاقي نفسك بتزامن في الاتجاهين.

---

## المنع

اختبار بكيبورد حقيقي لأي خانة فيها منطق في [[onChange]]:

~~~js Playwright
await page.getByLabel("المكوّنات").click();
await page.keyboard.type("2 eggs");
await page.keyboard.press("Enter");
await page.keyboard.type("milk");
await expect(page.getByLabel("المكوّنات")).toHaveValue("2 eggs\nmilk");
~~~

وفي Testing Library نفس الفرق: [[userEvent.type]] بيكتب حرف حرف، و [[fireEvent.change]] زي [[fill]].`,
          lines: [
            R`خانة نص بكذا سطر. قيمتها كلها جاية من الـ props، فهي controlled.`,
            R`القايمة بتتحوّل لنص، كل عنصر في سطر. لازم ترجّع نفس اللي اتكتب بالحرف.`,
            R`تقسيم بس. من غير [[trim]] ومن غير [[filter]]: السطر الفاضي ده المستخدم لسه هيكتب فيه.`,
            R`في React الـ textarea بتتقفل كده، والنص بييجي في [[value]] مش بين الوسمين زي HTML.`,
          ],
          sol: R`أشهر واحدة هتلاقيها: خانة سعر فيها [[Number(e.target.value)]] جوه [[onChange]]. اكتب [[12.5]]: لحظة النقطة، [[Number("12.")]] بترجّع [[12]]، والنقطة بتختفي، فبتبقى [[125]].

(في [[type="number"]] المتصفح بيداري الحالة دي شوية. في [[type="text"]] بتبان على طول.)

اتشغّل في React 19.3 مبني بـ esbuild، في Chrome.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** خانة كود خصم: [[onChange={(e) => setCode(e.target.value.trim().toUpperCase())}]]. دي بتكسر الكتابة؟ فكّر في [[trim]] لوحدها و [[toUpperCase]] لوحدها.`, done: R`فرّقت بين الاتنين، وقلت كل واحدة بتضايق إمتى.`, sol: R`كود الخصم مفيهوش مسافات أصلًا، فـ [[trim]] هنا **مبتكسرش**، وبتفيد: اللي نسخ [[" SAVE10"]] من رسالة هيتقبل منه.

[[toUpperCase]] مبتضيّعش ولا حرف، فاللي بيكتب من الأول للآخر مش هيحس بحاجة. بس ليها مضايقة تانية: النص اللي راجع غير اللي في الخانة، فالمتصفح بيرمي المؤشر **لآخر الخانة**. كتبت [[save10]]، ورجعت لأولها، وكتبت [[xyz]]:

~~~text
متوقع: XYZSAVE10
طلع:   XSAVE10YZ
~~~

**القاعدة مش «ممنوع تلمس القيمة»:** اسأل «فيه نص ناقص صحيح، التنضيف ده بيمسحه؟». في الكود لأ. في اسم من كلمتين أيوه: المسافة اللي في النص كانت آخر حرف في لحظة ما.

والأنضف: خزّن اللي اتكتب زي ما هو، و [[style={{ textTransform: "uppercase" }}]] للشكل، و [[trim().toUpperCase()]] وقت الإرسال. المؤشر بيفضل مكانه.` },
            { lvl: 'تطبيق', t: R`**ابني:** خانة تاجات بفاصلة: «سفر، أكل، تصوير». تحتها الشارات بتظهر وانت بتكتب، والحفظ من غير فراغات ولا تكرار. القارئ ممكن يكتب الفاصلة العربي [[،]] أو الإنجليزي.`, done: R`بتكتب «سفر، أكل» بالكيبورد براحتك، والشارات اتنين، والفاصلة في الآخر مبتعملش شارة فاضية.`, sol: R`~~~jsx Tags.jsx
import { useState } from "react";

const toTags = (text) => [...new Set(text.split(/[,،]/).map((t) => t.trim()).filter(Boolean))];

export function Tags({ onSave }) {
  const [text, setText] = useState("");
  const tags = toTags(text);
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(tags); }}>
      <input aria-label="التاجات" value={text} onChange={(e) => setText(e.target.value)} />
      {tags.map((tag) => <span key={tag}>{tag}</span>)}
      <button>احفظ</button>
    </form>
  );
}
~~~

~~~text toTags على حالات صعبة (Node)
"سفر، أكل" → [ 'سفر', 'أكل' ]
"سفر، " → [ 'سفر' ]
"سفر,سفر ، أكل,," → [ 'سفر', 'أكل' ]
"  " → []
~~~

- الـ state هي **النص**، والشارات بتتحسب مع كل render (درس «derived state»).
- [[[,،]]] في الـ regex: أي واحدة من الفاصلتين.
- [[new Set]] بيشيل المكرر، ومن غيره الـ [[key]] هيتكرر و React هتشتكي.` },
            { lvl: 'تحدي', t: R`**لصقة واحدة بدل ٤٠ فورم:** أخصائية عندها استبيان ٤٠ سؤال في ورقة. اكتب [[parseQuestions(text)]]: السطر العادي سؤال، واللي يبدأ بـ [[-]] اختيار للي فوقه، و [[= 3]] في آخره درجته. الترقيم في أول السؤال بيتشال، والأرقام ممكن تبقى عربي. وخد بالك: «أقل من ٥ ساعات» تفضل زي ما هي.`, done: R`السؤالين طلعوا بدرجاتهم، والأخطاء بتقول رقم السطر.`, sol: R`~~~js parse.js
const NUMBERING = /^[\d٠-٩۰-۹]+\s*[-.)]\s*/;       // "1. " أو "٢- "
const POINTS = /\s*=\s*([\d٠-٩۰-۹]+)\s*$/;          // "= 3" في آخر السطر

const toNumber = (text) => Number(text.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0));

export function parseQuestions(text) {
  const questions = [];
  const errors = [];
  text.split("\n").forEach((raw, i) => {
    let line = raw.trim();
    if (!line) return;
    if (!line.startsWith("-")) {
      questions.push({ text: line.replace(NUMBERING, ""), options: [] });
      return;
    }
    line = line.slice(1).trim();
    const question = questions.at(-1);
    if (!question) return errors.push($__btسطر $__{i + 1}: اختيار من غير سؤال فوقه$__bt);
    const points = line.match(POINTS);
    question.options.push({ text: line.replace(POINTS, ""), points: points ? toNumber(points[1]) : 0 });
  });
  for (const q of questions) if (q.options.length < 2) errors.push($__bt«$__{q.text}»: محتاج اختيارين على الأقل$__bt);
  return { questions, errors };
}
~~~

~~~js parse-run.mjs
import { parseQuestions } from "./parse.js";
const text = $__bt1. بتنام كام ساعة؟
- أقل من ٥ ساعات = 0
- من 5 لـ 8 = ٣

٢- بتشرب مية قد إيه؟
- قليل
- كتير = 2$__bt;
console.dir(parseQuestions(text), { depth: null });
console.log(parseQuestions("- تايه = 1\n٣) سؤال لوحده").errors);
console.log("٢- بتشرب".replace(/^\d+\s*[-.)]\s*/u, ""), "|", "٢- بتشرب".replace(/^[\d٠-٩۰-۹]+\s*[-.)]\s*/, ""));
~~~

~~~text node parse-run.mjs
{
  questions: [
    {
      text: 'بتنام كام ساعة؟',
      options: [
        { text: 'أقل من ٥ ساعات', points: 0 },
        { text: 'من 5 لـ 8', points: 3 }
      ]
    },
    {
      text: 'بتشرب مية قد إيه؟',
      options: [ { text: 'قليل', points: 0 }, { text: 'كتير', points: 2 } ]
    }
  ],
  errors: []
}
[
  'سطر 1: اختيار من غير سؤال فوقه',
  '«سؤال لوحده»: محتاج اختيارين على الأقل'
]
٢- بتشرب | بتشرب
~~~

- **[[\d]] في JavaScript الأرقام الإنجليزي بس**، حتى مع [[u]]. آخر سطر في الناتج بيثبتها: [[٢-]] فضلت مكانها مع [[\d]]، واتشالت مع [[[\d٠-٩۰-۹]]].
- **التحويل للإنجليزي على الدرجة بس**، بعد ما اتقصّت من السطر. لو حوّلت النص كله الأول، «٥ ساعات» هتبقى «5 ساعات» في السؤال نفسه.
- الدالة صافية: نص داخل، ونتيجة وأخطاء خارج. فالخانة تفضل بتخزّن النص الخام، والمعاينة تحتها [[parseQuestions(text)]] مع كل render، وزرار الحفظ مقفول طول ما [[errors.length > 0]].
- وقت الحفظ: ابعت الأسئلة باختياراتها في طلب واحد، والسيرفر يحفظهم في transaction، عشان ميفضلش سؤال من غير اختيارات لو النص التاني وقع.` },
          ],
          ref: [
            { t: "React: <textarea>", url: "https://react.dev/reference/react-dom/components/textarea" },
            { t: "React: Choosing the state structure", url: "https://react.dev/learn/choosing-the-state-structure" },
            { t: "Playwright: Text input و Type characters", url: "https://playwright.dev/docs/input" },
            { t: "Testing Library: user-event", url: "https://testing-library.com/docs/user-event/intro" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`const clean = (text) => text.split("\n").map((s) => s.trim()).filter(Boolean).join("\n");
const type = (onChange) => [..."2 eggs\nmilk"].reduce((shown, key) => onChange(shown + key), "");
console.log("one go:", JSON.stringify(clean("2 eggs\nmilk")));
console.log("key by key:", JSON.stringify(type(clean)));
console.log("raw state:", JSON.stringify(type((text) => text)));`, expect: ["one go: \"2 eggs\\nmilk\"", "key by key: \"2eggsmilk\"", "raw state: \"2 eggs\\nmilk\""] },
          ],
        }
      ]
    }
]);
