// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "Tailwind CSS v4",
      pre: [
        { to: "css/cascade", why: R`Tailwind بيحط الـ CSS بتاعه في @layer` },
        { to: "css/media queries", why: R`sm: و md: هما media queries` },
        { to: "css/CSS variables", why: R`@theme بيعمل CSS variables` },
      ],
      l: 2,
      n: "Tailwind بيقرا الكلاسات من ملفاتك ويطلّع CSS للي استخدمته بس، والتوكنز والإعداد كلهم في ملف CSS",
      projects: [
        { lvl: "صغير",
          dir: "tw-badges",
          t: R`زراير و badges بالتوكنز`,
          site: 1,
          pic: "tw-badges",
          what: R`شاشة «رصيف ٧» (ميناء متخيل) بتعرض كل حاوية بلون حالتها. الصفحة جاهزة، بس من غير ألوان الحالات: الحاويات في الرسمة رمادي، والشارات كلام سادة. عليك:
• في [[src/in.css]]: لون [[neutral]]، ولون [[brand]] والتلات حالات [[ok]] و [[warn]] و [[danger]]، وكل واحد من الأربعة معاه [[-soft]] (خلفية فاتحة) و [[-ink]] (كلام غامق).
• في [[index.html]]: كلاسات ٥ شارات مليانة فوق الجدول، و ٦ شارات فاتحة جواه، و ٤ زراير.
من درس [[@theme]].`,
          tree: R`tw-badges/ | فولدر الموقع
  index.html | الشاشة. جاهزة، وانت بتزوّد كلاسات الشارات والزراير
  src/ | المصدر: اللي بنكتبه بإيدنا
    in.css | سطر Tailwind وتوكنز الألوان. انت بتكمّله | كل ألوان الموقع في مكان واحد
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | الصور
    logo.svg | لوجو الرصيف`,
          ready: R`الفولدر فيه الشاشة و [[src/in.css]] ناقص ألوان الحالات. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رصيف ٧: الحاويات النهارده</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-neutral-ink">
<header class="bg-neutral-ink text-white">
  <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
    <img src="images/logo.svg" alt="" width="64" height="64" class="size-9">
    <p class="text-xl font-black">رصيف ٧</p>
    <p class="ms-auto text-sm">الوردية الصباحية، من ٦ لـ ٢</p>
  </div>
</header>

<main>
  <section class="bg-sky">
    <div class="mx-auto grid max-w-6xl items-end gap-x-8 px-4 md:grid-cols-5">
      <div class="py-8 md:col-span-2 md:py-14">
        <h1 class="text-4xl/tight font-black md:text-6xl/tight">كل حاوية بلون حالتها</h1>
        <p class="mt-3 max-w-sm text-lg">بص على الرصّة تعرف اللي واقف واللي ماشي، من غير ما تفتح ولا ورقة.</p>
      </div>
      <div class="md:col-span-3">
        <svg viewBox="0 0 760 400" class="block w-full" role="img" aria-label="ونش بيرفع حاوية فوق رصّة حاويات، كل واحدة بلون حالتها">
          <path d="M0 330h760v70H0z" class="fill-sea"/><path d="M0 322h760v14H0z" class="fill-neutral-ink"/>
          <path d="M470 322V60M600 322V60M470 190h130M470 322l130-132M600 322L470 190" class="fill-none stroke-crane" stroke-width="12"/><path d="M180 60h560M470 20v40M180 60L470 20M740 60L470 20" class="fill-none stroke-crane" stroke-width="9"/><path d="M620 40h70v44h-70z" class="fill-neutral-ink"/>
          <path d="M262 60v72M338 60v72" class="fill-none stroke-neutral-ink" stroke-width="3"/><path d="M240 52h120v14H240z" class="fill-neutral-ink"/><g transform="translate(225 132)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(20 256)"><rect width="150" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(174 256)"><rect width="150" height="66" fill="gray" class="fill-neutral"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(328 256)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(20 190)"><rect width="150" height="66" fill="gray" class="fill-danger"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(482 256)"><rect width="106" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h106v5H0zM0 61h106v5H0z" opacity=".25"/></g><g transform="translate(606 256)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(606 190)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <path d="M40 352h90m40 18h120m60-22h70m60 26h130m30-24h80" class="fill-none stroke-page" stroke-width="5"/>
        </svg>
      </div>
    </div>
  </section>

  <div class="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-3">
    <section aria-labelledby="yard" class="rounded-xl bg-surface p-5 lg:col-span-2">
      <h2 id="yard" class="text-2xl font-black">على الرصيف دلوقتي</h2>
      <!-- the solid badges: a count for every status -->
      <ul class="mt-3 flex flex-wrap gap-2">
        <li>اتسلّمت ١٨</li>
        <li>في البحر ٧</li>
        <li>متأخرة ٢</li>
        <li>مستنية ورق ٤</li>
        <li>جديدة ٥</li>
      </ul>
      <table class="mt-4 w-full text-start">
        <thead class="text-sm"><tr class="border-b-2 border-neutral-ink"><th scope="col" class="py-2 text-start">الحاوية</th><th scope="col" class="text-start">فيها إيه</th><th scope="col" class="hidden text-start sm:table-cell">الوزن</th><th scope="col" class="text-start">الحالة</th></tr></thead>
        <!-- the soft badges: one in every row -->
        <tbody class="divide-y divide-neutral-soft">
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٧</td><td>قهوة خضرا</td><td class="hidden sm:table-cell">٢١٫٤ طن</td><td><span>في البحر</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٦</td><td>بلاط</td><td class="hidden sm:table-cell">٢٦ طن</td><td><span>اتسلّمت</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٥</td><td>قطن خام</td><td class="hidden sm:table-cell">١٤٫٢ طن</td><td><span>متأخرة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٤</td><td>موتورات مية</td><td class="hidden sm:table-cell">٩٫٨ طن</td><td><span>مستنية ورق</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٣</td><td>تمر معلّب</td><td class="hidden sm:table-cell">١٨ طن</td><td><span>جديدة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٢</td><td>زجاج</td><td class="hidden sm:table-cell">٢٢٫٥ طن</td><td><span>اتسلّمت</span></td></tr>
        </tbody>
      </table>
    </section>

    <div class="space-y-6">
    <section aria-labelledby="one" class="rounded-xl bg-surface p-5">
      <h2 id="one" class="text-2xl font-black">ح-٤٠٢٣</h2>
      <p class="mt-1">تمر معلّب، ١٨ طن. وصلت الفجر ولسه محدش استلمها.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        <button type="button">ارفعها دلوقتي</button>
        <button type="button">أكّد الاستلام</button>
        <button type="button">وقّف الشحنة</button>
        <button type="button">اطبع الورق</button>
      </div>
    </section>

    <section aria-labelledby="wind" class="rounded-xl bg-neutral-ink p-5 text-white">
      <h2 id="wind" class="text-2xl font-black">الريح ١٨ عقدة</h2>
      <p class="mt-1">الونش شغال عادي. بيقف لوحده لو عدّت ٣٥.</p>
    </section>
    </div>
  </div>
</main>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

/* every colour the page uses, by meaning. bg-brand, text-ok-ink, fill-danger… come from these names */
@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #cfd6d8;
  --color-sky: #f4c430;
  --color-crane: #e0a800;
  --color-sea: #3c5a63;
  --color-surface: #ffffff;
  --color-neutral-ink: #14202b;
  --color-neutral-soft: #e6eaec;

  /* هنا: neutral، و brand، و ok، و warn، و danger. ولكل واحد من الأربعة الأخيرة -soft و -ink */
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#f4c430"/>
<rect x="10" y="34" width="20" height="16" fill="#14202b"/>
<rect x="34" y="34" width="20" height="16" fill="#14202b"/>
<rect x="22" y="15" width="20" height="16" fill="#14202b"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-badges.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-badges]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر.** من الترمنال:

~~~powershell
cd tw-badges
code .
~~~

~~~bash
cd tw-badges
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: هتلاقي الشاشة مترتبة والحاويات كلها رمادي.

**٤. ابدأ بـ [[--color-ok]] لوحده.** اكتب السطر في [[@theme]] واحفظ وبص على الرسمة: الحاويات اللي اتسلّمت هتخضرّ من غير ما تلمس الـ HTML، لأن عليها [[fill-ok]] من الأول.

**٥. كمّل الألوان، وبعدها الشارات، والزراير في الآخر.**

**٦. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`في [[index.html]] مفيش ولا [[#hex]] ولا [[[...]]]. ولو غيّرت [[--color-ok]] بس، حاويتين وشارة وزرار بيتغيّروا مع بعض. والكلام على كل شارة وزرار مقري: التباين مش أقل من 4.5 (درس [[contrast ratio]]). وبالـ Tab بتبان حلقة حوالين الزرار.`,
          sol: R`~~~css src/in.css
@import "tailwindcss";

/* every colour the page uses, by meaning. bg-brand, text-ok-ink, fill-danger… come from these names */
@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #cfd6d8;
  --color-sky: #f4c430;
  --color-crane: #e0a800;
  --color-sea: #3c5a63;
  --color-surface: #ffffff;
  --color-neutral-ink: #14202b;
  --color-neutral-soft: #e6eaec;

  --color-neutral: #55636d;

  --color-brand: #0b5cad;
  --color-brand-soft: #d9e9f9;
  --color-brand-ink: #083c72;

  --color-ok: #1c7a3e;
  --color-ok-soft: #d6f0de;
  --color-ok-ink: #0f4a25;

  --color-warn: #a84300;
  --color-warn-soft: #ffe3cc;
  --color-warn-ink: #6b2b00;

  --color-danger: #b3122e;
  --color-danger-soft: #fbd9df;
  --color-danger-ink: #6f0a1c;
}
~~~

~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رصيف ٧: الحاويات النهارده</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-neutral-ink">
<header class="bg-neutral-ink text-white">
  <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
    <img src="images/logo.svg" alt="" width="64" height="64" class="size-9">
    <p class="text-xl font-black">رصيف ٧</p>
    <p class="ms-auto text-sm">الوردية الصباحية، من ٦ لـ ٢</p>
  </div>
</header>

<main>
  <section class="bg-sky">
    <div class="mx-auto grid max-w-6xl items-end gap-x-8 px-4 md:grid-cols-5">
      <div class="py-8 md:col-span-2 md:py-14">
        <h1 class="text-4xl/tight font-black md:text-6xl/tight">كل حاوية بلون حالتها</h1>
        <p class="mt-3 max-w-sm text-lg">بص على الرصّة تعرف اللي واقف واللي ماشي، من غير ما تفتح ولا ورقة.</p>
      </div>
      <div class="md:col-span-3">
        <svg viewBox="0 0 760 400" class="block w-full" role="img" aria-label="ونش بيرفع حاوية فوق رصّة حاويات، كل واحدة بلون حالتها">
          <path d="M0 330h760v70H0z" class="fill-sea"/><path d="M0 322h760v14H0z" class="fill-neutral-ink"/>
          <path d="M470 322V60M600 322V60M470 190h130M470 322l130-132M600 322L470 190" class="fill-none stroke-crane" stroke-width="12"/><path d="M180 60h560M470 20v40M180 60L470 20M740 60L470 20" class="fill-none stroke-crane" stroke-width="9"/><path d="M620 40h70v44h-70z" class="fill-neutral-ink"/>
          <path d="M262 60v72M338 60v72" class="fill-none stroke-neutral-ink" stroke-width="3"/><path d="M240 52h120v14H240z" class="fill-neutral-ink"/><g transform="translate(225 132)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(20 256)"><rect width="150" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(174 256)"><rect width="150" height="66" fill="gray" class="fill-neutral"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(328 256)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(20 190)"><rect width="150" height="66" fill="gray" class="fill-danger"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(482 256)"><rect width="106" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h106v5H0zM0 61h106v5H0z" opacity=".25"/></g><g transform="translate(606 256)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(606 190)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <path d="M40 352h90m40 18h120m60-22h70m60 26h130m30-24h80" class="fill-none stroke-page" stroke-width="5"/>
        </svg>
      </div>
    </div>
  </section>

  <div class="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-3">
    <section aria-labelledby="yard" class="rounded-xl bg-surface p-5 lg:col-span-2">
      <h2 id="yard" class="text-2xl font-black">على الرصيف دلوقتي</h2>
      <!-- the solid badges: a count for every status -->
      <ul class="mt-3 flex flex-wrap gap-2">
        <li class="rounded-full bg-ok px-3 py-1 text-sm font-bold text-white">اتسلّمت ١٨</li>
        <li class="rounded-full bg-warn px-3 py-1 text-sm font-bold text-white">في البحر ٧</li>
        <li class="rounded-full bg-danger px-3 py-1 text-sm font-bold text-white">متأخرة ٢</li>
        <li class="rounded-full bg-neutral px-3 py-1 text-sm font-bold text-white">مستنية ورق ٤</li>
        <li class="rounded-full bg-brand px-3 py-1 text-sm font-bold text-white">جديدة ٥</li>
      </ul>
      <table class="mt-4 w-full text-start">
        <thead class="text-sm"><tr class="border-b-2 border-neutral-ink"><th scope="col" class="py-2 text-start">الحاوية</th><th scope="col" class="text-start">فيها إيه</th><th scope="col" class="hidden text-start sm:table-cell">الوزن</th><th scope="col" class="text-start">الحالة</th></tr></thead>
        <!-- the soft badges: one in every row -->
        <tbody class="divide-y divide-neutral-soft">
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٧</td><td>قهوة خضرا</td><td class="hidden sm:table-cell">٢١٫٤ طن</td><td><span class="rounded-full bg-warn-soft px-3 py-0.5 text-sm font-bold text-warn-ink">في البحر</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٦</td><td>بلاط</td><td class="hidden sm:table-cell">٢٦ طن</td><td><span class="rounded-full bg-ok-soft px-3 py-0.5 text-sm font-bold text-ok-ink">اتسلّمت</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٥</td><td>قطن خام</td><td class="hidden sm:table-cell">١٤٫٢ طن</td><td><span class="rounded-full bg-danger-soft px-3 py-0.5 text-sm font-bold text-danger-ink">متأخرة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٤</td><td>موتورات مية</td><td class="hidden sm:table-cell">٩٫٨ طن</td><td><span class="rounded-full bg-neutral-soft px-3 py-0.5 text-sm font-bold text-neutral-ink">مستنية ورق</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٣</td><td>تمر معلّب</td><td class="hidden sm:table-cell">١٨ طن</td><td><span class="rounded-full bg-brand-soft px-3 py-0.5 text-sm font-bold text-brand-ink">جديدة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٢</td><td>زجاج</td><td class="hidden sm:table-cell">٢٢٫٥ طن</td><td><span class="rounded-full bg-ok-soft px-3 py-0.5 text-sm font-bold text-ok-ink">اتسلّمت</span></td></tr>
        </tbody>
      </table>
    </section>

    <div class="space-y-6">
    <section aria-labelledby="one" class="rounded-xl bg-surface p-5">
      <h2 id="one" class="text-2xl font-black">ح-٤٠٢٣</h2>
      <p class="mt-1">تمر معلّب، ١٨ طن. وصلت الفجر ولسه محدش استلمها.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        <button type="button" class="rounded-lg bg-brand px-5 py-2 font-bold text-white hover:bg-brand-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">ارفعها دلوقتي</button>
        <button type="button" class="rounded-lg bg-ok px-5 py-2 font-bold text-white hover:bg-ok-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">أكّد الاستلام</button>
        <button type="button" class="rounded-lg bg-danger px-5 py-2 font-bold text-white hover:bg-danger-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">وقّف الشحنة</button>
        <button type="button" class="rounded-lg border-2 border-neutral px-5 py-2 font-bold text-neutral-ink hover:bg-neutral-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">اطبع الورق</button>
      </div>
    </section>

    <section aria-labelledby="wind" class="rounded-xl bg-neutral-ink p-5 text-white">
      <h2 id="wind" class="text-2xl font-black">الريح ١٨ عقدة</h2>
      <p class="mt-1">الونش شغال عادي. بيقف لوحده لو عدّت ٣٥.</p>
    </section>
    </div>
  </div>
</main>
</body>
</html>
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (11,266 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--container-sm:24rem;--container-6xl:72rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-4xl:2.25rem;--text-6xl:3.75rem;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--radius-lg:.5rem;--radius-xl:.75rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-page:#cfd6d8;--color-sky:#f4c430;--color-crane:#e0a800;--color-sea:#3c5a63;--color-surface:#fff;--color-neutral-ink:#14202b;--color-neutral-soft:#e6eaec;--color-neutral:#55636d;--color-brand:#0b5cad;--color-brand-soft:#d9e9f9;--color-brand-ink:#083c72;--color-ok:#1c7a3e;--color-ok-soft:#d6f0de;--color-ok-ink:#0f4a25;--color-warn:#a84300;--color-warn-soft:#ffe3cc;--color-warn-ink:#6b2b00;--color-danger:#b3122e;--color-danger-soft:#fbd9df;--color-danger-ink:#6f0a1c}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mx-auto{margin-inline:auto}.ms-auto{margin-inline-start:auto}.mt-1{margin-top:var(--spacing)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.max-w-sm{max-width:var(--container-sm)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-6>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-8{column-gap:calc(var(--spacing) * 8)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-neutral-soft>:not(:last-child)){border-color:var(--color-neutral-soft)}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-xl{border-radius:var(--radius-xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-neutral{border-color:var(--color-neutral)}.border-neutral-ink{border-color:var(--color-neutral-ink)}.bg-brand{background-color:var(--color-brand)}.bg-brand-soft{background-color:var(--color-brand-soft)}.bg-danger{background-color:var(--color-danger)}.bg-danger-soft{background-color:var(--color-danger-soft)}.bg-neutral{background-color:var(--color-neutral)}.bg-neutral-ink{background-color:var(--color-neutral-ink)}.bg-neutral-soft{background-color:var(--color-neutral-soft)}.bg-ok{background-color:var(--color-ok)}.bg-ok-soft{background-color:var(--color-ok-soft)}.bg-page{background-color:var(--color-page)}.bg-sky{background-color:var(--color-sky)}.bg-surface{background-color:var(--color-surface)}.bg-warn{background-color:var(--color-warn)}.bg-warn-soft{background-color:var(--color-warn-soft)}.fill-brand{fill:var(--color-brand)}.fill-danger{fill:var(--color-danger)}.fill-neutral{fill:var(--color-neutral)}.fill-neutral-ink{fill:var(--color-neutral-ink)}.fill-none{fill:none}.fill-ok{fill:var(--color-ok)}.fill-sea{fill:var(--color-sea)}.fill-warn{fill:var(--color-warn)}.stroke-crane{stroke:var(--color-crane)}.stroke-neutral-ink{stroke:var(--color-neutral-ink)}.stroke-page{stroke:var(--color-page)}.p-5{padding:calc(var(--spacing) * 5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-8{padding-block:calc(var(--spacing) * 8)}.text-start{text-align:start}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-4xl\/tight{font-size:var(--text-4xl);line-height:var(--leading-tight)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-brand-ink{color:var(--color-brand-ink)}.text-danger-ink{color:var(--color-danger-ink)}.text-neutral-ink{color:var(--color-neutral-ink)}.text-ok-ink{color:var(--color-ok-ink)}.text-warn-ink{color:var(--color-warn-ink)}.text-white{color:var(--color-white)}@media (hover:hover){.hover\:bg-brand-ink:hover{background-color:var(--color-brand-ink)}.hover\:bg-danger-ink:hover{background-color:var(--color-danger-ink)}.hover\:bg-neutral-soft:hover{background-color:var(--color-neutral-soft)}.hover\:bg-ok-ink:hover{background-color:var(--color-ok-ink)}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-neutral-ink:focus-visible{outline-color:var(--color-neutral-ink)}@media (min-width:40rem){.sm\:table-cell{display:table-cell}}@media (min-width:48rem){.md\:col-span-2{grid-column:span 2/span 2}.md\:col-span-3{grid-column:span 3/span 3}.md\:grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.md\:py-14{padding-block:calc(var(--spacing) * 14)}.md\:text-6xl\/tight{font-size:var(--text-6xl);line-height:var(--leading-tight)}}@media (min-width:64rem){.lg\:col-span-2{grid-column:span 2/span 2}.lg\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
~~~

**هتشوف إيه:** ونش أصفر بيرفع حاوية برتقاني فوق رصّة ملوّنة. وتحته ٥ شارات مليانة بعدد كل حالة، وجدول في آخر كل سطر شارة فاتحة، و ٤ زراير.

**[[@theme]] بيعمل كلاسات:** أي متغير اسمه [[--color-...]] بيبقى لون Tailwind يعرفه. سطر [[--color-ok-soft]] واحد بيفتحلك [[bg-ok-soft]] و [[text-ok-soft]] و [[border-ok-soft]] و [[fill-ok-soft]]. ولو فتحت [[out.css]] هتلاقي:

~~~css
.bg-ok-soft{background-color:var(--color-ok-soft)}
~~~

الكلاس بيشاور على المتغير، ومش واخد نسخة من اللون. عشان كده لما القيمة تتغير كل اللي بيستعملها بيتغير:

| | [[--color-ok]] الأصلي | بعد [[#0369a1]] |
|---|---|---|
| الشارة «اتسلّمت ١٨» | rgb(28, 122, 62) | rgb(3, 105, 161) |
| زرار «أكّد الاستلام» | rgb(28, 122, 62) | rgb(3, 105, 161) |
| الحاويتين في الرسمة | rgb(28, 122, 62) | rgb(3, 105, 161) |
| الشارة الفاتحة جوه الجدول | rgb(214, 240, 222) | زي ما هي |

آخر سطر متغيّرش لأن [[--color-ok-soft]] توكن لوحده. لو غيّرت لون حالة، غيّر التلاتة بتوعه.

**الأسماء بالمعنى مش باللون:** [[ok]] و [[warn]] و [[danger]]، مش [[green]] و [[orange]] و [[red]]. لو الميناء قرر إن «اتسلّمت» تبقى زرقا، اسم [[ok]] لسه صح، و [[green]] بقى كدب.

**[[-soft]] و [[-ink]] مع بعض:** الشارة الفاتحة خلفيتها [[-soft]] وكلامها [[-ink]] من نفس اللون. والمليانة خلفيتها اللون نفسه وكلامها أبيض. فاختار اللون الأساسي غامق كفاية للأبيض.

**الرسمة بتاخد من نفس التوكنز:** الـ svg مكتوب جوه الصفحة، فكلاسات زي [[fill-ok]] و [[stroke-crane]] شغالة عليه. لو كانت الرسمة ملف لوحده في [[<img>]]، كلاسات الصفحة مكانتش هتوصلها.

**الحلقة للكيبورد بس:** [[focus-visible:outline-3 focus-visible:outline-offset-2]] بتبان لما توصل للزرار بـ Tab، ومبتبانش مع الماوس.

~~~text الترمنال
npx @tailwindcss/cli -i src/in.css -o css/out.css --minify
≈ tailwindcss v4.3.4

Done in 82ms
~~~

و axe ملقاش مشاكل على خمس عروض من 1200 لـ 320.` },
        { lvl: "صغير",
          dir: "tw-course-card",
          t: R`كارت كورس بيتفاعل كله`,
          site: 1,
          pic: "tw-course-card",
          what: R`«ورشة» مكان متخيل بيعلّم شغل الإيد، وعنده ٦ كورسات. الصفحة جاهزة وكل كارت لينك واحد كبير، بس الكروت نايمة: مبيحصلش حاجة لما تقف عليها. من غير ما تلمس [[src/in.css]]، زوّد كلاسات بس:
• [[group]] على اللينك، فأي حاجة جواه تعرف إن الماوس عليه.
• الصورة تكبر سِنّة جوه حدودها، والعنوان يتلوّن، والسهم يتحرك خطوة.
• نفس الكلام بالـ Tab، وحلقة حوالين الكارت كله.
• السهم يبص ويتحرك ناحية القراية في العربي وفي الإنجليزي.
من درس [[group و peer]].`,
          tree: R`tw-course-card/ | فولدر الموقع
  index.html | الصفحة و ٦ كروت. انت بتزوّد كلاسات الحركة | الكارت الأول هو اللي بتجرب عليه، وبعدها تنقل للباقي
  src/ | المصدر
    in.css | سطر Tailwind والهوية: لون الورق وحبرين. جاهز ومتلمسهوش
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | رسومات الكورسات واللوجو
    clay.svg | الفخار، ومعاه wood و sew و print و weave و glass
    logo.svg | لوجو الورشة`,
          ready: R`الفولدر فيه الصفحة كاملة والهوية والرسومات. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ورشة: كورسات شغل الإيد</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-ink">
<header class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
  <a href="#top" class="flex items-center gap-3 text-2xl font-black"><img src="images/logo.svg" alt="" width="64" height="64" class="size-10">ورشة</a>
  <nav aria-label="أقسام الموقع" class="ms-auto flex gap-5 font-bold"><a href="#courses" class="hover:underline">الكورسات</a><a href="#place" class="hover:underline">المكان</a></nav>
</header>

<main id="top" class="mx-auto max-w-6xl px-4 pb-12">
  <div class="border-y-4 border-ink py-6 md:flex md:items-end md:justify-between md:gap-8">
    <h1 class="text-5xl/tight font-black md:text-7xl/tight">إيدك محتاجة شغلة</h1>
    <p class="mt-2 max-w-xs text-lg md:mt-0 md:pb-3">كورسات صغيرة، ٨ أفراد بالكتير، والخامات علينا.</p>
  </div>

  <h2 id="courses" class="mt-8 text-2xl font-black">بتبدأ الشهر ده</h2>
  <ul class="mt-4 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
    <li>
      <a href="#clay" class="block h-full border-2 border-ink bg-white">
        <div>
          <img src="images/clay.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black">فخار على الدولاب</h3>
          <p>٨ حصص، وبتروّح بطقم فناجين.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">السبت ٥ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#wood" class="block h-full border-2 border-ink bg-white">
        <div>
          <img src="images/wood.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black">كرسي من أربع خشبات</h3>
          <p>٦ حصص من غير ولا مسمار.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الجمعة ١٠ ص<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#sew" class="block h-full border-2 border-ink bg-white">
        <div>
          <img src="images/sew.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black">ماكينة الخياطة من الصفر</h3>
          <p>١٠ حصص، وآخرهم قميص على مقاسك.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">التلات ٦ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#print" class="block h-full border-2 border-ink bg-white">
        <div>
          <img src="images/print.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black">طباعة باللينوليوم</h3>
          <p>٤ حصص حفر، وحبر، وضغط.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الحد ٧ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#weave" class="block h-full border-2 border-ink bg-white">
        <div>
          <img src="images/weave.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black">سلال خوص</h3>
          <p>٣ حصص مع ست نبوية من الفيوم.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الخميس ٤ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#glass" class="block h-full border-2 border-ink bg-white">
        <div>
          <img src="images/glass.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black">زجاج معشّق</h3>
          <p>٧ حصص، وشباك صغير يتعلّق.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الاتنين ٦ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block">→</span></p>
        </div>
      </a>
    </li>
  </ul>

  <section id="place" class="mt-12 bg-ink p-6 text-white md:flex md:items-center md:gap-10 md:p-10">
    <h2 class="text-3xl font-black">الورشة نفسها</h2>
    <p class="mt-2 max-w-xl text-lg md:mt-0">دور أرضي في شارع هادي، ترابيزة شغل طولها ٦ متر، وفرن فخار بيتفتح كل خميس.</p>
  </section>
</main>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #dfe7e2;      /* الورق */
  --color-ink: #0c3a44;       /* الحبر الأول */
  --color-brand: #c21e50;     /* الحبر التاني، غامق كفاية للكلام */
}
~~~

~~~svg images/clay.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0b5563"/></pattern><pattern id="e" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4" fill="#ff6a8e"/></pattern></defs>
<rect width="800" height="450" fill="#fbfaf5"/>
<g style="mix-blend-mode:multiply"><circle cx="400" cy="215" r="190" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M300 150c-70 60-70 170 10 210h180c80-40 80-150 10-210-20-20-20-40-10-60H310c10 20 10 40-10 60z" fill="#0b5563"/></g>
<g style="mix-blend-mode:multiply"><path d="M150 360h500v34H150zM330 394h140v56H330z" fill="#ffc83d"/></g>
<g style="mix-blend-mode:multiply"><path d="M290 210q110 26 220 0M268 250q132 30 264 0" fill="none" stroke="#ff6a8e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>
<g style="mix-blend-mode:multiply"><path d="M150 300c60-60 100-70 150-60l-10 40c-50 0-80 30-110 70zM650 300c-60-60-100-70-150-60l10 40c50 0 80 30 110 70z" fill="url(#e)"/></g>
</svg>
~~~

~~~svg images/wood.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0b5563"/></pattern><pattern id="e" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4" fill="#ff6a8e"/></pattern></defs>
<rect width="800" height="450" fill="#fbfaf5"/>
<g style="mix-blend-mode:multiply"><path d="M0 0h800v450H0z" fill="#ffc83d"/></g>
<g style="mix-blend-mode:multiply"><path d="M280 60l-30 340M520 60l30 340M262 250H538M252 330H548" fill="none" stroke="#0b5563" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/></g>
<g style="mix-blend-mode:multiply"><path d="M270 70h260v40H270zM266 130h268v40H266z" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M236 226h328v40H236z" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M600 380h170v30H600zM600 380l60-130h30l-40 130z" fill="url(#d)"/></g>
<g style="mix-blend-mode:multiply"><path d="M70 380q30-60 0-90t40-80" fill="none" stroke="#ff6a8e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
~~~

~~~svg images/sew.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0b5563"/></pattern><pattern id="e" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4" fill="#ff6a8e"/></pattern></defs>
<rect width="800" height="450" fill="#fbfaf5"/>
<g style="mix-blend-mode:multiply"><path d="M0 0h800v450H0z" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M180 120h400c40 0 60 30 60 70v130h-90V230H300v40h-60v-40h-60z" fill="#0b5563"/></g>
<g style="mix-blend-mode:multiply"><path d="M130 320h560v50H130z" fill="#0b5563"/></g>
<g style="mix-blend-mode:multiply"><circle cx="600" cy="150" r="44" fill="#ffc83d"/><path d="M400 70h40v50h-40z" fill="#ffc83d"/></g>
<g style="mix-blend-mode:multiply"><path d="M60 372q200-70 340 0t340 10v70H60z" fill="url(#e)"/></g>
<g style="mix-blend-mode:multiply"><path d="M270 270v74" fill="none" stroke="#0b5563" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M420 70q-60-40-120 0t-30 200" fill="none" stroke="#ffc83d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
~~~

~~~svg images/print.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0b5563"/></pattern><pattern id="e" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4" fill="#ff6a8e"/></pattern></defs>
<rect width="800" height="450" fill="#fbfaf5"/>
<g style="mix-blend-mode:multiply"><circle cx="230" cy="230" r="170" fill="#ffc83d"/><circle cx="570" cy="230" r="170" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M300 120h200v210H300z" fill="#0b5563"/></g>
<path d="M330 290q0-130 70-140 70 10 70 140z" fill="#fbfaf5"/>
<path d="M400 175v110M372 230l28 24 28-24" stroke="#0b5563" stroke-width="9" fill="none"/>
<g style="mix-blend-mode:multiply"><path d="M540 300l150-150 30 30-150 150z" fill="#0b5563"/><path d="M500 340l40-40 30 30-40 40z" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M80 360h640v24H80z" fill="url(#d)"/></g>
</svg>
~~~

~~~svg images/weave.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0b5563"/></pattern><pattern id="e" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4" fill="#ff6a8e"/></pattern></defs>
<rect width="800" height="450" fill="#fbfaf5"/>
<g style="mix-blend-mode:multiply"><path d="M0 300h800v150H0z" fill="#ffc83d"/></g>
<g style="mix-blend-mode:multiply"><path d="M250 170q150 40 300 0" fill="none" stroke="#0b5563" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M252 202q148 40 296 0" fill="none" stroke="#ff6a8e" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M254 234q146 40 292 0" fill="none" stroke="#0b5563" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M256 266q144 40 288 0" fill="none" stroke="#ff6a8e" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M258 298q142 40 284 0" fill="none" stroke="#0b5563" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M260 330q140 40 280 0" fill="none" stroke="#ff6a8e" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M262 362q138 40 276 0" fill="none" stroke="#0b5563" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/></g>
<g style="mix-blend-mode:multiply"><path d="M262 170q138-190 276 0" fill="none" stroke="#0b5563" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>
<g style="mix-blend-mode:multiply"><path d="M610 340c-10-80 10-140 60-180 10 70 0 130-30 180zM600 340c-40-40-60-90-50-140 40 30 60 80 70 140z" fill="url(#d)"/></g>
</svg>
~~~

~~~svg images/glass.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0b5563"/></pattern><pattern id="e" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4" fill="#ff6a8e"/></pattern></defs>
<rect width="800" height="450" fill="#fbfaf5"/>
<g style="mix-blend-mode:multiply"><path d="M250 0h300v450H250z" fill="#ff6a8e"/></g>
<g style="mix-blend-mode:multiply"><path d="M300 60h90v150h-90zM410 230h90v160h-90z" fill="#ffc83d"/></g>
<g style="mix-blend-mode:multiply"><path d="M410 60h90v150h-90zM300 230h90v160h-90z" fill="#0b5563"/></g>
<path d="M250 40h300v20H250zM250 390h300v20H250zM280 40h20v370h-20zM500 40h20v370h-20zM390 40h20v370h-20zM290 210h220v20H290z" fill="#143038"/>
<g style="mix-blend-mode:multiply"><path d="M300 390L60 450h240l100-60zM410 390l60 60h260z" fill="url(#e)"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect width="64" height="64" fill="#0b5563"/>
<path d="M14 46V30q0-6 5-6t5 6V16q0-5 5-5t5 5v12-6q0-5 5-5t5 5v8-3q0-4 4-4t4 4v14q0 12-12 12H28q-8 0-14-7z" fill="#ff6a8e"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-course-card.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-course-card]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر.** من الترمنال:

~~~powershell
cd tw-course-card
code .
~~~

~~~bash
cd tw-course-card
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: الصفحة مترتبة، والماوس مبيعملش حاجة.

**٤. اشتغل على كارت الفخار لوحده:** [[group]] على الـ [[<a>]]، وبعدها [[group-hover:text-brand]] على العنوان. احفظ وجرّب. ولو اشتغل كمّل الصورة والسهم.

**٥. سيب الماوس واستعمل الكيبورد.** اقف على الصفحة واضغط Tab لحد ما توصل للكارت. لو محصلش حاجة، ناقصك [[group-focus-visible:]].

**٦. اقلب الاتجاه.** من DevTools غيّر [[dir="rtl"]] على الـ [[<html>]] لـ [[ltr]]، وشوف السهم بيبص فين. وبعدها انقل الكلاسات للخمس كروت التانيين.

**٧. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`الكارت طوله ثابت قبل الـ hover وبعده (الصورة بس اللي بتكبر جوه صندوقها). والسهم بيتحرك 4px للشمال في العربي و 4px لليمين في الإنجليزي. والـ Tab بيعمل نفس اللي الماوس بيعمله. ومع «حركة أقل» من إعدادات الجهاز: لا الصورة ولا السهم بيتحركوا، والعنوان بيتلوّن عادي.`,
          sol: R`~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ورشة: كورسات شغل الإيد</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-ink">
<header class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
  <a href="#top" class="flex items-center gap-3 text-2xl font-black"><img src="images/logo.svg" alt="" width="64" height="64" class="size-10">ورشة</a>
  <nav aria-label="أقسام الموقع" class="ms-auto flex gap-5 font-bold"><a href="#courses" class="hover:underline">الكورسات</a><a href="#place" class="hover:underline">المكان</a></nav>
</header>

<main id="top" class="mx-auto max-w-6xl px-4 pb-12">
  <div class="border-y-4 border-ink py-6 md:flex md:items-end md:justify-between md:gap-8">
    <h1 class="text-5xl/tight font-black md:text-7xl/tight">إيدك محتاجة شغلة</h1>
    <p class="mt-2 max-w-xs text-lg md:mt-0 md:pb-3">كورسات صغيرة، ٨ أفراد بالكتير، والخامات علينا.</p>
  </div>

  <h2 id="courses" class="mt-8 text-2xl font-black">بتبدأ الشهر ده</h2>
  <ul class="mt-4 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
    <li>
      <a href="#clay" class="group block h-full border-2 border-ink bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <div class="overflow-hidden">
          <img src="images/clay.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black transition-colors group-hover:text-brand group-focus-visible:text-brand">فخار على الدولاب</h3>
          <p>٨ حصص، وبتروّح بطقم فناجين.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">السبت ٥ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block motion-safe:transition-transform rtl:rotate-180 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1 motion-safe:rtl:group-focus-visible:-translate-x-1">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#wood" class="group block h-full border-2 border-ink bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <div class="overflow-hidden">
          <img src="images/wood.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black transition-colors group-hover:text-brand group-focus-visible:text-brand">كرسي من أربع خشبات</h3>
          <p>٦ حصص من غير ولا مسمار.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الجمعة ١٠ ص<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block motion-safe:transition-transform rtl:rotate-180 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1 motion-safe:rtl:group-focus-visible:-translate-x-1">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#sew" class="group block h-full border-2 border-ink bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <div class="overflow-hidden">
          <img src="images/sew.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black transition-colors group-hover:text-brand group-focus-visible:text-brand">ماكينة الخياطة من الصفر</h3>
          <p>١٠ حصص، وآخرهم قميص على مقاسك.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">التلات ٦ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block motion-safe:transition-transform rtl:rotate-180 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1 motion-safe:rtl:group-focus-visible:-translate-x-1">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#print" class="group block h-full border-2 border-ink bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <div class="overflow-hidden">
          <img src="images/print.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black transition-colors group-hover:text-brand group-focus-visible:text-brand">طباعة باللينوليوم</h3>
          <p>٤ حصص حفر، وحبر، وضغط.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الحد ٧ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block motion-safe:transition-transform rtl:rotate-180 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1 motion-safe:rtl:group-focus-visible:-translate-x-1">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#weave" class="group block h-full border-2 border-ink bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <div class="overflow-hidden">
          <img src="images/weave.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black transition-colors group-hover:text-brand group-focus-visible:text-brand">سلال خوص</h3>
          <p>٣ حصص مع ست نبوية من الفيوم.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الخميس ٤ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block motion-safe:transition-transform rtl:rotate-180 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1 motion-safe:rtl:group-focus-visible:-translate-x-1">→</span></p>
        </div>
      </a>
    </li>
    <li>
      <a href="#glass" class="group block h-full border-2 border-ink bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <div class="overflow-hidden">
          <img src="images/glass.svg" alt="" width="800" height="450" class="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
        </div>
        <div class="border-t-2 border-ink p-4">
          <h3 class="text-xl font-black transition-colors group-hover:text-brand group-focus-visible:text-brand">زجاج معشّق</h3>
          <p>٧ حصص، وشباك صغير يتعلّق.</p>
          <p class="mt-3 flex items-center gap-2 font-bold">الاتنين ٦ م<span class="ms-auto">احجز مكانك</span><span aria-hidden="true" class="inline-block motion-safe:transition-transform rtl:rotate-180 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1 motion-safe:rtl:group-focus-visible:-translate-x-1">→</span></p>
        </div>
      </a>
    </li>
  </ul>

  <section id="place" class="mt-12 bg-ink p-6 text-white md:flex md:items-center md:gap-10 md:p-10">
    <h2 class="text-3xl font-black">الورشة نفسها</h2>
    <p class="mt-2 max-w-xl text-lg md:mt-0">دور أرضي في شارع هادي، ترابيزة شغل طولها ٦ متر، وفرن فخار بيتفتح كل خميس.</p>
  </section>
</main>
</body>
</html>
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (11,169 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial;--tw-outline-style:solid;--tw-duration:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-xl:36rem;--container-6xl:72rem;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-5xl:3rem;--text-7xl:4.5rem;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--aspect-video:16 / 9;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-page:#dfe7e2;--color-ink:#0c3a44;--color-brand:#c21e50}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mx-auto{margin-inline:auto}.ms-auto{margin-inline-start:auto}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-12{margin-top:calc(var(--spacing) * 12)}.block{display:block}.flex{display:flex}.grid{display:grid}.inline-block{display:inline-block}.aspect-video{aspect-ratio:var(--aspect-video)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.h-full{height:100%}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.max-w-xl{max-width:var(--container-xl)}.max-w-xs{max-width:var(--container-xs)}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-5{gap:calc(var(--spacing) * 5)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-8{row-gap:calc(var(--spacing) * 8)}.overflow-hidden{overflow:hidden}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y-4{border-block-style:var(--tw-border-style);border-block-width:4px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-ink{border-color:var(--color-ink)}.bg-ink{background-color:var(--color-ink)}.bg-page{background-color:var(--color-page)}.bg-white{background-color:var(--color-white)}.object-cover{object-fit:cover}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-6{padding-block:calc(var(--spacing) * 6)}.pb-12{padding-bottom:calc(var(--spacing) * 12)}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-5xl\/tight{font-size:var(--text-5xl);line-height:var(--leading-tight)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-ink{color:var(--color-ink)}.text-white{color:var(--color-white)}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){:is(:where(.group):hover .group-hover\:text-brand){color:var(--color-brand)}}:is(:where(.group):focus-visible .group-focus-visible\:text-brand){color:var(--color-brand)}@media (hover:hover){.hover\:underline:hover{text-decoration-line:underline}}.focus-visible\:outline-4:focus-visible{outline-style:var(--tw-outline-style);outline-width:4px}.focus-visible\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\:outline-brand:focus-visible{outline-color:var(--color-brand)}@media (prefers-reduced-motion:no-preference){.motion-safe\:transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\:duration-300{--tw-duration:.3s;transition-duration:.3s}@media (hover:hover){:is(:where(.group):hover .motion-safe\:group-hover\:translate-x-1){--tw-translate-x:var(--spacing);translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group):hover .motion-safe\:group-hover\:scale-105){--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}}:is(:where(.group):focus-visible .motion-safe\:group-focus-visible\:translate-x-1){--tw-translate-x:var(--spacing);translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group):focus-visible .motion-safe\:group-focus-visible\:scale-105){--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}}@media (min-width:40rem){.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (min-width:48rem){.md\:mt-0{margin-top:0}.md\:flex{display:flex}.md\:items-center{align-items:center}.md\:items-end{align-items:flex-end}.md\:justify-between{justify-content:space-between}.md\:gap-8{gap:calc(var(--spacing) * 8)}.md\:gap-10{gap:calc(var(--spacing) * 10)}.md\:p-10{padding:calc(var(--spacing) * 10)}.md\:pb-3{padding-bottom:calc(var(--spacing) * 3)}.md\:text-7xl\/tight{font-size:var(--text-7xl);line-height:var(--leading-tight)}}@media (min-width:64rem){.lg\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}.rtl\:rotate-180:where(:dir(rtl),[dir=rtl],[dir=rtl] *){rotate:180deg}@media (prefers-reduced-motion:no-preference){@media (hover:hover){:is(:where(.group):hover .motion-safe\:rtl\:group-hover\:-translate-x-1:where(:dir(rtl),[dir=rtl],[dir=rtl] *)){--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}}:is(:where(.group):focus-visible .motion-safe\:rtl\:group-focus-visible\:-translate-x-1:where(:dir(rtl),[dir=rtl],[dir=rtl] *)){--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-duration{syntax:"*";inherits:false}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}
~~~

**هتشوف إيه:** ٦ كروت مطبوعة بلونين زي بوسترات الحيطة. الماوس على أي حتة في الكارت: الرسمة بتكبر سِنّة، والعنوان بيبقى فوشيا، والسهم بياخد خطوة.

**[[group]] على اللينك:** كلمة ملهاش أي شكل، بس بتخلي أي عنصر جواها يقول «لما الأب ده يحصله كذا». فـ [[group-hover:text-brand]] على العنوان معناها: لوّنني لما الماوس يبقى على الكارت، مش عليّا أنا. و [[group-focus-visible:]] نفس الكلام للكيبورد.

**الصورة بتكبر والكارت لأ:** [[scale-105]] على الصورة، و [[overflow-hidden]] على الصندوق اللي حواليها. اتقاس على 1200: الصورة بقت 209px بدل 199، والصندوق فضل 199 والكارت فضل 325. من غير [[overflow-hidden]] الصورة هتطلع فوق الكلام.

**السهم في الاتجاهين:** حرف «→» مرسوم ناحية اليمين.

- [[rtl:rotate-180]] بيقلبه في العربي بس.
- [[group-hover:translate-x-1]] بتزقه يمين. والـ translate مش منطقي زي [[ms-]]: مبيتقلبش لوحده مع الاتجاه. فالعربي محتاج [[rtl:group-hover:-translate-x-1]] بالسالب.

| | قبل | بعد الـ hover أو الـ Tab |
|---|---|---|
| عربي: مكان السهم من الشمال | 820.7 | 816.7 |
| إنجليزي: مكان السهم من الشمال | 365.5 | 369.5 |
| حجم الصورة | none | 1.05 |
| لون العنوان | rgb(12, 58, 68) | rgb(194, 30, 80) |

**[[motion-safe:]]:** الكلاس بيشتغل بس لو صاحب الجهاز مش مختار «حركة أقل». عليه التكبير والسهم. وتغيير لون العنوان مش حركة، فسايبينه من غيره. اتقاس مع الإعداد شغال: الصورة [[none]] والسهم [[none]]، والعنوان اتلوّن.

**فخ لو قست بنفسك:** لو قلبت الاتجاه من rtl لـ ltr وقست على طول، هتلاقي السهم لسه [[rotate: 180deg]]. الـ [[transition]] بيحرّك القلبة كمان، وانت قست في نص الطريق. استنى 400ms وهتلاقيها [[none]].` },
        { lvl: "متوسط",
          dir: "tw-drawer",
          t: R`navbar و drawer بـ Tailwind بس`,
          site: 1,
          pic: "tw-drawer",
          what: R`«الجنينة» مطعم سهران (متخيل) ويافطته نيون. الصفحة جاهزة ومفيهاش هيدر. عليك تعمله من الأول بـ Tailwind بس:
• هيدر [[sticky]] شبه شفاف وبيموّه اللي وراه، فيه اللوجو وتلات لينكات (المنيو، والفروع، واحجز). اللينكات من [[md:]] وطالع، وعلى الموبايل مكانهم زرار ☰.
• درج بيدخل من ناحية النهاية (الشمال في العربي)، ووراه طبقة بتغمّق الصفحة.
• [[js/nav.js]] بيغيّر attributes بس، والشكل كله من [[aria-expanded:]] و [[data-[state=closed]:]].
• التلات طبقات (الهيدر والتغميق والدرج) بأسامي في [[@theme]]، مش أرقام [[z-index]] عشوائية.
من دروس [[variants]] و [[arbitrary values]].`,
          tree: R`tw-drawer/ | فولدر الموقع
  index.html | صفحة المطعم. انت بتكتب فيها الهيدر والدرج
  src/ | المصدر
    in.css | سطر Tailwind والهوية. انت بتزوّد التلات طبقات
  js/ | السكربتات
    nav.js | فتح الدرج وقفله. انت اللي بتعمله | مفيهوش ولا اسم كلاس: الشكل كله في الـ HTML
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | الصور
    wall.svg | الحيطة ويافطة النيون
    logo.svg | لوجو الشجرة`,
          ready: R`الفولدر فيه الصفحة من غير هيدر، ومكانه comment. والصفحة مربوطة بـ [[js/nav.js]] اللي لسه متعملش. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الجنينة: سهرانين لحد ٣ الفجر</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
<script src="js/nav.js" defer></script>
</head>
<body class="bg-wall font-sans text-white">
<!-- هنا الـ header والـ scrim والـ drawer: التلاتة جنب بعض، مش جوه بعض -->

<main id="top">
  <section class="bg-[url(../images/wall.svg)] bg-[length:max(46rem,100%)_auto] bg-[position:8%_0] bg-no-repeat lg:bg-cover lg:bg-[position:0%_10%]">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-end px-4 pb-10 pt-88 md:pt-[48vw] lg:min-h-[48vw] lg:justify-center lg:py-20 xl:min-h-[70vh] 2xl:min-h-[85vh]">
      <h1 class="text-6xl/tight font-black text-coral text-shadow-neon xl:text-8xl/tight">سهرانين</h1>
      <p class="mt-2 max-w-xs text-xl font-semibold">أكل بيت تحت شجرة مانجا، من المغرب لحد ٣ الفجر.</p>
      <a href="#book" class="mt-5 bg-coral px-7 py-2.5 text-lg font-black text-wall hover:bg-white">احجز ترابيزة</a>
    </div>
  </section>

  <section aria-labelledby="menu" class="mx-auto max-w-6xl px-4 py-14">
    <h2 id="menu" class="scroll-mt-24 text-4xl font-black text-mint">المنيو</h2>
    <ul class="mt-6 grid gap-x-12 md:grid-cols-2">
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">كفتة على الفحم</h3><p class="text-white/75">مع عيش بلدي وطحينة</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">١٣٥ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">طاجن بامية</h3><p class="text-white/75">باللحمة، ساعتين في الفرن</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">١٥٠ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">فراخ متبّلة</h3><p class="text-white/75">نص فرخة بالزعتر والليمون</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">١٤٠ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">سلطة الجنينة</h3><p class="text-white/75">جرجير وطماطم من الزرعة</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">٥٥ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">محشي ورق عنب</h3><p class="text-white/75">٢٠ صباع، والليمون زيادة</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">٩٥ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">أم علي</h3><p class="text-white/75">سخنة، وبتكفي اتنين</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">٧٠ ج</p></li>
    </ul>
  </section>

  <section aria-labelledby="branches" class="bg-coral text-wall">
    <div class="mx-auto max-w-6xl px-4 py-12">
      <h2 id="branches" class="scroll-mt-24 text-4xl font-black">فرعين، ونفس الشجرة</h2>
      <div class="mt-5 grid gap-6 text-lg md:grid-cols-2">
        <p><b class="block text-2xl font-black">الكورنيش القديم</b> ٢٢ ترابيزة برّه، والعربية تركن ورا المطعم.</p>
        <p><b class="block text-2xl font-black">شارع الورش</b> أصغر وأهدى، وفيه ركن للأطفال.</p>
      </div>
    </div>
  </section>

  <section aria-labelledby="book" class="mx-auto max-w-6xl px-4 py-14">
    <h2 id="book" class="scroll-mt-24 text-4xl font-black text-mint">احجز</h2>
    <p class="mt-3 max-w-xl text-lg">كلّمنا بعد العصر، والترابيزة بتستناك ربع ساعة. أكتر من ٨ أفراد؟ قول قبلها بيوم.</p>
    <p class="mt-4 text-3xl font-black text-amber"><a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  </section>
</main>

<footer class="border-t border-white/15 px-4 py-6 text-center text-white/75">الجنينة مطعم متخيل، بس الجوع حقيقي.</footer>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-wall: #231622;
  --color-mint: #5ff2c0;
  --color-coral: #ff7a6b;
  --color-amber: #ffc857;
  --text-shadow-neon: 0 0 0.35em #ff7a6b99;

  /* هنا التلات طبقات بأساميها: --z-index-header و scrim و drawer */
}
~~~

~~~svg images/wall.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 560" width="1200" height="560">
<filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter><radialGradient id="g" cx=".28" cy=".45" r=".7"><stop offset="0" stop-color="#5b2f4a"/><stop offset="1" stop-color="#231622"/></radialGradient>
<rect width="1200" height="560" fill="url(#g)"/>
<path d="M0 0h1200M0 0v34M84 0v34M168 0v34M252 0v34M336 0v34M420 0v34M504 0v34M588 0v34M672 0v34M756 0v34M840 0v34M924 0v34M1008 0v34M1092 0v34M1176 0v34M0 34h1200M42 34v34M126 34v34M210 34v34M294 34v34M378 34v34M462 34v34M546 34v34M630 34v34M714 34v34M798 34v34M882 34v34M966 34v34M1050 34v34M1134 34v34M1218 34v34M0 68h1200M0 68v34M84 68v34M168 68v34M252 68v34M336 68v34M420 68v34M504 68v34M588 68v34M672 68v34M756 68v34M840 68v34M924 68v34M1008 68v34M1092 68v34M1176 68v34M0 102h1200M42 102v34M126 102v34M210 102v34M294 102v34M378 102v34M462 102v34M546 102v34M630 102v34M714 102v34M798 102v34M882 102v34M966 102v34M1050 102v34M1134 102v34M1218 102v34M0 136h1200M0 136v34M84 136v34M168 136v34M252 136v34M336 136v34M420 136v34M504 136v34M588 136v34M672 136v34M756 136v34M840 136v34M924 136v34M1008 136v34M1092 136v34M1176 136v34M0 170h1200M42 170v34M126 170v34M210 170v34M294 170v34M378 170v34M462 170v34M546 170v34M630 170v34M714 170v34M798 170v34M882 170v34M966 170v34M1050 170v34M1134 170v34M1218 170v34M0 204h1200M0 204v34M84 204v34M168 204v34M252 204v34M336 204v34M420 204v34M504 204v34M588 204v34M672 204v34M756 204v34M840 204v34M924 204v34M1008 204v34M1092 204v34M1176 204v34M0 238h1200M42 238v34M126 238v34M210 238v34M294 238v34M378 238v34M462 238v34M546 238v34M630 238v34M714 238v34M798 238v34M882 238v34M966 238v34M1050 238v34M1134 238v34M1218 238v34M0 272h1200M0 272v34M84 272v34M168 272v34M252 272v34M336 272v34M420 272v34M504 272v34M588 272v34M672 272v34M756 272v34M840 272v34M924 272v34M1008 272v34M1092 272v34M1176 272v34M0 306h1200M42 306v34M126 306v34M210 306v34M294 306v34M378 306v34M462 306v34M546 306v34M630 306v34M714 306v34M798 306v34M882 306v34M966 306v34M1050 306v34M1134 306v34M1218 306v34M0 340h1200M0 340v34M84 340v34M168 340v34M252 340v34M336 340v34M420 340v34M504 340v34M588 340v34M672 340v34M756 340v34M840 340v34M924 340v34M1008 340v34M1092 340v34M1176 340v34M0 374h1200M42 374v34M126 374v34M210 374v34M294 374v34M378 374v34M462 374v34M546 374v34M630 374v34M714 374v34M798 374v34M882 374v34M966 374v34M1050 374v34M1134 374v34M1218 374v34M0 408h1200M0 408v34M84 408v34M168 408v34M252 408v34M336 408v34M420 408v34M504 408v34M588 408v34M672 408v34M756 408v34M840 408v34M924 408v34M1008 408v34M1092 408v34M1176 408v34M0 442h1200M42 442v34M126 442v34M210 442v34M294 442v34M378 442v34M462 442v34M546 442v34M630 442v34M714 442v34M798 442v34M882 442v34M966 442v34M1050 442v34M1134 442v34M1218 442v34M0 476h1200M0 476v34M84 476v34M168 476v34M252 476v34M336 476v34M420 476v34M504 476v34M588 476v34M672 476v34M756 476v34M840 476v34M924 476v34M1008 476v34M1092 476v34M1176 476v34M0 510h1200M42 510v34M126 510v34M210 510v34M294 510v34M378 510v34M462 510v34M546 510v34M630 510v34M714 510v34M798 510v34M882 510v34M966 510v34M1050 510v34M1134 510v34M1218 510v34M0 544h1200M0 544v34M84 544v34M168 544v34M252 544v34M336 544v34M420 544v34M504 544v34M588 544v34M672 544v34M756 544v34M840 544v34M924 544v34M1008 544v34M1092 544v34M1176 544v34" stroke="#160d15" stroke-width="4" opacity=".55"/>
<path d="M330 470V250M330 330l-70-60M330 300l80-70M330 250c-90 10-150-40-130-100-10-60 60-100 110-70 50-50 150-20 140 50 60 40 0 130-120 120z" fill="none" stroke="#5ff2c0" stroke-width="16" opacity=".35" filter="url(#b)"/><path d="M330 470V250M330 330l-70-60M330 300l80-70M330 250c-90 10-150-40-130-100-10-60 60-100 110-70 50-50 150-20 140 50 60 40 0 130-120 120z" fill="none" stroke="#5ff2c0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M330 470V250M330 330l-70-60M330 300l80-70M330 250c-90 10-150-40-130-100-10-60 60-100 110-70 50-50 150-20 140 50 60 40 0 130-120 120z" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
<path d="M110 470H560" fill="none" stroke="#ffc857" stroke-width="16" opacity=".35" filter="url(#b)"/><path d="M110 470H560" fill="none" stroke="#ffc857" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 470H560" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
<path d="M150 470v-60h70v60M160 410l-14-44M185 366v44M210 410l14-44" fill="none" stroke="#ff7a6b" stroke-width="16" opacity=".35" filter="url(#b)"/><path d="M150 470v-60h70v60M160 410l-14-44M185 366v44M210 410l14-44" fill="none" stroke="#ff7a6b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 470v-60h70v60M160 410l-14-44M185 366v44M210 410l14-44" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
<path d="M470 470l-14-110h70l-14 110zM461 395h60M500 360l26-60h24" fill="none" stroke="#ff7a6b" stroke-width="16" opacity=".35" filter="url(#b)"/><path d="M470 470l-14-110h70l-14 110zM461 395h60M500 360l26-60h24" fill="none" stroke="#ff7a6b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M470 470l-14-110h70l-14 110zM461 395h60M500 360l26-60h24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
<path d="M585 150v90a24 24 0 0 0 48 0v-90M609 150v230M680 380V150c36 30 36 100 0 130" fill="none" stroke="#ffc857" stroke-width="16" opacity=".35" filter="url(#b)"/><path d="M585 150v90a24 24 0 0 0 48 0v-90M609 150v230M680 380V150c36 30 36 100 0 130" fill="none" stroke="#ffc857" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M585 150v90a24 24 0 0 0 48 0v-90M609 150v230M680 380V150c36 30 36 100 0 130" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
<path d="M80 90h1M620 90h1M40 240h1M560 400h1M700 80h1M480 60h1" fill="none" stroke="#5ff2c0" stroke-width="16" opacity=".35" filter="url(#b)"/><path d="M80 90h1M620 90h1M40 240h1M560 400h1M700 80h1M480 60h1" fill="none" stroke="#5ff2c0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 90h1M620 90h1M40 240h1M560 400h1M700 80h1M480 60h1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#231622" rx="14"/>
<path d="M32 54V28M32 40l-10-8M32 28C18 30 12 20 18 14c4-8 14-6 14-2 0-4 12-6 15 2 5 7-1 16-15 14z" fill="none" stroke="#5ff2c0" stroke-width="4" stroke-linecap="round" />
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-drawer.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-drawer]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر واعمل ملفك.** من الترمنال:

~~~powershell
cd tw-drawer
mkdir js
ni js/nav.js
code .
~~~

~~~bash
cd tw-drawer
mkdir js
touch js/nav.js
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: اليافطة والمنيو موجودين، وفوق مفيش حاجة.

**٤. الهيدر الأول، وعلى شاشة كبيرة.** اللوجو و [[<nav>]] فيه ٣ لينكات. وبعدها صغّر الشاشة لـ 360 وخبّي اللينكات وطلّع الزرار.

**٥. الدرج وهو مفتوح.** اكتبه برّه الـ [[<header>]]، واظبط مكانه وشكله وهو باين. ولما يعجبك زوّد كلاسات القفل، وحط عليه [[data-state="closed"]].

**٦. السكربت في الآخر.** قبل ما تكتبه غيّر [[data-state]] بإيدك من DevTools: لو الدرج بيفتح ويقفل كده، السكربت مش محتاج أكتر من تغيير الكلمة دي.

**٧. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 360 و 768 و 1280 مفيش scroll أفقي. والدرج بيدخل من الشمال في العربي ومن اليمين في الإنجليزي (غيّر [[dir]] من DevTools). و Escape بيقفله ويرجّعك لـ ☰. ومن غير ما تفتحه، الـ Tab مبيدخلش جواه. ولو دوّرت في [[nav.js]] على [[classList]] مش هتلاقيها.`,
          sol: R`~~~css src/in.css
@import "tailwindcss";

@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-wall: #231622;
  --color-mint: #5ff2c0;
  --color-coral: #ff7a6b;
  --color-amber: #ffc857;
  --text-shadow-neon: 0 0 0.35em #ff7a6b99;

  /* layers by name instead of random numbers: z-header, z-scrim, z-drawer */
  --z-index-header: 10;
  --z-index-scrim: 20;
  --z-index-drawer: 30;
}
~~~

~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الجنينة: سهرانين لحد ٣ الفجر</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
<script src="js/nav.js" defer></script>
</head>
<body class="bg-wall font-sans text-white">
<header class="sticky top-0 z-header flex items-center gap-4 border-b border-white/15 bg-wall/70 px-4 py-3 backdrop-blur md:px-10">
  <a href="#top" class="flex items-center gap-3 text-xl font-black"><img src="images/logo.svg" alt="" width="64" height="64" class="size-9">الجنينة</a>
  <nav aria-label="الرئيسية" class="ms-auto hidden md:flex">
    <ul class="flex gap-7 text-lg font-semibold">
      <li><a href="#menu" class="hover:text-mint">المنيو</a></li>
      <li><a href="#branches" class="hover:text-mint">الفروع</a></li>
      <li><a href="#book" class="hover:text-mint">احجز</a></li>
    </ul>
  </nav>
  <button id="toggle" type="button" aria-expanded="false" aria-controls="drawer"
    class="ms-auto border-2 border-mint px-3 py-1 text-xl text-mint md:hidden aria-expanded:bg-mint aria-expanded:text-wall">☰<span class="sr-only">القايمة</span></button>
</header>

<!-- the scrim and the drawer are OUTSIDE the header: backdrop-blur makes the header the box that fixed children measure from -->
<div id="scrim" data-state="closed" class="fixed inset-0 z-scrim bg-black/60 data-[state=closed]:hidden md:hidden"></div>
<nav id="drawer" data-state="closed" aria-label="القايمة"
  class="fixed inset-y-0 end-0 z-drawer w-72 max-w-[80vw] border-s-4 border-mint bg-wall p-6 pt-16 md:hidden
         data-[state=closed]:invisible data-[state=closed]:translate-x-full rtl:data-[state=closed]:-translate-x-full
         motion-safe:transition-transform motion-safe:data-[state=closed]:transition-[translate,visibility]">
  <ul class="space-y-2 text-2xl font-black">
    <li><a href="#menu" class="block border-b border-white/15 py-3 hover:text-mint">المنيو</a></li>
    <li><a href="#branches" class="block border-b border-white/15 py-3 hover:text-mint">الفروع</a></li>
    <li><a href="#book" class="block border-b border-white/15 py-3 hover:text-mint">احجز</a></li>
  </ul>
</nav>

<main id="top">
  <section class="bg-[url(../images/wall.svg)] bg-[length:max(46rem,100%)_auto] bg-[position:8%_0] bg-no-repeat lg:bg-cover lg:bg-[position:0%_10%]">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-end px-4 pb-10 pt-88 md:pt-[48vw] lg:min-h-[48vw] lg:justify-center lg:py-20 xl:min-h-[70vh] 2xl:min-h-[85vh]">
      <h1 class="text-6xl/tight font-black text-coral text-shadow-neon xl:text-8xl/tight">سهرانين</h1>
      <p class="mt-2 max-w-xs text-xl font-semibold">أكل بيت تحت شجرة مانجا، من المغرب لحد ٣ الفجر.</p>
      <a href="#book" class="mt-5 bg-coral px-7 py-2.5 text-lg font-black text-wall hover:bg-white">احجز ترابيزة</a>
    </div>
  </section>

  <section aria-labelledby="menu" class="mx-auto max-w-6xl px-4 py-14">
    <h2 id="menu" class="scroll-mt-24 text-4xl font-black text-mint">المنيو</h2>
    <ul class="mt-6 grid gap-x-12 md:grid-cols-2">
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">كفتة على الفحم</h3><p class="text-white/75">مع عيش بلدي وطحينة</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">١٣٥ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">طاجن بامية</h3><p class="text-white/75">باللحمة، ساعتين في الفرن</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">١٥٠ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">فراخ متبّلة</h3><p class="text-white/75">نص فرخة بالزعتر والليمون</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">١٤٠ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">سلطة الجنينة</h3><p class="text-white/75">جرجير وطماطم من الزرعة</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">٥٥ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">محشي ورق عنب</h3><p class="text-white/75">٢٠ صباع، والليمون زيادة</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">٩٥ ج</p></li>
      <li class="flex items-baseline gap-3 border-b border-white/15 py-4"><div><h3 class="text-xl font-bold">أم علي</h3><p class="text-white/75">سخنة، وبتكفي اتنين</p></div><p class="ms-auto whitespace-nowrap text-xl font-black text-amber">٧٠ ج</p></li>
    </ul>
  </section>

  <section aria-labelledby="branches" class="bg-coral text-wall">
    <div class="mx-auto max-w-6xl px-4 py-12">
      <h2 id="branches" class="scroll-mt-24 text-4xl font-black">فرعين، ونفس الشجرة</h2>
      <div class="mt-5 grid gap-6 text-lg md:grid-cols-2">
        <p><b class="block text-2xl font-black">الكورنيش القديم</b> ٢٢ ترابيزة برّه، والعربية تركن ورا المطعم.</p>
        <p><b class="block text-2xl font-black">شارع الورش</b> أصغر وأهدى، وفيه ركن للأطفال.</p>
      </div>
    </div>
  </section>

  <section aria-labelledby="book" class="mx-auto max-w-6xl px-4 py-14">
    <h2 id="book" class="scroll-mt-24 text-4xl font-black text-mint">احجز</h2>
    <p class="mt-3 max-w-xl text-lg">كلّمنا بعد العصر، والترابيزة بتستناك ربع ساعة. أكتر من ٨ أفراد؟ قول قبلها بيوم.</p>
    <p class="mt-4 text-3xl font-black text-amber"><a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  </section>
</main>

<footer class="border-t border-white/15 px-4 py-6 text-center text-white/75">الجنينة مطعم متخيل، بس الجوع حقيقي.</footer>
</body>
</html>
~~~

~~~js js/nav.js
// the script only changes attributes; Tailwind's aria-expanded: and data-[state=…]: variants do the styling
const toggle = document.getElementById("toggle");
const drawer = document.getElementById("drawer");
const scrim = document.getElementById("scrim");

function setOpen(open) {
  const state = open ? "open" : "closed";
  drawer.dataset.state = state;
  scrim.dataset.state = state;
  toggle.setAttribute("aria-expanded", String(open));
  if (open) drawer.querySelector("a").focus();
}
toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
scrim.addEventListener("click", () => setOpen(false));
drawer.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
addEventListener("keydown", e => {
  if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
});
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (15,226 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-text-shadow-color:initial;--tw-text-shadow-alpha:100%;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-xl:36rem;--container-6xl:72rem;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-6xl:3.75rem;--text-8xl:6rem;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-wall:#231622;--color-mint:#5ff2c0;--color-coral:#ff7a6b;--color-amber:#ffc857;--z-index-header:10;--z-index-scrim:20;--z-index-drawer:30}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.sticky{position:sticky}.inset-0{inset:0}.inset-y-0{inset-block:0}.end-0{inset-inline-end:calc(var(--spacing) * 0)}.top-0{top:0}.z-drawer{z-index:var(--z-index-drawer)}.z-header{z-index:var(--z-index-header)}.z-scrim{z-index:var(--z-index-scrim)}.mx-auto{margin-inline:auto}.ms-auto{margin-inline-start:auto}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.w-72{width:calc(var(--spacing) * 72)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-\[80vw\]{max-width:80vw}.max-w-xl{max-width:var(--container-xl)}.max-w-xs{max-width:var(--container-xs)}.scroll-mt-24{scroll-margin-top:calc(var(--spacing) * 24)}.flex-col{flex-direction:column}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-end{justify-content:flex-end}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}.gap-7{gap:calc(var(--spacing) * 7)}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-12{column-gap:calc(var(--spacing) * 12)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-s-4{border-inline-start-style:var(--tw-border-style);border-inline-start-width:4px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-mint{border-color:var(--color-mint)}.border-white\/15{border-color:#ffffff26}@supports (color:color-mix(in lab, red, red)){.border-white\/15{border-color:color-mix(in oklab, var(--color-white) 15%, transparent)}}.bg-black\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-coral{background-color:var(--color-coral)}.bg-wall{background-color:var(--color-wall)}.bg-wall\/70{background-color:#231622b3}@supports (color:color-mix(in lab, red, red)){.bg-wall\/70{background-color:color-mix(in oklab, var(--color-wall) 70%, transparent)}}.bg-\[url\(\.\.\/images\/wall\.svg\)\]{background-image:url(../images/wall.svg)}.bg-\[length\:max\(46rem\,100\%\)_auto\]{background-size:max(46rem,100%)}.bg-\[position\:8\%_0\]{background-position:8% 0}.bg-no-repeat{background-repeat:no-repeat}.p-6{padding:calc(var(--spacing) * 6)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-7{padding-inline:calc(var(--spacing) * 7)}.py-1{padding-block:var(--spacing)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-12{padding-block:calc(var(--spacing) * 12)}.py-14{padding-block:calc(var(--spacing) * 14)}.pt-16{padding-top:calc(var(--spacing) * 16)}.pt-88{padding-top:calc(var(--spacing) * 88)}.pb-10{padding-bottom:calc(var(--spacing) * 10)}.text-center{text-align:center}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-6xl\/tight{font-size:var(--text-6xl);line-height:var(--leading-tight)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-nowrap{white-space:nowrap}.text-amber{color:var(--color-amber)}.text-coral{color:var(--color-coral)}.text-mint{color:var(--color-mint)}.text-wall{color:var(--color-wall)}.text-white{color:var(--color-white)}.text-white\/75{color:#ffffffbf}@supports (color:color-mix(in lab, red, red)){.text-white\/75{color:color-mix(in oklab, var(--color-white) 75%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.text-shadow-neon{text-shadow:0 0 .35em var(--tw-text-shadow-color,#ff7a6b99)}@media (hover:hover){.hover\:bg-white:hover{background-color:var(--color-white)}.hover\:text-mint:hover{color:var(--color-mint)}}.aria-expanded\:bg-mint[aria-expanded=true]{background-color:var(--color-mint)}.aria-expanded\:text-wall[aria-expanded=true]{color:var(--color-wall)}.data-\[state\=closed\]\:invisible[data-state=closed]{visibility:hidden}.data-\[state\=closed\]\:hidden[data-state=closed]{display:none}.data-\[state\=closed\]\:translate-x-full[data-state=closed]{--tw-translate-x:100%;translate:var(--tw-translate-x) var(--tw-translate-y)}@media (prefers-reduced-motion:no-preference){.motion-safe\:transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\:data-\[state\=closed\]\:transition-\[translate\,visibility\][data-state=closed]{transition-property:translate,visibility;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}}@media (min-width:48rem){.md\:flex{display:flex}.md\:hidden{display:none}.md\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\:px-10{padding-inline:calc(var(--spacing) * 10)}.md\:pt-\[48vw\]{padding-top:48vw}}@media (min-width:64rem){.lg\:min-h-\[48vw\]{min-height:48vw}.lg\:justify-center{justify-content:center}.lg\:bg-cover{background-size:cover}.lg\:bg-\[position\:0\%_10\%\]{background-position:0 10%}.lg\:py-20{padding-block:calc(var(--spacing) * 20)}}@media (min-width:80rem){.xl\:min-h-\[70vh\]{min-height:70vh}.xl\:text-8xl\/tight{font-size:var(--text-8xl);line-height:var(--leading-tight)}}@media (min-width:96rem){.\32 xl\:min-h-\[85vh\]{min-height:85vh}}.rtl\:data-\[state\=closed\]\:-translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *)[data-state=closed]{--tw-translate-x:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-text-shadow-color{syntax:"*";inherits:false}@property --tw-text-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}
~~~

**هتشوف إيه:** يافطة نيون فيها شجرة وشوكة وسكينة، وفوقها هيدر غامق اللون اللي وراه باين منه. ضيّق الشاشة (أو افتحها من الموبايل) ودوس ☰: درج بيدخل من الشمال، والصفحة وراه بتغمق.

**الهيدر:** [[sticky top-0]] بيمسكه فوق. و [[bg-wall/70]] لون الحيطة بشفافية 70%، و [[backdrop-blur]] بيموّه اللي بيعدي وراه. و [[hidden md:flex]] على اللينكات و [[md:hidden]] على ☰: واحد بيظهر مكان التاني عند 48rem.

**الدرج برّه الهيدر، وده مقصود:** أي عنصر [[fixed]] المفروض يتقاس من الشاشة. بس لو أبوه عليه [[backdrop-blur]]، بيتقاس من الأب. جرّبنا نحط الدرج جوه الهيدر على موبايل طوله 700:

| مكان الدرج | من فوق | لتحت |
|---|---|---|
| جنب الهيدر | 0 | 700 |
| جوه الهيدر | 0 | 88 |

يعني كان هيبقى شريط قد الهيدر. فالتلاتة إخوات في الـ [[<body>]]، ومين فوق مين مكتوب بالأسامي: [[z-header]] و [[z-scrim]] و [[z-drawer]]، وجايين من [[--z-index-...]] في [[@theme]].

**الدرج بيتحرك بكلمة:** عليه [[data-state]]. لما تبقى [[closed]]:

- [[data-[state=closed]:translate-x-full]] بتبعده لليمين بعرضه كله. و [[rtl:data-[state=closed]:-translate-x-full]] بتبعده للشمال في العربي. و [[end-0]] هو اللي حاطه على ناحية النهاية في الاتجاهين.
- [[data-[state=closed]:invisible]] بتشيله من طريق الكيبورد وقارئ الشاشة. لو اكتفيت بإنك تبعده، الـ Tab هيدخل على لينكات محدش شايفها.

**ليه فيه سطرين للحركة؟** [[invisible]] بتخفي في لحظتها، فالدرج كان بيختفي من غير ما يتزحلق وهو بيقفل. فوقت القفل بس بنحرّك الاتنين: [[data-[state=closed]:transition-[translate,visibility]]]، والمتصفح بيخلي الإخفا آخر حاجة. ووقت الفتح الحركة على المكان لوحده، عشان الدرج يبقى ظاهر من أول لحظة والـ [[focus()]] يلحق أول لينك.

**السكربت بيغيّر attributes بس:** [[data-state]] و [[aria-expanded]]. وشكل الزرار وهو مفتوح جاي من [[aria-expanded:bg-mint]]. فالكلمة اللي قارئ الشاشة بيقولها هي نفسها اللي الشكل مبني عليها، ومستحيل واحدة تقول مفتوح والتانية مقفول.

| 360 | الحافة الشمال | الحافة اليمين | الـ focus |
|---|---|---|---|
| عربي، مقفول | [[-288]] | 0 | |
| عربي، مفتوح | 0 | 288 | أول لينك: المنيو |
| عربي، بعد Escape | [[-288]] | 0 | رجع لـ ☰ |
| إنجليزي، مقفول | 360 | 648 | |
| إنجليزي، مفتوح | 72 | 360 | أول لينك: المنيو |

وعرض الصفحة 360 في كل الحالات: الدرج المستخبي مبيعملش scroll. و axe ملقاش مشاكل.` },
        { lvl: "متوسط",
          dir: "tw-themes",
          t: R`ثيمات بـ 3 ألوان من نفس الكلاسات`,
          site: 1,
          pic: "tw-themes",
          what: R`«حروف» مدونة متخيلة عن الخط العربي، وفوق فيها تلات زراير: فاتح، وغامق، وورقي. الـ HTML جاهز وفيه الكلاسات كلها ([[bg-bg]] و [[text-fg]] و [[bg-brand]])، بس مفيش ولا لون منهم متعرّف. من غير ما تلمس الـ HTML، عليك:
• [[src/in.css]]: [[@theme inline]] بيربط كل توكن بمتغير خام ([[--bg]] و [[--fg]] و [[--muted]] و [[--card]] و [[--brand]] و [[--on-brand]])، وبعده قيم التلات ثيمات تحت [[[data-theme="..."]]].
• [[js/theme.js]]: الزرار بيغيّر [[data-theme]] على الـ [[<html>]]، والاختيار بيفضل بعد الـ refresh.
من درس [[@theme]].`,
          tree: R`tw-themes/ | فولدر الموقع
  index.html | المدونة، وكل الكلاسات فيها. جاهزة ومتلمسهاش
  src/ | المصدر
    in.css | الربط وقيم التلات ثيمات. انت اللي بتعمله | ثيم رابع يعني سطر هنا، مش تعديل في الصفحات
  js/ | السكربتات
    theme.js | تبديل الثيم وحفظه. انت اللي بتعمله | مربوط في الـ head من غير defer: لازم يشتغل قبل ما الصفحة تترسم
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | الصور
    logo.svg | لوجو الحاء`,
          ready: R`الفولدر فيه المدونة، و [[src/in.css]] فيه سطر Tailwind بس. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مدونة حروف</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
<script src="js/theme.js"></script>
</head>
<body class="bg-bg font-sans text-fg">
<header class="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4">
  <a href="#top" class="text-2xl font-black">حروف</a>
  <div class="ms-auto flex border-2 border-fg" role="group" aria-label="الثيم">
    <button type="button" data-set="light" class="cursor-pointer px-4 py-1 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand aria-pressed:bg-fg aria-pressed:text-bg">فاتح</button>
    <button type="button" data-set="dark" class="cursor-pointer px-4 py-1 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand aria-pressed:bg-fg aria-pressed:text-bg">غامق</button>
    <button type="button" data-set="paper" class="cursor-pointer px-4 py-1 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand aria-pressed:bg-fg aria-pressed:text-bg">ورقي</button>
  </div>
</header>

<main id="top">
  <section class="mx-auto grid max-w-6xl items-center px-4 md:grid-cols-2">
    <p aria-hidden="true" class="-mt-10 h-96 pointer-events-none select-none text-center text-[20rem]/[22rem] font-black text-brand md:order-1 md:-mt-24 md:h-110 md:text-[30rem]/[28rem]">ح</p>
    <div class="pb-10 md:pt-8">
      <h1 class="text-4xl/tight font-black md:text-6xl/tight">مدونة عن الحروف اللي بنشوفها ومبنبصّش عليها</h1>
      <p class="mt-4 max-w-md text-lg text-muted">يافطات، وكراريس، وخطوط على ضهر العربيات. مقال كل حد.</p>
      <a href="#read" class="mt-6 inline-block bg-brand px-7 py-2.5 text-lg font-bold text-on-brand">اقرا آخر مقال</a>
    </div>
  </section>

  <section aria-labelledby="read" class="bg-card">
    <div class="mx-auto max-w-6xl px-4 py-12">
      <h2 id="read" class="text-3xl font-black">اتكتب قريب</h2>
      <ul class="mt-5 grid gap-x-10 md:grid-cols-2">
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ق</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">ليه بنكتب بخط إيدنا لسه؟</a></h3><p class="text-muted">كراسة بـ ١٢ جنيه لسه بتكسب الموبايل في حاجة واحدة. <b class="whitespace-nowrap">٦ دقايق</b></p></div>
        </li>
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ن</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">النقطة اللي كانت هتولّع خناقة</a></h3><p class="text-muted">قصة خطّاط نسي نقطة على يافطة محل، والزباين زادوا. <b class="whitespace-nowrap">٤ دقايق</b></p></div>
        </li>
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ع</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">حرف مبيتنطقش في نص الدنيا</a></h3><p class="text-muted">ليه الأجانب بيحطّوا رقم ٣ مكانه، ومين اللي بدأها. <b class="whitespace-nowrap">٥ دقايق</b></p></div>
        </li>
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ل</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">اليافطات اللي بتختفي</a></h3><p class="text-muted">مشينا في شارع واحد وصوّرنا ٣١ يافطة مكتوبة بالفرشة. <b class="whitespace-nowrap">٨ دقايق</b></p></div>
        </li>
      </ul>
    </div>
  </section>

  <!-- the same classes, but this section always uses the dark theme -->
  <section data-theme="dark" aria-labelledby="night" class="bg-bg text-fg">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-12 gap-y-4 px-4 py-14">
      <p aria-hidden="true" class="text-8xl/none font-black text-brand">ليل</p>
      <div class="max-w-lg">
        <h2 id="night" class="text-3xl font-black">ركن الليل</h2>
        <p class="mt-2 text-lg text-muted">القسم ده غامق دايمًا، مهما كان ثيم الصفحة. فيه المقالات الطويلة اللي بتتقري على السرير.</p>
        <a href="#night" class="mt-4 inline-block bg-brand px-6 py-2 font-bold text-on-brand">افتح الأرشيف</a>
      </div>
    </div>
  </section>
</main>

<footer class="mx-auto max-w-6xl px-4 py-6 text-muted">حروف مدونة متخيلة، وبتتكتب على مهلها.</footer>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

/* هنا @theme inline، وبعده قيم التلات ثيمات */
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect width="64" height="64" fill="#1447e6"/>
<path d="M50 20H22q12 2 18 8-22 2-22 16 0 12 18 12 8 0 14-3" fill="none" stroke="#fff" stroke-width="7"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-themes.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-themes]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر واعمل ملفك.** من الترمنال:

~~~powershell
cd tw-themes
mkdir js
ni js/theme.js
code .
~~~

~~~bash
cd tw-themes
mkdir js
touch js/theme.js
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: الترتيب موجود والصفحة أبيض في أسود.

**٤. ثيم واحد يشتغل الأول.** اكتب [[@theme inline]] وقيم الفاتح تحت [[:root, [data-theme="light"]]]. لما الصفحة تتلوّن زوّد التانيين.

**٥. جرّب من غير سكربت.** من DevTools غيّر [[data-theme]] على الـ [[<html>]] لـ [[dark]] وبعدها [[paper]]. لو الصفحة كلها اتقلبت، الـ CSS خلص. وبص على «ركن الليل» تحت: لازم يفضل غامق في التلاتة.

**٦. دلوقتي [[js/theme.js]].** والـ [[localStorage]] جوه [[try/catch]].

**٧. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`التلات زراير شغالين، والمضغوط باين. و«ركن الليل» [[rgb(21, 24, 31)]] حتى والصفحة ورقي. ولو اخترت ورقي وعملت refresh بتفتح ورقي على طول من غير ومضة. ولو دوّرت في [[index.html]] على [[dark:]] مش هتلاقي ولا واحدة.`,
          sol: R`~~~css src/in.css
@import "tailwindcss";

/* inline: the utility gets var(--bg) itself, not a copy of today's value.
   so a theme that changes --bg anywhere (even on one section) changes bg-bg there */
@theme inline {
  --color-bg: var(--bg);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-card: var(--card);
  --color-brand: var(--brand);
  --color-on-brand: var(--on-brand);
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
}

/* the raw values of each theme */
:root, [data-theme="light"] {
  --bg: #ffffff; --fg: #111318; --muted: #4c5160; --card: #e8ecfb; --brand: #1447e6; --on-brand: #ffffff;
}
[data-theme="dark"] {
  --bg: #15181f; --fg: #f1f3ea; --muted: #b3b9a8; --card: #22262f; --brand: #c6f24e; --on-brand: #15181f;
}
[data-theme="paper"] {
  --bg: #ecdcbb; --fg: #33230f; --muted: #5f4a2c; --card: #f6ebd3; --brand: #9a2f12; --on-brand: #fff6e2;
}
~~~

~~~js js/theme.js
// runs in <head>: put the saved theme on <html> before the page is painted (no flash of the wrong theme)
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* private window or storage blocked */ }
  if (saved) document.documentElement.dataset.theme = saved;

  document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("[data-set]");
    const mark = () => buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.set === document.documentElement.dataset.theme)));
    buttons.forEach(b => b.addEventListener("click", () => {
      document.documentElement.dataset.theme = b.dataset.set;
      try { localStorage.setItem("theme", b.dataset.set); } catch (e) { /* the theme still changes, it just isn't remembered */ }
      mark();
    }));
    mark();
  });
})();
~~~

~~~view 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مدونة حروف</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
<script src="js/theme.js"></script>
</head>
<body class="bg-bg font-sans text-fg">
<header class="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4">
  <a href="#top" class="text-2xl font-black">حروف</a>
  <div class="ms-auto flex border-2 border-fg" role="group" aria-label="الثيم">
    <button type="button" data-set="light" class="cursor-pointer px-4 py-1 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand aria-pressed:bg-fg aria-pressed:text-bg">فاتح</button>
    <button type="button" data-set="dark" class="cursor-pointer px-4 py-1 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand aria-pressed:bg-fg aria-pressed:text-bg">غامق</button>
    <button type="button" data-set="paper" class="cursor-pointer px-4 py-1 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand aria-pressed:bg-fg aria-pressed:text-bg">ورقي</button>
  </div>
</header>

<main id="top">
  <section class="mx-auto grid max-w-6xl items-center px-4 md:grid-cols-2">
    <p aria-hidden="true" class="-mt-10 h-96 pointer-events-none select-none text-center text-[20rem]/[22rem] font-black text-brand md:order-1 md:-mt-24 md:h-110 md:text-[30rem]/[28rem]">ح</p>
    <div class="pb-10 md:pt-8">
      <h1 class="text-4xl/tight font-black md:text-6xl/tight">مدونة عن الحروف اللي بنشوفها ومبنبصّش عليها</h1>
      <p class="mt-4 max-w-md text-lg text-muted">يافطات، وكراريس، وخطوط على ضهر العربيات. مقال كل حد.</p>
      <a href="#read" class="mt-6 inline-block bg-brand px-7 py-2.5 text-lg font-bold text-on-brand">اقرا آخر مقال</a>
    </div>
  </section>

  <section aria-labelledby="read" class="bg-card">
    <div class="mx-auto max-w-6xl px-4 py-12">
      <h2 id="read" class="text-3xl font-black">اتكتب قريب</h2>
      <ul class="mt-5 grid gap-x-10 md:grid-cols-2">
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ق</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">ليه بنكتب بخط إيدنا لسه؟</a></h3><p class="text-muted">كراسة بـ ١٢ جنيه لسه بتكسب الموبايل في حاجة واحدة. <b class="whitespace-nowrap">٦ دقايق</b></p></div>
        </li>
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ن</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">النقطة اللي كانت هتولّع خناقة</a></h3><p class="text-muted">قصة خطّاط نسي نقطة على يافطة محل، والزباين زادوا. <b class="whitespace-nowrap">٤ دقايق</b></p></div>
        </li>
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ع</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">حرف مبيتنطقش في نص الدنيا</a></h3><p class="text-muted">ليه الأجانب بيحطّوا رقم ٣ مكانه، ومين اللي بدأها. <b class="whitespace-nowrap">٥ دقايق</b></p></div>
        </li>
        <li class="flex items-center gap-5 border-t-2 border-fg py-5">
          <span aria-hidden="true" class="grid size-20 shrink-0 place-items-center bg-brand text-5xl/none font-black text-on-brand">ل</span>
          <div><h3 class="text-xl font-bold"><a href="#read" class="hover:text-brand">اليافطات اللي بتختفي</a></h3><p class="text-muted">مشينا في شارع واحد وصوّرنا ٣١ يافطة مكتوبة بالفرشة. <b class="whitespace-nowrap">٨ دقايق</b></p></div>
        </li>
      </ul>
    </div>
  </section>

  <!-- the same classes, but this section always uses the dark theme -->
  <section data-theme="dark" aria-labelledby="night" class="bg-bg text-fg">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-12 gap-y-4 px-4 py-14">
      <p aria-hidden="true" class="text-8xl/none font-black text-brand">ليل</p>
      <div class="max-w-lg">
        <h2 id="night" class="text-3xl font-black">ركن الليل</h2>
        <p class="mt-2 text-lg text-muted">القسم ده غامق دايمًا، مهما كان ثيم الصفحة. فيه المقالات الطويلة اللي بتتقري على السرير.</p>
        <a href="#night" class="mt-4 inline-block bg-brand px-6 py-2 font-bold text-on-brand">افتح الأرشيف</a>
      </div>
    </div>
  </section>
</main>

<footer class="mx-auto max-w-6xl px-4 py-6 text-muted">حروف مدونة متخيلة، وبتتكتب على مهلها.</footer>
</body>
</html>
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (9,120 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-md:28rem;--container-lg:32rem;--container-6xl:72rem;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-5xl:3rem;--text-6xl:3.75rem;--text-8xl:6rem;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.mx-auto{margin-inline:auto}.ms-auto{margin-inline-start:auto}.-mt-10{margin-top:calc(var(--spacing) * -10)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.inline-block{display:inline-block}.size-20{width:calc(var(--spacing) * 20);height:calc(var(--spacing) * 20)}.h-96{height:calc(var(--spacing) * 96)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-lg{max-width:var(--container-lg)}.max-w-md{max-width:var(--container-md)}.shrink-0{flex-shrink:0}.cursor-pointer{cursor:pointer}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-center{align-items:center}.gap-3{gap:calc(var(--spacing) * 3)}.gap-5{gap:calc(var(--spacing) * 5)}.gap-x-10{column-gap:calc(var(--spacing) * 10)}.gap-x-12{column-gap:calc(var(--spacing) * 12)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-fg{border-color:var(--fg)}.bg-bg{background-color:var(--bg)}.bg-brand{background-color:var(--brand)}.bg-card{background-color:var(--card)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.px-7{padding-inline:calc(var(--spacing) * 7)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-5{padding-block:calc(var(--spacing) * 5)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-12{padding-block:calc(var(--spacing) * 12)}.py-14{padding-block:calc(var(--spacing) * 14)}.pb-10{padding-bottom:calc(var(--spacing) * 10)}.text-center{text-align:center}.font-sans{font-family:Segoe UI,Tahoma,system-ui,sans-serif}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl\/tight{font-size:var(--text-4xl);line-height:var(--leading-tight)}.text-5xl\/none{font-size:var(--text-5xl);line-height:1}.text-8xl\/none{font-size:var(--text-8xl);line-height:1}.text-\[20rem\]\/\[22rem\]{font-size:20rem;line-height:22rem}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-nowrap{white-space:nowrap}.text-brand{color:var(--brand)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-on-brand{color:var(--on-brand)}.select-none{-webkit-user-select:none;user-select:none}@media (hover:hover){.hover\:text-brand:hover{color:var(--brand)}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-3:focus-visible{outline-offset:3px}.focus-visible\:outline-brand:focus-visible{outline-color:var(--brand)}.aria-pressed\:bg-fg[aria-pressed=true]{background-color:var(--fg)}.aria-pressed\:text-bg[aria-pressed=true]{color:var(--bg)}@media (min-width:48rem){.md\:order-1{order:1}.md\:-mt-24{margin-top:calc(var(--spacing) * -24)}.md\:h-110{height:calc(var(--spacing) * 110)}.md\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\:pt-8{padding-top:calc(var(--spacing) * 8)}.md\:text-6xl\/tight{font-size:var(--text-6xl);line-height:var(--leading-tight)}.md\:text-\[30rem\]\/\[28rem\]{font-size:30rem;line-height:28rem}}}:root,[data-theme=light]{--bg:#fff;--fg:#111318;--muted:#4c5160;--card:#e8ecfb;--brand:#1447e6;--on-brand:#fff}[data-theme=dark]{--bg:#15181f;--fg:#f1f3ea;--muted:#b3b9a8;--card:#22262f;--brand:#c6f24e;--on-brand:#15181f}[data-theme=paper]{--bg:#ecdcbb;--fg:#33230f;--muted:#5f4a2c;--card:#f6ebd3;--brand:#9a2f12;--on-brand:#fff6e2}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
~~~

**هتشوف إيه:** حرف حاء عملاق أزرق على أبيض. «غامق» بيخليه ليموني على كحلي، و«ورقي» بيخليه طوبي على لون ورق قديم. وتحت «ركن الليل» مبيتغيّرش في التلاتة.

**الكلاسات واحدة والقيم بتتغير:** [[bg-bg]] مكتوبة مرة في الـ HTML. اللي بيتبدل هو [[--bg]] تحت [[[data-theme="dark"]]] وإخواتها. فمفيش [[dark:]] على كل عنصر، والثيم الرابع سطر واحد.

**ليه [[inline]]؟** دي أهم كلمة في المشروع. ولما تبص على «ركن الليل» هتفهمها، لأن عليه [[data-theme="dark"]] لوحده جوه صفحة ممكن تبقى ورقي:

- من غير [[inline]] الكلاس بيبقى [[var(--color-bg)]]، و [[--color-bg]] اتحسبت مرة واحدة فوق على الـ [[<html>]] بلون الصفحة. القسم غيّر [[--bg]] عنده، بس محدش بيسأل عليها.
- مع [[inline]] الكلاس نفسه بيبقى [[var(--bg)]]، فبيسأل عن [[--bg]] من مكان العنصر.

| ثيم الصفحة | لون الصفحة | ركن الليل بـ [[inline]] | ركن الليل من غيرها |
|---|---|---|---|
| light | rgb(255, 255, 255) | rgb(21, 24, 31) | rgb(255, 255, 255) |
| dark | rgb(21, 24, 31) | rgb(21, 24, 31) | rgb(21, 24, 31) |
| paper | rgb(236, 220, 187) | rgb(21, 24, 31) | rgb(236, 220, 187) |

ومن غيرها الصفحة نفسها شغالة عادي في التلات ثيمات، فالغلطة مش هتبان غير لما تحط ثيم جوه ثيم.

**[[on-brand]]:** لون الكلام اللي فوق البراند. الأزرق والطوبي محتاجين كلام فاتح، والليموني محتاج كلام غامق. لو كتبت [[text-white]] على الزرار، الثيم الغامق كان هيطلع أبيض على ليموني.

**الحفظ:** [[localStorage]] ممكن يرمي error لو المتصفح مانع التخزين. جرّبناه ممنوع: الضغط على «غامق» اشتغل، ومفيش errors، والاختيار بس هو اللي مبيتحفظش. وده شغل الـ [[try/catch]].

**من غير [[defer]]:** السكربت في الـ [[<head>]] وبيحط الثيم قبل ما أول حاجة تترسم. لو أجّلته، اللي مختار غامق هيشوف ومضة بيضا مع كل صفحة. والزراير لسه مش موجودة في اللحظة دي، فشغلها مستني [[DOMContentLoaded]].

و axe ملقاش مشاكل، والتباين اتقاس في التلات ثيمات ومفيش كلام أقل من 4.5.` },
        { lvl: "متوسط",
          dir: "tw-admin",
          t: R`لوحة طلبات RTL بشارات حالة`,
          site: 1,
          pic: "tw-admin",
          what: R`لوحة أدمن لمحل «ورد البلد» (متخيل). المنيو والرسم البياني والتلاجة جاهزين، والأرقام والجدول طالعين HTML سادة. عليك:
• توكنز الحالات في [[src/in.css]]، وكلاس واحد [[badge]] بـ [[@utility]]، ولون كل حالة من [[data-status]].
• الأربع أرقام صف واحد بيتقسم لوحده بـ auto-fit.
• الجدول: كلاساته، و [[scope="col"]]، وصندوق بيتسحب جواه على الموبايل.
• كل حالة جوه [[<span class="badge" data-status="...">]]: [[paid]] اتدفع، و [[pending]] مستني الدفع، و [[shipped]] في الطريق، و [[cancelled]] اتلغى.
من دروس [[@theme]] و [[arbitrary values]]، والجداول من كورس HTML.`,
          tree: R`tw-admin/ | فولدر الموقع
  index.html | اللوحة. انت بتزوّد كلاسات الأرقام والجدول وشارات الحالة
  src/ | المصدر
    in.css | الهوية جاهزة. انت بتزوّد ألوان الحالات وكلاس badge | شكل الشارة مكتوب مرة واحدة لكل صفحات اللوحة
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | الصور
    peony.svg | صورة البوكيه، ومعاها tulip و sun و daisy و iris
    hero.svg | الوردة اللي في المنيو
    logo.svg | لوجو المحل`,
          ready: R`الفولدر فيه اللوحة، ناقصها كلاسات الأرقام والجدول، وفي [[src/in.css]] مكانين مستنيينك. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ورد البلد: طلبات النهارده</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-ink lg:grid lg:min-h-screen lg:grid-cols-[13rem_1fr]">
<header class="relative overflow-hidden bg-side text-white max-lg:flex max-lg:items-center max-lg:gap-4 max-lg:px-4 max-lg:py-2 lg:p-4">
  <p class="flex items-center gap-3 text-xl font-black whitespace-nowrap"><img src="images/logo.svg" alt="" width="80" height="80" class="size-10">ورد البلد</p>
  <nav aria-label="الأقسام" class="max-lg:ms-auto max-lg:overflow-x-auto lg:mt-6">
    <ul class="flex gap-1 lg:flex-col">
      <li><a href="#orders" aria-current="page" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M4 6h16v14H4zM8 6V3h8v3M8 12h8M8 16h5"/></svg><span class="max-sm:sr-only">الطلبات</span></a></li>
      <li><a href="#top" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M12 21v-9M12 12c-6 0-7-8 0-9 7 1 6 9 0 9zM12 18c-2-3-5-3-6-2 1 3 4 4 6 2z"/></svg><span class="max-sm:sr-only">البوكيهات</span></a></li>
      <li><a href="#top" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 4v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg><span class="max-sm:sr-only">التوصيل</span></a></li>
      <li><a href="#top" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-9 14-9 14 0M17 4a4 4 0 0 1 0 7M18 14c3 1 4 4 4 7"/></svg><span class="max-sm:sr-only">العملا</span></a></li>
    </ul>
  </nav>
  <img src="images/hero.svg" alt="" width="80" height="80" class="absolute -bottom-14 -start-14 hidden w-64 max-w-none lg:block">
</header>

<main id="top" class="min-w-0 space-y-4 p-4 lg:p-6">
      <div class="flex flex-wrap items-center gap-3">
        <h1 class="text-3xl font-black">الطلبات النهارده</h1>
        <p class="text-soft">الجمعة، والمحل مفتوح لحد ١١</p>
        <a href="#orders" class="ms-auto rounded-lg bg-brand px-5 py-2 font-bold text-white hover:bg-brand-ink">طلب جديد</a>
      </div>

      <!-- الأرقام الأربعة -->
      <ul>
        <li><p>طلبات النهارده</p><p>٣٢</p><p>١٢ أقل من الخميس</p></li>
        <li><p>اتدفعت</p><p>٢٤</p><p>١١٬٤٠٠ جنيه</p></li>
        <li><p>مستنية الدفع</p><p>٦</p><p>أقدمهم من ٣ ساعات</p></li>
        <li><p>اتلغت</p><p>٢</p><p>الاتنين عنوان غلط</p></li>
      </ul>

    <div class="grid gap-4 xl:grid-cols-[1fr_17rem]">
      <section aria-labelledby="orders-t" id="orders" class="min-w-0 overflow-hidden rounded-xl bg-white">
        <h2 id="orders-t" class="p-4 text-xl font-black">آخر الطلبات</h2>
        <table>
          <thead>
            <tr><th>الطلب</th><th>البوكيه</th><th>العميل</th><th>المنطقة</th><th>المبلغ</th><th>الحالة</th></tr>
          </thead>
          <tbody>
            <tr><td>١٠٤٨</td><td><span><img src="images/peony.svg" alt="" width="80" height="80">بوكيه فاوانيا</span></td><td>هالة سمير</td><td>المعادي</td><td>٦٥٠ ج</td><td>اتدفع</td></tr>
            <tr><td>١٠٤٧</td><td><span><img src="images/tulip.svg" alt="" width="80" height="80">٢٠ توليب</span></td><td>مروان فتحي</td><td>الدقي</td><td>٤٢٠ ج</td><td>مستني الدفع</td></tr>
            <tr><td>١٠٤٦</td><td><span><img src="images/sun.svg" alt="" width="80" height="80">عبّاد شمس</span></td><td>نادية عادل</td><td>شبرا</td><td>١٨٠ ج</td><td>في الطريق</td></tr>
            <tr><td>١٠٤٥</td><td><span><img src="images/daisy.svg" alt="" width="80" height="80">سلة مارجريت</span></td><td>طارق منير</td><td>حلوان</td><td>٢٥٠ ج</td><td>اتلغى</td></tr>
            <tr><td>١٠٤٤</td><td><span><img src="images/iris.svg" alt="" width="80" height="80">بوكيه سوسن</span></td><td>سلمى رؤوف</td><td>مصر الجديدة</td><td>٣٨٠ ج</td><td>اتدفع</td></tr>
            <tr><td>١٠٤٣</td><td><span><img src="images/peony.svg" alt="" width="80" height="80">فاوانيا وتوليب</span></td><td>عمرو زكي</td><td>المقطم</td><td>٨٩٠ ج</td><td>في الطريق</td></tr>
            <tr><td>١٠٤٢</td><td><span><img src="images/sun.svg" alt="" width="80" height="80">بوكيه تخرّج</span></td><td>دنيا شاكر</td><td>فيصل</td><td>٣١٠ ج</td><td>اتدفع</td></tr>
          </tbody>
          </table>
      </section>

      <div class="grid content-start gap-4 sm:max-xl:grid-cols-2">
        <section aria-labelledby="week" class="rounded-xl bg-white p-4">
          <h2 id="week" class="text-xl font-black">الأسبوع</h2>
          <svg viewBox="0 0 280 150" class="mt-2 w-full" role="img" aria-label="الطلبات كل يوم: أعلى يوم الخميس بـ ٤٤ طلب، وأقل يوم الاتنين بـ ١٥">
            <rect x="246" y="76.4" width="28" height="39.6" rx="4" class="fill-petal"/><text x="260" y="70.4" text-anchor="middle" class="fill-ink text-xs font-bold">١٨</text><text x="260" y="136" text-anchor="middle" class="fill-ink text-[10px]">السبت</text>
            <rect x="206" y="63.2" width="28" height="52.8" rx="4" class="fill-petal"/><text x="220" y="57.2" text-anchor="middle" class="fill-ink text-xs font-bold">٢٤</text><text x="220" y="136" text-anchor="middle" class="fill-ink text-[10px]">الحد</text>
            <rect x="166" y="83" width="28" height="33.0" rx="4" class="fill-petal"/><text x="180" y="77" text-anchor="middle" class="fill-ink text-xs font-bold">١٥</text><text x="180" y="136" text-anchor="middle" class="fill-ink text-[10px]">الاتنين</text>
            <rect x="126" y="69.8" width="28" height="46.2" rx="4" class="fill-petal"/><text x="140" y="63.8" text-anchor="middle" class="fill-ink text-xs font-bold">٢١</text><text x="140" y="136" text-anchor="middle" class="fill-ink text-[10px]">التلات</text>
            <rect x="86" y="52.2" width="28" height="63.8" rx="4" class="fill-petal"/><text x="100" y="46.2" text-anchor="middle" class="fill-ink text-xs font-bold">٢٩</text><text x="100" y="136" text-anchor="middle" class="fill-ink text-[10px]">الأربع</text>
            <rect x="46" y="19.2" width="28" height="96.8" rx="4" class="fill-brand"/><text x="60" y="13.2" text-anchor="middle" class="fill-ink text-xs font-bold">٤٤</text><text x="60" y="136" text-anchor="middle" class="fill-ink text-[10px]">الخميس</text>
            <rect x="6" y="45.6" width="28" height="70.4" rx="4" class="fill-petal"/><text x="20" y="39.6" text-anchor="middle" class="fill-ink text-xs font-bold">٣٢</text><text x="20" y="136" text-anchor="middle" class="fill-ink text-[10px]">الجمعة</text>
          </svg>
        </section>
        <section aria-labelledby="low" class="rounded-xl bg-side p-4 text-white">
          <h2 id="low" class="text-xl font-black">بيخلص من التلاجة</h2>
          <ul class="mt-2 divide-y divide-white/20">
            <li class="flex py-2">فاوانيا <b class="ms-auto">٩ عيدان</b></li>
            <li class="flex py-2">سوسن أزرق <b class="ms-auto">١٤ عود</b></li>
            <li class="flex py-2">شريط ساتان <b class="ms-auto">بكرة</b></li>
          </ul>
        </section>
      </div>
    </div>
</main>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #f1f4ee;
  --color-ink: #12251c;
  --color-soft: #4f6157;
  --color-line: #d5ddd2;
  --color-side: #12372a;
  --color-petal: #f7c6d5;
  --color-brand: #c2255c;     --color-brand-ink: #8f1545;

  /* ١. هنا ألوان الحالات: ok و warn و danger، كل واحد معاه -soft و -ink، و info-soft و info-ink */
}

/* ٢. وهنا @utility badge، وبعده لون كل data-status */
~~~

~~~svg images/peony.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<path d="M40 40V78" fill="none" stroke="#2f7d4f" stroke-width="5" stroke-linecap="round" /><path d="M40 66c-4-14-14-16-22-14 2 10 10 16 22 14zM40 60c4-12 12-14 20-12-2 9-9 14-20 12z" fill="#2f7d4f"/>
<ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(0 40 34)"/><ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(51.42857142857143 40 34)"/><ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(102.85714285714286 40 34)"/><ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(154.28571428571428 40 34)"/><ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(205.71428571428572 40 34)"/><ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(257.14285714285717 40 34)"/><ellipse cx="40" cy="21" rx="11" ry="14" fill="#f29ab8" transform="rotate(308.57142857142856 40 34)"/>
<ellipse cx="40" cy="27" rx="8" ry="10" fill="#d6336c" transform="rotate(0 40 34)"/><ellipse cx="40" cy="27" rx="8" ry="10" fill="#d6336c" transform="rotate(60 40 34)"/><ellipse cx="40" cy="27" rx="8" ry="10" fill="#d6336c" transform="rotate(120 40 34)"/><ellipse cx="40" cy="27" rx="8" ry="10" fill="#d6336c" transform="rotate(180 40 34)"/><ellipse cx="40" cy="27" rx="8" ry="10" fill="#d6336c" transform="rotate(240 40 34)"/><ellipse cx="40" cy="27" rx="8" ry="10" fill="#d6336c" transform="rotate(300 40 34)"/>
<circle cx="40" cy="34" r="7" fill="#8f1545"/>
</svg>
~~~

~~~svg images/tulip.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<path d="M40 40V78" fill="none" stroke="#2f7d4f" stroke-width="5" stroke-linecap="round" /><path d="M40 66c-4-14-14-16-22-14 2 10 10 16 22 14zM40 60c4-12 12-14 20-12-2 9-9 14-20 12z" fill="#2f7d4f"/>
<path d="M22 18l9 9 9-15 9 15 9-9c4 24-4 36-18 36S18 42 22 18z" fill="#e4572e"/>
<path d="M40 12l9 15c2 12-2 22-9 27-7-5-11-15-9-27z" fill="#ff8a5c"/>
</svg>
~~~

~~~svg images/sun.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<path d="M40 40V78" fill="none" stroke="#2f7d4f" stroke-width="5" stroke-linecap="round" /><path d="M40 66c-4-14-14-16-22-14 2 10 10 16 22 14zM40 60c4-12 12-14 20-12-2 9-9 14-20 12z" fill="#2f7d4f"/>
<ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(0 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(30 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(60 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(90 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(120 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(150 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(180 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(210 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(240 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(270 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(300 40 34)"/><ellipse cx="40" cy="19" rx="5" ry="12" fill="#f4b400" transform="rotate(330 40 34)"/>
<circle cx="40" cy="34" r="12" fill="#6b3f16"/>
</svg>
~~~

~~~svg images/daisy.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<path d="M40 40V78" fill="none" stroke="#2f7d4f" stroke-width="5" stroke-linecap="round" /><path d="M40 66c-4-14-14-16-22-14 2 10 10 16 22 14zM40 60c4-12 12-14 20-12-2 9-9 14-20 12z" fill="#2f7d4f"/>
<ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(0 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(32.72727272727273 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(65.45454545454545 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(98.18181818181819 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(130.9090909090909 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(163.63636363636363 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(196.36363636363637 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(229.0909090909091 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(261.8181818181818 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(294.54545454545456 40 34)"/><ellipse cx="40" cy="20" rx="4.5" ry="12" fill="#ffffff" transform="rotate(327.27272727272725 40 34)"/>
<circle cx="40" cy="34" r="9" fill="#f4b400"/>
</svg>
~~~

~~~svg images/iris.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<path d="M40 40V78" fill="none" stroke="#2f7d4f" stroke-width="5" stroke-linecap="round" /><path d="M40 66c-4-14-14-16-22-14 2 10 10 16 22 14zM40 60c4-12 12-14 20-12-2 9-9 14-20 12z" fill="#2f7d4f"/>
<path d="M40 34C20 30 12 40 16 54c12 0 22-8 24-20zM40 34c20-4 28 6 24 20-12 0-22-8-24-20z" fill="#3d6fd1"/>
<path d="M40 38C26 24 30 10 40 4c10 6 14 20 0 34z" fill="#7ea4ee"/>
</svg>
~~~

~~~svg images/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(0 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(40 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(80 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(120 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(160 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(200 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(240 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(280 40 40)"/><ellipse cx="40" cy="20" rx="8" ry="18" fill="#1d5741" transform="rotate(320 40 40)"/>
<circle cx="40" cy="40" r="9" fill="#f29ab8"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
<rect x="0" y="0" width="80" height="80" fill="#d6336c" rx="18"/>
<ellipse cx="40" cy="26" rx="9" ry="15" fill="#fff" transform="rotate(0 40 40)"/><ellipse cx="40" cy="26" rx="9" ry="15" fill="#fff" transform="rotate(60 40 40)"/><ellipse cx="40" cy="26" rx="9" ry="15" fill="#fff" transform="rotate(120 40 40)"/><ellipse cx="40" cy="26" rx="9" ry="15" fill="#fff" transform="rotate(180 40 40)"/><ellipse cx="40" cy="26" rx="9" ry="15" fill="#fff" transform="rotate(240 40 40)"/><ellipse cx="40" cy="26" rx="9" ry="15" fill="#fff" transform="rotate(300 40 40)"/>
<circle cx="40" cy="40" r="8" fill="#12372a"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-admin.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-admin]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر.** من الترمنال:

~~~powershell
cd tw-admin
code .
~~~

~~~bash
cd tw-admin
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: المنيو الأخضر والرسم البياني مظبوطين، والأرقام تحت بعض والجدول مكركب.

**٤. الشارة قبل أي حاجة.** ألوان الحالات، وبعدها [[@utility badge]]، وبعدها سطر لكل [[data-status]]. جرّبها على أول سطر في الجدول.

**٥. الأرقام،** وبعدها الجدول خانة خانة. وسيب صندوق السحب للآخر.

**٦. افتحها على 360.** لو الصفحة كلها بتتسحب بالعرض، الصندوق اللي حوالين الجدول ناقصه [[overflow-x-auto]].

**٧. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 360 الصفحة عرضها 360 ومبتتسحبش، والجدول بس 704 بيتسحب جوه 328. ولو غيّرت [[data-status="pending"]] لـ [[paid]] من DevTools، اللون بيتغير لوحده من غير ما تلمس كلاس. والجدول بيتسحب بأسهم الكيبورد لما توصله بـ Tab. و axe مبيطلّعش ولا مشكلة (ولا [[landmark-unique]]).`,
          sol: R`~~~css src/in.css
@import "tailwindcss";

@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #f1f4ee;
  --color-ink: #12251c;
  --color-soft: #4f6157;
  --color-line: #d5ddd2;
  --color-side: #12372a;
  --color-petal: #f7c6d5;
  --color-brand: #c2255c;     --color-brand-ink: #8f1545;

  --color-ok: #1b7a43;        --color-ok-soft: #d3f0dd;      --color-ok-ink: #0e4a27;
  --color-warn: #a65300;      --color-warn-soft: #ffe8c2;    --color-warn-ink: #663300;
  --color-danger: #b42318;    --color-danger-soft: #fddcd8;  --color-danger-ink: #74150e;
  --color-info-soft: #d8e6fb; --color-info-ink: #173f80;
}

/* one status badge, four looks: the HTML says what the status IS (data-status), the CSS decides how it looks */
@utility badge {
  display: inline-block;
  border-radius: 9999px;
  padding: 0.125rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 700;
  white-space: nowrap;
}
@layer components {
  .badge[data-status="paid"]      { background: var(--color-ok-soft);     color: var(--color-ok-ink); }
  .badge[data-status="pending"]   { background: var(--color-warn-soft);   color: var(--color-warn-ink); }
  .badge[data-status="shipped"]   { background: var(--color-info-soft);   color: var(--color-info-ink); }
  .badge[data-status="cancelled"] { background: var(--color-danger-soft); color: var(--color-danger-ink); }
}
~~~

~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ورد البلد: طلبات النهارده</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-ink lg:grid lg:min-h-screen lg:grid-cols-[13rem_1fr]">
<header class="relative overflow-hidden bg-side text-white max-lg:flex max-lg:items-center max-lg:gap-4 max-lg:px-4 max-lg:py-2 lg:p-4">
  <p class="flex items-center gap-3 text-xl font-black whitespace-nowrap"><img src="images/logo.svg" alt="" width="80" height="80" class="size-10">ورد البلد</p>
  <nav aria-label="الأقسام" class="max-lg:ms-auto max-lg:overflow-x-auto lg:mt-6">
    <ul class="flex gap-1 lg:flex-col">
      <li><a href="#orders" aria-current="page" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M4 6h16v14H4zM8 6V3h8v3M8 12h8M8 16h5"/></svg><span class="max-sm:sr-only">الطلبات</span></a></li>
      <li><a href="#top" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M12 21v-9M12 12c-6 0-7-8 0-9 7 1 6 9 0 9zM12 18c-2-3-5-3-6-2 1 3 4 4 6 2z"/></svg><span class="max-sm:sr-only">البوكيهات</span></a></li>
      <li><a href="#top" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 4v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg><span class="max-sm:sr-only">التوصيل</span></a></li>
      <li><a href="#top" class="flex items-center gap-3 rounded-lg px-3 py-2 font-semibold hover:bg-white/10 aria-[current=page]:bg-petal aria-[current=page]:text-side"><svg viewBox="0 0 24 24" class="size-6 fill-none stroke-current stroke-2" aria-hidden="true"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-9 14-9 14 0M17 4a4 4 0 0 1 0 7M18 14c3 1 4 4 4 7"/></svg><span class="max-sm:sr-only">العملا</span></a></li>
    </ul>
  </nav>
  <img src="images/hero.svg" alt="" width="80" height="80" class="absolute -bottom-14 -start-14 hidden w-64 max-w-none lg:block">
</header>

<main id="top" class="min-w-0 space-y-4 p-4 lg:p-6">
      <div class="flex flex-wrap items-center gap-3">
        <h1 class="text-3xl font-black">الطلبات النهارده</h1>
        <p class="text-soft">الجمعة، والمحل مفتوح لحد ١١</p>
        <a href="#orders" class="ms-auto rounded-lg bg-brand px-5 py-2 font-bold text-white hover:bg-brand-ink">طلب جديد</a>
      </div>

      <!-- الأرقام الأربعة -->
      <ul class="grid grid-cols-[repeat(auto-fit,minmax(min(12rem,100%),1fr))] gap-px overflow-hidden rounded-xl bg-line">
        <li class="bg-white p-4"><p>طلبات النهارده</p><p class="text-4xl font-black">٣٢</p><p class="text-sm text-soft">١٢ أقل من الخميس</p></li>
        <li class="bg-white p-4"><p>اتدفعت</p><p class="text-4xl font-black text-ok">٢٤</p><p class="text-sm text-soft">١١٬٤٠٠ جنيه</p></li>
        <li class="bg-white p-4"><p>مستنية الدفع</p><p class="text-4xl font-black text-warn">٦</p><p class="text-sm text-soft">أقدمهم من ٣ ساعات</p></li>
        <li class="bg-white p-4"><p>اتلغت</p><p class="text-4xl font-black text-danger">٢</p><p class="text-sm text-soft">الاتنين عنوان غلط</p></li>
      </ul>

    <div class="grid gap-4 xl:grid-cols-[1fr_17rem]">
      <section aria-labelledby="orders-t" id="orders" class="min-w-0 overflow-hidden rounded-xl bg-white">
        <h2 id="orders-t" class="p-4 text-xl font-black">آخر الطلبات</h2>
        <!-- the table scrolls inside its own box on a phone; the page does not -->
        <div class="overflow-x-auto focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand" tabindex="0" role="region" aria-label="جدول الطلبات، بيتسحب بالعرض">
          <table class="w-full min-w-[44rem]">
            <thead class="bg-page text-sm">
              <tr><th scope="col" class="px-4 py-2 text-start font-semibold">الطلب</th><th scope="col" class="px-4 py-2 text-start font-semibold">البوكيه</th><th scope="col" class="px-4 py-2 text-start font-semibold">العميل</th><th scope="col" class="px-4 py-2 text-start font-semibold">المنطقة</th><th scope="col" class="px-4 py-2 text-start font-semibold">المبلغ</th><th scope="col" class="px-4 py-2 text-start font-semibold">الحالة</th></tr>
            </thead>
            <tbody class="divide-y divide-line">
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٨</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/peony.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">بوكيه فاوانيا</span></td><td class="px-4 py-3">هالة سمير</td><td class="px-4 py-3">المعادي</td><td class="px-4 py-3 tabular-nums">٦٥٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="paid">اتدفع</span></td></tr>
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٧</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/tulip.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">٢٠ توليب</span></td><td class="px-4 py-3">مروان فتحي</td><td class="px-4 py-3">الدقي</td><td class="px-4 py-3 tabular-nums">٤٢٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="pending">مستني الدفع</span></td></tr>
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٦</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/sun.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">عبّاد شمس</span></td><td class="px-4 py-3">نادية عادل</td><td class="px-4 py-3">شبرا</td><td class="px-4 py-3 tabular-nums">١٨٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="shipped">في الطريق</span></td></tr>
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٥</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/daisy.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">سلة مارجريت</span></td><td class="px-4 py-3">طارق منير</td><td class="px-4 py-3">حلوان</td><td class="px-4 py-3 tabular-nums">٢٥٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="cancelled">اتلغى</span></td></tr>
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٤</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/iris.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">بوكيه سوسن</span></td><td class="px-4 py-3">سلمى رؤوف</td><td class="px-4 py-3">مصر الجديدة</td><td class="px-4 py-3 tabular-nums">٣٨٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="paid">اتدفع</span></td></tr>
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٣</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/peony.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">فاوانيا وتوليب</span></td><td class="px-4 py-3">عمرو زكي</td><td class="px-4 py-3">المقطم</td><td class="px-4 py-3 tabular-nums">٨٩٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="shipped">في الطريق</span></td></tr>
              <tr><td class="px-4 py-3 font-bold tabular-nums">١٠٤٢</td><td class="px-4 py-3"><span class="flex items-center gap-3"><img src="images/sun.svg" alt="" width="80" height="80" class="size-10 rounded-lg bg-petal">بوكيه تخرّج</span></td><td class="px-4 py-3">دنيا شاكر</td><td class="px-4 py-3">فيصل</td><td class="px-4 py-3 tabular-nums">٣١٠ ج</td><td class="px-4 py-3"><span class="badge" data-status="paid">اتدفع</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <div class="grid content-start gap-4 sm:max-xl:grid-cols-2">
        <section aria-labelledby="week" class="rounded-xl bg-white p-4">
          <h2 id="week" class="text-xl font-black">الأسبوع</h2>
          <svg viewBox="0 0 280 150" class="mt-2 w-full" role="img" aria-label="الطلبات كل يوم: أعلى يوم الخميس بـ ٤٤ طلب، وأقل يوم الاتنين بـ ١٥">
            <rect x="246" y="76.4" width="28" height="39.6" rx="4" class="fill-petal"/><text x="260" y="70.4" text-anchor="middle" class="fill-ink text-xs font-bold">١٨</text><text x="260" y="136" text-anchor="middle" class="fill-ink text-[10px]">السبت</text>
            <rect x="206" y="63.2" width="28" height="52.8" rx="4" class="fill-petal"/><text x="220" y="57.2" text-anchor="middle" class="fill-ink text-xs font-bold">٢٤</text><text x="220" y="136" text-anchor="middle" class="fill-ink text-[10px]">الحد</text>
            <rect x="166" y="83" width="28" height="33.0" rx="4" class="fill-petal"/><text x="180" y="77" text-anchor="middle" class="fill-ink text-xs font-bold">١٥</text><text x="180" y="136" text-anchor="middle" class="fill-ink text-[10px]">الاتنين</text>
            <rect x="126" y="69.8" width="28" height="46.2" rx="4" class="fill-petal"/><text x="140" y="63.8" text-anchor="middle" class="fill-ink text-xs font-bold">٢١</text><text x="140" y="136" text-anchor="middle" class="fill-ink text-[10px]">التلات</text>
            <rect x="86" y="52.2" width="28" height="63.8" rx="4" class="fill-petal"/><text x="100" y="46.2" text-anchor="middle" class="fill-ink text-xs font-bold">٢٩</text><text x="100" y="136" text-anchor="middle" class="fill-ink text-[10px]">الأربع</text>
            <rect x="46" y="19.2" width="28" height="96.8" rx="4" class="fill-brand"/><text x="60" y="13.2" text-anchor="middle" class="fill-ink text-xs font-bold">٤٤</text><text x="60" y="136" text-anchor="middle" class="fill-ink text-[10px]">الخميس</text>
            <rect x="6" y="45.6" width="28" height="70.4" rx="4" class="fill-petal"/><text x="20" y="39.6" text-anchor="middle" class="fill-ink text-xs font-bold">٣٢</text><text x="20" y="136" text-anchor="middle" class="fill-ink text-[10px]">الجمعة</text>
          </svg>
        </section>
        <section aria-labelledby="low" class="rounded-xl bg-side p-4 text-white">
          <h2 id="low" class="text-xl font-black">بيخلص من التلاجة</h2>
          <ul class="mt-2 divide-y divide-white/20">
            <li class="flex py-2">فاوانيا <b class="ms-auto">٩ عيدان</b></li>
            <li class="flex py-2">سوسن أزرق <b class="ms-auto">١٤ عود</b></li>
            <li class="flex py-2">شريط ساتان <b class="ms-auto">بكرة</b></li>
          </ul>
        </section>
      </div>
    </div>
</main>
</body>
</html>
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (12,623 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--font-weight-semibold:600;--font-weight-bold:700;--font-weight-black:900;--radius-lg:.5rem;--radius-xl:.75rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-page:#f1f4ee;--color-ink:#12251c;--color-soft:#4f6157;--color-line:#d5ddd2;--color-side:#12372a;--color-petal:#f7c6d5;--color-brand:#c2255c;--color-brand-ink:#8f1545;--color-ok:#1b7a43;--color-ok-soft:#d3f0dd;--color-ok-ink:#0e4a27;--color-warn:#a65300;--color-warn-soft:#ffe8c2;--color-warn-ink:#630;--color-danger:#b42318;--color-danger-soft:#fddcd8;--color-danger-ink:#74150e;--color-info-soft:#d8e6fb;--color-info-ink:#173f80}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components{.badge[data-status=paid]{background:var(--color-ok-soft);color:var(--color-ok-ink)}.badge[data-status=pending]{background:var(--color-warn-soft);color:var(--color-warn-ink)}.badge[data-status=shipped]{background:var(--color-info-soft);color:var(--color-info-ink)}.badge[data-status=cancelled]{background:var(--color-danger-soft);color:var(--color-danger-ink)}}@layer utilities{.absolute{position:absolute}.relative{position:relative}.-start-14{inset-inline-start:calc(var(--spacing) * -14)}.-bottom-14{bottom:calc(var(--spacing) * -14)}.ms-auto{margin-inline-start:auto}.mt-2{margin-top:calc(var(--spacing) * 2)}.badge{white-space:nowrap;border-radius:9999px;padding:.125rem .75rem;font-size:.875rem;font-weight:700;display:inline-block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.table{display:table}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.w-64{width:calc(var(--spacing) * 64)}.w-full{width:100%}.max-w-none{max-width:none}.min-w-0{min-width:0}.min-w-\[44rem\]{min-width:44rem}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.grid-cols-\[repeat\(auto-fit\,minmax\(min\(12rem\,100\%\)\,1fr\)\)\]{grid-template-columns:repeat(auto-fit,minmax(min(12rem,100%),1fr))}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.items-center{align-items:center}.gap-1{gap:var(--spacing)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-px{gap:1px}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-line>:not(:last-child)){border-color:var(--color-line)}:where(.divide-white\/20>:not(:last-child)){border-color:#fff3}@supports (color:color-mix(in lab, red, red)){:where(.divide-white\/20>:not(:last-child)){border-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.rounded-lg{border-radius:var(--radius-lg)}.rounded-xl{border-radius:var(--radius-xl)}.bg-brand{background-color:var(--color-brand)}.bg-line{background-color:var(--color-line)}.bg-page{background-color:var(--color-page)}.bg-petal{background-color:var(--color-petal)}.bg-side{background-color:var(--color-side)}.bg-white{background-color:var(--color-white)}.fill-brand{fill:var(--color-brand)}.fill-ink{fill:var(--color-ink)}.fill-none{fill:none}.fill-petal{fill:var(--color-petal)}.stroke-current{stroke:currentColor}.stroke-2{stroke-width:2px}.p-4{padding:calc(var(--spacing) * 4)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-3{padding-block:calc(var(--spacing) * 3)}.text-start{text-align:start}.font-sans{font-family:var(--font-sans)}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\[10px\]{font-size:10px}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-nowrap{white-space:nowrap}.text-danger{color:var(--color-danger)}.text-ink{color:var(--color-ink)}.text-ok{color:var(--color-ok)}.text-soft{color:var(--color-soft)}.text-warn{color:var(--color-warn)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}@media (hover:hover){.hover\:bg-brand-ink:hover{background-color:var(--color-brand-ink)}.hover\:bg-white\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\:bg-white\/10:hover{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:-outline-offset-3:focus-visible{outline-offset:calc(3px * -1)}.focus-visible\:outline-brand:focus-visible{outline-color:var(--color-brand)}.aria-\[current\=page\]\:bg-petal[aria-current=page]{background-color:var(--color-petal)}.aria-\[current\=page\]\:text-side[aria-current=page]{color:var(--color-side)}@media not all and (min-width:64rem){.max-lg\:ms-auto{margin-inline-start:auto}.max-lg\:flex{display:flex}.max-lg\:items-center{align-items:center}.max-lg\:gap-4{gap:calc(var(--spacing) * 4)}.max-lg\:overflow-x-auto{overflow-x:auto}.max-lg\:px-4{padding-inline:calc(var(--spacing) * 4)}.max-lg\:py-2{padding-block:calc(var(--spacing) * 2)}}@media not all and (min-width:40rem){.max-sm\:sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}}@media (min-width:40rem){@media not all and (min-width:80rem){.sm\:max-xl\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}}@media (min-width:64rem){.lg\:mt-6{margin-top:calc(var(--spacing) * 6)}.lg\:block{display:block}.lg\:grid{display:grid}.lg\:min-h-screen{min-height:100vh}.lg\:grid-cols-\[13rem_1fr\]{grid-template-columns:13rem 1fr}.lg\:flex-col{flex-direction:column}.lg\:p-4{padding:calc(var(--spacing) * 4)}.lg\:p-6{padding:calc(var(--spacing) * 6)}}@media (min-width:80rem){.xl\:grid-cols-\[1fr_17rem\]{grid-template-columns:1fr 17rem}}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
~~~

**هتشوف إيه:** منيو أخضر غامق فيه وردة كبيرة، وفوق أربع أرقام في صف، وتحتهم ٧ طلبات وجنب كل بوكيه رسمته، وفي الآخر شارة ملونة بالحالة.

**الـ HTML بيقول الحالة والـ CSS بيختار اللون:** [[@utility badge]] بيعمل الشكل: كبسولة وخط تقيل. واللون من [[.badge[data-status="paid"]]] وإخواتها. ليه مش [[bg-ok-soft text-ok-ink]] على كل شارة؟ لأن الحالة جاية من البيانات. اللي بيكتب الصفحة بيحط كلمة [[paid]] زي ما جاتله، ومحدش محتاج يفتكر أنهي لون لأنهي حالة.

| الحالة | الخلفية |
|---|---|
| [[paid]] | rgb(211, 240, 221) |
| [[pending]] | rgb(255, 232, 194) |
| [[shipped]] | rgb(216, 230, 251) |
| [[cancelled]] | rgb(253, 220, 216) |

**ليه جوه [[@layer components]]؟** الطبقة دي أضعف من طبقة الـ utilities. فلو احتجت تغيّر شارة واحدة بكلاس زي [[bg-white]]، الكلاس هو اللي هيكسب. ولو كتبت القواعد برّه أي layer هي اللي كانت هتكسبه دايمًا.

**الأرقام:** [[grid-cols-[repeat(auto-fit,minmax(min(12rem,100%),1fr))]]] معناها: أعمدة على قد ما يكفي، ومفيش واحد أقل من 12rem. القوسين المربعين هنا مكانهم، لأن Tailwind معندوش كلاس جاهز لـ auto-fit. والخطوط اللي بينهم مش [[border]]: دي [[gap-px]] وخلفية الـ [[<ul>]] باينة منها.

**الجدول على الموبايل:** الصندوق [[overflow-x-auto]] والجدول [[min-w-[44rem]]]، فبيفضل مقروء ويتسحب جوه صندوقه. وعلى الصندوق [[tabindex="0"]] و [[role="region"]] واسم، عشان اللي معاه كيبورد بس يوصله ويسحبه.

| عرض الشاشة | عرض الصفحة | الجدول | الصندوق |
|---|---|---|---|
| 360 | 360 | 704 | 328 |
| 1280 | 1280 | 736 | 736 |

**غلطة axe بيمسكها:** لو سمّيت الصندوق [[aria-labelledby]] بنفس عنوان الـ [[<section>]] اللي حواليه، هتبقى عندك منطقتين باسم «آخر الطلبات». جرّبناها و axe قال [[landmark-unique]]: اللي بيتنقل بين المناطق بقارئ الشاشة هيسمع نفس الاسم مرتين. عشان كده الصندوق اسمه «جدول الطلبات، بيتسحب بالعرض».

**[[tabular-nums]]:** كل الأرقام بتاخد نفس العرض، فأرقام الطلبات والمبالغ بتقف تحت بعضها بالظبط.` },
        { lvl: "كبير",
          dir: "tw-landing",
          t: R`landing ثنائية اللغة بـ Tailwind v4`,
          site: 1,
          pic: "tw-landing",
          what: R`موقع «دهبية»: رحلات بمركب شراع في النيل (متخيل)، بالعربي والإنجليزي. الـ HTML كامل ومن غير ولا كلاس، وعليك الشكل كله بـ Tailwind v4 بس. الهوية تختارها انت أو تمشي على بتاعتنا:
• [[src/in.css]]: الألوان في [[@theme]]، وعرض الصفحة في [[@utility container-app]].
• هيدر لازق شبه شفاف، وهيرو رسمته ورا الكلام على الشاشة الكبيرة وتحته على الصغيرة.
• «يوم على المركب»: كروت bento بـ [[grid-cols-12]] و [[col-span-*]].
• الأسعار بـ [[grid-rows-subgrid]]، ومفتاح جنيه/دولار بـ [[group-has-checked:]] من غير JavaScript.
• الأسئلة بـ [[aria-expanded]]، وزرار «احجز دلوقتي» عايم.
• [[js/page.js]]: ارتفاع الهيدر، وفتح الأسئلة.
• الاتجاهين من نفس الكلاسات: [[ms-*]] و [[start-*]] و [[end-*]]، و [[rtl:]] و [[ltr:]] للحاجات اللي مبتتقلبش لوحدها بس.
بيجمع الوحدة دي مع Grid و position والصور.`,
          tree: R`tw-landing/ | فولدر الموقع
  index.html | الصفحة باللغتين. انت بتكتب الكلاسات كلها | الإنجليزي مكتوب جنب كل عنصر في data-en
  src/ | المصدر
    in.css | الهوية و container-app. انت اللي بتعمله
  js/ | السكربتات
    lang.js | ?lang=en بيقلب الكلام والاتجاه. جاهز
    page.js | ارتفاع الهيدر والأسئلة. انت اللي بتعمله
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | الرسومات. جاهزة
    hero.svg | المركب. ناحية منها فاضية للكلام
    cabin.svg | الكابينة، ومعاها food و temple و night للكروت
    logo.svg | لوجو الشراع
  matrix.js | بيفتح الصفحة على ١٥ عرض باللغتين ويقولك المكسور. جاهز | بيتشغّل من جهازك بس، ومبيترفعش مع الموقع`,
          ready: R`الفولدر فيه الـ HTML باللغتين والرسومات و [[js/lang.js]] و [[matrix.js]] من درس [[مصفوفة مقاسات]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دهبية: رحلات بالشراع في النيل</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
<script src="js/lang.js"></script>
<script src="js/page.js" defer></script>
</head>
<body>
<a href="#main" data-en="Skip to content">اتخطى للمحتوى</a>

<header id="header">
  <div>
    <a href="#main"><img class="logo" src="images/logo.svg" alt="" width="64" height="64"><span data-en="Dahabeya">دهبية</span></a>
    <a href="?lang=en" lang="en" data-en="عربي" data-en-href="?lang=ar" data-en-lang="ar">English</a>
    <nav class="nav" aria-label="أقسام الصفحة" data-en-label="Page sections">
      <ul>
        <li><a href="#trip" data-en="On board">على المركب</a></li>
        <li><a href="#prices" data-en="Prices">الأسعار</a></li>
        <li><a href="#faq" data-en="FAQ">أسئلة</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1">
  <section>
    <!-- the drawing leaves the text side empty: right in Arabic, left in English -->
    <img src="images/hero.svg" alt="مركب شراع أبيض بشراعين مخططين، ماشي قدام جبل ونخل" data-en-alt="A white sailing houseboat with two striped sails, passing cliffs and palms" width="1600" height="760">
    <div>
      <h1 data-en="The slow Nile">النيل مش مستعجل</h1>
      <p data-en="Eight cabins, two sails, and no engine noise. From Luxor to Aswan.">٨ كباين، وشراعين، ومن غير صوت موتور. من الأقصر لأسوان.</p>
      <a href="#prices">
        <span data-en="Pick your nights">اختار لياليك</span><span aria-hidden="true">→</span>
      </a>
    </div>
  </section>

  <!-- bento: 12 columns, cards of different widths -->
  <section aria-labelledby="trip">
    <h2 id="trip" data-en="A day on board">يوم على المركب</h2>
    <ul>
      <li>
        <img src="images/cabin.svg" alt="" width="800" height="520" loading="lazy">
        <div><h3 data-en="Your window is on the water">شباكك على المية على طول</h3><p data-en="Cabins of 14 m², a real bed, and a bathroom with hot water. The window opens.">الكابينة ١٤ متر، وسرير بجد، وحمّام بمية سخنة. والشباك بيتفتح.</p></div>
      </li>
      <li>
        <img src="images/food.svg" alt="" width="480" height="260" loading="lazy">
        <div><h3 data-en="Fish from the morning market">سمك من سوق الصبح</h3><p data-en="Lunch is whatever the cook found at the quay.">الغدا على حسب اللي الطبّاخ لقاه على المرسى.</p></div>
      </li>
      <li>
        <img src="images/temple.svg" alt="" width="480" height="260" loading="lazy">
        <div><h3 data-en="Temples before the crowds">المعبد قبل الزحمة</h3><p data-en="We tie up at six, and the big ships arrive at nine.">بنرسى الساعة ٦، والمراكب الكبيرة بتوصل ٩.</p></div>
      </li>
      <li>
        <img src="images/night.svg" alt="" width="960" height="220" loading="lazy">
        <div><h3 data-en="Dinner on the sand">العشا على الرملة</h3><p data-en="A fire, a drum, and more stars than you remember.">نار، وطبلة، ونجوم أكتر ما انت فاكر.</p></div>
      </li>
    </ul>
  </section>

  <!-- prices: the checkbox switches pounds / dollars with has-checked:, no JavaScript -->
  <section aria-labelledby="prices">
    <div>
      <div>
        <h2 id="prices" data-en="Pick your nights">اختار لياليك</h2>
        <label>
          <span data-en="Pounds">جنيه</span>
          <input type="checkbox" id="usd">
          <span aria-hidden="true"></span>
          <span data-en="Dollars">دولار</span>
        </label>
      </div>
      <ul>
        <li>
          <h3 data-en="3 nights">٣ ليالي</h3>
          <p><span data-en="EGP 18,500">١٨٬٥٠٠ ج</span><span data-en="$385">٣٨٥ دولار</span></p>
          <p data-en="Luxor to Esna. Two temples and one long swim.">من الأقصر لإسنا. معبدين وعومة طويلة.</p>
          <a href="#book" data-en="Choose" aria-label="اختار ٣ ليالي" data-en-label="Choose 3 nights">اختار</a>
        </li>
        <li>
          <h3 data-en="5 nights">٥ ليالي</h3>
          <p><span data-en="EGP 29,000">٢٩٬٠٠٠ ج</span><span data-en="$600">٦٠٠ دولار</span></p>
          <p data-en="Luxor to Aswan. Four temples, a camel market, and a night on an island with no lights at all.">من الأقصر لأسوان. ٤ معابد، وسوق جمال، وليلة على جزيرة مفيهاش ولا لمبة.</p>
          <a href="#book" data-en="Choose" aria-label="اختار ٥ ليالي" data-en-label="Choose 5 nights">اختار</a>
        </li>
        <li>
          <h3 data-en="7 nights">٧ ليالي</h3>
          <p><span data-en="EGP 38,500">٣٨٬٥٠٠ ج</span><span data-en="$800">٨٠٠ دولار</span></p>
          <p data-en="There and back, with two days of doing nothing.">رايح جاي، ومعاهم يومين مبنعملش فيهم حاجة.</p>
          <a href="#book" data-en="Choose" aria-label="اختار ٧ ليالي" data-en-label="Choose 7 nights">اختار</a>
        </li>
      </ul>
      <p data-en="Per person, all meals and temple tickets included.">السعر للفرد، شامل كل الأكل وتذاكر المعابد.</p>
    </div>
  </section>

  <!-- FAQ: buttons with aria-expanded; the icon turns with in-aria-expanded: -->
  <section aria-labelledby="faq">
    <h2 id="faq" data-en="People ask">الناس بتسأل</h2>
    <div>
      <div>
        <h3><button type="button" aria-expanded="false" aria-controls="a1">
          <span data-en="Does the boat have an engine?">المركب فيه موتور؟</span><span aria-hidden="true">▾</span></button></h3>
        <p id="a1" hidden data-en="No. We sail with the wind, and a small tug helps when it stops.">لأ. بنمشي بالريح، ولو وقفت فيه لنش صغير بيشدّنا.</p>
      </div>
      <div>
        <h3><button type="button" aria-expanded="false" aria-controls="a2">
          <span data-en="Can children come?">ينفع أطفال؟</span><span aria-hidden="true">▾</span></button></h3>
        <p id="a2" hidden data-en="From six years old, and there is a life jacket for every size.">من سن ٦ سنين، وفيه سترة نجاة لكل مقاس.</p>
      </div>
      <div>
        <h3><button type="button" aria-expanded="false" aria-controls="a3">
          <span data-en="What if I get seasick?">لو بدوخ في البحر؟</span><span aria-hidden="true">▾</span></button></h3>
        <p id="a3" hidden data-en="The Nile has no waves to speak of. Nobody has asked for a pill yet.">النيل مفيهوش موج يتحكي عنه. لسه محدش طلب مننا حبّاية.</p>
      </div>
    </div>
  </section>
</main>

<footer><div><p data-en="See you at the quay">نشوفك على المرسى</p><p data-en="Dahabeya is an invented boat. The Nile is real.">دهبية مركب متخيل، والنيل حقيقي.</p></div></footer>

<a id="book" href="#prices" data-en="Book now">احجز دلوقتي</a>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

/* هنا الهوية في @theme، و @utility container-app */
~~~

~~~js js/lang.js
// جاهز. ?lang=en في العنوان بيقلب الصفحة إنجليزي. مربوط في الـ head من غير defer،
// فالاتجاه بيتقلب قبل ما أي حاجة تترسم. والكلام الإنجليزي مكتوب جنب كل عنصر في data-en
if (new URLSearchParams(location.search).get('lang') === 'en') {
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.title = 'Dahabeya: sailing on the Nile';
  document.addEventListener('DOMContentLoaded', () => {
    for (const el of document.querySelectorAll('[data-en]')) el.textContent = el.dataset.en;
    for (const el of document.querySelectorAll('[data-en-alt]')) el.alt = el.dataset.enAlt;
    for (const el of document.querySelectorAll('[data-en-label]')) el.setAttribute('aria-label', el.dataset.enLabel);
    for (const el of document.querySelectorAll('[data-en-href]')) el.setAttribute('href', el.dataset.enHref);
    for (const el of document.querySelectorAll('[data-en-lang]')) el.lang = el.dataset.enLang;
  });
}
~~~

~~~js matrix.js
// node matrix.js : 15 widths × 2 languages, then the keyboard. Exit code 0 only if everything is OK
const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "http://127.0.0.1:8932/";
const widths = [320, 360, 375, 414, 600, 761, 768, 820, 900, 1000, 1024, 1100, 1280, 1440, 1920];

// runs inside the page: returns everything that is broken, by name
async function look() {
  const box = e => e.getBoundingClientRect();
  const name = e => (e.textContent.trim().slice(0, 20) || e.tagName.toLowerCase());
  const frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  // sr-only elements are 1px and sit at -1px on purpose (hidden from the eye, read by screen readers): skip them
  const hidden = e => getComputedStyle(e).clipPath === "inset(50%)";
  const bad = [];

  if (document.documentElement.scrollWidth > innerWidth) bad.push("scrollWidth=" + document.documentElement.scrollWidth);
  for (const e of document.querySelectorAll("body *")) {
    const b = box(e);
    if (!hidden(e) && b.width && (b.right > innerWidth + 0.5 || b.left < -0.5)) bad.push("out: " + name(e));
  }
  // touch targets smaller than 24×24 (WCAG 2.5.8)
  for (const e of document.querySelectorAll("a, button, input")) {
    const b = box(e);
    if (!hidden(e) && b.width && (b.width < 24 || b.height < 24)) bad.push("small: " + name(e) + " " + Math.round(b.height));
  }
  // every nav link: after the jump, the heading starts below the sticky header
  for (const a of document.querySelectorAll(".nav a")) {
    const h = document.querySelector(a.getAttribute("href"));
    h.scrollIntoView();
    await frame();
    const top = box(h).top, end = box(document.getElementById("header")).bottom;
    if (top < end) bad.push("under the header: " + a.getAttribute("href") + " " + Math.round(top) + "<" + Math.round(end));
  }
  scrollTo(0, 0);
  return bad;
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  fs.mkdirSync("shots", { recursive: true });
  let broken = 0;

  for (const lang of ["ar", "en"]) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(BASE + "?lang=" + lang);
      const bad = await page.evaluate(look);
      await page.screenshot({ path: $__btshots/$__{lang}-$__{width}.png$__bt });
      if (bad.length) broken++;
      console.log(lang, String(width).padStart(4), bad.length ? "BROKEN " + bad.join(" | ") : "OK");
    }
  }

  // the dollars switch and an FAQ answer work from the keyboard (Space / Enter)
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(BASE);
  await page.focus("#usd");
  await page.keyboard.press("Space");
  const usd = await page.getByText("٦٠٠ دولار").isVisible();
  await page.focus("button[aria-controls=a1]");
  await page.keyboard.press("Enter");
  const faq = await page.locator("#a1").isVisible();
  if (!usd || !faq) broken++;
  console.log("dollars after Space:", usd, "| answer open after Enter:", faq);

  console.log(broken ? broken + " broken" : "all sizes OK");
  await browser.close();
  process.exitCode = broken ? 1 : 0;
})();
~~~

~~~svg images/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 760" width="1600" height="760">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#bfe0dc"/><stop offset="1" stop-color="#eef6ec"/></linearGradient><rect x="0" y="0" width="1600" height="760" fill="url(#s)"/>
<circle cx="640" cy="130" r="58" fill="#fff"/>
<path d="M0 340l90-70 120 16 80-60 170 10 60 40 160-60 130 30 110-20 120 90 130 40 200 34 230 20v60H0z" fill="#e6a756"/>
<path d="M0 384l200-30 180 26 220-36 240 30 160 30 300 30 300 20v60H0z" fill="#cf8c3f"/>
<rect x="0" y="470" width="1600" height="290" fill="#2d8a7c"/>
<path d="M0 456h1600v26H0z" fill="#4f8a4a"/>
<g transform="translate(120 470) scale(1)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#6b4a2a"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#215c3a"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f7a4f"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(196 474) scale(0.75)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#6b4a2a"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#215c3a"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f7a4f"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(270 472) scale(0.6)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#6b4a2a"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#215c3a"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f7a4f"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<path d="M1154.2 633.1h35M386.6 643h80.3M1491.1 523.4h89.5M1125.2 554.8h38.1M125.5 681.7h84.5M1063.4 686.9h59.5M1070.5 683.3h36.3M1238.6 722h74.7M701.5 684.3h38.6M248.4 587.1h43.4M772.6 561.3h92.2M40.2 592.6h55.2M187.8 566.1h60.9M1163.8 628.9h98.6M830.7 643.2h99.5M552.4 723.7h51.4M1228.9 721.8h37.7M675 524.9h75.2M266 567.7h74.8M837.4 613.4h37.1M840.7 686.4h83.4M1478.1 555.6h114.8M926.4 672h58.9M1401.7 591.9h84M1389.3 564.3h79.2M1065.6 606.2h56.1" stroke="#a9dccf" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<g transform="translate(700 560) scale(1.15)"><path d="M0 20V-330" fill="none" stroke="#5a3a1e" stroke-width="12" stroke-linecap="round" /><path d="M-10-300C60-330 210-250 330-30 220-60 80-60 0-40z" fill="#fffdf4"/><path d="M-10-300C-40-310-60-316-84-318l74 18z" fill="#fffdf4"/><path d="M60-296l18 246 34 2-12-226zM150-250l24 196 34 6-14-174z" fill="#c8452c"/><path d="M-90-322Q160-300 336-24" fill="none" stroke="#5a3a1e" stroke-width="9" stroke-linecap="round" /></g>
<g transform="translate(330 570) scale(0.9)"><path d="M0 20V-330" fill="none" stroke="#5a3a1e" stroke-width="12" stroke-linecap="round" /><path d="M-10-300C60-330 210-250 330-30 220-60 80-60 0-40z" fill="#fffdf4"/><path d="M-10-300C-40-310-60-316-84-318l74 18z" fill="#fffdf4"/><path d="M60-296l18 246 34 2-12-226zM150-250l24 196 34 6-14-174z" fill="#c8452c"/><path d="M-90-322Q160-300 336-24" fill="none" stroke="#5a3a1e" stroke-width="9" stroke-linecap="round" /></g>
<path d="M150 560h860l60-34c-10 70-50 108-110 118H250c-60-8-92-40-100-84z" fill="#fffdf4"/>
<path d="M160 598h882l-20 26H176z" fill="#c8452c"/>
<rect x="300" y="486" width="560" height="76" fill="#fffdf4"/>
<path d="M326 504h36v36h-36zM392 504h36v36h-36zM458 504h36v36h-36zM524 504h36v36h-36zM590 504h36v36h-36zM656 504h36v36h-36zM722 504h36v36h-36zM788 504h36v36h-36z" fill="#14645a"/>
<rect x="290" y="462" width="600" height="26" fill="#fff"/>
<path d="M290 462h20v26h-20zM330 462h20v26h-20zM370 462h20v26h-20zM410 462h20v26h-20zM450 462h20v26h-20zM490 462h20v26h-20zM530 462h20v26h-20zM570 462h20v26h-20zM610 462h20v26h-20zM650 462h20v26h-20zM690 462h20v26h-20zM730 462h20v26h-20zM770 462h20v26h-20zM810 462h20v26h-20zM850 462h20v26h-20z" fill="#c8452c"/>
<path d="M290 488v72M890 488v72M590 488v72" fill="none" stroke="#5a3a1e" stroke-width="6" stroke-linecap="round" />
<g transform="translate(930 558) scale(0.95)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#c8452c"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(970 558) scale(0.95)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#14645a"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<path d="M200 650q400 40 800 0l-40 36q-360 26-720 0z" fill="#1c6a5f" opacity="0.55"/>
</svg>
~~~

~~~svg images/cabin.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520">
<rect x="0" y="0" width="800" height="520" fill="#0f4c44"/>
<rect x="250" y="60" width="300" height="220" fill="#5a3a1e" rx="150"/>
<rect x="270" y="80" width="260" height="180" fill="#bfe0dc" rx="130"/>
<path d="M272 190q130 30 256 0v10a130 60 0 0 1-256 0z" fill="#2d8a7c"/>
<path d="M330 190l60-36 50 20 60-30 28 46z" fill="#e6a756"/>
<rect x="170" y="330" width="460" height="120" fill="#fffdf4" rx="16"/>
<rect x="196" y="294" width="130" height="64" fill="#fff" rx="26"/>
<rect x="336" y="294" width="130" height="64" fill="#fff" rx="26"/>
<path d="M170 390h460v60q0 16-16 16H186q-16 0-16-16z" fill="#c8452c"/>
<path d="M190 390h36v76h-36zM266 390h36v76h-36zM342 390h36v76h-36zM418 390h36v76h-36zM494 390h36v76h-36zM570 390h36v76h-36z" fill="#fffdf4"/>
<path d="M604 330V270" fill="none" stroke="#5a3a1e" stroke-width="8" stroke-linecap="round" />
<path d="M568 270h72l-18-50h-36z" fill="#ffe39a"/>
</svg>
~~~

~~~svg images/food.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="480" height="260">
<rect x="0" y="0" width="480" height="260" fill="#f7d7a8"/>
<circle cx="170" cy="140" r="92" fill="#fffdf4"/>
<circle cx="170" cy="140" r="66" fill="#e3ebe0"/>
<path d="M112 146c30-44 86-44 112 0-26 40-82 40-112 0zM216 146l34-26v52z" fill="#14645a"/>
<circle cx="136" cy="140" r="5" fill="#fff"/>
<circle cx="340" cy="150" r="58" fill="#fffdf4"/>
<path d="M312 126h16v14h-16zM336 126h16v14h-16zM360 126h16v14h-16zM312 146h16v14h-16zM336 146h16v14h-16zM360 146h16v14h-16zM312 166h16v14h-16zM336 166h16v14h-16zM360 166h16v14h-16z" fill="#c8452c"/>
<path d="M40 60v150M28 60v36M52 60v36" fill="none" stroke="#5a3a1e" stroke-width="6" stroke-linecap="round" />
</svg>
~~~

~~~svg images/temple.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="480" height="260">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#f0b37a"/><stop offset="1" stop-color="#fbe3bd"/></linearGradient><rect x="0" y="0" width="480" height="260" fill="url(#s)"/>
<circle cx="370" cy="70" r="28" fill="#fff"/>
<rect x="60" y="70" width="300" height="30" fill="#b8762f"/>
<path d="M72 100h38v130h-38zM130 100h38v130h-38zM188 100h38v130h-38zM246 100h38v130h-38zM304 100h38v130h-38z" fill="#cf8c3f"/>
<path d="M66 96h50l-8 22h-34zM124 96h50l-8 22h-34zM182 96h50l-8 22h-34zM240 96h50l-8 22h-34zM298 96h50l-8 22h-34z" fill="#b8762f"/>
<rect x="0" y="226" width="480" height="34" fill="#a8642a"/>
<g transform="translate(404 232) scale(0.8)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#14645a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(434 232) scale(0.7)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#c8452c"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg images/night.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 220" width="960" height="220">
<rect x="0" y="0" width="960" height="220" fill="#0b3a44"/>
<path d="M79.9 116.8h.1M474.4 118.4h.1M224.9 87h.1M542 79.7h.1M140.4 22.8h.1M659.3 104.9h.1M577 79.5h.1M939.5 23.4h.1M452.2 18h.1M565.3 98.5h.1M117.9 134.7h.1M302.6 116.2h.1M74.8 18.4h.1M50.1 95.5h.1M29.8 10.6h.1M530.4 149.9h.1M818.1 121.8h.1M78.9 42.4h.1M162.2 106.2h.1M364.6 21.8h.1M822.5 23.2h.1M655.7 118.3h.1M619 142.6h.1M370.3 126.8h.1M577.9 84.7h.1M381.8 14.5h.1M570.4 67.1h.1M677.9 111.3h.1M941 36.7h.1M790.4 8.5h.1M317.8 45.7h.1M154.6 145.2h.1M760.1 137.2h.1M376.6 8.1h.1M70 133.6h.1M534.8 85.9h.1M861.3 123.5h.1M801.2 130h.1M47.9 59.1h.1M384.3 5.5h.1M454 101.7h.1M589.3 126.5h.1M647.7 99.7h.1M23 123.1h.1M542.6 46.1h.1M156.3 25.2h.1M17.6 27.9h.1M677.3 11.4h.1M156.7 103h.1M125 26.2h.1M3.6 21.9h.1M810.2 112.1h.1M335.4 57.1h.1M659.6 57.2h.1M601 123.8h.1M639.2 61.4h.1M4.8 6.7h.1M35.4 53.1h.1M499.2 26.8h.1M716.3 103.3h.1M374.3 14.1h.1M267.2 63h.1M692.8 24.5h.1M615.6 127.9h.1M423.7 131.9h.1M119.8 104.9h.1M98.9 145.9h.1M502.5 111.4h.1M292.3 87.1h.1M676.7 144h.1M64.6 9.9h.1M511 45.2h.1M333.4 29.4h.1M597.1 26.3h.1M251.9 86.3h.1M407.5 35.8h.1M445.1 68.4h.1M102.3 97h.1M702.7 123.3h.1M48.2 129.1h.1M830.7 110.1h.1M633 59h.1M95 135.7h.1M599.8 146.2h.1M243.8 99.2h.1M414.5 141.7h.1M791 92.6h.1M58.4 96h.1M929.8 5.9h.1M148.5 94.9h.1" stroke="#fff" stroke-width="3.7" stroke-linecap="round" opacity=".8"/>
<circle cx="800" cy="60" r="26" fill="#ffe9b0"/>
<path d="M0 150l160-30 200 20 220-36 180 26 200-20v110H0z" fill="#0f5258"/>
<g transform="translate(260 186) scale(0.62)"><path d="M-60 0h124l-22 30h-78z" fill="#fffdf4"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#e6a756"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#e6a756" opacity="0.8"/></g>
<path d="M572 206c-6-30 14-34 18-62 20 16 38 36 30 62z" fill="#ffb347"/>
<path d="M584 206c-2-16 10-20 12-34 10 10 18 22 14 34z" fill="#c8452c"/>
<g transform="translate(540 206) scale(0.6)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#c8452c"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(660 206) scale(0.6)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#e6a756"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<circle cx="32" cy="32" r="32" fill="#14645a"/>
<path d="M30 12v30H14c2-14 8-24 16-30zM34 8c10 8 16 20 18 34H34z" fill="#fffdf4"/>
<path d="M10 46h44c-4 8-10 10-22 10s-18-2-22-10z" fill="#c8452c"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-landing.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-landing]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر واعمل ملفك.** من الترمنال:

~~~powershell
cd tw-landing
ni js/page.js
code .
~~~

~~~bash
cd tw-landing
touch js/page.js
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: كل الكلام والصور موجودين تحت بعض من غير أي شكل.

**٤. التوكنز و [[container-app]] الأول.** بتاعتنا ٦ ألوان: ورق [[#f7f8f1]]، وحبر [[#0b3a44]]، ونيل [[#14645a]]، وسما [[#bfe0dc]]، ورمل [[#f3cf95]]، وطوبي [[#a8331c]]. سمّيهم بالمعنى أو بالمكان، المهم متكتبش [[#hex]] في الـ HTML.

**٥. قسم قسم، من الموبايل للكبير.** ابدأ على 390، وخلي كل حاجة تحت بعض، وبعدها زوّد [[md:]] و [[lg:]]. وبعد كل قسم افتح [[?lang=en]] وشوف إيه اللي متقلبش.

**٦. شغّل المصفوفة.** محتاج ترمنالين غير بتاع الـ [[--watch]]. الأول سيرفر وبيفضل مفتوح، والتاني الاختبار:

~~~bash
npx serve . -l 8932
~~~

~~~bash
npm i -D playwright-core@1.64.1
node matrix.js
~~~

هتطلعلك صورة لكل مقاس في فولدر [[shots]]. صلّح اللي قال عليه BROKEN وشغّلها تاني.

**٧. آخر build بـ [[--minify]]:** [[npx @tailwindcss/cli -i src/in.css -o css/out.css --minify]]، وشوف حجم [[css/out.css]].

**٨. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`[[node matrix.js]] آخر سطر فيها [[all sizes OK]]. ومفيش في [[index.html]] ولا [[ml-]] ولا [[mr-]] ولا [[pl-]] ولا [[pr-]] ولا [[left-]] ولا [[right-]]. و [[css/out.css]] بـ [[--minify]] أقل من 30KB. وأي قيمة [[[...]]] مكتوبة مرة واحدة بس، واللي بتتكرر بقت توكن. ومفتاح جنيه/دولار بيشتغل بالمسطرة (Space).`,
          ext: R`زوّد ثيم ليلي زي مشروع «حروف». أو قسّم الأقسام لـ components في React. أو اعمل build في CI يفشل لو [[out.css]] عدّى 30KB.`,
          sol: R`~~~css src/in.css
@import "tailwindcss";

/* the identity: colours and font by meaning */
@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #f7f8f1;
  --color-ink: #0b3a44;
  --color-nile: #14645a;
  --color-sky: #bfe0dc;
  --color-sand: #f3cf95;
  --color-rust: #a8331c;
  --z-index-header: 10;
  --z-index-book: 20;
}

/* one class for the page width, used by every section */
@utility container-app {
  margin-inline: auto;
  max-width: 72rem;
  padding-inline: 1rem;
}

/* jumps to a section stop under the sticky header (its height is written by page.js) */
@layer base {
  :root { --header-h: 4rem; }
  h1, h2 { scroll-margin-top: calc(var(--header-h) + 1rem); }
}
~~~

~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دهبية: رحلات بالشراع في النيل</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
<script src="js/lang.js"></script>
<script src="js/page.js" defer></script>
</head>
<body class="bg-page font-sans text-ink">
<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-book focus:bg-ink focus:px-4 focus:py-2 focus:text-white" data-en="Skip to content">اتخطى للمحتوى</a>

<header id="header" class="sticky top-0 z-header bg-page/85 backdrop-blur">
  <div class="container-app flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 xl:max-w-none xl:px-16">
    <a href="#main" class="flex items-center gap-2 text-2xl font-black"><img class="logo size-10" src="images/logo.svg" alt="" width="64" height="64"><span data-en="Dahabeya">دهبية</span></a>
    <a href="?lang=en" lang="en" data-en="عربي" data-en-href="?lang=ar" data-en-lang="ar" class="border-2 border-ink px-3 py-0.5 font-bold hover:bg-ink hover:text-white md:order-1">English</a>
    <nav class="nav basis-full md:ms-auto md:basis-auto" aria-label="أقسام الصفحة" data-en-label="Page sections">
      <ul class="flex flex-wrap gap-x-5">
        <li><a href="#trip" class="inline-block py-1.5 font-semibold hover:text-rust" data-en="On board">على المركب</a></li>
        <li><a href="#prices" class="inline-block py-1.5 font-semibold hover:text-rust" data-en="Prices">الأسعار</a></li>
        <li><a href="#faq" class="inline-block py-1.5 font-semibold hover:text-rust" data-en="FAQ">أسئلة</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1" class="focus:outline-none">
  <section class="grid bg-sky">
    <!-- the drawing leaves the text side empty: right in Arabic, left in English -->
    <img src="images/hero.svg" alt="مركب شراع أبيض بشراعين مخططين، ماشي قدام جبل ونخل" data-en-alt="A white sailing houseboat with two striped sails, passing cliffs and palms" width="1600" height="760" class="col-start-1 row-start-2 h-80 w-full object-cover object-[20%_100%] sm:h-110 lg:row-start-1 lg:h-160 lg:object-bottom 2xl:h-[max(47.5rem,40vw)] ltr:-scale-x-100">
    <div class="container-app col-start-1 row-start-1 w-full py-10 lg:z-1 lg:pt-16 xl:max-w-none xl:px-16">
      <h1 class="max-w-[9ch] text-5xl/tight font-black md:text-7xl/tight" data-en="The slow Nile">النيل مش مستعجل</h1>
      <p class="mt-4 max-w-xs text-xl/relaxed font-semibold" data-en="Eight cabins, two sails, and no engine noise. From Luxor to Aswan.">٨ كباين، وشراعين، ومن غير صوت موتور. من الأقصر لأسوان.</p>
      <a href="#prices" class="mt-6 inline-flex items-center gap-3 bg-rust px-7 py-3 text-lg font-black text-white hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink">
        <span data-en="Pick your nights">اختار لياليك</span><span aria-hidden="true" class="rtl:rotate-180">→</span>
      </a>
    </div>
  </section>

  <!-- bento: 12 columns, cards of different widths -->
  <section class="container-app py-14" aria-labelledby="trip">
    <h2 id="trip" class="text-4xl font-black md:text-5xl" data-en="A day on board">يوم على المركب</h2>
    <ul class="mt-6 grid grid-cols-12 gap-4">
      <li class="col-span-12 flex flex-col bg-nile text-white md:col-span-7 md:row-span-2">
        <img src="images/cabin.svg" alt="" width="800" height="520" loading="lazy" class="w-full flex-1 object-cover">
        <div class="p-5"><h3 class="text-2xl font-black" data-en="Your window is on the water">شباكك على المية على طول</h3><p class="mt-1" data-en="Cabins of 14 m², a real bed, and a bathroom with hot water. The window opens.">الكابينة ١٤ متر، وسرير بجد، وحمّام بمية سخنة. والشباك بيتفتح.</p></div>
      </li>
      <li class="col-span-12 bg-white sm:col-span-6 md:col-span-5">
        <img src="images/food.svg" alt="" width="480" height="260" loading="lazy" class="w-full">
        <div class="p-5"><h3 class="text-2xl font-black" data-en="Fish from the morning market">سمك من سوق الصبح</h3><p class="mt-1" data-en="Lunch is whatever the cook found at the quay.">الغدا على حسب اللي الطبّاخ لقاه على المرسى.</p></div>
      </li>
      <li class="col-span-12 bg-white sm:col-span-6 md:col-span-5">
        <img src="images/temple.svg" alt="" width="480" height="260" loading="lazy" class="w-full">
        <div class="p-5"><h3 class="text-2xl font-black" data-en="Temples before the crowds">المعبد قبل الزحمة</h3><p class="mt-1" data-en="We tie up at six, and the big ships arrive at nine.">بنرسى الساعة ٦، والمراكب الكبيرة بتوصل ٩.</p></div>
      </li>
      <li class="col-span-12 bg-ink text-white">
        <img src="images/night.svg" alt="" width="960" height="220" loading="lazy" class="h-44 w-full object-cover md:h-56">
        <div class="p-5"><h3 class="text-2xl font-black" data-en="Dinner on the sand">العشا على الرملة</h3><p class="mt-1" data-en="A fire, a drum, and more stars than you remember.">نار، وطبلة، ونجوم أكتر ما انت فاكر.</p></div>
      </li>
    </ul>
  </section>

  <!-- prices: the checkbox switches pounds / dollars with has-checked:, no JavaScript -->
  <section class="group bg-sand" aria-labelledby="prices">
    <div class="container-app py-14">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h2 id="prices" class="text-4xl font-black md:text-5xl" data-en="Pick your nights">اختار لياليك</h2>
        <label class="flex cursor-pointer items-center gap-3 text-lg font-bold">
          <span data-en="Pounds">جنيه</span>
          <input type="checkbox" class="peer sr-only" id="usd">
          <span aria-hidden="true" class="relative h-8 w-14 rounded-full bg-ink transition-colors peer-checked:bg-rust peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink
                       after:absolute after:start-1 after:top-1 after:size-6 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-6"></span>
          <span data-en="Dollars">دولار</span>
        </label>
      </div>
      <ul class="mt-6 grid gap-4 md:grid-cols-3">
        <li class="row-span-4 grid grid-rows-subgrid gap-2 border-t-8 p-6 border-nile bg-white/60">
          <h3 class="text-2xl font-black" data-en="3 nights">٣ ليالي</h3>
          <p class="text-4xl font-black text-rust"><span class="group-has-checked:hidden" data-en="EGP 18,500">١٨٬٥٠٠ ج</span><span class="hidden group-has-checked:inline" data-en="$385">٣٨٥ دولار</span></p>
          <p data-en="Luxor to Esna. Two temples and one long swim.">من الأقصر لإسنا. معبدين وعومة طويلة.</p>
          <a href="#book" class="mt-3 self-end bg-ink px-4 py-2.5 text-center font-bold text-white hover:bg-rust focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink" data-en="Choose" aria-label="اختار ٣ ليالي" data-en-label="Choose 3 nights">اختار</a>
        </li>
        <li class="row-span-4 grid grid-rows-subgrid gap-2 border-t-8 p-6 border-rust bg-white">
          <h3 class="text-2xl font-black" data-en="5 nights">٥ ليالي</h3>
          <p class="text-4xl font-black text-rust"><span class="group-has-checked:hidden" data-en="EGP 29,000">٢٩٬٠٠٠ ج</span><span class="hidden group-has-checked:inline" data-en="$600">٦٠٠ دولار</span></p>
          <p data-en="Luxor to Aswan. Four temples, a camel market, and a night on an island with no lights at all.">من الأقصر لأسوان. ٤ معابد، وسوق جمال، وليلة على جزيرة مفيهاش ولا لمبة.</p>
          <a href="#book" class="mt-3 self-end bg-ink px-4 py-2.5 text-center font-bold text-white hover:bg-rust focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink" data-en="Choose" aria-label="اختار ٥ ليالي" data-en-label="Choose 5 nights">اختار</a>
        </li>
        <li class="row-span-4 grid grid-rows-subgrid gap-2 border-t-8 p-6 border-nile bg-white/60">
          <h3 class="text-2xl font-black" data-en="7 nights">٧ ليالي</h3>
          <p class="text-4xl font-black text-rust"><span class="group-has-checked:hidden" data-en="EGP 38,500">٣٨٬٥٠٠ ج</span><span class="hidden group-has-checked:inline" data-en="$800">٨٠٠ دولار</span></p>
          <p data-en="There and back, with two days of doing nothing.">رايح جاي، ومعاهم يومين مبنعملش فيهم حاجة.</p>
          <a href="#book" class="mt-3 self-end bg-ink px-4 py-2.5 text-center font-bold text-white hover:bg-rust focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink" data-en="Choose" aria-label="اختار ٧ ليالي" data-en-label="Choose 7 nights">اختار</a>
        </li>
      </ul>
      <p class="mt-4" data-en="Per person, all meals and temple tickets included.">السعر للفرد، شامل كل الأكل وتذاكر المعابد.</p>
    </div>
  </section>

  <!-- FAQ: buttons with aria-expanded; the icon turns with in-aria-expanded: -->
  <section class="container-app py-14" aria-labelledby="faq">
    <h2 id="faq" class="text-4xl font-black md:text-5xl" data-en="People ask">الناس بتسأل</h2>
    <div class="mt-6 border-b-2 border-ink">
      <div class="border-t-2 border-ink">
        <h3><button type="button" aria-expanded="false" aria-controls="a1" class="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-start text-xl font-bold hover:text-rust focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink">
          <span data-en="Does the boat have an engine?">المركب فيه موتور؟</span><span aria-hidden="true" class="transition-transform in-aria-expanded:rotate-180">▾</span></button></h3>
        <p id="a1" hidden class="max-w-prose pb-5 text-lg" data-en="No. We sail with the wind, and a small tug helps when it stops.">لأ. بنمشي بالريح، ولو وقفت فيه لنش صغير بيشدّنا.</p>
      </div>
      <div class="border-t-2 border-ink">
        <h3><button type="button" aria-expanded="false" aria-controls="a2" class="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-start text-xl font-bold hover:text-rust focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink">
          <span data-en="Can children come?">ينفع أطفال؟</span><span aria-hidden="true" class="transition-transform in-aria-expanded:rotate-180">▾</span></button></h3>
        <p id="a2" hidden class="max-w-prose pb-5 text-lg" data-en="From six years old, and there is a life jacket for every size.">من سن ٦ سنين، وفيه سترة نجاة لكل مقاس.</p>
      </div>
      <div class="border-t-2 border-ink">
        <h3><button type="button" aria-expanded="false" aria-controls="a3" class="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-start text-xl font-bold hover:text-rust focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink">
          <span data-en="What if I get seasick?">لو بدوخ في البحر؟</span><span aria-hidden="true" class="transition-transform in-aria-expanded:rotate-180">▾</span></button></h3>
        <p id="a3" hidden class="max-w-prose pb-5 text-lg" data-en="The Nile has no waves to speak of. Nobody has asked for a pill yet.">النيل مفيهوش موج يتحكي عنه. لسه محدش طلب مننا حبّاية.</p>
      </div>
    </div>
  </section>
</main>

<footer class="bg-nile pb-24 pt-10 text-white"><div class="container-app"><p class="text-2xl font-black" data-en="See you at the quay">نشوفك على المرسى</p><p class="mt-1" data-en="Dahabeya is an invented boat. The Nile is real.">دهبية مركب متخيل، والنيل حقيقي.</p></div></footer>

<a id="book" href="#prices" class="fixed bottom-4 end-4 z-book bg-rust px-6 py-3 text-lg font-black text-white shadow-xl hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink" data-en="Book now">احجز دلوقتي</a>
</body>
</html>
~~~

~~~js js/page.js
// 1. the sticky header's real height, for scroll-margin-top (measured now and whenever it changes)
const header = document.getElementById("header");
const setHeaderH = () => document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
document.addEventListener("DOMContentLoaded", setHeaderH);
new ResizeObserver(setHeaderH).observe(header);

// 2. FAQ: a button opens and closes its answer; only attributes change, Tailwind styles from them
for (const btn of document.querySelectorAll("button[aria-controls]")) {
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
  });
}
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (18,967 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-content:"";--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-7xl:4.5rem;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-black:900;--leading-tight:1.25;--leading-relaxed:1.625;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-page:#f7f8f1;--color-ink:#0b3a44;--color-nile:#14645a;--color-sky:#bfe0dc;--color-sand:#f3cf95;--color-rust:#a8331c;--z-index-header:10;--z-index-book:20}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}:root{--header-h:4rem}h1,h2{scroll-margin-top:calc(var(--header-h) + 1rem)}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.relative{position:relative}.sticky{position:sticky}.end-4{inset-inline-end:calc(var(--spacing) * 4)}.top-0{top:0}.bottom-4{bottom:calc(var(--spacing) * 4)}.z-book{z-index:var(--z-index-book)}.z-header{z-index:var(--z-index-header)}.col-span-12{grid-column:span 12/span 12}.col-start-1{grid-column-start:1}.row-span-4{grid-row:span 4/span 4}.row-start-1{grid-row-start:1}.row-start-2{grid-row-start:2}.container-app{max-width:72rem;margin-inline:auto;padding-inline:1rem}.mt-1{margin-top:var(--spacing)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.h-8{height:calc(var(--spacing) * 8)}.h-44{height:calc(var(--spacing) * 44)}.h-80{height:calc(var(--spacing) * 80)}.w-14{width:calc(var(--spacing) * 14)}.w-full{width:100%}.max-w-\[9ch\]{max-width:9ch}.max-w-prose{max-width:65ch}.max-w-xs{max-width:var(--container-xs)}.flex-1{flex:1}.basis-full{flex-basis:100%}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-pointer{cursor:pointer}.grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.grid-rows-subgrid{grid-template-rows:subgrid}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-x-5{column-gap:calc(var(--spacing) * 5)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-y-1{row-gap:var(--spacing)}.self-end{align-self:flex-end}.rounded-full{border-radius:2147483647px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-t-8{border-top-style:var(--tw-border-style);border-top-width:8px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-ink{border-color:var(--color-ink)}.border-nile{border-color:var(--color-nile)}.border-rust{border-color:var(--color-rust)}.bg-ink{background-color:var(--color-ink)}.bg-nile{background-color:var(--color-nile)}.bg-page{background-color:var(--color-page)}.bg-page\/85{background-color:#f7f8f1d9}@supports (color:color-mix(in lab, red, red)){.bg-page\/85{background-color:color-mix(in oklab, var(--color-page) 85%, transparent)}}.bg-rust{background-color:var(--color-rust)}.bg-sand{background-color:var(--color-sand)}.bg-sky{background-color:var(--color-sky)}.bg-white{background-color:var(--color-white)}.bg-white\/60{background-color:#fff9}@supports (color:color-mix(in lab, red, red)){.bg-white\/60{background-color:color-mix(in oklab, var(--color-white) 60%, transparent)}}.object-cover{object-fit:cover}.object-\[20\%_100\%\]{object-position:20% 100%}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.px-7{padding-inline:calc(var(--spacing) * 7)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-10{padding-block:calc(var(--spacing) * 10)}.py-14{padding-block:calc(var(--spacing) * 14)}.pt-10{padding-top:calc(var(--spacing) * 10)}.pb-5{padding-bottom:calc(var(--spacing) * 5)}.pb-24{padding-bottom:calc(var(--spacing) * 24)}.text-center{text-align:center}.text-start{text-align:start}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl\/tight{font-size:var(--text-5xl);line-height:var(--leading-tight)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xl\/relaxed{font-size:var(--text-xl);line-height:var(--leading-relaxed)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-ink{color:var(--color-ink)}.text-rust{color:var(--color-rust)}.text-white{color:var(--color-white)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(:where(.group):has(:checked) .group-has-checked\:hidden){display:none}:is(:where(.group):has(:checked) .group-has-checked\:inline){display:inline}:is(:where(.peer):checked~.peer-checked\:bg-rust){background-color:var(--color-rust)}:is(:where(.peer):focus-visible~.peer-focus-visible\:outline-3){outline-style:var(--tw-outline-style);outline-width:3px}:is(:where(.peer):focus-visible~.peer-focus-visible\:outline-offset-2){outline-offset:2px}:is(:where(.peer):focus-visible~.peer-focus-visible\:outline-ink){outline-color:var(--color-ink)}.after\:absolute:after{content:var(--tw-content);position:absolute}.after\:start-1:after{content:var(--tw-content);inset-inline-start:calc(var(--spacing) * 1)}.after\:top-1:after{content:var(--tw-content);top:var(--spacing)}.after\:size-6:after{content:var(--tw-content);width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.after\:rounded-full:after{content:var(--tw-content);border-radius:2147483647px}.after\:bg-white:after{content:var(--tw-content);background-color:var(--color-white)}.after\:transition-transform:after{content:var(--tw-content);transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(:where(.peer):checked~.peer-checked\:after\:translate-x-6):after{content:var(--tw-content);--tw-translate-x:calc(var(--spacing) * 6);translate:var(--tw-translate-x) var(--tw-translate-y)}@media (hover:hover){.hover\:bg-ink:hover{background-color:var(--color-ink)}.hover\:bg-rust:hover{background-color:var(--color-rust)}.hover\:text-rust:hover{color:var(--color-rust)}.hover\:text-white:hover{color:var(--color-white)}}.focus\:not-sr-only:focus{clip-path:none;white-space:normal;width:auto;height:auto;margin:0;padding:0;position:static;overflow:visible}.focus\:absolute:focus{position:absolute}.focus\:start-4:focus{inset-inline-start:calc(var(--spacing) * 4)}.focus\:top-4:focus{top:calc(var(--spacing) * 4)}.focus\:z-book:focus{z-index:var(--z-index-book)}.focus\:bg-ink:focus{background-color:var(--color-ink)}.focus\:px-4:focus{padding-inline:calc(var(--spacing) * 4)}.focus\:py-2:focus{padding-block:calc(var(--spacing) * 2)}.focus\:text-white:focus{color:var(--color-white)}.focus\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ink:focus-visible{outline-color:var(--color-ink)}:where([aria-expanded=true]) .in-aria-expanded\:rotate-180{rotate:180deg}@media (min-width:40rem){.sm\:col-span-6{grid-column:span 6/span 6}.sm\:h-110{height:calc(var(--spacing) * 110)}}@media (min-width:48rem){.md\:order-1{order:1}.md\:col-span-5{grid-column:span 5/span 5}.md\:col-span-7{grid-column:span 7/span 7}.md\:row-span-2{grid-row:span 2/span 2}.md\:ms-auto{margin-inline-start:auto}.md\:h-56{height:calc(var(--spacing) * 56)}.md\:basis-auto{flex-basis:auto}.md\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.md\:text-7xl\/tight{font-size:var(--text-7xl);line-height:var(--leading-tight)}}@media (min-width:64rem){.lg\:z-1{z-index:1}.lg\:row-start-1{grid-row-start:1}.lg\:h-160{height:calc(var(--spacing) * 160)}.lg\:object-bottom{object-position:bottom}.lg\:pt-16{padding-top:calc(var(--spacing) * 16)}}@media (min-width:80rem){.xl\:max-w-none{max-width:none}.xl\:px-16{padding-inline:calc(var(--spacing) * 16)}}@media (min-width:96rem){.\32 xl\:h-\[max\(47\.5rem\,40vw\)\]{height:max(47.5rem,40vw)}}.ltr\:-scale-x-100:where(:dir(ltr),[dir=ltr],[dir=ltr] *){--tw-scale-x:calc(100% * -1);scale:var(--tw-scale-x) var(--tw-scale-y)}.rtl\:rotate-180:where(:dir(rtl),[dir=rtl],[dir=rtl] *){rotate:180deg}:is(:where(.peer):checked~.rtl\:peer-checked\:after\:-translate-x-6:where(:dir(rtl),[dir=rtl],[dir=rtl] *)):after{content:var(--tw-content);--tw-translate-x:calc(var(--spacing) * -6);translate:var(--tw-translate-x) var(--tw-translate-y)}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-content{syntax:"*";inherits:false;initial-value:""}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}
~~~

**هتشوف إيه:** مركب أبيض بشراعين مخططين قدام جبل ونخل، والكلام في السما اللي جنبه. تحته ٤ كروت بمقاسات مختلفة، وتلات رحلات على خلفية رمل بمفتاح جنيه/دولار، وأسئلة بتتفتح، وزرار «احجز دلوقتي» عايم. دوس English فوق: الكلام والاتجاه بيتقلبوا، والمركب كمان.

**[[@utility container-app]]:** كلاس بتاعك زي أي كلاس من Tailwind: بينزل في [[out.css]] بس لو استعملته، وبيشتغل معاه [[md:]] و [[xl:]]. وعرض الصفحة بقى في مكان واحد.

**الهيرو:** الرسمة والكلام في نفس الـ grid. على الصغير كل واحد في صف. ومن [[lg:]] الرسمة [[row-start-1]] زي الكلام، فبيبقوا فوق بعض من غير [[absolute]]. ومش من [[md:]]: على 768 الكلام كان بينزل على المية والتباين وصل 2.55.

**الكروت:** الموبايل كله [[col-span-12]]. ومن [[md:]] الكابينة ٧ أعمدة وبارتفاع صفين، والسمك والمعبد ٥ أعمدة، والعشا بالعرض كله:

| 1280 | العرض | الارتفاع |
|---|---|---|
| الكابينة | 647 | 711 |
| السمك | 457 | 348 |
| المعبد | 457 | 348 |
| العشا | 1120 | 324 |

**الأسعار بـ subgrid:** كل كارت [[row-span-4 grid grid-rows-subgrid]]، يعني بياخد صفوف القايمة نفسها. فالاسم والسعر والوصف والزرار على نفس الخط في التلاتة، حتى ووصف «٥ ليالي» أطول من التانيين. اتقاس على 1280: التلات زراير كلهم على 2247.

**جنيه/دولار من غير JavaScript:** checkbox عليه [[peer sr-only]]، يعني مستخبي بس الكيبورد بيوصله. والمفتاح المرسوم جنبه بياخد [[peer-checked:]]. والقسم كله [[group]]، وكل سعر مكتوب مرتين: الجنيه [[group-has-checked:hidden]]، والدولار [[hidden group-has-checked:inline]]. ومعناها: «لو جوه القسم حاجة متعلّم عليها». جرّبناه والـ JavaScript مقفول، وشغال.

**الأسئلة:** السكربت بيغيّر [[aria-expanded]] على الزرار و [[hidden]] على الإجابة، وبس. والسهم عليه [[in-aria-expanded:rotate-180]]، يعني «لو أنا جوه حاجة مفتوحة».

**لغتين من نفس الكلاسات:** [[ms-auto]] و [[start-4]] و [[end-4]] و [[text-start]] بيتقلبوا لوحدهم مع [[dir]]. زرار «احجز دلوقتي» عليه [[end-4]] بس، وبقى على 16px من الشمال في العربي و 16px من اليمين في الإنجليزي. وتلات حاجات مبتتقلبش لوحدها، فخدت variant:

- السهم: [[rtl:rotate-180]].
- دايرة المفتاح: [[rtl:peer-checked:after:-translate-x-6]]، لأن الـ translate دايمًا يمين.
- رسمة المركب: [[ltr:-scale-x-100]]. الناحية الفاضية للكلام يمين، فبنعكس الرسمة في الإنجليزي.

**القوسين المربعين تلات مرات بس:** [[max-w-[9ch]]] للعنوان، و [[object-[20%_100%]]] لقصّة الرسمة على الموبايل، و [[h-[max(47.5rem,40vw)]]] عشان الرسمة تطول مع الشاشات العريضة جدًا والكلام يفضل في السما. كل واحدة في مكان واحد، فمش محتاجة توكن.

**[[scroll-margin-top]]:** الهيدر اللازق بيغطي العنوان لما تنط عليه من لينك. [[page.js]] بيقيس ارتفاعه ويكتبه في [[--header-h]]، و [[in.css]] بيسيب المسافة دي فوق كل عنوان. الهيدر 56px على الكمبيوتر و 96px على الموبايل، فرقم ثابت كان هيبقى غلط في واحد منهم.

~~~text node matrix.js
ar  320 OK
ar  360 OK
... (كل العروض باللغتين)
en 1440 OK
en 1920 OK
dollars after Space: true | answer open after Enter: true
all sizes OK
~~~

**لما الأداة هي اللي غلطانة:** من غير سطر [[hidden]] اللي في [[matrix.js]]، التلاتين مقاس بيطلعوا BROKEN:

~~~text
ar  320 BROKEN out: اتخطى للمحتوى | small: اتخطى للمحتوى 1 | small: input 1
~~~

كلاس [[sr-only]] عن قصد عرضه 1px وبرّه الحافة بـ 1px: مستخبي من العين ومقروء لقارئ الشاشة. فالسكربت بيتخطى أي عنصر عليه [[clip-path: inset(50%)]]. قبل ما تصلّح صفحتك عشان أداة قالت غلط، اتأكد هي بتقيس إيه.

وحجم [[out.css]] بـ [[--minify]] طلع 18,967 بايت، والحد 30KB.` },
        { lvl: "فكرة",
          dir: "tw-rebrand",
          t: R`تحدّي الـ rebrand`,
          site: 1,
          pic: "tw-rebrand",
          what: R`خد صفحة Tailwind عملتها وغيّر هويتها كلها (ألوان، وخط، وزوايا، وتُقل الحروف) من [[@theme]] بس، من غير ما تفتح ولا ملف HTML. ولو معندكش صفحة، دي صفحة «رصيف ٧» من أول مشروع في الوحدة، خالصة وجاهزة للتغيير.`,
          tree: R`tw-rebrand/ | فولدر الموقع
  index.html | صفحة رصيف ٧ خالصة. ممنوع تتفتح
  src/ | المصدر
    in.css | الهوية القديمة. الملف الوحيد اللي بتغيّره
  css/ | ناتج الـ build. بيتعمل لوحده أول ما تشغّل الأمر
    out.css | الملف اللي الصفحة بتقراه | متعدّلش فيه بإيدك: أول حفظة هتمسح اللي كتبته
  package.json | اسم الأدوات ونسخها. npm بيعمله | بيه أي حد ياخد فولدرك ويكتب npm i يطلعله نفس النسخ
  node_modules/ | الأدوات نفسها | مش جزء من الموقع، فمبتترفعش معاه
  images/ | الصور
    logo.svg | اللوجو | ملف لوحده جوه img، فتوكنز الصفحة مبتوصلوش
  .gitignore | اللي git ميحفظوش: node_modules و out.css | الاتنين بيتعملوا بأمر، فمكانهم مش في السجل`,
          ready: R`الفولدر فيه صفحة «رصيف ٧» بهويتها القديمة، و [[.gitignore]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رصيف ٧: الحاويات النهارده</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-neutral-ink">
<header class="bg-neutral-ink text-white">
  <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
    <img src="images/logo.svg" alt="" width="64" height="64" class="size-9">
    <p class="text-xl font-black">رصيف ٧</p>
    <p class="ms-auto text-sm">الوردية الصباحية، من ٦ لـ ٢</p>
  </div>
</header>

<main>
  <section class="bg-sky">
    <div class="mx-auto grid max-w-6xl items-end gap-x-8 px-4 md:grid-cols-5">
      <div class="py-8 md:col-span-2 md:py-14">
        <h1 class="text-4xl/tight font-black md:text-6xl/tight">كل حاوية بلون حالتها</h1>
        <p class="mt-3 max-w-sm text-lg">بص على الرصّة تعرف اللي واقف واللي ماشي، من غير ما تفتح ولا ورقة.</p>
      </div>
      <div class="md:col-span-3">
        <svg viewBox="0 0 760 400" class="block w-full" role="img" aria-label="ونش بيرفع حاوية فوق رصّة حاويات، كل واحدة بلون حالتها">
          <path d="M0 330h760v70H0z" class="fill-sea"/><path d="M0 322h760v14H0z" class="fill-neutral-ink"/>
          <path d="M470 322V60M600 322V60M470 190h130M470 322l130-132M600 322L470 190" class="fill-none stroke-crane" stroke-width="12"/><path d="M180 60h560M470 20v40M180 60L470 20M740 60L470 20" class="fill-none stroke-crane" stroke-width="9"/><path d="M620 40h70v44h-70z" class="fill-neutral-ink"/>
          <path d="M262 60v72M338 60v72" class="fill-none stroke-neutral-ink" stroke-width="3"/><path d="M240 52h120v14H240z" class="fill-neutral-ink"/><g transform="translate(225 132)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(20 256)"><rect width="150" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(174 256)"><rect width="150" height="66" fill="gray" class="fill-neutral"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(328 256)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(20 190)"><rect width="150" height="66" fill="gray" class="fill-danger"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(482 256)"><rect width="106" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h106v5H0zM0 61h106v5H0z" opacity=".25"/></g><g transform="translate(606 256)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(606 190)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <path d="M40 352h90m40 18h120m60-22h70m60 26h130m30-24h80" class="fill-none stroke-page" stroke-width="5"/>
        </svg>
      </div>
    </div>
  </section>

  <div class="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-3">
    <section aria-labelledby="yard" class="rounded-xl bg-surface p-5 lg:col-span-2">
      <h2 id="yard" class="text-2xl font-black">على الرصيف دلوقتي</h2>
      <!-- the solid badges: a count for every status -->
      <ul class="mt-3 flex flex-wrap gap-2">
        <li class="rounded-full bg-ok px-3 py-1 text-sm font-bold text-white">اتسلّمت ١٨</li>
        <li class="rounded-full bg-warn px-3 py-1 text-sm font-bold text-white">في البحر ٧</li>
        <li class="rounded-full bg-danger px-3 py-1 text-sm font-bold text-white">متأخرة ٢</li>
        <li class="rounded-full bg-neutral px-3 py-1 text-sm font-bold text-white">مستنية ورق ٤</li>
        <li class="rounded-full bg-brand px-3 py-1 text-sm font-bold text-white">جديدة ٥</li>
      </ul>
      <table class="mt-4 w-full text-start">
        <thead class="text-sm"><tr class="border-b-2 border-neutral-ink"><th scope="col" class="py-2 text-start">الحاوية</th><th scope="col" class="text-start">فيها إيه</th><th scope="col" class="hidden text-start sm:table-cell">الوزن</th><th scope="col" class="text-start">الحالة</th></tr></thead>
        <!-- the soft badges: one in every row -->
        <tbody class="divide-y divide-neutral-soft">
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٧</td><td>قهوة خضرا</td><td class="hidden sm:table-cell">٢١٫٤ طن</td><td><span class="rounded-full bg-warn-soft px-3 py-0.5 text-sm font-bold text-warn-ink">في البحر</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٦</td><td>بلاط</td><td class="hidden sm:table-cell">٢٦ طن</td><td><span class="rounded-full bg-ok-soft px-3 py-0.5 text-sm font-bold text-ok-ink">اتسلّمت</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٥</td><td>قطن خام</td><td class="hidden sm:table-cell">١٤٫٢ طن</td><td><span class="rounded-full bg-danger-soft px-3 py-0.5 text-sm font-bold text-danger-ink">متأخرة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٤</td><td>موتورات مية</td><td class="hidden sm:table-cell">٩٫٨ طن</td><td><span class="rounded-full bg-neutral-soft px-3 py-0.5 text-sm font-bold text-neutral-ink">مستنية ورق</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٣</td><td>تمر معلّب</td><td class="hidden sm:table-cell">١٨ طن</td><td><span class="rounded-full bg-brand-soft px-3 py-0.5 text-sm font-bold text-brand-ink">جديدة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٢</td><td>زجاج</td><td class="hidden sm:table-cell">٢٢٫٥ طن</td><td><span class="rounded-full bg-ok-soft px-3 py-0.5 text-sm font-bold text-ok-ink">اتسلّمت</span></td></tr>
        </tbody>
      </table>
    </section>

    <div class="space-y-6">
    <section aria-labelledby="one" class="rounded-xl bg-surface p-5">
      <h2 id="one" class="text-2xl font-black">ح-٤٠٢٣</h2>
      <p class="mt-1">تمر معلّب، ١٨ طن. وصلت الفجر ولسه محدش استلمها.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        <button type="button" class="rounded-lg bg-brand px-5 py-2 font-bold text-white hover:bg-brand-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">ارفعها دلوقتي</button>
        <button type="button" class="rounded-lg bg-ok px-5 py-2 font-bold text-white hover:bg-ok-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">أكّد الاستلام</button>
        <button type="button" class="rounded-lg bg-danger px-5 py-2 font-bold text-white hover:bg-danger-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">وقّف الشحنة</button>
        <button type="button" class="rounded-lg border-2 border-neutral px-5 py-2 font-bold text-neutral-ink hover:bg-neutral-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">اطبع الورق</button>
      </div>
    </section>

    <section aria-labelledby="wind" class="rounded-xl bg-neutral-ink p-5 text-white">
      <h2 id="wind" class="text-2xl font-black">الريح ١٨ عقدة</h2>
      <p class="mt-1">الونش شغال عادي. بيقف لوحده لو عدّت ٣٥.</p>
    </section>
    </div>
  </div>
</main>
</body>
</html>
~~~

~~~css src/in.css
@import "tailwindcss";

/* every colour the page uses, by meaning. bg-brand, text-ok-ink, fill-danger… come from these names */
@theme {
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
  --color-page: #cfd6d8;
  --color-sky: #f4c430;
  --color-crane: #e0a800;
  --color-sea: #3c5a63;
  --color-surface: #ffffff;
  --color-neutral-ink: #14202b;
  --color-neutral-soft: #e6eaec;

  --color-neutral: #55636d;

  --color-brand: #0b5cad;
  --color-brand-soft: #d9e9f9;
  --color-brand-ink: #083c72;

  --color-ok: #1c7a3e;
  --color-ok-soft: #d6f0de;
  --color-ok-ink: #0f4a25;

  --color-warn: #a84300;
  --color-warn-soft: #ffe3cc;
  --color-warn-ink: #6b2b00;

  --color-danger: #b3122e;
  --color-danger-soft: #fbd9df;
  --color-danger-ink: #6f0a1c;
}
~~~

~~~text .gitignore
node_modules/
css/out.css
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#f4c430"/>
<rect x="10" y="34" width="20" height="16" fill="#14202b"/>
<rect x="34" y="34" width="20" height="16" fill="#14202b"/>
<rect x="22" y="15" width="20" height="16" fill="#14202b"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tw-rebrand.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tw-rebrand]] جواه الملفات اللي في الشجرة.

**٢. ادخل الفولدر.** من الترمنال:

~~~powershell
cd tw-rebrand
code .
~~~

~~~bash
cd tw-rebrand
code .
~~~

**٣. ركّب Tailwind وسيبه شغال.**

~~~bash
npm init -y
npm i -D tailwindcss@4.3.4 @tailwindcss/cli@4.3.4
npx @tailwindcss/cli -i src/in.css -o css/out.css --watch
~~~

[[--watch]] بيفضل شغال: كل ما تحفظ ملف بيطلّع [[css/out.css]] من جديد، وانت بتعمل refresh بس. ولو npm كتبلك تحذير [[install-scripts]] عن [[@parcel/watcher]] سيبه: [[--watch]] شغال من غيره. افتح [[index.html]] بدبل كليك: الونش الأصفر والصفحة الرمادي.

**٤. احفظ الهوية القديمة في git،** وخد صورة للشاشة:

~~~bash
git init
git add -A
git commit -m "first identity"
~~~

**٥. اختار إحساس واحد وامشي وراه.** «بار قديم»، أو «عيادة أطفال»، أو «جورنال». وبعدها غيّر القيم في [[@theme]] واحدة واحدة، من غير ما تغيّر ولا اسم.

**٦. اتأكد:** [[git diff --stat]] لازم يقول ملف واحد. وحط الصورتين جنب بعض.`,
          done: R`[[git diff --stat]] بيقول [[1 file changed]] وهو [[src/in.css]]. واللي يشوف الصورتين ميقولش إنها نفس الصفحة. ولو فيه حاجة متغيرتش تعرف تقول ليه. (غالبًا لون مكتوب [[[#...]]] أو اسم من ألوان Tailwind زي [[indigo-600]] بدل توكن بالمعنى.)`,
          ext: R`اعمل تلات هويات لنفس الصفحة وزرار بيبدّل بينهم زي مشروع «حروف». واكتب اختبار بيفشل لو ظهر [[#hex]] في أي ملف HTML.`,
          sol: R`دي هوية من عندنا: نبيتي وبمبي، وزوايا حادة، وحروف كتب رفيعة.

~~~css src/in.css
@import "tailwindcss";

/* the new identity: wine and pink, square corners, thin book letters. Not one HTML file opened */
@theme {
  --font-sans: Georgia, "Times New Roman", serif;
  --color-page: #5c1231;
  --color-sky: #f4b3bd;
  --color-crane: #d9698a;
  --color-sea: #7c2447;
  --color-surface: #fff6f0;
  --color-neutral-ink: #3d0c22;
  --color-neutral-soft: #f3dfd9;

  --color-neutral: #7a5560;

  --color-brand: #0f5f6b;
  --color-brand-soft: #d3ebee;
  --color-brand-ink: #083b43;

  --color-ok: #4c6a10;
  --color-ok-soft: #e4efc6;
  --color-ok-ink: #2f430a;

  --color-warn: #8a5600;
  --color-warn-soft: #fbe5b8;
  --color-warn-ink: #573600;

  --color-danger: #b0124a;
  --color-danger-soft: #fbd3e0;
  --color-danger-ink: #6d0a2d;

  /* Tailwind's own scales are tokens too: every rounded-lg, rounded-xl and font-black follows */
  --radius-lg: 0;
  --radius-xl: 0;
  --font-weight-black: 400;
  --font-weight-bold: 600;
}
~~~

~~~view 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رصيف ٧: الحاويات النهارده</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/out.css">
</head>
<body class="bg-page font-sans text-neutral-ink">
<header class="bg-neutral-ink text-white">
  <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
    <img src="images/logo.svg" alt="" width="64" height="64" class="size-9">
    <p class="text-xl font-black">رصيف ٧</p>
    <p class="ms-auto text-sm">الوردية الصباحية، من ٦ لـ ٢</p>
  </div>
</header>

<main>
  <section class="bg-sky">
    <div class="mx-auto grid max-w-6xl items-end gap-x-8 px-4 md:grid-cols-5">
      <div class="py-8 md:col-span-2 md:py-14">
        <h1 class="text-4xl/tight font-black md:text-6xl/tight">كل حاوية بلون حالتها</h1>
        <p class="mt-3 max-w-sm text-lg">بص على الرصّة تعرف اللي واقف واللي ماشي، من غير ما تفتح ولا ورقة.</p>
      </div>
      <div class="md:col-span-3">
        <svg viewBox="0 0 760 400" class="block w-full" role="img" aria-label="ونش بيرفع حاوية فوق رصّة حاويات، كل واحدة بلون حالتها">
          <path d="M0 330h760v70H0z" class="fill-sea"/><path d="M0 322h760v14H0z" class="fill-neutral-ink"/>
          <path d="M470 322V60M600 322V60M470 190h130M470 322l130-132M600 322L470 190" class="fill-none stroke-crane" stroke-width="12"/><path d="M180 60h560M470 20v40M180 60L470 20M740 60L470 20" class="fill-none stroke-crane" stroke-width="9"/><path d="M620 40h70v44h-70z" class="fill-neutral-ink"/>
          <path d="M262 60v72M338 60v72" class="fill-none stroke-neutral-ink" stroke-width="3"/><path d="M240 52h120v14H240z" class="fill-neutral-ink"/><g transform="translate(225 132)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(20 256)"><rect width="150" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(174 256)"><rect width="150" height="66" fill="gray" class="fill-neutral"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(328 256)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(20 190)"><rect width="150" height="66" fill="gray" class="fill-danger"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <g transform="translate(482 256)"><rect width="106" height="66" fill="gray" class="fill-ok"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h106v5H0zM0 61h106v5H0z" opacity=".25"/></g><g transform="translate(606 256)"><rect width="150" height="66" fill="gray" class="fill-warn"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g><g transform="translate(606 190)"><rect width="150" height="66" fill="gray" class="fill-brand"/><path d="M12 7v52M24 7v52M36 7v52M48 7v52M60 7v52M72 7v52M84 7v52M96 7v52M108 7v52M120 7v52M132 7v52" stroke="black" stroke-width="4" opacity=".16"/><path d="M0 0h150v5H0zM0 61h150v5H0z" opacity=".25"/></g>
          <path d="M40 352h90m40 18h120m60-22h70m60 26h130m30-24h80" class="fill-none stroke-page" stroke-width="5"/>
        </svg>
      </div>
    </div>
  </section>

  <div class="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-3">
    <section aria-labelledby="yard" class="rounded-xl bg-surface p-5 lg:col-span-2">
      <h2 id="yard" class="text-2xl font-black">على الرصيف دلوقتي</h2>
      <!-- the solid badges: a count for every status -->
      <ul class="mt-3 flex flex-wrap gap-2">
        <li class="rounded-full bg-ok px-3 py-1 text-sm font-bold text-white">اتسلّمت ١٨</li>
        <li class="rounded-full bg-warn px-3 py-1 text-sm font-bold text-white">في البحر ٧</li>
        <li class="rounded-full bg-danger px-3 py-1 text-sm font-bold text-white">متأخرة ٢</li>
        <li class="rounded-full bg-neutral px-3 py-1 text-sm font-bold text-white">مستنية ورق ٤</li>
        <li class="rounded-full bg-brand px-3 py-1 text-sm font-bold text-white">جديدة ٥</li>
      </ul>
      <table class="mt-4 w-full text-start">
        <thead class="text-sm"><tr class="border-b-2 border-neutral-ink"><th scope="col" class="py-2 text-start">الحاوية</th><th scope="col" class="text-start">فيها إيه</th><th scope="col" class="hidden text-start sm:table-cell">الوزن</th><th scope="col" class="text-start">الحالة</th></tr></thead>
        <!-- the soft badges: one in every row -->
        <tbody class="divide-y divide-neutral-soft">
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٧</td><td>قهوة خضرا</td><td class="hidden sm:table-cell">٢١٫٤ طن</td><td><span class="rounded-full bg-warn-soft px-3 py-0.5 text-sm font-bold text-warn-ink">في البحر</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٦</td><td>بلاط</td><td class="hidden sm:table-cell">٢٦ طن</td><td><span class="rounded-full bg-ok-soft px-3 py-0.5 text-sm font-bold text-ok-ink">اتسلّمت</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٥</td><td>قطن خام</td><td class="hidden sm:table-cell">١٤٫٢ طن</td><td><span class="rounded-full bg-danger-soft px-3 py-0.5 text-sm font-bold text-danger-ink">متأخرة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٤</td><td>موتورات مية</td><td class="hidden sm:table-cell">٩٫٨ طن</td><td><span class="rounded-full bg-neutral-soft px-3 py-0.5 text-sm font-bold text-neutral-ink">مستنية ورق</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٣</td><td>تمر معلّب</td><td class="hidden sm:table-cell">١٨ طن</td><td><span class="rounded-full bg-brand-soft px-3 py-0.5 text-sm font-bold text-brand-ink">جديدة</span></td></tr>
          <tr><td class="py-2.5 font-bold">ح-٤٠٢٢</td><td>زجاج</td><td class="hidden sm:table-cell">٢٢٫٥ طن</td><td><span class="rounded-full bg-ok-soft px-3 py-0.5 text-sm font-bold text-ok-ink">اتسلّمت</span></td></tr>
        </tbody>
      </table>
    </section>

    <div class="space-y-6">
    <section aria-labelledby="one" class="rounded-xl bg-surface p-5">
      <h2 id="one" class="text-2xl font-black">ح-٤٠٢٣</h2>
      <p class="mt-1">تمر معلّب، ١٨ طن. وصلت الفجر ولسه محدش استلمها.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        <button type="button" class="rounded-lg bg-brand px-5 py-2 font-bold text-white hover:bg-brand-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">ارفعها دلوقتي</button>
        <button type="button" class="rounded-lg bg-ok px-5 py-2 font-bold text-white hover:bg-ok-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">أكّد الاستلام</button>
        <button type="button" class="rounded-lg bg-danger px-5 py-2 font-bold text-white hover:bg-danger-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">وقّف الشحنة</button>
        <button type="button" class="rounded-lg border-2 border-neutral px-5 py-2 font-bold text-neutral-ink hover:bg-neutral-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-ink">اطبع الورق</button>
      </div>
    </section>

    <section aria-labelledby="wind" class="rounded-xl bg-neutral-ink p-5 text-white">
      <h2 id="wind" class="text-2xl font-black">الريح ١٨ عقدة</h2>
      <p class="mt-1">الونش شغال عادي. بيقف لوحده لو عدّت ٣٥.</p>
    </section>
    </div>
  </div>
</main>
</body>
</html>
~~~

ده الملف اللي الـ build بيطلّعه من [[--minify]] (11,252 بايت). هنا عشان المعاينة تشتغل، فمتكتبوش بإيدك:

~~~css css/out.css
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:Georgia, "Times New Roman", serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--container-sm:24rem;--container-6xl:72rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-4xl:2.25rem;--text-6xl:3.75rem;--font-weight-bold:600;--font-weight-black:400;--leading-tight:1.25;--radius-lg:0;--radius-xl:0;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-page:#5c1231;--color-sky:#f4b3bd;--color-crane:#d9698a;--color-sea:#7c2447;--color-surface:#fff6f0;--color-neutral-ink:#3d0c22;--color-neutral-soft:#f3dfd9;--color-neutral:#7a5560;--color-brand:#0f5f6b;--color-brand-soft:#d3ebee;--color-brand-ink:#083b43;--color-ok:#4c6a10;--color-ok-soft:#e4efc6;--color-ok-ink:#2f430a;--color-warn:#8a5600;--color-warn-soft:#fbe5b8;--color-warn-ink:#573600;--color-danger:#b0124a;--color-danger-soft:#fbd3e0;--color-danger-ink:#6d0a2d}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mx-auto{margin-inline:auto}.ms-auto{margin-inline-start:auto}.mt-1{margin-top:var(--spacing)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.max-w-sm{max-width:var(--container-sm)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-6>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-8{column-gap:calc(var(--spacing) * 8)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-neutral-soft>:not(:last-child)){border-color:var(--color-neutral-soft)}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-xl{border-radius:var(--radius-xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-neutral{border-color:var(--color-neutral)}.border-neutral-ink{border-color:var(--color-neutral-ink)}.bg-brand{background-color:var(--color-brand)}.bg-brand-soft{background-color:var(--color-brand-soft)}.bg-danger{background-color:var(--color-danger)}.bg-danger-soft{background-color:var(--color-danger-soft)}.bg-neutral{background-color:var(--color-neutral)}.bg-neutral-ink{background-color:var(--color-neutral-ink)}.bg-neutral-soft{background-color:var(--color-neutral-soft)}.bg-ok{background-color:var(--color-ok)}.bg-ok-soft{background-color:var(--color-ok-soft)}.bg-page{background-color:var(--color-page)}.bg-sky{background-color:var(--color-sky)}.bg-surface{background-color:var(--color-surface)}.bg-warn{background-color:var(--color-warn)}.bg-warn-soft{background-color:var(--color-warn-soft)}.fill-brand{fill:var(--color-brand)}.fill-danger{fill:var(--color-danger)}.fill-neutral{fill:var(--color-neutral)}.fill-neutral-ink{fill:var(--color-neutral-ink)}.fill-none{fill:none}.fill-ok{fill:var(--color-ok)}.fill-sea{fill:var(--color-sea)}.fill-warn{fill:var(--color-warn)}.stroke-crane{stroke:var(--color-crane)}.stroke-neutral-ink{stroke:var(--color-neutral-ink)}.stroke-page{stroke:var(--color-page)}.p-5{padding:calc(var(--spacing) * 5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-8{padding-block:calc(var(--spacing) * 8)}.text-start{text-align:start}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-4xl\/tight{font-size:var(--text-4xl);line-height:var(--leading-tight)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-brand-ink{color:var(--color-brand-ink)}.text-danger-ink{color:var(--color-danger-ink)}.text-neutral-ink{color:var(--color-neutral-ink)}.text-ok-ink{color:var(--color-ok-ink)}.text-warn-ink{color:var(--color-warn-ink)}.text-white{color:var(--color-white)}@media (hover:hover){.hover\:bg-brand-ink:hover{background-color:var(--color-brand-ink)}.hover\:bg-danger-ink:hover{background-color:var(--color-danger-ink)}.hover\:bg-neutral-soft:hover{background-color:var(--color-neutral-soft)}.hover\:bg-ok-ink:hover{background-color:var(--color-ok-ink)}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-neutral-ink:focus-visible{outline-color:var(--color-neutral-ink)}@media (min-width:40rem){.sm\:table-cell{display:table-cell}}@media (min-width:48rem){.md\:col-span-2{grid-column:span 2/span 2}.md\:col-span-3{grid-column:span 3/span 3}.md\:grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.md\:py-14{padding-block:calc(var(--spacing) * 14)}.md\:text-6xl\/tight{font-size:var(--text-6xl);line-height:var(--leading-tight)}}@media (min-width:64rem){.lg\:col-span-2{grid-column:span 2/span 2}.lg\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
~~~

**قبل وبعد:** قارنها بالشكل النهائي لأول مشروع. نفس الـ HTML بالحرف.

| | قبل | بعد |
|---|---|---|
| خلفية الصفحة | rgb(207, 214, 216) | rgb(92, 18, 49) |
| الخط | Segoe UI | Georgia |
| تُقل العنوان | 900 | 400 |
| زوايا الزراير | 8px | 0px |
| زوايا الصناديق | 12px | 0px |

**[[@theme]] مش للألوان بس:** Tailwind بيقرا منه مقاييسه هو كمان. [[rounded-lg]] بتقرا [[--radius-lg]]، و [[font-black]] بتقرا [[--font-weight-black]]، و [[font-sans]] بتقرا [[--font-sans]]. فسطر [[--radius-lg: 0]] غيّر كل الزراير مرة واحدة.

**الرسمة اتلوّنت لوحدها:** السما والونش والمية في الـ svg بكلاسات [[bg-sky]] و [[stroke-crane]] و [[fill-sea]]، فمشيوا مع الهوية. لو كانت ألوانهم [[#hex]] كان الونش هيفضل أصفر.

~~~text الترمنال
git status --short
 M src/in.css

git diff --stat
 src/in.css | 50 ++++++++++++++++++++++++++++----------------------
 1 file changed, 28 insertions(+), 22 deletions(-)
~~~

و [[css/out.css]] مش ظاهر لأنه في [[.gitignore]]. لو كان محفوظ في git، كل تغيير لون كان هيبان في ملفين.

**إيه اللي متغيرش، وليه:**

- **الكلام الأبيض على الزراير والشارات:** [[text-white]] مكتوبة ١٠ مرات، وده اسم لون من عند Tailwind مش توكن بالمعنى. لو عايزه يمشي مع الهوية اعمل [[--color-on-brand]] واستعمله.
- **الشارات لسه كبسولات:** [[rounded-full]] مكتوبة ١١ مرة، وده رقم كبير ثابت جوه Tailwind، ومفيش توكن بيغيّره.
- **اللوجو:** ملف svg جوه [[<img>]]، ومتغيرات الصفحة مبتدخلش جواه.` }
      ],
      items: [
        {
          cmd: "Tailwind v4",
          ref: [
            { t: "Tailwind CSS: Installing with Vite", url: "https://tailwindcss.com/docs/installation/using-vite" },
            { t: "Tailwind CSS: Tailwind CLI", url: "https://tailwindcss.com/docs/installation/tailwind-cli" },
            { t: "Tailwind CSS: Upgrade guide (v3 → v4)", url: "https://tailwindcss.com/docs/upgrade-guide" },
            { t: "Tailwind CSS: Styling with utility classes", url: "https://tailwindcss.com/docs/styling-with-utility-classes" },
          ],
          title: "إزاي كلاس زي p-4 بيبقى CSS",
          desc: R`Tailwind مش مكتبة مكونات. هو أداة بتقرا ملفات مشروعك، وتلاقي أسماء كلاسات زي [[flex]] و [[p-4]] و [[text-lg]]، وتطلّع ملف CSS فيه القواعد دي بس. فانت بتنسّق من جوه الـ HTML أو الـ JSX مباشرة.

في v4 الإعداد كله في CSS: سطر [[@import "tailwindcss";]] في ملف الـ CSS الرئيسي، و plugin لأداة الـ build (Vite، أو PostCSS في Next). مفيش [[tailwind.config.js]] إلا لو عايزه.`,
          example: R`npm install tailwindcss @tailwindcss/vite
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [react(), tailwindcss()] });
// src/index.css
@import "tailwindcss";
// src/App.tsx
<button className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500">حفظ</button>
// في Next.js بدل plugin الـ Vite: npm i -D tailwindcss @tailwindcss/postcss
// postcss.config.mjs
export default { plugins: { "@tailwindcss/postcss": {} } };`,
          try: R`نفّذ الإعداد في مشروع الـ lab وحط الزرار في App.tsx. افتح DevTools › Sources وافتح ملف الـ CSS: هتلاقي [[.px-4]] موجودة و [[.px-5]] مش موجودة لأنك مكتبتهاش. اكتب [[px-5]] واحفظ وشوفها اتضافت.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في component: [[const c = "red"; el.className = $__btbg-$__{c}-500$__bt]]. الخلفية هتبقى حمرا؟ ابني وشوف [[out.css]].`, done: R`مفيش [[.bg-red-500]] في الـ CSS (grep مبيلاقيهاش)، فمفيش خلفية: Tailwind بيدوّر على **نص الكلاس كامل** في الملفات ومبيشغّلش الكود. والحل map فيه الأسماء كاملة: [[{ red: "bg-red-500", green: "bg-green-500" }]].`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كلاس ديناميكي</title><link rel="stylesheet" href="out.css"></head>
<body>
<div id="el" class="p-4">كارت</div>
<script>
  const c = "red";
  document.getElementById("el").className = $__btbg-$__{c}-500$__bt;
$__lt/script>
</body>
</html>
~~~

~~~bash
npx @tailwindcss/cli -i in.css -o out.css
grep -c "bg-red-500" out.css
~~~

الخلفية مش هتبقى حمرا. والتصليح map فيه أسماء الكلاسات كاملة:

~~~html fixed.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كلاس كامل</title><link rel="stylesheet" href="out.css"></head>
<body>
<div id="el" class="p-4">كارت</div>
<script>
  const colors = { red: "bg-red-500", green: "bg-green-500" };
  const c = "red";
  document.getElementById("el").className = colors[c];
$__lt/script>
</body>
</html>
~~~

**ليه:** Tailwind مبيشغّلش الكود بتاعك. هو بيقرا ملفاتك كنص عادي، ويدوّر على أي كلمة شكلها كلاس، ويولّد CSS للي لقاه بس. النص [[bg-$__{c}-500]] مفيهوش الكلمة [[bg-red-500]]، فمحدش ولّدها. في المتصفح الـ class بيتحط صح، بس مفيش قاعدة CSS بالاسم ده.

والـ map بينجح لأن الكلمتين [["bg-red-500"]] و [["bg-green-500"]] مكتوبين بالحرف في الملف.

**الغلطة الشائعة:** تفحص Elements وتشوف [[class="bg-red-500"]] فتفتكر إن المشكلة في الـ CSS order. افحص [[out.css]] الأول: لو الكلاس مش فيه، يبقى Tailwind ماشافوش.

~~~text الناتج
قبل:  grep على out.css مبيلاقيش .bg-red-500
      backgroundColor = rgba(0, 0, 0, 0) (شفاف)
بعد:  .bg-red-500 و .bg-green-500 الاتنين موجودين
      backgroundColor = oklch(0.637 0.237 25.331) (أحمر)
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كلاس ديناميكي</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.p-4{padding:calc(var(--spacing) * 4)}}
</style></head>
<body>
<div id="el" class="p-4">كارت</div>
<script>
  const c = "red";
  document.getElementById("el").className = $__btbg-$__{c}-500$__bt;
</script>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** من غير Vite: فولدر فيه [[index.html]] و [[in.css]] (سطر [[@import "tailwindcss";]] بس)، وشغّل [[npx @tailwindcss/cli -i in.css -o out.css --watch]]، واعمل كارت سعر كامل بالكلاسات بس.`, done: R`كل ما تحفظ الـ HTML الـ CLI بيطبع [[Done in ...ms]] و [[out.css]] بيتحدث، والكارت شكله كامل، و grep على [[out.css]] بيلاقي الكلاسات اللي استخدمتها بس (مثلًا [[.p-6]] موجودة و [[.p-7]] لأ لو مكتبتهاش).`, sol: R`~~~css in.css
@import "tailwindcss";
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>باقة شهرية</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="grid min-h-dvh place-items-center bg-gray-100 p-4 text-gray-900">
<main class="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
  <h1 class="text-lg font-bold">الباقة الاحترافية</h1>
  <p class="mt-2 text-sm text-gray-600">لفريق صغير بيبني منتج حقيقي.</p>
  <p class="mt-4 text-4xl font-extrabold">499 <span class="text-base font-medium text-gray-600">جنيه في الشهر</span></p>
  <ul class="mt-4 space-y-2 text-sm">
    <li>١٠ مشاريع</li>
    <li>٥٠ جيجا مساحة</li>
    <li>دعم في نفس اليوم</li>
  </ul>
  <a href="#signup" class="mt-6 block rounded-lg bg-teal-700 px-4 py-3 text-center font-semibold text-white hover:bg-teal-800">ابدأ دلوقتي</a>
</main>
</body>
</html>
~~~

~~~bash
npx @tailwindcss/cli -i in.css -o out.css --watch
~~~

**بيحصل إيه:** [[-i]] الملف اللي بتكتبه، و [[-o]] الملف اللي المتصفح بيقراه، و [[--watch]] يفضل صاحي ويعيد الـ build مع كل حفظ. الصفحة بتربط [[out.css]] مش [[in.css]]، لأن [[in.css]] لسه فيه [[@import "tailwindcss"]] اللي المتصفح مبيفهموش.

الكارت كله كلاسات: [[grid min-h-dvh place-items-center]] بتوسّطه، و [[max-w-sm]] بيحد عرضه، و [[w-full]] بيخليه ياخد المتاح على الموبايل، و [[space-y-2]] مسافة بين عناصر اللستة.

**الغلطة الشائعة:** تعدّل الـ HTML والـ CLI مش شغال، فالكلاس الجديد ميطلعش وتفتكر إنه غلط. لازم [[--watch]] شغال في ترمنال، أو تعيد الـ build.

~~~text الناتج
≈ tailwindcss v4.3.4

Done in 75ms
Done in 6ms      (بعد ما حفظت الـ HTML)

grep على out.css: .p-6 موجودة ، .p-7 مش موجودة
ولما زوّدت عنصر class="p-7" وحفظت: .p-7 ظهرت من غير ما أعمل حاجة
حجم out.css: 10,300 byte

على 360: الكارت 328 × 325 ، scrollWidth = clientWidth ، axe صفر
~~~

~~~view 360 360 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>باقة شهرية</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-space-y-reverse:0;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-700:oklch(51.1% .096 186.391);--color-teal-800:oklch(43.7% .078 188.216);--color-gray-100:oklch(96.7% .003 264.542);--color-gray-600:oklch(44.6% .03 256.802);--color-gray-900:oklch(21% .034 264.665);--color-white:#fff;--spacing:.25rem;--container-sm:24rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:.5rem;--radius-2xl:1rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.block{display:block}.grid{display:grid}.min-h-dvh{min-height:100dvh}.w-full{width:100%}.max-w-sm{max-width:var(--container-sm)}.place-items-center{place-items:center}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-lg{border-radius:var(--radius-lg)}.bg-gray-100{background-color:var(--color-gray-100)}.bg-teal-700{background-color:var(--color-teal-700)}.bg-white{background-color:var(--color-white)}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-3{padding-block:calc(var(--spacing) * 3)}.text-center{text-align:center}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-gray-600{color:var(--color-gray-600)}.text-gray-900{color:var(--color-gray-900)}.text-white{color:var(--color-white)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}@media (hover:hover){.hover\:bg-teal-800:hover{background-color:var(--color-teal-800)}}}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
</style>
</head>
<body class="grid min-h-dvh place-items-center bg-gray-100 p-4 text-gray-900">
<main class="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
  <h1 class="text-lg font-bold">الباقة الاحترافية</h1>
  <p class="mt-2 text-sm text-gray-600">لفريق صغير بيبني منتج حقيقي.</p>
  <p class="mt-4 text-4xl font-extrabold">499 <span class="text-base font-medium text-gray-600">جنيه في الشهر</span></p>
  <ul class="mt-4 space-y-2 text-sm">
    <li>١٠ مشاريع</li>
    <li>٥٠ جيجا مساحة</li>
    <li>دعم في نفس اليوم</li>
  </ul>
  <a href="#signup" class="mt-6 block rounded-lg bg-teal-700 px-4 py-3 text-center font-semibold text-white hover:bg-teal-800">ابدأ دلوقتي</a>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس المشروع بـ build عادي وبـ [[--minify]]. قيس الحجم في الحالتين، وبعدين زوّد ٢٠ كلاس جديد وقيس تاني.`, done: R`عندك ٤ أرقام بالـ byte (في معمل صغير طلع 17,900 من غير minify و 14,729 بيه)، والحجم بيزيد على قد الكلاسات الجديدة بس مش بالآلاف، وكتبت ليه (Tailwind بيطلّع اللي استخدمته بس).`, sol: R`~~~bash
npx @tailwindcss/cli -i in.css -o out.css
wc -c out.css
npx @tailwindcss/cli -i in.css -o out.css --minify
wc -c out.css
# زوّد 20 كلاس جديد في الـ HTML (p-1 و m-2 و underline و flex و border-2 ...) وكرر
~~~

**ليه الزيادة صغيرة:** كل كلاس جديد بيضيف قاعدته بس، حوالي 50 إلى 70 byte، مش مكتبة جديدة. والحجم الأساسي (الـ reset والمتغيرات والـ theme المستخدم) ثابت.

**[[--minify]]** بيشيل المسافات والأسطر الجديدة. الفرق هنا حوالي 15٪ قبل الضغط. ولما السيرفر يعمل gzip أو brotli الفرق بيقل، بس لسه مفيد.

**الغلطة الشائعة:** تفتكر إن الزيادة بالآلاف زي Bootstrap لما تضيف component. هنا الكلاس المكرر ١٠٠ مرة في الـ HTML قاعدته في الـ CSS مرة واحدة.

~~~text الناتج
                  من غير minify    بـ --minify
كارت السعر        10,300           8,742
بعد 20 كلاس       11,659           9,771
الزيادة           1,359            1,029

يعني حوالي 68 byte للكلاس من غير minify، و 51 byte بيه.
~~~

(الأرقام بتتغيّر مع نسخة Tailwind وعدد كلاساتك.)` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة 404 لموقع متخيل بـ Tailwind بس: رقم كبير ورسالة وزرارين في نص الشاشة ([[grid place-items-center min-h-dvh]])، وألوان للوضع الغامق بـ [[dark:]].`, done: R`الصفحة متوسّطة على 360 و 1280، ومن DevTools › Rendering مع [[prefers-color-scheme: dark]] الألوان بتتقلب، ومفيش ولا سطر CSS بتاعك غير الـ [[@import]].`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصفحة مش موجودة</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
<main class="grid min-h-dvh place-items-center p-6 text-center">
  <div>
    <p class="text-8xl font-black text-teal-700 dark:text-teal-300">404</p>
    <h1 class="mt-4 text-2xl font-bold">الصفحة دي مش موجودة</h1>
    <p class="mt-2 text-gray-600 dark:text-gray-400">يمكن الرابط اتغيّر أو اتكتب غلط.</p>
    <div class="mt-6 flex flex-wrap justify-center gap-3">
      <a href="/" class="rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 dark:bg-teal-300 dark:text-gray-950 dark:hover:bg-teal-200">الرئيسية</a>
      <a href="/contact" class="rounded-lg border border-gray-300 px-5 py-3 font-semibold hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800">كلّمنا</a>
    </div>
  </div>
</main>
</body>
</html>
~~~

و [[in.css]] سطر واحد: [[@import "tailwindcss";]].

**ليه شغال:**

- [[grid min-h-dvh place-items-center]]: grid بخلية واحدة، ارتفاعها الشاشة كلها، والمحتوى في نصها. [[dvh]] بدل [[vh]] عشان شريط المتصفح على الموبايل.
- [[dark:]] افتراضيًا بيتحول لـ [[@media (prefers-color-scheme: dark)]]، فالصفحة بتسمع لإعداد الجهاز من غير JavaScript.
- لون الرقم والزرار اتغيّر في الغامق كمان ([[teal-700]] لـ [[teal-300]])، لأن اللون الغامق على خلفية غامقة بيضيع.
- [[flex-wrap]] على الزرارين عشان ينزلوا تحت بعض لو الشاشة صغيرة بدل ما يطلعوا برا.

**الغلطة الشائعة:** تقلب الخلفية بس وتنسى لون النص الباهت والزرار، فالصفحة تبقى غامقة بس مقروءة بالعافية. جرّب الوضعين ومعاهم axe.

~~~text الناتج
                   360 light         360 dark          1280
مركز المحتوى      (180, 400)        (180, 400)        (640, 400)
خلفية body         rgb(255,255,255)  oklch(0.13 ...)   نفس الاتنين
لون الرقم 404      oklch(0.511 ...)  oklch(0.855 ...)
scrollWidth        360               360               1280
axe                صفر               صفر               صفر

في CSS مكتوب سطر واحد بتاعك: @import.
~~~

~~~view 300 300 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصفحة مش موجودة</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-200:oklch(91% .096 180.426);--color-teal-300:oklch(85.5% .138 181.071);--color-teal-700:oklch(51.1% .096 186.391);--color-teal-800:oklch(43.7% .078 188.216);--color-gray-100:oklch(96.7% .003 264.542);--color-gray-300:oklch(87.2% .01 258.338);--color-gray-400:oklch(70.7% .022 261.325);--color-gray-600:oklch(44.6% .03 256.802);--color-gray-700:oklch(37.3% .034 259.733);--color-gray-800:oklch(27.8% .033 256.848);--color-gray-900:oklch(21% .034 264.665);--color-gray-950:oklch(13% .028 261.692);--color-white:#fff;--spacing:.25rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-black:900;--radius-lg:.5rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.min-h-dvh{min-height:100dvh}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.justify-center{justify-content:center}.gap-3{gap:calc(var(--spacing) * 3)}.rounded-lg{border-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-gray-300{border-color:var(--color-gray-300)}.bg-teal-700{background-color:var(--color-teal-700)}.bg-white{background-color:var(--color-white)}.p-6{padding:calc(var(--spacing) * 6)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-3{padding-block:calc(var(--spacing) * 3)}.text-center{text-align:center}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-gray-600{color:var(--color-gray-600)}.text-gray-900{color:var(--color-gray-900)}.text-teal-700{color:var(--color-teal-700)}.text-white{color:var(--color-white)}@media (hover:hover){.hover\:bg-gray-100:hover{background-color:var(--color-gray-100)}.hover\:bg-teal-800:hover{background-color:var(--color-teal-800)}}@media (prefers-color-scheme:dark){.dark\:border-gray-700{border-color:var(--color-gray-700)}.dark\:bg-gray-950{background-color:var(--color-gray-950)}.dark\:bg-teal-300{background-color:var(--color-teal-300)}.dark\:text-gray-100{color:var(--color-gray-100)}.dark\:text-gray-400{color:var(--color-gray-400)}.dark\:text-gray-950{color:var(--color-gray-950)}.dark\:text-teal-300{color:var(--color-teal-300)}@media (hover:hover){.dark\:hover\:bg-gray-800:hover{background-color:var(--color-gray-800)}.dark\:hover\:bg-teal-200:hover{background-color:var(--color-teal-200)}}}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}
</style>
</head>
<body class="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
<main class="grid min-h-dvh place-items-center p-6 text-center">
  <div>
    <p class="text-8xl font-black text-teal-700 dark:text-teal-300">404</p>
    <h1 class="mt-4 text-2xl font-bold">الصفحة دي مش موجودة</h1>
    <p class="mt-2 text-gray-600 dark:text-gray-400">يمكن الرابط اتغيّر أو اتكتب غلط.</p>
    <div class="mt-6 flex flex-wrap justify-center gap-3">
      <a href="/" class="rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 dark:bg-teal-300 dark:text-gray-950 dark:hover:bg-teal-200">الرئيسية</a>
      <a href="/contact" class="rounded-lg border border-gray-300 px-5 py-3 font-semibold hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800">كلّمنا</a>
    </div>
  </div>
</main>
</body>
</html>
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من وثائق Tailwind (صفحة «Detecting classes in source files»): إزاي تخلي Tailwind يقرا فولدر برا المشروع، وإزاي تمنعه من فولدر جواه؟ جرّب الاتنين.`, done: R`لقيت [[@source "../shared";]] و [[@source not "../legacy";]] (المسار من مكان ملف الـ CSS)، وأثبت بـ grep: كلاس موجود في shared بس ظهر في [[out.css]]، وكلاس موجود في legacy بس مظهرش.`, sol: R`~~~text شكل الفولدرات
v4-4/
  shared/card.html       فيه p-72
  app/
    src/in.css
    src/index.html       فيه p-1
    legacy/old.html      فيه p-71
~~~

~~~css app/src/in.css
@import "tailwindcss";
@source "../../shared";
@source not "../legacy";
~~~

~~~bash
cd app/src
npx @tailwindcss/cli -i in.css -o out.css
grep -c "p-72" out.css
grep -c "p-71" out.css
~~~

**الإجابة من صفحة «Detecting classes in source files»:** [[@source]] بيضيف مسار يتفحص، و [[@source not]] بيستبعد مسار. والمسار دايمًا محسوب من مكان ملف الـ CSS، مش من مكان تشغيل الأمر. عشان كده [[../../shared]] من [[app/src]] بيوصل لـ [[shared]].

**إمتى تحتاجهم:** الأول لو عندك monorepo والمكونات في package برا المشروع. والتاني لو فيه كود قديم أو ملفات كبيرة فيها كلمات شبه الكلاسات بتكبّر الـ CSS على الفاضي.

**الغلطة الشائعة:** تكتب المسار من جذر المشروع زي [[@source "shared"]]، فمحدش بيقولك إن المسار غلط، والكلاسات بس مبتطلعش. تأكد بـ grep دايمًا.

~~~text الناتج
Done in 42ms
.p-72 (في shared فقط)   موجودة في out.css
.p-71 (في legacy فقط)   مش موجودة
.p-1  (في src)          موجودة
~~~` },
          ],
          deep: {
            why: R`في CSS العادي بتقعد تخترع أسماء ([[.card-header-title-wrapper]])، وتتنقّل بين ملفين، والملف بيكبر للأبد لأن محدش بيجرؤ يمسح قاعدة مش عارف مين بيستخدمها. Tailwind بيحط التنسيق جنب العنصر، والـ CSS النهائي فيه اللي مستخدم بس، فبيفضل صغير مهما المشروع كبر.`,
            how: R`محرّك v4 (Oxide) أسرع بكتير: الأجزاء التقيلة زي اللف على الملفات مكتوبة بـ Rust، والباقي TypeScript. وقت الـ dev والـ build بيعمل كده:

1) بيلف على ملفات المشروع لوحده (automatic source detection)، وبيتجاهل اللي في [[.gitignore]] (زي node_modules) والملفات الـ binary. ولو فيه فولدر برا المشروع (باكدج UI في monorepo) بتضيفه بـ [[@source "../packages/ui";]].

2) بيقسّم كل ملف لكلمات ويشوف مين فيهم اسم utility صالح ([[p-4]] و [[md:flex]]). هو مش بيفهم JavaScript، بيدوّر على نصوص، عشان كده الكلاس لازم يبقى مكتوب كامل في الكود.

3) بيطلّع CSS للكلمات دي بس، مترتّب في cascade layers: [[theme]] (المتغيرات)، و [[base]] (الـ Preflight: reset بيشيل الـ margins الافتراضية ويحط [[box-sizing: border-box]] على كل حاجة)، و [[components]]، و [[utilities]].

والقيم بقت متغيرات: [[p-4]] بقت [[padding: calc(var(--spacing) * 4)]]، فأي رقم بيشتغل ([[p-13]] و [[h-17]]) من غير إعداد.

في Vite الـ plugin بيشتغل جوه الـ bundler. وفي Next الـ plugin بتاع PostCSS، و [[@import "tailwindcss"]] في [[app/globals.css]] المستورد في الـ root layout.`,
            when: R`أي مشروع React أو Next جديد. ولو المشروع v3 فيه [[tailwind.config.js]] و [[@tailwind base]]، فيه أداة ترقية رسمية: [[npx @tailwindcss/upgrade]].`,
            mistakes: R`تبني اسم الكلاس بـ string: [[bg-$__{color}-500]]، و Tailwind مش هيشوفه ومش هيطلّعه. اكتب الأسماء كاملة في object: [[{ red: "bg-red-500", green: "bg-green-500" }]]. وتستخدم أسماء v3 في v4: [[shadow-sm]] بتاعة v3 اسمها دلوقتي [[shadow-xs]]، و [[shadow-sm]] في v4 بقت أكبر (هي [[shadow]] القديمة)، و [[outline-none]] بقت [[outline-hidden]]، و [[ring]] بقى 1px، ولون الـ border الافتراضي بقى [[currentColor]] مش رمادي. وتكتب [[@tailwind base;]] بتاعة v3 في مشروع v4.`
          },
          teach: R`## من كلمة في className لقاعدة CSS

نفّذنا المثال حرفيًا: مشروع Vite + React فيه الإعداد ده بالظبط (Tailwind 4.3.3 و Vite 8)، وعملنا [[npx vite build]]، وقرينا ملف الـ CSS اللي طلع، وفتحنا الصفحة في Chrome وقسنا الزرار.

---

## ١. التسطيب

~~~bash
npm install tailwindcss @tailwindcss/vite
~~~

باكدجين: [[tailwindcss]] نفسه (المحرك)، و [[@tailwindcss/vite]] الـ plugin اللي بيشغّله جوه Vite. الـ [[@]] في أول الاسم معناه إن الباكدج جوه «scope» اسمه tailwindcss على npm.

## ٢. [[vite.config.ts]]

~~~text vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [react(), tailwindcss()] });
~~~

- [[import ... from "..."]]: هات حاجة من باكدج.
- [[defineConfig({...})]]: دالة من Vite بتاخد الإعداد (وبتخلي المحرر يكمّلك الخصائص).
- [[plugins: [react(), tailwindcss()]]]: قايمة plugins. كل واحد دالة بتتنده بـ [[()]] وبترجع plugin. [[react()]] بيفهّم Vite الـ JSX، و [[tailwindcss()]] بيولّد الـ CSS.
- [[export default]]: ده اللي الملف بيطلّعه، و Vite بيقراه.

## ٣. [[src/index.css]]

~~~text src/index.css
@import "tailwindcss";
~~~

السطر ده بيجيب ٣ حاجات: الـ theme (المتغيرات زي الألوان والمسافات)، و Preflight (reset)، والـ utilities. والملف ده لازم يتعمله import في [[main.tsx]] ([[import "./index.css";]]).

## ٤. الزرار

~~~text src/App.tsx
<button className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500">حفظ</button>
~~~

[[className]] هو [[class]] في JSX. وكل كلمة جواه utility:

| الكلاس | القاعدة اللي طلعت في الـ CSS | القيمة المتقاسة على الزرار |
|---|---|---|
| [[rounded-lg]] | [[border-radius: var(--radius-lg)]] و [[--radius-lg: .5rem]] | 8px |
| [[bg-indigo-600]] | [[background-color: var(--color-indigo-600)]] | oklch(0.511 0.262 276.966) |
| [[px-4]] | [[padding-inline: calc(var(--spacing) * 4)]] و [[--spacing: .25rem]] | 16px يمين وشمال |
| [[py-2]] | نفس الفكرة × 2 | 8px فوق وتحت |
| [[text-white]] | لون الكلام أبيض | rgb(255, 255, 255) |
| [[hover:bg-indigo-500]] | جوه [[@media (hover:hover)]] | oklch(0.585 0.233 277.117) وقت الـ hover |

- [[px]] = padding على المحور x (يمين وشمال)، و [[py]] على y (فوق وتحت).
- [[padding-inline]] = الجنبين حسب اتجاه الكلام. و [[calc(var(--spacing) * 4)]] = 0.25rem × 4 = 1rem = 16px.
- قاعدة الـ hover نفسها في الملف كانت كده:

~~~text من الـ CSS الناتج
@media (hover:hover){.hover\:bg-indigo-500:hover{background-color:var(--color-indigo-500)}}
~~~

الـ [[\:]] لأن [[:]] جوه اسم كلاس لازم يتعمله escape، و [[@media (hover:hover)]] = على الأجهزة اللي فيها ماوس بس.

الزرار طلع 62.73 × 40، والـ CSS كله 4668 byte (1.6 KB بعد gzip).

### Preflight اشتغل كمان

على نفس الصفحة: [[margin]] بتاع الـ body بقى 0px، و [[box-sizing]] على الزرار [[border-box]]، والـ border بقى [[0px solid]]. ده الـ reset اللي بيجي مع [[@import "tailwindcss"]].

## ٥. التجربة: [[px-5]] بدل [[px-4]]

| | في الـ CSS | padding الجنبين | عرض الزرار |
|---|---|---|---|
| [[px-4]] | [[.px-4]] بس | 16px | 62.73 |
| [[px-5]] | [[.px-5]] بس، و [[.px-4]] اختفت | 20px | 70.73 |

وحاجة اتعلمناها بالغلط: أول مرة المشروع مكانش فيه [[.gitignore]]، فـ Tailwind قرا فولدر [[dist]] القديم ولقى فيه [[px-4]]، فطلّع الاتنين. لما ضفنا [[.gitignore]] فيه [[dist]] و [[node_modules]] طلع اللي مستخدم بس. ده لأن Tailwind بيلف على ملفات المشروع كلها وبيتجاهل اللي في [[.gitignore]].

## ٦. Next.js (من الـ docs الرسمية، متجرّبش هنا)

~~~bash
npm i -D tailwindcss @tailwindcss/postcss
~~~

~~~text postcss.config.mjs
export default { plugins: { "@tailwindcss/postcss": {} } };
~~~

[[-D]] = devDependency (أداة build مش كود بيتبعت للمتصفح). Next بيستخدم PostCSS، فالـ plugin بتاعه هنا بدل plugin الـ Vite، و [[@import "tailwindcss";]] في [[app/globals.css]].

## الخلاصة

- الإعداد: باكدج + plugin + سطر [[@import "tailwindcss";]].
- Tailwind بيقرا ملفاتك كنص ويطلّع قاعدة لكل كلاس لقاه بس، فالكلاس لازم يتكتب كامل.
- القيم متغيرات: [[px-4]] = [[--spacing]] × 4، والألوان [[--color-*]].
- [[hover:]] ملفوف في [[@media (hover:hover)]].`,
          lines: [
            "سطّب Tailwind والـ plugin بتاع Vite (في مشروع الـ lab).",
            R`[[defineConfig]] من Vite: دالة بتلف الإعداد عشان المحرر يكمّلك أسماء الخيارات.`,
            R`plugin الـ React: بيخلي Vite يفهم ملفات JSX ويعمل تحديث سريع وانت بتعدّل.`,
            R`plugin الـ Tailwind الرسمي لـ Vite: بيقرا ملفاتك ويطلّع الـ CSS وقت الـ dev والـ build.`,
            "ضيفه جنب React، وده كل الإعداد في Vite.",
            "السطر الوحيد في ملف الـ CSS: بيجيب الـ theme والـ reset (Preflight) والـ utilities.",
            "زرار كامل من غير ولا سطر CSS: تدوير، وخلفية، ومسافات، ولون كلام، ولون عند الـ hover.",
            R`في Next.js: PostCSS بالـ plugin بتاعه، و [[@import]] نفسه في globals.css.`
          ],
          sol: R`الزرار بيظهر بنفسجي غامق (indigo-600) والكلام أبيض ومدوّر، ولما تقف عليه بالماوس بيفتح شوية (indigo-500). في Sources (أو في Elements › Styles على الزرار) هتلاقي CSS متولد فيه قواعد زي دي بالظبط (من Tailwind v4.3):

[[.px-4 { padding-inline: calc(var(--spacing) * 4); }]] و [[--spacing: 0.25rem]] متعرّف على [[:root]]، يعني 1rem. ومش هتلاقي [[.px-5]] خالص. اكتب [[px-5]] بدل [[px-4]] واحفظ: الـ Vite بيحدّث الصفحة من غير refresh، والقاعدة [[.px-5]] ظهرت في الملف، و [[.px-4]] اختفت لو مبقتش مستخدمة في أي حتة. وقاعدة الـ hover هتلاقيها ملفوفة جوه [[@media (hover: hover)]]، فعلى الموبايل بالـ touch مش بتعلق.

لو مفيش أي ستايل اتطبق: اتأكد إن [[tailwindcss()]] في plugins بتاعة vite.config، وإن [[@import "tailwindcss";]] في أول ملف CSS، وإن الملف ده متعمله import في [[main.tsx]]. ولو الملف فيه كلاسات كتير مش كاتبها، ده الـ preflight (reset) والـ theme، وده طبيعي.`
        },
        {
          cmd: "@theme",
          ref: [
            { t: "Tailwind CSS: Theme variables", url: "https://tailwindcss.com/docs/theme" },
            { t: "Tailwind CSS: Functions and directives", url: "https://tailwindcss.com/docs/functions-and-directives" },
          ],
          title: "ألوانك وخطوطك تبقى كلاسات",
          desc: R`[[@theme]] في ملف الـ CSS بيعرّف الـ design tokens، وكل متغير بيطلّع كلاسات: [[--color-brand]] بيطلّع [[bg-brand]] و [[text-brand]] و [[border-brand]]، و [[--font-display]] بيطلّع [[font-display]]، و [[--breakpoint-3xl]] بيطلّع [[3xl:]].

و [[@theme inline]] لما التوكن نفسه بيشاور على متغير تاني (زي خط من next/font، أو لون بيتغير مع الثيم).`,
          example: R`@import "tailwindcss";
@theme {
  --color-brand: oklch(0.55 0.2 265);
  --color-brand-soft: oklch(0.95 0.03 265);
  --font-display: "Cairo", system-ui, sans-serif;
  --radius-card: 1.25rem;
  --breakpoint-3xl: 120rem;
}
@theme inline {
  --color-bg: var(--bg);
  --color-fg: var(--fg);
}
:root { --bg: white; --fg: oklch(0.21 0.03 265); }`,
          try: R`ضيف [[--color-brand]] واستخدم [[bg-brand text-white]] على زرار. وبعدين افتح الـ CSS الناتج ودوّر على [[--color-brand]]: هتلاقيه على [[:root]] كمتغير عادي، يعني تقدر تستخدمه في CSS عادي بـ [[var(--color-brand)]] كمان.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[@theme { --fonts-display: "Cairo", sans-serif; }]] و [[<h1 class="font-display">]]، والخط مش بيتغيّر. لاقي الغلطة.`, done: R`الاسم [[--fonts-]] مش namespace بيعرفه Tailwind، فمفيش [[.font-display]] ولا المتغير نفسه في [[out.css]] (grep فاضي). بعد [[--font-display]] الكلاس اتولّد والخط اتغيّر.`, sol: R`~~~css in.css
@import "tailwindcss";
@theme { --font-display: "Cairo", sans-serif; }
~~~

الغلطة حرف [[s]] زيادة: [[--fonts-display]] لازم تبقى [[--font-display]].

**ليه:** [[@theme]] مش متغيرات CSS عادية، ده تعريف لـ design tokens. أول جزء من الاسم (الـ namespace) هو اللي بيقول لـ Tailwind يعمل كلاس إيه: [[--font-*]] بيعمل [[font-*]]، و [[--color-*]] بيعمل [[bg-*]] و [[text-*]]، و [[--radius-*]] بيعمل [[rounded-*]]. [[--fonts-]] مش namespace معروف، فمفيش كلاس. والمتغير نفسه بيتمسح من الناتج كمان لأن محدش بيستخدمه.

**الغلطة الشائعة:** تدوّر في الخطوط ومسارها و [[@font-face]]، والمشكلة في اسم التوكن. أول خطوة: grep على [[out.css]]. وتخيل برضه إن مفيش أي error من الـ CLI، الـ build بيطبع Done عادي.

~~~text الناتج
بـ --fonts-display:  .font-display مش موجودة ، --fonts-display مش موجود
بـ --font-display:   .font-display موجودة ، --font-display موجود
font-family بتاع h1: Cairo, sans-serif
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** توكنز لمحل شاي متخيل في [[@theme]]: [[--color-brand]] و [[--color-brand-soft]] و [[--radius-card]] و [[--font-display]] و [[--shadow-card]]، وصفحة منتجات بتستخدمهم ([[bg-brand/20]] و [[rounded-card]] و [[shadow-card]]).`, done: R`grep على [[out.css]] بيلاقي [[--color-brand]] في [[:root]] و [[.bg-brand\/20]] جواها [[color-mix]]، ولما تغيّر لون واحد في الـ [[@theme]] كل الصفحة بتتغيّر، ومفيش ولا [[#hex]] في الـ HTML.`, sol: R`~~~css in.css
@import "tailwindcss";

@theme {
  --color-brand: #0f766e;
  --color-brand-soft: #ccfbf1;
  --radius-card: 1.25rem;
  --font-display: "Cairo", system-ui, sans-serif;
  --shadow-card: 0 8px 24px rgb(0 0 0 / 0.08);
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>محل شاي النيل</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="bg-brand-soft p-6 text-gray-900">
<main class="mx-auto max-w-3xl">
  <h1 class="font-display text-3xl font-bold text-brand">محل شاي النيل</h1>
  <ul class="mt-6 grid gap-4 sm:grid-cols-2">
    <li class="rounded-card bg-white p-6 shadow-card">
      <h2 class="font-display text-xl font-bold">شاي أسواني</h2>
      <p class="mt-2 inline-block rounded-full bg-brand/20 px-3 py-1 text-sm">80 جنيه</p>
    </li>
    <li class="rounded-card bg-white p-6 shadow-card">
      <h2 class="font-display text-xl font-bold">نعناع مجفف</h2>
      <p class="mt-2 inline-block rounded-full bg-brand/20 px-3 py-1 text-sm">45 جنيه</p>
    </li>
  </ul>
  <a href="#order" class="mt-6 inline-block rounded-card bg-brand px-6 py-3 font-bold text-white">اطلب دلوقتي</a>
</main>
</body>
</html>
~~~

**ليه شغال:** كل سطر في [[@theme]] بيعمل حاجتين: متغير CSS في [[:root]]، وكلاسات. [[--color-brand]] بيدّيك [[bg-brand]] و [[text-brand]]، و [[--radius-card]] بيدّيك [[rounded-card]]، و [[--shadow-card]] بيدّيك [[shadow-card]].

و [[bg-brand/20]] معناها اللون ده بشفافية 20٪. Tailwind بيعملها بـ [[color-mix()]] عشان تشتغل مع أي لون، حتى لو متغير.

الألوان كلها جاية من مكان واحد، فتغيير البراند بقى سطر واحد.

**الغلطة الشائعة:** تكتب [[--brand: #0f766e]] من غير [[--color-]]. ده متغير عادي، ومفيش [[bg-brand]] هيتولّد.

~~~text الناتج
out.css:
:root فيه --color-brand: #0f766e

.bg-brand\/20 {
  background-color: color-mix(in srgb, #0f766e 20%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-brand) ...

مفيش ولا hex في index.html
على 360: scrollWidth = clientWidth ، axe صفر
~~~

~~~view 300 420 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>محل شاي النيل</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-900:oklch(21% .034 264.665);--color-white:#fff;--spacing:.25rem;--container-3xl:48rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--font-weight-bold:700;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-brand:#0f766e;--color-brand-soft:#ccfbf1;--radius-card:1.25rem;--font-display:"Cairo", system-ui, sans-serif}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mx-auto{margin-inline:auto}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-6{margin-top:calc(var(--spacing) * 6)}.grid{display:grid}.inline-block{display:inline-block}.max-w-3xl{max-width:var(--container-3xl)}.gap-4{gap:calc(var(--spacing) * 4)}.rounded-card{border-radius:var(--radius-card)}.rounded-full{border-radius:2147483647px}.bg-brand{background-color:var(--color-brand)}.bg-brand-soft{background-color:var(--color-brand-soft)}.bg-brand\/20{background-color:#0f766e33}@supports (color:color-mix(in lab, red, red)){.bg-brand\/20{background-color:color-mix(in oklab, var(--color-brand) 20%, transparent)}}.bg-white{background-color:var(--color-white)}.p-6{padding:calc(var(--spacing) * 6)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1{padding-block:var(--spacing)}.py-3{padding-block:calc(var(--spacing) * 3)}.font-display{font-family:var(--font-display)}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-brand{color:var(--color-brand)}.text-gray-900{color:var(--color-gray-900)}.text-white{color:var(--color-white)}.shadow-card{--tw-shadow:0 8px 24px var(--tw-shadow-color,#00000014);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}@media (min-width:40rem){.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
</style>
</head>
<body class="bg-brand-soft p-6 text-gray-900">
<main class="mx-auto max-w-3xl">
  <h1 class="font-display text-3xl font-bold text-brand">محل شاي النيل</h1>
  <ul class="mt-6 grid gap-4 sm:grid-cols-2">
    <li class="rounded-card bg-white p-6 shadow-card">
      <h2 class="font-display text-xl font-bold">شاي أسواني</h2>
      <p class="mt-2 inline-block rounded-full bg-brand/20 px-3 py-1 text-sm">80 جنيه</p>
    </li>
    <li class="rounded-card bg-white p-6 shadow-card">
      <h2 class="font-display text-xl font-bold">نعناع مجفف</h2>
      <p class="mt-2 inline-block rounded-full bg-brand/20 px-3 py-1 text-sm">45 جنيه</p>
    </li>
  </ul>
  <a href="#order" class="mt-6 inline-block rounded-card bg-brand px-6 py-3 font-bold text-white">اطلب دلوقتي</a>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[@theme { --color-bg: var(--bg); }]] ضد [[@theme inline { --color-bg: var(--bg); }]]، وجوه الصفحة section عليه [[data-theme="dark"]] بيغيّر [[--bg]] لأسود. خلفية [[bg-bg]] جوه الـ section هتبقى إيه في الحالتين؟`, done: R`من غير inline: [[.bg-bg]] بتقرا [[var(--color-bg)]]، والمتغير ده اتحسب مرة واحدة على [[:root]] (أبيض) واتورث كده، فالخلفية فضلت [[rgb(255, 255, 255)]] جوه الـ section. مع inline: الكلاس فيه [[var(--bg)]] نفسه، فبقت سودا.`, sol: R`~~~css in.css (النسخة من غير inline)
@import "tailwindcss";
:root { --bg: #fff; }
[data-theme="dark"] { --bg: #000; }
@theme { --color-bg: var(--bg); }
~~~

~~~css in.css (النسخة بـ inline)
@import "tailwindcss";
:root { --bg: #fff; }
[data-theme="dark"] { --bg: #000; }
@theme inline { --color-bg: var(--bg); }
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>inline</title><link rel="stylesheet" href="out.css"></head>
<body>
<section data-theme="dark"><div id="box" class="bg-bg p-8">كلام</div></section>
</body>
</html>
~~~

**الفرق في سطر واحد من [[out.css]]:**

- من غير [[inline]]: [[.bg-bg { background-color: var(--color-bg); }]]، و [[--color-bg]] متعرّف على [[:root]] بقيمة [[var(--bg)]].
- مع [[inline]]: [[.bg-bg { background-color: var(--bg); }]]، يعني الكلاس بيقرا المتغير الأصلي مباشرة.

**ليه ده بيغيّر النتيجة:** متغيرات CSS بتتحسب عند العنصر اللي اتعرّفت عليه، وبعدين القيمة المحسوبة هي اللي بتتورث. [[--color-bg]] اتحسب على [[:root]] بأبيض، والـ section ورث الأبيض ده. تغيير [[--bg]] تحت مش بيرجع يعيد حساب حاجة فوق. أما مع inline الكلاس نفسه بيقرا [[--bg]] عند العنصر، فبيلاقي الأسود.

**القاعدة:** لو توكن Tailwind بيشاور على متغير بيتغيّر حسب الثيم، استخدم [[@theme inline]].

**الغلطة الشائعة:** تجرّب الثيم على [[<html>]] فيشتغل، وتفتكر إنه سليم. المشكلة بتظهر بس لما الثيم يتغيّر على عنصر جوه الصفحة.

~~~text الناتج
من غير inline:  backgroundColor = rgb(255, 255, 255)
مع inline:      backgroundColor = rgb(0, 0, 0)
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>inline</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.inline{display:inline}.bg-bg{background-color:var(--bg)}.p-8{padding:calc(var(--spacing) * 8)}}:root{--bg:#fff}[data-theme=dark]{--bg:#000}
</style></head>
<body>
<section data-theme="dark"><div id="box" class="bg-bg p-8">كلام</div></section>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** animation في [[@theme]]: [[--animate-float]] ومعاه [[@keyframes float]] جوه نفس البلوك، واستخدمه بـ [[motion-safe:animate-float]] على أيقونة.`, done: R`[[out.css]] فيه [[@keyframes float]] و [[.motion-safe\:animate-float]] جوه [[@media (prefers-reduced-motion: no-preference)]]، ولو عرّفت keyframes تانية ومستخدمتهاش مش بتطلع في الملف. ومع reduce في Rendering الأيقونة واقفة.`, sol: R`~~~css in.css
@import "tailwindcss";

@theme {
  --animate-float: float 3s ease-in-out infinite;
  @keyframes float {
    0%, 100% { translate: 0 0; }
    50%      { translate: 0 -8px; }
  }

  --animate-wobble: wobble 1s linear infinite;
  @keyframes wobble {
    50% { rotate: 6deg; }
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>float</title><link rel="stylesheet" href="out.css"></head>
<body class="p-8">
<main><h1 class="text-xl font-bold">شحن مجاني</h1>
<svg id="icon" class="mt-4 size-12 text-teal-700 motion-safe:animate-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/></svg></main>
</body>
</html>
~~~

**ليه شغال:** [[--animate-float]] بيعمل كلاس [[animate-float]]. و [[@keyframes]] جوه [[@theme]] بيتربط بالتوكن: لو الكلاس اتستخدم الـ keyframes تطلع، ولو لأ متطلعش. عشان كده [[wobble]] اختفت من الملف خالص.

[[motion-safe:]] بيلف القاعدة في [[@media (prefers-reduced-motion: no-preference)]]، فمن طلب حركة أقل مبيشوفش الحركة خالص.

**الغلطة الشائعة:** تكتب [[@keyframes]] برا [[@theme]] في آخر الملف. هيشتغل، بس هتفضل في [[out.css]] حتى لو محدش بيستخدمها، وكمان تكتب [[animate-float]] من غير [[motion-safe:]] فتنسى اللي عنده دوخة من الحركة.

~~~text الناتج
out.css:
@keyframes float موجودة ، wobble مش موجودة (مش مستخدمة)

@media (prefers-reduced-motion: no-preference) {
  .motion-safe\:animate-float {
    animation: var(--animate-float);
  }
}

document.getAnimations().length: عادي 1 ، مع reduce 0
animationName = float
~~~

~~~view 160 160 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>float</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-700:oklch(51.1% .096 186.391);--spacing:.25rem;--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-bold:700;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--animate-float:float 3s ease-in-out infinite}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mt-4{margin-top:calc(var(--spacing) * 4)}.size-12{width:calc(var(--spacing) * 12);height:calc(var(--spacing) * 12)}.p-8{padding:calc(var(--spacing) * 8)}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-teal-700{color:var(--color-teal-700)}@media (prefers-reduced-motion:no-preference){.motion-safe\:animate-float{animation:var(--animate-float)}}}@property --tw-font-weight{syntax:"*";inherits:false}@keyframes float{0%,to{translate:0}50%{translate:0 -8px}}
</style></head>
<body class="p-8">
<main><h1 class="text-xl font-bold">شحن مجاني</h1>
<svg id="icon" class="mt-4 size-12 text-teal-700 motion-safe:animate-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/></svg></main>
</body>
</html>
~~~` },
            { lvl: 'تحدي', t: R`**refactor:** صفحة فيها [[bg-[#6d28d9]]] و [[text-[#6d28d9]]] و [[border-[#6d28d9]]] متكررين ١٢ مرة. حوّلها لتوكن واحد من غير ما الشكل يتغيّر.`, done: R`grep على الـ HTML بـ [[\[#]] مبيلاقيش حاجة، والتوكن [[--color-brand]] متعرّف مرة في [[@theme]]، ولقطتين قبل وبعد (screenshot) شبه بعض، وتغيير اللون بقى سطر واحد.`, sol: R`قبل:

~~~html before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>قبل</title><link rel="stylesheet" href="out.css"></head>
<body class="p-6">
<main>
  <h1 class="text-[#6d28d9] text-2xl font-bold">العرض</h1>
  <a href="#a" class="mt-4 inline-block bg-[#6d28d9] px-4 py-2 text-white">اشتري</a>
  <p class="mt-4 border-2 border-[#6d28d9] p-4">تفاصيل</p>
</main>
</body>
</html>
~~~

التوكن:

~~~css in.css
@import "tailwindcss";
@theme { --color-brand: #6d28d9; }
~~~

والتحويل كله أمر واحد على الفولدر، وبعدين اتأكد:

~~~bash
sed -E -i 's/(text|bg|border)-\[#6d28d9\]/\1-brand/g' index.html
grep -c '\[#' index.html     # المفروض 0
~~~

**ليه التوكن أحسن:** اللون اتكتب ١٢ مرة، فتغييره يعني ١٢ تعديل ومكان تنساه. دلوقتي [[--color-brand]] سطر واحد، و [[bg-brand]] و [[text-brand]] و [[border-brand]] كلهم بيقروا منه. والاسم كمان بيقول المعنى: ده لون البراند، مش مجرد بنفسجي.

**ازاي تتأكد إن الشكل متغيرش:** متعتمدش على عينك. خد screenshot قبل وبعد وقارن الملفين.

**الغلطة الشائعة:** تحط التوكن وتنسى تعمل build تاني قبل المقارنة، أو تسمي التوكن [[--color-purple]]. لو البراند بقى أخضر بكره الاسم هيكدب.

~~~text الناتج
color بتاع h1 قبل وبعد: rgb(109, 40, 217)
screenshot قبل وبعد: متطابقين byte بـ byte
grep '\[#' بعد التحويل: مفيش حاجة

تغيير سطر واحد لـ --color-brand: #be123c
خلفية الزرار بقت: rgb(190, 18, 60)
~~~

~~~view 220 220 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>قبل</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-bold:700;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mt-4{margin-top:calc(var(--spacing) * 4)}.inline-block{display:inline-block}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-\[\#6d28d9\]{border-color:#6d28d9}.bg-\[\#6d28d9\]{background-color:#6d28d9}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-2{padding-block:calc(var(--spacing) * 2)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-\[\#6d28d9\]{color:#6d28d9}.text-white{color:var(--color-white)}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}
</style></head>
<body class="p-6">
<main>
  <h1 class="text-[#6d28d9] text-2xl font-bold">العرض</h1>
  <a href="#a" class="mt-4 inline-block bg-[#6d28d9] px-4 py-2 text-white">اشتري</a>
  <p class="mt-4 border-2 border-[#6d28d9] p-4">تفاصيل</p>
</main>
</body>
</html>
~~~` },
          ],
          deep: {
            why: R`بدل ما تكتب [[bg-[#4f46e5]]] في مية مكان، بتدّي اللون اسم في مكان واحد. والتصميم كله بيبقى من مجموعة قيم محددة (ألوان، وخطوط، ومسافات، وتدوير)، ولو اللون اتغير بيتغير في سطر.`,
            how: R`كل متغير في [[@theme]] ليه namespace بيحدد الكلاسات: [[--color-*]] للألوان، و [[--font-*]] للخطوط، و [[--text-*]] لأحجام الخط، و [[--radius-*]] للتدوير، و [[--shadow-*]] للظلال، و [[--breakpoint-*]] للـ breakpoints، و [[--spacing]] للمسافات. وبيطلعوا كمان كمتغيرات CSS عادية على [[:root]] (اللي مستخدم بس، إلا لو كتبت [[@theme static]]).

الفرق بين [[@theme]] و [[:root]]: الاتنين متغيرات، بس اللي في [[@theme]] بس هو اللي بيعمل كلاسات. متغير من غير كلاسات حطه في [[:root]].

ليه [[inline]]؟ من غيرها، [[bg-bg]] بتطلع [[background-color: var(--color-bg)]]، و [[--color-bg]] متعرّف على [[:root]] بقيمة [[var(--bg)]]. المتغير اللي قيمته [[var()]] بيتحسب في المكان اللي اتعرّف فيه، فـ [[--color-bg]] بيتحسب مرة واحدة على [[:root]]. لو غيّرت [[--bg]] على عنصر جوه الصفحة ([[<section class="dark">]])، الكلاس مش هيحس. مع [[inline]] الكلاس بيطلع [[background-color: var(--bg)]] مباشرة، فبيقرا القيمة في مكان العنصر نفسه.

ولو عايز تشيل ألوان Tailwind الافتراضية كلها وتفضل ألوانك بس: [[--color-*: initial;]] في أول الـ [[@theme]].`,
            when: R`أول ما تبدأ مشروع: ألوان البراند، والخط، والتدوير. وكل لون بيتغير مع الثيم يبقى متغير عادي في [[:root]] وتوكن في [[@theme inline]].`,
            mistakes: R`توكن بيشاور على [[var()]] من غير [[inline]]، فالثيم يشتغل على الصفحة كلها بس مش على جزء منها. في مشروع حقيقي كل الألوان كانت في [[@theme]] عادي بـ [[var(--bg)]]، وده شغال طول ما الثيم بيتغير على [[<html>]] بس، لكن أول ما حد يعمل section غامقة لوحدها هيتفاجئ. واسم التوكن غلط ([[--colors-brand]] بـ s) فمفيش كلاسات بتتعمل ومفيش error.`
          },
          teach: R`## متغير في [[@theme]] = كلاسات جديدة

[[@theme]] بلوك في ملف الـ CSS بتكتب فيه متغيرات، و Tailwind بيقرا **اسم** كل متغير ويعرف منه هيعمل أنهي كلاسات. حطينا المثال في [[src/index.css]] بتاع مشروع Vite (Tailwind 4.3.3)، واستخدمنا الكلاسات في [[App.tsx]]، وعملنا build، وقرينا الـ CSS الناتج، وقسنا العناصر في Chrome.

---

## ١. البلوك الأول

~~~text src/index.css
@import "tailwindcss";
@theme {
  --color-brand: oklch(0.55 0.2 265);
  --color-brand-soft: oklch(0.95 0.03 265);
  --font-display: "Cairo", system-ui, sans-serif;
  --radius-card: 1.25rem;
  --breakpoint-3xl: 120rem;
}
~~~

[[@theme]] لازم ييجي بعد [[@import "tailwindcss";]]. والجزء الأول من الاسم (اسمه namespace) بيحدد نوع الكلاسات، والباقي اسم الكلاس:

| المتغير | الـ namespace | الكلاس اللي استخدمناه | القاعدة في الـ CSS الناتج | المتقاس |
|---|---|---|---|---|
| [[--color-brand]] | [[--color-]] | [[bg-brand]] | [[background-color: var(--color-brand)]] | oklch(0.55 0.2 265) |
| [[--font-display]] | [[--font-]] | [[font-display]] | [[font-family: var(--font-display)]] | Cairo, system-ui, sans-serif |
| [[--radius-card]] | [[--radius-]] | [[rounded-card]] | [[border-radius: var(--radius-card)]] | 20px |
| [[--breakpoint-3xl]] | [[--breakpoint-]] | [[3xl:grid-cols-6]] | جوه [[@media (width>=120rem)]] | 6 أعمدة على 1920، و none على 1200 |

- [[--color-brand]] بيعمل كمان [[text-brand]] و [[border-brand]] و [[ring-brand]] وغيرهم: أي utility بتاخد لون.
- [[--font-display]] قيمته قايمة خطوط: [[Cairo]]، ولو مش موجود [[system-ui]] (خط النظام)، وبعدين [[sans-serif]].
- [[1.25rem]] = 20px، و [[120rem]] = 1920px.

### المتغير نفسه موجود في الصفحة

قرينا [[getComputedStyle(document.documentElement).getPropertyValue("--color-brand")]] (قيمة المتغير على [[<html>]]):

~~~text الناتج
--color-brand:       oklch(55% .2 265)
--color-brand-soft:  (فاضي)
~~~

[[55%]] هي نفسها [[0.55]] مكتوبة بشكل تاني. و [[--color-brand-soft]] مش موجود خالص، لأن مفيش ولا كلاس استخدمه، و Tailwind بيطلّع المتغيرات المستخدمة بس. لما غيّرنا [[@theme]] لـ [[@theme static]] الاتنين ظهروا في الـ CSS.

## ٢. [[@theme inline]] و [[:root]]

~~~text src/index.css
@theme inline {
  --color-bg: var(--bg);
  --color-fg: var(--fg);
}
:root { --bg: white; --fg: oklch(0.21 0.03 265); }
~~~

هنا التوكن قيمته متغير تاني ([[var(--bg)]])، و [[--bg]] متعرّف في [[:root]] عادي (ده مش بيعمل كلاسات). عشان نشوف فايدة [[inline]] عملنا توكن تالت بنفس القيمة في [[@theme]] عادي، وحطينا قاعدة [[.dark { --bg: oklch(0.17 0.03 265); }]]:

~~~text الكلاسات اللي طلعت
.bg-bg  {background-color:var(--bg)}          (من @theme inline)
.bg-bg2 {background-color:var(--color-bg2)}   (من @theme عادي)
~~~

| العنصر | الخلفية المتقاسة |
|---|---|
| [[<section class="bg-bg">]] | rgb(255, 255, 255) |
| [[<section class="dark bg-bg">]] | oklch(0.17 0.03 265) (غمقت) |
| [[<section class="dark bg-bg2">]] | rgb(255, 255, 255) (فضلت بيضا) |

ليه؟ [[inline]] بيحط [[var(--bg)]] جوه الكلاس نفسه، فبيقرا [[--bg]] من العنصر اللي عليه الكلاس (اللي [[.dark]] غيّرته). من غير inline الكلاس بيقرا [[--color-bg2]]، وده اتحسب مرة واحدة على [[:root]] لما [[--bg]] كانت لسه white.

## الخلاصة

| | بيعمل كلاسات؟ | يستخدم إمتى |
|---|---|---|
| [[@theme]] | آه | قيم ثابتة: ألوان البراند والخطوط والتدوير |
| [[@theme inline]] | آه | التوكن بيشاور على متغير بيتغير (ثيم) |
| [[:root]] | لأ | متغيرات عادية |

- اسم المتغير لازم يبدأ بالـ namespace الصح ([[--color-]] مش [[--colors-]])، وإلا مفيش كلاسات.
- [[@theme static]] لو عايز كل المتغيرات تطلع حتى اللي مش مستخدمة.`,
          lines: [
            R`[[@import]] بيجيب Tailwind كله (theme و Preflight و utilities) قبل ما نضيف توكنز بتاعتنا.`,
            R`بداية [[@theme]]: كل متغير جواه بيطلّع كلاسات حسب أول اسمه ([[--color-]] و [[--font-]]...).`,
            R`[[bg-brand]] و [[text-brand]] و [[ring-brand]]... وكمان [[bg-brand/50]] بشفافية.`,
            R`نسخة فاتحة من نفس اللون للخلفيات: [[bg-brand-soft]] وأي utility لون تاني.`,
            R`خط للعناوين: بيطلّع كلاس [[font-display]]، والخطوط اللي بعد Cairo احتياطي لو متحمّلش.`,
            R`تدوير خاص بالكروت: بيطلّع [[rounded-card]] بـ 20px بدل ما تكتب الرقم في كل حتة.`,
            R`breakpoint جديد من 1920px (120 × 16): [[3xl:grid-cols-6]] بقى شغال زي [[md:]] بالظبط.`,
            R`قفلة [[@theme]] الأول، والتاني اللي عليه [[inline]] جاي بعده.`,
            "توكنز بتشاور على متغيرات تانية.",
            R`[[bg-bg]] بتاخد [[var(--bg)]] نفسه، فلما [[--bg]] يتغير في الـ dark mode الكلاس يتغير.`,
            R`لون الكلام بنفس الطريقة: [[text-fg]] بيقرا [[var(--fg)]] مباشرة جوه الكلاس.`,
            R`قفلة [[@theme inline]]، والقيم الحقيقية جاية في السطر اللي بعده.`,
            "القيم الحقيقية، ودي اللي الثيم بيغيّرها."
          ],
          sol: R`الزرار بقى بلون الـ brand (أزرق بنفسجي) والكلام أبيض. في الـ CSS الناتج هتلاقي جوه [[@layer theme]] قاعدة [[:root, :host { ... --color-brand: oklch(0.55 0.2 265); }]]، والكلاس [[.bg-brand { background-color: var(--color-brand); }]]. يعني الكلاس نفسه بيقرا المتغير، فلو كتبت في CSS عادي [[border-color: var(--color-brand)]] هيشتغل، ولو غيّرت المتغير على [[:root]] من DevTools كل حاجة بتتغير معاه.

حاجة هتلاحظها: [[--color-brand-soft]] مش موجود في الناتج، لأنك مستخدمتش [[bg-brand-soft]] ولا أي كلاس بيقراه. Tailwind v4 بيطلّع متغيرات الـ theme المستخدمة بس. لو عايزها كلها تطلع دايمًا عشان تستخدمها في CSS عادي أو JavaScript، اكتب [[@theme static]] بدل [[@theme]] (جرّبتها ولقيت الاتنين بقوا موجودين).

ولو الكلاس [[bg-brand]] ملوش أي تأثير، غالبًا كتبت الاسم [[--brand]] من غير [[--color-]] في الأول، فـ Tailwind مش عارف إنه لون.`
        },
        {
          cmd: "variants",
          ref: [
            { t: "Tailwind CSS: Hover, focus, and other states", url: "https://tailwindcss.com/docs/hover-focus-and-other-states" },
            { t: "Tailwind CSS: Responsive design", url: "https://tailwindcss.com/docs/responsive-design" },
            { t: "Tailwind CSS: Dark mode", url: "https://tailwindcss.com/docs/dark-mode" },
          ],
          title: "hover و focus و md و dark قدام أي كلاس",
          desc: R`أي كلاس في Tailwind تقدر تحط قدامه شرط: [[hover:bg-brand]] (عند الـ hover)، و [[focus-visible:outline-2]] (focus من الكيبورد)، و [[md:flex]] (من 768 وطالع)، و [[dark:bg-gray-900]] (في الوضع الغامق)، و [[disabled:opacity-50]]، و [[rtl:-scale-x-100]].

وتقدر تجمعهم: [[md:hover:bg-brand]] = على شاشة md وطالع وعند الـ hover بس.`,
          example: R`<nav className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
  <a className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand dark:text-gray-200 dark:hover:bg-gray-800" href="/pricing">
    الأسعار
  </a>
  <button className="hidden md:inline-flex disabled:cursor-not-allowed disabled:opacity-50" disabled>
    ابدأ
  </button>
  <ul className="*:border-b *:py-2 *:last:border-0">...</ul>
</nav>`,
          try: R`اعمل اللينك ده واتنقل له بـ Tab: الـ outline هيظهر. دوس عليه بالماوس: مش هيظهر. وبعدين صغّر الشاشة وشوف الـ nav بقى عمود والزرار اختفى.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ٣ عناصر: [[sm:hidden]] و [[hidden sm:block]] و [[max-sm:hidden]]. مين ظاهر على 360 ومين على 768؟`, done: R`على 360: الأول ظاهر، والتاني مستخبي، والتالت مستخبي. على 768: الأول مستخبي، والتاني ظاهر، والتالت ظاهر. وعرفت إن الكلاس من غير prefix هو الموبايل، و [[sm:]] = من 640 وطالع.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>variants</title><link rel="stylesheet" href="out.css"></head>
<body>
<div id="a" class="sm:hidden">الأول</div>
<div id="b" class="hidden sm:block">التاني</div>
<div id="c" class="max-sm:hidden">التالت</div>
</body>
</html>
~~~

**القاعدة:** Tailwind mobile-first. الكلاس من غير prefix بيشتغل على كل المقاسات. [[sm:]] معناها «من 640px وطالع». و [[max-sm:]] معناها «أقل من 640px».

- [[sm:hidden]]: مفيش حاجة تحت 640، فظاهر. ومن 640 وطالع مخفي.
- [[hidden sm:block]]: مخفي عادي، ومن 640 وطالع block.
- [[max-sm:hidden]]: مخفي تحت 640، وفوقها ظاهر.

**الغلطة الشائعة:** تقرا [[sm:]] على إنها «الشاشات الصغيرة». هي عكس كده: الحد الأدنى، مش الأقصى. عشان تستهدف الموبايل بس، اكتب الكلاس من غير prefix وارجعه بـ [[sm:]]، أو استخدم [[max-sm:]].

~~~text الناتج
          sm:hidden    hidden sm:block    max-sm:hidden
360       ظاهر         مخفي               مخفي
768       مخفي         ظاهر               ظاهر
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>variants</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.hidden{display:none}@media not all and (min-width:40rem){.max-sm\:hidden{display:none}}@media (min-width:40rem){.sm\:block{display:block}.sm\:hidden{display:none}}}
</style></head>
<body>
<div id="a" class="sm:hidden">الأول</div>
<div id="b" class="hidden sm:block">التاني</div>
<div id="c" class="max-sm:hidden">التالت</div>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** navbar بـ Tailwind بس: الروابط [[hidden md:flex]]، وزرار ☰ [[md:hidden]] عليه [[aria-expanded]] والأيقونة [[aria-expanded:rotate-90]]، والقايمة على الموبايل [[max-md:]] بتظهر لما الزرار يتضغط (سطرين JavaScript بيقلبوا [[aria-expanded]] و [[hidden]]).`, done: R`على 360 و 768 و 1280 الشكل صح ومفيش scroll أفقي، والأيقونة بتلف لما القايمة تفتح من غير ولا class في JavaScript غير [[aria-expanded]]، و Tab بيوصل للزرار.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>navbar</title>
<link rel="stylesheet" href="out.css">
</head>
<body>
<header class="border-b border-gray-200">
  <nav aria-label="الرئيسية" class="mx-auto flex max-w-5xl items-center justify-between p-4">
    <a href="/" class="font-bold">متجر النور</a>
    <button id="menu-btn" type="button" aria-label="القايمة" aria-expanded="false" aria-controls="menu"
            class="grid size-11 place-items-center text-2xl transition-transform aria-expanded:rotate-90 md:hidden">☰</button>
    <ul id="menu" class="hidden gap-6 md:flex max-md:absolute max-md:inset-x-0 max-md:top-[4.8rem] max-md:bg-white max-md:p-4 max-md:shadow-lg">
      <li><a href="/products" class="block py-2">المنتجات</a></li>
      <li><a href="/offers" class="block py-2">العروض</a></li>
      <li><a href="/contact" class="block py-2">كلّمنا</a></li>
    </ul>
  </nav>
</header>
<main class="p-4"><h1 class="text-2xl font-bold">أهلًا بيك</h1></main>
<script>
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("hidden", open);
  });
$__lt/script>
</body>
</html>
~~~

**ليه شغال:**

- [[hidden md:flex]] على القايمة: مخفية على الموبايل، و flex من 768.
- [[md:hidden]] على الزرار: موجود تحت 768 بس.
- [[max-md:absolute]] وأخواتها: شكل القايمة لما تفتح على الموبايل، ومبيأثروش على الديسكتوب.
- [[aria-expanded:rotate-90]] بيتحول لـ [[&[aria-expanded="true"]]]. يعني الشكل نفسه راكب على حالة الـ accessibility، فلو نسيت تحدّث الـ attribute الشكل هيفضحك.

الـ JavaScript بيقلب حاجتين بس: [[aria-expanded]] و [[hidden]].

**الغلطة الشائعة:** تعمل كلاس [[rotated]] في JavaScript. كده عندك مصدرين للحالة، ولما يختلفوا قارئ الشاشة يقول مقفول والسهم مفتوح. خلي الـ attribute هو المصدر الوحيد.

~~~text الناتج
360 مقفول:   الزرار grid ، القايمة none ، rotate none ، aria-expanded false
Tab Tab:     focus على menu-btn
Enter:       القايمة block ، rotate 90deg ، aria-expanded true
768:         الزرار none ، القايمة flex
1280:        الزرار none ، القايمة flex

scrollWidth = clientWidth في التلاتة ، axe صفر
~~~

~~~view 150 150 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>navbar</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-200:oklch(92.8% .006 264.531);--color-white:#fff;--spacing:.25rem;--container-5xl:64rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-bold:700;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mx-auto{margin-inline:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.max-w-5xl{max-width:var(--container-5xl)}.place-items-center{place-items:center}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-6{gap:calc(var(--spacing) * 6)}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-gray-200{border-color:var(--color-gray-200)}.p-4{padding:calc(var(--spacing) * 4)}.py-2{padding-block:calc(var(--spacing) * 2)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.aria-expanded\:rotate-90[aria-expanded=true]{rotate:90deg}@media not all and (min-width:48rem){.max-md\:absolute{position:absolute}.max-md\:inset-x-0{inset-inline:0}.max-md\:top-\[4\.8rem\]{top:4.8rem}.max-md\:bg-white{background-color:var(--color-white)}.max-md\:p-4{padding:calc(var(--spacing) * 4)}.max-md\:shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}}@media (min-width:48rem){.md\:flex{display:flex}.md\:hidden{display:none}}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
</style>
</head>
<body>
<header class="border-b border-gray-200">
  <nav aria-label="الرئيسية" class="mx-auto flex max-w-5xl items-center justify-between p-4">
    <a href="/" class="font-bold">متجر النور</a>
    <button id="menu-btn" type="button" aria-label="القايمة" aria-expanded="false" aria-controls="menu"
            class="grid size-11 place-items-center text-2xl transition-transform aria-expanded:rotate-90 md:hidden">☰</button>
    <ul id="menu" class="hidden gap-6 md:flex max-md:absolute max-md:inset-x-0 max-md:top-[4.8rem] max-md:bg-white max-md:p-4 max-md:shadow-lg">
      <li><a href="/products" class="block py-2">المنتجات</a></li>
      <li><a href="/offers" class="block py-2">العروض</a></li>
      <li><a href="/contact" class="block py-2">كلّمنا</a></li>
    </ul>
  </nav>
</header>
<main class="p-4"><h1 class="text-2xl font-bold">أهلًا بيك</h1></main>
<script>
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("hidden", open);
  });
</script>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** زراير عليها [[focus:outline-none]] عشان «الـ outline وحش لما بدوس بالماوس». مستخدم الكيبورد مش عارف هو فين. صلّحها من غير ما الماوس يشوف outline.`, done: R`بعد [[focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand]]: الضغط بالماوس مبيطلّعش outline، و Tab بيطلّعه واضح على كل زرار.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>focus</title><link rel="stylesheet" href="out.css"></head>
<body class="p-8">
<main class="flex gap-3">
  <button id="one" class="rounded-lg bg-gray-100 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">حفظ</button>
  <button id="two" class="rounded-lg bg-gray-100 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">إلغاء</button>
</main>
</body>
</html>
~~~

**الفرق:** [[focus]] بيطابق أي focus، بالماوس أو الكيبورد. [[focus-visible]] بيطابق بس لما المتصفح يشوف إن المستخدم محتاج يعرف هو فين، يعني جاي بالكيبورد.

ومفيش داعي نكتب [[focus:outline-none]] أصلًا: Chrome مبيرسمش outline للزرار بعد ضغطة ماوس. فاللي كان بيضايق الديزاينر مش موجود، والسطر ده كان بيشيل الإطار من الكيبورد بس.

- [[focus-visible:outline-2]] سُمك 2px.
- [[focus-visible:outline-offset-2]] مسافة عن الزرار عشان يبان على أي خلفية.
- [[focus-visible:outline-brand]] من توكن البراند.

**الغلطة الشائعة:** تستبدل [[focus:outline-none]] بـ [[focus:ring-2]]. ده بيظهر مع الماوس كمان، وهي دي الشكوى الأصلية.

~~~text الناتج
ضغطة ماوس على «حفظ»:
outline-style = none

Tab لـ «إلغاء»:
outline-style = solid ، width 2px ، offset 2px ، color rgb(15, 118, 110)
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>focus</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-100:oklch(96.7% .003 264.542);--spacing:.25rem;--radius-lg:.5rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-brand:#0f766e}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.flex{display:flex}.gap-3{gap:calc(var(--spacing) * 3)}.rounded-lg{border-radius:var(--radius-lg)}.bg-gray-100{background-color:var(--color-gray-100)}.p-8{padding:calc(var(--spacing) * 8)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-2{padding-block:calc(var(--spacing) * 2)}.focus-visible\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-brand:focus-visible{outline-color:var(--color-brand)}}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
</style></head>
<body class="p-8">
<main class="flex gap-3">
  <button id="one" class="rounded-lg bg-gray-100 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">حفظ</button>
  <button id="two" class="rounded-lg bg-gray-100 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">إلغاء</button>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** toggle شهري/سنوي لصفحة أسعار من غير JavaScript: radio اتنين جوه wrapper عليه [[group]]، والأسعار [[group-has-[#yearly:checked]:hidden]] و [[hidden group-has-[#yearly:checked]:block]].`, done: R`اختيار «سنوي» بيبدّل كل الأسعار في نفس اللحظة، والأسهم بين الـ radios بتبدّل من الكيبورد، و grep على الـ JS مفيهوش أي حاجة للأسعار.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأسعار</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="p-6">
<main class="group mx-auto max-w-2xl">
  <h1 class="text-2xl font-bold">الأسعار</h1>
  <fieldset class="mt-4 flex gap-4">
    <legend class="sr-only">مدة الاشتراك</legend>
    <label class="flex items-center gap-2"><input type="radio" name="period" id="monthly" checked> شهري</label>
    <label class="flex items-center gap-2"><input type="radio" name="period" id="yearly"> سنوي (وفّر شهرين)</label>
  </fieldset>
  <ul class="mt-6 grid gap-4 sm:grid-cols-2">
    <li class="rounded-xl border border-gray-300 p-6">
      <h2 class="font-bold">الأساسية</h2>
      <p class="mt-2 text-3xl group-has-[#yearly:checked]:hidden">99 جنيه / شهر</p>
      <p class="mt-2 hidden text-3xl group-has-[#yearly:checked]:block">990 جنيه / سنة</p>
    </li>
    <li class="rounded-xl border border-gray-300 p-6">
      <h2 class="font-bold">الاحترافية</h2>
      <p class="mt-2 text-3xl group-has-[#yearly:checked]:hidden">299 جنيه / شهر</p>
      <p class="mt-2 hidden text-3xl group-has-[#yearly:checked]:block">2990 جنيه / سنة</p>
    </li>
  </ul>
</main>
</body>
</html>
~~~

**ليه شغال:** [[group]] على [[<main>]]، و [[group-has-[#yearly:checked]:hidden]] بتتحول لقاعدة معناها «لو الجد اللي اسمه group جواه [[#yearly]] متعلّم، اخفي العنصر ده». يعني [[:has()]] بيقرا حالة الـ radio، والـ CSS كله بيتغيّر من غير ولا سطر JavaScript.

كل سعر مكتوب مرتين، عنصر شهري وعنصر سنوي، وواحد بس ظاهر.

**الكيبورد ببلاش:** دول radio حقيقيين بنفس الـ [[name]]، فالأسهم بتتنقل بينهم وقارئ الشاشة بيقول «١ من ٢». و [[fieldset]] و [[legend]] بيدّوا المجموعة اسم.

**الغلطة الشائعة:** تعمل الزرارين [[<button>]] بشكل tabs. كده هتحتاج JavaScript و ARIA عشان توصل لنفس السلوك اللي الـ radio بيديهولك.

~~~text الناتج
شهري:         «99 جنيه / شهر» و «299 جنيه / شهر»
سنوي:         «990 جنيه / سنة» و «2990 جنيه / سنة»  (في نفس اللحظة)
السهم يمين:   رجع شهري ، input:checked = monthly

scripts في الصفحة: 0
على 360: scrollWidth = clientWidth ، axe صفر
~~~

~~~view 270 400 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأسعار</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-300:oklch(87.2% .01 258.338);--spacing:.25rem;--container-2xl:42rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--font-weight-bold:700;--radius-xl:.75rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.mx-auto{margin-inline:auto}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.hidden{display:none}.max-w-2xl{max-width:var(--container-2xl)}.items-center{align-items:center}.gap-2{gap:calc(var(--spacing) * 2)}.gap-4{gap:calc(var(--spacing) * 4)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-gray-300{border-color:var(--color-gray-300)}.p-6{padding:calc(var(--spacing) * 6)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}:is(:where(.group):has(#yearly:checked) .group-has-\[\#yearly\:checked\]\:block){display:block}:is(:where(.group):has(#yearly:checked) .group-has-\[\#yearly\:checked\]\:hidden){display:none}@media (min-width:40rem){.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}
</style>
</head>
<body class="p-6">
<main class="group mx-auto max-w-2xl">
  <h1 class="text-2xl font-bold">الأسعار</h1>
  <fieldset class="mt-4 flex gap-4">
    <legend class="sr-only">مدة الاشتراك</legend>
    <label class="flex items-center gap-2"><input type="radio" name="period" id="monthly" checked> شهري</label>
    <label class="flex items-center gap-2"><input type="radio" name="period" id="yearly"> سنوي (وفّر شهرين)</label>
  </fieldset>
  <ul class="mt-6 grid gap-4 sm:grid-cols-2">
    <li class="rounded-xl border border-gray-300 p-6">
      <h2 class="font-bold">الأساسية</h2>
      <p class="mt-2 text-3xl group-has-[#yearly:checked]:hidden">99 جنيه / شهر</p>
      <p class="mt-2 hidden text-3xl group-has-[#yearly:checked]:block">990 جنيه / سنة</p>
    </li>
    <li class="rounded-xl border border-gray-300 p-6">
      <h2 class="font-bold">الاحترافية</h2>
      <p class="mt-2 text-3xl group-has-[#yearly:checked]:hidden">299 جنيه / شهر</p>
      <p class="mt-2 hidden text-3xl group-has-[#yearly:checked]:block">2990 جنيه / سنة</p>
    </li>
  </ul>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** أسئلة شائعة بزراير [[aria-expanded]]، والسهم جوه الزرار [[group-aria-expanded:rotate-180]] (والزرار عليه [[group]])، والإجابة [[data-[state=open]:block hidden]]، وفاصل بين الأسئلة بـ [[not-last:border-b]] على الأب بـ [[*:]].`, done: R`فتح سؤال بيلف سهمه بس، وآخر سؤال مفيش تحته خط، و grep على [[out.css]] بيلاقي [[[aria-expanded="true"]]] و [[:not(:last-child)]].`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أسئلة شائعة</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="p-6">
<main class="mx-auto max-w-xl">
  <h1 class="text-2xl font-bold">أسئلة شائعة</h1>
  <div id="faq" class="mt-4 *:not-last:border-b *:not-last:border-gray-300">
    <div>
      <h2><button type="button" aria-expanded="false" aria-controls="a1" class="group flex w-full items-center justify-between py-3 font-semibold">
        التوصيل بياخد قد إيه؟ <span aria-hidden="true" class="transition-transform group-aria-expanded:rotate-180">▼</span>
      </button></h2>
      <p id="a1" data-state="closed" class="hidden pb-3 data-[state=open]:block">يومين شغل جوه القاهرة.</p>
    </div>
    <div>
      <h2><button type="button" aria-expanded="false" aria-controls="a2" class="group flex w-full items-center justify-between py-3 font-semibold">
        أرجّع المنتج إزاي؟ <span aria-hidden="true" class="transition-transform group-aria-expanded:rotate-180">▼</span>
      </button></h2>
      <p id="a2" data-state="closed" class="hidden pb-3 data-[state=open]:block">خلال ١٤ يوم من الاستلام.</p>
    </div>
    <div>
      <h2><button type="button" aria-expanded="false" aria-controls="a3" class="group flex w-full items-center justify-between py-3 font-semibold">
        بتقبلوا الدفع عند الاستلام؟ <span aria-hidden="true" class="transition-transform group-aria-expanded:rotate-180">▼</span>
      </button></h2>
      <p id="a3" data-state="closed" class="hidden pb-3 data-[state=open]:block">أيوه، في كل المحافظات.</p>
    </div>
  </div>
</main>
<script>
  document.querySelectorAll("#faq button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).dataset.state = open ? "closed" : "open";
    });
  });
$__lt/script>
</body>
</html>
~~~

**ليه شغال:**

- [[group-aria-expanded:rotate-180]] على السهم: الـ [[aria-expanded]] موجود على الزرار، والسهم جواه. [[aria-expanded:]] لوحدها بتبص على العنصر نفسه، فمش هتشتغل على السهم. فبنحط [[group]] على الزرار، والسهم يبص على الأب.
- [[data-[state=open]:block]] مع [[hidden]]: قاعدة الـ variant بتيجي بعد في الـ CSS فبتكسب، فالإجابة بتظهر لما [[data-state]] يبقى [[open]].
- [[*:not-last:border-b]] على الأب: [[*:]] بتطبّق على الأولاد المباشرين، و [[not-last:]] بتستثني آخر واحد. كده الفاصل كله في مكان واحد.

**الغلطة الشائعة:** تحط [[aria-expanded:rotate-180]] على السهم. الـ build بيعدّي والكلاس موجود، بس عمره ما بيتفعّل لأن السهم نفسه مفيهوش الـ attribute.

~~~text الناتج
قبل أي ضغطة:
border-bottom: 1px ، 1px ، 0px   (آخر سؤال مفيش تحته خط)

بعد فتح السؤال الأول:
rotate: 180deg ، none ، none
الإجابة ظاهرة للأول بس

grep على out.css: [aria-expanded="true"] موجود ، :not(:last-child) موجود
على 360: scrollWidth = clientWidth ، axe صفر
~~~

~~~view 250 250 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أسئلة شائعة</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial;--tw-border-style:solid}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-300:oklch(87.2% .01 258.338);--spacing:.25rem;--container-xl:36rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-semibold:600;--font-weight-bold:700;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mx-auto{margin-inline:auto}.mt-4{margin-top:calc(var(--spacing) * 4)}.flex{display:flex}.hidden{display:none}.w-full{width:100%}.max-w-xl{max-width:var(--container-xl)}.items-center{align-items:center}.justify-between{justify-content:space-between}.p-6{padding:calc(var(--spacing) * 6)}.py-3{padding-block:calc(var(--spacing) * 3)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(.\*\:not-last\:border-b>*):not(:last-child){border-bottom-style:var(--tw-border-style);border-bottom-width:1px}:is(.\*\:not-last\:border-gray-300>*):not(:last-child){border-color:var(--color-gray-300)}:is(:where(.group)[aria-expanded=true] .group-aria-expanded\:rotate-180){rotate:180deg}.data-\[state\=open\]\:block[data-state=open]{display:block}}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}
</style>
</head>
<body class="p-6">
<main class="mx-auto max-w-xl">
  <h1 class="text-2xl font-bold">أسئلة شائعة</h1>
  <div id="faq" class="mt-4 *:not-last:border-b *:not-last:border-gray-300">
    <div>
      <h2><button type="button" aria-expanded="false" aria-controls="a1" class="group flex w-full items-center justify-between py-3 font-semibold">
        التوصيل بياخد قد إيه؟ <span aria-hidden="true" class="transition-transform group-aria-expanded:rotate-180">▼</span>
      </button></h2>
      <p id="a1" data-state="closed" class="hidden pb-3 data-[state=open]:block">يومين شغل جوه القاهرة.</p>
    </div>
    <div>
      <h2><button type="button" aria-expanded="false" aria-controls="a2" class="group flex w-full items-center justify-between py-3 font-semibold">
        أرجّع المنتج إزاي؟ <span aria-hidden="true" class="transition-transform group-aria-expanded:rotate-180">▼</span>
      </button></h2>
      <p id="a2" data-state="closed" class="hidden pb-3 data-[state=open]:block">خلال ١٤ يوم من الاستلام.</p>
    </div>
    <div>
      <h2><button type="button" aria-expanded="false" aria-controls="a3" class="group flex w-full items-center justify-between py-3 font-semibold">
        بتقبلوا الدفع عند الاستلام؟ <span aria-hidden="true" class="transition-transform group-aria-expanded:rotate-180">▼</span>
      </button></h2>
      <p id="a3" data-state="closed" class="hidden pb-3 data-[state=open]:block">أيوه، في كل المحافظات.</p>
    </div>
  </div>
</main>
<script>
  document.querySelectorAll("#faq button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).dataset.state = open ? "closed" : "open";
    });
  });
</script>
</body>
</html>
~~~` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[check-variants.mjs]]: بيعمل build لملف HTML فيه [[md:flex]] و [[hover:bg-brand]] و [[dark:bg-black]]، ويتأكد من [[out.css]] إن [[md:flex]] جوه [[@media (width >= 48rem)]]، و [[hover:]] جوه [[@media (hover: hover)]]. ويخرج بـ 1 لو حاجة ناقصة.`, done: R`السكربت بيخرج 0 على الإعداد العادي، ولما تزوّد [[@custom-variant dark (&:where(.dark, .dark *));]] الاختبار بتاع dark بيفشل لو لسه بيدوّر على [[prefers-color-scheme]] (يعني بيمسك التغيير).`, sol: R`~~~js check-variants.mjs
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

writeFileSync("page.html", '<div class="md:flex hover:bg-brand dark:bg-black"></div>');
execSync("npx @tailwindcss/cli -i in.css -o out.css", { stdio: "pipe" });
const css = readFileSync("out.css", "utf8");

// Tailwind بيحط الـ at-rule قبل الكلاس، فبندوّر لورا ونتأكد إن البلوك لسه مفتوح
function inside(atRule, cls) {
  const end = css.indexOf(cls);
  const start = css.lastIndexOf(atRule, end);
  if (end === -1 || start === -1) return false;
  const between = css.slice(start, end);
  const opened = (between.match(/{/g) ?? []).length;
  const closed = (between.match(/}/g) ?? []).length;
  return opened > closed;
}

const checks = [
  ["md:flex جوه @media (width >= 48rem)", inside("@media (width >= 48rem)", ".md\\:flex")],
  ["hover: جوه @media (hover: hover)", inside("@media (hover: hover)", ".hover\\:bg-brand")],
  ["dark: جوه prefers-color-scheme", inside("prefers-color-scheme: dark", ".dark\\:bg-black")],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log((ok ? "ok   " : "FAIL ") + name);
  if (!ok) failed++;
}
process.exit(failed ? 1 : 0);
~~~

~~~css in.css
@import "tailwindcss";
@theme { --color-brand: #0f766e; }
~~~

~~~bash
node check-variants.mjs
echo "exit: $?"
~~~

**ليه الدالة بتدوّر لورا:** Tailwind بيكتب [[@media (width >= 48rem) { .md\:flex { ... } }]]، يعني الـ at-rule قبل الكلاس. فبناخد مكان الكلاس، ونرجع لآخر مرة ظهر فيها الـ at-rule، ونعدّ الأقواس بينهم. لو الأقواس المفتوحة أكتر من المقفولة، البلوك لسه مفتوح والكلاس جواه فعلًا.

مجرد [[css.includes(...)]] مش كفاية: الـ at-rule ممكن يكون موجود في مكان تاني والكلاس برا منه.

**ليه الاختبار مفيد:** لما حد يزوّد [[@custom-variant dark]]، معنى [[dark:]] بيتغيّر من إعداد الجهاز لكلاس على html. الاختبار بيقع ويقولك إن فيه قرار اتغيّر، وتحدّثه عن قصد.

**الغلطة الشائعة:** تدوّر على الكلاس بعد الـ at-rule بمسافة ثابتة. عند أي تغيير في شكل الناتج الاختبار هيكدب.

~~~text الناتج
الإعداد العادي:
ok   md:flex جوه @media (width >= 48rem)
ok   hover: جوه @media (hover: hover)
ok   dark: جوه prefers-color-scheme
exit: 0

بعد @custom-variant dark (&:where(.dark, .dark *));
ok   md:flex جوه @media (width >= 48rem)
ok   hover: جوه @media (hover: hover)
FAIL dark: جوه prefers-color-scheme
exit: 1
~~~` },
          ],
          deep: {
            why: "في CSS العادي، الـ hover والـ media query والـ dark mode كل واحد قاعدة لوحدها في مكان تاني. الـ variants بتخلي كل حالات العنصر مكتوبة عليه، فتشوف سلوكه كله في سطر.",
            how: R`كل variant بيلف الـ utility في selector أو at-rule: [[hover:bg-x]] بتطلع قاعدة فيها [[:hover]] جوه [[@media (hover: hover)]]. و [[md:flex]] جوه [[@media (width >= 48rem)]]. و [[dark:]] افتراضيًا جوه [[@media (prefers-color-scheme: dark)]] (وتقدر تخليه كلاس، درس الـ dark mode).

في v4 الـ variants المتراكبة بتتقري من الشمال لليمين: [[*:last:border-0]] = على الأولاد، لما يكون الابن آخر واحد (في v3 كانت بالعكس).

فيه variants كتير جاهزة: [[focus-visible:]] و [[active:]] و [[disabled:]] و [[first:]] و [[last:]] و [[odd:]] و [[placeholder:]] و [[aria-expanded:]] و [[data-[state=open]:]] (مهمة مع Radix) و [[motion-reduce:]] و [[print:]] و [[max-md:]] (أقل من md) و [[rtl:]] و [[ltr:]].

وترتيب الكلاسات في الـ className نفسه مش هو اللي بيحسم التعارض: الترتيب في ملف الـ CSS الناتج هو اللي بيحكم، والـ variants بتيجي بعد الكلاس العادي، فـ [[hover:bg-x]] بتكسب [[bg-y]] وقت الـ hover.`,
            when: R`كل حالة ليها شكل مختلف. [[focus-visible:]] على كل عنصر بيتضغط (accessibility). وابدأ بالموبايل: الكلاس العادي للموبايل و [[md:]] للأكبر.`,
            mistakes: R`[[sm:text-sm]] وانت فاكر إنه للموبايل: هو من 640 وطالع. [[focus:]] بدل [[focus-visible:]] فالـ outline يظهر مع كل ضغطة ماوس، فتزهق وتشيله خالص وتبوّظ الكيبورد. و [[hover:]] بس على حاجة مهمة، فاللي على الموبايل ميشوفهاش (v4 مبيطبّقش hover على اللمس أصلًا).`
          },
          teach: R`## الشرط قبل الـ [[:]]، والكلاس بعدها

[[md:flex-row]] تتقري: «لو الشرط [[md]] متحقق، طبّق [[flex-row]]». حطينا المثال في [[App.tsx]] بتاع مشروع Vite (Tailwind 4.3.3، ومعاه [[--color-brand]] من درس [[@theme]])، وعملنا build، وقرينا القواعد في الـ CSS الناتج، وجربنا في Chrome بالكيبورد والماوس وعلى عرض 400 و 1000 وبثيم فاتح وغامق.

---

## ١. الـ nav

~~~text App.tsx
<nav className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
~~~

| الكلاس | في الـ CSS | على 400 | على 1000 |
|---|---|---|---|
| [[flex flex-col gap-2]] | من غير شرط | column، gap 8px | (اتغطّى) |
| [[md:flex-row md:items-center md:gap-6]] | جوه [[@media (width>=48rem)]] | مش شغال | row، gap 24px |

[[48rem]] = 768px. والكلاس العادي للموبايل، و [[md:]] بيضيف من 768 وطالع.

## ٢. اللينك

~~~text App.tsx
<a className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand dark:text-gray-200 dark:hover:bg-gray-800" href="/pricing">
~~~

القواعد زي ما طلعت في الملف:

~~~text من الـ CSS الناتج
@media (hover:hover){.hover\:bg-gray-100:hover{background-color:var(--color-gray-100)}}
.focus-visible\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}
.focus-visible\:outline-brand:focus-visible{outline-color:var(--color-brand)}
@media (prefers-color-scheme:dark){.dark\:text-gray-200{color:var(--color-gray-200)}@media (hover:hover){.dark\:hover\:bg-gray-800:hover{...}}}
~~~

- [[hover:]] = [[:hover]] جوه [[@media (hover:hover)]].
- [[focus-visible:]] = [[:focus-visible]]: العنصر عليه focus **والمتصفح شايف إن لازم يبان** (زي لما توصله بـ Tab).
- [[outline-2]] = خط حوالين العنصر 2px، و [[outline-brand]] لونه.
- [[dark:]] = جوه [[@media (prefers-color-scheme:dark)]]، يعني ثيم الجهاز. و [[dark:hover:]] الاتنين مع بعض.

### Tab ضد ضغطة الماوس (على 1000)

| الحالة | [[:focus]] | [[:focus-visible]] | الـ outline |
|---|---|---|---|
| الصفحة لسه فاتحة | false | false | none |
| بعد Tab | true | true | solid 2px oklch(0.55 0.2 265) |
| بعد ضغطة ماوس | true | false | none |

في الحالتين الـ focus على اللينك، بس الـ outline ظهر مع الكيبورد بس. ولما الماوس وقف عليه الخلفية بقت [[oklch(0.967 0.003 264.542)]] (gray-100).

### الثيم الغامق

فتحنا الصفحة بثيم جهاز dark: لون اللينك بقى [[oklch(0.928 0.006 264.531)]] (gray-200) بدل [[oklch(0.373 0.034 259.733)]] (gray-700)، وخلفية الـ hover [[oklch(0.278 0.033 256.848)]] (gray-800).

## ٣. الزرار

~~~text App.tsx
<button className="hidden md:inline-flex disabled:cursor-not-allowed disabled:opacity-50" disabled>
~~~

- [[hidden]] = [[display: none]]، و [[md:inline-flex]] بيرجّعه من 768.
- [[disabled]] attribute = الزرار مقفول. و [[disabled:]] variant = [[:disabled]].

| العرض | display | opacity | cursor |
|---|---|---|---|
| 400 | none | 0.5 | not-allowed |
| 1000 | flex | 0.5 | not-allowed |

ليه flex مش inline-flex؟ الزرار ابن جوه flex، والمتصفح بيحوّل أي ابن flex لـ block (inline-flex تبقى flex)، والشكل واحد.

## ٤. [[*:]] على القايمة

~~~text App.tsx
<ul className="*:border-b *:py-2 *:last:border-0">...</ul>
~~~

[[*:]] = «على كل ابن مباشر». وفي v4 الـ variants بتتقري من الشمال لليمين: [[*:last:border-0]] = على الأولاد، اللي منهم آخر واحد. القاعدة طلعت كده:

~~~text من الـ CSS الناتج
:is(.\*\:last\:border-0>*):last-child{border-style:var(--tw-border-style);border-width:0}
~~~

حطينا ٣ [[<li>]]: الـ border تحت كل واحد طلع 1px و 1px و **0px**.

## الخلاصة

| الـ variant | بيتحول لـ | يعني |
|---|---|---|
| [[hover:]] | [[:hover]] جوه [[@media (hover:hover)]] | الماوس فوقه، وعلى أجهزة فيها ماوس بس |
| [[focus-visible:]] | [[:focus-visible]] | focus جه من الكيبورد مش من ضغطة ماوس |
| [[md:]] | [[@media (width>=48rem)]] | الشاشة 768 أو أعرض |
| [[dark:]] | [[@media (prefers-color-scheme:dark)]] | نظام التشغيل على الوضع الغامق |
| [[disabled:]] | [[:disabled]] | العنصر عليه attribute اسمه disabled |
| [[*:]] | الأولاد المباشرين | القاعدة على كل ابن مباشر مش على العنصر نفسه |

- الكلاس من غير prefix للموبايل، و [[md:]] من 768 وطالع.
- [[focus-visible:]] مش [[focus:]] عشان الـ outline يظهر مع الكيبورد بس.`,
          lines: [
            "على الموبايل عمود، ومن md صف متوسّط بمسافات أكبر.",
            "لينك: لون عادي، وخلفية عند الـ hover، و outline لما ياخد focus من الكيبورد، وألوان تانية في الوضع الغامق.",
            R`كلمة «الأسعار» نفسها، وكل الـ variants اللي على اللينك بتتطبق عليها.`,
            R`قفلة اللينك، وبعده زرار عليه variants تانية خالص.`,
            "مستخبي على الموبايل وبيظهر من md. ولما يبقى disabled: شفاف والماوس ممنوع.",
            R`كلمة «ابدأ» على الزرار، وهي مستخبية على الموبايل مع الزرار كله.`,
            R`قفلة الزرار، وبعده لستة بتستخدم الـ variant [[*:]].`,
            R`[[*:]] = على كل الأولاد المباشرين: خط تحت كل واحد، إلا الأخير.`,
            R`قفلة الـ nav، وكده المثال خلص.`
          ],
          sol: R`لما تدوس Tab من أول الصفحة: الـ focus بيروح للينك «الأسعار» وحواليه outline بعرض 2px بلون الـ brand. لما تدوس عليه بالماوس: الـ focus عليه برضه بس مفيش outline، لأن المتصفح بيعتبر إن الضغط بالماوس مش محتاج مؤشر، فـ [[:focus-visible]] مش متحققة. ده بالظبط الفرق بين [[focus:]] (هيظهر في الحالتين) و [[focus-visible:]].

لما تصغّر الشاشة تحت 768px ([[md]] = 48rem): الـ nav بقى عمود ([[flex-direction: column]]) والزرار «ابدأ» اختفى ([[display: none]]). فوق 768 رجع صف والزرار ظاهر [[inline-flex]] ونصه باهت لأنه [[disabled]].

الغلط الشائع إنك تكتب [[md:hidden]] وتتوقعه يخفي على الموبايل: md معناها «من 768 وأكبر»، مش «على الموبايل». الإخفاء على الموبايل بس = [[max-md:hidden]] أو [[hidden md:block]] زي المثال.`
        },
        {
          cmd: "arbitrary values",
          ref: [
            { t: "Tailwind CSS: Adding custom styles", url: "https://tailwindcss.com/docs/adding-custom-styles" },
            { t: "Tailwind CSS: Functions and directives", url: "https://tailwindcss.com/docs/functions-and-directives" },
          ],
          title: "قيمة مش موجودة في الـ theme؟",
          desc: R`لو محتاج قيمة مرة واحدة: حطها بين أقواس مربعة [[w-[327px]]] و [[bg-[#1da1f2]]] و [[grid-cols-[240px_1fr]]] (الـ [[_]] = مسافة). ومتغير CSS بقوسين عاديين: [[bg-(--brand)]]. وخاصية مش موجودة خالص: [[[-webkit-tap-highlight-color:transparent]]].

ولو هتكررها، اعملها utility باسم بـ [[@utility]] في ملف الـ CSS.`,
          example: R`<div className="grid grid-cols-[240px_1fr] gap-6">
  <aside className="sticky top-[calc(4rem+1px)] h-[calc(100dvh-4rem)]">...</aside>
  <main className="max-w-[72ch] text-[clamp(1rem,0.9rem+0.5vw,1.125rem)]">...</main>
</div>
<span className="bg-(--brand) [-webkit-tap-highlight-color:transparent]">...</span>
// globals.css
@utility container-app {
  width: 100%;
  max-width: 75rem;
  margin-inline: auto;
  padding-inline: 1.25rem;
}`,
          try: R`جرّب [[bg-[#ff0]]] على عنصر وشوف القاعدة في الـ CSS الناتج. وبعدين اعمل [[container-app]] بـ [[@utility]] واستخدمها مع [[md:]] وشوفها شغالة زي أي كلاس.`,
          flag: "script",
          deep: {
            why: "الـ theme بيغطي أغلب اللي محتاجه، بس دايمًا فيه قيمة من الديزاين مش على الـ scale (ارتفاع هيدر 72، أو عرض عمود 240). بدل ما تسيب Tailwind وتكتب CSS منفصل، بتكتبها في نفس المكان.",
            how: R`Tailwind بيشوف [[w-[327px]]] في الكود ويطلّع قاعدة [[width: 327px]]. القيمة بتتحط زي ما هي، فلازم تبقى CSS صالح ومن غير مسافات (المسافة بتقسم الكلاس لاتنين)، عشان كده [[_]] بتتحول لمسافة.

لو القيمة ممكن تتفهم أكتر من طريقة ([[text-(--x)]] لون ولا حجم؟) تقدر تحدد النوع: [[text-(length:--x)]] أو [[text-(color:--x)]].

[[bg-(--brand)]] هو الشكل المختصر في v4 لـ [[bg-[var(--brand)]]]. ودي أحسن طريقة لقيم جاية من JavaScript: تبعت المتغير في [[style]] وتستخدمه في الكلاس، فالكلاس يفضل ثابت ومكتوب كامل و Tailwind يشوفه.

[[@utility]] بتعمل كلاس حقيقي جوه layer الـ utilities، فبيتعامل زي أي utility: بيقبل variants، وبيترتب صح. ودا بديل [[@layer components { .btn {...} }]] بتاعة v3 للحاجات الصغيرة.`,
            when: R`arbitrary لقيمة مرة واحدة. لو القيمة اتكررت 3 مرات، خليها توكن في [[@theme]] أو [[@utility]].`,
            mistakes: R`مشروع كله arbitrary values ([[text-[17px]]] و [[mt-[13px]]] في كل حتة): رجعت لـ CSS عادي بس أصعب في القراية، والتصميم بيفقد الاتساق. ومسافة جوه الأقواس فالكلاس يتقسم. و [[bg-[--brand]]] (شكل v3) في v4: اكتب [[bg-(--brand)]]. و [[@utility]] جوه [[@supports]] أو [[@media]] أو [[@layer]]: [[cannot be nested]] وكل الصفحات 500؛ الشرط يتحط **جوه** الـ [[@utility]].`
          },
          teach: R`## القيمة بين الأقواس بتتنسخ زي ما هي

[[w-[327px]]] معناها: utility العرض، بس القيمة مش من الـ theme، خدها من بين الأقواس المربعة. حطينا المثال في [[App.tsx]] بتاع مشروع Vite (Tailwind 4.3.3)، و [[@utility]] في [[src/index.css]]، وعملنا build وقرينا القواعد اللي طلعت، وقسنا في Chrome على شاشة 1200 × 800.

---

## ١. [[grid-cols-[240px_1fr]]]

~~~text من الـ CSS الناتج
.grid-cols-\[240px_1fr\]{grid-template-columns:240px 1fr}
~~~

الـ [[_]] اتحولت مسافة. ليه مكتبناش مسافة على طول؟ لأن الـ className بيتقسم كلاسات عند المسافات. و [[\[]] في اسم الكلاس escape عشان الأقواس ليها معنى في الـ CSS. على 1200: الأعمدة [[240px 936px]] (1200 - 240 - 24 gap).

## ٢. الـ aside

~~~text App.tsx
<aside className="sticky top-[calc(4rem+1px)] h-[calc(100dvh-4rem)]">...</aside>
~~~

~~~text من الـ CSS الناتج
.top-\[calc\(4rem\+1px\)\]{top:calc(4rem + 1px)}
.h-\[calc\(100dvh-4rem\)\]{height:calc(100dvh - 4rem)}
~~~

Tailwind حط المسافات حوالين [[+]] و [[-]] لوحده (calc لازم مسافات حوالين الجمع والطرح). والمتقاس: [[top: 65px]] (64 + 1، تحت هيدر 64 وخط 1)، و [[height: 736px]] (800 - 64).

## ٣. الـ main

~~~text App.tsx
<main className="max-w-[72ch] text-[clamp(1rem,0.9rem+0.5vw,1.125rem)]">...</main>
~~~

- [[ch]] وحدة = عرض حرف الصفر في الخط الحالي، فـ [[72ch]] حوالي 72 حرف في السطر.
- [[text-[clamp(...)]]]: Tailwind فهم إن القيمة طول، فعملها [[font-size]].

| العرض | font-size | max-width (72ch) |
|---|---|---|
| 600 | 17.4px (14.4 + 3) | 675.34px |
| 1200 | 18px (الـ MAX) | 698.63px |

لاحظ إن [[72ch]] بتكبر مع الخط: نفس الـ 72 حرف.

## ٤. [[bg-(--brand)]] و property كاملة

~~~text App.tsx
<span className="bg-(--brand) [-webkit-tap-highlight-color:transparent]">...</span>
~~~

~~~text من الـ CSS الناتج
.bg-\(--brand\){background-color:var(--brand)}
.\[-webkit-tap-highlight-color\:transparent\]{-webkit-tap-highlight-color:transparent}
~~~

- [[bg-(--brand)]]: القوسين العاديين = اسم متغير، فبقت [[var(--brand)]]. عرّفنا [[--brand]] في [[:root]]، والخلفية المتقاسة [[oklch(0.55 0.2 265)]].
- [[[خاصية:قيمة]]]: كلاس كله بين أقواس مربعة = سطر CSS كامل. [[-webkit-tap-highlight-color]] لون الومضة اللي بتظهر لما تلمس لينك على الموبايل، و [[transparent]] بتلغيها.

## ٥. [[@utility]]

~~~text globals.css
@utility container-app {
  width: 100%;
  max-width: 75rem;
  margin-inline: auto;
  padding-inline: 1.25rem;
}
~~~

بيعمل كلاس اسمه [[container-app]] بيتعامل زي أي utility. استخدمناه بـ [[md:container-app]] بس، فطلع كده:

~~~text من الـ CSS الناتج
@media (width>=48rem){.md\:container-app{width:100%;max-width:75rem;margin-inline:auto;padding-inline:1.25rem}}
~~~

| العرض | عرض العنصر | left | padding |
|---|---|---|---|
| 600 | 600 | 0 | 0px (الشرط مش متحقق) |
| 1200 | 1200 | 0 | 20px |
| 2000 | 1200 (= 75rem) | 400 | 20px |

---

## التجربة: [[bg-[#ff0]]] ومسافة غلط

~~~text من الـ CSS الناتج
.bg-\[\#ff0\]{background-color:#ff0}
~~~

الخلفية المتقاسة [[rgb(255, 255, 0)]] (أصفر). وجربنا [[w-[calc(4rem + 1px)]]] بمسافات: مطلعش ليها **ولا قاعدة** في الـ CSS، والعنصر فضل بعرض الصفحة كلها. المسافة قسمت الكلاس لـ ٣ كلمات مش مفهومين.

## فخ: [[@utility]] جوه [[@supports]] = كل الصفحات 500

### العَرَض

عايز كلاس [[glass]] (خلفية شفافة مع blur) يشتغل بس في المتصفحات اللي بتدعم [[backdrop-filter]]، فكتبت في [[globals.css]]:

~~~css globals.css (بايظ)
@supports (backdrop-filter: blur(4px)) {
  @utility glass {
    backdrop-filter: blur(12px);
    background-color: rgb(255 255 255 / 0.6);
  }
}
~~~

وحفظت. [[curl]] على أي صفحة:

~~~text curl -s -o /dev/null -w "HTTP: %{http_code}\n" http://localhost:4311/ar
HTTP: 500
~~~

**كل** الصفحات، مش اللي فيها [[glass]] بس، لأن [[globals.css]] متستورد في [[layout.tsx]] اللي بيلف كل حاجة.

### التشخيص: اللوج مش المتصفح

~~~text sed 's/\x1b\[[0-9;]*m//g' dev.log | tail -50   (Next 16.4.4 و Tailwind 4.3.4 على ويندوز)
⨯ ./app/globals.css
Error: Error evaluating Node.js code
Error: $__bt@utility$__bt cannot be nested.
    [at C:\...\node_modules\tailwindcss\dist\lib.js:32:3317]
    ...
    [at async E (C:\...\node_modules\@tailwindcss\turbopack\dist\index.js:1:2599)]

 GET /ar 500 in 22ms (next.js: 12ms, application-code: 10ms)
~~~

- [[./app/globals.css]]: الملف اللي فيه المشكلة.
- [[$__bt@utility$__bt cannot be nested.]]: الرسالة نفسها، من Tailwind ([[tailwindcss\dist\lib.js]]).
- [[@tailwindcss\turbopack]]: الحتة اللي بتشغّل Tailwind جوه Next 16.4 (القالب الجديد بتاع [[create-next-app]] بيستخدم [[@tailwindcss/turbopack]] في [[next.config.ts]]).

ونفس الملف من غير Next خالص، بـ CLI بتاع Tailwind في [[docker run node:22-slim]]:

~~~text npx @tailwindcss/cli -i in.css -o out.css
≈ tailwindcss v4.3.4

Error:
│ Error: $__bt@utility$__bt cannot be nested.
~~~

ورقم الخروج [[1]]. يعني المشكلة في Tailwind مش في Next. وجربنا نفس الحكاية جوه [[@media (min-width: 40rem)]] وجوه [[@layer components]]: نفس الخطأ بالظبط. و [[@utility .glass]] (بنقطة) طلّع خطأ تاني: [[$__bt@utility .glass$__bt defines an invalid utility name. Utilities should be alphanumeric and start with a lowercase letter.]]

### السبب

[[@utility]] مش CSS. ده تعليمة لـ Tailwind: «سجّل كلاس اسمه [[glass]]، وطلّعه في layer الـ utilities، وطلّع منه نسخ للـ variants ([[md:glass]] و [[hover:glass]])». عشان يعمل ده لازم يبقى في **أعلى مستوى** في الملف. لو جوه [[@supports]]، Tailwind مش هيعرف يحط [[md:glass]] فين (جوه الـ [[@supports]]؟ ولا [[@media]] جوه [[@supports]]؟)، فبيرفض.

### الحل: اقلبها، [[@supports]] جوه [[@utility]]

~~~css globals.css (سليم)
@utility glass {
  background-color: rgb(255 255 255 / 0.9);
  @supports (backdrop-filter: blur(4px)) {
    backdrop-filter: blur(12px);
    background-color: rgb(255 255 255 / 0.6);
  }
}
~~~

- برا الـ [[@supports]]: الشكل لأي متصفح (أبيض شبه مصمت عشان الكلام يتقري من غير blur).
- جوه: لو المتصفح بيدعم، blur وشفافية أكتر.

~~~text curl -s -o /dev/null -w "HTTP: %{http_code}\n" http://localhost:4311/ar
HTTP: 200
~~~

والـ CSS اللي اتولّد (من ملف الـ CSS اللي الصفحة بتطلبه):

~~~text الناتج
  .glass {
    background-color: #ffffffe6;
  }

  @supports ((-webkit-backdrop-filter: blur(4px)) or (backdrop-filter: blur(4px))) {
    .glass {
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      background-color: #fff9;
    }
  }
~~~

Tailwind (بـ Lightning CSS) زوّد نسخة [[-webkit-]] للشرط وللخاصية (Safari القديم)، وحوّل [[rgb(255 255 255 / 0.9)]] لـ [[#ffffffe6]] (نفس اللون: [[e6]] = 230 من 255 = 0.9). واستخدمنا [[md:glass]] كمان: طلع [[.md\:glass]] جوه [[@media]] وجواه نفس الـ [[@supports]]. ده اللي مكنش هيحصل لو كتبتها [[.glass]] عادي جوه [[@supports]].

### البدايل

| البديل | امتى | العيب |
|---|---|---|
| [[@supports]] جوه [[@utility]] | كلاس هيتكرر وعايزه بـ variants | مفيش، ده الشكل الصح في v4 |
| [[supports-[backdrop-filter]:backdrop-blur-md]] في الـ HTML | مرة أو اتنين | الكلاسات بتطول. وجربناه: طلّع [[@supports (backdrop-filter: var(--tw))]] |
| [[.glass]] CSS عادي جوه [[@supports]] | مشروع من غير Tailwind | [[md:glass]] و [[hover:glass]] مش هيشتغلوا، وترتيبه مع الـ utilities مش مضمون |
| [[@layer components { ... }]] | شكل v3 | جوه [[@layer]] نفس الخطأ لو حطيت [[@utility]] |

### إزاي متتكررش

- بعد أي تعديل في [[globals.css]]: [[curl -w "%{http_code}"]] على صفحة واحدة (درس «التعديل وصل؟ curl و grep» في تاب web).
- [[grep -n "@utility" app/globals.css]]: كل سطر لازم يبدأ من أول العمود (مفيش مسافات قبله). مسافة قبل [[@utility]] = غالبًا جوه حاجة.
- القاعدة: [[@utility]] في أعلى الملف، وأي شرط ([[@supports]] و [[@media]]) **جواه**.

## الخلاصة

| الكتابة | المعنى |
|---|---|
| [[w-[327px]]] | قيمة مباشرة بتتنسخ زي ما هي |
| [[grid-cols-[240px_1fr]]] | [[_]] بتتحوّل مسافة في الـ CSS |
| [[bg-(--brand)]] | بيبقى [[var(--brand)]]: متغير CSS |
| [[[خاصية:قيمة]]] | خاصية مش موجودة في Tailwind |
| [[@utility اسم {...}]] | كلاس جديد بيقبل variants |

- مفيش مسافات جوه الأقواس أبدًا. والقيمة اللي بتتكرر خليها توكن أو [[@utility]].`,
          lines: [
            R`عمودين: 240 ثابت والباقي. [[_]] مكان المسافة لأن الكلاس مينفعش فيه مسافة.`,
            "sticky تحت هيدر 64px، وارتفاعه الشاشة ناقص الهيدر.",
            "عرض مريح للقراية (حوالي 72 حرف)، وخط fluid بـ clamp.",
            R`قفلة الـ grid اللي فيه العمودين ([[aside]] و [[main]]).`,
            "لون من متغير CSS بالقوسين العاديين، وخاصية كاملة مش موجودة في Tailwind بين أقواس مربعة.",
            R`utility جديدة باسم، بتتعامل زي أي كلاس: [[md:container-app]] شغالة.`,
            R`العرض كله المتاح ([[100%]]) على الشاشات الصغيرة...`,
            R`...بس مايزيدش عن [[75rem]] (1200px لو الخط 16) على الشاشات الكبيرة.`,
            R`[[margin-inline: auto]] يقسم المسافة الفاضية بين الجنبين، فالمحتوى يبقى في النص.`,
            "مسافة من الجنبين (بتتقلب مع RTL).",
            "قفلة."
          ],
          sol: R`[[bg-[#ff0]]] بيدّي خلفية صفرا، وفي الـ CSS الناتج هتلاقي القاعدة بالشكل ده: [[.bg-\[\#ff0\] { background-color: #ff0; }]]. الأقواس و الـ [[#]] اتعمل لهم escape بـ backslash عشان يبقوا selector صحيح.

الـ [[@utility container-app]] بيطلع كلاس عادي في layer الـ utilities، ولما تستخدم [[md:container-app]] Tailwind بيولّد نسخة تانية جوه [[@media (width >= 48rem)]] بنفس الخصائص، زي أي كلاس جاهز. على الشاشة: المحتوى بقى في النص وعرضه أقصى 75rem وحواليه padding.

لو القيمة الـ arbitrary ملهاش أي تأثير: غالبًا فيه مسافة جوه الأقواس ([[bg-[#ff 0]]] أو [[calc(4rem + 1px)]])، والمسافة بتقسم الكلاس لكلاسين. استخدم [[_]] مكان المسافة. ولو [[@utility]] رفض يشتغل، اتأكد إن الاسم مفيهوش [[.]] قبله وإنه مش جوه [[@layer]].

لو كل الصفحات بقت 500 بعد تعديل [[globals.css]]: [[tail -50 dev.log]] غالبًا فيه [[$__bt@utility$__bt cannot be nested.]]، يعني [[@utility]] جوه [[@supports]] أو [[@media]] أو [[@layer]]. اقلبها: [[@utility glass { ... @supports (...) { ... } }]]، والصفحة ترجع [[200]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** إيه اللي هيحصل لكل واحد؟ (١) [[@media (min-width: 40rem) { @utility card { padding: 2rem; } }]] (٢) [[@utility card { padding: 1rem; @media (min-width: 40rem) { padding: 2rem; } }]] (٣) [[@utility .card { padding: 1rem; }]]. اكتب التلاتة وبعدين جرّب بـ [[npx @tailwindcss/cli -i in.css -o out.css]].`, done: R`(١) [[cannot be nested]]، و (٢) نجح وفي [[out.css]] قاعدة [[.card]] وجواها [[@media]]، و (٣) [[defines an invalid utility name]]. وكل واحد طابق توقعك أو كاتب ليه لأ.`, sol: R`~~~css one.css
@import "tailwindcss";
@media (min-width: 40rem) { @utility card { padding: 2rem; } }
~~~

~~~css two.css
@import "tailwindcss";
@utility card { padding: 1rem; @media (min-width: 40rem) { padding: 2rem; } }
~~~

~~~css three.css
@import "tailwindcss";
@utility .card { padding: 1rem; }
~~~

~~~bash
npx @tailwindcss/cli -i one.css -o out.css
npx @tailwindcss/cli -i two.css -o out.css
npx @tailwindcss/cli -i three.css -o out.css
~~~

**(١) بيفشل:** [[@utility]] لازم يبقى في أعلى مستوى في الملف. Tailwind محتاج يقراه كتعريف كلاس، عشان يقدر يركّب عليه [[md:]] و [[hover:]]، فميقدرش يبقى جوه شرط.

**(٢) بينجح:** نفس الفكرة بالعكس: الـ [[@media]] جوه الـ utility. الكلاس واحد، والشرط جزء من محتواه.

**(٣) بيفشل:** الاسم بيتكتب من غير نقطة، زي ما بتكتبه في الـ HTML. [[@utility card]] مش [[@utility .card]].

**الغلطة الشائعة:** تنقل عادتك من CSS العادي، فتحط القاعدة جوه [[@media]] أو تكتب النقطة. الرسالتين واضحين، فاقراهم بدل ما تجرّب حاجات.

~~~text الناتج
(١) Error: $__bt@utility$__bt cannot be nested.
(٢) Done in 51ms
    .card {
      padding: 1rem;
      @media (min-width: 40rem) {
        padding: 2rem;
      }
    }
(٣) Error: $__bt@utility .card$__bt defines an invalid utility name.
    Utilities should be alphanumeric and start with a lowercase letter.
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صلّح الملف ده من غير ما تغيّر الشكل النهائي: [[@supports (backdrop-filter: blur(4px)) { @utility glass { backdrop-filter: blur(12px); } }]]، واستخدم [[glass]] و [[md:glass]] في صفحة. أثبت بـ [[curl]] إن الصفحة [[200]]، وبـ [[grep]] على ملف الـ CSS إن [[backdrop-filter]] موجود جوه [[@supports]] للاتنين.`, done: R`[[curl -w "%{http_code}"]] بيطبع [[200]]، و [[grep -c "backdrop-filter: blur(12px)"]] على الـ CSS أكبر من أو يساوي ٢ (للكلاسين)، وفيه [[.md\:glass]].`, sol: R`البايظ:

~~~css bad.css
@import "tailwindcss";
@supports (backdrop-filter: blur(4px)) { @utility glass { backdrop-filter: blur(12px); } }
~~~

المصلّح:

~~~css in.css
@import "tailwindcss";

@utility glass {
  @supports (backdrop-filter: blur(4px)) {
    backdrop-filter: blur(12px);
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>glass</title><link rel="stylesheet" href="out.css"></head>
<body>
<main>
  <h1 class="glass p-4">زجاج دايمًا</h1>
  <p class="md:glass p-4">زجاج من 768 وطالع</p>
</main>
</body>
</html>
~~~

~~~bash
npx @tailwindcss/cli -i in.css -o out.css
npx serve . -l 4000
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4000/
grep -c "backdrop-filter: blur(12px)" out.css
grep -F ".md\:glass" out.css
~~~

**التصليح:** قلب الترتيب. [[@utility]] برا، و [[@supports]] جواه. الشكل النهائي واحد، بس Tailwind دلوقتي يقدر يولّد الكلاس ويركّب عليه [[md:]].

**ليه الـ CSS فيها الاتنين جوه [[@supports]]:** كل كلاس بتاخد نسخة خاصة بيها، و [[.md\:glass]] جوه [[@media]] وجواها [[@supports]].

**الغلطة الشائعة:** في مشروع Next ده بيطلّع صفحة 500 على كل الموقع، مش على الصفحة اللي فيها الكلاس، لأن ملف الـ CSS كله فشل. لو كل الصفحات وقعت مرة واحدة، أول مكان تبص فيه هو لوج السيرفر.

~~~text الناتج
الملف البايظ:  Error: $__bt@utility$__bt cannot be nested.

بعد التصليح:
Done in 48ms
curl:  200
grep -c "backdrop-filter: blur(12px)":  2
@supports (backdrop-filter: blur(4px)) ظهرت مرتين
.md\:glass موجودة جوه @media (width >= 48rem)
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>glass</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.p-4{padding:calc(var(--spacing) * 4)}@supports ((-webkit-backdrop-filter:blur(4px)) or (backdrop-filter:blur(4px))){.glass{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}}@media (min-width:48rem){@supports ((-webkit-backdrop-filter:blur(4px)) or (backdrop-filter:blur(4px))){.md\:glass{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}}}}
</style></head>
<body>
<main>
  <h1 class="glass p-4">زجاج دايمًا</h1>
  <p class="md:glass p-4">زجاج من 768 وطالع</p>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** بطاقة «زجاج» فوق صورة خلفية بـ [[@utility glass]] (اللي في الدرس)، وافتحها في Chrome، وبعدين جرّب حالة متصفح مش بيدعمه: في نسخة من الـ CSS غيّر الشرط لقيمة غلط زي [[@supports (backdrop-filter: nope(1px))]] وابني تاني. الكلام لازم يفضل مقري في الحالتين.`, done: R`صورتين: واحدة فيها blur، وواحدة من غيره والخلفية شبه مصمتة ([[0.9]])، والكلام واضح في الاتنين.`, sol: R`~~~css in.css
@import "tailwindcss";

@utility glass {
  background-color: rgb(255 255 255 / 0.9);
  @supports (backdrop-filter: blur(4px)) {
    backdrop-filter: blur(12px);
    background-color: rgb(255 255 255 / 0.6);
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بطاقة زجاج</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="grid min-h-dvh place-items-center bg-[linear-gradient(135deg,#0f172a,#0f766e_50%,#f59e0b)] p-6">
<main id="card" class="glass max-w-sm rounded-2xl p-6 text-gray-950">
  <h1 class="text-2xl font-bold">عرض الصيف</h1>
  <p class="mt-2">خصم 30% على كل السماعات لحد آخر الشهر.</p>
</main>
</body>
</html>
~~~

ولحالة «متصفح مش بيدعمه»، غيّر شرط [[@supports]] لقيمة غلط وابني تاني:

~~~css nosupport.css
@import "tailwindcss";

@utility glass {
  background-color: rgb(255 255 255 / 0.9);
  @supports (backdrop-filter: nope(1px)) {
    backdrop-filter: blur(12px);
    background-color: rgb(255 255 255 / 0.6);
  }
}
~~~

**ليه شغال:** القيمة برا [[@supports]] هي الأساس: أبيض 0.9 تقريبًا مصمت، بيتقري على أي خلفية. لو المتصفح بيدعم الـ blur، بننزّل الشفافية لـ 0.6 لأن الـ blur هو اللي بيحمي الكلام.

الترتيب ده هو الـ progressive enhancement: الأساس سليم للكل، والتحسين لمين يقدر.

حسبت التباين على أغمق وأفتح لون في الخلفية، لأن الزجاج فوق تدرّج مش لون واحد.

**الغلطة الشائعة:** تكتب [[rgb(255 255 255 / 0.2)]] برا [[@supports]] عشان الشكل حلو عندك. أي متصفح من غير blur هيطلع كلام فوق صورة مكشوفة.

~~~text الناتج
                    Chrome الحالي       الشرط غلط
background-color    rgba(255,255,255,0.6)   rgba(255,255,255,0.9)
backdrop-filter     blur(12px)          none

تباين الكلام (#030712) بعد خلط الأبيض مع لون الخلفية:
                    0.6       0.9
على الأغمق          7.88      16.42
على التيل           11.07     17.50
على الكهرماني       14.78     18.63

على 360: scrollWidth = clientWidth
~~~

~~~view 160 190 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بطاقة زجاج</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-950:oklch(13% .028 261.692);--spacing:.25rem;--container-sm:24rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-bold:700;--radius-2xl:1rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mt-2{margin-top:calc(var(--spacing) * 2)}.grid{display:grid}.min-h-dvh{min-height:100dvh}.max-w-sm{max-width:var(--container-sm)}.place-items-center{place-items:center}.rounded-2xl{border-radius:var(--radius-2xl)}.glass{background-color:#ffffffe6}@supports ((-webkit-backdrop-filter:blur(4px)) or (backdrop-filter:blur(4px))){.glass{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);background-color:#fff9}}.bg-\[linear-gradient\(135deg\,\#0f172a\,\#0f766e_50\%\,\#f59e0b\)\]{background-image:linear-gradient(135deg,#0f172a,#0f766e 50%,#f59e0b)}.p-6{padding:calc(var(--spacing) * 6)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-gray-950{color:var(--color-gray-950)}}@property --tw-font-weight{syntax:"*";inherits:false}
</style>
</head>
<body class="grid min-h-dvh place-items-center bg-[linear-gradient(135deg,#0f172a,#0f766e_50%,#f59e0b)] p-6">
<main id="card" class="glass max-w-sm rounded-2xl p-6 text-gray-950">
  <h1 class="text-2xl font-bold">عرض الصيف</h1>
  <p class="mt-2">خصم 30% على كل السماعات لحد آخر الشهر.</p>
</main>
</body>
</html>
~~~` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[check-utility.mjs]]: بيقرا ملف CSS ويعدّ عمق الأقواس [[{ }]] سطر سطر، ولو لقى [[@utility]] والعمق مش صفر يطبع رقم السطر والـ at-rule اللي حواليه ويخرج بـ 1. جرّبه على الملف البايظ والسليم.`, done: R`على البايظ بيطبع حاجة زي [[line 2: @utility inside @supports]] ويخرج 1، وعلى السليم ميطبعش حاجة ويخرج 0 (زي فحص الـ ci في الدرس).`, sol: R`~~~js check-utility.mjs
import { readFileSync } from "node:fs";

const file = process.argv[2];
const lines = readFileSync(file, "utf8").split("\n");
const stack = [];   // الـ at-rules اللي احنا جواها دلوقتي
let bad = 0;

lines.forEach((line, i) => {
  const text = line.replace(/\/\*.*?\*\//g, "");
  const util = text.match(/@utility\b/);
  if (util && stack.length) {
    const around = stack.findLast((s) => s.startsWith("@")) ?? stack.at(-1);
    console.log($__btline $__{i + 1}: @utility inside $__{around}$__bt);
    bad++;
  }
  for (const m of text.matchAll(/[^{}]*[{}]/g)) {
    if (m[0].endsWith("{")) stack.push(m[0].slice(0, -1).trim().split(/[\s(]/)[0] || "{");
    else stack.pop();
  }
});

process.exit(bad ? 1 : 0);
~~~

~~~css bad.css
@import "tailwindcss";
@supports (backdrop-filter: blur(4px)) {
  @utility glass { backdrop-filter: blur(12px); }
}
~~~

~~~css good.css
@import "tailwindcss";
@utility glass {
  @supports (backdrop-filter: blur(4px)) { backdrop-filter: blur(12px); }
}
~~~

~~~bash
node check-utility.mjs bad.css;  echo "exit: $?"
node check-utility.mjs good.css; echo "exit: $?"
~~~

**ليه stack مش عدّاد:** العمق لوحده بيقولك إنك جوه حاجة، و stack بيقولك جوه إيه، فالرسالة تبقى [[@utility inside @supports]].

لكل سطر: بنشوف الأول فيه [[@utility]] والـ stack مش فاضي ولا لأ، وبعدين نمشي على الأقواس. [[text.matchAll]] بياخد كل حتة بتنتهي بـ [[{]] أو [[}]]، فسطر فيه قوسين بيتحسب صح زي [[a { b { c } }]].

[[.replace]] اللي في الأول بيشيل التعليقات، عشان قوس جوه تعليق ميلخبطش العد.

**الغلطة الشائعة:** تعدّ الأقواس بعد فحص [[@utility]]. في [[@utility glass {]] نفس السطر فيه القوس، فلو عدّيته الأول هتشوف العمق 1 وتطلّع خطأ على ملف سليم.

~~~text الناتج
$ node check-utility.mjs bad.css
line 3: @utility inside @supports
exit: 1

$ node check-utility.mjs good.css
exit: 0
~~~` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[<div class="grid grid-cols-[240px 1fr]">]] والـ div طالع عمود واحد بعرض الصفحة كلها. ابني واعمل grep على [[out.css]] بـ [[grid-cols-]].`, done: R`مفيش أي قاعدة لـ [[grid-cols-[240px]]: المسافة قسمت الكلاس لاتنين ([[grid-cols-[240px]] و [[1fr]]])، والاتنين مش كلاسات صح. بعد [[grid-cols-[240px_1fr]]] القاعدة اتولّدت و [[gridTemplateColumns]] بقت [[240px 1040px]] على 1280.`, sol: R`الكود المصلّح:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>اعمدة</title><link rel="stylesheet" href="out.css"></head>
<body class="m-0">
<div id="g" class="grid grid-cols-[240px_1fr]"><aside>جنب</aside><main>النص</main></div>
</body>
</html>
~~~

~~~bash
npx @tailwindcss/cli -i in.css -o out.css
grep -o "grid-cols-[^ {]*" out.css
~~~

**ليه:** الـ HTML بيقسم [[class]] عند المسافات، و Tailwind كمان. فـ [[grid-cols-[240px 1fr]]] مش كلاس واحد، ده كلمتين: [[grid-cols-[240px]] و [[1fr]]]، والاتنين مش كلاسات معروفة. وعشان كده في قيم arbitrary بتكتب [[_]] مكان المسافة، و Tailwind بيرجّعها مسافة في الـ CSS.

**الغلطة الشائعة:** تستنى error من الـ build. مفيش، الكلمات اللي مش فاهمها بيتجاهلها في سكوت. grep على الناتج هو اللي بيكشف.

~~~text الناتج
قبل:  grep مبيطلّعش أي grid-cols
      gridTemplateColumns = 1280px (عمود واحد)
بعد:  grid-cols-\[240px_1fr\]
      gridTemplateColumns = 240px 1040px على 1280
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>اعمدة</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.m-0{margin:0}.grid{display:grid}.grid-cols-\[240px_1fr\]{grid-template-columns:240px 1fr}}
</style></head>
<body class="m-0">
<div id="g" class="grid grid-cols-[240px_1fr]"><aside>جنب</aside><main>النص</main></div>
</body>
</html>
~~~` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import fs from "node:fs";
fs.writeFileSync("bad.css", '@import "tailwindcss";\n@supports (backdrop-filter: blur(4px)) {\n  @utility glass {\n    backdrop-filter: blur(12px);\n  }\n}\n');
fs.writeFileSync("good.css", '@import "tailwindcss";\n@utility glass {\n  background-color: rgb(255 255 255 / 0.9);\n  @supports (backdrop-filter: blur(4px)) {\n    backdrop-filter: blur(12px);\n  }\n}\n');
function check(file) {
  const stack = []; const found = [];
  fs.readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    const at = (line.match(/@[\w-]+/) || [""])[0];
    if (at === "@utility" && stack.length) found.push("line " + (i + 1) + ": @utility inside " + stack[stack.length - 1]);
    for (const ch of line) { if (ch === "{") stack.push(at || "block"); if (ch === "}") stack.pop(); }
  });
  console.log(file + ": " + (found.length ? found.join("; ") : "ok"));
}
check("bad.css");
check("good.css");`, expect: [R`bad.css: line 3: @utility inside @supports`, R`good.css: ok`] },
          ],
        },
        {
          cmd: "group و peer",
          ref: [
            { t: "Tailwind CSS: Styling based on parent state", url: "https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state" },
            { t: "Tailwind CSS: Styling based on sibling state", url: "https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-sibling-state" },
            { t: "MDN: :has()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has" },
          ],
          title: "غيّر شكل ابن لما الأب أو الأخ يتغير",
          desc: R`[[group]] على الأب، و [[group-hover:]] على أي ابن: الابن يتغير لما الماوس ييجي على الأب. مثالي للكارت: السهم يتحرك والعنوان يتلوّن لما تقف على الكارت كله.

و [[peer]] على عنصر، و [[peer-user-invalid:]] أو [[peer-checked:]] على أخ جاي بعده: رسالة خطأ تظهر لما الحقل اللي قبلها غلط، من غير ولا سطر JavaScript.`,
          example: R`<a href="/courses/1" className="group block rounded-xl border p-5 hover:border-brand">
  <h3 className="font-bold group-hover:text-brand">كورس React</h3>
  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
</a>
<label className="grid gap-1">
  <span>الإيميل</span>
  <input type="email" required className="peer rounded border px-3 py-2" />
  <span className="invisible text-sm text-red-600 peer-user-invalid:visible">إيميل مش صحيح</span>
</label>`,
          try: R`اعمل الكارت ده وقف عليه بالماوس. وبعدين اكتب إيميل غلط واخرج من الحقل: الرسالة هتظهر. جرّب [[peer-invalid:]] بدل [[peer-user-invalid:]] وشوف الفرق: الرسالة هتظهر من أول ما الصفحة تفتح.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** شبكة ٦ كروت «مشاكل وحلول»، كل كارت جواه دايرة زينة [[group-hover:scale-150]]، ومفيش حاجة بتتحرك أبدًا. الـ CSS اتولّد (grep بيلاقي [[group-hover\:scale-150]]). لاقي الناقص.`, done: R`الكارت ناقصه كلاس [[group]]، والقاعدة اللي اتولّدت [[:where(.group):hover .group-hover\:scale-150]] مستنية جد اسمه group. بعد ما زوّدته على الـ article الدايرة بتكبر.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>group</title><link rel="stylesheet" href="out.css"></head>
<body class="p-6">
<main class="grid gap-4 sm:grid-cols-3">
  <article id="card" class="group relative overflow-hidden rounded-xl border border-gray-300 p-6">
    <span id="dot" aria-hidden="true" class="absolute -end-4 -top-4 size-16 rounded-full bg-teal-200 transition-transform group-hover:scale-150"></span>
    <h2 class="relative font-bold">المشكلة</h2>
    <p class="relative mt-2 text-gray-600">العملا مش لاقيين المنتج.</p>
  </article>
</main>
</body>
</html>
~~~

الناقص كلمة واحدة: [[group]] على الـ [[<article>]].

**ليه:** [[group-hover:scale-150]] مش معناها «لما تقف على العنصر ده»، معناها «لما تقف على أب اسمه group». القاعدة اللي اتولّدت بتقول [[:where(.group):hover .group-hover\:scale-150]]، يعني الـ selector محتاج جد عليه كلاس [[group]].

عشان كده grep لاقى الكلاس، والـ CSS سليم، ومفيش error، والحركة مبتحصلش.

**الغلطة الشائعة:** تدوّر في ملف الـ CSS أو تعيد الـ build. الـ CSS مولود سليم، الناقص في الـ HTML.

~~~text الناتج
عرض الدايرة وقوف عادي:            64px
hover على الكارت (فيه group):      96px
hover من غير كلاس group:           64px (متغيرتش)
~~~

~~~view 160 160 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>group</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-200:oklch(91% .096 180.426);--color-gray-300:oklch(87.2% .01 258.338);--color-gray-600:oklch(44.6% .03 256.802);--spacing:.25rem;--font-weight-bold:700;--radius-xl:.75rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.absolute{position:absolute}.relative{position:relative}.-end-4{inset-inline-end:calc(var(--spacing) * -4)}.-top-4{top:calc(var(--spacing) * -4)}.mt-2{margin-top:calc(var(--spacing) * 2)}.grid{display:grid}.size-16{width:calc(var(--spacing) * 16);height:calc(var(--spacing) * 16)}.gap-4{gap:calc(var(--spacing) * 4)}.overflow-hidden{overflow:hidden}.rounded-full{border-radius:2147483647px}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-gray-300{border-color:var(--color-gray-300)}.bg-teal-200{background-color:var(--color-teal-200)}.p-6{padding:calc(var(--spacing) * 6)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-gray-600{color:var(--color-gray-600)}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){:is(:where(.group):hover .group-hover\:scale-150){--tw-scale-x:150%;--tw-scale-y:150%;--tw-scale-z:150%;scale:var(--tw-scale-x) var(--tw-scale-y)}}@media (min-width:40rem){.sm\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}
</style></head>
<body class="p-6">
<main class="grid gap-4 sm:grid-cols-3">
  <article id="card" class="group relative overflow-hidden rounded-xl border border-gray-300 p-6">
    <span id="dot" aria-hidden="true" class="absolute -end-4 -top-4 size-16 rounded-full bg-teal-200 transition-transform group-hover:scale-150"></span>
    <h2 class="relative font-bold">المشكلة</h2>
    <p class="relative mt-2 text-gray-600">العملا مش لاقيين المنتج.</p>
  </article>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** حقل بـ floating label: [[<input placeholder=" " class="peer">]] وبعده [[<label>]] بيتحرك فوق بـ [[peer-focus:]] و [[peer-not-placeholder-shown:]].`, done: R`الـ label جوه الحقل وهو فاضي، وبيطلع فوق لما تدوس أو تكتب، وبيفضل فوق لو فيه كلام وخرجت، و Tab بيعمل نفس الحركة، ومفيش JavaScript.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>floating label</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="p-8">
<main class="max-w-sm">
  <h1 class="mb-6 text-2xl font-bold">تسجيل</h1>
  <div class="relative">
    <input id="email" type="email" placeholder=" "
           class="peer w-full rounded-lg border border-gray-400 px-3 pt-6 pb-2 focus:border-teal-700 focus:outline-2 focus:outline-teal-700">
    <label for="email"
           class="pointer-events-none absolute start-3 top-4 text-gray-600 transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-teal-700 peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-xs">الإيميل</label>
  </div>
  <a href="#next" class="mt-4 inline-block py-2">الخطوة الجاية</a>
</main>
</body>
</html>
~~~

**ليه شغال:**

- [[placeholder=" "]] مسافة واحدة، مش فاضي. ده بيدّينا [[:placeholder-shown]] كحالة «الحقل فاضي». من غيره الـ selector مش هيشتغل خالص.
- [[peer]] على الـ input، والـ label بعده في الـ HTML، فالـ label يقدر يقرا حالته.
- [[peer-focus:]] لما الحقل عليه focus، و [[peer-not-placeholder-shown:]] لما فيه كلام. الاتنين بيرفعوا الـ label، فبيفضل فوق لو كتبت وخرجت.
- [[pointer-events-none]]: الضغط على الـ label يعدّي للحقل.

الـ [[<label for="email">]] حقيقي، فالاسم وصل لقارئ الشاشة، مش placeholder.

**الغلطة الشائعة:** تحط الـ label قبل الـ input عشان ده ترتيب القراية. [[peer-*]] مبتشوفش غير اللي بعدها.

~~~text الناتج
                       top     font-size
فاضي من غير focus      16px    16px
Tab (focus)            6px     12px
كتبت وعملت Tab برا     6px     12px
مسحت الكلام وخرجت      16px    16px

عدد الـ scripts: 0
على 360: scrollWidth = clientWidth ، axe صفر
~~~

~~~view 240 240 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>floating label</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-700:oklch(51.1% .096 186.391);--color-gray-400:oklch(70.7% .022 261.325);--color-gray-600:oklch(44.6% .03 256.802);--spacing:.25rem;--container-sm:24rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-bold:700;--radius-lg:.5rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.absolute{position:absolute}.relative{position:relative}.start-3{inset-inline-start:calc(var(--spacing) * 3)}.top-4{top:calc(var(--spacing) * 4)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.inline-block{display:inline-block}.w-full{width:100%}.max-w-sm{max-width:var(--container-sm)}.rounded-lg{border-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-gray-400{border-color:var(--color-gray-400)}.p-8{padding:calc(var(--spacing) * 8)}.px-3{padding-inline:calc(var(--spacing) * 3)}.py-2{padding-block:calc(var(--spacing) * 2)}.pt-6{padding-top:calc(var(--spacing) * 6)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-gray-600{color:var(--color-gray-600)}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(:where(.peer):not(:placeholder-shown)~.peer-not-placeholder-shown\:top-1\.5){top:calc(var(--spacing) * 1.5)}:is(:where(.peer):not(:placeholder-shown)~.peer-not-placeholder-shown\:text-xs){font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}:is(:where(.peer):focus~.peer-focus\:top-1\.5){top:calc(var(--spacing) * 1.5)}:is(:where(.peer):focus~.peer-focus\:text-xs){font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}:is(:where(.peer):focus~.peer-focus\:text-teal-700){color:var(--color-teal-700)}.focus\:border-teal-700:focus{border-color:var(--color-teal-700)}.focus\:outline-2:focus{outline-style:var(--tw-outline-style);outline-width:2px}.focus\:outline-teal-700:focus{outline-color:var(--color-teal-700)}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
</style>
</head>
<body class="p-8">
<main class="max-w-sm">
  <h1 class="mb-6 text-2xl font-bold">تسجيل</h1>
  <div class="relative">
    <input id="email" type="email" placeholder=" "
           class="peer w-full rounded-lg border border-gray-400 px-3 pt-6 pb-2 focus:border-teal-700 focus:outline-2 focus:outline-teal-700">
    <label for="email"
           class="pointer-events-none absolute start-3 top-4 text-gray-600 transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-teal-700 peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-xs">الإيميل</label>
  </div>
  <a href="#next" class="mt-4 inline-block py-2">الخطوة الجاية</a>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[<span class="peer-invalid:visible invisible">خطأ</span><input class="peer" required>]] (الرسالة **قبل** الحقل). هتظهر؟ ليه؟`, done: R`مش هتظهر أبدًا: [[peer-*]] بيتحول لـ [[~]] في CSS، والـ [[~]] بيختار الإخوات اللي **بعد** العنصر بس. بعد ما نقلت الرسالة بعد الـ input اشتغلت.`, sol: R`~~~html test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>peer</title><link rel="stylesheet" href="out.css"></head>
<body class="p-8">
<main>
<div>
  <span id="before" class="peer-invalid:visible invisible">خطأ</span>
  <input class="peer border" required aria-label="قبل">
</div>
<div>
  <input class="peer border" required aria-label="بعد">
  <span id="after" class="peer-invalid:visible invisible">خطأ</span>
</div>
</main>
</body>
</html>
~~~

**الإجابة:** مش هتظهر أبدًا لو الرسالة قبل الحقل.

**ليه:** [[peer-invalid:visible]] بيتحول لـ selector فيه [[~]]، يعني «عنصر [[.peer]] غير صالح وبعده الأخ ده». و [[~]] في CSS بيمشي لقدام بس، مفيش طريقة يرجع بيها لأخ قبله.

الصفحة فيها الحالتين، والحقلين فاضيين و [[required]]، يعني الاتنين [[:invalid]] من الأول.

**وملحوظة:** الرسالة هنا بتبان من أول ما الصفحة تفتح لأن الحقل الفاضي invalid. في الشغل الحقيقي استخدم [[user-invalid:]] عشان تظهر بعد ما المستخدم يتعامل مع الحقل.

**الغلطة الشائعة:** تزوّد [[peer]] تاني أو تغيّر اسمه. المشكلة في الترتيب مش في الاسم. ولو لازم الرسالة تبان فوق الحقل، خليها بعده في الـ HTML وارفعها بـ [[order]] أو grid، أو استخدم [[:has()]] على الأب.

~~~text الناتج
الرسالة قبل الحقل:  visibility = hidden
الرسالة بعد الحقل:  visibility = visible
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>peer</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.invisible{visibility:hidden}.border{border-style:var(--tw-border-style);border-width:1px}.p-8{padding:calc(var(--spacing) * 8)}:is(:where(.peer):invalid~.peer-invalid\:visible){visibility:visible}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}
</style></head>
<body class="p-8">
<main>
<div>
  <span id="before" class="peer-invalid:visible invisible">خطأ</span>
  <input class="peer border" required aria-label="قبل">
</div>
<div>
  <input class="peer border" required aria-label="بعد">
  <span id="after" class="peer-invalid:visible invisible">خطأ</span>
</div>
</main>
</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** section عليه [[group/section]] وجواه كروت عليها [[group/card]]: لما تقف على الـ section الكروت كلها تفتح شوية، ولما تقف على كارت عنوانه هو بس يتلوّن، بـ [[group-hover/section:]] و [[group-hover/card:]].`, done: R`الحالتين شغالين مع بعض من غير تداخل، و grep على [[out.css]] بيلاقي [[.group\/card]] و [[.group\/section]] في الـ selectors.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مجموعات متداخلة</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="p-6">
<main>
  <h1 class="text-2xl font-bold">خدماتنا</h1>
  <section id="sec" class="group/section mt-4 grid gap-4 rounded-2xl bg-gray-100 p-4 sm:grid-cols-2">
    <article id="c1" class="group/card rounded-xl bg-white p-4 transition-transform group-hover/section:-translate-y-1">
      <h2 class="font-bold transition-colors group-hover/card:text-teal-700">التصميم</h2>
      <p>من الفكرة للشكل.</p>
    </article>
    <article id="c2" class="group/card rounded-xl bg-white p-4 transition-transform group-hover/section:-translate-y-1">
      <h2 class="font-bold transition-colors group-hover/card:text-teal-700">البرمجة</h2>
      <p>من الشكل للتشغيل.</p>
    </article>
  </section>
</main>
</body>
</html>
~~~

**ليه الأسماء:** لو الاتنين [[group]] من غير اسم، [[group-hover:]] هيتفعّل لما تقف على أي جد عليه group. فالكارت كله هيتلوّن مع الـ section. [[group/card]] و [[group/section]] بيدّوا كل مستوى اسم، و [[group-hover/card:]] بيبص على المستوى ده بس.

- [[group-hover/section:-translate-y-1]] على الكارت: لما الماوس يدخل الـ section، الكروت كلها تطلع 4px.
- [[group-hover/card:text-teal-700]] على العنوان: عنوان الكارت اللي تحت الماوس بس يتلوّن.

**الغلطة الشائعة:** تستخدم [[group]] واحد وتتوقع إن الأقرب هو اللي يتحسب. CSS مبيعرفش «الأقرب»، أي جد مطابق كفاية.

~~~text الناتج
الماوس برا:          translate none ، none       عناوين rgb(0, 0, 0)
على الـ section:     translate 0px -4px للاتنين   عناوين rgb(0, 0, 0)
على الكارت الأول:    translate 0px -4px للاتنين
                     عنوان الأول oklch(0.511 ...) ، التاني rgb(0, 0, 0)

grep: .group\/card و .group\/section موجودين
axe صفر ، مفيش scroll أفقي
~~~

~~~view 210 310 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مجموعات متداخلة</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-font-weight:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-700:oklch(51.1% .096 186.391);--color-gray-100:oklch(96.7% .003 264.542);--color-white:#fff;--spacing:.25rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-bold:700;--radius-xl:.75rem;--radius-2xl:1rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.mt-4{margin-top:calc(var(--spacing) * 4)}.grid{display:grid}.gap-4{gap:calc(var(--spacing) * 4)}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-xl{border-radius:var(--radius-xl)}.bg-gray-100{background-color:var(--color-gray-100)}.bg-white{background-color:var(--color-white)}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){:is(:where(.group\/card):hover .group-hover\/card\:text-teal-700){color:var(--color-teal-700)}:is(:where(.group\/section):hover .group-hover\/section\:-translate-y-1){--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}}@media (min-width:40rem){.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}
</style>
</head>
<body class="p-6">
<main>
  <h1 class="text-2xl font-bold">خدماتنا</h1>
  <section id="sec" class="group/section mt-4 grid gap-4 rounded-2xl bg-gray-100 p-4 sm:grid-cols-2">
    <article id="c1" class="group/card rounded-xl bg-white p-4 transition-transform group-hover/section:-translate-y-1">
      <h2 class="font-bold transition-colors group-hover/card:text-teal-700">التصميم</h2>
      <p>من الفكرة للشكل.</p>
    </article>
    <article id="c2" class="group/card rounded-xl bg-white p-4 transition-transform group-hover/section:-translate-y-1">
      <h2 class="font-bold transition-colors group-hover/card:text-teal-700">البرمجة</h2>
      <p>من الشكل للتشغيل.</p>
    </article>
  </section>
</main>
</body>
</html>
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اختيار باقة بـ radio cards: مرة بـ [[peer-checked:]] (الـ input قبل الكارت) ومرة بـ [[has-checked:]] على الـ label نفسه (الـ input جواه). أنهي واحدة بتشتغل لو الـ input في آخر الكارت؟`, done: R`[[has-checked:]] شغالة في أي مكان جوه الـ label لأنها [[:has(:checked)]]، و [[peer-checked:]] شغالة بس على اللي بعد الـ input. وكتبت إن [[:has()]] مدعومة في المتصفحات الحديثة كلها (Baseline 2023، من MDN).`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اختيار باقة</title>
<link rel="stylesheet" href="out.css">
</head>
<body class="p-6">
<main class="mx-auto grid max-w-md gap-6">
  <h1 class="text-2xl font-bold">اختار باقتك</h1>

  <!-- ١) peer-checked: الـ input قبل الكارت، والكارت أخوه -->
  <div>
    <input id="p1" class="peer sr-only" type="radio" name="a">
    <label for="p1" class="block rounded-xl border-2 border-gray-300 p-4 peer-checked:border-teal-700">peer: الـ input الأول</label>
  </div>

  <!-- ٢) peer-checked: الـ input في آخر الكارت، والكلام قبله -->
  <label class="block rounded-xl border-2 border-gray-300 p-4">
    <span id="p2t" class="peer-checked:text-teal-700">peer: الـ input الأخير</span>
    <input id="p2" class="peer" type="radio" name="a">
  </label>

  <!-- ٣) has-checked: الـ input في أي مكان جوه الـ label -->
  <label id="h1l" class="block rounded-xl border-2 border-gray-300 p-4 has-checked:border-teal-700">
    has: الـ input الأخير
    <input id="h1" type="radio" name="a">
  </label>
</main>
</body>
</html>
~~~

**الإجابة:** [[has-checked:]] بتشتغل والـ input في أي مكان، و [[peer-checked:]] لأ.

- [[peer-checked:]] بتتحول لـ [[~]]، فمحتاجة الـ input **قبل** العنصر، وكإخوات.
- [[has-checked:]] بتتحول لـ [[:has(:checked)]] على الـ label نفسه، فبتسأل «جوايا input متعلّم؟» من غير ما يهم مكانه.

وعشان كده [[has-checked:]] بتبسّط الـ HTML: مفيش [[sr-only]] ولا [[id]] ولا [[for]]، الـ input جوه الـ label خلاص.

و [[:has()]] من MDN: Baseline 2023، يعني في كل المتصفحات الحديثة. (دي معلومة من الوثائق، والتجربة هنا في Chrome بس.)

**الغلطة الشائعة:** تحط [[peer]] و [[peer-checked:]] والـ input في آخر الكارت، فالكود يبان سليم والشكل مبيتغيرش.

~~~text الناتج
                         لون الحد أو الكلام بعد الاختيار
peer والـ input الأول    اتغيّر للتيل oklch(0.511 ...)
peer والـ input الأخير   فضل rgb(0, 0, 0)  (مبيشتغلش)
has والـ input الأخير    اتغيّر للتيل oklch(0.511 ...)
axe صفر
~~~

~~~view 340 340 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اختيار باقة</title>
<style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-teal-700:oklch(51.1% .096 186.391);--color-gray-300:oklch(87.2% .01 258.338);--spacing:.25rem;--container-md:28rem;--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-bold:700;--radius-xl:.75rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.mx-auto{margin-inline:auto}.block{display:block}.grid{display:grid}.max-w-md{max-width:var(--container-md)}.gap-6{gap:calc(var(--spacing) * 6)}.rounded-xl{border-radius:var(--radius-xl)}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-gray-300{border-color:var(--color-gray-300)}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}:is(:where(.peer):checked~.peer-checked\:border-teal-700){border-color:var(--color-teal-700)}:is(:where(.peer):checked~.peer-checked\:text-teal-700){color:var(--color-teal-700)}.has-checked\:border-teal-700:has(:checked){border-color:var(--color-teal-700)}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}
</style>
</head>
<body class="p-6">
<main class="mx-auto grid max-w-md gap-6">
  <h1 class="text-2xl font-bold">اختار باقتك</h1>

  <!-- ١) peer-checked: الـ input قبل الكارت، والكارت أخوه -->
  <div>
    <input id="p1" class="peer sr-only" type="radio" name="a">
    <label for="p1" class="block rounded-xl border-2 border-gray-300 p-4 peer-checked:border-teal-700">peer: الـ input الأول</label>
  </div>

  <!-- ٢) peer-checked: الـ input في آخر الكارت، والكلام قبله -->
  <label class="block rounded-xl border-2 border-gray-300 p-4">
    <span id="p2t" class="peer-checked:text-teal-700">peer: الـ input الأخير</span>
    <input id="p2" class="peer" type="radio" name="a">
  </label>

  <!-- ٣) has-checked: الـ input في أي مكان جوه الـ label -->
  <label id="h1l" class="block rounded-xl border-2 border-gray-300 p-4 has-checked:border-teal-700">
    has: الـ input الأخير
    <input id="h1" type="radio" name="a">
  </label>
</main>
</body>
</html>
~~~` },
          ],
          deep: {
            why: R`حالات زي «لما تقف على الكارت السهم يتحرك» كانت محتاجة CSS منفصل بـ selector زي [[.card:hover .arrow]]، أو state في React. group و peer بيعملوها بكلاسات على العناصر نفسها.`,
            how: R`[[group]] مش بيعمل أي CSS لوحده، هو علامة. و [[group-hover:text-brand]] بيطلع selector معناه «لو فيه جد عليه group وعليه hover».

لو فيه groups جوه بعض (كارت جوه قايمة كلها hover)، سمّيهم: [[group/card]] على الأب و [[group-hover/card:]] على الابن.

[[peer]] بيستخدم الـ sibling combinator [[~]] في CSS، ودا بيشتغل على الإخوات اللي بعده بس. عشان كده لازم الـ peer ييجي الأول في الـ HTML، ومينفعش label قبل input يتغير حسب الـ input بـ peer (هنا [[:has()]] بيحل: [[has-[:user-invalid]:text-red-600]] على الأب، درس في المستوى التالت).

[[:invalid]] بتتطبق من أول ما الصفحة تفتح (الحقل الفاضي اللي عليه required يعتبر invalid). [[:user-invalid]] بتستنى لحد ما المستخدم يعدّل ويخرج أو يحاول يبعت، ودي اللي عايزها للرسايل (variant [[user-invalid:]] موجود من Tailwind v4.1).`,
            when: "كروت ولينكات كبيرة فيها أجزاء بتتفاعل. رسايل الـ validation وتنسيق الحقول، و checkbox و toggle مخصصين بالـ CSS بس.",
            mistakes: R`الـ peer بعد العنصر اللي عايزه يتغير فمش بيشتغل ومفيش error. groups جوه بعض من غير أسماء فالابن يتفاعل مع الجد الغلط. و [[peer-invalid:]] فالحقول كلها حمرا أول ما الصفحة تفتح.`
          },
          teach: R`## عنصر بيتغير بسبب حالة عنصر تاني

العادي إن [[hover:]] بيغيّر العنصر اللي الماوس فوقه بس. [[group]] و [[peer]] بيخلّوا عنصر يتغير بحالة **أبوه** أو **أخوه اللي قبله**. حطينا المثال في [[App.tsx]] بتاع مشروع Vite (Tailwind 4.3.3، والصفحة [[dir="rtl"]] وعرضها 800)، والسهم بدل [[ArrowLeft]] بتاع lucide حطينا component صغير بيرسم SVG سهم بنفس الـ className (lucide بيعمل نفس الحاجة). وجربنا بالماوس والكيبورد في Chrome.

---

## ١. الكارت: [[group]]

~~~text App.tsx
<a href="/courses/1" className="group block rounded-xl border p-5 hover:border-brand">
  <h3 className="font-bold group-hover:text-brand">كورس React</h3>
  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
</a>
~~~

- [[group]] على اللينك: مش بيطلّع أي CSS لوحده. هو علامة بتقول «أنا الأب اللي الأولاد هيسألوا عنه».
- [[block]] = [[display: block]]، عشان اللينك ياخد عرض السطر ويبقى كارت. [[border]] و [[p-5]] (20px padding) و [[rounded-xl]].
- [[hover:border-brand]]: الـ border نفسه يتلوّن لما الماوس على اللينك.
- [[group-hover:text-brand]]: العنوان يتلوّن لما الماوس على **الأب** اللي عليه group.
- [[size-4]] = عرض وارتفاع 16px. [[transition-transform]] = التحريك يحصل بنعومة. [[-translate-x-1]] = حرّك 4px ناحية الشمال (السالب على محور x).

القاعدة اللي طلعت:

~~~text من الـ CSS الناتج
@media (hover:hover){.group-hover\:text-brand:is(:where(.group):hover *){color:var(--color-brand)}}
~~~

[[:where(.group):hover *]] = «أي عنصر جوه حد عليه [[.group]] والماوس فوقه». والمسافة قبل [[*]] معناها «جوه، في أي عمق».

وقفنا بالماوس على الركن التحتاني للكارت، بعيد عن العنوان والسهم:

| | قبل | وقت الـ hover |
|---|---|---|
| لون العنوان | rgb(0, 0, 0) | oklch(0.55 0.2 265) |
| لون الـ border | rgb(0, 0, 0) | oklch(0.55 0.2 265) |
| [[translate]] السهم | none | -4px |
| مكان السهم (left) | 763 | 759 |

في الصفحة العربي السهم على الشمال، و 4px لناحية الشمال = لقدام.

## ٢. الإيميل: [[peer]]

~~~text App.tsx
<label className="grid gap-1">
  <span>الإيميل</span>
  <input type="email" required className="peer rounded border px-3 py-2" />
  <span className="invisible text-sm text-red-600 peer-user-invalid:visible">إيميل مش صحيح</span>
</label>
~~~

- [[<label>]] حوالين الحقل = الكلام اللي جواه اسم الحقل. و [[grid gap-1]] = فوق بعض بمسافة 4px.
- [[type="email"]] و [[required]]: المتصفح نفسه بيفحص إن فيه إيميل صالح.
- [[peer]] على الـ input: علامة زي group، بس للإخوات.
- [[invisible]] = [[visibility: hidden]]: مستخبية بس مكانها محجوز، فالصفحة متتنطش لما تظهر.
- [[peer-user-invalid:visible]] = تظهر لما الأخ اللي عليه peer يبقى [[:user-invalid]].

~~~text من الـ CSS الناتج
.peer-user-invalid\:visible:is(:where(.peer):user-invalid~*){visibility:visible}
~~~

[[~]] في CSS = «أخ جاي بعده». عشان كده الـ peer لازم ييجي قبل الرسالة في الـ HTML.

## ٣. التجربة: [[peer-invalid:]] ضد [[peer-user-invalid:]]

حطينا رسالتين تحت نفس الحقل، واحدة بكل variant، وقرينا [[visibility]] لكل واحدة:

| الخطوة | [[:invalid]] | [[:user-invalid]] | الرسالة بـ [[peer-user-invalid:]] | الرسالة بـ [[peer-invalid:]] |
|---|---|---|---|---|
| الصفحة لسه فاتحة | true | false | hidden | **visible** |
| بتكتب [[ahmed]] | true | false | hidden | visible |
| خرجت بـ Tab | true | true | **visible** | visible |
| كتبت [[ahmed@example.com]] وخرجت | false | false | hidden | hidden |

- [[:invalid]] شغالة من أول ما الصفحة تفتح: الحقل فاضي وعليه required، فالرسالة ظاهرة قبل ما المستخدم يعمل أي حاجة.
- [[:user-invalid]] بتستنى لحد ما المستخدم يعدّل ويخرج من الحقل.

## الخلاصة

| على المصدر | على اللي بيتغير | بيشتغل لما |
|---|---|---|
| [[group]] | [[group-hover:]] | الماوس على الأب (أو أي جد عليه group) |
| [[peer]] | [[peer-user-invalid:]] | الأخ اللي قبله غلط بعد ما المستخدم اتعامل معاه |

- الـ peer لازم ييجي **قبل** العنصر اللي بيتغير، ويكونوا إخوات.
- للرسايل استخدم [[user-invalid]] مش [[invalid]].`,
          lines: [
            R`الكارت كله لينك، و [[group]] بيعلّمه كأب.`,
            "العنوان يتلوّن لما الماوس ييجي على أي حتة في الكارت.",
            R`السهم (من lucide) يتحرك لقدام شوية. في صفحة عربي «لقدام» = شمال.`,
            R`قفلة الكارت اللي عليه [[group]]: أي ابن جواه يقدر يسأل عن حالته.`,
            "label حوالين الحقل والرسالة.",
            R`اسم الحقل «الإيميل»، وهو جوه الـ label فمش محتاج [[for]] ولا [[id]].`,
            R`[[peer]]: الإخوات اللي بعد الحقل ده يقدروا يسألوا عن حالته.`,
            "مخفية، وتظهر لما الحقل يبقى غلط بعد ما المستخدم يتعامل معاه.",
            R`قفلة الـ label: الحقل والرسالة إخوات جواه، والرسالة **بعد** الحقل، ودا شرط [[peer]].`
          ],
          sol: R`لما تقف على الكارت في أي حتة (مش على العنوان بس): العنوان بيتلوّن بلون الـ brand والسهم بيتحرك 4px (شمال في المثال). ده لأن الـ hover على الأب اللي عليه [[group]]، والأبناء بيسمعوا له.

الإيميل: الصفحة بتفتح والرسالة مستخبية. اكتب [[ahmed]]: وانت بتكتب الرسالة لسه مستخبية. اخرج من الحقل بـ Tab: «إيميل مش صحيح» ظهرت، لأن [[:user-invalid]] بيتحقق بس بعد ما المستخدم يتعامل مع الحقل ويخرج منه. مع [[peer-invalid:]]: الرسالة ظاهرة من أول ما الصفحة تفتح والحقل فاضي، لأن الحقل [[required]] وفاضي فهو [[:invalid]] من الأول.

لو الرسالة مش بتظهر خالص: اتأكد إن الـ span جاي بعد الـ input في الـ HTML وإنهم إخوات (نفس الأب)، لأن [[peer]] بيشتغل بـ [[~]] اللي بيشوف الإخوات اللي بعده بس.`
        },
{
          cmd: "مكتوب ومش بيتطبّق: اقرا out.css",
          title: "حالتين في Tailwind v4: hidden مش بيخفي، ومتغيّر من @theme مش موجود",
          pre: ["css/Tailwind v4", "css/@theme", { to: "css/cascade", why: "الطبقات بتتحسب قبل الـ specificity" }],
          learn: "تعرف في دقيقة: الـ CSS ناقص من الملف، ولا موجود وخسران، وتطلع كل قاعدة بتلمس العنصر ومعاها طبقتها بدالة صغيرة في الـ Console، وتصلّح كلاس مكتوب برا الطبقات، وتخلّي متغيّر يفضل في الناتج لما اسمه بيتبني في الكود.",
          out: "صفحة الزرار فيها بيختفي على الموبايل، والعنوان مقاسه 48px، وطريقة تشخيص بنفس الترتيب كل مرة.",
          desc: R`كتبت CSS سليم، والصفحة مش شايفاه. قبل ما تمسح الكاش أو تعيد السيرفر، اسأل سؤال واحد: **القاعدة موجودة في الملف اللي المتصفح نزّله؟**

لو مش موجودة، يبقى Tailwind مطلّعهاش. لو موجودة، يبقى فيه قاعدة تانية كسبتها. كل طريق ليه أدواته، وهنمشي في الاتنين على صفحة واحدة.`,
          example: R`npx @tailwindcss/cli -i in.css -o out.css
grep -n -- "--text-hero:" out.css
grep -nE "\.hidden|\.btn" out.css`,
          lines: [
            "ابني الـ CSS من جديد، عشان تكون بتقرا الناتج الحالي مش القديم.",
            R`دوّر على تعريف المتغيّر في الناتج. [[--]] الأولى بتقول لـ [[grep]]: خلاص الاختيارات خلصت، اللي جاي كلام أدوّر عليه. من غيرها هيفتكر [[--text-hero:]] اختيار.`,
            R`دوّر على القاعدتين اللي بيتخانقوا، ومعاهم رقم السطر. [[\.]] نقطة حقيقية، و [[|]] يعني «أو».`
          ],
          try: R`ابني الصفحة زي الشرح وافتحها على عرض 390. زرار «Start now» باين رغم إن عليه [[hidden]]. ومتصلّحش: الأول قول انت في أنهي طريق، الناقص ولا الخسران.`,
          teach: R`## المعمل

فولدر فاضي جديد:

~~~bash
npm init -y
npm i -D tailwindcss@4.3.3 @tailwindcss/cli@4.3.3
~~~

~~~css in.css
@import "tailwindcss";

@theme { --text-hero: 48px; }

.btn { display: inline-flex; padding: 8px 16px; background: #0f766e; color: white; }
~~~

~~~html index.html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Clay Corner</title>
<link rel="stylesheet" href="out.css">
<body class="p-4">
  <header class="flex gap-3">
    <strong>Clay Corner</strong>
    <a id="cta" class="btn hidden sm:inline-flex" href="#book">Start now</a>
  </header>
  <h1>Winter classes</h1>
  <script src="app.js"></script>
</body>
</html>
~~~

~~~js app.js
const size = "hero";                                  // in a real page: from settings or a prop
document.querySelector("h1").style.fontSize = $__btvar(--text-$__{size})$__bt;
~~~

وسيرفر صغير، عشان الـ Console يقدر يقرا ملف الـ CSS (من [[file://]] المتصفح بيمنع القراية):

~~~js serve.mjs
import http from "node:http";
import fs from "node:fs";
const types = { html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript" };
http.createServer((req, res) => {
  const name = req.url === "/" ? "index.html" : req.url.slice(1).split("?")[0];
  if (!["index.html", "out.css", "app.js"].includes(name)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[name.split(".").pop()], "cache-control": "no-store" });
  fs.createReadStream(name).pipe(res);
}).listen(3419, "127.0.0.1", () => console.log("http://127.0.0.1:3419"));
~~~

~~~bash
npx @tailwindcss/cli -i in.css -o out.css
node serve.mjs
~~~

افتح [[http://127.0.0.1:3419]]. [[Ctrl + C]] بيوقف السيرفر. اتجرّب على Tailwind 4.3.3 و Chrome على Windows.

## العرَض

| المفروض | اللي ظاهر |
|---|---|
| زرار «Start now» مخفي على الموبايل ([[hidden sm:inline-flex]]) | باين على 390 |
| العنوان مقاسه [[48px]] | [[16px]]، زي الكلام العادي |

ومهما غيّرت [[48px]] في [[@theme]] وعملت refresh، مفيش فرق.

---

## السؤال الأول: موجودة في الملف؟

~~~bash
curl -s http://127.0.0.1:3419/out.css | grep -nE "text-hero|\.hidden|\.btn"
~~~

~~~text
167:  .hidden {
182:.btn {
~~~

(في PowerShell: [[curl.exe -s http://127.0.0.1:3419/out.css | Select-String 'text-hero', '\.hidden', '\.btn']]. بيطلّع نفس السطرين من غير أرقام.)

اسأل السيرفر، مش الملف اللي على الجهاز: كده بتشوف اللي المتصفح بيشوفه.

- [[text-hero]] **مش موجود خالص.** ده الطريق الأول: Tailwind مطلّعهوش.
- [[.hidden]] **موجودة.** ده الطريق التاني: حد كسبها.

شكلهم من برا مشكلة واحدة، «الـ CSS مش شغال». بأمر واحد بقوا مشكلتين مختلفتين. ومسح الكاش مش هيحل ولا واحدة.

في مشروع Next اسم الملف متغيّر، فهاته من الصفحة الأول:

~~~bash Git Bash و Linux و Mac
CSS=$(curl -s http://127.0.0.1:3000/ | grep -oE '/_next/static/[^"]+\.css' | head -1)
curl -s "http://127.0.0.1:3000$CSS" | grep -c -- "--text-hero"
~~~

~~~powershell PowerShell
$u = "http://127.0.0.1:3000"
$css = [regex]::Match((curl.exe -s "$u/"), '/_next/static/[^"]+\.css').Value
((curl.exe -s "$u$css") -join "$__btn").Contains("--text-hero")
~~~

جربتهم على build من Next 16.5.3 فيه نفس المشكلة: الأول طلّع [[0]]، والتاني [[False]].

---

## الطريق الأول: ناقص من الملف

Tailwind v4 بيطلّع من [[@theme]] المتغيّرات **المستخدمة بس**. وهو مش بيشغّل كودك: بيقرا ملفاتك كنص ويدوّر على الأسماء. في [[app.js]] الاسم مبني من حتتين: [[--text-]] و [[hero]]. الاسم الكامل مش مكتوب في أي مكان، فاعتبره مش مستخدم.

والمتصفح لما يلاقي [[var(--text-hero)]] ومفيش متغيّر، بيسيب المقاس الموروث: [[16px]]. من غير error.

### جدول اللي بيفضل واللي بيختفي

بنيت كل حالة لوحدها ودوّرت في الناتج:

| المتغيّر | في الناتج؟ |
|---|---|
| في [[@theme]]، والاسم مبني في الكود | لأ |
| في [[@theme]]، والاسم مكتوب كامل في HTML: [[style="font-size: var(--text-hero)"]] | آه |
| في [[@theme]]، وكلاس [[text-hero]] مكتوب | آه |
| في [[@theme static]] | آه دايمًا |
| في [[:root]] عادي، ومحدش بيستخدمه | آه، حتى مع [[--minify]] |

الصف الأخير مهم: كلام «Tailwind بيشيل أي متغيّر مش مستخدم» مش صحيح. ده بيحصل لمتغيّرات [[@theme]] بس.

**الحل:** [[@theme static]]. معناها: طلّع المتغيّرات دي كلها، أنا هستخدمها بطريقتي.

> **⚠️ فخ وانت بتشخّص.** كتبت الاسم في تعليق جوه [[app.js]] للتجربة: [[// uses --text-hero]]. فالمتغيّر ظهر في الناتج والمشكلة «اتحلت»! Tailwind بيقرا التعليقات كمان.

> **⚠️ وفخ أغرب.** الناتج القديم بيأثر على الجديد. لو [[out.css]] القديم فيه [[var(--text-hero)]] وهو جوه الفولدر اللي Tailwind بيقراه، أول build بعده بيسيب المتغيّر، والتاني بيشيله. قبل ما تقارن حاجتين، امسح [[out.css]]، أو حط اسمه في [[.gitignore]] (Tailwind مش بيقرا الملفات اللي فيه). جربت الاتنين.

> **💡** والفخ ده وقعني وأنا بكتب الفحص الآلي للدرس: السكربت نفسه كان في نفس الفولدر وفيه الاسم كامل، فالمتغيّر ظهر. حتى سكربت التشخيص بتاعك Tailwind بيقراه.

---

## الطريق التاني: موجودة وخسرانة

محتاج تعرف كل القواعد اللي بتلمس العنصر، وكل واحدة في أنهي طبقة. DevTools › Elements › Styles بيوريهم بالترتيب، والخسران مشطوب. وعشان تطلعهم في جدول، الصق الدالة دي في الـ Console:

~~~js who.js
function who(el, prop) {
  const found = [];
  const walk = (rules, layer, parent) => {
    for (const r of rules) {
      if (r instanceof CSSImportRule) continue;
      if (r instanceof CSSMediaRule && !matchMedia(r.conditionText).matches) continue;
      if (r instanceof CSSSupportsRule && !CSS.supports(r.conditionText)) continue;
      const here = r instanceof CSSLayerBlockRule ? [layer, r.name].filter(Boolean).join(".") : layer;
      // CSSNestedDeclarations: the lines inside a @media that is written inside .btn { }
      const selector = r instanceof CSSStyleRule ? r.selectorText : r instanceof CSSNestedDeclarations ? parent : "";
      const value = selector && el.matches(selector) && r.style.getPropertyValue(prop);
      if (value) found.push({ layer: here || "(no layer)", selector, value: value + (r.style.getPropertyPriority(prop) && " !important") });
      if (r.cssRules) walk(r.cssRules, here, selector || parent);
    }
  };
  for (const sheet of document.styleSheets) walk(sheet.cssRules, "");
  const inline = el.style.getPropertyValue(prop);
  if (inline) found.push({ layer: "(style attribute)", selector: "", value: inline });
  console.table(found);
  return getComputedStyle(el).getPropertyValue(prop);
}
~~~

- [[document.styleSheets]] فيها كل ملفات الـ CSS اللي الصفحة محمّلاها.
- [[walk]] بتمشي على القواعد. وبتدخل جوه [[@layer]] و [[@media]]، لأن القواعد متداخلة.
- [[matchMedia]] بتستبعد القواعد بتاعة عرض تاني غير شاشتك.
- [[el.matches]] بتسأل: الـ selector ده بيمسك العنصر؟
- [[CSSNestedDeclarations]]: السطور اللي جوه [[@media]] مكتوبة **جوه** [[.btn { }]]. ملهاش selector خاص بيها، فبناخد بتاع الأب.
- الجدول بيجمع القواعد بترتيب الملف، ومبيقولش مين كسب. ده شغل الطبقات اللي تحت.

على عرض 390:

~~~js Console
who(document.querySelector("#cta"), "display")
~~~

| layer | selector | value |
|---|---|---|
| [[utilities]] | [[.hidden]] | [[none]] |
| [[(no layer)]] | [[.btn]] | [[inline-flex]] |

والدالة رجّعت القيمة النهائية [["flex"]] ([[inline-flex]] جوه أب [[flex]] بيتحوّل لـ [[flex]]).

**السبب باين:** [[.btn]] مكتوبة برا أي [[@layer]]. والقواعد اللي برا الطبقات بتكسب أي طبقة، من غير ما الـ specificity تتحسب. وكل كلاسات Tailwind جوه طبقة [[utilities]]. فـ [[hidden]] عمرها ما كانت هتكسب.

### الحل، والبدايل اللي جربتها

| الحل | 390 | 900 | رأيي |
|---|---|---|---|
| [[.btn]] جوه [[@layer components]] | [[none]] | [[flex]] | **ده اللي نختاره.** طبقة components أضعف من utilities |
| [[@utility btn { ... }]] | [[none]] | [[flex]] | ينفع. وبيخلّي [[md:btn]] تشتغل كمان |
| [[hidden!]] في الـ HTML | [[none]] | [[none]] | **بيكسر.** الزرار اختفى على الشاشة الكبيرة كمان |

التالت هو اللي الناس بتجربه الأول، وبيبان إنه نجح لأنك بتبص على الموبايل بس. جرّب العرضين دايمًا.

---

## الملف بعد التصليح

~~~css in.css
@import "tailwindcss";

@theme static { --text-hero: 48px; }

@layer components {
  .btn { display: inline-flex; padding: 8px 16px; background: #0f766e; color: white; }
}
~~~

ابني تاني، وشغّل [[who]] على الاتنين: الزرار [[none]] على 390 و [[flex]] على 900، والعنوان [[48px]].

## خلاصة

1. قبل أي كاش: [[curl]] على ملف الـ CSS و [[grep]] على الاسم.
2. ناقص؟ الاسم مش مكتوب كامل في ملفاتك. اكتبه كامل، أو [[@theme static]].
3. موجود؟ هات القواعد بطبقاتها. اللي برا الطبقات بيكسب.
4. أي CSS بتكتبه جنب Tailwind يبقى جوه [[@layer base]] أو [[@layer components]].`,
          deep: {
            why: "«الـ CSS مش بيتطبّق» وصف لمشكلتين ملهمش علاقة ببعض. من غير ما تفرّق بينهم، بتجرّب حلول عشوائية: refresh، ومسح كاش، وإعادة تشغيل، و !important.",
            how: R`Tailwind بيعمل حاجتين: بيقرا ملفات المشروع كنص ويجمع أسماء، وبعدين يولّد CSS للأسماء دي جوه طبقات بالترتيب [[theme]] ثم [[base]] ثم [[components]] ثم [[utilities]]. متغيّر [[@theme]] اللي محدش جاب سيرته مش بيتكتب. وبعد كده المتصفح بيحسب الـ cascade: القاعدة اللي برا الطبقات، ثم آخر طبقة، وبعدين الـ specificity. و [[!important]] بيقلب ترتيب الطبقات، عشان كده [[hidden!]] كسبت كل حاجة حتى [[sm:inline-flex]].`,
            when: "أي مرة تكتب قاعدة ومتشوفهاش: Tailwind، أو CSS Modules، أو مكتبة مكونات. السؤال الأول واحد.",
            mistakes: R`تعيد السيرفر وتمسح الكاش قبل ما تبص في الملف. وتكتب [[.btn]] عادي في [[globals.css]] وتستغرب بعد شهر إن [[p-2]] مش بتغيّر حاجة. وتبني اسم متغيّر أو كلاس من حتت. وتفتكر [[!important]] تصليح: بيكسب النهارده ويقفل عليك التعديل الجاي.`
          },
          sol: R`الاتنين مختلفين. [[.hidden]] موجودة في [[out.css]] سطر 167 وخسرانة قدام [[.btn]] اللي برا الطبقات (سطر 182). و [[--text-hero]] مش في الملف أصلًا، لأن اسمه مبني في [[app.js]].

لو قلت على الاتنين «كاش»، جرّب: افتح الصفحة في نافذة خاصة. نفس النتيجة، والسيرفر أصلًا بيبعت [[cache-control: no-store]].`,
          ref: [
            { t: "Tailwind CSS: Theme variables", url: "https://tailwindcss.com/docs/theme" },
            { t: "Tailwind CSS: Detecting classes in source files", url: "https://tailwindcss.com/docs/detecting-classes-in-source-files" },
            { t: "Tailwind CSS: Adding custom styles", url: "https://tailwindcss.com/docs/adding-custom-styles" },
            { t: "MDN: @layer", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer" }
          ],
          ci: [
            { os: ["ubuntu", "windows"], sh: "bash", run: R`npm init -y >/dev/null
npm i -D tailwindcss@4.3.3 @tailwindcss/cli@4.3.3 >/dev/null 2>&1
N=hero   # the script itself is in the scanned folder: never write the full name here
printf "@import 'tailwindcss';\n@theme { --text-$N: 48px; }\n@theme static { --text-kept: 20px; }\n:root { --plain: 7px; }\n" > in.css
echo 'const s = "hero"; const v = "--text-" + s;' > app.js
npx @tailwindcss/cli -i in.css -o out.css >/dev/null 2>&1
echo "hero $(grep -c -- "--text-$N:" out.css) kept $(grep -c -- '--text-kept:' out.css) plain $(grep -c -- '--plain:' out.css)"`, expect: ["hero 0 kept 1 plain 1"] }
          ],
          practice: [
            { lvl: 'سريع', t: R`**صنّف:** كل شكوى من دول، ناقص من الملف ولا موجود وخسران؟

1. [[<div className={$__btbg-$__{color}-500$__bt}>]] من غير خلفية.
2. [[h1 { color: black }]] في [[globals.css]]، و [[<h1 class="text-red-600">]] طالع أسود.
3. [[<a class="card p-8">]] و [[.card { padding: 1rem }]] برا الطبقات، والـ padding فضل [[16px]].
4. كلاس مكتوب في داتابيز وبيتحط في الصفحة وقت الطلب.`, done: "٤ إجابات، ولكل واحدة الأمر اللي يأكدها.", sol: R`1. **ناقص.** الاسم مبني من حتت. [[grep "bg-red-500" out.css]] هيطلع فاضي.
2. **خسران.** [[.text-red-600]] في الملف، بس [[h1]] برا الطبقات فكسبت، رغم إنها selector أضعف. الحل [[@layer base { h1 { ... } }]].
3. **خسران.** نفس حكاية [[.btn]].
4. **ناقص.** Tailwind بيقرا ملفات المشروع وقت الـ build، والداتابيز مش فيهم. اكتب الأسماء المسموحة بـ [[@source inline("...")]]، أو خزّن في الداتابيز قيمة زي [["red"]] وحوّلها لكلاس كامل من object في الكود.` },
            { lvl: 'تطبيق', t: R`**حل تاني:** سيب [[@theme]] من غير [[static]]، وخلّي [[--text-hero]] يظهر في الناتج بـ [[@source inline]]. قارن اللي زاد في [[out.css]] باللي [[static]] بيزوّده.`, done: "المتغيّر في الناتج، وعارف إيه السطرين الزيادة.", sol: R`~~~css in.css
@import "tailwindcss";
@source inline("text-hero");
@theme { --text-hero: 48px; }
~~~

امسح [[out.css]] وابني، و [[grep -n "text-hero" out.css]]:

~~~text
13:    --text-hero: 48px;
180:  .text-hero {
181:    font-size: var(--text-hero);
~~~

(رقم السطر ممكن يختلف عندك.) [[@source inline("text-hero")]] معناها «اعتبر الكلاس ده مكتوب في ملفاتي»، فطلّع المتغيّر **والكلاس**.

| | بيطلّع | ينفع لما |
|---|---|---|
| [[@theme static]] | كل متغيّرات البلوك | بتستخدمهم بـ [[var()]] من JS |
| [[@source inline]] | الكلاسات اللي سمّيتها ومتغيّراتها | بتبني اسم **كلاس** مش متغيّر |` },
            { lvl: 'تطبيق', t: R`**من غير متغيّرات خالص:** أعد كتابة [[app.js]] بحيث [[@theme]] العادي يكفي، ومتستخدمش [[static]] ولا [[@source]]. الشرط: المقاس لسه بييجي من متغيّر [[size]].`, done: "المتغيّر في الناتج، والعنوان 48px.", sol: R`اكتب الأسماء كاملة في object، واختار منه:

~~~js app.js
const sizes = { hero: "var(--text-hero)" };           // whole names: Tailwind can read them
const size = "hero";
document.querySelector("h1").style.fontSize = sizes[size];
~~~

ابني: [[--text-hero: 48px]] ظهر في الناتج، والعنوان [[48px]].

Tailwind قرا النص [[var(--text-hero)]] كامل، فعرف إنه مستخدم. والـ object بيديك حاجة زيادة: [[sizes["heroo"]]] بترجّع [[undefined]]، فغلطة الإملاء سهلة تتمسك. مع الاسم المبني كانت هتبقى متغيّر مش موجود ومن غير error.` },
            { lvl: 'تحدي', t: R`**زميلك فتح PR:** «صلّحت زرار الموبايل»، والتعديل كله [[hidden]] بقت [[hidden!]]. اكتب له ريفيو: إيه اللي اتكسر، وإزاي يشوفه بنفسه، والتعديل الصح. وبعدين اكتب فحص صغير يمنع رجوع المشكلة.`, done: "ريفيو فيه دليل من عرضين، وفحص بيقع على الكود القديم.", sol: R`**الريفيو:**

> على 390 الزرار اختفى، تمام. بس على 900 اختفى كمان، والمفروض يبان ([[sm:inline-flex]]). شغّل [[who(document.querySelector("#cta"), "display")]] على العرضين: [[.hidden\!]] بـ important فكسبت [[.sm\:inline-flex]] كمان.
> السبب الأصلي إن [[.btn]] برا الطبقات. لو اتنقلت لـ [[@layer components]]، [[hidden]] العادية هتشتغل، ومعاها أي utility تانية على أي زرار.

**الفحص:** مشكلتنا قاعدة كلاس في [[in.css]] برا أي [[@layer]]. فالسكربت بيعدّ الأقواس، ويشتكي من أي [[.class {]] في المستوى صفر:

~~~js layers.mjs
// node layers.mjs <file.css>...   fails if a class rule sits outside every @layer
import fs from "node:fs";
let bad = 0;
for (const file of process.argv.slice(2)) {
  let depth = 0;
  fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((line, i) => {
    if (depth === 0 && /^\s*\.[\w-]+.*\{/.test(line)) { bad++; console.log($__bt$__{file}:$__{i + 1}: $__{line.trim().slice(0, 50)}$__bt); }
    depth += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
  });
}
console.log(bad ? $__bt$__{bad} class rule(s) outside @layer$__bt : "ok");
process.exitCode = bad ? 1 : 0;
~~~

~~~text
$ node layers.mjs old.css
old.css:5: .btn { display: inline-flex; padding: 8px 16px; ba
1 class rule(s) outside @layer
$ node layers.mjs new.css
ok
~~~

**حدوده:** بيبص على أول السطر، فمش بيمسك [[a.btn {]] ولا selector مكتوب على كذا سطر. كفاية لملف [[globals.css]] صغير. لو الـ CSS كبير، استخدم أداة بتفهم CSS زي stylelint.` }
          ]
        }]
    }
]);
