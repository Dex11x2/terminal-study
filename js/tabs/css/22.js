// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "مكونات بتتعاد: cn و cva و shadcn",
      pre: [
        { to: "css/variants", why: R`الـ classes اللي cn و cva بيركّبوها` },
        { to: "react", why: R`الـ components و props و className` },
      ],
      l: 2,
      n: "cn بيدمج الكلاسات، و cva بيعمل variants، و shadcn بينسخ مكونات accessible جاهزة في مشروعك",
      projects: [
        { lvl: "صغير",
          dir: "cn-tests",
          t: R`cn من الصفر بالاختبارات`,
          pic: "cn-tests",
          what: R`كل كلاس شنطة على سير المطار: لو فيه اتنين من نفس النوع، الأخيرة بس اللي بتركب. الصفحة اللي بترسم السير جاهزة، وبتشغّل [[cn]] **بتاعتك انت** على اللي بتكتبه. اكتب:
• [[src/cn.mjs]]: ‏[[cn]] بنفسك (clsx و twMerge)، و [[cnApp]]: نفسها بس عارفة إن [[text-display]] مقاس خط، بـ [[extendTailwindMerge]].
• [[test/cn.test.mjs]]: ‏١٠ اختبارات. المدخلات مكتوبة قدامك في لوحة «الـ ١٠ حالات»، والناتج الصح عليك.
• [[README.md]]: سطرين.
من درس [[cn()]].`,
          tree: R`cn-tests/ | فولدر المشروع
  package.json | الأوامر: [[npm test]] و [[npm run dev]]، والمكتبات بنسخها. جاهز
  index.html | صفحة السير. جاهزة
  README.md | إمتى تحتاج [[extendTailwindMerge]]. انت اللي بتكتبه | أول حاجة يقراها اللي يفتح الفولدر، فالمعلومة اللي بتتنسي مكانها هنا
  .gitignore | اللي Git ميحفظوش. جاهز
  public/ | ملفات بتتنسخ زي ما هي
    favicon.svg | أيقونة التاب. جاهزة
  src/ | الكود
    cn.mjs | الدالتين. انت اللي بتعمله | مفيهوش ولا سطر عن الصفحة، فالاختبار يقدر يشغّله من غير متصفح
    cases.js | مدخلات الـ ١٠ حالات. جاهز
    page.js | بيرسم السير من اللي [[cn]] بترجّعه. جاهز
    page.css | شكل الصفحة. جاهز
  test/ | الاختبارات، برّه [[src/]] | الاختبار مش جزء من الموقع، فمبيدخلش في البناء
    cn.test.mjs | الـ ١٠ اختبارات. انت اللي بتعمله | آخره [[.test.mjs]] عشان [[node --test]] يلاقيه لوحده`,
          ready: R`الفولدر فيه كل حاجة ما عدا التلات ملفات بتوعك. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "cn-tests",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "node --test"
  },
  "dependencies": {
    "clsx": "2.1.1",
    "tailwind-merge": "3.7.3"
  },
  "devDependencies": {
    "vite": "8.4.6"
  }
}
~~~

~~~text .gitignore
node_modules/
dist/
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>سير الكلاسات: جرّب cn</title>
  <meta name="description" content="اكتب كلاسات وشوف cn بتسيب إيه وبتشيل إيه">
  <link rel="icon" href="/favicon.svg">
  <link rel="stylesheet" href="/src/page.css">
</head>
<body>
  <header class="sign">
    <p class="sign__name"><svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M0 0h48v48H0z" fill="#ffc62b"/><path d="M17 14v-4h14v4h9v24H8V14zm3 0h8v-2h-8zM14 18v16h4V18zm16 0v16h4V18z" fill="#17191b"/></svg> <span>استلام الشنط</span></p>
    <p class="sign__gate" dir="ltr">cn <b>1</b></p>
  </header>

  <main>
    <div class="wrap">
      <h1>آخر شنطة من كل نوع هي اللي بتركب</h1>
      <p class="lead">كل كلاس شنطة. الصفحة دي بتشغّل <code>cn</code> اللي انت كتبتها، وبتوريك إيه اللي عدّى وإيه اللي نزل.</p>
      <form class="desk" id="desk">
        <label for="classes">الكلاسات</label>
        <input id="classes" type="text" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off">
        <fieldset>
          <legend>مين بيفرز</legend>
          <label><input type="radio" name="fn" value="cn" checked> <code>cn</code></label>
          <label><input type="radio" name="fn" value="cnApp"> <code>cnApp</code></label>
        </fieldset>
      </form>
    </div>

    <section class="belt" aria-labelledby="belt-h">
      <h2 id="belt-h" class="hide">السير</h2>
      <ol id="bags" dir="ltr"></ol>
      <div class="rollers" aria-hidden="true"></div>
    </section>

    <div class="wrap out">
      <p class="out__line"><span>الناتج</span> <output id="result" for="classes" dir="ltr"></output></p>
      <p class="out__say" id="say"></p>
    </div>

    <section class="board" aria-labelledby="board-h">
      <div class="wrap">
        <h2 id="board-h">الـ ١٠ حالات اللي هتختبرها</h2>
        <ol id="cases"></ol>
      </div>
    </section>
  </main>
  <script type="module" src="/src/page.js"></script>
</body>
</html>
~~~

~~~js src/cases.js
// the ten cases, ready. What each one must give is your job: write it in test/cn.test.mjs
export const cases = [
  { say: "كلاسين عاديين", args: ["p-4", "font-bold"] },
  { say: "قيم فاضية", args: ["p-4", false, null, undefined, "", "m-2"] },
  { say: "object", args: ["btn", { "opacity-50": true, hidden: false }] },
  { say: "array جوه array", args: [["p-4", ["m-2", ["text-sm"]]]] },
  { say: "نفس النوع مرتين", args: ["p-4", "p-2"] },
  { say: "الكل وبعده ناحيتين", args: ["p-4", "px-2"] },
  { say: "نفس الخاصية، بس مع hover", args: ["bg-red-500", "hover:bg-blue-500"] },
  { say: "className جاي من برّه", args: ["rounded-lg bg-brand px-4", "px-1"] },
  { say: "مقاس خط من عندك ولون", args: ["text-display", "text-red-500"] },
  { say: "نفس الحالة بـ cnApp", args: ["text-display", "text-red-500"], fn: "cnApp" },
];
~~~

~~~js src/page.js
import { cn, cnApp } from "./cn.mjs";
import { cases } from "./cases.js";

// ready, leave it as it is: it draws the belt from what YOUR cn returns
const fns = { cn, cnApp };
const $ = id => document.getElementById(id);
const form = $("desk"), input = $("classes");
let args = null;                      // a case may hold an object or an array: a text box can't

const kinds = [[/^-?[mp][trblxyse]?-/, "space"], [/^(text|font|leading)-/, "text"], [/^bg-/, "paint"], [/^(rounded|border|ring|shadow)/, "edge"]];
const kindOf = c => (kinds.find(([re]) => re.test(c.split(":").pop())) || [, "other"])[1];
const words = v => v.flat(9).flatMap(x => !x ? [] : typeof x === "object" ? Object.keys(x) : String(x).split(/\s+/)).filter(Boolean);
const source = (v, fn) => fn + "(" + v.map(x => JSON.stringify(x) ?? "undefined").join(", ") + ")";

function draw() {
  const fn = form.elements.fn.value, sort = fns[fn];
  const list = args || [input.value], out = sort(...list), left = out.split(" ").filter(Boolean);
  const bags = words(list).map(name => ({ name, on: false }));
  for (const name of [...left].reverse()) { const b = bags.findLast(x => x.name === name && !x.on); if (b) b.on = true; }

  $("bags").replaceChildren(...bags.map((b, i) => {
    const li = document.createElement("li"), tag = document.createElement("code");
    li.className = "bag bag--" + kindOf(b.name) + (b.on ? "" : " bag--off");
    tag.textContent = b.name;
    li.append(tag);
    if (!b.on) {                      // who pushed it off? the later class that wins when only the two of them meet
      const by = bags.slice(i + 1).find(x => sort(b.name, x.name) === x.name);
      const why = document.createElement("small");
      why.dir = "rtl";
      why.textContent = by ? "شالتها " + by.name : "قيمتها false";
      li.append(why);
    }
    return li;
  }));
  $("result").textContent = '"' + out + '"';
  const off = bags.length - left.length;
  $("say").textContent = !bags.length ? "السير فاضي. اكتب كلاسات فوق." : off ? "نزل من السير: " + off.toLocaleString("ar-EG") + " من " + bags.length.toLocaleString("ar-EG") + "." : "كله عدّى، مفيش اتنين بيعملوا نفس الحاجة.";
}

$("cases").append(...cases.map((c, i) => {
  const li = document.createElement("li"), b = document.createElement("button"), say = document.createElement("span"), code = document.createElement("code");
  b.type = "button";
  say.textContent = c.say;
  code.dir = "ltr";
  code.textContent = source(c.args, c.fn || "cn");
  b.append(say, code);
  b.addEventListener("click", () => pick(i));
  li.append(b);
  return li;
}));
function pick(i) {
  args = cases[i].args;
  form.elements.fn.value = cases[i].fn || "cn";
  input.value = words(args).join(" ");
  document.querySelectorAll("#cases button").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  draw();
}
function free() {
  args = null;
  document.querySelectorAll("#cases button").forEach(b => b.setAttribute("aria-pressed", false));
  draw();
}
input.addEventListener("input", free);
form.addEventListener("change", e => { if (e.target.name === "fn") draw(); });
form.addEventListener("submit", e => e.preventDefault());

input.value = "p-4 text-sm bg-white rounded-lg p-2 bg-brand";
draw();
~~~

~~~css src/page.css
/* ready, leave it as it is */
:root {
  color-scheme: light dark;
  --floor: #e4e2dc; --ink: #17191b; --quiet: #55534c; --line: #bcb8ad; --field: #ffffff; --belt: #2c3033; --belt-2: #3d4347; --sun: #ffc62b; --handle: #17191b;
}
@media (prefers-color-scheme: dark) {
  :root { --floor: #202427; --ink: #f1efe9; --quiet: #b8b5ac; --line: #4a5055; --field: #131618; --belt: #0b0d0e; --belt-2: #4d565b; --handle: #9aa3a8; }
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--floor); color: var(--ink); font: 1rem/1.7 "Segoe UI", Tahoma, system-ui, sans-serif; }
code, output, #classes { font-family: ui-monospace, Consolas, monospace; }
.wrap { max-width: 72rem; margin-inline: auto; padding-inline: 1.25rem; }
.hide { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 3px solid #1f6fd0; outline-offset: 3px; }

/* the hanging sign */
.sign { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 0.75rem max(1.25rem, (100% - 69.5rem) / 2); background: #17191b; color: #fff; }
.sign p { margin: 0; font-weight: 700; }
.sign__name { display: flex; align-items: center; gap: 0.9rem; font-size: 1.35rem; }
.sign__gate { font: 700 1.5rem/1 ui-monospace, Consolas, monospace; }
.sign__gate b { display: inline-block; margin-inline-start: 0.35rem; padding: 0.35rem 0.6rem; background: var(--sun); color: #17191b; }

h1 { margin: 2.25rem 0 0.25rem; font-size: clamp(1.7rem, 1rem + 3vw, 3rem); line-height: 1.3; }
.lead { margin: 0 0 1.5rem; color: var(--quiet); font-size: 1.1rem; max-width: 75ch; }
.desk { display: grid; grid-template-columns: 1fr auto; gap: 0.4rem 1.5rem; align-items: end; }
.desk > label { grid-column: 1 / -1; font-weight: 700; }
#classes { min-width: 0; height: 3.25rem; padding: 0 1rem; border: 2px solid var(--ink); border-radius: 4px; background: var(--field); color: var(--ink); font-size: 1.1rem; }
.desk fieldset { display: flex; align-items: center; gap: 1.25rem; height: 3.25rem; margin: 0; padding: 0; border: 0; }
.desk legend { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; white-space: nowrap; }
.desk fieldset label { display: flex; align-items: center; gap: 0.45rem; font-size: 1.1rem; font-weight: 700; cursor: pointer; }
.desk [type="radio"] { width: 1.25rem; height: 1.25rem; accent-color: #1f6fd0; }

/* the belt: suitcases drawn with css, one per class */
.belt { margin-block-start: 2.5rem; }
.belt ol { display: flex; flex-wrap: wrap; align-items: end; gap: 2.25rem 1.1rem; min-height: 9.5rem; margin: 0; padding: 0 max(1.25rem, (100% - 69.5rem) / 2); list-style: none; }
.bag { position: relative; display: grid; place-items: center; min-width: 8rem; height: 6.4rem; padding: 0 1.6rem; border-radius: 12px; background: var(--c); color: #17191b; box-shadow: inset 0 -10px 0 #0000001f; }
.bag::before { content: ""; position: absolute; inset-block-start: -15px; inset-inline-start: calc(50% - 22px); width: 44px; height: 17px; border: 6px solid var(--handle); border-block-end: 0; border-radius: 8px 8px 0 0; }
.bag::after { content: ""; position: absolute; inset: 0 12px; border-inline: 7px solid #00000026; }
.bag code { position: relative; z-index: 1; padding: 0.15rem 0.5rem; background: #fff; border: 2px solid #17191b; border-radius: 4px; font-weight: 700; white-space: nowrap; }
.bag--space { --c: #45b8ac; } .bag--text { --c: #ffc62b; } .bag--paint { --c: #f0795b; } .bag--edge { --c: #7fb2e5; } .bag--other { --c: #cbb89a; }
.bag--off { background: transparent; box-shadow: none; border: 2px dashed var(--quiet); }
.bag--off::before { border-color: var(--line); }
.bag--off::after { display: none; }
.bag--off code { color: #5b5954; text-decoration: line-through 2px #b3261e; border-color: #8b887f; }
.bag small { position: absolute; inset-block-end: 0.3rem; font-size: 0.8rem; white-space: nowrap; color: var(--quiet); }
.rollers { height: 44px; margin-block-start: 8px; border-block-start: 12px solid var(--belt); background: radial-gradient(circle at 22px 16px, var(--belt-2) 0 11px, var(--belt) 12px 14px, transparent 15px) 0 0 / 44px 32px repeat-x; }

.out { padding-block: 1.5rem 2.5rem; }
.out p { margin: 0; }
.out__line { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.25rem 1rem; font-weight: 700; }
#result { font-size: clamp(1.1rem, 0.8rem + 1.6vw, 1.75rem); overflow-wrap: anywhere; }
.out__say { color: var(--quiet); }

/* the departures board */
.board { padding-block: 2.5rem 3.5rem; background: #17191b; color: #fff; }
.board h2 { margin: 0 0 1rem; font-size: 1.5rem; }
.board ol { columns: 2 24rem; column-gap: 3rem; margin: 0; padding: 0; list-style: none; counter-reset: n; }
.board li { break-inside: avoid; counter-increment: n; }
.board button { display: grid; grid-template-columns: 2.4rem 1fr; gap: 0 0.5rem; width: 100%; padding: 0.7rem 0.25rem; border: 0; border-block-end: 1px solid #44494d; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
.board button::before { content: counter(n, arabic-indic); grid-row: 1 / 3; align-self: center; color: var(--sun); font-size: 1.5rem; font-weight: 700; }
.board button:hover span { text-decoration: underline; text-underline-offset: 4px; }
.board button[aria-pressed="true"] { background: var(--sun); color: #17191b; }
.board button[aria-pressed="true"]::before { color: #17191b; }
.board span { font-weight: 700; }
.board code { justify-self: start; max-width: 100%; font-size: 0.9rem; overflow-wrap: anywhere; }

@media (max-width: 640px) {
  .desk { grid-template-columns: 1fr; }
  .belt ol { gap: 2rem 0.75rem; }
  .bag { min-width: 0; height: 5.4rem; padding-inline: 1.1rem; }
  .bag small { font-size: 0.72rem; }
}
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M0 0h48v48H0z" fill="#ffc62b"/><path d="M17 14v-4h14v4h9v24H8V14zm3 0h8v-2h-8zM14 18v16h4V18zm16 0v16h4V18z" fill="#17191b"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[cn-tests.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node 24 أو أحدث ([[node -v]]).

**٢. نزّل المكتبات، واعمل ملفاتك.** [[npm install]] بيقرا [[package.json]] وينزّل اللي مكتوب فيه جوه [[node_modules]]. مرة واحدة بس:

~~~powershell
cd cn-tests
npm install
mkdir test
ni src/cn.mjs, test/cn.test.mjs, README.md
code .
~~~

~~~bash
cd cn-tests
npm install
mkdir -p test
touch src/cn.mjs test/cn.test.mjs README.md
code .
~~~

**٣. اكتب اختبار واحد الأول، وشغّله:**

~~~powershell
npm test
~~~

هيقع، لأن [[cn]] لسه مش موجودة. اكتبها لحد ما الاختبار يعدّي، وبعدها اللي بعده. وانت بتكتب الناتج المتوقع خمّنه الأول من غير ما تشغّل حاجة.

**٤. لما الدالتين يبقوا موجودين شغّل الصفحة** بـ [[npm run dev]]، وافتح [[http://localhost:5173]]. دوس على أي حالة في اللوحة السودا وشوف مين نزل من السير ومين شاله.`,
          done: R`[[node --test]] بيعدّي الـ ١٠، وفيه README سطرين بيقولوا إمتى تحتاج [[extendTailwindMerge]]. وفي الصفحة: حالة ٩ بتنزّل شنطة [[text-display]]، وحالة ١٠ بتعدّي الاتنين.`,
          sol: R`~~~js src/cn.mjs
import { clsx } from "clsx";
import { twMerge, extendTailwindMerge } from "tailwind-merge";

// cn = clsx (join, skip false/null, read objects and arrays) + twMerge (the LAST class of the same kind wins)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// our project has a custom font size "text-display" (from @theme: --text-display).
// twMerge doesn't know it, so we tell it: "display" is one of the names under --text-*
const twMergeApp = extendTailwindMerge({
  extend: { theme: { text: ["display"] } },
});
export function cnApp(...inputs) {
  return twMergeApp(clsx(inputs));
}
~~~

~~~js test/cn.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { cn, cnApp } from "../src/cn.mjs";

test("1. joins classes", () => assert.equal(cn("p-4", "font-bold"), "p-4 font-bold"));
test("2. skips false, null, undefined, empty", () => assert.equal(cn("p-4", false, null, undefined, "", "m-2"), "p-4 m-2"));
test("3. object: only the true keys", () => assert.equal(cn("btn", { "opacity-50": true, hidden: false }), "btn opacity-50"));
test("4. arrays, even nested", () => assert.equal(cn(["p-4", ["m-2", ["text-sm"]]]), "p-4 m-2 text-sm"));
test("5. the last padding wins", () => assert.equal(cn("p-4", "p-2"), "p-2"));
test("6. px after p: keeps p, overrides x only", () => assert.equal(cn("p-4", "px-2"), "p-4 px-2"));
test("7. same property, different variant: both stay", () => assert.equal(cn("bg-red-500", "hover:bg-blue-500"), "bg-red-500 hover:bg-blue-500"));
test("8. className from outside beats the default", () => assert.equal(cn("rounded-lg bg-brand px-4", "px-1"), "rounded-lg bg-brand px-1"));
test("9. text-display + text-red-500 with plain cn: one is LOST (twMerge thinks both are colours)", () =>
  assert.equal(cn("text-display", "text-red-500"), "text-red-500"));
test("10. with extendTailwindMerge both stay (size and colour are different groups)", () =>
  assert.equal(cnApp("text-display", "text-red-500"), "text-display text-red-500"));
~~~

~~~text README.md
# cn

تحتاج $__btextendTailwindMerge$__bt لما يبقى عندك كلاس من عندك (من $__bt@theme$__bt) اسمه شبه كلاس Tailwind بيعمل حاجة تانية، زي $__bttext-display$__bt (مقاس خط) و $__bttext-red-500$__bt (لون): twMerge بيفتكرهم نفس النوع ويمسح واحد.
قولّه الاسم بتاعك تبع إيه ($__bttheme: { text: ["display"] }$__bt هنا)، وهو يدمج صح.
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>سير الكلاسات: جرّب cn</title>
  <meta name="description" content="اكتب كلاسات وشوف cn بتسيب إيه وبتشيل إيه">
<style>
:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--floor:#e4e2dc;--ink:#17191b;--quiet:#55534c;--line:#bcb8ad;--field:#fff;--belt:#2c3033;--belt-2:#3d4347;--sun:#ffc62b;--handle:#17191b}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--floor:#202427;--ink:#f1efe9;--quiet:#b8b5ac;--line:#4a5055;--field:#131618;--belt:#0b0d0e;--belt-2:#4d565b;--handle:#9aa3a8}}*,:before,:after{box-sizing:border-box}body{background:var(--floor);color:var(--ink);margin:0;font:1rem/1.7 Segoe UI,Tahoma,system-ui,sans-serif}code,output,#classes{font-family:ui-monospace,Consolas,monospace}.wrap{max-width:72rem;margin-inline:auto;padding-inline:1.25rem}.hide{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}:focus-visible{outline-offset:3px;outline:3px solid #1f6fd0}.sign{color:#fff;background:#17191b;justify-content:space-between;align-items:center;gap:1rem;padding:.75rem max(1.25rem,50% - 34.75rem);display:flex}.sign p{margin:0;font-weight:700}.sign__name{align-items:center;gap:.9rem;font-size:1.35rem;display:flex}.sign__gate{font:700 1.5rem/1 ui-monospace,Consolas,monospace}.sign__gate b{background:var(--sun);color:#17191b;margin-inline-start:.35rem;padding:.35rem .6rem;display:inline-block}h1{margin:2.25rem 0 .25rem;font-size:clamp(1.7rem,1rem + 3vw,3rem);line-height:1.3}.lead{color:var(--quiet);max-width:75ch;margin:0 0 1.5rem;font-size:1.1rem}.desk{grid-template-columns:1fr auto;align-items:end;gap:.4rem 1.5rem;display:grid}.desk>label{grid-column:1/-1;font-weight:700}#classes{border:2px solid var(--ink);background:var(--field);min-width:0;height:3.25rem;color:var(--ink);border-radius:4px;padding:0 1rem;font-size:1.1rem}.desk fieldset{border:0;align-items:center;gap:1.25rem;height:3.25rem;margin:0;padding:0;display:flex}.desk legend{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.desk fieldset label{cursor:pointer;align-items:center;gap:.45rem;font-size:1.1rem;font-weight:700;display:flex}.desk [type=radio]{accent-color:#1f6fd0;width:1.25rem;height:1.25rem}.belt{margin-block-start:2.5rem}.belt ol{flex-wrap:wrap;align-items:end;gap:2.25rem 1.1rem;min-height:9.5rem;margin:0;padding:0 max(1.25rem,50% - 34.75rem);list-style:none;display:flex}.bag{background:var(--c);color:#17191b;border-radius:12px;place-items:center;min-width:8rem;height:6.4rem;padding:0 1.6rem;display:grid;position:relative;box-shadow:inset 0 -10px #0000001f}.bag:before{content:"";border:6px solid var(--handle);border-block-end:0;border-radius:8px 8px 0 0;width:44px;height:17px;position:absolute;inset-block-start:-15px;inset-inline-start:calc(50% - 22px)}.bag:after{content:"";border-inline:7px solid #00000026;position:absolute;inset:0 12px}.bag code{z-index:1;white-space:nowrap;background:#fff;border:2px solid #17191b;border-radius:4px;padding:.15rem .5rem;font-weight:700;position:relative}.bag--space{--c:#45b8ac}.bag--text{--c:#ffc62b}.bag--paint{--c:#f0795b}.bag--edge{--c:#7fb2e5}.bag--other{--c:#cbb89a}.bag--off{box-shadow:none;border:2px dashed var(--quiet);background:0 0}.bag--off:before{border-color:var(--line)}.bag--off:after{display:none}.bag--off code{color:#5b5954;border-color:#8b887f;-webkit-text-decoration:line-through #b3261e;text-decoration:line-through #b3261e;text-decoration-thickness:2px}.bag small{white-space:nowrap;color:var(--quiet);font-size:.8rem;position:absolute;inset-block-end:.3rem}.rollers{border-block-start:12px solid var(--belt);background:radial-gradient(circle at 22px 16px, var(--belt-2) 0 11px, var(--belt) 12px 14px, transparent 15px) 0 0 / 44px 32px repeat-x;height:44px;margin-block-start:8px}.out{padding-block:1.5rem 2.5rem}.out p{margin:0}.out__line{flex-wrap:wrap;align-items:baseline;gap:.25rem 1rem;font-weight:700;display:flex}#result{overflow-wrap:anywhere;font-size:clamp(1.1rem,.8rem + 1.6vw,1.75rem)}.out__say{color:var(--quiet)}.board{color:#fff;background:#17191b;padding-block:2.5rem 3.5rem}.board h2{margin:0 0 1rem;font-size:1.5rem}.board ol{columns:2 24rem;counter-reset:n;column-gap:3rem;margin:0;padding:0;list-style:none}.board li{break-inside:avoid;counter-increment:n}.board button{border:0;width:100%;color:inherit;font:inherit;text-align:start;cursor:pointer;background:0 0;border-block-end:1px solid #44494d;grid-template-columns:2.4rem 1fr;gap:0 .5rem;padding:.7rem .25rem;display:grid}.board button:before{content:counter(n, arabic-indic);color:var(--sun);grid-row:1/3;align-self:center;font-size:1.5rem;font-weight:700}.board button:hover span{text-underline-offset:4px;text-decoration:underline}.board button[aria-pressed=true]{background:var(--sun);color:#17191b}.board button[aria-pressed=true]:before{color:#17191b}.board span{font-weight:700}.board code{overflow-wrap:anywhere;justify-self:start;max-width:100%;font-size:.9rem}@media (width<=640px){.desk{grid-template-columns:1fr}.belt ol{gap:2rem .75rem}.bag{min-width:0;height:5.4rem;padding-inline:1.1rem}.bag small{font-size:.72rem}}
</style>
</head>
<body>
  <header class="sign">
    <p class="sign__name"><svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M0 0h48v48H0z" fill="#ffc62b"/><path d="M17 14v-4h14v4h9v24H8V14zm3 0h8v-2h-8zM14 18v16h4V18zm16 0v16h4V18z" fill="#17191b"/></svg> <span>استلام الشنط</span></p>
    <p class="sign__gate" dir="ltr">cn <b>1</b></p>
  </header>

  <main>
    <div class="wrap">
      <h1>آخر شنطة من كل نوع هي اللي بتركب</h1>
      <p class="lead">كل كلاس شنطة. الصفحة دي بتشغّل <code>cn</code> اللي انت كتبتها، وبتوريك إيه اللي عدّى وإيه اللي نزل.</p>
      <form class="desk" id="desk">
        <label for="classes">الكلاسات</label>
        <input id="classes" type="text" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off">
        <fieldset>
          <legend>مين بيفرز</legend>
          <label><input type="radio" name="fn" value="cn" checked> <code>cn</code></label>
          <label><input type="radio" name="fn" value="cnApp"> <code>cnApp</code></label>
        </fieldset>
      </form>
    </div>

    <section class="belt" aria-labelledby="belt-h">
      <h2 id="belt-h" class="hide">السير</h2>
      <ol id="bags" dir="ltr"></ol>
      <div class="rollers" aria-hidden="true"></div>
    </section>

    <div class="wrap out">
      <p class="out__line"><span>الناتج</span> <output id="result" for="classes" dir="ltr"></output></p>
      <p class="out__say" id="say"></p>
    </div>

    <section class="board" aria-labelledby="board-h">
      <div class="wrap">
        <h2 id="board-h">الـ ١٠ حالات اللي هتختبرها</h2>
        <ol id="cases"></ol>
      </div>
    </section>
  </main>
<script>
{(function(){let e=document.createElement($__btlink$__bt).relList;if(e&&e.supports&&e.supports($__btmodulepreload$__bt))return;for(let e of document.querySelectorAll($__btlink[rel="modulepreload"]$__bt))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===$__btchildList$__bt)for(let e of n.addedNodes)e.tagName===$__btLINK$__bt&&e.rel===$__btmodulepreload$__bt&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===$__btuse-credentials$__bt?$__btinclude$__bt:e.crossOrigin===$__btanonymous$__bt?$__btomit$__bt:$__btsame-origin$__bt,t);fetch(e.href,n).catch(()=>{})}})();function ar(e){var t,n,r=$__bt$__bt;if(typeof e==$__btstring$__bt||typeof e==$__btnumber$__bt)r+=e;else if(typeof e==$__btobject$__bt){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=ar(e[t]))&&(r&&(r+=$__bt $__bt),r+=n)}else for(n in e)e[n]&&(r&&(r+=$__bt $__bt),r+=n)}return r}function t(){for(var e,t,n=0,r=$__bt$__bt,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=ar(e))&&(r&&(r+=$__bt $__bt),r+=t);return r}var n=(e,t)=>{let n=Array(e.length+t.length);for(let t=0;t<e.length;t++)n[t]=e[t];for(let r=0;r<t.length;r++)n[e.length+r]=t[r];return n},r=(e=new Map,t=null,n)=>({nextPart:e,validators:t,classGroupId:n}),i=$__bt-$__bt,a=[],o=$__btarbitrary..$__bt,s=e=>{let t=u(e),{conflictingClassGroups:r,conflictingClassGroupModifiers:o}=e;return{getClassGroupId:e=>{if(e.startsWith($__bt[$__bt)&&e.endsWith($__bt]$__bt))return l(e);let n=e.split(i);return c(n,+(n[0]===$__bt$__bt&&n.length>1),t)},getConflictingClassGroupIds:(e,t)=>{if(t){let t=o[e],i=r[e];return t?i?n(i,t):t:i||a}return r[e]||a}}},c=(e,t,n)=>{if(e.length-t===0)return n.classGroupId;let r=e[t],a=n.nextPart.get(r);if(a){let n=c(e,t+1,a);if(n)return n}let o=n.validators;if(o===null)return;let s=t===0?e.join(i):e.slice(t).join(i),l=o.length;for(let e=0;e<l;e++){let t=o[e];if(t.validator(s))return t.classGroupId}},l=e=>e.slice(1,-1).indexOf($__bt:$__bt)===-1?void 0:(()=>{let t=e.slice(1,-1),n=t.indexOf($__bt:$__bt),r=t.slice(0,n);return r?o+r:void 0})(),u=e=>{let{theme:t,classGroups:n}=e;return d(n,t)},d=(e,t)=>{let n=r();for(let r in e)f(e[r],n,r,t);return n},f=(e,t,n,r)=>{let i=e.length;for(let a=0;a<i;a++)p(e[a],t,n,r)},p=(e,t,n,r)=>{typeof e==$__btstring$__bt?ee(e,t,n):typeof e==$__btfunction$__bt?m(e,t,n,r):h(e,t,n,r)},ee=(e,t,n)=>{let r=e===$__bt$__bt?t:g(t,e);r.classGroupId=n},m=(e,t,n,r)=>{te(e)?f(e(r),t,n,r):(t.validators===null&&(t.validators=[]),t.validators.push({classGroupId:n,validator:e}))},h=(e,t,n,r)=>{let i=Object.entries(e),a=i.length;for(let e=0;e<a;e++){let[a,o]=i[e];f(o,g(t,a),n,r)}},g=(e,t)=>{let n=e,a=t.split(i),o=a.length;for(let e=0;e<o;e++){let t=a[e],i=n.nextPart.get(t);i||(i=r(),n.nextPart.set(t,i)),n=i}return n},te=e=>$__btisThemeGetter$__btin e&&e.isThemeGetter===!0,_=e=>{if(e<1)return{get:()=>void 0,set:()=>{}};let t=0,n=Object.create(null),r=Object.create(null),i=(i,a)=>{n[i]=a,++t>e&&(t=0,r=n,n=Object.create(null))};return{get(e){let t=n[e];if(t!==void 0)return t;if((t=r[e])!==void 0)return i(e,t),t},set(e,t){e in n?n[e]=t:i(e,t)}}},v=$__bt!$__bt,y=$__bt:$__bt,ne=[],b=(e,t,n,r,i)=>({modifiers:e,hasImportantModifier:t,baseClassName:n,maybePostfixModifierPosition:r,isExternal:i}),x=e=>{let{prefix:t,experimentalParseClassName:n}=e,r=e=>{let t=[],n=0,r=0,i=0,a,o=e.length;for(let s=0;s<o;s++){let c=e[s];if(n===0&&r===0){if(c===y){t.push(e.slice(i,s)),i=s+1;continue}if(c===$__bt/$__bt){a=s;continue}}if(c===$__bt[$__bt)n++;else if(c===$__bt]$__bt)n--;else if(c===$__bt($__bt)r++;else if(c===$__bt)$__bt)r--;else if(c===$__bt\\$__bt)s++;else if(c===$__bt"$__bt||c===$__bt'$__bt)for(;++s<o;){let t=e[s];if(t===$__bt\\$__bt)s++;else if(t===c)break}}let s=t.length===0?e:e.slice(i),c=s,l=!1;s.endsWith(v)?(c=s.slice(0,-1),l=!0):s.startsWith(v)&&(c=s.slice(1),l=!0);let u=l&&s.startsWith(v)?1:0,d=a&&a>i?a-i-u:void 0;return b(t,l,c,d)};if(t){let e=t+y,n=r;r=t=>t.startsWith(e)?n(t.slice(e.length)):b(ne,!1,t,void 0,!0)}if(n){let e=r;r=t=>n({className:t,parseClassName:e})}return r},S=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((e,n)=>{t.set(e,1e6+n)}),e=>{let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i],o=a[0]===$__bt[$__bt,s=t.has(a);o||s?(r.length>0&&(r.sort(),n.push(...r),r=[]),n.push(a)):r.push(a)}return r.length>0&&(r.sort(),n.push(...r)),n}},re=e=>{let t=Object.create(null),n=e.postfixLookupClassGroups;if(n)for(let e=0;e<n.length;e++)t[n[e]]=!0;return t},ie=/\s+/,C=(e,t)=>{let{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:i,sortModifiers:a,postfixLookupClassGroupIds:o}=t,s=[],c=e.trim().split(ie),l=$__bt$__bt;for(let e=c.length-1;e>=0;--e){let t=c[e],{isExternal:u,modifiers:d,hasImportantModifier:f,baseClassName:p,maybePostfixModifierPosition:ee}=n(t);if(u){l=t+(l.length>0?$__bt $__bt+l:l);continue}let m=!!ee,h;if(m){h=r(p.substring(0,ee));let e=h&&o[h]?r(p):void 0;e&&e!==h&&(h=e,m=!1)}else h=r(p);if(!h){if(!m||!(h=r(p))){l=t+(l.length>0?$__bt $__bt+l:l);continue}m=!1}let g=d.length===0?$__bt$__bt:d.length===1?d[0]:a(d).join($__bt:$__bt),te=f?g+v:g,_=te+h;if(s.indexOf(_)>-1)continue;s.push(_);let y=i(h,m);for(let e=0;e<y.length;++e){let t=y[e];s.push(te+t)}l=t+(l.length>0?$__bt $__bt+l:l)}return l},ae=(...e)=>{let t=0,n,r,i=$__bt$__bt;for(;t<e.length;)(n=e[t++])&&(r=w(n))&&(i&&(i+=$__bt $__bt),i+=r);return i},w=e=>{if(typeof e==$__btstring$__bt)return e;let t,n=$__bt$__bt;for(let r=0;r<e.length;r++)e[r]&&(t=w(e[r]))&&(n&&(n+=$__bt $__bt),n+=t);return n},T=(e,...t)=>{let n,r,i,a,o=o=>(n=(e=>({cache:_(e.cacheSize),parseClassName:x(e),sortModifiers:S(e),postfixLookupClassGroupIds:re(e),...s(e)}))(t.reduce((e,t)=>t(e),e())),r=n.cache.get,i=n.cache.set,a=c,c(o)),c=e=>{let t=r(e);if(t)return t;let a=C(e,n);return i(e,a),a};return a=o,(...e)=>a(ae(...e))},E=[],D=e=>{let t=t=>t[e]||E;return t.isThemeGetter=!0,t.themeKey=e,t},O=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,k=/^\((?:(\w[\w-]*):)?(.+)\)$/i,A=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,j=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,oe=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,se=/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,M=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,N=/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,P=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,F=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,I=e=>A.test(e),L=e=>!!e&&!Number.isNaN(Number(e)),R=e=>!!e&&Number.isInteger(Number(e)),ce=e=>e.endsWith($__bt%$__bt)&&L(e.slice(0,-1)),z=e=>j.test(e),le=()=>!0,B=e=>(oe.test(e)||se.test(e))&&!M.test(e),ue=e=>N.test(e)&&!M.test(e),V=()=>!1,de=e=>P.test(e),H=e=>F.test(e),et=e=>!U(e)&&!K(e),tt=e=>e.startsWith($__bt@container$__bt)&&(e[10]===$__bt/$__bt&&e[11]!==void 0||e[11]===$__bts$__bt&&e[16]!==void 0&&e.startsWith($__bt-size/$__bt,10)||e[11]===$__btn$__bt&&e[18]!==void 0&&e.startsWith($__bt-normal/$__bt,10)),nt=e=>Y(e,an,V),U=e=>O.test(e),W=e=>Y(e,on,B),rt=e=>Y(e,sn,ue),it=e=>Y(e,cn,L),at=e=>Y(e,un,le),ot=e=>Y(e,ln,V),st=e=>Y(e,Z,V),ct=e=>Y(e,rn,H),G=e=>Y(e,dn,de),K=e=>k.test(e),q=e=>X(e,on),lt=e=>X(e,sn,!0),ut=e=>X(e,ln),dt=e=>X(e,Z),en=e=>X(e,an),tn=e=>X(e,rn),J=e=>X(e,dn,!0),nn=e=>X(e,un,!0),Y=(e,t,n)=>{let r=O.exec(e);return r?r[1]?t(r[1]):n(r[2]):!1},X=(e,t,n=!1)=>{let r=k.exec(e);return r?r[1]?t(r[1]):n:!1},Z=e=>e===$__btposition$__bt||e===$__btpercentage$__bt,rn=e=>e===$__btimage$__bt||e===$__bturl$__bt,an=e=>e===$__btlength$__bt||e===$__btsize$__bt||e===$__btbg-size$__bt,on=e=>e===$__btlength$__bt,sn=e=>e!==$__btcolor$__bt,cn=e=>e===$__btnumber$__bt,ln=e=>e===$__btfamily-name$__bt,un=e=>e===$__btnumber$__bt||e===$__btweight$__bt,dn=e=>e===$__btshadow$__bt,er=()=>{let e=D($__btcolor$__bt),t=D($__btfont$__bt),n=D($__bttext$__bt),r=D($__btfont-weight$__bt),i=D($__bttracking$__bt),a=D($__btleading$__bt),o=D($__btbreakpoint$__bt),s=D($__btcontainer$__bt),c=D($__btspacing$__bt),l=D($__btradius$__bt),u=D($__btshadow$__bt),d=D($__btinset-shadow$__bt),f=D($__bttext-shadow$__bt),p=D($__btdrop-shadow$__bt),ee=D($__btblur$__bt),m=D($__btperspective$__bt),h=D($__btaspect$__bt),g=D($__btease$__bt),te=D($__btanimate$__bt),_=()=>[$__btauto$__bt,$__btavoid$__bt,$__btall$__bt,$__btavoid-page$__bt,$__btpage$__bt,$__btleft$__bt,$__btright$__bt,$__btcolumn$__bt],v=()=>[$__btcenter$__bt,$__bttop$__bt,$__btbottom$__bt,$__btleft$__bt,$__btright$__bt,$__bttop-left$__bt,$__btleft-top$__bt,$__bttop-right$__bt,$__btright-top$__bt,$__btbottom-right$__bt,$__btright-bottom$__bt,$__btbottom-left$__bt,$__btleft-bottom$__bt],y=()=>[...v(),K,U],ne=()=>[$__btauto$__bt,$__bthidden$__bt,$__btclip$__bt,$__btvisible$__bt,$__btscroll$__bt],b=()=>[$__btauto$__bt,$__btcontain$__bt,$__btnone$__bt],x=()=>[K,U,c],S=()=>[I,$__btfull$__bt,$__btauto$__bt,...x()],re=()=>[R,$__btnone$__bt,$__btsubgrid$__bt,K,U],ie=()=>[$__btauto$__bt,{span:[$__btfull$__bt,R,K,U]},R,K,U],C=()=>[R,$__btauto$__bt,K,U],ae=()=>[$__btauto$__bt,$__btmin$__bt,$__btmax$__bt,$__btfr$__bt,L,K,U],w=()=>[$__btstart$__bt,$__btend$__bt,$__btcenter$__bt,$__btbetween$__bt,$__btaround$__bt,$__btevenly$__bt,$__btstretch$__bt,$__btbaseline$__bt,$__btcenter-safe$__bt,$__btend-safe$__bt],T=()=>[$__btstart$__bt,$__btend$__bt,$__btcenter$__bt,$__btstretch$__bt,$__btcenter-safe$__bt,$__btend-safe$__bt],E=()=>[$__btauto$__bt,...x()],O=()=>[I,$__btauto$__bt,$__btfull$__bt,$__btdvw$__bt,$__btdvh$__bt,$__btlvw$__bt,$__btlvh$__bt,$__btsvw$__bt,$__btsvh$__bt,$__btmin$__bt,$__btmax$__bt,$__btfit$__bt,...x()],k=()=>[s,I,$__btscreen$__bt,$__btfull$__bt,$__btdvw$__bt,$__btlvw$__bt,$__btsvw$__bt,$__btmin$__bt,$__btmax$__bt,$__btfit$__bt,...x()],A=()=>[I,$__btscreen$__bt,$__btfull$__bt,$__btlh$__bt,$__btdvh$__bt,$__btlvh$__bt,$__btsvh$__bt,$__btmin$__bt,$__btmax$__bt,$__btfit$__bt,...x()],j=()=>[e,K,U],oe=()=>[...v(),dt,st,{position:[K,U]}],se=()=>[$__btno-repeat$__bt,{repeat:[$__bt$__bt,$__btx$__bt,$__bty$__bt,$__btspace$__bt,$__btround$__bt]}],M=()=>[$__btauto$__bt,$__btcover$__bt,$__btcontain$__bt,en,nt,{size:[K,U]}],N=()=>[ce,q,W],P=()=>[$__bt$__bt,$__btnone$__bt,$__btfull$__bt,l,K,U],F=()=>[$__bt$__bt,L,q,W],B=()=>[$__btsolid$__bt,$__btdashed$__bt,$__btdotted$__bt,$__btdouble$__bt],ue=()=>[$__btnormal$__bt,$__btmultiply$__bt,$__btscreen$__bt,$__btoverlay$__bt,$__btdarken$__bt,$__btlighten$__bt,$__btcolor-dodge$__bt,$__btcolor-burn$__bt,$__bthard-light$__bt,$__btsoft-light$__bt,$__btdifference$__bt,$__btexclusion$__bt,$__bthue$__bt,$__btsaturation$__bt,$__btcolor$__bt,$__btluminosity$__bt],V=()=>[L,ce,lt,rt],de=()=>[$__bt$__bt,$__btnone$__bt,ee,K,U],H=()=>[$__btnone$__bt,L,K,U],Y=()=>[$__btnone$__bt,L,K,U],X=()=>[L,K,U],Z=()=>[I,$__btfull$__bt,...x()];return{cacheSize:500,theme:{animate:[$__btspin$__bt,$__btping$__bt,$__btpulse$__bt,$__btbounce$__bt],aspect:[$__btvideo$__bt],blur:[z],breakpoint:[z],color:[le],container:[z],"drop-shadow":[z],ease:[$__btin$__bt,$__btout$__bt,$__btin-out$__bt],font:[et],"font-weight":[$__btthin$__bt,$__btextralight$__bt,$__btlight$__bt,$__btnormal$__bt,$__btmedium$__bt,$__btsemibold$__bt,$__btbold$__bt,$__btextrabold$__bt,$__btblack$__bt],"inset-shadow":[z],leading:[$__btnone$__bt,$__bttight$__bt,$__btsnug$__bt,$__btnormal$__bt,$__btrelaxed$__bt,$__btloose$__bt],perspective:[$__btdramatic$__bt,$__btnear$__bt,$__btnormal$__bt,$__btmidrange$__bt,$__btdistant$__bt,$__btnone$__bt],radius:[z],shadow:[z],spacing:[$__btpx$__bt,L],text:[z],"text-shadow":[z],tracking:[$__bttighter$__bt,$__bttight$__bt,$__btnormal$__bt,$__btwide$__bt,$__btwider$__bt,$__btwidest$__bt]},classGroups:{aspect:[{aspect:[$__btauto$__bt,$__btsquare$__bt,I,U,K,h]}],container:[$__btcontainer$__bt],"container-type":[{"@container":[$__bt$__bt,$__btnormal$__bt,$__btsize$__bt,K,U]}],"container-named":[tt],columns:[{columns:[L,$__btauto$__bt,U,K,s]}],"break-after":[{"break-after":_()}],"break-before":[{"break-before":_()}],"break-inside":[{"break-inside":[$__btauto$__bt,$__btavoid$__bt,$__btavoid-page$__bt,$__btavoid-column$__bt]}],"box-decoration":[{"box-decoration":[$__btslice$__bt,$__btclone$__bt]}],box:[{box:[$__btborder$__bt,$__btcontent$__bt]}],display:[$__btblock$__bt,$__btinline-block$__bt,$__btinline$__bt,$__btflex$__bt,$__btinline-flex$__bt,$__bttable$__bt,$__btinline-table$__bt,$__bttable-caption$__bt,$__bttable-cell$__bt,$__bttable-column$__bt,$__bttable-column-group$__bt,$__bttable-footer-group$__bt,$__bttable-header-group$__bt,$__bttable-row-group$__bt,$__bttable-row$__bt,$__btflow-root$__bt,$__btgrid$__bt,$__btinline-grid$__bt,$__btcontents$__bt,$__btlist-item$__bt,$__bthidden$__bt],sr:[$__btsr-only$__bt],"not-sr":[$__btnot-sr-only$__bt],float:[{float:[$__btright$__bt,$__btleft$__bt,$__btnone$__bt,$__btstart$__bt,$__btend$__bt]}],clear:[{clear:[$__btleft$__bt,$__btright$__bt,$__btboth$__bt,$__btnone$__bt,$__btstart$__bt,$__btend$__bt]}],isolation:[$__btisolate$__bt,$__btisolation-auto$__bt],contain:[{contain:[$__btnone$__bt,$__btcontent$__bt,$__btstrict$__bt,K,U]}],"contain-size":[{contain:[$__btsize$__bt,$__btinline-size$__bt]}],"contain-layout":[$__btcontain-layout$__bt],"contain-paint":[$__btcontain-paint$__bt],"contain-style":[$__btcontain-style$__bt],"object-fit":[{object:[$__btcontain$__bt,$__btcover$__bt,$__btfill$__bt,$__btnone$__bt,$__btscale-down$__bt]}],"object-position":[{object:y()}],overflow:[{overflow:ne()}],"overflow-x":[{"overflow-x":ne()}],"overflow-y":[{"overflow-y":ne()}],overscroll:[{overscroll:b()}],"overscroll-x":[{"overscroll-x":b()}],"overscroll-y":[{"overscroll-y":b()}],position:[$__btstatic$__bt,$__btfixed$__bt,$__btabsolute$__bt,$__btrelative$__bt,$__btsticky$__bt],inset:[{inset:S()}],"inset-x":[{"inset-x":S()}],"inset-y":[{"inset-y":S()}],start:[{"inset-s":S(),start:S()}],end:[{"inset-e":S(),end:S()}],"inset-bs":[{"inset-bs":S()}],"inset-be":[{"inset-be":S()}],top:[{top:S()}],right:[{right:S()}],bottom:[{bottom:S()}],left:[{left:S()}],visibility:[$__btvisible$__bt,$__btinvisible$__bt,$__btcollapse$__bt],z:[{z:[R,$__btauto$__bt,K,U]}],basis:[{basis:[I,$__btfull$__bt,$__btauto$__bt,s,...x()]}],"flex-direction":[{flex:[$__btrow$__bt,$__btrow-reverse$__bt,$__btcol$__bt,$__btcol-reverse$__bt]}],"flex-wrap":[{flex:[$__btnowrap$__bt,$__btwrap$__bt,$__btwrap-reverse$__bt]}],flex:[{flex:[L,I,$__btauto$__bt,$__btinitial$__bt,$__btnone$__bt,K,U]}],grow:[{grow:[$__bt$__bt,L,K,U]}],shrink:[{shrink:[$__bt$__bt,L,K,U]}],order:[{order:[R,$__btfirst$__bt,$__btlast$__bt,$__btnone$__bt,K,U]}],"grid-cols":[{"grid-cols":re()}],"col-start-end":[{col:ie()}],"col-start":[{"col-start":C()}],"col-end":[{"col-end":C()}],"grid-rows":[{"grid-rows":re()}],"row-start-end":[{row:ie()}],"row-start":[{"row-start":C()}],"row-end":[{"row-end":C()}],"grid-flow":[{"grid-flow":[$__btrow$__bt,$__btcol$__bt,$__btdense$__bt,$__btrow-dense$__bt,$__btcol-dense$__bt]}],"auto-cols":[{"auto-cols":ae()}],"auto-rows":[{"auto-rows":ae()}],gap:[{gap:x()}],"gap-x":[{"gap-x":x()}],"gap-y":[{"gap-y":x()}],"justify-content":[{justify:[...w(),$__btnormal$__bt]}],"justify-items":[{"justify-items":[...T(),$__btnormal$__bt]}],"justify-self":[{"justify-self":[$__btauto$__bt,...T()]}],"align-content":[{content:[$__btnormal$__bt,...w()]}],"align-items":[{items:[...T(),{baseline:[$__bt$__bt,$__btlast$__bt]}]}],"align-self":[{self:[$__btauto$__bt,...T(),{baseline:[$__bt$__bt,$__btlast$__bt]}]}],"place-content":[{"place-content":w()}],"place-items":[{"place-items":[...T(),$__btbaseline$__bt]}],"place-self":[{"place-self":[$__btauto$__bt,...T()]}],p:[{p:x()}],px:[{px:x()}],py:[{py:x()}],ps:[{ps:x()}],pe:[{pe:x()}],pbs:[{pbs:x()}],pbe:[{pbe:x()}],pt:[{pt:x()}],pr:[{pr:x()}],pb:[{pb:x()}],pl:[{pl:x()}],m:[{m:E()}],mx:[{mx:E()}],my:[{my:E()}],ms:[{ms:E()}],me:[{me:E()}],mbs:[{mbs:E()}],mbe:[{mbe:E()}],mt:[{mt:E()}],mr:[{mr:E()}],mb:[{mb:E()}],ml:[{ml:E()}],"space-x":[{"space-x":x()}],"space-x-reverse":[$__btspace-x-reverse$__bt],"space-y":[{"space-y":x()}],"space-y-reverse":[$__btspace-y-reverse$__bt],size:[{size:O()}],"inline-size":[{inline:[$__btauto$__bt,...k()]}],"min-inline-size":[{"min-inline":[$__btauto$__bt,...k()]}],"max-inline-size":[{"max-inline":[$__btnone$__bt,...k()]}],"block-size":[{block:[$__btauto$__bt,...A()]}],"min-block-size":[{"min-block":[$__btauto$__bt,...A()]}],"max-block-size":[{"max-block":[$__btnone$__bt,...A()]}],w:[{w:[s,$__btscreen$__bt,...O()]}],"min-w":[{"min-w":[s,$__btscreen$__bt,$__btnone$__bt,...O()]}],"max-w":[{"max-w":[s,$__btscreen$__bt,$__btnone$__bt,$__btprose$__bt,{screen:[o]},...O()]}],h:[{h:[$__btscreen$__bt,$__btlh$__bt,...O()]}],"min-h":[{"min-h":[$__btscreen$__bt,$__btlh$__bt,$__btnone$__bt,...O()]}],"max-h":[{"max-h":[$__btscreen$__bt,$__btlh$__bt,$__btnone$__bt,...O()]}],"font-size":[{text:[$__btbase$__bt,n,q,W]}],"font-smoothing":[$__btantialiased$__bt,$__btsubpixel-antialiased$__bt],"font-style":[$__btitalic$__bt,$__btnot-italic$__bt],"font-weight":[{font:[r,nn,at]}],"font-stretch":[{"font-stretch":[$__btultra-condensed$__bt,$__btextra-condensed$__bt,$__btcondensed$__bt,$__btsemi-condensed$__bt,$__btnormal$__bt,$__btsemi-expanded$__bt,$__btexpanded$__bt,$__btextra-expanded$__bt,$__btultra-expanded$__bt,ce,K,U]}],"font-family":[{font:[ut,ot,t]}],"font-features":[{"font-features":[K,U]}],"fvn-normal":[$__btnormal-nums$__bt],"fvn-ordinal":[$__btordinal$__bt],"fvn-slashed-zero":[$__btslashed-zero$__bt],"fvn-figure":[$__btlining-nums$__bt,$__btoldstyle-nums$__bt],"fvn-spacing":[$__btproportional-nums$__bt,$__bttabular-nums$__bt],"fvn-fraction":[$__btdiagonal-fractions$__bt,$__btstacked-fractions$__bt],tracking:[{tracking:[i,K,U]}],"line-clamp":[{"line-clamp":[L,$__btnone$__bt,K,U]}],leading:[{leading:[$__btnone$__bt,a,...x()]}],"list-image":[{"list-image":[$__btnone$__bt,K,U]}],"list-style-position":[{list:[$__btinside$__bt,$__btoutside$__bt]}],"list-style-type":[{list:[$__btdisc$__bt,$__btdecimal$__bt,$__btnone$__bt,K,U]}],"text-alignment":[{text:[$__btleft$__bt,$__btcenter$__bt,$__btright$__bt,$__btjustify$__bt,$__btstart$__bt,$__btend$__bt]}],"placeholder-color":[{placeholder:j()}],"text-color":[{text:j()}],"text-decoration":[$__btunderline$__bt,$__btoverline$__bt,$__btline-through$__bt,$__btno-underline$__bt],"text-decoration-style":[{decoration:[...B(),$__btwavy$__bt]}],"text-decoration-thickness":[{decoration:[L,$__btfrom-font$__bt,$__btauto$__bt,q,dt,W]}],"text-decoration-color":[{decoration:j()}],"underline-offset":[{"underline-offset":[L,$__btauto$__bt,K,U]}],"text-transform":[$__btuppercase$__bt,$__btlowercase$__bt,$__btcapitalize$__bt,$__btnormal-case$__bt],"text-overflow":[$__bttext-ellipsis$__bt,$__bttext-clip$__bt],truncate:[$__bttruncate$__bt],"text-wrap":[{text:[$__btwrap$__bt,$__btnowrap$__bt,$__btbalance$__bt,$__btpretty$__bt]}],indent:[{indent:x()}],"tab-size":[{tab:[R,K,U]}],"vertical-align":[{align:[$__btbaseline$__bt,$__bttop$__bt,$__btmiddle$__bt,$__btbottom$__bt,$__bttext-top$__bt,$__bttext-bottom$__bt,$__btsub$__bt,$__btsuper$__bt,K,U]}],whitespace:[{whitespace:[$__btnormal$__bt,$__btnowrap$__bt,$__btpre$__bt,$__btpre-line$__bt,$__btpre-wrap$__bt,$__btbreak-spaces$__bt]}],break:[{break:[$__btnormal$__bt,$__btwords$__bt,$__btall$__bt,$__btkeep$__bt]}],wrap:[{wrap:[$__btbreak-word$__bt,$__btanywhere$__bt,$__btnormal$__bt]}],hyphens:[{hyphens:[$__btnone$__bt,$__btmanual$__bt,$__btauto$__bt]}],content:[{content:[$__btnone$__bt,K,U]}],"bg-attachment":[{bg:[$__btfixed$__bt,$__btlocal$__bt,$__btscroll$__bt]}],"bg-clip":[{"bg-clip":[$__btborder$__bt,$__btpadding$__bt,$__btcontent$__bt,$__bttext$__bt]}],"bg-origin":[{"bg-origin":[$__btborder$__bt,$__btpadding$__bt,$__btcontent$__bt]}],"bg-position":[{bg:oe()}],"bg-repeat":[{bg:se()}],"bg-size":[{bg:M()}],"bg-image":[{bg:[$__btnone$__bt,{linear:[{to:[$__btt$__bt,$__bttr$__bt,$__btr$__bt,$__btbr$__bt,$__btb$__bt,$__btbl$__bt,$__btl$__bt,$__bttl$__bt]},R,K,U],radial:[$__bt$__bt,K,U],conic:[$__bt$__bt,R,K,U]},tn,ct]}],"bg-color":[{bg:j()}],"gradient-from-pos":[{from:N()}],"gradient-via-pos":[{via:N()}],"gradient-to-pos":[{to:N()}],"gradient-from":[{from:j()}],"gradient-via":[{via:j()}],"gradient-to":[{to:j()}],rounded:[{rounded:P()}],"rounded-s":[{"rounded-s":P()}],"rounded-e":[{"rounded-e":P()}],"rounded-t":[{"rounded-t":P()}],"rounded-r":[{"rounded-r":P()}],"rounded-b":[{"rounded-b":P()}],"rounded-l":[{"rounded-l":P()}],"rounded-ss":[{"rounded-ss":P()}],"rounded-se":[{"rounded-se":P()}],"rounded-ee":[{"rounded-ee":P()}],"rounded-es":[{"rounded-es":P()}],"rounded-tl":[{"rounded-tl":P()}],"rounded-tr":[{"rounded-tr":P()}],"rounded-br":[{"rounded-br":P()}],"rounded-bl":[{"rounded-bl":P()}],"border-w":[{border:F()}],"border-w-x":[{"border-x":F()}],"border-w-y":[{"border-y":F()}],"border-w-s":[{"border-s":F()}],"border-w-e":[{"border-e":F()}],"border-w-bs":[{"border-bs":F()}],"border-w-be":[{"border-be":F()}],"border-w-t":[{"border-t":F()}],"border-w-r":[{"border-r":F()}],"border-w-b":[{"border-b":F()}],"border-w-l":[{"border-l":F()}],"divide-x":[{"divide-x":F()}],"divide-x-reverse":[$__btdivide-x-reverse$__bt],"divide-y":[{"divide-y":F()}],"divide-y-reverse":[$__btdivide-y-reverse$__bt],"border-style":[{border:[...B(),$__bthidden$__bt,$__btnone$__bt]}],"divide-style":[{divide:[...B(),$__bthidden$__bt,$__btnone$__bt]}],"border-color":[{border:j()}],"border-color-x":[{"border-x":j()}],"border-color-y":[{"border-y":j()}],"border-color-s":[{"border-s":j()}],"border-color-e":[{"border-e":j()}],"border-color-bs":[{"border-bs":j()}],"border-color-be":[{"border-be":j()}],"border-color-t":[{"border-t":j()}],"border-color-r":[{"border-r":j()}],"border-color-b":[{"border-b":j()}],"border-color-l":[{"border-l":j()}],"divide-color":[{divide:j()}],"outline-style":[{outline:[...B(),$__btnone$__bt,$__bthidden$__bt]}],"outline-offset":[{"outline-offset":[L,K,U]}],"outline-w":[{outline:[$__bt$__bt,L,q,W]}],"outline-color":[{outline:j()}],shadow:[{shadow:[$__bt$__bt,$__btinner$__bt,$__btnone$__bt,u,J,G]}],"shadow-color":[{shadow:j()}],"inset-shadow":[{"inset-shadow":[$__btnone$__bt,d,J,G]}],"inset-shadow-color":[{"inset-shadow":j()}],"ring-w":[{ring:F()}],"ring-w-inset":[$__btring-inset$__bt],"ring-color":[{ring:j()}],"ring-offset-w":[{"ring-offset":[L,W]}],"ring-offset-color":[{"ring-offset":j()}],"inset-ring-w":[{"inset-ring":F()}],"inset-ring-color":[{"inset-ring":j()}],"text-shadow":[{"text-shadow":[$__btnone$__bt,f,J,G]}],"text-shadow-color":[{"text-shadow":j()}],opacity:[{opacity:[L,K,U]}],"mix-blend":[{"mix-blend":[...ue(),$__btplus-darker$__bt,$__btplus-lighter$__bt]}],"bg-blend":[{"bg-blend":ue()}],"mask-clip":[{"mask-clip":[$__btborder$__bt,$__btpadding$__bt,$__btcontent$__bt,$__btfill$__bt,$__btstroke$__bt,$__btview$__bt]},$__btmask-no-clip$__bt],"mask-composite":[{mask:[$__btadd$__bt,$__btsubtract$__bt,$__btintersect$__bt,$__btexclude$__bt]}],"mask-image-linear-pos":[{"mask-linear":[L,K,U]}],"mask-image-linear-from-pos":[{"mask-linear-from":V()}],"mask-image-linear-to-pos":[{"mask-linear-to":V()}],"mask-image-linear-from-color":[{"mask-linear-from":j()}],"mask-image-linear-to-color":[{"mask-linear-to":j()}],"mask-image-t-from-pos":[{"mask-t-from":V()}],"mask-image-t-to-pos":[{"mask-t-to":V()}],"mask-image-t-from-color":[{"mask-t-from":j()}],"mask-image-t-to-color":[{"mask-t-to":j()}],"mask-image-r-from-pos":[{"mask-r-from":V()}],"mask-image-r-to-pos":[{"mask-r-to":V()}],"mask-image-r-from-color":[{"mask-r-from":j()}],"mask-image-r-to-color":[{"mask-r-to":j()}],"mask-image-b-from-pos":[{"mask-b-from":V()}],"mask-image-b-to-pos":[{"mask-b-to":V()}],"mask-image-b-from-color":[{"mask-b-from":j()}],"mask-image-b-to-color":[{"mask-b-to":j()}],"mask-image-l-from-pos":[{"mask-l-from":V()}],"mask-image-l-to-pos":[{"mask-l-to":V()}],"mask-image-l-from-color":[{"mask-l-from":j()}],"mask-image-l-to-color":[{"mask-l-to":j()}],"mask-image-x-from-pos":[{"mask-x-from":V()}],"mask-image-x-to-pos":[{"mask-x-to":V()}],"mask-image-x-from-color":[{"mask-x-from":j()}],"mask-image-x-to-color":[{"mask-x-to":j()}],"mask-image-y-from-pos":[{"mask-y-from":V()}],"mask-image-y-to-pos":[{"mask-y-to":V()}],"mask-image-y-from-color":[{"mask-y-from":j()}],"mask-image-y-to-color":[{"mask-y-to":j()}],"mask-image-radial":[{"mask-radial":[K,U]}],"mask-image-radial-from-pos":[{"mask-radial-from":V()}],"mask-image-radial-to-pos":[{"mask-radial-to":V()}],"mask-image-radial-from-color":[{"mask-radial-from":j()}],"mask-image-radial-to-color":[{"mask-radial-to":j()}],"mask-image-radial-shape":[{mask:[$__btcircle$__bt,$__btellipse$__bt]}],"mask-image-radial-size":[{"mask-radial":[{closest:[$__btside$__bt,$__btcorner$__bt],farthest:[$__btside$__bt,$__btcorner$__bt]}]}],"mask-image-radial-pos":[{"mask-radial-at":y()}],"mask-image-conic-pos":[{"mask-conic":[L,K,U]}],"mask-image-conic-from-pos":[{"mask-conic-from":V()}],"mask-image-conic-to-pos":[{"mask-conic-to":V()}],"mask-image-conic-from-color":[{"mask-conic-from":j()}],"mask-image-conic-to-color":[{"mask-conic-to":j()}],"mask-mode":[{mask:[$__btalpha$__bt,$__btluminance$__bt,$__btmatch$__bt]}],"mask-origin":[{"mask-origin":[$__btborder$__bt,$__btpadding$__bt,$__btcontent$__bt,$__btfill$__bt,$__btstroke$__bt,$__btview$__bt]}],"mask-position":[{mask:oe()}],"mask-repeat":[{mask:se()}],"mask-size":[{mask:M()}],"mask-type":[{"mask-type":[$__btalpha$__bt,$__btluminance$__bt]}],"mask-image":[{mask:[$__btnone$__bt,K,U]}],filter:[{filter:[$__bt$__bt,$__btnone$__bt,K,U]}],blur:[{blur:de()}],brightness:[{brightness:[L,K,U]}],contrast:[{contrast:[L,K,U]}],"drop-shadow":[{"drop-shadow":[$__bt$__bt,$__btnone$__bt,p,J,G]}],"drop-shadow-color":[{"drop-shadow":j()}],grayscale:[{grayscale:[$__bt$__bt,L,K,U]}],"hue-rotate":[{"hue-rotate":[L,K,U]}],invert:[{invert:[$__bt$__bt,L,K,U]}],saturate:[{saturate:[L,K,U]}],sepia:[{sepia:[$__bt$__bt,L,K,U]}],"backdrop-filter":[{"backdrop-filter":[$__bt$__bt,$__btnone$__bt,K,U]}],"backdrop-blur":[{"backdrop-blur":de()}],"backdrop-brightness":[{"backdrop-brightness":[L,K,U]}],"backdrop-contrast":[{"backdrop-contrast":[L,K,U]}],"backdrop-grayscale":[{"backdrop-grayscale":[$__bt$__bt,L,K,U]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[L,K,U]}],"backdrop-invert":[{"backdrop-invert":[$__bt$__bt,L,K,U]}],"backdrop-opacity":[{"backdrop-opacity":[L,K,U]}],"backdrop-saturate":[{"backdrop-saturate":[L,K,U]}],"backdrop-sepia":[{"backdrop-sepia":[$__bt$__bt,L,K,U]}],"border-collapse":[{border:[$__btcollapse$__bt,$__btseparate$__bt]}],"border-spacing":[{"border-spacing":x()}],"border-spacing-x":[{"border-spacing-x":x()}],"border-spacing-y":[{"border-spacing-y":x()}],"table-layout":[{table:[$__btauto$__bt,$__btfixed$__bt]}],caption:[{caption:[$__bttop$__bt,$__btbottom$__bt]}],transition:[{transition:[$__bt$__bt,$__btall$__bt,$__btcolors$__bt,$__btopacity$__bt,$__btshadow$__bt,$__bttransform$__bt,$__btnone$__bt,K,U]}],"transition-behavior":[{transition:[$__btnormal$__bt,$__btdiscrete$__bt]}],duration:[{duration:[L,$__btinitial$__bt,K,U]}],ease:[{ease:[$__btlinear$__bt,$__btinitial$__bt,g,K,U]}],delay:[{delay:[L,K,U]}],animate:[{animate:[$__btnone$__bt,te,K,U]}],backface:[{backface:[$__bthidden$__bt,$__btvisible$__bt]}],perspective:[{perspective:[m,K,U]}],"perspective-origin":[{"perspective-origin":y()}],rotate:[{rotate:H()}],"rotate-x":[{"rotate-x":H()}],"rotate-y":[{"rotate-y":H()}],"rotate-z":[{"rotate-z":H()}],scale:[{scale:Y()}],"scale-x":[{"scale-x":Y()}],"scale-y":[{"scale-y":Y()}],"scale-z":[{"scale-z":Y()}],"scale-3d":[$__btscale-3d$__bt],skew:[{skew:X()}],"skew-x":[{"skew-x":X()}],"skew-y":[{"skew-y":X()}],transform:[{transform:[K,U,$__bt$__bt,$__btnone$__bt,$__btgpu$__bt,$__btcpu$__bt]}],"transform-origin":[{origin:y()}],"transform-style":[{transform:[$__bt3d$__bt,$__btflat$__bt]}],"transform-box":[{transform:[$__btcontent$__bt,$__btborder$__bt,$__btfill$__bt,$__btstroke$__bt,$__btview$__bt]}],translate:[{translate:Z()}],"translate-x":[{"translate-x":Z()}],"translate-y":[{"translate-y":Z()}],"translate-z":[{"translate-z":Z()}],"translate-none":[$__bttranslate-none$__bt],"translate-3d":[$__bttranslate-3d$__bt],zoom:[{zoom:[R,K,U]}],accent:[{accent:j()}],appearance:[{appearance:[$__btnone$__bt,$__btauto$__bt]}],"caret-color":[{caret:j()}],"color-scheme":[{scheme:[$__btnormal$__bt,$__btdark$__bt,$__btlight$__bt,$__btlight-dark$__bt,$__btonly-dark$__bt,$__btonly-light$__bt]}],cursor:[{cursor:[$__btauto$__bt,$__btdefault$__bt,$__btpointer$__bt,$__btwait$__bt,$__bttext$__bt,$__btmove$__bt,$__bthelp$__bt,$__btnot-allowed$__bt,$__btnone$__bt,$__btcontext-menu$__bt,$__btprogress$__bt,$__btcell$__bt,$__btcrosshair$__bt,$__btvertical-text$__bt,$__btalias$__bt,$__btcopy$__bt,$__btno-drop$__bt,$__btgrab$__bt,$__btgrabbing$__bt,$__btall-scroll$__bt,$__btcol-resize$__bt,$__btrow-resize$__bt,$__btn-resize$__bt,$__bte-resize$__bt,$__bts-resize$__bt,$__btw-resize$__bt,$__btne-resize$__bt,$__btnw-resize$__bt,$__btse-resize$__bt,$__btsw-resize$__bt,$__btew-resize$__bt,$__btns-resize$__bt,$__btnesw-resize$__bt,$__btnwse-resize$__bt,$__btzoom-in$__bt,$__btzoom-out$__bt,K,U]}],"field-sizing":[{"field-sizing":[$__btfixed$__bt,$__btcontent$__bt]}],"pointer-events":[{"pointer-events":[$__btauto$__bt,$__btnone$__bt]}],resize:[{resize:[$__btnone$__bt,$__bt$__bt,$__bty$__bt,$__btx$__bt]}],"scroll-behavior":[{scroll:[$__btauto$__bt,$__btsmooth$__bt]}],"scrollbar-thumb-color":[{"scrollbar-thumb":j()}],"scrollbar-track-color":[{"scrollbar-track":j()}],"scrollbar-gutter":[{"scrollbar-gutter":[$__btauto$__bt,$__btstable$__bt,$__btboth$__bt]}],"scrollbar-w":[{scrollbar:[$__btauto$__bt,$__btthin$__bt,$__btnone$__bt]}],"scroll-m":[{"scroll-m":x()}],"scroll-mx":[{"scroll-mx":x()}],"scroll-my":[{"scroll-my":x()}],"scroll-ms":[{"scroll-ms":x()}],"scroll-me":[{"scroll-me":x()}],"scroll-mbs":[{"scroll-mbs":x()}],"scroll-mbe":[{"scroll-mbe":x()}],"scroll-mt":[{"scroll-mt":x()}],"scroll-mr":[{"scroll-mr":x()}],"scroll-mb":[{"scroll-mb":x()}],"scroll-ml":[{"scroll-ml":x()}],"scroll-p":[{"scroll-p":x()}],"scroll-px":[{"scroll-px":x()}],"scroll-py":[{"scroll-py":x()}],"scroll-ps":[{"scroll-ps":x()}],"scroll-pe":[{"scroll-pe":x()}],"scroll-pbs":[{"scroll-pbs":x()}],"scroll-pbe":[{"scroll-pbe":x()}],"scroll-pt":[{"scroll-pt":x()}],"scroll-pr":[{"scroll-pr":x()}],"scroll-pb":[{"scroll-pb":x()}],"scroll-pl":[{"scroll-pl":x()}],"snap-align":[{snap:[$__btstart$__bt,$__btend$__bt,$__btcenter$__bt,$__btalign-none$__bt]}],"snap-stop":[{snap:[$__btnormal$__bt,$__btalways$__bt]}],"snap-type":[{snap:[$__btnone$__bt,$__btx$__bt,$__bty$__bt,$__btboth$__bt]}],"snap-strictness":[{snap:[$__btmandatory$__bt,$__btproximity$__bt]}],touch:[{touch:[$__btauto$__bt,$__btnone$__bt,$__btmanipulation$__bt]}],"touch-x":[{"touch-pan":[$__btx$__bt,$__btleft$__bt,$__btright$__bt]}],"touch-y":[{"touch-pan":[$__bty$__bt,$__btup$__bt,$__btdown$__bt]}],"touch-pz":[$__bttouch-pinch-zoom$__bt],select:[{select:[$__btnone$__bt,$__bttext$__bt,$__btall$__bt,$__btauto$__bt]}],"will-change":[{"will-change":[$__btauto$__bt,$__btscroll$__bt,$__btcontents$__bt,$__bttransform$__bt,K,U]}],fill:[{fill:[$__btnone$__bt,...j()]}],"stroke-w":[{stroke:[L,q,W,it]}],stroke:[{stroke:[$__btnone$__bt,...j()]}],"forced-color-adjust":[{"forced-color-adjust":[$__btauto$__bt,$__btnone$__bt]}]},conflictingClassGroups:{"container-named":[$__btcontainer-type$__bt],overflow:[$__btoverflow-x$__bt,$__btoverflow-y$__bt],overscroll:[$__btoverscroll-x$__bt,$__btoverscroll-y$__bt],inset:[$__btinset-x$__bt,$__btinset-y$__bt,$__btinset-bs$__bt,$__btinset-be$__bt,$__btstart$__bt,$__btend$__bt,$__bttop$__bt,$__btright$__bt,$__btbottom$__bt,$__btleft$__bt],"inset-x":[$__btstart$__bt,$__btend$__bt,$__btright$__bt,$__btleft$__bt],"inset-y":[$__btinset-bs$__bt,$__btinset-be$__bt,$__bttop$__bt,$__btbottom$__bt],flex:[$__btbasis$__bt,$__btgrow$__bt,$__btshrink$__bt],gap:[$__btgap-x$__bt,$__btgap-y$__bt],"place-content":[$__btalign-content$__bt,$__btjustify-content$__bt],"place-items":[$__btalign-items$__bt,$__btjustify-items$__bt],"place-self":[$__btalign-self$__bt,$__btjustify-self$__bt],p:[$__btpx$__bt,$__btpy$__bt,$__btps$__bt,$__btpe$__bt,$__btpbs$__bt,$__btpbe$__bt,$__btpt$__bt,$__btpr$__bt,$__btpb$__bt,$__btpl$__bt],px:[$__btps$__bt,$__btpe$__bt,$__btpr$__bt,$__btpl$__bt],py:[$__btpbs$__bt,$__btpbe$__bt,$__btpt$__bt,$__btpb$__bt],m:[$__btmx$__bt,$__btmy$__bt,$__btms$__bt,$__btme$__bt,$__btmbs$__bt,$__btmbe$__bt,$__btmt$__bt,$__btmr$__bt,$__btmb$__bt,$__btml$__bt],mx:[$__btms$__bt,$__btme$__bt,$__btmr$__bt,$__btml$__bt],my:[$__btmbs$__bt,$__btmbe$__bt,$__btmt$__bt,$__btmb$__bt],size:[$__btw$__bt,$__bth$__bt],"font-size":[$__btleading$__bt],"fvn-normal":[$__btfvn-ordinal$__bt,$__btfvn-slashed-zero$__bt,$__btfvn-figure$__bt,$__btfvn-spacing$__bt,$__btfvn-fraction$__bt],"fvn-ordinal":[$__btfvn-normal$__bt],"fvn-slashed-zero":[$__btfvn-normal$__bt],"fvn-figure":[$__btfvn-normal$__bt],"fvn-spacing":[$__btfvn-normal$__bt],"fvn-fraction":[$__btfvn-normal$__bt],"line-clamp":[$__btdisplay$__bt,$__btoverflow$__bt],truncate:[$__bttext-overflow$__bt,$__btoverflow$__bt,$__btoverflow-x$__bt,$__btoverflow-y$__bt,$__btwhitespace$__bt],sr:$__btnot-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace$__bt.split($__bt.$__bt),"not-sr":[$__btsr$__bt],rounded:[$__btrounded-s$__bt,$__btrounded-e$__bt,$__btrounded-t$__bt,$__btrounded-r$__bt,$__btrounded-b$__bt,$__btrounded-l$__bt,$__btrounded-ss$__bt,$__btrounded-se$__bt,$__btrounded-ee$__bt,$__btrounded-es$__bt,$__btrounded-tl$__bt,$__btrounded-tr$__bt,$__btrounded-br$__bt,$__btrounded-bl$__bt],"rounded-s":[$__btrounded-ss$__bt,$__btrounded-es$__bt],"rounded-e":[$__btrounded-se$__bt,$__btrounded-ee$__bt],"rounded-t":[$__btrounded-tl$__bt,$__btrounded-tr$__bt],"rounded-r":[$__btrounded-tr$__bt,$__btrounded-br$__bt],"rounded-b":[$__btrounded-br$__bt,$__btrounded-bl$__bt],"rounded-l":[$__btrounded-tl$__bt,$__btrounded-bl$__bt],"border-spacing":[$__btborder-spacing-x$__bt,$__btborder-spacing-y$__bt],"border-w":[$__btborder-w-x$__bt,$__btborder-w-y$__bt,$__btborder-w-s$__bt,$__btborder-w-e$__bt,$__btborder-w-bs$__bt,$__btborder-w-be$__bt,$__btborder-w-t$__bt,$__btborder-w-r$__bt,$__btborder-w-b$__bt,$__btborder-w-l$__bt],"border-w-x":[$__btborder-w-s$__bt,$__btborder-w-e$__bt,$__btborder-w-r$__bt,$__btborder-w-l$__bt],"border-w-y":[$__btborder-w-bs$__bt,$__btborder-w-be$__bt,$__btborder-w-t$__bt,$__btborder-w-b$__bt],"border-color":[$__btborder-color-x$__bt,$__btborder-color-y$__bt,$__btborder-color-s$__bt,$__btborder-color-e$__bt,$__btborder-color-bs$__bt,$__btborder-color-be$__bt,$__btborder-color-t$__bt,$__btborder-color-r$__bt,$__btborder-color-b$__bt,$__btborder-color-l$__bt],"border-color-x":[$__btborder-color-s$__bt,$__btborder-color-e$__bt,$__btborder-color-r$__bt,$__btborder-color-l$__bt],"border-color-y":[$__btborder-color-bs$__bt,$__btborder-color-be$__bt,$__btborder-color-t$__bt,$__btborder-color-b$__bt],"mask-image-x-from-pos":[$__btmask-image-r-from-pos$__bt,$__btmask-image-l-from-pos$__bt],"mask-image-x-to-pos":[$__btmask-image-r-to-pos$__bt,$__btmask-image-l-to-pos$__bt],"mask-image-x-from-color":[$__btmask-image-r-from-color$__bt,$__btmask-image-l-from-color$__bt],"mask-image-x-to-color":[$__btmask-image-r-to-color$__bt,$__btmask-image-l-to-color$__bt],"mask-image-y-from-pos":[$__btmask-image-t-from-pos$__bt,$__btmask-image-b-from-pos$__bt],"mask-image-y-to-pos":[$__btmask-image-t-to-pos$__bt,$__btmask-image-b-to-pos$__bt],"mask-image-y-from-color":[$__btmask-image-t-from-color$__bt,$__btmask-image-b-from-color$__bt],"mask-image-y-to-color":[$__btmask-image-t-to-color$__bt,$__btmask-image-b-to-color$__bt],translate:[$__bttranslate-x$__bt,$__bttranslate-y$__bt,$__bttranslate-none$__bt],"translate-none":[$__bttranslate$__bt,$__bttranslate-x$__bt,$__bttranslate-y$__bt,$__bttranslate-z$__bt,$__bttranslate-3d$__bt],"translate-x":[$__bttranslate-none$__bt],"translate-y":[$__bttranslate-none$__bt],"translate-z":[$__bttranslate-none$__bt],"translate-3d":[$__bttranslate-none$__bt],"scroll-m":[$__btscroll-mx$__bt,$__btscroll-my$__bt,$__btscroll-ms$__bt,$__btscroll-me$__bt,$__btscroll-mbs$__bt,$__btscroll-mbe$__bt,$__btscroll-mt$__bt,$__btscroll-mr$__bt,$__btscroll-mb$__bt,$__btscroll-ml$__bt],"scroll-mx":[$__btscroll-ms$__bt,$__btscroll-me$__bt,$__btscroll-mr$__bt,$__btscroll-ml$__bt],"scroll-my":[$__btscroll-mbs$__bt,$__btscroll-mbe$__bt,$__btscroll-mt$__bt,$__btscroll-mb$__bt],"scroll-p":[$__btscroll-px$__bt,$__btscroll-py$__bt,$__btscroll-ps$__bt,$__btscroll-pe$__bt,$__btscroll-pbs$__bt,$__btscroll-pbe$__bt,$__btscroll-pt$__bt,$__btscroll-pr$__bt,$__btscroll-pb$__bt,$__btscroll-pl$__bt],"scroll-px":[$__btscroll-ps$__bt,$__btscroll-pe$__bt,$__btscroll-pr$__bt,$__btscroll-pl$__bt],"scroll-py":[$__btscroll-pbs$__bt,$__btscroll-pbe$__bt,$__btscroll-pt$__bt,$__btscroll-pb$__bt],contain:[$__btcontain-size$__bt,$__btcontain-layout$__bt,$__btcontain-paint$__bt,$__btcontain-style$__bt],"contain-size":[$__btcontain$__bt],"contain-layout":[$__btcontain$__bt],"contain-paint":[$__btcontain$__bt],"contain-style":[$__btcontain$__bt],touch:[$__bttouch-x$__bt,$__bttouch-y$__bt,$__bttouch-pz$__bt],"touch-x":[$__bttouch$__bt],"touch-y":[$__bttouch$__bt],"touch-pz":[$__bttouch$__bt]},conflictingClassGroupModifiers:{"font-size":[$__btleading$__bt]},postfixLookupClassGroups:[$__btcontainer-type$__bt],orderSensitiveModifiers:[$__bt*$__bt,$__bt**$__bt,$__btafter$__bt,$__btbackdrop$__bt,$__btbefore$__bt,$__btdetails-content$__bt,$__btfile$__bt,$__btfirst-letter$__bt,$__btfirst-line$__bt,$__btmarker$__bt,$__btplaceholder$__bt,$__btselection$__bt]}},tr=(e,{cacheSize:t,prefix:n,experimentalParseClassName:r,extend:i={},override:a={}})=>(Q(e,$__btcacheSize$__bt,t),Q(e,$__btprefix$__bt,n),Q(e,$__btexperimentalParseClassName$__bt,r),nr(e.theme,a.theme),nr(e.classGroups,a.classGroups),nr(e.conflictingClassGroups,a.conflictingClassGroups),nr(e.conflictingClassGroupModifiers,a.conflictingClassGroupModifiers),Q(e,$__btpostfixLookupClassGroups$__bt,a.postfixLookupClassGroups),Q(e,$__btorderSensitiveModifiers$__bt,a.orderSensitiveModifiers),rr(e.theme,i.theme),rr(e.classGroups,i.classGroups),rr(e.conflictingClassGroups,i.conflictingClassGroups),rr(e.conflictingClassGroupModifiers,i.conflictingClassGroupModifiers),ir(e,i,$__btpostfixLookupClassGroups$__bt),ir(e,i,$__btorderSensitiveModifiers$__bt),e),Q=(e,t,n)=>{n!==void 0&&(e[t]=n)},nr=(e,t)=>{if(t)for(let n in t)Q(e,n,t[n])},rr=(e,t)=>{if(t)for(let n in t)ir(e,t,n)},ir=(e,t,n)=>{let r=t[n];r!==void 0&&(e[n]=e[n]?e[n].concat(r):r)},e=(e,...t)=>typeof e==$__btfunction$__bt?T(er,e,...t):T(()=>tr(er(),e),...t),or=T(er),sr=e({extend:{theme:{text:[$__btdisplay$__bt]}}}),cr=[{say:$__btكلاسين عاديين$__bt,args:[$__btp-4$__bt,$__btfont-bold$__bt]},{say:$__btقيم فاضية$__bt,args:[$__btp-4$__bt,!1,null,void 0,$__bt$__bt,$__btm-2$__bt]},{say:$__btobject$__bt,args:[$__btbtn$__bt,{"opacity-50":!0,hidden:!1}]},{say:$__btarray جوه array$__bt,args:[[$__btp-4$__bt,[$__btm-2$__bt,[$__bttext-sm$__bt]]]]},{say:$__btنفس النوع مرتين$__bt,args:[$__btp-4$__bt,$__btp-2$__bt]},{say:$__btالكل وبعده ناحيتين$__bt,args:[$__btp-4$__bt,$__btpx-2$__bt]},{say:$__btنفس الخاصية، بس مع hover$__bt,args:[$__btbg-red-500$__bt,$__bthover:bg-blue-500$__bt]},{say:$__btclassName جاي من برّه$__bt,args:[$__btrounded-lg bg-brand px-4$__bt,$__btpx-1$__bt]},{say:$__btمقاس خط من عندك ولون$__bt,args:[$__bttext-display$__bt,$__bttext-red-500$__bt]},{say:$__btنفس الحالة بـ cnApp$__bt,args:[$__bttext-display$__bt,$__bttext-red-500$__bt],fn:$__btcnApp$__bt}],lr={cn:function(...e){return or(t(e))},cnApp:function(...e){return sr(t(e))}},$=e=>document.getElementById(e),ur=$($__btdesk$__bt),dr=$($__btclasses$__bt),ei=null,ti=[[/^-?[mp][trblxyse]?-/,$__btspace$__bt],[/^(text|font|leading)-/,$__bttext$__bt],[/^bg-/,$__btpaint$__bt],[/^(rounded|border|ring|shadow)/,$__btedge$__bt]],ni=e=>(ti.find(([t])=>t.test(e.split($__bt:$__bt).pop()))||[,$__btother$__bt])[1],ri=e=>e.flat(9).flatMap(e=>e?typeof e==$__btobject$__bt?Object.keys(e):String(e).split(/\s+/):[]).filter(Boolean);function ii(){let e=lr[ur.elements.fn.value],t=ei||[dr.value],n=e(...t),r=n.split($__bt $__bt).filter(Boolean),i=ri(t).map(e=>({name:e,on:!1}));for(let e of[...r].reverse()){let t=i.findLast(t=>t.name===e&&!t.on);t&&(t.on=!0)}$($__btbags$__bt).replaceChildren(...i.map((t,n)=>{let r=document.createElement($__btli$__bt),a=document.createElement($__btcode$__bt);if(r.className=$__btbag bag--$__bt+ni(t.name)+(t.on?$__bt$__bt:$__bt bag--off$__bt),a.textContent=t.name,r.append(a),!t.on){let a=i.slice(n+1).find(n=>e(t.name,n.name)===n.name),o=document.createElement($__btsmall$__bt);o.dir=$__btrtl$__bt,o.textContent=a?$__btشالتها $__bt+a.name:$__btقيمتها false$__bt,r.append(o)}return r})),$($__btresult$__bt).textContent=$__bt"$__bt+n+$__bt"$__bt;let a=i.length-r.length;$($__btsay$__bt).textContent=i.length?a?$__btنزل من السير: $__bt+a.toLocaleString($__btar-EG$__bt)+$__bt من $__bt+i.length.toLocaleString($__btar-EG$__bt)+$__bt.$__bt:$__btكله عدّى، مفيش اتنين بيعملوا نفس الحاجة.$__bt:$__btالسير فاضي. اكتب كلاسات فوق.$__bt}$($__btcases$__bt).append(...cr.map((e,t)=>{let n=document.createElement($__btli$__bt),r=document.createElement($__btbutton$__bt),i=document.createElement($__btspan$__bt),a=document.createElement($__btcode$__bt);return r.type=$__btbutton$__bt,i.textContent=e.say,a.dir=$__btltr$__bt,a.textContent=((e,t)=>t+$__bt($__bt+e.map(e=>JSON.stringify(e)??$__btundefined$__bt).join($__bt, $__bt)+$__bt)$__bt)(e.args,e.fn||$__btcn$__bt),r.append(i,a),r.addEventListener($__btclick$__bt,()=>function(e){ei=cr[e].args,ur.elements.fn.value=cr[e].fn||$__btcn$__bt,dr.value=ri(ei).join($__bt $__bt),document.querySelectorAll($__bt#cases button$__bt).forEach((t,n)=>t.setAttribute($__btaria-pressed$__bt,n===e)),ii()}(t)),n.append(r),n})),dr.addEventListener($__btinput$__bt,function(){ei=null,document.querySelectorAll($__bt#cases button$__bt).forEach(e=>e.setAttribute($__btaria-pressed$__bt,!1)),ii()}),ur.addEventListener($__btchange$__bt,e=>{e.target.name===$__btfn$__bt&&ii()}),ur.addEventListener($__btsubmit$__bt,e=>e.preventDefault()),dr.value=$__btp-4 text-sm bg-white rounded-lg p-2 bg-brand$__bt,ii();}
</script>
</body>
</html>
~~~

المعاينة دي شغالة بجد: اكتب كلاسات، أو دوس على حالة من اللوحة.

**هتشوف إيه:** ست شنط على السير، واحدة لكل كلاس، ولونها حسب نوعها (مسافات، وكلام، وخلفية، وحدود). اتنين مكانهم فاضي ومكتوب جواه مين شالهم. وتحت السير النص اللي [[cn]] رجّعته بالظبط.

**[[cn]] = حاجتين ورا بعض:**
- [[clsx]] بيجمع: نصوص، و arrays جوه arrays، و objects (المفتاح بيدخل لو قيمته true)، ويرمي [[false]] و [[null]] و [[undefined]] و [[""]].
- [[twMerge]] بيشيل التعارض: لو فيه كلاسين بيعملوا نفس الحاجة ([[p-4]] و [[p-2]])، **الأخير** بيكسب والأول بيتمسح. ده اللي بيخلي [[className]] اللي جاي من برّه يغلب الافتراضي في أي مكوّن.

**الحالات اللي محتاجة تفكير:**
- (٦) [[p-4 px-2]]: الاتنين بيفضلوا، لأن [[px-2]] بيغيّر الأفقي بس. بس اعكسهم: ‏[[px-2 p-4]] بترجّع [[p-4]] لوحدها، لأن [[p-4]] جت بعدها وغطّت كل النواحي. جرّبها في الصفحة.
- (٧) [[bg-red-500 hover:bg-blue-500]]: الاتنين بيفضلوا، لأن التاني بيشتغل وقت الـ hover بس.

**الحالة ٩ و ١٠ (ليه [[extendTailwindMerge]]):** ‏[[text-display]] مقاس خط من [[@theme]] بتاعك ([[--text-display]]). ‏[[twMerge]] ميعرفوش، وشايف [[text-]] في الأول، فبيفتكره لون زي [[text-red-500]] ويمسح واحد منهم. والغلطة ليها وش تاني: ‏[[cn("text-display", "text-sm")]] بترجّع **الاتنين**، وهما مقاسين والمفروض واحد يكسب. ‏[[theme: { text: ["display"] }]] بتقوله «[[display]] اسم من أسامي [[--text-*]]»، فبيظبط الحالتين.

**مين بيعمل إيه بالظبط؟** شيلت كل واحدة لوحدها وشغّلت الاختبارات:

| [[cn]] من غير | اللي بيقع |
|---|---|
| [[twMerge]] | ٥ و ٨ و ٩ |
| [[clsx]] | ٣ بس (الـ object) |

يعني [[twMerge]] لوحدها بتعرف ترمي [[false]] وتفك الـ arrays. ‏[[clsx]] هنا عشان الـ objects.

~~~text npm test (Node 24)
✔ 1. joins classes
✔ 2. skips false, null, undefined, empty
✔ 3. object: only the true keys
✔ 4. arrays, even nested
✔ 5. the last padding wins
✔ 6. px after p: keeps p, overrides x only
✔ 7. same property, different variant: both stay
✔ 8. className from outside beats the default
✔ 9. text-display + text-red-500 with plain cn: one is LOST (twMerge thinks both are colours)
✔ 10. with extendTailwindMerge both stay (size and colour are different groups)
ℹ tests 10
ℹ pass 10
ℹ fail 0
~~~` },
        { lvl: "صغير",
          dir: "badge-cva",
          t: R`Badge بـ cva`,
          pic: "badge-cva",
          what: R`«رغوة» مغسلة هدوم متخيلة، ودي اللوحة اللي على الكاونتر: الهدوم متعلقة على الشماعة، وكل قطعة عليها كارت بحالتها. الصفحة والرسومات والبيانات جاهزين، واللي ناقص هو الشارة الملونة اللي في كل حتة. اكتب ملفين:
• [[src/lib/cn.ts]]: دالة [[cn]] من درس [[cn()]].
• [[src/components/badge.tsx]]: ‏[[Badge]] بـ cva فيه ٤ ألوان ([[primary]] و [[ok]] و [[warn]] و [[danger]]) × شكلين ([[soft]] و [[solid]])، وكلها من توكنز، ومعاه [[className]] من برا عن طريق [[cn]].
من درس [[cva]].`,
          tree: R`badge-cva/ | فولدر المشروع. ده شكل أي مشروع Vite + React
  package.json | اسم المشروع، وأوامره ([[npm run dev]] و [[build]])، والمكتبات بأرقام نسخها. جاهز | اللي ياخد المشروع بعدك يكتب [[npm install]] بس، ويطلعله نفس اللي عندك
  index.html | صفحة شبه فاضية فيها [[div]] واحد، و React بيرسم جواه. جاهزة | في الجذر مش جوه [[src/]]، لأن Vite بيبدأ منها ويمشي ورا الـ [[script]]
  vite.config.ts | بيشغّل إضافتين: React و Tailwind. جاهز
  tsconfig.json | إزاي TypeScript يفحص الكود. جاهز
  .gitignore | اللي Git ميحفظوش، و Tailwind كمان مبيقراش جواه. جاهز
  public/ | ملفات بتتنسخ زي ما هي من غير ما حد يلمسها | الصورة اللي هنا رابطها ثابت: [[/images/shirt.svg]]
    favicon.svg | أيقونة التاب
    images/ | الست هدوم والسبت، جاهزين
      shirt.svg | القميص
      suit.svg | البدلة
      dress.svg | الفستان
      trousers.svg | البنطلون
      sweater.svg | البلوفر
      galabeya.svg | الجلابية
      basket.svg | سبت الغسيل
  src/ | الكود اللي بتكتبه بإيدك
    main.tsx | أول ملف بيشتغل: بيحط [[App]] جوه الـ [[div]]. جاهز
    App.tsx | الشاشة كلها. جاهزة، وبتستخدم [[Badge]] بتاعتك في ٤ أماكن
    orders.ts | الطلبات والقطع. جاهزة | البيانات لوحدها: طلب زيادة = سطر هنا، والشاشة متتلمسش
    index.css | التوكنز: اسم لكل لون، بقيمة للفاتح وقيمة للغامق. جاهز
    lib/ | دوال صغيرة مش بترسم حاجة
      cn.ts | بتدمج الكلاسات. انت اللي بتعمله | لوحدها، لأن كل مكوّن هتعمله بعد كده هيستوردها
    components/ | مكوّنات بتتعاد في أكتر من شاشة
      badge.tsx | الشارة. انت اللي بتعمله`,
          ready: R`الفولدر فيه كل حاجة ما عدا الملفين بتوعك. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "raghwa-board",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -p . && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "3.7.3"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.3.5",
    "@types/react": "19.3.4",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.4.0",
    "tailwindcss": "4.3.5",
    "typescript": "7.1.2",
    "vite": "8.4.6"
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>لوحة مغسلة رغوة</title>
  <meta name="description" content="كل قطعة في المغسلة وحالتها">
  <link rel="icon" href="/favicon.svg">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
~~~

~~~ts vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
~~~

~~~json tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
~~~

~~~text .gitignore
node_modules/
dist/
test-results/
playwright-report/
*.log
~~~

~~~tsx src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
~~~

~~~tsx src/App.tsx
import { Badge } from "./components/badge.tsx";
import { looks, orders, rail, says, tones, week } from "./orders.ts";

// ready, leave it as it is. Every coloured label on this page is your <Badge>
export default function App() {
  return (
    <>
      <header className="bg-wall">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
          <p className="flex items-center gap-2 text-2xl font-extrabold">
            <svg viewBox="0 0 40 40" className="size-9" aria-hidden="true"><circle cx="17" cy="22" r="14" fill="#fff" stroke="#10303a" strokeWidth="3" /><circle cx="32" cy="9" r="6" fill="#cf3b22" stroke="#10303a" strokeWidth="3" /><path d="M9 21a8 8 0 0 1 7-8" fill="none" stroke="#a5dae7" strokeWidth="4" strokeLinecap="round" /></svg>
            رغوة
          </p>
          <nav aria-label="أقسام اللوحة" className="flex gap-5 font-semibold">
            <a href="#orders" className="underline-offset-4 hover:underline">الطلبات</a>
            <a href="#week" className="underline-offset-4 hover:underline">الأسبوع</a>
            <a href="#key" className="underline-offset-4 hover:underline">الحالات</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="overflow-hidden bg-wall pt-4" aria-labelledby="rail-h">
          <div className="mx-auto max-w-6xl px-5">
            <h1 id="rail-h" className="text-3xl font-extrabold sm:text-5xl">على الشماعة دلوقتي</h1>
            <p className="mt-2 text-lg">٦ قطع، وكل قطعة متعلّق فيها كارت بحالتها.</p>
          </div>
          <ul className="mx-auto mt-6 grid max-w-6xl grid-cols-3 gap-x-2 gap-y-6 px-5 pb-8 md:grid-cols-6">
            {rail.map(g => (
              <li key={g.file} className="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]">
                <img src={"/images/" + g.file + ".svg"} alt="" width={200} height={270} className="relative h-auto w-full max-w-44" />
                <div className="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-[#10303a]" />
                  <b>{g.name}</b>
                  <Badge tone={g.tone} look="solid">{says[g.tone]}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-5 py-12 lg:grid-cols-[1.6fr_1fr]">
          <section id="orders" aria-labelledby="orders-h">
            <h2 id="orders-h" className="text-2xl font-extrabold">آخر الطلبات</h2>
            <ul className="mt-4 border-t-3 border-fg">
              {orders.map(o => (
                <li key={o.no} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4">
                  <span className="row-span-2 text-2xl font-extrabold text-primary tabular-nums">{o.no}</span>
                  <b className="text-lg">{o.name}</b>
                  <Badge tone={o.tone} className="justify-self-end">{says[o.tone]}</Badge>
                  <span className="text-muted">{o.what}</span>
                  <span className="text-end text-sm text-muted">{o.when}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-10">
            <section id="week" aria-labelledby="week-h">
              <h2 id="week-h" className="text-2xl font-extrabold">مواعيد الأسبوع</h2>
              <ol className="mt-4 grid grid-cols-6 border-t-3 border-s border-t-fg border-s-line">
                {week.map(d => (
                  <li key={d.day} className="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2">
                    <span className="text-xs font-semibold text-muted">{d.day}</span>
                    {d.items.map(i => <Badge key={i.no} tone={i.tone} className="px-1">{i.no}</Badge>)}
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-sm text-muted">الخانة ضيقة، فالشارة هنا واخدة <code dir="ltr">className="px-1"</code>.</p>
            </section>

            <section id="key" aria-labelledby="key-h">
              <h2 id="key-h" className="text-2xl font-extrabold">يعني إيه كل لون</h2>
              <table className="mt-4 w-full border-t-3 border-fg text-start">
                <thead><tr className="text-sm text-muted"><th scope="col" className="py-2 text-start font-semibold">اللون</th><th scope="col" className="text-start font-semibold">فاتح</th><th scope="col" className="text-start font-semibold">مليان</th></tr></thead>
                <tbody>
                  {tones.map(t => (
                    <tr key={t} className="border-t border-line">
                      <th scope="row" className="py-2.5 text-start font-normal"><code dir="ltr">{t}</code></th>
                      {looks.map(l => <td key={l}><Badge tone={t} look={l}>{says[t]}</Badge></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </main>

      <footer className="bg-wall">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-5 pt-8">
          <div className="pb-8">
            <p className="text-2xl font-extrabold">نسيت هدومك عندنا؟</p>
            <p className="mt-1">كل يوم من ١٠ الصبح لـ ٩ بالليل، ما عدا الجمعة. <bdi dir="ltr">+200000000000</bdi></p>
          </div>
          <img src="/images/basket.svg" alt="" width={360} height={260} className="h-36 w-auto" />
        </div>
      </footer>
    </>
  );
}
~~~

~~~ts src/orders.ts
import type { ComponentProps } from "react";
import type { Badge } from "./components/badge.tsx";

// the tones Badge really has, read from Badge itself. Write a tone it doesn't have and TypeScript stops you here
type Tone = NonNullable<ComponentProps<typeof Badge>["tone"]>;

export const tones: Tone[] = ["primary", "ok", "warn", "danger"];
export const looks = ["soft", "solid"] as const;
export const says: Record<Tone, string> = { primary: "جديد", ok: "اتسلّم", warn: "متأخر", danger: "اتلغى" };

export type Order = { no: string; name: string; what: string; when: string; tone: Tone };

export const rail: { file: string; name: string; tone: Tone }[] = [
  { file: "shirt", name: "قميص", tone: "ok" },
  { file: "suit", name: "بدلة", tone: "primary" },
  { file: "dress", name: "فستان", tone: "warn" },
  { file: "trousers", name: "بنطلون", tone: "ok" },
  { file: "sweater", name: "بلوفر", tone: "danger" },
  { file: "galabeya", name: "جلابية", tone: "primary" },
];

export const orders: Order[] = [
  { no: "٣١٨", name: "هدى مراد", what: "٤ قمصان وبنطلون", when: "النهارده ٥ م", tone: "primary" },
  { no: "٣١٧", name: "سامح نور", what: "بدلة كاملة، تنضيف جاف", when: "امبارح ٧ م", tone: "warn" },
  { no: "٣١٥", name: "ليلى حسن", what: "فستان سهرة وشال", when: "الأحد ١ م", tone: "ok" },
  { no: "٣١٢", name: "عمر جلال", what: "سجادة صغيرة", when: "السبت ٣ م", tone: "danger" },
  { no: "٣١١", name: "منى شاكر", what: "٦ بلوفرات صوف", when: "السبت ١٢ م", tone: "ok" },
];

// a small week: the cells are narrow, so the badges inside take className="px-1"
export const week: { day: string; items: { no: string; tone: Tone }[] }[] = [
  { day: "السبت", items: [{ no: "٣١١", tone: "ok" }, { no: "٣١٢", tone: "danger" }] },
  { day: "الأحد", items: [{ no: "٣١٥", tone: "ok" }] },
  { day: "الاتنين", items: [{ no: "٣١٧", tone: "warn" }] },
  { day: "التلات", items: [{ no: "٣١٨", tone: "primary" }, { no: "٣١٩", tone: "primary" }] },
  { day: "الأربع", items: [{ no: "٣٢٠", tone: "primary" }] },
  { day: "الخميس", items: [] },
];
~~~

~~~css src/index.css
@import "tailwindcss";

/* ready, leave it as it is. Tailwind makes a class from every name here: --color-ok-soft gives bg-ok-soft and text-ok-soft.
   Your badge uses these names only, never a palette colour such as bg-green-100 */
@theme inline {
  --color-bg: var(--bg);
  --color-wall: var(--wall);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-primary: var(--primary);
  --color-primary-soft: var(--primary-soft);
  --color-ok: var(--ok);
  --color-ok-soft: var(--ok-soft);
  --color-warn: var(--warn);
  --color-warn-soft: var(--warn-soft);
  --color-danger: var(--danger);
  --color-danger-soft: var(--danger-soft);
  --color-on-solid: var(--on-solid);
  --color-ring: var(--ring);
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
}

:root {
  color-scheme: light dark;
  --bg: #f4f9fa; --wall: #a5dae7; --surface: #ffffff; --fg: #10303a; --muted: #45606a; --line: #c4d9df;
  --primary: #0d5c6e; --primary-soft: #d3ecf2; --ok: #1f6b46; --ok-soft: #d6efdf; --warn: #8a5200; --warn-soft: #ffe9bd;
  --danger: #b02a14; --danger-soft: #fcddd6; --on-solid: #ffffff; --ring: #b02a14;
}
/* the dark theme gives the same names other values: no component changes */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0c1c22; --wall: #2b6475; --surface: #13282f; --fg: #e6f1f3; --muted: #a3bcc4; --line: #2b4751;
    --primary: #84d2e4; --primary-soft: #123f4c; --ok: #82d8a8; --ok-soft: #12402a; --warn: #f6c667; --warn-soft: #4a3208;
    --danger: #ffa08c; --danger-soft: #55190e; --on-solid: #0c1c22; --ring: #f6c667;
  }
}

body { background: var(--bg); color: var(--fg); font-family: var(--font-sans); }
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="17" cy="22" r="14" fill="#fff" stroke="#10303a" stroke-width="3"/><circle cx="32" cy="9" r="6" fill="#cf3b22" stroke="#10303a" stroke-width="3"/></svg>
~~~

~~~svg public/images/shirt.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270">
  <path d="M100 30V20a9 9 0 1 0-9-9" fill="none" stroke="#56666c" stroke-width="4" stroke-linecap="round"/><path d="M100 28 40 62h120z" fill="none" stroke="#6b4a2f" stroke-width="7" stroke-linejoin="round"/>
  <path d="M76 44 34 62 12 130l28 12 8-20v126h104V122l8 20 28-12-22-68-42-18z" fill="#fff"/>
  <path d="M48 122v126h20V60zM160 142l-8-20v126h-14V70z" fill="#dfe9ec"/>
  <g stroke="#2f7fa8" stroke-width="3"><path d="M62 62v186M80 60v188M120 60v188M138 62v186M26 96l20 8M174 96l-20 8" fill="none"/></g>
  <path d="M76 44 100 78 124 44l-10-8H86z" fill="#2f7fa8"/><path d="M76 44 68 66l20 14 12-2zM124 44l8 22-20 14-12-2z" fill="#fff" stroke="#c3d3d8" stroke-width="2"/>
  <path d="M100 78v170" stroke="#c3d3d8" stroke-width="3"/><g fill="#2f7fa8"><circle cx="106" cy="104" r="3.5"/><circle cx="106" cy="138" r="3.5"/><circle cx="106" cy="172" r="3.5"/><circle cx="106" cy="206" r="3.5"/></g>
  <path d="M120 112h22v20l-11 8-11-8z" fill="#fff" stroke="#c3d3d8" stroke-width="2"/>
</svg>
~~~

~~~svg public/images/suit.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270">
  <path d="M100 30V20a9 9 0 1 0-9-9" fill="none" stroke="#56666c" stroke-width="4" stroke-linecap="round"/><path d="M100 28 40 62h120z" fill="none" stroke="#8a6240" stroke-width="7" stroke-linejoin="round"/>
  <path d="M74 42 32 60 16 196l30 6 6-60v110h96V142l6 60 30-6-16-136-42-18z" fill="#4a3040"/>
  <path d="m52 142-4-62-2 122zM148 142l4-62 2 122zM52 142v110h12V84z" fill="#331f2c"/>
  <path d="M78 42 100 128 122 42l-12-6H90z" fill="#fff"/><path d="m94 52 6-6 6 6-2 10 6 44-10 16-10-16 6-44z" fill="#e2a32a"/>
  <path d="M74 42 62 74l14 6-6 10 30 60V128zM126 42l12 32-14 6 6 10-30 60V128z" fill="#5f4053" stroke="#331f2c" stroke-width="2" stroke-linejoin="round"/>
  <path d="M100 150v102" stroke="#331f2c" stroke-width="3"/><g fill="#e2a32a"><circle cx="92" cy="172" r="4"/><circle cx="92" cy="198" r="4"/></g><path d="M62 206h24v8H62zM114 206h24v8h-24zM118 112l18-4 2 8-18 4z" fill="#331f2c"/><path d="m122 111 5-12 5 10z" fill="#cf3b22"/>
</svg>
~~~

~~~svg public/images/dress.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270">
  <path d="M100 30V20a9 9 0 1 0-9-9" fill="none" stroke="#56666c" stroke-width="4" stroke-linecap="round"/><path d="M100 28 40 62h120z" fill="none" stroke="#6b4a2f" stroke-width="7" stroke-linejoin="round"/>
  <path d="M72 42c-4 26-8 40-10 58l12 26-48 128c46 14 102 14 148 0L126 126l12-26c-2-18-6-32-10-58l-14 6c-4 16-24 16-28 0z" fill="#cf3b22"/>
  <path d="M74 126h52l5 14H69z" fill="#7d1c10"/><path d="M60 163 26 254l14 4 34-118zM140 163l34 91-14 4-34-118zM96 140h8l4 124h-16z" fill="#a92c17"/>
  <g fill="#ffe3b0"><circle cx="82" cy="70" r="4"/><circle cx="104" cy="88" r="4"/><circle cx="122" cy="70" r="4"/><circle cx="84" cy="106" r="4"/><circle cx="116" cy="110" r="4"/><circle cx="80" cy="166" r="5"/><circle cx="118" cy="160" r="5"/><circle cx="60" cy="196" r="5"/><circle cx="84" cy="206" r="5"/><circle cx="118" cy="200" r="5"/><circle cx="144" cy="192" r="5"/><circle cx="50" cy="238" r="5"/><circle cx="76" cy="244" r="5"/><circle cx="122" cy="240" r="5"/><circle cx="150" cy="236" r="5"/></g>
</svg>
~~~

~~~svg public/images/trousers.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270">
  <path d="M100 30V20a9 9 0 1 0-9-9" fill="none" stroke="#56666c" stroke-width="4" stroke-linecap="round"/><path d="M100 28 40 62h120z" fill="none" stroke="#6b4a2f" stroke-width="7" stroke-linejoin="round"/>
  <path d="M40 60h120v7H40z" fill="#8a6240"/>
  <path d="M60 60h80l12 196h-42l-10-128-10 128H48z" fill="#d8a96a"/><path d="M60 60h80l1 16H59z" fill="#b98548"/><path d="M100 76v52l-10 128h-8l14-180zM140 76l12 180h-8L132 76z" fill="#c4935a"/>
  <path d="M100 76v34" stroke="#8a6240" stroke-width="3"/><g fill="#8a6240"><path d="M70 56h6v22h-6zM97 56h6v22h-6zM124 56h6v22h-6z"/></g><path d="M62 82c10 2 16 10 16 20M138 82c-10 2-16 10-16 20" fill="none" stroke="#8a6240" stroke-width="3"/>
</svg>
~~~

~~~svg public/images/sweater.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270">
  <path d="M100 30V20a9 9 0 1 0-9-9" fill="none" stroke="#56666c" stroke-width="4" stroke-linecap="round"/><path d="M100 28 40 62h120z" fill="none" stroke="#6b4a2f" stroke-width="7" stroke-linejoin="round"/>
  <path d="M74 42C54 48 40 56 32 66L14 186l32 8 8-62v98h92v-98l8 62 32-8-18-120c-8-10-22-18-42-24z" fill="#2f7d5b"/>
  <path d="M54 132v98h12V88zM146 132v98h-12V88z" fill="#236347"/>
  <path d="M54 216h92v20H54zM15 178l32 8-3 16-32-8zM185 178l-32 8 3 16 32-8z" fill="#f3efe2"/>
  <path d="M74 42c4 24 48 24 52 0l-10-6c-6 12-26 12-32 0z" fill="#f3efe2"/>
  <path d="m54 124 13-14 13 14 13-14 13 14 13-14 13 14 14-14v14l-14 14-13-14-13 14-13-14-13 14-13-14-13 14z" fill="#f3efe2"/><path d="m54 152 13-14 13 14 13-14 13 14 13-14 13 14 14-14v12l-14 14-13-14-13 14-13-14-13 14-13-14-13 14z" fill="#e2a32a"/>
  <g stroke="#236347" stroke-width="3"><path d="M64 218v16M78 218v16M92 218v16M106 218v16M120 218v16M134 218v16"/></g>
</svg>
~~~

~~~svg public/images/galabeya.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270">
  <path d="M100 30V20a9 9 0 1 0-9-9" fill="none" stroke="#56666c" stroke-width="4" stroke-linecap="round"/><path d="M100 28 40 62h120z" fill="none" stroke="#6b4a2f" stroke-width="7" stroke-linejoin="round"/>
  <path d="M76 42 34 62 8 164l32 8 14-46-18 130h128l-18-130 14 46 32-8L166 62l-42-20z" fill="#e8dcc0"/>
  <path d="M54 126 36 256h18l12-162zM146 126l18 130h-18L134 94zM96 118h8v138h-8z" fill="#d3c39d"/>
  <path d="M76 42c4 22 44 22 48 0l-10-6c-6 10-22 10-28 0z" fill="#fff"/><path d="M90 56h20v66l-10 10-10-10z" fill="#23424c"/><g fill="none" stroke="#e2a32a" stroke-width="2.5"><path d="M94 60h12v58l-6 7-6-7zM100 66v48"/><path d="M12 152l31 8M188 152l-31 8"/></g>
</svg>
~~~

~~~svg public/images/basket.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" width="360" height="260">
  <path d="M70 96c10-50 50-70 90-58 30-34 90-30 104 6 36 0 50 30 40 60z" fill="#fff"/><path d="M96 98c0-34 30-50 58-44M206 98c4-40 40-54 70-40" fill="none" stroke="#c3d3d8" stroke-width="4"/>
  <path d="M150 40c20 20 24 40 20 62h50c2-30-6-54-24-70z" fill="#cf3b22"/><path d="M96 62c-16 10-24 24-26 40h40c-2-16-6-30-14-40z" fill="#2f7d5b"/>
  <path d="M36 96h288l-26 150H62z" fill="#e2a32a"/><path d="M36 96h288l-3 18H39z" fill="#c4861a"/>
  <g fill="#c4861a"><rect x="74" y="130" width="24" height="34" rx="8"/><rect x="114" y="130" width="24" height="34" rx="8"/><rect x="154" y="130" width="24" height="34" rx="8"/><rect x="194" y="130" width="24" height="34" rx="8"/><rect x="234" y="130" width="24" height="34" rx="8"/><rect x="80" y="182" width="24" height="34" rx="8"/><rect x="118" y="182" width="24" height="34" rx="8"/><rect x="156" y="182" width="24" height="34" rx="8"/><rect x="194" y="182" width="24" height="34" rx="8"/><rect x="232" y="182" width="24" height="34" rx="8"/></g>
  <g fill="#fff" stroke="#8fc6d6" stroke-width="4"><circle cx="40" cy="60" r="16"/><circle cx="68" cy="28" r="9"/><circle cx="318" cy="52" r="20"/><circle cx="290" cy="20" r="10"/></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[badge-cva.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node 24 أو أحدث ([[node -v]]).

**٢. نزّل المكتبات، واعمل ملفاتك.** [[npm install]] بيقرا [[package.json]] وينزّل اللي مكتوب فيه جوه [[node_modules]]. مرة واحدة بس:

~~~powershell
cd badge-cva
npm install
mkdir src/lib
mkdir src/components
ni src/lib/cn.ts, src/components/badge.tsx
code .
~~~

~~~bash
cd badge-cva
npm install
mkdir -p src/lib
mkdir -p src/components
touch src/lib/cn.ts src/components/badge.tsx
code .
~~~

**٣. شغّله.** سيب الأمر ده شغال وانت بتكتب، وافتح الرابط اللي هيطبعه ([[http://localhost:5173]]):

~~~powershell
npm run dev
~~~

لو نسيت خطوة الملفات هتشوف شاشة حمرا مكتوب فيها [[Failed to resolve import "./components/badge.tsx" from "src/App.tsx". Does the file exist?]]. دي مش عطل، دي بتقولك إيه الملف الناقص.

**٤. ابدأ بـ [[Badge]] من غير cva:** ‏[[export function Badge(props) { return <span {...props} />; }]]. الصفحة هتشتغل والشارات كلام من غير لون. وبعدها ضيف الجدول، تركيبة تركيبة، وبص على «يعني إيه كل لون».

**٥. أسامي الألوان** مكتوبة أول [[src/index.css]]: كل [[--color-ok-soft]] بيديك [[bg-ok-soft]] و [[text-ok-soft]].`,
          done: R`الـ ٨ تركيبات ظاهرين في جدول «يعني إيه كل لون»، و TypeScript بيرفض قيمة مش موجودة (اكتب [[tone="pink"]] وشغّل [[npx tsc -p .]])، و [[className="px-1"]] بيكسب على padding الـ badge: في «مواعيد الأسبوع» الـ padding ‏[[4px]] وفي «آخر الطلبات» [[10px]] (تاب Computed).`,
          sol: R`~~~ts src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// join the classes, then let the LAST class of the same kind win (so className from outside beats the defaults)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
~~~

~~~tsx src/components/badge.tsx
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn.ts";

// the shared look, then a table: every tone and every look, and what to use when nothing is passed
export const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold",
  {
    variants: {
      tone: {
        primary: "",
        ok: "",
        warn: "",
        danger: "",
      },
      look: {
        soft: "",
        solid: "text-on-solid",
      },
    },
    // tone and look together decide the colours
    compoundVariants: [
      { tone: "primary", look: "soft", class: "bg-primary-soft text-primary" },
      { tone: "ok", look: "soft", class: "bg-ok-soft text-ok" },
      { tone: "warn", look: "soft", class: "bg-warn-soft text-warn" },
      { tone: "danger", look: "soft", class: "bg-danger-soft text-danger" },
      { tone: "primary", look: "solid", class: "bg-primary" },
      { tone: "ok", look: "solid", class: "bg-ok" },
      { tone: "warn", look: "solid", class: "bg-warn" },
      { tone: "danger", look: "solid", class: "bg-danger" },
    ],
    defaultVariants: { tone: "primary", look: "soft" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ tone, look, className, ...props }: BadgeProps) {
  // className from outside goes LAST into cn, so it wins over the defaults
  return <span className={cn(badgeVariants({ tone, look }), className)} {...props} />;
}
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة مغسلة رغوة</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-content:""}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-normal:400;--font-weight-semibold:600;--font-weight-extrabold:800;--radius-md:.375rem;--radius-xl:.75rem;--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.relative{position:relative}.row-span-2{grid-row:span 2/span 2}.mx-auto{margin-inline:auto}.-mt-8{margin-top:calc(var(--spacing) * -8)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.inline-flex{display:inline-flex}.table{display:table}.size-2\.5{width:calc(var(--spacing) * 2.5);height:calc(var(--spacing) * 2.5)}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.h-36{height:calc(var(--spacing) * 36)}.h-auto{height:auto}.min-h-28{min-height:calc(var(--spacing) * 28)}.w-auto{width:auto}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.max-w-44{max-width:calc(var(--spacing) * 44)}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-\[auto_1fr_auto\]{grid-template-columns:auto 1fr auto}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.justify-between{justify-content:space-between}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-5{gap:calc(var(--spacing) * 5)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-10>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 10) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 10) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-x-12{column-gap:calc(var(--spacing) * 12)}.gap-y-1{row-gap:var(--spacing)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-6{row-gap:calc(var(--spacing) * 6)}.gap-y-10{row-gap:calc(var(--spacing) * 10)}.justify-self-end{justify-self:flex-end}.overflow-hidden{overflow:hidden}.rounded-full{border-radius:2147483647px}.rounded-t-md{border-top-left-radius:var(--radius-md);border-top-right-radius:var(--radius-md)}.rounded-b-xl{border-bottom-right-radius:var(--radius-xl);border-bottom-left-radius:var(--radius-xl)}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-3{border-top-style:var(--tw-border-style);border-top-width:3px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-s-line{border-inline-start-color:var(--line)}.border-t-fg{border-top-color:var(--fg)}.bg-\[\#10303a\]{background-color:#10303a}.bg-\[\#fff6df\]{background-color:#fff6df}.bg-danger{background-color:var(--danger)}.bg-danger-soft{background-color:var(--danger-soft)}.bg-ok{background-color:var(--ok)}.bg-ok-soft{background-color:var(--ok-soft)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-wall{background-color:var(--wall)}.bg-warn{background-color:var(--warn)}.bg-warn-soft{background-color:var(--warn-soft)}.px-1{padding-inline:var(--spacing)}.px-2\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-12{padding-block:calc(var(--spacing) * 12)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pt-8{padding-top:calc(var(--spacing) * 8)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-8{padding-bottom:calc(var(--spacing) * 8)}.text-end{text-align:end}.text-start{text-align:start}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-\[\#10303a\]{color:#10303a}.text-danger{color:var(--danger)}.text-muted{color:var(--muted)}.text-ok{color:var(--ok)}.text-on-solid{color:var(--on-solid)}.text-primary{color:var(--primary)}.text-warn{color:var(--warn)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline-offset-4{text-underline-offset:4px}.shadow-\[0_3px_0_\#10303a33\]{--tw-shadow:0 3px 0 var(--tw-shadow-color,#10303a33);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\:absolute:before{content:var(--tw-content);position:absolute}.before\:-inset-x-\[100vw\]:before{content:var(--tw-content);inset-inline:-100vw}.before\:top-1:before{content:var(--tw-content);top:var(--spacing)}.before\:h-2\.5:before{content:var(--tw-content);height:calc(var(--spacing) * 2.5)}.before\:bg-\[\#72838a\]:before{content:var(--tw-content);background-color:#72838a}@media (hover:hover){.hover\:underline:hover{text-decoration-line:underline}}@media (width>=40rem){.sm\:px-4{padding-inline:calc(var(--spacing) * 4)}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}@media (width>=64rem){.lg\:grid-cols-\[1\.6fr_1fr\]{grid-template-columns:1.6fr 1fr}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#f4f9fa;--wall:#a5dae7;--surface:#fff;--fg:#10303a;--muted:#45606a;--line:#c4d9df;--primary:#0d5c6e;--primary-soft:#d3ecf2;--ok:#1f6b46;--ok-soft:#d6efdf;--warn:#8a5200;--warn-soft:#ffe9bd;--danger:#b02a14;--danger-soft:#fcddd6;--on-solid:#fff;--ring:#b02a14}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#0c1c22;--wall:#2b6475;--surface:#13282f;--fg:#e6f1f3;--muted:#a3bcc4;--line:#2b4751;--primary:#84d2e4;--primary-soft:#123f4c;--ok:#82d8a8;--ok-soft:#12402a;--warn:#f6c667;--warn-soft:#4a3208;--danger:#ffa08c;--danger-soft:#55190e;--on-solid:#0c1c22;--ring:#f6c667}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-content{syntax:"*";inherits:false;initial-value:""}
</style>
</head>
<body>
<div id="root"><header class="bg-wall"><div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4"><p class="flex items-center gap-2 text-2xl font-extrabold"><svg viewBox="0 0 40 40" class="size-9" aria-hidden="true"><circle cx="17" cy="22" r="14" fill="#fff" stroke="#10303a" stroke-width="3"></circle><circle cx="32" cy="9" r="6" fill="#cf3b22" stroke="#10303a" stroke-width="3"></circle><path d="M9 21a8 8 0 0 1 7-8" fill="none" stroke="#a5dae7" stroke-width="4" stroke-linecap="round"></path></svg>رغوة</p><nav aria-label="أقسام اللوحة" class="flex gap-5 font-semibold"><a href="#orders" class="underline-offset-4 hover:underline">الطلبات</a><a href="#week" class="underline-offset-4 hover:underline">الأسبوع</a><a href="#key" class="underline-offset-4 hover:underline">الحالات</a></nav></div></header><main><section class="overflow-hidden bg-wall pt-4" aria-labelledby="rail-h"><div class="mx-auto max-w-6xl px-5"><h1 id="rail-h" class="text-3xl font-extrabold sm:text-5xl">على الشماعة دلوقتي</h1><p class="mt-2 text-lg">٦ قطع، وكل قطعة متعلّق فيها كارت بحالتها.</p></div><ul class="mx-auto mt-6 grid max-w-6xl grid-cols-3 gap-x-2 gap-y-6 px-5 pb-8 md:grid-cols-6"><li class="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]"><img alt="" width="200" height="270" class="relative h-auto w-full max-w-44" src="public/images/shirt.svg"><div class="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4"><span aria-hidden="true" class="size-2.5 rounded-full bg-[#10303a]"></span><b>قميص</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-ok">اتسلّم</span></div></li><li class="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]"><img alt="" width="200" height="270" class="relative h-auto w-full max-w-44" src="public/images/suit.svg"><div class="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4"><span aria-hidden="true" class="size-2.5 rounded-full bg-[#10303a]"></span><b>بدلة</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-primary">جديد</span></div></li><li class="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]"><img alt="" width="200" height="270" class="relative h-auto w-full max-w-44" src="public/images/dress.svg"><div class="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4"><span aria-hidden="true" class="size-2.5 rounded-full bg-[#10303a]"></span><b>فستان</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-warn">متأخر</span></div></li><li class="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]"><img alt="" width="200" height="270" class="relative h-auto w-full max-w-44" src="public/images/trousers.svg"><div class="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4"><span aria-hidden="true" class="size-2.5 rounded-full bg-[#10303a]"></span><b>بنطلون</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-ok">اتسلّم</span></div></li><li class="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]"><img alt="" width="200" height="270" class="relative h-auto w-full max-w-44" src="public/images/sweater.svg"><div class="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4"><span aria-hidden="true" class="size-2.5 rounded-full bg-[#10303a]"></span><b>بلوفر</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-danger">اتلغى</span></div></li><li class="relative flex flex-col items-center before:absolute before:-inset-x-[100vw] before:top-1 before:h-2.5 before:bg-[#72838a]"><img alt="" width="200" height="270" class="relative h-auto w-full max-w-44" src="public/images/galabeya.svg"><div class="relative -mt-8 flex flex-col items-center gap-1 rounded-t-md rounded-b-xl bg-[#fff6df] px-3 pt-3 pb-2 text-[#10303a] shadow-[0_3px_0_#10303a33] sm:px-4"><span aria-hidden="true" class="size-2.5 rounded-full bg-[#10303a]"></span><b>جلابية</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-primary">جديد</span></div></li></ul></section><div class="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-5 py-12 lg:grid-cols-[1.6fr_1fr]"><section id="orders" aria-labelledby="orders-h"><h2 id="orders-h" class="text-2xl font-extrabold">آخر الطلبات</h2><ul class="mt-4 border-t-3 border-fg"><li class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4"><span class="row-span-2 text-2xl font-extrabold text-primary tabular-nums">٣١٨</span><b class="text-lg">هدى مراد</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary justify-self-end">جديد</span><span class="text-muted">٤ قمصان وبنطلون</span><span class="text-end text-sm text-muted">النهارده ٥ م</span></li><li class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4"><span class="row-span-2 text-2xl font-extrabold text-primary tabular-nums">٣١٧</span><b class="text-lg">سامح نور</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn justify-self-end">متأخر</span><span class="text-muted">بدلة كاملة، تنضيف جاف</span><span class="text-end text-sm text-muted">امبارح ٧ م</span></li><li class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4"><span class="row-span-2 text-2xl font-extrabold text-primary tabular-nums">٣١٥</span><b class="text-lg">ليلى حسن</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok justify-self-end">اتسلّم</span><span class="text-muted">فستان سهرة وشال</span><span class="text-end text-sm text-muted">الأحد ١ م</span></li><li class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4"><span class="row-span-2 text-2xl font-extrabold text-primary tabular-nums">٣١٢</span><b class="text-lg">عمر جلال</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger justify-self-end">اتلغى</span><span class="text-muted">سجادة صغيرة</span><span class="text-end text-sm text-muted">السبت ٣ م</span></li><li class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4"><span class="row-span-2 text-2xl font-extrabold text-primary tabular-nums">٣١١</span><b class="text-lg">منى شاكر</b><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok justify-self-end">اتسلّم</span><span class="text-muted">٦ بلوفرات صوف</span><span class="text-end text-sm text-muted">السبت ١٢ م</span></li></ul></section><div class="space-y-10"><section id="week" aria-labelledby="week-h"><h2 id="week-h" class="text-2xl font-extrabold">مواعيد الأسبوع</h2><ol class="mt-4 grid grid-cols-6 border-t-3 border-s border-t-fg border-s-line"><li class="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2"><span class="text-xs font-semibold text-muted">السبت</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-ok-soft text-ok px-1">٣١١</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-danger-soft text-danger px-1">٣١٢</span></li><li class="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2"><span class="text-xs font-semibold text-muted">الأحد</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-ok-soft text-ok px-1">٣١٥</span></li><li class="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2"><span class="text-xs font-semibold text-muted">الاتنين</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-warn-soft text-warn px-1">٣١٧</span></li><li class="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2"><span class="text-xs font-semibold text-muted">التلات</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-primary-soft text-primary px-1">٣١٨</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-primary-soft text-primary px-1">٣١٩</span></li><li class="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2"><span class="text-xs font-semibold text-muted">الأربع</span><span class="inline-flex items-center rounded-full py-0.5 text-sm font-semibold bg-primary-soft text-primary px-1">٣٢٠</span></li><li class="flex min-h-28 flex-col items-center gap-1 border-e border-b border-line py-2"><span class="text-xs font-semibold text-muted">الخميس</span></li></ol><p class="mt-2 text-sm text-muted">الخانة ضيقة، فالشارة هنا واخدة <code dir="ltr">className="px-1"</code>.</p></section><section id="key" aria-labelledby="key-h"><h2 id="key-h" class="text-2xl font-extrabold">يعني إيه كل لون</h2><table class="mt-4 w-full border-t-3 border-fg text-start"><thead><tr class="text-sm text-muted"><th scope="col" class="py-2 text-start font-semibold">اللون</th><th scope="col" class="text-start font-semibold">فاتح</th><th scope="col" class="text-start font-semibold">مليان</th></tr></thead><tbody><tr class="border-t border-line"><th scope="row" class="py-2.5 text-start font-normal"><code dir="ltr">primary</code></th><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary">جديد</span></td><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-primary">جديد</span></td></tr><tr class="border-t border-line"><th scope="row" class="py-2.5 text-start font-normal"><code dir="ltr">ok</code></th><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok">اتسلّم</span></td><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-ok">اتسلّم</span></td></tr><tr class="border-t border-line"><th scope="row" class="py-2.5 text-start font-normal"><code dir="ltr">warn</code></th><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">متأخر</span></td><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-warn">متأخر</span></td></tr><tr class="border-t border-line"><th scope="row" class="py-2.5 text-start font-normal"><code dir="ltr">danger</code></th><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger">اتلغى</span></td><td><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-solid bg-danger">اتلغى</span></td></tr></tbody></table></section></div></div></main><footer class="bg-wall"><div class="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-5 pt-8"><div class="pb-8"><p class="text-2xl font-extrabold">نسيت هدومك عندنا؟</p><p class="mt-1">كل يوم من ١٠ الصبح لـ ٩ بالليل، ما عدا الجمعة. <bdi dir="ltr">+200000000000</bdi></p></div><img alt="" width="360" height="260" class="h-36 w-auto" src="public/images/basket.svg"></div></footer></div>
</body>
</html>
~~~

المعاينة دي الصفحة بعد ما React رسمها، من غير JavaScript. عندك شغّلها بـ [[npm run dev]].

**هتشوف إيه:** ست هدوم على الشماعة، وكل واحدة عليها كارت فيه شارة **مليانة**. وتحت، شارات **فاتحة** جنب كل طلب، وشارات ضيقة جوه خانات الأسبوع، وجدول فيه الـ ٨ تركيبات. لو جهازك على الوضع الغامق، الألوان كلها بتتبدّل لوحدها.

**[[cva]] بيعمل جدول:** الكلاسات المشتركة (كبسولة، وخط صغير تقيل)، وبعدين [[variants]]: ‏[[tone]] (٤) و [[look]] (٢)، و [[defaultVariants]] لو محدش بعت. وبيرجّع دالة: [[badgeVariants({ tone: "ok", look: "solid" })]] ← نص الكلاسات.

**[[compoundVariants]]:** اللون بيعتمد على الاتنين مع بعض: «ok + soft» خلفية فاتحة وكلام أخضر، و «ok + solid» خلفية خضرا. فالـ [[tone]] لوحده ميعرفش يختار كلاس، عشان كده فاضي، والتركيبات الـ ٨ في [[compoundVariants]].

**التوكنز:** المكوّن بيقول [[bg-ok-soft]] ومبيعرفش ده أخضر ولا إيه. الوضع الغامق بيغيّر القيمة في [[index.css]]، والمكوّن شغال من غير ولا [[dark:]].

**TypeScript بيرفض القيمة الغلط:** [[VariantProps<typeof badgeVariants>]] بيطلّع الأنواع من الجدول نفسه. و [[orders.ts]] بياخد النوع من [[Badge]]، فلو كتبت حالة مش موجودة في الطلبات، نفس الـ error هيطلع هناك.

**[[className]] بيكسب:** ‏[[cn(badgeVariants(...), className)]]: الـ [[className]] في الآخر، و [[twMerge]] بيمسح [[px-2.5]] لما ييجي [[px-1]]. من غير [[twMerge]] الاتنين هيفضلوا، والكسبان اللي مكتوب بعد التاني في ملف الـ CSS، مش اللي انت كتبته الآخر.

**[[.gitignore]] مش رفاهية هنا:** Tailwind بيدوّر على الكلاسات في كل ملفات المشروع ما عدا اللي في [[.gitignore]]. شيلته، فقرا [[dist/]] (ناتج البناء اللي فات) وولّد كلاسات ملهاش لازمة: الـ CSS بقى 29.23 kB بدل 13.80.

**[[types: ["vite/client"]]] في tsconfig:** من غيرها TypeScript بيقول [[error TS2882: Cannot find module or type declarations for side-effect import of './index.css']]. هو مش عارف يعني إيه [[import]] لملف CSS، وأنواع Vite بتعرّفه.

لو الأنواع سليمة [[npx tsc -p .]] مبيطبعش حاجة. ولو فيه [[tone="pink"]] ده اللي بيطلع، وتحته ناتج البناء:

~~~text الناتج (Vite 8.4.6 و TypeScript 7.1.2)
npx tsc -p .          # a file with <Badge tone="pink">
src/wrong.tsx(2,25): error TS2322: Type '"pink"' is not assignable to type '"danger" | "ok" | "primary" | "warn" | null | undefined'.

npm run build
dist/index.html                   0.52 kB │ gzip:  0.35 kB
dist/assets/index-BmiNENTK.css   13.80 kB │ gzip:  3.76 kB
dist/assets/index-C36sZst1.js   256.33 kB │ gzip: 80.17 kB
~~~

| [[tone]] في الفاتح | [[soft]]: الخلفية / الكلام | [[solid]]: الخلفية |
|---|---|---|
| [[primary]] | [[#d3ecf2]] / [[#0d5c6e]] | [[#0d5c6e]] |
| [[ok]] | [[#d6efdf]] / [[#1f6b46]] | [[#1f6b46]] |
| [[warn]] | [[#ffe9bd]] / [[#8a5200]] | [[#8a5200]] |
| [[danger]] | [[#fcddd6]] / [[#b02a14]] | [[#b02a14]] |

التباين اتقاس من بيكسلات الصفحة على 1200 و 390 في الوضعين: مفيش كلام تحت 4.5. و axe صفر مشاكل، والصفحة على 320 من غير scroll أفقي.` },
        { lvl: "متوسط",
          dir: "button-kit",
          t: R`Button kit بكل الحالات`,
          pic: "button-kit",
          what: R`«جينز» طقم زراير لـ React، ودي صفحة التوثيق بتاعته: زي كارت الزراير عند الخردواتي، ٤ أشكال × ٣ مقاسات. الصفحة جاهزة: فيها حتة تجرّب فيها، والـ ١٢ تركيبة، وجدول الخواص. والزرار نفسه عليك:
• [[src/components/button-variants.ts]]: ‏cva فيه [[solid]] و [[soft]] و [[outline]] و [[ghost]] × ‏[[sm]] و [[md]] و [[lg]]، وحالات hover و active و focus-visible و disabled.
• [[src/components/button.tsx]]: المكوّن، وفيه [[loading]]، و [[asChild]] بـ [[Slot]] عشان يبقى لينك من غير ما تكرر الكلاسات.
• [[tests/button.test.ts]]: اختبار التعارض على كل تركيبة.
من دروس [[cn()]] و [[cva]] و [[shadcn/ui]].`,
          tree: R`button-kit/ | فولدر المشروع
  package.json | الأوامر والمكتبات بنسخها. جاهز | [[radix-ui]] زادت هنا: منها [[Slot]]
  index.html | صفحة شبه فاضية، React بيرسم جواها. جاهزة
  vite.config.ts | بيشغّل React و Tailwind. جاهز
  tsconfig.json | إعدادات TypeScript. جاهز
  .gitignore | اللي Git و Tailwind ميبصوش فيه. جاهز
  public/ | ملفات بتتنسخ زي ما هي
    favicon.svg | أيقونة التاب
    images/ | الصور، جاهزة
      card.svg | كارت الزراير
  src/ | الكود
    main.tsx | أول ملف بيشتغل. جاهز
    App.tsx | صفحة التوثيق. جاهزة | هي كمان أحسن مكان تشوف فيه المكوّن بكل أشكاله وانت بتكتبه
    index.css | التوكنز للوضعين. جاهز
    lib/ | دوال مش بترسم حاجة
      cn.ts | جاهزة، نفس بتاعة مشروع «Badge بـ cva»
    components/ | المكوّنات
      button-variants.ts | جدول الكلاسات. انت اللي بتعمله | لوحده من غير JSX، عشان Node يقدر يختبره على طول
      button.tsx | المكوّن نفسه. انت اللي بتعمله
  tests/ | الاختبارات
    button.test.ts | اختبار التعارض. انت اللي بتعمله`,
          ready: R`الفولدر فيه كل حاجة ما عدا التلات ملفات بتوعك. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "jeans-buttons",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -p . && vite build",
    "preview": "vite preview",
    "test": "node --test"
  },
  "dependencies": {
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "radix-ui": "1.10.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "3.7.3"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.3.5",
    "@types/react": "19.3.4",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.4.0",
    "tailwindcss": "4.3.5",
    "typescript": "7.1.2",
    "vite": "8.4.6"
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>جينز: طقم زراير</title>
  <meta name="description" content="زرار واحد لـ React بأربع أشكال وتلات مقاسات">
  <link rel="icon" href="/favicon.svg">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
~~~

~~~ts vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
~~~

~~~json tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
~~~

~~~text .gitignore
node_modules/
dist/
test-results/
playwright-report/
*.log
~~~

~~~tsx src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
~~~

~~~tsx src/App.tsx
import { useState, type ReactNode } from "react";
import { Button } from "./components/button.tsx";

// ready, leave it as it is: the page that explains your Button. Every button here is yours
const variants = ["solid", "soft", "outline", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;
const states = ["عادي", "مقفول", "بيحمّل"] as const;
const says = { solid: "الفعل الأساسي، واحد في الشاشة", soft: "فعل تاني جنبه", outline: "اختيار مش مهم زيه", ghost: "جوه جدول أو قايمة" };
const props = [
  ["variant", "solid | soft | outline | ghost", "solid", "الشكل"],
  ["size", "sm | md | lg", "md", "الطول: ٣٢ أو ٤٠ أو ٤٨ بكسل"],
  ["loading", "boolean", "false", "دايرة بتلف، والزرار بيتقفل"],
  ["disabled", "boolean", "false", "مقفول"],
  ["asChild", "boolean", "false", "الشكل يروح للعنصر اللي جواه"],
  ["className", "string", "", "بيكسب على الافتراضي"],
];

export default function App() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("solid");
  const [size, setSize] = useState<(typeof sizes)[number]>("lg");
  const [state, setState] = useState<(typeof states)[number]>("عادي");
  const code = "<Button" + (variant === "solid" ? "" : ' variant="' + variant + '"') + (size === "md" ? "" : ' size="' + size + '"') +
    (state === "مقفول" ? " disabled" : state === "بيحمّل" ? " loading" : "") + ">احجز</Button>";

  return (
    <div className="lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-line bg-surface px-6 py-4 lg:sticky lg:top-0 lg:h-dvh lg:border-e lg:py-8">
        <p className="inline-block rotate-[-2deg] rounded-sm bg-[#9a4a14] px-4 py-2 text-2xl font-extrabold text-white outline-2 -outline-offset-5 outline-dashed outline-[#f2c89a]">جينز</p>
        <p className="mt-3 text-sm text-muted">طقم زراير لـ React، نسخة ١</p>
        <nav aria-label="أقسام الصفحة" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-semibold lg:mt-8 lg:flex-col lg:gap-y-3">
          <a className="hover:text-primary" href="#try">جرّب بنفسك</a>
          <a className="hover:text-primary" href="#all">الـ ١٢ تركيبة</a>
          <a className="hover:text-primary" href="#link">لينك بشكل زرار</a>
          <a className="hover:text-primary" href="#props">الخواص</a>
        </nav>
      </aside>

      <main className="min-w-0">
        <section id="try" aria-labelledby="try-h" className="denim text-white">
          <div className="mx-auto grid max-w-4xl items-center gap-x-10 px-6 pt-8 sm:grid-cols-[1fr_auto] lg:pt-10">
            <div className="pb-8">
              <h1 id="try-h" className="text-4xl leading-tight font-extrabold sm:text-5xl">زرار واحد، ١٢ شكل</h1>
              <p className="mt-3 max-w-md text-lg text-[#dbe5f1]">أربع أشكال في تلات مقاسات، زي كارت الزراير عند الخردواتي. اختار، وانسخ السطر.</p>
              <div className="mt-6 grid gap-3">
                <Pick name="variant" label="الشكل" all={variants} now={variant} set={setVariant} />
                <Pick name="size" label="المقاس" all={sizes} now={size} set={setSize} />
                <Pick name="state" label="الحالة" all={states} now={state} set={setState} />
              </div>
            </div>
            <img src="/images/card.svg" alt="كارت خردوات متخيّط عليه ١٢ زرار: أربع صفوف، وكل صف تلات مقاسات" width={400} height={500} className="hidden h-auto w-72 self-end sm:block" />
          </div>
        </section>

        <div className="mx-auto max-w-4xl space-y-14 px-6 pb-16">
          <div className="grid items-center gap-4 border-b-2 border-dashed border-stitch py-6 sm:grid-cols-[12rem_1fr]">
            <div className="flex h-16 items-center"><Button variant={variant} size={size} disabled={state === "مقفول"} loading={state === "بيحمّل"} data-test="live">احجز</Button></div>
            <pre dir="ltr" className="overflow-x-auto bg-fg p-4 text-bg" tabIndex={0} role="region" aria-label="كود الزرار ده"><code>{code}</code></pre>
          </div>

          <section id="all" aria-labelledby="all-h">
            <h2 id="all-h" className="text-3xl font-extrabold">الـ ١٢ تركيبة</h2>
            <p className="mt-2 text-muted">مرّر الماوس، ودوس، وامشي عليهم بـ Tab. كل حالة ليها شكل.</p>
            <div className="mt-5 space-y-6">
              {variants.map(v => (
                <div key={v} className="grid items-center gap-x-6 gap-y-3 border-t border-line pt-5 md:grid-cols-[11rem_1fr]">
                  <div><h3 className="text-xl font-bold">{v}</h3><p className="text-sm text-muted">{says[v]}</p></div>
                  <div className="flex flex-wrap items-center gap-3" data-row={v}>
                    {sizes.map(s => <Button key={s} variant={v} size={s}>احجز {s}</Button>)}
                    <Button variant={v} disabled>مقفول</Button>
                    <Button variant={v} loading>بيحفظ</Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="link" aria-labelledby="link-h" className="grid items-center gap-6 bg-primary-soft p-6 md:grid-cols-[1fr_auto]">
            <div>
              <h2 id="link-h" className="text-3xl font-extrabold">لينك بشكل زرار</h2>
              <p className="mt-2 max-w-lg">اللي بيودّيك صفحة تانية لينك، حتى لو شكله زرار. <code dir="ltr">asChild</code> بيدّي الشكل للـ <code dir="ltr">{"<a>"}</code> اللي جواه، ومفيش <code dir="ltr">{"<button>"}</code> خالص.</p>
            </div>
            <Button asChild variant="outline" size="lg"><a href="#props">شوف الخواص</a></Button>
          </section>

          <section id="props" aria-labelledby="props-h">
            <h2 id="props-h" className="text-3xl font-extrabold">الخواص</h2>
            <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="جدول الخواص">
              <table className="w-full min-w-xl border-t-2 border-fg">
                <thead><tr className="text-sm text-muted">{["الاسم", "القيم", "الافتراضي", "بيعمل إيه"].map(h => <th key={h} scope="col" className="py-2 pe-4 text-start font-semibold">{h}</th>)}</tr></thead>
                <tbody>
                  {props.map(([name, type, def, say]) => (
                    <tr key={name} className="border-t border-line align-top">
                      <th scope="row" className="py-3 pe-4 text-start"><code>{name}</code></th>
                      <td className="py-3 pe-4"><code dir="ltr" className="text-sm">{type}</code></td>
                      <td className="py-3 pe-4">{def ? <code dir="ltr">{def}</code> : "مفيش"}</td>
                      <td className="py-3">{say}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

// one row of choices: real radio buttons, so the arrow keys work
function Pick<T extends string>({ name, label, all, now, set }: { name: string; label: ReactNode; all: readonly T[]; now: T; set: (v: T) => void }) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="float-start w-16 font-bold">{label}</legend>
      {all.map(v => (
        <label key={v} className="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white">
          <input type="radio" name={name} value={v} checked={now === v} onChange={() => set(v)} className="sr-only" />
          {v}
        </label>
      ))}
    </fieldset>
  );
}
~~~

~~~css src/index.css
@import "tailwindcss";

/* ready, leave it as it is. The names your Button uses: bg-primary, text-on-primary, bg-primary-soft, outline-ring… */
@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-primary: var(--primary);
  --color-primary-strong: var(--primary-strong);
  --color-on-primary: var(--on-primary);
  --color-primary-soft: var(--primary-soft);
  --color-ring: var(--ring);
  --color-stitch: var(--stitch);
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
}

:root {
  color-scheme: light dark;
  --bg: #fbf9f4; --surface: #f3eee2; --fg: #1b2c45; --muted: #56607a; --line: #ddd5c3;
  --primary: #9a4a14; --primary-strong: #7c380a; --on-primary: #ffffff; --primary-soft: #f7e3cd; --ring: #2f6fd0;
  --stitch: #d0761b;
}
/* the dark theme gives the same names other values: no component changes */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111c2e; --surface: #17263d; --fg: #edf1f7; --muted: #a9b6ca; --line: #2c3f5c;
    --primary: #f0b06c; --primary-strong: #f7c892; --on-primary: #1a1206; --primary-soft: #3a2a1c; --ring: #8ab8ff;
    --stitch: #d0761b;
  }
}

body { background: var(--bg); color: var(--fg); font-family: var(--font-sans); }
/* the cloth behind the title: thin diagonal threads, and a double line of stitches at the bottom */
.denim { background: repeating-linear-gradient(115deg, #ffffff0f 0 1px, #0000 1px 4px), #2d4a73; border-block-end: 3px dashed #e8913a; }
~~~

~~~ts src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// join the classes, then let the LAST class of the same kind win (so className from outside beats the defaults)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#9a4a14"/><circle cx="20" cy="20" r="12" fill="#b8622a"/><path d="m16 16 8 8m0-8-8 8" stroke="#f0b06c" stroke-width="3" stroke-linecap="round"/></svg>
~~~

~~~svg public/images/card.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">
  <path d="M22 26h356v452H22z" fill="#0000002e" transform="translate(8 9)"/><path d="M22 26h356v452H22z" fill="#f6efdf"/><path d="M22 26h356v58H22z" fill="#c5392b"/>
  <circle cx="200" cy="50" r="13" fill="#2d4a73"/><path d="M40 66h112M248 66h112M40 56h112M248 56h112" stroke="#f6efdf" stroke-width="3"/>
  <g fill="none" stroke="#dccfb4" stroke-width="2" stroke-dasharray="3 6"><path d="M40 184h320M40 280h320M40 376h320M142 100v360M246 100v360"/></g>
  <g transform="translate(92 136)"><circle cy="4" r="21" fill="#00000026"/><circle r="21" fill="#9a4a14" stroke="#74340a" stroke-width="3"/><circle r="14.3" fill="#b8622a" stroke="#74340a" stroke-width="2"/><g fill="#20344f"><circle cx="-4.2" cy="-4.2" r="2.7"/><circle cx="4.2" cy="-4.2" r="2.7"/><circle cx="-4.2" cy="4.2" r="2.7"/><circle cx="4.2" cy="4.2" r="2.7"/></g><path d="M-4.2 -4.2 4.2 4.2M4.2 -4.2 -4.2 4.2" stroke="#e8913a" stroke-width="2.5" stroke-linecap="round"/></g><g transform="translate(190 136)"><circle cy="4" r="30" fill="#00000026"/><circle r="30" fill="#9a4a14" stroke="#74340a" stroke-width="3"/><circle r="20.4" fill="#b8622a" stroke="#74340a" stroke-width="2"/><g fill="#20344f"><circle cx="-6" cy="-6" r="3.9"/><circle cx="6" cy="-6" r="3.9"/><circle cx="-6" cy="6" r="3.9"/><circle cx="6" cy="6" r="3.9"/></g><path d="M-6 -6 6 6M6 -6 -6 6" stroke="#e8913a" stroke-width="3.6" stroke-linecap="round"/></g><g transform="translate(304 136)"><circle cy="4" r="40" fill="#00000026"/><circle r="40" fill="#9a4a14" stroke="#74340a" stroke-width="3"/><circle r="27.2" fill="#b8622a" stroke="#74340a" stroke-width="2"/><g fill="#20344f"><circle cx="-8" cy="-8" r="5.2"/><circle cx="8" cy="-8" r="5.2"/><circle cx="-8" cy="8" r="5.2"/><circle cx="8" cy="8" r="5.2"/></g><path d="M-8 -8 8 8M8 -8 -8 8" stroke="#e8913a" stroke-width="4.8" stroke-linecap="round"/></g>
  <g transform="translate(92 232)"><circle cy="4" r="21" fill="#00000026"/><circle r="21" fill="#f3d3af" stroke="#d3a672" stroke-width="3"/><circle r="14.3" fill="#f9e4cb" stroke="#d3a672" stroke-width="2"/><g fill="#20344f"><circle cx="-4.2" cy="-4.2" r="2.7"/><circle cx="4.2" cy="-4.2" r="2.7"/><circle cx="-4.2" cy="4.2" r="2.7"/><circle cx="4.2" cy="4.2" r="2.7"/></g><path d="M-4.2 -4.2 4.2 4.2M4.2 -4.2 -4.2 4.2" stroke="#e8913a" stroke-width="2.5" stroke-linecap="round"/></g><g transform="translate(190 232)"><circle cy="4" r="30" fill="#00000026"/><circle r="30" fill="#f3d3af" stroke="#d3a672" stroke-width="3"/><circle r="20.4" fill="#f9e4cb" stroke="#d3a672" stroke-width="2"/><g fill="#20344f"><circle cx="-6" cy="-6" r="3.9"/><circle cx="6" cy="-6" r="3.9"/><circle cx="-6" cy="6" r="3.9"/><circle cx="6" cy="6" r="3.9"/></g><path d="M-6 -6 6 6M6 -6 -6 6" stroke="#e8913a" stroke-width="3.6" stroke-linecap="round"/></g><g transform="translate(304 232)"><circle cy="4" r="40" fill="#00000026"/><circle r="40" fill="#f3d3af" stroke="#d3a672" stroke-width="3"/><circle r="27.2" fill="#f9e4cb" stroke="#d3a672" stroke-width="2"/><g fill="#20344f"><circle cx="-8" cy="-8" r="5.2"/><circle cx="8" cy="-8" r="5.2"/><circle cx="-8" cy="8" r="5.2"/><circle cx="8" cy="8" r="5.2"/></g><path d="M-8 -8 8 8M8 -8 -8 8" stroke="#e8913a" stroke-width="4.8" stroke-linecap="round"/></g>
  <g transform="translate(92 328)"><circle cy="4" r="21" fill="#00000026"/><circle r="21" fill="#fffdf7" stroke="#9a4a14" stroke-width="5"/><circle r="14.3" fill="#fffdf7" stroke="#9a4a14" stroke-width="2"/><g fill="#20344f"><circle cx="-4.2" cy="-4.2" r="2.7"/><circle cx="4.2" cy="-4.2" r="2.7"/><circle cx="-4.2" cy="4.2" r="2.7"/><circle cx="4.2" cy="4.2" r="2.7"/></g><path d="M-4.2 -4.2 4.2 4.2M4.2 -4.2 -4.2 4.2" stroke="#e8913a" stroke-width="2.5" stroke-linecap="round"/></g><g transform="translate(190 328)"><circle cy="4" r="30" fill="#00000026"/><circle r="30" fill="#fffdf7" stroke="#9a4a14" stroke-width="5"/><circle r="20.4" fill="#fffdf7" stroke="#9a4a14" stroke-width="2"/><g fill="#20344f"><circle cx="-6" cy="-6" r="3.9"/><circle cx="6" cy="-6" r="3.9"/><circle cx="-6" cy="6" r="3.9"/><circle cx="6" cy="6" r="3.9"/></g><path d="M-6 -6 6 6M6 -6 -6 6" stroke="#e8913a" stroke-width="3.6" stroke-linecap="round"/></g><g transform="translate(304 328)"><circle cy="4" r="40" fill="#00000026"/><circle r="40" fill="#fffdf7" stroke="#9a4a14" stroke-width="5"/><circle r="27.2" fill="#fffdf7" stroke="#9a4a14" stroke-width="2"/><g fill="#20344f"><circle cx="-8" cy="-8" r="5.2"/><circle cx="8" cy="-8" r="5.2"/><circle cx="-8" cy="8" r="5.2"/><circle cx="8" cy="8" r="5.2"/></g><path d="M-8 -8 8 8M8 -8 -8 8" stroke="#e8913a" stroke-width="4.8" stroke-linecap="round"/></g>
  <g transform="translate(92 424)"><circle cy="4" r="21" fill="#00000026"/><circle r="21" fill="#dfe6ec" stroke="#aebcc8" stroke-width="3"/><circle r="14.3" fill="#eef3f6" stroke="#aebcc8" stroke-width="2"/><g fill="#20344f"><circle cx="-4.2" cy="-4.2" r="2.7"/><circle cx="4.2" cy="-4.2" r="2.7"/><circle cx="-4.2" cy="4.2" r="2.7"/><circle cx="4.2" cy="4.2" r="2.7"/></g><path d="M-4.2 -4.2 4.2 4.2M4.2 -4.2 -4.2 4.2" stroke="#e8913a" stroke-width="2.5" stroke-linecap="round"/></g><g transform="translate(190 424)"><circle cy="4" r="30" fill="#00000026"/><circle r="30" fill="#dfe6ec" stroke="#aebcc8" stroke-width="3"/><circle r="20.4" fill="#eef3f6" stroke="#aebcc8" stroke-width="2"/><g fill="#20344f"><circle cx="-6" cy="-6" r="3.9"/><circle cx="6" cy="-6" r="3.9"/><circle cx="-6" cy="6" r="3.9"/><circle cx="6" cy="6" r="3.9"/></g><path d="M-6 -6 6 6M6 -6 -6 6" stroke="#e8913a" stroke-width="3.6" stroke-linecap="round"/></g><g transform="translate(304 424)"><circle cy="4" r="40" fill="#00000026"/><circle r="40" fill="#dfe6ec" stroke="#aebcc8" stroke-width="3"/><circle r="27.2" fill="#eef3f6" stroke="#aebcc8" stroke-width="2"/><g fill="#20344f"><circle cx="-8" cy="-8" r="5.2"/><circle cx="8" cy="-8" r="5.2"/><circle cx="-8" cy="8" r="5.2"/><circle cx="8" cy="8" r="5.2"/></g><path d="M-8 -8 8 8M8 -8 -8 8" stroke="#e8913a" stroke-width="4.8" stroke-linecap="round"/></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[button-kit.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node 24 أو أحدث ([[node -v]]).

**٢. نزّل المكتبات، واعمل ملفاتك.** [[npm install]] بيقرا [[package.json]] وينزّل اللي مكتوب فيه جوه [[node_modules]]. مرة واحدة بس:

~~~powershell
cd button-kit
npm install
mkdir src/components
mkdir tests
ni src/components/button-variants.ts, src/components/button.tsx, tests/button.test.ts
code .
~~~

~~~bash
cd button-kit
npm install
mkdir -p src/components
mkdir -p tests
touch src/components/button-variants.ts src/components/button.tsx tests/button.test.ts
code .
~~~

**٣. شغّل [[npm run dev]]** وافتح [[http://localhost:5173]]. الشاشة الحمرا هتفضل لحد ما [[button.tsx]] يبقى فيه [[export function Button]].

**٤. اكتب شكل واحد بمقاس واحد الأول،** وبعدها زوّد عمود عمود وصف صف، وبص على «الـ ١٢ تركيبة».

**٥. [[loading]] و [[asChild]] في الآخر،** وبعدهم الاختبار: [[npm test]].`,
          done: R`الصفحة بتعرض الـ ١٢ تركيبة ومعاهم المقفول واللي بيحمّل، والطول 32 و 40 و 48 بكسل. و [[<Button asChild><a href="/x">]] بيطلع [[<a>]] حقيقي بنفس الشكل (في Elements تحت «لينك بشكل زرار» مفيش [[<button>]])، واختبار التعارض (twMerge على كل تركيبة) بيعدّي.`,
          sol: R`~~~ts src/components/button-variants.ts
import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  // shared: layout, focus ring, disabled, and the loading look (from aria-busy)
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors " +
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring " +
    "disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress",
  {
    variants: {
      variant: {
        solid: "bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85",
        soft: "bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35",
        outline: "border border-primary text-primary hover:bg-primary-soft active:bg-primary/25",
        ghost: "text-primary hover:bg-primary-soft active:bg-primary/25",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
~~~

~~~tsx src/components/button.tsx
import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn.ts";
import { buttonVariants, type ButtonVariantProps } from "./button-variants.ts";

type ButtonProps = ComponentProps<"button"> & ButtonVariantProps & {
  asChild?: boolean;     // true: no <button>; the classes go on the child (an <a> for example)
  loading?: boolean;
};

export function Button({ variant, size, asChild, loading, className, disabled, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (asChild) return <Slot.Root className={classes} {...props}>{children}</Slot.Root>;
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none" />}
      {children}
    </button>
  );
}
~~~

~~~ts tests/button.test.ts
// npm test : every one of the 12 combinations, with className from outside, keeps ONE padding and ONE height
import { test } from "node:test";
import assert from "node:assert/strict";
import { buttonVariants } from "../src/components/button-variants.ts";
import { cn } from "../src/lib/cn.ts";

for (const variant of ["solid", "soft", "outline", "ghost"] as const) {
  for (const size of ["sm", "md", "lg"] as const) {
    test(variant + " " + size + " + px-1 h-20", () => {
      const out = cn(buttonVariants({ variant, size }), "px-1 h-20").split(" ");
      assert.deepEqual(out.filter(c => /^p[xytrblse]?-/.test(c)), ["px-1"]);   // the old padding is gone
      assert.deepEqual(out.filter(c => /^h-/.test(c)), ["h-20"]);              // the old height is gone
    });
  }
}
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>جينز: طقم زراير</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-white:#fff;--spacing:.25rem;--container-md:28rem;--container-lg:32rem;--container-xl:36rem;--container-4xl:56rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--leading-tight:1.25;--radius-sm:.25rem;--radius-lg:.5rem;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.float-start{float:inline-start}.mx-auto{margin-inline:auto}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-16{height:calc(var(--spacing) * 16)}.h-20{height:calc(var(--spacing) * 20)}.h-auto{height:auto}.w-16{width:calc(var(--spacing) * 16)}.w-72{width:calc(var(--spacing) * 72)}.w-full{width:100%}.max-w-4xl{max-width:var(--container-4xl)}.max-w-lg{max-width:var(--container-lg)}.max-w-md{max-width:var(--container-md)}.min-w-0{min-width:0}.min-w-xl{min-width:var(--container-xl)}.rotate-\[-2deg\]{rotate:-2deg}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.cursor-pointer{cursor:pointer}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-center{justify-content:center}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-6>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-14>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 14) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 14) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-5{column-gap:calc(var(--spacing) * 5)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-x-10{column-gap:calc(var(--spacing) * 10)}.gap-y-1{row-gap:var(--spacing)}.gap-y-3{row-gap:calc(var(--spacing) * 3)}.self-end{align-self:flex-end}.overflow-x-auto{overflow-x:auto}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\[\#f0b06c\]{border-color:#f0b06c}.border-current{border-color:currentColor}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-primary{border-color:var(--primary)}.border-stitch{border-color:var(--stitch)}.border-e-transparent{border-inline-end-color:#0000}.bg-\[\#9a4a14\]{background-color:#9a4a14}.bg-fg{background-color:var(--fg)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.px-1{padding-inline:var(--spacing)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-6{padding-block:calc(var(--spacing) * 6)}.pe-4{padding-inline-end:calc(var(--spacing) * 4)}.pt-5{padding-top:calc(var(--spacing) * 5)}.pt-8{padding-top:calc(var(--spacing) * 8)}.pb-8{padding-bottom:calc(var(--spacing) * 8)}.pb-16{padding-bottom:calc(var(--spacing) * 16)}.text-start{text-align:start}.align-top{vertical-align:top}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-\[\#dbe5f1\]{color:#dbe5f1}.text-bg{color:var(--bg)}.text-muted{color:var(--muted)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.text-white{color:var(--color-white)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.-outline-offset-5{outline-offset:calc(5px * -1)}.outline-\[\#f2c89a\]{outline-color:#f2c89a}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.outline-dashed{--tw-outline-style:dashed;outline-style:dashed}@media (hover:hover){.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.hover\:text-primary:hover{color:var(--primary)}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.has-checked\:border-solid:has(:checked){--tw-border-style:solid;border-style:solid}.has-checked\:bg-\[\#f0b06c\]:has(:checked){background-color:#f0b06c}.has-checked\:font-bold:has(:checked){--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.has-checked\:text-\[\#14233a\]:has(:checked){color:#14233a}.has-focus-visible\:outline-3:has(:focus-visible){outline-style:var(--tw-outline-style);outline-width:3px}.has-focus-visible\:outline-offset-2:has(:focus-visible){outline-offset:2px}.has-focus-visible\:outline-white:has(:focus-visible){outline-color:var(--color-white)}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:block{display:block}.sm\:grid-cols-\[1fr_auto\]{grid-template-columns:1fr auto}.sm\:grid-cols-\[12rem_1fr\]{grid-template-columns:12rem 1fr}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-\[1fr_auto\]{grid-template-columns:1fr auto}.md\:grid-cols-\[11rem_1fr\]{grid-template-columns:11rem 1fr}}@media (width>=64rem){.lg\:sticky{position:sticky}.lg\:top-0{top:0}.lg\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\:grid{display:grid}.lg\:h-dvh{height:100dvh}.lg\:grid-cols-\[15rem_1fr\]{grid-template-columns:15rem 1fr}.lg\:flex-col{flex-direction:column}.lg\:gap-y-3{row-gap:calc(var(--spacing) * 3)}.lg\:border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.lg\:py-8{padding-block:calc(var(--spacing) * 8)}.lg\:pt-10{padding-top:calc(var(--spacing) * 10)}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#fbf9f4;--surface:#f3eee2;--fg:#1b2c45;--muted:#56607a;--line:#ddd5c3;--primary:#9a4a14;--primary-strong:#7c380a;--on-primary:#fff;--primary-soft:#f7e3cd;--ring:#2f6fd0;--stitch:#d0761b}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#111c2e;--surface:#17263d;--fg:#edf1f7;--muted:#a9b6ca;--line:#2c3f5c;--primary:#f0b06c;--primary-strong:#f7c892;--on-primary:#1a1206;--primary-soft:#3a2a1c;--ring:#8ab8ff;--stitch:#d0761b}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}.denim{background:repeating-linear-gradient(115deg,#ffffff0f 0 1px,#0000 1px 4px),#2d4a73;border-block-end:3px dashed #e8913a}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root"><div class="lg:grid lg:grid-cols-[15rem_1fr]"><aside class="border-line bg-surface px-6 py-4 lg:sticky lg:top-0 lg:h-dvh lg:border-e lg:py-8"><p class="inline-block rotate-[-2deg] rounded-sm bg-[#9a4a14] px-4 py-2 text-2xl font-extrabold text-white outline-2 -outline-offset-5 outline-dashed outline-[#f2c89a]">جينز</p><p class="mt-3 text-sm text-muted">طقم زراير لـ React، نسخة ١</p><nav aria-label="أقسام الصفحة" class="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-semibold lg:mt-8 lg:flex-col lg:gap-y-3"><a class="hover:text-primary" href="#try">جرّب بنفسك</a><a class="hover:text-primary" href="#all">الـ ١٢ تركيبة</a><a class="hover:text-primary" href="#link">لينك بشكل زرار</a><a class="hover:text-primary" href="#props">الخواص</a></nav></aside><main class="min-w-0"><section id="try" aria-labelledby="try-h" class="denim text-white"><div class="mx-auto grid max-w-4xl items-center gap-x-10 px-6 pt-8 sm:grid-cols-[1fr_auto] lg:pt-10"><div class="pb-8"><h1 id="try-h" class="text-4xl leading-tight font-extrabold sm:text-5xl">زرار واحد، ١٢ شكل</h1><p class="mt-3 max-w-md text-lg text-[#dbe5f1]">أربع أشكال في تلات مقاسات، زي كارت الزراير عند الخردواتي. اختار، وانسخ السطر.</p><div class="mt-6 grid gap-3"><fieldset class="flex flex-wrap items-center gap-2"><legend class="float-start w-16 font-bold">الشكل</legend><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="solid" checked="" name="variant">solid</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="soft" name="variant">soft</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="outline" name="variant">outline</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="ghost" name="variant">ghost</label></fieldset><fieldset class="flex flex-wrap items-center gap-2"><legend class="float-start w-16 font-bold">المقاس</legend><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="sm" name="size">sm</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="md" name="size">md</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="lg" checked="" name="size">lg</label></fieldset><fieldset class="flex flex-wrap items-center gap-2"><legend class="float-start w-16 font-bold">الحالة</legend><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="عادي" checked="" name="state">عادي</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="مقفول" name="state">مقفول</label><label class="cursor-pointer rounded-sm border border-dashed border-[#f0b06c] px-3 py-1 has-checked:border-solid has-checked:bg-[#f0b06c] has-checked:font-bold has-checked:text-[#14233a] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"><input class="sr-only" type="radio" value="بيحمّل" name="state">بيحمّل</label></fieldset></div></div><img alt="كارت خردوات متخيّط عليه ١٢ زرار: أربع صفوف، وكل صف تلات مقاسات" width="400" height="500" class="hidden h-auto w-72 self-end sm:block" src="public/images/card.svg"></div></section><div class="mx-auto max-w-4xl space-y-14 px-6 pb-16"><div class="grid items-center gap-4 border-b-2 border-dashed border-stitch py-6 sm:grid-cols-[12rem_1fr]"><div class="flex h-16 items-center"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-12 px-6 text-lg" data-test="live">احجز</button></div><pre dir="ltr" class="overflow-x-auto bg-fg p-4 text-bg" tabindex="0" role="region" aria-label="كود الزرار ده"><code>&lt;Button size="lg"&gt;احجز&lt;/Button&gt;</code></pre></div><section id="all" aria-labelledby="all-h"><h2 id="all-h" class="text-3xl font-extrabold">الـ ١٢ تركيبة</h2><p class="mt-2 text-muted">مرّر الماوس، ودوس، وامشي عليهم بـ Tab. كل حالة ليها شكل.</p><div class="mt-5 space-y-6"><div class="grid items-center gap-x-6 gap-y-3 border-t border-line pt-5 md:grid-cols-[11rem_1fr]"><div><h3 class="text-xl font-bold">solid</h3><p class="text-sm text-muted">الفعل الأساسي، واحد في الشاشة</p></div><div class="flex flex-wrap items-center gap-3" data-row="solid"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm">احجز sm</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">احجز md</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-12 px-6 text-lg">احجز lg</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4" disabled="">مقفول</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>بيحفظ</button></div></div><div class="grid items-center gap-x-6 gap-y-3 border-t border-line pt-5 md:grid-cols-[11rem_1fr]"><div><h3 class="text-xl font-bold">soft</h3><p class="text-sm text-muted">فعل تاني جنبه</p></div><div class="flex flex-wrap items-center gap-3" data-row="soft"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-8 px-3 text-sm">احجز sm</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4">احجز md</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-12 px-6 text-lg">احجز lg</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4" disabled="">مقفول</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>بيحفظ</button></div></div><div class="grid items-center gap-x-6 gap-y-3 border-t border-line pt-5 md:grid-cols-[11rem_1fr]"><div><h3 class="text-xl font-bold">outline</h3><p class="text-sm text-muted">اختيار مش مهم زيه</p></div><div class="flex flex-wrap items-center gap-3" data-row="outline"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-8 px-3 text-sm">احجز sm</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">احجز md</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg">احجز lg</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" disabled="">مقفول</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>بيحفظ</button></div></div><div class="grid items-center gap-x-6 gap-y-3 border-t border-line pt-5 md:grid-cols-[11rem_1fr]"><div><h3 class="text-xl font-bold">ghost</h3><p class="text-sm text-muted">جوه جدول أو قايمة</p></div><div class="flex flex-wrap items-center gap-3" data-row="ghost"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-8 px-3 text-sm">احجز sm</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">احجز md</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg">احجز lg</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" disabled="">مقفول</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>بيحفظ</button></div></div></div></section><section id="link" aria-labelledby="link-h" class="grid items-center gap-6 bg-primary-soft p-6 md:grid-cols-[1fr_auto]"><div><h2 id="link-h" class="text-3xl font-extrabold">لينك بشكل زرار</h2><p class="mt-2 max-w-lg">اللي بيودّيك صفحة تانية لينك، حتى لو شكله زرار. <code dir="ltr">asChild</code> بيدّي الشكل للـ <code dir="ltr">&lt;a&gt;</code> اللي جواه، ومفيش <code dir="ltr">&lt;button&gt;</code> خالص.</p></div><a href="#props" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg">شوف الخواص</a></section><section id="props" aria-labelledby="props-h"><h2 id="props-h" class="text-3xl font-extrabold">الخواص</h2><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="جدول الخواص"><table class="w-full min-w-xl border-t-2 border-fg"><thead><tr class="text-sm text-muted"><th scope="col" class="py-2 pe-4 text-start font-semibold">الاسم</th><th scope="col" class="py-2 pe-4 text-start font-semibold">القيم</th><th scope="col" class="py-2 pe-4 text-start font-semibold">الافتراضي</th><th scope="col" class="py-2 pe-4 text-start font-semibold">بيعمل إيه</th></tr></thead><tbody><tr class="border-t border-line align-top"><th scope="row" class="py-3 pe-4 text-start"><code>variant</code></th><td class="py-3 pe-4"><code dir="ltr" class="text-sm">solid | soft | outline | ghost</code></td><td class="py-3 pe-4"><code dir="ltr">solid</code></td><td class="py-3">الشكل</td></tr><tr class="border-t border-line align-top"><th scope="row" class="py-3 pe-4 text-start"><code>size</code></th><td class="py-3 pe-4"><code dir="ltr" class="text-sm">sm | md | lg</code></td><td class="py-3 pe-4"><code dir="ltr">md</code></td><td class="py-3">الطول: ٣٢ أو ٤٠ أو ٤٨ بكسل</td></tr><tr class="border-t border-line align-top"><th scope="row" class="py-3 pe-4 text-start"><code>loading</code></th><td class="py-3 pe-4"><code dir="ltr" class="text-sm">boolean</code></td><td class="py-3 pe-4"><code dir="ltr">false</code></td><td class="py-3">دايرة بتلف، والزرار بيتقفل</td></tr><tr class="border-t border-line align-top"><th scope="row" class="py-3 pe-4 text-start"><code>disabled</code></th><td class="py-3 pe-4"><code dir="ltr" class="text-sm">boolean</code></td><td class="py-3 pe-4"><code dir="ltr">false</code></td><td class="py-3">مقفول</td></tr><tr class="border-t border-line align-top"><th scope="row" class="py-3 pe-4 text-start"><code>asChild</code></th><td class="py-3 pe-4"><code dir="ltr" class="text-sm">boolean</code></td><td class="py-3 pe-4"><code dir="ltr">false</code></td><td class="py-3">الشكل يروح للعنصر اللي جواه</td></tr><tr class="border-t border-line align-top"><th scope="row" class="py-3 pe-4 text-start"><code>className</code></th><td class="py-3 pe-4"><code dir="ltr" class="text-sm">string</code></td><td class="py-3 pe-4">مفيش</td><td class="py-3">بيكسب على الافتراضي</td></tr></tbody></table></div></section></div></main></div></div>
</body>
</html>
~~~

المعاينة دي الصفحة بعد ما React رسمها، من غير JavaScript: الاختيارات اللي فوق مش هتغيّر الزرار هنا. الـ hover والـ focus شغالين. عندك شغّلها بـ [[npm run dev]].

**هتشوف إيه:** كارت خردوات على قماش جينز، وجنبه تلات صفوف اختيارات. اختار شكل ومقاس وحالة: الزرار اللي تحت بيتغيّر، والسطر اللي تنسخه بيتغيّر معاه. وتحتهم الأربع أشكال، كل واحد بتلات مقاسات، ومقفول، وبيحمّل.

**الكلاسات في ملف لوحده:** ‏[[button-variants.ts]] مفيهوش JSX، فـ Node يقدر يختبره مباشرة: Node 24 بيقرا TypeScript من غير build، بس مبيقراش JSX.

**الحالات:** ‏[[hover:]] و [[active:]] جوه كل variant لأن لونهم مختلف، و [[focus-visible:outline-3]] و [[disabled:opacity-50]] في المشترك لأنهم واحد.

**[[loading]] بيعمل ٣ حاجات:** ‏[[disabled]] (ميتداسش مرتين)، و [[aria-busy]] (قارئ الشاشة يعرف إنه شغال، ومنها شكل الماوس بـ [[aria-busy:cursor-progress]])، ودايرة بتلف بـ [[animate-spin]] وبتقف عند اللي مقفّل الحركة بـ [[motion-reduce:]].

**[[type="button"]] مكتوبة:** الزرار جوه فورم من غيرها بيبعت الفورم. ومكتوبة قبل [[{...props}]]، فاللي عايز [[type="submit"]] يبعتها وتكسب.

**[[asChild]] و [[Slot]]:** ‏[[<Button asChild><a href="#props">…</a></Button>]] مبيعملش [[<button>]] خالص: [[Slot]] من radix بيحط الكلاسات والـ props على الابن اللي جواه. فالنتيجة [[<a>]] حقيقي (بيفتح في tab جديدة، ومحرك البحث بيشوفه لينك) بشكل الزرار، ومن غير ما تكرر الكلاسات.

**اختبار التعارض:** لكل تركيبة من الـ ١٢، ‏[[cn(buttonVariants(...), "px-1 h-20")]] لازم يطلّع padding واحد وطول واحد. جرّبت أكتب [[p-6]] بدل [[px-6]] في [[lg]]: وقع ٤ اختبارات (كل الـ [[lg]])، لأن [[px-1]] مبتشيلش [[p-6]]، والزرار كان هيفضل عنده padding من فوق ومن تحت.

~~~text npm test
✔ solid sm + px-1 h-20
✔ solid md + px-1 h-20
✔ solid lg + px-1 h-20
✔ soft sm + px-1 h-20
✔ soft md + px-1 h-20
✔ soft lg + px-1 h-20
✔ outline sm + px-1 h-20
✔ outline md + px-1 h-20
✔ outline lg + px-1 h-20
✔ ghost sm + px-1 h-20
✔ ghost md + px-1 h-20
✔ ghost lg + px-1 h-20
ℹ tests 12
ℹ pass 12
ℹ fail 0
~~~

| اللي اتقاس في Chrome 159 | الرقم |
|---|---|
| الطول: [[sm]] و [[md]] و [[lg]] | 32 و 40 و 48 |
| [[loading]] | [[disabled = true]] و [[aria-busy="true"]] و [[cursor: progress]] |
| [[asChild]] | عنصر [[A]] رابطه [[#props]] وطوله 48، وعدد الـ [[button]] في القسم صفر |
| hover على [[solid]] | من [[rgb(154, 74, 20)]] لـ [[rgb(124, 56, 10)]] |
| Tab | حلقة [[3px solid]] بعيدة [[2px]] |
| [[npm run build]] | الـ CSS ‏15.52 kB، والـ JS ‏260.91 kB (81.92 مضغوط) |

و axe صفر مشاكل في الوضعين، ومفيش كلام تباينه أقل من 4.5 غير الزراير المقفولة، ودي مستثناة في القواعد.` },
        { lvl: "متوسط",
          dir: "pricing-data",
          t: R`صفحة أسعار من بيانات`,
          pic: "pricing-data",
          what: R`«صندوق الغيط» اشتراك خضار متخيل: صندوق خشب كل أسبوع، بتلات مقاسات. الصفحة والرسومات والزرار جاهزين، وقسم الأسعار كله عليك، في تلات ملفات:
• [[src/plans.ts]]: ‏array فيها ٣ باقات (اسم، وسعر شهري وسنوي، ومميزات، وصورة، و [[highlighted]]).
• [[src/components/plan-card.tsx]]: كارت بـ cva و subgrid (درس [[subgrid]]): الصناديق مقاساتها مختلفة، ولازم تقعد على نفس الخط.
• [[src/components/pricing.tsx]]: ‏toggle شهري وسنوي، والكروت، وزرار الاشتراك بيفتح Dialog تأكيد.
بيجمع [[cva]] و [[Dialog]].`,
          tree: R`pricing-data/ | فولدر المشروع
  package.json | الأوامر والمكتبات بنسخها. جاهز
  index.html | صفحة شبه فاضية، React بيرسم جواها. جاهزة
  vite.config.ts | بيشغّل React و Tailwind. جاهز
  tsconfig.json | إعدادات TypeScript. جاهز
  .gitignore | اللي Git و Tailwind ميبصوش فيه. جاهز
  public/ | ملفات بتتنسخ زي ما هي
    favicon.svg | اللوجو، وأيقونة التاب
    images/ | الرسومات، جاهزة
      crate-one.svg | الصندوق الصغير، 212 × 160
      crate-home.svg | الوسط، 276 × 200
      crate-family.svg | الكبير، 340 × 252
      radish.svg | فجل
      carrot.svg | جزر
      lettuce.svg | خس
      tomato.svg | طماطم
      eggplant.svg | بتنجان
      cucumber.svg | خيار
      pepper.svg | فلفل
      onion.svg | بصل
  src/ | الكود
    main.tsx | أول ملف بيشتغل. جاهز
    App.tsx | الصفحة: الهيدر، ومكان الأسعار، وخضار الأسبوع. جاهزة
    index.css | التوكنز للوضعين. جاهز
    plans.ts | الباقات وأسعارها. انت اللي بتعمله | مش جوه المكوّن: اللي هيغيّر السعر بكرة ممكن ميكونش بيعرف React
    lib/ | دوال مش بترسم حاجة
      cn.ts | جاهزة
    components/ | المكوّنات
      button-variants.ts | جاهز، من مشروع «Button kit»
      button.tsx | جاهز، من نفس المشروع
      plan-card.tsx | إطار الكارت بس. انت اللي بتعمله | مبيعرفش حاجة عن الأسعار، فينفع لأي كروت لازم تتصف
      pricing.tsx | القسم كله. انت اللي بتعمله`,
          ready: R`الفولدر فيه كل حاجة ما عدا التلات ملفات بتوعك. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "ghet-box",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -p . && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "radix-ui": "1.10.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "3.7.3"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.3.5",
    "@types/react": "19.3.4",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.4.0",
    "tailwindcss": "4.3.5",
    "typescript": "7.1.2",
    "vite": "8.4.6"
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>صندوق الغيط: خضار الأسبوع</title>
  <meta name="description" content="صندوق خضار من الأرض لبابك كل أسبوع، بتلات مقاسات">
  <link rel="icon" href="/favicon.svg">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
~~~

~~~ts vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
~~~

~~~json tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
~~~

~~~text .gitignore
node_modules/
dist/
test-results/
playwright-report/
*.log
~~~

~~~tsx src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
~~~

~~~tsx src/App.tsx
import { Pricing } from "./components/pricing.tsx";

// ready, leave it as it is: the page around your <Pricing />
const week = [["radish", "فجل"], ["carrot", "جزر"], ["lettuce", "خس"], ["tomato", "طماطم"], ["eggplant", "بتنجان"], ["cucumber", "خيار"], ["pepper", "فلفل ألوان"], ["onion", "بصل"]];
const steps = [
  ["بيتقطف الفجر", "اللي في صندوقك كان في الأرض من كام ساعة، ومدخلش تلاجة."],
  ["بيوصلك الضهر", "على باب الشقة، ولو مش موجود نسيبه عند البواب."],
  ["وترجّع الصندوق الفاضي", "الأسبوع اللي بعده. الصندوق خشب وبيلف معانا."],
];

export default function App() {
  return (
    <>
      <header className="bg-field text-on-field">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
            <p className="flex items-center gap-2 text-xl font-extrabold"><img src="/favicon.svg" alt="" width={36} height={36} /> صندوق الغيط</p>
            <nav aria-label="أقسام الصفحة" className="flex gap-5 font-semibold">
              <a href="#plans" className="underline-offset-4 hover:underline">الصناديق</a>
              <a href="#week" className="underline-offset-4 hover:underline">الأسبوع ده</a>
              <a href="#how" className="underline-offset-4 hover:underline">بيوصل إزاي</a>
            </nav>
          </div>
          <h1 className="pt-4 text-3xl font-extrabold sm:text-5xl">خضار الأسبوع، من الأرض لبابك</h1>
          <p className="pt-2 pb-26 text-lg">صندوق خشب كل أسبوع فيه اللي طلع في موسمه. وقّفه أو غيّره وقت ما تحب.</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <div className="-mt-20 bg-bg p-4 sm:p-6"><Pricing /></div>

        <section id="week" aria-labelledby="week-h" className="py-12">
          <h2 id="week-h" className="text-2xl font-extrabold">في صناديق الأسبوع ده</h2>
          <ul className="mt-6 grid grid-cols-4 gap-x-2 gap-y-6 border-b-12 border-wood lg:grid-cols-8">
            {week.map(([file, name]) => (
              <li key={file} className="flex flex-col items-center justify-end gap-1">
                <span className="text-sm font-semibold sm:text-base">{name}</span>
                <img src={"/images/" + file + ".svg"} alt="" width={120} height={126} className="h-auto w-full max-w-24" />
              </li>
            ))}
          </ul>
        </section>

        <section id="how" aria-labelledby="how-h" className="pb-16">
          <h2 id="how-h" className="text-2xl font-extrabold">بيوصل إزاي</h2>
          <ol className="mt-4">
            {steps.map(([t, say], i) => (
              <li key={t} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]">
                <span aria-hidden="true" className="text-4xl font-extrabold text-primary">{(i + 1).toLocaleString("ar-EG")}</span>
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="col-start-2 text-muted md:col-start-3">{say}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="bg-field text-on-field">
        <p className="mx-auto max-w-6xl px-5 py-8">سؤال عن صندوقك؟ <bdi dir="ltr">+200000000000</bdi>، كل يوم من ٨ الصبح لـ ٨ بالليل.</p>
      </footer>
    </>
  );
}
~~~

~~~css src/index.css
@import "tailwindcss";

/* ready, leave it as it is. Use these names: bg-surface, text-primary, border-wood… */
@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-primary: var(--primary);
  --color-primary-strong: var(--primary-strong);
  --color-on-primary: var(--on-primary);
  --color-primary-soft: var(--primary-soft);
  --color-ring: var(--ring);
  --color-field: var(--field);
  --color-on-field: var(--on-field);
  --color-wood: var(--wood);
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
}

:root {
  color-scheme: light dark;
  --bg: #fdf4ee; --surface: #ffffff; --fg: #2a1a1e; --muted: #6d565b; --line: #e8d5cb;
  --primary: #b01e49; --primary-strong: #8b1337; --on-primary: #ffffff; --primary-soft: #fbdfe4; --ring: #1d6b3f;
  --field: #1d5a38; --on-field: #fdf4ee; --wood: #cf9450;
}
/* the dark theme gives the same names other values: no component changes */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1c1416; --surface: #2a1f22; --fg: #f7ecec; --muted: #c9b2b6; --line: #4b383d;
    --primary: #ff9cb4; --primary-strong: #ffc0cf; --on-primary: #33091a; --primary-soft: #451b2a; --ring: #8fe0ae;
    --field: #143d27; --on-field: #fdf4ee; --wood: #8f6433;
  }
}

body { background: var(--bg); color: var(--fg); font-family: var(--font-sans); }
~~~

~~~ts src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// join the classes, then let the LAST class of the same kind win (so className from outside beats the defaults)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
~~~

~~~ts src/components/button-variants.ts
import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  // shared: layout, focus ring, disabled, and the loading look (from aria-busy)
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors " +
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring " +
    "disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress",
  {
    variants: {
      variant: {
        solid: "bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85",
        soft: "bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35",
        outline: "border border-primary text-primary hover:bg-primary-soft active:bg-primary/25",
        ghost: "text-primary hover:bg-primary-soft active:bg-primary/25",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
~~~

~~~tsx src/components/button.tsx
import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn.ts";
import { buttonVariants, type ButtonVariantProps } from "./button-variants.ts";

type ButtonProps = ComponentProps<"button"> & ButtonVariantProps & {
  asChild?: boolean;     // true: no <button>; the classes go on the child (an <a> for example)
  loading?: boolean;
};

export function Button({ variant, size, asChild, loading, className, disabled, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (asChild) return <Slot.Root className={classes} {...props}>{children}</Slot.Root>;
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none" />}
      {children}
    </button>
  );
}
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 20C12 12 12 4 14 2c8 0 12 8 10 18zM24 20C22 10 26 2 34 2c2 4 0 12-10 18z" fill="#7fce7a"/><path d="M24 46c-2-5-16-7-16-18 0-8 7-11 16-11s16 3 16 11c0 11-14 13-16 18z" fill="#fff"/><path d="M24 46c-2-5-16-7-16-18 0-8 7-11 16-11s16 3 16 11c0 5-3 8-6 10H14" fill="#e0406b"/></svg>
~~~

~~~svg public/images/crate-one.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="64 92 212 160" width="212" height="160">
  <path d="M84 189.2h172v32.4h-172z" fill="#7d5128"/>
  <g transform="translate(128 214.4) rotate(0) scale(0.95)"><path d="M-44-20c-10-16-2-30 10-32-4-16 12-26 22-20 6-12 24-10 26 2 14-6 26 8 20 20 14 4 16 24 4 32C26-4-28-2-44-20z" fill="#5fb84a"/><path d="M-28-16c-8-14 2-26 12-26 0-12 14-16 20-8 10-6 22 4 18 14 10 4 8 18 0 22-14 6-38 8-50-2z" fill="#8fd267"/><path d="M0-6v-34M0-18l-14-12M0-14l14-12" stroke="#dff3c4" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(210 214.4) rotate(14) scale(0.95)"><path d="M-15-12c0-8-2-20-2-40 0-22 6-32 17-32s17 10 17 32c0 20-2 32-2 40C15-3 8 0 0 0s-15-3-15-12z" fill="#2c7a43"/><path d="M-6-14v-56M5-10v-60" stroke="#5da76b" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round"/></g>
  <g transform="translate(178 208.4) rotate(-4) scale(0.9)"><path transform="translate(0 -62) rotate(-24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(0) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M-19-58c2-14 36-14 38 0C19-34 8-10 0 0-8-10-19-34-19-58z" fill="#f0822b"/><path d="M-17-46h14M4-36h11M-12-24H-2" stroke="#c9601a" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(166 228.4) rotate(0) scale(0.8)"><path d="M0 0c-22 0-34-12-34-28s14-26 34-26 34 10 34 26S22 0 0 0z" fill="#e03b2a"/><path d="M-22-34c2-7 7-10 13-11" fill="none" stroke="#ff9a86" stroke-width="5" stroke-linecap="round"/><path d="m0-50-16-6 8 10-4 8 12-6 12 6-4-8 8-10zM0-50v-10" fill="#2f8a4a" stroke="#2f8a4a" stroke-width="3" stroke-linejoin="round"/></g>
  <g transform="translate(222 230.4) rotate(0) scale(0.7)"><path d="M0-2C-22-2-32-14-32-26s10-24 32-24c18 0 22 8 34 22-4 4-2 6-2 6C24-10 18-2 0-2z" fill="#f6d743"/><path d="M-18-30c2-6 7-10 13-11" fill="none" stroke="#fff3b0" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M80 203.3h180v12.5H80z" fill="#dca562"/><path d="M80 217.7h180v12.5H80z" fill="#cf9450"/><path d="M80 232.1h180v12.5H80z" fill="#dca562"/>
  <path d="M80 185.2h14v64.8h-14zM246 185.2h14v64.8h-14z" fill="#b57a39"/><g fill="#6b4320"><circle cx="87" cy="209.6" r="2.6"/><circle cx="87" cy="224.0" r="2.6"/><circle cx="87" cy="238.4" r="2.6"/><circle cx="253" cy="209.6" r="2.6"/><circle cx="253" cy="224.0" r="2.6"/><circle cx="253" cy="238.4" r="2.6"/></g>
</svg>
~~~

~~~svg public/images/crate-home.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="32 52 276 200" width="276" height="200">
  <path d="M49 164.0h242v45.0h-242z" fill="#7d5128"/>
  <g transform="translate(90 200.5) rotate(0) scale(1.15)"><path d="M-44-20c-10-16-2-30 10-32-4-16 12-26 22-20 6-12 24-10 26 2 14-6 26 8 20 20 14 4 16 24 4 32C26-4-28-2-44-20z" fill="#5fb84a"/><path d="M-28-16c-8-14 2-26 12-26 0-12 14-16 20-8 10-6 22 4 18 14 10 4 8 18 0 22-14 6-38 8-50-2z" fill="#8fd267"/><path d="M0-6v-34M0-18l-14-12M0-14l14-12" stroke="#dff3c4" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(254 200.5) rotate(14) scale(1.05)"><path d="M0 0c-16 0-18-20-16-46C-14-74-6-88 0-88s14 14 16 42C18-20 16 0 0 0z" fill="#f7c93c"/><path d="M-8-10v-62M0-6v-76M8-10v-62" stroke="#d99d14" stroke-width="3" stroke-dasharray="5 5"/><path d="M-4 0c-26-4-24-36-16-52 2 20 8 34 20 52zM4 0c26-4 24-36 16-52-2 20-8 34-20 52z" fill="#46a95c"/></g>
  <g transform="translate(222 196.5) rotate(-4) scale(1.1)"><path d="M-15-12c0-8-2-20-2-40 0-22 6-32 17-32s17 10 17 32c0 20-2 32-2 40C15-3 8 0 0 0s-15-3-15-12z" fill="#2c7a43"/><path d="M-6-14v-56M5-10v-60" stroke="#5da76b" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round"/></g>
  <g transform="translate(148 192.5) rotate(-10) scale(1.05)"><path transform="translate(0 -62) rotate(-24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(0) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M-19-58c2-14 36-14 38 0C19-34 8-10 0 0-8-10-19-34-19-58z" fill="#f0822b"/><path d="M-17-46h14M4-36h11M-12-24H-2" stroke="#c9601a" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(188 196.5) rotate(6) scale(1.05)"><path transform="translate(0 -44) rotate(-28) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -44) rotate(26) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -44) rotate(0) scale(1.2)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M0 0c-4-6-26-10-26-30 0-14 12-20 26-20s26 6 26 20C26-10 4-6 0 0z" fill="#d02a57"/><path d="M-13-10C-6-5-3-4 0 0c3-4 6-5 13-10-8 3-18 3-26 0z" fill="#fff"/><path d="M-16-32c0-6 4-10 9-11" fill="none" stroke="#f48aa6" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(112 218.5) rotate(0) scale(0.95)"><path d="M0 0c-22 0-34-12-34-28s14-26 34-26 34 10 34 26S22 0 0 0z" fill="#e03b2a"/><path d="M-22-34c2-7 7-10 13-11" fill="none" stroke="#ff9a86" stroke-width="5" stroke-linecap="round"/><path d="m0-50-16-6 8 10-4 8 12-6 12 6-4-8 8-10zM0-50v-10" fill="#2f8a4a" stroke="#2f8a4a" stroke-width="3" stroke-linejoin="round"/></g>
  <g transform="translate(172 216.5) rotate(0) scale(0.95)"><path d="M0-4C-10 4-32-2-32-28s14-32 22-28c6-4 14-4 20 0 8-4 22 2 22 28S10 4 0-4z" fill="#f2b32a"/><path d="M-12-50c-6 14-6 32 0 44M12-50c6 14 6 32 0 44" fill="none" stroke="#cf8d12" stroke-width="3"/><path d="M-6-54c0-10 2-14 10-16l3 6c-4 2-4 5-3 10z" fill="#2f8a4a"/></g>
  <g transform="translate(236 218.5) rotate(0) scale(0.8)"><path d="M0 0c-24 0-34-12-34-26 0-18 20-20 30-40h8c10 20 30 22 30 40C34-12 24 0 0 0z" fill="#c9824a"/><path d="M0-62c-16 24-18 44 0 60M0-62c16 24 18 44 0 60" fill="none" stroke="#a5622f" stroke-width="3"/><path d="M-6 0h12l-2 5h-8z" fill="#e8d7b5"/></g>
  <path d="M45 185.2h250v18.0H45z" fill="#dca562"/><path d="M45 206.0h250v18.0H45z" fill="#cf9450"/><path d="M45 226.7h250v18.0H45z" fill="#dca562"/>
  <path d="M45 160.0h14v90.0h-14zM281 160.0h14v90.0h-14z" fill="#b57a39"/><g fill="#6b4320"><circle cx="52" cy="194.2" r="2.6"/><circle cx="52" cy="215.0" r="2.6"/><circle cx="52" cy="235.8" r="2.6"/><circle cx="288" cy="194.2" r="2.6"/><circle cx="288" cy="215.0" r="2.6"/><circle cx="288" cy="235.8" r="2.6"/></g>
</svg>
~~~

~~~svg public/images/crate-family.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 252" width="340" height="252">
  <path d="M14 138.8h312v57.6h-312z" fill="#7d5128"/>
  <g transform="translate(58 186.6) rotate(0) scale(1.35)"><path d="M-44-20c-10-16-2-30 10-32-4-16 12-26 22-20 6-12 24-10 26 2 14-6 26 8 20 20 14 4 16 24 4 32C26-4-28-2-44-20z" fill="#5fb84a"/><path d="M-28-16c-8-14 2-26 12-26 0-12 14-16 20-8 10-6 22 4 18 14 10 4 8 18 0 22-14 6-38 8-50-2z" fill="#8fd267"/><path d="M0-6v-34M0-18l-14-12M0-14l14-12" stroke="#dff3c4" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(294 186.6) rotate(16) scale(1.2)"><path d="M0 0c-16 0-18-20-16-46C-14-74-6-88 0-88s14 14 16 42C18-20 16 0 0 0z" fill="#f7c93c"/><path d="M-8-10v-62M0-6v-76M8-10v-62" stroke="#d99d14" stroke-width="3" stroke-dasharray="5 5"/><path d="M-4 0c-26-4-24-36-16-52 2 20 8 34 20 52zM4 0c26-4 24-36 16-52-2 20-8 34-20 52z" fill="#46a95c"/></g>
  <g transform="translate(258 180.6) rotate(2) scale(1.25)"><path d="M-15-12c0-8-2-20-2-40 0-22 6-32 17-32s17 10 17 32c0 20-2 32-2 40C15-3 8 0 0 0s-15-3-15-12z" fill="#2c7a43"/><path d="M-6-14v-56M5-10v-60" stroke="#5da76b" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round"/></g>
  <g transform="translate(216 182.6) rotate(-6) scale(1.25)"><path d="M0 0c-22 0-30-14-28-30 2-18 14-22 16-42h24c2 20 14 24 16 42C30-14 22 0 0 0z" fill="#4a2342"/><path d="M-18-26c0-10 6-16 9-24" fill="none" stroke="#8a5180" stroke-width="5" stroke-linecap="round"/><path d="M-15-66c4-10 26-10 30 0-4 4-8 0-10 8-4-6-6-6-10 0-2-8-6-4-10-8zM-3-72l2-14h6l-1 14z" fill="#2f8a4a"/></g>
  <g transform="translate(114 178.6) rotate(-12) scale(1.25)"><path transform="translate(0 -62) rotate(-24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(0) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M-19-58c2-14 36-14 38 0C19-34 8-10 0 0-8-10-19-34-19-58z" fill="#f0822b"/><path d="M-17-46h14M4-36h11M-12-24H-2" stroke="#c9601a" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(144 172.6) rotate(4) scale(1.2)"><path transform="translate(0 -62) rotate(-24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(0) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M-19-58c2-14 36-14 38 0C19-34 8-10 0 0-8-10-19-34-19-58z" fill="#f0822b"/><path d="M-17-46h14M4-36h11M-12-24H-2" stroke="#c9601a" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(178 180.6) rotate(4) scale(1.2)"><path transform="translate(0 -44) rotate(-28) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -44) rotate(26) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -44) rotate(0) scale(1.2)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M0 0c-4-6-26-10-26-30 0-14 12-20 26-20s26 6 26 20C26-10 4-6 0 0z" fill="#d02a57"/><path d="M-13-10C-6-5-3-4 0 0c3-4 6-5 13-10-8 3-18 3-26 0z" fill="#fff"/><path d="M-16-32c0-6 4-10 9-11" fill="none" stroke="#f48aa6" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(78 210.6) rotate(0) scale(1.05)"><path d="M0 0c-22 0-34-12-34-28s14-26 34-26 34 10 34 26S22 0 0 0z" fill="#e03b2a"/><path d="M-22-34c2-7 7-10 13-11" fill="none" stroke="#ff9a86" stroke-width="5" stroke-linecap="round"/><path d="m0-50-16-6 8 10-4 8 12-6 12 6-4-8 8-10zM0-50v-10" fill="#2f8a4a" stroke="#2f8a4a" stroke-width="3" stroke-linejoin="round"/></g>
  <g transform="translate(126 210.6) rotate(0) scale(0.95)"><path d="M0 0c-22 0-34-12-34-28s14-26 34-26 34 10 34 26S22 0 0 0z" fill="#e03b2a"/><path d="M-22-34c2-7 7-10 13-11" fill="none" stroke="#ff9a86" stroke-width="5" stroke-linecap="round"/><path d="m0-50-16-6 8 10-4 8 12-6 12 6-4-8 8-10zM0-50v-10" fill="#2f8a4a" stroke="#2f8a4a" stroke-width="3" stroke-linejoin="round"/></g>
  <g transform="translate(178 212.6) rotate(0) scale(1)"><path d="M-34-20c0-18 16-30 34-28 20 0 36 10 34 28C34-4 18 0 0 0s-34-4-34-20z" fill="#d9ad6c"/><g fill="#a97b3e"><circle cx="-14" cy="-26" r="3"/><circle cx="8" cy="-34" r="3"/><circle cx="16" cy="-16" r="3"/><circle cx="-4" cy="-12" r="2.5"/></g></g>
  <g transform="translate(232 208.6) rotate(0) scale(1.05)"><path d="M0-4C-10 4-32-2-32-28s14-32 22-28c6-4 14-4 20 0 8-4 22 2 22 28S10 4 0-4z" fill="#f2b32a"/><path d="M-12-50c-6 14-6 32 0 44M12-50c6 14 6 32 0 44" fill="none" stroke="#cf8d12" stroke-width="3"/><path d="M-6-54c0-10 2-14 10-16l3 6c-4 2-4 5-3 10z" fill="#2f8a4a"/></g>
  <g transform="translate(286 208.6) rotate(0) scale(0.9)"><path d="M0-2C-22-2-32-14-32-26s10-24 32-24c18 0 22 8 34 22-4 4-2 6-2 6C24-10 18-2 0-2z" fill="#f6d743"/><path d="M-18-30c2-6 7-10 13-11" fill="none" stroke="#fff3b0" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M10 167.1h320v23.6H10z" fill="#dca562"/><path d="M10 194.2h320v23.6H10z" fill="#cf9450"/><path d="M10 221.4h320v23.6H10z" fill="#dca562"/>
  <path d="M10 134.8h14v115.2h-14zM316 134.8h14v115.2h-14z" fill="#b57a39"/><g fill="#6b4320"><circle cx="17" cy="178.8" r="2.6"/><circle cx="17" cy="206.0" r="2.6"/><circle cx="17" cy="233.2" r="2.6"/><circle cx="323" cy="178.8" r="2.6"/><circle cx="323" cy="206.0" r="2.6"/><circle cx="323" cy="233.2" r="2.6"/></g>
</svg>
~~~

~~~svg public/images/radish.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path transform="translate(0 -44) rotate(-28) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -44) rotate(26) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -44) rotate(0) scale(1.2)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M0 0c-4-6-26-10-26-30 0-14 12-20 26-20s26 6 26 20C26-10 4-6 0 0z" fill="#d02a57"/><path d="M-13-10C-6-5-3-4 0 0c3-4 6-5 13-10-8 3-18 3-26 0z" fill="#fff"/><path d="M-16-32c0-6 4-10 9-11" fill="none" stroke="#f48aa6" stroke-width="4" stroke-linecap="round"/></svg>
~~~

~~~svg public/images/carrot.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path transform="translate(0 -62) rotate(-24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(24) scale(0.8)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#2f8a4a"/><path transform="translate(0 -62) rotate(0) scale(1)" d="M0 0C-14-12-15-34 0-50 15-34 14-12 0 0z" fill="#46a95c"/><path d="M-19-58c2-14 36-14 38 0C19-34 8-10 0 0-8-10-19-34-19-58z" fill="#f0822b"/><path d="M-17-46h14M4-36h11M-12-24H-2" stroke="#c9601a" stroke-width="3" stroke-linecap="round"/></svg>
~~~

~~~svg public/images/lettuce.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path d="M-44-20c-10-16-2-30 10-32-4-16 12-26 22-20 6-12 24-10 26 2 14-6 26 8 20 20 14 4 16 24 4 32C26-4-28-2-44-20z" fill="#5fb84a"/><path d="M-28-16c-8-14 2-26 12-26 0-12 14-16 20-8 10-6 22 4 18 14 10 4 8 18 0 22-14 6-38 8-50-2z" fill="#8fd267"/><path d="M0-6v-34M0-18l-14-12M0-14l14-12" stroke="#dff3c4" stroke-width="4" stroke-linecap="round"/></svg>
~~~

~~~svg public/images/tomato.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path d="M0 0c-22 0-34-12-34-28s14-26 34-26 34 10 34 26S22 0 0 0z" fill="#e03b2a"/><path d="M-22-34c2-7 7-10 13-11" fill="none" stroke="#ff9a86" stroke-width="5" stroke-linecap="round"/><path d="m0-50-16-6 8 10-4 8 12-6 12 6-4-8 8-10zM0-50v-10" fill="#2f8a4a" stroke="#2f8a4a" stroke-width="3" stroke-linejoin="round"/></svg>
~~~

~~~svg public/images/eggplant.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path d="M0 0c-22 0-30-14-28-30 2-18 14-22 16-42h24c2 20 14 24 16 42C30-14 22 0 0 0z" fill="#4a2342"/><path d="M-18-26c0-10 6-16 9-24" fill="none" stroke="#8a5180" stroke-width="5" stroke-linecap="round"/><path d="M-15-66c4-10 26-10 30 0-4 4-8 0-10 8-4-6-6-6-10 0-2-8-6-4-10-8zM-3-72l2-14h6l-1 14z" fill="#2f8a4a"/></svg>
~~~

~~~svg public/images/cucumber.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path d="M-15-12c0-8-2-20-2-40 0-22 6-32 17-32s17 10 17 32c0 20-2 32-2 40C15-3 8 0 0 0s-15-3-15-12z" fill="#2c7a43"/><path d="M-6-14v-56M5-10v-60" stroke="#5da76b" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round"/></svg>
~~~

~~~svg public/images/pepper.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path d="M0-4C-10 4-32-2-32-28s14-32 22-28c6-4 14-4 20 0 8-4 22 2 22 28S10 4 0-4z" fill="#f2b32a"/><path d="M-12-50c-6 14-6 32 0 44M12-50c6 14 6 32 0 44" fill="none" stroke="#cf8d12" stroke-width="3"/><path d="M-6-54c0-10 2-14 10-16l3 6c-4 2-4 5-3 10z" fill="#2f8a4a"/></svg>
~~~

~~~svg public/images/onion.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -118 120 126" width="120" height="126"><path d="M0 0c-24 0-34-12-34-26 0-18 20-20 30-40h8c10 20 30 22 30 40C34-12 24 0 0 0z" fill="#c9824a"/><path d="M0-62c-16 24-18 44 0 60M0-62c16 24 18 44 0 60" fill="none" stroke="#a5622f" stroke-width="3"/><path d="M-6 0h12l-2 5h-8z" fill="#e8d7b5"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[pricing-data.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node 24 أو أحدث ([[node -v]]).

**٢. نزّل المكتبات، واعمل ملفاتك.** [[npm install]] بيقرا [[package.json]] وينزّل اللي مكتوب فيه جوه [[node_modules]]. مرة واحدة بس:

~~~powershell
cd pricing-data
npm install
ni src/plans.ts, src/components/plan-card.tsx, src/components/pricing.tsx
code .
~~~

~~~bash
cd pricing-data
npm install
touch src/plans.ts src/components/plan-card.tsx src/components/pricing.tsx
code .
~~~

**٣. البيانات الأول.** اكتب [[plans.ts]]، وبعدها [[pricing.tsx]] بيلف عليها ويطلّع الأسامي بس. شغّل [[npm run dev]] وافتح [[http://localhost:5173]].

**٤. بعدها الكارت:** ‏[[grid]] عادي من غير subgrid، وبص على الصناديق والزراير: كل كارت ماشي بدماغه. وبعدها ضيف [[row-span-5]] و [[grid-rows-subgrid]].

**٥. الـ toggle، وبعده الـ Dialog آخر حاجة.**`,
          done: R`تغيير الـ array بس بيغيّر الصفحة كلها (زوّد باقة رابعة وشوف)، والصناديق والأسعار والزراير كل صف على خط واحد، والـ Dialog بيرجّع الـ focus للزرار اللي فتحه، ومفيش scroll أفقي على 360.`,
          sol: R`~~~ts src/plans.ts
// the whole price section comes from here: change this array and the page changes
export type Plan = { id: string; name: string; who: string; image: string; w: number; h: number; monthly: number; yearly: number; features: string[]; highlighted?: boolean };

export const plans: Plan[] = [
  { id: "one", name: "الصغير", who: "٤ كيلو، لفرد", image: "/images/crate-one.svg", w: 212, h: 160, monthly: 480, yearly: 4800, features: ["٥ أصناف", "توصيل يوم التلات"] },
  { id: "home", name: "الوسط", who: "٨ كيلو، لاتنين أو تلاتة", image: "/images/crate-home.svg", w: 276, h: 200, monthly: 820, yearly: 8200, features: ["٨ أصناف", "تختار صنفين بنفسك", "توصيل التلات أو الجمعة"], highlighted: true },
  { id: "family", name: "الكبير", who: "١٤ كيلو، لعيلة", image: "/images/crate-family.svg", w: 340, h: 252, monthly: 1350, yearly: 13500, features: ["١٢ صنف", "تختار ٤ أصناف"] },
];
~~~

~~~tsx src/components/plan-card.tsx
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.ts";

// a card is 5 rows of the parent grid (subgrid): crate, name, price, features, button. They line up across the cards
const card = cva("row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6", {
  variants: {
    highlighted: {
      true: "border-primary bg-primary-soft",
      false: "border-wood bg-surface",
    },
  },
  defaultVariants: { highlighted: false },
});

export function PlanCard({ highlighted, className, children }: { highlighted?: boolean; className?: string; children: ReactNode }) {
  return <li className={cn(card({ highlighted }), className)}>{children}</li>;
}
~~~

~~~tsx src/components/pricing.tsx
import { useState } from "react";
import { Dialog } from "radix-ui";
import { plans } from "../plans.ts";
import { Button } from "./button.tsx";
import { PlanCard } from "./plan-card.tsx";

const money = (n: number) => n.toLocaleString("ar-EG") + " ج";

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="plans" aria-labelledby="plans-h">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="plans-h" className="text-2xl font-extrabold">اختار صندوقك</h2>
        <fieldset className="flex border-2 border-primary">
          <legend className="sr-only">طريقة الدفع</legend>
          {[["monthly", "شهري"], ["yearly", "سنوي"]].map(([v, label]) => (
            <label key={v} className="cursor-pointer px-5 py-1.5 font-bold text-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
              <input type="radio" name="period" value={v} className="sr-only" checked={yearly === (v === "yearly")} onChange={() => setYearly(v === "yearly")} />
              {label}
            </label>
          ))}
        </fieldset>
      </div>

      <ul className="mt-5 grid gap-x-5 gap-y-6 md:grid-cols-3">
        {plans.map(p => (
          <PlanCard key={p.id} highlighted={p.highlighted}>
            <img src={p.image} alt="" width={p.w} height={p.h} className="mx-auto h-auto max-w-full self-end" />
            <div>
              <h3 className="text-2xl font-extrabold">{p.name}</h3>
              <p className="text-muted">{p.who}</p>
            </div>
            <p className="text-4xl font-extrabold text-primary">{money(yearly ? p.yearly : p.monthly)} <span className="text-base font-normal text-muted">/ {yearly ? "سنة" : "شهر"}</span></p>
            <ul className="space-y-1 border-t border-line pt-3">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <Button className="self-end" size="lg" variant={p.highlighted ? "solid" : "outline"}>اشترك في {p.name}</Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60" />
                <Dialog.Content className="fixed inset-x-0 top-1/2 z-50 mx-auto w-[min(28rem,calc(100vw-2rem))] -translate-y-1/2 space-y-4 border-t-8 border-primary bg-surface p-6 text-fg shadow-2xl">
                  <img src={p.image} alt="" width={p.w} height={p.h} className="h-28 w-auto" />
                  <Dialog.Title className="text-2xl font-extrabold">تأكيد الاشتراك</Dialog.Title>
                  <Dialog.Description className="text-muted">الصندوق {p.name}، {money(yearly ? p.yearly : p.monthly)} {yearly ? "في السنة" : "في الشهر"}. أول توصيلة يوم التلات الجاي.</Dialog.Description>
                  <div className="flex gap-3">
                    <Dialog.Close asChild><Button>أكّد</Button></Dialog.Close>
                    <Dialog.Close asChild><Button variant="ghost">رجوع</Button></Dialog.Close>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </PlanCard>
        ))}
      </ul>
    </section>
  );
}
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صندوق الغيط: خضار الأسبوع</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-6xl:72rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-normal:400;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:.5rem;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.inset-0{inset:0}.inset-x-0{inset-inline:0}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-span-5{grid-row:span 5/span 5}.mx-auto{margin-inline:auto}.-mt-20{margin-top:calc(var(--spacing) * -20)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.inline-flex{display:inline-flex}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-28{height:calc(var(--spacing) * 28)}.h-auto{height:auto}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-auto{width:auto}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.max-w-24{max-width:calc(var(--spacing) * 24)}.max-w-full{max-width:100%}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.cursor-pointer{cursor:pointer}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.grid-cols-\[3\.5rem_1fr\]{grid-template-columns:3.5rem 1fr}.grid-rows-subgrid{grid-template-rows:subgrid}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-baseline{align-items:baseline}.items-center{align-items:center}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-5{gap:calc(var(--spacing) * 5)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-x-5{column-gap:calc(var(--spacing) * 5)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.gap-y-6{row-gap:calc(var(--spacing) * 6)}.self-end{align-self:flex-end}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-8{border-top-style:var(--tw-border-style);border-top-width:8px}.border-b-12{border-bottom-style:var(--tw-border-style);border-bottom-width:12px}.border-current{border-color:currentColor}.border-line{border-color:var(--line)}.border-primary{border-color:var(--primary)}.border-wood{border-color:var(--wood)}.border-e-transparent{border-inline-end-color:#0000}.bg-bg{background-color:var(--bg)}.bg-black\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-field{background-color:var(--field)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1\.5{padding-block:calc(var(--spacing) * 1.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-8{padding-block:calc(var(--spacing) * 8)}.py-12{padding-block:calc(var(--spacing) * 12)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pb-16{padding-bottom:calc(var(--spacing) * 16)}.pb-26{padding-bottom:calc(var(--spacing) * 26)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-on-field{color:var(--on-field)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.underline-offset-4{text-underline-offset:4px}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.hover\:underline:hover{text-decoration-line:underline}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.has-checked\:bg-primary:has(:checked){background-color:var(--primary)}.has-checked\:text-on-primary:has(:checked){color:var(--on-primary)}.has-focus-visible\:outline-3:has(:focus-visible){outline-style:var(--tw-outline-style);outline-width:3px}.has-focus-visible\:outline-offset-2:has(:focus-visible){outline-offset:2px}.has-focus-visible\:outline-ring:has(:focus-visible){outline-color:var(--ring)}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:p-6{padding:calc(var(--spacing) * 6)}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.sm\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}}@media (width>=48rem){.md\:col-start-3{grid-column-start:3}.md\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\:grid-cols-\[3\.5rem_16rem_1fr\]{grid-template-columns:3.5rem 16rem 1fr}}@media (width>=64rem){.lg\:grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#fdf4ee;--surface:#fff;--fg:#2a1a1e;--muted:#6d565b;--line:#e8d5cb;--primary:#b01e49;--primary-strong:#8b1337;--on-primary:#fff;--primary-soft:#fbdfe4;--ring:#1d6b3f;--field:#1d5a38;--on-field:#fdf4ee;--wood:#cf9450}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#1c1416;--surface:#2a1f22;--fg:#f7ecec;--muted:#c9b2b6;--line:#4b383d;--primary:#ff9cb4;--primary-strong:#ffc0cf;--on-primary:#33091a;--primary-soft:#451b2a;--ring:#8fe0ae;--field:#143d27;--on-field:#fdf4ee;--wood:#8f6433}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root"><header class="bg-field text-on-field"><div class="mx-auto max-w-6xl px-5"><div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4"><p class="flex items-center gap-2 text-xl font-extrabold"><img alt="" width="36" height="36" src="public/favicon.svg"> صندوق الغيط</p><nav aria-label="أقسام الصفحة" class="flex gap-5 font-semibold"><a href="#plans" class="underline-offset-4 hover:underline">الصناديق</a><a href="#week" class="underline-offset-4 hover:underline">الأسبوع ده</a><a href="#how" class="underline-offset-4 hover:underline">بيوصل إزاي</a></nav></div><h1 class="pt-4 text-3xl font-extrabold sm:text-5xl">خضار الأسبوع، من الأرض لبابك</h1><p class="pt-2 pb-26 text-lg">صندوق خشب كل أسبوع فيه اللي طلع في موسمه. وقّفه أو غيّره وقت ما تحب.</p></div></header><main class="mx-auto max-w-6xl px-5"><div class="-mt-20 bg-bg p-4 sm:p-6"><section id="plans" aria-labelledby="plans-h"><div class="flex flex-wrap items-center justify-between gap-4"><h2 id="plans-h" class="text-2xl font-extrabold">اختار صندوقك</h2><fieldset class="flex border-2 border-primary"><legend class="sr-only">طريقة الدفع</legend><label class="cursor-pointer px-5 py-1.5 font-bold text-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"><input class="sr-only" type="radio" value="monthly" checked="" name="period">شهري</label><label class="cursor-pointer px-5 py-1.5 font-bold text-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"><input class="sr-only" type="radio" value="yearly" name="period">سنوي</label></fieldset></div><ul class="mt-5 grid gap-x-5 gap-y-6 md:grid-cols-3"><li class="row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6 border-wood bg-surface"><img alt="" width="212" height="160" class="mx-auto h-auto max-w-full self-end" src="public/images/crate-one.svg"><div><h3 class="text-2xl font-extrabold">الصغير</h3><p class="text-muted">٤ كيلو، لفرد</p></div><p class="text-4xl font-extrabold text-primary">٤٨٠ ج <span class="text-base font-normal text-muted">/ شهر</span></p><ul class="space-y-1 border-t border-line pt-3"><li>٥ أصناف</li><li>توصيل يوم التلات</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg self-end" aria-haspopup="dialog" aria-expanded="false" data-state="closed">اشترك في الصغير</button></li><li class="row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6 border-primary bg-primary-soft"><img alt="" width="276" height="200" class="mx-auto h-auto max-w-full self-end" src="public/images/crate-home.svg"><div><h3 class="text-2xl font-extrabold">الوسط</h3><p class="text-muted">٨ كيلو، لاتنين أو تلاتة</p></div><p class="text-4xl font-extrabold text-primary">٨٢٠ ج <span class="text-base font-normal text-muted">/ شهر</span></p><ul class="space-y-1 border-t border-line pt-3"><li>٨ أصناف</li><li>تختار صنفين بنفسك</li><li>توصيل التلات أو الجمعة</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-12 px-6 text-lg self-end" aria-haspopup="dialog" aria-expanded="false" data-state="closed">اشترك في الوسط</button></li><li class="row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6 border-wood bg-surface"><img alt="" width="340" height="252" class="mx-auto h-auto max-w-full self-end" src="public/images/crate-family.svg"><div><h3 class="text-2xl font-extrabold">الكبير</h3><p class="text-muted">١٤ كيلو، لعيلة</p></div><p class="text-4xl font-extrabold text-primary">١٬٣٥٠ ج <span class="text-base font-normal text-muted">/ شهر</span></p><ul class="space-y-1 border-t border-line pt-3"><li>١٢ صنف</li><li>تختار ٤ أصناف</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg self-end" aria-haspopup="dialog" aria-expanded="false" data-state="closed">اشترك في الكبير</button></li></ul></section></div><section id="week" aria-labelledby="week-h" class="py-12"><h2 id="week-h" class="text-2xl font-extrabold">في صناديق الأسبوع ده</h2><ul class="mt-6 grid grid-cols-4 gap-x-2 gap-y-6 border-b-12 border-wood lg:grid-cols-8"><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">فجل</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/radish.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">جزر</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/carrot.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">خس</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/lettuce.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">طماطم</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/tomato.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">بتنجان</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/eggplant.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">خيار</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/cucumber.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">فلفل ألوان</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/pepper.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">بصل</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/onion.svg"></li></ul></section><section id="how" aria-labelledby="how-h" class="pb-16"><h2 id="how-h" class="text-2xl font-extrabold">بيوصل إزاي</h2><ol class="mt-4"><li class="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]"><span aria-hidden="true" class="text-4xl font-extrabold text-primary">١</span><h3 class="text-xl font-bold">بيتقطف الفجر</h3><p class="col-start-2 text-muted md:col-start-3">اللي في صندوقك كان في الأرض من كام ساعة، ومدخلش تلاجة.</p></li><li class="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]"><span aria-hidden="true" class="text-4xl font-extrabold text-primary">٢</span><h3 class="text-xl font-bold">بيوصلك الضهر</h3><p class="col-start-2 text-muted md:col-start-3">على باب الشقة، ولو مش موجود نسيبه عند البواب.</p></li><li class="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]"><span aria-hidden="true" class="text-4xl font-extrabold text-primary">٣</span><h3 class="text-xl font-bold">وترجّع الصندوق الفاضي</h3><p class="col-start-2 text-muted md:col-start-3">الأسبوع اللي بعده. الصندوق خشب وبيلف معانا.</p></li></ol></section></main><footer class="bg-field text-on-field"><p class="mx-auto max-w-6xl px-5 py-8">سؤال عن صندوقك؟ <bdi dir="ltr">+200000000000</bdi>، كل يوم من ٨ الصبح لـ ٨ بالليل.</p></footer></div>
</body>
</html>
~~~

ولما تدوس «اشترك في الوسط»:

~~~view 560 560 dialog.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صندوق الغيط: خضار الأسبوع</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-6xl:72rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-normal:400;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:.5rem;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.inset-0{inset:0}.inset-x-0{inset-inline:0}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.col-start-2{grid-column-start:2}.row-span-5{grid-row:span 5/span 5}.mx-auto{margin-inline:auto}.-mt-20{margin-top:calc(var(--spacing) * -20)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.flex{display:flex}.grid{display:grid}.inline-flex{display:inline-flex}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-28{height:calc(var(--spacing) * 28)}.h-auto{height:auto}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-auto{width:auto}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.max-w-24{max-width:calc(var(--spacing) * 24)}.max-w-full{max-width:100%}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.cursor-pointer{cursor:pointer}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.grid-cols-\[3\.5rem_1fr\]{grid-template-columns:3.5rem 1fr}.grid-rows-subgrid{grid-template-rows:subgrid}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-baseline{align-items:baseline}.items-center{align-items:center}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-5{gap:calc(var(--spacing) * 5)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-x-5{column-gap:calc(var(--spacing) * 5)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.gap-y-6{row-gap:calc(var(--spacing) * 6)}.self-end{align-self:flex-end}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-8{border-top-style:var(--tw-border-style);border-top-width:8px}.border-b-12{border-bottom-style:var(--tw-border-style);border-bottom-width:12px}.border-current{border-color:currentColor}.border-line{border-color:var(--line)}.border-primary{border-color:var(--primary)}.border-wood{border-color:var(--wood)}.border-e-transparent{border-inline-end-color:#0000}.bg-bg{background-color:var(--bg)}.bg-black\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-field{background-color:var(--field)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.p-4{padding:calc(var(--spacing) * 4)}.p-6{padding:calc(var(--spacing) * 6)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1\.5{padding-block:calc(var(--spacing) * 1.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-8{padding-block:calc(var(--spacing) * 8)}.py-12{padding-block:calc(var(--spacing) * 12)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pb-16{padding-bottom:calc(var(--spacing) * 16)}.pb-26{padding-bottom:calc(var(--spacing) * 26)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-on-field{color:var(--on-field)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.underline-offset-4{text-underline-offset:4px}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.hover\:underline:hover{text-decoration-line:underline}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.has-checked\:bg-primary:has(:checked){background-color:var(--primary)}.has-checked\:text-on-primary:has(:checked){color:var(--on-primary)}.has-focus-visible\:outline-3:has(:focus-visible){outline-style:var(--tw-outline-style);outline-width:3px}.has-focus-visible\:outline-offset-2:has(:focus-visible){outline-offset:2px}.has-focus-visible\:outline-ring:has(:focus-visible){outline-color:var(--ring)}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:p-6{padding:calc(var(--spacing) * 6)}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.sm\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}}@media (width>=48rem){.md\:col-start-3{grid-column-start:3}.md\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\:grid-cols-\[3\.5rem_16rem_1fr\]{grid-template-columns:3.5rem 16rem 1fr}}@media (width>=64rem){.lg\:grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#fdf4ee;--surface:#fff;--fg:#2a1a1e;--muted:#6d565b;--line:#e8d5cb;--primary:#b01e49;--primary-strong:#8b1337;--on-primary:#fff;--primary-soft:#fbdfe4;--ring:#1d6b3f;--field:#1d5a38;--on-field:#fdf4ee;--wood:#cf9450}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#1c1416;--surface:#2a1f22;--fg:#f7ecec;--muted:#c9b2b6;--line:#4b383d;--primary:#ff9cb4;--primary-strong:#ffc0cf;--on-primary:#33091a;--primary-soft:#451b2a;--ring:#8fe0ae;--field:#143d27;--on-field:#fdf4ee;--wood:#8f6433}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root" data-aria-hidden="true" aria-hidden="true"><header class="bg-field text-on-field"><div class="mx-auto max-w-6xl px-5"><div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4"><p class="flex items-center gap-2 text-xl font-extrabold"><img alt="" width="36" height="36" src="public/favicon.svg"> صندوق الغيط</p><nav aria-label="أقسام الصفحة" class="flex gap-5 font-semibold"><a href="#plans" class="underline-offset-4 hover:underline">الصناديق</a><a href="#week" class="underline-offset-4 hover:underline">الأسبوع ده</a><a href="#how" class="underline-offset-4 hover:underline">بيوصل إزاي</a></nav></div><h1 class="pt-4 text-3xl font-extrabold sm:text-5xl">خضار الأسبوع، من الأرض لبابك</h1><p class="pt-2 pb-26 text-lg">صندوق خشب كل أسبوع فيه اللي طلع في موسمه. وقّفه أو غيّره وقت ما تحب.</p></div></header><main class="mx-auto max-w-6xl px-5"><div class="-mt-20 bg-bg p-4 sm:p-6"><section id="plans" aria-labelledby="plans-h"><div class="flex flex-wrap items-center justify-between gap-4"><h2 id="plans-h" class="text-2xl font-extrabold">اختار صندوقك</h2><fieldset class="flex border-2 border-primary"><legend class="sr-only">طريقة الدفع</legend><label class="cursor-pointer px-5 py-1.5 font-bold text-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"><input class="sr-only" type="radio" value="monthly" checked="" name="period">شهري</label><label class="cursor-pointer px-5 py-1.5 font-bold text-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"><input class="sr-only" type="radio" value="yearly" name="period">سنوي</label></fieldset></div><ul class="mt-5 grid gap-x-5 gap-y-6 md:grid-cols-3"><li class="row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6 border-wood bg-surface"><img alt="" width="212" height="160" class="mx-auto h-auto max-w-full self-end" src="public/images/crate-one.svg"><div><h3 class="text-2xl font-extrabold">الصغير</h3><p class="text-muted">٤ كيلو، لفرد</p></div><p class="text-4xl font-extrabold text-primary">٤٨٠ ج <span class="text-base font-normal text-muted">/ شهر</span></p><ul class="space-y-1 border-t border-line pt-3"><li>٥ أصناف</li><li>توصيل يوم التلات</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg self-end" aria-haspopup="dialog" aria-expanded="false" data-state="closed">اشترك في الصغير</button></li><li class="row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6 border-primary bg-primary-soft"><img alt="" width="276" height="200" class="mx-auto h-auto max-w-full self-end" src="public/images/crate-home.svg"><div><h3 class="text-2xl font-extrabold">الوسط</h3><p class="text-muted">٨ كيلو، لاتنين أو تلاتة</p></div><p class="text-4xl font-extrabold text-primary">٨٢٠ ج <span class="text-base font-normal text-muted">/ شهر</span></p><ul class="space-y-1 border-t border-line pt-3"><li>٨ أصناف</li><li>تختار صنفين بنفسك</li><li>توصيل التلات أو الجمعة</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-12 px-6 text-lg self-end" aria-haspopup="dialog" aria-expanded="true" data-state="open" aria-controls="radix-_r_3_">اشترك في الوسط</button></li><li class="row-span-5 grid grid-rows-subgrid gap-y-4 border-t-8 p-6 border-wood bg-surface"><img alt="" width="340" height="252" class="mx-auto h-auto max-w-full self-end" src="public/images/crate-family.svg"><div><h3 class="text-2xl font-extrabold">الكبير</h3><p class="text-muted">١٤ كيلو، لعيلة</p></div><p class="text-4xl font-extrabold text-primary">١٬٣٥٠ ج <span class="text-base font-normal text-muted">/ شهر</span></p><ul class="space-y-1 border-t border-line pt-3"><li>١٢ صنف</li><li>تختار ٤ أصناف</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-12 px-6 text-lg self-end" aria-haspopup="dialog" aria-expanded="false" data-state="closed">اشترك في الكبير</button></li></ul></section></div><section id="week" aria-labelledby="week-h" class="py-12"><h2 id="week-h" class="text-2xl font-extrabold">في صناديق الأسبوع ده</h2><ul class="mt-6 grid grid-cols-4 gap-x-2 gap-y-6 border-b-12 border-wood lg:grid-cols-8"><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">فجل</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/radish.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">جزر</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/carrot.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">خس</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/lettuce.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">طماطم</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/tomato.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">بتنجان</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/eggplant.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">خيار</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/cucumber.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">فلفل ألوان</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/pepper.svg"></li><li class="flex flex-col items-center justify-end gap-1"><span class="text-sm font-semibold sm:text-base">بصل</span><img alt="" width="120" height="126" class="h-auto w-full max-w-24" src="public/images/onion.svg"></li></ul></section><section id="how" aria-labelledby="how-h" class="pb-16"><h2 id="how-h" class="text-2xl font-extrabold">بيوصل إزاي</h2><ol class="mt-4"><li class="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]"><span aria-hidden="true" class="text-4xl font-extrabold text-primary">١</span><h3 class="text-xl font-bold">بيتقطف الفجر</h3><p class="col-start-2 text-muted md:col-start-3">اللي في صندوقك كان في الأرض من كام ساعة، ومدخلش تلاجة.</p></li><li class="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]"><span aria-hidden="true" class="text-4xl font-extrabold text-primary">٢</span><h3 class="text-xl font-bold">بيوصلك الضهر</h3><p class="col-start-2 text-muted md:col-start-3">على باب الشقة، ولو مش موجود نسيبه عند البواب.</p></li><li class="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 md:grid-cols-[3.5rem_16rem_1fr]"><span aria-hidden="true" class="text-4xl font-extrabold text-primary">٣</span><h3 class="text-xl font-bold">وترجّع الصندوق الفاضي</h3><p class="col-start-2 text-muted md:col-start-3">الأسبوع اللي بعده. الصندوق خشب وبيلف معانا.</p></li></ol></section></main><footer class="bg-field text-on-field"><p class="mx-auto max-w-6xl px-5 py-8">سؤال عن صندوقك؟ <bdi dir="ltr">+200000000000</bdi>، كل يوم من ٨ الصبح لـ ٨ بالليل.</p></footer></div>
<span data-radix-focus-guard="" tabindex="0" style="outline: none; opacity: 0; position: fixed; pointer-events: none;"></span>
<div data-state="open" class="fixed inset-0 z-40 bg-black/60" data-aria-hidden="true" aria-hidden="true" style="pointer-events: auto;"></div>
<div role="dialog" id="radix-_r_3_" data-state="open" class="fixed inset-x-0 top-1/2 z-50 mx-auto w-[min(28rem,calc(100vw-2rem))] -translate-y-1/2 space-y-4 border-t-8 border-primary bg-surface p-6 text-fg shadow-2xl" tabindex="-1" aria-labelledby="radix-_r_2_" aria-describedby="radix-_r_6_" style="pointer-events: auto;"><img alt="" width="276" height="200" class="h-28 w-auto" src="public/images/crate-home.svg"><h2 id="radix-_r_2_" class="text-2xl font-extrabold">تأكيد الاشتراك</h2><p id="radix-_r_6_" class="text-muted">الصندوق الوسط، ٨٢٠ ج في الشهر. أول توصيلة يوم التلات الجاي.</p><div class="flex gap-3"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">أكّد</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">رجوع</button></div></div>
<span data-radix-focus-guard="" tabindex="0" style="outline: none; opacity: 0; position: fixed; pointer-events: none;"></span>
</body>
</html>
~~~

المعاينتين دول الصفحة بعد ما React رسمها، من غير JavaScript، فالزراير هنا مبتفتحش. عندك شغّلها بـ [[npm run dev]].

**هتشوف إيه:** تلات صناديق خشب، كل واحد أكبر من اللي قبله، وكلهم قاعدين على نفس الخط. «الوسط» خلفيته وردي وزراره مليان. «سنوي» بيغيّر الأسعار، و «اشترك» بيفتح صندوق تأكيد فيه الاسم والسعر.

**القسم كله من [[plans.ts]]:** الـ JSX بيلف على الـ array ([[plans.map]]). زوّدت باقة رابعة في الـ array بس، والصفحة بقت ٤ كروت.

**الكارت بـ cva و subgrid:** ‏[[highlighted]] ‏variant فيه [[true]] و [[false]] (‏cva بيقبل boolean). و [[row-span-5 grid grid-rows-subgrid]] معناها إن الكارت مبيعملش صفوف لنفسه، بيستخدم ٥ صفوف من الأب: الصورة، والاسم، والسعر، والمميزات، والزرار. و [[self-end]] على الصورة بتقعّدها في آخر صفها.

**«شهري / سنوي»:** ‏radio buttons حقيقية [[sr-only]] جوه labels، فالأسهم بتشتغل بينهم من الكيبورد. والشكل من [[has-checked:bg-primary]] على الـ label، والحلقة من [[has-focus-visible:]].

**الـ Dialog من radix:** ‏[[Dialog.Trigger asChild]] بيخلي زرارنا هو اللي بيفتح. و radix بيعمل الصعب: الـ focus بيدخل الـ Dialog ومبيخرجش منه بالـ Tab، و Escape بيقفل، والـ focus بيرجع للزرار اللي فتحه، و [[Dialog.Title]] بيبقى اسم الـ dialog لقارئ الشاشة. والتوسيط: [[fixed inset-x-0 mx-auto]] بعرض محدد، من غير [[translate]] أفقي، فبيشتغل في rtl و ltr من غير ما تعمل حساب الاتجاه.

| بداية كل جزء من فوق، على 1200 | الصغير | الوسط | الكبير |
|---|---|---|---|
| بـ subgrid: الاسم | 541 | 541 | 541 |
| بـ subgrid: السعر | 613 | 613 | 613 |
| بـ subgrid: المميزات | 670 | 670 | 670 |
| من غيره: الاسم | 498 | 524 | 544 |
| من غيره: السعر | 583 | 596 | 618 |
| من غيره: المميزات | 654 | 653 | 677 |

| اللي اتقاس في Chrome 159 | الناتج |
|---|---|
| «الصغير» شهري، وسنوي | «٤٨٠ ج / شهر»، و «٤٬٨٠٠ ج / سنة» |
| الـ Dialog وانت على سنوي | «الصندوق الوسط، ٨٬٢٠٠ ج في السنة» |
| نصه، على 360 و 1200 | 180 و 600، يعني نص الشاشة بالظبط |
| Tab أربع مرات جواه | رجوع، أكّد، رجوع، أكّد |
| بعد Escape | الـ focus على «اشترك في الوسط» |
| [[scrollWidth]] على 360 | 360 |

و axe صفر مشاكل والـ Dialog مفتوح ومقفول، في الوضعين. ومفيش كلام تباينه أقل من 4.5.` },
        { lvl: "كبير",
          dir: "ui-kit",
          t: R`مكتبة مكونات صغيرة بصفحة توثيق`,
          pic: "ui-kit",
          what: R`«نسيج» مكتبة مكوّنات لشاشات المحلات: ست قطع React، بوضعين (فاتح وغامق) واتجاهين (عربي وإنجليزي). موقع التوثيق جاهز: قايمة على الجنب، ومثال شغال لكل قطعة، وكوده، وجدول خواصه، وفوق شاشة صغيرة فيها الستة مع بعض. والمكتبة نفسها عليك:
• [[src/components/ui/]]: ‏Button و Badge و Card و Input و Dialog و Sheet. الأشكال بـ [[cva]]، والدمج بـ [[cn]]، والألوان من التوكنز بس، والاتجاه بـ utilities منطقية ([[end-0]] مش [[left-0]]).
• [[tests/cn-badge.test.ts]]: اختبارات [[cn]] وأشكال الـ Badge.
• [[e2e/ui.spec.ts]]: ‏Playwright بيجرّب الـ Dialog والـ Sheet في متصفح حقيقي، و axe بيفحص الصفحة في الوضعين.
• [[CHANGELOG.md]]: إيه اللي نزل في أول نسخة.
المشروع بيجمع الوحدة دي مع وحدة Tailwind.`,
          tree: R`ui-kit/ | فولدر المشروع
  package.json | الأوامر والمكتبات بنسخها. جاهز | [[npm test]] فيها نوعين اختبار ورا بعض
  index.html | صفحة شبه فاضية، React بيرسم جواها. جاهزة
  vite.config.ts | بيشغّل React و Tailwind. جاهز
  playwright.config.ts | بيبني الموقع ويشغّله لوحده قبل اختبارات المتصفح. جاهز
  tsconfig.json | إعدادات TypeScript. جاهز
  .gitignore | اللي Git و Tailwind ميبصوش فيه. جاهز
  CHANGELOG.md | تاريخ النسخ. انت اللي بتعمله | اللي بيستخدم المكتبة بيقراه قبل ما ينزّل نسخة جديدة
  public/ | ملفات بتتنسخ زي ما هي
    favicon.svg | حتة القماش الصغيرة: أيقونة التاب والشعار
    images/ | الصور، جاهزة
      cloth.svg | القماش اللي فوق
  src/ | الكود
    main.tsx | أول ملف بيشتغل. جاهز
    index.css | التوكنز للوضعين. جاهز
    App.tsx | إطار التوثيق: القايمة والقماش وزراير الوضع واللغة. جاهز
    lib/ | دوال مش بترسم حاجة
      cn.ts | جاهزة، نفس بتاعة المشاريع اللي فاتت
    components/ | المكوّنات
      ui/ | المكتبة نفسها. انت اللي بتعملها | لوحدها عشان تتنقل لأي مشروع تاني بالنسخ، ومفيش ملف فيها بيستورد حاجة من docs
        button-variants.ts | جدول كلاسات الزرار
        button.tsx | الزرار
        badge-variants.ts | جدول كلاسات الشارة
        badge.tsx | الشارة
        card.tsx | الكارت وعنوانه وكلامه
        input.tsx | الخانة باسمها وتلميحها وغلطتها
        dialog.tsx | النافذة اللي في النص
        sheet.tsx | النافذة اللي على الحرف
    docs/ | موقع التوثيق. جاهز | بيستخدم المكتبة زي ما أي مشروع هيستخدمها
      say.ts | بيختار العربي أو الإنجليزي
      parts.tsx | القسم والمثال وجدول الخواص
      examples.tsx | أمثلة الست قطع
  tests/ | اختبارات سريعة من غير متصفح
    button.test.ts | اختبار التعارض من مشروع Button kit. جاهز
    cn-badge.test.ts | انت اللي بتعمله
  e2e/ | اختبارات في متصفح حقيقي | e2e يعني end to end: من أول الضغطة لآخر النتيجة
    ui.spec.ts | انت اللي بتعمله`,
          ready: R`الفولدر فيه كل حاجة ما عدا فولدر [[src/components/ui]] وملفين الاختبار و [[CHANGELOG.md]]. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "nasig-ui",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -p . && vite build",
    "preview": "vite preview",
    "test": "node --test && playwright test"
  },
  "dependencies": {
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "radix-ui": "1.10.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "3.7.3"
  },
  "devDependencies": {
    "@axe-core/playwright": "4.14.1",
    "@playwright/test": "1.66.1",
    "@tailwindcss/vite": "4.3.5",
    "@types/react": "19.3.4",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.4.0",
    "tailwindcss": "4.3.5",
    "typescript": "7.1.2",
    "vite": "8.4.6"
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نسيج: مكتبة مكوّنات</title>
  <meta name="description" content="ست مكوّنات React بوضعين واتجاهين">
  <link rel="icon" href="/favicon.svg">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
~~~

~~~ts vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
~~~

~~~ts playwright.config.ts
import { defineConfig } from "@playwright/test";

// builds the docs, serves them, and runs the browser tests against them (Chrome installed on the machine)
const port = Number(process.env.PORT ?? 4173);
const url = "http://127.0.0.1:" + port;
export default defineConfig({
  testDir: "e2e",
  use: { baseURL: url, channel: "chrome" },
  webServer: { command: "npm run build && npx vite preview --host 127.0.0.1 --port " + port + " --strictPort", url },
});
~~~

~~~json tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
~~~

~~~text .gitignore
node_modules/
dist/
test-results/
playwright-report/
*.log
~~~

~~~tsx src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
~~~

~~~tsx src/App.tsx
import { useEffect, useState } from "react";
import { Button } from "./components/ui/button.tsx";
import { Examples } from "./docs/examples.tsx";
import { Lang } from "./docs/say.ts";

// ready, leave it as it is: the frame of the docs (the side list, the cloth, the two switches)
const list = ["Button", "Badge", "Card", "Input", "Dialog", "Sheet"];

export default function App() {
  const [dark, setDark] = useState(false);
  const [en, setEn] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => { document.documentElement.dir = en ? "ltr" : "rtl"; document.documentElement.lang = en ? "en" : "ar"; }, [en]);

  return (
    <Lang value={en}>
      <div className="lg:grid lg:grid-cols-[16rem_1fr]">
        <aside className="border-line bg-surface px-6 py-5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-e lg:py-8">
          <p className="flex items-center gap-3 text-2xl font-extrabold"><img src="/favicon.svg" alt="" width={40} height={40} />{en ? "Nasig" : "نسيج"}</p>
          <nav aria-label={en ? "Components" : "المكوّنات"} className="mt-4 lg:mt-8">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1">
              {[["use", en ? "All together" : "الستة مع بعض"], ...list.map(n => [n.toLowerCase(), n])].map(([id, name]) => (
                <li key={id}><a href={"#" + id} className="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">{name}</a></li>
              ))}
            </ul>
          </nav>
          <p className="mt-auto hidden text-sm text-muted lg:block">{en ? "Version" : "نسخة"} <span dir="ltr">0.1.0</span></p>
        </aside>

        <main className="min-w-0">
          <header className="relative">
            <img src="/images/cloth.svg" alt="" width={960} height={300} className="h-56 w-full object-cover sm:h-64" />
            <div className="mx-auto -mt-20 max-w-4xl px-6">
              <div className="relative flex flex-wrap items-end justify-between gap-4 bg-bg p-6 pb-8">
                <div>
                  <h1 className="text-4xl font-extrabold sm:text-5xl">{en ? "Six pieces, one cloth" : "ست قطع من قماشة واحدة"}</h1>
                  <p className="mt-2 text-lg text-muted">{en ? "React components for shop screens, in two themes and two directions." : "مكوّنات React لشاشات المحلات، بوضعين واتجاهين."}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" aria-pressed={dark} onClick={() => setDark(d => !d)}>{en ? "Dark mode" : "الوضع الغامق"}</Button>
                  <Button variant="outline" size="sm" lang={en ? "ar" : "en"} onClick={() => setEn(e => !e)}>{en ? "عربي" : "English"}</Button>
                </div>
              </div>
            </div>
          </header>
          <div className="mx-auto max-w-4xl px-6 pb-10"><Examples /></div>
        </main>
      </div>
    </Lang>
  );
}
~~~

~~~css src/index.css
@import "tailwindcss";

/* the names every component uses. A colour is written in this file only, once for light and once for dark */
@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-primary: var(--primary);
  --color-primary-strong: var(--primary-strong);
  --color-on-primary: var(--on-primary);
  --color-primary-soft: var(--primary-soft);
  --color-ok: var(--ok);
  --color-ok-soft: var(--ok-soft);
  --color-warn: var(--warn);
  --color-warn-soft: var(--warn-soft);
  --color-danger: var(--danger);
  --color-danger-soft: var(--danger-soft);
  --color-ring: var(--ring);
  --color-canvas: var(--canvas);
  --color-code: var(--code);
  --color-on-code: var(--on-code);
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
}

:root {
  color-scheme: light;
  --bg: #fbf9f4; --surface: #fffefa; --fg: #1d2321; --muted: #5b625e; --line: #ddd7c9;
  --primary: #17594a; --primary-strong: #0f4438; --on-primary: #ffffff; --primary-soft: #dcebe4; --ok: #33691e;
  --ok-soft: #e2efd6; --warn: #875400; --warn-soft: #fbe8bf; --danger: #a3362a; --danger-soft: #f8ddd8;
  --ring: #d06a00; --canvas: #efebdf; --code: #1d2321; --on-code: #f3efe4;
}
[data-theme="dark"] {
  color-scheme: dark;
  --bg: #141817; --surface: #1c2220; --fg: #efece4; --muted: #a9b0aa; --line: #36403c;
  --primary: #8fd3bd; --primary-strong: #b3e4d4; --on-primary: #0c211b; --primary-soft: #1f4238; --ok: #b0d98f;
  --ok-soft: #2b421b; --warn: #f0c566; --warn-soft: #48340c; --danger: #f5a497; --danger-soft: #56211a;
  --ring: #ffb35c; --canvas: #0e1110; --code: #0a0c0b; --on-code: #e8e4d9;
}

body { background: var(--bg); color: var(--fg); font-family: var(--font-sans); }
~~~

~~~ts src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// join the classes, then let the LAST class of the same kind win (so className from outside beats the defaults)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
~~~

~~~ts src/docs/say.ts
import { createContext, useContext } from "react";

// ready, leave it as it is. The docs in two languages: say("احجز", "Book") gives the one the page is in now
export const Lang = createContext(false);          // true = English
export function useSay() {
  const en = useContext(Lang);
  return (ar: string, english: string) => (en ? english : ar);
}
~~~

~~~tsx src/docs/parts.tsx
import type { ReactNode } from "react";
import { useSay } from "./say.ts";

// ready, leave it as it is. The three pieces every component is explained with
export function Section({ id, title, lead, children }: { id: string; title: string; lead: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id + "-h"} className="scroll-mt-6 border-t border-line pt-10 pb-12">
      <h2 id={id + "-h"} className="text-3xl font-extrabold">{title}</h2>
      <p className="mt-1 max-w-xl text-lg text-muted">{lead}</p>
      {children}
    </section>
  );
}
// the live component, and under it the code that makes it
export function Demo({ name, code, children }: { name: string; code: string; children: ReactNode }) {
  const say = useSay();
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-line">
      <div className="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6">{children}</div>
      <pre dir="ltr" className="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabIndex={0} role="region" aria-label={say("كود ", "Code of ") + name}><code>{code}</code></pre>
    </div>
  );
}
export function Props({ name, rows }: { name: string; rows: [string, string, string][] }) {
  const say = useSay();
  return (
    <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label={say("خواص ", "Props of ") + name}>
      <table className="w-full min-w-lg text-start">
        <thead><tr className="border-b-2 border-fg text-sm">{[say("الخاصية", "Prop"), say("القيم", "Values"), say("بتعمل إيه", "What it does")].map(h => <th key={h} scope="col" className="py-2 pe-4 text-start">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([prop, values, does]) => (
            <tr key={prop} className="border-b border-line align-top">
              <th scope="row" className="py-2.5 pe-4 text-start"><code>{prop}</code></th>
              <td className="py-2.5 pe-4 text-sm"><code dir="ltr">{values}</code></td>
              <td className="py-2.5 text-muted">{does}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
~~~

~~~tsx src/docs/examples.tsx
import { Badge } from "../components/ui/badge.tsx";
import { Button } from "../components/ui/button.tsx";
import { Card, CardText, CardTitle } from "../components/ui/card.tsx";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "../components/ui/dialog.tsx";
import { Input } from "../components/ui/input.tsx";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "../components/ui/sheet.tsx";
import { Demo, Props, Section } from "./parts.tsx";
import { useSay } from "./say.ts";

export function Examples() {
  const say = useSay();
  const className = ["className", "string", say("بيكسب على الافتراضي", "Beats the defaults")] as [string, string, string];
  return (
    <>
      <section id="use" aria-labelledby="use-h" className="scroll-mt-6 pb-12">
        <h2 id="use-h" className="text-3xl font-extrabold">{say("الستة مع بعض", "All together")}</h2>
        <div className="mt-5 grid gap-6 rounded-xl bg-canvas p-6 md:grid-cols-[1.4fr_1fr]">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>{say("طلب ٢٠٤١", "Order 2041")}</CardTitle>
              <Badge tone="warn">{say("بيتجهّز", "Packing")}</Badge>
            </div>
            <ul className="divide-y divide-line">
              {[[say("كتان خام، ٣ متر", "Raw linen, 3 m"), say("٥٤٠ ج", "EGP 540")], [say("قطن مقلّم، مترين", "Striped cotton, 2 m"), say("٢٦٠ ج", "EGP 260")]].map(([a, b]) => (
                <li key={a} className="flex justify-between gap-4 py-2"><span>{a}</span><b>{b}</b></li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button>{say("ابعت الفاتورة", "Send the bill")}</Button>
              <Dialog>
                <DialogTrigger asChild><Button variant="ghost">{say("الغي الطلب", "Cancel order")}</Button></DialogTrigger>
                <DialogContent title={say("تلغي طلب ٢٠٤١؟", "Cancel order 2041?")} description={say("القماش هيرجع الرف، والعميل هياخد رسالة.", "The cloth goes back to the shelf and the client gets a message.")}>
                  <div className="flex gap-3">
                    <DialogClose asChild><Button>{say("الغيه", "Cancel it")}</Button></DialogClose>
                    <DialogClose asChild><Button variant="ghost">{say("سيبه", "Keep it")}</Button></DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </Card>
          <div className="space-y-4">
            <Input label={say("كود الخصم", "Discount code")} hint={say("مكتوب على ضهر الفاتورة", "On the back of your bill")} />
            <Button variant="soft" className="w-full">{say("طبّق الخصم", "Apply")}</Button>
          </div>
        </div>
      </section>

      <Section id="button" title="Button" lead={say("أربع أشكال وتلات مقاسات. المليان مرة واحدة في الشاشة.", "Four looks, three sizes. One solid button per screen.")}>
        <Demo name="Button" code={'<Button variant="soft" size="lg">احجز</Button>\n<Button loading>بيحفظ</Button>\n<Button asChild><a href="#card">لينك</a></Button>'}>
          <Button>{say("مليان", "Solid")}</Button>
          <Button variant="soft">{say("فاتح", "Soft")}</Button>
          <Button variant="outline">{say("بحد", "Outline")}</Button>
          <Button variant="ghost">{say("شفاف", "Ghost")}</Button>
          <Button size="sm">{say("صغير", "Small")}</Button>
          <Button size="lg">{say("كبير", "Large")}</Button>
          <Button loading>{say("بيحفظ", "Saving")}</Button>
          <Button disabled variant="outline">{say("مقفول", "Off")}</Button>
          <Button asChild variant="soft"><a href="#card">{say("لينك بشكل زرار", "A link")}</a></Button>
          <Button className="rounded-full" data-test="override">{say("مدوّر من برّه", "Round, from outside")}</Button>
        </Demo>
        <Props name="Button" rows={[["variant", "solid | soft | outline | ghost", say("الشكل", "The look")], ["size", "sm | md | lg", say("الطول: 32 أو 40 أو 48", "Height: 32, 40 or 48")], ["loading", "boolean", say("دايرة بتلف والزرار مقفول", "A spinner, and it is off")], ["asChild", "boolean", say("الشكل يروح للابن", "The look goes to the child")], className]} />
      </Section>

      <Section id="badge" title="Badge" lead={say("حالة في كلمة. اللون لوحده مش كفاية، الكلمة هي المعنى.", "A state in one word. Colour alone is not enough.")}>
        <Demo name="Badge" code={'<Badge tone="ok">اتسلّم</Badge>\n<Badge tone="danger" look="solid">اتلغى</Badge>'}>
          {(["soft", "solid"] as const).map(look => (
            <div key={look} className="flex w-full flex-wrap gap-2">
              <Badge look={look} tone="primary">{say("جديد", "New")}</Badge>
              <Badge look={look} tone="ok">{say("اتسلّم", "Delivered")}</Badge>
              <Badge look={look} tone="warn">{say("متأخر", "Late")}</Badge>
              <Badge look={look} tone="danger">{say("اتلغى", "Cancelled")}</Badge>
            </div>
          ))}
        </Demo>
        <Props name="Badge" rows={[["tone", "primary | ok | warn | danger", say("المعنى", "The meaning")], ["look", "soft | solid", say("فاتح أو مليان", "Light or full")], className]} />
      </Section>

      <Section id="card" title="Card" lead={say("إطار لحاجة واحدة: عنوان وكلام، وأي حاجة تانية جواه.", "A frame for one thing: a title, some text, anything else inside.")}>
        <Demo name="Card" code={'<Card>\n  <CardTitle>كتان خام</CardTitle>\n  <CardText>عرض ١٥٠ سم</CardText>\n</Card>'}>
          <Card className="w-full sm:w-64"><CardTitle>{say("كتان خام", "Raw linen")}</CardTitle><CardText>{say("عرض ١٥٠ سم، بينكمش في أول غسلة.", "150 cm wide, shrinks in the first wash.")}</CardText></Card>
          <Card className="w-full border-primary sm:w-64"><CardTitle>{say("قطن مقلّم", "Striped cotton")}</CardTitle><CardText>{say("حده ملوّن من className.", "Its border comes from className.")}</CardText></Card>
        </Demo>
        <Props name="Card" rows={[className, ["CardTitle", "h3", say("العنوان", "The title")], ["CardText", "p", say("الكلام الهادي", "Quiet text")]]} />
      </Section>

      <Section id="input" title="Input" lead={say("خانة باسمها وتلميحها وغلطتها، متوصّلين ببعض.", "A field wired to its label, its hint and its error.")}>
        <Demo name="Input" code={'<Input label="الإيميل" type="email" hint="هنبعتلك الفاتورة عليه" />\n<Input label="الموبايل" error="الرقم ناقص" />'}>
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <Input label={say("الإيميل", "Email")} type="email" autoComplete="email" hint={say("هنبعتلك الفاتورة عليه", "We send the bill to it")} />
            <Input label={say("الموبايل", "Phone")} type="tel" autoComplete="tel" defaultValue="0100" error={say("الرقم ناقص", "The number is too short")} />
          </div>
        </Demo>
        <Props name="Input" rows={[["label", "string", say("إجباري", "Required")], ["hint", "string", say("سطر تحت الخانة", "A line under the field")], ["error", "string", say("بيحل محل التلميح، والحد يحمر", "Takes the hint's place, red border")], className]} />
      </Section>

      <Section id="dialog" title="Dialog" lead={say("سؤال لازم يترد عليه قبل أي حاجة تانية.", "A question that needs an answer first.")}>
        <Demo name="Dialog" code={'<Dialog>\n  <DialogTrigger asChild><Button>امسح</Button></DialogTrigger>\n  <DialogContent title="تمسح الصورة؟">…</DialogContent>\n</Dialog>'}>
          <Dialog>
            <DialogTrigger asChild><Button variant="outline" data-test="open-dialog">{say("امسح الصورة", "Delete the photo")}</Button></DialogTrigger>
            <DialogContent title={say("تمسح الصورة؟", "Delete the photo?")} description={say("مش هتقدر ترجّعها بعد كده.", "You can't get it back.")}>
              <div className="flex gap-3">
                <DialogClose asChild><Button>{say("امسح", "Delete")}</Button></DialogClose>
                <DialogClose asChild><Button variant="ghost">{say("رجوع", "Back")}</Button></DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </Demo>
        <Props name="Dialog" rows={[["title", "string", say("إجباري، وقارئ الشاشة بيقوله", "Required, screen readers say it")], ["description", "string", say("سطر تحت العنوان", "A line under the title")], className]} />
      </Section>

      <Section id="sheet" title="Sheet" lead={say("نفس الـ Dialog، بس على حرف الشاشة: فلاتر أو تفاصيل.", "The same dialog on the edge of the screen: filters, details.")}>
        <Demo name="Sheet" code={'<Sheet>\n  <SheetTrigger asChild><Button>الفلاتر</Button></SheetTrigger>\n  <SheetContent title="فلاتر">…</SheetContent>\n</Sheet>'}>
          <Sheet>
            <SheetTrigger asChild><Button variant="outline" data-test="open-sheet">{say("الفلاتر", "Filters")}</Button></SheetTrigger>
            <SheetContent title={say("فلاتر القماش", "Cloth filters")}>
              <Input label={say("العرض بالسنتي", "Width in cm")} inputMode="numeric" />
              <SheetClose asChild><Button className="w-full">{say("طبّق", "Apply")}</Button></SheetClose>
            </SheetContent>
          </Sheet>
        </Demo>
        <Props name="Sheet" rows={[["title", "string", say("إجباري", "Required")], className]} />
      </Section>
    </>
  );
}
~~~

~~~ts tests/button.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { buttonVariants } from "../src/components/ui/button-variants.ts";
import { cn } from "../src/lib/cn.ts";

// every one of the 12 combinations, with className from outside, keeps ONE padding and ONE height
for (const variant of ["solid", "soft", "outline", "ghost"] as const) {
  for (const size of ["sm", "md", "lg"] as const) {
    test("button " + variant + " " + size, () => {
      const out = cn(buttonVariants({ variant, size }), "px-1 h-20").split(" ");
      assert.deepEqual(out.filter(c => /^p[xytrblse]?-/.test(c)), ["px-1"]);
      assert.deepEqual(out.filter(c => /^h-/.test(c)), ["h-20"]);
    });
  }
}
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M2 2h36v36H2z" fill="#f6f3ec"/><path d="M6 2h8v36H6zM26 2h8v36h-8z" fill="#17594a"/><path d="M2 6h36v8H2zM2 26h36v8H2z" fill="#a3362a"/><path d="M6 6h8v8H6zM26 26h8v8h-8z" fill="#17594a"/><path d="M16 2h8v36h-8z" fill="#d99a1c"/><path d="M16 6h8v8h-8z" fill="#a3362a"/></svg>
~~~

~~~svg public/images/cloth.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 300" width="960" height="300" preserveAspectRatio="xMidYMid slice">
  <defs>
    <pattern id="down" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M0 0h34v120h-34z" fill="#17594a"/><path d="M34 0h5v120h-5z" fill="#f6f3ec"/><path d="M39 0h10v120h-10z" fill="#17594a"/><path d="M49 0h7v120h-7z" fill="#d99a1c"/><path d="M56 0h26v120h-26z" fill="#a3362a"/><path d="M82 0h4v120h-4z" fill="#f6f3ec"/><path d="M86 0h6v120h-6z" fill="#a3362a"/><path d="M92 0h12v120h-12z" fill="#1d2321"/><path d="M104 0h4v120h-4z" fill="#d99a1c"/><path d="M108 0h12v120h-12z" fill="#1d2321"/></pattern>
    <pattern id="across" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M0 0h120v34H0z" fill="#17594a"/><path d="M0 34h120v5H0z" fill="#f6f3ec"/><path d="M0 39h120v10H0z" fill="#17594a"/><path d="M0 49h120v7H0z" fill="#d99a1c"/><path d="M0 56h120v26H0z" fill="#a3362a"/><path d="M0 82h120v4H0z" fill="#f6f3ec"/><path d="M0 86h120v6H0z" fill="#a3362a"/><path d="M0 92h120v12H0z" fill="#1d2321"/><path d="M0 104h120v4H0z" fill="#d99a1c"/><path d="M0 108h120v12H0z" fill="#1d2321"/></pattern>
    <pattern id="twill" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h4v2H0zM2 2h4v2H2zM4 4h4v2H4zM6 6h2v2H6zM0 6h2v2H0z" fill="#fff"/></pattern>
    <pattern id="line" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h4v.6H0zM2 2h4v.6H2zM4 4h4v.6H4zM6 6h2v.6H6zM0 6h2v.6H0z" fill="#000" opacity=".28"/></pattern>
    <mask id="over"><path d="M0 0h960v300H0z" fill="url(#twill)"/></mask>
  </defs>
  <path d="M0 0h960v300H0z" fill="url(#down)"/><path d="M0 0h960v300H0z" fill="url(#across)" mask="url(#over)"/><path d="M0 0h960v300H0z" fill="url(#line)"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[ui-kit.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node 24 أو أحدث ([[node -v]]).

**٢. نزّل المكتبات، واعمل ملفاتك.** [[npm install]] بيقرا [[package.json]] وينزّل اللي مكتوب فيه جوه [[node_modules]]. مرة واحدة بس:

~~~powershell
cd ui-kit
npm install
mkdir src/components/ui
mkdir e2e
ni src/components/ui/button-variants.ts, src/components/ui/button.tsx, src/components/ui/badge-variants.ts, src/components/ui/badge.tsx, src/components/ui/card.tsx, src/components/ui/input.tsx, src/components/ui/dialog.tsx, src/components/ui/sheet.tsx, tests/cn-badge.test.ts, e2e/ui.spec.ts, CHANGELOG.md
code .
~~~

~~~bash
cd ui-kit
npm install
mkdir -p src/components/ui
mkdir -p e2e
touch src/components/ui/button-variants.ts src/components/ui/button.tsx src/components/ui/badge-variants.ts src/components/ui/badge.tsx src/components/ui/card.tsx src/components/ui/input.tsx src/components/ui/dialog.tsx src/components/ui/sheet.tsx tests/cn-badge.test.ts e2e/ui.spec.ts CHANGELOG.md
code .
~~~

**٣. ابدأ باللي عندك.** انسخ [[button-variants.ts]] و [[button.tsx]] من «Button kit». الملف بقى أعمق بفولدر، فالـ import يبقى [[../../lib/cn.ts]].

**٤. افتح [[src/docs/examples.tsx]] واقرا أول سبع سطور.** دي أسماء كل حاجة الموقع مستنيها منك. الصفحة مش هتظهر غير لما الأسماء دي كلها تبقى موجودة، فاعمل كل مكوّن بأبسط شكل الأول (عنصر واحد فيه [[{children}]])، وشغّل [[npm run dev]].

**٥. كمّلهم واحد واحد بالترتيب:** ‏Badge، وبعده Card، وبعده Input، وبعده Dialog. والـ Sheet في الآخر: نفس الـ Dialog بكلاسات تانية.

**٦. الاختبارات والـ CHANGELOG.** ‏[[npm test]] محتاج Chrome على جهازك.`,
          done: R`[[npm test]] بيعدّي (cn و variants و Playwright)، و axe على صفحة التوثيق صفر مشاكل في الثيمين، و [[npm run build]] بيعدّي من غير warnings، وكل مكون بيقبل [[className]] من برا وبيكسب، وفيه [[CHANGELOG.md]] بأول نسخة.`,
          ext: R`انشرها كـ registry لـ shadcn (ملف JSON لكل مكون)، وزوّد Combobox و Toast، و visual regression بلقطات Playwright بتفشل لو مكون اتغيّر شكله.`,
          sol: R`~~~ts src/components/ui/button-variants.ts
import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  // shared: layout, focus ring, disabled, and the loading look (from aria-busy)
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors " +
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring " +
    "disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress",
  {
    variants: {
      variant: {
        solid: "bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85",
        soft: "bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35",
        outline: "border border-primary text-primary hover:bg-primary-soft active:bg-primary/25",
        ghost: "text-primary hover:bg-primary-soft active:bg-primary/25",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
~~~

~~~tsx src/components/ui/button.tsx
import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn.ts";
import { buttonVariants, type ButtonVariantProps } from "./button-variants.ts";

type ButtonProps = ComponentProps<"button"> & ButtonVariantProps & {
  asChild?: boolean;     // true: no <button>; the classes go on the child (an <a> for example)
  loading?: boolean;
};

export function Button({ variant, size, asChild, loading, className, disabled, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (asChild) return <Slot.Root className={classes} {...props}>{children}</Slot.Root>;
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none" />}
      {children}
    </button>
  );
}
~~~

~~~ts src/components/ui/badge-variants.ts
import { cva, type VariantProps } from "class-variance-authority";

// the shared look, then a table: every tone and every look, and what to use when nothing is passed
export const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold",
  {
    variants: {
      tone: {
        primary: "",
        ok: "",
        warn: "",
        danger: "",
      },
      look: {
        soft: "",
        solid: "text-on-primary",
      },
    },
    // tone and look together decide the colours
    compoundVariants: [
      { tone: "primary", look: "soft", class: "bg-primary-soft text-primary" },
      { tone: "ok", look: "soft", class: "bg-ok-soft text-ok" },
      { tone: "warn", look: "soft", class: "bg-warn-soft text-warn" },
      { tone: "danger", look: "soft", class: "bg-danger-soft text-danger" },
      { tone: "primary", look: "solid", class: "bg-primary" },
      { tone: "ok", look: "solid", class: "bg-ok" },
      { tone: "warn", look: "solid", class: "bg-warn" },
      { tone: "danger", look: "solid", class: "bg-danger" },
    ],
    defaultVariants: { tone: "primary", look: "soft" },
  },
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
~~~

~~~tsx src/components/ui/badge.tsx
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";
import { badgeVariants, type BadgeVariantProps } from "./badge-variants.ts";

type BadgeProps = ComponentProps<"span"> & BadgeVariantProps;

export function Badge({ tone, look, className, ...props }: BadgeProps) {
  // className from outside goes LAST into cn, so it wins over the defaults
  return <span className={cn(badgeVariants({ tone, look }), className)} {...props} />;
}
~~~

~~~tsx src/components/ui/card.tsx
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

// a card is a few small parts, each one takes className so the page can adjust it
export function Card({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("rounded-xl border border-line bg-surface p-5", className)} {...props} />;
}
export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("text-lg font-bold", className)} {...props} />;
}
export function CardText({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mt-1 text-muted", className)} {...props} />;
}
~~~

~~~tsx src/components/ui/input.tsx
import { useId, type ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

type InputProps = ComponentProps<"input"> & { label: string; hint?: string; error?: string };

// the label, the hint and the error are wired to the input (htmlFor, aria-describedby, aria-invalid)
export function Input({ label, hint, error, className, id, ...props }: InputProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = inputId + "-note";
  return (
    <div className="grid content-start gap-1">
      <label htmlFor={inputId} className="font-semibold">{label}</label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? noteId : undefined}
        className={cn(
          "h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg",
          "focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring",
          "aria-invalid:border-2 aria-invalid:border-danger",
          className,
        )}
        {...props}
      />
      {(hint || error) && <p id={noteId} className={cn("text-sm", error ? "text-danger" : "text-muted")}>{error ?? hint}</p>}
    </div>
  );
}
~~~

~~~tsx src/components/ui/dialog.tsx
import type { ReactNode } from "react";
import { Dialog as D } from "radix-ui";
import { cn } from "../../lib/cn.ts";

// radix gives the behaviour (focus trap, Escape, focus back to the trigger, aria); this file gives the look
export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

export function DialogContent({ title, description, className, children }: { title: string; description?: string; className?: string; children?: ReactNode }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-black/55" />
      <D.Content
        className={cn("fixed inset-x-0 top-1/2 z-50 mx-auto w-[min(28rem,calc(100vw-2rem))] -translate-y-1/2 space-y-4 rounded-xl bg-surface p-6 text-fg shadow-2xl", className)}
      >
        <D.Title className="text-xl font-bold">{title}</D.Title>
        {description ? <D.Description className="text-muted">{description}</D.Description> : <D.Description className="sr-only">{title}</D.Description>}
        {children}
      </D.Content>
    </D.Portal>
  );
}
~~~

~~~tsx src/components/ui/sheet.tsx
import type { ReactNode } from "react";
import { Dialog as D } from "radix-ui";
import { cn } from "../../lib/cn.ts";

// a sheet is a dialog that sits on the END side of the screen, full height. Same behaviour, another look
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;

export function SheetContent({ title, className, children }: { title: string; className?: string; children?: ReactNode }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-black/55" />
      <D.Content className={cn("fixed inset-y-0 end-0 z-50 w-[min(22rem,85vw)] space-y-4 overflow-y-auto bg-surface p-6 text-fg shadow-2xl", className)}>
        <D.Title className="text-xl font-bold">{title}</D.Title>
        <D.Description className="sr-only">{title}</D.Description>
        {children}
      </D.Content>
    </D.Portal>
  );
}
~~~

~~~ts tests/cn-badge.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { cn } from "../src/lib/cn.ts";
import { badgeVariants } from "../src/components/ui/badge-variants.ts";

test("cn: className from outside wins", () => assert.equal(cn("rounded-lg px-4", "rounded-full"), "px-4 rounded-full"));
test("cn: false and null are dropped", () => assert.equal(cn("a", false && "b", null), "a"));
test("badge default = primary soft", () => assert.match(badgeVariants(), /bg-primary-soft text-primary/));
test("badge ok solid", () => assert.match(badgeVariants({ tone: "ok", look: "solid" }), /\bbg-ok(?!-)/));
test("badge: every tone x look has one background", () => {
  for (const tone of ["primary", "ok", "warn", "danger"] as const)
    for (const look of ["soft", "solid"] as const)
      assert.equal(badgeVariants({ tone, look }).split(" ").filter(c => c.startsWith("bg-")).length, 1);
});
~~~

~~~ts e2e/ui.spec.ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Dialog: opens, traps focus, Escape closes, focus goes back", async ({ page }) => {
  await page.goto("/");
  const open = page.locator("[data-test=open-dialog]");
  await open.click();
  const dialog = page.getByRole("dialog", { name: "تمسح الصورة؟" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "امسح" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");                       // two Tabs: still inside the dialog
  await expect(dialog.locator(":focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("Sheet: comes from the end side in rtl and in ltr", async ({ page }) => {
  await page.goto("/");
  for (const en of [false, true]) {
    if (en) await page.getByRole("button", { name: "English" }).click();
    await page.locator("[data-test=open-sheet]").click();
    const sheet = page.getByRole("dialog", { name: en ? "Cloth filters" : "فلاتر القماش" });
    const box = (await sheet.boundingBox())!;
    const width = page.viewportSize()!.width;
    if (en) expect(Math.round(box.x + box.width)).toBe(width);    // touches the right edge
    else expect(Math.round(box.x)).toBe(0);                         // touches the left edge
    await page.keyboard.press("Escape");
  }
});

test("className from outside wins (rounded-full on a Button)", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-test=override]")).toHaveClass(/rounded-full/);
  await expect(page.locator("[data-test=override]")).not.toHaveClass(/rounded-lg/);
});

for (const dark of [false, true]) {
  test("axe: no violations, " + (dark ? "dark" : "light"), async ({ page }) => {
    await page.goto("/");
    if (dark) {
      await page.getByRole("button", { name: "الوضع الغامق" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    }
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.map(v => v.id)).toEqual([]);
  });
}
~~~

~~~text CHANGELOG.md
# Changelog

## 0.1.0 (أول نسخة)

- Button: ٤ أشكال × ٣ مقاسات، و loading و disabled، و asChild.
- Badge: ٤ ألوان × شكلين.
- Card و CardTitle و CardText.
- Input: label و hint و error متربطين بالخانة.
- Dialog و Sheet فوق radix-ui.
- ثيم فاتح وغامق من @theme inline، وعربي وإنجليزي بـ utilities منطقية.
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نسيج: مكتبة مكوّنات</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-lg:32rem;--container-xl:36rem;--container-4xl:56rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:.5rem;--radius-xl:.75rem;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-y-0{inset-block:0}.end-0{inset-inline-end:calc(var(--spacing) * 0)}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-inline:auto}.-mt-20{margin-top:calc(var(--spacing) * -20)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-auto{margin-top:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table{display:table}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-20{height:calc(var(--spacing) * 20)}.h-56{height:calc(var(--spacing) * 56)}.min-h-32{min-height:calc(var(--spacing) * 32)}.w-\[min\(22rem\,85vw\)\]{width:min(22rem,85vw)}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-full{width:100%}.max-w-4xl{max-width:var(--container-4xl)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-lg{min-width:var(--container-lg)}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.animate-spin{animation:var(--animate-spin)}.scroll-mt-6{scroll-margin-top:calc(var(--spacing) * 6)}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.items-center{align-items:center}.items-end{align-items:flex-end}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-5{column-gap:calc(var(--spacing) * 5)}.gap-y-1{row-gap:var(--spacing)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-line>:not(:last-child)){border-color:var(--line)}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-s-3{border-inline-start-style:var(--tw-border-style);border-inline-start-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-current{border-color:currentColor}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-muted{border-color:var(--muted)}.border-primary{border-color:var(--primary)}.border-transparent{border-color:#0000}.border-e-transparent{border-inline-end-color:#0000}.bg-bg{background-color:var(--bg)}.bg-black\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.bg-canvas{background-color:var(--canvas)}.bg-code{background-color:var(--code)}.bg-danger{background-color:var(--danger)}.bg-danger-soft{background-color:var(--danger-soft)}.bg-ok{background-color:var(--ok)}.bg-ok-soft{background-color:var(--ok-soft)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.bg-warn{background-color:var(--warn)}.bg-warn-soft{background-color:var(--warn-soft)}.object-cover{object-fit:cover}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-1{padding-inline:var(--spacing)}.px-2\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-5{padding-block:calc(var(--spacing) * 5)}.pe-4{padding-inline-end:calc(var(--spacing) * 4)}.pt-10{padding-top:calc(var(--spacing) * 10)}.pb-8{padding-bottom:calc(var(--spacing) * 8)}.pb-10{padding-bottom:calc(var(--spacing) * 10)}.pb-12{padding-bottom:calc(var(--spacing) * 12)}.text-start{text-align:start}.align-top{vertical-align:top}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-danger{color:var(--danger)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-ok{color:var(--ok)}.text-on-code{color:var(--on-code)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.text-warn{color:var(--warn)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.hover\:border-primary:hover{border-color:var(--primary)}.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.hover\:text-primary:hover{color:var(--primary)}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-1:focus-visible{outline-offset:1px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}.aria-invalid\:border-2[aria-invalid=true]{border-style:var(--tw-border-style);border-width:2px}.aria-invalid\:border-danger[aria-invalid=true]{border-color:var(--danger)}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:h-64{height:calc(var(--spacing) * 64)}.sm\:w-64{width:calc(var(--spacing) * 64)}.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-\[1\.4fr_1fr\]{grid-template-columns:1.4fr 1fr}}@media (width>=64rem){.lg\:sticky{position:sticky}.lg\:top-0{top:0}.lg\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\:block{display:block}.lg\:flex{display:flex}.lg\:grid{display:grid}.lg\:h-dvh{height:100dvh}.lg\:grid-cols-\[16rem_1fr\]{grid-template-columns:16rem 1fr}.lg\:flex-col{flex-direction:column}:where(.lg\:space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}.lg\:border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.lg\:py-8{padding-block:calc(var(--spacing) * 8)}.lg\:ps-3{padding-inline-start:calc(var(--spacing) * 3)}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--bg:#fbf9f4;--surface:#fffefa;--fg:#1d2321;--muted:#5b625e;--line:#ddd7c9;--primary:#17594a;--primary-strong:#0f4438;--on-primary:#fff;--primary-soft:#dcebe4;--ok:#33691e;--ok-soft:#e2efd6;--warn:#875400;--warn-soft:#fbe8bf;--danger:#a3362a;--danger-soft:#f8ddd8;--ring:#d06a00;--canvas:#efebdf;--code:#1d2321;--on-code:#f3efe4}[data-theme=dark]{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;--bg:#141817;--surface:#1c2220;--fg:#efece4;--muted:#a9b0aa;--line:#36403c;--primary:#8fd3bd;--primary-strong:#b3e4d4;--on-primary:#0c211b;--primary-soft:#1f4238;--ok:#b0d98f;--ok-soft:#2b421b;--warn:#f0c566;--warn-soft:#48340c;--danger:#f5a497;--danger-soft:#56211a;--ring:#ffb35c;--canvas:#0e1110;--code:#0a0c0b;--on-code:#e8e4d9}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root"><div class="lg:grid lg:grid-cols-[16rem_1fr]"><aside class="border-line bg-surface px-6 py-5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-e lg:py-8"><p class="flex items-center gap-3 text-2xl font-extrabold"><img alt="" width="40" height="40" src="public/favicon.svg">نسيج</p><nav aria-label="المكوّنات" class="mt-4 lg:mt-8"><ul class="flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1"><li><a href="#use" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">الستة مع بعض</a></li><li><a href="#button" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Button</a></li><li><a href="#badge" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Badge</a></li><li><a href="#card" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Card</a></li><li><a href="#input" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Input</a></li><li><a href="#dialog" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Dialog</a></li><li><a href="#sheet" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Sheet</a></li></ul></nav><p class="mt-auto hidden text-sm text-muted lg:block">نسخة <span dir="ltr">0.1.0</span></p></aside><main class="min-w-0"><header class="relative"><img alt="" width="960" height="300" class="h-56 w-full object-cover sm:h-64" src="public/images/cloth.svg"><div class="mx-auto -mt-20 max-w-4xl px-6"><div class="relative flex flex-wrap items-end justify-between gap-4 bg-bg p-6 pb-8"><div><h1 class="text-4xl font-extrabold sm:text-5xl">ست قطع من قماشة واحدة</h1><p class="mt-2 text-lg text-muted">مكوّنات React لشاشات المحلات، بوضعين واتجاهين.</p></div><div class="flex gap-2"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-8 px-3 text-sm" aria-pressed="false">الوضع الغامق</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-8 px-3 text-sm" lang="en">English</button></div></div></div></header><div class="mx-auto max-w-4xl px-6 pb-10"><section id="use" aria-labelledby="use-h" class="scroll-mt-6 pb-12"><h2 id="use-h" class="text-3xl font-extrabold">الستة مع بعض</h2><div class="mt-5 grid gap-6 rounded-xl bg-canvas p-6 md:grid-cols-[1.4fr_1fr]"><section class="rounded-xl border border-line bg-surface p-5 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-lg font-bold">طلب ٢٠٤١</h3><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">بيتجهّز</span></div><ul class="divide-y divide-line"><li class="flex justify-between gap-4 py-2"><span>كتان خام، ٣ متر</span><b>٥٤٠ ج</b></li><li class="flex justify-between gap-4 py-2"><span>قطن مقلّم، مترين</span><b>٢٦٠ ج</b></li></ul><div class="flex flex-wrap gap-3"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">ابعت الفاتورة</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" aria-haspopup="dialog" aria-expanded="false" data-state="closed">الغي الطلب</button></div></section><div class="space-y-4"><div class="grid content-start gap-1"><label for="_r_2_" class="font-semibold">كود الخصم</label><input id="_r_2_" aria-describedby="_r_2_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger"><p id="_r_2_-note" class="text-sm text-muted">مكتوب على ضهر الفاتورة</p></div><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4 w-full">طبّق الخصم</button></div></div></section><section id="button" aria-labelledby="button-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="button-h" class="text-3xl font-extrabold">Button</h2><p class="mt-1 max-w-xl text-lg text-muted">أربع أشكال وتلات مقاسات. المليان مرة واحدة في الشاشة.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">مليان</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4">فاتح</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">بحد</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">شفاف</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm">صغير</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-12 px-6 text-lg">كبير</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>بيحفظ</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" disabled="">مقفول</button><a href="#card" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4">لينك بشكل زرار</a><button type="button" class="inline-flex items-center justify-center gap-2 font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4 rounded-full" data-test="override">مدوّر من برّه</button></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="كود Button"><code>&lt;Button variant="soft" size="lg"&gt;احجز&lt;/Button&gt;
&lt;Button loading&gt;بيحفظ&lt;/Button&gt;
&lt;Button asChild&gt;&lt;a href="#card"&gt;لينك&lt;/a&gt;&lt;/Button&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="خواص Button"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">الخاصية</th><th scope="col" class="py-2 pe-4 text-start">القيم</th><th scope="col" class="py-2 pe-4 text-start">بتعمل إيه</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>variant</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">solid | soft | outline | ghost</code></td><td class="py-2.5 text-muted">الشكل</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>size</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">sm | md | lg</code></td><td class="py-2.5 text-muted">الطول: 32 أو 40 أو 48</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>loading</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">boolean</code></td><td class="py-2.5 text-muted">دايرة بتلف والزرار مقفول</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>asChild</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">boolean</code></td><td class="py-2.5 text-muted">الشكل يروح للابن</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيكسب على الافتراضي</td></tr></tbody></table></div></section><section id="badge" aria-labelledby="badge-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="badge-h" class="text-3xl font-extrabold">Badge</h2><p class="mt-1 max-w-xl text-lg text-muted">حالة في كلمة. اللون لوحده مش كفاية، الكلمة هي المعنى.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><div class="flex w-full flex-wrap gap-2"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary">جديد</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok">اتسلّم</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">متأخر</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger">اتلغى</span></div><div class="flex w-full flex-wrap gap-2"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-primary">جديد</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-ok">اتسلّم</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-warn">متأخر</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-danger">اتلغى</span></div></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="كود Badge"><code>&lt;Badge tone="ok"&gt;اتسلّم&lt;/Badge&gt;
&lt;Badge tone="danger" look="solid"&gt;اتلغى&lt;/Badge&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="خواص Badge"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">الخاصية</th><th scope="col" class="py-2 pe-4 text-start">القيم</th><th scope="col" class="py-2 pe-4 text-start">بتعمل إيه</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>tone</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">primary | ok | warn | danger</code></td><td class="py-2.5 text-muted">المعنى</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>look</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">soft | solid</code></td><td class="py-2.5 text-muted">فاتح أو مليان</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيكسب على الافتراضي</td></tr></tbody></table></div></section><section id="card" aria-labelledby="card-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="card-h" class="text-3xl font-extrabold">Card</h2><p class="mt-1 max-w-xl text-lg text-muted">إطار لحاجة واحدة: عنوان وكلام، وأي حاجة تانية جواه.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><section class="rounded-xl border border-line bg-surface p-5 w-full sm:w-64"><h3 class="text-lg font-bold">كتان خام</h3><p class="mt-1 text-muted">عرض ١٥٠ سم، بينكمش في أول غسلة.</p></section><section class="rounded-xl border bg-surface p-5 w-full border-primary sm:w-64"><h3 class="text-lg font-bold">قطن مقلّم</h3><p class="mt-1 text-muted">حده ملوّن من className.</p></section></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="كود Card"><code>&lt;Card&gt;
  &lt;CardTitle&gt;كتان خام&lt;/CardTitle&gt;
  &lt;CardText&gt;عرض ١٥٠ سم&lt;/CardText&gt;
&lt;/Card&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="خواص Card"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">الخاصية</th><th scope="col" class="py-2 pe-4 text-start">القيم</th><th scope="col" class="py-2 pe-4 text-start">بتعمل إيه</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيكسب على الافتراضي</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>CardTitle</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">h3</code></td><td class="py-2.5 text-muted">العنوان</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>CardText</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">p</code></td><td class="py-2.5 text-muted">الكلام الهادي</td></tr></tbody></table></div></section><section id="input" aria-labelledby="input-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="input-h" class="text-3xl font-extrabold">Input</h2><p class="mt-1 max-w-xl text-lg text-muted">خانة باسمها وتلميحها وغلطتها، متوصّلين ببعض.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><div class="grid w-full gap-4 sm:grid-cols-2"><div class="grid content-start gap-1"><label for="_r_3_" class="font-semibold">الإيميل</label><input id="_r_3_" aria-describedby="_r_3_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" autocomplete="email" type="email"><p id="_r_3_-note" class="text-sm text-muted">هنبعتلك الفاتورة عليه</p></div><div class="grid content-start gap-1"><label for="_r_4_" class="font-semibold">الموبايل</label><input id="_r_4_" aria-invalid="true" aria-describedby="_r_4_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" autocomplete="tel" type="tel" value="0100"><p id="_r_4_-note" class="text-sm text-danger">الرقم ناقص</p></div></div></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="كود Input"><code>&lt;Input label="الإيميل" type="email" hint="هنبعتلك الفاتورة عليه" /&gt;
&lt;Input label="الموبايل" error="الرقم ناقص" /&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="خواص Input"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">الخاصية</th><th scope="col" class="py-2 pe-4 text-start">القيم</th><th scope="col" class="py-2 pe-4 text-start">بتعمل إيه</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>label</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">إجباري</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>hint</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">سطر تحت الخانة</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>error</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيحل محل التلميح، والحد يحمر</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيكسب على الافتراضي</td></tr></tbody></table></div></section><section id="dialog" aria-labelledby="dialog-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="dialog-h" class="text-3xl font-extrabold">Dialog</h2><p class="mt-1 max-w-xl text-lg text-muted">سؤال لازم يترد عليه قبل أي حاجة تانية.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" data-test="open-dialog" aria-haspopup="dialog" aria-expanded="false" data-state="closed">امسح الصورة</button></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="كود Dialog"><code>&lt;Dialog&gt;
  &lt;DialogTrigger asChild&gt;&lt;Button&gt;امسح&lt;/Button&gt;&lt;/DialogTrigger&gt;
  &lt;DialogContent title="تمسح الصورة؟"&gt;…&lt;/DialogContent&gt;
&lt;/Dialog&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="خواص Dialog"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">الخاصية</th><th scope="col" class="py-2 pe-4 text-start">القيم</th><th scope="col" class="py-2 pe-4 text-start">بتعمل إيه</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>title</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">إجباري، وقارئ الشاشة بيقوله</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>description</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">سطر تحت العنوان</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيكسب على الافتراضي</td></tr></tbody></table></div></section><section id="sheet" aria-labelledby="sheet-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="sheet-h" class="text-3xl font-extrabold">Sheet</h2><p class="mt-1 max-w-xl text-lg text-muted">نفس الـ Dialog، بس على حرف الشاشة: فلاتر أو تفاصيل.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" data-test="open-sheet" aria-haspopup="dialog" aria-expanded="false" data-state="closed">الفلاتر</button></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="كود Sheet"><code>&lt;Sheet&gt;
  &lt;SheetTrigger asChild&gt;&lt;Button&gt;الفلاتر&lt;/Button&gt;&lt;/SheetTrigger&gt;
  &lt;SheetContent title="فلاتر"&gt;…&lt;/SheetContent&gt;
&lt;/Sheet&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="خواص Sheet"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">الخاصية</th><th scope="col" class="py-2 pe-4 text-start">القيم</th><th scope="col" class="py-2 pe-4 text-start">بتعمل إيه</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>title</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">إجباري</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">بيكسب على الافتراضي</td></tr></tbody></table></div></section></div></main></div></div>
</body>
</html>
~~~

دي نفس الصفحة بعد ما حد داس على الزرارين اللي فوق، الوضع الغامق والإنجليزي:

~~~view 760 900 dark-en.html
<!doctype html>
<html lang="en" dir="ltr" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نسيج: مكتبة مكوّنات</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-lg:32rem;--container-xl:36rem;--container-4xl:56rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:.5rem;--radius-xl:.75rem;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-y-0{inset-block:0}.end-0{inset-inline-end:calc(var(--spacing) * 0)}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-inline:auto}.-mt-20{margin-top:calc(var(--spacing) * -20)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-auto{margin-top:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table{display:table}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-20{height:calc(var(--spacing) * 20)}.h-56{height:calc(var(--spacing) * 56)}.min-h-32{min-height:calc(var(--spacing) * 32)}.w-\[min\(22rem\,85vw\)\]{width:min(22rem,85vw)}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-full{width:100%}.max-w-4xl{max-width:var(--container-4xl)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-lg{min-width:var(--container-lg)}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.animate-spin{animation:var(--animate-spin)}.scroll-mt-6{scroll-margin-top:calc(var(--spacing) * 6)}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.items-center{align-items:center}.items-end{align-items:flex-end}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-5{column-gap:calc(var(--spacing) * 5)}.gap-y-1{row-gap:var(--spacing)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-line>:not(:last-child)){border-color:var(--line)}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-s-3{border-inline-start-style:var(--tw-border-style);border-inline-start-width:3px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-current{border-color:currentColor}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-muted{border-color:var(--muted)}.border-primary{border-color:var(--primary)}.border-transparent{border-color:#0000}.border-e-transparent{border-inline-end-color:#0000}.bg-bg{background-color:var(--bg)}.bg-black\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.bg-canvas{background-color:var(--canvas)}.bg-code{background-color:var(--code)}.bg-danger{background-color:var(--danger)}.bg-danger-soft{background-color:var(--danger-soft)}.bg-ok{background-color:var(--ok)}.bg-ok-soft{background-color:var(--ok-soft)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.bg-warn{background-color:var(--warn)}.bg-warn-soft{background-color:var(--warn-soft)}.object-cover{object-fit:cover}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-1{padding-inline:var(--spacing)}.px-2\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\.5{padding-block:calc(var(--spacing) * 2.5)}.py-5{padding-block:calc(var(--spacing) * 5)}.pe-4{padding-inline-end:calc(var(--spacing) * 4)}.pt-10{padding-top:calc(var(--spacing) * 10)}.pb-8{padding-bottom:calc(var(--spacing) * 8)}.pb-10{padding-bottom:calc(var(--spacing) * 10)}.pb-12{padding-bottom:calc(var(--spacing) * 12)}.text-start{text-align:start}.align-top{vertical-align:top}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-danger{color:var(--danger)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-ok{color:var(--ok)}.text-on-code{color:var(--on-code)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.text-warn{color:var(--warn)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.hover\:border-primary:hover{border-color:var(--primary)}.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.hover\:text-primary:hover{color:var(--primary)}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-1:focus-visible{outline-offset:1px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}.aria-invalid\:border-2[aria-invalid=true]{border-style:var(--tw-border-style);border-width:2px}.aria-invalid\:border-danger[aria-invalid=true]{border-color:var(--danger)}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:h-64{height:calc(var(--spacing) * 64)}.sm\:w-64{width:calc(var(--spacing) * 64)}.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-\[1\.4fr_1fr\]{grid-template-columns:1.4fr 1fr}}@media (width>=64rem){.lg\:sticky{position:sticky}.lg\:top-0{top:0}.lg\:mt-8{margin-top:calc(var(--spacing) * 8)}.lg\:block{display:block}.lg\:flex{display:flex}.lg\:grid{display:grid}.lg\:h-dvh{height:100dvh}.lg\:grid-cols-\[16rem_1fr\]{grid-template-columns:16rem 1fr}.lg\:flex-col{flex-direction:column}:where(.lg\:space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}.lg\:border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.lg\:py-8{padding-block:calc(var(--spacing) * 8)}.lg\:ps-3{padding-inline-start:calc(var(--spacing) * 3)}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--bg:#fbf9f4;--surface:#fffefa;--fg:#1d2321;--muted:#5b625e;--line:#ddd7c9;--primary:#17594a;--primary-strong:#0f4438;--on-primary:#fff;--primary-soft:#dcebe4;--ok:#33691e;--ok-soft:#e2efd6;--warn:#875400;--warn-soft:#fbe8bf;--danger:#a3362a;--danger-soft:#f8ddd8;--ring:#d06a00;--canvas:#efebdf;--code:#1d2321;--on-code:#f3efe4}[data-theme=dark]{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;--bg:#141817;--surface:#1c2220;--fg:#efece4;--muted:#a9b0aa;--line:#36403c;--primary:#8fd3bd;--primary-strong:#b3e4d4;--on-primary:#0c211b;--primary-soft:#1f4238;--ok:#b0d98f;--ok-soft:#2b421b;--warn:#f0c566;--warn-soft:#48340c;--danger:#f5a497;--danger-soft:#56211a;--ring:#ffb35c;--canvas:#0e1110;--code:#0a0c0b;--on-code:#e8e4d9}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root"><div class="lg:grid lg:grid-cols-[16rem_1fr]"><aside class="border-line bg-surface px-6 py-5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-e lg:py-8"><p class="flex items-center gap-3 text-2xl font-extrabold"><img alt="" width="40" height="40" src="public/favicon.svg">Nasig</p><nav aria-label="Components" class="mt-4 lg:mt-8"><ul class="flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1"><li><a href="#use" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">All together</a></li><li><a href="#button" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Button</a></li><li><a href="#badge" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Badge</a></li><li><a href="#card" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Card</a></li><li><a href="#input" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Input</a></li><li><a href="#dialog" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Dialog</a></li><li><a href="#sheet" class="block border-s-3 border-transparent py-1 font-semibold hover:border-primary hover:text-primary lg:ps-3">Sheet</a></li></ul></nav><p class="mt-auto hidden text-sm text-muted lg:block">Version <span dir="ltr">0.1.0</span></p></aside><main class="min-w-0"><header class="relative"><img alt="" width="960" height="300" class="h-56 w-full object-cover sm:h-64" src="public/images/cloth.svg"><div class="mx-auto -mt-20 max-w-4xl px-6"><div class="relative flex flex-wrap items-end justify-between gap-4 bg-bg p-6 pb-8"><div><h1 class="text-4xl font-extrabold sm:text-5xl">Six pieces, one cloth</h1><p class="mt-2 text-lg text-muted">React components for shop screens, in two themes and two directions.</p></div><div class="flex gap-2"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-8 px-3 text-sm" aria-pressed="true">Dark mode</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-8 px-3 text-sm" lang="ar">عربي</button></div></div></div></header><div class="mx-auto max-w-4xl px-6 pb-10"><section id="use" aria-labelledby="use-h" class="scroll-mt-6 pb-12"><h2 id="use-h" class="text-3xl font-extrabold">All together</h2><div class="mt-5 grid gap-6 rounded-xl bg-canvas p-6 md:grid-cols-[1.4fr_1fr]"><section class="rounded-xl border border-line bg-surface p-5 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-lg font-bold">Order 2041</h3><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">Packing</span></div><ul class="divide-y divide-line"><li class="flex justify-between gap-4 py-2"><span>Raw linen, 3 m</span><b>EGP 540</b></li><li class="flex justify-between gap-4 py-2"><span>Striped cotton, 2 m</span><b>EGP 260</b></li></ul><div class="flex flex-wrap gap-3"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">Send the bill</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" aria-haspopup="dialog" aria-expanded="false" data-state="closed">Cancel order</button></div></section><div class="space-y-4"><div class="grid content-start gap-1"><label for="_r_2_" class="font-semibold">Discount code</label><input id="_r_2_" aria-describedby="_r_2_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger"><p id="_r_2_-note" class="text-sm text-muted">On the back of your bill</p></div><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4 w-full">Apply</button></div></div></section><section id="button" aria-labelledby="button-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="button-h" class="text-3xl font-extrabold">Button</h2><p class="mt-1 max-w-xl text-lg text-muted">Four looks, three sizes. One solid button per screen.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">Solid</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4">Soft</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">Outline</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">Ghost</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm">Small</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-12 px-6 text-lg">Large</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>Saving</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" disabled="">Off</button><a href="#card" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4">A link</a><button type="button" class="inline-flex items-center justify-center gap-2 font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4 rounded-full" data-test="override">Round, from outside</button></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="Code of Button"><code>&lt;Button variant="soft" size="lg"&gt;احجز&lt;/Button&gt;
&lt;Button loading&gt;بيحفظ&lt;/Button&gt;
&lt;Button asChild&gt;&lt;a href="#card"&gt;لينك&lt;/a&gt;&lt;/Button&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="Props of Button"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">Prop</th><th scope="col" class="py-2 pe-4 text-start">Values</th><th scope="col" class="py-2 pe-4 text-start">What it does</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>variant</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">solid | soft | outline | ghost</code></td><td class="py-2.5 text-muted">The look</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>size</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">sm | md | lg</code></td><td class="py-2.5 text-muted">Height: 32, 40 or 48</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>loading</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">boolean</code></td><td class="py-2.5 text-muted">A spinner, and it is off</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>asChild</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">boolean</code></td><td class="py-2.5 text-muted">The look goes to the child</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Beats the defaults</td></tr></tbody></table></div></section><section id="badge" aria-labelledby="badge-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="badge-h" class="text-3xl font-extrabold">Badge</h2><p class="mt-1 max-w-xl text-lg text-muted">A state in one word. Colour alone is not enough.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><div class="flex w-full flex-wrap gap-2"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary">New</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok">Delivered</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">Late</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger">Cancelled</span></div><div class="flex w-full flex-wrap gap-2"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-primary">New</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-ok">Delivered</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-warn">Late</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-danger">Cancelled</span></div></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="Code of Badge"><code>&lt;Badge tone="ok"&gt;اتسلّم&lt;/Badge&gt;
&lt;Badge tone="danger" look="solid"&gt;اتلغى&lt;/Badge&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="Props of Badge"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">Prop</th><th scope="col" class="py-2 pe-4 text-start">Values</th><th scope="col" class="py-2 pe-4 text-start">What it does</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>tone</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">primary | ok | warn | danger</code></td><td class="py-2.5 text-muted">The meaning</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>look</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">soft | solid</code></td><td class="py-2.5 text-muted">Light or full</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Beats the defaults</td></tr></tbody></table></div></section><section id="card" aria-labelledby="card-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="card-h" class="text-3xl font-extrabold">Card</h2><p class="mt-1 max-w-xl text-lg text-muted">A frame for one thing: a title, some text, anything else inside.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><section class="rounded-xl border border-line bg-surface p-5 w-full sm:w-64"><h3 class="text-lg font-bold">Raw linen</h3><p class="mt-1 text-muted">150 cm wide, shrinks in the first wash.</p></section><section class="rounded-xl border bg-surface p-5 w-full border-primary sm:w-64"><h3 class="text-lg font-bold">Striped cotton</h3><p class="mt-1 text-muted">Its border comes from className.</p></section></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="Code of Card"><code>&lt;Card&gt;
  &lt;CardTitle&gt;كتان خام&lt;/CardTitle&gt;
  &lt;CardText&gt;عرض ١٥٠ سم&lt;/CardText&gt;
&lt;/Card&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="Props of Card"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">Prop</th><th scope="col" class="py-2 pe-4 text-start">Values</th><th scope="col" class="py-2 pe-4 text-start">What it does</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Beats the defaults</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>CardTitle</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">h3</code></td><td class="py-2.5 text-muted">The title</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>CardText</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">p</code></td><td class="py-2.5 text-muted">Quiet text</td></tr></tbody></table></div></section><section id="input" aria-labelledby="input-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="input-h" class="text-3xl font-extrabold">Input</h2><p class="mt-1 max-w-xl text-lg text-muted">A field wired to its label, its hint and its error.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><div class="grid w-full gap-4 sm:grid-cols-2"><div class="grid content-start gap-1"><label for="_r_3_" class="font-semibold">Email</label><input id="_r_3_" aria-describedby="_r_3_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" autocomplete="email" type="email"><p id="_r_3_-note" class="text-sm text-muted">We send the bill to it</p></div><div class="grid content-start gap-1"><label for="_r_4_" class="font-semibold">Phone</label><input id="_r_4_" aria-invalid="true" aria-describedby="_r_4_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" autocomplete="tel" type="tel" value="0100"><p id="_r_4_-note" class="text-sm text-danger">The number is too short</p></div></div></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="Code of Input"><code>&lt;Input label="الإيميل" type="email" hint="هنبعتلك الفاتورة عليه" /&gt;
&lt;Input label="الموبايل" error="الرقم ناقص" /&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="Props of Input"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">Prop</th><th scope="col" class="py-2 pe-4 text-start">Values</th><th scope="col" class="py-2 pe-4 text-start">What it does</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>label</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Required</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>hint</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">A line under the field</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>error</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Takes the hint's place, red border</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Beats the defaults</td></tr></tbody></table></div></section><section id="dialog" aria-labelledby="dialog-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="dialog-h" class="text-3xl font-extrabold">Dialog</h2><p class="mt-1 max-w-xl text-lg text-muted">A question that needs an answer first.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" data-test="open-dialog" aria-haspopup="dialog" aria-expanded="false" data-state="closed">Delete the photo</button></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="Code of Dialog"><code>&lt;Dialog&gt;
  &lt;DialogTrigger asChild&gt;&lt;Button&gt;امسح&lt;/Button&gt;&lt;/DialogTrigger&gt;
  &lt;DialogContent title="تمسح الصورة؟"&gt;…&lt;/DialogContent&gt;
&lt;/Dialog&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="Props of Dialog"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">Prop</th><th scope="col" class="py-2 pe-4 text-start">Values</th><th scope="col" class="py-2 pe-4 text-start">What it does</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>title</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Required, screen readers say it</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>description</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">A line under the title</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Beats the defaults</td></tr></tbody></table></div></section><section id="sheet" aria-labelledby="sheet-h" class="scroll-mt-6 border-t border-line pt-10 pb-12"><h2 id="sheet-h" class="text-3xl font-extrabold">Sheet</h2><p class="mt-1 max-w-xl text-lg text-muted">The same dialog on the edge of the screen: filters, details.</p><div class="mt-5 overflow-hidden rounded-xl border border-line"><div class="flex min-h-32 flex-wrap items-center gap-3 bg-canvas p-6"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" data-test="open-sheet" aria-haspopup="dialog" aria-expanded="false" data-state="closed">Filters</button></div><pre dir="ltr" class="overflow-x-auto bg-code p-4 text-sm leading-6 text-on-code" tabindex="0" role="region" aria-label="Code of Sheet"><code>&lt;Sheet&gt;
  &lt;SheetTrigger asChild&gt;&lt;Button&gt;الفلاتر&lt;/Button&gt;&lt;/SheetTrigger&gt;
  &lt;SheetContent title="فلاتر"&gt;…&lt;/SheetContent&gt;
&lt;/Sheet&gt;</code></pre></div><div class="mt-5 overflow-x-auto" tabindex="0" role="region" aria-label="Props of Sheet"><table class="w-full min-w-lg text-start"><thead><tr class="border-b-2 border-fg text-sm"><th scope="col" class="py-2 pe-4 text-start">Prop</th><th scope="col" class="py-2 pe-4 text-start">Values</th><th scope="col" class="py-2 pe-4 text-start">What it does</th></tr></thead><tbody><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>title</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Required</td></tr><tr class="border-b border-line align-top"><th scope="row" class="py-2.5 pe-4 text-start"><code>className</code></th><td class="py-2.5 pe-4 text-sm"><code dir="ltr">string</code></td><td class="py-2.5 text-muted">Beats the defaults</td></tr></tbody></table></div></section></div></main></div></div>
</body>
</html>
~~~

المعاينتين دول الصفحة بعد ما React رسمها، من غير JavaScript: الزراير مش هتفتح حاجة هنا. عندك شغّلها بـ [[npm run dev]].

**هتشوف إيه:** قماش كاروهات وتحته اسم المكتبة، وبعده طلب قماش حقيقي معمول من الست قطع. وتحت، كل قطعة ليها قسم: المكوّن شغال، والكود اللي بيعمله، وجدول خواصه.

**قاعدة المكتبة:** كل مكوّن ألوانه من التوكنز بس، وبياخد [[className]] من برّه ويحطه آخر حاجة في [[cn]]. فالصفحة تقدر تعدّل أي مكوّن من غير ما تفتح ملفه. زرار «مدوّر من برّه» واخد [[className="rounded-full"]]، ولو بصيت عليه في Elements مش هتلاقي [[rounded-lg]].

**Badge:** اللون بيتحدد من حاجتين مع بعض ([[tone]] و [[look]])، فالجدولين الأولانيين فاضيين تقريبًا، والألوان في [[compoundVariants]].

**Input:** الـ label متوصّل بـ [[htmlFor]] و [[useId]]: اسم مختلف لكل خانة حتى لو المكوّن اتكرر. والتلميح والغلطة متوصّلين بـ [[aria-describedby]]، فقارئ الشاشة بيقراهم مع الخانة. والخانة الغلط عليها [[aria-invalid]]، ومنها الحد الأحمر ([[aria-invalid:border-danger]]): الشكل والمعنى من مكان واحد.

**Dialog و Sheet:** الاتنين فوق [[Dialog]] بتاع radix، فالسلوك واحد: الـ focus محبوس جواه، و Escape بيقفله، والـ focus بيرجع للزرار اللي فتحه. الفرق كلاسات بس: الـ Sheet واخد [[fixed inset-y-0 end-0]]، يعني بطول الشاشة وعلى آخر السطر. وعشان [[end-0]] منطقية، بيطلع من الشمال في العربي ومن اليمين في الإنجليزي من غير سطر زيادة.

**[[Description]] مخفي مش محذوف:** ‏radix بيستنى وصف لكل نافذة. لو مفيش، بنحط العنوان جوه [[sr-only]] بدل ما نسيبها فاضية.

**تلات أنواع اختبار:**
- [[node --test]] لـ [[cn]] والأشكال: من غير متصفح، فبيخلص بسرعة.
- Playwright للسلوك: الـ Dialog بيحبس الـ focus ويرجّعه، والـ Sheet بيلمس الحرف الصح في الاتجاهين.
- axe جوه Playwright، مرة لكل وضع.

~~~text npm test
ℹ tests 17
ℹ pass 17
ℹ fail 0
Running 5 tests using 1 worker
  ok 1 › Dialog: opens, traps focus, Escape closes, focus goes back
  ok 2 › Sheet: comes from the end side in rtl and in ltr
  ok 3 › className from outside wins (rounded-full on a Button)
  ok 4 › axe: no violations, light
  ok 5 › axe: no violations, dark
  5 passed
~~~

**لو شفت [[Timed out waiting 60000ms from config.webServer]]:** جرّبت أشيل [[--host 127.0.0.1]] من [[playwright.config.ts]] على Windows، وده اللي طلع. ‏[[vite preview]] بيسمع على [[localhost]]، والاختبار مستني [[127.0.0.1]]، وهنا الاتنين مش نفس العنوان. اكتب نفس العنوان في الناحيتين.

**مربع الكود بيتسكرول، فلازم اسم:** في [[parts.tsx]] الـ [[<pre>]] عليه [[tabIndex={0}]] عشان اللي على الكيبورد يقدر يحرّكه، ومعاه [[role="region"]] و [[aria-label]]. الـ [[aria-label]] من غير [[role]] على [[<pre>]] الـ validator بيعترض عليه.

| اللي اتقاس في Chrome 159 | الرقم |
|---|---|
| الـ Sheet على شاشة 1200 | من 0 لـ 352 في العربي، ومن 848 لـ 1200 في الإنجليزي |
| الـ Sheet على شاشة 360 | عرضه 306، فبيفضل حرف من الصفحة باين |
| الـ Dialog على شاشة 1200 و 360 | عرضه 448 و 328، وفي النص |
| [[npm run build]] | الـ CSS ‏17.98 kB، والـ JS ‏322.77 kB (101.71 مضغوط)، ومفيش warnings |

و axe صفر مشاكل على 320 و 360 و 390 و 1200، في الوضعين واللغتين، والنافذتين مفتوحتين ومقفولين.` },
        { lvl: "فكرة",
          dir: "my-ds",
          t: R`design system بتاعك`,
          site: 1,
          pic: "my-ds",
          what: R`قرّر هوية (ألوان وخطوط وتدوير ومسافات)، ولبّسها لمكوّنات المكتبة، وانقل ليها شاشة كاملة من مشروع حقيقي عندك.
المثال هنا «بتلة»، محل ورد، والشاشة «طلبات النهارده»: كروت طلبات بحالتها، و «التفاصيل» بيفتح الأصناف. مكوّنات «نسيج» جاهزة زي ما هي، ومعاها رسومات الورد وصفحة التوثيق. وعليك:
• [[DECISIONS.md]]: كل قرار وسببه.
• [[src/index.css]]: القرارات دي أرقام وألوان. الملف ده لوحده بيغيّر شكل المكوّنات كلها.
• [[src/Orders.tsx]]: الشاشة، من مكوّنات وكلاسات ترتيب بس.
• وهتكتشف إن مكوّن واحد في المكتبة محتاج يتغيّر.
لو هتنقل شاشة من عندك، حط بياناتها وصورها مكان بتوع المحل.`,
          tree: R`my-ds/ | فولدر المشروع
  DECISIONS.md | قرارات الهوية وسبب كل واحد. انت اللي بتعمله | بعد شهر هتنسى ليه، واللي هيشتغل معاك محتاج يعرف
  package.json | الأوامر والمكتبات بنسخها. جاهز
  index.html | صفحة التوثيق. جاهزة
  orders.html | شاشة الطلبات. جاهزة | صفحة تانية في نفس المشروع
  vite.config.ts | فيه أسماء الصفحتين. جاهز
  tsconfig.json | إعدادات TypeScript. جاهز
  .gitignore | اللي Git و Tailwind ميبصوش فيه. جاهز
  public/ | ملفات بتتنسخ زي ما هي
    favicon.svg | قطيفة: الشعار وأيقونة التاب
    images/ | الرسومات، جاهزة
      kraft.svg | نقش ورق اللف
      roses.svg | بوكيه ورد بلدي
      single.svg | وردة واحدة
      basket.svg | سلة
      tulips.svg | توليب
  src/ | الكود
    index.css | الهوية: التوكنز للوضعين. انت اللي بتعمله
    main.tsx | بيشغّل صفحة التوثيق. جاهز
    App.tsx | صفحة التوثيق: الألوان والست قطع. جاهزة
    orders-main.tsx | بيشغّل شاشة الطلبات. جاهز
    Orders.tsx | شاشة الطلبات. انت اللي بتعملها
    orders-data.ts | الطلبات، وكل حالة شارتها إيه. جاهز
    lib/ | دوال مش بترسم حاجة
      cn.ts | جاهزة
    components/ | كل اللي مسموحله يعرف لون
      shell.tsx | الشريط الأسود وورق اللف حوالين الصفحتين. جاهز
      ui/ | مكوّنات «نسيج»، جاهزة
        button-variants.ts | جدول كلاسات الزرار
        button.tsx | الزرار
        badge-variants.ts | جدول كلاسات الشارة
        badge.tsx | الشارة
        card.tsx | الكارت. انت اللي هتعدّله
        input.tsx | الخانة
        dialog.tsx | النافذة اللي في النص
        sheet.tsx | النافذة اللي على الحرف`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[DECISIONS.md]] و [[src/index.css]] و [[src/Orders.tsx]]. دي الملفات لو عايز تقراها:

~~~json package.json
{
  "name": "petal-ds",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -p . && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "radix-ui": "1.10.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "3.7.3"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.3.5",
    "@types/react": "19.3.4",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.4.0",
    "tailwindcss": "4.3.5",
    "typescript": "7.1.2",
    "vite": "8.4.6"
  }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>بتلة: قطع الشاشة</title>
  <meta name="description" content="مكوّنات محل الورد في صفحة واحدة">
  <link rel="icon" href="/favicon.svg">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
~~~

~~~html orders.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>بتلة: طلبات النهارده</title>
  <meta name="description" content="طلبات محل الورد النهارده">
  <link rel="icon" href="/favicon.svg">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/orders-main.tsx"></script>
</body>
</html>
~~~

~~~ts vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// two pages in one project: the pieces (index.html) and the real screen (orders.html)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  input: { docs: "index.html", orders: "orders.html" },
});
~~~

~~~json tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
~~~

~~~text .gitignore
node_modules/
dist/
test-results/
playwright-report/
*.log
~~~

~~~tsx src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
~~~

~~~tsx src/orders-main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Orders from "./Orders.tsx";

createRoot(document.getElementById("root")!).render(<StrictMode><Orders /></StrictMode>);
~~~

~~~tsx src/App.tsx
import type { ReactNode } from "react";
import { Badge } from "./components/ui/badge.tsx";
import { Button } from "./components/ui/button.tsx";
import { Card, CardText, CardTitle } from "./components/ui/card.tsx";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./components/ui/dialog.tsx";
import { Input } from "./components/ui/input.tsx";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./components/ui/sheet.tsx";
import { Shell } from "./components/shell.tsx";

// ready, leave it as it is: every piece of the shop on one page
function Piece({ name, when, children }: { name: string; when: string; children: ReactNode }) {
  return (
    <section aria-labelledby={name} className="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]">
      <div><h2 id={name} className="text-2xl font-extrabold">{name}</h2><p>{when}</p></div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}
const paints = [["bg", "ورق اللف"], ["surface", "الكارت"], ["primary", "الزرار"], ["primary-soft", "القطيفة"], ["ok", "تمام"], ["warn", "استنى"], ["danger", "غلط"]];

export default function App() {
  return (
    <Shell here="docs">
      <h1 className="text-4xl font-extrabold sm:text-5xl">قطع الشاشة</h1>
      <ul aria-label="الألوان" className="mt-6 mb-10 grid grid-cols-4 gap-y-4 sm:grid-cols-7">
        {paints.map(([name, say]) => <li key={name}><span className="block h-20 border-y-2 border-fg" style={{ background: "var(--" + name + ")" }} /><b className="mt-1 block">{say}</b><code className="text-xs" dir="ltr">--{name}</code></li>)}
      </ul>
      <Piece name="Button" when="المليان مرة واحدة في الكارت.">
        <Button>ابعت البوكيه</Button><Button variant="soft">زوّد كارت</Button><Button variant="outline">غيّر الميعاد</Button><Button variant="ghost">رجوع</Button><Button size="sm">صغير</Button><Button loading>بيحفظ</Button>
      </Piece>
      <Piece name="Badge" when="حالة الطلب، بكلمة ولون.">
        {(["soft", "solid"] as const).map(look => <p key={look} className="flex flex-wrap gap-2"><Badge look={look} tone="ok">اتدفع</Badge><Badge look={look} tone="warn">مستني الدفع</Badge><Badge look={look}>في الطريق</Badge><Badge look={look} tone="danger">اتلغى</Badge></p>)}
      </Piece>
      <Piece name="Card" when="طلب واحد، أو صنف واحد.">
        <Card className="w-full sm:w-72"><CardTitle>قطيفة بلدي</CardTitle><CardText>الربطة ١٢ وردة، بتعيش أسبوع.</CardText></Card>
      </Piece>
      <Piece name="Input" when="خانة باسمها وغلطتها.">
        <div className="grid w-full gap-4 sm:grid-cols-2"><Input label="اسم المستلم" hint="اللي هيتكتب على الكارت" /><Input label="الموبايل" type="tel" defaultValue="0100" error="الرقم ناقص" /></div>
      </Piece>
      <Piece name="Dialog" when="سؤال قبل حاجة مترجعش.">
        <Dialog><DialogTrigger asChild><Button variant="outline">الغي الطلب</Button></DialogTrigger><DialogContent title="تلغي الطلب؟" description="البوكيه هيرجع التلاجة."><DialogClose asChild><Button>الغيه</Button></DialogClose></DialogContent></Dialog>
      </Piece>
      <Piece name="Sheet" when="فلاتر أو تفاصيل على الجنب.">
        <Sheet><SheetTrigger asChild><Button variant="outline">فلاتر</Button></SheetTrigger><SheetContent title="فلاتر"><Input label="المنطقة" /><SheetClose asChild><Button className="w-full">طبّق</Button></SheetClose></SheetContent></Sheet>
      </Piece>
    </Shell>
  );
}
~~~

~~~ts src/orders-data.ts
export type Status = "paid" | "pending" | "shipped" | "cancelled";
export type Order = { id: number; customer: string; time: string; total: number; image: string; items: string[]; status: Status };

export const orders: Order[] = [
  { id: 1041, customer: "هالة", time: "١١ الصبح", total: 450, image: "/images/roses.svg", items: ["بوكيه ورد بلدي", "كارت تهنئة"], status: "paid" },
  { id: 1042, customer: "مروان", time: "الضهر", total: 120, image: "/images/single.svg", items: ["وردة جوري واحدة"], status: "pending" },
  { id: 1043, customer: "نادية", time: "٣ العصر", total: 800, image: "/images/basket.svg", items: ["سلة ورد كبيرة", "علبة شوكولاتة"], status: "shipped" },
  { id: 1044, customer: "طارق", time: "٦ المغرب", total: 250, image: "/images/tulips.svg", items: ["بوكيه توليب"], status: "cancelled" },
];

// the status decides the badge: the screen never picks a colour itself
export const statusBadge = {
  paid: { tone: "ok", label: "اتدفع" },
  pending: { tone: "warn", label: "مستني الدفع" },
  shipped: { tone: "primary", label: "في الطريق" },
  cancelled: { tone: "danger", label: "اتلغى" },
} as const;
~~~

~~~ts src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// join the classes, then let the LAST class of the same kind win (so className from outside beats the defaults)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
~~~

~~~tsx src/components/shell.tsx
import type { ReactNode } from "react";

// ready, leave it as it is: the frame around both pages. Its colours are here, so a page never needs one
export function Shell({ here, children }: { here: "orders" | "docs"; children: ReactNode }) {
  const link = "border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark";
  return (
    <div className="min-h-dvh bg-[url(/images/kraft.svg)]">
      <header className="bg-band text-on-band">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
          <p className="flex items-center gap-3 text-2xl font-extrabold"><img src="/favicon.svg" alt="" width={44} height={44} />بتلة</p>
          <nav aria-label="صفحات المحل" className="flex gap-6">
            <a href="orders.html" className={link} aria-current={here === "orders" ? "page" : undefined}>الطلبات</a>
            <a href="index.html" className={link} aria-current={here === "docs" ? "page" : undefined}>قطع الشاشة</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
~~~

~~~ts src/components/ui/button-variants.ts
import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  // shared: layout, focus ring, disabled, and the loading look (from aria-busy)
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors " +
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring " +
    "disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress",
  {
    variants: {
      variant: {
        solid: "bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85",
        soft: "bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35",
        outline: "border border-primary text-primary hover:bg-primary-soft active:bg-primary/25",
        ghost: "text-primary hover:bg-primary-soft active:bg-primary/25",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
~~~

~~~tsx src/components/ui/button.tsx
import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn.ts";
import { buttonVariants, type ButtonVariantProps } from "./button-variants.ts";

type ButtonProps = ComponentProps<"button"> & ButtonVariantProps & {
  asChild?: boolean;     // true: no <button>; the classes go on the child (an <a> for example)
  loading?: boolean;
};

export function Button({ variant, size, asChild, loading, className, disabled, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (asChild) return <Slot.Root className={classes} {...props}>{children}</Slot.Root>;
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none" />}
      {children}
    </button>
  );
}
~~~

~~~ts src/components/ui/badge-variants.ts
import { cva, type VariantProps } from "class-variance-authority";

// the shared look, then a table: every tone and every look, and what to use when nothing is passed
export const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold",
  {
    variants: {
      tone: {
        primary: "",
        ok: "",
        warn: "",
        danger: "",
      },
      look: {
        soft: "",
        solid: "text-on-primary",
      },
    },
    // tone and look together decide the colours
    compoundVariants: [
      { tone: "primary", look: "soft", class: "bg-primary-soft text-primary" },
      { tone: "ok", look: "soft", class: "bg-ok-soft text-ok" },
      { tone: "warn", look: "soft", class: "bg-warn-soft text-warn" },
      { tone: "danger", look: "soft", class: "bg-danger-soft text-danger" },
      { tone: "primary", look: "solid", class: "bg-primary" },
      { tone: "ok", look: "solid", class: "bg-ok" },
      { tone: "warn", look: "solid", class: "bg-warn" },
      { tone: "danger", look: "solid", class: "bg-danger" },
    ],
    defaultVariants: { tone: "primary", look: "soft" },
  },
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
~~~

~~~tsx src/components/ui/badge.tsx
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";
import { badgeVariants, type BadgeVariantProps } from "./badge-variants.ts";

type BadgeProps = ComponentProps<"span"> & BadgeVariantProps;

export function Badge({ tone, look, className, ...props }: BadgeProps) {
  // className from outside goes LAST into cn, so it wins over the defaults
  return <span className={cn(badgeVariants({ tone, look }), className)} {...props} />;
}
~~~

~~~tsx src/components/ui/card.tsx
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

// a card is a few small parts, each one takes className so the page can adjust it
export function Card({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("rounded-xl border border-line bg-surface p-5", className)} {...props} />;
}
export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("text-lg font-bold", className)} {...props} />;
}
export function CardText({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mt-1 text-muted", className)} {...props} />;
}
~~~

~~~tsx src/components/ui/input.tsx
import { useId, type ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

type InputProps = ComponentProps<"input"> & { label: string; hint?: string; error?: string };

// the label, the hint and the error are wired to the input (htmlFor, aria-describedby, aria-invalid)
export function Input({ label, hint, error, className, id, ...props }: InputProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = inputId + "-note";
  return (
    <div className="grid content-start gap-1">
      <label htmlFor={inputId} className="font-semibold">{label}</label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? noteId : undefined}
        className={cn(
          "h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg",
          "focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring",
          "aria-invalid:border-2 aria-invalid:border-danger",
          className,
        )}
        {...props}
      />
      {(hint || error) && <p id={noteId} className={cn("text-sm", error ? "text-danger" : "text-muted")}>{error ?? hint}</p>}
    </div>
  );
}
~~~

~~~tsx src/components/ui/dialog.tsx
import type { ReactNode } from "react";
import { Dialog as D } from "radix-ui";
import { cn } from "../../lib/cn.ts";

// radix gives the behaviour (focus trap, Escape, focus back to the trigger, aria); this file gives the look
export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

export function DialogContent({ title, description, className, children }: { title: string; description?: string; className?: string; children?: ReactNode }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-black/55" />
      <D.Content
        className={cn("fixed inset-x-0 top-1/2 z-50 mx-auto w-[min(28rem,calc(100vw-2rem))] -translate-y-1/2 space-y-4 rounded-xl bg-surface p-6 text-fg shadow-2xl", className)}
      >
        <D.Title className="text-xl font-bold">{title}</D.Title>
        {description ? <D.Description className="text-muted">{description}</D.Description> : <D.Description className="sr-only">{title}</D.Description>}
        {children}
      </D.Content>
    </D.Portal>
  );
}
~~~

~~~tsx src/components/ui/sheet.tsx
import type { ReactNode } from "react";
import { Dialog as D } from "radix-ui";
import { cn } from "../../lib/cn.ts";

// a sheet is a dialog that sits on the END side of the screen, full height. Same behaviour, another look
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;

export function SheetContent({ title, className, children }: { title: string; className?: string; children?: ReactNode }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-black/55" />
      <D.Content className={cn("fixed inset-y-0 end-0 z-50 w-[min(22rem,85vw)] space-y-4 overflow-y-auto bg-surface p-6 text-fg shadow-2xl", className)}>
        <D.Title className="text-xl font-bold">{title}</D.Title>
        <D.Description className="sr-only">{title}</D.Description>
        {children}
      </D.Content>
    </D.Portal>
  );
}
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 48 48"><circle r="24" fill="#1b1712"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(0)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(30)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(60)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(90)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(120)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(150)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(180)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(210)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(240)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(270)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(300)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(330)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(0)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(40)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(80)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(120)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(160)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(200)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(240)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(280)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(320)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(0)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(60)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(120)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(180)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(240)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(300)"/></svg>
~~~

~~~svg public/images/kraft.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path d="M0 7l5 -1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M47 38l6 0" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M94 69l7 1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M29 100l8 -1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M76 13l9 0" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M11 44l10 1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M58 75l11 -1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M105 106l5 0" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M40 19l6 1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M87 50l7 -1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M22 81l8 0" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M69 112l9 1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M4 25l10 -1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M51 56l11 0" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M98 87l5 1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M33 0l6 -1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M80 31l7 0" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M15 62l8 1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M62 93l9 -1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M109 6l10 0" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M44 37l11 1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M91 68l5 -1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M26 99l6 0" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M73 12l7 1" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/><path d="M8 43l8 -1" stroke="#fff2d8" stroke-opacity=".16" stroke-width="1.2"/><path d="M55 74l9 0" stroke="#7a5426" stroke-opacity=".16" stroke-width="1.2"/></svg>
~~~

~~~svg public/images/roses.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220">
  <path d="M0 0h320v220H0z" fill="#ffb81c"/>
  <path d="M62 78l60-34 44 14 46-18 46 42-66 134h-60z" fill="#a97b45"/><g transform="translate(84 72) rotate(200) scale(1)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#55803f"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(226 66) rotate(-28) scale(1)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#33582d"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(150 36) rotate(-100) scale(1)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#55803f"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(116 60) rotate(0) scale(1.1)"><circle r="20" fill="#d7485a"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#b52e44"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#7d1a2d" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(158 44) rotate(30) scale(1.15)"><circle r="20" fill="#f5a7a0"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#e98079"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#a84a4a" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(202 60) rotate(70) scale(1.1)"><circle r="20" fill="#d7485a"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#b52e44"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#7d1a2d" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(136 92) rotate(-30) scale(1.15)"><circle r="20" fill="#f5a7a0"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#e98079"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#a84a4a" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(184 94) rotate(20) scale(1.2)"><circle r="20" fill="#d7485a"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#b52e44"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#7d1a2d" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(160 122) rotate(50) scale(1)"><circle r="20" fill="#f5a7a0"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#e98079"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#a84a4a" stroke-width="2.4" stroke-linecap="round"/></g><path d="M62 78l82 142h34L62 78z" fill="#e0bd8b"/><path d="M62 78c36 34 70 50 98 58l98-54-68 138h-46z" fill="#c79a62"/><path d="M160 136l98-54-68 138h-18z" fill="#a97b45" opacity=".45"/><path d="M128 182c20 7 46 7 66-2" fill="none" stroke="#1b1712" stroke-width="4"/><path d="M160 187c-14-14-30-6-20 2 6 4 14 2 20-2zm0 0c14-15 31-8 21 1-6 4-15 3-21-1zM158 188l-10 22M163 188l12 19" fill="none" stroke="#1b1712" stroke-width="3" stroke-linecap="round"/>
</svg>
~~~

~~~svg public/images/single.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220">
  <path d="M0 0h320v220H0z" fill="#2a241d"/>
  <path d="M118 100l44-16 44 18-24 118h-42z" fill="#a97b45"/><path d="M161 60v90" stroke="#55803f" stroke-width="6"/><g transform="translate(161 92) rotate(-28) scale(0.8)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#55803f"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(160 100) rotate(205) scale(0.8)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#33582d"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(161 48) rotate(0) scale(1.75)"><circle r="20" fill="#d7485a"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#b52e44"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#7d1a2d" stroke-width="2.4" stroke-linecap="round"/></g><path d="M118 100c14 20 28 30 42 34l46-32-24 118h-42z" fill="#c79a62"/><path d="M160 134l46-32-24 118h-14z" fill="#a97b45" opacity=".5"/><path d="M134 176c18 6 36 6 53 0" fill="none" stroke="#ffb81c" stroke-width="4"/>
</svg>
~~~

~~~svg public/images/basket.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220">
  <path d="M0 0h320v220H0z" fill="#2f5d50"/>
  <path d="M88 128C88 18 232 18 232 128" fill="none" stroke="#a97b45" stroke-width="9"/><g transform="translate(92 104) rotate(190) scale(1.1)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#7fae5f"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(228 104) rotate(-10) scale(1.1)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#7fae5f"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(160 66) rotate(-90) scale(1)"><path d="M0 0c10-12 34-14 46-2C34 10 12 12 0 0z" fill="#7fae5f"/><path d="M3 0h36" stroke="#1b1712" stroke-opacity=".25" stroke-width="1.6"/></g><g transform="translate(104 106) rotate(0) scale(1.2)"><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(0)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(30)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(60)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(90)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(120)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(150)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(180)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(210)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(240)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(270)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(300)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(330)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(0)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(40)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(80)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(120)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(160)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(200)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(240)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(280)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(320)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(0)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(60)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(120)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(180)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(240)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(300)"/></g><g transform="translate(140 84) rotate(20) scale(1.25)"><circle r="20" fill="#f5a7a0"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#e98079"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#a84a4a" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(182 82) rotate(0) scale(1.3)"><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(0)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(30)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(60)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(90)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(120)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(150)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(180)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(210)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(240)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(270)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(300)"/><ellipse cx="13" rx="7.5" ry="5.5" fill="#f2930c" transform="rotate(330)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(0)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(40)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(80)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(120)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(160)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(200)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(240)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(280)"/><ellipse cx="8" rx="6" ry="4.6" fill="#ffb81c" transform="rotate(320)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(0)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(60)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(120)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(180)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(240)"/><ellipse cx="3.6" rx="4.4" ry="3.4" fill="#ffd76a" transform="rotate(300)"/></g><g transform="translate(218 106) rotate(40) scale(1.2)"><circle r="20" fill="#d7485a"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#b52e44"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#7d1a2d" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(122 126) rotate(0) scale(1)"><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(0)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(32.7)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(65.5)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(98.2)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(130.9)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(163.6)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(196.4)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(229.1)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(261.8)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(294.5)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(327.3)"/><circle r="6" fill="#f2a516"/></g><g transform="translate(160 114) rotate(15) scale(1.3)"><circle r="20" fill="#d7485a"/><path d="M-20 0a20 20 0 0 1 14-19c-6 9-4 17 4 22-8 6-15 3-18-3zM20 2A20 20 0 0 1 2 20c-2-9 3-15 12-17zM-8-18c9-5 21 0 25 9-8 0-15-2-19-7z" fill="#b52e44"/><path d="M-9-3c0-8 9-11 14-6 5 6 0 14-7 13-5-1-6-7-2-9M-14 8c6 9 19 9 24 0" fill="none" stroke="#7d1a2d" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(198 126) rotate(0) scale(1.05)"><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(0)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(32.7)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(65.5)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(98.2)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(130.9)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(163.6)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(196.4)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(229.1)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(261.8)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(294.5)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(327.3)"/><circle r="6" fill="#f2a516"/></g><g transform="translate(160 82) rotate(0) scale(0.7)"><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(0)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(32.7)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(65.5)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(98.2)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(130.9)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(163.6)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(196.4)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(229.1)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(261.8)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(294.5)"/><ellipse cx="11" rx="8.5" ry="3.4" fill="#fff6e2" transform="rotate(327.3)"/><circle r="6" fill="#f2a516"/></g><path d="M74 132h172l-20 76H94z" fill="#c79a62"/><path d="M86 142h12v8h-12zM104 142h12v8h-12zM122 142h12v8h-12zM140 142h12v8h-12zM158 142h12v8h-12zM176 142h12v8h-12zM194 142h12v8h-12zM212 142h12v8h-12zM100.3 158h12v8h-12zM118.3 158h12v8h-12zM136.3 158h12v8h-12zM154.3 158h12v8h-12zM172.3 158h12v8h-12zM190.3 158h12v8h-12zM208.3 158h12v8h-12zM96.6 174h12v8h-12zM114.6 174h12v8h-12zM132.6 174h12v8h-12zM150.6 174h12v8h-12zM168.6 174h12v8h-12zM186.6 174h12v8h-12zM204.6 174h12v8h-12zM110.9 190h12v8h-12zM128.9 190h12v8h-12zM146.9 190h12v8h-12zM164.9 190h12v8h-12zM182.9 190h12v8h-12zM200.9 190h12v8h-12z" fill="#a97b45"/><path d="M68 126h184v12H68z" fill="#e0bd8b"/>
</svg>
~~~

~~~svg public/images/tulips.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220">
  <path d="M0 0h320v220H0z" fill="#d9664a"/>
  <path d="M62 78l60-34 44 14 46-18 46 42-66 134h-60z" fill="#a97b45"/><g transform="translate(104 66) rotate(-20) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#fff1d6"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2d3a3"/></g><g transform="translate(138 44) rotate(-8) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#ffcf4d"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2a516"/></g><g transform="translate(176 40) rotate(4) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#fff1d6"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2d3a3"/></g><g transform="translate(212 60) rotate(18) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#ffcf4d"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2a516"/></g><g transform="translate(158 82) rotate(0) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#fff1d6"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2d3a3"/></g><g transform="translate(192 92) rotate(10) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#ffcf4d"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2a516"/></g><g transform="translate(126 92) rotate(-10) scale(1.05)"><path d="M0 26v54" stroke="#4c7a3d" stroke-width="5"/><path d="M-15-18c6 3 9 7 9 7S-3-22 0-26c3 4 6 15 6 15s3-4 9-7c4 24-2 44-15 44S-19 6-15-18z" fill="#ffcf4d"/><path d="M-6-11C-9 4-7 18 0 26 7 18 9 4 6-11 4-4 2 0 0 2c-2-2-4-6-6-13z" fill="#f2a516"/></g><path d="M62 78l82 142h34L62 78z" fill="#e0bd8b"/><path d="M62 78c36 34 70 50 98 58l98-54-68 138h-46z" fill="#c79a62"/><path d="M160 136l98-54-68 138h-18z" fill="#a97b45" opacity=".45"/><path d="M128 182c20 7 46 7 66-2" fill="none" stroke="#1b1712" stroke-width="4"/><path d="M160 187c-14-14-30-6-20 2 6 4 14 2 20-2zm0 0c14-15 31-8 21 1-6 4-15 3-21-1zM158 188l-10 22M163 188l12 19" fill="none" stroke="#1b1712" stroke-width="3" stroke-linecap="round"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[my-ds.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node 24 أو أحدث ([[node -v]]).

**٢. نزّل المكتبات، واعمل ملفاتك.** [[npm install]] بيقرا [[package.json]] وينزّل اللي مكتوب فيه جوه [[node_modules]]. مرة واحدة بس:

~~~powershell
cd my-ds
npm install
ni DECISIONS.md, src/index.css, src/Orders.tsx
code .
~~~

~~~bash
cd my-ds
npm install
touch DECISIONS.md src/index.css src/Orders.tsx
code .
~~~

**٣. القرارات الأول، على الورق.** اكتب في [[DECISIONS.md]] خمس ست سطور: لون الخلفية، ولون الزرار، والتدوير، والخط، وسبب كل واحد. «عشان شكله حلو» مش سبب.

**٤. حوّلها لـ [[src/index.css]].** خد أسماء التوكنز من [[index.css]] بتاع «نسيج» وغيّر القيم. زوّد [[band]] و [[on-band]] و [[mark]]: الشريط الأسود اللي فوق بيستخدمهم.

**٥. شغّل [[npm run dev]]** وافتح [[http://localhost:5173]]: صفحة التوثيق فيها كل قطعة بهويتك. ظبّط الألوان هنا قبل ما تبني الشاشة.

**٦. الشاشة:** اكتب [[src/Orders.tsx]] وافتح [[http://localhost:5173/orders.html]]. كل ما إيدك تروح لكلاس لون، اسأل: أنهي مكوّن المفروض يعرف اللون ده؟`,
          done: R`الشاشة المنقولة مفيهاش ولا كلاس لون أو تدوير مكتوب بإيدك برا المكونات، وفيه صفحة توثيق بتعرض كل مكون.`,
          ext: R`اعمل registry بتاعك (ملف JSON زي shadcn) عشان تضيف مكوناتك لأي مشروع بأمر واحد، وزوّد visual regression بلقطات Playwright.`,
          sol: R`~~~text DECISIONS.md
# «بتلة»: قرارات الهوية

| القرار | القيمة | ليه |
|---|---|---|
| الخلفية | $__bt--bg$__bt لون ورق اللف | الورد في المحل بيتلف فيه، فالشاشة شبه الترابيزة |
| الزرار | $__bt--primary$__bt أسود وكلامه برتقاني القطيفة | أسود زي سبورة المحل، ومفيش وردة سودا تتلخبط معاه |
| الحالات | $__btok$__bt أخضر، $__btwarn$__bt بني، $__btdanger$__bt أحمر | المعنى المتعارف عليه، وكل واحد ليه $__bt-soft$__bt للخلفية |
| التدوير | $__bt--radius-lg$__bt و $__bt--radius-xl$__bt = 2px | ورق مقصوص بالمقص، مش أزرار تطبيق. الشارة بس مدوّرة |
| الخط | خط النظام | بيظهر على طول من غير تحميل، وبيدعم العربي |
| المسافات | مقياس Tailwind ($__btgap-6$__bt و $__btp-5$__bt) | مفيش رقم من برّه المقياس في الشاشات |

القاعدة: الشاشة فيها مكوّنات وكلاسات ترتيب بس (grid و gap ومسافات).
أي لون أو تدوير أو ظل مكانه $__btsrc/components$__bt.
~~~

~~~css src/index.css
@import "tailwindcss";

/* the decisions of the shop. The components read these names, so a new identity is this file only */
@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-primary: var(--primary);
  --color-primary-strong: var(--primary-strong);
  --color-on-primary: var(--on-primary);
  --color-primary-soft: var(--primary-soft);
  --color-ok: var(--ok);
  --color-ok-soft: var(--ok-soft);
  --color-warn: var(--warn);
  --color-warn-soft: var(--warn-soft);
  --color-danger: var(--danger);
  --color-danger-soft: var(--danger-soft);
  --color-ring: var(--ring);
  --color-band: var(--band);
  --color-on-band: var(--on-band);
  --color-mark: var(--mark);
  --radius-lg: 2px;
  --radius-xl: 2px;
  --font-sans: "Segoe UI", Tahoma, system-ui, sans-serif;
}

:root {
  color-scheme: light dark;
  --bg: #dcc39c; --surface: #fdf8ee; --fg: #1b1712; --muted: #54483a; --line: #c2a677;
  --primary: #1b1712; --primary-strong: #3d3224; --on-primary: #ffc53d; --primary-soft: #ffd98a; --ok: #2c5e22;
  --ok-soft: #dbeacb; --warn: #7a4a00; --warn-soft: #fbe3b4; --danger: #8f2418; --danger-soft: #f8d9d0;
  --ring: #8a2f00; --band: #1b1712; --on-band: #f8ecd6; --mark: #ffb81c;
}
/* the dark theme gives the same names other values: no component changes */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1d1812; --surface: #2a231a; --fg: #f6ead5; --muted: #c5b394; --line: #4d4030;
    --primary: #ffc53d; --primary-strong: #ffd678; --on-primary: #1b1712; --primary-soft: #4b3610; --ok: #b3d99a;
    --ok-soft: #2a421f; --warn: #f0c06a; --warn-soft: #4d3410; --danger: #f7a594; --danger-soft: #58211a;
    --ring: #ffe0a0; --band: #0f0c08; --on-band: #f8ecd6; --mark: #ffb81c;
  }
}

body { background: var(--bg); color: var(--fg); font-family: var(--font-sans); }
~~~

~~~tsx src/Orders.tsx
import { useState } from "react";
import { Badge } from "./components/ui/badge.tsx";
import { Button } from "./components/ui/button.tsx";
import { Card, CardText, CardTitle } from "./components/ui/card.tsx";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./components/ui/dialog.tsx";
import { Input } from "./components/ui/input.tsx";
import { Shell } from "./components/shell.tsx";
import { orders, statusBadge } from "./orders-data.ts";

const ar = (n: number) => n.toLocaleString("ar-EG", { useGrouping: false });
const money = (n: number) => ar(n) + " ج";

// layout classes only (grid, gap, spacing). Every colour, radius and shadow comes from a component
export default function Orders() {
  const [find, setFind] = useState("");
  const shown = orders.filter(o => o.customer.includes(find.trim()) || String(o.id).includes(find.trim()) || ar(o.id).includes(find.trim()));

  return (
    <Shell here="orders">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-4xl font-extrabold sm:text-5xl">طلبات النهارده</h1>
        <div className="w-full sm:w-72"><Input label="دوّر بالاسم أو رقم الطلب" type="search" value={find} onChange={e => setFind(e.target.value)} /></div>
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map(o => {
          const state = statusBadge[o.status];
          return (
            <li key={o.id} className="grid">
              <Card className="flex flex-col overflow-hidden p-0">
                <img src={o.image} alt="" width={320} height={220} className="w-full" />
                <div className="flex grow flex-col items-start gap-1 p-5">
                  <Badge tone={state.tone}>{state.label}</Badge>
                  <CardTitle as="h2" className="mt-2">{o.customer}، {o.time}</CardTitle>
                  <CardText className="mb-4">طلب {ar(o.id)}، {money(o.total)}</CardText>
                  <Dialog>
                    <DialogTrigger asChild><Button size="sm" className="mt-auto">التفاصيل</Button></DialogTrigger>
                    <DialogContent title={"طلب " + ar(o.id)} description={o.customer + "، " + o.time + "، " + money(o.total)}>
                      <Badge tone={state.tone} look="solid">{state.label}</Badge>
                      <ul className="list-disc space-y-1 ps-5">{o.items.map(i => <li key={i}>{i}</li>)}</ul>
                      <DialogClose asChild><Button className="w-full">تمام</Button></DialogClose>
                    </DialogContent>
                  </Dialog>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-6">{shown.length ? "" : "مفيش طلب بالاسم أو الرقم ده."}</p>
    </Shell>
  );
}
~~~

وده الكارت بعد التعديل، وسببه تحت:

~~~tsx src/components/ui/card.tsx
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

// a card is a few small parts, each one takes className so the page can adjust it
export function Card({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("rounded-xl border border-line bg-surface p-5", className)} {...props} />;
}
// the heading level depends on the page around the card, so the page chooses it (h3 by default)
export function CardTitle({ as: Tag = "h3", className, ...props }: ComponentProps<"h3"> & { as?: "h2" | "h3" | "h4" }) {
  return <Tag className={cn("text-lg font-bold", className)} {...props} />;
}
export function CardText({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mt-1 text-muted", className)} {...props} />;
}
~~~

~~~view 700 900 orders.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بتلة: طلبات النهارده</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:2px;--radius-xl:2px;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-y-0{inset-block:0}.end-0{inset-inline-end:calc(var(--spacing) * 0)}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-inline:auto}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-auto{margin-top:auto}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-10{margin-bottom:calc(var(--spacing) * 10)}.block{display:block}.flex{display:flex}.grid{display:grid}.inline-flex{display:inline-flex}.table{display:table}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-20{height:calc(var(--spacing) * 20)}.min-h-dvh{min-height:100dvh}.w-\[min\(22rem\,85vw\)\]{width:min(22rem,85vw)}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.grow{flex-grow:1}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.list-disc{list-style-type:disc}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-x-8{column-gap:calc(var(--spacing) * 8)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded-full{border-radius:2147483647px}.rounded-lg,.rounded-xl{border-radius:2px}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y-2{border-block-style:var(--tw-border-style);border-block-width:2px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-b-3{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-current{border-color:currentColor}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-muted{border-color:var(--muted)}.border-primary{border-color:var(--primary)}.border-e-transparent{border-inline-end-color:#0000}.bg-band{background-color:var(--band)}.bg-black\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.bg-danger{background-color:var(--danger)}.bg-danger-soft{background-color:var(--danger-soft)}.bg-ok{background-color:var(--ok)}.bg-ok-soft{background-color:var(--ok-soft)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.bg-warn{background-color:var(--warn)}.bg-warn-soft{background-color:var(--warn-soft)}.bg-\[url\(\/images\/kraft\.svg\)\]{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120'%3E%3Cpath d='M0 7l5 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M47 38l6 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M94 69l7 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M29 100l8 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M76 13l9 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M11 44l10 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M58 75l11 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M105 106l5 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M40 19l6 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M87 50l7 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M22 81l8 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M69 112l9 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M4 25l10 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M51 56l11 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M98 87l5 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M33 0l6 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M80 31l7 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M15 62l8 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M62 93l9 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M109 6l10 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M44 37l11 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M91 68l5 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M26 99l6 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M73 12l7 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M8 43l8 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M55 74l9 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3C/svg%3E")}.p-0{padding:0}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-7{padding-block:calc(var(--spacing) * 7)}.py-8{padding-block:calc(var(--spacing) * 8)}.ps-5{padding-inline-start:calc(var(--spacing) * 5)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-danger{color:var(--danger)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-ok{color:var(--ok)}.text-on-band{color:var(--on-band)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.text-warn{color:var(--warn)}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.not-aria-\[current\]\:border-transparent:not([aria-current]){border-color:#0000}@media (hover:hover){.hover\:border-mark:hover{border-color:var(--mark)}.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-1:focus-visible{outline-offset:1px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}.aria-invalid\:border-2[aria-invalid=true]{border-style:var(--tw-border-style);border-width:2px}.aria-invalid\:border-danger[aria-invalid=true]{border-color:var(--danger)}.aria-\[current\]\:border-mark[aria-current]{border-color:var(--mark)}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:w-72{width:calc(var(--spacing) * 72)}.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\:grid-cols-7{grid-template-columns:repeat(7,minmax(0,1fr))}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-\[14rem_1fr\]{grid-template-columns:14rem 1fr}}@media (width>=64rem){.lg\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#dcc39c;--surface:#fdf8ee;--fg:#1b1712;--muted:#54483a;--line:#c2a677;--primary:#1b1712;--primary-strong:#3d3224;--on-primary:#ffc53d;--primary-soft:#ffd98a;--ok:#2c5e22;--ok-soft:#dbeacb;--warn:#7a4a00;--warn-soft:#fbe3b4;--danger:#8f2418;--danger-soft:#f8d9d0;--ring:#8a2f00;--band:#1b1712;--on-band:#f8ecd6;--mark:#ffb81c}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#1d1812;--surface:#2a231a;--fg:#f6ead5;--muted:#c5b394;--line:#4d4030;--primary:#ffc53d;--primary-strong:#ffd678;--on-primary:#1b1712;--primary-soft:#4b3610;--ok:#b3d99a;--ok-soft:#2a421f;--warn:#f0c06a;--warn-soft:#4d3410;--danger:#f7a594;--danger-soft:#58211a;--ring:#ffe0a0;--band:#0f0c08;--on-band:#f8ecd6;--mark:#ffb81c}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root"><div class="min-h-dvh bg-[url(/images/kraft.svg)]"><header class="bg-band text-on-band"><div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4"><p class="flex items-center gap-3 text-2xl font-extrabold"><img alt="" width="44" height="44" src="public/favicon.svg">بتلة</p><nav aria-label="صفحات المحل" class="flex gap-6"><a href="orders.html" class="border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark" aria-current="page">الطلبات</a><a href="index.html" class="border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark">قطع الشاشة</a></nav></div></header><main class="mx-auto max-w-6xl px-6 py-8"><div class="flex flex-wrap items-end justify-between gap-6"><h1 class="text-4xl font-extrabold sm:text-5xl">طلبات النهارده</h1><div class="w-full sm:w-72"><div class="grid content-start gap-1"><label for="_r_0_" class="font-semibold">دوّر بالاسم أو رقم الطلب</label><input id="_r_0_" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" type="search" value=""></div></div></div><ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/roses.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok">اتدفع</span><h2 class="text-lg font-bold mt-2">هالة، ١١ الصبح</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤١، ٤٥٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/single.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">مستني الدفع</span><h2 class="text-lg font-bold mt-2">مروان، الضهر</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤٢، ١٢٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/basket.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary">في الطريق</span><h2 class="text-lg font-bold mt-2">نادية، ٣ العصر</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤٣، ٨٠٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/tulips.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger">اتلغى</span><h2 class="text-lg font-bold mt-2">طارق، ٦ المغرب</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤٤، ٢٥٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li></ul><p role="status" class="mt-6"></p></main></div></div>
</body>
</html>
~~~

~~~view 700 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بتلة: قطع الشاشة</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:2px;--radius-xl:2px;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-y-0{inset-block:0}.end-0{inset-inline-end:calc(var(--spacing) * 0)}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-inline:auto}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-auto{margin-top:auto}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-10{margin-bottom:calc(var(--spacing) * 10)}.block{display:block}.flex{display:flex}.grid{display:grid}.inline-flex{display:inline-flex}.table{display:table}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-20{height:calc(var(--spacing) * 20)}.min-h-dvh{min-height:100dvh}.w-\[min\(22rem\,85vw\)\]{width:min(22rem,85vw)}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.grow{flex-grow:1}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.list-disc{list-style-type:disc}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-x-8{column-gap:calc(var(--spacing) * 8)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded-full{border-radius:2147483647px}.rounded-lg,.rounded-xl{border-radius:2px}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y-2{border-block-style:var(--tw-border-style);border-block-width:2px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-b-3{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-current{border-color:currentColor}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-muted{border-color:var(--muted)}.border-primary{border-color:var(--primary)}.border-e-transparent{border-inline-end-color:#0000}.bg-band{background-color:var(--band)}.bg-black\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.bg-danger{background-color:var(--danger)}.bg-danger-soft{background-color:var(--danger-soft)}.bg-ok{background-color:var(--ok)}.bg-ok-soft{background-color:var(--ok-soft)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.bg-warn{background-color:var(--warn)}.bg-warn-soft{background-color:var(--warn-soft)}.bg-\[url\(\/images\/kraft\.svg\)\]{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120'%3E%3Cpath d='M0 7l5 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M47 38l6 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M94 69l7 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M29 100l8 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M76 13l9 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M11 44l10 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M58 75l11 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M105 106l5 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M40 19l6 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M87 50l7 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M22 81l8 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M69 112l9 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M4 25l10 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M51 56l11 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M98 87l5 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M33 0l6 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M80 31l7 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M15 62l8 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M62 93l9 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M109 6l10 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M44 37l11 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M91 68l5 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M26 99l6 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M73 12l7 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M8 43l8 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M55 74l9 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3C/svg%3E")}.p-0{padding:0}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-7{padding-block:calc(var(--spacing) * 7)}.py-8{padding-block:calc(var(--spacing) * 8)}.ps-5{padding-inline-start:calc(var(--spacing) * 5)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-danger{color:var(--danger)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-ok{color:var(--ok)}.text-on-band{color:var(--on-band)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.text-warn{color:var(--warn)}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.not-aria-\[current\]\:border-transparent:not([aria-current]){border-color:#0000}@media (hover:hover){.hover\:border-mark:hover{border-color:var(--mark)}.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-1:focus-visible{outline-offset:1px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}.aria-invalid\:border-2[aria-invalid=true]{border-style:var(--tw-border-style);border-width:2px}.aria-invalid\:border-danger[aria-invalid=true]{border-color:var(--danger)}.aria-\[current\]\:border-mark[aria-current]{border-color:var(--mark)}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:w-72{width:calc(var(--spacing) * 72)}.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\:grid-cols-7{grid-template-columns:repeat(7,minmax(0,1fr))}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-\[14rem_1fr\]{grid-template-columns:14rem 1fr}}@media (width>=64rem){.lg\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#dcc39c;--surface:#fdf8ee;--fg:#1b1712;--muted:#54483a;--line:#c2a677;--primary:#1b1712;--primary-strong:#3d3224;--on-primary:#ffc53d;--primary-soft:#ffd98a;--ok:#2c5e22;--ok-soft:#dbeacb;--warn:#7a4a00;--warn-soft:#fbe3b4;--danger:#8f2418;--danger-soft:#f8d9d0;--ring:#8a2f00;--band:#1b1712;--on-band:#f8ecd6;--mark:#ffb81c}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#1d1812;--surface:#2a231a;--fg:#f6ead5;--muted:#c5b394;--line:#4d4030;--primary:#ffc53d;--primary-strong:#ffd678;--on-primary:#1b1712;--primary-soft:#4b3610;--ok:#b3d99a;--ok-soft:#2a421f;--warn:#f0c06a;--warn-soft:#4d3410;--danger:#f7a594;--danger-soft:#58211a;--ring:#ffe0a0;--band:#0f0c08;--on-band:#f8ecd6;--mark:#ffb81c}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root"><div class="min-h-dvh bg-[url(/images/kraft.svg)]"><header class="bg-band text-on-band"><div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4"><p class="flex items-center gap-3 text-2xl font-extrabold"><img alt="" width="44" height="44" src="public/favicon.svg">بتلة</p><nav aria-label="صفحات المحل" class="flex gap-6"><a href="orders.html" class="border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark">الطلبات</a><a href="index.html" class="border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark" aria-current="page">قطع الشاشة</a></nav></div></header><main class="mx-auto max-w-6xl px-6 py-8"><h1 class="text-4xl font-extrabold sm:text-5xl">قطع الشاشة</h1><ul aria-label="الألوان" class="mt-6 mb-10 grid grid-cols-4 gap-y-4 sm:grid-cols-7"><li><span class="block h-20 border-y-2 border-fg" style="background: var(--bg);"></span><b class="mt-1 block">ورق اللف</b><code class="text-xs" dir="ltr">--bg</code></li><li><span class="block h-20 border-y-2 border-fg" style="background: var(--surface);"></span><b class="mt-1 block">الكارت</b><code class="text-xs" dir="ltr">--surface</code></li><li><span class="block h-20 border-y-2 border-fg" style="background: var(--primary);"></span><b class="mt-1 block">الزرار</b><code class="text-xs" dir="ltr">--primary</code></li><li><span class="block h-20 border-y-2 border-fg" style="background: var(--primary-soft);"></span><b class="mt-1 block">القطيفة</b><code class="text-xs" dir="ltr">--primary-soft</code></li><li><span class="block h-20 border-y-2 border-fg" style="background: var(--ok);"></span><b class="mt-1 block">تمام</b><code class="text-xs" dir="ltr">--ok</code></li><li><span class="block h-20 border-y-2 border-fg" style="background: var(--warn);"></span><b class="mt-1 block">استنى</b><code class="text-xs" dir="ltr">--warn</code></li><li><span class="block h-20 border-y-2 border-fg" style="background: var(--danger);"></span><b class="mt-1 block">غلط</b><code class="text-xs" dir="ltr">--danger</code></li></ul><section aria-labelledby="Button" class="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]"><div><h2 id="Button" class="text-2xl font-extrabold">Button</h2><p>المليان مرة واحدة في الكارت.</p></div><div class="flex flex-wrap items-center gap-3"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4">ابعت البوكيه</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary-soft text-primary hover:bg-primary/25 active:bg-primary/35 h-10 px-4">زوّد كارت</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">غيّر الميعاد</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4">رجوع</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm">صغير</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4" disabled="" aria-busy="true"><span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"></span>بيحفظ</button></div></section><section aria-labelledby="Badge" class="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]"><div><h2 id="Badge" class="text-2xl font-extrabold">Badge</h2><p>حالة الطلب، بكلمة ولون.</p></div><div class="flex flex-wrap items-center gap-3"><p class="flex flex-wrap gap-2"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok">اتدفع</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">مستني الدفع</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary">في الطريق</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger">اتلغى</span></p><p class="flex flex-wrap gap-2"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-ok">اتدفع</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-warn">مستني الدفع</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-primary">في الطريق</span><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-danger">اتلغى</span></p></div></section><section aria-labelledby="Card" class="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]"><div><h2 id="Card" class="text-2xl font-extrabold">Card</h2><p>طلب واحد، أو صنف واحد.</p></div><div class="flex flex-wrap items-center gap-3"><section class="rounded-xl border border-line bg-surface p-5 w-full sm:w-72"><h3 class="text-lg font-bold">قطيفة بلدي</h3><p class="mt-1 text-muted">الربطة ١٢ وردة، بتعيش أسبوع.</p></section></div></section><section aria-labelledby="Input" class="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]"><div><h2 id="Input" class="text-2xl font-extrabold">Input</h2><p>خانة باسمها وغلطتها.</p></div><div class="flex flex-wrap items-center gap-3"><div class="grid w-full gap-4 sm:grid-cols-2"><div class="grid content-start gap-1"><label for="_r_0_" class="font-semibold">اسم المستلم</label><input id="_r_0_" aria-describedby="_r_0_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger"><p id="_r_0_-note" class="text-sm text-muted">اللي هيتكتب على الكارت</p></div><div class="grid content-start gap-1"><label for="_r_1_" class="font-semibold">الموبايل</label><input id="_r_1_" aria-invalid="true" aria-describedby="_r_1_-note" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" type="tel" value="0100"><p id="_r_1_-note" class="text-sm text-danger">الرقم ناقص</p></div></div></div></section><section aria-labelledby="Dialog" class="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]"><div><h2 id="Dialog" class="text-2xl font-extrabold">Dialog</h2><p>سؤال قبل حاجة مترجعش.</p></div><div class="flex flex-wrap items-center gap-3"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" aria-haspopup="dialog" aria-expanded="false" data-state="closed">الغي الطلب</button></div></section><section aria-labelledby="Sheet" class="grid gap-x-8 gap-y-4 border-t-2 border-fg py-7 md:grid-cols-[14rem_1fr]"><div><h2 id="Sheet" class="text-2xl font-extrabold">Sheet</h2><p>فلاتر أو تفاصيل على الجنب.</p></div><div class="flex flex-wrap items-center gap-3"><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress border border-primary text-primary hover:bg-primary-soft active:bg-primary/25 h-10 px-4" aria-haspopup="dialog" aria-expanded="false" data-state="closed">فلاتر</button></div></section></main></div></div>
</body>
</html>
~~~

وده شكل «التفاصيل» لما تتفتح:

~~~view 640 560 dialog.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بتلة: طلبات النهارده</title>
<style>
/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:"Segoe UI", Tahoma, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-black:#000;--spacing:.25rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--radius-lg:2px;--radius-xl:2px;--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Segoe UI", Tahoma, system-ui, sans-serif;--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.fixed{position:fixed}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-y-0{inset-block:0}.end-0{inset-inline-end:calc(var(--spacing) * 0)}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-inline:auto}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-auto{margin-top:auto}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-10{margin-bottom:calc(var(--spacing) * 10)}.block{display:block}.flex{display:flex}.grid{display:grid}.inline-flex{display:inline-flex}.table{display:table}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-20{height:calc(var(--spacing) * 20)}.min-h-dvh{min-height:100dvh}.w-\[min\(22rem\,85vw\)\]{width:min(22rem,85vw)}.w-\[min\(28rem\,calc\(100vw-2rem\)\)\]{width:min(28rem,100vw - 2rem)}.w-full{width:100%}.max-w-6xl{max-width:var(--container-6xl)}.grow{flex-grow:1}.-translate-y-1\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-spin{animation:var(--animate-spin)}.list-disc{list-style-type:disc}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-x-8{column-gap:calc(var(--spacing) * 8)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded-full{border-radius:2147483647px}.rounded-lg,.rounded-xl{border-radius:2px}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y-2{border-block-style:var(--tw-border-style);border-block-width:2px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-b-3{border-bottom-style:var(--tw-border-style);border-bottom-width:3px}.border-current{border-color:currentColor}.border-fg{border-color:var(--fg)}.border-line{border-color:var(--line)}.border-muted{border-color:var(--muted)}.border-primary{border-color:var(--primary)}.border-e-transparent{border-inline-end-color:#0000}.bg-band{background-color:var(--band)}.bg-black\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.bg-danger{background-color:var(--danger)}.bg-danger-soft{background-color:var(--danger-soft)}.bg-ok{background-color:var(--ok)}.bg-ok-soft{background-color:var(--ok-soft)}.bg-primary{background-color:var(--primary)}.bg-primary-soft{background-color:var(--primary-soft)}.bg-surface{background-color:var(--surface)}.bg-warn{background-color:var(--warn)}.bg-warn-soft{background-color:var(--warn-soft)}.bg-\[url\(\/images\/kraft\.svg\)\]{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120'%3E%3Cpath d='M0 7l5 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M47 38l6 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M94 69l7 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M29 100l8 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M76 13l9 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M11 44l10 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M58 75l11 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M105 106l5 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M40 19l6 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M87 50l7 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M22 81l8 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M69 112l9 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M4 25l10 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M51 56l11 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M98 87l5 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M33 0l6 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M80 31l7 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M15 62l8 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M62 93l9 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M109 6l10 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M44 37l11 1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M91 68l5 -1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M26 99l6 0' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M73 12l7 1' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M8 43l8 -1' stroke='%23fff2d8' stroke-opacity='.16' stroke-width='1.2'/%3E%3Cpath d='M55 74l9 0' stroke='%237a5426' stroke-opacity='.16' stroke-width='1.2'/%3E%3C/svg%3E")}.p-0{padding:0}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-7{padding-block:calc(var(--spacing) * 7)}.py-8{padding-block:calc(var(--spacing) * 8)}.ps-5{padding-inline-start:calc(var(--spacing) * 5)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-danger{color:var(--danger)}.text-fg{color:var(--fg)}.text-muted{color:var(--muted)}.text-ok{color:var(--ok)}.text-on-band{color:var(--on-band)}.text-on-primary{color:var(--on-primary)}.text-primary{color:var(--primary)}.text-warn{color:var(--warn)}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.not-aria-\[current\]\:border-transparent:not([aria-current]){border-color:#0000}@media (hover:hover){.hover\:border-mark:hover{border-color:var(--mark)}.hover\:bg-primary-soft:hover{background-color:var(--primary-soft)}.hover\:bg-primary-strong:hover{background-color:var(--primary-strong)}.hover\:bg-primary\/25:hover{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.hover\:bg-primary\/25:hover{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}}.focus-visible\:outline-3:focus-visible{outline-style:var(--tw-outline-style);outline-width:3px}.focus-visible\:outline-offset-1:focus-visible{outline-offset:1px}.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\:outline-ring:focus-visible{outline-color:var(--ring)}.active\:bg-primary-strong\/85:active{background-color:var(--primary-strong)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary-strong\/85:active{background-color:color-mix(in oklab, var(--primary-strong) 85%, transparent)}}.active\:bg-primary\/25:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/25:active{background-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.active\:bg-primary\/35:active{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.active\:bg-primary\/35:active{background-color:color-mix(in oklab, var(--primary) 35%, transparent)}}.disabled\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\:opacity-50:disabled{opacity:.5}.aria-busy\:cursor-progress[aria-busy=true]{cursor:progress}.aria-invalid\:border-2[aria-invalid=true]{border-style:var(--tw-border-style);border-width:2px}.aria-invalid\:border-danger[aria-invalid=true]{border-color:var(--danger)}.aria-\[current\]\:border-mark[aria-current]{border-color:var(--mark)}@media (prefers-reduced-motion:reduce){.motion-reduce\:animate-none{animation:none}}@media (width>=40rem){.sm\:w-72{width:calc(var(--spacing) * 72)}.sm\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\:grid-cols-7{grid-template-columns:repeat(7,minmax(0,1fr))}.sm\:text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}}@media (width>=48rem){.md\:grid-cols-\[14rem_1fr\]{grid-template-columns:14rem 1fr}}@media (width>=64rem){.lg\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;--bg:#dcc39c;--surface:#fdf8ee;--fg:#1b1712;--muted:#54483a;--line:#c2a677;--primary:#1b1712;--primary-strong:#3d3224;--on-primary:#ffc53d;--primary-soft:#ffd98a;--ok:#2c5e22;--ok-soft:#dbeacb;--warn:#7a4a00;--warn-soft:#fbe3b4;--danger:#8f2418;--danger-soft:#f8d9d0;--ring:#8a2f00;--band:#1b1712;--on-band:#f8ecd6;--mark:#ffb81c}@media (prefers-color-scheme:dark){:root{--lightningcss-light: ;--lightningcss-dark:initial;--bg:#1d1812;--surface:#2a231a;--fg:#f6ead5;--muted:#c5b394;--line:#4d4030;--primary:#ffc53d;--primary-strong:#ffd678;--on-primary:#1b1712;--primary-soft:#4b3610;--ok:#b3d99a;--ok-soft:#2a421f;--warn:#f0c06a;--warn-soft:#4d3410;--danger:#f7a594;--danger-soft:#58211a;--ring:#ffe0a0;--band:#0f0c08;--on-band:#f8ecd6;--mark:#ffb81c}}body{background:var(--bg);color:var(--fg);font-family:var(--font-sans)}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body>
<div id="root" data-aria-hidden="true" aria-hidden="true"><div class="min-h-dvh bg-[url(/images/kraft.svg)]"><header class="bg-band text-on-band"><div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4"><p class="flex items-center gap-3 text-2xl font-extrabold"><img alt="" width="44" height="44" src="public/favicon.svg">بتلة</p><nav aria-label="صفحات المحل" class="flex gap-6"><a href="orders.html" class="border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark" aria-current="page">الطلبات</a><a href="index.html" class="border-b-3 py-1 font-semibold aria-[current]:border-mark not-aria-[current]:border-transparent hover:border-mark">قطع الشاشة</a></nav></div></header><main class="mx-auto max-w-6xl px-6 py-8"><div class="flex flex-wrap items-end justify-between gap-6"><h1 class="text-4xl font-extrabold sm:text-5xl">طلبات النهارده</h1><div class="w-full sm:w-72"><div class="grid content-start gap-1"><label for="_r_0_" class="font-semibold">دوّر بالاسم أو رقم الطلب</label><input id="_r_0_" class="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-fg focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-danger" type="search" value=""></div></div></div><ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/roses.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-ok-soft text-ok">اتدفع</span><h2 class="text-lg font-bold mt-2">هالة، ١١ الصبح</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤١، ٤٥٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/single.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-warn-soft text-warn">مستني الدفع</span><h2 class="text-lg font-bold mt-2">مروان، الضهر</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤٢، ١٢٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/basket.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-primary-soft text-primary">في الطريق</span><h2 class="text-lg font-bold mt-2">نادية، ٣ العصر</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤٣، ٨٠٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="true" data-state="open" aria-controls="radix-_r_6_">التفاصيل</button></div></section></li><li class="grid"><section class="rounded-xl border border-line bg-surface flex flex-col overflow-hidden p-0"><img alt="" width="320" height="220" class="w-full" src="public/images/tulips.svg"><div class="flex grow flex-col items-start gap-1 p-5"><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold bg-danger-soft text-danger">اتلغى</span><h2 class="text-lg font-bold mt-2">طارق، ٦ المغرب</h2><p class="mt-1 text-muted mb-4">طلب ١٠٤٤، ٢٥٠ ج</p><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-8 px-3 text-sm mt-auto" aria-haspopup="dialog" aria-expanded="false" data-state="closed">التفاصيل</button></div></section></li></ul><p role="status" class="mt-6"></p></main></div></div>
<span data-radix-focus-guard="" tabindex="0" style="outline: none; opacity: 0; position: fixed; pointer-events: none;"></span>
<div data-state="open" class="fixed inset-0 z-40 bg-black/55" data-aria-hidden="true" aria-hidden="true" style="pointer-events: auto;"></div>
<div role="dialog" id="radix-_r_6_" data-state="open" class="fixed inset-x-0 top-1/2 z-50 mx-auto w-[min(28rem,calc(100vw-2rem))] -translate-y-1/2 space-y-4 rounded-xl bg-surface p-6 text-fg shadow-2xl" tabindex="-1" aria-labelledby="radix-_r_5_" aria-describedby="radix-_r_9_" style="pointer-events: auto;"><h2 id="radix-_r_5_" class="text-xl font-bold">طلب ١٠٤٣</h2><p id="radix-_r_9_" class="text-muted">نادية، ٣ العصر، ٨٠٠ ج</p><span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold text-on-primary bg-primary">في الطريق</span><ul class="list-disc space-y-1 ps-5"><li>سلة ورد كبيرة</li><li>علبة شوكولاتة</li></ul><button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong/85 h-10 px-4 w-full">تمام</button></div>
<span data-radix-focus-guard="" tabindex="0" style="outline: none; opacity: 0; position: fixed; pointer-events: none;"></span>
</body>
</html>
~~~

المعاينات دي الصفحات بعد ما React رسمها، من غير JavaScript: البحث و «التفاصيل» مش هيشتغلوا هنا. عندك شغّلها بـ [[npm run dev]].

**هتشوف إيه:** شريط أسود فيه قطيفة، وتحته ورق لف. وعليه ٤ طلبات، كل واحد برسمة البوكيه بتاعه، وحالته، ومعاده، وزرار «التفاصيل».

**نفس المكوّنات، محل تاني:** مفتحتش ولا ملف في [[ui/]] عشان الألوان ولا التدوير. الأسامي اللي المكوّنات بتقراها هي هي ([[bg-primary]] و [[text-muted]])، والقيم اتغيّرت في [[index.css]].

**التدوير كمان توكن:** ‏Tailwind بيجيب [[rounded-lg]] و [[rounded-xl]] من [[--radius-lg]] و [[--radius-xl]]. كتبتهم 2px في [[@theme]]، فالزراير والكروت والخانات والنوافذ بقوا بحروف مقصوصة مرة واحدة. والشارة فضلت مدوّرة لأنها [[rounded-full]]، ودي مش من التوكنز دي.

**الاختبار الحقيقي للـ design system:** دوّرت في [[Orders.tsx]] على [[bg-]] و [[border-]] و [[ring-]] و [[rounded-]] و [[shadow-]] و [[text-]] اللي للألوان: صفر. كل اللي فيها ترتيب ([[grid]] و [[gap]] و [[p-5]]) ومقاس العنوان ([[text-4xl]])، ومكوّنات.

**[[p-0]] كسبت:** الرسمة لازم توصل لحرف الكارت، والكارت عنده [[p-5]]. ‏[[className="overflow-hidden p-0"]] من برّه شالتها، من غير ما أعمل نوع كارت جديد.

**الحالة بتختار الشارة، مش الشاشة:** ‏[[statusBadge]] في [[orders-data.ts]] بيقول إن [[paid]] شارتها [[ok]] وكلمتها «اتدفع». الشاشة بتاخد اللي مكتوب قدام حالة الطلب وخلاص، ومتعرفش أخضر من أحمر.

**البحث بيقبل الرقم بالشكلين:** جرّبت [[1042]] و [[١٠٤٤]] و «نادية»، كل واحدة جابت طلبها. ولو مفيش نتيجة بتظهر جملة جوه [[role="status"]]، فقارئ الشاشة بيقولها.

**صفحتين في مشروع واحد:** ‏[[input]] في [[vite.config.ts]] فيه الصفحتين. جرّبت أشيله: [[npm run build]] طلّع [[index.html]] لوحده، والطلبات مش موجودة، مع إنها كانت شغالة عادي في [[npm run dev]]. ولو لقيت مشاريع قديمة كاتبة [[build.rollupOptions.input]] فهي نفس الفكرة باسمها القديم.

**الشاشة غيّرت المكتبة:** ‏[[CardTitle]] كان دايمًا [[h3]]. في توثيق «نسيج» ده صح، لأن الكروت جوه أقسام عنوانها [[h2]]. هنا الكروت تحت [[h1]] على طول، و axe قال [[heading-order]]: مستوى اتنط. مستوى العنوان بيعتمد على الصفحة مش على الكارت، فـ [[CardTitle]] بقى بياخد [[as="h2"]]، ولو محدش قال حاجة بيفضل [[h3]]. ده المقصود من المشروع: المكتبة بتتعدّل لما شاشة حقيقية تتنقل ليها.

| اللي اتقاس في Chrome 159 | الرقم |
|---|---|
| تدوير الكارت والزرار | 2px و 2px، ومن غير التوكنز كان 12px و 8px |
| [[npm run build]] | [[orders]] ‏2.76 kB، و [[docs]] ‏3.72 kB، والمشترك بينهم 310.84 kB في ملف واحد |
| «التفاصيل» و Escape | النافذة بعنوان «طلب ١٠٤٣» وفيها صنفين، والـ focus رجع لنفس الزرار |

و axe صفر مشاكل في الصفحتين، على 320 و 360 و 390 و 1200، في الوضعين.` }
      ],
      items: [
        {
          cmd: "cn()",
          ref: [
            { t: "clsx (GitHub)", url: "https://github.com/lukeed/clsx" },
            { t: "tailwind-merge (GitHub)", url: "https://github.com/dcastil/tailwind-merge" },
            { t: "shadcn/ui: Manual installation (lib/utils و cn)", url: "https://ui.shadcn.com/docs/installation/manual" },
          ],
          title: "دمج الكلاسات من غير ما يتخانقوا",
          desc: R`[[cn()]] دالة صغيرة في كل مشروع shadcn: [[clsx]] بيجمّع الكلاسات ويشيل الشرطية اللي false، و [[twMerge]] بيحل التعارض: لو فيه [[px-4]] و [[px-6]] بيسيب الأخير بس.

ودي بتخلي المكون ياخد [[className]] من برا ويغلب الافتراضي بتاعه بأمان.`,
          example: R`// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
// الاستخدام
cn("px-4 py-2", isActive && "bg-brand text-white", { "opacity-50": disabled });
cn("px-4 bg-gray-100", "px-6"); // "bg-gray-100 px-6"
cn("text-sm text-gray-600", className);`,
          try: R`في مشروع الـ lab سطّب [[clsx tailwind-merge]] واعمل [[cn]]. اطبع [[cn("p-2", "px-4")]] و [[cn("px-4", "p-2")]] وقارن: الأولى بتسيب الاتنين (px-4 بيغلب الجزء الأفقي بس)، والتانية بتسيب [[p-2]] بس.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب ناتج كل سطر قبل ما تشغّله: [[cn("p-4", "px-6")]]، و [[cn("px-6", "p-4")]]، و [[cn("mt-2", "my-4")]]، و [[cn("my-4", "mt-2")]]، و [[cn("a", 0 && "b", ["c", { d: true, e: false }])]].`, done: R`بـ clsx 2.1.1 و tailwind-merge 3.7.0: [["p-4 px-6"]]، و [["p-4"]]، و [["my-4"]]، و [["my-4 mt-2"]]، و [["a c d"]]. وفهمت إن الأخير بيكسب لو بيغطي اللي قبله كله، وإن الأدق بعد العام بيتساب (mt-2 بعد my-4 بيعدّل حتة منه بس).`, sol: R`~~~js lib/utils.mjs
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
~~~

~~~js predict.mjs
import { cn } from "./lib/utils.mjs";

console.log(cn("p-4", "px-6"));
console.log(cn("px-6", "p-4"));
console.log(cn("mt-2", "my-4"));
console.log(cn("my-4", "mt-2"));
console.log(cn("a", 0 && "b", ["c", { d: true, e: false }]));
~~~

~~~bash
npm i clsx@2.1.1 tailwind-merge@3.7.0
node predict.mjs
~~~

**القاعدة:** [[clsx]] بيجمّع القيم ويشيل الفاضي، و [[twMerge]] بيمشي من الآخر للأول ويحذف اللي اتغطى.

- [[cn("p-4", "px-6")]]: [[px-6]] أدق وجاي بعد [[p-4]]، فبيعدّل حتة منه بس. الاتنين يفضلوا.
- [[cn("px-6", "p-4")]]: [[p-4]] الأخير بيغطي كل الاتجاهات، فـ [[px-6]] مبقالهاش لزمة.
- [[cn("mt-2", "my-4")]]: نفس الكلام، [[my-4]] بيغطي فوق وتحت.
- [[cn("my-4", "mt-2")]]: [[mt-2]] بيعدّل فوق بس.
- الأخير: [[0 && "b"]] قيمته [[0]] فبيتشال، والـ array بيتفرد، والـ object بياخد المفاتيح اللي قيمتها true.

**الغلطة الشائعة:** تفتكر إن «الأخير بيكسب» معناها الأخير بس يفضل. لو الأخير أضيق من اللي قبله، الاتنين بيفضلوا، وده الصح.

~~~text الناتج
p-4 px-6
p-4
my-4
my-4 mt-2
a c d
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** في [[@theme]] فيه [[--text-display: 3rem]]، والعنوان [[cn("text-white", "text-display")]] بيطلع أسود. اطبع الناتج وصلّح.`, done: R`[[cn]] رجّع [["text-display"]] بس: tailwind-merge مش عارف [[display]] حجم، فاعتبره لون ومسح [[text-white]]. بعد [[extendTailwindMerge({ extend: { theme: { text: ["display"] } } })]] الناتج [["text-white text-display"]]، و [[cn("text-lg", "text-display")]] بقت [["text-display"]].`, sol: R`~~~js fix.mjs
import { clsx } from "clsx";
import { twMerge, extendTailwindMerge } from "tailwind-merge";

// قبل: tailwind-merge العادي مش عارف إن display حجم خط
const before = (...i) => twMerge(clsx(i));
console.log(before("text-white", "text-display"));

// بعد: بنعرّفه على التوكن بتاعنا
const merge = extendTailwindMerge({ extend: { theme: { text: ["display"] } } });
const cn = (...i) => merge(clsx(i));
console.log(cn("text-white", "text-display"));
console.log(cn("text-lg", "text-display"));
~~~

**ليه [[text-white]] اتمسحت:** [[text-*]] في Tailwind معناه حاجتين: لون أو حجم. tailwind-merge بيعرف الأحجام المشهورة ([[text-lg]] وأخواتها)، بس [[--text-display]] توكن انت اللي عملته. فلما شاف [[text-display]] مش عارفها حجم، اعتبرها لون، فحذف اللون اللي قبلها.

**التصليح:** [[extendTailwindMerge]] بيقوله إن [[display]] حجم خط. دلوقتي [[text-white]] و [[text-display]] مش متعارضين، و [[text-lg]] و [[text-display]] متعارضين صح.

**الغلطة الشائعة:** تلف حوالين المشكلة وتحط [[!text-white]]. كده الباج فاضل لكل مكوّن تاني. وأي توكن custom في [[@theme]] من namespace بيتشارك معناه ([[text-]] و [[shadow-]] و [[rounded-]]) لازم تعرّفه لـ tailwind-merge. احفظ [[cn]] في مكان واحد.

~~~text الناتج
text-display                 ← قبل: text-white اتمسحت
text-white text-display      ← بعد
text-display                 ← text-lg و text-display: واحد بس، وده الصح
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** [[cn.test.mjs]] بـ [[node:test]] فيه ٦ حالات على الأقل: تعارض، وشرط false، و object، و array، و undefined، و variant زي [[hover:]] و [[md:]] مع بعض.`, done: R`[[node --test]] بيعدّي كله، وفيه حالة [[cn("hover:bg-gray-100", "hover:bg-gray-200", "md:bg-white")]] = [["hover:bg-gray-200 md:bg-white"]]، ولو كسرت cn (شيلت twMerge) ٣ اختبارات على الأقل بتفشل.`, sol: R`~~~js cn.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { cn } from "./lib/utils.mjs";

test("التعارض: الأخير بيكسب", () => {
  assert.equal(cn("p-2", "p-4"), "p-4");
});
test("شرط false بيتشال", () => {
  assert.equal(cn("a", false && "b", null, "c"), "a c");
});
test("object: المفاتيح اللي قيمتها true بس", () => {
  assert.equal(cn({ a: true, b: false, c: 1 }), "a c");
});
test("array متداخل", () => {
  assert.equal(cn(["a", ["b"]], "c"), "a b c");
});
test("undefined مبيطلعش كلمة undefined", () => {
  assert.equal(cn("a", undefined), "a");
});
test("كل variant ليه حسابه لوحده", () => {
  assert.equal(cn("hover:bg-gray-100", "hover:bg-gray-200", "md:bg-white"), "hover:bg-gray-200 md:bg-white");
});
test("اتنين variants مع بعض", () => {
  assert.equal(cn("md:hover:p-2", "md:hover:p-4"), "md:hover:p-4");
});
~~~

~~~bash
node --test cn.test.mjs
~~~

**ليه الحالات دي:** كل واحدة بتحرس سلوك مختلف. التعارض بيحرس [[twMerge]]، والباقي بيحرس [[clsx]]، وآخر حالتين بيتأكدوا إن كل variant ليه حسابه لوحده: [[hover:bg-gray-100]] مبتتعارضش مع [[md:bg-white]].

**جرّب تكسره:** شيل [[twMerge]] من [[cn]] وشغّل تاني. الاختبار اللي بيعدّي في كل الحالات مش اختبار.

**الغلطة الشائعة:** تكتب اختبار بيقارن النتيجة بنفس الدالة، زي [[assert.equal(cn("a"), cn("a"))]]. دايمًا اكتب القيمة المتوقعة بالحرف.

~~~text الناتج
cn سليم:
ℹ tests 7
ℹ pass 7
ℹ fail 0

بعد ما شيلت twMerge:
ℹ tests 7
ℹ pass 4
ℹ fail 3
✖ التعارض: الأخير بيكسب
✖ كل variant ليه حسابه لوحده
✖ اتنين variants مع بعض
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** component [[NavLink]] بياخد [[href]] و [[active]] و [[className]]: كلاسات أساسية، و [[active && "bg-brand text-white"]]، والـ className آخر حاجة. استخدمه في navbar وغيّر لون لينك واحد من برا.`, done: R`اللينك النشط بس عليه الخلفية، و [[aria-current="page"]] عليه، واللينك اللي اديته [[className="text-red-600"]] لونه اتغير والباقي زي ما هو، ومفيش لينك فيه كلاسين لون في الـ DOM.`, sol: R`~~~tsx NavLink.tsx
import { cn } from "./cn";

type Props = React.ComponentProps<"a"> & { active?: boolean };

export function NavLink({ active, className, ...props }: Props) {
  return (
    <a
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100",
        active && "bg-brand text-white hover:bg-brand",
        className
      )}
      {...props}
    />
  );
}
~~~

~~~tsx main.tsx
import { createRoot } from "react-dom/client";
import { NavLink } from "./NavLink";

createRoot(document.getElementById("root")!).render(
  <main>
  <h1 className="p-4 text-2xl font-bold">متجر النور</h1>
  <nav aria-label="الرئيسية" className="flex gap-2 p-4">
    <NavLink href="/" active>الرئيسية</NavLink>
    <NavLink href="/products">المنتجات</NavLink>
    <NavLink href="/offers" className="text-red-600">العروض</NavLink>
  </nav>
  </main>
);
~~~

و [[cn.ts]] بتاعك من الدرس، و [[in.css]] فيه [[--color-brand]].

**الترتيب في [[cn()]] هو المعنى:** الأساس الأول، وبعده حالة active، و [[className]] آخر حاجة. كده اللي بيستخدم المكوّن هو صاحب الكلمة الأخيرة. و twMerge بيشيل [[text-gray-700]] لما ييجي لون تاني، فمفيش كلاسين لون على نفس العنصر.

**[[aria-current="page"]]:** قارئ الشاشة بيقول «الصفحة الحالية». اللون لوحده ميقولش ده لحد مش شايف.

**[[undefined]] مش [[false]]:** لو كتبت [[aria-current={active}]] هيطلع [[aria-current="false"]] على كل لينك. [[undefined]] بيشيل الـ attribute.

**الغلطة الشائعة:** تحط [[className]] في الأول، فكلاسات الأساس تكسب ومحدش يقدر يغيّر حاجة من برا.

~~~text الناتج
الرئيسية   class: rounded-lg px-3 py-2 bg-brand text-white hover:bg-brand
           aria-current="page" ، اللون rgb(255, 255, 255)
المنتجات   class: rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100
العروض     class: rounded-lg px-3 py-2 hover:bg-gray-100 text-red-600
           (text-gray-700 اتشالت)

axe صفر
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** [[clsx("px-6", "px-2")]] من غير twMerge: الـ div بيبقى عليه الكلاسين. اعمل build وقيس [[padding-left]]: أنهي واحد كسب؟ وليه مش «الأخير في الـ class»؟`, done: R`كسب [[px-6]] (24px) رغم إن [[px-2]] آخر حاجة في الـ class، لأن ترتيب الكلاسات في الـ HTML ملوش لازمة: اللي بيكسب الأخير في **ملف الـ CSS**، و Tailwind حاطط [[.px-6]] بعد [[.px-2]]. وده بالظبط اللي twMerge بيحله.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>مين كسب</title><link rel="stylesheet" href="out.css"></head>
<body>
<div id="a" class="px-6 px-2">px-6 الأول</div>
<div id="b" class="px-2 px-6">px-2 الأول</div>
</body>
</html>
~~~

~~~bash
npx @tailwindcss/cli -i in.css -o out.css
~~~

**ليه مش «الأخير في الـ class»:** لما كلاسين ليهم نفس الـ specificity، اللي بيكسب هو اللي جاي أخيرًا في **ملف الـ CSS**. ترتيب الأسماء جوه attribute [[class]] ملوش أي معنى عند المتصفح، ده مجرد set.

والعنصرين هنا ترتيبهم مختلف في الـ HTML، والنتيجة واحدة، لأن [[.px-6]] جاية بعد [[.px-2]] في [[out.css]].

**عشان كده twMerge موجود:** بيشيل الكلاس المغلوب من الأول، فمش بتبقى تحت رحمة ترتيب الملف.

**الغلطة الشائعة:** تعكس الكلاسات في الـ HTML وتستغرب إن مفيش حاجة اتغيرت.

~~~text الناتج
class="px-6 px-2"   padding-left = 24px
class="px-2 px-6"   padding-left = 24px

مكان القاعدة في out.css: .px-2 عند 4641 ، .px-6 عند 4701
يعني px-6 بعدها، فبتكسب في الحالتين.
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>مين كسب</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.px-2{padding-inline:calc(var(--spacing) * 2)}.px-6{padding-inline:calc(var(--spacing) * 6)}}
</style></head>
<body>
<div id="a" class="px-6 px-2">px-6 الأول</div>
<div id="b" class="px-2 px-6">px-2 الأول</div>
</body>
</html>
~~~` },
          ],
          deep: {
            why: R`لو مكون Button فيه [[px-4]] وانت عايز زرار معين [[px-6]]، والـ className بيتضاف جنبه، هيبقى عندك [[px-4 px-6]]. مين يكسب؟ مش اللي مكتوب آخر في الـ className، اللي مكتوب آخر في ملف الـ CSS الناتج، ودا مش في إيدك. twMerge بيشيل [[px-4]] خالص فمفيش خناقة.`,
            how: R`[[clsx]] مجرد تجميع: [[clsx("a", false && "b", { c: true, d: false }, ["e"])]] = [[a c e]]. مبيعرفش حاجة عن Tailwind.

[[twMerge]] عنده خريطة بكل مجموعات Tailwind: كل كلاس بيتصنف (padding-x، و background-color، و font-size...) ومعاه الـ variants بتاعته ([[hover:]] و [[md:]]). لما يلاقي اتنين في نفس المجموعة بنفس الـ variants، بيسيب الأخير. وبيفهم العلاقات: [[p-2]] بعد [[px-4]] يشيل px-4، بس [[px-4]] بعد [[p-2]] يسيبهم الاتنين.

الترتيب مهم: [[cn(defaults, className)]] عشان اللي جاي من برا يكسب. لو عكست، الافتراضي هيغلب اللي المستخدم طالبه.

tailwind-merge v3 لـ Tailwind v4 (و v2.6 لـ v3). الألوان الجديدة من [[@theme]] بيفهمها لوحده، بس أحجام خط أو مسافات بأسماء جديدة ([[--text-hero]]) لازم تعرّفه بيها بـ [[extendTailwindMerge]]، وإلا ممكن يفتكر [[text-hero]] لون ويشيل [[text-white]] اللي معاه.`,
            when: "أي مكون بياخد className من برا، وأي كلاسات شرطية. ولكلاسات ثابتة في مكان واحد، string عادي كفاية.",
            mistakes: R`template literal بدل cn: [[className={$__bt$__{base} $__{className}$__bt}]] فالتعارض مش بيتحل. وترتيب معكوس ([[cn(className, defaults)]]). وتوكن حجم خط مخصص من غير extendTailwindMerge، فيضيع اللون أو الحجم من غير سبب واضح.`
          },
          teach: R`## دالة من سطر واحد بتحل مشكلة حقيقية

[[cn]] بتاخد كلاسات بأي شكل (strings، وشروط، و objects) وترجّع string واحد نضيف مفيهوش كلاسين بيتخانقوا على نفس الخاصية. جربنا كل سطر في المثال بـ Node (clsx 2.1.1 و tailwind-merge 3.7.0)، والكلاسات نفسها في صفحة Vite بـ Tailwind 4.3.3 في Chrome.

---

## ١. المشكلة الأول: مين يكسب في [[px-6 px-4]]؟

حطينا الاتنين على نفس الـ div بترتيبين مختلفين وقرينا الـ padding:

~~~text getComputedStyle في Chrome
class="px-6 px-4"   paddingLeft = 24px
class="px-4 px-6"   paddingLeft = 24px
~~~

في الحالتين [[px-6]] كسب (24px)، حتى لما كان الأول في الـ class. ليه؟ لأن ترتيب الكلاسات جوه [[class]] ملوش أي لازمة في CSS. لما قاعدتين ليهم نفس الـ specificity (كلاس واحد)، اللي **مكتوبة آخر في ملف الـ CSS** هي اللي بتكسب. وده ملف الـ CSS اللي Tailwind طلّعه:

~~~text من الـ CSS الناتج
.px-4{padding-inline:calc(var(--spacing) * 4)}
.px-6{padding-inline:calc(var(--spacing) * 6)}
~~~

[[.px-6]] مكتوبة بعد [[.px-4]]، فهي اللي بتكسب دايمًا. يعني لو مكون فيه [[px-6]] افتراضي، وانت بعتله [[px-4]] من برا، طلبك هيتجاهل من غير أي error. ده بالظبط اللي [[cn]] جاية تحله.

---

## ٢. ملف [[lib/utils.ts]] سطر سطر

### [[import { clsx, type ClassValue } from "clsx";]]

- [[clsx]]: دالة من package اسمه clsx، شغلتها تجميع بس.
- [[type ClassValue]]: كلمة [[type]] قبل الاسم معناها «ده type بتاع TypeScript مش كود»، فبيتشال خالص من الـ JavaScript الناتج. و [[ClassValue]] هو النوع اللي بيوصف «أي حاجة clsx تقبلها»: string أو رقم أو [[null]] أو [[false]] أو object أو array منهم.

### [[import { twMerge } from "tailwind-merge";]]

[[twMerge]] من package اسمه tailwind-merge. دي اللي فاهمة Tailwind: بتعرف إن [[px-4]] و [[px-6]] الاتنين padding أفقي، فتشيل الأولاني.

### [[export function cn(...inputs: ClassValue[])]]

- [[export]]: عشان أي ملف تاني يقدر يعمل [[import { cn } from "@/lib/utils"]]. و [[@]] ده اختصار لفولدر [[src]] متعرّف في إعدادات المشروع.
- [[...inputs]]: الـ [[...]] هنا اسمها rest parameter، يعني «لمّ كل الـ arguments اللي هتيجي في array واحدة اسمها inputs». فتقدر تنادي [[cn("a")]] أو [[cn("a", "b", x)]] بأي عدد.
- [[: ClassValue[]]]: نوع الـ array دي: كل عنصر فيها [[ClassValue]]. و [[[]]] بعد النوع معناها «array من».

### [[return twMerge(clsx(inputs));]]

بيتقرا من جوه لبرة:

1. [[clsx(inputs)]]: يجمّع كل حاجة في string واحد ويشيل اللي قيمته false.
2. [[twMerge(...)]]: ياخد الـ string ده ويشيل الكلاسات اللي اتغلبت.

---

## ٣. [[clsx]] لوحده: تجميع

~~~text Node
clsx("a", false && "b", { c: true, d: false }, ["e"])   →   "a c e"
~~~

- [[false && "b"]]: الـ [[&&]] بيرجّع اللي على الشمال لو كان false، وإلا بيرجّع اللي على اليمين. فهنا رجّع [[false]]، و clsx بيتجاهله.
- [[{ c: true, d: false }]]: object كل key فيه كلاس، والقيمة شرطه. [[c]] قيمته true فدخل، و [[d]] لأ.
- [[["e"]]]: array بيتفرد.

## ٤. سطور الاستخدام

### السطر الأول: كلاسات شرطية

~~~text App.tsx
cn("px-4 py-2", isActive && "bg-brand text-white", { "opacity-50": disabled });
~~~

| [[isActive]] و [[disabled]] | الناتج | ليه |
|---|---|---|
| الاتنين [[true]] | [[px-4 py-2 bg-brand text-white opacity-50]] | الشرط والـ object الاتنين اتحققوا فاتضافوا |
| الاتنين [[false]] | [[px-4 py-2]] | [[false]] بيختفي، والمفتاح اللي قيمته false مبيتكتبش |

### السطر التاني: تعارض

~~~text Node
clsx("px-4 bg-gray-100", "px-6")   →   "px-4 bg-gray-100 px-6"
cn("px-4 bg-gray-100", "px-6")     →   "bg-gray-100 px-6"
~~~

clsx لوحده ساب الاتنين (والمتصفح هيختار حسب ترتيب ملف الـ CSS زي ما شفنا). [[cn]] شال [[px-4]] لأن [[px-6]] جه بعده في نفس المجموعة (padding أفقي). و [[bg-gray-100]] فضل لأنه مجموعة تانية (لون خلفية).

وفي الصفحة: [[cn("px-6", "px-4")]] طلّع [[class="px-4"]] و paddingLeft = **16px**. اللي جه آخر في الـ arguments كسب فعلًا، عكس الـ div اللي فوق.

### السطر التالت: النمط بتاع أي مكون

~~~text App.tsx
cn("text-sm text-gray-600", className);
~~~

[[className]] هو اللي جاي من برا (prop). بيتحط **آخر حاجة** عشان يكسب:

| [[className]] اللي جاي من برا | الناتج بعد cn |
|---|---|
| [["text-red-600"]] | [[text-sm text-red-600]] (اللون اتغير والحجم فضل) |
| [["text-base"]] | [[text-gray-600 text-base]] (الحجم اتغير واللون فضل) |
| [[undefined]] | [[text-sm text-gray-600]] (الافتراضي زي ما هو) |

لاحظ إن twMerge عارف إن [[text-sm]] حجم و [[text-gray-600]] لون، رغم إن الاتنين بيبدأوا بـ [[text-]].

---

## ٥. حالات بيفهمها twMerge

| النداء | الناتج | ليه |
|---|---|---|
| [[cn("p-2", "px-4")]] | [[p-2 px-4]] | [[px-4]] بيغطي الجنبين بس، و [[p-2]] لسه محتاجينه لفوق وتحت |
| [[cn("px-4", "p-2")]] | [[p-2]] | [[p-2]] بيغطي كل الاتجاهات، فـ [[px-4]] ملوش لازمة |
| [[cn("hover:bg-red-500", "bg-blue-500", "hover:bg-blue-500")]] | [[bg-blue-500 hover:bg-blue-500]] | التعارض بيتحسب لكل variant لوحده |
| [[cn("text-hero", "text-white")]] | [[text-white]] | twMerge مش عارف [[text-hero]]، فافتكره لون وشاله |

السطر الأخير هو الغلطة اللي في «أخطاء شائعة»: لو [[--text-hero]] حجم خط عملته في [[@theme]]، لازم تعرّفه لـ twMerge بـ [[extendTailwindMerge]].

> في مشروع shadcn جديد (CLI 4.21.3) هتلاقي [[lib/utils.ts]] سطر واحد: [[export { cn } from "cn"]]. ده package اسمه [[cn]] من shadcn بيعمل شغل clsx و twMerge مع بعض. جربنا عليه نفس النداءات اللي في الجدول وطلّع نفس النتايج بالظبط، فكل اللي فوق ينطبق عليه.

## الخلاصة

- ترتيب الكلاسات في [[class]] ملوش لازمة، اللي بيكسب ترتيب القواعد في ملف الـ CSS.
- [[clsx]] بيجمّع ويشيل الـ false، و [[twMerge]] بيشيل الكلاس اللي اتغلب في نفس المجموعة.
- دايمًا [[cn(defaults, className)]]: اللي من برا آخر حاجة.`,
          lines: [
            R`[[clsx]]: بيجمّع strings و objects و arrays ويشيل false و null و undefined.`,
            R`[[twMerge]]: بيفهم كلاسات Tailwind ويشيل المتعارض.`,
            "الدالة بتاخد أي عدد من الكلاسات بأي شكل.",
            "clsx الأول يجمّع، و twMerge بعده ينضّف.",
            "قفلة.",
            R`كلاس شرطي بـ [[&&]] و object: لو isActive بـ false الجزء ده بيختفي.`,
            R`تعارض: [[px-4]] و [[px-6]]، الأخير يكسب.`,
            R`النمط الأساسي: الافتراضي الأول، والـ [[className]] اللي جاي من برا آخر حاجة عشان يكسب.`
          ],
          sol: R`[[cn("p-2", "px-4")]] بيرجع [[p-2 px-4]]: الاتنين فضلوا، لأن [[px-4]] بيغطي الجزء الأفقي بس، والـ [[p-2]] لسه محتاجينه للرأسي، و tailwind-merge عارف إن اللي جاي بعد هو الأقوى. [[cn("px-4", "p-2")]] بيرجع [[p-2]] بس: الـ [[p-2]] جه بعد وبيغطي كل الاتجاهات، فالـ [[px-4]] ملوش لازمة.

جرّبت كمان: [[cn("px-4 bg-gray-100", "px-6")]] ← [[bg-gray-100 px-6]]، و [[cn("text-brand", "text-lg")]] ← [[text-brand text-lg]] (مش بيتخانقوا لأن واحد لون والتاني حجم). ولو [[cn]] رجّع الاتنين في [[cn("px-4", "px-6")]]، يبقى انت عامل [[clsx]] لوحده من غير [[twMerge]].

الغلط الشائع: تفتكر إن ترتيب الكلاسات في الـ HTML هو اللي بيحدد مين يكسب. في CSS اللي بيكسب هو ترتيب القواعد في ملف الـ CSS، مش في الـ class، وعشان كده محتاج twMerge يشيل الخسران من الأول.`,
          solCode: R`// cn.mjs  (npm i clsx tailwind-merge ثم node cn.mjs)
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
const cn = (...inputs) => twMerge(clsx(inputs));
console.log(cn("p-2", "px-4"));              // p-2 px-4
console.log(cn("px-4", "p-2"));              // p-2
console.log(cn("px-4 bg-gray-100", "px-6")); // bg-gray-100 px-6
console.log(cn("text-brand", "text-lg"));    // text-brand text-lg`
        },
        {
          cmd: "cva",
          ref: [
            { t: "cva: Variants", url: "https://cva.style/getting-started/variants/" },
            { t: "cva: TypeScript (VariantProps)", url: "https://cva.style/getting-started/typescript/" },
          ],
          title: "زرار بأشكال وأحجام من غير if كتير",
          desc: R`[[cva]] (من class-variance-authority) بتعرّف مكون بكلاسات أساسية، و variants بأسماء (نوع وحجم)، وقيم افتراضية. بترجع دالة تدّيها [[{ variant: "outline", size: "sm" }]] وترجعلك الكلاسات.

ومعاها [[VariantProps]] بتطلّع الأنواع لـ TypeScript، فلو كتبت [[variant="outlinee"]] غلط الـ editor يعلّم عليها.`,
          example: R`import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-lg font-medium disabled:opacity-50", {
  variants: {
    variant: { primary: "bg-brand text-white hover:bg-brand/90", outline: "border hover:bg-gray-50", ghost: "hover:bg-gray-100" },
    size: { sm: "h-9 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" },
  },
  compoundVariants: [{ variant: "outline", size: "lg", class: "border-2" }],
  defaultVariants: { variant: "primary", size: "md" },
});
type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;
export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}`,
          try: R`اعمل الزرار ده واستخدمه [[<Button variant="outline" size="lg">]]. وبعدين اكتب [[variant="danger"]] وشوف TypeScript بيعترض. ضيف danger للـ variants وشوفه قبله.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** بـ [[buttonVariants]] بتاع الدرس: إيه ناتج [[({})]] و [[({ variant: "outline", size: "lg" })]] و [[({ size: null })]] و [[({ variant: "danger" })]]؟ شغّلهم بـ Node.`, done: R`الأول فيه primary و md. التاني فيه [[border]] و [[h-12 px-6 text-lg]] وفي الآخر [[border-2]] (الـ compound اشتغل). التالت مفيهوش ولا كلاس حجم ([[null]] بيلغي الافتراضي، و [[undefined]] لأ). الرابع مفيهوش ولا كلاس شكل ومفيش error: الاسم الغلط بيعدّي في سكوت، ودا سبب [[VariantProps]].`, sol: R`~~~js cva-base.mjs
import { cva } from "class-variance-authority";

export const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-lg font-medium disabled:opacity-50", {
  variants: {
    variant: { primary: "bg-brand text-white hover:bg-brand/90", outline: "border hover:bg-gray-50", ghost: "hover:bg-gray-100" },
    size: { sm: "h-9 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" },
  },
  compoundVariants: [{ variant: "outline", size: "lg", class: "border-2" }],
  defaultVariants: { variant: "primary", size: "md" },
});
~~~

~~~js predict.mjs
import { buttonVariants as b } from "./cva-base.mjs";

console.log(b({}));
console.log(b({ variant: "outline", size: "lg" }));
console.log(b({ size: null }));
console.log(b({ variant: "danger" }));
~~~

**اللي بيحصل في كل سطر:**

1. [[({})]]: مفيش قيم، فـ [[defaultVariants]] بتتطبق: primary و md.
2. outline و lg: كلاسات الاتنين، وبعدها الـ compound اللي شرطه اتحقق ([[border-2]]).
3. [[({ size: null })]]: [[null]] معناها «مش عايز قيمة هنا»، فبيلغي الافتراضي. أما [[undefined]] فمعناها «مقلتش»، فالافتراضي يفضل.
4. [[({ variant: "danger" })]]: الاسم مش موجود، فمفيش كلاسات شكل ولا error في JavaScript. وده اللي [[VariantProps]] بيمسكه وقت الكتابة في TypeScript.

**الغلطة الشائعة:** تعتمد على الـ runtime يقولك الاسم غلط. الزرار هيطلع من غير لون في سكوت.

~~~text الناتج
(الجزء الأساسي «inline-flex ... disabled:opacity-50» متكرر في الأربعة، فاتشال هنا)

1. bg-brand text-white hover:bg-brand/90 h-10 px-4
2. border hover:bg-gray-50 h-12 px-6 text-lg border-2
3. bg-brand text-white hover:bg-brand/90
4. h-10 px-4
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** [[Badge]] بـ cva: [[tone]] (success و warning و danger و neutral) × [[look]] (soft و solid)، و compound لـ solid + danger يبقى [[font-bold]]، وألوان من توكنز [[@theme]].`, done: R`صفحة فيها الـ ٨ تركيبات، و TypeScript بيرفض [[tone="info"]]، وكل badge الكلام عليه مقري (contrast 4.5:1 أو أكتر في DevTools)، و [[solid danger]] بس اللي عريض.`, sol: R`~~~css in.css
@import "tailwindcss";

@theme {
  --color-success: #166534;
  --color-success-soft: #dcfce7;
  --color-warning: #92400e;
  --color-warning-soft: #fef3c7;
  --color-danger: #b91c1c;
  --color-danger-soft: #fee2e2;
  --color-neutral: #374151;
  --color-neutral-soft: #f3f4f6;
}
~~~

~~~tsx Badge.tsx
import { cva, type VariantProps } from "class-variance-authority";

const badge = cva("inline-flex items-center rounded-full px-3 py-1 text-sm", {
  variants: {
    tone: { success: "", warning: "", danger: "", neutral: "" },
    look: { soft: "", solid: "text-white" },
  },
  compoundVariants: [
    { tone: "success", look: "soft", class: "bg-success-soft text-success" },
    { tone: "warning", look: "soft", class: "bg-warning-soft text-warning" },
    { tone: "danger", look: "soft", class: "bg-danger-soft text-danger" },
    { tone: "neutral", look: "soft", class: "bg-neutral-soft text-neutral" },
    { tone: "success", look: "solid", class: "bg-success" },
    { tone: "warning", look: "solid", class: "bg-warning" },
    { tone: "danger", look: "solid", class: "bg-danger font-bold" },
    { tone: "neutral", look: "solid", class: "bg-neutral" },
  ],
  defaultVariants: { tone: "neutral", look: "soft" },
});

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badge>;

export function Badge({ tone, look, className, ...props }: BadgeProps) {
  return <span className={badge({ tone, look, className })} {...props} />;
}
~~~

~~~tsx main.tsx
import { createRoot } from "react-dom/client";
import { Badge } from "./Badge";

const tones = ["success", "warning", "danger", "neutral"] as const;
const looks = ["soft", "solid"] as const;

createRoot(document.getElementById("root")!).render(
  <main className="grid gap-3 p-6">
    <h1 className="text-2xl font-bold">الحالات</h1>
    {looks.map((look) => (
      <p key={look} className="flex flex-wrap gap-2">
        {tones.map((tone) => (
          <Badge key={tone} tone={tone} look={look}>{tone}</Badge>
        ))}
      </p>
    ))}
  </main>
);
~~~

**ليه compound لكل تركيبة:** اللون معتمد على الـ tone والـ look مع بعض، فكلاس زي [[bg-success]] مينفعش يتحط في variant واحد. فالـ variants فاضية، وبتعرّف الأسماء والـ types، والـ compound فيها الألوان. والكلاسات مكتوبة كاملة عشان Tailwind يشوفها.

**[[VariantProps]]** بيقرا الأسماء من الـ [[cva]] نفسها، فالـ TypeScript بيرفض أي اسم مش موجود من غير ما تكرر النوع.

**الغلطة الشائعة:** تختار لون التحذير [[#f59e0b]] مع كلام أبيض، فالتباين يقع تحت 3. عشان كده الـ warning هنا درجة غامقة، وقس كل واحدة بدل ما تثق في عينك.

~~~text الناتج
tone      soft       solid
success   6.49:1     7.13:1
warning   6.37:1     7.09:1
danger    5.30:1     6.47:1 (و font-weight: 700 ، لوحده)
neutral   9.37:1     10.31:1

tsc على <Badge tone="info">:
bad.tsx(2,25): error TS2322: Type '"info"' is not assignable to type
'"success" | "warning" | "danger" | "neutral" | null | undefined'.

axe صفر ، وعلى 360 مفيش scroll أفقي
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت باقة بـ cva: [[tone]] (plain و featured) و [[period]] (month و year)، و compound: featured + year = [[ring-2 ring-brand]]. والباقات جاية من array فيها [[highlighted]].`, done: R`[[plan({ tone: "featured", period: "year" })]] بيرجّع [["rounded-3xl p-8 bg-gray-950 text-white ring-2 ring-brand"]] (أو كلاساتك بنفس الترتيب)، والتلات باقات بتترسم من الـ array بـ map، وتغيير [[highlighted]] في الداتا بس بيغيّر أنهي واحدة مميزة.`, sol: R`~~~js plan.mjs
import { cva } from "class-variance-authority";

export const plan = cva("rounded-3xl p-8", {
  variants: {
    tone: { plain: "bg-white text-gray-950", featured: "bg-gray-950 text-white" },
    period: { month: "", year: "" },
  },
  compoundVariants: [{ tone: "featured", period: "year", class: "ring-2 ring-brand" }],
  defaultVariants: { tone: "plain", period: "month" },
});

const plans = [
  { name: "البداية", price: 99, highlighted: false },
  { name: "الاحترافية", price: 299, highlighted: true },
  { name: "الشركات", price: 999, highlighted: false },
];

for (const p of plans) {
  const tone = p.highlighted ? "featured" : "plain";
  console.log(p.name, "=>", plan({ tone, period: "year" }));
}
~~~

في React بتبقى:

~~~tsx Plans.tsx
{plans.map((p) => (
  <article key={p.name} className={plan({ tone: p.highlighted ? "featured" : "plain", period: "year" })}>
    <h2>{p.name}</h2>
    <p>{p.price} جنيه</p>
  </article>
))}
~~~

**الفكرة:** [[period]] variant قيمه فاضية، ووجوده بس عشان الـ compound يقدر يشترط عليه. و [[ring-2 ring-brand]] مبتظهرش غير لو الشرطين اتحققوا مع بعض.

**الداتا هي اللي بتقرر:** مفيش [[if]] جوه الـ JSX لكل باقة. تغيير [[highlighted]] من باقة لباقة سطر في الـ array.

**الغلطة الشائعة:** تكتب [[className={p.highlighted ? "bg-gray-950 ..." : "bg-white ..."}]] في كل مكان. كده الشكل متفرق، و cva بتجمّعه في مكان واحد.

~~~text الناتج
البداية => rounded-3xl p-8 bg-white text-gray-950
الاحترافية => rounded-3xl p-8 bg-gray-950 text-white ring-2 ring-brand
الشركات => rounded-3xl p-8 bg-white text-gray-950
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[<button className={buttonVariants({ variant, size, class: className })}>]] و [[size: { md: "px-6 ..." }]]، وحد بعت [[className="px-2"]] ومفيش أي تغيير. ليه؟ صلّح.`, done: R`cva بتلزق [[class]] في الآخر من غير ما تحل التعارض، فالعنصر عليه [[px-6 px-2]] و [[.px-6]] جاية بعد [[.px-2]] في الـ CSS فبتكسب (24px). بعد [[cn(buttonVariants({ variant, size }), className)]] الـ class فيه [[px-2]] بس والـ padding بقى 8px.`, sol: R`~~~tsx Button.tsx
import { cn } from "@/lib/utils";

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
~~~

**ليه مكانش بيتغيّر:** cva مش بتفهم Tailwind. لما تديها [[class]]، بتلزقها في آخر النص وخلاص. فالعنصر عليه [[px-6]] و [[px-2]] مع بعض، واللي بيكسب هو الأخير في ملف الـ CSS، وده [[px-6]].

**التصليح:** ناتج cva يعدّي على [[cn()]]، و twMerge يحذف [[px-6]] لأن [[px-2]] جاية بعدها.

**الغلطة الشائعة:** تفتكر إن [[class]] جوه cva بديل لـ [[cn]]. ده بيشتغل بس لو مفيش تعارض، وأول مرة يحصل تعارض مش هتلاقي أي رسالة.

~~~text الناتج
قبل:  class="rounded-lg px-6 py-2 px-2"   padding-left = 24px
بعد:  class="rounded-lg py-2 px-2"        padding-left = 8px
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** لف على كل تركيبات [[variant]] × [[size]] في [[buttonVariants]]، ولكل واحدة تأكد إن [[twMerge(out) === out]] (يعني مفيش كلاسين بيتخانقوا جوه الـ variants نفسها).`, done: R`الاختبار بيقع من أول تشغيلة على [[outline × lg]] لأن [[border]] و [[border-2]] متعارضين، وبعد ما نقلت الـ border لـ compound بيعدّي على الـ ٩ تركيبات. ولما تزوّد [[px-5]] على variant (وهو أصلًا فيه px من الحجم) الاختبار بيفشل ويطبع التركيبات اللي فيها التعارض.`, sol: R`~~~js variants.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { twMerge } from "tailwind-merge";
import { buttonVariants } from "./cva-base.mjs";

const variants = ["primary", "outline", "ghost"];
const sizes = ["sm", "md", "lg"];

for (const variant of variants) {
  for (const size of sizes) {
    test($__bt$__{variant} × $__{size} مفيهاش كلاسين بيتخانقوا$__bt, () => {
      const out = buttonVariants({ variant, size });
      assert.equal(twMerge(out), out);
    });
  }
}
~~~

**الاختبار كشف مشكلة حقيقية من أول تشغيلة:** الزرار [[outline]] و [[lg]] فيه [[border]] من الـ variant و [[border-2]] من الـ compound، والاتنين بيتخانقوا على نفس الخاصية. فـ twMerge بيشيل [[border]] والناتج بيختلف.

في الزرار الحقيقي [[cn]] بيداري ده، بس الكلاس الزيادة لسه غلط. التصليح: [[border]] يتنقل لـ compound، عشان كل مقاس ياخد سُمك واحد:

~~~js cva-base-fixed.mjs
import { cva } from "class-variance-authority";

export const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-lg font-medium disabled:opacity-50", {
  variants: {
    variant: { primary: "bg-brand text-white hover:bg-brand/90", outline: "hover:bg-gray-50", ghost: "hover:bg-gray-100" },
    size: { sm: "h-9 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" },
  },
  compoundVariants: [
    { variant: "outline", size: ["sm", "md"], class: "border" },
    { variant: "outline", size: "lg", class: "border-2" },
  ],
  defaultVariants: { variant: "primary", size: "md" },
});
~~~

**ليه الفكرة شغالة:** [[twMerge(out) === out]] معناها «مفيش حاجة تتحذف»، يعني مفيش كلاسين متعارضين. والاختبار بيلف بـ [[for]] فمحدش بينسى تركيبة، واسم كل test فيه التركيبة.

**الغلطة الشائعة:** تعدّل الاختبار لما يقع عشان يعدّي. هنا الاختبار كان صح، والكود هو اللي محتاج تصليح.

~~~text الناتج
buttonVariants بتاع الدرس:
ℹ tests 9 ، pass 8 ، fail 1
✖ outline × lg مفيهاش كلاسين بيتخانقوا
  actual:   ... hover:bg-gray-50 h-12 px-6 text-lg border-2
  expected: ... border hover:bg-gray-50 h-12 px-6 text-lg border-2

بعد نقل border للـ compound:
ℹ tests 9 ، pass 9 ، fail 0

بعد ما زوّدت px-5 على outline:
ℹ tests 9 ، pass 6 ، fail 3
✖ outline × sm ، outline × md ، outline × lg
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من README بتاع class-variance-authority: إزاي compound variant يطابق أكتر من قيمة (outline أو ghost مع بعض)؟ وإزاي تعمل variant boolean ([[disabled: true]])؟ جرّب الاتنين.`, done: R`لقيت إن القيمة في compound ممكن تبقى array ([[variant: ["outline", "ghost"]]])، وإن الـ boolean بيتكتب [[{ true: "opacity-50", false: "" }]]، و [[cva("x", { variants: { disabled: { true: "opacity-50", false: "" } } })({ disabled: true })]] رجّع [["x opacity-50"]].`, sol: R`~~~js try.mjs
import { cva } from "class-variance-authority";

const btn = cva("btn", {
  variants: {
    variant: { solid: "s", outline: "o", ghost: "g" },
    disabled: { true: "opacity-50", false: "" },
  },
  compoundVariants: [{ variant: ["outline", "ghost"], class: "bg-transparent" }],
});

console.log(btn({ variant: "outline" }));
console.log(btn({ variant: "ghost" }));
console.log(btn({ variant: "solid" }));
console.log(cva("x", { variants: { disabled: { true: "opacity-50", false: "" } } })({ disabled: true }));
~~~

**الإجابة من README بتاع class-variance-authority:**

- القيمة في compound ممكن تبقى array: [[variant: ["outline", "ghost"]]] معناها «أي واحدة منهم».
- الـ boolean variant بيتكتب بمفاتيح [[true]] و [[false]]. وبعد كده [[{ disabled: true }]] بتشتغل. واكتب [[false: ""]] لو حابب تحط [[defaultVariants]] لها.

**الغلطة الشائعة:** تكرر compound مرتين، مرة لـ outline ومرة لـ ghost. أو تنادي بالـ string [["true"]] بدل الـ boolean في TypeScript.

~~~text الناتج
btn o bg-transparent
btn g bg-transparent
btn s
x opacity-50
~~~` },
          ],
          deep: {
            why: "من غير cva، زرار بـ 3 أشكال و 3 أحجام بيبقى ternaries جوه ternaries في الـ className، وكل واحد يضيف شكل يكسر حاجة. cva بتخلي كل الاختيارات جدول واضح، والـ TypeScript بيقفل الأسماء.",
            how: R`cva مش بتعمل سحر: بتبني string. [[buttonVariants({ variant: "outline", size: "lg" })]] بترجع الـ base + كلاسات outline + كلاسات lg + أي compoundVariant اتطابقت. ومش بتحل التعارض بين الكلاسات، عشان كده بتتلف في [[cn]].

[[VariantProps<typeof buttonVariants>]] بيطلّع نوع فيه [[variant]] و [[size]] بالقيم المسموحة بس، فالمكون مش هيقبل غيرها.

ودا بالظبط شكل [[components/ui/button.tsx]] في shadcn: الـ cva اسمها [[buttonVariants]] ومتصدّرة، فتقدر تستخدمها على لينك ([[<Link className={buttonVariants({ variant: "outline" })}>]]) من غير ما تعمل زرار.

في React 19 الـ [[ref]] بقى prop عادي، فمش محتاج [[forwardRef]] زي النسخ القديمة من shadcn: [[...props]] بيعدّيه لوحده.`,
            when: "أي مكون UI ليه أشكال: Button و Badge و Alert و Input. لو المكون شكل واحد بس، cn كفاية.",
            mistakes: R`تبني كلاسات الـ variants بـ template فـ Tailwind ميشوفهاش. تنسى [[defaultVariants]] فالزرار من غير props يطلع من غير حجم. وفي مشروع حقيقي الـ Button كان لسه بـ [[forwardRef]] و [[displayName]] على React 19: شغال، بس كود زيادة ملوش لازمة.`
          },
          teach: R`## جدول اختيارات بيتحوّل لكلاسات

[[cva]] بتاخد منك الكلاسات اللي في كل الزراير، وجدول فيه كل شكل وكل حجم وكلاساته، وترجّعلك دالة: تدّيها [[{ variant, size }]] ترجّع الـ string. حطينا الكود ده بالظبط في مشروع Vite (Tailwind 4.3.3، و class-variance-authority 0.7.1، و TypeScript 6.0.3، و [[--color-brand]] متعرّف في [[@theme]])، وقسنا الزراير في Chrome.

---

## ١. الـ imports

~~~text Button.tsx
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
~~~

- [[import type]]: السطر كله types بس، بيتشال من الـ JavaScript الناتج.
- [[ComponentProps]]: type من React بيدّيك كل الـ props بتاعة عنصر HTML. [[ComponentProps<"button">]] = [[onClick]] و [[disabled]] و [[type]] و [[aria-label]] وكل اللي الـ [[<button>]] بياخده.
- [[cva]]: الدالة نفسها. والاسم اختصار class-variance-authority.
- [[VariantProps]]: type بيطلّع أسماء الـ variants وقيمها من الـ cva.
- [[cn]]: من الدرس اللي فات.

## ٢. [[cva(base, config)]]

~~~text Button.tsx
const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-lg font-medium disabled:opacity-50", {
~~~

الـ argument الأول هو الـ **base**: كلاسات بتتحط على كل زرار مهما كان شكله:

| الكلاس | يعني |
|---|---|
| [[inline-flex items-center justify-center]] | الأيقونة والكلام جنب بعض وفي النص |
| [[gap-2]] | 8px بين الأيقونة والكلام |
| [[rounded-lg]] | تدوير الأركان 8px |
| [[font-medium]] | وزن الخط 500، أتقل من العادي |
| [[disabled:opacity-50]] | لو عليه [[disabled]] يبقى نص شفاف |

والتاني object فيه ٣ حاجات:

### [[variants]]

~~~text Button.tsx
variants: {
  variant: { primary: "bg-brand text-white hover:bg-brand/90", outline: "border hover:bg-gray-50", ghost: "hover:bg-gray-100" },
  size: { sm: "h-9 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" },
},
~~~

- [[variant]] و [[size]] أسامي انت اللي اخترتها، ودي هتبقى أسامي الـ props.
- جوه كل واحد: اسم الاختيار وكلاساته. [[primary]] و [[outline]] و [[ghost]] (شفاف من غير border).
- [[hover:bg-brand/90]]: الـ [[/90]] بعد اللون = نفس اللون بشفافية 90٪.
- [[h-9]] و [[h-10]] و [[h-12]] = ارتفاع 36 و 40 و 48px (كل وحدة 4px).

### [[compoundVariants]]

~~~text Button.tsx
compoundVariants: [{ variant: "outline", size: "lg", class: "border-2" }],
~~~

array من «تركيبات»: الكلاس [[border-2]] بيتضاف بس لو [[variant]] هو outline **و** [[size]] هو lg مع بعض.

### [[defaultVariants]]

~~~text Button.tsx
defaultVariants: { variant: "primary", size: "md" },
~~~

لو اللي بيستخدم الزرار محددش، دي القيم.

### بتطلّع إيه؟

ناديناها وطبعنا الناتج:

~~~text الناتج
buttonVariants()
→ inline-flex items-center justify-center gap-2 rounded-lg font-medium disabled:opacity-50 bg-brand text-white hover:bg-brand/90 h-10 px-4

buttonVariants({ variant: "outline", size: "lg" })
→ inline-flex items-center justify-center gap-2 rounded-lg font-medium disabled:opacity-50 border hover:bg-gray-50 h-12 px-6 text-lg border-2
~~~

الترتيب دايمًا: base، وبعدين كلاسات الـ variant، وبعدين الـ size، وفي الآخر الـ compound. ولاحظ إن التانية فيها [[border]] و [[border-2]] الاتنين: cva بتلزق بس، مش بتحل تعارض.

---

## ٣. الـ type

~~~text Button.tsx
type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;
~~~

من جوه لبرة:

1. [[typeof buttonVariants]]: [[typeof]] هنا (في مكان type) معناها «هات الـ type بتاع المتغير ده».
2. [[VariantProps<...>]]: يطلّع منه [[{ variant?: "primary" | "outline" | "ghost" | null; size?: "sm" | "md" | "lg" | null }]]. الـ [[?]] = اختياري، والـ [[|]] = «واحد من دول».
3. [[&]]: بيدمج الاتنين: كل props الزرار العادية **و** variant و size.

جربنا [[<Button variant="danger">]] و [[<Button size="xl">]] وشغّلنا [[tsc]]:

~~~text الناتج
error TS2322: Type '"danger"' is not assignable to type '"primary" | "outline" | "ghost" | null | undefined'.
error TS2322: Type '"xl"' is not assignable to type '"sm" | "md" | "lg" | null | undefined'.
~~~

## ٤. المكون

~~~text Button.tsx
export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
~~~

- [[{ className, variant, size, ...props }]]: destructuring. بيطلّع التلاتة دول بأساميهم، و [[...props]] = «كل الباقي» ([[onClick]] و [[disabled]] و [[id]]...).
- [[buttonVariants({ variant, size })]]: الكلاسات من الجدول. و [[{ variant, size }]] اختصار [[{ variant: variant, size: size }]].
- [[cn(..., className)]]: الـ className اللي من برا آخر حاجة عشان يكسب، و cn بتشيل المتعارض.
- [[{...props}]]: يفرد الباقي على الـ [[<button>]] الحقيقي.

## ٥. القياس في Chrome

| الاستخدام | الارتفاع | padding جنب | border | حجم الخط |
|---|---|---|---|---|
| [[<Button>]] | 40 | 16px | 0 | 16px |
| [[<Button variant="outline" size="lg">]] | 48 | 24px | **2px** | 18px |
| [[<Button variant="ghost" size="sm" className="px-8">]] | 36 | **32px** | 0 | 14px |
| [[<Button disabled>]] | 40 | 16px | 0 | 16px و opacity 0.5 |

- التاني: الـ class النهائي فيه [[border-2]] بس، لأن cn شالت [[border]].
- التالت: [[px-8]] اللي من برا شال [[px-3]] بتاع sm، فالـ padding بقى 32px.
- الـ primary لونه [[oklch(0.55 0.2 265)]]، ووقت الـ hover بقى نفس اللون بـ [[/ 0.9]] (الشفافية).

## الخلاصة

| الجزء | بيعمل إيه |
|---|---|
| base | كلاسات كل الأشكال |
| [[variants]] | جدول الاختيارات: كل اسم وكلاساته |
| [[compoundVariants]] | كلاسات لتركيبة معينة |
| [[defaultVariants]] | القيم لو محدش حدد |
| [[VariantProps]] | الأسماء المسموحة لـ TypeScript |
| [[cn(..., className)]] | يحل التعارض ويخلي اللي من برا يكسب |`,
          lines: [
            "نوع الـ props بتاعة أي عنصر HTML.",
            R`استيراد [[cva]] نفسها، والنوع [[VariantProps]] اللي بيطلّع أسماء الاختيارات لـ TypeScript.`,
            "cn من الدرس اللي فات.",
            "الكلاسات اللي في كل الأشكال.",
            R`بداية [[variants]]: كل مفتاح جواه اسم prop، وكل قيمة جواه اختيار بكلاساته.`,
            "الشكل: 3 اختيارات، كل واحد وكلاساته.",
            R`الحجم: 3 اختيارات (sm و md و lg)، كل واحد بارتفاع و padding وخط.`,
            "قفلة variants.",
            "تركيبة معينة: outline و lg مع بعض بس ياخدوا border أتقل.",
            "لو محدش حدد: primary و md.",
            "قفلة.",
            R`props الزرار العادية + [[variant]] و [[size]] بأنواعهم من cva.`,
            R`الـ component نفسه: بياخد [[className]] و [[variant]] و [[size]]، والباقي ([[...props]]) بيروح للـ button.`,
            "cva تطلّع الكلاسات، و cn تدمج معاها الـ className اللي من برا.",
            "قفلة."
          ],
          sol: R`[[<Button variant="outline" size="lg">]] بيطلع زرار شفاف ليه border وارتفاعه 48px. الكلاسات اللي بيولّدها [[buttonVariants]] بالترتيب: الأساسية، وبعدين [[border hover:bg-gray-50]]، وبعدين [[h-12 px-6 text-lg]]، وفي الآخر [[border-2]] من الـ compoundVariants. و [[cn]] بيشيل [[border]] لأن [[border-2]] بيغطيه، فالـ border بيبقى 2px.

[[variant="danger"]] قبل ما تضيفه: TypeScript بيعترض بالرسالة دي بالظبط:
[[Type '"danger"' is not assignable to type '"primary" | "outline" | "ghost" | null | undefined'.]] (ترتيب الأسماء في الرسالة ممكن يختلف حسب نسخة TypeScript)
بعد ما تضيف [[danger]] للـ variants الخطأ بيختفي من غير ما تلمس الـ type، لأن [[VariantProps]] بيقرا الأنواع من الـ cva نفسه. والزرار بيطلع أحمر بنفس ارتفاع md لأن الـ size الافتراضي md.

لو TypeScript مااعترضش على danger، غالبًا الـ props متعرّفة [[any]] أو انت شايل [[VariantProps]] من الـ type. ولو الزرار طلع من غير ستايل، يبقى الكلاسات زي [[bg-brand]] مش متعرّفة في الـ theme.`,
          solCode: R`variants: {
  variant: {
    primary: "bg-brand text-white hover:bg-brand/90",
    outline: "border hover:bg-gray-50",
    ghost: "hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
  },
  size: { sm: "h-9 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" },
},
// <Button variant="danger">امسح</Button>
// → ... bg-red-600 text-white hover:bg-red-700 h-10 px-4`
        },
        {
          cmd: "shadcn/ui",
          ref: [
            { t: "shadcn/ui: Introduction", url: "https://ui.shadcn.com/docs" },
            { t: "shadcn/ui: CLI", url: "https://ui.shadcn.com/docs/cli" },
            { t: "shadcn/ui: components.json", url: "https://ui.shadcn.com/docs/components-json" },
            { t: "shadcn/ui: Button", url: "https://ui.shadcn.com/docs/components/radix/button" },
          ],
          title: "مكتبة مكونات بتنسخ الكود عندك بدل ما تسطّبه",
          desc: R`shadcn/ui مش package بتسطّبه وتستورد منه. هو CLI بينسخ كود المكون نفسه في مشروعك ([[components/ui/button.tsx]])، فالكود بقى بتاعك: تعدّله وتغيّر شكله براحتك.

كل مكون مبني على primitive جاهز للـ accessibility (Radix UI أو Base UI) + Tailwind + cva. ومن يوليو 2026 الـ init الجديد بيختار Base UI افتراضيًا، و [[-b radix]] لو عايز Radix. المشاريع القديمة على Radix مش محتاجة تتغير.`,
          example: R`npx shadcn@latest init
npx shadcn@latest init -b radix --rtl
npx shadcn@latest add button dialog dropdown-menu
npx shadcn@latest add button --overwrite
cat components.json
git diff components/ui/button.tsx`,
          try: R`في مشروع Next أو Vite نفّذ init و [[add button]]، وافتح [[components/ui/button.tsx]]: هتلاقي cva و cn اللي اتعلمتهم. غيّر التدوير الافتراضي وشوفه اتغير في كل الزراير.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[npx shadcn@latest add --help]]: أنهي flag بيوريك اللي هيتكتب من غير ما يكتب حاجة؟ وأنهي flag بيقارن ملفك بالنسخة الأصلية؟`, done: R`لقيت [[--dry-run]] (معاينة من غير كتابة) و [[--diff [path]]] (يوريك الفرق لملف) و [[--view [path]]] (يعرض المحتوى). جرّبت [[--dry-run]] على مكون جديد ومفيش ملف اتغيّر ([[git status]] نضيف).`, sol: R`~~~bash
npx shadcn@latest add --help
npx shadcn@latest add badge --dry-run
git status --short
npx shadcn@latest add button --diff src/components/ui/button.tsx
~~~

**الإجابة:** [[--dry-run]] بيوريك اللي هيتكتب من غير ما يكتب. و [[--diff [path]]] بيقارن ملفك بالنسخة الأصلية. و [[--view [path]]] بيعرض المحتوى.

**ليه ده مهم:** الكود هنا بتاعك انت، فأي تحديث هيكتب فوق تعديلاتك. الـ flags دي بتخليك تشوف قبل ما تقرر.

**الغلطة الشائعة:** تشغّل [[add]] على طول على مكوّن عدّلته. استخدم [[--diff]] الأول.

~~~text الناتج
من --help (shadcn 4.23.0):
-o, --overwrite    overwrite existing files. (default: false)
--dry-run          preview changes without writing files. (default: false)
--diff [path]      show diff for a file.
--view [path]      show file contents.

add badge --dry-run:
├ Files (1) +1 new
│ + src\components\ui\badge.tsx  create
└ Run without --dry-run to apply.

git status --short: فاضي
add button --diff ...: (skip) No changes.
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** في [[components/ui/button.tsx]] زوّد prop اسمه [[loading]]: بيعرض spinner صغير ويعمل [[disabled]] و [[aria-busy="true"]]، من غير ما تبوّظ أي variant موجود.`, done: R`[[git diff components/ui/button.tsx]] مش بيلمس بلوك [[cva]] خالص (التغيير كله في الـ function)، وكل الـ variants القديمة بتترسم زي ما هي، والزرار وهو [[loading]] مبيتضغطش و Tab بيعدّيه، وقارئ الشاشة بيقول إنه busy.`, sol: R`ملف shadcn النهائي بعد التعديل (السطور المهمة في الـ function تحت [[cva]]، وبلوك [[cva]] نفسه زي ما هو):

~~~tsx components/ui/button.tsx
function Button({
  className,
  variant = "default",
  size = "default",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { loading?: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />
      )}
      {children}
    </ButtonPrimitive>
  );
}
~~~

**ليه كده:**

- [[disabled={disabled || loading}]]: الزرار الواقف مبيتضغطش ومبيوصلهوش Tab. واللي مبعوت [[disabled]] من برا لسه شغال.
- [[aria-busy]]: قيمته [[undefined]] لما مفيش تحميل، فالـ attribute بيختفي.
- الـ spinner [[aria-hidden]]: زينة، والاسم فضل من [[children]].
- [[motion-reduce:animate-none]]: اللي طالب حركة أقل يشوف دايرة واقفة.
- [[children]] طلعت من [[props]] عشان تترسم بعد الـ spinner.

**الغلطة الشائعة:** تعدّل بلوك [[cva]]، فأي merge مع نسخة shadcn الجديدة يتعقد. خلي تعديلاتك في الـ function.

ملحوظة: النسخة الأحدث من shadcn بتيجي بـ [[@base-ui/react]]، وفي نسخ تانية بـ Radix. الفكرة واحدة.

~~~text الناتج
git diff --numstat: 12 إضافة ، 2 مسح (سطر الـ type وسطر قفل العنصر)
مفيش سطر جوه بلوك cva اتلمس

الزرار وهو loading:
disabled = true ، aria-busy = "true" ، الـ spinner موجود
ضغطة عليه: onClick اشتغل 0 مرة
Tab: عادي ← outline ← اللينك (عدّى الزرار الواقف)

ariaSnapshot:
- button "عادي"
- button "outline"
- button "بيحفظ" [disabled]
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعمل commit للتعديل اللي فوق، وبعدين شغّل [[add button --overwrite]] واعمل [[git diff]]، وبعدين رجّع نسختك بـ [[git checkout -- components/ui/button.tsx]].`, done: R`الـ diff بعد الـ overwrite بيوري سطور الـ [[loading]] بتاعتك متشالة، وبعد [[git checkout]] الـ diff فاضي تاني. وكتبت قاعدة لنفسك: commit قبل أي [[--overwrite]].`, sol: R`~~~bash
git add -A && git commit -m "button: loading prop"
npx shadcn@latest add button --overwrite --yes
git diff --numstat -- components/ui/button.tsx
git checkout -- components/ui/button.tsx
git diff --stat -- components/ui/button.tsx
~~~

**ليه الـ commit أول خطوة:** [[--overwrite]] بيكتب نسخة shadcn الأصلية فوق ملفك. [[git diff]] بيقارن بآخر commit، و [[git checkout]] بيرجّع آخر commit. لو تعديلك مش متعمله commit، مفيش حاجة ترجع لها.

جرّبت الحالتين: من غير commit، سطور الـ [[loading]] راحت، و [[git diff]] طلع فاضي، فالتعديل ضاع ومفيش حاجة تقولك.

**القاعدة:** commit قبل أي [[--overwrite]]، أو استخدم [[--diff]] وادمج بإيدك.

**الغلطة الشائعة:** تشوف diff فاضي بعد overwrite وتفتكر إن مفيش حاجة حصلت.

~~~text الناتج
من غير commit قبل الـ overwrite:
الملف فيه loading؟  لأ
git diff:           فاضي (التعديل ضاع)

مع commit:
git diff --numstat:  2  12  components/ui/button.tsx
                     (2 سطر رجعوا، و 12 سطر بتوعك اتشالوا)
بعد git checkout:    الـ diff فاضي ، والملف فيه loading تاني
~~~` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميل بيسأل: «ليه shadcn بينسخ الكود في مشروعي بدل ما يبقى package أعمله update؟». اكتبله ٣ سطور فيهم ميزة وعيب وإمتى تختار مكتبة عادية.`, done: R`السطور فيها: الكود بتاعك تعدّله براحتك (ميزة)، والتحديثات مش بتوصلك لوحدها وانت اللي بتدمجها بـ diff (عيب)، ومكتبة جاهزة أحسن لو مش ناوي تغيّر الشكل وعايز تحديثات تلقائي.`, sol: R`**الإجابة النموذجية:**

> shadcn بينسخ كود الزرار في مشروعك، فتقدر تغيّر أي سطر من غير ما تحارب مكتبة أو تكتب override.
> العيب إن التحديثات مش بتوصلك لوحدها: انت اللي بتشغّل [[--diff]] وتدمج، والإصلاحات الأمنية وباجات الـ accessibility مسؤوليتك.
> لو مش ناوي تغيّر الشكل وعايز تحديثات بـ [[npm update]] بس، مكتبة عادية زي MUI أحسن.

**ليه الإجابة دي كاملة:** فيها ميزة (ملكية الكود)، وعيب حقيقي (مين بيتابع التحديث)، ومعيار قرار. الإجابة اللي فيها «أحسن لأنه مرن» بس مش بتساعد زميلك يقرر.

**الغلطة الشائعة:** تقول إن shadcn مكتبة. هو أداة بتنسخ كود، والـ primitives اللي تحته (Radix أو Base UI) هي اللي packages وبتتحدّث عادي.

~~~text الناتج
٣ سطور: ميزة ، وعيب ، وإمتى تختار مكتبة عادية.
~~~` },
          ],
          deep: {
            why: R`مكتبات المكونات التقليدية بتديك مكون جاهز، ولما تيجي تغيّر حاجة مش متوقعة بتحارب المكتبة: props مش موجودة، و CSS بيتغلب بالعافية، وترقية تكسر شكلك. shadcn بيقلب الفكرة: «ده مش component library، ده الطريقة اللي تبني بيها الـ library بتاعتك». بيديك نقطة بداية كويسة والكود كله قدامك.`,
            how: R`الـ CLI بيقرا [[components.json]] عشان يعرف يحط الملفات فين، والـ aliases ([[@/components]] و [[@/lib/utils]])، وأنهي style ومكتبة. بعدين بيجيب كود المكون من الـ registry (JSON فيه الكود والـ dependencies)، ويكتبه في مشروعك، ويسطّب اللي محتاجه (زي [[radix-ui]] أو Base UI).

المكون نفسه طبقتين: primitive بيعمل السلوك والـ accessibility (focus trap، و Escape، و aria، والكيبورد) من غير أي شكل، و Tailwind + cva فوقه للشكل. انت بتعدّل الطبقة التانية براحتك، والأولى غالبًا متلمسهاش.

الألوان في shadcn متغيرات CSS ([[--primary]] و [[--background]] و [[--border]]) متوصّلة بـ [[@theme inline]]، فالكلاسات [[bg-primary]] و [[text-muted-foreground]]، وتغيير الثيم كله بيبقى تغيير المتغيرات.

و [[--rtl]] في الـ init (أو [[shadcn migrate rtl]] لمشروع قايم) بيحوّل الكلاسات الـ physical في المكونات لـ logical ([[ml-4]] لـ [[ms-4]])، ودا مهم لأي موقع عربي.

المقابل: مفيش [[npm update]] للمكونات. لو shadcn صلّح bug، انت اللي بتجيبه ([[add]] تاني وتدمج بإيدك).`,
            when: "مشروع React أو Next عايز مكونات جاهزة ومحترمة للـ accessibility وشكلها بتاعك. لو عايز كل حاجة جاهزة ومش هتعدّل، مكتبة تقليدية ممكن تبقى أسرع.",
            mistakes: R`تعامل [[components/ui]] كأنه node_modules متلمسوش، وتعمل wrapper فوق wrapper عشان تغيّر حاجة بسيطة: عدّل الملف نفسه، ده الهدف. أو العكس: [[add --overwrite]] بعد ما عدّلت فتضيع تعديلاتك. وتنسخ مكونات من مشروع قديم (Radix و Tailwind v3) لمشروع جديد (Base UI و v4) فالكلاسات والـ imports تتلخبط.`
          },
          teach: R`## CLI بيكتب كود في مشروعك

كل أمر في المثال بيعدّل ملفات في مشروعك: [[init]] بيجهّز، و [[add]] بينسخ مكونات. شغّلنا الأوامر دي على مشروع Vite + React + Tailwind 4.3.3 فاضي (shadcn 4.21.3، أكتوبر 2026)، ومتابعين كل تغيير بـ git. في Vite الكود بيتحط تحت [[src/]]، فـ [[components/ui]] بتبقى [[src/components/ui]].

---

## ١. [[npx shadcn@latest init]]

- [[npx]]: بيشغّل أمر من package على npm من غير ما تسطّبه global. بينزّله في cache ويشغّله.
- [[shadcn@latest]]: اسم الـ package، و [[@latest]] = آخر نسخة، عشان تاخد آخر registry.
- [[init]]: الأمر الفرعي اللي بيجهّز المشروع.

أول سؤال بيسأله اختيار الـ preset (الشكل العام):

~~~text الناتج
? Which preset would you like to use?
>   Nova - Lucide / Geist
    Vega
    Maia
    ...
~~~

ولو عايز من غير أسئلة: [[-p nova]]. شغّلنا [[init -p nova -y]] ([[-y]] = متسألنيش أكد) وبصينا على [[components.json]]:

~~~text components.json
"style": "base-nova",
"rtl": false,
~~~

[[base-nova]] يعني المكونات مبنية على **Base UI**، واتسطّب [[@base-ui/react]]. ده الافتراضي الجديد.

## ٢. [[npx shadcn@latest init -b radix --rtl]]

- [[-b radix]]: [[-b]] اختصار [[--base]]، يعني المكتبة اللي تحت المكونات. القيم: [[base]] و [[radix]] و [[aria]].
- [[--rtl]]: المكونات تتكتب بكلاسات logical عشان العربي.

شغّلناه بـ [[-p nova -y]] وده اللي طلع:

~~~text الناتج
✔ Verifying framework. Found Vite.
✔ Validating Tailwind CSS. Found v4.
✔ Validating import alias.
✔ Writing components.json.
✔ Installing dependencies.
✔ Created 1 file:
  - src\lib\utils.ts
✔ Updating src\index.css
~~~

| الملف | اتغير إزاي |
|---|---|
| [[components.json]] | جديد: [["style": "radix-nova"]] و [["rtl": true]] والـ aliases |
| [[package.json]] | اتضاف [[radix-ui]] و [[class-variance-authority]] و [[lucide-react]] و [[cn]] و [[tw-animate-css]] وغيرهم |
| [[src/lib/utils.ts]] | ملف جديد فيه [[cn]] (تحت) |
| [[src/index.css]] | اتضاف [[@theme inline]] و متغيرات الألوان في [[:root]] و [[.dark]] |

وحاجة جديدة: [[src/lib/utils.ts]] طلع سطر واحد:

~~~text src/lib/utils.ts
export { cn } from "cn"
~~~

يعني الـ CLI الجديد مش بيكتب [[clsx]] و [[twMerge]] زي درس [[cn()]]، بيستخدم package اسمه [[cn]] من shadcn بيعمل نفس الشغل. جربنا عليه نفس أمثلة الدرس ده وطلّع نفس النتايج بالظبط ([[cn("px-4", "p-2")]] ← [[p-2]]). المشاريع القديمة فيها الشكل الأول، والاتنين نفس الفكرة.

## ٣. [[npx shadcn@latest add button dialog dropdown-menu]]

[[add]] وبعده أسامي المكونات، أي عدد:

~~~text الناتج
✔ Created 3 files:
  - src\components\ui\button.tsx
  - src\components\ui\dropdown-menu.tsx
  - src\components\ui\dialog.tsx
~~~

افتح [[button.tsx]] هتلاقي اللي اتعلمته:

~~~text src/components/ui/button.tsx (مختصر)
const buttonVariants = cva("group/button inline-flex ... rounded-lg ...", {
  variants: {
    variant: { default: ..., outline: ..., secondary: ..., ghost: ..., destructive: ..., link: ... },
    size: { default: "h-8 ...", xs: ..., sm: ..., lg: ..., icon: "size-8", ... },
  },
  defaultVariants: { variant: "default", size: "default" },
})
...
className={cn(buttonVariants({ variant, size, className }))}
~~~

نفس [[cva]] بتاع الدرس اللي فات، والألوان أسامي متغيرات ([[bg-primary]] و [[text-primary-foreground]]) مش ألوان ثابتة.

وأثر [[--rtl]]: عملنا [[add dropdown-menu]] في مشروع من غير [[--rtl]] وقارنّا:

| من غير [[--rtl]] | بـ [[--rtl]] | يعني |
|---|---|---|
| [[ml-auto]] | [[ms-auto]] | margin على البداية بدل الشمال |
| [[pl-7]] | [[ps-7]] | padding على البداية بدل الشمال |
| [[pr-8]] | [[pe-8]] | padding على النهاية بدل اليمين |

## ٤. [[npx shadcn@latest add button --overwrite]]

[[--overwrite]] (أو [[-o]]) = اكتب فوق الملف الموجود. جربنا: غيّرنا [[rounded-lg]] لـ [[rounded-full]] في button.tsx، و [[git diff --stat]] طلّع:

~~~text الناتج قبل
 src/components/ui/button.tsx | 2 +-
~~~

بعد [[add button --overwrite]]: الـ CLI قال [[Updated 1 file]]، و [[git diff --stat]] طلع **فاضي**. تعديلك راح.

## ٥. [[cat components.json]]

[[cat]] بيطبع الملف. ده ملف إعدادات shadcn، والـ CLI بيقراه في كل [[add]]:

| المفتاح | يعني |
|---|---|
| [[style]] | المكتبة والـ preset ([[radix-nova]]) |
| [[tailwind.css]] | ملف الـ CSS اللي هيحط فيه المتغيرات |
| [[iconLibrary]] | [[lucide]]: مكتبة الأيقونات اللي المكونات بتستورد منها |
| [[rtl]] | يكتب logical ولا لأ |
| [[aliases]] | [[@/components/ui]] و [[@/lib/utils]]: فين يحط الملفات وإزاي يعمل import |

(على ويندوز PowerShell: [[cat]] شغال كاسم تاني لـ [[Get-Content]].)

## ٦. [[git diff components/ui/button.tsx]]

بيوريك الفرق بين الملف دلوقتي وآخر commit: السطور اللي اتشالت بـ [[-]] واللي اتضافت بـ [[+]]. عشان كده اعمل commit **قبل** أي [[--overwrite]]، فتقدر تشوف اللي اتمسح وترجّعه.

---

## ٧. التدوير من مكان واحد

في [[index.css]] فيه [[--radius: 0.625rem]] (10px)، و [[rounded-lg]] طالع في الـ CSS كده:

~~~text من الـ CSS الناتج
.rounded-lg{border-radius:var(--radius)}
~~~

قسنا الزراير في Chrome، وبعدين غيّرنا [[--radius]] لـ [[1rem]]:

| الزرار | قبل | بعد [[--radius: 1rem]] |
|---|---|---|
| [[size="default"]] | 10px | 16px |
| [[size="lg"]] | 10px | 16px |
| [[size="sm"]] | 8px | 12px |

الـ sm مكتوب فيه [[rounded-[min(var(--radius-md),12px)]]]: يعني أصغر قيمة من الاتنين، فمش بيعدّي 12px.

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[init]] | [[components.json]] و [[lib/utils.ts]] والمتغيرات والـ packages |
| [[init -b radix --rtl]] | نفسه بس Radix بدل Base UI، ومكونات logical |
| [[add <names>]] | ينسخ كود المكونات في [[components/ui]] |
| [[add <name> --overwrite]] | يكتب الأصلي فوق نسختك |

- الكود بقى بتاعك: عدّله في الملف نفسه.
- commit قبل أي [[--overwrite]].`,
          lines: [
            R`يجهّز المشروع: [[components.json]]، و [[cn]] في lib/utils، ومتغيرات الألوان في الـ CSS.`,
            "نفسه بس بـ Radix بدل Base UI (الافتراضي الجديد)، ومكونات logical جاهزة للعربي.",
            "ينسخ كود المكونات دي في components/ui، ويسطّب الـ packages اللي محتاجاها.",
            "يرجّع النسخة الأصلية فوق نسختك. خد بالك: تعديلاتك هتروح.",
            "إعدادات shadcn: الـ style، والمكتبة، ومسارات الـ aliases، وملف الـ CSS.",
            "قبل ما تعمل commit، شوف الفرق بين نسختك والأصلية بعد الـ overwrite."
          ],
          sol: R`بعد [[init]] هتلاقي [[components.json]] و [[lib/utils.ts]] فيه [[cn]] (في المشاريع القديمة بـ clsx و twMerge زي درس [[cn()]]، والـ CLI الجديد بيكتب [[export { cn } from "cn"]] من package بنفس الشغل)، والـ globals.css اتضاف فيه متغيرات زي [[--radius]] و [[--primary]] و [[--background]]. بعد [[add button]] هتلاقي [[components/ui/button.tsx]] جواه [[const buttonVariants = cva(...)]] وفيه variants زي [[default]] و [[destructive]] و [[outline]] و [[secondary]] و [[ghost]] و [[link]]، وأحجام زي [[default]] و [[sm]] و [[lg]] و [[icon]]، والـ component بيعمل [[cn(buttonVariants({ variant, size, className }))]]. (الأسماء بالظبط ممكن تختلف حسب الـ style اللي اخترته في init.)

عشان تغيّر التدوير: فيه طريقتين. الأولى في button.tsx: غيّر [[rounded-lg]] في الـ string الأساسي لـ [[rounded-full]] مثلًا، وخلي بالك إن بعض الأحجام ممكن تكون كاتبة تدوير تاني جواها (في style nova الـ [[sm]] و [[xs]] فيهم [[rounded-[min(var(--radius-md),12px)]]])، فلازم تغيّرها هي كمان وإلا هتلاقي الزراير الصغيرة لسه زي ما هي. التانية في globals.css: غيّر [[--radius]] على [[:root]]، ودي بتغيّر كل المكونات مش الزراير بس، لأن [[rounded-md]] و [[rounded-lg]] محسوبين منه (قستها: [[--radius: 1rem]] خلّى الزرار العادي 16px بدل 10px).

بعد التعديل، [[git diff components/ui/button.tsx]] بيوريك التغيير بتاعك. ولو عملت [[add button --overwrite]] بعدين هيمسحه، ودي النقطة اللي تفرّق shadcn عن مكتبة متسطبة: الكود بتاعك وانت المسؤول عنه.`
        },
        {
          cmd: "Dialog",
          ref: [
            { t: "Radix Primitives: Dialog", url: "https://www.radix-ui.com/primitives/docs/components/dialog" },
            { t: "WAI-ARIA APG: Dialog (Modal) pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
            { t: "shadcn/ui: Dialog", url: "https://ui.shadcn.com/docs/components/radix/dialog" },
          ],
          title: "مودال بيحترم الكيبورد وقارئ الشاشة من غير ما تكتبه",
          desc: R`الـ primitives (Radix أو Base UI) بتديك مكونات من غير شكل بس سلوكها كامل: الـ Dialog بيحبس الـ focus جواه، و Escape بيقفله، والـ focus بيرجع للزرار اللي فتحه، والصفحة اللي ورا مبتعملش scroll.

انت بتركّب الأجزاء ([[Root]] و [[Trigger]] و [[Portal]] و [[Overlay]] و [[Content]] و [[Title]]) وتحط عليهم كلاسات Tailwind.`,
          example: R`import { Dialog } from "radix-ui";
<Dialog.Root>
  <Dialog.Trigger className="rounded-lg bg-red-600 px-4 py-2 text-white">امسح</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 bg-black/50" />
    <Dialog.Content className="fixed top-1/2 left-1/2 w-[min(90vw,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6">
      <Dialog.Title className="text-lg font-bold">متأكد؟</Dialog.Title>
      <Dialog.Description>الحذف مش هيترجع.</Dialog.Description>
      <Dialog.Close onClick={onConfirm}>أيوه امسح</Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>`,
          try: R`افتح المودال واضغط Tab كذا مرة: الـ focus مش هيخرج برا. دوس Escape: هيقفل والـ focus يرجع لزرار «امسح». وقارن ده بمودال معمول بـ [[useState]] و div.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** المودال بتاع الدرس مفتوح وفيه زرارين. هتدوس Tab ٥ مرات: الـ focus هيروح فين؟ وبعد Escape هيبقى فين؟ جرّب بالكيبورد وراقب [[document.activeElement]].`, done: R`الـ focus لف بين الزرارين جوه المودال بس (في المعمل: yes و no و yes و no و yes) ومطلعش للصفحة، وبعد Escape المودال اتشال والـ focus رجع لزرار «امسح» اللي فتحه.`, sol: R`~~~tsx ConfirmDialog.tsx
import { Dialog } from "radix-ui";

export function ConfirmDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger id="open" className="rounded-lg bg-red-700 px-4 py-2 text-white">امسح</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 w-[min(90vw,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6">
          <Dialog.Title className="text-lg font-bold">متأكد؟</Dialog.Title>
          <Dialog.Description>الحذف مش هيترجع.</Dialog.Description>
          <div className="mt-4 flex gap-2">
            <Dialog.Close id="yes" className="rounded-lg bg-red-700 px-4 py-2 text-white">أيوه امسح</Dialog.Close>
            <Dialog.Close id="no" className="rounded-lg border px-4 py-2">لأ</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
~~~

~~~tsx main.tsx
import { createRoot } from "react-dom/client";
import { ConfirmDialog } from "./ConfirmDialog";

createRoot(document.getElementById("root")!).render(
  <main className="p-6">
    <h1 className="mb-4 text-2xl font-bold">الملفات</h1>
    <a href="#before" className="me-4">لينك قبل</a>
    <ConfirmDialog />
    <a href="#after" className="ms-4">لينك بعد</a>
  </main>
);
~~~

**بيحصل إيه:**

- أول ما المودال يفتح، Radix بينقل الـ focus لأول عنصر جواه.
- Tab عند آخر عنصر بيرجع لأول عنصر، ولينك «قبل» و «بعد» مبيتوصلوش. ده الـ focus trap.
- Escape بيقفل، و Radix فاكر مين فتحه، فبيرجّع الـ focus لزرار «امسح».

لو الـ focus مرجعش، مستخدم الكيبورد هيلاقي نفسه في أول الصفحة ويبدأ من الأول.

**الغلطة الشائعة:** تعدّ ٥ ضغطات وتفتكر إنها هتوصل لعنصر برا لأن المودال فيه زرارين بس. اللف جوه هو المطلوب.

~~~text الناتج
بعد الفتح: yes
Tab 1: no
Tab 2: yes
Tab 3: no
Tab 4: yes
Tab 5: no
aria-expanded على الزرار: true

بعد Escape: عدد [role=dialog] = 0 ، document.activeElement = زرار «امسح»
~~~

(ابتدينا من yes، فآخر وقفة هنا no. لو ابتدى من no الترتيب بيتقلب.)` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** Dialog من غير [[Dialog.Title]]. Radix 1.8.1 مش بيطبع أي تحذير في الـ Console، بس فيه حاجة ناقصة. لاقيها في Elements وفي Accessibility tree وصلّح من غير ما العنوان يبان على الشاشة.`, done: R`الـ [[role="dialog"]] مفيهوش [[aria-labelledby]] والـ dialog ملوش اسم في Accessibility tree. بعد [[<VisuallyHidden.Root asChild><Dialog.Title>...</Dialog.Title></VisuallyHidden.Root>]] (أو Title عادي) الـ attribute رجع والاسم ظهر، والشكل متغيرش.`, sol: R`~~~tsx main.tsx
import { createRoot } from "react-dom/client";
import { Dialog, VisuallyHidden } from "radix-ui";

function Modal({ id, children }: { id: string; children?: React.ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger id={id}>افتح {id}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content aria-describedby={undefined} className="fixed inset-10 bg-white p-6">
          {children}
          <p>هتحذف الملف؟</p>
          <Dialog.Close>قفل</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

createRoot(document.getElementById("root")!).render(
  <main>
    <Modal id="bad" />
    <Modal id="good">
      <VisuallyHidden.Root asChild>
        <Dialog.Title>تأكيد الحذف</Dialog.Title>
      </VisuallyHidden.Root>
    </Modal>
  </main>
);
~~~

**اللي ناقص:** من غير [[Dialog.Title]]، الـ [[role="dialog"]] مفيهوش [[aria-labelledby]]، فقارئ الشاشة بيقول «dialog» بس، والمستخدم مش عارف ده مودال إيه.

**التصليح:** [[VisuallyHidden.Root asChild]] بيخفي العنوان من الشاشة بس، ويفضل في شجرة الـ accessibility. Radix بيربطه بـ [[aria-labelledby]] لوحده.

**ليه مش [[display: none]]:** ده بيشيله من شجرة الـ accessibility كمان، فالاسم يرجع يختفي.

**الغلطة الشائعة:** تعتمد على الكونسول. في Radix 1.8.1 مفيش ولا تحذير، في dev ولا production. لازم تبص بنفسك على الشجرة.

~~~text الناتج
من غير Title:
aria-labelledby = null
Console: مفيش تحذير (dev و production)
ariaSnapshot:
- dialog:
  - paragraph: هتحذف الملف؟
  - button "قفل"

مع VisuallyHidden:
aria-labelledby = radix-_r_4_
ariaSnapshot:
- dialog "تأكيد الحذف":
  - heading "تأكيد الحذف" [level=2]
  - paragraph: هتحذف الملف؟
  - button "قفل"
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** مودال معمول بـ [[useState]] و div، ومودال Radix، و [[<dialog>]] أصلي بـ [[showModal()]]. لكل واحد: Tab ٣ مرات، و Escape، والـ focus بعد القفل.`, done: R`عندك جدول ٣ × ٣: الـ div الـ Tab طلع لعناصر الصفحة ورا و Escape ملوش أثر، و Radix محبوس و Escape بيقفل والـ focus راجع للزرار، و [[<dialog>]] الـ Tab مش بيوصل لعناصر الصفحة و Escape بيقفل والـ focus راجع للزرار اللي فتحه.`, sol: R`~~~tsx main.tsx
import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ConfirmDialog } from "./ConfirmDialog";

function DivModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button id="open-div" onClick={() => setOpen(true)}>div</button>
      {open && (
        <div id="m-div" className="fixed inset-10 bg-white p-6">
          <button id="div-1">أيوه</button>
          <button id="div-2" onClick={() => setOpen(false)}>لأ</button>
        </div>
      )}
    </>
  );
}

function NativeModal() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button id="open-native" onClick={() => ref.current?.showModal()}>dialog</button>
      <dialog id="m-native" ref={ref} className="m-auto p-6">
        <button id="nat-1">أيوه</button>
        <button id="nat-2" onClick={() => ref.current?.close()}>لأ</button>
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <main className="flex gap-3 p-6">
    <DivModal />
    <ConfirmDialog />
    <NativeModal />
    <a id="after" href="#after">عنصر في الصفحة ورا</a>
  </main>
);
~~~

و [[ConfirmDialog]] هو بتاع التمرين الأول.

**القراية:**

- **div بـ useState:** ده مجرد عنصر في الصفحة. Tab بيعدّيه ويكمّل على اللي وراه، و Escape ملوش معنى، والـ focus مبيتحركش لوحده.
- **Radix:** كل حاجة جاهزة.
- **[[<dialog>]] مع [[showModal()]]:** المتصفح بيعمل [[inert]] للصفحة ورا المودال، و Escape بيقفل، والـ focus بيرجع لوحده. الفرق عن Radix إن Tab ممكن يروح لشريط المتصفح قبل ما يرجع (BODY في القياس)، وده طبيعي.

**ازاي تختار:** [[<dialog>]] لو عايز من غير مكتبة، و Radix لو عندك حركات ومشروع React كبير ومحتاج [[asChild]]. والـ div لأ.

**الغلطة الشائعة:** تزوّد [[role="dialog"]] على div وتفتكر إنه بقى مودال. الـ role بيغيّر الاسم بس، مش السلوك.

~~~text الناتج
                 Tab 3 مرات                 بعد Escape             الـ focus بعد القفل
div              زرارين ثم عنصر في الصفحة    لسه مفتوح              اتحرك لعنصر تاني
Radix            yes no yes no              اتقفل                  زرار الفتح
<dialog>         nat-1 nat-2 BODY nat-1     اتقفل                  زرار الفتح
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** Sheet (درج جانبي) بـ Dialog: [[Dialog.Content]] [[fixed inset-y-0 inset-e-0 w-80]]، وداخل بحركة من ناحية النهاية بـ [[data-[state=open]:]] و [[rtl:]]، وفيه لينكات القايمة.`, done: R`في rtl الدرج بيطلع من الشمال وفي ltr من اليمين، و [[data-state]] على الـ Content بتبقى [[open]] وهو مفتوح، والصفحة اللي ورا مبتعملش scroll ([[overflow: hidden]] على الـ body)، والـ focus جوه الدرج.`, sol: R`~~~css in.css
@import "tailwindcss";

@theme {
  --animate-in-end: in-end 0.3s ease-out;
  --animate-in-end-rtl: in-end-rtl 0.3s ease-out;
  @keyframes in-end { from { translate: 100% 0; } }
  @keyframes in-end-rtl { from { translate: -100% 0; } }
}
~~~

~~~tsx main.tsx
import { createRoot } from "react-dom/client";
import { Dialog } from "radix-ui";

function Sheet() {
  return (
    <Dialog.Root>
      <Dialog.Trigger id="open" className="rounded-lg border px-4 py-2">القايمة</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 inset-e-0 w-80 max-w-full bg-white p-6 transition-transform duration-300
                     data-[state=open]:animate-in-end rtl:data-[state=open]:animate-in-end-rtl"
        >
          <Dialog.Title className="text-lg font-bold">القايمة</Dialog.Title>
          <nav className="mt-4 grid gap-2">
            <a href="/products">المنتجات</a>
            <a href="/offers">العروض</a>
            <a href="/contact">كلّمنا</a>
          </nav>
          <Dialog.Close className="mt-6 rounded-lg border px-4 py-2">قفل</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

createRoot(document.getElementById("root")!).render(
  <main className="p-6">
    <h1 className="mb-4 text-2xl font-bold">الرئيسية</h1>
    <Sheet />
    <div className="h-[200vh]"></div>
  </main>
);
~~~

**ليه شغال:**

- [[inset-y-0 inset-e-0]]: logical، يعني ناحية النهاية. في rtl شمال، وفي ltr يمين، من غير ولا سطر زيادة.
- الحركة بـ [[translate]]، وده مش logical، فمحتاج keyframes لكل اتجاه: [[100%]] في ltr و [[-100%]] في rtl.
- [[data-[state=open]:animate-in-end]]: Radix بيحط [[data-state]]، فالحركة بتشتغل وقت الفتح بس.
- [[rtl:data-[state=open]:animate-in-end-rtl]] بتكسب في العربي لأنها أخص.
- قفل الـ scroll و حبس الـ focus بييجوا من Dialog ببلاش.

**الغلطة الشائعة:** تكتب [[translate: 100% 0]] ثابتة، فالدرج في العربي يدخل من الناحية الغلط أو يطلع برا الشاشة. جرّب [[dir]] الاتنين.

~~~text الناتج
                 left    right    الحركة          data-state
rtl              0       320      in-end-rtl      open
ltr              960     1280     in-end          open

وهو مفتوح في الاتجاهين:
body: overflow hidden ، data-scroll-locked موجود
wheel على الصفحة: scrollY = 0
الـ focus جوه الدرج: true
~~~` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بـ Playwright: افتح المودال بـ Enter، وتأكد إن [[aria-expanded="true"]] على الـ trigger، و Tab ٥ مرات والـ focus جوه [[[role="dialog"]]]، و Escape يرجّع الـ focus للـ trigger.`, done: R`الاختبار بيعدّي، ولما تبدّل Radix بـ div الاختبار بيفشل في خطوة الـ Tab بالظبط (يعني بيمسك المشكلة اللي اتعمل عشانها). ولو شلت [[Dialog.Portal]] لوحده لسه بيعدّي، لأن حبس الـ focus مش معتمد عليه.`, sol: R`~~~js dialog.spec.mjs
import { test, expect } from "@playwright/test";

test("المودال بيحبس الـ focus ويرجّعه", async ({ page }) => {
  await page.goto(process.env.URL);
  // includeHidden: Radix بيحط aria-hidden على الصفحة ورا المودال، فالزرار بيختفي من شجرة الـ accessibility
  const trigger = page.getByRole("button", { name: "امسح", exact: true, includeHidden: true });

  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab");
    await expect(page.locator('[role="dialog"] :focus')).toHaveCount(1);
  }

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
~~~

~~~bash
npm i -D @playwright/test@1.64.1
URL=http://localhost:4000/ npx playwright test
~~~

**ليه [[exact]] و [[includeHidden]]:**

- [[exact: true]]: من غيرها الاسم «امسح» بيطابق «أيوه امسح» كمان، فـ Playwright بيقع بـ strict mode violation.
- [[includeHidden: true]]: وقت ما المودال مفتوح، Radix بيحط [[aria-hidden]] على الصفحة ورا. الزرار خرج من شجرة الـ accessibility، فـ [[getByRole]] العادية مش بتلاقيه. يعني الفشل ده دليل إن المودال شغال صح.

**[[page.locator('[role="dialog"] :focus')]]** بيتأكد إن العنصر اللي عليه focus جوه المودال بعد كل Tab.

**الاختبار بيمسك إيه فعلًا:** لما بدّلت Radix بـ div، وقع في خطوة الـ Tab. ولما شيلت [[Dialog.Portal]] لسه عدّى، لأن حبس الـ focus مش معتمد على الـ Portal. الـ Portal شغلته مكان الرسم و [[z-index]]، فلو عايز تحرسه محتاج اختبار تاني.

**الغلطة الشائعة:** تستخدم [[waitForTimeout]] بعد كل ضغطة. [[expect]] بيستنى لوحده.

~~~text الناتج
Radix بتاع الدرس:     1 passed (1.3s)
من غير Dialog.Portal:  1 passed (1.2s)
div بدل Radix:         1 failed
  > await expect(page.locator('[role="dialog"] :focus')).toHaveCount(1);
~~~` },
          ],
          deep: {
            why: R`مودال «بسيط» بـ div و useState بيبان شغال بالماوس، بس: الـ Tab بيخرج للصفحة اللي ورا، و Escape مش شغال، والـ focus بيضيع بعد ما يقفل، وقارئ الشاشة مش عارف إن فيه dialog، والصفحة ورا بتعمل scroll. تظبيط ده كله صح عشرات السطور وحالات كتير، والـ primitives مكتوبة ومتجرّبة.`,
            how: R`الـ Dialog بيطبّق نمط الـ dialog بتاع WAI-ARIA: لما يفتح بيحط الـ focus جواه، وبيحبس الـ Tab و Shift+Tab جواه (focus trap)، وبيخفي باقي الصفحة عن قارئ الشاشة، وبيقفل الـ scroll بتاع الـ body. ولما يقفل بيرجّع الـ focus للـ Trigger. والـ Content عليه [[role="dialog"]] ومربوط بالعنوان والوصف لوحده.

الأجزاء بتتكلم مع بعض بـ React context جوه الـ Root، فتقدر تحط الـ Trigger في أي مكان جواه. و [[asChild]] على أي جزء بيخليه يلبس سلوكه على العنصر اللي جواه بدل ما يعمل عنصر جديد: [[<Dialog.Trigger asChild><Button>...</Button></Dialog.Trigger>]].

الحالة بتظهر كـ attribute: [[data-state="open"]] أو [[closed]]، فتعمل animations بـ Tailwind: [[data-[state=open]:opacity-100]].

ونفس الفكرة في DropdownMenu (أسهم الكيبورد، والبحث بأول حرف، والقفل لما تضغط برا)، و Popover، و Tooltip، و Tabs، و Select. وفي موقع عربي، [[Direction.Provider]] بـ [[dir="rtl"]] بيخلي أسهم الكيبورد في القوايم تمشي في الاتجاه الصح.`,
            when: "أي مودال أو dropdown أو popover أو tabs أو tooltip. متكتبش السلوك ده بنفسك إلا لو بتتعلم. وفي مشروع shadcn هتلاقيهم متغلّفين جاهزين في components/ui.",
            mistakes: R`تشيل [[Dialog.Title]] لأن التصميم مفيهوش عنوان، فالـ dialog يبقى من غير اسم وقارئ الشاشة يقول «dialog» وخلاص. نسخ Radix القديمة كانت بتطلّع تحذير في الكونسول، بس radix-ui 1.7 مبقتش بتطلّعه (جربناها)، فمحدش هينبهك: خليه وخبّيه بصريًا ([[sr-only]]). و [[asChild]] على مكون مش بيعدّي الـ props والـ ref للعنصر، فالزرار مش بيفتح حاجة. وفي مشروع حقيقي dropdown كان معمول بإيدك بـ [[mousedown]] على الـ document عشان يقفل لما تضغط برا: مفيش Escape ولا أسهم ولا إدارة focus، ودا بالظبط اللي DropdownMenu بيحله.`
          },
          teach: R`## أجزاء بتتكلم مع بعض

كل [[Dialog.Something]] في المثال قطعة ليها شغلانة، والـ [[Root]] بيربطهم. انت بتحط الشكل بكلاسات Tailwind، و Radix بيحط السلوك والـ attributes. حطينا المثال في مشروع Vite ([[radix-ui]] 1.7.0، و React 19.3، و Tailwind 4.3.3) جوه صفحة [[dir="rtl"]] عرضها 800 وطولها 600، و [[onConfirm]] دالة بتعدّ مرات الضغط، وجربنا بالكيبورد والماوس في Chrome.

---

## ١. [[import { Dialog } from "radix-ui";]]

[[radix-ui]] package واحد فيه كل الـ primitives. [[Dialog]] object جواه القطع كلها: [[Dialog.Root]] و [[Dialog.Trigger]] وهكذا. والنقطة معناها «القطعة اللي اسمها كذا جوه Dialog».

## ٢. [[<Dialog.Root>]]

مش بيرسم أي عنصر في الصفحة. شايل حالة «مفتوح ولا مقفول»، وبيدّيها لكل القطع اللي جواه (React context). عشان كده كل القطع لازم تبقى جواه.

## ٣. [[<Dialog.Trigger>]]

بيرسم [[<button>]] حقيقي. ده الـ HTML اللي طلع قبل وبعد الفتح:

~~~text attributes الزرار
مقفول:  type=button aria-haspopup=dialog aria-expanded=false data-state=closed
مفتوح:  type=button aria-haspopup=dialog aria-expanded=true  data-state=open  aria-controls=radix-_r_0_
~~~

| الـ attribute | يعني |
|---|---|
| [[type=button]] | لو جوه form ميبعتوش |
| [[aria-haspopup=dialog]] | قارئ الشاشة يقول إن الزرار بيفتح dialog |
| [[aria-expanded]] | مفتوح ولا لأ |
| [[data-state]] | نفس المعلومة للـ CSS: [[data-[state=open]:...]] في Tailwind |
| [[aria-controls]] | الـ id بتاع المودال اللي بيتحكم فيه |

## ٤. [[<Dialog.Portal>]]

كل اللي جواه بيترسم كآخر حاجة في [[<body>]] مش مكانه في الكود. قسنا: الأب بتاع المودال طلع [[BODY]]. ليه؟ لو أي أب فوقه عليه [[overflow: hidden]] أو [[transform]]، الـ [[fixed]] ممكن يتقص أو يتحسب من الأب ده بدل الشاشة. برا كل ده مفيش مشكلة.

## ٥. [[<Dialog.Overlay className="fixed inset-0 bg-black/50" />]]

- [[fixed]]: ثابت على الشاشة مش بيتحرك مع الـ scroll.
- [[inset-0]]: [[top]] و [[right]] و [[bottom]] و [[left]] كلهم 0، فبيغطي الشاشة كلها.
- [[bg-black/50]]: أسود بشفافية 50٪. في Chrome: [[oklab(0 0 0 / 0.5)]].

ضغطنا بالماوس على الخلفية برا الصندوق: المودال اتقفل.

## ٦. [[<Dialog.Content className="...">]]

الصندوق نفسه. الكلاسات:

| الكلاس | يعني |
|---|---|
| [[fixed top-1/2 left-1/2]] | الركن الفوقاني الشمال في نص الشاشة |
| [[-translate-x-1/2 -translate-y-1/2]] | ارجع نص عرضك ونص طولك، فالـ **نص** بتاعك يبقى في نص الشاشة |
| [[w-[min(90vw,28rem)]]] | العرض الأصغر من: 90٪ من عرض الشاشة، أو 28rem (448px) |
| [[rounded-xl bg-white p-6]] | تدوير، وأبيض، و padding 24px |

القياس: الصندوق [[x=176 y=238]] وعرضه 448 وطوله 124. الشاشة 800، و 90vw = 720 أكبر من 448، فالعرض 448. و (800 − 448) ÷ 2 = 176، يعني في النص بالظبط.

والـ attributes اللي Radix حطها عليه:

~~~text attributes الصندوق
role=dialog  id=radix-_r_0_  data-state=open  tabindex=-1
aria-labelledby=radix-_r_1_  aria-describedby=radix-_r_2_
~~~

- [[role=dialog]]: قارئ الشاشة يعرف إنه dialog.
- [[aria-labelledby]]: بيشاور على id الـ Title، فاسم الـ dialog = «متأكد؟».
- [[aria-describedby]]: بيشاور على الـ Description.
- [[tabindex=-1]]: يقدر ياخد focus بالكود من غير ما يدخل في ترتيب الـ Tab.

## ٧. [[Dialog.Title]] و [[Dialog.Description]]

الـ Title بيترسم [[<h2>]]، والـ Description [[<p>]]. ده الـ Accessibility tree اللي Chrome شايفه وهو مفتوح:

~~~text الناتج
- dialog "متأكد؟":
  - heading "متأكد؟" [level=2]
  - paragraph: الحذف مش هيترجع.
  - button "أيوه امسح"
~~~

وجربنا نشيل الـ Title: بقى [[- dialog:]] من غير اسم، ومفيش أي تحذير في الـ Console (radix-ui 1.7).

## ٨. [[<Dialog.Close onClick={onConfirm}>]]

زرار بيقفل المودال. و [[onClick]] بتاعك بيشتغل الأول: ضغطناه، المودال اتقفل، والعداد بقى 1، والـ focus رجع لزرار «امسح».

---

## ٩. السلوك اللي جه ببلاش

فتحنا بالكيبورد (Enter على «امسح») وقسنا:

| التجربة | النتيجة |
|---|---|
| الـ focus بعد الفتح | زرار «أيوه امسح» (أول حاجة ينفع تاخد focus جوه) |
| Tab خمس مرات | فضل على «أيوه امسح» كل مرة (الوحيد جوه) |
| Shift+Tab | نفس الزرار |
| [[#root]] (باقي الصفحة) | [[aria-hidden="true"]] و [[pointer-events: none]] |
| الـ body | [[overflow: hidden]] و [[data-scroll-locked]] |
| scroll بالماوس 500px | [[scrollY]] فضل 0 |
| Escape | المودال اتشال من الصفحة، والـ focus رجع لـ «امسح»، و [[aria-expanded=false]] |
| scroll بعد القفل | [[scrollY]] بقى 500 |

- **focus trap**: الـ Tab محبوس جوه المودال.
- [[aria-hidden]] على باقي الصفحة: قارئ الشاشة مش هيقرا اللي ورا.
- قفل الـ scroll: الصفحة اللي ورا متتحركش.
- رجوع الـ focus: الكيبورد يكمّل من نفس المكان.

## الخلاصة

| القطعة | بترسم | شغلتها |
|---|---|---|
| [[Root]] | ولا حاجة | الحالة |
| [[Trigger]] | [[<button>]] | يفتح، وعليه [[aria-expanded]] |
| [[Portal]] | ولا حاجة | يطلّع المودال لآخر الـ body |
| [[Overlay]] | [[<div>]] | الخلفية، والضغط عليها يقفل |
| [[Content]] | [[<div role="dialog">]] | الصندوق والـ focus trap |
| [[Title]] / [[Description]] | [[<h2>]] / [[<p>]] | اسم ووصف الـ dialog |
| [[Close]] | [[<button>]] | يقفل |

- متشيلش الـ Title: من غيره الـ dialog ملوش اسم، ومفيش تحذير ينبهك.
- انت بتكتب الشكل بس، والسلوك كله من Radix.`,
          lines: [
            R`الـ package الموحّد بتاع Radix (أو [[@radix-ui/react-dialog]] في المشاريع القديمة).`,
            R`الـ Root: شايل حالة مفتوح ومقفول. تقدر تتحكم فيها بـ [[open]] و [[onOpenChange]].`,
            R`زرار الفتح: [[<button>]] حقيقي عليه [[aria-expanded]].`,
            "بيطلّع المودال في آخر الـ body، برا أي transform أو overflow أو z-index ممكن يحبسه.",
            "الخلفية الغامقة، والضغط عليها بيقفل.",
            "صندوق المودال في نص الشاشة.",
            "العنوان: قارئ الشاشة بيقوله أول ما المودال يفتح.",
            "الوصف: بيتقري بعد العنوان.",
            "زرار بيقفل، وهنا كمان بينفّذ الحذف.",
            R`قفلة [[Dialog.Content]]: الـ focus هيفضل محبوس جوه اللي فوق ده بس.`,
            R`قفلة [[Dialog.Portal]]: كل اللي جواه اتنقل لآخر الـ body.`,
            R`قفلة [[Dialog.Root]]، وكده المودال كامل بسلوكه.`
          ],
          sol: R`أول ما تدوس «امسح»: المودال بيفتح والـ focus بيروح على أول عنصر ممكن يتوصله جواه (زرار «أيوه امسح»). اضغط Tab كذا مرة: الـ focus بيلف جوه المودال وعمره ما يخرج (في تجربتي 5 Tabs ورا بعض فضلوا على نفس الزرار لأنه الوحيد جواه). الـ Content عليه [[role="dialog"]] واسمه «متأكد؟» جاي من [[Dialog.Title]]، وباقي الصفحة عليها [[aria-hidden]] ومبتقبلش الماوس.

Escape: المودال بيقفل والـ focus بيرجع على زرار «امسح» نفسه، فقارئ الشاشة والكيبورد بيكمّلوا من نفس المكان.

المودال المعمول بـ [[useState]] و div: Tab بيطلع من المودال على طول ويوصل لعناصر الصفحة اللي ورا (في تجربتي راح للـ body وبعدين لزرار الـ trigger ولينك تحت)، و Escape مش بيعمل أي حاجة، ولما يقفل الـ focus بيضيع على الـ body. كل ده انت كنت هتكتبه بإيدك. ولو شلت الـ Title، الـ dialog بيظهر في الـ Accessibility tree من غير اسم (نسخ Radix القديمة كانت بتطلّع تحذير في الـ Console إن [[DialogContent]] محتاج [[DialogTitle]]، و radix-ui 1.7 مبقتش بتطلّعه)؛ حطه ولو مخفي بـ [[VisuallyHidden]] أو [[sr-only]].`
        }
      ]
    }
]);
