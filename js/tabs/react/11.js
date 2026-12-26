// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "أحداث المتصفح والعالم اللي برّه React",
      l: 1,
      n: "هتعمل تفاعل حقيقي: سحب بالماوس وبالصباع، وتنقّل بالأسهم، ولزق من Excel. وهتركّب React جنب كود قديم أو مكتبة مش React.",
      pre: [{ to: "react/انتشار الـ events", why: R`مين بيسمع الحدث، وبأنهي ترتيب` }, { to: "react/useRef", why: R`تمسك عنصر، وتحفظ حاجة من غير رسم` }, { to: "react/useEffect", why: R`توصّل حاجة برّه React، وتفصلها` }],
      goal: [
        R`تعمل سحب شغال بالماوس وبالصباع وبالقلم، ومعاه طريق من غير سحب.`,
        R`تخلّي جدول كامل ياخد وقفة Tab واحدة، والتنقل جواه بالأسهم في الاتجاه الصح.`,
        R`تستقبل لزق من Excel وتحوّله لبيانات، من غير ما تثق في HTML جاي من برّه.`,
        R`تعرض صور مبتحرّكش الصفحة ومبتسيبش علامة مكسورة.`,
        R`تركّب React في صفحة قديمة، وتركّب مكتبة أو custom element جوه React، من غير ما حد يكسر شغل التاني.`
      ],
      items: [
        {
          cmd: "mouse و pointer events",
          title: "الماوس واللمس والقلم: جدول الأحداث كله، وإمتى pointer تكفي",
          learn: R`تعمل حاجة تتشد بالماوس وبالصباع بكود واحد، وتعرف ليه السحب بيقف في نصه، وإمتى الصباع بيبقى scroll، وتعمل قايمة زرار يمين ليها طريق تاني.`,
          out: R`حافة حجز بتتشد فتطوّل الميعاد، شغالة بالماوس وعلى الموبايل.`,
          pre: [{ to: "react/انتشار الـ events", why: R`[[target]] و [[currentTarget]] والطلوع للأب` }, { to: "react/useRef", why: R`نقطة بداية السحب بتتحفظ من غير رسم` }],
          desc: R`الـ pointer events عيلة واحدة للماوس والصباع والقلم: [[onPointerDown]] و [[onPointerMove]] و [[onPointerUp]]. للضغطة العادية [[onClick]] كفاية، وأول ما الموضوع يبقى فيه سحب محتاج العيلة دي، ومعاها سطرين الناس بتنساهم.`,
          example: R`import { useRef, useState } from 'react'

export default function VolumeBar() {
  const [level, setLevel] = useState(50)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { y: e.clientY, level }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.level + startRef.current.y - e.clientY
    setLevel(Math.max(0, Math.min(100, next)))
  }

  return (
    <div
      style={{ width: 80, height: 100, touchAction: 'none', background: '#cfe8e2' }}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onLostPointerCapture={() => (startRef.current = null)}
    >
      صوت النداء: {level}
    </div>
  )
}`,
          try: R`شغّل المثال في [[react-lab]]، وشد لفوق وتحت واخرج برّه المربع. وبعدها امسح سطر [[setPointerCapture]] وشد تاني. توقّع: الرقم هيقف عند إيه؟`,
          flag: "script",
          deep: {
            why: R`نص اللي بيفتحوا صفحتك ماسكين موبايل، والسحب المكتوب بـ [[onMouseMove]] مبيوصلهمش أصلًا. عيلة واحدة بتغنيك عن كودين لنفس الحركة.`,
            how: R`المتصفح بيبعت الحدث للعنصر اللي تحت المؤشر. [[setPointerCapture]] بيغيّر القاعدة دي للمؤشر ده بس: كل أحداثه تروح للعنصر اللي مسكه لحد ما يترفع أو يتلغي. و [[touch-action]] بتقول للمتصفح قبل اللمسة إنهي حركة بتاعته وإنهي بتاعتك، لأنه بيقرر بسرعة ومبيستناش الـ JavaScript.`,
            when: R`سحب، أو رسم، أو تكبير. ضغطة: [[onClick]]، وهي كمان اللي بتيجي من الكيبورد. رقم بين حدين: [[<input type="range">]] فيه كل ده جاهز.`,
            mistakes: R`سحب بـ [[onMouseMove]] (المشكلة فوق). [[onPointerMove]] من غير capture (قسم ٢). تنسى [[touch-action]] وتجرّب على الكمبيوتر بس (قسم ٣). تخلّي الأمر في الزرار اليمين أو في السحب لوحده من غير طريق تاني (قسم ٥).`
          },
          teach: R`## المشكلة: الحافة مش بتتشد

جدول المواعيد: كل حجز مربع، وتشد حافته الغامقة لتحت فالكشف يطوّل. امسكها وشد:

~~~react 260 شد الحافة الغامقة لتحت App.jsx
import { useRef, useState } from 'react'

const block = { width: 220, background: '#cfe8e2', color: '#17323a', display: 'grid', alignContent: 'space-between' }
const edge = { height: 12, background: '#0b7a6f', cursor: 'ns-resize' }

export default function App() {
  const [minutes, setMinutes] = useState(30)
  const startRef = useRef(null)

  function handleDown(e) {
    console.log('مسكت')
    startRef.current = { y: e.clientY, minutes }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    console.log('حركة')
    const steps = Math.round((e.clientY - startRef.current.y) / 30)
    setMinutes(Math.max(15, Math.min(90, startRef.current.minutes + steps * 15)))
  }

  function handleUp() {
    console.log('سبت')
    startRef.current = null
  }

  return (
    <main>
      <div style={{ ...block, height: minutes * 2 }}>
        سلمى، {minutes} دقيقة
        <div id="edge" style={edge} onMouseDown={handleDown} onMouseMove={handleMove} onMouseUp={handleUp} />
      </div>
    </main>
  )
}
~~~

~~~text الـ Console
مسكت
حركة
حركة
~~~

وسكت. المتصفح بيبعت الحركة **للعنصر اللي تحت الماوس**، والحافة ١٢ بيكسل، فالماوس خرج منها على طول. حتى «سبت» مجتش.

وعلى الموبايل أسوأ: ولا سطر.

---

## ١. نفس الضغطة، بالماوس وبالصباع

صندوق بيسجّل. اضغط بالماوس، وبعدها شغّل وضع الموبايل في DevTools (‏[[Ctrl+Shift+M]]) واضغط تاني:

~~~react 110 اضغط، وعدّ السطور App.jsx
const names = ['onPointerDown', 'onPointerUp', 'onMouseDown', 'onMouseUp', 'onTouchStart', 'onTouchEnd', 'onClick']

export default function App() {
  const handlers = Object.fromEntries(names.map(name => [name, e => console.log(name, e.pointerType ?? '')]))

  return <button {...handlers}>نادي</button>
}
~~~

| بالماوس | بالصباع |
|---|---|
| [[onPointerDown mouse]] | [[onPointerDown touch]] |
| [[onMouseDown]] | [[onTouchStart]] |
| [[onPointerUp mouse]] | [[onPointerUp touch]] |
| [[onMouseUp]] | [[onTouchEnd]] |
| [[onClick]] | [[onMouseDown]] |
| | [[onMouseUp]] |
| | [[onClick]] |

- **pointer** جت في الاتنين، وفي وقتها. و [[e.pointerType]] بتقول [[mouse]] أو [[touch]] أو [[pen]].
- **mouse** مع الصباع تقليد: المتصفح بيبعتها **بعد** ما ترفع إيدك، عشان المواقع القديمة. ولو الصباع اتحرّك، مبيبعتهاش خالص.
- **[[onClick]]** في الآخر دايمًا هنا، وبتيجي كمان من [[Enter]].

فالقاعدة: ضغطة [[onClick]]، وسحب pointer. و [[onTouchStart]] وأخواتها هتقابلهم في كود قديم.

---

## ٢. امسك المؤشر: [[setPointerCapture]]

~~~react 260 شد، واخرج برّه خالص App.jsx
import { useRef, useState } from 'react'

const block = { width: 220, background: '#cfe8e2', color: '#17323a', display: 'grid', alignContent: 'space-between' }
const edge = { height: 24, background: '#0b7a6f', cursor: 'ns-resize', touchAction: 'none' }

export default function App() {
  const [minutes, setMinutes] = useState(30)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { y: e.clientY, minutes }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const steps = Math.round((e.clientY - startRef.current.y) / 30)
    setMinutes(Math.max(15, Math.min(90, startRef.current.minutes + steps * 15)))
  }

  return (
    <main>
      <div style={{ ...block, height: minutes * 2 }}>
        سلمى، {minutes} دقيقة
        <div
          id="edge"
          style={edge}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => {
            console.log('اتلغت')
            setMinutes(startRef.current.minutes)
          }}
          onGotPointerCapture={() => console.log('مسكت')}
          onLostPointerCapture={() => {
            console.log('سبت')
            startRef.current = null
          }}
        />
      </div>
      <button onClick={() => setMinutes(Math.min(90, minutes + 15))}>+ 15</button>{' '}
      <button onClick={() => setMinutes(Math.max(15, minutes - 15))}>- 15</button>
    </main>
  )
}
~~~

- [[setPointerCapture(e.pointerId)]]: «كل أحداث المؤشر ده تيجيلي أنا، مهما راح». و [[pointerId]] رقم المؤشر: كل صباع ليه رقم.
- [[startRef]]: بدأنا منين. ref لأنها مبتظهرش على الشاشة.
- [[e.button !== 0]]: الزرار اليمين بيبعت [[onPointerDown]] هو كمان.
- الحافة بقت ٢٤ بيكسل. على ١٢ وتحتها زرار، Chrome كان بيحسب لمسة الصباع على الزرار.

### [[onGotPointerCapture]] و [[onLostPointerCapture]]

الأولى لما العنصر يمسك، والتانية لما المؤشر يترفع **أو** يتلغي. فهي أضمن مكان تقفل فيه السحب، بدل ما تكتبه مرتين.

### زراير + و -

السحب صعب على ناس كتير، ومستحيل من الكيبورد. أي حاجة بتتشد لازم ليها طريق من غير شد.

---

## ٣. الصباع بيعمل scroll: [[touch-action]]

شيل [[touchAction: 'none']] من الصندوق اللي فوق، وشد في وضع الموبايل:

~~~text الـ Console من غير touchAction
مسكت
اتلغت
سبت
~~~

الكشف فضل 30. بعد حركتين المتصفح قرر «ده scroll» وأخد الصباع منك. [[onPointerCancel]] يعني «السحبة دي اتلغت، مش خلصت»، فارجع للقيمة القديمة.

[[touch-action: none]] على **الحافة بس** بتقوله: الحركة هنا بتاعتي. متحطهاش على القايمة كلها، وإلا مش هيعرف ينزل في الصفحة. وللسحب بالعرض [[touch-action: pan-y]]: بالطول للمتصفح، وبالعرض ليك.

---

## ٤. دخل وخرج: [[onMouseEnter]] ولا [[onMouseOver]]؟

عدّي الماوس على الاسم، ومنه للزرار:

~~~react 110 من الاسم للزرار App.jsx
export default function App() {
  return (
    <article
      onMouseEnter={() => console.log('enter')}
      onMouseLeave={() => console.log('leave')}
      onMouseOver={() => console.log('over')}
      onMouseOut={() => console.log('out')}
    >
      <b>سلمى، ٤ العصر</b> <button>نادي</button>
    </article>
  )
}
~~~

~~~text وانت بتتنقل جوه الكارت بس
over
enter
out
over
~~~

[[over]] و [[out]] بيطلعوا من الأولاد، فكل خطوة جوه الكارت بتبعتهم. [[enter]] و [[leave]] للكارت كله: مرة وهو داخل ومرة وهو خارج. وده اللي بتعوزه غالبًا.

والصباع مبيقفش فوق حاجة، فاللي بيظهر بالوقوف لازم يظهر بطريقة تانية كمان.

---

## ٥. الزرار اليمين: [[onContextMenu]]

~~~react 170 يمين على الكارت، أو ⋮ App.jsx
import { useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <article onContextMenu={e => { e.preventDefault(); setOpen(true) }}>
        سلمى، ٤ العصر <button aria-label="أوامر سلمى" aria-expanded={open} onClick={() => setOpen(!open)}>⋮</button>
      </article>
      {open && <p><button>أجّل</button> <button>الغي</button></p>}
    </main>
  )
}
~~~

[[preventDefault]] بتمنع قايمة المتصفح. والحدث بييجي كمان من الكيبورد: [[Shift+F10]]، والمؤشر على ⋮. بس على الموبايل محدش يضمنه، فزرار ⋮ مش زينة: هو الطريق اللي بيوصل للكل.

---

## الخلاصة

| عايز | استخدم |
|---|---|
| ضغطة | [[onClick]] |
| سحب | [[onPointerDown]] و [[Move]]، و [[setPointerCapture]]، و [[touch-action]] |
| السحب خلص | [[onLostPointerCapture]]، و [[onPointerCancel]] ترجّع |
| وقف فوق حاجة | [[onMouseEnter]] و [[onMouseLeave]]، ومعاهم طريق تاني |
| قايمة | [[onContextMenu]] وزرار ظاهر |

---

## للرجوع: كل حدث بييجي إمتى

الترتيب والمواعيد من تشغيل Chrome 159 على ويندوز مع React 19.3.1.

### أحداث الماوس

| الحدث | بييجي إمتى | لاحظ |
|---|---|---|
| [[onMouseDown]] | أول ما الزرار ينزل | [[e.button]]: ‏0 شمال، 1 النص، 2 يمين |
| [[onMouseUp]] | أول ما يترفع، على اللي تحت الماوس ساعتها | قبل [[onClick]] |
| [[onMouseMove]] | كل حركة فوق العنصر | [[e.buttons]] صفر يعني محدش دايس |
| [[onMouseEnter]] و [[onMouseLeave]] | دخل العنصر أو خرج منه كله | مبيطلعوش، وملهمش [[Capture]] |
| [[onMouseOver]] و [[onMouseOut]] | العنصر أو أي ابن جواه | بيطلعوا |
| [[onDoubleClick]] | بعد **تاني** [[onClick]] | دوستين يعني [[onClick]] مرتين وبعدهم دي |
| [[onAuxClick]] | أي زرار غير الشمال | اليمين والنص مبيبعتوش [[onClick]] |
| [[onContextMenu]] | بعد رفع الزرار اليمين، أو [[Shift+F10]] | [[preventDefault]] بتمنع القايمة |

### أحداث الـ pointer

| الحدث | بييجي إمتى | لاحظ |
|---|---|---|
| [[onPointerDown]] | زرار نزل، أو صباع لمس | قبل [[onMouseDown]] و [[onTouchStart]] |
| [[onPointerMove]] | حركة، حتى من غير دوس بالماوس | الصباع: طول ما هو لامس بس |
| [[onPointerUp]] | اترفع | مبتجيش لو اتلغى |
| [[onPointerCancel]] | المتصفح أخد المؤشر (scroll مثلًا) | مفيش [[onPointerUp]] بعدها |
| [[onPointerEnter]] و [[onPointerLeave]] | زي بتوع الماوس. الصباع: مع أول لمسة، ومع الرفع | مبيطلعوش |
| [[onPointerOver]] و [[onPointerOut]] | زيهم، ومن الأولاد كمان | [[Out]] بتيجي بعد [[Cancel]] برضه |
| [[onGotPointerCapture]] | العنصر مسك المؤشر | مع الصباع بتيجي لوحدها: المتصفح بيمسكه للعنصر اللي اتلمس |
| [[onLostPointerCapture]] | بعد الرفع أو الإلغاء | آخر حاجة في السحب |

### أحداث اللمس

| الحدث | بييجي إمتى |
|---|---|
| [[onTouchStart]] | صباع لمس، بعد [[onPointerDown]] |
| [[onTouchMove]] | بيتحرّك. وبتكمّل حتى والصفحة بتعمل scroll |
| [[onTouchEnd]] | اترفع |
| [[onTouchCancel]] | النظام قطع اللمسة، بعد [[onPointerCancel]] |

[[e.touches]] كل الصوابع اللي على الشاشة، و [[e.changedTouches]] اللي اتغيّر دلوقتي.

### [[onScroll]] و [[onWheel]]

- **[[onScroll]]**: اللي جوه العنصر اتحرّك، بأي طريقة: عجلة، أو صباع، أو كيبورد. الأب مبيسمعهاش. والمكان في [[e.currentTarget.scrollTop]].
- **[[onWheel]]**: العجلة لفت، حتى لو مفيش حاجة اتحركت. [[e.deltaY]] قد إيه.

[[preventDefault]] في [[onWheel]] مبتمنعش الـ scroll، والـ Console فيه:

~~~text
Unable to preventDefault inside passive event listener invocation.
~~~

React بتسمع العجلة واللمس بـ [[passive: true]]، وده وعد للمتصفح إنك مش هتوقفه. محتاج توقفه (زوم على خريطة)؟ اسمع بنفسك:

~~~jsx
useEffect(() => {
  const map = mapRef.current
  function handleWheel(e) {
    e.preventDefault()
    setZoom(z => Math.max(1, Math.min(4, z - e.deltaY / 500)))
  }
  map.addEventListener('wheel', handleWheel, { passive: false })
  return () => map.removeEventListener('wheel', handleWheel)
}, [])
~~~

### خانات الـ event

| الخانة | فيها |
|---|---|
| [[clientX]] و [[clientY]] | المكان من أول الشاشة. و [[pageX]] من أول الصفحة، و [[screenX]] من أول شاشة الجهاز |
| [[movementX]] و [[movementY]] | اتحرّك قد إيه من الحركة اللي فاتت |
| [[ctrlKey]] و [[shiftKey]] و [[altKey]] و [[metaKey]] | مين كان مضغوط معاها |
| [[relatedTarget]] | مع الدخول والخروج: العنصر التاني. لو برّه React، [[onMouseLeave]] بتدّيك [[window]] مش عنصر |
| [[pointerId]] و [[pointerType]] و [[isPrimary]] | أنهي مؤشر، ونوعه، وهو أول صباع ولا لأ |
| [[pressure]] و [[tiltX]] و [[tiltY]] و [[twist]] | للقلم: الضغط والميل. الماوس وهو دايس [[pressure]] بتاعه 0.5 |
| [[deltaX]] و [[deltaY]] و [[deltaMode]] | للعجلة: قد إيه، وبأنهي وحدة (0 بيكسل) |`,
          lines: [
            R`الـ state للرقم اللي بيظهر، والـ ref لبداية السحب.`,
            R`شريط بيتشد لفوق وتحت.`,
            R`الرقم اللي على الشاشة، وبيبدأ من النص.`,
            R`بدأنا منين. [[null]] يعني محدش ساحب.`,
            R`المؤشر نزل على الشريط.`,
            R`الزرار الشمال أو الصباع بس.`,
            R`من هنا كل حركة تيجي للشريط، حتى برّه.`,
            R`المكان والرقم ساعة ما بدأ.`,
            R`كده السحب بدأ، ولسه مفيش رسم.`,
            R`كل حركة، بسحب أو من غير.`,
            R`مش ساحب؟ ولا كأن حاجة حصلت.`,
            R`[[clientY]] بتكبر لتحت، فالطرح بالعكس: لفوق يعلّي.`,
            R`بين الصفر والـ 100 مهما شد.`,
            R`كل حركة بتتحسب من البداية، مش من اللي قبلها.`,
            R`من هنا شكل الشريط على الشاشة.`,
            R`العنصر اللي بيتشد نفسه.`,
            R`[[touchAction]] بتخلي الصباع يشد بدل ما ينزّل الصفحة.`,
            R`بيمسك المؤشر ويسجّل البداية.`,
            R`بتتنادى طول السحب، من أي مكان.`,
            R`اترفع أو اتلغى: السحب خلص.`,
            R`قفلة أول الـ tag، وبعدها اللي جواه.`,
            R`الرقم الحالي، بيتغيّر وانت بتشد.`,
            R`قفلة العنصر اللي بيتشد.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة الـ component كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الزرار ده بيسمع ٤ أحداث. اكتب اللي هيتطبع لما: (أ) تدوس دوستين سريعتين، (ب) تدوس بالزرار اليمين، (ج) تقف عليه بـ Tab وتدوس [[Enter]]. وبعدها شغّله في [[react-lab]]. (من قسم ١ و «أحداث الماوس»)

~~~jsx src/App.jsx
export default function App() {
  return (
    <button
      onClick={e => console.log('click', e.detail)}
      onDoubleClick={() => console.log('double')}
      onAuxClick={() => console.log('aux')}
      onContextMenu={() => console.log('menu')}
    >
      سلمى
    </button>
  )
}
~~~`,
              done: R`كتبت التلات إجابات قبل ما تشغّل، وعرفت سبب أي واحدة طلعت غير اللي توقعته.`,
              sol: R`~~~text الـ Console
(أ) click 1
    click 2
    double
(ب) aux
    menu
(ج) click 0
~~~

- الدوستين بيبعتوا [[onClick]] مرتين **قبل** [[onDoubleClick]]. لو الدوسة بتفتح والدوستين بتعدّل الاسم، الاسم هيتفتح ويتقفل قبل التعديل. فمتحطش أمرين مختلفين على نفس العنصر كده.
- [[e.detail]] رقم الدوسة. والكيبورد بيبعت 0: كده تعرف إن مفيش ماوس.
- اليمين مبيبعتش [[onClick]].
- **على ماك** قايمة اليمين بتيجي مع نزول الزرار، فممكن [[menu]] تسبق [[aux]] (من MDN، متجرّبتش عندنا).` },
            { lvl: "تطبيق", t: R`**المقبض اللي بيفلت.** العمود بيتوسّع لما تشد ↔ للشمال، بس بيقف أول ما الماوس يسبق المقبض، ومش شغال بالصباع خالص. حوّله لـ pointer. (من قسم ٢ و ٣)`,
              done: R`شد ٦٠ بيكسل: العمود زاد ٦٠ والماوس برّه. المتصفح لغى السحبة: رجع لعرضه. والزرار اليمين مبيسحبش.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  function handleUp() {
    startRef.current = null
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize' }}
          onMouseDown={handleDown}
          onMouseMove={handleMove}
          onMouseUp={handleUp}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`,
                checks: [
                  { say: R`شد 60 بيكسل للشمال، والمؤشر برّه المقبض: العمود زاد 60`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10); await move(190, 30); await move(140, 80); return first === 160 && w() === 220` },
                  { say: R`سبت: الحركة بعدها مبتغيّرش. وشدة تانية بتكمّل من العرض الجديد`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10); await move(160, 10); await end('pointerup', 160, 10); fire(g(), 'pointermove', 100, 10, { buttons: 0 }); await wait(15); if (w() !== 200) return false; await down(g(), 160, 10); await move(150, 10); return w() === 210` },
                  { say: R`المتصفح لغى السحبة: العمود رجع لعرضه، والسحب وقف`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10); await move(140, 10); if (w() !== 220) return false; await end('pointercancel', 0, 0); const a = w(); fire(g(), 'pointermove', 100, 10, { buttons: 0 }); await wait(15); return a === 160 && w() === 160` },
                  { say: R`الزرار اليمين مبيبدأش سحب`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const w = () => Math.round($('#notes').getBoundingClientRect().width), g = () => $('#grip'), first = w(); await down(g(), 200, 10, { button: 2, buttons: 2 }); await move(140, 10); const a = w(); await end('pointerup', 140, 10, { button: 2, buttons: 0 }); await down(g(), 200, 10); await move(190, 10); return a === 160 && w() === 170` },
                  { say: R`الصباع: [[touch-action]] على المقبض، ومش على العمود كله`, run: R`const t = s => getComputedStyle($(s)).touchAction; return t('#grip') !== 'auto' && t('#grip') !== 'pan-x' && t('#notes') === 'auto' && t('main') === 'auto'` }
                ],
                bad: [
                  { why: "pointer من غير capture", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(startRef.current.width)}
          onLostPointerCapture={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "مفيش حاجة بتحصل مع الإلغاء: العمود فضل على اللي وصله", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onLostPointerCapture={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "السحب بيخلص في [[onPointerUp]] بس، فبعد الإلغاء لسه شغال", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(startRef.current.width)}
          onPointerUp={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "أي زرار بيسحب", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(startRef.current.width)}
          onLostPointerCapture={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "[[touchAction]] على العمود كله: الصفحة مبتنزلش من عليه", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, touchAction: 'none', display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(startRef.current.width)}
          onLostPointerCapture={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` },
                  { why: "نسي [[touchAction]]", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(startRef.current.width)}
          onLostPointerCapture={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}` }
                ],
                also: [R`import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'none' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => { setWidth(startRef.current.width); startRef.current = null }}
          onPointerUp={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const [start, setStart] = useState(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setStart({ x: e.clientX, width })
  }

  function handleMove(e) {
    if (start === null) return
    const next = start.width + start.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(start.width)}
          onLostPointerCapture={() => setStart(null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [width, setWidth] = useState(160)
  const startRef = useRef(null)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, width }
  }

  function handleMove(e) {
    if (startRef.current === null) return
    const next = startRef.current.width + startRef.current.x - e.clientX
    setWidth(Math.max(100, Math.min(300, next)))
  }

  return (
    <main>
      <div id="notes" style={{ width, display: 'flex', justifyContent: 'space-between', background: '#cfe8e2', color: '#17323a' }}>
        ملاحظات
        <span
          id="grip"
          style={{ padding: '0 8px', background: '#0b7a6f', color: '#fff', cursor: 'ew-resize', touchAction: 'pan-y' }}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerCancel={() => setWidth(startRef.current.width)}
          onLostPointerCapture={() => (startRef.current = null)}
        >
          ↔
        </span>
      </div>
    </main>
  )
}
~~~

- في صفحة عربي العمود بيكبر ناحية الشمال، و [[clientX]] بتقل ناحية الشمال. عشان كده الطرح بالعكس.
- [[pan-y]] على المقبض: الحركة بالعرض ليك، وبالطول لسه scroll.
- [[onLostPointerCapture]] قفلت الحالتين، و [[onPointerCancel]] زادت إنها ترجّع العرض.
- **الغلطة الشائعة:** تنقل [[onMouseUp]] لـ [[onPointerUp]] وخلاص. الإلغاء مفيهوش [[onPointerUp]]، فالمقبض هيفضل ماسك.` },
            { lvl: "تطبيق", t: R`**قايمة لكل صف.** الزرار اليمين على صف يفتح زرار «نادي» جنبه، وزرار ⋮ في الصف يعمل نفس الحاجة. قايمة واحدة بس مفتوحة في المرة. (من قسم ٥)`,
              done: R`يمين على كريم: «نادي» ظهرت عنده هو. يمين على منى: اتنقلت. ⋮ بتفتح وتقفل، واسمها «أوامر كريم». والزرار اليمين في خانة الملحوظة لسه بيفتح قايمة المتصفح.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id}>
            {b.name}{' '}
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}`,
                checks: [
                  { say: R`يمين على كريم بيفتح «نادي» عنده، ومن غير قايمة المتصفح`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); const p = await right(li(1)); return p && calls().length === 1 && li(1).contains(calls()[0])` },
                  { say: R`يمين على منى بعده: قايمة واحدة، وعند منى`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); await right(li(1)); await right(li(2)); return calls().length === 1 && li(2).contains(calls()[0])` },
                  { say: R`زرار ⋮ في كل صف باسم صاحبه، بيفتح ويقفل`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); const d = [0, 1, 2].map(dots); if (d.some(x => !x)) return false; if (!['سلمى', 'كريم', 'منى'].every((n, i) => d[i].getAttribute('aria-label').includes(n))) return false; await click(dots(1)); const a = calls().length === 1 && li(1).contains(calls()[0]); await click(dots(1)); return a && calls().length === 0` },
                  { say: R`«نادي» بتنادي صاحب الصف، والقايمة بتقفل`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); await right(li(2)); await click(calls()[0]); return text('[role=status]').includes('منى') && calls().length === 0` },
                  { say: R`الزرار اليمين في خانة الملحوظة لسه بتاع المتصفح`, run: R`const li = i => $$('li')[i], right = async el => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2 }); el.dispatchEvent(e); await wait(20); return e.defaultPrevented }, calls = () => $$('.call'), dots = i => li(i).querySelector('button[aria-label]'); const a = await right($('input')); const b = await right(li(0)); return a === false && b === true` }
                ],
                bad: [
                  { why: "نسي [[preventDefault]]: القايمتين فوق بعض", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "من غير ⋮: الموبايل ملوش طريق", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "المنع على الصفحة كلها", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main onContextMenu={e => e.preventDefault()}>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "القايمة مبتقفلش بعد الاختيار", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "[[onAuxClick]] بدل [[onContextMenu]]: قايمة المتصفح بتفتح كمان", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onAuxClick={() => setOpenId(b.id)}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` },
                  { why: "كل الزراير اسمها واحد", code: R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label="أوامر" aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

function Row({ onOpen, children }) {
  function handleMenu(e) {
    e.preventDefault()
    onOpen()
  }
  return <li onContextMenu={handleMenu}>{children}</li>
}

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <Row key={b.id} onOpen={() => setOpenId(b.id)}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </Row>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}`,
                  R`import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={b.name + ': أوامر'} aria-expanded={openId === b.id} onClick={() => setOpenId(now => (now === b.id ? null : b.id))}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useState } from 'react'

const bookings = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'منى' },
]

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [message, setMessage] = useState('لسه محدش اتنادى')

  function handleCall(name) {
    setMessage('اتنادى على ' + name)
    setOpenId(null)
  }

  return (
    <main>
      <p role="status">{message}</p>
      <ul>
        {bookings.map(b => (
          <li key={b.id} onContextMenu={e => { e.preventDefault(); setOpenId(b.id) }}>
            {b.name}{' '}
            <button aria-label={'أوامر ' + b.name} aria-expanded={openId === b.id} onClick={() => setOpenId(openId === b.id ? null : b.id)}>⋮</button>
            {openId === b.id && <button className="call" onClick={() => handleCall(b.name)}>نادي</button>}
          </li>
        ))}
      </ul>
      <input aria-label="ملحوظة" />
    </main>
  )
}
~~~

- state واحدة ([[openId]]) فيها **مين** مفتوح، فمستحيل اتنين يبقوا مفتوحين.
- [[onContextMenu]] على الـ [[<li>]]: أي حتة في الصف، والمنع للصف ده بس.
- **الغلطة الشائعة:** المنع على الصفحة كلها. اللي عايز يلزق في خانة أو يصحح كلمة، قايمته راحت.` },
            { lvl: "تطبيق", t: R`**طلب مع كل حركة.** كل كارت بيطلب ملف صاحبه لما تقف عليه. عدّي الماوس من الاسم للزرار وانت جوه نفس الكارت، وعدّ السطور في الـ Console. خلّيها وقفة واحدة بطلب واحد. (من قسم ٤)`,
              done: R`التنقل جوه الكارت مبيطلبش. من كارت لكارت: طلب لكل واحد، والأول بيقفل. ولو خرجت ودخلت تاني، طلب جديد.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleOver() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseOver={handleOver} onMouseOut={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}`,
                checks: [
                  { say: R`وقفة على سلمى: الملحوظة ظهرت بطلب واحد، ولما خرجت اختفت`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); const a = !!info(0) && asks('سلمى') === 1; await go(name(0), $('#other')); return a && !info(0)` },
                  { say: R`من الاسم للزرار وراجع: لسه ظاهرة، ونفس الطلب`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); await go(name(0), btn(0)); const a = !!info(0); await go(btn(0), name(0)); return a && !!info(0) && asks('سلمى') === 1` },
                  { say: R`من سلمى لكريم على طول: الأولى قفلت، وطلب واحد لكريم`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); await go(name(0), btn(1)); return !info(0) && !!info(1) && asks('سلمى') === 1 && asks('كريم') === 1` },
                  { say: R`خرج ودخل تاني: طلب جديد`, run: R`const ev = (el, t, C, o) => el.dispatchEvent(new C(t, { bubbles: true, cancelable: true, view: window, ...o }))
const go = async (from, to) => { const o = { pointerId: 1, pointerType: 'mouse', isPrimary: true }
  if (from) { ev(from, 'pointerout', PointerEvent, { ...o, relatedTarget: to }); ev(from, 'mouseout', MouseEvent, { relatedTarget: to }) } await wait(15)
  if (to) { ev(to, 'pointerover', PointerEvent, { ...o, relatedTarget: from }); ev(to, 'mouseover', MouseEvent, { relatedTarget: from }) } await wait(15) }
const card = i => $$('.card')[i], name = i => card(i).querySelector('b'), btn = i => card(i).querySelector('button'), info = i => card(i).querySelector('.info')
const asks = n => logs().filter(l => l.includes('طلب') && l.includes(n)).length; await go(null, name(0)); await go(name(0), $('#other')); await go($('#other'), btn(0)); return !!info(0) && asks('سلمى') === 2` }
                ],
                bad: [
                  { why: "مسك [[onMouseOver]] ومنع الطلب التاني: مبيطلبش لما ترجع", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  const [asked, setAsked] = useState(false)

  function handleEnter() {
    if (!asked) console.log('طلب ملف ' + name)
    setAsked(true)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter} onMouseLeave={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` },
                  { why: "دخول بـ enter، وخروج لسه بـ [[onMouseOut]]: بتختفي وانت جوه", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter} onMouseOut={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` },
                  { why: "شال الخروج: مبتختفيش", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` },
                  { why: "السمع على الاسم بس: الزرار برّه الحسبة", code: R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card">
      <b onMouseEnter={handleEnter} onMouseLeave={() => setOpen(false)}>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onPointerEnter={handleEnter} onPointerLeave={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseOver={e => { if (!e.currentTarget.contains(e.relatedTarget)) handleEnter() }} onMouseOut={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useState } from 'react'

function Card({ name, note }) {
  const [open, setOpen] = useState(false)

  function handleEnter() {
    console.log('طلب ملف ' + name)
    setOpen(true)
  }

  return (
    <article className="card" onMouseEnter={handleEnter} onMouseLeave={() => setOpen(false)}>
      <b>{name}</b> <button>نادي</button>
      {open && <p className="info">{note}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Card name="سلمى" note="زيارة تالتة، وحساسية بنسلين" />
      <Card name="كريم" note="أول زيارة" />
      <p id="other">آخر الكشف</p>
    </main>
  )
}
~~~

- [[onMouseOver]] بيطلع من كل ابن. من الاسم للزرار: خروج من ابن ودخول ابن، فالكارت سمع الاتنين وطلب تاني.
- [[onMouseEnter]] و [[onMouseLeave]] بيسألوا عن الكارت كله.
- **الغلطة الشائعة:** تغيّر واحدة وتنسى التانية. enter مع out: الملحوظة بتختفي أول ما تتحرك جوه الكارت.
- على الموبايل مفيش وقوف. لو الملحوظة مهمة، زوّد زرار يفتحها.` },
            { lvl: "تحدي", t: R`**توقيع المريض.** اللوحة بترسم الخطوط اللي في [[lines]]: كل خط array نقط بشكل [["10,20"]]. خلّي المؤشر يرسم: كل دوسة خط جديد، ولو خرج برّه اللوحة الخط يكمّل. (من قسم ٢ و ٣)`,
              done: R`خطين منفصلين. الحركة من غير دوس مبترسمش. اللمسة اللي المتصفح لغاها بتشيل خطها هي بس. و «امسح» بتفضّي.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f' }}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}`,
                checks: [
                  { say: R`دوسة وحركتين: خط واحد بـ 3 نقط، محسوبين من أول اللوحة`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await move(...at(50, 45)); const l = lines(); return l.length === 1 && l[0].join(' ') === '10,20 30,40 50,45'` },
                  { say: R`سبت وبدأت من مكان تاني: خطين منفصلين`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await end('pointerup', ...at(30, 40)); fire(svg(), 'pointermove', ...at(99, 99), { buttons: 0 }); await wait(15); await down(svg(), ...at(100, 20)); await move(...at(120, 40)); const l = lines(); return l.length === 2 && l[0].length === 2 && l[1].join(' ') === '100,20 120,40'` },
                  { say: R`الحركة من غير دوس مبترسمش`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); fire(svg(), 'pointermove', ...at(30, 30), { buttons: 0 }); await wait(20); const a = lines().length; await down(svg(), ...at(10, 20)); return a === 0 && lines().length === 1` },
                  { say: R`الصباع: اللوحة ليك، ولو المتصفح لغى اللمسة خطها بس بيتشال`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); if (getComputedStyle(svg()).touchAction !== 'none') return false; await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await end('pointerup', 0, 0); await down(svg(), ...at(60, 60)); await move(...at(70, 70)); await end('pointercancel', 0, 0); fire(svg(), 'pointermove', ...at(90, 90), { buttons: 0 }); await wait(15); const l = lines(); return l.length === 1 && l[0].join(' ') === '10,20 30,40'` },
                  { say: R`«امسح» بتفضّي، وتقدر توقّع من جديد`, run: R`const held = new Map(), E = Element.prototype
const fire = (el, t, x = 0, y = 0, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: x, clientY: y, button: t === 'pointermove' ? -1 : 0, buttons: 1, ...o }))
const drop = el => { if (held.get(1) === el) { held.delete(1); fire(el, 'lostpointercapture') } }
E.setPointerCapture = function (id) { held.set(id, this) }
E.releasePointerCapture = function (id) { if (id === 1) drop(this) }
E.hasPointerCapture = function (id) { return held.get(id) === this }
const move = async (x, y, o) => { fire(held.get(1) || document.body, 'pointermove', x, y, o); await wait(15) }
const down = async (el, x, y, o) => { fire(el, 'pointerdown', x, y, o); await wait(15) }
const end = async (t, x, y, o) => { const el = held.get(1) || document.body; fire(el, t, x, y, o); drop(el); await wait(15) }
const svg = () => $('svg'), box = svg().getBoundingClientRect(), at = (x, y) => [box.left + x, box.top + y], lines = () => $$('polyline').map(p => p.getAttribute('points').trim().split(/\s+/)); await down(svg(), ...at(10, 20)); await move(...at(30, 40)); await end('pointerup', 0, 0); await click('button'); const a = lines().length; await down(svg(), ...at(5, 5)); await move(...at(6, 7)); return a === 0 && lines().length === 1 && lines()[0].join(' ') === '5,5 6,7'` }
                ],
                bad: [
                  { why: "من غير capture: الخط بيتقطع برّه اللوحة", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    drawingRef.current = true
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "[[pointOf(e)]] جوه الـ updater: [[currentTarget]] بقى [[null]] ساعتها", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    setLines(all => [...all.slice(0, -1), [...all.at(-1), pointOf(e)]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "كله خط واحد: الدوسة الجديدة بتكمّل القديم", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    setLines(lines.length ? [[...lines[0], pointOf(e)]] : [[pointOf(e)]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "الإلغاء بيمسح كل الخطوط", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines([])}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "النقط محسوبة من أول الشاشة", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX) + ',' + Math.round(e.clientY)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` },
                  { why: "بيرسم من غير دوس", code: R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (lines.length === 0) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    const point = pointOf(e)
    setLines(all => [...all, [point]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    const point = pointOf(e)
    setLines(all => all.map((l, i) => (i === all.length - 1 ? [...l, point] : l)))
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useRef, useState } from 'react'

function pointOf(e) {
  const box = e.currentTarget.getBoundingClientRect()
  return Math.round(e.clientX - box.left) + ',' + Math.round(e.clientY - box.top)
}

export default function App() {
  const [lines, setLines] = useState([])
  const drawingRef = useRef(false)

  function handleDown(e) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    setLines([...lines, [pointOf(e)]])
  }

  function handleMove(e) {
    if (!drawingRef.current) return
    const point = pointOf(e)
    setLines(all => [...all.slice(0, -1), [...all.at(-1), point]])
  }

  return (
    <main>
      <svg
        width="280"
        height="120"
        style={{ background: '#f3f7f5', border: '1px solid #0b7a6f', touchAction: 'none' }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerCancel={() => setLines(all => all.slice(0, -1))}
        onLostPointerCapture={() => (drawingRef.current = false)}
      >
        {lines.map((points, i) => <polyline key={i} points={points.join(' ')} fill="none" stroke="#17323a" strokeWidth="2" />)}
      </svg>
      <p><button onClick={() => setLines([])}>امسح</button></p>
    </main>
  )
}
~~~

- النقطة اتحسبت **برّه** الـ updater. [[e.currentTarget]] موجودة وقت الحدث بس، والـ updater ممكن يتنادى بعدها.
- الخط الأخير بيتعمل من جديد بنسخة، والباقي زي ما هو.
- الـ [[key={i}]] هنا سليمة: الخطوط بتزيد وتنقص من الآخر، ومفيش فيها state.
- **الغلطة الشائعة:** تنسى الإلغاء، فأول scroll بالصباع بيسيب نقطة في التوقيع.` }
          ],
          sol: R`مع الـ capture الرقم بيكمّل لـ 0 أو 100 والماوس برّه المربع. من غيره بيقف عند آخر رقم قبل ما الماوس يخرج، و [[onLostPointerCapture]] مبتجيش، فلو رجعت بالماوس من غير ما تدوس الرقم بيتغيّر لوحده.`,
          ref: [
            { t: "react.dev: Common components (mouse and pointer events)", url: "https://react.dev/reference/react-dom/components/common#handling-pointer-events" },
            { t: "react.dev: PointerEvent handler function", url: "https://react.dev/reference/react-dom/components/common#pointerevent-handler" },
            { t: "MDN: Pointer events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events" },
            { t: "MDN: setPointerCapture()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture" },
            { t: "MDN: touch-action", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action" },
            { t: "W3C: Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" }
          ]
        }
      ]
    }
]);
