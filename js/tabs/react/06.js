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
            how: R`[[jsdom]] بيدّي Node الـ [[document]] والـ events، من غير رسم: كل عنصر مقاسه صفر، ومفيش أماكن ولا scroll. [[render]] بتعمل [[<div>]] في [[document.body]] وترسم جواه بـ React نفسها. و Testing Library بتستنى React تخلّص كل تحديث قبل السطر اللي بعده.`,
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
