// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "أول نسخة متختبرة",
      l: 1,
      n: "هتكتب لفورم الحجز اختبارات بتستخدمه زي إنسان، ومفيش نشر من غيرها.",
      pre: [{ to: "js/اختبار JS بـ Vitest", why: R`[[it]] و [[expect]] و [[vi.fn()]]` }, { to: "react/useId", why: R`كل خانة وكلمتها` }, { to: "git/git و GitHub Actions", why: R`الـ workflow في المشروع الكبير` }],
      goal: [
        R`تجهّز أي مشروع Vite للاختبارات، وتعرف من الرسالة إيه الناقص.`,
        R`تكتب اختبار بيستخدم الصفحة زي إنسان، وتشوفه أحمر قبل ما تصدّقه.`,
        R`تلاقي أي عنصر باسمه، ولو مالوش اسم تصلّح الـ component.`,
        R`تعرف الاختبار اللي بيكدب: قيمة مرة واحدة، أو رد بييجي فورًا.`,
        R`تمنع النشر لو اختبار وقع.`
      ],
      projects: [
        { lvl: "صغير", dir: "turn-board", t: R`لوحة الدور، وعليها ٤ اختبارات`,
          what: R`لوحة بتقول الرقم اللي عليه الدور: «نادي اللي بعده»، و«رجّع واحد» لو ناديت بالغلط، وعدد الفاضل. هتبني الـ component، وتكتب له ٤ اختبارات: أول ما تفتح، وكل نداء، وآخر رقم، والرجوع. سطّب أدوات الاختبار، وحط [[vite.config.ts]] و [[src/test/setup.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library». من درس «Vitest + Testing Library».`,
          done: R`[[Tests  4 passed (4)]]. وبعدها ٨ كسرات بالدور، وكل واحدة بتوقّع اختبار: شيل [[disabled]] من أي زرار، خلّي النداء يزوّد 2، خلّي الرجوع يرجع لـ 0، نقّص الفاضل واحد، اقفل زرار النداء بدري بواحد، واقفل «رجّع واحد» بعد أول نداء، وبعد آخر نداء.`,
          ext: R`زوّد «نادي تاني على نفس الرقم» بعدّاد «اتنادى 3 مرات»، واكتب اختباره الأول. أو اعرض آخر ٣ أرقام اتنادت: لما ترجّع واحد، القايمة المفروض تعمل إيه؟`,
          sol: R`**الشكل النهائي.** نادي لحد الآخر، ورجّع:

~~~react 330 App.tsx
import TurnBoard from './TurnBoard'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>عيادة النخيل</h1>
      <TurnBoard tickets={4} />
    </main>
  )
}
//// TurnBoard.tsx
import { useState } from 'react'

export default function TurnBoard({ tickets }: { tickets: number }) {
  const [called, setCalled] = useState(0) // آخر رقم اتنادى. 0: لسه محدش

  const waiting = tickets - called
  let now = 'دلوقتي رقم ' + called
  if (called === 0) now = 'لسه محدش اتنادى'

  return (
    <section className="board">
      <p className="now" role="status">
        {now}
      </p>
      <p>{waiting === 0 ? 'ده آخر رقم النهارده' : 'فاضل ' + waiting}</p>
      <div className="buttons">
        <button className="button strong" disabled={waiting === 0} onClick={() => setCalled(called + 1)}>
          نادي اللي بعده
        </button>
        <button className="button" disabled={called === 0} onClick={() => setCalled(called - 1)}>
          رجّع واحد
        </button>
      </div>
    </section>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.board { display: grid; gap: 12px; justify-items: center; text-align: center; background: #17323a; color: #fff8e8; border-radius: 6px 60px 6px 22px; padding: 24px; }
.board p { margin: 0; }
.now { font-size: 30px; font-weight: 800; color: #ffc247; }
.buttons { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.board .button { color: #17323a; }
~~~

**التجهيز** (زي قسم ١ من أول درس، ومكرر هنا عشان يبقى قدامك):

~~~powershell
npm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom
~~~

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

وفي [[package.json]] جوه [[scripts]]: [["test": "vitest",]]. والشكل كله في [[src/App.css]].

~~~tsx src/TurnBoard.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import TurnBoard from './TurnBoard'

it('في الأول: محدش اتنادى، ومفيش حاجة ترجعها', () => {
  render(<TurnBoard tickets={3} />)

  expect(screen.getByText('لسه محدش اتنادى')).toBeInTheDocument()
  expect(screen.getByText('فاضل 3')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'رجّع واحد' })).toBeDisabled()
})

it('كل نداء رقم واحد، والفاضل بينقص', async () => {
  const user = userEvent.setup()
  render(<TurnBoard tickets={3} />)

  await user.click(screen.getByRole('button', { name: 'نادي اللي بعده' }))
  expect(screen.getByText('دلوقتي رقم 1')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'نادي اللي بعده' }))
  expect(screen.getByText('دلوقتي رقم 2')).toBeInTheDocument()
  expect(screen.getByText('فاضل 1')).toBeInTheDocument()
})

it('آخر رقم: بيقول كده، والنداء بيقف', async () => {
  const user = userEvent.setup()
  render(<TurnBoard tickets={2} />)
  const next = screen.getByRole('button', { name: 'نادي اللي بعده' })

  await user.click(next)
  expect(next).toBeEnabled()
  await user.click(next)

  expect(screen.getByText('دلوقتي رقم 2')).toBeInTheDocument()
  expect(screen.getByText('ده آخر رقم النهارده')).toBeInTheDocument()
  expect(next).toBeDisabled()
})

it('«رجّع واحد» شغال بعد آخر نداء وبعد أول نداء، ورقم واحد كل مرة', async () => {
  const user = userEvent.setup()
  render(<TurnBoard tickets={2} />)
  const next = screen.getByRole('button', { name: 'نادي اللي بعده' })
  const back = screen.getByRole('button', { name: 'رجّع واحد' })

  await user.click(next)
  await user.click(next)
  await user.click(back)
  expect(screen.getByRole('status')).toHaveTextContent('دلوقتي رقم 1')
  expect(screen.getByText('فاضل 1')).toBeInTheDocument()

  await user.click(back)
  expect(screen.getByRole('status')).toHaveTextContent('لسه محدش اتنادى')
})
~~~

**ليه كده:**

- **state واحدة:** آخر رقم اتنادى. الفاضل بيتحسب منها، فمستحيل الاتنين يختلفوا.
- **[[tickets]] صغيرة في كل اختبار.** بـ 2 بتوصل للآخر بندائين. و prop زي دي هي اللي بتخلّي الـ component سهل يتختبر.
- **الاختبار التالت بيسأل قبل الآخر كمان:** [[toBeEnabled()]] بعد أول نداء. من غيرها، زرار بيتقفل بدري بواحد محدش بيمسكه.
- **والرابع بينادي مرتين قبل ما يرجّع.** لو نادى مرة، «رجّع واحد» و«ارجع للأول» شكلهم واحد. وبيرجّع من آخر رقم ومن أول رقم: ناديت بالغلط في أي مكان، لازم تقدر ترجع.
- **[[getByRole('status')]]** في الرابع: الرقم متغيّر، و [[role="status"]] بتخلّي اللي بيسمع الصفحة يعرفه من غير ما يدوّر. لو حد شالها، الشاشة مش هتقول.

| الكسرة | وقع |
|---|---|
| [[disabled]] اتشالت من «نادي» | التالت |
| النداء بيزوّد 2 | التاني والتالت |
| الرجوع لـ 0 | الرابع بس |
| الفاضل ناقص واحد | الأربعة |
| [[disabled]] اتشالت من «رجّع» | الأول |
| قفل النداء بدري بواحد | التالت والرابع |
| «رجّع» مقفول بعد أول نداء | الرابع |
| «رجّع» مقفول بعد آخر نداء | الرابع |

**الغلطات اللي هتقابلك:** [[getByText('فاضل')]] من غير الرقم: النص بيتقارن كله، فمش هتلاقيه. وتستورد الـ [[<App>]] وتختبره: الرقم 4 جواه، ومش بإيدك.

**اتجرّب:** ٤ اختبارات خضر على السليم، و ١١ كسرة (الـ ٨ دول وغيرهم) كل واحدة حمرا. و [[tsc]] و ESLint نضاف.` },
        { lvl: "صغير", dir: "name-required", t: R`رسالة «الاسم مطلوب»، واللي مش بيشوفها`,
          what: R`خانة اسم وزرار «زوّد»، وقايمة بتكبر. لو الاسم فاضي أو مسافات: رسالة «الاسم مطلوب»، والمؤشر يرجع للخانة، والرسالة تختفي مع أول حرف. هتكتب ٥ اختبارات، ومنهم اختبار إن الرسالة **مربوطة** بالخانة: اللي بيسمع الصفحة لازم توصله، واختبار إن الإرسال مبيحمّلش الصفحة. أدوات جديدة هتحتاجها: [[user.tab()]] بتخرج من الخانة زي زرار Tab، و [[user.keyboard('م')]] بتكتب في المكان اللي عليه التركيز، و [[toBeInvalid()]] بتسأل عن [[aria-invalid]]، و [[fireEvent.submit(box)]] بترجّع [[false]] لو [[preventDefault]] اتنادت. سطّب أدوات الاختبار، وحط [[vite.config.ts]] و [[src/test/setup.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library». من درسين «Vitest + Testing Library» و«queries».`,
          done: R`[[Tests  5 passed (5)]]. وشيل [[aria-describedby]]: الشاشة زي ما هي بالظبط، والاختبار وقع. ورجّعها، وشيل [[e.preventDefault()]]: الأخير بس اللي وقع.`,
          ext: R`ارفض اسم متكرر برسالة تانية، واكتب اختبارها الأول. أو خلّي الاسم المكتوب يفضل لو [[onAdd]] رجّعت [[false]].`,
          sol: R`**الشكل النهائي.** دوس «زوّد» على الفاضي، وبعدها اكتب حرف:

~~~react 330 App.tsx
import { useState } from 'react'
import NameForm from './NameForm'
import './App.css'

export default function App() {
  const [names, setNames] = useState<string[]>([])

  return (
    <main className="page">
      <h1>قايمة الانتظار</h1>
      <NameForm onAdd={(name) => setNames([...names, name])} />
      <ol>
        {names.map((name, i) => (
          <li key={i}>{name}</li>
        ))}
      </ol>
    </main>
  )
}
//// NameForm.tsx
import { useId, useState, type SubmitEvent } from 'react'

export default function NameForm({ onAdd }: { onAdd: (name: string) => void }) {
  const id = useId()
  const [name, setName] = useState('')
  const [hasTried, setHasTried] = useState(false)

  const cleanName = name.trim()
  const isMissing = hasTried && cleanName === ''

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (cleanName === '') {
      setHasTried(true)
      const field = e.currentTarget.elements.namedItem('name')
      if (field instanceof HTMLElement) field.focus()
      return
    }
    onAdd(cleanName)
    setName('')
    setHasTried(false)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        الاسم
        <input
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={isMissing}
          aria-describedby={isMissing ? id : undefined}
        />
      </label>
      {isMissing && (
        <p id={id} className="error">
          الاسم مطلوب
        </p>
      )}
      <button className="button strong">زوّد</button>
    </form>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.form { display: grid; gap: 12px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; }
.form label { display: grid; gap: 4px; font-weight: 700; }
.form input { width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.form input[aria-invalid='true'] { border-color: #b3261e; }
.form .button { justify-self: start; padding-inline: 32px; }
.error { color: #b3261e; font-weight: 700; margin: 0; }
~~~

التجهيز نفس المشروع اللي فات: نفس الباكدجات، و [[vite.config.ts]] و [[src/test/setup.ts]] و [["test": "vitest"]].

~~~tsx src/NameForm.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import NameForm from './NameForm'

it('بيبعت الاسم من غير مسافات، ويفضّي الخانة', async () => {
  const user = userEvent.setup()
  const onAdd = vi.fn()
  render(<NameForm onAdd={onAdd} />)

  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), ' منى علي {Enter}')

  expect(onAdd.mock.calls).toEqual([['منى علي']])
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveValue('')
  expect(screen.queryByText('الاسم مطلوب')).not.toBeInTheDocument()
})

it('الرسالة مش بتظهر قبل أول محاولة', async () => {
  const user = userEvent.setup()
  render(<NameForm onAdd={() => {}} />)

  await user.click(screen.getByRole('textbox', { name: 'الاسم' }))
  await user.tab()

  expect(screen.queryByText('الاسم مطلوب')).not.toBeInTheDocument()
})

it('مسافات بس: رسالة مربوطة بالخانة، والمؤشر رجعلها، ومفيش حاجة اتبعتت', async () => {
  const user = userEvent.setup()
  const onAdd = vi.fn()
  render(<NameForm onAdd={onAdd} />)
  const box = screen.getByRole('textbox', { name: 'الاسم' })

  await user.type(box, '   ')
  await user.click(screen.getByRole('button', { name: 'زوّد' }))

  expect(box).toHaveAccessibleDescription('الاسم مطلوب')
  expect(box).toBeInvalid()
  expect(box).toHaveFocus()
  expect(onAdd).not.toHaveBeenCalled()
})

it('أول حرف بيشيل الرسالة، ومبترجعش بعد الإرسال', async () => {
  const user = userEvent.setup()
  render(<NameForm onAdd={() => {}} />)

  await user.click(screen.getByRole('button', { name: 'زوّد' }))
  expect(screen.getByText('الاسم مطلوب')).toBeInTheDocument()

  await user.keyboard('م')
  expect(screen.queryByText('الاسم مطلوب')).not.toBeInTheDocument()
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toBeValid()

  await user.keyboard('{Enter}')
  expect(screen.queryByText('الاسم مطلوب')).not.toBeInTheDocument()
})

it('الإرسال مبيحمّلش الصفحة', () => {
  render(<NameForm onAdd={() => {}} />)

  expect(fireEvent.submit(screen.getByRole('textbox', { name: 'الاسم' }))).toBe(false)
})
~~~

**ليه كده:**

- **[[toHaveAccessibleDescription('الاسم مطلوب')]]** بتسأل: الرسالة دي بتاعة الخانة دي؟ [[getByText('الاسم مطلوب')]] بيعدّي والرسالة في آخر الصفحة ومحدش سامعها.
- **[[toBeInvalid()]] و [[toHaveFocus()]]:** الخانة متعلّمة غلط، والمؤشر فيها. ٣ أسئلة على لحظة واحدة، فهما في اختبار واحد.
- **[[user.tab()]]:** دوسة Tab. دخلنا الخانة وخرجنا منها من غير كتابة: لو الرسالة ظهرت هنا، بنلوم حد لسه ممحاولش.
- **[[user.keyboard('م')]]** بيكتب في المكان اللي عليه التركيز. لو المؤشر مرجعش للخانة، الحرف بيروح في الهوا والاختبار بيقع.
- **[['{Enter}']]** في آخر [[user.type]]: الناس بتبعت الفورم من الكيبورد. اختبار بـ Enter واختبار بالزرار.
- **الرسالة بتتحسب:** [[hasTried && cleanName === '']]. فأول حرف بيشيلها من غير كود زيادة. و [[setHasTried(false)]] بعد الإرسال مهمة: الخانة فضيت، ومن غيرها الرسالة بترجع على حد لسه باعت اسمه صح.
- **[[expect(fireEvent.submit(…)).toBe(false)]]:** الاختبارات الأربعة الباقية خضر حتى من غير [[preventDefault]]، لأن jsdom مبيحمّلش صفحات. في المتصفح الصفحة هتتحمّل من الأول والقايمة تضيع.

| الكسرة | وقع |
|---|---|
| من غير [[trim()]] | الأول والتالت |
| الرسالة من الأول من غير [[hasTried]] | الأول والتاني والرابع |
| من غير [[aria-describedby]] | التالت |
| المؤشر مرجعش | التالت والرابع |
| الخانة مفضيتش بعد الإرسال | الأول |
| الرسالة مبتختفيش | الرابع |
| من غير [[setHasTried(false)]] | الرابع |
| من غير [[preventDefault]] | الخامس |

**الغلطات اللي هتقابلك:** [[expect(screen.getByText('الاسم مطلوب')).not.toBeInTheDocument()]]: بيرمي، لأن [[getBy]] ملقاش حاجة. [[queryBy]] هنا. و [[required]] على الخانة: في Chrome المتصفح بيوقف الإرسال برسالته هو، ورسالتك مبتظهرش.

**اتجرّب:** ٥ اختبارات خضر، و ١٤ كسرة كلها حمرا. و [[tsc]] و ESLint نضاف.` },
        { lvl: "متوسط", dir: "visit-form", t: R`فورم حجز كامل، واختبار لكل حالة`,
          what: R`فورم زيارة: اسم وموبايل وخدمة ويوم و«كشف مستعجل». بيبعت لسيرفر وهمي بيتأخر، وأول محاولة بتفشل. هتختبر الحالات كلها: فاضي، وناقص، وبيتبعت، وفشل، وتم، وحجز تاني. وعشان الاختبار ميستناش السيرفر: الفورم بياخد دالة الإرسال prop اسمها [[send]]. أدوات جديدة هتحتاجها: [[user.selectOptions(select, 'كشف')]] بتختار من القايمة، و [[user.type(day, '2027-03-14')]] بتكتب تاريخ، و [[user.dblClick(button)]] دوستين ورا بعض، و [[() => new Promise(() => {})]] سيرفر مبيردّش أبدًا، و [[mockRejectedValueOnce(new Error('…'))]] وبعدها [[mockResolvedValueOnce(8)]] أول نداء يفشل والتاني ينجح. سطّب أدوات الاختبار، وحط [[vite.config.ts]] و [[src/test/setup.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library». من دروس الوحدة كلها.`,
          done: R`[[Tests  7 passed (7)]] في ثواني، ومفيش فيهم انتظار 900ms. وامسح [[disabled]] من الـ [[<fieldset>]]: اختبار «وقت الإرسال» بس اللي وقع.`,
          ext: R`بعد الفشل، لو عدّلت خانة، الرسالة بتختفي. مفيش اختبار بيمسك ده: اكتبه، واكسر الكود وشوفه أحمر. وامنع يوم فات: هتعرف «النهارده» منين جوه الاختبار؟`,
          sol: R`**الشكل النهائي.** ابعته فاضي، وبعدها املاه وابعته (أول محاولة بتفشل عن قصد):

~~~react 560 App.tsx
import { sendVisit } from './server'
import VisitForm from './VisitForm'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>احجز زيارة</h1>
      <VisitForm send={sendVisit} />
    </main>
  )
}
//// VisitForm.tsx
import { useId, useState, type SubmitEvent } from 'react'
import TextField from './TextField'
import { cleanPhone, emptyVisit, findErrors, services, type Visit } from './visit'

type Status = 'typing' | 'sending' | 'failed'

export default function VisitForm({ send }: { send: (visit: Visit) => Promise<number> }) {
  const serviceId = useId()
  const [visit, setVisit] = useState(emptyVisit)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [number, setNumber] = useState<number | null>(null)

  const errors = hasTried ? findErrors(visit) : {}

  function change(changes: Partial<Visit>) {
    setVisit({ ...visit, ...changes })
    setStatus('typing')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(visit))
    if (firstWrong) {
      setHasTried(true)
      const field = e.currentTarget.elements.namedItem(firstWrong)
      if (field instanceof HTMLElement) field.focus()
      return
    }

    setStatus('sending')
    try {
      setNumber(await send({ ...visit, name: visit.name.trim(), phone: cleanPhone(visit.phone) }))
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setVisit(emptyVisit)
    setHasTried(false)
    setNumber(null)
  }

  if (number !== null) {
    return (
      <section className="done">
        <p role="status">حجزك تم يا {visit.name.trim()}، رقمك</p>
        <strong>{number}</strong>
        <button className="button" autoFocus onClick={handleAgain}>
          حجز تاني
        </button>
      </section>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={status === 'sending'}>
        <TextField
          label="الاسم"
          name="name"
          value={visit.name}
          error={errors.name}
          onChange={(name) => change({ name })}
        />
        <TextField
          label="الموبايل"
          name="phone"
          type="tel"
          value={visit.phone}
          error={errors.phone}
          onChange={(phone) => change({ phone })}
        />
        <div className="field">
          <label htmlFor={serviceId}>الخدمة</label>
          <select
            id={serviceId}
            name="service"
            value={visit.service}
            aria-invalid={errors.service !== undefined}
            aria-describedby={errors.service ? serviceId + '-error' : undefined}
            onChange={(e) => change({ service: e.target.value })}
          >
            <option value="" disabled>
              اختار الخدمة
            </option>
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
          {errors.service && (
            <p id={serviceId + '-error'} className="error">
              {errors.service}
            </p>
          )}
        </div>
        <TextField
          label="اليوم"
          name="day"
          type="date"
          value={visit.day}
          error={errors.day}
          onChange={(day) => change({ day })}
        />
        <label>
          <input type="checkbox" checked={visit.isUrgent} onChange={(e) => change({ isUrgent: e.target.checked })} />{' '}
          كشف مستعجل
        </label>
        {status === 'failed' && (
          <p className="error" role="alert">
            النت قطع. اللي كتبته لسه هنا، ابعته تاني.
          </p>
        )}
        <button className="button strong">
          {status === 'typing' && 'احجز'}
          {status === 'sending' && 'بنبعت…'}
          {status === 'failed' && 'ابعت تاني'}
        </button>
      </fieldset>
    </form>
  )
}
//// TextField.tsx
import { useId } from 'react'

type TextFieldProps = {
  label: string
  name: string
  value: string
  error?: string
  type?: 'text' | 'tel' | 'date'
  onChange: (value: string) => void
}

export default function TextField({ label, name, value, error, type = 'text', onChange }: TextFieldProps) {
  const id = useId()

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        aria-invalid={error !== undefined}
        aria-describedby={error ? id + '-error' : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <p id={id + '-error'} className="error">
          {error}
        </p>
      )}
    </div>
  )
}
//// visit.ts
export type Visit = { name: string; phone: string; service: string; day: string; isUrgent: boolean }

export const emptyVisit: Visit = { name: '', phone: '', service: '', day: '', isUrgent: false }

export const services = ['كشف', 'تنضيف', 'متابعة']

export function cleanPhone(text: string) {
  return text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g, '')
}

export function findErrors(visit: Visit) {
  const errors: { name?: string; phone?: string; service?: string; day?: string } = {}
  if (visit.name.trim() === '') errors.name = 'الاسم مطلوب'
  if (!/^01\d{9}$/.test(cleanPhone(visit.phone))) errors.phone = 'اكتب 11 رقم بيبدأوا بـ 01'
  if (visit.service === '') errors.service = 'اختار الخدمة'
  if (visit.day === '') errors.day = 'اختار اليوم'
  return errors
}
//// server.ts
import type { Visit } from './visit'

// سيرفر وهمي: بيرد بعد 900ms، وأول محاولة بتفشل عن قصد
let tries = 0

export async function sendVisit(visit: Visit) {
  await new Promise((resolve) => setTimeout(resolve, 900))
  tries += 1
  if (tries === 1) throw new Error('النت قطع')
  console.log('وصل', visit)
  return 5 + tries
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.form fieldset { border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; background: #fffdf8; margin: 0; padding: 18px; min-width: 0; display: grid; gap: 14px; }
.form fieldset:disabled { opacity: 0.6; }
.field { display: grid; gap: 4px; }
.field label { font-weight: 700; }
.field input, .field select { width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.field [aria-invalid='true'] { border-color: #b3261e; }
.error { color: #b3261e; font-weight: 700; margin: 0; }
.form .button { justify-self: start; padding-inline: 32px; }
.done { display: grid; gap: 12px; justify-items: center; text-align: center; background: #17323a; color: #fff8e8; border-radius: 6px 60px 6px 22px; padding: 24px; }
.done p { margin: 0; }
.done strong { font-size: 60px; line-height: 1.1; color: #ffc247; }
.done .button { color: #17323a; }
~~~

التجهيز نفس مشروع «لوحة الدور»، من غير أي زيادة.

~~~tsx src/VisitForm.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import VisitForm from './VisitForm'

async function fillForm(user: UserEvent) {
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), ' منى علي ')
  await user.type(screen.getByRole('textbox', { name: 'الموبايل' }), '٠١٠٠ ٠٠٠ ٠٠٠٩')
  await user.selectOptions(screen.getByRole('combobox', { name: 'الخدمة' }), 'كشف')
  await user.type(screen.getByLabelText('اليوم'), '2027-03-14')
  await user.click(screen.getByRole('checkbox', { name: 'كشف مستعجل' }))
}

it('فورم كامل: الحجز بيوصل نضيف مرة واحدة، والرقم بيظهر', async () => {
  const user = userEvent.setup()
  const send = vi.fn().mockResolvedValue(7)
  render(<VisitForm send={send} />)

  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(await screen.findByText('حجزك تم يا منى علي، رقمك')).toBeInTheDocument()
  expect(screen.getByText('7')).toBeInTheDocument()
  expect(send.mock.calls).toEqual([
    [{ name: 'منى علي', phone: '01000000009', service: 'كشف', day: '2027-03-14', isUrgent: true }],
  ])
})

it('فورم فاضي: رسالة عند كل خانة، والمؤشر في الاسم، ومفيش طلب', async () => {
  const user = userEvent.setup()
  const send = vi.fn()
  render(<VisitForm send={send} />)

  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(screen.getByLabelText('الاسم')).toHaveAccessibleDescription('الاسم مطلوب')
  expect(screen.getByLabelText('الموبايل')).toHaveAccessibleDescription('اكتب 11 رقم بيبدأوا بـ 01')
  expect(screen.getByLabelText('الخدمة')).toHaveAccessibleDescription('اختار الخدمة')
  expect(screen.getByLabelText('اليوم')).toHaveAccessibleDescription('اختار اليوم')
  expect(screen.getByLabelText('الاسم')).toHaveFocus()
  expect(send).not.toHaveBeenCalled()
})

it('موبايل ناقص رقم: هو بس اللي عليه رسالة', async () => {
  const user = userEvent.setup()
  const send = vi.fn()
  render(<VisitForm send={send} />)

  await fillForm(user)
  await user.type(screen.getByLabelText('الموبايل'), '{Backspace}')
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(screen.getByLabelText('الموبايل')).toBeInvalid()
  expect(screen.getByLabelText('الموبايل')).toHaveFocus()
  expect(screen.getByLabelText('الاسم')).toBeValid()
  expect(send).not.toHaveBeenCalled()
})

it('وقت الإرسال: الزرار مقفول، ودوستين بطلب واحد', async () => {
  const user = userEvent.setup()
  const send = vi.fn(() => new Promise<number>(() => {})) // سيرفر مبيردّش
  render(<VisitForm send={send} />)

  await fillForm(user)
  await user.dblClick(screen.getByRole('button', { name: 'احجز' }))

  expect(screen.getByRole('button', { name: 'بنبعت…' })).toBeDisabled()
  expect(send).toHaveBeenCalledTimes(1)
})

it('النت قطع: اللي اتكتب بيفضل، و«ابعت تاني» بتبعته', async () => {
  const user = userEvent.setup()
  const send = vi.fn().mockRejectedValueOnce(new Error('النت قطع')).mockResolvedValueOnce(8)
  render(<VisitForm send={send} />)

  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('النت قطع')
  expect(screen.getByLabelText('اليوم')).toHaveValue('2027-03-14')

  await user.click(screen.getByRole('button', { name: 'ابعت تاني' }))
  expect(await screen.findByText('8')).toBeInTheDocument()
  expect(send).toHaveBeenCalledTimes(2)
  expect(send.mock.calls[1]).toEqual(send.mock.calls[0])
})

it('«حجز تاني» بيرجّع فورم فاضي من غير رسايل', async () => {
  const user = userEvent.setup()
  render(<VisitForm send={vi.fn().mockResolvedValue(7)} />)

  await user.click(screen.getByRole('button', { name: 'احجز' }))
  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))
  await user.click(await screen.findByRole('button', { name: 'حجز تاني' }))

  for (const name of ['الاسم', 'الموبايل', 'الخدمة', 'اليوم']) {
    expect(screen.getByLabelText(name)).toHaveValue('')
  }
  expect(screen.getByLabelText('الاسم')).toBeValid()
  expect(screen.getByRole('checkbox', { name: 'كشف مستعجل' })).not.toBeChecked()
})

it('الإرسال مبيحمّلش الصفحة', () => {
  render(<VisitForm send={vi.fn()} />)

  expect(fireEvent.submit(screen.getByLabelText('الاسم'))).toBe(false)
})
~~~

**الجديد في الاختبار:**

- **[[user.selectOptions(select, 'كشف')]]** بيختار زي الناس، بالكلام الباين أو بالـ [[value]].
- **التاريخ:** [[user.type(…, '2027-03-14')]]. الشكل ده بس، سنة وشهر ويوم، مهما كان شكله على الشاشة. والخانة ملهاش role، فـ [[getByLabelText]].
- **[[fillForm(user)]]:** دالة عادية بتملا الفورم، عشان ٥ اختبارات يبدأوا من نفس المكان. ادّيها الـ [[user]] بتاع الاختبار، متعملش واحد جديد جواها.
- **سيرفر مبيردّش:** [[new Promise<number>(() => {})]]. بيوقّف الفورم على «بنبعت…»، فتقدر تسأله براحتك.
- **[[mockRejectedValueOnce]] وبعدها [[mockResolvedValueOnce]]:** أول نداء يفشل، والتاني ينجح.

**ليه كده:**

- **[[send]] prop:** الصفحة بتديله السيرفر، والاختبار بيديله [[vi.fn()]]. نفس فكرة [[onBook]] في الدرس.
- **[[toEqual]] على [[send.mock.calls]]:** بيمسك ٣ حاجات مرة واحدة: اتبعت كام مرة، وكل خانة، والموبايل بعد التنضيف. وبعد الفشل بنقارن النداء التاني بالأول: «ابعت تاني» لازم تبعت نفس الحجز، مش حجز ناقص.
- **[[toHaveBeenCalledTimes(1)]] بعد [[dblClick]]:** أول دوسة بتقفل الـ [[<fieldset>]]، والتانية بتقع على زرار مقفول.

| الكسرة | وقع |
|---|---|
| الـ [[<fieldset>]] مبيتقفلش | وقت الإرسال |
| الفشل بيمسح اللي اتكتب | النت قطع |
| الموبايل بيتبعت من غير تنضيف | فورم كامل |
| المؤشر مبيروحش لأول غلط | فاضي، وموبايل ناقص |
| رسالة الخدمة مش مربوطة بيها | فاضي |
| فحص الاسم بس | موبايل ناقص |
| «مستعجل» مبيتخزّنش | فورم كامل |
| الطلب بيتبعت قبل الفحص | فاضي، وموبايل ناقص |
| الرسايل بتفضل بعد «حجز تاني» | حجز تاني |
| الموبايل والخدمة واليوم بيفضلوا بعد «حجز تاني» | حجز تاني |
| الفشل بيشيل «مستعجل» | النت قطع |
| من غير [[preventDefault]] | الإرسال مبيحمّلش الصفحة |

**الغلطات اللي هتقابلك:** تختبر دوستين بـ [[mockResolvedValue]]: الرد بييجي فورًا، فالفورم بيختفي بين الدوستين، والاختبار أخضر حتى من غير [[disabled]]. وتكتب [[getByText('حجزك تم …')]] بعد الدوسة على طول: الرد لسه جاي، فـ [[await findByText]].

**اتجرّب:** ٧ اختبارات خضر، و ٢٠ كسرة كلها حمرا. و [[tsc]] و ESLint نضاف.` },
        { lvl: "متوسط", dir: "every-label", t: R`فورم شكله سليم، وأول اختبار عليه بيقع`,
          what: R`فورم شغال وشكله سليم، ومحدش اختبره قبل كده. ٥ خانات وزرار، ومرسوم مرتين في الصفحة: للمريض وللمرافق. هتكتب ١٢ اختبار، وتشوف كام واحد هيقع، وبعدها تصلّح الـ component لحد ما كله يبقى أخضر، من غير ما تلمس الاختبار. **الأول (٦):** بـ [[it.each]]، كل خانة من الخمسة بنوعها واسمها، وزرار ✕ اسمه «امسح ملف المريض» والشاشة عليها ✕ زي ما هي. **التاني (١):** في فورم المرافق لوحده، الزرار اسمه «امسح ملف المرافق». **التالت (٥):** الفورمين مع بعض، ودوسة على كل كلمة من الخمسة بتاعة المرافق بتحط المؤشر في خانته هو. سطّب أدوات الاختبار، وحط [[vite.config.ts]] و [[src/test/setup.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library». كود الفورم أول حاجة في الحل: انسخه لـ [[src/PersonForm.tsx]]، واقفل الحل، وكمّل لوحدك. من درس «queries».`,
          done: R`قبل التصليح: [[Tests  11 failed | 1 passed (12)]]. وبعده: [[Tests  12 passed (12)]]. ودوس بإيدك على كلمة «الموبايل» بتاعة المرافق: المؤشر في خانته.`,
          ext: R`خد فورم من مشروع عملته قبل كده، وشغّل عليه نفس الجدول. كام خانة وقعت؟ أو طلّع خانة وكلمتها ورسالتها في component واحد، والاختبار لازم يفضل أخضر من غير تعديل.`,
          sol: R`**نقطة البداية.** انسخ ده واقفل الحل. الباقي اعمله انت الأول:

~~~tsx src/PersonForm.tsx (قبل)
export default function PersonForm({ title }: { title: string }) {
  return (
    <section className="form" aria-label={title}>
      <h2>{title}</h2>
      <p>
        <label>الاسم</label>
        <input name="name" />
      </p>
      <p>
        <label htmlFor="phone">الموبايل</label>
        <input id="phone" name="phone" type="tel" />
      </p>
      <p>
        <input name="idNumber" placeholder="رقم البطاقة" />
      </p>
      <p>
        <label htmlFor="blood">فصيلة الدم</label>
        <select id="bloodType" name="blood" defaultValue="">
          <option value="">مش عارف</option>
          <option>O+</option>
          <option>A+</option>
        </select>
      </p>
      <div className="row">
        <input type="checkbox" name="isDiabetic" />
        <label>عنده سكر</label>
      </div>
      <button className="button">✕</button>
    </section>
  )
}
~~~

**الشكل النهائي.** دوس على كل كلمة، وشوف المؤشر راح فين:

~~~react 560 App.tsx
import PersonForm from './PersonForm'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>ملف العيلة</h1>
      <PersonForm title="المريض" />
      <PersonForm title="المرافق" />
    </main>
  )
}
//// PersonForm.tsx
import { useId } from 'react'

export default function PersonForm({ title }: { title: string }) {
  const id = useId()

  return (
    <section className="form" aria-label={title}>
      <h2>{title}</h2>
      <p>
        <label htmlFor={id + '-name'}>الاسم</label>
        <input id={id + '-name'} name="name" />
      </p>
      <p>
        <label htmlFor={id + '-phone'}>الموبايل</label>
        <input id={id + '-phone'} name="phone" type="tel" />
      </p>
      <p>
        <label htmlFor={id + '-number'}>رقم البطاقة</label>
        <input id={id + '-number'} name="idNumber" />
      </p>
      <p>
        <label htmlFor={id + '-blood'}>فصيلة الدم</label>
        <select id={id + '-blood'} name="blood" defaultValue="">
          <option value="">مش عارف</option>
          <option>O+</option>
          <option>A+</option>
        </select>
      </p>
      <div className="row">
        <input id={id + '-diabetic'} type="checkbox" name="isDiabetic" />
        <label htmlFor={id + '-diabetic'}>عنده سكر</label>
      </div>
      <button className="button" aria-label={'امسح ملف ' + title}>
        ✕
      </button>
    </section>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.page h2 { font-size: 19px; margin: 0; }
.form { display: grid; gap: 14px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; margin: 0 0 18px; }
.form p { margin: 0; display: grid; gap: 4px; }
.form label { font-weight: 700; }
.form p input, .form select { width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.form .row { display: flex; align-items: center; gap: 8px; }
.form .button { justify-self: start; }
~~~

التجهيز نفس مشروع «لوحة الدور». **الاختبار الأول**، قبل أي تصليح:

~~~tsx src/PersonForm.test.tsx
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import PersonForm from './PersonForm'

const fields = [
  ['textbox', 'الاسم'],
  ['textbox', 'الموبايل'],
  ['textbox', 'رقم البطاقة'],
  ['combobox', 'فصيلة الدم'],
  ['checkbox', 'عنده سكر'],
  ['button', 'امسح ملف المريض'],
]

it.each(fields)('%s اسمه «%s»', (role, name) => {
  render(<PersonForm title="المريض" />)

  expect(screen.getByRole(role, { name })).toBeInTheDocument()
})

it('✕ في فورم المرافق بيمسح المرافق', () => {
  render(<PersonForm title="المرافق" />)

  expect(screen.getByRole('button', { name: 'امسح ملف المرافق' })).toBeInTheDocument()
})

it.each(['الاسم', 'الموبايل', 'رقم البطاقة', 'فصيلة الدم', 'عنده سكر'])(
  'فورمين في الصفحة: دوسة على «%s» بتاعة المرافق بتروح لخانته',
  async (name) => {
    const user = userEvent.setup()
    render(
      <>
        <PersonForm title="المريض" />
        <PersonForm title="المرافق" />
      </>,
    )
    const second = within(screen.getByRole('region', { name: 'المرافق' }))

    await user.click(second.getByText(name))

    expect(second.getByLabelText(name)).toHaveFocus()
  },
)
~~~

**اللي طلع على القديم:** أول ٦ اختبارات وقع منهم ٥. واحد بس عدّى، «الموبايل». واختبار زرار المرافق وقع هو كمان.

| الخانة | الرسالة أو العيب |
|---|---|
| الاسم، وعنده سكر | [[<label>]] جنب الخانة ومن غير [[htmlFor]] |
| رقم البطاقة | placeholder بس، ومفيش label |
| فصيلة الدم | [[htmlFor="blood"]] والـ [[id]] اسمه [[bloodType]] |
| زرار ✕ | اسمه «✕» |

و«الموبايل» اللي عدّى وقع في اختبار الفورمين. [[id="phone"]] مكتوب بالإيد، فالفورمين ليهم نفس الـ [[id]]، وكلمة المرافق بتودّي لخانة المريض. ورسالته محيّرة:

~~~text
Found a label with the text of: الموبايل, however the element associated with this label (<input />) is non-labellable
~~~

الـ [[<input>]] ممكن يبقى ليه label عادي. الرسالة بتطلع كده لما الـ label ده مش بتاعه هو: المتصفح ربطه بأول [[id]] في الصفحة. لو شفتها، دوّر على [[id]] متكرر.

**ليه كده:**

- **[[it.each(fields)]]** بيعمل اختبار لكل صف، واسمه فيه اسم الخانة. اختبار واحد فيه ٦ [[expect]] كان هيقف عند أول واحدة، ومش هتعرف الباقي.
- **آخر مجموعة بترسم فورمين.** عيب الـ [[id]] المتكرر مبيظهرش بفورم واحد أبدًا.
- **زرار المرافق ليه اختبار لوحده.** [[aria-label="امسح ملف المريض"]] مكتوبة بالإيد بتعدّي أول مجموعة، وفي الصفحة زرار المرافق بيقول اسم المريض.
- **[[within(region)]]:** نفس الكلمات مرتين في الصفحة، والـ [[<section>]] ليها اسم.
- **[[useId]] مرة واحدة** وبعدها [[-name]] و [[-phone]]: زي درس «useId».

**الغلطات اللي هتقابلك:** تصلّح بـ [[aria-label]] وتسيب الكلمة لوحدها: أول مجموعة خضرا، واختبار الفورمين أحمر، لأن الدوسة على الكلمة لسه مبتعملش حاجة. وتشيل ✕ وتكتب «امسح»: الاسم اتكرر في الفورمين. و [[title]] على الزرار: اسمه لسه «✕».

**اتجرّب:** على القديم ١١ حمر، وعلى الجديد ١٢ خضر. و ١١ كسرة في الجديد كلها حمرا، وكل اختبار وقع مرة على الأقل.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: ٤٨ اختبار، والنشر بيقف لو واحد وقع`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. لحد دلوقتي أي [[git push]] بينزل للناس، حتى لو كسر الحجز. هتكتب اختبارات للدوال وللفورمات، واختبار واحد بيمشي الرحلة كلها: حجز من الموقع، وبعده الاستقبال. وبعدها الـ workflow بيتقسم اتنين: job بيفحص، و job بينشر، والتاني مبيبدأش غير لو الأول نجح. و [[App.tsx]] مش هتتلمس: ابدأ من قسم ١ في الحل (الأدوات). أدوات جديدة هتحتاجها: [[{ timeout: 2000 }]] آخر حاجة في [[findByRole]] عشان تستنى أكتر من ثانية، و [[{ timeout: 15_000 }]] بعد اسم الاختبار عشان وقته يبقى أطول، و [[{ name: /عيادة النخيل/ }]] لزرار اسمه طويل، و [[fireEvent.click(button, { detail: 2 })]] تاني دوسة من الدوستين لوحدها. من كل دروس الوحدة، ودرس «git و GitHub Actions».`,
          done: R`[[npm run check]] بيعدّي، وفيه [[Tests  48 passed (48)]]. وبعد كده اكسر [[callNext]] عن قصد في branch، ابعته وافتح PR: الـ check أحمر، والموقع المنشور زي ما هو. رجّع السطر وابعت: أخضر. ادمج الـ PR: نزل.`,
          ext: R`اختبر «يوم جديد»: رقم امبارح بيقول «مبقاش في الطابور». أو صفحة الحالات: كل حالة من الستة بعنوانها. أو زوّد شرط في إعدادات الريبو إن الـ PR ميتدمجش غير والـ check أخضر.`,
          sol: R`**التصميم زي ما هو.** دي الرحلة اللي هتختبرها: احجز من الموقع (أول محاولة بتفشل عن قصد)، وبعدها افتح شاشة الاستقبال ونادي:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import StatesPage from './components/StatesPage'
import { firstDesks, type DeskData } from './queue'
import './App.css'

export default function App() {
  const [page, setPage] = useState<Page>('site')
  const [desks, setDesks] = useState(firstDesks)

  function handleOpen(next: Page) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function handleDeskChange(id: string, change: (desk: DeskData) => DeskData) {
    setDesks((all) => ({ ...all, [id]: change(all[id]) }))
  }

  return (
    <div className="page">
      <Header page={page} onOpen={handleOpen} />
      <main>
        <div hidden={page !== 'site'}>
          <Landing desks={desks} onDeskChange={handleDeskChange} />
        </div>
        <div hidden={page !== 'desk'}>
          <Reception desks={desks} onDeskChange={handleDeskChange} />
        </div>
        {page === 'states' && <StatesPage />}
      </main>
      <Footer onOpen={handleOpen} />
    </div>
  )
}
//// App.css
:root { --ink: #17323a; --soft: #47606a; --paper: #fffdf8; --line: #e6dcc8; --sun: #ffc247; --clay: #b85a12; }
html { scroll-behavior: smooth; }
body { margin: 0; background: #fff; }
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: var(--ink); line-height: 1.6; }
.page h1, .page h2, .page h3, .page p, .page ol { margin: 0; padding: 0; }
.page a:focus-visible { outline: 3px solid var(--clay); outline-offset: 3px; }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px 24px; max-width: 1000px; margin: 0 auto; padding: 14px 24px; }
.brand { display: flex; align-items: center; gap: 8px; font-size: 21px; font-weight: 800; }
.top nav { display: flex; flex-wrap: wrap; gap: 4px 18px; }
.top nav a { color: var(--soft); text-decoration: none; padding: 6px 0; }
.top nav a:hover { color: var(--ink); text-decoration: underline; }

.hero { background: var(--ink); color: #fff8e8; border-radius: 0 0 90px 0; padding: 48px max(24px, calc((100% - 952px) / 2)); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 32px; align-items: center; }
.hero h1 { font-size: clamp(28px, 5vw, 44px); line-height: 1.3; text-wrap: balance; }
.hero div p { color: #c9d6d3; margin: 14px 0 22px; max-width: 42ch; }
.cta { display: inline-block; background: var(--sun); color: var(--ink); font-weight: 800; text-decoration: none; border-radius: 10px; padding: 12px 26px; }
.page .cta:focus-visible { outline-color: #fff; }

.ticket { justify-self: center; background: var(--sun); color: var(--ink); text-align: center; padding: 22px 46px; border-inline: 9px dotted var(--ink); rotate: -4deg; }
.ticket strong { display: block; font-size: 92px; line-height: 1.05; }

.section { max-width: 952px; margin: 0 auto; padding: 44px 24px 0; }
.section h2 { font-size: 27px; }
.section-note { color: var(--soft); }
.grid, .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 16px; }
.section > .grid, .section > .steps { margin-top: 18px; }

.steps { counter-reset: step; list-style: none; }
.steps li { counter-increment: step; border-top: 3px solid var(--sun); padding-top: 12px; }
.steps li::before { content: counter(step); font-size: 30px; font-weight: 800; color: var(--clay); line-height: 1.2; }
.steps p { color: var(--soft); }

.service, .branch { background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 8px; align-content: start; }
.service h3, .branch h3 { font-size: 19px; }
.about, .kind, .hours { color: var(--soft); }
.meta { display: flex; justify-content: space-between; gap: 10px; border-top: 1px dashed #d9ccb2; padding-top: 10px; font-size: 15px; }
.service.popular { border: 2px solid var(--clay); }
.flag { justify-self: start; background: var(--clay); color: #fff; border-radius: 99px; padding: 1px 12px; font-size: 13px; }

.track { height: 10px; background: #efe6d3; border-radius: 99px; overflow: hidden; }
.fill { height: 100%; background: var(--clay); }
.free { font-weight: 700; }
.branch.full { background: #f3f4f3; }
.branch.full .fill { background: var(--soft); }

.bottom { margin-top: 56px; border-top: 1px solid var(--line); text-align: center; color: var(--soft); font-size: 14px; }
.page .bottom p { padding: 22px; }

.button { font: inherit; color: var(--ink); background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button:hover { background: #fdf3da; }
.button.strong { background: var(--sun); border-color: var(--sun); font-weight: 800; }
.button[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: #ffd479; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.page button:focus-visible, .page input:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
.top nav { align-items: center; }

.desk { max-width: 952px; margin: 0 auto; padding: 24px; display: grid; gap: 18px; }
.desk h1 { font-size: 27px; }
.desk h2 { font-size: 19px; }
.desk-top { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 18px; }
.now { background: var(--ink); color: #fff8e8; border-radius: 0 0 60px 0; padding: 24px; display: grid; gap: 16px; justify-items: center; align-content: center; text-align: center; }
.now .ticket { rotate: none; box-sizing: border-box; max-width: 100%; overflow-wrap: anywhere; }
.booking-form { background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; }
.booking-form label { display: grid; gap: 4px; }
.booking-form input, .edit input { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.booking-form input[aria-invalid='true'] { border-color: #b3261e; }
.booking-form .strong { justify-self: start; padding-inline: 32px; }
.error { color: #b3261e; font-weight: 700; }
.filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.filters p { margin-inline-start: auto; color: var(--soft); }
.page .empty { text-align: center; border: 1px dashed #b9a77f; border-radius: 12px; padding: 24px; }

.queue { list-style: none; display: grid; gap: 8px; }
.queue li, .edit { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.queue li { background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.queue li.arrived { background: #eef6ef; border-color: #a9cbb0; }
.queue li p { flex: 1; min-width: 150px; overflow-wrap: anywhere; }
.queue small { display: block; color: var(--soft); text-align: end; }
.edit { flex: 1; }
.edit input { flex: 1; min-width: 130px; width: auto; }

.reception { overflow-wrap: anywhere; max-width: 1000px; margin: 0 auto; padding: 24px 0; }
.reception > .filters, .notes { margin-inline: 24px; }
.desk-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
.desk-head > p { color: var(--soft); margin-inline-end: auto; }
.ask { flex-basis: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; background: #fdf3da; border: 1px solid var(--sun); border-radius: 12px; padding: 8px 14px; }
.notes { display: grid; gap: 6px; }
.notes textarea { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; resize: vertical; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.notes textarea:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }

.booking-form fieldset { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 12px; }
.booking-form fieldset:disabled { opacity: 0.6; }
.booking-form select, .booking-form textarea { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.booking-form textarea { resize: vertical; }
.booking-form select:focus-visible, .booking-form textarea:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
.booking-form [aria-invalid='true'] { border-color: #b3261e; }
.field { display: grid; gap: 4px; }
.hint { color: var(--soft); font-size: 14px; }
.section .booking-form { max-width: 440px; margin-top: 18px; box-sizing: border-box; }
.booked { justify-items: center; text-align: center; overflow-wrap: anywhere; }
.booked .ticket { rotate: none; box-sizing: border-box; max-width: 100%; padding-inline: 24px; }

.states { max-width: 1240px; margin: 0 auto; padding: 24px; }
.states h2 { font-size: 19px; }
.states-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 28px 18px; margin-top: 18px; }
.states-grid .booking-form { margin-top: 8px; }
.bottom .button { margin-bottom: 22px; }

.book { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 24px; align-items: start; margin-top: 18px; }
.section .book .booking-form { max-width: none; margin-top: 12px; }
.picker { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 10px; }
.picker legend { font-weight: 800; margin-bottom: 8px; padding: 0; }
.picker > input { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.picker ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.picker:disabled { opacity: 0.6; }
.option { font: inherit; color: var(--ink); text-align: start; width: 100%; display: grid; grid-template-columns: 1fr auto; gap: 0 12px; background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 12px 18px; cursor: pointer; }
.option:hover { background: #fdf3da; }
.option small { color: var(--soft); font-size: 14px; }
.option[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: #ffd479; }
.option[aria-pressed='true'] small { color: #c9d6d3; }
.option:disabled { cursor: not-allowed; }
.option:disabled[aria-pressed='false'] { background: #f3f4f3; color: var(--soft); }
.page .summary { background: #fdf3da; border-inline-start: 4px solid var(--sun); border-radius: 8px; padding: 10px 14px; font-weight: 700; }
//// booking.ts
export type Draft = { branchId: string; service: string; name: string; phone: string; note: string }
export type Answer = { number: number; ahead: number | null } // null: مبقاش في الطابور
export type Status = 'typing' | 'sending' | 'failed'

export const emptyDraft: Draft = { branchId: '', service: '', name: '', phone: '', note: '' }

const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export function cleanPhone(text: string) {
  return text
    .replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
    .replace(/[^\d+]/g, '')
    .replace(/^(\+|00)20/, '0')
}

export function findErrors(draft: Draft) {
  const errors: Partial<Draft> = {}
  if (draft.branchId === '') errors.branchId = 'اختار الفرع'
  if (draft.branchId !== '' && draft.service === '') errors.service = 'اختار الخدمة'
  if (draft.name.trim() === '') errors.name = 'اكتب اسمك'
  if (draft.phone.trim() === '') errors.phone = 'اكتب رقم موبايلك'
  else if (!/^01\d{9}$/.test(cleanPhone(draft.phone))) errors.phone = 'اكتب 11 رقم بيبدأوا بـ 01'
  return errors
}

export function focusField(form: HTMLFormElement, name: string) {
  const field = form.elements.namedItem(name)
  if (field instanceof HTMLElement) field.focus()
}
//// components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'
import { focusField } from '../booking'
import TextField from './TextField'

type BookingFormProps = { services: string[]; onBook: (service: string, name: string, phone: string) => void }

export default function BookingForm({ services, onBook }: BookingFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(services[0])
  const [hasTried, setHasTried] = useState(false)

  const cleanName = name.trim()
  const isNameMissing = hasTried && cleanName === ''

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (cleanName === '') {
      setHasTried(true)
      focusField(e.currentTarget, 'name')
      return
    }
    onBook(service, cleanName, phone.trim())
    setName('')
    setPhone('')
    setHasTried(false)
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>حجز جديد</h2>
      <TextField
        label="الاسم"
        name="name"
        value={name}
        onChange={setName}
        error={isNameMissing ? 'اكتب الاسم الأول' : undefined}
      />
      <TextField label="الموبايل (مش لازم)" name="phone" type="tel" value={phone} onChange={setPhone} />
      <div className="filters">
        {services.map((s) => (
          <button key={s} type="button" className="button" aria-pressed={s === service} onClick={() => setService(s)}>
            {s}
          </button>
        ))}
      </div>
      <button
        className="button strong"
        onClick={(e) => {
          if (e.detail > 1) e.preventDefault()
        }}
      >
        احجز
      </button>
    </form>
  )
}
//// components/BookingPanel.tsx
import { useId, type SubmitEvent } from 'react'
import { findErrors, type Answer, type Draft, type Status } from '../booking'
import { branches, deskServices } from '../data'
import SelectField from './SelectField'
import TextField from './TextField'
import Ticket from './Ticket'

type BookingPanelProps = {
  draft: Draft
  hasTried: boolean
  status: Status
  answer: Answer | null
  onChange: (changes: Partial<Draft>) => void
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
  onAgain: () => void
}

export default function BookingPanel(props: BookingPanelProps) {
  const { draft, hasTried, status, answer, onChange, onSubmit, onAgain } = props
  const id = useId()
  const branch = branches.find((b) => b.id === draft.branchId)
  const errors = hasTried ? findErrors(draft) : {}

  if (answer && answer.ahead === null) {
    return (
      <div className="booking-form booked">
        <p id={id}>رقم {answer.number} مبقاش في الطابور: دوره عدّى أو اتلغى.</p>
        <button className="button" aria-describedby={id} onClick={onAgain}>
          حجز تاني
        </button>
      </div>
    )
  }

  if (answer && answer.ahead !== null) {
    return (
      <div className="booking-form booked">
        <Ticket number={answer.number} ahead={answer.ahead} place={branch?.name ?? ''} service={draft.service} />
        <p id={id}>
          حجزك تم يا {draft.name.trim()}. رقمك {answer.number}،{' '}
          {answer.ahead === 0 ? 'ودورك دلوقتي' : 'وقدّامك ' + answer.ahead}.
        </p>
        <button className="button" autoFocus aria-describedby={id} onClick={onAgain}>
          حجز تاني
        </button>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={onSubmit} noValidate>
      <fieldset disabled={status === 'sending'}>
        <SelectField
          label="الفرع"
          name="branchId"
          placeholder="اختار الفرع"
          value={draft.branchId}
          onChange={(branchId) => onChange({ branchId, service: '' })}
          error={errors.branchId}
          autoFocus={draft.name !== ''} // راجع من «حجز تاني»: اسمه لسه مكتوب
        >
          {branches.map((b) => (
            <option key={b.id} value={b.id} disabled={b.booked === b.slots}>
              {b.name}، {b.area}
              {b.booked === b.slots && ' (اتملى النهارده)'}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="الخدمة"
          name="service"
          placeholder={branch ? 'اختار الخدمة' : 'اختار الفرع الأول'}
          value={draft.service}
          onChange={(service) => onChange({ service })}
          error={errors.service}
          disabled={!branch}
        >
          {branch && deskServices[branch.id].map((s) => <option key={s}>{s}</option>)}
        </SelectField>
        <TextField
          label="الاسم"
          name="name"
          value={draft.name}
          onChange={(name) => onChange({ name })}
          error={errors.name}
          autoComplete="name"
        />
        <TextField
          label="الموبايل"
          name="phone"
          type="tel"
          value={draft.phone}
          onChange={(phone) => onChange({ phone })}
          error={errors.phone}
          hint="هنكلمك عليه لما دورك يقرّب"
          autoComplete="tel"
        />
        <TextField
          label="ملحوظة (مش لازم)"
          name="note"
          isLong
          value={draft.note}
          onChange={(note) => onChange({ note })}
        />
        {status === 'failed' && (
          <p className="error" role="alert">
            النت قطع. اللي كتبته لسه هنا، ابعته تاني.
          </p>
        )}
        <button key={status} className="button strong" autoFocus={status === 'failed'}>
          {status === 'typing' && 'احجز'}
          {status === 'sending' && 'بنبعت…'}
          {status === 'failed' && 'ابعت تاني'}
        </button>
      </fieldset>
    </form>
  )
}
//// components/BookingRow.tsx
import { useState, type SubmitEvent } from 'react'
import type { Booking } from '../queue'

type BookingRowProps = {
  booking: Booking
  canDelay: boolean
  onArrive: () => void
  onDelay: () => void
  onCancel: () => void
  onSave: (name: string, phone: string) => void
}

export default function BookingRow({ booking, canDelay, onArrive, onDelay, onCancel, onSave }: BookingRowProps) {
  const [draft, setDraft] = useState<Booking['patient'] | null>(null)
  const { number, service, hasArrived, patient } = booking

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (draft === null || draft.name.trim() === '') return
    onSave(draft.name.trim(), draft.phone.trim())
    setDraft(null)
  }

  if (draft !== null) {
    return (
      <li>
        <form className="edit" onSubmit={handleSubmit}>
          <b>#{number}</b>
          <input aria-label="الاسم" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <input
            aria-label="الموبايل"
            type="tel"
            dir="ltr"
            value={draft.phone}
            onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
          />
          <button
            className="button strong"
            disabled={draft.name.trim() === ''}
            onClick={(e) => {
              if (e.detail > 1) e.preventDefault()
            }}
          >
            احفظ
          </button>
          <button type="button" className="button" onClick={(e) => e.detail < 2 && setDraft(null)}>
            سيبه
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={hasArrived ? 'arrived' : undefined}>
      <b>#{number}</b>
      <p>
        {patient.name}، {service}
        {patient.phone !== '' && <small dir="ltr">{patient.phone}</small>}
      </p>
      <button className="button" aria-label={'وصل ' + patient.name} aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </button>
      <button
        className="button"
        aria-label={'أجّل ' + patient.name}
        disabled={!canDelay}
        onClick={(e) => e.detail < 2 && onDelay()}
      >
        أجّل
      </button>
      <button className="button" aria-label={'عدّل ' + patient.name} onClick={(e) => e.detail < 2 && setDraft(patient)}>
        عدّل
      </button>
      <button className="button" aria-label={'الغي ' + patient.name} onClick={(e) => e.detail < 2 && onCancel()}>
        الغي
      </button>
    </li>
  )
}
//// components/BookVisit.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanPhone, emptyDraft, findErrors, focusField, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import BookingPanel from './BookingPanel'
import BranchPicker from './BranchPicker'
import VisitSummary from './VisitSummary'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
  send?: typeof sendBooking
}

export default function BookVisit({ desks, onDeskChange, send = sendBooking }: BookVisitProps) {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [booked, setBooked] = useState<{ number: number; day: number } | null>(null)

  const desk = desks[draft.branchId]
  const answer = booked && { number: booked.number, ahead: aheadOf(desk, booked.day, booked.number) }

  function handleChange(changes: Partial<Draft>) {
    setDraft((old) => ({ ...old, ...changes }))
    setStatus('typing')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(draft))
    if (firstWrong) {
      setHasTried(true)
      focusField(e.currentTarget, firstWrong)
      return
    }

    setStatus('sending')
    try {
      const { number, day } = await send(draft)
      const patient = { name: draft.name.trim(), phone: cleanPhone(draft.phone) }
      onDeskChange(draft.branchId, (old) => ({
        ...old,
        queue: [...old.queue, { number, service: draft.service, hasArrived: false, patient }],
      }))
      setBooked({ number, day })
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setDraft({ ...emptyDraft, name: draft.name, phone: draft.phone })
    setHasTried(false)
    setBooked(null)
  }

  return (
    <div className="book">
      <BranchPicker
        desks={desks}
        selectedId={draft.branchId}
        isLocked={status === 'sending' || booked !== null}
        onSelect={(branchId) => branchId !== draft.branchId && handleChange({ branchId, service: '' })}
      />
      <div>
        {!booked && <VisitSummary desk={desk} />}
        <BookingPanel
          draft={draft}
          hasTried={hasTried}
          status={status}
          answer={answer}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onAgain={handleAgain}
        />
      </div>
    </div>
  )
}
//// components/BranchCard.tsx
import { hourText } from '../format'

type BranchCardProps = {
  name: string
  kind: string
  area: string
  from: number
  to: number
  booked: number
  slots: number
}

function slotsText(free: number) {
  if (free === 0) return 'اتملى النهارده'
  if (free === 1) return 'فاضل ميعاد واحد'
  if (free === 2) return 'فاضل ميعادين'
  return 'فاضل ' + free + (free <= 10 ? ' مواعيد' : ' ميعاد')
}

export default function BranchCard({ name, kind, area, from, to, booked, slots }: BranchCardProps) {
  const free = slots - booked
  return (
    <article className={free === 0 ? 'branch full' : 'branch'}>
      <p className="kind">
        {kind} · {area}
      </p>
      <h3>{name}</h3>
      <p className="hours">
        {hourText(from)} لـ {hourText(to)}
      </p>
      <div className="track">
        <div className="fill" style={{ width: (booked / slots) * 100 + '%' }} />
      </div>
      <p className="free">{slotsText(free)}</p>
    </article>
  )
}
//// components/BranchNotes.tsx
import { useState } from 'react'

type BranchNotesProps = { branchId: string; name: string }

export default function BranchNotes({ branchId, name }: BranchNotesProps) {
  const [notes, setNotes] = useState<Record<string, string>>({})

  return (
    <label className="notes">
      ملحوظات {name} (بتفضل بعد «يوم جديد»)
      <textarea
        rows={3}
        value={notes[branchId] ?? ''}
        onChange={(e) => setNotes({ ...notes, [branchId]: e.target.value })}
      />
    </label>
  )
}
//// components/BranchOption.tsx
import { peopleText } from '../queue'

type BranchOptionProps = {
  name: string
  about: string
  ahead: number
  isFull: boolean
  isSelected: boolean
  onSelect: () => void
}

export default function BranchOption({ name, about, ahead, isFull, isSelected, onSelect }: BranchOptionProps) {
  return (
    <li>
      <button type="button" className="option" disabled={isFull} aria-pressed={isSelected} onClick={onSelect}>
        <strong>{name}</strong>
        <span>{isFull ? 'اتملى النهارده' : 'قدّامك ' + peopleText(ahead)}</span>
        <small>{about}</small>
      </button>
    </li>
  )
}
//// components/BranchPicker.tsx
import { useState } from 'react'
import { branches } from '../data'
import { simplify } from '../format'
import { lineOf, type DeskData } from '../queue'
import BranchOption from './BranchOption'

type BranchPickerProps = {
  desks: Record<string, DeskData>
  selectedId: string
  isLocked: boolean
  onSelect: (id: string) => void
}

export default function BranchPicker({ desks, selectedId, isLocked, onSelect }: BranchPickerProps) {
  const [search, setSearch] = useState('')
  const [onlyOpen, setOnlyOpen] = useState(false)

  const shown = branches.filter((b) => {
    const isFound = simplify(b.name + ' ' + b.kind + ' ' + b.area).includes(simplify(search))
    return isFound && (!onlyOpen || b.booked < b.slots)
  })

  return (
    <fieldset className="picker" disabled={isLocked}>
      <legend>اختار فرع قريب</legend>
      <input
        type="search"
        aria-label="دوّر على فرع"
        placeholder="اسم، أو منطقة، أو تخصص"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <label>
        <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /> اللي فيه مكان بس
      </label>
      {shown.length === 0 && <p className="empty">مفيش فرع بالكلام ده.</p>}
      <ul>
        {shown.map((b) => (
          <BranchOption
            key={b.id}
            name={b.name}
            about={b.kind + '، ' + b.area}
            ahead={lineOf(desks[b.id]).length}
            isFull={b.booked === b.slots}
            isSelected={b.id === selectedId}
            onSelect={() => onSelect(b.id)}
          />
        ))}
      </ul>
    </fieldset>
  )
}
//// components/Desk.tsx
import { useState } from 'react'
import { timeText } from '../format'
import { callNext, delay, peopleText, type Booking, type DeskData } from '../queue'
import { takeNumber } from '../server'
import BookingForm from './BookingForm'
import BookingRow from './BookingRow'
import NewDay from './NewDay'
import Ticket from './Ticket'

const filters = [
  { id: 'all', label: 'الكل' },
  { id: 'arrived', label: 'وصلوا' },
  { id: 'missing', label: 'لسه' },
]

type DeskProps = {
  branchId: string
  branchName: string
  services: string[]
  desk: DeskData
  onChange: (change: (desk: DeskData) => DeskData) => void
  onNewDay: () => void
}

export default function Desk({ branchId, branchName, services, desk, onChange, onNewDay }: DeskProps) {
  const [filter, setFilter] = useState('all')
  const [startedAt] = useState(() => new Date())

  const { queue, current } = desk
  const arrived = queue.filter((b) => b.hasArrived)
  const missing = queue.filter((b) => !b.hasArrived)
  const lists = [queue, arrived, missing]
  const shown = lists[filters.findIndex((f) => f.id === filter)]

  function changeQueue(change: (queue: Booking[]) => Booking[]) {
    onChange((old) => ({ ...old, queue: change(old.queue) }))
  }

  function handleBook(service: string, name: string, phone: string) {
    const booking = { number: takeNumber(branchId), service, hasArrived: false, patient: { name, phone } }
    changeQueue((old) => [...old, booking])
  }

  function handleArrive(number: number) {
    changeQueue((old) => old.map((b) => (b.number === number ? { ...b, hasArrived: !b.hasArrived } : b)))
  }

  function handleSavePatient(number: number, name: string, phone: string) {
    changeQueue((old) => old.map((b) => (b.number === number ? { ...b, patient: { name, phone } } : b)))
  }

  return (
    <section className="desk">
      <div className="desk-head">
        <h1>استقبال {branchName}</h1>
        <p>اليوم بدأ {timeText(startedAt)}</p>
        <NewDay waiting={queue.length} onStart={onNewDay} />
      </div>

      <div className="desk-top">
        <div className="now">
          {current ? (
            <Ticket number={current.number} ahead={0} place={current.patient.name} service={current.service} />
          ) : (
            <p className="empty">لسه محدش اتنادى</p>
          )}
          <button
            className="button strong"
            disabled={arrived.length === 0}
            onClick={(e) => e.detail < 2 && onChange(callNext)}
          >
            نادي اللي بعده
          </button>
          {queue.length > 0 && arrived.length === 0 && <p>مفيش حد وصل. علّم «وصل» الأول.</p>}
        </div>
        <BookingForm services={services} onBook={handleBook} />
      </div>

      <div className="filters">
        {filters.map((f, i) => (
          <button key={f.id} className="button" aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}>
            {f.label} ({lists[i].length})
          </button>
        ))}
        <p role="status">في الطابور: {peopleText(queue.length)}</p>
      </div>

      {queue.length === 0 && <p className="empty">مفيش حجوزات. اليوم فاضي، احجز أول واحد من فوق.</p>}
      {queue.length > 0 && shown.length === 0 && <p className="empty">مفيش حد في القايمة دي.</p>}

      <ol className="queue">
        {shown.map((b) => (
          <BookingRow
            key={b.number}
            booking={b}
            canDelay={filter === 'all' && b !== queue[queue.length - 1]}
            onArrive={() => handleArrive(b.number)}
            onDelay={() => changeQueue((old) => delay(old, b.number))}
            onCancel={() => changeQueue((old) => old.filter((x) => x.number !== b.number))}
            onSave={(name, phone) => handleSavePatient(b.number, name, phone)}
          />
        ))}
      </ol>
    </section>
  )
}
//// components/Footer.tsx
import type { Page } from './Header'

export default function Footer({ onOpen }: { onOpen: (page: Page) => void }) {
  return (
    <footer className="bottom">
      <p>دورك مشروع تعليمي. العيادات والصالونات والأسعار هنا مخترعة.</p>
      <button className="button" onClick={() => onOpen('states')}>
        حالات الفورم
      </button>
    </footer>
  )
}
//// components/Header.tsx
import Logo from './Logo'

export type Page = 'site' | 'desk' | 'states'

type HeaderProps = { page: Page; onOpen: (page: Page) => void }

export default function Header({ page, onOpen }: HeaderProps) {
  const isSite = page === 'site'
  return (
    <header className="top">
      <p className="brand">
        <Logo /> دورك
      </p>
      <nav aria-label="أقسام الصفحة">
        {isSite && (
          <>
            <a href="#how">بيشتغل إزاي</a>
            <a href="#services">الخدمات</a>
            <a href="#branches">الفروع</a>
            <a href="#book">احجز</a>
          </>
        )}
        <button className="button" onClick={() => onOpen(isSite ? 'desk' : 'site')}>
          {isSite ? 'شاشة الاستقبال' : 'ارجع للموقع'}
        </button>
      </nav>
    </header>
  )
}
//// components/Landing.tsx
import { branches, services } from '../data'
import type { DeskData } from '../queue'
import BookVisit from './BookVisit'
import BranchCard from './BranchCard'
import Section from './Section'
import ServiceCard from './ServiceCard'
import Step from './Step'
import Ticket from './Ticket'

type LandingProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function Landing({ desks, onDeskChange }: LandingProps) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>استنى دورك في البيت، مش في العيادة</h1>
          <p>دورك بيحجزلك رقم في عيادة أو صالون، ويوريك قدّامك كام واحد لحد ما تنزل.</p>
          <a className="cta" href="#book">
            احجز دورك
          </a>
        </div>
        <Ticket label="مثال: تذكرة رقم 27" number={27} ahead={3} place="عيادة النخيل" service="كشف" />
      </section>

      <Section id="how" title="بيشتغل إزاي">
        <ol className="steps">
          <Step title="اختار الفرع والخدمة">بتشوف السعر والمدة قبل ما تحجز.</Step>
          <Step title="خد رقمك">الرقم بيتحجز ليك من غير تليفونات.</Step>
          <Step title="انزل لما يقرب">بنقولك قدّامك كام، فمتستناش هناك.</Step>
        </ol>
      </Section>

      <Section id="services" title="خدمات بتتحجز كتير" note="الأسعار بتختلف من فرع لفرع">
        <div className="grid">
          {services.map((s) => (
            <ServiceCard key={s.id} name={s.name} minutes={s.minutes} price={s.price} popular={s.isPopular}>
              {s.about}
            </ServiceCard>
          ))}
        </div>
      </Section>

      <Section id="branches" title="الفروع">
        <div className="grid">
          {branches.map(({ id, ...branch }) => (
            <BranchCard key={id} {...branch} />
          ))}
        </div>
      </Section>

      <Section id="book" title="احجز دورك" note="من البيت، ومن غير تليفون.">
        <BookVisit desks={desks} onDeskChange={onDeskChange} />
      </Section>
    </>
  )
}
//// components/Logo.tsx
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path fill="#ffc247" d="M4 6h24v7a3 3 0 0 0 0 6v7H4v-7a3 3 0 0 0 0-6z" />
      <path fill="none" stroke="#17323a" strokeWidth="2.6" strokeLinecap="round" d="M12 12v8M17 12v8M22 12v8" />
    </svg>
  )
}
//// components/NewDay.tsx
import { useState } from 'react'
import { peopleText } from '../queue'

type NewDayProps = { waiting: number; onStart: () => void }

export default function NewDay({ waiting, onStart }: NewDayProps) {
  const [isAsking, setIsAsking] = useState(false)

  return (
    <>
      <button className="button" disabled={isAsking} onClick={() => setIsAsking(true)}>
        ابدأ يوم جديد
      </button>
      {isAsking && (
        <div className="ask" role="group" aria-label="تأكيد يوم جديد">
          <p role="alert">الطابور هيتمسح (فيه {peopleText(waiting)}). متأكد؟</p>
          <button className="button strong" onClick={onStart}>
            امسح وابدأ
          </button>
          <button className="button" onClick={() => setIsAsking(false)}>
            سيبه
          </button>
        </div>
      )}
    </>
  )
}
//// components/Reception.tsx
import { useState } from 'react'
import { branches, deskServices } from '../data'
import type { DeskData } from '../queue'
import { restartNumbers } from '../server'
import BranchNotes from './BranchNotes'
import Desk from './Desk'

type ReceptionProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function Reception({ desks, onDeskChange }: ReceptionProps) {
  const [openId, setOpenId] = useState(branches[0].id)
  const openBranch = branches.find((b) => b.id === openId) ?? branches[0]

  function handleNewDay(id: string) {
    const day = restartNumbers(id)
    onDeskChange(id, () => ({ day, queue: [], current: null }))
  }

  return (
    <div className="reception">
      <nav className="filters" aria-label="الفروع">
        {branches.map((b) => (
          <button key={b.id} className="button" aria-pressed={b.id === openId} onClick={() => setOpenId(b.id)}>
            {b.name} ({desks[b.id].queue.length})
          </button>
        ))}
      </nav>

      {branches.map((b) => (
        <div key={b.id} hidden={b.id !== openId}>
          <Desk
            key={desks[b.id].day}
            branchId={b.id}
            branchName={b.name}
            services={deskServices[b.id]}
            desk={desks[b.id]}
            onChange={(change) => onDeskChange(b.id, change)}
            onNewDay={() => handleNewDay(b.id)}
          />
        </div>
      ))}

      <BranchNotes branchId={openBranch.id} name={openBranch.name} />
    </div>
  )
}
//// components/Section.tsx
import type { ReactNode } from 'react'

type SectionProps = { title: string; note?: string; id?: string; children: ReactNode }

export default function Section({ title, note, id, children }: SectionProps) {
  return (
    <section className="section" id={id}>
      <h2>{title}</h2>
      {note ? <p className="section-note">{note}</p> : null}
      {children}
    </section>
  )
}
//// components/SelectField.tsx
import { useId, type ReactNode } from 'react'

type SelectFieldProps = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  children: ReactNode
  error?: string
  disabled?: boolean
  autoFocus?: boolean
}

export default function SelectField(props: SelectFieldProps) {
  const { label, name, value, onChange, placeholder, children, error, disabled, autoFocus } = props
  const id = useId()

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-invalid={error !== undefined}
        aria-describedby={error ? id + '-note' : undefined}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {children}
      </select>
      {error && (
        <p id={id + '-note'} className="error">
          {error}
        </p>
      )}
    </div>
  )
}
//// components/ServiceCard.tsx
import type { ReactNode } from 'react'
import { priceText } from '../format'

type ServiceCardProps = {
  name: string
  minutes: number
  price?: number | null
  popular?: boolean
  children: ReactNode
}

export default function ServiceCard({ name, minutes, price, popular = false, children }: ServiceCardProps) {
  return (
    <article className={popular ? 'service popular' : 'service'}>
      {popular ? <span className="flag">الأكتر طلبًا</span> : null}
      <h3>{name}</h3>
      <p className="about">{children}</p>
      <p className="meta">
        <span>{minutes} دقيقة</span>
        <strong>{priceText(price)}</strong>
      </p>
    </article>
  )
}
//// components/StatesPage.tsx
import { emptyDraft, type Answer, type Draft, type Status } from '../booking'
import BookingPanel from './BookingPanel'

type State = { title: string; when: string; draft: Draft; hasTried?: boolean; status?: Status; answer?: Answer }

const full: Draft = { branchId: 'nakheel', service: 'كشف', name: 'منى', phone: '0100 000 0009', note: '' }

const states: State[] = [
  { title: 'فاضي', when: 'أول ما الصفحة تفتح', draft: emptyDraft },
  { title: 'ناقص', when: 'داس «احجز» بدري', draft: { ...emptyDraft, branchId: 'ward', phone: '0100' }, hasTried: true },
  { title: 'بيتبعت', when: 'لحد ما السيرفر يرد', draft: full, status: 'sending' },
  { title: 'غلط', when: 'النت قطع في النص', draft: full, status: 'failed' },
  { title: 'تم', when: 'السيرفر رد برقم', draft: full, answer: { number: 27, ahead: 3 } },
  { title: 'خلص', when: 'الاستقبال ناداه أو لغاه', draft: full, answer: { number: 27, ahead: null } },
]

function ignore() {}

export default function StatesPage() {
  return (
    <section className="states">
      <h1>حالات فورم الحجز</h1>
      <p className="section-note">نفس الـ component، 6 مرات. الصفحة دي للفريق، والفورمات فيها للفرجة بس.</p>
      <div className="states-grid">
        {states.map((s) => (
          <article key={s.title}>
            <h2>{s.title}</h2>
            <p className="section-note">{s.when}</p>
            <div inert>
              <BookingPanel
                draft={s.draft}
                hasTried={s.hasTried ?? false}
                status={s.status ?? 'typing'}
                answer={s.answer ?? null}
                onChange={ignore}
                onSubmit={ignore}
                onAgain={ignore}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
//// components/Step.tsx
import type { ReactNode } from 'react'

export default function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      <p>{children}</p>
    </li>
  )
}
//// components/TextField.tsx
import { useId } from 'react'

type TextFieldProps = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  type?: 'text' | 'tel'
  autoComplete?: string
  isLong?: boolean
}

export default function TextField(props: TextFieldProps) {
  const { label, name, value, onChange, error, hint, type = 'text', autoComplete, isLong = false } = props
  const id = useId()
  const shared = {
    id,
    name,
    value,
    autoComplete,
    'aria-invalid': error !== undefined,
    'aria-describedby': error || hint ? id + '-note' : undefined,
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {isLong ? (
        <textarea rows={2} {...shared} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          type={type}
          dir={type === 'tel' ? 'ltr' : undefined}
          {...shared}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {(error || hint) && (
        <p id={id + '-note'} className={error ? 'error' : 'hint'}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}
//// components/Ticket.tsx
type TicketProps = { number: number; ahead: number; place: string; service: string; label?: string }

export default function Ticket({ number, ahead, place, service, label = 'تذكرة رقم ' + number }: TicketProps) {
  return (
    <aside className="ticket" aria-label={label}>
      <p>
        {place}، {service}
      </p>
      <strong>{number}</strong>
      <p>{ahead === 0 ? 'دورك دلوقتي' : 'قدّامك ' + ahead}</p>
    </aside>
  )
}
//// components/VisitSummary.tsx
import { serviceMinutes } from '../data'
import { waitText } from '../format'
import { lineOf, peopleText, type DeskData } from '../queue'

export default function VisitSummary({ desk }: { desk: DeskData | undefined }) {
  const line = desk ? lineOf(desk) : []
  const minutes = line.reduce((sum, b) => sum + serviceMinutes[b.service], 0)

  return (
    <p className="summary" role="status">
      {!desk && 'اختار فرع، وهنقولك قدّامك كام.'}
      {desk && line.length === 0 && 'محدش قدّامك. احجز وانزل على طول.'}
      {line.length > 0 && 'قدّامك دلوقتي ' + peopleText(line.length) + '، حوالي ' + waitText(minutes) + '.'}
    </p>
  )
}
//// data.ts
export type Service = {
  id: string
  name: string
  minutes: number
  price: number | null
  isPopular: boolean
  about: string
}

export const services: Service[] = [
  { id: 'check', name: 'كشف أسنان', minutes: 20, price: 300, isPopular: false, about: 'فحص كامل وخطة علاج مكتوبة.' },
  { id: 'cut', name: 'قص وتصفيف', minutes: 45, price: 250, isPopular: true, about: 'غسيل وقص وسشوار.' },
  { id: 'therapy', name: 'جلسة علاج طبيعي', minutes: 50, price: 400, isPopular: false, about: 'تمارين مع أخصائي.' },
  { id: 'color', name: 'صبغة', minutes: 120, price: null, isPopular: false, about: 'السعر حسب الطول واللون.' },
]

export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', kind: 'أسنان', area: 'المعادي', from: 9, to: 21, booked: 14, slots: 20 },
  { id: 'ward', name: 'صالون ورد', kind: 'صالون', area: 'المعادي', from: 10, to: 22, booked: 9, slots: 12 },
  { id: 'khatwa', name: 'مركز خطوة', kind: 'علاج طبيعي', area: 'سموحة', from: 12, to: 20, booked: 10, slots: 10 },
]

export const deskServices: Record<string, string[]> = {
  nakheel: ['كشف', 'تنضيف', 'متابعة'],
  ward: ['قص وتصفيف', 'صبغة'],
  khatwa: ['جلسة علاج طبيعي', 'متابعة'],
}

export const serviceMinutes: Record<string, number> = {
  كشف: 20,
  تنضيف: 30,
  متابعة: 10,
  'قص وتصفيف': 45,
  صبغة: 120,
  'جلسة علاج طبيعي': 50,
}
//// format.ts
export function priceText(price: number | null | undefined) {
  if (price === null || price === undefined) return 'بيتحدد في الفرع'
  if (price === 0) return 'مجاني'
  return price + ' جنيه'
}

export function hourText(hour: number) {
  const h = hour % 24 // 24 زي 0: نص الليل
  let part = 'بالليل'
  if (h >= 1 && h < 12) part = 'الصبح'
  if (h >= 12 && h < 15) part = 'الضهر'
  if (h >= 15 && h < 18) part = 'العصر'
  return (h % 12 || 12) + ' ' + part
}

export function timeText(date: Date) {
  return date.toLocaleTimeString('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' })
}

function minutesText(minutes: number) {
  return minutes + (minutes > 2 && minutes <= 10 ? ' دقايق' : ' دقيقة')
}

export function waitText(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return minutesText(rest)
  let text = 'ساعة'
  if (hours === 2) text = 'ساعتين'
  if (hours > 2) text = hours + (hours <= 10 ? ' ساعات' : ' ساعة')
  return rest === 0 ? text : text + ' و ' + minutesText(rest)
}

export function simplify(text: string) {
  return text
    .replace(/[\u064b-\u0652]/g, '') // التشكيل
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim()
}
//// queue.ts
export type Booking = {
  number: number
  service: string
  hasArrived: boolean
  patient: { name: string; phone: string }
}

export type DeskData = { day: number; queue: Booking[]; current: Booking | null }

export const firstDesks: Record<string, DeskData> = {
  nakheel: {
    day: 0,
    current: null,
    queue: [
      { number: 24, service: 'كشف', hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
      { number: 25, service: 'متابعة', hasArrived: false, patient: { name: 'كريم', phone: '' } },
      { number: 26, service: 'تنضيف', hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },
    ],
  },
  ward: {
    day: 0,
    current: null,
    queue: [
      { number: 11, service: 'صبغة', hasArrived: true, patient: { name: 'نهى', phone: '0100 000 0011' } },
      { number: 12, service: 'قص وتصفيف', hasArrived: false, patient: { name: 'منة', phone: '' } },
    ],
  },
  khatwa: { day: 0, current: null, queue: [] },
}

// اللي جوه الأول، وبعده المستنيين بالترتيب
export function lineOf({ current, queue }: DeskData) {
  return current ? [current, ...queue] : queue
}

// null: الحجز مش في الطابور، خلص أو اتلغى أو بدأ يوم جديد
export function aheadOf(desk: DeskData, day: number, number: number) {
  const index = lineOf(desk).findIndex((b) => b.number === number)
  return desk.day !== day || index === -1 ? null : index
}

export function callNext(desk: DeskData): DeskData {
  const next = desk.queue.find((b) => b.hasArrived)
  if (!next) return desk
  return { ...desk, current: next, queue: desk.queue.filter((b) => b !== next) }
}

export function delay(queue: Booking[], number: number) {
  const index = queue.findIndex((b) => b.number === number)
  if (index === -1 || index === queue.length - 1) return queue
  return [...queue.slice(0, index), queue[index + 1], queue[index], ...queue.slice(index + 2)]
}

export function peopleText(count: number) {
  if (count === 0) return 'محدش'
  if (count === 1) return 'واحد'
  if (count === 2) return 'اتنين'
  return count + (count <= 10 ? ' أفراد' : ' فرد')
}
//// server.ts
import type { Draft } from './booking'

// سيرفر وهمي: هو اللي بيوزّع الأرقام، للموقع وللاستقبال. وأول محاولة من الموقع بتفشل عن قصد
let tries = 0
const lastNumbers: Record<string, number> = { nakheel: 26, ward: 12, khatwa: 0 }
const days: Record<string, number> = { nakheel: 0, ward: 0, khatwa: 0 }

export function takeNumber(branchId: string) {
  lastNumbers[branchId] += 1
  return lastNumbers[branchId]
}

export function restartNumbers(branchId: string) {
  lastNumbers[branchId] = 0
  days[branchId] += 1
  return days[branchId]
}

export async function sendBooking({ branchId }: Draft) {
  await new Promise((resolve) => setTimeout(resolve, 900))
  tries += 1
  if (tries === 1) throw new Error('النت قطع')
  return { number: takeNumber(branchId), day: days[branchId] }
}
~~~

**واللي بيتغير هو اللي بيحصل قبل ما الصفحة توصل للناس:**

~~~text كل push على main
check   npm ci ← lint ← Prettier ← ٤٨ اختبار ← build ← رفع dist
  │ نجح
  ▼
deploy  نشر dist على GitHub Pages
~~~

## ١. الأدوات

~~~powershell
npm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom eslint-plugin-testing-library
~~~

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  base: '/dork/',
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

[[base]] زي ما هي، واللي زاد [[test]] و [[vitest/config]]. وفي [[package.json]] سطرين: [[test]] جديد، و [[check]] زاد فيه [[vitest run]] قبل الـ build:

~~~json package.json (جوه scripts)
"test": "vitest",
"check": "npm run lint && prettier --check \"src/**/*.{ts,tsx}\" && vitest run && npm run build",
~~~

[[vitest]] لوحدها بتفضل مستنية تعديل. [[vitest run]] بتشتغل مرة وتخلص، وده اللي السيرفر محتاجه.

~~~js eslint.config.js
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import testingLibrary from 'eslint-plugin-testing-library'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.test.tsx'],
    extends: [testingLibrary.configs['flat/react']],
  },
])
~~~

## ٢. الدوال الأول

[[queue.ts]] و [[format.ts]] و [[booking.ts]] دوال صافية: من غير [[render]] ومن غير انتظار. ابدأ بيها، وخد الحالات اللي على الحدود.

~~~ts src/queue.test.ts
import { expect, it } from 'vitest'
import { aheadOf, callNext, delay, peopleText, type Booking, type DeskData } from './queue'

function person(number: number, hasArrived: boolean): Booking {
  return { number, service: 'كشف', hasArrived, patient: { name: 'رقم ' + number, phone: '' } }
}

const desk: DeskData = { day: 2, current: person(3, true), queue: [person(4, false), person(5, true), person(6, true)] }
const numbers = (queue: Booking[]) => queue.map((b) => b.number)

it('قدّامك كام: اللي جوه محسوب، واللي مش في الطابور null مش 0', () => {
  expect(aheadOf(desk, 2, 3)).toBe(0)
  expect(aheadOf(desk, 2, 5)).toBe(2)
  expect(aheadOf(desk, 2, 9)).toBeNull()
})

it('رقم امبارح مش بتاع النهارده', () => {
  expect(aheadOf(desk, 1, 5)).toBeNull()
})

it('النداء بياخد أول واحد وصل، مش أول واحد في الطابور', () => {
  const next = callNext(desk)

  expect(next.current?.number).toBe(5)
  expect(numbers(next.queue)).toEqual([4, 6])
  expect(numbers(desk.queue)).toEqual([4, 5, 6])
})

it('محدش وصل: النداء مبيغيّرش حاجة', () => {
  const empty = { ...desk, queue: [person(4, false)] }

  expect(callNext(empty)).toEqual(empty)
})

it('«أجّل» بتنزّله خطوة، وآخر واحد مبيتحركش', () => {
  expect(numbers(delay(desk.queue, 4))).toEqual([5, 4, 6])
  expect(numbers(delay(desk.queue, 6))).toEqual([4, 5, 6])
})

it.each([
  [0, 'محدش'],
  [1, 'واحد'],
  [2, 'اتنين'],
  [3, '3 أفراد'],
  [10, '10 أفراد'],
  [11, '11 فرد'],
])('%i بتتقال «%s»', (count, text) => {
  expect(peopleText(count)).toBe(text)
})
~~~

~~~ts src/format.test.ts
import { expect, it } from 'vitest'
import { hourText, simplify, waitText } from './format'

it.each([
  [0, '12 بالليل'],
  [1, '1 الصبح'],
  [11, '11 الصبح'],
  [12, '12 الضهر'],
  [15, '3 العصر'],
  [18, '6 بالليل'],
  [24, '12 بالليل'],
  [25, '1 الصبح'],
])('الساعة %i هي «%s»', (hour, text) => {
  expect(hourText(hour)).toBe(text)
})

it.each([
  [2, '2 دقيقة'],
  [10, '10 دقايق'],
  [60, 'ساعة'],
  [75, 'ساعة و 15 دقيقة'],
  [120, 'ساعتين'],
  [185, '3 ساعات و 5 دقايق'],
])('%i دقيقة انتظار هي «%s»', (minutes, text) => {
  expect(waitText(minutes)).toBe(text)
})

it('البحث بيساوي الهمزات والتاء والتشكيل', () => {
  expect(simplify(' عِيادة الأسنان ')).toBe('عياده الاسنان')
})
~~~

~~~ts src/booking.test.ts
import { expect, it } from 'vitest'
import { cleanPhone, emptyDraft, findErrors } from './booking'

it.each(['0100 000 0009', '٠١٠٠-٠٠٠-٠٠٠٩', '+20 100 000 0009', '0020 100 000 0009'])('«%s» نفس الموبايل', (text) => {
  expect(cleanPhone(text)).toBe('01000000009')
})

it('فورم فاضي: الخدمة مستنية الفرع الأول', () => {
  expect(findErrors(emptyDraft)).toEqual({
    branchId: 'اختار الفرع',
    name: 'اكتب اسمك',
    phone: 'اكتب رقم موبايلك',
  })
})

it('مسافات مش اسم، و 10 أرقام مش موبايل', () => {
  const draft = { ...emptyDraft, branchId: 'ward', service: 'صبغة', name: '  ', phone: '0100 000 000' }

  expect(findErrors(draft)).toEqual({ name: 'اكتب اسمك', phone: 'اكتب 11 رقم بيبدأوا بـ 01' })
})
~~~

~~~bash
git add -A
git commit -m "test: vitest setup and tests for queue, format and booking"
~~~

## ٣. اختبار بيحرس تصليح، واختبار طلّع عيب

**دوستين ورا بعض.** اللي بيدوس «احجز» مرتين في الاستقبال: الأولى بتحجز وتفضّي الخانة، والتانية بتبعت فورم فاضي. صلّحناها في وحدة «إزاي React بترسم»، ومفيش حاجة بتمنع حد يشيل السطر بكرة.

~~~tsx src/components/BookingForm.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import BookingForm from './BookingForm'

it('دوستين ورا بعض: حجز واحد نضيف، والفورم فضي من غير رسالة غلط', async () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingForm services={['كشف', 'متابعة']} onBook={onBook} />)
  const name = screen.getByRole('textbox', { name: 'الاسم' })
  const phone = screen.getByRole('textbox', { name: 'الموبايل (مش لازم)' })

  await user.type(name, ' منى ')
  await user.type(phone, ' 0100 000 0009 ')
  await user.click(screen.getByRole('button', { name: 'متابعة' }))
  expect(onBook).not.toHaveBeenCalled()
  expect(screen.getByRole('button', { name: 'متابعة' })).toHaveAttribute('aria-pressed', 'true')
  await user.dblClick(screen.getByRole('button', { name: 'احجز' }))

  expect(onBook.mock.calls).toEqual([['متابعة', 'منى', '0100 000 0009']])
  expect(name).toHaveValue('')
  expect(phone).toHaveValue('')
  expect(screen.queryByText('اكتب الاسم الأول')).not.toBeInTheDocument()
})

it('مسافات بس: رسالة مربوطة بالخانة بعد المحاولة، والمؤشر فيها، ومفيش حجز', async () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingForm services={['كشف']} onBook={onBook} />)
  const name = screen.getByRole('textbox', { name: 'الاسم' })

  await user.type(name, '  ')
  expect(name).toBeValid()
  await user.click(screen.getByRole('button', { name: 'احجز' }))
  expect(name).toHaveAccessibleDescription('اكتب الاسم الأول')
  expect(name).toHaveFocus()
  expect(onBook).not.toHaveBeenCalled()

  await user.keyboard('منى{Enter}')
  expect(onBook.mock.calls).toEqual([['كشف', 'منى', '']])
  expect(name).toBeValid()
})

it('الإرسال مبيحمّلش الصفحة', () => {
  render(<BookingForm services={['كشف']} onBook={() => {}} />)

  expect(fireEvent.submit(screen.getByRole('textbox', { name: 'الاسم' }))).toBe(false)
})
~~~

التلاتة خضر من أول مرة، ودي مش علامة كويسة. في [[BookingForm.tsx]] شيل [[if (e.detail > 1) e.preventDefault()]] وشغّل:

~~~text npm test
   × دوستين ورا بعض: حجز واحد نضيف، والفورم فضي من غير رسالة غلط 667ms
   ✓ مسافات بس: رسالة مربوطة بالخانة بعد المحاولة، والمؤشر فيها، ومفيش حجز 165ms
   ✓ الإرسال مبيحمّلش الصفحة 11ms

expected document not to contain element, found <p
  class="error"
  id="_r_0_-note"
>
  اكتب الاسم الأول
</p> instead
~~~

[[user.dblClick]] بيبعت الدوستين بـ [[detail]] 1 و 2، زي الماوس. رجّع السطر.

**«الغي» بتاعة مين؟** عايز تختبر إلغاء كريم. [[getByRole('button', { name: 'الغي' })]] بيقول [[Found multiple elements]]: زرار في كل صف، وفي كل فرع. زي أول درس «queries»: الصف محتاج اسم صاحبه في الزراير. ٤ سطور [[aria-label]] في آخر الملف، والباقي زي ما هو:

~~~tsx src/components/BookingRow.tsx
import { useState, type SubmitEvent } from 'react'
import type { Booking } from '../queue'

type BookingRowProps = {
  booking: Booking
  canDelay: boolean
  onArrive: () => void
  onDelay: () => void
  onCancel: () => void
  onSave: (name: string, phone: string) => void
}

export default function BookingRow({ booking, canDelay, onArrive, onDelay, onCancel, onSave }: BookingRowProps) {
  const [draft, setDraft] = useState<Booking['patient'] | null>(null)
  const { number, service, hasArrived, patient } = booking

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (draft === null || draft.name.trim() === '') return
    onSave(draft.name.trim(), draft.phone.trim())
    setDraft(null)
  }

  if (draft !== null) {
    return (
      <li>
        <form className="edit" onSubmit={handleSubmit}>
          <b>#{number}</b>
          <input aria-label="الاسم" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <input
            aria-label="الموبايل"
            type="tel"
            dir="ltr"
            value={draft.phone}
            onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
          />
          <button
            className="button strong"
            disabled={draft.name.trim() === ''}
            onClick={(e) => {
              if (e.detail > 1) e.preventDefault()
            }}
          >
            احفظ
          </button>
          <button type="button" className="button" onClick={(e) => e.detail < 2 && setDraft(null)}>
            سيبه
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={hasArrived ? 'arrived' : undefined}>
      <b>#{number}</b>
      <p>
        {patient.name}، {service}
        {patient.phone !== '' && <small dir="ltr">{patient.phone}</small>}
      </p>
      <button className="button" aria-label={'وصل ' + patient.name} aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </button>
      <button
        className="button"
        aria-label={'أجّل ' + patient.name}
        disabled={!canDelay}
        onClick={(e) => e.detail < 2 && onDelay()}
      >
        أجّل
      </button>
      <button className="button" aria-label={'عدّل ' + patient.name} onClick={(e) => e.detail < 2 && setDraft(patient)}>
        عدّل
      </button>
      <button className="button" aria-label={'الغي ' + patient.name} onClick={(e) => e.detail < 2 && onCancel()}>
        الغي
      </button>
    </li>
  )
}
~~~

ودلوقتي الصف يتختبر لوحده، من غير طابور ولا فروع:

~~~tsx src/components/BookingRow.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import BookingRow from './BookingRow'

function showRow() {
  const calls = { onArrive: vi.fn(), onDelay: vi.fn(), onCancel: vi.fn(), onSave: vi.fn() }
  const patient = { name: 'كريم', phone: '0100 000 0002' }
  render(<BookingRow booking={{ number: 25, service: 'كشف', hasArrived: false, patient }} canDelay {...calls} />)
  return calls
}

it('كل زرار بيعمل شغلته هو بس', async () => {
  const user = userEvent.setup()
  const calls = showRow()

  await user.click(screen.getByRole('button', { name: 'وصل كريم' }))
  expect(calls.onArrive).toHaveBeenCalledTimes(1)

  await user.click(screen.getByRole('button', { name: 'أجّل كريم' }))
  expect(calls.onDelay).toHaveBeenCalledTimes(1)
  expect(calls.onCancel).not.toHaveBeenCalled()

  await user.click(screen.getByRole('button', { name: 'الغي كريم' }))
  expect(calls.onCancel).toHaveBeenCalledTimes(1)
  expect(calls.onArrive).toHaveBeenCalledTimes(1)
  expect(calls.onDelay).toHaveBeenCalledTimes(1)
})

it('«عدّل» بيفتح مليان، و«احفظ» بيبعت من غير مسافات ويقفل', async () => {
  const user = userEvent.setup()
  const { onSave } = showRow()

  await user.click(screen.getByRole('button', { name: 'عدّل كريم' }))
  const name = screen.getByRole('textbox', { name: 'الاسم' })
  expect(name).toHaveValue('كريم')
  await user.type(name, ' علي ')
  await user.type(screen.getByRole('textbox', { name: 'الموبايل' }), '{Backspace}7 ')
  await user.click(screen.getByRole('button', { name: 'احفظ' }))

  expect(onSave.mock.calls).toEqual([['كريم علي', '0100 000 0007']])
  expect(screen.queryByRole('button', { name: 'احفظ' })).not.toBeInTheDocument()
})

it('التعديل باسم فاضي: «احفظ» مقفول، و Enter مبيحفظش، و«سيبه» بيقفل', async () => {
  const user = userEvent.setup()
  const { onSave } = showRow()

  await user.click(screen.getByRole('button', { name: 'عدّل كريم' }))
  await user.clear(screen.getByRole('textbox', { name: 'الاسم' }))
  expect(screen.getByRole('button', { name: 'احفظ' })).toBeDisabled()
  expect(fireEvent.submit(screen.getByRole('textbox', { name: 'الاسم' }))).toBe(false)
  await user.click(screen.getByRole('button', { name: 'سيبه' }))

  expect(onSave).not.toHaveBeenCalled()
  expect(screen.getByRole('button', { name: 'عدّل كريم' })).toBeInTheDocument()
})

// تاني دوسة بتقع على اللي ظهر مكان الزرار. jsdom مفيهوش أماكن، فبنبعتها لكل زرار بإيدنا
it('تاني دوسة من الدوستين مبتعملش حاجة', async () => {
  const user = userEvent.setup()
  const { onDelay, onCancel, onSave } = showRow()

  for (const name of ['أجّل كريم', 'الغي كريم', 'عدّل كريم']) {
    fireEvent.click(screen.getByRole('button', { name }), { detail: 2 })
  }
  expect(onDelay).not.toHaveBeenCalled()
  expect(onCancel).not.toHaveBeenCalled()

  await user.click(screen.getByRole('button', { name: 'عدّل كريم' }))
  fireEvent.click(screen.getByRole('button', { name: 'احفظ' }), { detail: 2 })
  fireEvent.click(screen.getByRole('button', { name: 'سيبه' }), { detail: 2 })
  expect(onSave).not.toHaveBeenCalled()
  expect(screen.getByRole('button', { name: 'احفظ' })).toBeInTheDocument()
})
~~~

آخر اختبار غير الباقي. [[user.dblClick]] بيبعت الدوستين لنفس الزرار. وفي المتصفح التانية بتقع على **اللي ظهر مكانه**: «عدّل» بيفتح فورم، فتقع على زرار فيه. و jsdom مفيهوش أماكن، فالدوسة التانية بنبعتها بإيدنا بـ [[detail: 2]]، ونتأكد إن كل زرار بيتجاهلها.

~~~bash
git add -A
git commit -m "fix: a name for every row button, and tests for the row and the booking form"
~~~

## ٤. الحجز من الموقع، بسيرفر في إيدك

[[sendBooking]] بتستنى 900ms، وأول محاولة بتفشل. اختبار الحالات محتاج يتحكم في الرد، فـ [[BookVisit]] بياخد [[send]]، ولو مبعتّهاش بيستخدم الحقيقية. مفيش حد غير الاختبار هيبعتها. و [[typeof sendBooking]] معناها «نفس نوع الدالة دي»: draft داخل، ورقم ويوم خارجين.

~~~tsx src/components/BookVisit.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanPhone, emptyDraft, findErrors, focusField, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import BookingPanel from './BookingPanel'
import BranchPicker from './BranchPicker'
import VisitSummary from './VisitSummary'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
  send?: typeof sendBooking
}

export default function BookVisit({ desks, onDeskChange, send = sendBooking }: BookVisitProps) {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [booked, setBooked] = useState<{ number: number; day: number } | null>(null)

  const desk = desks[draft.branchId]
  const answer = booked && { number: booked.number, ahead: aheadOf(desk, booked.day, booked.number) }

  function handleChange(changes: Partial<Draft>) {
    setDraft((old) => ({ ...old, ...changes }))
    setStatus('typing')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(draft))
    if (firstWrong) {
      setHasTried(true)
      focusField(e.currentTarget, firstWrong)
      return
    }

    setStatus('sending')
    try {
      const { number, day } = await send(draft)
      const patient = { name: draft.name.trim(), phone: cleanPhone(draft.phone) }
      onDeskChange(draft.branchId, (old) => ({
        ...old,
        queue: [...old.queue, { number, service: draft.service, hasArrived: false, patient }],
      }))
      setBooked({ number, day })
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setDraft({ ...emptyDraft, name: draft.name, phone: draft.phone })
    setHasTried(false)
    setBooked(null)
  }

  return (
    <div className="book">
      <BranchPicker
        desks={desks}
        selectedId={draft.branchId}
        isLocked={status === 'sending' || booked !== null}
        onSelect={(branchId) => branchId !== draft.branchId && handleChange({ branchId, service: '' })}
      />
      <div>
        {!booked && <VisitSummary desk={desk} />}
        <BookingPanel
          draft={draft}
          hasTried={hasTried}
          status={status}
          answer={answer}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onAgain={handleAgain}
        />
      </div>
    </div>
  )
}
~~~

~~~tsx src/components/BookVisit.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it, vi } from 'vitest'
import { firstDesks } from '../queue'
import type { sendBooking } from '../server'
import BookVisit from './BookVisit'

// مكان App: شايل الطوابير، زي الصفحة الحقيقية
function TestPage({ send }: { send: typeof sendBooking }) {
  const [desks, setDesks] = useState(firstDesks)

  return (
    <BookVisit
      desks={desks}
      send={send}
      onDeskChange={(id, change) => setDesks((all) => ({ ...all, [id]: change(all[id]) }))}
    />
  )
}

async function fillForm(user: UserEvent) {
  await user.selectOptions(screen.getByRole('combobox', { name: 'الفرع' }), 'nakheel')
  await user.selectOptions(screen.getByRole('combobox', { name: 'الخدمة' }), 'كشف')
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), 'منى')
  await user.type(screen.getByRole('textbox', { name: 'الموبايل' }), '0100 000 0009')
  await user.type(screen.getByRole('textbox', { name: 'ملحوظة (مش لازم)' }), 'بعد العصر')
}

const mona = { branchId: 'nakheel', service: 'كشف', name: 'منى', phone: '0100 000 0009', note: 'بعد العصر' }

it('الفرع من القايمة: بيغيّر الخانة والملخص، وفرع تاني بيفضّي الخدمة', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn()} />)
  const service = screen.getByRole('combobox', { name: 'الخدمة' })
  expect(service).toBeDisabled()

  await user.click(screen.getByRole('button', { name: /عيادة النخيل/ }))
  expect(screen.getByRole('combobox', { name: 'الفرع' })).toHaveValue('nakheel')
  expect(screen.getByRole('status')).toHaveTextContent('قدّامك دلوقتي 3 أفراد، حوالي ساعة.')
  expect(screen.getByRole('button', { name: /مركز خطوة/ })).toBeDisabled()
  expect(screen.getByRole('option', { name: /مركز خطوة/ })).toBeDisabled()

  await user.selectOptions(service, 'كشف')
  await user.click(screen.getByRole('button', { name: /عيادة النخيل/ }))
  expect(service).toHaveValue('كشف')

  await user.click(screen.getByRole('button', { name: /صالون ورد/ }))
  expect(service).toHaveValue('')
  await user.selectOptions(service, 'صبغة')
  await user.selectOptions(screen.getByRole('combobox', { name: 'الفرع' }), 'nakheel')
  expect(service).toHaveValue('')
})

it('حجز كامل: طلب واحد باللي اتكتب، وتذكرة بالرقم وقدّامك كام', async () => {
  const user = userEvent.setup()
  const send = vi.fn().mockResolvedValue({ number: 27, day: 0 })
  render(<TestPage send={send} />)

  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(await screen.findByRole('complementary', { name: 'تذكرة رقم 27' })).toHaveTextContent('قدّامك 3')
  expect(send.mock.calls).toEqual([[mona]])
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: /صالون ورد/ })).toBeDisabled()
})

it('فورم فاضي: رسالة عند كل خانة بعد المحاولة بس، والمؤشر في أول واحدة، ومفيش طلب', async () => {
  const user = userEvent.setup()
  const send = vi.fn()
  render(<TestPage send={send} />)
  const branch = screen.getByRole('combobox', { name: 'الفرع' })
  expect(branch).toBeValid()

  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(branch).toHaveAccessibleDescription('اختار الفرع')
  expect(branch).toHaveFocus()
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveAccessibleDescription('اكتب اسمك')
  expect(screen.getByRole('textbox', { name: 'الموبايل' })).toHaveAccessibleDescription('اكتب رقم موبايلك')
  await user.selectOptions(branch, 'nakheel')
  expect(screen.getByRole('combobox', { name: 'الخدمة' })).toHaveAccessibleDescription('اختار الخدمة')
  expect(send).not.toHaveBeenCalled()
})

it('وقت الإرسال: الفورم وقايمة الفروع مقفولين، ودوستين بطلب واحد', async () => {
  const user = userEvent.setup()
  const send = vi.fn(() => new Promise<never>(() => {})) // سيرفر مبيردّش
  render(<TestPage send={send} />)

  await fillForm(user)
  await user.dblClick(screen.getByRole('button', { name: 'احجز' }))

  expect(screen.getByRole('button', { name: 'بنبعت…' })).toBeDisabled()
  expect(screen.getByRole('button', { name: /صالون ورد/ })).toBeDisabled()
  expect(send).toHaveBeenCalledTimes(1)
})

it('النت قطع: الكلام بيفضل، والمؤشر على «ابعت تاني»، وبتبعت نفس الحجز', async () => {
  const user = userEvent.setup()
  const send = vi.fn().mockRejectedValueOnce(new Error('النت قطع')).mockResolvedValueOnce({ number: 27, day: 0 })
  render(<TestPage send={send} />)

  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('النت قطع')
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveValue('منى')
  expect(screen.getByRole('button', { name: 'ابعت تاني' })).toHaveFocus()

  await user.click(screen.getByRole('button', { name: 'ابعت تاني' }))
  expect(await screen.findByRole('complementary', { name: 'تذكرة رقم 27' })).toBeInTheDocument()
  expect(send.mock.calls).toEqual([[mona], [mona]])
})

it('أول تعديل بعد الفشل بيشيل «النت قطع»', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn().mockRejectedValue(new Error('النت قطع'))} />)

  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), ' علي')

  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'احجز' })).toBeEnabled()
})

it('«حجز تاني»: الاسم والموبايل بيفضلوا، والباقي فاضي من غير رسايل', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn().mockResolvedValue({ number: 27, day: 0 })} />)

  await user.click(screen.getByRole('button', { name: 'احجز' })) // محاولة فاضية الأول
  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'احجز' }))
  await user.click(await screen.findByRole('button', { name: 'حجز تاني' }))

  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveValue('منى')
  expect(screen.getByRole('textbox', { name: 'الموبايل' })).toHaveValue('0100 000 0009')
  expect(screen.getByRole('textbox', { name: 'ملحوظة (مش لازم)' })).toHaveValue('')
  const branch = screen.getByRole('combobox', { name: 'الفرع' })
  expect(branch).toHaveValue('')
  expect(branch).toBeValid()
  expect(branch).toHaveFocus()
})

it('الإرسال مبيحمّلش الصفحة', () => {
  render(<TestPage send={vi.fn()} />)

  expect(fireEvent.submit(screen.getByRole('textbox', { name: 'الاسم' }))).toBe(false)
})
~~~

أهم سطر [[toEqual]] على [[send.mock.calls]]: مش «اتبعت طلب»، ده **اتبعت إيه** بالظبط، وكام مرة. واختبار الفورم الفاضي هو اللي بيمنع أسوأ كسرة: حد يشيل الفحص، وكل فورم ناقص يتبعت.

[[TestPage]] شايل الطوابير مكان [[App]]، عشان الحجز يدخل الطابور والتذكرة تعد. والزراير اللي اسمها طويل («عيادة النخيل قدّامك 3 أفراد أسنان، المعادي») بتلاقيها بـ regex: [[/عيادة النخيل/]].

**واختبار واحد للرحلة كلها**، بـ [[App]] وبالسيرفر الوهمي نفسه:

~~~tsx src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import App from './App'

it('حجز من الموقع بيوصل للاستقبال، والتذكرة بتعد معاه', { timeout: 15_000 }, async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {}) // jsdom مفيهوش scroll
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: /عيادة النخيل/ }))
  await user.selectOptions(screen.getByRole('combobox', { name: 'الخدمة' }), 'كشف')
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), ' منى ')
  await user.type(screen.getByRole('textbox', { name: 'الموبايل' }), '0100 000 0009')
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  // السيرفر الوهمي نفسه: بيرد بعد 900ms، وأول محاولة بتفشل
  await user.click(await screen.findByRole('button', { name: 'ابعت تاني' }, { timeout: 2000 }))
  const ticket = await screen.findByRole('complementary', { name: 'تذكرة رقم 27' }, { timeout: 2000 })
  expect(ticket).toHaveTextContent('قدّامك 3')

  await user.click(screen.getByRole('button', { name: 'شاشة الاستقبال' }))
  expect(screen.getByRole('button', { name: 'عيادة النخيل (4)' })).toBeInTheDocument()
  expect(screen.getByText('منى، كشف')).toHaveTextContent('01000000009')
  expect(screen.getByRole('button', { name: 'وصل منى' })).toHaveAttribute('aria-pressed', 'false')

  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), 'طارق{Enter}') // حجز من الاستقبال نفسه
  expect(screen.getByText('طارق، كشف')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'نادي اللي بعده' }))
  await user.click(screen.getByRole('button', { name: 'الغي كريم' }))

  await user.click(screen.getByRole('button', { name: 'ارجع للموقع' }))
  expect(screen.getByRole('complementary', { name: 'تذكرة رقم 27' })).toHaveTextContent('قدّامك 2')

  await user.click(screen.getByRole('button', { name: 'شاشة الاستقبال' }))
  await user.click(screen.getByRole('button', { name: 'الغي منى' }))
  await user.click(screen.getByRole('button', { name: 'ارجع للموقع' }))
  expect(screen.getByText('رقم 27 مبقاش في الطابور: دوره عدّى أو اتلغى.')).toBeInTheDocument()
})
~~~

- [[findByRole(…, …, { timeout: 2000 })]]: الرد بيتأخر 900ms، والانتظار العادي ثانية. قريبين من بعض أوي، وجهاز بطيء يوقّعه.
- [[{ timeout: 15_000 }]] للاختبار كله: الحد العادي في Vitest ٥ ثواني، وده بياخد حوالي ٤، وعلى جهاز بطيء أكتر.
- [[window.scrollTo]] مش معمولة في jsdom، فحطينا مكانها دالة فاضية.
- سطر «منى، كشف» وسطر «وصل منى» بيسألوا عن اللي **دخل الطابور**: الاسم والموبايل نضاف، والخدمة هي هي، ومش متعلّم إنه وصل وهو لسه في بيته.
- آخر ٤ سطور: الاستقبال لغى الحجز، والتذكرة على الموقع عرفت.
- ده الوحيد اللي بيمسك إن [[App]] يوصّل الموقع بالاستقبال. وبطيء، فواحد كفاية.

~~~bash
git add -A
git commit -m "test: booking from the site, and the whole trip to the reception"
~~~

## ٥. الـ workflow: يفحص، وبعدها ينشر

~~~yaml .github/workflows/deploy.yml
name: Check and deploy

on:
  push:
    branches: ['main']
  pull_request:
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: $__{{ github.workflow }}-$__{{ github.ref }}
  cancel-in-progress: true

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - name: Set up Node
        uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: lts/*
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Lint, test and build
        run: npm run check
      - name: Upload artifact
        if: github.ref == 'refs/heads/main'
        uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf # v5.0.1
        with:
          path: './dist'

  deploy:
    needs: check
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: $__{{ steps.deployment.outputs.page_url }}
    steps:
      - name: Setup Pages
        uses: actions/configure-pages@45bfe0192ca1faeb007ade9deae92b16b8254a0d # v6.0.0
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
~~~

| السطر | ليه |
|---|---|
| [[pull_request]] | الفحص بيشتغل على أي PR قبل الدمج |
| [[concurrency]] | push جديد على نفس الـ branch بيلغي اللي قبله من أوله، الفحص والنشر. من غيرها لو القديم خلّص فحصه متأخر، بينزل بعد الجديد والموقع يرجع لورا. و [[github.ref]] في الاسم: الـ PR مبيلغيش main |
| [[npm run check]] | نفس الأمر اللي على جهازك. اللي عدّى عندك هو اللي بيتفحص هناك |
| [[if: github.ref == 'refs/heads/main']] | الـ PR بيتفحص بس. الرفع والنشر من main |
| [[needs: check]] | لو [[check]] وقع أو اتشال، [[deploy]] مبيبدأش |
| [[permissions]] جوه [[deploy]] | تصريح النشر عند اللي بينشر بس. كود الـ PR بيشتغل بتصريح قراية |
| [[upload-pages-artifact]] في الأول | اللي بيتنشر هو نفس الـ [[dist]] اللي اتفحص، من غير build تاني |

~~~bash
git add -A
git commit -m "ci: deploy only what passed the check"
git push
~~~

## ٦. اكسره، وشوف النشر بيقف

~~~bash
git switch -c break-it
~~~

في [[queue.ts]] غيّر أول سطر في [[callNext]]، فتنادي على حد لسه موصلش:

~~~ts
const next = desk.queue[0]
~~~

وشغّل [[npm run check]]:

~~~text npm run check (السطور المهمة)
 ❯ src/queue.test.ts (11 tests | 2 failed) 38ms
   × النداء بياخد أول واحد وصل، مش أول واحد في الطابور 17ms
   × محدش وصل: النداء مبيغيّرش حاجة 7ms

AssertionError: expected 4 to be 5 // Object.is equality

- Expected
+ Received

- 5
+ 4

 Test Files  1 failed | 6 passed (7)
      Tests  2 failed | 46 passed (48)
~~~

الأمر وقف هنا، والـ build مجاش عليه الدور. ابعته زي ما هو:

~~~bash
git commit -am "test: break callNext on purpose"
git push -u origin break-it
~~~

الـ push لوحده مبيشغّلش حاجة: الـ workflow مستني main أو PR. افتح صفحة الريبو على GitHub، ودوس «Compare & pull request»، وبعدها «Create pull request». تحت في صفحة الـ PR: [[check]] أحمر، و [[deploy]] مكتوب جنبه Skipped. وعلى GitHub مفيش [[dist]] أصلًا، فمفيش حاجة تتنشر (اللي على جهازك من build قديم).

رجّع السطر، وابعت تاني:

~~~bash
git commit -am "fix: call the first one who arrived"
git push
~~~

الـ check بقى أخضر، و [[deploy]] لسه Skipped: ده PR. دوس «Merge pull request». الدمج push على main، فـ [[check]] بيشتغل، وبعده [[deploy]]، والموقع نزل. وارجع على جهازك:

~~~bash
git switch main
git pull
~~~

الـ check الأحمر لوحده مبيمنعش زرار الدمج. عشان يمنعه: Settings ← Rules، وشرط «Require status checks to pass» واختار [[check]].

## الملفات

~~~text dork
.github/workflows/deploy.yml       فحص، وبعده نشر
eslint.config.js                   + قواعد ملفات الاختبار
package.json                       + test، و check فيه الاختبارات
vite.config.ts                     + قسم test
src/App.test.tsx                   جديد: الرحلة كلها
src/booking.test.ts                جديد
src/format.test.ts                 جديد
src/queue.test.ts                  جديد
src/test/setup.ts                  جديد
src/components/BookingForm.test.tsx  جديد
src/components/BookingRow.tsx      اسم صاحب الصف في كل زرار
src/components/BookingRow.test.tsx  جديد
src/components/BookVisit.tsx       + send
src/components/BookVisit.test.tsx  جديد
~~~

وباقي الملفات زي ما هي.

**ليه كده:**

- **الدوال بأكبر عدد، والرحلة بواحد.** ٣٢ اختبار للدوال في أقل من عُشر ثانية، و ١٥ للفورمات والصف في حوالي ٦ ثواني، والرحلة لوحدها ٣ ونص. كل ما الاختبار يكبر بيبطأ، ولما يقع بيقولك «فيه حاجة» من غير فين.
- **[[send]] بقيمة افتراضية:** [[Landing]] و [[App]] متغيرش فيهم حرف.
- **أمر واحد:** لو الـ workflow فيه خطوات غير اللي بتشغّلها، هيقع هناك على حاجة مشفتهاش هنا.

| الكسرة | وقع |
|---|---|
| النداء على أول واحد في الطابور | اتنين في [[queue.test.ts]] |
| [[aheadOf]] بترجّع 0 بدل [[null]] | اتنين في [[queue.test.ts]] |
| من غير حماية الدوستين | [[BookingForm.test.tsx]] |
| القايمة مفتوحة وقت الإرسال | «وقت الإرسال» |
| الفشل بيمسح الكلام | «النت قطع»، والرحلة |
| فحص الفورم اتشال | «فورم فاضي»، و«حجز تاني» |
| الموبايل بيدخل الطابور من غير تنضيف | الرحلة |
| الحجز بيدخل كأنه وصل | الرحلة |
| الحجز مبيدخلش الطابور | ٣، ومنهم الرحلة |
| [[App]] بيمسح باقي الفروع | الرحلة بس |

**الغلطات اللي هتقابلك:** تختبر [[BookVisit]] بالسيرفر الوهمي نفسه: [[tries]] متخزنة في الملف، فأول اختبار بس اللي بيشوف الفشل، والنتيجة بتتغير بالترتيب. وتكتب [[npm test]] في الـ workflow وتستنى: مع [[CI=true]] الـ Vitest بيشتغل مرة ويخلص لوحده، بس [[vitest run]] بتقولها صريحة. وتغيّر [[package.json]] وتنسى [[package-lock.json]]: [[npm ci]] بيقف.

**اتجرّب:** خطوات [[check]] بالترتيب في Ubuntu 24.04 نضيف ([[npm ci]] وبعدها [[npm run check]])، مرة على السليم ومرة على المكسور. و ١٢٠ كسرة على Windows، منهم ١١٩ حمرا، وكل اختبار من الـ ٤٨ وقع مرة على الأقل، والاختبارات بترتيب عشوائي مرتين. وملف الـ workflow عدّى على actionlint. واللي محتاج GitHub نفسه (تشغيل الـ jobs، و Skipped، والـ PR) من وثائق GitHub Actions، مشغّلناهوش.

**الواحدة اللي محدش مسكها:** شيل [[key={status}]] من زرار الإرسال في [[BookingPanel.tsx]]. في Chrome زرار اتقفل بيخسر التركيز، فبعد الفشل «ابعت تاني» محدش واقف عليه. و jsdom بيسيب التركيز على الزرار المقفول، فالاختبار أخضر. التركيز ومكان العناصر آخر كلمة فيهم للمتصفح: جرّبها بإيدك.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "cancel-first", t: R`إلغاء الحجز: الاختبار الأول، وبعده الكود`,
          what: R`ميزة جديدة: «الغي الحجز» في صفحة حجزك. بتسأل «متأكد؟»، ولو الإلغاء فشل الحجز يفضل. المرة دي بالعكس: اكتب الاختبار، شوفه أحمر، واكتب أقل كود يخلّيه أخضر، وانقل على اللي بعده. سطّب أدوات الاختبار، وحط [[vite.config.ts]] و [[src/test/setup.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library». من دروس الوحدة كلها.`,
          done: R`٥ اختبارات خضر، و [[git log]] فيه commit لكل خطوة، والاختبار قبل كوده. وكل اختبار شفته أحمر الأول.`,
          ext: R`ممنوع الإلغاء لو دورك بعده اتنين: اكتب الاختبار الأول. أو زوّد «رجّعه» لمدة ٥ ثواني بعد الإلغاء.`,
          sol: R`**اللي هتوصله.** الغي، وأكّد (أول محاولة بتفشل عن قصد)، وأكّد تاني:

~~~react 300 App.tsx
import MyBooking from './MyBooking'
import { cancelBooking } from './server'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>حجزي</h1>
      <MyBooking number={27} place="عيادة النخيل" onCancel={cancelBooking} />
    </main>
  )
}
//// MyBooking.tsx
import { useState } from 'react'

type MyBookingProps = { number: number; place: string; onCancel: (number: number) => Promise<void> }
type Status = 'booked' | 'asking' | 'sending' | 'failed' | 'canceled'

export default function MyBooking({ number, place, onCancel }: MyBookingProps) {
  const [status, setStatus] = useState<Status>('booked')

  async function handleConfirm() {
    setStatus('sending')
    try {
      await onCancel(number)
      setStatus('canceled')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'canceled') return <p role="status">حجزك رقم {number} اتلغى.</p>

  return (
    <section className="booking">
      <p>
        رقم <b>{number}</b> في {place}
      </p>
      {status === 'booked' && (
        <button className="button" onClick={() => setStatus('asking')}>
          الغي الحجز
        </button>
      )}
      {status === 'failed' && (
        <p className="error" role="alert">
          النت قطع، وحجزك لسه زي ما هو.
        </p>
      )}
      {status !== 'booked' && (
        <div className="ask" role="group" aria-label="تأكيد الإلغاء">
          <span>متأكد؟ رقمك هيروح لغيرك.</span>
          <button className="button strong" disabled={status === 'sending'} onClick={handleConfirm}>
            {status === 'sending' ? 'بنلغي…' : 'أيوه، الغيه'}
          </button>
          <button className="button" disabled={status === 'sending'} onClick={() => setStatus('booked')}>
            لأ، سيبه
          </button>
        </div>
      )}
    </section>
  )
}
//// server.ts
// سيرفر وهمي: بيرد بعد 700ms، وأول محاولة بتفشل عن قصد
let tries = 0

export async function cancelBooking(number: number) {
  await new Promise((resolve) => setTimeout(resolve, 700))
  tries += 1
  if (tries === 1) throw new Error('النت قطع')
  console.log('اتلغى رقم', number)
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.booking { background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; }
.booking p { margin: 0; }
.booking .button { justify-self: start; }
.ask { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; background: #fdf3da; border: 1px solid #ffc247; border-radius: 12px; padding: 8px 14px; }
.error { color: #b3261e; font-weight: 700; }
~~~

ابدأ بـ component من غير الميزة، يعرض الحجز بس:

~~~tsx src/MyBooking.tsx (البداية)
type MyBookingProps = { number: number; place: string; onCancel: (number: number) => Promise<void> }

export default function MyBooking({ number, place }: MyBookingProps) {
  return (
    <section className="booking">
      <p>
        رقم <b>{number}</b> في {place}
      </p>
    </section>
  )
}
~~~

وده ملف الاختبار كامل. انت اكتبه بالراحة، واحد في كل خطوة:

~~~tsx src/MyBooking.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import MyBooking from './MyBooking'

it('«الغي الحجز» بيسأل الأول، ومش بيلغي', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn()
  render(<MyBooking number={27} place="عيادة النخيل" onCancel={onCancel} />)

  await user.click(screen.getByRole('button', { name: 'الغي الحجز' }))

  expect(screen.getByRole('group', { name: 'تأكيد الإلغاء' })).toBeInTheDocument()
  expect(onCancel).not.toHaveBeenCalled()
})

it('«لأ، سيبه» بترجّع كل حاجة زي ما كانت', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn()
  render(<MyBooking number={27} place="عيادة النخيل" onCancel={onCancel} />)

  await user.click(screen.getByRole('button', { name: 'الغي الحجز' }))
  await user.click(screen.getByRole('button', { name: 'لأ، سيبه' }))

  expect(screen.queryByRole('group', { name: 'تأكيد الإلغاء' })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'الغي الحجز' })).toBeInTheDocument()
  expect(onCancel).not.toHaveBeenCalled()
})

it('«أيوه، الغيه» بتلغي رقمك', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn().mockResolvedValue(undefined)
  render(<MyBooking number={27} place="عيادة النخيل" onCancel={onCancel} />)

  await user.click(screen.getByRole('button', { name: 'الغي الحجز' }))
  await user.click(screen.getByRole('button', { name: 'أيوه، الغيه' }))

  expect(await screen.findByText('حجزك رقم 27 اتلغى.')).toBeInTheDocument()
  expect(onCancel.mock.calls).toEqual([[27]])
})

it('وقت الإلغاء: الزراير مقفولة، ودوستين بطلب واحد', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn(() => new Promise<void>(() => {})) // سيرفر مبيردّش
  render(<MyBooking number={27} place="عيادة النخيل" onCancel={onCancel} />)

  await user.click(screen.getByRole('button', { name: 'الغي الحجز' }))
  await user.dblClick(screen.getByRole('button', { name: 'أيوه، الغيه' }))

  expect(onCancel).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('button', { name: 'بنلغي…' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'لأ، سيبه' })).toBeDisabled()
})

it('الإلغاء فشل: الحجز لسه موجود، وتقدر تعيد', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn().mockRejectedValueOnce(new Error('النت قطع')).mockResolvedValueOnce(undefined)
  render(<MyBooking number={27} place="عيادة النخيل" onCancel={onCancel} />)

  await user.click(screen.getByRole('button', { name: 'الغي الحجز' }))
  await user.click(screen.getByRole('button', { name: 'أيوه، الغيه' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('حجزك لسه زي ما هو')
  expect(screen.getByText('27')).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'أيوه، الغيه' }))
  expect(await screen.findByText('حجزك رقم 27 اتلغى.')).toBeInTheDocument()
})
~~~

## الخطوات

| الخطوة | الأحمر | أقل كود |
|---|---|---|
| ١. بيسأل الأول، و«سيبه» | [[Unable to find … role "button" and name "الغي الحجز"]] | [[isAsking]]، والسؤال، و«لأ، سيبه» |
| ٢. «أيوه» بتلغي | [[… name "أيوه، الغيه"]] | [[status]] بدل [[isAsking]]، و [[await onCancel(number)]] |
| ٣. دوستين بطلب واحد | [[expected "vi.fn()" to be called 1 times, but got 2 times]] | حالة [[sending]]، و [[disabled]] |
| ٤. الفشل | [[Unable to find role="alert"]] | [[try]] و [[catch]]، وحالة [[failed]] |

بعد الخطوة الأولى:

~~~tsx src/MyBooking.tsx (بعد الخطوة ١)
import { useState } from 'react'

type MyBookingProps = { number: number; place: string; onCancel: (number: number) => Promise<void> }

export default function MyBooking({ number, place }: MyBookingProps) {
  const [isAsking, setIsAsking] = useState(false)

  return (
    <section className="booking">
      <p>
        رقم <b>{number}</b> في {place}
      </p>
      {!isAsking && (
        <button className="button" onClick={() => setIsAsking(true)}>
          الغي الحجز
        </button>
      )}
      {isAsking && (
        <div className="ask" role="group" aria-label="تأكيد الإلغاء">
          <span>متأكد؟ رقمك هيروح لغيرك.</span>
          <button className="button" onClick={() => setIsAsking(false)}>
            لأ، سيبه
          </button>
        </div>
      )}
    </section>
  )
}
~~~

~~~text npm test
 ✓ «الغي الحجز» بيسأل الأول، ومش بيلغي
 ✓ «لأ، سيبه» بترجّع كل حاجة زي ما كانت
 × «أيوه، الغيه» بتلغي رقمك
 × وقت الإلغاء: الزراير مقفولة، ودوستين بطلب واحد
 × الإلغاء فشل: الحجز لسه موجود، وتقدر تعيد
~~~

وبعد التانية:

~~~tsx src/MyBooking.tsx (بعد الخطوة ٢)
import { useState } from 'react'

type MyBookingProps = { number: number; place: string; onCancel: (number: number) => Promise<void> }
type Status = 'booked' | 'asking' | 'canceled'

export default function MyBooking({ number, place, onCancel }: MyBookingProps) {
  const [status, setStatus] = useState<Status>('booked')

  async function handleConfirm() {
    await onCancel(number)
    setStatus('canceled')
  }

  if (status === 'canceled') return <p role="status">حجزك رقم {number} اتلغى.</p>

  return (
    <section className="booking">
      <p>
        رقم <b>{number}</b> في {place}
      </p>
      {status === 'booked' && (
        <button className="button" onClick={() => setStatus('asking')}>
          الغي الحجز
        </button>
      )}
      {status === 'asking' && (
        <div className="ask" role="group" aria-label="تأكيد الإلغاء">
          <span>متأكد؟ رقمك هيروح لغيرك.</span>
          <button className="button strong" onClick={handleConfirm}>
            أيوه، الغيه
          </button>
          <button className="button" onClick={() => setStatus('booked')}>
            لأ، سيبه
          </button>
        </div>
      )}
    </section>
  )
}
~~~

~~~text npm test
 × وقت الإلغاء: الزراير مقفولة، ودوستين بطلب واحد
 × الإلغاء فشل: الحجز لسه موجود، وتقدر تعيد

 Unhandled Rejection
 Error: النت قطع

      Tests  2 failed | 3 passed (5)
     Errors  1 error
~~~

الـ Error الزيادة دي مش اختبار: السيرفر الوهمي رمى خطأ، والـ component لسه مفيهوش [[catch]]. سيبها، بتروح مع الخطوة الرابعة.

التالتة: حالة [[sending]]، والزرارين مقفولين فيها. من غير [[try]] لسه:

~~~tsx src/MyBooking.tsx (بعد الخطوة ٣)
import { useState } from 'react'

type MyBookingProps = { number: number; place: string; onCancel: (number: number) => Promise<void> }
type Status = 'booked' | 'asking' | 'sending' | 'canceled'

export default function MyBooking({ number, place, onCancel }: MyBookingProps) {
  const [status, setStatus] = useState<Status>('booked')

  async function handleConfirm() {
    setStatus('sending')
    await onCancel(number)
    setStatus('canceled')
  }

  if (status === 'canceled') return <p role="status">حجزك رقم {number} اتلغى.</p>

  return (
    <section className="booking">
      <p>
        رقم <b>{number}</b> في {place}
      </p>
      {status === 'booked' && (
        <button className="button" onClick={() => setStatus('asking')}>
          الغي الحجز
        </button>
      )}
      {status !== 'booked' && (
        <div className="ask" role="group" aria-label="تأكيد الإلغاء">
          <span>متأكد؟ رقمك هيروح لغيرك.</span>
          <button className="button strong" disabled={status === 'sending'} onClick={handleConfirm}>
            {status === 'sending' ? 'بنلغي…' : 'أيوه، الغيه'}
          </button>
          <button className="button" disabled={status === 'sending'} onClick={() => setStatus('booked')}>
            لأ، سيبه
          </button>
        </div>
      )}
    </section>
  )
}
~~~

٤ خضر، وآخر واحد أحمر: [[Unable to find role="alert"]]. والرابعة هي [[MyBooking.tsx]] اللي فوق: [[try]] و [[catch]] ورسالة الفشل.

**ليه كده:**

- **الأحمر قبل الأخضر بيثبت إن الاختبار بيسأل حاجة.** أول مرة كتبنا فيها اختبار «دوستين»، كان بـ [[mockResolvedValue]]، وطلع أخضر على كود من غير [[disabled]]: الرد جه فورًا، فالزرار اختفى قبل الدوسة التانية. لما بدأنا بالأحمر ومجاش، عرفنا إن الاختبار هو الغلط. بسيرفر مبيردّش بقى أحمر، وقال 2.
- **كتابة الاختبار الأول بتسألك أسئلة التصميم بدري:** الفشل بيحصل فيه إيه؟ مين بيقفل الزرار؟ الإجابات بقت أسامي الاختبارات.
- **[[status]] واحدة بـ ٥ قيم** بدل [[isAsking]] و [[isSending]] و [[hasFailed]]: مستحيل تبقى «بتتبعت» و«فشلت» سوا.

**الغلطات اللي هتقابلك:** تكتب الخمس اختبارات مرة واحدة وتضيع بين ٥ رسايل: واحد في كل مرة ([[it.only]] بيشغّله لوحده، وشيلها بعدها). وتكتب كود زيادة عن اللي الاختبار طالبه: محدش بيختبره.

**اتجرّب:** كل خطوة اتشغّلت على الاختبارات الخمسة: ٠ خضر، وبعدها ٢، وبعدها ٣، وبعدها ٤، وبعدها ٥. و ٩ كسرات في الآخر كلها حمرا.` }
      ],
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

Testing Library نفسها مبتشغّلش اختبارات. اللي بيشغّلها هنا Vitest، ونفس الكود شغال مع Jest لو شغلك عليه.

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

~~~tsx في آخر ملف الاختبار
it('العدد مكتوب', () => {
  const { container } = render(<QueueCounter start={3} />)

  expect(container.querySelector('.number')?.textContent).toBe('في الطابور: 3')
})
~~~

ودلوقتي رتّب الـ component من جوه، والشاشة زي ما هي. الأول الـ state تبقى object:

~~~tsx src/QueueCounter.tsx
import { useState } from 'react'

export default function QueueCounter({ start = 0 }: { start?: number }) {
  const [desk, setDesk] = useState({ waiting: start, called: 0 })

  return (
    <section>
      <p className="number">في الطابور: {desk.waiting}</p>
      <button onClick={() => setDesk({ ...desk, waiting: desk.waiting + 1 })}>واحد وصل</button>
      <button
        disabled={desk.waiting === 0}
        onClick={() => setDesk({ waiting: desk.waiting - 1, called: desk.called + 1 })}
      >
        نادي اللي بعده
      </button>
    </section>
  )
}
~~~

التلاتة لسه خضر: محدش فيهم بيبص على الـ state. وبعدها غيّر اسم الـ class بس، من [[number]] لـ [[count]]. توقّع: مين هيقع؟

~~~text npm test
 ✓ «نادي اللي بعده» بينقّص واحد
 ✓ الطابور فاضي: مفيش حد يتنادى
 × العدد مكتوب
   AssertionError: expected undefined to be 'في الطابور: 3'
~~~

وقع من اسم الـ class، والصفحة سليمة ومحدش شاف فرق. اختبار مربوط بتفاصيل الكود بيقع مع كل ترتيب، فالناس بتبطّل تصدّقه. امسح الاختبار التالت وكمّل بالاتنين.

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

محدش هيعرف يحجز. احفظه في [[src/BookingName.tsx]]، وجنبه نفس الاختبار بطريقتين:

~~~tsx src/BookingName.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import BookingName from './BookingName'

it('الاسم بيتكتب (fireEvent)', () => {
  render(<BookingName />)

  fireEvent.change(screen.getByLabelText('الاسم'), { target: { value: 'منى' } })

  expect(screen.getByText('الحجز باسم: منى')).toBeInTheDocument()
})

it('الاسم بيتكتب (user-event)', async () => {
  const user = userEvent.setup()
  render(<BookingName />)

  await user.type(screen.getByLabelText('الاسم'), 'منى')

  expect(screen.getByText('الحجز باسم: منى')).toBeInTheDocument()
})
~~~

~~~text npm test
 ✓ الاسم بيتكتب (fireEvent) 62ms
 × الاسم بيتكتب (user-event) 177ms
   Unable to find an element with the text: الحجز باسم: منى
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

~~~tsx src/DoctorPhoto.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import DoctorPhoto from './DoctorPhoto'

it('الصورة وقعت: الاسم لسه باين', () => {
  render(<DoctorPhoto name="د. سلمى" src="/salma.jpg" />)

  fireEvent.error(screen.getByRole('img', { name: 'د. سلمى' }))

  expect(screen.getByText('د. سلمى (من غير صورة)')).toBeInTheDocument()
})
~~~

---

## ٦. component بيبلّغ أبوه

صلّح [[disabled={isSending}]] الأول. ومفيش أب في الاختبار، فابعت [[vi.fn()]] مكان دالته، واسألها اتنادت كام مرة وبإيه. زوّد [[vi]] على [[import { expect, it } from 'vitest']]، وده في آخر [[BookingName.test.tsx]]:

~~~tsx في آخر الملف
it('الأب بيوصله الاسم من غير مسافات', async () => {
  const user = userEvent.setup()
  const onBook = vi.fn()
  render(<BookingName onBook={onBook} />)

  await user.type(screen.getByLabelText('الاسم'), ' منى ')
  await user.click(screen.getByRole('button', { name: 'احجز' }))

  expect(onBook).toHaveBeenCalledTimes(1)
  expect(onBook).toHaveBeenCalledWith('منى')
})
~~~

[[Tests  3 passed (3)]] في الملف ده.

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

### أول سطرين في دالة

لو كل اختبار بيبدأ بنفس السطرين، الوثائق بتقترح دالة ترجّع الاتنين:

~~~tsx
import type { ReactNode } from 'react'

function setup(jsx: ReactNode) {
  return { user: userEvent.setup(), ...render(jsx) }
}

// وفي الاختبار
const { user } = setup(<QueueCounter start={3} />)
~~~

ومتحطش [[render]] ولا [[userEvent.setup()]] في [[beforeEach]]: اللي بيقرا الاختبار مش هيشوف إيه اللي مرسوم قدامه.

### اختيارات [[setup()]]، والحافظة

| الكتابة | بتعمل |
|---|---|
| [[userEvent.setup({ delay: 50 })]] | بيستنى 50ms بين كل حرف والتاني، زي حد كتابته بطيئة. الأصل 0 |
| [[userEvent.setup({ skipHover: true })]] | الدوسة من غير ما الماوس يعدّي على العنصر الأول |
| [[userEvent.setup({ pointerEventsCheck: 0 })]] | بيدوس حتى على [[pointer-events: none]] |

و [[setup()]] بتبدّل [[navigator.clipboard]] بحافظة وهمية: [[await user.copy()]] وبعدها [[await navigator.clipboard.readText()]] بترجّع اللي اتنسخ، وحافظة جهازك محدش لمسها. الباقي في درس «user-event».

### [[user-event]] بيمنع إيه؟

| العنصر | الدوسة |
|---|---|
| [[disabled]] | ولا حاجة بتحصل |
| [[style]] فيه [[pointer-events: none]] | بيرمي [[Unable to perform pointer interaction]] |
| [[hidden]] أو [[display: none]]، واتلقى بـ [[getByText]] | **بتشتغل**، مع إن مفيش إنسان يقدر |

آخر صف بيتمنع من الأول لو دوّرت بـ [[getByRole]]: مش بتلاقي المستخبي.

### [[fireEvent]] و [[createEvent]] بالتفصيل

| الكتابة | لإيه |
|---|---|
| [[fireEvent(el, new MouseEvent('click', { bubbles: true }))]] | الشكل الأصلي. من غير [[bubbles]] الـ [[onClick]] مش بتشتغل |
| [[fireEvent.change(input, { target: { value } })]] | [[target]] بيتحط على العنصر نفسه. التاريخ [['2027-03-14']]، وأي شكل تاني بيسيبها فاضية |
| [[fireEvent.change(input, { target: { files: [file] } })]] | ملف اتختار في خانة [[type="file"]]، كأن حد فتح الجهاز واختاره |
| [[fireEvent.drop(el, { dataTransfer: { files: [file] } })]] | ملف اتسحب من الجهاز واترمى على العنصر |
| [[fireEvent.keyDown(el, { key: 'Enter', code: 'Enter' })]] | دوسة Enter على العنصر، لو بتسمع لـ [[onKeyDown]] |
| [[const e = createEvent.click(el)]] وبعدها [[fireEvent(el, e)]] | لما تحتاج الـ event في إيدك، زي [[e.defaultPrevented]] |

### قبل [[fireEvent.focus]]: [[el.focus()]]

[[fireEvent.focus]] نادت [[onFocus]] على [[<div>]] عمره ما بياخد focus. [[el.focus()]] منادتهاش، زي المتصفح. ولمفتاح من الكيبورد: [[el.focus()]] الأول، وبعدها [[fireEvent.keyDown(document.activeElement, …)]].

### إرسال فورم في jsdom

[[Not implemented: HTMLFormElement's requestSubmit() method]] معناها فورم اتبعت ومحدش نادى [[e.preventDefault()]]. الـ [[onSubmit]] اشتغلت، و jsdom وقف عند الانتقال لصفحة تانية لأنه مبيعملوش. والاختبار بيفضل أخضر، وفي المتصفح الصفحة بتتحمّل من الأول. اللي بيمسكها:

~~~tsx
expect(fireEvent.submit(screen.getByLabelText('الاسم'))).toBe(false)
~~~

[[fireEvent]] بترجّع [[false]] لو حد نادى [[preventDefault]] على الـ event.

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
                  { say: R`المواعيد مش في الصفحة أول ما تفتح، ومفيش غير زرار اسمه «اعرض المواعيد»`, run: R`const nm = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || n.hidden ? '' : n.getAttribute('aria-label') || (n.tagName === 'INPUT' ? n.value : '') || [...n.childNodes].map(nm).join(''); const named = n => $$('button, [role="button"], input[type="button"]').find(b => nm(b).replace(/\s+/g, ' ').trim() === n); return !text().includes('3 العصر') && !!named('اعرض المواعيد') && !named('اخفي المواعيد')` },
                  { say: R`دوسة بتعرض كل المواعيد اللي في [[slots]]، أي [[slots]]`, run: R`const nm = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || n.hidden ? '' : n.getAttribute('aria-label') || (n.tagName === 'INPUT' ? n.value : '') || [...n.childNodes].map(nm).join(''); const named = n => $$('button, [role="button"], input[type="button"]').find(b => nm(b).replace(/\s+/g, ' ').trim() === n); const d = await render('DaySlots', { slots: ['7 بالليل', '9 بالليل'] }); const b = d.querySelector('button, [role="button"], input[type="button"]'); if (!b) return false; await click(b); return d.textContent.includes('7 بالليل') && d.textContent.includes('9 بالليل')` },
                  { say: R`بعدها اسمه بقى «اخفي المواعيد»، ودوسة عليه بتشيلهم وبترجّع الاسم`, run: R`const nm = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || n.hidden ? '' : n.getAttribute('aria-label') || (n.tagName === 'INPUT' ? n.value : '') || [...n.childNodes].map(nm).join(''); const named = n => $$('button, [role="button"], input[type="button"]').find(b => nm(b).replace(/\s+/g, ' ').trim() === n); if (!named('اعرض المواعيد')) return false; await click(named('اعرض المواعيد')); if (!named('اخفي المواعيد')) return false; await click(named('اخفي المواعيد')); return !text().includes('3 العصر') && !!named('اعرض المواعيد')` },
                  { say: R`الكيبورد بيوصل للزرار، و Enter بيدوسه، والمسافة كمان`, run: R`const nm = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || n.hidden ? '' : n.getAttribute('aria-label') || (n.tagName === 'INPUT' ? n.value : '') || [...n.childNodes].map(nm).join(''); const named = n => $$('button, [role="button"], input[type="button"]').find(b => nm(b).replace(/\s+/g, ' ').trim() === n); const b = named('اعرض المواعيد'); if (!b || b.tabIndex < 0) return false; const hit = (b, k) => b.tagName === 'INPUT' ? click(b) : press(b, k); await hit(b, 'Enter'); const opened = text().includes('3 العصر'); const c = named('اخفي المواعيد'); if (!c) return false; await hit(c, ' '); return opened && !text().includes('3 العصر')` }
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
      <button onClick={() => setIsOpen(!isOpen)}><span aria-hidden="true">▾</span> {isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'}</button>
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
      <input type="button" onClick={() => setIsOpen(!isOpen)} value={isOpen ? 'اخفي المواعيد' : 'اعرض المواعيد'} />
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
| د | [[setFree(free + 1)]] | [[setFree(free)]] |
| هـ | [[setFree(free + 1)]] | [[setFree(seats)]] |`,
              done: R`أخضر على السليم، وأحمر على الخمسة. لو واحدة فضلت خضرا، اختبارك فيه خُرم.`,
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
  await user.click(screen.getByRole('button', { name: 'احجز مكان' }))

  await user.click(giveBack)
  expect(screen.getByText('فاضل 1')).toBeInTheDocument()

  await user.click(giveBack)
  expect(screen.getByText('فاضل 2')).toBeInTheDocument()
  expect(giveBack).toBeDisabled()
})
~~~

~~~text اتشغّل على كل نسخة
السليم  3 passed
أ       1 failed   بيعد لحد آخر مكان، وبعدها «اتملى» والحجز مقفول
ب       2 failed   نفس الاختبار عند «فاضل 1»، واختبار الرجوع
ج       1 failed   الرجوع بيزوّد، وبيقف عند العدد الأصلي
د       1 failed   نفس الاختبار، عند أول «فاضل 1»
هـ      1 failed   نفس الاختبار، ونفس السطر: رجع لـ 2 مرة واحدة
~~~

**الغلطة الشائعة:** حصلت معانا. كتبنا اختبار «اتملى» بـ [[seats={1}]] «عشان أسرع»: دوسة واحدة واتملى. كسرة **ب** عدّت من تحته خضرا، لأن العدد عمره ما وقف على 1. الأرقام الصغيرة قوي بتخبّي أغلاط الحدود: ابدأ من 2، وبص على الشاشة قبل الحد وبعده. ونفس الفخ في الرجوع: احجز مرة ورجّع مرة، و«رجّع مكان» و«ارجع للأول» شكلهم واحد. عشان كده حجزنا اتنين قبل ما نرجّع.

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
  await user.click(screen.getByRole('button', { name: 'زوّد' }))
  await user.click(screen.getByRole('button', { name: 'نقّص' }))

  expect(onPick.mock.calls).toEqual([[2], [3], [2]])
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
expected [ [ 1 ], [ 2 ], [ 3 ] ] to deeply equal [ [ 2 ], [ 3 ], [ 2 ] ]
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

للكلام اللي مش زرار ولا خانة: [[getByText('قدّامك 4')]]. بتقارن نص العنصر كله، بالتشكيل: [['قدامك 4']] من غير شدّة ملقتوش. وكلام جزء منه جوه [[<strong>]] مش نص واحد، فمش هتلاقيه كله. ساعتها امسك العنصر بالـ role، واسأل عن كلامه: [[expect(screen.getByRole('paragraph')).toHaveTextContent('قدّامك 4')]] بتجمّع الحتت.

### [[getByDisplayValue]]

بالقيمة المكتوبة دلوقتي في الخانة: [[getByDisplayValue('منى')]]. مفيدة لفورم تعديل بيفتح مليان. وفي [[<select>]] بتقارن الكلام الباين في الاختيار، مش الـ [[value]].

### [[getByAltText]]

[[getByAltText('د. سلمى')]] للصور، ولأي عنصر بياخد [[alt]] زي [[<area>]] و [[<input type="image">]]. و [[getByRole('img', { name })]] بتلاقيها كمان.

### [[getByTitle]]

[[getByTitle('امسح')]] للـ [[title]]، و [[<title>]] جوه SVG. الـ [[title]] مش باين غير لما الماوس يقف عليه، وقارئات الشاشة مش كلها بتقراه، فهي تحت.

### [[getByTestId]]

[[<div data-testid="chart">]] و [[getByTestId('chart')]]. محدش بيشوفها ولا بيسمعها. لحاجة مالهاش نوع ولا كلام، زي [[<canvas>]].

---

## ٤. نفس الزرار بـ ٥ طرق: مين يقع؟

جرّبها بإيدك. الزرار اسمه هو كلامه، من غير [[aria-label]]:

~~~tsx src/CancelRow.tsx
export default function CancelRow({ onCancel }: { onCancel: () => void }) {
  return (
    <p>
      <button>اطبع</button>
      <button className="danger" data-testid="cancel" onClick={onCancel}>
        الغي حجز عمر
      </button>
    </p>
  )
}
~~~

واختبار واحد بيتشغّل ٥ مرات. [[it.each]] بيعمل اختبار لكل صف في [[ways]]، و [[%s]] في الاسم بتاخد أول حاجة في الصف:

~~~tsx src/CancelRow.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import CancelRow from './CancelRow'

const ways: [string, (page: HTMLElement) => Element | null][] = [
  ['getByRole', () => screen.getByRole('button', { name: 'الغي حجز عمر' })],
  ['getByText', () => screen.getByText('الغي حجز عمر')],
  ['getByTestId', () => screen.getByTestId('cancel')],
  ['.danger', (page) => page.querySelector('.danger')],
  ['تاني زرار', (page) => page.querySelectorAll('button')[1]],
]

it.each(ways)('%s', async (_, find) => {
  const user = userEvent.setup()
  const onCancel = vi.fn()
  const { container } = render(<CancelRow onCancel={onCancel} />)

  await user.click(find(container)!)

  expect(onCancel).toHaveBeenCalledTimes(1)
})
~~~

الخمسة خضر. دلوقتي عدّل الـ component ٤ مرات، كل واحدة لوحدها، ورجّعها: الـ class بقى [[warn]]، وزرار «عدّل» دخل قبله، والكلام بقى «شيل»، والزرار بقى [[<div>]]. توقّع كل خانة قبل ما تشغّل:

| الطريقة | الـ class اتغيّر | زرار دخل قبله | الكلام بقى «شيل» | بقى [[<div onClick>]] |
|---|---|---|---|---|
| [[getByRole('button', { name })]] | ✓ | ✓ | × | × |
| [[getByText]] | ✓ | ✓ | × | ✓ |
| [[getByTestId]] | ✓ | ✓ | ✓ | ✓ |
| [[querySelector('.danger')]] | × | ✓ | ✓ | ✓ |
| [[querySelectorAll('button')]] والتاني فيهم | ✓ | × | ✓ | × |

أول عمودين الصفحة فيهم سليمة. فاللي وقع هناك وقع من غير سبب، وده آخر اتنين. والعمود التالت المستخدم شاف كلمة جديدة، فطبيعي الاختبار يسألك «ده مقصود؟». (لو على الزرار [[aria-label]]، [[getByRole]] كانت هتفضل خضرا، لأن الاسم جاي منه مش من الكلام. لما تغيّر واحد، غيّر التاني معاه.)

والعمود الأخير هو المهم: الـ [[<div>]] الكيبورد مش بيوصله. [[getByRole]] بس مسكت العيب لأنها سألت عن **زرار**. وآخر واحدة وقعت بالصدفة: عدد الزراير قل.

---

## ٥. [[getBy]] و [[queryBy]] و [[findBy]]

زرار الرد بتاعه بييجي بعد ١٠٠ ms:

~~~tsx src/CheckTurn.tsx
import { useState } from 'react'

export default function CheckTurn() {
  const [answer, setAnswer] = useState('')

  return (
    <section>
      <button onClick={() => setTimeout(() => setAnswer('قدّامك 4'), 100)}>قدامي كام؟</button>
      <p>{answer}</p>
    </section>
  )
}
~~~

دوسنا، وسألنا بالتلاتة عن حاجة موجودة، وحاجة مش موجودة، والرد اللي لسه جاي:

| | موجود | مش موجود | جاي بعد ١٠٠ ms |
|---|---|---|---|
| [[getByText]] | العنصر | بترمي فورًا | بترمي فورًا |
| [[queryByText]] | العنصر | [[null]] | [[null]] |
| [[await findByText]] | العنصر | بترمي بعد ثانية | العنصر، بعد حوالي ١٠٠ ms |

- **[[getBy]]** للي لازم يبقى موجود دلوقتي. لما بتقع بتطبع الصفحة.
- **[[queryBy]]** لـ «مش موجود» بس: [[expect(screen.queryByText('غلط')).not.toBeInTheDocument()]]. بـ [[getBy]] السطر ده بيرمي قبل ما يوصل لـ [[expect]].
- **[[findBy]]** للي جاي. بترجّع Promise، فقدامها [[await]].

~~~tsx src/CheckTurn.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import CheckTurn from './CheckTurn'

it('الرد بيوصل بعد شوية', async () => {
  const user = userEvent.setup()
  render(<CheckTurn />)

  await user.click(screen.getByRole('button', { name: 'قدامي كام؟' }))

  expect(screen.queryByText('قدّامك 4')).not.toBeInTheDocument()
  expect(await screen.findByText('قدّامك 4')).toBeInTheDocument()
})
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

ولـ [[<p>قدّامك <strong>4</strong></p>]] المتقسّم: [[(_, el) => el?.tagName === 'P' && el.textContent === 'قدّامك 4']].

النص والـ regex والدالة شغالين في كل الـ queries، وفي [[name]] بتاعة [[getByRole]]. أما [[exact: false]] و [[normalizer]] فمش لـ [[getByRole]]: لجزء من الاسم اكتب [[{ name: /الغي/ }]].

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

والـ role بيتقارن بالحرف: [[<input type="checkbox" role="switch">]] مش هتلاقيه بـ [['checkbox']]، بـ [['switch']] بس.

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
                  { say: R`كل فورم في الصفحة كلمه مربوطة بخاناته هو، حتى لو فورمين ليهم نفس العنوان`, run: R`const lab = i => [...(i.labels || [])].map(l => l.textContent).join(' ').replace(/\s+/g, ' ').trim(); const forms = $$('form'); const field = (f, n) => f && [...f.querySelectorAll('input, textarea')].find(i => lab(i) === n); const d = await render('VisitForm', { title: 'حجز ليك' }); const all = [...forms, d.querySelector('form') || d]; return all.length === 3 && all.every(f => ['الاسم', 'الموبايل', 'ملاحظات', 'كشف مستعجل'].every(n => { const i = field(f, n); return !!i && f.contains(i.labels[0]) }))` }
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
                  { why: "العنوان مكان useId: شغال لحد ما فورمين يبقى ليهم نفس العنوان", code: R`import VisitForm from './VisitForm'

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
  const id = title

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
- [[aria-label="الاسم"]] وسيبان الـ [[<label>]] لوحده: الاختبار أخضر برضه. واللي بيدوس على الكلمة مش بيحصله حاجة.
- [[const id = title]]: شغالة هنا لأن العنوانين مختلفين. فورمين بنفس العنوان، ورجعنا لأول غلطة.` },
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
                  { say: R`الشكل زي ما هو: ✕ باينة في كل زرار، والسطر مفيهوش كلمة «امسح»`, run: R`const shown = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.hidden || (n.offsetWidth <= 1 && n.offsetHeight <= 1) ? '' : [...n.childNodes].map(shown).join(''); return $$('button').length === 3 && $$('button').every(b => shown(b).includes('✕')) && !$$('li').map(shown).join('').includes('امسح')` }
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
          <button onClick={() => onRemove(name)}><span aria-hidden="true">✕</span><span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}>امسح {name}</span></button>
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

**الغلطة الشائعة:** [[title]]. بيبقى اسم لو العنصر فاضي. الزرار ده جواه ✕، فـ [[getByRole]] لسه شايفاه اسمه «✕»، و [[title]] وصف زيادة.

وفيه طريقة تانية سليمة: [[<span aria-hidden="true">✕</span>]] وجنبها «امسح منى» في [[<span>]] مخفي عن العين بس (الـ class المشهورة [[sr-only]] من كورس الـ CSS). الاسم واحد في الاتنين.` },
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
          pre: [{ to: "react/controlled input", why: R`[[value]] و [[onChange]]` }, { to: "react/derived state", why: R`خزّن الأصل واحسب الباقي` }, { to: "react/Vitest + Testing Library", why: R`[[user.type]] و [[fireEvent]]` }],
          learn: R`تعمل خانة قايمة بتتكتب فيها براحتك وتتحفظ نضيفة، وتعرف ليه المؤشر بينط لآخر الخانة، وتكتب الاختبار اللي بيمسك الاتنين.`,
          out: R`اختبارين على نفس الخانة: واحد أخضر وبيكدب، وواحد أحمر وبيطبع [[2eggsmilk]]. وبعد التصليح الاتنين خضر.`,
          desc: R`فورم وصفات فيه خانة المكوّنات: «كل مكوّن في سطر». الاختبار أخضر من أول يوم. وأول واحد جرّب يضيف وصفة كتب [[2 eggs]] وداس Enter وكتب [[milk]]، وطلعله [[2eggsmilk]]. مفيش خطأ في الـ Console. هنا هتعرف ليه الخانة بتمسح اللي بتكتبه، وتصلّحها، وتصلّح الاختبار اللي عدّاها.`,
          example: R`<textarea
  value={text}
  onChange={(e) => setText(e.target.value)}
/>
<p>عدد المكوّنات: {cleanLines(text).length}</p>`,
          lines: [
            R`خانة بكذا سطر. في React النص بييجي في [[value]]، مش بين الوسمين زي HTML.`,
            R`اللي في الخانة هو اللي في الـ state بالحرف.`,
            R`خزّن اللي اتكتب زي ما هو. من غير [[trim]] ومن غير تقسيم.`,
            R`في JSX الـ textarea بتتقفل كده.`,
            R`القايمة النضيفة بتتحسب من النص مع كل رسمة، ومش متخزنة.`
          ],
          try: R`في صندوق المشكلة، خلّي [[onChange]] كده: [[onChange={(e) => setLines(e.target.value.split('\n'))}]]. اكتب المكوّنين. الخانة بقت سليمة؟ دوس «احفظ» وبص على اللي وصل.`,
          sol: R`الخانة سليمة: [[split]] و [[join]] بيرجّعوا نفس النص بالحرف. بس اللي اتحفظ فيه السطر الفاضي والمسافات، لأن محدش نضّف. فالتنضيف لازم يحصل، بس وقت الحفظ. وده قسم «الحل».`,
          flag: "script",
          deep: {
            why: R`خانة controlled قيمتها بترجع من الـ state مع كل حرف. فأي تنضيف في [[onChange]] مش بيحصل بعد الكتابة، بيحصل **في نصها**.`,
            how: R`React بعد كل [[onChange]] بتقارن الـ [[value]] الجديدة باللي مكتوب في الخانة. لو زي بعض مبتلمسهاش، والمؤشر بيفضل مكانه. ولو مختلفين بتكتب القيمة من جديد فوق اللي كتبته، والمتصفح بينقل المؤشر لآخرها لأن النص كله اتبدّل. والاتنين بيحصلوا قبل ما تلحق تكتب الحرف اللي بعده.`,
            when: R`قايمة سطر بسطر، تاجات بفاصلة، رقم تليفون، مبلغ بفواصل، كود بحروف كبيرة. أي خانة [[onChange]] بتاعتها بتعمل حاجة غير التخزين.`,
            mistakes: R`تختبر بـ [[fireEvent.change]] بس (قسم ١). وتخزّن النص والقايمة الاتنين (قسم «الحل»). وتنسى التنضيف خالص، فيتحفظ سطر فاضي.`
          },
          teach: R`## المشكلة: اكتب مكوّنين

اكتب [[2 eggs]]، ودوس Enter، واكتب [[milk]]:

~~~react 210 اكتب مكوّنين App.tsx
import IngredientsField from './IngredientsField'

export default function App() {
  return <IngredientsField onSave={(lines) => console.log('اتحفظ', lines)} />
}
//// IngredientsField.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanLines } from './lines'

type IngredientsFieldProps = { onSave: (lines: string[]) => void }

export default function IngredientsField({ onSave }: IngredientsFieldProps) {
  const [lines, setLines] = useState<string[]>([])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(lines)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المكوّنات
        <textarea rows={4} value={lines.join('\n')} onChange={(e) => setLines(cleanLines(e.target.value))} />
      </label>
      <button>احفظ</button>
    </form>
  )
}
//// lines.ts
// نص بسطور ← قايمة نضيفة: من غير مسافات في الأطراف ولا سطور فاضية
export function cleanLines(text: string) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}
~~~

طلع [[2eggsmilk]]. المسافة والـ Enter بيتمسحوا وانت بتدوسهم.

---

## ١. اختبارين، وواحد فيهم بيكدب

حط الملفين في [[react-lab]]، وجنبهم الاختبار:

~~~tsx src/IngredientsField.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import IngredientsField from './IngredientsField'

it('القيمة كلها مرة واحدة', () => {
  render(<IngredientsField onSave={() => {}} />)
  const box = screen.getByLabelText('المكوّنات')

  fireEvent.change(box, { target: { value: '2 eggs\nmilk' } })

  expect(box).toHaveValue('2 eggs\nmilk')
})

it('حرف حرف', async () => {
  const user = userEvent.setup()
  render(<IngredientsField onSave={() => {}} />)
  const box = screen.getByLabelText('المكوّنات')

  await user.type(box, '2 eggs{Enter}milk')

  expect(box).toHaveValue('2 eggs\nmilk')
})
~~~

~~~text npm test
 ✓ القيمة كلها مرة واحدة 66ms
 × حرف حرف 253ms

Expected the element to have value:
  2 eggs
  milk
Received:
  2eggsmilk
~~~

الأول أخضر، ومحدش يعرف يكتب في الخانة. [[fireEvent.change]] حط النص كله مرة واحدة، زي اللي بيلزق. و [[user.type]] كتب زي إنسان، و [[{Enter}]] جواها يعني دوسة Enter.

---

## التضييق: إيه اللي بيحصل مع كل حرف؟

[[onChange]] بتشتغل بعد **كل** حرف، والنص ساعتها ناقص:

| دست | [[e.target.value]] | بعد [[cleanLines]]، وده اللي بيرجع للخانة |
|---|---|---|
| [[2]] | [[2]] | [[2]] |
| مسافة | [[2␣]] | [[2]]: مسافة في الآخر، فاتشالت |
| [[e]] | [[2e]] | [[2e]] |
| … | | |
| Enter | [[2eggs⏎]] | [[2eggs]]: سطر فاضي، فاتشال |

كل مسافة بتبقى آخر حرف لحظة ما بتتكتب، وكل سطر جديد بيبدأ فاضي. فالتنضيف بيشيلهم دايمًا، وانت مش شايفه بيحصل.

واللصق بيعدّي لأن النص بيوصل كامل. عشان كده الخطأ ده بيستخبى: اللي بيجرّب بيلزق، واللي بيستخدم بيكتب.

---

## الحل

خزّن النص **زي ما اتكتب**، ونضّف وقت ما تحتاج القايمة. غيّر [[IngredientsField.tsx]]:

~~~react 230 اكتب واحفظ App.tsx
import IngredientsField from './IngredientsField'

export default function App() {
  return <IngredientsField onSave={(lines) => console.log('اتحفظ', lines)} />
}
//// IngredientsField.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanLines } from './lines'

type IngredientsFieldProps = { onSave: (lines: string[]) => void }

export default function IngredientsField({ onSave }: IngredientsFieldProps) {
  const [text, setText] = useState('')
  const lines = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(lines)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المكوّنات
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المكوّنات: {lines.length}</p>
      <button>احفظ</button>
    </form>
  )
}
//// lines.ts
// نص بسطور ← قايمة نضيفة: من غير مسافات في الأطراف ولا سطور فاضية
export function cleanLines(text: string) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}
~~~

~~~text npm test
 ✓ القيمة كلها مرة واحدة
 ✓ حرف حرف
~~~

[[lines]] محسوبة من [[text]]، زي درس «derived state»: مصدر واحد، والعدد والحفظ منه.

**حل بيتكتب كتير، وسيبه:** state للنص و state للقايمة، و [[useEffect]] بتزامنهم ([[useEffect]] بتشغّل كود بعد الرسم، ودرسها «useEffect» جاي). مصدرين لنفس الحاجة، وأول زرار «امسح الكل» هيغيّر واحد وينسى التاني.

---

## المؤشر بينط لآخر الخانة

نفس السبب ليه وش تاني. الخانتين دول فيهم [[save10]]. حط المؤشر في **الأول** واكتب [[x]] في كل واحدة، وبص على الـ Console:

~~~react 190 اكتب في الأول App.tsx
import { useState, type ChangeEvent } from 'react'

export default function App() {
  const [now, setNow] = useState('save10')
  const [late, setLate] = useState('save10')

  function log(input: HTMLInputElement) {
    console.log('المؤشر بعد الحرف', input.selectionStart)
    setTimeout(() => console.log('وبعد 200ms', input.selectionStart), 200)
  }

  function writeNow(e: ChangeEvent<HTMLInputElement>) {
    log(e.target)
    setNow(e.target.value)
  }

  function writeLate(e: ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    log(e.target)
    setTimeout(() => setLate(value.toUpperCase()), 100)
  }

  return (
    <main>
      <label>
        على طول <input value={now} onChange={writeNow} />
      </label>
      <label>
        بعد 100ms <input value={late} onChange={writeLate} />
      </label>
    </main>
  )
}
~~~

الأولى: [[1]] وبعدها [[1]]. التانية: [[1]] وبعدها [[7]]، يعني آخر الخانة. واكتب فيها [[hello]] بسرعة: حروف بتضيع.

React بعد كل حرف بتكتب الـ [[value]] في الخانة لو مختلفة عن اللي فيها. وقيمة جديدة معناها إن المتصفح نسي المؤشر كان فين. وده بيحصل في [[<input>]] وفي [[<textarea>]]، من ٣ أبواب:

| الباب | مثال | الحل |
|---|---|---|
| القيمة اتغيّرت وهي راجعة | [[setCode(e.target.value.toUpperCase())]] | خزّن الخام. الشكل بـ [[textTransform: 'uppercase']]، والتحويل وقت الإرسال |
| القيمة رجعت متأخر | [[setTimeout]]، أو [[await]] قبل الـ [[set]] | [[setText(e.target.value)]] فورًا، والشغل المتأخر بعدها |
| الخانة نفسها اتشالت واترسمت تاني | [[key={text}]]، أو component متعرّف جوه component | [[key]] ثابت، والتعريف برّه |

الباب التالت أوضح من اللي قبله: بتكتب حرف واحد، والتركيز بيطلع من الخانة خالص.

عنوان المشكلة دي في وثائق React «caret jumps to the beginning»، يعني لأول الخانة. في Chrome شفناه بينط **للآخر** في البابين الأولانيين.

---

## المنع: ٤ سطور في كل خانة فيها منطق

اكتب في الآخر وفي الأول، ومسافات في الطرفين، واستنى قبل ما تسأل:

~~~tsx
await user.type(box, 'milk ')
await user.type(box, ' 2 ', { initialSelectionStart: 0 })
await new Promise((done) => setTimeout(done, 1000))
expect(box).toHaveValue(' 2 milk ')
~~~

[[initialSelectionStart: 0]] بتبدأ الكتابة من أول الخانة. والمسافات في الأطراف هي أول حاجة أي تنضيف بياكلها. والثانية عشان التعديل اللي بييجي **بعد** الكتابة، زي خانة بتنضّف نفسها لما تقف نص ثانية: من غير الانتظار الاختبار بيخلص قبلها ويطلع أخضر.

كسرنا الخانة ١١ كسرة من الأبواب التلاتة، والسطور دي وقعت عليهم كلهم. حدّها: لو في الخانة انتظار أطول من ثانية، استنى أكتر منه.

---

## الخلاصة

- [[onChange]] بتخزّن [[e.target.value]] زي ما هو، وفورًا.
- التنضيف والتحويل بيتحسبوا بعدها: للعرض، أو وقت الحفظ.
- اختبر الخانة بـ [[user.type]]. لو احتجت تلصق: [[user.click(box)]] وبعدها [[user.paste('…')]].

> اتشغّل على React 19.3.1 و Vitest 5.1.2 و user-event 14.6.15، والمؤشر في Chrome بكيبورد حقيقي.`,
          practice: [
            { lvl: "سريع", t: R`**بتاكل ولا بتنطّ؟** ٥ خانات [[type="text"]]، وكل واحدة بـ [[onChange]] مختلف. لكل واحدة: فيه حرف بيضيع وانت بتكتب من الأول للآخر؟ والمؤشر بينط لو كتبت في النص؟ (من التضييق وقسم المؤشر)

| | الخانة | [[onChange]] بتخزّن |
|---|---|---|
| ١ | كود خصم | [[e.target.value.trim().toUpperCase()]] |
| ٢ | سعر | [[Number(e.target.value)]] |
| ٣ | موبايل | [[e.target.value.replace(/\D/g, '')]] |
| ٤ | ملحوظة | [[e.target.value.slice(0, 20)]] |
| ٥ | الاسم | [[e.target.value]] |`,
              done: R`٥ سطور، وكل «بتاكل» جنبها مثال: كتبت كذا، طلع كذا.`,
              sol: R`| | بتاكل؟ | بتنط؟ |
|---|---|---|
| ١ | المسافة بس، والكود مفيهوش مسافات | أيوه: [[save10]] وفي أوله [[xyz]] طلعت [[XSAVE10YZ]] |
| ٢ | أيوه: [[12.5]] بتبقى [[125]]. لحظة النقطة [[Number('12.')]] هي 12 | الحروف بتقلب الخانة كلها [[NaN]] |
| ٣ | اللي مش رقم، ومعاه الأرقام العربي كلها: [[٠١٠٠]] مبيظهرش منها حاجة. حوّلها للإنجليزي الأول، أو خزّن الخام | لو كتبت حرف في النص: اترفض، والمؤشر راح للآخر |
| ٤ | اللي بعد ٢٠ | لو الخانة مليانة وكتبت في الأول: آخر حرف اتشال، والمؤشر راح للآخر |
| ٥ | لأ | لأ |

فالسؤال مش «ممنوع تلمس القيمة؟». السؤال: **فيه نص ناقص وصحيح، والتحويل ده بيمسحه؟** «12.» ناقص وصحيح. «2 » في اسم من كلمتين كذلك. والمسافة في كود خصم لأ.

**الغلطة الشائعة:** تقول رقم ٣ سليمة خالص. اللي بيصلّح رقم في النص وغلط في حرف، بيكمّل كتابة في آخر الرقم من غير ما ياخد باله. لو التنبيه يكفي، خزّن الخام واكتب جنبه «أرقام بس».` },
            { lvl: "تطبيق", t: R`**خانة متتكسرش:** أسامي المرافقين، اسم في كل سطر. دلوقتي محدش يعرف يكتب «منى علي» ولا ينزل سطر. صلّح [[CompanionsField.tsx]]: الكتابة براحتك، والعدد من الأسامي النضيفة، و [[onSave]] بيوصلها قايمة من غير مسافات في الأطراف ولا سطور فاضية، و«امسح الكل» بيفضّي الخانة والعدد. (من قسم «الحل» وقسم المؤشر)`,
              done: R`الشروط كلها ✓. وجرّب بإيدك: اكتب اسمين، وارجع لأول سطر وزوّد كلمة في نصه.`,
              work: { react: true, h: 230, file: "App.tsx",
                start: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [names, setNames] = useState<string[]>([])
  const [count, setCount] = useState(0)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea
          rows={4}
          value={names.join('\n')}
          onChange={(e) => {
            setNames(cleanLines(e.target.value))
            setCount(cleanLines(e.target.value).length)
          }}
        />
      </label>
      <p>عدد المرافقين: {count}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setNames([])}>
        امسح الكل
      </button>
    </form>
  )
}`,
                checks: [
                  { say: R`كتبت أسامي وسطر فاضي ومسافات حرف حرف: كل اللي اتكتب فضل زي ما هو، وبعد ثانية كمان`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const b = $('textarea'); if (!b) return false; await type1(b, ' منى علي\n\nعمر '); await wait(1200); return $('textarea').value === ' منى علي\n\nعمر '` },
                  { say: R`رجعت لأول الخانة وكتبت «د. »: اتكتبت في الأول، والمؤشر فضل مكانه`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; let b = $('textarea'); if (!b) return false; await type1(b, 'منى'); b = $('textarea'); await type1(b, 'د. ', 0); await wait(150); b = $('textarea'); return b.value === 'د. منى' && b.selectionStart === 3` },
                  { say: R`العدد على الشاشة من الأسامي بس: السطور الفاضية متتعدّش`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const n = () => (text().match(/عدد المرافقين:\s*(\d+)/) || [])[1]; const b = $('textarea'); if (!b) return false; await type1(b, 'منى\n\n  \nعمر\n'); await wait(150); return n() === '2'` },
                  { say: R`«احفظ» بيوصل [[onSave]] القايمة نضيفة، والصفحة مبتتحمّلش من الأول`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const got = []; const d = await render('CompanionsField', { onSave: l => got.push(l) }); const b = d.querySelector('textarea'); if (!b) return false; await type1(b, ' منى علي \n\nعمر \n'); await wait(150); await submit(d.querySelector('form')); return !logs().some(l => l.includes('preventDefault')) && JSON.stringify(got) === JSON.stringify([['منى علي', 'عمر']])` },
                  { say: R`«امسح الكل»: الخانة فاضية والعدد 0 ومفيش حاجة اتحفظت، وتقدر تكتب تاني`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const n = () => (text().match(/عدد المرافقين:\s*(\d+)/) || [])[1]; const b = $('textarea'); const x = $$('button').find(b => b.textContent.includes('امسح')); if (!b || !x) return false; await type1(b, 'منى'); await wait(150); await click(x); await wait(150); const empty = $('textarea').value === '' && n() === '0' && !logs().some(l => l.includes('اتحفظ')); await type1($('textarea'), 'عمر'); await wait(150); return empty && $('textarea').value === 'عمر' && n() === '1'` }
                ],
                bad: [
                  { why: "تنضيف أخف في onChange: trim لوحدها لسه بتاكل المسافة والسطر", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value.trim())} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` },
                  { why: "تقسيم بس والحفظ من غير تنضيف: السطر الفاضي اتعدّ واتحفظ", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = text.split('\n')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` },
                  { why: "العدد state لوحده: «امسح الكل» نسيه", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)
  const [count, setCount] = useState(0)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => { setText(e.target.value); setCount(cleanLines(e.target.value).length) }} />
      </label>
      <p>عدد المرافقين: {count}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` },
                  { why: "التنضيف بعد انتظار: الكتابة بترجع نضيفة والمؤشر بينط", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => { const value = e.target.value; setText(value); setTimeout(() => setText(cleanLines(value).join('\n')), 100) }} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` },
                  { why: "التنضيف لما يقف نص ثانية: السطر الجديد بيختفي وهو بيفكّر", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useEffect, useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  useEffect(() => {
    const timer = setTimeout(() => setText(cleanLines(text).join('\n')), 500)
    return () => clearTimeout(timer)
  }, [text])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` },
                  { why: "«امسح الكل» من غير type=\"button\": بيبعت الفورم وهو بيفضّي", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` },
                  { why: "key بتتغير مع كل حرف: الخانة بتتشال وتترسم", code: R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea key={text} rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}` }
                ],
                also: [R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [lines, setLines] = useState<string[]>([''])
  const names = lines.map((line) => line.trim()).filter((line) => line !== '')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={lines.join('\n')} onChange={(e) => setLines(e.target.value.split('\n'))} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setLines([''])}>
        امسح الكل
      </button>
    </form>
  )
}`,
                  R`import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(cleanLines(text))
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => { setText('') }}>
        امسح الكل
      </button>
    </form>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.tsx
import CompanionsField from './CompanionsField'

export default function App() {
  return <CompanionsField onSave={(names) => console.log('اتحفظ', names)} />
}
//// CompanionsField.tsx
import { useState, type SubmitEvent } from 'react'

const cleanLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

export default function CompanionsField({ onSave }: { onSave: (names: string[]) => void }) {
  const [text, setText] = useState('')
  const names = cleanLines(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(names)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        المرافقين
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>عدد المرافقين: {names.length}</p>
      <button>احفظ</button>
      <button type="button" onClick={() => setText('')}>
        امسح الكل
      </button>
    </form>
  )
}
~~~

state واحدة، هي النص اللي اتكتب. و [[names]] بتتحسب منه، والعدد والحفظ من [[names]]. فـ«امسح الكل» سطر واحد، ومفيش حاجة تتنسى.

في البداية كان فيه عيب تاني غير التنضيف: [[count]] state لوحدها، و«امسح الكل» بيفضّي القايمة وينسى العدد.

**الغلطات الشائعة:**

- [[trim()]] لوحدها في [[onChange]]: أخف، وبتاكل نفس الحرفين.
- تنضّف بـ [[setTimeout]] «لما يخلّص كتابة»: بيقف ثانية يفكّر، فالسطر الجديد بيختفي والمؤشر بينط.
- تلمّ السطور الفاضية في [[onChange]] بـ [[replace(/\n+/g, '\n')]]: تاني Enter بيتاكل، والمؤشر بينط.
- عايز الخانة نفسها تبقى نضيفة؟ في [[onBlur]]، لما يخرج منها. التحويل هناك مش بيقطع كتابة حد.` },
            { lvl: "تطبيق", t: R`**خانة تاجات:** اكتب [[TagsField.tsx]]: خانة اسمها «التاجات»، والفاصلة ممكن تبقى عربي [[،]] أو إنجليزي [[,]]. كل تاج بيظهر تحتها في [[<li>]] وانت بتكتب، من غير فاضي ولا مكرر. و«احفظ» بيبعت القايمة لـ [[onSave]]. (من قسم «الحل»)`,
              done: R`الشروط كلها ✓. واكتب «سفر، أكل، سفر، »: تاجين بس.`,
              work: { react: true, h: 200, file: "App.tsx",
                start: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  return (
    <form>
      <label>
        التاجات <input />
      </label>
      <ul></ul>
      <button>احفظ</button>
    </form>
  )
}`,
                checks: [
                  { say: R`حرف حرف: أول تاج ظهر من قبل أي فاصلة، واللي في الخانة فضل زي ما اتكتب بمسافاته، وبعد ثانية كمان`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const b = $('input'); if (!b) return false; await type1(b, ' سفر'); if ($$('li').length !== 1) return false; await type1(b, '،  أكل بيت، '); await wait(1200); return $('input').value === ' سفر،  أكل بيت، ' && $$('li').length === 2` },
                  { say: R`كل تاج في [[<li>]]، بالفاصلتين العربي والإنجليزي`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const b = $('input'); if (!b) return false; await type1(b, 'سفر، أكل بيت,تصوير'); return JSON.stringify($$('li').map(l => l.textContent.trim())) === JSON.stringify(['سفر', 'أكل بيت', 'تصوير'])` },
                  { say: R`مفيش تاج فاضي ولا مكرر`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const b = $('input'); if (!b) return false; await type1(b, 'سفر، ,أكل ,  سفر،، '); return JSON.stringify($$('li').map(l => l.textContent.trim())) === JSON.stringify(['سفر', 'أكل'])` },
                  { say: R`«احفظ» بيوصل [[onSave]] نفس القايمة مرة واحدة، والصفحة مبتتحمّلش من الأول`, run: R`const type1 = async (b, s, at) => { b.focus(); for (const c of s) { const p = at === undefined ? b.value.length : at; const v = b.value.slice(0, p) + c + b.value.slice(p); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), 'value').set.call(b, v); b.setSelectionRange(p + 1, p + 1); b.dispatchEvent(new InputEvent('input', { bubbles: true, data: c })); await wait(15); if (at !== undefined) at = b.selectionStart } }; const got = []; const d = await render('TagsField', { onSave: l => got.push(l) }); const b = d.querySelector('input'); if (!b) return false; await type1(b, ' سفر ، أكل,سفر,'); await submit(d.querySelector('form')); return !logs().some(l => l.includes('preventDefault')) && JSON.stringify(got) === JSON.stringify([['سفر', 'أكل']])` }
                ],
                bad: [
                  { why: "الـ state هي القايمة، والخانة join: الفاصلة بتتمسح وانت بتكتبها", code: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/).map((part) => part.trim())
  return [...new Set(parts.filter(Boolean))]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [tags, setTags] = useState<string[]>([])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={tags.join('، ')} onChange={(e) => setTags(toTags(e.target.value))} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}` },
                  { why: "الفاصلة الإنجليزي بس", code: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(',').map((part) => part.trim())
  return [...new Set(parts.filter(Boolean))]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}` },
                  { why: "من غير Set: تاج مكرر، و React بتشتكي من الـ key", code: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/).map((part) => part.trim())
  return parts.filter(Boolean)
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}` },
                  { why: "من غير filter: الفاصلة في الآخر بتعمل تاج فاضي", code: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/).map((part) => part.trim())
  return [...new Set(parts)]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}` },
                  { why: "من غير trim: « أكل» غير «أكل»", code: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/)
  return [...new Set(parts.filter(Boolean))]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}` },
                  { why: "من غير preventDefault: الصفحة بتتحمّل من الأول والتاجات بتضيع", code: R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/).map((part) => part.trim())
  return [...new Set(parts.filter(Boolean))]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}` }
                ],
                also: [R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const tags: string[] = []
  for (const part of text.replaceAll('،', ',').split(',')) {
    const tag = part.trim()
    if (tag && !tags.includes(tag)) tags.push(tag)
  }
  return tags
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}`,
                  R`import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/).map((part) => part.trim())
  return [...new Set(parts.filter(Boolean))]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}><span>{tag}</span></li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.tsx
import TagsField from './TagsField'

export default function App() {
  return <TagsField onSave={(tags) => console.log('اتحفظ', tags)} />
}
//// TagsField.tsx
import { useState, type SubmitEvent } from 'react'

function toTags(text: string) {
  const parts = text.split(/[,،]/).map((part) => part.trim())
  return [...new Set(parts.filter(Boolean))]
}

export default function TagsField({ onSave }: { onSave: (tags: string[]) => void }) {
  const [text, setText] = useState('')
  const tags = toTags(text)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(tags)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        التاجات <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button>احفظ</button>
    </form>
  )
}
~~~

الـ state هي النص، والتاجات بتتحسب منه مع كل رسمة. و [[/[,،]/]] معناها أي واحدة من الفاصلتين، و [[new Set]] بيشيل المكرر، فالـ [[key]] مبتتكررش.

| اللي اتكتب | التاجات |
|---|---|
| [[سفر، أكل]] | سفر، وأكل |
| [[سفر، ]] | سفر بس |
| [[سفر,سفر ، أكل,,]] | سفر، وأكل |

**الغلطة الشائعة:** state للتاجات، و [[value={tags.join('، ')}]]. الفاصلة لحظة ما بتتكتب بعدها فاضي، فبتتشال، ومحدش يوصل للتاج التاني أبدًا. وتنسى [[e.preventDefault()]]: «احفظ» بيحمّل الصفحة من الأول، واللي اتكتب راح.` },
            { lvl: "تطبيق", t: R`**اكتب الاختبار اللي كان ناقص:** ٤ اختبارات لخانة كود الخصم دي: الكتابة في الأول بتفضل في الأول، والكود بيوصل نضيف وبحروف كبيرة، ومسافات بس مش بتبعت حاجة، والإرسال مبيحمّلش الصفحة. للأخير: [[fireEvent.submit(box)]] بترجّع [[false]] لما حد ينادي [[e.preventDefault()]]. (من قسم المنع)

~~~tsx src/CouponField.tsx
import { useState, type SubmitEvent } from 'react'

type CouponFieldProps = { onApply: (code: string) => void }

export default function CouponField({ onApply }: CouponFieldProps) {
  const [text, setText] = useState('')

  function apply(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const code = text.trim().toUpperCase()
    if (code) onApply(code)
  }

  return (
    <form onSubmit={apply}>
      <label>
        كود الخصم <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <button>طبّق</button>
    </form>
  )
}
~~~

واكسره بالدور، ورجّعه بعد كل مرة:

| | غيّر | لـ |
|---|---|---|
| أ | [[setText(e.target.value)]] | [[setText(e.target.value.toUpperCase())]] |
| ب | [[text.trim().toUpperCase()]] | [[text.toUpperCase()]] |
| ج | [[setText(e.target.value)]] | تخزين القيمة في متغير، و [[setTimeout(() => setText(value), 50)]] |
| د | [[if (code) onApply(code)]] | [[onApply(code)]] |
| هـ | [[setText(e.target.value)]] | تخزين الخام فورًا، وبعد 100ms النص بحروف كبيرة |
| و | [[e.preventDefault()]] | امسحها |`,
              done: R`[[Tests  4 passed (4)]] على السليم، وكل كسرة بتوقّع اختبار على الأقل.`,
              sol: R`~~~tsx src/CouponField.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import CouponField from './CouponField'

it('الكتابة في الأول بتفضل في الأول', async () => {
  const user = userEvent.setup()
  render(<CouponField onApply={() => {}} />)
  const box = screen.getByLabelText('كود الخصم')

  await user.type(box, 'save10 ')
  await user.type(box, ' xyz', { initialSelectionStart: 0 })
  await new Promise((done) => setTimeout(done, 1000))

  expect(box).toHaveValue(' xyzsave10 ')
})

it('الكود بيوصل من غير مسافات وبحروف كبيرة', async () => {
  const user = userEvent.setup()
  const onApply = vi.fn()
  render(<CouponField onApply={onApply} />)

  await user.type(screen.getByLabelText('كود الخصم'), ' save10 ')
  await user.click(screen.getByRole('button', { name: 'طبّق' }))

  expect(onApply.mock.calls).toEqual([['SAVE10']])
})

it('خانة فيها مسافات بس: مفيش كود بيتبعت', async () => {
  const user = userEvent.setup()
  const onApply = vi.fn()
  render(<CouponField onApply={onApply} />)

  await user.type(screen.getByLabelText('كود الخصم'), '   ')
  await user.click(screen.getByRole('button', { name: 'طبّق' }))

  expect(onApply).not.toHaveBeenCalled()
})

it('الإرسال مبيحمّلش الصفحة', () => {
  render(<CouponField onApply={() => {}} />)

  expect(fireEvent.submit(screen.getByLabelText('كود الخصم'))).toBe(false)
})
~~~

| الكسرة | وقع |
|---|---|
| أ | الأول: طلعت [[XSAVE10 YZ]] |
| ب | التاني: وصل [[' SAVE10 ']]. والتالت: المسافات اتبعتت |
| ج | الأول والتاني: الحروف ضاعت. وصل حرف أو ولا حاجة، وبيختلف كل مرة |
| د | التالت: [[expected "vi.fn()" to not be called at all]] |
| هـ | الأول، وغالبًا التاني كمان: التعديل المتأخر بيرجّع نص أقدم، ويمسح اللي اتكتب بعده |
| و | الرابع بس. والفورم في المتصفح كان هيحمّل الصفحة من الأول |

كسرة أ هي المهمة. اللي بيكتب من الأول للآخر مش هيحس بيها، واختبار [[user.type(box, 'save10')]] لوحده بيشوف [[SAVE10]] ويبان إنه مقصود.

**الغلطات الشائعة:**

- [[user.type(box, 'xyz')]] من غير [[initialSelectionStart]]: بيكتب في الآخر، فالمؤشر اللي بينط مش هيبان.
- من غير ثانية الانتظار: خانة بتنضّف نفسها لما تقف نص ثانية بتعدّي خضرا.
- الاختبار التالت من غير دوسة على «طبّق»: أخضر دايمًا، لأن مفيش حاجة حصلت.` },
            { lvl: "تحدي", t: R`**لصقة واحدة بدل ٤٠ خانة:** استبيان ٤٠ سؤال مكتوب في ورقة. اكتب [[parseQuestions(text)]] في [[src/parse.ts]]: السطر العادي سؤال، واللي بيبدأ بـ [[-]] اختيار للي فوقه، و [[= 3]] في آخره درجته (ومن غيرها 0). ترقيم السؤال بيتشال، ورقم مش ترقيم (زي «5 - 7 ساعات») بيفضل. ودرجة مش مفهومة زي [[= -2]] خطأ برقم سطره. والأرقام ممكن تبقى عربي، بس «أقل من ٥ ساعات» تفضل زي ما هي. والاختبار جاهز، ومتغيّرش فيه حاجة:

~~~ts src/parse.test.ts
import { expect, it } from 'vitest'
import { parseQuestions } from './parse'

it('سؤالين بدرجاتهم', () => {
  const text = $__bt1. بتنام كام ساعة؟
- أقل من ٥ ساعات = 0
- من 5 لـ 8 = ٣

٢- بتشرب مية قد إيه؟
- قليل
- كتير = 2$__bt

  expect(parseQuestions(text)).toEqual({
    questions: [
      {
        text: 'بتنام كام ساعة؟',
        options: [
          { text: 'أقل من ٥ ساعات', points: 0 },
          { text: 'من 5 لـ 8', points: 3 },
        ],
      },
      {
        text: 'بتشرب مية قد إيه؟',
        options: [
          { text: 'قليل', points: 0 },
          { text: 'كتير', points: 2 },
        ],
      },
    ],
    errors: [],
  })
})

it('الأخطاء بتقول المكان', () => {
  expect(parseQuestions('- تايه = 1\n٣) سؤال لوحده').errors).toEqual([
    'سطر 1: اختيار من غير سؤال فوقه',
    '«سؤال لوحده»: محتاج اختيارين على الأقل',
  ])
})

it('سؤال بيبدأ برقم من غير ترقيم، ودرجة غلط', () => {
  const { questions, errors } = parseQuestions('5 - 7 ساعات نوم كفاية؟\n  - أيوه = 1\n  - لأ = -2')

  expect(questions.map((question) => question.text)).toEqual(['5 - 7 ساعات نوم كفاية؟'])
  expect(errors).toEqual(['سطر 3: الدرجة رقم صحيح، زي = 3'])
})
~~~`,
              done: R`[[Tests  3 passed (3)]].`,
              sol: R`~~~ts src/parse.ts
export type Option = { text: string; points: number }
export type Question = { text: string; options: Option[] }

const NUMBERING = /^[\d٠-٩]+\s*(?:[.)](?![\d٠-٩])|-(?!\s*[\d٠-٩]))\s*/ // «1. » أو «٢- »، ومش «5 - 7» ولا «2.5»
const POINTS = /\s*=\s*([\d٠-٩]+)\s*$/ // «= 3» في آخر السطر

const toNumber = (text: string) => Number(text.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString()))

export function parseQuestions(text: string) {
  const questions: Question[] = []
  const errors: string[] = []

  text.split('\n').forEach((raw, index) => {
    const line = raw.trim()
    if (!line) return
    if (!line.startsWith('-')) {
      questions.push({ text: line.replace(NUMBERING, ''), options: [] })
      return
    }

    const question = questions.at(-1)
    if (!question) {
      errors.push('سطر ' + (index + 1) + ': اختيار من غير سؤال فوقه')
      return
    }
    const option = line.slice(1).trim()
    const points = option.match(POINTS)
    if (!points && option.includes('=')) errors.push('سطر ' + (index + 1) + ': الدرجة رقم صحيح، زي = 3')
    question.options.push({ text: option.replace(POINTS, ''), points: points ? toNumber(points[1]) : 0 })
  })

  for (const question of questions) {
    if (question.options.length < 2) errors.push('«' + question.text + '»: محتاج اختيارين على الأقل')
  }
  return { questions, errors }
}
~~~

- [[\d]] في JavaScript الأرقام الإنجليزي بس. فالترقيم [[٢-]] محتاج [[٠-٩]] جنبها جوه الأقواس.
- [[(?!…)]] في الترقيم معناها «ومش وراه كذا»: شرطة أو نقطة وراها رقم يبقى مدى أو كسر، مش ترقيم. **حدّه:** «1- 2 بيضات كفاية؟» بيفضل بترقيمه، لأنه شبه المدى. اكتبه «1. 2 بيضات».
- التحويل للإنجليزي على الدرجة لوحدها، بعد ما اتقصّت. لو حوّلت النص كله الأول، «٥ ساعات» بتبقى «5 ساعات» في السؤال نفسه، والاختبار الأول بيقع.
- الدالة صافية: نص داخل، وأسئلة وأخطاء خارج. فالخانة تفضل بتخزّن النص الخام، والمعاينة تحتها [[parseQuestions(text)]]، و«احفظ» مقفول طول ما فيه أخطاء.

**الغلطة الشائعة:** ترمي خطأ عند أول سطر غلط. اللي لزق ٤٠ سؤال عايز يشوف الأخطاء كلها مرة واحدة، وكل واحد برقم سطره. وتحط 0 في السكوت لدرجة مفهمتهاش: الاستبيان كله بيتحسب غلط، ومفيش حاجة حمرا.` }
          ],
          ref: [
            { t: "React: <textarea>", url: "https://react.dev/reference/react-dom/components/textarea" },
            { t: "React: <input>", url: "https://react.dev/reference/react-dom/components/input" },
            { t: "React: My text area caret jumps to the beginning", url: "https://react.dev/reference/react-dom/components/textarea#my-text-area-caret-jumps-to-the-beginning-on-every-keystroke" },
            { t: "React: Choosing the state structure", url: "https://react.dev/learn/choosing-the-state-structure" },
            { t: "user-event: Utility APIs", url: "https://testing-library.com/docs/user-event/utility" }
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`const clean = (text) => text.split("\n").map((s) => s.trim()).filter(Boolean).join("\n");
const type = (onChange) => [..."2 eggs\nmilk"].reduce((shown, key) => onChange(shown + key), "");
console.log("one go:", JSON.stringify(clean("2 eggs\nmilk")));
console.log("key by key:", JSON.stringify(type(clean)));
console.log("raw state:", JSON.stringify(type((text) => text)));`, expect: ["one go: \"2 eggs\\nmilk\"", "key by key: \"2eggsmilk\"", "raw state: \"2 eggs\\nmilk\""] }
          ]
        }
      ]
    }
]);
