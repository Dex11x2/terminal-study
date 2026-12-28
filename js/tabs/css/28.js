// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الأداء",
      pre: [
        { to: "css/img", why: R`width و height والصور اللي بتعمل CLS` },
        { to: "css/<!doctype html>", why: R`الـ head اللي بيحمّل الـ CSS والخطوط` },
      ],
      l: 3,
      n: "الصفحة تظهر بسرعة ومتتنطش، والـ JavaScript ميجبرش المتصفح يعيد الحساب على الفاضي",
      projects: [
        { lvl: "صغير",
          dir: "article-cls",
          t: R`صفحة مقال CLS بتاعها صفر`,
          pic: "article-cls",
          what: R`«موج» مجلة بحر (متخيلة)، والمقال عن الفنار: غلاف بعرض الشاشة، و ٣ صور، وإعلان بيوصل بعد ثانية، ومشغّل فيديو بعد ثانية ونص، وخط عربي بيتحمّل. النسخة الجاهزة [[before.html]] شكلها حلو، بس الكلام بيهرب من تحت عينك وانت بتقرا. اعمل [[index.html]]: كل حاجة بتتأخر يبقى ليها مكان محجوز قبل ما توصل. من درس CLS.`,
          tree: R`article-cls/ | فولدر المشروع. جوه perf-lab
  index.html | المقال بعد التصليح. انت اللي بتعمله من before.html
  before.html | المقال وهو بيتنطط. جاهز، ومتلمسهوش | عشان تقيس قبل وبعد في نفس الدقيقة وعلى نفس الجهاز
  player.html | الفيديو اللي بييجي متأخر في iframe. جاهز
  css/ | ملفين، لأن كل واحد بيجاوب سؤال
    page.css | شكل المجلة. جاهز ومشترك بين النسختين
    space.css | مكان كل حاجة بتتأخر. انت اللي بتكتبه | في ملف لوحده عشان تشوف إن CLS بيتصلّح بكام سطر، ومن غير ما تلمس الشكل
  js/ | السكربت
    late.js | بيحط الإعلان والفيديو متأخر، زي المواقع الحقيقية. جاهز
  art/ | الرسومات الأصل. جاهزة
    cover.svg | الفنار وقت الغروب
    lens.svg | العدسة
    stairs.svg | السلم من تحت
    chart.svg | الخريطة
    ad.svg | الإعلان
    player.svg | صورة الفيديو
    logo.svg | اللوجو
  images/ | الصور اللي الصفحة بتعرضها. بيعملها photos.mjs | مفصولة عن art لأنها نواتج: تمسحها وتتعمل تاني بأمر واحد
  fonts/ | خط Cairo بوزنين. بيجيبه photos.mjs
  photos.json | أنهي رسمة تتعمل بأنهي عرض. جاهز
  tools/ | الأدوات. شغالة على جهازك انت، ومبتترفعش مع الموقع | الصفحة نفسها مبتحتاجش ولا أداة. لو حطيتهم جنب ملفات الموقع هتتلخبط ومش هتعرف ترفع إيه
    serve.mjs | سيرفر صغير على 8817
    lab.mjs | Chrome بطيء: شبكة Slow 4G ومعالج أبطأ ٤ مرات
    measure.mjs | بيفتح النسختين ويكتب كل نطّة: إمتى، وقد إيه، ومين اتحرك
    fit.mjs | بيقيس نفس الكلام بـ Cairo وبخط الجهاز، ويطلّع أرقام size-adjust
    lh.mjs | بيشغّل Lighthouse تلات مرات على كل صفحة
    photos.mjs | بيحوّل الرسومات اللي في art لصور WebP، ويجيب الخط`,
          ready: R`المقال وهو بيتنطط، والشكل، والرسومات، والأدوات. الصور والخط بيتعملوا عندك بأمر واحد (شوف «ابدأ إزاي»). دي الملفات لو عايز تقراها:

~~~html before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الفنار: لمبة بتتشاف من ٣٥ كيلو | مجلة موج</title>
  <link rel="icon" href="art/logo.svg">
  <link rel="stylesheet" href="css/page.css">
  <script src="js/late.js" defer></script>
</head>
<body>
  <header class="mast">
    <a class="mast__logo" href="#top"><img src="art/logo.svg" alt="" width="36" height="36"> موج</a>
    <p>مجلة البحر وناسه، كل شهر</p>
    <nav aria-label="أقسام المجلة"><a href="#lens">العدسة</a><a href="#climb">السلم</a><a href="#chart">الخريطة</a></nav>
  </header>

  <main id="top">
    <article>
      <div class="cover">
        <img class="cover__photo" src="images/cover-1600.webp" alt="فنار أبيض بشريط أحمر على صخرة، ونوره طالع على البحر وقت الغروب">
        <div class="cover__text">
          <h1>لمبة بتتشاف من ٣٥ كيلو</h1>
          <p>جوه الفنار مفيش نور خارق. فيه عدسة عمرها ٢٠٠ سنة، وارتفاع محسوب بالمتر.</p>
          <p class="cover__by">كتابة: هالة منير · ٦ دقايق قراية</p>
        </div>
      </div>

      <aside class="ad" aria-label="إعلان"></aside>

      <div class="text">
        <p class="text__first">من على المركب بالليل، الفنار نقطة بتنوّر وتطفي. من تحته هو عمارة ٢٠ دور، فيها أوضة إزاز، وجوه الأوضة لمبة ممكن تشيلها بإيد واحدة. المسافة بين الاتنين هي الحكاية كلها.</p>
        <p>فنار الراس (متخيل) واقف على صخرة، ونوره على ارتفاع ٦٠ متر من سطح المية. الرقم ده مش عشان المنظر. الأرض مدوّرة، وكل ما النور يعلى، البحّار اللي ورا الأفق يشوفه بدري.</p>

        <h2 id="lens">عدسة متقطّعة حلقات</h2>
        <figure class="wide">
          <img src="images/lens-1200.webp" loading="lazy" alt="عدسة الفنار: حلقات إزاز جوه بعض في إطار نحاس، وعامل بينضّفها">
          <figcaption>كل حلقة منشور إزاز، بتلم الشعاع اللي كان هيضيع وتبعته قدام.</figcaption>
        </figure>
        <p>لمبة من غير عدسة بترمي نورها في كل ناحية: على السقف، والأرض، والسما. في عشرينات القرن الـ ١٩، المهندس أوجستان فرينل قطّع العدسة الكبيرة لحلقات رفيعة. نفس الشغل، بإزاز أقل بكتير، وفي حجم يدخل برج.</p>

        <h2 id="climb">٢٨٨ سلمة قبل كل غروب</h2>
        <figure>
          <img src="images/stairs-900.webp" loading="lazy" alt="سلم الفنار الحلزوني متصوّر من تحت لفوق، ودرابزينه أحمر">
          <figcaption>السلم من تحت. النقطة الصفرا اللي في الآخر هي أوضة النور.</figcaption>
        </figure>
        <p>قبل الكهربا، الحارس كان بيطلع بالزيت كل ليلة، ويلف مفتاح ساعة كبيرة بتدوّر العدسة. لو نام، الفنار يسكت. دلوقتي الموتور بيلفها، والحارس بيطلع عشان ينضّف الملح من على الإزاز.</p>

        <div class="video"></div>

        <h2 id="chart">كل فنار ليه توقيع</h2>
        <figure>
          <img src="images/chart-800.webp" loading="lazy" alt="خريطة بحرية عليها الفنار ودايرة منقطة بمدى نوره وبوصلة">
          <figcaption>الدايرة المنقطة: أبعد مكان النور بيوصله.</figcaption>
        </figure>
        <p>البحّار بيعد: ومضتين، وسكوت، وومضتين كل عشر ثواني. يبص في الخريطة يلاقي نفس الكلام مكتوب جنب نقطة واحدة بس. كده عرف هو فين من غير ولا شاشة.</p>
        <p class="sum"><b>الحسبة:</b> مدى الشوف بالكيلو ≈ ٣٫٥٧ × جذر الارتفاع بالمتر. من ٦٠ متر = ٢٧٫٧، وعين البحّار على ٥ متر = ٨. المجموع حوالي ٣٥ كيلو.</p>
      </div>
    </article>

    <section class="next" aria-labelledby="next">
      <h2 id="next">في نفس العدد</h2>
      <ul>
        <li><a href="#lens">إزاي المراكب بتتكلم بالأعلام</a><span>٤ دقايق</span></li>
        <li><a href="#climb">يوم مع غوّاص بيصلّح شمندورة</a><span>٨ دقايق</span></li>
        <li><a href="#chart">ليه البحر مالح والنيل لأ؟</a><span>٥ دقايق</span></li>
      </ul>
    </section>
  </main>
  <footer class="end"><p>مجلة موج، متخيلة. الأرقام في الحسبة حقيقية.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* «موج»: the look of the magazine. It says nothing about the room each thing needs */
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-400.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-700.woff2") format("woff2"); font-weight: 700; font-display: swap; }

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #f5f3ea; color: #12303f; font: 400 1.125rem/1.9 "Cairo", sans-serif; }
a { color: inherit; }
img { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid #d5452d; outline-offset: 3px; }

.mast { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.25rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); border-block-end: 3px solid #12303f; }
.mast p { margin: 0; font-size: 0.95rem; }
.mast__logo { display: flex; align-items: center; gap: 0.6rem; font-size: 1.6rem; font-weight: 700; line-height: 1.4; text-decoration: none; }
.mast nav { display: flex; gap: 1.25rem; margin-inline-start: auto; }
.mast nav a { padding-block: 0.25rem; font-weight: 700; text-underline-offset: 0.4em; }

/* the cover: on a phone the words come under the picture, on a wide screen they stand in its sky */
.cover__photo { width: 100%; }
.cover__text { padding: 1.5rem clamp(1rem, 4vw, 3rem) 0; }
.cover h1 { margin: 0; font-size: clamp(2.3rem, 1rem + 5.4vw, 5.2rem); line-height: 1.25; }
.cover p { margin: 0.75rem 0 0; max-width: 30rem; font-size: 1.2rem; line-height: 1.8; }
.cover .cover__by { font-size: 1rem; font-weight: 700; }
@media (min-width: 60rem) {
  .cover { display: grid; }
  .cover > * { grid-area: 1 / 1; }
  .cover__text { width: 50%; padding-block-start: 3vw; }
}

.text { max-width: 42rem; margin: 0 auto; padding: 2.5rem 1rem 3rem; }
.text p { margin: 0 0 1.5rem; }
.text .text__first { font-size: 1.4rem; line-height: 1.8; }
.text h2 { margin: 3rem 0 1rem; font-size: clamp(1.7rem, 1.2rem + 2vw, 2.5rem); line-height: 1.4; }
figure { margin: 0 0 1.75rem; }
figure img { width: 100%; }
figcaption { padding-block-start: 0.6rem; border-block-end: 1px solid #a9b8b3; padding-block-end: 0.6rem; font-size: 1rem; color: #3f5b66; }
@media (min-width: 60rem) { .wide { margin-inline: -9rem; } }
.sum { padding: 1.25rem 1.5rem; background: #ffd35c; }

.ad { margin: 1.5rem 0 0; }
.ad img { margin-inline: auto; }
.video { margin: 2.5rem 0; }
.video iframe { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; }

.next { padding: 2.5rem clamp(1rem, 4vw, 3rem) 3.5rem; background: #12303f; color: #f5f3ea; }
.next h2 { margin: 0 0 0.75rem; font-size: 1.9rem; }
.next ul { margin: 0; padding: 0; list-style: none; }
.next li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 1rem; padding: 0.9rem 0; border-block-start: 1px solid #4b7f88; font-size: 1.25rem; }
.next a { font-weight: 700; text-underline-offset: 0.35em; }
.next span { color: #c3d8d5; font-size: 1rem; }
.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); }
.end p { margin: 0; }
~~~

~~~js js/late.js
// what arrives late on real sites: the ad a second after the page, and the video player half a second later
setTimeout(() => {
  document.querySelector(".ad").innerHTML =
    '<a href="#top"><img src="art/ad.svg" width="300" height="250" alt="تلسكوبات النورس: شوف المركب من بيتك"></a>';
}, 1000);

setTimeout(() => {
  document.querySelector(".video").innerHTML = '<iframe src="player.html" title="فيديو: العدسة وهي بتلف"></iframe>';
}, 1500);
~~~

~~~html player.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>العدسة وهي بتلف</title>
  <style>
    body { margin: 0; background: #0f2f3b; }
    img { display: block; width: 100%; height: 100vh; object-fit: cover; }
  </style>
</head>
<body><img src="art/player.svg" alt="العدسة وهي بتلف، ٣ دقايق"></body>
</html>
~~~

~~~json photos.json
{
  "fonts": [
    400,
    700
  ],
  "pictures": [
    {
      "art": "cover",
      "widths": [
        1600
      ]
    },
    {
      "art": "lens",
      "widths": [
        1200
      ]
    },
    {
      "art": "stairs",
      "widths": [
        900
      ]
    },
    {
      "art": "chart",
      "widths": [
        800
      ]
    }
  ]
}
~~~

~~~js tools/serve.mjs
// node tools/serve.mjs : this folder on http://localhost:8817 (a small static server, no packages)
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

export const PORT = 8817;
export const start = () => new Promise((resolve, reject) => {
  const server = http.createServer(async (req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root + path.sep && !file.startsWith(root + path.sep)) return res.writeHead(403).end();   // no ../ out of the folder
    if (file.endsWith(path.sep)) file += "index.html";
    try {
      const body = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.once("error", reject);
  server.listen(PORT, () => resolve(server));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await start();
  console.log("http://localhost:" + PORT);
}
~~~

~~~js tools/lab.mjs
// what every measuring script here needs: the server, a slow Chrome, and a recorder of layout shifts
import { chromium } from "playwright-core";
import { start, PORT } from "./serve.mjs";

export const URL_ = "http://127.0.0.1:" + PORT + "/";

// DevTools › Network › "Slow 4G" (the numbers Chrome uses for it)
const SLOW_4G = { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8 * 0.9, uploadThroughput: (750 * 1000) / 8 * 0.9 };

// starts the server and the browser, runs your measuring, then closes both
export async function lab(measure) {
  const server = await start().catch(e => { if (e.code === "EADDRINUSE") return null; throw e; });   // null: serve.mjs is already open in another terminal
  // --no-proxy-server: Chrome on Windows looks for a proxy first, and that alone is ~0.8s of every first request
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  try { await measure(browser); } finally { await browser.close(); server?.closeAllConnections(); server?.close(); }
}

// a new page with an empty cache, a slow CPU and (unless net is null) a slow network
export async function slowPage(browser, { width = 412, height = 823, cpu = 4, net = SLOW_4G } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (net) await cdp.send("Network.emulateNetworkConditions", net);
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  return { context, page, cdp };
}

// writes down every layout shift, and what moved, from the first moment of the page
export const recordShifts = page => page.addInitScript(() => {
  window.__shifts = [];
  const nameOf = node => !node ? "?" : node.nodeType === 3 ? "text" : node.nodeName.toLowerCase() + (node.classList?.[0] ? "." + node.classList[0] : "");
  new PerformanceObserver(list => {
    for (const e of list.getEntries()) if (!e.hadRecentInput)
      window.__shifts.push({ at: Math.round(e.startTime), value: Number(e.value.toFixed(4)), moved: e.sources.map(s => nameOf(s.node)).join(" ") });
  }).observe({ type: "layout-shift", buffered: true });
});

// down to the end in small steps, like a reader
export async function readThrough(page, steps = 24, by = 300, wait = 200) {
  for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, by); await page.waitForTimeout(wait); }
}
~~~

~~~js tools/measure.mjs
// node tools/measure.mjs : how much the page jumps on Slow 4G, before and after
import { lab, slowPage, recordShifts, readThrough, URL_ } from "./lab.mjs";

await lab(async browser => {
  for (const file of ["before.html", "index.html"]) {
    const { context, page } = await slowPage(browser);
    await recordShifts(page);
    await page.goto(URL_ + file, { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(2500);                                   // the ad and the player arrive
    await readThrough(page);
    const shifts = await page.evaluate(() => window.__shifts);
    console.log("== " + file + ": CLS " + shifts.reduce((sum, s) => sum + s.value, 0).toFixed(4) + " in " + shifts.length + " shifts");
    for (const s of shifts) console.log("   " + String(s.at).padStart(6) + "ms  " + s.value.toFixed(4) + "  " + s.moved);
    await context.close();
  }
});
~~~

~~~js tools/fit.mjs
// node tools/fit.mjs : how wide is the same Arabic in Cairo and in the system fonts? (the numbers of size-adjust)
import { lab, URL_ } from "./lab.mjs";

await lab(async browser => {
  const page = await browser.newPage();
  await page.goto(URL_ + "before.html");                               // a page of this server: fonts don't cross origins
  const rows = await page.evaluate(async () => {
    const words = [...document.querySelectorAll(".cover p, .text p")].map(p => p.textContent.trim()).join(" ");
    const pen = document.createElement("canvas").getContext("2d"), rows = [];
    for (const weight of [400, 700]) {
      await document.fonts.load(weight + " 100px Cairo", words);
      const wide = font => { pen.font = weight + ' 100px "' + font + '"'; return pen.measureText(words).width; };
      for (const font of ["Segoe UI", "Tahoma"]) rows.push(weight + "  " + font.padEnd(10) + (wide("Cairo") / wide(font) * 100).toFixed(1) + "%");
    }
    return rows;
  });
  console.log(rows.join("\n"));
});
~~~

~~~js tools/lh.mjs
// node tools/lh.mjs before.html index.html : Lighthouse (Mobile, performance only), three runs per page
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { chromium } from "playwright-core";
import { lab, URL_ } from "./lab.mjs";

const run = promisify(execFile);          // not execFileSync: it would freeze this process, and the server lives in it
const root = path.resolve(import.meta.dirname, "..");
const cli = path.join(path.dirname(createRequire(import.meta.url).resolve("lighthouse/package.json")), "cli/index.js");
const pages = process.argv.slice(2);
fs.mkdirSync(path.join(root, "reports"), { recursive: true });

await lab(async browser => {
  const chrome = process.env.CHROME_PATH || chromePath();
  for (const page of pages.length ? pages : ["index.html"]) {
    for (let n = 1; n <= 3; n++) {
      const out = path.join(root, "reports", page.replace(/\W+/g, "-") + "-" + n + ".json");
      await run(process.execPath, [cli, URL_ + page, "--only-categories=performance", "--output=json", "--output-path=" + out, "--quiet",
        "--chrome-flags=--headless=new --no-proxy-server"], { env: { ...process.env, CHROME_PATH: chrome } });
      const report = JSON.parse(fs.readFileSync(out, "utf8")), a = report.audits, v = id => a[id].displayValue;
      const failed = Object.values(a).filter(x => x.score !== null && x.score < 0.9 && (x.scoreDisplayMode === "metricSavings" || x.id.endsWith("-insight"))).map(x => x.id);
      console.log(page.padEnd(12) + "| " + Math.round(report.categories.performance.score * 100) + " | FCP " + v("first-contentful-paint") + " | LCP " + v("largest-contentful-paint") +
        " | TBT " + v("total-blocking-time") + " | CLS " + v("cumulative-layout-shift") + (n === 3 ? "\n             " + (failed.join(", ") || "-") : ""));
    }
  }
});

// where Chrome usually is; another place? set CHROME_PATH
function chromePath() {
  const places = { win32: ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"],
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"], linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable"] };
  return (places[process.platform] || []).find(p => fs.existsSync(p)) || chromium.executablePath();
}
~~~

~~~js tools/photos.mjs
// node tools/photos.mjs : art/*.svg → images/ (real pictures, with the grain of a photo), and the fonts from node_modules → fonts/
// what to make is written in photos.json
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const plan = JSON.parse(fs.readFileSync(path.join(root, "photos.json"), "utf8"));
const kb = file => Math.round(fs.statSync(path.join(root, file)).size / 1024) + "KB";

if (plan.fonts) {
  const cairo = path.dirname(createRequire(import.meta.url).resolve("@fontsource/cairo/package.json"));
  fs.mkdirSync(path.join(root, "fonts"), { recursive: true });
  for (const weight of plan.fonts) {
    fs.copyFileSync(path.join(cairo, "files", $__btcairo-arabic-$__{weight}-normal.woff2$__bt), path.join(root, $__btfonts/cairo-$__{weight}.woff2$__bt));
    console.log($__btfonts/cairo-$__{weight}.woff2$__bt, kb($__btfonts/cairo-$__{weight}.woff2$__bt));
  }
}

fs.mkdirSync(path.join(root, "images"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
const page = await browser.newPage();
for (const { art, name, widths, type = "webp", quality = 0.8, grain = 14 } of plan.pictures) {
  const svg = fs.readFileSync(path.join(root, "art", art + ".svg"), "utf8");
  for (const width of widths) {
    const data = await page.evaluate(async ({ svg, width, type, quality, grain }) => {
      const picture = new Image();
      picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await picture.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width, height: Math.round(width * picture.naturalHeight / picture.naturalWidth) });
      const pen = canvas.getContext("2d");
      pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const px = pen.getImageData(0, 0, canvas.width, canvas.height);
      let seed = 7;                                             // the same grain every time, so the files don't change
      for (let i = 0; i < px.data.length; i += 4) {
        seed = (seed * 48271) % 2147483647;
        const g = (seed / 2147483647 - 0.5) * grain;
        px.data[i] += g; px.data[i + 1] += g; px.data[i + 2] += g;
      }
      pen.putImageData(px, 0, 0);
      return canvas.toDataURL("image/" + type, quality);
    }, { svg, width, type, quality, grain });
    const file = $__btimages/$__{name || art}-$__{width}.$__{type}$__bt;
    fs.writeFileSync(path.join(root, file), Buffer.from(data.split(",")[1], "base64"));
    console.log(file, kb(file));
  }
}
await browser.close();
~~~

~~~svg art/ad.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="250" viewBox="0 0 300 250">
<rect width="300" height="250" fill="#ffd35c"/><path d="M0 190Q75 172 150 190T300 188V250H0z" fill="#e9a92f"/>
<text x="150" y="42" font-family="system-ui,Segoe UI,Tahoma,sans-serif" font-size="25" font-weight="700" fill="#12303f" text-anchor="middle" direction="rtl">شوف المركب من بيتك</text><text x="150" y="238" font-family="system-ui,Segoe UI,Tahoma,sans-serif" font-size="17" fill="#12303f" text-anchor="middle" direction="rtl">تلسكوبات النورس</text>
<g transform="translate(82 118) scale(.92)"><path d="M0 0L64 -24V36L0 12z" fill="#12303f"/><rect x="62" y="-32" width="58" height="76" rx="6" fill="#236873"/><rect x="118" y="-40" width="18" height="92" rx="5" fill="#12303f"/><circle cx="3" cy="6" r="13" fill="#d5452d"/><path d="M84 44l-26 66M92 44l28 66" stroke="#12303f" stroke-width="8" stroke-linecap="round"/></g>
</svg>
~~~

~~~svg art/chart.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000">
<rect width="1000" height="1000" fill="#dcebe4"/>
<path d="M100 0V1000M0 100H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M200 0V1000M0 200H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M300 0V1000M0 300H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M400 0V1000M0 400H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M500 0V1000M0 500H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M600 0V1000M0 600H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M700 0V1000M0 700H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M800 0V1000M0 800H1000" stroke="#a9c9c4" stroke-width="2"/><path d="M900 0V1000M0 900H1000" stroke="#a9c9c4" stroke-width="2"/>
<path d="M0 0H470Q520 90 430 170T330 330Q400 420 300 500T130 640Q150 780 60 860T0 960z" fill="#f0dfb4" stroke="#b59a5c" stroke-width="5"/>
<path d="M0 0H410Q450 90 370 160T270 320Q330 410 240 480T70 610Q90 760 0 840z" fill="none" stroke="#b59a5c" stroke-width="2.5" stroke-dasharray="3 12" stroke-linecap="round"/>
<text x="610" y="130" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">12</text><text x="720" y="250" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">26</text><text x="560" y="400" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">18</text><text x="860" y="390" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">41</text><text x="470" y="620" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">9</text><text x="700" y="560" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">33</text><text x="880" y="640" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">57</text><text x="330" y="760" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">14</text><text x="560" y="820" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">38</text><text x="780" y="850" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">62</text><text x="220" y="900" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">11</text><text x="900" y="140" font-family="Georgia,serif" font-size="30" fill="#4b7f88" text-anchor="middle">22</text>
<path d="M520 0Q600 140 480 260T430 450Q500 560 380 640T250 780Q260 900 170 1000" fill="none" stroke="#6ba5a8" stroke-width="3"/><path d="M700 0Q760 190 640 330T610 560Q640 690 520 790T440 1000" fill="none" stroke="#6ba5a8" stroke-width="3"/>
<circle cx="318" cy="410" r="330" fill="#ffd35c" opacity=".22"/><circle cx="318" cy="410" r="330" fill="none" stroke="#d5452d" stroke-width="5" stroke-dasharray="22 14"/>
<path d="M318 410L640 340V480z" fill="#ffd35c" opacity=".8"/>
<circle cx="318" cy="410" r="19" fill="#d5452d"/><circle cx="318" cy="410" r="7" fill="#fff"/>
<path d="M318 410L551 643" stroke="#12303f" stroke-width="4"/><path d="M536 612L553 645L520 628z" fill="#12303f"/>
<g transform="translate(790 770)"><circle r="126" fill="#f5efdd" stroke="#12303f" stroke-width="5"/><circle r="104" fill="none" stroke="#12303f" stroke-width="2"/><path d="M0 -104V-122" stroke="#12303f" stroke-width="5" transform="rotate(0)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(10)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(20)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(30)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(40)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(50)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(60)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(70)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(80)"/><path d="M0 -104V-122" stroke="#12303f" stroke-width="5" transform="rotate(90)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(100)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(110)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(120)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(130)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(140)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(150)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(160)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(170)"/><path d="M0 -104V-122" stroke="#12303f" stroke-width="5" transform="rotate(180)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(190)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(200)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(210)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(220)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(230)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(240)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(250)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(260)"/><path d="M0 -104V-122" stroke="#12303f" stroke-width="5" transform="rotate(270)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(280)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(290)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(300)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(310)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(320)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(330)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(340)"/><path d="M0 -104V-116" stroke="#12303f" stroke-width="2" transform="rotate(350)"/>
<path d="M0 -66L12 -12L0 0L-12 -12z" fill="#6ba5a8" transform="rotate(45)"/><path d="M0 -66L12 -12L0 0L-12 -12z" fill="#6ba5a8" transform="rotate(135)"/><path d="M0 -66L12 -12L0 0L-12 -12z" fill="#6ba5a8" transform="rotate(225)"/><path d="M0 -66L12 -12L0 0L-12 -12z" fill="#6ba5a8" transform="rotate(315)"/><g transform="rotate(0)"><path d="M0 -98L17 -17L0 0z" fill="#d5452d"/><path d="M0 -98L-17 -17L0 0z" fill="#f0a08f"/></g><g transform="rotate(90)"><path d="M0 -98L17 -17L0 0z" fill="#12303f"/><path d="M0 -98L-17 -17L0 0z" fill="#4b7f88"/></g><g transform="rotate(180)"><path d="M0 -98L17 -17L0 0z" fill="#12303f"/><path d="M0 -98L-17 -17L0 0z" fill="#4b7f88"/></g><g transform="rotate(270)"><path d="M0 -98L17 -17L0 0z" fill="#12303f"/><path d="M0 -98L-17 -17L0 0z" fill="#4b7f88"/></g></g>
<g transform="translate(700 170) rotate(-12)"><path d="M-46 0q46 22 92 0l-12 24q-34 10 -68 0z" fill="#12303f"/><path d="M0 -4V-64M-6 -10H-40Q-14 -34 -6 -60zM6 -10H34Q22 -40 6 -62z" stroke="#12303f" stroke-width="4" fill="#fff"/></g>
</svg>
~~~

~~~svg art/cover.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
<defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#8fc9cb"/><stop offset=".62" stop-color="#f8e9b8"/></linearGradient><linearGradient id="b"><stop offset="0" stop-color="#fff6cf" stop-opacity=".95"/><stop offset="1" stop-color="#fff6cf" stop-opacity=".12"/></linearGradient><linearGradient id="c" x1="1" x2="0"><stop offset="0" stop-color="#fff6cf" stop-opacity=".9"/><stop offset="1" stop-color="#fff6cf" stop-opacity=".2"/></linearGradient></defs>
<rect width="1600" height="900" fill="url(#s)"/>
<circle cx="820" cy="560" r="96" fill="#fff3c4"/><circle cx="820" cy="560" r="150" fill="#fff3c4" opacity=".35"/>
<path d="M420 150L1600 36V300z" fill="url(#b)"/><path d="M420 150L0 92V214z" fill="url(#c)"/>
<path d="M0 560H1600V900H0z" fill="#4d9d9d"/><path d="M0 640Q400 612 800 644T1600 634V900H0z" fill="#33838a"/><path d="M0 744Q420 712 860 752T1600 734V900H0z" fill="#236873"/><path d="M0 832Q520 800 980 842T1600 826V900H0z" fill="#184f5c"/>
<path d="M700 572h240M740 590h160M770 608h100M690 626h60M880 628h70" stroke="#fff3c4" stroke-width="6" stroke-linecap="round" opacity=".75"/>
<path d="M-20 607.1q21 -7 42 0M64.7 617.8q34.7 -7 69.5 0M251.2 621.7q38.2 -7 76.5 0M369.1 607.6q42.5 -7 85.1 0M539.7 597.2q48.3 -7 96.7 0M727.4 606q37.8 -7 75.5 0M916.7 617.7q39.9 -7 79.9 0M1053.2 608.9q24.9 -7 49.8 0M1165.8 617q36.2 -7 72.5 0M1338.7 609.9q29.7 -7 59.4 0M1473.5 597.9q41.4 -7 82.9 0" fill="none" stroke="#eef6f1" stroke-width="4" stroke-linecap="round" opacity="0.35"/><path d="M-20 719q26.3 -7 52.5 0M168 705.8q56.5 -7 113.1 0M284.7 693.4q51.2 -7 102.4 0M510.1 721.3q32.9 -7 65.9 0M637.3 717.6q41.4 -7 82.8 0M811.3 705.6q49.8 -7 99.7 0M1044 705.1q63.3 -7 126.6 0M1185.2 717.1q52 -7 104 0M1314.9 702.5q60.6 -7 121.3 0M1529.5 720.9q42.7 -7 85.3 0" fill="none" stroke="#eef6f1" stroke-width="4" stroke-linecap="round" opacity="0.4"/><path d="M-20 816.5q33.3 -7 66.5 0M255.1 792.9q57.3 -7 114.7 0M450.2 789.2q73.4 -7 146.7 0M591.2 786q38 -7 76.1 0M876.2 805.1q51.8 -7 103.7 0M1114.2 789.5q69.8 -7 139.6 0M1398.9 791.9q66.6 -7 133.3 0" fill="none" stroke="#eef6f1" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
<path d="M0 604Q120 580 250 606T520 620Q600 634 640 690Q668 724 640 762Q700 800 660 900H0z" fill="#e6d6b4"/>
<path d="M640 690Q668 724 640 762Q700 800 660 900H470Q520 810 500 760T560 640Q610 640 640 690z" fill="#c4ae83"/>
<path d="M60 700l50 90M180 690l-30 120M300 700l40 130M420 720l-30 100" stroke="#c4ae83" stroke-width="7" stroke-linecap="round"/>
<path d="M0 586Q120 560 250 590T520 606Q610 624 646 692Q560 650 430 650T160 636T0 650z" fill="#5f8f57"/><path d="M0 586Q120 560 250 590T520 606Q560 614 590 632Q470 616 330 616T0 610z" fill="#7fad69"/>
<path d="M596 772q30 -26 62 -4M560 838q50 -30 110 0M640 884q40 -18 80 2" stroke="#eef6f1" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M150 616V520H316V622z" fill="#fbf7ec"/><path d="M278 616V520H316V622z" fill="#12303f" opacity=".14"/><path d="M132 524L172 462H294L334 524z" fill="#d5452d"/><path d="M280 462H294L334 524H296z" fill="#12303f" opacity=".16"/><rect x="262" y="440" width="18" height="34" fill="#12303f"/>
<rect x="172" y="548" width="30" height="30" fill="#12303f"/><rect x="262" y="548" width="30" height="30" fill="#ffe08a"/><path d="M220 618v-52h26v52z" fill="#236873"/>
<path d="M20 640v-40M60 636v-40M100 634v-40M10 610h112M10 624h112" stroke="#fbf7ec" stroke-width="6" stroke-linecap="round"/>
<clipPath id="t"><path d="M356 640L384 214H456L484 640z"/></clipPath>
<g clip-path="url(#t)"><rect x="340" y="200" width="160" height="450" fill="#fbf7ec"/>
<path d="M330 330L510 250V308L330 388z" fill="#d5452d"/><path d="M330 452L510 372V430L330 510z" fill="#d5452d"/><path d="M330 574L510 494V552L330 632z" fill="#d5452d"/><path d="M330 696L510 616V674L330 754z" fill="#d5452d"/>
<path d="M438 200H500V650H452z" fill="#12303f" opacity=".16"/></g>
<path d="M405 330v-22a9 9 0 0 1 18 0v22z" fill="#12303f"/><path d="M409 460v-22a9 9 0 0 1 18 0v22z" fill="#12303f"/><path d="M413 575v-22a9 9 0 0 1 18 0v22z" fill="#12303f"/>
<path d="M400 640v-44a20 20 0 0 1 40 0v44z" fill="#12303f"/>
<path d="M368 214h104l-8 -16h-88z" fill="#12303f"/><path d="M364 198V172M390 198V172M420 198V172M450 198V172M476 198V172M360 172H480" stroke="#12303f" stroke-width="5" fill="none"/>
<rect x="386" y="112" width="68" height="74" fill="#ffe08a"/><circle cx="420" cy="150" r="19" fill="#fffbe6"/>
<path d="M386 112V186M408 112V186M432 112V186M454 112V186M386 149H454" stroke="#12303f" stroke-width="4.5" fill="none"/>
<path d="M376 114Q420 40 464 114z" fill="#d5452d"/><path d="M432 60Q456 82 464 114H440z" fill="#12303f" opacity=".18"/><circle cx="420" cy="62" r="8" fill="#12303f"/><path d="M420 60V30" stroke="#12303f" stroke-width="4"/>
<g><path d="M1180 690q80 34 176 0l-18 34q-70 14 -140 0z" fill="#d5452d"/><path d="M1262 684V552" stroke="#12303f" stroke-width="6"/><path d="M1254 672H1186Q1240 620 1254 566z" fill="#fbf7ec"/><path d="M1272 672H1340Q1310 600 1272 560z" fill="#fbf7ec"/><path d="M1272 672H1340Q1334 654 1326 638L1272 650z" fill="#12303f" opacity=".12"/></g>
<path d="M610 330q15 -21 33 -3q18 -18 33 3" fill="none" stroke="#12303f" stroke-width="5.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M700 270q10 -14 22 -2q12 -12 22 2" fill="none" stroke="#12303f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M560 240q9 -12.6 19.8 -1.8q10.8 -10.8 19.8 1.8" fill="none" stroke="#12303f" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M1010 430q9 -12.6 19.8 -1.8q10.8 -10.8 19.8 1.8" fill="none" stroke="#12303f" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
~~~

~~~svg art/lens.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
<rect width="1200" height="800" fill="#1c4a58"/><path d="M0 660H1200V800H0z" fill="#143947"/>
<path d="M0 0V660" stroke="#143947" stroke-width="8"/><path d="M150 0V660" stroke="#143947" stroke-width="8"/><path d="M300 0V660" stroke="#143947" stroke-width="8"/><path d="M450 0V660" stroke="#143947" stroke-width="8"/><path d="M600 0V660" stroke="#143947" stroke-width="8"/><path d="M750 0V660" stroke="#143947" stroke-width="8"/><path d="M900 0V660" stroke="#143947" stroke-width="8"/><path d="M1050 0V660" stroke="#143947" stroke-width="8"/><path d="M1200 0V660" stroke="#143947" stroke-width="8"/>
<path d="M600 390L1200 120V660z" fill="#ffe08a" opacity=".22"/><path d="M600 390L0 120V660z" fill="#ffe08a" opacity=".22"/>
<path d="M430 740h340l-30 -70H460z" fill="#8a5a1c"/><path d="M480 670h240v-26H480z" fill="#b57d2c"/>
<rect x="308" y="98" width="584" height="584" rx="292" fill="#8a5a1c"/><circle cx="600" cy="390" r="280" fill="#d9a441"/><circle cx="600" cy="390" r="264" fill="#0f2f3b"/>
<circle cx="600" cy="390" r="258" fill="#d9f1ec"/><path d="M342 390A258 258 0 0 1 471 166.6" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="258" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="236" fill="#a9dcd8"/><path d="M364 390A236 236 0 0 1 482 185.6" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="236" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="212" fill="#d9f1ec"/><path d="M388 390A212 212 0 0 1 494 206.4" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="212" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="186" fill="#a9dcd8"/><path d="M414 390A186 186 0 0 1 507 228.9" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="186" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="158" fill="#d9f1ec"/><path d="M442 390A158 158 0 0 1 521 253.2" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="158" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="128" fill="#a9dcd8"/><path d="M472 390A128 128 0 0 1 536 279.2" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="128" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="96" fill="#d9f1ec"/><path d="M504 390A96 96 0 0 1 552 306.9" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="96" fill="none" stroke="#3d7f86" stroke-width="3"/><circle cx="600" cy="390" r="62" fill="#a9dcd8"/><path d="M538 390A62 62 0 0 1 569 336.3" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/><circle cx="600" cy="390" r="62" fill="none" stroke="#3d7f86" stroke-width="3"/>
<circle cx="600" cy="390" r="58" fill="#fff3c4"/><circle cx="600" cy="390" r="34" fill="#ffd35c"/><circle cx="600" cy="390" r="15" fill="#fff"/>
<path d="M600 118V332M600 448V662" stroke="#b57d2c" stroke-width="9" transform="rotate(22.5 600 390)"/><path d="M600 118V332M600 448V662" stroke="#b57d2c" stroke-width="9" transform="rotate(67.5 600 390)"/><path d="M600 118V332M600 448V662" stroke="#b57d2c" stroke-width="9" transform="rotate(112.5 600 390)"/><path d="M600 118V332M600 448V662" stroke="#b57d2c" stroke-width="9" transform="rotate(157.5 600 390)"/>
<circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(11 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(33.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(56 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(78.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(101 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(123.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(146 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(168.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(191 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(213.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(236 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(258.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(281 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(303.5 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(326 600 390)"/><circle cx="600" cy="118" r="7" fill="#5e3b0e" transform="rotate(348.5 600 390)"/>
<g transform="translate(150 470)"><circle cx="50" cy="0" r="34" fill="#c98f63"/><path d="M12 -10Q50 -58 88 -10z" fill="#12303f"/><path d="M4 -8h70" stroke="#12303f" stroke-width="9" stroke-linecap="round"/><path d="M26 14q24 34 50 0v26q-26 14 -50 0z" fill="#f0ece0"/><path d="M-10 190Q-14 54 50 46T112 190z" fill="#d5452d"/><path d="M92 84L190 24" stroke="#d5452d" stroke-width="32" stroke-linecap="round"/><circle cx="200" cy="18" r="17" fill="#c98f63"/><path d="M206 -14l34 -22 18 30 -36 20z" fill="#f6efdc"/></g>
</svg>
~~~

~~~svg art/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" rx="8" fill="#d5452d"/><path d="M6 20q6 -9 12 0t12 0t12 0M6 30q6 -9 12 0t12 0t12 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
</svg>
~~~

~~~svg art/player.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
<rect width="1280" height="720" fill="#0f2f3b"/><path d="M640 330L1280 60V600z" fill="#ffe08a" opacity=".25"/><path d="M640 330L0 60V600z" fill="#ffe08a" opacity=".25"/><circle cx="640" cy="330" r="260" fill="#3f9299" stroke="#0f2f3b" stroke-width="6"/><circle cx="640" cy="330" r="216" fill="#2f7a82" stroke="#0f2f3b" stroke-width="6"/><circle cx="640" cy="330" r="172" fill="#3f9299" stroke="#0f2f3b" stroke-width="6"/><circle cx="640" cy="330" r="128" fill="#2f7a82" stroke="#0f2f3b" stroke-width="6"/><circle cx="640" cy="330" r="84" fill="#3f9299" stroke="#0f2f3b" stroke-width="6"/><circle cx="640" cy="330" r="62" fill="#d5452d"/><path d="M620 294L676 330L620 366z" fill="#fff"/><path d="M60 660H1220" stroke="#5d8e96" stroke-width="10" stroke-linecap="round"/><path d="M60 660H300" stroke="#ffd35c" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="660" r="15" fill="#ffd35c"/>
</svg>
~~~

~~~svg art/stairs.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
<rect width="1200" height="900" fill="#cdbb91"/><path d="M1460 450A860 860 0 0 1 1422.4 701.4L945.4 555.6A361.2 361.2 0 0 0 961.2 450z" fill="rgb(214,199,167)"/><path d="M1460 450L961.2 450" stroke="#12303f" stroke-opacity=".5" stroke-width="11"/><path d="M1415.9 668.6A844.7 844.7 0 0 1 1316.3 897.6L900.9 638A354.8 354.8 0 0 0 942.7 541.8z" fill="rgb(226,212,179)"/><path d="M1415.9 668.6L942.7 541.8" stroke="#12303f" stroke-opacity=".5" stroke-width="10.8"/><path d="M1318.3 864.7A829.4 829.4 0 0 1 1165.7 1056.6L837.6 704.8A348.4 348.4 0 0 0 901.7 624.2z" fill="rgb(207,195,166)"/><path d="M1318.3 864.7L901.7 624.2" stroke="#12303f" stroke-opacity=".5" stroke-width="10.7"/><path d="M1175.7 1025.7A814.2 814.2 0 0 1 982.2 1168.9L760.5 751.9A342 342 0 0 0 841.8 691.8z" fill="rgb(219,208,176)"/><path d="M1175.7 1025.7L841.8 691.8" stroke="#12303f" stroke-opacity=".5" stroke-width="10.5"/><path d="M999.5 1141.9A799 799 0 0 1 779.7 1228.5L675.5 777A335.6 335.6 0 0 0 767.8 740.6z" fill="rgb(200,192,163)"/><path d="M999.5 1141.9L767.8 740.6" stroke="#12303f" stroke-opacity=".5" stroke-width="10.4"/><path d="M802.9 1207.1A783.8 783.8 0 0 1 572.6 1233.3L588.5 779A329.2 329.2 0 0 0 685.2 768z" fill="rgb(211,203,174)"/><path d="M802.9 1207.1L685.2 768" stroke="#12303f" stroke-opacity=".5" stroke-width="10.3"/><path d="M600 1218.7A768.7 768.7 0 0 1 375.3 1185.1L505.6 758.8A322.9 322.9 0 0 0 600 772.9z" fill="rgb(193,187,161)"/><path d="M600 1218.7L600 772.9" stroke="#12303f" stroke-opacity=".5" stroke-width="10.1"/><path d="M404.9 1178A753.6 753.6 0 0 1 200.6 1089.1L432.3 718.4A316.5 316.5 0 0 0 518.1 755.7z" fill="rgb(204,199,172)"/><path d="M404.9 1178L518.1 755.7" stroke="#12303f" stroke-opacity=".5" stroke-width="9.9"/><path d="M230.7 1089.7A738.6 738.6 0 0 1 59.8 953.7L373.1 661.6A310.2 310.2 0 0 0 444.9 718.7z" fill="rgb(186,183,158)"/><path d="M230.7 1089.7L444.9 718.7" stroke="#12303f" stroke-opacity=".5" stroke-width="9.8"/><path d="M88.3 961.7A723.6 723.6 0 0 1 -38.9 789.7L331.7 592.7A303.9 303.9 0 0 0 385.1 664.9z" fill="rgb(197,195,169)"/><path d="M88.3 961.7L385.1 664.9" stroke="#12303f" stroke-opacity=".5" stroke-width="9.6"/><path d="M-13.7 804.3A708.7 708.7 0 0 1 -90.5 609.4L310 517A297.6 297.6 0 0 0 342.2 598.8z" fill="rgb(179,179,156)"/><path d="M-13.7 804.3L342.2 598.8" stroke="#12303f" stroke-opacity=".5" stroke-width="9.5"/><path d="M-70.1 629.6A693.8 693.8 0 0 1 -93.4 425.8L308.8 439.8A291.4 291.4 0 0 0 318.5 525.4z" fill="rgb(189,191,167)"/><path d="M-70.1 629.6L318.5 525.4" stroke="#12303f" stroke-opacity=".5" stroke-width="9.3"/><path d="M-78.9 450A678.9 678.9 0 0 1 -49.3 251.5L327.3 366.6A285.2 285.2 0 0 0 314.8 450z" fill="rgb(173,176,154)"/><path d="M-78.9 450L314.8 450" stroke="#12303f" stroke-opacity=".5" stroke-width="9.2"/><path d="M-41.5 278.1A664.1 664.1 0 0 1 36.8 98.1L363.5 302.2A278.9 278.9 0 0 0 330.6 377.8z" fill="rgb(182,187,164)"/><path d="M-41.5 278.1L330.6 377.8" stroke="#12303f" stroke-opacity=".5" stroke-width="9.1"/><path d="M37.6 125.3A649.4 649.4 0 0 1 157.1 -24.9L414 250.5A272.7 272.7 0 0 0 363.8 313.6z" fill="rgb(166,172,152)"/><path d="M37.6 125.3L363.8 313.6" stroke="#12303f" stroke-opacity=".5" stroke-width="8.9"/><path d="M151.2 1.2A634.7 634.7 0 0 1 302 -110.4L474.9 214.6A266.6 266.6 0 0 0 411.5 261.5z" fill="rgb(174,182,162)"/><path d="M151.2 1.2L411.5 261.5" stroke="#12303f" stroke-opacity=".5" stroke-width="8.8"/><path d="M290 -86.9A620 620 0 0 1 460.5 -154.1L541.4 196.3A260.4 260.4 0 0 0 469.8 224.5z" fill="rgb(159,167,150)"/><path d="M290 -86.9L469.8 224.5" stroke="#12303f" stroke-opacity=".5" stroke-width="8.6"/><path d="M443.3 -134.8A605.4 605.4 0 0 1 621.1 -155L608.9 195.9A254.3 254.3 0 0 0 534.2 204.4z" fill="rgb(167,178,159)"/><path d="M443.3 -134.8L534.2 204.4" stroke="#12303f" stroke-opacity=".5" stroke-width="8.4"/><path d="M600 -140.8A590.8 590.8 0 0 1 772.7 -115L672.6 212.7A248.1 248.1 0 0 0 600 201.9z" fill="rgb(152,164,147)"/><path d="M600 -140.8L600 201.9" stroke="#12303f" stroke-opacity=".5" stroke-width="8.3"/><path d="M749.2 -106.7A576.3 576.3 0 0 1 905.4 -38.7L728.3 244.7A242.1 242.1 0 0 0 662.6 216.2z" fill="rgb(160,174,157)"/><path d="M749.2 -106.7L662.6 216.2" stroke="#12303f" stroke-opacity=".5" stroke-width="8.2"/><path d="M880.9 -36.6A561.9 561.9 0 0 1 1010.9 66.8L772.6 289.1A236 236 0 0 0 718 245.6z" fill="rgb(145,160,145)"/><path d="M880.9 -36.6L718 245.6" stroke="#12303f" stroke-opacity=".5" stroke-width="8"/><path d="M987.1 62.9A547.5 547.5 0 0 1 1083.4 193L803 342.1A229.9 229.9 0 0 0 762.6 287.4z" fill="rgb(152,170,155)"/><path d="M987.1 62.9L762.6 287.4" stroke="#12303f" stroke-opacity=".5" stroke-width="7.9"/><path d="M1061.7 183.4A533.1 533.1 0 0 1 1119.5 330.1L818.2 399.6A223.9 223.9 0 0 0 793.9 338z" fill="rgb(138,156,142)"/><path d="M1061.7 183.4L793.9 338" stroke="#12303f" stroke-opacity=".5" stroke-width="7.7"/><path d="M1101.1 315.7A518.8 518.8 0 0 1 1118.5 468.1L817.8 457.6A217.9 217.9 0 0 0 810.5 393.6z" fill="rgb(145,166,152)"/><path d="M1101.1 315.7L810.5 393.6" stroke="#12303f" stroke-opacity=".5" stroke-width="7.6"/><path d="M1104.6 450A504.6 504.6 0 0 1 1082.5 597.5L802.7 512A211.9 211.9 0 0 0 811.9 450z" fill="rgb(131,153,140)"/><path d="M1104.6 450L811.9 450" stroke="#12303f" stroke-opacity=".5" stroke-width="7.4"/><path d="M1073.7 576.9A490.4 490.4 0 0 1 1015.9 709.9L774.7 559.2A206 206 0 0 0 799 503.3z" fill="rgb(137,161,150)"/><path d="M1073.7 576.9L799 503.3" stroke="#12303f" stroke-opacity=".5" stroke-width="7.2"/><path d="M1012.5 688.2A476.3 476.3 0 0 1 924.8 798.4L736.4 596.3A200.1 200.1 0 0 0 773.2 550z" fill="rgb(125,148,139)"/><path d="M1012.5 688.2L773.2 550" stroke="#12303f" stroke-opacity=".5" stroke-width="7.1"/><path d="M926.9 776.9A462.3 462.3 0 0 1 817 858.2L691.1 621.4A194.1 194.1 0 0 0 737.3 587.3z" fill="rgb(130,157,147)"/><path d="M926.9 776.9L737.3 587.3" stroke="#12303f" stroke-opacity=".5" stroke-width="7"/><path d="M824.1 838.2A448.3 448.3 0 0 1 700.8 886.8L642.4 633.4A188.3 188.3 0 0 0 694.1 613.1z" fill="rgb(117,144,136)"/><path d="M824.1 838.2L694.1 613.1" stroke="#12303f" stroke-opacity=".5" stroke-width="6.8"/><path d="M712.4 869.6A434.4 434.4 0 0 1 584.8 884.1L593.6 632.3A182.4 182.4 0 0 0 647.2 626.2z" fill="rgb(122,153,145)"/><path d="M712.4 869.6L647.2 626.2" stroke="#12303f" stroke-opacity=".5" stroke-width="6.6"/><path d="M600 870.5A420.5 420.5 0 0 1 477.1 852.1L548.4 618.9A176.6 176.6 0 0 0 600 626.6z" fill="rgb(111,140,134)"/><path d="M600 870.5L600 626.6" stroke="#12303f" stroke-opacity=".5" stroke-width="6.5"/><path d="M494.7 842.9A406.7 406.7 0 0 1 384.5 794.9L509.5 594.9A170.8 170.8 0 0 0 555.8 615z" fill="rgb(115,149,143)"/><path d="M494.7 842.9L555.8 615" stroke="#12303f" stroke-opacity=".5" stroke-width="6.3"/><path d="M403.5 790.4A393 393 0 0 1 312.6 718L479.3 562.6A165.1 165.1 0 0 0 517.5 592.9z" fill="rgb(103,137,131)"/><path d="M403.5 790.4L517.5 592.9" stroke="#12303f" stroke-opacity=".5" stroke-width="6.2"/><path d="M331.7 718.3A379.4 379.4 0 0 1 265 628.1L459.3 524.8A159.3 159.3 0 0 0 487.3 562.7z" fill="rgb(108,145,140)"/><path d="M331.7 718.3L487.3 562.7" stroke="#12303f" stroke-opacity=".5" stroke-width="6"/><path d="M283.2 632.9A365.8 365.8 0 0 1 243.6 532.3L450.3 484.6A153.6 153.6 0 0 0 466.9 526.8z" fill="rgb(97,132,129)"/><path d="M283.2 632.9L466.9 526.8" stroke="#12303f" stroke-opacity=".5" stroke-width="5.9"/><path d="M259.7 541.2A352.3 352.3 0 0 1 247.9 437.7L452.1 444.8A148 148 0 0 0 457.1 488.3z" fill="rgb(100,140,138)"/><path d="M259.7 541.2L457.1 488.3" stroke="#12303f" stroke-opacity=".5" stroke-width="5.8"/><path d="M261.1 450A338.9 338.9 0 0 1 275.9 350.9L463.9 408.4A142.3 142.3 0 0 0 457.7 450z" fill="rgb(90,128,127)"/><path d="M261.1 450L457.7 450" stroke="#12303f" stroke-opacity=".5" stroke-width="5.6"/><path d="M285.5 365.7A325.6 325.6 0 0 1 323.9 277.5L484 377.5A136.7 136.7 0 0 0 467.9 414.6z" fill="rgb(93,136,135)"/><path d="M285.5 365.7L467.9 414.6" stroke="#12303f" stroke-opacity=".5" stroke-width="5.4"/><path d="M329.5 293.8A312.3 312.3 0 0 1 387 221.6L510.5 354.1A131.2 131.2 0 0 0 486.4 384.4z" fill="rgb(83,125,125)"/><path d="M329.5 293.8L486.4 384.4" stroke="#12303f" stroke-opacity=".5" stroke-width="5.3"/><path d="M388.4 238.4A299.2 299.2 0 0 1 459.5 185.8L541 339A125.7 125.7 0 0 0 511.1 361.1z" fill="rgb(85,132,133)"/><path d="M388.4 238.4L511.1 361.1" stroke="#12303f" stroke-opacity=".5" stroke-width="5.2"/><path d="M456.9 202.2A286.2 286.2 0 0 1 535.6 171.2L573 332.9A120.2 120.2 0 0 0 539.9 345.9z" fill="rgb(76,121,123)"/><path d="M456.9 202.2L539.9 345.9" stroke="#12303f" stroke-opacity=".5" stroke-width="5"/><path d="M529.3 186.1A273.2 273.2 0 0 1 609.5 177L604 335.3A114.7 114.7 0 0 0 570.3 339.2z" fill="rgb(78,128,130)"/><path d="M529.3 186.1L570.3 339.2" stroke="#12303f" stroke-opacity=".5" stroke-width="4.8"/><path d="M600 189.7A260.3 260.3 0 0 1 676.1 201L632 345.4A109.3 109.3 0 0 0 600 340.7z" fill="rgb(69,117,120)"/><path d="M600 189.7L600 340.7" stroke="#12303f" stroke-opacity=".5" stroke-width="4.7"/><path d="M664.1 210.8A247.6 247.6 0 0 1 731.2 240L655.1 361.8A104 104 0 0 0 626.9 349.6z" fill="rgb(71,124,128)"/><path d="M664.1 210.8L626.9 349.6" stroke="#12303f" stroke-opacity=".5" stroke-width="4.5"/><path d="M717.5 246.5A235 235 0 0 1 771.8 289.8L672.2 382.7A98.7 98.7 0 0 0 649.3 364.5z" fill="rgb(62,113,118)"/><path d="M717.5 246.5L649.3 364.5" stroke="#12303f" stroke-opacity=".5" stroke-width="4.4"/><path d="M757.3 292.7A222.5 222.5 0 0 1 796.4 345.6L682.5 406.1A93.4 93.4 0 0 0 666.1 383.9z" fill="rgb(63,119,126)"/><path d="M757.3 292.7L666.1 383.9" stroke="#12303f" stroke-opacity=".5" stroke-width="4.3"/><path d="M781.9 345A210.1 210.1 0 0 1 804.7 402.7L686 430.2A88.2 88.2 0 0 0 676.4 405.9z" fill="rgb(55,109,115)"/><path d="M781.9 345L676.4 405.9" stroke="#12303f" stroke-opacity=".5" stroke-width="4.1"/><path d="M791.1 398.8A197.8 197.8 0 0 1 797.7 456.9L683 452.9A83.1 83.1 0 0 0 680.2 428.5z" fill="rgb(56,115,123)"/><path d="M791.1 398.8L680.2 428.5" stroke="#12303f" stroke-opacity=".5" stroke-width="4"/><path d="M785.7 450A185.7 185.7 0 0 1 777.6 504.3L674.6 472.8A78 78 0 0 0 678 450z" fill="rgb(48,105,113)"/><path d="M785.7 450L678 450" stroke="#12303f" stroke-opacity=".5" stroke-width="3.8"/><path d="M767.8 495A173.7 173.7 0 0 1 747.3 542.1L661.9 488.7A73 73 0 0 0 670.5 468.9z" fill="rgb(52,113,122)"/><path d="M767.8 495L670.5 468.9" stroke="#12303f" stroke-opacity=".5" stroke-width="3.7"/><path d="M740.2 531A161.9 161.9 0 0 1 710.4 568.4L646.4 499.7A68 68 0 0 0 658.9 484z" fill="rgb(48,105,113)"/><path d="M740.2 531L658.9 484" stroke="#12303f" stroke-opacity=".5" stroke-width="3.5"/><path d="M706.3 556.3A150.3 150.3 0 0 1 670.6 582.7L629.6 505.7A63.1 63.1 0 0 0 644.6 494.6z" fill="rgb(52,113,122)"/><path d="M706.3 556.3L644.6 494.6" stroke="#12303f" stroke-opacity=".5" stroke-width="3.4"/><path d="M669.4 570.2A138.8 138.8 0 0 1 631.2 585.3L613.1 506.8A58.3 58.3 0 0 0 629.2 500.5z" fill="rgb(48,105,113)"/><path d="M669.4 570.2L629.2 500.5" stroke="#12303f" stroke-opacity=".5" stroke-width="3.2"/><path d="M633 573.3A127.6 127.6 0 0 1 595.5 577.5L598.1 503.6A53.6 53.6 0 0 0 613.9 501.8z" fill="rgb(52,113,122)"/><path d="M633 573.3L613.9 501.8" stroke="#12303f" stroke-opacity=".5" stroke-width="3.1"/><path d="M600 566.6A116.6 116.6 0 0 1 565.9 561.5L585.7 496.8A49 49 0 0 0 600 499z" fill="rgb(48,105,113)"/><path d="M600 566.6L600 499" stroke="#12303f" stroke-opacity=".5" stroke-width="2.9"/><path d="M572.6 552.3A105.9 105.9 0 0 1 543.9 539.8L576.4 487.7A44.5 44.5 0 0 0 588.5 493z" fill="rgb(52,113,122)"/><path d="M572.6 552.3L588.5 493" stroke="#12303f" stroke-opacity=".5" stroke-width="2.8"/><path d="M552.2 532.7A95.5 95.5 0 0 1 530.1 515.2L570.7 477.4A40.1 40.1 0 0 0 579.9 484.7z" fill="rgb(48,105,113)"/><path d="M552.2 532.7L579.9 484.7" stroke="#12303f" stroke-opacity=".5" stroke-width="2.6"/><path d="M539.5 510.5A85.5 85.5 0 0 1 524.5 490.1L568.3 466.9A35.9 35.9 0 0 0 574.6 475.4z" fill="rgb(52,113,122)"/><path d="M539.5 510.5L574.6 475.4" stroke="#12303f" stroke-opacity=".5" stroke-width="2.5"/><path d="M534.2 488A76 76 0 0 1 525.9 467.1L568.9 457.2A31.9 31.9 0 0 0 572.4 466z" fill="rgb(48,105,113)"/><path d="M534.2 488L572.4 466" stroke="#12303f" stroke-opacity=".5" stroke-width="2.3"/><path d="M535.1 467.4A67.2 67.2 0 0 1 532.8 447.7L571.8 449A28.2 28.2 0 0 0 572.7 457.3z" fill="rgb(52,113,122)"/><path d="M535.1 467.4L572.7 457.3" stroke="#12303f" stroke-opacity=".5" stroke-width="2.2"/><path d="M961.2 450L957.7 481.3L951.5 512L942.7 541.8L931.4 570.6L917.7 598.1L901.7 624.2L883.6 648.6L863.6 671.2L841.8 691.8L818.4 710.3L793.7 726.6L767.8 740.6L740.9 752.2L713.3 761.3L685.2 768L656.8 772.1L628.3 773.7L600 772.9L572 769.5L544.7 763.8L518.1 755.7L492.5 745.5L468 733.1L444.9 718.7L423.3 702.4L403.3 684.4L385.1 664.9L368.8 644L354.5 621.9L342.2 598.8L332.1 574.9L324.2 550.4L318.5 525.4L315.1 500.2L313.9 475L314.8 450L318 425.3L323.3 401.2L330.6 377.8L339.8 355.3L350.9 333.9L363.8 313.6L378.3 294.7L394.2 277.3L411.5 261.5L430 247.4L449.5 235L469.8 224.5L490.8 215.9L512.3 209.2L534.2 204.4L556.2 201.6L578.2 200.8L600 201.9L621.5 204.8L642.4 209.6L662.6 216.2L682.1 224.4L700.6 234.3L718 245.6L734.2 258.3L749.1 272.3L762.6 287.4L774.6 303.5L785.1 320.4L793.9 338L801.1 356.2L806.6 374.8L810.5 393.6L812.6 412.5L813.1 431.4L811.9 450L809.1 468.3L804.8 486.1L799 503.3L791.7 519.8L783.1 535.4L773.2 550L762.3 563.6L750.2 576.1L737.3 587.3L723.5 597.2L709.1 605.8L694.1 613.1L678.7 618.9L663.1 623.3L647.2 626.2L631.3 627.7L615.6 627.9L600 626.6L584.8 624L570 620.1L555.8 615L542.2 608.7L529.4 601.3L517.5 592.9L506.4 583.6L496.4 573.5L487.3 562.7L479.4 551.2L472.6 539.2L466.9 526.8L462.5 514.1L459.2 501.3L457.1 488.3L456.1 475.4L456.3 462.6L457.7 450L460.1 437.8L463.5 425.9L467.9 414.6L473.2 403.9L479.4 393.8L486.4 384.4L494 375.8L502.3 368L511.1 361.1L520.4 355.1L530 350.1L539.9 345.9L550 342.7L560.1 340.5L570.3 339.2L580.4 338.8L590.3 339.3L600 340.7L609.4 342.9L618.4 345.8L626.9 349.6L635 353.9L642.5 359L649.3 364.5L655.6 370.6L661.2 377.1L666.1 383.9L670.2 391.1L673.7 398.4L676.4 405.9L678.4 413.4L679.7 421L680.2 428.5L680.1 435.9L679.4 443.1L678 450L676 456.7L673.5 463L670.5 468.9L667 474.4L663.1 479.4L658.9 484L654.4 488.1L649.6 491.6L644.6 494.6L639.5 497.1L634.4 499.1L629.2 500.5L624 501.4L618.9 501.8L613.9 501.8L609 501.3L604.4 500.3L600 499L595.9 497.3L592 495.3L588.5 493L585.3 490.4L582.4 487.7L579.9 484.7L577.8 481.7L576 478.6L574.6 475.4L573.5 472.2L572.8 469.1L572.4 466L572.2 463L572.4 460.1L572.7 457.3L573.3 454.7L574 452.3L574.8 450" fill="none" stroke="#d5452d" stroke-width="15" stroke-linejoin="round"/><circle cx="600" cy="450" r="30" fill="#ffe08a"/><circle cx="600" cy="450" r="17" fill="#fffbe6"/>
</svg>
~~~`,
          start: R`**١. فولدر المعمل. مرة واحدة للوحدة كلها.** الست مشاريع اللي هنا بيستخدموا نفس المكتبات، فبتنزّلها مرة في فولدر فوقهم كلهم:

~~~bash
mkdir perf-lab
cd perf-lab
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 lighthouse@13.9.1 @axe-core/playwright@4.14.1 @fontsource/cairo@6.0.0
~~~

Node لما ميلاقيش [[node_modules]] جنب الملف بيطلع فولدر لفوق ويدوّر، فكل مشروع جوه [[perf-lab]] هيلاقيهم. والمتصفح هو Chrome اللي عندك، مفيش تنزيل متصفح تاني.

**٢. نزّل الملفات الجاهزة وفكّها جوه [[perf-lab]].** افتح «ملفات جاهزة» اللي فوق ونزّل [[article-cls.zip]]. لازم يبقى عندك [[perf-lab/article-cls/tools]]، مش [[perf-lab/article-cls/article-cls/tools]].

~~~bash
cd article-cls
node tools/photos.mjs
code .
~~~

[[photos.mjs]] بيطبع كل ملف عمله وحجمه: ٤ صور في [[images]] وخطين في [[fonts]].

**٣. شوف المشكلة بعينك.** **شوف الصفحة من السيرفر، مش بدبل كليك:** [[node tools/serve.mjs]]، وسيبه شغال، وافتح [[http://localhost:8817/before.html]]. من [[file:///]] المتصفح بيرفض الـ preload بتاع الخط ومفيش شبكة تتقاس. ولما تخلّص المشروع اقفله بـ [[Ctrl+C]]: لو فضل شغال، أدوات المشروع اللي بعده هتقيس الصفحة دي. افتح DevTools › Network، واختار Slow 4G، وعلّم على Disable cache، واعمل reload، وحاول تقرا أول فقرة.

**٤. اعرف مين اللي بيزق.** في ترمنال تاني من نفس الفولدر:

~~~bash
node tools/measure.mjs
~~~

هيقولك كل نطّة إمتى حصلت وقد إيه ومين اتحرك. اكتب الرقم عندك.

**٥. اعمل نسختك.**

~~~powershell
cp before.html index.html
ni css/space.css
~~~

~~~bash
cp before.html index.html
touch css/space.css
~~~

ضيف [[space.css]] بعد [[page.css]]، وصلّح بالترتيب ده، وشغّل [[measure.mjs]] بعد كل واحدة: الصور ([[width]] و [[height]])، بعدها الإعلان ([[min-height]])، بعدها الفيديو ([[aspect-ratio]])، وفي الآخر الخط. كل مرة سطر هيختفي من القايمة.

**٦. الخط محتاج رقم، متخمّنهوش.** شغّل [[node tools/fit.mjs]] وخد الأرقام اللي بيطبعها لـ [[size-adjust]]. وبعدها افتح الحل.`,
          done: R`[[measure.mjs]] بيقول CLS أقل من 0.01 لـ [[index.html]]، والـ Lighthouse بيقول 0 أو قريب منه. وعلى Slow 4G بتقرا أول فقرة من غير ما تتحرك، حتى والإعلان بيوصل.`,
          sol: R`~~~css css/space.css
/* the room for everything that arrives late, booked before it arrives */

/* 1. the font: until Cairo arrives, the words stand in a system font scaled to the same line width.
   Every weight has its own number (node tools/fit.mjs), and where there is no Segoe UI the browser moves on to Tahoma */
@font-face { font-family: "Cairo wait 1"; src: local("Segoe UI"); font-weight: 400; size-adjust: 98.9%; }
@font-face { font-family: "Cairo wait 1"; src: local("Segoe UI Bold"); font-weight: 700; size-adjust: 106.4%; }
@font-face { font-family: "Cairo wait 2"; src: local("Tahoma"); font-weight: 400; size-adjust: 95.2%; }
@font-face { font-family: "Cairo wait 2"; src: local("Tahoma Bold"); font-weight: 700; size-adjust: 91.2%; }
body { font-family: "Cairo", "Cairo wait 1", "Cairo wait 2", sans-serif; }

/* 2. the ad: the seller always sends 300 × 250 */
.ad { min-height: 250px; display: grid; place-items: center; background: #e6e3d3; }
.ad:empty::before { content: "إعلان"; color: #4a5a55; font-size: 0.95rem; }

/* 3. the video: a 16:9 box, and the player fills it when it comes */
.video { aspect-ratio: 16 / 9; background: #0f2f3b; }
.video iframe { height: 100%; }

/* the pictures need nothing here: width and height in the HTML, and height: auto in page.css */
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الفنار: لمبة بتتشاف من ٣٥ كيلو | مجلة موج</title>
  <link rel="icon" href="art/logo.svg">
  <link rel="preload" href="fonts/cairo-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/space.css">
  <script src="js/late.js" defer></script>
</head>
<body>
  <header class="mast">
    <a class="mast__logo" href="#top"><img src="art/logo.svg" alt="" width="36" height="36"> موج</a>
    <p>مجلة البحر وناسه، كل شهر</p>
    <nav aria-label="أقسام المجلة"><a href="#lens">العدسة</a><a href="#climb">السلم</a><a href="#chart">الخريطة</a></nav>
  </header>

  <main id="top">
    <article>
      <div class="cover">
        <img class="cover__photo" src="images/cover-1600.webp" width="1600" height="900" fetchpriority="high" alt="فنار أبيض بشريط أحمر على صخرة، ونوره طالع على البحر وقت الغروب">
        <div class="cover__text">
          <h1>لمبة بتتشاف من ٣٥ كيلو</h1>
          <p>جوه الفنار مفيش نور خارق. فيه عدسة عمرها ٢٠٠ سنة، وارتفاع محسوب بالمتر.</p>
          <p class="cover__by">كتابة: هالة منير · ٦ دقايق قراية</p>
        </div>
      </div>

      <aside class="ad" aria-label="إعلان"></aside>

      <div class="text">
        <p class="text__first">من على المركب بالليل، الفنار نقطة بتنوّر وتطفي. من تحته هو عمارة ٢٠ دور، فيها أوضة إزاز، وجوه الأوضة لمبة ممكن تشيلها بإيد واحدة. المسافة بين الاتنين هي الحكاية كلها.</p>
        <p>فنار الراس (متخيل) واقف على صخرة، ونوره على ارتفاع ٦٠ متر من سطح المية. الرقم ده مش عشان المنظر. الأرض مدوّرة، وكل ما النور يعلى، البحّار اللي ورا الأفق يشوفه بدري.</p>

        <h2 id="lens">عدسة متقطّعة حلقات</h2>
        <figure class="wide">
          <img src="images/lens-1200.webp" width="1200" height="800" loading="lazy" alt="عدسة الفنار: حلقات إزاز جوه بعض في إطار نحاس، وعامل بينضّفها">
          <figcaption>كل حلقة منشور إزاز، بتلم الشعاع اللي كان هيضيع وتبعته قدام.</figcaption>
        </figure>
        <p>لمبة من غير عدسة بترمي نورها في كل ناحية: على السقف، والأرض، والسما. في عشرينات القرن الـ ١٩، المهندس أوجستان فرينل قطّع العدسة الكبيرة لحلقات رفيعة. نفس الشغل، بإزاز أقل بكتير، وفي حجم يدخل برج.</p>

        <h2 id="climb">٢٨٨ سلمة قبل كل غروب</h2>
        <figure>
          <img src="images/stairs-900.webp" width="900" height="675" loading="lazy" alt="سلم الفنار الحلزوني متصوّر من تحت لفوق، ودرابزينه أحمر">
          <figcaption>السلم من تحت. النقطة الصفرا اللي في الآخر هي أوضة النور.</figcaption>
        </figure>
        <p>قبل الكهربا، الحارس كان بيطلع بالزيت كل ليلة، ويلف مفتاح ساعة كبيرة بتدوّر العدسة. لو نام، الفنار يسكت. دلوقتي الموتور بيلفها، والحارس بيطلع عشان ينضّف الملح من على الإزاز.</p>

        <div class="video"></div>

        <h2 id="chart">كل فنار ليه توقيع</h2>
        <figure>
          <img src="images/chart-800.webp" width="800" height="800" loading="lazy" alt="خريطة بحرية عليها الفنار ودايرة منقطة بمدى نوره وبوصلة">
          <figcaption>الدايرة المنقطة: أبعد مكان النور بيوصله.</figcaption>
        </figure>
        <p>البحّار بيعد: ومضتين، وسكوت، وومضتين كل عشر ثواني. يبص في الخريطة يلاقي نفس الكلام مكتوب جنب نقطة واحدة بس. كده عرف هو فين من غير ولا شاشة.</p>
        <p class="sum"><b>الحسبة:</b> مدى الشوف بالكيلو ≈ ٣٫٥٧ × جذر الارتفاع بالمتر. من ٦٠ متر = ٢٧٫٧، وعين البحّار على ٥ متر = ٨. المجموع حوالي ٣٥ كيلو.</p>
      </div>
    </article>

    <section class="next" aria-labelledby="next">
      <h2 id="next">في نفس العدد</h2>
      <ul>
        <li><a href="#lens">إزاي المراكب بتتكلم بالأعلام</a><span>٤ دقايق</span></li>
        <li><a href="#climb">يوم مع غوّاص بيصلّح شمندورة</a><span>٨ دقايق</span></li>
        <li><a href="#chart">ليه البحر مالح والنيل لأ؟</a><span>٥ دقايق</span></li>
      </ul>
    </section>
  </main>
  <footer class="end"><p>مجلة موج، متخيلة. الأرقام في الحسبة حقيقية.</p></footer>
</body>
</html>
~~~

~~~view 760 720 المقال بعد ما كل حاجة وصلت (الصور هنا svg، والكلام بخط الجهاز)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الفنار: لمبة بتتشاف من ٣٥ كيلو | مجلة موج</title>
  <link rel="icon" href="art/logo.svg">
  <style>
/* «موج»: the look of the magazine. It says nothing about the room each thing needs */

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #f5f3ea; color: #12303f; font: 400 1.125rem/1.9 "Cairo", sans-serif; }
a { color: inherit; }
img { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid #d5452d; outline-offset: 3px; }

.mast { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.25rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); border-block-end: 3px solid #12303f; }
.mast p { margin: 0; font-size: 0.95rem; }
.mast__logo { display: flex; align-items: center; gap: 0.6rem; font-size: 1.6rem; font-weight: 700; line-height: 1.4; text-decoration: none; }
.mast nav { display: flex; gap: 1.25rem; margin-inline-start: auto; }
.mast nav a { padding-block: 0.25rem; font-weight: 700; text-underline-offset: 0.4em; }

/* the cover: on a phone the words come under the picture, on a wide screen they stand in its sky */
.cover__photo { width: 100%; }
.cover__text { padding: 1.5rem clamp(1rem, 4vw, 3rem) 0; }
.cover h1 { margin: 0; font-size: clamp(2.3rem, 1rem + 5.4vw, 5.2rem); line-height: 1.25; }
.cover p { margin: 0.75rem 0 0; max-width: 30rem; font-size: 1.2rem; line-height: 1.8; }
.cover .cover__by { font-size: 1rem; font-weight: 700; }
@media (min-width: 60rem) {
  .cover { display: grid; }
  .cover > * { grid-area: 1 / 1; }
  .cover__text { width: 50%; padding-block-start: 3vw; }
}

.text { max-width: 42rem; margin: 0 auto; padding: 2.5rem 1rem 3rem; }
.text p { margin: 0 0 1.5rem; }
.text .text__first { font-size: 1.4rem; line-height: 1.8; }
.text h2 { margin: 3rem 0 1rem; font-size: clamp(1.7rem, 1.2rem + 2vw, 2.5rem); line-height: 1.4; }
figure { margin: 0 0 1.75rem; }
figure img { width: 100%; }
figcaption { padding-block-start: 0.6rem; border-block-end: 1px solid #a9b8b3; padding-block-end: 0.6rem; font-size: 1rem; color: #3f5b66; }
@media (min-width: 60rem) { .wide { margin-inline: -9rem; } }
.sum { padding: 1.25rem 1.5rem; background: #ffd35c; }

.ad { margin: 1.5rem 0 0; }
.ad img { margin-inline: auto; }
.video { margin: 2.5rem 0; }
.video iframe { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; }

.next { padding: 2.5rem clamp(1rem, 4vw, 3rem) 3.5rem; background: #12303f; color: #f5f3ea; }
.next h2 { margin: 0 0 0.75rem; font-size: 1.9rem; }
.next ul { margin: 0; padding: 0; list-style: none; }
.next li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 1rem; padding: 0.9rem 0; border-block-start: 1px solid #4b7f88; font-size: 1.25rem; }
.next a { font-weight: 700; text-underline-offset: 0.35em; }
.next span { color: #c3d8d5; font-size: 1rem; }
.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); }
.end p { margin: 0; }
  </style>
  <style>
/* the room for everything that arrives late, booked before it arrives */

/* 1. the font: until Cairo arrives, the words stand in a system font scaled to the same line width.
   Every weight has its own number (node tools/fit.mjs), and where there is no Segoe UI the browser moves on to Tahoma */
@font-face { font-family: "Cairo wait 1"; src: local("Segoe UI"); font-weight: 400; size-adjust: 98.9%; }
@font-face { font-family: "Cairo wait 1"; src: local("Segoe UI Bold"); font-weight: 700; size-adjust: 106.4%; }
@font-face { font-family: "Cairo wait 2"; src: local("Tahoma"); font-weight: 400; size-adjust: 95.2%; }
@font-face { font-family: "Cairo wait 2"; src: local("Tahoma Bold"); font-weight: 700; size-adjust: 91.2%; }
body { font-family: "Cairo", "Cairo wait 1", "Cairo wait 2", sans-serif; }

/* 2. the ad: the seller always sends 300 × 250 */
.ad { min-height: 250px; display: grid; place-items: center; background: #e6e3d3; }
.ad:empty::before { content: "إعلان"; color: #4a5a55; font-size: 0.95rem; }

/* 3. the video: a 16:9 box, and the player fills it when it comes */
.video { aspect-ratio: 16 / 9; background: #0f2f3b; }
.video iframe { height: 100%; }

/* the pictures need nothing here: width and height in the HTML, and height: auto in page.css */
  </style>
</head>
<body>
  <header class="mast">
    <a class="mast__logo" href="#top"><img src="art/logo.svg" alt="" width="36" height="36"> موج</a>
    <p>مجلة البحر وناسه، كل شهر</p>
    <nav aria-label="أقسام المجلة"><a href="#lens">العدسة</a><a href="#climb">السلم</a><a href="#chart">الخريطة</a></nav>
  </header>

  <main id="top">
    <article>
      <div class="cover">
        <img class="cover__photo" src="art/cover.svg" width="1600" height="900" fetchpriority="high" alt="فنار أبيض بشريط أحمر على صخرة، ونوره طالع على البحر وقت الغروب">
        <div class="cover__text">
          <h1>لمبة بتتشاف من ٣٥ كيلو</h1>
          <p>جوه الفنار مفيش نور خارق. فيه عدسة عمرها ٢٠٠ سنة، وارتفاع محسوب بالمتر.</p>
          <p class="cover__by">كتابة: هالة منير · ٦ دقايق قراية</p>
        </div>
      </div>

      <aside class="ad" aria-label="إعلان"><img src="art/ad.svg" width="300" height="250" alt="تلسكوبات النورس: شوف المركب من بيتك"></aside>

      <div class="text">
        <p class="text__first">من على المركب بالليل، الفنار نقطة بتنوّر وتطفي. من تحته هو عمارة ٢٠ دور، فيها أوضة إزاز، وجوه الأوضة لمبة ممكن تشيلها بإيد واحدة. المسافة بين الاتنين هي الحكاية كلها.</p>
        <p>فنار الراس (متخيل) واقف على صخرة، ونوره على ارتفاع ٦٠ متر من سطح المية. الرقم ده مش عشان المنظر. الأرض مدوّرة، وكل ما النور يعلى، البحّار اللي ورا الأفق يشوفه بدري.</p>

        <h2 id="lens">عدسة متقطّعة حلقات</h2>
        <figure class="wide">
          <img src="art/lens.svg" width="1200" height="800" loading="lazy" alt="عدسة الفنار: حلقات إزاز جوه بعض في إطار نحاس، وعامل بينضّفها">
          <figcaption>كل حلقة منشور إزاز، بتلم الشعاع اللي كان هيضيع وتبعته قدام.</figcaption>
        </figure>
        <p>لمبة من غير عدسة بترمي نورها في كل ناحية: على السقف، والأرض، والسما. في عشرينات القرن الـ ١٩، المهندس أوجستان فرينل قطّع العدسة الكبيرة لحلقات رفيعة. نفس الشغل، بإزاز أقل بكتير، وفي حجم يدخل برج.</p>

        <h2 id="climb">٢٨٨ سلمة قبل كل غروب</h2>
        <figure>
          <img src="art/stairs.svg" width="900" height="675" loading="lazy" alt="سلم الفنار الحلزوني متصوّر من تحت لفوق، ودرابزينه أحمر">
          <figcaption>السلم من تحت. النقطة الصفرا اللي في الآخر هي أوضة النور.</figcaption>
        </figure>
        <p>قبل الكهربا، الحارس كان بيطلع بالزيت كل ليلة، ويلف مفتاح ساعة كبيرة بتدوّر العدسة. لو نام، الفنار يسكت. دلوقتي الموتور بيلفها، والحارس بيطلع عشان ينضّف الملح من على الإزاز.</p>

        <div class="video"><img src="art/player.svg" width="1600" height="900" alt="العدسة وهي بتلف"></div>

        <h2 id="chart">كل فنار ليه توقيع</h2>
        <figure>
          <img src="art/chart.svg" width="800" height="800" loading="lazy" alt="خريطة بحرية عليها الفنار ودايرة منقطة بمدى نوره وبوصلة">
          <figcaption>الدايرة المنقطة: أبعد مكان النور بيوصله.</figcaption>
        </figure>
        <p>البحّار بيعد: ومضتين، وسكوت، وومضتين كل عشر ثواني. يبص في الخريطة يلاقي نفس الكلام مكتوب جنب نقطة واحدة بس. كده عرف هو فين من غير ولا شاشة.</p>
        <p class="sum"><b>الحسبة:</b> مدى الشوف بالكيلو ≈ ٣٫٥٧ × جذر الارتفاع بالمتر. من ٦٠ متر = ٢٧٫٧، وعين البحّار على ٥ متر = ٨. المجموع حوالي ٣٥ كيلو.</p>
      </div>
    </article>

    <section class="next" aria-labelledby="next">
      <h2 id="next">في نفس العدد</h2>
      <ul>
        <li><a href="#lens">إزاي المراكب بتتكلم بالأعلام</a><span>٤ دقايق</span></li>
        <li><a href="#climb">يوم مع غوّاص بيصلّح شمندورة</a><span>٨ دقايق</span></li>
        <li><a href="#chart">ليه البحر مالح والنيل لأ؟</a><span>٥ دقايق</span></li>
      </ul>
    </section>
  </main>
  <footer class="end"><p>مجلة موج، متخيلة. الأرقام في الحسبة حقيقية.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** فنار أبيض وأحمر على صخرة وقت الغروب، وجنبه «لمبة بتتشاف من ٣٥ كيلو». وانت نازل: عدسة إزاز، وسلم حلزوني من تحت، وخريطة عليها مدى النور. مكان الإعلان ومكان الفيديو باينين من الأول، وبيتملوا وانت بتقرا من غير ما سطر يتحرك.

**كل حاجة بتتأخر ليها حجز:**

- **الصور:** [[width]] و [[height]] في الـ HTML بيدّوا المتصفح النسبة، و [[height: auto]] في الـ CSS بيخلّي الارتفاع يمشي مع العرض. المكان بيتحجز قبل ما أول byte من الصورة يوصل.
- **الإعلان:** [[min-height: 250px]]، لأن اللي بيبيع الإعلان بيبعت 300×250 كل مرة.
- **الفيديو:** صندوق [[aspect-ratio: 16 / 9]]، والـ iframe بيملاه لما ييجي.
- **الخط:** [[font-display: swap]] بيوري الكلام بخط الجهاز على طول وبعدها يبدّله. لو الخطين عرضهم مختلف، السطور بتتقسم من جديد والصفحة كلها بتتحرك. فخط الانتظار متظبط بـ [[size-adjust]] عشان ياخد نفس عرض Cairo.

**[[size-adjust]] بيتحسب، مش بيتخمّن:** [[fit.mjs]] بيقيس كلام المقال نفسه بالخطين، والرقم = عرض Cairo ÷ عرض خط الجهاز.

**الناتج على Windows:**

| الوزن | Segoe UI | Tahoma |
|---|---|---|
| 400 | 98.9% | 95.2% |
| 700 | 106.4% | 91.2% |

الوزن العادي محتاج يصغر، والعريض محتاج يكبر. فرقم واحد للخط كله كان هيصلّح الفقرات ويبوّظ العنوان. وعشان كده كل وزن في [[@font-face]] لوحده، و [[src: local("Segoe UI Bold")]] هو الملف العريض بالظبط. ولو الجهاز مفيهوش Segoe UI، المتصفح بيعدّي للي بعده: Tahoma برقمه.

**الـ preload للخط العريض بس:** هو خط العنوان، أكبر كلام في أول شاشة. و [[crossorigin]] لازم حتى من نفس السيرفر، لأن الخطوط بتتطلب بـ CORS. من غيره بينزل مرتين.

**قبل وبعد (Slow 4G، معالج أبطأ ٤ مرات، شاشة 412):**

|  | before.html | index.html |
|---|---|---|
| CLS | 0.1156، و 0.3830 لما صورة الغلاف اتأخرت | 0.0010 |
| مين اتحرك | الكلام كله لما الخط وصل، وبعدها لما الإعلان وصل | سطرين بس، وقت تبديل الخط |
| Lighthouse | 67 و 97 و 97 | 98 و 98 و 98 |

**ليه «قبل» رقمها بيتغير؟** لو مقاس صورة الغلاف وصل قبل أول رسم، المتصفح بيعرف مكانها ومفيش نطّة. ولو اتأخرت، بتزق المقال كله لتحت. القارئ حظه زي حظ الشبكة. وبعد الحجز الرقم ثابت في كل مرة، وده الفرق الحقيقي.

**الشوية اللي فاضلين (0.001):** تبديل الخط نفسه. ولو عايز صفر بالظبط: [[font-display: optional]]، المتصفح بيستخدم Cairo لو وصل بسرعة، وإلا بيكمّل بخط الجهاز لحد الزيارة الجاية.

**غلطة في القياس نفسه:** أول صفحة قست فيها عرض الخط كانت [[page.setContent()]]، والخط رفض يتحمّل. الصفحة دي مالهاش عنوان، يعني origin غير السيرفر، والخطوط مبتعدّيش بين origins من غير إذن. عشان كده [[fit.mjs]] بيفتح [[before.html]] من السيرفر الأول.

**الإعلان [[<aside aria-label="إعلان">]] مش [[<div>]]:** الـ [[aria-label]] على [[div]] من غير role ممنوع. الـ validator بيمسكها، و axe عدّاها.` },
        { lvl: "صغير",
          dir: "reflow-hunter",
          t: R`صياد الـ forced reflow`,
          site: 1,
          pic: "reflow-hunter",
          what: R`«حلقات»: قطع في جذع شجرة عمرها ٣٠٠ سنة، وجنبه ٣٠٠ سطر، سطر لكل حلقة. وانت نازل، السنين اللي في نص الشاشة بتكبر. [[bad.html]] الجاهزة بتعمل ده غلط: بتقرا مكان سطر وتكتب عليه وتقرا اللي بعده. سجّل trace، ولاقي السطر اللي بيعمل «Forced reflow»، وصلّحه مرتين: مرة بسكربت بيقرا الكل ثم يكتب الكل، ومرة من غير سكربت خالص. من درس layout thrashing.`,
          tree: R`reflow-hunter/ | فولدر المشروع. جوه perf-lab
  bad.html | النسخة البطيئة. جاهزة
  batch.html | نفس الصفحة بـ batch.js. انت اللي بتعملها
  view.html | نفس الصفحة من غير سكربت للـ scroll. انت اللي بتعملها | تلات صفحات بدل ما تعدّل في واحدة: كده تفتحهم جنب بعض وتقيسهم في نفس الدقيقة
  css/ | الشكل
    site.css | شكل الصفحة، ومشترك بين التلاتة. جاهز
    view.css | الحركة من غير سكربت. انت اللي بتكتبه
  js/ | كل ملف ليه شغلانة
    rings.js | بيرسم الجذع والسطور مرة واحدة وقت الفتح. جاهز
    bad.js | المشكلة. جاهز
    batch.js | التصليح الأول. انت اللي بتكتبه
  images/ | الرسومات. جاهزة
    pines.svg | صف الشجر
    logo.svg | اللوجو
  tools/ | الأدوات. شغالة على جهازك انت، ومبتترفعش مع الموقع | الصفحة نفسها مبتحتاجش ولا أداة. لو حطيتهم جنب ملفات الموقع هتتلخبط ومش هتعرف ترفع إيه
    serve.mjs | سيرفر صغير على 8817
    lab.mjs | Chrome بطيء: شبكة Slow 4G ومعالج أبطأ ٤ مرات
    measure.mjs | بيعمل scroll للنسخ اللي موجودة ويقرا الـ trace: كام layout، ومين طلبه`,
          ready: R`النسخة البطيئة كاملة، والشكل، والأداة. دي الملفات لو عايز تقراها:

~~~html bad.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شجرة عمرها ٣٠٠ سنة (البطيئة) | حلقات</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <script src="js/rings.js" defer></script>
  <script src="js/bad.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="40" height="40"> حلقات</p>
    <nav aria-label="نسخ الصفحة">
      <a href="bad.html" aria-current="page">البطيئة</a>
      <a href="batch.html">المتجمّعة</a>
      <a href="view.html">من غير سكربت</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <h1>شجرة عمرها ٣٠٠ سنة</h1>
      <p>كل سنة بتسيب حلقة. الحلقة العريضة سنة مطر، والرفيعة سنة عطش. انزل بالراحة: انت رايح من القشرة لقلب الشجرة.</p>
    </section>
    <img class="pines" src="images/pines.svg" alt="" width="1200" height="150">
    <div class="work">
      <div class="trunk"><!-- rings.js draws the cut here --></div>
      <ol class="years" aria-label="الحلقات من الجديدة للقديمة"></ol>
    </div>
  </main>
  <footer class="end"><p>حلقات، معمل متخيل. الشجرة والأرقام مولّدة بسكربت.</p></footer>
</body>
</html>
~~~

~~~css css/site.css
/* «حلقات»: ready, nothing to change here */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #f1e8d6; color: #33241a; font: 1.05rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
:focus-visible { outline: 3px solid #a5341b; outline-offset: 3px; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1.5rem; padding: 0.75rem clamp(1rem, 4vw, 3rem); }
.brand { display: flex; align-items: center; gap: 0.6rem; margin: 0; font-size: 1.5rem; font-weight: 800; }
.top nav { display: flex; border: 2px solid #33241a; }
.top nav a { padding: 0.3rem 0.8rem; color: inherit; font-weight: 700; text-decoration: none; }
.top nav a:hover { text-decoration: underline; text-underline-offset: 0.3em; }
.top nav a[aria-current] { background: #33241a; color: #f1e8d6; }

.hero { padding: 1.5rem clamp(1rem, 4vw, 3rem) 0; }
.hero h1 { margin: 0; font-size: clamp(2.4rem, 1rem + 6.5vw, 6rem); font-weight: 900; line-height: 1.2; }
.hero p { margin: 0.75rem 0 0; max-width: 38rem; font-size: 1.2rem; }
.pines { display: block; width: 100%; height: clamp(6rem, 12.5vw, 12rem); object-fit: cover; }

.work { display: grid; gap: 1.5rem; padding: 1.5rem clamp(1rem, 4vw, 3rem) 4rem; }
.trunk svg { display: block; width: 100%; height: auto; max-width: 34rem; margin-inline: auto; }
@media (min-width: 56rem) {
  .work { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3rem; }
  .trunk { position: sticky; inset-block-start: 1rem; align-self: start; order: 1; }
}

.years { margin: 0; padding: 0; list-style: none; }
.year { display: grid; grid-template-columns: 4rem minmax(0, 1fr) auto; align-items: center; gap: 0 0.75rem; padding: 0.3rem 0.75rem; border-block-end: 1px solid #cdb997; }
.year b { font-variant-numeric: tabular-nums; }
.year i { display: block; height: 0.6rem; background: #b9854a; }
.year span { font-size: 0.95rem; }
.year.dry i { background: #6f4a2a; }
.year.fire i { background: #a5341b; }
.year.fire b, .year.fire span { color: #8f2a14; }

/* the years in the middle of the screen: more padding and bigger letters, so every change here is a new layout */
.year.near { padding-block: 0.8rem; background: #55692c; color: #fff; font-size: 1.25rem; }
.year.near i { background: #f1d39a; }
.year.near b, .year.near span { color: #fff; }

.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); background: #33241a; color: #f1e8d6; }
.end p { margin: 0; }
~~~

~~~js js/rings.js
// the 300 rings: the numbers, the cut of the trunk, and one row for every year. Runs once, when the page opens
const LAST = 2025, COUNT = 300;
const told = { 2019: "سنة سيول", 2010: "حر وعطش", 1987: "حريق قريب", 1954: "أعرض حلقة", 1911: "تلج في أبريل", 1893: "عطش ٣ سنين",
  1862: "حريق كبير", 1817: "صيف بارد", 1790: "ربيع طويل", 1758: "جرح من صاعقة", 1726: "البذرة" };
const ar = n => n.toLocaleString("ar-EG", { useGrouping: false });

let seed = 41;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const years = Array.from({ length: COUNT }, (_, i) => {
  const year = LAST - i;
  const fire = year === 1987 || year === 1862, dry = year === 2010 || (year <= 1893 && year >= 1891) || random() < 0.12;
  const mm = fire ? 0.4 : dry ? 0.5 + random() * 0.3 : 0.9 + random() * 1.6 + (year === 1954 ? 1.6 : 0);
  return { year, mm, kind: fire ? "fire" : dry ? "dry" : "" };
});

const all = years.reduce((sum, y) => sum + y.mm, 0);
let left = all, circles = "", flags = "";
for (const y of years) {
  const r = (left / all) * 236;
  circles += '<circle cx="' + (250 + (236 - r) * 0.09).toFixed(1) + '" cy="250" r="' + r.toFixed(1) + '" fill="' + (y.kind === "fire" ? "#a5341b" : y.kind === "dry" ? "#8a5a30" : y.year % 2 ? "#e3bd84" : "#d6aa6c") + '"/>';
  if ([1987, 1954, 1862, 1758].includes(y.year)) {
    const up = flags.split("<text").length - 1, tip = 34 + up * 34;
    flags += '<path d="M' + (250 + (236 - r) * 0.09 + r * 0.7).toFixed(1) + " " + (250 - r * 0.714).toFixed(1) + "L452 " + tip + 'H470" fill="none" stroke="#33241a" stroke-width="2"/><circle cx="' +
      (250 + (236 - r) * 0.09 + r * 0.7).toFixed(1) + '" cy="' + (250 - r * 0.714).toFixed(1) + '" r="5" fill="#33241a"/><text x="476" y="' + (tip + 7) + '" font-size="22" font-weight="700" direction="ltr" fill="#33241a">' + ar(y.year) + "</text>";
  }
  left -= y.mm;
}
document.querySelector(".trunk").innerHTML = '<svg viewBox="0 0 560 500" role="img" aria-label="قطع في جذع الشجرة، ٣٠٠ حلقة جوه بعض، والحريقين باللون الأحمر"><circle cx="250" cy="250" r="248" fill="#4a3325"/>' +
  '<circle cx="250" cy="250" r="241" fill="#6f4a2a"/>' + circles + '<path d="M250 250L70 118L92 100z" fill="#4a3325"/>' + flags + "</svg>";

document.querySelector(".years").innerHTML = years.map(y =>
  '<li class="year ' + y.kind + '"><b>' + ar(y.year) + '</b><i style="width:' + Math.round((y.mm / 4.1) * 100) + '%"></i><span>' + (told[y.year] || (y.kind === "dry" ? "عطش" : "")) + "</span></li>").join("");
~~~

~~~js js/bad.js
// the slow way: read a year, write a year, read the next one… 300 times in every scroll event
const rows = document.querySelectorAll(".year");
addEventListener("scroll", function markSlow() {
  const middle = innerHeight / 2;
  for (const row of rows) {
    const box = row.getBoundingClientRect();                                               // READ: needs a fresh layout
    row.classList.toggle("near", Math.abs(box.top + box.height / 2 - middle) < 90);        // WRITE: makes the layout old
  }                                                                                        // and the next READ asks for a new one
});
~~~

~~~js tools/serve.mjs
// node tools/serve.mjs : this folder on http://localhost:8817 (a small static server, no packages)
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

export const PORT = 8817;
export const start = () => new Promise((resolve, reject) => {
  const server = http.createServer(async (req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root + path.sep && !file.startsWith(root + path.sep)) return res.writeHead(403).end();   // no ../ out of the folder
    if (file.endsWith(path.sep)) file += "index.html";
    try {
      const body = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.once("error", reject);
  server.listen(PORT, () => resolve(server));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await start();
  console.log("http://localhost:" + PORT);
}
~~~

~~~js tools/lab.mjs
// what every measuring script here needs: the server, a slow Chrome, and a recorder of layout shifts
import { chromium } from "playwright-core";
import { start, PORT } from "./serve.mjs";

export const URL_ = "http://127.0.0.1:" + PORT + "/";

// DevTools › Network › "Slow 4G" (the numbers Chrome uses for it)
const SLOW_4G = { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8 * 0.9, uploadThroughput: (750 * 1000) / 8 * 0.9 };

// starts the server and the browser, runs your measuring, then closes both
export async function lab(measure) {
  const server = await start().catch(e => { if (e.code === "EADDRINUSE") return null; throw e; });   // null: serve.mjs is already open in another terminal
  // --no-proxy-server: Chrome on Windows looks for a proxy first, and that alone is ~0.8s of every first request
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  try { await measure(browser); } finally { await browser.close(); server?.closeAllConnections(); server?.close(); }
}

// a new page with an empty cache, a slow CPU and (unless net is null) a slow network
export async function slowPage(browser, { width = 412, height = 823, cpu = 4, net = SLOW_4G } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (net) await cdp.send("Network.emulateNetworkConditions", net);
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  return { context, page, cdp };
}

// writes down every layout shift, and what moved, from the first moment of the page
export const recordShifts = page => page.addInitScript(() => {
  window.__shifts = [];
  const nameOf = node => !node ? "?" : node.nodeType === 3 ? "text" : node.nodeName.toLowerCase() + (node.classList?.[0] ? "." + node.classList[0] : "");
  new PerformanceObserver(list => {
    for (const e of list.getEntries()) if (!e.hadRecentInput)
      window.__shifts.push({ at: Math.round(e.startTime), value: Number(e.value.toFixed(4)), moved: e.sources.map(s => nameOf(s.node)).join(" ") });
  }).observe({ type: "layout-shift", buffered: true });
});

// down to the end in small steps, like a reader
export async function readThrough(page, steps = 24, by = 300, wait = 200) {
  for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, by); await page.waitForTimeout(wait); }
}
~~~

~~~js tools/measure.mjs
// node tools/measure.mjs : scroll the three versions on a CPU 4 times slower, and read the Performance trace
import fs from "node:fs";
import { lab, slowPage, URL_ } from "./lab.mjs";

const versions = ["bad", "batch", "view"].filter(v => fs.existsSync(new URL("../" + v + ".html", import.meta.url)));
await lab(async browser => {
  for (const v of versions) {
    const { context, page } = await slowPage(browser, { net: null, width: 1200, height: 760 });
    await page.goto(URL_ + v + ".html");
    await page.waitForTimeout(500);
    await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.stack"] });
    for (let i = 0; i < 40; i++) { await page.mouse.wheel(0, 200); await page.waitForTimeout(40); }
    await page.waitForTimeout(300);
    const events = JSON.parse((await browser.stopTracing()).toString()).traceEvents;
    const ms = list => list.reduce((sum, e) => sum + (e.dur || 0) / 1000, 0);
    const layouts = events.filter(e => e.name === "Layout");
    const forced = layouts.filter(e => e.args?.beginData?.stackTrace?.length);             // a script line asked for it
    const lines = [...new Set(forced.map(e => { const s = e.args.beginData.stackTrace[0]; return s.functionName + ":" + s.lineNumber; }))];
    const handler = events.filter(e => e.name === "FunctionCall" && /markSlow|markFast/.test(e.args?.data?.functionName || ""));
    console.log(v.padEnd(6) + "| handler " + handler.length + " times, " + (ms(handler) / (handler.length || 1)).toFixed(1) + "ms each | layouts " + layouts.length +
      " (" + ms(layouts).toFixed(0) + "ms), forced " + forced.length + (lines[0] ? " by " + lines.join(" ") : ""));
    await context.close();
  }
});
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="22" fill="#4a3325"/><circle cx="24" cy="24" r="18" fill="#e3bd84"/><circle cx="25" cy="24" r="12.5" fill="none" stroke="#9a6a35" stroke-width="2.6"/><circle cx="26" cy="24" r="7.5" fill="none" stroke="#9a6a35" stroke-width="2.6"/><circle cx="26.500" cy="24" r="2.600" fill="#4a3325"/>
</svg>
~~~

~~~svg images/pines.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="150" viewBox="0 0 1200 150">
<path d="M0 118Q300 92 600 116T1200 106V150H0z" fill="#8d9a5b"/>
<g transform="translate(40 122) scale(1.1)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#6b7f38"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(118 122) scale(0.75)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(190 122) scale(1.3)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(286 122) scale(0.9)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#6b7f38"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(352 122) scale(0.6)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(560 122) scale(0.55)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(640 122) scale(0.8)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#6b7f38"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(812 122) scale(1)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(880 122) scale(1.35)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(970 122) scale(0.8)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#6b7f38"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(1040 122) scale(1.15)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g><g transform="translate(1136 122) scale(0.9)"><path d="M-4 12V-20H4V12z" fill="#4a3325"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H-40L-18 -30H-34L-14 -58H-26z" fill="#55692c"/><path d="M0 -104L26 -58H14L34 -30H18L40 0H0z" fill="#3a4a1e" opacity=".35"/></g>
<g transform="translate(452 124)"><path d="M-30 8q-4 -34 0 -44h60q4 12 0 44q-30 12 -60 0z" fill="#4a3325"/><ellipse cx="0" cy="-36" rx="30" ry="9" fill="#e3bd84"/><ellipse cx="0" cy="-36" rx="19" ry="5.500" fill="none" stroke="#9a6a35" stroke-width="2"/><ellipse cx="0" cy="-36" rx="8" ry="2.500" fill="none" stroke="#9a6a35" stroke-width="2"/></g>
<path d="M0 132Q340 116 640 134T1200 126V150H0z" fill="#f1e8d6"/>
</svg>
~~~`,
          start: R`**١. فولدر المعمل. مرة واحدة للوحدة كلها.** الست مشاريع اللي هنا بيستخدموا نفس المكتبات، فبتنزّلها مرة في فولدر فوقهم كلهم:

~~~bash
mkdir perf-lab
cd perf-lab
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 lighthouse@13.9.1 @axe-core/playwright@4.14.1 @fontsource/cairo@6.0.0
~~~

Node لما ميلاقيش [[node_modules]] جنب الملف بيطلع فولدر لفوق ويدوّر، فكل مشروع جوه [[perf-lab]] هيلاقيهم. والمتصفح هو Chrome اللي عندك، مفيش تنزيل متصفح تاني.

**٢. نزّل الملفات الجاهزة وفكّها جوه [[perf-lab]].** افتح «ملفات جاهزة» اللي فوق ونزّل [[reflow-hunter.zip]]. لازم يبقى عندك [[perf-lab/reflow-hunter/tools]]، مش [[perf-lab/reflow-hunter/reflow-hunter/tools]].

~~~bash
cd reflow-hunter
code .
~~~

**٣. حس بيها الأول.** **شوف الصفحة من السيرفر، مش بدبل كليك:** [[node tools/serve.mjs]]، وسيبه شغال، وافتح [[http://localhost:8817/bad.html]]. من [[file:///]] المتصفح بيرفض الـ preload بتاع الخط ومفيش شبكة تتقاس. ولما تخلّص المشروع اقفله بـ [[Ctrl+C]]: لو فضل شغال، أدوات المشروع اللي بعده هتقيس الصفحة دي. في DevTools › Performance اختار CPU: 4x slowdown، وسجّل وانت نازل بالماوس ٣ ثواني، ووقّف. في صف Main هتلاقي مثلثات حمرا على Layout. دوس على واحد واقرا في Summary: «Forced reflow» والسطر اللي طلبه.

**٤. خد رقم «قبل».** في ترمنال تاني:

~~~bash
node tools/measure.mjs
~~~

**٥. التصليح الأول.** انسخ [[bad.html]] لـ [[batch.html]]، وخلّيها تنده [[js/batch.js]]. جواه: كل القرايات في [[map]]، وبعدها كل الكتابات في [[forEach]]، والاتنين جوه [[requestAnimationFrame]] واحد. شغّل الأداة: عمود forced لازم يبقى صفر.

**٦. التصليح التاني.** [[view.html]] من غير سكربت للـ scroll. السطر بيكبر بـ [[animation-timeline: view()]] و [[scale]] بس. وبعدها افتح الحل.`,
          done: R`[[measure.mjs]] بيقول forced 0 لـ batch و view، والوقت بتاع الـ handler في batch أقل من ربع وقته في bad. وفي view مفيش handler أصلًا. والسنين اللي في النص لسه بتكبر في التلات نسخ.`,
          sol: R`~~~js js/batch.js
// fix 1: read them all, then write them all, once in a frame
const rows = [...document.querySelectorAll(".year")];
let waiting = false;
addEventListener("scroll", () => {
  if (waiting) return;                                             // many scroll events, one job per frame
  waiting = true;
  requestAnimationFrame(function markFast() {
    waiting = false;
    const middle = innerHeight / 2;
    const near = rows.map(row => {                                 // 1. every READ: one layout at most, at the start
      const box = row.getBoundingClientRect();
      return Math.abs(box.top + box.height / 2 - middle) < 90;
    });
    rows.forEach((row, i) => row.classList.toggle("near", near[i]));   // 2. every WRITE, with no READ between them
  });
}, { passive: true });
~~~

~~~css css/view.css
/* fix 2: no script on scroll. Every row follows its own way through the screen (a view timeline),
   and only scale and opacity change, so there is no layout at all */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .year {
      position: relative;
      z-index: 0;
      animation: grow linear both;
      animation-timeline: view();
    }
    .year::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background: #c3ce8e;
      opacity: 0;
      animation: light linear both;
      animation-timeline: view();
    }
    @keyframes grow { 0%, 38%, 62%, 100% { scale: 1; } 50% { scale: 1.07; } }
    @keyframes light { 0%, 38%, 62%, 100% { opacity: 0; } 50% { opacity: 1; } }
  }
}
~~~

~~~html batch.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شجرة عمرها ٣٠٠ سنة (المتجمّعة) | حلقات</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <script src="js/rings.js" defer></script>
  <script src="js/batch.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="40" height="40"> حلقات</p>
    <nav aria-label="نسخ الصفحة">
      <a href="bad.html">البطيئة</a>
      <a href="batch.html" aria-current="page">المتجمّعة</a>
      <a href="view.html">من غير سكربت</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <h1>شجرة عمرها ٣٠٠ سنة</h1>
      <p>كل سنة بتسيب حلقة. الحلقة العريضة سنة مطر، والرفيعة سنة عطش. انزل بالراحة: انت رايح من القشرة لقلب الشجرة.</p>
    </section>
    <img class="pines" src="images/pines.svg" alt="" width="1200" height="150">
    <div class="work">
      <div class="trunk"><!-- rings.js draws the cut here --></div>
      <ol class="years" aria-label="الحلقات من الجديدة للقديمة"></ol>
    </div>
  </main>
  <footer class="end"><p>حلقات، معمل متخيل. الشجرة والأرقام مولّدة بسكربت.</p></footer>
</body>
</html>
~~~

~~~html view.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شجرة عمرها ٣٠٠ سنة (من غير سكربت) | حلقات</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <link rel="stylesheet" href="css/view.css">
  <script src="js/rings.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="40" height="40"> حلقات</p>
    <nav aria-label="نسخ الصفحة">
      <a href="bad.html">البطيئة</a>
      <a href="batch.html">المتجمّعة</a>
      <a href="view.html" aria-current="page">من غير سكربت</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <h1>شجرة عمرها ٣٠٠ سنة</h1>
      <p>كل سنة بتسيب حلقة. الحلقة العريضة سنة مطر، والرفيعة سنة عطش. انزل بالراحة: انت رايح من القشرة لقلب الشجرة.</p>
    </section>
    <img class="pines" src="images/pines.svg" alt="" width="1200" height="150">
    <div class="work">
      <div class="trunk"><!-- rings.js draws the cut here --></div>
      <ol class="years" aria-label="الحلقات من الجديدة للقديمة"></ol>
    </div>
  </main>
  <footer class="end"><p>حلقات، معمل متخيل. الشجرة والأرقام مولّدة بسكربت.</p></footer>
</body>
</html>
~~~

~~~view 760 720 batch.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شجرة عمرها ٣٠٠ سنة (المتجمّعة) | حلقات</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <script src="js/rings.js" defer></script>
  <script src="js/batch.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="40" height="40"> حلقات</p>
    <nav aria-label="نسخ الصفحة">
      <a href="bad.html">البطيئة</a>
      <a href="batch.html" aria-current="page">المتجمّعة</a>
      <a href="view.html">من غير سكربت</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <h1>شجرة عمرها ٣٠٠ سنة</h1>
      <p>كل سنة بتسيب حلقة. الحلقة العريضة سنة مطر، والرفيعة سنة عطش. انزل بالراحة: انت رايح من القشرة لقلب الشجرة.</p>
    </section>
    <img class="pines" src="images/pines.svg" alt="" width="1200" height="150">
    <div class="work">
      <div class="trunk"><!-- rings.js draws the cut here --></div>
      <ol class="years" aria-label="الحلقات من الجديدة للقديمة"></ol>
    </div>
  </main>
  <footer class="end"><p>حلقات، معمل متخيل. الشجرة والأرقام مولّدة بسكربت.</p></footer>
</body>
</html>
~~~

~~~view 760 480 view.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شجرة عمرها ٣٠٠ سنة (من غير سكربت) | حلقات</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <link rel="stylesheet" href="css/view.css">
  <script src="js/rings.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="40" height="40"> حلقات</p>
    <nav aria-label="نسخ الصفحة">
      <a href="bad.html">البطيئة</a>
      <a href="batch.html">المتجمّعة</a>
      <a href="view.html" aria-current="page">من غير سكربت</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <h1>شجرة عمرها ٣٠٠ سنة</h1>
      <p>كل سنة بتسيب حلقة. الحلقة العريضة سنة مطر، والرفيعة سنة عطش. انزل بالراحة: انت رايح من القشرة لقلب الشجرة.</p>
    </section>
    <img class="pines" src="images/pines.svg" alt="" width="1200" height="150">
    <div class="work">
      <div class="trunk"><!-- rings.js draws the cut here --></div>
      <ol class="years" aria-label="الحلقات من الجديدة للقديمة"></ol>
    </div>
  </main>
  <footer class="end"><p>حلقات، معمل متخيل. الشجرة والأرقام مولّدة بسكربت.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** عنوان كبير «شجرة عمرها ٣٠٠ سنة»، وصف شجر، وتحته جذع مقطوع بحلقاته، وحلقتين حمر مكان الحريقين. جنبه السنين من ٢٠٢٥ لـ ١٧٢٦، وكل سنة شريط بعرض حلقتها. انزل: السنين اللي في النص بتكبر وتخضرّ. النسختين هنا شغالين، جرّبهم.

**ليه [[bad.js]] بطيء:** [[getBoundingClientRect()]] محتاج layout جديد. وأول [[toggle("near")]] بيغيّر الـ padding وحجم الخط، يعني الـ layout اللي في إيد المتصفح قدم. فالقراية اللي بعدها بتجبره يحسب الصفحة كلها **حالًا**، في نص الـ loop. ده الـ forced reflow، وبيتكرر مع كل سطر بيتغيّر.

**[[batch.js]] نفس الحساب بترتيب تاني:**

1. كل القرايات الأول: layout واحد بالكتير في الأول.
2. كل الكتابات بعدها: مفيش قراية في النص، فمفيش حاجة تجبر المتصفح.
3. جوه [[requestAnimationFrame]]، ومرة واحدة لكل frame مهما الـ scroll بعت events. و [[passive: true]] عشان الـ scroll ميستناش السكربت.

**[[view.css]] من غير سكربت:** كل سطر حركته ماشية مع مكانه في الشاشة، مش مع الوقت. وبيتغير [[scale]] و [[opacity]] بس، والاتنين مبيغيّروش مكان أي حاجة تانية، فمفيش layout خالص. وعشان كده لون النور في [[::before]] بـ [[opacity]]: تغيير [[background]] كان هيعيد الرسم. وكله جوه [[@supports]]، فالمتصفح اللي ميعرفش الخاصية بيوري القايمة عادي، وجوه [[prefers-reduced-motion]] للي مبيستحملش الحركة.

**٤٠ خطوة scroll، معالج أبطأ ٤ مرات:**

| النسخة | مرات الـ handler | متوسط الواحدة | layouts | forced | مين طلبها |
|---|---|---|---|---|---|
| bad | 40 | 10.4 لـ 63.3ms | 237 | 237 | [[markSlow]] سطر 6 |
| batch | 40 | 2.3 لـ 5.6ms | 40 | 0 | - |
| view | 0 | - | 0 لـ 3 | 0 | - |

الوقت بيتغير مع الجهاز والزحمة اللي عليه (كل رقم هنا أقل وأعلى قيمة من خمس تشغيلات). عدد الـ forced ثابت في كل مرة، فهو اللي تحكم بيه.

**تلات حاجات في القياس:**

- السطر اللي طلب الـ layout ([[stackTrace]]) بيتسجّل بس مع الـ category [[disabled-by-default-devtools.timeline.stack]]. من غيرها الأداة هتقول forced 0 على النسخة البطيئة.
- لو السكربت بيكتب [[transform]] أو [[opacity]] بس وبعدها يقرا، ده style recalc مش layout. الكتابة لازم تغيّر مكان أو مقاس عشان الفخ يحصل.
- عدّ الـ frames الطويلة مش مقياس: نفس النسخة الغلط طلّعت ١ و ٢ و ١٣ و ٤١ في أربع تشغيلات.

**الـ CSS validator بيقول إن [[animation-timeline]] مش موجودة:** قايمته أقدم من الخاصية. هي شغالة في Chrome و Safari، وجوه [[@supports]] عشان اللي لسه.` },
        { lvl: "متوسط",
          dir: "hero-fast",
          t: R`هيرو بيظهر في أقل من ثانيتين`,
          pic: "hero-fast",
          what: R`«فوق»: رحلات منطاد وقت الشروق (شركة متخيلة). أول شاشة كلها صورة، وعليها عنوان بخط عربي عريض. [[before.html]] الجاهزة بتوريها بعد ٣ ثواني ونص على Slow 4G. اعمل [[index.html]] بنفس الشكل بالظبط وتظهر في أقل من ثانيتين: صورة بتلات مقاسات، و preload للخط، و CSS أول شاشة جوه الصفحة، والباقي يستنى دوره. بيجمع دروس الوحدة.`,
          tree: R`hero-fast/ | فولدر المشروع. جوه perf-lab
  index.html | الصفحة السريعة، وجواها CSS أول شاشة. انت اللي بتعملها
  before.html | نفس الصفحة بالغلطات الشائعة. جاهزة
  css/ | ملفين، نسخة لكل صفحة
    all.css | كل الـ CSS في ملف واحد، لـ before.html. جاهز
    rest.css | اللي تحت أول شاشة بس. انت اللي بتطلّعه من all.css | الملف ده مسموح له يتأخر، فلازم ميكونش فيه حاجة باينة أول ما الصفحة تفتح
  js/ | السكربت
    app.js | سؤال واحد مفتوح في المرة. جاهز
  art/ | الرسومات الأصل. جاهزة
    hero.svg | المناطيد وقت الشروق
    ride-dawn.svg | رحلة الشروق
    ride-nile.svg | رحلة النهر
    ride-temple.svg | رحلة المعبد
  images/ | الصور اللي الصفحة بتعرضها، بيعملها photos.mjs
    logo.svg | اللوجو. جاهز
  fonts/ | Cairo العريض بس. بيجيبه photos.mjs
  photos.json | الهيرو بتلات مقاسات: 480 و 960 و 1600. جاهز
  tools/ | الأدوات. شغالة على جهازك انت، ومبتترفعش مع الموقع | الصفحة نفسها مبتحتاجش ولا أداة. لو حطيتهم جنب ملفات الموقع هتتلخبط ومش هتعرف ترفع إيه
    serve.mjs | سيرفر صغير على 8817
    lab.mjs | Chrome بطيء: شبكة Slow 4G ومعالج أبطأ ٤ مرات
    measure.mjs | بيطبع Network بالكلام: مين اتطلب إمتى وبأنهي أولوية، وبعدها LCP الحقيقي تلات مرات
    lh.mjs | بيشغّل Lighthouse تلات مرات على كل صفحة
    photos.mjs | بيحوّل الرسومات اللي في art لصور WebP، ويجيب الخط`,
          ready: R`النسخة البطيئة، والرسومات، والأدوات. دي الملفات لو عايز تقراها:

~~~html before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>فوق: رحلات منطاد وقت الشروق</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/all.css">
  <script src="js/app.js"></script>
</head>
<body>
  <header class="top">
    <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="44" height="44"> فوق</a>
    <nav aria-label="الموقع"><a href="#rides">الرحلات</a><a href="#day">يوم الرحلة</a><a href="#ask">أسئلة</a></nav>
  </header>
  <main id="top">
    <section class="hero">
      <img class="hero__photo" src="images/hero-1600.webp" width="1600" height="1000" loading="lazy" alt="مناطيد ملوّنة طايرة فوق غيطان ومعبد ونهر وقت الشروق">
      <div class="hero__text">
        <h1>الشروق من فوق</h1>
        <p>٤٥ دقيقة في الهوا، والأرض كلها غيطان ومعابد. الفطار علينا لما ننزل.</p>
        <a class="button" href="#rides">شوف الرحلات</a>
      </div>
    </section>

    <section class="rides" id="rides" aria-labelledby="rides-title">
      <h2 id="rides-title">تلات سكك في السما</h2>
      <ul>
        <li><img src="images/ride-dawn-640.webp" width="640" height="400" loading="lazy" alt="منطاد فوق الغيطان والشمس طالعة"><h3>الشروق</h3><p>بنطير ٥:٤٥ الصبح. الشمس بتطلع وانت على ٣٠٠ متر.</p><b>١٨٥٠ ج</b></li>
        <li><img src="images/ride-nile-640.webp" width="640" height="400" loading="lazy" alt="منطاد فوق النهر ومركب بشراع"><h3>خط النهر</h3><p>واطيين وهاديين فوق المية، والمراكب تحتنا.</p><b>٢١٠٠ ج</b></li>
        <li><img src="images/ride-temple-640.webp" width="640" height="400" loading="lazy" alt="منطاد جنب صف عواميد معبد"><h3>العواميد</h3><p>لفّة حوالين المعبد قبل ما يفتح للزوار.</p><b>٢٤٠٠ ج</b></li>
      </ul>
    </section>

    <section class="day" id="day" aria-labelledby="day-title">
      <h2 id="day-title">يوم الرحلة، بالدقيقة</h2>
      <ol>
        <li><time datetime="04:30">٤:٣٠</time> العربية قدام باب الفندق.</li>
        <li><time datetime="05:10">٥:١٠</time> شاي سخن، والمنطاد بيتنفخ قدامك.</li>
        <li><time datetime="05:45">٥:٤٥</time> الأرض بتبعد. من غير صوت غير النار.</li>
        <li><time datetime="06:30">٦:٣٠</time> بننزل في غيط، والفطار مستني.</li>
      </ol>
    </section>

    <section class="ask" id="ask" aria-labelledby="ask-title">
      <h2 id="ask-title">قبل ما تسأل</h2>
      <details><summary>لو الهوا شديد؟</summary><p>مبنطيرش. بتختار يوم تاني، أو فلوسك بترجع كلها.</p></details>
      <details><summary>الأطفال؟</summary><p>من ٧ سنين، ولازم طولهم يعدّي متر وربع عشان يشوفوا من السلة.</p></details>
      <details><summary>ألبس إيه؟</summary><p>جزمة مقفولة وجاكت خفيف. فوق أبرد من تحت بـ ٤ درجات.</p></details>
    </section>
  </main>
  <footer class="end"><p>فوق، شركة متخيلة. <a href="#top">ارجع لأول الصفحة</a></p></footer>
</body>
</html>
~~~

~~~css css/all.css
/* «فوق»: every rule of the site in one file, the first screen and all that comes after it */
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-700.woff2") format("woff2"); font-weight: 700; font-display: swap; }

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #fff8ec; color: #1d2b3a; font: 1.1rem/1.75 system-ui, "Segoe UI", Tahoma, sans-serif; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); }
.brand { display: flex; align-items: center; gap: 0.5rem; color: inherit; font: 700 1.6rem/1.4 "Cairo", "Cairo wait", sans-serif; text-decoration: none; }
.top nav { display: flex; gap: clamp(0.75rem, 2vw, 1.75rem); }
.top nav a { padding-block: 0.3rem; color: inherit; font-weight: 700; text-decoration: none; }
.hero__photo { display: block; width: 100%; height: auto; }
.hero__text { padding: 1.25rem clamp(1rem, 4vw, 3rem) 2rem; }
.hero h1 { margin: 0; font: 700 clamp(2.6rem, 1rem + 6.4vw, 6.4rem)/1.25 "Cairo", "Cairo wait", sans-serif; text-wrap: balance; }
.hero p { margin: 0.5rem 0 1.25rem; max-width: 27rem; font-size: 1.2rem; }
.button { display: inline-block; padding: 0.7rem 1.6rem; background: #c93a22; color: #fff; font-weight: 700; text-decoration: none; }
@media (min-width: 56rem) {
  .hero { display: grid; }
  .hero > * { grid-area: 1 / 1; }
  .hero__photo { height: min(62.5vw, calc(100vh - 4rem)); object-fit: cover; }
  .hero__text { width: 50%; padding-block-start: 4vw; }
}

.top nav a:hover { text-decoration: underline; text-underline-offset: 0.35em; }
.button:hover { background: #a92d18; }
:focus-visible { outline: 3px solid #1d2b3a; outline-offset: 3px; }
h2 { margin: 0 0 1.5rem; font: 700 clamp(1.9rem, 1.3rem + 2.4vw, 3rem)/1.35 "Cairo", "Cairo wait", sans-serif; }

.rides, .ask { padding: 3.5rem clamp(1rem, 4vw, 3rem); }
.rides ul { display: grid; gap: 2.5rem 1.5rem; margin: 0; padding: 0; list-style: none; }
.rides img { display: block; width: 100%; height: auto; border-radius: 0 0 50% 50% / 0 0 18% 18%; }
.rides h3 { margin: 0.9rem 0 0; font-size: 1.5rem; }
.rides p { margin: 0.15rem 0 0.35rem; }
.rides b { font-size: 1.2rem; color: #a92d18; }
@media (min-width: 48rem) {
  .rides ul { grid-template-columns: 1.4fr 1fr 1fr; align-items: end; }
}

.day { padding: 3.5rem clamp(1rem, 4vw, 3rem); background: #1f6675; color: #fff8ec; }
.day ol { margin: 0; padding: 0; list-style: none; }
.day li { display: flex; align-items: baseline; gap: 1.5rem; padding: 0.8rem 0; border-block-start: 1px solid #6aa3ad; font-size: 1.2rem; }
.day time { min-width: 4.5rem; color: #ffc93c; font: 700 1.9rem/1.3 "Cairo", "Cairo wait", sans-serif; }

.ask details { max-width: 46rem; border-block-end: 2px solid #1d2b3a; }
.ask summary { padding: 0.9rem 0; font-size: 1.25rem; font-weight: 700; cursor: pointer; }
.ask p { margin: 0 0 1.1rem; }

.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); background: #1d2b3a; color: #fff8ec; }
.end p { margin: 0; }
.end a { color: inherit; }
~~~

~~~js js/app.js
// one question open at a time (addEventListener on document: it works from the head and from anywhere)
document.addEventListener("toggle", e => {
  if (!e.target.open) return;
  for (const d of document.querySelectorAll(".ask details[open]")) if (d !== e.target) d.open = false;
}, true);
~~~

~~~json photos.json
{
  "fonts": [
    700
  ],
  "pictures": [
    {
      "art": "hero",
      "widths": [
        480,
        960,
        1600
      ]
    },
    {
      "art": "ride-dawn",
      "widths": [
        640
      ]
    },
    {
      "art": "ride-nile",
      "widths": [
        640
      ]
    },
    {
      "art": "ride-temple",
      "widths": [
        640
      ]
    }
  ]
}
~~~

~~~js tools/serve.mjs
// node tools/serve.mjs : this folder on http://localhost:8817 (a small static server, no packages)
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

export const PORT = 8817;
export const start = () => new Promise((resolve, reject) => {
  const server = http.createServer(async (req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root + path.sep && !file.startsWith(root + path.sep)) return res.writeHead(403).end();   // no ../ out of the folder
    if (file.endsWith(path.sep)) file += "index.html";
    try {
      const body = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.once("error", reject);
  server.listen(PORT, () => resolve(server));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await start();
  console.log("http://localhost:" + PORT);
}
~~~

~~~js tools/lab.mjs
// what every measuring script here needs: the server, a slow Chrome, and a recorder of layout shifts
import { chromium } from "playwright-core";
import { start, PORT } from "./serve.mjs";

export const URL_ = "http://127.0.0.1:" + PORT + "/";

// DevTools › Network › "Slow 4G" (the numbers Chrome uses for it)
const SLOW_4G = { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8 * 0.9, uploadThroughput: (750 * 1000) / 8 * 0.9 };

// starts the server and the browser, runs your measuring, then closes both
export async function lab(measure) {
  const server = await start().catch(e => { if (e.code === "EADDRINUSE") return null; throw e; });   // null: serve.mjs is already open in another terminal
  // --no-proxy-server: Chrome on Windows looks for a proxy first, and that alone is ~0.8s of every first request
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  try { await measure(browser); } finally { await browser.close(); server?.closeAllConnections(); server?.close(); }
}

// a new page with an empty cache, a slow CPU and (unless net is null) a slow network
export async function slowPage(browser, { width = 412, height = 823, cpu = 4, net = SLOW_4G } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (net) await cdp.send("Network.emulateNetworkConditions", net);
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  return { context, page, cdp };
}

// writes down every layout shift, and what moved, from the first moment of the page
export const recordShifts = page => page.addInitScript(() => {
  window.__shifts = [];
  const nameOf = node => !node ? "?" : node.nodeType === 3 ? "text" : node.nodeName.toLowerCase() + (node.classList?.[0] ? "." + node.classList[0] : "");
  new PerformanceObserver(list => {
    for (const e of list.getEntries()) if (!e.hadRecentInput)
      window.__shifts.push({ at: Math.round(e.startTime), value: Number(e.value.toFixed(4)), moved: e.sources.map(s => nameOf(s.node)).join(" ") });
  }).observe({ type: "layout-shift", buffered: true });
});

// down to the end in small steps, like a reader
export async function readThrough(page, steps = 24, by = 300, wait = 200) {
  for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, by); await page.waitForTimeout(wait); }
}
~~~

~~~js tools/measure.mjs
// node tools/measure.mjs : the Network panel in words (priority, start, end) on Slow 4G, then the real LCP three times per page
import fs from "node:fs";
import { lab, slowPage, URL_ } from "./lab.mjs";

const pages = ["before.html", "index.html"].filter(f => fs.existsSync(new URL("../" + f, import.meta.url)));
await lab(async browser => {
  for (const file of pages) {
    const { context, page, cdp } = await slowPage(browser);
    const asked = new Map(), said = [];
    cdp.on("Network.requestWillBeSent", e => asked.set(e.requestId, { name: e.request.url.split("/").pop(), priority: e.request.initialPriority, from: e.timestamp }));
    cdp.on("Network.resourceChangedPriority", e => { const r = asked.get(e.requestId); if (r) r.priority += " > " + e.newPriority; });
    cdp.on("Network.loadingFinished", e => Object.assign(asked.get(e.requestId) || {}, { to: e.timestamp, kb: Math.round(e.encodedDataLength / 1024) }));
    page.on("console", m => { if (["warning", "error"].includes(m.type())) said.push(m.text()); });
    await page.goto(URL_ + file, { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(5000);                                   // "preloaded but not used" comes a few seconds late
    const list = [...asked.values()].sort((a, b) => a.from - b.from), zero = list[0].from, at = t => String(Math.round((t - zero) * 1000)).padStart(5);
    console.log("== " + file);
    for (const r of list) console.log("   " + r.name.padEnd(22) + r.priority.padEnd(14) + at(r.from) + " to " + at(r.to) + "ms  " + r.kb + "KB");
    console.log("   console: " + (said.join(" | ") || "-"));
    await context.close();
    const runs = [];
    for (let i = 0; i < 3; i++) {
      const { context, page } = await slowPage(browser);
      await page.goto(URL_ + file, { waitUntil: "networkidle", timeout: 90000 });
      await page.waitForTimeout(1500);
      runs.push(await page.evaluate(() => new Promise(done => new PerformanceObserver(list => {
        const last = list.getEntries().at(-1);
        done(Math.round(last.startTime) + "ms " + (last.element?.tagName || "?"));
      }).observe({ type: "largest-contentful-paint", buffered: true }))));
      await context.close();
    }
    console.log("   LCP: " + runs.join(" | "));
  }
});
~~~

~~~js tools/lh.mjs
// node tools/lh.mjs before.html index.html : Lighthouse (Mobile, performance only), three runs per page
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { chromium } from "playwright-core";
import { lab, URL_ } from "./lab.mjs";

const run = promisify(execFile);          // not execFileSync: it would freeze this process, and the server lives in it
const root = path.resolve(import.meta.dirname, "..");
const cli = path.join(path.dirname(createRequire(import.meta.url).resolve("lighthouse/package.json")), "cli/index.js");
const pages = process.argv.slice(2);
fs.mkdirSync(path.join(root, "reports"), { recursive: true });

await lab(async browser => {
  const chrome = process.env.CHROME_PATH || chromePath();
  for (const page of pages.length ? pages : ["index.html"]) {
    for (let n = 1; n <= 3; n++) {
      const out = path.join(root, "reports", page.replace(/\W+/g, "-") + "-" + n + ".json");
      await run(process.execPath, [cli, URL_ + page, "--only-categories=performance", "--output=json", "--output-path=" + out, "--quiet",
        "--chrome-flags=--headless=new --no-proxy-server"], { env: { ...process.env, CHROME_PATH: chrome } });
      const report = JSON.parse(fs.readFileSync(out, "utf8")), a = report.audits, v = id => a[id].displayValue;
      const failed = Object.values(a).filter(x => x.score !== null && x.score < 0.9 && (x.scoreDisplayMode === "metricSavings" || x.id.endsWith("-insight"))).map(x => x.id);
      console.log(page.padEnd(12) + "| " + Math.round(report.categories.performance.score * 100) + " | FCP " + v("first-contentful-paint") + " | LCP " + v("largest-contentful-paint") +
        " | TBT " + v("total-blocking-time") + " | CLS " + v("cumulative-layout-shift") + (n === 3 ? "\n             " + (failed.join(", ") || "-") : ""));
    }
  }
});

// where Chrome usually is; another place? set CHROME_PATH
function chromePath() {
  const places = { win32: ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"],
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"], linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable"] };
  return (places[process.platform] || []).find(p => fs.existsSync(p)) || chromium.executablePath();
}
~~~

~~~js tools/photos.mjs
// node tools/photos.mjs : art/*.svg → images/ (real pictures, with the grain of a photo), and the fonts from node_modules → fonts/
// what to make is written in photos.json
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const plan = JSON.parse(fs.readFileSync(path.join(root, "photos.json"), "utf8"));
const kb = file => Math.round(fs.statSync(path.join(root, file)).size / 1024) + "KB";

if (plan.fonts) {
  const cairo = path.dirname(createRequire(import.meta.url).resolve("@fontsource/cairo/package.json"));
  fs.mkdirSync(path.join(root, "fonts"), { recursive: true });
  for (const weight of plan.fonts) {
    fs.copyFileSync(path.join(cairo, "files", $__btcairo-arabic-$__{weight}-normal.woff2$__bt), path.join(root, $__btfonts/cairo-$__{weight}.woff2$__bt));
    console.log($__btfonts/cairo-$__{weight}.woff2$__bt, kb($__btfonts/cairo-$__{weight}.woff2$__bt));
  }
}

fs.mkdirSync(path.join(root, "images"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
const page = await browser.newPage();
for (const { art, name, widths, type = "webp", quality = 0.8, grain = 14 } of plan.pictures) {
  const svg = fs.readFileSync(path.join(root, "art", art + ".svg"), "utf8");
  for (const width of widths) {
    const data = await page.evaluate(async ({ svg, width, type, quality, grain }) => {
      const picture = new Image();
      picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await picture.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width, height: Math.round(width * picture.naturalHeight / picture.naturalWidth) });
      const pen = canvas.getContext("2d");
      pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const px = pen.getImageData(0, 0, canvas.width, canvas.height);
      let seed = 7;                                             // the same grain every time, so the files don't change
      for (let i = 0; i < px.data.length; i += 4) {
        seed = (seed * 48271) % 2147483647;
        const g = (seed / 2147483647 - 0.5) * grain;
        px.data[i] += g; px.data[i + 1] += g; px.data[i + 2] += g;
      }
      pen.putImageData(px, 0, 0);
      return canvas.toDataURL("image/" + type, quality);
    }, { svg, width, type, quality, grain });
    const file = $__btimages/$__{name || art}-$__{width}.$__{type}$__bt;
    fs.writeFileSync(path.join(root, file), Buffer.from(data.split(",")[1], "base64"));
    console.log(file, kb(file));
  }
}
await browser.close();
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<path d="M24 4a16 16 0 0 1 16 16c0 8 -8 13 -11 17h-10C16 33 8 28 8 20A16 16 0 0 1 24 4z" fill="#c93a22"/><path d="M24 4c5 0 7 8 7 16s-3 13 -4 17h-6c-1 -4 -4 -9 -4 -17S19 4 24 4z" fill="#ffc93c"/><path d="M19 40h10l-1.500 6h-7z" fill="#1d2b3a"/>
</svg>
~~~

~~~svg art/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
<defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#8fd0e6"/><stop offset=".62" stop-color="#ffe7cf"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#s)"/>
<path d="M0 620Q180 540 360 590T760 560T1140 590T1600 540V760H0z" fill="#e9b9a0"/><path d="M0 660Q220 590 460 640T980 610T1600 620V800H0z" fill="#d99a7d"/>
<path d="M0 700H1600V1000H0z" fill="#8fae4e"/>
<path d="M0 700H420L250 760H0z" fill="#a9c25e"/><path d="M420 700H760L700 760H250z" fill="#7c9d43"/><path d="M760 700H1130L1180 760H700z" fill="#c5cf6d"/><path d="M1130 700H1600V760H1180z" fill="#8fae4e"/>
<path d="M0 772H214L20 850H0z" fill="#7c9d43"/><path d="M232 772H690L620 850H40z" fill="#c5cf6d"/><path d="M706 772H1190L1260 850H636z" fill="#a9c25e"/><path d="M1206 772H1600V850H1276z" fill="#7c9d43"/>
<path d="M0 864Q400 846 800 868T1600 856V930Q1200 944 800 926T0 936z" fill="#3b95a5"/><path d="M80 888h180M420 902h120M700 886h220M1040 906h140M1300 886h200M240 916h90" stroke="#bfe3e2" stroke-width="5" stroke-linecap="round"/>
<path d="M0 932Q400 920 800 936T1600 930V1000H0z" fill="#5f8236"/>
<g><path d="M930 758H1310V738H930z" fill="#b98448"/><path d="M950 742V592H986V742z" fill="#e2b36c"/><path d="M972.32 742V592H986V742z" fill="#b98448"/><path d="M942 592q26 -46 52 0l-6 14H948z" fill="#e2b36c"/><path d="M950 697h36M950 692.5h36M950 634h36" stroke="#b98448" stroke-width="5"/><path d="M1030 742V592H1066V742z" fill="#e2b36c"/><path d="M1052.32 742V592H1066V742z" fill="#b98448"/><path d="M1022 592q26 -46 52 0l-6 14H1028z" fill="#e2b36c"/><path d="M1030 697h36M1030 692.5h36M1030 634h36" stroke="#b98448" stroke-width="5"/><path d="M1110 742V592H1146V742z" fill="#e2b36c"/><path d="M1132.32 742V592H1146V742z" fill="#b98448"/><path d="M1102 592q26 -46 52 0l-6 14H1108z" fill="#e2b36c"/><path d="M1110 697h36M1110 692.5h36M1110 634h36" stroke="#b98448" stroke-width="5"/><path d="M1190 742V592H1226V742z" fill="#e2b36c"/><path d="M1212.32 742V592H1226V742z" fill="#b98448"/><path d="M1182 592q26 -46 52 0l-6 14H1188z" fill="#e2b36c"/><path d="M1190 697h36M1190 692.5h36M1190 634h36" stroke="#b98448" stroke-width="5"/><path d="M1262 742V650H1298V742z" fill="#e2b36c"/><path d="M1284.32 742V650H1298V742z" fill="#b98448"/><path d="M1254 650q26 -46 52 0l-6 14H1260z" fill="#e2b36c"/><path d="M1262 714.4h36M1262 711.64h36M1262 675.76h36" stroke="#b98448" stroke-width="5"/><path d="M940 588H1240V560H940z" fill="#e2b36c"/><path d="M940 588H1240V578H940z" fill="#b98448"/><path d="M1262 650l14 -20 14 18 8 -10V664H1262z" fill="#e2b36c"/></g>
<g transform="translate(120 772) scale(1.2)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-170 0 -94)"/></g><g transform="translate(196 782) scale(0.9)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-170 0 -94)"/></g><g transform="translate(1420 770) scale(1.1)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-170 0 -94)"/></g><g transform="translate(1494 784) scale(1.35)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-170 0 -94)"/></g><g transform="translate(700 766) scale(0.8)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-170 0 -94)"/></g><g transform="translate(1362 762) scale(0.75)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-170 0 -94)"/></g>
<path d="M560 884l130 4 -22 22h-88z" fill="#f7efe0"/><path d="M618 884V790Q690 840 690 878z" fill="#fff"/><path d="M618 884V790Q600 840 566 876z" fill="#f3d9b0"/>
<g transform="translate(430 300) scale(1.55)"><path d="M0 -150L-63.3 -136L-87.3 -122L-104.1 -108L-116.9 -94L-126.9 -80L-134.7 -66L-140.7 -52L-145.1 -38L-148.1 -24L-149.7 -10L-150.4 4L-150.9 18L-150.3 32L-148.6 46L-145.8 60L-141.8 74L-136.8 88L-130.6 102L-123.3 116L-114.9 130L-105.2 144L-94.3 158L-82 172L-67.8 186L-51 200L-43.8 205L-40.4 205L-47.1 200L-62.7 186L-75.8 172L-87.2 158L-97.2 144L-106.1 130L-113.9 116L-120.7 102L-126.4 88L-131 74L-134.7 60L-137.3 46L-138.9 32L-139.4 18L-138.9 4L-138.3 -10L-136.8 -24L-134.1 -38L-130 -52L-124.4 -66L-117.2 -80L-108 -94L-96.2 -108L-80.6 -122L-58.5 -136L0 -150z" fill="#c93a22"/><path d="M0 -150L-58.5 -136L-80.6 -122L-96.2 -108L-108 -94L-117.2 -80L-124.4 -66L-130 -52L-134.1 -38L-136.8 -24L-138.3 -10L-138.9 4L-139.4 18L-138.9 32L-137.3 46L-134.7 60L-131 74L-126.4 88L-120.7 102L-113.9 116L-106.1 130L-97.2 144L-87.2 158L-75.8 172L-62.7 186L-47.1 200L-40.4 205L-30.9 205L-36 200L-48 186L-58 172L-66.7 158L-74.4 144L-81.2 130L-87.2 116L-92.4 102L-96.7 88L-100.3 74L-103.1 60L-105.1 46L-106.3 32L-106.7 18L-106.3 4L-105.8 -10L-104.7 -24L-102.6 -38L-99.5 -52L-95.2 -66L-89.7 -80L-82.7 -94L-73.6 -108L-61.7 -122L-44.7 -136L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-44.7 -136L-61.7 -122L-73.6 -108L-82.7 -94L-89.7 -80L-95.2 -66L-99.5 -52L-102.6 -38L-104.7 -24L-105.8 -10L-106.3 4L-106.7 18L-106.3 32L-105.1 46L-103.1 60L-100.3 74L-96.7 88L-92.4 102L-87.2 116L-81.2 130L-74.4 144L-66.7 158L-58 172L-48 186L-36 200L-30.9 205L-16.7 205L-19.5 200L-26 186L-31.4 172L-36.1 158L-40.3 144L-44 130L-47.2 116L-50 102L-52.3 88L-54.3 74L-55.8 60L-56.9 46L-57.5 32L-57.8 18L-57.5 4L-57.3 -10L-56.7 -24L-55.5 -38L-53.8 -52L-51.5 -66L-48.6 -80L-44.7 -94L-39.8 -108L-33.4 -122L-24.2 -136L0 -150z" fill="#ffc93c"/><path d="M0 -150L-24.2 -136L-33.4 -122L-39.8 -108L-44.7 -94L-48.6 -80L-51.5 -66L-53.8 -52L-55.5 -38L-56.7 -24L-57.3 -10L-57.5 4L-57.8 18L-57.5 32L-56.9 46L-55.8 60L-54.3 74L-52.3 88L-50 102L-47.2 116L-44 130L-40.3 144L-36.1 158L-31.4 172L-26 186L-19.5 200L-16.7 205L0 205L0 200L0 186L0 172L0 158L0 144L0 130L0 116L0 102L0 88L0 74L0 60L0 46L0 32L0 18L0 4L0 -10L0 -24L0 -38L0 -52L0 -66L0 -80L0 -94L0 -108L0 -122L0 -136L0 -150z" fill="#ffe9c9"/><path d="M0 -150L0 -136L0 -122L0 -108L0 -94L0 -80L0 -66L0 -52L0 -38L0 -24L0 -10L0 4L0 18L0 32L0 46L0 60L0 74L0 88L0 102L0 116L0 130L0 144L0 158L0 172L0 186L0 200L0 205L16.7 205L19.5 200L26 186L31.4 172L36.1 158L40.3 144L44 130L47.2 116L50 102L52.3 88L54.3 74L55.8 60L56.9 46L57.5 32L57.8 18L57.5 4L57.3 -10L56.7 -24L55.5 -38L53.8 -52L51.5 -66L48.6 -80L44.7 -94L39.8 -108L33.4 -122L24.2 -136L0 -150z" fill="#c93a22"/><path d="M0 -150L24.2 -136L33.4 -122L39.8 -108L44.7 -94L48.6 -80L51.5 -66L53.8 -52L55.5 -38L56.7 -24L57.3 -10L57.5 4L57.8 18L57.5 32L56.9 46L55.8 60L54.3 74L52.3 88L50 102L47.2 116L44 130L40.3 144L36.1 158L31.4 172L26 186L19.5 200L16.7 205L30.9 205L36 200L48 186L58 172L66.7 158L74.4 144L81.2 130L87.2 116L92.4 102L96.7 88L100.3 74L103.1 60L105.1 46L106.3 32L106.7 18L106.3 4L105.8 -10L104.7 -24L102.6 -38L99.5 -52L95.2 -66L89.7 -80L82.7 -94L73.6 -108L61.7 -122L44.7 -136L0 -150z" fill="#ffe9c9"/><path d="M0 -150L44.7 -136L61.7 -122L73.6 -108L82.7 -94L89.7 -80L95.2 -66L99.5 -52L102.6 -38L104.7 -24L105.8 -10L106.3 4L106.7 18L106.3 32L105.1 46L103.1 60L100.3 74L96.7 88L92.4 102L87.2 116L81.2 130L74.4 144L66.7 158L58 172L48 186L36 200L30.9 205L40.4 205L47.1 200L62.7 186L75.8 172L87.2 158L97.2 144L106.1 130L113.9 116L120.7 102L126.4 88L131 74L134.7 60L137.3 46L138.9 32L139.4 18L138.9 4L138.3 -10L136.8 -24L134.1 -38L130 -52L124.4 -66L117.2 -80L108 -94L96.2 -108L80.6 -122L58.5 -136L0 -150z" fill="#ffc93c"/><path d="M0 -150L58.5 -136L80.6 -122L96.2 -108L108 -94L117.2 -80L124.4 -66L130 -52L134.1 -38L136.8 -24L138.3 -10L138.9 4L139.4 18L138.9 32L137.3 46L134.7 60L131 74L126.4 88L120.7 102L113.9 116L106.1 130L97.2 144L87.2 158L75.8 172L62.7 186L47.1 200L40.4 205L43.8 205L51 200L67.8 186L82 172L94.3 158L105.2 144L114.9 130L123.3 116L130.6 102L136.8 88L141.8 74L145.8 60L148.6 46L150.3 32L150.9 18L150.4 4L149.7 -10L148.1 -24L145.1 -38L140.7 -52L134.7 -66L126.9 -80L116.9 -94L104.1 -108L87.3 -122L63.3 -136L0 -150z" fill="#ffe9c9"/><path d="M0 -150L63.3 -136L87.3 -122L104.1 -108L116.9 -94L126.9 -80L134.7 -66L140.7 -52L145.1 -38L148.1 -24L149.7 -10L150.4 4L150.9 18L150.3 32L148.6 46L145.8 60L141.8 74L136.8 88L130.6 102L123.3 116L114.9 130L105.2 144L94.3 158L82 172L67.8 186L51 200L43.8 205L27.9 205L32.5 200L43.2 186L52.3 172L60.1 158L67.1 144L73.2 130L78.6 116L83.3 102L87.2 88L90.4 74L92.9 60L94.7 46L95.8 32L96.2 18L95.8 4L95.4 -10L94.4 -24L92.5 -38L89.7 -52L85.9 -66L80.9 -80L74.5 -94L66.4 -108L55.6 -122L40.3 -136L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g>
<g transform="translate(742 440) scale(0.5)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g><g transform="translate(120 180) scale(0.36)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g><g transform="translate(700 150) scale(0.27)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g><g transform="translate(850 330) scale(0.2)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g>
</svg>
~~~

~~~svg art/ride-dawn.svg
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
<rect width="640" height="400" fill="#ffd9b0"/><circle cx="470" cy="236" r="70" fill="#c93a22"/><path d="M0 250Q160 200 330 244T640 232V400H0z" fill="#d99a7d"/><path d="M0 300H640V400H0z" fill="#7c9d43"/><path d="M0 300H230L120 400H0zM400 300H640V400H520z" fill="#a9c25e"/><g transform="translate(190 120) scale(0.62)"><path d="M0 -150L-92.6 -118L-122.9 -86L-139.9 -54L-148.4 -22L-150.7 10L-149.2 42L-141.8 74L-128.6 106L-109.5 138L-83.9 170L-48.2 202L-43.8 205L-40.4 205L-44.5 202L-77.5 170L-101.2 138L-118.8 106L-131 74L-137.9 42L-139.3 10L-137.1 -22L-129.3 -54L-113.5 -86L-85.6 -118L0 -150z" fill="#c93a22"/><path d="M0 -150L-85.6 -118L-113.5 -86L-129.3 -54L-137.1 -22L-139.3 10L-137.9 42L-131 74L-118.8 106L-101.2 138L-77.5 170L-44.5 202L-40.4 205L-30.9 205L-34.1 202L-59.3 170L-77.4 138L-91 106L-100.3 74L-105.5 42L-106.6 10L-104.9 -22L-99 -54L-86.9 -86L-65.5 -118L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-65.5 -118L-86.9 -86L-99 -54L-104.9 -22L-106.6 10L-105.5 42L-100.3 74L-91 106L-77.4 138L-59.3 170L-34.1 202L-30.9 205L-16.7 205L-18.4 202L-32.1 170L-41.9 138L-49.2 106L-54.3 74L-57.1 42L-57.7 10L-56.8 -22L-53.6 -54L-47 -86L-35.4 -118L0 -150z" fill="#ffc93c"/><path d="M0 -150L-35.4 -118L-47 -86L-53.6 -54L-56.8 -22L-57.7 10L-57.1 42L-54.3 74L-49.2 106L-41.9 138L-32.1 170L-18.4 202L-16.7 205L0 205L0 202L0 170L0 138L0 106L0 74L0 42L0 10L0 -22L0 -54L0 -86L0 -118L0 -150z" fill="#ffe9c9"/><path d="M0 -150L0 -118L0 -86L0 -54L0 -22L0 10L0 42L0 74L0 106L0 138L0 170L0 202L0 205L16.7 205L18.4 202L32.1 170L41.9 138L49.2 106L54.3 74L57.1 42L57.7 10L56.8 -22L53.6 -54L47 -86L35.4 -118L0 -150z" fill="#c93a22"/><path d="M0 -150L35.4 -118L47 -86L53.6 -54L56.8 -22L57.7 10L57.1 42L54.3 74L49.2 106L41.9 138L32.1 170L18.4 202L16.7 205L30.9 205L34.1 202L59.3 170L77.4 138L91 106L100.3 74L105.5 42L106.6 10L104.9 -22L99 -54L86.9 -86L65.5 -118L0 -150z" fill="#ffe9c9"/><path d="M0 -150L65.5 -118L86.9 -86L99 -54L104.9 -22L106.6 10L105.5 42L100.3 74L91 106L77.4 138L59.3 170L34.1 202L30.9 205L40.4 205L44.5 202L77.5 170L101.2 138L118.8 106L131 74L137.9 42L139.3 10L137.1 -22L129.3 -54L113.5 -86L85.6 -118L0 -150z" fill="#ffc93c"/><path d="M0 -150L85.6 -118L113.5 -86L129.3 -54L137.1 -22L139.3 10L137.9 42L131 74L118.8 106L101.2 138L77.5 170L44.5 202L40.4 205L43.8 205L48.2 202L83.9 170L109.5 138L128.6 106L141.8 74L149.2 42L150.7 10L148.4 -22L139.9 -54L122.9 -86L92.6 -118L0 -150z" fill="#ffe9c9"/><path d="M0 -150L92.6 -118L122.9 -86L139.9 -54L148.4 -22L150.7 10L149.2 42L141.8 74L128.6 106L109.5 138L83.9 170L48.2 202L43.8 205L27.9 205L30.7 202L53.5 170L69.8 138L82 106L90.4 74L95.1 42L96.1 10L94.6 -22L89.2 -54L78.3 -86L59 -118L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g><g transform="translate(560 96) scale(0.26)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g>
</svg>
~~~

~~~svg art/ride-nile.svg
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
<rect width="640" height="400" fill="#bfe5ee"/><path d="M0 190Q200 150 420 186T640 176V260H0z" fill="#e9b9a0"/><path d="M0 236H640V400H0z" fill="#3b95a5"/><path d="M0 232H640V250Q400 262 0 246z" fill="#5f8236"/><g transform="translate(70 242) scale(0.7)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-170 0 -94)"/></g><g transform="translate(120 244) scale(0.55)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#5f8236" transform="rotate(-170 0 -94)"/></g><g transform="translate(590 242) scale(0.75)"><path d="M-5 0Q2 -50 -2 -96H5Q10 -50 7 0z" fill="#7a4b26"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-140 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-108 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-80 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-50 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-18 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(8 0 -94)"/><path d="M0 -96Q32 -112 62 -84Q34 -96 0 -90z" fill="#4d6d2b" transform="rotate(-170 0 -94)"/></g><path d="M40 300h120M230 330h90M420 296h150M480 360h110M60 372h140" stroke="#bfe3e2" stroke-width="5" stroke-linecap="round"/><path d="M330 330l150 4 -26 26H354z" fill="#f7efe0"/><path d="M398 330V216Q482 280 482 324z" fill="#fff"/><path d="M398 330V216Q374 280 336 322z" fill="#f3d9b0"/><g transform="translate(210 92) scale(0.42)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#1f7a8c"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#ffc93c"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g>
</svg>
~~~

~~~svg art/ride-temple.svg
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
<rect width="640" height="400" fill="#ffe7cf"/><path d="M0 270Q200 230 400 262T640 250V400H0z" fill="#d99a7d"/><path d="M0 330H640V400H0z" fill="#c5cf6d"/><path d="M80 344H560V324H80z" fill="#b98448"/><path d="M100 328V188H144V328z" fill="#e2b36c"/><path d="M127.28 328V188H144V328z" fill="#b98448"/><path d="M92 188q30 -46 60 0l-6 14H98z" fill="#e2b36c"/><path d="M100 286h44M100 281.8h44M100 227.2h44" stroke="#b98448" stroke-width="5"/><path d="M190 328V188H234V328z" fill="#e2b36c"/><path d="M217.28 328V188H234V328z" fill="#b98448"/><path d="M182 188q30 -46 60 0l-6 14H188z" fill="#e2b36c"/><path d="M190 286h44M190 281.8h44M190 227.2h44" stroke="#b98448" stroke-width="5"/><path d="M280 328V188H324V328z" fill="#e2b36c"/><path d="M307.28 328V188H324V328z" fill="#b98448"/><path d="M272 188q30 -46 60 0l-6 14H278z" fill="#e2b36c"/><path d="M280 286h44M280 281.8h44M280 227.2h44" stroke="#b98448" stroke-width="5"/><path d="M370 328V188H414V328z" fill="#e2b36c"/><path d="M397.28 328V188H414V328z" fill="#b98448"/><path d="M362 188q30 -46 60 0l-6 14H368z" fill="#e2b36c"/><path d="M370 286h44M370 281.8h44M370 227.2h44" stroke="#b98448" stroke-width="5"/><path d="M460 328V188H504V328z" fill="#e2b36c"/><path d="M487.28 328V188H504V328z" fill="#b98448"/><path d="M452 188q30 -46 60 0l-6 14H458z" fill="#e2b36c"/><path d="M460 286h44M460 281.8h44M460 227.2h44" stroke="#b98448" stroke-width="5"/><path d="M86 186H420V154H86z" fill="#e2b36c"/><path d="M86 186H420V174H86z" fill="#b98448"/><g transform="translate(546 92) scale(0.44)"><path d="M0 -150L-111.8 -100L-141.4 -50L-150 0L-147.9 50L-131.6 100L-100.7 150L-51 200L-43.8 205L-40.4 205L-47.1 200L-93.1 150L-121.5 100L-136.7 50L-138.6 0L-130.7 -50L-103.3 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-103.3 -100L-130.7 -50L-138.6 0L-136.7 50L-121.5 100L-93.1 150L-47.1 200L-40.4 205L-30.9 205L-36 200L-71.2 150L-93 100L-104.6 50L-106.1 0L-100 -50L-79.1 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L-79.1 -100L-100 -50L-106.1 0L-104.6 50L-93 100L-71.2 150L-36 200L-30.9 205L-16.7 205L-19.5 200L-38.6 150L-50.3 100L-56.6 50L-57.4 0L-54.1 -50L-42.8 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L-42.8 -100L-54.1 -50L-57.4 0L-56.6 50L-50.3 100L-38.6 150L-19.5 200L-16.7 205L0 205L0 200L0 150L0 100L0 50L0 0L0 -50L0 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L0 -100L0 -50L0 0L0 50L0 100L0 150L0 200L0 205L16.7 205L19.5 200L38.6 150L50.3 100L56.6 50L57.4 0L54.1 -50L42.8 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L42.8 -100L54.1 -50L57.4 0L56.6 50L50.3 100L38.6 150L19.5 200L16.7 205L30.9 205L36 200L71.2 150L93 100L104.6 50L106.1 0L100 -50L79.1 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L79.1 -100L100 -50L106.1 0L104.6 50L93 100L71.2 150L36 200L30.9 205L40.4 205L47.1 200L93.1 150L121.5 100L136.7 50L138.6 0L130.7 -50L103.3 -100L0 -150z" fill="#ffe9c9"/><path d="M0 -150L103.3 -100L130.7 -50L138.6 0L136.7 50L121.5 100L93.1 150L47.1 200L40.4 205L43.8 205L51 200L100.7 150L131.6 100L147.9 50L150 0L141.4 -50L111.8 -100L0 -150z" fill="#c93a22"/><path d="M0 -150L111.8 -100L141.4 -50L150 0L147.9 50L131.6 100L100.7 150L51 200L43.8 205L27.9 205L32.5 200L64.2 150L83.9 100L94.3 50L95.6 0L90.1 -50L71.3 -100L0 -150z" fill="#1d2b3a" opacity=".16"/><path d="M-110 -70Q-70 -125 0 -134" stroke="#fff" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M-22 206L-20 262M22 206L20 262M-8 206V262M8 206V262" stroke="#1d2b3a" stroke-width="3.500"/><path d="M-27 262H27L22 306H-22z" fill="#8a5427"/><path d="M-27 262H27L26 273H-26z" fill="#5f3614"/><path d="M-24 285H24M-23 296H23" stroke="#5f3614" stroke-width="3"/>
<circle cx="-9" cy="250" r="8" fill="#6b3f22"/><circle cx="10" cy="248" r="8" fill="#d39a6a"/><path d="M-17 262q8 -11 16 0zM2 262q8 -12 16 0z" fill="#c93a22"/></g>
</svg>
~~~`,
          start: R`**١. فولدر المعمل. مرة واحدة للوحدة كلها.** الست مشاريع اللي هنا بيستخدموا نفس المكتبات، فبتنزّلها مرة في فولدر فوقهم كلهم:

~~~bash
mkdir perf-lab
cd perf-lab
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 lighthouse@13.9.1 @axe-core/playwright@4.14.1 @fontsource/cairo@6.0.0
~~~

Node لما ميلاقيش [[node_modules]] جنب الملف بيطلع فولدر لفوق ويدوّر، فكل مشروع جوه [[perf-lab]] هيلاقيهم. والمتصفح هو Chrome اللي عندك، مفيش تنزيل متصفح تاني.

**٢. نزّل الملفات الجاهزة وفكّها جوه [[perf-lab]].** افتح «ملفات جاهزة» اللي فوق ونزّل [[hero-fast.zip]]. لازم يبقى عندك [[perf-lab/hero-fast/tools]]، مش [[perf-lab/hero-fast/hero-fast/tools]].

~~~bash
cd hero-fast
node tools/photos.mjs
code .
~~~

[[photos.mjs]] هيطبع حجم كل صورة. بص على الهيرو: نفس الرسمة بتلات مقاسات، وأصغر واحدة سدس أكبر واحدة.

**٣. خد رقم «قبل».** **شوف الصفحة من السيرفر، مش بدبل كليك:** [[node tools/serve.mjs]]، وسيبه شغال، وافتح [[http://localhost:8817/before.html]]. من [[file:///]] المتصفح بيرفض الـ preload بتاع الخط ومفيش شبكة تتقاس. ولما تخلّص المشروع اقفله بـ [[Ctrl+C]]: لو فضل شغال، أدوات المشروع اللي بعده هتقيس الصفحة دي. وفي ترمنال تاني:

~~~bash
node tools/measure.mjs
~~~

بص على سطر الهيرو: بدأ إمتى؟ وعلى الخط: مين اللي لازم يخلص قبله؟

**٤. اعمل نسختك.** انسخ [[before.html]] لـ [[index.html]]، وصلّح واحدة واحدة، وشغّل الأداة بعد كل واحدة:

1. الهيرو: شيل [[loading="lazy"]]، وحط [[fetchpriority="high"]] و [[srcset]] و [[sizes]].
2. الخط: [[<link rel="preload">]] ومعاه [[crossorigin]].
3. CSS أول شاشة: انقله من [[all.css]] لـ [[<style>]] في الـ [[<head>]]، والباقي في [[css/rest.css]].
4. السكربت: [[defer]].

**٥. تعرف منين إيه اللي في «أول شاشة»؟** افتح الصفحة على 412×823 وعلى 1366×768 واقفل [[rest.css]] (اعمله كومنت). أول شاشة لازم تبان كاملة من غيره. وبعدها افتح الحل.`,
          done: R`[[measure.mjs]] بيقول LCP أقل من ٢٠٠٠ في التلات مرات، والهيرو والخط أولويتهم High وبيبدأوا مع بعض بعد الـ HTML على طول. ومفيش تحذير «preloaded but not used» في الكونسول، ومفيش فرق في الشكل بين الصفحتين على 412 و 1366.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>فوق: رحلات منطاد وقت الشروق</title>
  <link rel="icon" href="images/logo.svg">

  <!-- 1. the one font of the first screen: the bold Cairo of the headline -->
  <link rel="preload" href="fonts/cairo-700.woff2" as="font" type="font/woff2" crossorigin>

  <!-- 2. the css of the first screen, in the page itself: nothing to wait for before the first paint -->
  <style>
    @font-face { font-family: "Cairo"; src: url("fonts/cairo-700.woff2") format("woff2"); font-weight: 700; font-display: swap; }
    @font-face { font-family: "Cairo wait"; src: local("Segoe UI Bold"); font-weight: 700; size-adjust: 106.4%; }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; background: #fff8ec; color: #1d2b3a; font: 1.1rem/1.75 system-ui, "Segoe UI", Tahoma, sans-serif; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); }
    .brand { display: flex; align-items: center; gap: 0.5rem; color: inherit; font: 700 1.6rem/1.4 "Cairo", "Cairo wait", sans-serif; text-decoration: none; }
    .top nav { display: flex; gap: clamp(0.75rem, 2vw, 1.75rem); }
    .top nav a { padding-block: 0.3rem; color: inherit; font-weight: 700; text-decoration: none; }
    .hero__photo { display: block; width: 100%; height: auto; }
    .hero__text { padding: 1.25rem clamp(1rem, 4vw, 3rem) 2rem; }
    .hero h1 { margin: 0; font: 700 clamp(2.6rem, 1rem + 6.4vw, 6.4rem)/1.25 "Cairo", "Cairo wait", sans-serif; text-wrap: balance; }
    .hero p { margin: 0.5rem 0 1.25rem; max-width: 27rem; font-size: 1.2rem; }
    .button { display: inline-block; padding: 0.7rem 1.6rem; background: #c93a22; color: #fff; font-weight: 700; text-decoration: none; }
    @media (min-width: 56rem) {
      .hero { display: grid; }
      .hero > * { grid-area: 1 / 1; }
      .hero__photo { height: min(62.5vw, calc(100vh - 4rem)); object-fit: cover; }
      .hero__text { width: 50%; padding-block-start: 4vw; }
    }
  </style>

  <!-- 3. the rest of the css: a "print" file doesn't hold the paint, and it turns into a normal one when it arrives -->
  <link rel="stylesheet" href="css/rest.css" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="css/rest.css"></noscript>

  <!-- 4. the script: after the HTML is read, never in its way -->
  <script src="js/app.js" defer></script>
</head>
<body>
  <header class="top">
    <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="44" height="44"> فوق</a>
    <nav aria-label="الموقع"><a href="#rides">الرحلات</a><a href="#day">يوم الرحلة</a><a href="#ask">أسئلة</a></nav>
  </header>
  <main id="top">
    <section class="hero">
      <!-- the biggest thing on the screen: three widths to choose from, asked for early, never lazy -->
      <img class="hero__photo" src="images/hero-960.webp"
           srcset="images/hero-480.webp 480w, images/hero-960.webp 960w, images/hero-1600.webp 1600w" sizes="100vw"
           width="1600" height="1000" fetchpriority="high" alt="مناطيد ملوّنة طايرة فوق غيطان ومعبد ونهر وقت الشروق">
      <div class="hero__text">
        <h1>الشروق من فوق</h1>
        <p>٤٥ دقيقة في الهوا، والأرض كلها غيطان ومعابد. الفطار علينا لما ننزل.</p>
        <a class="button" href="#rides">شوف الرحلات</a>
      </div>
    </section>

    <section class="rides" id="rides" aria-labelledby="rides-title">
      <h2 id="rides-title">تلات سكك في السما</h2>
      <ul>
        <li><img src="images/ride-dawn-640.webp" width="640" height="400" loading="lazy" alt="منطاد فوق الغيطان والشمس طالعة"><h3>الشروق</h3><p>بنطير ٥:٤٥ الصبح. الشمس بتطلع وانت على ٣٠٠ متر.</p><b>١٨٥٠ ج</b></li>
        <li><img src="images/ride-nile-640.webp" width="640" height="400" loading="lazy" alt="منطاد فوق النهر ومركب بشراع"><h3>خط النهر</h3><p>واطيين وهاديين فوق المية، والمراكب تحتنا.</p><b>٢١٠٠ ج</b></li>
        <li><img src="images/ride-temple-640.webp" width="640" height="400" loading="lazy" alt="منطاد جنب صف عواميد معبد"><h3>العواميد</h3><p>لفّة حوالين المعبد قبل ما يفتح للزوار.</p><b>٢٤٠٠ ج</b></li>
      </ul>
    </section>

    <section class="day" id="day" aria-labelledby="day-title">
      <h2 id="day-title">يوم الرحلة، بالدقيقة</h2>
      <ol>
        <li><time datetime="04:30">٤:٣٠</time> العربية قدام باب الفندق.</li>
        <li><time datetime="05:10">٥:١٠</time> شاي سخن، والمنطاد بيتنفخ قدامك.</li>
        <li><time datetime="05:45">٥:٤٥</time> الأرض بتبعد. من غير صوت غير النار.</li>
        <li><time datetime="06:30">٦:٣٠</time> بننزل في غيط، والفطار مستني.</li>
      </ol>
    </section>

    <section class="ask" id="ask" aria-labelledby="ask-title">
      <h2 id="ask-title">قبل ما تسأل</h2>
      <details><summary>لو الهوا شديد؟</summary><p>مبنطيرش. بتختار يوم تاني، أو فلوسك بترجع كلها.</p></details>
      <details><summary>الأطفال؟</summary><p>من ٧ سنين، ولازم طولهم يعدّي متر وربع عشان يشوفوا من السلة.</p></details>
      <details><summary>ألبس إيه؟</summary><p>جزمة مقفولة وجاكت خفيف. فوق أبرد من تحت بـ ٤ درجات.</p></details>
    </section>
  </main>
  <footer class="end"><p>فوق، شركة متخيلة. <a href="#top">ارجع لأول الصفحة</a></p></footer>
</body>
</html>
~~~

~~~css css/rest.css
/* everything under the first screen, and the states nobody needs in the first second */
.top nav a:hover { text-decoration: underline; text-underline-offset: 0.35em; }
.button:hover { background: #a92d18; }
:focus-visible { outline: 3px solid #1d2b3a; outline-offset: 3px; }
h2 { margin: 0 0 1.5rem; font: 700 clamp(1.9rem, 1.3rem + 2.4vw, 3rem)/1.35 "Cairo", "Cairo wait", sans-serif; }

.rides, .ask { padding: 3.5rem clamp(1rem, 4vw, 3rem); }
.rides ul { display: grid; gap: 2.5rem 1.5rem; margin: 0; padding: 0; list-style: none; }
.rides img { display: block; width: 100%; height: auto; border-radius: 0 0 50% 50% / 0 0 18% 18%; }
.rides h3 { margin: 0.9rem 0 0; font-size: 1.5rem; }
.rides p { margin: 0.15rem 0 0.35rem; }
.rides b { font-size: 1.2rem; color: #a92d18; }
@media (min-width: 48rem) {
  .rides ul { grid-template-columns: 1.4fr 1fr 1fr; align-items: end; }
}

.day { padding: 3.5rem clamp(1rem, 4vw, 3rem); background: #1f6675; color: #fff8ec; }
.day ol { margin: 0; padding: 0; list-style: none; }
.day li { display: flex; align-items: baseline; gap: 1.5rem; padding: 0.8rem 0; border-block-start: 1px solid #6aa3ad; font-size: 1.2rem; }
.day time { min-width: 4.5rem; color: #ffc93c; font: 700 1.9rem/1.3 "Cairo", "Cairo wait", sans-serif; }

.ask details { max-width: 46rem; border-block-end: 2px solid #1d2b3a; }
.ask summary { padding: 0.9rem 0; font-size: 1.25rem; font-weight: 700; cursor: pointer; }
.ask p { margin: 0 0 1.1rem; }

.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); background: #1d2b3a; color: #fff8ec; }
.end p { margin: 0; }
.end a { color: inherit; }
~~~

~~~view 760 700 الصفحة (الصور هنا svg، والكلام بخط الجهاز)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>فوق: رحلات منطاد وقت الشروق</title>
  <link rel="icon" href="images/logo.svg">

  <!-- 2. the css of the first screen, in the page itself: nothing to wait for before the first paint -->
  <style>
    @font-face { font-family: "Cairo wait"; src: local("Segoe UI Bold"); font-weight: 700; size-adjust: 106.4%; }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; background: #fff8ec; color: #1d2b3a; font: 1.1rem/1.75 system-ui, "Segoe UI", Tahoma, sans-serif; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); }
    .brand { display: flex; align-items: center; gap: 0.5rem; color: inherit; font: 700 1.6rem/1.4 "Cairo", "Cairo wait", sans-serif; text-decoration: none; }
    .top nav { display: flex; gap: clamp(0.75rem, 2vw, 1.75rem); }
    .top nav a { padding-block: 0.3rem; color: inherit; font-weight: 700; text-decoration: none; }
    .hero__photo { display: block; width: 100%; height: auto; }
    .hero__text { padding: 1.25rem clamp(1rem, 4vw, 3rem) 2rem; }
    .hero h1 { margin: 0; font: 700 clamp(2.6rem, 1rem + 6.4vw, 6.4rem)/1.25 "Cairo", "Cairo wait", sans-serif; text-wrap: balance; }
    .hero p { margin: 0.5rem 0 1.25rem; max-width: 27rem; font-size: 1.2rem; }
    .button { display: inline-block; padding: 0.7rem 1.6rem; background: #c93a22; color: #fff; font-weight: 700; text-decoration: none; }
    @media (min-width: 56rem) {
      .hero { display: grid; }
      .hero > * { grid-area: 1 / 1; }
      .hero__photo { height: min(62.5vw, calc(100vh - 4rem)); object-fit: cover; }
      .hero__text { width: 50%; padding-block-start: 4vw; }
    }
  </style>

  <!-- 3. the rest of the css: a "print" file doesn't hold the paint, and it turns into a normal one when it arrives -->
  <style>
/* everything under the first screen, and the states nobody needs in the first second */
.top nav a:hover { text-decoration: underline; text-underline-offset: 0.35em; }
.button:hover { background: #a92d18; }
:focus-visible { outline: 3px solid #1d2b3a; outline-offset: 3px; }
h2 { margin: 0 0 1.5rem; font: 700 clamp(1.9rem, 1.3rem + 2.4vw, 3rem)/1.35 "Cairo", "Cairo wait", sans-serif; }

.rides, .ask { padding: 3.5rem clamp(1rem, 4vw, 3rem); }
.rides ul { display: grid; gap: 2.5rem 1.5rem; margin: 0; padding: 0; list-style: none; }
.rides img { display: block; width: 100%; height: auto; border-radius: 0 0 50% 50% / 0 0 18% 18%; }
.rides h3 { margin: 0.9rem 0 0; font-size: 1.5rem; }
.rides p { margin: 0.15rem 0 0.35rem; }
.rides b { font-size: 1.2rem; color: #a92d18; }
@media (min-width: 48rem) {
  .rides ul { grid-template-columns: 1.4fr 1fr 1fr; align-items: end; }
}

.day { padding: 3.5rem clamp(1rem, 4vw, 3rem); background: #1f6675; color: #fff8ec; }
.day ol { margin: 0; padding: 0; list-style: none; }
.day li { display: flex; align-items: baseline; gap: 1.5rem; padding: 0.8rem 0; border-block-start: 1px solid #6aa3ad; font-size: 1.2rem; }
.day time { min-width: 4.5rem; color: #ffc93c; font: 700 1.9rem/1.3 "Cairo", "Cairo wait", sans-serif; }

.ask details { max-width: 46rem; border-block-end: 2px solid #1d2b3a; }
.ask summary { padding: 0.9rem 0; font-size: 1.25rem; font-weight: 700; cursor: pointer; }
.ask p { margin: 0 0 1.1rem; }

.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); background: #1d2b3a; color: #fff8ec; }
.end p { margin: 0; }
.end a { color: inherit; }
  </style>
  <noscript><link rel="stylesheet" href="css/rest.css"></noscript>

  <!-- 4. the script: after the HTML is read, never in its way -->
  <script src="js/app.js" defer></script>
</head>
<body>
  <header class="top">
    <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="44" height="44"> فوق</a>
    <nav aria-label="الموقع"><a href="#rides">الرحلات</a><a href="#day">يوم الرحلة</a><a href="#ask">أسئلة</a></nav>
  </header>
  <main id="top">
    <section class="hero">
      <!-- the biggest thing on the screen: three widths to choose from, asked for early, never lazy -->
      <img class="hero__photo" src="art/hero.svg"
           width="1600" height="1000" fetchpriority="high" alt="مناطيد ملوّنة طايرة فوق غيطان ومعبد ونهر وقت الشروق">
      <div class="hero__text">
        <h1>الشروق من فوق</h1>
        <p>٤٥ دقيقة في الهوا، والأرض كلها غيطان ومعابد. الفطار علينا لما ننزل.</p>
        <a class="button" href="#rides">شوف الرحلات</a>
      </div>
    </section>

    <section class="rides" id="rides" aria-labelledby="rides-title">
      <h2 id="rides-title">تلات سكك في السما</h2>
      <ul>
        <li><img src="art/ride-dawn.svg" width="640" height="400" loading="lazy" alt="منطاد فوق الغيطان والشمس طالعة"><h3>الشروق</h3><p>بنطير ٥:٤٥ الصبح. الشمس بتطلع وانت على ٣٠٠ متر.</p><b>١٨٥٠ ج</b></li>
        <li><img src="art/ride-nile.svg" width="640" height="400" loading="lazy" alt="منطاد فوق النهر ومركب بشراع"><h3>خط النهر</h3><p>واطيين وهاديين فوق المية، والمراكب تحتنا.</p><b>٢١٠٠ ج</b></li>
        <li><img src="art/ride-temple.svg" width="640" height="400" loading="lazy" alt="منطاد جنب صف عواميد معبد"><h3>العواميد</h3><p>لفّة حوالين المعبد قبل ما يفتح للزوار.</p><b>٢٤٠٠ ج</b></li>
      </ul>
    </section>

    <section class="day" id="day" aria-labelledby="day-title">
      <h2 id="day-title">يوم الرحلة، بالدقيقة</h2>
      <ol>
        <li><time datetime="04:30">٤:٣٠</time> العربية قدام باب الفندق.</li>
        <li><time datetime="05:10">٥:١٠</time> شاي سخن، والمنطاد بيتنفخ قدامك.</li>
        <li><time datetime="05:45">٥:٤٥</time> الأرض بتبعد. من غير صوت غير النار.</li>
        <li><time datetime="06:30">٦:٣٠</time> بننزل في غيط، والفطار مستني.</li>
      </ol>
    </section>

    <section class="ask" id="ask" aria-labelledby="ask-title">
      <h2 id="ask-title">قبل ما تسأل</h2>
      <details><summary>لو الهوا شديد؟</summary><p>مبنطيرش. بتختار يوم تاني، أو فلوسك بترجع كلها.</p></details>
      <details><summary>الأطفال؟</summary><p>من ٧ سنين، ولازم طولهم يعدّي متر وربع عشان يشوفوا من السلة.</p></details>
      <details><summary>ألبس إيه؟</summary><p>جزمة مقفولة وجاكت خفيف. فوق أبرد من تحت بـ ٤ درجات.</p></details>
    </section>
  </main>
  <footer class="end"><p>فوق، شركة متخيلة. <a href="#top">ارجع لأول الصفحة</a></p></footer>
</body>
</html>
~~~

**هتشوف إيه:** مناطيد مخططة طايرة فوق غيطان ومعبد ونهر والشمس طالعة، وعليها «الشروق من فوق» وزرار أحمر. وتحت: تلات رحلات صورهم مقوّسة من تحت زي بطن المنطاد، ويوم الرحلة بالدقيقة، وأسئلة. الصفحتين شكلهم واحد، والفرق كله في الترتيب اللي الحاجات بتوصل بيه.

**الـ [[<head>]] بالترتيب:**

1. **preload للخط:** المتصفح بيعرف إن فيه خط بعد ما يقرا الـ CSS ويلاقي كلام محتاجه. السطر ده بيقوله من الأول. و [[crossorigin]] لازم، من غيره الخط بينزل مرتين.
2. **CSS أول شاشة جوه الصفحة:** أول ما الـ HTML يوصل المتصفح يقدر يرسم، من غير ما يستنى ملف تاني.
3. **الباقي [[media="print"]]:** ملف الطباعة مبيوقفش الرسم. ولما يوصل [[onload]] بيقلبه [[all]]. و [[<noscript>]] للي الـ JavaScript مقفول عنده.
4. **[[defer]]:** السكربت بينزل في الخلفية ويشتغل بعد ما الـ HTML يتقري.

**الصورة:** [[srcset]] و [[sizes="100vw"]] خلّوا موبايل 412 ياخد [[hero-480.webp]] بـ 20KB بدل 129KB. و [[fetchpriority="high"]] بيقول «دي أهم صورة». و [[loading="lazy"]] على الهيرو أغلى غلطة في الصفحة: المتصفح بيأجّل الصورة لحد ما يخلّص الـ CSS والـ layout ويتأكد إنها باينة.

~~~text node tools/measure.mjs (Slow 4G، معالج أبطأ ٤ مرات، شاشة 412)
== before.html
   before.html           VeryHigh          0 to   602ms  4KB
   all.css               VeryHigh        614 to  1225ms  3KB
   app.js                High            615 to  1213ms  0KB
   cairo-700.woff2       VeryHigh       1291 to  1936ms  12KB
   hero-1600.webp        Low > High     1903 to  3645ms  130KB
   LCP: 3596ms IMG | 3768ms IMG | 3520ms IMG
== index.html
   index.html            VeryHigh          0 to   613ms  6KB
   cairo-700.woff2       High            618 to  1357ms  12KB
   app.js                Low             622 to  1204ms  0KB
   hero-480.webp         High            625 to  1419ms  21KB
   rest.css              VeryLow         657 to  1281ms  2KB
   LCP: 1572ms IMG | 1984ms IMG | 1640ms IMG
~~~

**قبل وبعد (شاشة 412):**

|  | before.html | index.html |
|---|---|---|
| الهيرو بدأ ينزل | 1903ms | 625ms |
| حجم الهيرو | 130KB | 21KB |
| LCP الحقيقي، ٣ مرات | 3596 و 3768 و 3520ms | 1572 و 1984 و 1640ms |
| LCP في Lighthouse | 1.4 لـ 2.0 s | 1.5 s |
| درجة Lighthouse | 99 و 99 و 100 | 100 و 95 و 99 |

**اقرا جدول الـ network من فوق لتحت:** في «بعد» الهيرو والخط بدأوا مع بعض بعد الـ HTML على طول، و [[rest.css]] نزل بأولوية VeryLow. في «قبل» الهيرو استنى الـ CSS والسكربت، وبعدها نزل الملف الكبير على شاشة صغيرة.

**Lighthouse إدّى البطيئة 99!** Lighthouse على Mobile بيفتح الصفحة بسرعة عادية و**يحسب** هتاخد قد إيه على شبكة بطيئة. و [[measure.mjs]] بيبطّأ الشبكة فعلًا زي DevTools. هنا الاتنين قالوا كلام مختلف: تقريبًا نفس الدرجة، والقارئ على شبكة بطيئة بيستنى ضعف الوقت. صدّق اللي اتقاس على الشبكة البطيئة، وخد من Lighthouse الأسباب مش الثواني.

**متعملش preload لكل حاجة:** كل preload بياخد من نصيب الهيرو في الشبكة. هنا واحد بس: الخط العريض بتاع العنوان. وكلام الفقرات بخط الجهاز، فمفيش خط تاني أصلًا.` },
        { lvl: "متوسط",
          dir: "products",
          t: R`رف فيه ٢٠٠٠ منتج بيعمل scroll ناعم`,
          pic: "products",
          what: R`«إبرة»: محل أسطوانات (متخيل)، و ٢٠٠٠ أسطوانة على رف واحد في صفحة واحدة، من غير صفحات ولا «حمّل كمان». [[before.html]] بتطلب ٢٠٠٠ صورة وبتحسب مكان ٢٠٠٠ كارت قبل ما توريك أول واحد. اعمل [[index.html]] بنفس الشكل: اللي بعيد عن الشاشة المتصفح ميشتغلش عليه، والـ scrollbar ميتنططش. وقيس قبل وبعد. بيجمع دروس الوحدة.`,
          tree: R`products/ | فولدر المشروع. جوه perf-lab
  index.html | الرف السريع. بيعمله pages.mjs
  before.html | الرف البطيء. بيعمله pages.mjs
  no-size.html | نسخة للتعلّم: من غير مقاس محجوز. بيعملها pages.mjs | تلات صفحات من سكربت واحد، فالـ ٢٠٠٠ كارت واحد بالظبط، والفرق في السطور اللي بتجربها بس
  css/ | الشكل لوحده، والسرعة لوحدها
    shop.css | شكل المحل، ومشترك بين التلاتة. جاهز
    fast.css | سطرين السرعة. انت اللي بتكتبه
    no-size.css | نفس الفكرة من غير المقاس. انت اللي بتكتبه
  js/ | السكربت
    cart.js | عدّاد السلة: listener واحد لـ ٢٠٠٠ زرار. جاهز
  art/ | ٤٠ غلاف أسطوانة، من cover-00.svg لـ cover-39.svg. جاهزين
  images/ | الأغلفة WebP بعرض 300، بيعملها photos.mjs
    deck.svg | البيك أب. جاهز
    logo.svg | اللوجو. جاهز
  photos.json | الأربعين غلاف. جاهز
  tools/ | الأدوات. شغالة على جهازك انت، ومبتترفعش مع الموقع | الصفحة نفسها مبتحتاجش ولا أداة. لو حطيتهم جنب ملفات الموقع هتتلخبط ومش هتعرف ترفع إيه
    serve.mjs | سيرفر صغير على 8817
    lab.mjs | Chrome بطيء: شبكة Slow 4G ومعالج أبطأ ٤ مرات
    pages.mjs | بيكتب صفحات الرف. فيه before.html بس، وانت بتضيف نسخك
    measure.mjs | كل نسخة على الكمبيوتر والموبايل: أول رسم، وشغل الرسم، وعدد الصور، وطول الصفحة
    photos.mjs | بيحوّل الرسومات اللي في art لصور WebP، ويجيب الخط`,
          ready: R`شكل المحل، والأربعين غلاف، والسكربت اللي بيكتب الصفحات. دي الملفات لو عايز تقراها:

~~~js tools/pages.mjs
// node tools/pages.mjs : writes the shop, the same 2000 records in every version
import fs from "node:fs";

const versions = [
  { file: "before.html", css: ["css/shop.css"], img: "" },
  // your versions go here
];

const titles = ["آخر ميكروباص", "سطوح بيتنا", "نص ليل", "الكهربا قطعت", "شارع ١٢", "قهوة سادة", "موجة طويلة", "صيف ٨٤", "المحطة الجاية", "برد يناير", "عجلة من غير فرامل", "ترعة ونجمة", "كاسيت أزرق"];
const bands = ["ولاد الترعة", "فرقة السطوح", "نغمة سادة", "رباعي المنيل", "الموجة القصيرة", "سلمى والجيران", "تلات أوتار"];
const kinds = ["مقسوم", "جاز", "فانك", "شرقي", "إلكتروني"];
const ar = (n, plain) => n.toLocaleString("ar-EG", { useGrouping: !plain });

// "?n=" makes every cover a request of its own, like 2000 different photos
const record = (i, img) => $__bt<li class="record"$__{i % 500 === 0 ? $__bt id="r$__{i}"$__bt : ""}><img src="images/cover-$__{String(i % 40).padStart(2, "0")}-300.webp?n=$__{i}" alt=""$__{img}>$__bt +
  $__bt<h2>$__{titles[i % 13]}</h2><p>$__{bands[i % 7]} · $__{kinds[i % 5]} · $__{ar(1968 + (i * 11) % 57, true)}</p><div class="buy"><b>$__{ar(180 + (i * 37) % 640)} ج</b><button type="button">للسلة</button></div></li>$__bt;

for (const v of versions) {
  fs.writeFileSync(v.file, $__bt<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إبرة: ٢٠٠٠ أسطوانة على الرف</title>
  <link rel="icon" href="images/logo.svg">
$__{v.css.map(file => $__bt  <link rel="stylesheet" href="$__{file}">$__bt).join("\n")}
  <script src="js/cart.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="42" height="42"> إبرة</p>
    <p class="cart">السلة <output>٠</output></p>
  </header>
  <main>
    <section class="hero">
      <div>
        <h1>٢٠٠٠ أسطوانة على رف واحد</h1>
        <p>كل اللي عندنا في صفحة واحدة. انزل على مهلك، أو نط لنص الرف.</p>
        <nav class="jump" aria-label="نط في الرف">$__{[0, 500, 1000, 1500].map(i => $__bt<a href="#r$__{i}">من $__{ar(i + 1)}</a>$__bt).join("")}</nav>
      </div>
      <img src="images/deck.svg" alt="بيك أب شغال وعليه أسطوانة" width="900" height="360">
    </section>
    <ul class="shelf">
$__{Array.from({ length: 2000 }, (_, i) => record(i, v.img)).join("\n")}
    </ul>
  </main>
</body>
</html>
$__bt);
  console.log(v.file, Math.round(fs.statSync(v.file).size / 1024) + "KB");
}
~~~

~~~css css/shop.css
/* «إبرة»: the look of the shop. Ready, nothing to change here */
*, *::before, *::after { box-sizing: border-box; }
html { scroll-padding-block-start: 5rem; }
body { margin: 0; background: #dde4e0; color: #17191a; font: 1rem/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
:focus-visible { outline: 3px solid #b32f10; outline-offset: 3px; }

.top { position: sticky; inset-block-start: 0; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); background: #17191a; color: #fff; }
.brand { display: flex; align-items: center; gap: 0.6rem; margin: 0; font-size: 1.5rem; font-weight: 800; }
.brand img { padding: 3px; border-radius: 50%; background: #dde4e0; }
.cart { margin: 0; font-weight: 700; }
.cart output { display: inline-block; min-width: 2rem; padding: 0 0.5rem; background: #f0512c; color: #17191a; text-align: center; }

.hero { display: grid; align-items: end; gap: 1rem 3rem; padding: 2rem clamp(1rem, 4vw, 3rem) 0; background: #f6e7c8; overflow: hidden; }
.hero h1 { margin: 0; font-size: clamp(2.4rem, 1rem + 5vw, 5rem); font-weight: 900; line-height: 1.2; }
.hero p { margin: 0.5rem 0 1rem; max-width: 30rem; font-size: 1.15rem; }
.hero img { display: block; width: 100%; height: auto; }
.jump { display: flex; flex-wrap: wrap; gap: 0.5rem; padding-block-end: 2rem; }
.jump a { padding: 0.3rem 0.9rem; border: 2px solid #17191a; color: inherit; font-weight: 700; text-decoration: none; }
.jump a:hover { background: #17191a; color: #f6e7c8; }
@media (min-width: 56rem) { .hero { grid-template-columns: 1fr 1fr; } }

.shelf { display: grid; grid-template-columns: repeat(auto-fill, 12.5rem); justify-content: space-between; gap: 2rem 1.25rem; margin: 0; padding: 2rem clamp(1rem, 4vw, 3rem) 4rem; list-style: none; }
.record { position: relative; }
.record img { position: relative; display: block; width: calc(100% - 2rem); height: auto; }
.record::before { content: ""; position: absolute; inset-block-start: 0.4rem; inset-inline-end: 0; width: calc(100% - 2.8rem); aspect-ratio: 1; border-radius: 50%; background: radial-gradient(#f0512c 0 17%, #17191a 18% 40%, #3b403e 41% 42%, #17191a 43% 52%, #3b403e 53% 54%, #17191a 55%); }
.record h2 { overflow: hidden; margin: 0.6rem 0 0; font-size: 1.1rem; line-height: 1.5; text-overflow: ellipsis; white-space: nowrap; }
.record p { overflow: hidden; margin: 0; text-overflow: ellipsis; white-space: nowrap; }
.buy { display: flex; align-items: center; justify-content: space-between; margin-block-start: 0.4rem; }
.buy b { font-size: 1.1rem; }
.buy button { padding: 0.35rem 0.9rem; border: 0; background: #17191a; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.buy button:hover { background: #b32f10; }
@media (max-width: 30rem) { .shelf { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
~~~

~~~js js/cart.js
// one listener for 2000 buttons
let count = 0;
document.addEventListener("click", e => {
  if (e.target.closest(".buy button")) document.querySelector(".cart output").textContent = (++count).toLocaleString("ar-EG");
});
~~~

~~~json photos.json
{"pictures":[
  {"art":"cover-00","widths":[300]},
  {"art":"cover-01","widths":[300]},
  {"art":"cover-02","widths":[300]},
  {"art":"cover-03","widths":[300]},
  {"art":"cover-04","widths":[300]},
  {"art":"cover-05","widths":[300]},
  {"art":"cover-06","widths":[300]},
  {"art":"cover-07","widths":[300]},
  {"art":"cover-08","widths":[300]},
  {"art":"cover-09","widths":[300]},
  {"art":"cover-10","widths":[300]},
  {"art":"cover-11","widths":[300]},
  {"art":"cover-12","widths":[300]},
  {"art":"cover-13","widths":[300]},
  {"art":"cover-14","widths":[300]},
  {"art":"cover-15","widths":[300]},
  {"art":"cover-16","widths":[300]},
  {"art":"cover-17","widths":[300]},
  {"art":"cover-18","widths":[300]},
  {"art":"cover-19","widths":[300]},
  {"art":"cover-20","widths":[300]},
  {"art":"cover-21","widths":[300]},
  {"art":"cover-22","widths":[300]},
  {"art":"cover-23","widths":[300]},
  {"art":"cover-24","widths":[300]},
  {"art":"cover-25","widths":[300]},
  {"art":"cover-26","widths":[300]},
  {"art":"cover-27","widths":[300]},
  {"art":"cover-28","widths":[300]},
  {"art":"cover-29","widths":[300]},
  {"art":"cover-30","widths":[300]},
  {"art":"cover-31","widths":[300]},
  {"art":"cover-32","widths":[300]},
  {"art":"cover-33","widths":[300]},
  {"art":"cover-34","widths":[300]},
  {"art":"cover-35","widths":[300]},
  {"art":"cover-36","widths":[300]},
  {"art":"cover-37","widths":[300]},
  {"art":"cover-38","widths":[300]},
  {"art":"cover-39","widths":[300]}
]}
~~~

~~~js tools/serve.mjs
// node tools/serve.mjs : this folder on http://localhost:8817 (a small static server, no packages)
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

export const PORT = 8817;
export const start = () => new Promise((resolve, reject) => {
  const server = http.createServer(async (req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root + path.sep && !file.startsWith(root + path.sep)) return res.writeHead(403).end();   // no ../ out of the folder
    if (file.endsWith(path.sep)) file += "index.html";
    try {
      const body = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.once("error", reject);
  server.listen(PORT, () => resolve(server));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await start();
  console.log("http://localhost:" + PORT);
}
~~~

~~~js tools/lab.mjs
// what every measuring script here needs: the server, a slow Chrome, and a recorder of layout shifts
import { chromium } from "playwright-core";
import { start, PORT } from "./serve.mjs";

export const URL_ = "http://127.0.0.1:" + PORT + "/";

// DevTools › Network › "Slow 4G" (the numbers Chrome uses for it)
const SLOW_4G = { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8 * 0.9, uploadThroughput: (750 * 1000) / 8 * 0.9 };

// starts the server and the browser, runs your measuring, then closes both
export async function lab(measure) {
  const server = await start().catch(e => { if (e.code === "EADDRINUSE") return null; throw e; });   // null: serve.mjs is already open in another terminal
  // --no-proxy-server: Chrome on Windows looks for a proxy first, and that alone is ~0.8s of every first request
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  try { await measure(browser); } finally { await browser.close(); server?.closeAllConnections(); server?.close(); }
}

// a new page with an empty cache, a slow CPU and (unless net is null) a slow network
export async function slowPage(browser, { width = 412, height = 823, cpu = 4, net = SLOW_4G } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (net) await cdp.send("Network.emulateNetworkConditions", net);
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  return { context, page, cdp };
}

// writes down every layout shift, and what moved, from the first moment of the page
export const recordShifts = page => page.addInitScript(() => {
  window.__shifts = [];
  const nameOf = node => !node ? "?" : node.nodeType === 3 ? "text" : node.nodeName.toLowerCase() + (node.classList?.[0] ? "." + node.classList[0] : "");
  new PerformanceObserver(list => {
    for (const e of list.getEntries()) if (!e.hadRecentInput)
      window.__shifts.push({ at: Math.round(e.startTime), value: Number(e.value.toFixed(4)), moved: e.sources.map(s => nameOf(s.node)).join(" ") });
  }).observe({ type: "layout-shift", buffered: true });
});

// down to the end in small steps, like a reader
export async function readThrough(page, steps = 24, by = 300, wait = 200) {
  for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, by); await page.waitForTimeout(wait); }
}
~~~

~~~js tools/measure.mjs
// node tools/measure.mjs : every version on a CPU 4 times slower, wide and phone: first paint, rendering work, pictures, and the page's height
import fs from "node:fs";
import { lab, slowPage, URL_ } from "./lab.mjs";

const WORK = ["UpdateLayoutTree", "Layout", "PrePaint", "Paint", "Layerize"];
const files = ["before.html", "no-size.html", "index.html"].filter(f => fs.existsSync(new URL("../" + f, import.meta.url)));
await lab(async browser => {
  for (const width of [1280, 412]) {
    console.log("== " + width + "px");
    for (const file of files) {
      const { context, page } = await slowPage(browser, { net: null, width, height: 800 });
      await page.addInitScript(() => performance.setResourceTimingBufferSize(5000));       // Chrome keeps only 250 by itself
      await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline"] });
      await page.goto(URL_ + file, { waitUntil: "load", timeout: 120000 });
      await page.waitForTimeout(1500);
      const events = JSON.parse((await browser.stopTracing()).toString()).traceEvents.filter(e => e.ph === "X" && WORK.includes(e.name));
      const ms = list => list.reduce((sum, e) => sum + e.dur / 1000, 0);
      const at = await page.evaluate(() => ({
        paint: Math.round(performance.getEntriesByName("first-contentful-paint")[0].startTime),
        load: Math.round(performance.getEntriesByType("navigation")[0].loadEventEnd),
        covers: performance.getEntriesByType("resource").filter(r => r.name.includes("cover-")).length,
        card: document.querySelector(".record").offsetHeight, over: document.documentElement.scrollWidth - innerWidth,
      }));
      const tall = () => page.evaluate(() => document.documentElement.scrollHeight);
      const heights = [await tall()];
      for (let i = 0; i < 40; i++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(60); heights.push(await tall()); }
      const jump = Math.max(...heights.slice(1).map((h, i) => Math.abs(h - heights[i])));
      console.log(file.padEnd(13) + "| FCP " + at.paint + "ms, load " + at.load + "ms | rendering " + Math.round(ms(events)) + "ms, longest layout " +
        Math.round(Math.max(...events.filter(e => e.name === "Layout").map(e => e.dur / 1000))) + "ms | covers " + at.covers +
        " | page " + Math.min(...heights) + " to " + Math.max(...heights) + "px, biggest jump " + jump + "px | card " + at.card + "px" + (at.over > 0 ? " | TOO WIDE by " + at.over + "px" : ""));
      await context.close();
    }
  }
});
~~~

~~~js tools/photos.mjs
// node tools/photos.mjs : art/*.svg → images/ (real pictures, with the grain of a photo), and the fonts from node_modules → fonts/
// what to make is written in photos.json
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const plan = JSON.parse(fs.readFileSync(path.join(root, "photos.json"), "utf8"));
const kb = file => Math.round(fs.statSync(path.join(root, file)).size / 1024) + "KB";

if (plan.fonts) {
  const cairo = path.dirname(createRequire(import.meta.url).resolve("@fontsource/cairo/package.json"));
  fs.mkdirSync(path.join(root, "fonts"), { recursive: true });
  for (const weight of plan.fonts) {
    fs.copyFileSync(path.join(cairo, "files", $__btcairo-arabic-$__{weight}-normal.woff2$__bt), path.join(root, $__btfonts/cairo-$__{weight}.woff2$__bt));
    console.log($__btfonts/cairo-$__{weight}.woff2$__bt, kb($__btfonts/cairo-$__{weight}.woff2$__bt));
  }
}

fs.mkdirSync(path.join(root, "images"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
const page = await browser.newPage();
for (const { art, name, widths, type = "webp", quality = 0.8, grain = 14 } of plan.pictures) {
  const svg = fs.readFileSync(path.join(root, "art", art + ".svg"), "utf8");
  for (const width of widths) {
    const data = await page.evaluate(async ({ svg, width, type, quality, grain }) => {
      const picture = new Image();
      picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await picture.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width, height: Math.round(width * picture.naturalHeight / picture.naturalWidth) });
      const pen = canvas.getContext("2d");
      pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const px = pen.getImageData(0, 0, canvas.width, canvas.height);
      let seed = 7;                                             // the same grain every time, so the files don't change
      for (let i = 0; i < px.data.length; i += 4) {
        seed = (seed * 48271) % 2147483647;
        const g = (seed / 2147483647 - 0.5) * grain;
        px.data[i] += g; px.data[i + 1] += g; px.data[i + 2] += g;
      }
      pen.putImageData(px, 0, 0);
      return canvas.toDataURL("image/" + type, quality);
    }, { svg, width, type, quality, grain });
    const file = $__btimages/$__{name || art}-$__{width}.$__{type}$__bt;
    fs.writeFileSync(path.join(root, file), Buffer.from(data.split(",")[1], "base64"));
    console.log(file, kb(file));
  }
}
await browser.close();
~~~

~~~svg images/deck.svg
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="360" viewBox="0 0 900 360">
<rect x="20" y="20" width="860" height="400" rx="22" fill="#17191a"/><rect x="20" y="20" width="860" height="400" rx="22" fill="none" stroke="#454b49" stroke-width="4"/>
<circle cx="350" cy="250" r="214" fill="#454b49"/><circle cx="350" cy="250" r="204" fill="#0c0d0e"/><circle cx="350" cy="250" r="190" fill="none" stroke="#2d3130" stroke-width="3"/><circle cx="350" cy="250" r="176" fill="none" stroke="#2d3130" stroke-width="3"/><circle cx="350" cy="250" r="162" fill="none" stroke="#2d3130" stroke-width="3"/><circle cx="350" cy="250" r="148" fill="none" stroke="#2d3130" stroke-width="3"/><circle cx="350" cy="250" r="134" fill="none" stroke="#2d3130" stroke-width="3"/><circle cx="350" cy="250" r="120" fill="none" stroke="#2d3130" stroke-width="3"/><circle cx="350" cy="250" r="106" fill="none" stroke="#2d3130" stroke-width="3"/>
<path d="M350 250L210 112A197 197 0 0 1 268 71z" fill="#fff" opacity=".13"/><path d="M350 250L490 388A197 197 0 0 1 432 429z" fill="#fff" opacity=".13"/>
<circle cx="350" cy="250" r="78" fill="#f0512c"/><path d="M350 172A78 78 0 0 1 428 250H350z" fill="#f6e7c8"/><circle cx="350" cy="250" r="9" fill="#17191a"/>
<circle cx="742" cy="112" r="62" fill="#454b49"/><circle cx="742" cy="112" r="40" fill="#dde4e0"/><path d="M742 112V250Q742 300 690 306L520 326" fill="none" stroke="#dde4e0" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M536 306l-52 6 6 38 52 -8z" fill="#f0512c"/><rect x="722" y="28" width="40" height="38" rx="6" fill="#8a928f"/>
<circle cx="820" cy="250" r="22" fill="#8a928f"/><circle cx="820" cy="320" r="22" fill="#f0512c"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<circle cx="22" cy="26" r="21" fill="#17191a"/><circle cx="22" cy="26" r="13" fill="none" stroke="#6d7371" stroke-width="1.500"/><circle cx="22" cy="26" r="17" fill="none" stroke="#6d7371" stroke-width="1.500"/><circle cx="22" cy="26" r="8" fill="#f0512c"/><circle cx="22" cy="26" r="2" fill="#fff"/><path d="M44 3L38 22L29 31" fill="none" stroke="#f0512c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
~~~

~~~svg art/cover-00.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f6e7c8"/><circle cx="150" cy="128" r="84" fill="#f0512c"/><rect y="140" width="300" height="3" fill="#f6e7c8"/><rect y="157" width="300" height="5.4" fill="#f6e7c8"/><rect y="174" width="300" height="7.8" fill="#f6e7c8"/><rect y="191" width="300" height="10.2" fill="#f6e7c8"/><rect y="208" width="300" height="12.6" fill="#f6e7c8"/><path d="M0 232H300V300H0z" fill="#17191a"/><path d="M0 232L150 210L300 232z" fill="#1f8a86"/>
</svg>
~~~

~~~svg art/cover-01.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#d8412f"/><path d="M-10 70Q60 20 150 70T310 70V90Q220 130 150 88T-10 90z" fill="#ffc531"/><path d="M-10 100Q60 50 150 100T310 100V120Q220 160 150 118T-10 120z" fill="#f7f3e8"/><path d="M-10 130Q60 80 150 130T310 130V150Q220 190 150 148T-10 150z" fill="#22346b"/><path d="M-10 160Q60 110 150 160T310 160V180Q220 220 150 178T-10 180z" fill="#ffc531"/><path d="M-10 190Q60 140 150 190T310 190V210Q220 250 150 208T-10 210z" fill="#f7f3e8"/><path d="M-10 220Q60 170 150 220T310 220V240Q220 280 150 238T-10 240z" fill="#22346b"/><path d="M-10 250Q60 200 150 250T310 250V270Q220 310 150 268T-10 270z" fill="#ffc531"/>
</svg>
~~~

~~~svg art/cover-02.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><rect x="0" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="50" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="100" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="150" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="200" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="250" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="34" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="84" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="184" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="234" y="96" width="32" height="122" fill="#f4b8a8"/><rect width="300" height="96" fill="#12645f"/><circle cx="64" cy="48" r="26" fill="#17191a"/><path d="M110 36H270M110 58H220" stroke="#fbf1df" stroke-width="9"/>
</svg>
~~~

~~~svg art/cover-03.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#23305e"/><path d="M196 40l16 10L176 92z" fill="#ff8a5c"/><path d="M186 78L142 150" stroke="#ff8a5c" stroke-width="15"/><path d="M142 132Q176 132 172 172Q204 196 178 236Q148 280 100 256Q54 230 78 188Q92 166 112 164Q114 134 142 132z" fill="#ffe3b0"/><circle cx="126" cy="200" r="21" fill="#ff8a5c"/><path d="M196 62L112 222" stroke="#7fc4bd" stroke-width="3"/><path d="M96 224L122 238" stroke="#ff8a5c" stroke-width="8"/>
</svg>
~~~

~~~svg art/cover-04.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f6e7c8"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(0 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(75 0) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(150 0) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(225 0) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(0 75) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(75 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(150 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(225 75) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(0 150) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(75 150) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(150 150) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 150) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(0 225) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(75 225) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(150 225) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 225) rotate(270 37.500 37.500)"/>
</svg>
~~~

~~~svg art/cover-05.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#22346b"/><rect x="12" y="228.8" width="16" height="41.2" fill="#ffc531"/><rect x="35.5" y="217.8" width="16" height="52.2" fill="#f7f3e8"/><rect x="59" y="195.3" width="16" height="74.7" fill="#d8412f"/><rect x="82.5" y="168.1" width="16" height="101.9" fill="#ffc531"/><rect x="106" y="53" width="16" height="217" fill="#f7f3e8"/><rect x="129.5" y="100.4" width="16" height="169.6" fill="#d8412f"/><rect x="153" y="89.7" width="16" height="180.3" fill="#ffc531"/><rect x="176.5" y="109.1" width="16" height="160.9" fill="#f7f3e8"/><rect x="200" y="153.5" width="16" height="116.5" fill="#d8412f"/><rect x="223.5" y="151.3" width="16" height="118.7" fill="#ffc531"/><rect x="247" y="165" width="16" height="105" fill="#f7f3e8"/><rect x="270.5" y="117.8" width="16" height="152.2" fill="#d8412f"/><path d="M0 278H300" stroke="#f7f3e8" stroke-width="5"/>
</svg>
~~~

~~~svg art/cover-06.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f4b8a8"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(0 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(30 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(60 150 150)"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(90 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(120 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(150 150 150)"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(180 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(210 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(240 150 150)"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(270 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(300 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(330 150 150)"/><circle cx="150" cy="150" r="46" fill="#fbf1df"/><circle cx="150" cy="150" r="18" fill="#f4b8a8"/>
</svg>
~~~

~~~svg art/cover-07.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#ff8a5c"/><circle cx="210" cy="190" r="140" fill="#23305e"/><circle cx="198" cy="181" r="116" fill="#ffe3b0"/><circle cx="186" cy="172" r="92" fill="#7fc4bd"/><circle cx="174" cy="163" r="68" fill="#23305e"/><circle cx="162" cy="154" r="44" fill="#ffe3b0"/><circle cx="150" cy="145" r="20" fill="#7fc4bd"/>
</svg>
~~~

~~~svg art/cover-08.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f0512c"/><path d="M70 300Q66 226 118 210V178Q84 158 86 108Q92 48 154 46Q214 50 214 112L228 146L212 152Q214 190 184 190L182 210Q236 226 236 300z" fill="#17191a"/><path d="M86 108Q92 48 154 46Q200 48 210 92Q160 82 150 122Q142 150 112 146Q92 138 86 108z" fill="#f6e7c8"/><circle cx="142" cy="122" r="24" fill="#1f8a86"/><circle cx="142" cy="122" r="10" fill="#f6e7c8"/>
</svg>
~~~

~~~svg art/cover-09.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#d8412f"/><circle cx="222" cy="72" r="38" fill="#f7f3e8"/><rect x="-6" y="208.9" width="42" height="91.1" fill="#22346b"/><path d="M4 226.9h8M18 226.9h8" stroke="#f7f3e8" stroke-width="10"/><path d="M4 252.9h8M18 252.9h8" stroke="#f7f3e8" stroke-width="10"/><path d="M4 278.9h8M18 278.9h8" stroke="#f7f3e8" stroke-width="10"/><rect x="38" y="137" width="42" height="163" fill="#ffc531"/><path d="M48 155h8M62 155h8" stroke="#f7f3e8" stroke-width="10"/><path d="M48 181h8M62 181h8" stroke="#f7f3e8" stroke-width="10"/><path d="M48 207h8M62 207h8" stroke="#f7f3e8" stroke-width="10"/><rect x="82" y="119.9" width="42" height="180.1" fill="#22346b"/><path d="M92 137.9h8M106 137.9h8" stroke="#f7f3e8" stroke-width="10"/><path d="M92 163.9h8M106 163.9h8" stroke="#f7f3e8" stroke-width="10"/><path d="M92 189.9h8M106 189.9h8" stroke="#f7f3e8" stroke-width="10"/><rect x="126" y="103.7" width="42" height="196.3" fill="#ffc531"/><path d="M136 121.7h8M150 121.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M136 147.7h8M150 147.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M136 173.7h8M150 173.7h8" stroke="#f7f3e8" stroke-width="10"/><rect x="170" y="95" width="42" height="205" fill="#22346b"/><path d="M180 113h8M194 113h8" stroke="#f7f3e8" stroke-width="10"/><path d="M180 139h8M194 139h8" stroke="#f7f3e8" stroke-width="10"/><path d="M180 165h8M194 165h8" stroke="#f7f3e8" stroke-width="10"/><rect x="214" y="185.6" width="42" height="114.4" fill="#ffc531"/><path d="M224 203.6h8M238 203.6h8" stroke="#f7f3e8" stroke-width="10"/><path d="M224 229.6h8M238 229.6h8" stroke="#f7f3e8" stroke-width="10"/><path d="M224 255.6h8M238 255.6h8" stroke="#f7f3e8" stroke-width="10"/><rect x="258" y="138.6" width="42" height="161.4" fill="#22346b"/><path d="M268 156.6h8M282 156.6h8" stroke="#f7f3e8" stroke-width="10"/><path d="M268 182.6h8M282 182.6h8" stroke="#f7f3e8" stroke-width="10"/><path d="M268 208.6h8M282 208.6h8" stroke="#f7f3e8" stroke-width="10"/>
</svg>
~~~

~~~svg art/cover-10.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#ff8a5c"/><circle cx="210" cy="190" r="140" fill="#23305e"/><circle cx="198" cy="181" r="116" fill="#ffe3b0"/><circle cx="186" cy="172" r="92" fill="#7fc4bd"/><circle cx="174" cy="163" r="68" fill="#23305e"/><circle cx="162" cy="154" r="44" fill="#ffe3b0"/><circle cx="150" cy="145" r="20" fill="#7fc4bd"/>
</svg>
~~~

~~~svg art/cover-11.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f0512c"/><path d="M70 300Q66 226 118 210V178Q84 158 86 108Q92 48 154 46Q214 50 214 112L228 146L212 152Q214 190 184 190L182 210Q236 226 236 300z" fill="#17191a"/><path d="M86 108Q92 48 154 46Q200 48 210 92Q160 82 150 122Q142 150 112 146Q92 138 86 108z" fill="#f6e7c8"/><circle cx="142" cy="122" r="24" fill="#1f8a86"/><circle cx="142" cy="122" r="10" fill="#f6e7c8"/>
</svg>
~~~

~~~svg art/cover-12.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#d8412f"/><circle cx="222" cy="72" r="38" fill="#f7f3e8"/><rect x="-6" y="208.7" width="42" height="91.3" fill="#22346b"/><path d="M4 226.7h8M18 226.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M4 252.7h8M18 252.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M4 278.7h8M18 278.7h8" stroke="#f7f3e8" stroke-width="10"/><rect x="38" y="148.1" width="42" height="151.9" fill="#ffc531"/><path d="M48 166.1h8M62 166.1h8" stroke="#f7f3e8" stroke-width="10"/><path d="M48 192.1h8M62 192.1h8" stroke="#f7f3e8" stroke-width="10"/><path d="M48 218.1h8M62 218.1h8" stroke="#f7f3e8" stroke-width="10"/><rect x="82" y="128.8" width="42" height="171.2" fill="#22346b"/><path d="M92 146.8h8M106 146.8h8" stroke="#f7f3e8" stroke-width="10"/><path d="M92 172.8h8M106 172.8h8" stroke="#f7f3e8" stroke-width="10"/><path d="M92 198.8h8M106 198.8h8" stroke="#f7f3e8" stroke-width="10"/><rect x="126" y="113.3" width="42" height="186.7" fill="#ffc531"/><path d="M136 131.3h8M150 131.3h8" stroke="#f7f3e8" stroke-width="10"/><path d="M136 157.3h8M150 157.3h8" stroke="#f7f3e8" stroke-width="10"/><path d="M136 183.3h8M150 183.3h8" stroke="#f7f3e8" stroke-width="10"/><rect x="170" y="92.7" width="42" height="207.3" fill="#22346b"/><path d="M180 110.7h8M194 110.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M180 136.7h8M194 136.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M180 162.7h8M194 162.7h8" stroke="#f7f3e8" stroke-width="10"/><rect x="214" y="108.6" width="42" height="191.4" fill="#ffc531"/><path d="M224 126.6h8M238 126.6h8" stroke="#f7f3e8" stroke-width="10"/><path d="M224 152.6h8M238 152.6h8" stroke="#f7f3e8" stroke-width="10"/><path d="M224 178.6h8M238 178.6h8" stroke="#f7f3e8" stroke-width="10"/><rect x="258" y="151.5" width="42" height="148.5" fill="#22346b"/><path d="M268 169.5h8M282 169.5h8" stroke="#f7f3e8" stroke-width="10"/><path d="M268 195.5h8M282 195.5h8" stroke="#f7f3e8" stroke-width="10"/><path d="M268 221.5h8M282 221.5h8" stroke="#f7f3e8" stroke-width="10"/>
</svg>
~~~

~~~svg art/cover-13.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><circle cx="150" cy="128" r="84" fill="#12645f"/><rect y="140" width="300" height="3" fill="#fbf1df"/><rect y="157" width="300" height="5.4" fill="#fbf1df"/><rect y="174" width="300" height="7.8" fill="#fbf1df"/><rect y="191" width="300" height="10.2" fill="#fbf1df"/><rect y="208" width="300" height="12.6" fill="#fbf1df"/><path d="M0 232H300V300H0z" fill="#f4b8a8"/><path d="M0 232L150 210L300 232z" fill="#17191a"/>
</svg>
~~~

~~~svg art/cover-14.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#7fc4bd"/><path d="M-10 70Q60 20 150 70T310 70V90Q220 130 150 88T-10 90z" fill="#23305e"/><path d="M-10 100Q60 50 150 100T310 100V120Q220 160 150 118T-10 120z" fill="#ffe3b0"/><path d="M-10 130Q60 80 150 130T310 130V150Q220 190 150 148T-10 150z" fill="#ff8a5c"/><path d="M-10 160Q60 110 150 160T310 160V180Q220 220 150 178T-10 180z" fill="#23305e"/><path d="M-10 190Q60 140 150 190T310 190V210Q220 250 150 208T-10 210z" fill="#ffe3b0"/><path d="M-10 220Q60 170 150 220T310 220V240Q220 280 150 238T-10 240z" fill="#ff8a5c"/><path d="M-10 250Q60 200 150 250T310 250V270Q220 310 150 268T-10 270z" fill="#23305e"/>
</svg>
~~~

~~~svg art/cover-15.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f6e7c8"/><rect x="0" y="96" width="50" height="204" fill="#fff" stroke="#17191a" stroke-width="4"/><rect x="50" y="96" width="50" height="204" fill="#fff" stroke="#17191a" stroke-width="4"/><rect x="100" y="96" width="50" height="204" fill="#fff" stroke="#17191a" stroke-width="4"/><rect x="150" y="96" width="50" height="204" fill="#fff" stroke="#17191a" stroke-width="4"/><rect x="200" y="96" width="50" height="204" fill="#fff" stroke="#17191a" stroke-width="4"/><rect x="250" y="96" width="50" height="204" fill="#fff" stroke="#17191a" stroke-width="4"/><rect x="34" y="96" width="32" height="122" fill="#17191a"/><rect x="84" y="96" width="32" height="122" fill="#17191a"/><rect x="184" y="96" width="32" height="122" fill="#17191a"/><rect x="234" y="96" width="32" height="122" fill="#17191a"/><rect width="300" height="96" fill="#f0512c"/><circle cx="64" cy="48" r="26" fill="#1f8a86"/><path d="M110 36H270M110 58H220" stroke="#f6e7c8" stroke-width="9"/>
</svg>
~~~

~~~svg art/cover-16.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#ffc531"/><path d="M196 40l16 10L176 92z" fill="#22346b"/><path d="M186 78L142 150" stroke="#22346b" stroke-width="15"/><path d="M142 132Q176 132 172 172Q204 196 178 236Q148 280 100 256Q54 230 78 188Q92 166 112 164Q114 134 142 132z" fill="#f7f3e8"/><circle cx="126" cy="200" r="21" fill="#22346b"/><path d="M196 62L112 222" stroke="#d8412f" stroke-width="3"/><path d="M96 224L122 238" stroke="#22346b" stroke-width="8"/>
</svg>
~~~

~~~svg art/cover-17.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(0 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(75 0) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(150 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 0) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(0 75) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(75 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(150 75) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(225 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(0 150) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(75 150) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(150 150) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 150) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(0 225) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(75 225) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f4b8a8" transform="translate(150 225) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f4b8a8" transform="translate(225 225) rotate(0 37.500 37.500)"/>
</svg>
~~~

~~~svg art/cover-18.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#ff8a5c"/><rect x="12" y="227.1" width="16" height="42.9" fill="#23305e"/><rect x="35.5" y="166.9" width="16" height="103.1" fill="#ffe3b0"/><rect x="59" y="129.7" width="16" height="140.3" fill="#7fc4bd"/><rect x="82.5" y="107.4" width="16" height="162.6" fill="#23305e"/><rect x="106" y="226.7" width="16" height="43.3" fill="#ffe3b0"/><rect x="129.5" y="205.8" width="16" height="64.2" fill="#7fc4bd"/><rect x="153" y="178.1" width="16" height="91.9" fill="#23305e"/><rect x="176.5" y="223.6" width="16" height="46.4" fill="#ffe3b0"/><rect x="200" y="162.8" width="16" height="107.2" fill="#7fc4bd"/><rect x="223.5" y="220.6" width="16" height="49.4" fill="#23305e"/><rect x="247" y="148.3" width="16" height="121.7" fill="#ffe3b0"/><rect x="270.5" y="148.8" width="16" height="121.2" fill="#7fc4bd"/><path d="M0 278H300" stroke="#ffe3b0" stroke-width="5"/>
</svg>
~~~

~~~svg art/cover-19.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#17191a"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(0 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(30 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(60 150 150)"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(90 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(120 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(150 150 150)"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(180 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(210 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(240 150 150)"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(270 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(300 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(330 150 150)"/><circle cx="150" cy="150" r="46" fill="#f6e7c8"/><circle cx="150" cy="150" r="18" fill="#17191a"/>
</svg>
~~~

~~~svg art/cover-20.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f4b8a8" transform="translate(0 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(75 0) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(150 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(0 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(75 75) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f4b8a8" transform="translate(150 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 75) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(0 150) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(75 150) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(150 150) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f4b8a8" transform="translate(225 150) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(0 225) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(75 225) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(150 225) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#12645f" transform="translate(225 225) rotate(90 37.500 37.500)"/>
</svg>
~~~

~~~svg art/cover-21.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#ff8a5c"/><rect x="12" y="226.7" width="16" height="43.3" fill="#23305e"/><rect x="35.5" y="184.3" width="16" height="85.7" fill="#ffe3b0"/><rect x="59" y="143.8" width="16" height="126.2" fill="#7fc4bd"/><rect x="82.5" y="122.6" width="16" height="147.4" fill="#23305e"/><rect x="106" y="222.9" width="16" height="47.1" fill="#ffe3b0"/><rect x="129.5" y="84" width="16" height="186" fill="#7fc4bd"/><rect x="153" y="198.4" width="16" height="71.6" fill="#23305e"/><rect x="176.5" y="220.8" width="16" height="49.2" fill="#ffe3b0"/><rect x="200" y="77.3" width="16" height="192.7" fill="#7fc4bd"/><rect x="223.5" y="192.7" width="16" height="77.3" fill="#23305e"/><rect x="247" y="86" width="16" height="184" fill="#ffe3b0"/><rect x="270.5" y="126.7" width="16" height="143.3" fill="#7fc4bd"/><path d="M0 278H300" stroke="#ffe3b0" stroke-width="5"/>
</svg>
~~~

~~~svg art/cover-22.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#17191a"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(0 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(30 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(60 150 150)"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(90 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(120 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(150 150 150)"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(180 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(210 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(240 150 150)"/><path d="M150 150L132 -90H168z" fill="#f0512c" transform="rotate(270 150 150)"/><path d="M150 150L132 -90H168z" fill="#f6e7c8" transform="rotate(300 150 150)"/><path d="M150 150L132 -90H168z" fill="#1f8a86" transform="rotate(330 150 150)"/><circle cx="150" cy="150" r="46" fill="#f6e7c8"/><circle cx="150" cy="150" r="18" fill="#17191a"/>
</svg>
~~~

~~~svg art/cover-23.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#22346b"/><circle cx="210" cy="190" r="140" fill="#ffc531"/><circle cx="198" cy="181" r="116" fill="#f7f3e8"/><circle cx="186" cy="172" r="92" fill="#d8412f"/><circle cx="174" cy="163" r="68" fill="#ffc531"/><circle cx="162" cy="154" r="44" fill="#f7f3e8"/><circle cx="150" cy="145" r="20" fill="#d8412f"/>
</svg>
~~~

~~~svg art/cover-24.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#12645f"/><path d="M70 300Q66 226 118 210V178Q84 158 86 108Q92 48 154 46Q214 50 214 112L228 146L212 152Q214 190 184 190L182 210Q236 226 236 300z" fill="#f4b8a8"/><path d="M86 108Q92 48 154 46Q200 48 210 92Q160 82 150 122Q142 150 112 146Q92 138 86 108z" fill="#fbf1df"/><circle cx="142" cy="122" r="24" fill="#17191a"/><circle cx="142" cy="122" r="10" fill="#fbf1df"/>
</svg>
~~~

~~~svg art/cover-25.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#7fc4bd"/><circle cx="222" cy="72" r="38" fill="#ffe3b0"/><rect x="-6" y="207.6" width="42" height="92.4" fill="#ff8a5c"/><path d="M4 225.6h8M18 225.6h8" stroke="#ffe3b0" stroke-width="10"/><path d="M4 251.6h8M18 251.6h8" stroke="#ffe3b0" stroke-width="10"/><path d="M4 277.6h8M18 277.6h8" stroke="#ffe3b0" stroke-width="10"/><rect x="38" y="115.9" width="42" height="184.1" fill="#23305e"/><path d="M48 133.9h8M62 133.9h8" stroke="#ffe3b0" stroke-width="10"/><path d="M48 159.9h8M62 159.9h8" stroke="#ffe3b0" stroke-width="10"/><path d="M48 185.9h8M62 185.9h8" stroke="#ffe3b0" stroke-width="10"/><rect x="82" y="207.4" width="42" height="92.6" fill="#ff8a5c"/><path d="M92 225.4h8M106 225.4h8" stroke="#ffe3b0" stroke-width="10"/><path d="M92 251.4h8M106 251.4h8" stroke="#ffe3b0" stroke-width="10"/><path d="M92 277.4h8M106 277.4h8" stroke="#ffe3b0" stroke-width="10"/><rect x="126" y="195" width="42" height="105" fill="#23305e"/><path d="M136 213h8M150 213h8" stroke="#ffe3b0" stroke-width="10"/><path d="M136 239h8M150 239h8" stroke="#ffe3b0" stroke-width="10"/><path d="M136 265h8M150 265h8" stroke="#ffe3b0" stroke-width="10"/><rect x="170" y="202.3" width="42" height="97.7" fill="#ff8a5c"/><path d="M180 220.3h8M194 220.3h8" stroke="#ffe3b0" stroke-width="10"/><path d="M180 246.3h8M194 246.3h8" stroke="#ffe3b0" stroke-width="10"/><path d="M180 272.3h8M194 272.3h8" stroke="#ffe3b0" stroke-width="10"/><rect x="214" y="175.2" width="42" height="124.8" fill="#23305e"/><path d="M224 193.2h8M238 193.2h8" stroke="#ffe3b0" stroke-width="10"/><path d="M224 219.2h8M238 219.2h8" stroke="#ffe3b0" stroke-width="10"/><path d="M224 245.2h8M238 245.2h8" stroke="#ffe3b0" stroke-width="10"/><rect x="258" y="207.2" width="42" height="92.8" fill="#ff8a5c"/><path d="M268 225.2h8M282 225.2h8" stroke="#ffe3b0" stroke-width="10"/><path d="M268 251.2h8M282 251.2h8" stroke="#ffe3b0" stroke-width="10"/><path d="M268 277.2h8M282 277.2h8" stroke="#ffe3b0" stroke-width="10"/>
</svg>
~~~

~~~svg art/cover-26.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f6e7c8"/><circle cx="150" cy="128" r="84" fill="#f0512c"/><rect y="140" width="300" height="3" fill="#f6e7c8"/><rect y="157" width="300" height="5.4" fill="#f6e7c8"/><rect y="174" width="300" height="7.8" fill="#f6e7c8"/><rect y="191" width="300" height="10.2" fill="#f6e7c8"/><rect y="208" width="300" height="12.6" fill="#f6e7c8"/><path d="M0 232H300V300H0z" fill="#17191a"/><path d="M0 232L150 210L300 232z" fill="#1f8a86"/>
</svg>
~~~

~~~svg art/cover-27.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#d8412f"/><path d="M-10 70Q60 20 150 70T310 70V90Q220 130 150 88T-10 90z" fill="#ffc531"/><path d="M-10 100Q60 50 150 100T310 100V120Q220 160 150 118T-10 120z" fill="#f7f3e8"/><path d="M-10 130Q60 80 150 130T310 130V150Q220 190 150 148T-10 150z" fill="#22346b"/><path d="M-10 160Q60 110 150 160T310 160V180Q220 220 150 178T-10 180z" fill="#ffc531"/><path d="M-10 190Q60 140 150 190T310 190V210Q220 250 150 208T-10 210z" fill="#f7f3e8"/><path d="M-10 220Q60 170 150 220T310 220V240Q220 280 150 238T-10 240z" fill="#22346b"/><path d="M-10 250Q60 200 150 250T310 250V270Q220 310 150 268T-10 270z" fill="#ffc531"/>
</svg>
~~~

~~~svg art/cover-28.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><rect x="0" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="50" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="100" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="150" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="200" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="250" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="34" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="84" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="184" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="234" y="96" width="32" height="122" fill="#f4b8a8"/><rect width="300" height="96" fill="#12645f"/><circle cx="64" cy="48" r="26" fill="#17191a"/><path d="M110 36H270M110 58H220" stroke="#fbf1df" stroke-width="9"/>
</svg>
~~~

~~~svg art/cover-29.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#23305e"/><path d="M196 40l16 10L176 92z" fill="#ff8a5c"/><path d="M186 78L142 150" stroke="#ff8a5c" stroke-width="15"/><path d="M142 132Q176 132 172 172Q204 196 178 236Q148 280 100 256Q54 230 78 188Q92 166 112 164Q114 134 142 132z" fill="#ffe3b0"/><circle cx="126" cy="200" r="21" fill="#ff8a5c"/><path d="M196 62L112 222" stroke="#7fc4bd" stroke-width="3"/><path d="M96 224L122 238" stroke="#ff8a5c" stroke-width="8"/>
</svg>
~~~

~~~svg art/cover-30.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#d8412f"/><path d="M-10 70Q60 20 150 70T310 70V90Q220 130 150 88T-10 90z" fill="#ffc531"/><path d="M-10 100Q60 50 150 100T310 100V120Q220 160 150 118T-10 120z" fill="#f7f3e8"/><path d="M-10 130Q60 80 150 130T310 130V150Q220 190 150 148T-10 150z" fill="#22346b"/><path d="M-10 160Q60 110 150 160T310 160V180Q220 220 150 178T-10 180z" fill="#ffc531"/><path d="M-10 190Q60 140 150 190T310 190V210Q220 250 150 208T-10 210z" fill="#f7f3e8"/><path d="M-10 220Q60 170 150 220T310 220V240Q220 280 150 238T-10 240z" fill="#22346b"/><path d="M-10 250Q60 200 150 250T310 250V270Q220 310 150 268T-10 270z" fill="#ffc531"/>
</svg>
~~~

~~~svg art/cover-31.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><rect x="0" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="50" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="100" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="150" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="200" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="250" y="96" width="50" height="204" fill="#fff" stroke="#f4b8a8" stroke-width="4"/><rect x="34" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="84" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="184" y="96" width="32" height="122" fill="#f4b8a8"/><rect x="234" y="96" width="32" height="122" fill="#f4b8a8"/><rect width="300" height="96" fill="#12645f"/><circle cx="64" cy="48" r="26" fill="#17191a"/><path d="M110 36H270M110 58H220" stroke="#fbf1df" stroke-width="9"/>
</svg>
~~~

~~~svg art/cover-32.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#23305e"/><path d="M196 40l16 10L176 92z" fill="#ff8a5c"/><path d="M186 78L142 150" stroke="#ff8a5c" stroke-width="15"/><path d="M142 132Q176 132 172 172Q204 196 178 236Q148 280 100 256Q54 230 78 188Q92 166 112 164Q114 134 142 132z" fill="#ffe3b0"/><circle cx="126" cy="200" r="21" fill="#ff8a5c"/><path d="M196 62L112 222" stroke="#7fc4bd" stroke-width="3"/><path d="M96 224L122 238" stroke="#ff8a5c" stroke-width="8"/>
</svg>
~~~

~~~svg art/cover-33.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f6e7c8"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(0 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(75 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(150 0) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(225 0) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(0 75) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(75 75) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(150 75) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(225 75) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(0 150) rotate(0 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(75 150) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(150 150) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(225 150) rotate(90 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#1f8a86" transform="translate(0 225) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(75 225) rotate(180 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#17191a" transform="translate(150 225) rotate(270 37.500 37.500)"/><path d="M0 0H75A75 75 0 0 1 0 75z" fill="#f0512c" transform="translate(225 225) rotate(180 37.500 37.500)"/>
</svg>
~~~

~~~svg art/cover-34.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#22346b"/><rect x="12" y="225" width="16" height="45" fill="#ffc531"/><rect x="35.5" y="133.4" width="16" height="136.6" fill="#f7f3e8"/><rect x="59" y="78.2" width="16" height="191.8" fill="#d8412f"/><rect x="82.5" y="61.9" width="16" height="208.1" fill="#ffc531"/><rect x="106" y="206.5" width="16" height="63.5" fill="#f7f3e8"/><rect x="129.5" y="189.5" width="16" height="80.5" fill="#d8412f"/><rect x="153" y="96.7" width="16" height="173.3" fill="#ffc531"/><rect x="176.5" y="145.3" width="16" height="124.7" fill="#f7f3e8"/><rect x="200" y="86.5" width="16" height="183.5" fill="#d8412f"/><rect x="223.5" y="72" width="16" height="198" fill="#ffc531"/><rect x="247" y="69.4" width="16" height="200.6" fill="#f7f3e8"/><rect x="270.5" y="157.6" width="16" height="112.4" fill="#d8412f"/><path d="M0 278H300" stroke="#f7f3e8" stroke-width="5"/>
</svg>
~~~

~~~svg art/cover-35.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f4b8a8"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(0 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(30 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(60 150 150)"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(90 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(120 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(150 150 150)"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(180 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(210 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(240 150 150)"/><path d="M150 150L132 -90H168z" fill="#12645f" transform="rotate(270 150 150)"/><path d="M150 150L132 -90H168z" fill="#fbf1df" transform="rotate(300 150 150)"/><path d="M150 150L132 -90H168z" fill="#17191a" transform="rotate(330 150 150)"/><circle cx="150" cy="150" r="46" fill="#fbf1df"/><circle cx="150" cy="150" r="18" fill="#f4b8a8"/>
</svg>
~~~

~~~svg art/cover-36.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#ff8a5c"/><circle cx="210" cy="190" r="140" fill="#23305e"/><circle cx="198" cy="181" r="116" fill="#ffe3b0"/><circle cx="186" cy="172" r="92" fill="#7fc4bd"/><circle cx="174" cy="163" r="68" fill="#23305e"/><circle cx="162" cy="154" r="44" fill="#ffe3b0"/><circle cx="150" cy="145" r="20" fill="#7fc4bd"/>
</svg>
~~~

~~~svg art/cover-37.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#f0512c"/><path d="M70 300Q66 226 118 210V178Q84 158 86 108Q92 48 154 46Q214 50 214 112L228 146L212 152Q214 190 184 190L182 210Q236 226 236 300z" fill="#17191a"/><path d="M86 108Q92 48 154 46Q200 48 210 92Q160 82 150 122Q142 150 112 146Q92 138 86 108z" fill="#f6e7c8"/><circle cx="142" cy="122" r="24" fill="#1f8a86"/><circle cx="142" cy="122" r="10" fill="#f6e7c8"/>
</svg>
~~~

~~~svg art/cover-38.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#d8412f"/><circle cx="222" cy="72" r="38" fill="#f7f3e8"/><rect x="-6" y="206.5" width="42" height="93.5" fill="#22346b"/><path d="M4 224.5h8M18 224.5h8" stroke="#f7f3e8" stroke-width="10"/><path d="M4 250.5h8M18 250.5h8" stroke="#f7f3e8" stroke-width="10"/><path d="M4 276.5h8M18 276.5h8" stroke="#f7f3e8" stroke-width="10"/><rect x="38" y="203.7" width="42" height="96.3" fill="#ffc531"/><path d="M48 221.7h8M62 221.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M48 247.7h8M62 247.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M48 273.7h8M62 273.7h8" stroke="#f7f3e8" stroke-width="10"/><rect x="82" y="166" width="42" height="134" fill="#22346b"/><path d="M92 184h8M106 184h8" stroke="#f7f3e8" stroke-width="10"/><path d="M92 210h8M106 210h8" stroke="#f7f3e8" stroke-width="10"/><path d="M92 236h8M106 236h8" stroke="#f7f3e8" stroke-width="10"/><rect x="126" y="156.7" width="42" height="143.3" fill="#ffc531"/><path d="M136 174.7h8M150 174.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M136 200.7h8M150 200.7h8" stroke="#f7f3e8" stroke-width="10"/><path d="M136 226.7h8M150 226.7h8" stroke="#f7f3e8" stroke-width="10"/><rect x="170" y="192" width="42" height="108" fill="#22346b"/><path d="M180 210h8M194 210h8" stroke="#f7f3e8" stroke-width="10"/><path d="M180 236h8M194 236h8" stroke="#f7f3e8" stroke-width="10"/><path d="M180 262h8M194 262h8" stroke="#f7f3e8" stroke-width="10"/><rect x="214" y="121.8" width="42" height="178.2" fill="#ffc531"/><path d="M224 139.8h8M238 139.8h8" stroke="#f7f3e8" stroke-width="10"/><path d="M224 165.8h8M238 165.8h8" stroke="#f7f3e8" stroke-width="10"/><path d="M224 191.8h8M238 191.8h8" stroke="#f7f3e8" stroke-width="10"/><rect x="258" y="143" width="42" height="157" fill="#22346b"/><path d="M268 161h8M282 161h8" stroke="#f7f3e8" stroke-width="10"/><path d="M268 187h8M282 187h8" stroke="#f7f3e8" stroke-width="10"/><path d="M268 213h8M282 213h8" stroke="#f7f3e8" stroke-width="10"/>
</svg>
~~~

~~~svg art/cover-39.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#fbf1df"/><circle cx="150" cy="128" r="84" fill="#12645f"/><rect y="140" width="300" height="3" fill="#fbf1df"/><rect y="157" width="300" height="5.4" fill="#fbf1df"/><rect y="174" width="300" height="7.8" fill="#fbf1df"/><rect y="191" width="300" height="10.2" fill="#fbf1df"/><rect y="208" width="300" height="12.6" fill="#fbf1df"/><path d="M0 232H300V300H0z" fill="#f4b8a8"/><path d="M0 232L150 210L300 232z" fill="#17191a"/>
</svg>
~~~`,
          start: R`**١. فولدر المعمل. مرة واحدة للوحدة كلها.** الست مشاريع اللي هنا بيستخدموا نفس المكتبات، فبتنزّلها مرة في فولدر فوقهم كلهم:

~~~bash
mkdir perf-lab
cd perf-lab
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 lighthouse@13.9.1 @axe-core/playwright@4.14.1 @fontsource/cairo@6.0.0
~~~

Node لما ميلاقيش [[node_modules]] جنب الملف بيطلع فولدر لفوق ويدوّر، فكل مشروع جوه [[perf-lab]] هيلاقيهم. والمتصفح هو Chrome اللي عندك، مفيش تنزيل متصفح تاني.

**٢. نزّل الملفات الجاهزة وفكّها جوه [[perf-lab]].** افتح «ملفات جاهزة» اللي فوق ونزّل [[products.zip]]. لازم يبقى عندك [[perf-lab/products/tools]]، مش [[perf-lab/products/products/tools]].

~~~bash
cd products
node tools/photos.mjs
node tools/pages.mjs
code .
~~~

الأول بيعمل الأربعين غلاف، والتاني بيكتب [[before.html]]. كل غلاف بيتطلب بـ [[?n=]] مختلف، فالـ ٢٠٠٠ كارت عبارة عن ٢٠٠٠ طلب، زي محل حقيقي.

**٣. خد رقم «قبل».** **شوف الصفحة من السيرفر، مش بدبل كليك:** [[node tools/serve.mjs]]، وسيبه شغال، وافتح [[http://localhost:8817/before.html]]. من [[file:///]] المتصفح بيرفض الـ preload بتاع الخط ومفيش شبكة تتقاس. ولما تخلّص المشروع اقفله بـ [[Ctrl+C]]: لو فضل شغال، أدوات المشروع اللي بعده هتقيس الصفحة دي. وفي ترمنال تاني:

~~~bash
node tools/measure.mjs
~~~

اكتب عندك: أول رسم، وعدد الأغلفة اللي نزلت من غير ولا scroll، ورقم card في آخر السطر. الرقم الأخير هتحتاجه.

**٤. زوّد نسختك في [[tools/pages.mjs]].** سطر جديد في [[versions]]: [[index.html]]، ومعاها [[css/fast.css]]، وعلى كل صورة [[width]] و [[height]] و [[loading="lazy"]] و [[decoding="async"]]. وشغّل السكربت تاني.

**٥. اكتب [[css/fast.css]] على مرحلتين.** الأول [[content-visibility: auto]] لوحدها، وافتح الصفحة وامسك الـ scrollbar واسحبه: هيهرب من إيدك. وبعدها [[contain-intrinsic-size]] بالارتفاع اللي كتبته من card، واسحب تاني.

**٦. الموبايل ليه رقم تاني.** الكارت هناك أقصر، فشوف رقم 412 وحطه في media query. وبعدها افتح الحل.`,
          done: R`على 1280 [[index.html]] بتنزّل أقل من ٥٠ غلاف وقت الفتح بدل ٢٠٠٠، وشغل الرسم أقل من نص «قبل». وطول الصفحة وانت نازل ميتغيرش أكتر من طول شاشة. ومفيش scroll أفقي على 412.`,
          sol: R`~~~css css/fast.css
/* a record far from the screen: the browser skips its layout and its paint until it comes near.
   contain-intrinsic-size is the size to believe until then: the first number is the width, the second is the height.
   (One number alone sets both, and on a phone that width pushes the columns out of the screen.)
   "auto" means: once drawn, remember the real one. The heights are measured: node tools/measure.mjs prints a card's */
.record { content-visibility: auto; contain-intrinsic-size: none auto 273px; }
@media (max-width: 30rem) { .record { contain-intrinsic-size: none auto 252px; } }
~~~

~~~css css/no-size.css
/* only for the lesson: content-visibility without a size to believe */
.record { content-visibility: auto; }
~~~

~~~js tools/pages.mjs
// node tools/pages.mjs : writes the shop, the same 2000 records in every version
import fs from "node:fs";

const versions = [
  { file: "before.html", css: ["css/shop.css"], img: "" },
  { file: "index.html", css: ["css/shop.css", "css/fast.css"], img: ' width="300" height="300" loading="lazy" decoding="async"' },
  { file: "no-size.html", css: ["css/shop.css", "css/no-size.css"], img: ' width="300" height="300" loading="lazy" decoding="async"' },
];

const titles = ["آخر ميكروباص", "سطوح بيتنا", "نص ليل", "الكهربا قطعت", "شارع ١٢", "قهوة سادة", "موجة طويلة", "صيف ٨٤", "المحطة الجاية", "برد يناير", "عجلة من غير فرامل", "ترعة ونجمة", "كاسيت أزرق"];
const bands = ["ولاد الترعة", "فرقة السطوح", "نغمة سادة", "رباعي المنيل", "الموجة القصيرة", "سلمى والجيران", "تلات أوتار"];
const kinds = ["مقسوم", "جاز", "فانك", "شرقي", "إلكتروني"];
const ar = (n, plain) => n.toLocaleString("ar-EG", { useGrouping: !plain });

// "?n=" makes every cover a request of its own, like 2000 different photos
const record = (i, img) => $__bt<li class="record"$__{i % 500 === 0 ? $__bt id="r$__{i}"$__bt : ""}><img src="images/cover-$__{String(i % 40).padStart(2, "0")}-300.webp?n=$__{i}" alt=""$__{img}>$__bt +
  $__bt<h2>$__{titles[i % 13]}</h2><p>$__{bands[i % 7]} · $__{kinds[i % 5]} · $__{ar(1968 + (i * 11) % 57, true)}</p><div class="buy"><b>$__{ar(180 + (i * 37) % 640)} ج</b><button type="button">للسلة</button></div></li>$__bt;

for (const v of versions) {
  fs.writeFileSync(v.file, $__bt<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إبرة: ٢٠٠٠ أسطوانة على الرف</title>
  <link rel="icon" href="images/logo.svg">
$__{v.css.map(file => $__bt  <link rel="stylesheet" href="$__{file}">$__bt).join("\n")}
  <script src="js/cart.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="42" height="42"> إبرة</p>
    <p class="cart">السلة <output>٠</output></p>
  </header>
  <main>
    <section class="hero">
      <div>
        <h1>٢٠٠٠ أسطوانة على رف واحد</h1>
        <p>كل اللي عندنا في صفحة واحدة. انزل على مهلك، أو نط لنص الرف.</p>
        <nav class="jump" aria-label="نط في الرف">$__{[0, 500, 1000, 1500].map(i => $__bt<a href="#r$__{i}">من $__{ar(i + 1)}</a>$__bt).join("")}</nav>
      </div>
      <img src="images/deck.svg" alt="بيك أب شغال وعليه أسطوانة" width="900" height="360">
    </section>
    <ul class="shelf">
$__{Array.from({ length: 2000 }, (_, i) => record(i, v.img)).join("\n")}
    </ul>
  </main>
</body>
</html>
$__bt);
  console.log(v.file, Math.round(fs.statSync(v.file).size / 1024) + "KB");
}
~~~

~~~view 760 720 أول ١٨ أسطوانة (الصور هنا svg)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إبرة: ٢٠٠٠ أسطوانة على الرف</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/shop.css">
  <link rel="stylesheet" href="css/fast.css">
  <script src="js/cart.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="42" height="42"> إبرة</p>
    <p class="cart">السلة <output>٠</output></p>
  </header>
  <main>
    <section class="hero">
      <div>
        <h1>٢٠٠٠ أسطوانة على رف واحد</h1>
        <p>كل اللي عندنا في صفحة واحدة. انزل على مهلك، أو نط لنص الرف.</p>
        <nav class="jump" aria-label="نط في الرف"><a href="#r0">من ١</a><a href="#r0">من ٥٠١</a><a href="#r0">من ١٬٠٠١</a><a href="#r0">من ١٬٥٠١</a></nav>
      </div>
      <img src="images/deck.svg" alt="بيك أب شغال وعليه أسطوانة" width="900" height="360">
    </section>
    <ul class="shelf">
<li class="record" id="r0"><img src="art/cover-00.svg" alt="" width="300" height="300"><h2>آخر ميكروباص</h2><p>ولاد الترعة · مقسوم · ١٩٦٨</p><div class="buy"><b>١٨٠ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-01.svg" alt="" width="300" height="300"><h2>سطوح بيتنا</h2><p>فرقة السطوح · جاز · ١٩٧٩</p><div class="buy"><b>٢١٧ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-02.svg" alt="" width="300" height="300"><h2>نص ليل</h2><p>نغمة سادة · فانك · ١٩٩٠</p><div class="buy"><b>٢٥٤ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-03.svg" alt="" width="300" height="300"><h2>الكهربا قطعت</h2><p>رباعي المنيل · شرقي · ٢٠٠١</p><div class="buy"><b>٢٩١ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-04.svg" alt="" width="300" height="300"><h2>شارع ١٢</h2><p>الموجة القصيرة · إلكتروني · ٢٠١٢</p><div class="buy"><b>٣٢٨ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-05.svg" alt="" width="300" height="300"><h2>قهوة سادة</h2><p>سلمى والجيران · مقسوم · ٢٠٢٣</p><div class="buy"><b>٣٦٥ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-06.svg" alt="" width="300" height="300"><h2>موجة طويلة</h2><p>تلات أوتار · جاز · ١٩٧٧</p><div class="buy"><b>٤٠٢ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-07.svg" alt="" width="300" height="300"><h2>صيف ٨٤</h2><p>ولاد الترعة · فانك · ١٩٨٨</p><div class="buy"><b>٤٣٩ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-08.svg" alt="" width="300" height="300"><h2>المحطة الجاية</h2><p>فرقة السطوح · شرقي · ١٩٩٩</p><div class="buy"><b>٤٧٦ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-09.svg" alt="" width="300" height="300"><h2>برد يناير</h2><p>نغمة سادة · إلكتروني · ٢٠١٠</p><div class="buy"><b>٥١٣ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-10.svg" alt="" width="300" height="300"><h2>عجلة من غير فرامل</h2><p>رباعي المنيل · مقسوم · ٢٠٢١</p><div class="buy"><b>٥٥٠ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-11.svg" alt="" width="300" height="300"><h2>ترعة ونجمة</h2><p>الموجة القصيرة · جاز · ١٩٧٥</p><div class="buy"><b>٥٨٧ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-12.svg" alt="" width="300" height="300"><h2>كاسيت أزرق</h2><p>سلمى والجيران · فانك · ١٩٨٦</p><div class="buy"><b>٦٢٤ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-13.svg" alt="" width="300" height="300"><h2>آخر ميكروباص</h2><p>تلات أوتار · شرقي · ١٩٩٧</p><div class="buy"><b>٦٦١ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-14.svg" alt="" width="300" height="300"><h2>سطوح بيتنا</h2><p>ولاد الترعة · إلكتروني · ٢٠٠٨</p><div class="buy"><b>٦٩٨ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-15.svg" alt="" width="300" height="300"><h2>نص ليل</h2><p>فرقة السطوح · مقسوم · ٢٠١٩</p><div class="buy"><b>٧٣٥ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-16.svg" alt="" width="300" height="300"><h2>الكهربا قطعت</h2><p>نغمة سادة · جاز · ١٩٧٣</p><div class="buy"><b>٧٧٢ ج</b><button type="button">للسلة</button></div></li>
<li class="record"><img src="art/cover-17.svg" alt="" width="300" height="300"><h2>شارع ١٢</h2><p>رباعي المنيل · فانك · ١٩٨٤</p><div class="buy"><b>٨٠٩ ج</b><button type="button">للسلة</button></div></li>
    </ul>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** بيك أب شغال فوق، و «٢٠٠٠ أسطوانة على رف واحد»، وأزرار بتنط لنص الرف. وتحت الأغلفة، وكل أسطوانة طالعة سنة من غلافها. دوس «للسلة» والعدّاد بيزيد. المعاينة فيها أول ١٨ بس، و [[before]] و [[index]] شكلهم واحد.

**[[content-visibility: auto]]:** الكارت البعيد عن الشاشة المتصفح مبيحسبش اللي جواه ومبيرسموش لحد ما يقرّب. الـ HTML كله موجود، فـ [[Ctrl+F]] وقارئ الشاشة بيلاقوا كل الأسطوانات. وده فرقه عن اللي بيمسح الكروت البعيدة من الصفحة بالـ JavaScript.

**[[contain-intrinsic-size]]:** كارت متحسبش طوله صفر. فالصفحة بتبان أقصر من حقيقتها، وتطول كل ما تنزل، والـ scrollbar بيجري. الرقم ده بيقول «صدّق إنه بالطول ده لحد ما ترسمه»، و [[auto]] معناها «ولما ترسمه، افتكر الحقيقي».

**على 1280 (الرقم اللي في النص من ٣ تشغيلات، معالج أبطأ ٤ مرات):**

|  | before | no-size | index |
|---|---|---|---|
| أول رسم | 4988ms | 784ms | 592ms |
| شغل الرسم كله | 4373ms | 1029ms | 998ms |
| أطول layout | 2333ms | 425ms | 277ms |
| أغلفة نزلت من غير scroll | 2000 | 30 | 30 |
| طول الصفحة | 122403px | 26395 لـ 51216px | 122473 لـ 122502px |
| أكبر نطّة وانت نازل | 0 | 5728px | 2px |

**على 412:**

|  | before | no-size | index |
|---|---|---|---|
| أول رسم | 3872ms | 668ms | 684ms |
| شغل الرسم كله | 2804ms | 773ms | 1008ms |
| أغلفة نزلت من غير scroll | 2000 | 12 | 12 |
| أكبر نطّة وانت نازل | 0 | 6055px | 1px |

الجهاز كان عليه شغل تاني وقت القياس، فالمللي ثانية بتروح وتيجي. عدد الأغلفة والنطّة ثابتين في كل مرة.

**تلات غلطات في الرقم نفسه:**

- **رقم واحد بيظبط العرض كمان.** [[contain-intrinsic-size: auto 273px]] معناها العرض 273 **و** الارتفاع 273. على الموبايل العمود أضيق من كده، فالكروت زقّت بعض والصفحة بقى ليها scroll أفقي. [[none auto 273px]] بتسيب العرض لصاحبه.
- **ده مقاس الـ content box:** لو على الكارت padding أو border، اطرحهم من الرقم. هنا مفيش، فرقم card هو هو.
- **متخمّنش:** كارت أطول من الحقيقي بـ ٢٠ بكسل × ٤٠٠ صف = ٨٠٠٠ بكسل فرق في طول الصفحة.

**252 متقاس على شاشة 412:** الموبايل عمودين، والغلاف بيكبر ويصغر مع الشاشة، فالكارت 242 على 390 و 227 على 360. النطّة بتبقى 41px على 390 و 177px على 360، ومفيش حد بيحس بيها، لأن Chrome بيثبّت اللي قدامك في مكانه. اختار الرقم من أكتر مقاس شاشة عند زوّارك.

**غلطة في القياس:** أول تشغيل قال إن «قبل» نزّلت 249 غلاف بس. المتصفح بيحتفظ بـ 250 سطر بس في Resource Timing وبيرمي الباقي. [[performance.setResourceTimingBufferSize(5000)]] طلّع الحقيقة: 2000.

**listener واحد في [[cart.js]]:** ٢٠٠٠ زرار مش محتاجين ٢٠٠٠ listener. الضغطة بتطلع لـ [[document]]، والسكربت بيسأل: اللي اتداس عليه ده زرار شرا؟` },
        { lvl: "كبير",
          dir: "rescue",
          t: R`إنقاذ صفحة بطيئة`,
          pic: "rescue",
          what: R`«دكّان» سوق صنايعية بالليل (متخيل): فوانيس وكليم ونحاس. الصفحة شكلها حلو وفيها ٨ مشاكل أداء متحطوطة بقصد، نفس اللي بيتكرر في مواقع حقيقية:

• خط جاي بـ [[@import]] ومن غير [[font-display]].
• صورة الهيرو [[loading="lazy"]].
• ٢٤ صورة من غير مقاسات.
• ملف CSS بـ 289KB والصفحة بتستخدم منه 3KB.
• سكربت scroll بيقرا ويكتب في نفس اللفة.
• [[filter: blur(80px)]] على عنصر قد الشاشة.
• [[will-change]] على كل كارت.
• عرض بيتحط فوق الصفحة بعد ثانية.

شخّص كل واحدة بأداة، وصلّحها، واكتب تقرير بالأرقام. والشكل ميتغيرش.`,
          tree: R`rescue/ | فولدر المشروع. جوه perf-lab
  index.html | الصفحة بعد الإنقاذ. انت اللي بتعملها من before.html
  before.html | الصفحة بالتمن مشاكل. جاهزة
  REPORT.md | التقرير: لكل مشكلة العَرَض والأداة والسبب والتصليح والرقمين. انت اللي بتكتبه | ده اللي بيتبعت لصاحب الموقع. من غيره محدش هيعرف إيه اللي اتعمل ولا يقدر يعيده
  css/ | الشكل
    look.css | شكل السوق نضيف، من غير مشاكل. جاهز
    fix.css | الخط، والنور من غير filter، ومكان العرض. انت اللي بتكتبه | شكل الموقع في ملف، وتصليح الأداء في ملف: اللي ييجي بعدك يعرف كل سطر هنا ليه
    before-fonts.css | الخط اللي بييجي بـ @import. جاهز
    before.css | 289KB. بيعمله make-slow.mjs
  js/ | السكربت
    before.js | سكربت الـ scroll والعرض اللي بيزق الصفحة. جاهز
    app.js | نفس الشغل من غير المشكلتين. انت اللي بتكتبه
  art/ | الرسومات الأصل: hero.svg و ٢٤ حاجة من thing-01.svg لـ thing-24.svg. جاهزين
  images/ | الصور WebP، بيعملها photos.mjs
    logo.svg | اللوجو. جاهز
  fonts/ | Cairo بوزنين. بيجيبه photos.mjs
  reports/ | تقارير Lighthouse كاملة. بيعملها lh.mjs | تفتحها لو عايز تعرف الدرجة جت منين
  photos.json | أنهي رسمة بأنهي عرض. جاهز
  tools/ | الأدوات. شغالة على جهازك انت، ومبتترفعش مع الموقع | الصفحة نفسها مبتحتاجش ولا أداة. لو حطيتهم جنب ملفات الموقع هتتلخبط ومش هتعرف ترفع إيه
    serve.mjs | سيرفر صغير على 8817
    lab.mjs | Chrome بطيء: شبكة Slow 4G ومعالج أبطأ ٤ مرات
    diagnose.mjs | رقم لكل مشكلة، من نفس الأماكن اللي DevTools بيوريهالك فيها
    make-slow.mjs | بيعمل before.css: شكل السوق + المشاكل + framework محدش بيستخدمه
    lh.mjs | بيشغّل Lighthouse تلات مرات على كل صفحة
    photos.mjs | بيحوّل الرسومات اللي في art لصور WebP، ويجيب الخط`,
          ready: R`السوق بمشاكله، والرسومات، والأدوات. دي الملفات لو عايز تقراها:

~~~html before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>دكّان: حاجات معمولة بإيد</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/before.css">
  <script src="js/before.js" defer></script>
</head>
<body>
  <div class="glow" aria-hidden="true"></div>
  <header class="top">
    <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="44" height="44"> دكّان</a>
    <nav aria-label="الموقع"><a href="#new">وصل جديد</a><a href="#hands">الصنايعية</a></nav>
  </header>
  <main id="top">
    <section class="hero">
      <div class="hero__text">
        <h1>السوق كله سهران</h1>
        <p>فوانيس وكليم ونحاس، كل قطعة طالعة من إيد صنايعي، وعليها اسمه.</p>
        <a class="button" href="#new">اتفرّج على اللي وصل</a>
      </div>
      <img src="images/hero-1600.webp" alt="حارة في السوق بالليل، فوانيس ملوّنة متعلّقة ومحلين مفتوحين" loading="lazy">
    </section>

    <section class="new" id="new" aria-labelledby="new-title">
      <h2 id="new-title">وصل جديد</h2>
      <ul class="grid">
        <li class="card"><img src="images/thing-01-400.webp" alt=""><h3>فانوس نحاس بإزاز ملوّن</h3><p>٦٥٠ ج</p></li>
        <li class="card"><img src="images/thing-02-400.webp" alt=""><h3>كليم صوف مترين</h3><p>١٬٤٠٠ ج</p></li>
        <li class="card"><img src="images/thing-03-400.webp" alt=""><h3>جرّة فخار بحزام دهبي</h3><p>٣٢٠ ج</p></li>
        <li class="card"><img src="images/thing-04-400.webp" alt=""><h3>صينية نحاس نقش نجمة</h3><p>٨٨٠ ج</p></li>
        <li class="card"><img src="images/thing-05-400.webp" alt=""><h3>طاولة صدف وخشب زان</h3><p>١٬١٥٠ ج</p></li>
        <li class="card"><img src="images/thing-06-400.webp" alt=""><h3>قفة خوص بخط أحمر</h3><p>٢١٠ ج</p></li>
        <li class="card"><img src="images/thing-07-400.webp" alt=""><h3>زهرية إزاز منفوخ</h3><p>٢٩٠ ج</p></li>
        <li class="card"><img src="images/thing-08-400.webp" alt=""><h3>بوف جلد متخيّط بإيد</h3><p>٩٦٠ ج</p></li>
        <li class="card"><img src="images/thing-09-400.webp" alt=""><h3>لوحة خيامية نجمة</h3><p>٥٤٠ ج</p></li>
        <li class="card"><img src="images/thing-10-400.webp" alt=""><h3>شمعدان مرمر</h3><p>٣٨٠ ج</p></li>
        <li class="card"><img src="images/thing-11-400.webp" alt=""><h3>شباك مشربية</h3><p>١٬٧٠٠ ج</p></li>
        <li class="card"><img src="images/thing-12-400.webp" alt=""><h3>كنكة نحاس كبيرة</h3><p>٢٦٠ ج</p></li>
        <li class="card"><img src="images/thing-13-400.webp" alt=""><h3>فانوس أزرق وتركواز</h3><p>٦٥٠ ج</p></li>
        <li class="card"><img src="images/thing-14-400.webp" alt=""><h3>كليم أخضر للمدخل</h3><p>١٬٢٥٠ ج</p></li>
        <li class="card"><img src="images/thing-15-400.webp" alt=""><h3>زير صغير تركواز</h3><p>٣٤٠ ج</p></li>
        <li class="card"><img src="images/thing-16-400.webp" alt=""><h3>صينية فضة نقش نجمة</h3><p>٩٩٠ ج</p></li>
        <li class="card"><img src="images/thing-17-400.webp" alt=""><h3>طاولة جوز بأخضر</h3><p>١٬٢٠٠ ج</p></li>
        <li class="card"><img src="images/thing-18-400.webp" alt=""><h3>قفة خوص للشط</h3><p>٢٣٠ ج</p></li>
        <li class="card"><img src="images/thing-19-400.webp" alt=""><h3>زهرية كحلي</h3><p>٣١٠ ج</p></li>
        <li class="card"><img src="images/thing-20-400.webp" alt=""><h3>بوف جلد فاتح</h3><p>٩٩٠ ج</p></li>
        <li class="card"><img src="images/thing-21-400.webp" alt=""><h3>خيامية ليل ودهب</h3><p>٥٦٠ ج</p></li>
        <li class="card"><img src="images/thing-22-400.webp" alt=""><h3>شمعدان مرمر وردي</h3><p>٤١٠ ج</p></li>
        <li class="card"><img src="images/thing-23-400.webp" alt=""><h3>مشربية خشب فاتح</h3><p>١٬٦٥٠ ج</p></li>
        <li class="card"><img src="images/thing-24-400.webp" alt=""><h3>كنكة فضي</h3><p>٣٠٠ ج</p></li>
      </ul>
    </section>

    <section class="hands" id="hands" aria-labelledby="hands-title">
      <h2 id="hands-title">مين عمل ده؟</h2>
      <dl>
        <div><dt>عم رجب، النحاس</dt><dd>بينقش بمسمار وشاكوش من ٤٠ سنة، ومبيرسمش قبلها.</dd></div>
        <div><dt>أم هاشم، الكليم</dt><dd>كل كليم بياخد ٣ أسابيع على النول، ولونه من قشر الرمان.</dd></div>
        <div><dt>يوسف، الإزاز</dt><dd>بينفخ الإزاز المكسور من تاني. مفيش قطعتين زي بعض.</dd></div>
      </dl>
    </section>
  </main>
  <footer class="end"><p>دكّان، متجر متخيل.</p></footer>
</body>
</html>
~~~

~~~css css/look.css
/* «دكّان»: the look of the shop, clean. before.css is this file with the faults and the framework glued to it */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #0f2422; color: #f8ecd2; font: 400 1.1rem/1.8 "Cairo", "Cairo wait", system-ui, sans-serif; }
:focus-visible { outline: 3px solid #ffb52e; outline-offset: 3px; }

.banner { margin: 0; padding: 0.6rem 1rem; background: #ffb52e; color: #0f2422; font-weight: 700; text-align: center; }
.top { position: sticky; inset-block-start: 0; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); }
.top.moved { background: #0f2422; box-shadow: 0 2px 0 #c8662f; }
.brand { display: flex; align-items: center; gap: 0.6rem; color: inherit; font-size: 1.7rem; font-weight: 700; line-height: 1.4; text-decoration: none; }
.top nav { display: flex; gap: 1.5rem; }
.top nav a { padding-block: 0.25rem; color: inherit; font-weight: 700; text-decoration: none; }
.top nav a:hover { text-decoration: underline; text-underline-offset: 0.35em; }

.hero { display: grid; align-items: center; gap: 1.5rem; padding-block-end: 1rem; }
.hero img { display: block; width: 100%; height: auto; }
.hero__text { padding: 1rem clamp(1rem, 4vw, 3rem); }
.hero h1 { margin: 0; font-size: clamp(2.6rem, 1rem + 5.6vw, 5.6rem); line-height: 1.25; }
.hero p { margin: 0.75rem 0 1.5rem; max-width: 26rem; font-size: 1.25rem; }
.button { display: inline-block; padding: 0.65rem 1.6rem; background: #ffb52e; color: #0f2422; font-weight: 700; text-decoration: none; }
.button:hover { background: #ffd77a; }
@media (min-width: 60rem) {
  .hero { grid-template-columns: 42% 58%; gap: 0; }
  .hero img { border-start-start-radius: 0; border-start-end-radius: 0; border-end-start-radius: 0; border-start-start-radius: 50% 40%; }
}

.new { padding: 2.5rem clamp(1rem, 4vw, 3rem); }
h2 { margin: 0 0 1.25rem; font-size: clamp(1.9rem, 1.3rem + 2.4vw, 3rem); line-height: 1.35; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr)); gap: 1.75rem 1.25rem; margin: 0; padding: 0; list-style: none; }
.card { padding-block-end: 0.75rem; border-block-end: 3px solid #3d5a55; }
.card.seen { border-color: #ffb52e; }
.card img { display: block; width: 100%; height: auto; }
.card h3 { margin: 0.75rem 0 0; font-size: 1.2rem; line-height: 1.5; }
.card p { margin: 0; color: #ffcf6b; font-size: 1.15rem; font-weight: 700; }
@media (max-width: 34rem) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem 0.75rem; } .card h3 { font-size: 1.05rem; } }

.hands { padding: 3rem clamp(1rem, 4vw, 3rem); background: #f8ecd2; color: #0f2422; }
.hands dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); gap: 1.5rem 2.5rem; margin: 0; }
.hands dt { font-size: 1.35rem; font-weight: 700; }
.hands dd { margin: 0; }
.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); }
.end p { margin: 0; }
~~~

~~~css css/before-fonts.css
/* no font-display: the words stay invisible until the font comes (up to 3 seconds) */
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-400.woff2") format("woff2"); font-weight: 400; }
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-700.woff2") format("woff2"); font-weight: 700; }
~~~

~~~js js/before.js
// 5. in every scroll event: read where a card is, write on it, then read the next one
addEventListener("scroll", function markSeen() {
  document.querySelector(".top").classList.toggle("moved", scrollY > 10);
  for (const card of document.querySelectorAll(".card")) {
    const top = card.getBoundingClientRect().top;                              // read
    card.classList.toggle("seen", top < innerHeight);                          // write
    card.style.paddingBlockEnd = top < innerHeight ? "1rem" : "0.75rem";       // and a write that moves things
  }
});

// 8. an offer, one second late, on top of everything: the whole page goes down
setTimeout(() => {
  const offer = document.createElement("aside");
  offer.setAttribute("aria-label", "عرض الشحن");
  offer.innerHTML = '<p class="banner">الشحن علينا لأي طلب فوق ٥٠٠ ج</p>';
  document.body.prepend(offer);
}, 1000);
~~~

~~~json photos.json
{"fonts":[400,700],"pictures":[
  {"art":"hero","widths":[480,960,1600]},
  {"art":"thing-01","widths":[400]},
  {"art":"thing-02","widths":[400]},
  {"art":"thing-03","widths":[400]},
  {"art":"thing-04","widths":[400]},
  {"art":"thing-05","widths":[400]},
  {"art":"thing-06","widths":[400]},
  {"art":"thing-07","widths":[400]},
  {"art":"thing-08","widths":[400]},
  {"art":"thing-09","widths":[400]},
  {"art":"thing-10","widths":[400]},
  {"art":"thing-11","widths":[400]},
  {"art":"thing-12","widths":[400]},
  {"art":"thing-13","widths":[400]},
  {"art":"thing-14","widths":[400]},
  {"art":"thing-15","widths":[400]},
  {"art":"thing-16","widths":[400]},
  {"art":"thing-17","widths":[400]},
  {"art":"thing-18","widths":[400]},
  {"art":"thing-19","widths":[400]},
  {"art":"thing-20","widths":[400]},
  {"art":"thing-21","widths":[400]},
  {"art":"thing-22","widths":[400]},
  {"art":"thing-23","widths":[400]},
  {"art":"thing-24","widths":[400]}
]}
~~~

~~~js tools/serve.mjs
// node tools/serve.mjs : this folder on http://localhost:8817 (a small static server, no packages)
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

export const PORT = 8817;
export const start = () => new Promise((resolve, reject) => {
  const server = http.createServer(async (req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root + path.sep && !file.startsWith(root + path.sep)) return res.writeHead(403).end();   // no ../ out of the folder
    if (file.endsWith(path.sep)) file += "index.html";
    try {
      const body = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.once("error", reject);
  server.listen(PORT, () => resolve(server));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await start();
  console.log("http://localhost:" + PORT);
}
~~~

~~~js tools/lab.mjs
// what every measuring script here needs: the server, a slow Chrome, and a recorder of layout shifts
import { chromium } from "playwright-core";
import { start, PORT } from "./serve.mjs";

export const URL_ = "http://127.0.0.1:" + PORT + "/";

// DevTools › Network › "Slow 4G" (the numbers Chrome uses for it)
const SLOW_4G = { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8 * 0.9, uploadThroughput: (750 * 1000) / 8 * 0.9 };

// starts the server and the browser, runs your measuring, then closes both
export async function lab(measure) {
  const server = await start().catch(e => { if (e.code === "EADDRINUSE") return null; throw e; });   // null: serve.mjs is already open in another terminal
  // --no-proxy-server: Chrome on Windows looks for a proxy first, and that alone is ~0.8s of every first request
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  try { await measure(browser); } finally { await browser.close(); server?.closeAllConnections(); server?.close(); }
}

// a new page with an empty cache, a slow CPU and (unless net is null) a slow network
export async function slowPage(browser, { width = 412, height = 823, cpu = 4, net = SLOW_4G } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (net) await cdp.send("Network.emulateNetworkConditions", net);
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  return { context, page, cdp };
}

// writes down every layout shift, and what moved, from the first moment of the page
export const recordShifts = page => page.addInitScript(() => {
  window.__shifts = [];
  const nameOf = node => !node ? "?" : node.nodeType === 3 ? "text" : node.nodeName.toLowerCase() + (node.classList?.[0] ? "." + node.classList[0] : "");
  new PerformanceObserver(list => {
    for (const e of list.getEntries()) if (!e.hadRecentInput)
      window.__shifts.push({ at: Math.round(e.startTime), value: Number(e.value.toFixed(4)), moved: e.sources.map(s => nameOf(s.node)).join(" ") });
  }).observe({ type: "layout-shift", buffered: true });
});

// down to the end in small steps, like a reader
export async function readThrough(page, steps = 24, by = 300, wait = 200) {
  for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, by); await page.waitForTimeout(wait); }
}
~~~

~~~js tools/diagnose.mjs
// node tools/diagnose.mjs : one number for every fault, from the same places DevTools shows them
import fs from "node:fs";
import { lab, slowPage, recordShifts, URL_ } from "./lab.mjs";

const files = ["before.html", "index.html"].filter(f => fs.existsSync(new URL("../" + f, import.meta.url)));
const ms = list => list.reduce((sum, e) => sum + (e.dur || 0) / 1000, 0);
const trace = async (browser, page, work) => {
  await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.stack"] });
  await work();
  return JSON.parse((await browser.stopTracing()).toString()).traceEvents;
};

await lab(async browser => {
  for (const file of files) {
    console.log("== " + file);

    // slow network: faults 1, 3 and 8
    {
      const { context, page, cdp } = await slowPage(browser);
      const from = {};
      cdp.on("Network.requestWillBeSent", e => { from[e.request.url.split("/").pop()] ??= e.timestamp; });
      await recordShifts(page);
      await page.goto(URL_ + file, { waitUntil: "load", timeout: 90000 });
      await page.waitForTimeout(2500);
      const [paint, shifts] = await page.evaluate(() => [Math.round(performance.getEntriesByName("first-contentful-paint")[0].startTime), window.__shifts]);
      console.log("  Network: the bold font starts at " + Math.round((from["cairo-700.woff2"] - from[file]) * 1000) + "ms | FCP " + paint + "ms");
      console.log("  Layout shifts: " + (shifts.map(s => s.at + "ms " + s.value + " " + s.moved).join(" | ") || "none"));
      await context.close();
    }

    // fast network, slow CPU: faults 4, 5, 6 and 7
    const { context, page, cdp } = await slowPage(browser, { net: null });
    await page.coverage.startCSSCoverage();
    await page.goto(URL_ + file, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    const css = (await page.coverage.stopCSSCoverage()).filter(c => c.url.endsWith(".css") && !c.url.includes("fonts"));
    const all = css.reduce((sum, c) => sum + c.text.length, 0), used = css.reduce((sum, c) => sum + c.ranges.reduce((s, r) => s + r.end - r.start, 0), 0);
    console.log("  Coverage: css " + Math.round(all / 1024) + "KB, used " + Math.round(used / 1024) + "KB (" + Math.round((1 - used / all) * 100) + "% not used)");

    await cdp.send("LayerTree.enable");
    let layers = 0;
    cdp.on("LayerTree.layerTreeDidChange", e => { if (e.layers) layers = e.layers.filter(l => l.drawsContent).length; });
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(600);
    console.log("  Layers that draw, with the cards on the screen: " + layers);
    await page.mouse.wheel(0, -900);
    await page.waitForTimeout(300);

    const scroll = await trace(browser, page, async () => {
      for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 150); await page.waitForTimeout(30); }
      await page.waitForTimeout(300);
    });
    const forced = scroll.filter(e => e.name === "Layout" && e.args?.beginData?.stackTrace?.length);
    const handler = scroll.filter(e => e.name === "FunctionCall" && e.args?.data?.functionName === "markSeen");
    console.log("  Scroll: forced layouts " + forced.length + (forced[0] ? " by " + forced[0].args.beginData.stackTrace[0].functionName : "") + ", handler " + ms(handler).toFixed(0) + "ms");

    await page.evaluate(() => scrollTo(0, 0));
    const turn = await trace(browser, page, async () => {
      for (const [width, height] of [[823, 412], [412, 823], [823, 412], [412, 823], [823, 412]]) { await page.setViewportSize({ width, height }); await page.waitForTimeout(250); }
    });
    console.log("  Turning the phone 5 times: raster and gpu " + ms(turn.filter(e => /^(RasterTask|GPUTask)$/.test(e.name))).toFixed(0) + "ms");
    await context.close();
  }
});
~~~

~~~js tools/make-slow.mjs
// node tools/make-slow.mjs : writes css/before.css = the look of the shop + faults 1, 6 and 7 + a whole framework nobody uses (fault 4)
import fs from "node:fs";

const sizes = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];
const props = { m: "margin", p: "padding", mt: "margin-top", mb: "margin-bottom", ms: "margin-inline-start", me: "margin-inline-end", pt: "padding-top", pb: "padding-bottom",
  ps: "padding-inline-start", pe: "padding-inline-end", gap: "gap", w: "width", h: "height", maxw: "max-width", minh: "min-height" };
const colours = ["red", "orange", "amber", "lime", "green", "teal", "sky", "blue", "violet", "pink", "slate", "stone"];
let framework = "";
for (const [prefix, from] of [["", 0], ["sm-", 640], ["md-", 768], ["lg-", 1024], ["xl-", 1280]]) {
  let block = "";
  for (const [k, prop] of Object.entries(props)) for (const s of sizes) block += $__bt.$__{prefix}$__{k}-$__{s} { $__{prop}: $__{s * 0.25}rem; }\n$__bt;
  colours.forEach((c, i) => { for (let n = 1; n <= 9; n++) for (const [k, prop] of [["text", "color"], ["bg", "background-color"], ["border", "border-color"]])
    block += $__bt.$__{prefix}$__{k}-$__{c}-$__{n}00 { $__{prop}: hsl($__{i * 30} 70% $__{95 - n * 9}%); }\n$__bt; });
  block += block.replace(/^\.([\w-]+) \{/gm, ".hover\\:$1:hover {");                          // and a hover copy of every class
  framework += from ? $__bt@media (min-width: $__{from}px) {\n$__{block}}\n$__bt : block;
}

fs.writeFileSync("css/before.css", $__bt/* 1. the font: a file that asks for another file, and no font-display */
@import url("before-fonts.css");

$__{fs.readFileSync("css/look.css", "utf8")}
/* 6. the light of the lanterns: a huge blur on something as big as the screen */
.glow { position: fixed; inset: 0; z-index: -1; background: radial-gradient(circle at 85% 15%, #8f4a28, transparent 45%), radial-gradient(circle at 10% 80%, #17706a, transparent 40%); filter: blur(80px); }

/* 7. "so that it runs smoother": every card is a layer of its own */
.card { will-change: transform; }

/* 4. the framework */
$__{framework}$__bt);
console.log("css/before.css", Math.round(fs.statSync("css/before.css").size / 1024) + "KB");
~~~

~~~js tools/lh.mjs
// node tools/lh.mjs before.html index.html : Lighthouse (Mobile, performance only), three runs per page
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { chromium } from "playwright-core";
import { lab, URL_ } from "./lab.mjs";

const run = promisify(execFile);          // not execFileSync: it would freeze this process, and the server lives in it
const root = path.resolve(import.meta.dirname, "..");
const cli = path.join(path.dirname(createRequire(import.meta.url).resolve("lighthouse/package.json")), "cli/index.js");
const pages = process.argv.slice(2);
fs.mkdirSync(path.join(root, "reports"), { recursive: true });

await lab(async browser => {
  const chrome = process.env.CHROME_PATH || chromePath();
  for (const page of pages.length ? pages : ["index.html"]) {
    for (let n = 1; n <= 3; n++) {
      const out = path.join(root, "reports", page.replace(/\W+/g, "-") + "-" + n + ".json");
      await run(process.execPath, [cli, URL_ + page, "--only-categories=performance", "--output=json", "--output-path=" + out, "--quiet",
        "--chrome-flags=--headless=new --no-proxy-server"], { env: { ...process.env, CHROME_PATH: chrome } });
      const report = JSON.parse(fs.readFileSync(out, "utf8")), a = report.audits, v = id => a[id].displayValue;
      const failed = Object.values(a).filter(x => x.score !== null && x.score < 0.9 && (x.scoreDisplayMode === "metricSavings" || x.id.endsWith("-insight"))).map(x => x.id);
      console.log(page.padEnd(12) + "| " + Math.round(report.categories.performance.score * 100) + " | FCP " + v("first-contentful-paint") + " | LCP " + v("largest-contentful-paint") +
        " | TBT " + v("total-blocking-time") + " | CLS " + v("cumulative-layout-shift") + (n === 3 ? "\n             " + (failed.join(", ") || "-") : ""));
    }
  }
});

// where Chrome usually is; another place? set CHROME_PATH
function chromePath() {
  const places = { win32: ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"],
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"], linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable"] };
  return (places[process.platform] || []).find(p => fs.existsSync(p)) || chromium.executablePath();
}
~~~

~~~js tools/photos.mjs
// node tools/photos.mjs : art/*.svg → images/ (real pictures, with the grain of a photo), and the fonts from node_modules → fonts/
// what to make is written in photos.json
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const plan = JSON.parse(fs.readFileSync(path.join(root, "photos.json"), "utf8"));
const kb = file => Math.round(fs.statSync(path.join(root, file)).size / 1024) + "KB";

if (plan.fonts) {
  const cairo = path.dirname(createRequire(import.meta.url).resolve("@fontsource/cairo/package.json"));
  fs.mkdirSync(path.join(root, "fonts"), { recursive: true });
  for (const weight of plan.fonts) {
    fs.copyFileSync(path.join(cairo, "files", $__btcairo-arabic-$__{weight}-normal.woff2$__bt), path.join(root, $__btfonts/cairo-$__{weight}.woff2$__bt));
    console.log($__btfonts/cairo-$__{weight}.woff2$__bt, kb($__btfonts/cairo-$__{weight}.woff2$__bt));
  }
}

fs.mkdirSync(path.join(root, "images"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
const page = await browser.newPage();
for (const { art, name, widths, type = "webp", quality = 0.8, grain = 14 } of plan.pictures) {
  const svg = fs.readFileSync(path.join(root, "art", art + ".svg"), "utf8");
  for (const width of widths) {
    const data = await page.evaluate(async ({ svg, width, type, quality, grain }) => {
      const picture = new Image();
      picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await picture.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width, height: Math.round(width * picture.naturalHeight / picture.naturalWidth) });
      const pen = canvas.getContext("2d");
      pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const px = pen.getImageData(0, 0, canvas.width, canvas.height);
      let seed = 7;                                             // the same grain every time, so the files don't change
      for (let i = 0; i < px.data.length; i += 4) {
        seed = (seed * 48271) % 2147483647;
        const g = (seed / 2147483647 - 0.5) * grain;
        px.data[i] += g; px.data[i + 1] += g; px.data[i + 2] += g;
      }
      pen.putImageData(px, 0, 0);
      return canvas.toDataURL("image/" + type, quality);
    }, { svg, width, type, quality, grain });
    const file = $__btimages/$__{name || art}-$__{width}.$__{type}$__bt;
    fs.writeFileSync(path.join(root, file), Buffer.from(data.split(",")[1], "base64"));
    console.log(file, kb(file));
  }
}
await browser.close();
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" rx="24" fill="#ffb52e"/><path d="M24 5v5" stroke="#0f2422" stroke-width="3"/><path d="M19 10h10l5 7H14z" fill="#0f2422"/><path d="M15 19h18l4 15H11z" fill="#e2452f"/><path d="M21 19h6l2 15H19z" fill="#fff6d8"/><path d="M10 34h28l-5 6H15z" fill="#0f2422"/>
</svg>
~~~

~~~svg art/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
<defs><radialGradient id="g"><stop offset="0" stop-color="#ffb52e" stop-opacity=".55"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="1000" fill="#17363a"/><path d="M560 0H1040V560H560z" fill="#0f2430"/><circle cx="640" cy="60" r="5" fill="#f8ecd2"/><circle cx="760" cy="120" r="3" fill="#f8ecd2"/><circle cx="900" cy="50" r="5" fill="#f8ecd2"/><circle cx="980" cy="150" r="3" fill="#f8ecd2"/><circle cx="700" cy="210" r="5" fill="#f8ecd2"/><circle cx="850" cy="230" r="3" fill="#f8ecd2"/>
<path d="M930 90a34 34 0 1 0 30 54a27 27 0 0 1 -30 -54z" fill="#ffe9b0"/>
<path d="M600 640V330L640 330V250Q690 196 740 250V330H860V200H910V330H1000V640z" fill="#0b1c26"/><path d="M640 250Q690 196 740 250z" fill="#1c4550"/><path d="M690 218V176" stroke="#1c4550" stroke-width="6"/><path d="M868 200L885 150L902 200z" fill="#1c4550"/>
<path d="M660 414v-22a9 9 0 0 1 18 0v22z" fill="#ffb52e"/><path d="M700 414v-22a9 9 0 0 1 18 0v22z" fill="#ffb52e"/><path d="M880 334v-22a9 9 0 0 1 18 0v22z" fill="#ffb52e"/><path d="M940 454v-22a9 9 0 0 1 18 0v22z" fill="#ffb52e"/><path d="M780 454v-22a9 9 0 0 1 18 0v22z" fill="#ffb52e"/><path d="M820 514v-22a9 9 0 0 1 18 0v22z" fill="#ffb52e"/>
<path d="M0 0H600L640 1000H0z" fill="#7a4630"/><path d="M1000 0H1600V1000H960z" fill="#8c5234"/><path d="M560 0H600L640 1000H590z" fill="#4e2b22"/><path d="M1000 0H1036L1010 1000H960z" fill="#4e2b22"/>
<path d="M0 60H600M1000 60H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 160H604M996 160H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 260H608M992 260H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 360H612M988 360H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 460H616M984 460H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 560H620M980 560H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 660H624M976 660H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 760H628M972 760H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 860H632M968 860H1600" stroke="#5f3426" stroke-width="5"/><path d="M0 960H636M964 960H1600" stroke="#5f3426" stroke-width="5"/>
<path d="M0 860L640 700H960L1600 860V1000H0z" fill="#3f2a28"/><path d="M0 930L650 740H950L1600 930V1000H0z" fill="#573632"/><path d="M640 700H960L950 740H650z" fill="#2b1d1f"/>
<path d="M70 850V498Q70 306 280 210Q490 306 490 498V850z" fill="#2c1a1d"/><path d="M1110 850V498Q1110 306 1320 210Q1530 306 1530 498V850z" fill="#2c1a1d"/>
<ellipse cx="280" cy="560" rx="200" ry="260" fill="url(#g)"/><ellipse cx="1320" cy="560" rx="200" ry="260" fill="url(#g)"/>
<path d="M50 340Q170 380 280 340T510 340V280H50z" fill="#b23a26"/><path d="M50 340Q80 350 107 352V280H50zM165 356Q222 356 280 340V280H165zM337 334Q394 334 452 350V280H337z" fill="#f8ecd2"/>
<path d="M1090 340Q1210 380 1320 340T1550 340V280H1090z" fill="#1f7a78"/><path d="M1090 340Q1120 350 1147 352V280H1090zM1205 356Q1262 356 1320 340V280H1205zM1377 334Q1434 334 1492 350V280H1377z" fill="#f8ecd2"/>
<rect x="100" y="460" width="150" height="250" fill="#b23a26"/><rect x="100" y="460" width="150" height="35.7" fill="#e8b04a"/><path d="M105.9 477.9L118.8 465L131.6 477.9L118.8 490.7z" fill="#b23a26"/><path d="M143.4 477.9L156.3 465L169.1 477.9L156.3 490.7z" fill="#b23a26"/><path d="M180.9 477.9L193.8 465L206.6 477.9L193.8 490.7z" fill="#b23a26"/><path d="M218.4 477.9L231.3 465L244.1 477.9L231.3 490.7z" fill="#b23a26"/><path d="M105.9 513.6L118.8 500.7L131.6 513.6L118.8 526.4z" fill="#f8ecd2"/><path d="M143.4 513.6L156.3 500.7L169.1 513.6L156.3 526.4z" fill="#f8ecd2"/><path d="M180.9 513.6L193.8 500.7L206.6 513.6L193.8 526.4z" fill="#f8ecd2"/><path d="M218.4 513.6L231.3 500.7L244.1 513.6L231.3 526.4z" fill="#f8ecd2"/><rect x="100" y="531.4" width="150" height="35.7" fill="#1d3f4c"/><path d="M105.9 549.3L118.8 536.4L131.6 549.3L118.8 562.1z" fill="#b23a26"/><path d="M143.4 549.3L156.3 536.4L169.1 549.3L156.3 562.1z" fill="#b23a26"/><path d="M180.9 549.3L193.8 536.4L206.6 549.3L193.8 562.1z" fill="#b23a26"/><path d="M218.4 549.3L231.3 536.4L244.1 549.3L231.3 562.1z" fill="#b23a26"/><path d="M105.9 585L118.8 572.1L131.6 585L118.8 597.9z" fill="#f8ecd2"/><path d="M143.4 585L156.3 572.1L169.1 585L156.3 597.9z" fill="#f8ecd2"/><path d="M180.9 585L193.8 572.1L206.6 585L193.8 597.9z" fill="#f8ecd2"/><path d="M218.4 585L231.3 572.1L244.1 585L231.3 597.9z" fill="#f8ecd2"/><rect x="100" y="602.9" width="150" height="35.7" fill="#e8b04a"/><path d="M105.9 620.7L118.8 607.9L131.6 620.7L118.8 633.6z" fill="#b23a26"/><path d="M143.4 620.7L156.3 607.9L169.1 620.7L156.3 633.6z" fill="#b23a26"/><path d="M180.9 620.7L193.8 607.9L206.6 620.7L193.8 633.6z" fill="#b23a26"/><path d="M218.4 620.7L231.3 607.9L244.1 620.7L231.3 633.6z" fill="#b23a26"/><path d="M105.9 656.4L118.8 643.6L131.6 656.4L118.8 669.3z" fill="#f8ecd2"/><path d="M143.4 656.4L156.3 643.6L169.1 656.4L156.3 669.3z" fill="#f8ecd2"/><path d="M180.9 656.4L193.8 643.6L206.6 656.4L193.8 669.3z" fill="#f8ecd2"/><path d="M218.4 656.4L231.3 643.6L244.1 656.4L231.3 669.3z" fill="#f8ecd2"/><rect x="100" y="674.3" width="150" height="35.7" fill="#1d3f4c"/><path d="M105.9 692.1L118.8 679.3L131.6 692.1L118.8 705z" fill="#b23a26"/><path d="M143.4 692.1L156.3 679.3L169.1 692.1L156.3 705z" fill="#b23a26"/><path d="M180.9 692.1L193.8 679.3L206.6 692.1L193.8 705z" fill="#b23a26"/><path d="M218.4 692.1L231.3 679.3L244.1 692.1L231.3 705z" fill="#b23a26"/><path d="M104 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M113 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M122 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M131 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M140 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M149 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M158 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M167 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M176 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M185 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M194 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M203 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M212 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M221 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M230 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M239 710v12" stroke="#f8ecd2" stroke-width="3"/><path d="M248 710v12" stroke="#f8ecd2" stroke-width="3"/><rect x="300" y="470" width="140" height="230" fill="#1f7a78"/><rect x="300" y="470" width="140" height="32.9" fill="#b23a26"/><path d="M305.7 486.4L317.5 474.6L329.3 486.4L317.5 498.3z" fill="#1f7a78"/><path d="M340.7 486.4L352.5 474.6L364.3 486.4L352.5 498.3z" fill="#1f7a78"/><path d="M375.7 486.4L387.5 474.6L399.3 486.4L387.5 498.3z" fill="#1f7a78"/><path d="M410.7 486.4L422.5 474.6L434.3 486.4L422.5 498.3z" fill="#1f7a78"/><path d="M305.7 519.3L317.5 507.5L329.3 519.3L317.5 531.1z" fill="#f8ecd2"/><path d="M340.7 519.3L352.5 507.5L364.3 519.3L352.5 531.1z" fill="#f8ecd2"/><path d="M375.7 519.3L387.5 507.5L399.3 519.3L387.5 531.1z" fill="#f8ecd2"/><path d="M410.7 519.3L422.5 507.5L434.3 519.3L422.5 531.1z" fill="#f8ecd2"/><rect x="300" y="535.7" width="140" height="32.9" fill="#e8b04a"/><path d="M305.7 552.1L317.5 540.3L329.3 552.1L317.5 564z" fill="#1f7a78"/><path d="M340.7 552.1L352.5 540.3L364.3 552.1L352.5 564z" fill="#1f7a78"/><path d="M375.7 552.1L387.5 540.3L399.3 552.1L387.5 564z" fill="#1f7a78"/><path d="M410.7 552.1L422.5 540.3L434.3 552.1L422.5 564z" fill="#1f7a78"/><path d="M305.7 585L317.5 573.2L329.3 585L317.5 596.8z" fill="#f8ecd2"/><path d="M340.7 585L352.5 573.2L364.3 585L352.5 596.8z" fill="#f8ecd2"/><path d="M375.7 585L387.5 573.2L399.3 585L387.5 596.8z" fill="#f8ecd2"/><path d="M410.7 585L422.5 573.2L434.3 585L422.5 596.8z" fill="#f8ecd2"/><rect x="300" y="601.4" width="140" height="32.9" fill="#b23a26"/><path d="M305.7 617.9L317.5 606L329.3 617.9L317.5 629.7z" fill="#1f7a78"/><path d="M340.7 617.9L352.5 606L364.3 617.9L352.5 629.7z" fill="#1f7a78"/><path d="M375.7 617.9L387.5 606L399.3 617.9L387.5 629.7z" fill="#1f7a78"/><path d="M410.7 617.9L422.5 606L434.3 617.9L422.5 629.7z" fill="#1f7a78"/><path d="M305.7 650.7L317.5 638.9L329.3 650.7L317.5 662.5z" fill="#f8ecd2"/><path d="M340.7 650.7L352.5 638.9L364.3 650.7L352.5 662.5z" fill="#f8ecd2"/><path d="M375.7 650.7L387.5 638.9L399.3 650.7L387.5 662.5z" fill="#f8ecd2"/><path d="M410.7 650.7L422.5 638.9L434.3 650.7L422.5 662.5z" fill="#f8ecd2"/><rect x="300" y="667.1" width="140" height="32.9" fill="#e8b04a"/><path d="M305.7 683.6L317.5 671.7L329.3 683.6L317.5 695.4z" fill="#1f7a78"/><path d="M340.7 683.6L352.5 671.7L364.3 683.6L352.5 695.4z" fill="#1f7a78"/><path d="M375.7 683.6L387.5 671.7L399.3 683.6L387.5 695.4z" fill="#1f7a78"/><path d="M410.7 683.6L422.5 671.7L434.3 683.6L422.5 695.4z" fill="#1f7a78"/><path d="M304 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M313 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M322 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M331 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M340 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M349 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M358 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M367 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M376 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M385 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M394 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M403 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M412 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M421 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M430 700v12" stroke="#f8ecd2" stroke-width="3"/><path d="M439 700v12" stroke="#f8ecd2" stroke-width="3"/>
<path d="M80 760H500V850H80z" fill="#8a5a2c"/><path d="M80 760H500V778H80z" fill="#c08a45"/><g transform="translate(150 742) scale(0.8)"><path d="M-22 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H-24Q-52 6 -56 -28Q-58 -70 -18 -92z" fill="#c8662f"/><path d="M6 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H4Q34 -10 30 -44Q28 -76 6 -92z" fill="#8d3f1b"/><path d="M-55 -40Q0 -22 55 -40L56 -24Q0 -6 -56 -24z" fill="#f0bd5b"/><path d="M-26 -118H26V-106H-26z" fill="#8d3f1b"/></g><g transform="translate(250 744) scale(0.62)"><path d="M-22 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H-24Q-52 6 -56 -28Q-58 -70 -18 -92z" fill="#1f7a78"/><path d="M6 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H4Q34 -10 30 -44Q28 -76 6 -92z" fill="#12504f"/><path d="M-55 -40Q0 -22 55 -40L56 -24Q0 -6 -56 -24z" fill="#f8ecd2"/><path d="M-26 -118H26V-106H-26z" fill="#12504f"/></g><path d="M396 712L380.6 724.7L382.5 744.5L362.7 742.6L350 758L337.3 742.6L317.5 744.5L319.4 724.7L304 712L319.4 699.3L317.5 679.5L337.3 681.4L350 666L362.7 681.4L382.5 679.5L380.6 699.3z" fill="#d99a34"/><path d="M382.4 718.3L369.8 725.1L368.5 739.4L354.7 735.3L343.7 744.4L336.9 731.8L322.6 730.5L326.7 716.7L317.6 705.7L330.2 698.9L331.5 684.6L345.3 688.7L356.3 679.6L363.1 692.2L377.4 693.5L373.3 707.3z" fill="#8a5a1c"/><path d="M374 712L366 718.6L367 729L356.6 728L350 736L343.4 728L333 729L334 718.6L326 712L334 705.4L333 695L343.4 696L350 688L356.6 696L367 695L366 705.4z" fill="#f0bd5b"/><g transform="translate(446 742) scale(0.72)"><path d="M-22 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H-24Q-52 6 -56 -28Q-58 -70 -18 -92z" fill="#e8b04a"/><path d="M6 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H4Q34 -10 30 -44Q28 -76 6 -92z" fill="#a8742a"/><path d="M-55 -40Q0 -22 55 -40L56 -24Q0 -6 -56 -24z" fill="#b23a26"/><path d="M-26 -118H26V-106H-26z" fill="#a8742a"/></g>
<path d="M1100 760H1530V850H1100z" fill="#6d4426"/><path d="M1100 760H1530V778H1100z" fill="#b57f40"/>
<g transform="translate(1180 560) scale(1.05)"><path d="M0 -142V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#1f9a8f"/><path d="M-12 4H12L16 62H-16z" fill="#ffd77a"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#2f62b5"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(1320 520) scale(1.25)"><path d="M0 -162V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#e2452f"/><path d="M-12 4H12L16 62H-16z" fill="#ffb52e"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#1f9a8f"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(1460 570) scale(1.05)"><path d="M0 -142V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#ffb52e"/><path d="M-12 4H12L16 62H-16z" fill="#e2452f"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#f8ecd2"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(1200 700) scale(0.55)"><path d="M0 -52V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#2f62b5"/><path d="M-12 4H12L16 62H-16z" fill="#ff8f5a"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#ffd77a"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(1320 704) scale(0.5)"><path d="M0 -52V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#7cab3c"/><path d="M-12 4H12L16 62H-16z" fill="#ffd77a"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#e2452f"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(1440 700) scale(0.55)"><path d="M0 -52V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#e2452f"/><path d="M-12 4H12L16 62H-16z" fill="#ffb52e"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#1f9a8f"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g>
<path d="M590 130Q800 220 1006 130" stroke="#3b2325" stroke-width="5" fill="none"/><g transform="translate(700 240) scale(0.72)"><path d="M0 -60V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#ffb52e"/><path d="M-12 4H12L16 62H-16z" fill="#e2452f"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#f8ecd2"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(800 262) scale(0.92)"><path d="M0 -60V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#e2452f"/><path d="M-12 4H12L16 62H-16z" fill="#ffb52e"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#1f9a8f"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g><g transform="translate(906 238) scale(0.72)"><path d="M0 -60V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#1f9a8f"/><path d="M-12 4H12L16 62H-16z" fill="#ffd77a"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#2f62b5"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g>
<g transform="translate(790 800)"><path d="M-34 60Q-44 6 -10 -8Q-22 -30 -14 -52L-4 -40H10L20 -52Q28 -30 18 -8Q46 10 36 60z" fill="#e08a3c"/><path d="M36 60Q78 58 74 22" stroke="#e08a3c" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="-5" cy="-25" r="3.500" fill="#0b1a19"/><circle cx="12" cy="-25" r="3.500" fill="#0b1a19"/><path d="M-20 20h14M-24 34h16M24 22h10" stroke="#a85a1f" stroke-width="5"/></g>
<ellipse cx="800" cy="870" rx="360" ry="60" fill="#ffb52e" opacity=".12"/>
</svg>
~~~

~~~svg art/thing-01.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#1f4a47"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<g transform="translate(200 170) scale(1.75)"><path d="M0 -102V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#e2452f"/><path d="M-12 4H12L16 62H-16z" fill="#ffb52e"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#1f9a8f"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g>
</svg>
~~~

~~~svg art/thing-02.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#3c3431"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M52 66H348" stroke="#8a5a1c" stroke-width="12" stroke-linecap="round"/><rect x="84" y="72" width="232" height="244" fill="#b23a26"/><rect x="84" y="72" width="232" height="34.9" fill="#e8b04a"/><path d="M88 89.4L100.6 76.9L113.1 89.4L100.6 102z" fill="#b23a26"/><path d="M121.2 89.4L133.7 76.9L146.3 89.4L133.7 102z" fill="#b23a26"/><path d="M154.3 89.4L166.9 76.9L179.4 89.4L166.9 102z" fill="#b23a26"/><path d="M187.5 89.4L200 76.9L212.5 89.4L200 102z" fill="#b23a26"/><path d="M220.6 89.4L233.1 76.9L245.7 89.4L233.1 102z" fill="#b23a26"/><path d="M253.7 89.4L266.3 76.9L278.8 89.4L266.3 102z" fill="#b23a26"/><path d="M286.9 89.4L299.4 76.9L312 89.4L299.4 102z" fill="#b23a26"/><path d="M88 124.3L100.6 111.7L113.1 124.3L100.6 136.8z" fill="#f8ecd2"/><path d="M121.2 124.3L133.7 111.7L146.3 124.3L133.7 136.8z" fill="#f8ecd2"/><path d="M154.3 124.3L166.9 111.7L179.4 124.3L166.9 136.8z" fill="#f8ecd2"/><path d="M187.5 124.3L200 111.7L212.5 124.3L200 136.8z" fill="#f8ecd2"/><path d="M220.6 124.3L233.1 111.7L245.7 124.3L233.1 136.8z" fill="#f8ecd2"/><path d="M253.7 124.3L266.3 111.7L278.8 124.3L266.3 136.8z" fill="#f8ecd2"/><path d="M286.9 124.3L299.4 111.7L312 124.3L299.4 136.8z" fill="#f8ecd2"/><rect x="84" y="141.7" width="232" height="34.9" fill="#1d3f4c"/><path d="M88 159.1L100.6 146.6L113.1 159.1L100.6 171.7z" fill="#b23a26"/><path d="M121.2 159.1L133.7 146.6L146.3 159.1L133.7 171.7z" fill="#b23a26"/><path d="M154.3 159.1L166.9 146.6L179.4 159.1L166.9 171.7z" fill="#b23a26"/><path d="M187.5 159.1L200 146.6L212.5 159.1L200 171.7z" fill="#b23a26"/><path d="M220.6 159.1L233.1 146.6L245.7 159.1L233.1 171.7z" fill="#b23a26"/><path d="M253.7 159.1L266.3 146.6L278.8 159.1L266.3 171.7z" fill="#b23a26"/><path d="M286.9 159.1L299.4 146.6L312 159.1L299.4 171.7z" fill="#b23a26"/><path d="M88 194L100.6 181.5L113.1 194L100.6 206.5z" fill="#f8ecd2"/><path d="M121.2 194L133.7 181.5L146.3 194L133.7 206.5z" fill="#f8ecd2"/><path d="M154.3 194L166.9 181.5L179.4 194L166.9 206.5z" fill="#f8ecd2"/><path d="M187.5 194L200 181.5L212.5 194L200 206.5z" fill="#f8ecd2"/><path d="M220.6 194L233.1 181.5L245.7 194L233.1 206.5z" fill="#f8ecd2"/><path d="M253.7 194L266.3 181.5L278.8 194L266.3 206.5z" fill="#f8ecd2"/><path d="M286.9 194L299.4 181.5L312 194L299.4 206.5z" fill="#f8ecd2"/><rect x="84" y="211.4" width="232" height="34.9" fill="#e8b04a"/><path d="M88 228.9L100.6 216.3L113.1 228.9L100.6 241.4z" fill="#b23a26"/><path d="M121.2 228.9L133.7 216.3L146.3 228.9L133.7 241.4z" fill="#b23a26"/><path d="M154.3 228.9L166.9 216.3L179.4 228.9L166.9 241.4z" fill="#b23a26"/><path d="M187.5 228.9L200 216.3L212.5 228.9L200 241.4z" fill="#b23a26"/><path d="M220.6 228.9L233.1 216.3L245.7 228.9L233.1 241.4z" fill="#b23a26"/><path d="M253.7 228.9L266.3 216.3L278.8 228.9L266.3 241.4z" fill="#b23a26"/><path d="M286.9 228.9L299.4 216.3L312 228.9L299.4 241.4z" fill="#b23a26"/><path d="M88 263.7L100.6 251.2L113.1 263.7L100.6 276.3z" fill="#f8ecd2"/><path d="M121.2 263.7L133.7 251.2L146.3 263.7L133.7 276.3z" fill="#f8ecd2"/><path d="M154.3 263.7L166.9 251.2L179.4 263.7L166.9 276.3z" fill="#f8ecd2"/><path d="M187.5 263.7L200 251.2L212.5 263.7L200 276.3z" fill="#f8ecd2"/><path d="M220.6 263.7L233.1 251.2L245.7 263.7L233.1 276.3z" fill="#f8ecd2"/><path d="M253.7 263.7L266.3 251.2L278.8 263.7L266.3 276.3z" fill="#f8ecd2"/><path d="M286.9 263.7L299.4 251.2L312 263.7L299.4 276.3z" fill="#f8ecd2"/><rect x="84" y="281.1" width="232" height="34.9" fill="#1d3f4c"/><path d="M88 298.6L100.6 286L113.1 298.6L100.6 311.1z" fill="#b23a26"/><path d="M121.2 298.6L133.7 286L146.3 298.6L133.7 311.1z" fill="#b23a26"/><path d="M154.3 298.6L166.9 286L179.4 298.6L166.9 311.1z" fill="#b23a26"/><path d="M187.5 298.6L200 286L212.5 298.6L200 311.1z" fill="#b23a26"/><path d="M220.6 298.6L233.1 286L245.7 298.6L233.1 311.1z" fill="#b23a26"/><path d="M253.7 298.6L266.3 286L278.8 298.6L266.3 311.1z" fill="#b23a26"/><path d="M286.9 298.6L299.4 286L312 298.6L299.4 311.1z" fill="#b23a26"/><path d="M88 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M97 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M106 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M115 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M124 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M133 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M142 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M151 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M160 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M169 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M178 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M187 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M196 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M205 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M214 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M223 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M232 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M241 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M250 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M259 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M268 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M277 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M286 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M295 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M304 316v12" stroke="#f8ecd2" stroke-width="3"/><path d="M313 316v12" stroke="#f8ecd2" stroke-width="3"/>
</svg>
~~~

~~~svg art/thing-03.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#2d3b4a"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<g transform="translate(200 304) scale(1.85)"><path d="M-22 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H-24Q-52 6 -56 -28Q-58 -70 -18 -92z" fill="#c8662f"/><path d="M6 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H4Q34 -10 30 -44Q28 -76 6 -92z" fill="#8d3f1b"/><path d="M-55 -40Q0 -22 55 -40L56 -24Q0 -6 -56 -24z" fill="#f0bd5b"/><path d="M-26 -118H26V-106H-26z" fill="#8d3f1b"/></g>
</svg>
~~~

~~~svg art/thing-04.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#24413c"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<circle cx="200" cy="200" r="140" fill="#8d451b"/><circle cx="200" cy="196" r="136" fill="#d9803f"/><circle cx="200" cy="196" r="112" fill="none" stroke="#8d451b" stroke-width="5"/><path d="M294 196L262.5 221.9L266.5 262.5L225.9 258.5L200 290L174.1 258.5L133.5 262.5L137.5 221.9L106 196L137.5 170.1L133.5 129.5L174.1 133.5L200 102L225.9 133.5L266.5 129.5L262.5 170.1z" fill="#8d451b"/><path d="M276 196L250.6 216.9L253.7 249.7L220.9 246.6L200 272L179.1 246.6L146.3 249.7L149.4 216.9L124 196L149.4 175.1L146.3 142.3L179.1 145.4L200 120L220.9 145.4L253.7 142.3L250.6 175.1z" fill="#f4b477"/><path d="M258.9 207.4L236 219.8L233.6 245.7L208.6 238.3L188.6 254.9L176.2 232L150.3 229.6L157.7 204.6L141.1 184.6L164 172.2L166.4 146.3L191.4 153.7L211.4 137.1L223.8 160L249.7 162.4L242.3 187.4z" fill="#8d451b"/><path d="M242 196L227.9 207.6L229.7 225.7L211.6 223.9L200 238L188.4 223.9L170.3 225.7L172.1 207.6L158 196L172.1 184.4L170.3 166.3L188.4 168.1L200 154L211.6 168.1L229.7 166.3L227.9 184.4z" fill="#d9803f"/><circle cx="200" cy="196" r="13" fill="#8d451b"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(0 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(15 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(30 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(45 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(60 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(75 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(90 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(105 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(120 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(135 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(150 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(165 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(180 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(195 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(210 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(225 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(240 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(255 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(270 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(285 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(300 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(315 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(330 200 196)"/><circle cx="200" cy="72" r="5" fill="#f4b477" transform="rotate(345 200 196)"/>
</svg>
~~~

~~~svg art/thing-05.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#24413c"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M52 96H348V318H52z" fill="#7a4222"/><path d="M68 112H194V302H68zM206 112H332V302H206z" fill="#f3dfb5"/><path d="M68 112h21l-10.500 78zM68 302h21l-10.500 -78z" fill="#7a4222"/><path d="M89 112h21l-10.500 78zM89 302h21l-10.500 -78z" fill="#b23a26"/><path d="M110 112h21l-10.500 78zM110 302h21l-10.500 -78z" fill="#7a4222"/><path d="M131 112h21l-10.500 78zM131 302h21l-10.500 -78z" fill="#b23a26"/><path d="M152 112h21l-10.500 78zM152 302h21l-10.500 -78z" fill="#7a4222"/><path d="M173 112h21l-10.500 78zM173 302h21l-10.500 -78z" fill="#b23a26"/><path d="M206 112h21l-10.500 78zM206 302h21l-10.500 -78z" fill="#b23a26"/><path d="M227 112h21l-10.500 78zM227 302h21l-10.500 -78z" fill="#7a4222"/><path d="M248 112h21l-10.500 78zM248 302h21l-10.500 -78z" fill="#b23a26"/><path d="M269 112h21l-10.500 78zM269 302h21l-10.500 -78z" fill="#7a4222"/><path d="M290 112h21l-10.500 78zM290 302h21l-10.500 -78z" fill="#b23a26"/><path d="M311 112h21l-10.500 78zM311 302h21l-10.500 -78z" fill="#7a4222"/><circle cx="82" cy="206" r="10" fill="#0b1a19" stroke="#7a4222" stroke-width="2"/><circle cx="82" cy="226" r="10" fill="#fff" stroke="#7a4222" stroke-width="2"/><circle cx="292" cy="206" r="10" fill="#0b1a19" stroke="#7a4222" stroke-width="2"/><circle cx="313" cy="206" r="10" fill="#fff" stroke="#7a4222" stroke-width="2"/><circle cx="124" cy="208" r="10" fill="#0b1a19" stroke="#7a4222" stroke-width="2"/><circle cx="250" cy="210" r="10" fill="#fff" stroke="#7a4222" stroke-width="2"/><rect x="190" y="150" width="20" height="16" fill="#d99a34"/><rect x="190" y="248" width="20" height="16" fill="#d99a34"/>
</svg>
~~~

~~~svg art/thing-06.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#1f4a47"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M96 170Q120 40 200 40T304 170" fill="none" stroke="#96702f" stroke-width="16"/><path d="M70 164H330L298 334H102z" fill="#d9b067"/><rect x="71" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="91" y="172" width="18" height="24" rx="6" fill="#96702f"/><rect x="111" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="131" y="172" width="18" height="24" rx="6" fill="#96702f"/><rect x="151" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="171" y="172" width="18" height="24" rx="6" fill="#96702f"/><rect x="191" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="211" y="172" width="18" height="24" rx="6" fill="#96702f"/><rect x="231" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="251" y="172" width="18" height="24" rx="6" fill="#96702f"/><rect x="271" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="291" y="172" width="18" height="24" rx="6" fill="#96702f"/><rect x="311" y="172" width="18" height="24" rx="6" fill="#d9b067"/><rect x="76.5" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="95.7" y="199" width="17.2" height="24" rx="6" fill="#d9b067"/><rect x="114.8" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="134" y="199" width="17.2" height="24" rx="6" fill="#d9b067"/><rect x="153.1" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="172.3" y="199" width="17.2" height="24" rx="6" fill="#d9b067"/><rect x="191.4" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="210.6" y="199" width="17.2" height="24" rx="6" fill="#d9b067"/><rect x="229.7" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="248.9" y="199" width="17.2" height="24" rx="6" fill="#d9b067"/><rect x="268" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="287.2" y="199" width="17.2" height="24" rx="6" fill="#d9b067"/><rect x="306.3" y="199" width="17.2" height="24" rx="6" fill="#96702f"/><rect x="82" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="100.3" y="226" width="16.3" height="24" rx="6" fill="#b23a26"/><rect x="118.6" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="136.9" y="226" width="16.3" height="24" rx="6" fill="#b23a26"/><rect x="155.2" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="173.5" y="226" width="16.3" height="24" rx="6" fill="#b23a26"/><rect x="191.8" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="210.2" y="226" width="16.3" height="24" rx="6" fill="#b23a26"/><rect x="228.5" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="246.8" y="226" width="16.3" height="24" rx="6" fill="#b23a26"/><rect x="265.1" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="283.4" y="226" width="16.3" height="24" rx="6" fill="#b23a26"/><rect x="301.7" y="226" width="16.3" height="24" rx="6" fill="#d9b067"/><rect x="87.5" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="105" y="253" width="15.5" height="24" rx="6" fill="#d9b067"/><rect x="122.4" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="139.9" y="253" width="15.5" height="24" rx="6" fill="#d9b067"/><rect x="157.3" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="174.8" y="253" width="15.5" height="24" rx="6" fill="#d9b067"/><rect x="192.3" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="209.7" y="253" width="15.5" height="24" rx="6" fill="#d9b067"/><rect x="227.2" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="244.7" y="253" width="15.5" height="24" rx="6" fill="#d9b067"/><rect x="262.1" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="279.6" y="253" width="15.5" height="24" rx="6" fill="#d9b067"/><rect x="297" y="253" width="15.5" height="24" rx="6" fill="#b23a26"/><rect x="93" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="109.6" y="280" width="14.6" height="24" rx="6" fill="#96702f"/><rect x="126.2" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="142.8" y="280" width="14.6" height="24" rx="6" fill="#96702f"/><rect x="159.5" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="176.1" y="280" width="14.6" height="24" rx="6" fill="#96702f"/><rect x="192.7" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="209.3" y="280" width="14.6" height="24" rx="6" fill="#96702f"/><rect x="225.9" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="242.5" y="280" width="14.6" height="24" rx="6" fill="#96702f"/><rect x="259.2" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="275.8" y="280" width="14.6" height="24" rx="6" fill="#96702f"/><rect x="292.4" y="280" width="14.6" height="24" rx="6" fill="#d9b067"/><rect x="98.5" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><rect x="114.3" y="307" width="13.8" height="24" rx="6" fill="#d9b067"/><rect x="130" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><rect x="145.8" y="307" width="13.8" height="24" rx="6" fill="#d9b067"/><rect x="161.6" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><rect x="177.3" y="307" width="13.8" height="24" rx="6" fill="#d9b067"/><rect x="193.1" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><rect x="208.9" y="307" width="13.8" height="24" rx="6" fill="#d9b067"/><rect x="224.7" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><rect x="240.4" y="307" width="13.8" height="24" rx="6" fill="#d9b067"/><rect x="256.2" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><rect x="272" y="307" width="13.8" height="24" rx="6" fill="#d9b067"/><rect x="287.7" y="307" width="13.8" height="24" rx="6" fill="#96702f"/><path d="M62 152H338V174H62z" fill="#96702f"/>
</svg>
~~~

~~~svg art/thing-07.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#3c3431"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M168 60H232L224 92Q216 124 258 176Q300 240 250 336H150Q100 240 142 176Q184 124 176 92z" fill="#1f9a8f"/><path d="M206 60H232L224 92Q216 124 258 176Q300 240 250 336H214Q262 240 224 180Q196 130 206 92z" fill="#116058"/><path d="M150 214Q138 250 152 296" stroke="#a9e4dc" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M160 50H240V66H160z" fill="#a9e4dc"/><path d="M138 186Q200 206 262 186" stroke="#f0bd5b" stroke-width="7" fill="none"/>
</svg>
~~~

~~~svg art/thing-08.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#2d3b4a"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M56 236Q50 150 200 146T344 236Q346 322 200 336T56 236z" fill="#7d3d17"/><path d="M56 226Q56 150 200 146T344 226Q330 276 200 280T56 226z" fill="#b5622c"/><path d="M200 206L340 212" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L321.2 243" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L270 265.7" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L200 274" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L130 265.7" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L78.8 243" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L60 212" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L78.8 181" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L130 158.3" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L200 150" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L270 158.3" stroke="#7d3d17" stroke-width="4"/><path d="M200 206L321.2 181" stroke="#7d3d17" stroke-width="4"/><path d="M60 246Q90 292 200 294T340 246" stroke="#f0bd5b" stroke-width="7" stroke-dasharray="4 11" stroke-linecap="round" fill="none"/><path d="M228 206L218.6 213.7L219.8 225.8L207.7 224.6L200 234L192.3 224.6L180.2 225.8L181.4 213.7L172 206L181.4 198.3L180.2 186.2L192.3 187.4L200 178L207.7 187.4L219.8 186.2L218.6 198.3z" fill="#f0bd5b"/>
</svg>
~~~

~~~svg art/thing-09.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#2d3b4a"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<rect x="70" y="62" width="260" height="268" fill="#b23a26"/><rect x="84" y="76" width="232" height="240" fill="none" stroke="#f8ecd2" stroke-width="6"/><path d="M296 196L263.9 222.5L267.9 263.9L226.5 259.9L200 292L173.5 259.9L132.1 263.9L136.1 222.5L104 196L136.1 169.5L132.1 128.1L173.5 132.1L200 100L226.5 132.1L267.9 128.1L263.9 169.5z" fill="#f8ecd2"/><path d="M278.5 211.3L248 227.8L244.7 262.3L211.5 252.4L184.7 274.5L168.2 244L133.7 240.7L143.6 207.5L121.5 180.7L152 164.2L155.3 129.7L188.5 139.6L215.3 117.5L231.8 148L266.3 151.3L256.4 184.5z" fill="#1f7a78"/><path d="M256 196L237.3 211.4L239.6 235.6L215.4 233.3L200 252L184.6 233.3L160.4 235.6L162.7 211.4L144 196L162.7 180.6L160.4 156.4L184.6 158.7L200 140L215.4 158.7L239.6 156.4L237.3 180.6z" fill="#e8b04a"/><path d="M233.4 202.5L220.4 209.5L219 224.2L204.9 220L193.5 229.4L186.5 216.4L171.8 215L176 200.9L166.6 189.5L179.6 182.5L181 167.8L195.1 172L206.5 162.6L213.5 175.6L228.2 177L224 191.1z" fill="#f8ecd2"/><path d="M136 104L128 110.6L129 121L118.6 120L112 128L105.4 120L95 121L96 110.6L88 104L96 97.4L95 87L105.4 88L112 80L118.6 88L129 87L128 97.4z" fill="#e8b04a"/><path d="M125 104L120.6 107.6L121.2 113.2L115.6 112.6L112 117L108.4 112.6L102.8 113.2L103.4 107.6L99 104L103.4 100.4L102.8 94.8L108.4 95.4L112 91L115.6 95.4L121.2 94.8L120.6 100.4z" fill="#f8ecd2"/><path d="M312 104L304 110.6L305 121L294.6 120L288 128L281.4 120L271 121L272 110.6L264 104L272 97.4L271 87L281.4 88L288 80L294.6 88L305 87L304 97.4z" fill="#e8b04a"/><path d="M301 104L296.6 107.6L297.2 113.2L291.6 112.6L288 117L284.4 112.6L278.8 113.2L279.4 107.6L275 104L279.4 100.4L278.8 94.8L284.4 95.4L288 91L291.6 95.4L297.2 94.8L296.6 100.4z" fill="#f8ecd2"/><path d="M136 288L128 294.6L129 305L118.6 304L112 312L105.4 304L95 305L96 294.6L88 288L96 281.4L95 271L105.4 272L112 264L118.6 272L129 271L128 281.4z" fill="#e8b04a"/><path d="M125 288L120.6 291.6L121.2 297.2L115.6 296.6L112 301L108.4 296.6L102.8 297.2L103.4 291.6L99 288L103.4 284.4L102.8 278.8L108.4 279.4L112 275L115.6 279.4L121.2 278.8L120.6 284.4z" fill="#f8ecd2"/><path d="M312 288L304 294.6L305 305L294.6 304L288 312L281.4 304L271 305L272 294.6L264 288L272 281.4L271 271L281.4 272L288 264L294.6 272L305 271L304 281.4z" fill="#e8b04a"/><path d="M301 288L296.6 291.6L297.2 297.2L291.6 296.6L288 301L284.4 296.6L278.8 297.2L279.4 291.6L275 288L279.4 284.4L278.8 278.8L284.4 279.4L288 275L291.6 279.4L297.2 278.8L296.6 284.4z" fill="#f8ecd2"/>
</svg>
~~~

~~~svg art/thing-10.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#24413c"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M96 120H304Q300 240 236 262V300H276V332H124V300H164V262Q100 240 96 120z" fill="#f4ead6"/><path d="M220 120H304Q300 240 236 262V300H276V332H214V262Q262 226 220 120z" fill="#cdbb98"/><path d="M118 176Q150 160 190 178M126 206Q160 226 196 204" stroke="#cdbb98" stroke-width="6" fill="none"/><ellipse cx="200" cy="120" rx="104" ry="20" fill="#ffd77a"/><path d="M200 112Q176 82 200 44Q226 82 200 112z" fill="#ffb52e"/><path d="M200 108Q190 90 200 72Q212 90 200 108z" fill="#fff6d8"/>
</svg>
~~~

~~~svg art/thing-11.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#1f4a47"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<rect x="78" y="48" width="244" height="288" fill="#4e2b1a"/><rect x="96" y="66" width="208" height="252" fill="#ffb52e"/><path d="M96 66V318" stroke="#a5692f" stroke-width="6"/><path d="M130.6 66V318" stroke="#a5692f" stroke-width="6"/><path d="M165.2 66V318" stroke="#a5692f" stroke-width="6"/><path d="M199.8 66V318" stroke="#a5692f" stroke-width="6"/><path d="M234.4 66V318" stroke="#a5692f" stroke-width="6"/><path d="M269 66V318" stroke="#a5692f" stroke-width="6"/><path d="M303.6 66V318" stroke="#a5692f" stroke-width="6"/><path d="M96 66H304" stroke="#a5692f" stroke-width="6"/><path d="M96 102H304" stroke="#a5692f" stroke-width="6"/><path d="M96 138H304" stroke="#a5692f" stroke-width="6"/><path d="M96 174H304" stroke="#a5692f" stroke-width="6"/><path d="M96 210H304" stroke="#a5692f" stroke-width="6"/><path d="M96 246H304" stroke="#a5692f" stroke-width="6"/><path d="M96 282H304" stroke="#a5692f" stroke-width="6"/><path d="M96 318H304" stroke="#a5692f" stroke-width="6"/><circle cx="96" cy="66" r="10" fill="#a5692f"/><circle cx="130.6" cy="66" r="10" fill="#a5692f"/><circle cx="165.2" cy="66" r="10" fill="#a5692f"/><circle cx="199.8" cy="66" r="10" fill="#a5692f"/><circle cx="234.4" cy="66" r="10" fill="#a5692f"/><circle cx="269" cy="66" r="10" fill="#a5692f"/><circle cx="303.6" cy="66" r="10" fill="#a5692f"/><circle cx="96" cy="102" r="10" fill="#a5692f"/><circle cx="130.6" cy="102" r="10" fill="#a5692f"/><circle cx="165.2" cy="102" r="10" fill="#a5692f"/><circle cx="199.8" cy="102" r="10" fill="#a5692f"/><circle cx="234.4" cy="102" r="10" fill="#a5692f"/><circle cx="269" cy="102" r="10" fill="#a5692f"/><circle cx="303.6" cy="102" r="10" fill="#a5692f"/><circle cx="96" cy="138" r="10" fill="#a5692f"/><circle cx="130.6" cy="138" r="10" fill="#a5692f"/><circle cx="165.2" cy="138" r="10" fill="#a5692f"/><circle cx="199.8" cy="138" r="10" fill="#a5692f"/><circle cx="234.4" cy="138" r="10" fill="#a5692f"/><circle cx="269" cy="138" r="10" fill="#a5692f"/><circle cx="303.6" cy="138" r="10" fill="#a5692f"/><circle cx="96" cy="174" r="10" fill="#a5692f"/><circle cx="130.6" cy="174" r="10" fill="#a5692f"/><circle cx="165.2" cy="174" r="10" fill="#a5692f"/><circle cx="199.8" cy="174" r="10" fill="#a5692f"/><circle cx="234.4" cy="174" r="10" fill="#a5692f"/><circle cx="269" cy="174" r="10" fill="#a5692f"/><circle cx="303.6" cy="174" r="10" fill="#a5692f"/><circle cx="96" cy="210" r="10" fill="#a5692f"/><circle cx="130.6" cy="210" r="10" fill="#a5692f"/><circle cx="165.2" cy="210" r="10" fill="#a5692f"/><circle cx="199.8" cy="210" r="10" fill="#a5692f"/><circle cx="234.4" cy="210" r="10" fill="#a5692f"/><circle cx="269" cy="210" r="10" fill="#a5692f"/><circle cx="303.6" cy="210" r="10" fill="#a5692f"/><circle cx="96" cy="246" r="10" fill="#a5692f"/><circle cx="130.6" cy="246" r="10" fill="#a5692f"/><circle cx="165.2" cy="246" r="10" fill="#a5692f"/><circle cx="199.8" cy="246" r="10" fill="#a5692f"/><circle cx="234.4" cy="246" r="10" fill="#a5692f"/><circle cx="269" cy="246" r="10" fill="#a5692f"/><circle cx="303.6" cy="246" r="10" fill="#a5692f"/><circle cx="96" cy="282" r="10" fill="#a5692f"/><circle cx="130.6" cy="282" r="10" fill="#a5692f"/><circle cx="165.2" cy="282" r="10" fill="#a5692f"/><circle cx="199.8" cy="282" r="10" fill="#a5692f"/><circle cx="234.4" cy="282" r="10" fill="#a5692f"/><circle cx="269" cy="282" r="10" fill="#a5692f"/><circle cx="303.6" cy="282" r="10" fill="#a5692f"/><circle cx="96" cy="318" r="10" fill="#a5692f"/><circle cx="130.6" cy="318" r="10" fill="#a5692f"/><circle cx="165.2" cy="318" r="10" fill="#a5692f"/><circle cx="199.8" cy="318" r="10" fill="#a5692f"/><circle cx="234.4" cy="318" r="10" fill="#a5692f"/><circle cx="269" cy="318" r="10" fill="#a5692f"/><circle cx="303.6" cy="318" r="10" fill="#a5692f"/><path d="M78 48H322V66H78zM78 318H322V336H78z" fill="#4e2b1a"/>
</svg>
~~~

~~~svg art/thing-12.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#3c3431"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M212 116L352 74L360 96L226 146z" fill="#4e2b1a"/><path d="M132 92H238L228 142Q268 196 256 332H114Q102 196 142 142z" fill="#d9803f"/><path d="M198 92H238L228 142Q268 196 256 332H204Q224 206 196 142z" fill="#93481c"/><path d="M124 80H246V98H124z" fill="#93481c"/><path d="M124 84L104 72L132 106z" fill="#d9803f"/><path d="M110 236H259" stroke="#93481c" stroke-width="6"/><path d="M160 58q-14 -16 0 -30M192 54q-14 -16 0 -30" stroke="#f8ecd2" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
</svg>
~~~

~~~svg art/thing-13.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#3c3431"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<g transform="translate(200 170) scale(1.75)"><path d="M0 -102V-50" stroke="#8a5a1c" stroke-width="4"/><circle cy="-46" r="7" fill="none" stroke="#d99a34" stroke-width="4"/>
<path d="M-12 -40H12Q14 -22 34 -8H-34Q-14 -22 -12 -40z" fill="#d99a34"/><path d="M4 -40H12Q14 -22 34 -8H12z" fill="#8a5a1c"/><path d="M-40 -8H40L34 4H-34z" fill="#f0bd5b"/>
<path d="M-34 4H34L44 62H-44z" fill="#1f9a8f"/><path d="M-12 4H12L16 62H-16z" fill="#ffd77a"/><path d="M-34 4L-12 4L-29 33zM34 4L12 4L29 33zM-44 62L-16 62L-29 33zM44 62L16 62L29 33z" fill="#2f62b5"/><circle cy="33" r="11" fill="#fff6d8"/>
<path d="M-34 4L-44 62M-12 4L-16 62M12 4L16 62M34 4L44 62M-39 33H39" stroke="#8a5a1c" stroke-width="4" fill="none"/>
<path d="M-48 62H48L38 78H-38z" fill="#f0bd5b"/><path d="M-30 78H30Q20 98 0 104Q-20 98 -30 78z" fill="#d99a34"/><path d="M6 78H30Q20 98 0 104z" fill="#8a5a1c"/><circle cy="110" r="6" fill="#f0bd5b"/></g>
</svg>
~~~

~~~svg art/thing-14.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#2d3b4a"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M52 66H348" stroke="#8a5a1c" stroke-width="12" stroke-linecap="round"/><rect x="84" y="72" width="232" height="244" fill="#1f7a78"/><rect x="84" y="72" width="232" height="34.9" fill="#e8b04a"/><path d="M88 89.4L100.6 76.9L113.1 89.4L100.6 102z" fill="#1f7a78"/><path d="M121.2 89.4L133.7 76.9L146.3 89.4L133.7 102z" fill="#1f7a78"/><path d="M154.3 89.4L166.9 76.9L179.4 89.4L166.9 102z" fill="#1f7a78"/><path d="M187.5 89.4L200 76.9L212.5 89.4L200 102z" fill="#1f7a78"/><path d="M220.6 89.4L233.1 76.9L245.7 89.4L233.1 102z" fill="#1f7a78"/><path d="M253.7 89.4L266.3 76.9L278.8 89.4L266.3 102z" fill="#1f7a78"/><path d="M286.9 89.4L299.4 76.9L312 89.4L299.4 102z" fill="#1f7a78"/><path d="M88 124.3L100.6 111.7L113.1 124.3L100.6 136.8z" fill="#0f2422"/><path d="M121.2 124.3L133.7 111.7L146.3 124.3L133.7 136.8z" fill="#0f2422"/><path d="M154.3 124.3L166.9 111.7L179.4 124.3L166.9 136.8z" fill="#0f2422"/><path d="M187.5 124.3L200 111.7L212.5 124.3L200 136.8z" fill="#0f2422"/><path d="M220.6 124.3L233.1 111.7L245.7 124.3L233.1 136.8z" fill="#0f2422"/><path d="M253.7 124.3L266.3 111.7L278.8 124.3L266.3 136.8z" fill="#0f2422"/><path d="M286.9 124.3L299.4 111.7L312 124.3L299.4 136.8z" fill="#0f2422"/><rect x="84" y="141.7" width="232" height="34.9" fill="#f8ecd2"/><path d="M88 159.1L100.6 146.6L113.1 159.1L100.6 171.7z" fill="#1f7a78"/><path d="M121.2 159.1L133.7 146.6L146.3 159.1L133.7 171.7z" fill="#1f7a78"/><path d="M154.3 159.1L166.9 146.6L179.4 159.1L166.9 171.7z" fill="#1f7a78"/><path d="M187.5 159.1L200 146.6L212.5 159.1L200 171.7z" fill="#1f7a78"/><path d="M220.6 159.1L233.1 146.6L245.7 159.1L233.1 171.7z" fill="#1f7a78"/><path d="M253.7 159.1L266.3 146.6L278.8 159.1L266.3 171.7z" fill="#1f7a78"/><path d="M286.9 159.1L299.4 146.6L312 159.1L299.4 171.7z" fill="#1f7a78"/><path d="M88 194L100.6 181.5L113.1 194L100.6 206.5z" fill="#0f2422"/><path d="M121.2 194L133.7 181.5L146.3 194L133.7 206.5z" fill="#0f2422"/><path d="M154.3 194L166.9 181.5L179.4 194L166.9 206.5z" fill="#0f2422"/><path d="M187.5 194L200 181.5L212.5 194L200 206.5z" fill="#0f2422"/><path d="M220.6 194L233.1 181.5L245.7 194L233.1 206.5z" fill="#0f2422"/><path d="M253.7 194L266.3 181.5L278.8 194L266.3 206.5z" fill="#0f2422"/><path d="M286.9 194L299.4 181.5L312 194L299.4 206.5z" fill="#0f2422"/><rect x="84" y="211.4" width="232" height="34.9" fill="#e8b04a"/><path d="M88 228.9L100.6 216.3L113.1 228.9L100.6 241.4z" fill="#1f7a78"/><path d="M121.2 228.9L133.7 216.3L146.3 228.9L133.7 241.4z" fill="#1f7a78"/><path d="M154.3 228.9L166.9 216.3L179.4 228.9L166.9 241.4z" fill="#1f7a78"/><path d="M187.5 228.9L200 216.3L212.5 228.9L200 241.4z" fill="#1f7a78"/><path d="M220.6 228.9L233.1 216.3L245.7 228.9L233.1 241.4z" fill="#1f7a78"/><path d="M253.7 228.9L266.3 216.3L278.8 228.9L266.3 241.4z" fill="#1f7a78"/><path d="M286.9 228.9L299.4 216.3L312 228.9L299.4 241.4z" fill="#1f7a78"/><path d="M88 263.7L100.6 251.2L113.1 263.7L100.6 276.3z" fill="#0f2422"/><path d="M121.2 263.7L133.7 251.2L146.3 263.7L133.7 276.3z" fill="#0f2422"/><path d="M154.3 263.7L166.9 251.2L179.4 263.7L166.9 276.3z" fill="#0f2422"/><path d="M187.5 263.7L200 251.2L212.5 263.7L200 276.3z" fill="#0f2422"/><path d="M220.6 263.7L233.1 251.2L245.7 263.7L233.1 276.3z" fill="#0f2422"/><path d="M253.7 263.7L266.3 251.2L278.8 263.7L266.3 276.3z" fill="#0f2422"/><path d="M286.9 263.7L299.4 251.2L312 263.7L299.4 276.3z" fill="#0f2422"/><rect x="84" y="281.1" width="232" height="34.9" fill="#f8ecd2"/><path d="M88 298.6L100.6 286L113.1 298.6L100.6 311.1z" fill="#1f7a78"/><path d="M121.2 298.6L133.7 286L146.3 298.6L133.7 311.1z" fill="#1f7a78"/><path d="M154.3 298.6L166.9 286L179.4 298.6L166.9 311.1z" fill="#1f7a78"/><path d="M187.5 298.6L200 286L212.5 298.6L200 311.1z" fill="#1f7a78"/><path d="M220.6 298.6L233.1 286L245.7 298.6L233.1 311.1z" fill="#1f7a78"/><path d="M253.7 298.6L266.3 286L278.8 298.6L266.3 311.1z" fill="#1f7a78"/><path d="M286.9 298.6L299.4 286L312 298.6L299.4 311.1z" fill="#1f7a78"/><path d="M88 316v12" stroke="#0f2422" stroke-width="3"/><path d="M97 316v12" stroke="#0f2422" stroke-width="3"/><path d="M106 316v12" stroke="#0f2422" stroke-width="3"/><path d="M115 316v12" stroke="#0f2422" stroke-width="3"/><path d="M124 316v12" stroke="#0f2422" stroke-width="3"/><path d="M133 316v12" stroke="#0f2422" stroke-width="3"/><path d="M142 316v12" stroke="#0f2422" stroke-width="3"/><path d="M151 316v12" stroke="#0f2422" stroke-width="3"/><path d="M160 316v12" stroke="#0f2422" stroke-width="3"/><path d="M169 316v12" stroke="#0f2422" stroke-width="3"/><path d="M178 316v12" stroke="#0f2422" stroke-width="3"/><path d="M187 316v12" stroke="#0f2422" stroke-width="3"/><path d="M196 316v12" stroke="#0f2422" stroke-width="3"/><path d="M205 316v12" stroke="#0f2422" stroke-width="3"/><path d="M214 316v12" stroke="#0f2422" stroke-width="3"/><path d="M223 316v12" stroke="#0f2422" stroke-width="3"/><path d="M232 316v12" stroke="#0f2422" stroke-width="3"/><path d="M241 316v12" stroke="#0f2422" stroke-width="3"/><path d="M250 316v12" stroke="#0f2422" stroke-width="3"/><path d="M259 316v12" stroke="#0f2422" stroke-width="3"/><path d="M268 316v12" stroke="#0f2422" stroke-width="3"/><path d="M277 316v12" stroke="#0f2422" stroke-width="3"/><path d="M286 316v12" stroke="#0f2422" stroke-width="3"/><path d="M295 316v12" stroke="#0f2422" stroke-width="3"/><path d="M304 316v12" stroke="#0f2422" stroke-width="3"/><path d="M313 316v12" stroke="#0f2422" stroke-width="3"/>
</svg>
~~~

~~~svg art/thing-15.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#24413c"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<g transform="translate(200 304) scale(1.85)"><path d="M-22 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H-24Q-52 6 -56 -28Q-58 -70 -18 -92z" fill="#1f7a78"/><path d="M6 -110H22L18 -92Q58 -70 56 -28Q52 6 24 20H4Q34 -10 30 -44Q28 -76 6 -92z" fill="#12504f"/><path d="M-55 -40Q0 -22 55 -40L56 -24Q0 -6 -56 -24z" fill="#f8ecd2"/><path d="M-26 -118H26V-106H-26z" fill="#12504f"/></g>
</svg>
~~~

~~~svg art/thing-16.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#1f4a47"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<circle cx="200" cy="200" r="140" fill="#8d9996"/><circle cx="200" cy="196" r="136" fill="#d5dad6"/><circle cx="200" cy="196" r="112" fill="none" stroke="#8d9996" stroke-width="5"/><path d="M294 196L262.5 221.9L266.5 262.5L225.9 258.5L200 290L174.1 258.5L133.5 262.5L137.5 221.9L106 196L137.5 170.1L133.5 129.5L174.1 133.5L200 102L225.9 133.5L266.5 129.5L262.5 170.1z" fill="#8d9996"/><path d="M276 196L250.6 216.9L253.7 249.7L220.9 246.6L200 272L179.1 246.6L146.3 249.7L149.4 216.9L124 196L149.4 175.1L146.3 142.3L179.1 145.4L200 120L220.9 145.4L253.7 142.3L250.6 175.1z" fill="#f5f7f2"/><path d="M258.9 207.4L236 219.8L233.6 245.7L208.6 238.3L188.6 254.9L176.2 232L150.3 229.6L157.7 204.6L141.1 184.6L164 172.2L166.4 146.3L191.4 153.7L211.4 137.1L223.8 160L249.7 162.4L242.3 187.4z" fill="#8d9996"/><path d="M242 196L227.9 207.6L229.7 225.7L211.6 223.9L200 238L188.4 223.9L170.3 225.7L172.1 207.6L158 196L172.1 184.4L170.3 166.3L188.4 168.1L200 154L211.6 168.1L229.7 166.3L227.9 184.4z" fill="#d5dad6"/><circle cx="200" cy="196" r="13" fill="#8d9996"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(0 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(15 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(30 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(45 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(60 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(75 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(90 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(105 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(120 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(135 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(150 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(165 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(180 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(195 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(210 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(225 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(240 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(255 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(270 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(285 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(300 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(315 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(330 200 196)"/><circle cx="200" cy="72" r="5" fill="#f5f7f2" transform="rotate(345 200 196)"/>
</svg>
~~~

~~~svg art/thing-17.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#1f4a47"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M52 96H348V318H52z" fill="#4b2a1c"/><path d="M68 112H194V302H68zM206 112H332V302H206z" fill="#e9d3a4"/><path d="M68 112h21l-10.500 78zM68 302h21l-10.500 -78z" fill="#4b2a1c"/><path d="M89 112h21l-10.500 78zM89 302h21l-10.500 -78z" fill="#1f7a78"/><path d="M110 112h21l-10.500 78zM110 302h21l-10.500 -78z" fill="#4b2a1c"/><path d="M131 112h21l-10.500 78zM131 302h21l-10.500 -78z" fill="#1f7a78"/><path d="M152 112h21l-10.500 78zM152 302h21l-10.500 -78z" fill="#4b2a1c"/><path d="M173 112h21l-10.500 78zM173 302h21l-10.500 -78z" fill="#1f7a78"/><path d="M206 112h21l-10.500 78zM206 302h21l-10.500 -78z" fill="#1f7a78"/><path d="M227 112h21l-10.500 78zM227 302h21l-10.500 -78z" fill="#4b2a1c"/><path d="M248 112h21l-10.500 78zM248 302h21l-10.500 -78z" fill="#1f7a78"/><path d="M269 112h21l-10.500 78zM269 302h21l-10.500 -78z" fill="#4b2a1c"/><path d="M290 112h21l-10.500 78zM290 302h21l-10.500 -78z" fill="#1f7a78"/><path d="M311 112h21l-10.500 78zM311 302h21l-10.500 -78z" fill="#4b2a1c"/><circle cx="82" cy="206" r="10" fill="#0b1a19" stroke="#4b2a1c" stroke-width="2"/><circle cx="82" cy="226" r="10" fill="#fff" stroke="#4b2a1c" stroke-width="2"/><circle cx="292" cy="206" r="10" fill="#0b1a19" stroke="#4b2a1c" stroke-width="2"/><circle cx="313" cy="206" r="10" fill="#fff" stroke="#4b2a1c" stroke-width="2"/><circle cx="124" cy="208" r="10" fill="#0b1a19" stroke="#4b2a1c" stroke-width="2"/><circle cx="250" cy="210" r="10" fill="#fff" stroke="#4b2a1c" stroke-width="2"/><rect x="190" y="150" width="20" height="16" fill="#d99a34"/><rect x="190" y="248" width="20" height="16" fill="#d99a34"/>
</svg>
~~~

~~~svg art/thing-18.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#3c3431"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M96 170Q120 40 200 40T304 170" fill="none" stroke="#8a6428" stroke-width="16"/><path d="M70 164H330L298 334H102z" fill="#cfa055"/><rect x="71" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="91" y="172" width="18" height="24" rx="6" fill="#8a6428"/><rect x="111" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="131" y="172" width="18" height="24" rx="6" fill="#8a6428"/><rect x="151" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="171" y="172" width="18" height="24" rx="6" fill="#8a6428"/><rect x="191" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="211" y="172" width="18" height="24" rx="6" fill="#8a6428"/><rect x="231" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="251" y="172" width="18" height="24" rx="6" fill="#8a6428"/><rect x="271" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="291" y="172" width="18" height="24" rx="6" fill="#8a6428"/><rect x="311" y="172" width="18" height="24" rx="6" fill="#cfa055"/><rect x="76.5" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="95.7" y="199" width="17.2" height="24" rx="6" fill="#cfa055"/><rect x="114.8" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="134" y="199" width="17.2" height="24" rx="6" fill="#cfa055"/><rect x="153.1" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="172.3" y="199" width="17.2" height="24" rx="6" fill="#cfa055"/><rect x="191.4" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="210.6" y="199" width="17.2" height="24" rx="6" fill="#cfa055"/><rect x="229.7" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="248.9" y="199" width="17.2" height="24" rx="6" fill="#cfa055"/><rect x="268" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="287.2" y="199" width="17.2" height="24" rx="6" fill="#cfa055"/><rect x="306.3" y="199" width="17.2" height="24" rx="6" fill="#8a6428"/><rect x="82" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="100.3" y="226" width="16.3" height="24" rx="6" fill="#1f7a78"/><rect x="118.6" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="136.9" y="226" width="16.3" height="24" rx="6" fill="#1f7a78"/><rect x="155.2" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="173.5" y="226" width="16.3" height="24" rx="6" fill="#1f7a78"/><rect x="191.8" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="210.2" y="226" width="16.3" height="24" rx="6" fill="#1f7a78"/><rect x="228.5" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="246.8" y="226" width="16.3" height="24" rx="6" fill="#1f7a78"/><rect x="265.1" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="283.4" y="226" width="16.3" height="24" rx="6" fill="#1f7a78"/><rect x="301.7" y="226" width="16.3" height="24" rx="6" fill="#cfa055"/><rect x="87.5" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="105" y="253" width="15.5" height="24" rx="6" fill="#cfa055"/><rect x="122.4" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="139.9" y="253" width="15.5" height="24" rx="6" fill="#cfa055"/><rect x="157.3" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="174.8" y="253" width="15.5" height="24" rx="6" fill="#cfa055"/><rect x="192.3" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="209.7" y="253" width="15.5" height="24" rx="6" fill="#cfa055"/><rect x="227.2" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="244.7" y="253" width="15.5" height="24" rx="6" fill="#cfa055"/><rect x="262.1" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="279.6" y="253" width="15.5" height="24" rx="6" fill="#cfa055"/><rect x="297" y="253" width="15.5" height="24" rx="6" fill="#1f7a78"/><rect x="93" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="109.6" y="280" width="14.6" height="24" rx="6" fill="#8a6428"/><rect x="126.2" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="142.8" y="280" width="14.6" height="24" rx="6" fill="#8a6428"/><rect x="159.5" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="176.1" y="280" width="14.6" height="24" rx="6" fill="#8a6428"/><rect x="192.7" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="209.3" y="280" width="14.6" height="24" rx="6" fill="#8a6428"/><rect x="225.9" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="242.5" y="280" width="14.6" height="24" rx="6" fill="#8a6428"/><rect x="259.2" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="275.8" y="280" width="14.6" height="24" rx="6" fill="#8a6428"/><rect x="292.4" y="280" width="14.6" height="24" rx="6" fill="#cfa055"/><rect x="98.5" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><rect x="114.3" y="307" width="13.8" height="24" rx="6" fill="#cfa055"/><rect x="130" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><rect x="145.8" y="307" width="13.8" height="24" rx="6" fill="#cfa055"/><rect x="161.6" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><rect x="177.3" y="307" width="13.8" height="24" rx="6" fill="#cfa055"/><rect x="193.1" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><rect x="208.9" y="307" width="13.8" height="24" rx="6" fill="#cfa055"/><rect x="224.7" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><rect x="240.4" y="307" width="13.8" height="24" rx="6" fill="#cfa055"/><rect x="256.2" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><rect x="272" y="307" width="13.8" height="24" rx="6" fill="#cfa055"/><rect x="287.7" y="307" width="13.8" height="24" rx="6" fill="#8a6428"/><path d="M62 152H338V174H62z" fill="#8a6428"/>
</svg>
~~~

~~~svg art/thing-19.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#2d3b4a"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M168 60H232L224 92Q216 124 258 176Q300 240 250 336H150Q100 240 142 176Q184 124 176 92z" fill="#2f62b5"/><path d="M206 60H232L224 92Q216 124 258 176Q300 240 250 336H214Q262 240 224 180Q196 130 206 92z" fill="#1d3f7c"/><path d="M150 214Q138 250 152 296" stroke="#9cc0f0" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M160 50H240V66H160z" fill="#9cc0f0"/><path d="M138 186Q200 206 262 186" stroke="#f0bd5b" stroke-width="7" fill="none"/>
</svg>
~~~

~~~svg art/thing-20.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#24413c"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M56 236Q50 150 200 146T344 236Q346 322 200 336T56 236z" fill="#b9a47a"/><path d="M56 226Q56 150 200 146T344 226Q330 276 200 280T56 226z" fill="#e9dcc0"/><path d="M200 206L340 212" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L321.2 243" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L270 265.7" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L200 274" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L130 265.7" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L78.8 243" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L60 212" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L78.8 181" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L130 158.3" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L200 150" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L270 158.3" stroke="#b9a47a" stroke-width="4"/><path d="M200 206L321.2 181" stroke="#b9a47a" stroke-width="4"/><path d="M60 246Q90 292 200 294T340 246" stroke="#1f7a78" stroke-width="7" stroke-dasharray="4 11" stroke-linecap="round" fill="none"/><path d="M228 206L218.6 213.7L219.8 225.8L207.7 224.6L200 234L192.3 224.6L180.2 225.8L181.4 213.7L172 206L181.4 198.3L180.2 186.2L192.3 187.4L200 178L207.7 187.4L219.8 186.2L218.6 198.3z" fill="#1f7a78"/>
</svg>
~~~

~~~svg art/thing-21.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#24413c"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<rect x="70" y="62" width="260" height="268" fill="#1d3f4c"/><rect x="84" y="76" width="232" height="240" fill="none" stroke="#f8ecd2" stroke-width="6"/><path d="M296 196L263.9 222.5L267.9 263.9L226.5 259.9L200 292L173.5 259.9L132.1 263.9L136.1 222.5L104 196L136.1 169.5L132.1 128.1L173.5 132.1L200 100L226.5 132.1L267.9 128.1L263.9 169.5z" fill="#f8ecd2"/><path d="M278.5 211.3L248 227.8L244.7 262.3L211.5 252.4L184.7 274.5L168.2 244L133.7 240.7L143.6 207.5L121.5 180.7L152 164.2L155.3 129.7L188.5 139.6L215.3 117.5L231.8 148L266.3 151.3L256.4 184.5z" fill="#e8b04a"/><path d="M256 196L237.3 211.4L239.6 235.6L215.4 233.3L200 252L184.6 233.3L160.4 235.6L162.7 211.4L144 196L162.7 180.6L160.4 156.4L184.6 158.7L200 140L215.4 158.7L239.6 156.4L237.3 180.6z" fill="#b23a26"/><path d="M233.4 202.5L220.4 209.5L219 224.2L204.9 220L193.5 229.4L186.5 216.4L171.8 215L176 200.9L166.6 189.5L179.6 182.5L181 167.8L195.1 172L206.5 162.6L213.5 175.6L228.2 177L224 191.1z" fill="#f8ecd2"/><path d="M136 104L128 110.6L129 121L118.6 120L112 128L105.4 120L95 121L96 110.6L88 104L96 97.4L95 87L105.4 88L112 80L118.6 88L129 87L128 97.4z" fill="#b23a26"/><path d="M125 104L120.6 107.6L121.2 113.2L115.6 112.6L112 117L108.4 112.6L102.8 113.2L103.4 107.6L99 104L103.4 100.4L102.8 94.8L108.4 95.4L112 91L115.6 95.4L121.2 94.8L120.6 100.4z" fill="#f8ecd2"/><path d="M312 104L304 110.6L305 121L294.6 120L288 128L281.4 120L271 121L272 110.6L264 104L272 97.4L271 87L281.4 88L288 80L294.6 88L305 87L304 97.4z" fill="#b23a26"/><path d="M301 104L296.6 107.6L297.2 113.2L291.6 112.6L288 117L284.4 112.6L278.8 113.2L279.4 107.6L275 104L279.4 100.4L278.8 94.8L284.4 95.4L288 91L291.6 95.4L297.2 94.8L296.6 100.4z" fill="#f8ecd2"/><path d="M136 288L128 294.6L129 305L118.6 304L112 312L105.4 304L95 305L96 294.6L88 288L96 281.4L95 271L105.4 272L112 264L118.6 272L129 271L128 281.4z" fill="#b23a26"/><path d="M125 288L120.6 291.6L121.2 297.2L115.6 296.6L112 301L108.4 296.6L102.8 297.2L103.4 291.6L99 288L103.4 284.4L102.8 278.8L108.4 279.4L112 275L115.6 279.4L121.2 278.8L120.6 284.4z" fill="#f8ecd2"/><path d="M312 288L304 294.6L305 305L294.6 304L288 312L281.4 304L271 305L272 294.6L264 288L272 281.4L271 271L281.4 272L288 264L294.6 272L305 271L304 281.4z" fill="#b23a26"/><path d="M301 288L296.6 291.6L297.2 297.2L291.6 296.6L288 301L284.4 296.6L278.8 297.2L279.4 291.6L275 288L279.4 284.4L278.8 278.8L284.4 279.4L288 275L291.6 279.4L297.2 278.8L296.6 284.4z" fill="#f8ecd2"/>
</svg>
~~~

~~~svg art/thing-22.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#1f4a47"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M96 120H304Q300 240 236 262V300H276V332H124V300H164V262Q100 240 96 120z" fill="#f1cfae"/><path d="M220 120H304Q300 240 236 262V300H276V332H214V262Q262 226 220 120z" fill="#c99872"/><path d="M118 176Q150 160 190 178M126 206Q160 226 196 204" stroke="#c99872" stroke-width="6" fill="none"/><ellipse cx="200" cy="120" rx="104" ry="20" fill="#ffe9b0"/><path d="M200 112Q176 82 200 44Q226 82 200 112z" fill="#ffb52e"/><path d="M200 108Q190 90 200 72Q212 90 200 108z" fill="#fff6d8"/>
</svg>
~~~

~~~svg art/thing-23.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#3c3431"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<rect x="78" y="48" width="244" height="288" fill="#6d4426"/><rect x="96" y="66" width="208" height="252" fill="#ffb52e"/><path d="M96 66V318" stroke="#c08a45" stroke-width="6"/><path d="M130.6 66V318" stroke="#c08a45" stroke-width="6"/><path d="M165.2 66V318" stroke="#c08a45" stroke-width="6"/><path d="M199.8 66V318" stroke="#c08a45" stroke-width="6"/><path d="M234.4 66V318" stroke="#c08a45" stroke-width="6"/><path d="M269 66V318" stroke="#c08a45" stroke-width="6"/><path d="M303.6 66V318" stroke="#c08a45" stroke-width="6"/><path d="M96 66H304" stroke="#c08a45" stroke-width="6"/><path d="M96 102H304" stroke="#c08a45" stroke-width="6"/><path d="M96 138H304" stroke="#c08a45" stroke-width="6"/><path d="M96 174H304" stroke="#c08a45" stroke-width="6"/><path d="M96 210H304" stroke="#c08a45" stroke-width="6"/><path d="M96 246H304" stroke="#c08a45" stroke-width="6"/><path d="M96 282H304" stroke="#c08a45" stroke-width="6"/><path d="M96 318H304" stroke="#c08a45" stroke-width="6"/><circle cx="96" cy="66" r="10" fill="#c08a45"/><circle cx="130.6" cy="66" r="10" fill="#c08a45"/><circle cx="165.2" cy="66" r="10" fill="#c08a45"/><circle cx="199.8" cy="66" r="10" fill="#c08a45"/><circle cx="234.4" cy="66" r="10" fill="#c08a45"/><circle cx="269" cy="66" r="10" fill="#c08a45"/><circle cx="303.6" cy="66" r="10" fill="#c08a45"/><circle cx="96" cy="102" r="10" fill="#c08a45"/><circle cx="130.6" cy="102" r="10" fill="#c08a45"/><circle cx="165.2" cy="102" r="10" fill="#c08a45"/><circle cx="199.8" cy="102" r="10" fill="#c08a45"/><circle cx="234.4" cy="102" r="10" fill="#c08a45"/><circle cx="269" cy="102" r="10" fill="#c08a45"/><circle cx="303.6" cy="102" r="10" fill="#c08a45"/><circle cx="96" cy="138" r="10" fill="#c08a45"/><circle cx="130.6" cy="138" r="10" fill="#c08a45"/><circle cx="165.2" cy="138" r="10" fill="#c08a45"/><circle cx="199.8" cy="138" r="10" fill="#c08a45"/><circle cx="234.4" cy="138" r="10" fill="#c08a45"/><circle cx="269" cy="138" r="10" fill="#c08a45"/><circle cx="303.6" cy="138" r="10" fill="#c08a45"/><circle cx="96" cy="174" r="10" fill="#c08a45"/><circle cx="130.6" cy="174" r="10" fill="#c08a45"/><circle cx="165.2" cy="174" r="10" fill="#c08a45"/><circle cx="199.8" cy="174" r="10" fill="#c08a45"/><circle cx="234.4" cy="174" r="10" fill="#c08a45"/><circle cx="269" cy="174" r="10" fill="#c08a45"/><circle cx="303.6" cy="174" r="10" fill="#c08a45"/><circle cx="96" cy="210" r="10" fill="#c08a45"/><circle cx="130.6" cy="210" r="10" fill="#c08a45"/><circle cx="165.2" cy="210" r="10" fill="#c08a45"/><circle cx="199.8" cy="210" r="10" fill="#c08a45"/><circle cx="234.4" cy="210" r="10" fill="#c08a45"/><circle cx="269" cy="210" r="10" fill="#c08a45"/><circle cx="303.6" cy="210" r="10" fill="#c08a45"/><circle cx="96" cy="246" r="10" fill="#c08a45"/><circle cx="130.6" cy="246" r="10" fill="#c08a45"/><circle cx="165.2" cy="246" r="10" fill="#c08a45"/><circle cx="199.8" cy="246" r="10" fill="#c08a45"/><circle cx="234.4" cy="246" r="10" fill="#c08a45"/><circle cx="269" cy="246" r="10" fill="#c08a45"/><circle cx="303.6" cy="246" r="10" fill="#c08a45"/><circle cx="96" cy="282" r="10" fill="#c08a45"/><circle cx="130.6" cy="282" r="10" fill="#c08a45"/><circle cx="165.2" cy="282" r="10" fill="#c08a45"/><circle cx="199.8" cy="282" r="10" fill="#c08a45"/><circle cx="234.4" cy="282" r="10" fill="#c08a45"/><circle cx="269" cy="282" r="10" fill="#c08a45"/><circle cx="303.6" cy="282" r="10" fill="#c08a45"/><circle cx="96" cy="318" r="10" fill="#c08a45"/><circle cx="130.6" cy="318" r="10" fill="#c08a45"/><circle cx="165.2" cy="318" r="10" fill="#c08a45"/><circle cx="199.8" cy="318" r="10" fill="#c08a45"/><circle cx="234.4" cy="318" r="10" fill="#c08a45"/><circle cx="269" cy="318" r="10" fill="#c08a45"/><circle cx="303.6" cy="318" r="10" fill="#c08a45"/><path d="M78 48H322V66H78zM78 318H322V336H78z" fill="#6d4426"/>
</svg>
~~~

~~~svg art/thing-24.svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#2d3b4a"/><ellipse cx="200" cy="342" rx="138" ry="18" fill="#0b1a19" opacity=".35"/>
<path d="M212 116L352 74L360 96L226 146z" fill="#4e2b1a"/><path d="M132 92H238L228 142Q268 196 256 332H114Q102 196 142 142z" fill="#d5dad6"/><path d="M198 92H238L228 142Q268 196 256 332H204Q224 206 196 142z" fill="#8d9996"/><path d="M124 80H246V98H124z" fill="#8d9996"/><path d="M124 84L104 72L132 106z" fill="#d5dad6"/><path d="M110 236H259" stroke="#8d9996" stroke-width="6"/><path d="M160 58q-14 -16 0 -30M192 54q-14 -16 0 -30" stroke="#f8ecd2" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
</svg>
~~~`,
          start: R`**١. فولدر المعمل. مرة واحدة للوحدة كلها.** الست مشاريع اللي هنا بيستخدموا نفس المكتبات، فبتنزّلها مرة في فولدر فوقهم كلهم:

~~~bash
mkdir perf-lab
cd perf-lab
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 lighthouse@13.9.1 @axe-core/playwright@4.14.1 @fontsource/cairo@6.0.0
~~~

Node لما ميلاقيش [[node_modules]] جنب الملف بيطلع فولدر لفوق ويدوّر، فكل مشروع جوه [[perf-lab]] هيلاقيهم. والمتصفح هو Chrome اللي عندك، مفيش تنزيل متصفح تاني.

**٢. نزّل الملفات الجاهزة وفكّها جوه [[perf-lab]].** افتح «ملفات جاهزة» اللي فوق ونزّل [[rescue.zip]]. لازم يبقى عندك [[perf-lab/rescue/tools]]، مش [[perf-lab/rescue/rescue/tools]].

~~~bash
cd rescue
node tools/photos.mjs
node tools/make-slow.mjs
code .
~~~

الأول بيعمل الصور والخط، والتاني بيكتب [[css/before.css]] بـ 289KB.

**٣. شوفها واقفل الكود.** **شوف الصفحة من السيرفر، مش بدبل كليك:** [[node tools/serve.mjs]]، وسيبه شغال، وافتح [[http://localhost:8817/before.html]]. من [[file:///]] المتصفح بيرفض الـ preload بتاع الخط ومفيش شبكة تتقاس. ولما تخلّص المشروع اقفله بـ [[Ctrl+C]]: لو فضل شغال، أدوات المشروع اللي بعده هتقيس الصفحة دي. قبل ما تقرا أي سطر، شغّل Lighthouse من DevTools على Mobile، واكتب هو شايف إيه.

**٤. دوّر على اللي Lighthouse مشافهوش.** اللي بيحصل وانت بتستخدم الصفحة محتاج أدوات تانية:

| الأداة | افتحها منين | بتمسك إيه |
|---|---|---|
| Coverage | [[Ctrl+Shift+P]] واكتب Coverage | CSS بينزل ومحدش بيستخدمه |
| Performance | سجّل وانت نازل | Forced reflow والسطر اللي عمله |
| Layers | [[Ctrl+Shift+P]] واكتب Layers | كام طبقة، وكل واحدة موجودة ليه |
| Network | عمود Initiator | الخط بيبدأ متأخر ليه |

**٥. خد أرقام «قبل» كلها مرة واحدة:**

~~~bash
node tools/diagnose.mjs
node tools/lh.mjs before.html
~~~

**٦. صلّح واحدة واحدة.** انسخ [[before.html]] لـ [[index.html]]، وخلّيها تاخد [[look.css]] و [[fix.css]] و [[app.js]]. بعد كل تصليح شغّل [[diagnose.mjs]] واكتب الرقم في [[REPORT.md]] على طول. لو صلّحت التمانية مرة واحدة مش هتعرف مين اللي فرق.

**٧. التقرير.** سطر لكل مشكلة. وبعدها افتح الحل.`,
          done: R`التقرير فيه لكل مشكلة: العَرَض، والأداة اللي كشفتها، والسبب، والتصليح، والرقم قبل وبعد. و Lighthouse على Mobile من تحت الـ 80 لـ 90 أو أكتر. والصفحتين جنب بعض شكلهم واحد.`,
          ext: R`شغّل Lighthouse CI في GitHub Action على كل PR، وحط حد لـ LCP و CLS وحجم الـ CSS. لو حد رجّع مشكلة من التمانية، الـ PR يقف لوحده.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>دكّان: حاجات معمولة بإيد</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="preload" href="fonts/cairo-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/look.css">
  <link rel="stylesheet" href="css/fix.css">
  <script src="js/app.js" defer></script>
</head>
<body>
  <div class="glow" aria-hidden="true"></div>
  <aside class="slot" aria-label="عرض الشحن"></aside>
  <header class="top">
    <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="44" height="44"> دكّان</a>
    <nav aria-label="الموقع"><a href="#new">وصل جديد</a><a href="#hands">الصنايعية</a></nav>
  </header>
  <main id="top">
    <section class="hero">
      <div class="hero__text">
        <h1>السوق كله سهران</h1>
        <p>فوانيس وكليم ونحاس، كل قطعة طالعة من إيد صنايعي، وعليها اسمه.</p>
        <a class="button" href="#new">اتفرّج على اللي وصل</a>
      </div>
      <img src="images/hero-960.webp" srcset="images/hero-480.webp 480w, images/hero-960.webp 960w, images/hero-1600.webp 1600w"
           sizes="(min-width: 60rem) 58vw, 100vw" width="1600" height="1000" fetchpriority="high" alt="حارة في السوق بالليل، فوانيس ملوّنة متعلّقة ومحلين مفتوحين">
    </section>

    <section class="new" id="new" aria-labelledby="new-title">
      <h2 id="new-title">وصل جديد</h2>
      <ul class="grid">
        <li class="card"><img src="images/thing-01-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>فانوس نحاس بإزاز ملوّن</h3><p>٦٥٠ ج</p></li>
        <li class="card"><img src="images/thing-02-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كليم صوف مترين</h3><p>١٬٤٠٠ ج</p></li>
        <li class="card"><img src="images/thing-03-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>جرّة فخار بحزام دهبي</h3><p>٣٢٠ ج</p></li>
        <li class="card"><img src="images/thing-04-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>صينية نحاس نقش نجمة</h3><p>٨٨٠ ج</p></li>
        <li class="card"><img src="images/thing-05-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>طاولة صدف وخشب زان</h3><p>١٬١٥٠ ج</p></li>
        <li class="card"><img src="images/thing-06-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>قفة خوص بخط أحمر</h3><p>٢١٠ ج</p></li>
        <li class="card"><img src="images/thing-07-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>زهرية إزاز منفوخ</h3><p>٢٩٠ ج</p></li>
        <li class="card"><img src="images/thing-08-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>بوف جلد متخيّط بإيد</h3><p>٩٦٠ ج</p></li>
        <li class="card"><img src="images/thing-09-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>لوحة خيامية نجمة</h3><p>٥٤٠ ج</p></li>
        <li class="card"><img src="images/thing-10-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>شمعدان مرمر</h3><p>٣٨٠ ج</p></li>
        <li class="card"><img src="images/thing-11-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>شباك مشربية</h3><p>١٬٧٠٠ ج</p></li>
        <li class="card"><img src="images/thing-12-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كنكة نحاس كبيرة</h3><p>٢٦٠ ج</p></li>
        <li class="card"><img src="images/thing-13-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>فانوس أزرق وتركواز</h3><p>٦٥٠ ج</p></li>
        <li class="card"><img src="images/thing-14-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كليم أخضر للمدخل</h3><p>١٬٢٥٠ ج</p></li>
        <li class="card"><img src="images/thing-15-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>زير صغير تركواز</h3><p>٣٤٠ ج</p></li>
        <li class="card"><img src="images/thing-16-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>صينية فضة نقش نجمة</h3><p>٩٩٠ ج</p></li>
        <li class="card"><img src="images/thing-17-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>طاولة جوز بأخضر</h3><p>١٬٢٠٠ ج</p></li>
        <li class="card"><img src="images/thing-18-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>قفة خوص للشط</h3><p>٢٣٠ ج</p></li>
        <li class="card"><img src="images/thing-19-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>زهرية كحلي</h3><p>٣١٠ ج</p></li>
        <li class="card"><img src="images/thing-20-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>بوف جلد فاتح</h3><p>٩٩٠ ج</p></li>
        <li class="card"><img src="images/thing-21-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>خيامية ليل ودهب</h3><p>٥٦٠ ج</p></li>
        <li class="card"><img src="images/thing-22-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>شمعدان مرمر وردي</h3><p>٤١٠ ج</p></li>
        <li class="card"><img src="images/thing-23-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>مشربية خشب فاتح</h3><p>١٬٦٥٠ ج</p></li>
        <li class="card"><img src="images/thing-24-400.webp" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كنكة فضي</h3><p>٣٠٠ ج</p></li>
      </ul>
    </section>

    <section class="hands" id="hands" aria-labelledby="hands-title">
      <h2 id="hands-title">مين عمل ده؟</h2>
      <dl>
        <div><dt>عم رجب، النحاس</dt><dd>بينقش بمسمار وشاكوش من ٤٠ سنة، ومبيرسمش قبلها.</dd></div>
        <div><dt>أم هاشم، الكليم</dt><dd>كل كليم بياخد ٣ أسابيع على النول، ولونه من قشر الرمان.</dd></div>
        <div><dt>يوسف، الإزاز</dt><dd>بينفخ الإزاز المكسور من تاني. مفيش قطعتين زي بعض.</dd></div>
      </dl>
    </section>
  </main>
  <footer class="end"><p>دكّان، متجر متخيل.</p></footer>
</body>
</html>
~~~

~~~css css/fix.css
/* 1. the font: declared here (no @import), the words show at once, and they wait in a system font of the same width */
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-400.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Cairo"; src: url("../fonts/cairo-700.woff2") format("woff2"); font-weight: 700; font-display: swap; }
@font-face { font-family: "Cairo wait"; src: local("Segoe UI"); font-weight: 400; size-adjust: 98.9%; }
@font-face { font-family: "Cairo wait"; src: local("Segoe UI Bold"); font-weight: 700; size-adjust: 106.4%; }

/* 6. the same light with no filter: a wide gradient is soft already */
.glow { position: fixed; inset: 0; z-index: -1; background: radial-gradient(circle at 85% 15%, #7a4227, transparent 55%), radial-gradient(circle at 10% 80%, #155f5a, transparent 50%); }

/* 7. no will-change on the cards: nothing on them moves */

/* 8. the offer's place is booked before the offer comes */
.slot { min-height: 3.2rem; background: #ffb52e; }
~~~

~~~js js/app.js
// 5. nobody reads places on scroll: the browser says when a card comes into the screen
const seen = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); }
});
document.querySelectorAll(".card").forEach(card => seen.observe(card));

// the header changes when the hero's first line leaves the top of the screen
new IntersectionObserver(([e]) => document.querySelector(".top").classList.toggle("moved", !e.isIntersecting), { rootMargin: "-10px 0px 0px" })
  .observe(document.querySelector(".slot"));

// 8. the offer fills a place that is already there
setTimeout(() => {
  document.querySelector(".slot").innerHTML = '<p class="banner">الشحن علينا لأي طلب فوق ٥٠٠ ج</p>';
}, 1000);
~~~

~~~md REPORT.md
# دكّان: إنقاذ الأداء

$__btbefore.html$__bt قبل، و $__btindex.html$__bt بعد. الشكل واحد.

Lighthouse 13.9.1، Mobile، تلات مرات ورا بعض:

| | Performance | FCP | LCP | CLS |
|---|---|---|---|---|
| قبل | 67، 67، 68 | 2.4 s | 4.7 لـ 5.0 s | 0.238 |
| بعد | 99، 99، 99 | 0.9 s | 2.3 s | 0 |

باقي الأرقام من $__btnode tools/diagnose.mjs$__bt: شبكة Slow 4G ومعالج أبطأ ٤ مرات للخط والنطّات، والمعالج البطيء لوحده للباقي.

| # | العَرَض | الأداة | السبب | التصليح | قبل | بعد |
|---|---|---|---|---|---|---|
| ١ | مفيش كلام لمدة ٦ ثواني | Network، عمود Initiator | الخط في ملف CSS جوه ملف CSS ($__bt@import$__bt)، ومن غير $__btfont-display$__bt | $__bt@font-face$__bt في $__btfix.css$__bt بـ $__btswap$__bt، و preload للعريض، وخط انتظار بـ $__btsize-adjust$__bt | الخط بدأ 5467ms، وأول رسم 6020ms | 621ms و 1588ms |
| ٢ | صورة السوق آخر حاجة توصل | Lighthouse: lcp-discovery-insight | $__btloading="lazy"$__bt على أكبر صورة في أول شاشة | $__btfetchpriority="high"$__bt و $__btsrcset$__bt بتلات مقاسات | LCP 5.0 s | 2.3 s |
| ٣ | الكروت بتنط لما الصور توصل | Lighthouse: unsized-images | ٢٤ صورة من غير $__btwidth$__bt و $__btheight$__bt | المقاسات في الـ HTML | نطّة 0.1806 | 0 |
| ٤ | الصفحة بتستنى ملف كبير | Coverage | framework كامل ومحدش بيستخدمه | $__btlook.css$__bt و $__btfix.css$__bt بس | 289KB، منهم 99% مش مستخدم | 4KB |
| ٥ | الـ scroll بيقطّع | Performance: Forced reflow في $__btmarkSeen$__bt | قراية مكان كارت وكتابة على اللي قبله في نفس اللفة | $__btIntersectionObserver$__bt للكروت وللهيدر | 21 forced layout | 0 |
| ٦ | لف الموبايل تقيل | Performance: raster وقت اللف | $__btfilter: blur(80px)$__bt على عنصر قد الشاشة | $__btradial-gradient$__bt أوسع من غير filter | 61ms في ٥ لفّات | 17ms |
| ٧ | ذاكرة كارت الشاشة | Layers | $__btwill-change$__bt على ٢٤ كارت | اتشال | 29 طبقة | 5 |
| ٨ | الصفحة بتنزل بعد ثانية | Lighthouse: layout-shifts | العرض بيتحط فوق كل حاجة | مكانه محجوز بـ $__btmin-height$__bt | نطّة 0.057 | 0 |

## ملاحظات

- Lighthouse مسك ٥ من ٨: ١ و ٢ و ٣ و ٤ و ٨. التلاتة التانيين بيحصلوا وانت بتستخدم الصفحة، مش وهي بتفتح.
- فاضل $__btcache-insight$__bt: سيرفر التجربة مبيبعتش $__btCache-Control$__bt. على السيرفر الحقيقي ده سطر إعدادات.

## إزاي تعيده

    node tools/lh.mjs before.html index.html
    node tools/diagnose.mjs

الأرقام بالمللي ثانية هتختلف مع سرعة الجهاز. قارن النسبة بين القديم والجديد، مش الرقم لوحده.
~~~

**ملخص التقرير:**

| المشكلة | الأداة اللي كشفتها | قبل | بعد |
|---|---|---|---|
| الخط متأخر | Network | 5467ms | 621ms |
| الهيرو lazy | Lighthouse | LCP 5.0 s | 2.3 s |
| صور من غير مقاسات | Lighthouse | 0.1806 | 0 |
| CSS زيادة | Coverage | 289KB | 4KB |
| سكربت الـ scroll | Performance | 21 forced | 0 |
| الـ blur | Performance | 61ms | 17ms |
| [[will-change]] | Layers | 29 طبقة | 5 |
| العرض المتأخر | Lighthouse | 0.057 | 0 |

~~~view 760 760 دكّان بعد الإنقاذ (الصور هنا svg، والكلام بخط الجهاز)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>دكّان: حاجات معمولة بإيد</title>
  <link rel="icon" href="images/logo.svg">
  <style>
/* «دكّان»: the look of the shop, clean. before.css is this file with the faults and the framework glued to it */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #0f2422; color: #f8ecd2; font: 400 1.1rem/1.8 "Cairo", "Cairo wait", system-ui, sans-serif; }
:focus-visible { outline: 3px solid #ffb52e; outline-offset: 3px; }

.banner { margin: 0; padding: 0.6rem 1rem; background: #ffb52e; color: #0f2422; font-weight: 700; text-align: center; }
.top { position: sticky; inset-block-start: 0; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.6rem clamp(1rem, 4vw, 3rem); }
.top.moved { background: #0f2422; box-shadow: 0 2px 0 #c8662f; }
.brand { display: flex; align-items: center; gap: 0.6rem; color: inherit; font-size: 1.7rem; font-weight: 700; line-height: 1.4; text-decoration: none; }
.top nav { display: flex; gap: 1.5rem; }
.top nav a { padding-block: 0.25rem; color: inherit; font-weight: 700; text-decoration: none; }
.top nav a:hover { text-decoration: underline; text-underline-offset: 0.35em; }

.hero { display: grid; align-items: center; gap: 1.5rem; padding-block-end: 1rem; }
.hero img { display: block; width: 100%; height: auto; }
.hero__text { padding: 1rem clamp(1rem, 4vw, 3rem); }
.hero h1 { margin: 0; font-size: clamp(2.6rem, 1rem + 5.6vw, 5.6rem); line-height: 1.25; }
.hero p { margin: 0.75rem 0 1.5rem; max-width: 26rem; font-size: 1.25rem; }
.button { display: inline-block; padding: 0.65rem 1.6rem; background: #ffb52e; color: #0f2422; font-weight: 700; text-decoration: none; }
.button:hover { background: #ffd77a; }
@media (min-width: 60rem) {
  .hero { grid-template-columns: 42% 58%; gap: 0; }
  .hero img { border-start-start-radius: 0; border-start-end-radius: 0; border-end-start-radius: 0; border-start-start-radius: 50% 40%; }
}

.new { padding: 2.5rem clamp(1rem, 4vw, 3rem); }
h2 { margin: 0 0 1.25rem; font-size: clamp(1.9rem, 1.3rem + 2.4vw, 3rem); line-height: 1.35; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr)); gap: 1.75rem 1.25rem; margin: 0; padding: 0; list-style: none; }
.card { padding-block-end: 0.75rem; border-block-end: 3px solid #3d5a55; }
.card.seen { border-color: #ffb52e; }
.card img { display: block; width: 100%; height: auto; }
.card h3 { margin: 0.75rem 0 0; font-size: 1.2rem; line-height: 1.5; }
.card p { margin: 0; color: #ffcf6b; font-size: 1.15rem; font-weight: 700; }
@media (max-width: 34rem) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem 0.75rem; } .card h3 { font-size: 1.05rem; } }

.hands { padding: 3rem clamp(1rem, 4vw, 3rem); background: #f8ecd2; color: #0f2422; }
.hands dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); gap: 1.5rem 2.5rem; margin: 0; }
.hands dt { font-size: 1.35rem; font-weight: 700; }
.hands dd { margin: 0; }
.end { padding: 1.25rem clamp(1rem, 4vw, 3rem); }
.end p { margin: 0; }
  </style>
  <style>
/* 1. the font: declared here (no @import), the words show at once, and they wait in a system font of the same width */
@font-face { font-family: "Cairo wait"; src: local("Segoe UI"); font-weight: 400; size-adjust: 98.9%; }
@font-face { font-family: "Cairo wait"; src: local("Segoe UI Bold"); font-weight: 700; size-adjust: 106.4%; }

/* 6. the same light with no filter: a wide gradient is soft already */
.glow { position: fixed; inset: 0; z-index: -1; background: radial-gradient(circle at 85% 15%, #7a4227, transparent 55%), radial-gradient(circle at 10% 80%, #155f5a, transparent 50%); }

/* 7. no will-change on the cards: nothing on them moves */

/* 8. the offer's place is booked before the offer comes */
.slot { min-height: 3.2rem; background: #ffb52e; }
  </style>
  <script src="js/app.js" defer></script>
</head>
<body>
  <div class="glow" aria-hidden="true"></div>
  <aside class="slot" aria-label="عرض الشحن"></aside>
  <header class="top">
    <a class="brand" href="#top"><img src="images/logo.svg" alt="" width="44" height="44"> دكّان</a>
    <nav aria-label="الموقع"><a href="#new">وصل جديد</a><a href="#hands">الصنايعية</a></nav>
  </header>
  <main id="top">
    <section class="hero">
      <div class="hero__text">
        <h1>السوق كله سهران</h1>
        <p>فوانيس وكليم ونحاس، كل قطعة طالعة من إيد صنايعي، وعليها اسمه.</p>
        <a class="button" href="#new">اتفرّج على اللي وصل</a>
      </div>
      <img src="art/hero.svg" width="1600" height="1000" fetchpriority="high" alt="حارة في السوق بالليل، فوانيس ملوّنة متعلّقة ومحلين مفتوحين">
    </section>

    <section class="new" id="new" aria-labelledby="new-title">
      <h2 id="new-title">وصل جديد</h2>
      <ul class="grid">
        <li class="card"><img src="art/thing-01.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>فانوس نحاس بإزاز ملوّن</h3><p>٦٥٠ ج</p></li>
        <li class="card"><img src="art/thing-02.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كليم صوف مترين</h3><p>١٬٤٠٠ ج</p></li>
        <li class="card"><img src="art/thing-03.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>جرّة فخار بحزام دهبي</h3><p>٣٢٠ ج</p></li>
        <li class="card"><img src="art/thing-04.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>صينية نحاس نقش نجمة</h3><p>٨٨٠ ج</p></li>
        <li class="card"><img src="art/thing-05.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>طاولة صدف وخشب زان</h3><p>١٬١٥٠ ج</p></li>
        <li class="card"><img src="art/thing-06.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>قفة خوص بخط أحمر</h3><p>٢١٠ ج</p></li>
        <li class="card"><img src="art/thing-07.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>زهرية إزاز منفوخ</h3><p>٢٩٠ ج</p></li>
        <li class="card"><img src="art/thing-08.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>بوف جلد متخيّط بإيد</h3><p>٩٦٠ ج</p></li>
        <li class="card"><img src="art/thing-09.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>لوحة خيامية نجمة</h3><p>٥٤٠ ج</p></li>
        <li class="card"><img src="art/thing-10.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>شمعدان مرمر</h3><p>٣٨٠ ج</p></li>
        <li class="card"><img src="art/thing-11.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>شباك مشربية</h3><p>١٬٧٠٠ ج</p></li>
        <li class="card"><img src="art/thing-12.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كنكة نحاس كبيرة</h3><p>٢٦٠ ج</p></li>
        <li class="card"><img src="art/thing-13.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>فانوس أزرق وتركواز</h3><p>٦٥٠ ج</p></li>
        <li class="card"><img src="art/thing-14.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كليم أخضر للمدخل</h3><p>١٬٢٥٠ ج</p></li>
        <li class="card"><img src="art/thing-15.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>زير صغير تركواز</h3><p>٣٤٠ ج</p></li>
        <li class="card"><img src="art/thing-16.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>صينية فضة نقش نجمة</h3><p>٩٩٠ ج</p></li>
        <li class="card"><img src="art/thing-17.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>طاولة جوز بأخضر</h3><p>١٬٢٠٠ ج</p></li>
        <li class="card"><img src="art/thing-18.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>قفة خوص للشط</h3><p>٢٣٠ ج</p></li>
        <li class="card"><img src="art/thing-19.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>زهرية كحلي</h3><p>٣١٠ ج</p></li>
        <li class="card"><img src="art/thing-20.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>بوف جلد فاتح</h3><p>٩٩٠ ج</p></li>
        <li class="card"><img src="art/thing-21.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>خيامية ليل ودهب</h3><p>٥٦٠ ج</p></li>
        <li class="card"><img src="art/thing-22.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>شمعدان مرمر وردي</h3><p>٤١٠ ج</p></li>
        <li class="card"><img src="art/thing-23.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>مشربية خشب فاتح</h3><p>١٬٦٥٠ ج</p></li>
        <li class="card"><img src="art/thing-24.svg" alt="" width="400" height="400" loading="lazy" decoding="async"><h3>كنكة فضي</h3><p>٣٠٠ ج</p></li>
      </ul>
    </section>

    <section class="hands" id="hands" aria-labelledby="hands-title">
      <h2 id="hands-title">مين عمل ده؟</h2>
      <dl>
        <div><dt>عم رجب، النحاس</dt><dd>بينقش بمسمار وشاكوش من ٤٠ سنة، ومبيرسمش قبلها.</dd></div>
        <div><dt>أم هاشم، الكليم</dt><dd>كل كليم بياخد ٣ أسابيع على النول، ولونه من قشر الرمان.</dd></div>
        <div><dt>يوسف، الإزاز</dt><dd>بينفخ الإزاز المكسور من تاني. مفيش قطعتين زي بعض.</dd></div>
      </dl>
    </section>
  </main>
  <footer class="end"><p>دكّان، متجر متخيل.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** حارة سوق بالليل وفوانيس ملوّنة متعلّقة، و «السوق كله سهران». بعد ثانية شريط أصفر بيتملي بـ «الشحن علينا»، ومفيش حاجة بتنزل. وتحت ٢٤ قطعة: فانوس، وكليم، وصينية نحاس، وخيامية. وانت نازل، الخط اللي تحت كل قطعة بينوّر أول ما تظهر.

**أهم حاجة هنا: كل مشكلة ليها أداة بتكشفها.** Lighthouse بيفتح الصفحة ويسيبها، فبيمسك اللي بيحصل وقت الفتح: الخط، والهيرو، والمقاسات، والـ CSS، والعرض اللي بيزق. خمسة من تمانية. التلاتة التانيين بيحصلوا وانت بتستخدمها:

- **سكربت الـ scroll:** Performance وانت نازل: 21 forced layout بيشاوروا على [[markSeen]].
- **[[will-change]]:** تاب Layers: 29 طبقة بترسم بدل 5. كل طبقة نسخة من الكارت في ذاكرة كارت الشاشة، على موبايل رخيص ده بيخلّص بسرعة.
- **الـ blur:** مش باين وانت نازل، لأن العنصر [[fixed]] وبيترسم مرة. التمن بيبان لما يترسم تاني، زي لف الموبايل: 61ms من شغل الرسم في ٥ لفّات بدل 17ms.

**النور من غير filter:** [[radial-gradient]] ناعم لوحده. بدل ما المتصفح يرسم دايرة ويموّهها 80 بكسل، ارسم دايرة أوسع من الأول.

**[[IntersectionObserver]] بدل الـ scroll:** المتصفح عارف مين ظهر في الشاشة من غير ما حد يسأله. بيقول للسكربت مرة، والسكربت يحط الكلاس ويبطّل مراقبة الكارت ده. ومفيش قراية مكان خالص.

**العرض:** الـ [[<aside class="slot">]] موجود من الأول بـ [[min-height]]، والعرض بيتملي جواه. في «قبل» كان بيتحط في أول [[<body>]]، فالصفحة كلها بتنزل وانت بتدوس على زرار.

~~~text node tools/diagnose.mjs
== before.html
  Network: the bold font starts at 5467ms | FCP 6020ms
  Layout shifts: 6277ms 0.0049 text text text text text | 6391ms 0.1806 section.new | 6824ms 0.057 main
  Coverage: css 289KB, used 3KB (99% not used)
  Layers that draw, with the cards on the screen: 29
  Scroll: forced layouts 21 by markSeen, handler 59ms
  Turning the phone 5 times: raster and gpu 61ms
== index.html
  Network: the bold font starts at 621ms | FCP 1588ms
  Layout shifts: 1978ms 0.0006 text
  Coverage: css 4KB, used 3KB (35% not used)
  Layers that draw, with the cards on the screen: 5
  Scroll: forced layouts 0, handler 0ms
  Turning the phone 5 times: raster and gpu 17ms
~~~

~~~text node tools/lh.mjs before.html index.html (الدرجة | FCP | LCP | TBT | CLS)
before.html | 67 | FCP 2.4 s | LCP 5.0 s | TBT 0 ms | CLS 0.238
before.html | 67 | FCP 2.4 s | LCP 5.0 s | TBT 0 ms | CLS 0.238
before.html | 68 | FCP 2.4 s | LCP 4.7 s | TBT 0 ms | CLS 0.238
             layout-shifts, unsized-images, unminified-css, unused-css-rules, cls-culprits-insight, font-display-insight, lcp-discovery-insight, render-blocking-insight …
index.html  | 99 | FCP 0.9 s | LCP 2.3 s | TBT 0 ms | CLS 0
index.html  | 99 | FCP 0.9 s | LCP 2.3 s | TBT 0 ms | CLS 0
index.html  | 99 | FCP 0.9 s | LCP 2.3 s | TBT 0 ms | CLS 0
~~~

**ليه الدرجة مش أوحش؟** ولا مشكلة من التمانية بتشغّل JavaScript كتير وقت الفتح، و TBT لوحده ٣٠٪ من الدرجة. موقع بدرجة معقولة ممكن يكون تقيل جدًا في الإيد: الدرجة مش التقرير. وساعات بتتغير لوحدها: وانا بعيد القياس والجهاز مشغول، نفس [[before.html]] طلعت 78 و 70 و 63، و [[index.html]] مرة 82.

**[[cache-insight]] لسه موجود بعد التصليح:** سيرفر التجربة مبيبعتش [[Cache-Control]]. على السيرفر الحقيقي ده إعداد مش كود.` },
        { lvl: "فكرة",
          dir: "daily",
          t: R`قيس موقع بتستخدمه كل يوم`,
          pic: "daily",
          what: R`اختار موقع بتفتحه كل يوم وبتحس إنه تقيل، وقيسه من غير ما تلمس الكود بتاعه، وطلّع أكبر ٣ أسباب بأدلة، واعملهم صفحة واحدة يفهمها صاحب الموقع. ولو عايز تتمرّن على حاجة مضمونة الأول: «الخبر النهارده» الجاهزة، موقع أخبار (متخيل) فيه نفس اللي بيتقّل مواقع الأخبار: صور PNG كبيرة، وأرشيف كامل جوه ملف الـ JavaScript، وشات من شركة تانية في أول الصفحة.`,
          tree: R`daily/ | فولدر المشروع. جوه perf-lab
  report.html | التقرير، صفحة واحدة. انت اللي بتعملها | ده المطلوب. الباقي كله عشان تطلّع أرقامه
  before.html | موقع الأخبار التقيل. جاهز، ومبتعدّلش فيه
  index.html | نفس الموقع بعد التصليح (التطوير)
  css/ | الشكل
    site.css | شكل موقع الأخبار، ومشترك بين النسختين. جاهز
    report.css | شكل التقرير. انت اللي بتكتبه
  js/ | السكربت
    bundle.js | 1461KB فيها الأرشيف كله. بيعمله make-js.mjs
    archive.json | نفس الأرشيف لوحده. بيعمله make-js.mjs | بيانات في json وكود في js: كده تقدر تأجّل البيانات لحد ما حد يحتاجها
    search.js | البحث اللي بيجيب الأرشيف وقت الحاجة (التطوير)
    chat-door.js | زرار الشات اللي بيجيب الشات بأول ضغطة (التطوير)
  third/ | سكربت «الشركة التانية»
    chat.js | الشات. بيعمله make-js.mjs | في فولدر لوحده لأنه مش كودك: متقدرش تصلّحه، تقدر تقرر ييجي إمتى بس
  art/ | الرسومات الأصل. جاهزة
    metro.svg | المترو
    rain.svg | المطر
    market.svg | السوق
    exam.svg | الامتحان
  images/ | الصور، بيعملها photos.mjs: PNG كبيرة للبطيئة، و WebP للسريعة
    logo.svg | اللوجو. جاهز
  reports/ | تقارير Lighthouse كاملة. بيعملها lh.mjs
  photos.json | أنهي رسمة بأنهي عرض ونوع. جاهز
  tools/ | الأدوات. شغالة على جهازك انت، ومبتترفعش مع الموقع | الصفحة نفسها مبتحتاجش ولا أداة. لو حطيتهم جنب ملفات الموقع هتتلخبط ومش هتعرف ترفع إيه
    serve.mjs | سيرفر صغير على 8817
    lab.mjs | Chrome بطيء: شبكة Slow 4G ومعالج أبطأ ٤ مرات
    measure.mjs | الـ long tasks باسم اللي عملها، والحجم حسب النوع
    make-js.mjs | بيعمل ملفات الـ JavaScript التقيلة
    lh.mjs | بيشغّل Lighthouse تلات مرات على كل صفحة
    photos.mjs | بيحوّل الرسومات اللي في art لصور WebP، ويجيب الخط`,
          ready: R`موقع الأخبار التقيل، والأدوات. دي الملفات لو عايز تقراها:

~~~html before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الخبر النهارده</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <!-- the chat box of another company, in the head, with no defer -->
  <script src="http://localhost:8817/third/chat.js"></script>
  <script src="js/bundle.js" defer></script>
</head>
<body>
  <header class="top">
    <h1 class="brand">الخبر <mark>النهارده</mark></h1>
    <div class="find"><label for="q">دوّر في الأرشيف</label> <input id="q" type="search" autocomplete="off"> <output for="q"></output></div>
  </header>
  <main>
    <p class="now"><b>دلوقتي</b> كوبري النهر فتح الاتجاهين بعد إصلاح ٣ ساعات</p>
    <ul class="news">
      <li class="story"><img src="images/metro-1600.png" alt=""><div><b>مدينة</b><h2><a href="#q">المترو بيزوّد قطراته ساعة الذروة</a></h2><p>كل ٣ دقايق بدل ٥ على الخط الأول، من السبت الجاي.</p></div></li>
      <li class="story"><img src="images/rain-1600.png" alt=""><div><b>طقس</b><h2><a href="#q">مطر خفيف على السواحل لحد الخميس</a></h2><p>والحرارة تنزل ٤ درجات. خد شمسيتك وانت نازل.</p></div></li>
      <li class="story"><img src="images/market-1600.png" alt=""><div><b>أسعار</b><h2><a href="#q">الطماطم رجعت لـ ١٢ جنيه</a></h2><p>والتجار بيقولوا العروة الجديدة نزلت بدري أسبوعين.</p></div></li>
      <li class="story"><img src="images/exam-1600.png" alt=""><div><b>تعليم</b><h2><a href="#q">جدول الامتحانات نزل، وأول يوم عربي</a></h2><p>نص ساعة زيادة في الرياضة، والنتيجة بعد ١٠ أيام.</p></div></li>
    </ul>
    <section class="read" aria-labelledby="read">
      <h2 id="read">الأكتر قراية</h2>
      <ol>
        <li><a href="#q">ليه الموبايل بيسخن وهو على الشاحن؟</a></li>
        <li><a href="#q">فريق الحي كسب الدوري بضربة جزا في آخر دقيقة</a></li>
        <li><a href="#q">مخبز بيبيع العيش بالليل بس، والطابور لآخر الشارع</a></li>
        <li><a href="#q">إزاي تقرا فاتورة الكهربا سطر سطر</a></li>
        <li><a href="#q">مدرسة عملت مكتبة من شبابيك مرمية</a></li>
      </ol>
    </section>
  </main>
  <footer class="end"><p>الخبر النهارده، موقع متخيل. الأخبار مش حقيقية.</p></footer>
</body>
</html>
~~~

~~~css css/site.css
/* «الخبر النهارده»: the same file in both versions */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #fff; color: #101418; font: 1.05rem/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.2em; }
:focus-visible { outline: 3px solid #0a6b57; outline-offset: 3px; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 2rem; padding: 0.75rem clamp(1rem, 4vw, 3rem); }
.brand { margin: 0; font-size: clamp(2rem, 1.4rem + 2.4vw, 3.4rem); font-weight: 900; line-height: 1.3; }
.brand mark { padding: 0 0.3em; background: #ffe04a; color: inherit; }
.find { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.6rem; font-weight: 700; }
.find input { width: 13rem; padding: 0.4rem 0.7rem; border: 2px solid #101418; background: #fff; color: inherit; font: inherit; }
.now { margin: 0; padding: 0.5rem clamp(1rem, 4vw, 3rem); background: #101418; color: #fff; }
.now b { padding: 0 0.6rem; margin-inline-end: 0.5rem; background: #ffe04a; color: #101418; }

.news { display: grid; gap: 1.75rem 1.5rem; margin: 0; padding: 1.5rem clamp(1rem, 4vw, 3rem); list-style: none; }
.story img { display: block; width: 100%; height: auto; }
.story b { display: inline-block; margin-block-start: 0.6rem; padding: 0 0.6rem; background: #0a6b57; color: #fff; }
.story h2 { margin: 0.4rem 0 0; font-size: 1.45rem; font-weight: 900; line-height: 1.45; }
.story p { margin: 0.25rem 0 0; }
.story:first-child h2 { font-size: clamp(1.9rem, 1.2rem + 2.6vw, 3.2rem); line-height: 1.3; }
@media (min-width: 60rem) {
  .news { grid-template-columns: 1.7fr 1fr; grid-template-rows: repeat(3, auto); }
  .story:first-child { grid-row: 1 / 4; }
  .story:not(:first-child) { display: grid; grid-template-columns: 11rem 1fr; gap: 1rem; padding-block-end: 1.25rem; border-block-end: 2px solid #101418; }
  .story:not(:first-child) b { margin-block-start: 0; }
  .story:last-child { border: 0; }
}

.read { padding: 1.5rem clamp(1rem, 4vw, 3rem) 2.5rem; background: #ffe04a; }
.read h2 { margin: 0 0 0.5rem; font-size: 1.9rem; font-weight: 900; }
.read ol { margin: 0; padding: 0; list-style: none; counter-reset: rank; }
.read li { display: flex; align-items: baseline; gap: 1rem; padding: 0.5rem 0; border-block-start: 2px solid #101418; font-size: 1.2rem; font-weight: 700; counter-increment: rank; }
.read li::before { content: counter(rank, arabic-indic); min-width: 1.2em; font-size: 2.4rem; font-weight: 900; line-height: 1; }
.end { padding: 1rem clamp(1rem, 4vw, 3rem); }
.end p { margin: 0; }
/* top and left, not the logical names: vertical writing turns the block and inline sides of the button itself */
.chat { position: fixed; top: 45%; left: 0; padding: 1rem 0.2rem; writing-mode: vertical-rl; border: 0; background: #0a6b57; color: #fff; font: inherit; line-height: 1.3; font-weight: 700; cursor: pointer; }
~~~

~~~json photos.json
{"pictures":[
  {"art":"metro","widths":[1600],"type":"png"},
  {"art":"metro","widths":[640,960]},
  {"art":"rain","widths":[1600],"type":"png"},
  {"art":"rain","widths":[640]},
  {"art":"market","widths":[1600],"type":"png"},
  {"art":"market","widths":[640]},
  {"art":"exam","widths":[1600],"type":"png"},
  {"art":"exam","widths":[640]}
]}
~~~

~~~js tools/serve.mjs
// node tools/serve.mjs : this folder on http://localhost:8817 (a small static server, no packages)
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

export const PORT = 8817;
export const start = () => new Promise((resolve, reject) => {
  const server = http.createServer(async (req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file !== root + path.sep && !file.startsWith(root + path.sep)) return res.writeHead(403).end();   // no ../ out of the folder
    if (file.endsWith(path.sep)) file += "index.html";
    try {
      const body = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.once("error", reject);
  server.listen(PORT, () => resolve(server));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await start();
  console.log("http://localhost:" + PORT);
}
~~~

~~~js tools/lab.mjs
// what every measuring script here needs: the server, a slow Chrome, and a recorder of layout shifts
import { chromium } from "playwright-core";
import { start, PORT } from "./serve.mjs";

export const URL_ = "http://127.0.0.1:" + PORT + "/";

// DevTools › Network › "Slow 4G" (the numbers Chrome uses for it)
const SLOW_4G = { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8 * 0.9, uploadThroughput: (750 * 1000) / 8 * 0.9 };

// starts the server and the browser, runs your measuring, then closes both
export async function lab(measure) {
  const server = await start().catch(e => { if (e.code === "EADDRINUSE") return null; throw e; });   // null: serve.mjs is already open in another terminal
  // --no-proxy-server: Chrome on Windows looks for a proxy first, and that alone is ~0.8s of every first request
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  try { await measure(browser); } finally { await browser.close(); server?.closeAllConnections(); server?.close(); }
}

// a new page with an empty cache, a slow CPU and (unless net is null) a slow network
export async function slowPage(browser, { width = 412, height = 823, cpu = 4, net = SLOW_4G } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (net) await cdp.send("Network.emulateNetworkConditions", net);
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  return { context, page, cdp };
}

// writes down every layout shift, and what moved, from the first moment of the page
export const recordShifts = page => page.addInitScript(() => {
  window.__shifts = [];
  const nameOf = node => !node ? "?" : node.nodeType === 3 ? "text" : node.nodeName.toLowerCase() + (node.classList?.[0] ? "." + node.classList[0] : "");
  new PerformanceObserver(list => {
    for (const e of list.getEntries()) if (!e.hadRecentInput)
      window.__shifts.push({ at: Math.round(e.startTime), value: Number(e.value.toFixed(4)), moved: e.sources.map(s => nameOf(s.node)).join(" ") });
  }).observe({ type: "layout-shift", buffered: true });
});

// down to the end in small steps, like a reader
export async function readThrough(page, steps = 24, by = 300, wait = 200) {
  for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, by); await page.waitForTimeout(wait); }
}
~~~

~~~js tools/measure.mjs
// node tools/measure.mjs : the long tasks of the main thread, and how much of each kind the page downloads
import fs from "node:fs";
import { lab, slowPage, URL_ } from "./lab.mjs";

const files = ["before.html", "index.html"].filter(f => fs.existsSync(new URL("../" + f, import.meta.url)));
await lab(async browser => {
  for (const file of files) {
    const { context, page, cdp } = await slowPage(browser, { net: null });
    const kind = new Map(), bytes = {};
    cdp.on("Network.responseReceived", e => kind.set(e.requestId, e.type));
    cdp.on("Network.loadingFinished", e => { const k = kind.get(e.requestId) || "Other"; bytes[k] = (bytes[k] || 0) + e.encodedDataLength; });
    await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline"] });
    await page.goto(URL_ + file, { waitUntil: "load", timeout: 120000 });
    await page.waitForTimeout(1500);
    const events = JSON.parse((await browser.stopTracing()).toString()).traceEvents;
    const long = events.filter(e => e.name === "RunTask" && e.ph === "X" && e.dur > 50000).map(task => {
      // called after the biggest thing inside it, not after the first
      const [top] = events.filter(e => e.ph === "X" && e !== task && e.tid === task.tid && e.pid === task.pid && e.ts >= task.ts && e.ts + (e.dur || 0) <= task.ts + task.dur &&
        /^(EvaluateScript|FunctionCall|Layout|UpdateLayoutTree|ParseHTML|Paint)$/.test(e.name)).sort((a, b) => b.dur - a.dur);
      return Math.round(task.dur / 1000) + "ms " + (top ? top.name + " " + (top.args?.data?.url || "").split("/").pop() : "?");
    });
    console.log("== " + file);
    console.log("   long tasks: " + (long.join(" | ") || "none"));
    console.log("   downloads: " + Object.entries(bytes).sort((a, b) => b[1] - a[1]).map(([k, b]) => k + " " + Math.round(b / 1024) + "KB").join(", "));
    await context.close();
  }

  // does the search still work, and when do the archive and the chat box really come?
  if (files.length < 2) return;
  const page = await browser.newPage();
  await page.goto(URL_ + "index.html", { waitUntil: "load" });
  const came = () => page.evaluate(() => performance.getEntriesByType("resource").map(r => r.name.split("/").pop()).filter(f => /archive|chat\.js/.test(f)).join(" ") || "nothing");
  console.log("== index.html, used\n   on opening: " + await came());
  await page.fill("#q", "المترو");
  await page.waitForFunction(() => document.querySelector(".find output").textContent.includes("نتيجة"));
  console.log("   after a search: " + await came() + " | " + await page.textContent(".find output"));
  await page.click(".chat");
  await page.waitForTimeout(500);
  console.log("   after a press on the chat: " + await came());
});
~~~

~~~js tools/make-js.mjs
// node tools/make-js.mjs : the heavy files a news site ships: a bundle with its whole archive inside, and a chat box from outside
import fs from "node:fs";

const words = ["المترو", "الطقس", "الأسعار", "الدوري", "المدارس", "الامتحانات", "الكهربا", "القطار", "السوق", "الكوبري", "المكتبة", "المخبز"];
const archive = Array.from({ length: 3000 }, (_, i) => ({ id: i, title: words[i % 12] + " " + words[(i * 7) % 12] + " خبر رقم " + i, body: (words[(i * 3) % 12] + " ").repeat(30) }));

fs.mkdirSync("js", { recursive: true });
fs.writeFileSync("js/bundle.js", $__bt// the whole site in one file (made by a tool)
const ARCHIVE = $__{JSON.stringify(archive)};
function buildIndex() {                                  // runs for every reader, as soon as the page opens
  const index = new Map();
  for (let pass = 0; pass < 6; pass++)
    for (const a of ARCHIVE) for (const word of (a.title + " " + a.body).split(" ")) {
      if (!index.has(word)) index.set(word, new Set());
      index.get(word).add(a.id);
    }
  return index;
}
const index = buildIndex();
document.querySelector("#q").addEventListener("input", e => {
  document.querySelector(".find output").textContent = (index.get(e.target.value.trim())?.size || 0).toLocaleString("ar-EG") + " نتيجة";
});
$__bt);
fs.writeFileSync("js/archive.json", JSON.stringify(archive));

fs.mkdirSync("third", { recursive: true });
fs.writeFileSync("third/chat.js", $__bt// the chat box: think of it as a file of another company, on another server
$__{Array.from({ length: 1500 }, (_, i) => "function helper" + i + "(a, b) { return (a * " + i + " + b) % " + (i + 7) + "; }").join("\n")}
(function () {
  const from = performance.now(); while (performance.now() - from < 60) {}        // its own start up work
  const add = () => {
    const button = Object.assign(document.createElement("button"), { type: "button", className: "chat", textContent: "كلّمنا" });
    button.onclick = () => button.textContent = "موظف هيرد عليك حالًا";
    document.body.append(button);
  };
  document.body ? add() : addEventListener("DOMContentLoaded", add);
})();
$__bt);
for (const f of ["js/bundle.js", "js/archive.json", "third/chat.js"]) console.log(f, Math.round(fs.statSync(f).size / 1024) + "KB");
~~~

~~~js tools/lh.mjs
// node tools/lh.mjs before.html index.html : Lighthouse (Mobile, performance only), three runs per page
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { chromium } from "playwright-core";
import { lab, URL_ } from "./lab.mjs";

const run = promisify(execFile);          // not execFileSync: it would freeze this process, and the server lives in it
const root = path.resolve(import.meta.dirname, "..");
const cli = path.join(path.dirname(createRequire(import.meta.url).resolve("lighthouse/package.json")), "cli/index.js");
const pages = process.argv.slice(2);
fs.mkdirSync(path.join(root, "reports"), { recursive: true });

await lab(async browser => {
  const chrome = process.env.CHROME_PATH || chromePath();
  for (const page of pages.length ? pages : ["index.html"]) {
    for (let n = 1; n <= 3; n++) {
      const out = path.join(root, "reports", page.replace(/\W+/g, "-") + "-" + n + ".json");
      await run(process.execPath, [cli, URL_ + page, "--only-categories=performance", "--output=json", "--output-path=" + out, "--quiet",
        "--chrome-flags=--headless=new --no-proxy-server"], { env: { ...process.env, CHROME_PATH: chrome } });
      const report = JSON.parse(fs.readFileSync(out, "utf8")), a = report.audits, v = id => a[id].displayValue;
      const failed = Object.values(a).filter(x => x.score !== null && x.score < 0.9 && (x.scoreDisplayMode === "metricSavings" || x.id.endsWith("-insight"))).map(x => x.id);
      console.log(page.padEnd(12) + "| " + Math.round(report.categories.performance.score * 100) + " | FCP " + v("first-contentful-paint") + " | LCP " + v("largest-contentful-paint") +
        " | TBT " + v("total-blocking-time") + " | CLS " + v("cumulative-layout-shift") + (n === 3 ? "\n             " + (failed.join(", ") || "-") : ""));
    }
  }
});

// where Chrome usually is; another place? set CHROME_PATH
function chromePath() {
  const places = { win32: ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"],
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"], linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable"] };
  return (places[process.platform] || []).find(p => fs.existsSync(p)) || chromium.executablePath();
}
~~~

~~~js tools/photos.mjs
// node tools/photos.mjs : art/*.svg → images/ (real pictures, with the grain of a photo), and the fonts from node_modules → fonts/
// what to make is written in photos.json
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const plan = JSON.parse(fs.readFileSync(path.join(root, "photos.json"), "utf8"));
const kb = file => Math.round(fs.statSync(path.join(root, file)).size / 1024) + "KB";

if (plan.fonts) {
  const cairo = path.dirname(createRequire(import.meta.url).resolve("@fontsource/cairo/package.json"));
  fs.mkdirSync(path.join(root, "fonts"), { recursive: true });
  for (const weight of plan.fonts) {
    fs.copyFileSync(path.join(cairo, "files", $__btcairo-arabic-$__{weight}-normal.woff2$__bt), path.join(root, $__btfonts/cairo-$__{weight}.woff2$__bt));
    console.log($__btfonts/cairo-$__{weight}.woff2$__bt, kb($__btfonts/cairo-$__{weight}.woff2$__bt));
  }
}

fs.mkdirSync(path.join(root, "images"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
const page = await browser.newPage();
for (const { art, name, widths, type = "webp", quality = 0.8, grain = 14 } of plan.pictures) {
  const svg = fs.readFileSync(path.join(root, "art", art + ".svg"), "utf8");
  for (const width of widths) {
    const data = await page.evaluate(async ({ svg, width, type, quality, grain }) => {
      const picture = new Image();
      picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await picture.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width, height: Math.round(width * picture.naturalHeight / picture.naturalWidth) });
      const pen = canvas.getContext("2d");
      pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const px = pen.getImageData(0, 0, canvas.width, canvas.height);
      let seed = 7;                                             // the same grain every time, so the files don't change
      for (let i = 0; i < px.data.length; i += 4) {
        seed = (seed * 48271) % 2147483647;
        const g = (seed / 2147483647 - 0.5) * grain;
        px.data[i] += g; px.data[i + 1] += g; px.data[i + 2] += g;
      }
      pen.putImageData(px, 0, 0);
      return canvas.toDataURL("image/" + type, quality);
    }, { svg, width, type, quality, grain });
    const file = $__btimages/$__{name || art}-$__{width}.$__{type}$__bt;
    fs.writeFileSync(path.join(root, file), Buffer.from(data.split(",")[1], "base64"));
    console.log(file, kb(file));
  }
}
await browser.close();
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" fill="#ffe04a"/><path d="M8 13H40M8 23H40M22 33H40" stroke="#101418" stroke-width="6"/>
</svg>
~~~

~~~svg art/exam.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1060" viewBox="0 0 1600 1060">
<rect width="1600" height="1060" fill="#cfe0d4"/><rect x="180" y="90" width="900" height="420" fill="#1f4a3a"/><rect x="180" y="90" width="900" height="420" fill="none" stroke="#a3713c" stroke-width="24"/>
<path d="M880 190q-60 -30 -96 24M760 210h-240M900 290H420M900 360H560" stroke="#dfeee4" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="310" cy="330" r="74" fill="none" stroke="#dfeee4" stroke-width="9"/><path d="M310 330L362 278M236 330H384" stroke="#ffe04a" stroke-width="9"/>
<rect x="1200" y="90" width="260" height="340" fill="#bfe3ee"/><path d="M1200 330Q1290 270 1460 320V430H1200z" fill="#7cab3c"/><rect x="1200" y="90" width="260" height="340" fill="none" stroke="#fff" stroke-width="18"/><path d="M1330 90V430M1200 260H1460" stroke="#fff" stroke-width="12"/>
<circle cx="1140" cy="60" r="0" fill="none"/><path d="M0 620H1600V1060H0z" fill="#b98d5c"/><path d="M0 620L-120 1060" stroke="#a57a4a" stroke-width="5"/><path d="M200 620L110 1060" stroke="#a57a4a" stroke-width="5"/><path d="M400 620L340 1060" stroke="#a57a4a" stroke-width="5"/><path d="M600 620L570 1060" stroke="#a57a4a" stroke-width="5"/><path d="M800 620L800 1060" stroke="#a57a4a" stroke-width="5"/><path d="M1000 620L1030 1060" stroke="#a57a4a" stroke-width="5"/><path d="M1200 620L1260 1060" stroke="#a57a4a" stroke-width="5"/><path d="M1400 620L1490 1060" stroke="#a57a4a" stroke-width="5"/><path d="M1600 620L1720 1060" stroke="#a57a4a" stroke-width="5"/>
<g transform="translate(260 700)"><path d="M-84 130Q-88 0 0 -8T84 130z" fill="#d6402f"/><circle cy="-60" r="58" fill="#c98f63"/><path d="M-66 20Q-86 -134 0 -134T66 20Q46 30 42 -60Q0 -104 -42 -60Q-46 30 -66 20z" fill="#fff"/><path d="M-18 -56v8M18 -56v8" stroke="#101418" stroke-width="7" stroke-linecap="round"/><path d="M-12 -28q12 8 24 0" stroke="#101418" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-150 130H150L168 172H-168z" fill="#e2b36c"/><path d="M-168 172H168V192H-168z" fill="#a3713c"/><path d="M-136 192V360M136 192V360" stroke="#101418" stroke-width="12"/><path d="M-56 118H52L62 160H-68z" fill="#fff"/><path d="M-40 130H36M-46 144H20" stroke="#8d999f" stroke-width="4"/><path d="M66 84L30 142" stroke="#ffe04a" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="100" r="18" fill="#c98f63"/></g><g transform="translate(680 700)"><path d="M-84 130Q-88 0 0 -8T84 130z" fill="#1f5f8b"/><circle cy="-60" r="58" fill="#8b5a3a"/><path d="M-62 -40Q-74 -132 0 -132T62 -40Q54 -92 0 -96T-62 -40z" fill="#101418"/><path d="M-18 -56v8M18 -56v8" stroke="#101418" stroke-width="7" stroke-linecap="round"/><path d="M-12 -28q12 8 24 0" stroke="#101418" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-150 130H150L168 172H-168z" fill="#e2b36c"/><path d="M-168 172H168V192H-168z" fill="#a3713c"/><path d="M-136 192V360M136 192V360" stroke="#101418" stroke-width="12"/><path d="M-56 118H52L62 160H-68z" fill="#fff"/><path d="M-40 130H36M-46 144H20" stroke="#8d999f" stroke-width="4"/><path d="M66 84L30 142" stroke="#ffe04a" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="100" r="18" fill="#8b5a3a"/></g><g transform="translate(1100 700)"><path d="M-84 130Q-88 0 0 -8T84 130z" fill="#e0a72e"/><circle cy="-60" r="58" fill="#dba983"/><path d="M-66 20Q-86 -134 0 -134T66 20Q46 30 42 -60Q0 -104 -42 -60Q-46 30 -66 20z" fill="#7a3f63"/><path d="M-18 -56v8M18 -56v8" stroke="#101418" stroke-width="7" stroke-linecap="round"/><path d="M-12 -28q12 8 24 0" stroke="#101418" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-150 130H150L168 172H-168z" fill="#e2b36c"/><path d="M-168 172H168V192H-168z" fill="#a3713c"/><path d="M-136 192V360M136 192V360" stroke="#101418" stroke-width="12"/><path d="M-56 118H52L62 160H-68z" fill="#fff"/><path d="M-40 130H36M-46 144H20" stroke="#8d999f" stroke-width="4"/><path d="M66 84L30 142" stroke="#ffe04a" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="100" r="18" fill="#dba983"/></g><g transform="translate(1440 700)"><path d="M-84 130Q-88 0 0 -8T84 130z" fill="#0a6b57"/><circle cy="-60" r="58" fill="#c98f63"/><path d="M-62 -40Q-74 -132 0 -132T62 -40Q54 -92 0 -96T-62 -40z" fill="#101418"/><path d="M-18 -56v8M18 -56v8" stroke="#101418" stroke-width="7" stroke-linecap="round"/><path d="M-12 -28q12 8 24 0" stroke="#101418" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-150 130H150L168 172H-168z" fill="#e2b36c"/><path d="M-168 172H168V192H-168z" fill="#a3713c"/><path d="M-136 192V360M136 192V360" stroke="#101418" stroke-width="12"/><path d="M-56 118H52L62 160H-68z" fill="#fff"/><path d="M-40 130H36M-46 144H20" stroke="#8d999f" stroke-width="4"/><path d="M66 84L30 142" stroke="#ffe04a" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="100" r="18" fill="#c98f63"/></g>
</svg>
~~~

~~~svg art/market.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1060" viewBox="0 0 1600 1060">
<rect width="1600" height="1060" fill="#f3e2bd"/><path d="M0 0H1600V300H0z" fill="#e7cb93"/>
<path d="M0 120H400V250Q350 292 300 250Q250 292 200 250Q150 292 100 250Q50 292 0 250z" fill="#0a6b57"/><path d="M100 120h100v130q-50 42 -100 0zM300 120h100v130q-50 42 -100 0z" fill="#fff"/><path d="M400 120H800V250Q750 292 700 250Q650 292 600 250Q550 292 500 250Q450 292 400 250z" fill="#d6402f"/><path d="M500 120h100v130q-50 42 -100 0zM700 120h100v130q-50 42 -100 0z" fill="#fff"/><path d="M800 120H1200V250Q1150 292 1100 250Q1050 292 1000 250Q950 292 900 250Q850 292 800 250z" fill="#e0a72e"/><path d="M900 120h100v130q-50 42 -100 0zM1100 120h100v130q-50 42 -100 0z" fill="#fff"/><path d="M1200 120H1600V250Q1550 292 1500 250Q1450 292 1400 250Q1350 292 1300 250Q1250 292 1200 250z" fill="#1f5f8b"/><path d="M1300 120h100v130q-50 42 -100 0zM1500 120h100v130q-50 42 -100 0z" fill="#fff"/><path d="M0 100H1600V124H0z" fill="#101418"/>
<path d="M200 124V330" stroke="#101418" stroke-width="5"/><path d="M166 356q34 -56 68 0z" fill="#101418"/><circle cx="200" cy="364" r="17" fill="#fff0b0"/><path d="M620 124V330" stroke="#101418" stroke-width="5"/><path d="M586 356q34 -56 68 0z" fill="#101418"/><circle cx="620" cy="364" r="17" fill="#fff0b0"/><path d="M1010 124V330" stroke="#101418" stroke-width="5"/><path d="M976 356q34 -56 68 0z" fill="#101418"/><circle cx="1010" cy="364" r="17" fill="#fff0b0"/><path d="M1400 124V330" stroke="#101418" stroke-width="5"/><path d="M1366 356q34 -56 68 0z" fill="#101418"/><circle cx="1400" cy="364" r="17" fill="#fff0b0"/>
<g transform="translate(420 600) scale(2.1)"><circle cy="-92" r="15" fill="#8b5a3a"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#1f5f8b"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/></g><g transform="translate(1180 600) scale(2.1)"><circle cy="-92" r="15" fill="#c98f63"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#0a6b57"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/></g>
<path d="M0 640H1600V700H0z" fill="#9b6a35"/><path d="M20 560H260L246 652H34z" fill="#b98448"/><path d="M24 588H256M29 620H251" stroke="#8d5d2a" stroke-width="7"/><circle cx="46" cy="556" r="21.3" fill="#d6402f"/><circle cx="77.3" cy="540" r="21.3" fill="#b22d1e"/><circle cx="108.7" cy="556" r="21.3" fill="#d6402f"/><circle cx="140" cy="540" r="21.3" fill="#b22d1e"/><circle cx="171.3" cy="556" r="21.3" fill="#d6402f"/><circle cx="202.7" cy="540" r="21.3" fill="#b22d1e"/><circle cx="234" cy="556" r="21.3" fill="#d6402f"/><path d="M280 560H520L506 652H294z" fill="#b98448"/><path d="M284 588H516M289 620H511" stroke="#8d5d2a" stroke-width="7"/><circle cx="306" cy="556" r="21.3" fill="#7cab3c"/><circle cx="337.3" cy="540" r="21.3" fill="#5d8a26"/><circle cx="368.7" cy="556" r="21.3" fill="#7cab3c"/><circle cx="400" cy="540" r="21.3" fill="#5d8a26"/><circle cx="431.3" cy="556" r="21.3" fill="#7cab3c"/><circle cx="462.7" cy="540" r="21.3" fill="#5d8a26"/><circle cx="494" cy="556" r="21.3" fill="#7cab3c"/><path d="M540 560H780L766 652H554z" fill="#b98448"/><path d="M544 588H776M549 620H771" stroke="#8d5d2a" stroke-width="7"/><circle cx="566" cy="556" r="24.8" fill="#f0912e"/><circle cx="603.6" cy="540" r="24.8" fill="#d8761b"/><circle cx="641.2" cy="556" r="24.8" fill="#f0912e"/><circle cx="678.8" cy="540" r="24.8" fill="#d8761b"/><circle cx="716.4" cy="556" r="24.8" fill="#f0912e"/><circle cx="754" cy="540" r="24.8" fill="#d8761b"/><path d="M800 560H1040L1026 652H814z" fill="#b98448"/><path d="M804 588H1036M809 620H1031" stroke="#8d5d2a" stroke-width="7"/><circle cx="826" cy="556" r="21.3" fill="#7a3f63"/><circle cx="857.3" cy="540" r="21.3" fill="#5d2c4b"/><circle cx="888.7" cy="556" r="21.3" fill="#7a3f63"/><circle cx="920" cy="540" r="21.3" fill="#5d2c4b"/><circle cx="951.3" cy="556" r="21.3" fill="#7a3f63"/><circle cx="982.7" cy="540" r="21.3" fill="#5d2c4b"/><circle cx="1014" cy="556" r="21.3" fill="#7a3f63"/><path d="M1060 560H1300L1286 652H1074z" fill="#b98448"/><path d="M1064 588H1296M1069 620H1291" stroke="#8d5d2a" stroke-width="7"/><circle cx="1086" cy="556" r="24.8" fill="#ffd23f"/><circle cx="1123.6" cy="540" r="24.8" fill="#e0a72e"/><circle cx="1161.2" cy="556" r="24.8" fill="#ffd23f"/><circle cx="1198.8" cy="540" r="24.8" fill="#e0a72e"/><circle cx="1236.4" cy="556" r="24.8" fill="#ffd23f"/><circle cx="1274" cy="540" r="24.8" fill="#e0a72e"/><path d="M1320 560H1560L1546 652H1334z" fill="#b98448"/><path d="M1324 588H1556M1329 620H1551" stroke="#8d5d2a" stroke-width="7"/><circle cx="1346" cy="556" r="21.3" fill="#d6402f"/><circle cx="1377.3" cy="540" r="21.3" fill="#7cab3c"/><circle cx="1408.7" cy="556" r="21.3" fill="#d6402f"/><circle cx="1440" cy="540" r="21.3" fill="#7cab3c"/><circle cx="1471.3" cy="556" r="21.3" fill="#d6402f"/><circle cx="1502.7" cy="540" r="21.3" fill="#7cab3c"/><circle cx="1534" cy="556" r="21.3" fill="#d6402f"/>
<path d="M0 700H1600V1060H0z" fill="#c99b5b"/><path d="M110 800H410L396 892H124z" fill="#b98448"/><path d="M114 828H406M119 860H401" stroke="#8d5d2a" stroke-width="7"/><circle cx="136" cy="796" r="26.6" fill="#f0912e"/><circle cx="177.3" cy="780" r="26.6" fill="#ffb04f"/><circle cx="218.7" cy="796" r="26.6" fill="#f0912e"/><circle cx="260" cy="780" r="26.6" fill="#ffb04f"/><circle cx="301.3" cy="796" r="26.6" fill="#f0912e"/><circle cx="342.7" cy="780" r="26.6" fill="#ffb04f"/><circle cx="384" cy="796" r="26.6" fill="#f0912e"/><path d="M460 800H760L746 892H474z" fill="#b98448"/><path d="M464 828H756M469 860H751" stroke="#8d5d2a" stroke-width="7"/><circle cx="486" cy="796" r="23.3" fill="#d6402f"/><circle cx="521.4" cy="780" r="23.3" fill="#ef6a4f"/><circle cx="556.9" cy="796" r="23.3" fill="#d6402f"/><circle cx="592.3" cy="780" r="23.3" fill="#ef6a4f"/><circle cx="627.7" cy="796" r="23.3" fill="#d6402f"/><circle cx="663.1" cy="780" r="23.3" fill="#ef6a4f"/><circle cx="698.6" cy="796" r="23.3" fill="#d6402f"/><circle cx="734" cy="780" r="23.3" fill="#ef6a4f"/><path d="M860 800H1160L1146 892H874z" fill="#b98448"/><path d="M864 828H1156M869 860H1151" stroke="#8d5d2a" stroke-width="7"/><circle cx="886" cy="796" r="26.6" fill="#7cab3c"/><circle cx="927.3" cy="780" r="26.6" fill="#a5cb60"/><circle cx="968.7" cy="796" r="26.6" fill="#7cab3c"/><circle cx="1010" cy="780" r="26.6" fill="#a5cb60"/><circle cx="1051.3" cy="796" r="26.6" fill="#7cab3c"/><circle cx="1092.7" cy="780" r="26.6" fill="#a5cb60"/><circle cx="1134" cy="796" r="26.6" fill="#7cab3c"/><path d="M1210 800H1510L1496 892H1224z" fill="#b98448"/><path d="M1214 828H1506M1219 860H1501" stroke="#8d5d2a" stroke-width="7"/><circle cx="1236" cy="796" r="26.6" fill="#ffd23f"/><circle cx="1277.3" cy="780" r="26.6" fill="#fff0a0"/><circle cx="1318.7" cy="796" r="26.6" fill="#ffd23f"/><circle cx="1360" cy="780" r="26.6" fill="#fff0a0"/><circle cx="1401.3" cy="796" r="26.6" fill="#ffd23f"/><circle cx="1442.7" cy="780" r="26.6" fill="#fff0a0"/><circle cx="1484" cy="796" r="26.6" fill="#ffd23f"/>
<g transform="translate(260 924) rotate(-3)"><rect x="-52" y="-34" width="104" height="66" fill="#fff"/><text y="16" font-family="system-ui,Segoe UI,sans-serif" font-size="44" font-weight="800" text-anchor="middle" fill="#d6402f">١٢ ج</text></g><g transform="translate(620 924) rotate(3)"><rect x="-52" y="-34" width="104" height="66" fill="#fff"/><text y="16" font-family="system-ui,Segoe UI,sans-serif" font-size="44" font-weight="800" text-anchor="middle" fill="#d6402f">١٨ ج</text></g><g transform="translate(1010 924) rotate(-3)"><rect x="-52" y="-34" width="104" height="66" fill="#fff"/><text y="16" font-family="system-ui,Segoe UI,sans-serif" font-size="44" font-weight="800" text-anchor="middle" fill="#d6402f">٩ ج</text></g><g transform="translate(1370 924) rotate(3)"><rect x="-52" y="-34" width="104" height="66" fill="#fff"/><text y="16" font-family="system-ui,Segoe UI,sans-serif" font-size="44" font-weight="800" text-anchor="middle" fill="#d6402f">٢٢ ج</text></g>
</svg>
~~~

~~~svg art/metro.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1060" viewBox="0 0 1600 1060">
<rect width="1600" height="1060" fill="#d9e2dd"/><path d="M0 0H1600V210H0z" fill="#2b3a44"/><rect x="60" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="260" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="460" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="660" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="860" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="1060" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="1260" y="70" width="120" height="26" rx="6" fill="#fff6cf"/><rect x="1460" y="70" width="120" height="26" rx="6" fill="#fff6cf"/>
<path d="M0 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M80 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M160 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M240 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M320 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M400 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M480 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M560 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M640 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M720 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M800 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M880 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M960 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1040 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1120 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1200 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1280 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1360 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1440 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1520 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M1600 210V620" stroke="#c3cfc9" stroke-width="4"/><path d="M0 290H1600" stroke="#c3cfc9" stroke-width="4"/><path d="M0 370H1600" stroke="#c3cfc9" stroke-width="4"/><path d="M0 450H1600" stroke="#c3cfc9" stroke-width="4"/><path d="M0 530H1600" stroke="#c3cfc9" stroke-width="4"/>
<path d="M0 240H1600V278H0z" fill="#0a6b57"/><rect x="620" y="222" width="360" height="76" fill="#fff"/><text x="800" y="277" font-family="system-ui,Segoe UI,sans-serif" font-size="46" font-weight="800" text-anchor="middle" fill="#101418">الميدان</text>
<path d="M0 640V360Q0 330 30 330H1150Q1330 330 1420 520L1452 640z" fill="#f4f7f5"/><path d="M0 540H1428L1452 640H0z" fill="#d6402f"/><path d="M0 520H1420V540H0z" fill="#101418"/>
<rect x="60" y="376" width="130" height="118" rx="10" fill="#2b3a44"/><path d="M60 494L130 376H170L100 494z" fill="#fff" opacity=".14"/><rect x="210" y="364" width="92" height="270" rx="6" fill="#c9d4ce"/><path d="M256 364V634" stroke="#101418" stroke-width="5"/><rect x="220" y="380" width="30" height="100" fill="#2b3a44"/><rect x="262" y="380" width="30" height="100" fill="#2b3a44"/><rect x="330" y="376" width="130" height="118" rx="10" fill="#2b3a44"/><path d="M330 494L400 376H440L370 494z" fill="#fff" opacity=".14"/><rect x="480" y="364" width="92" height="270" rx="6" fill="#c9d4ce"/><path d="M526 364V634" stroke="#101418" stroke-width="5"/><rect x="490" y="380" width="30" height="100" fill="#2b3a44"/><rect x="532" y="380" width="30" height="100" fill="#2b3a44"/><rect x="600" y="376" width="130" height="118" rx="10" fill="#2b3a44"/><path d="M600 494L670 376H710L640 494z" fill="#fff" opacity=".14"/><rect x="750" y="364" width="92" height="270" rx="6" fill="#c9d4ce"/><path d="M796 364V634" stroke="#101418" stroke-width="5"/><rect x="760" y="380" width="30" height="100" fill="#2b3a44"/><rect x="802" y="380" width="30" height="100" fill="#2b3a44"/><rect x="870" y="376" width="130" height="118" rx="10" fill="#2b3a44"/><path d="M870 494L940 376H980L910 494z" fill="#fff" opacity=".14"/><rect x="1020" y="364" width="92" height="270" rx="6" fill="#c9d4ce"/><path d="M1066 364V634" stroke="#101418" stroke-width="5"/><rect x="1030" y="380" width="30" height="100" fill="#2b3a44"/><rect x="1072" y="380" width="30" height="100" fill="#2b3a44"/>
<path d="M1150 372Q1290 380 1352 494H1140z" fill="#2b3a44"/><path d="M1190 372L1250 494H1290L1236 380z" fill="#fff" opacity=".14"/><circle cx="1404" cy="586" r="16" fill="#fff6cf"/>
<path d="M0 640H1600V720H0z" fill="#1b242b"/><path d="M0 720H1600V1060H0z" fill="#aab7b1"/><path d="M0 720H1600V750H0z" fill="#ffe04a"/><circle cx="20" cy="735" r="8" fill="#c9a915"/><circle cx="60" cy="735" r="8" fill="#c9a915"/><circle cx="100" cy="735" r="8" fill="#c9a915"/><circle cx="140" cy="735" r="8" fill="#c9a915"/><circle cx="180" cy="735" r="8" fill="#c9a915"/><circle cx="220" cy="735" r="8" fill="#c9a915"/><circle cx="260" cy="735" r="8" fill="#c9a915"/><circle cx="300" cy="735" r="8" fill="#c9a915"/><circle cx="340" cy="735" r="8" fill="#c9a915"/><circle cx="380" cy="735" r="8" fill="#c9a915"/><circle cx="420" cy="735" r="8" fill="#c9a915"/><circle cx="460" cy="735" r="8" fill="#c9a915"/><circle cx="500" cy="735" r="8" fill="#c9a915"/><circle cx="540" cy="735" r="8" fill="#c9a915"/><circle cx="580" cy="735" r="8" fill="#c9a915"/><circle cx="620" cy="735" r="8" fill="#c9a915"/><circle cx="660" cy="735" r="8" fill="#c9a915"/><circle cx="700" cy="735" r="8" fill="#c9a915"/><circle cx="740" cy="735" r="8" fill="#c9a915"/><circle cx="780" cy="735" r="8" fill="#c9a915"/><circle cx="820" cy="735" r="8" fill="#c9a915"/><circle cx="860" cy="735" r="8" fill="#c9a915"/><circle cx="900" cy="735" r="8" fill="#c9a915"/><circle cx="940" cy="735" r="8" fill="#c9a915"/><circle cx="980" cy="735" r="8" fill="#c9a915"/><circle cx="1020" cy="735" r="8" fill="#c9a915"/><circle cx="1060" cy="735" r="8" fill="#c9a915"/><circle cx="1100" cy="735" r="8" fill="#c9a915"/><circle cx="1140" cy="735" r="8" fill="#c9a915"/><circle cx="1180" cy="735" r="8" fill="#c9a915"/><circle cx="1220" cy="735" r="8" fill="#c9a915"/><circle cx="1260" cy="735" r="8" fill="#c9a915"/><circle cx="1300" cy="735" r="8" fill="#c9a915"/><circle cx="1340" cy="735" r="8" fill="#c9a915"/><circle cx="1380" cy="735" r="8" fill="#c9a915"/><circle cx="1420" cy="735" r="8" fill="#c9a915"/><circle cx="1460" cy="735" r="8" fill="#c9a915"/><circle cx="1500" cy="735" r="8" fill="#c9a915"/><circle cx="1540" cy="735" r="8" fill="#c9a915"/><circle cx="1580" cy="735" r="8" fill="#c9a915"/>
<g transform="translate(210 900) scale(1.9)"><circle cy="-92" r="15" fill="#c98f63"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#1f5f8b"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/><path d="M20 -36h26v34H20z" fill="#d6402f"/><path d="M26 -36q7 -14 14 0" stroke="#d6402f" stroke-width="4" fill="none"/></g><g transform="translate(420 880) scale(1.7)"><circle cy="-92" r="15" fill="#8b5a3a"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#e0a72e"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/></g><g transform="translate(1130 905) scale(1.95)"><circle cy="-92" r="15" fill="#c98f63"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#0a6b57"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/></g><g transform="translate(1330 880) scale(1.7)"><circle cy="-92" r="15" fill="#dba983"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#7a3f63"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/><path d="M20 -36h26v34H20z" fill="#2b3a44"/><path d="M26 -36q7 -14 14 0" stroke="#2b3a44" stroke-width="4" fill="none"/></g>
<g transform="translate(790 880)"><path d="M-60 -196H60V-60H-60z" fill="#101418"/><rect x="-48" y="-184" width="96" height="112" fill="#0f2c24"/><text y="-138" font-family="system-ui,Segoe UI,sans-serif" font-size="30" font-weight="800" text-anchor="middle" fill="#ffe04a">٣ دقايق</text><path d="M-34 -112H34M-34 -92H14" stroke="#5fd0a8" stroke-width="7"/><path d="M-7 -60V110H7V-60z" fill="#101418"/></g>
</svg>
~~~

~~~svg art/rain.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1060" viewBox="0 0 1600 1060">
<rect width="1600" height="1060" fill="#8fa7b5"/><path d="M0 0H1600V240Q1300 320 1000 250T400 270T0 230z" fill="#5d7484"/><path d="M0 0H1600V130Q1200 220 800 140T0 150z" fill="#475c6b"/>
<path d="M0 470H1600V660H0z" fill="#3f7285"/><path d="M0 540Q400 510 800 544T1600 530V660H0z" fill="#2f5f72"/><path d="M0 610Q400 586 800 616T1600 600V660H0z" fill="#f2f7f6" opacity=".6"/>
<path d="M0 650H1600V1060H0z" fill="#56636c"/><path d="M0 650H1600V690H0z" fill="#c3ccd0"/><path d="M0 690H1600V712H0z" fill="#8d999f"/>
<path d="M60 700V330" stroke="#101418" stroke-width="12"/><path d="M60 336q60 -30 90 14" stroke="#101418" stroke-width="9" fill="none"/><path d="M126 350h48l-10 22h-28z" fill="#fff0b0"/><path d="M380 700V300" stroke="#101418" stroke-width="12"/><path d="M380 306q60 -30 90 14" stroke="#101418" stroke-width="9" fill="none"/><path d="M446 320h48l-10 22h-28z" fill="#fff0b0"/><path d="M700 700V330" stroke="#101418" stroke-width="12"/><path d="M700 336q60 -30 90 14" stroke="#101418" stroke-width="9" fill="none"/><path d="M766 350h48l-10 22h-28z" fill="#fff0b0"/><path d="M1020 700V300" stroke="#101418" stroke-width="12"/><path d="M1020 306q60 -30 90 14" stroke="#101418" stroke-width="9" fill="none"/><path d="M1086 320h48l-10 22h-28z" fill="#fff0b0"/><path d="M1340 700V330" stroke="#101418" stroke-width="12"/><path d="M1340 336q60 -30 90 14" stroke="#101418" stroke-width="9" fill="none"/><path d="M1406 350h48l-10 22h-28z" fill="#fff0b0"/>
<ellipse cx="420" cy="900" rx="260" ry="34" fill="#7d8e98"/><ellipse cx="1200" cy="990" rx="320" ry="38" fill="#7d8e98"/><ellipse cx="1180" cy="984" rx="180" ry="18" fill="#a9b9c1"/>
<g transform="translate(560 760)"><path d="M-10 60Q0 0 60 -4L120 -66H290L360 -2Q430 4 432 60V92H-10z" fill="#ffe04a"/><path d="M134 -52H200V-6H88zM212 -52H282L332 -6H212z" fill="#dceaf0"/><path d="M-10 60H432V92H-10z" fill="#c9a915"/><circle cx="84" cy="94" r="42" fill="#101418"/><circle cx="84" cy="94" r="18" fill="#c3ccd0"/><circle cx="338" cy="94" r="42" fill="#101418"/><circle cx="338" cy="94" r="18" fill="#c3ccd0"/><path d="M30 128q-60 -10 -96 24M400 130q50 -8 84 22" stroke="#dceaf0" stroke-width="9" fill="none" stroke-linecap="round"/></g>
<g transform="translate(260 860) scale(2)"><path d="M-70 -128Q-60 -196 0 -200T70 -128Q52 -142 35 -128Q18 -142 0 -128Q-18 -142 -35 -128Q-52 -142 -70 -128z" fill="#d6402f"/><path d="M0 -200T35 -128Q18 -142 0 -128z" fill="#a82c1f"/><path d="M0 -206V-50" stroke="#101418" stroke-width="4"/></g><g transform="translate(248 870) scale(1.9)"><circle cy="-92" r="15" fill="#c98f63"/><path d="M-16 -96Q-14 -114 2 -112Q18 -110 16 -94Q4 -100 -16 -96z" fill="#101418"/><path d="M-24 0V-52Q-24 -74 0 -74T24 -52V0z" fill="#1f5f8b"/><path d="M-18 0h15v48h-15zM3 0h15v48H3z" fill="#232b33"/></g>
<path d="M1.2 806.1l-12 44M1385.2 423.2l-12 44M1545.8 259.8l-12 44M1630.5 134.3l-12 44M1108.5 535.9l-12 44M1566.3 492.9l-12 44M350.3 715.7l-12 44M874.6 886.5l-12 44M1523.4 837.8l-12 44M1582.6 898.2l-12 44M1319.2 59.7l-12 44M1120.8 549l-12 44M1231 730.6l-12 44M714.3 313.6l-12 44M1518.4 702.9l-12 44M1469.5 683.3l-12 44M293.7 991.5l-12 44M80.7 62.9l-12 44M1216.3 961l-12 44M901.1 89.8l-12 44M185.3 264.6l-12 44M1287.6 882.6l-12 44M407.7 503.9l-12 44M598.3 331.3l-12 44M621.7 752.1l-12 44M1264.3 984.3l-12 44M575.6 111.7l-12 44M651.5 366.3l-12 44M790.2 595.5l-12 44M1629.1 746.1l-12 44M70.4 409.4l-12 44M84 50l-12 44M66.9 515.2l-12 44M410.5 759.3l-12 44M949 230.9l-12 44M1045.3 424.7l-12 44M176.3 245.7l-12 44M135.4 201.2l-12 44M785.9 862.8l-12 44M489.5 458.2l-12 44M1036.5 696.5l-12 44M1226.1 731.1l-12 44M876.2 197.5l-12 44M432.1 394.3l-12 44M1606.9 415.5l-12 44M598.6 570.5l-12 44M966.8 966.8l-12 44M873.1 925.9l-12 44M131.5 165.7l-12 44M634.3 874.4l-12 44M209.8 992l-12 44M1528.6 312.5l-12 44M1379.2 405.9l-12 44M244.5 257.9l-12 44M1623.6 361.4l-12 44M392.7 343.8l-12 44M1318.5 859l-12 44M1304.3 950.8l-12 44M1007.8 34.1l-12 44M87 934.6l-12 44M598.1 730.5l-12 44M119.6 799.3l-12 44M1609.7 222.3l-12 44M975.5 852.2l-12 44M1403.3 528.6l-12 44M555.1 574.2l-12 44M1235.8 869.3l-12 44M518.4 156.7l-12 44M705.7 113.5l-12 44M1410.3 214.6l-12 44M1440 310.5l-12 44M75.9 831.7l-12 44M201.1 754.6l-12 44M1390.4 477.3l-12 44M1566.3 637.7l-12 44M127.3 230.5l-12 44M303 425.1l-12 44M164.2 827l-12 44M546.2 802.6l-12 44M418.4 16l-12 44M452.2 854.9l-12 44M1293.3 463.3l-12 44M655.2 465.8l-12 44M419.2 685.1l-12 44M1267.8 913.5l-12 44M368.3 455.1l-12 44M524.8 648.3l-12 44M1475.2 206.4l-12 44M921.5 889.3l-12 44M858.5 482.1l-12 44M557.8 269.3l-12 44M1153.9 257.9l-12 44M1552.4 469.4l-12 44M211.1 632.5l-12 44M46.6 893.8l-12 44M654.6 7.9l-12 44M434.2 783.7l-12 44M1527.8 313.2l-12 44M230.6 452.2l-12 44M1551.4 410.2l-12 44M730.3 428.5l-12 44M737.2 900.4l-12 44M326.7 227.6l-12 44M1632.6 204.2l-12 44M100.9 409l-12 44M425.7 820.2l-12 44M835.3 807.7l-12 44M907 703.8l-12 44M1239.5 830l-12 44M1566.8 20.8l-12 44M493.8 330.2l-12 44M1381.4 47.9l-12 44M53.4 497.5l-12 44M571.4 148.1l-12 44M46.8 484.6l-12 44M560.1 662.7l-12 44M99 88.4l-12 44M1608.7 460.5l-12 44M1600.3 144.6l-12 44M304.3 557.1l-12 44" stroke="#e8f1f4" stroke-width="4" stroke-linecap="round" opacity=".6"/>
</svg>
~~~`,
          start: R`**١. فولدر المعمل. مرة واحدة للوحدة كلها.** الست مشاريع اللي هنا بيستخدموا نفس المكتبات، فبتنزّلها مرة في فولدر فوقهم كلهم:

~~~bash
mkdir perf-lab
cd perf-lab
npm init -y
npm pkg set type=module
npm i -D playwright-core@1.66.1 lighthouse@13.9.1 @axe-core/playwright@4.14.1 @fontsource/cairo@6.0.0
~~~

Node لما ميلاقيش [[node_modules]] جنب الملف بيطلع فولدر لفوق ويدوّر، فكل مشروع جوه [[perf-lab]] هيلاقيهم. والمتصفح هو Chrome اللي عندك، مفيش تنزيل متصفح تاني.

**٢. نزّل الملفات الجاهزة وفكّها جوه [[perf-lab]].** افتح «ملفات جاهزة» اللي فوق ونزّل [[daily.zip]]. لازم يبقى عندك [[perf-lab/daily/tools]]، مش [[perf-lab/daily/daily/tools]].

~~~bash
cd daily
node tools/photos.mjs
node tools/make-js.mjs
code .
~~~

**٣. افتحها زي أي قارئ.** **شوف الصفحة من السيرفر، مش بدبل كليك:** [[node tools/serve.mjs]]، وسيبه شغال، وافتح [[http://localhost:8817/before.html]]. من [[file:///]] المتصفح بيرفض الـ preload بتاع الخط ومفيش شبكة تتقاس. ولما تخلّص المشروع اقفله بـ [[Ctrl+C]]: لو فضل شغال، أدوات المشروع اللي بعده هتقيس الصفحة دي. في Network اختار Slow 4G و Disable cache واعمل reload. امسك الوقت: إمتى شفت أول صورة كاملة؟

**٤. رتّب أسئلتك.** دي الطريقة على أي موقع، ومتقفزش لآخر خطوة:

1. **Lighthouse على Mobile:** أنهي رقم أحمر؟ ده بيقولك تدوّر فين.
2. **Network، ورتّب بالحجم:** مين أكبر ٣ ملفات، ونوعهم إيه؟
3. **Performance › Main:** كل مستطيل أطول من 50ms، ومين اللي جواه؟
4. **لكل سبب:** دليل، وتصليح، ومكسب متوقع برقم.

على موقعك الحقيقي هتعمل الأربعة من DevTools. وهنا فيه اختصار بيطبع ٢ و ٣:

~~~bash
node tools/measure.mjs
node tools/lh.mjs before.html
~~~

**٥. اعمل التقرير.** [[report.html]] و [[css/report.css]]. العنوان جملة صاحب الموقع يفهمها («القارئ بيستنى…»)، مش «LCP». وارسم الحجم بشريط، لأن محدش بيحس برقم 9 ميجا. وبعدها افتح الحل.`,
          done: R`صفحة واحدة فيها ٣ أسباب، ولكل واحد: الأداة، والرقم، والتصليح المقترح، والمكسب المتوقع. وواحد مبيبرمجش يقراها ويعرف يبدأ بإيه.`,
          ext: R`صلّح النسخة المحلية فعلًا ([[index.html]]) وقيس تاني، وقارن المكسب الحقيقي باللي توقّعته. الحل موجود تحت التقرير.`,
          sol: R`~~~html report.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تقرير سرعة: الخبر النهارده</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/report.css">
</head>
<body>
  <header class="lead">
    <p class="lead__what">تقرير سرعة · الخبر النهارده · ديسمبر ٢٠٢٦</p>
    <h1>القارئ بيستنى <mark>٣١ ثانية</mark> عشان يشوف صورة المترو</h1>
    <p>على موبايل متوسط وشبكة 4G بطيئة. الكلام بيظهر بعد ٢ ثانية، والصورة الكبيرة آخر حاجة توصل. ونفس الصفحة، بنفس الشكل، ينفع توصل في ١٫٦ ثانية.</p>
  </header>

  <main>
    <section class="weight" aria-labelledby="weight">
      <h2 id="weight">الصفحة وزنها ٩٫٤ ميجا</h2>
      <p class="weight__name">دلوقتي</p>
      <div class="bar"><i class="bar__img" style="--part: 83.8%"></i><i class="bar__js"></i></div>
      <ul class="key">
        <li class="key__img"><b>الصور</b> ٨٠٥٣KB</li>
        <li class="key__js"><b>JavaScript</b> ١٥٤٧KB</li>
      </ul>
      <p class="weight__name">بعد التصليح، بنفس المقياس</p>
      <div class="thin"><i style="--part: 1.3%"></i> ١٢٢KB، كل الصفحة</div>
    </section>

    <h2 class="three">تلات أسباب، بالترتيب</h2>
    <ol class="causes">
      <li>
        <div class="cause">
          <h3>أربع صور أكبر من مكانهم</h3>
          <dl>
            <div><dt>الدليل</dt><dd>Network مترتب بالحجم: ٤ ملفات PNG، كل واحد حوالي ٢ ميجا وعرضه ١٦٠٠ بكسل.</dd></div>
            <div><dt>التصليح</dt><dd>WebP بعرض المكان اللي بتتعرض فيه، واللي تحت أول شاشة ييجي لما القارئ يقرّب منه.</dd></div>
            <div><dt>المكسب</dt><dd>٨٠٥٣KB تبقى ١١٤KB. وده لوحده بيرجّع أغلب الـ ٣١ ثانية.</dd></div>
          </dl>
        </div>
        <figure>
          <div class="sizes"><span class="sizes__sent">اللي بيتبعت: ١٦٠٠</span><span class="sizes__seen">اللي بيتشاف: ٤١٢</span></div>
          <figcaption>مساحة الصورة اللي بتتبعت، ومكانها على الموبايل، بنفس المقياس.</figcaption>
        </figure>
      </li>
      <li>
        <div class="cause">
          <h3>الأرشيف كله بينزل لكل قارئ</h3>
          <dl>
            <div><dt>الدليل</dt><dd>Performance: ملف bundle.js شغّل المعالج ١٫٤ ثانية ورا بعض. في الوقت ده الصفحة مبتردّش على اللمس.</dd></div>
            <div><dt>التصليح</dt><dd>٣٠٠٠ خبر قديم في ملف لوحدهم، ييجوا أول ما حد يقف في خانة البحث.</dd></div>
            <div><dt>المكسب</dt><dd>١٤٦٢KB مبينزلوش وقت الفتح، والصفحة بتردّ من أول لمسة.</dd></div>
          </dl>
        </div>
        <figure>
          <div class="time"><i class="time__task"></i><i class="time__limit" style="--at: 3.6%"></i></div>
          <figcaption>الأحمر: الشغل اللي حصل. الخط الأسود: ٠٫٠٥ ثانية، والمفروض مفيش شغلة تعدّيه.</figcaption>
        </figure>
      </li>
      <li>
        <div class="cause">
          <h3>شات من شركة تانية واقف على الباب</h3>
          <dl>
            <div><dt>الدليل</dt><dd>Performance: قراية الصفحة وقفت ٠٫٠٨ ثانية في أولها لحد ما chat.js خلّص، وده وسيرفرهم على نفس الجهاز. على النت بتزيد عليه السكة كلها.</dd></div>
            <div><dt>التصليح</dt><dd>زرار شكله زي الشات، والشات الحقيقي ييجي بأول ضغطة.</dd></div>
            <div><dt>المكسب</dt><dd>٨٥KB أقل، ولو سيرفرهم وقع، موقعك ميقفش معاه.</dd></div>
          </dl>
        </div>
        <figure>
          <div class="line"><span>بداية الصفحة</span><span class="line__stop">chat.js</span><span class="line__rest">باقي الصفحة</span></div>
          <figcaption>السكربت في أول الصفحة، فكل اللي بعده بيستناه.</figcaption>
        </figure>
      </li>
    </ol>

    <section class="proof" aria-labelledby="proof">
      <h2 id="proof">جرّبنا التصليح على نسخة عندنا</h2>
      <table>
        <thead><tr><th scope="col">المقياس</th><th scope="col">دلوقتي</th><th scope="col">بعد التصليح</th></tr></thead>
        <tbody>
          <tr><th scope="row">أكبر صورة ظهرت (LCP)</th><td>٣١ ثانية</td><td>١٫٦ ثانية</td></tr>
          <tr><th scope="row">درجة Lighthouse</th><td>٥٧</td><td>١٠٠</td></tr>
          <tr><th scope="row">اللي بينزل وقت الفتح</th><td>٩٦٠٦KB</td><td>١٢٢KB</td></tr>
        </tbody>
      </table>
      <p>إزاي تعيد القياس: Lighthouse 13 على Mobile، تلات مرات، والرقم اللي في النص. والحجم والوقت من Chrome 159 بمعالج أبطأ ٤ مرات.</p>
    </section>
  </main>
</body>
</html>
~~~

~~~css css/report.css
/* the report: one page, read from top to bottom, and it prints well */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #fff; color: #101418; font: 1.05rem/1.75 system-ui, "Segoe UI", Tahoma, sans-serif; }

.lead { padding: clamp(1.5rem, 5vw, 3.5rem) clamp(1rem, 5vw, 4rem); background: #101418; color: #fff; }
.lead__what { margin: 0 0 1rem; color: #ffe04a; font-weight: 700; }
.lead h1 { margin: 0; max-width: 18em; font-size: clamp(2.1rem, 1rem + 4.6vw, 4.6rem); font-weight: 900; line-height: 1.3; text-wrap: balance; }
.lead mark { background: #ffe04a; color: #101418; padding: 0 0.2em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.lead p:last-child { margin: 1.25rem 0 0; max-width: 40rem; font-size: 1.2rem; }

main { padding: 2.5rem clamp(1rem, 5vw, 4rem) 3rem; }
h2 { margin: 0 0 1rem; font-size: clamp(1.7rem, 1.2rem + 2vw, 2.6rem); font-weight: 900; line-height: 1.35; }

/* the weight: every width here is a share of the same whole, so the two bars can be compared by eye */
.weight__name { margin: 0.75rem 0 0.25rem; font-weight: 700; }
.bar { display: flex; height: 5rem; }
.bar__img { width: var(--part); background: #b3301c; }
.bar__js { flex: 1; background: #101418; }
.key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 2rem; margin: 0.4rem 0 1.5rem; padding: 0; list-style: none; }
.key li::before { content: ""; display: inline-block; width: 0.9rem; height: 0.9rem; margin-inline-end: 0.5rem; background: #101418; }
.key .key__img::before { background: #b3301c; }
.thin { display: flex; align-items: center; gap: 0.75rem; height: 3rem; font-weight: 700; }
.thin i { width: var(--part); height: 100%; background: #0a6b57; }

.three { margin-block: 3.5rem 0; }
.causes { margin: 0; padding: 0; list-style: none; counter-reset: cause; }
.causes > li { display: grid; gap: 1.25rem 3rem; padding: 2rem 0; border-block-end: 2px solid #101418; counter-increment: cause; }
.cause h3 { display: flex; align-items: baseline; gap: 0.9rem; margin: 0 0 0.75rem; font-size: 1.6rem; font-weight: 900; line-height: 1.4; }
.cause h3::before { content: counter(cause, arabic-indic); font-size: 3.4rem; line-height: 1; color: #b3301c; }
.cause dl { margin: 0; }
.cause dl > div { display: grid; grid-template-columns: 5rem minmax(0, 1fr); gap: 0.75rem; padding: 0.35rem 0; }
.cause dt { font-weight: 700; }
.cause dd { margin: 0; }
figure { align-self: center; margin: 0; }
figcaption { margin-block-start: 0.6rem; color: #3d464d; }
@media (min-width: 60rem) { .causes > li { grid-template-columns: 1.25fr 1fr; } }

/* 1. two areas on one scale: 412 of 1600 */
.sizes { position: relative; aspect-ratio: 1600 / 1060; background: #f7d9d2; border: 3px solid #b3301c; }
.sizes__sent { position: absolute; inset-block-start: 0.5rem; inset-inline-start: 0.75rem; font-weight: 700; }
.sizes__seen { position: absolute; inset-block-end: 0; inset-inline-end: 0; display: grid; place-items: center; width: 25.75%; aspect-ratio: 412 / 273; background: #0a6b57; color: #fff; font-size: 0.8rem; font-weight: 700; line-height: 1.3; text-align: center; }

/* 2. a long task against the 50ms line */
.time { position: relative; height: 5rem; }
.time__task { position: absolute; inset: 1rem 0; background: repeating-linear-gradient(135deg, #b3301c 0 14px, #942413 14px 28px); }
.time__limit { position: absolute; inset-block: 0; inset-inline-start: var(--at); width: 4px; background: #101418; }

/* 3. what waits behind the script */
.line { display: flex; font-weight: 700; }
.line span { padding: 1rem 0.75rem; background: #d5e8e2; }
.line .line__stop { background: #b3301c; color: #fff; direction: ltr; }
.line .line__rest { flex: 1; background: repeating-linear-gradient(90deg, #e9edef 0 10px, #fff 10px 20px); }

.proof { margin-block-start: 3rem; padding: clamp(1.25rem, 4vw, 2.5rem); background: #ffe04a; }
table { width: 100%; border-collapse: collapse; font-size: clamp(0.95rem, 0.6rem + 1.4vw, 1.2rem); }
th, td { padding: 0.6rem 0.3rem; border-block-end: 2px solid #101418; text-align: start; }
tbody th { font-weight: 400; }
td { font-weight: 900; }
.proof p { margin: 1.25rem 0 0; }
@media print { .lead, .bar i, .thin i, .proof { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
~~~

~~~view 760 860 report.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تقرير سرعة: الخبر النهارده</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/report.css">
</head>
<body>
  <header class="lead">
    <p class="lead__what">تقرير سرعة · الخبر النهارده · ديسمبر ٢٠٢٦</p>
    <h1>القارئ بيستنى <mark>٣١ ثانية</mark> عشان يشوف صورة المترو</h1>
    <p>على موبايل متوسط وشبكة 4G بطيئة. الكلام بيظهر بعد ٢ ثانية، والصورة الكبيرة آخر حاجة توصل. ونفس الصفحة، بنفس الشكل، ينفع توصل في ١٫٦ ثانية.</p>
  </header>

  <main>
    <section class="weight" aria-labelledby="weight">
      <h2 id="weight">الصفحة وزنها ٩٫٤ ميجا</h2>
      <p class="weight__name">دلوقتي</p>
      <div class="bar"><i class="bar__img" style="--part: 83.8%"></i><i class="bar__js"></i></div>
      <ul class="key">
        <li class="key__img"><b>الصور</b> ٨٠٥٣KB</li>
        <li class="key__js"><b>JavaScript</b> ١٥٤٧KB</li>
      </ul>
      <p class="weight__name">بعد التصليح، بنفس المقياس</p>
      <div class="thin"><i style="--part: 1.3%"></i> ١٢٢KB، كل الصفحة</div>
    </section>

    <h2 class="three">تلات أسباب، بالترتيب</h2>
    <ol class="causes">
      <li>
        <div class="cause">
          <h3>أربع صور أكبر من مكانهم</h3>
          <dl>
            <div><dt>الدليل</dt><dd>Network مترتب بالحجم: ٤ ملفات PNG، كل واحد حوالي ٢ ميجا وعرضه ١٦٠٠ بكسل.</dd></div>
            <div><dt>التصليح</dt><dd>WebP بعرض المكان اللي بتتعرض فيه، واللي تحت أول شاشة ييجي لما القارئ يقرّب منه.</dd></div>
            <div><dt>المكسب</dt><dd>٨٠٥٣KB تبقى ١١٤KB. وده لوحده بيرجّع أغلب الـ ٣١ ثانية.</dd></div>
          </dl>
        </div>
        <figure>
          <div class="sizes"><span class="sizes__sent">اللي بيتبعت: ١٦٠٠</span><span class="sizes__seen">اللي بيتشاف: ٤١٢</span></div>
          <figcaption>مساحة الصورة اللي بتتبعت، ومكانها على الموبايل، بنفس المقياس.</figcaption>
        </figure>
      </li>
      <li>
        <div class="cause">
          <h3>الأرشيف كله بينزل لكل قارئ</h3>
          <dl>
            <div><dt>الدليل</dt><dd>Performance: ملف bundle.js شغّل المعالج ١٫٤ ثانية ورا بعض. في الوقت ده الصفحة مبتردّش على اللمس.</dd></div>
            <div><dt>التصليح</dt><dd>٣٠٠٠ خبر قديم في ملف لوحدهم، ييجوا أول ما حد يقف في خانة البحث.</dd></div>
            <div><dt>المكسب</dt><dd>١٤٦٢KB مبينزلوش وقت الفتح، والصفحة بتردّ من أول لمسة.</dd></div>
          </dl>
        </div>
        <figure>
          <div class="time"><i class="time__task"></i><i class="time__limit" style="--at: 3.6%"></i></div>
          <figcaption>الأحمر: الشغل اللي حصل. الخط الأسود: ٠٫٠٥ ثانية، والمفروض مفيش شغلة تعدّيه.</figcaption>
        </figure>
      </li>
      <li>
        <div class="cause">
          <h3>شات من شركة تانية واقف على الباب</h3>
          <dl>
            <div><dt>الدليل</dt><dd>Performance: قراية الصفحة وقفت ٠٫٠٨ ثانية في أولها لحد ما chat.js خلّص، وده وسيرفرهم على نفس الجهاز. على النت بتزيد عليه السكة كلها.</dd></div>
            <div><dt>التصليح</dt><dd>زرار شكله زي الشات، والشات الحقيقي ييجي بأول ضغطة.</dd></div>
            <div><dt>المكسب</dt><dd>٨٥KB أقل، ولو سيرفرهم وقع، موقعك ميقفش معاه.</dd></div>
          </dl>
        </div>
        <figure>
          <div class="line"><span>بداية الصفحة</span><span class="line__stop">chat.js</span><span class="line__rest">باقي الصفحة</span></div>
          <figcaption>السكربت في أول الصفحة، فكل اللي بعده بيستناه.</figcaption>
        </figure>
      </li>
    </ol>

    <section class="proof" aria-labelledby="proof">
      <h2 id="proof">جرّبنا التصليح على نسخة عندنا</h2>
      <table>
        <thead><tr><th scope="col">المقياس</th><th scope="col">دلوقتي</th><th scope="col">بعد التصليح</th></tr></thead>
        <tbody>
          <tr><th scope="row">أكبر صورة ظهرت (LCP)</th><td>٣١ ثانية</td><td>١٫٦ ثانية</td></tr>
          <tr><th scope="row">درجة Lighthouse</th><td>٥٧</td><td>١٠٠</td></tr>
          <tr><th scope="row">اللي بينزل وقت الفتح</th><td>٩٦٠٦KB</td><td>١٢٢KB</td></tr>
        </tbody>
      </table>
      <p>إزاي تعيد القياس: Lighthouse 13 على Mobile، تلات مرات، والرقم اللي في النص. والحجم والوقت من Chrome 159 بمعالج أبطأ ٤ مرات.</p>
    </section>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** جملة واحدة كبيرة بتقول المشكلة: «القارئ بيستنى ٣١ ثانية عشان يشوف صورة المترو». تحتها وزن الصفحة شريط أحمر وأسود، وشريط أخضر رفيع لنفس الصفحة بعد التصليح. وبعدها ٣ أسباب، كل واحد جنبه رسمة بتوري الدليل: مساحة الصورة قصاد مكانها، والشغلة الطويلة قصاد الحد، والسكربت الواقف في السكة. وفي الآخر جدول صغير.

**ليه بالترتيب ده:** صاحب الموقع بيقرا أول سطرين. فأول حاجة هي اللي القارئ بيحس بيه بالثواني، وبعدها فين الوزن، وبعدها يعمل إيه الأول. وكل رقم جنبه الأداة اللي طلّعته، فأي مبرمج يقدر يعيده.

**الشريط بمقياس حقيقي:** الاتنين مرسومين بنفس المقياس، عشان كده شريط «بعد» بيبان زي خط رفيع. لو كبّرته عشان يبان، التقرير يبقى بيكدب.

~~~text node tools/measure.mjs
== before.html
   long tasks: 202ms ? | 79ms ParseHTML  | 144ms ? | 1193ms EvaluateScript bundle.js | 68ms ? | 216ms ?
   downloads: Image 8053KB, Script 1547KB, Stylesheet 3KB, Document 3KB, Other 0KB
== index.html
   long tasks: 345ms Layout 
   downloads: Image 114KB, Document 3KB, Stylesheet 3KB, Script 2KB, Other 0KB
== index.html, used
   on opening: nothing
   after a search: archive.json | ٧٥٠ نتيجة
   after a press on the chat: archive.json chat.js
~~~

~~~text node tools/lh.mjs before.html index.html (الدرجة | FCP | LCP | TBT | CLS)
before.html | 55 | FCP 2.0 s | LCP 31.4 s | TBT 380 ms | CLS 0
before.html | 57 | FCP 2.0 s | LCP 31.4 s | TBT 340 ms | CLS 0
before.html | 57 | FCP 2.0 s | LCP 31.4 s | TBT 320 ms | CLS 0
index.html  | 100 | FCP 0.8 s | LCP 1.6 s | TBT 20 ms | CLS 0
index.html  | 100 | FCP 0.8 s | LCP 1.6 s | TBT 0 ms | CLS 0
index.html  | 100 | FCP 0.8 s | LCP 1.6 s | TBT 30 ms | CLS 0
~~~

**بعد التصليح (التطوير):**

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الخبر النهارده</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
  <script src="js/search.js" defer></script>
  <script src="js/chat-door.js" defer></script>
</head>
<body>
  <header class="top">
    <h1 class="brand">الخبر <mark>النهارده</mark></h1>
    <div class="find"><label for="q">دوّر في الأرشيف</label> <input id="q" type="search" autocomplete="off"> <output for="q"></output></div>
  </header>
  <main>
    <p class="now"><b>دلوقتي</b> كوبري النهر فتح الاتجاهين بعد إصلاح ٣ ساعات</p>
    <ul class="news">
      <li class="story"><img src="images/metro-960.webp" alt="" srcset="images/metro-640.webp 640w, images/metro-960.webp 960w" sizes="(min-width: 60rem) 60vw, 100vw" width="960" height="636" fetchpriority="high"><div><b>مدينة</b><h2><a href="#q">المترو بيزوّد قطراته ساعة الذروة</a></h2><p>كل ٣ دقايق بدل ٥ على الخط الأول، من السبت الجاي.</p></div></li>
      <li class="story"><img src="images/rain-640.webp" alt="" width="640" height="424" loading="lazy"><div><b>طقس</b><h2><a href="#q">مطر خفيف على السواحل لحد الخميس</a></h2><p>والحرارة تنزل ٤ درجات. خد شمسيتك وانت نازل.</p></div></li>
      <li class="story"><img src="images/market-640.webp" alt="" width="640" height="424" loading="lazy"><div><b>أسعار</b><h2><a href="#q">الطماطم رجعت لـ ١٢ جنيه</a></h2><p>والتجار بيقولوا العروة الجديدة نزلت بدري أسبوعين.</p></div></li>
      <li class="story"><img src="images/exam-640.webp" alt="" width="640" height="424" loading="lazy"><div><b>تعليم</b><h2><a href="#q">جدول الامتحانات نزل، وأول يوم عربي</a></h2><p>نص ساعة زيادة في الرياضة، والنتيجة بعد ١٠ أيام.</p></div></li>
    </ul>
    <section class="read" aria-labelledby="read">
      <h2 id="read">الأكتر قراية</h2>
      <ol>
        <li><a href="#q">ليه الموبايل بيسخن وهو على الشاحن؟</a></li>
        <li><a href="#q">فريق الحي كسب الدوري بضربة جزا في آخر دقيقة</a></li>
        <li><a href="#q">مخبز بيبيع العيش بالليل بس، والطابور لآخر الشارع</a></li>
        <li><a href="#q">إزاي تقرا فاتورة الكهربا سطر سطر</a></li>
        <li><a href="#q">مدرسة عملت مكتبة من شبابيك مرمية</a></li>
      </ol>
    </section>
  </main>
  <footer class="end"><p>الخبر النهارده، موقع متخيل. الأخبار مش حقيقية.</p></footer>
  <button type="button" class="chat">كلّمنا</button>
</body>
</html>
~~~

~~~js js/search.js
// the archive comes, and its index is built, when somebody really goes to the search box
const box = document.querySelector("#q"), out = document.querySelector(".find output");
let index;                                               // a promise: two fast letters don't fetch it twice
const ready = () => index ??= (async () => {
  out.textContent = "بيجيب الأرشيف…";
  const archive = await (await fetch("js/archive.json")).json(), map = new Map();
  for (const a of archive) for (const word of (a.title + " " + a.body).split(" ")) {
    if (!map.has(word)) map.set(word, new Set());
    map.get(word).add(a.id);
  }
  out.textContent = "";
  return map;
})();
box.addEventListener("focus", ready, { once: true });
box.addEventListener("input", async () => {
  const map = await ready();
  out.textContent = (map.get(box.value.trim())?.size || 0).toLocaleString("ar-EG") + " نتيجة";
});
~~~

~~~js js/chat-door.js
// a door that looks like the chat box. The real one comes with the first press, and takes its place
document.querySelector(".chat").addEventListener("click", e => {
  e.currentTarget.disabled = true;
  const script = document.createElement("script");
  script.src = "http://localhost:8817/third/chat.js";
  script.onload = () => { e.target.remove(); document.querySelector(".chat").focus(); };
  document.body.append(script);
}, { once: true });
~~~

~~~view 760 700 الخبر النهارده بعد التصليح (الصور هنا svg)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الخبر النهارده</title>
  <link rel="icon" href="images/logo.svg">
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header class="top">
    <h1 class="brand">الخبر <mark>النهارده</mark></h1>
    <div class="find"><label for="q">دوّر في الأرشيف</label> <input id="q" type="search" autocomplete="off"> <output for="q"></output></div>
  </header>
  <main>
    <p class="now"><b>دلوقتي</b> كوبري النهر فتح الاتجاهين بعد إصلاح ٣ ساعات</p>
    <ul class="news">
      <li class="story"><img src="art/metro.svg" alt="" width="960" height="636" fetchpriority="high"><div><b>مدينة</b><h2><a href="#q">المترو بيزوّد قطراته ساعة الذروة</a></h2><p>كل ٣ دقايق بدل ٥ على الخط الأول، من السبت الجاي.</p></div></li>
      <li class="story"><img src="art/rain.svg" alt="" width="640" height="424" loading="lazy"><div><b>طقس</b><h2><a href="#q">مطر خفيف على السواحل لحد الخميس</a></h2><p>والحرارة تنزل ٤ درجات. خد شمسيتك وانت نازل.</p></div></li>
      <li class="story"><img src="art/market.svg" alt="" width="640" height="424" loading="lazy"><div><b>أسعار</b><h2><a href="#q">الطماطم رجعت لـ ١٢ جنيه</a></h2><p>والتجار بيقولوا العروة الجديدة نزلت بدري أسبوعين.</p></div></li>
      <li class="story"><img src="art/exam.svg" alt="" width="640" height="424" loading="lazy"><div><b>تعليم</b><h2><a href="#q">جدول الامتحانات نزل، وأول يوم عربي</a></h2><p>نص ساعة زيادة في الرياضة، والنتيجة بعد ١٠ أيام.</p></div></li>
    </ul>
    <section class="read" aria-labelledby="read">
      <h2 id="read">الأكتر قراية</h2>
      <ol>
        <li><a href="#q">ليه الموبايل بيسخن وهو على الشاحن؟</a></li>
        <li><a href="#q">فريق الحي كسب الدوري بضربة جزا في آخر دقيقة</a></li>
        <li><a href="#q">مخبز بيبيع العيش بالليل بس، والطابور لآخر الشارع</a></li>
        <li><a href="#q">إزاي تقرا فاتورة الكهربا سطر سطر</a></li>
        <li><a href="#q">مدرسة عملت مكتبة من شبابيك مرمية</a></li>
      </ol>
    </section>
  </main>
  <footer class="end"><p>الخبر النهارده، موقع متخيل. الأخبار مش حقيقية.</p></footer>
  <button type="button" class="chat">كلّمنا</button>
</body>
</html>
~~~

**باب للشات بدل الشات (facade):** زرار شكله زي الشات، والسكربت الحقيقي بيتطلب بأول ضغطة. اللي مبيكلّمش حد، وهم أغلب الناس، مبيدفعش تمنه.

**الأرشيف عند الطلب:** بييجي بأول focus في خانة البحث. النتيجة هي هي: «المترو» بيطلّع ٧٥٠ خبر في النسختين.

**[[top]] و [[left]] على زرار الشات، مش [[inset-block-start]]:** الكتابة عليه بالطول ([[writing-mode: vertical-rl]])، وده بيقلب معنى الاتجاهات المنطقية على العنصر نفسه. أول مرة كتبتها منطقية، والزرار راح فوق اللوجو.

**متلمّش الـ promise مرتين:** [[index ??=]] بيحفظ الـ promise نفسه، مش النتيجة. فلو حد كتب حرفين بسرعة والأرشيف لسه في السكة، الاتنين بيستنوا نفس التحميل.

**غلطة في أداة القياس:** أول نسخة من [[measure.mjs]] سمّت كل long task باسم أول سكربت جواها، فاتهمت ملف من ٨ سطور إنه بياخد 143ms. لما فتحت المستطيل كان جواه Layout بـ 144ms: أول حساب للصفحة. دلوقتي كل واحدة بتتسمّى بأكبر حاجة جواها. لما أداة تتهم ملف صغير، افتح وشوف قبل ما تصدّق.` }
      ],
      items: [
        {
          cmd: "CLS",
          ref: [
            { t: "web.dev: Cumulative Layout Shift (CLS)", url: "https://web.dev/articles/cls" },
            { t: "web-vitals (GitHub)", url: "https://github.com/GoogleChrome/web-vitals" },
            { t: "MDN: aspect-ratio", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio" },
            { t: "WHATWG: the style element", url: "https://html.spec.whatwg.org/multipage/semantics.html#the-style-element" },
            { t: "MDN: <style>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/style" },
          ],
          title: "الصفحة بتتنط وانت بتقرا",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أنهي تغيير من دول بيعمل layout shift: عنصر [[position: relative]] الـ [[top]] بتاعه اتغير من 0 لـ 40px، وعنصر عليه [[transform: translateY(40px)]]، و div ارتفاعه 80px اتحط في أول الـ body؟ اكتب، وبعدين جرّب بـ [[new PerformanceObserver(l => console.log(l.getEntries())).observe({ type: "layout-shift", buffered: true })]].`, done: R`[[top]] طلّع entry، و transform مطلّعش حاجة، والـ div اللي اتحط فوق طلّع entry قيمته أكبر (قسناها 0.022 في Chrome 156) لأنه زق كل اللي تحته. فالحركة بـ transform مبتأثرش على CLS.`, sol: R`~~~live 420 420 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>layout shift</title>
<style>
  body { margin: 0; font: 18px system-ui; }
  #a { position: relative; top: 0; height: 60px; background: #def; }
</style>
</head>
<body>
<main>
  <div id="a">عنصر</div>
  <p>سطر تحت العنصر</p><p>سطر تحت العنصر</p><p>سطر تحت العنصر</p><p>سطر تحت العنصر</p>
  <p>سطر تحت العنصر</p><p>سطر تحت العنصر</p><p>سطر تحت العنصر</p><p>سطر تحت العنصر</p>
</main>
<script>
  new PerformanceObserver((l) => console.log(l.getEntries())).observe({ type: "layout-shift", buffered: true });
  setTimeout(() => {
    const a = document.getElementById("a");
    a.style.top = "40px";                     // جرّب واحد في المرة
    // a.style.transform = "translateY(40px)";
    // document.body.insertAdjacentHTML("afterbegin", '<div style="height: 80px"></div>');
  }, 800);
$__lt/script>
</body>
</html>
~~~

**الإجابة:** [[top]] بيطلّع entry، و [[transform]] لأ، والـ div اللي اتحط فوق بيطلّع رقم أكبر.

**ليه:** Layout Shift API بيقيس تغيّر **مكان العناصر في الـ layout**. [[transform]] بيتطبق بعد الـ layout، فالمكان في الحساب متغيرش. والـ div الجديد بيزق كل اللي تحته، فنسبة الشاشة اللي اتحركت أكبر.

**ملحوظة:** [[top]] لازم يكون متعرّف في الأول. من [[auto]] لـ 40px مطلّعش entry في Chrome 156، ومن [[0]] لـ 40px طلّع.

**الغلطة الشائعة:** تحرّك العناصر بـ [[top]] في animation.

~~~text الناتج
top من 0 لـ 40px:     entry بقيمة 0.0039
transform:             مفيش entry
div فوق كل حاجة:       entry بقيمة 0.0372
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** صفحة فيها ٣ صور من غير [[width]] و [[height]]. افتحها بـ Slow 4G و Disable cache وقيس CLS بالـ snippet أو Lighthouse، وبعدين زوّد المقاسات وقيس تاني.`, done: R`رقمين قبل وبعد، والبعد صفر أو قريب منه، وفي Performance › Layout Shifts مبقاش فيه مستطيلات على الصور.`, sol: R`قبل:

~~~live 310 310 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>من غير مقاسات</title>
<style>body { margin: 0; font-family: system-ui, sans-serif; } img { display: block; max-width: 100%; height: auto; }</style></head>
<body><main><h1>المعرض</h1>
<img src="/a.jpg" alt="صورة 1"><p>كلام تحت الصورة الأولى</p>
<img src="/b.jpg" alt="صورة 2"><p>كلام تحت الصورة التانية</p>
<img src="/c.jpg" alt="صورة 3"><p>كلام تحت الصورة التالتة</p>
</main></body>
</html>
~~~

بعد:

~~~live 600 720 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>بمقاسات</title>
<style>body { margin: 0; font-family: system-ui, sans-serif; } img { display: block; max-width: 100%; height: auto; }</style></head>
<body><main><h1>المعرض</h1>
<img src="/a.jpg" width="800" height="400" alt="صورة 1"><p>كلام تحت الصورة الأولى</p>
<img src="/b.jpg" width="800" height="400" alt="صورة 2"><p>كلام تحت الصورة التانية</p>
<img src="/c.jpg" width="800" height="400" alt="صورة 3"><p>كلام تحت الصورة التالتة</p>
</main></body>
</html>
~~~

**ليه شغال:** لما المتصفح يشوف [[width="800" height="400"]]، بيحسب [[aspect-ratio: 800 / 400]] قبل ما الصورة توصل، فبيحجز ارتفاعها. مع [[height: auto]] و [[max-width: 100%]] النسبة بتفضل صح على أي عرض.

من غير المقاسات، الصورة ارتفاعها صفر، ولما توصل بتزق اللي تحتها، وكل صورة تعمل shift لوحدها.

**ليه التأخير:** بنأخر الصور (أو Slow 4G) عشان الـ shift يبان. على كاش سريع مش هتشوفه.

**الغلطة الشائعة:** تحط [[height="400"]] من غير [[height: auto]] في CSS، فالصورة تتمط لما تصغر.

~~~text الناتج
الصور وصلت بعد 200 و 500 و 800ms:

           CLS       عدد الـ shifts
قبل        0.0829    2
بعد        0         0
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** بانر «خصم ٢٠٪» بيتحط في أول الصفحة بـ JavaScript بعد ثانية من التحميل وبيزق كل حاجة لتحت. صلّحه بطريقتين: مكان محجوز بـ [[min-height]] من الأول، أو بانر [[position: fixed]] فوق المحتوى.`, done: R`الـ snippet بيطلّع صفر layout shifts من البانر في الطريقتين، والبانر لسه بيتقفل بزرار ليه اسم، وفي طريقة الـ fixed المحتوى اللي تحته مش مستخبي (فيه [[padding]] بنفس ارتفاعه أو البانر تحت).`, sol: R`الطريقة ١، مكان محجوز:

~~~live 210 210 reserve.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بانر محجوز</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  /* الطريقة ١: المكان محجوز من الأول */
  .slot { min-height: 3rem; }
  .banner { display: flex; align-items: center; justify-content: space-between; min-height: 3rem; padding-inline: 1rem; background: #fef3c7; color: #451a03; box-sizing: border-box; }
  .banner button { min-block-size: 2.25rem; min-inline-size: 2.25rem; }
  main { padding: 1rem; }
</style>
</head>
<body>
<div class="slot" id="slot"></div>
<main><h1>المتجر</h1><p>كل المنتجات هنا.</p></main>
<script>
  setTimeout(() => {
    const slot = document.getElementById("slot");
    slot.innerHTML = '<div class="banner"><span>خصم ٢٠٪ النهارده</span><button type="button" aria-label="اقفل العرض">✕</button></div>';
    slot.querySelector("button").onclick = () => slot.firstElementChild.remove();
  }, 1000);
$__lt/script>
</body>
</html>
~~~

الطريقة ٢، فوق المحتوى:

~~~live 220 220 fixed.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بانر fixed</title>
<style>
  body { margin: 0; padding-block-end: 3.5rem; font-family: system-ui, sans-serif; }
  /* الطريقة ٢: فوق المحتوى، تحت الشاشة، و padding بنفس الارتفاع عشان ميغطيش آخر الصفحة */
  .banner { position: fixed; inset-inline: 0; inset-block-end: 0; display: flex; align-items: center; justify-content: space-between; min-height: 3.5rem; padding-inline: 1rem; background: #fef3c7; color: #451a03; box-sizing: border-box; }
  .banner button { min-block-size: 2.25rem; min-inline-size: 2.25rem; }
  main { padding: 1rem; }
</style>
</head>
<body>
<main><h1>المتجر</h1><p>كل المنتجات هنا.</p></main>
<script>
  setTimeout(() => {
    document.body.insertAdjacentHTML("beforeend", '<div class="banner" id="b"><span>خصم ٢٠٪ النهارده</span><button type="button" aria-label="اقفل العرض">✕</button></div>');
    document.querySelector("#b button").onclick = () => document.getElementById("b").remove();
  }, 1000);
$__lt/script>
</body>
</html>
~~~

**الطريقة ١:** [[.slot]] موجود من الأول بـ [[min-height: 3rem]]، فالمكان فاضي لحد ما البانر ييجي، ومفيش حاجة بتتحرك. العيب: فراغ لو البانر مظهرش.

**الطريقة ٢:** [[position: fixed]] طالع من الـ flow، فمبيزقش حاجة. و [[padding-block-end]] على الـ body بنفس ارتفاعه، عشان آخر الصفحة ميتغطاش.

**الاسم:** [[aria-label="اقفل العرض"]] على زرار ✕.

**الغلطة الشائعة:** تعمل [[position: fixed]] فوق الصفحة [[top: 0]]، فيغطي الهيدر. أو تقفل البانر بـ [[display: none]] في الطريقة ١ فتسيب فراغ أو shift عند القفل.

~~~text الناتج
                 CLS       زرار الاسم        بعد القفل
قبل              0.0116    مفيش              -
مكان محجوز       0         «اقفل العرض»      البانر راح
fixed            0         «اقفل العرض»      البانر راح
axe صفر في الطريقتين
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** لستة جاية من API وهمي بتتأخر 1.5 ثانية. وهي بتتحمّل اعرض skeleton بنفس مقاس الكارت الحقيقي (shimmer من درس الحركة)، والحاوية عليها [[aria-busy="true"]] لحد ما البيانات توصل.`, done: R`CLS صفر لحظة ما البيانات تيجي، وارتفاع الـ skeleton والكارت الحقيقي الفرق بينهم أقل من 4px، و [[aria-busy]] بقى [[false]] بعدها، والـ shimmer واقف مع reduce.`, sol: R`~~~live 440 440 list.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>skeleton</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }
  .list { display: grid; gap: 1rem; max-inline-size: 28rem; padding: 0; margin: 0; list-style: none; }
  .card { box-sizing: border-box; block-size: 6rem; padding: 1rem; border: 1px solid #cbd5e1; border-radius: .5rem; }
  .card h2 { margin: 0; font-size: 1rem; line-height: 1.5rem; }
  .card p { margin: .5rem 0 0; line-height: 1.25rem; color: #475569; }
  .sk { position: relative; overflow: hidden; background: #e2e8f0; border-radius: .25rem; }
  .sk.t { block-size: 1.5rem; inline-size: 60%; }
  .sk.l { block-size: 1.25rem; margin-block-start: .5rem; inline-size: 90%; }
  .sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, #f8fafc, transparent);
               transform: translateX(-100%); animation: slide 1.2s linear infinite; }
  @keyframes slide { to { transform: translateX(100%); } }
  @media (prefers-reduced-motion: reduce) { .sk::after { animation: none; } }
</style>
</head>
<body>
<main>
  <h1>المنتجات</h1>
  <ul class="list" id="list" aria-busy="true">
    <li class="card"><div class="sk t"></div><div class="sk l"></div></li>
    <li class="card"><div class="sk t"></div><div class="sk l"></div></li>
    <li class="card"><div class="sk t"></div><div class="sk l"></div></li>
  </ul>
</main>
<script>
  const fakeApi = () => new Promise((resolve) => setTimeout(() => resolve([
    { name: "سماعة", desc: "بطارية 30 ساعة" },
    { name: "ساعة", desc: "ضد الماء" },
    { name: "شاحن", desc: "65 وات" },
  ]), 1500));

  fakeApi().then((items) => {
    const list = document.getElementById("list");
    list.replaceChildren(...items.map((item) => {
      const li = document.createElement("li");
      li.className = "card";
      const h2 = document.createElement("h2");
      h2.textContent = item.name;
      const p = document.createElement("p");
      p.textContent = item.desc;
      li.append(h2, p);
      return li;
    }));
    list.setAttribute("aria-busy", "false");
  });
$__lt/script>
</body>
</html>
~~~

**ليه مفيش قفزة:** [[.card]] ارتفاعها ثابت [[6rem]] في الحالتين، و [[box-sizing: border-box]] بيخلي الحساب واضح. الـ skeleton بياخد نفس أحجام العنوان والسطر، فلما المحتوى ييجي مفيش حاجة بتتحرك.

**[[aria-busy]]:** [[true]] وقت التحميل، و [[false]] بعد ما الداتا توصل.

**[[textContent]]** مش [[innerHTML]]: الداتا جاية من API، فأي HTML فيها ميتنفذش.

**ملحوظة من القياس:** الـ PerformanceObserver طلّع entry صغير 0.0066 عند 668ms، مصدره [[::after]] بتاع الـ shimmer وهو بيبدأ، مش وصول البيانات. لما وقفت الـ shimmer الرقم بقى صفر. والـ entry ده صغير وبرا لحظة وصول البيانات اللي التمرين بيسأل عنها.

**الغلطة الشائعة:** تعمل skeleton شكله قريب بس، فيقفز 20px لحظة الوصول.

~~~text الناتج
ارتفاع الكارت:   skeleton 96 ، 96 ، 96  ←  حقيقي 96 ، 96 ، 96
aria-busy:       true ← false
shift عند وصول البيانات (1.5 ثانية): صفر
shift كلي: 0.0067 من بداية الـ shimmer (من غيره: صفر)
reduce: 0 animations
axe صفر
~~~` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** استخدم مكتبة [[web-vitals]] (نسخة attribution) و [[onCLS(console.log, { reportAllChanges: true })]] على صفحة بتتنط، وطلّع من النتيجة العنصر اللي عمل أكبر shift ووقته.`, done: R`عرفت الـ selector من [[attribution.largestShiftTarget]] والوقت من [[attribution.largestShiftTime]]، وصلّحت العنصر ده بالذات، والرقم نزل تحت 0.1.`, sol: R`~~~js entry.js
import { onCLS } from "web-vitals/attribution";

onCLS((metric) => {
  console.log(metric.value, metric.attribution.largestShiftTarget, metric.attribution.largestShiftTime);
}, { reportAllChanges: true });
~~~

~~~html bad.html
<div id="ad"></div>
<main id="content">…</main>
<script>
  setTimeout(() => {
    document.getElementById("ad").innerHTML = '<div style="height: 200px">إعلان</div>';
  }, 500);
$__lt/script>
~~~

والتصليح:

~~~css fix.css
#ad { min-height: 200px; }
~~~

~~~view 240 240 الشكل في المتصفح (من ملفات الحل)
<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>
<style>
#ad { min-height: 200px; }
</style>
<div id="ad"></div>
<main id="content">…</main>
<script>
  setTimeout(() => {
    document.getElementById("ad").innerHTML = '<div style="height: 200px">إعلان</div>';
  }, 500);
</script>
</body></html>
~~~

**ليه [[attribution]]:** الرقم لوحده بيقولك إن فيه مشكلة، و [[attribution]] بيقولك مين. [[largestShiftTarget]] selector لأكبر عنصر اتحرك.

**لاحظ:** العنصر المذكور [[#content]]، مش [[#ad]]. اللي اتحرك هو الضحية، والسبب هو اللي قبله. دوّر فوق العنصر.

**[[reportAllChanges]]:** من غيره الـ callback بيتأخر لحد ما الصفحة تتقفل أو تتخبى.

**الغلطة الشائعة:** تصلّح [[#content]] نفسه، فمش هيتغير حاجة.

~~~text الناتج
web-vitals 6.2.3:

قبل:  value 0.215 ، largestShiftTarget #content ، largestShiftTime 540.5
بعد:  value 0
~~~` },
          ],
          desc: R`CLS (Cumulative Layout Shift) مقياس من جوجل لكمية الحركة المفاجئة للمحتوى: صورة اتحمّلت ودفعت الكلام، أو إعلان ظهر فوق الزرار. المطلوب [[0.1]] أو أقل.

الأسباب المشهورة: صور وفيديو و iframes من غير مقاسات، وخطوط بتتبدّل بمقاسات مختلفة، ومحتوى بيتحط فوق محتوى موجود (بانر كوكيز، أو إشعار) بعد ما الصفحة ترسم.`,
          example: R`<img src="/hero.webp" width="1200" height="600" alt="...">
<iframe src="https://example.com/embed/video" class="video" title="فيديو الشرح"></iframe>
<div class="ad-slot"></div>
<div class="skeleton"></div>
<style>
  img, video { max-width: 100%; height: auto; }
  .video { width: 100%; aspect-ratio: 16 / 9; }
  .ad-slot { min-height: 250px; }
  .skeleton { height: 7.5rem; border-radius: 0.75rem; background: whitesmoke; }
  .toast { position: fixed; bottom: 1rem; }
</style>`,
          try: R`افتح موقعك وفي DevTools › Performance اعمل record مع reload، ودوّر على Layout shifts (أو شغّل Lighthouse). وبعدين امسح width و height من صورة الهيرو، واعمل Slow 4G، وشوف الرقم بيزيد.`,
          flag: "script",
          deep: {
            why: R`انت داخل تدوس «إلغاء» والصفحة اتنطت فدست «تأكيد الدفع». CLS مش مجرد إزعاج، ده بيخلي الناس تدوس حاجات غلط، وجوجل بيحسبه ضمن Core Web Vitals (مع LCP و INP) اللي بتأثر على الترتيب.`,
            how: R`المتصفح بيسجّل كل مرة عنصر ظاهر يتحرك من مكانه بين frame والتاني من غير ما المستخدم يكون السبب. الـ score لكل shift = (نسبة الشاشة اللي اتأثرت) × (المسافة اللي اتحركتها كنسبة من الشاشة). والـ shifts القريبة من بعض بتتجمع في مجموعة (session window)، و CLS = أكبر مجموعة في عمر الصفحة.

الحركة اللي بتحصل في خلال 500ms بعد ضغطة من المستخدم (فتح accordion مثلًا) مش بتتحسب لأنها متوقعة. وحركات [[transform]] مش بتتحسب لأنها مش بتغيّر الـ layout، عشان كده الـ animations بتاعة transform آمنة.

الحلول كلها فكرة واحدة: احجز المكان قبل ما المحتوى يوصل. للصور: width و height (أو [[aspect-ratio]]). للخطوط: [[size-adjust]] للخط الاحتياطي (next/font بيعمله) أو [[font-display: optional]]. للمحتوى الديناميكي: skeleton بنفس المقاس، أو اعرضه في مكان مش هيزق حاجة. وفي Next.js، [[next/image]] بيجبرك على المقاسات، و [[loading.tsx]] بيعرض skeleton.

القياس: في المعمل Lighthouse و Performance panel. وفي الحقيقة من المستخدمين (field data): Search Console و PageSpeed Insights، أو مكتبة [[web-vitals]] بتبعت الأرقام للـ analytics بتاعك.`,
            when: "قبل أي launch، وبعد ما تضيف صور أو خطوط أو widgets من برا (شات، وإعلانات، و embeds).",
            mistakes: R`تقيس على جهازك بنت سريع ومفيش shift، والمستخدم على 4G بيشوف الصفحة بتتنط. بانر كوكيز بيزق الصفحة لتحت بدل ما يبقى fixed. و [[<Image fill>]] جوه أب ملوش ارتفاع.`
          },
          teach: R`## كل سطر في المثال بيحجز مكان قبل ما المحتوى يوصل

CLS بيزيد لما حاجة ظاهرة تتنقل من مكانها لوحدها. والمثال كله فكرة واحدة: كل حاجة ممكن توصل متأخر (صورة، أو فيديو، أو إعلان، أو بيانات) ليها مكان محجوز من الأول. حطيناه في صفحة فيها عنوان، وصورة هيرو 1200×600 السيرفر بيأخّرها 800ms، و 20 فقرة تحتها، وبعدهم الـ iframe والإعلان والـ skeleton. شاشة 1000×800 في Chrome، وجمعنا الـ CLS بـ [[PerformanceObserver]] على نوع [[layout-shift]] (نفس الأرقام اللي Lighthouse بيجمعها).

---

## ١. الصورة

~~~text HTML
<img src="/hero.webp" width="1200" height="600" alt="...">
~~~

~~~text CSS
img, video { max-width: 100%; height: auto; }
~~~

- [[width="1200" height="600"]]: مقاس الصورة الأصلي. المتصفح بيحسب منهم النسبة (1200 ÷ 600 = 2:1) قبل ما الصورة توصل.
- [[max-width: 100%]]: متعديش عرض الأب. الشاشة كانت 1000 والـ body ليه margin، فالصورة بقت 968px.
- [[height: auto]]: الارتفاع يتحسب من العرض والنسبة: 968 ÷ 2 = 484. من غيرها الـ [[height="600"]] كان هيفضل 600 والصورة تتمط.
- [[alt]]: وصف الصورة لقارئ الشاشة (ملوش علاقة بالـ CLS).

### القياس

~~~text اتقاس في Chrome (الصورة متأخرة 800ms)
مع width و height:
  قبل ما الصورة توصل:  img 968×484   أول فقرة top=584
  بعد ما وصلت:         img 968×484   أول فقرة top=584   CLS = 0

من غيرهم:
  قبل ما الصورة توصل:  img 0×0       أول فقرة top=114
  بعد ما وصلت:         img 968×484   أول فقرة top=584   CLS = 0.2323
~~~

من غير المقاسات، الكلام كان بادئ عند 114 ونط 470px لتحت مرة واحدة، والـ CLS طلع أكتر من ضعف الحد (0.1). الرقم ده بيتحسب تقريبًا كده: (قد إيه من الشاشة اتأثر) × (المسافة اللي اتحركها كنسبة من ارتفاع الشاشة)، فبيكبر مع كمية الكلام اللي تحت الصورة وقد إيه نطت.

---

## ٢. الـ iframe

~~~text HTML + CSS
<iframe src="https://example.com/embed/video" class="video" title="فيديو الشرح"></iframe>
.video { width: 100%; aspect-ratio: 16 / 9; }
~~~

- [[iframe]] صفحة جوه صفحتك (زي فيديو YouTube). مقاسه الافتراضي 300×150 مهما كان جواه.
- [[title]]: اسم الـ iframe لقارئ الشاشة.
- [[aspect-ratio: 16 / 9]]: الارتفاع = العرض × 9 ÷ 16. قسناه: [[972 × 548.5]]. المحتوى نفسه 968 (زي الصورة) و 968 × 9 ÷ 16 = 544.5، والـ iframe عليه border افتراضي 2px من كل ناحية فبيزوّد 4 على العرض والارتفاع.

## ٣. الإعلان والـ skeleton

~~~text CSS
.ad-slot { min-height: 250px; }
.skeleton { height: 7.5rem; border-radius: 0.75rem; background: whitesmoke; }
~~~

- [[min-height: 250px]]: الـ div فاضي، بس ارتفاعه 250 (قسناه: [[ad h=250]]). لما الإعلان يوصل بنفس المقاس مفيش حاجة تتزق. و [[min]] عشان لو الإعلان طلع أطول يكبر.
- [[.skeleton]]: مربع رمادي ([[whitesmoke]]) بارتفاع 7.5rem = 120px (قسناه: [[skeleton h=120]])، تقريبًا قد المحتوى الحقيقي. و [[border-radius: 0.75rem]] = 12px تدوير.

## ٤. الإشعار

~~~text CSS
.toast { position: fixed; bottom: 1rem; }
~~~

[[position: fixed]]: العنصر بيطلع من مكانه في الصفحة ويتثبّت في الشاشة، فلما يظهر مش بيزق حاجة. و [[bottom: 1rem]] = 16px من تحت. أظهرناه بعد التحميل: الـ CLS زاد [[0.0000]].

## ٥. [[<style>]] نفسه

الـ CSS في المثال جوه [[<style>]] في نفس الصفحة، فمتطبّق من أول رسمة. لو المقاسات دي كانت في ملف CSS بيتحمّل متأخر، الصورة كانت هتترسم من غير [[height: auto]] الأول وتتغير بعدين.

---

## الملخص

| المحتوى المتأخر | الحجز | اتقاس |
|---|---|---|
| صورة | [[width]] و [[height]] + [[height: auto]] | 968×484 من أول لحظة، CLS ‏0 (من غيرهم 0.2323) |
| iframe | [[aspect-ratio: 16 / 9]] | 972×548.5 |
| إعلان | [[min-height: 250px]] | 250 |
| بيانات من API | skeleton بنفس الارتفاع | 120 |
| إشعار | [[position: fixed]] | CLS زاد 0 |

## الخلاصة

- CLS = الحاجات اللي بتتنقل لوحدها، والحد الكويس 0.1.
- الحل دايمًا: احجز المكان قبل ما المحتوى يوصل.
- اختبر بنت بطيء أو صورة متأخرة: على نت سريع والصورة في الكاش مش هتشوف النطة.`,
          lines: [
            "width و height بيحجزوا مكان بنسبة 2:1 قبل ما الصورة توصل.",
            "iframe فيديو: ملوش مقاسات من نفسه.",
            "مكان إعلان أو widget بيتحمّل متأخر.",
            "مكان محتوى جاي من API.",
            R`بلوك [[<style>]] صغير فيه القواعد اللي بتحجز المكان (في مشروع حقيقي في ملف الـ CSS).`,
            "الصورة تصغر مع الشاشة والارتفاع يتحسب من النسبة، فالمكان المحجوز صح.",
            R`[[aspect-ratio]] بيحجز ارتفاع الفيديو من عرضه.`,
            "احجز أقل ارتفاع للإعلان حتى لو لسه فاضي.",
            "skeleton بنفس ارتفاع المحتوى الحقيقي تقريبًا، فلما البيانات توصل مفيش نطة.",
            R`الإشعارات [[fixed]]: بتظهر فوق الصفحة من غير ما تزق حاجة.`,
            R`قفلة الـ style؛ القواعد دي لازم تبقى في الـ CSS اللي بيتحمّل قبل الرسم مش بعده.`
          ],
          sol: R`في Performance بعد record مع reload: هتلاقي track اسمه Layout shifts (أو مربعات بنفسجي) عند اللحظة اللي الصورة وصلت فيها، ولما تدوس عليه يوريك العناصر اللي اتحركت. وفي Lighthouse الرقم تحت Cumulative Layout Shift؛ الكويس أقل من 0.1.

قست ده على صفحة فيها عنوان وصورة هيرو 1200×600 وكلام كتير تحتها، والصورة بتتأخر 800ms: مع [[width]] و [[height]] الـ CLS كان [[0]]، لأن المتصفح حجز مكان بنسبة 2:1 من الأول. من غيرهم الـ CLS طلع حوالي [[0.43]] (أكتر من 4 أضعاف الحد)، لأن الكلام كله نط لتحت مرة واحدة لما الصورة وصلت.

لو الرقم مزدش بعد ما مسحت المقاسات: غالبًا الصورة في الكاش فبتيجي فورًا، اعمل Disable cache. أو فيه [[aspect-ratio]] في الـ CSS بيحجز المكان بدل الـ attributes. وخلي بالك إن Lighthouse بيقيس التحميل بس؛ الـ shifts اللي بتحصل بعد ما المستخدم يعمل scroll بتبان في Web Vitals الحقيقية (CrUX) مش في Lighthouse.`
        },
        {
          cmd: "critical CSS",
          ref: [
            { t: "web.dev: Extract critical CSS", url: "https://web.dev/articles/extract-critical-css" },
            { t: "MDN: rel=preload", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload" },
            { t: "MDN: rel=preconnect", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preconnect" },
            { t: "MDN: svh", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length" },
          ],
          title: "ليه الصفحة بيضا ثانيتين قبل ما تظهر؟",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أنهي واحد من دول بيوقّف أول رسم: [[<link rel="stylesheet" media="print">]]، و [[<link rel="stylesheet" media="(min-width: 2000px)">]] على شاشة 1280، و [[<script src>]] في الـ head من غير defer، و [[<script defer>]]، و [[<script type="module">]]، و [[@import]] جوه ملف CSS؟`, done: R`بيوقّف: السكربت العادي (بيوقف قراية الـ HTML)، و [[@import]] (سلسلة طلبات قبل الرسم). مش بيوقّف: print، والـ media اللي مش متطابقة (بتتحمّل بأولوية قليلة)، و defer، و module. واتأكدت من عمود Priority في Network و Lighthouse «Render-blocking resources».`, sol: R`**الإجابة:**

| العنصر | بيوقّف الرسم؟ | FCP مع ملف متأخر 1.5 ثانية |
|---|---|---|
| مفيش حاجة | | 28ms |
| [[media="print"]] | لأ | 44ms |
| [[media="(min-width: 2000px)"]] | لأ | 36ms |
| [[<script src>]] | أيوه | 1544ms |
| [[<script defer>]] | لأ | 32ms |
| [[<script type="module">]] | لأ | 32ms |
| [[@import]] جوه CSS | أيوه، ومرتين | 3060ms |

~~~html test.html
<!doctype html>
<html lang="ar">
<head>
<meta charset="utf-8">
<title>مين بيوقّف؟</title>
<!-- حط سطر واحد في المرة، وأخّر الملف من السيرفر 1.5 ثانية -->
<link rel="stylesheet" href="/main.css">
</head>
<body><main><h1>النص</h1></main></body>
</html>
~~~

~~~js console
performance.getEntriesByName("first-contentful-paint")[0].startTime
~~~

**القاعدة:** المتصفح مبيرسمش قبل ما CSS اللي بينطبق دلوقتي يوصل، عشان ميرسمش مرتين. الـ [[media]] اللي مش متطابق مش بينطبق، فبيتحمّل بأولوية قليلة من غير ما يوقّف. والسكربت العادي بيوقف قراية الـ HTML لأنه ممكن يعدّله.

[[@import]] أسوأ: الملف الأول لازم يوصل، وبعدين يبدأ التاني.

**الغلطة الشائعة:** تفتكر إن [[@import]] زي [[<link>]]. الاتنين شكلهم واحد في الناتج، بس الوقت ضعف.

~~~text الناتج
baseline 28 ، print 44 ، nomatch 36 ، script 1544 ، defer 32 ، module 32 ، @import 3060
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس الصفحة مرتين على Slow 4G: مرة بملف CSS واحد 200KB في الـ head، ومرة بـ CSS أول شاشة inline (أقل من 14KB) والباقي بيتحمّل من غير ما يوقّف ([[media="print"]] و [[onload="this.media='all'"]]).`, done: R`FCP قبل وبعد من Lighthouse أو Performance، والتانية أسرع، ومفيش «وميض» لما الـ CSS الكامل يوصل (الأول شاشة شكلها واحد في الحالتين).`, sol: R`النسخة التانية:

~~~html two.html
<head>
<style>
  /* CSS أول شاشة بس، أقل من 14KB */
  body { margin: 0; font-family: system-ui; }
  .hero { padding: 2rem; background: #0f172a; color: #fff; }
  .hero h1 { font-size: 2rem; }
</style>
<link rel="stylesheet" href="/full.css" media="print" onload="this.media='all'">
</head>
~~~

**الحيلة:** [[media="print"]] بيخلي الملف مش بيوقّف الرسم. أول ما يتحمّل، [[onload]] بيغيّره لـ [[all]] فينطبق.

**ليه 14KB:** أول رحلة TCP بتشيل حوالي 14KB، فلو الـ HTML مع CSS الحرج جوه الحد ده، أول رسم ميستناش رحلة تانية.

**ليه مفيش وميض:** CSS أول شاشة نفس القواعد اللي في الملف الكامل، فلما يوصل مفيش حاجة بتتغيّر.

**جهّز fallback:** لو JavaScript مقفول، [[onload]] مش هيشتغل، فضيف [[<noscript><link rel="stylesheet" href="/full.css"></noscript>]].

**الغلطة الشائعة:** تعمل inline لـ CSS ناقص، فالصفحة تبان مبهدلة لحظة وبعدين تتعدل.

~~~text الناتج
CSS كامل 201KB ، و CSS حرج 109 byte. Lighthouse مرتين (devtools throttling):

                  FCP
ملف واحد          2.4 s ، 2.5 s
inline + print    0.7 s ، 0.7 s

لقطة قبل وبعد وصول الـ CSS الكامل: متطابقين byte بـ byte
link.media بعد التحميل: all
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صورة الهيرو عليها [[loading="lazy"]] «عشان الأداء». قيس LCP، وبعدين شيل الـ lazy وزوّد [[fetchpriority="high"]] (أو preload بـ [[imagesrcset]] لو الصورة background).`, done: R`LCP قبل وبعد من Lighthouse، وفي Network الصورة بقت أولويتها High وبتبدأ بدري في الـ waterfall، وباقي الصور اللي تحت لسه lazy.`, sol: R`~~~live 120 120 hero.html
<!-- الهيرو -->
<img src="/hero.jpg" width="1600" height="1000" alt="رفوف قهوة" fetchpriority="high">

<!-- تحت الشاشة -->
<img src="/below.jpg" width="1600" height="1000" alt="المحمصة" loading="lazy">
~~~

ولو الصورة [[background]] في CSS:

~~~html head.html
<link rel="preload" as="image" href="/hero.jpg" imagesrcset="/hero-800.jpg 800w, /hero.jpg 1600w" imagesizes="100vw" fetchpriority="high">
~~~

**ليه:** [[loading="lazy"]] معناها «استنى لحد ما تعرف مكانها». صورة الهيرو هي عنصر LCP غالبًا، فالتأخير بيتحسب عليك مباشرة.

**[[imagesrcset]]** لأن المتصفح مش بيشوف الـ background بدري، فلازم تقوله.

**ليه الأرقام قريبة في الصفحة البسيطة:** صفحة فيها صورة واحدة مفيهاش حاجة تنافسها، فالأولوية مش بتفرق. الفرق بيبان مع CSS وسكربتات كتير، زي القياس في درس [[picture]]: 7.7 ثانية ضد 7.3.

**الغلطة الشائعة:** تحط [[fetchpriority="high"]] على كل الصور. لو كله مهم، مفيش حاجة مهمة.

~~~text الناتج
                       Network Priority    below.jpg    LCP (صفحة فيها صورة بس)
loading="lazy"         Low                 مطلبش        10.7 s
fetchpriority="high"   High                مطلبش        10.7 s

في صفحة فيها CSS وست سكربتات:
lazy 7.7 s ، fetchpriority 7.3 s
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** عملت [[<link rel="preload" href="/f.woff2" as="font" type="font/woff2" crossorigin>]] بس مفيش CSS بيستخدم الخط ده. الكونسول هيقول إيه بعد التحميل؟`, done: R`Chrome 156 طلّع تحذير: «The resource http://…/f.woff2 was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate [[as]] value and it is preloaded intentionally.» يعني preload غلط بيضيّع bandwidth من حاجات تانية.`, sol: R`~~~live 120 120 preload.html
<!doctype html>
<html lang="ar">
<head>
<meta charset="utf-8">
<title>preload</title>
<link rel="preload" href="/f.woff2" as="font" type="font/woff2" crossorigin>
</head>
<body><main><h1>مفيش CSS بيستخدم الخط</h1></main></body>
</html>
~~~

**الإجابة:** تحذير في الكونسول بعد ثواني من [[load]].

**ليه:** [[preload]] بيقول للمتصفح «هحتاج ده أكيد». المتصفح نزّله بأولوية عالية، وزاحم بيه حاجات تانية، ومحدش استخدمه. فهو بيحذّرك.

**نفس التحذير بيطلع لو:** الملف اللي في CSS مختلف عن اللي في preload، أو ناسي [[crossorigin]] على خط، فالمتصفح بينزّله مرتين.

**الغلطة الشائعة:** تفتح الكونسول على طول وتقول مفيش تحذير. لازم تستنى كام ثانية بعد [[load]].

~~~text الناتج
The resource http://localhost/f.woff2 was preloaded using link preload but not
used within a few seconds from the window's load event. Please make sure it has
an appropriate $__btas$__bt value and it is preloaded intentionally.
~~~` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** افتح DevTools › Coverage (من Command Menu) وسجّل وانت بتفتح الرئيسية بتاعتك. كام في المية من الـ CSS مش مستخدم؟ وأنهي ملف أسوأ؟`, done: R`رقم لكل ملف (Unused Bytes)، وعرفت إن الرقم ده لصفحة واحدة بس (الصفحات التانية ممكن تستخدم الباقي)، وطلعت بخطة: إيه يتقسم أو يتمسح.`, sol: R`~~~text الخطوات
1. DevTools ← Ctrl+Shift+P ← اكتب Coverage ← Show Coverage
2. دوس زرار التسجيل بتاع reload
3. بص على عمود Unused Bytes لكل ملف CSS
4. دوس على الملف: الأحمر مش مستخدم والأزرق مستخدم
~~~

وبرمجيًا:

~~~js coverage.mjs
await page.coverage.startCSSCoverage();
await page.goto(url);
const entries = await page.coverage.stopCSSCoverage();
for (const entry of entries) {
  const used = entry.ranges.reduce((sum, r) => sum + r.end - r.start, 0);
  console.log(entry.url, entry.text.length, used);
}
~~~

**ازاي تقرا الرقم:** Coverage بيقيس الصفحة دي بس، في اللحظة دي. القواعد بتاعة [[:hover]] أو صفحة تانية هتطلع «مش مستخدمة» وهي مستخدمة. فالرقم بيقولك فين تبص، مش إيه تمسح.

**الخطة:** لفّ على الصفحات المهمة مع التسجيل، وبعدين قسّم CSS حسب الصفحة أو احذف اللي مش مستخدم في أي مكان.

**الغلطة الشائعة:** تمسح كل الأحمر من أول صفحة، فالموقع ينكسر في الصفحات التانية.

~~~text الناتج
ملف تجريبي فيه قاعدة واحدة مستخدمة من 100:

cov.css:  1,997 byte ، مستخدم 16 ، مش مستخدم 1,981 (99.2٪)

رقم موقعك هيختلف، واكتبه لكل ملف.
~~~` },
          ],
          desc: R`المتصفح مش بيرسم أي حاجة لحد ما كل ملفات الـ CSS اللي في الـ head تتحمّل (render-blocking). فكل ملف CSS كبير أو بطيء أو جاي من سيرفر تاني بيأخّر أول ظهور للصفحة.

الحل: CSS صغير (Tailwind بيطلّع المستخدم بس)، والـ CSS الضروري لأول شاشة (critical CSS) يبقى أول حاجة أو inline، والباقي يتأجّل. و [[preload]] و [[preconnect]] للحاجات اللي هتحتاجها بدري.`,
          example: R`<head>
  <link rel="preconnect" href="https://cdn.example.com" crossorigin>
  <link rel="preload" href="/fonts/cairo-var.woff2" as="font" type="font/woff2" crossorigin>
  <style>header{height:4rem}.hero{min-height:60svh}</style>
  <link rel="stylesheet" href="/app.css">
  <link rel="stylesheet" href="/print.css" media="print">
  <script src="/app.js" defer></script>
</head>`,
          try: R`افتح DevTools › Network واعمل reload وبص على الـ Waterfall: شوف أول رسم حصل امتى بالنسبة لملفات الـ CSS. وبعدين في Lighthouse دوّر على تحذير الـ render-blocking requests.`,
          flag: "script",
          deep: {
            why: "لو المتصفح رسم الصفحة قبل الـ CSS، هتظهر HTML خام وبعدين تتقلب فجأة (FOUC). عشان كده بيستنى. بس ده معناه إن كل ميلي ثانية في تحميل الـ CSS هي ميلي ثانية الشاشة فيها بيضا، ودا بيأثر مباشرة على FCP و LCP.",
            how: R`المتصفح بيقرا الـ HTML، ولما يلاقي [[<link rel="stylesheet">]] بيبدأ تحميله ويكمّل قراية، بس مش بيرسم لحد ما الـ CSS كله يتحمّل ويتحلل. لو ملف CSS فيه [[@import]] لملف تاني، المتصفح مش هيعرف عنه غير بعد ما الأول يوصل، فبيبقى تحميل ورا تحميل. ودا ليه [[@import url()]] لخطوط خارجية جوه ملف CSS أبطأ من [[<link>]] في الـ head، وأبطأ بكتير من next/font.

[[media]] على الـ link بيخلّي الملفات اللي مش مطابقة (print مثلًا) تتحمّل بأولوية قليلة ومن غير ما توقف الرسم.

الـ critical CSS: تطلّع القواعد اللي أول شاشة محتاجاها وتحطها inline، والباقي يتحمّل بعدين. في مشروع Tailwind الـ CSS كله غالبًا عشرات الـ KB بعد الضغط، فالمكسب صغير ومش مستاهل التعقيد. و Next.js بيقسّم الـ CSS حسب الـ route، فكل صفحة بتحمّل الـ CSS بتاعها.

[[preconnect]] بيوفّر وقت الـ DNS والـ TCP والـ TLS مع سيرفر تاني (ممكن مئات الـ ms على الموبايل). و [[preload]] بيقول «هتحتاج الملف ده أكيد، ابدأ دلوقتي» بأولوية عالية، فاستخدمه لحاجة أو اتنين بس، وإلا كل حاجة بقت أولوية ومفيش حاجة أولوية.`,
            when: "صفحات الـ landing والصفحات اللي جاية من جوجل، واللي LCP بتاعها وحش. وأي موقع بيحمّل CSS أو خطوط من CDN خارجي.",
            mistakes: R`مكتبة CSS كاملة عشان كلاسين. [[@import]] جوه [[@import]]. preload لكل الخطوط والصور فالأولويات تبوظ. و CSS كل الصفحات في ملف واحد ضخم في مشروع PHP، فالصفحة الرئيسية بتحمّل تنسيق الداشبورد.`
          },
          teach: R`## الـ head بالترتيب اللي بيخلّي أول رسمة تيجي بدري

المثال [[<head>]] فيه 6 سطور، كل واحد بيقول للمتصفح حاجة عن الأولوية: افتح اتصال بدري، حمّل الخط بدري، ده CSS جاهز، ده CSS لازم تستناه، ده CSS متستناهوش، وده JavaScript متوقفش عشانه. حطيناه في صفحة على سيرفر محلي، وخلّينا السيرفر يأخّر [[app.css]] ثانية و [[print.css]] ثانيتين عشان نشوف مين بيوقف الرسم، وقرينا من Chrome أولوية كل request (من DevTools Protocol) ووقت أول رسمة (FCP = First Contentful Paint) من [[performance]].

---

## ١. [[<link rel="preconnect" href="https://cdn.example.com" crossorigin>]]

- [[rel]] = relation، نوع العلاقة بين الصفحة واللينك.
- [[preconnect]]: «هتحتاج السيرفر ده قريب، افتح الاتصال من دلوقتي». فتح اتصال جديد = DNS (يعرف الـ IP) + TCP (يفتح الخط) + TLS (التشفير بتاع https)، وده ممكن ياخد مئات الـ ms على موبايل.
- [[crossorigin]]: الاتصالات اللي بتجيب خطوط بتتعمل في وضع CORS، والمتصفح بيفصلها عن العادية. فلو هتجيب خطوط من السيرفر ده، الـ preconnect لازم يبقى بنفس الوضع، وإلا الاتصال اللي اتفتح مش هيتستخدم.

ده مش request، فمش هتلاقيه في قايمة الـ requests تحت.

## ٢. [[<link rel="preload" href="/fonts/cairo-var.woff2" as="font" type="font/woff2" crossorigin>]]

- [[preload]]: «حمّل الملف ده دلوقتي بأولوية عالية، هتحتاجه أكيد».
- [[as="font"]]: نوعه، عشان المتصفح يدّيه الأولوية الصح ويعيد استخدامه لما الـ CSS يطلبه.
- [[type="font/woff2"]]: لو المتصفح مبيدعمش النوع ده، ميحمّلوش.
- [[crossorigin]]: الخطوط دايمًا بتتطلب بـ CORS، حتى من نفس الموقع. من غيره الملف بيتحمّل مرتين.

من غير preload، المتصفح مش هيعرف إن فيه خط غير لما يقرا [[app.css]] ويلاقي [[@font-face]]، يعني بعد ما الـ CSS يوصل.

## ٣. [[<style>header{height:4rem}.hero{min-height:60svh}</style>]]

CSS جوه الصفحة نفسها (inline): مفيش request، فمتطبّق من أول رسمة. و [[60svh]] = 60% من ارتفاع الشاشة الصغير (s = small: لما شريط المتصفح في الموبايل ظاهر). قسناه: الهيدر [[64px]]، والهيرو [[432px]] (60% من شاشة ارتفاعها 720).

## ٤. [[<link rel="stylesheet" href="/app.css">]]

CSS عادي، و **render-blocking**: المتصفح مش هيرسم أي حاجة لحد ما يوصل.

## ٥. [[<link rel="stylesheet" href="/print.css" media="print">]]

[[media="print"]]: القواعد دي للطباعة بس. المتصفح لسه بيحمّله (لو المستخدم طبع)، بس بأولوية واطية ومن غير ما يوقف الرسم.

## ٦. [[<script src="/app.js" defer></script>]]

[[defer]]: حمّل الملف وانت بتكمّل قراية الـ HTML، ونفّذه بعد ما الـ HTML يخلص، بالترتيب. من غيره، الـ script في الـ head كان هيوقف قراية الصفحة لحد ما يتحمّل ويتنفذ.

---

## القياس

الأولوية اللي Chrome اداها لكل request (DevTools بيكتبها Highest و High و Low و Lowest، والـ protocol بيكتبها VeryHigh و High و Low و VeryLow):

~~~text اتقاس في Chrome
/crit.html            VeryHigh  Document
/fonts/cairo-var.woff2 High     Font        ← بدأ عند 76ms مع app.css
/app.css              VeryHigh  Stylesheet
/app.js               Low       Script
/print.css            VeryLow   Stylesheet
~~~

والأوقات (بالـ ms من أول الصفحة):

~~~text اتقاس في Chrome
app.css خلص:     1090
FCP:             1096    ← أول رسمة بعد app.css على طول
print.css خلص:   2098    ← بعد الرسم بثانية، ومأخّرهوش
app.js اتنفذ:    1092
~~~

- الصفحة فضلت بيضا لحد ما [[app.css]] وصل، حتى مع إن الـ HTML والـ [[<style>]] جاهزين من الأول. ده معنى render-blocking: كل ms في تحميل الـ CSS ده = ms شاشة بيضا.
- [[print.css]] خلص عند 2098 والرسم حصل عند 1096، يعني [[media="print"]] شالته من الطريق.
- الخط بدأ يتحمّل عند 76ms، نفس لحظة [[app.css]]، بدل ما يستنى لحد 1090.
- [[app.js]] برضه اتنفذ عند 1092 بعد [[app.css]]: المتصفح مش بينفّذ scripts قبل ما الـ CSS اللي قبلها يوصل (ممكن تكون بتقرا styles). يعني CSS بطيء بيأخّر الـ JavaScript كمان.

## الملخص

| السطر | بيوقف الرسم؟ | الأولوية | ليه |
|---|---|---|---|
| [[preconnect]] | لأ | (مش request) | يوفّر وقت فتح الاتصال |
| [[preload]] خط | لأ | High | الخط يبدأ مع الـ CSS مش بعده |
| [[<style>]] inline | لأ (جاهز) | مفيش request | أول شاشة متنسقة من أول رسمة |
| [[app.css]] | **أيوه** | VeryHigh | خليه صغير |
| [[print.css]] بـ [[media="print"]] | لأ | VeryLow | مش للشاشة |
| [[app.js]] بـ [[defer]] | لأ | Low | يتنفذ بعد الـ HTML |

## الخلاصة

- كل [[<link rel="stylesheet">]] عادي في الـ head = الشاشة بيضا لحد ما يوصل.
- [[media]] بيشيل الـ CSS اللي مش للشاشة من الطريق، و [[defer]] بيشيل الـ JS.
- [[preload]] و [[preconnect]] لحاجة أو اتنين مهمين بس.`,
          lines: [
            R`الـ [[<head>]]: كل اللي فيه بيتقري قبل ما المتصفح يرسم أي حاجة، فترتيبه بيفرق.`,
            "افتح الاتصال بسيرفر تاني بدري (DNS و TLS) قبل ما تحتاجه.",
            R`حمّل الخط الأساسي من الأول بدل ما المتصفح يكتشفه بعد ما يقرا الـ CSS. [[crossorigin]] لازم مع الخطوط حتى لو من نفس الموقع.`,
            "CSS أول شاشة inline: مفيش request.",
            "باقي الـ CSS: بيوقف الرسم، فخليه صغير.",
            R`CSS الطباعة: [[media="print"]] بيخليه يتحمّل من غير ما يوقف الرسم.`,
            R`الـ JS بـ [[defer]]: ميوقفش القراية ولا الرسم.`,
            R`قفلة الـ head؛ بعدها الـ body، وأول رسم بيحصل لما الـ CSS اللي فوق يخلص.`
          ],
          sol: R`في الـ Waterfall: ملف [[app.css]] بيتحمّل بأولوية Highest، وخط أول رسم (FCP، الخط الأخضر أو الأزرق في الـ Timeline) بيبقى بعد ما يخلص. يعني طول ما الملف ده بيتحمّل الصفحة بيضا. بطّأ النت لـ Slow 4G وهتشوف الفرق بوضوح: الصفحة البيضا بتطول قد مدة تحميل الـ CSS. أما [[print.css]] فبيتحمّل بأولوية Lowest ومش بيأخّر الرسم، لأن الـ [[media="print"]] مش متحققة على الشاشة.

الـ [[<style>]] اللي في الـ head متطبّق من غير request، فالهيدر والهيرو بياخدوا مقاسهم من أول رسمة. والـ font بتاع الـ preload بيظهر في أول الـ waterfall جنب الـ HTML بدل ما يستنى الـ CSS يتقري.

في Lighthouse هتلاقي «Render-blocking requests» (أو «Eliminate render-blocking resources» في النسخ الأقدم) وفيها [[app.css]] والوقت اللي ممكن توفّره. ولو لقيت ملف JavaScript فيها كمان، يبقى فيه [[<script>]] في الـ head من غير [[defer]] ولا [[async]].`
        },
        {
          cmd: "layout thrashing",
          ref: [
            { t: "web.dev: Avoid large, complex layouts and layout thrashing", url: "https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing" },
            { t: "MDN: requestAnimationFrame()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame" },
            { t: "What forces layout / reflow (Paul Irish)", url: "https://gist.github.com/paulirish/5d52fb081b3570c81e3a" },
            { t: "MDN: addEventListener() passive", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" },
          ],
          title: "JavaScript بيخلي المتصفح يعيد حساب الصفحة مية مرة",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** اعمل ١٠٠٠ [[.card]] وجرّب الطريقتين اللي في المثال، وحوّط كل واحدة بـ [[performance.now()]].`, done: R`رقمين: في Chrome 156 قسناهم 274.8ms للقراية والكتابة بالتبادل و 7.6ms للقراية كلها ثم الكتابة. وجهازك أرقامه مختلفة بس الفرق بنفس الحجم تقريبًا.`, sol: R`~~~js console
const cards = [...document.querySelectorAll(".card")];

let t = performance.now();
for (const el of cards) {
  el.style.height = el.offsetWidth * 0.75 + "px";
}
console.log("بالتبادل", performance.now() - t);

// اعمل reload قبل التجربة التانية
t = performance.now();
const widths = cards.map((el) => el.offsetWidth);
cards.forEach((el, i) => (el.style.height = widths[i] * 0.75 + "px"));
console.log("قراية ثم كتابة", performance.now() - t);
~~~

**ليه الفرق ضخم:** [[offsetWidth]] لازم يرجّع رقم صحيح. لو فيه كتابة قبله، المتصفح بيحسب الـ layout كله دلوقتي. في الـ loop الأولى: كتابة ثم قراية ١٠٠٠ مرة، يعني ١٠٠٠ layout. في التانية: layout واحد.

**الحل الأحسن:** [[.card { aspect-ratio: 4 / 3; }]] من غير JavaScript.

**الغلطة الشائعة:** تقيس التانية من غير reload، فالـ layout متخزن والرقم يطلع أصغر من الحقيقة.

~~~text الناتج
1000 كارت في Chrome 156 ، 3 مرات:

بالتبادل:         285.3 ، 265 ، 247.2 ms
قراية ثم كتابة:   1 ، 0.7 ، 0.6 ms
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** هيدر بيصغر مع الـ scroll: الـ handler بيقرا [[scrollY]] و [[header.offsetHeight]] ويكتب [[style.height]] و [[style.padding]] في كل event. سجّل Performance وانت بتعمل scroll، وصلّحه: اقرا مرة، واكتب في [[requestAnimationFrame]]، وغيّر [[transform: scale]] بدل الارتفاع.`, done: R`الـ trace قبل فيه علامات بنفسجي «Forced reflow»، وبعد مفيش، والـ frames أقصر. وعارف إن فيه حل من غير JavaScript خالص بـ [[animation-timeline: scroll()]] في وحدة CSS الحديث.`, sol: R`قبل:

~~~live 600 720 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>هيدر تقيل</title>
<style>body { margin: 0; font-family: system-ui, sans-serif; } header { position: sticky; top: 0; height: 96px; padding: 24px; box-sizing: border-box; background: #0f172a; color: #fff; } main { height: 4000px; }</style></head>
<body>
<header id="h">المتجر</header>
<main><h1>المحتوى</h1></main>
<script>
  const header = document.getElementById("h");
  addEventListener("scroll", () => {
    const small = scrollY > 80;
    if (header.offsetHeight > 0) header.style.height = small ? "64px" : "96px";
    if (header.offsetHeight > 0) header.style.padding = small ? "8px" : "24px";
  });
$__lt/script>
</body>
</html>
~~~

بعد:

~~~live 600 720 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>هيدر خفيف</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  header { position: sticky; top: 0; height: 96px; padding: 24px; box-sizing: border-box; background: #0f172a; color: #fff;
           transform-origin: top; transition: transform .2s; }
  header.small { transform: scaleY(.67); }
  main { height: 4000px; }
</style>
</head>
<body>
<header id="h">المتجر</header>
<main><h1>المحتوى</h1></main>
<script>
  const header = document.getElementById("h");
  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      header.classList.toggle("small", scrollY > 80);
    });
  }, { passive: true });
$__lt/script>
</body>
</html>
~~~

**التغييرات:**

- [[requestAnimationFrame]] مع [[queued]]: مهما جت أحداث scroll في الـ frame، بيتنفّذ مرة واحدة.
- [[{ passive: true }]]: المتصفح ميستناش handler عشان يعمل scroll.
- [[classList.toggle]] بدل [[style.height]]: الحركة كلها في CSS.
- [[transform: scaleY(.67)]] بدل [[height]]: من غير layout.

**ملحوظة:** [[scale]] بيضغط الكلام كمان. لو الشكل ده مش مقبول، خلي الخلفية في [[::before]] هي اللي تتضغط.

**بدون JavaScript:** [[animation-timeline: scroll()]] في وحدة CSS الحديث.

**الغلطة الشائعة:** تحط كل الشغل في [[requestAnimationFrame]] وتسيب القراية والكتابة بالتبادل جواه. الترتيب هو المهم.

~~~text الناتج
trace وانت بتعمل scroll 30 خطوة:

          أحداث Layout     وقت Layout
قبل       348              14.2ms
بعد       0                0ms
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** دوّر على gist «What forces layout / reflow» (Paul Irish)، وطلّع ٨ حاجات بتجبر layout غير [[offsetWidth]].`, done: R`لستة ٨ فيها مثلًا [[getComputedStyle()]] و [[scrollIntoView()]] و [[innerText]] و [[focus()]] و [[scrollTop]] و [[clientHeight]] و [[getClientRects()]] و [[window.innerHeight]]، وجنب كل واحدة إمتى بتستخدمها.`, sol: R`**إجابة نموذجية من gist «What forces layout / reflow» لـ Paul Irish:**

| الحاجة | بتستخدمها إمتى |
|---|---|
| [[getComputedStyle()]] | قراية قيمة CSS محسوبة |
| [[el.scrollIntoView()]] | تنقّل لعنصر |
| [[el.innerText]] | قراية النص الظاهر |
| [[el.focus()]] | نقل الـ focus |
| [[el.scrollTop]] | مكان الـ scroll |
| [[el.clientHeight]] | ارتفاع العنصر |
| [[el.getClientRects()]] | مستطيلات عنصر inline |
| [[window.innerHeight]] | ارتفاع الشاشة |

**ليه ده مش معناه متستخدمهمش:** القراية نفسها مش مشكلة. المشكلة قراية بعد كتابة في نفس الـ frame.

**[[textContent]] أرخص من [[innerText]]:** مش بيحتاج layout.

**الغلطة الشائعة:** تعتبر [[getBoundingClientRect]] ممنوع. استخدمه، بس في أول الـ frame قبل أي كتابة.

~~~text الناتج
لستة ٨ بنود.
(إجابة من الوثائق، مش ناتج تشغيل.)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** عدّاد أرقام بيعد من 0 لـ 12,500 في ثانية ونص لما يظهر (IntersectionObserver ثم [[requestAnimationFrame]])، بـ [[font-variant-numeric: tabular-nums]] و [[min-inline-size]] بعدد الحروف، و [[Intl.NumberFormat("ar-EG")]] للأرقام. ومع reduce يطلع الرقم النهائي على طول.`, done: R`العرض ثابت وهو بيعد (الكلام اللي جنبه مبيتهزش و layout-shift صفر)، ومفيش forced reflow في كل frame (مبتقراش مقاسات جوه الـ loop)، والرقم النهائي بيتقري لقارئ الشاشة مرة واحدة مش كل رقم.`, sol: R`~~~live 380 380 counter.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عدّاد</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }
  .gap { block-size: 120vh; }
  .stat { display: flex; align-items: baseline; gap: .5rem; font-size: 2.5rem; }
  .num { display: inline-block; min-inline-size: 7ch; font-variant-numeric: tabular-nums; text-align: end; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
</head>
<body>
<main>
  <h1>أرقامنا</h1>
  <div class="gap"></div>
  <p class="stat"><span class="num" id="n" aria-hidden="true">٠</span> <span id="after">عميل</span><span class="sr-only">١٢٬٥٠٠ عميل</span></p>
</main>
<script>
  const el = document.getElementById("n");
  const target = 12500;
  const duration = 1500;
  const format = new Intl.NumberFormat("ar-EG");

  function run() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format.format(target);
      return;
    }
    const start = performance.now();
    requestAnimationFrame(function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = format.format(Math.round(target * progress));
      if (progress < 1) requestAnimationFrame(tick);
    });
  }

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    run();
  });
  observer.observe(el);
$__lt/script>
</body>
</html>
~~~

**ليه العرض ثابت:**

- [[font-variant-numeric: tabular-nums]]: كل الأرقام نفس العرض، فـ 1 مبياخدش أقل من 8.
- [[min-inline-size: 7ch]]: مكان آخر رقم محجوز من الأول، و [[text-align: end]] بيخلي النهاية ثابتة.

**ليه مفيش forced reflow:** الـ [[tick]] بيكتب [[textContent]] بس، ومفيش قراية مقاسات. و [[performance.now()]] مش بيعمل layout. و [[Intl.NumberFormat("ar-EG")]] بيدّي الأرقام العربي والفاصل.

**قارئ الشاشة:** العدّاد [[aria-hidden="true"]]، والرقم النهائي في [[sr-only]] مرة واحدة، بدل ما يقرا كل رقم.

**[[observer.disconnect()]]:** العد يحصل مرة واحدة.

**الغلطة الشائعة:** تعمل [[setInterval]] كل 16ms. مش متزامن مع الشاشة، والوقت بيبوظ مع أي تأخير. الحساب من الوقت الفعلي بيخلص في 1.5 ثانية حتى لو frames اتفوّتت.

~~~text الناتج
كل 250ms بعد ما ظهر:
٢٬١٩٨ ، ٤٬٣٩٣ ، ٦٬٦١٤ ، ٨٬٨٠٨ ، ١١٬٠٠٣ ، ١٢٬٥٠٠

right بتاع الكلمة اللي جنبه: 425.06 في كل القراءات
layout shift: صفر
reduce: ١٢٬٥٠٠ على طول
axe صفر
~~~` },
          ],
          desc: R`لما تقرا مقاس من الـ DOM ([[offsetWidth]] أو [[getBoundingClientRect()]] أو [[scrollTop]]) بعد ما غيّرت style، المتصفح لازم يعيد حساب الـ layout فورًا عشان يديك رقم صح (forced reflow). ولو عملت ده جوه loop (اكتب، اقرا، اكتب، اقرا)، بيحسب الصفحة في كل لفة.

الحل: اقرا كل اللي محتاجه الأول، وبعدين اكتب كله. وأي حاجة بتتكرر مع الـ scroll أو الحركة حطها في [[requestAnimationFrame]].`,
          example: R`const cards = [...document.querySelectorAll(".card")];
// وحش: قراية وكتابة بالتبادل
for (const el of cards) {
  el.style.height = el.offsetWidth * 0.75 + "px";
}
// كويس: اقرا الكل، وبعدين اكتب الكل
const widths = cards.map((el) => el.offsetWidth);
cards.forEach((el, i) => (el.style.height = widths[i] * 0.75 + "px"));
// أحسن: CSS يعملها من غير JavaScript: .card { aspect-ratio: 4 / 3; }
window.addEventListener("scroll", () => requestAnimationFrame(updateHeader), { passive: true });`,
          try: R`اعمل صفحة فيها 500 div وشغّل النسخة الوحشة، وسجّل في DevTools › Performance: هتلاقي بلوكات Layout كتير وتحذير Forced reflow. شغّل النسخة الكويسة وقارن.`,
          flag: "script",
          deep: {
            why: "الـ JavaScript والـ layout شغالين على نفس الـ thread. كل reflow على صفحة كبيرة ممكن ياخد ملي ثواني، ولو اتكرر مية مرة في frame واحد، الصفحة بتقف والـ scroll بيقطّع، و INP (سرعة الاستجابة للضغط) بيبوظ.",
            how: R`المتصفح كسول بذكاء: لما تغيّر style، مش بيحسب على طول. بيعلّم إن الـ layout «قديم» ويستنى آخر الـ frame يحسب كل التغييرات مرة واحدة. بس لو طلبت رقم بيعتمد على الـ layout (offsetWidth و offsetTop و clientHeight و scrollHeight و getBoundingClientRect و getComputedStyle و scrollTop)، لازم يحسب حالًا، ودا الـ forced synchronous layout. لو كتبت بعده وقريت تاني يحسب تاني، ودا الـ thrashing.

الفرق بين reflow و repaint: الـ reflow (layout) = حساب أماكن ومقاسات العناصر، وممكن يأثر على الصفحة كلها. والـ repaint = رسم البكسلات من جديد من غير ما الأماكن تتغير (لون، وخلفية، وظل). والـ composite = تركيب الطبقات بس (transform و opacity). من الأغلى للأرخص.

[[requestAnimationFrame(fn)]] بينفّذ fn قبل الرسم الجاي مباشرة، فالكتابات بتتجمع في frame واحد. ولو الحدث بيتكرر كتير (scroll أو mousemove)، استخدم flag عشان متطلبش أكتر من rAF في الـ frame. و [[ResizeObserver]] و [[IntersectionObserver]] بيدّوك المقاسات والظهور من غير ما تقرا في loop.

وفي React: القراية بتبقى في [[useLayoutEffect]] (قبل الرسم) أو ref callback، مش في كل render.`,
            when: "أي كود بيقيس عناصر: masonry، أو sticky بـ JavaScript، أو animations يدوي، أو قوايم طويلة virtualized، وأي حاجة على scroll أو resize.",
            mistakes: R`تحسب مقاسات في scroll handler من غير rAF. تحرّك بـ [[top]] و [[left]] من JavaScript بدل transform. و [[getComputedStyle]] جوه loop. وفي مشروع حقيقي كان فيه handler على الـ scroll بيعمل [[setScrolled(window.scrollY > 8)]] مع [[passive: true]]: كويس، لأنه بيقرا رقم واحد رخيص ومش بيكتب في الـ DOM مباشرة، و React مش بيعيد الـ render غير لما القيمة تتغير فعلًا.`
          },
          teach: R`## نفس الشغل، مرة بـ 500 layout ومرة بـ layout واحد

المثال بيدّي كل كارت ارتفاع = عرضه × 0.75 (نسبة 4:3)، بطريقتين: واحدة بتخلط القراية والكتابة جوه الـ loop، وواحدة بتقرا الكل الأول وبعدين تكتب الكل. شغّلنا الـ solCode حرفيًا في Chrome (500 كارت، شاشة 1280 عرض) 3 مرات، وعدّينا عدد مرات الـ layout بـ [[LayoutCount]] من Chrome DevTools Protocol.

---

## ١. هات الكروت

~~~text JavaScript
const cards = [...document.querySelectorAll(".card")];
~~~

- [[document.querySelectorAll(".card")]]: كل العناصر اللي عليها كلاس [[card]]، بس بترجع NodeList مش array.
- [[[...]]]: الـ [[...]] (spread) بيفرد العناصر جوه array جديدة، عشان نقدر نستخدم [[map]] و [[forEach]] عليها براحتنا.

## ٢. الطريقة الوحشة

~~~text JavaScript
for (const el of cards) {
  el.style.height = el.offsetWidth * 0.75 + "px";
}
~~~

- [[for (const el of cards)]]: لف على الكروت واحد واحد، و [[el]] الكارت الحالي.
- [[el.offsetWidth]]: عرض العنصر بالبكسل كرقم صحيح (بالـ border والـ padding). ده **قراية** من الـ layout.
- [[* 0.75 + "px"]]: اضرب في 0.75، وزوّد [[px]] في الآخر فيبقى نص زي [[285.75px]].
- [[el.style.height = ...]]: ده **كتابة**: غيّرت style، فالـ layout بقى قديم.

المشكلة في الترتيب: لفة 1 كتبت height، لفة 2 بتقرا [[offsetWidth]]، فالمتصفح لازم يعيد حساب الـ layout الأول عشان يدّيك رقم صح (ده الـ forced reflow). وبعدين تكتب، واللفة اللي بعدها تقرا تاني... 500 مرة.

## ٣. الطريقة الكويسة

~~~text JavaScript
const widths = cards.map((el) => el.offsetWidth);
cards.forEach((el, i) => (el.style.height = widths[i] * 0.75 + "px"));
~~~

- [[cards.map((el) => el.offsetWidth)]]: [[map]] بيعمل array جديدة من نتيجة الدالة على كل عنصر، يعني array بالعروض. كله قراية، فأول قراية بتحسب الـ layout مرة، والباقي بيقرا من نفس الحساب.
- [[cards.forEach((el, i) => ...)]]: لف على الكروت، و [[i]] رقم الكارت (index) عشان نجيب عرضه من [[widths[i]]].
- الأقواس حوالين [[(el.style.height = ...)]]: الـ arrow function بترجع نتيجة الـ assignment، والأقواس بتوضح إن ده مقصود.
- كله كتابة، والمتصفح يحسب الـ layout مرة واحدة بعدها.

## ٤. القياس (الـ solCode)

في الـ solCode فيه سطرين زيادة للقياس: [[performance.now()]] بيرجّع الوقت بالـ ms بدقة كسور، فالفرق بين قبل وبعد = مدة الكود. و [[document.body.offsetHeight]] قراية فاضية بتجبر المتصفح يخلّص أي layout مستني، عشان الوقت يتحسب كامل.

~~~text الناتج في Chrome (3 مرات)
bad 123.7   good 2.5
bad 123.7   good 2.5
bad 227.6   good 6.2
~~~

~~~text اتقاس بـ LayoutCount
الوحشة:   500 layout
الكويسة:  1 layout
~~~

والنتيجة واحدة في الاتنين: كل كارت عرضه [[381]] (30% من عرض الـ body + الـ border) وارتفاعه [[285.75px]]. الوحشة أبطأ حوالي 37 مرة، و 124ms يعني أكتر من 7 frames (الـ frame في شاشة 60Hz حوالي 16.7ms) الصفحة واقفة فيهم.

## ٥. الـ CSS بدل كل ده

~~~text CSS
.card { aspect-ratio: 4 / 3; }
~~~

الارتفاع = العرض × 3 ÷ 4 = نفس الـ 0.75، والمتصفح بيحسبه في نفس الـ layout من غير أي JavaScript.

## ٦. الـ scroll

~~~text JavaScript
window.addEventListener("scroll", () => requestAnimationFrame(updateHeader), { passive: true });
~~~

- [[addEventListener("scroll", fn)]]: شغّل fn كل ما الصفحة تعمل scroll (ممكن عشرات المرات في الثانية).
- [[requestAnimationFrame(updateHeader)]]: متنفّذش دلوقتي، نفّذ قبل الرسمة الجاية. فالقراية والكتابة اللي في [[updateHeader]] بتتعمل مرة في الـ frame مع باقي التغييرات.
- [[{ passive: true }]]: وعد إن الـ handler مش هيعمل [[preventDefault()]]. على الـ scroll مش فارق، فايدته مع [[wheel]] و [[touchmove]].

## الخلاصة

| الحركة | بتكلّف |
|---|---|
| كتابة style | ولا حاجة لحد آخر الـ frame |
| قراية مقاس بعد كتابة | layout كامل فورًا |
| اكتب، اقرا، اكتب، اقرا | layout في كل لفة (500 هنا) |
| اقرا الكل، اكتب الكل | layout واحد |
| [[aspect-ratio]] | صفر JavaScript |`,
          lines: [
            "كل الكروت كـ array.",
            R`[[for...of]] على الكروت واحد واحد، وكل لفة فيها قراية وكتابة.`,
            R`بتقرا [[offsetWidth]] بعد ما كتبت height للكارت اللي قبله، فالمتصفح يعيد الـ layout كل لفة. 500 كارت = 500 reflow.`,
            "قفلة.",
            "القراية كلها مرة واحدة: layout واحد.",
            "الكتابة كلها بعدها: المتصفح يحسب مرة واحدة في الـ frame الجاي.",
            R`مع الـ scroll: حدّث في الـ frame الجاي بس. و [[passive]] هنا مش فارق لأن الـ scroll event مبيتلغيش أصلًا، فايدته الحقيقية مع [[wheel]] و [[touchmove]].`
          ],
          sol: R`النسخة الوحشة في Performance: بلوك Scripting طويل جواه عشرات أو مئات من البلوكات البنفسجي الصغيرة [[Layout]] ورا بعض، وعلى كتير منهم مثلث أحمر وتحذير «Forced reflow is a likely performance bottleneck». النسخة الكويسة: Layout واحد بس (أو اتنين) في الآخر.

قست الفرق على 500 div: الوحشة أخدت حوالي 125ms (يعني أكتر من 7 frames متعطلة، والصفحة بتهنّج)، والكويسة حوالي 4ms. أكتر من 30 مرة أسرع بنفس النتيجة بالظبط، والفرق بيزيد مع عدد العناصر. والأحسن من الاتنين [[aspect-ratio: 4 / 3]] في الـ CSS: صفر JavaScript.

لو مشفتش فرق، غالبًا العناصر بعرض ثابت ومش بيتأثروا ببعض، أو الجهاز سريع جدًا: زوّد العدد أو فعّل CPU throttling ‏(4x slowdown) في Performance.`,
          solCode: R`<style>.card { width: 30%; display: inline-block; border: 1px solid; }</style>
<body>
<script>
  document.body.insertAdjacentHTML("beforeend", '<div class="card">x</div>'.repeat(500));
  const cards = [...document.querySelectorAll(".card")];
  let t = performance.now();
  for (const el of cards) el.style.height = el.offsetWidth * 0.75 + "px";
  console.log("bad", performance.now() - t); // ~125ms
  cards.forEach((el) => (el.style.height = ""));
  document.body.offsetHeight;
  t = performance.now();
  const widths = cards.map((el) => el.offsetWidth);
  cards.forEach((el, i) => (el.style.height = widths[i] * 0.75 + "px"));
  document.body.offsetHeight;
  console.log("good", performance.now() - t); // ~4ms
</script>`
        }
      ]
    }
]);
