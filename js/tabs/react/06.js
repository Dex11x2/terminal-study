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
          learn: R`تجهّز مشروع Vite للاختبارات، وتكتب اختبار بيرسم component ويستخدمه زي إنسان، وتقرا رسالة الفشل وتلاقي السبب منها، وتعرف ليه [[fireEvent]] ممكن يعدّي على خانة محدش يقدر يكتب فيها.`,
          out: R`[[npm test]] شغال في [[react-lab]]، واختبارين على عدّاد الطابور شفتهم أحمر وشفتهم أخضر.`,
          pre: [{ to: "js/اختبار JS بـ Vitest", why: R`[[it]] و [[expect]] و [[vi.fn()]] والـ watch` }, { to: "react/useState", why: R`العدّاد اللي هنختبره` }],
          desc: R`اختبرت دوال قبل كده: قيمة داخلة وقيمة خارجة. الـ component مبيرجّعش رقم، بيرسم شاشة. **React Testing Library** بترسمه جوه Node، وبتديك أدوات تلاقي الزرار باسمه وتدوسه وتقرا اللي اتكتب. هنا هتجهّز المشروع مرة واحدة، وتكتب أول اختبار، وتكسره بإيدك عشان تتأكد إنه بيمسك.`,
          example: R`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import QueueCounter from './QueueCounter'

it('«نادي اللي بعده» بينقّص واحد', async () => {
  const user = userEvent.setup()
  render(<QueueCounter start={3} />)

  await user.click(screen.getByRole('button', { name: 'نادي اللي بعده' }))

  expect(screen.getByText('في الطابور: 2')).toBeInTheDocument()
})

it('الطابور فاضي: مفيش حد يتنادى', () => {
  render(<QueueCounter />)

  expect(screen.getByRole('button', { name: 'نادي اللي بعده' })).toBeDisabled()
})`,
          try: R`سيب [[npm test]] شغال، وغيّر في [[QueueCounter.tsx]] كلمة «في الطابور» لـ «مستنيين» واحفظ. مين هيقع من الاختبارين؟ وده عيب في الكود ولا في الاختبار؟ رجّع الكلمة في الآخر.`,
          flag: "script",
          deep: {
            why: R`كل تعديل في component ممكن يكسر حاجة في آخر الصفحة. والاختبار بيدوس على كل الزراير تاني في ثواني، من غير ما تفتح المتصفح.`,
            how: R`[[jsdom]] بيدّي Node الـ [[document]] والـ events، من غير رسم: كل عنصر مقاسه صفر، ومفيش أماكن ولا scroll ولا ألوان من ملف CSS. [[render]] بتعمل [[<div>]] في [[document.body]] وترسم جواه بـ React نفسها. و Testing Library بتستنى React تخلّص كل تحديث قبل السطر اللي بعده.`,
            when: R`أي component فيه منطق: شرط عرض، أو فورم، أو حساب. اللي بيعرض الـ props وخلاص ممكن ميستاهلش. وابدأ باللي لو وقع يوجع: الحجز، والدفع، والدخول.`,
            mistakes: R`اختبار مشفتوش أحمر ولا مرة (قسم ٣). والبحث بـ class (قسم ٤). و [[await]] ناقصة قبل [[user]] (قسم ٥). وتستنى من jsdom حاجة محتاجة رسم: مكان عنصر، أو scroll، أو إخفاء من ملف CSS. دي في متصفح حقيقي.`
          },
          teach: R`## المشكلة: كان شغال امبارح

عدّاد طابور. حد رتّب الكود فيه النهارده. دوس «نادي اللي بعده» ٤ مرات:

~~~react 150 دوس ٤ مرات App.tsx
import QueueCounter from './QueueCounter'

export default function App() {
  return <QueueCounter start={3} />
}
//// QueueCounter.tsx
import { useState } from 'react'

export default function QueueCounter({ start = 0 }: { start?: number }) {
  const [waiting, setWaiting] = useState(start)

  return (
    <section>
      <p>في الطابور: {waiting}</p>
      <button onClick={() => setWaiting(waiting + 1)}>واحد وصل</button>
      <button onClick={() => setWaiting(waiting - 1)}>نادي اللي بعده</button>
    </section>
  )
}
~~~

الطابور بقى فيه ناقص واحد: [[disabled]] اتشالت مع الترتيب. مسكتها لأن الصفحة فيها زرارين. في مشروع كامل محدش بيدوس على كل الزراير بعد كل تعديل. فاكتب اللي يدوس مكانك.

---

## ١. التجهيز، مرة واحدة

في [[react-lab]]:

~~~powershell
npm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom
~~~

| الباكدج | شغلته |
|---|---|
| [[vitest]] | بيشغّل الاختبارات، زي ما عرفته |
| [[jsdom]] | [[document]] و events جوه Node، من غير متصفح |
| [[@testing-library/react]] | [[render]] و [[screen]]. وتحتها [[@testing-library/dom]] |
| [[@testing-library/user-event]] | بيكتب ويدوس زي إنسان |
| [[@testing-library/jest-dom]] | كلام جديد لـ [[expect]]، زي [[toBeDisabled]] |

وملفين. الأول موجود، وبيتغير فيه [[from 'vitest/config']] وقسم [[test]]. والتاني جديد:

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
~~~

~~~ts src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)
~~~

[[setup.ts]] بيشتغل قبل كل ملف اختبار. أول سطر بيعلّم [[expect]] الكلام الجديد، وآخر سطر بيمسح الشاشة بعد كل اختبار. وفي [[package.json]] جوه [[scripts]]: [["test": "vitest",]].

### نسيت حتة؟ دي رسالتها

| الرسالة | الناقص |
|---|---|
| [[Cannot read properties of undefined (reading 'Symbol(Node prepared…]] من [[userEvent.setup()]] | [[environment: 'jsdom']]. ومن غير user-event بتبقى [[document is not defined]] |
| [[Invalid Chai property: toBeInTheDocument]] | سطر jest-dom، أو [[setupFiles]] كلها |
| [[Cannot find module '…/src/setup.ts']] | المسار في [[setupFiles]] غلط |
| [[Found multiple elements]] على زرار موجود مرة | [[afterEach(cleanup)]]: الاختبار اللي فات لسه مرسوم |
| الاختبارات خضرا، و [[npm run build]] بيقول [['test' does not exist in type 'UserConfigExport']] | [[defineConfig]] لسه من [['vite']] |

---

## ٢. ارسم، واستخدم، واتأكد

رجّع [[disabled={waiting === 0}]] لزرار «نادي اللي بعده»، وحط الـ component في [[src/QueueCounter.tsx]]. وجنبه الاختبار:

~~~tsx src/QueueCounter.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import QueueCounter from './QueueCounter'

it('«نادي اللي بعده» بينقّص واحد', async () => {
  const user = userEvent.setup()
  render(<QueueCounter start={3} />)

  await user.click(screen.getByRole('button', { name: 'نادي اللي بعده' }))

  expect(screen.getByText('في الطابور: 2')).toBeInTheDocument()
})

it('الطابور فاضي: مفيش حد يتنادى', () => {
  render(<QueueCounter />)

  expect(screen.getByRole('button', { name: 'نادي اللي بعده' })).toBeDisabled()
})
~~~

- **ارسم:** [[render]] بنفس الـ JSX اللي بتكتبه في الصفحة.
- **استخدم:** [[screen.getByRole]] بتلاقي زرار اسمه كذا، و [[user.click]] بيدوسه.
- **اتأكد:** [[getByText]] بتلاقي عنصر نصه كله كده بالحرف.

~~~text npm test
 ✓ src/QueueCounter.test.tsx (2 tests) 164ms

 Test Files  1 passed (1)
      Tests  2 passed (2)
~~~

### [[userEvent.setup()]]: إنسان واحد في كل اختبار

[[setup()]] بترجّع «مستخدم» ليه كيبورد وماوس. ناديها في أول الاختبار قبل [[render]]، وكمّل على نفس الـ [[user]]: لو داس Shift ومسابوش، الضغطة اللي بعدها بتبقى Shift معاها. [[userEvent.click()]] من غير [[setup]] شغالة، بس كل نداء مستخدم جديد، فالـ Shift بتضيع (جرّبناها). الوثائق سايباها للاختبارات البسيطة وللكود القديم.

---

## ٣. اكسره عن قصد

اختبار أخضر مش دليل. ممكن يكون مبيختبرش حاجة. ارجع للـ component، وشيل [[disabled]] تاني، وخلّي «نادي اللي بعده» **يزوّد** ([[waiting + 1]]):

~~~text npm test (السطور المهمة)
 × «نادي اللي بعده» بينقّص واحد 142ms
 × الطابور فاضي: مفيش حد يتنادى 10ms

TestingLibraryElementError: Unable to find an element with the text: في الطابور: 2.
<body>
  <div>
    <section>
      <p>
        في الطابور:
        4
      </p>
      <button>
        واحد وصل
      </button>
      …
 ❯ src/QueueCounter.test.tsx:12:17

Error: expect(element).toBeDisabled()
Received element is not disabled:
  <button />
 ❯ src/QueueCounter.test.tsx:18:66
~~~

لاقي السبب من غير ما تفتح الكود. الاسم قالك إيه اللي اتكسر، والسهم قالك السطر، والصفحة المطبوعة فيها **4** بدل 2: زاد بدل ما ينقص. (السطرين في الـ [[<p>]] نص واحد: [[{waiting}]] حتة لوحدها في الـ DOM.)

دي قاعدة لكل اختبار تكتبه: اكسر الكود مرة، وشوفه أحمر، ورجّع الكود.

---

## ٤. الاختبار بيشوف الشاشة، مش الكود

زوّد [[className="number"]] على الـ [[<p>]]، واختبار تالت بيلاقيه بيها:

~~~tsx
const { container } = render(<QueueCounter start={3} />)
expect(container.querySelector('.number')?.textContent).toBe('في الطابور: 3')
~~~

ودلوقتي رتّب الـ component من جوه، والشاشة زي ما هي. توقّع: مين هيقع؟

~~~tsx بعد الترتيب
const [desk, setDesk] = useState({ waiting: start, called: 0 })
// وفي الـ JSX
<p className="count">في الطابور: {desk.waiting}</p>
~~~

~~~text npm test
 ✓ «نادي اللي بعده» بينقّص واحد
 ✓ الطابور فاضي: مفيش حد يتنادى
 × العدد مكتوب
   AssertionError: expected undefined to be 'في الطابور: 3'
~~~

الاختبارين بتوعنا محسّوش بحاجة، والتالت وقع والصفحة سليمة. اختبار مربوط بتفاصيل الكود بيقع مع كل ترتيب، فالناس بتبطّل تصدّقه.

عشان كده المكتبة مبتدّيكش الـ state ولا الـ component نفسه. بتدّيك عناصر الصفحة بس، وتلاقيها باللي المستخدم شايفه: اسم الزرار، والـ label، والكلام. والمبدأ عندهم في سطر:

> The more your tests resemble the way your software is used, the more confidence they can give you.

يعني كل ما الاختبار يستخدم الصفحة زي الناس، تقدر تصدّقه أكتر.

---

## ٥. [[userEvent]] ولا [[fireEvent]]؟

خانة مقفولة بالغلط ([[!isSending]] بدل [[isSending]]). جرّب تكتب فيها:

~~~react 170 جرّب تكتب BookingName.tsx
import { useState } from 'react'

type BookingNameProps = { isSending?: boolean; onBook?: (name: string) => void }

export default function BookingName({ isSending = false, onBook }: BookingNameProps) {
  const [name, setName] = useState('')

  return (
    <fieldset disabled={!isSending}>
      <label>
        الاسم <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <p>الحجز باسم: {name || 'لسه'}</p>
      <button onClick={() => onBook?.(name.trim())}>احجز</button>
    </fieldset>
  )
}
~~~

محدش هيعرف يحجز. ونفس الاختبار مكتوب بطريقتين:

~~~tsx
fireEvent.change(screen.getByLabelText('الاسم'), { target: { value: 'منى' } })
await user.type(screen.getByLabelText('الاسم'), 'منى')
~~~

~~~text npm test
 ✓ الاسم بيتكتب (fireEvent) 81ms
 × الاسم بيتكتب (user-event) 171ms
~~~

[[fireEvent]] بيبعت event واحد على أي عنصر، من غير ما يسأل المتصفح كان هيسمح ولا لأ. و [[user-event]] بيعمل اللي إنسان بيعمله. سجّلنا دوسة واحدة بالاتنين:

~~~text
fireEvent.click   click
user.click        pointerover … pointerdown mousedown focus pointerup mouseup click
~~~

فالعادي [[user-event]]. وكل نداء عليه قدامه [[await]]: من غيرها السطر اللي بعده بيتنفذ قبل الدوسة، و [[expect(onBook).not.toHaveBeenCalled()]] تعدّي وهي مجرّبتش حاجة.

### [[fireEvent]] للي الإنسان مبيعملوش

صورة وقعت، أو animation خلصت: مفيش حد بيعمل ده بإيده.

~~~tsx src/DoctorPhoto.tsx
import { useState } from 'react'

export default function DoctorPhoto({ name, src }: { name: string; src: string }) {
  const [isBroken, setIsBroken] = useState(false)
  if (isBroken) return <p>{name} (من غير صورة)</p>
  return <img src={src} alt={name} onError={() => setIsBroken(true)} />
}
~~~

~~~tsx
render(<DoctorPhoto name="د. سلمى" src="/salma.jpg" />)
fireEvent.error(screen.getByRole('img', { name: 'د. سلمى' }))
expect(screen.getByText('د. سلمى (من غير صورة)')).toBeInTheDocument()
~~~

---

## ٦. component بيبلّغ أبوه

صلّح [[disabled={isSending}]] الأول. ومفيش أب في الاختبار، فابعت [[vi.fn()]] مكان دالته، واسألها اتنادت كام مرة وبإيه:

~~~tsx
const onBook = vi.fn()
render(<BookingName onBook={onBook} />)

await user.type(screen.getByLabelText('الاسم'), ' منى ')
await user.click(screen.getByRole('button', { name: 'احجز' }))

expect(onBook).toHaveBeenCalledTimes(1)
expect(onBook).toHaveBeenCalledWith('منى')
~~~

---

## الخلاصة

| الخطوة | الكود |
|---|---|
| ارسم | [[render(<X />)]] |
| استخدم | [[const user = userEvent.setup()]]، وبعدها [[await user.click(…)]] و [[await user.type(…)]] |
| اتأكد | [[expect(screen.getBy…)]]، أو [[expect(onX)]] |
| اكسره | غيّر الكود وشوفه أحمر |

إزاي تختار [[getBy…]] الصح: الدرس الجاي. والكيبورد والنسخ واللصق في درس «user-event».

---

## للرجوع: باقي الأدوات

### [[fireEvent]] و [[createEvent]] بالتفصيل

| الكتابة | لإيه |
|---|---|
| [[fireEvent(el, new MouseEvent('click', { bubbles: true }))]] | الشكل الأصلي. من غير [[bubbles]] الـ [[onClick]] مش بتشتغل |
| [[fireEvent.change(input, { target: { value } })]] | [[target]] بيتحط على العنصر نفسه. التاريخ [['2027-03-14']]، وأي شكل تاني بيسيبها فاضية |
| [[fireEvent.change(input, { target: { files: [file] } })]] | ملف في خانة ملفات |
| [[fireEvent.drop(el, { dataTransfer: { files: [file] } })]] | سحب وإفلات |
| [[fireEvent.keyDown(el, { key: 'Enter', code: 'Enter' })]] | زرار من الكيبورد |
| [[const e = createEvent.click(el)]] وبعدها [[fireEvent(el, e)]] | لما تحتاج الـ event في إيدك، زي [[e.defaultPrevented]] |

### قبل [[fireEvent.focus]]: [[el.focus()]]

[[fireEvent.focus]] نادت [[onFocus]] على [[<div>]] عمره ما بياخد focus. [[el.focus()]] منادتهاش، زي المتصفح. ولمفتاح من الكيبورد: [[el.focus()]] الأول، وبعدها [[fireEvent.keyDown(document.activeElement, …)]].

### إرسال فورم في jsdom

[[Not implemented: HTMLFormElement's requestSubmit() method]] معناها فورم اتبعت ومحدش نادى [[e.preventDefault()]]. الـ [[onSubmit]] اشتغلت، و jsdom وقف عند الانتقال لصفحة تانية لأنه مبيعملوش.

### كلام [[jest-dom]] لـ [[expect]]

| الكتابة | بتسأل |
|---|---|
| [[expect(screen.queryByText('غلط')).not.toBeInTheDocument()]] | مش موجود؟ بـ [[queryBy]]، لأن [[getBy]] بترمي قبل ما توصل لـ [[expect]] |
| [[toBeVisible()]] | باين؟ بتشوف [[hidden]] و [[style]]، ومش بتشوف إخفاء من ملف CSS: Vitest مش بيحمّله لوحده |
| [[toBeEmptyDOMElement()]] | مفيش جواه ولا حتى مسافة |
| [[toHaveValue]] و [[toHaveFocus]] و [[toHaveAccessibleDescription]] | قيمة الخانة، والتركيز، والرسالة المربوطة بيها |

القايمة كلها في صفحة jest-dom على GitHub.

### ESLint بيمسك [[await]] الناقصة

[[npm install -D eslint-plugin-testing-library]]، وفي [[eslint.config.js]]:

~~~js eslint.config.js
import testingLibrary from 'eslint-plugin-testing-library' // فوق

  // آخر حاجة جوه defineConfig([
  {
    files: ['src/**/*.test.tsx'],
    extends: [testingLibrary.configs['flat/react']],
  },
~~~

~~~text npm run lint
error  Promise returned from async event method $__btclick$__bt must be handled  testing-library/await-async-events
~~~

### [[@testing-library/dom]] نسخة واحدة

صفحة React Testing Library بتقول سطّبها بإيدك، وصفحة user-event بتقول غالبًا لأ. الأولى هي الأحدث: من نسخة 16 هي peer dependency. المهم تبقى نسخة واحدة: [[npm ls @testing-library/dom]] بيكتب نفس الرقم في كل سطر.

### الأنواع، والشرح الرسمي

مع TypeScript لازم [[@types/react]] و [[@types/react-dom]]، والقالب جايبهم. وفي صفحة React Testing Library، تحت Tutorials، فيديو تعريفي ولينك لشرح مكتوب.

> اتشغّل على Vitest 5.1.2 و jsdom 31.3 و React Testing Library 16.3.3 و user-event 14.6.15 و jest-dom 8.0، على Windows و Node 24.`,
          lines: [
            R`[[render]] بترسم، و [[screen]] بتدوّر في الصفحة كلها.`,
            R`المستخدم اللي بيكتب ويدوس. default export، فمن غير أقواس.`,
            R`[[it]] للاختبار و [[expect]] للتأكيد، من [[vitest]] بالاسم.`,
            R`الـ component زي ما الصفحة بتستورده.`,
            R`الاسم جملة عن السلوك: هي اللي هتقراها لما يقع. و [[async]] عشان [[await]] جواه.`,
            R`مستخدم جديد لكل اختبار، قبل [[render]].`,
            R`طابور فيه ٣، في صفحة فاضية.`,
            R`لاقي الزرار باسمه، ودوسه، واستنى الدوسة تخلص.`,
            R`نص العنصر كله «في الطابور: 2». لو مش موجود، [[getByText]] نفسها بترمي.`,
            R`قفلة أول اختبار.`,
            R`مفيش دوس هنا، فمفيش [[async]] ولا [[user]].`,
            R`من غير [[start]]: الافتراضي 0.`,
            R`[[toBeDisabled]] من jest-dom: الزرار مقفول فعلًا.`,
            R`قفلة تاني اختبار.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا الرسالة:** ٤ رسايل فشل. لكل واحدة: العيب في الإعداد، ولا في الاختبار، ولا في الـ component؟ وأول حاجة هتعملها؟ (من قسم ١ و ٣ و ٥)

~~~text ١
Error: Invalid Chai property: toBeDisabled
~~~

~~~text ٢: الاختبار بيدوس «احجز» مرتين ورا بعض
Unable to find an accessible element with the role "button" and name "احجز"
<button disabled="">
  بنبعت…
</button>
~~~

~~~text ٣: السطر اللي قبلها user.click(…)
expected "vi.fn()" to be called 1 times, but got 0 times
~~~

~~~text ٤: الاختبار بيكتب « منى »
expected "vi.fn()" to be called with arguments: [ 'منى' ]
-   "منى",
+   " منى ",
~~~`,
              done: R`٤ إجابات، وكل واحدة فيها اسم ملف أو سطر هتفتحه.`,
              sol: R`| | العيب في | أول حاجة |
|---|---|---|
| ١ | الإعداد | سطر [[jest-dom]] في [[setup.ts]]، و [[setupFiles]] في [[vite.config.ts]] |
| ٢ | الاختبار | الـ component سليم: قفل الزرار وغيّر اسمه بعد أول دوسة. فالدوسة التانية ملهاش زرار |
| ٣ | الاختبار | [[await]] ناقصة قبل [[user.click]] |
| ٤ | الـ component | [[trim()]] ناقصة وقت الإرسال |

**الغلطة الشائعة:** في رقم ٢ تغيّر الـ component عشان الاختبار يعدّي. اقرا الصفحة المطبوعة الأول: لو هي اللي عايزها، الاختبار هو اللي بيسأل سؤال غلط. عايز تختبر «إرسال واحد»؟ دوس مرة، واتأكد إن «بنبعت…» مقفول.` },
            { lvl: "تطبيق", t: R`**الاختبار بيقع، والعيب في الـ component:** ملف الاختبار ده سليم، ومش هتغيّر فيه حاجة. صلّح [[DaySlots.tsx]] لحد ما يعدّي. (من قسم ٢ و ٤)

~~~tsx src/DaySlots.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import DaySlots from './DaySlots'

it('المواعيد مستخبية لحد ما تدوس', () => {
  render(<DaySlots slots={['3 العصر', '5 العصر']} />)

  expect(screen.queryByText('3 العصر')).not.toBeInTheDocument()
})

it('الزرار بيعرضها، وبيخفيها', async () => {
  const user = userEvent.setup()
  render(<DaySlots slots={['3 العصر', '5 العصر']} />)

  await user.click(screen.getByRole('button', { name: 'اعرض المواعيد' }))
  expect(screen.getByText('3 العصر')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'اخفي المواعيد' }))
  expect(screen.queryByText('3 العصر')).not.toBeInTheDocument()
})
~~~`,
              done: R`الشروط كلها ✓. ولو حطيت الملفين في [[react-lab]]: [[Tests  2 passed (2)]].`,
              work: { react: true, h: 170, file: "App.tsx",
                start: R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <div className="toggle" onClick={() => setIsOpen(true)}>
        اعرض المواعيد
      </div>
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}`,
                checks: [
                  { say: R`المواعيد مش في الصفحة أول ما تفتح، ومفيش غير زرار اسمه «اعرض المواعيد»`, run: R`const named = n => $$('button, [role="button"]').find(b => (b.getAttribute('aria-label') || b.textContent).trim() === n); return !text().includes('3 العصر') && !!named('اعرض المواعيد') && !named('اخفي المواعيد')` },
                  { say: R`دوسة بتعرض كل المواعيد اللي في [[slots]]، أي [[slots]]`, run: R`const named = n => $$('button, [role="button"]').find(b => (b.getAttribute('aria-label') || b.textContent).trim() === n); const d = await render('DaySlots', { slots: ['7 بالليل', '9 بالليل'] }); const b = [...d.querySelectorAll('button, [role="button"]')][0]; if (!b) return false; await click(b); return d.textContent.includes('7 بالليل') && d.textContent.includes('9 بالليل')` },
                  { say: R`بعدها اسمه بقى «اخفي المواعيد»، ودوسة عليه بتشيلهم وبترجّع الاسم`, run: R`const named = n => $$('button, [role="button"]').find(b => (b.getAttribute('aria-label') || b.textContent).trim() === n); if (!named('اعرض المواعيد')) return false; await click(named('اعرض المواعيد')); if (!named('اخفي المواعيد')) return false; await click(named('اخفي المواعيد')); return !text().includes('3 العصر') && !!named('اعرض المواعيد')` },
                  { say: R`الكيبورد بيوصل للزرار، و Enter بيدوسه`, run: R`const named = n => $$('button, [role="button"]').find(b => (b.getAttribute('aria-label') || b.textContent).trim() === n); const b = named('اعرض المواعيد'); if (!b || b.tabIndex < 0) return false; await press(b, 'Enter'); return text().includes('3 العصر')` }
                ],
                bad: [
                  { why: "role على الـ div بيرضي getByRole بس، والكيبورد لسه مبيوصلش", code: R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <div role="button" onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</div>
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}` },
                  { why: "زرار حقيقي، واسمه ثابت: الاختبار التاني مبيلاقيش «اخفي المواعيد»", code: R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>اعرض المواعيد</button>
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}` },
                  { why: "الاسم بيتغير، والدوسة التانية لسه بتفتح", code: R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <button onClick={() => setIsOpen(true)}>{isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</button>
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}` },
                  { why: "hidden بدل الشرط: المواعيد في الصفحة من الأول، و queryByText بتلاقيها", code: R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</button>
      {(
        <ul hidden={!isOpen}>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}` },
                  { why: "المواعيد مكتوبة بالإيد", code: R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</button>
      {isOpen && (
        <ul>
          <li>3 العصر</li><li>5 العصر</li>
        </ul>
      )}
    </section>
  )
}` }
                ],
                also: [R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      {isOpen ? <button onClick={() => setIsOpen(false)}>اخفي المواعيد</button> : <button onClick={() => setIsOpen(true)}>اعرض المواعيد</button>}
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}`,
                  R`import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <div role="button" tabIndex={0} onClick={() => setIsOpen(!isOpen)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsOpen(!isOpen) }}>{isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</div>
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.tsx
import DaySlots from './DaySlots'

export default function App() {
  return (
    <main>
      <DaySlots slots={['3 العصر', '5 العصر']} />
    </main>
  )
}
//// DaySlots.tsx
import { useState } from 'react'

export default function DaySlots({ slots }: { slots: string[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</button>
      {isOpen && (
        <ul>
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
~~~

الـ [[<div>]] مش زرار: لا ليه role، ولا الكيبورد بيوصله. فأول رسالة كانت [[Unable to find an accessible element with the role "button"]]، والاختبار مسك عيب حقيقي عند ناس حقيقية.

والرسالة اللي بعدها كانت على «اخفي المواعيد»: الـ div كان بيفتح بس.

**الغلطات الشائعة:**

- [[role="button"]] على الـ [[<div>]]: الاختبارين بيعدّوا، والكيبورد لسه برّه (الشرط الأخير). [[<button>]] جاهز بكل ده.
- [[<ul hidden={!isOpen}>]]: المواعيد في الصفحة ومستخبية، فالاختبار الأول بيقع. [[queryByText]] بتدوّر في الـ DOM كله، باين أو لأ.` },
            { lvl: "تطبيق", t: R`**اكتب اختبار:** اكتب [[SeatCounter.test.tsx]] للـ component ده. ٣ حاجات: الحجز بينقّص، والعدّ بيوصل لـ«اتملى» والزرار بيتقفل، والرجوع بيقف عند العدد الأصلي. (من قسم ٢ و ٣)

~~~tsx src/SeatCounter.tsx
import { useState } from 'react'

export default function SeatCounter({ seats }: { seats: number }) {
  const [free, setFree] = useState(seats)

  return (
    <section>
      <p>{free === 0 ? 'اتملى' : 'فاضل ' + free}</p>
      <button disabled={free === 0} onClick={() => setFree(free - 1)}>
        احجز مكان
      </button>
      <button disabled={free === seats} onClick={() => setFree(free + 1)}>
        رجّع مكان
      </button>
    </section>
  )
}
~~~

وبعد ما يبقى أخضر، اكسر الـ component بالدور. كل كسرة لازم توقّع اختبار واحد على الأقل:

| | غيّر | لـ |
|---|---|---|
| أ | [[disabled={free === 0}]] | [[disabled={false}]] |
| ب | [[free === 0 ? 'اتملى']] | [[free <= 1 ? 'اتملى']] |
| ج | [[disabled={free === seats}]] | امسحها |
| د | [[setFree(free + 1)]] | [[setFree(free)]] |`,
              done: R`أخضر على السليم، وأحمر على أ و ب و ج و د. لو واحدة فضلت خضرا، اختبارك فيه خُرم.`,
              sol: R`~~~tsx src/SeatCounter.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import SeatCounter from './SeatCounter'

it('الحجز بينقّص مكان', async () => {
  const user = userEvent.setup()
  render(<SeatCounter seats={3} />)

  await user.click(screen.getByRole('button', { name: 'احجز مكان' }))

  expect(screen.getByText('فاضل 2')).toBeInTheDocument()
})

it('بيعد لحد آخر مكان، وبعدها «اتملى» والحجز مقفول', async () => {
  const user = userEvent.setup()
  render(<SeatCounter seats={2} />)
  const book = screen.getByRole('button', { name: 'احجز مكان' })

  await user.click(book)
  expect(screen.getByText('فاضل 1')).toBeInTheDocument()

  await user.click(book)
  expect(screen.getByText('اتملى')).toBeInTheDocument()
  expect(book).toBeDisabled()
})

it('الرجوع بيزوّد، وبيقف عند العدد الأصلي', async () => {
  const user = userEvent.setup()
  render(<SeatCounter seats={2} />)
  const giveBack = screen.getByRole('button', { name: 'رجّع مكان' })
  expect(giveBack).toBeDisabled()

  await user.click(screen.getByRole('button', { name: 'احجز مكان' }))
  await user.click(giveBack)

  expect(screen.getByText('فاضل 2')).toBeInTheDocument()
  expect(giveBack).toBeDisabled()
})
~~~

~~~text اتشغّل على كل نسخة
السليم  3 passed
أ       1 failed   بيعد لحد آخر مكان، وبعدها «اتملى» والحجز مقفول
ب       1 failed   نفس الاختبار، عند «فاضل 1»
ج       1 failed   الرجوع بيزوّد، وبيقف عند العدد الأصلي
د       1 failed   نفس الاختبار، عند «فاضل 2»
~~~

**الغلطة الشائعة:** حصلت معانا. كتبنا اختبار «اتملى» بـ [[seats={1}]] «عشان أسرع»: دوسة واحدة واتملى. كسرة **ب** عدّت من تحته خضرا، لأن العدد عمره ما وقف على 1. الأرقام الصغيرة قوي بتخبّي أغلاط الحدود: ابدأ من 2، وبص على الشاشة قبل الحد وبعده.

و [[giveBack]] اتلقت مرة واتستخدمت مرتين: React بتغيّر نفس العنصر، فالمتغير لسه شايفه.` },
            { lvl: "تطبيق", t: R`**اختبارين بيكدبوا:** الاتنين خضر. والـ component ده بيحجز من غير اسم، وبيبعت المسافات. لاقي كل اختبار بيكدب ليه، وصلّح **الاختبارات** الأول لحد ما يبقوا حُمر، وبعدها الـ component. (من قسم ٣ و ٥ و ٦)

~~~tsx src/BookingName.tsx
import { useState } from 'react'

export default function BookingName({ onBook }: { onBook: (name: string) => void }) {
  const [name, setName] = useState('')

  return (
    <section>
      <label>
        الاسم <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <button onClick={() => onBook(name)}>احجز</button>
    </section>
  )
}
~~~

~~~tsx src/BookingName.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import BookingName from './BookingName'

it('من غير اسم: مفيش حجز بيتبعت', () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingName onBook={onBook} />)

  user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(onBook).not.toHaveBeenCalled()
})

it('بيبعت الاسم من غير مسافات زيادة', async () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingName onBook={onBook} />)

  await user.type(screen.getByLabelText('الاسم'), ' منى ')
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(screen.getByLabelText('الاسم')).toHaveValue(' منى ')
})
~~~`,
              done: R`بعد تصليح الاختبارات بس: [[Tests  2 failed (2)]]. وبعد تصليح الـ component: [[Tests  2 passed (2)]].`,
              sol: R`**الأول** ناقصه [[await]] (و [[async]]). الدوسة بتحصل بعد ما الاختبار خلص، فـ [[onBook]] متنادتش «لسه»، و [[not.toHaveBeenCalled()]] بتعدّي مهما كان الـ component بيعمل إيه.

**التاني** بيسأل سؤال تاني غير اسمه. اسمه عن اللي اتبعت، وهو بيبص على الخانة: اللي [[user.type]] لسه كاتبه. و [[onBook]] محدش سألها.

~~~tsx src/BookingName.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import BookingName from './BookingName'

it('من غير اسم: مفيش حجز بيتبعت', async () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingName onBook={onBook} />)

  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(onBook).not.toHaveBeenCalled()
})

it('بيبعت الاسم من غير مسافات زيادة', async () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingName onBook={onBook} />)

  await user.type(screen.getByLabelText('الاسم'), ' منى ')
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(onBook).toHaveBeenCalledTimes(1)
  expect(onBook).toHaveBeenCalledWith('منى')
})
~~~

~~~text npm test، والـ component لسه زي ما هو
 × من غير اسم: مفيش حجز بيتبعت 212ms
 × بيبعت الاسم من غير مسافات زيادة 164ms

AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times
AssertionError: expected "vi.fn()" to be called with arguments: [ 'منى' ]
-   "منى",
+   " منى ",
~~~

دلوقتي بيقولوا الحقيقة. صلّح الزرار:

~~~tsx في BookingName
<button disabled={name.trim() === ''} onClick={() => onBook(name.trim())}>
  احجز
</button>
~~~

~~~text npm test
 ✓ src/BookingName.test.tsx (2 tests)
      Tests  2 passed (2)
~~~

**الغلطة الشائعة:** تصلّح الـ component الأول. الاختبارين كانوا خضر قبلها وهيفضلوا خضر بعدها، ومش هتعرف إنهم مبيشوفوش حاجة.` },
            { lvl: "تحدي", t: R`**الاختبارات الأول:** «كام واحد جاي؟». الاختبارات مكتوبة، والـ component لأ. اقراهم، واكتب [[PeoplePicker.tsx]] اللي يعدّيهم. [[onPick]] دالة الأب. (من قسم ٤ و ٦)

~~~tsx src/PeoplePicker.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import PeoplePicker from './PeoplePicker'

it('بيبدأ بواحد، و«نقّص» مقفول', () => {
  render(<PeoplePicker max={3} onPick={vi.fn()} />)

  expect(screen.getByText('جايين: 1')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'نقّص' })).toBeDisabled()
})

it('«زوّد» بيقف عند max', async () => {
  const user = userEvent.setup()
  render(<PeoplePicker max={3} onPick={vi.fn()} />)
  const more = screen.getByRole('button', { name: 'زوّد' })

  await user.click(more)
  await user.click(more)

  expect(screen.getByText('جايين: 3')).toBeInTheDocument()
  expect(more).toBeDisabled()
})

it('كل تغيير بيوصل للأب مرة، بالعدد الجديد', async () => {
  const user = userEvent.setup()
  const onPick = vi.fn()
  render(<PeoplePicker max={3} onPick={onPick} />)
  expect(onPick).not.toHaveBeenCalled()

  await user.click(screen.getByRole('button', { name: 'زوّد' }))
  await user.click(screen.getByRole('button', { name: 'نقّص' }))

  expect(onPick.mock.calls).toEqual([[2], [1]])
})
~~~`,
              done: R`الشروط كلها ✓. وفي [[react-lab]]: [[Tests  3 passed (3)]].`,
              work: { react: true, h: 170, file: "App.tsx",
                start: R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  return <p>جايين: 1</p>
}`,
                checks: [
                  { say: R`بيبدأ «جايين: 1»، و«نقّص» مقفول و«زوّد» مفتوح`, run: R`const calls = []; const p = await render('PeoplePicker', { max: 4, onPick: n => calls.push(n) }); const btn = n => [...p.querySelectorAll('button')].find(b => ar(b.textContent) === n); const more = () => btn('زود'), less = () => btn('نقص'); const ar = s => s.replace(/[\u064b-\u0652]/g, '').trim(); if (!more() || !less()) return false; const says = n => p.textContent.includes('جايين: ' + n); return says(1) && less().disabled && !more().disabled` },
                  { say: R`«زوّد» بيقف عند [[max]]، أي [[max]]`, run: R`const calls = []; const p = await render('PeoplePicker', { max: 4, onPick: n => calls.push(n) }); const btn = n => [...p.querySelectorAll('button')].find(b => ar(b.textContent) === n); const more = () => btn('زود'), less = () => btn('نقص'); const ar = s => s.replace(/[\u064b-\u0652]/g, '').trim(); if (!more() || !less()) return false; const says = n => p.textContent.includes('جايين: ' + n); await click(more()); await click(more()); const open = says(3) && !more().disabled; await click(more()); return open && says(4) && more().disabled` },
                  { say: R`الأب متنادش أول ما الشاشة تظهر، وبعدها كل دوسة مرة واحدة، بالعدد الجديد`, run: R`const calls = []; const p = await render('PeoplePicker', { max: 4, onPick: n => calls.push(n) }); const btn = n => [...p.querySelectorAll('button')].find(b => ar(b.textContent) === n); const more = () => btn('زود'), less = () => btn('نقص'); const ar = s => s.replace(/[\u064b-\u0652]/g, '').trim(); if (!more() || !less()) return false; const says = n => p.textContent.includes('جايين: ' + n); const quiet = calls.length === 0; await click(more()); await click(more()); await click(less()); return quiet && calls.join() === '2,3,2'` },
                  { say: R`«نقّص» مبتنزلش تحت 1، ولا بتنادي الأب عندها`, run: R`const calls = []; const p = await render('PeoplePicker', { max: 4, onPick: n => calls.push(n) }); const btn = n => [...p.querySelectorAll('button')].find(b => ar(b.textContent) === n); const more = () => btn('زود'), less = () => btn('نقص'); const ar = s => s.replace(/[\u064b-\u0652]/g, '').trim(); if (!more() || !less()) return false; const says = n => p.textContent.includes('جايين: ' + n); await click(more()); await click(less()); await click(less()); return says(1) && less().disabled && calls.join() === '2,1'` }
                ],
                bad: [
                  { why: "بيبعت للأب العدد القديم: people لسه بتاعة الرسمة دي", code: R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
    onPick(people)
  }

  return (
    <section>
      <p>جايين: {people}</p>
      <button disabled={people === max} onClick={() => handleChange(people + 1)}>
        زوّد
      </button>
      <button disabled={people === 1} onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}` },
                  { why: "الحد مكتوب بالإيد", code: R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
    onPick(next)
  }

  return (
    <section>
      <p>جايين: {people}</p>
      <button disabled={people === 3} onClick={() => handleChange(people + 1)}>
        زوّد
      </button>
      <button disabled={people === 1} onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}` },
                  { why: "بينادي الأب وقت الرسم", code: R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
  }

  onPick(people)

  return (
    <section>
      <p>جايين: {people}</p>
      <button disabled={people === max} onClick={() => handleChange(people + 1)}>
        زوّد
      </button>
      <button disabled={people === 1} onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}` },
                  { why: "«نقّص» من غير حد", code: R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
    onPick(next)
  }

  return (
    <section>
      <p>جايين: {people}</p>
      <button disabled={people === max} onClick={() => handleChange(people + 1)}>
        زوّد
      </button>
      <button onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}` },
                  { why: "الحد في الدالة بس، والزرار شكله شغال", code: R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
    onPick(next)
  }

  return (
    <section>
      <p>جايين: {people}</p>
      <button onClick={() => people < max && handleChange(people + 1)}>
        زوّد
      </button>
      <button disabled={people === 1} onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  const change = (step: number) => {
    setPeople(people + step)
    onPick(people + step)
  }

  return (
    <section>
      <p>جايين: {people}</p>
      <button disabled={people === max} onClick={() => change(1)}>
        زوّد
      </button>
      <button disabled={people === 1} onClick={() => change(-1)}>
        نقّص
      </button>
    </section>
  )
}`,
                  R`import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
    onPick(next)
  }

  return (
    <section>
      <p role="status">{'جايين: ' + people}</p>
      <button disabled={people >= max} onClick={() => handleChange(people + 1)}>
        زوّد
      </button>
      <button disabled={people <= 1} onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.tsx
import { useState } from 'react'
import PeoplePicker from './PeoplePicker'

export default function App() {
  const [people, setPeople] = useState(1)

  return (
    <main>
      <PeoplePicker max={3} onPick={setPeople} />
      <p id="parent">الأب عرف: {people}</p>
    </main>
  )
}
//// PeoplePicker.tsx
import { useState } from 'react'

type PeoplePickerProps = { max: number; onPick: (people: number) => void }

export default function PeoplePicker({ max, onPick }: PeoplePickerProps) {
  const [people, setPeople] = useState(1)

  function handleChange(next: number) {
    setPeople(next)
    onPick(next)
  }

  return (
    <section>
      <p>جايين: {people}</p>
      <button disabled={people === max} onClick={() => handleChange(people + 1)}>
        زوّد
      </button>
      <button disabled={people === 1} onClick={() => handleChange(people - 1)}>
        نقّص
      </button>
    </section>
  )
}
~~~

الاختبارات قالت كل حاجة: الأسامي، والحدود، وإمتى الأب يعرف. وأهم سطر آخر واحد: [[onPick.mock.calls]] فيها كل النداءات بالترتيب، فالمقارنة بتقول «حصل ده، و **مفيش غيره**».

[[handleChange]] بتاخد العدد الجديد، وتحطه في الـ state وتبعته للأب. الاتنين من نفس القيمة.

**الغلطة الشائعة:** [[setPeople(people + 1)]] وبعدها [[onPick(people)]]. [[people]] في السطر التاني لسه القديمة (درس «setState»)، والاختبار التالت بيقع:

~~~text
expected [ [ 1 ], [ 2 ] ] to deeply equal [ [ 2 ], [ 1 ] ]
~~~` }
          ],
          sol: R`الأول بس بيقع: [[Unable to find an element with the text: في الطابور: 2]]، والصفحة المطبوعة فيها «مستنيين». التاني مبيقراش الكلام ده.

لا عيب في ده ولا في ده. الشاشة اتغيرت عن قصد، والاختبار بيسألك «كنت تقصد؟». لو آه، غيّر الكلمة في الاختبار كمان. الفرق عن اختبار الـ class: ده وقع لما **اللي المستخدم شايفه** اتغير.`,
          ref: [
            { t: "React Testing Library: Introduction", url: "https://testing-library.com/docs/react-testing-library/intro" },
            { t: "Testing Library: Guiding Principles", url: "https://testing-library.com/docs/guiding-principles" },
            { t: "user-event: Introduction", url: "https://testing-library.com/docs/user-event/intro" },
            { t: "user-event: Setup", url: "https://testing-library.com/docs/user-event/setup" },
            { t: "user-event: Installation", url: "https://testing-library.com/docs/user-event/install" },
            { t: "Testing Library: Firing Events", url: "https://testing-library.com/docs/dom-testing-library/api-events" },
            { t: "Testing Library: Considerations for fireEvent", url: "https://testing-library.com/docs/guide-events" },
            { t: "jest-dom", url: "https://testing-library.com/docs/ecosystem-jest-dom" },
            { t: "eslint-plugin-testing-library", url: "https://testing-library.com/docs/ecosystem-eslint-plugin-testing-library" },
            { t: "Vitest: Test Environment", url: "https://vitest.dev/guide/environment" }
          ],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 300, run: R`cd "$(mktemp -d)" && npm create vite@latest app -- --template react-ts --eslint --no-interactive >/dev/null && cd app && npm install >/dev/null 2>&1
npm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom >/dev/null 2>&1
mkdir -p src/test
cat > vite.config.ts <<'E'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
export default defineConfig({ plugins: [react()], test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' } })
E
cat > src/test/setup.ts <<'E'
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
afterEach(cleanup)
E
cat > src/QueueCounter.tsx <<'E'
import { useState } from 'react'
export default function QueueCounter({ start = 0 }: { start?: number }) {
  const [waiting, setWaiting] = useState(start)
  return <><p>waiting: {waiting}</p><button disabled={waiting === 0} onClick={() => setWaiting(waiting - 1)}>next</button></>
}
E
cat > src/QueueCounter.test.tsx <<'E'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import QueueCounter from './QueueCounter'
it('calls the next one', async () => {
  const user = userEvent.setup()
  render(<QueueCounter start={3} />)
  await user.click(screen.getByRole('button', { name: 'next' }))
  expect(screen.getByText('waiting: 2')).toBeInTheDocument()
})
it('stops at zero', () => {
  render(<QueueCounter />)
  expect(screen.getByRole('button', { name: 'next' })).toBeDisabled()
})
E
export NO_COLOR=1
npx vitest run && npm run build && echo "BUILD OK"
sed 's/disabled={waiting === 0} //' src/QueueCounter.tsx > broken.txt && cp broken.txt src/QueueCounter.tsx
npx vitest run || echo "RED AS IT SHOULD"`, expect: ['2 passed (2)', 'BUILD OK', '1 failed | 1 passed (2)', 'RED AS IT SHOULD'] }
          ]
        },
        {
          cmd: "queries",
          title: "لاقي العنصر الصح: ByRole الأول، وبعده Label و Text، و testid في الآخر",
          learn: R`تختار الـ query اللي بتلاقي العنصر زي ما المستخدم بيلاقيه، وتقرا رسالة الفشل لو ملقتوش، وتعرف امتى [[getBy]] وامتى [[queryBy]] وامتى [[findBy]].`,
          out: R`جدول عندك فيه ٥ طرق لنفس الزرار ومين فيهم وقع مع كل تعديل، واختبار بيلاقي الزرار الصح وسط زراير زيه.`,
          pre: [{ to: "react/Vitest + Testing Library", why: R`المشروع متجهّز، وأول [[getByRole]]` }, { to: "react/useId", why: R`label لكل خانة` }, { to: "css/aria", why: R`[[role]] واسم العنصر` }],
          desc: R`كل اختبار فيه سؤال: أنهي عنصر؟ **query** هي الدالة اللي بتلاقيه. اللي بتدوّر بالـ class بتقع لما الشكل يتغير، واللي بتدوّر بالاسم والنوع بتقع لما المستخدم نفسه يتوه. هنا هتعرف ترتيب الـ queries وليه، وتجرّب بإيدك مين بيستحمل التعديل، وتختبر حاجة لسه مجاتش وحاجة المفروض متبقاش موجودة.`,
          example: R`it('إلغاء حجز عمر', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn()
  render(<Bookings bookings={bookings} onCancel={onCancel} />)

  await user.click(screen.getByRole('button', { name: 'الغي حجز عمر' }))

  expect(onCancel).toHaveBeenCalledWith(2)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})`,
          lines: [
            R`[[async]] عشان فيه دوسة هنستناها.`,
            R`مستخدم جديد للاختبار ده.`,
            R`مكان دالة الأب، وبتسجّل اتنادت بإيه.`,
            R`قايمة فيها ٣ حجوزات.`,
            R`زرار واحد بس اسمه كده، حتى لو الشاشة عليها ٣ مرات «الغي».`,
            R`الأب اتنادى بـ 2، وده [[id]] عمر في القايمة، مش أي حد تاني.`,
            R`[[queryBy]] عشان السؤال «مش موجود؟»: بترجّع [[null]] بدل ما ترمي.`,
            R`القفلة.`
          ],
          try: R`في اختبار «إلغاء حجز عمر»، غيّر الاسم لـ [['الغي حجز كريم']] وشغّل. الرسالة بتقولك الأسماء الموجودة كلها. لاقي منها اسم زرار سلمى من غير ما تفتح الـ component، وغيّر الاختبار يلغي حجزها هي ([[id]] بتاعها 3).`,
          flag: "script",
          deep: {
            why: R`الـ query هي أكتر سطر بيتكسر في الاختبارات. لو مربوطة بالشكل، كل تعديل CSS بيوقّع اختبارات سليمة. ولو مربوطة باللي المستخدم شايفه، بتقع لما هو نفسه يتوه بس.`,
            how: R`[[getByRole]] بتمشي على كل العناصر الباينة، وبتحسب لكل واحد نوعه واسمه بنفس قواعد قارئ الشاشة. و [[getByText]] بتقارن نص كل عنصر باللي كتبته. و [[findBy]] بتعيد نفس البحث كل ٥٠ ms، وكل ما الصفحة تتغير، لحد ما تلاقي أو تعدّي ثانية من غير نتيجة.`,
            when: R`ابدأ بـ [[getByRole]] دايمًا تقريبًا، وانزل درجة في السلم لما متلاقيش طريقة فوقها. ولو نزلت لحد [[testid]] على زرار أو خانة، غالبًا الناقص اسم في الـ component.`,
            mistakes: R`[[expect(getBy…).not.toBeInTheDocument()]]: بترمي قبل [[expect]] (قسم ٥). و [[queryBy]] لعنصر المفروض يبقى موجود: رسالة الفشل من غير الصفحة المطبوعة (قسم ٥). و [[testid]] عشان الزرار من غير اسم (قسم ١).`
          },
          teach: R`## المشكلة: ٣ زراير اسمهم «الغي»

حجوزات النهارده، وكل واحد جنبه «الغي»:

~~~react 170 دوس على «الغي» بتاعة عمر App.tsx
import Bookings from './Bookings'

const bookings = [
  { id: 1, name: 'منى', hour: '3 العصر' },
  { id: 2, name: 'عمر', hour: '4 العصر' },
  { id: 3, name: 'سلمى', hour: '5 العصر' },
]

export default function App() {
  return <Bookings bookings={bookings} onCancel={(id) => console.log('إلغاء رقم', id)} />
}
//// Bookings.tsx
type Booking = { id: number; name: string; hour: string }
type BookingsProps = { bookings: Booking[]; onCancel: (id: number) => void }

export default function Bookings({ bookings, onCancel }: BookingsProps) {
  return (
    <ul>
      {bookings.map((booking) => (
        <li key={booking.id}>
          {booking.name}، {booking.hour} <button onClick={() => onCancel(booking.id)}>الغي</button>
        </li>
      ))}
    </ul>
  )
}
~~~

حط [[Bookings.tsx]] في [[react-lab]]، واختبر إلغاء عمر بـ [[screen.getByRole('button', { name: 'الغي' })]]:

~~~text npm test
TestingLibraryElementError: Found multiple elements with the role "button" and name "الغي"
~~~

الاختبار تايه، وله حق. واللي بيسمع الصفحة بقارئ شاشة تايه زيه: بيتنقل بين الزراير ويسمع «الغي، الغي، الغي». فالحل في الـ component، مش في الاختبار: اسم لكل زرار.

~~~tsx
<button aria-label={'الغي حجز ' + booking.name} onClick={() => onCancel(booking.id)}>
  الغي
</button>
~~~

دلوقتي [[getByRole('button', { name: 'الغي حجز عمر' })]] بتلاقي واحد بس، والشاشة زي ما هي.

---

## ١. [[getByRole]]: ده إيه، واسمه إيه

كل عنصر ليه **role** (نوعه) من غير ما تكتبه، وأغلبهم ليهم **اسم**:

| العنصر | الـ role | الاسم من |
|---|---|---|
| [[<button>]] | [[button]] | الكلام اللي جواه، أو [[aria-label]] |
| [[<a href>]] | [[link]] | الكلام اللي جواه |
| [[<h2>]] | [[heading]] | الكلام اللي جواه |
| [[<input>]] و [[<textarea>]] | [[textbox]] | الـ label |
| [[<input type="number">]] | [[spinbutton]] | الـ label |
| checkbox و radio و [[<select>]] | [[checkbox]] و [[radio]] و [[combobox]] | الـ label |
| [[<img alt="…">]] | [[img]] | الكلام اللي في [[alt]] |
| [[<ul>]] و [[<li>]] | [[list]] و [[listitem]] | ملهمش اسم من كلامهم |
| [[<section aria-label="…">]] | [[region]] | [[aria-label]]. من غير اسم مالهاش role |

مش لازم تحفظ. اكتب أي اسم، والرسالة بتطبع الموجود كله:

~~~text
Unable to find an accessible element with the role "button" and name "الغي حجز كريم"

Here are the accessible roles:
  …
  button:

  Name "الغي حجز منى":
  <button
    aria-label="الغي حجز منى"
  />

  Name "الغي حجز عمر":
  …
~~~

و«accessible» في الرسالة معناها باين: زرار جوه [[hidden]] مش بيتلاقى بـ [[getByRole]]، و [[getByText]] بتلاقيه.

### خانات من غير role

[[password]] و [[date]] و [[time]] و [[file]] و [[color]] ملهمش role في المكتبة. فـ [[getByRole('textbox')]] مش هتلاقي كلمة السر. دوّر عليهم بالـ label. (في Chrome كلمة السر [[textbox]] عادي. ده من مواصفة الـ HTML اللي المكتبة ماشية عليها.)

---

## ٢. [[getByLabelText]]: الخانة بالـ label بتاعها

~~~tsx
screen.getByLabelText('الاسم')
~~~

بتلاقي الـ label، وترجّع **الخانة** المربوطة بيه: بـ [[htmlFor]] و [[id]]، أو [[<label>]] حوالين الخانة، أو [[aria-labelledby]]، أو [[aria-label]]. ولو الكلمة على الشاشة ومش مربوطة:

~~~text
Found a label with the text of: الاسم, however no form control was found associated to that label.
~~~

دي هدية: الاختبار لقى إن دوسة على «الاسم» مش بتودّي للخانة. اربطهم بـ [[useId]].

---

## ٣. باقي السلم، من فوق لتحت

### [[getByPlaceholderText]]

[[getByPlaceholderText('01xxxxxxxxx')]]. الـ placeholder بيختفي أول ما تكتب، فمش بديل للـ label. استخدمها لو ده كل اللي قدامك.

### [[getByText]]

للكلام اللي مش زرار ولا خانة: [[getByText('قدّامك 4')]]. بتقارن نص العنصر كله، بالتشكيل: [['قدامك 4']] من غير شدّة ملقتوش. وكلام جزء منه جوه [[<strong>]] مش نص واحد، فمش هتلاقيه كله.

### [[getByDisplayValue]]

بالقيمة المكتوبة دلوقتي في الخانة: [[getByDisplayValue('منى')]]. مفيدة لفورم تعديل بيفتح مليان. وفي [[<select>]] بتقارن الكلام الباين في الاختيار، مش الـ [[value]].

### [[getByAltText]]

[[getByAltText('د. سلمى')]] للصور. و [[getByRole('img', { name })]] بتلاقيها كمان.

### [[getByTitle]]

[[getByTitle('امسح')]] للـ [[title]]، و [[<title>]] جوه SVG. الـ [[title]] مش باين غير لما الماوس يقف عليه، وقارئات الشاشة مش كلها بتقراه، فهي تحت.

### [[getByTestId]]

[[<div data-testid="chart">]] و [[getByTestId('chart')]]. محدش بيشوفها ولا بيسمعها. لحاجة مالهاش نوع ولا كلام، زي [[<canvas>]].

---

## ٤. نفس الزرار بـ ٥ طرق: مين يقع؟

زرار «الغي حجز عمر» قبله زرار «اطبع»، وعليه [[className="danger"]] و [[data-testid="cancel"]]. وعدّلنا الـ component ٤ مرات. توقّع كل خانة قبل ما تكمّل:

| الطريقة | الـ class اتغيّر | زرار دخل قبله | الكلام بقى «شيل» | بقى [[<div onClick>]] |
|---|---|---|---|---|
| [[getByRole('button', { name })]] | ✓ | ✓ | × | × |
| [[getByText]] | ✓ | ✓ | × | ✓ |
| [[getByTestId]] | ✓ | ✓ | ✓ | ✓ |
| [[querySelector('.danger')]] | × | ✓ | ✓ | ✓ |
| [[querySelectorAll('button')]] والتاني فيهم | ✓ | × | ✓ | × |

أول عمودين الصفحة فيهم سليمة. فاللي وقع هناك وقع من غير سبب، وده آخر اتنين. والعمود التالت المستخدم شاف كلمة جديدة، فطبيعي الاختبار يسألك «ده مقصود؟».

والعمود الأخير هو المهم: الـ [[<div>]] الكيبورد مش بيوصله. [[getByRole]] بس مسكت العيب لأنها سألت عن **زرار**. وآخر واحدة وقعت بالصدفة: عدد الزراير قل.

---

## ٥. [[getBy]] و [[queryBy]] و [[findBy]]

زرار «قدامي كام؟» بيجيب الرد بعد ١٠٠ ms بـ [[setTimeout]]. دوسنا، وسألنا بالتلاتة عن حاجة موجودة، وحاجة مش موجودة، والرد اللي لسه جاي:

| | موجود | مش موجود | جاي بعد ١٠٠ ms |
|---|---|---|---|
| [[getByText]] | العنصر | بترمي فورًا | بترمي فورًا |
| [[queryByText]] | العنصر | [[null]] | [[null]] |
| [[await findByText]] | العنصر | بترمي بعد ثانية | العنصر، بعد حوالي ١٠٠ ms |

- **[[getBy]]** للي لازم يبقى موجود دلوقتي. لما بتقع بتطبع الصفحة.
- **[[queryBy]]** لـ «مش موجود» بس: [[expect(screen.queryByText('غلط')).not.toBeInTheDocument()]]. بـ [[getBy]] السطر ده بيرمي قبل ما يوصل لـ [[expect]].
- **[[findBy]]** للي جاي. بترجّع Promise، فقدامها [[await]].

~~~tsx
await user.click(screen.getByRole('button', { name: 'قدامي كام؟' }))
expect(await screen.findByText('قدّامك 4')).toBeInTheDocument()
~~~

ولأكتر من عنصر: [[getAllBy]] و [[queryAllBy]] و [[findAllBy]] بترجّع array. و [[queryAllBy]] بترجّعها فاضية لو مفيش. واللي من غير All بترمي لو لقت اتنين.

---

## ٦. [[within]]: دوّر جوه حتة

منى حاجزة النهارده وبكرة، فالزرار اسمه «الغي حجز منى» مرتين، والاتنين أساميهم صح. ضيّق المكان الأول:

~~~tsx
import { render, screen, within } from '@testing-library/react'

const tomorrow = within(screen.getByRole('region', { name: 'بكرة' }))
await user.click(tomorrow.getByRole('button', { name: 'الغي حجز منى' }))
~~~

[[within(element)]] بترجّع نفس الـ queries، بس بتدوّر جواه.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| زرار، عنوان، لينك، خانة عادية | [[getByRole(role, { name })]] |
| خانة كلمة سر أو تاريخ أو ملف | [[getByLabelText]] |
| كلام مش زرار ولا خانة | [[getByText]] |
| حاجة مش موجودة | [[queryBy…]] مع [[.not]] |
| حاجة جاية | [[await findBy…]] |
| نفس الاسم في مكانين | [[within(…)]] |

لو مش لاقي غير [[testid]]، اسأل الأول: هو المستخدم هيلاقيه إزاي؟ الانتظار بالتفصيل في درس «getByRole و findBy».

---

## للرجوع: مطابقة النص والاختيارات

### بتقارن إزاي: نص و regex ودالة

| الكتابة على [[<p>في الطابور: 4</p>]] | النتيجة |
|---|---|
| [['في الطابور: 4']] | لقته. النص كله، وبالحرف |
| [['في الطابور']] | ملقتوش: ده جزء من النص بس |
| [['في الطابور', { exact: false }]] | لقته: جزء، ومن غير فرق كبير وصغير |
| [[/في الطابور/]] | لقته: أي جزء يكفي الـ regex |
| [[(text, el) => el?.tagName === 'P' && text.endsWith('4')]] | لقته: الدالة بترجّع [[true]] |

ده في كل الـ queries، وفي [[name]] كمان.

### المسافات والحروف المستخبية

المسافات والسطور في الصفحة بتتجمع لمسافة واحدة قبل المقارنة. لكن [[Intl.NumberFormat('ar-EG', { style: 'currency', … })]] بيحط حرف اتجاه مش باين (U+200F) في الأول والآخر، فالنص اللي شايفه مش هيطابق. شيله بـ [[normalizer]]:

~~~tsx
import { getDefaultNormalizer, screen } from '@testing-library/react'

screen.getByText('١٥٠٫٠٠ ج.م.', {
  normalizer: (text) => getDefaultNormalizer()(text).replace(/[\u200E\u200F]/g, ''),
})
~~~

[[normalizer]] بتاخد مكان الأصلية كلها، عشان كده ناديناها جواها. ومنها [[getDefaultNormalizer({ trim: false })]] و [[collapseWhitespace: false]].

### اختيارات [[getByRole]]

| الاختيار | بيلاقي |
|---|---|
| [[level: 2]] | [[<h2>]] بس. مع [[heading]] لوحدها، ومع غيرها بترمي |
| [[checked]] و [[selected]] و [[pressed]] و [[expanded]] و [[busy]] | حسب الحالة: checkbox، وتبويب، وزرار بـ [[aria-pressed]]، و [[aria-expanded]]، و [[aria-busy]] |
| [[current: 'page']] | اللينك اللي عليه [[aria-current="page"]] |
| [[description: 'مش هترجع']] | اللي [[aria-describedby]] بتاعه بيقول كده |
| [[value: { now: 5 }]] | [[aria-valuenow="5"]]. رقم مكتوب في [[<input type="number">]] ملقتوش بيها: [[toHaveValue(5)]] |
| [[hidden: true]] | العناصر المستخبية كمان |
| [[queryFallbacks: true]] | تاني role في [[role="switch checkbox"]] |
| [[suggest: false]] | بتقفل اقتراح query أحسن، لو مشغّله من الإعدادات |

### سرعة [[getByRole]]

على ٥٠٠ زرار عندنا: حوالي ٥٠ ms، ومع [[hidden: true]] ٣٠ لـ ٤٥، و [[getByText]] ١٥ لـ ٢٠. اختار بالوضوح، وارجع هنا لو اختبار على قايمة كبيرة بطيء.

### [[selector]] و [[ignore]]

[[getByLabelText('الاسم', { selector: 'input' })]] لما نفس الـ label مربوط بعنصرين. و [[getByText(…, { ignore: false })]] بتدوّر جوه [[<script>]] و [[<style>]] كمان.

والنجمة في [[<label>الاسم <span>*</span></label>]] جزء من النص: [['الاسم *']] أو [[/الاسم/]].

### اسم تاني غير [[data-testid]]

مشروع قديم بيستخدم [[data-qa]]؟ في [[setup.ts]]: [[configure({ testIdAttribute: 'data-qa' })]]، و [[configure]] من [[@testing-library/react]].

### من غير [[screen]]، و [[querySelector]]

كل query موجودة كدالة بتاخد المكان الأول: [[getByLabelText(form, 'الاسم')]]. و [[render]] بترجّع [[container]]، وعليه [[container.querySelector(…)]]. الوثائق سايباه مخرج أخير، ومفضّلة عليه [[testid]] عشان يبان إنك قاصد.

### Testing Playground: يقترح عليك

موقع testing-playground.com بتلزق فيه HTML وتدوس على العنصر، فيقترح أحسن query. وليه إضافة Chrome بتعمل ده في DevTools. (ده من الوثائق، مجرّبناهوش.)

> اتشغّل على @testing-library/dom 10.4.2 و jsdom 31.3 و Vitest 5.1.2. والـ roles اتقارنت بشجرة الـ accessibility في Chrome.`,
          practice: [
            { lvl: "سريع", t: R`**أنهي query؟** ٩ حاجات. اكتب لكل واحدة أعلى query في السلم تلاقيها. (من قسم ١ و ٢ و ٣ و ٥)

~~~tsx
<main>
  <button aria-label="امسح منى">✕</button>
  <label>كلمة السر <input type="password" /></label>
  <h2>حجوزات بكرة</h2>
  <p>قدّامك 4</p>
  <img src="/salma.jpg" alt="د. سلمى" />
  <label><input type="checkbox" /> كشف مستعجل</label>
  <label>اليوم <input type="date" /></label>
  <canvas data-testid="chart" />
</main>
~~~

والتاسعة: مفيش رسالة غلط ([[role="alert"]]) في الصفحة.`,
              done: R`٩ سطور. حطهم في اختبار بيرسم الـ JSX ده، ويطلع أخضر.`,
              sol: R`~~~tsx
screen.getByRole('button', { name: 'امسح منى' })
screen.getByLabelText('كلمة السر')
screen.getByRole('heading', { name: 'حجوزات بكرة' })
screen.getByText('قدّامك 4')
screen.getByRole('img', { name: 'د. سلمى' })
screen.getByRole('checkbox', { name: 'كشف مستعجل' })
screen.getByLabelText('اليوم')
screen.getByTestId('chart')
expect(screen.queryByRole('alert')).not.toBeInTheDocument()
~~~

كلمة السر والتاريخ ملهمش role، فنزلنا للـ label. والـ [[<canvas>]] رسمة: لا نوع ولا كلام، فـ testid.

**الغلطات الشائعة:**

- [[getByText('امسح منى')]] للزرار الأول: الكلام المكتوب ✕، و«امسح منى» في [[aria-label]].
- [['قدامك 4']] من غير الشدّة: المقارنة بالحرف.
- [[getByRole('alert')]] للتاسعة: بترمي، والاختبار يقع والصفحة سليمة.` },
            { lvl: "تطبيق", t: R`**خلّي الفورم يتلاقى:** الاختبار ده سليم، وبيقع على أول خانة بـ [[Found a label with the text of: الاسم, however no form control was found]]. صلّح [[VisitForm.tsx]]. والفورم مرسوم مرتين في الصفحة: كل كلمة تودّي لخانة الفورم بتاعها. (من قسم ٢)

~~~tsx src/VisitForm.test.tsx
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import VisitForm from './VisitForm'

it('كل خانة بتتلاقى باسمها', () => {
  render(<VisitForm title="حجز ليك" />)

  expect(screen.getByLabelText('الاسم')).toHaveAttribute('name', 'name')
  expect(screen.getByLabelText('الموبايل')).toHaveAttribute('name', 'phone')
  expect(screen.getByLabelText('ملاحظات')).toHaveAttribute('name', 'note')
  expect(screen.getByRole('checkbox', { name: 'كشف مستعجل' })).toBeInTheDocument()
})
~~~`,
              done: R`الشروط كلها ✓. ودوس على كلمة «الاسم» في الفورم التاني: المؤشر بيروح لخانته هو.`,
              work: { react: true, h: 330, file: "App.tsx",
                start: R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
export default function VisitForm({ title }: { title: string }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label>الاسم</label> <input name="name" />
      </p>
      <p>
        <label htmlFor="phone">الموبايل</label> <input id="mobile" name="phone" type="tel" />
      </p>
      <p>
        <textarea name="note" placeholder="ملاحظات" />
      </p>
      <p>
        <input name="urgent" type="checkbox" /> كشف مستعجل
      </p>
      <button>احجز</button>
    </form>
  )
}`,
                checks: [
                  { say: R`«الاسم» و«الموبايل» مربوطين بخاناتهم`, run: R`const lab = i => [...(i.labels || [])].map(l => l.textContent).join(' ').replace(/\s+/g, ' ').trim(); const forms = $$('form'); const field = (f, n) => f && [...f.querySelectorAll('input, textarea')].find(i => lab(i) === n); const a = field(forms[0], 'الاسم'), b = field(forms[0], 'الموبايل'); return !!a && !!b && a.name === 'name' && b.name === 'phone'` },
                  { say: R`«ملاحظات» كلمة مكتوبة جنب خانتها ومربوطة بيها، مش placeholder بس`, run: R`const lab = i => [...(i.labels || [])].map(l => l.textContent).join(' ').replace(/\s+/g, ' ').trim(); const forms = $$('form'); const field = (f, n) => f && [...f.querySelectorAll('input, textarea')].find(i => lab(i) === n); const a = field(forms[0], 'ملاحظات'); return !!a && a.name === 'note'` },
                  { say: R`دوسة على كلام «كشف مستعجل» بتعلّم المربع`, run: R`const lab = i => [...(i.labels || [])].map(l => l.textContent).join(' ').replace(/\s+/g, ' ').trim(); const forms = $$('form'); const field = (f, n) => f && [...f.querySelectorAll('input, textarea')].find(i => lab(i) === n); const c = field(forms[0], 'كشف مستعجل'); if (!c || c.type !== 'checkbox') return false; const before = c.checked; await click(c.labels[0]); return c.checked !== before` },
                  { say: R`الفورم التاني: كل كلمة مربوطة بخانة فيه هو، مش في الأول`, run: R`const lab = i => [...(i.labels || [])].map(l => l.textContent).join(' ').replace(/\s+/g, ' ').trim(); const forms = $$('form'); const field = (f, n) => f && [...f.querySelectorAll('input, textarea')].find(i => lab(i) === n); return !!forms[1] && ['الاسم', 'الموبايل', 'ملاحظات', 'كشف مستعجل'].every(n => { const i = field(forms[1], n); return !!i && forms[1].contains(i.labels[0]) })` }
                ],
                bad: [
                  { why: "id مكتوب بالإيد: كلمة «الاسم» في الفورم التاني بتودّي للأول", code: R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = 'visit'

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label> <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-note'}>ملاحظات</label> <textarea id={id + '-note'} name="note" />
      </p>
      <p>
        <label>
          <input name="urgent" type="checkbox" /> كشف مستعجل
        </label>
      </p>
      <button>احجز</button>
    </form>
  )
}` },
                  { why: "aria-label بس: الاختبار بيعدّي، والكلمة على الشاشة لسه مش مربوطة", code: R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label>الاسم</label> <input aria-label="الاسم" name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-note'}>ملاحظات</label> <textarea id={id + '-note'} name="note" />
      </p>
      <p>
        <label>
          <input name="urgent" type="checkbox" /> كشف مستعجل
        </label>
      </p>
      <button>احجز</button>
    </form>
  )
}` },
                  { why: "الملاحظات لسه placeholder بس", code: R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label> <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <textarea name="note" placeholder="ملاحظات" />
      </p>
      <p>
        <label>
          <input name="urgent" type="checkbox" /> كشف مستعجل
        </label>
      </p>
      <button>احجز</button>
    </form>
  )
}` },
                  { why: "كلام المربع برّه الـ label", code: R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label> <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-note'}>ملاحظات</label> <textarea id={id + '-note'} name="note" />
      </p>
      <p>
        <label><input name="urgent" type="checkbox" /></label> كشف مستعجل
      </p>
      <button>احجز</button>
    </form>
  )
}` },
                  { why: "الـ label مربوط بخانة تانية: اتنين بيشاوروا على الاسم", code: R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label> <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-name'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-note'}>ملاحظات</label> <textarea id={id + '-note'} name="note" />
      </p>
      <p>
        <label>
          <input name="urgent" type="checkbox" /> كشف مستعجل
        </label>
      </p>
      <button>احجز</button>
    </form>
  )
}` }
                ],
                also: [R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label>الاسم <input name="name" /></label>
      </p>
      <p>
        <label>الموبايل <input name="phone" type="tel" /></label>
      </p>
      <p>
        <label>ملاحظات <textarea name="note" /></label>
      </p>
      <p>
        <label>
          <input name="urgent" type="checkbox" /> كشف مستعجل
        </label>
      </p>
      <button>احجز</button>
    </form>
  )
}`,
                  R`import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()
  const urgent = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label> <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-note'}>ملاحظات</label> <textarea id={id + '-note'} name="note" />
      </p>
      <p>
        <input id={urgent} name="urgent" type="checkbox" /> <label htmlFor={urgent}>كشف مستعجل</label>
      </p>
      <button>احجز</button>
    </form>
  )
}`]
              },
              sol: R`~~~react 330 الحل App.tsx
import VisitForm from './VisitForm'

export default function App() {
  return (
    <main>
      <VisitForm title="حجز ليك" />
      <VisitForm title="حجز لابنك" />
    </main>
  )
}
//// VisitForm.tsx
import { useId } from 'react'

export default function VisitForm({ title }: { title: string }) {
  const id = useId()

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label> <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label> <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-note'}>ملاحظات</label> <textarea id={id + '-note'} name="note" />
      </p>
      <p>
        <label>
          <input name="urgent" type="checkbox" /> كشف مستعجل
        </label>
      </p>
      <button>احجز</button>
    </form>
  )
}
~~~

كانت ٤ أعطال مختلفة: label من غير [[htmlFor]]، و [[htmlFor]] بيشاور على [[id]] مش موجود، وخانة بـ placeholder بس، ومربع كلامه مش label. وكلهم شكلهم سليم على الشاشة.

[[useId]] بتدّي كل نسخة من الفورم [[id]] مختلف. وفي المربع الـ label حوالين الخانة والكلام: مفيش [[id]] أصلًا.

**الغلطات الشائعة:**

- [[id="name"]] بالإيد: الاختبار أخضر لأنه بيرسم فورم واحد. في الصفحة اتنين، فكلمة «الاسم» في التاني بتودّي لخانة الأول.
- [[aria-label="الاسم"]] وسيبان الـ [[<label>]] لوحده: الاختبار أخضر برضه. واللي بيدوس على الكلمة مش بيحصله حاجة.` },
            { lvl: "تطبيق", t: R`**اسم لكل زرار:** كل زرار شكله ✕، والاختبار بيدوّر على [[getByRole('button', { name: 'امسح منى' })]] وبيقع. خلّي كل زرار اسمه «امسح» واسم صاحبه، وشكله على الشاشة يفضل ✕. (من المشكلة وقسم ١)`,
              done: R`الشروط كلها ✓، والصفحة شكلها متغيرش.`,
              work: { react: true, h: 200, file: "App.tsx",
                start: R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name} <button onClick={() => onRemove(name)}>✕</button>
        </li>
      ))}
    </ul>
  )
}`,
                checks: [
                  { say: R`٣ زراير، وأساميهم «امسح منى» و«امسح عمر» و«امسح سلمى»`, run: R`const nm = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || n.hidden ? '' : n.getAttribute('aria-labelledby') ? n.getAttribute('aria-labelledby').split(/\s+/).map(i => { const l = document.getElementById(i); return l ? l.textContent : '' }).join(' ') : n.getAttribute('aria-label') || n.getAttribute('alt') || [...n.childNodes].map(nm).join(''); const name = b => nm(b).replace(/\s+/g, ' ').trim(); const l = $$('button').map(name); return l.length === 3 && ['امسح منى', 'امسح عمر', 'امسح سلمى'].every(n => l.includes(n))` },
                  { say: R`مع أي أسماء تانية: كل زرار باسم صاحبه، وبينادي [[onRemove]] بيه`, run: R`const nm = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || n.hidden ? '' : n.getAttribute('aria-labelledby') ? n.getAttribute('aria-labelledby').split(/\s+/).map(i => { const l = document.getElementById(i); return l ? l.textContent : '' }).join(' ') : n.getAttribute('aria-label') || n.getAttribute('alt') || [...n.childNodes].map(nm).join(''); const name = b => nm(b).replace(/\s+/g, ' ').trim(); const got = []; const d = await render('WaitingNames', { names: ['هدى', 'كريم'], onRemove: n => got.push(n) }); const b = [...d.querySelectorAll('button')].find(b => name(b) === 'امسح كريم'); if (!b) return false; await click(b); return got.length === 1 && got[0] === 'كريم'` },
                  { say: R`الشكل زي ما هو: ✕ باينة في كل زرار، والسطر مفيهوش كلمة «امسح»`, run: R`return $$('button').length === 3 && $$('button').every(b => b.textContent.includes('✕')) && !text().includes('امسح')` }
                ],
                bad: [
                  { why: "title بدل aria-label: الزرار فيه كلام (✕)، فالاسم بيفضل ✕", code: R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name}{' '}
          <button title={'امسح ' + name} onClick={() => onRemove(name)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}` },
                  { why: "«امسح» من غير اسم صاحبه: ٣ زراير بنفس الاسم", code: R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name}{' '}
          <button aria-label="امسح" onClick={() => onRemove(name)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}` },
                  { why: "الاسم على السطر مش على الزرار", code: R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name} aria-label={'امسح ' + name}>
          {name}{' '}
          <button onClick={() => onRemove(name)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}` },
                  { why: "مكتوبة باسم منى للكل", code: R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name}{' '}
          <button aria-label="امسح منى" onClick={() => onRemove(name)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name}{' '}
          <button aria-label={$__btامسح $__{name}$__bt} onClick={() => onRemove(name)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}`,
                  R`import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name}{' '}
          <button onClick={() => onRemove(name)}><span role="img" aria-label={'امسح ' + name}>✕</span></button>
        </li>
      ))}
    </ul>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.tsx
import { useState } from 'react'
import WaitingNames from './WaitingNames'

export default function App() {
  const [names, setNames] = useState(['منى', 'عمر', 'سلمى'])

  return <WaitingNames names={names} onRemove={(name) => setNames(names.filter((n) => n !== name))} />
}
//// WaitingNames.tsx
type WaitingNamesProps = { names: string[]; onRemove: (name: string) => void }

export default function WaitingNames({ names, onRemove }: WaitingNamesProps) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>
          {name}{' '}
          <button aria-label={'امسح ' + name} onClick={() => onRemove(name)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}
~~~

[[aria-label]] بياخد مكان الكلام اللي جوه الزرار في الاسم، والشاشة متغيرتش. والاختبار واللي بيسمع الصفحة بقوا يفرّقوا بين الـ ٣.

**الغلطة الشائعة:** [[title]]. بيبقى اسم لو العنصر فاضي. الزرار ده جواه ✕، فـ [[getByRole]] لسه شايفاه اسمه «✕»، و [[title]] وصف زيادة.` },
            { lvl: "تطبيق", t: R`**نفس الزرار في مكانين، ورد بيتأخر:** اكتب [[DayLists.test.tsx]] للـ component ده، باختبارين. الأول: «مفيش حجوزات» في اليوم الفاضي بس. والتاني: منى في اليومين، ودوسة «نادي منى» بتاعة **بكرة** بتطلّع «نادينا على منى (بكرة)». (من قسم ٥ و ٦)

~~~tsx src/DayLists.tsx
import { useId, useState } from 'react'

type DayListsProps = { today: string[]; tomorrow: string[] }

export default function DayLists({ today, tomorrow }: DayListsProps) {
  const [called, setCalled] = useState('')

  function call(name: string, day: string) {
    setTimeout(() => setCalled('نادينا على ' + name + ' (' + day + ')'), 100)
  }

  return (
    <main>
      <Day title="النهارده" names={today} onCall={call} />
      <Day title="بكرة" names={tomorrow} onCall={call} />
      <p role="status">{called}</p>
    </main>
  )
}

type DayProps = { title: string; names: string[]; onCall: (name: string, day: string) => void }

function Day({ title, names, onCall }: DayProps) {
  const id = useId()

  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {names.length === 0 && <p>مفيش حجوزات</p>}
      {names.map((name) => (
        <button key={name} onClick={() => onCall(name, title)}>
          نادي {name}
        </button>
      ))}
    </section>
  )
}
~~~

وبعد الأخضر، اكسر الـ component بالدور، ورجّعه بعد كل مرة:

| | غيّر | لـ |
|---|---|---|
| أ | [[{names.length === 0 && <p>مفيش حجوزات</p>}]] | [[<p>مفيش حجوزات</p>]] |
| ب | [[onCall={call}]] في سطر «بكرة» | [[onCall={(name) => call(name, 'النهارده')}]] |
| ج | [[100]] | [[5000]] |
| د | [[<section aria-labelledby={id}>]] | [[<section>]] |`,
              done: R`[[Tests  2 passed (2)]] على السليم، وكل كسرة من الأربعة بتوقّع اختبار على الأقل.`,
              sol: R`~~~tsx src/DayLists.test.tsx
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import DayLists from './DayLists'

it('«مفيش حجوزات» في اليوم الفاضي بس', () => {
  render(<DayLists today={['منى']} tomorrow={[]} />)

  const today = within(screen.getByRole('region', { name: 'النهارده' }))
  const tomorrow = within(screen.getByRole('region', { name: 'بكرة' }))

  expect(tomorrow.getByText('مفيش حجوزات')).toBeInTheDocument()
  expect(today.queryByText('مفيش حجوزات')).not.toBeInTheDocument()
})

it('منى في اليومين: بننادي بتاعة بكرة', async () => {
  const user = userEvent.setup()
  render(<DayLists today={['منى']} tomorrow={['منى']} />)

  const tomorrow = within(screen.getByRole('region', { name: 'بكرة' }))
  await user.click(tomorrow.getByRole('button', { name: 'نادي منى' }))

  expect(await screen.findByText('نادينا على منى (بكرة)')).toBeInTheDocument()
})
~~~

[[section]] بقت [[region]] لأن ليها اسم من الـ [[<h2>]]. و [[within]] بتضيّق البحث فيها. وللرد [[findByText]]، لأنه بيوصل بعد ١٠٠ ms.

| الكسرة | وقع |
|---|---|
| أ | الأول: [[expect(element).not.toBeInTheDocument()]]، لقاها في «النهارده» |
| ب | التاني: الرد كان «نادينا على منى (النهارده)» |
| ج | التاني، بعد ثانية انتظار |
| د | الاتنين: [[Unable to find an accessible element with the role "region"]] |

**الغلطات الشائعة:**

- «مفيش حجوزات» موجودة في بكرة وخلاص، من غير سؤال عن النهارده. كسرة أ بتعدّي.
- [[getAllByRole('button')]] وتاخد التاني: شغالة هنا، وأول ما حد يزيد في «النهارده» بتنادي على حد تاني.` },
            { lvl: "تحدي", t: R`**اختبار بيقع من غير سبب:** الـ component ده عليه اختبار أخضر. اتعمل له شكل جديد، والصفحة شغالة، والاختبار وقع. اكتبه من جديد بحيث يعدّي على **الاتنين**. (من قسم ٤)

~~~tsx src/PersonCard.tsx (القديم)
type PersonCardProps = { name: string; onCall: () => void; onRemove: () => void }

export default function PersonCard({ name, onCall, onRemove }: PersonCardProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <button className="blue" onClick={onCall}>
        نادي
      </button>
      <button className="red" onClick={onRemove}>
        شيل
      </button>
    </div>
  )
}
~~~

~~~tsx src/PersonCard.tsx (الجديد)
type PersonCardProps = { name: string; onCall: () => void; onRemove: () => void }

export default function PersonCard({ name, onCall, onRemove }: PersonCardProps) {
  return (
    <article className="person">
      <header>
        <h3>{name}</h3>
        <button className="ghost" onClick={onRemove}>
          شيل
        </button>
      </header>
      <button className="main" onClick={onCall}>
        نادي
      </button>
    </article>
  )
}
~~~

~~~tsx src/PersonCard.test.tsx
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import PersonCard from './PersonCard'

it('«شيل» بيشيل منى', async () => {
  const user = userEvent.setup()
  const onRemove = vi.fn()
  const { container } = render(<PersonCard name="منى" onCall={() => {}} onRemove={onRemove} />)

  expect(container.querySelector('.card > h3')?.textContent).toBe('منى')
  await user.click(container.querySelectorAll('button')[1])

  expect(onRemove).toHaveBeenCalledTimes(1)
})
~~~

ولازم يقع لو كسرت الجديد بأي واحدة: (أ) زرار «شيل» بينادي [[onCall]]. (ب) «شيل» بقت [[<div>]]. (ج) الـ [[<h3>]] من غير الاسم.`,
              done: R`نفس ملف الاختبار أخضر على القديم والجديد، وأحمر مع كل كسرة من التلاتة.`,
              sol: R`~~~tsx src/PersonCard.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import PersonCard from './PersonCard'

it('«شيل» بيشيل منى', async () => {
  const user = userEvent.setup()
  const onCall = vi.fn()
  const onRemove = vi.fn()
  render(<PersonCard name="منى" onCall={onCall} onRemove={onRemove} />)

  expect(screen.getByRole('heading', { name: 'منى' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'شيل' }))

  expect(onRemove).toHaveBeenCalledTimes(1)
  expect(onCall).not.toHaveBeenCalled()
})
~~~

القديم كان مربوط بـ ٣ حاجات المستخدم مش شايفها: [[.card]]، وإن الـ [[<h3>]] ابنها على طول، وإن «شيل» تاني زرار. وقع على أول واحدة: [[expected undefined to be 'منى']].

والجديد بيسأل: فيه عنوان اسمه منى؟ وزرار اسمه «شيل»؟ ودول في الشكلين.

| الكسرة | الرسالة |
|---|---|
| أ | [[expected "vi.fn()" to be called 1 times, but got 0 times]] |
| ب | [[Unable to find an accessible element with the role "button" and name "شيل"]] |
| ج | [[Unable to find an accessible element with the role "heading" and name "منى"]] |

**الغلطات الشائعة:**

- تغيّر رقم الزرار من 1 لـ 0، و [[.card]] لـ [[.person]]: رجع أخضر لحد أول تعديل جاي.
- [[getByText('شيل')]]: بيعدّي على الاتنين، وبيعدّي على كسرة ب كمان.` }
          ],
          ref: [
            { t: "Testing Library: About Queries", url: "https://testing-library.com/docs/queries/about" },
            { t: "ByRole", url: "https://testing-library.com/docs/queries/byrole" },
            { t: "ByLabelText", url: "https://testing-library.com/docs/queries/bylabeltext" },
            { t: "ByPlaceholderText", url: "https://testing-library.com/docs/queries/byplaceholdertext" },
            { t: "ByText", url: "https://testing-library.com/docs/queries/bytext" },
            { t: "ByDisplayValue", url: "https://testing-library.com/docs/queries/bydisplayvalue" },
            { t: "ByAltText", url: "https://testing-library.com/docs/queries/byalttext" },
            { t: "ByTitle", url: "https://testing-library.com/docs/queries/bytitle" },
            { t: "ByTestId", url: "https://testing-library.com/docs/queries/bytestid" },
            { t: "Querying Within Elements", url: "https://testing-library.com/docs/dom-testing-library/api-within" },
            { t: "W3C: HTML Accessibility API Mappings", url: "https://www.w3.org/TR/html-aam-1.0/" }
          ]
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
