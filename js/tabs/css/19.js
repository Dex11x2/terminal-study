// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الصور والفيديو و SVG",
      pre: [
        { to: "css/img", why: R`width و height و alt و srcset اللي الوحدة دي بتكمّل عليهم` },
        { to: "css/media queries", why: R`picture بيختار الصورة بـ media` },
      ],
      l: 1,
      n: "صورة بتملا مكانها من غير ما تتمط، وصيغ حديثة بـ fallback، وفيديو و YouTube و SVG بيتصرفوا صح",
      projects: [
        { lvl: "صغير",
          dir: "city-gallery",
          t: R`معرض صور مدينة متخيلة`,
          site: 1,
          pic: "city-gallery",
          what: R`«أرشيف النخيل» بيعرض أفلامه زي ورقة المصوّر: شرايط سودا وعليها اللقطات (متخيل). الصفحة جاهزة، بس كل صورة طالعة بمقاسها ونسبتها. عليك [[css/gallery.css]] وتلات حاجات في [[index.html]]:
• الشرايط: شبكة [[auto-fit]]، أربع لقطات في الصف على الكمبيوتر ولقطة على الموبايل، من غير media query.
• كل اللقطات نسبة 4:3 بالظبط، من غير ما صورة تتمط.
• [[width]] و [[height]] الحقيقيين على كل صورة. هتلاقيهم في أول سطر في ملف الـ svg.
• آخر ٤ صور [[loading="lazy"]].
• المنارة صورة بالطول ونورها فوق: خلّيه يفضل باين بعد القص.
من درس [[object-fit]].`,
          tree: R`city-gallery/ | فولدر الموقع
  index.html | الصفحة. جاهزة، وانت بتزوّد attributes الصور بس
  css/ | ملفات الشكل
    theme.css | الورقة والحروف وشكل الشريط الأسود. جاهز ومتلمسهوش
    gallery.css | شبكة اللقطات ومقاس الصورة. انت اللي بتعمله | لوحده عشان تاخده على أي معرض تاني
  images/ | الاتناشر لقطة واللوجو | أساميهم بأرقام: الترتيب في الفولدر هو ترتيب الفيلم
    01-corniche.svg | عريضة 1200×800
    02-clock.svg | طويلة 800×1200
    … | والباقي بنفس الطريقة لحد 12-park.svg
    logo.svg | لوجو الأرشيف
    pick.svg | الدايرة الحمرا اللي على اللقطة المختارة`,
          ready: R`الفولدر فيه الصفحة والاتناشر رسمة، وناقصه [[css/gallery.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أرشيف النخيل: المدينة في ١٢ لقطة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/gallery.css">
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="40" height="40">أرشيف النخيل</p>
  <p class="roll">فيلم ٠٧ <span>أسبوع المشي في المدينة</span></p>
</header>

<main>
  <div class="intro">
    <h1>المدينة في ١٢ لقطة</h1>
    <p>فيلم كامل اتصوّر في أسبوع واحد: ٣ لقطات بالطول، وتنين مربعين، والباقي بالعرض. الدايرة الحمرا على اللقطة اللي هتتطبع كبيرة.</p>
  </div>

  <ul class="gallery">
    <li><figure class="shot"><img src="images/01-corniche.svg" alt="عمارات منوّرة بالليل، واتنين ماشيين على الرصيف"><figcaption>الكورنيش</figcaption></figure></li>
    <li><figure class="shot"><img src="images/02-clock.svg" alt="برج حجر طويل سقفه أحمر، والساعة أربعة"><figcaption>برج الساعة</figcaption></figure></li>
    <li><figure class="shot"><img src="images/03-bridge.svg" alt="كوبري معلّق بعمودين حمر، وتحته مركبين شراع"><figcaption>الكوبري الجديد</figcaption></figure></li>
    <li><figure class="shot"><img src="images/04-station.svg" alt="مبنى محطة أحمر، وقدامه ترام أخضر"><figcaption>ميدان المحطة</figcaption></figure></li>
    <li><figure class="shot"><img src="images/05-fish.svg" alt="تلات فرشات سمك تحت تندات مخططة"><figcaption>سوق السمك</figcaption></figure></li>
    <li><figure class="shot"><img src="images/06-flats.svg" alt="تلات عمارات ملونة على الرملة، وقدامهم شمسية"><figcaption>عمارات الشط</figcaption></figure></li>
    <li><figure class="shot"><img src="images/07-harbour.svg" alt="مركب بضاعة محمّلة حاويات، وجنبها ونش"><figcaption>الميناء</figcaption></figure></li>
    <li><figure class="shot"><img src="images/08-mosque.svg" alt="قبة خضرا بين مدنتين وقت المغرب"><figcaption>الجامع الكبير</figcaption></figure></li>
    <li><figure class="shot"><img src="images/09-art.svg" alt="شمس كبيرة بتضحك مرسومة على حيطة طوب"><figcaption>شارع الفن</figcaption></figure></li>
    <li class="pick"><figure class="shot shot--top"><img src="images/10-lighthouse.svg" alt="منارة بيضا في أحمر، ونورها على الناحيتين"><figcaption>المنارة</figcaption></figure></li>
    <li><figure class="shot"><img src="images/11-river.svg" alt="فلوكة في النهر، والقمر طالع ورا النخل"><figcaption>النهر</figcaption></figure></li>
    <li><figure class="shot"><img src="images/12-park.svg" alt="سكة ماشية بين الشجر، وطيارة ورق حمرا"><figcaption>حديقة الحي</figcaption></figure></li>
  </ul>

  <section class="print" aria-labelledby="print">
    <h2 id="print">اطلبها مطبوعة</h2>
    <p>ورق مطفي ٢٦٠ جرام، وعليه رقم اللقطة وتوقيع المصوّر.</p>
    <dl>
      <div><dt>كارت</dt><dd>١٠ × ١٥ سم</dd><dd>٤٥ ج</dd></div>
      <div><dt>برواز مكتب</dt><dd>٢٠ × ٣٠ سم</dd><dd>١٨٠ ج</dd></div>
      <div><dt>حيطة</dt><dd>٥٠ × ٧٥ سم</dd><dd>٦٥٠ ج</dd></div>
    </dl>
  </section>
</main>

<footer class="end">
  <p>تصوير ورسم: أرشيف النخيل. المدينة متخيلة، والمشي حقيقي.</p>
</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* أرشيف النخيل: الفيلم على ترابيزة منوّرة. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --light: #eef1f0; --film: #17130f; --amber: #f5a524; --ink: #1b1d1e; --red: #b3200f; }
body {
  margin: 0; color: var(--ink);
  background: var(--light) linear-gradient(#d3d9d7 1px, transparent 1px) 0 0 / 100% 32px;
  font: 1.0625rem/1.75 "Segoe UI", Tahoma, system-ui, sans-serif;
}
h1, h2, p, ul, dl, dd, figure { margin: 0; }
ul { padding: 0; }
img { max-width: 100%; }
main, .top, .end { width: min(80rem, 100% - 2rem); margin-inline: auto; }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem 1.5rem; padding-block: 1.25rem; }
.logo { display: flex; align-items: center; gap: 0.7rem; font-size: 1.35rem; font-weight: 800; }
.roll { padding: 0.2rem 0.9rem; background: var(--amber); font-weight: 800; }
.roll span { font-weight: 400; }

.intro { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(22rem, 100%), 1fr)); gap: 0.5rem 3rem; align-items: end; padding-block: 1.5rem 2rem; }
h1 { font-size: clamp(2.3rem, 1.4rem + 3.6vw, 3.9rem); font-weight: 900; line-height: 1.15; }
h2 { font-size: 1.7rem; font-weight: 900; }

/* اللقطة: شريط أسود فيه خروم فوق وتحت، ورقمها بالبرتقالي */
.gallery { counter-reset: shot; list-style: none; }
.gallery li { position: relative; counter-increment: shot; background: var(--film); }
.shot::before, .shot::after {
  content: ""; display: block; height: 1.6rem;
  background: radial-gradient(circle, transparent 0, transparent 100%), repeating-linear-gradient(90deg, transparent 0 0.6rem, var(--light) 0.6rem 1.4rem, transparent 1.4rem 2rem) center / 100% 0.7rem no-repeat;
}
.shot figcaption { display: flex; justify-content: space-between; gap: 1rem; padding: 0.3rem 0.8rem 0; color: var(--amber); font-size: 0.95rem; font-weight: 700; }
.shot figcaption::after { content: counter(shot) "A"; font-family: Consolas, monospace; direction: ltr; }
.pick::after { content: ""; position: absolute; inset: 0; background: url("../images/pick.svg") center / 96% 100% no-repeat; pointer-events: none; }

.print { display: grid; gap: 0.5rem; margin-block: 3.5rem; padding: 1.75rem clamp(1rem, 4vw, 2.5rem); background: #fff; border-block-start: 10px solid var(--red); }
.print dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); gap: 0 2rem; }
.print dl div { display: flex; gap: 1rem; padding-block: 0.8rem; border-block-start: 2px dashed #b9c1be; }
.print dt { font-weight: 800; }
.print dd:last-child { margin-inline-start: auto; color: var(--red); font-weight: 800; }
.end { padding-block: 1.5rem; border-block-start: 2px solid var(--ink); }
~~~

~~~svg images/01-corniche.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#10163a"/><stop offset="0.5" stop-color="#2b2f6b"/><stop offset="1" stop-color="#70508a"/></linearGradient><rect x="0" y="0" width="1200" height="800" fill="url(#s)"/>
<path d="M649.9 65.1h.1M960.8 243.7h.1M442 77.2h.1M500.8 205.8h.1M600.6 80.4h.1M673.8 287h.1M859.5 72.8h.1M514.8 60.6h.1M479.3 207.1h.1M716.1 178.1h.1M273.6 243.4h.1M154.9 271.7h.1M1081.6 4.3h.1M1191.7 265.3h.1M419.4 183.8h.1M562.5 198.8h.1M12.2 179.5h.1M330.6 118.6h.1M167.9 94.8h.1M729.1 125.1h.1M362.8 280.9h.1M882.1 78.3h.1M634.6 23.2h.1M829 28.8h.1M909.3 104.2h.1M1080.3 28.7h.1M328.3 130.9h.1M176.9 89.1h.1M809 35.9h.1M1006 121.8h.1M75.1 235.9h.1M462.1 59.8h.1M142.5 108.9h.1M886.9 249.4h.1M406.4 260.9h.1M875.7 191.5h.1M1008.4 136.6h.1M445.9 224.7h.1M1135.8 129.3h.1M1182 81.9h.1" stroke="#fff" stroke-width="4.6" stroke-linecap="round" opacity=".8"/>
<circle cx="960" cy="150" r="56" fill="#ffeec2"/>
<rect x="40" y="220" width="130" height="300" fill="#1a1d45"/>
<path d="M59.5 245.4h13v19.6h-13zM85.5 245.4h13v19.6h-13zM111.5 245.4h13v19.6h-13zM137.5 245.4h13v19.6h-13zM59.5 284.5h13v19.6h-13zM111.5 284.5h13v19.6h-13zM59.5 323.7h13v19.6h-13zM85.5 323.7h13v19.6h-13zM111.5 323.7h13v19.6h-13zM59.5 362.8h13v19.6h-13zM85.5 362.8h13v19.6h-13zM137.5 362.8h13v19.6h-13zM59.5 402h13v19.6h-13zM85.5 402h13v19.6h-13zM137.5 402h13v19.6h-13zM59.5 441.1h13v19.6h-13zM85.5 441.1h13v19.6h-13zM111.5 441.1h13v19.6h-13zM59.5 480.2h13v19.6h-13zM111.5 480.2h13v19.6h-13zM137.5 480.2h13v19.6h-13z" fill="#ffd46b"/>
<rect x="190" y="300" width="110" height="220" fill="#24285a"/>
<path d="M190 300l55-44 55 44z" fill="#24285a"/>
<path d="M206.5 323.1h11v19.8h-11zM228.5 323.1h11v19.8h-11zM250.5 323.1h11v19.8h-11zM206.5 362.7h11v19.8h-11zM228.5 362.7h11v19.8h-11zM272.5 362.7h11v19.8h-11zM206.5 402.3h11v19.8h-11zM250.5 402.3h11v19.8h-11zM272.5 402.3h11v19.8h-11zM206.5 441.9h11v19.8h-11zM272.5 441.9h11v19.8h-11zM206.5 481.5h11v19.8h-11zM228.5 481.5h11v19.8h-11zM250.5 481.5h11v19.8h-11z" fill="#ffd46b"/>
<rect x="320" y="130" width="150" height="390" fill="#161940"/>
<rect x="365" y="77.5" width="60" height="54" fill="#161940"/><path d="M395 77.5v-52.5" fill="none" stroke="#161940" stroke-width="7.5" stroke-linecap="round" />
<path d="M341 158h12v20h-12zM365 158h12v20h-12zM437 158h12v20h-12zM341 198h12v20h-12zM365 198h12v20h-12zM389 198h12v20h-12zM413 198h12v20h-12zM437 198h12v20h-12zM341 238h12v20h-12zM413 238h12v20h-12zM437 238h12v20h-12zM341 278h12v20h-12zM365 278h12v20h-12zM389 278h12v20h-12zM413 278h12v20h-12zM437 278h12v20h-12zM341 318h12v20h-12zM389 318h12v20h-12zM341 358h12v20h-12zM413 358h12v20h-12zM437 358h12v20h-12zM341 398h12v20h-12zM365 398h12v20h-12zM389 398h12v20h-12zM413 398h12v20h-12zM437 398h12v20h-12zM341 438h12v20h-12zM365 438h12v20h-12zM389 438h12v20h-12zM413 438h12v20h-12zM437 438h12v20h-12zM341 478h12v20h-12zM413 478h12v20h-12zM437 478h12v20h-12z" fill="#ffd46b"/>
<rect x="490" y="260" width="120" height="260" fill="#262a5e"/>
<path d="M490 261a60 50 0 0 1 120 0z" fill="#262a5e"/>
<path d="M508 284.2h12v19.7h-12zM556 284.2h12v19.7h-12zM580 284.2h12v19.7h-12zM508 323.6h12v19.7h-12zM532 323.6h12v19.7h-12zM556 323.6h12v19.7h-12zM508 362.9h12v19.7h-12zM532 362.9h12v19.7h-12zM580 362.9h12v19.7h-12zM508 402.2h12v19.7h-12zM532 402.2h12v19.7h-12zM580 402.2h12v19.7h-12zM508 441.6h12v19.7h-12zM556 441.6h12v19.7h-12zM580 441.6h12v19.7h-12zM532 480.9h12v19.7h-12z" fill="#ffd46b"/>
<rect x="630" y="190" width="140" height="330" fill="#1a1d45"/>
<path d="M649.6 216.2h11.2v18.9h-11.2zM672 216.2h11.2v18.9h-11.2zM716.8 216.2h11.2v18.9h-11.2zM649.6 254h11.2v18.9h-11.2zM672 254h11.2v18.9h-11.2zM694.4 254h11.2v18.9h-11.2zM716.8 254h11.2v18.9h-11.2zM739.2 254h11.2v18.9h-11.2zM649.6 291.7h11.2v18.9h-11.2zM672 291.7h11.2v18.9h-11.2zM694.4 291.7h11.2v18.9h-11.2zM716.8 291.7h11.2v18.9h-11.2zM739.2 291.7h11.2v18.9h-11.2zM672 329.5h11.2v18.9h-11.2zM694.4 329.5h11.2v18.9h-11.2zM716.8 329.5h11.2v18.9h-11.2zM739.2 329.5h11.2v18.9h-11.2zM649.6 367.2h11.2v18.9h-11.2zM672 367.2h11.2v18.9h-11.2zM694.4 367.2h11.2v18.9h-11.2zM739.2 367.2h11.2v18.9h-11.2zM672 405h11.2v18.9h-11.2zM694.4 405h11.2v18.9h-11.2zM649.6 442.7h11.2v18.9h-11.2zM672 442.7h11.2v18.9h-11.2zM739.2 442.7h11.2v18.9h-11.2zM694.4 480.5h11.2v18.9h-11.2zM716.8 480.5h11.2v18.9h-11.2zM739.2 480.5h11.2v18.9h-11.2z" fill="#ffd46b"/>
<rect x="790" y="320" width="110" height="200" fill="#24285a"/>
<path d="M790 320l55-44 55 44z" fill="#24285a"/>
<path d="M806.5 342.1h11v17.8h-11zM850.5 342.1h11v17.8h-11zM806.5 377.7h11v17.8h-11zM828.5 377.7h11v17.8h-11zM850.5 377.7h11v17.8h-11zM872.5 377.7h11v17.8h-11zM806.5 413.3h11v17.8h-11zM828.5 413.3h11v17.8h-11zM850.5 413.3h11v17.8h-11zM872.5 413.3h11v17.8h-11zM806.5 448.9h11v17.8h-11zM828.5 448.9h11v17.8h-11zM872.5 448.9h11v17.8h-11zM806.5 484.5h11v17.8h-11zM828.5 484.5h11v17.8h-11zM850.5 484.5h11v17.8h-11zM872.5 484.5h11v17.8h-11z" fill="#ffd46b"/>
<rect x="920" y="240" width="150" height="280" fill="#161940"/>
<rect x="965" y="187.5" width="60" height="54" fill="#161940"/><path d="M995 187.5v-52.5" fill="none" stroke="#161940" stroke-width="7.5" stroke-linecap="round" />
<path d="M941 266.9h12v17.9h-12zM965 266.9h12v17.9h-12zM989 266.9h12v17.9h-12zM1037 266.9h12v17.9h-12zM941 302.6h12v17.9h-12zM1013 302.6h12v17.9h-12zM941 338.4h12v17.9h-12zM965 338.4h12v17.9h-12zM1013 338.4h12v17.9h-12zM1037 338.4h12v17.9h-12zM941 374.1h12v17.9h-12zM965 374.1h12v17.9h-12zM989 374.1h12v17.9h-12zM965 409.8h12v17.9h-12zM989 409.8h12v17.9h-12zM1013 409.8h12v17.9h-12zM1037 409.8h12v17.9h-12zM965 445.5h12v17.9h-12zM1013 445.5h12v17.9h-12zM1037 445.5h12v17.9h-12z" fill="#ffd46b"/>
<rect x="1090" y="300" width="110" height="220" fill="#262a5e"/>
<path d="M1106.5 323.1h11v19.8h-11zM1150.5 323.1h11v19.8h-11zM1172.5 323.1h11v19.8h-11zM1106.5 362.7h11v19.8h-11zM1128.5 362.7h11v19.8h-11zM1150.5 362.7h11v19.8h-11zM1172.5 362.7h11v19.8h-11zM1150.5 402.3h11v19.8h-11zM1106.5 441.9h11v19.8h-11zM1128.5 441.9h11v19.8h-11zM1150.5 441.9h11v19.8h-11zM1106.5 481.5h11v19.8h-11zM1128.5 481.5h11v19.8h-11zM1150.5 481.5h11v19.8h-11zM1172.5 481.5h11v19.8h-11z" fill="#ffd46b"/>
<rect x="0" y="520" width="1200" height="280" fill="#1b2456"/>
<path d="M379.2 582.5h86.2M464.2 591.3h88.8M95.1 662.4h86.9M999.4 560h46M945.5 583.9h55.4M546.6 655.7h99.5M563 620.9h76.5M103 616.7h38.5M180.9 572.2h114.2M846.6 614h82.2M293.1 601.6h43.7M246.9 598.5h113.8M700.7 677.9h84.8M1050.5 589.7h70.1M901 584h81.1M806.5 608.4h59.8M94.4 587.7h78.2M236.4 651.3h110M909.5 571.5h88M482.8 625.3h38.6M942.7 677h92.5M1070.7 625.9h84" stroke="#ffd46b" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
<rect x="0" y="690" width="1200" height="110" fill="#3a3350"/>
<rect x="0" y="690" width="1200" height="12" fill="#5d5375"/>
<g transform="translate(120 740) scale(1.1)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#2a2f45"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#2a2f45"/></g>
<g transform="translate(420 740) scale(1.1)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#2a2f45"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#2a2f45"/></g>
<g transform="translate(720 740) scale(1.1)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#2a2f45"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#2a2f45"/></g>
<g transform="translate(1020 740) scale(1.1)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#2a2f45"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#2a2f45"/></g>
<g transform="translate(560 790) scale(1.1)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d1603d"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(606 790) scale(1.02)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#3f8f8a"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(260 760) scale(1.2)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3b2738"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#1b3049"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#23405a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(900 765) scale(1)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3b2738"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#1b3049"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#23405a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
</svg>
~~~

~~~svg images/02-clock.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#7fc4d8"/><stop offset="1" stop-color="#d9eef0"/></linearGradient><rect x="0" y="0" width="800" height="1200" fill="url(#s)"/>
<path d="M80 260q60-50 120 0 60-30 100 20H40q0-20 40-20zM560 170q50-44 110 0 50-20 80 20H520q0-20 40-20z" fill="#fff" opacity="0.85"/>
<rect x="0" y="930" width="240" height="270" fill="#d9a86c"/>
<path d="M32.5 965h25v30h-25zM82.5 965h25v30h-25zM132.5 965h25v30h-25zM182.5 965h25v30h-25zM32.5 1025h25v30h-25zM82.5 1025h25v30h-25zM132.5 1025h25v30h-25zM182.5 1025h25v30h-25zM32.5 1085h25v30h-25zM82.5 1085h25v30h-25zM132.5 1085h25v30h-25zM182.5 1085h25v30h-25z" fill="#8a5a34"/>
<rect x="560" y="890" width="240" height="310" fill="#cf8f63"/>
<path d="M592.5 923.8h25v27.5h-25zM642.5 923.8h25v27.5h-25zM692.5 923.8h25v27.5h-25zM742.5 923.8h25v27.5h-25zM592.5 978.8h25v27.5h-25zM642.5 978.8h25v27.5h-25zM692.5 978.8h25v27.5h-25zM742.5 978.8h25v27.5h-25zM592.5 1033.8h25v27.5h-25zM642.5 1033.8h25v27.5h-25zM692.5 1033.8h25v27.5h-25zM742.5 1033.8h25v27.5h-25zM592.5 1088.8h25v27.5h-25zM642.5 1088.8h25v27.5h-25zM692.5 1088.8h25v27.5h-25zM742.5 1088.8h25v27.5h-25z" fill="#7d4326"/>
<rect x="290" y="330" width="220" height="870" fill="#e8c793"/>
<rect x="290" y="330" width="34" height="870" fill="#d6ae74"/>
<path d="M270 330h260v26H270zM270 640h260v22H270zM270 1000h260v24H270z" fill="#b9824a"/>
<path d="M290 330l110-170 110 170z" fill="#b5472f"/>
<path d="M400 160V96" fill="none" stroke="#7a2e1d" stroke-width="10" stroke-linecap="round" />
<circle cx="400" cy="92" r="14" fill="#f2c14e"/>
<circle cx="400" cy="490" r="92" fill="#b9824a"/>
<circle cx="400" cy="490" r="78" fill="#fffaf0"/>
<path d="M400 490V432M400 490l40 24" fill="none" stroke="#3a2417" stroke-width="10" stroke-linecap="round" />
<path d="M396 418h8v14h-8zM396 548h8v14h-8zM328 486h14v8h-14zM458 486h14v8h-14z" fill="#3a2417"/>
<path d="M351 960v-168a49 49 0 0 1 98 0v168z" fill="#7d4326"/>
<path d="M361.5 1200v-114a38.5 38.5 0 0 1 77 0v114z" fill="#5b2f1a"/>
<path d="M0 1150h800v50H0z" fill="#9aa07e"/>
<g transform="translate(130 1170) scale(1.2)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(690 1180) scale(1.05)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(560 1185) scale(0.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#e4572e"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg images/03-bridge.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#4fa3c7"/><stop offset="1" stop-color="#cfe9ea"/></linearGradient><rect x="0" y="0" width="1200" height="675" fill="url(#s)"/>
<circle cx="180" cy="130" r="48" fill="#fff6d6"/>
<rect x="20" y="230" width="90" height="170" fill="#8fb3bd"/>
<path d="M35 250.3h12v19h-12zM59 250.3h12v19h-12zM59 288.3h12v19h-12zM83 288.3h12v19h-12zM35 326.3h12v19h-12zM59 326.3h12v19h-12zM83 326.3h12v19h-12zM35 364.3h12v19h-12zM59 364.3h12v19h-12z" fill="#d9ebec"/>
<rect x="120" y="290" width="70" height="110" fill="#a5c3c9"/>
<path d="M134 306.4h14v16h-14zM134 338.4h14v16h-14zM162 338.4h14v16h-14zM134 370.4h14v16h-14zM162 370.4h14v16h-14z" fill="#d9ebec"/>
<rect x="980" y="200" width="90" height="200" fill="#8fb3bd"/>
<path d="M995 219.9h12v18.2h-12zM1019 219.9h12v18.2h-12zM995 256.3h12v18.2h-12zM1043 256.3h12v18.2h-12zM995 292.7h12v18.2h-12zM1019 292.7h12v18.2h-12zM1043 292.7h12v18.2h-12zM995 329.1h12v18.2h-12zM1019 329.1h12v18.2h-12zM1043 329.1h12v18.2h-12zM995 365.5h12v18.2h-12zM1019 365.5h12v18.2h-12zM1043 365.5h12v18.2h-12z" fill="#d9ebec"/>
<rect x="1080" y="270" width="110" height="130" fill="#a5c3c9"/>
<path d="M1096.5 292.2h11v18h-11zM1140.5 292.2h11v18h-11zM1096.5 328.2h11v18h-11zM1118.5 328.2h11v18h-11zM1140.5 328.2h11v18h-11zM1162.5 328.2h11v18h-11zM1096.5 364.2h11v18h-11zM1118.5 364.2h11v18h-11zM1140.5 364.2h11v18h-11zM1162.5 364.2h11v18h-11z" fill="#d9ebec"/>
<rect x="0" y="400" width="1200" height="275" fill="#1f7a94"/>
<path d="M859.2 577.1h35M284.9 583.9h80.3M1096.2 502.3h89.5M837 523.7h38.1M92.4 610.3h84.5M787.3 613.8h59.5M796.7 611.3h36.3M913.8 637.7h74.7M521.8 612h38.6M184.6 545.7h43.4M567.6 528.1h92.2M29.8 549.5h55.2M139 531.4h60.9M853.8 574.3h98.6M609.3 584h99.5M409.7 638.9h51.4M914.3 637.6h37.7M497.9 503.4h75.2M196.2 532.5h74.8M623.1 563.7h37.1M619 613.4h83.4M1080 524.3h114.8M686 603.7h58.9M1031.8 549h84M1023.9 530.2h79.2M789.5 558.8h56.1" stroke="#8ed0dc" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<path d="M340 110L340 392M340 110L340 392M860 110L860 392M860 110L860 392M340 110L304 392M340 110L370 392M860 110L830 392M860 110L896 392M340 110L268 392M340 110L400 392M860 110L800 392M860 110L932 392M340 110L232 392M340 110L430 392M860 110L770 392M860 110L968 392M340 110L196 392M340 110L460 392M860 110L740 392M860 110L1004 392M340 110L160 392M340 110L490 392M860 110L710 392M860 110L1040 392M340 110L124 392M340 110L520 392M860 110L680 392M860 110L1076 392M340 110L88 392M340 110L550 392M860 110L650 392M860 110L1112 392M340 110L52 392M340 110L580 392M860 110L620 392M860 110L1148 392" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<path d="M326 100h28v480h-28zM846 100h28v480h-28zM312 560h56v40h-56zM832 560h56v40h-56z" fill="#d9543a"/>
<rect x="0" y="392" width="1200" height="26" fill="#33404e"/>
<rect x="0" y="386" width="1200" height="7" fill="#ffd46b"/>
<g transform="translate(520 372)"><rect x="0" y="-34" width="110" height="40" fill="#f2b134" rx="8"/><rect x="8" y="-28" width="24" height="16" fill="#cfe9ea"/><rect x="38" y="-28" width="24" height="16" fill="#cfe9ea"/><rect x="68" y="-28" width="24" height="16" fill="#cfe9ea"/><circle cx="22" cy="8" r="9" fill="#222"/><circle cx="88" cy="8" r="9" fill="#222"/></g>
<g transform="translate(700 374)"><path d="M0 0c2-20 14-24 24-24h26c12 0 14 12 24 14l4 12H0z" fill="#fff"/><circle cx="16" cy="4" r="8" fill="#222"/><circle cx="60" cy="4" r="8" fill="#222"/></g>
<g transform="translate(600 560) scale(1.1)"><path d="M-60 0h124l-22 30h-78z" fill="#b8432f"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff6e0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff6e0" opacity="0.8"/></g>
<g transform="translate(1010 600) scale(0.7)"><path d="M-60 0h124l-22 30h-78z" fill="#2d4a6b"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff6e0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff6e0" opacity="0.8"/></g>
</svg>
~~~

~~~svg images/04-station.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#ffeed3"/></linearGradient><rect x="0" y="0" width="1000" height="1000" fill="url(#s)"/>
<circle cx="790" cy="200" r="70" fill="#fff"/>
<rect x="90" y="430" width="820" height="330" fill="#c9654a"/>
<rect x="90" y="430" width="820" height="22" fill="#8c3a27"/>
<path d="M330 430a170 170 0 0 1 340 0z" fill="#a94c33"/>
<path d="M352 430a148 148 0 0 1 296 0z" fill="#ffe9c4"/>
<path d="M500 282v148M396 326l104 104 104-104" fill="none" stroke="#a94c33" stroke-width="8" stroke-linecap="round" />
<rect x="300" y="452" width="400" height="308" fill="#d77a5c"/>
<path d="M319.9 760v-144a46.5 46.5 0 0 1 93.1 0v144zM452.9 760v-144a46.5 46.5 0 0 1 93.1 0v144zM586 760v-144a46.5 46.5 0 0 1 93.1 0v144z" fill="#6b2a1c"/>
<path d="M124.2 500.8h28.3v41.7h-28.3zM180.8 500.8h28.3v41.7h-28.3zM237.5 500.8h28.3v41.7h-28.3zM124.2 584.2h28.3v41.7h-28.3zM180.8 584.2h28.3v41.7h-28.3zM237.5 584.2h28.3v41.7h-28.3zM124.2 667.5h28.3v41.7h-28.3zM180.8 667.5h28.3v41.7h-28.3zM237.5 667.5h28.3v41.7h-28.3z" fill="#ffe9c4"/>
<path d="M734.2 500.8h28.3v41.7h-28.3zM790.8 500.8h28.3v41.7h-28.3zM847.5 500.8h28.3v41.7h-28.3zM734.2 584.2h28.3v41.7h-28.3zM790.8 584.2h28.3v41.7h-28.3zM847.5 584.2h28.3v41.7h-28.3zM734.2 667.5h28.3v41.7h-28.3zM790.8 667.5h28.3v41.7h-28.3zM847.5 667.5h28.3v41.7h-28.3z" fill="#ffe9c4"/>
<rect x="0" y="760" width="1000" height="240" fill="#dcbf95"/>
<path d="M0 860h1000v26H0zM0 930h1000v10H0z" fill="#b89566"/>
<g transform="translate(230 850)"><rect x="0" y="-120" width="360" height="120" fill="#23746b" rx="16"/><rect x="0" y="-56" width="360" height="14" fill="#f6e3b5"/><rect x="14" y="-104" width="72" height="40" fill="#d6eef0" rx="6"/><rect x="98" y="-104" width="72" height="40" fill="#d6eef0" rx="6"/><rect x="182" y="-104" width="72" height="40" fill="#d6eef0" rx="6"/><rect x="266" y="-104" width="72" height="40" fill="#d6eef0" rx="6"/><rect x="150" y="-120" width="60" height="120" fill="#1a5a53"/><circle cx="70" cy="6" r="18" fill="#222"/><circle cx="290" cy="6" r="18" fill="#222"/><path d="M120-120l60-40 60 40" fill="none" stroke="#33404e" stroke-width="6" stroke-linecap="round" /></g>
<g transform="translate(700 930) scale(1.2)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#3a5ba0"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(760 950) scale(1.25)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#e2a72e"/><circle cx="0" cy="-98" r="13" fill="#8d5a3a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(140 960) scale(1.3)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#8c3a6b"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(930 900) scale(1.3)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(660 870) scale(1.2)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#33404e"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#33404e"/></g>
</svg>
~~~

~~~svg images/05-fish.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
<rect x="0" y="0" width="1200" height="800" fill="#f3d9b1"/>
<rect x="0" y="0" width="1200" height="300" fill="#3d7f86"/>
<path d="M18 68.8h84v57.5h-84zM138 68.8h84v57.5h-84zM258 68.8h84v57.5h-84zM378 68.8h84v57.5h-84zM498 68.8h84v57.5h-84zM618 68.8h84v57.5h-84zM738 68.8h84v57.5h-84zM858 68.8h84v57.5h-84zM978 68.8h84v57.5h-84zM1098 68.8h84v57.5h-84zM18 183.8h84v57.5h-84zM138 183.8h84v57.5h-84zM258 183.8h84v57.5h-84zM378 183.8h84v57.5h-84zM498 183.8h84v57.5h-84zM618 183.8h84v57.5h-84zM738 183.8h84v57.5h-84zM858 183.8h84v57.5h-84zM978 183.8h84v57.5h-84zM1098 183.8h84v57.5h-84z" fill="#2c636a"/>
<g transform="translate(-10 0)"><rect x="20" y="230" width="14" height="440" fill="#6d4a2c"/><rect x="366" y="230" width="14" height="440" fill="#6d4a2c"/><path d="M0 190h50v90a25 25 0 0 1-50 0z" fill="#d9543a"/><path d="M50 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M100 190h50v90a25 25 0 0 1-50 0z" fill="#d9543a"/><path d="M150 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M200 190h50v90a25 25 0 0 1-50 0z" fill="#d9543a"/><path d="M250 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M300 190h50v90a25 25 0 0 1-50 0z" fill="#d9543a"/><path d="M350 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><rect x="20" y="470" width="360" height="200" fill="#8a5a34"/><rect x="20" y="470" width="360" height="20" fill="#a87044"/><path d="M34 490h332v80H34z" fill="#dff1f2"/><g transform="translate(66 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#7fa9b8"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(130 542) rotate(12)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#e58b6b"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(194 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#9db57a"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(258 542) rotate(12)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#7fa9b8"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(322 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#e58b6b"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><rect x="150" y="500" width="90" height="38" fill="#fff" rx="4"/><path d="M164 519h60" fill="none" stroke="#d9543a" stroke-width="5" stroke-linecap="round" /></g>
<g transform="translate(400 0)"><rect x="20" y="230" width="14" height="440" fill="#6d4a2c"/><rect x="366" y="230" width="14" height="440" fill="#6d4a2c"/><path d="M0 190h50v90a25 25 0 0 1-50 0z" fill="#2f8f9d"/><path d="M50 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M100 190h50v90a25 25 0 0 1-50 0z" fill="#2f8f9d"/><path d="M150 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M200 190h50v90a25 25 0 0 1-50 0z" fill="#2f8f9d"/><path d="M250 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M300 190h50v90a25 25 0 0 1-50 0z" fill="#2f8f9d"/><path d="M350 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><rect x="20" y="470" width="360" height="200" fill="#8a5a34"/><rect x="20" y="470" width="360" height="20" fill="#a87044"/><path d="M34 490h332v80H34z" fill="#dff1f2"/><g transform="translate(66 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#e58b6b"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(130 542) rotate(12)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#9db57a"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(194 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#7fa9b8"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(258 542) rotate(12)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#e58b6b"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(322 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#9db57a"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><rect x="150" y="500" width="90" height="38" fill="#fff" rx="4"/><path d="M164 519h60" fill="none" stroke="#d9543a" stroke-width="5" stroke-linecap="round" /></g>
<g transform="translate(810 0)"><rect x="20" y="230" width="14" height="440" fill="#6d4a2c"/><rect x="366" y="230" width="14" height="440" fill="#6d4a2c"/><path d="M0 190h50v90a25 25 0 0 1-50 0z" fill="#e2a72e"/><path d="M50 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M100 190h50v90a25 25 0 0 1-50 0z" fill="#e2a72e"/><path d="M150 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M200 190h50v90a25 25 0 0 1-50 0z" fill="#e2a72e"/><path d="M250 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><path d="M300 190h50v90a25 25 0 0 1-50 0z" fill="#e2a72e"/><path d="M350 190h50v90a25 25 0 0 1-50 0z" fill="#fff6e0"/><rect x="20" y="470" width="360" height="200" fill="#8a5a34"/><rect x="20" y="470" width="360" height="20" fill="#a87044"/><path d="M34 490h332v80H34z" fill="#dff1f2"/><g transform="translate(66 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#9db57a"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(130 542) rotate(12)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#7fa9b8"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(194 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#e58b6b"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(258 542) rotate(12)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#9db57a"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><g transform="translate(322 518) rotate(-14)"><path d="M-26 0c14-18 36-14 46 0l16-12v24L20 0c-10 14-32 18-46 0z" fill="#7fa9b8"/><circle cx="-14" cy="-3" r="3" fill="#222"/></g><rect x="150" y="500" width="90" height="38" fill="#fff" rx="4"/><path d="M164 519h60" fill="none" stroke="#d9543a" stroke-width="5" stroke-linecap="round" /></g>
<g transform="translate(250 655) scale(1.5)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#fff6e0"/><circle cx="0" cy="-98" r="13" fill="#8d5a3a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(620 660) scale(1.5)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d9543a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<rect x="0" y="670" width="1200" height="130" fill="#c7a679"/>
<path d="M0 720h1200M0 764h1200M200 670l-60 130M560 670l-10 130M900 670l60 130" fill="none" stroke="#ac8a5d" stroke-width="4" stroke-linecap="round" />
<g transform="translate(880 785) scale(1.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#8c3a6b"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(470 790) scale(1.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#3a5ba0"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(520 770)"><path d="M-24 0l-6-34h60l-6 34z" fill="#d2a04f"/><path d="M-20-34a20 26 0 0 1 40 0" fill="none" stroke="#8a5a34" stroke-width="6" stroke-linecap="round" /></g>
</svg>
~~~

~~~svg images/06-flats.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#f7b38a"/><stop offset="1" stop-color="#fbe0c0"/></linearGradient><rect x="0" y="0" width="900" height="1200" fill="url(#s)"/>
<circle cx="160" cy="200" r="70" fill="#fff3d6"/>
<rect x="60" y="300" width="240" height="680" fill="#e8856a"/>
<rect x="60" y="300" width="240" height="20" fill="#0003"/>
<rect x="84" y="360" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="200" y="360" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="74" y="412" width="96" height="20" fill="#fff"/>
<rect x="190" y="412" width="96" height="20" fill="#fff"/>
<rect x="84" y="490" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="200" y="490" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="74" y="542" width="96" height="20" fill="#fff"/>
<rect x="190" y="542" width="96" height="20" fill="#fff"/>
<rect x="84" y="620" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="200" y="620" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="74" y="672" width="96" height="20" fill="#fff"/>
<rect x="190" y="672" width="96" height="20" fill="#fff"/>
<rect x="84" y="750" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="200" y="750" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="74" y="802" width="96" height="20" fill="#fff"/>
<rect x="190" y="802" width="96" height="20" fill="#fff"/>
<rect x="330" y="470" width="240" height="510" fill="#f4ead9"/>
<rect x="330" y="470" width="240" height="20" fill="#0003"/>
<rect x="354" y="530" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="470" y="530" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="344" y="582" width="96" height="20" fill="#d9543a"/>
<rect x="460" y="582" width="96" height="20" fill="#d9543a"/>
<rect x="354" y="660" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="470" y="660" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="344" y="712" width="96" height="20" fill="#d9543a"/>
<rect x="460" y="712" width="96" height="20" fill="#d9543a"/>
<rect x="354" y="790" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="470" y="790" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="344" y="842" width="96" height="20" fill="#d9543a"/>
<rect x="460" y="842" width="96" height="20" fill="#d9543a"/>
<rect x="600" y="220" width="240" height="760" fill="#6fb0ac"/>
<rect x="600" y="220" width="240" height="20" fill="#0003"/>
<rect x="624" y="280" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="740" y="280" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="614" y="332" width="96" height="20" fill="#fff"/>
<rect x="730" y="332" width="96" height="20" fill="#fff"/>
<rect x="624" y="410" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="740" y="410" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="614" y="462" width="96" height="20" fill="#fff"/>
<rect x="730" y="462" width="96" height="20" fill="#fff"/>
<rect x="624" y="540" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="740" y="540" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="614" y="592" width="96" height="20" fill="#fff"/>
<rect x="730" y="592" width="96" height="20" fill="#fff"/>
<rect x="624" y="670" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="740" y="670" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="614" y="722" width="96" height="20" fill="#fff"/>
<rect x="730" y="722" width="96" height="20" fill="#fff"/>
<rect x="624" y="800" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="740" y="800" width="76" height="62" fill="#33506b" rx="4"/>
<rect x="614" y="852" width="96" height="20" fill="#fff"/>
<rect x="730" y="852" width="96" height="20" fill="#fff"/>
<rect x="0" y="980" width="900" height="220" fill="#ecd0a0"/>
<path d="M0 980h900v14H0z" fill="#c99f63"/>
<path d="M0 1120q220-40 450 0t450-10v90H0z" fill="#4aa3b0"/>
<path d="M0 1120q220-40 450 0t450-10v14q-220-30-450 10T0 1134z" fill="#fff" opacity="0.8"/>
<g transform="translate(300 1070) scale(1.6)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(840 1050) scale(1.3)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(470 1090)"><path d="M-110-90a110 90 0 0 1 220 0z" fill="#d9543a"/><path d="M-40-90a40 90 0 0 1 80 0z" fill="#fff6e0"/><path d="M0-90V0" fill="none" stroke="#6d4a2c" stroke-width="8" stroke-linecap="round" /></g>
<g transform="translate(600 1100) scale(1.2)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#e2a72e"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg images/07-harbour.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 700" width="1400" height="700">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#6db6d6"/><stop offset="1" stop-color="#e2f1ef"/></linearGradient><rect x="0" y="0" width="1400" height="700" fill="url(#s)"/>
<rect x="0" y="390" width="1400" height="310" fill="#256f8a"/>
<path d="M1115 493.1h40M224.9 540h32.3M535.6 645.4h91.8M547.4 675.1h116.9M292.9 468.5h32.1M421.3 573.4h110M20.5 573.7h30.6M1277.6 523.2h51.6M616.1 521.3h37.8M336.9 610.3h53.7M642.8 657.4h79.3M1049.2 636.7h63.3M266.8 588.8h37.9M616.9 517.4h75.9M730.8 556.1h88M338.8 652.6h65.8M536.1 580.6h71.1M1285.1 625.1h104.1M579.7 487.9h68.6M1256.5 492.8h60.1M359.3 533.8h113.7M1002 674.9h71M1183.5 441.2h65.5M266.8 437h113M680.2 495.5h110.3M70.2 653.1h100.9M962.1 448.6h31.5M984.3 505.1h96.8M827.9 636.1h92.3M442.9 493.6h88.6M1121.8 499.6h115.7M191.2 549.6h49.1M245.7 444.8h104.6M1100.2 454.5h38.3" stroke="#86c5d3" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<rect x="0" y="360" width="520" height="46" fill="#8d8577"/>
<rect x="20" y="300" width="110" height="60" fill="#d9543a"/>
<rect x="20" y="240" width="110" height="60" fill="#e2a72e"/>
<path d="M42 246v48M42 306v48M64 246v48M64 306v48M86 246v48M86 306v48M108 246v48M108 306v48" fill="none" stroke="#0003" stroke-width="4" stroke-linecap="round" />
<rect x="140" y="300" width="110" height="60" fill="#2f8f9d"/>
<rect x="140" y="240" width="110" height="60" fill="#6d8a3a"/>
<path d="M162 246v48M162 306v48M184 246v48M184 306v48M206 246v48M206 306v48M228 246v48M228 306v48" fill="none" stroke="#0003" stroke-width="4" stroke-linecap="round" />
<rect x="260" y="300" width="110" height="60" fill="#e2a72e"/>
<rect x="260" y="240" width="110" height="60" fill="#d9543a"/>
<path d="M282 246v48M282 306v48M304 246v48M304 306v48M326 246v48M326 306v48M348 246v48M348 306v48" fill="none" stroke="#0003" stroke-width="4" stroke-linecap="round" />
<rect x="380" y="300" width="110" height="60" fill="#6d8a3a"/>
<rect x="380" y="240" width="110" height="60" fill="#2f8f9d"/>
<path d="M402 246v48M402 306v48M424 246v48M424 306v48M446 246v48M446 306v48M468 246v48M468 306v48" fill="none" stroke="#0003" stroke-width="4" stroke-linecap="round" />
<g transform="translate(560 90)"><path d="M0 270V40h20v230zM80 270V40h20v230z" fill="#d9543a"/><path d="M-120 40h360v18h-360zM30 0h40v40h-40z" fill="#d9543a"/><path d="M50 0l-160 40M50 0l180 40" fill="none" stroke="#8c3a27" stroke-width="5" stroke-linecap="round" /><path d="M190 58v110" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round" /><rect x="150" y="168" width="80" height="44" fill="#6d8a3a"/></g>
<g transform="translate(780 470)"><path d="M-60-80h560l-60 130H0z" fill="#2d3a55"/><path d="M-60-80h560l-8 18H-52z" fill="#d9543a"/><rect x="300" y="-210" width="130" height="130" fill="#fff"/><rect x="300" y="-210" width="130" height="20" fill="#d9543a"/><path d="M313.4 -166h14.8v20h-14.8zM342.9 -166h14.8v20h-14.8zM372.4 -166h14.8v20h-14.8zM401.9 -166h14.8v20h-14.8zM313.4 -126h14.8v20h-14.8zM342.9 -126h14.8v20h-14.8zM372.4 -126h14.8v20h-14.8zM401.9 -126h14.8v20h-14.8z" fill="#2d3a55"/><rect x="340" y="-260" width="34" height="50" fill="#e2a72e"/><rect x="-20" y="-130" width="70" height="50" fill="#2f8f9d"/><rect x="56" y="-130" width="70" height="50" fill="#e2a72e"/><rect x="132" y="-130" width="70" height="50" fill="#d9543a"/><rect x="208" y="-130" width="70" height="50" fill="#6d8a3a"/><rect x="18" y="-180" width="70" height="50" fill="#d9543a"/><rect x="94" y="-180" width="70" height="50" fill="#6d8a3a"/><rect x="170" y="-180" width="70" height="50" fill="#e2a72e"/></g>
<g transform="translate(330 600) scale(0.9)"><path d="M-60 0h124l-22 30h-78z" fill="#b8432f"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff6e0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff6e0" opacity="0.8"/></g>
<path d="M600 200q20-16 40 0q20-16 40 0M690 160q16-14 32 0q16-14 32 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" />
</svg>
~~~

~~~svg images/08-mosque.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#355c86"/><stop offset="0.5" stop-color="#e8a77c"/><stop offset="1" stop-color="#fbdcae"/></linearGradient><rect x="0" y="0" width="1000" height="1000" fill="url(#s)"/>
<circle cx="500" cy="560" r="150" fill="#ffe7b3" opacity="0.7"/>
<rect x="120" y="300" width="90" height="560" fill="#e9d3ae"/>
<rect x="108" y="470" width="114" height="18" fill="#b58f5b"/>
<rect x="108" y="300" width="114" height="18" fill="#b58f5b"/>
<rect x="138" y="210" width="54" height="92" fill="#e9d3ae"/>
<path d="M134 212c0-50 31-60 31-90 0 30 31 40 31 90z" fill="#3f8078"/>
<path d="M165 122v-26" fill="none" stroke="#b58f5b" stroke-width="6" stroke-linecap="round" />
<path d="M144 440v-54a21 21 0 0 1 42 0v54z" fill="#8c6a42"/>
<path d="M144 640v-54a21 21 0 0 1 42 0v54z" fill="#8c6a42"/>
<rect x="790" y="300" width="90" height="560" fill="#e9d3ae"/>
<rect x="778" y="470" width="114" height="18" fill="#b58f5b"/>
<rect x="778" y="300" width="114" height="18" fill="#b58f5b"/>
<rect x="808" y="210" width="54" height="92" fill="#e9d3ae"/>
<path d="M804 212c0-50 31-60 31-90 0 30 31 40 31 90z" fill="#3f8078"/>
<path d="M835 122v-26" fill="none" stroke="#b58f5b" stroke-width="6" stroke-linecap="round" />
<path d="M814 440v-54a21 21 0 0 1 42 0v54z" fill="#8c6a42"/>
<path d="M814 640v-54a21 21 0 0 1 42 0v54z" fill="#8c6a42"/>
<rect x="230" y="560" width="540" height="300" fill="#f3e2c2"/>
<rect x="330" y="500" width="340" height="62" fill="#e9d3ae"/>
<path d="M340 502c0-150 110-170 160-250 50 80 160 100 160 250z" fill="#3f8078"/>
<path d="M400 502c0-140 70-170 100-250-60 90-120 110-130 250z" fill="#5aa095"/>
<path d="M500 252v-50" fill="none" stroke="#b58f5b" stroke-width="8" stroke-linecap="round" />
<path d="M516 188a18 18 0 1 1-20-26" fill="none" stroke="#b58f5b" stroke-width="7" stroke-linecap="round" />
<path d="M265 860v-132a35 35 0 0 1 70 0v132zM365 860v-132a35 35 0 0 1 70 0v132zM465 860v-132a35 35 0 0 1 70 0v132zM565 860v-132a35 35 0 0 1 70 0v132zM665 860v-132a35 35 0 0 1 70 0v132z" fill="#8c6a42"/>
<rect x="230" y="560" width="540" height="16" fill="#b58f5b"/>
<rect x="0" y="860" width="1000" height="140" fill="#d9bb8a"/>
<path d="M0 910h1000M0 960h1000" fill="none" stroke="#bd9b66" stroke-width="5" stroke-linecap="round" />
<g transform="translate(60 930) scale(1.3)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(950 935) scale(1.4)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b3a1e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#24552f"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#2f6b3c"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(420 950) scale(1)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#fff"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(470 955) scale(0.8)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#3a5ba0"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(640 960) scale(1.05)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#8c3a6b"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg images/09-art.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<rect x="0" y="0" width="1200" height="900" fill="#efe3cf"/>
<rect x="0" y="0" width="1200" height="760" fill="#c9825a"/>
<path d="M0 0h96v38h-96zM100 0h96v38h-96zM200 0h96v38h-96zM300 0h96v38h-96zM400 0h96v38h-96zM500 0h96v38h-96zM600 0h96v38h-96zM700 0h96v38h-96zM800 0h96v38h-96zM900 0h96v38h-96zM1000 0h96v38h-96zM1100 0h96v38h-96zM1200 0h96v38h-96zM-50 42h96v38h-96zM50 42h96v38h-96zM150 42h96v38h-96zM250 42h96v38h-96zM350 42h96v38h-96zM450 42h96v38h-96zM550 42h96v38h-96zM650 42h96v38h-96zM750 42h96v38h-96zM850 42h96v38h-96zM950 42h96v38h-96zM1050 42h96v38h-96zM1150 42h96v38h-96zM0 84h96v38h-96zM100 84h96v38h-96zM200 84h96v38h-96zM300 84h96v38h-96zM400 84h96v38h-96zM500 84h96v38h-96zM600 84h96v38h-96zM700 84h96v38h-96zM800 84h96v38h-96zM900 84h96v38h-96zM1000 84h96v38h-96zM1100 84h96v38h-96zM1200 84h96v38h-96zM-50 126h96v38h-96zM50 126h96v38h-96zM150 126h96v38h-96zM250 126h96v38h-96zM350 126h96v38h-96zM450 126h96v38h-96zM550 126h96v38h-96zM650 126h96v38h-96zM750 126h96v38h-96zM850 126h96v38h-96zM950 126h96v38h-96zM1050 126h96v38h-96zM1150 126h96v38h-96zM0 168h96v38h-96zM100 168h96v38h-96zM200 168h96v38h-96zM300 168h96v38h-96zM400 168h96v38h-96zM500 168h96v38h-96zM600 168h96v38h-96zM700 168h96v38h-96zM800 168h96v38h-96zM900 168h96v38h-96zM1000 168h96v38h-96zM1100 168h96v38h-96zM1200 168h96v38h-96zM-50 210h96v38h-96zM50 210h96v38h-96zM150 210h96v38h-96zM250 210h96v38h-96zM350 210h96v38h-96zM450 210h96v38h-96zM550 210h96v38h-96zM650 210h96v38h-96zM750 210h96v38h-96zM850 210h96v38h-96zM950 210h96v38h-96zM1050 210h96v38h-96zM1150 210h96v38h-96zM0 252h96v38h-96zM100 252h96v38h-96zM200 252h96v38h-96zM300 252h96v38h-96zM400 252h96v38h-96zM500 252h96v38h-96zM600 252h96v38h-96zM700 252h96v38h-96zM800 252h96v38h-96zM900 252h96v38h-96zM1000 252h96v38h-96zM1100 252h96v38h-96zM1200 252h96v38h-96zM-50 294h96v38h-96zM50 294h96v38h-96zM150 294h96v38h-96zM250 294h96v38h-96zM350 294h96v38h-96zM450 294h96v38h-96zM550 294h96v38h-96zM650 294h96v38h-96zM750 294h96v38h-96zM850 294h96v38h-96zM950 294h96v38h-96zM1050 294h96v38h-96zM1150 294h96v38h-96zM0 336h96v38h-96zM100 336h96v38h-96zM200 336h96v38h-96zM300 336h96v38h-96zM400 336h96v38h-96zM500 336h96v38h-96zM600 336h96v38h-96zM700 336h96v38h-96zM800 336h96v38h-96zM900 336h96v38h-96zM1000 336h96v38h-96zM1100 336h96v38h-96zM1200 336h96v38h-96zM-50 378h96v38h-96zM50 378h96v38h-96zM150 378h96v38h-96zM250 378h96v38h-96zM350 378h96v38h-96zM450 378h96v38h-96zM550 378h96v38h-96zM650 378h96v38h-96zM750 378h96v38h-96zM850 378h96v38h-96zM950 378h96v38h-96zM1050 378h96v38h-96zM1150 378h96v38h-96zM0 420h96v38h-96zM100 420h96v38h-96zM200 420h96v38h-96zM300 420h96v38h-96zM400 420h96v38h-96zM500 420h96v38h-96zM600 420h96v38h-96zM700 420h96v38h-96zM800 420h96v38h-96zM900 420h96v38h-96zM1000 420h96v38h-96zM1100 420h96v38h-96zM1200 420h96v38h-96zM-50 462h96v38h-96zM50 462h96v38h-96zM150 462h96v38h-96zM250 462h96v38h-96zM350 462h96v38h-96zM450 462h96v38h-96zM550 462h96v38h-96zM650 462h96v38h-96zM750 462h96v38h-96zM850 462h96v38h-96zM950 462h96v38h-96zM1050 462h96v38h-96zM1150 462h96v38h-96zM0 504h96v38h-96zM100 504h96v38h-96zM200 504h96v38h-96zM300 504h96v38h-96zM400 504h96v38h-96zM500 504h96v38h-96zM600 504h96v38h-96zM700 504h96v38h-96zM800 504h96v38h-96zM900 504h96v38h-96zM1000 504h96v38h-96zM1100 504h96v38h-96zM1200 504h96v38h-96zM-50 546h96v38h-96zM50 546h96v38h-96zM150 546h96v38h-96zM250 546h96v38h-96zM350 546h96v38h-96zM450 546h96v38h-96zM550 546h96v38h-96zM650 546h96v38h-96zM750 546h96v38h-96zM850 546h96v38h-96zM950 546h96v38h-96zM1050 546h96v38h-96zM1150 546h96v38h-96zM0 588h96v38h-96zM100 588h96v38h-96zM200 588h96v38h-96zM300 588h96v38h-96zM400 588h96v38h-96zM500 588h96v38h-96zM600 588h96v38h-96zM700 588h96v38h-96zM800 588h96v38h-96zM900 588h96v38h-96zM1000 588h96v38h-96zM1100 588h96v38h-96zM1200 588h96v38h-96zM-50 630h96v38h-96zM50 630h96v38h-96zM150 630h96v38h-96zM250 630h96v38h-96zM350 630h96v38h-96zM450 630h96v38h-96zM550 630h96v38h-96zM650 630h96v38h-96zM750 630h96v38h-96zM850 630h96v38h-96zM950 630h96v38h-96zM1050 630h96v38h-96zM1150 630h96v38h-96zM0 672h96v38h-96zM100 672h96v38h-96zM200 672h96v38h-96zM300 672h96v38h-96zM400 672h96v38h-96zM500 672h96v38h-96zM600 672h96v38h-96zM700 672h96v38h-96zM800 672h96v38h-96zM900 672h96v38h-96zM1000 672h96v38h-96zM1100 672h96v38h-96zM1200 672h96v38h-96zM-50 714h96v38h-96zM50 714h96v38h-96zM150 714h96v38h-96zM250 714h96v38h-96zM350 714h96v38h-96zM450 714h96v38h-96zM550 714h96v38h-96zM650 714h96v38h-96zM750 714h96v38h-96zM850 714h96v38h-96zM950 714h96v38h-96zM1050 714h96v38h-96zM1150 714h96v38h-96z" fill="#d08d66"/>
<g transform="translate(180 70)"><rect x="0" y="0" width="840" height="560" fill="#1d3b52"/><circle cx="420" cy="300" r="200" fill="#f2b134"/><circle cx="350" cy="280" r="16" fill="#1d3b52"/><circle cx="490" cy="280" r="16" fill="#1d3b52"/><path d="M350 370q70 60 140 0" fill="none" stroke="#1d3b52" stroke-width="14" stroke-linecap="round" /><g transform="rotate(0 420 300)"><path d="M396 76l24-60 24 60z" fill="#f6e3b5"/></g><g transform="rotate(30 420 300)"><path d="M396 76l24-60 24 60z" fill="#e4572e"/></g><g transform="rotate(60 420 300)"><path d="M396 76l24-60 24 60z" fill="#f6e3b5"/></g><g transform="rotate(90 420 300)"><path d="M396 76l24-60 24 60z" fill="#e4572e"/></g><g transform="rotate(120 420 300)"><path d="M396 76l24-60 24 60z" fill="#f6e3b5"/></g><g transform="rotate(150 420 300)"><path d="M396 76l24-60 24 60z" fill="#e4572e"/></g><g transform="rotate(180 420 300)"><path d="M396 76l24-60 24 60z" fill="#f6e3b5"/></g><g transform="rotate(210 420 300)"><path d="M396 76l24-60 24 60z" fill="#e4572e"/></g><g transform="rotate(240 420 300)"><path d="M396 76l24-60 24 60z" fill="#f6e3b5"/></g><g transform="rotate(270 420 300)"><path d="M396 76l24-60 24 60z" fill="#e4572e"/></g><g transform="rotate(300 420 300)"><path d="M396 76l24-60 24 60z" fill="#f6e3b5"/></g><g transform="rotate(330 420 300)"><path d="M396 76l24-60 24 60z" fill="#e4572e"/></g><path d="M0 480q140-90 280 0t280 0 280 0v80H0z" fill="#2f8f9d"/><path d="M0 520q140-60 280 0t280 0 280 0v40H0z" fill="#6fc0c0"/><g transform="translate(130 470) scale(0.9)"><path d="M-60 0h124l-22 30h-78z" fill="#e4572e"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff6e0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff6e0" opacity="0.8"/></g><g transform="translate(690 140)"><path d="M0 0c30-40 80-30 100 0-30-10-40 4-50 16C40 4 26-8 0 0z" fill="#fff"/></g><g transform="translate(60 110)"><path d="M0 0c24-32 64-24 80 0-24-8-32 4-40 14C32 4 20-6 0 0z" fill="#fff"/></g></g>
<rect x="0" y="760" width="1200" height="140" fill="#8d8577"/>
<rect x="0" y="760" width="1200" height="16" fill="#b7ae9c"/>
<g transform="translate(960 760)"><path d="M-60 0L-20-330M60 0L20-330M-50-80H50M-40-160H40M-30-240H30" fill="none" stroke="#6d4a2c" stroke-width="12" stroke-linecap="round" /></g>
<g transform="translate(960 560) scale(1.3)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#e2a72e"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(250 870) scale(1.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#2f8f9d"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(330 874) scale(1.8)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d9543a"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(1080 850)"><rect x="-26" y="-50" width="52" height="50" fill="#e4572e" rx="6"/><rect x="-26" y="-50" width="52" height="12" fill="#fff"/></g>
<g transform="translate(1140 856)"><rect x="-22" y="-42" width="44" height="42" fill="#2f8f9d" rx="6"/><rect x="-22" y="-42" width="44" height="10" fill="#fff"/></g>
</svg>
~~~

~~~svg images/10-lighthouse.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1100" width="800" height="1100">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#26365f"/><stop offset="0.5" stop-color="#c0587a"/><stop offset="1" stop-color="#f9b27c"/></linearGradient><rect x="0" y="0" width="800" height="1100" fill="url(#s)"/>
<path d="M400 250L0 120v170zM400 250l400-130v170z" fill="#ffe9a8" opacity="0.45"/>
<rect x="0" y="780" width="800" height="320" fill="#22466b"/>
<path d="M593.8 948.5h37.5M163.7 970.8h101M382.1 858h80.8M519.4 1001.7h43.7M379.4 1074.5h84.1M356.1 851.2h44M470.9 851.9h83M217.2 1021.3h110.8M93.3 833.6h37M22.1 838.3h87.3M719.6 1041.6h79.7M57.2 893.6h103.1M534.6 918.8h45.2M648.5 860.2h43.1M559 987.7h91.5M264 1039.8h115.6M404.2 923.4h84.2M452.3 936.3h38.7M524.2 1074.9h93.6M615.8 834.8h52M225.4 861.9h59.8M540.7 1057.8h117.1M39.9 838.9h65.3M384.3 968.9h110.1" stroke="#f9b27c" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<path d="M160 900c40-120 120-150 240-150s210 40 250 150c20 60-510 60-490 0z" fill="#5b4438"/>
<path d="M210 860c60-80 120-90 190-90 60 0 120 20 160 60-120-20-240-20-350 30z" fill="#7a5d4a"/>
<path d="M330 780l24-460h92l24 460z" fill="#fff4e2"/>
<path d="M346 480h108l5 90H341zM336 670h128l5 90H331z" fill="#d9432f"/>
<rect x="340" y="300" width="120" height="22" fill="#33303f"/>
<rect x="362" y="210" width="76" height="92" fill="#ffe9a8"/>
<path d="M362 210v92M400 210v92M438 210v92" fill="none" stroke="#33303f" stroke-width="6" stroke-linecap="round" />
<path d="M350 212l50-60 50 60z" fill="#d9432f"/>
<path d="M380.4 780v-54a19.6 19.6 0 0 1 39.2 0v54z" fill="#5b4438"/>
<g transform="translate(500 780)"><rect x="0" y="-70" width="110" height="70" fill="#fff4e2"/><path d="M-10-70l64-44 66 44z" fill="#d9432f"/><rect x="20" y="-50" width="26" height="26" fill="#ffd46b"/><rect x="66" y="-50" width="26" height="50" fill="#5b4438"/></g>
<g transform="translate(170 990) scale(0.9)"><path d="M-60 0h124l-22 30h-78z" fill="#33303f"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fbd3b0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fbd3b0" opacity="0.8"/></g>
<path d="M433.3 32.5h.1M640.6 121.9h.1M294.7 38.6h.1M333.9 102.9h.1M400.4 40.2h.1M449.2 143.5h.1M573 36.4h.1M343.2 30.3h.1M319.5 103.5h.1M477.4 89.1h.1M182.4 121.7h.1M103.3 135.8h.1M721.1 2.2h.1M794.5 132.7h.1M279.6 91.9h.1M375 99.4h.1" stroke="#fff" stroke-width="3.1" stroke-linecap="round" opacity=".8"/>
</svg>
~~~

~~~svg images/11-river.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#163a4d"/><stop offset="0.5" stop-color="#2f6d74"/><stop offset="1" stop-color="#e6c98f"/></linearGradient><rect x="0" y="0" width="1200" height="675" fill="url(#s)"/>
<circle cx="860" cy="240" r="60" fill="#ffeec2"/>
<path d="M0 330q200-90 420-30t380-10 400 30v80H0z" fill="#24555a"/>
<path d="M0 380q240-60 500-10t700-10v60H0z" fill="#1c4548"/>
<rect x="0" y="410" width="1200" height="265" fill="#3e8a8c"/>
<rect x="800" y="410" width="120" height="265" fill="#ffeec2"/>
<path d="M800 410h120v265H800z" fill="#3e8a8c" opacity="0.45"/>
<path d="M813 495.6h32.5M540.2 552.4h109.4M313.1 458.6h118.5M641.6 448.5h97.8M944.5 594.2h69.1M682.3 492h86.7M1019.1 471.4h70.1M1049.1 629h116.4M665.1 450.5h84M894.9 472.9h47.4M709.1 590.3h119.3M704.5 637.8h107.5M783.7 551h92.8M1024.4 545.9h63.8M354.5 620.2h85.7M169 461.6h111.6M502.5 435.1h65.7M704.2 617.5h78.8M865.8 618.5h110M758.3 563.4h47.6M39.4 581.3h68.1M494.2 485.3h59.6M357.4 475.6h75.6M107.5 437.6h109.4M325.1 527.3h90.9M767.3 551.7h68.9M887 556.3h47M453.5 570.9h54M392.4 502.6h98.7M707.1 615.2h104.4" stroke="#cfe9df" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
<g transform="translate(60 430) scale(0.75)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#142d2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0f2f31"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#12393a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(130 438) scale(0.95)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#142d2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0f2f31"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#12393a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(210 446) scale(0.75)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#142d2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0f2f31"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#12393a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(1010 430) scale(0.95)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#142d2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0f2f31"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#12393a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(1090 438) scale(0.75)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#142d2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0f2f31"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#12393a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(1160 446) scale(0.95)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#142d2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0f2f31"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#12393a"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(420 560) scale(1.6)"><path d="M-60 0h124l-22 30h-78z" fill="#7a3b22"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff6e0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff6e0" opacity="0.8"/></g>
<g transform="translate(700 480) scale(0.8)"><path d="M-60 0h124l-22 30h-78z" fill="#142d2e"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#ffe3b0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#ffe3b0" opacity="0.8"/></g>
<path d="M0 675c60-80 40-140 90-180M40 675c40-60 60-120 40-170M1180 675c-20-70-60-90-50-170" fill="none" stroke="#142d2e" stroke-width="10" stroke-linecap="round" />
</svg>
~~~

~~~svg images/12-park.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800" width="1000" height="800">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#a8d8e4"/><stop offset="1" stop-color="#eef7ea"/></linearGradient><rect x="0" y="0" width="1000" height="800" fill="url(#s)"/>
<circle cx="150" cy="130" r="52" fill="#fff3b8"/>
<path d="M0 400q250-90 500-20t500-20v440H0z" fill="#a7c66b"/>
<path d="M0 520q300-60 560 0t440-10v290H0z" fill="#86ad4c"/>
<path d="M430 800c40-150 260-160 200-290-20-50-90-60-60-110h40c0 60 90 60 100 130 10 100-90 150-60 270z" fill="#ecd6a8"/>
<g transform="translate(120 480) scale(1.6)"><path d="M-7 0c4-30 2-60 0-90h14c-2 30-4 60 2 90z" fill="#5b3a1e"/><circle cx="-30" cy="-100" r="38" fill="#4f7d3a"/><circle cx="30" cy="-104" r="40" fill="#4f7d3a"/><circle cx="0" cy="-138" r="44" fill="#4f7d3a"/><circle cx="-22" cy="-124" r="26" fill="#6b9a4c"/><circle cx="16" cy="-146" r="24" fill="#6b9a4c"/></g>
<g transform="translate(880 470) scale(1.8)"><path d="M-7 0c4-30 2-60 0-90h14c-2 30-4 60 2 90z" fill="#5b3a1e"/><circle cx="-30" cy="-100" r="38" fill="#3f7441"/><circle cx="30" cy="-104" r="40" fill="#3f7441"/><circle cx="0" cy="-138" r="44" fill="#3f7441"/><circle cx="-22" cy="-124" r="26" fill="#5c9450"/><circle cx="16" cy="-146" r="24" fill="#5c9450"/></g>
<g transform="translate(700 410) scale(1)"><path d="M-7 0c4-30 2-60 0-90h14c-2 30-4 60 2 90z" fill="#5b3a1e"/><circle cx="-30" cy="-100" r="38" fill="#6b9a4c"/><circle cx="30" cy="-104" r="40" fill="#6b9a4c"/><circle cx="0" cy="-138" r="44" fill="#6b9a4c"/><circle cx="-22" cy="-124" r="26" fill="#8fb765"/><circle cx="16" cy="-146" r="24" fill="#8fb765"/></g>
<g transform="translate(310 430) scale(1.1)"><path d="M-7 0c4-30 2-60 0-90h14c-2 30-4 60 2 90z" fill="#5b3a1e"/><circle cx="-30" cy="-100" r="38" fill="#3f7441"/><circle cx="30" cy="-104" r="40" fill="#3f7441"/><circle cx="0" cy="-138" r="44" fill="#3f7441"/><circle cx="-22" cy="-124" r="26" fill="#5c9450"/><circle cx="16" cy="-146" r="24" fill="#5c9450"/></g>
<g transform="translate(250 690)"><rect x="-90" y="-50" width="180" height="14" fill="#8a5a34"/><rect x="-90" y="-26" width="180" height="14" fill="#8a5a34"/><rect x="-80" y="-12" width="12" height="34" fill="#5b3a1e"/><rect x="68" y="-12" width="12" height="34" fill="#5b3a1e"/></g>
<g transform="translate(780 660)"><circle cx="0" cy="0" r="1" fill="#000"/><path d="M-46 0a46 46 0 1 0 .1 0M66 0a46 46 0 1 0 .1 0" fill="none" stroke="#33404e" stroke-width="0" stroke-linecap="round" /><path d="M-30 0a26 26 0 1 0 .1 0M66 0a26 26 0 1 0 .1 0M-4-0L18-40h34L40 0zM18-40l-8-18h14M52-40l-8-20h16" fill="none" stroke="#33404e" stroke-width="6" stroke-linecap="round" /></g>
<g transform="translate(520 720) scale(1.2)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#e4572e"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(565 722) scale(0.8)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#2f8f9d"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(610 470)"><path d="M0 60C10 20-20-20 10-60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" /><path d="M10-60l-26-34 34-26 26 34z" fill="#d9432f"/></g>
<path d="M60 600h8v8h-8zM110 640h8v8h-8zM400 620h8v8h-8zM930 620h8v8h-8zM880 740h8v8h-8zM160 760h8v8h-8zM360 770h8v8h-8z" fill="#fff6d0"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#17130f" rx="10"/>
<path d="M8 8h8v8H8zM22 8h8v8h-8zM36 8h8v8h-8zM50 8h8v8h-8zM8 48h8v8H8zM22 48h8v8h-8zM36 48h8v8h-8zM50 48h8v8h-8z" fill="#e9eceb"/>
<rect x="12" y="21" width="40" height="22" fill="#f5a524"/>
<path d="M12 43l12-14 9 10 6-6 13 10z" fill="#17130f"/>
</svg>
~~~

~~~svg images/pick.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
<path d="M54 60C130 6 300 8 356 70c44 60 26 150-60 194-90 34-210 14-248-60C18 140 40 60 118 34" fill="none" stroke="#e0301e" stroke-width="7" stroke-linecap="round" opacity=".9"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[city-gallery.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[city-gallery]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd city-gallery
ni css/gallery.css
code .
~~~

~~~bash
cd city-gallery
touch css/gallery.css
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** هتلاقي الصور تحت بعض، كل واحدة بحجم مختلف.

**٤. ابدأ بالشبكة، وبعدها الصورة، والـ attributes في الآخر.** رتّبها كده عشان تشوف فرق كل سطر.

**٥. قارن.** [[F12]]، واختار صورة، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 1200 أربع لقطات في الصف وكل واحدة 292×219، وعلى 360 لقطة واحدة 328×246، ومفيش scroll أفقي في الاتنين. و CLS في تاب Performance بصفر حتى والصور بتوصل متأخر. وفي الصفحة ٤ صور [[lazy]] بس. والمنارة لسه باينة بنورها.`,
          sol: R`~~~css css/gallery.css
/* one film strip per row: no gap between the shots, a gap between the strips */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
  gap: 1.5rem 0;
}

.shot img {
  display: block;
  width: 100%;
  height: auto;            /* the width and height attributes give the ratio before the file arrives */
  aspect-ratio: 4 / 3;     /* and this replaces it: every shot gets the same 4:3 box */
  object-fit: cover;       /* fill the box, crop what is extra, never stretch */
  padding-inline: 0.4rem;  /* the black line between two shots */
  background: #3a332c;     /* what you see while it loads */
}

/* a tall shot whose subject is near the top: keep that part when the box crops it */
.shot--top img { object-position: 50% 15%; }
~~~

~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أرشيف النخيل: المدينة في ١٢ لقطة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/gallery.css">
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="40" height="40">أرشيف النخيل</p>
  <p class="roll">فيلم ٠٧ <span>أسبوع المشي في المدينة</span></p>
</header>

<main>
  <div class="intro">
    <h1>المدينة في ١٢ لقطة</h1>
    <p>فيلم كامل اتصوّر في أسبوع واحد: ٣ لقطات بالطول، وتنين مربعين، والباقي بالعرض. الدايرة الحمرا على اللقطة اللي هتتطبع كبيرة.</p>
  </div>

  <ul class="gallery">
    <li><figure class="shot"><img src="images/01-corniche.svg" alt="عمارات منوّرة بالليل، واتنين ماشيين على الرصيف" width="1200" height="800"><figcaption>الكورنيش</figcaption></figure></li>
    <li><figure class="shot"><img src="images/02-clock.svg" alt="برج حجر طويل سقفه أحمر، والساعة أربعة" width="800" height="1200"><figcaption>برج الساعة</figcaption></figure></li>
    <li><figure class="shot"><img src="images/03-bridge.svg" alt="كوبري معلّق بعمودين حمر، وتحته مركبين شراع" width="1200" height="675"><figcaption>الكوبري الجديد</figcaption></figure></li>
    <li><figure class="shot"><img src="images/04-station.svg" alt="مبنى محطة أحمر، وقدامه ترام أخضر" width="1000" height="1000"><figcaption>ميدان المحطة</figcaption></figure></li>
    <li><figure class="shot"><img src="images/05-fish.svg" alt="تلات فرشات سمك تحت تندات مخططة" width="1200" height="800"><figcaption>سوق السمك</figcaption></figure></li>
    <li><figure class="shot"><img src="images/06-flats.svg" alt="تلات عمارات ملونة على الرملة، وقدامهم شمسية" width="900" height="1200"><figcaption>عمارات الشط</figcaption></figure></li>
    <li><figure class="shot"><img src="images/07-harbour.svg" alt="مركب بضاعة محمّلة حاويات، وجنبها ونش" width="1400" height="700"><figcaption>الميناء</figcaption></figure></li>
    <li><figure class="shot"><img src="images/08-mosque.svg" alt="قبة خضرا بين مدنتين وقت المغرب" width="1000" height="1000"><figcaption>الجامع الكبير</figcaption></figure></li>
    <li><figure class="shot"><img src="images/09-art.svg" alt="شمس كبيرة بتضحك مرسومة على حيطة طوب" width="1200" height="900" loading="lazy"><figcaption>شارع الفن</figcaption></figure></li>
    <li class="pick"><figure class="shot shot--top"><img src="images/10-lighthouse.svg" alt="منارة بيضا في أحمر، ونورها على الناحيتين" width="800" height="1100" loading="lazy"><figcaption>المنارة</figcaption></figure></li>
    <li><figure class="shot"><img src="images/11-river.svg" alt="فلوكة في النهر، والقمر طالع ورا النخل" width="1200" height="675" loading="lazy"><figcaption>النهر</figcaption></figure></li>
    <li><figure class="shot"><img src="images/12-park.svg" alt="سكة ماشية بين الشجر، وطيارة ورق حمرا" width="1000" height="800" loading="lazy"><figcaption>حديقة الحي</figcaption></figure></li>
  </ul>

  <section class="print" aria-labelledby="print">
    <h2 id="print">اطلبها مطبوعة</h2>
    <p>ورق مطفي ٢٦٠ جرام، وعليه رقم اللقطة وتوقيع المصوّر.</p>
    <dl>
      <div><dt>كارت</dt><dd>١٠ × ١٥ سم</dd><dd>٤٥ ج</dd></div>
      <div><dt>برواز مكتب</dt><dd>٢٠ × ٣٠ سم</dd><dd>١٨٠ ج</dd></div>
      <div><dt>حيطة</dt><dd>٥٠ × ٧٥ سم</dd><dd>٦٥٠ ج</dd></div>
    </dl>
  </section>
</main>

<footer class="end">
  <p>تصوير ورسم: أرشيف النخيل. المدينة متخيلة، والمشي حقيقي.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** تلات شرايط فيلم سودا، في كل شريط أربع لقطات بنفس الحجم وتحت كل واحدة اسمها. وعلى المنارة دايرة حمرا بالقلم. وعلى الموبايل لقطة تحت لقطة.

**ليه كل سطر:**

- **[[repeat(auto-fit, minmax(min(18rem, 100%), 1fr))]]:** «حط أعمدة على قد ما يكفي، ومفيش عمود أقل من 18rem». و [[min(18rem, 100%)]] عشان على شاشة أضيق من 18rem العمود ياخد العرض كله وميطلعش برّه.
- **[[gap: 1.5rem 0]]:** الرقم الأول بين الشرايط، والتاني بين اللقطات في نفس الشريط: صفر، عشان الشريط يفضل حتة واحدة.
- **[[aspect-ratio: 4 / 3]]:** الصندوق 4:3 مهما كانت نسبة الصورة.
- **[[object-fit: cover]]:** الصورة تملا الصندوق وتفضل على نسبتها، واللي يزيد بيتقص. من غيره برج الساعة، وهو بالطول، بيتفرد بالعرض.
- **[[object-position: 50% 15%]]:** القص العادي بياخد من فوق ومن تحت بالتساوي. ونور المنارة فوق، فـ 15% بتخلي معظم القص من تحت.

**[[width]] و [[height]] والـ CSS بيغيّر المقاس؟** الرقمين دول مش مقاس العرض. دول بيقولوا للمتصفح نسبة الصورة قبل ما الملف يوصل، فبيحجزلها مكانها. والقياس على 1280، والصور متأخرة عن قصد من ٤٠٠ لـ ٩٠٠ ملّي ثانية:

| الصفحة | CLS |
|---|---|
| زي ما هي | 0 |
| من غير الـ attributes، ومعاها [[aspect-ratio]] | 0 |
| من غير [[aspect-ratio]]، ومعاها الـ attributes | 0 |
| من غير الاتنين | 0.457 |

Google بتعتبر أي حاجة فوق 0.1 محتاجة تصليح. وواحد من الاتنين كفاية هنا، بس الـ attributes بتحميك في كل مكان الصورة فيه من غير [[aspect-ratio]].

**ليه آخر ٤ بس [[lazy]]؟** أول صفين بيبانوا أول ما الصفحة تفتح على الكمبيوتر. ولو كتبت [[lazy]] عليهم المتصفح بيستنى لحد ما يحسب مكانهم وبعدين يطلبهم، فأهم صور في الصفحة بتتأخر.

**الـ alt غير الاسم اللي تحت الصورة:** «الكورنيش» في الـ [[<figcaption>]]، والـ alt بيقول اللي في الصورة: «عمارات منوّرة بالليل، واتنين ماشيين على الرصيف». لو كتبت نفس الكلمة في الاتنين قارئ الشاشة هيقولها مرتين.

| العرض | في الصف | مقاس اللقطة |
|---|---|---|
| 1280 | 4 | 312×234 |
| 1200 | 4 | 292×219 |
| 768 | 2 | 368×276 |
| 360 | 1 | 328×246 |

و axe ملقاش مشاكل على خمس عروض من 1200 لـ 320.` },
        { lvl: "صغير",
          dir: "icon-sprite",
          t: R`sprite أيقونات من ١٠`,
          pic: "icon-sprite",
          what: R`نشرة عروض «سوبر الحي» (متخيل) جاهزة، ومكان كل أيقونة فيها [[<svg class="icon">]] فاضي وجواه comment باسمها. والأيقونات العشرة عندك زي ما طلعوا من برنامج التصميم. عليك:
• نضّفهم بـ svgo، واجمعهم في [[images/icons.svg]] فيه ١٠ [[<symbol>]]. السكربت والإعدادات جاهزين.
• حط [[<use>]] مكان كل comment، من غير ما تنسخ أي path في الصفحة.
• اكتب [[css/icons.css]] بقاعدة واحدة للأيقونة، وتلات سياقات: 16px أبيض في القايمة والـ footer، و 24px أخضر في الزراير، و 48px أحمر في «ليه جيرانك».
من درس [[SVG]].`,
          tree: R`icon-sprite/ | فولدر الموقع
  index.html | النشرة. جاهزة، وانت بتحط الأيقونات بس
  css/ | ملفات الشكل
    theme.css | الألوان والترتيب. جاهز ومتلمسهوش
    icons.css | المقاس واللون بتوع الأيقونات. انت اللي بتعمله
  icons/ | مصنع الأيقونات | الموقع نفسه مبيقراش منه: ده شغل بيتعمل قبل النشر
    raw/ | العشرة زي ما برنامج التصميم طلّعهم. جاهزين
    clean/ | نفس العشرة بعد svgo | بيطلع لوحده، فمتعدّلش فيه بإيدك
  images/ | اللي الصفحة بتقراه
    icons.svg | العشرة في ملف واحد. build-sprite.js اللي بيعمله | ملف واحد يعني طلب واحد من السيرفر، وبيتكاش
    shop.svg | رسمة العروض، وجنبها رسومات المنتجات واللوجو
  svgo.config.mjs | إعدادات التنضيف
  build-sprite.js | بيجمع clean/ في images/icons.svg`,
          ready: R`الفولدر فيه النشرة والأيقونات الخام والسكربت. ناقصه [[css/icons.css]] و [[images/icons.svg]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سوبر الحي: عروض الخميس</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/icons.css">
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="44" height="44">سوبر الحي</p>
  <nav class="menu icons--small" aria-label="الأقسام">
    <a href="#top"><svg class="icon" aria-hidden="true"><!-- home --></svg><span>الرئيسية</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><!-- search --></svg><span>دوّر</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><!-- heart --></svg><span>المفضّلة</span></a>
    <a href="#card"><svg class="icon" aria-hidden="true"><!-- user --></svg><span>حسابي</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><!-- cart --></svg><span>السلة</span></a>
  </nav>
</header>

<main id="top">
  <section class="hero">
    <div>
      <h1>عروض الخميس بدأت</h1>
      <p>خضار الصبح، وعيش سخن الساعة ٧، والتوصيل ببلاش لحد باب البيت.</p>
      <a class="btn" href="#offers">شوف العروض</a>
    </div>
    <img src="images/shop.svg" alt="شنطة مشتريات حمرا فيها عيش ولبن وخضار" width="640" height="420">
  </section>

  <section class="offers" id="offers" aria-labelledby="offers-t">
    <h2 id="offers-t">أربع حاجات بنص التمن</h2>
    <ul class="shelf icons--mid">
      <li><img src="images/tomato.svg" alt="" width="400" height="300"><h3>طماطم بلدي</h3><p class="tag"><b>١٢</b> ج الكيلو</p><button type="button"><svg class="icon" aria-hidden="true"><!-- cart --></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/milk.svg" alt="" width="400" height="300"><h3>لبن كامل الدسم</h3><p class="tag"><b>٢٨</b> ج اللتر</p><button type="button"><svg class="icon" aria-hidden="true"><!-- cart --></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/bread.svg" alt="" width="400" height="300"><h3>عيش توست</h3><p class="tag"><b>٢٠</b> ج الكيس</p><button type="button"><svg class="icon" aria-hidden="true"><!-- cart --></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/orange.svg" alt="" width="400" height="300"><h3>برتقال عصير</h3><p class="tag"><b>١٥</b> ج الكيلو</p><button type="button"><svg class="icon" aria-hidden="true"><!-- cart --></svg><span>زوّد للسلة</span></button></li>
    </ul>
  </section>

  <section class="why" id="card" aria-labelledby="why-t">
    <h2 id="why-t">ليه جيرانك بيطلبوا مننا</h2>
    <ul class="icons--big">
      <li><svg class="icon" aria-hidden="true"><!-- clock --></svg><h3>في ساعة</h3><p>من أول ما تأكّد الطلب لحد الباب.</p></li>
      <li><svg class="icon" aria-hidden="true"><!-- phone --></svg><h3>بالتليفون</h3><p>لو مش عايز تطلب من الموقع، كلّمنا.</p></li>
      <li><svg class="icon" aria-hidden="true"><!-- star --></svg><h3>نقط على كل فاتورة</h3><p>كل ١٠٠ جنيه بنقطة، والنقطة بجنيه.</p></li>
      <li><svg class="icon" aria-hidden="true"><!-- bell --></svg><h3>رسالة كل خميس</h3><p>بالعروض الجديدة قبل ما تنزل المحل.</p></li>
    </ul>
  </section>
</main>

<footer class="end icons--small">
  <p><svg class="icon" aria-hidden="true"><!-- home --></svg><span>٧ شارع السوق، على الناصية</span></p>
  <p><svg class="icon" aria-hidden="true"><!-- phone --></svg><a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  <p><svg class="icon" aria-hidden="true"><!-- mail --></svg><a href="mailto:hi@example.com">hi@example.com</a></p>
  <p><svg class="icon" aria-hidden="true"><!-- clock --></svg><span>كل يوم من ٧ الصبح لـ ١٢ بالليل</span></p>
</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* سوبر الحي: منشور عروض أصفر وأحمر. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --red: #c8102e; --deep: #8f0a20; --yellow: #ffd91a; --ink: #2a1215; --green: #0b6b3a; --paper: #fffdf3; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 1.0625rem/1.75 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, h3, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.top, .hero, .offers, .why, .end { padding-inline: max(1rem, calc(50% - 36rem)); }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem 2rem; padding-block: 0.75rem; background: var(--red); color: #fff; }
.logo { display: flex; align-items: center; gap: 0.7rem; font-size: 1.5rem; font-weight: 900; }
.menu { display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; }
.menu a, .end p { display: flex; align-items: center; gap: 0.45rem; }
.menu a { padding-block: 0.35rem; font-weight: 700; text-decoration: none; }
.menu a:hover { text-decoration: underline; text-underline-offset: 6px; }
.menu :focus-visible, .end :focus-visible { outline-color: var(--yellow); }

.hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(22rem, 100%), 1fr)); gap: 1rem 2rem; align-items: center; padding-block: 2rem 0; background: linear-gradient(var(--yellow) 0 0) bottom / 100% 22% no-repeat; }
h1 { color: var(--red); font-size: clamp(2.6rem, 1.4rem + 5vw, 5rem); font-weight: 900; line-height: 1.1; }
.hero p { max-width: 30rem; margin-block: 1rem 1.5rem; font-size: 1.2rem; }
.btn { display: inline-block; margin-block-end: 2.5rem; padding: 0.7rem 1.8rem; background: var(--red); color: #fff; font-weight: 800; text-decoration: none; }
.btn:hover { background: var(--deep); }

h2 { font-size: clamp(1.7rem, 1.3rem + 1.6vw, 2.4rem); font-weight: 900; }
.offers { padding-block: 2.5rem; background: var(--yellow); }
.shelf { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); gap: 1.25rem; margin-block-start: 1.25rem; }
.shelf li { position: relative; display: grid; background: #fff; border-block-end: 10px solid var(--red); }
.shelf h3 { padding: 0.8rem 1rem 0; font-size: 1.25rem; }
.tag { padding-inline: 1rem; }
.tag b { color: var(--red); font-size: 2.6rem; font-weight: 900; line-height: 1.2; }
.shelf button { display: flex; align-items: center; justify-content: center; gap: 0.6rem; margin: 0.6rem 1rem 1rem; padding: 0.55rem; background: #fff; border: 2px solid currentColor; font: inherit; font-weight: 800; cursor: pointer; }
.shelf button:hover { background: #e7f3ec; }

.why { padding-block: 3rem; }
.why ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(13rem, 100%), 1fr)); gap: 1.75rem; margin-block-start: 1.5rem; }
.why li { padding-block-start: 1.25rem; border-block-start: 3px dashed var(--red); }
.why h3 { margin-block-start: 0.6rem; font-size: 1.3rem; }
.why h3, .why p { color: var(--ink); }
.end { display: flex; flex-wrap: wrap; gap: 0.5rem 2.25rem; padding-block: 1.5rem; background: var(--ink); color: #fff; }
/* مكان الأيقونة لحد ما ترسمها */
.icon { flex: none; }
~~~

~~~js svgo.config.mjs
// svgo settings: the default cleanup (it keeps the viewBox), and the fixed black becomes currentColor
export default {
  multipass: true,
  plugins: [
    "preset-default",
    { name: "convertColors", params: { currentColor: true } },
    "removeDimensions",
  ],
};
~~~

~~~js build-sprite.js
// node build-sprite.js : every icons/clean/<name>.svg becomes one <symbol id="i-<name>"> inside images/icons.svg
const fs = require("fs");
const files = fs.readdirSync("icons/clean").filter(f => f.endsWith(".svg")).sort();
const symbols = files.map(f => {
  const svg = fs.readFileSync("icons/clean/" + f, "utf8");
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
  const inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>.*?<\/title>/, "");
  return '  <symbol id="i-' + f.replace(".svg", "") + '" viewBox="' + viewBox + '">' + inner + "</symbol>";
});
fs.writeFileSync("images/icons.svg", '<svg xmlns="http://www.w3.org/2000/svg">\n' + symbols.join("\n") + "\n</svg>\n");
console.log(files.length + " symbols, images/icons.svg = " + fs.statSync("images/icons.svg").size + " bytes");
~~~

~~~svg icons/raw/bell.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="bell-icon">
  <title>bell</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6.000 16.000 L6.000 11.000 C6.000 7.500 8.500 5.000 12.000 5.000 C15.500 5.000 18.000 7.500 18.000 11.000 L18.000 16.000 L20.000 18.000 L4.000 18.000 Z"/>
    <path d="M10.000 21.000 L14.000 21.000"/>
  </g>
</svg>
~~~

~~~svg icons/raw/cart.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="cart-icon">
  <title>cart</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 4 L6 4 L8 15 L19 15 L21 7 L7 7"/>
    <circle cx="9.000" cy="20.000" r="1.500"/>
    <circle cx="18.000" cy="20.000" r="1.500"/>
  </g>
</svg>
~~~

~~~svg icons/raw/clock.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="clock-icon">
  <title>clock</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12.000" cy="12.000" r="9.000"/>
    <path d="M12.000 7.000 L12.000 12.000 L15.000 14.000"/>
  </g>
</svg>
~~~

~~~svg icons/raw/heart.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="heart-icon">
  <title>heart</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12.000 20.000 C5.000 15.000 3.000 12.000 3.000 8.500 C3.000 6.000 5.000 4.000 7.500 4.000 C9.500 4.000 11.000 5.500 12.000 7.000 C13.000 5.500 14.500 4.000 16.500 4.000 C19.000 4.000 21.000 6.000 21.000 8.500 C21.000 12.000 19.000 15.000 12.000 20.000 Z"/>
  </g>
</svg>
~~~

~~~svg icons/raw/home.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="home-icon">
  <title>home</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3.000 11.000 L12.000 3.000 L21.000 11.000"/>
    <path d="M5 10 L5 21 L19 21 L19 10"/>
    <path d="M10 21 L10 15 L14 15 L14 21"/>
  </g>
</svg>
~~~

~~~svg icons/raw/mail.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="mail-icon">
  <title>mail</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3.000" y="5.000" width="18.000" height="14.000" rx="2.000"/>
    <path d="M3.000 7.000 L12.000 13.000 L21.000 7.000"/>
  </g>
</svg>
~~~

~~~svg icons/raw/phone.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="phone-icon">
  <title>phone</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5.000 3.000 L9.000 3.000 L11.000 8.000 L8.500 9.500 C9.500 12.000 12.000 14.500 14.500 15.500 L16.000 13.000 L21.000 15.000 L21.000 19.000 C21.000 20.000 20.000 21.000 19.000 21.000 C10.000 21.000 3.000 14.000 3.000 5.000 C3.000 4.000 4.000 3.000 5.000 3.000 Z"/>
  </g>
</svg>
~~~

~~~svg icons/raw/search.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="search-icon">
  <title>search</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11.000" cy="11.000" r="7.000"/>
    <path d="M16.000 16.000 L21.000 21.000"/>
  </g>
</svg>
~~~

~~~svg icons/raw/star.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="star-icon">
  <title>star</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12.000 3.000 L14.700 8.500 L20.500 9.300 L16.300 13.400 L17.300 19.200 L12.000 16.400 L6.700 19.200 L7.700 13.400 L3.500 9.300 L9.300 8.500 Z"/>
  </g>
</svg>
~~~

~~~svg icons/raw/user.svg
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" id="user-icon">
  <title>user</title>
  <sodipodi:namedview pagecolor="#ffffff" showgrid="false"/>
  <g id="Layer_1" stroke="#000000" fill="none" stroke-width="2.000" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12.000" cy="8.000" r="4.000"/>
    <path d="M4.000 21.000 C4.000 16.500 7.500 14.000 12.000 14.000 C16.500 14.000 20.000 16.500 20.000 21.000"/>
  </g>
</svg>
~~~

~~~svg images/shop.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
<path d="M330 0l22 46 40-32 6 52 50-16-10 52 52 2-24 46 50 20-38 36 44 30-48 22 32 42-52 4 14 50-50-14-6 52-42-32-22 46-22-46-42 32-6-52-50 14 14-50-52-4 32-42-48-22 44-30-38-36 50-20-24-46 52-2-10-52 50 16 6-52 40 32z" fill="#ffb300"/>
<path d="M170 170h300l-26 190H196z" fill="#c8102e"/>
<path d="M170 170h300l-4 28H174z" fill="#9c0a22"/>
<path d="M230 176c0-70 40-110 90-110s90 40 90 110" fill="none" stroke="#9c0a22" stroke-width="12" stroke-linecap="round" />
<g transform="translate(250 150)"><path d="M-16 20l-20-90c30-20 50-10 60 10l4 80z" fill="#d98f45"/><path d="M-22-50l28 12M-18-24l28 10" fill="none" stroke="#f6d7a6" stroke-width="7" stroke-linecap="round" /></g>
<g transform="translate(340 150)"><path d="M-26 20v-84l12-26h28l12 26v84z" fill="#fff"/><rect x="-26" y="-40" width="52" height="30" fill="#1f5fa8"/></g>
<g transform="translate(400 150) scale(0.8)"><circle cx="0" cy="0" r="34" fill="#d8232a"/><path d="M-30-10a34 34 0 0 1 24-22c-10 8-16 16-18 28z" fill="#f26a5a"/><path d="M0-28l-22-8 14 12-8 14 16-10 16 10-8-14 14-12zM-3-44h7v14h-7z" fill="#2e7d3a"/></g>
<g transform="translate(290 140)"><path d="M0 30c-4-60-20-80-30-100M0 30c4-60 14-84 26-104M0 30V-90" fill="none" stroke="#2e7d3a" stroke-width="9" stroke-linecap="round" /><path d="M-34-70c-24-10-30-34-22-50 22 10 32 28 22 50zM26-74c-4-26 12-44 32-46 2 24-10 42-32 46zM0-86c-18-16-14-40 0-52 16 14 16 38 0 52z" fill="#3b8a3f"/></g>
<path d="M250 230h140v80H250z" fill="#fff"/>
<path d="M268 256h104M268 282h70" fill="none" stroke="#c8102e" stroke-width="9" stroke-linecap="round" />
</svg>
~~~

~~~svg images/tomato.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
<rect x="0" y="0" width="400" height="300" fill="#fbe3c2"/>
<path d="M0 220h400v80H0z" fill="#eec58f"/>
<g transform="translate(130 150) scale(1)"><circle cx="0" cy="0" r="34" fill="#d8232a"/><path d="M-30-10a34 34 0 0 1 24-22c-10 8-16 16-18 28z" fill="#f26a5a"/><path d="M0-28l-22-8 14 12-8 14 16-10 16 10-8-14 14-12zM-3-44h7v14h-7z" fill="#2e7d3a"/></g>
<g transform="translate(200 138) scale(1.1)"><circle cx="0" cy="0" r="34" fill="#d8232a"/><path d="M-30-10a34 34 0 0 1 24-22c-10 8-16 16-18 28z" fill="#f26a5a"/><path d="M0-28l-22-8 14 12-8 14 16-10 16 10-8-14 14-12zM-3-44h7v14h-7z" fill="#2e7d3a"/></g>
<g transform="translate(270 152) scale(1)"><circle cx="0" cy="0" r="34" fill="#d8232a"/><path d="M-30-10a34 34 0 0 1 24-22c-10 8-16 16-18 28z" fill="#f26a5a"/><path d="M0-28l-22-8 14 12-8 14 16-10 16 10-8-14 14-12zM-3-44h7v14h-7z" fill="#2e7d3a"/></g>
<g transform="translate(165 186) scale(1)"><circle cx="0" cy="0" r="34" fill="#d8232a"/><path d="M-30-10a34 34 0 0 1 24-22c-10 8-16 16-18 28z" fill="#f26a5a"/><path d="M0-28l-22-8 14 12-8 14 16-10 16 10-8-14 14-12zM-3-44h7v14h-7z" fill="#2e7d3a"/></g>
<g transform="translate(238 186) scale(1)"><circle cx="0" cy="0" r="34" fill="#d8232a"/><path d="M-30-10a34 34 0 0 1 24-22c-10 8-16 16-18 28z" fill="#f26a5a"/><path d="M0-28l-22-8 14 12-8 14 16-10 16 10-8-14 14-12zM-3-44h7v14h-7z" fill="#2e7d3a"/></g>
<rect x="70" y="176" width="260" height="84" fill="#b67a3e" rx="4"/>
<path d="M70 190h260v8H70zM70 220h260v8H70z" fill="#8f5a28"/>
<path d="M88 176h14v84H88zM298 176h14v84h-14z" fill="#cf9250"/>
</svg>
~~~

~~~svg images/milk.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
<rect x="0" y="0" width="400" height="300" fill="#cfe6f2"/>
<path d="M0 220h400v80H0z" fill="#a6cbe0"/>
<path d="M130 100l24-46h72l24 46z" fill="#e9f3f8"/>
<rect x="150" y="40" width="80" height="18" fill="#1f5fa8" rx="3"/>
<rect x="130" y="100" width="120" height="160" fill="#fff"/>
<path d="M130 170q30-26 60 0t60 0v90H130z" fill="#1f5fa8"/>
<rect x="226" y="100" width="24" height="160" fill="#0f3a6b22"/>
<circle cx="190" cy="134" r="20" fill="#f7c51e"/>
<g transform="translate(300 260)"><path d="M-30-90h60l-8 90h-44z" fill="#fff" opacity="0.75"/><path d="M-27-62h54l-6 60h-42z" fill="#fff"/></g>
</svg>
~~~

~~~svg images/bread.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
<rect x="0" y="0" width="400" height="300" fill="#f6d7a6"/>
<path d="M0 220h400v80H0z" fill="#dfae6b"/>
<path d="M60 250c-14-100 20-150 90-150h110c70 0 96 60 84 150z" fill="#b5692a"/>
<path d="M76 240c-8-84 20-124 78-124h100c56 0 80 46 74 124z" fill="#d98f45"/>
<path d="M130 130c20 10 26 30 24 52M190 122c22 12 28 32 26 56M250 124c22 12 28 32 26 54" fill="none" stroke="#f6d7a6" stroke-width="12" stroke-linecap="round" />
<path d="M40 250h320v14H40z" fill="#8a5a34"/>
</svg>
~~~

~~~svg images/orange.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
<rect x="0" y="0" width="400" height="300" fill="#d9ecc9"/>
<path d="M0 220h400v80H0z" fill="#b4d49a"/>
<circle cx="120" cy="170" r="52" fill="#f08a1c"/><circle cx="104.4" cy="151.8" r="11.4" fill="#ffc06b"/>
<circle cx="206" cy="150" r="60" fill="#f08a1c"/><circle cx="188" cy="129" r="13.2" fill="#ffc06b"/>
<circle cx="290" cy="176" r="50" fill="#f08a1c"/><circle cx="275" cy="158.5" r="11" fill="#ffc06b"/>
<path d="M206 92c20-40 60-40 84-30-14 30-50 44-84 30z" fill="#3b8a3f"/>
<path d="M206 92v-14" fill="none" stroke="#6d4a2c" stroke-width="7" stroke-linecap="round" />
<g transform="translate(250 232)"><circle cx="0" cy="0" r="42" fill="#f08a1c"/><circle cx="0" cy="0" r="35" fill="#fff1d6"/><g transform="rotate(0)"><path d="M0-3L-13-29a30 30 0 0 1 26 0z" fill="#f5a33c"/></g><g transform="rotate(60)"><path d="M0-3L-13-29a30 30 0 0 1 26 0z" fill="#f5a33c"/></g><g transform="rotate(120)"><path d="M0-3L-13-29a30 30 0 0 1 26 0z" fill="#f5a33c"/></g><g transform="rotate(180)"><path d="M0-3L-13-29a30 30 0 0 1 26 0z" fill="#f5a33c"/></g><g transform="rotate(240)"><path d="M0-3L-13-29a30 30 0 0 1 26 0z" fill="#f5a33c"/></g><g transform="rotate(300)"><path d="M0-3L-13-29a30 30 0 0 1 26 0z" fill="#f5a33c"/></g></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<path d="M4 0h56a4 4 0 0 1 4 4v56a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#ffd91a"/>
<path d="M12 26h40l-5 28H17z" fill="#c8102e"/>
<path d="M22 28c0-10 4-16 10-16s10 6 10 16" fill="none" stroke="#c8102e" stroke-width="5" stroke-linecap="round" />
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[icon-sprite.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[icon-sprite]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd icon-sprite
ni css/icons.css
code .
~~~

~~~bash
cd icon-sprite
touch css/icons.css
code .
~~~

**٣. نضّف واجمع.** من نفس الفولدر:

~~~bash
npx svgo@4.0.0 -f icons/raw -o icons/clean --config svgo.config.mjs
node build-sprite.js
~~~

آخر سطر لازم يقول [[10 symbols, images/icons.svg = 2381 bytes]]. افتح أيقونة من [[icons/raw]] وأختها من [[icons/clean]] جنب بعض وشوف إيه اللي راح.

**٤. شغّل سيرفر قبل ما تفتح الصفحة:** [[npx serve .]] وافتح اللينك اللي يطلعلك. بدبل كليك الأيقونات مش هتترسم أبدًا، والسبب في الحل.

**٥. حط أول أيقونة:** [[<use href="images/icons.svg#i-home"></use>]] مكان [[<!-- home -->]]. لو ظهرت كمّل الباقي، وبعدها [[css/icons.css]]. وبعد ما تخلص افتح الحل.`,
          done: R`في الصفحة ١٧ [[<use>]] من ١٠ أيقونات، ولو دوّرت في [[index.html]] على [[<path]] مش هتلاقي ولا واحد. والمقاسات 16 و 24 و 48. ولو غيّرت [[color]] على [[.icons--big]] من DevTools الأربع أيقونات بيتلوّنوا مع بعض. وفي Network ملف أيقونات واحد بس: [[icons.svg]].`,
          sol: R`~~~css css/icons.css
/* one rule for every icon: the size is a variable, the colour is whatever color the parent has */
.icon { width: var(--size, 24px); height: var(--size, 24px); color: inherit; }

.icons--small { --size: 16px; color: #fff; }                      /* the menu and the footer */
.icons--mid   { --size: 24px; }
.icons--mid button { color: #0b6b3a; }                            /* the buttons: icon, word and border together */
.icons--big   { --size: 48px; color: #c8102e; }                   /* the four reasons */
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سوبر الحي: عروض الخميس</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/icons.css">
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="44" height="44">سوبر الحي</p>
  <nav class="menu icons--small" aria-label="الأقسام">
    <a href="#top"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-home"></use></svg><span>الرئيسية</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-search"></use></svg><span>دوّر</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-heart"></use></svg><span>المفضّلة</span></a>
    <a href="#card"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-user"></use></svg><span>حسابي</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-cart"></use></svg><span>السلة</span></a>
  </nav>
</header>

<main id="top">
  <section class="hero">
    <div>
      <h1>عروض الخميس بدأت</h1>
      <p>خضار الصبح، وعيش سخن الساعة ٧، والتوصيل ببلاش لحد باب البيت.</p>
      <a class="btn" href="#offers">شوف العروض</a>
    </div>
    <img src="images/shop.svg" alt="شنطة مشتريات حمرا فيها عيش ولبن وخضار" width="640" height="420">
  </section>

  <section class="offers" id="offers" aria-labelledby="offers-t">
    <h2 id="offers-t">أربع حاجات بنص التمن</h2>
    <ul class="shelf icons--mid">
      <li><img src="images/tomato.svg" alt="" width="400" height="300"><h3>طماطم بلدي</h3><p class="tag"><b>١٢</b> ج الكيلو</p><button type="button"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/milk.svg" alt="" width="400" height="300"><h3>لبن كامل الدسم</h3><p class="tag"><b>٢٨</b> ج اللتر</p><button type="button"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/bread.svg" alt="" width="400" height="300"><h3>عيش توست</h3><p class="tag"><b>٢٠</b> ج الكيس</p><button type="button"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/orange.svg" alt="" width="400" height="300"><h3>برتقال عصير</h3><p class="tag"><b>١٥</b> ج الكيلو</p><button type="button"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
    </ul>
  </section>

  <section class="why" id="card" aria-labelledby="why-t">
    <h2 id="why-t">ليه جيرانك بيطلبوا مننا</h2>
    <ul class="icons--big">
      <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-clock"></use></svg><h3>في ساعة</h3><p>من أول ما تأكّد الطلب لحد الباب.</p></li>
      <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-phone"></use></svg><h3>بالتليفون</h3><p>لو مش عايز تطلب من الموقع، كلّمنا.</p></li>
      <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-star"></use></svg><h3>نقط على كل فاتورة</h3><p>كل ١٠٠ جنيه بنقطة، والنقطة بجنيه.</p></li>
      <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-bell"></use></svg><h3>رسالة كل خميس</h3><p>بالعروض الجديدة قبل ما تنزل المحل.</p></li>
    </ul>
  </section>
</main>

<footer class="end icons--small">
  <p><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-home"></use></svg><span>٧ شارع السوق، على الناصية</span></p>
  <p><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-phone"></use></svg><a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  <p><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-mail"></use></svg><a href="mailto:hi@example.com">hi@example.com</a></p>
  <p><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-clock"></use></svg><span>كل يوم من ٧ الصبح لـ ١٢ بالليل</span></p>
</footer>
</body>
</html>
~~~

~~~svg images/icons.svg
<svg xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-bell" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 16v-5c0-3.5 2.5-6 6-6s6 2.5 6 6v5l2 2H4Zm4 5h4"/></symbol>
  <symbol id="i-cart" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 4h3l2 11h11l2-8H7"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></g></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20c-7-5-9-8-9-11.5C3 6 5 4 7.5 4c2 0 3.5 1.5 4.5 3 1-1.5 2.5-3 4.5-3C19 4 21 6 21 8.5 21 12 19 15 12 20"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10"/><path d="M10 21v-6h4v6"/></g></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="m3 7 9 6 9-6"/></g></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3h4l2 5-2.5 1.5c1 2.5 3.5 5 6 6L16 13l5 2v4c0 1-1 2-2 2-9 0-16-7-16-16 0-1 1-2 2-2"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></g></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 3 2.7 5.5 5.8.8-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.8-.8Z"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/></g></symbol>
</svg>
~~~

~~~view 760 640 النشرة (الـ sprite جوه الصفحة عشان المعاينة)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سوبر الحي: عروض الخميس</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/icons.css">
</head>
<body>
<svg width="0" height="0" style="position: absolute" aria-hidden="true">
  <symbol id="i-bell" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 16v-5c0-3.5 2.5-6 6-6s6 2.5 6 6v5l2 2H4Zm4 5h4"/></symbol>
  <symbol id="i-cart" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 4h3l2 11h11l2-8H7"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></g></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20c-7-5-9-8-9-11.5C3 6 5 4 7.5 4c2 0 3.5 1.5 4.5 3 1-1.5 2.5-3 4.5-3C19 4 21 6 21 8.5 21 12 19 15 12 20"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10"/><path d="M10 21v-6h4v6"/></g></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="m3 7 9 6 9-6"/></g></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3h4l2 5-2.5 1.5c1 2.5 3.5 5 6 6L16 13l5 2v4c0 1-1 2-2 2-9 0-16-7-16-16 0-1 1-2 2-2"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></g></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 3 2.7 5.5 5.8.8-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.8-.8Z"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/></g></symbol>
</svg>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="44" height="44">سوبر الحي</p>
  <nav class="menu icons--small" aria-label="الأقسام">
    <a href="#top"><svg class="icon" aria-hidden="true"><use href="#i-home"></use></svg><span>الرئيسية</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg><span>دوّر</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg><span>المفضّلة</span></a>
    <a href="#card"><svg class="icon" aria-hidden="true"><use href="#i-user"></use></svg><span>حسابي</span></a>
    <a href="#offers"><svg class="icon" aria-hidden="true"><use href="#i-cart"></use></svg><span>السلة</span></a>
  </nav>
</header>

<main id="top">
  <section class="hero">
    <div>
      <h1>عروض الخميس بدأت</h1>
      <p>خضار الصبح، وعيش سخن الساعة ٧، والتوصيل ببلاش لحد باب البيت.</p>
      <a class="btn" href="#offers">شوف العروض</a>
    </div>
    <img src="images/shop.svg" alt="شنطة مشتريات حمرا فيها عيش ولبن وخضار" width="640" height="420">
  </section>

  <section class="offers" id="offers" aria-labelledby="offers-t">
    <h2 id="offers-t">أربع حاجات بنص التمن</h2>
    <ul class="shelf icons--mid">
      <li><img src="images/tomato.svg" alt="" width="400" height="300"><h3>طماطم بلدي</h3><p class="tag"><b>١٢</b> ج الكيلو</p><button type="button"><svg class="icon" aria-hidden="true"><use href="#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/milk.svg" alt="" width="400" height="300"><h3>لبن كامل الدسم</h3><p class="tag"><b>٢٨</b> ج اللتر</p><button type="button"><svg class="icon" aria-hidden="true"><use href="#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/bread.svg" alt="" width="400" height="300"><h3>عيش توست</h3><p class="tag"><b>٢٠</b> ج الكيس</p><button type="button"><svg class="icon" aria-hidden="true"><use href="#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
      <li><img src="images/orange.svg" alt="" width="400" height="300"><h3>برتقال عصير</h3><p class="tag"><b>١٥</b> ج الكيلو</p><button type="button"><svg class="icon" aria-hidden="true"><use href="#i-cart"></use></svg><span>زوّد للسلة</span></button></li>
    </ul>
  </section>

  <section class="why" id="card" aria-labelledby="why-t">
    <h2 id="why-t">ليه جيرانك بيطلبوا مننا</h2>
    <ul class="icons--big">
      <li><svg class="icon" aria-hidden="true"><use href="#i-clock"></use></svg><h3>في ساعة</h3><p>من أول ما تأكّد الطلب لحد الباب.</p></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-phone"></use></svg><h3>بالتليفون</h3><p>لو مش عايز تطلب من الموقع، كلّمنا.</p></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg><h3>نقط على كل فاتورة</h3><p>كل ١٠٠ جنيه بنقطة، والنقطة بجنيه.</p></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg><h3>رسالة كل خميس</h3><p>بالعروض الجديدة قبل ما تنزل المحل.</p></li>
    </ul>
  </section>
</main>

<footer class="end icons--small">
  <p><svg class="icon" aria-hidden="true"><use href="#i-home"></use></svg><span>٧ شارع السوق، على الناصية</span></p>
  <p><svg class="icon" aria-hidden="true"><use href="#i-phone"></use></svg><a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  <p><svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg><a href="mailto:hi@example.com">hi@example.com</a></p>
  <p><svg class="icon" aria-hidden="true"><use href="#i-clock"></use></svg><span>كل يوم من ٧ الصبح لـ ١٢ بالليل</span></p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** نشرة حمرا وصفرا، وفوق قايمة بخمس أيقونات بيضا صغيرة، وعلى كل زرار «زوّد للسلة» سلة خضرا، وتحت أربع أيقونات حمرا كبيرة.

**svgo شال إيه:** سطر [[<?xml?>]]، والـ comment، وبيانات البرنامج ([[sodipodi:namedview]])، والـ [[id]] اللي محدش بيستعمله. وكتب الأرقام أقصر: [[M12.000 3.000 L14.700 8.500]] بقت [[m12 3 2.7 5.5]]. والعشرة نزلوا من 6608 بايت لـ 2663. والـ [[<title>]] بيسيبه لأن قارئ الشاشة ممكن يحتاجه، و [[build-sprite.js]] هو اللي بيشيله: هنا كل أيقونة جنبها كلمتها.

وفي [[svgo.config.mjs]] سطرين فوق التنضيف العادي:

- **[[convertColors]] بـ [[currentColor: true]]:** اللون الأسود الثابت بقى [[currentColor]]، يعني «لون الكلام بتاع اللي حواليّا». من غيره الأيقونة سودا مهما عملت في الـ CSS.
- **[[removeDimensions]]:** بيشيل [[width]] و [[height]] ويسيب الـ [[viewBox]]. والـ [[viewBox]] هو اللي بيخلي الرسمة تكبر وتصغر صح، و svgo 4 بيسيبه لوحده.

**[[<symbol>]] و [[<use>]]:** الـ [[<symbol>]] رسمة متخزّنة مبتظهرش لوحدها. و [[<use href="images/icons.svg#i-cart">]] معناها «ارسم اللي اسمه i-cart من الملف ده هنا». السلة ظاهرة ٥ مرات في الصفحة، ومرسومة مرة واحدة.

**اللون والمقاس من الأب:** [[.icons--mid button { color: … }]] بيلوّن الكلمة والحد والأيقونة مع بعض، لأن الأيقونة [[color: inherit]] ورسمتها [[currentColor]]. والمقاس متغيّر [[--size]] مكتوب مرة على المجموعة.

**ليه مش بتترسم بدبل كليك؟** Chrome بيمنع [[<use>]] إنه يقرا من ملف تاني والصفحة مفتوحة من [[file://]]. اتقاس عرض أول أيقونة: صفر من دبل كليك، و 12 من السيرفر. والمعاينة هنا كمان من غير ملفات جنبها، فالـ sprite محطوط جواها في أول الـ body.

~~~text الترمنال (آخر سطرين من svgo، وبعدها السكربت)
Done in 2 ms!
0.635 KiB - 59.5% = 0.257 KiB

10 symbols, images/icons.svg = 2381 bytes
~~~

| المكان | المقاس | اللون |
|---|---|---|
| القايمة والـ footer | 16×16 | rgb(255, 255, 255) |
| الزراير | 24×24 | rgb(11, 107, 58) |
| «ليه جيرانك» | 48×48 | rgb(200, 16, 46) |` },
        { lvl: "متوسط",
          dir: "tool-box",
          t: R`صندوق أدوات رسم بأيقونات SVG و tooltips`,
          site: 1,
          pic: "tool-box",
          what: R`«فرشة» تطبيق رسم (متخيل)، وشاشته جاهزة: اللوحة والألوان والطبقات. وناقصه أهم حاجة: شريط الأدوات. عليك الـ HTML بتاعه في [[index.html]] و [[css/toolbar.css]] و [[js/tools.js]]:
• ٦ زراير أيقونات: قلم، وأستيكة، وجردل لون، وكتابة، وأشكال، وتحريك اللوحة. الـ sprite موجود في أول الصفحة ([[#t-pen]] وإخواته).
• أداة واحدة شغالة بلون مختلف ([[aria-pressed]])، واسمها بيتكتب تحت اللوحة في [[#current]].
• tooltip باسم الأداة لما الماوس ييجي عليها أو الكيبورد يقف عليها، و Escape بيخفيه.
• الأسهم بتمشي بين الأدوات، و Tab بيدخل الشريط مرة واحدة (roving tabindex).
من دروس [[SVG]] و [[position: absolute]]، والكيبورد من وحدة Accessibility.`,
          tree: R`tool-box/ | فولدر التطبيق
  index.html | الشاشة كلها، وفي أولها الـ sprite. وانت بتكتب شريط الأدوات بس
  css/ | ملفات الشكل
    theme.css | الشاشة الغامقة واللوحة والألوان. جاهز ومتلمسهوش
    toolbar.css | الشريط والزرار والـ tooltip. انت اللي بتعمله | الشريط ده تقدر تاخده على أي تطبيق تاني
  js/ | السلوك
    tools.js | اختيار الأداة والكيبورد. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    bird.svg | الرسمة اللي على اللوحة
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه الشاشة والرسمة، وناقصه [[css/toolbar.css]] و [[js/tools.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فرشة: عصفور الصبح</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/toolbar.css">
<script src="js/tools.js" defer></script>
</head>
<body>
<!-- the sprite lives in the page: every drawing once, used by the buttons below -->
<svg width="0" height="0" class="sprite" aria-hidden="true">
  <symbol id="t-pen" viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></symbol>
  <symbol id="t-eraser" viewBox="0 0 24 24"><path d="M8 20h12"/><path d="M4 15 14 5l5 5-8 8H7z"/></symbol>
  <symbol id="t-fill" viewBox="0 0 24 24"><path d="M5 11 12 4l7 7-7 7z"/><path d="M19 15c0 2 1.5 3 1.5 4a1.5 1.5 0 0 1-3 0c0-1 1.5-2 1.5-4z"/></symbol>
  <symbol id="t-text" viewBox="0 0 24 24"><path d="M5 6V4h14v2"/><path d="M12 4v16"/><path d="M9 20h6"/></symbol>
  <symbol id="t-shape" viewBox="0 0 24 24"><rect x="3" y="11" width="9" height="9" rx="1"/><circle cx="16" cy="8" r="5"/></symbol>
  <symbol id="t-hand" viewBox="0 0 24 24"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M11 11V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2 7-6 7-3 0-5-2-7-6l-1-2a1.5 1.5 0 0 1 2.5-1.5L8 13"/></symbol>
</svg>

<header class="bar">
  <p class="logo"><img src="images/logo.svg" alt="" width="36" height="36">فرشة</p>
  <h1>عصفور الصبح</h1>
  <p class="saved">اتحفظت من دقيقة</p>
</header>

<main class="app">
  <section class="desk" aria-label="اللوحة">
    <!-- هنا شريط الأدوات: div.toolbar وجواه ٦ زراير -->
    <img class="paper" src="images/bird.svg" alt="عصفور أحمر واقف على فرع شجرة، والشمس طالعة" width="900" height="600">
    <p class="status" aria-live="polite">الأداة: <b id="current">قلم</b></p>
  </section>

  <aside class="side">
    <fieldset class="paint">
      <legend>اللون</legend>
      <label style="--c: #e4573d"><input type="radio" name="paint" checked><span>طوبي</span></label>
      <label style="--c: #ffb347"><input type="radio" name="paint"><span>برتقالي</span></label>
      <label style="--c: #4f9a6b"><input type="radio" name="paint"><span>أخضر ورق</span></label>
      <label style="--c: #8cc7b5"><input type="radio" name="paint"><span>أخضر مية</span></label>
      <label style="--c: #6b4430"><input type="radio" name="paint"><span>بني خشب</span></label>
      <label style="--c: #fdf4e3"><input type="radio" name="paint"><span>ورق</span></label>
    </fieldset>
    <section aria-labelledby="layers">
      <h2 id="layers">الطبقات</h2>
      <ol class="layers">
        <li><b>العصفور</b><span>٩ أشكال</span></li>
        <li><b>الفرع والورق</b><span>١٠ أشكال</span></li>
        <li><b>التل</b><span>شكلين</span></li>
        <li><b>السما</b><span>مقفولة</span></li>
      </ol>
    </section>
  </aside>
</main>
</body>
</html>
~~~

~~~css css/theme.css
/* فرشة: شاشة برنامج رسم. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --panel: #2b2d3a; --desk: #3d4052; --line: #52566c; --text: #f4f1ea; --soft: #c3c6d4; --coral: #ff6b57; --night: #1c1d27; }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--desk); color: var(--text); font: 1rem/1.7 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, p, ol { margin: 0; }
.sprite { position: absolute; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.5rem; padding: 0.6rem 1.25rem; background: var(--night); }
.logo { display: flex; align-items: center; gap: 0.6rem; color: var(--coral); font-size: 1.3rem; font-weight: 900; }
h1 { font-size: 1.05rem; font-weight: 600; }
.saved { margin-inline-start: auto; color: var(--soft); font-size: 0.9rem; }

.app { flex: 1; display: grid; }
@media (min-width: 60rem) { .app { grid-template-columns: minmax(0, 1fr) 17rem; } }
.desk { display: flex; flex-direction: column; align-items: center; gap: 1rem; padding: 1rem 0.65rem; overflow-x: clip; background: radial-gradient(var(--line) 1px, transparent 1.5px) 0 0 / 22px 22px; }
.paper { display: block; width: min(100%, 52rem); height: auto; margin-block: auto; border: 10px solid #fff; box-shadow: 0 18px 40px #0007; }
.status { align-self: stretch; margin: 0 -0.65rem -1rem; padding: 0.45rem 1.25rem; background: var(--night); color: var(--soft); }
.status b { color: var(--text); }

.side { display: grid; gap: 1.75rem; align-content: start; padding: 1.25rem; background: var(--panel); }
legend, h2 { padding: 0; font-size: 1.05rem; font-weight: 800; }
.paint { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin: 0; padding: 0; border: 0; }
.paint legend { margin-block-end: 0.6rem; }
.paint label { display: flex; align-items: center; gap: 0.5rem; padding: 0.35rem; font-size: 0.92rem; cursor: pointer; }
.paint input { appearance: none; flex: none; width: 1.7rem; height: 1.7rem; margin: 0; background: var(--c); border: 2px solid var(--panel); outline: 1px solid var(--line); }
.paint input:checked { outline: 3px solid var(--text); }
.paint input:focus-visible { outline: 3px solid var(--coral); outline-offset: 2px; }
.layers { display: grid; margin-block-start: 0.6rem; padding: 0; list-style: none; }
.layers li { display: flex; justify-content: space-between; padding: 0.6rem 0.75rem; border-block-start: 1px solid var(--line); }
.layers li:first-child { background: var(--desk); border-inline-start: 4px solid var(--coral); }
.layers span { color: var(--soft); font-size: 0.88rem; }
~~~

~~~svg images/bird.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="900" height="600">
<rect x="0" y="0" width="900" height="600" fill="#fdf4e3"/>
<circle cx="690" cy="150" r="84" fill="#ffb347"/>
<path d="M0 470q220-70 450-20t450-40v190H0z" fill="#bfe0d3"/>
<path d="M0 520q240-60 480-10t420-30v120H0z" fill="#8cc7b5"/>
<path d="M-10 430C200 380 420 420 640 380c90-16 180-60 270-50" fill="none" stroke="#6b4430" stroke-width="22" stroke-linecap="round" />
<path d="M560 396c40 50 90 60 130 66M250 398c-30-50-70-70-120-74" fill="none" stroke="#6b4430" stroke-width="12" stroke-linecap="round" />
<g transform="translate(700 466) rotate(20)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<g transform="translate(660 440) rotate(-40)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<g transform="translate(128 322) rotate(-150)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<g transform="translate(180 346) rotate(-60)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<g transform="translate(760 350) rotate(-50)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<g transform="translate(820 344) rotate(40)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<g transform="translate(330 404) rotate(60)"><path d="M0 0c14-24 48-30 70-10-20 26-48 28-70 10z" fill="#4f9a6b"/><path d="M4 0l54-10" fill="none" stroke="#2f6d49" stroke-width="3" stroke-linecap="round" /></g>
<path d="M390 390c-120-10-170-120-110-210 34-52 100-70 156-44 60 28 84 84 76 140-6 60-50 118-122 114z" fill="#e4573d"/>
<path d="M400 384c-70 0-108-50-96-110 40 30 100 30 140-6 24 60 4 116-44 116z" fill="#f8c9a0"/>
<path d="M300 210c60-10 110 30 110 90 0 26-10 50-26 66-60-20-110-80-84-156z" fill="#a93526"/>
<path d="M322 238c34 6 58 30 62 74M318 266c26 6 44 24 48 56" fill="none" stroke="#e4573d" stroke-width="6" stroke-linecap="round" />
<path d="M296 300l-150 74 30 12-24 30 170-50z" fill="#a93526"/>
<circle cx="440" cy="196" r="24" fill="#fff"/>
<circle cx="446" cy="196" r="13" fill="#2b2d3a"/>
<circle cx="451" cy="191" r="4" fill="#fff"/>
<path d="M502 190l66 14-62 34z" fill="#ffb347"/>
<path d="M502 212l64-8-60 34z" fill="#e08a1e"/>
<path d="M384 388v24M418 386v22" fill="none" stroke="#e08a1e" stroke-width="8" stroke-linecap="round" />
<path d="M392 142c-6-26-24-36-40-38M412 134c2-24-6-38-20-46" fill="none" stroke="#e4573d" stroke-width="9" stroke-linecap="round" />
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#ff6b57" rx="14"/>
<path d="M16 50c0-10 4-16 12-16l8 8c0 8-6 12-20 8z" fill="#fff"/>
<path d="M30 32L48 12c4-2 6 0 4 4L38 40z" fill="#2b2d3a"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tool-box.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[tool-box]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd tool-box
mkdir js
ni css/toolbar.css, js/tools.js
code .
~~~

~~~bash
cd tool-box
mkdir js
touch css/toolbar.css js/tools.js
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** اللوحة موجودة، ومكان الشريط فوقها فاضي. هتلاقيه في الملف comment مكتوب فيه «هنا شريط الأدوات».

**٤. زرار واحد الأول.** اكتب زرار القلم كامل: الأيقونة، والاسم المتخبي، والـ tooltip. ولما يظبط انسخه خمس مرات. والـ JS في الآخر.

**٥. سيب الماوس.** جرّب بالكيبورد بس: Tab، والأسهم، و Home و End و Escape. وبعدها افتح الحل.`,
          done: R`كل زرار ليه اسم يتقري. وأداة واحدة بس [[aria-pressed="true"]]. و Tab بيدخل الشريط مرة، والأسهم بتمشي جواه، والسهم **الشمال** هو اللي بيروح للي بعدها لأن الصفحة عربي. والـ tooltip بيظهر مع الماوس ومع الكيبورد وبيختفي بـ Escape. و axe صفر مشاكل، وعلى 320 مفيش scroll أفقي.`,
          sol: R`~~~css css/toolbar.css
.toolbar { display: inline-flex; gap: 0.25rem; padding: 0.35rem; border-radius: 0.9rem; background: #fff; box-shadow: 0 6px 18px #0005; }
.tool {
  position: relative;                 /* the tooltip is placed from the button */
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: 0.65rem;
  background: transparent;
  color: #4a4e63;                     /* the icon is stroke="currentColor" through the svg below */
  cursor: pointer;
}
.tool svg { width: 1.5rem; height: 1.5rem; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.tool:hover { background: #ecebf2; color: #1c1d27; }
.tool[aria-pressed="true"] { background: #1c1d27; color: #ff8a78; }   /* the active tool */
.tool:focus-visible { outline: 3px solid #ff6b57; outline-offset: 2px; }

/* the tooltip: the button's own name, under it, on hover and on keyboard focus */
.tool::after {
  content: attr(data-tip);
  position: absolute;
  top: calc(100% + 0.7rem);
  left: 50%;
  translate: -50% 0;
  z-index: 1;
  padding: 0.25rem 0.7rem;
  border-radius: 0.4rem;
  background: #1c1d27;
  color: #fff;
  font-size: 0.85rem;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s;
}
.tool:hover::after, .tool:focus-visible::after { opacity: 1; visibility: visible; }
.toolbar.tips-off .tool::after { opacity: 0; visibility: hidden; }    /* Escape hides it (tools.js) */
@media (prefers-reduced-motion: reduce) { .tool::after { transition: none; } }
~~~

~~~js js/tools.js
const bar = document.querySelector(".toolbar");
const tools = [...bar.querySelectorAll(".tool")];
const current = document.getElementById("current");

// one tool at a time: the pressed one is also the only one in the Tab order (roving tabindex)
function choose(btn, focus) {
  tools.forEach(t => {
    const on = t === btn;
    t.setAttribute("aria-pressed", String(on));
    t.tabIndex = on ? 0 : -1;
  });
  current.textContent = btn.dataset.tip;
  if (focus) btn.focus();
}
tools.forEach(t => t.addEventListener("click", () => choose(t, false)));

// arrows move between tools. In a right-to-left page the "next" tool is on the LEFT, so ArrowLeft goes forward
bar.addEventListener("keydown", e => {
  const i = tools.indexOf(document.activeElement);
  if (i < 0) return;
  const rtl = getComputedStyle(bar).direction === "rtl";
  const step = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key];
  if (step) { e.preventDefault(); choose(tools[(i + step + tools.length) % tools.length], true); }
  if (e.key === "Home") { e.preventDefault(); choose(tools[0], true); }
  if (e.key === "End") { e.preventDefault(); choose(tools[tools.length - 1], true); }
  if (e.key === "Escape") bar.classList.add("tips-off");           // WCAG 1.4.13: a tooltip can be dismissed
});
bar.addEventListener("pointermove", () => bar.classList.remove("tips-off"));
bar.addEventListener("focusin", () => bar.classList.remove("tips-off"));
~~~

~~~live 720 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فرشة: عصفور الصبح</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/toolbar.css">
<script src="js/tools.js" defer></script>
</head>
<body>
<!-- the sprite lives in the page: every drawing once, used by the buttons below -->
<svg width="0" height="0" class="sprite" aria-hidden="true">
  <symbol id="t-pen" viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></symbol>
  <symbol id="t-eraser" viewBox="0 0 24 24"><path d="M8 20h12"/><path d="M4 15 14 5l5 5-8 8H7z"/></symbol>
  <symbol id="t-fill" viewBox="0 0 24 24"><path d="M5 11 12 4l7 7-7 7z"/><path d="M19 15c0 2 1.5 3 1.5 4a1.5 1.5 0 0 1-3 0c0-1 1.5-2 1.5-4z"/></symbol>
  <symbol id="t-text" viewBox="0 0 24 24"><path d="M5 6V4h14v2"/><path d="M12 4v16"/><path d="M9 20h6"/></symbol>
  <symbol id="t-shape" viewBox="0 0 24 24"><rect x="3" y="11" width="9" height="9" rx="1"/><circle cx="16" cy="8" r="5"/></symbol>
  <symbol id="t-hand" viewBox="0 0 24 24"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M11 11V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2 7-6 7-3 0-5-2-7-6l-1-2a1.5 1.5 0 0 1 2.5-1.5L8 13"/></symbol>
</svg>

<header class="bar">
  <p class="logo"><img src="images/logo.svg" alt="" width="36" height="36">فرشة</p>
  <h1>عصفور الصبح</h1>
  <p class="saved">اتحفظت من دقيقة</p>
</header>

<main class="app">
  <section class="desk" aria-label="اللوحة">
    <div class="toolbar" role="toolbar" aria-label="أدوات الرسم">
      <button type="button" class="tool" aria-pressed="true" data-tip="قلم"><svg aria-hidden="true"><use href="#t-pen"></use></svg><span class="visually-hidden">قلم</span></button>
      <button type="button" class="tool" aria-pressed="false" data-tip="أستيكة" tabindex="-1"><svg aria-hidden="true"><use href="#t-eraser"></use></svg><span class="visually-hidden">أستيكة</span></button>
      <button type="button" class="tool" aria-pressed="false" data-tip="جردل لون" tabindex="-1"><svg aria-hidden="true"><use href="#t-fill"></use></svg><span class="visually-hidden">جردل لون</span></button>
      <button type="button" class="tool" aria-pressed="false" data-tip="كتابة" tabindex="-1"><svg aria-hidden="true"><use href="#t-text"></use></svg><span class="visually-hidden">كتابة</span></button>
      <button type="button" class="tool" aria-pressed="false" data-tip="أشكال" tabindex="-1"><svg aria-hidden="true"><use href="#t-shape"></use></svg><span class="visually-hidden">أشكال</span></button>
      <button type="button" class="tool" aria-pressed="false" data-tip="تحريك اللوحة" tabindex="-1"><svg aria-hidden="true"><use href="#t-hand"></use></svg><span class="visually-hidden">تحريك اللوحة</span></button>
    </div>
    <img class="paper" src="images/bird.svg" alt="عصفور أحمر واقف على فرع شجرة، والشمس طالعة" width="900" height="600">
    <p class="status" aria-live="polite">الأداة: <b id="current">قلم</b></p>
  </section>

  <aside class="side">
    <fieldset class="paint">
      <legend>اللون</legend>
      <label style="--c: #e4573d"><input type="radio" name="paint" checked><span>طوبي</span></label>
      <label style="--c: #ffb347"><input type="radio" name="paint"><span>برتقالي</span></label>
      <label style="--c: #4f9a6b"><input type="radio" name="paint"><span>أخضر ورق</span></label>
      <label style="--c: #8cc7b5"><input type="radio" name="paint"><span>أخضر مية</span></label>
      <label style="--c: #6b4430"><input type="radio" name="paint"><span>بني خشب</span></label>
      <label style="--c: #fdf4e3"><input type="radio" name="paint"><span>ورق</span></label>
    </fieldset>
    <section aria-labelledby="layers">
      <h2 id="layers">الطبقات</h2>
      <ol class="layers">
        <li><b>العصفور</b><span>٩ أشكال</span></li>
        <li><b>الفرع والورق</b><span>١٠ أشكال</span></li>
        <li><b>التل</b><span>شكلين</span></li>
        <li><b>السما</b><span>مقفولة</span></li>
      </ol>
    </section>
  </aside>
</main>
</body>
</html>
~~~

**هتشوف إيه:** تطبيق رسم غامق، وفي النص لوحة عليها عصفور أحمر، وفوقها شريط أبيض فيه ٦ أيقونات. القلم مضغوط: خلفيته غامقة وأيقونته برتقاني. وتحت اللوحة «الأداة: قلم».

**الأيقونة والاسم:** الأيقونة [[aria-hidden="true"]]، والاسم كلمة جوه الزرار بكلاس [[visually-hidden]]. فقارئ الشاشة بيقول «قلم، زرار، مضغوط». والـ [[data-tip]] نفس الكلمة، بس للعين.

**الـ sprite هنا جوه الصفحة:** فالـ [[<use href="#t-pen">]] بيشتغل بدبل كليك من غير سيرفر. ولو نفس الأيقونات في كذا صفحة، ملف لوحده أحسن عشان الكاش، زي مشروع «سوبر الحي».

**الـ tooltip سطر سطر:**

- [[.tool]] عليه [[position: relative]]، فالـ [[::after]] بيتحسب مكانه من الزرار.
- [[top: calc(100% + 0.7rem)]] يعني تحت الزرار بشوية، و [[left: 50%]] مع [[translate: -50% 0]] بيوسّطه مهما كان طول الكلمة.
- [[content: attr(data-tip)]] بيجيب الكلمة من الـ HTML.
- [[:hover]] ومعاها [[:focus-visible]]: اللي بالكيبورد لازم يشوف نفس اللي الماوس بيشوفه.
- Escape بيحط [[tips-off]] على الشريط. WCAG (بند 1.4.13) بيطلب إن الكلام اللي بيظهر مع الـ hover يتقفل من غير ما تحرّك الماوس.

**الشكل بيقرا من [[aria-pressed]]:** القاعدة [[.tool[aria-pressed="true"]]] هي اللي بتلوّن الأداة. مفيش كلاس تاني اسمه active، فمستحيل العين تشوف حاجة وقارئ الشاشة يقول غيرها.

**roving tabindex:** الأداة الشغالة [[tabindex="0"]] والباقي [[-1]]. فالـ Tab بيقف في الشريط مرة واحدة ويكمّل لغيره، بدل ما يعدّي على الستة. والتنقّل جواه بالأسهم، والـ JS بيقرا [[direction]] ويقرر أنهي سهم معناه «اللي بعده».

**الغلطة الشايعة:** تكتب الأسهم كأن الصفحة إنجليزي، فالسهم الشمال يروح يمين. جرّبها بالعربي دايمًا.

**ضغطات حقيقية في Chrome:**

| اللي اتداس | الأداة | الـ tooltip |
|---|---|---|
| Tab | قلم | ظاهر |
| السهم الشمال | أستيكة | ظاهر |
| End | تحريك اللوحة | ظاهر |
| السهم الشمال تاني | قلم، لفّت للأول | ظاهر |
| Escape | قلم | مستخبي |
| Tab | خرج من الشريط لاختيار اللون | مستخبي |
| كليك على «أشكال» | أشكال | |` },
        { lvl: "متوسط",
          dir: "restore-compare",
          t: R`قبل وبعد لترميم صور قديمة`,
          site: 1,
          pic: "restore-compare",
          what: R`«معمل ألبوم» بيرمّم الصور القديمة (متخيل)، وصفحته جاهزة. بس الصورتين «قبل» و «بعد» تحت بعض، وتحتهم slider مالوش لازمة. عليك [[css/compare.css]] و [[js/compare.js]]:
• الصورتين فوق بعض، و «بعد» مقصوصة بـ [[clip-path: inset()]] من متغيّر [[--pos]].
• الـ range شفاف وعلى قد الصورة كلها، فالسحب من أي مكان بيحرّك الخط، والكيبورد شغال لوحده.
• «قبل» تبقى باهتة بـ [[filter: grayscale(0.85) sepia(0.25)]].
• [[touch-action: pan-y]] عشان الصفحة تفضل تنزل وصباعك على الصورة.
• قارئ الشاشة يسمع جملة مفهومة بدل رقم.
بيجمع [[object-fit]] و [[position: absolute]].`,
          tree: R`restore-compare/ | فولدر الموقع
  index.html | الصفحة كلها. جاهزة ومتغيّرش فيها حاجة
  css/ | ملفات الشكل
    theme.css | صفحة الألبوم السودا. جاهز ومتلمسهوش
    compare.css | المقارنة بس. انت اللي بتعمله | لوحده عشان يتنقل على أي موقع فيه قبل وبعد
  js/ | السلوك
    compare.js | بينقل قيمة الـ slider للـ CSS. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    before.svg | الشارع قبل الترميم: خدوش وركن مقطوع | نفس مقاس after بالظبط، وإلا الخط هيبان مكسور
    after.svg | نفس الشارع بعد الترميم
    girl.svg | صور الألبوم التانية: دي و boat و shop
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/compare.css]] و [[js/compare.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معمل ألبوم: ترميم الصور القديمة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/compare.css">
<script src="js/compare.js" defer></script>
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="44" height="44">معمل ألبوم</p>
  <nav aria-label="أقسام الصفحة"><a href="#work">الصورة</a><a href="#steps">بنعملها إزاي</a><a href="#more">من الألبوم</a></nav>
</header>

<main>
  <div class="lead">
    <h1>رجّعنا شارع الترام</h1>
    <p>الصورة دي فضلت أربعين سنة في علبة جزمة. اسحب الخط (أو استخدم الأسهم) وشوف اللي كان تحت الخدوش.</p>
  </div>

  <!-- the comparison always reads left to right: «قبل» on the left, in any language -->
  <figure class="compare" id="work" dir="ltr" style="--pos: 50%">
    <img class="compare__before" src="images/before.svg" alt="الصورة قبل الترميم: باهتة ومخدوشة وركنها مقطوع" width="1200" height="800">
    <img class="compare__after" src="images/after.svg" alt="نفس الصورة بعد الترميم: ترام أحمر في شارع بلكونات" width="1200" height="800">
    <span class="tag tag--before">قبل</span>
    <span class="tag tag--after">بعد</span>
    <input class="compare__range" type="range" min="0" max="100" value="50" aria-label="مكان الخط بين قبل وبعد">
  </figure>
  <p class="pencil">شارع الترام، قدام محل الفاكهة. من ألبوم الحاج سمير.</p>

  <section class="steps" id="steps" aria-labelledby="steps-t">
    <h2 id="steps-t">من العلبة للبرواز</h2>
    <ol>
      <li><h3>بننضّف الورق</h3><p>فرشة ناعمة وهوا بارد. مفيش مية بتلمس الصورة.</p></li>
      <li><h3>بنصوّرها</h3><p>سكان بدقة عالية، والأصل بيرجعلك زي ما جه.</p></li>
      <li><h3>بنرمّم النسخة</h3><p>الخدوش الأول، وبعدها الحتت الناقصة، وآخر حاجة الألوان.</p></li>
      <li><h3>بتوافق عليها</h3><p>بتشوف قبل وبعد زي ما شفت فوق، ومبتدفعش غير لما ترضى.</p></li>
    </ol>
  </section>

  <section class="more" id="more" aria-labelledby="more-t">
    <h2 id="more-t">لسه على الترابيزة</h2>
    <div class="prints">
      <figure><img src="images/girl.svg" alt="بنت بضفيرتين وفيونكتين" width="300" height="380" loading="lazy"><figcaption>أول يوم مدرسة</figcaption></figure>
      <figure><img src="images/boat.svg" alt="اتنين صيادين في مركب شراع" width="380" height="300" loading="lazy"><figcaption>عمّي وصاحبه</figcaption></figure>
      <figure><img src="images/shop.svg" alt="راجل واقف على باب دكان بقالة" width="380" height="300" loading="lazy"><figcaption>دكان جدّي</figcaption></figure>
    </div>
  </section>
</main>

<footer class="end"><p>معمل ألبوم، الدور الأول فوق محل الساعات. بنستلم الصور من السبت للخميس.</p></footer>
</body>
</html>
~~~

~~~css css/theme.css
/* معمل ألبوم: صفحة ألبوم سودا، وصور متثبّتة بأركان. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --page: #1f1d1b; --lift: #2d2a27; --ivory: #f3ead6; --soft: #cfc3a8; --gold: #d8b36a; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--page); color: var(--ivory); font: 1.0625rem/1.8 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, h3, p, ol, figure { margin: 0; }
img { max-width: 100%; height: auto; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--gold); outline-offset: 4px; }
.top, main, .end { padding-inline: max(1rem, calc(50% - 32rem)); }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem 2rem; padding-block: 0.9rem; background: var(--ivory); color: var(--page); }
.logo { display: flex; align-items: center; gap: 0.7rem; font-size: 1.35rem; font-weight: 800; }
.logo img { border: 2px solid var(--page); border-radius: 10px; }
.top nav { display: flex; gap: 1.5rem; }
.top a { font-weight: 600; text-underline-offset: 6px; }
.top :focus-visible { outline-color: #8a5a12; }

.lead { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr)); gap: 0.5rem 3rem; align-items: end; padding-block: 2.25rem 1.75rem; }
h1 { font-size: clamp(2.2rem, 1.4rem + 3.6vw, 4rem); font-weight: 300; line-height: 1.2; }
.lead p { color: var(--soft); }

.compare { border: 14px solid #fbf6ea; box-shadow: 0 20px 50px #000a; }
.pencil { margin-block: 1rem 3.5rem; color: var(--gold); font-size: 1.2rem; text-align: center; }

h2 { font-size: clamp(1.6rem, 1.2rem + 1.4vw, 2.2rem); font-weight: 300; }
.steps { margin-inline: calc(50% - 50vw); padding: 3rem max(1rem, calc(50vw - 32rem)); background: var(--lift); }
.steps ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(13.5rem, 100%), 1fr)); gap: 1.5rem 2rem; margin-block-start: 1.25rem; padding: 0; list-style: none; counter-reset: step; }
.steps li { counter-increment: step; }
.steps li::before { content: counter(step, arabic-indic); display: block; color: var(--gold); font-size: 3rem; font-weight: 300; line-height: 1.2; }
.steps h3 { font-size: 1.2rem; }
.steps p { color: var(--soft); }
body { overflow-x: clip; }

.more { padding-block: 3rem; }
.prints { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2.5rem 3.5rem; margin-block-start: 2rem; }
.prints figure { flex: 0 1 16rem; padding: 0.75rem 0.75rem 0; background: #fbf6ea; color: var(--page); rotate: -2deg; box-shadow: 0 12px 30px #0008; }
.prints figure:nth-child(2) { rotate: 1.5deg; }
.prints figure:nth-child(3) { rotate: -1deg; }
.prints img { display: block; width: 100%; filter: sepia(0.35); }
.prints figcaption { padding-block: 0.5rem 0.7rem; font-size: 0.98rem; text-align: center; }
.end { padding-block: 1.5rem; border-block-start: 1px solid #4a4540; color: var(--soft); }
~~~

~~~svg images/before.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#8cc6da"/><stop offset="1" stop-color="#e8f1e2"/></linearGradient><rect x="0" y="0" width="1200" height="800" fill="url(#s)"/>
<path d="M880 130q50-44 110 0 60-20 90 20H850q0-20 30-20z" fill="#fff" opacity="0.9"/>
<rect x="0" y="150" width="330" height="520" fill="#e0a86a"/>
<rect x="0" y="150" width="330" height="24" fill="#b87a40"/>
<rect x="40" y="220" width="86" height="120" fill="#4a5a6e"/>
<rect x="46" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="86" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="26" y="312" width="114" height="8" fill="#7a4a24"/>
<path d="M30 316v36M43 316v36M56 316v36M69 316v36M82 316v36M95 316v36M108 316v36M121 316v36M134 316v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="26" y="352" width="114" height="8" fill="#7a4a24"/>
<rect x="40" y="390" width="86" height="120" fill="#4a5a6e"/>
<rect x="46" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="86" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="26" y="482" width="114" height="8" fill="#7a4a24"/>
<path d="M30 486v36M43 486v36M56 486v36M69 486v36M82 486v36M95 486v36M108 486v36M121 486v36M134 486v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="26" y="522" width="114" height="8" fill="#7a4a24"/>
<rect x="200" y="220" width="86" height="120" fill="#4a5a6e"/>
<rect x="206" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="246" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="186" y="312" width="114" height="8" fill="#7a4a24"/>
<path d="M190 316v36M203 316v36M216 316v36M229 316v36M242 316v36M255 316v36M268 316v36M281 316v36M294 316v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="186" y="352" width="114" height="8" fill="#7a4a24"/>
<rect x="200" y="390" width="86" height="120" fill="#4a5a6e"/>
<rect x="206" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="246" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="186" y="482" width="114" height="8" fill="#7a4a24"/>
<path d="M190 486v36M203 486v36M216 486v36M229 486v36M242 486v36M255 486v36M268 486v36M281 486v36M294 486v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="186" y="522" width="114" height="8" fill="#7a4a24"/>
<rect x="330" y="230" width="270" height="440" fill="#c96a4e"/>
<rect x="330" y="230" width="270" height="22" fill="#8f3f2b"/>
<rect x="358" y="290" width="86" height="120" fill="#4a5a6e"/>
<rect x="364" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="404" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="344" y="382" width="114" height="8" fill="#5d2618"/>
<path d="M348 386v36M361 386v36M374 386v36M387 386v36M400 386v36M413 386v36M426 386v36M439 386v36M452 386v36" fill="none" stroke="#5d2618" stroke-width="4" stroke-linecap="round" />
<rect x="344" y="422" width="114" height="8" fill="#5d2618"/>
<rect x="478" y="290" width="86" height="120" fill="#4a5a6e"/>
<rect x="484" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="524" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="464" y="382" width="114" height="8" fill="#5d2618"/>
<path d="M468 386v36M481 386v36M494 386v36M507 386v36M520 386v36M533 386v36M546 386v36M559 386v36M572 386v36" fill="none" stroke="#5d2618" stroke-width="4" stroke-linecap="round" />
<rect x="464" y="422" width="114" height="8" fill="#5d2618"/>
<rect x="860" y="190" width="340" height="480" fill="#dcc69a"/>
<rect x="860" y="190" width="340" height="22" fill="#a88c56"/>
<rect x="900" y="250" width="86" height="120" fill="#4a5a6e"/>
<rect x="906" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="946" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="886" y="342" width="114" height="8" fill="#7d6438"/>
<path d="M890 346v36M903 346v36M916 346v36M929 346v36M942 346v36M955 346v36M968 346v36M981 346v36M994 346v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="886" y="382" width="114" height="8" fill="#7d6438"/>
<rect x="900" y="410" width="86" height="120" fill="#4a5a6e"/>
<rect x="906" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="946" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="886" y="502" width="114" height="8" fill="#7d6438"/>
<path d="M890 506v36M903 506v36M916 506v36M929 506v36M942 506v36M955 506v36M968 506v36M981 506v36M994 506v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="886" y="542" width="114" height="8" fill="#7d6438"/>
<rect x="1060" y="250" width="86" height="120" fill="#4a5a6e"/>
<rect x="1066" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="1106" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="1046" y="342" width="114" height="8" fill="#7d6438"/>
<path d="M1050 346v36M1063 346v36M1076 346v36M1089 346v36M1102 346v36M1115 346v36M1128 346v36M1141 346v36M1154 346v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="1046" y="382" width="114" height="8" fill="#7d6438"/>
<rect x="1060" y="410" width="86" height="120" fill="#4a5a6e"/>
<rect x="1066" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="1106" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="1046" y="502" width="114" height="8" fill="#7d6438"/>
<path d="M1050 506v36M1063 506v36M1076 506v36M1089 506v36M1102 506v36M1115 506v36M1128 506v36M1141 506v36M1154 506v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="1046" y="542" width="114" height="8" fill="#7d6438"/>
<rect x="600" y="330" width="260" height="340" fill="#7fa08a"/>
<rect x="600" y="330" width="260" height="18" fill="#4e7059"/>
<path d="M632 387.5h28v55h-28zM688 387.5h28v55h-28zM744 387.5h28v55h-28zM800 387.5h28v55h-28z" fill="#eef0dc"/>
<rect x="330" y="520" width="270" height="150" fill="#5d2618"/>
<rect x="346" y="560" width="150" height="110" fill="#f3dfae"/>
<rect x="510" y="560" width="74" height="110" fill="#3a1a12"/>
<path d="M330 520h270v34a22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0z" fill="#f1e3c0"/>
<path d="M375 520h45v34a22 22 0 0 1-45 0zM465 520h45v34a22 22 0 0 1-45 0zM555 520h45v34a22 22 0 0 1-45 0z" fill="#b23a2a"/>
<circle cx="366" cy="640" r="15" fill="#d9482f"/>
<circle cx="400" cy="640" r="15" fill="#e8a13a"/>
<circle cx="434" cy="640" r="15" fill="#6f9a4a"/>
<circle cx="468" cy="640" r="15" fill="#d9482f"/>
<rect x="352" y="650" width="140" height="20" fill="#8a5a2c"/>
<rect x="0" y="670" width="1200" height="130" fill="#a79a84"/>
<rect x="0" y="670" width="1200" height="12" fill="#cfc4ae"/>
<path d="M0 752H1200M0 776H1200" fill="none" stroke="#6e6350" stroke-width="6" stroke-linecap="round" />
<g transform="translate(700 742)"><rect x="-20" y="-190" width="330" height="170" fill="#a8322a" rx="14"/><rect x="-20" y="-110" width="330" height="16" fill="#f3dfae"/><rect x="-20" y="-190" width="330" height="18" fill="#f3dfae" rx="8"/><rect x="-6" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="56" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="118" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="180" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="242" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="118" y="-164" width="50" height="144" fill="#7e221c"/><rect x="-2" y="-86" width="80" height="40" fill="#f3dfae" rx="4"/><path d="M10-66h56" fill="none" stroke="#a8322a" stroke-width="8" stroke-linecap="round" /><circle cx="40" cy="-14" r="24" fill="#2b2320"/><circle cx="250" cy="-14" r="24" fill="#2b2320"/><circle cx="40" cy="-14" r="9" fill="#a79a84"/><circle cx="250" cy="-14" r="9" fill="#a79a84"/><path d="M145-190l-40-50M145-190l40-50M80-240h130" fill="none" stroke="#2b2320" stroke-width="6" stroke-linecap="round" /></g>
<path d="M0 500H1200" fill="none" stroke="#2b2320" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<g transform="translate(630 700) scale(1.5)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#2f3a34"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#2f3a34"/></g>
<g transform="translate(250 760) scale(1.7)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#2f5d7c"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(300 764) scale(1.15)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d9482f"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(560 756) scale(1.65)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#f1e3c0"/><circle cx="0" cy="-98" r="13" fill="#8d5a3a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/><rect x="-15" y="-118" width="30" height="10" fill="#8f2219"/></g>
<g transform="translate(130 762)"><rect x="-44" y="-66" width="88" height="46" fill="#8a5a2c" rx="4"/><rect x="-52" y="-74" width="104" height="12" fill="#6b4320" rx="4"/><circle cx="-26" cy="-10" r="15" fill="#3a2a18"/><circle cx="26" cy="-10" r="15" fill="#3a2a18"/><circle cx="-26" cy="-80" r="10" fill="#e8a13a"/><circle cx="-6" cy="-80" r="10" fill="#e8a13a"/><circle cx="14" cy="-80" r="10" fill="#e8a13a"/><circle cx="32" cy="-80" r="10" fill="#e8a13a"/></g>
<rect x="0" y="0" width="1200" height="800" fill="#e9dcc0" opacity=".34"/>
<path d="M0 0h210L0 160z" fill="#f7f1e2"/>
<path d="M210 0L0 160l40-6 60-52 30 4 60-60z" fill="#d9c9a4"/>
<path d="M1200 800h-150l40-70 60-20 50-60z" fill="#f7f1e2"/>
<path d="M420 0l26 34l38 29l7 61l37 63l-14 55l37 31l37 8l32 57l-19 85M780 0l11 82l35 52l0 52l24 49l17 27l-6 68l12 15l-19 14M1010 200l41 76l-2 7l-19 64l15 25l-0 5" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" />
<path d="M0 430q300 16 600-4t600 10" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<path d="M517 250l-6 18M727 258l6 45M1029 723l0 11M342 77l-5 12M464 93l6 29M607 501l-2 10M39 404l-5 43M48 722l-3 26M740 737l-3 52M1183 588l6 25M791 123l7 41M870 237l2 49M576 510l2 21M1039 784l5 11M511 292l5 24M586 456l-1 33M818 690l-6 45M682 441l-3 52M19 694l-5 33M174 386l-4 17M605 356l-1 33M794 371l-4 31M1123 145l6 36M667 555l-2 51M627 570l-6 20M462 699l-3 42M810 650l-6 22M1184 94l-1 30M342 400l6 44M805 690l3 38M1062 104l-2 20M564 362l0 24M630 496l-4 43M912 55l-3 22M231 302l4 44M84 665l-2 58M967 313l0 51M1062 472l-6 18M754 585l3 17M449 794l-3 45M189 161l1 25M199 411l1 19M166 641l6 30M1043 15l-2 27M204 613l1 11M912 283l5 13M1078 659l-4 39M905 46l-4 50M614 280l6 16M1175 191l-1 17M355 507l6 41M143 495l-1 54M1189 788l-4 54M1103 610l-5 51M825 753l-5 24M1033 299l-6 14M328 68l6 57M760 525l4 37M975 387l-7 22M1083 25l-5 42" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>
<path d="M1140 529h.1M203 591h.1M621 336h.1M43 716h.1M488 365h.1M1031 563h.1M192 720h.1M574 702h.1M582 426h.1M943 672h.1M998 71h.1M663 502h.1M69 592h.1M532 713h.1M534 683h.1M852 407h.1M374 419h.1M1118 776h.1M876 223h.1M972 720h.1M29 355h.1M788 596h.1M391 749h.1M435 355h.1M1049 113h.1M150 190h.1M1071 706h.1M1089 612h.1M209 350h.1M770 795h.1M985 655h.1M1173 472h.1M1070 235h.1M889 491h.1M892 223h.1M14 588h.1M679 320h.1M120 668h.1M1072 341h.1M51 654h.1M862 182h.1M443 724h.1M384 567h.1M486 584h.1M101 576h.1M773 547h.1M911 720h.1M269 455h.1M189 273h.1M314 36h.1M551 552h.1M1094 374h.1M519 100h.1M270 331h.1M35 399h.1M986 245h.1M204 8h.1M626 460h.1M620 59h.1M29 242h.1M146 385h.1M280 348h.1M1152 683h.1M703 86h.1M614 54h.1M921 276h.1M683 496h.1M297 638h.1M81 692h.1M325 30h.1" stroke="#5a4526" stroke-width="7" stroke-linecap="round" opacity=".45"/>
<circle cx="960" cy="610" r="110" fill="none" stroke="#8a6a35" stroke-width="16" opacity=".35"/>
<circle cx="960" cy="610" r="102" fill="#8a6a35" opacity="0.14"/>
</svg>
~~~

~~~svg images/after.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#8cc6da"/><stop offset="1" stop-color="#e8f1e2"/></linearGradient><rect x="0" y="0" width="1200" height="800" fill="url(#s)"/>
<path d="M880 130q50-44 110 0 60-20 90 20H850q0-20 30-20z" fill="#fff" opacity="0.9"/>
<rect x="0" y="150" width="330" height="520" fill="#e0a86a"/>
<rect x="0" y="150" width="330" height="24" fill="#b87a40"/>
<rect x="40" y="220" width="86" height="120" fill="#4a5a6e"/>
<rect x="46" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="86" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="26" y="312" width="114" height="8" fill="#7a4a24"/>
<path d="M30 316v36M43 316v36M56 316v36M69 316v36M82 316v36M95 316v36M108 316v36M121 316v36M134 316v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="26" y="352" width="114" height="8" fill="#7a4a24"/>
<rect x="40" y="390" width="86" height="120" fill="#4a5a6e"/>
<rect x="46" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="86" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="26" y="482" width="114" height="8" fill="#7a4a24"/>
<path d="M30 486v36M43 486v36M56 486v36M69 486v36M82 486v36M95 486v36M108 486v36M121 486v36M134 486v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="26" y="522" width="114" height="8" fill="#7a4a24"/>
<rect x="200" y="220" width="86" height="120" fill="#4a5a6e"/>
<rect x="206" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="246" y="226" width="34" height="108" fill="#8fa9b8"/>
<rect x="186" y="312" width="114" height="8" fill="#7a4a24"/>
<path d="M190 316v36M203 316v36M216 316v36M229 316v36M242 316v36M255 316v36M268 316v36M281 316v36M294 316v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="186" y="352" width="114" height="8" fill="#7a4a24"/>
<rect x="200" y="390" width="86" height="120" fill="#4a5a6e"/>
<rect x="206" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="246" y="396" width="34" height="108" fill="#8fa9b8"/>
<rect x="186" y="482" width="114" height="8" fill="#7a4a24"/>
<path d="M190 486v36M203 486v36M216 486v36M229 486v36M242 486v36M255 486v36M268 486v36M281 486v36M294 486v36" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" />
<rect x="186" y="522" width="114" height="8" fill="#7a4a24"/>
<rect x="330" y="230" width="270" height="440" fill="#c96a4e"/>
<rect x="330" y="230" width="270" height="22" fill="#8f3f2b"/>
<rect x="358" y="290" width="86" height="120" fill="#4a5a6e"/>
<rect x="364" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="404" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="344" y="382" width="114" height="8" fill="#5d2618"/>
<path d="M348 386v36M361 386v36M374 386v36M387 386v36M400 386v36M413 386v36M426 386v36M439 386v36M452 386v36" fill="none" stroke="#5d2618" stroke-width="4" stroke-linecap="round" />
<rect x="344" y="422" width="114" height="8" fill="#5d2618"/>
<rect x="478" y="290" width="86" height="120" fill="#4a5a6e"/>
<rect x="484" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="524" y="296" width="34" height="108" fill="#8fa9b8"/>
<rect x="464" y="382" width="114" height="8" fill="#5d2618"/>
<path d="M468 386v36M481 386v36M494 386v36M507 386v36M520 386v36M533 386v36M546 386v36M559 386v36M572 386v36" fill="none" stroke="#5d2618" stroke-width="4" stroke-linecap="round" />
<rect x="464" y="422" width="114" height="8" fill="#5d2618"/>
<rect x="860" y="190" width="340" height="480" fill="#dcc69a"/>
<rect x="860" y="190" width="340" height="22" fill="#a88c56"/>
<rect x="900" y="250" width="86" height="120" fill="#4a5a6e"/>
<rect x="906" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="946" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="886" y="342" width="114" height="8" fill="#7d6438"/>
<path d="M890 346v36M903 346v36M916 346v36M929 346v36M942 346v36M955 346v36M968 346v36M981 346v36M994 346v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="886" y="382" width="114" height="8" fill="#7d6438"/>
<rect x="900" y="410" width="86" height="120" fill="#4a5a6e"/>
<rect x="906" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="946" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="886" y="502" width="114" height="8" fill="#7d6438"/>
<path d="M890 506v36M903 506v36M916 506v36M929 506v36M942 506v36M955 506v36M968 506v36M981 506v36M994 506v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="886" y="542" width="114" height="8" fill="#7d6438"/>
<rect x="1060" y="250" width="86" height="120" fill="#4a5a6e"/>
<rect x="1066" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="1106" y="256" width="34" height="108" fill="#8fa9b8"/>
<rect x="1046" y="342" width="114" height="8" fill="#7d6438"/>
<path d="M1050 346v36M1063 346v36M1076 346v36M1089 346v36M1102 346v36M1115 346v36M1128 346v36M1141 346v36M1154 346v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="1046" y="382" width="114" height="8" fill="#7d6438"/>
<rect x="1060" y="410" width="86" height="120" fill="#4a5a6e"/>
<rect x="1066" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="1106" y="416" width="34" height="108" fill="#8fa9b8"/>
<rect x="1046" y="502" width="114" height="8" fill="#7d6438"/>
<path d="M1050 506v36M1063 506v36M1076 506v36M1089 506v36M1102 506v36M1115 506v36M1128 506v36M1141 506v36M1154 506v36" fill="none" stroke="#7d6438" stroke-width="4" stroke-linecap="round" />
<rect x="1046" y="542" width="114" height="8" fill="#7d6438"/>
<rect x="600" y="330" width="260" height="340" fill="#7fa08a"/>
<rect x="600" y="330" width="260" height="18" fill="#4e7059"/>
<path d="M632 387.5h28v55h-28zM688 387.5h28v55h-28zM744 387.5h28v55h-28zM800 387.5h28v55h-28z" fill="#eef0dc"/>
<rect x="330" y="520" width="270" height="150" fill="#5d2618"/>
<rect x="346" y="560" width="150" height="110" fill="#f3dfae"/>
<rect x="510" y="560" width="74" height="110" fill="#3a1a12"/>
<path d="M330 520h270v34a22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0 22 22 0 0 1-45 0z" fill="#f1e3c0"/>
<path d="M375 520h45v34a22 22 0 0 1-45 0zM465 520h45v34a22 22 0 0 1-45 0zM555 520h45v34a22 22 0 0 1-45 0z" fill="#b23a2a"/>
<circle cx="366" cy="640" r="15" fill="#d9482f"/>
<circle cx="400" cy="640" r="15" fill="#e8a13a"/>
<circle cx="434" cy="640" r="15" fill="#6f9a4a"/>
<circle cx="468" cy="640" r="15" fill="#d9482f"/>
<rect x="352" y="650" width="140" height="20" fill="#8a5a2c"/>
<rect x="0" y="670" width="1200" height="130" fill="#a79a84"/>
<rect x="0" y="670" width="1200" height="12" fill="#cfc4ae"/>
<path d="M0 752H1200M0 776H1200" fill="none" stroke="#6e6350" stroke-width="6" stroke-linecap="round" />
<g transform="translate(700 742)"><rect x="-20" y="-190" width="330" height="170" fill="#a8322a" rx="14"/><rect x="-20" y="-110" width="330" height="16" fill="#f3dfae"/><rect x="-20" y="-190" width="330" height="18" fill="#f3dfae" rx="8"/><rect x="-6" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="56" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="118" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="180" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="242" y="-164" width="48" height="48" fill="#dfeef0" rx="4"/><rect x="118" y="-164" width="50" height="144" fill="#7e221c"/><rect x="-2" y="-86" width="80" height="40" fill="#f3dfae" rx="4"/><path d="M10-66h56" fill="none" stroke="#a8322a" stroke-width="8" stroke-linecap="round" /><circle cx="40" cy="-14" r="24" fill="#2b2320"/><circle cx="250" cy="-14" r="24" fill="#2b2320"/><circle cx="40" cy="-14" r="9" fill="#a79a84"/><circle cx="250" cy="-14" r="9" fill="#a79a84"/><path d="M145-190l-40-50M145-190l40-50M80-240h130" fill="none" stroke="#2b2320" stroke-width="6" stroke-linecap="round" /></g>
<path d="M0 500H1200" fill="none" stroke="#2b2320" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<g transform="translate(630 700) scale(1.5)"><path d="M0 0V-150" fill="none" stroke="#0000" stroke-width="0" stroke-linecap="round" /><path d="M-4 0h8v-150h-8zM-12 0h24v-8h-24z" fill="#2f3a34"/><path d="M-16-150h32l-6-30h-20z" fill="#ffe39a"/><path d="M-14-180h28v-7h-28z" fill="#2f3a34"/></g>
<g transform="translate(250 760) scale(1.7)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#2f5d7c"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(300 764) scale(1.15)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d9482f"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(560 756) scale(1.65)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#f1e3c0"/><circle cx="0" cy="-98" r="13" fill="#8d5a3a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/><rect x="-15" y="-118" width="30" height="10" fill="#8f2219"/></g>
<g transform="translate(130 762)"><rect x="-44" y="-66" width="88" height="46" fill="#8a5a2c" rx="4"/><rect x="-52" y="-74" width="104" height="12" fill="#6b4320" rx="4"/><circle cx="-26" cy="-10" r="15" fill="#3a2a18"/><circle cx="26" cy="-10" r="15" fill="#3a2a18"/><circle cx="-26" cy="-80" r="10" fill="#e8a13a"/><circle cx="-6" cy="-80" r="10" fill="#e8a13a"/><circle cx="14" cy="-80" r="10" fill="#e8a13a"/><circle cx="32" cy="-80" r="10" fill="#e8a13a"/></g>
</svg>
~~~

~~~svg images/girl.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380" width="300" height="380">
<rect x="0" y="0" width="300" height="380" fill="#cbb98f"/>
<path d="M0 300h300v80H0z" fill="#a8956a"/>
<path d="M70 380c0-110 30-150 80-150s80 40 80 150z" fill="#efe5cc"/>
<path d="M130 220h40v40h-40z" fill="#d6ae84"/>
<circle cx="150" cy="170" r="58" fill="#e2be96"/>
<path d="M88 176c-8-70 30-100 64-100s70 30 60 100c-10-40-30-54-60-56-30 2-52 16-64 56z" fill="#4a3422"/>
<path d="M80 170c-20 40-10 80 6 100l12-90zM218 170c20 40 10 80-6 100l-12-90z" fill="#4a3422"/>
<path d="M96 82l30-22 6 30zM204 82l-30-22-6 30z" fill="#b5523c"/>
<circle cx="130" cy="174" r="5" fill="#2a1a12"/>
<circle cx="172" cy="174" r="5" fill="#2a1a12"/>
<path d="M134 200q16 14 34 0" fill="none" stroke="#9a4a34" stroke-width="5" stroke-linecap="round" />
</svg>
~~~

~~~svg images/boat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 300" width="380" height="300">
<rect x="0" y="0" width="380" height="300" fill="#d8c79c"/>
<path d="M0 190h380v110H0z" fill="#a99a72"/>
<g transform="translate(190 196) scale(1.5)"><path d="M-60 0h124l-22 30h-78z" fill="#6a4a2a"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#f5ecd4"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#f5ecd4" opacity="0.8"/></g>
<path d="M65.3 278h78.7M102 245.4h103.1M214.3 260h67.6M183 287.4h54.1M69.3 255.7h94.5M132.5 271.4h48.2M175.9 243.7h83.7M35.8 284.3h103" stroke="#d8c79c" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<g transform="translate(160 196) scale(0.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#5a5f52"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(222 196) scale(0.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#8a5c42"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg images/shop.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 300" width="380" height="300">
<rect x="0" y="0" width="380" height="300" fill="#c9b485"/>
<rect x="40" y="50" width="300" height="220" fill="#8a6b42"/>
<rect x="40" y="50" width="300" height="40" fill="#f3e6c6"/>
<path d="M80 70h220" fill="none" stroke="#5a3a1e" stroke-width="10" stroke-linecap="round" />
<rect x="64" y="110" width="160" height="130" fill="#e9dcb8"/>
<rect x="244" y="110" width="74" height="160" fill="#4a2f18"/>
<rect x="74" y="150" width="28" height="60" fill="#a8622f" rx="6"/>
<rect x="114" y="164" width="28" height="60" fill="#6d7a4a" rx="6"/>
<rect x="154" y="150" width="28" height="60" fill="#b5523c" rx="6"/>
<rect x="194" y="164" width="28" height="60" fill="#5c6b72" rx="6"/>
<rect x="64" y="206" width="160" height="8" fill="#8a6b42"/>
<g transform="translate(280 270) scale(1.5)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#efe5cc"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<rect x="0" y="270" width="380" height="30" fill="#9a865a"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#f3ead6" rx="8"/>
<rect x="12" y="14" width="40" height="36" fill="#1f1d1b"/>
<path d="M12 14h40L12 50z" fill="#b08d4f"/>
<path d="M8 10h14L8 24zM56 54H42l14-14z" fill="#1f1d1b"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[restore-compare.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[restore-compare]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd restore-compare
mkdir js
ni css/compare.css, js/compare.js
code .
~~~

~~~bash
cd restore-compare
mkdir js
touch css/compare.css js/compare.js
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** هتلاقي صورتين تحت بعض. في الـ HTML مكتوب [[style="--pos: 50%"]] على الـ [[.compare]]: ده المتغيّر اللي كل حاجة هتتحسب منه.

**٤. الـ CSS الأول من غير JavaScript.** ركّب الصورتين فوق بعض وقص «بعد»، وغيّر [[--pos]] بإيدك من DevTools لحد ما الخط يمشي صح. وبعدها [[compare.js]] هو اللي هيغيّره.

**٥. جرّب بالكيبورد:** Tab لحد الصورة، والأسهم، و Home و End. وبعدها افتح الحل.`,
          done: R`السهم اليمين مرتين من الأول: الـ range بـ 52، و [[--pos]] بـ [[52%]]، و [[aria-valuetext]] «٤٨٪ من الصورة بعد الترميم». و Home و End بيوصلوا لآخر الناحيتين. ولما توقف بالكيبورد بتظهر حلقة دهبي حوالين الصورة كلها. وعلى الموبايل اسحب لفوق وصباعك على الصورة: الصفحة بتنزل والخط مكانه.`,
          sol: R`~~~css css/compare.css
/* both pictures in the same box, one on top of the other */
.compare { position: relative; overflow: hidden; }
.compare img { display: block; width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; }
.compare__before { filter: grayscale(0.85) sepia(0.25); }          /* old: almost grey, a little brown */
.compare__after {
  position: absolute;
  inset: 0;
  height: 100%;
  clip-path: inset(0 0 0 var(--pos));                               /* hide everything left of --pos */
}

/* the line and its round handle, at the same --pos */
.compare::after {
  content: "";
  position: absolute;
  inset-block: 0;
  left: var(--pos);
  width: 3px;
  translate: -50% 0;
  background: #fff;
  box-shadow: 0 0 8px #0008;
  pointer-events: none;
}
.compare::before {
  content: "⇆";
  position: absolute;
  top: 50%;
  left: var(--pos);
  z-index: 1;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  translate: -50% -50%;
  border-radius: 50%;
  background: #fff;
  color: #1c1917;
  font-size: 1.3rem;
  box-shadow: 0 2px 10px #0006;
  pointer-events: none;
}

/* the range: invisible, covering the whole picture, so dragging anywhere works */
.compare__range {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;       /* a vertical swipe still scrolls the page on a phone */
}
/* the input is invisible, so its focus ring goes on the picture */
.compare:has(.compare__range:focus-visible) { outline: 3px solid #d8b36a; outline-offset: 3px; }

.tag { position: absolute; top: 0.75rem; padding: 0.15rem 0.6rem; border-radius: 999px; background: #1f1d1b; color: #f3ead6; font-size: 0.85rem; pointer-events: none; }
.tag--before { left: 0.75rem; }
.tag--after { right: 0.75rem; }
~~~

~~~js js/compare.js
const box = document.querySelector(".compare");
const range = box.querySelector(".compare__range");
const ar = n => n.toLocaleString("ar-EG");

function update() {
  box.style.setProperty("--pos", range.value + "%");
  // what a screen reader says instead of a bare number
  range.setAttribute("aria-valuetext", ar(100 - range.value) + "٪ من الصورة بعد الترميم");
}
range.addEventListener("input", update);
update();
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معمل ألبوم: ترميم الصور القديمة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/compare.css">
<script src="js/compare.js" defer></script>
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="44" height="44">معمل ألبوم</p>
  <nav aria-label="أقسام الصفحة"><a href="#work">الصورة</a><a href="#steps">بنعملها إزاي</a><a href="#more">من الألبوم</a></nav>
</header>

<main>
  <div class="lead">
    <h1>رجّعنا شارع الترام</h1>
    <p>الصورة دي فضلت أربعين سنة في علبة جزمة. اسحب الخط (أو استخدم الأسهم) وشوف اللي كان تحت الخدوش.</p>
  </div>

  <!-- the comparison always reads left to right: «قبل» on the left, in any language -->
  <figure class="compare" id="work" dir="ltr" style="--pos: 50%">
    <img class="compare__before" src="images/before.svg" alt="الصورة قبل الترميم: باهتة ومخدوشة وركنها مقطوع" width="1200" height="800">
    <img class="compare__after" src="images/after.svg" alt="نفس الصورة بعد الترميم: ترام أحمر في شارع بلكونات" width="1200" height="800">
    <span class="tag tag--before">قبل</span>
    <span class="tag tag--after">بعد</span>
    <input class="compare__range" type="range" min="0" max="100" value="50" aria-label="مكان الخط بين قبل وبعد">
  </figure>
  <p class="pencil">شارع الترام، قدام محل الفاكهة. من ألبوم الحاج سمير.</p>

  <section class="steps" id="steps" aria-labelledby="steps-t">
    <h2 id="steps-t">من العلبة للبرواز</h2>
    <ol>
      <li><h3>بننضّف الورق</h3><p>فرشة ناعمة وهوا بارد. مفيش مية بتلمس الصورة.</p></li>
      <li><h3>بنصوّرها</h3><p>سكان بدقة عالية، والأصل بيرجعلك زي ما جه.</p></li>
      <li><h3>بنرمّم النسخة</h3><p>الخدوش الأول، وبعدها الحتت الناقصة، وآخر حاجة الألوان.</p></li>
      <li><h3>بتوافق عليها</h3><p>بتشوف قبل وبعد زي ما شفت فوق، ومبتدفعش غير لما ترضى.</p></li>
    </ol>
  </section>

  <section class="more" id="more" aria-labelledby="more-t">
    <h2 id="more-t">لسه على الترابيزة</h2>
    <div class="prints">
      <figure><img src="images/girl.svg" alt="بنت بضفيرتين وفيونكتين" width="300" height="380" loading="lazy"><figcaption>أول يوم مدرسة</figcaption></figure>
      <figure><img src="images/boat.svg" alt="اتنين صيادين في مركب شراع" width="380" height="300" loading="lazy"><figcaption>عمّي وصاحبه</figcaption></figure>
      <figure><img src="images/shop.svg" alt="راجل واقف على باب دكان بقالة" width="380" height="300" loading="lazy"><figcaption>دكان جدّي</figcaption></figure>
    </div>
  </section>
</main>

<footer class="end"><p>معمل ألبوم، الدور الأول فوق محل الساعات. بنستلم الصور من السبت للخميس.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** صفحة ألبوم سودا، وفي النص شارع فيه ترام. شمال الخط باهت ومخدوش، ويمينه ألوان. والخط أبيض وعليه دايرة فيها سهمين، وبيمشي مع السحب.

**ليه كل سطر:**

- **«بعد» [[position: absolute; inset: 0]]:** نايمة فوق «قبل» بالظبط، عشان الاتنين نفس المقاس.
- **[[clip-path: inset(0 0 0 var(--pos))]]:** بيقص من شمال «بعد» قد [[--pos]]، فاللي تحتها بيبان. والصورة نفسها مبتتحركش ومبتتمطش.
- **الـ range [[opacity: 0]] وعلى قد الصورة:** موجود وشغال ومش باين. فالسحب والأسهم و Home و End جايين من المتصفح، ومكتبتش ليهم ولا سطر.
- **الخط والدايرة [[pointer-events: none]]:** عشان لو دوست عليهم الضغطة توصل للـ range اللي تحتهم.
- **[[.compare:has(.compare__range:focus-visible)]]:** الـ input شفاف فحلقته مش باينة. الحلقة على الصورة كلها بداله.

**الاتجاه:** المقارنة عليها [[dir="ltr"]] والصفحة نفسها عربي. الـ range في العربي بيبدأ من اليمين، والسهم اليمين فيه كان هيمشّي الخط شمال. و «قبل» شمال و «بعد» يمين مفهومة في أي لغة.

**[[aria-valuetext]]:** من غيره قارئ الشاشة بيقول «52». دلوقتي بيقول «٤٨٪ من الصورة بعد الترميم».

**[[touch-action: pan-y]]:** معناها «السحب لفوق ولتحت للصفحة، والباقي ليّا». الـ range مغطّي الصورة كلها، ومن غيرها ممكن يمسك صباعك وانت عايز تنزل. واتجربت بلمس متولّد في Chrome على شاشة 360: سحبة 200px لفوق نزّلت الصفحة، والقيمة فضلت 50. وجرّبها كمان على موبايلك.

**الغلطة الشايعة:** تغيّر [[width]] بتاع «بعد» بدل ما تقصّها. الصورة هتتمط أو تتزحزح مع كل حركة، والشارع مش هيركب على نفسه.

| الحركة | value | [[--pos]] | اللي بيتقري |
|---|---|---|---|
| البداية | 50 | 50% | ٥٠٪ من الصورة بعد الترميم |
| السهم اليمين مرتين | 52 | 52% | ٤٨٪ من الصورة بعد الترميم |
| Home | 0 | 0% | ١٠٠٪ من الصورة بعد الترميم |
| End | 100 | 100% | ٠٪ من الصورة بعد الترميم |

ونفس الأرقام على 1200 و 360. و axe ملقاش مشاكل.` },
        { lvl: "متوسط",
          dir: "hero-media",
          t: R`هيرو بـ art direction وفيديو بزرار إيقاف`,
          pic: "hero-media",
          what: R`«رحلات الواحة» (متخيل) صفحتها جاهزة وفيها تلات أماكن فاضية، مكتوب على كل واحد رقمه. عليك التلاتة، ومعاهم [[css/media.css]] و [[js/media.js]]:
• الهيرو: [[<picture>]] بصورة عريضة للكمبيوتر وصورة طويلة للموبايل، بـ AVIF و WebP و JPEG.
• الجو هناك: فيديو خلفية [[muted autoplay loop playsinline]] وعليه زرار إيقاف، وبيقف لوحده لو الجهاز مختار حركة أقل.
• الريفيو: facade، صورة وزرار، والمشغّل ميتحمّلش غير بعد الضغط.
من دروس [[picture]] و [[video و iframe]].`,
          tree: R`hero-media/ | فولدر الموقع
  index.html | الصفحة. وانت بتملا التلات أماكن
  embed.html | واقف مكان صفحة المشغّل بتاعة موقع الفيديو | في الحقيقة بيبقى لينك /embed/ من الموقع نفسه
  css/ | ملفات الشكل
    theme.css | الألوان والأقسام. جاهز ومتلمسهوش
    media.css | الهيرو والفيديو والـ facade. انت اللي بتعمله
  js/ | السلوك
    media.js | زرار الإيقاف والـ facade. انت اللي بتعمله
  art/ | الرسومات الأصلية | الأصل بيتحفظ لوحده والصفحة مبتقراش منه: لو احتجت مقاس تاني بتطلّعه من هنا
    hero-wide.svg | القصّة العريضة
    hero-tall.svg | القصّة الطويلة
    dunes.svg | الصحرا اللي الفيديو بيمشي عليها
  images/ | اللي الصفحة بتقراه
    hero-wide.avif | ومعاها webp و jpg، ونفس التلاتة لـ hero-tall. make-media.js بيطلّعهم
    review.svg | صورة الـ facade
    logo.svg | اللوجو
  media/ | الفيديو
    loop.webm | ومعاه loop.mp4 و poster.jpg. make-media.js بيطلّعهم
  make-media.js | بيحوّل art/ للصور والفيديو`,
          ready: R`الفولدر فيه الصفحة والرسومات الأصلية وسكربت الصور. ناقصه [[css/media.css]] و [[js/media.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رحلات الواحة: ليلتين في بيوت الطين</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/media.css">
<script src="js/media.js" defer></script>
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="42" height="42">رحلات الواحة</p>
  <nav aria-label="أقسام الصفحة"><a href="#mood">الجو</a><a href="#days">البرنامج</a><a href="#review">ريفيو</a></nav>
</header>

<main>
  <section class="hero">
    <!-- ١. هنا الـ picture -->
    <div class="hero__text">
      <h1>ليلتين في الواحة</h1>
      <p>رحلة بالعربية، ونوم في بيوت طين، وسما مليانة نجوم.</p>
      <a class="btn" href="#days">شوف البرنامج</a>
    </div>
  </section>

  <section class="section" aria-labelledby="mood">
    <h2 id="mood">الجو هناك</h2>
    <div class="bg-video">
      <!-- ٢. هنا فيديو الخلفية، وبعد الجملة زرار الإيقاف -->
      <p class="bg-video__text">الصحرا بتغيّر لونها كل ساعة</p>
    </div>
  </section>

  <section class="days" aria-labelledby="days">
    <div>
      <h2 id="days">تلات أيام بالترتيب</h2>
      <ol>
        <li><h3>الخميس</h3><p>بنتحرك ٦ الصبح، ونفطر في السكة، ونوصل على العصر. العشا فتّة على نار حطب.</p></li>
        <li><h3>الجمعة</h3><p>سباحة في العين، وغدا في بيت أم سالم، وبالليل تليسكوب فوق السطح.</p></li>
        <li><h3>السبت</h3><p>لفّة جِمال بدري، وسوق الخوص والتمر، ونرجع قبل الزحمة.</p></li>
      </ol>
      <p class="price"><b>٣٬٢٠٠ ج</b> للفرد، شامل النوم والأكل والمواصلات</p>
    </div>
  </section>

  <section class="section" aria-labelledby="review">
    <h2 id="review">منى راحت الشهر اللي فات</h2>
    <!-- ٣. هنا الـ facade -->
  </section>
</main>

<footer class="end"><p>رحلات الواحة، كل خميس من أكتوبر لأبريل. العربية ١٤ مكان بس.</p></footer>
</body>
</html>
~~~

~~~css css/theme.css
/* رحلات الواحة: مغرب، وطين، ونخل. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --night: #2a1b52; --plum: #8c2f5d; --clay: #a84532; --sand: #fff1dc; --sun: #ffc27a; --ink: #331a26; --spring: #1f6474; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--sand); color: var(--ink); font: 1.0625rem/1.8 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, h3, p, ol { margin: 0; }
img, video { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--sun); outline-offset: 3px; }
.top, .days, .end { padding-inline: max(1rem, calc(50% - 34rem)); }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.25rem 2rem; padding-block: 0.7rem; background: var(--night); color: #fff; }
.logo { display: flex; align-items: center; gap: 0.7rem; font-size: 1.3rem; font-weight: 800; }
.top nav { display: flex; gap: 1.5rem; }
.top a { text-decoration: none; }
.top a:hover { color: var(--sun); }

.hero__text { max-width: 31rem; padding: 1.25rem 1.5rem 1.5rem; color: #fff; background: var(--night); }
h1 { font-size: clamp(2.2rem, 1.6rem + 2.8vw, 3.7rem); font-weight: 900; line-height: 1.15; }
.hero__text p { margin-block: 0.5rem 1.25rem; font-size: 1.15rem; }
.btn { display: inline-block; padding: 0.65rem 1.7rem; background: var(--sun); color: var(--night); font-weight: 800; text-decoration: none; }
.btn:hover { background: #fff; }

h2 { margin-block-end: 1.1rem; font-size: clamp(1.7rem, 1.2rem + 2vw, 2.7rem); font-weight: 900; }
.section { width: min(68rem, 100% - 2rem); margin-inline: auto; padding-block: 3.25rem; }

.days { padding-block: 3rem; background: var(--clay); color: #fff; }
.days ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); gap: 0 2.5rem; padding: 0; list-style: none; }
/* السكة: خط منقّط عليه محطة لكل يوم */
.days li { position: relative; padding-block: 2.25rem 1.5rem; background: linear-gradient(90deg, var(--sun) 60%, transparent 0) 0 0.7rem / 18px 4px repeat-x; }
.days li::before { content: ""; position: absolute; inset-block-start: 0; inset-inline-start: 0; width: 1.6rem; height: 1.6rem; background: var(--clay); border: 6px solid var(--sun); border-radius: 50%; }
.days h3 { font-size: 1.45rem; }
.price { margin-block-start: 1rem; padding-block-start: 1rem; border-block-start: 2px solid #ffffff66; }
.price b { font-size: 1.9rem; }
.end { padding-block: 1.4rem; background: var(--night); color: #fff; }
~~~

~~~html embed.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مشغّل الريفيو</title>
<style>
  body { margin: 0; display: grid; place-items: center; height: 100vh; background: #1c1440; color: #ffe9b8; font: 700 1.2rem "Segoe UI", system-ui, sans-serif; }
</style>
</head>
<body>
<!-- stand-in for the video site's player page (in a real site: the provider's /embed/ link) -->
<p>هنا مشغّل موقع الفيديو</p>
</body>
</html>
~~~

~~~js make-media.js
// node make-media.js : two drawings in three formats each, then the background video and its poster
const { execSync } = require("child_process");
const fs = require("fs");
const run = cmd => execSync(cmd, { stdio: "ignore" });
const sharp = (from, to, format, width) => run($__btnpx --yes sharp-cli -i $__{from} -o $__{to} --format $__{format} resize $__{width}$__bt);

for (const [name, width] of [["wide", 1600], ["tall", 800]]) {
  sharp($__btart/hero-$__{name}.svg$__bt, $__btimages/hero-$__{name}.avif$__bt, "avif", width);
  sharp($__btart/hero-$__{name}.svg$__bt, $__btimages/hero-$__{name}.webp$__bt, "webp", width);
  sharp($__btart/hero-$__{name}.svg$__bt, $__btimages/hero-$__{name}.jpg$__bt, "jpeg", width);
}

// 12 seconds of a wide drawing sliding to one side and back, so the end meets the start
fs.mkdirSync("media", { recursive: true });
sharp("art/dunes.svg", "media/dunes.png", "png", 1920);
run('ffmpeg -y -loop 1 -framerate 25 -t 12 -i media/dunes.png -vf "crop=960:540:(iw-ow)/2*(1-cos(2*PI*t/12)):0,format=yuv420p" -c:v libx264 -crf 30 -preset slow -movflags +faststart -an media/loop.mp4');
run("ffmpeg -y -i media/loop.mp4 -c:v libvpx-vp9 -crf 42 -b:v 0 -an media/loop.webm");
run("ffmpeg -y -i media/loop.mp4 -frames:v 1 -q:v 5 media/poster.jpg");
fs.rmSync("media/dunes.png");

for (const dir of ["images", "media"])
  for (const f of fs.readdirSync(dir)) if (!f.endsWith(".svg")) console.log(dir + "/" + f, fs.statSync(dir + "/" + f).size, "bytes");
~~~

~~~svg art/hero-wide.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 700" width="1600" height="700">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#2a1b52"/><stop offset="0.3" stop-color="#8c2f5d"/><stop offset="0.7" stop-color="#e8734a"/><stop offset="1" stop-color="#ffc27a"/></linearGradient>
<g transform="translate(1600 0) scale(-1 1)"><rect x="0" y="0" width="1600" height="700" fill="url(#s)"/><path d="M910.9 61.9h.1M1435 77h.1M1302.3 31h.1M791.8 104.4h.1M682.3 54.5h.1M331 102.8h.1M1020.8 72.2h.1M475.7 170.6h.1M252 18.9h.1M242.7 121.1h.1M600.7 15.3h.1M46 231h.1M728.8 191h.1M78.5 19.1h.1M1445.3 215.4h.1M159.8 141h.1M1367.8 207h.1M846.8 184.4h.1M1141.4 40h.1M498.9 153.6h.1M1230.9 210h.1M579.6 85.7h.1M1181.2 181.8h.1M840.5 5h.1M249.5 138.8h.1M420 106.3h.1M986.7 165.5h.1M1227.4 184.1h.1M1400.9 130.1h.1M1059.4 184.3h.1M799.1 72.9h.1M409.8 19.7h.1M1425.1 172h.1M360.7 110.8h.1M869.6 214.8h.1M810 138h.1M1445.6 49h.1M993.8 39.9h.1M668.3 199.5h.1M765.1 104h.1M1492.3 21.4h.1M307.9 143.3h.1M441.4 192.5h.1M602.9 218.7h.1M1247 211.2h.1M561.2 187.5h.1M512.3 162.9h.1M734.6 51.3h.1M1516.9 3.6h.1M1378.7 222.7h.1M374.8 25.2h.1M338.2 158.1h.1M1202.9 147.5h.1M1035.9 5.4h.1M1119.2 219.4h.1M165.2 100.5h.1M1410.3 105.9h.1M471.5 59.9h.1M390.4 1.3h.1M106.7 68.7h.1" stroke="#fff" stroke-width="6.2" stroke-linecap="round" opacity=".8"/><circle cx="520" cy="330" r="92" fill="#ffe9b8"/><path d="M0 420q260-120 560-40t560-30 480 10v340H0z" fill="#b34f45"/><path d="M0 470q300-80 620-10t980-30v270H0z" fill="#96393f"/><path d="M974 560l8-190h166l8 190z" fill="#c9704c"/><path d="M1085.4 560l2-190h61.199999999999996l8 190z" fill="#0002"/><path d="M984 370l8-14 8 14zM1006 370l8-14 8 14zM1028 370l8-14 8 14zM1050 370l8-14 8 14zM1072 370l8-14 8 14zM1094 370l8-14 8 14zM1116 370l8-14 8 14zM1138 370l8-14 8 14z" fill="#c9704c"/><path d="M1045.5 560v-47.9a17.8 17.8 0 0 1 35.7 0v47.9z" fill="#4a1f2a"/><rect x="1003.8" y="423.2" width="17" height="30.4" fill="#ffcf7a"/><rect x="1109.2" y="423.2" width="17" height="30.4" fill="#ffcf7a"/><path d="M997 380v-22M1065 380v-22M1133 380v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" /><path d="M1124 570l8-260h226l8 260z" fill="#d98a5c"/><path d="M1272.6 570l2-260h82.8l8 260z" fill="#0002"/><path d="M1134 310l8-14 8 14zM1156 310l8-14 8 14zM1178 310l8-14 8 14zM1200 310l8-14 8 14zM1222 310l8-14 8 14zM1244 310l8-14 8 14zM1266 310l8-14 8 14zM1288 310l8-14 8 14zM1310 310l8-14 8 14zM1332 310l8-14 8 14z" fill="#d98a5c"/><path d="M1218.5 570v-65.5a24.1 24.1 0 0 1 48.3 0v65.5z" fill="#4a1f2a"/><rect x="1162.2" y="382.8" width="23" height="41.6" fill="#ffcf7a"/><rect x="1304.8" y="382.8" width="23" height="41.6" fill="#ffcf7a"/><path d="M1153 320v-22M1245 320v-22M1337 320v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" /><path d="M1334 560l8-170h186l8 170z" fill="#b85f45"/><path d="M1457.8 560l2-170h68.39999999999999l8 170z" fill="#0002"/><path d="M1344 390l8-14 8 14zM1366 390l8-14 8 14zM1388 390l8-14 8 14zM1410 390l8-14 8 14zM1432 390l8-14 8 14zM1454 390l8-14 8 14zM1476 390l8-14 8 14zM1498 390l8-14 8 14zM1520 390l8-14 8 14z" fill="#b85f45"/><path d="M1413.1 560v-42.8a19.9 19.9 0 0 1 39.9 0v42.8z" fill="#4a1f2a"/><rect x="1366.6" y="437.6" width="19" height="27.2" fill="#ffcf7a"/><rect x="1484.4" y="437.6" width="19" height="27.2" fill="#ffcf7a"/><path d="M1359 400v-22M1435 400v-22M1511 400v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" /><path d="M1474 570l8-220h156l8 220z" fill="#c9704c"/><path d="M1579.2 570l2-220h57.599999999999994l8 220z" fill="#0002"/><path d="M1484 350l8-14 8 14zM1506 350l8-14 8 14zM1528 350l8-14 8 14zM1550 350l8-14 8 14zM1572 350l8-14 8 14zM1594 350l8-14 8 14zM1616 350l8-14 8 14z" fill="#c9704c"/><path d="M1541.6 570v-55.4a16.8 16.8 0 0 1 33.6 0v55.4z" fill="#4a1f2a"/><rect x="1502.4" y="411.6" width="16" height="35.2" fill="#ffcf7a"/><rect x="1601.6" y="411.6" width="16" height="35.2" fill="#ffcf7a"/><path d="M1496 360v-22M1560 360v-22M1624 360v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" /><path d="M854 570l8-120h136l8 120z" fill="#b85f45"/><path d="M946.8 570l2-120h50.4l8 120z" fill="#0002"/><path d="M864 450l8-14 8 14zM886 450l8-14 8 14zM908 450l8-14 8 14zM930 450l8-14 8 14zM952 450l8-14 8 14zM974 450l8-14 8 14z" fill="#b85f45"/><path d="M913.9 570v-30.2a14.7 14.7 0 0 1 29.4 0v30.2z" fill="#4a1f2a"/><rect x="879.6" y="483.6" width="14" height="19.2" fill="#ffcf7a"/><rect x="966.4" y="483.6" width="14" height="19.2" fill="#ffcf7a"/><path d="M874 460v-22M930 460v-22M986 460v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" /><path d="M0 560h1600v140H0z" fill="#7a2c38"/><path d="M340 610q300-40 640 0 60 30-20 50-300 30-600 0-70-24-20-50z" fill="#2f7f8f"/><path d="M507 642h78.7M558.8 625.7h103.1M702.9 633h67.6M659.1 646.7h54.1M513.6 630.9h94.5M592.5 638.7h48.2M655.3 624.8h83.7M468.7 645.2h103M425.3 647.8h111.1M549.5 636.4h109.6" stroke="#ffd9a0" stroke-width="5" stroke-linecap="round" opacity="0.6"/><g transform="translate(760 590) scale(1.35)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g><g transform="translate(860 600) scale(1)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g><g transform="translate(700 600) scale(0.8)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g><g transform="translate(1560 600) scale(1.5)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g><g transform="translate(250 520) scale(0.75)"><path d="M-60 0l4-56c-10-20-6-34 12-40 8-30 34-34 44-4 12-26 38-24 44 6 10 4 20 2 26-14l8-26c4-10 26-10 32 2l-4 10-16 2-10 32c-6 20-16 28-30 32l4 56h-9l-9-50-6 50h-9l-3-50h-40l-6 50h-9l-3-46-8 46z" fill="#4a1f2a"/></g><g transform="translate(130 516) scale(0.7)"><path d="M-60 0l4-56c-10-20-6-34 12-40 8-30 34-34 44-4 12-26 38-24 44 6 10 4 20 2 26-14l8-26c4-10 26-10 32 2l-4 10-16 2-10 32c-6 20-16 28-30 32l4 56h-9l-9-50-6 50h-9l-3-50h-40l-6 50h-9l-3-46-8 46z" fill="#4a1f2a"/></g><g transform="translate(330 522) scale(0.62)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#f1d9b0"/><circle cx="0" cy="-98" r="13" fill="#4a1f2a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g></g>
</svg>
~~~

~~~svg art/hero-tall.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#2a1b52"/><stop offset="0.3" stop-color="#8c2f5d"/><stop offset="0.7" stop-color="#e8734a"/><stop offset="1" stop-color="#ffc27a"/></linearGradient><rect x="0" y="0" width="800" height="1000" fill="url(#s)"/>
<path d="M88.7 213.2h.1M201.9 6.5h.1M131.6 114.4h.1M549.6 106.4h.1M689.4 250.9h.1M341.3 254.9h.1M18.6 55.7h.1M123.1 231.2h.1M261.3 149.1h.1M5.6 3.9h.1M459.8 62.5h.1M758 96.9h.1M69 117.6h.1M292.2 68.4h.1M200.2 187.6h.1M437.8 126.5h.1M727.6 96.1h.1M627.9 215h.1M70.6 50.9h.1M508.2 132.5h.1M372.7 90.9h.1M515.2 144.8h.1M403.4 103.5h.1M203.2 231.5h.1M365.2 104.9h.1M482 214.1h.1M793.3 202.9h.1M343.1 113.2h.1M185.3 87h.1M750.2 65.3h.1M743.8 72.6h.1M332.1 118.4h.1M603.2 254.7h.1M315.6 230.6h.1M35.7 239.9h.1M165.8 7.3h.1M714.1 137.1h.1M209.6 204.9h.1M43.2 232h.1M13.7 182.8h.1M59.7 192.9h.1M604.2 78.1h.1M553.9 164.6h.1M659.6 169.2h.1M270.2 66.1h.1M761.7 227.1h.1" stroke="#fff" stroke-width="3.1" stroke-linecap="round" opacity=".8"/>
<g transform="translate(0 -190)">
<circle cx="230" cy="400" r="84" fill="#ffe9b8"/>
<path d="M0 560q200-90 420-30t380-20v490H0z" fill="#b34f45"/>
<path d="M0 610q240-60 460 0t340-30v420H0z" fill="#96393f"/>
<path d="M354 720l8-300h226l8 300z" fill="#d98a5c"/>
<path d="M502.6 720l2-300h82.8l8 300z" fill="#0002"/>
<path d="M364 420l8-14 8 14zM386 420l8-14 8 14zM408 420l8-14 8 14zM430 420l8-14 8 14zM452 420l8-14 8 14zM474 420l8-14 8 14zM496 420l8-14 8 14zM518 420l8-14 8 14zM540 420l8-14 8 14zM562 420l8-14 8 14z" fill="#d98a5c"/>
<path d="M448.6 720v-75.6a24.1 24.1 0 0 1 48.3 0v75.6z" fill="#4a1f2a"/>
<rect x="392.2" y="504" width="23" height="48" fill="#ffcf7a"/>
<rect x="534.8" y="504" width="23" height="48" fill="#ffcf7a"/>
<path d="M383 430v-22M475 430v-22M567 430v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" />
<path d="M554 730l8-210h206l8 210z" fill="#c9704c"/>
<path d="M690.2 730l2-210h75.6l8 210z" fill="#0002"/>
<path d="M564 520l8-14 8 14zM586 520l8-14 8 14zM608 520l8-14 8 14zM630 520l8-14 8 14zM652 520l8-14 8 14zM674 520l8-14 8 14zM696 520l8-14 8 14zM718 520l8-14 8 14zM740 520l8-14 8 14zM762 520l8-14 8 14z" fill="#c9704c"/>
<path d="M640.9 730v-52.9a22 22 0 0 1 44.1 0v52.9z" fill="#4a1f2a"/>
<rect x="589.4" y="578.8" width="21" height="33.6" fill="#ffcf7a"/>
<rect x="719.6" y="578.8" width="21" height="33.6" fill="#ffcf7a"/>
<path d="M581 530v-22M665 530v-22M749 530v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" />
<path d="M194 720l8-190h166l8 190z" fill="#b85f45"/>
<path d="M305.4 720l2-190h61.199999999999996l8 190z" fill="#0002"/>
<path d="M204 530l8-14 8 14zM226 530l8-14 8 14zM248 530l8-14 8 14zM270 530l8-14 8 14zM292 530l8-14 8 14zM314 530l8-14 8 14zM336 530l8-14 8 14zM358 530l8-14 8 14z" fill="#b85f45"/>
<path d="M265.4 720v-47.9a17.8 17.8 0 0 1 35.7 0v47.9z" fill="#4a1f2a"/>
<rect x="223.8" y="583.2" width="17" height="30.4" fill="#ffcf7a"/>
<rect x="329.2" y="583.2" width="17" height="30.4" fill="#ffcf7a"/>
<path d="M217 540v-22M285 540v-22M353 540v-22" fill="none" stroke="#5b2a24" stroke-width="5" stroke-linecap="round" />
<path d="M0 710h800v490H0z" fill="#7a2c38"/>
<path d="M60 800q240-50 520 0 70 40-20 70-220 40-460 0-90-30-40-70z" fill="#2f7f8f"/>
<path d="M198.4 841.6h78.7M244.1 818.8h103.1M375.5 829h67.6M336.7 848.2h54.1M203.9 826h94.5M276.5 837h48.2M331.5 817.6h83.7M163.5 846h103M124.7 849.7h111.1M235.5 833.7h109.6" stroke="#ffd9a0" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<g transform="translate(120 800) scale(1.7)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(710 820) scale(1.9)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(620 800) scale(1.1)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#3a1a26"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#173a38"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#1f4a45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
</g>
</svg>
~~~

~~~svg art/dunes.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 540" width="1920" height="540">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#f3b26b"/><stop offset="1" stop-color="#ffe2b0"/></linearGradient><rect x="0" y="0" width="1920" height="540" fill="url(#s)"/>
<circle cx="960" cy="170" r="60" fill="#fffaf0"/>
<path d="M0 300q240-140 520-20t520-30 480 0 400-20v310H0z" fill="#dd8a55"/>
<path d="M0 380q300-120 640-10t640-20 640-10v200H0z" fill="#c56a45"/>
<path d="M0 460q400-70 900-10t1020-10v100H0z" fill="#a34d3d"/>
<g transform="translate(380 336) scale(0.42)"><path d="M-60 0l4-56c-10-20-6-34 12-40 8-30 34-34 44-4 12-26 38-24 44 6 10 4 20 2 26-14l8-26c4-10 26-10 32 2l-4 10-16 2-10 32c-6 20-16 28-30 32l4 56h-9l-9-50-6 50h-9l-3-50h-40l-6 50h-9l-3-46-8 46z" fill="#5b2a2e"/></g>
<g transform="translate(460 339) scale(0.42)"><path d="M-60 0l4-56c-10-20-6-34 12-40 8-30 34-34 44-4 12-26 38-24 44 6 10 4 20 2 26-14l8-26c4-10 26-10 32 2l-4 10-16 2-10 32c-6 20-16 28-30 32l4 56h-9l-9-50-6 50h-9l-3-50h-40l-6 50h-9l-3-46-8 46z" fill="#5b2a2e"/></g>
<g transform="translate(540 342) scale(0.42)"><path d="M-60 0l4-56c-10-20-6-34 12-40 8-30 34-34 44-4 12-26 38-24 44 6 10 4 20 2 26-14l8-26c4-10 26-10 32 2l-4 10-16 2-10 32c-6 20-16 28-30 32l4 56h-9l-9-50-6 50h-9l-3-50h-40l-6 50h-9l-3-46-8 46z" fill="#5b2a2e"/></g>
<g transform="translate(620 345) scale(0.42)"><path d="M-60 0l4-56c-10-20-6-34 12-40 8-30 34-34 44-4 12-26 38-24 44 6 10 4 20 2 26-14l8-26c4-10 26-10 32 2l-4 10-16 2-10 32c-6 20-16 28-30 32l4 56h-9l-9-50-6 50h-9l-3-50h-40l-6 50h-9l-3-46-8 46z" fill="#5b2a2e"/></g>
<g transform="translate(320 334) scale(0.42)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#fff3da"/><circle cx="0" cy="-98" r="13" fill="#5b2a2e"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(1500 420) scale(0.9)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b2a2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#3f5838"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#4f6b45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(1570 430) scale(0.7)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b2a2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#3f5838"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#4f6b45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(140 440) scale(0.8)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#5b2a2e"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#3f5838"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#4f6b45"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
</svg>
~~~

~~~svg images/review.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#1c1440"/><stop offset="0.5" stop-color="#4a2563"/><stop offset="1" stop-color="#a8435a"/></linearGradient><rect x="0" y="0" width="640" height="360" fill="url(#s)"/>
<path d="M35.5 162.3h.1M329.1 122.8h.1M162.8 123h.1M423.4 217.2h.1M10 19.7h.1M461 34.8h.1M387.9 18.2h.1M470.4 72.1h.1M441.8 166.9h.1M45.1 150.6h.1M474.9 109.2h.1M519.7 202h.1M61.4 98.8h.1M478 32.8h.1M102.1 67.1h.1M442.3 112.7h.1M120 61.7h.1M16.6 72.6h.1M219.6 26.8h.1M134.1 167.8h.1M496.1 108.9h.1M494.2 121.8h.1M358.3 52.3h.1M228.3 203.7h.1M54.9 173.1h.1M586.9 110.4h.1M283.3 4.9h.1M318.4 38.4h.1M138.8 17.4h.1M342.9 93.4h.1M379.4 122h.1M484.1 207.3h.1M636.9 35.6h.1M205.8 132.3h.1M442.3 132h.1M591.7 71.9h.1M349.7 201h.1M128.8 63.7h.1M441.7 86.2h.1M123.2 87.7h.1M568.2 211.1h.1M598 107.6h.1M164.7 210.7h.1M500 196.9h.1M335.1 140.4h.1M282.4 160.6h.1M278.6 75h.1M486.8 215.4h.1M59.3 39h.1M74.6 106.1h.1M621.9 22.8h.1M401.2 92.9h.1M391 175.4h.1M383.5 109.5h.1M352.8 0.5h.1M499.8 137h.1M253.4 47.8h.1M299.7 35.7h.1M169.1 81.5h.1M385.9 200.8h.1" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
<path d="M0 270q160-60 330-10t310-20v120H0z" fill="#331a3c"/>
<path d="M150 300l110-120 110 120z" fill="#d98a5c"/>
<path d="M260 180l24 120h86z" fill="#b85f45"/>
<path d="M248 300l12-60 14 60z" fill="#331a3c"/>
<path d="M450 318l40-20M490 318l-40-20" fill="none" stroke="#5b2a24" stroke-width="8" stroke-linecap="round" />
<path d="M470 300c-22-20-6-36 0-54 6 18 24 32 0 54z" fill="#ffb347"/>
<path d="M470 300c-10-10-4-18 0-28 4 10 12 18 0 28z" fill="#fff0b8"/>
<g transform="translate(410 322) scale(0.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#2f7f8f"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(536 322) scale(0.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#f1d9b0"/><circle cx="0" cy="-98" r="13" fill="#8d5a3a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<path d="M0 322h640" fill="none" stroke="#241230" stroke-width="4" stroke-linecap="round" />
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#8c2f5d" rx="32"/>
<circle cx="22" cy="24" r="9" fill="#ffc27a"/>
<g transform="translate(38 54) scale(0.22)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#ffe9b8"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#ffe9b8"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#ffe9b8"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<path d="M6 48q26-10 52 0l-6 8H12z" fill="#2f7f8f"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[hero-media.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[hero-media]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd hero-media
mkdir js
ni css/media.css, js/media.js
code .
~~~

~~~bash
cd hero-media
mkdir js
touch css/media.css js/media.js
code .
~~~

**٣. طلّع الصور والفيديو من الرسومات.** الـ zip مبيشيلش غير ملفات نصية، فالصور بتتعمل عندك:

~~~bash
node make-media.js
~~~

السكربت بيشغّل [[sharp-cli]] و [[ffmpeg]] بأوامر زي اللي في الدرسين. وفي الآخر بيطبع ٩ ملفات بأحجامها.

**٤. املا الأماكن بالترتيب،** وافتح [[index.html]] بعد كل واحد. الأول هو أكبر صورة في الصفحة، فابدأ بيه.

**٥. افتح Network** وصغّر الشاشة لـ 390 واعمل reload. لازم تلاقي [[hero-tall.avif]] ومفيش [[hero-wide]]. وبعدها افتح الحل.`,
          done: R`Network على 1280 فيه [[hero-wide.avif]] بس، وعلى 390 [[hero-tall.avif]] بس. ومفيش [[<iframe>]] في الصفحة قبل الضغط، والضغط بيعمل طلب واحد ([[embed.html]]) والـ focus بيروح للمشغّل. ومع «حركة أقل» الفيديو واقف من الأول. و CLS في Lighthouse بصفر على الموبايل.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رحلات الواحة: ليلتين في بيوت الطين</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/media.css">
<script src="js/media.js" defer></script>
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="42" height="42">رحلات الواحة</p>
  <nav aria-label="أقسام الصفحة"><a href="#mood">الجو</a><a href="#days">البرنامج</a><a href="#review">ريفيو</a></nav>
</header>

<main>
  <section class="hero">
    <!-- one image per screen: the browser takes the FIRST source that matches, top to bottom -->
    <picture>
      <source media="(max-width: 40rem)" type="image/avif" srcset="images/hero-tall.avif" width="800" height="1000">
      <source media="(max-width: 40rem)" type="image/webp" srcset="images/hero-tall.webp" width="800" height="1000">
      <source media="(max-width: 40rem)" srcset="images/hero-tall.jpg" width="800" height="1000">
      <source type="image/avif" srcset="images/hero-wide.avif">
      <source type="image/webp" srcset="images/hero-wide.webp">
      <img class="hero__img" src="images/hero-wide.jpg" alt="بيوت طين ونخل حوالين عين مية وقت المغرب" width="1600" height="700" fetchpriority="high">
    </picture>
    <div class="hero__text">
      <h1>ليلتين في الواحة</h1>
      <p>رحلة بالعربية، ونوم في بيوت طين، وسما مليانة نجوم.</p>
      <a class="btn" href="#days">شوف البرنامج</a>
    </div>
  </section>

  <section class="section" aria-labelledby="mood">
    <h2 id="mood">الجو هناك</h2>
    <div class="bg-video">
      <video id="loop" muted autoplay loop playsinline poster="media/poster.jpg" aria-hidden="true">
        <source src="media/loop.webm" type="video/webm">
        <source src="media/loop.mp4" type="video/mp4">
      </video>
      <p class="bg-video__text">الصحرا بتغيّر لونها كل ساعة</p>
      <button class="bg-video__btn" id="pause" type="button" aria-pressed="false">وقّف الحركة</button>
    </div>
  </section>

  <section class="days" aria-labelledby="days">
    <div>
      <h2 id="days">تلات أيام بالترتيب</h2>
      <ol>
        <li><h3>الخميس</h3><p>بنتحرك ٦ الصبح، ونفطر في السكة، ونوصل على العصر. العشا فتّة على نار حطب.</p></li>
        <li><h3>الجمعة</h3><p>سباحة في العين، وغدا في بيت أم سالم، وبالليل تليسكوب فوق السطح.</p></li>
        <li><h3>السبت</h3><p>لفّة جِمال بدري، وسوق الخوص والتمر، ونرجع قبل الزحمة.</p></li>
      </ol>
      <p class="price"><b>٣٬٢٠٠ ج</b> للفرد، شامل النوم والأكل والمواصلات</p>
    </div>
  </section>

  <section class="section" aria-labelledby="review">
    <h2 id="review">منى راحت الشهر اللي فات</h2>
    <!-- the facade: a picture and a button. The real player loads only after the click -->
    <div class="facade" id="facade" data-src="embed.html">
      <img src="images/review.svg" alt="" width="640" height="360" loading="lazy">
      <button class="facade__play" type="button">شغّل الريفيو (٣ دقايق)</button>
    </div>
  </section>
</main>

<footer class="end"><p>رحلات الواحة، كل خميس من أكتوبر لأبريل. العربية ١٤ مكان بس.</p></footer>
</body>
</html>
~~~

~~~css css/media.css
/* hero: the picture fills the box; the text sits on it in the same grid cell */
.hero { display: grid; }
.hero > * { grid-area: 1 / 1; }
.hero__img { width: 100%; height: 100%; max-height: 80vh; object-fit: cover; }
.hero__text { align-self: end; margin: 1.5rem max(1rem, calc(50% - 34rem)); background: #2a1b52d9; }

/* background video: decoration under text, with a pause button */
.bg-video { display: grid; overflow: hidden; }
.bg-video > * { grid-area: 1 / 1; }
.bg-video video { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.bg-video__text { place-self: start center; margin-block-start: 1.25rem; padding: 0.5rem 1.2rem; background: #2a1b52cc; color: #fff; font-size: clamp(1.1rem, 0.9rem + 1.4vw, 1.9rem); font-weight: 800; text-align: center; }
.bg-video__btn { place-self: end start; margin: 0.75rem; padding: 0.45rem 1.1rem; border: 0; background: #fff; color: #2a1b52; font: inherit; font-weight: 800; cursor: pointer; }

/* facade: looks like a player, costs one picture */
.facade { display: grid; overflow: hidden; background: #1c1440; aspect-ratio: 16 / 9; }
.facade > * { grid-area: 1 / 1; }
.facade img { width: 100%; height: 100%; object-fit: cover; opacity: 0.8; }
/* opacity under 1 paints the picture in a higher layer than the button, so the button needs its own layer above it */
.facade__play { position: relative; z-index: 1; place-self: center; padding: 0.75rem 1.6rem; border: 0; background: #ffc27a; color: #2a1b52; font: inherit; font-weight: 800; cursor: pointer; }
.facade__play::before { content: ""; display: inline-block; margin-inline-end: 0.6rem; border-block: 0.45rem solid transparent; border-right: 0.8rem solid currentColor; }
.facade iframe { width: 100%; height: 100%; border: 0; }
~~~

~~~js js/media.js
// 1. background video: a pause button, and no motion at all for people who asked for less motion
const video = document.getElementById("loop");
const pause = document.getElementById("pause");
function setPlaying(on) {
  if (on) video.play(); else video.pause();
  pause.setAttribute("aria-pressed", String(!on));
}
// ask the button, not video.paused: Chrome itself pauses a muted video that is off the screen
pause.addEventListener("click", () => setPlaying(pause.getAttribute("aria-pressed") === "true"));
if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);

// 2. facade: the real player is created only when someone asks for it
const facade = document.getElementById("facade");
facade.querySelector(".facade__play").addEventListener("click", () => {
  const frame = document.createElement("iframe");
  frame.src = facade.dataset.src;
  frame.title = "ريفيو رحلة الواحة";
  frame.allow = "autoplay; fullscreen";
  facade.replaceChildren(frame);
  frame.focus();                     // the button is gone: put the keyboard on the player, not at the top of the page
});
~~~

~~~view 760 700 الصفحة (الصور هنا svg، والفيديو صورة واقفة)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رحلات الواحة: ليلتين في بيوت الطين</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/media.css">
<script src="js/media.js" defer></script>
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/logo.svg" alt="" width="42" height="42">رحلات الواحة</p>
  <nav aria-label="أقسام الصفحة"><a href="#mood">الجو</a><a href="#days">البرنامج</a><a href="#review">ريفيو</a></nav>
</header>

<main>
  <section class="hero">
    <!-- one image per screen: the browser takes the FIRST source that matches, top to bottom -->
    <picture>
      <source media="(max-width: 40rem)" srcset="art/hero-tall.svg" width="800" height="1000">
      <img class="hero__img" src="art/hero-wide.svg" alt="بيوت طين ونخل حوالين عين مية وقت المغرب" width="1600" height="700" fetchpriority="high">
    </picture>
    <div class="hero__text">
      <h1>ليلتين في الواحة</h1>
      <p>رحلة بالعربية، ونوم في بيوت طين، وسما مليانة نجوم.</p>
      <a class="btn" href="#days">شوف البرنامج</a>
    </div>
  </section>

  <section class="section" aria-labelledby="mood">
    <h2 id="mood">الجو هناك</h2>
    <div class="bg-video">
      <video id="loop" muted poster="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIwIDU0MCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iNTQwIj4KPGxpbmVhckdyYWRpZW50IGlkPSJzIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2YzYjI2YiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmZTJiMCIvPjwvbGluZWFyR3JhZGllbnQ+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iNTQwIiBmaWxsPSJ1cmwoI3MpIi8+CjxjaXJjbGUgY3g9Ijk2MCIgY3k9IjE3MCIgcj0iNjAiIGZpbGw9IiNmZmZhZjAiLz4KPHBhdGggZD0iTTAgMzAwcTI0MC0xNDAgNTIwLTIwdDUyMC0zMCA0ODAgMCA0MDAtMjB2MzEwSDB6IiBmaWxsPSIjZGQ4YTU1Ii8+CjxwYXRoIGQ9Ik0wIDM4MHEzMDAtMTIwIDY0MC0xMHQ2NDAtMjAgNjQwLTEwdjIwMEgweiIgZmlsbD0iI2M1NmE0NSIvPgo8cGF0aCBkPSJNMCA0NjBxNDAwLTcwIDkwMC0xMHQxMDIwLTEwdjEwMEgweiIgZmlsbD0iI2EzNGQzZCIvPgo8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzODAgMzM2KSBzY2FsZSgwLjQyKSI+PHBhdGggZD0iTS02MCAwbDQtNTZjLTEwLTIwLTYtMzQgMTItNDAgOC0zMCAzNC0zNCA0NC00IDEyLTI2IDM4LTI0IDQ0IDYgMTAgNCAyMCAyIDI2LTE0bDgtMjZjNC0xMCAyNi0xMCAzMiAybC00IDEwLTE2IDItMTAgMzJjLTYgMjAtMTYgMjgtMzAgMzJsNCA1NmgtOWwtOS01MC02IDUwaC05bC0zLTUwaC00MGwtNiA1MGgtOWwtMy00Ni04IDQ2eiIgZmlsbD0iIzViMmEyZSIvPjwvZz4KPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDYwIDMzOSkgc2NhbGUoMC40MikiPjxwYXRoIGQ9Ik0tNjAgMGw0LTU2Yy0xMC0yMC02LTM0IDEyLTQwIDgtMzAgMzQtMzQgNDQtNCAxMi0yNiAzOC0yNCA0NCA2IDEwIDQgMjAgMiAyNi0xNGw4LTI2YzQtMTAgMjYtMTAgMzIgMmwtNCAxMC0xNiAyLTEwIDMyYy02IDIwLTE2IDI4LTMwIDMybDQgNTZoLTlsLTktNTAtNiA1MGgtOWwtMy01MGgtNDBsLTYgNTBoLTlsLTMtNDYtOCA0NnoiIGZpbGw9IiM1YjJhMmUiLz48L2c+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0MCAzNDIpIHNjYWxlKDAuNDIpIj48cGF0aCBkPSJNLTYwIDBsNC01NmMtMTAtMjAtNi0zNCAxMi00MCA4LTMwIDM0LTM0IDQ0LTQgMTItMjYgMzgtMjQgNDQgNiAxMCA0IDIwIDIgMjYtMTRsOC0yNmM0LTEwIDI2LTEwIDMyIDJsLTQgMTAtMTYgMi0xMCAzMmMtNiAyMC0xNiAyOC0zMCAzMmw0IDU2aC05bC05LTUwLTYgNTBoLTlsLTMtNTBoLTQwbC02IDUwaC05bC0zLTQ2LTggNDZ6IiBmaWxsPSIjNWIyYTJlIi8+PC9nPgo8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MjAgMzQ1KSBzY2FsZSgwLjQyKSI+PHBhdGggZD0iTS02MCAwbDQtNTZjLTEwLTIwLTYtMzQgMTItNDAgOC0zMCAzNC0zNCA0NC00IDEyLTI2IDM4LTI0IDQ0IDYgMTAgNCAyMCAyIDI2LTE0bDgtMjZjNC0xMCAyNi0xMCAzMiAybC00IDEwLTE2IDItMTAgMzJjLTYgMjAtMTYgMjgtMzAgMzJsNCA1NmgtOWwtOS01MC02IDUwaC05bC0zLTUwaC00MGwtNiA1MGgtOWwtMy00Ni04IDQ2eiIgZmlsbD0iIzViMmEyZSIvPjwvZz4KPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIwIDMzNCkgc2NhbGUoMC40MikiPjxwYXRoIGQ9Ik0tMTQgMGwzLTQ0aDIybDMgNDRoLTEwbC00LTM0LTQgMzR6IiBmaWxsPSIjMzMzODRhIi8+PHBhdGggZD0iTS0xOC00MGMtMi0zMCAyLTQ2IDE4LTQ2czIwIDE2IDE4IDQ2eiIgZmlsbD0iI2ZmZjNkYSIvPjxjaXJjbGUgY3g9IjAiIGN5PSItOTgiIHI9IjEzIiBmaWxsPSIjNWIyYTJlIi8+PHBhdGggZD0iTS0xNC05OGExNCAxNCAwIDAgMSAyOCAwYy04LTgtMjAtOC0yOCAweiIgZmlsbD0iIzJhMWExMiIvPjwvZz4KPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUwMCA0MjApIHNjYWxlKDAuOSkiPjxwYXRoIGQ9Ik0tOCAwYzYtNjAgMi0xMjAgMTAtMTgwaDEyYy02IDYwLTIgMTIwIDggMTgweiIgZmlsbD0iIzViMmEyZSIvPjxwYXRoIGQ9Ik04LTE3NmMtNTAtNDAtMTA0LTIwLTEyOCAyMiA0Ni0xOCA4NC04IDEyOC0yMnpNOC0xNzZjNTAtNDAgMTA0LTIwIDEyOCAyMi00Ni0xOC04NC04LTEyOC0yMnoiIGZpbGw9IiMzZjU4MzgiLz48cGF0aCBkPSJNOC0xNzhjLTMwLTU4LTg0LTY4LTEyMC00NCA1MCA0IDg0IDE4IDEyMCA0NHpNOC0xNzhjMzAtNTggODQtNjggMTIwLTQ0LTUwIDQtODQgMTgtMTIwIDQ0ek04LTE3OGMtMTQtNDYtNC04MCAxNi05NCA4IDQwIDIgNzAtMTYgOTR6IiBmaWxsPSIjNGY2YjQ1Ii8+PHBhdGggZD0iTS02LTE3MGE4IDEwIDAgMSAwIDEgME0yMC0xNjhhOCAxMCAwIDEgMCAxIDAiIGZpbGw9IiNiNDU0MWYiLz48L2c+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE1NzAgNDMwKSBzY2FsZSgwLjcpIj48cGF0aCBkPSJNLTggMGM2LTYwIDItMTIwIDEwLTE4MGgxMmMtNiA2MC0yIDEyMCA4IDE4MHoiIGZpbGw9IiM1YjJhMmUiLz48cGF0aCBkPSJNOC0xNzZjLTUwLTQwLTEwNC0yMC0xMjggMjIgNDYtMTggODQtOCAxMjgtMjJ6TTgtMTc2YzUwLTQwIDEwNC0yMCAxMjggMjItNDYtMTgtODQtOC0xMjgtMjJ6IiBmaWxsPSIjM2Y1ODM4Ii8+PHBhdGggZD0iTTgtMTc4Yy0zMC01OC04NC02OC0xMjAtNDQgNTAgNCA4NCAxOCAxMjAgNDR6TTgtMTc4YzMwLTU4IDg0LTY4IDEyMC00NC01MCA0LTg0IDE4LTEyMCA0NHpNOC0xNzhjLTE0LTQ2LTQtODAgMTYtOTQgOCA0MCAyIDcwLTE2IDk0eiIgZmlsbD0iIzRmNmI0NSIvPjxwYXRoIGQ9Ik0tNi0xNzBhOCAxMCAwIDEgMCAxIDBNMjAtMTY4YTggMTAgMCAxIDAgMSAwIiBmaWxsPSIjYjQ1NDFmIi8+PC9nPgo8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNDAgNDQwKSBzY2FsZSgwLjgpIj48cGF0aCBkPSJNLTggMGM2LTYwIDItMTIwIDEwLTE4MGgxMmMtNiA2MC0yIDEyMCA4IDE4MHoiIGZpbGw9IiM1YjJhMmUiLz48cGF0aCBkPSJNOC0xNzZjLTUwLTQwLTEwNC0yMC0xMjggMjIgNDYtMTggODQtOCAxMjgtMjJ6TTgtMTc2YzUwLTQwIDEwNC0yMCAxMjggMjItNDYtMTgtODQtOC0xMjgtMjJ6IiBmaWxsPSIjM2Y1ODM4Ii8+PHBhdGggZD0iTTgtMTc4Yy0zMC01OC04NC02OC0xMjAtNDQgNTAgNCA4NCAxOCAxMjAgNDR6TTgtMTc4YzMwLTU4IDg0LTY4IDEyMC00NC01MCA0LTg0IDE4LTEyMCA0NHpNOC0xNzhjLTE0LTQ2LTQtODAgMTYtOTQgOCA0MCAyIDcwLTE2IDk0eiIgZmlsbD0iIzRmNmI0NSIvPjxwYXRoIGQ9Ik0tNi0xNzBhOCAxMCAwIDEgMCAxIDBNMjAtMTY4YTggMTAgMCAxIDAgMSAwIiBmaWxsPSIjYjQ1NDFmIi8+PC9nPgo8L3N2Zz4=" aria-hidden="true">
      </video>
      <p class="bg-video__text">الصحرا بتغيّر لونها كل ساعة</p>
      <button class="bg-video__btn" id="pause" type="button" aria-pressed="false">وقّف الحركة</button>
    </div>
  </section>

  <section class="days" aria-labelledby="days">
    <div>
      <h2 id="days">تلات أيام بالترتيب</h2>
      <ol>
        <li><h3>الخميس</h3><p>بنتحرك ٦ الصبح، ونفطر في السكة، ونوصل على العصر. العشا فتّة على نار حطب.</p></li>
        <li><h3>الجمعة</h3><p>سباحة في العين، وغدا في بيت أم سالم، وبالليل تليسكوب فوق السطح.</p></li>
        <li><h3>السبت</h3><p>لفّة جِمال بدري، وسوق الخوص والتمر، ونرجع قبل الزحمة.</p></li>
      </ol>
      <p class="price"><b>٣٬٢٠٠ ج</b> للفرد، شامل النوم والأكل والمواصلات</p>
    </div>
  </section>

  <section class="section" aria-labelledby="review">
    <h2 id="review">منى راحت الشهر اللي فات</h2>
    <!-- the facade: a picture and a button. The real player loads only after the click -->
    <div class="facade" id="facade" data-src="data:text/html;base64,PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9ImFyIiBkaXI9InJ0bCI+CjxoZWFkPgo8bWV0YSBjaGFyc2V0PSJ1dGYtOCI+Cjx0aXRsZT7Zhdi02LrZkdmEINin2YTYsdmK2YHZitmIPC90aXRsZT4KPHN0eWxlPgogIGJvZHkgeyBtYXJnaW46IDA7IGRpc3BsYXk6IGdyaWQ7IHBsYWNlLWl0ZW1zOiBjZW50ZXI7IGhlaWdodDogMTAwdmg7IGJhY2tncm91bmQ6ICMxYzE0NDA7IGNvbG9yOiAjZmZlOWI4OyBmb250OiA3MDAgMS4ycmVtICJTZWdvZSBVSSIsIHN5c3RlbS11aSwgc2Fucy1zZXJpZjsgfQo8L3N0eWxlPgo8L2hlYWQ+Cjxib2R5Pgo8IS0tIHN0YW5kLWluIGZvciB0aGUgdmlkZW8gc2l0ZSdzIHBsYXllciBwYWdlIChpbiBhIHJlYWwgc2l0ZTogdGhlIHByb3ZpZGVyJ3MgL2VtYmVkLyBsaW5rKSAtLT4KPHA+2YfZhtinINmF2LTYutmR2YQg2YXZiNmC2Lkg2KfZhNmB2YrYr9mK2Yg8L3A+CjwvYm9keT4KPC9odG1sPg==">
      <img src="images/review.svg" alt="" width="640" height="360" loading="lazy">
      <button class="facade__play" type="button">شغّل الريفيو (٣ دقايق)</button>
    </div>
  </section>
</main>

<footer class="end"><p>رحلات الواحة، كل خميس من أكتوبر لأبريل. العربية ١٤ مكان بس.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** بيوت طين ونخل حوالين عين مية وقت المغرب، وعليها «ليلتين في الواحة». تحتها صحرا بتتحرك بالراحة وعليها زرار «وقّف الحركة». وتحت صورة منى وعليها «شغّل الريفيو». على الموبايل الهيرو صورة تانية بالطول، مش نفس الصورة مقصوصة. المعاينة هنا بالرسومات والفيديو فيها واقف: الحركة شوفها من فولدرك.

**[[<picture>]] بيختار صورة واحدة:** المتصفح بيقرا الـ [[<source>]] من فوق لتحت، وبياخد **أول** واحد يناسبه، والـ [[<img>]] في الآخر للي مبيفهمش ولا واحد.

- أول تلاتة فيهم [[media="(max-width: 40rem)"]]، للموبايل. واللي بعدهم للكمبيوتر.
- جوه كل مقاس: AVIF الأول، وبعده WebP، وبعده JPEG.
- اسمها **art direction** لأن الموبايل بياخد صورة **تانية**، قصّتها مختلفة. لو نفس الصورة بس أصغر، ده شغل [[srcset]] وهو المشروع اللي بعد ده.

| الصورة | AVIF | WebP | JPEG |
|---|---|---|---|
| العريضة 1600×700 | 16.6KB | 26.6KB | 53.6KB |
| الطويلة 800×1000 | 13.0KB | 18.6KB | 36.6KB |

دي رسومات ألوانها مسطّحة. في الصور الفوتوغرافية النسب هتختلف، فقيس صورك.

**[[width]] و [[height]] على الـ [[<source>]] كمان:** دي غلطة ظهرت في القياس. أول نسخة كان الرقمين على الـ [[<img>]] بس: 1600×700. فالموبايل حجز مكان صورة عريضة، ولما الطويلة وصلت زقّت اللي تحتها، و Lighthouse قال CLS = 0.237. لما كل [[<source>]] خد مقاسه الحقيقي بقى صفر.

**فيديو الخلفية:** من غير [[muted]] المتصفح بيمنع [[autoplay]]، ومن غير [[playsinline]] الـ iPhone بيفتحه شاشة كاملة. و WebM مكتوب الأول لأنه أصغر هنا: 47KB قصاد 91KB. و [[aria-hidden="true"]] لأنه زينة، والمعنى في الجملة اللي فوقه.

**زرار الإيقاف:** WCAG بيطلب طريقة توقف أي حركة بتكمّل أكتر من ٥ ثواني. والكود بيسأل الزرار نفسه ([[aria-pressed]]) مش [[video.paused]]: اتقاس إن Chrome بيوقّف الفيديو الصامت لوحده وهو برّه الشاشة، فـ [[video.paused]] ممكن تقول «واقف» والمستخدم مداسش حاجة.

**الـ facade:** مشغّل موقع الفيديو بيحمّل سكربتات كتير حتى لو محدش شغّله. هنا صورة وزرار، والـ [[<iframe>]] بيتعمل ساعة الضغط. وبعدها الزرار بيختفي، فالـ [[focus()]] بينقل الكيبورد للمشغّل بدل ما يرجع لأول الصفحة.

**ليه [[z-index: 1]] على زرار التشغيل؟** الصورة عليها [[opacity: 0.8]]، وأي حاجة [[opacity]] بتاعتها أقل من 1 بتترسم فوق العناصر العادية. من غير السطر ده الصورة بتغطّي الزرار والضغطة متوصلوش.

| الشاشة | صورة الهيرو | iframe قبل الضغط | الفيديو |
|---|---|---|---|
| 1280 | [[hero-wide.avif]] | 0 | [[loop.webm]] |
| 390 | [[hero-tall.avif]] | 0 | [[loop.webm]] |
| حركة أقل | | 0 | واقف، و [[aria-pressed]] بـ true |` },
        { lvl: "متوسط",
          dir: "srcset-album",
          t: R`ألبوم بـ srcset و sizes: المتصفح بيختار المقاس`,
          pic: "srcset-album",
          what: R`ألبوم رحلة «بحيرة الفيروز» (متخيلة)، جواب بريد جوي وتحته أربع كروت. الصفحة شغالة وبتعرض الرسومات الأصلية. عليك تحوّلها لصور حقيقية بمقاسات، وتكتب [[css/album.css]]:
• كل صورة بـ ٣ مقاسات (480 و 960 و 1440) في [[srcset]] بـ [[w]].
• [[sizes]] بيقول للمتصفح الصورة هتطلع قد إيه: عمود واحد على الموبايل، وعمودين من 48rem.
• [[width]] و [[height]] على كل صورة، وآخر اتنين [[loading="lazy"]].
• وبعدها قيس: المتصفح اختار أنهي ملف على كل شاشة؟
من درس [[picture]].`,
          tree: R`srcset-album/ | فولدر الألبوم
  index.html | الجواب والكروت. وانت بتغيّر الأربع صور
  css/ | ملفات الشكل
    theme.css | الجواب والطابع والألوان. جاهز ومتلمسهوش
    album.css | عرض الصفحة والأعمدة ومقاس الصورة. انت اللي بتعمله | الأرقام اللي فيه هي نفسها اللي هتكتبها في sizes
  art/ | الرسومات الأصلية: trip-1 لحد trip-4 | الأصل الكبير بيتحفظ هنا والزائر مبيحمّلوش
  images/ | اللي الصفحة بتقراه
    trip-1-480.webp | العرض في آخر الاسم، وكل صورة ليها ٣ | كده srcset بيتكتب من غير ما تفتح الملفات
    trip-1-960.webp | المتوسط
    trip-1-1440.webp | الكبير، والباقي بنفس الطريقة لحد trip-4
    stamp.svg | الطابع، ومعاه الختم mark.svg واللوجو
  make-sizes.js | بيطلّع الـ ١٢ صورة من art/`,
          ready: R`الفولدر فيه الصفحة والأربع رسومات وسكربت المقاسات. ناقصه [[css/album.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحيرة الفيروز: ألبوم الرحلة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/album.css">
</head>
<body>
<header class="letter">
  <div class="letter__in">
    <div>
      <p class="from">من: نور، وسامح، والشلة</p>
      <h1>بحيرة الفيروز</h1>
      <p class="to">إلى: إحنا بعد عشر سنين</p>
    </div>
    <img class="mark" src="images/mark.svg" alt="" width="240" height="240">
    <img class="stamp" src="images/stamp.svg" alt="" width="200" height="240">
  </div>
</header>

<main class="page">
  <h2>أربع أيام، أربع كروت</h2>
  <ul class="album">
    <li><figure>
      <img src="art/trip-1.svg" alt="مرسى خشب ممدود في البحيرة، وحواليه تلات مراكب شراع">
      <figcaption><b>المرسى الصبح</b> وصلنا ٦ ونص، والمية لسه نايمة. سامح نزل على المرسى قبل الشنط.</figcaption>
    </figure></li>
    <li><figure>
      <img src="art/trip-2.svg" alt="فرشتين فاكهة وفخار في سوق ضيّق، وفوقه فوانيس ملونة">
      <figcaption><b>السوق القديم</b> اشترينا ٣ فوانيس وقلنا واحد بس. البياع كسب.</figcaption>
    </figure></li>
    <li><figure>
      <img src="art/trip-3.svg" alt="كوبري خشب فوق البحيرة منوّر بفوانيس، والقمر هلال">
      <figcaption><b>الكوبري بالليل</b> الكوبري بيتهز لما اتنين يمشوا سوا، فمشينا خمسة.</figcaption>
    </figure></li>
    <li><figure>
      <img src="art/trip-4.svg" alt="خيمة حمرا ومركب أصفر على الشط، والجبل وراهم">
      <figcaption><b>شط البحيرة</b> آخر يوم. محدش عايز يلم الخيمة.</figcaption>
    </figure></li>
  </ul>

  <section class="bag" aria-labelledby="bag">
    <h2 id="bag">لو هتروح بعدنا</h2>
    <ul>
      <li><b>خد معاك</b> جاكت حتى في مايو، وكشاف، وكاش: مفيش ماكينة.</li>
      <li><b>المركب</b> بـ ٦٠ جنيه في الساعة، وعم فتحي بيسيبها أطول من ساعة.</li>
      <li><b>الأوضة</b> اللي على المرسى مفيهاش شبكة، وده أحلى حاجة فيها.</li>
    </ul>
  </section>
</main>

<footer class="end"><p>الصور مرسومة، والبحيرة متخيلة، والفوانيس التلاتة لسه في الصالة.</p></footer>
</body>
</html>
~~~

~~~css css/theme.css
/* بحيرة الفيروز: جواب بريد جوي وكروت. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --navy: #22406b; --red: #c23c2e; --paper: #fffdf7; --kraft: #e4d5bb; --ink: #1d2a40; }
body { margin: 0; background: var(--kraft); color: var(--ink); font: 1.0625rem/1.8 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }
img { max-width: 100%; }

/* الجواب: شريط البريد الجوي حواليه */
.letter { padding: 14px; background: repeating-linear-gradient(-45deg, var(--red) 0 26px, var(--paper) 26px 44px, var(--navy) 44px 70px, var(--paper) 70px 88px); }
.letter__in { position: relative; display: flex; align-items: center; min-height: 17rem; padding: 2rem max(1rem, calc(50% - 31rem)); background: var(--paper); overflow: hidden; }
h1 { color: var(--navy); font-size: clamp(2.6rem, 1.4rem + 5.4vw, 5.4rem); font-weight: 900; line-height: 1.2; }
.from, .to { width: fit-content; padding-inline-end: 3rem; border-block-end: 2px solid #b9c3d3; font-size: 1.15rem; }
.stamp { width: clamp(5.5rem, 14vw, 10.5rem); height: auto; margin-inline-start: auto; align-self: start; rotate: 3deg; filter: drop-shadow(0 3px 6px #0004); }
.mark { position: absolute; inset-inline-end: max(4rem, calc(50% - 22rem)); inset-block-start: 4.5rem; width: clamp(6rem, 15vw, 11rem); height: auto; rotate: -14deg; opacity: 0.55; z-index: 1; }
@media (max-width: 40rem) { .letter__in { align-items: end; } .stamp { position: absolute; inset: 1rem auto auto 1rem; } .mark { inset: 2.5rem auto auto 4rem; } }

.page { padding-block: 2.5rem 3rem; }
h2 { font-size: clamp(1.6rem, 1.2rem + 1.6vw, 2.2rem); font-weight: 900; }
.album li { background: var(--paper); }
figcaption b { display: block; color: var(--red); font-size: 1.3rem; }

.bag { margin-block-start: 2.5rem; padding: 1.5rem clamp(1rem, 4vw, 2rem); background: var(--navy); color: #fff; }
.bag li { padding-block: 0.7rem; border-block-start: 1px solid #ffffff55; }
.bag ul { margin-block-start: 0.75rem; }
.bag b { color: #ffd98a; }
.end { padding: 1.5rem 1rem; text-align: center; }
~~~

~~~js make-sizes.js
// node make-sizes.js : every art/trip-N.svg becomes three real pictures, 480, 960 and 1440 pixels wide
const { execSync } = require("child_process");
const fs = require("fs");
for (const n of [1, 2, 3, 4]) {
  for (const w of [480, 960, 1440]) {
    const out = $__btimages/trip-$__{n}-$__{w}.webp$__bt;
    execSync($__btnpx --yes sharp-cli -i art/trip-$__{n}.svg -o $__{out} --format webp resize $__{w}$__bt);
    console.log(out, fs.statSync(out).size, "bytes");
  }
}
~~~

~~~svg art/trip-1.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 960" width="1440" height="960">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#ffd9b0"/><stop offset="1" stop-color="#fff0d6"/></linearGradient><rect x="0" y="0" width="1440" height="960" fill="url(#s)"/>
<circle cx="1080" cy="300" r="90" fill="#fff"/>
<path d="M0 460l220-190 180 150 200-220 260 250 180-130 220 160 180-90v220H0z" fill="#9fb7c9"/>
<path d="M0 500l300-90 320 80 400-100 420 110v110H0z" fill="#6f94a8"/>
<rect x="0" y="560" width="1440" height="400" fill="#4d9aa8"/>
<path d="M1092.1 758.1h37.5M313.6 785.6h101M722.1 646.8h80.8M958.9 823.7h43.7M718.7 913.2h84.1M657.5 638.4h44M891.2 639.3h83M418.9 847.8h110.8M171.6 616.7h37M41.9 622.6h87.3M1359.1 872.7h79.7M109.8 690.5h103.1M987.8 721.5h45.2M1196.9 649.5h43.1M1063.9 806.3h91.5M510.9 870.5h115.6M765.6 727.3h84.2M832.6 743.1h38.7M999 913.7h93.6M1142.8 618.2h52M420.2 651.5h59.8M1047.4 892.7h117.1M74.6 623.3h65.3M740.8 783.2h110.1M1094.7 867.1h110.7M66.5 726.1h108M50.4 751.3h66M828.1 869.8h91M896.5 607.7h90.7M755.1 698.3h103.8M234.3 605.9h44.6M983 624.4h46.7M958.2 641.7h44.7M5.3 646.6h45.7M997.1 711.8h106M945.3 722h64.2" stroke="#cfeaea" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<path d="M420 960l90-340h110l160 340z" fill="#b57a45"/>
<path d="M498 650H636M488.4 686H653M477.6 722H670M465.6 758H687M452.4 794H704M438 830H721M422.4 866H738M405.6 902H755M387.6 938H772" fill="none" stroke="#8a5528" stroke-width="5" stroke-linecap="round" />
<rect x="470" y="600" width="16" height="150" fill="#6b4022"/>
<rect x="640" y="600" width="16" height="150" fill="#6b4022"/>
<g transform="translate(300 700) scale(1.7)"><path d="M-60 0h124l-22 30h-78z" fill="#d1493a"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff" opacity="0.8"/></g>
<g transform="translate(860 660) scale(1.3)"><path d="M-60 0h124l-22 30h-78z" fill="#22577a"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#ffe9b8"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#ffe9b8" opacity="0.8"/></g>
<g transform="translate(1180 760) scale(2.1)"><path d="M-60 0h124l-22 30h-78z" fill="#2f7d6b"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff" opacity="0.8"/></g>
<g transform="translate(590 840) scale(2)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d1493a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(650 850) scale(1.4)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#f2b134"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<path d="M240 380q26-20 52 0q26-20 52 0M380 330q20-16 40 0q20-16 40 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" />
</svg>
~~~

~~~svg art/trip-2.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 960" width="1440" height="960">
<rect x="0" y="0" width="1440" height="960" fill="#e2b07a"/>
<rect x="0" y="0" width="480" height="800" fill="#d1905c"/>
<rect x="960" y="0" width="480" height="800" fill="#c9814f"/>
<rect x="480" y="0" width="480" height="800" fill="#f3d19c"/>
<path d="M560 800V330a160 160 0 0 1 320 0v470z" fill="#7fb3bd"/>
<path d="M560 560q160-80 320 0v240H560z" fill="#cfe2d4"/>
<path d="M76.7 97.5h60v75h-60zM210 97.5h60v75h-60zM343.3 97.5h60v75h-60zM76.7 247.5h60v75h-60zM210 247.5h60v75h-60zM343.3 247.5h60v75h-60z" fill="#6b3a22"/>
<path d="M1036.7 97.5h60v75h-60zM1170 97.5h60v75h-60zM1303.3 97.5h60v75h-60zM1036.7 247.5h60v75h-60zM1170 247.5h60v75h-60zM1303.3 247.5h60v75h-60z" fill="#6b3a22"/>
<path d="M0 380q360 90 720 10t720 0" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" />
<g transform="translate(120 404)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#d1493a"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(330 424)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#2f8f9d"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(540 416)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#f2b134"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(760 398)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#d1493a"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(960 396)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#2f8f9d"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(1180 404)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#f2b134"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(1360 390)"><path d="M0-10v24" fill="none" stroke="#4a2c1a" stroke-width="4" stroke-linecap="round" /><path d="M-20 14h40l10 40-30 24-30-24z" fill="#d1493a"/><path d="M-10 24h20l4 26-14 12-14-12z" fill="#fff1d8"/></g>
<g transform="translate(60 0)"><rect x="10" y="470" width="16" height="300" fill="#4a2c1a"/><rect x="314" y="470" width="16" height="300" fill="#4a2c1a"/><path d="M0 420h57v80a28 28 0 0 1-57 0z" fill="#d1493a"/><path d="M57 420h57v80a28 28 0 0 1-57 0z" fill="#fff1d8"/><path d="M114 420h57v80a28 28 0 0 1-57 0z" fill="#d1493a"/><path d="M171 420h57v80a28 28 0 0 1-57 0z" fill="#fff1d8"/><path d="M228 420h57v80a28 28 0 0 1-57 0z" fill="#d1493a"/><path d="M285 420h57v80a28 28 0 0 1-57 0z" fill="#fff1d8"/><rect x="0" y="640" width="340" height="130" fill="#8a5528"/><rect x="0" y="640" width="340" height="18" fill="#b57a45"/><path d="M16 640q24-60 48 0z" fill="#f2b134"/><path d="M76 640q24-60 48 0z" fill="#d1493a"/><path d="M136 640q24-60 48 0z" fill="#6d8a3a"/><path d="M196 640q24-60 48 0z" fill="#f2b134"/><path d="M256 640q24-60 48 0z" fill="#8c3a6b"/></g>
<g transform="translate(1040 0)"><rect x="10" y="470" width="16" height="300" fill="#4a2c1a"/><rect x="314" y="470" width="16" height="300" fill="#4a2c1a"/><path d="M0 420h57v80a28 28 0 0 1-57 0z" fill="#2f7d6b"/><path d="M57 420h57v80a28 28 0 0 1-57 0z" fill="#fff1d8"/><path d="M114 420h57v80a28 28 0 0 1-57 0z" fill="#2f7d6b"/><path d="M171 420h57v80a28 28 0 0 1-57 0z" fill="#fff1d8"/><path d="M228 420h57v80a28 28 0 0 1-57 0z" fill="#2f7d6b"/><path d="M285 420h57v80a28 28 0 0 1-57 0z" fill="#fff1d8"/><rect x="0" y="640" width="340" height="130" fill="#8a5528"/><rect x="0" y="640" width="340" height="18" fill="#b57a45"/><path d="M28 640c-6-30 0-50 14-56v-12h16v12c14 6 20 26 14 56z" fill="#d1493a"/><path d="M98 640c-6-30 0-50 14-56v-12h16v12c14 6 20 26 14 56z" fill="#22577a"/><path d="M168 640c-6-30 0-50 14-56v-12h16v12c14 6 20 26 14 56z" fill="#f2b134"/><path d="M238 640c-6-30 0-50 14-56v-12h16v12c14 6 20 26 14 56z" fill="#2f7d6b"/></g>
<rect x="0" y="770" width="1440" height="190" fill="#c99a66"/>
<path d="M0 830H1440M0 896H1440M300 770l-110 190M720 770v190M1140 770l110 190" fill="none" stroke="#ab7c4b" stroke-width="5" stroke-linecap="round" />
<g transform="translate(230 765) scale(1.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#fff1d8"/><circle cx="0" cy="-98" r="13" fill="#8d5a3a"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(1220 765) scale(1.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#22577a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(620 900) scale(2.4)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d1493a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(720 905) scale(2.4)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#2f8f9d"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(850 860) scale(1.9)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#8c3a6b"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
</svg>
~~~

~~~svg art/trip-3.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 960" width="1440" height="960">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#0e1b3d"/><stop offset="0.5" stop-color="#20386b"/><stop offset="1" stop-color="#3f5f8f"/></linearGradient><rect x="0" y="0" width="1440" height="960" fill="url(#s)"/>
<path d="M159.7 344.3h.1M363.3 10.5h.1M236.8 184.8h.1M989.3 172h.1M1240.9 405.3h.1M614.3 411.8h.1M33.5 89.9h.1M221.7 373.5h.1M470.4 240.9h.1M10.1 6.3h.1M827.6 100.9h.1M1364.5 156.5h.1M124.2 189.9h.1M525.9 110.6h.1M360.3 303h.1M788.1 204.4h.1M1309.7 155.2h.1M1130.2 347.2h.1M127 82.3h.1M914.8 214.1h.1M670.9 146.8h.1M927.4 233.9h.1M726.2 167.3h.1M365.7 374h.1M657.4 169.4h.1M867.6 345.9h.1M1428 327.7h.1M617.6 182.9h.1M333.5 140.5h.1M1350.4 105.5h.1M1338.8 117.3h.1M597.8 191.3h.1M1085.7 411.5h.1M568.2 372.5h.1M64.3 387.5h.1M298.5 11.8h.1M1285.3 221.5h.1M377.3 331h.1M77.8 374.7h.1M24.7 295.3h.1M107.4 311.5h.1M1087.6 126.2h.1M996.9 265.9h.1M1187.4 273.3h.1M486.3 106.8h.1M1371.1 366.9h.1M401 89.3h.1M203.8 200.9h.1M1192.9 79.7h.1M85.4 38.7h.1M1163.5 41.1h.1M1243 271.1h.1M1356.8 289.3h.1M942.4 384.1h.1M1395 215.8h.1M1077.6 245.3h.1M918.4 159.4h.1M450.6 235.3h.1M1052.2 185.9h.1M546.4 104.7h.1M761.3 150.9h.1M690 234.2h.1M1170.7 120h.1M926.4 374.3h.1M1245.4 368.8h.1M580.7 65.7h.1M670.4 75.6h.1M317.3 241.5h.1M1250.4 326.3h.1M106 259.3h.1" stroke="#fff" stroke-width="5.5" stroke-linecap="round" opacity=".8"/>
<circle cx="300" cy="200" r="70" fill="#fff3cf"/>
<circle cx="330" cy="184" r="62" fill="#122349"/>
<path d="M0 520l260-160 240 130 260-190 300 210 180-90 200 110v160H0z" fill="#1a2c55"/>
<rect x="0" y="620" width="1440" height="340" fill="#152a4f"/>
<path d="M460.9 726.9h86.2M564.4 745.2h88.8M115.7 893.4h86.9M1207.2 680.1h46M1143.8 729.8h55.4M665.8 879.4h99.5M683.3 806.9h76.5M124.3 798.2h38.5M220.9 705.5h114.2M1028.4 792.5h82.2M354 766.6h43.7M301.5 760.3h113.8M851.5 925.7h84.8M1273.6 741.8h70.1M1094.2 730h81.1M976.3 780.8h59.8M114.6 737.6h78.2M288.5 870.2h110M1105.9 703.9h88M582.6 816.1h38.6M1147 923.8h92.5M1301 817.3h84M1346.8 766.8h75.1M479.3 828.5h109.6M1180.7 863.1h58.1M438.7 719.8h85.2M1306.4 817.1h69.5M1319.4 893.1h64.2M369.6 695.1h35.5M280.2 916.2h73" stroke="#ffcf7a" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
<path d="M-20 560Q720 760 1460 560" fill="none" stroke="#6b4022" stroke-width="26" stroke-linecap="round" />
<path d="M-20 440Q720 640 1460 440" fill="none" stroke="#8a5528" stroke-width="9" stroke-linecap="round" />
<path d="M40 456v120M130 476v120M220 494v120M310 509v120M400 521v120M490 530v120M580 536v120M670 540v120M760 540v120M850 537v120M940 531v120M1030 522v120M1120 511v120M1210 496v120M1300 479v120M1390 458v120" fill="none" stroke="#8a5528" stroke-width="7" stroke-linecap="round" />
<circle cx="85" cy="500.4" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M72 478h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="265" cy="536.2" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M252 514h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="445" cy="560.2" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M432 538h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="625" cy="572.4" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M612 550h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="805" cy="572.7" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M792 551h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="985" cy="561.2" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M972 539h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="1165" cy="537.8" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M1152 516h26l6 34h-38z" fill="#ffdf9e"/>
<circle cx="1345" cy="502.7" r="44" fill="#ffcf7a" opacity="0.22"/>
<path d="M1332 481h26l6 34h-38z" fill="#ffdf9e"/>
<rect x="-10" y="400" width="40" height="300" fill="#4a2c1a"/>
<rect x="1410" y="400" width="40" height="300" fill="#4a2c1a"/>
<g transform="translate(640 652) scale(1.25)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#d1493a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(690 655) scale(1.25)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#f2b134"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(120 900) scale(1.6)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#0b1530"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0b1c34"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#0f2440"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
<g transform="translate(1330 920) scale(1.8)"><path d="M-8 0c6-60 2-120 10-180h12c-6 60-2 120 8 180z" fill="#0b1530"/><path d="M8-176c-50-40-104-20-128 22 46-18 84-8 128-22zM8-176c50-40 104-20 128 22-46-18-84-8-128-22z" fill="#0b1c34"/><path d="M8-178c-30-58-84-68-120-44 50 4 84 18 120 44zM8-178c30-58 84-68 120-44-50 4-84 18-120 44zM8-178c-14-46-4-80 16-94 8 40 2 70-16 94z" fill="#0f2440"/><path d="M-6-170a8 10 0 1 0 1 0M20-168a8 10 0 1 0 1 0" fill="#b4541f"/></g>
</svg>
~~~

~~~svg art/trip-4.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 960" width="1440" height="960">
<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#7cc3d8"/><stop offset="1" stop-color="#e6f3e8"/></linearGradient><rect x="0" y="0" width="1440" height="960" fill="url(#s)"/>
<path d="M200 160q70-60 150 0 80-26 130 26H160q0-26 40-26z" fill="#fff" opacity="0.9"/>
<path d="M0 440l300-240 260 210 240-280 320 290 320-200v340H0z" fill="#7a9a8a"/>
<path d="M740 190l60-60 70 64-40-10-30 24-26-20z" fill="#fff"/>
<path d="M0 500q360-120 720-20t720-20v160H0z" fill="#4f7d62"/>
<rect x="0" y="580" width="1440" height="200" fill="#3a9aa6"/>
<path d="M1036.2 682.3h35M345.9 689.4h80.3M1333.2 602.5h89.5M1009.9 625.3h38.1M112.2 717.6h84.5M953 721.4h59.5M961 718.7h36.3M1108.6 746.9h74.7M629.6 719.5h38.6M222.9 648.8h43.4M690.6 630h92.2M36 652.8h55.2M168.3 633.5h60.9M1039.8 679.2h98.6M742.2 689.6h99.5M495.3 748.1h51.4M1103.1 746.7h37.7M604.2 603.6h75.2M238.1 634.7h74.8M751.7 667.9h37.1M752 721h83.4M1318.8 625.9h114.8" stroke="#d8f0ec" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
<path d="M0 960V780q400-70 780-20t660-20v220z" fill="#e9cf9b"/>
<path d="M0 780q400-70 780-20t660-20v18q-300-40-660 14T0 800z" fill="#fff" opacity="0.75"/>
<g transform="translate(420 850)"><path d="M-170 60L0-150 170 60z" fill="#d1493a"/><path d="M0-150L40 60h130z" fill="#a5352a"/><path d="M-30 60L0-60 30 60z" fill="#4a1d18"/></g>
<g transform="translate(840 880) rotate(-6)"><path d="M-190 0q190 60 380 0-40 46-190 46T-190 0z" fill="#f2b134"/><path d="M-190 0q190-26 380 0-190 40-380 0z" fill="#c98a1c"/><path d="M-120-60L120 40" fill="none" stroke="#6b4022" stroke-width="9" stroke-linecap="round" /><path d="M-140-76l34 6-8 26-34-8z" fill="#d1493a"/></g>
<g transform="translate(1090 900) scale(2.1)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#22577a"/><circle cx="0" cy="-98" r="13" fill="#c98d5f"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(1160 905) scale(2)"><path d="M-14 0l3-44h22l3 44h-10l-4-34-4 34z" fill="#33384a"/><path d="M-18-40c-2-30 2-46 18-46s20 16 18 46z" fill="#fff"/><circle cx="0" cy="-98" r="13" fill="#e0ac7c"/><path d="M-14-98a14 14 0 0 1 28 0c-8-8-20-8-28 0z" fill="#2a1a12"/></g>
<g transform="translate(1330 800) scale(2.1)"><path d="M-7 0c4-30 2-60 0-90h14c-2 30-4 60 2 90z" fill="#5b3a1e"/><circle cx="-30" cy="-100" r="38" fill="#3f7441"/><circle cx="30" cy="-104" r="40" fill="#3f7441"/><circle cx="0" cy="-138" r="44" fill="#3f7441"/><circle cx="-22" cy="-124" r="26" fill="#5c9450"/><circle cx="16" cy="-146" r="24" fill="#5c9450"/></g>
<g transform="translate(90 790) scale(1.7)"><path d="M-7 0c4-30 2-60 0-90h14c-2 30-4 60 2 90z" fill="#5b3a1e"/><circle cx="-30" cy="-100" r="38" fill="#3f7441"/><circle cx="30" cy="-104" r="40" fill="#3f7441"/><circle cx="0" cy="-138" r="44" fill="#3f7441"/><circle cx="-22" cy="-124" r="26" fill="#5c9450"/><circle cx="16" cy="-146" r="24" fill="#5c9450"/></g>
</svg>
~~~

~~~svg images/stamp.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240">
<path d="M0 0h200v240H0z" fill="#fff"/>
<path d="M5 0a5 5 0 0 0 10 0zM5 240a5 5 0 0 1 10 0zM25 0a5 5 0 0 0 10 0zM25 240a5 5 0 0 1 10 0zM45 0a5 5 0 0 0 10 0zM45 240a5 5 0 0 1 10 0zM65 0a5 5 0 0 0 10 0zM65 240a5 5 0 0 1 10 0zM85 0a5 5 0 0 0 10 0zM85 240a5 5 0 0 1 10 0zM105 0a5 5 0 0 0 10 0zM105 240a5 5 0 0 1 10 0zM125 0a5 5 0 0 0 10 0zM125 240a5 5 0 0 1 10 0zM145 0a5 5 0 0 0 10 0zM145 240a5 5 0 0 1 10 0zM165 0a5 5 0 0 0 10 0zM165 240a5 5 0 0 1 10 0zM185 0a5 5 0 0 0 10 0zM185 240a5 5 0 0 1 10 0zM0 5a5 5 0 0 1 0 10zM200 5a5 5 0 0 0 0 10zM0 25a5 5 0 0 1 0 10zM200 25a5 5 0 0 0 0 10zM0 45a5 5 0 0 1 0 10zM200 45a5 5 0 0 0 0 10zM0 65a5 5 0 0 1 0 10zM200 65a5 5 0 0 0 0 10zM0 85a5 5 0 0 1 0 10zM200 85a5 5 0 0 0 0 10zM0 105a5 5 0 0 1 0 10zM200 105a5 5 0 0 0 0 10zM0 125a5 5 0 0 1 0 10zM200 125a5 5 0 0 0 0 10zM0 145a5 5 0 0 1 0 10zM200 145a5 5 0 0 0 0 10zM0 165a5 5 0 0 1 0 10zM200 165a5 5 0 0 0 0 10zM0 185a5 5 0 0 1 0 10zM200 185a5 5 0 0 0 0 10zM0 205a5 5 0 0 1 0 10zM200 205a5 5 0 0 0 0 10zM0 225a5 5 0 0 1 0 10zM200 225a5 5 0 0 0 0 10z" fill="#22406b"/>
<rect x="16" y="16" width="168" height="208" fill="#7cc3d8"/>
<path d="M16 150l50-60 40 44 36-50 42 60v80H16z" fill="#4f7d62"/>
<rect x="16" y="160" width="168" height="64" fill="#3a9aa6"/>
<g transform="translate(100 178) scale(0.75)"><path d="M-60 0h124l-22 30h-78z" fill="#d1493a"/><path d="M-60 0h124l-5 8h-113z" fill="#fff" opacity="0.5"/><path d="M0 0V-120" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round" /><path d="M4-118C50-80 58-40 54-10H4z" fill="#fff6e0"/><path d="M-4-96C-34-66-42-34-44-10H-4z" fill="#fff6e0" opacity="0.8"/></g>
<circle cx="150" cy="52" r="18" fill="#fff3cf"/>
</svg>
~~~

~~~svg images/mark.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
<path d="M120 10a110 110 0 1 0 .1 0M120 34a86 86 0 1 0 .1 0" fill="none" stroke="#22406b" stroke-width="6" stroke-linecap="round" />
<path d="M44 100h152M44 120h152M44 140h152" fill="none" stroke="#22406b" stroke-width="6" stroke-linecap="round" />
<path d="M150 176l-30-16-30 16M120 160V60M96 78l24-20 24 20" fill="none" stroke="#22406b" stroke-width="6" stroke-linecap="round" />
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#22406b" rx="8"/>
<rect x="8" y="16" width="48" height="34" fill="#fff"/>
<path d="M8 16h8l-8 8zM24 16h10L8 42V32zM42 16h10l-34 34H8zM56 20v10L36 50H26zM56 38v10l-2 2H44z" fill="#d1493a"/>
<rect x="13" y="21" width="38" height="24" fill="#fff"/>
<path d="M14 22l18 13 18-13" fill="none" stroke="#22406b" stroke-width="3" stroke-linecap="round" />
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[srcset-album.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[srcset-album]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd srcset-album
ni css/album.css
code .
~~~

~~~bash
cd srcset-album
touch css/album.css
code .
~~~

**٣. طلّع المقاسات:**

~~~bash
node make-sizes.js
~~~

بيطبع ١٢ سطر، وأصغر ملف حوالي 6KB وأكبرهم حوالي 26KB.

**٤. اكتب [[css/album.css]] الأول، وبعده [[sizes]].** لأن [[sizes]] بتوصف اللي الـ CSS عمله. وانت بتكتب، احسب عرض الصورة بنفسك على الشاشتين.

**٥. قيس.** من DevTools شغّل وضع الأجهزة، واختار 360 وكثافة 2، واعمل reload. وفي الـ Console اكتب [[document.querySelector(".album img").currentSrc]]. وبعدها افتح الحل.`,
          done: R`على 360 عرض الصورة 328، والمتصفح اختار 480 بكثافة 1، و 960 بكثافة 2، و 1440 بكثافة 3. وعلى 800 العرض 376 والاختيار 480. وعلى 1280 العرض 488 والاختيار 960. ومفيش scroll أفقي.`,
          sol: R`~~~css css/album.css
.page { max-width: 64rem; margin-inline: auto; padding-inline: 1rem; }   /* 1rem each side: that is the "2rem" in sizes */

/* phone: one column. 48rem and up: two columns with a 1rem gap */
.album { display: grid; gap: 1rem; margin-block-start: 1rem; }
@media (min-width: 48rem) { .album { grid-template-columns: 1fr 1fr; } }

figure { margin: 0; }
.album img { display: block; width: 100%; height: auto; }     /* the picture is as wide as its card: no padding around it */
figcaption { padding: 0.8rem 1.1rem 1.1rem; }
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحيرة الفيروز: ألبوم الرحلة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/album.css">
</head>
<body>
<header class="letter">
  <div class="letter__in">
    <div>
      <p class="from">من: نور، وسامح، والشلة</p>
      <h1>بحيرة الفيروز</h1>
      <p class="to">إلى: إحنا بعد عشر سنين</p>
    </div>
    <img class="mark" src="images/mark.svg" alt="" width="240" height="240">
    <img class="stamp" src="images/stamp.svg" alt="" width="200" height="240">
  </div>
</header>

<main class="page">
  <h2>أربع أيام، أربع كروت</h2>
  <ul class="album">
    <li><figure>
      <img src="images/trip-1-960.webp"
           srcset="images/trip-1-480.webp 480w, images/trip-1-960.webp 960w, images/trip-1-1440.webp 1440w"
           sizes="(min-width: 48rem) calc((min(100vw, 64rem) - 3rem) / 2), calc(100vw - 2rem)"
           alt="مرسى خشب ممدود في البحيرة، وحواليه تلات مراكب شراع" width="1440" height="960">
      <figcaption><b>المرسى الصبح</b> وصلنا ٦ ونص، والمية لسه نايمة. سامح نزل على المرسى قبل الشنط.</figcaption>
    </figure></li>
    <li><figure>
      <img src="images/trip-2-960.webp"
           srcset="images/trip-2-480.webp 480w, images/trip-2-960.webp 960w, images/trip-2-1440.webp 1440w"
           sizes="(min-width: 48rem) calc((min(100vw, 64rem) - 3rem) / 2), calc(100vw - 2rem)"
           alt="فرشتين فاكهة وفخار في سوق ضيّق، وفوقه فوانيس ملونة" width="1440" height="960">
      <figcaption><b>السوق القديم</b> اشترينا ٣ فوانيس وقلنا واحد بس. البياع كسب.</figcaption>
    </figure></li>
    <li><figure>
      <img src="images/trip-3-960.webp"
           srcset="images/trip-3-480.webp 480w, images/trip-3-960.webp 960w, images/trip-3-1440.webp 1440w"
           sizes="(min-width: 48rem) calc((min(100vw, 64rem) - 3rem) / 2), calc(100vw - 2rem)"
           alt="كوبري خشب فوق البحيرة منوّر بفوانيس، والقمر هلال" width="1440" height="960" loading="lazy">
      <figcaption><b>الكوبري بالليل</b> الكوبري بيتهز لما اتنين يمشوا سوا، فمشينا خمسة.</figcaption>
    </figure></li>
    <li><figure>
      <img src="images/trip-4-960.webp"
           srcset="images/trip-4-480.webp 480w, images/trip-4-960.webp 960w, images/trip-4-1440.webp 1440w"
           sizes="(min-width: 48rem) calc((min(100vw, 64rem) - 3rem) / 2), calc(100vw - 2rem)"
           alt="خيمة حمرا ومركب أصفر على الشط، والجبل وراهم" width="1440" height="960" loading="lazy">
      <figcaption><b>شط البحيرة</b> آخر يوم. محدش عايز يلم الخيمة.</figcaption>
    </figure></li>
  </ul>

  <section class="bag" aria-labelledby="bag">
    <h2 id="bag">لو هتروح بعدنا</h2>
    <ul>
      <li><b>خد معاك</b> جاكت حتى في مايو، وكشاف، وكاش: مفيش ماكينة.</li>
      <li><b>المركب</b> بـ ٦٠ جنيه في الساعة، وعم فتحي بيسيبها أطول من ساعة.</li>
      <li><b>الأوضة</b> اللي على المرسى مفيهاش شبكة، وده أحلى حاجة فيها.</li>
    </ul>
  </section>
</main>

<footer class="end"><p>الصور مرسومة، والبحيرة متخيلة، والفوانيس التلاتة لسه في الصالة.</p></footer>
</body>
</html>
~~~

~~~view 760 640 الألبوم (الصور هنا svg)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحيرة الفيروز: ألبوم الرحلة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/album.css">
</head>
<body>
<header class="letter">
  <div class="letter__in">
    <div>
      <p class="from">من: نور، وسامح، والشلة</p>
      <h1>بحيرة الفيروز</h1>
      <p class="to">إلى: إحنا بعد عشر سنين</p>
    </div>
    <img class="mark" src="images/mark.svg" alt="" width="240" height="240">
    <img class="stamp" src="images/stamp.svg" alt="" width="200" height="240">
  </div>
</header>

<main class="page">
  <h2>أربع أيام، أربع كروت</h2>
  <ul class="album">
    <li><figure>
      <img src="art/trip-1.svg"
           alt="مرسى خشب ممدود في البحيرة، وحواليه تلات مراكب شراع" width="1440" height="960">
      <figcaption><b>المرسى الصبح</b> وصلنا ٦ ونص، والمية لسه نايمة. سامح نزل على المرسى قبل الشنط.</figcaption>
    </figure></li>
    <li><figure>
      <img src="art/trip-2.svg"
           alt="فرشتين فاكهة وفخار في سوق ضيّق، وفوقه فوانيس ملونة" width="1440" height="960">
      <figcaption><b>السوق القديم</b> اشترينا ٣ فوانيس وقلنا واحد بس. البياع كسب.</figcaption>
    </figure></li>
    <li><figure>
      <img src="art/trip-3.svg"
           alt="كوبري خشب فوق البحيرة منوّر بفوانيس، والقمر هلال" width="1440" height="960" loading="lazy">
      <figcaption><b>الكوبري بالليل</b> الكوبري بيتهز لما اتنين يمشوا سوا، فمشينا خمسة.</figcaption>
    </figure></li>
    <li><figure>
      <img src="art/trip-4.svg"
           alt="خيمة حمرا ومركب أصفر على الشط، والجبل وراهم" width="1440" height="960" loading="lazy">
      <figcaption><b>شط البحيرة</b> آخر يوم. محدش عايز يلم الخيمة.</figcaption>
    </figure></li>
  </ul>

  <section class="bag" aria-labelledby="bag">
    <h2 id="bag">لو هتروح بعدنا</h2>
    <ul>
      <li><b>خد معاك</b> جاكت حتى في مايو، وكشاف، وكاش: مفيش ماكينة.</li>
      <li><b>المركب</b> بـ ٦٠ جنيه في الساعة، وعم فتحي بيسيبها أطول من ساعة.</li>
      <li><b>الأوضة</b> اللي على المرسى مفيهاش شبكة، وده أحلى حاجة فيها.</li>
    </ul>
  </section>
</main>

<footer class="end"><p>الصور مرسومة، والبحيرة متخيلة، والفوانيس التلاتة لسه في الصالة.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** جواب حواليه شريط أحمر وأزرق، وعليه طابع وختم، وتحته أربع كروت: مرسى، وسوق، وكوبري بالليل، وخيمة. الشكل هو هو على كل الشاشات، والفرق كله في الملف اللي بيتحمّل.

**[[srcset]] بـ [[w]]:** [[images/trip-1-480.webp 480w]] معناها «عندي الصورة دي وعرضها 480». انت بتعرض اللي عندك، والمتصفح هو اللي بيختار.

**[[sizes]] ليه؟** المتصفح بيطلب الصور قبل ما يحسب الـ CSS، فمبيعرفش الصورة هتطلع قد إيه. انت بتقوله:

- [[(min-width: 48rem) calc((min(100vw, 64rem) - 3rem) / 2)]]: الصفحة آخرها 64rem، وبيتطرح منها 3rem: واحد من كل جنب، وواحد بين العمودين. والباقي على اتنين.
- [[calc(100vw - 2rem)]]: غير كده الصورة بعرض الشاشة ناقص الجنبين.

الأرقام دي جاية من [[album.css]] بالظبط. لو غيّرت الـ padding هناك، غيّرها هنا كمان.

**إزاي بيختار:** بيضرب عرض الصورة في كثافة الشاشة، وياخد أصغر ملف يكفي الناتج.

| الشاشة | الكثافة | عرض الصورة | محتاج | اختار |
|---|---|---|---|---|
| 360 | 1 | 328 | 328 | 480 |
| 360 | 2 | 328 | 656 | 960 |
| 360 | 3 | 328 | 984 | 1440 |
| 800 | 1 | 376 | 376 | 480 |
| 1280 | 1 | 488 | 488 | 960 |
| 1280 | 2 | 488 | 976 | 1440 |

بص على 1280: محتاج 488، والـ 480 ناقصه 8 بس، فخد 960.

**لو نسيت [[sizes]]:** المتصفح بيفترض إن الصورة بعرض الشاشة كلها. اتجربت على 1280 بكثافة 1: خد 1440 بدل 960، يعني 18.7KB بدل 12.2KB للصورة الأولى.

**[[srcset]] ولا [[<picture>]]؟** نفس الصورة بمقاسات: [[srcset]]، والمتصفح يختار. صورة تانية خالص للموبايل: [[<picture>]] بـ [[media]]، زي مشروع الواحة.

**لو قست بنفسك:** افتح نافذة جديدة لكل مقاس. لو كبّرت نفس النافذة أو صغّرتها، المتصفح ممكن يفضل على ملف كبير حمّله قبل كده، لأنه عنده خلاص.` },
        { lvl: "كبير",
          dir: "headphone-page",
          t: R`صفحة منتج سماعة متخيلة`,
          pic: "headphone-page",
          what: R`صفحة إطلاق سماعة «صدى» (متخيلة). الجاهز: الكلام، وقسم الهدوء، والمواصفات، والأسئلة، والـ footer. وفي [[index.html]] خمس أماكن بأرقام عليك، ومعاهم [[css/product.css]] و [[js/product.js]] وملفين ترجمة:
• المعرض: [[<picture>]] بصيغ حديثة للصورة الكبيرة، وتحتها ٤ صور صغيرة أزرار بـ [[object-fit]]، والضغط بيبدّل.
• التقييم: دايرة SVG مليانة على قد الرقم.
• المميزات: أيقونات من الـ sprite بـ [[currentColor]].
• فيديو العرض بترجمتين VTT، عربي وإنجليزي.
• ريفيو بـ facade.
والترتيب grid، وصندوق السعر [[sticky]] بيفضل قدامك وانت بتنزل. بيجمع الوحدة دي مع Flexbox و Grid و position.`,
          tree: R`headphone-page/ | فولدر الموقع
  index.html | الصفحة. وانت بتملا الخمس أماكن
  embed.html | واقف مكان مشغّل موقع الفيديو
  css/ | ملفات الشكل
    theme.css | اللون والحروف والأقسام الجاهزة. متلمسهوش
    product.css | الشبكة والمعرض وصندوق الشرا والفيديو. انت اللي بتعمله
  js/ | السلوك
    product.js | المعرض والـ facade. انت اللي بتعمله
  art/ | الرسومات الأصلية | مبتتنشرش مع الموقع: بنطلّع منها الصور
    hp-front.svg | السماعة من قدام، ومعاها sand و side و fold
    video-1.svg | تلات لقطات بيتعمل منهم الفيديو
  images/ | اللي الصفحة بتقراه
    hp-front.avif | كل صورة كبيرة بـ avif و webp و jpg. make-media.js بيطلّعهم
    thumb-front.webp | الصغيرة 240×180 | ملف صغير لوحده، بدل ما تحمّل الكبيرة عشان تعرضها صغيرة
    icons.svg | الـ sprite: ٥ أيقونات
    review.svg | صورة الـ facade، وجنبها logo.svg
  media/ | الفيديو وكلامه
    demo.mp4 | ومعاه demo-poster.jpg. make-media.js بيطلّعهم
    ar.vtt | الترجمة العربي. انت اللي بتكتبها | جنب الفيديو لأنها مبتتستعملش من غيره
    en.vtt | والإنجليزي
  make-media.js | بيحوّل art/ للصور والفيديو`,
          ready: R`الفولدر فيه الصفحة والرسومات والـ sprite وسكربت الصور. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صدى: سماعة بتسكّت الشارع</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/product.css">
<script src="js/product.js" defer></script>
</head>
<body>
<header class="top">
  <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="64" height="64">صدى</a>
  <nav aria-label="أقسام الصفحة"><a href="#quiet">الهدوء</a> <a href="#specs">المواصفات</a> <a href="#ask">أسئلة</a></nav>
</header>

<main id="top">
  <div class="product">
    <!-- ١. هنا المعرض: الـ picture والأزرار الأربعة -->

    <section class="buy" aria-labelledby="name">
      <h1 id="name">صدى</h1>
      <p class="tag">سماعة بتسكّت الشارع وتسيبلك المزيكا.</p>
      <!-- ٢. هنا دايرة التقييم -->
      <p class="price"><b>٣٬٤٥٠ جنيه</b> <del>٣٬٩٥٠</del></p>
      <!-- ٣. هنا المميزات الأربعة بأيقونات الـ sprite -->
      <button class="add" type="button"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-bag"></use></svg>ضيفها للشنطة</button>
      <p class="ship">توصيل في يومين، و ١٤ يوم ترجّعها فيهم.</p>
    </section>

    <section class="demo" aria-labelledby="demo-t">
      <h2 id="demo-t">تمن ثواني</h2>
      <!-- ٤. هنا الفيديو والـ ٢ track -->
    </section>

    <section class="review" aria-labelledby="review-t">
      <h2 id="review-t">شهر في الميكروباص</h2>
      <!-- ٥. هنا الـ facade -->
      <p>كريم لبسها ٣٠ يوم رايح جاي، وحكى اللي حصل من غير تجميل.</p>
    </section>
  </div>

  <section class="quiet" id="quiet" aria-labelledby="quiet-t">
    <h2 id="quiet-t">الدوشة بتوصل لحد هنا وتقف</h2>
    <svg viewBox="0 0 1200 200" aria-hidden="true">
      <path class="noise" d="M0 100L12 127L24 160L36 80L48 156L60 24L72 156L84 156L96 145L108 13L120 89L132 151L144 62L156 122L168 105L180 47L192 92L204 13L216 166L228 57L240 13L252 101L264 61L276 87L288 22L300 119L312 173L324 164L336 103L348 61L360 31L372 80L384 171L396 101L408 70L420 16L432 35L444 17L456 67L468 121L480 66L492 187L504 183L516 129L528 190L540 141L552 129L564 99L576 108L588 116L600 115L612 100"/>
      <path class="noise noise--2" d="M0 100L12 87L24 80L36 120L48 122L60 113L72 83L84 55L96 115L108 149L120 145L132 108L144 109L156 105L168 77L180 128L192 63L204 63L216 138L228 54L240 124L252 75L264 51L276 79L288 63L300 80L312 121L324 144L336 48L348 56L360 50L372 58L384 87L396 114L408 46L420 100L432 119L444 144L456 79L468 146L480 138L492 126L504 78L516 62L528 112L540 78L552 130L564 104L576 92L588 113L600 87L612 100"/>
      <path class="calm" d="M612 100H1200"/>
      <rect class="wall" x="596" y="10" width="32" height="180" rx="16"/>
    </svg>
    <ul>
      <li><b>ميكروفون برة</b> بيسمع الشارع قبل ودنك.</li>
      <li><b>صوت معكوس</b> بيتولّد في السماعة ويلغي اللي جاي.</li>
      <li><b>زرار واحد</b> يرجّعلك الشارع لما حد يناديك.</li>
    </ul>
  </section>

  <section class="specs" id="specs" aria-labelledby="specs-t">
    <h2 id="specs-t">بالأرقام</h2>
    <table>
      <tr><th scope="row">البطارية</th><td>٤٠ ساعة، و ١٠ دقايق شحن تكفي ٣ ساعات</td></tr>
      <tr><th scope="row">الوزن</th><td>٢٤٦ جرام</td></tr>
      <tr><th scope="row">الاتصال</th><td>Bluetooth 5.3 و USB-C</td></tr>
      <tr><th scope="row">المخدات</th><td>بتتفك وتتغير من غير مفك</td></tr>
      <tr><th scope="row">في العلبة</th><td>السماعة، وشنطة قماش، وكابل متر</td></tr>
    </table>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">قبل ما تشتري</h2>
    <details open><summary>بتشتغل بالكابل لو البطارية خلصت؟</summary><p>أيوه، بس من غير إلغاء الضوضاء.</p></details>
    <details><summary>ينفع أوصّلها بجهازين؟</summary><p>موبايل ولابتوب مع بعض، والمكالمة بتاخد الأولوية.</p></details>
    <details><summary>لو المخدة اتقطعت؟</summary><p>الجوز بـ ١٨٠ جنيه، وبيتركّب في نص دقيقة.</p></details>
  </section>
</main>

<footer class="end"><p>صدى منتج متخيل، والسماعة مرسومة بإيدنا.</p></footer>
</body>
</html>
~~~

~~~css css/theme.css
/* صدى: رمادي الاستوديو، وحبر، وبرتقاني واحد. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { --stage: #dcdcd7; --ink: #14161a; --soft: #4b4e52; --hot: #ff4b1f; --hot-dark: #b32c08; --line: #b9b9b3; }
body { margin: 0; background: var(--stage); color: var(--ink); font: 1.0625rem/1.8 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }
img, video { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

.top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.8rem max(1rem, calc(50% - 37rem)); }
.brand { display: flex; align-items: center; gap: 0.6rem; color: inherit; font-size: 1.4rem; font-weight: 900; text-decoration: none; }
.brand img { width: 2.2rem; }
.top nav a { margin-inline-start: 1rem; color: inherit; font-weight: 600; text-decoration: none; }
.top nav a:hover { text-decoration: underline 3px var(--hot); text-underline-offset: 0.4rem; }
h2 { font-size: clamp(1.7rem, 1.2rem + 1.9vw, 2.7rem); font-weight: 900; line-height: 1.35; }

/* الكلام اللي جوه صندوق الشرا */
.buy h1 { font-size: clamp(4.5rem, 3rem + 6vw, 8.5rem); font-weight: 900; line-height: 1.15; }
.tag { font-size: 1.3rem; line-height: 1.6; }
.price b { font-size: 2.1rem; font-weight: 900; }
.price del { color: var(--soft); }
.ship { color: var(--soft); font-size: 0.95rem; }
.review p { margin-block-start: 0.75rem; }

/* الدوشة والهدوء */
.quiet { margin-block-start: 3rem; padding-block: 3.5rem; background: var(--ink); color: #fff; }
.quiet h2 { padding-inline: max(1rem, calc(50% - 37rem)); }
.quiet svg { display: block; width: 100%; margin-block: 1.5rem; }
.noise, .calm { fill: none; stroke: #fff; stroke-width: 4; stroke-linejoin: round; }
.noise--2 { stroke: #8b8f94; }
.calm { stroke: var(--hot); }
.wall { fill: var(--hot); }
.quiet ul { display: grid; gap: 1rem 2.5rem; padding-inline: max(1rem, calc(50% - 37rem)); }
.quiet b { display: block; font-size: 1.35rem; }
@media (min-width: 48rem) { .quiet ul { grid-template-columns: repeat(3, 1fr); } }

/* المواصفات والأسئلة */
.specs, .ask { max-width: 76rem; margin-inline: auto; padding: 3rem 1rem 0; }
table { width: 100%; margin-block-start: 1rem; border-collapse: collapse; }
tr { border-block-start: 2px solid var(--ink); }
th { width: 30%; padding: 0.8rem 0; font-size: 1.2rem; text-align: start; vertical-align: top; }
td { padding: 0.8rem 1rem; }
details { padding-block: 0.8rem; border-block-end: 1px solid var(--line); }
summary { font-size: 1.15rem; font-weight: 700; cursor: pointer; }
.end { margin-block-start: 3rem; padding: 1.25rem max(1rem, calc(50% - 37rem)); background: var(--hot); font-weight: 600; }
~~~

~~~html embed.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مشغّل الريفيو</title>
<style>
  body { margin: 0; display: grid; place-items: center; height: 100vh; background: #14161a; color: #fff; font: 700 1.2rem "Segoe UI", system-ui, sans-serif; }
</style>
</head>
<body>
<!-- stand-in for the video site's player page (in a real site: the provider's /embed/ link) -->
<p>هنا مشغّل موقع الفيديو</p>
</body>
</html>
~~~

~~~js make-media.js
// node make-media.js : the four headphones in three formats + four small ones, then the 8 second video
const { execSync } = require("child_process");
const fs = require("fs");
const run = cmd => execSync(cmd, { stdio: "ignore" });
const sharp = (from, to, format, width) => {
  run($__btnpx --yes sharp-cli -i $__{from} -o $__{to} --format $__{format} resize $__{width}$__bt);
  console.log(to, fs.statSync(to).size, "bytes");
};

for (const name of ["front", "sand", "side", "fold"]) {
  sharp($__btart/hp-$__{name}.svg$__bt, $__btimages/hp-$__{name}.avif$__bt, "avif", 1200);
  sharp($__btart/hp-$__{name}.svg$__bt, $__btimages/hp-$__{name}.webp$__bt, "webp", 1200);
  sharp($__btart/hp-$__{name}.svg$__bt, $__btimages/hp-$__{name}.jpg$__bt, "jpeg", 1200);
  sharp($__btart/hp-$__{name}.svg$__bt, $__btimages/thumb-$__{name}.webp$__bt, "webp", 240);
}

fs.mkdirSync("media", { recursive: true });
// the video: three stills, each fades into the next (no sound: the words are in the .vtt files)
for (const n of [1, 2, 3]) sharp($__btart/video-$__{n}.svg$__bt, $__btmedia/still-$__{n}.png$__bt, "png", 960);
run("ffmpeg -y -loop 1 -framerate 25 -t 2.75 -i media/still-1.png -loop 1 -framerate 25 -t 2.75 -i media/still-2.png -loop 1 -framerate 25 -t 3 -i media/still-3.png"
  + " -filter_complex \"[0][1]xfade=duration=0.25:offset=2.5[a];[a][2]xfade=duration=0.25:offset=5,format=yuv420p\" -c:v libx264 -crf 28 -movflags +faststart media/demo.mp4");
run("ffmpeg -y -i media/still-1.png -q:v 5 media/demo-poster.jpg");
for (const n of [1, 2, 3]) fs.rmSync($__btmedia/still-$__{n}.png$__bt);
console.log("media/demo.mp4", fs.statSync("media/demo.mp4").size, "bytes");
~~~

~~~svg art/hp-front.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.22" stop-color="#5a6066"/><stop offset="0.5" stop-color="#24272b"/><stop offset="0.8" stop-color="#5a6066"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.3" stop-color="#5a6066"/><stop offset="0.65" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#5a6066"/><stop offset=".55" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
<rect x="0" y="0" width="1200" height="900" fill="#dcdcd7"/>
<circle cx="600" cy="430" r="230" fill="none" stroke="#ff4b1f" stroke-width="15" opacity="0.90"/>
<circle cx="600" cy="430" r="300" fill="none" stroke="#ff4b1f" stroke-width="13" opacity="0.81"/>
<circle cx="600" cy="430" r="375" fill="none" stroke="#ff4b1f" stroke-width="11" opacity="0.72"/>
<circle cx="600" cy="430" r="455" fill="none" stroke="#ff4b1f" stroke-width="9" opacity="0.63"/>
<circle cx="600" cy="430" r="540" fill="none" stroke="#ff4b1f" stroke-width="7" opacity="0.54"/>
<circle cx="600" cy="430" r="630" fill="none" stroke="#ff4b1f" stroke-width="5" opacity="0.45"/>
<circle cx="600" cy="430" r="725" fill="none" stroke="#ff4b1f" stroke-width="3" opacity="0.36"/>
<ellipse cx="600" cy="826" rx="330" ry="29.7" fill="#000" opacity="0.09333333333333334"/>
<ellipse cx="600" cy="826" rx="264" ry="23.76" fill="#000" opacity="0.09333333333333334"/>
<ellipse cx="600" cy="826" rx="198" ry="17.82" fill="#000" opacity="0.09333333333333334"/>
<g transform="translate(600 500) scale(1.06)"><path d="M-214-40C-232-330-120-420 0-420s232 90 214 380l-34-6C194-290 104-372 0-372S-194-290-180-46z" fill="url(#b)"/><path d="M-150-250C-120-340-60-372 0-372s120 32 150 122l-22 14C100-306 52-334 0-334s-100 28-128 98z" fill="#15171a"/><path d="M-196-150C-190-320-100-400 0-400" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35"/><g transform="scale(1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g><g transform="scale(-1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g></g>
</svg>
~~~

~~~svg art/hp-sand.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#a2875f"/><stop offset="0.22" stop-color="#f6e8cd"/><stop offset="0.5" stop-color="#d8c09a"/><stop offset="0.8" stop-color="#f6e8cd"/><stop offset="1" stop-color="#a2875f"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#a2875f"/><stop offset="0.3" stop-color="#f6e8cd"/><stop offset="0.65" stop-color="#d8c09a"/><stop offset="1" stop-color="#a2875f"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#f6e8cd"/><stop offset=".55" stop-color="#d8c09a"/><stop offset="1" stop-color="#a2875f"/></radialGradient></defs>
<rect x="0" y="0" width="1200" height="900" fill="#3a3127"/>
<circle cx="600" cy="430" r="230" fill="none" stroke="#e8cfa4" stroke-width="15" opacity="0.75"/>
<circle cx="600" cy="430" r="300" fill="none" stroke="#e8cfa4" stroke-width="13" opacity="0.66"/>
<circle cx="600" cy="430" r="375" fill="none" stroke="#e8cfa4" stroke-width="11" opacity="0.57"/>
<circle cx="600" cy="430" r="455" fill="none" stroke="#e8cfa4" stroke-width="9" opacity="0.48"/>
<circle cx="600" cy="430" r="540" fill="none" stroke="#e8cfa4" stroke-width="7" opacity="0.39"/>
<circle cx="600" cy="430" r="630" fill="none" stroke="#e8cfa4" stroke-width="5" opacity="0.30"/>
<circle cx="600" cy="430" r="725" fill="none" stroke="#e8cfa4" stroke-width="3" opacity="0.21"/>
<ellipse cx="600" cy="826" rx="330" ry="29.7" fill="#000" opacity="0.16666666666666666"/>
<ellipse cx="600" cy="826" rx="264" ry="23.76" fill="#000" opacity="0.16666666666666666"/>
<ellipse cx="600" cy="826" rx="198" ry="17.82" fill="#000" opacity="0.16666666666666666"/>
<g transform="translate(600 500) scale(1.06)"><path d="M-214-40C-232-330-120-420 0-420s232 90 214 380l-34-6C194-290 104-372 0-372S-194-290-180-46z" fill="url(#b)"/><path d="M-150-250C-120-340-60-372 0-372s120 32 150 122l-22 14C100-306 52-334 0-334s-100 28-128 98z" fill="#7a6243"/><path d="M-196-150C-190-320-100-400 0-400" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35"/><g transform="scale(1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#7a6243"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#14161a"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g><g transform="scale(-1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#7a6243"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#14161a"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g></g>
</svg>
~~~

~~~svg art/hp-side.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#a5270a"/><stop offset="0.22" stop-color="#ff9273"/><stop offset="0.5" stop-color="#ff4b1f"/><stop offset="0.8" stop-color="#ff9273"/><stop offset="1" stop-color="#a5270a"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#a5270a"/><stop offset="0.3" stop-color="#ff9273"/><stop offset="0.65" stop-color="#ff4b1f"/><stop offset="1" stop-color="#a5270a"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ff9273"/><stop offset=".55" stop-color="#ff4b1f"/><stop offset="1" stop-color="#a5270a"/></radialGradient></defs>
<rect x="0" y="0" width="1200" height="900" fill="#14161a"/>
<circle cx="600" cy="560" r="230" fill="none" stroke="#ff4b1f" stroke-width="15" opacity="0.75"/>
<circle cx="600" cy="560" r="300" fill="none" stroke="#ff4b1f" stroke-width="13" opacity="0.66"/>
<circle cx="600" cy="560" r="375" fill="none" stroke="#ff4b1f" stroke-width="11" opacity="0.57"/>
<circle cx="600" cy="560" r="455" fill="none" stroke="#ff4b1f" stroke-width="9" opacity="0.48"/>
<circle cx="600" cy="560" r="540" fill="none" stroke="#ff4b1f" stroke-width="7" opacity="0.39"/>
<circle cx="600" cy="560" r="630" fill="none" stroke="#ff4b1f" stroke-width="5" opacity="0.30"/>
<circle cx="600" cy="560" r="725" fill="none" stroke="#ff4b1f" stroke-width="3" opacity="0.21"/>
<g transform="translate(600 520) rotate(-16) scale(1.05)"><path d="M-34-470q34-26 68 0l14 330h-96z" fill="url(#b)"/><rect x="-8" y="-478" width="16" height="300" fill="#fff" rx="8" opacity=".25"/><path d="M-62-190h124l22 90H-84z" fill="url(#m)"/><circle cx="0" cy="40" r="196" fill="#a5270a"/><circle cx="0" cy="34" r="190" fill="url(#q)"/><circle cx="0" cy="34" r="142" fill="#a5270a" opacity="0.55"/><circle cx="0" cy="34" r="134" fill="url(#q)"/><circle cx="0" cy="34" r="134" fill="none" stroke="#fff" stroke-width="7"/><path d="M-44 10v48M-22-14v96M0-34v136M22-14v96M44 10v48" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" /><path d="M-150-60A178 178 0 0 1-40-134" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity=".45"/></g>
</svg>
~~~

~~~svg art/hp-fold.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#3b4228"/><stop offset="0.22" stop-color="#a9b37d"/><stop offset="0.5" stop-color="#6f7a49"/><stop offset="0.8" stop-color="#a9b37d"/><stop offset="1" stop-color="#3b4228"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#3b4228"/><stop offset="0.3" stop-color="#a9b37d"/><stop offset="0.65" stop-color="#6f7a49"/><stop offset="1" stop-color="#3b4228"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#a9b37d"/><stop offset=".55" stop-color="#6f7a49"/><stop offset="1" stop-color="#3b4228"/></radialGradient></defs>
<rect x="0" y="0" width="1200" height="900" fill="#e6dfca"/>
<circle cx="600" cy="470" r="230" fill="none" stroke="#6f7a49" stroke-width="15" opacity="0.60"/>
<circle cx="600" cy="470" r="300" fill="none" stroke="#6f7a49" stroke-width="13" opacity="0.51"/>
<circle cx="600" cy="470" r="375" fill="none" stroke="#6f7a49" stroke-width="11" opacity="0.42"/>
<circle cx="600" cy="470" r="455" fill="none" stroke="#6f7a49" stroke-width="9" opacity="0.33"/>
<circle cx="600" cy="470" r="540" fill="none" stroke="#6f7a49" stroke-width="7" opacity="0.24"/>
<circle cx="600" cy="470" r="630" fill="none" stroke="#6f7a49" stroke-width="5" opacity="0.15"/>
<circle cx="600" cy="470" r="725" fill="none" stroke="#6f7a49" stroke-width="3" opacity="0.06"/>
<ellipse cx="600" cy="752" rx="470" ry="42.3" fill="#000" opacity="0.09333333333333334"/>
<ellipse cx="600" cy="752" rx="376" ry="33.839999999999996" fill="#000" opacity="0.09333333333333334"/>
<ellipse cx="600" cy="752" rx="282" ry="25.38" fill="#000" opacity="0.09333333333333334"/>
<g transform="translate(600 500) scale(1.28)"><path d="M-330 70C-350-190-190-300 0-300S350-190 330 70l-46-4C296-150 170-248 0-248S-296-150-284 66z" fill="url(#b)"/><path d="M-310-20C-300-190-150-276 0-276" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".3"/><circle cx="-150" cy="84" r="158" fill="#3b4228"/><circle cx="-150" cy="76" r="152" fill="url(#q)"/><circle cx="-150" cy="76" r="106" fill="none" stroke="#f2e6c8" stroke-width="6"/><g transform="translate(-150 76)"><path d="M-34-18v36M-17-38v76M0-54v108M17-38v76M34-18v36" fill="none" stroke="#f2e6c8" stroke-width="9" stroke-linecap="round" /></g><path d="M-272 14A138 138 0 0 1 -176-58" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity=".4"/><circle cx="150" cy="84" r="158" fill="#3b4228"/><circle cx="150" cy="76" r="152" fill="url(#q)"/><circle cx="150" cy="76" r="106" fill="none" stroke="#f2e6c8" stroke-width="6"/><g transform="translate(150 76)"><path d="M-34-18v36M-17-38v76M0-54v108M17-38v76M34-18v36" fill="none" stroke="#f2e6c8" stroke-width="9" stroke-linecap="round" /></g><path d="M28 14A138 138 0 0 1 124-58" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity=".4"/></g>
</svg>
~~~

~~~svg art/video-1.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.22" stop-color="#5a6066"/><stop offset="0.5" stop-color="#24272b"/><stop offset="0.8" stop-color="#5a6066"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.3" stop-color="#5a6066"/><stop offset="0.65" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#5a6066"/><stop offset=".55" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
<rect x="0" y="0" width="960" height="540" fill="#dcdcd7"/>
<circle cx="480" cy="250" r="230" fill="none" stroke="#ff4b1f" stroke-width="15" opacity="0.90"/>
<circle cx="480" cy="250" r="300" fill="none" stroke="#ff4b1f" stroke-width="13" opacity="0.81"/>
<circle cx="480" cy="250" r="375" fill="none" stroke="#ff4b1f" stroke-width="11" opacity="0.72"/>
<circle cx="480" cy="250" r="455" fill="none" stroke="#ff4b1f" stroke-width="9" opacity="0.63"/>
<circle cx="480" cy="250" r="540" fill="none" stroke="#ff4b1f" stroke-width="7" opacity="0.54"/>
<g transform="translate(480 298) scale(0.62)"><path d="M-214-40C-232-330-120-420 0-420s232 90 214 380l-34-6C194-290 104-372 0-372S-194-290-180-46z" fill="url(#b)"/><path d="M-150-250C-120-340-60-372 0-372s120 32 150 122l-22 14C100-306 52-334 0-334s-100 28-128 98z" fill="#15171a"/><path d="M-196-150C-190-320-100-400 0-400" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35"/><g transform="scale(1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g><g transform="scale(-1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g></g>
</svg>
~~~

~~~svg art/video-2.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.22" stop-color="#5a6066"/><stop offset="0.5" stop-color="#24272b"/><stop offset="0.8" stop-color="#5a6066"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.3" stop-color="#5a6066"/><stop offset="0.65" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#5a6066"/><stop offset=".55" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
<rect x="0" y="0" width="960" height="540" fill="#dcdcd7"/>
<path d="M0 270L14 159L28 329L42 274L56 285L70 209L84 285L98 310L112 392L126 149L140 167L154 325L168 185L182 297L196 166L210 329L224 227L238 318L252 335L266 163L280 316L294 331" fill="none" stroke="#14161a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M0 250L14 274L28 220L42 191L56 279L70 234L84 205L98 275L112 171L126 317L140 189L154 320L168 155L182 209L196 312L210 193L224 302L238 249L252 307L266 253L280 250L294 251" fill="none" stroke="#ff4b1f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M660 260H960" fill="none" stroke="#ff4b1f" stroke-width="7" stroke-linecap="round" />
<g transform="translate(480 298) scale(0.62)"><path d="M-214-40C-232-330-120-420 0-420s232 90 214 380l-34-6C194-290 104-372 0-372S-194-290-180-46z" fill="url(#b)"/><path d="M-150-250C-120-340-60-372 0-372s120 32 150 122l-22 14C100-306 52-334 0-334s-100 28-128 98z" fill="#15171a"/><path d="M-196-150C-190-320-100-400 0-400" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35"/><g transform="scale(1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g><g transform="scale(-1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g></g>
</svg>
~~~

~~~svg art/video-3.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.22" stop-color="#5a6066"/><stop offset="0.5" stop-color="#24272b"/><stop offset="0.8" stop-color="#5a6066"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#0b0c0e"/><stop offset="0.3" stop-color="#5a6066"/><stop offset="0.65" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#5a6066"/><stop offset=".55" stop-color="#24272b"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
<rect x="0" y="0" width="960" height="540" fill="#dcdcd7"/>
<rect x="610" y="170" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="668" y="170" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="726" y="170" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="784" y="170" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="842" y="170" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="610" y="280" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="668" y="280" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="726" y="280" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="784" y="280" width="44" height="92" fill="#ff4b1f" rx="6"/>
<rect x="842" y="280" width="44" height="92" fill="#fff" rx="6"/>
<g transform="translate(330 298) scale(0.62)"><path d="M-214-40C-232-330-120-420 0-420s232 90 214 380l-34-6C194-290 104-372 0-372S-194-290-180-46z" fill="url(#b)"/><path d="M-150-250C-120-340-60-372 0-372s120 32 150 122l-22 14C100-306 52-334 0-334s-100 28-128 98z" fill="#15171a"/><path d="M-196-150C-190-320-100-400 0-400" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35"/><g transform="scale(1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g><g transform="scale(-1 1)"><path d="M196-60C214-10 218 20 214 60l-22 2c4-44-2-78-14-112z" fill="url(#m)"/><rect x="112" y="30" width="58" height="250" rx="29" fill="#15171a"/><path d="M124 66v178" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".18"/><rect x="158" y="18" width="98" height="274" rx="46" fill="url(#k)"/><rect x="232" y="78" width="22" height="154" rx="11" fill="#ff4b1f"/><path d="M176 58c4-14 14-22 26-24v240c-12-4-22-12-26-24z" fill="#fff" opacity="0.14"/></g></g>
</svg>
~~~

~~~svg images/icons.svg
<svg xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-quiet" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M3 10v4m3-7v10m3-13v16m3-8h9"/></symbol>
  <symbol id="i-battery" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 7h15v10H3zM21 10v4M7 10v4m3.5-4v4m3.5-4v4"/></symbol>
  <symbol id="i-mic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0m-6 6v4m-3 0h6"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6zm-3.5 9l2.5 2.5 4.5-5"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 8h14l1 13H4zm4 3V7a3 3 0 0 1 6 0v4"/></symbol>
</svg>
~~~

~~~svg images/review.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs><linearGradient id="b" ><stop offset="0" stop-color="#a2875f"/><stop offset="0.22" stop-color="#f6e8cd"/><stop offset="0.5" stop-color="#d8c09a"/><stop offset="0.8" stop-color="#f6e8cd"/><stop offset="1" stop-color="#a2875f"/></linearGradient><linearGradient id="k" ><stop offset="0" stop-color="#a2875f"/><stop offset="0.3" stop-color="#f6e8cd"/><stop offset="0.65" stop-color="#d8c09a"/><stop offset="1" stop-color="#a2875f"/></linearGradient><linearGradient id="m" ><stop offset="0" stop-color="#6b6e70"/><stop offset="0.4" stop-color="#f4f5f4"/><stop offset="0.7" stop-color="#a3a7a8"/><stop offset="1" stop-color="#55585a"/></linearGradient><radialGradient id="q" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#f6e8cd"/><stop offset=".55" stop-color="#d8c09a"/><stop offset="1" stop-color="#a2875f"/></radialGradient></defs>
<rect x="0" y="0" width="960" height="540" fill="#c9b999"/>
<rect x="0" y="390" width="960" height="150" fill="#6b4a30"/>
<rect x="70" y="60" width="190" height="210" fill="#fff1d6"/>
<path d="M90 250l50-70 40 40 34-46 30 76z" fill="#7a8a5c"/>
<circle cx="210" cy="100" r="16" fill="#ff4b1f"/>
<rect x="700" y="70" width="190" height="14" fill="#6b4a30"/>
<rect x="716" y="20" width="26" height="50" fill="#ff4b1f"/>
<rect x="746" y="10" width="20" height="60" fill="#14161a"/>
<rect x="770" y="26" width="30" height="44" fill="#5b7d6e"/>
<rect x="806" y="14" width="18" height="56" fill="#fff1d6"/>
<path d="M300 540c0-150 60-200 180-200s180 50 180 200z" fill="#2f5d62"/>
<rect x="450" y="280" width="60" height="80" fill="#b67a50"/>
<circle cx="480" cy="220" r="88" fill="#c98d5f"/>
<path d="M390 214c-6-90 40-124 92-124s96 34 90 124c-16-30-40-52-90-52s-76 22-92 52z" fill="#2a1a12"/>
<circle cx="450" cy="226" r="8" fill="#2a1a12"/>
<circle cx="512" cy="226" r="8" fill="#2a1a12"/>
<path d="M452 262q30 24 60 0" fill="none" stroke="#7a3f22" stroke-width="7" stroke-linecap="round" />
<g transform="translate(480 250) scale(.5)"><path d="M-214-40C-232-330-120-420 0-420s232 90 214 380l-34-6C194-290 104-372 0-372S-194-290-180-46z" fill="url(#b)"/><g transform="scale(1 1)"><rect x="158" y="-120" width="80" height="214" rx="40" fill="url(#k)"/></g><g transform="scale(-1 1)"><rect x="158" y="-120" width="80" height="214" rx="40" fill="url(#k)"/></g></g>
<rect x="610" y="330" width="120" height="150" fill="#14161a" rx="12"/>
<rect x="640" y="360" width="60" height="60" fill="#ff4b1f" rx="30"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#ff4b1f" rx="14"/>
<path d="M14 26v12M23 18v28M32 11v42M41 18v28M50 26v12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" />
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[headphone-page.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[headphone-page]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd headphone-page
mkdir js, media
ni css/product.css, js/product.js, media/ar.vtt, media/en.vtt
code .
~~~

~~~bash
cd headphone-page
mkdir js media
touch css/product.css js/product.js media/ar.vtt media/en.vtt
code .
~~~

**٣. طلّع الصور والفيديو:** [[node make-media.js]]. بيطلّع ١٦ صورة، وفيديو ٨ ثواني من غير صوت، والكلام كله هيبقى في الترجمة.

**٤. شغّل سيرفر:** [[npx serve .]] وافتح اللينك. الترجمة وأيقونات الـ sprite مبيشتغلوش بدبل كليك.

**٥. رتّب الشغل كده:** الخمس أماكن في الـ HTML، وبعدها الموبايل في الـ CSS، وبعده العمودين والـ [[sticky]]، وبعده المعرض بالـ JS، والترجمة في الآخر.

**٦. قيس.** من DevTools شغّل Lighthouse على Mobile، واكتب رقمين: LCP و CLS. وبعدها اقفل JavaScript وافتح الصفحة تاني. وبعدها افتح الحل.`,
          done: R`Lighthouse على الموبايل: LCP أقل من 2.5 ثانية و CLS أقل من 0.1، واكتب رقميك. والصورة الكبيرة [[fetchpriority="high"]] والباقي [[lazy]]. وكل صورة ليها alt مفيد، أو [[alt=""]] لو الكلام جنبها. والترجمة بتتغيّر من قايمة الفيديو. وعلى 360 مفيش scroll أفقي. ومن غير JavaScript الصورة الأولى لسه باينة.`,
          ext: R`زوّد lightbox للصور بـ [[<dialog>]]، و zoom على الصورة الكبيرة بالماوس، وقارن LCP قبل وبعد [[fetchpriority]] على Slow 4G واكتب الفرق.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صدى: سماعة بتسكّت الشارع</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/product.css">
<script src="js/product.js" defer></script>
</head>
<body>
<header class="top">
  <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="64" height="64">صدى</a>
  <nav aria-label="أقسام الصفحة"><a href="#quiet">الهدوء</a> <a href="#specs">المواصفات</a> <a href="#ask">أسئلة</a></nav>
</header>

<main id="top">
  <div class="product">
    <section class="gallery" aria-label="صور السماعة">
      <picture class="gallery__main">
        <source id="src-avif" type="image/avif" srcset="images/hp-front.avif">
        <source id="src-webp" type="image/webp" srcset="images/hp-front.webp">
        <img id="main-img" src="images/hp-front.jpg" alt="سماعة صدى السودا من قدام" width="1200" height="900" fetchpriority="high">
      </picture>
      <ul class="thumbs">
        <li><button type="button" aria-pressed="true" data-name="front" data-alt="سماعة صدى السودا من قدام"><img src="images/thumb-front.webp" alt="" width="240" height="180" loading="lazy">سودا</button></li>
        <li><button type="button" aria-pressed="false" data-name="sand" data-alt="سماعة صدى الرملي من قدام"><img src="images/thumb-sand.webp" alt="" width="240" height="180" loading="lazy">رملي</button></li>
        <li><button type="button" aria-pressed="false" data-name="side" data-alt="سماعة صدى البرتقاني من الجنب"><img src="images/thumb-side.webp" alt="" width="240" height="180" loading="lazy">برتقاني</button></li>
        <li><button type="button" aria-pressed="false" data-name="fold" data-alt="سماعة صدى الزيتوني وهي متطبّقة"><img src="images/thumb-fold.webp" alt="" width="240" height="180" loading="lazy">زيتوني</button></li>
      </ul>
    </section>

    <section class="buy" aria-labelledby="name">
      <h1 id="name">صدى</h1>
      <p class="tag">سماعة بتسكّت الشارع وتسيبلك المزيكا.</p>
      <div class="rating">
        <svg class="ring" viewBox="0 0 36 36" role="img" aria-labelledby="ring-t">
          <title id="ring-t">التقييم ٤٫٦ من ٥</title>
          <circle class="ring__track" cx="18" cy="18" r="15.5" pathLength="100"/>
          <circle class="ring__fill" cx="18" cy="18" r="15.5" pathLength="100" style="--value: 92"/>
        </svg>
        <p><b>٤٫٦</b> من ٥، من ٢١٨ تقييم</p>
      </div>
      <p class="price"><b>٣٬٤٥٠ جنيه</b> <del>٣٬٩٥٠</del></p>
      <ul class="features">
        <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-quiet"></use></svg>إلغاء ضوضاء بزرار واحد</li>
        <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-battery"></use></svg>بطارية ٤٠ ساعة</li>
        <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-mic"></use></svg>مكالمات بميكروفونين</li>
        <li><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-shield"></use></svg>ضمان سنتين</li>
      </ul>
      <button class="add" type="button"><svg class="icon" aria-hidden="true"><use href="images/icons.svg#i-bag"></use></svg>ضيفها للشنطة</button>
      <p class="ship">توصيل في يومين، و ١٤ يوم ترجّعها فيهم.</p>
    </section>

    <section class="demo" aria-labelledby="demo-t">
      <h2 id="demo-t">تمن ثواني</h2>
      <video controls preload="metadata" poster="media/demo-poster.jpg" width="960" height="540">
        <source src="media/demo.mp4" type="video/mp4">
        <track kind="captions" src="media/ar.vtt" srclang="ar" label="عربي" default>
        <track kind="subtitles" src="media/en.vtt" srclang="en" label="English">
      </video>
    </section>

    <section class="review" aria-labelledby="review-t">
      <h2 id="review-t">شهر في الميكروباص</h2>
      <div class="facade" id="facade" data-src="embed.html">
        <img src="images/review.svg" alt="" width="960" height="540" loading="lazy">
        <button class="facade__play" type="button">شغّل الريفيو</button>
      </div>
      <p>كريم لبسها ٣٠ يوم رايح جاي، وحكى اللي حصل من غير تجميل.</p>
    </section>
  </div>

  <section class="quiet" id="quiet" aria-labelledby="quiet-t">
    <h2 id="quiet-t">الدوشة بتوصل لحد هنا وتقف</h2>
    <svg viewBox="0 0 1200 200" aria-hidden="true">
      <path class="noise" d="M0 100L12 127L24 160L36 80L48 156L60 24L72 156L84 156L96 145L108 13L120 89L132 151L144 62L156 122L168 105L180 47L192 92L204 13L216 166L228 57L240 13L252 101L264 61L276 87L288 22L300 119L312 173L324 164L336 103L348 61L360 31L372 80L384 171L396 101L408 70L420 16L432 35L444 17L456 67L468 121L480 66L492 187L504 183L516 129L528 190L540 141L552 129L564 99L576 108L588 116L600 115L612 100"/>
      <path class="noise noise--2" d="M0 100L12 87L24 80L36 120L48 122L60 113L72 83L84 55L96 115L108 149L120 145L132 108L144 109L156 105L168 77L180 128L192 63L204 63L216 138L228 54L240 124L252 75L264 51L276 79L288 63L300 80L312 121L324 144L336 48L348 56L360 50L372 58L384 87L396 114L408 46L420 100L432 119L444 144L456 79L468 146L480 138L492 126L504 78L516 62L528 112L540 78L552 130L564 104L576 92L588 113L600 87L612 100"/>
      <path class="calm" d="M612 100H1200"/>
      <rect class="wall" x="596" y="10" width="32" height="180" rx="16"/>
    </svg>
    <ul>
      <li><b>ميكروفون برة</b> بيسمع الشارع قبل ودنك.</li>
      <li><b>صوت معكوس</b> بيتولّد في السماعة ويلغي اللي جاي.</li>
      <li><b>زرار واحد</b> يرجّعلك الشارع لما حد يناديك.</li>
    </ul>
  </section>

  <section class="specs" id="specs" aria-labelledby="specs-t">
    <h2 id="specs-t">بالأرقام</h2>
    <table>
      <tr><th scope="row">البطارية</th><td>٤٠ ساعة، و ١٠ دقايق شحن تكفي ٣ ساعات</td></tr>
      <tr><th scope="row">الوزن</th><td>٢٤٦ جرام</td></tr>
      <tr><th scope="row">الاتصال</th><td>Bluetooth 5.3 و USB-C</td></tr>
      <tr><th scope="row">المخدات</th><td>بتتفك وتتغير من غير مفك</td></tr>
      <tr><th scope="row">في العلبة</th><td>السماعة، وشنطة قماش، وكابل متر</td></tr>
    </table>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">قبل ما تشتري</h2>
    <details open><summary>بتشتغل بالكابل لو البطارية خلصت؟</summary><p>أيوه، بس من غير إلغاء الضوضاء.</p></details>
    <details><summary>ينفع أوصّلها بجهازين؟</summary><p>موبايل ولابتوب مع بعض، والمكالمة بتاخد الأولوية.</p></details>
    <details><summary>لو المخدة اتقطعت؟</summary><p>الجوز بـ ١٨٠ جنيه، وبيتركّب في نص دقيقة.</p></details>
  </section>
</main>

<footer class="end"><p>صدى منتج متخيل، والسماعة مرسومة بإيدنا.</p></footer>
</body>
</html>
~~~

~~~css css/product.css
/* phone: everything one under the other. 64rem and up: pictures, video and review in one column, the buy box beside all three */
.product { display: grid; gap: 1.5rem; max-width: 76rem; margin-inline: auto; padding: 0 1rem; }
@media (min-width: 64rem) {
  .product { grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); grid-template-areas: "gallery buy" "demo buy" "review buy"; gap: 2.5rem; }
  .gallery { grid-area: gallery; }
  .demo { grid-area: demo; }
  .review { grid-area: review; }
  .buy { grid-area: buy; position: sticky; top: 1rem; align-self: start; }   /* the price stays while the pictures scroll */
}

/* gallery: one big picture, 4 small buttons */
.gallery__main img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.thumbs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.5rem; margin-block-start: 0.5rem; }
.thumbs button { width: 100%; padding: 0 0 0.35rem; border: 0; border-block-end: 5px solid transparent; background: none; color: inherit; font: inherit; font-size: 0.95rem; cursor: pointer; }
.thumbs img { width: 100%; aspect-ratio: 4 / 3; margin-block-end: 0.3rem; object-fit: cover; }
.thumbs button[aria-pressed="true"] { border-color: var(--hot); font-weight: 800; }

/* the ring: the circle's length counts as 100 (pathLength), so --value is a percentage */
.buy { display: grid; gap: 0.9rem; }
.rating { display: flex; align-items: center; gap: 0.75rem; }
.ring { width: 3.4rem; height: 3.4rem; rotate: -90deg; }          /* start the line at the top, not on the right */
.ring circle { fill: none; stroke-width: 5; }
.ring__track { stroke: var(--line); }
.ring__fill { stroke: var(--hot); stroke-dasharray: var(--value) 100; }

.features { display: grid; gap: 0.35rem; }
.features li { display: flex; align-items: center; gap: 0.7rem; }
.icon { flex: none; width: 1.6rem; height: 1.6rem; color: var(--hot-dark); }
.add { display: flex; align-items: center; justify-content: center; gap: 0.6rem; padding: 0.85rem; border: 0; background: var(--ink); color: #fff; font: inherit; font-size: 1.2rem; font-weight: 800; cursor: pointer; }
.add .icon { color: inherit; }                                    /* the same symbol, white: currentColor follows the button */

.demo video { width: 100%; margin-block-start: 0.75rem; background: var(--ink); }

/* facade: one picture and a button, the player comes after the click */
.facade { display: grid; margin-block-start: 0.75rem; overflow: hidden; background: var(--ink); aspect-ratio: 16 / 9; }
.facade > * { grid-area: 1 / 1; }
.facade img { width: 100%; height: 100%; object-fit: cover; }
.facade__play { place-self: end start; margin: 1rem; padding: 0.7rem 1.4rem; border: 0; background: var(--hot); color: var(--ink); font: inherit; font-weight: 800; cursor: pointer; }
.facade iframe { width: 100%; height: 100%; border: 0; }
~~~

~~~js js/product.js
// 1. gallery: a button swaps the big picture. Inside <picture> the browser picks a <source> first,
//    so changing img.src alone changes nothing on a browser that supports AVIF: every source changes together
const img = document.getElementById("main-img");
const avif = document.getElementById("src-avif");
const webp = document.getElementById("src-webp");
const buttons = document.querySelectorAll(".thumbs button");
buttons.forEach(btn => btn.addEventListener("click", () => {
  const name = btn.dataset.name;
  avif.srcset = "images/hp-" + name + ".avif";
  webp.srcset = "images/hp-" + name + ".webp";
  img.src = "images/hp-" + name + ".jpg";
  img.alt = btn.dataset.alt;
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
}));

// 2. review facade: the player loads only after the click
const facade = document.getElementById("facade");
facade.querySelector(".facade__play").addEventListener("click", () => {
  const frame = document.createElement("iframe");
  frame.src = facade.dataset.src;
  frame.title = "ريفيو سماعة صدى";
  frame.allow = "autoplay; fullscreen";
  facade.replaceChildren(frame);
  frame.focus();
});
~~~

~~~text media/ar.vtt
WEBVTT

00:00.000 --> 00:02.500
دي «صدى».

00:02.500 --> 00:05.000
زرار واحد، والشارع يسكت.

00:05.000 --> 00:08.000
وشحنة واحدة تكفي ٤٠ ساعة.
~~~

~~~text media/en.vtt
WEBVTT

00:00.000 --> 00:02.500
This is Sada.

00:02.500 --> 00:05.000
One button, and the street goes quiet.

00:05.000 --> 00:08.000
One charge lasts 40 hours.
~~~

~~~view 760 760 صفحة صدى (الصور هنا svg، والفيديو صورته بس)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صدى: سماعة بتسكّت الشارع</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/product.css">
<script src="js/product.js" defer></script>
</head>
<body>
<svg width="0" height="0" style="position: absolute" aria-hidden="true">
  <symbol id="i-quiet" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M3 10v4m3-7v10m3-13v16m3-8h9"/></symbol>
  <symbol id="i-battery" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 7h15v10H3zM21 10v4M7 10v4m3.5-4v4m3.5-4v4"/></symbol>
  <symbol id="i-mic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0m-6 6v4m-3 0h6"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6zm-3.5 9l2.5 2.5 4.5-5"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 8h14l1 13H4zm4 3V7a3 3 0 0 1 6 0v4"/></symbol>
</svg>
<header class="top">
  <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="64" height="64">صدى</a>
  <nav aria-label="أقسام الصفحة"><a href="#quiet">الهدوء</a> <a href="#specs">المواصفات</a> <a href="#ask">أسئلة</a></nav>
</header>

<main id="top">
  <div class="product">
    <section class="gallery" aria-label="صور السماعة">
      <picture class="gallery__main">
        <source id="src-avif" media="not all">
        <source id="src-webp" media="not all">
        <img id="main-img" src="art/hp-front.svg" alt="سماعة صدى السودا من قدام" width="1200" height="900" fetchpriority="high">
      </picture>
      <ul class="thumbs">
        <li><button type="button" aria-pressed="true" data-name="front" data-alt="سماعة صدى السودا من قدام"><img src="art/hp-front.svg" alt="" width="240" height="180" loading="lazy">سودا</button></li>
        <li><button type="button" aria-pressed="false" data-name="sand" data-alt="سماعة صدى الرملي من قدام"><img src="art/hp-sand.svg" alt="" width="240" height="180" loading="lazy">رملي</button></li>
        <li><button type="button" aria-pressed="false" data-name="side" data-alt="سماعة صدى البرتقاني من الجنب"><img src="art/hp-side.svg" alt="" width="240" height="180" loading="lazy">برتقاني</button></li>
        <li><button type="button" aria-pressed="false" data-name="fold" data-alt="سماعة صدى الزيتوني وهي متطبّقة"><img src="art/hp-fold.svg" alt="" width="240" height="180" loading="lazy">زيتوني</button></li>
      </ul>
    </section>

    <section class="buy" aria-labelledby="name">
      <h1 id="name">صدى</h1>
      <p class="tag">سماعة بتسكّت الشارع وتسيبلك المزيكا.</p>
      <div class="rating">
        <svg class="ring" viewBox="0 0 36 36" role="img" aria-labelledby="ring-t">
          <title id="ring-t">التقييم ٤٫٦ من ٥</title>
          <circle class="ring__track" cx="18" cy="18" r="15.5" pathLength="100"/>
          <circle class="ring__fill" cx="18" cy="18" r="15.5" pathLength="100" style="--value: 92"/>
        </svg>
        <p><b>٤٫٦</b> من ٥، من ٢١٨ تقييم</p>
      </div>
      <p class="price"><b>٣٬٤٥٠ جنيه</b> <del>٣٬٩٥٠</del></p>
      <ul class="features">
        <li><svg class="icon" aria-hidden="true"><use href="#i-quiet"></use></svg>إلغاء ضوضاء بزرار واحد</li>
        <li><svg class="icon" aria-hidden="true"><use href="#i-battery"></use></svg>بطارية ٤٠ ساعة</li>
        <li><svg class="icon" aria-hidden="true"><use href="#i-mic"></use></svg>مكالمات بميكروفونين</li>
        <li><svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>ضمان سنتين</li>
      </ul>
      <button class="add" type="button"><svg class="icon" aria-hidden="true"><use href="#i-bag"></use></svg>ضيفها للشنطة</button>
      <p class="ship">توصيل في يومين، و ١٤ يوم ترجّعها فيهم.</p>
    </section>

    <section class="demo" aria-labelledby="demo-t">
      <h2 id="demo-t">تمن ثواني</h2>
      <video controls preload="metadata" poster="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NjAgNTQwIiB3aWR0aD0iOTYwIiBoZWlnaHQ9IjU0MCI+CjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzBiMGMwZSIvPjxzdG9wIG9mZnNldD0iMC4yMiIgc3RvcC1jb2xvcj0iIzVhNjA2NiIvPjxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjMjQyNzJiIi8+PHN0b3Agb2Zmc2V0PSIwLjgiIHN0b3AtY29sb3I9IiM1YTYwNjYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwYjBjMGUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iayIgPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzBiMGMwZSIvPjxzdG9wIG9mZnNldD0iMC4zIiBzdG9wLWNvbG9yPSIjNWE2MDY2Ii8+PHN0b3Agb2Zmc2V0PSIwLjY1IiBzdG9wLWNvbG9yPSIjMjQyNzJiIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGIwYzBlIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Im0iID48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2YjZlNzAiLz48c3RvcCBvZmZzZXQ9IjAuNCIgc3RvcC1jb2xvcj0iI2Y0ZjVmNCIvPjxzdG9wIG9mZnNldD0iMC43IiBzdG9wLWNvbG9yPSIjYTNhN2E4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNTU1ODVhIi8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9InEiIGN4PSIuMzYiIGN5PSIuMyIgcj0iLjg1Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM1YTYwNjYiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzI0MjcyYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiMGMwZSIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPgo8cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iOTYwIiBoZWlnaHQ9IjU0MCIgZmlsbD0iI2RjZGNkNyIvPgo8Y2lyY2xlIGN4PSI0ODAiIGN5PSIyNTAiIHI9IjIzMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY0YjFmIiBzdHJva2Utd2lkdGg9IjE1IiBvcGFjaXR5PSIwLjkwIi8+CjxjaXJjbGUgY3g9IjQ4MCIgY3k9IjI1MCIgcj0iMzAwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZjRiMWYiIHN0cm9rZS13aWR0aD0iMTMiIG9wYWNpdHk9IjAuODEiLz4KPGNpcmNsZSBjeD0iNDgwIiBjeT0iMjUwIiByPSIzNzUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmNGIxZiIgc3Ryb2tlLXdpZHRoPSIxMSIgb3BhY2l0eT0iMC43MiIvPgo8Y2lyY2xlIGN4PSI0ODAiIGN5PSIyNTAiIHI9IjQ1NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY0YjFmIiBzdHJva2Utd2lkdGg9IjkiIG9wYWNpdHk9IjAuNjMiLz4KPGNpcmNsZSBjeD0iNDgwIiBjeT0iMjUwIiByPSI1NDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmNGIxZiIgc3Ryb2tlLXdpZHRoPSI3IiBvcGFjaXR5PSIwLjU0Ii8+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4MCAyOTgpIHNjYWxlKDAuNjIpIj48cGF0aCBkPSJNLTIxNC00MEMtMjMyLTMzMC0xMjAtNDIwIDAtNDIwczIzMiA5MCAyMTQgMzgwbC0zNC02QzE5NC0yOTAgMTA0LTM3MiAwLTM3MlMtMTk0LTI5MC0xODAtNDZ6IiBmaWxsPSJ1cmwoI2IpIi8+PHBhdGggZD0iTS0xNTAtMjUwQy0xMjAtMzQwLTYwLTM3MiAwLTM3MnMxMjAgMzIgMTUwIDEyMmwtMjIgMTRDMTAwLTMwNiA1Mi0zMzQgMC0zMzRzLTEwMCAyOC0xMjggOTh6IiBmaWxsPSIjMTUxNzFhIi8+PHBhdGggZD0iTS0xOTYtMTUwQy0xOTAtMzIwLTEwMC00MDAgMC00MDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9Ii4zNSIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSI+PHBhdGggZD0iTTE5Ni02MEMyMTQtMTAgMjE4IDIwIDIxNCA2MGwtMjIgMmM0LTQ0LTItNzgtMTQtMTEyeiIgZmlsbD0idXJsKCNtKSIvPjxyZWN0IHg9IjExMiIgeT0iMzAiIHdpZHRoPSI1OCIgaGVpZ2h0PSIyNTAiIHJ4PSIyOSIgZmlsbD0iIzE1MTcxYSIvPjxwYXRoIGQ9Ik0xMjQgNjZ2MTc4IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIuMTgiLz48cmVjdCB4PSIxNTgiIHk9IjE4IiB3aWR0aD0iOTgiIGhlaWdodD0iMjc0IiByeD0iNDYiIGZpbGw9InVybCgjaykiLz48cmVjdCB4PSIyMzIiIHk9Ijc4IiB3aWR0aD0iMjIiIGhlaWdodD0iMTU0IiByeD0iMTEiIGZpbGw9IiNmZjRiMWYiLz48cGF0aCBkPSJNMTc2IDU4YzQtMTQgMTQtMjIgMjYtMjR2MjQwYy0xMi00LTIyLTEyLTI2LTI0eiIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC4xNCIvPjwvZz48ZyB0cmFuc2Zvcm09InNjYWxlKC0xIDEpIj48cGF0aCBkPSJNMTk2LTYwQzIxNC0xMCAyMTggMjAgMjE0IDYwbC0yMiAyYzQtNDQtMi03OC0xNC0xMTJ6IiBmaWxsPSJ1cmwoI20pIi8+PHJlY3QgeD0iMTEyIiB5PSIzMCIgd2lkdGg9IjU4IiBoZWlnaHQ9IjI1MCIgcng9IjI5IiBmaWxsPSIjMTUxNzFhIi8+PHBhdGggZD0iTTEyNCA2NnYxNzgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9Ii4xOCIvPjxyZWN0IHg9IjE1OCIgeT0iMTgiIHdpZHRoPSI5OCIgaGVpZ2h0PSIyNzQiIHJ4PSI0NiIgZmlsbD0idXJsKCNrKSIvPjxyZWN0IHg9IjIzMiIgeT0iNzgiIHdpZHRoPSIyMiIgaGVpZ2h0PSIxNTQiIHJ4PSIxMSIgZmlsbD0iI2ZmNGIxZiIvPjxwYXRoIGQ9Ik0xNzYgNThjNC0xNCAxNC0yMiAyNi0yNHYyNDBjLTEyLTQtMjItMTItMjYtMjR6IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjE0Ii8+PC9nPjwvZz4KPC9zdmc+" width="960" height="540">
      </video>
    </section>

    <section class="review" aria-labelledby="review-t">
      <h2 id="review-t">شهر في الميكروباص</h2>
      <div class="facade" id="facade" data-src="data:text/html;base64,PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9ImFyIiBkaXI9InJ0bCI+CjxoZWFkPgo8bWV0YSBjaGFyc2V0PSJ1dGYtOCI+Cjx0aXRsZT7Zhdi02LrZkdmEINin2YTYsdmK2YHZitmIPC90aXRsZT4KPHN0eWxlPgogIGJvZHkgeyBtYXJnaW46IDA7IGRpc3BsYXk6IGdyaWQ7IHBsYWNlLWl0ZW1zOiBjZW50ZXI7IGhlaWdodDogMTAwdmg7IGJhY2tncm91bmQ6ICMxNDE2MWE7IGNvbG9yOiAjZmZmOyBmb250OiA3MDAgMS4ycmVtICJTZWdvZSBVSSIsIHN5c3RlbS11aSwgc2Fucy1zZXJpZjsgfQo8L3N0eWxlPgo8L2hlYWQ+Cjxib2R5Pgo8IS0tIHN0YW5kLWluIGZvciB0aGUgdmlkZW8gc2l0ZSdzIHBsYXllciBwYWdlIChpbiBhIHJlYWwgc2l0ZTogdGhlIHByb3ZpZGVyJ3MgL2VtYmVkLyBsaW5rKSAtLT4KPHA+2YfZhtinINmF2LTYutmR2YQg2YXZiNmC2Lkg2KfZhNmB2YrYr9mK2Yg8L3A+CjwvYm9keT4KPC9odG1sPg==">
        <img src="images/review.svg" alt="" width="960" height="540" loading="lazy">
        <button class="facade__play" type="button">شغّل الريفيو</button>
      </div>
      <p>كريم لبسها ٣٠ يوم رايح جاي، وحكى اللي حصل من غير تجميل.</p>
    </section>
  </div>

  <section class="quiet" id="quiet" aria-labelledby="quiet-t">
    <h2 id="quiet-t">الدوشة بتوصل لحد هنا وتقف</h2>
    <svg viewBox="0 0 1200 200" aria-hidden="true">
      <path class="noise" d="M0 100L12 127L24 160L36 80L48 156L60 24L72 156L84 156L96 145L108 13L120 89L132 151L144 62L156 122L168 105L180 47L192 92L204 13L216 166L228 57L240 13L252 101L264 61L276 87L288 22L300 119L312 173L324 164L336 103L348 61L360 31L372 80L384 171L396 101L408 70L420 16L432 35L444 17L456 67L468 121L480 66L492 187L504 183L516 129L528 190L540 141L552 129L564 99L576 108L588 116L600 115L612 100"/>
      <path class="noise noise--2" d="M0 100L12 87L24 80L36 120L48 122L60 113L72 83L84 55L96 115L108 149L120 145L132 108L144 109L156 105L168 77L180 128L192 63L204 63L216 138L228 54L240 124L252 75L264 51L276 79L288 63L300 80L312 121L324 144L336 48L348 56L360 50L372 58L384 87L396 114L408 46L420 100L432 119L444 144L456 79L468 146L480 138L492 126L504 78L516 62L528 112L540 78L552 130L564 104L576 92L588 113L600 87L612 100"/>
      <path class="calm" d="M612 100H1200"/>
      <rect class="wall" x="596" y="10" width="32" height="180" rx="16"/>
    </svg>
    <ul>
      <li><b>ميكروفون برة</b> بيسمع الشارع قبل ودنك.</li>
      <li><b>صوت معكوس</b> بيتولّد في السماعة ويلغي اللي جاي.</li>
      <li><b>زرار واحد</b> يرجّعلك الشارع لما حد يناديك.</li>
    </ul>
  </section>

  <section class="specs" id="specs" aria-labelledby="specs-t">
    <h2 id="specs-t">بالأرقام</h2>
    <table>
      <tr><th scope="row">البطارية</th><td>٤٠ ساعة، و ١٠ دقايق شحن تكفي ٣ ساعات</td></tr>
      <tr><th scope="row">الوزن</th><td>٢٤٦ جرام</td></tr>
      <tr><th scope="row">الاتصال</th><td>Bluetooth 5.3 و USB-C</td></tr>
      <tr><th scope="row">المخدات</th><td>بتتفك وتتغير من غير مفك</td></tr>
      <tr><th scope="row">في العلبة</th><td>السماعة، وشنطة قماش، وكابل متر</td></tr>
    </table>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">قبل ما تشتري</h2>
    <details open><summary>بتشتغل بالكابل لو البطارية خلصت؟</summary><p>أيوه، بس من غير إلغاء الضوضاء.</p></details>
    <details><summary>ينفع أوصّلها بجهازين؟</summary><p>موبايل ولابتوب مع بعض، والمكالمة بتاخد الأولوية.</p></details>
    <details><summary>لو المخدة اتقطعت؟</summary><p>الجوز بـ ١٨٠ جنيه، وبيتركّب في نص دقيقة.</p></details>
  </section>
</main>

<footer class="end"><p>صدى منتج متخيل، والسماعة مرسومة بإيدنا.</p></footer>
<script>
// preview only: there are no image files beside this page, so the big picture takes the small one's drawing
document.querySelectorAll(".thumbs button").forEach(b => b.addEventListener("click", () => setTimeout(() => { document.getElementById("main-img").src = b.querySelector("img").src; })));
</script>
</body>
</html>
~~~

**هتشوف إيه:** ستوديو رمادي، والسماعة في النص وحواليها دواير صوت برتقاني، وجنبها «صدى» بخط ضخم والسعر. اضغط على «رملي» أو «برتقاني» أو «زيتوني» والصورة والخلفية بيتغيّروا. انزل: صندوق السعر ماشي معاك لحد آخر الريفيو. وبعده شريط أسود فيه دوشة الشارع بتقف عند السماعة وتبقى خط مستقيم.

**الـ layout:** على الموبايل كله تحت بعض. ومن 64rem شبكة عمودين بأسامي: المعرض والفيديو والريفيو فوق بعض، و [[buy]] مكتوبة في التلات صفوف. و [[position: sticky; top: 1rem]] بتخليه يقف. و [[align-self: start]] شرط: من غيرها الصندوق بيتمط بطول التلات صفوف، فميبقاش عنده مسافة يمشي فيها.

**فخ [[<picture>]]:** لو غيّرت [[img.src]] بس، مفيش حاجة هتحصل. اتقاس: [[currentSrc]] فضل [[hp-front.avif]]. المتصفح بياخد أول [[<source>]] يناسبه، ومبيبصش على [[src]] طول ما لقى واحد. عشان كده الكود بيغيّر الـ [[srcset]] في الاتنين ومعاهم [[src]].

**الصور الصغيرة أزرار مش لينكات:** بتغيّر حاجة في نفس الصفحة. و [[aria-pressed]] بيقول أنهي واحدة ظاهرة. والصورة جواها [[alt=""]] لأن كلمة «رملي» اللي جنبها هي الاسم.

**دايرة التقييم:** [[pathLength="100"]] معناها «اعتبر طول الدايرة 100»، فـ [[stroke-dasharray: 92 100]] بترسم 92 وتسيب الباقي فاضي. و 4.6 من 5 هي 92%. من غيره هتحسب المحيط بإيدك: 2 × π × 15.5 = 97.4. و [[rotate: -90deg]] عشان يبدأ من فوق.

**نفس الـ sprite بلونين:** أيقونات المميزات برتقاني غامق، والشنطة اللي في الزرار بيضا من [[.add .icon { color: inherit }]]. الرسمة واحدة و [[currentColor]] هو اللي بيفرق. والبرتقاني الفاتح [[#ff4b1f]] للمساحات بس، لأنه على الرمادي تباينه ضعيف للأيقونات الرفيعة.

**الترجمة:** العربي [[kind="captions"]] ومعاه [[default]]، والإنجليزي [[kind="subtitles"]]. والاتنين بيظهروا في قايمة الفيديو. و [[captions]] مش شكليات: فاحص axe بيدوّر عليها بالاسم في أي فيديو.

**الأداء:** الصورة الكبيرة هي الـ LCP، فعليها [[fetchpriority="high"]] ومش [[lazy]]. والفيديو [[preload="metadata"]] فمبيحمّلش كله إلا لما حد يشغّله. وأول ما الصفحة تفتح بيتحمّل ملف واحد من الأربع صور الكبار: [[hp-front.avif]]، وهو 25KB. نفس الصورة JPEG بـ 85KB.

**من غير JavaScript:** أول صورة مكتوبة في الـ HTML، فبتبان عادي، والسعر والمواصفات زي ما هم. الأزرار بس مبتعملش حاجة.

| القياس | الرقم |
|---|---|
| Lighthouse 13.6.0 موبايل: Performance و Accessibility | 100 و 100 |
| LCP | 1.8 ثانية |
| CLS | 0 |
| زرار «برتقاني» | [[hp-side.avif]] والـ alt اتغيّر |
| أعلى صندوق السعر بعد scroll 700 | 16px |
| عرض الصفحة على 360 | 360، والصندوق [[static]] |
| عدد الـ iframe قبل الضغط | 0 |

الأرقام من سيرفر على نفس الجهاز، والموقع الحقيقي هيبقى أبطأ. والـ HTML validator بيعترض على [[pathLength]] في [[<circle>]]، وهي موجودة في SVG 2 و Chrome بيطبّقها.` },
        { lvl: "فكرة",
          dir: "dash-mockup",
          t: R`mockup لوحة تحكم من غير ولا صورة`,
          site: 1,
          pic: "dash-mockup",
          what: R`اعمل «لقطة شاشة» لتطبيق متخيل، وحطها في هيرو صفحته، بـ HTML و SVG بس: نافذة متصفح (٣ نقط وشريط عنوان)، وقايمة جانبية، وكروت أرقام، ورسم بياني [[<polyline>]]، و [[dir="ltr"]] على الأرقام. تفضل حادة على أي شاشة وتتبدّل مع الثيم. الفولدر الجاهز صفحة تطبيق اسمه «رصيد» ومكان اللقطة فاضي: استعمله، أو غيّر الاسم والفكرة لتطبيقك.`,
          tree: R`dash-mockup/ | فولدر الموقع
  index.html | صفحة التطبيق. وانت بتكتب اللقطة بس
  css/ | ملفات الشكل
    theme.css | ألوان الصفحة في الوضعين. جاهز، وعدّله لو التطبيق بتاعك مختلف
    shot.css | اللقطة كلها. انت اللي بتعمله | ألوانها في أول سطرين، فتاخدها لتطبيق تاني وتغيّر رقمين
  images/ | مفيهوش غير اللوجو | اللقطة نفسها مش صورة، وده المقصود
    logo.svg | لوجو رصيد`,
          ready: R`الفولدر فيه صفحة «رصيد» ومكان اللقطة فاضي. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رصيد: مصاريف البيت في شاشة واحدة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/shot.css">
</head>
<body>
<header class="top"><a class="brand" href="#hero"><img src="images/logo.svg" alt="" width="64" height="64">رصيد</a><a href="#how">بيشتغل إزاي</a></header>

<main>
<section class="hero" id="hero">
  <div class="hero__text">
    <h1>الفلوس راحت فين؟</h1>
    <div>
      <p>البيت كله بيكتب اللي صرفه في مكان واحد. وآخر الشهر الإجابة قدامكم من غير خناق.</p>
      <a class="btn" href="#how">ابدأ بشهر واحد</a>
    </div>
  </div>

  <!-- هنا الـ mockup بتاعك -->
</section>

<section class="how" id="how" aria-label="بيشتغل إزاي">
  <p><b>٥ ثواني</b> تكتب فيهم المبلغ وتختار البند.</p>
  <p><b>كل اللي في البيت</b> شايفين نفس الرقم في نفس اللحظة.</p>
  <p><b>من غير حساب بنك</b> ومن غير ما نعرف رقم كارتك.</p>
</section>
</main>
</body>
</html>
~~~

~~~css css/theme.css
/* رصيد: مشمشي وباذنجاني، وبيتبدّلوا مع ثيم الجهاز. جاهز، متلمسهوش */
*, *::before, *::after { box-sizing: border-box; }
:root { color-scheme: light dark; --page: light-dark(#ffb48a, #2a142a); --ink: light-dark(#2f1630, #ffe4d3); --btn: light-dark(#3b1f3a, #ffb48a); --btn-ink: light-dark(#fff, #2f1630); }
body { margin: 0; background: var(--page); color: var(--ink); font: 1.0625rem/1.8 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, p { margin: 0; }
a { color: inherit; }
:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
.top, .hero, .how { max-width: 74rem; margin-inline: auto; padding-inline: 1rem; }
.top { display: flex; align-items: center; justify-content: space-between; padding-block: 0.8rem; font-weight: 600; }
.brand { display: flex; align-items: center; gap: 0.6rem; font-size: 1.4rem; font-weight: 900; text-decoration: none; }
.brand img { width: 2.2rem; height: auto; }
.hero__text { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1rem 3rem; padding-block: 1.5rem 2rem; }
h1 { font-size: clamp(2.6rem, 1.4rem + 6vw, 6rem); font-weight: 900; line-height: 1.2; }
.hero__text > div { max-width: 20rem; }
.hero__text p { font-size: 1.15rem; }
.btn { display: inline-block; margin-block-start: 0.9rem; padding: 0.6rem 1.5rem; border-radius: 99px; background: var(--btn); color: var(--btn-ink); font-weight: 800; text-decoration: none; }
.how { display: grid; gap: 1rem 2.5rem; padding-block: 3rem; }
.how b { display: block; font-size: 1.4rem; }
@media (min-width: 48rem) { .how { grid-template-columns: repeat(3, 1fr); } }
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect x="0" y="0" width="64" height="64" fill="#3b1f3a" rx="32"/>
<path d="M32 10a22 22 0 1 0 22 22H32z" fill="#ffb48a"/>
<path d="M38 8a20 20 0 0 1 18 18H38z" fill="#fff"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[dash-mockup.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[dash-mockup]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd dash-mockup
ni css/shot.css
code .
~~~

~~~bash
cd dash-mockup
touch css/shot.css
code .
~~~

**٣. ارسم اللقطة على ورقة الأول.** إيه أهم رقم في التطبيق؟ ده الكارت الكبير. وإيه السؤال اللي الناس بتفتحه عشانه؟ ده الرسم.

**٤. الصندوق قبل اللي جواه.** اعمل [[container-type: inline-size]] على الغلاف، وكل مقاس بعد كده بـ [[cqi]]. ولو كتبت [[px]] أو [[rem]] في أي مكان جوه، هتعرف أول ما تصغّر الشاشة.

**٥. بدّل ثيم الجهاز** وانت بتشتغل، وشوف اللقطة على 360 و 1200. وبعدها افتح الحل.`,
          done: R`اللقطة مفيهاش ولا [[<img>]]، ونسبة عرضها لطولها واحدة على 360 و 1920. ولما تغيّر متغيّر لون واحد كل اللي بيستعمله بيتغيّر. وقارئ الشاشة بيقرا اسم واحد ليها ([[role="img"]] و [[aria-label]]).`,
          ext: R`حرّك الأرقام بـ count-up لما تظهر، وارسم الخط بـ [[stroke-dashoffset]]، واعمل لقطة تانية للموبايل جنب الأولى.`,
          sol: R`المثال اللي عملته لـ «رصيد»: تطبيق مصاريف بيت. وعشان يبقى بتاعك ابدأ من أول سطرين في [[shot.css]]: [[--accent]] و [[--paper]].

~~~css css/shot.css
/* change these two and the whole picture follows */
.shot {
  --accent: light-dark(#8a2f5d, #ffb48a);
  --paper: light-dark(#fff, #3b1f3a);
  /* the rest is mixed from them */
  --ink: light-dark(#2f1630, #ffe9dc);
  --soft: color-mix(in srgb, var(--accent) 12%, var(--paper));
  --line: color-mix(in srgb, var(--accent) 30%, var(--paper));
  --muted: color-mix(in srgb, var(--ink) 72%, var(--paper));
}

/* the picture: every size inside is cqi (1% of this box), so the whole thing scales like an image */
.shot-wrap { container-type: inline-size; }
.shot { overflow: hidden; border-radius: 1.6cqi; background: var(--line); color: var(--ink); box-shadow: 0 2cqi 6cqi #2f163055; font-size: 1.7cqi; line-height: 1.6; }
.shot svg { fill: none; stroke: currentColor; }

.win { display: flex; align-items: center; gap: 0.8cqi; padding: 1.1cqi 1.6cqi; }
.win__dot { width: 1.3cqi; height: 1.3cqi; border-radius: 50%; background: var(--accent); }
.win__url { flex: 1; margin-inline-start: 1.5cqi; padding: 0.3cqi 1.6cqi; border-radius: 99cqi; background: var(--paper); color: var(--muted); font-size: 1.5cqi; }

.app { display: grid; grid-template-columns: 17cqi 1fr; aspect-ratio: 2 / 1; background: var(--paper); }
.app__side { display: grid; align-content: start; gap: 0.8cqi; padding: 2cqi 1.4cqi; background: var(--soft); }
.nav { display: flex; align-items: center; gap: 1cqi; padding: 0.6cqi 1cqi; border-radius: 0.8cqi; }
.nav svg { width: 1.9cqi; stroke-width: 2; }
.nav--on { background: var(--accent); color: var(--paper); font-weight: 700; }

.app__main { display: grid; grid-template: auto minmax(0, 1fr) / 1.7fr 1fr; gap: 1.6cqi; padding: 2cqi; }
.kpis { grid-column: 1 / -1; display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 1.6cqi; }
.kpi { display: grid; padding: 1.2cqi 1.6cqi; border-radius: 1cqi; background: var(--soft); }
.kpi b { font-size: 3.6cqi; line-height: 1.3; text-align: right; }
.kpi--on { background: var(--accent); color: var(--paper); }

.panel { display: flex; flex-direction: column; gap: 0.9cqi; padding: 1.4cqi 1.6cqi; border: 0.15cqi solid var(--line); border-radius: 1cqi; }
.panel__t { font-weight: 700; }
.chart { flex: 1; width: 100%; min-height: 0; }
.chart * { vector-effect: non-scaling-stroke; }
.chart__grid { stroke: var(--line); }
.chart__area { fill: var(--soft); stroke: none; }
.chart__line { stroke: var(--accent); stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }

/* a bar: the length is a background as wide as --w, starting from the right */
.bar { display: flex; justify-content: space-between; padding-block-end: 0.7cqi; background: linear-gradient(var(--accent) 0 0) right bottom / var(--w) 0.6cqi no-repeat; font-size: 1.55cqi; }
~~~

~~~live 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رصيد: مصاريف البيت في شاشة واحدة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/shot.css">
</head>
<body>
<header class="top"><a class="brand" href="#hero"><img src="images/logo.svg" alt="" width="64" height="64">رصيد</a><a href="#how">بيشتغل إزاي</a></header>

<main>
<section class="hero" id="hero">
  <div class="hero__text">
    <h1>الفلوس راحت فين؟</h1>
    <div>
      <p>البيت كله بيكتب اللي صرفه في مكان واحد. وآخر الشهر الإجابة قدامكم من غير خناق.</p>
      <a class="btn" href="#how">ابدأ بشهر واحد</a>
    </div>
  </div>

  <!-- a picture of the app made of HTML and SVG: one name for screen readers, the inside is only a drawing -->
  <div class="shot-wrap">
    <div class="shot" role="img" aria-label="شاشة التطبيق: مصاريف الشهر ٨٤٢٠ جنيه، وخط بيطلع لحد آخر الشهر، والأكل أكبر بند">
      <div class="win">
        <span class="win__dot"></span><span class="win__dot"></span><span class="win__dot"></span>
        <span class="win__url" dir="ltr">app.raseed.example</span>
      </div>
      <div class="app">
        <div class="app__side">
          <span class="nav nav--on"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9H3z"/></svg>الشهر</span>
          <span class="nav"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>الحركات</span>
          <span class="nav"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0"/></svg>الأهداف</span>
          <span class="nav"><svg viewBox="0 0 24 24"><path d="M12 4a4 4 0 1 0 .1 0M4 21c0-9 16-9 16 0"/></svg>البيت</span>
        </div>
        <div class="app__main">
          <div class="kpis">
            <div class="kpi kpi--on"><span>صرفنا الشهر ده</span><b dir="ltr">8,420</b></div>
            <div class="kpi"><span>فاضل من الميزانية</span><b dir="ltr">1,580</b></div>
            <div class="kpi"><span>على العمرة</span><b dir="ltr">62%</b></div>
          </div>
          <div class="panel">
            <span class="panel__t">المصاريف يوم بيوم</span>
            <svg class="chart" viewBox="0 0 300 120" preserveAspectRatio="none">
              <polyline class="chart__grid" points="0,30 300,30"/>
              <polyline class="chart__grid" points="0,60 300,60"/>
              <polyline class="chart__grid" points="0,90 300,90"/>
              <polygon class="chart__area" points="0,120 0,95 40,80 80,85 120,55 160,62 200,35 240,48 300,20 300,120"/>
              <polyline class="chart__line" points="0,95 40,80 80,85 120,55 160,62 200,35 240,48 300,20"/>
            </svg>
          </div>
          <div class="panel">
            <span class="panel__t">راحت فين</span>
            <span class="bar" style="--w: 100%">أكل <b dir="ltr">3,150</b></span>
            <span class="bar" style="--w: 83%">إيجار <b dir="ltr">2,600</b></span>
            <span class="bar" style="--w: 38%">مواصلات <b dir="ltr">1,200</b></span>
            <span class="bar" style="--w: 28%">نور ومية <b dir="ltr">870</b></span>
            <span class="bar" style="--w: 19%">خروجات <b dir="ltr">600</b></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="how" id="how" aria-label="بيشتغل إزاي">
  <p><b>٥ ثواني</b> تكتب فيهم المبلغ وتختار البند.</p>
  <p><b>كل اللي في البيت</b> شايفين نفس الرقم في نفس اللحظة.</p>
  <p><b>من غير حساب بنك</b> ومن غير ما نعرف رقم كارتك.</p>
</section>
</main>
</body>
</html>
~~~

**هتشوف إيه:** صفحة مشمشي وعليها سؤال كبير: «الفلوس راحت فين؟»، وتحته التطبيق كأنه متصوّر: قايمة على اليمين، و ٣ أرقام، وخط المصاريف، وترتيب البنود. ولو جهازك غامق الصفحة باذنجاني واللقطة معاها.

**بتكبر زي الصورة:** [[.shot-wrap { container-type: inline-size }]] بيخلي [[1cqi]] تساوي 1% من عرض الغلاف. وكل حاجة جوه، الخط والمسافات والدواير، بـ [[cqi]]. فالنسبة ثابتة:

| الشاشة | مقاس اللقطة | العرض ÷ الطول | الرقم الكبير |
|---|---|---|---|
| 360 | 328×181 | 1.812 | 11.8px |
| 1200 | 1152×635.9 | 1.812 | 41.5px |
| 1920 | 1152×635.9 | 1.812 | 41.5px |

على 360 أصغر كلام في اللقطة حوالي 5px، يعني مبيتقريش. وده مقبول لأنها **صورة** للتطبيق، ومعناها في الـ [[aria-label]] وفي الكلام اللي حواليها. لو في كلمة لازم تتقري، مكانها برّه اللقطة.

**لونين والباقي خلط:** [[--soft]] و [[--line]] معمولين بـ [[color-mix()]] من [[--accent]] و [[--paper]]. اتجربت: [[--accent: teal]] غيّرت الخط والزرار الشغال وخلفية القايمة مرة واحدة.

**الرسم البياني:** [[preserveAspectRatio="none"]] بيمط الرسمة على قد مكانها، و [[vector-effect: non-scaling-stroke]] بيخلي سُمك الخط 3px وميتمطش معاها. والمساحة اللي تحت الخط [[<polygon>]] بنفس النقط، ومعاهم ركنين تحت.

**أعمدة «راحت فين»:** كل سطر خلفيته gradient من لون واحد، وعرضه [[var(--w)]]. فالطول رقم في الـ HTML، والشكل كله في الـ CSS.

**الأرقام [[dir="ltr"]]:** عشان [[62%]] تتكتب والعلامة على اليمين، زي ما هي في التطبيقات اللي أرقامها إنجليزي.

**اسم واحد:** [[role="img"]] بتقول لقارئ الشاشة «دي صورة»، فبيقرا الجملة ومبيدخلش يعدّ «8,420» و «أكل» كأنهم كلام في الصفحة. واكتب الجملة وانت باصص على الرسمة: لو الخط طالع والجملة بتقول «المصاريف بتقل»، اللي مش شايف هياخد معلومة غلط. وراجع الأرقام كمان: البنود الخمسة هنا مجموعهم 8,420.

**قصاد لقطة PNG:** نفس الشكل صورة بعرض 1152 حوالي 37KB، و 95KB للشاشات اللي كثافتها 2، وبتحتاج نسخة تانية للوضع الغامق. والـ HTML بتاع اللقطة حوالي 2.5 ألف حرف، وحاد على أي كثافة، وبيتبدّل مع الثيم لوحده.` }
      ],
      items: [
        {
          cmd: "object-fit",
          ref: [
            { t: "MDN: object-position", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-position" },
            { t: "MDN: object-fit", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit" },
          ],
          title: "صورة الكارت تملا المكان من غير ما تتمط",
          desc: R`لما تدّي صورة عرض وارتفاع مش بنفس نسبتها، المتصفح بيمطّها. [[object-fit: cover]] بيخليها تملا المكان كله وتتقص من الأطراف، و [[contain]] بيخليها تبان كلها وتسيب فراغ (مناسب للّوجو وصور المنتجات اللي مينفعش حاجة منها تتقص).

و [[object-position]] بيحدد أنهي جزء يفضل باين لما تتقص: [[50% 20%]] يعني قريب من فوق، مفيد لصور الناس عشان الوش ميتقصش.

ومعاهم [[aspect-ratio]] عشان كل الكروت تبقى نفس الشكل مهما كانت الصور. وفي Tailwind: [[aspect-square]] و [[object-cover]] و [[object-top]].`,
          example: R`.card-img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 20%;
}
.logo { width: 8rem; height: 4rem; object-fit: contain; }
<img class="card-img" src="/p/42.webp" width="800" height="600" alt="سماعة سودا">
<img className="aspect-square w-full object-cover object-top" src="/team/mona.webp" alt="منى، مديرة المبيعات" width="400" height="400" />
<div className="relative aspect-video"><Image src="/hero.webp" alt="" fill sizes="100vw" className="object-cover" /></div>`,
          try: R`حط صورة طولية (بورتريه) في صندوق [[aspect-ratio: 4 / 3]]، وفي DevTools غيّر [[object-fit]] بين [[fill]] و [[cover]] و [[contain]] و [[none]]. وبعدين مع cover غيّر [[object-position]] لـ [[top]] و [[bottom]] وشوف أنهي جزء بيختفي.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صورة بانوراما 1200 × 400 في صندوق 300 × 300. مع [[contain]]: الصورة هتترسم بمقاس كام، والفاضي فين وقد إيه؟ ومع [[cover]]: أنهي جزء هيتقص؟`, done: R`contain: الصورة 300 × 100 (صغرت لـ ربع)، وفاضي 100 فوق و 100 تحت. cover: الصورة اتكبّرت لـ 900 × 300 واتقص 300 من كل جنب، فالنص بس باين. وأكّدت بلقطة شاشة أو بلون أول وآخر سطر.`, sol: R`الحساب أولًا، وبعدين صفحة صغيرة تأكّده بلون أول وآخر الصورة.

~~~live 600 640 predict.html
<!doctype html>
<meta charset="utf-8">
<title>contain و cover</title>
<style>
  img { display: block; width: 300px; height: 300px; margin-block-end: 1rem; background: #eee; }
</style>
<!-- بانوراما 1200×400: أخضر أول 300، وأزرق في النص، وأحمر آخر 300 -->
<img style="object-fit: contain" alt="contain" src="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1200'%20height='400'%3E%3Crect%20width='300'%20height='400'%20fill='green'/%3E%3Crect%20x='300'%20width='600'%20height='400'%20fill='blue'/%3E%3Crect%20x='900'%20width='300'%20height='400'%20fill='red'/%3E%3C/svg%3E">
<img style="object-fit: cover" alt="cover" src="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1200'%20height='400'%3E%3Crect%20width='300'%20height='400'%20fill='green'/%3E%3Crect%20x='300'%20width='600'%20height='400'%20fill='blue'/%3E%3Crect%20x='900'%20width='300'%20height='400'%20fill='red'/%3E%3C/svg%3E">
~~~

**contain:** المتصفح بيدوّر على أصغر تكبير يخلي الصورة كلها جوه الصندوق. العرض محتاج 300 ÷ 1200 = 0.25، والارتفاع محتاج 300 ÷ 400 = 0.75، فبياخد الأصغر (0.25). الصورة تبقى 300 × 100، والباقي من الارتفاع 200 يتقسم نصين: 100 فوق و 100 تحت.

**cover:** بياخد الأكبر (0.75) عشان الصندوق كله يتغطى. الصورة تبقى 900 × 300، والزيادة في العرض 600 تتقص نصين: 300 من كل جنب، لأن [[object-position]] الافتراضي [[50% 50%]].

**الغلطة الشائعة:** تفتكر إن cover «بيقص من تحت» زي ما بتشوف في الصور الطولية. القص دايمًا في الاتجاه الزايد: البانوراما زيادتها في العرض، فالأطراف هي اللي بتروح.

~~~text الناتج
                        contain                     cover
الصورة بعد التحجيم      300 × 100                   900 × 300
الفاضي أو المقصوص       100 فوق و 100 تحت          300 من كل جنب
لون (150, 50)           أبيض (خلفية)                أزرق
لون (150, 150)          أزرق                        أزرق
لون (2, 150)            أخضر (أول الصورة)           أزرق (الأخضر اتقص كله)
لون (297, 150)          أحمر (آخر الصورة)           أزرق (الأحمر اتقص كله)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة فريق لمكتبة متخيلة: ٨ كروت بصور مختلفة النسب (طولي وعرضي ومربع)، كل صورة [[aspect-ratio: 4 / 5]] و [[object-fit: cover]] و [[object-position: 50% 20%]]، والشبكة auto-fit.`, done: R`على 360 و 768 و 1280 كل الكروت في الصف نفس الارتفاع بالظبط (قيس [[height]] بتاع كل صورة)، ومفيش صورة متمطّطة، والوشوش باينة في الصور الطولية، ومفيش scroll أفقي.`, sol: R`~~~live 600 720 team.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فريق مكتبة النور</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; background: #f4f1ea; color: #222; }
  .team { list-style: none; margin: 0; padding: 0; display: grid; gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); }
  .card { background: #fff; border-radius: .75rem; overflow: hidden; }
  .card img { display: block; width: 100%; height: auto;
              aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 20%; }
  .card h2 { margin: .5rem .75rem 0; font-size: 1rem; }
  .card p  { margin: 0 .75rem .75rem; color: #555; font-size: .875rem; }
</style>
</head>
<body>
<main>
<h1>فريق مكتبة النور</h1>
<ul class="team">
  <li class="card"><img data-size="600x900" width="600" height="900" alt="منى مبتسمة قدام رف كتب"><h2>منى</h2><p>مديرة المكتبة</p></li>
  <li class="card"><img data-size="900x600" width="900" height="600" alt="كريم ماسك كتاب"><h2>كريم</h2><p>الاستعارة</p></li>
  <li class="card"><img data-size="700x700" width="700" height="700" alt="سارة قدام الكمبيوتر"><h2>سارة</h2><p>الفهرسة</p></li>
  <li class="card"><img data-size="500x1000" width="500" height="1000" alt="عمر واقف على سلم الرفوف"><h2>عمر</h2><p>الرفوف</p></li>
  <li class="card"><img data-size="1200x500" width="1200" height="500" alt="هبة بتقرا للأطفال"><h2>هبة</h2><p>ركن الأطفال</p></li>
  <li class="card"><img data-size="800x800" width="800" height="800" alt="ياسر جنب ماكينة التصوير"><h2>ياسر</h2><p>النسخ</p></li>
  <li class="card"><img data-size="640x960" width="640" height="960" alt="نورا ماسكة صندوق كتب"><h2>نورا</h2><p>المشتريات</p></li>
  <li class="card"><img data-size="1000x700" width="1000" height="700" alt="طارق عند باب المكتبة"><h2>طارق</h2><p>الأمن</p></li>
</ul>
</main>
<script>
  // صور تجريبية عشان الصفحة تشتغل من غير ملفات: بدّلها بصورك الحقيقية
  document.querySelectorAll("img[data-size]").forEach((img, i) => {
    const [w, h] = img.dataset.size.split("x");
    const svg = $__bt<svg xmlns="http://www.w3.org/2000/svg" width="$__{w}" height="$__{h}"><rect width="100%" height="100%" fill="hsl($__{i * 45} 45% 70%)"/><circle cx="$__{w / 2}" cy="$__{h * 0.2}" r="$__{w * 0.14}" fill="#0005"/></svg>$__bt;
    img.src = "data:image/svg+xml," + encodeURIComponent(svg);
  });
$__lt/script>
</body>
</html>
~~~

**الـ validator هيقول هنا** [[Element "img" is missing one or more of the following attributes: "src", "srcset"]]: الصور التجريبية بتتحط بالـ JavaScript بعد ما الصفحة تتقري، فالـ HTML نفسه من غير [[src]]. في صفحتك الحقيقية اكتب [[src]] بمسار صورتك على كل [[<img>]] وامسح السكربت، والـ validator هيسكت.

**ليه شغال:** الصور ملفاتها مختلفة (طولي وعرضي ومربع)، بس المقاس اللي بتاخده على الشاشة جاي من الـ CSS مش من الملف:

- [[grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr))]] بيحط أعمدة قد ما يقدر، كل عمود 10rem على الأقل. و [[min(100%, 10rem)]] بتحمي الموبايل الصغير أوي من الـ overflow.
- [[width: 100%]] الصورة بعرض الكارت، و [[aspect-ratio: 4 / 5]] بيحسب الارتفاع من العرض، فكل الصور في العمود نفس الارتفاع مهما كان شكل الملف.
- [[height: auto]] لازمة: من غيرها الـ [[height="900"]] اللي في الـ HTML بيكسب ويلغي الـ aspect-ratio.
- [[object-fit: cover]] بيملا المكان ويقص، و [[object-position: 50% 20%]] بيخلي الجزء الباين هو اللي عند 20% من فوق، وده مكان الوش في الصور الطولية.
- [[width]] و [[height]] في الـ HTML لسه موجودين عشان المتصفح يحجز مكان قبل ما الصورة تتحمّل.

**الغلطة الشائعة:** تسيب [[object-position]] على الافتراضي (النص)، فالصور الطولية تتقص من فوق ومن تحت بالتساوي والوش يروح نصه. جرّب تغيّرها لـ [[50% 50%]] وبص على الدايرة اللي في الصورة التجريبية.

~~~text الناتج
العرض    الأعمدة   عرض الصورة × ارتفاعها     scrollWidth  clientWidth
360      1         328 × 410                 360          360
768      4         172 × 215                 768          768
1280     7         164.56 × 205.7            1280         1280

كل الصور في الصف نفس الـ top. على 1280 بعض الأعمدة 164.58 × 205.72 بفرق 0.02px
من تقسيم العرض على 7، وده كسر بكسل مش بيتشاف.
axe: صفر مشاكل.
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[<img src="/a.jpg" width="800" height="600" style="width: 100%; aspect-ratio: 1">]] جوه كارت عرضه 400، والمفروض يبقى مربع. قيس الارتفاع وصلّح.`, done: R`قبل: الارتفاع 600 (الـ [[height]] اللي في الـ HTML كسب على الـ aspect-ratio). بعد [[height: auto]]: 400 × 400، ومن غير ما تمسح [[width]] و [[height]] من الـ HTML (لسه محتاجهم لحجز المكان).`, sol: R`~~~live 420 420 fix.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كارت مربع</title></head>
<body>
<div style="width: 400px">
  <img id="pic" src="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='800'%20height='600'%3E%3Crect%20width='100%25'%20height='100%25'%20fill='teal'/%3E%3C/svg%3E"
       width="800" height="600" alt="صورة منتج"
       style="width: 100%; height: auto; aspect-ratio: 1; object-fit: cover">
</div>
</body>
</html>
~~~

التصليح كلمة واحدة: [[height: auto]] في الـ style. و [[object-fit: cover]] زيادة عشان الصورة 800 × 600 ماتتمطّش لما تتحط في صندوق مربع.

**ليه كان بايظ:** الـ [[height="600"]] في الـ HTML بيتحوّل لقاعدة CSS ضعيفة، بس لسه قيمة. و [[aspect-ratio]] بيشتغل بس لو واحد من البعدين [[auto]]. والعرض اتحدد والارتفاع اتحدد، فمفيش حاجة يحسبها، فالـ [[aspect-ratio: 1]] بيتجاهل في سكوت.

**الغلطة الشائعة:** تمسح [[width]] و [[height]] من الـ HTML عشان «بيبوظوا الدنيا». كده الشكل يتصلّح فعلًا، بس المتصفح مبقاش عارف نسبة الصورة قبل التحميل، فترجع قفزة الـ layout. سيبهم وزوّد [[height: auto]].

~~~text الناتج
                     العرض    الارتفاع
قبل (height من HTML)  400      600
بعد height: auto      400      400
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** ألبوم صور رحلة متخيلة على شكل polaroid: [[<figure>]] بإطار أبيض وظل، والصورة مربعة [[cover]]، و [[figcaption]] تحت، وكل صورة متلفّة زاوية مختلفة بـ [[:nth-child]] و [[rotate]].`, done: R`كل الصور نفس المقاس رغم إن الملفات مختلفة، والكروت متلفّة بـ ٣ زوايا على الأقل، والـ caption مقري، ولما تقف على كارت بيتعدل ([[rotate: 0deg]]) ويكبر شوية من غير ما يزق اللي جنبه.`, sol: R`~~~live 600 720 album.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ألبوم رحلة الأقصر</title>
<style>
  body { margin: 0; padding: 2rem 1rem; background: #4a3f35; color: #fff; font-family: system-ui, sans-serif; }
  h1 { text-align: center; }
  .album { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem; }
  .polaroid { margin: 0; width: 13rem; padding: .75rem .75rem 1.25rem; background: #fff;
              box-shadow: 0 .5rem 1rem #0006; transition: rotate .2s, scale .2s; }
  .polaroid:nth-child(3n + 1) { rotate: -4deg; }
  .polaroid:nth-child(3n + 2) { rotate: 2deg; }
  .polaroid:nth-child(3n)     { rotate: -1.5deg; }
  .polaroid:hover { rotate: 0deg; scale: 1.06; position: relative; z-index: 1; }
  .polaroid img { display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; }
  .polaroid figcaption { margin-top: .75rem; text-align: center; color: #333; }
  @media (prefers-reduced-motion: reduce) { .polaroid { transition: none; } }
</style>
</head>
<body>
<main>
<h1>رحلة الأقصر</h1>
<div class="album">
  <figure class="polaroid"><img data-size="1200x800" width="1200" height="800" alt="معبد الكرنك وقت الغروب"><figcaption>الكرنك</figcaption></figure>
  <figure class="polaroid"><img data-size="800x1200" width="800" height="1200" alt="عمود ضخم من تحت"><figcaption>عمود الكرنك</figcaption></figure>
  <figure class="polaroid"><img data-size="900x900" width="900" height="900" alt="مركب شراعي في النيل"><figcaption>فلوكة</figcaption></figure>
  <figure class="polaroid"><img data-size="1000x500" width="1000" height="500" alt="منطاد فوق البر الغربي"><figcaption>المنطاد</figcaption></figure>
  <figure class="polaroid"><img data-size="600x1000" width="600" height="1000" alt="مدخل مقبرة ملكية"><figcaption>وادي الملوك</figcaption></figure>
  <figure class="polaroid"><img data-size="1100x700" width="1100" height="700" alt="سوق الأقصر بالليل"><figcaption>السوق</figcaption></figure>
</div>
</main>
<script>
  // صور تجريبية عشان الصفحة تشتغل من غير ملفات: بدّلها بصورك الحقيقية
  document.querySelectorAll("img[data-size]").forEach((img, i) => {
    const [w, h] = img.dataset.size.split("x");
    const svg = $__bt<svg xmlns="http://www.w3.org/2000/svg" width="$__{w}" height="$__{h}"><rect width="100%" height="100%" fill="hsl($__{i * 45} 45% 70%)"/><circle cx="$__{w / 2}" cy="$__{h * 0.2}" r="$__{w * 0.14}" fill="#0005"/></svg>$__bt;
    img.src = "data:image/svg+xml," + encodeURIComponent(svg);
  });
$__lt/script>
</body>
</html>
~~~

**الـ validator هيقول هنا** [[Element "img" is missing one or more of the following attributes: "src", "srcset"]]: الصور التجريبية بتتحط بالـ JavaScript بعد ما الصفحة تتقري، فالـ HTML نفسه من غير [[src]]. في صفحتك الحقيقية اكتب [[src]] بمسار صورتك على كل [[<img>]] وامسح السكربت، والـ validator هيسكت.

**ليه شغال:**

- [[.polaroid]] عرضه ثابت 13rem، والـ padding من تحت أكبر عشان شكل الـ polaroid. و [[aspect-ratio: 1]] مع [[object-fit: cover]] بيخلي الملفات الستة (عرضي وطولي) كلها مربع 208 × 208.
- [[:nth-child(3n + 1)]] و [[3n + 2]] و [[3n]] بيوزّعوا ٣ زوايا بالتناوب، ومن غير ما تكتب class لكل كارت.
- [[rotate]] و [[scale]] هنا خصائص لوحدها (مش جوه [[transform]])، فـ transition بيحرّك كل واحدة لوحدها.
- الـ hover بيغيّر [[rotate]] و [[scale]] بس. الاتنين مبيأثروش على الـ layout، فالكارت اللي جنبه مش بيتحرك. و [[z-index: 1]] مع [[position: relative]] عشان الكارت المكبّر ييجي فوق جاره مش تحته.

**الغلطة الشائعة:** تكبّر الكارت بـ [[width]] في الـ hover. ده بيغيّر الـ layout فكل الكروت اللي بعده تتزق وتترعش. [[scale]] بيرسم بس ومبيحسبش مكان.

~~~text الناتج
عند 360 و 1280:
rotate للكروت الستة: -4deg, 2deg, -1.5deg, -4deg, 2deg, -1.5deg
كل صورة: 208 × 208
scrollWidth = clientWidth (مفيش scroll أفقي)

hover على الكارت الأول بعد 350ms:
rotate = 0deg ، scale = 1.06
offsetLeft للكارت اللي جنبه: 652 قبل و 652 بعد (متحركش)
axe: صفر مشاكل.
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نفس الصورة مرة [[<img>]] بـ [[object-fit: cover]] ومرة [[div]] بـ [[background-image]] و [[background-size: cover]]. قارن في DevTools: اسم العنصر في Accessibility tree، وهل [[loading="lazy"]] ينفع، وهل [[srcset]] ينفع.`, done: R`عندك جدول ٣ صفوف: الـ img ليه اسم (الـ alt) والـ div ملوش، والـ img بيدعم lazy و srcset والـ div لأ (محتاج [[image-set()]] و JavaScript)، والشكل على الشاشة واحد. وكتبت إمتى الـ background مقبول (زينة بس).`, sol: R`~~~live 600 720 compare.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>img ضد background</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }
  .box { width: 300px; height: 200px; margin-block-end: 1rem; }
  img.box { display: block; object-fit: cover; }
  div.box { background-size: cover; background-position: center; }
  .spacer { height: 3000px; }
</style>
</head>
<body>
<img class="box" src="photo.jpg" alt="شارع المعز بالليل">
<div class="box" style="background-image: url(photo.jpg)"></div>

<div class="spacer"></div>

<!-- تحت الشاشة بكتير: مين هيتحمّل قبل ما توصله؟ -->
<img class="box" src="far-img.jpg" alt="قلعة صلاح الدين" loading="lazy">
<div class="box" style="background-image: url(far-bg.jpg)"></div>
</body>
</html>
~~~

حط جنبها ٣ صور باسم [[photo.jpg]] و [[far-img.jpg]] و [[far-bg.jpg]]، وشغّل الصفحة من سيرفر محلي ([[npx serve .]]) عشان Network يبان.

| المقارنة | [[<img>]] بـ object-fit | [[div]] بـ background |
|---|---|---|
| الاسم في Accessibility tree | image «شارع المعز بالليل» | مش موجود أصلًا (generic من غير اسم، فالـ tree بيتجاهله) |
| [[loading="lazy"]] | شغال: [[far-img.jpg]] مطلبش لحد الـ scroll | مفيش attribute زيه: [[far-bg.jpg]] اتحمّل مع الصفحة |
| [[srcset]] و [[sizes]] | شغالين، والمتصفح بيختار الملف | مفيش. أقرب حاجة [[image-set()]] بتاخد الكثافة بس، ومن غير [[sizes]] |

**إمتى الـ background مقبول:** لما الصورة زينة بحتة ومحدش هيخسر حاجة لو ماشافهاش: نقشة، أو تدرّج، أو خلفية قسم. لو الصورة محتوى (منتج أو شخص أو مكان)، [[<img>]] حتى لو الشكل واحد، لأن قارئ الشاشة ومحرك البحث والـ Print بيتعاملوا معاها، وصورة الـ LCP بتتعرف بدري.

**الغلطة الشائعة:** تحكم بالعين. الاتنين على الشاشة شبه بعض بالظبط، والفرق كله في اللي مش باين: الاسم والتحميل والملف المختار.

~~~text الناتج
Network قبل أي scroll:
/photo.jpg      (مرة واحدة: الاتنين نفس الملف)
/far-bg.jpg     اتحمّل رغم إنه تحت الشاشة بـ 3000px
far-img.jpg     لسه مطلبش

بعد scroll لآخر الصفحة:
/far-img.jpg    اتطلب دلوقتي

ariaSnapshot للصفحة:
- img "شارع المعز بالليل"
- img "قلعة صلاح الدين"
(الـ div ملوش أي سطر)
~~~` },
          ],
          deep: {
            why: R`كروت المنتجات والفريق والمقالات بتيجي صورها بمقاسات مختلفة من ناس مختلفة. من غير object-fit يا الصور تتمط (منظر مش احترافي خالص)، يا كل كارت بارتفاع مختلف والـ grid يبوظ.`,
            how: R`الـ [[<img>]] ليه صندوق (العرض والارتفاع اللي انت اديتهم) ومحتوى (الصورة نفسها بنسبتها). [[object-fit]] بيقول المحتوى يتحط إزاي جوه الصندوق: [[fill]] (الافتراضي) بيمطّه، و [[cover]] بيكبّره لحد ما يغطي الصندوق كله ويقص الزيادة، و [[contain]] بيصغّره لحد ما يبان كله، و [[none]] بيسيبه بمقاسه الأصلي، و [[scale-down]] زي contain بس عمره ما يكبّر الصورة.

[[object-position]] بنفس فكرة [[background-position]]: القيمة الافتراضية [[50% 50%]] (النص). لو القص بيقطع الوشوش، ارفعها لفوق.

الـ [[width]] و [[height]] في الـ HTML لسه مهمين عشان يحجزوا المكان (درس img)، بس خد بالك: الـ [[height]] اللي في الـ HTML المتصفح بيعامله كأنه [[height]] في CSS، فلو سبته، الصورة بتاخد ارتفاعه وتتجاهل الـ [[aspect-ratio]]. عشان كده لازم [[height: auto]] في CSS، و Tailwind بيحطها لكل الصور في الـ Preflight.

[[<Image fill>]] في Next.js بيخلي الصورة [[position: absolute]] وتملا أبوها، فالأب لازم يبقى [[relative]] وليه مقاس (هنا [[aspect-video]])، و [[object-cover]] بيمنع المط، و [[sizes]] ضروري عشان يختار الملف الصح.`,
            when: R`أي صورة في صندوق مقاسه ثابت: كروت، و avatars، وهيرو. contain للّوجو وصور المنتجات على خلفية بيضا اللي مينفعش حاجة منها تتقص. و [[object-fit]] بيشتغل كمان على [[<video>]].`,
            mistakes: R`[[height: 200px]] على صورة من غير object-fit فتتمط. [[background-image]] بدل [[<img>]] عشان تستخدم [[background-size: cover]]: كده ضاع الـ alt والـ lazy loading والـ srcset. [[<Image fill>]] والأب مش relative فالصورة تملا الصفحة كلها. و cover على لوجو فيتقص نصه.`
          },
          teach: R`## الصورة جوه صندوق مش بنفس نسبتها

أي [[<img>]] فيه حاجتين: **الصندوق** (المقاس اللي الـ CSS اداهوله) و**الصورة نفسها** بنسبتها الأصلية. لما النسبتين مختلفين، [[object-fit]] بيقرر الصورة تتحط إزاي. عشان نشوف ده بالأرقام، عملنا صورة طولية 600 × 900 مقسومة لـ ٩ شرايط ألوان، كل شريط 100px، مترقمين من 0 (فوق) لـ 8 (تحت). حطيناها في كارت عرضه 400، وصوّرنا الصورة في Chrome وقرينا لون أول سطر وآخر سطر فيها: كده نعرف أنهي جزء من الصورة باين.

---

## ١. [[.card-img]] سطر سطر

~~~text style.css
.card-img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 20%;
}
~~~

- [[width: 100%]]: عرض الكارت = 400.
- [[height: auto]]: مهم جدًا. الـ HTML فيه [[height="600"]]، والمتصفح بيعامله كأنه CSS. جربنا من غير السطر ده: الصورة طلعت **400 × 600** والـ aspect-ratio اتجاهل. ومعاه: **400 × 300**.
- [[aspect-ratio: 4 / 3]]: الارتفاع = العرض × 3 ÷ 4 = 300.
- [[object-fit: cover]]: كبّر الصورة لحد ما تغطي الصندوق كله، واقصص الزيادة.
- [[object-position: 50% 20%]]: لو فيه قص، أنهي جزء يفضل باين. الرقم الأول أفقي والتاني رأسي.

### الحسبة بتاعة cover

الصورة 600 × 900 والصندوق 400 × 300. عشان تغطي العرض لازم تصغر لـ 400 ÷ 600 = ⅔، فتبقى 400 × 600. الارتفاع 600 والصندوق 300، يعني 300 بكسل زيادة لازم يتقصوا. و [[20%]] معناها: اقصص 20% من الزيادة من فوق والباقي من تحت.

| object-position | اللي باين من فوق لتحت |
|---|---|
| [[50% 50%]] (الافتراضي) | شريط 2 لـ 6 (النص) |
| [[50% 20%]] (المثال) | شريط 0 لـ 5 |
| [[top]] | شريط 0 لـ 4 |
| [[bottom]] | شريط 4 لـ 8 |

مع [[20%]] أول شريط (فوق خالص) باين، فلو صورة شخص، الراس مش هتتقص.

## ٢. القيم الخمسة على نفس الصورة

| object-fit | اللي حصل (متقاس) |
|---|---|
| [[fill]] (الافتراضي) | الـ ٩ شرايط كلهم باينين ومضغوطين: الصورة اتمطّت |
| [[cover]] | الصندوق مليان، وجزء من فوق وتحت اتقص |
| [[contain]] | الصورة كلها باينة (شريط 0 لـ 8)، والجنبين فاضيين أبيض |
| [[none]] | الصورة بمقاسها الأصلي في النص: شريط 3 لـ 5 بس |
| [[scale-down]] | زي contain، بس عمره ما يكبّر صورة صغيرة |

## ٣. [[.logo { width: 8rem; height: 4rem; object-fit: contain; }]]

صندوق 128 × 64 بالعرض، والصورة طولية. مع [[contain]]: النص فيه الصورة، والشمال واليمين فاضيين (أبيض). يعني اللوجو كله باين من غير قص ولا مط.

## ٤. نفس الكلام بـ HTML و Tailwind و Next

~~~text index.html
<img class="card-img" src="/p/42.webp" width="800" height="600" alt="سماعة سودا">
~~~

الـ [[width]] و [[height]] في الـ HTML بيدّوا المتصفح النسبة قبل ما الصورة تتحمّل، فيحجز المكان.

~~~text Tailwind
<img className="aspect-square w-full object-cover object-top" ... />
~~~

[[aspect-square]] = [[aspect-ratio: 1 / 1]]، و [[w-full]] = [[width: 100%]]، و [[object-cover]] و [[object-top]] نفس الخصائص. ومش محتاج [[h-auto]] لأن الـ Preflight بتاع Tailwind بيحط [[height: auto]] على كل الصور.

~~~text Next.js
<div className="relative aspect-video"><Image src="/hero.webp" alt="" fill sizes="100vw" className="object-cover" /></div>
~~~

[[fill]] بيخلي الصورة [[position: absolute]] و [[inset: 0]]، فبتملا الأب. عشان كده الأب [[relative]] (مرجع) و [[aspect-video]] (= 16 / 9، عشان يبقى ليه ارتفاع).

## الخلاصة

- [[cover]] للكروت والـ avatars (مليانة ومقصوصة)، و [[contain]] للّوجوهات (كاملة).
- [[object-position]] بيختار الجزء الباين، ورفعه لفوق بيحمي الوشوش.
- مع [[aspect-ratio]] على صورة فيها [[height]] في الـ HTML، اكتب [[height: auto]].`,
          lines: [
            R`صورة الكارت: القاعدة دي على كل [[<img>]] عليه الكلاس ده، ومقاسه هيتحدد من الكارت.`,
            R`[[width: 100%]]: الصورة بعرض الكارت كله، فلو الكارت 400 الصورة 400.`,
            R`[[height: auto]]: ألغي الارتفاع اللي جاي من [[height="600"]] في الـ HTML، عشان الـ aspect-ratio هو اللي يحسب الارتفاع.`,
            "كل الكروت نفس النسبة مهما كانت الصورة.",
            "املا الصندوق كله واقصص الزيادة بدل ما تمط.",
            "لو فيه قص، خلّي الجزء اللي فوق شوية باين (عشان الوشوش).",
            R`قفلة [[.card-img]]، والسطر الجاي للّوجو.`,
            R`لوجو: مقاس ثابت، و [[contain]] عشان يبان كله من غير قص.`,
            "الصورة في الـ HTML، ومقاسها الأصلي لحجز المكان.",
            "نفس الفكرة بـ Tailwind: مربع، ومليان، والقص من تحت.",
            R`Next Image بـ [[fill]]: الأب [[relative]] وليه نسبة، والصورة [[object-cover]].`
          ],
          sol: R`[[fill]]: الصورة الطولية اتمطت بالعرض والوشوش عريضة. [[cover]]: الصندوق مليان والصورة بنسبتها، بس اتقص جزء من فوق ومن تحت. [[contain]]: الصورة كلها باينة وفيه فراغ يمين وشمال. [[none]]: الصورة بحجمها الأصلي، غالبًا جزء صغير منها بس اللي باين.

مع cover و [[object-position: top]]: اللي فوق باين واللي تحت اتقص، و [[bottom]] العكس. لو التغيير ملوش أي تأثير، يبقى الصورة نسبتها قريبة من الصندوق أصلًا، جرّب صورة أطول.`
        },
        {
          cmd: "picture",
          ref: [
            { t: "MDN: Responsive images", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images" },
            { t: "WHATWG: the picture element", url: "https://html.spec.whatwg.org/multipage/embedded-content.html#the-picture-element" },
            { t: "MDN: <picture>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture" },
          ],
          title: "صورة مختلفة للموبايل، و AVIF مع fallback",
          desc: R`[[<picture>]] بيحط جواه كذا [[<source>]] وفي الآخر [[<img>]]. المتصفح بيمشي على الـ sources بالترتيب وياخد أول واحد ينفع (نوعه مدعوم و [[media]] بتاعته متحققة)، ويعرضه في الـ img. ولو ولا واحد نفع، بياخد الـ img نفسه.

استخدامين: صيغ حديثة ([[AVIF]] أصغر بكتير، وبعدها [[WebP]]، وبعدها JPEG للقديم)، و art direction: صورة مقصوصة مختلفة للموبايل (مش نفس الصورة أصغر، لأن ده شغل [[srcset]] في درس img).

الـ [[alt]] والـ [[width]] و [[height]] و [[loading]] والكلاسات كلها على الـ [[<img>]]، مش على picture.`,
          example: R`<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="/hero-mobile.avif" width="800" height="1000">
  <source media="(max-width: 767px)" type="image/webp" srcset="/hero-mobile.webp" width="800" height="1000">
  <source type="image/avif" srcset="/hero-800.avif 800w, /hero-1600.avif 1600w" sizes="100vw">
  <source type="image/webp" srcset="/hero-800.webp 800w, /hero-1600.webp 1600w" sizes="100vw">
  <img src="/hero-1600.jpg" width="1600" height="700" alt="عرض الصيف: خصم 30% على السماعات" fetchpriority="high">
</picture>`,
          try: R`حوّل صورة لـ AVIF و WebP (من squoosh.app أو [[npx sharp-cli]])، واعمل الـ picture. افتح DevTools › Network وفلتر على Img: شوف أنهي ملف اتحمّل على عرض كبير، وبعدين وضع الموبايل واعمل refresh. وقارن أحجام الملفات التلاتة.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** نفس الـ picture بتاع المثال بس الـ sources العامة (من غير [[media]]) جت **قبل** بتاعة الموبايل. على موبايل 390 أنهي ملف هيتحمّل؟ وبعدين شوف Network.`, done: R`اتحمّل [[hero-1600.avif]] أو [[hero-800.avif]] (صورة الديسكتوب العريضة) مش [[hero-mobile.avif]]، لأن المتصفح بياخد أول source ينفع، والعام بينفع دايمًا. ورجّعت الترتيب الصح.`, sol: R`~~~live 120 120 wrong.html
<picture>
  <!-- العام الأول: غلط -->
  <source type="image/avif" srcset="/hero-800.avif 800w, /hero-1600.avif 1600w" sizes="100vw">
  <source type="image/webp" srcset="/hero-800.webp 800w, /hero-1600.webp 1600w" sizes="100vw">
  <source media="(max-width: 767px)" type="image/avif" srcset="/hero-mobile.avif" width="800" height="1000">
  <source media="(max-width: 767px)" type="image/webp" srcset="/hero-mobile.webp" width="800" height="1000">
  <img src="/hero-1600.jpg" width="1600" height="700" alt="عرض الصيف" fetchpriority="high">
</picture>
~~~

والتصليح: انقل سطرين [[media]] فوق، عشان الأكتر تحديدًا ييجي الأول.

**ليه:** المتصفح بيمشي على الـ [[<source>]] من فوق لتحت وبياخد **أول واحد ينفع**، ومبيكمّلش يدوّر على الأحسن. الـ source العام مفيهوش [[media]]، فبينفع على أي شاشة، فبيوقف عنده ومبيوصلش أبدًا لبتاع الموبايل. ده زي [[if]] و [[else if]]: الحالة العامة تتحط في الآخر.

على 390 بكثافة 1 الـ [[sizes="100vw"]] بيطلّب 390px، فبياخد [[hero-800.avif]]. على موبايل بكثافة 3 الطلب 1170px، فهتلاقيه [[hero-1600.avif]]. وفي الحالتين الصورة العريضة هي اللي نزلت مش الطولية.

**الغلطة الشائعة:** تستنى إن المتصفح يقرا كل الـ sources ويختار الأنسب. هو بيقف عند أول تطابق.

~~~text الناتج
الترتيب الغلط على 390:  /hero-800.avif     الصورة 390 × 243.75 (عريضة)
الترتيب الصح على 390:   /hero-mobile.avif  الصورة 390 × 487.5 (طولية 4:5)
الترتيب الصح على 1280:  /hero-1600.avif    الصورة 1280 × 800
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[<img srcset="/c-400.jpg 400w, /c-800.jpg 800w, /c-1600.jpg 1600w" sizes="(min-width: 64rem) 33vw, 100vw">]]. أنهي ملف هيتحمّل على: 1280 بكثافة 1، و 1280 بكثافة 2، و 390 بكثافة 3، و 390 بكثافة 1؟ احسب وبعدين جرّب (DevTools › Device Toolbar بيغيّر الـ DPR).`, done: R`1280×1: الصورة 33vw ≈ 422 → [[c-800]]. 1280×2: 845 → [[c-1600]]. 390×3: 1170 → [[c-1600]]. 390×1: 390 → [[c-400]]. وده اللي اتحمّل فعلًا في Chrome (اقفل الكاش بين كل تجربة عشان المتصفح ممكن يستخدم ملف أكبر متكاش).`, sol: R`~~~html srcset.html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>srcset</title>
<style>body { margin: 0 } img { display: block; max-width: 100%; height: auto }</style>
<img id="i" src="/c-800.jpg" alt=""
     srcset="/c-400.jpg 400w, /c-800.jpg 800w, /c-1600.jpg 1600w"
     sizes="(min-width: 64rem) 33vw, 100vw">
<!-- في الكونسول: i.currentSrc -->
~~~

**خطوات الحساب:**

1. [[sizes]]: هل العرض 1024px أو أكتر ([[64rem]])؟ لو أيوه الصورة [[33vw]]، ولو لأ [[100vw]].
2. اضرب المقاس في كثافة الشاشة (DPR): ده عدد البكسلات اللي الشاشة محتاجاها فعلًا.
3. المتصفح بياخد أنسب ملف من الـ [[srcset]] (الـ [[w]] معناها عرض الملف الحقيقي، مش عرض العرض على الشاشة).

| الشاشة | حجم الصورة | × الكثافة | الملف |
|---|---|---|---|
| 1280 × 1 | 33vw = 422.4 | 422 | [[c-800]] (الـ 400 أصغر من المطلوب) |
| 1280 × 2 | 422.4 | 845 | [[c-1600]] |
| 390 × 3 | 100vw = 390 | 1170 | [[c-1600]] |
| 390 × 1 | 390 | 390 | [[c-400]] |

**الغلطة الشائعة:** تنسى الكثافة، فتفتكر إن موبايل 390 هياخد الملف الصغير دايمًا. الموبايل الجديد بكثافة 3 بياخد أكبر ملف عندك. وغلطة تانية: تجرّب من غير ما تقفل الكاش، فالمتصفح يلاقي ملف أكبر متكاش ويستخدمه.

~~~text الناتج
1280 × 1 → /c-800.jpg    الصورة على الشاشة 422.39 × 264
1280 × 2 → /c-1600.jpg   الصورة على الشاشة 422.39 × 264
390  × 3 → /c-1600.jpg   الصورة على الشاشة 390 × 243.75
390  × 1 → /c-400.jpg    الصورة على الشاشة 390 × 243.75
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[<picture><source type="image/avif" src="/hero.avif"><img src="/hero.jpg" alt="..."></picture>]]. الـ AVIF مبيتحمّلش أبدًا حتى في Chrome. ليه؟`, done: R`الـ [[<source>]] جوه picture بيقرا [[srcset]] بس، و [[src]] عليه بيتجاهل، فالمتصفح بيروح للـ img. بعد [[srcset="/hero.avif"]] الـ Network بيوري [[hero.avif]] بس.`, sol: R`~~~live 120 120 fixed.html
<picture>
  <source type="image/avif" srcset="/hero.avif">
  <img src="/hero.jpg" alt="عرض الصيف">
</picture>
~~~

**السبب:** [[<source>]] عنده [[src]] فعلًا، بس ده بيتقري جوه [[<video>]] و [[<audio>]] بس. جوه [[<picture>]] المتصفح بيقرا [[srcset]] لا غير، فالـ source اللي مفيهوش [[srcset]] بيتجاهل كأنه مش موجود، ويروح للـ [[<img>]].

و [[<img>]] عكسه: [[src]] هو الـ fallback الإلزامي، فمتبدلوش بـ srcset هناك.

**الغلطة الشائعة:** تدوّر على error. مفيش ولا رسالة في الكونسول، والصورة ظاهرة عادي بالـ JPEG، فالمشكلة بتعيش سنين. الطريقة الوحيدة تعرف: Network أو [[document.querySelector("img").currentSrc]].

~~~text الناتج
بـ src:    اتحمّل /hero.jpg بس     currentSrc = .../hero.jpg
بـ srcset: اتحمّل /hero.avif بس    currentSrc = .../hero.avif
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** خد صورة واحدة وحوّلها بـ [[npx sharp-cli]] لـ AVIF و WebP و JPEG بمقاسين (800 و 1600)، ونسخة مقصوصة 4:5 للموبايل، واعمل picture فيه art direction والصيغ التلاتة.`, done: R`عندك جدول بأحجام الملفات الستة (AVIF الأصغر غالبًا)، وعلى 1280 اتحمّل ملف عريض واحد، وعلى 390 اتحمّل الملف الطولي، و [[getBoundingClientRect]] للصورة على 390 نسبته 4:5 من أول ما الصفحة فتحت (مفيش قفزة).`, sol: R`~~~bash
# من صورة أصلية photo.png (2000 × 1250)
npx sharp-cli -i photo.png -o hero-800.avif  --format avif resize 800
npx sharp-cli -i photo.png -o hero-1600.avif --format avif resize 1600
npx sharp-cli -i photo.png -o hero-800.webp  --format webp resize 800
npx sharp-cli -i photo.png -o hero-1600.webp --format webp resize 1600
npx sharp-cli -i photo.png -o hero-800.jpg   --format jpeg resize 800
npx sharp-cli -i photo.png -o hero-1600.jpg  --format jpeg resize 1600
# النسخة الطولية 4:5 للموبايل (800 × 1000 مقصوصة من النص)
npx sharp-cli -i photo.png -o hero-mobile.avif --format avif resize 800 1000 --fit cover
npx sharp-cli -i photo.png -o hero-mobile.webp --format webp resize 800 1000 --fit cover
~~~

~~~live 600 540 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هيرو المحمصة</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  img { display: block; width: 100%; height: auto; }
</style>
</head>
<body>
<main>
  <picture>
    <source media="(max-width: 767px)" type="image/avif" srcset="/hero-mobile.avif" width="800" height="1000">
    <source media="(max-width: 767px)" type="image/webp" srcset="/hero-mobile.webp" width="800" height="1000">
    <source type="image/avif" srcset="/hero-800.avif 800w, /hero-1600.avif 1600w" sizes="100vw">
    <source type="image/webp" srcset="/hero-800.webp 800w, /hero-1600.webp 1600w" sizes="100vw">
    <img src="/hero-1600.jpg" width="1600" height="1000" alt="رفوف قهوة في محمصة" fetchpriority="high">
  </picture>
  <h1>محمصة النيل</h1>
</main>
</body>
</html>
~~~

**ليه الترتيب ده:** الموبايل الأول لأن [[media]] شرط أضيق، وجوه كل مجموعة AVIF قبل WebP (الأصغر قبل الأوسع دعمًا)، والـ [[<img>]] آخر حاجة كـ fallback ومكان الـ [[alt]] و [[fetchpriority]].

**ليه مفيش قفزة:** [[width="800" height="1000"]] على الـ source بيقول للمتصفح نسبة الصورة الطولية قبل ما تتحمّل، فبيحجز 4:5 على الموبايل، و 16:10 من الـ [[<img>]] على الديسكتوب.

**الغلطة الشائعة:** تنسى [[width]] و [[height]] على source الموبايل. كده المتصفح بيحجز نسبة الـ img العريضة، وأول ما الصورة الطولية توصل كل اللي تحتها يتزق لتحت.

~~~text الناتج
الملف             الحجم بالـ byte (صورة اختبار، صورتك أرقامها مختلفة)
hero-800.avif     12,979
hero-800.webp     13,824
hero-800.jpg      23,187
hero-1600.avif    28,695
hero-1600.webp    43,052
hero-1600.jpg     70,113

على 1280: اتحمّل /hero-1600.avif بس. الصندوق 1280 × 800.
على 390:  اتحمّل /hero-mobile.avif بس. الصندوق 390 × 487.5 = نسبة 0.8 (4:5)
          من أول ما الصفحة فتحت.
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من web.dev أو MDN: إيه اللي بيحصل لصورة الهيرو لو عليها [[loading="lazy"]]؟ وإمتى [[fetchpriority="high"]] يفرق؟ وبعدين جرّب الاتنين و Lighthouse على Slow 4G.`, done: R`كتبت إن lazy على صورة فوق الشاشة بيأخّر تحميلها لحد ما الـ layout يخلص فالـ LCP بيتأخر، و [[fetchpriority="high"]] بيقدّمها في الطابور. وعندك رقم LCP للحالتين من Lighthouse.`, sol: R`**إجابة نموذجية من web.dev و MDN:**

- [[loading="lazy"]] بيقول للمتصفح «استنى لحد ما تعرف الصورة دي قريبة من الشاشة». والمعلومة دي مش معروفة غير بعد ما الـ CSS ييجي والـ layout يتحسب، فالصورة بتفقد تحميلها البدري اللي الـ preload scanner كان بيعمله. لو الصورة دي عنصر الـ LCP، الـ LCP نفسه بيتأخر.
- [[fetchpriority="high"]] مبيغيّرش **هل** الصورة هتتحمّل، بيغيّر ترتيبها في الطابور. الصور اللي فوق الشاشة Chrome بيرفع أولويتها لوحده، بس بعد ما يعرف مكانها. الـ attribute بيقوله كده من الأول. بيفرق لما الصفحة فيها طلبات كتير بتتنافس على نت بطيء، ومفيش فرق تقريبًا في صفحة فيها صورة واحدة.

~~~live 560 310 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هيرو</title>
<meta name="description" content="تجربة LCP">
<style>body { margin: 0 } img { display: block; width: 100%; height: auto }</style>
</head>
<body>
<main>
  <!-- غيّر السطر ده بين loading="lazy" و fetchpriority="high" ومن غير أي حاجة.
       وزوّد CSS وكام سكربت defer في الـ head عشان الطلبات تتنافس زي صفحة حقيقية -->
  <img src="/hero.jpg" width="1600" height="1000" alt="رفوف قهوة" loading="lazy">
  <h1>محمصة</h1>
</main>
</body>
</html>
~~~

~~~bash
npx serve . -l 4000
npx lighthouse http://localhost:4000/test.html --quiet --only-categories=performance --throttling-method=devtools --output=json --output-path=lh.json
~~~

**الغلطة الشائعة:** تحط [[loading="lazy"]] على كل الصور بـ loop «عشان الأداء»، ومنها صورة الهيرو. القاعدة: اللي فوق الشاشة مش lazy، واللي تحتها lazy.

~~~text الناتج
الحالة                     LCP       Performance
loading="lazy"             7.7 s     68
من غير attribute           7.3 s     68 و 69
fetchpriority="high"       7.3 s     69

(Lighthouse 13.6 من الـ Node API بـ throttlingMethod: devtools، مرتين لكل حالة. الصفحة فيها
صورة 890KB و CSS وست سكربتات defer. الأرقام متكررة في المرتين.)
في صفحة صورة واحدة خفيفة مع المحاكاة الافتراضية مطلعش فرق مفيد، وده اللي
بيفسّر ليه التجربة لازم تبقى على صفحة فيها طلبات بتتنافس.
~~~` },
          ],
          deep: {
            why: R`صورة الهيرو غالبًا أكبر حاجة في الصفحة وهي اللي بتحدد LCP. نفس الصورة بـ AVIF ممكن تبقى نص حجم الـ WebP وأصغر بكتير من JPEG. وصورة عريضة 16:9 على موبايل طولي بتبقى شريط صغير الكلام اللي فيها مش باين، فمحتاج صورة مقصوصة تانية.`,
            how: R`المتصفح بيقرا [[type]] ويسأل نفسه: أعرف أفك الصيغة دي؟ لو لأ بيعدّي من غير ما يحمّل حاجة. وبيقرا [[media]] زي media query. أول source يعدّي الاتنين بيكسب، وجواه [[srcset]] و [[sizes]] بيشتغلوا عادي زي درس img. فالترتيب مهم: الأدق (موبايل + AVIF) الأول، والعام في الآخر.

[[width]] و [[height]] على الـ source: لما صورة الموبايل نسبتها مختلفة (4:5 بدل 16:9)، دول بيخلوا المتصفح يحجز المكان الصح ليها بدل ما يستخدم نسبة الـ img، فمفيش CLS.

AVIF بقت مدعومة في كل المتصفحات الحديثة، بس الـ fallback مش بيكلّف حاجة (المتصفح مبيحمّلش غير ملف واحد)، والـ encode بتاعها أبطأ، فاعملها وقت الـ build مش مع كل request.

في Next.js، [[<Image>]] بيحوّل الصيغة لوحده حسب اللي المتصفح بيقول إنه بيدعمه (WebP افتراضيًا، و AVIF لو ضفتها في [[images.formats]] في الـ config)، فمش محتاج picture عشان الصيغ. بس لـ art direction لسه محتاج picture أو [[getImageProps]].`,
            when: R`صور الهيرو والبانرات الكبيرة: صيغ حديثة دايمًا، و art direction لما الصورة فيها كلام أو تفاصيل هتضيع على الموبايل. الصور الصغيرة والأيقونات: مش محتاجة.`,
            mistakes: R`الـ [[alt]] أو الكلاس على [[<picture>]] بدل الـ img. الـ source العام قبل الخاص فالموبايل ياخد صورة الديسكتوب. picture لنفس الصورة بمقاسات مختلفة (ده srcset). تنسى الـ [[<img>]] جوه فمفيش صورة خالص. و [[src]] على [[<source>]] بدل [[srcset]] (الـ source مبيقراش src جوه picture).`
          },
          teach: R`## المتصفح بيختار ملف واحد من قايمة

[[<picture>]] نفسه مبيعرضش حاجة. هو بيدّي المتصفح قايمة اختيارات ([[<source>]])، والمتصفح ياخد **أول واحد** ينفعه ويحطه في الـ [[<img>]] اللي في الآخر. عشان نتأكد من ده، عملنا ملفات حقيقية بـ sharp (مكتبة Node لتحويل الصور) لصورة تجربة 1600 × 700، وفتحنا المثال في Chrome بمقاسات مختلفة، وسجلنا كل request للصور.

---

## ١. السطرين الأولانيين: الموبايل

~~~text index.html
<source media="(max-width: 767px)" type="image/avif" srcset="/hero-mobile.avif" width="800" height="1000">
<source media="(max-width: 767px)" type="image/webp" srcset="/hero-mobile.webp" width="800" height="1000">
~~~

- [[media]]: شرط زي media query. [[max-width: 767px]] = الشاشة 767 أو أصغر.
- [[type]]: صيغة الملف (اسمها MIME type). لو المتصفح مبيعرفش يفك [[image/avif]]، بيعدّي السطر من غير ما يحمّل حاجة.
- [[srcset]]: الملف (أو الملفات). جوه picture لازم [[srcset]] مش [[src]].
- [[width="800" height="1000"]]: نسبة الصورة دي (4:5)، عشان المتصفح يحجز مكان بالنسبة الصح.

## ٢. السطرين التانيين: الشاشات الكبيرة

~~~text index.html
<source type="image/avif" srcset="/hero-800.avif 800w, /hero-1600.avif 1600w" sizes="100vw">
<source type="image/webp" srcset="/hero-800.webp 800w, /hero-1600.webp 1600w" sizes="100vw">
~~~

- مفيش [[media]]، فبيشتغلوا على أي شاشة.
- [[800w]] = الملف ده عرضه 800 بكسل. والمتصفح بيختار مقاس حسب [[sizes]].
- [[sizes="100vw"]] = الصورة هتتعرض بعرض الشاشة كلها.

## ٣. الـ img: الاحتياطي والمكان اللي الصورة بتتعرض فيه

~~~text index.html
<img src="/hero-1600.jpg" width="1600" height="700" alt="عرض الصيف: خصم 30% على السماعات" fetchpriority="high">
~~~

لو ولا source نفع، الـ [[src]] بتاعه هو اللي بيتحمّل (JPEG، كل المتصفحات بتعرفه). و [[fetchpriority="high"]] = حمّلها بأولوية عالية لأنها أهم صورة فوق. والـ alt والمقاس هنا مش على picture.

---

## اللي اتحمّل فعلًا

| الشاشة | الملفات اللي اتطلبت | المقاس المعروض |
|---|---|---|
| 1200، كثافة 1 | [[/hero-1600.avif]] بس | 1200 × 525 |
| 1200، كثافة 2 | [[/hero-1600.avif]] بس | 1200 × 525 |
| 700 | [[/hero-mobile.avif]] بس | 700 × 875 |
| 390، كثافة 3 | [[/hero-mobile.avif]] بس | 390 × 487.5 |

- في كل حالة ملف **واحد** اتحمّل.
- على 1200 اختار 1600 مش 800: الصورة هتتعرض 1200 بكسل، والـ 800 أصغر من المطلوب.
- على 700 الصورة بقت طولية: 700 × 875 = نسبة 4:5 بتاعة صورة الموبايل، مش 1600 × 700. ده من الـ [[width]] و [[height]] اللي على الـ source.

ولما غيّرنا [[image/avif]] لصيغة وهمية (كأننا متصفح قديم مبيعرفش AVIF)، اتحمّل [[/hero-1600.webp]] بدالها.

## أحجام الملفات اللي عملناها

| الملف | الحجم |
|---|---|
| hero-1600.jpg | 268,494 byte |
| hero-1600.webp | 252,490 byte |
| hero-1600.avif | 107,321 byte |
| hero-800.avif | 11,614 byte |

الصورة دي متولّدة (ألوان متدرجة ونقط عشوائية)، فالفرق في صورة حقيقية بيختلف، بس الترتيب غالبًا كده: AVIF أصغر، وبعدها WebP، وبعدها JPEG.

## الخلاصة

- المتصفح بيمشي على الـ sources بالترتيب وياخد أول واحد [[type]] و [[media]] بتوعه ينفعوا، فالأدق الأول.
- [[srcset]] على الـ source، و [[alt]] والمقاس والكلاسات على الـ img.
- ملف واحد بس بيتحمّل، فالـ fallback ملوش تمن.`,
          lines: [
            R`بداية الـ [[<picture>]]: مبيعرضش حاجة لوحده، هو لستة اختيارات للمتصفح.`,
            R`موبايل وبيدعم AVIF: صورة مقصوصة طولي، ونسبتها الخاصة بـ width و height.`,
            "موبايل ومش بيدعم AVIF: نفس الصورة WebP.",
            R`شاشة كبيرة وبيدعم AVIF: مقاسين، والمتصفح يختار بـ [[sizes]].`,
            R`شاشة كبيرة ومش بيدعم AVIF: نفس المقاسين بصيغة WebP.`,
            R`آخر احتمال والمكان اللي الصورة بتتعرض فيه فعلًا: الـ alt والمقاس والأولوية هنا.`,
            R`قفلة الـ [[<picture>]]، والمتصفح هيحمّل ملف واحد بس من اللستة.`
          ],
          sol: R`على عرض كبير في Chrome: هتلاقي [[hero-1600.avif]] اتحمّل (الـ [[hero-800.avif]] بيتاخد بس لما الصورة هتتعرض 800 بكسل حقيقي أو أقل، يعني عرض الشاشة × الكثافة)، ومفيش WebP ولا JPEG. في وضع الموبايل بعد refresh: [[hero-mobile.avif]] والصورة بقت طولية. ملف واحد بس بيتحمّل في كل مرة.

الأحجام: غالبًا AVIF أصغر من WebP بشوية لنص، والاتنين أصغر بكتير من JPEG (الأرقام بتختلف حسب الصورة والجودة).

لو لقيت صورة الديسكتوب على الموبايل: الـ sources الخاصة بالموبايل لازم تيجي الأول. ولو مفيش حاجة اتحمّلت: اتأكد إنك كتبت [[srcset]] مش [[src]] على الـ source.`
        },
        {
          cmd: "video و iframe",
          ref: [
            { t: "WHATWG: the iframe element", url: "https://html.spec.whatwg.org/multipage/iframe-embed-object.html#the-iframe-element" },
            { t: "MDN: <iframe>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe" },
            { t: "WHATWG: the video element", url: "https://html.spec.whatwg.org/multipage/media.html#the-video-element" },
            { t: "MDN: <video>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "فيديو بيشتغل لوحده على الموبايل، و YouTube ميتقّلش الصفحة",
          desc: R`[[<video>]] محتاج [[controls]] عشان المستخدم يشغّل ويوقف، و [[poster]] صورة لحد ما يشتغل، و [[preload="metadata"]] عشان ميحمّلش الفيديو كله على الفاضي. والترجمة بـ [[<track kind="captions">]] وملف WebVTT.

فيديو خلفية بيشتغل لوحده لازم [[muted autoplay loop playsinline]]: المتصفحات بتمنع الـ autoplay بصوت، و iPhone من غير [[playsinline]] بيفتحه full screen.

و [[<iframe>]] (YouTube أو خريطة) لازم له [[title]] و [[loading="lazy"]]. وأحسن من كده: facade، يعني صورة الفيديو وزرار تشغيل، والـ iframe يتعمل بس لما المستخدم يدوس.`,
          example: R`<video controls preload="metadata" poster="/video/intro.jpg" width="1280" height="720">
  <source src="/video/intro.webm" type="video/webm">
  <source src="/video/intro.mp4" type="video/mp4">
  <track kind="captions" src="/video/intro.ar.vtt" srclang="ar" label="عربي" default>
</video>
<video autoplay muted loop playsinline poster="/hero.jpg" aria-hidden="true" src="/hero.mp4"></video>
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="شرح المنتج في دقيقتين" width="560" height="315" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
<button type="button" class="yt-facade" data-id="VIDEO_ID" aria-label="شغّل: شرح المنتج في دقيقتين" style="background-image: url(https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg)">▶</button>`,
          try: R`حط iframe يوتيوب عادي في صفحة، وافتح Network واعمل refresh: عدّ الـ requests والحجم. وبعدين بدّله بزرار الـ facade واكتب السكربت اللي لما تدوس عليه يحط الـ iframe مكانه ويشغّله، وقارن الـ Network تاني قبل الضغط.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** فيديو هيرو [[<video autoplay loop src="/hero.mp4">]] مبيشتغلش، ومفيش ولا error. صلّحه، واكتب الـ attributes الناقصة ليه.`, done: R`قبل: [[video.paused]] = [[true]] بعد التحميل. بعد [[muted]] و [[playsinline]] (و [[poster]] و [[aria-hidden="true"]] لأنه زينة): [[paused]] = [[false]]، وكتبت إن Chrome بيمنع autoplay بصوت في سكوت.`, sol: R`~~~live 170 170 fixed.html
<video autoplay muted loop playsinline poster="/poster.jpg" aria-hidden="true" src="/hero.mp4"></video>
~~~

**كل attribute ليه شغله:**

- [[muted]]: الأهم. Chrome و Safari بيمنعوا تشغيل فيديو بصوت من غير ضغطة من المستخدم، بس بيسمحوا بالصامت.
- [[playsinline]]: على iPhone من غيره الفيديو بيفتح fullscreen أو مبيشتغلش في مكانه.
- [[poster]]: الصورة اللي بتبان قبل أول frame، ولو الـ autoplay اتمنع.
- [[aria-hidden="true"]]: فيديو زينة ملوش معنى لقارئ الشاشة.

**ليه مفيش error:** الـ attribute [[autoplay]] مجرد طلب، والمتصفح بيرفضه في سكوت. الـ error مش بيبان غير لو انت ناديت [[video.play()]] بإيدك، وقتها الـ Promise بيرفض بـ [[NotAllowedError]].

**الغلطة الشائعة:** الفيديو بيشتغل عندك وانت بتجرّب لأنك ضغطت في الصفحة قبلها أو بتعمل reload (Chrome بيحسب تفاعلك مع الموقع)، فتفتكر إنه سليم، وعند زائر جديد واقف. جرّب في Incognito.

~~~text الناتج
قبل (autoplay loop بس):
video.paused = true ، currentTime = 0

بعد muted و playsinline:
video.paused = false ، currentTime = 0.88 بعد 900ms

ولو ناديت play() من غير muted ومن غير ضغطة:
NotAllowedError: play() failed because the user didn't interact with the document first.
~~~

(اتقاس في Chrome بـ [[--autoplay-policy=document-user-activation-required]]، وده اللي زائر جديد بيقابله.)` },
            { lvl: 'تطبيق', t: R`**ابني:** فيديو خلفية للهيرو بزرار «إيقاف/تشغيل» عليه [[aria-pressed]]، ولو المستخدم مفعّل [[prefers-reduced-motion: reduce]] الفيديو ميشتغلش لوحده ويبان الـ poster.`, done: R`من DevTools › Rendering مع [[reduce]]: [[video.paused]] = [[true]] والـ poster ظاهر. من غيره بيشتغل، والزرار بيوقّفه ويغيّر [[aria-pressed]]، والزرار بيتوصل بالـ Tab وليه اسم.`, sol: R`~~~live 120 120 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هيرو بفيديو خلفية</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .hero { position: relative; isolation: isolate; display: grid; place-items: center;
          min-height: 60vh; color: #fff; background: #0b1120; overflow: hidden; }
  .hero video { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; }
  .hero h1 { margin: 0; padding: 1rem; text-align: center; text-shadow: 0 1px 4px #000; }
  #toggle { position: absolute; inset-block-end: 1rem; inset-inline-end: 1rem; min-block-size: 2.75rem;
            padding-inline: 1rem; border: 0; border-radius: .5rem; background: #fff; color: #0b1120; font: inherit; }
</style>
</head>
<body>
<section class="hero">
  <video id="bg" muted loop playsinline preload="metadata" poster="poster.jpg" aria-hidden="true" tabindex="-1">
    <source src="hero.mp4" type="video/mp4">
  </video>
  <h1>قهوة مختصة بتتحمّص كل أسبوع</h1>
  <button id="toggle" type="button" aria-pressed="false">إيقاف الفيديو</button>
</section>
<script>
  const video = document.getElementById("bg");
  const btn = document.getElementById("toggle");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(isPaused) {
    btn.setAttribute("aria-pressed", String(isPaused));
    btn.textContent = isPaused ? "تشغيل الفيديو" : "إيقاف الفيديو";
  }
  show(reduce);
  if (!reduce) video.play().catch(() => show(true));

  btn.addEventListener("click", () => {
    if (video.paused) video.play(); else video.pause();
    show(video.paused);
  });
$__lt/script>
</body>
</html>
~~~

ملفات تجريبية لو معندكش فيديو:

~~~bash
ffmpeg -f lavfi -i testsrc2=size=640x360:rate=24 -t 10 -c:v libx264 -pix_fmt yuv420p hero.mp4
ffmpeg -i hero.mp4 -frames:v 1 poster.jpg
~~~

**الفكرة:** مفيش [[autoplay]] في الـ HTML خالص. الـ JavaScript هو اللي بيقرر: بيقرا [[matchMedia("(prefers-reduced-motion: reduce)")]]، ولو مش طالب حركة أقل بينادي [[video.play()]]. كده مع reduce الفيديو عمره ما بيبدأ والـ [[poster]] يفضل ظاهر.

- [[aria-pressed]] بيقول للقارئ «الزرار ده مضغوط ولا لأ». هنا [[true]] = الفيديو واقف، وكلمة الزرار بتتغيّر مع القيمة. دالة [[show()]] هي المكان الوحيد اللي بيغيّر الاتنين، عشان ميتلخبطوش.
- [[.catch(() => show(true))]]: لو المتصفح منع التشغيل (وضع توفير الطاقة مثلًا)، الزرار يقول «تشغيل» مش «إيقاف».
- [[tabindex="-1"]] و [[aria-hidden="true"]] على الفيديو: زينة، والزرار هو أول وقفة في Tab.

**الغلطة الشائعة:** تحط [[autoplay]] في الـ HTML وبعدين توقّف الفيديو بـ JavaScript لو reduce. كده الفيديو بيتحرك لحظة قبل الـ script، واللي طلب حركة أقل شاف حركة.

~~~text الناتج
من غير reduce:
video.paused = false ، aria-pressed = "false" ، الزرار «إيقاف الفيديو»
Tab → الزرار (id=toggle) ، Enter → paused = true ، aria-pressed = "true" ، «تشغيل الفيديو»

مع reduce (Rendering › prefers-reduced-motion):
video.paused = true والـ poster ظاهر ، aria-pressed = "true"
Enter → paused = false (المستخدم طلب بنفسه، فمسموح)
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** اكتب ملف [[intro.ar.vtt]] لـ ٣ جمل (من 0 لـ 2، ومن 2 لـ 5، ومن 5 لـ 8 ثواني)، وبعدين امسح أول سطر [[WEBVTT]] وشوف بيحصل إيه.`, done: R`بالملف السليم [[video.textTracks[0].cues.length]] = 3 والترجمة بتبان. من غير [[WEBVTT]]: [[cues.length]] = 0 و [[track.readyState]] = 3 (ERROR)، يعني الملف كله اترفض في سكوت.`, sol: R`~~~text intro.ar.vtt
WEBVTT

00:00:00.000 --> 00:00:02.000
أهلًا بيك في جولة المتجر.

00:00:02.000 --> 00:00:05.000
هنا بنحمّص القهوة كل صباح.

00:00:05.000 --> 00:00:08.000
وهنا بنغلّفها ونبعتها لك.
~~~

~~~live 170 170 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>ترجمة</title></head>
<body>
<video id="v" src="hero.mp4" controls>
  <track id="t" default kind="subtitles" srclang="ar" label="عربي" src="intro.ar.vtt">
</video>
<script>
  setTimeout(() => {
    console.log(v.textTracks[0].cues?.length, t.readyState);
  }, 800);
$__lt/script>
</body>
</html>
~~~

شغّلها من سيرفر ([[npx serve .]])، لأن المتصفح بيرفض يقرا ملف VTT من [[file://]].

**شكل الملف:** أول سطر لازم [[WEBVTT]] بالظبط، وبعده سطر فاضي، وكل جملة (cue) سطر توقيت [[بداية --> نهاية]] وبعده الكلام، وسطر فاضي بين كل cue والتاني.

**الأرقام بتعني إيه:** [[track.readyState]] فيه ٤ قيم: 0 لسه ماتحمّلش، و 1 بيتحمّل، و 2 جاهز، و 3 خطأ. لما تمسح [[WEBVTT]] المتصفح بيعتبر الملف كله مش VTT ويرفضه.

**الغلطة الشائعة:** تستنى رسالة في الكونسول. مفيش، الترجمة بس مبتظهرش. ولو الملف جاي من دومين تاني، الـ [[<video>]] محتاج [[crossorigin]] والسيرفر محتاج CORS.

~~~text الناتج
الملف السليم:         cues.length = 3 ، readyState = 2 (LOADED)
من غير سطر WEBVTT:    cues.length = 0 ، readyState = 3 (ERROR)
                      مفيش ولا رسالة error في الكونسول بخصوص الترجمة
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** iframe يوتيوب (أو خريطة) responsive بـ [[width: 100%; height: auto; aspect-ratio: 16 / 9]] بدل حيلة [[padding-top: 56.25%]] القديمة.`, done: R`على 360 ارتفاع الـ iframe 202.5 (= 360 × 9 ÷ 16)، وعلى 768 قد 432، ومفيش wrapper ولا [[position: absolute]] في الـ CSS، والـ iframe عليه [[title]].`, sol: R`~~~live 520 290 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فيديو responsive</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .embed { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0; }
</style>
</head>
<body>
<main>
<h1>جولة المحمصة</h1>
<iframe class="embed" src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
        title="جولة داخل المحمصة" loading="lazy" allowfullscreen></iframe>
</main>
</body>
</html>
~~~

بدّل [[VIDEO_ID]] برقم فيديو حقيقي عشان يشتغل.

**ليه الطريقة دي أحسن:** الحيلة القديمة كانت wrapper بـ [[padding-top: 56.25%]] و iframe جواه [[position: absolute]]، لأن الـ iframe مكانش بيعرف يحسب ارتفاعه من عرضه. دلوقتي [[aspect-ratio: 16 / 9]] بيعمل ده مباشرة، و [[height: auto]] بيسيبه يحسب.

- [[display: block]] بيشيل الفراغ الصغير اللي تحت العناصر الـ inline.
- [[border: 0]] بديل الـ [[frameborder]] القديم.
- [[title]] لازم: ده اسم الـ iframe لقارئ الشاشة، و axe بيطلّع [[frame-title]] لو ناقص.
- [[loading="lazy"]]: يوتيوب تقيل، فميتحمّلش غير لما يقرب.

**الغلطة الشائعة:** تكتب [[aspect-ratio]] وتسيب [[height="315"]] في الـ HTML اللي جاي من كود التضمين. نفس مشكلة الصور: الارتفاع المتحدد بيلغي النسبة.

~~~text الناتج
عرض الشاشة   iframe width   iframe height
360          360            202.5    (360 × 9 ÷ 16)
768          768            432
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** فيديو عندك (أو اعمله بـ ffmpeg) ٦٠ ثانية. حطه ٣ مرات بـ [[preload="none"]] و [[metadata]] و [[auto]]، وعدّ الـ bytes في Network قبل ما تدوس play.`, done: R`عندك ٣ أرقام: none قريب من صفر، و metadata أقل بكتير من auto، وكتبت ليه [[metadata]] الاختيار الافتراضي للفيديو اللي في نص الصفحة و [[none]] لفيديوهات كتير في صفحة واحدة.`, sol: R`~~~bash
# فيديو تجربة 60 ثانية بصوت، حوالي 4.3MB
ffmpeg -f lavfi -i testsrc2=size=640x360:rate=24 -f lavfi -i sine=frequency=330 -t 60 -c:v libx264 -pix_fmt yuv420p -b:v 500k -c:a aac -b:a 64k -movflags +faststart v.mp4
~~~

~~~live 170 170 index.html
<!doctype html>
<meta charset="utf-8">
<title>preload</title>
<!-- جرّب واحد في المرة، وخد نسخة باسم مختلف من الملف لكل تجربة عشان الكاش -->
<video preload="none" src="v.mp4" controls></video>
<!-- <video preload="metadata" src="v.mp4" controls></video> -->
<!-- <video preload="auto" src="v.mp4" controls></video> -->
~~~

افتح DevTools › Network، و Disable cache، وشغّلها من سيرفر محلي، ومتدوسش play.

**بيحصل إيه:**

- [[none]]: ولا byte. مفيش حتى مدة الفيديو، فالـ controls بتبان فاضية لحد ما حد يدوس.
- [[metadata]]: المفروض «المدة والمقاس وأول frame بس»، بس المتصفح بياخد قدر من الـ buffer معاها. في التجربة دي 1.2MB.
- [[auto]]: المتصفح بيبدأ يحمّل كمية كبيرة وكأن المستخدم هيتفرج.

**ليه [[metadata]] الافتراضي للفيديو في نص الصفحة:** الزائر بيشوف المدة وأول frame، والصفحة مش بتدفع تمن الفيديو كله. و [[none]] لصفحة فيها فيديوهات كتير، لأن حتى metadata مضروبة في ٢٠ فيديو رقم كبير، وحط [[poster]] عشان متبقاش مربع أسود.

**الغلطة الشائعة:** تفتكر إن الأرقام ثابتة. Chrome بيغيّر كمية الـ buffer حسب النت، و [[-movflags +faststart]] بيفرق كمان (من غيره الـ metadata في آخر الملف فبيطلب طلبات زيادة).

~~~text الناتج
الملف كله: 4,279,184 byte

preload     الـ bytes قبل play     readyState     اللي اتخزّن (ثانية)
none        0                     0              0
metadata    1,245,184             4              17.5
auto        3,145,728             4              44.1

(سيرفر محلي من غير throttling، بعد 3 ثواني من الفتح)
~~~` },
          ],
          deep: {
            why: R`iframe يوتيوب واحد بيحمّل مئات الـ KB من JavaScript قبل ما حد يدوس play، وبيبطّأ الصفحة حتى لو محدش هيتفرج. والفيديو من غير poster بيبان مربع أسود. والفيديو من غير ترجمة مش مفهوم للصم، ولا لأي حد فاتح الموبايل في مواصلات من غير سماعة.`,
            how: R`الـ [[<source>]] جوه video زي picture: المتصفح ياخد أول نوع يعرف يشغّله. [[preload="none"]] مبيحمّلش حاجة، و [[metadata]] بيحمّل المدة وأول frame بس، و [[auto]] ممكن يحمّل كتير.

سياسة الـ autoplay: المتصفح بيسمح بالتشغيل التلقائي لو الفيديو [[muted]] (أو المستخدم اتفاعل مع الموقع قبل كده). و [[playsinline]] لـ iOS Safari. والفيديو اللي بيشتغل لوحده أكتر من 5 ثواني لازم يبقى فيه طريقة توقفه (WCAG)، وتحترم [[prefers-reduced-motion]] (متشغلوش لوحده).

ملف الـ VTT نص عادي: أول سطر [[WEBVTT]]، وبعدين لكل جملة سطر وقت [[00:00.000 --> 00:03.000]] وتحته الكلام. و [[kind="captions"]] (كل الصوت مكتوب) غير [[subtitles]] (ترجمة للغة تانية). ولو الـ VTT على domain تاني، الـ video محتاج [[crossorigin]] والسيرفر يبعت CORS.

الـ facade: زرار بصورة الفيديو من [[i.ytimg.com]]، ولما يتضغط تعمل iframe بـ [[?autoplay=1]] وتحطه مكانه. فيه مكتبة جاهزة اسمها [[lite-youtube-embed]]. و [[youtube-nocookie.com]] بيقلل الـ cookies لحد ما المستخدم يشغّل. وفي الحالتين الـ iframe محتاج [[title]] عشان قارئ الشاشة يعرف هو إيه.`,
            when: R`فيديو بتاعك (شرح، إعلان): [[<video>]] بـ controls و poster و captions. خلفية للهيرو: muted autoplay loop playsinline وقصير وخفيف، ومعاه زرار إيقاف. فيديو يوتيوب في صفحة فيها كذا فيديو أو في الـ landing: facade دايمًا.`,
            mistakes: R`autoplay من غير muted فمبيشتغلش ومفيش أي error. نسيان playsinline فالآيفون يفتحه full screen. فيديو 50MB في الهيرو على موبايل. iframe من غير title. 10 iframes يوتيوب في صفحة واحدة. فيديو خلفية ملوش زرار إيقاف ومبيحترمش reduced motion. وترجمة محروقة في الفيديو نفسه بدل track (مبتتكبرش ومبتتقفلش ومبتتدوّرش).`
          },
          teach: R`## ٣ طرق تحط فيديو في صفحة

فيديو بتاعك بأزرار تحكم، وفيديو خلفية بيشتغل لوحده، وفيديو يوتيوب. عشان نجرّب بجد، عملنا بـ ffmpeg فيديو تجربة 1280 × 720 مدته ٦ ثواني بصيغتين (WebM و MP4)، وصورة poster، وملف ترجمة، وفتحنا المثال في Chrome. وقرينا حالة كل فيديو من JavaScript: [[currentSrc]] (الملف اللي اختاره)، و [[paused]] (واقف؟)، و [[duration]] (المدة بالثواني).

---

## ١. الفيديو العادي

~~~text index.html
<video controls preload="metadata" poster="/video/intro.jpg" width="1280" height="720">
  <source src="/video/intro.webm" type="video/webm">
  <source src="/video/intro.mp4" type="video/mp4">
  <track kind="captions" src="/video/intro.ar.vtt" srclang="ar" label="عربي" default>
</video>
~~~

- [[controls]]: أزرار التشغيل والصوت والوقت بتاعة المتصفح.
- [[poster]]: صورة بتظهر لحد ما المستخدم يشغّل.
- [[preload="metadata"]]: حمّل المعلومات (المدة والمقاس) بس.
- [[width]] و [[height]]: النسبة، عشان يحجز المكان.
- [[<source>]]: زي picture، المتصفح بياخد أول [[type]] يعرف يشغّله. Chrome اختار [[/video/intro.webm]].
- [[<track kind="captions">]]: ملف ترجمة. [[srclang]] لغته، و [[label]] اسمه في القايمة، و [[default]] = مفعّل من الأول.

~~~text الناتج
currentSrc: /video/intro.webm   paused: true   duration: 6.008
textTracks[0]: captions، عربي، ar، mode: showing، 2 cues
~~~

[[showing]] = الترجمة ظاهرة، و 2 cues = الجملتين اللي في الملف.

### ملف الـ VTT

~~~text intro.ar.vtt
WEBVTT

00:00.000 --> 00:03.000
أهلًا، ده فيديو تجربة

00:03.000 --> 00:06.000
وده السطر التاني
~~~

أول سطر لازم [[WEBVTT]]. وكل جملة (اسمها cue) سطر وقت [[من --> لحد]] بالدقايق والثواني، وتحته الكلام، وسطر فاضي بينها.

### [[preload]] بيفرق قد إيه؟

جربنا فيديو WebM مدته 60 ثانية وحجمه حوالي 8 ميجا، وعدّينا الـ bytes اللي السيرفر المحلي بعتها في أول ٤ ثواني من غير ما حد يدوس play:

| preload | اللي اتبعت | المدة معروفة؟ |
|---|---|---|
| [[none]] | ولا byte | لأ (NaN) |
| [[metadata]] | حوالي 1.4 ميجا (أول 7.6 ثانية) | آه، 60 |
| [[auto]] | حوالي 5.5 ميجا (أول 26 ثانية) | آه، 60 |

يعني Chrome مع metadata بيحمّل حتة صغيرة من الأول مش المعلومات بس، بس أقل بكتير من auto.

## ٢. فيديو الخلفية

~~~text index.html
<video autoplay muted loop playsinline poster="/hero.jpg" aria-hidden="true" src="/hero.mp4"></video>
~~~

- [[autoplay]]: يشتغل لوحده. [[muted]]: من غير صوت. [[loop]]: يعيد لما يخلص.
- [[playsinline]]: على iPhone يشتغل مكانه في الصفحة مش full screen.
- [[aria-hidden="true"]]: قارئ الشاشة يتجاهله، لأنه زينة.

قارنّاه بنفس الفيديو بـ [[autoplay]] من غير [[muted]]:

| | paused بعد التحميل |
|---|---|
| [[autoplay muted]] | false (شغال) |
| [[autoplay]] لوحده | true (Chrome منعه) |

ومفيش أي error في الـ Console: الفيديو بيفضل واقف وخلاص.

## ٣. يوتيوب: iframe ضد facade

~~~text index.html
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="شرح المنتج في دقيقتين" width="560" height="315" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
~~~

- [[<iframe>]] صفحة جوه صفحتك. [[title]] اسمها لقارئ الشاشة.
- [[loading="lazy"]]: متتحمّلش غير لما تقرب من الشاشة.
- [[allow]]: الصلاحيات اللي الصفحة اللي جوه تاخدها (تشغيل تلقائي، وفيديو محمي، وصورة جوه صورة).

~~~text index.html
<button type="button" class="yt-facade" data-id="VIDEO_ID" aria-label="شغّل: شرح المنتج في دقيقتين" style="background-image: url(https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg)">▶</button>
~~~

الـ facade زرار عادي خلفيته صورة الفيديو من [[i.ytimg.com]]، و [[data-id]] فيه رقم الفيديو، و [[aria-label]] اسم الزرار.

جربنا الاتنين بفيديو يوتيوب حقيقي، وعدّينا الـ requests في أول ٦ ثواني:

| | requests | الحجم تقريبًا |
|---|---|---|
| iframe عادي (الفيديو في الشاشة) | 15 (من 7 domains) | 1164 KB |
| facade قبل الضغط | 2 (الصفحة والصورة) | 24 KB |

### الـ solCode: إزاي الـ facade بيتحول iframe

- [[document.addEventListener('click', ...)]]: اسمع أي ضغطة في الصفحة.
- [[e.target.closest('.yt-facade')]]: الضغطة كانت على الزرار أو جواه؟ لو لأ [[return]].
- [[document.createElement('iframe')]]: اعمل iframe جديد.
- [[iframe.src = ...]]: الرابط مبني بـ template string: [[btn.dataset.id]] بيقرا [[data-id]]، و [[?autoplay=1]] = اشتغل على طول.
- [[title]] من [[aria-label]]، و [[allow]] و [[allowFullscreen]] والمقاس زي الـ iframe العادي.
- [[btn.replaceWith(iframe)]]: حط الـ iframe مكان الزرار.
- [[iframe.focus()]]: الـ focus كان على الزرار اللي اتشال، فحطه على الـ iframe عشان مستخدم الكيبورد ميتوهش.

بعد ما ضغطنا: الـ iframe اتعمل بالرابط [[...embed/VIDEO_ID?autoplay=1]] والـ title صح، و [[document.activeElement]] (العنصر اللي عليه الـ focus) بقى [[IFRAME]].

## الخلاصة

| الحالة | لازم |
|---|---|
| فيديو بتاعك | [[controls]] و [[poster]] و [[preload="metadata"]] و [[<track>]] |
| فيديو خلفية | [[autoplay muted loop playsinline]] و [[aria-hidden]] |
| يوتيوب | [[title]] و [[loading="lazy"]]، وأحسن facade |

- autoplay من غير muted بيتمنع في سكوت.`,
          lines: [
            "فيديو عادي: أزرار تحكم، ويحمّل المدة بس، وصورة لحد ما يشتغل، ومقاس عشان يحجز المكان.",
            "WebM الأول (أصغر غالبًا).",
            R`MP4 للمتصفحات اللي مبتشغّلش WebM (آخر احتمال قبل ما الفيديو ميشتغلش).`,
            R`الترجمة: ملف VTT بالعربي، و [[default]] مفعّلة من الأول.`,
            R`قفلة الـ [[<video>]] الأول، وبعده فيديو الخلفية.`,
            R`فيديو خلفية: بيشتغل لوحده لأنه [[muted]]، ومش full screen على الآيفون، ومخفي عن قارئ الشاشة لأنه زينة.`,
            R`يوتيوب عادي: [[nocookie]]، و [[title]] للـ accessibility، و [[lazy]] ميتحملش غير لما يقرب.`,
            "الـ facade: زرار بصورة الفيديو، والـ iframe بيتعمل بس لما يتضغط."
          ],
          sol: R`الـ iframe العادي: حوالي 15 request من كذا domain (JavaScript و CSS و fonts من يوتيوب) وحجم حوالي 1.1MB قبل ما تدوس play (ده اللي اتقاس في Chrome على فيديو حقيقي). الـ facade قبل الضغط: request واحد (الصورة، عشرات الـ KB). بعد الضغط: الـ iframe بيتحمّل ويشتغل على طول لأن فيه [[autoplay=1]].

لو الفيديو مشتغلش لوحده بعد الضغط: اتأكد إن [[allow]] فيه [[autoplay]]. ولو الـ focus ضاع بعد ما الزرار اتشال: حط الـ focus على الـ iframe الجديد.`,
          solCode: R`document.addEventListener('click', (e) => {
  const btn = e.target.closest('.yt-facade');
  if (!btn) return;
  const iframe = document.createElement('iframe');
  iframe.src = $__bthttps://www.youtube-nocookie.com/embed/$__{btn.dataset.id}?autoplay=1$__bt;
  iframe.title = btn.getAttribute('aria-label');
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
  iframe.allowFullscreen = true;
  iframe.width = 560;
  iframe.height = 315;
  btn.replaceWith(iframe);
  iframe.focus();
});`
        },
        {
          cmd: "SVG",
          ref: [
            { t: "MDN: <svg>", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg" },
            { t: "MDN: SVG tutorial", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch" },
            { t: "MDN: fill (SVG)", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill" },
            { t: "MDN: param()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/param" },
          ],
          title: "SVG: inline ولا img؟ و currentColor و svgo",
          desc: R`[[<img src="logo.svg">]]: سهل وبيتكاش، بس الـ CSS بتاع صفحتك مش بيوصل جواه، فمتقدرش تغيّر لونه مع الـ hover أو الـ dark mode.

[[<svg>]] inline في الـ HTML: الـ CSS بيوصل لكل جزء فيه، و [[fill="currentColor"]] أو [[stroke="currentColor"]] بيخليه ياخد لون الكلام اللي حواليه ([[color]]). ده اللي lucide-react بيعمله.

وأي SVG طالع من Figma أو Illustrator فيه زبالة (metadata، و groups فاضية، وأرقام بـ 6 decimals). [[svgo]] بينضّفه وغالبًا بيصغّره للنص أو أقل.`,
          example: R`<img src="/logo.svg" alt="متجر النور" width="120" height="32">
<button type="button" class="icon-btn" aria-label="السلة">
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
  </svg>
</button>
<svg role="img" aria-labelledby="chart-t" viewBox="0 0 100 40"><title id="chart-t">المبيعات زادت 20% الشهر ده</title>...</svg>
// styles.css
.icon-btn { color: var(--color-gray-700); }
.icon-btn:hover { color: var(--color-brand); }`,
          try: R`صدّر أيقونة من Figma (أو خد أي SVG) وشغّل [[npx svgo icon.svg -o icon.min.svg]] وقارن الملفين. وبعدين حط نفس الأيقونة مرة كـ [[<img>]] ومرة inline جوه زرار عليه [[color: red]]: أنهي واحدة اتلوّنت؟`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[<svg width="48" height="48"><circle cx="12" cy="12" r="10"/></svg>]] اترسمت صغيرة في ركن الـ 48 بدل ما تملاها. صلّحها بخاصية واحدة.`, done: R`قبل: عرض الدايرة 20px. بعد [[viewBox="0 0 24 24"]]: عرضها 40px، لأن الرسمة بقت متحسوبة على لوحة 24 بتتمطّ على الـ 48.`, sol: R`~~~live 120 120 fixed.html
<svg width="48" height="48" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
~~~

**الفرق:** [[width]] و [[height]] مقاس الـ SVG على الشاشة. و [[viewBox="0 0 24 24"]] مقاس اللوحة اللي الرسمة اترسمت عليها. لما الاتنين يختلفوا، الرسمة بتتكبّر عشان اللوحة تملا الشاشة: 48 ÷ 24 = ضعف.

من غير [[viewBox]]، كل وحدة في الرسمة = 1px، فدايرة نص قطرها 10 قطرها 20px، في ركن صندوق 48.

**الغلطة الشائعة:** تصلّحها بتغيير [[r]] و [[cx]] و [[cy]] لأرقام أكبر. ده بيخلي كل مقاس محتاج رسمة تانية، و [[viewBox]] بيخلي نفس الرسمة تشتغل بأي مقاس.

~~~text الناتج
قبل: عرض الدايرة 20px (في ركن الـ 48)
بعد: عرض الدايرة 40px (ماليّة الـ 48 مع هامش 4 من كل ناحية)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** sprite فيه ٦ أيقونات متخيلة بـ [[<symbol id="i-cart" viewBox="0 0 24 24">]] جوه [[<svg style="display: none">]] في أول الـ body، وكل زرار بيستخدم [[<svg><use href="#i-cart"/></svg>]] و [[stroke="currentColor"]].`, done: R`الستة أزرار بتتلوّن مع [[color]] بتاع الزرار (hover بيغيّرهم كلهم)، وكل زرار ليه [[aria-label]] والـ svg جواه [[aria-hidden="true"]]، وتعريف كل أيقونة موجود مرة واحدة بس في الـ HTML.`, sol: R`~~~live 170 170 icons.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>sprite أيقونات</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }
  .bar { display: flex; flex-wrap: wrap; gap: .5rem; }
  .icon-btn { display: grid; place-items: center; inline-size: 3rem; block-size: 3rem; padding: 0;
              border: 1px solid currentColor; border-radius: .5rem; background: none; color: #334155; cursor: pointer; }
  .icon-btn:hover { color: #0f766e; }
  .icon-btn:focus-visible { outline: 2px solid #0f766e; outline-offset: 2px; }
  .icon-btn svg { inline-size: 1.5rem; block-size: 1.5rem; fill: none; stroke: currentColor;
                  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
</style>
</head>
<body>
<svg style="display: none">
  <symbol id="i-cart" viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 13h11l2-9H6"/></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20S3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12Z"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 17V10a6 6 0 0 1 12 0v7l2 2H4Z"/><path d="M10 21h4"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></symbol>
</svg>

<main>
<h1>أيقونات المتجر</h1>
<div class="bar">
  <button class="icon-btn" type="button" aria-label="السلة"><svg aria-hidden="true"><use href="#i-cart"/></svg></button>
  <button class="icon-btn" type="button" aria-label="المفضلة"><svg aria-hidden="true"><use href="#i-heart"/></svg></button>
  <button class="icon-btn" type="button" aria-label="بحث"><svg aria-hidden="true"><use href="#i-search"/></svg></button>
  <button class="icon-btn" type="button" aria-label="حسابي"><svg aria-hidden="true"><use href="#i-user"/></svg></button>
  <button class="icon-btn" type="button" aria-label="التنبيهات"><svg aria-hidden="true"><use href="#i-bell"/></svg></button>
  <button class="icon-btn" type="button" aria-label="قفل"><svg aria-hidden="true"><use href="#i-close"/></svg></button>
</div>
</main>
</body>
</html>
~~~

**ليه شغال:**

- [[<symbol>]] تعريف مبيترسمش لوحده، ومعاه [[viewBox]] بتاعه. و [[<use href="#i-cart">]] بيرسم نسخة منه في أي مكان، فكل أيقونة متعرّفة مرة واحدة ومستخدمة قد ما تحب.
- [[stroke: currentColor]] معناها «خد لون النص بتاع العنصر». الزرار [[color]] بتاعه يتغيّر في الـ hover، فالأيقونة تتغيّر معاه من غير سطر CSS زيادة.
- [[aria-label]] على الزرار هو الاسم، و [[aria-hidden="true"]] على الـ svg عشان القارئ ميحاولش يقراها.

**ملاحظة مهمة:** [[hidden]] مبيخبيش [[<svg>]]. الـ attribute ده بتاع عناصر HTML، والـ svg عنصر من namespace تاني، فـ Chrome سايبه [[display: inline]] وبياخد مكان 300 × 150 فاضي فوق الصفحة. عشان كده هنا [[style="display: none"]]، و [[<use>]] لسه بيشتغل عادي.

**الغلطة الشائعة:** تحط [[stroke="#333"]] أو [[fill="#333"]] جوه الـ [[<path>]]. اللون المكتوب على العنصر نفسه بيخلي الأيقونة متسمعش لـ currentColor، فتفضل بنفس اللون في الـ hover.

~~~text الناتج
stroke قبل الـ hover: rgb(51, 65, 85) ، وبعده: rgb(15, 118, 110)
symbol: 6 ، use: 6 ، paths برا الـ symbols: 0
الـ sprite حسابه display: none ومش واخد مكان (بـ hidden كان فيه حوالي 150px فاضيين فوق)
Tab الأول: focus على الزرار «السلة»

ariaSnapshot:
- button "السلة"
- button "المفضلة"
- button "بحث"
- button "حسابي"
- button "التنبيهات"
- button "قفل"
axe: صفر مشاكل.
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** حلقة تقدّم SVG: دايرة [[r="40"]] و [[stroke-dasharray]] = محيطها و [[stroke-dashoffset]] محسوب من [[--p]] بـ [[calc()]]، وملفوفة [[rotate(-90deg)]] عشان تبدأ من فوق، والرقم في النص.`, done: R`مع [[--p: 75]] الحلقة مكمّلة ٣ أرباع من فوق مع عقارب الساعة، و [[getComputedStyle]] بيقول dasharray ≈ 251.33 و dashoffset ≈ 62.83. ولما تغيّر [[--p]] من DevTools الحلقة بتتغيّر من غير JavaScript.`, sol: R`~~~live 290 290 ring.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>حلقة تقدّم</title>
<style>
  body { margin: 2rem; font-family: system-ui, sans-serif; }
  .ring { --p: 75; --c: calc(2 * pi * 40); position: relative; inline-size: 10rem; block-size: 10rem; }
  .ring svg { display: block; inline-size: 100%; block-size: 100%; rotate: -90deg; }
  .ring circle { fill: none; stroke-width: 10; }
  .track { stroke: #e2e8f0; }
  .bar { stroke: #0f766e; stroke-linecap: round;
         stroke-dasharray: var(--c);
         stroke-dashoffset: calc(var(--c) * (100 - var(--p)) / 100);
         transition: stroke-dashoffset .3s; }
  .num { position: absolute; inset: 0; display: grid; place-items: center; font-size: 1.75rem; font-weight: 700; }
</style>
</head>
<body>
<main>
<h1>تقدّم الدورة</h1>
<div class="ring" role="img" aria-label="التقدم 75 في المية">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle class="track" cx="50" cy="50" r="40"/>
    <circle class="bar" cx="50" cy="50" r="40"/>
  </svg>
  <span class="num" aria-hidden="true">75%</span>
</div>
</main>
</body>
</html>
~~~

غيّر [[--p]] من DevTools على [[.ring]] وشوف الحلقة بتتحرك.

**الحساب:** محيط الدايرة [[2 × π × 40]] ≈ 251.33.

- [[stroke-dasharray: var(--c)]] بيقول «الخط قطعة طولها المحيط كله، وبعدها فراغ قد المحيط».
- [[stroke-dashoffset]] بيزحلق القطعة. لو الـ offset = المحيط، القطعة كلها برا والحلقة فاضية. لو صفر، الحلقة مليانة.
- فالـ offset المطلوب هو الجزء الفاضي: [[c × (100 - p) / 100]]. مع 75: ربع المحيط، 62.83.
- [[rotate: -90deg]]: الدايرة في SVG بتبدأ من الساعة ٣، فبنلفّها عشان تبدأ من فوق.
- [[calc(2 * pi * 40)]]: الثابت [[pi]] جوه [[calc()]] بيغنيك عن كتابة الرقم.

الرقم في النص [[aria-hidden]]، والمعنى كله في [[role="img"]] و [[aria-label]] على الأب، عشان القارئ يقول جملة واحدة.

**الغلطة الشائعة:** تعكس الحساب وتكتب [[c × p / 100]]، فمع 75 يطلع ربع الحلقة بس مليان. الـ offset هو اللي **مش** مرسوم.

~~~text الناتج
--p: 75
stroke-dasharray  = calc(251.327px)
stroke-dashoffset = calc(62.8319px)
الحلقة ٣ أرباع مبتدية من فوق مع عقارب الساعة

--p: 30 من DevTools
stroke-dashoffset = calc(175.929px)   (من غير JavaScript)
axe: صفر مشاكل.
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** خط تحت كلمة في عنوان كأنه مرسوم بالقلم: [[<path pathLength="1">]] و [[stroke-dasharray: 1]] و [[stroke-dashoffset]] من 1 لـ 0 بـ animation، ومعاه [[prefers-reduced-motion]].`, done: R`الخط بيترسم من البداية للنهاية مرة واحدة لما الصفحة تفتح، ومع [[reduce]] في Rendering بيبان مرسوم على طول من غير حركة، وفي rtl بيترسم من اليمين (اعكس الـ path أو استخدم [[scale: -1 1]]).`, sol: R`~~~live 120 170 underline.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>خط بالقلم</title>
<style>
  body { margin: 2rem; font-family: system-ui, sans-serif; }
  h1 { font-size: 2.5rem; }
  .mark { position: relative; display: inline-block; }
  .mark svg { position: absolute; inset-inline: 0; inset-block-end: -.5em; inline-size: 100%; block-size: .5em;
              fill: none; stroke: #e11d48; stroke-width: 4; stroke-linecap: round; overflow: visible; }
  /* الـ path بيبدأ من شمال، فنقلبه في rtl عشان الرسم يبدأ من اليمين */
  :dir(rtl) .mark svg { scale: -1 1; }
  .mark path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw .9s ease-out .2s forwards; }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .mark path { animation: none; stroke-dashoffset: 0; }
  }
</style>
</head>
<body>
<h1>أحسن <span class="mark">قهوة<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 7 C 25 2, 60 2, 98 6"/></svg></span> في البلد</h1>
</body>
</html>
~~~

**ليه شغال:**

- [[pathLength="1"]] بيقول للمتصفح «اعتبر طول المسار 1»، مهما كان طوله الحقيقي. كده مش محتاج تحسب الطول.
- [[stroke-dasharray: 1]]: قطعة طولها المسار كله.
- [[stroke-dashoffset: 1]]: القطعة مزحلقة برا، فمفيش حاجة باينة. والـ animation بينزّلها لـ 0، فالخط بيترسم من أوله لآخره.
- [[forwards]] بيخلي الخط يفضل مرسوم بعد ما الحركة تخلص.
- [[preserveAspectRatio="none"]] عشان الرسمة تتمط على عرض الكلمة، أي كلمة.

**الـ rtl:** المسار مرسوم من الشمال لليمين، فالقلم في العربي هيمشي عكس اتجاه القراية. [[:dir(rtl) .mark svg { scale: -1 1; }]] بيعمل مراية للـ svg كله، فالرسم يبدأ من اليمين.

**reduce:** مش كفاية نلغي الحركة. لو لغيتها بس، الـ [[stroke-dashoffset: 1]] يفضل والخط مبيبانش خالص. لازم نرجّعها 0.

**الغلطة الشائعة:** تنسى [[pathLength]] وتكتب [[stroke-dasharray: 1]]، فيطلع خط منقّط بنقط طولها بكسل، مش خط بيترسم.

~~~text الناتج
stroke-dashoffset عند الفتح: 1px (الخط مش باين)
stroke-dashoffset بعد 1.4 ثانية: 0px (مرسوم تحت كلمة «قهوة»)
scale على الـ svg في rtl: -1 1
عرض الـ svg = عرض الكلمة بالظبط: 80.16px

مع reduce:
stroke-dashoffset = 0px ، document.getAnimations().length = 0 (مرسوم من غير حركة)
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[npx svgo --help]] لاقي الـ flag اللي بيشغّل التنضيف كذا لفة لحد ما الملف ميصغرش تاني، والـ flag اللي بيشتغل على فولدر كامل. وجرّبهم على ٥ أيقونات.`, done: R`لقيت [[--multipass]] و [[-f]] (أو [[--folder]])، وعندك جدول بحجم كل أيقونة قبل وبعد، ولسه كل أيقونة فيها [[viewBox]].`, sol: R`~~~bash
npx svgo --help
# الفولدر كله، والنتيجة في فولدر تاني، بكذا لفة
npx svgo -f icons-in -o icons-out --multipass
~~~

**الإجابة:** [[--multipass]] («Pass over SVGs multiple times to ensure all optimizations are applied») و [[-f]] أو [[--folder]] («Input folder, optimize and rewrite all *.svg files»). ومن غير [[-o]] بيكتب فوق الملفات الأصلية، فاديله فولدر تاني أو اعمل commit الأول.

**ليه كذا لفة:** تنضيف بيفتح الباب لتنضيف تاني. مثلًا مسح [[<g>]] فاضي بيخلّي attribute يتنقل للعنصر، فتطلع فرصة تقصير ماكانتش موجودة.

**الغلطة الشائعة:** تستخدم إعداد قديم بيمسح [[viewBox]]، فالأيقونة تبطل تتكبّر. في svgo 4 [[removeViewBox]] مش في الـ preset الافتراضي، وبرضه اتأكد بـ grep بعد التنضيف.

~~~bash
grep -L viewBox icons-out/*.svg    # المفروض ميطبعش حاجة
~~~

~~~text الناتج
الملف        قبل    لفة واحدة    --multipass    viewBox
bell.svg     891    260          258            موجود
cart.svg     957    396          396            موجود
heart.svg    860    276          276            موجود
search.svg   811    309          309            موجود
user.svg     871    321          321            موجود

(بالـ byte، svgo 4.1.0، أيقونات فيها metadata من برنامج رسم.)
الفرق بين لفة ولفات صغير هنا، بس في bell.svg طلعت 2 byte زيادة.
~~~` },
            { lvl: 'تطبيق', t: R`**حالة:** نفس الـ SVG فيه [[<text>]] مكتوب فيه [[Done!]]. في صفحة إنجليزي مظبوط، وفي صفحة عربي بيطلع [[!Done]] وفي الناحية التانية من النقطة. قيس مكان الكلمة بـ [[getBBox()]]، وصلّحها، وقول ليه [[text-anchor="middle"]] لوحدها مش كفاية.`, done: R`الكلمة [[Done!]] بالترتيب الصح في الصفحة العربي، وعندك مكانها قبل وبعد.`, sol: R`~~~live 150 نفس الكلمة ٤ مرات، والخط الأحمر عند x=80
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>كلام جوه SVG</title>
<style>
  body { font: 16px system-ui; margin: .5rem; }
  svg { background: #f1f5f9; }
  line { stroke: #dc2626; }
  .ltr { direction: ltr; }
</style>
</head>
<body>
<svg width="160" height="40"><line x1="80" x2="80" y2="40"/><text id="a" x="80" y="25">Done!</text></svg>
<svg width="160" height="40" class="ltr"><line x1="80" x2="80" y2="40"/><text id="b" x="80" y="25">Done!</text></svg>
<svg width="160" height="40"><line x1="80" x2="80" y2="40"/><text id="c" x="80" y="25" text-anchor="middle">Done!</text></svg>
<svg width="160" height="40" class="ltr"><line x1="80" x2="80" y2="40"/><text id="d" x="80" y="25" text-anchor="middle">Done!</text></svg>
</body>
</html>
~~~

~~~text getBBox() بتاع كل كلمة (Chrome 159)
                            من x     لحد x    شكلها
من غير حاجة                 37.4     80.0     !Done
direction: ltr              80.0     122.6    Done!
middle بس                   58.7     101.3    !Done
middle + direction: ltr     58.7     101.3    Done!
~~~

**السبب:** [[direction]] خاصية بتتورّث، والـ SVG الـ inline جزء من الصفحة، فورث [[rtl]] من [[<html dir="rtl">]]. وده بيعمل حاجتين مع بعض:

1. علامة [[!]] ملهاش اتجاه، فبتاخد اتجاه السطر وتروح آخر سطر عربي، يعني شمال.
2. [[text-anchor]] قيمتها [[start]]، وفي [[rtl]] البداية هي اليمين. فالكلمة بتخلص عند x=80 بدل ما تبدأ منها.

[[text-anchor="middle"]] بتصلّح المكان بس، لأن النص مالوش اتجاه. ترتيب العلامة لسه غلط.

**التصليح:** [[svg { direction: ltr; }]] على الرسمة اللي كلامها إنجليزي. ولو جواها كلام عربي في رسمة تانية، سيبها. وصورة بـ [[<img src="x.svg">]] مش بتورث من الصفحة أصلًا، فالمشكلة دي مش بتحصل فيها.

**الغلطة الشائعة:** تصلّحها بإنك تكتب [[!Done]] في الكود. هتتظبط في العربي وتتقلب في الصفحة الإنجليزي، واللي بينسخ الكلمة هينسخها غلط.` }
          ],
          deep: {
            why: R`الأيقونات في كل حتة: أزرار، ومنيو، وحالات. لو كل لون محتاج ملف SVG منفصل، هيبقى عندك 4 نسخ من كل أيقونة (عادي، و hover، و dark، و disabled). مع currentColor أيقونة واحدة بتاخد لون أي مكان تتحط فيه.`,
            how: R`الـ [[<img>]] بيعامل الـ SVG كصورة منفصلة: document لوحده، والـ CSS و JavaScript بتوع الصفحة مش بيوصلوله، والمتصفح بيكاشه زي أي صورة. الـ inline جزء من الـ DOM: [[:hover]] و CSS variables و [[currentColor]] كلهم بيشتغلوا، بس بيتقل حجم الـ HTML ومبيتكاش لوحده.

[[currentColor]] معناها «قيمة [[color]] في العنصر ده»، وبتتورث من الأب. فلو الـ path عليه [[fill="currentColor"]] والزرار [[color: red]]، الأيقونة حمرا.

الـ accessibility: أيقونة جوه زرار أو جنب كلام يبقى [[aria-hidden="true"]] والاسم على الزرار. SVG بيعني حاجة لوحده (رسم بياني، لوجو inline) ياخد [[role="img"]] واسم من [[<title>]] أو [[aria-label]].

svgo (نسخة 4) بيشيل الـ XML declaration والتعليقات والـ metadata والـ groups الفاضية ويقصّر الأرقام، وبيسيب [[viewBox]] و [[<title>]] افتراضيًا. والـ [[fill="#000"]] بيشيله لأن الأسود هو الافتراضي، وساعتها الأيقونة inline بتبقى سودا مش currentColor، فحط [[fill="currentColor"]] على الـ [[<svg>]] نفسه، أو اعمل [[svgo.config.mjs]] فيه plugin [[convertColors]] بـ [[currentColor: true]].

وفي React: الأيقونات من مكتبة (lucide-react) أو ملفات بتتحول لـ components بـ SVGR. واللوجو الكبير أو الرسومات التوضيحية [[<img>]] أحسن عشان الكاش.`,
            when: R`أيقونات بتتلوّن أو بتتحرك: inline أو مكتبة أيقونات. لوجو ثابت، ورسومات كبيرة، وصور مقالات: [[<img>]]. وأي SVG جاي من برنامج تصميم: svgo قبل ما يدخل المشروع.`,
            mistakes: R`SVG من غير [[viewBox]] فمبيتكبرش ولا بيصغر صح. لون ثابت [[fill="#333"]] جوه الأيقونة فمبتتلونش. [[<img src="icon.svg">]] وتستغرب ليه [[color]] مش شغال. SVG inline تقيل (خريطة، رسمة 200KB) بيتكرر في كل صفحة. أيقونة لوحدها في زرار من غير اسم. و SVG جاي من مستخدمين بيتحط inline: ممكن يكون فيه [[<script>]] (XSS)، فنضّفه أو اعرضه كـ img.`
          },
          teach: R`## SVG صورة مكتوبة كـ كود

SVG (Scalable Vector Graphics) ملف نصي فيه أشكال: دواير وخطوط ومسارات بأرقام. عشان كده بيتكبر لأي مقاس من غير ما يبوظ. وتقدر تحطه بطريقتين: كصورة بـ [[<img>]]، أو تلزق الكود نفسه في الـ HTML (inline). جربنا الاتنين في Chrome على زرار لونه أحمر، وقرينا لون الخط من [[getComputedStyle]] ومن صورة الشاشة نفسها.

---

## ١. اللوجو كـ img

~~~text index.html
<img src="/logo.svg" alt="متجر النور" width="120" height="32">
~~~

ملف منفصل، المتصفح بيكاشه، و [[alt]] اسمه. بس هو document مقفول: الـ CSS بتاع الصفحة مش بيدخل جواه.

## ٢. الأيقونة inline جوه زرار

~~~text index.html
<button type="button" class="icon-btn" aria-label="السلة">
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
  </svg>
</button>
~~~

- [[aria-label="السلة"]]: اسم الزرار لقارئ الشاشة، لأن مفيش كلام جواه.
- [[viewBox="0 0 24 24"]]: الرسمة مرسومة على لوحة 24 × 24. أي أرقام جوه بتتحسب على اللوحة دي، و [[width]] و [[height]] المقاس على الشاشة. لو كبّرتهم لـ 48 الرسمة تكبر معاهم.
- [[fill="none"]]: الأشكال من جوه فاضية. [[stroke="currentColor"]]: الخط حواليها بلون [[color]] بتاع الأب. [[stroke-width="2"]]: سُمك الخط.
- [[aria-hidden="true"]]: قارئ الشاشة يتجاهل الرسمة، والاسم على الزرار.
- [[<circle cx="9" cy="20" r="1" />]]: دايرة مركزها (9، 20) ونص قطرها 1. دول عجلتين السلة.
- [[<path d="...">]]: [[d]] أوامر رسم: [[M1 1]] = روح للنقطة (1، 1)، و [[h4]] = خط أفقي 4، و [[l2.7 13.4]] = خط للنقطة دي بالنسبة للحالية، و [[a]] = قوس (الركن المدوّر)، و [[L]] = خط لنقطة، و [[H6]] = خط أفقي لحد x = 6.

## ٣. اللون من CSS

~~~text style.css
.icon-btn { color: var(--color-gray-700); }
.icon-btn:hover { color: var(--color-brand); }
~~~

(الـ [[// styles.css]] في المثال مجرد عنوان بيقول الحتة دي في ملف CSS.)

~~~text الناتج: stroke بتاع الـ path
عادي:          oklch(0.373 0.034 259.733)   (رمادي غامق)
وقت الـ hover:  rgb(255, 0, 0)               (لون البراند في التجربة)
~~~

الأيقونة ملهاش ولا قاعدة CSS، بس [[currentColor]] بيقرا [[color]] من الزرار.

## ٤. SVG بيعني حاجة لوحده

~~~text index.html
<svg role="img" aria-labelledby="chart-t" viewBox="0 0 100 40"><title id="chart-t">المبيعات زادت 20% الشهر ده</title>...</svg>
~~~

[[role="img"]] = عامله كصورة، و [[aria-labelledby="chart-t"]] = اسمك هو الكلام اللي في العنصر اللي id بتاعه [[chart-t]]، يعني الـ [[<title>]]. قرينا شجرة الـ accessibility من Chrome، والرسمة ظهرت كده:

~~~text الناتج
image: المبيعات زادت 20% الشهر ده
~~~

---

## التجربة الأولى: svgo على ملف من برنامج تصميم

عملنا أيقونة السلة بالشكل اللي Illustrator بيصدّره (فيها [[<?xml>]] وتعليق البرنامج و [[<metadata>]] و [[<g>]] جوه [[<g>]] و [[fill="#000000"]] وأرقام زي [[9.000000]])، وشغلنا:

~~~powershell
npx svgo icon.svg -o icon.min.svg
~~~

[[npx]] بيشغّل أداة من npm من غير ما تسطّبها global، و [[-o]] = output: اسم الملف الجديد.

~~~text الناتج
icon.svg:
Done in 11 ms!
0.915 KiB - 67% = 0.302 KiB
~~~

~~~text icon.min.svg
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="24" height="24" viewBox="0 0 24 24"><title>السلة</title><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path fill="none" stroke="#000" stroke-width="2" d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
~~~

- من 937 byte لـ 309: الـ xml والتعليق والـ metadata والـ g اتشالوا، و [[9.000000]] بقت [[9]]، والـ path اتكتب أقصر.
- [[viewBox]] و [[<title>]] لسه موجودين.
- [[fill="#000000"]] على الدواير اتشال (الأسود هو الافتراضي)، و [[stroke="#000"]] على الـ path فضل.

## التجربة التانية: مين بيتلوّن؟

حطينا ٣ زراير عليهم [[color: red]]، وقرينا الألوان:

| جوه الزرار | النتيجة المتقاسة |
|---|---|
| الأيقونة inline بـ [[currentColor]] | stroke = rgb(255, 0, 0)، والبكسلات على الشاشة حمرا |
| [[<img src="icon.min.svg">]] | البكسلات سودا (0، 0، 0) |
| icon.min.svg ملزوق inline | stroke = rgb(0, 0, 0) و fill الدواير rgb(0, 0, 0) |

الـ img مقفول على الـ CSS. والملف المنضّف حتى لو inline فضل أسود، لأن الألوان مكتوبة جواه ([[stroke="#000"]]) أو مش موجودة خالص (افتراضي أسود). عشان كده الـ solCode بيستخدم plugin [[convertColors]] بـ [[currentColor: true]] يحوّل أي لون ثابت لـ [[currentColor]]. جربناه على نفس الملف: الـ path طلع [[stroke="currentColor"]]، بس الدواير طلعت من غير [[fill]] خالص (الـ [[#000000]] اتشال قبل ما يتحوّل)، يعني هتفضل سودا. فضيف [[fill="currentColor"]] على الـ [[<svg>]] نفسه، والدواير هتورثه.

## الخلاصة

| | [[<img>]] | inline |
|---|---|---|
| الكاش | آه | لأ (جزء من الـ HTML) |
| CSS و [[currentColor]] | مش بيوصلوا | بيشتغلوا |
| مناسب لـ | لوجو، رسومات كبيرة | أيقونات بتتلوّن |

- أيقونة جوه زرار: [[aria-hidden="true"]] عليها والاسم على الزرار. SVG بيعني حاجة: [[role="img"]] واسم.
- أي SVG من برنامج تصميم: svgo الأول، وبعدين [[currentColor]] بدل الألوان الثابتة.

## مش مدعوم لسه: [[param()]] لتلوين SVG جوه [[<img>]]

> ميزة جديدة لسه مش في كل المتصفحات. يعني إيه «مش Baseline» و «ورا flag»، وإزاي تتأكد بنفسك قبل ما تستخدم أي ميزة: درس «Baseline و @supports».

هتشوفها في MDN، فلازم تعرف هي إيه وليه متستخدمهاش دلوقتي.

**الفكرة:** حل لنفس المشكلة اللي فوق (الـ img مقفول على الـ CSS). الملف نفسه بيكتب [[stroke="env(--color1, black)"]] بدل لون ثابت، يعني «اللون ده متغيّر اسمه [[--color1]]، ولو محدش بعته يبقى أسود». والصفحة بتبعت قيمته من برّه بـ [[param()]]، بـ ٣ طرق:

~~~css
/* ١. خاصية على العنصر */
.icon { link-parameters: param(--color1, red); }
/* ٢. جوه url() */
.box { background-image: url("icon.svg" param(--color1, red)); }
~~~

والتالتة في الـ HTML: [[<img src="icon.svg#param(--color1, red)">]].

**الحالة:** تجريبية (مسودة CSS Linked Parameters). مفيش متصفح بيطبّقها. قسناها في Chrome 157:

~~~text الناتج (Chrome 157، الكونسول)
CSS.supports("link-parameters", "param(--c, red)")                  false
CSS.supports("background-image", 'url("a.svg" param(--c, red))')     false
~~~

**يعني إيه بالنسبالك:** متكتبهاش في مشروع. لو عايز أيقونة بتتلوّن النهارده: inline بـ [[currentColor]] (الجدول اللي فوق)، أو [[mask-image]] بلون الخلفية (درس «mask»). وراجع جدول التوافق في MDN كل فترة: لما يبقى أخضر في Chrome و Firefox و Safari، تقدر تستخدمها.`,
          lines: [
            R`لوجو ثابت: [[<img>]] بيتكاش، ومقاس، و alt.`,
            R`زرار أيقونة: الاسم «السلة» على الزرار نفسه لأن مفيش كلام جواه.`,
            R`الأيقونة inline: الخطوط بلون الكلام ([[currentColor]])، ومخفية عن قارئ الشاشة لأن الزرار ليه اسم.`,
            R`عجلتين السلة: دايرتين نص قطرهم 1 عند (9، 20) و (18، 20) على لوحة الـ 24.`,
            R`جسم السلة: مسار [[d]] بأوامر رسم (روح، وخط، وقوس)، وده اللي بيتلوّن بالـ stroke.`,
            R`قفلة الـ [[<svg>]]: الرسمة كلها جوه الزرار.`,
            R`قفلة الزرار، وبعده SVG بيعني حاجة لوحده.`,
            R`SVG بيعني حاجة لوحده: [[role="img"]] واسمه من الـ [[<title>]].`,
            "لون الأيقونة هو لون الزرار.",
            "في الـ hover الزرار بيتلوّن، والأيقونة معاه من غير أي CSS ليها."
          ],
          sol: R`على أيقونة تجربة، svgo طبع حاجة زي [[Done in 14 ms! 0.449 KiB - 65.4% = 0.155 KiB]]. الملف الجديد سطر واحد: من غير [[<?xml>]] ولا التعليق بتاع البرنامج ولا [[<metadata>]] ولا الـ [[<g>]]، والأرقام اتقصّرت ([[7.000]] بقت [[7]])، والـ [[viewBox]] و [[<title>]] لسه موجودين.

الـ inline جوه الزرار الأحمر اتلوّن أحمر (لو فيه [[currentColor]])، والـ img فضل بلونه الأصلي، لأن الـ CSS مش بيدخل جوه الـ img.

لو الـ inline فضل أسود: الأيقونة فيها [[fill]] بلون ثابت أو svgo شال [[fill="#000"]] فبقت على الافتراضي (أسود). حط [[fill="currentColor"]] على الـ [[<svg>]].`,
          solCode: R`// svgo.config.mjs: أي لون ثابت في الأيقونة يبقى currentColor
export default {
  plugins: ['preset-default', { name: 'convertColors', params: { currentColor: true } }],
};`
        }
      ]
    }
]);
