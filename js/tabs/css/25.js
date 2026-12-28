// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "اختبار الـ accessibility",
      pre: [
        { to: "css/aria", why: R`اللي الأدوات بتفحصه` },
        { to: "css/contrast ratio", why: R`أشهر حاجة axe بيمسكها` },
      ],
      l: 3,
      n: "WCAG 2.2 AA هو المعيار، والأدوات الأوتوماتيك بتمسك جزء، والباقي بالكيبورد وقارئ الشاشة",
      projects: [
        { lvl: "صغير",
          dir: "axe-scan",
          t: R`سكربت فحص صفحة بـ axe`,
          site: 1,
          pic: "axe-scan",
          what: R`سكربت Node بـ [[playwright-core]] و [[@axe-core/playwright]] بياخد URL من الـ arguments، ويفتح الصفحة، ويطبع جدول: الـ rule و الـ impact وعدد العناصر وأول selector، ويخرج بكود ١ لو فيه أي violation. وعندك صفحة تجرّب عليها: «مسار»، نشرة مشي (متخيلة)، في نسختين: [[bad.html]] فيها غلطتين، و [[good.html]] سليمة. من درس axe و Lighthouse.`,
          tree: R`axe-scan/ | فولدر الأداة
  scan.mjs | السكربت. انت اللي بتكتبه
  package.json | المكتبتين اللي السكربت محتاجهم. بيعمله npm | عشان أي حد ياخد الفولدر يشغّل npm install ويلاقي نفس النسخ
  pages/ | صفحتين للتجربة. جاهزين | أداة بتلاقي مشاكل لازم تتجرّب على صفحة فيها مشاكل، وعلى واحدة سليمة كمان
    bad.html | صورة من غير alt، وخانة من غير label
    good.html | نفس الصفحة سليمة
    css/ | الشكل
      page.css | شكل النسختين
    images/ | الرسومات
      map.svg | الخريطة
      lake.svg | ارتفاعات لفّة البحيرة
      fort.svg | ارتفاعات طلعة القلعة
      valley.svg | ارتفاعات وادي الصخر
      logo.svg | اللوجو`,
          ready: R`الصفحتين اللي هتجرّب عليهم. متصلّحش [[bad.html]]: الأداة محتاجة حاجة بايظة. دي الملفات لو عايز تقراها:

~~~html pages/bad.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نشرة «مسار» (قبل التصليح)</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<header class="top">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> مسار</a>
  <p>العدد الجاي: الخميس ٦ الصبح</p>
</header>
<main>
  <div class="hero">
    <img class="map" src="images/map.svg" width="1200" height="520">
    <div class="sheet">
      <h1>اشترك في نشرة «مسار»</h1>
      <p>كل خميس مشوار مشي جديد: الخريطة، والمسافة، وفين الشاي.</p>
      <form>
        <p>اسمك</p>
        <input type="text">
        <input type="email" placeholder="الإيميل">
        <button>اشترك</button>
      </form>
    </div>
  </div>
  <section class="issues">
    <h2>آخر تلات مشاوير</h2>
    <ul>
      <li><img src="images/lake.svg" alt="الطريق شبه مستوي" width="320" height="90"><h3>لفّة البحيرة</h3><p>٦ كم، ساعة ونص، سهل</p></li>
      <li><img src="images/fort.svg" alt="طلعة واحدة قرب الآخر" width="320" height="90"><h3>طلعة القلعة القديمة</h3><p>٤ كم، ساعتين، متوسط</p></li>
      <li><img src="images/valley.svg" alt="طلعتين ونزلتين" width="320" height="90"><h3>وادي الصخر الأبيض</h3><p>١١ كم، ٤ ساعات، صعب</p></li>
    </ul>
  </section>
</main>
</body>
</html>
~~~

~~~html pages/good.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نشرة «مسار»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<header class="top">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> مسار</a>
  <p>العدد الجاي: الخميس ٦ الصبح</p>
</header>
<main>
  <div class="hero">
    <img class="map" src="images/map.svg" width="1200" height="520" alt="خريطة فيها ٣ محطات على خط واحد">
    <div class="sheet">
      <h1>اشترك في نشرة «مسار»</h1>
      <p>كل خميس مشوار مشي جديد: الخريطة، والمسافة، وفين الشاي.</p>
      <form>
        <label for="name">اسمك</label>
        <input id="name" type="text" autocomplete="name">
        <label for="email">الإيميل</label>
        <input id="email" type="email" autocomplete="email">
        <button>اشترك</button>
      </form>
    </div>
  </div>
  <section class="issues">
    <h2>آخر تلات مشاوير</h2>
    <ul>
      <li><img src="images/lake.svg" alt="الطريق شبه مستوي" width="320" height="90"><h3>لفّة البحيرة</h3><p>٦ كم، ساعة ونص، سهل</p></li>
      <li><img src="images/fort.svg" alt="طلعة واحدة قرب الآخر" width="320" height="90"><h3>طلعة القلعة القديمة</h3><p>٤ كم، ساعتين، متوسط</p></li>
      <li><img src="images/valley.svg" alt="طلعتين ونزلتين" width="320" height="90"><h3>وادي الصخر الأبيض</h3><p>١١ كم، ٤ ساعات، صعب</p></li>
    </ul>
  </section>
</main>
</body>
</html>
~~~

~~~css pages/css/page.css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1.0625rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; color: #23331f; background: #eef1de; }
h1, h2, h3, p, ul { margin: 0; }
h1, h2 { line-height: 1.2; }
img { display: block; max-width: 100%; }
:focus-visible { outline: 3px solid #c2410c; outline-offset: 2px; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.25rem 1rem; padding: 0.75rem max(1.25rem, (100% - 70rem) / 2); background: #23331f; color: #eef1de; }
.logo { display: flex; align-items: center; gap: 0.625rem; color: inherit; font-weight: 800; font-size: 1.25rem; text-decoration: none; }

/* the map fills the first screen, and the form is a sheet of paper lying on it */
.map { inline-size: 100%; block-size: 15rem; object-fit: cover; object-position: 88% 50%; }
.sheet { position: relative; margin: -2.5rem 1.25rem 0; padding: 1.75rem; background: #fff; border-block-start: 10px solid #c2410c; rotate: -1.2deg; }
@media (min-width: 52rem) {
  .hero { display: grid; }
  .hero > * { grid-area: 1 / 1; }
  .map { block-size: 100%; min-block-size: 33rem; }
  .sheet { place-self: center end; inline-size: 25rem; margin: 1.5rem max(1.25rem, (100% - 70rem) / 2); }
}
.sheet h1 { font-size: clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem); font-weight: 800; }
.sheet > p { margin-block: 0.5rem 1.25rem; }
form { display: grid; }
label, form p { font-weight: 700; }
input { margin-block: 0.25rem 0.875rem; padding: 0.625rem 0.75rem; border: 2px solid #6b7a5e; border-radius: 0; font: inherit; }
button { padding: 0.75rem; border: 0; background: #23331f; color: #fff; font: inherit; font-weight: 700; }

.issues { max-width: 72.5rem; margin: 0 auto; padding: 3rem 1.25rem 4rem; }
.issues h2 { font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2rem); }
.issues ul { display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); margin-block-start: 1.25rem; padding: 0; list-style: none; }
.issues img { inline-size: 100%; border-block-end: 3px solid #23331f; }
.issues h3 { margin-block-start: 0.75rem; font-size: 1.25rem; }
~~~

~~~svg pages/images/map.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice">
<path fill="#eef1de" d="M0 0h1200v520H0z"/>
<path fill="#e3ead0" d="M1224 89Q1202 120 1189 130Q1176 140 1164 146Q1152 152 1128 160Q1104 167 1096 180Q1087 192 1096 206Q1104 220 1116 242Q1127 264 1129 276Q1131 288 1130 302Q1128 316 1122 338Q1115 360 1109 372Q1103 384 1092 405Q1080 425 1069 441Q1057 456 1047 468Q1036 480 1022 492Q1008 503 996 510Q984 516 960 520Q936 523 912 521Q888 518 864 513Q840 508 828 505Q816 502 792 497Q768 492 744 487Q720 481 708 478Q696 475 672 470Q648 464 635 460Q621 456 599 444Q577 432 571 420Q565 408 566 384Q567 360 572 342Q576 324 581 306Q585 288 581 268Q576 247 552 253Q528 259 516 264Q504 269 480 279Q456 288 444 292Q432 296 408 302Q384 307 371 310Q358 312 335 316Q312 320 288 324Q264 327 242 332Q219 336 206 348Q193 360 201 384Q209 408 215 420Q220 432 226 456Q232 480 226 504Q220 528 211 540L201 552M1023 -24Q995 0 988 12Q981 24 979 48Q977 72 981 85Q984 98 984 112Q984 126 960 131Q936 136 912 137Q888 137 864 138Q840 138 817 129Q793 120 789 108Q784 96 776 83Q768 70 756 59Q744 47 723 36Q701 24 687 20Q672 15 648 12Q624 9 600 12Q576 14 560 19Q544 24 524 31Q504 38 480 42Q456 46 432 43Q408 40 384 35Q360 30 339 27Q317 24 303 22Q288 19 264 17Q240 15 216 16Q192 16 177 20Q162 24 143 36Q124 48 115 60Q106 72 100 84Q94 96 85 120Q76 144 73 156Q70 168 66 192Q61 216 61 240Q60 264 57 288Q53 312 44 324Q34 336 23 348Q11 360 2 372Q-8 384 -16 404L-24 424M0 552Q-14 528 -19 512L-24 495"/>
<path fill="#d6e0be" d="M1186 72Q1168 96 1148 105Q1128 113 1104 109Q1080 105 1068 95Q1056 84 1051 66Q1045 48 1051 36Q1056 23 1076 12Q1095 0 1112 -1Q1128 -3 1140 1Q1152 4 1165 14Q1178 24 1182 48zM1061 360Q1048 384 1039 396Q1029 408 1016 420Q1003 432 982 444Q960 456 948 460Q936 463 912 466Q888 468 864 467Q840 465 816 461Q792 456 768 449Q744 442 732 437Q720 432 702 420Q683 408 674 396Q664 384 662 360Q659 336 666 320Q672 303 684 286Q696 268 708 257Q720 245 732 237Q744 229 757 223Q770 216 793 209Q816 201 840 198Q864 194 888 194Q912 193 936 197Q960 201 980 209Q1000 216 1016 226Q1032 236 1044 249Q1056 262 1062 275Q1068 288 1069 312Q1069 336 1065 348zM708 120Q680 144 664 149Q648 154 624 155Q600 155 576 151Q552 147 528 151Q504 155 494 174Q483 192 474 204Q464 216 450 228Q435 240 422 248Q408 255 396 260Q384 265 360 272Q336 278 312 281Q288 284 264 284Q240 284 216 280Q192 276 180 270Q167 264 154 252Q141 240 135 216Q128 192 134 168Q140 144 148 132Q155 120 168 108Q180 96 198 87Q216 77 228 74Q240 70 264 68Q288 65 312 67Q336 69 348 72Q360 74 384 81Q408 87 420 92Q432 96 456 105Q480 114 503 105Q526 96 539 84Q551 72 564 65Q576 58 600 52Q624 45 642 47Q659 48 678 57Q696 66 705 81Q714 96 711 108zM170 480Q160 504 146 516Q131 528 114 532Q96 536 81 532Q66 528 52 516Q37 504 31 480Q25 456 37 436Q48 415 60 408Q72 401 96 402Q120 402 132 410Q144 418 156 437Q168 456 169 468z"/>
<path fill="#c8d5aa" d="M1014 360Q997 384 983 396Q969 408 953 416Q936 424 919 428Q901 432 883 433Q864 434 840 431Q816 428 792 420Q768 411 756 403Q744 395 732 380Q720 364 718 350Q716 336 720 324Q723 312 734 298Q744 283 756 273Q768 262 791 251Q814 240 827 237Q840 233 864 231Q888 228 912 231Q936 234 948 238Q960 241 979 253Q997 264 1007 276Q1016 288 1020 312Q1023 336 1019 348zM415 192Q395 216 378 226Q360 236 348 240Q336 244 312 247Q288 250 264 248Q240 245 228 240Q216 235 204 225Q192 214 189 191Q185 168 191 156Q196 144 210 132Q223 120 244 113Q264 105 288 104Q312 102 336 107Q360 112 372 117Q384 122 398 133Q411 144 413 168z"/>
<path fill="#bac996" d="M964 360Q938 384 925 390Q912 395 888 398Q864 401 840 397Q816 392 804 386Q792 379 780 358Q768 336 780 315Q792 294 804 286Q816 278 837 271Q857 264 873 263Q888 262 900 263Q912 264 936 276Q960 288 967 300Q974 312 969 336zM342 192Q312 205 288 203Q264 200 258 184Q251 168 270 156Q288 144 300 144Q312 144 324 150Q336 155 339 174z"/>
<path fill="none" stroke="#8a9c62" stroke-width="1.3" d="M1224 89Q1202 120 1189 130Q1176 140 1164 146Q1152 152 1128 160Q1104 167 1096 180Q1087 192 1096 206Q1104 220 1116 242Q1127 264 1129 276Q1131 288 1130 302Q1128 316 1122 338Q1115 360 1109 372Q1103 384 1092 405Q1080 425 1069 441Q1057 456 1047 468Q1036 480 1022 492Q1008 503 996 510Q984 516 960 520Q936 523 912 521Q888 518 864 513Q840 508 828 505Q816 502 792 497Q768 492 744 487Q720 481 708 478Q696 475 672 470Q648 464 635 460Q621 456 599 444Q577 432 571 420Q565 408 566 384Q567 360 572 342Q576 324 581 306Q585 288 581 268Q576 247 552 253Q528 259 516 264Q504 269 480 279Q456 288 444 292Q432 296 408 302Q384 307 371 310Q358 312 335 316Q312 320 288 324Q264 327 242 332Q219 336 206 348Q193 360 201 384Q209 408 215 420Q220 432 226 456Q232 480 226 504Q220 528 211 540L201 552M1023 -24Q995 0 988 12Q981 24 979 48Q977 72 981 85Q984 98 984 112Q984 126 960 131Q936 136 912 137Q888 137 864 138Q840 138 817 129Q793 120 789 108Q784 96 776 83Q768 70 756 59Q744 47 723 36Q701 24 687 20Q672 15 648 12Q624 9 600 12Q576 14 560 19Q544 24 524 31Q504 38 480 42Q456 46 432 43Q408 40 384 35Q360 30 339 27Q317 24 303 22Q288 19 264 17Q240 15 216 16Q192 16 177 20Q162 24 143 36Q124 48 115 60Q106 72 100 84Q94 96 85 120Q76 144 73 156Q70 168 66 192Q61 216 61 240Q60 264 57 288Q53 312 44 324Q34 336 23 348Q11 360 2 372Q-8 384 -16 404L-24 424M0 552Q-14 528 -19 512L-24 495M1208 72Q1195 96 1181 108Q1166 120 1147 127Q1128 134 1104 133Q1080 131 1056 115Q1032 98 1026 85Q1019 72 1021 48Q1023 24 1033 12Q1043 0 1062 -9Q1080 -18 1104 -20Q1128 -22 1152 -14Q1176 -6 1188 7Q1200 19 1205 34Q1210 48 1209 60zM1086 360Q1074 384 1065 398Q1056 411 1044 425Q1032 439 1020 449Q1008 458 986 469Q963 480 950 484Q936 487 912 488Q888 489 864 487Q840 484 828 482Q816 480 792 475Q768 470 745 463Q722 456 709 452Q696 447 680 440Q663 432 649 420Q634 408 628 396Q622 384 623 360Q623 336 627 324Q631 312 640 296Q648 280 660 264Q672 248 684 236Q696 223 708 213Q720 202 734 197Q747 192 770 186Q792 180 816 177Q840 173 864 172Q888 170 912 171Q936 172 960 177Q984 182 997 187Q1010 192 1030 204Q1049 216 1062 228Q1074 240 1082 252Q1090 264 1094 288Q1098 312 1092 336zM733 144Q706 168 689 174Q672 180 648 182Q624 183 600 184Q576 184 560 188Q544 192 527 204Q510 216 495 228Q480 240 468 248Q456 255 444 262Q432 268 408 277Q384 285 372 288Q360 291 336 296Q312 300 288 302Q264 304 240 305Q216 305 192 303Q168 301 153 295Q137 288 125 276Q113 264 106 240Q98 216 101 192Q103 168 112 146Q120 123 129 110Q138 96 152 84Q165 72 179 65Q192 58 214 53Q235 48 250 47Q264 45 288 46Q312 47 324 49Q336 50 360 55Q384 59 408 65Q432 71 444 73Q456 75 475 74Q494 72 511 65Q528 58 540 52Q552 45 576 38Q600 30 624 30Q648 29 672 36Q696 42 708 50Q720 58 732 77Q744 96 739 120zM48 552Q20 528 10 505Q0 482 -1 469Q-2 456 1 444Q3 432 14 415Q24 397 36 387Q48 377 72 370Q96 362 120 370Q144 377 156 389Q168 401 178 417Q188 432 193 444Q197 456 196 480Q195 504 188 516Q180 528 165 540L149 552M1186 72Q1168 96 1148 105Q1128 113 1104 109Q1080 105 1068 95Q1056 84 1051 66Q1045 48 1051 36Q1056 23 1076 12Q1095 0 1112 -1Q1128 -3 1140 1Q1152 4 1165 14Q1178 24 1182 48zM1061 360Q1048 384 1039 396Q1029 408 1016 420Q1003 432 982 444Q960 456 948 460Q936 463 912 466Q888 468 864 467Q840 465 816 461Q792 456 768 449Q744 442 732 437Q720 432 702 420Q683 408 674 396Q664 384 662 360Q659 336 666 320Q672 303 684 286Q696 268 708 257Q720 245 732 237Q744 229 757 223Q770 216 793 209Q816 201 840 198Q864 194 888 194Q912 193 936 197Q960 201 980 209Q1000 216 1016 226Q1032 236 1044 249Q1056 262 1062 275Q1068 288 1069 312Q1069 336 1065 348zM708 120Q680 144 664 149Q648 154 624 155Q600 155 576 151Q552 147 528 151Q504 155 494 174Q483 192 474 204Q464 216 450 228Q435 240 422 248Q408 255 396 260Q384 265 360 272Q336 278 312 281Q288 284 264 284Q240 284 216 280Q192 276 180 270Q167 264 154 252Q141 240 135 216Q128 192 134 168Q140 144 148 132Q155 120 168 108Q180 96 198 87Q216 77 228 74Q240 70 264 68Q288 65 312 67Q336 69 348 72Q360 74 384 81Q408 87 420 92Q432 96 456 105Q480 114 503 105Q526 96 539 84Q551 72 564 65Q576 58 600 52Q624 45 642 47Q659 48 678 57Q696 66 705 81Q714 96 711 108zM170 480Q160 504 146 516Q131 528 114 532Q96 536 81 532Q66 528 52 516Q37 504 31 480Q25 456 37 436Q48 415 60 408Q72 401 96 402Q120 402 132 410Q144 418 156 437Q168 456 169 468zM1160 72Q1128 92 1104 83Q1080 74 1077 61Q1074 48 1085 36Q1095 24 1112 22Q1128 19 1140 25Q1152 30 1156 51zM1037 360Q1023 384 1012 396Q1000 408 982 420Q964 432 950 438Q936 443 912 447Q888 450 864 449Q840 448 816 444Q792 439 780 435Q768 431 746 420Q723 408 711 396Q699 384 694 372Q689 360 693 337Q696 314 704 301Q711 288 722 276Q733 264 751 252Q768 240 780 235Q792 229 815 223Q838 216 851 214Q864 212 888 212Q912 212 925 214Q938 216 961 224Q984 231 996 239Q1008 246 1020 259Q1032 271 1040 292Q1047 312 1042 336zM683 96Q670 120 647 126Q624 132 603 126Q582 120 577 108Q572 96 584 84Q595 72 610 68Q624 64 646 68Q667 72 675 84zM447 192Q428 216 412 228Q395 240 378 248Q360 255 340 260Q320 264 304 266Q288 267 264 266Q240 265 228 262Q216 259 198 250Q180 240 171 228Q161 216 160 192Q158 168 163 156Q168 144 180 130Q192 116 209 106Q226 96 245 91Q264 86 288 85Q312 84 336 88Q360 92 372 96Q384 100 405 110Q425 120 437 132Q449 144 448 168zM132 480Q96 503 79 492Q62 480 67 460Q72 440 84 436Q96 431 108 437Q120 442 126 461zM1014 360Q997 384 983 396Q969 408 953 416Q936 424 919 428Q901 432 883 433Q864 434 840 431Q816 428 792 420Q768 411 756 403Q744 395 732 380Q720 364 718 350Q716 336 720 324Q723 312 734 298Q744 283 756 273Q768 262 791 251Q814 240 827 237Q840 233 864 231Q888 228 912 231Q936 234 948 238Q960 241 979 253Q997 264 1007 276Q1016 288 1020 312Q1023 336 1019 348zM415 192Q395 216 378 226Q360 236 348 240Q336 244 312 247Q288 250 264 248Q240 245 228 240Q216 235 204 225Q192 214 189 191Q185 168 191 156Q196 144 210 132Q223 120 244 113Q264 105 288 104Q312 102 336 107Q360 112 372 117Q384 122 398 133Q411 144 413 168zM990 360Q970 384 953 395Q936 405 924 409Q912 413 888 416Q864 418 840 415Q816 411 804 407Q792 402 778 393Q763 384 754 368Q744 351 744 340Q744 328 756 308Q767 288 780 279Q792 269 804 263Q816 257 840 252Q864 246 888 247Q912 247 936 255Q960 262 972 272Q984 282 992 297Q1000 312 995 336zM388 168Q383 192 370 204Q356 216 334 223Q312 230 288 230Q264 229 248 223Q231 216 222 204Q213 192 215 178Q216 163 228 150Q240 136 264 128Q288 120 300 120Q312 120 324 123Q336 125 355 135Q374 144 381 156zM964 360Q938 384 925 390Q912 395 888 398Q864 401 840 397Q816 392 804 386Q792 379 780 358Q768 336 780 315Q792 294 804 286Q816 278 837 271Q857 264 873 263Q888 262 900 263Q912 264 936 276Q960 288 967 300Q974 312 969 336zM342 192Q312 205 288 203Q264 200 258 184Q251 168 270 156Q288 144 300 144Q312 144 324 150Q336 155 339 174zM947 336Q932 360 910 370Q888 380 864 379Q840 377 824 369Q808 360 808 336Q807 312 824 301Q840 289 852 286Q864 283 888 285Q912 286 924 294Q936 302 942 319z"/>
<path fill="none" stroke="#9cc7d4" stroke-width="16" stroke-linecap="round" d="M480 -10C440 90 520 180 500 270S560 420 520 530"/>
<path fill="#5d7f45" d="M200 346l14 26h-28z"/><path fill="#47683a" d="M200 358l17 28h-34z"/><path fill="#5d7f45" d="M232 362l14 26h-28z"/><path fill="#47683a" d="M232 374l17 28h-34z"/><path fill="#5d7f45" d="M176 370l14 26h-28z"/><path fill="#47683a" d="M176 382l17 28h-34z"/><path fill="#5d7f45" d="M610 216l14 26h-28z"/><path fill="#47683a" d="M610 228l17 28h-34z"/><path fill="#5d7f45" d="M640 234l14 26h-28z"/><path fill="#47683a" d="M640 246l17 28h-34z"/><path fill="#5d7f45" d="M1050 116l14 26h-28z"/><path fill="#47683a" d="M1050 128l17 28h-34z"/><path fill="#5d7f45" d="M1084 100l14 26h-28z"/><path fill="#47683a" d="M1084 112l17 28h-34z"/><path fill="#5d7f45" d="M1072 138l14 26h-28z"/><path fill="#47683a" d="M1072 150l17 28h-34z"/><path fill="#5d7f45" d="M760 406l14 26h-28z"/><path fill="#47683a" d="M760 418l17 28h-34z"/><path fill="#5d7f45" d="M792 422l14 26h-28z"/><path fill="#47683a" d="M792 434l17 28h-34z"/>
<path fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" d="M560 420C600 330 640 300 730 250S840 90 930 120 1040 260 1110 330"/>
<path fill="none" stroke="#c2410c" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 15" d="M560 420C600 330 640 300 730 250S840 90 930 120 1040 260 1110 330"/>
<path fill="#c2410c" d="M560 420c-26-34-30-42-30-56a30 30 0 0 1 60 0c0 14-4 22-30 56z"/><circle cx="560" cy="364" r="13" fill="#fff"/><path fill="#c2410c" d="M842 146c-26-34-30-42-30-56a30 30 0 0 1 60 0c0 14-4 22-30 56z"/><circle cx="842" cy="90" r="13" fill="#fff"/><path fill="#c2410c" d="M1110 330c-26-34-30-42-30-56a30 30 0 0 1 60 0c0 14-4 22-30 56z"/><circle cx="1110" cy="274" r="13" fill="#fff"/>
<g transform="translate(1120 460)"><circle r="40" fill="#fff"/><path fill="#23331f" d="M0-32l10 32H-10z"/><path fill="#b9c3a4" d="M0 32l10-32H-10z"/></g>
</svg>
~~~

~~~svg pages/images/lake.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 90"><path fill="#c8d5aa" d="M0 90L0 66S35.3 60 53.3 60S88.7 64 106.7 64S142 58 160 58S195.3 62 213.3 62S248.7 60 266.7 60S302 66 320 66V90z"/><path fill="none" stroke="#c2410c" stroke-width="4" d="M0 66S35.3 60 53.3 60S88.7 64 106.7 64S142 58 160 58S195.3 62 213.3 62S248.7 60 266.7 60S302 66 320 66"/></svg>
~~~

~~~svg pages/images/fort.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 90"><path fill="#c8d5aa" d="M0 90L0 72S35.3 68 53.3 68S88.7 64 106.7 64S142 56 160 56S195.3 40 213.3 40S248.7 18 266.7 18S302 24 320 24V90z"/><path fill="none" stroke="#c2410c" stroke-width="4" d="M0 72S35.3 68 53.3 68S88.7 64 106.7 64S142 56 160 56S195.3 40 213.3 40S248.7 18 266.7 18S302 24 320 24"/></svg>
~~~

~~~svg pages/images/valley.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 90"><path fill="#c8d5aa" d="M0 90L0 62S27.7 30 45.7 30S73.4 22 91.4 22S119.1 58 137.1 58S164.9 66 182.9 66S210.6 28 228.6 28S256.3 14 274.3 14S302 50 320 50V90z"/><path fill="none" stroke="#c2410c" stroke-width="4" d="M0 62S27.7 30 45.7 30S73.4 22 91.4 22S119.1 58 137.1 58S164.9 66 182.9 66S210.6 28 228.6 28S256.3 14 274.3 14S302 50 320 50"/></svg>
~~~

~~~svg pages/images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#23331f" d="M0 0h40v40H0z"/><path fill="none" stroke="#c8d5aa" stroke-width="2.5" d="M6 27c4-14 11-19 17-17s11 8 11 15M12 28c3-9 7-12 11-11s6 5 6 10"/><circle cx="20" cy="27" r="4" fill="#ff8a4c"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[axe-scan.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. جهّز فولدر Node.** نفس الأوامر في PowerShell و bash:

~~~bash
cd axe-scan
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 @axe-core/playwright@4.14.1
code .
~~~

[[playwright-core]] من غير متصفح: السكربت بيستخدم Chrome اللي على جهازك ([[channel: "chrome"]])، فمفيش تنزيل متصفح تاني.

**٣. اعمل [[scan.mjs]] على تلات مراحل.** افتح الصفحة واطبع الـ title بس. بعدها شغّل axe واطبع [[violations.length]]. وفي الآخر الجدول وأكواد الخروج. لو كتبتهم مرة واحدة ووقع، مش هتعرف مين اللي وقّعه.

**٤. لينك الصفحة:** مش محتاج سيرفر. افتح [[bad.html]] في Chrome، وخد العنوان اللي بيبدأ بـ [[file:///]] من شريط العنوان.`,
          done: R`على [[bad.html]] بيطبع [[image-alt]] و [[label]] ويخرج بـ ١، وعلى [[good.html]] بيطبع «مفيش مشاكل» ويخرج بـ ٠، و URL غلط بيطبع رسالة مفهومة مش stack trace ويخرج بـ ٢.`,
          sol: R`~~~js scan.mjs
// node scan.mjs <url>: opens the page in Chrome, runs axe (WCAG 2.2 A + AA), prints a table, exits 1 on any violation
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const url = process.argv[2];
if (!url) {
  console.error("اكتب الـ URL: node scan.mjs https://example.com");
  process.exit(2);
}

let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });   // the Chrome already on the machine, no download
  const context = await browser.newContext();               // AxeBuilder refuses a page from browser.newPage()
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 15000 });

  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  if (violations.length === 0) {
    console.log("مفيش مشاكل (" + url + ")");
    process.exitCode = 0;
  } else {
    console.table(violations.map(v => ({
      rule: v.id,
      impact: v.impact,
      count: v.nodes.length,
      first: v.nodes[0].target.join(" "),
    })));
    for (const v of violations) console.log("- " + v.id + ": " + v.help + "\n  " + v.helpUrl);
    process.exitCode = 1;
  }
} catch (err) {
  // a wrong URL or a site that's down: one clear line, not a stack trace
  const reason = err.message.split("\n")[0];
  console.error("مقدرتش أفتح " + url + "\nالسبب: " + reason);
  process.exitCode = 2;
} finally {
  await browser?.close();
}
~~~

دي الصفحة اللي بنفحصها:

~~~view 620 620 pages/bad.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نشرة «مسار» (قبل التصليح)</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<header class="top">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> مسار</a>
  <p>العدد الجاي: الخميس ٦ الصبح</p>
</header>
<main>
  <div class="hero">
    <img class="map" src="images/map.svg" width="1200" height="520">
    <div class="sheet">
      <h1>اشترك في نشرة «مسار»</h1>
      <p>كل خميس مشوار مشي جديد: الخريطة، والمسافة، وفين الشاي.</p>
      <form>
        <p>اسمك</p>
        <input type="text">
        <input type="email" placeholder="الإيميل">
        <button>اشترك</button>
      </form>
    </div>
  </div>
  <section class="issues">
    <h2>آخر تلات مشاوير</h2>
    <ul>
      <li><img src="images/lake.svg" alt="الطريق شبه مستوي" width="320" height="90"><h3>لفّة البحيرة</h3><p>٦ كم، ساعة ونص، سهل</p></li>
      <li><img src="images/fort.svg" alt="طلعة واحدة قرب الآخر" width="320" height="90"><h3>طلعة القلعة القديمة</h3><p>٤ كم، ساعتين، متوسط</p></li>
      <li><img src="images/valley.svg" alt="طلعتين ونزلتين" width="320" height="90"><h3>وادي الصخر الأبيض</h3><p>١١ كم، ٤ ساعات، صعب</p></li>
    </ul>
  </section>
</main>
</body>
</html>
~~~

**هتشوف إيه:** في الترمنال جدول فيه سطر لكل rule فيها مشكلة، وتحته لينك يشرح كل واحدة. والصفحة نفسها شكلها سليم: خريطة عليها مشوار بتلات محطات، وفورم اشتراك. الغلطتين مش باينين لعينك، وده سبب إننا عاملين الأداة.

**أكواد الخروج:** ٠ سليمة، و ١ فيها مشاكل، و ٢ مقدرتش أفحص أصلًا. الـ CI بيقرا الرقم ده من غير ما يفهم الكلام. من غير الـ ٢، صفحة مبتفتحش كانت هتتحسب «فيها مشاكل» وتدوّر على غلطة مش موجودة.

**[[process.exitCode]] مش [[process.exit()]]:** [[exit]] بيقفل البرنامج فورًا، فـ [[finally]] مبتشتغلش والمتصفح ممكن يفضل شغال في الخلفية. [[exitCode]] بيحط الرقم ويسيب البرنامج يخلّص.

**[[browser.newContext()]] الأول:** لو كتبت [[browser.newPage()]] على طول، [[AxeBuilder]] بيرفض ويقول «Please use browser.newContext()». محتاج context انت عامله، عشان يقدر يفتح الـ iframes.

**axe مش هيمسك الـ placeholder:** خانة الإيميل مالهاش [[<label>]]، ومع كده عدّت. axe بيقبل الـ [[placeholder]] كاسم. ودي لسه غلطة، لأن الكلام بيختفي أول ما تكتب. قاعدة [[label]] وقعت على خانة «اسمك» بس، لأن اسمها مكتوب في [[<p>]] مش مربوط بيها.

~~~text الناتج (Windows، Chrome 159، وعلى سيرفر محلي)
> node scan.mjs http://localhost:8813/pages/bad.html
┌─────────┬─────────────┬────────────┬───────┬──────────────────────┐
│ (index) │ rule        │ impact     │ count │ first                │
├─────────┼─────────────┼────────────┼───────┼──────────────────────┤
│ 0       │ 'image-alt' │ 'critical' │ 1     │ '.map'               │
│ 1       │ 'label'     │ 'critical' │ 1     │ 'input[type="text"]' │
└─────────┴─────────────┴────────────┴───────┴──────────────────────┘
- image-alt: Images must have alternative text
  https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright
- label: Form elements must have labels
  https://dequeuniversity.com/rules/axe/4.14/label?application=playwright
exit=1

> node scan.mjs http://localhost:8813/pages/good.html
مفيش مشاكل (http://localhost:8813/pages/good.html)
exit=0

> node scan.mjs http://localhost:9999/nothing.html
مقدرتش أفتح http://localhost:9999/nothing.html
السبب: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:9999/nothing.html
exit=2

> node scan.mjs not-a-url
مقدرتش أفتح not-a-url
السبب: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
exit=2
~~~

**تشوف الكود إزاي:** في bash [[echo $?]]، وفي PowerShell [[$LASTEXITCODE]]، بعد الأمر على طول.

**فخ في PowerShell:** متقراش [[$LASTEXITCODE]] بعد [[node scan.mjs … | Select-Object -First 1]]. الـ [[-First]] بيوقف البرنامج قبل ما يخلّص، فكود الخروج الحقيقي مبيوصلش:

**نفس الفحص على [[bad.html]]، والكود الصح ١:**

| الأمر | PowerShell 7 | PowerShell 5.1 |
|---|---|---|
| [[… | Out-Null]] | 1 | 1 |
| [[$out = node …]] | 1 | 1 |
| [[… | Select-Object -First 1]] | بيفضل على رقم الأمر اللي قبله | -1 |` },
        { lvl: "صغير",
          dir: "tab-map",
          t: R`خريطة الـ Tab على الصفحة`,
          site: 1,
          pic: "tab-map",
          what: R`snippet في DevTools › Sources › Snippets بيسمع لـ [[focusin]] ويحط رقم صغير جنب كل عنصر بياخد focus بالترتيب، ويطبع في الكونسول لستة بالـ role والاسم. ولو العنصر مخفي، رقمه أحمر. جرّبه على «سِكّة»: موقع تأجير عجل (متخيل) شكله تمام، وفيه غلطتين في ترتيب الـ Tab. من درس الكيبورد وقارئ الشاشة.`,
          tree: R`tab-map/ | فولدر المشروع
  index.html | صفحة سِكّة بالغلطتين. جاهزة، وبتشغّل الأداة لوحدها أول ما تكتبها
  js/ | السكربت
    tabmap.js | الأداة. انت اللي بتكتبه | في ملف لوحده عشان تلصقه في Snippets وتستخدمه على أي موقع
  css/ | الشكل
    style.css | شكل سِكّة. جاهز
  images/ | الرسومات، جاهزة
    road.svg | الشارع وحارة العجل
    city.svg | عجلة المدينة
    mountain.svg | العجلة الجبلي
    logo.svg | اللوجو`,
          ready: R`الصفحة اللي هتجرّب عليها. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سِكّة: عجل بالساعة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> سِكّة</a>
  <nav aria-label="الأقسام"><a href="#bikes">العجل</a><a href="#stops">المحطات</a></nav>
  <div class="drawer"><a href="#">حسابي</a><a href="#">خروج</a></div>
</header>
<main>
  <section class="hero">
    <div class="sign">
      <h1>أجّر عجلة بالساعة</h1>
      <p>خدها من محطة، وسيبها في أي محطة تانية.</p>
      <a class="go" href="#bikes">اختار عجلتك</a>
    </div>
  </section>
  <section id="bikes" class="bikes">
    <article class="lane">
      <img src="images/city.svg" alt="عجلة برتقالي وقدامها سبت فيه ورد" width="460" height="290">
      <div><h2>عجلة مدينة</h2><p>للمشاوير والكورنيش. كرسي عريض وسبت للشنطة.</p></div>
      <p class="price"><strong>٢٥ ج</strong> الساعة</p>
      <button>احجز</button>
    </article>
    <article class="lane">
      <img src="images/mountain.svg" alt="عجلة صفرا بكاوتش تخين" width="460" height="290">
      <div><h2>عجلة جبلي</h2><p>للطرق المكسّرة والطلعات. كاوتش تخين وفرامل قوية.</p></div>
      <p class="price"><strong>٤٠ ج</strong> الساعة</p>
      <button tabindex="1">احجز الجبلي</button>
    </article>
  </section>
  <section id="stops" class="stops">
    <h2>المحطات</h2>
    <ol>
      <li><strong>الميدان</strong> ١٢ عجلة</li>
      <li><strong>الجنينة</strong> ٧ عجلات</li>
      <li><strong>الكورنيش</strong> ١٥ عجلة</li>
      <li><strong>المكتبة</strong> ٤ عجلات</li>
    </ol>
  </section>
</main>
<footer class="footer">محتاج مساعدة؟ <a href="tel:19000">19000</a></footer>
<script src="js/tabmap.js"></script>
</body>
</html>
~~~

~~~css css/style.css
*, *::before, *::after { box-sizing: border-box; }
html { scroll-padding-top: 5rem; }
body { margin: 0; font: 1.0625rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; color: #fff; background: #262b33; }
h1, h2, p, ol { margin: 0; }
h1, h2 { line-height: 1.2; }
img { display: block; max-width: 100%; height: auto; }
button { font: inherit; }
:focus-visible { outline: 3px solid #ff7a45; outline-offset: 3px; }

.header { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; gap: 1.5rem; padding: 0.75rem max(1.25rem, (100% - 70rem) / 2); background: #262b33; }
.header a { color: #fff; }
.logo { display: flex; align-items: center; gap: 0.625rem; font-size: 1.25rem; font-weight: 800; text-decoration: none; }
.header nav { display: flex; gap: 1.5rem; margin-inline-start: auto; }

/* fault 1: the menu is hidden with opacity only, so its links still take focus */
.drawer { position: absolute; inset-inline-end: max(1.25rem, (100% - 70rem) / 2); top: 100%; display: grid; gap: 0.5rem; padding: 1rem 1.5rem; background: #11151b; opacity: 0; }

.hero { display: grid; padding: 1.5rem 1.25rem 20rem; background: url("../images/road.svg") 32% bottom / auto 21rem no-repeat #bfe3ee; }
@media (min-width: 52rem) { .hero { align-items: end; min-block-size: min(38rem, 78vh); padding: 2rem max(1.25rem, (100% - 70rem) / 2) 11rem; background-position: center bottom; background-size: cover; } }
.sign { justify-self: start; inline-size: min(25rem, 100%); padding: 1.5rem 1.75rem; border: 5px solid #fff; border-radius: 14px; background: #0b7a53; box-shadow: 0 0 0 6px #0b7a53; }
.sign h1 { font-size: clamp(2rem, 1.4rem + 2.4vw, 3.25rem); font-weight: 800; }
.sign p { margin-block: 0.5rem 1.25rem; }
.go { display: inline-block; padding: 0.625rem 1.5rem; border-radius: 8px; background: #fff; color: #07533a; font-weight: 700; text-decoration: none; }

/* every bike rides in its own lane, with the dashed line between them */
.lane { display: grid; gap: 1rem 2rem; align-items: center; padding: 1.75rem max(1.25rem, (100% - 70rem) / 2); }
.lane:first-child { background: #0b7a53; border-block-end: 6px dashed #fff; }
.lane h2 { font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2rem); }
.lane img { inline-size: min(17rem, 100%); }
.price strong { font-size: 2rem; }
.lane button { justify-self: start; padding: 0.75rem 1.75rem; border: 0; border-radius: 8px; background: #fff; color: #262b33; font-weight: 700; }
@media (min-width: 52rem) { .lane { grid-template-columns: 17rem 1fr auto auto; } }

.stops { padding: 3.5rem max(1.25rem, (100% - 70rem) / 2); background: #fff; color: #262b33; }
.stops ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 1.5rem 0; margin-block-start: 1.75rem; padding: 0; list-style: none; }
.stops li { position: relative; padding-block-start: 2.25rem; }
.stops li::before { content: ""; position: absolute; inset: 0.6rem 0 auto; block-size: 8px; background: #0b7a53; }
.stops li::after { content: ""; position: absolute; top: 0; inset-inline-start: 0; inline-size: 1.75rem; block-size: 1.75rem; border: 6px solid #0b7a53; border-radius: 50%; background: #fff; }
.stops strong { display: block; font-size: 1.1875rem; }
.footer { padding: 1.5rem 1.25rem; text-align: center; }
.footer a { color: #fff; font-weight: 700; }
~~~

~~~svg images/road.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice">
<path fill="#bfe3ee" d="M0 0h1200v300H0z"/>
<path fill="#8fc7d8" d="M0 210h70v-60h60v40h50V90h80v90h50v-50h70v70h60v-100h30v-26h40v26h30v120h80v-70h60v-40h70v90h60V80h80v110h50v-60h80v50h60v-80h70v100h80v70H0z"/>
<path fill="#e8f4f7" d="M208 110h14v18h-14zM234 110h14v18h-14zM208 146h14v18h-14zM234 146h14v18h-14zM742 170h14v18h-14zM768 170h14v18h-14zM812 100h14v18h-14zM838 100h14v18h-14zM812 136h14v18h-14zM1086 150h14v18h-14zM1112 150h14v18h-14z"/>
<g transform="translate(60 252) scale(1)"><path fill="#5a3b24" d="M-6-20h12v50H-6z"/><circle cy="-52" r="44" fill="#2f8f5b"/><circle cx="-14" cy="-64" r="22" fill="#4fae73"/></g><g transform="translate(330 250) scale(1.1)"><path fill="#5a3b24" d="M-6-20h12v50H-6z"/><circle cy="-52" r="44" fill="#2f8f5b"/><circle cx="-14" cy="-64" r="22" fill="#4fae73"/></g><g transform="translate(690 254) scale(0.95)"><path fill="#5a3b24" d="M-6-20h12v50H-6z"/><circle cy="-52" r="44" fill="#2f8f5b"/><circle cx="-14" cy="-64" r="22" fill="#4fae73"/></g><g transform="translate(1010 250) scale(1.1)"><path fill="#5a3b24" d="M-6-20h12v50H-6z"/><circle cy="-52" r="44" fill="#2f8f5b"/><circle cx="-14" cy="-64" r="22" fill="#4fae73"/></g><g transform="translate(1170 254) scale(0.9)"><path fill="#5a3b24" d="M-6-20h12v50H-6z"/><circle cy="-52" r="44" fill="#2f8f5b"/><circle cx="-14" cy="-64" r="22" fill="#4fae73"/></g>
<path fill="#d7dde2" d="M0 276h1200v22H0z"/><path fill="#aab4bd" d="M0 298h1200v8H0z"/>
<path fill="#0b7a53" d="M0 306h1200v74H0z"/><path fill="#fff" d="M0 306h1200v6H0zM0 374h1200v6H0z"/>
<path fill="#262b33" d="M0 380h1200v40H0z"/>
<g fill="none" stroke="#fff" stroke-width="5"><g transform="translate(160 346)"><circle cx="-22" r="13"/><circle cx="22" r="13"/><path d="M-22 0L-8-18H14L0 0L-12-22M14-22L22 0"/></g><g transform="translate(1060 346)"><circle cx="-22" r="13"/><circle cx="22" r="13"/><path d="M-22 0L-8-18H14L0 0L-12-22M14-22L22 0"/></g></g>
<g transform="translate(250 92) scale(.96)"><circle cx="100" cy="200" r="74" fill="none" stroke="#10151c" stroke-width="12"/><circle cx="100" cy="200" r="66" fill="none" stroke="#dfe5ea" stroke-width="3"/><path stroke="#aeb8c2" stroke-width="1.6" d="M105.3 204.6L164.5 207.8M102.2 206.6L152 239M98.6 206.9L125.5 259.8M95.4 205.3L92.2 264.5M93.4 202.2L61 252M93.1 198.6L40.2 225.5M94.7 195.4L35.5 192.2M97.8 193.4L48 161M101.4 193.1L74.5 140.2M104.6 194.7L107.8 135.5M106.6 197.8L139 148M106.9 201.4L159.8 174.5"/><circle cx="100" cy="200" r="7" fill="#dfe5ea"/><circle cx="364" cy="200" r="74" fill="none" stroke="#10151c" stroke-width="12"/><circle cx="364" cy="200" r="66" fill="none" stroke="#dfe5ea" stroke-width="3"/><path stroke="#aeb8c2" stroke-width="1.6" d="M369.3 204.6L428.5 207.8M366.2 206.6L416 239M362.6 206.9L389.5 259.8M359.4 205.3L356.2 264.5M357.4 202.2L325 252M357.1 198.6L304.2 225.5M358.7 195.4L299.5 192.2M361.8 193.4L312 161M365.4 193.1L338.5 140.2M368.6 194.7L371.8 135.5M370.6 197.8L403 148M370.9 201.4L423.8 174.5"/><circle cx="364" cy="200" r="7" fill="#dfe5ea"/><path fill="none" stroke="#ff7a45" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M22 172a82 82 0 0 1 118-44M284 176a82 82 0 0 1 104-54"/><path fill="none" stroke="#dfe5ea" stroke-width="3" d="M100 187L206 172M100 213L206 232"/><circle cx="206" cy="202" r="30" fill="none" stroke="#dfe5ea" stroke-width="6"/><circle cx="206" cy="202" r="9" fill="#dfe5ea"/><path fill="none" stroke="#dfe5ea" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M206 202l22 42"/><path fill="none" stroke="#10151c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M214 246h30"/><path fill="none" stroke="#ff7a45" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M100 200L180 92M206 202L100 200M206 202L172 74"/><path fill="none" stroke="#ff7a45" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M206 202C262 190 320 150 330 84"/><path fill="none" stroke="#ff7a45" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M364 200L322 60"/><path fill="none" stroke="#dfe5ea" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M322 60l-6-22c-2-12-34-10-46 6"/><path fill="none" stroke="#10151c" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="M268 46l-12 8"/><path fill="#10151c" d="M136 72c4-16 34-18 60-12 10 2 10 10 0 11l-32 7c-14 3-30 3-28-6z"/><path fill="#d9a441" d="M334 46h74l-10 56h-56z"/><path stroke="#a97718" stroke-width="3" d="M338 64h68M341 82h62M352 46l4 56M371 46v56M390 46l-4 56"/><path fill="#5fb878" d="M344 46c-4-22 10-32 18-20 2-18 24-18 24 0 12-8 22 4 16 20z"/><path fill="#ff7a45" d="M356 34a8 8 0 1 1 1 0M384 28a8 8 0 1 1 1 0"/></g></svg>
~~~

~~~svg images/city.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 290"><circle cx="100" cy="200" r="74" fill="none" stroke="#10151c" stroke-width="12"/><circle cx="100" cy="200" r="66" fill="none" stroke="#dfe5ea" stroke-width="3"/><path stroke="#aeb8c2" stroke-width="1.6" d="M105.3 204.6L164.5 207.8M102.2 206.6L152 239M98.6 206.9L125.5 259.8M95.4 205.3L92.2 264.5M93.4 202.2L61 252M93.1 198.6L40.2 225.5M94.7 195.4L35.5 192.2M97.8 193.4L48 161M101.4 193.1L74.5 140.2M104.6 194.7L107.8 135.5M106.6 197.8L139 148M106.9 201.4L159.8 174.5"/><circle cx="100" cy="200" r="7" fill="#dfe5ea"/><circle cx="364" cy="200" r="74" fill="none" stroke="#10151c" stroke-width="12"/><circle cx="364" cy="200" r="66" fill="none" stroke="#dfe5ea" stroke-width="3"/><path stroke="#aeb8c2" stroke-width="1.6" d="M369.3 204.6L428.5 207.8M366.2 206.6L416 239M362.6 206.9L389.5 259.8M359.4 205.3L356.2 264.5M357.4 202.2L325 252M357.1 198.6L304.2 225.5M358.7 195.4L299.5 192.2M361.8 193.4L312 161M365.4 193.1L338.5 140.2M368.6 194.7L371.8 135.5M370.6 197.8L403 148M370.9 201.4L423.8 174.5"/><circle cx="364" cy="200" r="7" fill="#dfe5ea"/><path fill="none" stroke="#ff7a45" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M22 172a82 82 0 0 1 118-44M284 176a82 82 0 0 1 104-54"/><path fill="none" stroke="#dfe5ea" stroke-width="3" d="M100 187L206 172M100 213L206 232"/><circle cx="206" cy="202" r="30" fill="none" stroke="#dfe5ea" stroke-width="6"/><circle cx="206" cy="202" r="9" fill="#dfe5ea"/><path fill="none" stroke="#dfe5ea" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M206 202l22 42"/><path fill="none" stroke="#10151c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M214 246h30"/><path fill="none" stroke="#ff7a45" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M100 200L180 92M206 202L100 200M206 202L172 74"/><path fill="none" stroke="#ff7a45" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M206 202C262 190 320 150 330 84"/><path fill="none" stroke="#ff7a45" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M364 200L322 60"/><path fill="none" stroke="#dfe5ea" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M322 60l-6-22c-2-12-34-10-46 6"/><path fill="none" stroke="#10151c" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="M268 46l-12 8"/><path fill="#10151c" d="M136 72c4-16 34-18 60-12 10 2 10 10 0 11l-32 7c-14 3-30 3-28-6z"/><path fill="#d9a441" d="M334 46h74l-10 56h-56z"/><path stroke="#a97718" stroke-width="3" d="M338 64h68M341 82h62M352 46l4 56M371 46v56M390 46l-4 56"/><path fill="#5fb878" d="M344 46c-4-22 10-32 18-20 2-18 24-18 24 0 12-8 22 4 16 20z"/><path fill="#ff7a45" d="M356 34a8 8 0 1 1 1 0M384 28a8 8 0 1 1 1 0"/></svg>
~~~

~~~svg images/mountain.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 290"><circle cx="100" cy="200" r="74" fill="none" stroke="#10151c" stroke-width="20"/><circle cx="100" cy="200" r="62" fill="none" stroke="#dfe5ea" stroke-width="3"/><path stroke="#aeb8c2" stroke-width="1.6" d="M105.3 204.6L160.6 207.3M102.2 206.6L148.8 236.6M98.6 206.9L124 256.1M95.4 205.3L92.7 260.6M93.4 202.2L63.4 248.8M93.1 198.6L43.9 224M94.7 195.4L39.4 192.7M97.8 193.4L51.2 163.4M101.4 193.1L76 143.9M104.6 194.7L107.3 139.4M106.6 197.8L136.6 151.2M106.9 201.4L156.1 176"/><circle cx="100" cy="200" r="7" fill="#dfe5ea"/><circle cx="364" cy="200" r="74" fill="none" stroke="#10151c" stroke-width="20"/><circle cx="364" cy="200" r="62" fill="none" stroke="#dfe5ea" stroke-width="3"/><path stroke="#aeb8c2" stroke-width="1.6" d="M369.3 204.6L424.6 207.3M366.2 206.6L412.8 236.6M362.6 206.9L388 256.1M359.4 205.3L356.7 260.6M357.4 202.2L327.4 248.8M357.1 198.6L307.9 224M358.7 195.4L303.4 192.7M361.8 193.4L315.2 163.4M365.4 193.1L340 143.9M368.6 194.7L371.3 139.4M370.6 197.8L400.6 151.2M370.9 201.4L420.1 176"/><circle cx="364" cy="200" r="7" fill="#dfe5ea"/><path fill="none" stroke="#dfe5ea" stroke-width="3" d="M100 187L206 172M100 213L206 232"/><circle cx="206" cy="202" r="30" fill="none" stroke="#dfe5ea" stroke-width="6"/><circle cx="206" cy="202" r="9" fill="#dfe5ea"/><path fill="none" stroke="#dfe5ea" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M206 202l22 42"/><path fill="none" stroke="#10151c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M214 246h30"/><path fill="none" stroke="#ffd24a" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M100 200L178 110L316 96M206 202L316 108M206 202L170 84M206 202L100 200"/><path fill="none" stroke="#dfe5ea" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="M364 200L346 142"/><path fill="none" stroke="#ffd24a" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M346 142L312 66"/><path fill="none" stroke="#10151c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M312 66l-8-20M276 40l52 8"/><path fill="#10151c" d="M126 82c6-14 34-16 62-10 8 2 8 9 0 10l-34 6c-14 3-30 3-28-6z"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#0b7a53"/><path stroke="#fff" stroke-width="4" stroke-dasharray="7 5" d="M20 3v36"/><path fill="#ff7a45" d="M6 0h5v40H6z"/><path fill="#fff" d="M29 0h5v40h-5z"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[tab-map.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملف الأداة.** من الترمنال:

~~~powershell
cd tab-map
mkdir js
ni js/tabmap.js
code .
~~~

~~~bash
cd tab-map
mkdir js
touch js/tabmap.js
code .
~~~

**٣. ابدأ بسطر واحد، والكونسول مفتوحة:**

~~~js js/tabmap.js (البداية)
document.addEventListener("focusin", e => console.log(e.target));
~~~

اضغط Tab وشوف العناصر بتتطبع بالترتيب. بعدها زوّد الاسم والدور، وبعدها الرقم اللي على الصفحة، وفي الآخر المخفي.

**٤. اعمل Tab بعينك الأول، قبل ما تكتب باقي الأداة.** لاحظت الغلطتين؟ واحدة منهم صعب جدًا تتشاف من غير أداة.`,
          done: R`بعد ما تعدّي الصفحة بـ Tab، الأرقام ظاهرة على الصفحة بالترتيب وبتفضل على عناصرها وانت بتعمل scroll، وأي رقم «بيتنط» لمكان غريب أو عنصر مخفي واخد focus بيبان على طول، واللستة فيها نفس عدد الأرقام. وعلى سِكّة: ٩ أرقام، منهم ٢ أحمر.`,
          sol: R`~~~js js/tabmap.js
// Tab map: paste in DevTools › Sources › Snippets, run it (Ctrl+Enter), then press Tab through the page.
// Every element that takes focus gets a number at its corner, in order; hidden ones get a red number.
// Run it again to start over. tabmap.list() prints the table again.
(() => {
  window.tabmap?.stop();                                   // a second run cleans up the first one

  const layer = document.createElement("div");
  layer.style.cssText = "position:fixed;inset:0;overflow:hidden;z-index:2147483647;pointer-events:none";
  document.body.append(layer);
  const rows = [], pins = [];

  const ROLES = { A: "link", BUTTON: "button", SELECT: "combobox", TEXTAREA: "textbox", SUMMARY: "button", H1: "heading", H2: "heading", MAIN: "main" };
  function role(el) {
    if (el.getAttribute("role")) return el.getAttribute("role");
    if (el.tagName === "INPUT") return { checkbox: "checkbox", radio: "radio", range: "slider", submit: "button", button: "button" }[el.type] || "textbox";
    return ROLES[el.tagName] || el.tagName.toLowerCase();
  }
  function name(el) {
    const by = el.getAttribute("aria-labelledby");
    const text =
      el.getAttribute("aria-label") ||
      (by && by.split(" ").map(id => document.getElementById(id)?.textContent).join(" ")) ||
      (el.labels && el.labels[0]?.textContent) ||
      el.textContent ||
      el.querySelector("img")?.alt ||
      el.getAttribute("title") ||
      el.getAttribute("placeholder") || "";
    return text.replace(/\s+/g, " ").trim().slice(0, 40);
  }
  // "hidden" = it took focus but you can't see it: no size, transparent, invisible, or outside the page
  function hiddenWhy(el) {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (r.width < 1 || r.height < 1) return "مقاسه صفر";
    if (cs.visibility === "hidden") return "visibility hidden";
    for (let e = el; e; e = e.parentElement) if (getComputedStyle(e).opacity === "0") return "opacity 0";
    if (r.right < 0 || r.bottom < 0 || r.left > innerWidth + scrollX + 1000) return "برّه الشاشة";
    return "";
  }

  // every number sits on its element's corner, wherever the element is now: scrolling and sticky headers included
  function place() {
    for (const { el, tag } of pins) {
      const r = el.getBoundingClientRect();
      tag.style.translate = Math.max(0, r.left - 8) + "px " + Math.round(r.top - 8) + "px";
    }
  }

  function onFocus(e) {
    const el = e.target;
    if (el === document.body) return;
    const why = hiddenWhy(el);
    const n = rows.length + 1;
    rows.push({ n, role: role(el), name: name(el) || "(من غير اسم!)", tabindex: el.getAttribute("tabindex") ?? "", hidden: why });

    const tag = document.createElement("span");
    tag.textContent = n;
    tag.style.cssText =
      "position:absolute;left:0;top:0;min-width:20px;height:20px;padding:0 4px;border-radius:10px;font:700 12px/20px system-ui;text-align:center;color:#fff;" +
      "background:" + (why ? "#b91c1c" : "#1d4ed8") + ";box-shadow:0 0 0 2px #fff";
    layer.append(tag);
    pins.push({ el, tag });
    place();
    console.log(n + ". " + rows[n - 1].role + ' "' + rows[n - 1].name + '"' + (why ? "   ⚠ مخفي: " + why : ""));
  }

  document.addEventListener("focusin", onFocus);
  addEventListener("scroll", place, true);
  addEventListener("resize", place);
  window.tabmap = {
    list: () => console.table(rows),
    stop: () => {
      document.removeEventListener("focusin", onFocus);
      removeEventListener("scroll", place, true);
      removeEventListener("resize", place);
      layer.remove();
    },
  };
  console.log("خريطة الـ Tab شغالة: اضغط Tab. اكتب tabmap.list() للجدول، و tabmap.stop() للقفل.");
})();
~~~

**تحطه في أي موقع إزاي:** DevTools › Sources › Snippets › New snippet، والصق الكود، و Ctrl+Enter. الـ snippet بيفضل محفوظ في DevTools.

دوس جوه الصفحة واضغط Tab:

~~~view 700 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سِكّة: عجل بالساعة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> سِكّة</a>
  <nav aria-label="الأقسام"><a href="#bikes">العجل</a><a href="#stops">المحطات</a></nav>
  <div class="drawer"><a href="#">حسابي</a><a href="#">خروج</a></div>
</header>
<main>
  <section class="hero">
    <div class="sign">
      <h1>أجّر عجلة بالساعة</h1>
      <p>خدها من محطة، وسيبها في أي محطة تانية.</p>
      <a class="go" href="#bikes">اختار عجلتك</a>
    </div>
  </section>
  <section id="bikes" class="bikes">
    <article class="lane">
      <img src="images/city.svg" alt="عجلة برتقالي وقدامها سبت فيه ورد" width="460" height="290">
      <div><h2>عجلة مدينة</h2><p>للمشاوير والكورنيش. كرسي عريض وسبت للشنطة.</p></div>
      <p class="price"><strong>٢٥ ج</strong> الساعة</p>
      <button>احجز</button>
    </article>
    <article class="lane">
      <img src="images/mountain.svg" alt="عجلة صفرا بكاوتش تخين" width="460" height="290">
      <div><h2>عجلة جبلي</h2><p>للطرق المكسّرة والطلعات. كاوتش تخين وفرامل قوية.</p></div>
      <p class="price"><strong>٤٠ ج</strong> الساعة</p>
      <button tabindex="1">احجز الجبلي</button>
    </article>
  </section>
  <section id="stops" class="stops">
    <h2>المحطات</h2>
    <ol>
      <li><strong>الميدان</strong> ١٢ عجلة</li>
      <li><strong>الجنينة</strong> ٧ عجلات</li>
      <li><strong>الكورنيش</strong> ١٥ عجلة</li>
      <li><strong>المكتبة</strong> ٤ عجلات</li>
    </ol>
  </section>
</main>
<footer class="footer">محتاج مساعدة؟ <a href="tel:19000">19000</a></footer>
<script src="js/tabmap.js"></script>
</body>
</html>
~~~

**هتشوف إيه:** كل Tab بيحط رقم أزرق على ركن العنصر اللي خد الـ focus. أول رقم مش هتلاقيه فوق: انزل لحد «احجز الجبلي».

**الأداة كشفت الغلطتين:**

- **رقم ١ على «احجز الجبلي»:** عليه [[tabindex="1"]]، فبيسبق اللوجو والمنيو وكل حاجة. أول Tab بينط لآخر الصفحة.
- **٥ و ٦ أحمر:** «حسابي» و «خروج» في منيو متخبّية بـ [[opacity: 0]] بس. الـ opacity بتخفي الشكل، والعنصر لسه موجود وبياخد focus.

التصليح سطرين: شيل [[tabindex="1"]] من [[index.html]]، وفي [[.drawer]] اكتب [[visibility: hidden]] مكان [[opacity: 0]].

**ترتيب الـ Tab (Chrome 159):**

|  | قبل | بعد |
|---|---|---|
| ١ | احجز الجبلي | سِكّة |
| ٢ | سِكّة | العجل |
| ٣ | العجل | المحطات |
| ٤ | المحطات | اختار عجلتك |
| ٥ | حسابي (مخفي: opacity 0) | احجز |
| ٦ | خروج (مخفي: opacity 0) | احجز الجبلي |
| ٧ | اختار عجلتك | 19000 |
| ٨ | احجز |  |
| ٩ | 19000 |  |

**إزاي الكود شغال:**

- **[[focusin]] مش [[focus]]:** [[focus]] مبيطلعش من العنصر للي فوقه (bubble). [[focusin]] بيطلع لحد [[document]]، فـ listener واحد بيكفي للصفحة كلها.
- **[[place()]]:** بيحط كل رقم على مكان عنصره **دلوقتي**، وبيتنادى مع كل scroll. أول نسخة كانت بتحسب المكان مرة واحدة، فرقم «سِكّة» طلع في نص الهيرو: الهيدر [[sticky]]، ومكانه في الصفحة بيتغيّر مع الـ scroll.
- **[[pointer-events: none]] على الطبقة:** عشان الأرقام متاخدش الضغطات من الصفحة.
- **الاسم:** [[aria-label]]، وبعده [[aria-labelledby]]، وبعده الـ [[<label>]]، وبعده الكلام. ده تقريب مش الحساب الكامل. للاسم الدقيق: DevTools › Accessibility.
- **تشغيله تاني:** أول سطر بيقفل التشغيل اللي قبله ([[window.tabmap?.stop()]])، فمفيش أرقام مكررة.

**ملحوظة عن آخر الصفحة:** بعد آخر عنصر، الـ Tab بيروح لشريط المتصفح وبعدها يرجع لأول الصفحة. لو الأرقام بدأت تتكرر، يبقى انت لفّيت.` },
        { lvl: "متوسط",
          dir: "landing-audit",
          t: R`مراجعة landing فيها ٨ مشاكل`,
          site: 1,
          pic: "landing-audit",
          what: R`«بيت الخط» ورشة خط عربي (متخيلة)، وصفحتها شكلها محترف، و axe بيقول عليها صفر مشاكل. فيها ٨ مشاكل بتتكرر في المشاريع الحقيقية: [[aria-label]] إنجليزي في صفحة عربي، و marquee شغال على طول من غير زرار وقوف، و [[cursor: none]] بمؤشر مخصص، وكلام 10px باهت، و accordion من غير [[aria-controls]]، ومنيو موبايل مبيحبسش الـ focus، ومفيش [[prefers-reduced-motion]]، وأيقونات emoji من غير اسم. افحصها بـ axe وبإيدك، وصلّحها، واكتب تقرير.`,
          tree: R`landing-audit/ | فولدر المراجعة
  before.html | الصفحة بالـ ٨ مشاكل. جاهزة، وسيبها زي ما هي | النسخة القديمة هي اللي بتقيس عليها الفرق
  index.html | نسختك المتصلّحة. بتبدأ نسخة من before.html
  check.mjs | بيقيس الـ ٨ مشاكل على النسختين. انت اللي بتكتبه | عشان «اتصلّحت» تبقى رقم، ولو حد رجّع الغلطة بعد شهر تعرف
  REPORT.md | التقرير. انت اللي بتكتبه
  package.json | المكتبتين اللي check.mjs محتاجهم. بيعمله npm
  css/ | ملفات الشكل
    before.css | شكل القديمة. جاهز
    style.css | شكل نسختك
  js/ | السكربتات
    before.js | سكربت القديمة. جاهز
    main.js | سكربت نسختك
  images/ | الرسومات، جاهزة
    nun.svg | حرف النون الكبير
    ba.svg | الباء
    waw.svg | الواو
    alif.svg | الألف وطولها ٧ نقط
    tools.svg | الورق والحبر والأقلام
    logo.svg | اللوجو`,
          ready: R`الصفحة بمشاكلها ورسوماتها. دي الملفات لو عايز تقراها:

~~~html before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت الخط: ورشة خط عربي</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/before.css">
<script src="js/before.js" defer></script>
</head>
<body>
<div class="cursor" aria-hidden="true"></div>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> بيت الخط</a>
  <nav class="links" aria-label="Main menu">
    <a href="#courses">الكورسات</a>
    <a href="#faq">أسئلة</a>
    <a href="#join">احجز</a>
  </nav>
  <button class="menu-btn" aria-label="Open menu">☰</button>
  <div class="drawer" id="drawer">
    <a href="#courses">الكورسات</a>
    <a href="#faq">أسئلة</a>
    <a href="#join">احجز</a>
    <button class="drawer-close" aria-label="Close">✕</button>
  </div>
</header>

<main>
  <section class="hero">
    <div class="hero-text">
      <h1>اتعلّم الرقعة والنسخ في ٨ أسابيع</h1>
      <p>مجموعات صغيرة، وأدوات علينا، وكراسة بتاخدها معاك.</p>
      <a class="btn" href="#join">احجز مكانك</a>
    </div>
    <img class="hero-art" src="images/nun.svg" alt="حرف النون بالقلم البوص، ونقط حمرا بتقيس عرضه" width="520" height="440">
  </section>

  <section class="partners" aria-label="Partners">
    <div class="marquee">
      <ul class="track">
        <li>مكتبة الورّاق</li><li>دار الحبر</li><li>جمعية الفنون</li><li>مرسم النيل</li><li>ورق وقلم</li>
        <li>مكتبة الورّاق</li><li>دار الحبر</li><li>جمعية الفنون</li><li>مرسم النيل</li><li>ورق وقلم</li>
      </ul>
    </div>
  </section>

  <section id="courses" class="section">
    <h2>الكورسات</h2>
    <ul class="cards">
      <li class="card"><img src="images/ba.svg" alt="" width="350" height="230"><h3>رقعة للمبتدئين</h3><p>خط الكتابة اليومية. بنبدأ بالباء والنقطة.</p><p class="small">٨ حصص، كل سبت، ١٢٠٠ ج</p></li>
      <li class="card"><img src="images/waw.svg" alt="" width="350" height="230"><h3>نسخ</h3><p>خط الكتب والمصاحف. بنظبط الدواير والمسافات.</p><p class="small">١٠ حصص، كل اتنين، ١٥٠٠ ج</p></li>
      <li class="card"><img src="images/alif.svg" alt="" width="350" height="310"><h3>ثلث متقدم</h3><p>خط اللوحات. الألف لوحدها طولها ٧ نقط.</p><p class="small">١٢ حصة، كل أربع، ٢٠٠٠ ج</p></li>
    </ul>
  </section>

  <section class="tools">
    <div>
      <h2>تعالى وإيدك فاضية</h2>
      <p>أول شهر علينا: تلات أقلام بوص مبريين، ودواية حبر، ورزمة ورق مصقول. وبعدها هتعرف تبري قلمك بنفسك.</p>
    </div>
    <img src="images/tools.svg" alt="ورق عليه سطور، ودواية حبر، وتلات أقلام بوص في علبة" width="560" height="260">
  </section>

  <section id="faq" class="section faq">
    <h2>أسئلة</h2>
    <div class="acc">
      <div class="acc-q">لازم أكون بعرف أرسم؟</div>
      <div class="acc-a">لأ، بنبدأ من مسكة القلم.</div>
    </div>
    <div class="acc">
      <div class="acc-q">الأدوات عليا؟</div>
      <div class="acc-a">لأ، القلم والحبر والورق علينا في أول شهر.</div>
    </div>
  </section>

  <section id="join" class="join">
    <h2>احجز</h2>
    <p>كلّمنا وهنرد في نفس اليوم.</p>
    <div class="social">
      <a href="#">📞</a>
      <a href="#">💬</a>
      <a href="#">📍</a>
    </div>
  </section>
</main>
<footer class="footer"><p class="small">بيت الخط، ورشة متخيلة للتجربة.</p></footer>
</body>
</html>
~~~

~~~css css/before.css
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 1.0625rem/1.75 system-ui, "Segoe UI", Tahoma, sans-serif; color: #1d1a17; background: #fffbf5; cursor: none; }
a, button { cursor: none; }
img { display: block; max-width: 100%; height: auto; }
h1, h2, h3, p, ul { margin: 0; }
h1, h2 { line-height: 1.2; }
h2 { font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem); }
a { color: #b3261e; }

/* the rhombus that follows the mouse */
.cursor { position: fixed; top: 0; left: 0; z-index: 50; width: 28px; height: 28px; border: 2px solid #b3261e; rotate: 45deg; pointer-events: none; transition: translate 0.15s ease-out; }

.header { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 1rem; padding: 0.75rem max(1.25rem, (100% - 70rem) / 2); background: #fffbf5; border-block-end: 2px solid #1d1a17; }
.logo { display: flex; align-items: center; gap: 0.625rem; font-weight: 800; font-size: 1.25rem; color: #1d1a17; text-decoration: none; }
.links { display: flex; gap: 1.5rem; margin-inline-start: auto; }
.links a { color: #1d1a17; font-weight: 600; text-decoration-color: #b3261e; text-underline-offset: 0.35em; }
.menu-btn { display: none; margin-inline-start: auto; border: 0; background: none; font-size: 1.5rem; color: #1d1a17; }
.drawer { display: none; position: fixed; inset: 0 0 0 30%; padding: 4rem 1.5rem; background: #fff; box-shadow: 0 0 30px #0003; flex-direction: column; gap: 1rem; }
.drawer.open { display: flex; }
.drawer-close { position: absolute; top: 1rem; inset-inline-start: 1rem; border: 0; background: none; font-size: 1.25rem; }
@media (max-width: 40rem) {
  .links { display: none; }
  .menu-btn { display: block; }
}

.hero { display: grid; gap: 2rem 3rem; align-items: center; padding: 2.5rem max(1.25rem, (100% - 70rem) / 2) 3rem; background: linear-gradient(#f6e9d3, #fffbf5); }
.hero h1 { font-size: clamp(2.25rem, 1.2rem + 4.2vw, 4.25rem); font-weight: 800; text-wrap: balance; }
.hero p { margin-block: 1.25rem 1.75rem; font-size: 1.1875rem; }
.hero-art { inline-size: 100%; border: 2px solid #1d1a17; box-shadow: -14px 14px 0 #b3261e; }
.btn { display: inline-block; padding: 0.75rem 1.75rem; background: #b3261e; color: #fff; text-decoration: none; font-weight: 700; font-size: 1.125rem; }
@media (min-width: 52rem) { .hero { grid-template-columns: 1.05fr 1fr; } }

.partners { overflow: hidden; padding-block: 1.125rem; background: #1d1a17; color: #fffbf5; }
.track { display: flex; gap: 3rem; width: max-content; padding: 0; list-style: none; font-size: 1.25rem; font-weight: 700; animation: slide 18s linear infinite; }
.track li::before { content: ""; display: inline-block; inline-size: 0.6em; block-size: 0.6em; margin-inline-end: 1.4rem; background: #e2574c; rotate: 45deg; }
@keyframes slide { to { translate: 50% 0; } }

.section { max-width: 72.5rem; margin: 0 auto; padding: 4rem 1.25rem; }
.cards { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); margin-block-start: 1.75rem; padding: 0; list-style: none; }
.card { padding-block-end: 1.25rem; background: #fff; border: 2px solid #1d1a17; }
.card img { inline-size: 100%; aspect-ratio: 5 / 3; object-fit: contain; padding: 0.75rem; border-block-end: 2px solid #1d1a17; background: repeating-linear-gradient(#0000 0 27px, #f0c9c3 27px 28px) #fffbf5; }
.card h3 { margin: 1rem 1.25rem 0.25rem; font-size: 1.375rem; }
.card p { margin-inline: 1.25rem; }
.small { font-size: 10px; color: #b8b0a8; }
.card .small { margin-block-start: 0.75rem; }

.tools { display: grid; gap: 1.5rem 3rem; align-items: end; padding: 3.5rem max(1.25rem, (100% - 70rem) / 2) 0; background: #b3261e; color: #fff; }
.tools > div { padding-block-end: 2.5rem; }
.tools p { margin-block-start: 0.75rem; font-size: 1.125rem; }
.tools img { inline-size: 100%; }
@media (min-width: 52rem) { .tools { grid-template-columns: 1fr 1.2fr; } }

.faq { max-width: 50rem; }
.acc { border-block-end: 2px solid #1d1a17; }
.acc-q { display: flex; justify-content: space-between; padding: 1rem 0; font-weight: 700; font-size: 1.1875rem; }
.acc-q::after { content: "+"; color: #b3261e; font-size: 1.5rem; line-height: 1; }
.acc-a { display: none; padding-block-end: 1rem; }
.acc.open .acc-a { display: block; }

.join { padding: 3.5rem 1.25rem; text-align: center; border-block-start: 2px solid #1d1a17; background: #f6e9d3; }
.social { display: flex; justify-content: center; gap: 1rem; margin-block-start: 1.25rem; font-size: 1.75rem; }
.social a { text-decoration: none; }
.footer { padding: 1.5rem 1.25rem; text-align: center; border-block-start: 2px solid #1d1a17; }
~~~

~~~js js/before.js
// custom cursor follows the mouse
const cursor = document.querySelector(".cursor");
addEventListener("mousemove", e => { cursor.style.translate = (e.clientX - 14) + "px " + (e.clientY - 14) + "px"; });

// phone menu: opens and closes, nothing else
const drawer = document.getElementById("drawer");
document.querySelector(".menu-btn").addEventListener("click", () => drawer.classList.add("open"));
document.querySelector(".drawer-close").addEventListener("click", () => drawer.classList.remove("open"));

// accordion: click on the question
document.querySelectorAll(".acc-q").forEach(q => q.addEventListener("click", () => q.parentElement.classList.toggle("open")));
~~~

~~~svg images/nun.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 440">
<path fill="#fff" d="M0 0h520v440H0z"/><path stroke="#b3261e" stroke-opacity=".28" stroke-width="1.5" d="M0 64h520M0 110h520M0 156h520M0 202h520M0 248h520M0 294h520M0 340h520M0 386h520"/>
<circle cx="232" cy="220" r="132" fill="none" stroke="#b3261e" stroke-width="2" stroke-dasharray="7 6"/>
<g transform="translate(52 22)"><path fill="#1d1a17" d="M287.4 110.5L296.6 121.5L305.4 138.3L288.9 118.7zM288.9 118.7L305.4 138.3L312.9 155.1L289.8 127.5zM289.8 127.5L312.9 155.1L316.1 168L293 140.4zM293 140.4L316.1 168L318.4 180.9L295.2 153.3zM295.2 153.3L318.4 180.9L319.6 193.8L296.5 166.2zM296.5 166.2L319.6 193.8L319.8 206.6L296.7 179zM296.7 179L319.8 206.6L319 219.1L295.8 191.5zM295.8 191.5L319 219.1L317.1 231.3L293.9 203.7zM293.9 203.7L317.1 231.3L314.1 243.1L291 215.5zM291 215.5L314.1 243.1L310 254.3L286.9 226.7zM286.9 226.7L310 254.3L304.8 265L281.7 237.4zM281.7 237.4L304.8 265L298.5 274.9L275.4 247.3zM275.4 247.3L298.5 274.9L291 284.1L267.9 256.5zM267.9 256.5L291 284.1L282.4 292.3L259.3 264.7zM259.3 264.7L282.4 292.3L272.6 299.6L249.4 272zM249.4 272L272.6 299.6L261.6 305.8L238.4 278.2zM238.4 278.2L261.6 305.8L248.3 311.5L225.2 283.9zM225.2 283.9L248.3 311.5L234.9 315.7L211.8 288.1zM211.8 288.1L234.9 315.7L221.4 318.5L198.2 290.9zM198.2 290.9L221.4 318.5L207.9 319.8L184.7 292.2zM184.7 292.2L207.9 319.8L194.5 319.5L171.4 292zM171.4 292L194.5 319.5L181.3 317.8L158.2 290.2zM158.2 290.2L181.3 317.8L168.5 314.5L145.4 286.9zM145.4 286.9L168.5 314.5L156.1 309.5L132.9 282zM132.9 282L156.1 309.5L144.2 303L121 275.4zM121 275.4L144.2 303L132.9 294.8L109.7 267.3zM109.7 267.3L132.9 294.8L122.1 284.8L99.3 257.6zM99.3 257.6L122.1 284.8L111.2 271.9L90.7 247.4zM83 235.5L101.2 257.3L111.2 271.9L90.7 247.4zM76.3 221.9L92.2 240.9L101.2 257.3L83 235.5zM70.7 206.5L84.3 222.7L92.2 240.9L76.3 221.9zM66.4 189.3L77.6 202.7L84.3 222.7L70.7 206.5zM188.2 124.6L211.4 152.2L183.8 175.4L160.6 147.8z"/><path fill="#b3261e" d="M113.8 196.9L133.1 219.8L110.2 239.1L90.9 216.2zM152.3 196.9L171.6 219.8L148.7 239.1L129.4 216.2zM190.8 196.9L210.1 219.8L187.2 239.1L167.9 216.2zM229.3 196.9L248.6 219.8L225.7 239.1L206.4 216.2zM267.8 196.9L287.1 219.8L264.2 239.1L244.9 216.2z"/></g>
<g transform="translate(452 398) rotate(32) scale(1.12)"><path fill="#c98f4e" d="M-13-46h26v-250q0-8-13-8t-13 8z"/><path fill="#a96f34" d="M3-46h10v-250q0-6-10-8z"/><path fill="#8a5626" d="M-13-150h26v7h-26zM-13-252h26v5h-26z"/><path fill="#e3b67c" d="M-13-46Q-13-20-6 0H9Q13-20 13-46z"/><path fill="#1d1a17" d="M-9-16Q-8-6-6 0H9q2-8 3-20Q2-12-9-16z"/><path stroke="#1d1a17" stroke-width="1.6" d="M1-40V0"/></g>
</svg>
~~~

~~~svg images/ba.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 90 350 230">
<path fill="#1d1a17" d="M325.4 124.5L334.6 135.5L342.6 147L326.9 128.3zM326.9 128.3L342.6 147L349.2 158.5L327.1 132.2zM327.1 132.2L349.2 158.5L351.6 166.9L328.5 139.3zM328.5 139.3L351.6 166.9L352.1 174.5L328.9 147zM328.9 147L352.1 174.5L351.1 182L327.9 154.4zM327.9 154.4L351.1 182L348.6 189L325.4 161.5zM325.4 161.5L348.6 189L344.6 195.7L321.4 168.1zM321.4 168.1L344.6 195.7L339.1 201.7L315.9 174.1zM315.9 174.1L339.1 201.7L332 207.1L308.9 179.5zM308.9 179.5L332 207.1L323.4 211.6L300.3 184zM300.3 184L323.4 211.6L313.3 215.2L290.1 187.6zM290.1 187.6L313.3 215.2L301.6 217.8L278.4 190.2zM278.4 190.2L301.6 217.8L281.6 220.5L258.5 192.9zM258.5 192.9L281.6 220.5L261.8 222.6L238.6 195.1zM238.6 195.1L261.8 222.6L242.3 224.2L219.1 196.6zM219.1 196.6L242.3 224.2L223.3 225.2L200.1 197.6zM200.1 197.6L223.3 225.2L204.9 225.6L181.8 198.1zM181.8 198.1L204.9 225.6L187.3 225.5L164.2 198zM164.2 198L187.3 225.5L170.7 224.9L147.6 197.3zM147.6 197.3L170.7 224.9L155.2 223.7L132.1 196.1zM132.1 196.1L155.2 223.7L141 222L117.8 194.4zM117.8 194.4L141 222L128.2 219.8L105.1 192.2zM105.1 192.2L128.2 219.8L117 217L93.9 189.5zM93.9 189.5L117 217L107.6 213.8L84.4 186.2zM84.4 186.2L107.6 213.8L101.4 211L78.3 183.4zM78.3 183.4L101.4 211L96.1 207.5L72.9 179.9zM72.9 179.9L96.1 207.5L91.4 203.4L68.3 175.9zM64.4 171.2L87.6 198.8L91.4 203.4L68.3 175.9zM61.3 166.1L84.4 193.7L87.6 198.8L64.4 171.2zM58.9 160.5L82.1 188L84.4 193.7L61.3 166.1zM57.8 155L79.9 181.3L82.1 188L58.9 160.5zM58.2 150L77.8 173.3L79.9 181.3L57.8 155zM59.4 144.6L76.4 164.8L77.8 173.3L58.2 150zM61.3 138.9L75.7 156L76.4 164.8L59.4 144.6zM64 132.8L75.8 146.9L75.7 156L61.3 138.9zM67.4 126.5L76.6 137.5L75.8 146.9L64 132.8z"/><path fill="#b3261e" d="M210.2 250.6L233.4 278.2L205.8 301.4L182.6 273.8z"/>
</svg>
~~~

~~~svg images/waw.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 80 350 230">
<path fill="#1d1a17" d="M225.1 127L246.9 153L237.7 143.6L215.8 117.6zM215.8 117.6L237.7 143.6L228.2 137.2L206.3 111.1zM206.3 111.1L228.2 137.2L218.7 133.5L196.9 107.5zM196.9 107.5L218.7 133.5L209.6 132.4L187.7 106.3zM187.7 106.3L209.6 132.4L201.1 133.4L179.3 107.4zM179.3 107.4L201.1 133.4L193.7 136.5L171.8 110.5zM171.8 110.5L193.7 136.5L187.5 141.4L165.6 115.3zM165.6 115.3L187.5 141.4L182.9 147.7L161.1 121.6zM161.1 121.6L182.9 147.7L180.3 155.3L158.4 129.2zM158.4 129.2L180.3 155.3L179.8 163.9L158 137.8zM158 137.8L179.8 163.9L182 173.2L160.1 147.1zM160.1 147.1L182 173.2L186.9 183L165.1 157zM171.8 162.5L193.7 188.6L186.9 183L165.1 157zM179.7 166.3L201.6 192.3L193.7 188.6L171.8 162.5zM188.4 168.3L210.2 194.3L201.6 192.3L179.7 166.3zM197.4 168.6L219.3 194.7L210.2 194.3L188.4 168.3zM206.5 167.4L228.3 193.4L219.3 194.7L197.4 168.6zM215.1 164.7L236.9 190.8L228.3 193.4L206.5 167.4zM222.8 160.7L244.7 186.7L236.9 190.8L215.1 164.7zM229.4 155.3L251.2 181.4L244.7 186.7L222.8 160.7zM234.3 148.8L256.1 174.9L251.2 181.4L229.4 155.3zM237.1 141.2L259 167.2L256.1 174.9L234.3 148.8zM237.5 132.5L259.4 158.6L259 167.2L237.1 141.2zM235.1 123L256.9 149L259.4 158.6L237.5 132.5zM235.1 123L256.9 149L264.4 169.9L242.5 143.8zM242.5 143.8L264.4 169.9L266.9 190.3L245 164.2zM245 164.2L266.9 190.3L264.8 209.9L242.9 183.8zM242.9 183.8L264.8 209.9L258.5 228.4L236.6 202.3zM236.6 202.3L258.5 228.4L248 245.1L226.6 219.7zM226.6 219.7L248 245.1L233 259L214 236.5zM214 236.5L233 259L214.7 270.9L198.2 251.2zM198.2 251.2L214.7 270.9L193.5 280.4L179.4 263.6zM179.4 263.6L193.5 280.4L169.7 287.2L158 273.3zM158 273.3L169.7 287.2L143.7 291.1L134.4 280.1zM134.4 280.1L143.7 291.1L115.7 291.6L108.9 283.5zM108.9 283.5L115.7 291.6L86.2 288.6L81.8 283.4z"/><path fill="#b3261e" d="M119.5 221.1L134.9 239.5L116.5 254.9L101.1 236.5z"/>
</svg>
~~~

~~~svg images/alif.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 40 350 310">
<path fill="#1d1a17" d="M174.1 85.8L180.1 92.9L174.2 100.7L169.8 95.3zM179.1 77.7L186.6 86.6L180.1 92.9L174.1 85.8zM184.5 71.1L193.5 81.8L186.6 86.6L179.1 77.7zM190.1 66.1L200.6 78.6L193.5 81.8L184.5 71.1zM195.6 62.9L207.6 77.2L200.6 78.6L190.1 66.1zM201 61.5L214.5 77.6L207.6 77.2L195.6 62.9zM205.8 62L220.8 79.9L214.5 77.6L201 61.5zM209.9 64.6L226.4 84.3L220.8 79.9L205.8 62zM209.9 64.6L226.4 84.3L231 90.7L213 69.3zM202.4 52.2L225.6 79.8L224.1 97.9L200.9 70.3zM200.9 70.3L224.1 97.9L222.9 116.2L199.8 88.6zM199.8 88.6L222.9 116.2L222 134.6L198.9 107zM198.9 107L222 134.6L221.3 153.2L198.2 125.6zM198.2 125.6L221.3 153.2L220.7 172L197.6 144.4zM197.6 144.4L220.7 172L220.2 190.9L197 163.4zM197 163.4L220.2 190.9L219.6 210L196.4 182.5zM196.4 182.5L219.6 210L218.9 229.3L195.7 201.7zM195.7 201.7L218.9 229.3L217.9 248.7L194.8 221.1zM194.8 221.1L217.9 248.7L216.7 268.2L193.6 240.7zM193.6 240.7L216.7 268.2L213.9 286.5L193.3 261.8zM193.3 261.8L213.9 286.5L209.5 303.3L193.8 284.6zM193.8 284.6L209.5 303.3L204.5 320.3L193.7 307.5zM193.7 307.5L204.5 320.3L198.9 337.4L193.1 330.6z"/><path fill="#b3261e" d="M277.8 60.9L297.1 83.8L274.2 103.1L254.9 80.2zM277.8 100.9L297.1 123.8L274.2 143.1L254.9 120.2zM277.8 140.9L297.1 163.8L274.2 183.1L254.9 160.2zM277.8 180.9L297.1 203.8L274.2 223.1L254.9 200.2zM277.8 220.9L297.1 243.8L274.2 263.1L254.9 240.2zM277.8 260.9L297.1 283.8L274.2 303.1L254.9 280.2zM277.8 300.9L297.1 323.8L274.2 343.1L254.9 320.2z"/>
</svg>
~~~

~~~svg images/tools.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 260">
<path fill="#8f1d16" d="M0 214h560v46H0z"/>
<g><path fill="#fffbf5" d="M40 70l150-16 14 150-150 14z"/><path fill="#f0e4cf" d="M54 86l150-6-2 134-150 4z"/><path stroke="#b3261e" stroke-width="2" d="M70 118l118-5M69 144l118-5M69 170l118-5M68 196l118-5"/><g transform="translate(72 74) scale(.34) rotate(-2)"><path fill="#1d1a17" d="M325.4 124.5L334.6 135.5L342.6 147L326.9 128.3zM326.9 128.3L342.6 147L349.2 158.5L327.1 132.2zM327.1 132.2L349.2 158.5L351.6 166.9L328.5 139.3zM328.5 139.3L351.6 166.9L352.1 174.5L328.9 147zM328.9 147L352.1 174.5L351.1 182L327.9 154.4zM327.9 154.4L351.1 182L348.6 189L325.4 161.5zM325.4 161.5L348.6 189L344.6 195.7L321.4 168.1zM321.4 168.1L344.6 195.7L339.1 201.7L315.9 174.1zM315.9 174.1L339.1 201.7L332 207.1L308.9 179.5zM308.9 179.5L332 207.1L323.4 211.6L300.3 184zM300.3 184L323.4 211.6L313.3 215.2L290.1 187.6zM290.1 187.6L313.3 215.2L301.6 217.8L278.4 190.2zM278.4 190.2L301.6 217.8L281.6 220.5L258.5 192.9zM258.5 192.9L281.6 220.5L261.8 222.6L238.6 195.1zM238.6 195.1L261.8 222.6L242.3 224.2L219.1 196.6zM219.1 196.6L242.3 224.2L223.3 225.2L200.1 197.6zM200.1 197.6L223.3 225.2L204.9 225.6L181.8 198.1zM181.8 198.1L204.9 225.6L187.3 225.5L164.2 198zM164.2 198L187.3 225.5L170.7 224.9L147.6 197.3zM147.6 197.3L170.7 224.9L155.2 223.7L132.1 196.1zM132.1 196.1L155.2 223.7L141 222L117.8 194.4zM117.8 194.4L141 222L128.2 219.8L105.1 192.2zM105.1 192.2L128.2 219.8L117 217L93.9 189.5zM93.9 189.5L117 217L107.6 213.8L84.4 186.2zM84.4 186.2L107.6 213.8L101.4 211L78.3 183.4zM78.3 183.4L101.4 211L96.1 207.5L72.9 179.9zM72.9 179.9L96.1 207.5L91.4 203.4L68.3 175.9zM64.4 171.2L87.6 198.8L91.4 203.4L68.3 175.9zM61.3 166.1L84.4 193.7L87.6 198.8L64.4 171.2zM58.9 160.5L82.1 188L84.4 193.7L61.3 166.1zM57.8 155L79.9 181.3L82.1 188L58.9 160.5zM58.2 150L77.8 173.3L79.9 181.3L57.8 155zM59.4 144.6L76.4 164.8L77.8 173.3L58.2 150zM61.3 138.9L75.7 156L76.4 164.8L59.4 144.6zM64 132.8L75.8 146.9L75.7 156L61.3 138.9zM67.4 126.5L76.6 137.5L75.8 146.9L64 132.8zM210.2 250.6L233.4 278.2L205.8 301.4L182.6 273.8z"/></g></g>
<g><path fill="#241f1b" d="M262 120h92l18 34v60H244v-60z"/><path fill="#3a332c" d="M244 154h128v18H244z"/><path fill="#fffbf5" d="M276 100h64v22h-64z"/><path fill="#c98f4e" d="M270 90h76v14h-76z"/><path fill="#fffbf5" d="M276 182h64v22h-64z"/><path fill="#1d1a17" d="M290 189h36v8h-36z"/></g>
<g><path fill="#d9c3a0" d="M414 150h96v64h-96z"/><path fill="#c4aa82" d="M414 150h96v14h-96z"/></g><g transform="translate(436 158) rotate(-14) scale(0.62)"><path fill="#c98f4e" d="M-13-46h26v-250q0-8-13-8t-13 8z"/><path fill="#a96f34" d="M3-46h10v-250q0-6-10-8z"/><path fill="#8a5626" d="M-13-150h26v7h-26zM-13-252h26v5h-26z"/><path fill="#e3b67c" d="M-13-46Q-13-20-6 0H9Q13-20 13-46z"/><path fill="#1d1a17" d="M-9-16Q-8-6-6 0H9q2-8 3-20Q2-12-9-16z"/><path stroke="#1d1a17" stroke-width="1.6" d="M1-40V0"/></g><g transform="translate(462 158) rotate(3) scale(0.7)"><path fill="#c98f4e" d="M-13-46h26v-250q0-8-13-8t-13 8z"/><path fill="#a96f34" d="M3-46h10v-250q0-6-10-8z"/><path fill="#8a5626" d="M-13-150h26v7h-26zM-13-252h26v5h-26z"/><path fill="#e3b67c" d="M-13-46Q-13-20-6 0H9Q13-20 13-46z"/><path fill="#1d1a17" d="M-9-16Q-8-6-6 0H9q2-8 3-20Q2-12-9-16z"/><path stroke="#1d1a17" stroke-width="1.6" d="M1-40V0"/></g><g transform="translate(488 158) rotate(16) scale(0.6)"><path fill="#c98f4e" d="M-13-46h26v-250q0-8-13-8t-13 8z"/><path fill="#a96f34" d="M3-46h10v-250q0-6-10-8z"/><path fill="#8a5626" d="M-13-150h26v7h-26zM-13-252h26v5h-26z"/><path fill="#e3b67c" d="M-13-46Q-13-20-6 0H9Q13-20 13-46z"/><path fill="#1d1a17" d="M-9-16Q-8-6-6 0H9q2-8 3-20Q2-12-9-16z"/><path stroke="#1d1a17" stroke-width="1.6" d="M1-40V0"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
<path fill="#1d1a17" d="M0 0h40v40H0z"/><path fill="#fffbf5" d="M29.4 10.3L30.6 11.7L32.2 15.7L29.4 12.3zM29.4 12.3L32.2 15.7L32.7 18.7L29.8 15.2zM29.8 15.2L32.7 18.7L32.8 21.5L29.9 18zM29.9 18L32.8 21.5L32.5 24.2L29.6 20.7zM29.6 20.7L32.5 24.2L31.8 26.7L28.9 23.2zM28.9 23.2L31.8 26.7L30.8 29L27.9 25.5zM27.9 25.5L30.8 29L29.4 30.9L26.4 27.4zM26.4 27.4L29.4 30.9L27.6 32.5L24.7 29zM24.7 29L27.6 32.5L25.5 33.8L22.5 30.2zM22.5 30.2L25.5 33.8L22.3 34.5L19.3 30.9zM19.3 30.9L22.3 34.5L19.4 34.6L16.5 31.1zM16.5 31.1L19.4 34.6L16.9 34.2L13.9 30.7zM13.9 30.7L16.9 34.2L14.7 33.3L11.7 29.8zM11.7 29.8L14.7 33.3L12.9 31.9L9.9 28.3zM8.4 26.5L11.4 30L12.9 31.9L9.9 28.3zM7.6 24.4L10.1 27.4L11.4 30L8.4 26.5zM7.2 21.9L9.2 24.4L10.1 27.4L7.6 24.4zM7.2 19.1L8.8 20.9L9.2 24.4L7.2 21.9z"/><path fill="#b3261e" d="M19.4 11.8L23.2 16.4L18.6 20.2L14.8 15.6z"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[landing-audit.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل نسختك، وجهّز Node للفحص.** نفس الأوامر في PowerShell و bash:

~~~bash
cd landing-audit
cp before.html index.html
cp css/before.css css/style.css
cp js/before.js js/main.js
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 @axe-core/playwright@4.14.1
code .
~~~

وفي [[index.html]] خلّي اللينك على [[css/style.css]] والسكربت على [[js/main.js]].

**٣. شغّل axe الأول** (الـ extension في DevTools، أو أداة «سكربت فحص صفحة»). هيقولك صفر. متصدّقوش.

**٤. افحص بإيدك، ولكل مشكلة من الـ ٨ اسأل: هقيسها إزاي؟** مثلًا المنيو على 375: افتحها بـ Enter واضغط Tab ٦ مرات، وشوف الـ focus راح فين. اكتب الطريقة في التقرير قبل ما تصلّح.

**٥. حوّل كل طريقة لسطر في [[check.mjs]]،** وبعدها ابدأ التصليح. كل ما تصلّح واحدة، شغّله وشوف سطرها اتغيّر.`,
          done: R`التقرير فيه لكل مشكلة: اتمسكت إزاي (axe ولا يدوي)، وبند WCAG، ورقم قبل وبعد. و [[check.mjs]] بيطبع الـ ٨ على النسختين وبيحفظ لقطة لكل واحدة. axe بعد التصليح صفر، والمشاكل اللي axe مشافهاش (الـ marquee، والـ cursor، والـ reduced motion، والـ focus في المنيو) متعلّم عليها «يدوي».`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت الخط: ورشة خط عربي</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
<script src="js/main.js" defer></script>
</head>
<body>
<div class="cursor" aria-hidden="true"></div>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> بيت الخط</a>
  <nav class="links" aria-label="القايمة الرئيسية">
    <a href="#courses">الكورسات</a>
    <a href="#faq">أسئلة</a>
    <a href="#join">احجز</a>
  </nav>
  <button type="button" class="menu-btn" aria-label="افتح القايمة" aria-haspopup="dialog">☰</button>
  <dialog class="drawer" id="drawer" aria-label="القايمة">
    <nav aria-label="القايمة على الموبايل">
      <a href="#courses">الكورسات</a>
      <a href="#faq">أسئلة</a>
      <a href="#join">احجز</a>
    </nav>
    <form method="dialog"><button class="drawer-close" aria-label="اقفل القايمة">✕</button></form>
  </dialog>
</header>

<main>
  <section class="hero">
    <div class="hero-text">
      <h1>اتعلّم الرقعة والنسخ في ٨ أسابيع</h1>
      <p>مجموعات صغيرة، وأدوات علينا، وكراسة بتاخدها معاك.</p>
      <a class="btn" href="#join">احجز مكانك</a>
    </div>
    <img class="hero-art" src="images/nun.svg" alt="حرف النون بالقلم البوص، ونقط حمرا بتقيس عرضه" width="520" height="440">
  </section>

  <section class="partners" aria-labelledby="partners-t">
    <h2 id="partners-t" class="sr-only">شركاؤنا</h2>
    <button type="button" class="pause" aria-pressed="false">وقّف الحركة</button>
    <div class="marquee">
      <ul class="track">
        <li>مكتبة الورّاق</li><li>دار الحبر</li><li>جمعية الفنون</li><li>مرسم النيل</li><li>ورق وقلم</li>
        <li aria-hidden="true">مكتبة الورّاق</li><li aria-hidden="true">دار الحبر</li><li aria-hidden="true">جمعية الفنون</li><li aria-hidden="true">مرسم النيل</li><li aria-hidden="true">ورق وقلم</li>
      </ul>
    </div>
  </section>

  <section id="courses" class="section">
    <h2>الكورسات</h2>
    <ul class="cards">
      <li class="card"><img src="images/ba.svg" alt="" width="350" height="230"><h3>رقعة للمبتدئين</h3><p>خط الكتابة اليومية. بنبدأ بالباء والنقطة.</p><p class="small">٨ حصص، كل سبت، ١٢٠٠ ج</p></li>
      <li class="card"><img src="images/waw.svg" alt="" width="350" height="230"><h3>نسخ</h3><p>خط الكتب والمصاحف. بنظبط الدواير والمسافات.</p><p class="small">١٠ حصص، كل اتنين، ١٥٠٠ ج</p></li>
      <li class="card"><img src="images/alif.svg" alt="" width="350" height="310"><h3>ثلث متقدم</h3><p>خط اللوحات. الألف لوحدها طولها ٧ نقط.</p><p class="small">١٢ حصة، كل أربع، ٢٠٠٠ ج</p></li>
    </ul>
  </section>

  <section class="tools">
    <div>
      <h2>تعالى وإيدك فاضية</h2>
      <p>أول شهر علينا: تلات أقلام بوص مبريين، ودواية حبر، ورزمة ورق مصقول. وبعدها هتعرف تبري قلمك بنفسك.</p>
    </div>
    <img src="images/tools.svg" alt="ورق عليه سطور، ودواية حبر، وتلات أقلام بوص في علبة" width="560" height="260">
  </section>

  <section id="faq" class="section faq">
    <h2>أسئلة</h2>
    <div class="acc">
      <h3><button type="button" class="acc-q" aria-expanded="false" aria-controls="a1">لازم أكون بعرف أرسم؟</button></h3>
      <div class="acc-a" id="a1" hidden>لأ، بنبدأ من مسكة القلم.</div>
    </div>
    <div class="acc">
      <h3><button type="button" class="acc-q" aria-expanded="false" aria-controls="a2">الأدوات عليا؟</button></h3>
      <div class="acc-a" id="a2" hidden>لأ، القلم والحبر والورق علينا في أول شهر.</div>
    </div>
  </section>

  <section id="join" class="join">
    <h2>احجز</h2>
    <p>كلّمنا وهنرد في نفس اليوم.</p>
    <ul class="social">
      <li><a href="#"><span aria-hidden="true">📞</span> اتصل بينا</a></li>
      <li><a href="#"><span aria-hidden="true">💬</span> واتساب</a></li>
      <li><a href="#"><span aria-hidden="true">📍</span> العنوان على الخريطة</a></li>
    </ul>
  </section>
</main>
<footer class="footer"><p class="small">بيت الخط، ورشة متخيلة للتجربة.</p></footer>
</body>
</html>
~~~

~~~css css/style.css
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 1.0625rem/1.75 system-ui, "Segoe UI", Tahoma, sans-serif; color: #1d1a17; background: #fffbf5; }
img { display: block; max-width: 100%; height: auto; }
h1, h2, h3, p, ul { margin: 0; }
h1, h2 { line-height: 1.2; }
h2 { font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem); }
a { color: #b3261e; }
button { font: inherit; }
:focus-visible { outline: 3px solid #b3261e; outline-offset: 3px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* the rhombus that follows the mouse */
.cursor { position: fixed; top: 0; left: 0; z-index: 50; width: 28px; height: 28px; border: 2px solid #b3261e; rotate: 45deg; pointer-events: none; transition: translate 0.15s ease-out; }
@media (hover: none) { .cursor { display: none; } }          /* 3. the real cursor stays, and touch screens get no ring */

.header { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 1rem; padding: 0.75rem max(1.25rem, (100% - 70rem) / 2); background: #fffbf5; border-block-end: 2px solid #1d1a17; }
.logo { display: flex; align-items: center; gap: 0.625rem; font-weight: 800; font-size: 1.25rem; color: #1d1a17; text-decoration: none; }
.links { display: flex; gap: 1.5rem; margin-inline-start: auto; }
.links a { color: #1d1a17; font-weight: 600; text-decoration-color: #b3261e; text-underline-offset: 0.35em; }
.menu-btn { display: none; margin-inline-start: auto; min-width: 44px; min-height: 44px; border: 0; background: none; font-size: 1.5rem; color: #1d1a17; }
/* 6. a modal <dialog>: the browser keeps Tab inside, Escape closes it, focus goes back to ☰ */
.drawer { position: fixed; inset: 0 0 0 30%; width: auto; height: 100%; max-width: none; max-height: none; margin: 0; padding: 4rem 1.5rem; border: 0; background: #fff; }
.drawer::backdrop { background: rgb(29 26 23 / 0.6); }
.drawer nav { display: grid; gap: 1rem; }
.drawer-close { position: absolute; top: 1rem; inset-inline-start: 1rem; min-width: 44px; min-height: 44px; border: 0; background: none; font-size: 1.25rem; }
@media (max-width: 40rem) {
  .links { display: none; }
  .menu-btn { display: block; }
}

.hero { display: grid; gap: 2rem 3rem; align-items: center; padding: 2.5rem max(1.25rem, (100% - 70rem) / 2) 3rem; background: linear-gradient(#f6e9d3, #fffbf5); }
.hero h1 { font-size: clamp(2.25rem, 1.2rem + 4.2vw, 4.25rem); font-weight: 800; text-wrap: balance; }
.hero p { margin-block: 1.25rem 1.75rem; font-size: 1.1875rem; }
.hero-art { inline-size: 100%; border: 2px solid #1d1a17; box-shadow: -14px 14px 0 #b3261e; }
.btn { display: inline-block; padding: 0.75rem 1.75rem; background: #b3261e; color: #fff; text-decoration: none; font-weight: 700; font-size: 1.125rem; }
@media (min-width: 52rem) { .hero { grid-template-columns: 1.05fr 1fr; } }

.partners { display: flex; align-items: center; padding-block: 1.125rem; background: #1d1a17; color: #fffbf5; }
.track { display: flex; gap: 3rem; width: max-content; padding: 0; list-style: none; font-size: 1.25rem; font-weight: 700; animation: slide 18s linear infinite; }
.track li::before { content: ""; display: inline-block; inline-size: 0.6em; block-size: 0.6em; margin-inline-end: 1.4rem; background: #e2574c; rotate: 45deg; }
@keyframes slide { to { translate: 50% 0; } }
.marquee { overflow: hidden; min-width: 0; }
/* 2. a real way to stop it: the button, the mouse over it, or focus inside */
.pause { flex: none; min-height: 44px; margin-block: -0.375rem; margin-inline: 1rem; padding: 0 1rem; border: 2px solid #fffbf5; background: #1d1a17; color: #fffbf5; font-weight: 700; }
.pause:focus-visible { outline-color: #fffbf5; }
.partners.paused .track, .marquee:hover .track, .partners:focus-within .track { animation-play-state: paused; }
/* 7. people who asked their system for less motion get a still row and no smooth scroll */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .cursor { display: none; }
  .track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; padding-inline: 1rem; }
  .track [aria-hidden="true"], .pause { display: none; }
}

.section { max-width: 72.5rem; margin: 0 auto; padding: 4rem 1.25rem; }
.cards { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); margin-block-start: 1.75rem; padding: 0; list-style: none; }
.card { padding-block-end: 1.25rem; background: #fff; border: 2px solid #1d1a17; }
.card img { inline-size: 100%; aspect-ratio: 5 / 3; object-fit: contain; padding: 0.75rem; border-block-end: 2px solid #1d1a17; background: repeating-linear-gradient(#0000 0 27px, #f0c9c3 27px 28px) #fffbf5; }
.card h3 { margin: 1rem 1.25rem 0.25rem; font-size: 1.375rem; }
.card p { margin-inline: 1.25rem; }
/* 4. big enough and dark enough to read */
.small { font-size: 0.875rem; color: #57534e; }
.card .small { margin-block-start: 0.75rem; font-weight: 600; }

.tools { display: grid; gap: 1.5rem 3rem; align-items: end; padding: 3.5rem max(1.25rem, (100% - 70rem) / 2) 0; background: #b3261e; color: #fff; }
.tools > div { padding-block-end: 2.5rem; }
.tools p { margin-block-start: 0.75rem; font-size: 1.125rem; }
.tools img { inline-size: 100%; }
@media (min-width: 52rem) { .tools { grid-template-columns: 1fr 1.2fr; } }

.faq { max-width: 50rem; }
.acc { border-block-end: 2px solid #1d1a17; }
/* 5. the question is a button inside a heading, and the answer is really hidden */
.acc h3 { margin: 0; font-size: 1.1875rem; }
.acc-q { display: flex; justify-content: space-between; inline-size: 100%; padding: 1rem 0; border: 0; background: none; color: inherit; font-weight: 700; text-align: start; }
.acc-q::after { content: "+"; color: #b3261e; font-size: 1.5rem; line-height: 1; }
.acc-q[aria-expanded="true"]::after { content: "−"; }
.acc-a { padding-block-end: 1rem; }

.join { padding: 3.5rem 1.25rem; text-align: center; border-block-start: 2px solid #1d1a17; background: #f6e9d3; }
/* 8. every link says where it goes, the emoji is only decoration */
.social { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; margin-block-start: 1.25rem; padding: 0; list-style: none; }
.social a { display: flex; align-items: center; gap: 0.5rem; min-height: 44px; padding: 0 1rem; border: 2px solid #1d1a17; background: #fff; color: #1d1a17; font-weight: 700; text-decoration: none; }
.footer { padding: 1.5rem 1.25rem; text-align: center; border-block-start: 2px solid #1d1a17; }
~~~

~~~js js/main.js
// 3. the ring follows the mouse (decoration only: the system cursor is still there)
const cursor = document.querySelector(".cursor");
addEventListener("mousemove", e => { cursor.style.translate = (e.clientX - 14) + "px " + (e.clientY - 14) + "px"; });

// 6. phone menu: a modal dialog, so the browser keeps focus inside and Escape closes it
const drawer = document.getElementById("drawer");
document.querySelector(".menu-btn").addEventListener("click", () => drawer.showModal());
drawer.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => drawer.close()));

// 2. pause the marquee (WCAG 2.2.2): the button says its state with aria-pressed
const partners = document.querySelector(".partners");
const pause = document.querySelector(".pause");
pause.addEventListener("click", () => {
  const paused = pause.getAttribute("aria-pressed") !== "true";
  pause.setAttribute("aria-pressed", String(paused));
  pause.textContent = paused ? "شغّل الحركة" : "وقّف الحركة";
  partners.classList.toggle("paused", paused);
});

// 5. accordion: aria-expanded on the button, hidden on the answer it controls
document.querySelectorAll(".acc-q").forEach(btn => btn.addEventListener("click", () => {
  const open = btn.getAttribute("aria-expanded") !== "true";
  btn.setAttribute("aria-expanded", String(open));
  document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
}));
~~~

~~~js check.mjs
// node check.mjs: measures the 8 problems on before.html and index.html, and saves a picture of each in shots/
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const here = new URL("./", import.meta.url).href;      // this folder, opened from the disk: no server needed
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// WCAG contrast from two "rgb(r, g, b)" strings
const lum = c => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return ((x + 0.05) / (y + 0.05)).toFixed(2); };

const browser = await chromium.launch({ channel: "chrome" });
for (const file of ["before.html", "index.html"]) {
  console.log("\n=== " + file);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(here + file);

  const axe = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const axeMain = await new AxeBuilder({ page }).include("main").withTags(TAGS).analyze();
  const cc = r => (r.violations.find(v => v.id === "color-contrast")?.nodes.length ?? 0);
  console.log("axe الصفحة كلها: " + axe.violations.length + " violations (color-contrast " + cc(axe) + ")" + " | axe على main بس: " + axeMain.violations.map(v => v.id + ":" + v.nodes.length).join(", "));

  // 1. aria-label language
  console.log("1. aria-labels: " + (await page.$$eval("[aria-label]", els => els.map(e => e.getAttribute("aria-label")))).join(" | "));

  // 2. marquee: can it be paused?
  const pauseBtn = await page.$(".pause");
  if (pauseBtn) { await pauseBtn.click(); await page.mouse.move(5, 790); }
  console.log("2. marquee: زرار وقوف " + (pauseBtn ? "موجود" : "مش موجود") + " | الحركة بعد الضغط: " + await page.$eval(".track", t => t.getAnimations()[0]?.playState));

  // 3. cursor
  console.log("3. cursor على body و .btn: " + await page.$eval("body", e => getComputedStyle(e).cursor) + " و " + await page.$eval(".btn", e => getComputedStyle(e).cursor));

  // 4. small text
  const sm = await page.$eval(".card .small", e => { const cs = getComputedStyle(e); return { size: cs.fontSize, fg: cs.color, bg: getComputedStyle(e.closest(".card")).backgroundColor }; });
  console.log("4. .small: " + sm.size + "، تباين " + ratio(sm.fg, sm.bg));

  // 5. accordion by keyboard
  const accFocusable = await page.$eval(".acc-q", e => e.tabIndex >= 0);
  let acc = "مش بيتوصل بـ Tab";
  if (accFocusable) { await page.focus(".acc-q"); await page.keyboard.press("Enter"); acc = "Enter: aria-expanded=" + await page.$eval(".acc-q", e => e.getAttribute("aria-expanded")) + " والإجابة hidden=" + await page.$eval("#a1", e => e.hidden) + " | aria-controls=" + await page.$eval(".acc-q", e => e.getAttribute("aria-controls")); }
  console.log("5. accordion: " + acc);

  // 6. phone menu: Tab 6 times after opening, is focus still inside?
  await page.setViewportSize({ width: 375, height: 700 });
  await page.focus(".menu-btn"); await page.keyboard.press("Enter"); await page.waitForTimeout(200);
  const where = [];
  for (let i = 0; i < 6; i++) { await page.keyboard.press("Tab"); where.push(await page.evaluate(() => (document.activeElement === document.body ? "المتصفح" : document.activeElement.closest("#drawer") ? "جوه" : "برّه:" + document.activeElement.textContent.trim().slice(0, 12)))); }
  await page.keyboard.press("Escape"); await page.waitForTimeout(200);
  console.log("6. المنيو: " + where.join(" ← ") + " | بعد Escape الـ focus على: " + await page.evaluate(() => document.activeElement.className || document.activeElement.tagName));
  await page.setViewportSize({ width: 1280, height: 800 });

  // 7. reduced motion
  await page.emulateMedia({ reducedMotion: "reduce" });
  console.log("7. reduce: animation-name=" + await page.$eval(".track", e => getComputedStyle(e).animationName) + " | scroll-behavior=" + await page.$eval("html", e => getComputedStyle(e).scrollBehavior));
  await page.emulateMedia({ reducedMotion: "no-preference" });

  // 8. emoji links: the accessibility tree
  console.log("8. اللينكات: " + (await page.locator("#join").ariaSnapshot()).match(/link ".*?"/g).join("، "));

  await page.screenshot({ path: "shots/" + file.replace(".html", "") + ".png", fullPage: true });
  await ctx.close();
}
await browser.close();
~~~

~~~text REPORT.md
# بيت الخط: مراجعة الـ accessibility

$__btbefore.html$__bt قبل، و $__btindex.html$__bt بعد. القياس كله من $__btnode check.mjs$__bt (Chrome 159، axe-core 4.14.1)، واللقطات في $__btshots/$__bt.

## الملخص

axe على الصفحة كلها قال **0** قبل وبعد. يعني axe لوحده كان هيقول إن الصفحة البايظة سليمة. ٧ من الـ ٨ مشاكل اتمسكوا يدوي، والتامنة (التباين) axe مسك جزء منها بس لما اتشغّل على $__btmain$__bt لوحده (السبب تحت).

| # | المشكلة | اتمسكت إزاي | بند WCAG | قبل | بعد |
|---|---|---|---|---|---|
| ١ | $__btaria-label$__bt إنجليزي في صفحة عربي | يدوي: لستة كل $__bt[aria-label]$__bt | 3.1.2 Language of Parts | Main menu، Open menu، Close، Partners | القايمة الرئيسية، افتح القايمة، اقفل القايمة… |
| ٢ | marquee شغال على طول من غير وقوف | يدوي | 2.2.2 Pause, Stop, Hide | مفيش زرار، والحركة $__btrunning$__bt | زرار «وقّف الحركة» ($__btaria-pressed$__bt)، والحركة $__btpaused$__bt |
| ٣ | $__btcursor: none$__bt بمؤشر مخصص | يدوي: $__btgetComputedStyle().cursor$__bt | مفيش بند مباشر: اللي مكبّر مؤشر الويندوز أو لونه بيخسره | $__btnone$__bt | $__btauto$__bt و $__btpointer$__bt، والمعيّن زينة بس |
| ٤ | كلام 10px باهت | الحساب بإيدك. و axe على $__btmain$__bt مسك كارتين من ٣ | 1.4.3 Contrast | 10px، تباين 2.14 | 14px، تباين 7.63 |
| ٥ | accordion $__btdiv$__bt بيتفتح بالماوس بس، من غير $__btaria-expanded$__bt ولا $__btaria-controls$__bt | يدوي: Tab مبيوصلش | 2.1.1 Keyboard، 4.1.2 Name, Role, Value | مش بيتوصل بـ Tab | $__bt<button aria-expanded aria-controls>$__bt جوه $__bt<h3>$__bt، و Enter بيفتح |
| ٦ | منيو الموبايل مبيحبسش الـ focus | يدوي: Tab ٦ مرات بعد الفتح | 2.4.3 Focus Order | جوه ×٤ ← «احجز مكانك» ← 📞 (ورا المنيو) | $__bt<dialog>$__bt بـ $__btshowModal()$__bt: جوه ← المتصفح ← جوه، و Escape بيرجّع للزرار |
| ٧ | مفيش $__btprefers-reduced-motion$__bt | يدوي: $__btemulateMedia({ reducedMotion: "reduce" })$__bt | 2.3.3 Animation from Interactions (AAA)، و 2.2.2 | $__btslide$__bt و $__btsmooth$__bt | $__btnone$__bt و $__btauto$__bt |
| ٨ | لينكات emoji بس | يدوي: شجرة الـ accessibility | 2.4.4 Link Purpose | $__btlink "📞"$__bt، $__btlink "💬"$__bt، $__btlink "📍"$__bt | $__btlink "اتصل بينا"$__bt، $__btlink "واتساب"$__bt، $__btlink "العنوان على الخريطة"$__bt |

## ليه axe قال 0 على صفحة فيها تباين 2.14

axe مبيقيسش تباين خطوط الأيقونات (زي Material Icons)، وبيعرفها بإنه يرسم الكلمة على canvas ويقارن. الحروف العربي المتوصلة بتطلع زي الأيقونات دي، فـ axe بيعلّم «بيت الخط» و «الكورسات» و «أسئلة» إنهم أيقونات. وبعد ٣ مرات في نفس الخط، بيعتبر الخط كله خط أيقونات ويتخطى **كل** الكلام اللي بيه. فـ $__btcolor-contrast$__bt بتطلع $__btinapplicable$__bt للصفحة كلها.

**الدرس:** على صفحة عربي، صفر في $__btcolor-contrast$__bt مش معناه إن التباين كويس. احسبه بنفسك (زي $__btcheck.mjs$__bt).
~~~

بعد التصليح:

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت الخط: ورشة خط عربي</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
<script src="js/main.js" defer></script>
</head>
<body>
<div class="cursor" aria-hidden="true"></div>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> بيت الخط</a>
  <nav class="links" aria-label="القايمة الرئيسية">
    <a href="#courses">الكورسات</a>
    <a href="#faq">أسئلة</a>
    <a href="#join">احجز</a>
  </nav>
  <button type="button" class="menu-btn" aria-label="افتح القايمة" aria-haspopup="dialog">☰</button>
  <dialog class="drawer" id="drawer" aria-label="القايمة">
    <nav aria-label="القايمة على الموبايل">
      <a href="#courses">الكورسات</a>
      <a href="#faq">أسئلة</a>
      <a href="#join">احجز</a>
    </nav>
    <form method="dialog"><button class="drawer-close" aria-label="اقفل القايمة">✕</button></form>
  </dialog>
</header>

<main>
  <section class="hero">
    <div class="hero-text">
      <h1>اتعلّم الرقعة والنسخ في ٨ أسابيع</h1>
      <p>مجموعات صغيرة، وأدوات علينا، وكراسة بتاخدها معاك.</p>
      <a class="btn" href="#join">احجز مكانك</a>
    </div>
    <img class="hero-art" src="images/nun.svg" alt="حرف النون بالقلم البوص، ونقط حمرا بتقيس عرضه" width="520" height="440">
  </section>

  <section class="partners" aria-labelledby="partners-t">
    <h2 id="partners-t" class="sr-only">شركاؤنا</h2>
    <button type="button" class="pause" aria-pressed="false">وقّف الحركة</button>
    <div class="marquee">
      <ul class="track">
        <li>مكتبة الورّاق</li><li>دار الحبر</li><li>جمعية الفنون</li><li>مرسم النيل</li><li>ورق وقلم</li>
        <li aria-hidden="true">مكتبة الورّاق</li><li aria-hidden="true">دار الحبر</li><li aria-hidden="true">جمعية الفنون</li><li aria-hidden="true">مرسم النيل</li><li aria-hidden="true">ورق وقلم</li>
      </ul>
    </div>
  </section>

  <section id="courses" class="section">
    <h2>الكورسات</h2>
    <ul class="cards">
      <li class="card"><img src="images/ba.svg" alt="" width="350" height="230"><h3>رقعة للمبتدئين</h3><p>خط الكتابة اليومية. بنبدأ بالباء والنقطة.</p><p class="small">٨ حصص، كل سبت، ١٢٠٠ ج</p></li>
      <li class="card"><img src="images/waw.svg" alt="" width="350" height="230"><h3>نسخ</h3><p>خط الكتب والمصاحف. بنظبط الدواير والمسافات.</p><p class="small">١٠ حصص، كل اتنين، ١٥٠٠ ج</p></li>
      <li class="card"><img src="images/alif.svg" alt="" width="350" height="310"><h3>ثلث متقدم</h3><p>خط اللوحات. الألف لوحدها طولها ٧ نقط.</p><p class="small">١٢ حصة، كل أربع، ٢٠٠٠ ج</p></li>
    </ul>
  </section>

  <section class="tools">
    <div>
      <h2>تعالى وإيدك فاضية</h2>
      <p>أول شهر علينا: تلات أقلام بوص مبريين، ودواية حبر، ورزمة ورق مصقول. وبعدها هتعرف تبري قلمك بنفسك.</p>
    </div>
    <img src="images/tools.svg" alt="ورق عليه سطور، ودواية حبر، وتلات أقلام بوص في علبة" width="560" height="260">
  </section>

  <section id="faq" class="section faq">
    <h2>أسئلة</h2>
    <div class="acc">
      <h3><button type="button" class="acc-q" aria-expanded="false" aria-controls="a1">لازم أكون بعرف أرسم؟</button></h3>
      <div class="acc-a" id="a1" hidden>لأ، بنبدأ من مسكة القلم.</div>
    </div>
    <div class="acc">
      <h3><button type="button" class="acc-q" aria-expanded="false" aria-controls="a2">الأدوات عليا؟</button></h3>
      <div class="acc-a" id="a2" hidden>لأ، القلم والحبر والورق علينا في أول شهر.</div>
    </div>
  </section>

  <section id="join" class="join">
    <h2>احجز</h2>
    <p>كلّمنا وهنرد في نفس اليوم.</p>
    <ul class="social">
      <li><a href="#"><span aria-hidden="true">📞</span> اتصل بينا</a></li>
      <li><a href="#"><span aria-hidden="true">💬</span> واتساب</a></li>
      <li><a href="#"><span aria-hidden="true">📍</span> العنوان على الخريطة</a></li>
    </ul>
  </section>
</main>
<footer class="footer"><p class="small">بيت الخط، ورشة متخيلة للتجربة.</p></footer>
</body>
</html>
~~~

وقبل:

~~~view 760 700 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت الخط: ورشة خط عربي</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/before.css">
<script src="js/before.js" defer></script>
</head>
<body>
<div class="cursor" aria-hidden="true"></div>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> بيت الخط</a>
  <nav class="links" aria-label="Main menu">
    <a href="#courses">الكورسات</a>
    <a href="#faq">أسئلة</a>
    <a href="#join">احجز</a>
  </nav>
  <button class="menu-btn" aria-label="Open menu">☰</button>
  <div class="drawer" id="drawer">
    <a href="#courses">الكورسات</a>
    <a href="#faq">أسئلة</a>
    <a href="#join">احجز</a>
    <button class="drawer-close" aria-label="Close">✕</button>
  </div>
</header>

<main>
  <section class="hero">
    <div class="hero-text">
      <h1>اتعلّم الرقعة والنسخ في ٨ أسابيع</h1>
      <p>مجموعات صغيرة، وأدوات علينا، وكراسة بتاخدها معاك.</p>
      <a class="btn" href="#join">احجز مكانك</a>
    </div>
    <img class="hero-art" src="images/nun.svg" alt="حرف النون بالقلم البوص، ونقط حمرا بتقيس عرضه" width="520" height="440">
  </section>

  <section class="partners" aria-label="Partners">
    <div class="marquee">
      <ul class="track">
        <li>مكتبة الورّاق</li><li>دار الحبر</li><li>جمعية الفنون</li><li>مرسم النيل</li><li>ورق وقلم</li>
        <li>مكتبة الورّاق</li><li>دار الحبر</li><li>جمعية الفنون</li><li>مرسم النيل</li><li>ورق وقلم</li>
      </ul>
    </div>
  </section>

  <section id="courses" class="section">
    <h2>الكورسات</h2>
    <ul class="cards">
      <li class="card"><img src="images/ba.svg" alt="" width="350" height="230"><h3>رقعة للمبتدئين</h3><p>خط الكتابة اليومية. بنبدأ بالباء والنقطة.</p><p class="small">٨ حصص، كل سبت، ١٢٠٠ ج</p></li>
      <li class="card"><img src="images/waw.svg" alt="" width="350" height="230"><h3>نسخ</h3><p>خط الكتب والمصاحف. بنظبط الدواير والمسافات.</p><p class="small">١٠ حصص، كل اتنين، ١٥٠٠ ج</p></li>
      <li class="card"><img src="images/alif.svg" alt="" width="350" height="310"><h3>ثلث متقدم</h3><p>خط اللوحات. الألف لوحدها طولها ٧ نقط.</p><p class="small">١٢ حصة، كل أربع، ٢٠٠٠ ج</p></li>
    </ul>
  </section>

  <section class="tools">
    <div>
      <h2>تعالى وإيدك فاضية</h2>
      <p>أول شهر علينا: تلات أقلام بوص مبريين، ودواية حبر، ورزمة ورق مصقول. وبعدها هتعرف تبري قلمك بنفسك.</p>
    </div>
    <img src="images/tools.svg" alt="ورق عليه سطور، ودواية حبر، وتلات أقلام بوص في علبة" width="560" height="260">
  </section>

  <section id="faq" class="section faq">
    <h2>أسئلة</h2>
    <div class="acc">
      <div class="acc-q">لازم أكون بعرف أرسم؟</div>
      <div class="acc-a">لأ، بنبدأ من مسكة القلم.</div>
    </div>
    <div class="acc">
      <div class="acc-q">الأدوات عليا؟</div>
      <div class="acc-a">لأ، القلم والحبر والورق علينا في أول شهر.</div>
    </div>
  </section>

  <section id="join" class="join">
    <h2>احجز</h2>
    <p>كلّمنا وهنرد في نفس اليوم.</p>
    <div class="social">
      <a href="#">📞</a>
      <a href="#">💬</a>
      <a href="#">📍</a>
    </div>
  </section>
</main>
<footer class="footer"><p class="small">بيت الخط، ورشة متخيلة للتجربة.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** النسختين نفس الموقع: نون كبيرة متقاسة بخمس نقط حمرا، وشريط أسود بيتحرك فيه أسامي الشركا، وتلات كورسات. الفرق في الجديدة: الكلام الصغير بيتقري، وزرار «وقّف الحركة»، والأسئلة بتتفتح بالكيبورد، ولينكات التواصل فيها كلام، والمؤشر العادي باين.

**أهم حاجة في المشروع: axe قال ٠ على الصفحة البايظة.** قبل وبعد، [[color-contrast]] طلعت [[inapplicable]] للصفحة كلها، مع إن فيها كلام تباينه 2.14. السبب اتلقى بالترتيب ده، وهو نفس ترتيب أي عطل مش مفهوم:

1. صفحة صغيرة فيها [[<p style="color:#aaa">]] عربي: axe مسكها. يبقى المشكلة في حاجة في الصفحة دي.
2. شيل جزء جزء وشغّل axe كل مرة. شيل الهيرو أو الشريط الأسود: لسه [[inapplicable]]. شيل اللوجو أو اللينكات اللي في الهيدر: axe رجع يقيس، ومسك كارتين من ٣.
3. سيب الهيدر واكتب لينكاته بالإنجليزي: axe مسك الأربعة كلهم. يبقى المشكلة في الكلام العربي نفسه.
4. جوه القاعدة فيه دالة [[isIconLigature]]: بترسم الكلمة على canvas عشان تعرف خطوط الأيقونات. الحروف العربي المتوصلة بتتحسب أيقونة. وبعد ٣ مرات في نفس الخط، كل الكلام بالخط ده بيتساب.

الحل العملي: احسب التباين بنفسك. [[check.mjs]] بيعمله هنا، ومشروع «أداة فحص بتاعتك» تحت أداة كاملة ليه.

**التصليحات (الأرقام متعلّم عليها في [[style.css]]):**

- **١. الأسامي:** كل [[aria-label]] بالعربي. قارئ الشاشة بينطق الكلام بلغة الصفحة، فـ «Open menu» بالنطق العربي بتطلع حاجة غريبة.
- **٢. الحركة:** زرار [[aria-pressed]] بيوقّفها، وكمان [[:hover]] و [[:focus-within]]. والنسخة التانية من الأسامي (اللي بتخلي اللفة متقطعش) عليها [[aria-hidden]]، فالقارئ مبيقراش كل اسم مرتين.
- **٣. المؤشر:** [[cursor: none]] اتشالت. المعيّن الأحمر فضل زينة، ومع اللمس مش موجود.
- **٤. الكلام الصغير:** بقى 0.875rem ولونه [[#57534e]].
- **٥. الأسئلة:** [[<button aria-expanded aria-controls>]] جوه [[<h3>]]. العنوان فضل عنوان، والزرار بيقول مفتوح ولا مقفول.
- **٦. المنيو:** [[<dialog>]] بـ [[showModal()]]. المتصفح بيحبس الـ Tab، و Escape بيقفلها، والـ focus بيرجع لزرار ☰.
- **٧. الحركة لمين مش عايزها:** جوه [[prefers-reduced-motion: reduce]] الأسامي بقت صف ثابت، والـ scroll مبقاش smooth.
- **٨. التواصل:** كل لينك فيه كلام، والـ emoji عليها [[aria-hidden]].

~~~text node check.mjs (Chrome 159، axe-core 4.14.1)
=== before.html
axe الصفحة كلها: 0 violations (color-contrast 0) | axe على main بس: color-contrast:2
1. aria-labels: Main menu | Open menu | Close | Partners
2. marquee: زرار وقوف مش موجود | الحركة بعد الضغط: running
3. cursor على body و .btn: none و none
4. .small: 10px، تباين 2.14
5. accordion: مش بيتوصل بـ Tab
6. المنيو: جوه ← جوه ← جوه ← جوه ← برّه:احجز مكانك ← برّه:📞 | بعد Escape الـ focus على: A
7. reduce: animation-name=slide | scroll-behavior=smooth
8. اللينكات: link "📞"، link "💬"، link "📍"

=== index.html
axe الصفحة كلها: 0 violations (color-contrast 0) | axe على main بس: 
1. aria-labels: القايمة الرئيسية | افتح القايمة | القايمة | القايمة على الموبايل | اقفل القايمة
2. marquee: زرار وقوف موجود | الحركة بعد الضغط: paused
3. cursor على body و .btn: auto و pointer
4. .small: 14px، تباين 7.63
5. accordion: Enter: aria-expanded=true والإجابة hidden=false | aria-controls=a1
6. المنيو: جوه ← جوه ← جوه ← المتصفح ← جوه ← جوه | بعد Escape الـ focus على: menu-btn
7. reduce: animation-name=none | scroll-behavior=auto
8. اللينكات: link "اتصل بينا"، link "واتساب"، link "العنوان على الخريطة"
~~~

**«المتصفح» في السطر ٦ مش غلط:** في المنيو المتصلّحة، بعد آخر عنصر الـ Tab راح لشريط المتصفح ورجع جوه. الـ modal بيقفل الصفحة اللي وراه بس. أما في القديمة، الـ Tab الخامس راح لـ «احجز مكانك»: لينك ورا المنيو ومحدش شايفه.

الـ HTML validator والـ CSS validator على النسختين: مفيش رسايل. ودي كمان معناها إن الـ ٨ مشاكل كلهم HTML سليم.

**اللي متجربش هنا:** قارئ شاشة حقيقي. الأسامي من شجرة الـ accessibility.` },
        { lvl: "متوسط",
          dir: "a11y-tests",
          t: R`اختبارات a11y لأربع مكوّنات`,
          pic: "a11y-tests",
          what: R`«طين» ورشة فخار (متخيلة)، وتطبيقها React جاهز بشكله، بس الأربع مكوّنات اللي فيه ناقصين. اكتبهم في [[src/components/]]، ولكل واحد اختبار جنبه بـ Vitest و Testing Library و axe-core:
• [[IconButton]] ‏([[label]]، [[icon]]، [[expanded]]، [[controls]]، [[pressed]]، [[onClick]]): زرار القايمة وزرار المفضّلة.
• [[Dialog]] ‏([[open]]، [[onClose]]، [[title]]، [[children]]): الاسم اللي هيتكتب على الكوباية.
• [[Tabs]] ‏([[label]]، [[tabs]] فيها [[title]] و [[body]]): المواعيد والأسعار والمكان.
• [[SignupForm]] ‏([[onSubmit]]): اسم وإيميل وباسورد.
كل اختبار بيجيب العناصر بـ [[getByRole]] بالاسم، ويتأكد من الـ focus بعد الفتح والقفل، و [[aria-expanded]] أو [[aria-selected]]، ومفيش violations. ومعاهم jsx-a11y في الـ lint. بيجمع درس jsx-a11y و getByRole مع aria من الوحدة اللي فاتت.`,
          tree: R`a11y-tests/ | فولدر المشروع
  package.json | المكتبات والأوامر: dev و test و lint. جاهز
  vite.config.js | إعدادات Vite والاختبارات في ملف واحد. جاهز
  eslint.config.js | قواعد jsx-a11y. انت اللي بتكتبه
  index.html | صفحة فاضية بيتحط فيها التطبيق. جاهزة
  public/ | ملفات بتتنسخ زي ما هي | المتصفح بيطلبها باسمها، فمش بتعدّي على أداة البناء
    images/ | الرسومات، جاهزة
      wheel.svg | دولاب الفخار
      mug.svg | الكوباية
      logo.svg | اللوجو
  src/ | الكود
    main.jsx | بيشغّل التطبيق. جاهز
    App.jsx | الصفحة اللي بتستخدم المكوّنات الأربعة. جاهز
    app.css | شكل كل حاجة، بما فيها المكوّنات اللي هتكتبها. جاهز
    setup.js | بيتشغّل قبل الاختبارات: matcher بتاع axe. انت اللي بتكتبه
    components/ | المكوّنات، وكل اختبار جنب المكوّن بتاعه | لما تفتح المكوّن تلاقي اختباره في وشك، ولو نقلته بيتنقلوا سوا
      IconButton.jsx | زرار بأيقونة
      IconButton.test.jsx | اختباره
      Dialog.jsx | نافذة
      Dialog.test.jsx | اختباره
      Tabs.jsx | تابات
      Tabs.test.jsx | اختباره
      SignupForm.jsx | الفورم
      SignupForm.test.jsx | اختباره`,
          ready: R`التطبيق وشكله. [[App.jsx]] بيستورد المكوّنات الأربعة، فمش هيفتح غير لما يبقوا موجودين. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "a11y-tests",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest run",
    "lint": "eslint ."
  },
  "dependencies": {
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@testing-library/dom": "10.4.2",
    "@testing-library/jest-dom": "8.0.0",
    "@testing-library/react": "16.3.3",
    "@testing-library/user-event": "14.6.15",
    "@vitejs/plugin-react": "6.4.0",
    "axe-core": "4.14.1",
    "eslint": "9.39.5",
    "eslint-plugin-jsx-a11y": "6.10.2",
    "globals": "17.15.1",
    "jsdom": "31.3.0",
    "vite": "8.4.6",
    "vitest": "5.1.2"
  }
}
~~~

~~~js vite.config.js
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// one file for both: vite reads the plugins, vitest reads $__bttest$__bt too
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setup.js"],
  },
});
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طين: أول كوباية بإيدك</title>
<link rel="icon" href="/images/logo.svg">
</head>
<body>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>
~~~

~~~jsx src/main.jsx
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import "./app.css";

createRoot(document.getElementById("root")).render(<App />);
~~~

~~~jsx src/App.jsx
import { useState } from "react";
import { IconButton } from "./components/IconButton.jsx";
import { Dialog } from "./components/Dialog.jsx";
import { Tabs } from "./components/Tabs.jsx";
import { SignupForm } from "./components/SignupForm.jsx";

const details = [
  { title: "المواعيد", body: "كل سبت من ٦ لـ ٨ بالليل، ٦ أسابيع. لو فاتك يوم، عوّضه الحد." },
  { title: "الأسعار", body: "١٢٠٠ ج للكورس: الطين والألوان والفرن علينا." },
  { title: "المكان", body: "وسط البلد، الدور الأرضي. فيه ركنة للعجل." },
];

const Menu = () => <svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>;
const Heart = ({ full }) => <svg viewBox="0 0 24 24" width="24" height="24"><path fill={full ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" d="M12 20.500L4 12.600a5 5 0 0 1 8-6 5 5 0 0 1 8 6z" /></svg>;

export function App() {
  const [menu, setMenu] = useState(false);
  const [liked, setLiked] = useState(false);
  const [naming, setNaming] = useState(false);
  const [mug, setMug] = useState("نور");
  const [member, setMember] = useState("");

  return (
    <>
      <header className="top">
        <a className="logo" href="#top"><img src="/images/logo.svg" alt="" width="36" height="36" /> طين</a>
        <IconButton label="المفضّلة" icon={<Heart full={liked} />} pressed={liked} onClick={() => setLiked(!liked)} />
        <IconButton label="القايمة" icon={<Menu />} expanded={menu} controls="nav" onClick={() => setMenu(!menu)} />
        <nav id="nav" aria-label="الأقسام" hidden={!menu}><a href="#course">الكورس</a><a href="#mug">كوبايتك</a><a href="#join">احجز</a></nav>
      </header>
      <main id="top">
        <section className="hero" id="course">
          <img src="/images/wheel.svg" alt="إيدين بتشكّل فازة على دولاب الفخار" width="720" height="560" />
          <div className="about">
            <h1>أول كوباية بإيدك</h1>
            <p>٦ أسابيع على الدولاب. هتطلع بكوباية وطبق وفازة، وحاجة واحدة منهم أكيد معووجة.</p>
            <Tabs label="تفاصيل الكورس" tabs={details} />
          </div>
        </section>
        <section className="mug" id="mug">
          <div>
            <h2>الكوباية هيتكتب عليها إيه؟</h2>
            <p>بنكتبه بالكوبالت الأزرق قبل الفرن، فمش هيتمسح.</p>
            <button type="button" className="main" onClick={() => setNaming(true)}>غيّر الاسم</button>
            <Dialog open={naming} onClose={() => setNaming(false)} title="الاسم الجديد">
              <label htmlFor="new-name">الاسم</label>
              <input id="new-name" value={mug} maxLength={10} autoComplete="off" onChange={e => setMug(e.target.value)} />
            </Dialog>
          </div>
          <p className="cup"><span>{mug}</span></p>
        </section>
        <section className="join" id="join">
          <SignupForm onSubmit={data => setMember(data.name)} />
          <p role="status">{member && $__btأهلًا يا $__{member}. حجزنالك دولاب السبت الجاي.$__bt}</p>
        </section>
      </main>
    </>
  );
}
~~~

~~~css src/app.css
*, *::before, *::after { box-sizing: border-box; }
html { scroll-padding-top: 5rem; }
body { margin: 0; font: 1.0625rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; color: #33211c; background: #f7efe1; }
h1, h2, p { margin: 0; }
h1, h2 { line-height: 1.2; }
img { display: block; max-width: 100%; }
button { font: inherit; }
:focus-visible { outline: 3px solid #1d4b8f; outline-offset: 3px; }

.top { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; padding: 0.625rem max(1.25rem, (100% - 70rem) / 2); background: #f7efe1; border-block-end: 2px solid #33211c; }
.logo { display: flex; align-items: center; gap: 0.625rem; margin-inline-end: auto; color: inherit; font-size: 1.25rem; font-weight: 800; text-decoration: none; }
.top nav { display: flex; flex-basis: 100%; gap: 1.5rem; padding-block: 0.375rem; }
.top nav[hidden] { display: none; }
.top nav a { color: #1d4b8f; font-weight: 700; }

/* IconButton */
.icon-btn { display: grid; place-items: center; inline-size: 44px; block-size: 44px; padding: 0; border: 0; border-radius: 50%; background: none; color: inherit; }
.icon-btn > span { display: grid; }
.icon-btn:hover { background: #ead9bd; }
.icon-btn[aria-pressed="true"] { color: #b3401a; }
.icon-btn[aria-expanded="true"] { background: #33211c; color: #f7efe1; }

.hero { display: grid; background: #9cc4b2; }
.hero img { inline-size: 100%; block-size: 100%; max-block-size: 40rem; object-fit: cover; }
.about { padding: 2.5rem 1.25rem; }
.about h1 { font-size: clamp(2.25rem, 1.3rem + 3.6vw, 4rem); font-weight: 800; }
.about > p { margin-block: 1rem 1.75rem; }
@media (min-width: 56rem) { .hero { grid-template-columns: 1fr 1.1fr; } .hero img { order: 1; } .about { align-self: center; padding-inline: max(1.25rem, (100vw - 70rem) / 2) 3rem; } }

/* Tabs */
[role="tablist"] { display: flex; }
[role="tab"] { flex: 1; padding: 0.625rem 0.75rem; border: 0; background: #7fae9a; color: #33211c; font-weight: 600; }
[role="tab"][aria-selected="true"] { background: #f7efe1; font-weight: 800; box-shadow: inset 0 4px #1d4b8f; }
[role="tabpanel"] { min-block-size: 6.5rem; padding: 1.125rem 1.25rem; background: #f7efe1; }

.mug { display: grid; gap: 2rem 4rem; align-items: center; max-width: 72.5rem; margin: 0 auto; padding: 3.5rem 1.25rem; }
.mug h2 { font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem); }
.main, form > button { margin-block-start: 1.25rem; padding: 0.75rem 1.75rem; border: 0; background: #1d4b8f; color: #fff; font-weight: 700; }
.cup { justify-self: center; display: grid; place-items: center; inline-size: min(22rem, 100%); aspect-ratio: 5 / 4; padding-inline-start: 8%; background: url("/images/mug.svg") center / contain no-repeat; }
.cup span { max-inline-size: 11.500rem; margin-block-start: -3%; translate: -12% 0; overflow: hidden; color: #1d4b8f; font-size: 2rem; font-weight: 800; white-space: nowrap; }
@media (min-width: 52rem) { .mug { grid-template-columns: 1.2fr 1fr; } }

/* Dialog */
dialog { inline-size: min(24rem, 100% - 2rem); padding: 1.5rem; border: 0; border-block-start: 10px solid #1d4b8f; background: #fff; color: inherit; }
dialog::backdrop { background: rgb(51 33 28 / 0.65); }
dialog h2 { margin-block-end: 1rem; }
dialog > button { min-block-size: 44px; padding-inline: 1.5rem; border: 2px solid #33211c; background: none; font-weight: 700; }

/* SignupForm */
.join { padding: 3.5rem 1.25rem; background: #33211c; }
.join form { max-width: 30rem; margin: 0 auto; padding: 2rem 1.75rem; background: #f7efe1; }
.join h2 { margin-block-end: 1.25rem; font-size: 1.875rem; }
.join [role="status"] { max-width: 30rem; margin: 1.25rem auto 0; color: #f7efe1; font-weight: 700; text-align: center; }
.field { margin-block-end: 1rem; }
label { display: block; font-weight: 700; }
input { display: block; inline-size: 100%; margin-block: 0.25rem 0.5rem; padding: 0.625rem 0.75rem; border: 2px solid #7a5f52; border-radius: 0; background: #fff; color: inherit; font: inherit; }
dialog input { margin-block-end: 1.25rem; }
input[dir="ltr"] { text-align: right; }
[aria-invalid="true"] { border-color: #a32020; box-shadow: inset 0 0 0 1px #a32020; }
.hint, .err { font-size: 0.9375rem; }
.hint { color: #6b5146; }
.err { color: #a32020; font-weight: 700; }
~~~

~~~svg public/images/wheel.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 560" preserveAspectRatio="xMidYMax slice"><path fill="#9cc4b2" d="M0 0h720v560H0z"/><path fill="#86b39f" d="M0 0h720v250H0z"/>
<path fill="#6e9c88" d="M40 112h640v12H40zM40 236h640v14H40z"/><g transform="translate(110 112) scale(0.5)"><path fill="#1d4b8f" d="M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z"/></g><g transform="translate(200 112) scale(0.62)"><path fill="#f7efe1" d="M-74-62h148q-6 46-46 56v6h-56v-6q-40-10-46-56z"/></g><g transform="translate(300 112) scale(0.62)"><path fill="none" stroke="#c8693f" stroke-width="13" d="M40-74q40-4 36 28-4 26-40 26"/><path fill="#c8693f" d="M-44-96h88v78q0 18-18 18h-52q-18 0-18-18z"/></g><g transform="translate(400 112) scale(0.52)"><path fill="#f7efe1" d="M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z"/></g><g transform="translate(500 112) scale(0.62)"><path fill="none" stroke="#f0b23e" stroke-width="13" d="M40-74q40-4 36 28-4 26-40 26"/><path fill="#f0b23e" d="M-44-96h88v78q0 18-18 18h-52q-18 0-18-18z"/></g><g transform="translate(612 112) scale(0.62)"><path fill="#1d4b8f" d="M-74-62h148q-6 46-46 56v6h-56v-6q-40-10-46-56z"/></g>
<g transform="translate(112 236) scale(0.62)"><path fill="none" stroke="#f7efe1" stroke-width="13" d="M40-74q40-4 36 28-4 26-40 26"/><path fill="#f7efe1" d="M-44-96h88v78q0 18-18 18h-52q-18 0-18-18z"/></g><g transform="translate(608 236) scale(0.52)"><path fill="#f0b23e" d="M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z"/></g>
<path fill="#6b4232" d="M120 470h480v90H120z"/><path fill="#7f5140" d="M96 446h528v30H96z"/>
<ellipse cx="360" cy="440" rx="176" ry="30" fill="#4a2f26"/><ellipse cx="360" cy="430" rx="176" ry="30" fill="#8b99a3"/><ellipse cx="360" cy="426" rx="150" ry="23" fill="#a9b5bd"/>
<path fill="#c8693f" d="M296 196q64-22 128 0-18 40 4 84 44 40 40 92-6 46-54 56H306q-48-10-54-56-4-52 40-92 22-44 4-84z"/><path fill="#a8522d" d="M424 196q-18 40 4 84 44 40 40 92-6 46-54 56h-44q56-20 58-74 2-44-34-86-20-36 0-80z"/>
<ellipse cx="360" cy="196" rx="64" ry="14" fill="#8f4526"/><path fill="none" stroke="#e08a5e" stroke-width="5" stroke-linecap="round" d="M276 330q60 22 150 6M264 366q70 24 180 6M300 286q40 12 100 4"/>
<path fill="#33211c" d="M0 330q90-30 150 6l40 24-24 44-60-18Q40 400 0 420zM720 330q-90-30-150 6l-40 24 24 44 60-18q66 14 106 34z"/><path fill="#d79b74" d="M172 344l56-18q26-6 36 10l6 34q-2 18-20 18l-40 2-44 8zM548 344l-56-18q-26-6-36 10l-6 34q2 18 20 18l40 2 44 8z"/><path fill="none" stroke="#b97a54" stroke-width="4" stroke-linecap="round" d="M226 346l34 2M226 362l36 2M494 346l-34 2M494 362l-36 2"/></svg>
~~~

~~~svg public/images/mug.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240"><ellipse cx="140" cy="224" rx="104" ry="12" fill="#33211c" opacity=".18"/><path fill="none" stroke="#1d4b8f" stroke-width="24" d="M218 76q58-6 54 46-4 46-60 46"/><path fill="#1d4b8f" d="M46 24h184v164q0 36-36 36H82q-36 0-36-36z"/><path fill="#f7efe1" d="M46 72h184v88H46z"/><ellipse cx="138" cy="24" rx="92" ry="14" fill="#163a70"/></svg>
~~~

~~~svg public/images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#33211c" d="M0 0h40v40H0z"/><g transform="translate(20 34) scale(0.17)"><path fill="#9cc4b2" d="M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z"/></g></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[a11y-tests.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. نزّل المكتبات، واعمل فولدر المكوّنات.** نفس الأوامر في PowerShell و bash:

~~~bash
cd a11y-tests
npm install
mkdir src/components
code .
~~~

**٣. خلّي التطبيق يفتح الأول.** اعمل المكوّنات الأربعة فاضيين (كل واحد بيرجّع [[null]])، وشغّل [[npm run dev]]. هتشوف الصفحة ومكان كل واحد فاضي.

**٤. ابدأ بـ [[IconButton]]: الاختبار الأول، وبعده المكوّن.** اكتب [[getByRole("button", { name: "المفضّلة" })]]، وشغّل [[npm test]] وشوفه بيقع، وبعدها اكتب الزرار لحد ما يعدّي. كده اتأكدت إن الاختبار بيمسك.

**٥. أسامي الكلاسات** اللي [[app.css]] مستنيها: [[icon-btn]] و [[field]] و [[hint]] و [[err]]. الـ Dialog والـ Tabs شكلهم ماشي على العنصر والـ role نفسهم.`,
          done: R`كل الاختبارات خضرا، ولو شلت label أو [[aria-expanded]] أو رجّعت الـ focus غلط بيقع اختبار واحد على الأقل برسالة مفهومة، و [[npx eslint .]] صفر errors. وفي المتصفح: الاسم اللي بتكتبه في النافذة بيظهر على الكوباية.`,
          sol: R`~~~js eslint.config.js
import jsxA11y from "eslint-plugin-jsx-a11y";
import globals from "globals";

export default [
  { ignores: ["dist/"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser },
    },
  },
  jsxA11y.flatConfigs.recommended,
];
~~~

**ليه eslint 9 مش 10:** [[eslint-plugin-jsx-a11y@6.10.2]] (آخر نسخة) بيقبل لحد [[eslint ^9]] بس. [[npm]] هيطلّع تحذير إن 9 «no longer supported». مقبول هنا لحد ما الـ plugin يدعم 10.

~~~js src/setup.js
import "@testing-library/jest-dom/vitest";
import { afterEach, expect } from "vitest";
import { cleanup } from "@testing-library/react";
import axe from "axe-core";

afterEach(cleanup);

// jsdom has no <dialog> methods: just enough to flip "open" and fire "close" like the browser does.
// The real browser also traps focus; that part can only be tested in a browser (Playwright).
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () {
    if (!this.open) return;
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}

// expect(container).toHaveNoA11yViolations(): runs axe and, on failure, names each rule and its first elements
expect.extend({
  async toHaveNoA11yViolations(container) {
    const { violations } = await axe.run(container, {
      rules: {
        "color-contrast": { enabled: false },   // jsdom doesn't draw anything: contrast needs a real browser
        region: { enabled: false },             // a component alone isn't a whole page with landmarks
      },
    });
    return {
      pass: violations.length === 0,
      message: () => "axe لقى مشاكل:\n" + violations.map(v => "- " + v.id + ": " + v.help + "\n    " + v.nodes.slice(0, 3).map(n => n.target.join(" ")).join("\n    ")).join("\n"),
    };
  },
});
~~~

~~~jsx src/components/IconButton.jsx
// a button that shows only an icon: the name comes from label, the icon is hidden from screen readers
export function IconButton({ label, icon, expanded, controls, pressed, onClick }) {
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-pressed={pressed}
      onClick={onClick}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
~~~

~~~jsx src/components/IconButton.test.jsx
import { useState } from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IconButton } from "./IconButton.jsx";

// a tiny menu that uses the button, the way a real header would
function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IconButton label="القايمة" icon="☰" expanded={open} controls="nav" onClick={() => setOpen(!open)} />
      <nav id="nav" aria-label="الأقسام" hidden={!open}><a href="#a">الكورسات</a></nav>
    </>
  );
}

describe("IconButton", () => {
  it("has a name even though it shows only an icon", () => {
    render(<IconButton label="المفضّلة" icon="♥" pressed={false} />);
    expect(screen.getByRole("button", { name: "المفضّلة" })).toHaveAttribute("aria-pressed", "false");
  });

  it("opens and closes the menu, and says so with aria-expanded", async () => {
    const user = userEvent.setup();
    const { container } = render(<Menu />);
    const btn = screen.getByRole("button", { name: "القايمة" });

    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();   // hidden = not in the accessibility tree

    await user.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "الأقسام" })).toBeVisible();
    await expect(container).toHaveNoA11yViolations();

    await user.keyboard("{Enter}");        // the keyboard closes it too (focus is still on the button)
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });
});
~~~

~~~jsx src/components/Dialog.jsx
import { useEffect, useRef } from "react";

// a modal on top of the native <dialog>: the browser traps Tab and closes on Escape;
// we put focus on the first field when it opens, and back on the button that opened it when it closes
export function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
      dialog.querySelector("input, select, textarea, button")?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={() => { onClose(); opener.current?.focus(); }}
      onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); ref.current.close(); } }}
    >
      <h2 id="dialog-title">{title}</h2>
      {children}
      <button type="button" onClick={() => ref.current.close()}>اقفل</button>
    </dialog>
  );
}
~~~

~~~jsx src/components/Dialog.test.jsx
import { useState } from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./Dialog.jsx";

function Page() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <h1>الإعدادات</h1>
      <button type="button" onClick={() => setOpen(true)}>غيّر الاسم</button>
      <Dialog open={open} onClose={() => setOpen(false)} title="الاسم الجديد">
        <label htmlFor="new-name">الاسم</label>
        <input id="new-name" />
      </Dialog>
    </main>
  );
}

describe("Dialog", () => {
  it("puts focus inside when it opens, and back on the button when Escape closes it", async () => {
    const user = userEvent.setup();
    const { container } = render(<Page />);
    const opener = screen.getByRole("button", { name: "غيّر الاسم" });

    await user.click(opener);
    const dialog = screen.getByRole("dialog", { name: "الاسم الجديد" });
    expect(dialog).toHaveAttribute("open");
    expect(screen.getByRole("textbox", { name: "الاسم" })).toHaveFocus();
    await expect(container).toHaveNoA11yViolations();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("does the same with the close button", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByRole("button", { name: "غيّر الاسم" }));
    await user.click(screen.getByRole("button", { name: "اقفل" }));
    expect(screen.getByRole("button", { name: "غيّر الاسم" })).toHaveFocus();
  });
});
~~~

~~~jsx src/components/Tabs.jsx
import { useId, useRef, useState } from "react";

// the APG Tabs pattern: one tab stop (roving tabindex), arrows move between tabs.
// In RTL the next tab is on the left, so ArrowLeft goes forward.
export function Tabs({ label, tabs }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef([]);
  const id = useId();

  function onKeyDown(e) {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl" || e.currentTarget.closest("[dir]")?.dir === "rtl";
    const next = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key];
    let to = null;
    if (next) to = (current + next + tabs.length) % tabs.length;
    if (e.key === "Home") to = 0;
    if (e.key === "End") to = tabs.length - 1;
    if (to === null) return;
    e.preventDefault();
    setCurrent(to);
    refs.current[to].focus();
  }

  return (
    <div className="tabs">
      <div role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button
            key={t.title}
            ref={el => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={id + "-tab-" + i}
            aria-selected={i === current}
            aria-controls={id + "-panel-" + i}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            onKeyDown={onKeyDown}
          >
            {t.title}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.title} role="tabpanel" id={id + "-panel-" + i} aria-labelledby={id + "-tab-" + i} hidden={i !== current} tabIndex={0}>
          {t.body}
        </div>
      ))}
    </div>
  );
}
~~~

~~~jsx src/components/Tabs.test.jsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs } from "./Tabs.jsx";

const tabs = [
  { title: "المواعيد", body: "كل سبت من ٦ لـ ٨." },
  { title: "الأسعار", body: "١٢٠٠ ج للكورس." },
  { title: "المكان", body: "وسط البلد." },
];

describe("Tabs", () => {
  it("one tab is selected and its panel is the only one shown", async () => {
    const { container } = render(<div dir="rtl"><Tabs label="تفاصيل الكورس" tabs={tabs} /></div>);
    expect(screen.getByRole("tablist", { name: "تفاصيل الكورس" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "المواعيد" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "المواعيد" })).toHaveTextContent("كل سبت");
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);    // hidden panels are out of the tree
    await expect(container).toHaveNoA11yViolations();
  });

  it("one Tab stop, then arrows move (ArrowLeft = next in RTL), Home and End", async () => {
    const user = userEvent.setup();
    render(<div dir="rtl"><button>قبل</button><Tabs label="تفاصيل الكورس" tabs={tabs} /></div>);

    await user.click(screen.getByRole("button", { name: "قبل" }));
    await user.tab();
    expect(screen.getByRole("tab", { name: "المواعيد" })).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    const prices = screen.getByRole("tab", { name: "الأسعار" });
    expect(prices).toHaveFocus();
    expect(prices).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "الأسعار" })).toHaveTextContent("١٢٠٠");

    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "المكان" })).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "المواعيد" })).toHaveFocus();

    await user.tab();                       // Tab leaves the tab list and lands on the panel
    expect(screen.getByRole("tabpanel", { name: "المواعيد" })).toHaveFocus();
  });
});
~~~

~~~jsx src/components/SignupForm.jsx
import { useRef, useState } from "react";

const rules = {
  name: v => (v.trim() ? "" : "اكتب اسمك."),
  email: v => (!v ? "اكتب الإيميل." : /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? "" : "الإيميل شكله غلط، مثلًا sara@example.com."),
  password: v => (v.length >= 8 ? "" : "الباسورد ٨ حروف على الأقل."),
};

// each field: a <label>, a hint and an error tied with aria-describedby, aria-invalid when wrong,
// and on submit the focus goes to the first wrong field
export function SignupForm({ onSubmit }) {
  const [errors, setErrors] = useState({});
  const form = useRef(null);

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form.current));
    const found = Object.fromEntries(Object.entries(rules).map(([k, rule]) => [k, rule(data[k] ?? "")]));
    setErrors(found);
    const first = Object.keys(rules).find(k => found[k]);
    if (first) form.current.elements[first].focus();
    else onSubmit(data);
  }

  const field = (name, label, props, hint) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={[hint && name + "-hint", errors[name] && name + "-err"].filter(Boolean).join(" ") || undefined}
        {...props}
      />
      {hint && <p id={name + "-hint"} className="hint">{hint}</p>}
      {errors[name] && <p id={name + "-err"} className="err">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={form} noValidate onSubmit={submit} aria-labelledby="signup-t">
      <h2 id="signup-t">حساب جديد</h2>
      {field("name", "الاسم", { autoComplete: "name" })}
      {field("email", "الإيميل", { type: "email", autoComplete: "email", dir: "ltr" })}
      {field("password", "الباسورد", { type: "password", autoComplete: "new-password", dir: "ltr" }, "٨ حروف على الأقل.")}
      <button type="submit">سجّل</button>
    </form>
  );
}
~~~

~~~jsx src/components/SignupForm.test.jsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignupForm } from "./SignupForm.jsx";

describe("SignupForm", () => {
  it("every field is found by its label, and the hint is read with the password", async () => {
    const { container } = render(<SignupForm onSubmit={() => {}} />);
    expect(screen.getByRole("form", { name: "حساب جديد" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "الاسم" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "الإيميل" })).toBeInTheDocument();
    expect(screen.getByLabelText("الباسورد")).toHaveAccessibleDescription("٨ حروف على الأقل.");
    await expect(container).toHaveNoA11yViolations();
  });

  it("a wrong submit: focus on the first wrong field, and its error is its description", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const { container } = render(<SignupForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole("textbox", { name: "الاسم" }), "سارة");
    await user.type(screen.getByRole("textbox", { name: "الإيميل" }), "sara@");
    await user.click(screen.getByRole("button", { name: "سجّل" }));

    const email = screen.getByRole("textbox", { name: "الإيميل" });
    expect(email).toHaveFocus();
    expect(email).toBeInvalid();
    expect(email).toHaveAccessibleDescription("الإيميل شكله غلط، مثلًا sara@example.com.");
    expect(screen.getByLabelText("الباسورد")).toHaveAccessibleDescription("٨ حروف على الأقل. الباسورد ٨ حروف على الأقل.");
    expect(onSubmit).not.toHaveBeenCalled();
    await expect(container).toHaveNoA11yViolations();
  });

  it("a right submit sends the data", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    await user.type(screen.getByRole("textbox", { name: "الاسم" }), "سارة");
    await user.type(screen.getByRole("textbox", { name: "الإيميل" }), "sara@example.com");
    await user.type(screen.getByLabelText("الباسورد"), "12345678");
    await user.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledWith({ name: "سارة", email: "sara@example.com", password: "12345678" });
  });
});
~~~

ده شكل التطبيق والقايمة مفتوحة، وبعد ما الفورم اتبعت غلط. الصورة ثابتة، والزراير بتشتغل عندك بـ [[npm run dev]]:

~~~view 900 760 التطبيق
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طين: أول كوباية بإيدك</title>
<style>*,:before,:after{box-sizing:border-box}html{scroll-padding-top:5rem}body{color:#33211c;background:#f7efe1;margin:0;font:1.0625rem/1.7 system-ui,Segoe UI,Tahoma,sans-serif}h1,h2,p{margin:0}h1,h2{line-height:1.2}img{max-width:100%;display:block}button{font:inherit}:focus-visible{outline-offset:3px;outline:3px solid #1d4b8f}.top{z-index:5;background:#f7efe1;border-block-end:2px solid #33211c;flex-wrap:wrap;align-items:center;gap:.5rem;padding:.625rem max(1.25rem,50% - 35rem);display:flex;position:sticky;top:0}.logo{color:inherit;align-items:center;gap:.625rem;margin-inline-end:auto;font-size:1.25rem;font-weight:800;text-decoration:none;display:flex}.top nav{flex-basis:100%;gap:1.5rem;padding-block:.375rem;display:flex}.top nav[hidden]{display:none}.top nav a{color:#1d4b8f;font-weight:700}.icon-btn{block-size:44px;inline-size:44px;color:inherit;background:0 0;border:0;border-radius:50%;place-items:center;padding:0;display:grid}.icon-btn>span{display:grid}.icon-btn:hover{background:#ead9bd}.icon-btn[aria-pressed=true]{color:#b3401a}.icon-btn[aria-expanded=true]{color:#f7efe1;background:#33211c}.hero{background:#9cc4b2;display:grid}.hero img{object-fit:cover;block-size:100%;max-block-size:40rem;inline-size:100%}.about{padding:2.5rem 1.25rem}.about h1{font-size:clamp(2.25rem,1.3rem + 3.6vw,4rem);font-weight:800}.about>p{margin-block:1rem 1.75rem}@media (width>=56rem){.hero{grid-template-columns:1fr 1.1fr}.hero img{order:1}.about{align-self:center;padding-inline:max(1.25rem,50vw - 35rem) 3rem}}[role=tablist]{display:flex}[role=tab]{color:#33211c;background:#7fae9a;border:0;flex:1;padding:.625rem .75rem;font-weight:600}[role=tab][aria-selected=true]{background:#f7efe1;font-weight:800;box-shadow:inset 0 4px #1d4b8f}[role=tabpanel]{background:#f7efe1;min-block-size:6.5rem;padding:1.125rem 1.25rem}.mug{align-items:center;gap:2rem 4rem;max-width:72.5rem;margin:0 auto;padding:3.5rem 1.25rem;display:grid}.mug h2{font-size:clamp(1.75rem,1.3rem + 1.6vw,2.5rem)}.main,form>button{color:#fff;background:#1d4b8f;border:0;margin-block-start:1.25rem;padding:.75rem 1.75rem;font-weight:700}.cup{aspect-ratio:5/4;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 240'%3E%3Cellipse cx='140' cy='224' rx='104' ry='12' fill='%2333211c' opacity='.18'/%3E%3Cpath fill='none' stroke='%231d4b8f' stroke-width='24' d='M218 76q58-6 54 46-4 46-60 46'/%3E%3Cpath fill='%231d4b8f' d='M46 24h184v164q0 36-36 36H82q-36 0-36-36z'/%3E%3Cpath fill='%23f7efe1' d='M46 72h184v88H46z'/%3E%3Cellipse cx='138' cy='24' rx='92' ry='14' fill='%23163a70'/%3E%3C/svg%3E") 50%/contain no-repeat;justify-self:center;place-items:center;inline-size:min(22rem,100%);padding-inline-start:8%;display:grid}.cup span{color:#1d4b8f;white-space:nowrap;max-inline-size:11.5rem;margin-block-start:-3%;font-size:2rem;font-weight:800;overflow:hidden;translate:-12%}@media (width>=52rem){.mug{grid-template-columns:1.2fr 1fr}}dialog{inline-size:min(24rem,100% - 2rem);color:inherit;background:#fff;border:0;border-block-start:10px solid #1d4b8f;padding:1.5rem}dialog::backdrop{background:#33211ca6}dialog h2{margin-block-end:1rem}dialog>button{background:0 0;border:2px solid #33211c;min-block-size:44px;padding-inline:1.5rem;font-weight:700}.join{background:#33211c;padding:3.5rem 1.25rem}.join form{background:#f7efe1;max-width:30rem;margin:0 auto;padding:2rem 1.75rem}.join h2{margin-block-end:1.25rem;font-size:1.875rem}.join [role=status]{color:#f7efe1;text-align:center;max-width:30rem;margin:1.25rem auto 0;font-weight:700}.field{margin-block-end:1rem}label{font-weight:700;display:block}input{inline-size:100%;color:inherit;font:inherit;background:#fff;border:2px solid #7a5f52;border-radius:0;margin-block:.25rem .5rem;padding:.625rem .75rem;display:block}dialog input{margin-block-end:1.25rem}input[dir=ltr]{text-align:right}[aria-invalid=true]{border-color:#a32020;box-shadow:inset 0 0 0 1px #a32020}.hint,.err{font-size:.9375rem}.hint{color:#6b5146}.err{color:#a32020;font-weight:700}</style>
</head>
<body>
<div id="root"><header class="top"><a class="logo" href="#top"><img alt="" width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%2333211c' d='M0 0h40v40H0z'/%3E%3Cg transform='translate(20 34) scale(0.17)'%3E%3Cpath fill='%239cc4b2' d='M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z'/%3E%3C/g%3E%3C/svg%3E"> طين</a><button type="button" class="icon-btn" aria-label="المفضّلة" aria-pressed="false"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M12 20.500L4 12.600a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"></path></svg></span></button><button type="button" class="icon-btn" aria-label="القايمة" aria-expanded="true" aria-controls="nav"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"></path></svg></span></button><nav id="nav" aria-label="الأقسام"><a href="#course">الكورس</a><a href="#mug">كوبايتك</a><a href="#join">احجز</a></nav></header><main id="top"><section class="hero" id="course"><img alt="إيدين بتشكّل فازة على دولاب الفخار" width="720" height="560" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 560' preserveAspectRatio='xMidYMax slice'%3E%3Cpath fill='%239cc4b2' d='M0 0h720v560H0z'/%3E%3Cpath fill='%2386b39f' d='M0 0h720v250H0z'/%3E%0A%3Cpath fill='%236e9c88' d='M40 112h640v12H40zM40 236h640v14H40z'/%3E%3Cg transform='translate(110 112) scale(0.5)'%3E%3Cpath fill='%231d4b8f' d='M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z'/%3E%3C/g%3E%3Cg transform='translate(200 112) scale(0.62)'%3E%3Cpath fill='%23f7efe1' d='M-74-62h148q-6 46-46 56v6h-56v-6q-40-10-46-56z'/%3E%3C/g%3E%3Cg transform='translate(300 112) scale(0.62)'%3E%3Cpath fill='none' stroke='%23c8693f' stroke-width='13' d='M40-74q40-4 36 28-4 26-40 26'/%3E%3Cpath fill='%23c8693f' d='M-44-96h88v78q0 18-18 18h-52q-18 0-18-18z'/%3E%3C/g%3E%3Cg transform='translate(400 112) scale(0.52)'%3E%3Cpath fill='%23f7efe1' d='M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z'/%3E%3C/g%3E%3Cg transform='translate(500 112) scale(0.62)'%3E%3Cpath fill='none' stroke='%23f0b23e' stroke-width='13' d='M40-74q40-4 36 28-4 26-40 26'/%3E%3Cpath fill='%23f0b23e' d='M-44-96h88v78q0 18-18 18h-52q-18 0-18-18z'/%3E%3C/g%3E%3Cg transform='translate(612 112) scale(0.62)'%3E%3Cpath fill='%231d4b8f' d='M-74-62h148q-6 46-46 56v6h-56v-6q-40-10-46-56z'/%3E%3C/g%3E%0A%3Cg transform='translate(112 236) scale(0.62)'%3E%3Cpath fill='none' stroke='%23f7efe1' stroke-width='13' d='M40-74q40-4 36 28-4 26-40 26'/%3E%3Cpath fill='%23f7efe1' d='M-44-96h88v78q0 18-18 18h-52q-18 0-18-18z'/%3E%3C/g%3E%3Cg transform='translate(608 236) scale(0.52)'%3E%3Cpath fill='%23f0b23e' d='M-26-150h52q-8 24 10 46 38 28 38 62 0 30-26 42h-96q-26-12-26-42 0-34 38-62 18-22 10-46z'/%3E%3C/g%3E%0A%3Cpath fill='%236b4232' d='M120 470h480v90H120z'/%3E%3Cpath fill='%237f5140' d='M96 446h528v30H96z'/%3E%0A%3Cellipse cx='360' cy='440' rx='176' ry='30' fill='%234a2f26'/%3E%3Cellipse cx='360' cy='430' rx='176' ry='30' fill='%238b99a3'/%3E%3Cellipse cx='360' cy='426' rx='150' ry='23' fill='%23a9b5bd'/%3E%0A%3Cpath fill='%23c8693f' d='M296 196q64-22 128 0-18 40 4 84 44 40 40 92-6 46-54 56H306q-48-10-54-56-4-52 40-92 22-44 4-84z'/%3E%3Cpath fill='%23a8522d' d='M424 196q-18 40 4 84 44 40 40 92-6 46-54 56h-44q56-20 58-74 2-44-34-86-20-36 0-80z'/%3E%0A%3Cellipse cx='360' cy='196' rx='64' ry='14' fill='%238f4526'/%3E%3Cpath fill='none' stroke='%23e08a5e' stroke-width='5' stroke-linecap='round' d='M276 330q60 22 150 6M264 366q70 24 180 6M300 286q40 12 100 4'/%3E%0A%3Cpath fill='%2333211c' d='M0 330q90-30 150 6l40 24-24 44-60-18Q40 400 0 420zM720 330q-90-30-150 6l-40 24 24 44 60-18q66 14 106 34z'/%3E%3Cpath fill='%23d79b74' d='M172 344l56-18q26-6 36 10l6 34q-2 18-20 18l-40 2-44 8zM548 344l-56-18q-26-6-36 10l-6 34q2 18 20 18l40 2 44 8z'/%3E%3Cpath fill='none' stroke='%23b97a54' stroke-width='4' stroke-linecap='round' d='M226 346l34 2M226 362l36 2M494 346l-34 2M494 362l-36 2'/%3E%3C/svg%3E"><div class="about"><h1>أول كوباية بإيدك</h1><p>٦ أسابيع على الدولاب. هتطلع بكوباية وطبق وفازة، وحاجة واحدة منهم أكيد معووجة.</p><div class="tabs"><div role="tablist" aria-label="تفاصيل الكورس"><button type="button" role="tab" id="_r_0_-tab-0" aria-selected="false" aria-controls="_r_0_-panel-0" tabindex="-1">المواعيد</button><button type="button" role="tab" id="_r_0_-tab-1" aria-selected="false" aria-controls="_r_0_-panel-1" tabindex="-1">الأسعار</button><button type="button" role="tab" id="_r_0_-tab-2" aria-selected="true" aria-controls="_r_0_-panel-2" tabindex="0">المكان</button></div><div role="tabpanel" id="_r_0_-panel-0" aria-labelledby="_r_0_-tab-0" tabindex="0" hidden="">كل سبت من ٦ لـ ٨ بالليل، ٦ أسابيع. لو فاتك يوم، عوّضه الحد.</div><div role="tabpanel" id="_r_0_-panel-1" aria-labelledby="_r_0_-tab-1" tabindex="0" hidden="">١٢٠٠ ج للكورس: الطين والألوان والفرن علينا.</div><div role="tabpanel" id="_r_0_-panel-2" aria-labelledby="_r_0_-tab-2" tabindex="0">وسط البلد، الدور الأرضي. فيه ركنة للعجل.</div></div></div></section><section class="mug" id="mug"><div><h2>الكوباية هيتكتب عليها إيه؟</h2><p>بنكتبه بالكوبالت الأزرق قبل الفرن، فمش هيتمسح.</p><button type="button" class="main">غيّر الاسم</button><dialog aria-labelledby="dialog-title"><h2 id="dialog-title">الاسم الجديد</h2><label for="new-name">الاسم</label><input id="new-name" maxlength="10" autocomplete="off" value="ليلى" style=""><button type="button">اقفل</button></dialog></div><p class="cup"><span>ليلى</span></p></section><section class="join" id="join"><form novalidate="" aria-labelledby="signup-t"><h2 id="signup-t">حساب جديد</h2><div class="field"><label for="name">الاسم</label><input id="name" autocomplete="name" name="name" style="" value="سارة"></div><div class="field"><label for="email">الإيميل</label><input id="email" autocomplete="email" dir="ltr" type="email" name="email" style="" aria-invalid="true" aria-describedby="email-err" value="sara@"><p id="email-err" class="err">الإيميل شكله غلط، مثلًا sara@example.com.</p></div><div class="field"><label for="password">الباسورد</label><input id="password" aria-describedby="password-hint password-err" autocomplete="new-password" dir="ltr" type="password" name="password" style="" aria-invalid="true"><p id="password-hint" class="hint">٨ حروف على الأقل.</p><p id="password-err" class="err">الباسورد ٨ حروف على الأقل.</p></div><button type="submit">سجّل</button></form><p role="status"></p></section></main></div>
</body>
</html>
~~~

**كل اختبار بيجيب العناصر زي ما المستخدم بيلاقيها:** [[getByRole("button", { name: "القايمة" })]] مش [[querySelector(".icon-btn")]]. لو الاسم اتشال، الاختبار مش هيلاقي الزرار. يعني البحث نفسه هو الاختبار.

**[[toHaveNoA11yViolations]]:** matcher عملناه في [[setup.js]]. لو وقع بيطبع كل rule وأول عناصرها بدل «expected [] to equal [...]». وفيه قاعدتين مقفولين: [[color-contrast]] لأن jsdom مبيرسمش فمفيش ألوان يقيسها، و [[region]] لأن مكوّن لوحده مش صفحة.

**[[toHaveAccessibleDescription]]:** بيتأكد إن رسالة الغلط **مربوطة** بالخانة بـ [[aria-describedby]]، مش بس ظاهرة جنبها.

**تلات فخاخ:**

- **jsdom مفيهوش [[showModal()]]:** بتقع بـ «showModal is not a function». [[setup.js]] فيه بديل صغير بيقلب [[open]] بس. حبس الـ Tab جوه النافذة **مبيتختبرش في jsdom**: ده محتاج متصفح حقيقي (مشروع «بوابة a11y» تحت).
- **[[onKeyDown]] على الـ [[tablist]]:** jsx-a11y بيرفضها: «Elements with the 'tablist' interactive role must be focusable». مكانها كل [[tab]]، لأنه اللي عليه الـ focus فعلًا.
- **الإيميل بيتقلب في RTL:** «sara@» بتبان «@sara». خانات الإيميل والباسورد محتاجة [[dir="ltr"]]. مفيش ولا اختبار كان هيقولك: دي اتشافت بالعين.

~~~text npx vitest run && npx eslint .
 Test Files  4 passed (4)
      Tests  9 passed (9)
npx eslint .  →  (مفيش ولا سطر) exit 0
~~~

**اتكسرت ٦ حاجات، كل واحدة لوحدها:**

| اللي اتكسر | وقع كام | الرسالة |
|---|---|---|
| [[<label>]] بقت [[<span>]] | 3 | Unable to find an accessible element with the role "textbox" and name "الاسم" |
| [[aria-expanded]] اتشالت | 1 | expect(element).toHaveAttribute("aria-expanded", "false") |
| الـ focus مبيرجعش بعد القفل | 2 | expect(element).toHaveFocus() |
| رسالة الغلط مش مربوطة | 1 | expect(element).toHaveAccessibleDescription() |
| السهم الشمال بيرجع لورا في RTL | 1 | expect(element).toHaveFocus() |
| كل الـ panels ظاهرين | 1 | expected [ …(3) ] to have a length of 1 but got 3 |

**والتطبيق نفسه بالكيبورد في Chrome 159:**

| الحركة | النتيجة |
|---|---|
| Enter على القايمة | [[aria-expanded="true"]]، واللينكات ظهرت |
| ← على «المواعيد»، وبعدها End | «الأسعار»، وبعدها «المكان» |
| Enter على «غيّر الاسم» | الـ focus في خانة الاسم |
| Tab ٥ مرات جوه النافذة | «اقفل»، والمتصفح، والخانة، و «اقفل»، والمتصفح. مفيش عنصر من الصفحة اللي ورا |
| Escape | الـ focus رجع على «غيّر الاسم»، والكوباية مكتوب عليها «ليلى» |
| Enter في الفورم والإيميل «sara@» | الـ focus على الإيميل، ورسالتين |

axe في المتصفح على الصفحة، والقايمة مفتوحة، والنافذة، والفورم بالغلطات: صفر.

**اللي متجربش هنا:** قارئ شاشة حقيقي.` },
        { lvl: "كبير",
          dir: "a11y-gate",
          t: R`بوابة a11y في الـ CI`,
          pic: "a11y-gate",
          what: R`«نَفَس» يوجا في الجنينة (متخيل): ٣ صفحات بـ hash router. الموقع جاهز وسليم، والمطلوب إنه يفضل سليم. اعمل بوابة: workflow في GitHub Actions بيشغّل Playwright على كل الصفحات اللي في [[pages.json]]، ولكل صفحة:
• axe بقواعد WCAG 2.2 AA، وفحص تباين بتحسبه انت.
• اختبار كيبورد بيمشي بـ Tab ويحفظ ترتيب العناصر ويقارنه بـ snapshot.
واختبار لتغيير الصفحة: الـ title اتغير والـ focus على [[h1]]. النتايج بتطلع تقرير HTML كـ artifact، وفيه ملف استثناءات لكل واحد سبب وتاريخ انتهاء. ولو موقعك فيه خطوة build، بتتحط قبل الاختبارات. بيجمع الوحدة كلها مع وحدة Accessibility.`,
          tree: R`a11y-gate/ | فولدر المشروع
  package.json | الأوامر والمكتبتين. جاهز
  serve.mjs | سيرفر ملفات صغير. جاهز | الاختبارات محتاجة عنوان تفتحه، وده بيشتغل من غير مكتبات
  playwright.config.js | إعدادات الاختبارات. انت اللي بتكتبه
  pages.json | لستة الصفحات. انت اللي بتكتبه | لوحده عشان تزوّد صفحة بسطر من غير ما تلمس كود
  a11y-exceptions.json | المشاكل المعروفة، بسبب وتاريخ. انت اللي بتكتبه
  site/ | الموقع نفسه. جاهز | معزول عن أدوات الفحص، فاللي بيترفع للناس هو الفولدر ده بس
    index.html | الهيدر والتلات صفحات كـ template
    css/ | الشكل
      style.css | شكل الموقع
    js/ | السكربت
      app.js | الـ router: بيبدّل الصفحة والـ title والـ focus
    images/ | الرسومات
      garden.svg | الجنينة وقت الشروق
      sit.svg | وضعية القعدة
      tree.svg | وضعية الشجرة
      warrior.svg | وضعية المحارب
      logo.svg | اللوجو
  tests/ | الاختبارات
    a11y.spec.js | الـ ١١ اختبار. انت اللي بتكتبه
    __snapshots__/ | ترتيب الـ Tab لكل صفحة. بيكتبه Playwright | بيتعمله commit: هو ده «الصح» اللي كل PR بيتقارن بيه
  .github/ | إعدادات GitHub
    workflows/ | اللي بيتشغّل لوحده | GitHub بيدوّر هنا بالاسم ده بالظبط
      a11y.yml | البوابة. انت اللي بتكتبه`,
          ready: R`الموقع كامل، والسيرفر، و [[package.json]]. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "a11y-gate",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "playwright test",
    "test:update": "playwright test --update-snapshots",
    "serve": "node serve.mjs site 4173"
  },
  "devDependencies": {
    "@axe-core/playwright": "4.14.1",
    "@playwright/test": "1.66.1"
  }
}
~~~

~~~js serve.mjs
// node serve.mjs [dir] [port]: a static server with no packages, for Playwright's webServer
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] || "site");
const port = Number(process.argv[3] || 4173);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  let file = path.join(root, decodeURIComponent(url.pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }      // no ../ out of the folder
  if (file.endsWith(path.sep)) file = path.join(file, "index.html");
  try {
    const body = await fs.readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
}).listen(port, () => console.log("http://localhost:" + port));
~~~

~~~html site/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نَفَس: يوجا في الجنينة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
<script src="js/app.js" defer></script>
</head>
<body>
<a class="skip" href="#main">اتخطى للمحتوى</a>
<header class="header">
  <a class="logo" href="#/"><img src="images/logo.svg" alt="" width="36" height="36"> نَفَس</a>
  <nav aria-label="الأقسام">
    <ul>
      <li><a href="#/">الرئيسية</a></li>
      <li><a href="#/classes">الحصص</a></li>
      <li><a href="#/contact">تواصل</a></li>
    </ul>
  </nav>
</header>
<main id="main"></main>
<footer class="footer"><p>نَفَس، موقع متخيل. الجنينة بتفتح ٦ ونص الصبح.</p></footer>

<template id="page-home" data-title="نَفَس: يوجا في الجنينة">
  <div class="intro">
    <h1 tabindex="-1">يوجا الصبح في الجنينة</h1>
    <div>
      <p class="lead">حصص صغيرة، ٨ أشخاص بالكتير، والمات علينا.</p>
      <p><a class="btn" href="#/classes">شوف المواعيد</a></p>
    </div>
  </div>
  <img class="wide" src="images/garden.svg" alt="تلات أشخاص قاعدين على مات جنب شجرة وقت الشروق" width="1200" height="520">
  <section class="facts" aria-labelledby="facts-t">
    <h2 id="facts-t">أول مرة؟</h2>
    <ol>
      <li><strong>قبلها بساعة</strong> فطار خفيف ومية كفاية.</li>
      <li><strong>البس مريح</strong> مش محتاج لبس مخصوص ولا جزمة.</li>
      <li><strong>تعالى ٧ إلا عشرة</strong> نختار مكانك في الضل.</li>
    </ol>
  </section>
</template>

<template id="page-classes" data-title="الحصص: نَفَس">
  <div class="intro"><h1 tabindex="-1">الحصص</h1><p class="lead">تلات مواعيد في الأسبوع، وأول حصة ببلاش.</p></div>
  <ul class="cards">
    <li class="card"><img src="images/sit.svg" alt="" width="260" height="220"><div><h2>مبتدئين</h2><p>القعدة، والنفس، وأول ٦ حركات.</p><p class="muted">السبت ٧ الصبح، ١٥٠ ج</p></div></li>
    <li class="card"><img src="images/tree.svg" alt="" width="260" height="220"><div><h2>تنفّس وتأمل</h2><p>حركة قليلة، وتركيز، وتوازن.</p><p class="muted">التلات ٧ الصبح، ١٢٠ ج</p></div></li>
    <li class="card"><img src="images/warrior.svg" alt="" width="260" height="220"><div><h2>متوسط</h2><p>حركات واقفة ورا بعض من غير راحة.</p><p class="muted">الخميس ٨ الصبح، ١٨٠ ج</p></div></li>
  </ul>
</template>

<template id="page-contact" data-title="تواصل: نَفَس">
  <div class="intro"><h1 tabindex="-1">تواصل</h1><p class="lead">سيب رقمك، وهنكلّمك قبل الحصة بيوم.</p></div>
  <div class="talk">
    <form class="form" novalidate>
      <label for="name">الاسم</label>
      <input id="name" name="name" autocomplete="name">
      <label for="phone">الموبايل</label>
      <input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr">
      <button type="submit">ابعت</button>
    </form>
    <div class="where"><h2>المكان</h2><p>الجنينة الكبيرة، الباب الشرقي، تحت شجرة الكافور.</p><p>ركنة العجل جنب الباب.</p></div>
  </div>
</template>
</body>
</html>
~~~

~~~css site/css/style.css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1.0625rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; color: #12372a; background: #fff6ec; }
h1, h2, p, ul, ol { margin: 0; }
h1, h2 { line-height: 1.2; }
img { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid #b3401a; outline-offset: 3px; }
h1:focus { outline: none; }                    /* the heading gets focus from the router, not from the reader */
h1:focus-visible { outline: 3px solid #b3401a; }
.skip { position: absolute; inset-inline-start: 1rem; top: -10rem; z-index: 2; padding: 0.5rem 1rem; background: #fff; color: #12372a; }
.skip:focus { top: 1rem; }

.header { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.5rem; padding: 0.75rem max(1.25rem, (100% - 70rem) / 2); background: #12372a; color: #fff; }
.header a { color: #fff; }
.header :focus-visible { outline-color: #ff9b54; }
.logo { display: flex; align-items: center; gap: 0.625rem; font-weight: 800; font-size: 1.25rem; text-decoration: none; }
nav { margin-inline-start: auto; }
nav ul { display: flex; gap: 1.5rem; padding: 0; list-style: none; }
nav a { text-decoration: none; }
nav [aria-current="page"] { font-weight: 700; text-decoration: underline #ff9b54 3px; text-underline-offset: 0.4em; }

.intro { display: grid; gap: 1rem 3rem; align-items: end; padding: 2.5rem max(1.25rem, (100% - 70rem) / 2) 2rem; }
.intro h1 { font-size: clamp(2.25rem, 1.3rem + 3.6vw, 4rem); font-weight: 800; }
.lead { font-size: 1.1875rem; }
.btn { display: inline-block; margin-block-start: 1rem; padding: 0.7rem 1.75rem; border-radius: 999px; background: #12372a; color: #fff; text-decoration: none; font-weight: 700; }
@media (min-width: 52rem) { .intro { grid-template-columns: 1.3fr 1fr; } }
.wide { inline-size: 100%; min-block-size: 18rem; max-block-size: 32.5rem; object-fit: cover; object-position: 22% 100%; }

.facts { padding: 3rem max(1.25rem, (100% - 70rem) / 2); }
.facts h2 { font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2rem); }
.facts ol { display: grid; gap: 1.5rem 2.5rem; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); margin-block-start: 1.25rem; padding: 0; list-style: none; counter-reset: n; }
.facts li { padding-block-start: 0.75rem; border-block-start: 4px solid #ff9b54; }
.facts strong { display: block; font-size: 1.1875rem; }

.cards { display: grid; gap: 1rem; max-width: 72.5rem; margin: 0 auto; padding: 0 1.25rem 4rem; list-style: none; }
.card { display: grid; background: #fff; }
.card img { inline-size: 100%; object-fit: cover; }
.card > div { padding: 1.25rem 1.5rem; }
.card h2 { font-size: 1.5rem; }
.muted { margin-block-start: 0.5rem; color: #57534e; font-weight: 600; }
@media (min-width: 40rem) { .card { grid-template-columns: 16rem 1fr; align-items: center; } .card img { block-size: 100%; } }

.talk { display: grid; gap: 2.5rem; max-width: 72.5rem; margin: 0 auto; padding: 0 1.25rem 4rem; }
.form { display: grid; gap: 0.3rem; padding: 1.75rem; background: #fff; }
.form label { font-weight: 700; }
.form input { margin-block-end: 0.875rem; padding: 0.625rem 0.75rem; border: 2px solid #78716c; border-radius: 0.5rem; font: inherit; text-align: right; }
.form button { justify-self: start; padding: 0.7rem 2rem; border: 0; border-radius: 999px; background: #12372a; color: #fff; font: inherit; font-weight: 700; }
.where { align-self: stretch; padding: 1.75rem; background: #ffd0a3; }
.where h2 { margin-block-end: 0.5rem; }
@media (min-width: 52rem) { .talk { grid-template-columns: 1.3fr 1fr; } }
.footer { padding: 1.25rem; background: #12372a; color: #fff; text-align: center; }
~~~

~~~js site/js/app.js
// a tiny hash router: #/classes shows <template id="page-classes">.
// After every change: a new <title>, and focus on the new <h1> so a screen reader reads where you are.
const main = document.getElementById("main");
let first = true;

function show() {
  const name = location.hash.replace(/^#\/?/, "") || "home";
  const tpl = document.getElementById("page-" + name) || document.getElementById("page-home");
  main.replaceChildren(tpl.content.cloneNode(true));
  document.title = tpl.dataset.title;
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href") === "#/" + (name === "home" ? "" : name)) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (!first) main.querySelector("h1").focus();   // not on the first load: the page starts at the top as usual
  first = false;
}

addEventListener("hashchange", show);
show();
~~~

~~~svg site/images/garden.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice"><path fill="#ffe3c7" d="M0 0h1200v520H0z"/><path fill="#ffd0a3" d="M0 190h1200v330H0z"/><circle cx="470" cy="270" r="118" fill="#ff9b54"/><circle cx="470" cy="270" r="160" fill="#ff9b54" opacity=".22"/>
<path fill="#8db596" d="M0 330Q160 230 330 310T700 300T1000 290T1200 320V520H0z"/><path fill="#4f8a68" d="M0 390Q220 320 460 372T880 360T1200 380V520H0z"/><path fill="#2f6b4c" d="M0 430Q300 390 600 420T1200 416V520H0z"/>
<path fill="#5b3a26" d="M912 440c26-80 18-150-10-232l26-6 24 80 34-60 20 12-42 92c-4 50 6 84 26 114z"/>
<circle cx="850" cy="150" r="82" fill="#1f5a3e"/><circle cx="950" cy="96" r="100" fill="#2a7350"/><circle cx="1060" cy="150" r="90" fill="#1f5a3e"/><circle cx="900" cy="210" r="60" fill="#2a7350"/><circle cx="1010" cy="210" r="64" fill="#3a8a62"/><circle cx="960" cy="150" r="60" fill="#3a8a62"/><circle cx="1090" cy="100" r="46" fill="#3a8a62"/>
<g transform="translate(170 462) scale(1.02)"><path fill="#f3c14b" d="M-92 -10h184l16 16H-108z"/><path fill="none" stroke="#e4572e" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" d="M-44-22Q-10-34 40-14M44-22Q10-34-40-14"/><path fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#e4572e" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#a9663f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M-14-96Q-50-74-48-36M14-96Q50-74 48-36"/><path fill="#a9663f" d="M-8-124h16v22H-8z"/><circle cy="-136" r="21" fill="#a9663f"/><path fill="#2a1a14" d="M-22-136a22 22 0 0 1 44 0q-10-12-22-12t-22 12z"/><circle cy="-164" r="10" fill="#2a1a14"/></g><g transform="translate(400 476) scale(1.12)"><path fill="#e98aa0" d="M-92 -10h184l16 16H-108z"/><path fill="none" stroke="#2b59a6" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" d="M-44-22Q-10-34 40-14M44-22Q10-34-40-14"/><path fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#2b59a6" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#e0ac84" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M-14-96Q-50-74-48-36M14-96Q50-74 48-36"/><path fill="#e0ac84" d="M-8-124h16v22H-8z"/><circle cy="-136" r="21" fill="#e0ac84"/><path fill="#5a2f1c" d="M-22-136a22 22 0 0 1 44 0q-10-12-22-12t-22 12z"/><circle cy="-164" r="10" fill="#5a2f1c"/></g><g transform="translate(632 464) scale(1.02)"><path fill="#7fc3c9" d="M-92 -10h184l16 16H-108z"/><path fill="none" stroke="#f3c14b" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" d="M-44-22Q-10-34 40-14M44-22Q10-34-40-14"/><path fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#f3c14b" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#7c4a2d" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M-14-96Q-50-74-48-36M14-96Q50-74 48-36"/><path fill="#7c4a2d" d="M-8-124h16v22H-8z"/><circle cy="-136" r="21" fill="#7c4a2d"/><path fill="#1b1311" d="M-22-136a22 22 0 0 1 44 0q-10-12-22-12t-22 12z"/><circle cy="-164" r="10" fill="#1b1311"/></g>
<path fill="#1f5a3e" d="M40 520q8-44-10-60 24 10 22 40 8-30 26-34-14 22-12 54zM760 520q8-44-10-60 24 10 22 40 8-30 26-34-14 22-12 54zM1130 520q8-44-10-60 24 10 22 40 8-30 26-34-14 22-12 54z"/></svg>
~~~

~~~svg site/images/sit.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 220"><path fill="#ffe3c7" d="M0 0h260v220H0z"/><circle cx="130" cy="96" r="74" fill="#ff9b54"/><path fill="#2f6b4c" d="M0 176h260v44H0z"/><g transform="translate(130 200) scale(1)"><path fill="#e98aa0" d="M-92 -10h184l16 16H-108z"/><path fill="none" stroke="#2b59a6" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" d="M-44-22Q-10-34 40-14M44-22Q10-34-40-14"/><path fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#2b59a6" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" d="M0-34V-84"/><path fill="none" stroke="#e0ac84" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M-14-96Q-50-74-48-36M14-96Q50-74 48-36"/><path fill="#e0ac84" d="M-8-124h16v22H-8z"/><circle cy="-136" r="21" fill="#e0ac84"/><path fill="#5a2f1c" d="M-22-136a22 22 0 0 1 44 0q-10-12-22-12t-22 12z"/><circle cy="-164" r="10" fill="#5a2f1c"/></g></svg>
~~~

~~~svg site/images/tree.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 220"><path fill="#cfe5d3" d="M0 0h260v220H0z"/><path fill="#8db596" d="M0 130q70-50 140-10t120 0v100H0z"/><path fill="#2f6b4c" d="M0 176h260v44H0z"/><g transform="translate(130 202) scale(0.76)"><path fill="#f3c14b" d="M-92 -10h184l16 16H-108z"/><path fill="none" stroke="#12372a" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" d="M0-96V-10"/><path fill="none" stroke="#12372a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M2-94Q46-84 48-62Q38-48 10-46"/><path fill="none" stroke="#e4572e" stroke-width="38" stroke-linecap="round" stroke-linejoin="round" d="M0-110V-158"/><path fill="none" stroke="#a9663f" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="M-14-170Q-46-206-6-246M14-170Q46-206 6-246"/><path fill="#a9663f" d="M-8-196h16v24H-8z"/><circle cy="-204" r="20" fill="#a9663f"/><path fill="#2a1a14" d="M-21-204a21 21 0 0 1 42 0q-10-12-21-12t-21 12z"/></g></svg>
~~~

~~~svg site/images/warrior.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 220"><path fill="#ffd0a3" d="M0 0h260v220H0z"/><circle cx="208" cy="58" r="32" fill="#ff9b54"/><path fill="#2f6b4c" d="M0 176h260v44H0z"/><g transform="translate(130 202) scale(0.86)"><path fill="#7fc3c9" d="M-92 -10h184l16 16H-108z"/><path fill="none" stroke="#12372a" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" d="M0-78L-62-66L-64-10M0-78L84-10"/><path fill="none" stroke="#f3c14b" stroke-width="38" stroke-linecap="round" stroke-linejoin="round" d="M0-86V-140"/><path fill="none" stroke="#7c4a2d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="M-104-146H104"/><path fill="#7c4a2d" d="M-8-176h16v22H-8z"/><circle cy="-188" r="20" fill="#7c4a2d"/><path fill="#1b1311" d="M-21-186a21 21 0 1 1 42 0q4 24 8 34h-14q-4-30-15-32t-21-2z"/></g></svg>
~~~

~~~svg site/images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#ffe3c7" d="M0 0h40v40H0z"/><circle cx="20" cy="20" r="11" fill="#ff9b54"/><path fill="none" stroke="#12372a" stroke-width="3.4" stroke-linecap="round" d="M4 27q5-6 10.500 0t10.700 0t10.800 0"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[a11y-gate.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. نزّل المكتبات وافتح الموقع.** نفس الأوامر في PowerShell و bash:

~~~bash
cd a11y-gate
npm install
npm run serve
~~~

افتح [[http://localhost:4173]] واتفرّج على التلات صفحات، وبعدها اقفله بـ [[Ctrl+C]]: Playwright بيشغّل السيرفر لوحده.

**٣. اعمل الفولدرات:**

~~~powershell
mkdir tests
mkdir .github/workflows
code .
~~~

~~~bash
mkdir tests
mkdir -p .github/workflows
code .
~~~

**٤. ابدأ باختبار واحد على صفحة واحدة:** axe على الرئيسية. لما يعدّي، شيل [[alt]] من الصورة وشوفه بيقع. بعدها لفّ على [[pages.json]]، وزوّد باقي الاختبارات واحد واحد، وكل واحد اكسر حاجة قدامه.

**٥. الـ workflow في الآخر.** مش هينفع تصلّح اختبارات من خلال الـ CI: كل محاولة دقايق.`,
          done: R`PR بيشيل [[alt]] من صورة بيقع والتقرير بيقول الصفحة والعنصر، و PR بيغيّر ترتيب الـ Tab بيقع على الـ snapshot، والاستثناء اللي تاريخه عدّى بيوقّع الـ CI لوحده، والـ workflow بيتشغّل تاني على نفس الـ commit بنفس النتيجة.`,
          ext: R`زوّد فحص بالثيم الغامق و [[prefers-reduced-motion]]، واطبع ملخص في تعليق على الـ PR (عدد المشاكل قبل وبعد)، وخلّيه يفحص الصفحات اللي اتغيرت بس عشان يبقى أسرع.`,
          sol: R`~~~js playwright.config.js
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  // one snapshot for every OS: a Tab order is the same on Windows and on the Linux in CI (the default name ends in -win32 / -linux)
  snapshotPathTemplate: "{testDir}/__snapshots__/{arg}{ext}",
  fullyParallel: true,
  retries: 0,                       // an a11y failure is not "flaky": no retries hiding it
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:4173",
    // in CI: the Chromium that $__btnpx playwright install$__bt downloads; on your machine: the Chrome you already have
    channel: process.env.CI ? undefined : "chrome",
  },
  webServer: {
    command: "node serve.mjs site 4173",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
  },
});
~~~

~~~json pages.json
[
  { "name": "home", "path": "/#/" },
  { "name": "classes", "path": "/#/classes" },
  { "name": "contact", "path": "/#/contact" }
]
~~~

~~~json a11y-exceptions.json
[
  {
    "rule": "landmark-unique",
    "page": "contact",
    "reason": "مثال: مشكلة معروفة متسجلة في تذكرة A11Y-12، والتصليح في الـ sprint الجاي",
    "until": "2027-06-30"
  }
]
~~~

~~~js tests/a11y.spec.js
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const pages = JSON.parse(fs.readFileSync("pages.json", "utf8"));
const exceptions = JSON.parse(fs.readFileSync("a11y-exceptions.json", "utf8"));
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const today = new Date().toISOString().slice(0, 10);

// 0. an exception is a debt with a date: once the date passes, the build fails until someone fixes it or renews it on purpose
test("كل استثناء ليه سبب وتاريخه لسه ماعدّاش", () => {
  for (const e of exceptions) {
    expect(e.reason, "استثناء " + e.rule + " من غير سبب").toBeTruthy();
    expect(e.until >= today, "الاستثناء " + e.rule + " على " + e.page + " انتهى في " + e.until + " (" + e.reason + ")").toBe(true);
  }
});

// WCAG contrast of every text element, computed from the real colors (axe skips Arabic text it takes for icon ligatures)
async function lowContrast(page) {
  return page.evaluate(() => {
    const rgb = s => s.match(/[\d.]+/g).map(Number);
    const lum = ([r, g, b]) => [r, g, b].map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const bg = el => { for (; el; el = el.parentElement) { const c = rgb(getComputedStyle(el).backgroundColor); if (c.length < 4 || c[3] === 1) return c.slice(0, 3); } return [255, 255, 255]; };
    const bad = [];
    for (const el of document.querySelectorAll("body *")) {
      const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!own || r.width === 0 || cs.visibility === "hidden" || r.bottom < 0) continue;   // offscreen skip link: skipped
      const [a, b] = [lum(rgb(cs.color)), lum(bg(el))].sort((x, y) => y - x);
      const ratio = (a + 0.05) / (b + 0.05);
      const large = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && Number(cs.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) bad.push(el.tagName.toLowerCase() + ' "' + el.textContent.trim().slice(0, 20) + '" ' + ratio.toFixed(2));
    }
    return bad;
  });
}

// every page reached by keyboard: the order of the stops, written as "role name"
async function tabOrder(page) {
  const stops = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const stop = await page.evaluate(() => {
      const el = document.activeElement;
      if (el === document.body) return null;
      const role = el.getAttribute("role") || { A: "link", BUTTON: "button", INPUT: "textbox" }[el.tagName] || el.tagName.toLowerCase();
      const name = (el.getAttribute("aria-label") || el.labels?.[0]?.textContent || el.textContent).trim().replace(/\s+/g, " ");
      return role + " " + name;
    });
    if (!stop || stops[0] === stop) break;          // left the page, or came round to the start
    stops.push(stop);
  }
  return stops;
}

for (const p of pages) {
  test.describe(p.name, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(p.path);
      await expect(page.locator("main h1")).toBeVisible();
    });

    test("axe: WCAG 2.2 AA", async ({ page }, testInfo) => {
      const skip = exceptions.filter(e => e.page === p.name).map(e => e.rule);
      const results = await new AxeBuilder({ page }).withTags(TAGS).disableRules(skip).analyze();
      await testInfo.attach("axe-" + p.name + ".json", { body: JSON.stringify(results.violations, null, 2), contentType: "application/json" });
      const list = results.violations.map(v => v.id + " (" + v.impact + "): " + v.nodes.map(n => n.target.join(" ")).join(" , "));
      expect(list, "صفحة " + p.name).toEqual([]);
    });

    test("التباين محسوب بإيدينا", async ({ page }) => {
      expect(await lowContrast(page), "صفحة " + p.name).toEqual([]);
    });

    test("ترتيب الـ Tab", async ({ page }) => {
      expect((await tabOrder(page)).join("\n") + "\n").toMatchSnapshot("tab-" + p.name + ".txt");
    });
  });
}

test("تغيير الصفحة: الـ title بيتغير والـ focus على h1", async ({ page }) => {
  await page.goto("/#/");
  await page.getByRole("link", { name: "الحصص" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveTitle("الحصص: نَفَس");
  await expect(page.locator("main h1")).toBeFocused();
  await expect(page.getByRole("link", { name: "الحصص" })).toHaveAttribute("aria-current", "page");
});
~~~

~~~yaml .github/workflows/a11y.yml
name: a11y

on:
  pull_request:
  push:
    branches: [main]

jobs:
  a11y:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      # if your site has a build step, it goes here: - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test
      - name: the HTML report, even when the tests fail
        if: $__{{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: a11y-report
          path: playwright-report/
          retention-days: 14
~~~

والموقع اللي البوابة بتفحصه:

~~~view 760 700 site/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نَفَس: يوجا في الجنينة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
<script src="js/app.js" defer></script>
</head>
<body>
<a class="skip" href="#main">اتخطى للمحتوى</a>
<header class="header">
  <a class="logo" href="#/"><img src="images/logo.svg" alt="" width="36" height="36"> نَفَس</a>
  <nav aria-label="الأقسام">
    <ul>
      <li><a href="#/">الرئيسية</a></li>
      <li><a href="#/classes">الحصص</a></li>
      <li><a href="#/contact">تواصل</a></li>
    </ul>
  </nav>
</header>
<main id="main"></main>
<footer class="footer"><p>نَفَس، موقع متخيل. الجنينة بتفتح ٦ ونص الصبح.</p></footer>

<template id="page-home" data-title="نَفَس: يوجا في الجنينة">
  <div class="intro">
    <h1 tabindex="-1">يوجا الصبح في الجنينة</h1>
    <div>
      <p class="lead">حصص صغيرة، ٨ أشخاص بالكتير، والمات علينا.</p>
      <p><a class="btn" href="#/classes">شوف المواعيد</a></p>
    </div>
  </div>
  <img class="wide" src="images/garden.svg" alt="تلات أشخاص قاعدين على مات جنب شجرة وقت الشروق" width="1200" height="520">
  <section class="facts" aria-labelledby="facts-t">
    <h2 id="facts-t">أول مرة؟</h2>
    <ol>
      <li><strong>قبلها بساعة</strong> فطار خفيف ومية كفاية.</li>
      <li><strong>البس مريح</strong> مش محتاج لبس مخصوص ولا جزمة.</li>
      <li><strong>تعالى ٧ إلا عشرة</strong> نختار مكانك في الضل.</li>
    </ol>
  </section>
</template>

<template id="page-classes" data-title="الحصص: نَفَس">
  <div class="intro"><h1 tabindex="-1">الحصص</h1><p class="lead">تلات مواعيد في الأسبوع، وأول حصة ببلاش.</p></div>
  <ul class="cards">
    <li class="card"><img src="images/sit.svg" alt="" width="260" height="220"><div><h2>مبتدئين</h2><p>القعدة، والنفس، وأول ٦ حركات.</p><p class="muted">السبت ٧ الصبح، ١٥٠ ج</p></div></li>
    <li class="card"><img src="images/tree.svg" alt="" width="260" height="220"><div><h2>تنفّس وتأمل</h2><p>حركة قليلة، وتركيز، وتوازن.</p><p class="muted">التلات ٧ الصبح، ١٢٠ ج</p></div></li>
    <li class="card"><img src="images/warrior.svg" alt="" width="260" height="220"><div><h2>متوسط</h2><p>حركات واقفة ورا بعض من غير راحة.</p><p class="muted">الخميس ٨ الصبح، ١٨٠ ج</p></div></li>
  </ul>
</template>

<template id="page-contact" data-title="تواصل: نَفَس">
  <div class="intro"><h1 tabindex="-1">تواصل</h1><p class="lead">سيب رقمك، وهنكلّمك قبل الحصة بيوم.</p></div>
  <div class="talk">
    <form class="form" novalidate>
      <label for="name">الاسم</label>
      <input id="name" name="name" autocomplete="name">
      <label for="phone">الموبايل</label>
      <input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr">
      <button type="submit">ابعت</button>
    </form>
    <div class="where"><h2>المكان</h2><p>الجنينة الكبيرة، الباب الشرقي، تحت شجرة الكافور.</p><p>ركنة العجل جنب الباب.</p></div>
  </div>
</template>
</body>
</html>
~~~

**هتشوف إيه:** تلات أشخاص قاعدين جنب شجرة والشمس طالعة. «الحصص» بيعرض تلات وضعيات بمواعيدها، و «تواصل» فورم. بس اللي انت عملته مش باين هنا: [[npx playwright test]] بيشغّل ١١ اختبار، وبيكتب تقرير في [[playwright-report/]] بتفتحه بـ [[npx playwright show-report]].

**الـ ١١ اختبار:** لكل صفحة من التلاتة: axe، والتباين، وترتيب الـ Tab. وكمان الاستثناءات، وتغيير الصفحة.

**ليه فيه اختبار تباين غير axe:** على الصفحات العربي axe ممكن ميقيسش كل الكلام (مشروع «مراجعة landing» فيه السبب). واتجرّب هنا: كلام المواعيد بقى [[#a8a29e]]، تباينه 2.52، و axe **عدّاه**. اختبارنا اللي وقع.

**ترتيب الـ Tab كـ snapshot:** أول تشغيل بيكتب الملف ويقع، وده طبيعي: مفيش حاجة يقارن بيها. اقرا الملف بعينك، ولو الترتيب صح اعمله commit. بعد كده أي تغيير بيوقّع الـ PR. ولو التغيير مقصود: [[npm run test:update]] و commit للملف الجديد، فاللي بيراجع الـ PR بيشوف الترتيب الجديد قدامه.

**الاستثناءات بتاريخ:** كل استثناء بيقفل rule على صفحة، ولازم ليه [[reason]] و [[until]]. أول ما التاريخ يعدّي، الاختبار الأول بيقع وبيطبع السبب. فالاستثناء ميبقاش دايم ومحدش فاكر اتعمل ليه.

**فخين:**

- **اسم الـ snapshot فيه نظام التشغيل:** Playwright بيكتب [[tab-home-win32.txt]] على ويندوز، والـ CI على Linux بيدوّر على [[tab-home-linux.txt]] ومش بيلاقيه. [[snapshotPathTemplate]] من غير [[{platform}]] بيخلي ملف واحد للكل. ده صح للنص. لقطات الشاشة **بتفرق** بين الأنظمة، فسيبهم بالاسم الكامل.
- **[[retries: 0]]:** لو الـ CI بيعيد الاختبار اللي وقع، مشكلة بتظهر مرة وتختفي مرة هتعدّي. والمستخدم مبيعملش retry.

**[[channel]]:** على جهازك Chrome اللي عندك. وفي GitHub Actions فيه متغيّر [[CI]] موجود لوحده، فبيستخدم Chromium اللي [[npx playwright install]] نزّله.

~~~text npx playwright test (Windows، Chrome 159)
أول مرة:  3 failed (A snapshot doesn't exist … writing actual.)   8 passed
تاني مرة: 11 passed (9.8s)

tests/__snapshots__/tab-contact.txt:
link اتخطى للمحتوى
link نَفَس
link الرئيسية
link الحصص
link تواصل
textbox الاسم
textbox الموبايل
button ابعت
~~~

**اتكسرت ٥ حاجات، كل واحدة لوحدها:**

| اللي اتكسر | وقع كام | اللي الرسالة قالته |
|---|---|---|
| [[alt]] صورة الرئيسية | 1 | صفحة home، image-alt (critical): .wide |
| [[tabindex="1"]] على «تواصل» | 3 | ترتيب الـ Tab في التلات صفحات |
| [[until]] بقى 2026-11-01 | 1 | الاستثناء landmark-unique على contact انتهى في 2026-11-01، والسبب |
| كلام المواعيد بقى [[#a8a29e]] | 1 | صفحة classes، تلات نصوص 2.52. و axe عدّاهم |
| الـ router مبينقلش الـ focus | 1 | toBeFocused() failed على h1 «الحصص» |

وبعد ما كل حاجة رجعت: ١١ passed. والـ validator على الموقع: مفيش رسايل.

**اللي متجربش هنا:** الـ workflow نفسه على GitHub. نفس أوامر الاختبارات اتشغّلت على ويندوز بس. و [[npm ci]] محتاج [[package-lock.json]]: [[npm install]] بيعمله، فاعمله commit. والـ ext متعملش.` },
        { lvl: "فكرة",
          dir: "contrast-tool",
          t: R`أداة فحص بتاعتك`,
          site: 1,
          pic: "contrast-tool",
          what: R`فكّر في حاجة بتفحصها بإيدك كل مرة ومحدش بيعملها أوتوماتيك: أهداف أصغر من 24×24، أو عناصر بتستخبى تحت الهيدر الـ sticky، أو عناوين بتتنط مستوى، أو صور alt بتاعها اسم ملف. اعملها bookmarklet أو extension صغيرة أو rule زيادة لـ axe. ولو عايز صفحة تجرّب عليها، الملفات الجاهزة فيها «ندى»: محل عطور (متخيل) ألوانه باهتة زيادة.`,
          tree: R`contrast-tool/ | فولدر الأداة
  contrast-check.js | الأداة نفسها. انت اللي بتكتبه
  make-bookmarklet.mjs | بيحوّل الأداة لسطر واحد يتحط في bookmark. انت اللي بتكتبه | عشان تعدّل كود مفهوم، والسطر الطويل يتولّد لوحده
  bookmarklet.txt | السطر ده. بيكتبه make-bookmarklet.mjs
  index.html | محل «ندى» للتجربة. جاهز، وبيشغّل contrast-check.js أول ما يبقى موجود
  css/ | الشكل
    style.css | شكل ندى بألوانه الباهتة. جاهز، ومتصلّحوش
  images/ | الرسومات، جاهزة
    hero.svg | الإزازتين والورد
    dawn.svg | أول الفجر
    rain.svg | بعد المطر
    fig.svg | ضل التينة
    logo.svg | اللوجو`,
          ready: R`صفحة تجرّب عليها أداتك. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ندى: عطور هادية</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> ندى</a>
  <nav aria-label="الأقسام"><a href="#shop">العطور</a><a href="#notes">النوتات</a></nav>
</header>
<main>
  <section class="hero">
    <div>
      <h1>عطر بيتشم من قريب بس</h1>
      <p>تركيبات هادية للشغل والبيت، من غير ما الأوضة كلها تعرف.</p>
      <a class="button" href="#shop">اختار عطرك</a>
    </div>
  </section>

  <section id="shop" class="shop">
    <h2>العطور</h2>
    <ul>
      <li><img src="images/dawn.svg" alt="إزازة بنفسجي فاتح" width="240" height="240"><h3>أول الفجر</h3><p class="soft">ياسمين ومسك أبيض</p><p class="price">٤٢٠ ج <del>٥٠٠ ج</del></p></li>
      <li><img src="images/rain.svg" alt="إزازة لبني" width="240" height="240"><h3>بعد المطر</h3><p class="soft">نعناع وطين مبلول</p><p class="price">٣٨٠ ج</p></li>
      <li><img src="images/fig.svg" alt="إزازة وردي" width="240" height="240"><h3>ضل التينة</h3><p class="soft">تين أخضر وخشب</p><p class="price">٤٥٠ ج</p></li>
    </ul>
  </section>

  <section id="notes" class="notes">
    <h2>العطر بيحكي على تلات مراحل</h2>
    <dl>
      <div><dt>أول ربع ساعة</dt><dd>الريحة الخفيفة: ليمون ونعناع. بتطير بسرعة.</dd></div>
      <div><dt>لحد ٤ ساعات</dt><dd>القلب: الورد والياسمين. دي الريحة اللي هتفتكرها.</dd></div>
      <div><dt>آخر اليوم</dt><dd>القاعدة: المسك والخشب، وبتفضل على الهدوم.</dd></div>
    </dl>
  </section>
</main>
<footer class="footer"><p>ندى، محل متخيل للتجربة.</p></footer>
<script src="contrast-check.js"></script>
</body>
</html>
~~~

~~~css css/style.css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1.0625rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; color: #33284f; background: #fbfaff; }
h1, h2, h3, p, ul, dl, dd { margin: 0; }
h1, h2 { line-height: 1.2; }
img { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid #4b3b78; outline-offset: 3px; }

.header { display: flex; align-items: center; gap: 1.5rem; padding: 0.75rem max(1.25rem, (100% - 70rem) / 2); }
.logo { display: flex; align-items: center; gap: 0.625rem; color: #33284f; font-size: 1.25rem; font-weight: 800; text-decoration: none; }
.header nav { display: flex; gap: 1.5rem; margin-inline-start: auto; }
.header nav a { color: #a79bcb; font-weight: 600; text-decoration: none; }

/* the text lies on the picture */
.hero { display: grid; align-items: center; min-block-size: min(33rem, 74vh); padding: 2rem max(1.25rem, (100% - 70rem) / 2); background: url("../images/hero.svg") left center / auto 100% no-repeat, linear-gradient(#0000 80.9%, #b7abdc 0) #d9d2ee; }
.hero > div { max-inline-size: 26rem; }
.hero h1 { font-size: clamp(2.25rem, 1.3rem + 3.6vw, 4rem); font-weight: 800; }
.hero p { margin-block: 1rem 1.5rem; }
.button { display: inline-block; padding: 0.75rem 1.75rem; background: #b3a6d9; color: #fff; font-weight: 700; text-decoration: none; }

.shop { max-width: 72.5rem; margin: 0 auto; padding: 3.5rem 1.25rem; }
.shop h2, .notes h2 { font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem); }
.shop ul { display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); margin-block-start: 1.5rem; padding: 0; list-style: none; }
.shop img { inline-size: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.shop h3 { margin-block-start: 0.875rem; font-size: 1.3125rem; }
.soft { color: #b6add0; }
.price { font-weight: 700; }
.price del { margin-inline-start: 0.5rem; color: rgb(51 40 79 / 0.45); font-weight: 400; }

.notes { padding: 3.5rem max(1.25rem, (100% - 70rem) / 2); background: #33284f; color: #fff; }
.notes dl { display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); margin-block-start: 1.75rem; }
.notes div { padding-block-start: 1rem; border-block-start: 3px solid #b3a6d9; }
.notes dt { font-size: 1.5rem; font-weight: 700; color: #8a7cb8; }
.notes dd { color: rgb(255 255 255 / 0.85); }
.footer { padding: 1.5rem 1.25rem; text-align: center; }
.footer p { font-size: 0.875rem; color: #6a5f8a; }
@media (max-width: 52rem) { .hero { align-items: start; min-block-size: 0; padding-block: 2rem 19rem; background-image: url("../images/hero.svg"), linear-gradient(to top, #b7abdc 3.45rem, #0000 0); background-position: 30% bottom; background-size: auto 18rem, auto; } }
~~~

~~~svg images/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 460"><path fill="#d9d2ee" d="M0 0h780v460H0z"/><circle cx="380" cy="230" r="190" fill="#ece8f8"/><path fill="#b7abdc" d="M0 372h780v88H0z"/><path fill="#fff" d="M70 76c4.2 7 7 9.799999999999999 7 14a7 7 0 0 1-14 0c0-4.2 2.8000000000000003-7 7-14z"/><path fill="#fff" d="M130 180c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z"/><path fill="#fff" d="M60 282c5.3999999999999995 9 9 12.6 9 18a9 9 0 0 1-18 0c0-5.3999999999999995 3.6-9 9-18z"/><path fill="#fff" d="M640 299.8c0.06 0.1 0.1 0.13999999999999999 0.1 0.2a0.1 0.1 0 0 1-0.2 0c0-0.06 0.04000000000000001-0.1 0.1-0.2z"/><path fill="#fff" d="M360 38c3.5999999999999996 6 6 8.399999999999999 6 12a6 6 0 0 1-12 0c0-3.5999999999999996 2.4000000000000004-6 6-12z"/><path fill="#fff" d="M470 80c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z"/><path fill="#fff" d="M200 48c3.5999999999999996 6 6 8.399999999999999 6 12a6 6 0 0 1-12 0c0-3.5999999999999996 2.4000000000000004-6 6-12z"/><path fill="#fff" d="M500 48c3.5999999999999996 6 6 8.399999999999999 6 12a6 6 0 0 1-12 0c0-3.5999999999999996 2.4000000000000004-6 6-12z"/>
<path stroke="#5f8f7c" stroke-width="7" fill="none" d="M214 376C210 290 170 250 178 170M238 376c6-60 30-100 22-150"/><path fill="#7fb09b" d="M206 316c-40-6-56-34-58-54 34 2 54 24 58 54zM244 320c30-10 40-32 40-50-26 6-40 24-40 50z"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(0 178 150)"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(51.4 178 150)"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(102.9 178 150)"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(154.3 178 150)"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(205.7 178 150)"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(257.1 178 150)"/><ellipse cx="178" cy="104.12" rx="22.2" ry="38.5" fill="#fff" transform="rotate(308.6 178 150)"/><circle cx="178" cy="150" r="19.2" fill="#f2c14e"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(0 262 214)"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(51.4 262 214)"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(102.9 262 214)"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(154.3 262 214)"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(205.7 262 214)"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(257.1 262 214)"/><ellipse cx="262" cy="185.48" rx="13.8" ry="23.9" fill="#f7e9f2" transform="rotate(308.6 262 214)"/><circle cx="262" cy="214" r="12" fill="#f2c14e"/>
<g transform="translate(400 376) scale(1.45)"><path fill="#4b3b78" d="M-26-190h52v46h-52z"/><path fill="#fff" fill-opacity=".35" d="M-20-184h10v34h-10z"/><path fill="#d9d5e6" d="M-18-144h36v14h-36z"/><path fill="#f4f1fb" d="M-70-118q0-12 12-12H58q12 0 12 12V-12Q70 0 58 0H-58Q-70 0-70-12z"/><path fill="#c9b8ee" d="M-58-78H58v62q0 6-6 6H-52q-6 0-6-6z"/><path fill="#fff" fill-opacity=".55" d="M-58-118h12v100h-12z"/><path fill="#fff" d="M-30-74h60v38h-60z"/><path fill="#4b3b78" d="M-18-62h36v4h-36zM-10-52h20v4h-20z"/></g><g transform="translate(556 376) scale(0.86)"><path fill="#2b5f6d" d="M-26-190h52v46h-52z"/><path fill="#fff" fill-opacity=".35" d="M-20-184h10v34h-10z"/><path fill="#d9d5e6" d="M-18-144h36v14h-36z"/><path fill="#f1f8fb" d="M-70-118q0-12 12-12H58q12 0 12 12V-12Q70 0 58 0H-58Q-70 0-70-12z"/><path fill="#a9d3dd" d="M-58-78H58v62q0 6-6 6H-52q-6 0-6-6z"/><path fill="#fff" fill-opacity=".55" d="M-58-118h12v100h-12z"/><path fill="#fff" d="M-30-74h60v38h-60z"/><path fill="#2b5f6d" d="M-18-62h36v4h-36zM-10-52h20v4h-20z"/></g></svg>
~~~

~~~svg images/dawn.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><path fill="#ece8f8" d="M0 0h240v240H0z"/><g transform="translate(120 214) scale(0.95)"><path fill="#4b3b78" d="M-26-190h52v46h-52z"/><path fill="#fff" fill-opacity=".35" d="M-20-184h10v34h-10z"/><path fill="#d9d5e6" d="M-18-144h36v14h-36z"/><path fill="#fbfaff" d="M-70-118q0-12 12-12H58q12 0 12 12V-12Q70 0 58 0H-58Q-70 0-70-12z"/><path fill="#c9b8ee" d="M-58-78H58v62q0 6-6 6H-52q-6 0-6-6z"/><path fill="#fff" fill-opacity=".55" d="M-58-118h12v100h-12z"/><path fill="#fff" d="M-30-74h60v38h-60z"/><path fill="#4b3b78" d="M-18-62h36v4h-36zM-10-52h20v4h-20z"/></g></svg>
~~~

~~~svg images/rain.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><path fill="#e0f0f4" d="M0 0h240v240H0z"/><g transform="translate(120 214) scale(0.95)"><path fill="#2b5f6d" d="M-26-190h52v46h-52z"/><path fill="#fff" fill-opacity=".35" d="M-20-184h10v34h-10z"/><path fill="#d9d5e6" d="M-18-144h36v14h-36z"/><path fill="#f9fdfe" d="M-70-118q0-12 12-12H58q12 0 12 12V-12Q70 0 58 0H-58Q-70 0-70-12z"/><path fill="#a9d3dd" d="M-58-78H58v62q0 6-6 6H-52q-6 0-6-6z"/><path fill="#fff" fill-opacity=".55" d="M-58-118h12v100h-12z"/><path fill="#fff" d="M-30-74h60v38h-60z"/><path fill="#2b5f6d" d="M-18-62h36v4h-36zM-10-52h20v4h-20z"/></g></svg>
~~~

~~~svg images/fig.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><path fill="#f6e4ec" d="M0 0h240v240H0z"/><g transform="translate(120 214) scale(0.95)"><path fill="#7a2e4d" d="M-26-190h52v46h-52z"/><path fill="#fff" fill-opacity=".35" d="M-20-184h10v34h-10z"/><path fill="#d9d5e6" d="M-18-144h36v14h-36z"/><path fill="#fffafc" d="M-70-118q0-12 12-12H58q12 0 12 12V-12Q70 0 58 0H-58Q-70 0-70-12z"/><path fill="#e3a9c0" d="M-58-78H58v62q0 6-6 6H-52q-6 0-6-6z"/><path fill="#fff" fill-opacity=".55" d="M-58-118h12v100h-12z"/><path fill="#fff" d="M-30-74h60v38h-60z"/><path fill="#7a2e4d" d="M-18-62h36v4h-36zM-10-52h20v4h-20z"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#4b3b78" d="M0 0h40v40H0z"/><path fill="#d9d2ee" d="M20 6c7 9 10 13 10 18a10 10 0 0 1-20 0c0-5 3-9 10-18z"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[contrast-tool.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اختار فكرتك واكتبها في جملة:** «بتلاقي كل ___ وبتعلّم عليه». لو الجملة طويلة، الأداة كبيرة: اختار جزء منها.

**٣. اكتبها في الكونسول الأول.** سطرين بيطبعوا العناصر الغلط على «ندى» أو على صفحة عندك:

~~~js مثال: أهداف أصغر من 24×24
[...document.querySelectorAll("a, button, input")].filter(e => { const r = e.getBoundingClientRect(); return r.width < 24 || r.height < 24; })
~~~

**٤. جرّبها على صفحة سليمة قبل ما تعملها شكل.** أداة بتزعّق على حاجات سليمة محدش هيستخدمها.

**٥. بعدها الشكل، وبعده الـ bookmarklet.**`,
          done: R`الأداة بتلاقي المشكلة دي على ٣ مواقع حقيقية مختلفة، ومبتطلّعش إنذار غلط على صفحة سليمة اختبرتها بإيدك.`,
          ext: R`انشرها على GitHub بـ README فيه مثال، أو ابعتها كـ custom rule لـ axe في مشروعك.`,
          sol: R`**الفكرة اللي اتختارت:** **حساب التباين**. axe بيعتبر الحروف العربي المتوصلة أيقونات وبيسيبها (مشروع «مراجعة landing» شرح ده). فدي أداة اسمها «تباين بجد» بتقيس كل كلام في الصفحة، وبتفتح لوحة فيها كل كلمة ساقطة بألوانها ورقمها، والضغطة على أي سطر بتوديك ليها.

~~~js contrast-check.js
// «تباين بجد»: measures WCAG contrast for every piece of text on the page, Arabic included.
// Why: axe takes joined Arabic letters for icon-font ligatures and then skips the whole font,
// so color-contrast can say 0 on a page full of pale Arabic text.
// Red tag = fails, yellow "؟" = text over an image or gradient (check it by eye), nothing = passes.
// The panel lists them; a click on a row takes you to that text.
(() => {
  document.querySelectorAll("#cc-layer, #cc-panel").forEach(e => e.remove());        // a second click starts over
  document.querySelectorAll("[data-cc]").forEach(e => { e.style.outline = ""; e.removeAttribute("data-cc"); });

  const parse = s => (s.match(/[\d.]+/g) || []).map(Number);    // "rgb(1, 2, 3)" or "rgba(1, 2, 3, 0.5)"
  const lin = v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const mix = (top, a, under) => top.map((c, i) => c * a + under[i] * (1 - a));   // a see-through color over another

  // the color behind an element: walk up, blending semi-transparent backgrounds, until something solid
  function behind(el) {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage !== "none") return { image: true };
      const c = parse(cs.backgroundColor), a = c.length === 4 ? c[3] : 1;
      if (a > 0) layers.push([c.slice(0, 3), a]);
      if (a === 1) break;
    }
    let color = [255, 255, 255];                                 // the canvas is white when nothing is solid
    for (const [c, a] of layers.reverse()) color = mix(c, a, color);
    return { color };
  }

  const rows = [];
  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest("#cc-layer, #cc-panel, script, style, noscript, template")) continue;
    const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim();
    if (!text) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
    if (el.closest('[aria-hidden="true"]') && /^\W*$/.test(text)) continue;     // decorative symbols

    const size = parseFloat(cs.fontSize), bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);             // WCAG "large": 18pt, or 14pt bold
    const need = large ? 3 : 4.5;
    const bg = behind(el);
    const fgRaw = parse(cs.color), fgA = fgRaw.length === 4 ? fgRaw[3] : 1;
    let ratio = null;
    if (!bg.image) {
      const fg = mix(fgRaw.slice(0, 3), fgA, bg.color);
      const [hi, lo] = [lum(fg), lum(bg.color)].sort((a, b) => b - a);
      ratio = Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
    }
    const status = ratio === null ? "؟" : ratio < need ? "✗" : "✓";
    rows.push({ status, ratio, need, size: Math.round(size) + "px", text: text.replace(/\s+/g, " ").slice(0, 30), el, fg: cs.color, bg: bg.image ? "" : "rgb(" + bg.color.map(Math.round) + ")" });
  }

  // tags on the page
  const layer = document.createElement("div");
  layer.id = "cc-layer";
  layer.style.cssText = "position:absolute;inset:0 auto auto 0;z-index:2147483647;pointer-events:none";
  for (const row of rows.filter(r => r.status !== "✓")) {
    const r = row.el.getBoundingClientRect();
    const tag = document.createElement("span");
    tag.textContent = row.status === "؟" ? "؟" : row.ratio;
    tag.style.cssText = "position:absolute;padding:0 4px;border-radius:4px;font:700 11px/16px system-ui;direction:ltr;" +
      (row.status === "؟" ? "background:#fde047;color:#000" : "background:#b91c1c;color:#fff");
    tag.style.left = r.left + scrollX + "px";
    tag.style.top = Math.max(0, r.top + scrollY - 16) + "px";
    layer.append(tag);
    if (row.status === "✗") { row.el.style.outline = "2px dashed #b91c1c"; row.el.dataset.cc = "x"; }
  }
  document.body.append(layer);

  const fail = rows.filter(r => r.status === "✗"), check = rows.filter(r => r.status === "؟");

  // the panel lives in a shadow root: the page's css can't reach it, and its css can't reach the page
  const host = document.createElement("div");
  host.id = "cc-panel";
  const root = host.attachShadow({ mode: "open" }), sheet = new CSSStyleSheet();     // not a <style>: a strict site (CSP) blocks those
  sheet.replaceSync($__bt
    section { position: fixed; left: 16px; bottom: 16px; z-index: 2147483647; display: flex; flex-direction: column; width: min(340px, 100vw - 32px); max-height: min(420px, 70vh); background: #14171c; color: #f3f4f6; font: 14px/1.5 system-ui; box-shadow: 0 0 0 1px #4b5563, 0 12px 32px #0006; }
    header { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid #374151; }
    h2 { margin: 0; font-size: 15px; } p { margin: 0 auto 0 0; color: #d1d5db; } b { color: #fca5a5; }
    header button { width: 32px; height: 32px; border: 0; background: none; color: inherit; font-size: 16px; }
    ol { margin: 0; padding: 0; overflow: auto; list-style: none; }
    li button { display: grid; grid-template-columns: 44px 1fr auto; gap: 10px; align-items: center; width: 100%; padding: 8px 14px; border: 0; border-bottom: 1px solid #262b33; background: none; color: inherit; font: inherit; text-align: start; }
    li button:hover { background: #262b33; } button:focus-visible { outline: 2px solid #fde047; outline-offset: -2px; }
    i { display: grid; place-items: center; height: 30px; font: 700 16px system-ui; outline: 1px solid #4b5563; }
    bdi { direction: ltr; font-variant-numeric: tabular-nums; } small { color: #9ca3af; }
  $__bt);
  root.adoptedStyleSheets = [sheet];
  root.innerHTML = $__bt<section dir="rtl" aria-label="تباين بجد"><header><h2>تباين بجد</h2><p></p><button type="button" aria-label="اقفل">✕</button></header><ol></ol></section>$__bt;
  root.querySelector("p").innerHTML = "<b>" + fail.length + " ساقط</b>، " + check.length + " ؟، من " + rows.length;
  root.querySelector("header button").onclick = () => host.remove();
  for (const row of [...fail, ...check]) {
    const li = document.createElement("li");
    li.innerHTML = '<button type="button"><i>أب</i><span></span><bdi></bdi></button>';
    li.querySelector("i").style.cssText = row.bg ? "color:" + row.fg + ";background:" + row.bg : "color:#14171c;background:#fde047";
    li.querySelector("span").textContent = row.text;                       // textContent: the page's words are never run as html
    li.querySelector("bdi").innerHTML = row.ratio === null ? "؟" : row.ratio + " <small>/ " + row.need + "</small>";
    li.querySelector("button").onclick = () => row.el.scrollIntoView({ block: "center" });
    root.querySelector("ol").append(li);
  }
  document.body.append(host);

  console.table(rows.filter(r => r.status !== "✓").map(({ el, fg, bg, ...r }) => r));
  console.log("تباين بجد: " + rows.length + " نص، " + fail.length + " ساقط، " + check.length + " محتاج عينك (فوق صورة أو gradient).");
  window.__contrast = { total: rows.length, fail: fail.map(r => r.text + " " + r.ratio), check: check.map(r => r.text) };
})();
~~~

~~~js make-bookmarklet.mjs
// node make-bookmarklet.mjs: turns contrast-check.js into one line you paste as a bookmark's URL
import fs from "node:fs";

const src = fs.readFileSync(new URL("contrast-check.js", import.meta.url), "utf8")
  .split("\n")
  .filter(line => !line.trim().startsWith("//"))       // whole-line comments out
  .join("\n");
const url = "javascript:" + encodeURIComponent(src);
fs.writeFileSync(new URL("bookmarklet.txt", import.meta.url), url + "\n");
console.log("bookmarklet.txt: " + url.length + " حرف");
~~~

~~~bash الترمنال
node make-bookmarklet.mjs
~~~

**تركّبها إزاي:** اعمل bookmark جديد في المتصفح (Ctrl+Shift+O في Chrome › Add new bookmark)، والاسم «تباين بجد»، والـ URL محتوى [[bookmarklet.txt]] كله. افتح أي صفحة ودوس عليه.

~~~view 820 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ندى: عطور هادية</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="header">
  <a class="logo" href="#"><img src="images/logo.svg" alt="" width="36" height="36"> ندى</a>
  <nav aria-label="الأقسام"><a href="#shop">العطور</a><a href="#notes">النوتات</a></nav>
</header>
<main>
  <section class="hero">
    <div>
      <h1>عطر بيتشم من قريب بس</h1>
      <p>تركيبات هادية للشغل والبيت، من غير ما الأوضة كلها تعرف.</p>
      <a class="button" href="#shop">اختار عطرك</a>
    </div>
  </section>

  <section id="shop" class="shop">
    <h2>العطور</h2>
    <ul>
      <li><img src="images/dawn.svg" alt="إزازة بنفسجي فاتح" width="240" height="240"><h3>أول الفجر</h3><p class="soft">ياسمين ومسك أبيض</p><p class="price">٤٢٠ ج <del>٥٠٠ ج</del></p></li>
      <li><img src="images/rain.svg" alt="إزازة لبني" width="240" height="240"><h3>بعد المطر</h3><p class="soft">نعناع وطين مبلول</p><p class="price">٣٨٠ ج</p></li>
      <li><img src="images/fig.svg" alt="إزازة وردي" width="240" height="240"><h3>ضل التينة</h3><p class="soft">تين أخضر وخشب</p><p class="price">٤٥٠ ج</p></li>
    </ul>
  </section>

  <section id="notes" class="notes">
    <h2>العطر بيحكي على تلات مراحل</h2>
    <dl>
      <div><dt>أول ربع ساعة</dt><dd>الريحة الخفيفة: ليمون ونعناع. بتطير بسرعة.</dd></div>
      <div><dt>لحد ٤ ساعات</dt><dd>القلب: الورد والياسمين. دي الريحة اللي هتفتكرها.</dd></div>
      <div><dt>آخر اليوم</dt><dd>القاعدة: المسك والخشب، وبتفضل على الهدوم.</dd></div>
    </dl>
  </section>
</main>
<footer class="footer"><p>ندى، محل متخيل للتجربة.</p></footer>
<script src="contrast-check.js"></script>
</body>
</html>
~~~

**هتشوف إيه:** محل عطور بنفسجي فاتح، وعلى كل كلام ساقط إطار أحمر ورقم. وتحت على الشمال لوحة غامقة: ٧ ساقطين، و ٢ عليهم «؟»، من ٢٥. دوس على «تين أخضر وخشب» والصفحة هتنزل لحد عنده.

**بتحسب إزاي:**

- **لون الكلام:** [[getComputedStyle(el).color]]. ولو شفاف شوية بيتخلط مع الخلفية ([[mix]])، زي السعر القديم «٥٠٠ ج».
- **لون الخلفية:** من العنصر لفوق لحد أول خلفية مش شفافة، وبتخلط الطبقات النص شفافة في السكة. ولو مفيش، أبيض.
- **صورة أو gradient:** مفيش لون واحد يتحسب، فبتقول «؟» بدل ما تخمّن. رقم غلط أوحش من علامة استفهام.
- **الكلام الكبير:** 24px، أو 18.66px عريض، محتاج 3:1 بس.
- **العناصر:** أي عنصر جواه كلام مباشر ([[nodeType === 3]])، فكلمة جوه [[<del>]] بتتقاس لوحدها بلونها.

**ليه اللوحة في shadow root:** الأداة بتشتغل جوه مواقع ناس تانية. لو حطيت اللوحة عادي، الـ css بتاع الموقع هيلخبطها، والـ css بتاعك هيلخبط الموقع. الـ shadow root حيطة بين الاتنين.

**ليه [[new CSSStyleSheet()]] مش [[<style>]]:** المواقع اللي عليها CSP صارم بتمنع أي [[<style>]] بيتحط من سكربت، فاللوحة كانت هتطلع من غير شكل. اتجرّبت على صفحة عليها [[default-src 'self']]: الشكل ظهر ومفيش رسايل في الكونسول.

**اللي مبتعملهوش:** حدود الخانات والأيقونات (3:1)، والكلام اللي جاي من [[::before]]، و [[text-shadow]]. دول لسه بالعين أو بالـ color picker.

**على ٨ صفحات من الكورس (Chrome 159، و axe 4.14.1):**

| الصفحة | كلام | ساقط | ؟ | axe مسك كام |
|---|---|---|---|---|
| ندى | 25 | 7 | 2 | 4 |
| «بيت الخط» قبل | 38 | 4 | 2 | 0 |
| «بيت الخط» بعد | 35 | 0 | 2 | 0 |
| «ونس» البايظة (مشروع «صلّح موقع») | 23 | 6 | 2 | 1 |
| «ونس» المتصلّحة | 27 | 0 | 2 | 0 |
| «ابتسامة» (صفحة الحجز) | 43 | 0 | 0 | 0 |
| «سِكّة» | 29 | 0 | 0 | 0 |
| «مسار» السليمة | 14 | 0 | 0 | 0 |

**الأرقام دي اتراجعت بطريقة تانية:** صفحة «ندى» و «بيت الخط» و «ونس» اتقاسوا كمان من بكسلات الصفحة المرسومة، وطلع نفس الكلام الساقط، والفرق في الأرقام 0.01 بالكتير. وفي «ونس» كلمة سابعة ساقطة (2.18) وراها رسمة: الأداة حطت عليها «؟»، ودي اللي عينك لازم تكمّلها. وعلى الصفحات السليمة مفيش ولا «ساقط» غلط.

**اللي متجربش هنا:** مواقع حقيقية من برّه الكورس. جرّبها على ٣ من عندك وقارن بالعين.` }
      ],
      items: [
        {
          cmd: "WCAG 2.2",
          ref: [
            { t: "W3C: WCAG 2.2", url: "https://www.w3.org/TR/WCAG22/" },
            { t: "W3C: What's new in WCAG 2.2", url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/" },
            { t: "W3C: Understanding SC 2.5.8 Target Size (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" },
            { t: "W3C: Understanding SC 2.4.11 Focus Not Obscured (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html" },
            { t: "MDN: min-block-size", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-block-size" },
            { t: "MDN: min-inline-size", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-inline-size" },
            { t: "MDN: scroll-padding-top", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-top" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "WCAG 2.2 AA يعني إيه بالظبط؟",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من صفحة «What's New in WCAG 2.2» على موقع W3C هات البنود الجديدة اللي مستواها A أو AA، وإيه البند اللي اتشال من 2.1.`, done: R`جدول ٦ صفوف (2.4.11 Focus Not Obscured، و 2.5.7 Dragging Movements، و 2.5.8 Target Size 24×24، و 3.2.6 Consistent Help، و 3.3.7 Redundant Entry، و 3.3.8 Accessible Authentication) وجنب كل واحد مثال من موقعك، وكتبت إن 4.1.1 Parsing اتشال.`, sol: R`**إجابة نموذجية من «What's New in WCAG 2.2» على موقع W3C:**

| البند | المستوى | المعنى | مثال من موقعك |
|---|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | العنصر اللي عليه focus ميستخباش كله | هيدر sticky أو بانر كوكيز |
| 2.5.7 Dragging Movements | AA | أي سحب ليه بديل بالضغط | ترتيب بالسحب |
| 2.5.8 Target Size (Minimum) | AA | الهدف 24×24 على الأقل | أيقونة مسح في جدول |
| 3.2.6 Consistent Help | A | المساعدة في نفس المكان | لينك «كلّمنا» |
| 3.3.7 Redundant Entry | A | متطلبش نفس البيانات مرتين | عنوان الشحن والفاتورة |
| 3.3.8 Accessible Authentication (Minimum) | AA | تسجيل دخول من غير اختبار ذاكرة | السماح بـ paste في الباسورد |

**اللي اتشال:** 4.1.1 Parsing، لأن المتصفحات الحديثة بقت بتصلّح الـ HTML بنفس الطريقة.

و WCAG 2.2 فيها بنود AAA جديدة كمان (زي 2.4.12 و 2.4.13)، بس السؤال عن A و AA.

**الغلطة الشائعة:** تفتكر إن 2.5.8 بتطلب 44×44. دي بند 2.5.5 في AAA. الـ AA 24×24.

~~~text الناتج
٦ بنود A و AA ، والمشال 4.1.1 Parsing.
(إجابة من الوثائق، مش ناتج تشغيل.)
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** اكتب سطر في الكونسول بيطلّع كل [[a]] و [[button]] و [[input]] و [[[role=button]]] مقاسه أصغر من 24×24 (بـ [[getBoundingClientRect()]])، وشغّله على صفحة من موقعك. وصلّح اللي طالع بـ padding أو [[min-block-size]].`, done: R`اللستة قبل التصليح فيها الأيقونات الصغيرة، وبعده فاضية ما عدا اللينكات اللي جوه جملة (مستثناة في 2.5.8)، وكاتب جنب كل استثناء سببه.`, sol: R`~~~js console
[...document.querySelectorAll("a, button, input, [role=button]")]
  .map((el) => ({ el, box: el.getBoundingClientRect() }))
  .filter(({ box }) => box.width > 0 && (box.width < 24 || box.height < 24))
  .map(({ el, box }) => $__bt$__{el.tagName} «$__{el.textContent.trim() || el.getAttribute("aria-label")}» $__{Math.round(box.width)}×$__{Math.round(box.height)}$__bt);
~~~

~~~live 210 210 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أهداف صغيرة</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  .icon { padding: 0; border: 0; background: none; font-size: 14px; line-height: 1; }
  /* التصليح: شيل التعليق عن السطر اللي تحته */
  /* .icon { min-inline-size: 24px; min-block-size: 24px; } */
</style>
</head>
<body>
<main>
  <h1>المفضلة</h1>
  <button class="icon" aria-label="امسح">✕</button>
  <button class="icon" aria-label="عدّل">✎</button>
  <p>اقرا <a href="/terms">الشروط</a> قبل ما تكمّل.</p>
</main>
</body>
</html>
~~~

**السطر بيعمل إيه:** بيجيب كل العناصر، ويقيس كل واحد، ويفلتر الأصغر من 24 في أي اتجاه. و [[box.width > 0]] بيشيل العناصر المخفية. و [[.map]] الأخيرة بتطبع سطر مقري.

**التصليح:** [[min-inline-size]] و [[min-block-size]] بيكبّروا مساحة الضغط من غير ما يغيّروا شكل الأيقونة.

**الاستثناءات في 2.5.8:** اللينك جوه جملة مستثنى، وعشان كده [[الشروط]] فضل في اللستة. كمان فيه استثناء لو حوالين الهدف فراغ كفاية، ولو الحجم من المتصفح.

**الغلطة الشائعة:** تكبّر الأيقونة نفسها. المطلوب مساحة الضغط، و padding أو min-size بيحلوها.

~~~text الناتج
قبل:
BUTTON «✕» 11×14
BUTTON «✎» 14×14
A «الشروط» 48×21

بعد min-inline-size و min-block-size:
A «الشروط» 48×21     ← لينك جوه جملة، مستثنى في 2.5.8
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** planner أسبوعي بيرتّب الأيام بـ drag and drop بس. ده بيكسر 2.5.7 Dragging Movements. زوّد زرارين لكل كارت «لفوق» و «لتحت» بأسامي فيها اسم اليوم ([[aria-label="انقل الاتنين لفوق"]]).`, done: R`تقدر ترتّب كل الأيام بالكيبورد وبالضغط من غير سحب، وبعد الضغط الـ focus فاضل على نفس الزرار في المكان الجديد، ورسالة «الاتنين بقى رقم ٢» بتتقري في [[role="status"]].`, sol: R`~~~live 500 500 planner.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>planner أسبوعي</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  ol { list-style: none; margin: 0; padding: 0; display: grid; gap: .5rem; max-width: 24rem; }
  li { display: flex; align-items: center; gap: .5rem; padding: .5rem; border: 1px solid #94a3b8; border-radius: .5rem; background: #fff; cursor: grab; }
  li span { flex: 1; }
  button { min-inline-size: 2.75rem; min-block-size: 2.75rem; }
</style>
</head>
<body>
<main>
  <h1>ترتيب الأسبوع</h1>
  <ol id="days"></ol>
  <p id="status" role="status" class="note"></p>
</main>
<script>
  const days = ["السبت", "الأحد", "الاتنين", "التلات", "الأربع"];
  const list = document.getElementById("days");
  const status = document.getElementById("status");
  let dragged = null;

  function render() {
    list.replaceChildren(...days.map((day, i) => {
      const li = document.createElement("li");
      li.draggable = true;
      li.dataset.day = day;
      li.innerHTML = $__bt<span>$__{i + 1}. $__{day}</span>
        <button type="button" data-dir="-1" aria-label="انقل $__{day} لفوق" $__{i === 0 ? "disabled" : ""}>▲</button>
        <button type="button" data-dir="1" aria-label="انقل $__{day} لتحت" $__{i === days.length - 1 ? "disabled" : ""}>▼</button>$__bt;
      return li;
    }));
  }

  function move(day, to) {
    const from = days.indexOf(day);
    days.splice(from, 1);
    days.splice(to, 0, day);
    render();
    status.textContent = $__bt$__{day} بقى رقم $__{to + 1}$__bt;
  }

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const dir = Number(btn.dataset.dir);
    const day = btn.closest("li").dataset.day;
    const to = days.indexOf(day) + dir;
    move(day, to);
    // الزرار اترسم من جديد: رجّع الـ focus لنفس الزرار، ولو بقى disabled للزرار التاني
    const row = list.querySelector($__bt[data-day="$__{day}"]$__bt);
    const same = row.querySelector($__bt[data-dir="$__{dir}"]$__bt);
    (same.disabled ? row.querySelector($__bt[data-dir="$__{-dir}"]$__bt) : same).focus();
  });

  // السحب لسه موجود للي عايزه
  list.addEventListener("dragstart", (e) => { dragged = e.target.dataset.day; });
  list.addEventListener("dragover", (e) => e.preventDefault());
  list.addEventListener("drop", (e) => {
    const target = e.target.closest("li");
    if (target) move(dragged, days.indexOf(target.dataset.day));
  });

  render();
$__lt/script>
</body>
</html>
~~~

**ليه شغال:**

- كل كارت ليه زرارين، والاسم فيه اليوم، فقارئ الشاشة ميقولش «لفوق» ١٠ مرات من غير ما تعرف لفوق إيه.
- [[render()]] بيعيد رسم كل الكروت، فالزرار القديم بيتمسح، والـ focus كان هيروح لـ body. عشان كده بعد النقل بندوّر على نفس الزرار في مكانه الجديد ونعمله [[focus()]].
- أول يوم زرار «فوق» بيبقى [[disabled]]، فلو الزرار اتعطل بننقل لزرار الاتجاه التاني. كده المستخدم مبيقعش في الفراغ.
- [[role="status"]] بيعلن النتيجة. السحب لسه موجود: البند بيطلب بديل، مش إلغاء.

**الغلطة الشائعة:** تعيد الرسم وتنسى الـ focus. الترتيب بيشتغل، بس مستخدم الكيبورد لازم يبدأ من أول الصفحة بعد كل نقلة.

~~~text الناتج
البداية:  1. السبت  2. الأحد  3. الاتنين  4. التلات  5. الأربع
Enter على «انقل الاتنين لفوق»:
          1. السبت  2. الاتنين  3. الأحد  4. التلات  5. الأربع

الـ focus: فضل على «انقل الاتنين لفوق»
role=status: «الاتنين بقى رقم 2»

لما وصل رقم 1: زرار فوق disabled ، والـ focus راح لـ «انقل الاتنين لتحت»
axe صفر ، وعلى 360 مفيش scroll أفقي
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** carousel بيقلب لوحده كل ٣ ثواني ومفيهوش زرار وقوف، و marquee لوجوهات شغال على طول. اكتب لزميلك ٣ سطور: البند اللي بيكسروه، وليه بيضايق مين، والتصليح.`, done: R`الـ ٣ سطور فيهم 2.2.2 Pause, Stop, Hide (أي حركة بتطول أكتر من ٥ ثواني محتاجة وقوف)، وإنها بتضايق اللي بيقرا ببطء أو عنده تشتت أو قارئ شاشة، والتصليح زرار وقوف ظاهر ووقوف مع hover و focus و [[prefers-reduced-motion]].`, sol: R`**إجابة نموذجية:**

> الاتنين بيكسروا 2.2.2 Pause, Stop, Hide: أي حاجة بتتحرك لوحدها أكتر من ٥ ثواني لازم يبقى ليها وقوف.
> بيضايقوا اللي بيقرا ببطء (الشريحة بتتبدّل قبل ما يخلص)، واللي عنده تشتت، ومستخدم قارئ الشاشة.
> التصليح: زرار وقوف ظاهر، والحركة تقف مع hover و focus، ومع [[prefers-reduced-motion]] متبدأش أصلًا.

**شكل التصليح:**

~~~css marquee.css
.marquee:hover .track,
.marquee:focus-within .track { animation-play-state: paused; }

@media (prefers-reduced-motion: reduce) {
  .track { animation: none; }
}
~~~

~~~view 130 150 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; } .marquee { overflow: hidden; border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.75rem 0; }
.track { display: flex; gap: 2rem; width: max-content; animation: scroll 12s linear infinite; } .track a { padding: 0.25rem 0.75rem; background: #e0e7ff; border-radius: 6px; color: #1e3a8a; text-decoration: none; }
@keyframes scroll { to { translate: 50% 0; } }
</style>
<style>
/* من الحل */
.marquee:hover .track,
.marquee:focus-within .track { animation-play-state: paused; }

@media (prefers-reduced-motion: reduce) {
  .track { animation: none; }
}
</style>
</head>
<body>
<p>مرّر الماوس على الشريط أو دوس Tab على لينك جواه: الحركة بتقف.</p>
<div class="marquee"><div class="track"><a href="#">شركة ١</a><a href="#">شركة ٢</a><a href="#">شركة ٣</a><a href="#">شركة ٤</a><a href="#">شركة ٥</a><a href="#">شركة ٦</a></div></div>
</body>
</html>
~~~

**الغلطة الشائعة:** تعتمد على الوقوف بالـ hover بس. على الموبايل مفيش hover، فالزرار الظاهر هو اللي بيوفي البند.

~~~text الناتج
٣ سطور: البند ، ومين بيتضايق ، والتصليح.
(إجابة من الوثائق. نسخة الـ marquee الكاملة في تمرين marquee في درس الحركة.)
~~~` },
          ],
          desc: R`WCAG قواعد من W3C بتقول الموقع يبقى accessible إزاي. متقسمة على 4 مبادئ اسمها POUR: Perceivable (تقدر تدرك المحتوى: alt، وترجمة، وتباين)، و Operable (تقدر تستخدمه: كيبورد، ووقت كفاية، ومفيش حاجة بتومض)، و Understandable (مفهوم: لغة الصفحة، وأخطاء واضحة، وسلوك متوقع)، و Robust (شغال مع قارئات الشاشة: HTML سليم و role و name).

كل مبدأ تحته success criteria، ولكل واحد مستوى: A (الحد الأدنى)، و AA (اللي العقود والقوانين بتطلبه)، و AAA (أعلى، ومحدش بيطلبه على الموقع كله). فـ «WCAG 2.2 AA» معناها كل قواعد A و AA في نسخة 2.2.

نسخة 2.2 (أكتوبر 2023) زوّدت 9 قواعد، منهم 6 في A و AA: الـ focus ميستخباش ورا header ثابت، وبديل للسحب (dragging)، وأهداف اللمس 24×24 على الأقل، والمساعدة في نفس المكان في كل صفحة، ومتطلبش نفس البيانات مرتين، وتسجيل الدخول من غير اختبار ذاكرة (تسمح بالـ paste ومديري كلمات السر). وشالت قاعدة Parsing القديمة.`,
          example: R`html { scroll-padding-top: 5rem; }
.icon-btn { min-inline-size: 24px; min-block-size: 24px; }
<a href="/help" class="help-link">مساعدة</a>
<label><input type="checkbox" name="billing_same" checked> عنوان الفاتورة هو نفس عنوان الشحن</label>
<input type="password" name="password" autocomplete="current-password">
<button type="button" aria-label="انقل لفوق">↑</button>`,
          try: R`خد صفحة من مشروعك وامشي على الـ 6 قواعد الجديدة: دوس Tab تحت الـ header الثابت (الـ focus بيستخبى؟)، وقيس أصغر زرار أيقونة في DevTools، ودوّر على أي حاجة بتتسحب (ترتيب، slider)، وشوف لينك المساعدة في نفس المكان في كل صفحة؟ وفي الـ checkout بتطلب العنوان مرتين؟ وفي تسجيل الدخول جرّب تعمل paste في الباسورد.`,
          flag: "script",
          deep: {
            why: R`العملاء الكبار والحكومات والبنوك بيطلبوا WCAG AA في العقد. وفيه قوانين: الـ European Accessibility Act بقى مطبّق من يونيو 2025 على منتجات وخدمات كتير بتتباع في أوروبا (متاجر، وبنوك، وتذاكر)، وفي أمريكا قضايا الـ ADA على المواقع كتير. والقوانين دي غالبًا بتشاور على WCAG 2.1 AA (بشكل مباشر أو من خلال مواصفات زي EN 301 549)، و 2.2 متوافقة معاها، فلو اشتغلت على 2.2 AA انت مغطي الاتنين. وسؤال «تعرف إيه عن WCAG؟» بيتسأل في انترفيوهات الفرونت.`,
            how: R`القواعد الجديدة في 2.2 بأرقامها: 2.4.11 Focus Not Obscured (Minimum) في AA: العنصر اللي عليه focus ميبقاش مستخبي كله ورا sticky header أو cookie banner، والحل [[scroll-padding-top]] بارتفاع الـ header. و 2.5.7 Dragging Movements في AA: أي حاجة بتتعمل بالسحب ليها بديل بضغطة (أزرار فوق وتحت للترتيب). و 2.5.8 Target Size (Minimum) في AA: أي هدف بيتضغط 24×24 CSS px على الأقل أو حواليه مسافة كفاية (مع استثناءات زي اللينكات جوه الكلام). و 3.2.6 Consistent Help في A: لو فيه مساعدة (تواصل، شات) تبقى في نفس الترتيب في كل الصفحات. و 3.3.7 Redundant Entry في A: متطلبش من المستخدم يكتب حاجة كتبها قبل كده في نفس العملية (اعرضها أو خليه يختارها). و 3.3.8 Accessible Authentication (Minimum) في AA: متطلبش تذكّر أو حل لغز عشان يدخل، يعني اسمح بالـ paste و autocomplete ومديري كلمات السر، و CAPTCHA بصور لازم ليها بديل.

وفيه 3 في AAA: 2.4.12 (الـ focus ميستخباش خالص)، و 2.4.13 Focus Appearance (شكل الـ focus بمقاس وتباين محددين)، و 3.3.9 (دخول من غير أي اختبار حتى التعرف على صور).

و 4.1.1 Parsing اتشالت لأن المتصفحات وقارئات الشاشة بقت بتتعامل مع الـ HTML الغلط بنفس الطريقة.

POUR مش checklist، هي طريقة تفكير: لكل مكون اسأل: حد أعمى يدركه؟ حد من غير ماوس يستخدمه؟ حد مشتت يفهمه؟ وقارئ الشاشة يعرف هو إيه؟`,
            when: R`في بداية المشروع (التصميم بيحدد التباين وأحجام الأزرار)، وفي كل review لمكون جديد، وقبل أي تسليم لعميل كبير. والمعيار العملي: 2.2 AA.`,
            mistakes: R`تفتكر AAA هو الهدف فتيأس، أو A كفاية فتسقط في عقد. تمنع الـ paste في حقل الباسورد «للأمان» (بيكسر 3.3.8 وبيخلي الناس تختار باسوردات أضعف). header ثابت بياكل الحقل اللي عليه الـ focus. أيقونات 16px من غير مساحة حواليها. و «الموقع accessible عشان Lighthouse 100»: ده مش WCAG. وفي الانترفيو: «AA ولا AAA؟» الإجابة AA، و AAA لأجزاء معينة لو المستخدمين محتاجينها.`
          },
          teach: R`## كل سطر في المثال = قاعدة من الجديد في 2.2

الأرقام زي [[2.4.11]] هي أرقام القواعد (success criteria) في WCAG: الرقم الأول المبدأ (1 Perceivable، و 2 Operable، و 3 Understandable، و 4 Robust)، والتاني الـ guideline، والتالت القاعدة نفسها. المثال سطرين CSS وأربع عناصر HTML، كل واحد بيحل قاعدة. حطيناهم في صفحة فيها header ثابت ارتفاعه 5rem و 30 حقل، وجربناها في Chrome من Playwright.

---

## ١. 2.4.11 Focus Not Obscured: [[html { scroll-padding-top: 5rem; }]]

- [[html]]: الـ selector هو العنصر الجذر، لأنه هو اللي بيعمل scroll للصفحة.
- [[scroll-padding-top]]: «لما المتصفح يعمل scroll عشان يوريك عنصر، اعتبر إن أول 5rem من فوق مش موجودين». 5rem = 80px (الـ rem = حجم خط الـ html، 16px افتراضيًا).
- القيمة لازم تبقى قد ارتفاع الـ header الثابت أو أكتر.

جربنا لينك لـ [[#f10]] و [[scrollIntoView()]]، ودول بيحطوا العنصر في أول الشاشة:

~~~text اتقاس في Chrome (header ارتفاعه 80px)
من غير scroll-padding-top:   الحقل top = 0    ← مستخبي كله ورا الـ header
مع scroll-padding-top: 5rem: الحقل top = 80   ← تحت الـ header على طول
~~~

ومع الـ Tab نفسه: Chrome بيحط الحقل اللي خد focus في نص الشاشة لو كان برا الشاشة، فاتنقل من top=289 لـ top=329 لما ضفنا الـ padding (النص اتحسب من المساحة الباقية بعد الـ 80px). يعني القاعدة دي بتحمي كل الطرق اللي المتصفح بيعمل بيها scroll لعنصر.

---

## ٢. 2.5.8 Target Size: [[.icon-btn { min-inline-size: 24px; min-block-size: 24px; }]]

- [[min-inline-size]]: أقل عرض، بس بالاسم «المنطقي»: inline = اتجاه الكلام (أفقي في العربي والإنجليزي).
- [[min-block-size]]: أقل ارتفاع (block = الاتجاه اللي السطور بتنزل فيه).
- ليه مش [[min-width]]؟ نفس النتيجة في صفحة أفقية، بس الأسماء المنطقية بتفضل صح لو الكتابة رأسي.

عملنا زرار [[↑]] من غير padding وخطه 10px، مرة بالكلاس ومرة من غيره:

~~~text اتقاس في Chrome
مع .icon-btn:   24.0 × 24.0
من غيره:        5.0 × 10.0
~~~

5×10 بكسل هدف مستحيل تدوس عليه بصباعك. الـ 24 هي الحد الأدنى في AA (والـ 44 اللي بتسمع عنها في AAA وفي توصيات Apple).

---

## ٣. 3.2.6 Consistent Help: [[<a href="/help" class="help-link">مساعدة</a>]]

سطر HTML عادي: لينك للمساعدة. القاعدة مش في الكود نفسه، في **مكانه**: لو موقعك فيه مساعدة، تبقى في نفس الترتيب في كل الصفحات (مثلًا دايمًا آخر حاجة في الـ header). فالمكان الطبيعي للسطر ده هو الـ layout المشترك، مش كل صفحة لوحدها.

---

## ٤. 3.3.7 Redundant Entry: الـ checkbox

~~~text HTML
<label><input type="checkbox" name="billing_same" checked> عنوان الفاتورة هو نفس عنوان الشحن</label>
~~~

- [[<label>]] حوالين الـ input: الكلام اللي جواه بقى اسم الـ checkbox، والضغط على الكلام بيعلّم المربع.
- [[name="billing_same"]]: الاسم اللي بيتبعت مع الفورم.
- [[checked]]: attribute من غير قيمة = متعلّم من الأول.

شجرة الـ accessibility في Chrome:

~~~text
- checkbox "عنوان الفاتورة هو نفس عنوان الشحن" [checked]
~~~

الفكرة: المستخدم كتب عنوان الشحن خلاص، فمتطلبوش تاني. ده أسهل كتير على أي حد، ومهم جدًا لحد بيكتب ببطء أو بيتلخبط.

---

## ٥. 3.3.8 Accessible Authentication: الباسورد

~~~text HTML
<input type="password" name="password" autocomplete="current-password">
~~~

- [[type="password"]]: الحروف بتظهر نقط.
- [[autocomplete="current-password"]]: بيقول للمتصفح ولمدير كلمات السر «ده باسورد موجود، املاه». ولو صفحة إنشاء حساب: [[new-password]] (فيقترح باسورد جديد).
- اللي **مش** موجود مهم بنفس القدر: مفيش [[onpaste]] بيمنع اللصق. منع الـ paste بيجبر المستخدم يفتكر الباسورد ويكتبه، وده بالظبط «اختبار الذاكرة» اللي القاعدة بتمنعه.

---

## ٦. 2.5.7 Dragging Movements: زرار بدل السحب

~~~text HTML
<button type="button" aria-label="انقل لفوق">↑</button>
~~~

- [[type="button"]]: من غيرها الزرار جوه فورم بيبقى submit افتراضيًا ويبعت الفورم.
- [[aria-label="انقل لفوق"]]: السهم لوحده مش اسم مفهوم. شجرة Chrome:

~~~text
مع aria-label:  button "انقل لفوق"
من غيره:        button "↑"
~~~

لو قايمة بتترتب بالسحب، الزرار ده (ومعاه «انقل لتحت») بيخلّي اللي مبيعرفش يسحب (رعشة في الإيد، أو كيبورد بس) يرتّب برضه.

---

## الملخص

| السطر | القاعدة | المستوى | الفكرة |
|---|---|---|---|
| [[scroll-padding-top: 5rem]] | 2.4.11 | AA | الـ focus ميستخباش ورا header ثابت |
| [[min-inline-size: 24px]] | 2.5.8 | AA | الهدف 24×24 على الأقل |
| لينك المساعدة | 3.2.6 | A | نفس المكان في كل صفحة |
| checkbox «نفس العنوان» | 3.3.7 | A | متطلبش نفس البيانات مرتين |
| [[autocomplete]] ومن غير منع paste | 3.3.8 | AA | دخول من غير اختبار ذاكرة |
| زرار «انقل لفوق» | 2.5.7 | AA | بديل بضغطة لأي سحب |

## الخلاصة

- «WCAG 2.2 AA» = كل قواعد A و AA في النسخة 2.2، والقواعد الست دي هي الجديد فيها على مستوى A و AA.
- أغلبها سطر واحد: [[scroll-padding-top]]، و min size، و [[autocomplete]]، و زرار بديل.
- القواعد عن تجربة المستخدم، مش عن الكود: لينك المساعدة صح أو غلط حسب مكانه.`,
          lines: [
            R`2.4.11: لما Tab ينقلك لعنصر تحت الـ header الثابت، المتصفح يسيب 5rem فوقه فميستخباش.`,
            "2.5.8: أي زرار أيقونة 24×24 على الأقل.",
            "3.2.6: لينك المساعدة في نفس المكان في كل صفحة (في الـ header أو الـ footer).",
            "3.3.7: متطلبش العنوان مرتين، خليه يختار «نفس العنوان».",
            R`3.3.8: [[autocomplete]] ومفيش منع للـ paste، فمدير كلمات السر يشتغل.`,
            "2.5.7: أزرار تنقل العنصر كبديل للسحب."
          ],
          sol: R`النتيجة المعتادة في أول مرة: الـ focus بيستخبى ورا الـ header لما تعمل Tab وانت نازل (الحل [[scroll-padding-top]] بارتفاع الـ header على [[html]])، وفيه أزرار أيقونات أصغر من 24px (زرار قفل المودال أو أيقونات الجدول غالبًا)، وقوايم بتترتب بالسحب بس من غير أزرار.

في تسجيل الدخول: لو الـ paste اتمنع (فيه [[onPaste={e => e.preventDefault()}]] أو مكتبة بتعمل كده) ده سقوط في 3.3.8، شيله. ولو الـ checkout بيطلب عنوان الفاتورة والشحن كل واحد لوحده من غير اختيار «نفس العنوان»، ده 3.3.7.

لو ملقيتش حاجة خالص، جرّب على الموبايل: أغلب مشاكل 2.5.8 بتبان هناك.`
        },
        {
          cmd: "axe و Lighthouse",
          ref: [
            { t: "axe-core (GitHub)", url: "https://github.com/dequelabs/axe-core" },
            { t: "axe-core: rule descriptions", url: "https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md" },
            { t: "Playwright: Accessibility testing", url: "https://playwright.dev/docs/accessibility-testing" },
            { t: "Chrome: Lighthouse accessibility scoring", url: "https://developer.chrome.com/docs/lighthouse/accessibility/scoring" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "الفحص الأوتوماتيك: بيمسك إيه وبيفوّت إيه؟",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة من غير [[lang]]، فيها [[<img>]] من غير alt، و [[<input type="email">]] من غير label، وزرار جواه svg بس، وكلام لونه [[#aaa]] على أبيض، و [[<a href="/x"></a>]] فاضي، ومفيش [[h1]]. axe هيطلّع أنهي rules؟ اكتب لستة، وبعدين شغّله.`, done: R`axe-core 4.14 على Chrome 156 طلّع ٧: [[button-name]] و [[color-contrast]] و [[html-has-lang]] و [[image-alt]] و [[label]] و [[link-name]] و [[page-has-heading-one]]. ولما شغّلته بـ [[withTags(["wcag2a","wcag2aa"])]] الأخيرة اختفت لأنها best-practice مش بند WCAG.`, sol: R`~~~live 120 120 page.html
<!doctype html>
<html>
<head><meta charset="utf-8"><title>صفحة فيها مشاكل</title>
<style>p { color: #aaa; }</style></head>
<body>
<main>
  <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="50" height="50">
  <input type="email">
  <button><svg width="16" height="16"><path d="M0 8h16"/></svg></button>
  <p>نص باهت</p>
  <a href="/x"></a>
</main>
</body>
</html>
~~~

**التوقع:** كل مشكلة ليها rule:

| المشكلة | الـ rule | النوع |
|---|---|---|
| من غير [[lang]] | [[html-has-lang]] | WCAG |
| [[<img>]] من غير alt | [[image-alt]] | WCAG |
| [[input]] من غير label | [[label]] | WCAG |
| زرار جواه svg بس | [[button-name]] | WCAG |
| [[#aaa]] على أبيض | [[color-contrast]] | WCAG |
| لينك فاضي | [[link-name]] | WCAG |
| مفيش h1 | [[page-has-heading-one]] | best-practice |

**فخ مهم في العربي:** التجربة الأولى كان الكلام «كلام باهت»، و axe مطلّعش [[color-contrast]] خالص، ولا حتى في [[incomplete]]. بنفس اللون: «نص باهت» اتمسك، و «كلام باهت» و «لا باهت» و «كلمة باهتة» و «سلام عليكم» مانمسكوش. الأقرب إن فحص axe للـ ligature بيتلخبط من الحروف العربي الموصولة. فمتعتمدش على axe لوحده للتباين في العربي: قس الألوان نفسها.

**الغلطة الشائعة:** تستنتج من التقرير النضيف إن الألوان سليمة.

~~~text الناتج
axe-core 4.14 على Chrome 156:
button-name ، color-contrast ، html-has-lang ، image-alt ،
label ، link-name ، page-has-heading-one

بـ wcag2a و wcag2aa بس: نفس اللستة من غير page-has-heading-one
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** على صفحة واحدة شغّل axe و Lighthouse › Accessibility، وبعدين اعمل فيها ٣ حاجات غلط مفيش أداة بتشوفها: [[alt="IMG_2041.jpg"]]، وترتيب Tab بالعكس بـ [[order]] في flex، و [[outline: none]] على زرار من غير بديل.`, done: R`جدول: عدد مشاكل كل أداة قبل وبعد التغييرات التلاتة. الأرقام ماتغيرتش أو اتغيرت قليل، فكتبت إن الفحص الأوتوماتيك بيمسك «الحاجة موجودة ولا لأ» مش «هي صح ولا لأ».`, sol: R`نضيفة:

~~~live 210 210 clean.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صفحة شكلها سليم</title>
<meta name="description" content="تجربة">
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  nav { display: flex; }
  nav a { padding: .75rem; }
</style>
</head>
<body>
<header><nav aria-label="الرئيسية"><a href="/1">واحد</a><a href="/2">اتنين</a><a href="/3">تلاتة</a></nav></header>
<main>
  <h1>منتجاتنا</h1>
  <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="50" height="50" alt="سماعة سودا">
  <button id="plain" type="button">اشتري</button>
</main>
</body>
</html>
~~~

بعد الـ ٣ حاجات الغلط:

~~~live 210 210 broken.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صفحة شكلها سليم</title>
<meta name="description" content="تجربة">
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  nav { display: flex; }
  nav a:first-child { order: 3; }
  nav a:nth-child(2) { order: 2; }
  nav a:last-child { order: 1; }
  nav a { padding: .75rem; }
  #plain { outline: none; }
</style>
</head>
<body>
<header><nav aria-label="الرئيسية"><a href="/1">واحد</a><a href="/2">اتنين</a><a href="/3">تلاتة</a></nav></header>
<main>
  <h1>منتجاتنا</h1>
  <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="50" height="50" alt="IMG_2041.jpg">
  <button id="plain" type="button">اشتري</button>
</main>
</body>
</html>
~~~

**الفكرة:** الأدوات بتسأل «الحاجة موجودة؟»، مش «هي صح؟».

- [[alt="IMG_2041.jpg"]]: فيه alt، فالأداة راضية. بس القارئ هيقول اسم ملف.
- [[order]]: ترتيب الشكل بقى عكس ترتيب الـ HTML، فـ Tab بيمشي عكس اللي شايفه.
- [[outline: none]]: مفيش إطار، والأدوات مبتجرّبش Tab فعلًا.

**القاعدة المعروفة:** الفحص الأوتوماتيك بيلاقي جزء من المشاكل بس. الباقي محتاج جولة كيبورد وقارئ شاشة، وده في الدرس اللي جاي.

**الغلطة الشائعة:** تعتبر 100 في Lighthouse شهادة accessibility.

~~~text الناتج
                        axe     Lighthouse
الصفحة النضيفة          0       100
بعد الـ ٣ حاجات الغلط   0       100

الأرقام متغيرتش خالص، رغم إن الصفحة بقت أوحش بوضوح.
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** اختبار Playwright واحد بيلف على ٣ صفحات بـ [[for]]، ويشغّل axe بـ [[.exclude("#chat-widget")]] لويدجت من برا، ويحط الـ JSON كـ attachment بـ [[testInfo.attach]].`, done: R`لو صفحة واحدة فيها مشكلة الاختبار بيقع ويقول اسمها، والتقرير فيه ملف JSON لكل صفحة، والويدجت مش داخل في النتيجة.`, sol: R`~~~js a11y.spec.mjs
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/home.html", "/products.html", "/contact.html"];

for (const path of pages) {
  test($__btمفيش مشاكل accessibility في $__{path}$__bt, async ({ page }, testInfo) => {
    await page.goto(process.env.BASE + path);

    const results = await new AxeBuilder({ page }).exclude("#chat-widget").analyze();

    await testInfo.attach($__btaxe$__{path.replace("/", "-")}.json$__bt, {
      body: JSON.stringify(results.violations, null, 2),
      contentType: "application/json",
    });

    const problems = results.violations.map((v) => $__bt$__{v.id}: $__{v.nodes.map((n) => n.target).join(", ")}$__bt);
    expect(problems).toEqual([]);
  });
}
~~~

~~~js playwright.config.mjs
export default {
  testDir: ".",
  testMatch: "a11y.spec.mjs",
  outputDir: "results",
  reporter: [["line"], ["json", { outputFile: "report.json" }]],
  use: { channel: "chrome", headless: true },
};
~~~

~~~bash
npm i -D @playwright/test @axe-core/playwright
BASE=http://localhost:4000 npx playwright test
~~~

**ليه شغال:**

- [[for]] بيعمل test لكل صفحة، فالفشل بيقول اسم الصفحة.
- [[.exclude("#chat-widget")]]: الويدجت مش بتاعك، فمش هتقدر تصلّحه. استبعده بالاسم، وخليك واعي إنك استبعدته.
- [[testInfo.attach]] بيحط الـ JSON في التقرير، قبل الـ [[expect]]، عشان يتحفظ حتى لو الاختبار وقع.

في المعمل [[home.html]] فيها زرار من غير اسم جوه [[#chat-widget]]، و [[contact.html]] فيها صورة من غير alt.

**الغلطة الشائعة:** تحط الـ attach بعد الـ [[expect]]. لما الاختبار يقع، السطر ده مبيشتغلش، وتخسر التقرير في الوقت اللي محتاجه.

~~~text الناتج
1 failed
2 passed (3.0s)

/contact.html:
+ Array [
+   "image-alt: img",
+ ]

attachments:
home      نجح   axe-home.html.json       (زرار الويدجت مش في النتيجة)
products  نجح   axe-products.html.json
contact   فشل   axe-contact.html.json
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** اختبار مكتوب [[expect(results.violations.length).toBe(0)]]، ولما بيقع بيقول بس «Expected: 0، Received: 3». غيّره بحيث الفشل يطبع اسم كل rule وأول selectors.`, done: R`الفشل بقى بيطبع حاجة زي [[image-alt: img.hero]] لكل مشكلة، من [[violations.map(v => v.id + ": " + v.nodes.map(n => n.target).join(", "))]] أو [[toEqual([])]].`, sol: R`قبل:

~~~js before.spec.mjs
expect(results.violations.length).toBe(0);
~~~

بعد:

~~~js after.spec.mjs
const problems = results.violations.map((v) => $__bt$__{v.id}: $__{v.nodes.map((n) => n.target).join(", ")}$__bt);
expect(problems).toEqual([]);
~~~

**ليه:** [[toBe(0)]] بيقارن رقم، فالفشل بيقول «3» بس، وتضطر تشغّل الاختبار تاني وتطبع. [[toEqual([])]] بيقارن لستة نصوص، فـ Playwright بيطبع الـ diff كله: اسم الـ rule وأول selector، من غير تغيير في معنى الاختبار.

**الغلطة الشائعة:** تطبع [[violations]] كلها بـ [[console.log]]. ده آلاف الأسطر من HTML. سطر لكل مشكلة كفاية، والـ JSON في الـ attachment.

~~~text الناتج
قبل:
Expected: 0
Received: 1

بعد:
+ Array [
+   "image-alt: img",
+ ]
~~~` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** شغّل Lighthouse من الترمنال بـ [[--only-categories=accessibility --output=json]] على صفحتك، واكتب سكربت بيقرا الملف ويطبع الدرجة (‏[[categories.accessibility.score]] × 100) وكل audit درجته صفر بعنوانه وعدد عناصره.`, done: R`السكربت بيطبع نفس الدرجة اللي في DevTools، ولستة المشاكل بنفس عددها، ولو الملف مش موجود أو مش JSON بيطبع رسالة واضحة.`, sol: R`~~~bash
npx lighthouse http://localhost:4000/page --quiet --only-categories=accessibility --output=json --output-path=lh.json
node lh-report.mjs lh.json
~~~

~~~js lh-report.mjs
import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "lh.json";
let report;
try {
  report = JSON.parse(readFileSync(file, "utf8"));
} catch (err) {
  console.error($__btمش قادر أقرا $__{file}: $__{err.message}$__bt);
  process.exit(1);
}

const category = report.categories.accessibility;
console.log($__btالدرجة: $__{Math.round(category.score * 100)}$__bt);

for (const ref of category.auditRefs) {
  const audit = report.audits[ref.id];
  if (audit.score !== 0) continue;
  const count = audit.details?.items?.length ?? 0;
  console.log($__bt- $__{audit.title} ($__{count})$__bt);
}
~~~

**ليه:**

- [[categories.accessibility.score]] من 0 لـ 1، فبنضرب في 100.
- [[auditRefs]] لستة الـ audits بتاعة الفئة دي، والنتيجة نفسها في [[report.audits[id]]].
- [[score !== 0]] بيتخطى اللي عدّى، واللي [[null]] (مش منطبق).
- [[details?.items?.length ?? 0]]: مش كل audit ليه عناصر.
- [[try/catch]] بيغطي الملف المش موجود والـ JSON البايظ، و [[process.exit(1)]] عشان الـ CI يعرف.

**الغلطة الشائعة:** تعمل [[score < 1]]. بعض الـ audits بتاخد درجات جزئية أو [[null]]، فالعدد يختلف عن اللي الأداة بتعرضه.

~~~text الناتج
$ node lh-report.mjs lh.json
الدرجة: 44
- Buttons do not have an accessible name (1)
- $__bt<html>$__bt element does not have a $__bt[lang]$__bt attribute (1)
- Image elements do not have $__bt[alt]$__bt attributes (1)
- Form elements do not have associated labels (1)
- Links do not have a discernible name (1)

$ node lh-report.mjs nope.json
مش قادر أقرا nope.json: ENOENT: no such file or directory ...
(exit 1)

ملف مش JSON:
مش قادر أقرا targets.js: Unexpected token '.' ... is not valid JSON
(exit 1)
~~~

(التقرير ده اتولّد من الـ Node API بتاع Lighthouse 13.6، بنفس شكل الـ JSON.)` },
          ],
          desc: R`axe DevTools (extension من Deque) و Lighthouse › Accessibility (جوه Chrome DevTools، وبيستخدم axe-core من جوه) بيفحصوا الصفحة في ثواني: صور من غير alt، وحقول من غير label، وتباين ضعيف، وأزرار ملهاش اسم، و ids متكررة، و aria غلط، وصفحة من غير [[lang]].

بس بيفوّتوا كتير: مبيعرفوش الـ alt ده بيوصف الصورة صح ولا لأ، ولا ترتيب الـ focus منطقي، ولا فيه keyboard trap، ولا الـ div اللي عليه onClick المفروض يبقى زرار. الأرقام المشهورة إن الأدوات دي بتغطي جزء بس من قواعد WCAG (أقل من النص في أغلب التقديرات)، فـ Lighthouse 100 مش معناها إن الموقع accessible.

وتقدر تشغّل axe في الاختبارات نفسها (Playwright مثلًا) عشان أي مشكلة واضحة متدخلش الـ main تاني.`,
          example: R`import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('الصفحة الرئيسية مفيهاش مشاكل a11y واضحة', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});`,
          try: R`اعمل صفحة فيها 5 مشاكل: [[<input placeholder="ابحث">]] من غير label، و [[<img src="a.png">]] من غير alt، و [[<button>]] جواه أيقونة SVG بس، وكلام [[color: #aaa]] على أبيض، و [[<div onclick="save()">حفظ</div>]]. شغّل axe DevTools و Lighthouse › Accessibility، وعدّ كل واحد مسك كام من الـ 5. أو من التيرمنال: [[npx lighthouse http://localhost:5173 --only-categories=accessibility --view]].`,
          flag: "script",
          deep: {
            why: R`الفحص الأوتوماتيك رخيص وسريع ومبيتعبش، فبيمسك المشاكل الواضحة قبل ما توصل لحد. بس لو اعتمدت عليه لوحده هتفتكر إنك خلصت وانت لسه في النص، ودا اللي بيحصل في مشاريع كتير: score أخضر وموقع مستحيل بالكيبورد.`,
            how: R`axe-core بيمشي على الـ DOM ويطبق قواعد (rules) ليها tags زي [[wcag2a]] و [[wcag2aa]] و [[wcag22aa]] و [[best-practice]]. كل قاعدة بتطلّع violations (غلط أكيد) أو incomplete (محتاج إنسان يبص، زي تباين الكلام فوق صورة أو gradient). و axe قاصد يبقى «zero false positives»: لو قال غلط يبقى غلط، بس ده معناه إنه بيسكت عن حاجات مش متأكد منها.

Lighthouse بيشغّل جزء من قواعد axe ويحسب score بأوزان. الـ score ده للمتابعة بس: مشكلة واحدة critical (زرار الدفع ملوش اسم) ممكن تسيب الـ score فوق 90.

اللي مستحيل على أداة: الـ alt مناسب؟ ([[alt="صورة"]] بيعدّي). العنوان بيوصف المحتوى؟ ترتيب الـ Tab منطقي؟ المودال بيرجّع الـ focus؟ div عليه onClick (الأداة شايفة div عادي فيه كلام، والـ listener مش باين في الـ HTML). المحتوى بيتقري بترتيب منطقي بعد CSS grid؟

في الـ CI: [[@axe-core/playwright]] مع [[withTags]] بيمنع أي regression واضحة. وفي React فيه كمان axe في اختبارات Vitest (الدرس الجاي).`,
            when: R`axe DevTools وانت بتشتغل على أي صفحة جديدة. Lighthouse قبل الـ release. و axe في Playwright على أهم الصفحات (الرئيسية، والتسجيل، والدفع) في كل PR. وبعد كل ده، الفحص اليدوي (بعد درسين).`,
            mistakes: R`Lighthouse 100 = تمام. تتجاهل الـ incomplete أو «Needs review» (غالبًا فيها التباين الحقيقي). تفحص الصفحة وهي مقفولة بس (المودال والمنيو المفتوحة ليهم مشاكل تانية، افتحهم وافحص تاني). تحط [[disableRules]] عشان الاختبار يعدّي. وفي الانترفيو: «بتختبر الـ accessibility إزاي؟» لو قلت Lighthouse بس ده ضعيف: قول أوتوماتيك (axe في CI) + lint + كيبورد يدوي + قارئ شاشة للمسارات المهمة.`
          },
          teach: R`## اختبار Playwright بيفتح الصفحة ويشغّل axe عليها

المثال اختبار واحد: افتح الصفحة، شغّل axe-core بقواعد WCAG من A لـ 2.2 AA، واتأكد إن مفيش ولا مخالفة. شغّلناه حرفيًا ([[@playwright/test]] 1.63 و [[@axe-core/playwright]] 4.13 على Chrome) على صفحتين: صفحة سليمة، وصفحة فيها الـ 5 مشاكل اللي في «جرّب».

---

## ١. الـ imports

~~~text a11y.spec.mjs
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
~~~

- [[{ test, expect }]]: الأقواس دي معناها «هات الحاجتين دول بالاسم» من الباكدج. [[test]] بيعرّف اختبار، و [[expect]] بيتأكد من قيمة.
- [[AxeBuilder]] من غير أقواس: ده الـ default export، الحاجة الأساسية اللي الباكدج بيطلّعها. اسمه Builder لأنك بتبني الإعداد خطوة خطوة وبعدين تشغّله.

## ٢. الاختبار

~~~text
test('الصفحة الرئيسية مفيهاش مشاكل a11y واضحة', async ({ page }) => {
~~~

- أول argument: اسم الاختبار، بيظهر في النتيجة.
- [[async ({ page }) => {]]: دالة [[async]] (جواها [[await]]). و Playwright بيدّيها object فيه حاجات جاهزة اسمها fixtures، و [[{ page }]] بيطلّع منه تاب متصفح جديد.
- [[a11y]] اختصار accessibility: 11 حرف بين الـ a والـ y.

## ٣. فتح الصفحة

~~~text
await page.goto('/');
~~~

[[await]] = استنى لحد ما الصفحة تحمّل. و [[/]] مسار نسبي، بيتركّب على [[baseURL]] اللي في [[playwright.config]] (عندنا كان سيرفر محلي على [[http://localhost:47913]]).

## ٤. تشغيل axe (السطور 5 لـ 7)

~~~text
const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
  .analyze();
~~~

من جوه لبرة:

1. [[new AxeBuilder({ page })]]: اعمل builder مربوط بالتاب ده.
2. [[.withTags([...])]]: شغّل القواعد اللي عليها التاجات دي بس. كل تاج = نسخة ومستوى:

| التاج | يعني |
|---|---|
| [[wcag2a]] و [[wcag2aa]] | قواعد WCAG 2.0 مستوى A و AA |
| [[wcag21a]] و [[wcag21aa]] | اللي اتزاد في 2.1 |
| [[wcag22aa]] | اللي اتزاد في 2.2 (زي [[target-size]]) |

ومن غير [[best-practice]]: دي قواعد كويسة بس مش جزء من WCAG، فممكن توقّع الاختبار على حاجة مش مطلوبة قانونًا.

3. [[.analyze()]]: بيحقن axe-core في الصفحة ويشغّله ويرجّع النتيجة. النقط اللي في أول السطور معناها إن كل method بترجّع نفس الـ builder، فبتكمّل عليه (method chaining).

[[results]] فيه أربع قوايم: [[violations]] (غلط أكيد)، و [[incomplete]] (محتاج إنسان)، و [[passes]]، و [[inapplicable]] (القاعدة ملهاش عناصر تفحصها).

## ٥. الحكم

~~~text
expect(results.violations).toEqual([]);
~~~

[[toEqual([])]] = لازم تبقى array فاضية. لو فيها حاجة، الاختبار بيقع ويطبع الفرق.

---

## النتيجة على الصفحة السليمة

~~~text الناتج (Playwright)
  ok 1 a11y.spec.mjs:3:1 › الصفحة الرئيسية مفيهاش مشاكل a11y واضحة (1.5s)
  1 passed (2.7s)
~~~

## النتيجة على صفحة الـ 5 مشاكل

~~~text الناتج (مختصر)
violations: button-name (critical, 1 عنصر), image-alt (critical, 1 عنصر)

Error: expect(received).toEqual(expected) // deep equality
- Expected  -   1
+ Received  + 173
+     "id": "button-name",
+     "impact": "critical",
+     "message": "Element does not have inner text that is visible to screen readers",
~~~

الـ 173 سطر دول تفاصيل كل مخالفة: العنصر، وليه، ولينك [[helpUrl]] بيشرح الحل.

| المشكلة | axe مسكها؟ |
|---|---|
| [[<img src="a.png">]] من غير alt | ✓ [[image-alt]] |
| [[<button>]] جواه SVG بس | ✓ [[button-name]] |
| [[<input placeholder="ابحث">]] من غير label | ✗ بيعتبر الـ placeholder اسم |
| [[<div onclick>]] | ✗ شايفه div عادي فيه كلام |
| [[color: #aaa]] على أبيض | ✗ لو الكلام عربي، ✓ لو إنجليزي |

### ليه التباين اتفوّت في الكلام العربي؟

جربنا [[<p style="color:#aaa">]] بكلام إنجليزي: axe طلّع [[color-contrast]] بنسبة 2.32. وبنفس الصفحة بكلام عربي متصل: ولا violation ولا incomplete. ولما سألنا axe نفسه ([[axe.commons.text.isIconLigature]]) عن الكلام «كلام باهت» قال [[true]]، وعن «ك ل ا م» (حروف منفصلة) قال [[false]]. يعني الحروف العربية المتصلة شكلها عنده زي أيقونة من خط أيقونات (icon ligature)، فبيتخطاها. ولقينا نفس الحاجة في Lighthouse 13.5:

~~~text Lighthouse › Accessibility على نفس الصفحة
كلام عربي:     score 75   فشل: button-name, image-alt         (color-contrast ناجح!)
كلام إنجليزي:  score 67   فشل: button-name, color-contrast, image-alt
~~~

فالـ score العالي على موقع عربي مش ضمان للتباين: قيسه بإيدك.

**وفيه حاجة بتخلّيها أسوأ في صفحة كاملة:** axe بيعدّ لكل [[font-family]]. بعد ٣ نصوص في نفس الخط كلهم «ligature»، بيعتبر **الخط كله** خط أيقونات ويتخطى كل كلام بيه في الصفحة، حتى الكلام اللي لو لوحده كان هيتقاس. اتقاس على axe-core 4.14.0 و Chrome 157:

~~~text color-contrast على فقرة عربي لونها #aaa
صفحة فيها الفقرة دي بس:                          violations 1 (2.32)
نفس الفقرة في صفحة فيها هيدر عربي (لوجو و ٣ لينكات): inapplicable، ولا عنصر اتقاس
isIconLigature بالترتيب: ICON (title)، ICON «بيت الخط»، ICON «الكورسات»، ICON «أسئلة»…
~~~

يعني الفقرة الواحدة اتمسكت، وفي صفحة حقيقية الهيدر لوحده كفاية يطفي القاعدة. أداة بتحسب التباين بنفسها موجودة في مشروع «أداة فحص بتاعتك» تحت.

---

## Lighthouse من الترمنال

~~~bash
npx lighthouse http://localhost:5173 --only-categories=accessibility --view
~~~

- [[npx lighthouse]]: شغّل Lighthouse من npm من غير تسطيب دايم.
- [[--only-categories=accessibility]]: الـ accessibility بس (من غير Performance و SEO...).
- [[--view]]: افتح التقرير في المتصفح بعد ما يخلص. (احنا استخدمنا [[--output=json]] عشان نقرا الأرقام.)

## الخلاصة

- [[AxeBuilder]] + [[withTags]] + [[analyze]] + [[toEqual([])]] = اختبار بيوقّع أي مشكلة a11y واضحة في الـ CI.
- الأداة بتمسك اللي ملوش اسم أو alt بثقة، وبتفوّت المعنى (placeholder بدل label، و div بدل button).
- في المواقع العربي، فحص التباين الأوتوماتيك ممكن يسكت تمامًا.`,
          lines: [
            R`[[test]] و [[expect]] من Playwright Test: الأولى بتعرّف اختبار، والتانية بتتأكد من النتيجة.`,
            "axe مخصوص لـ Playwright.",
            R`اختبار واحد للصفحة الرئيسية، و [[page]] متصفح جديد فاضي بيتعمل لكل اختبار.`,
            "افتح الصفحة (الـ baseURL في الـ config).",
            "شغّل axe على الصفحة المفتوحة...",
            "...بقواعد WCAG من A لـ 2.2 AA بس (من غير best-practice).",
            R`...و [[analyze()]] بيرجّع object فيه [[violations]] و [[passes]] و [[incomplete]].`,
            "أي violation يوقّع الاختبار ويطبع العناصر والسبب.",
            "قفلة."
          ],
          sol: R`لما جربنا الصفحة دي بـ axe-core: مسك [[image-alt]] (الصورة من غير alt) و [[button-name]] (الزرار اللي فيه أيقونة بس)، الاتنين critical. والتباين بيطلع violation ([[color-contrast]]، 2.32:1) **لو الكلام إنجليزي بس**: جربنا [[#aaa]] على كلام عربي متصل («كلام باهت») و axe-core (4.13 و 4.14) مقالش حاجة خالص، لأنه بيفتكر الحروف العربية المتصلة icon ligature (زي أيقونات الخطوط) فبيتخطاها، و Lighthouse 13.5 علّم الـ audit ناجح. يعني على كلام إنجليزي 3 من 5، وعلى كلام عربي 2 من 5، فالتباين في موقع عربي لازم تقيسه بإيدك من DevTools.

اللي فات: الـ input اللي عليه placeholder بس، axe بيعتبر الـ placeholder اسم فمبيقولش حاجة (مع إن الـ placeholder مش بديل للـ label، شوف درس «form و label»). والـ div اللي عليه onclick مبيظهرش خالص لأن الأداة مش عارفة إنه المفروض يبقى زرار.

Lighthouse 13.5 طلّع نفس النتيجة: score ‏75 للصفحة العربي (فشل [[button-name]] و [[image-alt]] بس)، و 67 لنفس الصفحة بكلام إنجليزي (زائد [[color-contrast]]). الدرس: 2 أو 3 من 5 مشاكل حقيقية عدّوا من الأداة.`
        },
        {
          cmd: "jsx-a11y و getByRole",
          ref: [
            { t: "eslint-plugin-jsx-a11y (GitHub)", url: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y" },
            { t: "Testing Library: Which query should I use?", url: "https://testing-library.com/docs/queries/about/#priority" },
            { t: "Testing Library: user-event", url: "https://testing-library.com/docs/user-event/intro/" },
          ],
          title: "امسك غلط الـ accessibility وانت بتكتب وفي الاختبارات",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أنهي سطر من دول jsx-a11y recommended هيعترض عليه، وبأنهي rule: [[<img src="a.png" />]]، و [[<div onClick={f}>x</div>]]، و [[<a href="#" onClick={f}>y</a>]]، و [[<button onClick={f}>z</button>]]، و [[<input autoFocus />]]؟`, done: R`eslint 9.39 و jsx-a11y 6.10 طلّعوا ٥ errors: [[alt-text]] للصورة، و [[click-events-have-key-events]] و [[no-static-element-interactions]] للـ div، و [[anchor-is-valid]] للينك («Anchor used as a button»)، و [[no-autofocus]]. والزرار مفيهوش حاجة.`, sol: R`~~~jsx Sample.jsx
export function Sample({ f }) {
  return (
    <>
      <img src="a.png" />
      <div onClick={f}>x</div>
      <a href="#" onClick={f}>y</a>
      <button onClick={f}>z</button>
      <input autoFocus />
    </>
  );
}
~~~

~~~js eslint.config.mjs
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
  {
    files: ["**/*.jsx"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    ...jsxA11y.flatConfigs.recommended,
  },
];
~~~

~~~bash
npm i -D eslint@9 eslint-plugin-jsx-a11y
npx eslint Sample.jsx
~~~

**كل سطر:**

- الصورة: مفيش [[alt]].
- الـ div: عليه [[onClick]] من غير كيبورد، و div أصلًا مش عنصر تفاعلي. فبيطلع errorين، والتصليح الواحد هو [[<button>]].
- [[<a href="#">]]: لينك بيتصرف كزرار. لو مش بيودّي مكان، يبقى [[<button>]].
- الزرار سليم.
- [[autoFocus]]: بينقل القارئ فجأة من غير سياق.

**الغلطة الشائعة:** تصلّح الـ div بإضافة [[onKeyDown]] و [[role]] و [[tabIndex]]. كل ده بديل أوحش عن [[<button>]].

~~~text الناتج
سطر 4   jsx-a11y/alt-text
سطر 5   jsx-a11y/click-events-have-key-events
سطر 5   jsx-a11y/no-static-element-interactions
سطر 6   jsx-a11y/anchor-is-valid    Anchor used as a button.
سطر 8   jsx-a11y/no-autofocus

٥ errors من eslint 9.39 و jsx-a11y 6.10. سطر الزرار مفيهوش حاجة.
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[getByRole("textbox", { name: "الإيميل" })]] بيقع بـ «Unable to find an accessible element with the role "textbox" and name "الإيميل"». الـ label مكتوب [[<label for="e">الإيميل *</label>]]. ليه؟ وصلّحه مرتين: مرة في الاختبار ومرة في الـ HTML.`, done: R`عرفت إن الاسم بقى «الإيميل *» بالنجمة فمش مطابق بالظبط. في الاختبار [[name: /الإيميل/]] لقاه، وفي الـ HTML النجمة بقت [[<span aria-hidden="true">*</span>]] والحقل عليه [[required]]. ونفس الرسالة طلعت لـ label مش مربوط بـ for (اتجرّب على Testing Library 10.4).`, sol: R`~~~jsx name.test.jsx
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);   // من غير globals: true الـ cleanup مش بيشتغل لوحده

test("الاسم فيه النجمة: الاسم الكامل مش مطابق", () => {
  render(<><label htmlFor="e">الإيميل *</label><input id="e" /></>);
  expect(() => screen.getByRole("textbox", { name: "الإيميل" })).toThrow(/Unable to find an accessible element/);
});

test("تصليح الاختبار: regex", () => {
  render(<><label htmlFor="e">الإيميل *</label><input id="e" /></>);
  expect(screen.getByRole("textbox", { name: /الإيميل/ })).toBeTruthy();
});

test("تصليح الـ HTML: النجمة aria-hidden", () => {
  render(<><label htmlFor="e">الإيميل <span aria-hidden="true">*</span></label><input id="e" required /></>);
  expect(screen.getByRole("textbox", { name: "الإيميل" })).toBeTruthy();
});

test("label مش مربوط بـ for: نفس الرسالة", () => {
  render(<><label>الإيميل</label><input /></>);
  expect(() => screen.getByRole("textbox", { name: "الإيميل" })).toThrow(/Unable to find an accessible element/);
});
~~~

**ليه وقع:** [[name]] نص بيتقارن بالمطابقة الكاملة. الاسم المحسوب من الـ label هو «الإيميل *» بالنجمة، فمش مساوي لـ «الإيميل».

**التصليحين:**

- في الاختبار: regex [[/الإيميل/]] بتطابق جزء من الاسم.
- في الـ HTML: النجمة [[aria-hidden="true"]]، فالاسم يبقى «الإيميل»، و [[required]] هو اللي بيقول للقارئ إن الحقل إلزامي. ده الأحسن، لأن القارئ كان بيقول «الإيميل نجمة».

**[[afterEach(cleanup)]]:** من غير [[globals: true]] في vitest، الـ cleanup مبيشتغلش، فالـ render بتاع كل test بيفضل، و [[getByRole]] يلاقي حقلين. قابلتني في التشغيل الأول.

**الغلطة الشائعة:** رسالة «Unable to find» هي نفسها لما الـ label مش مربوط أصلًا. افتح DOM المطبوع وشوف الاسم.

~~~text الناتج
Test Files  1 passed
     Tests  4 passed

الاسم «الإيميل *» مع name: "الإيميل":
Unable to find an accessible element with the role "textbox" and name "الإيميل"
ونفس الرسالة لـ label مش مربوط بـ for.
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** اختبار مليان [[container.querySelector(".btn-primary")]] و [[getByTestId("email-input")]]. غيّره كله لـ [[getByRole]] بالاسم و [[getByLabelText]].`, done: R`مفيش ولا querySelector ولا getByTestId، والاختبارات لسه خضرا، ولو شلت اسم الزرار أو ربط الـ label بيقع اختبار. فالاختبار بقى بيختبر الـ accessibility ببلاش.`, sol: R`قبل:

~~~jsx before.test.jsx
const { container } = render(<Signup onSubmit={onSubmit} />);
await user.type(screen.getByTestId("email-input"), "sara@example.com");
await user.click(container.querySelector(".btn-primary"));
~~~

بعد:

~~~jsx signup.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { Signup } from "./Signup";

test("التسجيل بيبعت الفورم", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn((e) => e.preventDefault());
  render(<Signup onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText("الإيميل"), "sara@example.com");
  await user.click(screen.getByRole("button", { name: "سجّل" }));

  expect(onSubmit).toHaveBeenCalledOnce();
});
~~~

~~~jsx Signup.jsx
export function Signup({ onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="email">الإيميل</label>
      <input id="email" type="email" className="field" />
      <button type="submit" className="btn-primary">سجّل</button>
    </form>
  );
}
~~~

**الفرق:** [[.btn-primary]] تفصيلة شكل، و [[data-testid]] مش موجود عند المستخدم. [[getByRole("button", { name })]] و [[getByLabelText]] بيدوّروا زي المستخدم الحقيقي. لو غيّرت كلاس الزرار الاختبار يفضل أخضر، ولو شلت اسمه يقع. ده بالظبط المطلوب.

**الغلطة الشائعة:** تستخدم [[getByText]] للزرار. ده هيلاقي أي نص، حتى لو مش زرار.

~~~text الناتج
✓ التسجيل بيبعت الفورم
Test Files  passed ، Tests passed
مفيش querySelector ولا getByTestId في الملف
~~~` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** لمكوّن Dialog: الزرار بيفتحه، والـ focus بيروح لأول حقل جواه، و Escape بيقفله، والـ focus بيرجع لزرار الفتح، و axe مفيهوش violations وهو مفتوح.`, done: R`الاختبار بيستخدم [[toHaveFocus()]] مرتين و [[queryByRole("dialog")]] بيبقى [[null]] بعد Escape، ولو شلت رجوع الـ focus من المكوّن بيقع على السطر ده بالظبط.`, sol: R`~~~jsx EditName.jsx
import { Dialog } from "radix-ui";

export function EditName({ brokenReturn = false }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger>عدّل الاسم</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={brokenReturn ? (e) => e.preventDefault() : undefined}
        >
          <Dialog.Title>الاسم الجديد</Dialog.Title>
          <label htmlFor="name">الاسم</label>
          <input id="name" />
          <Dialog.Close>قفل</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
~~~

~~~jsx dialog.test.jsx
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import axe from "axe-core";
import { EditName } from "./EditName";

afterEach(cleanup);

test("الفتح والقفل والـ focus و axe", async () => {
  const user = userEvent.setup();
  render(<EditName />);

  const opener = screen.getByRole("button", { name: "عدّل الاسم" });
  await user.click(opener);

  const dialog = screen.getByRole("dialog", { name: "الاسم الجديد" });
  expect(screen.getByLabelText("الاسم")).toHaveFocus();

  // jsdom مبيرسمش، فقواعد الألوان بتتقفل
  const { violations } = await axe.run(dialog, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
  expect(violations.map((v) => v.id)).toEqual([]);

  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(opener).toHaveFocus();
});
~~~

**ليه:**

- [[getByRole("dialog", { name })]] بيأكد إن فيه role واسم في نفس السطر.
- [[toHaveFocus()]] مرتين: أول حقل بعد الفتح، وزرار الفتح بعد القفل.
- [[queryByRole]] بيرجع [[null]] بعد Escape.
- axe في jsdom: مفيش رسم، فقفلنا [[color-contrast]]. و [[region]] قفلناها لأننا بنفحص الـ dialog لوحده.

**ازاي تثبت إن الاختبار بيمسك:** [[onCloseAutoFocus]] بـ [[preventDefault]] بيعطّل رجوع الـ focus. عملت prop تجريبي، والاختبار وقع على سطر [[toHaveFocus]].

**الغلطة الشائعة:** تستنى في اختبار jsdom تكشف مشكلة ألوان أو layout. جوه jsdom مفيش رسم، فده شغل Playwright.

~~~text الناتج
المكوّن السليم:
✓ الفتح والقفل والـ focus و axe

من غير رجوع الـ focus:
FAIL  من غير رجوع الـ focus
Error: expect(element).toHaveFocus()
Expected element with focus: زرار «عدّل الاسم»
> expect(opener).toHaveFocus();
~~~` },
          ],
          desc: R`[[eslint-plugin-jsx-a11y]] بيقرا الـ JSX وانت بتكتب ويطلّع error على [[<img>]] من غير alt، و [[<div onClick>]] من غير كيبورد، و [[<a href="#" onClick>]] المفروض يبقى زرار. (إعداد ESLint نفسه في «تاب فحص الكود».)

وفي الاختبارات، Testing Library بتدوّر على العناصر زي قارئ الشاشة: [[getByRole('button', { name: 'حفظ' })]]. لو الاختبار مش لاقي الزرار بالطريقة دي، يبقى قارئ الشاشة كمان مش لاقيه، فالاختبار نفسه بقى اختبار accessibility.

ومع [[user-event]] تقدر تعمل [[user.tab()]] وتتأكد إن الـ focus راح المكان الصح.`,
          example: R`// eslint.config.mjs
import jsxA11y from 'eslint-plugin-jsx-a11y';
export default [jsxA11y.flatConfigs.recommended];
// Signup.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { expect, test } from 'vitest';
test('الخطأ مربوط بالحقل والفورم بيتوصل بالكيبورد', async () => {
  const user = userEvent.setup();
  const { container } = render(<Signup />);
  const email = screen.getByRole('textbox', { name: 'الإيميل' });
  await user.tab();
  expect(email).toHaveFocus();
  await user.click(screen.getByRole('button', { name: 'سجّل' }));
  expect(email).toHaveAttribute('aria-invalid', 'true');
  expect(email).toHaveAccessibleDescription('اكتب الإيميل');
  expect((await axe.run(container)).violations).toEqual([]);
});`,
          try: R`في مشروع React فيه ESLint، ركّب [[npm i -D eslint-plugin-jsx-a11y]] وضيفه للـ config، واكتب component فيه [[<div onClick={save}>حفظ</div>]] و [[<img src="x.png" />]] و [[<a href="#" onClick={save}>حفظ</a>]] و [[<input placeholder="ابحث" />]] وشغّل [[npx eslint]]. وبعدين اكتب اختبار فيه [[screen.getByRole('button', { name: 'حفظ' })]] على نفس الـ component واقرا الـ error.`,
          flag: "script",
          deep: {
            why: R`أرخص وقت تصلّح فيه غلط accessibility هو وانت بتكتب السطر. الـ lint بيمسك الغلطات المتكررة (div بيتضغط، img من غير alt) قبل الـ commit، والاختبارات بـ getByRole بتضمن إن المكون لسه ليه اسم و role صح بعد أي refactor.`,
            how: R`jsx-a11y تحليل ثابت: بيشوف الكود مش الصفحة. فبيعرف إن [[<div onClick>]] ملوش [[onKeyDown]] ولا role، بس ميعرفش لو [[<Button>]] بتاعك بيطلّع div ولا button (إلا لو عرّفته في [[settings]] بتاعت components). و [[recommended]] مبيشغّلش كل القواعد، مثلًا حقل عليه placeholder بس بيعدّي.

[[getByRole]] بيحسب الـ role والـ accessible name بنفس قواعد المتصفح (من الـ label، و aria-label، والمحتوى). و [[textbox]] للـ input العادي، و [[spinbutton]] لـ number، و [[combobox]] لـ select، و [[checkbox]] و [[radio]] و [[group]] لـ fieldset، و [[columnheader]] لـ th. وترتيب أولوية الـ queries في دوكس Testing Library: [[getByRole]] الأول، و [[getByLabelText]]، وفي الآخر خالص [[getByTestId]].

[[toHaveFocus]] و [[toHaveAccessibleDescription]] من [[@testing-library/jest-dom]]، وبتتفعل بـ [[import '@testing-library/jest-dom/vitest']] في ملف الـ setup. و [[axe.run(container)]] على الـ container مش الـ body، عشان قواعد الصفحة الكاملة (زي landmarks) متطلعش على component لوحده.

و Next.js بيجي ومعاه جزء من قواعد jsx-a11y في [[eslint-config-next]] كـ warnings، فلو عايز الـ recommended كاملة ضيف الـ plugin صريح. ولو npm اشتكى من peer dependency مع نسخة ESLint أحدث من اللي الـ plugin معلن إنه بيدعمها، شوف صفحة الـ plugin قبل ما تستخدم [[--legacy-peer-deps]] (في تجربتنا مع ESLint 10 اشتغل عادي).`,
            when: R`jsx-a11y في أي مشروع React من أول يوم، ومع lint-staged قبل الـ commit («تاب فحص الكود»). getByRole في كل اختبار component. و axe في الاختبارات للمكونات المعقدة (فورمات، ومودالات، وجداول).`,
            mistakes: R`[[getByTestId]] في كل حتة: الاختبار بيعدّي حتى لو الزرار ملوش اسم. تطفي قاعدة jsx-a11y بـ [[eslint-disable]] بدل ما تصلّح. تفتكر إن الـ lint بيشوف الـ components بتاعتك من جوه. [[fireEvent.click]] بدل [[user-event]] (مبيعملش focus ولا keyboard زي المستخدم). وفي الانترفيو: «ليه getByRole أحسن من getByTestId؟» لأنه بيختبر اللي المستخدم (وقارئ الشاشة) شايفه، ولو فشل يبقى فيه مشكلة حقيقية.`
          },
          teach: R`## ملفين: إعداد ESLint، واختبار بيدوّر زي قارئ الشاشة

المثال فيه ملف [[eslint.config.mjs]] بيشغّل قواعد jsx-a11y، وملف اختبار [[Signup.test.jsx]] بيرسم فورم ويمشي فيه بالكيبورد ويتأكد من الـ aria. نفّذناهم حرفيًا: ESLint 9.39 و eslint-plugin-jsx-a11y 6.10، و Vitest 5 بـ jsdom و Testing Library، على component [[Signup]] كتبناه (label «الإيميل» مربوط بالحقل، وزرار «سجّل»، ولو الحقل فاضي رسالة «اكتب الإيميل»).

---

## ١. [[eslint.config.mjs]]

~~~text eslint.config.mjs
import jsxA11y from 'eslint-plugin-jsx-a11y';
export default [jsxA11y.flatConfigs.recommended];
~~~

- [[.mjs]]: ملف JavaScript بصيغة الـ modules ([[import]] و [[export]]).
- [[jsxA11y.flatConfigs.recommended]]: الـ plugin جايب إعدادات جاهزة. [[flatConfigs]] = بصيغة الـ flat config الجديدة (ملف واحد فيه array)، و [[recommended]] = مجموعة القواعد المقترحة.
- [[export default [ ... ]]]: الـ config عبارة عن array، كل عنصر فيها object إعدادات، و ESLint بيدمجهم بالترتيب.

### حاجة اكتشفناها وانت بتجرّب

بالسطر ده لوحده [[npx eslint src]] قال «all of the files matching the glob pattern "src" are ignored». السبب إن ESLint 9 من غير [[files]] بيفحص [[.js]] و [[.mjs]] و [[.cjs]] بس، و [[.jsx]] لأ. في مشروع حقيقي الـ config فيه أصلًا عنصر بيحدد الملفات (ده معنى «ضيفه جنب باقي الإعدادات»)، ولو مفيش ضيف:

~~~text eslint.config.mjs
export default [{ files: ['**/*.{js,jsx}'] }, jsxA11y.flatConfigs.recommended];
~~~

[[**/*.{js,jsx}]]: [[**]] أي فولدر بأي عمق، و [[{js,jsx}]] الامتدادين دول.

### الناتج على component «جرّب»

~~~text الناتج (npx eslint src)
4:7  error  Visible, non-interactive elements with click handlers must have at least one keyboard listener   jsx-a11y/click-events-have-key-events
4:7  error  Avoid non-native interactive elements...                                                     jsx-a11y/no-static-element-interactions
5:7  error  img elements must have an alt prop...                                                         jsx-a11y/alt-text
6:7  error  Anchor used as a button...                                                                    jsx-a11y/anchor-is-valid
✖ 4 problems (4 errors, 0 warnings)
~~~

[[4:7]] = السطر 4 والعمود 7. الـ div خد غلطتين (مفيش keyboard، ومفيش role)، والـ img غلطة، واللينك اللي [[href="#"]] غلطة. والـ [[<input placeholder="ابحث">]] عدّى.

---

## ٢. الـ imports في الاختبار

~~~text Signup.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { expect, test } from 'vitest';
~~~

| الاسم | بيعمل إيه |
|---|---|
| [[render]] | يرسم الـ component في DOM وهمي (jsdom) |
| [[screen]] | يدوّر في الـ DOM ده ([[getByRole]] وأخواتها) |
| [[userEvent]] | يقلّد المستخدم: Tab وضغطات وكتابة، بالترتيب الحقيقي للأحداث |
| [[axe]] | axe-core نفسه، من غير Playwright |
| [[expect]] و [[test]] | من Vitest |

والـ matchers زي [[toHaveFocus]] مش من Vitest، من [[@testing-library/jest-dom]]، واتفعّلت بسطر [[import '@testing-library/jest-dom/vitest';]] في ملف setup، مع [[environment: 'jsdom']] في [[vitest.config]].

## ٣. التجهيز

~~~text
const user = userEvent.setup();
const { container } = render(<Signup />);
~~~

- [[userEvent.setup()]]: جهّز «مستخدم» واحد للاختبار كله.
- [[render]] بيرجّع object، و [[{ container }]] بياخد منه الـ div اللي الـ component اترسم جواه.

## ٤. هات الحقل زي قارئ الشاشة

~~~text
const email = screen.getByRole('textbox', { name: 'الإيميل' });
~~~

[[textbox]] = الـ role بتاع [[<input type="email">]]، و [[name]] = الاسم المحسوب من الـ label. جربنا نشيل [[htmlFor]] من الـ label:

~~~text الناتج من غير ربط الـ label
TestingLibraryElementError: Unable to find an accessible element with the role "textbox" and name "الإيميل"
Here are the accessible roles:
  textbox:
  Name "":
~~~

يعني الحقل موجود بس اسمه فاضي، وده بالظبط اللي قارئ الشاشة كان هيقوله.

## ٥. الكيبورد

~~~text
await user.tab();
expect(email).toHaveFocus();
~~~

[[user.tab()]] = دوسة Tab واحدة من أول الصفحة. والحقل لازم يبقى أول حاجة بتاخد focus. لو حد حط قبله لينك أو زرار، الاختبار يقع.

## ٦. الغلط

~~~text
await user.click(screen.getByRole('button', { name: 'سجّل' }));
expect(email).toHaveAttribute('aria-invalid', 'true');
expect(email).toHaveAccessibleDescription('اكتب الإيميل');
~~~

- دوس «سجّل» والحقل فاضي.
- [[toHaveAttribute('aria-invalid', 'true')]]: الحقل اتعلّم غلط. أول مرة الـ component بتاعنا كان فيه bug فطلع: [[Expected aria-invalid="true" / Received aria-invalid="false"]]. الاختبار مسكه.
- [[toHaveAccessibleDescription]]: الوصف المحسوب من [[aria-describedby]] هو نص الرسالة. لو الـ id غلط أو الـ attribute ناقص، يقع.

## ٧. axe على الـ component

~~~text
expect((await axe.run(container)).violations).toEqual([]);
~~~

من جوه لبرة: [[axe.run(container)]] افحص الـ div ده بس، و [[await]] استنى النتيجة، و [[( ... ).violations]] خد قايمة المخالفات، و [[toEqual([])]] لازم تبقى فاضية.

### النتيجة

~~~text الناتج (npx vitest run)
Not implemented: HTMLCanvasElement's getContext() method: without installing the canvas npm package
 Test Files  1 passed (1)
      Tests  1 passed (1)
~~~

السطر الأول تحذير من jsdom: axe بيحاول يستخدم canvas (لفحوصات زي التباين)، و jsdom مفيهوش canvas ولا layout حقيقي. فالتباين والمقاسات مش بتتفحص في jsdom أصلًا، دي شغلة Playwright في متصفح حقيقي (الدرس اللي فات).

---

## getByRole و getByTestId

جربنا [[getByRole('button', { name: 'حفظ' })]] على component «جرّب» (div و img ولينك و input):

~~~text الناتج
Unable to find an accessible element with the role "button" and name "حفظ"
Here are the accessible roles:
  img:      Name ""
  link:     Name "حفظ"
  textbox:  Name ""
~~~

مفيش button خالص: الـ div ملوش role. ولاحظ إن الـ placeholder مطلعش اسم للـ textbox هنا. [[getByTestId]] كان هيلاقي الـ div عادي والاختبار يعدّي، وده سبب ترتيب الأولوية: role الأول.

## الخلاصة

| الأداة | بتشوف | بتمسك |
|---|---|---|
| jsx-a11y | الكود وانت بتكتب | div بيتضغط، img من غير alt، لينك بيشتغل زرار |
| [[getByRole]] | الـ role والاسم المحسوب | label مش مربوط، زرار من غير اسم |
| [[user.tab()]] + [[toHaveFocus]] | ترتيب الـ focus | عنصر دخل قبل الحقل |
| [[axe.run(container)]] | قواعد axe في jsdom | aria غلط (من غير تباين) |`,
          lines: [
            R`الـ recommended من jsx-a11y بصيغة الـ flat config (ESLint 9 وطالع).`,
            "مصفوفة الإعدادات (ضيفه جنب باقي الإعدادات بتاعتك).",
            "Testing Library لـ React.",
            "user-event: كيبورد وماوس زي المستخدم الحقيقي.",
            R`axe-core نفسه، من غير Playwright: بيشتغل على أي عنصر DOM حتى في jsdom.`,
            R`Vitest (أو فعّل [[globals: true]] في الـ config).`,
            R`اختبار واحد بيتأكد من حاجتين: الخطأ مربوط بالحقل، والفورم بيتوصل بالكيبورد.`,
            R`[[userEvent.setup()]] بيجهّز كيبورد وماوس وهميين، ولازم يتعمل قبل الـ render.`,
            R`ارسم الفورم في DOM وهمي، و [[container]] هو العنصر اللي هنشغّل عليه axe.`,
            R`هات الحقل بالـ role والاسم زي قارئ الشاشة. لو الـ label مش مربوط، السطر ده بيفشل.`,
            R`دوس Tab مرة واحدة زي ما المستخدم بيعمل أول ما يفتح الصفحة.`,
            "الـ focus لازم يبقى على الإيميل (أول حقل).",
            "دوس سجّل والحقل فاضي.",
            R`الحقل بقى [[aria-invalid="true"]]، فقارئ الشاشة بيقول «invalid» مع اسمه.`,
            R`والرسالة مربوطة بيه بـ [[aria-describedby]].`,
            "ومفيش أي مخالفة axe في الـ component.",
            "قفلة."
          ],
          sol: R`[[npx eslint]] بيطلّع 4 errors: [[click-events-have-key-events]] و [[no-static-element-interactions]] على الـ div، و [[alt-text]] على الـ img، و [[anchor-is-valid]] على اللينك (رسالته «Anchor used as a button»). والـ input اللي عليه placeholder بس عدّى، لأن القاعدة بتاعته مش في الـ recommended.

والاختبار بيفشل برسالة زي: [[Unable to find an accessible element with the role "button" and name "حفظ"]] وتحتها «Here are the accessible roles:» وفيها [[img]] باسم فاضي، و [[link]] اسمه «حفظ»، و [[textbox]] باسم فاضي (الـ placeholder مش اسم هنا)، ومفيش [[button]] خالص لأن الـ div ملوش role. ولو الـ component فيه الـ div بس، الرسالة بتبقى «There are no accessible roles». ودا بالظبط اللي قارئ الشاشة شايفه: مفيش زرار.

الحل: [[<button type="button" onClick={save}>حفظ</button>]] والاختبار والـ lint الاتنين يعدّوا.`
        },
        {
          cmd: "كيبورد وقارئ شاشة",
          ref: [
            { t: "WAI-ARIA APG: Keyboard interface", url: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/" },
            { t: "NVDA User Guide", url: "https://download.nvaccess.org/documentation/userGuide.html" },
            { t: "WebAIM: Keyboard accessibility", url: "https://webaim.org/techniques/keyboard/" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "الـ checklist اليدوي: كيبورد بس، و NVDA و VoiceOver",
          practice: [
            { lvl: 'تطبيق', t: R`**محاكاة:** اعمل جولة الكيبورد على صفحة تسجيل من موقعك: الماوس بعيد، و snippet في الكونسول بيطبع كل عنصر بياخد focus ([[document.addEventListener("focusin", e => console.log(e.target))]]). خلّص التسجيل كله بالكيبورد.`, done: R`لستة بكل وقفة بالترتيب، وجنبها أي مشكلة (عنصر مخفي واخد focus، أو focus مختفي، أو ترتيب غريب، أو مكان مبتعرفش تخرج منه)، وعدد المشاكل قبل وبعد التصليح.`, sol: R`الصفحة التجريبية فيها مشكلتين متعمدين:

~~~live 150 180 signup.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>تسجيل</title>
<style>.promo { position: absolute; inset-inline-start: -9999px; }</style></head>
<body>
<main>
  <h1>تسجيل</h1>
  <a class="promo" href="/promo">عرض مخفي</a>
  <h3>بياناتك</h3>
  <label for="n">الاسم</label><input id="n">
  <label for="m">الإيميل</label><input id="m" type="email">
  <button id="s">سجّل</button>
</main>
</body>
</html>
~~~

~~~js console
document.addEventListener("focusin", (e) => console.log(e.target));
~~~

**الطريقة:** الماوس بعيد، والصق السطر، ودوس Tab لآخر الصفحة، واكتب جنب كل وقفة: شايف الـ focus؟ الترتيب منطقي؟ أقدر أرجع؟

**اللي ظهر:**

| الوقفة | المشكلة | التصليح |
|---|---|---|
| «عرض مخفي» | لينك برا الشاشة واخد focus، فالإطار مش ظاهر | [[hidden]] لو مش مستخدم، أو يظهر مع [[:focus]] |
| الاسم | مفيش | |
| الإيميل | مفيش | |
| سجّل | مفيش | |

**الغلطة الشائعة:** تخفي عنصر بـ [[position]] برا الشاشة. الشكل راح، بس لسه في ترتيب Tab.

~~~text الناتج
الوقفات بالترتيب:
عرض مخفي    ← مشكلة: عنصر مش باين واخد focus
n
m
s

قبل التصليح: مشكلة واحدة. بعد hidden على اللينك: الوقفات n و m و s بس.
~~~` },
            { lvl: 'سريع', t: R`**مسألة:** قارئ الشاشة بيتنقّل بالعناوين (H في NVDA). اكتب سطر في الكونسول بيطبع كل عناوين الصفحة بمستواها، وشوف فيه مستوى بيتنط (h2 بعده h4) ولا أكتر من h1.`, done: R`السطر [[[...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(h => h.tagName + " " + h.textContent.trim())]] طبع اللستة، وبعد التصليح فيه h1 واحد ومفيش مستوى بيتنط، واللستة لوحدها بتشرح الصفحة.`, sol: R`~~~js console
[...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => h.tagName + " " + h.textContent.trim())
~~~

**السطر:** [[querySelectorAll]] بيرجع العناوين بترتيب الصفحة، و [[...]] بيحوّلها لـ array، و [[.map]] بيعمل سطر لكل عنوان. ده نفس اللي قارئ الشاشة بيقراه لما تدوس H.

**اللستة دي لوحدها** لازم تشرح الصفحة. لو مش فاهم منها الصفحة بتتكلم عن إيه، فالعناوين ضعيفة.

**التصليح:** مستوى العنوان بيقول مكانه في الهيكل، مش حجمه. عايز حجم صغير؟ استخدم CSS وسيب [[h2]].

**الغلطة الشائعة:** تختار [[h3]] عشان حجمه أنسب، فالقارئ يحس إن فيه قسم ناقص.

~~~text الناتج
قبل:
H1 تسجيل
H3 بياناتك     ← نط من h1 لـ h3

بعد h2:
H1 تسجيل
H2 بياناتك
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** dropdown مخصص لاختيار الدولة فيه [[keydown]] بيعمل [[e.preventDefault()]] على أي زرار عشان الأسهم تشتغل، فـ Tab جواه مبيخرجش (keyboard trap، بند 2.1.2). صلّحه.`, done: R`الأسهم بتتنقل بين الدول، و Enter بيختار، و Escape بيقفل ويرجّع الـ focus للزرار، و Tab بيخرج للعنصر اللي بعده. والـ [[preventDefault]] بقى على الأسهم بس.`, sol: R`~~~live 160 160 dropdown.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اختيار الدولة</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  ul { margin: 0; padding: 0; list-style: none; border: 1px solid #94a3b8; max-inline-size: 14rem; }
  li { padding: .5rem; }
  li[aria-selected="true"] { font-weight: 700; }
  li:focus { outline: 2px solid #0f766e; outline-offset: -2px; }
</style>
</head>
<body>
<main>
  <h1>العنوان</h1>
  <button id="btn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="list">اختار الدولة</button>
  <ul id="list" role="listbox" aria-label="الدولة" tabindex="-1" hidden>
    <li role="option" id="o1" tabindex="-1">مصر</li>
    <li role="option" id="o2" tabindex="-1">السعودية</li>
    <li role="option" id="o3" tabindex="-1">الإمارات</li>
  </ul>
  <a id="next" href="#next">الخطوة الجاية</a>
</main>
<script>
  const btn = document.getElementById("btn");
  const list = document.getElementById("list");
  const options = [...list.querySelectorAll("li")];

  function open() {
    list.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    options[0].focus();
  }
  function close(backToButton) {
    list.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (backToButton) btn.focus();
  }

  btn.addEventListener("click", open);
  list.addEventListener("keydown", (e) => {
    const i = options.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); options[(i + 1) % options.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); options[(i - 1 + options.length) % options.length].focus(); }
    else if (e.key === "Enter") {
      e.preventDefault();
      options.forEach((o) => o.setAttribute("aria-selected", String(o === options[i])));
      btn.textContent = options[i].textContent;
      close(true);
    }
    else if (e.key === "Escape") close(true);
    else if (e.key === "Tab") close(false);   // من غير preventDefault: Tab يكمل لوحده
  });
$__lt/script>
</body>
</html>
~~~

**الباج:** [[e.preventDefault()]] في أول الـ handler بيلغي سلوك كل الأزرار، ومنها Tab، فالمستخدم محبوس جوه.

**التصليح:** [[preventDefault]] على الأسهم و Enter بس. و Tab بيقفل القايمة ويسيب المتصفح يكمل لوحده للعنصر اللي بعده. ودا بند 2.1.2 No Keyboard Trap.

- [[(i + 1) % options.length]] بيلف من الآخر للأول.
- [[close(true)]] بيرجّع الـ focus للزرار، و [[close(false)]] لأ، لأن Tab بينقله.

**الغلطة الشائعة:** تعمل [[if (e.key !== "Tab") e.preventDefault()]] في أول الـ handler. كده أي اختصار زي F5 أو Ctrl+L اتلغى كمان.

~~~text الناتج
فتح:         o1
سهم تحت:     o2 ← o3 ← o1 (لف)
سهم فوق:     o3
Enter:       رجع للزرار ، ونص الزرار بقى «الإمارات»
Escape:      الزرار ، aria-expanded = false
Tab:         next ، والقايمة hidden = true
axe صفر
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من وثائق Microsoft لـ Narrator هات: إزاي تشغّله وتقفله، وإزاي تدخل scan mode، وإزاي تتنقّل بالعناوين واللينكات جوّه.`, done: R`٣ اختصارات مكتوبة ومجرّبة: [[Ctrl+Win+Enter]] تشغيل وقفل، و [[Caps Lock+Space]] للـ scan mode، و H للعنوان اللي بعده جوه الـ scan mode، وجرّبتهم على صفحة من موقعك.`, sol: R`**إجابة نموذجية من وثائق Microsoft لـ Narrator:**

| الأمر | الاختصار |
|---|---|
| تشغيل وقفل | [[Ctrl+Win+Enter]] |
| Scan mode | [[Caps Lock+Space]] |
| العنوان اللي بعده جوه Scan mode | H |
| اللي قبله | [[Shift+H]] |
| اللينك اللي بعده | K |

[[Caps Lock]] هنا مفتاح Narrator، و [[Insert]] كمان بينفع افتراضيًا.

**جرّبها كده:** افتح صفحة، شغّل Narrator، و [[Caps Lock+Space]]، ودوس H كذا مرة، واسمع هل العناوين بتشرح الصفحة.

**الغلطة الشائعة:** تجرّب الموقع بـ Tab بس مع القارئ. مستخدمين القارئ بيتنقلوا بالعناوين واللاندماركس أكتر من Tab.

~~~text الناتج
Ctrl+Win+Enter ، Caps Lock+Space ، H

(إجابة من الوثائق. المعمل ده من غير صوت، فشغّلها بنفسك على ويندوز.)
~~~` },
          ],
          desc: R`الفحص اليدوي هو اللي بيمسك الباقي. أولًا الكيبورد (5 دقايق لكل صفحة): شيل الماوس، ودوس Tab من أول الصفحة لآخرها. كل حاجة بتتضغط بتتوصل؟ الـ focus باين دايمًا؟ الترتيب زي ترتيب القراية؟ Enter و Space بيشغّلوا الأزرار؟ Escape بيقفل المودال والـ focus بيرجع للزرار؟ مفيش مكان بتدخله ومتعرفش تخرج؟

ثانيًا قارئ الشاشة للمسارات المهمة (التسجيل، والدفع): NVDA على ويندوز (مجاني) مع Chrome أو Firefox، و VoiceOver على الماك والآيفون. اسمع: كل حاجة ليها اسم؟ العناوين بالترتيب؟ الأخطاء بتتقري؟

المثال تحت أهم الاختصارات عشان تبدأ.`,
          example: R`Tab / Shift+Tab           العنصر اللي بعده / قبله
Enter / Space            Enter: الزرار واللينك، Space: الزرار والـ checkbox
Esc                      اقفل المودال أو المنيو
NVDA: Ctrl+Alt+N         شغّل NVDA (ويندوز)
NVDA: H / Shift+H        العنوان اللي بعده / قبله
NVDA: D                  الـ landmark اللي بعده (main و nav)
NVDA: Insert+F7          لستة كل اللينكات والعناوين
NVDA: Ctrl               اسكت
Mac: Cmd+F5              شغّل واقفل VoiceOver
Mac: Ctrl+Option+←/→     العنصر اللي قبله / بعده
Mac: Ctrl+Option+Space   اضغط على العنصر
Mac: Ctrl+Option+U       الـ rotor: لستة العناوين واللينكات والحقول`,
          try: R`خد صفحة التسجيل في مشروعك واعمل الـ checklist بالكيبورد بس، واكتب كل مشكلة. وبعدين شغّل NVDA أو VoiceOver وسجّل حساب من غير ما تبص على الشاشة (أو غمّض عينك): دوس H عشان تعرف الصفحة فيها إيه، وبعدين املا الفورم واغلط عمدًا في الإيميل.`,
          flag: "keys",
          deep: {
            why: R`حوالي نص قواعد WCAG محتاجة حكم إنسان. والمستخدم الحقيقي بيستخدم الموقع بقارئ شاشة ومتصفح معين، والأداة مبتسمعش اللي هو بيسمعه. خمس دقايق كيبورد بتلاقي مشاكل أكتر من أي أداة.`,
            how: R`checklist الكيبورد الكامل: (1) لينك «تخطى للمحتوى» أول Tab. (2) كل عنصر تفاعلي بيتوصل ومفيش حاجة مش تفاعلية بتاخد focus على الفاضي. (3) الـ focus ظاهر وتباينه واضح ومش مستخبي ورا header. (4) ترتيب الـ Tab زي ترتيب القراية (من اليمين لليسار في العربي، ومن فوق لتحت). (5) المنيو والـ dropdown بيفتحوا بـ Enter ويقفلوا بـ Esc. (6) المودال بيحبس الـ focus جواه ويرجّعه بعد ما يقفل. (7) مفيش keyboard trap (حتة بتدخلها ومتعرفش تخرج، زي iframe أو editor). (8) الـ tabs والـ radio بتتحرك بالأسهم.

قارئ الشاشة بيشتغل في وضعين: browse mode (بتقرا الصفحة بالأسهم وبحروف زي H للعناوين و K للينكات و F للحقول و B للأزرار و T للجداول)، و focus mode (لما تدخل حقل، الحروف بتتكتب فيه). NVDA بيبدّل لوحده، و Insert هو «مفتاح NVDA» (أو Caps Lock في إعداد laptop).

VoiceOver: الـ VO هو Ctrl+Option، و الـ rotor (VO+U) بيدّيك لستة بالعناوين واللينكات والحقول والـ landmarks، تتنقل بينهم بالأسهم يمين وشمال. على الآيفون: من Settings › Accessibility، وبتتنقل بـ swipe يمين وشمال و double tap للضغط.

التركيبات الشائعة: NVDA + Chrome أو Firefox، و JAWS + Chrome (مدفوع وشائع في الشركات)، و VoiceOver + Safari، و TalkBack + Chrome على أندرويد. اختبر على اتنين على الأقل لو المشروع مهم.

واسمع لـ: اسم كل زرار (مش «button» بس)، والـ state (expanded، checked، invalid)، والرسايل الديناميكية (اتحفظ، خطأ) بتتقري من غير ما تدور عليها.`,
            when: R`الكيبورد: قبل ما تقفل أي PR فيه UI. قارئ الشاشة: للمسارات المهمة قبل الـ release، وأي مكون مخصص (combobox، و tabs، و date picker).`,
            mistakes: R`تختبر VoiceOver مع Chrome (التركيبة مش مستقرة، استخدم Safari). تشغّل قارئ الشاشة وانت بتبص على الشاشة فتشوف اللي هو مبيقولوش. تختبر بالماوس جنب الكيبورد. تنسى الموبايل (TalkBack و VoiceOver على iOS بيتصرفوا مختلف). وتقرر «محدش من مستخدمينا بيستخدم قارئ شاشة» من غير ما تعرف، لأن محدش بيقولك.`
          },
          teach: R`## المثال مش كود: دي لستة اختصارات

كل سطر في المثال: الاختصار على الشمال، وبيعمل إيه على اليمين. التلات سطور الأولى مفاتيح المتصفح نفسه، وده اللي هتختبر بيه أي صفحة. وبعدها NVDA (قارئ شاشة مجاني لويندوز)، وبعدها VoiceOver (جوه الماك). مفاتيح المتصفح جربناها في Chrome على صفحة فيها لينك وزرار و checkbox و [[<dialog>]]. أما اختصارات NVDA و VoiceOver فمن الـ docs الرسمية بتاعتهم (مش متجرّبة هنا: محتاجة قارئ الشاشة شغال على جهاز حقيقي).

---

## ١. مفاتيح المتصفح (اتجرّبت في Chrome)

### [[Tab]] و [[Shift+Tab]]

~~~text اتقاس في Chrome
Tab × 4:      لينك > زرار > checkbox > زرار «افتح»
Shift+Tab:    رجع للـ checkbox
~~~

[[Tab]] = العنصر اللي بعده، و [[Shift+Tab]] = اللي قبله، بترتيب الـ HTML. (الـ [[+]] في الاختصار معناها «دوس الاتنين مع بعض».)

### [[Enter]] و [[Space]]: مش نفس الحاجة

جربنا كل مفتاح على كل عنصر:

| العنصر | Enter | Space |
|---|---|---|
| [[<button>]] | اتضغط | اتضغط |
| [[<a href>]] | اتضغط واتنقل لـ [[#target]] | **ما اتضغطش**، الصفحة عملت scroll |
| [[<input type="checkbox">]] | **ما اتعلّمش** | اتعلّم |

يعني اللينك بيتفتح بـ Enter بس، والـ checkbox بيتعلّم بـ Space بس، والزرار بالاتنين. وده مفيد في الاختبار: لو عامل «زرار» بـ div أو لينك ومش بيشتغل بـ Space، يبقى مش زرار حقيقي.

### [[Esc]]

فتحنا [[<dialog>]] بـ [[showModal()]]: الـ focus راح لأول زرار جواه. دسنا Escape: الـ dialog اتقفل والـ focus رجع لزرار «افتح» لوحده. ده السلوك اللي لازم أي مودال معمول بإيدك يقلّده.

---

## ٢. NVDA على ويندوز (من الـ docs)

| الاختصار | بيعمل إيه | ليه مهم |
|---|---|---|
| [[Ctrl+Alt+N]] | يشغّل NVDA | اختصار بيتعمل وقت التسطيب لو سبت الاختيار ده |
| [[H]] و [[Shift+H]] | العنوان اللي بعده / قبله | أسرع طريقة تعرف الصفحة فيها إيه، زي ما المستخدم الحقيقي بيعمل |
| [[D]] | الـ landmark اللي بعده | landmark = أجزاء الصفحة الكبيرة: [[<main>]] و [[<nav>]] و [[<header>]] |
| [[Insert+F7]] | Elements List | لستة باللينكات والعناوين والـ landmarks في شباك واحد |
| [[Ctrl]] | اسكت | بيوقف الكلام الحالي بس، مش NVDA |

- الحروف لوحدها (H و D) شغالة في **browse mode**: لما تكون بتقرا الصفحة. ولما تدخل حقل كتابة NVDA بيتنقل لـ **focus mode**، والحروف بتتكتب في الحقل.
- [[Insert]] هو «مفتاح NVDA»، وفي إعداد اللابتوب ممكن يبقى [[Caps Lock]].

---

## ٣. VoiceOver على الماك (من الـ docs)

| الاختصار | بيعمل إيه |
|---|---|
| [[Cmd+F5]] | يشغّل ويقفل VoiceOver |
| [[Ctrl+Option+←]] و [[→]] | العنصر اللي قبله / بعده |
| [[Ctrl+Option+Space]] | اضغط على العنصر الحالي |
| [[Ctrl+Option+U]] | الـ rotor |

- [[Cmd]] = مفتاح Command (⌘)، و [[Option]] = ⌥.
- [[Ctrl+Option]] بيتسمّى **VO** في docs بتاعة Apple، فـ [[VO+U]] = [[Ctrl+Option+U]].
- الـ **rotor** قايمة بتلف فيها بالأسهم يمين وشمال بين أنواع: العناوين، واللينكات، والحقول، والـ landmarks، وبالأسهم فوق وتحت جوه النوع.

---

## ٤. مقارنة سريعة

| عايز | المتصفح لوحده | NVDA | VoiceOver |
|---|---|---|---|
| العنصر اللي بعده | [[Tab]] | [[Tab]] أو السهم لتحت | [[VO+→]] |
| اضغط | [[Enter]] / [[Space]] | [[Enter]] | [[VO+Space]] |
| العناوين | مفيش | [[H]] | الـ rotor |
| لستة بكل حاجة | مفيش | [[Insert+F7]] | [[VO+U]] |
| اسكت | | [[Ctrl]] | [[Ctrl]] |

## الخلاصة

- Tab و Shift+Tab للتنقل، و Enter للينك والزرار، و Space للزرار والـ checkbox، و Esc للقفل والـ focus يرجع مكانه.
- في قارئ الشاشة: [[H]] (أو الـ rotor) أول حاجة، عشان تشوف الصفحة زي ما المستخدم الكفيف بيشوفها.
- اختبر بعينك مقفولة أو الشاشة مطفية، وإلا هتشوف اللي قارئ الشاشة مقالوش.`,
          lines: [
            R`التنقل بين العناصر اللي بتتضغط بالترتيب: Tab للأمام و Shift+Tab للخلف.`,
            R`تشغيل العنصر: Enter للينك والزرار، و Space للزرار والـ checkbox (و Space على لينك بيعمل scroll).`,
            R`Escape المفروض يقفل أي حاجة فوق الصفحة (مودال، منيو، tooltip) ويرجّع الـ focus مكانه.`,
            "تشغيل NVDA (لو اخترت الاختصار ده وقت التسطيب).",
            "القفز بين العناوين: أسرع طريقة تعرف الصفحة فيها إيه.",
            "القفز بين أجزاء الصفحة الأساسية.",
            "Elements List: كل اللينكات أو العناوين في لستة واحدة.",
            R`Ctrl لوحده بيسكّت الجملة اللي NVDA بيقولها دلوقتي من غير ما يقفله.`,
            R`تشغيل VoiceOver وقفله على الماك (وعلى الآيفون من Settings › Accessibility).`,
            "التنقل بين العناصر (VO = Ctrl+Option).",
            R`تفعيل العنصر اللي VoiceOver واقف عليه، زي الضغط على زرار أو لينك.`,
            "الـ rotor: قوايم بالعناوين واللينكات والحقول."
          ],
          sol: R`المشاكل اللي غالبًا هتلاقيها في صفحة تسجيل: لينك التخطي مش موجود، وزرار «إظهار الباسورد» أيقونة من غير اسم (قارئ الشاشة بيقول «button» بس)، والأخطاء بتظهر تحت بالأحمر ومحدش بيقراها (ناقص [[aria-describedby]] أو [[aria-live]])، والـ focus فاضل على زرار التسجيل بعد الغلط بدل ما يروح للحقل الغلط.

ولو دوست H ومسمعتش أي عنوان، أو سمعت «heading level 3» من غير h1، يبقى هيكل العناوين محتاج تظبيط (درس semantic HTML).

الغلط الشائع في التجربة نفسها: تبص على الشاشة وتفتكر إن كله تمام. لو مش قادر تغمّض، اطفي الشاشة (في NVDA فيه Screen Curtain، و VoiceOver فيه Screen Curtain بـ VO+Fn+Shift+-).`
        },
        {
          cmd: "إعلان تغيير الصفحة",
          ref: [
            { t: "Next.js: Accessibility (route announcements)", url: "https://nextjs.org/docs/architecture/accessibility" },
            { t: "W3C: Understanding SC 2.4.2 Page Titled", url: "https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html" },
            { t: "MDN: document.title", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/title" },
          ],
          title: "SPA بتغيّر الصفحة وقارئ الشاشة ساكت",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** في SPA من غير [[RouteFocus]] دوس على لينك «المنتجات» بالكيبورد، واطبع [[document.activeElement]] و [[document.title]]. وبعدين حط المكوّن واعمل نفس الحاجة.`, done: R`من غيره الـ focus فاضل على اللينك (والـ title بيتغيّر من [[<title>]] اللي في الصفحة، مش من المكوّن)، ومعاه الـ focus على [[h1]] «المنتجات»، و Tab اللي بعدها بيروح لأول عنصر في الصفحة الجديدة مش اللي بعد اللينك.`, sol: R`~~~jsx RouteFocus.jsx
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export function RouteFocus() {
  const { pathname } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    const h1 = document.querySelector("main h1");
    if (!h1) return;
    h1.tabIndex = -1;
    h1.focus();
  }, [pathname]);
  return null;
}
~~~

~~~js console
[document.activeElement, document.title]
~~~

**الفرق:** في SPA الصفحة مبتعملش reload، فالمتصفح مبيعملش reset للـ focus. اللينك بيفضل عليه focus، وقارئ الشاشة مبيقولش حاجة، والمستخدم مش عارف إن حاجة اتغيرت.

[[RouteFocus]] بينقل الـ focus للعنوان، فالقارئ بيقراه، و Tab اللي بعدها بيبدأ من الصفحة الجديدة.

**ملحوظة:** الـ [[document.title]] بيتغيّر من [[<title>]] اللي في الصفحة، مش من [[RouteFocus]]. فالمكوّن شغلته الـ focus بس.

**الغلطة الشائعة:** تعمل [[prev]] بـ [[useState]]. ده بيعمل render زيادة، و [[useRef]] كفاية.

~~~text الناتج
                 activeElement     title                   Tab اللي بعدها
من غير المكوّن   لينك المنتجات     المنتجات | متجر النور   لينك بعده (نفس الـ nav)
معاه             h1 «المنتجات»     المنتجات | متجر النور   أول منتج
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** بعد ما حطيت [[RouteFocus]] الديزاينر اشتكى من إطار حوالين العنوان، فحد كتب [[h1:focus { outline: none }]]. ده بيخفيه للكيبورد كمان. خلّي الإطار يختفي لو التنقّل بالماوس بس.`, done: R`استخدمت [[h1:focus:not(:focus-visible) { outline: none }]] (أو مبتكتبش حاجة)، واتقاس في Chrome 156: بعد ضغطة ماوس [[h1.matches(":focus-visible")]] = [[false]] والإطار مش باين، وبعد Enter من الكيبورد = [[true]] والإطار باين.`, sol: R`~~~css style.css
/* الصح: متكتبش حاجة. أو لو حد لازم يكتب، اكتبها كده */
h1:focus:not(:focus-visible) { outline: none; }
~~~

~~~view 170 210 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; } h1:focus-visible { outline: 3px solid #b45309; outline-offset: 4px; }
</style>
<style>
/* من الحل */
/* الصح: متكتبش حاجة. أو لو حد لازم يكتب، اكتبها كده */
h1:focus:not(:focus-visible) { outline: none; }
</style>
</head>
<body>
<button type="button" onclick="document.querySelector('h1').focus()">انقل الـ focus للعنوان (بالماوس)</button>
<h1 tabindex="-1">عنوان الصفحة الجديدة</h1>
<p>بالماوس: الـ focus بيروح للعنوان ومفيش إطار. دوس Tab ثم Shift+Tab (يعني بالكيبورد) والإطار بيظهر.</p>
</body>
</html>
~~~

**ليه:** المتصفح أصلًا بيقرر: بعد ضغطة ماوس [[:focus-visible]] بيبقى [[false]] والإطار مش بيظهر، وبعد الكيبورد بيبقى [[true]] والإطار بيظهر. فالشكوى كانت على حاجة غير موجودة، أو على متصفح قديم.

- [[h1:focus { outline: none }]] بيشيله عن الكل، ومنهم الكيبورد.
- [[:focus:not(:focus-visible)]] بيشيله في الحالة اللي المتصفح أصلًا مش محتاجها.

**الغلطة الشائعة:** تعتبر الإطار باج في الديزاين. الكيبورد محتاجه عشان يعرف هو فين.

~~~text الناتج
                        ماوس                 كيبورد
من غير CSS              fv false ، none      fv true ، auto
h1:focus:not(...)       fv false ، none      fv true ، auto
h1:focus {outline:none} -                    fv true ، none   ← كسر الكيبورد
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** الطريقة التانية: مكوّن announcer فيه [[<div aria-live="assertive" class="sr-only">]] بيتكتب فيه [[document.title]] بعد كل تنقّل (زي اللي Next.js بيعمله). قارنه بطريقة الـ focus.`, done: R`الطريقتين قارئ الشاشة بيقول اسم الصفحة. بس مع الـ announcer بس، الـ focus فاضل على اللينك القديم، فكتبت جدول: كل طريقة بتعلن إيه، وبتحرّك الـ focus ولا لأ، وإمتى تختار أنهي.`, sol: R`~~~jsx RouteAnnouncer.jsx
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export function RouteAnnouncer() {
  const { pathname } = useLocation();
  const box = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const id = setTimeout(() => { box.current.textContent = document.title; }, 50);
    return () => clearTimeout(id);
  }, [pathname]);
  return <div ref={box} aria-live="assertive" className="sr-only" />;
}
~~~

**ليه [[setTimeout]]:** [[<title>]] بتتحدث مع الـ render، فبنستنى لحظة عشان نقرا العنوان الجديد.

| | الـ focus | القارئ بيقول | Tab اللي بعدها |
|---|---|---|---|
| RouteFocus | بيتنقل لـ h1 | العنوان | أول حاجة في الصفحة |
| Announcer | فاضل على اللينك | [[document.title]] | عنصر تاني في الـ nav |

**تختار إيه:** لو الصفحة الجديدة صفحة كاملة، الـ focus أحسن لأن المستخدم بيبدأ من أولها. ولو الـ nav ثابت وعايز المستخدم يكمل تنقل، زي تابات، الـ announcer. ونطق القارئ نفسه محتاج تجربة بـ NVDA أو Narrator، والمعمل ده قاس الـ DOM بس.

**الغلطة الشائعة:** تستخدم الاتنين مع بعض، فالقارئ يقول الاسم مرتين.

~~~text الناتج
Announcer بعد Enter على «المنتجات»:
#announcer = «المنتجات | متجر النور»
activeElement = لينك المنتجات
Tab: لينك بعده
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** بـ Playwright: افتح الرئيسية، ودوس اللينك بالكيبورد ([[focus]] و [[press("Enter")]])، واتأكد بـ [[toHaveTitle]] من العنوان الجديد و [[toBeFocused]] على [[main h1]].`, done: R`الاختبار بيعدّي، ولو شلت [[<RouteFocus />]] من الـ layout بيقع على [[toBeFocused]]، ولو شلت الـ [[<title>]] من الصفحة بيقع على [[toHaveTitle]].`, sol: R`~~~js route.spec.mjs
import { test, expect } from "@playwright/test";

test("التنقل بينقل الـ focus ويغيّر العنوان", async ({ page }) => {
  await page.goto(process.env.BASE);
  const link = page.getByRole("link", { name: "المنتجات" });
  await link.focus();
  await page.keyboard.press("Enter");

  await expect(page).toHaveTitle("المنتجات | متجر النور");
  await expect(page.locator("main h1")).toBeFocused();
});
~~~

~~~js playwright.config.mjs
export default {
  testDir: ".",
  testMatch: "route.spec.mjs",
  reporter: "line",
  timeout: 15000,
  use: { channel: "chrome", headless: true },
  expect: { timeout: 2000 },
};
~~~

**ليه [[focus()]] و [[press("Enter")]] مش [[click()]]:** ضغطة الماوس تحرك الـ focus بنفسها، فالاختبار يبقى مش بيجرّب مسار الكيبورد.

و [[toHaveTitle]] و [[toBeFocused]] بيستنوا لوحدهم، فمش محتاج [[waitForTimeout]].

**جرّب تكسره:** لو شلت [[<RouteFocus />]] الاختبار يقع على [[toBeFocused]]، ولو شلت [[<title>]] يقع على [[toHaveTitle]]. دي الطريقة اللي بتثبت إن الاختبار بيحرس حاجة.

**الغلطة الشائعة:** تعمل الاختبار بعد [[page.goto("/products")]] مباشرة. ده reload كامل، مش تنقل SPA.

~~~text الناتج
الأصلي:             1 passed (1.2s)
من غير RouteFocus:  1 failed  > await expect(page.locator("main h1")).toBeFocused();
من غير <title>:     1 failed  > await expect(page).toHaveTitle("المنتجات | متجر النور");
~~~` },
          ],
          desc: R`في موقع عادي، كل لينك بيحمّل صفحة جديدة وقارئ الشاشة بيقول عنوانها. في SPA (React Router مثلًا)، اللينك بيغيّر المحتوى بـ JavaScript: مفيش page load، فقارئ الشاشة ساكت، والـ focus فاضل على اللينك اللي اتداس (أو راح لأول الصفحة). المستخدم مش عارف إن حاجة اتغيرت.

الحل: غيّر [[document.title]]، وانقل الـ focus لعنوان الصفحة الجديدة ([[<h1 tabIndex={-1}>]])، أو أعلن التغيير في منطقة [[aria-live]].

و Next.js App Router عامل ده لوحده: فيه route announcer بيقرا [[document.title]]، ولو مفيش يقرا أول [[<h1>]]، ولو مفيش يقرا الـ URL. فكل صفحة لازم ليها title مختلف ومفهوم (من [[metadata]]).`,
          example: R`import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
export function RouteFocus() {
  const { pathname } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    const h1 = document.querySelector('main h1');
    if (!h1) return;
    h1.tabIndex = -1;
    h1.focus();
  }, [pathname]);
  return null;
}
// في الـ layout: <main><Outlet /></main><RouteFocus />
// وفي كل صفحة (React 19 بينقلها للـ head لوحده):
<title>المنتجات | متجر النور</title>`,
          try: R`في مشروع React Router، شغّل قارئ الشاشة واتنقل بين صفحتين بلينك في الـ nav: قال حاجة؟ وبعدين حط [[<RouteFocus />]] في الـ layout و [[<title>]] في كل صفحة وجرّب تاني. وفي Next.js شيل الـ [[title]] من [[metadata]] بتاعت صفحة وشوف الـ announcer بيقول إيه.`,
          flag: "script",
          deep: {
            why: R`ده من أشهر مشاكل الـ SPAs وأقلها ملاحظة، لأن اللي بيبص على الشاشة شايف الصفحة اتغيرت. المستخدم الكفيف بيدوس «المنتجات» ومبيسمعش حاجة، فيفتكر اللينك مش شغال ويدوس تاني، أو الـ focus يفضل في الـ nav فيضطر يعدّي 30 عنصر عشان يوصل للمحتوى الجديد.`,
            how: R`فيه طريقتين والاتنين مقبولين. (1) نقل الـ focus: [[tabIndex={-1}]] بيخلي الـ h1 ياخد focus من الكود ومش بيدخل الـ Tab، وقارئ الشاشة بيقرا العنوان لما الـ focus يوصله، والـ Tab اللي بعده بيكمّل من المحتوى الجديد. عيبها إن الـ focus بيبعد عن الـ nav. (2) إعلان: منطقة [[<div aria-live="polite" className="sr-only">]] موجودة في الـ layout من الأول، ولما الـ route يتغير تحط فيها «اتنقلت لـ: المنتجات». الـ focus فاضل مكانه، وده اللي Next.js بيعمله.

أول تحميل للصفحة مش محتاج أي حاجة (المتصفح بيعلن الصفحة لوحده)، عشان كده [[prev]] بيبدأ بالمسار الحالي: من غيره الـ focus هيتنقل للـ h1 أول ما الموقع يفتح ويعدّي لينك التخطي. والمقارنة بالمسار أأمن من flag «أول مرة»، لأن React StrictMode بيشغّل الـ effect مرتين في الـ development، والـ flag كان هينقل الـ focus في التانية.

المكون ده لازم يبقى في الـ layout اللي فاضل ثابت بين الصفحات، مش جوه كل صفحة: لو جوه الصفحة، كل تنقل بيعمل نسخة جديدة منه والـ ref بيبدأ من الأول فمش هيعرف إن المسار اتغير. والـ effect بتاع الأب بيشتغل بعد ما الصفحة الجديدة اترسمت، فالـ h1 بيبقى موجود. لو الصفحة بتحمّل بياناتها بعد كده (loading)، انقل الـ focus بعد ما المحتوى يظهر.

والـ outline على الـ h1 لما ياخد focus من الكود: ممكن تشيله بـ [[h1:focus { outline: none }]] لأنه مش عنصر تفاعلي، بس أي عنصر بيتضغط لازم الـ outline يفضل.

وخلي الـ title فيه اسم الصفحة الأول واسم الموقع بعده، عشان اللي بيسمع يعرف الصفحة من أول كلمة، وعشان التابات في المتصفح.`,
            when: R`أي SPA فيها client-side routing: React Router، و TanStack Router، و Vue Router. وفي Next.js: اتأكد إن كل صفحة ليها [[title]] مختلف، وخلاص. وكمان لما محتوى كبير يتغير من غير تغيير الـ URL (خطوة جديدة في wizard): نفس الفكرة.`,
            mistakes: R`كل الصفحات نفس الـ title («متجر النور») فالـ announcer بيقول نفس الكلمة كل مرة. نقل الـ focus في أول تحميل. نقل الـ focus للـ [[<body>]] أو لـ div ملوش اسم فقارئ الشاشة يقول «blank». عمل منطقة aria-live مع الرسالة (لازم تبقى موجودة قبل ما المحتوى يتغير). وتنقل الـ focus وتعلن في نفس الوقت فالمستخدم يسمع الكلام مرتين.`
          },
          teach: R`## component صغير بينقل الـ focus للعنوان كل ما الصفحة تتغير

[[RouteFocus]] مبيرسمش أي حاجة. شغلته كلها: كل ما الـ URL يتغير، يدوّر على [[<h1>]] الصفحة الجديدة ويحط عليه الـ focus، فقارئ الشاشة يقول اسم الصفحة. حطيناه حرفيًا في تطبيق React 19.3 و react-router 8.4 (Vite، build production، جوه [[StrictMode]])، بـ layout فيه nav بلينكين و [[<main><Outlet /></main>]]، وصفحتين كل واحدة فيها [[<title>]] و [[<h1>]]، وجربناه في Chrome من Playwright مرة بالـ component ومرة من غيره.

---

## ١. الـ imports

~~~text
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
~~~

- [[useEffect]]: hook بيشغّل كود **بعد** ما React يرسم.
- [[useRef]]: صندوق بيفضل محتفظ بقيمته بين الـ renders، وتغييره مش بيعمل render جديد.
- [[useLocation]]: بيرجّع مكان الصفحة الحالي (المسار وغيره). من v7 بيتعمله import من [[react-router]] على طول (زمان كان [[react-router-dom]]).

## ٢. المسار الحالي وآخر مسار شفناه

~~~text
export function RouteFocus() {
  const { pathname } = useLocation();
  const prev = useRef(pathname);
~~~

- [[{ pathname }]]: خد خانة [[pathname]] بس من الـ object، زي [[/products]].
- [[useRef(pathname)]]: القيمة الأولى بس هي اللي بتتحط. فـ [[prev.current]] بيبدأ بالمسار اللي الموقع فتح عليه، ومش بيتغير لوحده بعد كده.

## ٣. الـ effect

~~~text
useEffect(() => {
  if (prev.current === pathname) return;
  prev.current = pathname;
  ...
}, [pathname]);
~~~

- [[[pathname]]] في الآخر = الـ dependencies: الـ effect بيشتغل أول مرة، وبعدين بس لما [[pathname]] يتغير.
- [[if (prev.current === pathname) return;]]: [[===]] مقارنة. لو المسار زي آخر واحد، اخرج من غير ما تعمل حاجة. وده بيحصل في حالتين: أول تحميل للموقع، والتشغيل التاني اللي [[StrictMode]] بيعمله في الـ development.
- [[prev.current = pathname;]]: افتكر المسار الجديد.

## ٤. نقل الـ focus

~~~text
const h1 = document.querySelector('main h1');
if (!h1) return;
h1.tabIndex = -1;
h1.focus();
~~~

- [[document.querySelector('main h1')]]: أول [[h1]] جوه [[main]] (المسافة = «جوه»). لو مفيش بيرجّع [[null]].
- [[if (!h1) return;]]: [[!]] = «مش». لو ملقيناش عنوان، متعملش حاجة بدل ما الكود يقع.
- [[h1.tabIndex = -1]]: العنوان مش عنصر تفاعلي، فمبيقبلش focus. [[-1]] بتخليه يقبله من الكود، من غير ما يدخل ترتيب الـ Tab.
- [[h1.focus()]]: حط الـ focus عليه، وقارئ الشاشة بيقرا اللي عليه الـ focus.

## ٥. [[return null;]]

الـ component لازم يرجّع حاجة يرسمها، و [[null]] = ولا حاجة.

## ٦. مكانه والـ title

~~~text
// في الـ layout: <main><Outlet /></main><RouteFocus />
<title>المنتجات | متجر النور</title>
~~~

- [[<Outlet />]]: المكان اللي react-router بيحط فيه الصفحة الحالية جوه الـ layout.
- [[<RouteFocus />]] في الـ layout مش في الصفحة: الـ layout فاضل ثابت، فالـ ref بتاعه بيفتكر المسار القديم.
- [[<title>]] جوه الصفحة: React 19 بينقله للـ [[<head>]] لوحده.

---

## القياس

| | بعد التحميل | بعد Enter على «المنتجات» | الـ Tab الجاي |
|---|---|---|---|
| مع RouteFocus | الـ focus على الـ body | الـ focus على [[H1 المنتجات]] و [[tabindex="-1"]] | زرار «أول منتج» |
| من غيره | الـ focus على الـ body | الـ focus فاضل على [[A المنتجات]] (اللينك اللي في الـ nav) | زرار «أول منتج» |

وفي الحالتين [[document.title]] اتغير من «الرئيسية | متجر النور» لـ «المنتجات | متجر النور»، والـ URL بقى [[/products]]. يعني:

- أول تحميل: الـ focus متحركش (الـ [[prev]] شغال صح، ولينك التخطي هيفضل أول Tab).
- من غير RouteFocus: الـ focus فاضل على لينك الـ nav، فقارئ الشاشة مش هيقول إن حاجة اتغيرت. (هنا الـ Tab الجاي وصل للمحتوى بسرعة لأن «المنتجات» آخر لينك في الـ nav؛ في nav فيه 30 لينك كان هيعدّي عليهم كلهم.)
- مع RouteFocus: قارئ الشاشة بيقرا العنوان («المنتجات، heading level 1» في NVDA، حسب الـ docs).

## الخلاصة

| السطر | ليه |
|---|---|
| [[useRef(pathname)]] | أول تحميل ميتحسبش تنقل |
| [[if (prev.current === pathname) return]] | ولا تشغيل StrictMode التاني |
| [[querySelector('main h1')]] | العنوان الحقيقي للصفحة الجديدة |
| [[tabIndex = -1]] + [[focus()]] | قارئ الشاشة يقراه، والـ Tab يكمّل من المحتوى |
| في الـ layout | عشان الـ ref يفضل فاكر |
| [[<title>]] لكل صفحة | التاب، و announcer بتاع Next.js، والسجل |`,
          lines: [
            R`[[useEffect]] عشان نشتغل بعد الرسم، و [[useRef]] عشان نفتكر قيمة من غير re-render.`,
            "الـ URL الحالي من React Router (v7 بيتعمله import من react-router).",
            "مكون بيتحط مرة واحدة في الـ layout ومبيرسمش حاجة.",
            "المسار الحالي: بيتغير مع كل تنقل.",
            "آخر مسار شفناه، وبيبدأ بالحالي عشان أول تحميل ميتحسبش تنقل.",
            R`effect بيتنفّذ بعد ما الصفحة الجديدة تترسم، فالـ [[h1]] بتاعها موجود في الـ DOM...`,
            "...لو المسار متغيرش (أول تحميل، أو تشغيل StrictMode التاني) متعملش حاجة.",
            R`احفظ المسار الجديد في الـ ref عشان المقارنة الجاية تبقى معاه.`,
            "العنوان الرئيسي للصفحة الجديدة.",
            R`لو الصفحة مفيهاش [[h1]] اخرج من غير ما تعمل حاجة، بدل error على [[null]].`,
            "خليه يقبل focus من الكود من غير ما يدخل الـ Tab.",
            "حط الـ focus عليه، فقارئ الشاشة يقول «المنتجات، heading level 1».",
            "بيتنفذ لما المسار يتغير بس.",
            R`[[return null]]: المكوّن شغله في الـ effect بس، فمبيرسمش ولا عنصر.`,
            "قفلة.",
            R`عنوان كل صفحة: React 19 بينقل [[<title>]] للـ head لوحده، فالتاب وقارئ الشاشة يعرفوا الصفحة.`
          ],
          sol: R`من غير RouteFocus: لما تدوس لينك في الـ nav، NVDA أو VoiceOver ممكن ميقولوش حاجة خالص، أو يقروا اللينك تاني، والـ Tab اللي بعده بيكمّل في الـ nav. مع RouteFocus: بتسمع «المنتجات، heading level 1» على طول، والـ Tab اللي بعده بيروح لأول حاجة في المحتوى الجديد، وعنوان التاب بقى «المنتجات | متجر النور».

جربناه في اختبار (Vitest و React Testing Library و MemoryRouter جوه StrictMode): أول ما الصفحة تفتح الـ focus فاضل على الـ body، وبعد الضغط على «المنتجات» الـ focus على الـ h1 و [[document.title]] اتغير.

في Next.js من غير title: الـ announcer بيقرا أول [[<h1>]]، ولو مفيش بيقرا المسار. ولو كل الصفحات ورثت نفس الـ title من الـ layout، هيقول نفس الاسم في كل صفحة.

الغلط الشائع: تحط المكون جوه كل صفحة بدل الـ layout، فمبيحصلش أي حاجة (كل صفحة بتعمل نسخة جديدة والـ ref بيبدأ بالمسار الجديد).`
        }
      ]
    }
]);
