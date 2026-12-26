// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: R`HTML: معنى الكلام جوه الفقرة`,
      l: 1,
      n: "عناصر صغيرة جوه السطر، كل واحد بيقول الكلمة دي إيه (مهمة، متشالة، كود، تاريخ)، مش شكلها إيه",
      pre: [
        { to: "css/مقدمة HTML والـ Tags", why: R`لازم تكون عارف الـ tag والـ attribute والفرق بين عنصر بياخد سطر لوحده وعنصر جوه السطر` },
        { to: "css/semantic HTML", why: R`نفس الفكرة بس على مستوى الصفحة: العنصر بيتختار بمعناه مش بشكله` },
      ],
      goal: [
        R`تختار العنصر الصح لأي كلمة جوه فقرة: [[<strong>]] للمهم، و [[<em>]] للضغطة اللي بتغيّر المعنى، و [[<mark>]] للي ليه علاقة باللي القارئ بيدوّر عليه، و [[<del>]] و [[<ins>]] للتعديل، وتعرف ليه [[<b>]] و [[<i>]] و [[<u>]] و [[<s>]] لسه موجودين ومعناهم إيه النهارده.`,
        R`تكتب تاريخ وسعر واختصار بطريقة البني آدم يقراها والكمبيوتر يفهمها: [[<time datetime>]] و [[<data value>]] و [[<abbr title>]] و [[<dfn>]] و [[<address>]].`,
        R`تعرض كود ومفاتيح كيبورد وناتج برنامج في صفحة: [[<code>]] و [[<pre>]] و [[<kbd>]] و [[<samp>]] و [[<var>]]، وتكتب [[&lt;]] و [[&amp;]] و [[&nbsp;]] في مكانهم.`,
        R`تكتب H₂O و م² وعنوان على كذا سطر واسم ملف طويل من غير ما الصفحة تتكسر على الموبايل: [[<sub>]] و [[<sup>]] و [[<br>]] و [[<wbr>]] و [[<hr>]]، وتعرف [[<ruby>]] و [[<bdo>]] بيتستخدموا إمتى.`,
        R`تثبت كل ده بقياس من المتصفح: الشكل الافتراضي من تاب Computed، والدور من تاب Accessibility، مش بالنظر.`,
      ],
      use: {
        prog: R`أي نص بيتكتب لصفحة (مقال، ووصف منتج، و README، ورسالة خطأ) فيه كلام مهم وكود وتواريخ. ولما تتعلم CSS هتلاقي إن العناصر دي هي اللي بتمسكها عشان تلوّن وتنسّق.`,
        work: R`محرر النصوص في أي لوحة تحكم (زرار B و I) بيطلّع [[<strong>]] و [[<em>]]. وصفحات الأسعار فيها [[<s>]] و [[<small>]]، والمدونات فيها [[<time>]]، ووثائق أي مكتبة مليانة [[<code>]] و [[<kbd>]] و [[<pre>]].`,
        cs: R`الفصل بين المعنى (HTML) والشكل (CSS)، وإزاي نفس النص بيتقدّم لتلات قرّاء: عين، وقارئ شاشة، وبرنامج.`,
      },
      projects: [
        { lvl: 'صغير', dir: "lab-sign", site: 1, pic: "lab-sign", t: R`لافتة تحذير لباب معمل`, what: R`لافتة على باب معمل كيميا في مدرسة متخيلة. اللي هيقراها واقف قدام الباب ومستعجل: لازم يعرف في ثانيتين إيه الممنوع، وإيه أخطر حاجة فيه. المصمم رسم الباب واللافتة والعلامات، وناقص الكلام بعناصره.
• كله جوه [[main]]. أول حاجة [[header]] فيه صورة التحذير و [[h1]] «معمل الكيميا».
• فقرة التحذير: [[strong]] فيه «تحذير:» والممنوع، وجواه [[strong]] تاني على البند الأخطر (الأكل والشرب).
• تلات علامات، كل واحدة [[figure]] فيه صورة و [[figcaption]].
• جملة غسيل الإيد وفيها كلمة واحدة عليها ضغطة ([[em]])، واسم المادة بالإنجليزي ([[i]] بـ [[lang]])، واسمين جهازين بـ [[b]].
• آخر فقرة: المسؤول، بـ [[small]].
من درسي «strong و em» و «mark و small و del و ins».`, tree: R`lab-sign/ | فولدر اللافتة
  index.html | اللافتة نفسها، والملف الوحيد اللي هتكتبه
  css/ | ملفات الشكل
    site.css | الباب واللافتة والألوان، جاهز | بيلوّن العنصر حسب معناه: أي strong خلفيته سودا، والـ strong اللي جواه أحمر
  images/ | الرسومات
    warning.svg | مثلث التحذير، جنب العنوان
    goggles.svg | علامة «البس النضارة» | أزرق ومدوّر: في علامات السلامة الأزرق معناه «لازم تعمل»
    coat.svg | علامة «اقفل البالطو»
    no-food.svg | علامة «ممنوع الأكل» | أحمر وعليه خط: معناه «ممنوع»`, done: R`في تاب Accessibility: دور [[strong]] مرتين (واحد جوه التاني) ودور [[emphasis]] مرة. وفي تاب Computed الـ strong الداخلي وزنه 900 والبرّاني 700. وعلى اللافتة البند الأخطر لوحده على أحمر. ولو شلت سطر الـ [[link]] والصفحة بقت من غير ألوان، لسه مفهوم مين التحذير، لأن كلمة «تحذير» مكتوبة.`, ready: R`فك الفولدر، واعمل جواه [[index.html]] بإيدك. وفي الـ [[head]] حط السطر [[<link rel="stylesheet" href="css/site.css">]]: ده اللي بيقول للمتصفح يجيب التصميم من الملف ده.

~~~css css/site.css
/* تصميم لافتة المعمل: صاج أصفر متسمّر على باب أخضر. الشكل جاي من الـ tags: strong و em و b و i و small. */
:root { --yellow: #f7c51e; --black: #161616; --red: #c4161c; --blue: #1457a8; --door: #4f7466; --door-dark: #3d5b50 }
* { box-sizing: border-box }
html { min-height: 100%; background: linear-gradient(#e4e0d4 0 62%, #8fa39a 62% 63%, #a9bab2 63%) }

/* الباب: برواز، وازاز من فوق، وأوكرة */
body { position: relative; max-width: 940px; min-height: 100vh; margin: 0 auto; padding: 150px 60px 64px; background: linear-gradient(115deg, #0000 40%, #ffffff55 40% 48%, #0000 48% 52%, #ffffff33 52% 55%, #0000 55%) center 26px / calc(100% - 180px) 92px no-repeat, linear-gradient(#bcd3d6, #bcd3d6) center 26px / calc(100% - 180px) 92px no-repeat, linear-gradient(var(--door-dark), var(--door-dark)) center 18px / calc(100% - 164px) 108px no-repeat, var(--door); border: solid #2f463e; border-width: 22px 22px 0; color: var(--black); font: 20px/1.7 "Segoe UI", Tahoma, sans-serif }
body::after { content: ""; position: absolute; top: 46%; inset-inline-end: 14px; width: 20px; height: 96px; border-radius: 10px; background: linear-gradient(90deg, #8d949b, #dfe4e8 45%, #868d94); box-shadow: 0 3px 5px #0006 }
img { display: block; max-width: 100%; height: auto }
h1, p, figure { margin: 0 }

/* اللافتة: أربع مسامير في الأركان، وشريط خطر فوق وتحت */
main { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0 26px; padding: 46px 40px 44px; background: radial-gradient(circle, #8d949b 0 5px, #55595d 6px 7px, #0000 8px) 6px 24px / calc(100% - 28px) calc(100% - 64px), repeating-linear-gradient(-45deg, var(--black) 0 16px, var(--yellow) 16px 32px) top / 100% 20px no-repeat, repeating-linear-gradient(-45deg, var(--black) 0 16px, var(--yellow) 16px 32px) bottom / 100% 20px no-repeat, var(--yellow); border: 3px solid var(--black); border-radius: 12px; box-shadow: 0 10px 22px #0007 }
main > * { grid-column: 1 / -1 }

/* العنوان وجنبه المثلث */
header { display: grid; grid-template-columns: 1fr 170px; align-items: center; gap: 24px; margin-bottom: 14px }
header img { grid-column: 2; grid-row: 1 }
h1 { grid-column: 1; grid-row: 1; font-size: clamp(42px, 7vw, 72px); font-weight: 900; line-height: 1.15 }

/* strong = لوح أسود. و strong جواه = الأخطر، على أحمر */
p > strong { display: block; padding: 16px 22px 18px; background: var(--black); border-radius: 6px; color: #fff; font-size: 27px; line-height: 1.6 }
p > strong strong { display: block; width: fit-content; margin-top: 10px; padding: 2px 16px 4px; background: var(--red) }

/* العلامات */
figure { grid-column: auto; margin: 22px 0 8px; text-align: center; font-weight: 700 }
figure img { width: min(100%, 148px); margin: 0 auto 6px }

/* التعليمات */
main > p ~ p { padding: 12px 0; border-top: 2px solid var(--black) }
em { padding-bottom: 2px; border-bottom: 5px solid var(--red); font-style: normal; font-weight: 700 }
i { font-family: "Times New Roman", serif; font-size: 1.1em }
small { font-weight: 600 }

@media (max-width: 680px) {
  body { padding: 116px 12px 40px; background-size: calc(100% - 50px) 66px, calc(100% - 50px) 66px, calc(100% - 36px) 82px, auto; border-width: 14px 14px 0 }
  body::after { display: none }
  main { gap: 0 12px; padding: 44px 18px 40px }
  header { grid-template-columns: 1fr 86px; gap: 12px }
  p > strong { padding: 14px 14px 16px; font-size: 22px }
  figure { font-size: 16px; line-height: 1.4 }
}
@media print { html, body { background: none; border: 0; padding: 0 } body::after { display: none } main { box-shadow: none; print-color-adjust: exact; -webkit-print-color-adjust: exact } }
~~~

~~~svg images/coat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <circle cx="80" cy="80" r="76" fill="#1457a8"/><circle cx="80" cy="80" r="69" fill="none" stroke="#fff" stroke-width="3"/><path d="M62 30l18 14 18-14 24 12 14 66-18 4-6-30v50H48V82l-6 30-18-4 14-66z" fill="#fff"/><path d="M80 44v88M62 30l18 40 18-40" fill="none" stroke="#1457a8" stroke-width="5"/><path d="M92 92h14v14H92zM54 92h14v14H54z" fill="#1457a8"/><circle cx="86" cy="80" r="2.500" fill="#1457a8"/>
</svg>
~~~

~~~svg images/goggles.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <circle cx="80" cy="80" r="76" fill="#1457a8"/><circle cx="80" cy="80" r="69" fill="none" stroke="#fff" stroke-width="3"/><path d="M44 132c-2-14-4-16-12-26-18-54 12-80 48-80s66 26 48 80c-8 10-10 12-12 26z" fill="#fff"/><path d="M26 68h108v14H26z" fill="#1457a8"/><rect x="40" y="56" width="36" height="34" rx="14" fill="#fff" stroke="#1457a8" stroke-width="8"/><rect x="84" y="56" width="36" height="34" rx="14" fill="#fff" stroke="#1457a8" stroke-width="8"/><path d="M66 112h28" stroke="#1457a8" stroke-width="6" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/no-food.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <circle cx="80" cy="80" r="76" fill="#fff"/><g fill="#161616"><path d="M46 62h36l-6 60H52z"/><path d="M42 54h44v10H42z"/><path d="M66 54l8-26 12 4-2 5-6-2-6 19z"/><path d="M88 92c0-24 40-24 40 0zM88 98h40v7H88zM90 110h36c0 12-4 14-10 14h-16c-6 0-10-2-10-14z"/></g><circle cx="80" cy="80" r="66" fill="none" stroke="#c4161c" stroke-width="16"/><path d="M33 33l94 94" stroke="#c4161c" stroke-width="15"/>
</svg>
~~~

~~~svg images/warning.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 200" width="220" height="200">
  <path d="M110 12L212 188H8z" fill="#161616" stroke="#161616" stroke-width="16" stroke-linejoin="round"/><path d="M110 30L194 176H26z" fill="#f7c51e"/>
  <path d="M96 78h28M102 78v34l-26 44h68l-26-44V78" fill="none" stroke="#161616" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M90 134h40l12 21H78z" fill="#161616"/><circle cx="110" cy="60" r="4" fill="#161616"/><circle cx="105" cy="66" r="3" fill="#161616"/>
</svg>
~~~`, sol: R`~~~live 900 1150 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>معمل الكيميا: تعليمات الدخول</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <main>
    <header>
      <img src="images/warning.svg" alt="علامة تحذير: دورق كيميا بيفور" width="220" height="200">
      <h1>معمل الكيميا</h1>
    </header>
    <p><strong>تحذير: ممنوع الدخول من غير نضارة وبالطو. <strong>وممنوع الأكل والشرب نهائي.</strong></strong></p>
    <figure>
      <img src="images/goggles.svg" alt="" width="160" height="160">
      <figcaption>البس النضارة</figcaption>
    </figure>
    <figure>
      <img src="images/coat.svg" alt="" width="160" height="160">
      <figcaption>اقفل البالطو</figcaption>
    </figure>
    <figure>
      <img src="images/no-food.svg" alt="" width="160" height="160">
      <figcaption>سيب الأكل برّه</figcaption>
    </figure>
    <p>اغسل إيدك <em>قبل</em> ما تخرج، مش بعد ما توصل الفصل.</p>
    <p>الزجاجة الزرقا فيها <i lang="en">copper sulfate</i>: متتلمسش بالإيد.</p>
    <p>مكان <b>طفاية الحريق</b> و <b>دش الطوارئ</b> جنب الباب على طول.</p>
    <p><small>المسؤول: أ. هشام، أوضة ١٢.</small></p>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** لافتة صفرا متعلّقة على باب المعمل. التحذير على أسود، والبند الأخطر جواه على أحمر. وتحته تلات علامات، وبعدهم التعليمات العادية، والمسؤول بخط صغير تحت خالص.

**ليه كده:**

- التحذير كله [[strong]] (خطورة)، ومنع الأكل [[strong]] تاني جواه: في معمل كيميا ده أخطر بند، والمواصفة بتقول إن كل [[strong]] زيادة درجة أهمية أعلى. المتصفح نفسه بيتقّل الداخلي من 700 لـ 900، والتصميم هنا زوّد عليه الأحمر.
- «قبل» عليها [[em]]: هي اللي بتفرّق المعنى، والجملة مكتوب فيها المقابل («مش بعد»).
- اسم المادة [[i]] بـ [[lang="en"]]: مصطلح بلغة تانية، وقارئ الشاشة هينطقه بالإنجليزي.
- الطفاية والدش [[b]]: حاجتين عايز العين تلقطهم، من غير ما يبقوا «تحذير».
- المسؤول [[small]]: ملحوظة جانبية قصيرة.
- صور العلامات التلاتة [[alt=""]]: الـ [[figcaption]] تحت كل واحدة بيقول نفس الكلام، ولو كتبته في الـ [[alt]] كمان هيتقري مرتين. ومثلث التحذير عليه [[alt]] مكتوب، لأن مفيش كلام تحته.

**جرّب بنفسك:** لفّ فقرات غسيل الإيد والزجاجة والطفاية كل واحدة في [[strong]]. اللافتة هتبقى أربع مربعات سودا تحت بعض، ومش هتعرف تبدأ منين. لما كل حاجة مهمة، مفيش حاجة مهمة. رجّعها زي ما كانت.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| البند الأخطر أسود زي الباقي | الـ [[strong]] التاني اتكتب بعد الأول مش جواه. في Computed الاتنين 700 | [[</strong>]] الأولانية تتنقل لآخر الجملة، بعد الداخلي ما يتقفل |
| علامة مكسورة مكان الصورة | المسار غلط، زي [[goggles.svg]] من غير الفولدر | [[images/goggles.svg]] |
| الصفحة بيضا وبخط قديم | سطر الـ [[link]] ناقص، أو [[index.html]] اتعمل برّه الفولدر | الملف جنب فولدر [[css]] بالظبط |

~~~text الناتج (Chrome 159)
strong: 2 (700 ثم 900)   em: 1   i: 1 (lang = en)   b: 2   small: 1   figure: 3
الأدوار: main  heading  image  strong  strong  figure ×3  emphasis
من غير التصميم: الـ small حجمه 13.3333px، والـ strong الداخلي برضه 900
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'صغير', dir: "shortcuts-card", site: 1, pic: "shortcuts-card", t: R`كارت اختصارات كيبورد`, what: R`كارت مطوي لمحرر نصوص متخيل اسمه «قلم»، يتطبع ويتحط جنب الكيبورد. الوش اليمين عن البرنامج، والشمال الاختصارات، وتحت القلم الرصاص ملحوظات الاستخدام.
• [[header]]: [[h1]]، وفقرة، وصورة المحرر.
• قسمين [[section]]: «الملف» و «التعديل»، كل واحد [[h2]] وتحته الاختصارات. كل اختصار فقرة: المفاتيح [[kbd]] جوه [[kbd]]، وبعدها بيعمل إيه.
• [[hr]] (هو القلم الرصاص)، وبعده تلات فقرات: أمر بيتكتب ([[kbd]]) واسم ملف الإعدادات ([[code]])، والرسالة اللي بتطلع لما الحفظ ينجح ([[samp]])، واختصار [[abbr]] مفكوك.
من درسي «code و pre و kbd» و «abbr و dfn و time». لما تتعلم القوايم في الوحدة الجاية، الاختصارات هتبقى قايمة.`, tree: R`shortcuts-card/ | فولدر الكارت
  index.html | الكارت كله
  css/ | ملفات الشكل
    site.css | الورقة المطوية وشكل المفاتيح، جاهز | بيرسم الزرار على kbd اللي جوه kbd بس، فلازم المفاتيح تبقى متداخلة عشان تظهر
  images/ | الرسومات
    editor.svg | المحرر وهو مفتوح، وفوقه قايمة الأوامر
    pencil.svg | القلم الرصاص، التصميم بيحطه مكان الـ hr`, done: R`كل مفتاح لوحده باين زرار كيبورد، والزاد بين المفاتيح برّه الأزرار. والصفحة فيها ٢٠ [[kbd]] و [[code]] واحد و [[samp]] واحد. وعلى عرض 360 مفيش scroll أفقي. ولو شلت سطر الـ [[link]]، كل النص الإنجليزي ده لسه بخط monospace حجمه 13px.`, ready: R`فك الفولدر واعمل جواه [[index.html]]، وفي الـ [[head]] سطر التصميم [[<link rel="stylesheet" href="css/site.css">]]. اكتب أول اختصار وافتح الصفحة: لو المفاتيح طلعت زراير، كرّر الباقي.

~~~css css/site.css
/* كارت اختصارات محرر «قلم»: ورقة مقوّى على مكتب، ومفاتيح كيبورد حقيقية. المفتاح = kbd جوه kbd. */
:root { --desk: #33373c; --card: #fbfaf7; --orange: #a8470f; --ink: #26292d; --soft: #5a6068; --line: #d9d5cc }
* { box-sizing: border-box }
html { min-height: 100%; background: linear-gradient(#ffffff0a 1px, #0000 1px) 0 0 / 100% 28px, linear-gradient(90deg, #ffffff0a 1px, #0000 1px) 0 0 / 28px 100%, var(--desk) }
body { max-width: 1100px; margin: 0 auto; padding: 44px 24px 60px; color: var(--ink); font: 18px/1.75 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }

/* الكارت: مقسوم نصين زي المطوية */
main { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 0 76px; padding: 40px 44px 46px; background: linear-gradient(90deg, #0000 calc(50% - 1px), #c9c4b8 calc(50% - 1px) calc(50% + 1px), #0000 calc(50% + 1px)), linear-gradient(90deg, #0000 40%, #e9e5da 50%, #0000 50%), var(--card); border-radius: 6px; box-shadow: 0 2px 0 #cfcabd, 0 26px 40px #0007 }

/* الغلاف: العنوان وصورة المحرر */
header { grid-row: 1 / span 2; align-self: start }
h1 { font-size: clamp(38px, 5vw, 58px); font-weight: 900; line-height: 1.2 }
header p { margin: 10px 0 22px; color: var(--soft); font-size: 20px }
header img { width: 100% }

/* مجموعة اختصارات: الكلام في ناحية ومفاتيحه في ناحية */
h2 { padding: 8px 0 6px; border-bottom: 4px solid var(--ink); font-size: 22px }
section + section { margin-top: 22px }
section p { display: flex; flex-direction: row-reverse; align-items: center; justify-content: space-between; gap: 14px; padding: 9px 0; border-bottom: 1px solid var(--line) }

/* kbd برّه = اللي بتكتبه أو الاختصار كله. kbd جواه = مفتاح واحد */
kbd, code, samp { font-family: Consolas, "Courier New", monospace; font-size: 16px; direction: ltr; unicode-bidi: isolate }
section kbd { display: inline-flex; align-items: center; gap: 7px; color: var(--soft); white-space: nowrap }
kbd kbd { display: inline-block; min-width: 38px; padding: 3px 10px 5px; background: #fff; border: 1px solid #9fa5ac; border-bottom-width: 5px; border-radius: 7px; color: var(--ink); font-weight: 700; text-align: center }
hr { grid-column: 1 / -1; width: calc(100% + 88px); height: 48px; margin: 34px -44px 26px; border: 0; background: url("../images/pencil.svg") 82% 50% / auto 34px no-repeat, linear-gradient(#ece8de, #ece8de) }

/* تحت القلم: ملحوظات */
hr ~ p { align-self: start; padding-inline-start: 18px; border-inline-start: 5px solid #e8762c }
hr ~ p:last-child { margin-top: 18px; color: var(--soft) }
hr ~ p kbd { padding: 2px 8px; background: #f8e6d9; color: var(--orange); font-weight: 700 }
code { color: var(--orange); font-weight: 700 }
samp { padding: 3px 12px; background: var(--ink); border-radius: 4px; color: #a9e0c6 }
abbr { text-decoration: none; font-weight: 700 }

@media (max-width: 820px) {
  body { padding: 18px 12px 36px }
  main { grid-template-columns: minmax(0, 1fr); padding: 26px 20px 30px; background: var(--card) }
  header { grid-row: auto; margin-bottom: 26px }
  hr { width: calc(100% + 40px); margin-inline: -20px; background-size: auto 26px, auto }
  hr ~ p + p { margin-top: 18px }
}
@media (max-width: 380px) { section p { gap: 8px; font-size: 16px } kbd kbd { min-width: 32px; padding-inline: 7px } section kbd { gap: 4px } }
@media print { html { background: none } body { padding: 0 } main { box-shadow: none } }
~~~

~~~svg images/editor.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 400" width="620" height="400">
  <rect width="620" height="400" rx="12" fill="#26292d"/><path d="M12 0h596a12 12 0 0 1 12 12v28H0V12A12 12 0 0 1 12 0z" fill="#3a3e44"/><g fill="#8b929a"><circle cx="24" cy="20" r="6"/><circle cx="44" cy="20" r="6"/><circle cx="64" cy="20" r="6"/></g><path d="M250 13h120v14H250z" fill="#5a6068"/>
  <path d="M0 40h58v330H0z" fill="#1d1f22"/><g fill="#5a6068"><path d="M20 66h18v6H20zM20 94h18v6H20zM20 122h18v6H20zM20 150h18v6H20zM20 178h18v6H20zM20 206h18v6H20zM20 234h18v6H20zM20 262h18v6H20zM20 290h18v6H20z"/></g>
  <g stroke-width="10" stroke-linecap="round"><path d="M82 69h120M330 97h60M112 125h80M112 293h130" stroke="#f39a5c"/><path d="M222 69h170M112 97h190M212 125h230M142 153h120M142 237h180M262 293h90" stroke="#aeb6bf"/><path d="M412 97h70M282 153h90M142 265h70" stroke="#7fc4a8"/></g>
  <rect x="150" y="104" width="380" height="150" rx="8" fill="#fbfaf7"/><rect x="150" y="104" width="380" height="42" rx="8" fill="#e8762c"/><path d="M174 125h110" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M294 114v22" stroke="#26292d" stroke-width="4"/><path d="M162 156h356v28H162z" fill="#f4d9c3"/><g stroke="#4b5057" stroke-width="8" stroke-linecap="round"><path d="M178 170h150M178 203h190M178 233h120"/></g><g stroke="#aeb6bf" stroke-width="8" stroke-linecap="round"><path d="M466 170h34M452 203h48M470 233h30"/></g>
  <path d="M0 370h620v18a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#e8762c"/><path d="M26 384l7 8 13-15" fill="none" stroke="#26292d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 385h52M540 385h54" stroke="#26292d" stroke-width="8" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/pencil.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 60" width="900" height="60">
  <path d="M96 6h690v48H96z" fill="#e8762c"/><path d="M96 6h690v14H96z" fill="#f39a5c"/><path d="M96 40h690v14H96z" fill="#c4591a"/><path d="M786 6h34v48h-34z" fill="#b9bec4"/><path d="M794 6v48M806 6v48" stroke="#7f868e" stroke-width="4"/><path d="M820 8h44a14 14 0 0 1 14 14v16a14 14 0 0 1-14 14h-44z" fill="#e79a9a"/><path d="M96 6L16 30l80 24c10-8 10-16 2-18 8-4 8-8 0-12 8-4 8-10-2-18z" fill="#f0cfa0"/><path d="M42 22L10 30l32 8c4-6 4-10 0-16z" fill="#26292d"/><path d="M560 24h90v12h-90z" fill="#fbe3cf"/>
</svg>
~~~`, sol: R`~~~live 700 1150 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اختصارات محرر قلم</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <main>
    <header>
      <h1>اختصارات «قلم»</h1>
      <p>اطبع الكارت وحطه جنب الكيبورد. بعد أسبوع مش هتحتاجه.</p>
      <img src="images/editor.svg" alt="محرر قلم: ملف مفتوح، وفوقه قايمة الأوامر، وتحت شريط الحالة" width="620" height="400">
    </header>
    <section>
      <h2>الملف</h2>
      <p><kbd><kbd>Ctrl</kbd>+<kbd>S</kbd></kbd> حفظ</p>
      <p><kbd><kbd>Ctrl</kbd>+<kbd>P</kbd></kbd> افتح ملف باسمه</p>
    </section>
    <section>
      <h2>التعديل</h2>
      <p><kbd><kbd>Ctrl</kbd>+<kbd>Z</kbd></kbd> تراجع</p>
      <p><kbd><kbd>Alt</kbd>+<kbd>↑</kbd></kbd> حرّك السطر لفوق</p>
      <p><kbd><kbd>Ctrl</kbd>+<kbd>F</kbd></kbd> بحث في الملف</p>
      <p><kbd><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd></kbd> قايمة الأوامر</p>
    </section>
    <hr>
    <p>من قايمة الأوامر اكتب <kbd>open settings</kbd> عشان تفتح الملف <code>qalam.json</code>.</p>
    <p>لما الحفظ ينجح هتشوف تحت: <samp>Saved</samp></p>
    <p>الاختصارات دي لنظام Windows. على macOS (<abbr>Mac</abbr>) بدّل Ctrl بـ Cmd.</p>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** كارت متني من النص على مكتب غامق. الاختصارات صفوف: الكلام على اليمين والزراير على الشمال. وتحتهم قلم رصاص، وبعده الملحوظات.

**ليه كده:**

- [[kbd]] جوه [[kbd]]: الخارجي الاختصار كله، وكل داخلي مفتاح واحد (مثال المواصفة). والتصميم بيرسم الزرار على الداخلي بس، لأن الخارجي مش زرار.
- علامة [[+]] برّه المفاتيح الداخلية: هي مش مفتاح بيتداس.
- [[open settings]] [[kbd]] مش [[code]]: المستخدم هو اللي هيكتبها. وباينة ملوّنة مش زرار، لأنها [[kbd]] لوحدها.
- [[qalam.json]] اسم ملف، يعني [[code]]. و [[Saved]] البرنامج هو اللي بيعرضها، يعني [[samp]].
- [[hr]]: فوقه الاختصارات وتحته ملحوظات عن الاستخدام. الموضوع اتغيّر ومفيش عنوان جديد.
- «Mac» اختصار مفكوك قبله في النص («macOS»)، فالـ [[abbr]] من غير [[title]].
- الوصف في الـ [[alt]] بتاع صورة المحرر بيقول فيها إيه، لأن الصورة بتورّي حاجة مش مكتوبة في الكارت.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| اختصار باين كلام رفيع من غير زراير | [[<kbd>Ctrl+S</kbd>]] واحدة لكل حاجة. مش غلط في المواصفة، بس التصميم مبيعرفش كل مفتاح فين | كل مفتاح [[kbd]] لوحده، والكل جوه [[kbd]] |
| الزاد جوه الزرار | [[<kbd>Ctrl+</kbd>]] | الـ [[+]] بين القفلة والفتحة: [[</kbd>+<kbd>]] |
| العربي والسهم طلعوا رموز زي [[ط§ظ„]] | المتصفح بيقرا الملف بترميز غير اللي اتحفظ بيه: [[<meta charset="utf-8">]] ناقصة أو مكتوب فيها ترميز تاني | السطر ده أول حاجة في الـ [[head]]، وفي VS Code تحت على اليمين مكتوب UTF-8 |

~~~text الناتج (Chrome 159)
kbd: 20 (٦ خارجيين + ١٣ مفتاح + أمر واحد)   code: 1   samp: 1   abbr: 1   hr: 1
section: 2   h1: 1   h2: 2
من غير التصميم: kbd و code و samp   font-family = monospace   font-size = 13px
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'متوسط', dir: "coffee-product", site: 1, pic: "coffee-product", t: R`صفحة عرض منتج في متجر بن`, what: R`«بُن الصباح» (متجر متخيل) بيبيع بن يمني عليه عرض لآخر السنة. صفحة السلة جاهزة، والناقص صفحة المنتج: [[index.html]].
• هيدر المتجر: لينك باللوجو والاسم، ولينك للسلة. انقله من [[cart.html]].
• [[main]] فيه [[figure]] بصورة الكيس، وبعده [[article]] فيه كل كلام المنتج، وبعده [[aside]] بطرق التحضير.
• في الـ [[article]] بالترتيب: [[h1]]، وكود المنتج في [[<data value>]] ومعاه الوزن بـ [[&nbsp;]] بين الرقم والوحدة، ودرجة التحميص وعليها حاشية بـ [[sup]] ولينك، والسعر القديم [[s]] والجديد [[strong]]، وميعاد نهاية العرض بـ [[<time datetime>]] بفرق التوقيت، وملحوظة [[small]] عن الضريبة والشحن.
• بعدهم [[form]] بيروح للسلة: اختيار الطحنة وزرار «أضف للسلة». وفي الآخر [[hr]] ونص الحاشية.
• الفوتر فيه التواصل في [[address]].
من دروس الوحدة كلها ومن «a و button».`, tree: R`coffee-product/ | فولدر المتجر
  index.html | صفحة المنتج، اللي هتكتبها
  cart.html | السلة، جاهزة | الزرار لازم يوصّل لحتة حقيقية، والسلة هي اللي بعده
  css/ | ملفات الشكل
    site.css | تصميم المتجر، والصفحتين بيشاوروا عليه
  images/ | الصور
    logo.svg | اللوجو، في الهيدر
    bag.svg | كيس البن والشمس وراه، صورة المنتج
    cups.svg | الفناجين التلاتة، فوق طرق التحضير`, done: R`[[document.querySelector('time').dateTime]] بيرجّع تاريخ فيه [[+02:00]]، و [[document.querySelector('data').value]] بيرجّع الكود، والسعر القديم دوره [[deletion]]. رقم الحاشية بينزّلك للملحوظة و «ارجع» بيطلّعك، والزرار بيوصّل للسلة. وعلى 360 مفيش scroll أفقي و «٢٥٠ جم» مبتتفصلش على سطرين.`, ready: R`الزرار بينزّل فولدر المتجر وفيه السلة شغالة. افتح [[cart.html]] الأول: الهيدر والفوتر فيها هما نفسهم في صفحتك. وبعدين اعمل [[index.html]] جنبها.

~~~css css/site.css
/* تصميم بُن الصباح: شمس طالعة ورا كيس البن. كل قاعدة بتمسك tag أو attribute، ومفيش classes. */
:root { --plum: #3c1f33; --apricot: #f08a4b; --sun: #ffcf5c; --rose: #b23a34; --cream: #fff3e6; --soft: #6d4a5f; --line: #ecd2bd }
* { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--cream); color: var(--plum); font: 18px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
a { color: var(--rose) }
:focus-visible { outline: 3px solid var(--rose); outline-offset: 3px }

body > header { display: flex; align-items: center; justify-content: space-between; padding: 14px max(20px, calc(50% - 580px)); background: var(--plum) }
body > header a { display: flex; align-items: center; gap: 12px; color: #fff; text-decoration: none }
body > header a:first-child { font: 700 27px/1.4 "Times New Roman", "Noto Naskh Arabic", serif }
body > header img { width: 44px }
body > header a:last-child { padding: 5px 20px; border: 2px solid var(--sun); border-radius: 22px; color: var(--sun); font-size: 16px }
body > header :focus-visible { outline-color: #fff }

/* صورة المنتج على ناحية، وكل الكلام على الناحية التانية */
main { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto 1fr; width: 100% }
main > figure { position: relative; margin: 0; background: var(--apricot) }
main > figure img { width: 100%; height: 100%; min-height: 560px; object-fit: cover; object-position: 50% 100% }
article { padding: 46px max(20px, calc(50vw - 580px)) 40px 56px }
article { padding-inline: max(20px, calc(50vw - 580px)) 56px }
figure ~ article { padding-inline: 56px max(20px, calc(50vw - 580px)) }
h1 { font: 700 clamp(44px, 5.4vw, 68px)/1.2 "Times New Roman", "Noto Naskh Arabic", serif }
h1 + p { margin: 6px 0 20px; color: var(--soft); font-size: 17px }
data { font-family: Consolas, monospace; font-weight: 700 }
p:has(> s) { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px }
s { color: var(--soft); text-decoration-color: var(--rose); text-decoration-thickness: 2px }
p > strong { color: var(--rose); font-size: 40px; font-weight: 900; line-height: 1.3 }
time { font-weight: 700; border-bottom: 3px solid var(--sun) }
small { color: var(--soft); font-size: 16px }
em { font-style: normal; font-weight: 700 }
sup { line-height: 0 }
sup a { text-decoration: none }

/* الشرا */
form { display: flex; flex-wrap: wrap; align-items: end; gap: 14px; margin: 22px 0; padding: 20px 0; border-top: 2px solid var(--plum) }
label { display: block; font-weight: 700 }
select { min-width: 190px; padding: 11px 12px; border: 2px solid var(--plum); border-radius: 6px; background: #fff; color: inherit; font: inherit }
button { flex: 1; min-width: 190px; padding: 12px 26px; border: 2px solid var(--plum); border-radius: 6px; background: var(--plum); color: #fff; font: inherit; font-weight: 700; cursor: pointer }
button:hover { background: var(--rose); border-color: var(--rose) }
hr { height: 0; margin: 6px 0 12px; border: 0; border-top: 2px dotted var(--soft) }

/* طرق التحضير: شريط بعرض الصفحة */
aside { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px 30px; padding: 0 max(20px, calc(50% - 400px)) 40px; background: linear-gradient(var(--plum), var(--plum)) 0 calc(min(800px, 100vw - 40px) * .2) / 100% calc(min(800px, 100vw - 40px) * .045) no-repeat, #ffe2c7 }
aside img { grid-column: 1 / -1; width: 100%; margin-bottom: 12px }
aside p { text-align: center }
aside b { display: block; font-size: 22px }

/* السلة: صفحة من غير صورة */
main:not(:has(figure)) { display: block; width: min(720px, 100% - 32px); margin: 56px auto; padding: 0 }
main:not(:has(figure)) article { padding: 40px; background: #fff; border-top: 14px solid var(--apricot) }
main:not(:has(figure)) p { margin-top: 14px }

body > footer { padding: 30px max(20px, calc(50% - 580px)); background: var(--plum); color: #f4dfd0 }
address { font-style: normal }
body > footer a { color: var(--sun) }

@media (max-width: 820px) {
  main { grid-template-columns: minmax(0, 1fr) }
  main > figure img { height: 400px; min-height: 0 }
  figure ~ article { padding: 28px 20px }
  aside { gap: 6px 10px; padding-inline: 14px }
  aside p { font-size: 15px; line-height: 1.6 }
  aside b { font-size: 18px }
}
~~~

~~~html cart.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>السلة | بُن الصباح</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> بُن الصباح</a>
    <a href="cart.html">السلة</a>
  </header>
  <main>
    <article>
      <h1>في السلة</h1>
      <p>بن يمني محمّص، ٢٥٠&nbsp;جم</p>
      <p>الحساب <strong>٢٦٠ جنيه</strong></p>
      <p><small>الشحن بيتحسب لما تكتب العنوان.</small></p>
      <p><a href="index.html">كمّل تسوّق</a></p>
    </article>
  </main>
  <footer>
    <address>
      بُن الصباح<br>
      <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a><br>
      <a href="mailto:hello@example.test">hello@example.test</a>
    </address>
  </footer>
</body>
</html>
~~~

~~~svg images/bag.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 680" width="640" height="680">
  <rect width="640" height="680" fill="#f08a4b"/><g fill="#f49a5f"><path d="M320 470L1079 503L1079 437z"/><path d="M320 470L1073 371L1062 306z"/><path d="M320 470L1045 241L1022 179z"/><path d="M320 470L994 119L961 62z"/><path d="M320 470L923 7L880 -43z"/><path d="M320 470L833 -90L783 -133z"/><path d="M320 470L728 -171L671 -204z"/><path d="M320 470L611 -232L549 -255z"/><path d="M320 470L484 -272L419 -283z"/><path d="M320 470L353 -289L287 -289z"/><path d="M320 470L221 -283L156 -272z"/><path d="M320 470L91 -255L29 -232z"/><path d="M320 470L-31 -204L-88 -171z"/><path d="M320 470L-143 -133L-193 -90z"/><path d="M320 470L-240 -43L-283 7z"/><path d="M320 470L-321 62L-354 119z"/><path d="M320 470L-382 179L-405 241z"/><path d="M320 470L-422 306L-433 371z"/><path d="M320 470L-439 437L-439 503z"/></g><circle cx="320" cy="470" r="250" fill="#ffcf5c"/><path d="M0 560q160-50 320-20t320-10v150H0z" fill="#d9574f"/><path d="M0 606q200-44 640-6v80H0z" fill="#3c1f33"/>
  <path d="M196 170h248l22 440q-146 26-292 0z" fill="#fff3e6"/><path d="M196 170h248l3 52H193z" fill="#3c1f33"/><path d="M190 120h260v56H190z" fill="#5a3049"/><path d="M190 138h260" stroke="#ffcf5c" stroke-width="5"/><path d="M444 170l22 440q-18 4-34 5l-22-445z" fill="#f0d9c4"/>
  <circle cx="312" cy="380" r="78" fill="#f08a4b"/><path d="M234 380a78 78 0 0 1 156 0z" fill="#ffcf5c"/><path d="M234 396h156M242 414h140M258 432h108" stroke="#fff3e6" stroke-width="7"/><path d="M252 266h120M276 288h72" stroke="#3c1f33" stroke-width="11" stroke-linecap="round"/><path d="M238 500h148M262 524h100" stroke="#d9574f" stroke-width="8" stroke-linecap="round"/><path d="M230 556h164" stroke="#3c1f33" stroke-width="5"/>
  <g transform="translate(120 618) rotate(20) scale(1)"><ellipse rx="24" ry="16" fill="#5b2f28"/><path d="M-22 2c14-12 28 10 44-4" fill="none" stroke="#2c1420" stroke-width="4"/></g><g transform="translate(84 650) rotate(-30) scale(1.1)"><ellipse rx="24" ry="16" fill="#5b2f28"/><path d="M-22 2c14-12 28 10 44-4" fill="none" stroke="#2c1420" stroke-width="4"/></g><g transform="translate(154 654) rotate(60) scale(1)"><ellipse rx="24" ry="16" fill="#5b2f28"/><path d="M-22 2c14-12 28 10 44-4" fill="none" stroke="#2c1420" stroke-width="4"/></g><g transform="translate(520 634) rotate(-16) scale(1.1)"><ellipse rx="24" ry="16" fill="#5b2f28"/><path d="M-22 2c14-12 28 10 44-4" fill="none" stroke="#2c1420" stroke-width="4"/></g><g transform="translate(566 656) rotate(30) scale(1)"><ellipse rx="24" ry="16" fill="#5b2f28"/><path d="M-22 2c14-12 28 10 44-4" fill="none" stroke="#2c1420" stroke-width="4"/></g>
</svg>
~~~

~~~svg images/cups.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 220" width="900" height="220">
  <rect width="900" height="220" fill="#ffe2c7"/><path d="M0 176h900v44H0z" fill="#3c1f33"/>
  <g transform="translate(150 0)"><path d="M-62 78H62v44c0 34-24 54-62 54s-62-20-62-54z" fill="#fff"/><path d="M62 90c34-6 40 44-4 50" fill="none" stroke="#fff" stroke-width="12"/><path d="M-52 78h104v10H-52z" fill="#5b2f28"/><path d="M-22 60c-10-14 10-20 0-36M16 60c-10-14 10-20 0-36" fill="none" stroke="#d9574f" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(450 0)"><path d="M-62 78H62v44c0 34-24 54-62 54s-62-20-62-54z" fill="#fff"/><path d="M62 90c34-6 40 44-4 50" fill="none" stroke="#fff" stroke-width="12"/><path d="M-52 78h104v10H-52z" fill="#7d4532"/><path d="M-22 60c-10-14 10-20 0-36M16 60c-10-14 10-20 0-36" fill="none" stroke="#d9574f" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(750 0)"><path d="M-62 78H62v44c0 34-24 54-62 54s-62-20-62-54z" fill="#fff"/><path d="M62 90c34-6 40 44-4 50" fill="none" stroke="#fff" stroke-width="12"/><path d="M-52 78h104v10H-52z" fill="#a5633d"/><path d="M-22 60c-10-14 10-20 0-36M16 60c-10-14 10-20 0-36" fill="none" stroke="#d9574f" stroke-width="6" stroke-linecap="round"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#ffcf5c"/><path d="M0 30h56a28 28 0 0 1-56 0z" fill="#3c1f33"/><path d="M14 30a14 14 0 0 1 28 0z" fill="#d9574f"/><path d="M12 38h32M17 45h22" stroke="#ffcf5c" stroke-width="3"/>
</svg>
~~~`, sol: R`**اكتب بالترتيب ده:** الهيدر والفوتر من [[cart.html]]، وبعدين كلام المنتج كفقرات عادية، وبعدين عدّي على كل فقرة وحط العنصر اللي بيقول معناها. الفورم آخر حاجة.

~~~live 860 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>بن يمني محمّص | بُن الصباح</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> بُن الصباح</a>
    <a href="cart.html">السلة</a>
  </header>
  <main>
    <figure>
      <img src="images/bag.svg" alt="كيس بن وراه شمس طالعة، وحواليه حبوب بن" width="640" height="680">
    </figure>
    <article>
      <h1>بن يمني محمّص</h1>
      <p>كود المنتج: <data value="SKU-4471">٤٤٧١</data>. الوزن: ٢٥٠&nbsp;جم.</p>
      <p>تحميص وسط<sup id="ref-roast"><a href="#note-roast">[1]</a></sup>، بطعم شوكولاتة <em>خفيف</em> من غير مرارة.</p>
      <p>قبل العرض <s>٣٢٠ جنيه</s> ودلوقتي <strong>٢٦٠ جنيه</strong></p>
      <p>العرض ساري لحد <time datetime="2026-12-31T23:59+02:00">آخر يوم في ديسمبر ٢٠٢٦</time>.</p>
      <p><small>السعر شامل الضريبة ومش شامل الشحن.</small></p>
      <form action="cart.html">
        <p>
          <label for="grind">الطحنة</label>
          <select id="grind" name="grind">
            <option>كنكة (ناعم)</option>
            <option>فلتر (وسط)</option>
            <option>حبوب زي ما هي</option>
          </select>
        </p>
        <button>أضف للسلة</button>
      </form>
      <hr>
      <p id="note-roast"><small>[1] التحميص الوسط بيخلّص عند حوالي ٢١٠ درجة. <a href="#ref-roast">ارجع</a></small></p>
    </article>
    <aside>
      <img src="images/cups.svg" alt="" width="900" height="220">
      <p><b>كنكة</b> معلقة لكل فنجان، على نار هادية</p>
      <p><b>فلتر</b> ١٥&nbsp;جم لكل ٢٥٠&nbsp;مل مية</p>
      <p><b>فرنساوي</b> ٤ دقايق وبعدين انزل بالمكبس</p>
    </aside>
  </main>
  <footer>
    <address>
      بُن الصباح<br>
      <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a><br>
      <a href="mailto:hello@example.test">hello@example.test</a>
    </address>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** الكيس وراه شمس طالعة مالي نص الشاشة، وجنبه الاسم والسعر القديم مشطوب والجديد أكبر حاجة بعد الاسم. وتحت، تلات فناجين وطريقة كل واحد.

**ليه كده:**

- [[data]]: القارئ شايف «٤٤٧١»، وأي سكربت (سلة، أو تتبّع) يقرا [[SKU-4471]] من [[value]].
- [[s]] مش [[del]]: السعر مبقاش ساري، محدش عدّل مستند. وجنبه «قبل العرض» بالكلام، عشان اللي مش شايف الشطبة يفهم.
- السعر الجديد [[strong]]: دي أهم معلومة في الصفحة للي بيشتري. والتصميم كبّرها عشان هي [[strong]]، من غير ما تقوله.
- [[time]] بفرق التوقيت: نهاية العرض لحظة محددة، والزبون ممكن يكون في بلد تانية.
- [[small]] لملحوظة الضريبة: small print بالمعنى الحرفي. وجملة قصيرة، مش فقرة شروط.
- [[&nbsp;]]: ضيّقت الفقرة بكسل بكسل من 300 لـ 60. بمسافة عادية «٢٥٠» و «جم» اتفرّقوا على سطرين في ٥٨ عرض مختلف، ومع [[&nbsp;]] ولا مرة.
- الحاشية [[sup]] ولينك رايح جاي. و [[hr]] قبل الحواشي.
- أسامي طرق التحضير [[b]]: كلمة بتتلقط بالعين في أول السطر، من غير أهمية زيادة.
- [[address]] في الـ [[footer]]: معلومات التواصل مع صاحب الصفحة. ورقم التليفون [[dir="ltr"]].

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| السعر الجديد صغير وعليه أصفر فاقع | [[<mark>]] «عشان يبان». دي للي ليه علاقة ببحث أو مرجع | السعر «مهم»، يعني [[strong]] |
| رقم الحاشية مبيعملش حاجة | الـ [[href]] فيه [[#note-roast]] والـ [[id]] مكتوب غيره | الاتنين زي بعض، والـ [[#]] في الـ [[href]] بس |
| الزرار مبيودّيش للسلة | الـ [[<button>]] برّه الـ [[<form>]]، أو عليه [[type="button"]] | جوه الفورم ومن غير [[type]]: بيبقى زرار إرسال |

~~~text الناتج (Chrome 159)
time.dateTime = 2026-12-31T23:59+02:00
data.value    = SKU-4471
s: الدور = deletion     strong: 1     small: 2     sup: 1     address: 1 (الدور = group)
الحرف بين «٢٥٠» و «جم»: كوده 160
الزرار بيوصّل لـ cart.html?grind=…  (الطحنة اللي اخترتها، مكتوبة بترميز الروابط)
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'متوسط', dir: "changelog", site: 1, pic: "changelog", t: R`سجل تغييرات (changelog) لتطبيق`, what: R`صفحة «إيه الجديد» لتطبيق ملاحظات متخيل اسمه «دفتر». أي برنامج ليه صفحة زي دي، واللي بيفتحها عاوز يعرف حاجتين: إيه اتغيّر من آخر نسخة عنده، وفيه حاجة هتكسر شغله ولا لأ. المصمم عملها كراسة، وكل إصدار ليه لسان ملوّن على الحرف.
• [[header]] بشعار التطبيق و [[h1]]، وفي أول الـ [[main]] فقرة بتشرح الترتيب.
• كل إصدار [[<article>]]: [[h2]] برقم الإصدار، وتاريخه بـ [[<time>]]، وفقرات باللي اتغيّر. الأحدث فوق.
• 2.0 فيه تحذير [[strong]] لأنه بيغيّر مكان ملف الإعدادات، وصورة البحث الجديد، وجملة اتصحّحت بعد النشر: [[del]] و [[ins]] عليهم [[datetime]] و [[cite]].
• 1.5 فيه اختصار كيبورد جديد ([[kbd]]) واسم إعداد وقيمته ([[code]]). و 1.4 فيه رسالة خطأ اتصلّحت ([[samp]]).
• وصفحة تانية صغيرة [[fixes.html]] مكتوب فيها التصحيح بتفاصيله: الـ [[cite]] بيشاور عليها.`, tree: R`changelog/ | فولدر السجل
  index.html | سجل التغييرات | الاسم index لأن دي أول صفحة اللي بيفتح الفولدر عاوزها
  fixes.html | تصحيحات السجل، كل واحد article بـ id | صفحة لوحدها: اللي بيقرا الجديد مش محتاج تفاصيل كل غلطة قديمة
  css/ | ملفات الشكل
    site.css | الكراسة والهامش والألسنة، جاهز
  images/ | الرسومات
    logo.svg | شعار «دفتر»، في الهيدر
    search.svg | شاشة البحث الجديد، في إصدار 2.0
    cover.svg | غلاف الكراسة، التصميم بيكرره في الخلفية`, done: R`فيه ٣ [[article]] مترتبين من الأحدث، وكل واحد فيه [[time]] بصيغة [[YYYY-MM-DD]]، ولو رتّبت القيم أبجديًا يطلعوا مترتبين زمنيًا. و [[del]] و [[ins]] عليهم نفس [[datetime]] ونفس [[cite]]، ولينك «اتصحّح» بيوصّل للتصحيح نفسه. وكل نص إنجليزي جوه عنصره الصح.`, ready: R`فك الفولدر واعمل جواه [[index.html]]، وفي الـ [[head]] سطر التصميم [[<link rel="stylesheet" href="css/site.css">]]. الألسنة الملوّنة بتظهر لوحدها أول ما تكتب كل إصدار في [[<article>]].

~~~css css/site.css
/* تصميم «دفتر»: كراسة مسطّرة بهامش أحمر، وكل إصدار ليه لسان على الحرف. القواعد بتمسك tags بس. */
:root { --ink: #1d3f8f; --text: #222b3a; --red: #b9322a; --green: #1f6b45; --rule: #d3e1f1; --soft: #566379 }
* { box-sizing: border-box }
html { min-height: 100%; background: url("../images/cover.svg") }

/* الكراسة: سطر كل 34px، والهامش خط أحمر. كل الكلام ماشي على السطور */
body { max-width: 980px; margin: 44px auto; padding: 0 136px 40px 44px; background: linear-gradient(90deg, #0000 calc(100% - 112px), #e58a82 calc(100% - 112px) calc(100% - 110px), #0000 calc(100% - 110px)), repeating-linear-gradient(#0000 0 33px, var(--rule) 33px 34px), #fffefa; border-radius: 4px 14px 14px 4px; box-shadow: 0 20px 44px #000a; color: var(--text); font: 18px/34px "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
a { color: var(--ink) }
:focus-visible { outline: 3px solid var(--red); outline-offset: 2px }

header { display: flex; flex-wrap: wrap; align-items: center; gap: 0 14px; padding-top: 34px }
header img { width: 60px; height: 68px; object-fit: contain; margin-inline-start: -104px; margin-inline-end: 30px }
h1 { flex: 1; color: var(--ink); font-size: 44px; font-weight: 900; line-height: 68px }
main > p { color: var(--soft) }

/* إصدار: لسان الرقم خارج من الهامش */
article { position: relative; padding-top: 68px }
h2 { color: var(--ink); font-size: 27px; font-weight: 900; line-height: 34px }
article::before { content: ""; position: absolute; top: 72px; inset-inline-start: -136px; width: 100px; height: 28px; background: #ffd84d; clip-path: polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%) }
article:nth-of-type(2)::before { background: #9fd3bd }
article:nth-of-type(3)::before { background: #f2b3a8 }
h2 + p { color: var(--soft); font-size: 16px }
article > img { width: 100%; max-width: 560px; margin: 34px 0 0 }

/* الكلام اللي ليه معنى */
strong { background: linear-gradient(#0000 55%, #ffe27a 55% 92%, #0000 92%) }
code, kbd, samp { font: 600 15px/24px Consolas, "Courier New", monospace; direction: ltr; unicode-bidi: isolate }
code { padding: 1px 7px; background: #e6eefa; border-radius: 4px; color: var(--ink) }
kbd kbd { padding: 1px 9px 3px; background: #fff; border: 1px solid #8794a8; border-bottom-width: 3px; border-radius: 5px }
samp { white-space: nowrap; padding: 2px 10px; background: var(--text); border-radius: 4px; color: #ffb9b2 }
del { color: var(--red); text-decoration: line-through 2px }
ins { color: var(--green); font-weight: 700; text-decoration: underline 2px; text-underline-offset: 6px }

footer { margin-top: 68px; color: var(--soft); font-size: 16px }

@media (max-width: 700px) {
  body { margin: 14px 8px; padding: 0 44px 30px 16px; background: linear-gradient(90deg, #0000 calc(100% - 30px), #e58a82 calc(100% - 30px) calc(100% - 28px), #0000 calc(100% - 28px)), repeating-linear-gradient(#0000 0 33px, var(--rule) 33px 34px), #fffefa; font-size: 17px }
  header img { margin-inline: 0 }
  h1 { font-size: 28px; line-height: 34px }
  article::before { inset-inline-start: -44px; width: 26px }
}
~~~

~~~svg images/cover.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <rect width="240" height="240" fill="#20242c"/><g fill="#e9e6dc"><path d="M150 92q10 -4 13 2t-5 7q-12 -1-8-7z"/><path d="M93 156q10 -6 13 3t-5 9q-12 -1-8-9z"/><path d="M27 141q10 -4 13 2t-5 7q-12 -1-8-7z"/><path d="M184 30q10 -6 13 3t-5 9q-12 -1-8-9z"/><path d="M13 213q7 -7 10 4t-3 10q-9 -1-6-10z"/><path d="M178 133q6 -5 9 3t-3 8q-8 -1-6-8z"/><path d="M143 126q8 -4 11 2t-4 7q-10 -1-7-7z"/><path d="M54 171q7 -3 10 2t-4 6q-9 -1-7-6z"/><path d="M14 44q11 -7 14 4t-5 10q-13 -1-8-10z"/><path d="M66 27q3 -6 6 3t-2 9q-5 -1-5-9z"/><path d="M118 69q6 -2 9 1t-3 5q-8 -1-6-5z"/><path d="M102 77q4 -3 7 1t-2 6q-6 -1-5-6z"/><path d="M140 79q11 -6 14 3t-6 9q-13 -1-9-9z"/><path d="M193 203q8 -2 11 1t-4 5q-10 -1-7-5z"/><path d="M71 31q4 -2 7 1t-2 5q-6 -1-5-5z"/><path d="M93 35q11 -4 14 2t-6 7q-13 -1-9-7z"/><path d="M118 144q6 -2 9 1t-3 5q-8 -1-6-5z"/><path d="M17 118q4 -6 7 3t-2 9q-6 -1-5-9z"/><path d="M19 203q6 -4 9 2t-3 7q-8 -1-6-7z"/><path d="M142 207q6 -7 9 4t-3 10q-8 -1-6-10z"/><path d="M221 167q12 -4 15 2t-6 7q-14 -1-9-7z"/><path d="M151 43q12 -6 15 3t-6 9q-14 -1-9-9z"/><path d="M165 74q9 -7 12 3t-4 10q-11 -1-7-10z"/><path d="M113 146q9 -3 12 2t-5 6q-11 -1-8-6z"/><path d="M195 220q11 -2 14 1t-5 5q-13 -1-8-5z"/><path d="M101 88q11 -4 14 2t-5 7q-13 -1-8-7z"/><path d="M115 132q7 -5 10 2t-4 8q-9 -1-7-8z"/><path d="M156 195q4 -6 7 3t-2 9q-6 -1-5-9z"/><path d="M132 128q5 -7 8 3t-3 10q-7 -1-6-10z"/><path d="M13 196q4 -5 7 2t-2 8q-6 -1-5-8z"/><path d="M41 113q5 -3 8 1t-3 6q-7 -1-6-6z"/><path d="M118 105q7 -5 10 2t-3 8q-9 -1-6-8z"/><path d="M152 109q5 -5 8 2t-3 8q-7 -1-6-8z"/><path d="M210 49q11 -5 14 3t-6 8q-13 -1-9-8z"/><path d="M129 159q6 -7 9 3t-3 10q-8 -1-6-10z"/><path d="M122 162q4 -3 7 2t-2 6q-6 -1-5-6z"/><path d="M92 197q6 -6 9 3t-3 9q-8 -1-6-9z"/><path d="M154 184q3 -3 6 2t-2 6q-5 -1-5-6z"/><path d="M221 35q7 -4 10 2t-3 7q-9 -1-6-7z"/><path d="M71 117q11 -6 14 3t-6 9q-13 -1-9-9z"/><path d="M154 194q9 -5 12 3t-5 8q-11 -1-8-8z"/><path d="M199 38q6 -3 9 2t-3 6q-8 -1-6-6z"/><path d="M111 107q8 -4 11 2t-4 7q-10 -1-7-7z"/><path d="M122 143q5 -6 8 3t-2 9q-7 -1-5-9z"/><path d="M173 25q5 -3 8 2t-3 6q-7 -1-6-6z"/><path d="M51 91q10 -6 13 3t-5 9q-12 -1-8-9z"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="8" y="4" width="50" height="56" rx="5" fill="#1d3f8f"/><rect x="18" y="12" width="32" height="18" rx="2" fill="#fff"/><path d="M23 18h22M23 24h14" stroke="#d8463c" stroke-width="3"/><path d="M4 14h10M4 26h10M4 38h10M4 50h10" stroke="#8d96a5" stroke-width="4" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/search.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" width="560" height="300">
  <rect width="560" height="300" rx="10" fill="#fff"/><path d="M10 0h540a10 10 0 0 1 10 10v26H0V10A10 10 0 0 1 10 0z" fill="#1d3f8f"/><path d="M430 18h100" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M420 36h140v254a10 10 0 0 1-10 10H420z" fill="#eaf1f9"/><g stroke="#7f93b3" stroke-width="7" stroke-linecap="round"><path d="M444 70h92M464 98h72M452 126h84M472 154h64"/></g><rect x="30" y="58" width="360" height="42" rx="21" fill="#eaf1f9" stroke="#1d3f8f" stroke-width="3"/><circle cx="362" cy="77" r="9" fill="none" stroke="#1d3f8f" stroke-width="4"/><path d="M355 84l-8 8" stroke="#1d3f8f" stroke-width="4"/><path d="M290 79h46" stroke="#d8463c" stroke-width="8" stroke-linecap="round"/>
  <g><path d="M250 134h140" stroke="#20242c" stroke-width="9" stroke-linecap="round"/><path d="M190 156h200" stroke="#b9c3d3" stroke-width="7" stroke-linecap="round"/><path d="M262 148h52v16h-52z" fill="#ffe27a"/><path d="M270 156h36" stroke="#d8463c" stroke-width="7" stroke-linecap="round"/></g>
  <g transform="translate(0 68)"><path d="M280 134h110" stroke="#20242c" stroke-width="9" stroke-linecap="round"/><path d="M150 156h240" stroke="#b9c3d3" stroke-width="7" stroke-linecap="round"/><path d="M192 148h52v16h-52z" fill="#ffe27a"/><path d="M200 156h36" stroke="#d8463c" stroke-width="7" stroke-linecap="round"/></g><rect x="1" y="1" width="558" height="298" rx="10" fill="none" stroke="#9db0cc" stroke-width="2"/>
</svg>
~~~`, sol: R`~~~live 1000 1300 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إيه الجديد | دفتر</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <img src="images/logo.svg" alt="" width="64" height="64">
    <h1>إيه الجديد في «دفتر»</h1>
  </header>
  <main>
    <p>كل تحديث ليه رقم وتاريخ، والأحدث فوق.</p>
    <article>
      <h2>الإصدار 2.0</h2>
      <p>صدر يوم <time datetime="2026-11-15">١٥ نوفمبر ٢٠٢٦</time></p>
      <p><strong>تنبيه: الإصدار ده بيغيّر مكان ملف الإعدادات.</strong> انقل <code>settings.json</code> لفولدر <code>config</code> قبل ما تحدّث.</p>
      <p>البحث بقى بيدوّر في <del cite="fixes.html#f3" datetime="2026-11-16">العناوين بس</del> <ins cite="fixes.html#f3" datetime="2026-11-16">العناوين ونص الملاحظات</ins> (<a href="fixes.html#f3">اتصحّح</a>).</p>
      <img src="images/search.svg" alt="شاشة البحث في دفتر: الكلمة متعلّم عليها جوه نص ملاحظتين" width="560" height="300">
    </article>
    <article>
      <h2>الإصدار 1.5</h2>
      <p>صدر يوم <time datetime="2026-09-02">٢ سبتمبر ٢٠٢٦</time></p>
      <p>اختصار جديد: <kbd><kbd>Ctrl</kbd>+<kbd>K</kbd></kbd> بيفتح البحث السريع.</p>
      <p>إعداد جديد اسمه <code>autoSave</code>، قيمته الافتراضية <code>true</code>.</p>
    </article>
    <article>
      <h2>الإصدار 1.4</h2>
      <p>صدر يوم <time datetime="2026-06-20">٢٠ يونيو ٢٠٢٦</time></p>
      <p>صلّحنا الخطأ <samp>Cannot save: disk is full</samp> اللي كان بيظهر والديسك فاضي.</p>
    </article>
  </main>
  <footer>
    <p>دفتر، تطبيق ملاحظات متخيل. <a href="fixes.html">تصحيحات السجل</a></p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** كراسة مسطّرة بهامش أحمر على غلاف منقّط. لسان أصفر وأخضر وأحمر جنب كل إصدار، والتحذير متعلّم عليه بالأصفر، والتصحيح باين زي تصحيح المدرس: الغلط مشطوب بالأحمر والصح جنبه بالأخضر.

**ليه كده:**

- كل إصدار [[article]]: حتة مستقلة ليها عنوانها وتاريخها (من درس «semantic HTML»).
- [[time]] بالتاريخ بس: يوم الإصدار مش لحظة، فمفيش وقت ولا فرق توقيت.
- [[del]] و [[ins]] هنا مش [[s]]: دي جملة في السجل نفسه اتكتبت غلط واتصحّحت بعد النشر بيوم. المستند اتعدّل، والقارئ اللي قرا النسخة الأولى من حقه يشوف الفرق.
- [[cite]] عنوان صفحة بتشرح التعديل. المتصفح مبيعرضوش لحد، فاللي عاوز القارئ يوصل له لازم يبقى لينك كمان: «اتصحّح». (دوس عليه من الملفات على جهازك: في «افتح الموقع» هنا الصفحة بتفتح من أولها.)
- التنبيه [[strong]]: اللي هيحدّث من غير ما يقراه هيخسر إعداداته (خطورة).
- [[autoSave]] و [[true]] و [[settings.json]] و [[config]]: [[code]]. والاختصار [[kbd]]. والرسالة اللي كانت بتظهر [[samp]].

## صفحة التصحيحات

~~~html fixes.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تصحيحات السجل | دفتر</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <img src="images/logo.svg" alt="" width="64" height="64">
    <h1>تصحيحات السجل</h1>
  </header>
  <main>
    <p>لو غلطنا في وصف إصدار بعد ما نشرناه، بنكتب هنا الغلطة كانت إيه.</p>
    <article id="f3">
      <h2>التصحيح ٣: البحث في 2.0</h2>
      <p>اتصحّح يوم <time datetime="2026-11-16">١٦ نوفمبر ٢٠٢٦</time></p>
      <p>كتبنا إن البحث في العناوين بس. هو بيدوّر في نص الملاحظات كمان من أول يوم، والوصف هو اللي كان ناقص.</p>
      <p><a href="index.html">ارجع لسجل التغييرات</a></p>
    </article>
  </main>
  <footer>
    <p>دفتر، تطبيق ملاحظات متخيل.</p>
  </footer>
</body>
</html>
~~~

الـ [[id="f3"]] على الـ [[article]] نفسه، فاللينك بيقف على أول التصحيح. ولما يبقى فيه تصحيح رابع، هيبقى [[article]] تاني في نفس الصفحة بـ [[f4]].

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| مفيش ألسنة ملوّنة | الإصدارات [[<section>]] أو [[<div>]] | [[<article>]]: التصميم بيحط اللسان عليه هو |
| اللسان الأول مش على الأحدث | الإصدارات مكتوبة من الأقدم | الأحدث أول واحد في الملف، والقديم بينزل |
| التاريخ في العنوان نص بس («الإصدار 2.0، ١٥ نوفمبر») | مفيش [[datetime]]، فأي أداة بتجمع آخر التحديثات مش هتعرف تقراه | [[<time datetime="2026-11-15">]] |

~~~text الناتج (Chrome 159)
article: 3   time: 3   →  2026-11-15 ، 2026-09-02 ، 2026-06-20   (نفس الترتيب الأبجدي معكوس)
del.dateTime = ins.dateTime = 2026-11-16      del: الدور = deletion   ins: الدور = insertion
code: 4   kbd: 3   samp: 1   strong: 1
دوس «اتصحّح»:  fixes.html#f3  ، والهدف ARTICLE
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'كبير', dir: "html-article", site: 1, pic: "html-article", t: R`مقال تعليمي كامل بكل عناصر الوحدة`, what: R`مقال «إزاي تاخد نسخة احتياطية من صورك» في مدونة متخيلة اسمها «سطر»، بالشكل اللي بيتنشر بيه مقال تقني حقيقي. المصمم عمله زي صفحة مجلة: عنوان كبير، وصورة من الحرف للحرف، وعنوان كل قسم في عمود لوحده.
• هيدر المدونة: لينك باللوجو والاسم، وجملة عنها.
• [[main]] فيه [[article]] واحد. أوله [[header]]: العنوان، وتاريخ النشر ووقت القراية ([[time]])، والكاتب ([[address]])، والصورة في [[figure]].
• قسم «ليه أصلًا؟»: مصطلح بيتعرّف ([[dfn]])، واختصار ([[abbr]])، وتحذير ([[strong]])، وكلمة عليها ضغطة ([[em]]).
• قسم «الخطوات»: أوامر ([[kbd]] و [[code]] و [[<pre><code>]])، وناتج متوقع ([[<pre><samp>]])، ومتغير ([[var]])، واسم فولدر طويل بـ [[wbr]].
• [[hr]]، وبعده قسم «ملحوظات»: تصحيح اتعمل بعد النشر ([[del]] و [[ins]])، وحاشية وأُس بـ [[sup]].
• الفوتر: حقوق النشر ([[small]] و [[&copy;]])، و [[address]] الموقع.
يجمع الوحدة كلها.`, tree: R`html-article/ | فولدر المقال
  index.html | المقال، والملف الوحيد اللي هتكتبه
  css/ | ملفات الشكل
    site.css | تصميم المجلة، جاهز | كل المقالات الجاية في المدونة هتستخدم نفس الملف
  images/ | الصور
    logo.svg | لوجو المدونة
    backup.svg | صورة المقال: الصور ماشية من اللابتوب للهارد | عريضة (1200×520) لأنها بتاخد عرض الشاشة`, done: R`الـ validator على validator.w3.org/nu مبيطلّعش ولا error. وشجرة الـ accessibility فيها [[article]] و [[heading]] مستوى 1 وتلاتة مستوى 2، وأدوار [[strong]] و [[term]] و [[time]] و [[code]] و [[deletion]] و [[insertion]] و [[separator]]. وكل [[<]] في الكود المعروض مكتوبة [[&lt;]]. وعلى عرض 360 [[document.documentElement.scrollWidth]] بيساوي 360. وفي الصفحة [[address]] اتنين: واحد للكاتب جوه الـ article وواحد للموقع في الـ footer.`, ext: R`زوّد قسم «أسئلة بتتكرر» فيه تلات مصطلحات كل واحد [[dfn]] بـ [[id]]، ولينك من أول المقال لكل تعريف. ولما تتعلم القوايم في الوحدة الجاية حوّل الخطوات لـ [[<ol>]]. ولما تتعلم CSS افتح [[css/site.css]] واقرا إزاي كل قاعدة ماسكة عنصر بمعناه، وغيّر لون المجلة من أول سطر فيه.`, ready: R`فك الفولدر واعمل جواه [[index.html]]. وأول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: من غيره الصفحة بتطلع بيضا. المقال كلام كتير: اكتبه كله الأول، وسيب التصميم يقولك مين ناقص عنصر (أمر من غير [[kbd]] هيبان كلام عادي وسط السطر).

~~~css css/site.css
/* تصميم «مدونة سطر»: مجلة ورق. العنوان ضخم، وعنوان كل قسم في عمود لوحده جنب الكلام. القواعد بتمسك tags بس. */
:root { --plum: #8a1c5c; --pink: #f9dfeb; --ink: #22201f; --soft: #655c59; --line: #e3d9d6; --night: #22201f }
* { box-sizing: border-box }
html { scroll-behavior: smooth }
body { margin: 0; background: #fff; color: var(--ink); font: 20px/1.95 "Times New Roman", "Noto Naskh Arabic", Amiri, serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, figure, pre { margin: 0 }
a { color: var(--plum) }
:focus-visible { outline: 3px solid var(--plum); outline-offset: 3px }

/* راس المدونة */
body > header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px max(20px, calc(50% - 540px)); border-bottom: 1px solid var(--line) }
body > header a { display: flex; align-items: center; gap: 12px; color: var(--ink); font-size: 25px; font-weight: 700; text-decoration: none }
body > header img { width: 40px }
body > header p { color: var(--soft); font-size: 17px }

/* راس المقال: العنوان فوق، وصورة من الحرف للحرف */
article > header { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 60px; align-items: end; padding: 56px max(20px, calc(50% - 540px)) 0 }
h1 { grid-column: 1 / -1; max-width: 13em; margin-bottom: 26px; color: var(--plum); font-size: 72px; line-height: 1.25; text-wrap: balance }
address { font-style: normal }
article > header p, article > header address { padding-bottom: 26px; font-size: 18px }
article > header figure { grid-column: 1 / -1; margin-inline: calc(-1 * max(20px, 50vw - 540px)) }
article > header img { width: 100%; height: clamp(170px, 36vw, 560px); object-fit: cover; object-position: 50% 60% }

/* القسم: عمود للعنوان وعمود للكلام */
section { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 0 60px; padding: 60px max(20px, calc(50% - 540px)) 0 }
section > * { grid-column: 2; max-width: 720px }
h2 { grid-column: 1; grid-row: 1 / span 20; align-self: start; position: sticky; top: 24px; padding-top: 12px; border-top: 5px solid var(--plum); font-size: 31px; line-height: 1.4 }
section > * + p { margin-top: 18px }
hr { width: min(1080px, 100% - 40px); height: 12px; margin: 64px auto 0; border: 0; background: radial-gradient(circle, var(--plum) 3px, #0000 3.5px) center / 26px 12px round }

/* المعاني */
dfn { border-bottom: 3px solid var(--plum); font-style: normal; font-weight: 700 }
strong { background: var(--pink); box-decoration-break: clone; -webkit-box-decoration-break: clone; padding: 3px 8px }
em { font-weight: 700; font-style: normal; text-decoration: underline wavy 1.5px var(--plum); text-underline-offset: 7px }
code, kbd, samp { font: 16px/1.5 Consolas, "Courier New", monospace; direction: ltr; unicode-bidi: isolate }
code { padding: 2px 7px; background: #f4efed; border-radius: 3px }
kbd { padding: 2px 7px; border-bottom: 2px dotted var(--plum) }
kbd:has(kbd) { padding: 0; border: 0 }
kbd kbd { padding: 2px 9px 4px; border: 1px solid #a79a96; border-bottom: 3px solid #a79a96; border-radius: 4px; background: #fff }
var { white-space: nowrap; color: var(--plum); font-style: italic }
del { color: var(--soft) }
ins { color: #1f6250; text-decoration-thickness: 2px; text-underline-offset: 6px }
sup { font-size: 14px; line-height: 0 }
small { font-size: 17px }
:target { background: var(--pink) }

/* الترمنال */
pre { overflow-x: auto; margin-top: 16px; padding: 16px 20px; background: var(--night); border-inline-start: 6px solid var(--plum); border-radius: 4px; color: #fff }
pre code, pre samp { padding: 0; background: none; font-size: 17px }
pre samp { color: #a9dcb0 }
pre var { color: #ff9fce }

footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 20px 60px; margin-top: 80px; padding: 34px max(20px, calc(50% - 540px)); background: var(--plum); color: #fff; font-size: 18px }
footer p { max-width: 560px }
footer a { color: #fff }

@media (max-width: 820px) {
  body { font-size: 19px }
  article > header { grid-template-columns: minmax(0, 1fr); padding-top: 34px }
  h1 { margin-bottom: 18px; font-size: 42px }
  article > header p { padding-bottom: 0 }
  article > header address { padding-bottom: 22px }
  section { grid-template-columns: minmax(0, 1fr); padding-top: 44px }
  section > *, h2 { grid-column: 1; grid-row: auto }
  pre { white-space: pre-wrap }
  h2 { position: static; margin-bottom: 14px; font-size: 28px }
}
~~~

~~~svg images/backup.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" width="1200" height="520">
  <rect width="1200" height="520" fill="#f3d3e2"/><path d="M0 416h1200v104H0z" fill="#8a1c5c"/>
  <path d="M150 160h430a14 14 0 0 1 14 14v226H136V174a14 14 0 0 1 14-14z" fill="#22201f"/><rect x="154" y="178" width="422" height="222" fill="#fffefb"/><path d="M96 400h538l22 26a8 8 0 0 1-6 14H80a8 8 0 0 1-6-14z" fill="#5a5552"/><path d="M320 402h90v10h-90z" fill="#22201f"/>
  <g><rect x="180" y="204" width="86" height="66" fill="#bfe0e6"/><path d="M180 270l30-38 22 22 14-14 20 30z" fill="#2f6f62"/><rect x="282" y="204" width="86" height="66" fill="#e2a03f"/><circle cx="325" cy="236" r="18" fill="#fffefb"/><rect x="384" y="204" width="86" height="66" fill="#f3d3e2"/><path d="M412 262q-8-34 15-40 23 6 15 40z" fill="#8a1c5c"/><rect x="180" y="288" width="86" height="66" fill="#d8cfc6"/><rect x="282" y="288" width="86" height="66" fill="#d8cfc6"/><path d="M180 376h290" stroke="#e6dfd8" stroke-width="10"/><path d="M180 376h190" stroke="#2f6f62" stroke-width="10"/></g>
  <path d="M640 408c110 4 90 60 170 40" fill="none" stroke="#22201f" stroke-width="12"/><path d="M800 436h34v24h-34z" fill="#c9c2bb"/>
  <rect x="828" y="330" width="250" height="132" rx="16" fill="#22201f"/><rect x="846" y="346" width="214" height="76" rx="8" fill="#3b3735"/><circle cx="1046" cy="442" r="7" fill="#8fd17f"/><path d="M862 442h90" stroke="#5a5552" stroke-width="6" stroke-linecap="round"/>
  <path d="M540 160C640 76 800 80 900 200" fill="none" stroke="#8a1c5c" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/>
  <g transform="translate(640 150) rotate(-12)"><rect x="-52" y="-46" width="104" height="100" fill="#fff"/><rect x="-44" y="-38" width="88" height="70" fill="#bfe0e6"/><path d="M-44 32l28-36 20 20 12-12 28 28z" fill="#2f6f62"/><circle cx="24" cy="-20" r="8" fill="#e2a03f"/></g><g transform="translate(790 140) rotate(9)"><rect x="-52" y="-46" width="104" height="100" fill="#fff"/><rect x="-44" y="-38" width="88" height="70" fill="#bfe0e6"/><circle cy="-2" r="20" fill="#e2a03f"/><path d="M-8-6h4M6-6h4M-8 6q8 6 16 0" stroke="#22201f" stroke-width="3" fill="none"/></g><g transform="translate(920 226) rotate(24)"><rect x="-52" y="-46" width="104" height="100" fill="#fff"/><rect x="-44" y="-38" width="88" height="70" fill="#bfe0e6"/><path d="M-30 32V-6L0-28 30-6v38z" fill="#8a1c5c"/><path d="M-8 32V6H8v26z" fill="#fff"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <rect width="56" height="56" fill="#8a1c5c"/><path d="M12 16h32M22 28h22M12 40h32" stroke="#fff" stroke-width="6"/><path d="M12 28h4" stroke="#e2a03f" stroke-width="6"/>
</svg>
~~~`, sol: R`**ترتيب البناء:**

1. الهيكل: [[<!doctype html>]] والـ [[head]]، وجوه الـ [[body]]: [[header]] المدونة، و [[main]] فيه [[article]]، وبعده [[footer]].
2. جوه الـ [[article]]: [[header]] (العنوان والتاريخ والكاتب والصورة)، وبعده تلات [[section]] كل واحد بـ [[h2]].
3. اكتب النص كله كفقرات عادية الأول، من غير أي عنصر من الوحدة دي.
4. عدّي على النص جملة جملة واسأل: فيه هنا حاجة مهمة؟ كود؟ تاريخ؟ مصطلح؟ وحط العنصر.
5. افتح على 360 وقيس [[scrollWidth]]. لو أكبر من 360 دوّر على الكلمة الطويلة اللي من غير مسافات.
6. الـ validator.

~~~live 1100 1700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إزاي تاخد نسخة احتياطية من صورك | مدونة سطر</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> مدونة سطر</a>
    <p>الكمبيوتر، بالراحة</p>
  </header>
  <main>
    <article>
      <header>
        <h1>إزاي تاخد نسخة احتياطية من صورك</h1>
        <p>اتنشر يوم <time datetime="2026-11-10">١٠ نوفمبر ٢٠٢٦</time>. وقت القراية: <time datetime="PT6M">٦ دقايق</time>.</p>
        <address>كتبه <a href="mailto:nour@example.test">نور الدين</a></address>
        <figure>
          <img src="images/backup.svg" alt="صور بتتنقل من لابتوب لهارد خارجي متوصّل بيه" width="1200" height="520">
        </figure>
      </header>

      <section>
        <h2>ليه أصلًا؟</h2>
        <p><dfn>النسخة الاحتياطية</dfn> (backup) هي نسخة تانية من ملفاتك في مكان غير الجهاز نفسه. لو الجهاز باظ أو اتسرق، النسخة موجودة.</p>
        <p>هننسخ الصور على هارد خارجي متوصّل بـ Universal Serial Bus (<abbr>USB</abbr>).</p>
        <p><strong>تحذير: النسخة اللي على نفس الهارد بتاع الجهاز مش نسخة احتياطية.</strong> لو الهارد باظ، الاتنين هيروحوا <em>مع بعض</em>.</p>
      </section>

      <section>
        <h2>الخطوات</h2>
        <p>١. وصّل الهارد وافتح الترمنال: دوس <kbd><kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd></kbd>.</p>
        <p>٢. اعرف حجم فولدر الصور. اكتب <kbd>du -sh Pictures</kbd> وهيطلعلك حاجة زي:</p>
        <pre dir="ltr"><samp>48G    Pictures</samp></pre>
        <p>٣. انسخ الفولدر. بدّل <var>disk-name</var> باسم الهارد عندك:</p>
        <pre dir="ltr"><code>cp -r Pictures /media/<var>disk-name</var>/backup</code></pre>
        <p>٤. اتأكد إن العدد واحد في المكانين. الأمر <code>ls Pictures | wc -l</code> بيعدّ الملفات، والرمز <code>|</code> بيودّي ناتج الأمر الأول للتاني.</p>
        <p>لو الصور عندك في فولدر اسمه طويل زي family_<wbr>photos_<wbr>2019_<wbr>to_<wbr>2026_<wbr>originals_<wbr>do_<wbr>not_<wbr>delete اكتب اسمه مكان <code>Pictures</code>.</p>
      </section>

      <hr>

      <section>
        <h2>ملحوظات</h2>
        <p>الهارد اللي مساحته ١ تيرابايت بيشيل حوالي <del datetime="2026-11-12">٥٠٠ ألف</del> <ins datetime="2026-11-12">٢٥٠ ألف</ins> صورة موبايل<sup id="ref-1"><a href="#note-1">[1]</a></sup>.</p>
        <p>ولو بتكتب عن الأوامر دي في صفحة HTML، الرمز <code>&lt;</code> بيتكتب <code>&amp;lt;</code> والرمز <code>&amp;</code> بيتكتب <code>&amp;amp;</code>.</p>
        <p id="note-1"><small>[1] بحساب إن الصورة حوالي ٤&nbsp;ميجابايت، يعني ٢<sup>22</sup> بايت. <a href="#ref-1">ارجع</a></small></p>
      </section>
    </article>
  </main>
  <footer>
    <p><small>&copy; ٢٠٢٦ مدونة سطر. المقال للتعليم، جرّب على ملفات مش مهمة الأول.</small></p>
    <address>
      مدونة سطر<br>
      <a href="mailto:hello@example.test">hello@example.test</a>
    </address>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** عنوان ضخم بلون التوت، وصورة بعرض الشاشة، وبعدها كل قسم عنوانه في عمود اليمين وكلامه في الشمال. الأوامر اللي بتتنفّذ على خلفية ترمنال، والتحذير على وردي. وانت نازل، عنوان القسم بيفضل جنبك.

**كل عنصر وليه:**

| الحتة | العنصر | السبب |
|---|---|---|
| تاريخ النشر ووقت القراية | [[<time>]] | الأول تاريخ ([[2026-11-10]]) والتاني مدة ([[PT6M]]) |
| الكاتب | [[<address>]] جوه الـ article | معلومات التواصل لأقرب article |
| «النسخة الاحتياطية» | [[<dfn>]] | أول مرة المصطلح بيتعرّف، والتعريف في نفس الفقرة |
| USB | [[<abbr>]] من غير title | الفك مكتوب في النص قبله |
| التحذير | [[<strong>]] | خطورة: اللي مش هيقراه هيخسر صوره |
| «مع بعض» | [[<em>]] | الضغطة هي اللي بتشرح ليه |
| Ctrl+Alt+T | [[<kbd>]] جوه [[<kbd>]] | اختصار، وكل مفتاح لوحده |
| الأمر اللي هيتكتب في جملة | [[<kbd>]] | القارئ هو اللي هيدخّله |
| ناتج الأمر | [[<pre><samp>]] | البرنامج طلّعه، والمسافات جزء منه |
| أمر النسخ | [[<pre><code>]] وجواه [[<var>]] | كود يتنسخ، وفيه حتة تتبدّل |
| اسم الفولدر الطويل | [[<wbr>]] بعد كل [[_]] | عشان ميزقّش الصفحة على الموبايل |
| الفاصل | [[<hr>]] | من الخطوات للملحوظات: الموضوع اتغيّر |
| الرقم اللي اتصحّح | [[<del>]] و [[<ins>]] بـ [[datetime]] | المقال اتعدّل بعد النشر، والتعديل باين |
| رقم الحاشية و ٢ أُس ٢٢ | [[<sup>]] | حاشية وأُس |
| [[<]] و [[&]] جوه الشرح | [[&lt;]] و [[&amp;]] | وعشان أعرض [[&lt;]] نفسها كتبت [[&amp;lt;]] |
| حقوق النشر | [[<small>]] و [[&copy;]] | small print |
| التواصل مع الموقع | [[<address>]] في الـ footer | معلومات التواصل للصفحة كلها |

**جرّبت أشيل الـ [[wbr]]:** على الكمبيوتر مفيش فرق. على 360 [[scrollWidth]] بقى 442 والصفحة كلها بتتسحب بالعرض. رجّعته ورجع 360.

**و [[hr]] واحد بس:** بين كل [[section]] والتاني ملوش لزوم، المواصفة بتقول إن العناوين كفاية. حطيته قبل «ملحوظات» بس، لأنها مش خطوة من الشرح.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| الصفحة بتتسحب بالعرض على الموبايل | كلمة طويلة من غير مسافات | [[<wbr>]] في الحتت اللي ينفع الكسر عندها |
| جزء من الكلام اختفى بعد [[<]] | [[<]] مكتوبة زي ما هي وبعدها حرف، فالمتصفح افتكرها أول tag | [[&lt;]] |
| سطر فاضي في أول المربع الأسود، أو الكلام داخل لجوه | [[pre]] بيعرض المسافات زي ما هي، والكود مكتوب على سطر جديد جواه | أول حرف من الأمر لازق في [[<code>]] |
| الأوامر لازقة في الناحية اليمين | الـ [[<pre>]] واخد اتجاه الصفحة العربي | [[<pre dir="ltr">]] |

**الغلطة الشائعة:** تبدأ بالعناصر وانت بتكتب. اكتب النص الأول، وبعدين علّم. كده كل عنصر بيتحط عشان الكلام محتاجه، مش عشان «لازم أستخدم [[mark]] في حتة».

~~~text الناتج (Chrome 159)
article: 1   section: 3   h1: 1   h2: 3   address: 2   hr: 1   figure: 1
time: 2 (2026-11-10 و PT6M)   dfn: 1 (term)   abbr: 1   strong: 1   em: 1
kbd: 5   code: 8   samp: 1   var: 2   pre: 2   wbr: 8   del: 1   ins: 1   sup: 2   small: 2
عرض 360:  scrollWidth = 360         من غير wbr:  scrollWidth = 442
الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'فكرة', dir: "my-recipe", site: 1, pic: "my-recipe", t: R`صفحة وصفة أكلة بتحبها`, what: R`صفحة لوصفة انت بتعملها فعلًا. الكلام كله منك، والتصميم محايد: هياخد لون أكلتك وصورتها، وبيتطبع ورقة للمطبخ بـ Ctrl+P.
• [[article]] واحد، أوله [[header]]: [[div]] فيه [[h1]] والأوقات وعدد الأفراد، وبعده [[figure]] بصورة الطبق.
• [[section]] المكونات بكمياتها، و [[section]] الطريقة. كل مكوّن وكل خطوة فقرة.
• تحذير واحد حقيقي (سخونة، أو حساسية)، وملحوظة جانبية في الآخر بعد [[hr]].
• في أول [[css/site.css]] لونين: [[--accent]] و [[--accent-dark]]. غيّرهم، وبدّل [[images/dish.svg]] بصورة طبقك.
انت اللي بتقرر كل عنصر يتحط فين: الهدف إنك تبرّر كل اختيار.`, tree: R`my-recipe/ | فولدر الوصفة
  index.html | الوصفة كلها | صفحة واحدة: اللي بيطبخ إيده مشغولة ومش هيتنقل بين صفحات
  css/ | ملفات الشكل
    site.css | تصميم محايد، ولونك في أول سطر، وآخره قواعد الطباعة
  images/ | الصور
    dish.svg | صورة الطبق، وبتتبدّل بصورتك | عريضة (720×520). لو صورتك JPG غيّر الاسم في الـ src والمقاس كمان`, done: R`كل مدة في الصفحة جوه [[time]] بصيغة مدة سليمة (بتبدأ بـ [[PT]])، وفيه [[strong]] واحد أو اتنين بالكتير على التحذير الحقيقي، ومفيش ولا [[b]] أو [[i]] أو [[u]] محطوط للشكل، وتقدر تقول لكل عنصر في الصفحة «ده هنا عشان…» في جملة. واللون لون أكلتك، والورقة المطبوعة فيها المكونات والخطوات من غير الصورة.`, ext: R`زوّد سطر «آخر تعديل» بـ [[time]]، ولو غيّرت كمية بعد ما جرّبت الوصفة تاني ورّي التعديل بـ [[del]] و [[ins]]: التصميم عامل حسابهم. ولما تتعلم القوايم خلي المكونات [[<ul>]] والخطوات [[<ol>]].`, ready: R`فك الفولدر واعمل جواه [[index.html]]. وأول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: من غيره الصفحة بتطلع بيضا. اكتب وصفتك الأول، وبعدين غيّر اللون والصورة. وصوّر الطبق من فوق: الصورة هتاخد نص الشاشة.

~~~css css/site.css
/* تصميم محايد لصفحة وصفة. غيّر السطرين دول للون أكلتك، والباقي بياخد منهم. */
:root { --accent: #e8932a; --accent-dark: #8c4a08 }

:root { --ink: #282521; --soft: #67615a; --line: #d9d3ca }
* { box-sizing: border-box }
body { margin: 0; background: #f3f1ed; color: var(--ink); font: 19px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, figure { margin: 0 }

/* فوق: الاسم والأوقات على ناحية، والطبق على الناحية التانية من الحرف للحرف */
article { display: grid; grid-template-columns: max(24px, 50vw - 540px) 350px 50px minmax(0, 1fr) max(24px, 50vw - 540px); background: #fff }
article > header { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) 46%; background: var(--accent) }
article > header > div { display: flex; flex-direction: column; justify-content: center; gap: 18px; padding: 48px 40px; padding-inline-start: max(24px, 50vw - 540px) }
h1 { font-size: 68px; font-weight: 900; line-height: 1.2; text-wrap: balance }
article > header p { font-size: 21px }
article > header time, article > header data { font-weight: 800 }
article > header img { width: 100%; height: 100%; min-height: 380px; object-fit: cover }

/* المكونات: شريط جنب الخطوات، وبيفضل قدامك وانت نازل */
section { padding-block: 44px 60px }
section:first-of-type { grid-column: 2; align-self: start; position: sticky; top: 0 }
section:last-of-type { grid-column: 4 }
h2 { margin-bottom: 14px; color: var(--accent-dark); font-size: 30px; font-weight: 900; line-height: 1.3 }
section:first-of-type p { padding-block: 10px; border-top: 1px solid var(--line) }
section:last-of-type p { margin-bottom: 18px; font-size: 21px }

strong { display: block; padding: 18px 22px; border: 3px solid var(--accent-dark); color: var(--accent-dark) }
em { font-style: normal; font-weight: 800; text-decoration: underline 3px var(--accent); text-underline-offset: 6px }
dfn { font-style: normal; font-weight: 800 }
abbr { text-underline-offset: 5px }
del { color: var(--soft) }
ins { color: var(--accent-dark); font-weight: 700 }
hr { grid-column: 2 / 5; width: 100%; margin: 0; border: 0; border-top: 3px solid var(--ink) }
hr ~ p { grid-column: 2 / 5; padding-block: 22px 44px }
small { font-size: 17px; color: var(--soft) }

@media (max-width: 820px) {
  article { grid-template-columns: 20px minmax(0, 1fr) 20px }
  article > header { grid-template-columns: minmax(0, 1fr) }
  article > header > div { padding: 30px 20px }
  h1 { font-size: 46px }
  article > header img { min-height: 0; height: 260px }
  section { padding-block: 30px 10px }
  section:first-of-type, section:last-of-type, hr, hr ~ p { grid-column: 2; position: static }
  hr { margin-top: 22px }
}

/* ورقة المطبخ: Ctrl+P */
@media print {
  body { background: #fff; font-size: 12pt }
  article { display: block }
  article > header { display: block; background: none }
  article > header > div { padding: 0 }
  article > header figure { display: none }
  h1 { font-size: 30pt }
  section { padding-block: 14pt 0; position: static !important }
  section:first-of-type { columns: 2 }
  section:first-of-type h2 { column-span: all }
  section:last-of-type p { font-size: 13pt; margin-bottom: 8pt }
}
~~~

~~~svg images/dish.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 520" width="720" height="520">
  <rect width="720" height="520" fill="#e8e4dd"/><circle cx="360" cy="262" r="226" fill="#d6d0c6"/><circle cx="360" cy="256" r="222" fill="#fff"/><circle cx="360" cy="256" r="176" fill="#f1eee8"/>
  <path d="M360 116a146 146 0 1 1-103 43l103 103z" fill="#a85a18"/><path d="M360 108a142 142 0 1 1-100 42l100 100z" fill="#e79a34"/><g fill="none" stroke="#f7c266" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M424 150a118 118 0 0 1 52 84M300 340a118 118 0 0 0 92 26M246 230a118 118 0 0 0 10 74"/></g>
  <g transform="translate(420 196)"><circle r="33" fill="#f08a1d"/><circle r="26" fill="#ffd9a0"/><g stroke="#f08a1d" stroke-width="3"><path d="M0-25V25M-22-12L22 12M-22 12L22-12"/></g><circle r="4" fill="#fff"/></g><g transform="translate(442 280)"><circle r="33" fill="#f08a1d"/><circle r="26" fill="#ffd9a0"/><g stroke="#f08a1d" stroke-width="3"><path d="M0-25V25M-22-12L22 12M-22 12L22-12"/></g><circle r="4" fill="#fff"/></g><g transform="translate(372 334)"><circle r="33" fill="#f08a1d"/><circle r="26" fill="#ffd9a0"/><g stroke="#f08a1d" stroke-width="3"><path d="M0-25V25M-22-12L22 12M-22 12L22-12"/></g><circle r="4" fill="#fff"/></g><g transform="translate(292 290)"><circle r="33" fill="#f08a1d"/><circle r="26" fill="#ffd9a0"/><g stroke="#f08a1d" stroke-width="3"><path d="M0-25V25M-22-12L22 12M-22 12L22-12"/></g><circle r="4" fill="#fff"/></g>
  <g transform="translate(596 408) rotate(-24)"><path d="M-10-120h20v150h-20z" fill="#b8b2a8"/><path d="M-30-172v46a30 26 0 0 0 60 0v-46" fill="none" stroke="#b8b2a8" stroke-width="11" stroke-linecap="round"/><path d="M0-172v60" stroke="#b8b2a8" stroke-width="11" stroke-linecap="round"/></g>
  <g transform="translate(92 118) rotate(20)"><path d="M0 0c50-54 100-40 124 0-34 32-84 38-124 0z" fill="#6f9a4a"/><path d="M6 0h100" stroke="#4f7432" stroke-width="4"/></g><circle cx="84" cy="150" r="46" fill="#f08a1d"/><circle cx="70" cy="134" r="9" fill="#ffc37a"/>
</svg>
~~~`, sol: R`**نسخة نموذجية واحدة** (وصفة كيكة برتقال). وصفتك هتبقى مختلفة، المهم نفس طريقة التفكير.

~~~live 820 1350 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كيكة البرتقال</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <main>
    <article>
      <header>
        <div>
          <h1>كيكة البرتقال</h1>
          <p>التحضير <time datetime="PT15M">ربع ساعة</time>، والتسوية <time datetime="PT40M">٤٠ دقيقة</time>. بتكفّي <data value="8">تمن أفراد</data>.</p>
        </div>
        <figure>
          <img src="images/dish.svg" alt="كيكة على طبق أبيض، وشها شرايح برتقال، وناقص منها حتة" width="720" height="520">
        </figure>
      </header>
      <section>
        <h2>المكونات</h2>
        <p>٢ كوباية دقيق (حوالي ٢٥٠&nbsp;جم)</p>
        <p>١ كوباية سكر</p>
        <p>٣ بيضات</p>
        <p>نص كوباية عصير برتقال <em>طازة</em>، مش من العلبة</p>
        <p>١ <abbr title="معلقة كبيرة">م.ك</abbr> (معلقة كبيرة) بيكنج بودر</p>
      </section>
      <section>
        <h2>الطريقة</h2>
        <p>١. سخّن الفرن على ١٨٠ درجة.</p>
        <p>٢. اضرب البيض والسكر لحد ما يبقوا <dfn>كريمي</dfn>: يعني اللون يفتح والقوام يتقل ويسيب أثر لما ترفع المضرب.</p>
        <p>٣. زوّد العصير، وبعده الدقيق والبيكنج بودر.</p>
        <p>٤. صب في قالب قطره ٢٢&nbsp;سم وسوّيه.</p>
        <p><strong>تحذير: القالب بيطلع سخن جدًا. استخدم ماسكة ومتحطوش على رخام مبلول.</strong></p>
      </section>
      <hr>
      <p><small>الوصفة فيها بيض وقمح (جلوتين).</small></p>
    </article>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** اسم الأكلة على لونها بعرض نص الشاشة وجنبه الطبق، وتحته المكونات عمود والطريقة عمود. لو الخطوات طويلة المكونات بتفضل قدامك وانت نازل. وجرّب Ctrl+P: ورقة A4 واحدة، من غير صورة ولا لون بيخلّص الحبر.

**ليه اخترت التصميم ده:**

- المدتين [[time]] بصيغة [[PT15M]] و [[PT40M]]: دي أكتر معلومة حد بيدوّر عليها في وصفة، وأي برنامج يقدر يقراها.
- عدد الأفراد [[data]]: مكتوب بالحروف للقارئ، وبالرقم [[8]] لأي سكربت يحسب الكميات لعدد تاني.
- [[strong]] واحد بس، على الحاجة اللي ممكن تأذي فعلًا. «سخّن الفرن» تعليمة عادية مش تحذير.
- «طازة» [[em]]: هي اللي بتفرّق، والجملة فيها المقابل.
- «م.ك» اختصار، ومفكوك في النص جنبه. وحطيت [[title]] كمان عشان الاختصار هيتكرر في وصفات تانية من غير فك. ده قرار فيه تمن: قارئ الشاشة ممكن يقرا الفك مرتين في السطر ده.
- «كريمي» [[dfn]]: مصطلح مطبخ اللي أول مرة يخبز مش هيعرفه، وتعريفه في نفس الفقرة.
- [[&nbsp;]] بين كل رقم ووحدته.
- [[hr]] قبل ملحوظة الحساسية: خرجنا من الوصفة لمعلومة عنها.
- المكونات والخطوات فقرات دلوقتي. مكانهم الصح قايمة ([[<ul>]] و [[<ol>]])، ودي الوحدة الجاية.

**اللي متعملوش:** درجة الحرارة «١٨٠ درجة» مش [[time]] ولا محتاجة [[data]]. مش كل رقم لازم يتلف في عنصر. العنصر بيتحط لما فيه حد هيستفيد من المعلومة اللي بيضيفها.

**الغلطة الشائعة:** [[<b>]] على كل كمية «عشان تبان». لو كل سطر فيه حاجة تقيلة، العين مبتلاقيش التحذير.

## خلّيها بتاعتك، بالترتيب

1. اكتب المكونات والخطوات زي ما بتعملها، وجرّب تقراها على حد مطبخهاش قبل كده.
2. غيّر [[--accent]] للون أكلتك (ملوخية أخضر، شكشوكة أحمر). العنوان عليه بحبر غامق، فخليه فاتح شوية. و [[--accent-dark]] هو لون العناوين والتحذير على أبيض، فخليه غامق.
3. بدّل الصورة، وراجع الـ [[alt]] والـ [[width]] والـ [[height]].
4. اطبعها.

~~~text الناتج (Chrome 159)
time: 2  →  PT15M و PT40M        data.value = 8
strong: 1   em: 1   dfn: 1 (term)   abbr: 1 (title = معلقة كبيرة)   small: 1   hr: 1
b: 0   i: 0   u: 0
الطباعة A4:  صفحة واحدة
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
      ],
      items: [
        {
          cmd: "strong و em",
          practice: [
            { lvl: 'سريع', t: R`**اختار العنصر:** خمس جمل، كل واحدة محتاجة [[strong]] أو [[em]] أو [[b]] أو [[i]] أو ولا حاجة:
١. لافتة: «متسيبش الأطفال لوحدهم جنب البسين.»
٢. «أنا طلبت شاي، مش قهوة.» (الزبون بيصحّح للجرسون)
٣. مراجعة فيها اسمين منتجين: «مكنسة ريح ٣» و «مكنسة ريح ٥».
٤. الاسم العلمي للقطة: Felis catus.
٥. «المحل بيفتح الساعة ٩ الصبح.»`, done: R`في الصفحة: [[strong]] واحد، و [[em]] واحد، و [[b]] اتنين، و [[i]] واحد عليه [[lang="la"]]، والجملة الخامسة من غير أي عنصر. والتلات جمل الأولانية شكلهم تقيل أو مايل، بس كل واحدة لسبب مختلف تقدر تقوله.`, work: { h: 250, start: R`<p>متسيبش الأطفال لوحدهم جنب البسين.</p>
<p>أنا طلبت شاي، مش قهوة.</p>
<p>جرّبنا مكنسة ريح ٣ و مكنسة ريح ٥ أسبوع كامل.</p>
<p>القطة اسمها العلمي Felis catus.</p>
<p>المحل بيفتح الساعة ٩ الصبح.</p>`, checks: [
              { say: R`لافتة البسين فيها [[<strong>]] واحد`, q: "strong", has: "الأطفال", n: 1 },
              { say: R`كلمة «شاي» عليها [[<em>]]`, q: "em", has: "شاي", n: 1 },
              { say: R`اسمين المنتجين كل واحد في [[<b>]]`, q: "b", n: 2 },
              { say: R`الاسم العلمي في [[<i>]] ومعاه [[lang="la"]]`, q: "i", has: "Felis", attr: ["lang", "la"], n: 1 },
              { say: R`جملة الساعة ٩ من غير أي عنصر عليها`, q: "strong, em, b, i", has: "٩", n: 0 },
            ] }, sol: R`~~~live 200 250 الحل
<p><strong>متسيبش الأطفال لوحدهم جنب البسين.</strong></p>
<p>أنا طلبت <em>شاي</em>، مش قهوة.</p>
<p>جرّبنا <b>مكنسة ريح ٣</b> و <b>مكنسة ريح ٥</b> أسبوع كامل.</p>
<p>القطة اسمها العلمي <i lang="la">Felis catus</i>.</p>
<p>المحل بيفتح الساعة ٩ الصبح.</p>
~~~

**ليه كل واحد:**

- الأولى تحذير ممكن حد يتأذى لو مقراهوش: ده «خطورة»، يعني [[strong]].
- التانية فيها كلمة بتتنطق بضغطة عشان تصحّح: لو شلت الضغطة من «شاي» المعنى بيضعف. يعني [[em]].
- التالتة أسامي منتجات عايز العين تلقطها وهي بتجري على المراجعة، من غير ما تكون أهم من باقي الكلام: [[b]].
- الرابعة اسم علمي بلغة تانية (لاتيني): نبرة مختلفة عن باقي الجملة، يعني [[i]]، ومعاها [[lang="la"]] عشان قارئ الشاشة يعرف إنها مش عربي.
- الخامسة معلومة عادية. مش كل جملة محتاجة عنصر.

**الغلطة الشائعة:** تحط [[strong]] على الخمسة «عشان يبانوا». لما كل حاجة مهمة مفيش حاجة مهمة، والتحذير الحقيقي بيضيع وسطهم.

~~~text الناتج
strong: 1   em: 1   b: 2   i: 1
font-weight:  strong = 700   b = 700   باقي الكلام = 400
font-style:   em = italic    i = italic
الدور (computedRole):  strong = strong   em = emphasis   b = generic   i = generic
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[<h1>عروض <strong>الجمعة</strong></h1>]]. العنوان أصلًا تقيل. الـ [[font-weight]] بتاع كلمة «الجمعة» هيبقى كام؟ وهتشوف فرق بعينك؟ توقّع وبعدين افتح تاب Computed.`, done: R`الـ h1 وزنه 700 والـ strong اللي جواه 900، وبالخط الافتراضي مفيش فرق باين خالص (عرض الكلمة هو هو). وعرفت ليه: المتصفح بيكتب [[font-weight: bolder]] مش [[bold]]، والخط نفسه مفيهوش وزن أتقل من 700.`, sol: R`~~~live 90 110 strong جوه h1
<h1>عروض <strong>الجمعة</strong></h1>
~~~

**التوقّع الصح:** الرقم بيعلى لـ 900، والشكل مبيتغيّرش.

**ليه 900؟** الستايل الافتراضي للمتصفح (مكتوب في مواصفة HTML، قسم Rendering) هو [[b, strong { font-weight: bolder; }]]. [[bolder]] معناها «أتقل من أبويا بدرجة»: لو الأب 400 يبقى 700، ولو الأب 700 (زي الـ h1) يبقى 900.

**وليه مفيش فرق باين؟** الخط الافتراضي هنا (Times New Roman) فيه وزنين بس: عادي وتقيل. فالمتصفح لما بتطلب منه 900 بيرسم التقيل اللي عنده. قست عرض نفس الكلمة بـ 700 وبـ 900 وطلع نفس الرقم.

**المعنى موجود برضه:** الدور [[strong]] موجود في شجرة الـ accessibility حتى لو العين مش شايفة فرق. ولو عايز الفرق يبان، ده شغل CSS (لون مثلًا)، وده في وحدة «CSS: مين بيكسب ومساحة كل عنصر».

**الغلطة الشائعة:** تشيل الـ strong «عشان مش باين». المعنى مش الشكل: الشكل بيتظبط بعدين بالـ CSS، والعنصر يفضل.

~~~text الناتج
h1      font-weight = 700
strong  font-weight = 900   الدور = strong
عرض كلمة «الجمعة»: بوزن 700 = 69.3px   بوزن 900 = 69.3px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة مطعم متخيل، كل عنصر فيها متاخد بشكله:

~~~html
<p><b>تحذير: الأرضية مبلولة.</b></p>
<p><strong>عن المطعم</strong></p>
<p>بنقدّم أكل بيتي من سنة <i>٢٠١٥</i>، وكل الخضار <i>طازة</i> من السوق كل يوم.</p>
<p><em>التوصيل مجاني جوه المدينة، والطلب بالتليفون أو من الموقع، والدفع كاش أو فيزا.</em></p>
~~~

فيها ٤ غلطات. لاقيهم وصلّحهم.`, done: R`بعد التصليح: التحذير بقى [[strong]]، و «عن المطعم» بقى [[<h2>]] (وتاب Accessibility بيقول heading مستوى 2)، و «طازة» بقت [[em]] والسنة من غير عنصر، والفقرة الأخيرة من غير [[em]] خالص. والعدد: strong 1، و em 1، و b صفر، و i صفر، و h2 واحد.`, work: { h: 230, start: R`<p><b>تحذير: الأرضية مبلولة.</b></p>
<p><strong>عن المطعم</strong></p>
<p>بنقدّم أكل بيتي من سنة <i>٢٠١٥</i>، وكل الخضار <i>طازة</i> من السوق كل يوم.</p>
<p><em>التوصيل مجاني جوه المدينة، والطلب بالتليفون أو من الموقع، والدفع كاش أو فيزا.</em></p>`, checks: [
              { say: R`التحذير جوه [[<strong>]] مش [[<b>]]`, q: "strong", has: "تحذير" },
              { say: R`«عن المطعم» بقى عنوان [[<h2>]]`, q: "h2", has: "عن المطعم" },
              { say: R`كلمة «طازة» عليها [[<em>]]`, q: "em", has: "طازة", n: 1 },
              { say: R`مفيش [[<b>]] ولا [[<i>]] في الصفحة`, q: "b, i", n: 0 },
              { say: R`فقرة التوصيل من غير [[<em>]]`, q: "em", has: "التوصيل", n: 0 },
            ] }, sol: R`~~~live 220 230 بعد التصليح
<p><strong>تحذير: الأرضية مبلولة.</strong></p>
<h2>عن المطعم</h2>
<p>بنقدّم أكل بيتي من سنة ٢٠١٥، وكل الخضار <em>طازة</em> من السوق كل يوم.</p>
<p>التوصيل مجاني جوه المدينة، والطلب بالتليفون أو من الموقع، والدفع كاش أو فيزا.</p>
~~~

**الغلطات الأربعة:**

1. تحذير بـ [[b]]. المواصفة نفسها كاتبة المثال ده كاستخدام غلط لـ [[b]]: التحذير «خطورة»، ودي شغلة [[strong]].
2. [[<p><strong>عن المطعم</strong></p>]] عنوان متنكّر. شكله عنوان، بس قارئ الشاشة اللي بيتنقل بين العناوين مش هيلاقيه. العنوان [[<h2>]].
3. [[i]] على سنة وعلى كلمة «طازة». السنة ملهاش أي نبرة مختلفة، فمتاخدش حاجة. و «طازة» الكاتب بيشدّ عليها، يعني [[em]].
4. [[em]] على فقرة كاملة عشان تبقى مايلة. دي مش ضغطة على كلمة، دي تنسيق. لو عايزها مايلة فعلًا يبقى CSS ([[font-style: italic]])، ودلوقتي سيبها عادية.

**الغلطة الشائعة:** تصلّح الشكل بس: تبدّل [[b]] بـ [[strong]] في كل حتة من غير ما تسأل «هو ده مهم فعلًا؟». التبديل الأعمى بيطلّع نفس المشكلة باسم تاني.

~~~text الناتج
                 strong   em   b   i   h2
قبل التصليح        1      1    1   2   0
بعد التصليح        1      1    0   0   1
الدور بتاع «عن المطعم»:  قبل = strong جوه paragraph    بعد = heading
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** بطاقة تعليمات لدوا كحة متخيل اسمه «هدوءين»: عنوان، وجملة تعريف فيها اسم المادة الفعالة بالإنجليزي، والجرعة، وتحذير خطير (متاخدوش مع أدوية الضغط)، وجوّه التحذير حتة أخطر (ولا للأطفال أقل من ٦ سنين)، وجملة فيها ضغطة على كلمة («بعد الأكل، مش قبله»).`, done: R`البطاقة فيها [[strong]] جوه [[strong]] (والداخلي وزنه 900)، و [[em]] واحد، و [[i lang="en"]] لاسم المادة، و [[b]] لاسم الدوا في جملة التعريف، ومفيش ولا [[strong]] على كلام عادي زي الجرعة.`, work: { h: 300, start: R`هدوءين: شراب للكحة
هدوءين شراب بيهدّي الكحة الناشفة. المادة الفعالة اسمها calmoxine (اسم متخيل).
الجرعة: معلقة صغيرة ٣ مرات في اليوم، بعد الأكل مش قبله.
تحذير: متاخدوش مع أدوية الضغط. وممنوع للأطفال أقل من ٦ سنين.`, checks: [
              { say: R`اسم البطاقة عنوان [[<h2>]]`, q: "h1, h2, h3", has: "هدوءين" },
              { say: R`اسم الدوا في أول جملة [[<b>]]`, q: "b", has: "هدوءين" },
              { say: R`اسم المادة [[<i>]] ومعاه [[lang="en"]]`, q: "i", has: "calmoxine", attr: ["lang", "en"] },
              { say: R`كلمة «بعد» عليها [[<em>]]`, q: "em", has: "بعد", n: 1 },
              { say: R`التحذير [[<strong>]] وجواه حتة الأطفال [[<strong>]] تاني`, q: "strong strong", has: "أطفال", n: 1 },
              { say: R`الجرعة كلام عادي من غير [[<strong>]]`, q: "strong", has: "الجرعة", n: 0 },
            ] }, sol: R`~~~live 220 300 بطاقة الدوا
<article>
  <h2>هدوءين: شراب للكحة</h2>
  <p><b>هدوءين</b> شراب بيهدّي الكحة الناشفة. المادة الفعالة اسمها <i lang="en">calmoxine</i> (اسم متخيل).</p>
  <p>الجرعة: معلقة صغيرة ٣ مرات في اليوم، <em>بعد</em> الأكل مش قبله.</p>
  <p><strong>تحذير: متاخدوش مع أدوية الضغط. <strong>وممنوع للأطفال أقل من ٦ سنين.</strong></strong></p>
</article>
~~~

**القرارات:**

- اسم الدوا في أول جملة [[b]]: عايز العين تلقطه، بس هو مش «أهم» من باقي الجملة.
- اسم المادة [[i]] ومعاه [[lang="en"]]: مصطلح بلغة تانية. الـ [[lang]] بيخلي قارئ الشاشة ينطقه إنجليزي.
- «بعد» عليها [[em]]: لو قريتها بصوت هتشدّ عليها، وهي اللي بتفرّق المعنى عن «قبل».
- التحذير كله [[strong]]، والحتة اللي عن الأطفال [[strong]] تاني جواه: المواصفة بتقول إن كل [[strong]] زيادة بيعلّي درجة الأهمية.
- الجرعة كلام عادي. لو حطيتها [[strong]] هي كمان، التحذير مبقاش بيتميّز.

**الغلطة الشائعة:** تقفل الـ tags بترتيب غلط: [[<strong>...<em>...</strong></em>]]. اللي اتفتح آخر واحد بيتقفل الأول.

~~~text الناتج
strong: 2  (الخارجي font-weight = 700، والداخلي = 900)
em: 1   b: 1   i: 1 (lang = en)
الأدوار: article ، heading (مستوى 2) ، strong ، strong ، emphasis
~~~` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب الجملة «أنا مش هسافر بكرة» أربع مرات، وكل مرة [[em]] على كلمة مختلفة. واكتب تحت كل واحدة: الجملة دي رد على إيه؟ وبعدين جاوب: لو شلت كل الـ tags، الأربع جمل هيفضل بينهم فرق؟`, done: R`كتبت أربع معاني مختلفة فعلًا (مين اللي هيسافر، وهل هيسافر أصلًا، وهيعمل إيه بدل السفر، وهيسافر إمتى)، وعرفت إن النص من غير tags واحد في الأربعة: الفرق كله شايله الـ [[em]].`, sol: R`~~~live 160 250 أربع ضغطات، أربع معاني
<p><em>أنا</em> مش هسافر بكرة.</p>
<p>أنا <em>مش</em> هسافر بكرة.</p>
<p>أنا مش <em>هسافر</em> بكرة.</p>
<p>أنا مش هسافر <em>بكرة</em>.</p>
~~~

| الضغطة على | بترد على إيه |
|---|---|
| أنا | «مين اللي مسافر؟» أنا لأ، حد تاني هو اللي هيسافر |
| مش | «انت مسافر بكرة صح؟» لأ خالص، نفي قاطع |
| هسافر | «هتعمل إيه بكرة؟» هعمل حاجة تانية غير السفر |
| بكرة | «مسافر إمتى؟» مش بكرة، يوم تاني |

**ده تعريف [[em]] في المواصفة:** مكان الضغطة بيغيّر معنى الجملة، فالعنصر جزء من المحتوى نفسه مش زينة. وعشان كده اسمه emphasis مش italic.

**ولو شلت الـ tags؟** النص الخام واحد في الأربعة. قريت [[textContent]] بتاع كل فقرة وطلعوا نفس السطر بالحرف. يعني المعلومة اللي بتفرّق بينهم موجودة في العنصر بس.

**الغلطة الشائعة:** تحط [[em]] على الجملة كلها. ساعتها مفيش كلمة بتتميّز، والمعنى رجع زي الجملة العادية بس مايلة.

~~~text الناتج
عدد الفقرات: 4    عدد النصوص المختلفة (textContent): 1
النص: أنا مش هسافر بكرة.
كل em:  font-style = italic   الدور = emphasis
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** افتح قسم [[b]] في مواصفة HTML (اللينك تحت الدرس) وجاوب من النص نفسه: المواصفة بتقول تستخدم [[b]] إمتى بالظبط؟ وإيه العناصر الأربعة اللي بتقول جرّبهم الأول؟ وإيه المثال اللي كاتباه كاستخدام غلط؟`, done: R`جبت الجملة اللي فيها «last resort»، وعدّيت العناصر الأربعة (العناوين، و [[em]]، و [[strong]]، و [[mark]])، ولقيت مثال التحذير اللي المواصفة بتقول إن الصح فيه [[strong]].`, sol: R`**الإجابة من نص المواصفة (قسم 4.5.21 The b element):**

~~~text من المواصفة
The b element should be used as a last resort when no other element is more
appropriate. In particular, headings should use the h1 to h6 elements, stress
emphasis should use the em element, importance should be denoted with the
strong element, and text marked or highlighted should use the mark element.
~~~

يعني [[b]] هو آخر اختيار: لما تكون عايز تلفت النظر لكلمة، ومفيش عنصر تاني معناه ينطبق عليها. والأربعة اللي يتجرّبوا الأول:

| لو الكلام ده | العنصر |
|---|---|
| عنوان | [[<h1>]] لحد [[<h6>]] |
| عليه ضغطة بتغيّر المعنى | [[<em>]] |
| مهم أو خطير أو مستعجل | [[<strong>]] |
| متعلّم عليه عشان ليه علاقة بحاجة | [[<mark>]] (الدرس الجاي) |

والاستخدامات الصح اللي المواصفة عدّتها لـ [[b]]: كلمات مفتاحية في ملخص، وأسامي منتجات في مراجعة، وأول جملة في خبر (الـ lede).

**المثال الغلط في المواصفة** هو ده، وبتقول إن الصح فيه [[strong]]:

~~~live 60 70 الغلط حسب المواصفة
<p><b>WARNING!</b> Do not frob the barbinator!</p>
~~~

~~~live 60 70 الصح
<p><strong>WARNING!</strong> Do not frob the barbinator!</p>
~~~

الاتنين شكلهم واحد بالظبط. الفرق في المعنى اللي بيوصل لأي حد مش بيشوف الشاشة.

**الغلطة الشائعة:** تصدّق إن [[b]] «اتلغى» من HTML. هو لسه عنصر سليم، بس معناه اتغيّر من «تقيل» لـ «لفت نظر من غير أهمية».

~~~text الناتج
النسخة الأولى:  b       font-weight = 700   الدور = generic
النسخة التانية: strong  font-weight = 700   الدور = strong
~~~` },
          ],
          title: "كلمة مهمة ولا كلمة عليها ضغطة؟ strong و em، وإخواتهم b و i",
          desc: R`[[<strong>]] بيقول إن الكلام ده مهم أو خطير أو مستعجل. و [[<em>]] بيقول إن الكلمة دي بتتنطق بضغطة بتغيّر معنى الجملة. المتصفح بيرسم الأول تقيل والتاني مايل، بس ده مجرد الشكل الافتراضي: العنصر بيتختار بمعناه.

و [[<b>]] و [[<i>]] شكلهم زيهم بالظبط ومعناهم مختلف: [[<b>]] لفت نظر من غير أهمية (اسم منتج، كلمة مفتاحية)، و [[<i>]] كلام بنبرة تانية (كلمة أجنبية، اسم علمي، فكرة في دماغ شخصية).`,
          example: R`<p><strong>تحذير:</strong> متقفلش الجهاز والتحديث شغال.</p>
<p>أنا <em>مقولتش</em> إنه خد الفلوس.</p>
<p>أنا مقولتش إنه <em>خد</em> الفلوس.</p>
<p>اللابتوب <b>نجم ١٤</b> أخف من <b>نجم ١٦</b> بنص كيلو.</p>
<p>الفرنساويين بيقولوا <i lang="fr">déjà vu</i> على الإحساس ده.</p>
<p><strong>ممنوع الدخول. <strong>خطر كهربا.</strong></strong></p>`,
          try: R`اكتب الجملة «أنا مقولتش إنه خد الفلوس» مرتين: مرة [[em]] على «مقولتش» ومرة على «الفلوس»، واقراهم بصوت عالي. وبعدين بدّل [[em]] بـ [[i]] في واحدة منهم: الشكل اتغيّر؟ افتح DevTools ← Elements ← تاب Accessibility ودوس على الكلمة في الحالتين وقارن.`,
          flag: "script",
          deep: {
            why: R`زمان HTML كان فيه عناصر للشكل بس: [[<b>]] يعني bold و [[<i>]] يعني italic. المشكلة إن «تقيل» مبيقولش ليه. هل ده تحذير؟ عنوان؟ اسم منتج؟ العين بتخمّن من السياق، بس قارئ الشاشة والبرامج مبيخمّنوش. فالمواصفة الحالية خلّت كل عنصر ليه معنى: [[strong]] للأهمية، و [[em]] للضغطة، وعرّفت [[b]] و [[i]] من جديد بمعاني تانية بدل ما تلغيهم. والشكل نفسه اتنقل للـ CSS.`,
            how: R`المتصفح عنده ملف CSS داخلي (اسمه user agent stylesheet) فيه [[b, strong { font-weight: bolder }]] و [[i, em { font-style: italic }]]. عشان كده [[strong]] و [[b]] شكلهم واحد. الفرق في شجرة الـ accessibility اللي المتصفح بيبنيها من الصفحة: [[strong]] دوره [[strong]]، و [[em]] دوره [[emphasis]]، و [[b]] و [[i]] دورهم [[generic]] (يعني «حتة نص من غير معنى خاص»). ده اتقاس في Chrome 157.

الأربعة عناصر جوه السطر (inline): مبيكسروش السطر، وبيتحطوا جوه [[<p>]] أو عنوان أو أي عنصر فيه نص. وينفع يتحطوا جوه بعض، وكل [[strong]] جوه [[strong]] بيعلّي درجة الأهمية، وكل [[em]] جوه [[em]] بيعلّي درجة الضغطة.`,
            when: R`اسأل السؤال بالترتيب: الكلام ده خطير أو مهم أو لازم يتقري الأول؟ يبقى [[strong]]. لو قريته بصوت هشدّ على الكلمة دي والمعنى هيتغيّر من غيرها؟ يبقى [[em]]. كلمة أجنبية أو اسم علمي أو فكرة في دماغ حد؟ [[i]] (ومعاها [[lang]] لو لغة تانية). اسم منتج أو كلمة مفتاحية عايز العين تلقطها بس؟ [[b]]. عايز الكلام يبقى تقيل «عشان شكله أحلى»؟ ولا واحد فيهم: ده CSS.`,
            mistakes: R`[[strong]] بدل العنوان: [[<p><strong>الأسعار</strong></p>]] شكله عنوان ومش عنوان، واللي بيتنقل بين العناوين بقارئ الشاشة مش هيلاقيه. الصح [[<h2>]].

[[strong]] على نص الصفحة كله أو على كل تاني جملة: لما كل حاجة مهمة مفيش حاجة بتتميّز.

[[em]] على فقرة كاملة عشان تبقى مايلة: دي مش ضغطة، ده تنسيق.

الخط المايل في العربي: الكتابة العربي تقليديًا مفيهاش خط مايل، وخطوط عربي كتير مفيهاش نسخة italic فالمتصفح بيميّل الحروف هندسيًا. شكله مش دايمًا مريح، وناس كتير بتغيّر شكل [[em]] في العربي بالـ CSS (لون مثلًا). ده مش سبب تسيب [[em]]: المعنى زي ما هو والشكل بيتغيّر.

ترتيب القفل: [[<strong>مهم <em>جدًا</strong></em>]] غلط. اللي اتفتح الأخير يتقفل الأول: [[<strong>مهم <em>جدًا</em></strong>]].`
          },
          teach: R`## الفكرة في سطرين

فيه أربع عناصر شكلهم اتنين بس: [[strong]] و [[b]] تقال، و [[em]] و [[i]] مايلين. اللي بيفرّق بينهم المعنى: مهم، ولا عليه ضغطة، ولا لفت نظر، ولا نبرة تانية.

كل الأرقام اللي في الوحدة دي اتقاست في **Chrome 157 (headless) على Windows 11**: الشكل من [[getComputedStyle]] (نفس اللي بتشوفه في DevTools ← Elements ← تاب Computed)، والدور من [[computedRole]] (نفس اللي في تاب Accessibility).

---

## ١. [[<strong>]]: الكلام ده مهم

المواصفة بتقول إن [[strong]] بيمثّل **أهمية أو خطورة أو استعجال**:

- **أهمية:** الحتة اللي فعلًا تهم في عنوان أو فقرة، وباقي الكلام تفاصيل.
- **خطورة:** تحذير أو تنبيه.
- **استعجال:** حاجة القارئ لازم يشوفها قبل غيرها.

~~~live 90 120 strong
<p><strong>تحذير:</strong> متقفلش الجهاز والتحديث شغال.</p>
<p>الطلب بيوصل في ٣ أيام. <strong>الدفع عند الاستلام بس.</strong></p>
~~~

الكلمة التقيلة في السطر الأول هي عنوان التحذير، وفي التاني جملة كاملة هي أهم حاجة في الفقرة.

ونقطة مهمة في المواصفة: [[strong]] **مبيغيّرش معنى الجملة**. «الدفع عند الاستلام بس» معناها واحد بالعنصر ومن غيره، هو بس بيقول إنها أهم من اللي حواليها.

---

## ٢. [[<em>]]: الضغطة اللي بتغيّر المعنى

[[em]] اختصار emphasis، والمواصفة بتسميه stress emphasis: الضغطة اللي بتحطها بصوتك على كلمة وانت بتتكلم. وعكس [[strong]]، مكان الضغطة **بيغيّر المعنى**:

~~~live 130 170 نفس الجملة، تلات معاني
<p>أنا <em>مقولتش</em> إنه خد الفلوس.</p>
<p>أنا مقولتش إنه <em>خد</em> الفلوس.</p>
<p>أنا مقولتش إنه خد <em>الفلوس</em>.</p>
~~~

| الضغطة على | المعنى اللي بيوصل |
|---|---|
| مقولتش | أنا منطقتهاش (يمكن لمّحت، يمكن كتبتها) |
| خد | يمكن استلفها أو لقاها، بس «خد» دي مش كلمتي |
| الفلوس | هو خد حاجة، بس مش الفلوس |

اقرا التلاتة بصوت عالي وهتلاقي نفسك بتشدّ على الكلمة المايلة. ده بالظبط اللي العنصر بيقوله.

---

## ٣. [[<b>]]: لفت نظر من غير أهمية

المواصفة: [[b]] حتة نص بنلفت لها النظر **لسبب عملي**، من غير أي أهمية زيادة ومن غير نبرة تانية. الأمثلة اللي كاتباها: كلمات مفتاحية في ملخص، وأسامي منتجات في مراجعة، وأول جملة في خبر.

~~~live 80 80 b
<p>اللابتوب <b>نجم ١٤</b> أخف من <b>نجم ١٦</b> بنص كيلو، وبطاريته بتعيش أكتر.</p>
~~~

الأسامي تقيلة عشان اللي بيمسح المراجعة بعينه يلاقيهم. بس «نجم ١٤» مش أهم من «بطاريته بتعيش أكتر». والمواصفة بتقول صراحة إن [[b]] هو **آخر اختيار**: لو فيه عنصر معناه ينطبق (عنوان، أو [[em]]، أو [[strong]]، أو [[mark]]) استخدمه هو.

---

## ٤. [[<i>]]: كلام بنبرة تانية

المواصفة: [[i]] حتة نص بصوت أو مزاج مختلف عن الكلام اللي حواليها. وعدّت: اسم علمي (تصنيف)، ومصطلح تقني، وتعبير من لغة تانية، وفكرة في دماغ شخصية، واسم سفينة.

~~~live 90 120 i
<p>الفرنساويين بيقولوا <i lang="fr">déjà vu</i> على الإحساس ده.</p>
<p><i>يا ترى قفلت الباب؟</i> فكّرت وهي نازلة السلم.</p>
~~~

### [[lang="fr"]]

[[lang]] اتشرح في درس «lang و dir»: بيقول لغة الحتة دي. المواصفة بتطلبه على أي كلمة من لغة غير لغة الصفحة، عشان قارئ الشاشة ينطقها بلغتها. وهنا [[fr]] يعني فرنساوي.

---

## ٥. نفس الشكل، معنى مختلف: القياس

حطيت الأربعة في فقرة واحدة وقريت الشكل والدور:

| العنصر | [[font-weight]] | [[font-style]] | الدور في شجرة الـ accessibility |
|---|---|---|---|
| [[<strong>]] | 700 | normal | [[strong]] |
| [[<b>]] | 700 | normal | [[generic]] |
| [[<em>]] | 400 | italic | [[emphasis]] |
| [[<i>]] | 400 | italic | [[generic]] |

- [[font-weight]] تُقل الخط: 400 العادي و 700 التقيل.
- [[font-style]] الخط مايل ولا لأ.
- الدور (role) هو اللي قارئ الشاشة بياخده. [[generic]] معناها «حتة نص عادية»: يعني [[b]] و [[i]] مبيوصّلوش أي معنى زيادة للي مش شايف الشاشة.

فالعين مبتفرّقش بين [[strong]] و [[b]]، والشجرة بتفرّق.

---

## ٦. عنصر جوه عنصر

### [[<strong>]] جوه [[<strong>]]

~~~live 60 80 درجتين من الأهمية
<p><strong>ممنوع الدخول. <strong>خطر كهربا.</strong></strong></p>
~~~

المواصفة: درجة الأهمية = عدد عناصر [[strong]] اللي الكلام جواها. فـ «خطر كهربا» أهم من «ممنوع الدخول». والقياس:

~~~text font-weight
strong الخارجي = 700
strong الداخلي = 900
~~~

الرقم علي عشان الستايل الافتراضي [[bolder]] (أتقل من الأب بدرجة). بس بالخط الافتراضي مش هتشوف فرق بعينك، لأن الخط مفيهوش وزن أتقل من 700. فالدرجة التانية موجودة في المعنى، ولو عايزها تبان هتحتاج CSS.

ونفس الكلام في [[em]]: [[em]] جوه [[em]] ضغطة أقوى، والاتنين [[italic]] فمفيش فرق في الشكل.

### [[<strong>]] و [[<em>]] مع بعض

~~~live 60 80 مهم وعليه ضغطة
<p>الباب ده <strong>بيتقفل <em>لوحده</em></strong> بعد دقيقة.</p>
~~~

«لوحده» تقيلة ومايلة: مهمة، وعليها ضغطة. والقاعدة في القفل: اللي اتفتح آخر واحد يتقفل الأول ([[</em>]] قبل [[</strong>]]).

---

## ٧. ليه مش «تقيل = strong»؟

لأن فيه تلات حاجات شكلها تقيل ومعناها مختلف. دي النسخة الغلط:

~~~live 110 150 غلط: strong عشان الشكل
<p><strong>مواعيد العمل</strong></p>
<p><strong>من السبت للخميس، من ٩ الصبح لـ ٥ المغرب. يوم الجمعة إجازة. الحجز بالتليفون.</strong></p>
~~~

ودي الصح:

~~~live 130 150 صح: كل حاجة بمعناها
<h2>مواعيد العمل</h2>
<p>من السبت للخميس، من ٩ الصبح لـ ٥ المغرب. <strong>يوم الجمعة إجازة.</strong> الحجز بالتليفون.</p>
~~~

| | النسخة الغلط | النسخة الصح |
|---|---|---|
| عدد العناوين (heading) | 0 | 1 (مستوى 2) |
| عدد [[strong]] | 2 | 1 |
| إيه اللي متميّز في الفقرة | ولا حاجة (كلها تقيلة) | «يوم الجمعة إجازة» بس |

في الغلط: «مواعيد العمل» مش عنوان، فاللي بيتنقل بين العناوين مش هيوصلها. والفقرة كلها مهمة، يعني مفيش حاجة مهمة.

ولو كل اللي انت عايزه إن الكلام يبقى تقيل من غير معنى، ده CSS:

~~~live 60 80 تقيل بالـ CSS
<p style="font-weight: bold">الكلام ده تقيل وخلاص، من غير ما يقول إنه مهم.</p>
~~~

[[style="font-weight: bold"]] سطر CSS مكتوب على العنصر نفسه بيقول «خلي الخط تقيل». هتتعلمه في درس «مقدمة CSS وتنسيق العناصر». دلوقتي كفاية تعرف إن الشكل ليه مكان تاني غير الـ HTML.

---

## ٨. قارئ الشاشة ومحرك البحث بياخدوا إيه؟

**قارئ الشاشة:** بياخد الدور من الشجرة ([[strong]] و [[emphasis]]، زي ما اتقاس). هل بيغيّر صوته عند الكلمة؟ دي معرفتش أجرّبها (مفيش قارئ شاشة في المعمل). صفحة [[em]] في MDN بتقول إن البرنامج اللي بيقرا النص هينطق الكلمة بضغطة، بس ده متروك لكل قارئ شاشة وإعداداته. فمتعتمدش على العنصر لوحده في تحذير: اكتب كلمة «تحذير» نفسها زي المثال، عشان المعنى يوصل بالنص كمان.

**محرك البحث:** بيقرا نفس الـ HTML، فالعنصر قدامه. بس مفيش في المواصفة ولا في MDN أي وعد إن [[strong]] بيرفع ترتيب الصفحة، فمتحشيش الصفحة [[strong]] عشان جوجل.

---

## الخلاصة

| عايز تقول إيه | العنصر | الشكل الافتراضي |
|---|---|---|
| ده مهم أو خطير أو مستعجل | [[<strong>]] | تقيل |
| الكلمة دي عليها ضغطة بتغيّر المعنى | [[<em>]] | مايل |
| بصّ هنا (اسم منتج، كلمة مفتاحية)، من غير أهمية | [[<b>]] | تقيل |
| نبرة تانية: كلمة أجنبية، اسم علمي، فكرة | [[<i>]] | مايل |
| عنوان | [[<h2>]] مش [[strong]] | |
| تقيل أو مايل عشان الشكل بس | CSS | |`,
          lines: [
            R`[[strong]] على كلمة «تحذير:» بس: هي عنوان التنبيه، والجملة اللي بعدها تفاصيله. ده استخدام «الخطورة».`,
            R`[[em]] على «مقولتش»: الضغطة هنا معناها إني منطقتش الكلام ده (يمكن لمّحت).`,
            R`نفس الجملة والضغطة على «خد»: المعنى بقى إنه يمكن استلفها أو لقاها. الكلمات واحدة والمعنى اتغيّر.`,
            R`[[b]] على اسمين منتجين: لفت نظر للعين وهي بتمسح المراجعة، من غير ما الأسامي تبقى أهم من باقي الجملة.`,
            R`[[i]] لتعبير من لغة تانية، و [[lang="fr"]] بيقول إنه فرنساوي عشان قارئ الشاشة ينطقه صح.`,
            R`[[strong]] جوه [[strong]]: «خطر كهربا» درجة أهمية أعلى من «ممنوع الدخول». الداخلي وزنه المحسوب 900 والخارجي 700.`
          ],
          sol: R`**الشكل:** مبيتغيّرش خالص. [[em]] و [[i]] الاتنين [[font-style: italic]]، فلو بصّيت على الصفحة بس مش هتعرف مين فيهم مين.

**تاب Accessibility:** لما تدوس على الكلمة وهي [[em]] هتلاقي دورها [[emphasis]]. ولما تبدّلها بـ [[i]] الدور ده بيختفي والكلمة بتبقى نص عادي جوه الفقرة (الدور المحسوب [[generic]]).

**وانت بتقرا بصوت:** في الأولى بتشدّ على «مقولتش» (بتنفي إنك قلت)، وفي التانية على «الفلوس» (هو خد حاجة تانية). ده معنى مش شكل، وعشان كده مكانه [[em]] مش [[i]] ومش CSS.

~~~text الناتج (Chrome 157)
<em>مقولتش</em>   font-style = italic   الدور = emphasis
<i>مقولتش</i>     font-style = italic   الدور = generic
~~~`,
          ref: [
            { t: "WHATWG: the strong element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-strong-element" },
            { t: "WHATWG: the em element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-em-element" },
            { t: "WHATWG: the b element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-b-element" },
            { t: "WHATWG: the i element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-i-element" },
            { t: "MDN: <strong>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong" },
            { t: "MDN: <em>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/em" },
            { t: "MDN: <b>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/b" },
            { t: "MDN: <i>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/i" },
          ],
          pre: [{ to: "css/lang و dir", why: R`الـ [[lang]] اللي بنحطه على الكلمة الأجنبية جوه [[<i>]] مشروح هناك` }]
        },
        {
          cmd: "mark و small و del و ins",
          practice: [
            { lvl: 'سريع', t: R`**اختار العنصر:** [[s]] ولا [[del]] و [[ins]] ولا ولا حاجة؟
١. كارت منتج: السعر كان ٤٠٠ وبقى ٣٢٠.
٢. خبر منشور كان مكتوب فيه «٣ مصابين» والمحرر صحّحه لـ «٥ مصابين» وعايز التصحيح يبان.
٣. إعلان: «العرض ساري لحد الجمعة» والعرض خلص، بس الإعلان لسه معروض.
٤. لايحة النادي: بند اتشال رسميًا يوم ١ نوفمبر وبند جديد اتحط مكانه.`, done: R`السعر القديم والعرض المنتهي [[s]]، وتصحيح الخبر وتعديل اللايحة [[del]] مع [[ins]]، وعلى تعديل اللايحة [[datetime="2026-11-01"]]. والعدد في الصفحة: [[s]] اتنين، و [[del]] اتنين، و [[ins]] اتنين.`, work: { h: 200, start: R`<p>السعر: ٤٠٠ جنيه ٣٢٠ جنيه.</p>
<p>الحادثة فيها ٣ ٥ مصابين.</p>
<p>العرض ساري لحد الجمعة. العرض خلص.</p>
<p>الضيف بيدخل ببلاش. الضيف بيدفع تذكرة يوم.</p>`, checks: [
              { say: R`السعر القديم «٤٠٠ جنيه» في [[<s>]]`, q: "s", has: "٤٠٠" },
              { say: R`العرض المنتهي «ساري لحد الجمعة» في [[<s>]]`, q: "s", has: "العرض ساري" },
              { say: R`تصحيح الخبر وتعديل اللايحة: [[<del>]] اتنين`, q: "del", n: 2 },
              { say: R`وجنب كل [[<del>]] واحد [[<ins>]]: اتنين`, q: "ins", n: 2 },
              { say: R`تعديل اللايحة عليه [[datetime="2026-11-01"]] في الاتنين`, q: "del, ins", attr: ["datetime", "2026-11-01"], n: 2 },
            ] }, sol: R`~~~live 160 200 الحل
<p>السعر: <s>٤٠٠ جنيه</s> ٣٢٠ جنيه.</p>
<p>الحادثة فيها <del>٣</del> <ins>٥</ins> مصابين.</p>
<p><s>العرض ساري لحد الجمعة.</s> العرض خلص.</p>
<p><del datetime="2026-11-01">الضيف بيدخل ببلاش.</del> <ins datetime="2026-11-01">الضيف بيدفع تذكرة يوم.</ins></p>
~~~

**السؤال اللي بيفرّق:** هل المستند نفسه اتعدّل، وعايز التعديل يبان؟

- السعر القديم والعرض المنتهي: محدش «عدّل مستند». دي معلومة مبقتش سارية ولسه معروضة عشان المقارنة. ده تعريف [[s]] في المواصفة: كلام مبقاش دقيق أو مبقاش يخص.
- الخبر واللايحة: فيه نسخة قديمة ونسخة جديدة من نفس النص، والقارئ من حقه يشوف إيه اللي اتغيّر. ده [[del]] (اتشال) و [[ins]] (اتضاف).

والمواصفة كاتباها صريحة في قسم [[s]]: العنصر ده مش مناسب لتعديلات المستند، للتعديلات استخدم [[del]].

**الغلطة الشائعة:** [[del]] على السعر القديم. الشكل واحد بالظبط (خط في النص)، بس المعنى بقى «السعر ده اتمسح من المستند» بدل «السعر ده مبقاش ساري».

~~~text الناتج
s: 2   del: 2   ins: 2
text-decoration:  s = line-through   del = line-through   ins = underline
del التاني:  dateTime = 2026-11-01
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الخط العادي 16px. [[<small>]] جواه [[<small>]] جواه [[<small>]]: حجم كل واحد كام؟ و [[<small>]] جوه [[<h1>]] (اللي حجمه 32px)؟ توقّع وبعدين شوف تاب Computed.`, done: R`الأرقام: 13.33 ثم 11.11 ثم 9.26 بيكسل، وجوه الـ h1 بقى 26.67. وعرفت إن [[small]] مش «حجم ثابت صغير»: هو أصغر من أبوه بنسبة (هنا خمسة على ستة)، وإن تلات درجات بيطلّعوا خط محدش يعرف يقراه.`, sol: R`~~~live 120 160 small جوه small
<h1>عنوان <small>وجنبه ملحوظة</small></h1>
<p>عادي <small>واحد <small>اتنين <small>تلاتة</small></small></small></p>
~~~

**ليه الأرقام دي:** الستايل الافتراضي في المواصفة [[small { font-size: smaller; }]]. [[smaller]] معناها «أصغر من الأب بدرجة»، و Chrome بيحسبها هنا بضرب حجم الأب في ٥/٦:

- 16 × ٥/٦ = 13.33
- 13.33 × ٥/٦ = 11.11
- 11.11 × ٥/٦ = 9.26
- وجوه الـ h1: 32 × ٥/٦ = 26.67

**الدرس من ده:** [[small]] معناه «ملحوظة جانبية»، ومعنى زي ده مبيتكررش جوه نفسه. لو لقيت نفسك بتحط [[small]] جوه [[small]] عشان الخط يصغر أكتر، انت بتستخدمه للشكل، وده شغل CSS.

**الغلطة الشائعة:** [[<h1>العنوان <small>عنوان فرعي</small></h1>]] عشان العنوان الفرعي يطلع أصغر. المواصفة بتقول صراحة إن [[small]] ممنوع للعناوين الفرعية.

~~~text الناتج
h1 = 32px          small جوه h1 = 26.6667px
p = 16px           small = 13.3333px   small small = 11.1111px   small small small = 9.25926px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** إعلان اشتراك في جيم متخيل:

~~~html
<p><u>مهم جدًا:</u> العرض لحد آخر الشهر بس.</p>
<p>الاشتراك <del>٤٠٠ جنيه</del> ٣٢٠ جنيه في الشهر. <mark>وفّر ٨٠ جنيه!</mark></p>
<p><small>الاشتراك بيتجدد كل شهر لوحده. تقدر تلغي في أي وقت من صفحة حسابك. لو لغيت في نص الشهر الاشتراك بيفضل شغال لآخره. الفلوس مبتتردش عن الشهر اللي بدأ.</small></p>
<p>السعر مش شامل الضريبة.</p>
~~~

فيها ٤ عناصر في غير مكانها، وجملة محتاجة عنصر ومش واخداه.`, done: R`بعد التصليح مفيش [[u]] ولا [[del]] ولا [[mark]]: «مهم جدًا» بقت [[strong]]، والسعر القديم [[s]]، و «وفّر ٨٠ جنيه» [[b]]، وفقرة الشروط الطويلة من غير [[small]]، وجملة الضريبة هي اللي بقت [[small]].`, work: { h: 260, start: R`<p><u>مهم جدًا:</u> العرض لحد آخر الشهر بس.</p>
<p>الاشتراك <del>٤٠٠ جنيه</del> ٣٢٠ جنيه في الشهر. <mark>وفّر ٨٠ جنيه!</mark></p>
<p><small>الاشتراك بيتجدد كل شهر لوحده. تقدر تلغي في أي وقت من صفحة حسابك. لو لغيت في نص الشهر الاشتراك بيفضل شغال لآخره. الفلوس مبتتردش عن الشهر اللي بدأ.</small></p>
<p>السعر مش شامل الضريبة.</p>`, checks: [
              { say: R`«مهم جدًا» بقت [[<strong>]]`, q: "strong", has: "مهم جدًا" },
              { say: R`مفيش [[<u>]] ولا [[<del>]] ولا [[<mark>]] في الصفحة`, q: "u, del, mark", n: 0 },
              { say: R`السعر القديم «٤٠٠ جنيه» في [[<s>]]`, q: "s", has: "٤٠٠" },
              { say: R`«وفّر ٨٠ جنيه» في [[<b>]]`, q: "b", has: "وفّر" },
              { say: R`فقرة الشروط الطويلة من غير [[<small>]]`, q: "small", has: "بيتجدد", n: 0 },
              { say: R`جملة الضريبة هي اللي في [[<small>]]`, q: "small", has: "الضريبة", n: 1 },
            ] }, sol: R`~~~live 200 260 بعد التصليح
<p><strong>مهم جدًا:</strong> العرض لحد آخر الشهر بس.</p>
<p>الاشتراك <s>٤٠٠ جنيه</s> ٣٢٠ جنيه في الشهر. <b>وفّر ٨٠ جنيه!</b></p>
<p>الاشتراك بيتجدد كل شهر لوحده. تقدر تلغي في أي وقت من صفحة حسابك. لو لغيت في نص الشهر الاشتراك بيفضل شغال لآخره. الفلوس مبتتردش عن الشهر اللي بدأ.</p>
<p><small>السعر مش شامل الضريبة.</small></p>
~~~

**الخمس تصليحات:**

1. [[u]] على «مهم جدًا»: خط تحت كلمة في صفحة ويب معناه عند القارئ «لينك». والمعنى المطلوب أهمية، يعني [[strong]].
2. [[del]] على السعر القديم: السعر مبقاش ساري، مش «اتمسح من مستند». يبقى [[s]].
3. [[mark]] على «وفّر ٨٠ جنيه»: [[mark]] للحتة اللي ليها علاقة باللي القارئ بيعمله دلوقتي (زي كلمة البحث)، مش للدعاية. دي جملة عايزين العين تلقطها، يعني [[b]].
4. [[small]] على فقرة شروط من أربع جمل: المواصفة بتقول إن [[small]] لحتة قصيرة، مش لفقرات. والشروط دي أصلًا مهمة للي هيدفع، فمينفعش تتصغّر.
5. «السعر مش شامل الضريبة» هي الملحوظة الجانبية القصيرة (small print) اللي [[small]] معمول عشانها.

**الغلطة الشائعة:** تصغّر الشروط «عشان الصفحة تبقى أنضف». لو المعلومة هتفرق مع القارئ، مكانها نص عادي.

~~~text الناتج
          u   del   mark   small   strong   s   b
قبل       1    1     1       1       0      0   0
بعد       0    0     0       1       1      1   1
small بعد التصليح: «السعر مش شامل الضريبة.»  font-size = 13.3333px
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة نتايج بحث في مكتبة متخيلة عن كلمة «رواية»: عنوان فيه الكلمة اللي اتبحث عنها، وتلات نتايج، كل نتيجة [[<article>]] فيه عنوان الكتاب ([[<h3>]]) وسطر وصف، وكلمة «رواية» متعلّم عليها في كل مكان ظهرت فيه، وتحت كل نتيجة ملحوظة صغيرة بحالة التوفر.`, done: R`الصفحة فيها ٣ [[article]]، وكلمة «رواية» جوه [[mark]] في كل مرة ظهرت في النتايج (٥ مرات)، وخلفيتها صفرا، وكل نتيجة تحتها [[small]] واحد. ومفيش [[mark]] في عنوان الصفحة نفسه.`, work: { h: 440, start: R`نتايج البحث عن «رواية»
البحر البعيد
أول رواية للكاتبة، عن صياد بيدوّر على أخوه.
متوفرة: ٤ نسخ
ليالي المدينة
رواية قصيرة في ١٢٠ صفحة.
متوفرة: نسخة واحدة
إزاي تكتب رواية
كتاب تعليمي لأي حد عايز يكتب أول رواية ليه.
مش متوفر دلوقتي`, checks: [
              { say: R`تلات نتايج كل واحدة [[<article>]]`, q: "article", n: 3 },
              { say: R`عنوان كل كتاب [[<h3>]] جوه الـ [[<article>]] بتاعه`, q: "article > h3", n: 3 },
              { say: R`كلمة «رواية» جوه [[<mark>]] في كل مرة ظهرت في النتايج (٥ مرات)`, q: "mark", has: "رواية", n: 5 },
              { say: R`مفيش [[<mark>]] في عنوان الصفحة نفسه`, q: "h1 mark, h2 mark", n: 0 },
              { say: R`تحت كل نتيجة [[<small>]] لحالة التوفر`, q: "article small", n: 3 },
            ] }, sol: R`~~~live 410 520 نتايج البحث
<h2>نتايج البحث عن «رواية»</h2>
<article>
  <h3><mark>رواية</mark> البحر البعيد</h3>
  <p>أول <mark>رواية</mark> للكاتبة، عن صياد بيدوّر على أخوه.</p>
  <p><small>متوفرة: ٤ نسخ</small></p>
</article>
<article>
  <h3>ليالي المدينة</h3>
  <p><mark>رواية</mark> قصيرة في ١٢٠ صفحة.</p>
  <p><small>متوفرة: نسخة واحدة</small></p>
</article>
<article>
  <h3>إزاي تكتب <mark>رواية</mark></h3>
  <p>كتاب تعليمي لأي حد عايز يكتب أول <mark>رواية</mark> ليه.</p>
  <p><small>مش متوفر دلوقتي</small></p>
</article>
~~~

**ليه [[mark]] هنا بالذات:** المواصفة بتقول إن [[mark]] في نص الصفحة العادي معناه «الحتة دي ليها علاقة باللي المستخدم بيعمله دلوقتي»، ومثالها هو ده بالظبط: الكلمات اللي طابقت البحث. الكتاب نفسه مش مكتوب فيه إن الكلمة دي مهمة، انت اللي علّمت عليها عشان القارئ بيدوّر عليها.

**وليه مفيش [[mark]] في عنوان الصفحة:** «رواية» في العنوان هي كلمة البحث نفسها، مش نتيجة طابقتها.

**و [[small]]:** حالة التوفر ملحوظة جانبية قصيرة تحت كل نتيجة.

**الغلطة الشائعة:** [[<span style="background: yellow">]] بدل [[mark]]. الشكل واحد، بس [[mark]] بيحط الدور [[mark]] في الشجرة، والـ span مبيقولش حاجة.

~~~text الناتج
article: 3   mark: 5   small: 3
mark:  background-color = rgb(255, 255, 0)   color = rgb(0, 0, 0)   الدور = mark
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** دي «سياسة الاسترجاع» لمتجر متخيل قبل وبعد تعديل اتعمل يوم ١٢ نوفمبر ٢٠٢٦ الساعة ١٠ الصبح بتوقيت القاهرة (+02:00)، وشرح التعديل في صفحة [[/policy-changes.html#nov-2026]]:

~~~text قبل
تقدر ترجّع أي منتج خلال ٣٠ يوم.
المنتج لازم يكون في علبته.
مصاريف الشحن علينا.
~~~

~~~text بعد
تقدر ترجّع أي منتج خلال ١٤ يوم.
المنتج لازم يكون في علبته.
مصاريف الشحن على العميل.
المنتجات المخفّضة مبتترجعش.
~~~

اكتب نسخة واحدة التعديلات باينة فيها.`, done: R`الصفحة فيها ٢ [[del]] و ٣ [[ins]]، كلهم عليهم نفس [[datetime]] ونفس [[cite]]، والسطر اللي متغيّرش من غير أي عنصر، والسطر الجديد كله [[<ins>]] حوالين [[<p>]]. ولو قريت الصفحة وطنّشت المشطوب تطلع نسخة «بعد» بالظبط.`, work: { h: 260, start: R`<h2>سياسة الاسترجاع</h2>
<p>تقدر ترجّع أي منتج خلال ٣٠ يوم.</p>
<p>المنتج لازم يكون في علبته.</p>
<p>مصاريف الشحن علينا.</p>`, checks: [
              { say: R`الحاجات اللي اتشالت في [[<del>]]: اتنين`, q: "del", n: 2 },
              { say: R`الحاجات الجديدة في [[<ins>]]: تلاتة`, q: "ins", n: 3 },
              { say: R`السطر الجديد كله [[<ins>]] حوالين [[<p>]]`, q: "ins > p", has: "مبتترجعش", n: 1 },
              { say: R`كل [[<del>]] و [[<ins>]] عليه [[datetime="2026-11-12T10:00+02:00"]]`, q: "del, ins", attr: ["datetime", "2026-11-12T10:00+02:00"], n: 5 },
              { say: R`وكلهم عليهم [[cite="/policy-changes.html#nov-2026"]]`, q: "del, ins", attr: ["cite", "/policy-changes.html#nov-2026"], n: 5 },
              { say: R`السطر اللي متغيّرش («في علبته») من غير [[<del>]] ولا [[<ins>]]`, q: "del, ins", has: "علبته", n: 0 },
            ] }, sol: R`~~~live 210 260 السياسة والتعديلات باينة
<h2>سياسة الاسترجاع</h2>
<p>تقدر ترجّع أي منتج خلال <del cite="/policy-changes.html#nov-2026" datetime="2026-11-12T10:00+02:00">٣٠</del> <ins cite="/policy-changes.html#nov-2026" datetime="2026-11-12T10:00+02:00">١٤</ins> يوم.</p>
<p>المنتج لازم يكون في علبته.</p>
<p>مصاريف الشحن <del cite="/policy-changes.html#nov-2026" datetime="2026-11-12T10:00+02:00">علينا</del> <ins cite="/policy-changes.html#nov-2026" datetime="2026-11-12T10:00+02:00">على العميل</ins>.</p>
<ins cite="/policy-changes.html#nov-2026" datetime="2026-11-12T10:00+02:00">
  <p>المنتجات المخفّضة مبتترجعش.</p>
</ins>
~~~

**القرارات:**

- التعديل على قد اللي اتغيّر: «٣٠» بقت «١٤»، مش الجملة كلها. كده القارئ بيشوف الفرق من أول نظرة.
- السطر التاني متغيّرش، فمفيش عليه حاجة.
- السطر الرابع فقرة جديدة كاملة، فالـ [[ins]] حوالين الـ [[<p>]] مش جواه. [[del]] و [[ins]] هما العنصرين الوحيدين في الوحدة دي اللي ينفع يتحطوا حوالين فقرات.
- [[datetime]] بالصيغة الكاملة: التاريخ، ثم [[T]]، ثم الساعة، ثم فرق التوقيت عن UTC ([[+02:00]] للقاهرة).
- [[cite]] لينك لصفحة بتشرح التعديل. مش بيظهر للقارئ، فلو عايزه يتشاف اكتب لينك عادي تحت السياسة.

**الغلطة الشائعة:** [[<ins>]] واحد يبدأ في نص فقرة ويخلص في نص الفقرة اللي بعدها. المواصفة بتقول إن التعديل ميعدّيش حدود الفقرة: كل فقرة ليها عنصرها.

~~~text الناتج
del: 2   ins: 3
كل واحد:  dateTime = 2026-11-12T10:00+02:00
          cite = https://example.test/policy-changes.html#nov-2026   (لو الصفحة على example.test)
آخر ins:  جواه عنصر p واحد
النص من غير المشطوب: نفس نسخة «بعد» سطر بسطر
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** [[cite]] و [[datetime]] مبيظهروش في الصفحة. اثبت إنهم موجودين: اكتب [[<del cite="/log.html#fix" datetime="2026-11-10">غلط</del>]] في صفحة، وفي الـ Console اقرا [[document.querySelector('del').cite]] و [[.dateTime]]. وبعدين غيّر الـ [[datetime]] لكلمة «امبارح» واقرا تاني: حصل خطأ؟`, done: R`[[.cite]] رجّع العنوان كامل (المتصفح كمّل المسار على عنوان الصفحة)، و [[.dateTime]] رجّع النص زي ما كتبته. و «امبارح» مطلّعتش أي خطأ ولا تحذير، بس [[new Date('امبارح')]] بيرجّع [[Invalid Date]]: يعني المتصفح مش بيراجع القيمة، وانت المسؤول عن الصيغة.`, sol: R`~~~live 60 80 الصفحة
<p>الإجابة: <del cite="/log.html#fix" datetime="2026-11-10">غلط</del> <ins cite="/log.html#fix" datetime="2026-11-10">صح</ins></p>
~~~

وفي الـ Console (السطور دي JavaScript، هتتعلمه في كورسه. دلوقتي انسخها زي ما هي):

~~~js
document.querySelector('del').cite
document.querySelector('del').dateTime
new Date(document.querySelector('del').dateTime)
~~~

**اللي بيحصل:**

- [[.cite]] خاصية بترجّع قيمة الـ attribute بعد ما المتصفح يحوّلها لعنوان كامل. أنا كتبت [[/log.html#fix]] والصفحة كانت مفتوحة من ملف على الجهاز، فرجع [[file:///C:/log.html#fix]]. على موقع حقيقي هيرجع [[https://موقعك/log.html#fix]].
- [[.dateTime]] (بحرف T كبير في JavaScript) بترجّع النص زي ما هو.
- [[new Date(...)]] بيحاول يفهم النص كتاريخ. مع [[2026-11-10]] نجح، ومع «امبارح» رجّع [[Invalid Date]].

**ليه مفيش خطأ؟** المتصفح مبيعملش حاجة بالـ [[datetime]] غير إنه يحفظه. المواصفة بتقول إن القيمة اللي مش تاريخ سليم معناها «التعديل ده ملوش وقت مسجّل»، والصفحة بتكمّل عادي. اللي بيمسك الغلطة دي هو الـ validator (validator.w3.org/nu)، مش المتصفح.

**الغلطة الشائعة:** تكتب التاريخ بالشكل اللي بتقراه ([[10/11/2026]]). ده عند ناس ١٠ نوفمبر وعند ناس ١١ أكتوبر. الصيغة الوحيدة المقبولة سنة-شهر-يوم.

~~~text الناتج (الصفحة مفتوحة كملف)
del.cite      = file:///C:/log.html#fix
del.dateTime  = 2026-11-10
new Date(...) = 2026-11-10T00:00:00.000Z

بعد ما datetime بقى «امبارح»:
del.dateTime  = امبارح
new Date(...) = Invalid Date
أخطاء في الـ Console: 0
~~~` },
          ],
          title: "هايلايت، وملحوظة جانبية، وتعديل باين: mark و small و del و ins (ومعاهم s و u)",
          desc: R`[[<mark>]] بيعلّم على حتة ليها علاقة باللي القارئ بيدوّر عليه (زي كلمة البحث). و [[<small>]] ملحوظة جانبية قصيرة (small print). و [[<del>]] و [[<ins>]] بيورّوا إن المستند اتعدّل: ده اتشال وده اتضاف. و [[<s>]] كلام مبقاش ساري (سعر قديم)، و [[<u>]] تعليم من غير كلام (زي غلطة إملائية).

الستة ليهم شكل افتراضي (خلفية صفرا، خط أصغر، خط في النص، خط تحت)، وكل واحد معناه مختلف عن اللي شكله زيه.`,
          example: R`<p>نتايج البحث عن «قهوة»: أحسن <mark>قهوة</mark> يمني في المنصورة.</p>
<p>الاشتراك ٩٩ جنيه في الشهر. <small>السعر مش شامل الضريبة.</small></p>
<p>السعر قبل الخصم <s>٢٥٠ جنيه</s>، ودلوقتي ١٩٩ جنيه.</p>
<p>ميعاد الورشة: <del cite="/changes.html#c12" datetime="2026-11-10">الخميس</del> <ins cite="/changes.html#c12" datetime="2026-11-10T14:05+02:00">السبت</ins>.</p>
<p>كتب في الامتحان: الفاعل <u>منصوب</u> دايمًا.</p>`,
          try: R`اكتب سطرين شكلهم واحد: [[<p>السعر <s>٢٥٠</s> ١٩٩</p>]] و [[<p>السعر <del>٢٥٠</del> ١٩٩</p>]]. قارنهم بعينك، وبعدين افتح تاب Accessibility ودوس على الرقم المشطوب في كل واحد. وبعدها زوّد سطر فيه [[<u>كلمة</u>]] وجنبه لينك [[<a href="#">لينك</a>]]: تعرف تفرّق بينهم من غير اللون؟`,
          flag: "script",
          deep: {
            why: R`فيه أربع حاجات بتحصل للنص في أي موقع حقيقي ومفيش كلمة عادية بتقولها: «دي الحتة اللي بتدوّر عليها» (نتايج البحث)، و «دي ملحوظة قانونية جنب السعر»، و «ده كان السعر»، و «الجملة دي اتغيّرت يوم كذا». من غير عناصر ليها معنى هتعملهم بـ [[<span>]] ولون، والمعنى هيفضل محبوس في الشكل: اللي مش شايف اللون مش هيعرف إن السعر ده قديم.`,
            how: R`الستة عناصر جوه السطر (inline). الستايل الافتراضي في مواصفة HTML: [[mark { background: yellow; color: black }]]، و [[small { font-size: smaller }]]، و [[del, s { text-decoration: line-through }]]، و [[ins, u { text-decoration: underline }]].

والأدوار اللي Chrome 157 بيحطها في شجرة الـ accessibility: [[mark]] دوره [[mark]]، و [[del]] و [[s]] دورهم [[deletion]]، و [[ins]] دوره [[insertion]]، و [[small]] و [[u]] دورهم [[generic]].

[[del]] و [[ins]] مختلفين عن الباقي في حاجتين: ليهم attributes ([[cite]] و [[datetime]])، وينفع يتحطوا حوالين فقرات كاملة مش بس جوه السطر.`,
            when: R`[[mark]]: كلمات البحث في النتايج، أو حتة في اقتباس انت عايز تلفت لها النظر والكاتب الأصلي مكانش مميّزها.

[[small]]: «السعر مش شامل الضريبة»، وسطر حقوق النشر، و «الصورة للتوضيح بس»، وأي تنويه قصير.

[[s]]: سعر قديم، وعرض خلص، ومعلومة مبقتش صح ولسه معروضة.

[[del]] و [[ins]]: تصحيح في خبر، وتعديل في سياسة أو لايحة، وأي مكان القارئ من حقه يعرف إن النص اتغيّر.

[[u]]: تقريبًا مش هتحتاجه. المواصفة عدّت استخدامين: تعليم غلطة إملائية، وعلامة أسماء العلم في الصيني.`,
            mistakes: R`[[mark]] للأهمية: «مهم» شغلة [[strong]]. [[mark]] معناه «ليه علاقة»، مش «مهم».

[[small]] على فقرات أو صفحة شروط كاملة: المواصفة بتقول إنه لحتة قصيرة بس، وإن صفحة الشروط نفسها محتواها هو النص الأساسي مش ملحوظة جانبية.

[[small]] للعنوان الفرعي: ممنوع بنص المواصفة.

[[del]] للسعر القديم: ده [[s]]. و [[s]] لتعديل المستند: ده [[del]].

[[u]] للتأكيد أو لعنوان كتاب: القارئ هيفتكره لينك ويدوس عليه.

الاعتماد على الخط المشطوب لوحده: اللي مش شايف الشاشة ممكن ميوصلوش إن الرقم ده قديم. اكتب «قبل الخصم» أو «السعر القديم» بالكلام.

[[datetime="10/11/2026"]]: مش صيغة سليمة. الصيغة [[2026-11-10]].`
          },
          teach: R`## الفكرة في سطرين

الدرس اللي فات كان عن كلام **مهم** أو **عليه ضغطة**. الدرس ده عن أربع حالات تانية: كلام **ليه علاقة** باللي بتدوّر عليه، وكلام **جانبي**، وكلام **مبقاش ساري**، وكلام **اتعدّل**. والقياسات من Chrome 157.

---

## ١. [[<mark>]]: الحتة اللي ليها علاقة

تخيّل قلم الهايلايتر الأصفر. المواصفة بتقول إن [[mark]] حتة نص متعلّم عليها **للرجوع ليها**، عشان ليها علاقة بسياق تاني. وفي نص الصفحة العادي: حتة ليها علاقة باللي المستخدم بيعمله دلوقتي.

~~~live 90 110 mark في نتايج البحث
<p>نتايج البحث عن «قهوة»:</p>
<p>أحسن <mark>قهوة</mark> يمني في المنصورة، محمّصة طازة كل أسبوع.</p>
~~~

الكلمة اللي خلفيتها صفرا هي اللي طابقت البحث. اللي كتب وصف المحل مكانش مميّزها، الصفحة هي اللي علّمت عليها عشانك.

### [[mark]] ولا [[strong]]؟

~~~live 80 100 مهم، وليه علاقة
<p><strong>أي شغل مش محفوظ هيتمسح لما تقفل.</strong> <mark>الملف بيتحفظ في فولدر المستندات.</mark></p>
~~~

لو القارئ سأل «الملف بيتحفظ فين؟»: الجملة الأولى **مهمة** دايمًا لأي حد (تحذير)، والتانية هي اللي **ليها علاقة** بسؤاله هو. المواصفة فيها مثال بنفس الفكرة: كتاب مدرسي متعلّم فيه على اللي جاي في الامتحان، وتحذيرات الأمان مهمة بس مش متعلّم عليها.

والقياس:

~~~text mark
background-color = rgb(255, 255, 0)    (أصفر)
color            = rgb(0, 0, 0)        (أسود، حتى لو باقي الصفحة لونها تاني)
الدور            = mark
~~~

**مش لتلوين الكود:** تلوين كلمات الكود (syntax highlighting) بيتعمل بـ [[<span>]] و CSS. المواصفة و MDN قايلينها الاتنين.

---

## ٢. [[<small>]]: الملحوظة الجانبية

المواصفة: [[small]] بيمثّل **side comments** زي الـ small print: تنويهات، وتحفّظات، وقيود قانونية، وحقوق نشر.

~~~live 90 120 small
<p>الاشتراك ٩٩ جنيه في الشهر. <small>السعر مش شامل الضريبة.</small></p>
<p><small>© ٢٠٢٦ جيم الأبطال. كل الحقوق محفوظة.</small></p>
~~~

~~~text small
font-size: الفقرة = 16px    small = 13.3333px
الدور = generic
~~~

13.33 جاية من [[font-size: smaller]]: أصغر من الأب بدرجة (Chrome ضرب 16 في ٥/٦). مش رقم ثابت: [[small]] جوه عنوان 32px هيبقى 26.67.

تلات حاجات المواصفة بتقولها ومش واضحة من الاسم:

- [[small]] **مبيقللش الأهمية**. [[<strong><small>...</small></strong>]] معناها «small print مهم»، وده مسموح.
- **لحتة قصيرة بس.** مش لفقرات ولا قوايم ولا صفحة شروط كاملة.
- **ممنوع للعناوين الفرعية.**

---

## ٣. [[<s>]]: كلام مبقاش ساري

المواصفة: [[s]] محتوى **مبقاش دقيق أو مبقاش يخص**. أشهر استخدام السعر القديم:

~~~live 90 120 s
<p>السعر قبل الخصم <s>٢٥٠ جنيه</s>، ودلوقتي ١٩٩ جنيه.</p>
<p><s>العرض ساري لحد ٣٠ نوفمبر.</s> العرض اتمدّ لحد ١٥ ديسمبر.</p>
~~~

الكلام المشطوب لسه معروض عن قصد: القارئ محتاج يشوف السعر القديم عشان يعرف هو وفّر كام.

---

## ٤. [[<del>]] و [[<ins>]]: المستند اتعدّل

[[del]] من delete: حتة **اتشالت** من المستند. و [[ins]] من insert: حتة **اتضافت**. الاتنين مع بعض بيعملوا اللي برامج الكتابة بتسميه track changes.

~~~live 60 80 del و ins
<p>ميعاد الورشة: <del>الخميس</del> <ins>السبت</ins> الساعة ٧ مساءً.</p>
~~~

المشطوب هو القديم، واللي تحته خط هو الجديد.

### [[<del cite="..." datetime="...">]]

العنصرين ليهم نفس الاتنين attributes، وهما اختياريين:

~~~html
<p>ميعاد الورشة: <del cite="/changes.html#c12" datetime="2026-11-10">الخميس</del> <ins cite="/changes.html#c12" datetime="2026-11-10T14:05+02:00">السبت</ins>.</p>
~~~

- [[cite]]: عنوان (URL) لصفحة **بتشرح التعديل** (محضر اجتماع، أو سجل تغييرات). المواصفة بتقول إنه معمول أساسًا للاستخدام الداخلي (سكربتات بتجمع إحصائيات عن تعديلات الموقع)، مش للقارئ. والمتصفح مبيعرضوش.
- [[datetime]]: **إمتى** التعديل حصل. لازم تاريخ بالصيغة [[2026-11-10]] (سنة-شهر-يوم)، ولو عايز الساعة: حرف [[T]] ثم الوقت ثم فرق التوقيت ([[+02:00]] للقاهرة).

الشكل في الصفحة مبيتغيّرش خالص بيهم. اللي اتغيّر إن المعلومة بقت موجودة لأي برنامج يقرا الصفحة:

~~~text اللي المتصفح شايفه
del.cite      = https://example.test/changes.html#c12     (المسار اتكمّل على عنوان الموقع)
del.dateTime  = 2026-11-10
ins.dateTime  = 2026-11-10T14:05+02:00
~~~

ولو كتبت قيمة مش تاريخ ([[datetime="امبارح"]])؟ جرّبتها: مفيش خطأ والصفحة شغالة. المواصفة بتقول إن التعديل ساعتها «ملوش وقت مسجّل». اللي بيمسكها الـ validator.

### تعديل فقرة كاملة

[[del]] و [[ins]] ينفع يتحطوا **حوالين** فقرات، مش بس جواها:

~~~live 90 130 فقرة اتشالت وفقرة اتحطت
<del datetime="2026-11-12">
  <p>الاشتراك السنوي بيترد كامل في أي وقت.</p>
</del>
<ins datetime="2026-11-12">
  <p>الاشتراك السنوي بيترد كامل في أول ١٤ يوم بس.</p>
</ins>
~~~

اتأكدت من الشجرة: الـ [[<p>]] فضل ابن الـ [[<del>]]. لكن العكس مينفعش: لو كتبت [[<p>]] جوه [[<del>]] جوه [[<p>]] تاني، المتصفح بيقفل الفقرة الأولى أول ما يشوف التانية، لأن [[<p>]] مينفعش يبقى جواه [[<p>]]. جرّبت [[<p>فقرة <del><p>جوه</p></del> باقي</p>]]: الفقرة الخارجية طلع نصها «فقرة » بس، والباقي خرج برّاها.

والقاعدة من المواصفة: التعديل الواحد **ميعدّيش حدود الفقرة**. لو التعديل في فقرتين، كل فقرة ليها [[del]] أو [[ins]] بتاعها.

---

## ٥. [[<s>]] ولا [[<del>]]؟

الاتنين خط في نص الكلام، وده أكتر اتنين بيتلخبطوا.

| | [[<s>]] | [[<del>]] |
|---|---|---|
| المعنى | مبقاش ساري أو مبقاش دقيق | اتشال من المستند |
| السؤال | المعلومة دي لسه صح؟ | النص ده اتعدّل وعايز التعديل يبان؟ |
| مثال | سعر قديم، عرض خلص | تصحيح خبر، تعديل لايحة |
| attributes | مفيش | [[cite]] و [[datetime]] |
| حوالين فقرات | لأ، جوه السطر بس | ينفع |
| معاه غالبًا | السعر الجديد كنص عادي | [[<ins>]] بالنص الجديد |

---

## ٦. [[<u>]]: خط تحت الكلمة

[[u]] زمان كان underline وخلاص. المواصفة الحالية عرّفته: حتة نص عليها **تعليم من غير كلام** (non-textual annotation). والمثالين اللي كاتباهم: كلمة مكتوبة غلط، وعلامة أسماء العلم في الكتابة الصيني.

~~~live 60 80 u لغلطة
<p>كتب في الامتحان: الفاعل <u>منصوب</u> دايمًا.</p>
~~~

الخط بيقول «فيه حاجة في الكلمة دي» من غير ما يقول إيه (الصح «مرفوع»).

والمشكلة اللي المواصفة بتحذّر منها: الخط ده نفس شكل اللينك.

~~~live 60 80 غلط: u للتأكيد
<p>اقرا <u>الشروط</u> قبل ما تدوس على <a href="#top">التسجيل</a>.</p>
~~~

~~~text u واللينك
u:  text-decoration = underline   color = rgb(0, 0, 0)     cursor = auto
a:  text-decoration = underline   color = rgb(0, 0, 238)   cursor = pointer
~~~

الفرق لون وشكل الماوس بس. اللي مبيفرّقش الألوان، أو على موبايل مفيهوش ماوس، هيدوس على «الشروط» ومش هيحصل حاجة. والصح هنا [[strong]]:

~~~live 60 80 صح
<p>اقرا <strong>الشروط</strong> قبل ما تدوس على <a href="#top">التسجيل</a>.</p>
~~~

---

## ٧. القياس: الستة جنب بعض

| العنصر | الشكل الافتراضي (متقاس) | الدور |
|---|---|---|
| [[<mark>]] | خلفية [[rgb(255, 255, 0)]] ولون أسود | [[mark]] |
| [[<small>]] | [[font-size]] 13.33px لما الأب 16px | [[generic]] |
| [[<s>]] | [[text-decoration: line-through]] | [[deletion]] |
| [[<del>]] | [[text-decoration: line-through]] | [[deletion]] |
| [[<ins>]] | [[text-decoration: underline]] | [[insertion]] |
| [[<u>]] | [[text-decoration: underline]] | [[generic]] |

[[text-decoration]] خاصية CSS بترسم خط على النص: [[line-through]] في نصه، و [[underline]] تحته.

---

## ٨. الشكل لوحده مش كفاية

الأدوار [[deletion]] و [[insertion]] و [[mark]] موجودة في الشجرة (اتقاست). هل قارئ الشاشة بينطق «محذوف»؟ معرفتش أجرّب (مفيش قارئ شاشة في المعمل)، وده بيختلف من برنامج لبرنامج. فاكتب المعنى بالكلام جنب العنصر:

~~~live 60 80 غلط: الخط لوحده
<p><s>٢٥٠ جنيه</s> ١٩٩ جنيه</p>
~~~

~~~live 60 80 صح: الكلام بيقول
<p>السعر قبل الخصم <s>٢٥٠ جنيه</s>، ودلوقتي ١٩٩ جنيه.</p>
~~~

لو النص اتقرى من غير أي تنسيق، الأولى بتطلع «٢٥٠ جنيه ١٩٩ جنيه» (سعرين؟)، والتانية مفهومة.

---

## الخلاصة

| عايز تقول إيه | العنصر |
|---|---|
| الحتة دي هي اللي بتدوّر عليها | [[<mark>]] |
| ملحوظة جانبية قصيرة، حقوق نشر | [[<small>]] |
| ده كان السعر، العرض ده خلص | [[<s>]] |
| ده اتشال من النص وده اتحط | [[<del>]] و [[<ins>]] |
| إمتى اتعدّل وليه | [[datetime]] و [[cite]] عليهم |
| الكلمة دي فيها غلطة | [[<u>]] |
| ده مهم | [[<strong>]] مش [[mark]] ولا [[u]] |`,
          lines: [
            R`[[mark]] على كلمة «قهوة» في نتيجة البحث: دي الكلمة اللي طابقت اللي المستخدم كتبه، وخلفيتها بتطلع صفرا.`,
            R`[[small]] لملحوظة جانبية قصيرة جنب السعر. الخط بيصغر لـ 13.33px، والمعنى «small print».`,
            R`[[s]] على السعر القديم: معلومة مبقتش سارية ولسه معروضة للمقارنة. وكلمة «قبل الخصم» بتقول المعنى بالنص كمان.`,
            R`[[del]] اللي اتشال و [[ins]] اللي اتضاف. [[cite]] لينك لشرح التعديل، و [[datetime]] وقته: مرة تاريخ بس، ومرة تاريخ وساعة وفرق توقيت.`,
            R`[[u]] على كلمة غلط في إجابة: الخط بيعلّم عليها من غير ما يقول الغلطة إيه.`
          ],
          sol: R`**بعينك:** السطرين متطابقين. [[s]] و [[del]] الاتنين [[text-decoration: line-through]].

**في تاب Accessibility:** في Chrome 157 الاتنين طلع دورهم [[deletion]]. يعني Chrome نفسه مبيفرّقش بينهم في الشجرة. الفرق في المعنى اللي في المواصفة وفي اللي كل واحد بيسمح بيه: [[del]] بياخد [[cite]] و [[datetime]] وبيتحط حوالين فقرات، و [[s]] لأ. وأي برنامج بيقرا الـ HTML (مش الشجرة) شايف اسم العنصر.

**[[u]] واللينك:** الاتنين تحتهم خط. اللي بيفرّق اللون (اللينك أزرق [[rgb(0, 0, 238)]]) وشكل الماوس لما تقف عليه. على موبايل مفيش ماوس، فالفرق لون بس. ده سبب إن [[u]] ميتحطش على كلام عادي.

~~~text الناتج (Chrome 157)
<s>٢٥٠</s>     text-decoration = line-through   الدور = deletion
<del>٢٥٠</del> text-decoration = line-through   الدور = deletion
<u>كلمة</u>    underline   color = rgb(0, 0, 0)     cursor = auto
<a>لينك</a>    underline   color = rgb(0, 0, 238)   cursor = pointer
~~~`,
          ref: [
            { t: "WHATWG: the mark element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-mark-element" },
            { t: "WHATWG: the small element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-small-element" },
            { t: "WHATWG: the s element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-s-element" },
            { t: "WHATWG: the u element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-u-element" },
            { t: "WHATWG: edits (ins, del, cite, datetime)", url: "https://html.spec.whatwg.org/multipage/edits.html" },
            { t: "MDN: <mark>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark" },
            { t: "MDN: <small>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/small" },
            { t: "MDN: <del>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/del" },
            { t: "MDN: <ins>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ins" },
            { t: "MDN: <s>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/s" },
            { t: "MDN: <u>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/u" },
          ],
          pre: ["css/strong و em"]
        },
        {
          cmd: "abbr و dfn و time",
          practice: [
            { lvl: 'سريع', t: R`**اكتب القيمة:** اكتب [[<time>]] بالـ [[datetime]] الصح لكل واحدة:
١. «٢٥ يناير ٢٠٢٧»
٢. «تسعة ونص الصبح»
٣. «شهر مارس ٢٠٢٧»
٤. «السبت ٥ ديسمبر ٢٠٢٦ الساعة ٧:٣٠ مساءً» بتوقيت القاهرة
٥. «ساعتين وربع» (مدة)`, done: R`الخمس قيم: [[2027-01-25]] و [[09:30]] و [[2027-03]] و [[2026-12-05T19:30+02:00]] و [[PT2H15M]]. والنص اللي القارئ شايفه فضل بالعربي زي ما هو.`, work: { h: 220, start: R`<p>التسليم ٢٥ يناير ٢٠٢٧.</p>
<p>بنفتح تسعة ونص الصبح.</p>
<p>الخصم طول شهر مارس ٢٠٢٧.</p>
<p>الورشة السبت ٥ ديسمبر ٢٠٢٦ الساعة ٧:٣٠ مساءً.</p>
<p>مدتها ساعتين وربع.</p>`, checks: [
              { say: R`«٢٥ يناير ٢٠٢٧» في [[<time>]] قيمته [[2027-01-25]]`, q: 'time[datetime="2027-01-25"]', has: "يناير" },
              { say: R`«تسعة ونص» في [[<time>]] قيمته [[09:30]]`, q: 'time[datetime="09:30"]', has: "تسعة" },
              { say: R`«شهر مارس» في [[<time>]] قيمته [[2027-03]]`, q: 'time[datetime="2027-03"]', has: "مارس" },
              { say: R`ميعاد الورشة بالتاريخ والساعة وفرق التوقيت [[2026-12-05T19:30+02:00]]`, q: 'time[datetime="2026-12-05T19:30+02:00"]', has: "ديسمبر" },
              { say: R`«ساعتين وربع» مدة: [[PT2H15M]]`, q: 'time[datetime="PT2H15M"]', has: "ساعتين" },
            ] }, sol: R`~~~live 200 220 الحل
<p>التسليم <time datetime="2027-01-25">٢٥ يناير ٢٠٢٧</time>.</p>
<p>بنفتح <time datetime="09:30">تسعة ونص الصبح</time>.</p>
<p>الخصم طول <time datetime="2027-03">شهر مارس ٢٠٢٧</time>.</p>
<p>الورشة <time datetime="2026-12-05T19:30+02:00">السبت ٥ ديسمبر ٢٠٢٦ الساعة ٧:٣٠ مساءً</time>.</p>
<p>مدتها <time datetime="PT2H15M">ساعتين وربع</time>.</p>
~~~

**القواعد اللي ورا كل قيمة:**

- التاريخ دايمًا من الكبير للصغير: سنة ٤ أرقام، ثم شهر رقمين، ثم يوم رقمين، وبينهم [[-]]. يناير [[01]] مش [[1]].
- الوقت بنظام ٢٤ ساعة: [[09:30]] الصبح و [[19:30]] المسا. مفيش AM و PM.
- شهر من غير يوم: [[2027-03]].
- تاريخ ووقت مع بعض: بينهم حرف [[T]]، وفي الآخر فرق التوقيت عن UTC. القاهرة [[+02:00]].
- المدة بتبدأ بـ [[P]] (من Period)، وبعدها [[T]] قبل أجزاء الوقت: [[2H]] ساعتين و [[15M]] ربع ساعة.

**الغلطة الشائعة:** تسيب فرق التوقيت في ميعاد أونلاين. [[2026-12-05T19:30]] من غير [[+02:00]] معناها «٧:٣٠ بتوقيت اللي بيقرا»، فاللي في بلد تاني هيدخل في ساعة غلط. الميعاد اللي بيحصل في لحظة واحدة لكل الناس لازم ياخد فرق التوقيت.

~~~text الناتج (خاصية dateTime لكل عنصر)
2027-01-25
09:30
2027-03
2026-12-05T19:30+02:00
PT2H15M
الدور بتاع كل واحد: time
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[<p>للتواصل: <address>مكتبة الحروف</address> شكرًا</p>]]. كام [[<p>]] هيطلع في الصفحة؟ والـ [[address]] هيبقى جوه الفقرة؟ وكلمة «شكرًا» هتبقى فين؟`, done: R`طلع ٢ [[p]] مش واحد: الأولى فيها «للتواصل: » بس، والـ [[address]] برّاها، و «شكرًا» نص سايب من غير فقرة، وبعده فقرة فاضية. وعرفت السبب: [[address]] عنصر بياخد سطر لوحده، فمينفعش يتحط جوه [[<p>]].`, sol: R`~~~live 110 150 المتصفح عمل إيه
<p>للتواصل: <address>مكتبة الحروف</address> شكرًا</p>
~~~

بصّ على النتيجة: «مكتبة الحروف» نزلت في سطر لوحدها ومايلة، و «شكرًا» في سطر تالت. ده مش اللي الكود بيقوله.

**اللي حصل بالترتيب:**

1. المتصفح فتح [[<p>]] وحط فيه «للتواصل: ».
2. قابل [[<address>]]. ده عنصر بياخد سطر لوحده (block)، والفقرة مينفعش يبقى جواها غير عناصر السطر. فالمتصفح **قفل الفقرة لوحده** وحط الـ address بعدها.
3. «شكرًا» اتحطت بعد الـ address كنص مش جوه أي فقرة.
4. قابل [[</p>]] ومفيش فقرة مفتوحة، فعمل فقرة فاضية.

**الحل:** الـ address أخو الفقرة مش ابنها:

~~~live 130 120 الصح
<p>للتواصل:</p>
<address>مكتبة الحروف</address>
<p>شكرًا</p>
~~~

**الغلطة الشائعة:** تفتكر إن [[address]] زي [[strong]] و [[time]] عنصر جوه السطر عشان هو «حتة معلومة». كل عناصر الوحدة دي جوه السطر إلا تلاتة بياخدوا سطر لوحدهم: [[address]] و [[pre]] و [[hr]]. و [[del]] و [[ins]] بينفعوا في الحالتين.

~~~text الناتج (الشجرة اللي اتبنت)
<p>للتواصل: </p>
<address>مكتبة الحروف</address>
 شكرًا
<p></p>

عدد p: 2     أبو address: الحاوية اللي برّه، مش p
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة تأكيد طلب في متجر متخيل (النهارده الأربع ١٨ نوفمبر ٢٠٢٦):

~~~html
<p>التسليم <time>بعد بكرة</time> قبل الساعة <time>٥ العصر</time>.</p>
<p>الوزن ٥ <abbr title="اختصار كيلوجرام وهي وحدة قياس الوزن">كجم</abbr>.</p>
<address>آخر تحديث: ١٠ نوفمبر ٢٠٢٦</address>
<address>هنشحن على: ٤ شارع الورد، طنطا</address>
~~~

فيها ٤ غلطات.`, done: R`بعد التصليح: الـ [[time]] الاتنين عليهم [[datetime]] ([[2026-11-20]] و [[17:00]])، والـ [[title]] بتاع [[abbr]] فيه «كيلوجرام» بس، ومفيش ولا [[address]] في الصفحة: «آخر تحديث» بقت فقرة فيها [[time]]، وعنوان الشحن فقرة بـ [[<br>]].`, work: { h: 220, start: R`<p>التسليم <time>بعد بكرة</time> قبل الساعة <time>٥ العصر</time>.</p>
<p>الوزن ٥ <abbr title="اختصار كيلوجرام وهي وحدة قياس الوزن">كجم</abbr>.</p>
<address>آخر تحديث: ١٠ نوفمبر ٢٠٢٦</address>
<address>هنشحن على: ٤ شارع الورد، طنطا</address>`, checks: [
              { say: R`«بعد بكرة» في [[<time>]] قيمته [[2026-11-20]]`, q: 'time[datetime="2026-11-20"]', has: "بعد بكرة" },
              { say: R`«٥ العصر» في [[<time>]] قيمته [[17:00]]`, q: 'time[datetime="17:00"]', has: "العصر" },
              { say: R`الـ [[title]] بتاع [[<abbr>]] هو «كيلوجرام» بس`, q: "abbr", attr: ["title", "كيلوجرام"], n: 1 },
              { say: R`مفيش [[<address>]] في الصفحة`, q: "address", n: 0 },
              { say: R`«آخر تحديث» فيها [[<time>]] بتاريخها`, q: "p time[datetime]", has: "١٠ نوفمبر", n: 1 },
              { say: R`عنوان الشحن فقرة فيها [[<br>]] بين سطوره`, q: "p br", min: 2 },
            ] }, sol: R`~~~live 200 220 بعد التصليح
<p>التسليم <time datetime="2026-11-20">بعد بكرة</time> قبل الساعة <time datetime="17:00">٥ العصر</time>.</p>
<p>الوزن ٥ <abbr title="كيلوجرام">كجم</abbr>.</p>
<p>آخر تحديث: <time datetime="2026-11-10">١٠ نوفمبر ٢٠٢٦</time></p>
<p>هنشحن على:<br>٤ شارع الورد<br>طنطا</p>
~~~

**الغلطات الأربعة:**

1. [[<time>بعد بكرة</time>]] من غير [[datetime]]. المواصفة: لو مفيش [[datetime]]، النص نفسه لازم يكون بصيغة الكمبيوتر. «بعد بكرة» و «٥ العصر» مش صيغة، فالعنصر مبقاش بيقول حاجة لأي برنامج. الحل [[datetime]] بالقيمة الفعلية، والنص يفضل زي ما هو.
2. الـ [[title]] فيه شرح: «اختصار كيلوجرام وهي وحدة قياس الوزن». المواصفة: الـ title بتاع [[abbr]] يبقى فيه **فك الاختصار وبس**.
3. [[address]] لتاريخ آخر تحديث. المواصفة كاتبة المثال ده نفسه كاستخدام غلط: [[address]] لمعلومات التواصل وبس. التاريخ مكانه [[time]].
4. [[address]] لعنوان شحن العميل. [[address]] مش «أي عنوان بريدي»: هو معلومات التواصل مع صاحب الصفحة أو المقال. عنوان الشحن بيانات في الطلب، والمواصفة بتقول إن العناوين البريدية العادية مكانها [[<p>]].

**الغلطة الشائعة:** تحسب «بعد بكرة» وتكتب التاريخ وتنسى إن الصفحة هتتفتح بكرة كمان. الصفحات اللي فيها «بكرة» و «من ٣ أيام» بتتولّد من سيرفر أو JavaScript، والـ [[datetime]] هو اللي بيفضل صح.

~~~text الناتج
                time بـ datetime   time من غيره   address   abbr.title
قبل التصليح          0               2            2       اختصار كيلوجرام وهي وحدة قياس الوزن
بعد التصليح          3               0            0       كيلوجرام
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت إعلان عن ورشة في مكتبة متخيلة: [[<article>]] فيه عنوان، وجملة فيها اختصار «UX» مفكوك في النص ومتعلّم بـ [[abbr]]، وتعريف لمصطلح «wireframe» بـ [[dfn]]، وميعاد البداية بالتاريخ والساعة وفرق التوقيت، والمدة، وفي الآخر معلومات التواصل مع المنظِّمة (اسم وإيميل وتليفون).`, done: R`الكارت فيه [[time]] اتنين (واحد قيمته فيها [[+02:00]] وواحد بيبدأ بـ [[PT]])، و [[dfn]] واحد دوره [[term]]، و [[abbr]] واحد والاختصار مفكوك قبله في النص، و [[address]] واحد جوه الـ [[article]] فيه لينك [[mailto:]] ولينك [[tel:]].`, work: { h: 400, start: R`<article>
  ورشة: أول تصميم ليك
  ورشة للمبتدئين في User Experience (UX)، يعني تجربة المستخدم.
  هنرسم wireframe: رسمة بسيطة بالخطوط بتورّي كل حاجة في الصفحة مكانها فين، من غير ألوان ولا صور.
  الميعاد: السبت ١٢ ديسمبر ٢٠٢٦، ٦ مساءً بتوقيت القاهرة. المدة: ساعة ونص.
  للحجز: سلمى منصور
  salma@example.test
  +20 000 000 0000
</article>`, checks: [
              { say: R`عنوان الكارت [[<h2>]] جوه الـ [[<article>]]`, q: "article h1, article h2, article h3" },
              { say: R`«UX» في [[<abbr>]]`, q: "abbr", has: "UX", n: 1 },
              { say: R`«wireframe» في [[<dfn>]]`, q: "dfn", has: "wireframe", n: 1 },
              { say: R`ميعاد البداية [[<time>]] فيه فرق التوقيت [[+02:00]]`, q: 'time[datetime*="+02:00"]', n: 1 },
              { say: R`المدة [[<time>]] قيمتها بتبدأ بـ [[PT]]`, q: 'time[datetime^="PT"]', n: 1 },
              { say: R`معلومات التواصل [[<address>]] فيه لينك [[mailto:]] ولينك [[tel:]]`, q: 'article address a[href^="mailto:"], article address a[href^="tel:"]', n: 2 },
            ] }, sol: R`~~~live 280 400 كارت الورشة
<article>
  <h2>ورشة: أول تصميم ليك</h2>
  <p>ورشة للمبتدئين في User Experience (<abbr>UX</abbr>)، يعني تجربة المستخدم.</p>
  <p>هنرسم <dfn>wireframe</dfn>: رسمة بسيطة بالخطوط بتورّي كل حاجة في الصفحة مكانها فين، من غير ألوان ولا صور.</p>
  <p>الميعاد: <time datetime="2026-12-12T18:00+02:00">السبت ١٢ ديسمبر، ٦ مساءً</time>. المدة: <time datetime="PT1H30M">ساعة ونص</time>.</p>
  <address>
    للحجز: سلمى منصور<br>
    <a href="mailto:salma@example.test">salma@example.test</a><br>
    <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a>
  </address>
</article>
~~~

**القرارات:**

- الاختصار مفكوك في النص نفسه («User Experience») قبل ما يظهر. ده اللي MDN بينصح بيه: الفك في النص بيوصل لكل الناس، والـ [[title]] بيوصل للي معاه ماوس بس. وعشان الفك موجود، الـ [[abbr]] من غير [[title]].
- [[dfn]] على أول مرة المصطلح بيتعرّف فيها، والتعريف في نفس الفقرة.
- ميعاد الورشة لحظة محددة، فلازم فرق التوقيت. والمدة [[PT1H30M]].
- [[address]] جوه الـ [[article]]: المواصفة بتقول إنه بيمثّل معلومات التواصل لأقرب [[article]] أو [[body]] فوقه. يعني دي بيانات التواصل بتاعة الورشة دي، مش الموقع كله.
- [[dir="ltr"]] على لينك التليفون عشان الرقم ميتقلبش (من درس «lang و dir»).

**الغلطة الشائعة:** تحط الميعاد جوه الـ [[address]]. الـ address لمعلومات التواصل بس.

~~~text الناتج
time: 2   →  2026-12-12T18:00+02:00  و  PT1H30M
dfn: 1  (الدور = term ، font-style = italic)
abbr: 1 (من غير title ، مفيش خط منقّط)
address: 1  (الدور = group ، display = block ، font-style = italic) وفيه لينكين
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اثبت إن [[datetime]] هو اللي بيخلي الكمبيوتر يفهم. أربع مواعيد قطارات مكتوبين بالكلام: «٨:١٥ الصبح» و «٧ إلا تلت الصبح» و «واحدة وخمسة الضهر» و «حداشر ونص بالليل» (ده بتاع الليلة اللي قبلها). رتّبهم مرة بالنص ومرة بالـ [[datetime]] وقارن.`, done: R`الترتيب بالنص طلع ملوش معنى (أبجدي)، والترتيب بالـ [[datetime]] طلع صح: قطر حداشر ونص بالليل الأول (لأنه اليوم اللي قبله)، ثم ٧ إلا تلت، ثم ٨:١٥، ثم واحدة وخمسة.`, sol: R`~~~live 280 420 مواعيد القطارات
<p>القطر الأول <time datetime="2026-12-01T08:15+02:00">٨:١٥ الصبح</time></p>
<p>القطر التاني <time datetime="2026-12-01T06:40+02:00">٧ إلا تلت الصبح</time></p>
<p>القطر التالت <time datetime="2026-12-01T13:05+02:00">واحدة وخمسة الضهر</time></p>
<p>القطر الرابع <time datetime="2026-11-30T23:30+02:00">حداشر ونص بالليل</time></p>
<hr>
<p>بالنص: <span id="byText"></span></p>
<p>بالـ datetime: <span id="byDate"></span></p>
<script>
  const times = [...document.querySelectorAll('time')];
  const byText = times.map(t => t.textContent).sort();
  const byDate = times.slice().sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime)).map(t => t.textContent);
  document.querySelector('#byText').textContent = byText.join(' ← ');
  document.querySelector('#byDate').textContent = byDate.join(' ← ');
</script>
~~~

الـ [[<script>]] ده JavaScript (كورسه جاي). انسخه زي ما هو، والمهم تفهم هو بيعمل إيه:

- بيجيب كل عناصر [[time]] في الصفحة.
- [[byText]]: بيرتّب **النص** اللي القارئ شايفه. الكمبيوتر مبيفهمش «إلا تلت»، فبيرتّب بالحروف.
- [[byDate]]: بيحوّل كل [[dateTime]] لتاريخ حقيقي ([[new Date(...)]]) ويرتّب بيه.

**النتيجة:** السطر الأول لخبطة، والتاني صح. ونفس الفكرة هي اللي بتخلي تطبيق يقدر يكتب «القطر الجاي بعد ٢٠ دقيقة» أو يضيف الميعاد للتقويم: هو بيقرا الـ [[datetime]]، مش الكلام.

**الغلطة الشائعة:** تكتب الوقت بس ([[23:30]]) لميعاد في يوم تاني. من غير التاريخ، حداشر ونص بالليل هتترتب آخر واحدة.

~~~text الناتج
بالنص:        حداشر ونص بالليل ← واحدة وخمسة الضهر ← ٧ إلا تلت الصبح ← ٨:١٥ الصبح
بالـ datetime: حداشر ونص بالليل ← ٧ إلا تلت الصبح ← ٨:١٥ الصبح ← واحدة وخمسة الضهر
~~~` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك كتب [[<abbr title="Search Engine Optimization">SEO</abbr>]] وقال «كده أي حد هيعرف معناها». اكتبله في ٣ سطور ليه الـ [[title]] لوحده مش كفاية، وإيه اللي يكتبه بداله.`, done: R`الشرح فيه التلات نقط: التولتيب بيظهر بالماوس بس (الموبايل والكيبورد لأ)، والعنصر مبيتوصلوش بـ Tab ([[tabIndex]] بيساوي -1)، والحل إن الفك يتكتب في النص أول مرة الاختصار بيظهر.`, sol: R`**إجابة نموذجية:**

> الـ [[title]] بيظهر كتولتيب لما الماوس يقف على الكلمة، وده بس. على الموبايل مفيش ماوس يقف، وبالكيبورد العنصر مبيتوصلوش أصلًا.
> فاللي هيعرف المعنى هو اللي معاه ماوس وخطر على باله يقف على كلمة تحتها نقط.
> اكتب الفك في النص أول مرة: «Search Engine Optimization (SEO)»، وبعد كده استخدم الاختصار لوحده.

**اللي ورا كل سطر:**

- قست [[tabIndex]] بتاع [[abbr]] وطلع [[-1]]: يعني مش في ترتيب Tab، فمفيش طريقة بالكيبورد تخلي التولتيب يظهر.
- صفحة [[title]] في MDN بتقول إن الاعتماد عليه «highly problematic» لمستخدمي اللمس، والكيبورد، وقارئ الشاشة والمكبّرات.
- وصفحة [[abbr]] في MDN بتقول: حط [[title]] بس لما مينفعش تفك الاختصار في النص.

والنسختين:

~~~live 60 80 title بس
<p>بنشتغل على <abbr title="Search Engine Optimization">SEO</abbr> الموقع.</p>
~~~

~~~live 80 80 الفك في النص
<p>بنشتغل على Search Engine Optimization (<abbr>SEO</abbr>)، يعني تظبيط الموقع لمحركات البحث.</p>
~~~

**الغلطة الشائعة:** تحط الاتنين: الفك في النص و [[title]] بنفس الكلام. قارئ الشاشة اللي بيقرا الـ title هيقول الفك مرتين.

~~~text الناتج
النسخة الأولى:  abbr  text-decoration = underline dotted   tabIndex = -1   النص الظاهر: SEO
النسخة التانية: abbr  text-decoration = none               النص الظاهر فيه الفك كامل
~~~` },
          ],
          title: "اختصار، ومصطلح بيتعرّف، وتاريخ الكمبيوتر يفهمه: abbr و dfn و time (ومعاهم data و address)",
          desc: R`العناصر دي بتربط الكلام اللي البني آدم بيقراه بمعلومة تانية وراه: [[<abbr>]] اختصار وفكّه، و [[<dfn>]] أول مرة مصطلح بيتعرّف، و [[<time>]] تاريخ أو وقت ومعاه صيغة الكمبيوتر يفهمها، و [[<data>]] أي قيمة تانية للكمبيوتر (كود منتج مثلًا)، و [[<address>]] معلومات التواصل مع صاحب الصفحة أو المقال.

تلاتة منهم ملهمش أي شكل افتراضي يتشاف ([[time]] و [[data]] و [[abbr]] من غير title). فايدتهم كلها في المعلومة اللي بيشيلوها.`,
          example: R`<p>الصفحة مكتوبة بـ <abbr title="HyperText Markup Language">HTML</abbr>.</p>
<p><dfn>الـ viewport</dfn> هو الجزء اللي باين من الصفحة على الشاشة.</p>
<p>الورشة يوم <time datetime="2026-12-05T19:30+02:00">السبت ٥ ديسمبر الساعة ٧:٣٠ مساءً</time>.</p>
<p>المنتج: <data value="SKU-4471">بن يمني ٢٥٠ جم</data></p>
<address>
  مكتبة الحروف<br>
  <a href="mailto:hello@example.test">hello@example.test</a>
</address>`,
          try: R`اكتب [[<p>الاجتماع <time datetime="2026-12-05T19:30+02:00">السبت الجاي</time></p>]] وافتح الـ Console واكتب [[document.querySelector('time').dateTime]] وبعدين [[document.querySelector('time').textContent]]. إيه الفرق بين الاتنين؟ وبعدين زوّد [[<abbr title="HyperText Markup Language">HTML</abbr>]] وحاول توصل للتولتيب بالكيبورد بس (Tab).`,
          flag: "script",
          deep: {
            why: R`«السبت الجاي الساعة ٧ ونص» جملة واضحة لأي بني آدم وملهاش أي معنى لبرنامج: أنهي سبت؟ ٧ الصبح ولا بالليل؟ بتوقيت مين؟ لو الصفحة عايزة تطبيق تقويم يلقط الميعاد، أو سكربت يكتب «فاضل يومين»، لازم نفس المعلومة تتكتب مرة تانية بصيغة ثابتة. بدل ما تتكتب في مكان مستخبي بعيد عن النص، HTML بيحطها على نفس الكلمة: النص للبني آدم، والـ attribute للكمبيوتر. ونفس الفكرة في الاختصار (النص المختصر وفكّه) وفي المصطلح (الكلمة وتعريفها).`,
            how: R`[[abbr]] و [[dfn]] و [[time]] و [[data]] عناصر جوه السطر. [[address]] بياخد سطر لوحده.

الشكل الافتراضي (Chrome 157): [[abbr]] اللي عليه [[title]] بياخد خط منقّط تحته ([[text-decoration: underline dotted]])، ومن غير title مفيش أي حاجة. [[dfn]] و [[address]] مايلين ([[font-style: italic]]). [[time]] و [[data]] من غير أي ستايل.

والأدوار: [[dfn]] دوره [[term]]، و [[time]] دوره [[time]]، و [[address]] دوره [[group]]، و [[data]] دوره [[generic]]. و [[abbr]] اللي عليه title الاسم المحسوب بتاعه هو نص الـ title.

كل عنصر ليه خاصية في JavaScript بتقرا قيمته: [[time.dateTime]] و [[data.value]] و [[abbr.title]].`,
            when: R`[[abbr]]: اختصار القارئ ممكن ميعرفوش، وعايز تفكّه. الأفضل تفكّه في النص أول مرة.

[[dfn]]: أول مكان في الصفحة مصطلح بيتشرح فيه (مقال تعليمي، وثائق، قاموس).

[[time]]: أي تاريخ أو وقت أو مدة ليه قيمة محددة: تاريخ نشر مقال، وميعاد حدث، ومواعيد العمل، ومدة فيديو.

[[data]]: قيمة للكمبيوتر مش تاريخ: كود منتج، أو رقم مكتوب بالحروف.

[[address]]: معلومات التواصل مع صاحب الصفحة (غالبًا في الـ [[footer]]) أو كاتب المقال (جوه الـ [[article]]).`,
            mistakes: R`الاعتماد على [[title]] لوحده: مبيوصلش للموبايل ولا للكيبورد. فك الاختصار في النص.

[[title]] فيه شرح مش فك: المواصفة بتقول الفك وبس.

[[<time>بكرة</time>]] من غير [[datetime]]: من غير الـ attribute النص نفسه لازم يكون بصيغة الكمبيوتر ([[<time>2026-12-05</time>]]).

[[datetime="5/12/2026"]] أو [[datetime="7:30 PM"]]: مش صيغ سليمة. التاريخ سنة-شهر-يوم والوقت ٢٤ ساعة.

[[address]] لأي عنوان بريدي (عنوان عميل، أو فرع في جدول فروع): هو لمعلومات التواصل مع صاحب الصفحة أو المقال بس.

[[address]] جوه [[<p>]]: المتصفح بيقفل الفقرة قبله.

[[dfn]] والتعريف في فقرة تانية: المواصفة بتشترط إن الفقرة (أو القسم) اللي فيها الـ dfn يبقى فيها التعريف.`
          },
          teach: R`## الفكرة في سطرين

كل عنصر هنا فيه نصّين: واحد القارئ بيشوفه، وواحد وراه لمين يحتاجه. «HTML» ووراها «HyperText Markup Language». «السبت الجاي» ووراها [[2026-12-05]]. القياسات من Chrome 157.

---

## ١. [[<abbr title="...">]]: الاختصار وفكّه

[[abbr]] من abbreviation. المواصفة: اختصار، ومعاه اختياريًا فكّه في الـ [[title]].

~~~live 60 80 abbr بـ title ومن غيره
<p>الصفحة مكتوبة بـ <abbr title="HyperText Markup Language">HTML</abbr> وشكلها بـ <abbr>CSS</abbr>.</p>
~~~

«HTML» تحتها خط منقّط، و «CSS» لأ. قف بالماوس على HTML وهيظهر التولتيب.

### الـ [[title]]

[[title]] attribute بيتحط على أي عنصر في HTML (global attribute) وبيدّي «معلومة استشارية» بتظهر كتولتيب. على [[abbr]] ليه معنى خاص في المواصفة: **فك الاختصار، ولا حاجة تانية**.

~~~text القياس
abbr بـ title:    text-decoration = underline dotted   الاسم المحسوب = HyperText Markup Language
abbr من غير title: text-decoration = none
tabIndex = -1     (مش في ترتيب Tab)
~~~

السطر الأخير هو المشكلة: التولتيب بيظهر لما الماوس **يقف** على العنصر. والعنصر مبيتوصلوش بالكيبورد، والموبايل مفيهوش وقوف بالماوس. صفحة [[title]] في MDN بتقول إن الاعتماد عليه «highly problematic» للمس والكيبورد وقارئات الشاشة.

### الطريقة الأحسن: الفك في النص

~~~live 80 100 الفك في النص أول مرة
<p>الصفحة مكتوبة بـ HyperText Markup Language (<abbr>HTML</abbr>). كل عنصر في HTML ليه معنى.</p>
~~~

أول مرة الاسم كامل وبعده الاختصار، وبعد كده الاختصار لوحده. و [[abbr]] من غير title لسه ليه فايدة: بيقول «دي اختصار»، وتقدر تمسكه بالـ CSS بعدين. و MDN بيقولها كده: حط [[title]] بس لما مينفعش تفك الاختصار في النص.

والمواصفة بتقول إنك مش لازم تعلّم على كل اختصار في الصفحة. [[abbr]] للاختصار اللي عايز تفكّه أو اللي القارئ غالبًا ميعرفوش.

---

## ٢. [[<dfn>]]: المكان اللي المصطلح بيتعرّف فيه

[[dfn]] من definition. المواصفة: **defining instance** بتاع مصطلح، يعني المرة اللي بتشرحه فيها. والشرط: الفقرة (أو القسم) اللي فيها الـ [[dfn]] لازم يبقى فيها التعريف.

~~~live 80 100 dfn
<p><dfn>الـ viewport</dfn> هو الجزء اللي باين من الصفحة على الشاشة. لما تصغّر الشباك، الـ viewport بيصغر معاه.</p>
~~~

«الـ viewport» مايلة في أول مرة بس (اللي فيها التعريف). المرة التانية في نفس الفقرة كلام عادي.

~~~text dfn
font-style = italic    الدور = term
~~~

### [[dfn]] مع [[abbr]] ومع لينك

لو المصطلح اختصار، الاتنين بيتحطوا جوه بعض. ولو حطيت [[id]] على الـ [[dfn]]، أي مكان تاني في الصفحة يقدر يلينك على التعريف:

~~~live 90 140 تعريف ولينك ليه
<p><dfn id="def-css"><abbr title="Cascading Style Sheets">CSS</abbr></dfn> هي اللغة اللي بتحدد شكل الصفحة.</p>
<p>هنبدأ <a href="#def-css">CSS</a> في الوحدة الجاية.</p>
~~~

المواصفة: لما [[dfn]] يبقى جواه [[abbr]] عليه title بس، المصطلح اللي بيتعرّف هو نص الـ title. واللينك اللي بيشاور على [[dfn]] بيمثّل «استخدام» للمصطلح ده.

---

## ٣. [[<time datetime="...">]]: التاريخ اللي الكمبيوتر يفهمه

المواصفة: [[time]] بيمثّل محتواه، ومعاه صيغة الكمبيوتر يقراها في [[datetime]]. والمحتوى محدود في: تواريخ، وأوقات، وفروق توقيت، ومدد.

~~~live 60 80 time
<p>الورشة يوم <time datetime="2026-12-05T19:30+02:00">السبت ٥ ديسمبر الساعة ٧:٣٠ مساءً</time>.</p>
~~~

مفيش أي حاجة باينة: لا خط ولا لون. قست الفرق بين [[time]] و [[<span>]] عادي في ١٩ خاصية شكل وطلع صفر. الفرق كله في المعلومة:

~~~text القياس
time.textContent = السبت ٥ ديسمبر الساعة ٧:٣٠ مساءً      (للبني آدم)
time.dateTime    = 2026-12-05T19:30+02:00                (للكمبيوتر)
الدور            = time
new Date(time.dateTime) → 2026-12-05T17:30:00.000Z       (JavaScript فهمها: ٥:٣٠ مساءً UTC)
~~~

### فك [[2026-12-05T19:30+02:00]]

| الحتة | معناها |
|---|---|
| [[2026-12-05]] | التاريخ: سنة ٤ أرقام، شهر رقمين، يوم رقمين |
| [[T]] | فاصل بين التاريخ والوقت (Time). ومسافة مكانه مسموحة كمان |
| [[19:30]] | الوقت بنظام ٢٤ ساعة. ٧:٣٠ مساءً = 19:30 |
| [[+02:00]] | فرق التوقيت عن UTC: القاهرة متقدمة ساعتين. و [[Z]] معناها UTC نفسه |

### الصيغ اللي [[datetime]] بيقبلها

دي من قايمة المواصفة:

| عايز تكتب | الصيغة | مثال |
|---|---|---|
| تاريخ | [[YYYY-MM-DD]] | [[2026-12-05]] |
| شهر | [[YYYY-MM]] | [[2026-12]] |
| يوم في السنة من غير سنة (عيد ميلاد) | [[MM-DD]] | [[12-05]] |
| سنة | ٤ أرقام | [[2026]] |
| وقت | [[HH:MM]] أو بالثواني | [[19:30]] |
| تاريخ ووقت محلي | تاريخ ثم [[T]] ثم وقت | [[2026-12-05T19:30]] |
| لحظة واحدة لكل العالم | نفسه وبعده فرق التوقيت | [[2026-12-05T19:30+02:00]] |
| أسبوع | سنة ثم [[-W]] ثم رقم الأسبوع | [[2026-W49]] |
| مدة | [[P]] ثم [[T]] ثم الأجزاء | [[PT1H30M]] (ساعة ونص) |

**بفرق توقيت ولا من غيره؟** المواصفة بتفرّق: حدث بيحصل في لحظة واحدة لكل الناس (مكالمة فيديو، ماتش) ياخد فرق التوقيت. وحدث بيحصل «الساعة كذا في كل بلد بتوقيتها» (رأس السنة) من غير فرق توقيت.

### من غير [[datetime]]

الـ attribute اختياري، بس ساعتها **النص نفسه** لازم يكون بواحدة من الصيغ دي:

~~~html
<time>2026-12-05</time>       سليم: النص نفسه صيغة
<time>السبت الجاي</time>      غلط: مفيش datetime والنص مش صيغة
~~~

المتصفح مبيعترضش على التانية (جرّبت: مفيش خطأ، و [[dateTime]] رجّع نص فاضي). اللي بيمسكها الـ validator. بس أي برنامج بيقرا العنصر مش هيلاقي فيه تاريخ.

### مين بيستخدمه؟

MDN: العنصر ده بيخلي المتصفح أو أي برنامج يقدر مثلًا يعرض إضافة الحدث للتقويم، وبيساعد محركات البحث تعرف التواريخ. وأي سكربت في صفحتك يقدر يقرا [[dateTime]] ويكتب «من ٣ أيام» أو يرتّب بالتاريخ (فيه تمرين بيثبت ده).

---

## ٤. [[<data value="...">]]: أي قيمة تانية للكمبيوتر

نفس فكرة [[time]] بس لأي حاجة مش تاريخ. المواصفة: [[data]] بيمثّل محتواه ومعاه صيغة الكمبيوتر يقراها في [[value]]، و [[value]] هنا **إجباري**.

~~~live 90 110 data
<p>المنتج: <data value="SKU-4471">بن يمني ٢٥٠ جم</data></p>
<p>عدد الفروع: <data value="8">تمانية</data></p>
~~~

~~~text القياس
data.value = SKU-4471        الدور = generic        الشكل: زي أي نص
~~~

مفيش شكل ومفيش دور خاص. فايدته لسكربت في صفحتك محتاج القيمة الخام: يرتّب عمود مكتوب بالحروف («تمانية») بالرقم [[8]]، أو يعرف كود المنتج اللي اتداس عليه. المواصفة بتقول: لو القيمة تاريخ أو وقت استخدم [[time]]، وصيغة الـ value انت اللي بتحددها حسب السكربت اللي هيقراها.

---

## ٥. [[<address>]]: معلومات التواصل

المواصفة: [[address]] بيمثّل **معلومات التواصل** لأقرب [[<article>]] أو [[<body>]] فوقه. لو فوقه الـ body، يبقى دي معلومات التواصل للصفحة كلها.

~~~live 170 250 address للمقال و address للصفحة
<article>
  <h2>إزاي تختار أول كتاب تقراه</h2>
  <p>ابدأ بكتاب قصير في موضوع بتحبه.</p>
  <address>كتبته <a href="mailto:nour@example.test">نور الدين</a></address>
</article>
<footer>
  <address>
    مكتبة الحروف<br>
    <a href="mailto:hello@example.test">hello@example.test</a>
  </address>
</footer>
~~~

الأول جوه [[article]]: ده إزاي توصل لكاتبة المقال. والتاني في الـ [[footer]] وفوقه الـ [[body]]: ده إزاي توصل لصاحب الصفحة.

~~~text القياس
display = block (بياخد سطر لوحده)    font-style = italic    الدور = group
~~~

واللي جواه ممكن يبقى أي وسيلة تواصل: إيميل، وتليفون، وعنوان مكان، ولينك لحساب. و MDN بيقول إن اسم الشخص أو الجهة يتكتب معاهم.

اللي **ميتحطش** فيه (من المواصفة):

- أي عنوان بريدي مش معلومات تواصل للصفحة (عنوان عميل، قايمة فروع). ده مكانه [[<p>]].
- أي حاجة غير معلومات التواصل. مثال المواصفة للغلط: [[<address>Last Modified: 1999/12/24</address>]].
- عناوين ([[<h2>]])، أو [[<article>]] و [[<section>]]، أو [[<header>]] و [[<footer>]]، أو [[address]] تاني.

ولأنه block، مينفعش يتحط جوه [[<p>]]: المتصفح بيقفل الفقرة قبله (فيه تمرين على ده).

---

## الخلاصة

| العنصر | النص الظاهر | المعلومة اللي وراه | الشكل الافتراضي |
|---|---|---|---|
| [[<abbr title="...">]] | الاختصار | الفك في [[title]] (والأحسن في النص) | خط منقّط لو فيه title |
| [[<dfn>]] | المصطلح | التعريف في نفس الفقرة | مايل |
| [[<time datetime="...">]] | التاريخ بالكلام | الصيغة في [[datetime]] | ولا حاجة |
| [[<data value="...">]] | أي نص | القيمة في [[value]] | ولا حاجة |
| [[<address>]] | معلومات التواصل | بتخص أقرب article أو الصفحة | مايل وفي سطر لوحده |`,
          lines: [
            R`[[abbr]] حوالين الاختصار، و [[title]] فيه الفك وبس. بيطلع تحته خط منقّط وتولتيب بالماوس.`,
            R`[[dfn]] على المصطلح في الجملة اللي بتعرّفه. بيطلع مايل ودوره [[term]].`,
            R`النص للقارئ بالعربي، و [[datetime]] نفس الميعاد بصيغة ثابتة: تاريخ، ثم [[T]]، ثم الوقت ٢٤ ساعة، ثم فرق التوقيت.`,
            R`[[data]] زي [[time]] بس لقيمة مش تاريخ: القارئ شايف اسم المنتج، والسكربت يقرا الكود من [[value]].`,
            R`[[address]] معلومات التواصل. فوقه الـ body، فدي معلومات التواصل للصفحة كلها.`,
            R`اسم الجهة، وبعده [[<br>]] عشان اللي بعده ينزل سطر (مشروح في آخر درس في الوحدة).`,
            R`لينك [[mailto:]] بيفتح برنامج الإيميل. والإيميل مكتوب كنص كمان عشان يتنسخ.`,
            R`قفلة الـ address. هو عنصر block، فبيتحط برّه أي [[<p>]].`
          ],
          sol: R`**الفرق:** [[.dateTime]] رجّع [[2026-12-05T19:30+02:00]] و [[.textContent]] رجّع «السبت الجاي». ده النصّين اللي العنصر شايلهم: واحد للكمبيوتر وواحد للقارئ. «السبت الجاي» هتبقى غلط بعد أسبوع، والـ datetime هيفضل صح.

**التولتيب بالكيبورد:** مش هتوصله. Tab بيعدّي من فوق الـ [[abbr]] كأنه مش موجود، لأن [[tabIndex]] بتاعه [[-1]]. التولتيب بيظهر بوقوف الماوس بس. وده سبب إن الفك يتكتب في النص.

~~~text الناتج (Chrome 157)
time.dateTime     = 2026-12-05T19:30+02:00
time.textContent  = السبت الجاي
abbr.title        = HyperText Markup Language
abbr.tabIndex     = -1
~~~`,
          ref: [
            { t: "WHATWG: the abbr element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-abbr-element" },
            { t: "WHATWG: the dfn element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-dfn-element" },
            { t: "WHATWG: the time element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-time-element" },
            { t: "WHATWG: the data element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-data-element" },
            { t: "WHATWG: the address element", url: "https://html.spec.whatwg.org/multipage/sections.html#the-address-element" },
            { t: "MDN: <abbr>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/abbr" },
            { t: "MDN: <dfn>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dfn" },
            { t: "MDN: <time>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time" },
            { t: "MDN: <data>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/data" },
            { t: "MDN: <address>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address" },
            { t: "MDN: title (global attribute)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title" },
          ],
          pre: ["css/mark و small و del و ins", { to: "css/semantic HTML", why: R`[[<address>]] معناه بيتحدد بأقرب [[<article>]] أو [[<body>]] فوقه` }]
        },
        {
          cmd: "code و pre و kbd",
          practice: [
            { lvl: 'سريع', t: R`**اختار العنصر:** [[code]] ولا [[kbd]] ولا [[samp]] ولا [[var]]؟
١. «افتح الملف index.html»
٢. «دوس Enter»
٣. «هتطلعلك الرسالة: File not found»
٤. «اكتب اسمك مكان username»
٥. «من القايمة اختار File وبعدين Save»`, done: R`اسم الملف [[code]]، و Enter [[kbd]]، ورسالة البرنامج [[samp]]، و username [[var]]، واختيار القايمة [[kbd]]. والعدد: code 1، و kbd 2، و samp 1، و var 1. وتلاتة منهم خطهم monospace و [[var]] مايل.`, work: { h: 230, start: R`<p>افتح الملف index.html.</p>
<p>دوس Enter.</p>
<p>هتطلعلك الرسالة: File not found</p>
<p>اكتب اسمك مكان username.</p>
<p>من القايمة اختار File وبعدين Save.</p>`, checks: [
              { say: R`اسم الملف في [[<code>]]`, q: "code", has: "index.html", n: 1 },
              { say: R`زرار Enter في [[<kbd>]]`, q: "kbd", has: "Enter" },
              { say: R`رسالة البرنامج في [[<samp>]]`, q: "samp", has: "File not found", n: 1 },
              { say: R`«username» في [[<var>]]`, q: "var", has: "username", n: 1 },
              { say: R`القايمة (File ثم Save) في [[<kbd>]] كمان: [[<kbd>]] اتنين في الصفحة`, q: "kbd", n: 2 },
            ] }, sol: R`~~~live 200 230 الحل
<p>افتح الملف <code>index.html</code>.</p>
<p>دوس <kbd>Enter</kbd>.</p>
<p>هتطلعلك الرسالة: <samp>File not found</samp></p>
<p>اكتب اسمك مكان <var>username</var>.</p>
<p>من القايمة اختار <kbd>File | Save</kbd>.</p>
~~~

**السؤال اللي بيفرّق: مين اللي كتب الحروف دي؟**

- حاجة الكمبيوتر بيتعرّف عليها (اسم ملف، أمر، اسم عنصر): [[code]].
- حاجة **المستخدم** بيدخّلها (مفتاح، أمر بيكتبه، اختيار من قايمة): [[kbd]]. المواصفة بتقول إن [[kbd]] «إدخال المستخدم» عمومًا، مش الكيبورد بس، ومثالها نفسه فيه اختيار من قايمة: [[<kbd>File | Eat Apple...</kbd>]].
- حاجة **البرنامج** طلّعها: [[samp]] (من sample output).
- اسم بيتبدّل بقيمة (متغير، أو مكان فاضي تملاه): [[var]].

**الغلطة الشائعة:** كل حاجة «شكلها كمبيوتر» تبقى [[code]]. الشكل هيطلع زي بعضه تقريبًا، بس لما تيجي تنسّق بالـ CSS (المفاتيح شكل زرار، والناتج بلون تاني) هتلاقي كل حاجة متلخبطة في عنصر واحد.

~~~text الناتج
code: 1   kbd: 2   samp: 1   var: 1
code و kbd و samp:  font-family = monospace   font-size = 13px
var:                font-style = italic       font-size = 16px
الأدوار:  code = code    والباقي = generic
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** خمس فقرات، كل واحدة هتطلع إزاي؟

~~~html
<p>شركة AT&T</p>
<p>&copy 2026</p>
<p>لو 5 < 6 يبقى صح</p>
<p>لو a<b يبقى صح</p>
<p>اكتب &amp;nbsp; عشان مسافة</p>
~~~

توقّع وبعدين افتحها. خد بالك من الفقرة الرابعة واللي بعدها.`, done: R`الأولى والتالتة طلعوا زي ما هما، والتانية طلعت © حتى من غير [[;]]، والرابعة اتقطعت عند «لو a» والفقرة اللي بعدها بقت تقيلة (المتصفح فتح عنصر [[<b>]])، والخامسة عرضت النص [[&nbsp;]] بالحروف. وصلّحت الرابعة بـ [[&lt;]].`, sol: R`~~~live 200 220 اللي المتصفح عرضه
<p>شركة AT&T</p>
<p>&copy 2026</p>
<p>لو 5 < 6 يبقى صح</p>
<p>لو a<b يبقى صح</p>
<p>اكتب &amp;nbsp; عشان مسافة</p>
~~~

**واحدة واحدة:**

1. [[AT&T]]: المتصفح بيدوّر بعد الـ [[&]] على اسم entity. مفيش entity اسمه [[T]]، فساب الـ [[&]] زي ما هو. اشتغلت بالحظ.
2. [[&copy 2026]]: شوية أسامي قديمة (منهم [[copy]] و [[amp]] و [[lt]] و [[nbsp]]) المتصفح بيقبلهم من غير [[;]]. فطلعت ©. ده سلوك موروث ومتعتمدش عليه.
3. [[5 < 6]]: بعد الـ [[<]] مسافة، والـ tag لازم يبدأ بحرف، فالمتصفح اعتبرها نص.
4. [[a<b]]: بعد الـ [[<]] حرف، فالمتصفح قرا [[<b]] كبداية عنصر [[b]]، وكل اللي بعده لحد أول [[>]] بقى attributes ليه. فكلمة «يبقى صح» اختفت، وقفلة الفقرة اتاكلت معاها، والعنصر [[b]] فضل مفتوح، فالفقرة الخامسة طلعت تقيلة.
5. [[&amp;nbsp;]]: الـ [[&amp;]] اتحوّل لـ [[&]] وبس، والباقي نص. دي الطريقة اللي تعرض بيها اسم entity في صفحة.

**التصليح:**

~~~live 200 220 بعد التصليح
<p>شركة AT&amp;T</p>
<p>&copy; 2026</p>
<p>لو 5 &lt; 6 يبقى صح</p>
<p>لو a&lt;b يبقى صح</p>
<p>اكتب &amp;nbsp; عشان مسافة</p>
~~~

**الغلطة الشائعة:** تجرّب [[5 < 6]] وتلاقيها شغالة فتستنتج إن [[<]] مش محتاج [[&lt;]]. اشتغلت عشان المسافة بس. القاعدة اللي متغلطش: أي [[<]] وأي [[&]] في النص يتكتبوا [[&lt;]] و [[&amp;]].

~~~text الناتج (النص اللي اتعرض)
قبل:
1  شركة AT&T
2  © 2026
3  لو 5 < 6 يبقى صح
4  لو a                    ← الباقي اتاكل، واتفتح عنصر b
5  اكتب &nbsp; عشان مسافة    ← تقيل: النص بقى جوه عنصر b (font-weight = 700)

بعد:
عدد عناصر b في الصفحة: 0     الفقرة الرابعة: لو a<b يبقى صح     الخامسة مفيهاش b ووزنها 400
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة بتشرح للمبتدئين إزاي يكتبوا عنوان وفقرة، بس الشرح مش باين:

~~~html
<p>العنوان بيتكتب بـ <code><h1></code> والفقرة بـ <code><p></code>.</p>
<pre>
    <h1>متجري</h1>
    <p>أهلًا بيك</p>
</pre>
~~~

افتحها وشوف إيه اللي ظهر، وصلّحها عشان الكود نفسه هو اللي يتعرض.`, done: R`قبل التصليح الصفحة فيها عنوان حقيقي «متجري» وعناصر [[code]] فاضية. بعده: مفيش ولا [[h1]] في الصفحة، وكل [[code]] جواه النص ([[<h1>]] و [[<p>]])، والـ [[pre]] بيعرض سطرين الكود بحروفهم ومن غير مسافات زيادة في أولهم، واتجاهه [[ltr]].`, work: { h: 240, solAt: 1, start: R`<p>العنوان بيتكتب بـ <code><h1></code> والفقرة بـ <code><p></code>.</p>
<pre>
    <h1>متجري</h1>
    <p>أهلًا بيك</p>
</pre>`, checks: [
              { say: R`مفيش عنوان [[<h1>]] حقيقي في الصفحة (الكود بيتعرض مش بيتنفّذ)`, q: "h1", n: 0 },
              { say: R`كل [[<]] مكتوبة [[&lt;]]`, src: "&lt;" },
              { say: R`جوه [[<code>]] ظاهر النص [[<h1>]] بحروفه`, q: "code", has: "<h1>", min: 2 },
              { say: R`البلوك بيعرض سطر [[<p>]] الكود بحروفه`, q: "pre code", has: "<p>أهلًا بيك</p>" },
              { say: R`البلوك [[<pre>]] اتجاهه [[dir="ltr"]]`, q: "pre", attr: ["dir", "ltr"] },
            ] }, sol: R`**قبل:** ده اللي الصفحة البايظة بتعرضه. الكود اتنفّذ بدل ما يتعرض:

~~~live 560 240 قبل التصليح
<p>العنوان بيتكتب بـ <code><h1></code> والفقرة بـ <code><p></code>.</p>
<pre>
    <h1>متجري</h1>
    <p>أهلًا بيك</p>
</pre>
~~~

**بعد:**

~~~live 100 150 بعد التصليح
<p>العنوان بيتكتب بـ <code>&lt;h1&gt;</code> والفقرة بـ <code>&lt;p&gt;</code>.</p>
<pre dir="ltr"><code>&lt;h1&gt;متجري&lt;/h1&gt;
&lt;p&gt;أهلًا بيك&lt;/p&gt;</code></pre>
~~~

**التلات تصليحات:**

1. [[<code><h1></code>]]: [[code]] و [[pre]] **مبيمنعوش** المتصفح إنه يقرا اللي جواهم كـ HTML. هما بيغيّروا الخط والمسافات بس. فالـ [[<h1>]] اللي جوه اتفتح كعنوان حقيقي. الحل إن كل [[<]] تتكتب [[&lt;]] وكل [[>]] تتكتب [[&gt;]].
2. المسافات اللي في أول السطور: [[pre]] بيعرض كل مسافة زي ما هي في الملف، حتى الأربع مسافات اللي انت حاططهم عشان الملف يبقى مترتب. فالكود جوه [[pre]] بيبدأ من أول السطر، والـ [[<pre><code>]] على نفس سطر أول سطر كود.
3. [[dir="ltr"]]: الصفحة عربي، فالـ [[pre]] بياخد اتجاه [[rtl]] وكود الـ HTML (حروف إنجليزي ورموز) بيتلخبط ترتيبه. الكود دايمًا شمال ليمين.

و [[<code>]] جوه [[<pre>]]: الـ [[pre]] بيقول «المسافات والسطور زي ما هي»، والـ [[code]] بيقول «ده كود». المواصفة بتقول إن بلوك الكود يتكتب بالاتنين مع بعض.

**الغلطة الشائعة:** تسيب القفلة [[</code></pre>]] في سطر لوحدها. السطر الجديد اللي قبلها جزء من الـ pre، فبيطلع سطر فاضي في الآخر.

~~~text الناتج
                 h1 في الصفحة   نص أول code     نص pre
قبل التصليح          2          (فاضي)        عنوان حقيقي «متجري» وفقرة حقيقية، مش كود
بعد التصليح          0           <h1>         <h1>متجري</h1> ثم <p>أهلًا بيك</p>
pre بعد التصليح:  direction = ltr   white-space = pre
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة «إزاي تشغّل المشروع» لتطبيق متخيل اسمه «دفتر»: عنوان، وتلات خطوات كل واحدة فقرة. الخطوة الأولى فيها أمر التسطيب في بلوك كود. والتانية أمر التشغيل والناتج اللي بيطلع منه في بلوك واحد (اللي المستخدم بيكتبه متميّز عن اللي البرنامج بيطبعه). والتالتة إزاي توقفه بالكيبورد، وإن رقم البورت يتغيّر من ملف الإعدادات.`, done: R`الصفحة فيها ٢ [[pre]]: الأول جواه [[code]]، والتاني جواه [[samp]] وجوه الـ samp فيه [[kbd]] للأمر اللي المستخدم كتبه. والاختصار [[<kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd>]] مكتوب kbd جوه kbd، ورقم البورت [[var]]، واسم الملف [[code]]، وعلى 360 مفيش scroll أفقي للصفحة.`, work: { h: 480, start: R`إزاي تشغّل «دفتر»
١. سطّب المكتبات: npm install
٢. شغّل السيرفر. هتكتب الأمر npm run dev وهيطلعلك السطرين:
Daftar is running
Local: http://localhost:3000
٣. عشان توقفه دوس Ctrl+C. والبورت 3000 بيتغيّر من الملف daftar.config.json.`, checks: [
              { say: R`فيه بلوكين [[<pre>]]: واحد للتسطيب وواحد للتشغيل`, q: "pre", n: 2 },
              { say: R`أمر التسطيب جوه [[<pre>]] و [[<code>]]`, q: "pre > code", has: "npm install", n: 1 },
              { say: R`الأمر اللي المستخدم كتبه [[<kbd>]] جوه [[<samp>]] اللي فيها الناتج`, q: "pre samp kbd", has: "npm run dev" },
              { say: R`الاختصار [[<kbd>]] جوه [[<kbd>]]: Ctrl و C`, q: "kbd kbd", n: 2 },
              { say: R`رقم البورت [[<var>]]`, q: "var", has: "3000" },
              { say: R`اسم ملف الإعدادات [[<code>]]`, q: "code", has: "daftar.config.json" },
            ] }, sol: R`~~~live 290 480 إزاي تشغّل «دفتر»
<h2>إزاي تشغّل «دفتر»</h2>
<p>١. سطّب المكتبات:</p>
<pre dir="ltr"><code>npm install</code></pre>
<p>٢. شغّل السيرفر. هتكتب الأمر وهيطلعلك السطرين اللي تحته:</p>
<pre dir="ltr"><samp>$ <kbd>npm run dev</kbd>
Daftar is running
Local: http://localhost:<var>3000</var></samp></pre>
<p>٣. عشان توقفه دوس <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd>. والبورت <var>3000</var> بيتغيّر من الملف <code>daftar.config.json</code>.</p>
~~~

**القرارات:**

- الخطوة الأولى كود هيتنسخ: [[<pre><code>]].
- الخطوة التانية «جلسة ترمنال»: كلها ناتج على الشاشة، يعني [[<pre><samp>]]. والأمر اللي المستخدم كتبه جوّاها [[kbd]]. المواصفة: [[kbd]] جوه [[samp]] معناه «الإدخال زي ما النظام رجّع عرضه».
- [[<kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd>]]: الـ kbd الخارجي هو الإدخال كله، وكل kbd داخلي مفتاح واحد. ده مثال المواصفة بالظبط.
- [[3000]] جوه [[var]]: رقم بيتغيّر من جهاز لجهاز.
- [[dir="ltr"]] على كل [[pre]] عشان السطور الإنجليزي تبدأ من الشمال.
- السطور قصيرة عن قصد: [[pre]] مبيكسرش السطر، فالسطر الطويل بيزق الصفحة على الموبايل (التمرين الجاي).

**الغلطة الشائعة:** تكتب علامة الـ prompt ([[$]]) جوه الـ [[kbd]]. المستخدم مبيكتبهاش، دي البرنامج اللي طابعها.

~~~text الناتج
pre: 2   code: 2   samp: 1   kbd: 4 (واحد للأمر، وواحد خارجي وجواه اتنين للمفاتيح)   var: 2
عرض الصفحة على 360:  scrollWidth = 360  (مفيش scroll أفقي)
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** حط أمر طويل (٧٠ حرف) في [[<pre dir="ltr"><code>]] وافتح الصفحة على عرض 360 (DevTools ← وضع الموبايل). تقدر تقرا آخر الأمر؟ اكتب في الـ Console [[document.querySelector('pre').scrollWidth]] و [[.clientWidth]]. وبعدين جرّب حلّين، كل واحد سطر CSS على الـ [[pre]]: [[style="overflow-x: auto"]] و [[style="white-space: pre-wrap"]]. وقيس تاني.`, done: R`من غير حل: [[scrollWidth]] بتاع الـ pre (554) أكبر من [[clientWidth]] (344)، وآخر الأمر مقطوع ومفيش طريقة توصله. مع [[overflow-x: auto]] الـ pre بقى بيتسحب لوحده. ومع [[pre-wrap]] الرقمين بقوا متساويين والسطر اتكسر على سطرين. وعرفت تختار إمتى ده وإمتى ده.`, sol: R`~~~live 250 250 التلاتة تحت بعض
<p>من غير حل:</p>
<pre dir="ltr"><code>npm install --save-dev some-very-long-package-name another-long-package</code></pre>
<p>بـ overflow-x: auto</p>
<pre dir="ltr" style="overflow-x: auto"><code>npm install --save-dev some-very-long-package-name another-long-package</code></pre>
<p>بـ white-space: pre-wrap</p>
<pre dir="ltr" style="white-space: pre-wrap"><code>npm install --save-dev some-very-long-package-name another-long-package</code></pre>
~~~

دوس على زرار «موبايل» فوق المعاينة وشوف التلاتة: الأول مقطوع من اليمين، والتاني تحته شريط سحب، والتالت على سطرين.

**ليه الأول مقطوع:** الستايل الافتراضي للـ [[pre]] هو [[white-space: pre]]، يعني «متكسرش السطر غير عند سطر جديد في الملف». فالسطر بيفضل ماشي لحد ما يخلص، حتى لو خرج برّه الـ pre. والصفحة عربي (بتبدأ من اليمين)، فالمتصفح بيعمل scroll للي خارج من الشمال بس. والكود [[ltr]] بيخرج من اليمين، فبيتقطع ومفيش scroll يوصّلك ليه: القارئ مش هيشوف آخر الأمر خالص.

ولو شلت [[dir="ltr"]] من الـ pre، السطر بيخرج من الشمال والصفحة **كلها** بتتزق: قست عرض الصفحة وطلع 562 على شاشة 360. الحالتين غلط.

**الحلّين (CSS، هتتعلمه في الوحدات الجاية):**

- [[overflow-x: auto]]: «لو المحتوى أعرض منك، اعمل شريط سحب جواك انت». السطر بيفضل سطر واحد، والـ pre بس هو اللي بيتسحب. ده المناسب للكود: كسر السطر في نص أمر ممكن يلخبط اللي بينسخه.
- [[white-space: pre-wrap]]: «حافظ على المسافات والسطور، بس اكسر السطر لو مفيش مكان». مناسب لنص عادي جوه pre (رسالة، قصيدة)، مش للكود.

**الغلطة الشائعة:** تختبر على الكمبيوتر بس. السطر اللي ٧٠ حرف بيبان عادي على شاشة عريضة، وعلى الموبايل نصه مش باين.

~~~text الناتج (عرض 360)
                         pre.scrollWidth   pre.clientWidth   ارتفاع الـ pre
من غير حل                     554              344              15
overflow-x: auto              554              344              30   (السطر + شريط السحب)
white-space: pre-wrap         344              344              30   (سطرين)

عرض الصفحة (documentElement.scrollWidth) = 360 في التلاتة
ومن غير dir="ltr" ومن غير حل: عرض الصفحة = 562
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** افتح قسم [[kbd]] في مواصفة HTML (اللينك تحت الدرس) وجاوب: إيه معنى [[kbd]] جوه [[kbd]]؟ و [[kbd]] جوه [[samp]]؟ و [[samp]] جوه [[kbd]]؟ واكتب مثال للتالتة: «من القايمة اختار File ثم Save».`, done: R`جبت التلات جمل من المواصفة، وكتبت المثال بـ [[samp]] جوه [[kbd]] جوه [[kbd]]، وعرفت إن المواصفة نفسها بتقول إن الدقة دي مش إجبارية وإن [[<kbd>File | Save</kbd>]] كفاية.`, sol: R`**من نص المواصفة (قسم 4.5.18 The kbd element):**

~~~text من المواصفة
When the kbd element is nested inside a samp element, it represents the input
as it was echoed by the system.

When the kbd element contains a samp element, it represents input based on
system output, for example invoking a menu item.

When the kbd element is nested inside another kbd element, it represents an
actual key or other single unit of input as appropriate for the input mechanism.
~~~

| التركيبة | المعنى | مثال |
|---|---|---|
| [[kbd]] جوه [[kbd]] | مفتاح واحد أو خطوة واحدة من إدخال أكبر | Ctrl جوه Ctrl+C |
| [[kbd]] جوه [[samp]] | اللي المستخدم كتبه، زي ما الشاشة رجّعت عرضه | الأمر في جلسة ترمنال |
| [[samp]] جوه [[kbd]] | إدخال مبني على حاجة البرنامج عارضها | اسم بند في قايمة بتدوس عليه |

والمثال بالدقة الكاملة، وبالطريقة البسيطة:

~~~live 90 120 الاتنين صح
<p>من القايمة اختار <kbd><kbd><samp>File</samp></kbd> | <kbd><samp>Save</samp></kbd></kbd>.</p>
<p>من القايمة اختار <kbd>File | Save</kbd>.</p>
~~~

**ليه [[samp]] جوه [[kbd]]؟** كلمة «File» البرنامج هو اللي كاتبها على الشاشة (ناتج، يعني [[samp]])، وانت بتختارها (إدخال، يعني [[kbd]]). والـ kbd الخارجي بيجمع الخطوتين في إدخال واحد.

**والمواصفة نفسها بتقول** بعد المثال ده: «Such precision isn't necessary»، وإن السطر التاني مقبول زيه. استخدم الدقة لما تكون هتنسّق كل جزء بشكل مختلف.

**الغلطة الشائعة:** تعكسهم وتكتب [[<samp><kbd>File</kbd></samp>]] لبند القايمة. ده معناه «حاجة المستخدم كتبها والشاشة رجّعتها»، مش «حاجة معروضة بيختارها».

~~~text الناتج
السطر الأول:  kbd = 3   samp = 2      السطر التاني:  kbd = 1   samp = 0
الشكل: السطرين متطابقين (كله monospace 13px)
~~~` },
          ],
          title: "كود، ومفاتيح، وناتج برنامج: code و pre و kbd (ومعاهم samp و var، والـ entities)",
          desc: R`[[<code>]] حتة كود (أمر، اسم ملف، اسم عنصر). [[<kbd>]] حاجة المستخدم بيدخّلها (مفتاح، أمر بيكتبه). [[<samp>]] حاجة البرنامج طلّعها. [[<var>]] اسم بيتبدّل بقيمة. و [[<pre>]] بلوك نص المسافات والسطور فيه بتتعرض زي ما هي في الملف، وده اللي بتحط جواه كود من كذا سطر.

ولما تعرض كود HTML نفسه في صفحة، الحروف [[<]] و [[&]] ليها معنى عند المتصفح، فبتتكتب بأسامي بديلة اسمها entities: [[&lt;]] و [[&gt;]] و [[&amp;]].`,
          example: R`<p>شغّل <code>npm run dev</code> وبعدين دوس <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> عشان توقفه.</p>
<p>هيطلعلك: <samp>Server stopped</samp></p>
<p>المساحة = <var>الطول</var> × <var>العرض</var></p>
<pre dir="ltr"><code>&lt;h1&gt;متجري&lt;/h1&gt;
&lt;p&gt;أهلًا بيك&lt;/p&gt;</code></pre>
<p>&copy; ٢٠٢٦ مكتبة الحروف. السعر ١٠٠&nbsp;جنيه.</p>`,
          try: R`اكتب [[<p>الفقرة بتتكتب <code><p></code> كده</p>]] وافتحها: كلمة «كده» راحت فين؟ عدّ الفقرات في تاب Elements. وبعدين بدّل اللي جوه الـ code بـ [[&lt;p&gt;]] وافتح تاني.`,
          flag: "script",
          deep: {
            why: R`أي صفحة بتشرح حاجة تقنية (وثائق مكتبة، أو README، أو مقال تعليمي، أو صفحة مساعدة) فيها أربع أنواع نص شكلهم قريب ومعناهم مختلف: اللي تكتبه في ملف، واللي تدوسه على الكيبورد، واللي هيطلعلك على الشاشة، والحتة اللي تبدّلها بقيمتك. لو كلهم [[<span>]] بخط واحد، القارئ مش هيعرف «ده أكتبه ولا ده اللي هيظهر؟». والـ entities موجودة لسبب تاني: HTML نفسه بيستخدم [[<]] و [[&]] كرموز، فلازم طريقة تكتب بيها الحرف من غير ما المتصفح ينفّذه.`,
            how: R`[[code]] و [[kbd]] و [[samp]] و [[var]] عناصر جوه السطر. الستايل الافتراضي في المواصفة: [[code, kbd, samp { font-family: monospace }]] و [[var { font-style: italic }]]. monospace خط كل حروفه بنفس العرض.

في Chrome 157 الخط الـ monospace بيطلع 13px والصفحة 16px. ده مش من المواصفة: المتصفحات بتصغّر الـ monospace الافتراضي عشان حروفه بتبان أكبر من الخط العادي بنفس الرقم.

[[pre]] عنصر block. الستايل الافتراضي: [[display: block; font-family: monospace; white-space: pre; margin: 1em 0]]. [[white-space: pre]] معناه إن المسافات والسطور الجديدة بتتعرض زي ما هي والسطر مبيتكسرش لوحده. في أي عنصر تاني المتصفح بيضم المسافات المتتالية لمسافة واحدة.

الأدوار: [[code]] دوره [[code]]، والباقي ([[kbd]] و [[samp]] و [[var]] و [[pre]]) [[generic]].

الـ entity بيبدأ بـ [[&]] وبيخلص بـ [[;]]. المتصفح بيبدّله بالحرف وهو بيقرا الملف، قبل ما يبني الشجرة. فالشجرة فيها الحرف [[<]] نفسه كنص، مش كبداية tag.`,
            when: R`[[code]]: اسم ملف، أمر، اسم عنصر أو خاصية أو function جوه جملة.

[[<pre><code>]]: كود من سطر كامل أو أكتر.

[[kbd]]: مفتاح أو اختصار، أو أمر المستخدم هيكتبه، أو بند قايمة هيختاره.

[[samp]]: رسالة خطأ، أو ناتج أمر، أو أي حاجة البرنامج عرضها. و [[<pre><samp>]] لناتج من كذا سطر.

[[var]]: متغير في معادلة، أو اسم مكان هيتبدّل («حط اسمك مكان username»).

[[&lt;]] و [[&amp;]]: كل ما تكتب [[<]] أو [[&]] كنص. [[&quot;]]: علامة تنصيص جوه قيمة attribute محاطة بتنصيص. [[&nbsp;]]: بين رقم ووحدته، أو كلمتين مينفعش يتفرّقوا على سطرين.`,
            mistakes: R`كود HTML جوه [[code]] من غير entities: المتصفح بينفّذه. [[<code><p></code>]] بيفتح فقرة.

[[pre]] متزاح جوه الملف: المسافات اللي في أول السطور بتتعرض.

[[pre]] بسطور طويلة: بيزق الصفحة على الموبايل.

[[pre]] في صفحة عربي من غير [[dir="ltr"]]: الكود الإنجليزي ترتيبه بيتلخبط.

رسمة بالحروف (ASCII art) في [[pre]] من غير وصف: قارئ الشاشة هيقراها حرف حرف. MDN بينصح بوصف نصي ليها.

[[&nbsp;]] ورا بعض عشان تعمل مسافة أو تزق كلمة: المسافات شغل CSS.

[[&]] سايب في لينك: [[href="?a=1&copy=2"]] اشتغلت في Chrome، لأن المواصفة فيها استثناء قديم: جوه attribute، لو بعد الاسم [[=]] أو حرف، المتصفح بيسيبه زي ما هو. متعتمدش على الاستثناء ده: الصح [[&amp;]] دايمًا.

[[<kbd>]] بدل [[<code>]] للأمر جوه شرح: لو بتقول «الأمر ده بيعمل كذا» يبقى [[code]]. لو بتقول «اكتب الأمر ده» يبقى [[kbd]].`
          },
          teach: R`## الفكرة في سطرين

أربع عناصر لأربع أنواع نص «كمبيوتري»: كود، وإدخال، وناتج، ومتغير. وعنصر خامس ([[pre]]) بيحافظ على المسافات والسطور. وبعدهم الـ entities: إزاي تكتب [[<]] من غير ما المتصفح يفتكرها tag. القياسات من Chrome 157.

---

## ١. [[<code>]]: حتة كود

المواصفة: [[code]] بيمثّل **fragment of computer code**: اسم عنصر، أو اسم ملف، أو برنامج، أو أي نص الكمبيوتر بيتعرّف عليه.

~~~live 60 80 code
<p>شغّل <code>npm run dev</code> وافتح الملف <code>index.html</code>.</p>
~~~

الأمر واسم الملف بخط مختلف حروفه كلها بنفس العرض، وأصغر شوية.

~~~text القياس
code:   font-family = monospace   font-size = 13px   الدور = code
الفقرة: font-family = Times New Roman   font-size = 16px
~~~

13 مش 16: المتصفحات بتصغّر الـ monospace الافتراضي. الحجم ده نسبي: نفس الـ [[code]] جوه [[<h2>]] حجمه 24px طلع 19.5px.

مفيش attribute للغة الكود. المواصفة بتقترح class بيبدأ بـ [[language-]]، زي [[<code class="language-js">]]، ومكتبات تلوين الكود بتقراه.

---

## ٢. [[<kbd>]]: اللي المستخدم بيدخّله

[[kbd]] من keyboard. المواصفة: **user input**، غالبًا من الكيبورد، وممكن أي إدخال تاني (أمر صوتي مثلًا).

~~~live 90 110 kbd
<p>عشان تحفظ دوس <kbd><kbd>Ctrl</kbd>+<kbd>S</kbd></kbd>.</p>
<p>في الترمنال اكتب <kbd>npm test</kbd> ودوس <kbd>Enter</kbd>.</p>
~~~

### [[<kbd>]] جوه [[<kbd>]]

في السطر الأول: الـ [[kbd]] الخارجي هو الإدخال كله (الاختصار)، وكل واحد جواه **مفتاح واحد فعلي**. ده مثال المواصفة نفسه. والشكل الافتراضي للاتنين واحد (monospace 13px)، فالفرق هيبان لما تنسّق المفاتيح بالـ CSS على شكل زراير.

---

## ٣. [[<samp>]]: اللي البرنامج طلّعه

[[samp]] من sample. المواصفة: **sample or quoted output** من برنامج أو نظام.

~~~live 60 80 samp
<p>لو الملف مش موجود هيطلعلك: <samp>Error: file not found</samp></p>
~~~

والفرق بين التلاتة في جملة واحدة: الأمر اللي بتتكلم عنه [[code]]، واللي بتقول للقارئ اكتبه [[kbd]]، واللي هيشوفه على الشاشة [[samp]].

---

## ٤. [[<var>]]: اسم بيتبدّل بقيمة

المواصفة: [[var]] **متغير**: في معادلة، أو في كود، أو اسم ثابت، أو مجرد كلمة مكانها هيتملى بحاجة.

~~~live 90 110 var
<p>المساحة = <var>الطول</var> × <var>العرض</var></p>
<p>اكتب <kbd>cd <var>اسم-الفولدر</var></kbd> عشان تدخله.</p>
~~~

~~~text القياس
var:  font-style = italic   font-family = نفس خط الفقرة (مش monospace)   الدور = generic
~~~

في السطر التاني: الأمر كله [[kbd]] (المستخدم هيكتبه)، وجواه [[var]] للحتة اللي هيبدّلها باسم الفولدر بتاعه.

---

## ٥. [[<pre>]]: المسافات والسطور زي ما هي

[[pre]] من preformatted. المواصفة: بلوك نص **متنسّق مسبقًا**، شكله جاي من المسافات والسطور مش من العناصر.

في أي عنصر عادي المتصفح بيضم المسافات والسطور الجديدة لمسافة واحدة. قارن:

~~~live 120 200 نفس النص في p وفي pre
<p>سطر ١
    سطر ٢ بأربع مسافات
        سطر ٣ بتمانية</p>
<pre>سطر ١
    سطر ٢ بأربع مسافات
        سطر ٣ بتمانية</pre>
~~~

الفقرة طلعت سطر واحد، والـ [[pre]] تلات سطور والإزاحة فيهم.

~~~text القياس
pre:  display = block   white-space = pre   font-family = monospace   font-size = 13px
      margin فوق وتحت = 13px (يعني 1em)   tab-size = 8   الدور = generic
ارتفاع الفقرة = 18px (سطر واحد)
~~~

- [[white-space: pre]] هو اللي بيعمل الشغل: حافظ على المسافات والسطور، ومتكسرش السطر لوحدك.
- [[tab-size: 8]]: حرف الـ Tab بيتعرض بعرض ٨ مسافات.

### بلوك كود: [[<pre><code>]]

الـ [[pre]] لوحده معناه «نص متنسّق». عشان تقول «وده كود»، المواصفة بتقول حط جواه [[code]]. ولناتج برنامج: [[<pre><samp>]].

~~~live 80 110 pre وجواه code
<pre dir="ltr"><code>function hello() {
  return "hi";
}</code></pre>
~~~

تلات تفاصيل في السطرين دول:

- [[<pre><code>]] على **نفس السطر** مع أول سطر كود، والقفلة [[</code></pre>]] لازقة في آخر سطر. أي سطر جديد جوه الـ pre بيتعرض. فيه استثناء واحد في المواصفة: سطر جديد واحد بعد [[<pre>]] على طول بيتشال. جرّبت: سطر واحد اتشال، ولما كانوا اتنين فضل واحد.
- الكود **مش متزاح** مع باقي الملف. لو زحته أربع مسافات عشان الترتيب، الأربع مسافات هيتعرضوا.
- [[dir="ltr"]]: الـ [[pre]] في صفحة عربي بياخد [[direction: rtl]] (اتقاس)، والكود شمال ليمين. من درس «lang و dir».

### السطر الطويل

[[pre]] مبيكسرش السطر. جرّبت سطر من ٧٠ حرف على موبايل عرضه 360: محتوى الـ pre عرضه 554 والـ pre نفسه 344. في صفحة عربي والـ pre عليه [[dir="ltr"]]، آخر السطر بيخرج من يمين الشاشة ومفيش scroll يوصّلك ليه. ومن غير [[dir]]، الصفحة كلها بقى عرضها 562 وبتتزق يمين وشمال. الحل سطر CSS، وفيه تمرين بيقيسه.

### رسمة بالحروف

لو حطيت رسمة ASCII في [[pre]]، قارئ الشاشة هيقراها رموز ورا بعض. المواصفة بتقول فكّر اللي مش شايف هياخد إيه، و MDN بينصح بوصف نصي للرسمة.

---

## ٦. الـ entities: لما الحرف نفسه ليه معنى في HTML

### المشكلة

عايز تكتب في صفحة إن الفقرة بتتكتب بـ [[<p>]]:

~~~live 90 110 غلط: المتصفح نفّذ الكود
<p>الفقرة بتتكتب <code><p></code> كده</p>
~~~

«كده» نزلت في سطر لوحدها، والـ [[code]] فاضي. اللي حصل: المتصفح شاف [[<p>]] جوه الـ code ففتح فقرة جديدة (وقفل اللي قبلها).

~~~text الشجرة اللي اتبنت
<p>الفقرة بتتكتب <code></code></p>
<p> كده</p>
~~~

[[code]] مبيحميش اللي جواه. الحل إنك متكتبش الحرف [[<]] نفسه، تكتب اسمه:

~~~live 60 80 صح: entities
<p>الفقرة بتتكتب <code>&lt;p&gt;</code> كده</p>
~~~

~~~text القياس
اللي في الملف:        &lt;p&gt;
النص في الشجرة:      <p>        (تلات حروف نص، مش عنصر)
عدد الفقرات: 1
~~~

### شكل الـ entity

اسمه الرسمي character reference. بيبدأ بـ [[&]]، وبعده اسم، وبيخلص بـ [[;]]. المتصفح بيبدّله بالحرف وهو بيقرا الملف.

| اللي تكتبه | بيطلع | الاسم جاي من | لازم إمتى |
|---|---|---|---|
| [[&lt;]] | [[<]] | less than | أي [[<]] في النص، عشان متتقراش بداية tag |
| [[&gt;]] | [[>]] | greater than | مش إجباري في النص، بس اكتبه مع [[&lt;]] عشان الكود يبقى واضح |
| [[&amp;]] | [[&]] | ampersand | أي [[&]] في النص أو في لينك، عشان متتقراش بداية entity |
| [[&quot;]] | " | quotation mark | علامة تنصيص جوه قيمة attribute محاطة بنفس العلامة |
| [[&nbsp;]] | مسافة مبتتكسرش | non-breaking space | بين كلمتين لازم يفضلوا على نفس السطر |
| [[&copy;]] | © | copyright | مش لازم خالص: اكتب © نفسها |

### [[&quot;]]: تنصيص جوه attribute

~~~live 60 80 قف بالماوس على الكلمة
<p title="قال &quot;أهلًا&quot; ومشي">قف هنا بالماوس</p>
~~~

قيمة الـ [[title]] محاطة بعلامتين تنصيص. لو كتبت علامة تنصيص جواها المتصفح هيفتكر القيمة خلصت. [[&quot;]] بيحلها: قريت [[title]] وطلع «قال "أهلًا" ومشي».

### [[&nbsp;]]: المسافة اللي مبتتكسرش

المسافة العادية مكان مسموح للمتصفح يكسر السطر عنده. [[&nbsp;]] شكلها مسافة بس الكسر عندها ممنوع، فاللي قبلها واللي بعدها بيفضلوا مع بعض.

~~~live 60 110 صغّر العرض: الرقم والعملة مع بعض
<p>سعر الاشتراك السنوي بعد الخصم ١٠٠&nbsp;جنيه بس.</p>
~~~

~~~text القياس
كود الحرف:  المسافة العادية = 32     &nbsp; = 160
~~~

استخدمها بين رقم ووحدته. ومتستخدمهاش ورا بعض عشان تعمل فراغ: ده شغل CSS.

### بالرقم بدل الاسم

أي حرف ينفع يتكتب برقمه في Unicode: [[&#169;]] (عشري) أو [[&#xA9;]] (ست عشري)، والاتنين بيطلعوا ©. جرّبت التلاتة ([[&copy;]] و [[&#169;]] و [[&#xA9;]]) وطلعوا نفس الحرف.

### لازم أحفظهم؟

لأ. الصفحة [[<meta charset="utf-8">]] (من درس «<!doctype html>»)، فأي حرف يتكتب زي ما هو: © و € و ← والعربي كله. الـ entities اللي **لازم** تعرفهم تلاتة: [[&lt;]] و [[&amp;]] دايمًا، و [[&quot;]] جوه الـ attributes. و [[&nbsp;]] لما تحتاجها.

### لو نسيت الـ [[;]]

جرّبت شوية حالات في نص فقرة:

| اللي في الملف | اللي اتعرض | ليه |
|---|---|---|
| [[&copy 2026]] | © 2026 | أسامي قديمة قليلة بتتقبل من غير [[;]] |
| [[&copyright]] | ©right | قرا [[&copy]] ووقف، والباقي نص |
| [[&notit;]] | ¬it; | قرا [[&not]] (علامة النفي ¬) وساب الباقي |
| [[AT&T]] | AT&T | مفيش entity بيبدأ بـ T، فساب الـ [[&]] |
| [[&unknown;]] | &unknown; | اسم مش موجود: اتعرض زي ما هو |

التاني والتالت هما الخطر: نص عادي فيه [[&]] وبعده كلمة بتبدأ باسم entity. عشان كده القاعدة: أي [[&]] مقصود بيه الحرف يتكتب [[&amp;]]، وأي entity يتقفل بـ [[;]].

---

## الخلاصة

| النص ده | العنصر | الشكل الافتراضي |
|---|---|---|
| كود جوه جملة | [[<code>]] | monospace |
| كود من كذا سطر | [[<pre><code>]] | monospace والمسافات زي ما هي |
| المستخدم بيدخّله | [[<kbd>]] | monospace |
| البرنامج طلّعه | [[<samp>]] | monospace |
| اسم بيتبدّل بقيمة | [[<var>]] | مايل |
| الحرف [[<]] أو [[&]] كنص | [[&lt;]] و [[&amp;]] | |
| مسافة مبتتكسرش | [[&nbsp;]] | |`,
          lines: [
            R`[[code]] للأمر اللي بنتكلم عنه، و [[kbd]] جوه [[kbd]] للاختصار: الخارجي الإدخال كله وكل داخلي مفتاح واحد.`,
            R`[[samp]] للنص اللي البرنامج هيطبعه على الشاشة، عشان القارئ يعرف إنه مش هيكتبه.`,
            R`[[var]] على الأسامي اللي هتتبدّل بأرقام. بيطلعوا مايلين وبخط الفقرة العادي.`,
            R`[[<pre><code>]] بلوك كود. الكود نفسه HTML، فكل [[<]] مكتوبة [[&lt;]] وكل [[>]] مكتوبة [[&gt;]]. و [[dir="ltr"]] عشان الكود يبدأ من الشمال.`,
            R`السطر التاني من الكود، وبعده القفلة لازقة فيه عشان ميطلعش سطر فاضي في آخر الـ pre.`,
            R`[[&copy;]] بيطلع ©، و [[&nbsp;]] مسافة مبتتكسرش بين الرقم و «جنيه» فيفضلوا على نفس السطر.`
          ],
          sol: R`**«كده» راحت فين؟** نزلت في فقرة تانية لوحدها. في تاب Elements هتلاقي فقرتين مش واحدة: الأولى فيها «الفقرة بتتكتب» و [[code]] فاضي، والتانية فيها « كده». المتصفح قرا [[<p>]] اللي جوه الـ code كبداية فقرة جديدة، والفقرة مينفعش تبقى جوه فقرة، فقفل الأولى.

**بعد [[&lt;p&gt;]]:** فقرة واحدة، والـ code جواه التلات حروف [[<p>]] كنص، والجملة كاملة على سطر واحد.

~~~text الناتج (Chrome 157)
قبل:  عدد الفقرات = 2    نص code = (فاضي)    نص الفقرة الأولى = «الفقرة بتتكتب »
بعد:  عدد الفقرات = 1    نص code = <p>       innerHTML بتاعه = &lt;p&gt;
~~~`,
          ref: [
            { t: "WHATWG: the code element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-code-element" },
            { t: "WHATWG: the kbd element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-kbd-element" },
            { t: "WHATWG: the samp element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-samp-element" },
            { t: "WHATWG: the var element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-var-element" },
            { t: "WHATWG: the pre element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-pre-element" },
            { t: "WHATWG: named character references", url: "https://html.spec.whatwg.org/multipage/named-characters.html" },
            { t: "MDN: <code>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/code" },
            { t: "MDN: <pre>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/pre" },
            { t: "MDN: <kbd>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd" },
            { t: "MDN: <samp>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/samp" },
            { t: "MDN: <var>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/var" },
            { t: "MDN: Character reference", url: "https://developer.mozilla.org/en-US/docs/Glossary/Character_reference" },
          ],
          pre: ["css/abbr و dfn و time", { to: "css/<!doctype html>", why: R`الـ [[charset]] هو اللي بيخليك تكتب © والعربي من غير entities` }]
        },
        {
          cmd: "sub و sup و br",
          practice: [
            { lvl: 'سريع', t: R`**اختار العنصر:** [[sub]] ولا [[sup]]؟ اكتب الخمسة صح:
١. تاني أكسيد الكربون CO2
٢. س تربيع
٣. حجم الأوضة ٤٠ متر مكعب
٤. حمض الكبريتيك H2SO4
٥. رقم حاشية [1] بعد جملة`, done: R`الصفحة فيها ٣ [[sub]] (واحد في CO₂ واتنين في H₂SO₄) و ٣ [[sup]] (التربيع، والتكعيب، والحاشية)، والحاشية جواها لينك بيودّي للملحوظة تحت.`, work: { h: 270, start: R`<p>تاني أكسيد الكربون CO2</p>
<p>س تربيع: س2</p>
<p>حجم الأوضة ٤٠ م3</p>
<p>حمض الكبريتيك H2SO4</p>
<p>النبات بيطلّع أكسجين بالنهار [1].</p>
<p id="note-1"><small>[1] من كتاب العلوم، الفصل التالت.</small></p>`, checks: [
              { say: R`الأرقام اللي تحت السطر في [[<sub>]]: تلاتة (CO2 وH2SO4)`, q: "sub", n: 3 },
              { say: R`الأرقام اللي فوق في [[<sup>]]: تلاتة (التربيع والتكعيب والحاشية)`, q: "sup", n: 3 },
              { say: R`متر مكعب: [[3]] جوه [[<sup>]]`, q: "sup", has: "3" },
              { say: R`رقم الحاشية لينك بيودّي لـ [[#note-1]] جوه [[<sup>]]`, q: 'sup a[href="#note-1"]', n: 1 },
            ] }, sol: R`~~~live 250 270 الحل
<p>تاني أكسيد الكربون CO<sub>2</sub></p>
<p><var>س</var><sup>2</sup></p>
<p>حجم الأوضة ٤٠ م<sup>3</sup></p>
<p>حمض الكبريتيك H<sub>2</sub>SO<sub>4</sub></p>
<p>النبات بيطلّع أكسجين بالنهار<sup><a href="#note-1">[1]</a></sup>.</p>
<p id="note-1"><small>[1] من كتاب العلوم، الفصل التالت.</small></p>
~~~

**القاعدة:** عدد الذرات في الكيميا تحت ([[sub]])، والأُس ووحدات المساحة والحجم ورقم الحاشية فوق ([[sup]]).

**ليه دي عناصر مش مجرد شكل؟** المواصفة بتقول استخدمهم لما غيابهم **يغيّر المعنى**. «م3» ممكن تتقري «م تلاتة»، و «س2» مش «س تربيع». وعشان كده برضه مينفعش تستخدمهم لمجرد إن الحرف يطلع صغير ومرفوع.

**الحاشية:** الرقم [[sup]] وجواه لينك [[href="#note-1"]] بيودّي للعنصر اللي عليه [[id="note-1"]] (من درس «a و button»). MDN عادّد أرقام الحواشي من استخدامات [[sup]].

**الغلطة الشائعة:** تكتب الرقم الصغير الجاهز من الكيبورد (² أو ₂) مرة و [[sup]] مرة في نفس الصفحة. الاتنين بيتعرضوا، بس البحث عن «CO2» مش هيلاقي «CO₂». اختار طريقة واحدة، والعنصر بيخلي النص الخام رقم عادي.

~~~text الناتج
sub: 3   sup: 3
sub:  vertical-align = sub     font-size = 13.3333px   الدور = subscript
sup:  vertical-align = super   font-size = 13.3333px   الدور = superscript
النص الخام للسطر الأول: تاني أكسيد الكربون CO2
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[<p>سطر<br><br><br>سطر</p>]]. الفقرة هتبقى كام سطر؟ وكام واحد منهم فاضي؟ وبعدين: [[textContent]] بتاع الفقرة فيه سطور جديدة ولا لأ؟`, done: R`الفقرة ٤ سطور (ارتفاعها 72px والسطر 18px): سطر، وسطرين فاضيين، وسطر. مش ٥ ولا ٣. و [[textContent]] طلع «سطرسطر» من غير أي فاصل، و [[innerText]] هو اللي فيه السطور الجديدة.`, sol: R`~~~live 110 130 تلات br ورا بعض
<p>سطر<br><br><br>سطر</p>
~~~

**العدّ:** كل [[<br>]] بينهي السطر اللي هو فيه. الأول بينهي سطر «سطر». التاني بينهي سطر فاضي. التالت بينهي سطر فاضي تاني. وبعدهم «سطر» الأخيرة. المجموع ٤ سطور، منهم ٢ فاضيين. يعني عدد السطور الفاضية = عدد الـ br ناقص واحد.

**[[textContent]] و [[innerText]]:** الـ [[br]] عنصر مش حرف، فالنص الخام بتاع الفقرة مفيهوش أي حاجة بين الكلمتين: «سطرسطر». [[innerText]] بيرجّع النص «زي ما بيتعرض»، فبيحط سطر جديد مكان كل br.

**وده استخدام غلط أصلًا:** الـ br هنا معمول عشان يعمل فراغ. المواصفة بتقول إن [[br]] لكسر سطر **جزء من المحتوى** (قصيدة، عنوان)، ومش للفصل بين مجموعات. لو دول فقرتين، يبقوا [[<p>]] اتنين والمسافة بينهم تتظبط بالـ CSS.

**الغلطة الشائعة:** تعدّ الـ br وتقول «تلات سطور فاضية».

~~~text الناتج
ارتفاع الفقرة = 72px   ارتفاع السطر = 18px   →  4 سطور
textContent = "سطرسطر"
innerText   = "سطر\n\n\nسطر"
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة «عن الشركة» لشركة متخيلة:

~~~html
<p>شركة النور<sup>للتجارة</sup></p>
<hr>
<p>بدأنا سنة ٢٠١٠ في طنطا.<br><br>دلوقتي عندنا ٨ فروع.</p>
<hr>
<p>العنوان: ٤ شارع الورد<br>طنطا</p>
<hr>
~~~

فيها ٣ أنواع غلط (واحد منهم متكرر). وفيها [[br]] واحد صح: متشيلوش.`, done: R`بعد التصليح: مفيش [[sup]]، ومفيش [[<br><br>]] (الجملتين بقوا فقرتين)، وفضل [[hr]] واحد بس بين الكلام عن الشركة ومعلومات العنوان، والـ [[br]] اللي في العنوان زي ما هو. والعدد: p تلاتة وعنوان، و br واحد، و hr واحد.`, work: { h: 260, start: R`<p>شركة النور<sup>للتجارة</sup></p>
<hr>
<p>بدأنا سنة ٢٠١٠ في طنطا.<br><br>دلوقتي عندنا ٨ فروع.</p>
<hr>
<p>العنوان: ٤ شارع الورد<br>طنطا</p>
<hr>`, checks: [
              { say: R`مفيش [[<sup>]] في الصفحة`, q: "sup", n: 0 },
              { say: R`مفيش [[<br><br>]] ورا بعض: الجملتين بقوا فقرتين`, nosrc: "<br><br>" },
              { say: R`فضل [[<hr>]] واحد بس`, q: "hr", n: 1 },
              { say: R`فضل [[<br>]] واحد بس: اللي في العنوان`, q: "br", n: 1 },
              { say: R`العنوان لسه فقرة فيها [[<br>]]`, q: "p br", n: 1 },
            ] }, sol: R`~~~live 220 260 بعد التصليح
<h2>شركة النور للتجارة</h2>
<p>بدأنا سنة ٢٠١٠ في طنطا.</p>
<p>دلوقتي عندنا ٨ فروع.</p>
<hr>
<p>العنوان: ٤ شارع الورد<br>طنطا</p>
~~~

**الغلطات:**

1. [[<sup>للتجارة</sup>]]: [[sup]] اتاخد عشان الكلمة تطلع صغيرة ومرفوعة زي اللوجو. المواصفة بتقول إن [[sub]] و [[sup]] لكتابة ليها معنى (أُس، حاشية)، مش للشكل، وبتدّي مثال قريب: مينفعش يتستخدموا لتنسيق اسم LaTeX. شكل اللوجو CSS. وده اسم الشركة فالأنسب يبقى عنوان.
2. [[<br><br>]] بين جملتين: ده فصل بين فقرتين معمول بكسر سطور. الصح [[<p>]] لكل واحدة.
3. [[<hr>]] بعد كل فقرة وفي آخر الصفحة: [[hr]] معناه «الموضوع اتغيّر»، مش «خط للزينة». فضل واحد بس: قبله كلام عن تاريخ الشركة، وبعده معلومات المكان. والأخير اللي مفيش بعده حاجة اتشال (مفيش موضوع جاي يفصل عنه).

**والـ [[br]] الصح:** اللي في العنوان. الشارع في سطر والمدينة في سطر: ده كسر جزء من المحتوى، ومثال المواصفة نفسه عنوان بريدي.

**الغلطة الشائعة:** تشيل كل الـ br «عشان br غلط». هو غلط للمسافات، وصح للعناوين والشعر.

~~~text الناتج
              sup   br   hr   p   h2
قبل التصليح    1    3    3    3   0
بعد التصليح    0    1    1    3   1
hr:  الدور = separator
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** ورقة مراجعة علوم صغيرة: عنوان، وتلات معلومات كيميا فيها صيغ (المية، وتاني أكسيد الكربون، وملح الطعام NaCl)، وبعدها الموضوع بيتغيّر لفيزيا: قانون [[E = mc²]] بمتغيراته، ومساحة الدايرة [[πr²]]، وجملة فيها حاشية برقم، وتحت خالص الحاشية نفسها.`, done: R`الورقة فيها [[hr]] اتنين (واحد بين الكيميا والفيزيا، وواحد قبل الحواشي)، وكل صيغة كيميا بـ [[sub]]، وكل أُس بـ [[sup]]، والحروف E و m و c و r جوه [[var]]، ولينك الحاشية بيودّيك لتحت ولينك تاني بيرجّعك.`, work: { h: 400, start: R`مراجعة علوم: الأسبوع التالت
المية: H2O (ذرتين هيدروجين وذرة أكسجين).
تاني أكسيد الكربون: CO2.
ملح الطعام: NaCl (من غير أرقام: ذرة من كل عنصر).
الطاقة والكتلة: E = mc2، و c سرعة الضوء[1].
مساحة الدايرة: πr2، و r نص القطر.
[1] حوالي ٣٠٠ ألف كيلومتر في الثانية.`, checks: [
              { say: R`عنوان الورقة [[<h2>]]`, q: "h1, h2, h3" },
              { say: R`أرقام الصيغ الكيميائية في [[<sub>]]: اتنين (H2O وCO2)`, q: "sub", n: 2 },
              { say: R`الأسس في [[<sup>]]: تلاتة (c² وr² ورقم الحاشية)`, q: "sup", n: 3 },
              { say: R`حروف E و m و c و r جوه [[<var>]]`, q: "var", min: 4 },
              { say: R`[[<hr>]] اتنين: واحد بين الكيميا والفيزيا وواحد قبل الحاشية`, q: "hr", n: 2 },
              { say: R`لينك الحاشية بيودّي لتحت ولينك تاني بيرجّعك`, q: 'a[href^="#"]', min: 2 },
            ] }, sol: R`~~~live 330 400 ورقة المراجعة
<h2>مراجعة علوم: الأسبوع التالت</h2>
<p>المية: H<sub>2</sub>O (ذرتين هيدروجين وذرة أكسجين).</p>
<p>تاني أكسيد الكربون: CO<sub>2</sub>.</p>
<p>ملح الطعام: NaCl (من غير أرقام: ذرة من كل عنصر).</p>
<hr>
<p>الطاقة والكتلة: <var>E</var> = <var>m</var><var>c</var><sup>2</sup>، و <var>c</var> سرعة الضوء<sup id="ref-1"><a href="#note-1">[1]</a></sup>.</p>
<p>مساحة الدايرة: π<var>r</var><sup>2</sup>، و <var>r</var> نص القطر.</p>
<hr>
<p id="note-1"><small>[1] حوالي ٣٠٠ ألف كيلومتر في الثانية. <a href="#ref-1">ارجع</a></small></p>
~~~

**القرارات:**

- [[hr]] الأول: الورقة قسم واحد من غير عناوين فرعية، والموضوع اتنقل من كيميا لفيزيا. ده «thematic break» اللي المواصفة بتوصفه. لو كان لكل موضوع [[<h3>]] مكانش فيه لزوم للـ hr: المواصفة بتقول إن العناوين نفسها بتقول إن الموضوع اتغيّر.
- [[hr]] التاني قبل الحواشي: برضه تغيير (من المحتوى لملحوظاته).
- [[<var>m</var><var>c</var><sup>2</sup>]]: كل حرف متغير لوحده، والأُس على [[c]] بس. ده مكتوب كده في المواصفة بالحرف.
- π مش [[var]]: دي ثابت معروف مش متغير.
- الحاشية رايح جاي: [[href="#note-1"]] بينزل، و [[href="#ref-1"]] بيرجّع للمكان اللي كنت فيه.
- المواصفة بتقول إن المعادلات المعقدة مكانها MathML (لغة تانية للرياضة)، وإن [[sub]] و [[sup]] مقبولين للبسيط زي ده.

**الغلطة الشائعة:** [[<sup>]] على «c2» كلها: [[<sup>c2</sup>]]. الأُس هو الـ 2 بس.

~~~text الناتج
hr: 2 (الدور = separator)   sub: 2   sup: 3 (أُسّين ورقم الحاشية)   var: 6
النص الخام لسطر الطاقة: الطاقة والكتلة: E = mc2، و c سرعة الضوء[1].
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اسم ملف طويل مفيهوش مسافات: [[quarterly_financial_report_final_version_2026_approved_by_manager.pdf]]. حطه في فقرة وافتح الصفحة على عرض 360 واكتب في الـ Console [[document.documentElement.scrollWidth]]. وبعدين حط [[<wbr>]] بعد كل [[_]] وقيس تاني. وأخيرًا: [[textContent]] بتاع الفقرة اتغيّر طوله؟`, done: R`من غير [[wbr]]: [[scrollWidth]] طلع 487 على شاشة 360 (الصفحة بتتزق). بعده: 360، والاسم اتكسر عند واحدة من الـ [[_]]. وطول [[textContent]] هو هو (87 حرف) في الحالتين: [[wbr]] مبيضيفش أي حرف للنص.`, sol: R`~~~live 150 200 من غير wbr وبيه
<p>حمّل الملف quarterly_financial_report_final_version_2026_approved_by_manager.pdf من هنا</p>
<p>حمّل الملف quarterly_<wbr>financial_<wbr>report_<wbr>final_<wbr>version_<wbr>2026_<wbr>approved_<wbr>by_<wbr>manager.pdf من هنا</p>
~~~

دوس «موبايل» فوق المعاينة: الفقرة الأولى بتخلي الصفحة تتسحب بالعرض، والتانية لأ.

**ليه الأول بيبوّظ:** المتصفح بيكسر السطر عند المسافات (وعند حاجات زي الشرطة [[-]])، واسم الملف مفيهوش ولا واحدة: الـ [[_]] مش مكان كسر. فالاسم كله «كلمة واحدة» عرضها أكبر من الشاشة.

**[[<wbr>]]** من word break opportunity. المواصفة: «فرصة كسر سطر». يعني بتقول للمتصفح: لو احتجت تكسر، ينفع هنا. ولو السطر مكفّي، مبيحصلش حاجة ومبيبانش.

**والفرق عن [[<br>]]:** [[br]] بيكسر دايمًا. [[wbr]] بيكسر لو لازم بس.

**والفرق عن [[&shy;]]** (soft hyphen): MDN بيقول إن [[wbr]] مبيحطش شرطة عند الكسر، و [[&shy;]] بيحط. واسم ملف مينفعش تتزاد عليه شرطة (القارئ هينسخها)، فالمناسب [[wbr]]. و [[&shy;]] كمان حرف حقيقي بيدخل في النص: نفس الفقرة بيه طولها بقى 95 بدل 87.

**الغلطة الشائعة:** تحط مسافات في اسم الملف عشان يتكسر. اللي هينسخه هينسخ اسم غلط.

~~~text الناتج (عرض 360)
                  عرض الفقرة (scrollWidth)   ارتفاعها     scrollWidth للصفحة
من غير wbr              479                 54            487
بـ wbr                  344                 36            360
طول textContent:  من غير wbr = 87    بـ wbr = 87    بـ &shy; = 95
~~~` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** صفحة عربي ([[dir="rtl"]]) فيها تلات سطور. كل واحد هيتعرض إزاي؟

~~~html
<p>أ: <bdo dir="rtl">ABC</bdo></p>
<p>ب: <bdo dir="ltr">سلام</bdo></p>
<p>ج: <bdi>ABC</bdi></p>
~~~`, done: R`«أ» اتعرضت CBA (الحروف الإنجليزي اتقلبت)، و «ب» حروف «سلام» اترصّت من الشمال لليمين فبقت مقلوبة، و «ج» ABC عادي. وعرفت الفرق: [[bdo]] بيجبر الاتجاه على كل حرف، و [[bdi]] بيعزل الحتة ويسيب حروفها تترتب طبيعي.`, sol: R`~~~live 130 170 التلاتة
<p>أ: <bdo dir="rtl">ABC</bdo></p>
<p>ب: <bdo dir="ltr">سلام</bdo></p>
<p>ج: <bdi>ABC</bdi></p>
~~~

**أ:** الحروف الإنجليزي طبيعتها شمال ليمين، حتى جوه صفحة عربي. [[<bdo dir="rtl">]] لغى الطبيعة دي وأجبرهم يترصّوا يمين لشمال. فالـ A (أول حرف) بقت في أقصى اليمين، وبتقراها بعينك من الشمال CBA.

**ب:** العكس: الحروف العربي أُجبرت تترص شمال ليمين. السين (أول حرف) بقت في أقصى الشمال، والكلمة بقت مقلوبة للي بيقرا عربي.

**ج:** [[bdi]] (من درس «lang و dir») مبيجبرش حاجة. بيعزل الحتة عن اللي حواليها بس، وحروفها بتترتب بطبيعتها: ABC.

**القاعدة:** ٩٩٪ من الوقت انت محتاج [[bdi]] أو [[dir]] (نص اتجاهه مش معروف، رقم تليفون، كود خصم). [[bdo]] للحالة النادرة اللي عايز فيها ترتيب الحروف نفسه يتلغي: مثال تعليمي عن الاتجاهات زي ده، أو نص متخزن بترتيب العرض مش ترتيب القراية.

**الغلطة الشائعة:** تستخدم [[bdo]] عشان «تصلّح» رقم أو كود متلخبط في جملة عربي. هو هيقلب حروفه. اللي بيصلّح اللخبطة العزل ([[bdi]] أو [[<span dir="ltr">]]).

~~~text الناتج (مكان كل حرف على الشاشة، بالبيكسل من الشمال، عرض المعاينة 360)
أ:  A عند x أكبر من B، و B أكبر من C     →  بتتشاف: CBA
ب:  س عند x أصغر من ل، ثم ا، ثم م       →  الحروف من الشمال لليمين
ج:  A أصغر من B أصغر من C               →  بتتشاف: ABC
bdo:  unicode-bidi = isolate-override       bdi:  unicode-bidi = isolate
~~~` },
          ],
          title: "حرف تحت السطر وفوقه، وكسر السطر: sub و sup و br (ومعاهم wbr و hr و ruby و bdo)",
          desc: R`[[<sub>]] حرف تحت السطر (H₂O) و [[<sup>]] حرف فوقه (م²، ورقم الحاشية). [[<br>]] كسر سطر جزء من المحتوى (عنوان، قصيدة). [[<wbr>]] مكان مسموح للمتصفح يكسر عنده لو السطر مكفّاش. [[<hr>]] فاصل معناه إن الموضوع اتغيّر.

ومعاهم عنصرين هتقابلهم قليل: [[<ruby>]] (ومعاه [[<rt>]] و [[<rp>]]) بيكتب النطق فوق الكلمة، و [[<bdo>]] بيجبر اتجاه الحروف.`,
          example: R`<p>المية H<sub>2</sub>O، ومساحة الشقة ١٢٠ م<sup>2</sup>.</p>
<p>مكتبة الحروف<br>١٢ شارع النيل<br>المنصورة</p>
<p>حمّل الملف quarterly_<wbr>financial_<wbr>report_<wbr>2026.pdf من هنا.</p>
<hr>
<p>الشبكة اسمها <ruby>Wi-Fi<rp> (</rp><rt>واي فاي</rt><rp>)</rp></ruby>.</p>
<p>الحروف معكوسة: <bdo dir="rtl">ABC</bdo></p>`,
          try: R`اكتب فقرة من سطرين طوال، وفي نص السطر الأول حط [[م<sup>2</sup>]]. بصّ على المسافة بين السطرين: زي باقي الفقرات؟ وبعدين اكتب عنوان من تلات سطور مرة بـ [[<br>]] ومرة كل سطر في [[<p>]] وقارن الشكل.`,
          flag: "script",
          deep: {
            why: R`فيه كتابة مكان الحرف فيها جزء من المعنى: «م2» و «م²» مش واحد، و «H2O» الكيميائي بيكتبها H₂O. وفيه نص السطور فيه جزء منه: العنوان البريدي تلات سطور مش جملة واحدة. الحاجات دي مش «تنسيق» يتساب للـ CSS، لأنها لو راحت النص بيتقري غلط. وفي الناحية التانية، المتصفح بيكسر السطور لوحده حسب عرض الشاشة، وساعات محتاج مساعدة (اسم ملف طويل) أو منع (الدرس اللي فات: [[&nbsp;]]).`,
            how: R`[[sub]] و [[sup]]: الستايل الافتراضي في المواصفة [[vertical-align: sub]] و [[super]]، و [[font-size: smaller]]. اتقاس في Chrome 157: 13.33px لما الأب 16px. والأدوار [[subscript]] و [[superscript]].

[[br]] و [[wbr]] عناصر فاضية (void): ملهمش قفلة ولا محتوى. [[br]] بيكسر السطر دايمًا، و [[wbr]] بيدّي فرصة كسر.

[[hr]] عنصر block فاضي. اتقاس: [[margin]] فوق وتحت 8px، و [[border]] سمكه 1px بستايل [[inset]] رمادي، وارتفاعه الكلي 2px، وعرضه عرض الأب كله. ودوره [[separator]].

[[ruby]] بيتعرض [[display: ruby]]، و [[rt]] جواه [[display: ruby-text]] وحجمه نص حجم الأب (8px)، و [[rp]] [[display: none]].

[[bdo]]: [[unicode-bidi: isolate-override]] ومعاه الاتجاه اللي في [[dir]].`,
            when: R`[[sub]]: صيغ كيميا، ورقم متغير في سلسلة (x₁).

[[sup]]: أُس، ووحدات مربعة ومكعبة، ورقم حاشية، وترتيب بالإنجليزي (1st).

[[br]]: عنوان بريدي، وقصيدة، وكلمات أغنية، وأي نص تقسيم سطوره من أصله.

[[wbr]]: اسم ملف أو URL أو كلمة طويلة من غير مسافات ممكن تبوّظ عرض الصفحة.

[[hr]]: تغيير مشهد في قصة، أو انتقال لموضوع تاني جوه نفس القسم من غير عنوان جديد.

[[ruby]]: نطق كلمة فوقها. أساسًا للياباني والصيني، وينفع لنطق مصطلح أجنبي.

[[bdo]]: نادر جدًا. لما تكون عايز ترتيب حروف معيّن بالإجبار.`,
            mistakes: R`[[<br><br>]] عشان مسافة بين فقرتين: دول [[<p>]] اتنين. MDN بيقول إن ده مشكلة لقارئ الشاشة كمان: ممكن يعلن عن العنصر ومفيش محتوى.

[[br]] بين حقول فورم أو لينكات عشان ينزلوا تحت بعض: المواصفة كاتبة المثالين دول كاستخدام غلط.

[[sup]] أو [[sub]] للشكل (اسم شركة، كلمة صغيرة مرفوعة): CSS.

[[sup]] بيعلّي السطر: السطر اللي فيه [[sup]] بيبقى أطول شوية من اللي حواليه (اتقاس 22.3px بدل 18). بيتصلّح بالـ CSS.

[[hr]] للزينة أو بين كل فقرتين: MDN بيقول لو عايز خط وبس، ارسمه بـ border في الـ CSS.

[[hr]] بين [[<section>]] و [[<section>]]: المواصفة بتقول ملوش لزوم، العناوين بتقول إن الموضوع اتغيّر.

[[bdo]] من غير [[dir]]: المواصفة بتقول إن [[dir]] إجباري عليه، و [[auto]] ممنوعة.

[[bdo]] بدل [[bdi]] لعزل نص: هيقلب الحروف.

[[<ruby>]] من غير [[<rp>]]: هيشتغل في المتصفحات الحالية، بس أي برنامج بياخد النص الخام هيلزّق النطق في الكلمة.`
          },
          teach: R`## الفكرة في سطرين

تلات مجموعات: حروف بتطلع وتنزل عن السطر ([[sub]] و [[sup]])، وعناصر بتتحكم في كسر السطر والفصل ([[br]] و [[wbr]] و [[hr]])، وعنصرين نادرين للنطق والاتجاه ([[ruby]] و [[bdo]]). القياسات من Chrome 157.

---

## ١. [[<sub>]] و [[<sup>]]: تحت السطر وفوقه

[[sub]] من subscript (تحت)، و [[sup]] من superscript (فوق).

~~~live 70 80 sub و sup
<p>المية H<sub>2</sub>O، ومساحة الشقة ١٢٠ م<sup>2</sup>، و <var>س</var><sup>3</sup> يعني س تكعيب.</p>
~~~

~~~text القياس
sub:  vertical-align = sub     font-size = 13.3333px (الفقرة 16px)   الدور = subscript
sup:  vertical-align = super   font-size = 13.3333px                 الدور = superscript
النص الخام (textContent):  المية H2O، ومساحة الشقة ١٢٠ م2، و س3 يعني س تكعيب.
~~~

- [[vertical-align]] خاصية CSS بتحدد العنصر واقف فين بالنسبة للسطر: [[sub]] نازل و [[super]] طالع.
- النص الخام فيه الرقم العادي. فالبحث في الصفحة عن «H2O» بيلاقيها.

### إمتى؟

المواصفة: العنصرين دول لكتابة **ليها معنى محدد**، مش للشكل. والقاعدة اللي كاتباها: استخدمهم بس لو غيابهم يغيّر معنى المحتوى.

| صح | غلط |
|---|---|
| H₂O، وأُس، و م²، ورقم حاشية | كلمة صغيرة مرفوعة في لوجو |
| ترتيب بالإنجليزي (4th)، واختصارات فرنساوي (Mlle) | أي حاجة عايزها «أصغر شوية وفوق» |

### [[sup]] بيعلّي السطر

~~~live 130 150 السطر اللي فيه sup أطول
<p style="width: 150px">كلام كلام كلام كلام كلام كلام كلام كلام</p>
<p style="width: 150px">كلام كلام م<sup>2</sup> كلام كلام كلام كلام كلام</p>
~~~

[[style="width: 150px"]] سطر CSS بيضيّق الفقرة عشان تتكسر على سطرين. قست فقرتين زي دول بعرض 120px:

~~~text القياس
من غير sup:  ارتفاع الفقرة = 36px      (سطرين × 18)
بـ sup:      ارتفاع الفقرة = 40.3px    (السطر اللي فيه sup بقى 22.3)
~~~

الحرف المرفوع محتاج مكان فوق، فالسطر بتاعه بيطول والمسافات بين السطور مبتبقاش متساوية. ده بيتصلّح بالـ CSS (خاصية [[line-height]]). دلوقتي كفاية تعرف إنه طبيعي.

---

## ٢. [[<br>]]: كسر سطر من المحتوى

[[br]] من break. المواصفة: [[br]] بيمثّل **كسر سطر**، ولازم يتستخدم بس للكسر اللي هو **جزء من المحتوى فعلًا**، زي القصايد والعناوين.

~~~live 100 110 br في عنوان
<p>مكتبة الحروف<br>١٢ شارع النيل<br>المنصورة</p>
~~~

فقرة واحدة على تلات سطور. العنوان البريدي بيتكتب كده على أي ظرف، فالكسر جزء منه.

[[br]] عنصر فاضي (void): ملوش قفلة. [[<br>]] وبس. (والدرس الأول شرح إن [[<br/>]] مقبولة و [[</br>]] بتتحوّل لـ br تاني.)

### الغلط: [[br]] للمسافات

~~~live 100 170 غلط: فقرتين معمولين بـ br
<p>بدأنا سنة ٢٠١٠ في طنطا.<br><br>دلوقتي عندنا ٨ فروع.</p>
~~~

~~~live 90 150 صح: فقرتين
<p>بدأنا سنة ٢٠١٠ في طنطا.</p>
<p>دلوقتي عندنا ٨ فروع.</p>
~~~

الشكل قريب، والشجرة مختلفة:

| | الغلط | الصح |
|---|---|---|
| عدد الفقرات ([[paragraph]]) | 1 | 2 |
| عدد [[br]] | 2 | 0 |
| المسافة بين الجملتين | سطر فاضي كامل (18px) | الـ margin بتاع الفقرات (16px)، وبيتغيّر بالـ CSS |

قارئ الشاشة بيتنقل فقرة فقرة، وفي الغلط هيلاقي فقرة واحدة. والمواصفة كاتبة حالتين تانيين كاستخدام غلط: [[br]] بين لينكات عشان ينزلوا تحت بعض، و [[br]] بين حقول فورم.

---

## ٣. [[<wbr>]]: فرصة كسر

[[wbr]] من word break opportunity. المواصفة: [[wbr]] بيمثّل **line break opportunity**: مكان المتصفح **مسموح له** يكسر السطر عنده لو احتاج.

المتصفح بيكسر عند المسافات. الكلمة الطويلة اللي مفيهاش مسافات (اسم ملف، أو URL) بتفضل قطعة واحدة ولو أعرض من الشاشة:

~~~live 150 170 دوس «موبايل»: الأولى بتزق الصفحة
<p>حمّل الملف quarterly_financial_report_final_version_2026_approved_by_manager.pdf من هنا</p>
<p>حمّل الملف quarterly_<wbr>financial_<wbr>report_<wbr>final_<wbr>version_<wbr>2026_<wbr>approved_<wbr>by_<wbr>manager.pdf من هنا</p>
~~~

~~~text القياس (عرض 360)
من غير wbr:  عرض الفقرة = 479    scrollWidth للصفحة = 487   (scroll أفقي)
بـ wbr:      عرض الفقرة = 344    scrollWidth للصفحة = 360
~~~

على شاشة عريضة الفقرتين شكلهم واحد: [[wbr]] مبيبانش ومبيعملش حاجة غير لما السطر يضيق. وطول النص الخام واحد في الاتنين (87 حرف): العنصر مبيضيفش حرف.

| | [[<br>]] | [[<wbr>]] | [[&nbsp;]] |
|---|---|---|---|
| بيعمل إيه | بيكسر السطر دايمًا | بيسمح بالكسر لو لازم | بيمنع الكسر |

و MDN بيقول إن [[wbr]] مبيحطش شرطة عند الكسر. لو عايز شرطة تظهر عند الكسر بس، فيه [[&shy;]] (soft hyphen).

---

## ٤. [[<hr>]]: الموضوع اتغيّر

[[hr]] كان اسمه horizontal rule (خط أفقي). المواصفة الحالية عرّفته بالمعنى: **thematic break** على مستوى الفقرات. مثالينها: تغيير المشهد في قصة، والانتقال لموضوع تاني جوه قسم في كتاب.

~~~live 110 190 hr بين مشهدين
<p>قفلت نور اللابتوب ونامت وهي لسه بتفكر في الباج.</p>
<hr>
<p>الصبح، أول ما فتحت عينيها، عرفت الغلطة فين.</p>
~~~

~~~text القياس
display = block   margin فوق وتحت = 8px   border = 1px inset rgb(128, 128, 128)
الارتفاع الكلي = 2px   العرض = عرض الأب كله   الدور = separator
~~~

[[hr]] عنصر فاضي زي [[br]]: ملوش قفلة. وبياخد سطر لوحده، فبيتحط **بين** الفقرات مش جواها.

تلات حاجات من المواصفة و MDN:

- **مش للزينة.** لو عايز خط وبس، MDN بيقول ارسمه بـ border في الـ CSS.
- **مش بين الأقسام.** بين [[<section>]] و [[<section>]] ملوش لزوم: كل قسم ليه عنوان، والعنوان بيقول إن الموضوع اتغيّر.
- شكله (اللون والسمك) بيتغيّر بالـ CSS زي أي عنصر. المعنى ثابت.

---

## ٥. [[<ruby>]] و [[<rt>]] و [[<rp>]]: النطق فوق الكلمة

المواصفة: [[ruby]] بيخليك تحط **ruby annotation** على نص: كلام قصير بيتعرض جنب النص الأساسي، وأشهر استخدام ليه في الياباني والصيني كدليل نطق.

~~~live 60 110 ruby
<p>العاصمة <ruby>東京<rp>(</rp><rt>طوكيو</rt><rp>)</rp></ruby>، والشبكة اسمها <ruby>Wi-Fi<rp> (</rp><rt>واي فاي</rt><rp>)</rp></ruby>.</p>
~~~

النطق صغير فوق الكلمة.

### التلات عناصر

- [[<ruby>]]: الحاوية. جواها النص الأساسي على طول.
- [[<rt>]] (من ruby text): النص اللي بيتعرض فوق. المواصفة: لازم يبقى ابن مباشر لـ [[ruby]].
- [[<rp>]] (من ruby parenthesis): أقواس احتياطية. المتصفح اللي بيدعم ruby **مبيعرضهاش**. المتصفح أو البرنامج اللي مبيدعمش هيعرض النص ورا بعض، فالأقواس بتخليه «東京(طوكيو)» بدل «東京طوكيو».

~~~text القياس
ruby: display = ruby
rt:   display = ruby-text   font-size = 8px (نص الـ 16)
rp:   display = none
textContent = 東京(طوكيو)       (النص الخام فيه الأقواس)
innerText   = 東京طوكيو         (المعروض مفيهوش)
~~~

آخر سطرين بيورّوا فايدة [[rp]]: أي حاجة بتاخد النص الخام (نسخ من برنامج، أو فهرس بحث) هتاخده بالأقواس ومفهوم.

في صفحة عربي هتحتاجه قليل: نطق مصطلح أجنبي، أو موقع بيعلّم لغة. بس لازم تعرف شكله لما تقابله.

---

## ٦. [[<bdo dir="...">]]: إجبار الاتجاه

درس «lang و dir» شرح إن المتصفح بيرتّب الحروف العربي والإنجليزي جنب بعض بخوارزمية (الـ Bidi)، وإن [[<bdi>]] بيعزل حتة نص عشان متلخبطش اللي حواليها. [[bdo]] من bidirectional **override**: المواصفة بتقول إنه بيخليك **تلغي** الخوارزمية وتجبر اتجاه.

~~~live 90 110 bdo
<p>العادي: ABC</p>
<p>بـ bdo: <bdo dir="rtl">ABC</bdo></p>
~~~

السطر التاني بيتشاف CBA. الحروف هي هي بنفس ترتيبها في الملف ([[textContent]] لسه ABC)، بس اترصّت على الشاشة من اليمين للشمال.

~~~text القياس
bdo dir="rtl":  unicode-bidi = isolate-override   direction = rtl
مكان الحروف (x من الشمال):  A أبعد حرف يمين، وبعده B، وبعده C
~~~

### [[dir]] إجباري

المواصفة: لازم تكتب [[dir]] على [[bdo]]، بـ [[ltr]] أو [[rtl]]. والقيمة [[auto]] ممنوعة.

### [[bdo]] ولا [[bdi]] ولا [[dir]]؟

| | بيعمل إيه | مثال |
|---|---|---|
| [[<span dir="ltr">]] | بيقول اتجاه الحتة دي، والحروف جواها بتترتب طبيعي | رقم تليفون في جملة عربي |
| [[<bdi>]] | بيعزل حتة اتجاهها مش معروف، والحروف بتترتب طبيعي | اسم مستخدم، كود خصم |
| [[<bdo dir="rtl">]] | بيلغي الترتيب الطبيعي ويجبر كل حرف | نادر: مثال تعليمي، أو نص متخزن بترتيب العرض |

لو بتصلّح لخبطة في جملة فيها عربي وإنجليزي، الحل عمره ما [[bdo]].

---

## الخلاصة

| العنصر | معناه | الشكل الافتراضي |
|---|---|---|
| [[<sub>]] | حرف تحت السطر ليه معنى (H₂O) | أصغر ونازل |
| [[<sup>]] | حرف فوق السطر ليه معنى (م²، حاشية) | أصغر وطالع |
| [[<br>]] | كسر سطر من المحتوى (عنوان، قصيدة) | سطر جديد |
| [[<wbr>]] | مسموح تكسر هنا لو لازم | مبيبانش |
| [[<hr>]] | الموضوع اتغيّر | خط رمادي بعرض الصفحة |
| [[<ruby>]] و [[<rt>]] و [[<rp>]] | نطق فوق الكلمة، وأقواس احتياطية | نص صغير فوق |
| [[<bdo dir="rtl">]] | إجبار اتجاه الحروف | الحروف بتتقلب |`,
          lines: [
            R`[[sub]] للرقم اللي تحت في الصيغة الكيميائية، و [[sup]] للـ 2 بتاعة المتر المربع. الاتنين بيصغروا لـ 13.33px.`,
            R`عنوان بريدي في فقرة واحدة، وكل [[<br>]] بينزّل اللي بعده سطر. الكسر هنا جزء من العنوان نفسه.`,
            R`[[<wbr>]] بعد كل [[_]] في اسم الملف: لو الشاشة ضيقة المتصفح يكسر عند واحدة منهم بدل ما الصفحة تتزق.`,
            R`[[hr]] فاصل معناه إن اللي جاي موضوع تاني. عنصر فاضي ملوش قفلة، ودوره [[separator]].`,
            R`[[ruby]] حوالين الكلمة، و [[rt]] النطق اللي بيتعرض فوقها، و [[rp]] أقواس بتظهر بس في برنامج مبيدعمش ruby.`,
            R`[[bdo]] مع [[dir="rtl"]] بيجبر الحروف الإنجليزي تترص من اليمين، فبتتشاف CBA.`
          ],
          sol: R`**المسافة بين السطرين:** لأ، مش زي الباقي. السطر اللي فيه [[sup]] أطول شوية: الحرف المرفوع محتاج مكان فوق، فالمتصفح بيعلّي السطر كله. في القياس السطر بقى 22.3px بدل 18.

**العنوان بـ [[br]] وبـ [[p]]:** بالـ [[br]] التلات سطور لازقين في بعض (فقرة واحدة، ارتفاعها 54px). وبالـ [[p]] بين كل سطر والتاني مسافة 16px (الـ margin بتاع الفقرة)، فالعنوان بيبان كإنه تلات حاجات مش حاجة واحدة. العنوان حاجة واحدة، فالصح [[br]].

~~~text الناتج (Chrome 157)
فقرة سطرين من غير sup = 36px      بـ sup = 40.3px
العنوان بـ br:  1 فقرة ، ارتفاعها 54px
العنوان بـ p:   3 فقرات ، بين كل اتنين 16px
~~~`,
          ref: [
            { t: "WHATWG: the sub and sup elements", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-sub-and-sup-elements" },
            { t: "WHATWG: the br element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-br-element" },
            { t: "WHATWG: the wbr element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-wbr-element" },
            { t: "WHATWG: the hr element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-hr-element" },
            { t: "WHATWG: the ruby element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-ruby-element" },
            { t: "WHATWG: the bdo element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-bdo-element" },
            { t: "MDN: <sub>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sub" },
            { t: "MDN: <sup>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sup" },
            { t: "MDN: <br>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/br" },
            { t: "MDN: <wbr>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/wbr" },
            { t: "MDN: <hr>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hr" },
            { t: "MDN: <ruby>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ruby" },
            { t: "MDN: <bdo>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdo" },
          ],
          pre: ["css/code و pre و kbd", { to: "css/lang و dir", why: R`[[<bdo>]] مبني على الـ Bidi و [[<bdi>]] المشروحين هناك` }]
        },
      ]
    }
]);
