// تكملة تاب dsa: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/dsa/01.js (شرح حقول الدرس في أوله)
MORE("dsa", [
    {
      t: "الشبكات والصور: خوارزميات على بكسلات",
      l: 3,
      n: "التلوين والتحديد، وسد الفتحات بالمسافات، وتصغير الصور والتقريب، ورسم اللي اتغيّر بس",
      projects: [
        { lvl: 'صغير', t: R`افتح الخانات الفاضية (Minesweeper)`, what: R`[[open(shown, row, col)]]: ضغطة على خانة فاضية تفتح كل الفاضي المتصل بيها **والأرقام اللي على حدوده**، وضغطة على رقم تفتحه هو بس، وضغطة على لغم ترجّع [["BOOM"]]. من درس «flood fill».`, done: R`الضغطة على الفاضي بتفتح المساحة وتقف عند الأرقام، والضغطة التانية على نفس الخانة بتفتح صفر، ومفيش لغم اتفتح لوحده.`, sol: R`**هتشوف إيه:** لوحة ٥ × ٥ فيها لغمين. ضغطة واحدة بعيد عنهم بتفتح ٢٢ خانة، والألغام بتفضل [[?]]. وفيه خانة تالتة مقفولة رغم إنها سليمة: الركن اللي تحت شمال، لأنه رقم ومفيش جنبه أي خانة فاضية توصّل ليه.

~~~js open-cells.mjs
const mines = ["....*", ".....", ".....", "*....", "....."].map(line => [...line]);
const around = [-1, 0, 1].flatMap(r => [-1, 0, 1].map(c => [r, c])).filter(([r, c]) => r || c);
const near = (row, col) => around.filter(([r, c]) => mines[row + r]?.[col + c] === "*").length;

function open(shown, row, col) {
  if (mines[row][col] === "*") return "BOOM";
  const stack = [[row, col]];
  let opened = 0;
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (shown[r]?.[c] !== "?") continue;
    const count = near(r, c);
    shown[r][c] = count === 0 ? "." : String(count);
    opened++;
    if (count === 0) for (const [dr, dc] of around) stack.push([r + dr, c + dc]);
  }
  return opened + " cells";
}
const print = shown => console.log(shown.map(line => line.join(" ")).join("\n"));

const shown = mines.map(line => line.map(() => "?"));
console.log("click (4, 4):", open(shown, 4, 4));
print(shown);
console.log("same click again:", open(shown, 4, 4));
const second = mines.map(line => line.map(() => "?"));
console.log("click (1, 4), beside a mine:", open(second, 1, 4));
console.log("click (0, 4):", open(second, 0, 4));
~~~

~~~text الناتج: node open-cells.mjs
click (4, 4): 22 cells
. . . 1 ?
. . . 1 1
1 1 . . .
? 1 . . .
? 1 . . .
same click again: 0 cells
click (1, 4), beside a mine: 1 cells
click (0, 4): BOOM
~~~

**كل حتة بتعمل إيه:**

- [[around]]: التمن جيران، من غير [[(0, 0)]] نفسها. هنا الأركان مهمة، لأن الرقم بيعدّ الألغام اللي في الأركان كمان.
- [[near(row, col)]]: عدد الألغام حوالين الخانة. [[mines[row + r]?.[col + c]]] بترجّع [[undefined]] برّه اللوحة، فمفيش فحص حدود.
- السطر اللي بيفرّق عن الجردل العادي: [[if (count === 0)]] قبل ما نضيف الجيران. الرقم **بيتفتح بس مش بيوسّع**، فهو الحيطة اللي المشي بيقف عندها.
- [[shown[r]?.[c] !== "?"]]: خانة اتفتحت قبل كده بتتساب. وده اللي بيخلي الضغطة التانية ترجّع صفر.

**الغلطة المشهورة:** تفحص الرقم قبل ما تفتحه ([[if (count > 0) continue;]] قبل الكتابة)، فالمساحة تتفتح من غير إطار الأرقام، واللاعب ميعرفش يكمّل.` },
        { lvl: 'صغير', t: R`جدول أقساط مجموعه مظبوط`, what: R`[[installments(total, parts, start)]]: بتاخد المبلغ بالقروش وعدد الأقساط وتاريخ أول قسط، وبترجّع كل قسط بتاريخه ومبلغه. من درس «تصغير الصورة والتقريب» (القسم ٤).`, done: R`مجموع الأقساط بيساوي المبلغ بالقرش، ومفيش قسطين بينهم أكتر من قرش، وقسط يوم ٣١ يناير اللي بعده في آخر فبراير مش في مارس.`, sol: R`**هتشوف إيه:** ١٠٠٠ جنيه على ٦ شهور من ٣١ يناير، ومجموعهم ١٠٠٠ بالظبط. وتحتهم الغلطتين اللي الدالة بتمنعهم.

~~~js installments.mjs
function monthLater(start, months) {
  const [y, m, d] = start.split("-").map(Number);
  const lastDay = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + months, Math.min(d, lastDay))).toISOString().slice(0, 10);
}
function installments(total, parts, start) {
  if (!Number.isSafeInteger(total) || total <= 0) throw new RangeError("total must be a whole number of piastres above zero");
  if (!Number.isInteger(parts) || parts < 1) throw new RangeError("parts must be 1 or more");
  return Array.from({ length: parts }, (_, i) => ({
    date: monthLater(start, i),
    amount: Math.floor(((i + 1) * total) / parts) - Math.floor((i * total) / parts),
  }));
}
const pounds = piastres => (piastres / 100).toFixed(2);

const plan = installments(100000, 6, "2027-01-31");
for (const { date, amount } of plan) console.log(date, pounds(amount));
console.log("sum:", pounds(plan.reduce((sum, p) => sum + p.amount, 0)));

const each = Math.round((1000 / 6) * 100) / 100;
console.log("every part rounded:", each, "x 6 =", (each * 6).toFixed(2));
const naive = new Date(Date.UTC(2027, 0, 31));
naive.setUTCMonth(1);
console.log("setUTCMonth on 31 January:", naive.toISOString().slice(0, 10));
try { installments(999.5, 3, "2027-01-01"); } catch (error) { console.log(error.name + ": " + error.message); }
~~~

~~~text الناتج: node installments.mjs
2027-01-31 166.66
2027-02-28 166.67
2027-03-31 166.67
2027-04-30 166.66
2027-05-31 166.67
2027-06-30 166.67
sum: 1000.00
every part rounded: 166.67 x 6 = 1000.02
setUTCMonth on 31 January: 2027-03-03
RangeError: total must be a whole number of piastres above zero
~~~

**كل حتة بتعمل إيه:**

- المبلغ داخل **بالقروش** (عدد صحيح): 100000 يعني ١٠٠٠ جنيه. الكسور العشرية في JavaScript بتتقرّب، والقروش لأ. و [[pounds]] بتقسم على ١٠٠ وقت العرض بس.
- [[Math.floor(((i + 1) * total) / parts) - Math.floor((i * total) / parts)]]: «المفروض ندفع كام لحد القسط ده» ناقص «دفعنا كام لحد اللي قبله». المجموع بيطلع [[total]] دايمًا، لأن كل رقم في النص بيتضاف مرة ويتطرح مرة.
- [[monthLater]]: يوم صفر من الشهر اللي بعده هو **آخر يوم** في الشهر بتاعنا، وده [[lastDay]]. وبناخد الأصغر بينه وبين اليوم المطلوب.
- [[Date.UTC]]: من غيرها التاريخ بيتحسب بتوقيت الجهاز، و [[toISOString]] بتطبع UTC، فممكن يطلع اليوم اللي قبله.

**الغلطات اللي الناتج بيوريها:** تقريب كل قسط لوحده بيزوّد المجموع قرشين. و [[setUTCMonth(1)]] على يوم ٣١ بتطلع ٣ مارس، لأن فبراير مفيهوش ٣١ فالتاريخ بيكمّل عدّ.` },
        { lvl: 'متوسط', t: R`من ورقة أيقونات لـ CSS جاهز (sprite sheet)`, what: R`أداة ترمنال بتقرا ورقة فيها كذا رسمة، وتلاقي كل رسمة لوحدها، وتطبع لكل واحدة class فيه [[width]] و [[height]] و [[background-position]]. وفيها إعداد [[gap]] للرسمة اللي من حتتين (زي نقطة حرف [[i]]). من درس «flood fill» (أداة التحديد).`, done: R`كل رسمة ليها سطر واحد بمقاسها، والخط المايل اتمسك كله، ومع [[gap 1]] علامة التعجب بقت رسمة واحدة بدل اتنين، والملف اللي سطوره مش متساوية بيترفض برسالة.`, sol: R`**هتشوف إيه:** ورقة فيها ٦ رسومات (الخانة الواحدة بكسل). من غير [[gap]] الأداة بتعدّهم ٧، لأن علامة التعجب عمود وتحته نقطة، ومع [[gap 1]] بيبقوا ٦.

~~~text sheet.txt
......................
.##......#.......#....
.##......#......#.....
.........#.....#......
..............#.......
.........#............
......................
......................
.####....###....#...#.
.####....#.#....#...#.
.####....###....#####.
......................
~~~

~~~js sprites.mjs
import fs from "node:fs";
const [file, gapText = "0"] = process.argv.slice(2);
const gap = Number(gapText);
if (!file || !Number.isInteger(gap) || gap < 0) {
  console.error("usage: node sprites.mjs sheet.txt [gap: empty cells allowed inside one picture]");
  process.exit(2);
}
const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean);
const uneven = lines.findIndex(line => line.length !== lines[0].length);
if (uneven > 0) {
  console.error("line " + (uneven + 1) + " has " + lines[uneven].length + " cells, the first line has " + lines[0].length);
  process.exit(1);
}
const cols = lines[0].length, reach = gap + 1, seen = new Uint8Array(lines.length * cols), boxes = [];
for (let row = 0; row < lines.length; row++)
  for (let col = 0; col < cols; col++) {
    const box = { top: row, left: col, bottom: row, right: col, cells: 0 }, stack = [[row, col]];
    while (stack.length > 0) {
      const [r, c] = stack.pop();
      if (lines[r]?.[c] !== "#" || seen[r * cols + c]) continue;
      seen[r * cols + c] = 1;
      box.cells++;
      box.top = Math.min(box.top, r); box.bottom = Math.max(box.bottom, r);
      box.left = Math.min(box.left, c); box.right = Math.max(box.right, c);
      for (let dr = -reach; dr <= reach; dr++) for (let dc = -reach; dc <= reach; dc++) stack.push([r + dr, c + dc]);
    }
    if (box.cells > 0) boxes.push(box);
  }
boxes.forEach((b, i) =>
  console.log(".icon-" + (i + 1) + " { width: " + (b.right - b.left + 1) + "px; height: " + (b.bottom - b.top + 1) + "px; background-position: " + -b.left + "px " + -b.top + "px; }"));
console.log("/* " + boxes.length + " pictures, gap " + gap + " */");
~~~

~~~text الناتج: node sprites.mjs sheet.txt
.icon-1 { width: 2px; height: 2px; background-position: -1px -1px; }
.icon-2 { width: 1px; height: 3px; background-position: -9px -1px; }
.icon-3 { width: 4px; height: 4px; background-position: -14px -1px; }
.icon-4 { width: 1px; height: 1px; background-position: -9px -5px; }
.icon-5 { width: 4px; height: 3px; background-position: -1px -8px; }
.icon-6 { width: 3px; height: 3px; background-position: -9px -8px; }
.icon-7 { width: 5px; height: 3px; background-position: -16px -8px; }
/* 7 pictures, gap 0 */
~~~

~~~text الناتج: node sprites.mjs sheet.txt 1
.icon-1 { width: 2px; height: 2px; background-position: -1px -1px; }
.icon-2 { width: 1px; height: 5px; background-position: -9px -1px; }
.icon-3 { width: 4px; height: 4px; background-position: -14px -1px; }
.icon-4 { width: 4px; height: 3px; background-position: -1px -8px; }
.icon-5 { width: 3px; height: 3px; background-position: -9px -8px; }
.icon-6 { width: 5px; height: 3px; background-position: -16px -8px; }
/* 6 pictures, gap 1 */
~~~

~~~text ملف فيه سطر ناقص، وكود الخروج
$ printf '.#.\n.#\n' > bad.txt
$ node sprites.mjs bad.txt; echo "exit $?"
line 2 has 2 cells, the first line has 3
exit 1
~~~

**كل حتة بتعمل إيه:**

- اللف على كل الخانات: أول خانة مرسومة لسه متزارتش هي بداية رسمة جديدة، والـ stack بيجمع باقيها. و [[seen]] بيمنع عدّ نفس الرسمة تاني.
- [[reach = gap + 1]]: بدل ما نبص على الجيران اللصق بس، بنبص على مربع أوسع. مع [[gap = 0]] دول التمن جيران، ومع 1 بنعدّي خانة فاضية واحدة. فالرسمة المقطوعة بتتلم.
- [[-b.left]] و [[-b.top]]: في CSS بنزحلق الصورة **لورا** عشان الرسمة تيجي تحت الشباك الصغير، فالأرقام بالسالب.
- الخروج بكود 2 لو الاستخدام غلط و 1 لو الملف غلط، فأي سكربت بيستخدم الأداة يعرف يقف.

**الفخ:** [[gap]] الكبير بيلزق رسمتين جيران في واحدة. جرّب 3 على نفس الورقة:

~~~text الناتج: node sprites.mjs sheet.txt 3 | tail -1
/* 3 pictures, gap 3 */
~~~

فابدأ من صفر وزوّد لحد ما الرسومات المقطوعة تتلم، مش أكتر.` },
        { lvl: 'متوسط', t: R`مصغّر صور من غير مكتبات`, what: R`أداة [[node thumb.mjs in.bmp out.bmp 60]] بتقرا صورة BMP حقيقية، وتصغّرها بمتوسط المساحة، وتكتب ملف يفتح في أي برنامج صور. من درس «تصغير الصورة والتقريب».`, done: R`الصورة المصغّرة بتفتح عندك وكل خطوط الشبكة باينة فيها، ومتوسط إضاءتها قريب من الأصل، والملف اللي مش BMP والمقاس الأكبر من الأصل بيترفضوا برسالة.`, sol: R`**هتشوف إيه:** صورة ٣٠٠ × ٢٠٠ فيها شبكة خطوط بعرض بكسل ودايرة حمرا، ونسخة منها بعرض ٦٠. افتح الاتنين جنب بعض: الخطوط بهتت بس كلها موجودة.

~~~js bmp.mjs
import fs from "node:fs";
export function readBmp(file) {
  const b = fs.readFileSync(file);
  if (b.toString("latin1", 0, 2) !== "BM") throw new Error(file + " is not a BMP file");
  const start = b.readUInt32LE(10), width = b.readInt32LE(18), height = b.readInt32LE(22), bits = b.readUInt16LE(28);
  if (bits !== 24 || height < 0) throw new Error(file + " has " + bits + " bits per pixel, this tool reads 24");
  const line = Math.ceil((width * 3) / 4) * 4, pixels = new Uint8Array(width * height * 3);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const from = start + (height - 1 - y) * line + x * 3, to = (y * width + x) * 3;
      pixels[to] = b[from + 2]; pixels[to + 1] = b[from + 1]; pixels[to + 2] = b[from];
    }
  return { width, height, pixels };
}
export function writeBmp(file, { width, height, pixels }) {
  const line = Math.ceil((width * 3) / 4) * 4, b = Buffer.alloc(54 + line * height);
  b.write("BM", "latin1");
  b.writeUInt32LE(b.length, 2); b.writeUInt32LE(54, 10); b.writeUInt32LE(40, 14);
  b.writeInt32LE(width, 18); b.writeInt32LE(height, 22); b.writeUInt16LE(1, 26); b.writeUInt16LE(24, 28);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const to = 54 + (height - 1 - y) * line + x * 3, from = (y * width + x) * 3;
      b[to] = pixels[from + 2]; b[to + 1] = pixels[from + 1]; b[to + 2] = pixels[from];
    }
  fs.writeFileSync(file, b);
}
~~~

~~~js sample.mjs
import { writeBmp } from "./bmp.mjs";
const width = 300, height = 200, pixels = new Uint8Array(width * height * 3).fill(255);
for (let y = 0; y < height; y++)
  for (let x = 0; x < width; x++) {
    const onGrid = x % 25 === 12 || y % 25 === 12, inDisc = Math.hypot(x - 150, y - 100) < 60;
    const color = onGrid ? [15, 23, 42] : inDisc ? [225, 29, 72] : null;
    if (color) pixels.set(color, (y * width + x) * 3);
  }
writeBmp("sample.bmp", { width, height, pixels });
console.log("sample.bmp", width + "x" + height);
~~~

~~~js thumb.mjs
import { readBmp, writeBmp } from "./bmp.mjs";
export function shrink({ width, height, pixels }, newWidth) {
  const newHeight = Math.max(1, Math.round((height * newWidth) / width));
  const stepX = width / newWidth, stepY = height / newHeight, out = new Uint8Array(newWidth * newHeight * 3);
  const cover = (i, from, to) => Math.min(i + 1, to) - Math.max(i, from);
  for (let y = 0; y < newHeight; y++)
    for (let x = 0; x < newWidth; x++) {
      const x0 = x * stepX, x1 = Math.min(width, x0 + stepX), y0 = y * stepY, y1 = Math.min(height, y0 + stepY);
      const sum = [0, 0, 0];
      let weight = 0;
      for (let sy = Math.floor(y0); sy < y1; sy++)
        for (let sx = Math.floor(x0); sx < x1; sx++) {
          const w = cover(sx, x0, x1) * cover(sy, y0, y1), at = (sy * width + sx) * 3;
          weight += w;
          for (let k = 0; k < 3; k++) sum[k] += pixels[at + k] * w;
        }
      for (let k = 0; k < 3; k++) out[(y * newWidth + x) * 3 + k] = Math.round(sum[k] / weight);
    }
  return { width: newWidth, height: newHeight, pixels: out };
}
if (process.argv[1].endsWith("thumb.mjs")) {
  const [from, to, size] = process.argv.slice(2), newWidth = Number(size);
  try {
    if (!to || !Number.isInteger(newWidth) || newWidth < 1) throw new Error("usage: node thumb.mjs in.bmp out.bmp width");
    const image = readBmp(from);
    if (newWidth > image.width) throw new Error("the picture is only " + image.width + " wide: this tool does not enlarge");
    const small = shrink(image, newWidth);
    writeBmp(to, small);
    console.log(image.width + "x" + image.height, "->", small.width + "x" + small.height, to);
  } catch (error) { console.error(error.message); process.exit(1); }
}
~~~

~~~js compare.mjs
import { readBmp } from "./bmp.mjs";
import { shrink } from "./thumb.mjs";
const image = readBmp("sample.bmp"), size = 60, step = image.width / size;
const mean = ({ pixels }) => (pixels.reduce((a, b) => a + b, 0) / pixels.length).toFixed(1);
const area = shrink(image, size), nearest = { ...area, pixels: new Uint8Array(area.pixels.length) };
for (let y = 0; y < area.height; y++)
  for (let x = 0; x < size; x++) {
    const from = (Math.floor(y * step) * image.width + Math.floor(x * step)) * 3;
    nearest.pixels.set(image.pixels.subarray(from, from + 3), (y * size + x) * 3);
  }
const lines = ({ pixels }) => Array.from({ length: size }, (_, x) => pixels[x * 3]).filter(v => v < 250).length;
console.log("average brightness: original", mean(image), "| area", mean(area), "| nearest", mean(nearest));
console.log("grid lines seen on the first row: original 12 | area", lines(area), "| nearest", lines(nearest));
~~~

~~~text الناتج: node sample.mjs && node thumb.mjs sample.bmp small.bmp 60 && node compare.mjs
sample.bmp 300x200
300x200 -> 60x40 small.bmp
average brightness: original 211.6 | area 211.6 | nearest 228.4
grid lines seen on the first row: original 12 | area 12 | nearest 0
~~~

~~~text مدخلات غلط
$ node thumb.mjs sample.mjs x.bmp 60
sample.mjs is not a BMP file
$ node thumb.mjs sample.bmp x.bmp 900
the picture is only 300 wide: this tool does not enlarge
$ node thumb.mjs
usage: node thumb.mjs in.bmp out.bmp width
~~~

**كل حتة بتعمل إيه:**

- [[bmp.mjs]]: صيغة BMP أبسط صيغة صور: ٥٤ byte بيانات في الأول (المقاس وعدد الـ bits)، وبعدهم البكسلات زي ما هي من غير ضغط. وفيها تلات غرايب: الصفوف من **تحت لفوق**، والألوان أزرق وأخضر وأحمر، وكل صف طوله لازم يقبل القسمة على ٤ ([[Math.ceil(... / 4) * 4]]).
- [[stepX]] و [[stepY]]: كل بكسل جديد بيغطي كام من القديم. وهنا مش لازم يبقى عدد صحيح.
- [[cover(i, from, to)]]: البكسل اللي على حافة المربع متغطّي منه **جزء** بس، فبياخد وزن بالجزء ده. ده الفرق عن كود الدرس، اللي بيحسب بكسل الحافة كامل في المربعين.
- [[Math.min(width, x0 + stepX)]]: الكسور بتتجمع، ومن غير الحد ده آخر عمود ممكن يقرا برّه الصورة.

**الناتج بيقول إيه؟** أقرب بكسل ضيّع خطوط الشبكة كلها في الصف ده، والمتوسط شايف الـ ١٢. وإضاءة نسخة المتوسط زي الأصل، والتانية أفتح لأن الغامق اترمى.

**لو هتستخدمها في شغل حقيقي:** صور الويب JPEG و PNG و WebP، وفك ضغطهم شغل مكتبة زي sharp. المشروع ده عشان تفهم الخيار [[kernel]] اللي هتقابله هناك، ولما بياناتك تبقى أرقام مش صورة.` },
        { lvl: 'كبير', t: R`لوحة تلوين بجردل بيسد الفتحات`, what: R`صفحة فيها قلم وجردل ولون وتراجع وحفظ PNG. الجردل بيقف عند الفتحات الصغيرة حسب إعداد، وبيقول للمستخدم لو شكله سرّب. من دروس «flood fill» و «الجردل والفتحات» و «ارسم اللي اتغيّر بس».`, done: R`البيت بيتلوّن من جوه بس رغم الفتحة، ومع سد = 0 اللون بيغرّق الصفحة والرسالة بتنبّهك، والتراجع بيرجّع آخر خطوة سواء قلم أو جردل، ومفيش خط أبيض بين اللون والحبر، و [[node --test]] ناجح.`, ext: R`زوّد «إعادة» (redo)، وطبقة تانية للحبر، وتحميل رسمة من عندك كخطوط، وخلي الجردل على لمس الموبايل يكبّر الحتة اللي تحت الصباع.`, sol: R`**هتشوف إيه:** بيت مرسوم وفي حيطته اليمين فتحة. اضغط جواه بالجردل: اللون بيقف عند الفتحة. نزّل السد لصفر واضغط برّه أو جوه: الصفحة بتغرق والسطر اللي تحت بيقولك تزوّد السد. (زرار الحفظ بيشتغل لما تفتح الملف عندك؛ المعاينة هنا مقفولة عن التنزيل.)

~~~view 560 لوحة التلوين الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة تلوين</title>
<style>
body { font: 16px/1.6 system-ui, sans-serif; margin: 16px; color: #0f172a; background: #f8fafc }
h1 { font-size: 22px; margin: 0 0 8px }
.bar { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; margin-bottom: 12px }
button { font: inherit; padding: 6px 14px; border: 1px solid #94a3b8; border-radius: 8px; background: #fff }
button[aria-pressed="true"] { background: #0f766e; border-color: #0f766e; color: #fff }
#stage { position: relative; width: min(100%, 640px); aspect-ratio: 320 / 220; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; touch-action: none }
#stage canvas { position: absolute; inset: 0; width: 100%; height: 100% }
</style>
</head>
<body>
<h1>لوحة تلوين</h1>
<div class="bar">
  <button id="pen" aria-pressed="false">قلم</button>
  <button id="bucket" aria-pressed="true">جردل</button>
  <label>اللون <input id="color" type="color" value="#f59e0b"></label>
  <label>سد فتحات لحد <input id="gap" type="range" min="0" max="12" value="8"> <output id="gapText">8</output></label>
  <button id="undo" disabled>تراجع</button>
  <button id="save">احفظ PNG</button>
</div>
<div id="stage"><canvas id="paint" width="320" height="220"></canvas><canvas id="ink" width="320" height="220"></canvas></div>
<p id="say" role="status">اضغط جوه البيت: فيه فتحة في الحيطة اليمين.</p>
<script>
// ink: one number for each pixel, 1 = a line. Returns the pixels to paint (1 = paint)
function gapFill(ink, width, height, x, y, gap) {
  const size = width * height, FAR = 60000, d = new Uint16Array(size), start = y * width + x;
  const at = (r, c) => (r < 0 || c < 0 || r >= height || c >= width ? FAR : d[r * width + c]);
  for (let i = 0; i < size; i++) d[i] = ink[i] ? 0 : FAR;
  for (let r = 0; r < height; r++) for (let c = 0; c < width; c++)
    d[r * width + c] = Math.min(at(r, c), at(r, c - 1) + 3, at(r - 1, c) + 3, at(r - 1, c - 1) + 4, at(r - 1, c + 1) + 4);
  for (let r = height - 1; r >= 0; r--) for (let c = width - 1; c >= 0; c--)
    d[r * width + c] = Math.min(at(r, c), at(r, c + 1) + 3, at(r + 1, c) + 3, at(r + 1, c + 1) + 4, at(r + 1, c - 1) + 4);

  const mask = new Uint8Array(size);
  if (ink[start]) return mask;
  let half = Math.ceil(gap / 2);
  while (half > 0 && d[start] <= 3 * half) half--;
  const wide = 3 * half;

  function spread(from, group, mayEnter) {
    const queue = from.slice(), steps = new Map(from.map(i => [i, 0]));
    for (let k = 0; k < queue.length; k++) {
      const i = queue[k], c = i % width, n = steps.get(i) + 1;
      for (const j of [c > 0 ? i - 1 : -1, c < width - 1 ? i + 1 : -1, i - width, i + width])
        if (j >= 0 && j < size && !ink[j] && !group[j] && mayEnter(j, i, n)) { group[j] = 1; steps.set(j, n); queue.push(j); }
    }
    return queue;
  }
  mask[start] = 1;
  const core = spread([start], mask, j => d[j] > wide);
  const filled = spread(core, mask, (j, i, n) => n <= 2 * half && d[j] <= d[i]);
  const seen = mask.slice();
  for (const i of filled)
    for (const j of [i % width > 0 ? i - 1 : -1, (i + 1) % width > 0 ? i + 1 : -1, i - width, i + width]) {
      if (j < 0 || j >= size || ink[j] || seen[j]) continue;
      seen[j] = 1;
      const pocket = spread([j], seen, () => true);
      if (pocket.every(m => d[m] <= wide)) for (const m of pocket) mask[m] = 1;
    }
  return mask;
}
if (typeof module !== "undefined") module.exports = { gapFill };
</script>
<script>
const $ = id => document.getElementById(id);
const W = 320, H = 220, layers = { paint: $("paint").getContext("2d"), ink: $("ink").getContext("2d", { willReadFrequently: true }) };
const history = [];
let tool = "bucket", stroke = null;

function crop(image, box) {
  const out = new ImageData(box.w, box.h);
  for (let y = 0; y < box.h; y++) {
    const from = ((box.y + y) * W + box.x) * 4;
    out.data.set(image.data.subarray(from, from + box.w * 4), y * box.w * 4);
  }
  return out;
}
function remember(layer, before, box) {
  history.push({ layer, box, before: crop(before, box) });
  if (history.length > 50) history.shift();
  $("undo").disabled = false;
}
function undo() {
  const step = history.pop();
  if (step) layers[step.layer].putImageData(step.before, step.box.x, step.box.y);
  $("undo").disabled = history.length === 0;
}

function pour(x, y) {
  const inkPixels = layers.ink.getImageData(0, 0, W, H).data, ink = new Uint8Array(W * H);
  for (let i = 0; i < ink.length; i++) ink[i] = inkPixels[i * 4 + 3] > 100 ? 1 : 0;
  const mask = gapFill(ink, W, H, x, y, Number($("gap").value));
  const image = layers.paint.getImageData(0, 0, W, H), before = new ImageData(image.data.slice(), W, H);
  const [r, g, b] = [1, 3, 5].map(i => parseInt($("color").value.slice(i, i + 2), 16));
  let count = 0, x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    count++;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const px = (i % W) + dx, py = Math.floor(i / W) + dy;
      if (px < 0 || py < 0 || px >= W || py >= H) continue;
      image.data.set([r, g, b, 255], (py * W + px) * 4);
      x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
    }
  }
  if (count === 0) { $("say").textContent = "دي نقطة على الخط نفسه، اضغط في الفاضي."; return; }
  const box = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  remember("paint", before, box);
  layers.paint.putImageData(image, 0, 0, box.x, box.y, box.w, box.h);
  const share = Math.round((count / mask.length) * 100);
  $("say").textContent = "اتلوّن " + share + "% من الصفحة" + (share > 60 ? ": شكله سرّب، زوّد السد وجرّب تاني." : ".");
}

function point(e) {
  const box = $("ink").getBoundingClientRect();
  return { x: ((e.clientX - box.left) * W) / box.width, y: ((e.clientY - box.top) * H) / box.height };
}
$("stage").addEventListener("pointerdown", e => {
  const p = point(e);
  if (tool === "bucket") { pour(Math.min(W - 1, Math.max(0, Math.floor(p.x))), Math.min(H - 1, Math.max(0, Math.floor(p.y)))); return; }
  $("stage").setPointerCapture(e.pointerId);
  stroke = { last: p, before: layers.ink.getImageData(0, 0, W, H), x0: p.x, y0: p.y, x1: p.x, y1: p.y };
  drawTo(p);
});
function drawTo(p) {
  const ctx = layers.ink;
  ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = "#0f172a";
  ctx.beginPath(); ctx.moveTo(stroke.last.x, stroke.last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
  stroke.last = p;
  stroke.x0 = Math.min(stroke.x0, p.x); stroke.x1 = Math.max(stroke.x1, p.x);
  stroke.y0 = Math.min(stroke.y0, p.y); stroke.y1 = Math.max(stroke.y1, p.y);
}
$("stage").addEventListener("pointermove", e => { if (stroke) drawTo(point(e)); });
function endStroke() {
  if (!stroke) return;
  const x = Math.max(0, Math.floor(stroke.x0) - 3), y = Math.max(0, Math.floor(stroke.y0) - 3);
  const w = Math.min(W, Math.ceil(stroke.x1) + 3) - x, h = Math.min(H, Math.ceil(stroke.y1) + 3) - y;
  if (w > 0 && h > 0) remember("ink", stroke.before, { x, y, w, h });
  stroke = null;
}
$("stage").addEventListener("pointerup", endStroke);
$("stage").addEventListener("pointercancel", endStroke);

function choose(name) {
  tool = name;
  for (const id of ["pen", "bucket"]) $(id).setAttribute("aria-pressed", id === name);
}
$("pen").onclick = () => choose("pen");
$("bucket").onclick = () => choose("bucket");
$("undo").onclick = undo;
$("gap").oninput = () => { $("gapText").value = $("gap").value; };
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.code === "KeyZ" && !stroke) { e.preventDefault(); undo(); } });
$("save").onclick = () => {
  const page = Object.assign(document.createElement("canvas"), { width: W, height: H }), ctx = page.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
  ctx.drawImage($("paint"), 0, 0); ctx.drawImage($("ink"), 0, 0);
  page.toBlob(blob => {
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "colouring.png" });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
};

const ctx = layers.ink;
ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = "#0f172a";
ctx.beginPath();
ctx.moveTo(230, 120); ctx.lineTo(230, 90); ctx.lineTo(160, 35); ctx.lineTo(90, 90); ctx.lineTo(90, 190); ctx.lineTo(230, 190); ctx.lineTo(230, 129);
ctx.moveTo(145, 190); ctx.lineTo(145, 145); ctx.lineTo(175, 145); ctx.lineTo(175, 190);
ctx.stroke();
</script>
</body>
</html>
~~~

**شجرة الملفات:**

~~~text colouring/
fill.js        الخوارزمية لوحدها: أرقام داخلة وأرقام خارجة، من غير أي canvas
fill.test.js   اختبارها في Node
index.html     الأزرار وطبقتين canvas فوق بعض
style.css
app.js         الماوس، والطبقات، والتراجع، والحفظ
~~~

ترتيب البناء: [[fill.js]] واختبارها الأول، وبعدين صفحة فيها الرسمة بس، وبعدين الجردل، وبعدين القلم، وآخر حاجة التراجع. كده لو اللون طلع غلط تعرف إن الغلط في الصفحة مش في الخوارزمية.

~~~js fill.js
// ink: one number for each pixel, 1 = a line. Returns the pixels to paint (1 = paint)
function gapFill(ink, width, height, x, y, gap) {
  const size = width * height, FAR = 60000, d = new Uint16Array(size), start = y * width + x;
  const at = (r, c) => (r < 0 || c < 0 || r >= height || c >= width ? FAR : d[r * width + c]);
  for (let i = 0; i < size; i++) d[i] = ink[i] ? 0 : FAR;
  for (let r = 0; r < height; r++) for (let c = 0; c < width; c++)
    d[r * width + c] = Math.min(at(r, c), at(r, c - 1) + 3, at(r - 1, c) + 3, at(r - 1, c - 1) + 4, at(r - 1, c + 1) + 4);
  for (let r = height - 1; r >= 0; r--) for (let c = width - 1; c >= 0; c--)
    d[r * width + c] = Math.min(at(r, c), at(r, c + 1) + 3, at(r + 1, c) + 3, at(r + 1, c + 1) + 4, at(r + 1, c - 1) + 4);

  const mask = new Uint8Array(size);
  if (ink[start]) return mask;
  let half = Math.ceil(gap / 2);
  while (half > 0 && d[start] <= 3 * half) half--;
  const wide = 3 * half;

  function spread(from, group, mayEnter) {
    const queue = from.slice(), steps = new Map(from.map(i => [i, 0]));
    for (let k = 0; k < queue.length; k++) {
      const i = queue[k], c = i % width, n = steps.get(i) + 1;
      for (const j of [c > 0 ? i - 1 : -1, c < width - 1 ? i + 1 : -1, i - width, i + width])
        if (j >= 0 && j < size && !ink[j] && !group[j] && mayEnter(j, i, n)) { group[j] = 1; steps.set(j, n); queue.push(j); }
    }
    return queue;
  }
  mask[start] = 1;
  const core = spread([start], mask, j => d[j] > wide);
  const filled = spread(core, mask, (j, i, n) => n <= 2 * half && d[j] <= d[i]);
  const seen = mask.slice();
  for (const i of filled)
    for (const j of [i % width > 0 ? i - 1 : -1, (i + 1) % width > 0 ? i + 1 : -1, i - width, i + width]) {
      if (j < 0 || j >= size || ink[j] || seen[j]) continue;
      seen[j] = 1;
      const pocket = spread([j], seen, () => true);
      if (pocket.every(m => d[m] <= wide)) for (const m of pocket) mask[m] = 1;
    }
  return mask;
}
if (typeof module !== "undefined") module.exports = { gapFill };
~~~

~~~js fill.test.js
const test = require("node:test"), assert = require("node:assert/strict");
const { gapFill } = require("./fill.js");
const width = 60, height = 40, count = mask => mask.reduce((a, b) => a + b, 0);
function room(hole) {
  const ink = new Uint8Array(width * height);
  for (let x = 10; x < 40; x++) ink[8 * width + x] = ink[30 * width + x] = 1;
  for (let y = 8; y <= 30; y++) {
    ink[y * width + 10] = 1;
    if (y < 18 || y >= 18 + hole) ink[y * width + 39] = 1;
  }
  return ink;
}
const inside = 28 * 21;
test("a closed room is filled completely with every setting", () => {
  for (const gap of [0, 1, 2, 4, 6, 40]) assert.equal(count(gapFill(room(0), width, height, 20, 20, gap)), inside);
});
test("a hole of 4 floods the page at 0 and stops at 4", () => {
  assert.ok(count(gapFill(room(4), width, height, 20, 20, 0)) > 1500);
  const painted = count(gapFill(room(4), width, height, 20, 20, 4));
  assert.ok(painted >= inside && painted <= inside + 12, "painted " + painted);
});
test("a setting bigger than the room still stops the hole", () => {
  for (const gap of [20, 40, 60]) assert.ok(count(gapFill(room(4), width, height, 20, 20, gap)) <= inside + 12);
});
test("a click on a line paints nothing", () => assert.equal(count(gapFill(room(0), width, height, 10, 20, 4)), 0));
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة تلوين</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<h1>لوحة تلوين</h1>
<div class="bar">
  <button id="pen" aria-pressed="false">قلم</button>
  <button id="bucket" aria-pressed="true">جردل</button>
  <label>اللون <input id="color" type="color" value="#f59e0b"></label>
  <label>سد فتحات لحد <input id="gap" type="range" min="0" max="12" value="8"> <output id="gapText">8</output></label>
  <button id="undo" disabled>تراجع</button>
  <button id="save">احفظ PNG</button>
</div>
<div id="stage"><canvas id="paint" width="320" height="220"></canvas><canvas id="ink" width="320" height="220"></canvas></div>
<p id="say" role="status">اضغط جوه البيت: فيه فتحة في الحيطة اليمين.</p>
<script src="fill.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.6 system-ui, sans-serif; margin: 16px; color: #0f172a; background: #f8fafc }
h1 { font-size: 22px; margin: 0 0 8px }
.bar { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; margin-bottom: 12px }
button { font: inherit; padding: 6px 14px; border: 1px solid #94a3b8; border-radius: 8px; background: #fff }
button[aria-pressed="true"] { background: #0f766e; border-color: #0f766e; color: #fff }
#stage { position: relative; width: min(100%, 640px); aspect-ratio: 320 / 220; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; touch-action: none }
#stage canvas { position: absolute; inset: 0; width: 100%; height: 100% }
~~~

~~~js app.js
const $ = id => document.getElementById(id);
const W = 320, H = 220, layers = { paint: $("paint").getContext("2d"), ink: $("ink").getContext("2d", { willReadFrequently: true }) };
const history = [];
let tool = "bucket", stroke = null;

function crop(image, box) {
  const out = new ImageData(box.w, box.h);
  for (let y = 0; y < box.h; y++) {
    const from = ((box.y + y) * W + box.x) * 4;
    out.data.set(image.data.subarray(from, from + box.w * 4), y * box.w * 4);
  }
  return out;
}
function remember(layer, before, box) {
  history.push({ layer, box, before: crop(before, box) });
  if (history.length > 50) history.shift();
  $("undo").disabled = false;
}
function undo() {
  const step = history.pop();
  if (step) layers[step.layer].putImageData(step.before, step.box.x, step.box.y);
  $("undo").disabled = history.length === 0;
}

function pour(x, y) {
  const inkPixels = layers.ink.getImageData(0, 0, W, H).data, ink = new Uint8Array(W * H);
  for (let i = 0; i < ink.length; i++) ink[i] = inkPixels[i * 4 + 3] > 100 ? 1 : 0;
  const mask = gapFill(ink, W, H, x, y, Number($("gap").value));
  const image = layers.paint.getImageData(0, 0, W, H), before = new ImageData(image.data.slice(), W, H);
  const [r, g, b] = [1, 3, 5].map(i => parseInt($("color").value.slice(i, i + 2), 16));
  let count = 0, x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    count++;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const px = (i % W) + dx, py = Math.floor(i / W) + dy;
      if (px < 0 || py < 0 || px >= W || py >= H) continue;
      image.data.set([r, g, b, 255], (py * W + px) * 4);
      x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
    }
  }
  if (count === 0) { $("say").textContent = "دي نقطة على الخط نفسه، اضغط في الفاضي."; return; }
  const box = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  remember("paint", before, box);
  layers.paint.putImageData(image, 0, 0, box.x, box.y, box.w, box.h);
  const share = Math.round((count / mask.length) * 100);
  $("say").textContent = "اتلوّن " + share + "% من الصفحة" + (share > 60 ? ": شكله سرّب، زوّد السد وجرّب تاني." : ".");
}

function point(e) {
  const box = $("ink").getBoundingClientRect();
  return { x: ((e.clientX - box.left) * W) / box.width, y: ((e.clientY - box.top) * H) / box.height };
}
$("stage").addEventListener("pointerdown", e => {
  const p = point(e);
  if (tool === "bucket") { pour(Math.min(W - 1, Math.max(0, Math.floor(p.x))), Math.min(H - 1, Math.max(0, Math.floor(p.y)))); return; }
  $("stage").setPointerCapture(e.pointerId);
  stroke = { last: p, before: layers.ink.getImageData(0, 0, W, H), x0: p.x, y0: p.y, x1: p.x, y1: p.y };
  drawTo(p);
});
function drawTo(p) {
  const ctx = layers.ink;
  ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = "#0f172a";
  ctx.beginPath(); ctx.moveTo(stroke.last.x, stroke.last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
  stroke.last = p;
  stroke.x0 = Math.min(stroke.x0, p.x); stroke.x1 = Math.max(stroke.x1, p.x);
  stroke.y0 = Math.min(stroke.y0, p.y); stroke.y1 = Math.max(stroke.y1, p.y);
}
$("stage").addEventListener("pointermove", e => { if (stroke) drawTo(point(e)); });
function endStroke() {
  if (!stroke) return;
  const x = Math.max(0, Math.floor(stroke.x0) - 3), y = Math.max(0, Math.floor(stroke.y0) - 3);
  const w = Math.min(W, Math.ceil(stroke.x1) + 3) - x, h = Math.min(H, Math.ceil(stroke.y1) + 3) - y;
  if (w > 0 && h > 0) remember("ink", stroke.before, { x, y, w, h });
  stroke = null;
}
$("stage").addEventListener("pointerup", endStroke);
$("stage").addEventListener("pointercancel", endStroke);

function choose(name) {
  tool = name;
  for (const id of ["pen", "bucket"]) $(id).setAttribute("aria-pressed", id === name);
}
$("pen").onclick = () => choose("pen");
$("bucket").onclick = () => choose("bucket");
$("undo").onclick = undo;
$("gap").oninput = () => { $("gapText").value = $("gap").value; };
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.code === "KeyZ" && !stroke) { e.preventDefault(); undo(); } });
$("save").onclick = () => {
  const page = Object.assign(document.createElement("canvas"), { width: W, height: H }), ctx = page.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
  ctx.drawImage($("paint"), 0, 0); ctx.drawImage($("ink"), 0, 0);
  page.toBlob(blob => {
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "colouring.png" });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
};

const ctx = layers.ink;
ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = "#0f172a";
ctx.beginPath();
ctx.moveTo(230, 120); ctx.lineTo(230, 90); ctx.lineTo(160, 35); ctx.lineTo(90, 90); ctx.lineTo(90, 190); ctx.lineTo(230, 190); ctx.lineTo(230, 129);
ctx.moveTo(145, 190); ctx.lineTo(145, 145); ctx.lineTo(175, 145); ctx.lineTo(175, 190);
ctx.stroke();
~~~

~~~text الناتج: node --test fill.test.js (شيلنا الأوقات)
✔ a closed room is filled completely with every setting
✔ a hole of 4 floods the page at 0 and stops at 4
✔ a setting bigger than the room still stops the hole
✔ a click on a line paints nothing
ℹ tests 4
ℹ pass 4
ℹ fail 0
~~~

**القرارات المهمة:**

- **طبقتين، مش صورة واحدة.** الحبر في [[#ink]] فوق، واللون في [[#paint]] تحته. لو اللون والخط في نفس الـ canvas، كل جردل بياكل من حواف الخط، والتلوين فوق تلوين بيبقى أصعب.
- **[[> 100]] على الشفافية.** حواف الخط في canvas مش أبيض وأسود: فيها بكسلات نص شفافة (تنعيم الحواف). بنعتبر البكسل خط لو شفافيته أكبر من ١٠٠ من ٢٥٥.
- **اللون بيتمد بكسل واحد تحت الحبر** (الـ loop بتاع [[dx]] و [[dy]] في [[pour]]). من غيره بيفضل خط فاتح بين اللون والحبر، بسبب البكسلات النص شفافة دي. والحبر فوق، فالزيادة مش بتبان.
- **[[while (half > 0 && d[start] <= 3 * half) half--;]]** دي تحسين على كود الدرس: لو المكان أضيق من الإعداد، بنقلل السد درجة درجة بدل ما نلغيه مرة واحدة. جرّبنا الاتنين على أوضة الاختبار بفتحة ٤ وإعداد ٢٠: كود الدرس لوّن 2302 خانة (غرّق الصفحة)، ودي لوّنت 592. واختبار «a setting bigger than the room» موجود عشان محدش يرجّع السطر القديم.
- **التراجع بيخزّن الحتة اللي اتغيّرت بس** ([[crop]])، مع اسم الطبقة. صورة كاملة ٣٢٠ × ٢٢٠ حجمها ٢٨٠ كيلو، و ٥٠ خطوة منها ١٤ ميجا. والحتة الصغيرة أقل بكتير.
- [[pointercancel]] زي [[pointerup]]: لو النظام خطف اللمسة، الخط اللي اترسم بيتسجّل في التراجع بدل ما يفضل من غير خطوة.

**اتجرّب في Chrome:** ضغطة جوه البيت والسد 8 لوّنت ٢٢٪ من الصفحة في حوالي ٦٠ مللي ثانية، والتراجع رجّع عدد البكسلات الملوّنة لصفر. ونفس الضغطة والسد 0 لوّنت ٩٥٪ وظهر التنبيه. وضغطة في باب البيت لوّنت الباب بس، وخط بالقلم وبعده تراجع رجّع الحبر زي ما كان بالظبط.` },
        { lvl: 'فكرة', t: R`إيه اللي اتغيّر في شكل الصفحة؟ (visual diff)`, what: R`أداة بتقارن لقطتين شاشة (قبل التعديل وبعده)، وتطلّع **أماكن** التغيير كمستطيلات، وصورة عليها براويز حمرا، وكود خروج ينفع يوقّف الـ CI. الفكرة مفتوحة: قرر انت إيه يتحسب تغيير، وإمتى حتتين يبقوا تغيير واحد. من دروس «flood fill» و «ارسم اللي اتغيّر بس».`, done: R`شارة ظهرت بتطلع منطقة، وزرار اتزحلق بيطلع منطقتين (الحتة اللي سابها والحتة اللي راحلها)، ولقطة فيها فرق ألوان مش باين بترجّع صفر مناطق وكود 0، ومقاسين مختلفين بيترفضوا برسالة.`, ext: R`خليها تقرا PNG بمكتبة زي [[pngjs]]، وزوّد قايمة «مناطق متتقارنش» (زي التاريخ والإعلانات)، وشغّلها في GitHub Actions على لقطات من Playwright.`, sol: R`**هتشوف إيه:** نسخة نموذجية واحدة من الفكرة. اللقطتين متولّدين بكود: زرار اتزحلق ٦ بكسل، وشارة برتقالي ظهرت فوق، وشوية بكسلات فرقها غير ملحوظ. الأداة بتقول تلات مناطق، وبترسمهم في [[diff.bmp]] ببراويز حمرا والباقي باهت.

~~~js shots.mjs
import { writeBmp } from "./bmp.mjs";
const width = 320, height = 200;
function shot(file, { buttonX = 230, badge = false, noise = 0 }) {
  const pixels = new Uint8Array(width * height * 3).fill(250);
  const box = (x, y, w, h, color) => { for (let r = y; r < y + h; r++) for (let c = x; c < x + w; c++) pixels.set(color, (r * width + c) * 3); };
  box(0, 0, width, 28, [15, 118, 110]);
  for (let i = 0; i < 4; i++) box(20, 50 + i * 28, 180, 12, [148, 163, 184]);
  box(buttonX, 160, 60, 22, [225, 29, 72]);
  if (badge) { box(296, 8, 10, 10, [245, 158, 11]); box(296, 20, 10, 2, [245, 158, 11]); }
  for (let i = 0; i < noise; i++) pixels[(i * 7919) % pixels.length] ^= 3;
  writeBmp(file, { width, height, pixels });
}
shot("before.bmp", {});
shot("after.bmp", { buttonX: 236, badge: true, noise: 400 });
shot("same.bmp", { noise: 400 });
~~~

~~~js shot-diff.mjs
import { readBmp, writeBmp } from "./bmp.mjs";
const [oldFile, newFile, outFile] = process.argv.slice(2), TOLERANCE = 8, REACH = 6;
function stop(message) { console.error(message); process.exit(2); }
if (!outFile) stop("usage: node shot-diff.mjs before.bmp after.bmp diff.bmp");
let a, b;
try { a = readBmp(oldFile); b = readBmp(newFile); } catch (error) { stop(error.message); }
if (a.width !== b.width || a.height !== b.height) stop("different sizes: " + a.width + "x" + a.height + " and " + b.width + "x" + b.height);

const { width, height } = a, changed = new Uint8Array(width * height), seen = new Uint8Array(width * height);
let quiet = 0;
for (let i = 0; i < changed.length; i++) {
  const far = Math.max(...[0, 1, 2].map(k => Math.abs(a.pixels[i * 3 + k] - b.pixels[i * 3 + k])));
  if (far > TOLERANCE) changed[i] = 1;
  else if (far > 0) quiet++;
}
const regions = [];
for (let i = 0; i < changed.length; i++) {
  if (!changed[i] || seen[i]) continue;
  const box = { x0: width, y0: height, x1: 0, y1: 0, pixels: 0 }, stack = [i];
  seen[i] = 1;
  while (stack.length > 0) {
    const at = stack.pop(), x = at % width, y = (at - x) / width;
    box.pixels++;
    box.x0 = Math.min(box.x0, x); box.x1 = Math.max(box.x1, x + 1);
    box.y0 = Math.min(box.y0, y); box.y1 = Math.max(box.y1, y + 1);
    for (let r = Math.max(0, y - REACH); r <= Math.min(height - 1, y + REACH); r++)
      for (let c = Math.max(0, x - REACH); c <= Math.min(width - 1, x + REACH); c++) {
        const next = r * width + c;
        if (changed[next] && !seen[next]) { seen[next] = 1; stack.push(next); }
      }
  }
  regions.push(box);
}
const out = b.pixels.map(v => 255 - (255 - v) * 0.35);
for (const { x0, y0, x1, y1 } of regions)
  for (let y = y0 - 2; y < y1 + 2; y++)
    for (let x = x0 - 2; x < x1 + 2; x++) {
      const edge = y < y0 || y >= y1 || x < x0 || x >= x1;
      if (y < 0 || x < 0 || y >= height || x >= width) continue;
      const at = (y * width + x) * 3;
      out.set(edge ? [220, 0, 0] : b.pixels.subarray(at, at + 3), at);
    }
writeBmp(outFile, { width, height, pixels: out });
for (const r of regions) console.log("changed: x " + r.x0 + "-" + r.x1 + ", y " + r.y0 + "-" + r.y1 + " (" + r.pixels + " pixels)");
console.log(regions.length + " regions, " + quiet + " pixels differ too little to count");
process.exit(regions.length > 0 ? 1 : 0);
~~~

و [[bmp.mjs]] نفس الملف من مشروع «مصغّر صور من غير مكتبات» فوق، انسخه جنبهم.

~~~text الناتج
$ node shots.mjs
$ node shot-diff.mjs before.bmp after.bmp diff.bmp; echo "exit $?"
changed: x 296-306, y 8-22 (120 pixels)
changed: x 230-236, y 160-182 (132 pixels)
changed: x 290-296, y 160-182 (132 pixels)
3 regions, 397 pixels differ too little to count
exit 1
$ echo "---"
---
$ node shot-diff.mjs before.bmp same.bmp diff2.bmp; echo "exit $?"
0 regions, 400 pixels differ too little to count
exit 0
~~~

**ليه التصميم ده؟**

- **[[TOLERANCE = 8]]:** نفس الصفحة بتترسم بفرق درجة أو اتنين في اللون من جهاز لجهاز. لو أي فرق يتحسب، الأداة هتصرخ كل مرة والناس هتبطّل تبص عليها. بس بنطبع عدد الفروق الصغيرة، فلو كبر فجأة تعرف.
- **[[REACH = 6]]:** جيران التغيير لحد ٦ بكسلات بيبقوا نفس المنطقة. الشارة من حتتين بينهم بكسلين، فطلعت منطقة واحدة. والزرار المتزحلق غيّر شريطين (الحتة اللي سابها والحتة اللي راحلها)، والمسافة بينهم ٥٤ بكسل، فطلعوا منطقتين.
- **المستطيل بيتلوّن بـ [[seen]] ساعة الإضافة للـ stack**، مش ساعة الخروج منه زي الدرس. هنا كل بكسل بيبص على ١٦٩ جار، ولو كل واحد دخل الـ stack كذا مرة الذاكرة هتكبر من غير داعي.
- **كود الخروج:** 0 مفيش تغيير، و 1 فيه تغيير، و 2 الأداة نفسها معرفتش تشتغل. الـ CI بيقف في الحالتين الأخيرتين، بس انت بتعرف الفرق.

**الناتج بيقول إيه؟** الـ ٣٩٧ بكسل المتغيّرين درجة أو اتنين اتعدّوا ومتحسبوش تغيير، ولقطة [[same.bmp]] عدّت بكود 0 رغم إنها **مش** نفس البايتات. لو كنت قارنت الملفين بايت بايت كانت هتقع.

**اللي ممكن تعمله غير كده:** تحط لكل منطقة نسبة من الصفحة، أو تقسم الصفحة مربعات وتقارن المربعات (أسرع، ومكان أقل دقة).` },
      ],
      items: [
        {
          cmd: "flood fill",
          title: "جردل التلوين: لوّن المساحة اللي حوالين النقطة اللي ضغطت عليها",
          learn: R`تكتب [[flood fill]] بـ stack من غير recursion، وتختار ٤ جيران ولا ٨ وانت عارف الفرق، وتحوّل نفس الفكرة لأداة «حدد الشكل ده بضغطة»، وتختار طريقة تسجيل الزيارة بالقياس.`,
          out: R`رسمة حروف بتتلوّن من جوه بس، وأداة تحديد بترجّع المستطيل اللي حوالين الشكل حتى لو الضغطة جنبه بخانة.`,
          ref: [
            { t: "MDN: Uint8Array", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" },
            { t: "MDN: too much recursion", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion" },
          ],
          pre: [
            { to: "dsa/number of islands", why: R`نفس المشي على شبكة، بس هناك بنعدّ الجزر وهنا بنلوّن واحدة` },
            { to: "dsa/stack (matching brackets)", why: R`الـ stack هو اللي بيفتكر الخانات اللي لسه عليها الدور` },
          ],
          desc: R`في أي برنامج رسم فيه جردل: تضغط جوه شكل، فالمساحة كلها تتلوّن لحد الخط وتقف. الخوارزمية اسمها **flood fill**: ابدأ من الخانة المضغوطة، ولوّنها، وجرّب جيرانها، واللي لونه زي اللون القديم يتلوّن وجيرانه يتجرّبوا، وهكذا.

نفس الفكرة وراها حاجات كتير برّه الرسم: العصا السحرية في برامج الصور، وفتح الخانات الفاضية في Minesweeper، و «كل الخلايا المتصلة بدي» في أي شبكة.

الدرس بيبني عليه درس «الجردل والفتحات»: إيه اللي يحصل لو الخط فيه فتحة صغيرة.`,
          example: R`function floodFill(grid, row, col, color) {
  const rows = grid.length, cols = grid[0].length;
  const from = grid[row][col];
  if (from === color) return 0;
  const stack = [[row, col]];
  let painted = 0;
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (r < 0 || c < 0 || r >= rows || c >= cols) continue;
    if (grid[r][c] !== from) continue;
    grid[r][c] = color;
    painted++;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return painted;
}
const picture = [
  "..........",
  ".######...",
  ".#....#...",
  ".#....###.",
  ".#......#.",
  ".########.",
].map(line => [...line]);
console.log(floodFill(picture, 2, 3, "o"));
console.log(picture.map(line => line.join("")).join("\n"));`,
          lines: [
            R`الدالة بتاخد الشبكة (array جواها صفوف، وكل صف array خانات)، ومكان الضغطة، واللون الجديد.`,
            R`عدد الصفوف وعدد الأعمدة، عشان نعرف حدود الشبكة.`,
            R`اللون القديم اللي تحت الضغطة. ده اللون الوحيد المسموح نمشي عليه.`,
            R`اللون الجديد هو نفسه القديم: مفيش حاجة تتعمل. السطر ده بيمنع loop مبتخلصش (القسم ٤).`,
            R`الـ stack: الخانات اللي لسه عليها الدور. بيبدأ بخانة الضغطة.`,
            R`عدّاد الخانات اللي اتلوّنت، عشان نرجّعه في الآخر.`,
            R`طول ما فيه خانات مستنية، كمّل.`,
            R`خد آخر خانة اتحطت، وفكّها لصف وعمود.`,
            R`برّه حدود الشبكة: سيبها وروح للي بعدها.`,
            R`لونها مش اللون القديم (خط، أو اتلوّنت خلاص): سيبها.`,
            R`لوّنها. التلوين هو نفسه علامة «اتزارت».`,
            R`زوّد العدّاد واحد، لأن الخانة دي اتلوّنت فعلًا.`,
            R`حط الجيران الأربعة: تحت وفوق ويمين وشمال. الفحص بيحصل لما ييجي دورهم.`,
            R`نهاية الـ while: الـ stack فضي، يعني مفيش خانة متصلة فاضلة.`,
            R`رجّع عدد الخانات اللي اتلوّنت.`,
            R`نهاية الدالة.`,
            R`الرسمة: [[#]] خط، و [[.]] فاضي.`,
            R`صف فاضي فوق الشكل.`,
            R`الحافة اللي فوق من الشكل، كلها خطوط.`,
            R`جوه الشكل ٤ خانات فاضية. الضغطة هنا.`,
            R`الشكل بيوسع ناحية اليمين.`,
            R`٦ خانات فاضية في الصف ده.`,
            R`الحافة اللي تحت، والشكل كده اتقفل من كل ناحية.`,
            R`كل سطر نص بيتحوّل لـ array حروف بـ [[[...line]]]، لأن النص في JavaScript مينفعش نغيّر حرف جواه.`,
            R`اضغط على الصف 2 والعمود 3، ولوّن بحرف [[o]]. بيطبع عدد الخانات.`,
            R`ارجع لزق كل صف نص، والصفوف تحت بعض، عشان نشوف الرسمة.`,
          ],
          try: R`شغّل المثال، وبعدين حوّل نفس المشي لأداة تحديد: [[selectShape(grid, row, col, near)]] بترجّع المستطيل اللي حوالين الشكل المضغوط ([[top]] و [[left]] و [[bottom]] و [[right]]) وعدد خاناته. لازم خط مايل بعرض خانة واحدة يتحدد كله، والضغطة جنب الخط بخانة تمسكه برضه.`,
          sol: R`المثال بيطبع:

~~~text الناتج
14
..........
.######...
.#oooo#...
.#oooo###.
.#oooooo#.
.########.
~~~

وأداة التحديد (الكود تحت) فيها تلات فروق عن الجردل: ٨ جيران بدل ٤ عشان الخط المايل، و [[seen]] بدل التلوين لأننا مش عايزين نغيّر الرسمة، وبحث صغير في الأول عن أقرب خانة مرسومة حوالين الضغطة ([[near]]).

~~~text الناتج
{ top: 0, left: 0, bottom: 3, right: 3, cells: 4 }
{ top: 0, left: 0, bottom: 3, right: 3, cells: 4 }
{ top: 1, left: 5, bottom: 2, right: 6, cells: 4 }
{ top: 1, left: 5, bottom: 2, right: 6, cells: 4 }
~~~

الضغطة على [[(1, 0)]] خانة فاضية، بس الخط جنبها فاتمسك. والضغطة على [[(3, 7)]] مسكت المربع من عند ركنه.`,
          solCode: R`function selectShape(grid, row, col, near = 1) {
  const rows = grid.length, cols = grid[0].length;
  let start = null, best = Infinity;
  for (let r = row - near; r <= row + near; r++)
    for (let c = col - near; c <= col + near; c++) {
      const far = Math.hypot(r - row, c - col);
      if (grid[r]?.[c] === "#" && far < best) { best = far; start = [r, c]; }
    }
  if (!start) return null;
  const seen = new Uint8Array(rows * cols), stack = [start];
  const box = { top: rows, left: cols, bottom: -1, right: -1, cells: 0 };
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== "#" || seen[r * cols + c]) continue;
    seen[r * cols + c] = 1;
    box.cells++;
    box.top = Math.min(box.top, r); box.bottom = Math.max(box.bottom, r);
    box.left = Math.min(box.left, c); box.right = Math.max(box.right, c);
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) stack.push([r + dr, c + dc]);
  }
  return box;
}
const drawing = [
  "#.......",
  ".#...##.",
  "..#..##.",
  "...#....",
];
console.log(selectShape(drawing, 0, 0));
console.log(selectShape(drawing, 1, 0));
console.log(selectShape(drawing, 1, 4));
console.log(selectShape(drawing, 3, 7));`,
          flag: "script",
          deep: {
            why: R`الـ flood fill أبسط صورة لسؤال بيتكرر في شغل كتير: «إيه كل اللي متصل بده؟». واللي بيفهمها كويس بيعرف يكتبها على صورة، وعلى خريطة، وعلى خلايا جدول، وبياخد باله من التلات حاجات اللي بتوقّعها: الـ recursion العميق، والـ loop اللي مبتخلصش، والتسريب من الأركان.`,
            how: R`كل خانة بتتلوّن مرة واحدة، ولما بتتلوّن بتحط ٤ جيران في الـ stack. فالشغل كله حوالي ٤ أضعاف عدد الخانات: [[O(rows × cols)]] وقت وذاكرة في أسوأ حالة.

الـ stack بيمشي في اتجاه واحد لحد ما يتزنق وبعدين يرجع (DFS)، والـ queue كان هيوسّع في كل الاتجاهات سوا (BFS). في التلوين النتيجة النهائية واحدة، فالـ stack أبسط. لو عايز المسافة من الضغطة، تحتاج queue (درس «shortest path in grid»).`,
            when: R`تلوين مساحة، وتحديد شكل متصل، وعدّ أو مسح بقعة صغيرة من صورة، وكشف المناطق المقفولة في لعبة. ولو عندك صورة كبيرة على [[canvas]]، نفس الكود بس على [[Uint8ClampedArray]] اللي بيرجع من [[getImageData]]، وكل بكسل ٤ أرقام.

لو «نفس اللون» مش كفاية (صورة فوتوغرافية ألوانها بتقرّب من بعض)، بدّل [[grid[r][c] !== from]] بفرق مسموح: [[Math.abs(a - b) > tolerance]]، وقارن دايمًا بلون الضغطة مش بلون الجار، وإلا التلوين بيمشي مع التدرج لآخر الصورة.`,
            mistakes: R`تكتبها recursion فتقع على أول صورة حقيقية. وتنسى حالة «اللون الجديد هو القديم» فالبرنامج يعلّق. وتستخدم ٨ جيران في الجردل فاللون يعدّي من بين خانتين مايلين. وتستخدم ٤ جيران في التحديد فالخط المايل يتحدد منه خانة واحدة. وتسجّل الزيارة في [[Set]] من نصوص [["r,c"]] على مليون خانة.`,
          },
          teach: R`## المشكلة

الرسمة شبكة حروف: [[#]] خط، و [[.]] فاضي. ضغطت جوه الشكل، وعايز اللي جوه بس يتلوّن. مينفعش نقول «لوّن كل النقط»، لأن فيه نقط برّه الشكل بنفس اللون. اللي بيفرّق بينهم هو **الاتصال**: النقط اللي تقدر توصلها من مكان الضغطة من غير ما تعدّي على خط.

---

## ١. الكود، على رسمة صغيرة

خد رسمة من صفين: [["..#"]] و [["###"]]، واضغط على أول خانة. ضفنا سطر طباعة بعد كل [[pop]]:

~~~text كل خانة بتطلع من الـ stack (Node 24 على ويندوز)
pop (0,0) painted         stack 4
pop (0,-1) outside         stack 3
pop (0,1) painted         stack 6
pop (0,0) already painted stack 5
pop (0,2) wall            stack 4
pop (-1,1) outside         stack 3
pop (1,1) wall            stack 2
pop (-1,0) outside         stack 1
pop (1,0) wall            stack 0
~~~

- [[(0,0)]] اتلوّنت، وحطت جيرانها الأربعة. عشان كده الـ stack فيه ٤.
- [[(0,-1)]] برّه الشبكة: السطر [[if (r < 0 || c < 0 || ...) continue;]] رماها. الجار بيتحط من غير فحص، والفحص بيحصل مرة واحدة لما ييجي دوره، فالكود أقصر.
- [[(0,1)]] اتلوّنت وحطت جيرانها، ومنهم [[(0,0)]] تاني. لما طلعت لقيناها متلوّنة، والسطر [[if (grid[r][c] !== from) continue;]] سابها.
- الباقي خطوط أو برّه، لحد ما الـ stack فضي.

السطر ده بيعمل شغلانتين: بيقف عند الخط، وبيمنع الرجوع لخانة اتلوّنت. لأن اللون الجديد غير القديم، فالتلوين نفسه علامة «اتزارت».

وناتج المثال الكامل:

~~~text الناتج
14
..........
.######...
.#oooo#...
.#oooo###.
.#oooooo#.
.########.
~~~

١٤ خانة: ٤ في الصف الأول من جوه، و ٤ في التاني، و ٦ في التالت.

---

## ٢. ليه مش recursion؟

النسخة اللي أغلب الناس بتكتبها الأول:

~~~js
function fillRecursive(grid, r, c, from, color) {
  if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length) return;
  if (grid[r][c] !== from) return;
  grid[r][c] = color;
  fillRecursive(grid, r + 1, c, from, color);
  fillRecursive(grid, r - 1, c, from, color);
  fillRecursive(grid, r, c + 1, from, color);
  fillRecursive(grid, r, c - 1, from, color);
}
for (const size of [50, 100, 300]) {
  const grid = Array.from({ length: size }, () => Array(size).fill("."));
  try {
    fillRecursive(grid, 0, 0, ".", "o");
    console.log(size + "x" + size, "ok");
  } catch (error) {
    console.log(size + "x" + size, error.name + ": " + error.message);
  }
}
~~~

كل نداء بيستنى اللي جواه يخلص، وبيحجز مكان في الـ call stack. وعلى شبكة فاضية المشي بيبقى سلسلة طويلة جدًا من نداء جوه نداء:

~~~text الناتج (Node 24 على ويندوز)
50x50 ok
100x100 RangeError: Maximum call stack size exceeded
300x300 RangeError: Maximum call stack size exceeded
~~~

شبكة ١٠٠ × ١٠٠ وقعت، وأي صورة حقيقية أكبر من كده بكتير. الـ stack بتاعنا array عادية في الـ heap، فبيكبر براحته. القاعدة: أي مشي عمقه ممكن يبقى بعدد الخانات، اكتبه بـ stack أو queue بإيدك.

---

## ٣. ٤ جيران ولا ٨؟

الجيران الأربعة: فوق وتحت ويمين وشمال. والتمانية: نفسهم والأركان. نجرب الاتنين على خط مايل:

~~~js
const four = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const eight = [...four, [1, 1], [1, -1], [-1, 1], [-1, -1]];
function fill(lines, row, col, color, neighbours) {
  const grid = lines.map(line => [...line]);
  const from = grid[row][col], stack = [[row, col]];
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== from) continue;
    grid[r][c] = color;
    for (const [dr, dc] of neighbours) stack.push([r + dr, c + dc]);
  }
  return grid.map(line => line.join("")).join("\n");
}
const diagonal = ["....#", "...#.", "..#..", ".#...", "#...."];
console.log("background, 4 neighbours:\n" + fill(diagonal, 0, 0, "o", four));
console.log("background, 8 neighbours:\n" + fill(diagonal, 0, 0, "o", eight));
console.log("the line itself, 4 neighbours:\n" + fill(diagonal, 4, 0, "@", four));
console.log("the line itself, 8 neighbours:\n" + fill(diagonal, 4, 0, "@", eight));
~~~

~~~text الناتج
background, 4 neighbours:
oooo#
ooo#.
oo#..
o#...
#....
background, 8 neighbours:
oooo#
ooo#o
oo#oo
o#ooo
#oooo
the line itself, 4 neighbours:
....#
...#.
..#..
.#...
@....
the line itself, 8 neighbours:
....@
...@.
..@..
.@...
@....
~~~

| عايز إيه | استخدم | ليه |
|---|---|---|
| تلوّن مساحة وتقف عند الخط | ٤ | مع ٨ اللون عدّى من بين خانتين مايلين ولوّن الناحيتين |
| تمسك الخط نفسه | ٨ | مع ٤ اتحددت خانة واحدة، لأن خانات الخط المايل بتلمس بعض من الأركان بس |

يعني الاتنين صح، كل واحد في شغلانته. الجردل ٤، والتحديد ٨.

> [[grid[r]?.[c]]] في الكود ده: لو الصف مش موجود، [[?.]] بترجّع [[undefined]] بدل ما تقع. و [[undefined]] عمرها ما تساوي اللون، فالسطر بيغطي «برّه الحدود» كمان.

---

## ٤. البرنامج علّق من غير error

العَرَض: مستخدم ضغط بالأحمر على مساحة حمرا أصلًا، والصفحة وقفت. مفيش رسالة ولا حاجة في الـ console.

التضييق: نفس الضغطة بلون تاني بتخلص على طول. الفرق الوحيد هو إن اللون الجديد = القديم. نجرّبها على ٤ خانات من غير سطر الحماية، ونعدّ كام خانة طلعت من الـ stack، ونوقفها بعد ١٠٠ ألف:

~~~js
function reads(color, limit) {
  const grid = [[".", "."], [".", "."]], from = ".", stack = [[0, 0]];
  let count = 0;
  while (stack.length > 0 && count < limit) {
    const [r, c] = stack.pop();
    count++;
    if (grid[r]?.[c] !== from) continue;
    grid[r][c] = color;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return count + " reads, " + (stack.length === 0 ? "done" : "still running with " + stack.length + " waiting");
}
console.log("another colour:", reads("o", 100000));
console.log("same colour:   ", reads(".", 100000));
~~~

~~~text الناتج
another colour: 17 reads, done
same colour:    100000 reads, still running with 166669 waiting
~~~

بلون جديد: خانة الضغطة + ٤ جيران لكل خانة من الأربعة = ١٧ قراية وخلصت. وبنفس اللون الـ stack بيكبر بدل ما يفضى.

السبب: بعد التلوين الخانة لسه [[=== from]]، فعلامة «اتزارت» اختفت، وكل خانة بترجّع جيرانها للأبد. الإصلاح سطر واحد قبل أي شغل: [[if (from === color) return 0;]].

---

## ٥. تسجّل الزيارة فين؟

في الجردل التلوين نفسه علامة. بس في التحديد مينفعش نغيّر الرسمة، فمحتاجين مكان نسجّل فيه. تلات اختيارات على شبكة ١٠٠٠ × ١٠٠٠ كلها فاضية (وسيط ٥ تشغيلات):

~~~js
const W = 1000, H = 1000;
function countWith(seenHas, seenAdd) {
  const stack = [0];
  let count = 0;
  while (stack.length > 0) {
    const i = stack.pop();
    if (seenHas(i)) continue;
    seenAdd(i);
    count++;
    const x = i % W, y = (i - x) / W;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - W);
    if (y < H - 1) stack.push(i + W);
  }
  return count;
}
function time(name, run) {
  const runs = [];
  let count;
  for (let k = 0; k < 5; k++) {
    const start = performance.now();
    count = run();
    runs.push(performance.now() - start);
  }
  runs.sort((a, b) => a - b);
  console.log(name.padEnd(24), count, "cells", runs[2].toFixed(0) + " ms");
}
time("Set of \"x,y\" strings", () => { const s = new Set(); return countWith(i => s.has(i % W + "," + Math.floor(i / W)), i => s.add(i % W + "," + Math.floor(i / W))); });
time("Set of numbers", () => { const s = new Set(); return countWith(i => s.has(i), i => s.add(i)); });
time("Uint8Array", () => { const s = new Uint8Array(W * H); return countWith(i => s[i] === 1, i => { s[i] = 1; }); });
~~~

~~~text الناتج (Node 24 على ويندوز، الأرقام بتختلف من جهاز لجهاز)
Set of "x,y" strings     1000000 cells 2085 ms
Set of numbers           1000000 cells 1167 ms
Uint8Array               1000000 cells 142 ms
~~~

[[Uint8Array]] صف طويل من أرقام صغيرة، كل واحد byte. الخانة [[(r, c)]] رقمها [[r * cols + c]]، فالسؤال «اتزارت؟» قراية من مكان معروف. أما [[Set]] من نصوص، فكل سؤال بيعمل نص جديد ويحسب له hash. على شبكة ٢٠ × ٢٠ مش هتحس بفرق، وعلى صورة هتحس.

---

## الخلاصة

| الموضوع | القاعدة |
|---|---|
| المشي | [[stack]] في array، مش recursion |
| الوقوف | اللون مش زي لون الضغطة = خط أو اتزارت |
| نفس اللون | ارجع في أول سطر |
| الجردل | ٤ جيران |
| التحديد | ٨ جيران، و [[seen]] منفصل، وسماحية حوالين الضغطة |
| شبكة كبيرة | [[Uint8Array]] ورقم خانة [[r * cols + c]] |`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من غير تشغيل، الشبكة [[["#.#", ".#.", "#.#"]]] والضغطة على [[(0, 1)]]. كام خانة هتتلوّن بـ ٤ جيران؟ وبـ ٨؟`, done: R`كتبت الرقمين قبل ما تشغّل، وطلعوا صح، وعرفت الخانة [[(1, 1)]] عاملة إيه.`, sol: R`~~~js
const four = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const eight = [...four, [1, 1], [1, -1], [-1, 1], [-1, -1]];
function count(lines, row, col, neighbours) {
  const grid = lines.map(line => [...line]), stack = [[row, col]];
  let painted = 0;
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== ".") continue;
    grid[r][c] = "o";
    painted++;
    for (const [dr, dc] of neighbours) stack.push([r + dr, c + dc]);
  }
  return painted;
}
const board = ["#.#", ".#.", "#.#"];
console.log("4 neighbours:", count(board, 0, 1, four));
console.log("8 neighbours:", count(board, 0, 1, eight));
~~~

~~~text الناتج
4 neighbours: 1
8 neighbours: 4
~~~

بـ ٤: جيران [[(0, 1)]] هم [[(0, 0)]] و [[(0, 2)]] و [[(1, 1)]]، وكلهم [[#]]، فبتتلوّن لوحدها. بـ ٨: الركن [[(1, 0)]] و [[(1, 2)]] فاضيين، ومنهم لـ [[(2, 1)]]. الغلطة المتوقعة إنك تقول إن [[(1, 1)]] بتتلوّن مع ٨: لأ، هي خط، والـ ٨ جيران بيغيّروا مين بيوصل لمين، مش مين مسموح.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الدالة دي بتعلّق لما اللون الجديد هو نفسه القديم. صلّحها بسطر، واثبت إن الحالتين (لون جديد، ونفس اللون) بيخلصوا.
~~~js
function floodFill(grid, row, col, color) {
  const from = grid[row][col];
  const stack = [[row, col]];
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== from) continue;
    grid[r][c] = color;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
}
~~~`, done: R`النسخة المتصلّحة بترجع على طول في حالة نفس اللون من غير ما تغيّر الشبكة، ولسه بتلوّن في الحالة العادية.`, sol: R`~~~js
function floodFill(grid, row, col, color) {
  const from = grid[row][col];
  if (from === color) return;
  const stack = [[row, col]];
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== from) continue;
    grid[r][c] = color;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
}
const grid = [["o", "o"], ["o", "#"]];
floodFill(grid, 0, 0, "o");
console.log("same colour:", JSON.stringify(grid));
floodFill(grid, 0, 0, "x");
console.log("new colour: ", JSON.stringify(grid));
~~~

~~~text الناتج
same colour: [["o","o"],["o","#"]]
new colour:  [["x","x"],["x","#"]]
~~~

[[from === color]] لازم تتفحص قبل الـ loop. والبديل التاني إنك تعمل [[seen]] منفصل، وده بيحل المشكلة برضه بس بياخد ذاكرة من غير داعي هنا. غلطة شائعة: تحط الفحص جوه الـ loop بعد التلوين، وساعتها متأخر.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية الشكل:** صورة ممسوحة ضوئيًا فيها نقط تراب. اكتب [[removeSpecks(lines, smallest)]]: كل بقعة [[#]] متصلة (٨ جيران) فيها أقل من [[smallest]] خانة تتمسح، والباقي يفضل.`, done: R`البقع الصغيرة اختفت، والخط المايل الطويل فضل كله، والدالة بترجّع عدد البقع اللي اتمسحت.`, sol: R`~~~js
function removeSpecks(lines, smallest) {
  const grid = lines.map(line => [...line]), cols = grid[0].length;
  const seen = new Uint8Array(grid.length * cols);
  let removed = 0;
  for (let row = 0; row < grid.length; row++)
    for (let col = 0; col < cols; col++) {
      const stack = [[row, col]], cells = [];
      while (stack.length > 0) {
        const [r, c] = stack.pop();
        if (grid[r]?.[c] !== "#" || seen[r * cols + c]) continue;
        seen[r * cols + c] = 1;
        cells.push([r, c]);
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) stack.push([r + dr, c + dc]);
      }
      if (cells.length === 0 || cells.length >= smallest) continue;
      for (const [r, c] of cells) grid[r][c] = ".";
      removed++;
    }
  return { removed, text: grid.map(line => line.join("")).join("\n") };
}
const scan = ["#......#", ".#......", "..#..##.", "...#....", "#......."];
const result = removeSpecks(scan, 3);
console.log("removed", result.removed);
console.log(result.text);
~~~

~~~text الناتج
removed 3
#.......
.#......
..#.....
...#....
........
~~~

كل بقعة بتتجمع في [[cells]] الأول، وبعد ما نعرف حجمها نقرر. لو مسحت وانت ماشي مش هتعرف ترجع. و [[seen]] بيمنع إن نفس البقعة تتعد من كل خانة فيها. والـ ٨ جيران مهمة: بـ ٤ الخط المايل كان هيبقى ٤ بقع كل واحدة خانة، ويتمسح كله.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** شغّل قياس القسم ٥ على جهازك بمقاسين: ٣٠٠ × ٣٠٠ و ١٠٠٠ × ١٠٠٠. كام مرة الفرق بين [[Set]] النصوص و [[Uint8Array]] في كل مقاس؟ واكتب في سطرين إمتى [[Set]] يفضل اختيار كويس.`, done: R`عندك جدول من ٦ أرقام من جهازك، وجملة بتقول إمتى متهتمش.`, sol: R`~~~js
function count(size, has, add) {
  const stack = [0];
  let n = 0;
  while (stack.length > 0) {
    const i = stack.pop();
    if (has(i)) continue;
    add(i);
    n++;
    const x = i % size, y = (i - x) / size;
    if (x > 0) stack.push(i - 1);
    if (x < size - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - size);
    if (y < size - 1) stack.push(i + size);
  }
  return n;
}
function median(run) {
  const times = [];
  for (let k = 0; k < 5; k++) { const start = performance.now(); run(); times.push(performance.now() - start); }
  return times.sort((a, b) => a - b)[2];
}
for (const size of [300, 1000]) {
  const name = i => (i % size) + "," + Math.floor(i / size);
  const strings = median(() => { const s = new Set(); count(size, i => s.has(name(i)), i => s.add(name(i))); });
  const numbers = median(() => { const s = new Set(); count(size, i => s.has(i), i => s.add(i)); });
  const bytes = median(() => { const s = new Uint8Array(size * size); count(size, i => s[i] === 1, i => { s[i] = 1; }); });
  console.log(size + "x" + size, " strings", strings.toFixed(1), "ms  numbers", numbers.toFixed(1), "ms  bytes", bytes.toFixed(1), "ms  strings / bytes =", (strings / bytes).toFixed(0));
}
~~~

~~~text الناتج (Node 24 على ويندوز)
300x300  strings 67.1 ms  numbers 17.1 ms  bytes 7.1 ms  strings / bytes = 9
1000x1000  strings 1141.8 ms  numbers 468.0 ms  bytes 77.1 ms  strings / bytes = 15
~~~

إجابة نموذجية: «لو الشبكة صغيرة أو الخانات المتزارة قليلة ومتفرقة في مساحة ضخمة (خريطة لعبة مفتوحة مثلًا)، [[Set]] أو [[Map]] أوفر لأن [[Uint8Array]] بيحجز كل الخانات حتى اللي محدش زارها. ولو المساحة محدودة وهتتزار كلها، [[Uint8Array]].» والوسيط أهم من أول تشغيلة، لأن أول مرة المحرك لسه بيسخّن.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function floodFill(grid, row, col, color) {
  const rows = grid.length, cols = grid[0].length;
  const from = grid[row][col];
  if (from === color) return 0;
  const stack = [[row, col]];
  let painted = 0;
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (r < 0 || c < 0 || r >= rows || c >= cols) continue;
    if (grid[r][c] !== from) continue;
    grid[r][c] = color;
    painted++;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return painted;
}
const picture = [
  "..........",
  ".######...",
  ".#....#...",
  ".#....###.",
  ".#......#.",
  ".########.",
].map(line => [...line]);
console.log(floodFill(picture, 2, 3, "o"));
console.log(picture.map(line => line.join("")).join("\n"));`,
              expect: [R`14`, R`.#oooo###.`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const four = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const eight = [...four, [1, 1], [1, -1], [-1, 1], [-1, -1]];
function fill(lines, row, col, color, neighbours) {
  const grid = lines.map(line => [...line]);
  const from = grid[row][col], stack = [[row, col]];
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== from) continue;
    grid[r][c] = color;
    for (const [dr, dc] of neighbours) stack.push([r + dr, c + dc]);
  }
  return grid.map(line => line.join("")).join("\n");
}
const diagonal = ["....#", "...#.", "..#..", ".#...", "#...."];
console.log("background, 4 neighbours:\n" + fill(diagonal, 0, 0, "o", four));
console.log("background, 8 neighbours:\n" + fill(diagonal, 0, 0, "o", eight));
console.log("the line itself, 4 neighbours:\n" + fill(diagonal, 4, 0, "@", four));
console.log("the line itself, 8 neighbours:\n" + fill(diagonal, 4, 0, "@", eight));`,
              expect: [R`#oooo`] },
          ],
          check: { lang: "js",
            starter: R`function floodFill(grid, row, col, color) {
  // لوّن كل الخانات المتصلة (٤ جيران) اللي لونها زي الخانة المضغوطة، ورجّع عددها
}`,
            tests: R`const G = lines => lines.map(l => [...l]);
const S = g => g.map(l => l.join("")).join("/");
test("جوه الشكل بس", () => { const g = G(["#####", "#..#.", "#####"]); expect([floodFill(g, 1, 1, "o"), S(g)]).toEqual([2, "#####/#oo#./#####"]); });
test("نفس اللون: 0 ومفيش تغيير", () => { const g = G(["oo", "oo"]); expect([floodFill(g, 0, 0, "o"), S(g)]).toEqual([0, "oo/oo"]); });
test("مش بيعدّي من الأركان", () => { const g = G([".#", "#."]); expect([floodFill(g, 0, 0, "o"), S(g)]).toEqual([1, "o#/#."]); });
test("شبكة 400 × 400 من غير ما الـ call stack يقع", () => { const g = Array.from({ length: 400 }, () => Array(400).fill(".")); expect(floodFill(g, 200, 200, "o")).toBe(160000); });`,
            solution: R`function floodFill(grid, row, col, color) {
  const from = grid[row][col];
  if (from === color) return 0;
  const stack = [[row, col]];
  let painted = 0;
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== from) continue;
    grid[r][c] = color;
    painted++;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return painted;
}` },
        },
        {
          cmd: "الجردل والفتحات (distance transform)",
          title: "الجردل لوّن الصفحة كلها من فتحة بعرض بكسل: سد الفتحات بالمسافات",
          learn: R`تحسب لكل خانة بُعدها عن أقرب خط بمرورين بس، وتستخدم المسافة دي تمنع التلوين يعدّي من فتحة ضيقة، من غير ما تسيب الأطراف المدببة فاضية.`,
          out: R`نفس الأوضة المفتوحة: من غير سد اللون غرّق الصفحة، ومع سد فتحة بعرض خانة اللون وقف عند الباب.`,
          ref: [
            { t: "MDN: Map (ترتيب الإضافة والمشي عليها)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" },
            { t: "MDN: CanvasRenderingContext2D.clip()", url: "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/clip" },
          ],
          pre: [
            { to: "dsa/flood fill", why: R`الدرس ده بيبدأ من الجردل العادي وبيصلّح أكبر عيب فيه` },
            { to: "dsa/shortest path in grid (BFS)", why: R`هنمشي خطوات معدودة من مكان معيّن، وده BFS` },
          ],
          desc: R`الجردل العادي بيمشي من أي فتحة، حتى لو عرضها بكسل واحد. واللي بيرسم بإيده بيسيب فتحات زي دي طول الوقت، فبيضغط على وش الشخصية فالصفحة كلها تتلوّن.

الحل بيبدأ بسؤال غير «الخانة دي فاضية؟»: **«الخانة دي بعيدة قد إيه عن أقرب خط؟»**. جوه الأوضة المسافة كبيرة، وفي نص الباب الضيق صغيرة. فلو منعنا المشي في الأماكن الضيقة، الباب بيتقفل. جدول المسافات ده اسمه **distance transform**، وبيتحسب بمرورين على الشبكة مهما كان عدد الخطوط.`,
          example: R`function distanceToWall(lines) {
  const rows = lines.length, cols = lines[0].length, FAR = 9999;
  const d = lines.map(line => [...line].map(ch => (ch === "#" ? 0 : FAR)));
  const at = (r, c) => d[r]?.[c] ?? FAR;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      d[r][c] = Math.min(at(r, c), at(r, c - 1) + 3, at(r - 1, c) + 3, at(r - 1, c - 1) + 4, at(r - 1, c + 1) + 4);
  for (let r = rows - 1; r >= 0; r--)
    for (let c = cols - 1; c >= 0; c--)
      d[r][c] = Math.min(at(r, c), at(r, c + 1) + 3, at(r + 1, c) + 3, at(r + 1, c + 1) + 4, at(r + 1, c - 1) + 4);
  return d;
}
function fillWithGap(lines, row, col, gap) {
  const cols = lines[0].length, text = lines.join(""), d = distanceToWall(lines).flat();
  const half = Math.ceil(gap / 2), start = row * cols + col;
  const wide = d[start] > 3 * half ? 3 * half : 0;
  const near = i => [i - cols, i + cols, i % cols > 0 ? i - 1 : -1, (i + 1) % cols > 0 ? i + 1 : -1].filter(j => text[j] === ".");
  function spread(from, mayEnter) {
    const steps = new Map([...from].map(i => [i, 0]));
    for (const [i, n] of steps)
      for (const j of near(i)) if (!steps.has(j) && mayEnter(j, i, n + 1)) steps.set(j, n + 1);
    return new Set(steps.keys());
  }
  const core = spread([start], j => d[j] > wide);
  const filled = spread(core, (j, i, n) => n <= 2 * half && d[j] <= d[i]);
  const behind = new Set();
  for (const i of filled)
    for (const j of near(i)) {
      if (filled.has(j) || behind.has(j)) continue;
      const pocket = spread([j], m => !filled.has(m));
      const target = [...pocket].every(m => d[m] <= wide) ? filled : behind;
      pocket.forEach(m => target.add(m));
    }
  const painted = [...text].map((ch, i) => (filled.has(i) ? "o" : ch)).join("");
  return lines.map((_, r) => painted.slice(r * cols, (r + 1) * cols)).join("\n");
}
const room = [
  "..............",
  ".##########...",
  ".#........#...",
  ".#............",
  ".#........#...",
  ".##########...",
  "..............",
];
console.log(fillWithGap(room, 3, 4, 0));
console.log(fillWithGap(room, 3, 4, 1));`,
          lines: [
            R`الدالة الأولى: بتاخد الرسمة (array نصوص)، وبترجّع لكل خانة بُعدها عن أقرب [[#]].`,
            R`أبعاد الرسمة، و [[FAR]] رقم كبير معناه «لسه معرفناش».`,
            R`البداية: الخط مسافته 0، وأي خانة تانية [[FAR]].`,
            R`قراية آمنة: لو الخانة برّه الشبكة رجّع [[FAR]] بدل ما الكود يقع.`,
            R`المرور الأول: من فوق لتحت...`,
            R`...وفي كل صف من الشمال لليمين.`,
            R`المسافة = أقل حاجة من: اللي معاك، أو جار اتحسب قبلك (شمال أو فوق) + 3، أو ركن من فوق + 4.`,
            R`المرور التاني: من تحت لفوق...`,
            R`...وفي كل صف من اليمين للشمال.`,
            R`نفس الحسبة بالجيران التانيين (يمين وتحت وركنين تحت)، فالمسافة بتوصل من كل النواحي.`,
            R`رجّع جدول المسافات، بنفس مقاس الرسمة.`,
            R`نهاية الدالة الأولى.`,
            R`الجردل: الرسمة، ومكان الضغطة، وعرض الفتحة اللي عايز تسدها.`,
            R`الرسمة كلها بقت نص واحد طويل، فالخانة رقمها [[صف × عدد الأعمدة + عمود]]. و [[flat()]] بيعمل نفس الحاجة لجدول المسافات.`,
            R`[[half]] نص عرض الفتحة بالخانات، و [[start]] رقم خانة الضغطة.`,
            R`الحد اللي الخانة تبقى «واسعة» لو عدّته. الخطوة عندنا بـ 3، فبنضرب في 3. ولو الضغطة نفسها في مكان ضيق، الحد 0، يعني جردل عادي.`,
            R`الجيران الأربعة الفاضيين لخانة رقمها [[i]]. الشرطين على [[i % cols]] بيمنعوا آخر خانة في صف تبقى جارة أول خانة في اللي بعده.`,
            R`دالة المشي العامة: ابدأ من [[from]]، وادخل أي جار [[mayEnter]] وافقت عليه.`,
            R`[[Map]] مفتاحها رقم الخانة وقيمتها كام خطوة من البداية. البدايات كلها 0.`,
            R`الـ [[Map]] بتتمشي عليها وهي بتكبر: أي خانة بتتضاف بييجي دورها. يعني هي نفسها الـ queue.`,
            R`كل جار متزارش والشرط سمح بيه: ضيفه بعدد خطوات زيادة واحد.`,
            R`رجّع أرقام الخانات بس، من غير الخطوات.`,
            R`نهاية دالة المشي.`,
            R`الخطوة ١: القلب. امشي في الأماكن الواسعة بس، فالباب الضيق مقفول.`,
            R`الخطوة ٢: رجّع اللون للحواف. خطوات معدودة، ونازل ناحية الخط بس (المسافة متزيدش).`,
            R`هنا هنحط الجيوب اللي طلعت ورا فتحة، عشان منفحصهاش تاني.`,
            R`الخطوة ٣: من كل خانة متلوّنة...`,
            R`...بص على كل جار فاضي جنبها.`,
            R`متلوّنة أو معروف إنها ورا فتحة: سيبها.`,
            R`الجيب: كل المتصل بالجار ده ولسه متلوّنش.`,
            R`لو كل خانات الجيب ضيقة، يبقى طرف مدبب من نفس الشكل. لو فيه مكان واسع، يبقى أوضة تانية ورا الفتحة.`,
            R`ضيف الجيب كله للمجموعة اللي يخصها.`,
            R`نهاية المشي على الجيران.`,
            R`ارسم النتيجة: الخانة المتلوّنة [[o]]، والباقي زي ما هو.`,
            R`قطّع النص الطويل لصفوف تاني، والصفوف تحت بعض.`,
            R`نهاية الجردل.`,
            R`رسمة التجربة: أوضة بابها في الناحية اليمين بعرض خانة واحدة.`,
            R`صف فاضي برّه الأوضة من فوق.`,
            R`الحيطة اللي فوق، مقفولة كلها.`,
            R`أول صف جوه الأوضة، وحيطته اليمين موجودة.`,
            R`هنا الباب: مفيش [[#]] في الآخر.`,
            R`آخر صف جوه الأوضة، والحيطة رجعت.`,
            R`الحيطة اللي تحت، مقفولة كلها.`,
            R`صف فاضي برّه الأوضة من تحت.`,
            R`نهاية الرسمة.`,
            R`جردل من غير سد: هيغرّق الصفحة.`,
            R`جردل بيسد فتحة عرضها 1.`,
          ],
          try: R`شغّل المثال. وبعدين وسّع الباب: بدّل آخر [[#]] في الصف اللي فوقه بـ [[.]] (باب بعرض 2)، وبعدين في الصف اللي تحته كمان (3). جرّب [[gap]] من 0 لـ 5 مع كل باب. أنهي رقم بيقفل، وأنهي رقم بيرجّع التسريب تاني؟ وليه؟`,
          sol: R`ناتج المثال: الأول غرّق، والتاني وقف عند الباب:

~~~text الناتج
oooooooooooooo
o##########ooo
o#oooooooo#ooo
o#oooooooooooo
o#oooooooo#ooo
o##########ooo
oooooooooooooo
..............
.##########...
.#oooooooo#...
.#ooooooooo...
.#oooooooo#...
.##########...
..............
~~~

وكل عرض باب مع كل [[gap]]، على الأوضة دي (ارتفاعها ٣ خانات) وعلى أوضة ارتفاعها ٩. الكود بيستورد من [[gap-lib.mjs]] (أول الشرح بيقول تعمله إزاي)، وبيبص على الخانة اللي برّه قدام الباب:

~~~js
import { fillWithGap } from "./gap-lib.mjs";
function room(high, hole) {
  const first = Math.floor((high - hole) / 2);
  const inside = Array.from({ length: high }, (_, r) => ".#........" + (r >= first && r < first + hole ? "." : "#") + "...");
  const wall = ".##########...", empty = ".".repeat(14);
  return [empty, wall, ...inside, wall, empty];
}
for (const high of [3, 9]) {
  console.log("room " + high + " cells high");
  for (let gap = 0; gap <= 5; gap++) {
    const doors = [1, 2, 3, 4, 5].filter(hole => hole <= high);
    const row = doors.map(hole => "door " + hole + " " + (fillWithGap(room(high, hole), 2 + Math.floor(high / 2), 5, gap).split("\n")[2 + Math.floor(high / 2)].endsWith("o") ? "leaks " : "closed"));
    console.log("gap " + gap + ": " + row.join(" | "));
  }
}
~~~

~~~text الناتج
room 3 cells high
gap 0: door 1 leaks  | door 2 leaks  | door 3 leaks
gap 1: door 1 closed | door 2 closed | door 3 leaks
gap 2: door 1 closed | door 2 closed | door 3 leaks
gap 3: door 1 leaks  | door 2 leaks  | door 3 leaks
gap 4: door 1 leaks  | door 2 leaks  | door 3 leaks
gap 5: door 1 leaks  | door 2 leaks  | door 3 leaks
room 9 cells high
gap 0: door 1 leaks  | door 2 leaks  | door 3 leaks  | door 4 leaks  | door 5 leaks
gap 1: door 1 closed | door 2 closed | door 3 leaks  | door 4 leaks  | door 5 leaks
gap 2: door 1 closed | door 2 closed | door 3 leaks  | door 4 leaks  | door 5 leaks
gap 3: door 1 closed | door 2 closed | door 3 closed | door 4 closed | door 5 leaks
gap 4: door 1 closed | door 2 closed | door 3 closed | door 4 closed | door 5 leaks
gap 5: door 1 closed | door 2 closed | door 3 closed | door 4 closed | door 5 closed
~~~

- **في الأوضة الكبيرة:** [[gap 1]] بيسد باب بعرض 2 كمان، و [[gap 3]] بيسد 4. المسافة بتتقاس من الناحيتين، فخانة في باب بعرض 1 وخانة في باب بعرض 2 الاتنين جنب خط على طول ([[d = 3]]). الإعداد معناه «سد **على الأقل** العرض ده».
- **في الأوضة الصغيرة:** من [[gap 3]] التسريب رجع. الحد بقى 6، وأوسع مكان في الأوضة مسافته 6 بالظبط، فمفيش ولا خانة «واسعة» والدالة رجعت للجردل العادي (سطر [[wide]]). يعني الإعداد الكبير مش أأمن: لازم يبقى أصغر من الأوضة نفسها.`,
          flag: "script",
          deep: {
            why: R`ده مثال على حركة بتتكرر في الخوارزميات: لما السؤال المباشر («فاضية ولا لأ؟») مش كفاية، احسب الأول رقم أغنى لكل خانة، وبعدين القرار يبقى سطر. نفس الجدول ينفع في «ابعد عن الحيطان وانت بتلاقي طريق»، وفي «اعمل حد حوالين النص»، وفي قياس سُمك خط.`,
            how: R`المسافة الحقيقية محتاجة تقارن كل خانة بكل خط. بدلها بنمشي مرورين، وكل خانة بتاخد من جيرانها اللي اتحسبوا قبلها. الخطوة المستقيمة بـ 3 والركن بـ 4، لأن 4 ÷ 3 = 1.33 قريبة من طول القطر الحقيقي 1.41، وبأرقام صحيحة. الاسم المعروف chamfer 3-4.

الوقت [[O(rows × cols)]] ومش بيزيد مع عدد الخطوط: الشبكة بتتمشي مرتين وخلاص.`,
            when: R`جردل في برنامج رسم أو تلوين، وعزل قطع في صورة ممسوحة ضوئيًا، ومسار روبوت لازم يبعد عن الحيطة. ولو الرسمة أشكال فيكتور والخطوط عندك كإحداثيات، ممكن تقفل الفتحة بمد طرف الخط بدل ما تشتغل على البكسلات.`,
            mistakes: R`تقف عند الخطوة ١ وتفتكر إنك خلصت، فالأطراف تطلع فاضية. وتخلي السد شغال دايمًا من غير إعداد، فاللي عنده باب مقصود ميعرفش يلوّن منه. وتنسى حالة الضغط جنب الخط، فالجردل ميعملش حاجة. وتفتكر إن رقم الإعداد عرض الفتحة بالظبط. وتقرّر إن الخط «قسم الشكل» من منتصفه، والمستخدم شايف طرفه المدوّر واصل للحافة.`,
          },
          teach: R`> **عشان تشغّل بلوكات الدرس:** انقل الدالتين من المثال لملف اسمه [[gap-lib.mjs]] (من غير سطور التجربة والطباعة اللي في الآخر)، وآخر سطر فيه [[export { distanceToWall, fillWithGap };]]. أي بلوك بيبدأ بـ [[import]] من الملف ده، احفظه جنبه بأي اسم آخره [[.mjs]] وشغّله بـ [[node]].

## العَرَض

مستخدم رسم أوضة، وضغط بالجردل جواها، فالصفحة كلها اتلوّنت. قال «الجردل بايظ».

### التضييق

1. جرّبنا الجردل على شكل مقفول: لوّن اللي جواه بس. يعني المشي نفسه سليم.
2. كبّرنا الرسمة عند الحواف: فيه خانة واحدة ناقصة في الحيطة اليمين.
3. قفلنا الخانة دي بإيدينا وضغطنا تاني: اشتغل. يبقى السبب **الفتحة**، والجردل عمل اللي مكتوب فيه بالحرف.

المطلوب إذن مش «تصليح» الجردل، لكن معلومة زيادة: الفتحة دي ضيقة لدرجة إن اللي رسم مش قاصدها.

---

## ١. جدول المسافات

لكل خانة: أقرب خط بعيد قد إيه؟ الخطوة المستقيمة بـ 3، والركن بـ 4:

~~~text المسافات للأوضة بتاعة المثال (3 = جنب الخط على طول)
  4  3  3  3  3  3  3  3  3  3  3  4  7 10
  3  0  0  0  0  0  0  0  0  0  0  3  6  9
  3  0  3  3  3  3  3  3  3  3  0  3  6  9
  3  0  3  6  6  6  6  6  6  4  3  4  7 10
  3  0  3  3  3  3  3  3  3  3  0  3  6  9
  3  0  0  0  0  0  0  0  0  0  0  3  6  9
  4  3  3  3  3  3  3  3  3  3  3  4  7 10
~~~

بص على الصف الرابع (صف الباب): جوه الأوضة [[6]]، وبعدين [[4]]، وفي الباب نفسه [[3]]، وبعد الباب بيرجع يزيد: [[4]] و [[7]] و [[10]]. الباب هو أضيق نقطة في الطريق.

### إزاي بمرورين بس؟

المرور الأول ماشي من فوق شمال لتحت يمين. لما نوصل خانة، الخانات اللي فوقها واللي على شمالها اتحسبوا خلاص، فبناخد أقلهم ونزوّد الخطوة. فأي خط **فوق أو شمال** وصلت مسافته. المرور التاني بالعكس، بيجيب الخطوط اللي **تحت أو يمين**. وسطر [[Math.min(at(r, c), ...)]] بيخلي المرور التاني يحسّن بس، عمره ما يبوّظ.

---

## ٢. القلب، وبعدين الحواف، وبعدين الجيوب

أول محاولة بتبان كفاية: امشي في الخانات اللي مسافتها أكبر من الحد. جرّبها على خيمة مقفولة:

~~~js
import { distanceToWall, fillWithGap } from "./gap-lib.mjs";
function fillCoreOnly(lines, row, col, gap) {
  const d = distanceToWall(lines), limit = 3 * Math.ceil(gap / 2);
  const grid = lines.map(line => [...line]), stack = [[row, col]];
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (grid[r]?.[c] !== "." || d[r][c] <= limit) continue;
    grid[r][c] = "o";
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return grid.map(line => line.join("")).join("\n");
}
const tent = [
  "...................",
  ".........#.........",
  "........#.#........",
  "......##...##......",
  "....##.......##....",
  "..##...........##..",
  ".###############...",
  "...................",
];
console.log("core only:\n" + fillCoreOnly(tent, 4, 9, 1));
console.log("core, edges, pockets:\n" + fillWithGap(tent, 4, 9, 1));
~~~

~~~text الناتج
core only:
...................
.........#.........
........#.#........
......##.o.##......
....##..ooo..##....
..##...........##..
.###############...
...................
core, edges, pockets:
...................
.........#.........
........#o#........
......##ooo##......
....##ooooooo##....
..##ooooooooooo##..
.###############...
...................
~~~

النسخة الأولى ([[core only]]) سابت كل الحواف والأركان فاضية: أي مكان أضيق من الفتحة ممنوع، والركن المدبب ضيق بطبيعته. عشان كده التلوين تلات خطوات:

| الخطوة | السطر | بتعمل إيه |
|---|---|---|
| القلب | [[d[j] > wide]] | الأماكن الواسعة المتصلة بالضغطة |
| الحواف | [[n <= 2 * half && d[j] <= d[i]]] | نازل ناحية الخط، وخطوات معدودة |
| الجيوب | [[every(m => d[m] <= wide)]] | جيب كله ضيق = طرف من الشكل، وجيب فيه مكان واسع = أوضة تانية |

### ليه «نازل بس»؟

في نص الباب المسافة أقل ما يمكن، وبعده بتزيد. فلو ممنوع نمشي لمسافة أكبر، نقدر ندخل الباب ومنقدرش نخرج منه للناحية التانية. وعشان كده في الناتج اللون واقف في الباب بالظبط، مش قبله.

### وليه «خطوات معدودة»؟

أول نسخة كتبناها كانت من غير الشرط ده، وعلى بطاقة خطها الفاصل ناقص خانة من تحت، اللون زحف بمحاذاة حيطة الأوضة التانية ولف حواليها، لأن المسافة ثابتة ([[3]]) طول ما انت جنب الحيطة. الاختبار اللي كشفها رسمة صغيرة، مش الأوضة الأولى.

---

## ٣. اللي المستخدم شايفه هو اللي يتحسب

حالة تانية بنفس السبب: خط فاصل بيقسم البطاقة نصين، والجردل بيلوّن النصين. الخط شكله واصل للحافة، بس ناقص خانة:

~~~js
import { fillWithGap } from "./gap-lib.mjs";
const card = [
  "################",
  "#......#.......#",
  "#......#.......#",
  "#......#.......#",
  "#......#.......#",
  "#..............#",
  "################",
];
const count = text => [...text].filter(ch => ch === "o").length;
for (const gap of [0, 1]) {
  const painted = fillWithGap(card, 2, 3, gap);
  console.log("gap " + gap + ", painted " + count(painted) + "\n" + painted);
}
~~~

~~~text الناتج
gap 0, painted 66
################
#oooooo#ooooooo#
#oooooo#ooooooo#
#oooooo#ooooooo#
#oooooo#ooooooo#
#oooooooooooooo#
################
gap 1, painted 30
################
#oooooo#.......#
#oooooo#.......#
#oooooo#.......#
#oooooo#.......#
#oooooo........#
################
~~~

من غير سد اتلوّن ٦٦ خانة، ومعاه ٣٠. اللي بيرسم بقلم طرفه مدوّر بيشوف الطرف لامس الحافة، والبرنامج لو بيحسب بمنتصف الخط بيشوف فتحة. القاعدة: **الهندسة اللي بتحسبها لازم تطابق اللي المستخدم شايفه**، بحساب عرض الخط كله أو بسد الفتحات.

---

## ٤. التأكيد

أهم اختبار مش «الفتحة اتسدت»، لكن «الشكل المقفول مخسرش ولا خانة»:

~~~js
import { fillWithGap } from "./gap-lib.mjs";
import test from "node:test";
import assert from "node:assert/strict";
const count = text => [...text].filter(ch => ch === "o").length;
const closed = ["#########", "#.......#", "#.......#", "#.......#", "#########"];
const holed = closed.with(2, "#........");
test("a closed shape is filled completely, whatever the gap", () => {
  for (const gap of [0, 1, 2, 3]) assert.equal(count(fillWithGap(closed, 2, 4, gap)), 21);
});
test("without a gap setting the hole leaks: 21 cells and the hole", () => assert.equal(count(fillWithGap(holed, 2, 4, 0)), 22));
test("a click beside the wall still fills", () => assert.equal(count(fillWithGap(closed, 1, 1, 3)), 21));
~~~

وفي نفس الملف:

~~~js
const flood = lines => {
  const g = lines.map(l => [...l]), stack = [[1, 1]];
  let n = 0;
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (g[r]?.[c] !== ".") continue;
    g[r][c] = "o"; n++;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return n;
};
test("300 random closed boxes: every gap paints as many cells as the plain fill", () => {
  let seed = 7;
  const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  for (let k = 0; k < 300; k++) {
    const w = 6 + random(12), h = 6 + random(8);
    const box = Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => (r === 0 || c === 0 || r === h - 1 || c === w - 1 ? "#" : ".")).join(""));
    assert.equal(count(fillWithGap(box, 1 + random(h - 2), 1 + random(w - 2), random(5))), flood(box));
  }
});
~~~

~~~text الناتج
✔ a closed shape is filled completely, whatever the gap (2.5585ms)
✔ without a gap setting the hole leaks: 21 cells and the hole (0.3775ms)
✔ a click beside the wall still fills (0.3398ms)
✔ 300 random closed boxes: every gap paints as many cells as the plain fill (27.6466ms)
ℹ tests 4
ℹ suites 0
~~~

التلتميت صندوق العشوائيين بيقارنوا بالجردل العادي: على شكل مقفول النتيجتين لازم يتساووا مهما كان [[gap]] ومهما كان مكان الضغطة.

### والحد اللي لسه موجود

لو الفتحة جنب الطرف المدبب بالظبط (نفس الخيمة، وناقص خانة من الأرض ناحية اليمين)، الطرف واللي برّه بيبقوا جيب واحد فيه مكان واسع، فالطرف بيفضل فاضي:

~~~text الناتج
...................
.........#.........
........#o#........
......##ooo##......
....##ooooooo##....
..##ooooooo....##..
.##########.####...
...................
~~~

ده اختيار: نسيب حتة صغيرة المستخدم يكمّلها بضغطة، أحسن ما اللون يغرّق الصفحة. والحد التاني: إعداد أكبر من الأوضة نفسها بيرجّع الجردل العادي بتسريبه (جدول الأوضة الصغيرة في حل «جرّب»). اكتب الحدّين في الوثائق، متسيبهمش مفاجأة.

---

## الخلاصة

| السؤال | الإجابة |
|---|---|
| الجردل بيغرّق الصفحة | دوّر على فتحة: كبّر الحواف |
| الفتحة ضيقة؟ | distance transform بمرورين، و 3 للخطوة و 4 للركن |
| الأطراف فاضية | رجّع الحواف (نازل وبخطوات معدودة)، وبعدين الجيوب الضيقة |
| الضغطة جنب الخط | ارجع لجردل عادي |
| التأكيد | شكل مقفول = نفس عدد خانات الجردل العادي |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب بإيدك:** شبكة ٣ صفوف × ٥ أعمدة، وخط واحد في أول خانة من الصف الأخير. اكتب جدول المسافات بـ 3 و 4 على ورقة، وبعدين قارن بالكود.`, done: R`الجدول اللي كتبته زي ناتج الكود، أو عرفت أنهي خانة غلطت فيها وليه.`, sol: R`~~~js
import { distanceToWall } from "./gap-lib.mjs";
const print = lines => console.log(distanceToWall(lines).map(row => row.join(" ")).join("\n"));
print([".....", ".....", "#...."]);
~~~

~~~text الناتج
6 7 8 11 14
3 4 7 10 13
0 3 6 9 12
~~~

الخانة اللي فوق يمين في الصف الأول [[14]]: ركنين (4 + 4) وخطوتين مستقيمين (3 + 3). الغلطة الشائعة تعدّ خطوات مستقيمة بس، فتطلع 18: الدالة دايمًا بتاخد أقصر طريق، والركن بـ 4 أرخص من خطوتين بـ 6.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** [[smallestGap(lines, row, col)]] بترجّع أصغر إعداد بيوقف التسريب، وعدد الخانات قبل وبعد. لو مفيش تسريب أصلًا ترجّع [[null]]. دي تنفع زرار «سد تلقائي».`, done: R`أوضة ببابها 1 رجّعت إعداد، وباب 3 رجّعت إعداد أكبر، والأوضة المقفولة [[null]].`, sol: R`~~~js
import { fillWithGap } from "./gap-lib.mjs";
function smallestGap(lines, row, col, most = 8) {
  const count = gap => fillWithGap(lines, row, col, gap).split("o").length - 1;
  const leaking = count(0);
  for (let gap = 1; gap <= most; gap++) {
    const painted = count(gap);
    if (painted < leaking) return { gap, painted, leaking };
  }
  return null;
}
function room(hole) {
  const side = r => (Math.abs(r - 3) <= (hole - 1) / 2 ? "." : "#");
  const inside = Array.from({ length: 7 }, (_, r) => "...#........" + side(r) + "...");
  const wall = "..." + "#".repeat(10) + "...", empty = Array(3).fill(".".repeat(16));
  return [...empty, wall, ...inside, wall, ...empty];
}
console.log("hole of 1:", smallestGap(room(1), 7, 7));
console.log("hole of 3:", smallestGap(room(3), 7, 7));
console.log("no hole:  ", smallestGap(room(0), 7, 7));
~~~

~~~text الناتج
hole of 1: { gap: 1, painted: 57, leaking: 207 }
hole of 3: { gap: 3, painted: 59, leaking: 209 }
no hole:   null
~~~

«وقف التسريب» معناها عندنا: عدد الخانات قل عن الجردل العادي. وعلى شكل مقفول العدد مش بيتغيّر (وده اللي الاختبار العشوائي أثبته)، فالإجابة [[null]]. لو كنت بتبص على «وصل لحافة الصفحة» كانت هتغلط مع شكل بيسرّب لأوضة جواها.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اكتب نسخة بتحسب المسافة الحقيقية: كل خانة قدام كل خط بـ [[Math.hypot]]. على شبكة ٦٠ × ٦٠ فيها خطوط متفرقة، قارن الوقت، وأكبر فرق في المسافة بالنسبة المئوية.`, done: R`عندك رقمين للوقت، ونسبة خطأ، وقررت هل النسبة دي مهمة للجردل.`, sol: R`~~~js
function exact(lines) {
  const walls = [];
  lines.forEach((line, r) => [...line].forEach((ch, c) => ch === "#" && walls.push([r, c])));
  return lines.map((line, r) => [...line].map((_, c) => Math.min(...walls.map(([wr, wc]) => Math.hypot(wr - r, wc - c)))));
}
~~~

والمقارنة بـ [[distanceToWall]] من المثال، في نفس الملف (بنقسم على 3 عشان نرجع لوحدة الخانة):

~~~js
import { distanceToWall } from "./gap-lib.mjs";
const size = 60;
let seed = 5;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const picture = Array.from({ length: size }, () => Array.from({ length: size }, () => (random() < 0.02 ? "#" : ".")).join(""));
let start = performance.now();
const slow = exact(picture), slowMs = performance.now() - start;
start = performance.now();
const quick = distanceToWall(picture), quickMs = performance.now() - start;
let worst = 0;
slow.forEach((row, r) => row.forEach((v, c) => { if (v > 0) worst = Math.max(worst, Math.abs(quick[r][c] / 3 - v) / v); }));
console.log("every cell against every wall:", slowMs.toFixed(1), "ms | two passes:", quickMs.toFixed(1), "ms | worst error:", (worst * 100).toFixed(1) + "%");
~~~

~~~text الناتج (Node 24 على ويندوز، الوقت بيختلف من جهاز لجهاز)
every cell against every wall: 19.3 ms | two passes: 2.3 ms | worst error: 5.7%
~~~

الخطأ أقل من ٦٪، وده أقصى خطأ في أي صورة مش في دي بس: أسوأ اتجاه هو القطر، و [[4 / 3 = 1.333]] بدل [[1.414]] يعني ناقص 5.7٪. وفي فتحة عرضها خانات قليلة ده مش هيغيّر القرار. والوقت الفرق فيه بيكبر مع الصورة: الدقيقة بتضرب عدد الخانات في عدد الخطوط، والمرورين عدد الخانات بس.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك اقترح حل أبسط: «نعمّل الخطوط سميكة بعرض الفتحة، ونلوّن عادي، وبعدين نرجّع الخطوط زي الأول». اكتب في ٤ سطور: ده بيساوي إيه في درسنا، وإيه اللي هيفضل ناقص؟`, done: R`ربطت التسميك بالشرط على المسافة، وقلت إيه اللي بيحصل للأركان.`, sol: R`إجابة نموذجية:

«تسميك الخط بـ [[half]] خانة معناه إن أي خانة مسافتها أقل من أو تساوي [[half]] بقت خط. ده بالظبط شرط القلب [[d > wide]]، فالفتحة هتتقفل. بس لما نرجّع الخطوط لسُمكها، المكان اللي كان متغطّي بيفضل من غير لون: الحواف كلها والأطراف المدببة. فلازم خطوة الحواف وخطوة الجيوب برضه. والفايدة من جدول المسافات إنه بيتحسب مرة، وتقدر تجرّب أي [[gap]] من غير ما تعيد التسميك.»

والدليل في ناتج [[core only]] فوق: ٤ خانات بس من الخيمة اتلوّنت.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function distanceToWall(lines) {
  const rows = lines.length, cols = lines[0].length, FAR = 9999;
  const d = lines.map(line => [...line].map(ch => (ch === "#" ? 0 : FAR)));
  const at = (r, c) => d[r]?.[c] ?? FAR;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      d[r][c] = Math.min(at(r, c), at(r, c - 1) + 3, at(r - 1, c) + 3, at(r - 1, c - 1) + 4, at(r - 1, c + 1) + 4);
  for (let r = rows - 1; r >= 0; r--)
    for (let c = cols - 1; c >= 0; c--)
      d[r][c] = Math.min(at(r, c), at(r, c + 1) + 3, at(r + 1, c) + 3, at(r + 1, c + 1) + 4, at(r + 1, c - 1) + 4);
  return d;
}
function fillWithGap(lines, row, col, gap) {
  const cols = lines[0].length, text = lines.join(""), d = distanceToWall(lines).flat();
  const half = Math.ceil(gap / 2), start = row * cols + col;
  const wide = d[start] > 3 * half ? 3 * half : 0;
  const near = i => [i - cols, i + cols, i % cols > 0 ? i - 1 : -1, (i + 1) % cols > 0 ? i + 1 : -1].filter(j => text[j] === ".");
  function spread(from, mayEnter) {
    const steps = new Map([...from].map(i => [i, 0]));
    for (const [i, n] of steps)
      for (const j of near(i)) if (!steps.has(j) && mayEnter(j, i, n + 1)) steps.set(j, n + 1);
    return new Set(steps.keys());
  }
  const core = spread([start], j => d[j] > wide);
  const filled = spread(core, (j, i, n) => n <= 2 * half && d[j] <= d[i]);
  const behind = new Set();
  for (const i of filled)
    for (const j of near(i)) {
      if (filled.has(j) || behind.has(j)) continue;
      const pocket = spread([j], m => !filled.has(m));
      const target = [...pocket].every(m => d[m] <= wide) ? filled : behind;
      pocket.forEach(m => target.add(m));
    }
  const painted = [...text].map((ch, i) => (filled.has(i) ? "o" : ch)).join("");
  return lines.map((_, r) => painted.slice(r * cols, (r + 1) * cols)).join("\n");
}
const room = [
  "..............",
  ".##########...",
  ".#........#...",
  ".#............",
  ".#........#...",
  ".##########...",
  "..............",
];
console.log(fillWithGap(room, 3, 4, 0));
console.log(fillWithGap(room, 3, 4, 1));`,
              expect: [R`oooooooooooooo`, R`.#ooooooooo...`] },
          ],
        },
        {
          cmd: "تصغير الصورة والتقريب",
          title: "الخط الرفيع اختفى والتدرج وقف: تلات غلطات في حساب البكسلات",
          learn: R`تصغّر صورة (أو سلسلة أرقام) بمتوسط المساحة بدل أخذ عينة، وتعرف ليه التكبير بيطلع مغبّش، وتمسك باج التقريب اللي بيوقّف القيمة مكانها، وتوزّع مبلغ على أجزاء من غير ما يضيع قرش.`,
          out: R`خط بعرض بكسل فضل باين بعد التصغير، وتدرج بيكمّل للآخر بدل ما يقف عند ٥٠.`,
          ref: [
            { t: "MDN: imageSmoothingQuality", url: "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/imageSmoothingQuality" },
            { t: "MDN: image-rendering (CSS)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-rendering" },
            { t: "MDN: Math.round()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round" },
          ],
          pre: [
            { to: "js/canvas: ارسم أشكال وحرّكها", why: R`البكسل ومقاس الـ canvas الحقيقي` },
          ],
          desc: R`الصورة جدول أرقام، من 0 (أسود) لـ 255 (أبيض). فكل عملية عليها حساب، وكل حساب ممكن يغلط غلطة صغيرة متبانش غير بالعين.

الدرس تلات حالات بتتكرر:
• **التصغير:** ٣ بكسلات بقوا واحد. تاخد أنهي؟ لو اخترت واحد، الباقي ضاع. لو خدت **المتوسط**، كلهم سابوا أثر.
• **التكبير:** مفيش معلومات زيادة، فالحافة بتبقى درجات رمادي. الحل ترجع للأصل وترسمه أكبر.
• **التقريب:** لو كل خطوة أصغر من نص رقم وبتقرّب بعدها، القيمة بتقف مكانها للأبد.

وكلهم بيحصلوا برّه الصور كمان: رسم بياني بيخفي قمة، ومبلغ متقسّم ناقص جنيه.`,
          example: R`const W = 12, H = 12;
const picture = Array.from({ length: H }, () => Array(W).fill(255));
for (let y = 0; y < H; y++) picture[y][4] = 0;

function shrinkNearest(source, size) {
  const step = source.length / size;
  return Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => source[Math.floor(y * step)][Math.floor(x * step)]));
}
function shrinkArea(source, size) {
  const step = source.length / size;
  return Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => {
      let sum = 0, count = 0;
      for (let sy = Math.floor(y * step); sy < (y + 1) * step; sy++)
        for (let sx = Math.floor(x * step); sx < (x + 1) * step; sx++) {
          sum += source[sy][sx];
          count++;
        }
      return Math.round(sum / count);
    }));
}
console.log("one row before:", picture[0].join(" "));
console.log("nearest to 4:  ", shrinkNearest(picture, 4)[0].join(" "));
console.log("area to 4:     ", shrinkArea(picture, 4)[0].join(" "));`,
          lines: [
            R`مقاس الصورة: ١٢ × ١٢ بكسل.`,
            R`صورة كلها بيضا: ١٢ صف، وكل صف ١٢ رقم 255.`,
            R`ارسم خط أسود رأسي بعرض بكسل واحد عند العمود 4.`,
            R`الطريقة الأولى: خد أقرب بكسل. بتاخد الصورة والمقاس الجديد (مربع).`,
            R`كل بكسل جديد بيقابل كام بكسل قديم: [[12 / 4 = 3]].`,
            R`صف جديد لكل [[y]]...`,
            R`...ولكل بكسل فيه خد قيمة **واحدة** من الأصل: أول واحد في المربع، والتمانية التانيين اتجاهلوا.`,
            R`نهاية الطريقة الأولى.`,
            R`الطريقة التانية: متوسط المساحة.`,
            R`نفس الخطوة: ٣ بكسلات قديمة لكل بكسل جديد.`,
            R`صف جديد لكل [[y]]...`,
            R`...ولكل بكسل جديد احسب متوسط المربع بتاعه.`,
            R`مجموع القيم اللي هنقراها، وعددها، من صفر.`,
            R`لف على صفوف المربع القديم اللي البكسل ده بيغطيه...`,
            R`...وعلى أعمدته، من أول المربع لآخره.`,
            R`ضيف قيمة البكسل القديم للمجموع.`,
            R`وعدّه، عشان نقسم في الآخر.`,
            R`نهاية الـ loop.`,
            R`المتوسط، متقرّب لعدد صحيح لأن البكسل بيتخزن من 0 لـ 255.`,
            R`نهاية البكسل والصف.`,
            R`نهاية الطريقة التانية.`,
            R`صف واحد من الأصل: الـ 0 هو الخط.`,
            R`نفس الصف بعد التصغير بأقرب بكسل: الخط راح فين؟`,
            R`ونفسه بمتوسط المساحة: فيه رمادي مكان الخط.`,
          ],
          try: R`شغّل المثال. وبعدين اكتب التقريب الغلط: قيمة بدايتها ٢٠٠، وكل خطوة بتقل ١٪ وبتتقرّب بـ [[Math.round]]. لفّها ٤٠٠ مرة واطبعها كل ٥٠، وجنبها نفس الحساب من غير تقريب.`,
          sol: R`~~~text الناتج
one row before: 255 255 255 255 0 255 255 255 255 255 255 255
nearest to 4:   255 255 255 255
area to 4:      255 170 255 255
~~~

الخط اختفى تمامًا من الأولى، وفي التانية بقى رمادي [[170]]: تلت البكسل أسود، [[(255 + 0 + 255) / 3]].

والتقريب:

~~~text الناتج
dabs: rounded each time / kept as a fraction
50: 125 / 121.0
100: 75 / 73.2
150: 50 / 44.3
200: 50 / 26.8
250: 50 / 16.2
300: 50 / 9.8
350: 50 / 5.9
400: 50 / 3.6
~~~

عند ٥٠ القيمة وقفت. الخطوة الجاية [[50 - 0.5 = 49.5]]، و [[Math.round(49.5)]] بترجّع [[50]]. فمن هنا وللأبد كل خطوة بترجّع نفس الرقم، والحساب الحقيقي وصل [[3.6]].`,
          solCode: R`let rounded = 200, exact = 200;
const seen = [];
for (let dab = 1; dab <= 400; dab++) {
  rounded = Math.round(rounded + (0 - rounded) * 0.01);
  exact = exact + (0 - exact) * 0.01;
  if (dab % 50 === 0) seen.push(dab + ": " + rounded + " / " + exact.toFixed(1));
}
console.log("dabs: rounded each time / kept as a fraction");
console.log(seen.join("\n"));`,
          flag: "script",
          deep: {
            why: R`الغلطات دي مبتطلعش error، ومبتوقّعش اختبار بيبص على «الدالة رجّعت صورة بالمقاس المطلوب». بتبان بالعين بس، وغالبًا العميل هو اللي بيشوفها: «اللوجو طالع متقطّع»، «التدرج فيه حلقات»، «الرسم البياني مبيّنش الوقعة».`,
            how: R`أقرب بكسل بياخد عينة واحدة من كل مربع. لو التصغير ٤ مرات في كل اتجاه، بيقرا بكسل من كل ١٦ ويرمي ١٥. أي تفصيلة أصغر من المربع يا تتاخد كلها يا تضيع كلها، حسب مكانها. المتوسط بيقرا الكل، فالتفصيلة بتبهت بس متختفيش.

والتقريب بيرمي الكسر. لو رميته مرة واحدة في الآخر، الخطأ أقل من نص. لو رميته بعد كل خطوة، الخطأ بيتجمع، وممكن يلغي الخطوة كلها لو هي أصغر من نص.`,
            when: R`في المتصفح [[drawImage]] بيصغّر بتنعيم لوحده، و [[imageSmoothingQuality = "high"]] بيحسّنه. و [[image-rendering: pixelated]] العكس: أقرب بكسل عن قصد، لصور البكسل آرت والـ QR. على السيرفر المكتبات (زي sharp) بتعمل ده صح. اكتبه بإيدك لما البيانات مش صورة: قراءات كل دقيقة عايز تعرضها كل ساعة.`,
            mistakes: R`تصغّر بأخذ عينة وتفتكر إن الصورة الأصلية هي اللي وحشة. وتكبّر صورة صغيرة بدل ما ترجع للمصدر. وتقرّب بعد كل خطوة. وتاخد متوسط ألوان شفافة من غير ما توزنها بالشفافية، فيطلع إطار غامق. وتقرّب كل جزء من مبلغ لوحده. وتكتفي باختبار المقاس من غير ما تبص على ورقة عينات بعينك.`,
          },
          teach: R`## ١. حالة: الخط الرفيع اختفى

العَرَض: رسمة فيها خطوط بعرض بكسل، وفي الصورة المصغّرة (thumbnail) بعض الخطوط موجودة وبعضها لأ. كل ما نصغّر رسمة تانية، خطوط مختلفة بتختفي.

«بعضها» دي أهم كلمة: معناها إن المشكلة في **المكان** مش في اللون ولا في السُمك. نجرّب خط واحد في كل مكان من ١٢٠، ونصغّر ٤ مرات:

~~~js
const nearest = (row, size) => Array.from({ length: size }, (_, x) => row[Math.floor((x * row.length) / size)]);
const area = (row, size) => Array.from({ length: size }, (_, x) => {
  const step = row.length / size, part = row.slice(Math.floor(x * step), Math.ceil((x + 1) * step));
  return Math.round(part.reduce((a, b) => a + b) / part.length);
});
let lostNearest = 0, lostArea = 0;
for (let at = 0; at < 120; at++) {
  const row = Array(120).fill(255);
  row[at] = 0;
  if (nearest(row, 30).every(v => v === 255)) lostNearest++;
  if (area(row, 30).every(v => v === 255)) lostArea++;
}
console.log("a 1-pixel line at each of 120 places, shrunk to 30:");
console.log("nearest lost it", lostNearest, "times, area lost it", lostArea, "times");
~~~

~~~text الناتج
a 1-pixel line at each of 120 places, shrunk to 30:
nearest lost it 90 times, area lost it 0 times
~~~

٩٠ من ١٢٠ = ٣ من كل ٤. وده بالظبط اللي متوقع: أخدنا بكسل من كل ٤، فالخط بيفضل لو وقع على البكسل المحظوظ بس.

الإصلاح: متوسط المساحة. نفك الجزء اللي بيعمله:

~~~js
for (let sy = Math.floor(y * step); sy < (y + 1) * step; sy++)
  for (let sx = Math.floor(x * step); sx < (x + 1) * step; sx++) {
    sum += source[sy][sx];
    count++;
  }
return Math.round(sum / count);
~~~

البكسل الجديد [[(x, y)]] بيغطي في الأصل مربع بيبدأ من [[x * step]] وينتهي قبل [[(x + 1) * step]]. مع [[step = 3]] والبكسل [[x = 1]]: الأعمدة 3 و 4 و 5، والخط في 4، فالمتوسط [[170]].

> لو [[step]] مش عدد صحيح، البكسلات اللي على الحافة بتتحسب كلها في المربعين. للدقة الكاملة وزّنها بالجزء المتغطي منها بس. للصور المصغّرة العادية الفرق مش بيبان.

---

## ٢. حالة: كبّرنا فطلع مغبّش

حافة حادة بين أسود وأبيض، عرض ٦ بكسلات، وعايزين نكبّرها ٤ مرات. تلات طرق:

~~~js
function bilinear(source, x, y) {
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const at = (r, c) => source[Math.min(source.length - 1, Math.max(0, r))][Math.min(source[0].length - 1, Math.max(0, c))];
  const top = at(y0, x0) * (1 - fx) + at(y0, x0 + 1) * fx;
  const bottom = at(y0 + 1, x0) * (1 - fx) + at(y0 + 1, x0 + 1) * fx;
  return Math.round(top * (1 - fy) + bottom * fy);
}
const edge = [[0, 0, 0, 255, 255, 255]];
const zoom = 4, out = [], repeated = [];
for (let x = 0; x < edge[0].length * zoom; x++) {
  out.push(bilinear(edge, (x + 0.5) / zoom - 0.5, 0));
  repeated.push(edge[0][Math.floor(x / zoom)]);
}
console.log("nearest: ", repeated.join(" "));
console.log("bilinear:", out.join(" "));
const drawn = Array.from({ length: 24 }, (_, x) => (x + 0.5 < 3 * zoom ? 0 : 255));
console.log("redrawn: ", drawn.join(" "));
const soft = row => row.filter(v => v > 0 && v < 255).length;
console.log("grey pixels on the edge: bilinear", soft(out) + ", redrawn from the source", soft(drawn));
~~~

~~~text الناتج
nearest:  0 0 0 0 0 0 0 0 0 0 0 0 255 255 255 255 255 255 255 255 255 255 255 255
bilinear: 0 0 0 0 0 0 0 0 0 0 32 96 159 223 255 255 255 255 255 255 255 255 255 255
redrawn:  0 0 0 0 0 0 0 0 0 0 0 0 255 255 255 255 255 255 255 255 255 255 255 255
grey pixels on the edge: bilinear 4, redrawn from the source 0
~~~

- **nearest:** كرّر كل بكسل ٤ مرات. حادة، بس في الصور المايلة بتطلع سلالم.
- **bilinear:** كل بكسل جديد خليط من أقرب ٤ بكسلات حسب قربه منهم: مرة أفقي ومرة رأسي. والخلطة نفسها [[a * (1 - f) + b * f]]: لو [[f]] ربع، خد ٣ أرباع من [[a]] وربع من [[b]] (اسمها lerp، وليها درس في الوحدة الجاية). ناعمة، والحافة بقت ٤ درجات رمادي.
- **redrawn:** منكبّرش الصورة أصلًا. نرجع للمصدر («الحافة عند 3») ونرسمه بالمقاس الجديد. حادة ومظبوطة.

الدرس العام: **التحويل بعد ما الصورة اتجمعت بيخسر جودة، والتحويل على المصدر قبل التجميع لأ.** عشان كده SVG بيفضل حاد مع أي زوم، وعشان كده canvas لازم يتجهّز بـ [[devicePixelRatio]]. وفي محرر فيه رسمة فيكتور: لو بتخزّنها صورة وتكبّر الصورة، المستخدم هيشوف بكسلات رغم إن الملف نفسه فيكتور. ارسم من المصدر لما الزوم يثبت.

والـ [[+ 0.5]] و [[- 0.5]] في الكود: البكسل مربع، وقيمته عند **منتصفه**. من غيرهم الصورة كلها بتتزحلق نص بكسل.

---

## ٣. حالة: حلقات في فرشة ناعمة، والاختبارات ناجحة

العَرَض: فرشة بتغمّق المكان حبة حبة كل ما تعدّي عليه. المفروض التدرج ناعم، بس فيه حلقات واضحة، ومهما عدّيت بالفرشة المكان مش بيغمق أكتر من حد معين.

الاختبارات كلها ناجحة: بتتأكد إن اللون بيقل بعد دبّة واحدة، وده صح. اللي كشفها ورقة عينات: صورة فيها نفس الفرشة بعدد دبّات مختلف، وبصّينا عليها.

نقلّد بكسل واحد: كل دبّة بتقلله ١٪ وبتقرّب، وجنبه نفس الحساب من غير تقريب:

~~~js
let rounded = 200, exact = 200;
const seen = [];
for (let dab = 1; dab <= 400; dab++) {
  rounded = Math.round(rounded + (0 - rounded) * 0.01);
  exact = exact + (0 - exact) * 0.01;
  if (dab % 50 === 0) seen.push(dab + ": " + rounded + " / " + exact.toFixed(1));
}
console.log("dabs: rounded each time / kept as a fraction");
console.log(seen.join("\n"));
~~~

~~~text الناتج
dabs: rounded each time / kept as a fraction
50: 125 / 121.0
100: 75 / 73.2
150: 50 / 44.3
200: 50 / 26.8
250: 50 / 16.2
300: 50 / 9.8
350: 50 / 5.9
400: 50 / 3.6
~~~

البكسل عدد صحيح، والدبّة بتغيّره نص أو أقل، فالتقريب بيرجّعه لنفس القيمة. القيمة وقفت عند ٥٠ ومن المفروض توصل ٣.٦.

### الإصلاحات الممكنة

| الحل | ينفع لما |
|---|---|
| خزّن بكسر ([[Float32Array]]) وقرّب وقت العرض بس | عندك ذاكرة: ٤ أضعاف الحجم |
| احسب من الأول من عدد الدبّات | عندك القايمة كلها |
| قرّب بالصدفة (dithering) | لازم تفضل على أعداد صحيحة |

التقريب بالصدفة: بدل [[Math.round(v)]] اكتب [[Math.floor(v + random)]]. القيمة [[49.5]] بتبقى ٤٩ نص المرات و ٥٠ النص التاني، فالمتوسط على بكسلات كتير مظبوط:

~~~js
function noiseFrom(seed) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function paint(dabs, seed) {
  const noise = noiseFrom(seed), pixels = new Uint8Array(1000).fill(200);
  for (let dab = 0; dab < dabs; dab++)
    for (let i = 0; i < pixels.length; i++) pixels[i] = Math.floor(pixels[i] - pixels[i] * 0.01 + noise());
  return pixels;
}
const mean = pixels => pixels.reduce((a, b) => a + b, 0) / pixels.length;
for (const dabs of [100, 200, 400]) console.log(dabs, "dabs: mean", mean(paint(dabs, 5)).toFixed(1), " exact", (200 * 0.99 ** dabs).toFixed(1));
const a = paint(100, 5), b = paint(100, 5), c = paint(100, 6);
console.log("same seed, same pixels:", Buffer.compare(a, b) === 0, "| another seed:", Buffer.compare(a, c) === 0);
~~~

~~~text الناتج
100 dabs: mean 73.2  exact 73.2
200 dabs: mean 26.7  exact 26.8
400 dabs: mean 3.6  exact 3.6
same seed, same pixels: true | another seed: false
~~~

وخد بالك من حاجتين في الكود ده: الصدفة **ليها بذرة** ([[seed]])، فلو أعدت رسم نفس الخط (undo وبعدين redo) بيطلع نفس البكسلات بالظبط. وكل بكسل بياخد رقمه، لأن لو صف كامل خد نفس الرقم هتشوف خطوط بدل حبيبات ناعمة.

---

## ٤. نفس الغلطة في الفلوس

فاتورة ٩٩٩ على ٧ أجزاء متساوية. لو قرّبت كل جزء لوحده:

~~~js
const each = 999, parts = 7;
const share = Math.round(each / parts);
console.log("every part rounded:", share, "x", parts, "=", share * parts, "instead of", each);
const fair = [];
for (let i = 0; i < parts; i++) fair.push(Math.floor(((i + 1) * each) / parts) - Math.floor((i * each) / parts));
console.log("running total:     ", fair.join(" + "), "=", fair.reduce((a, b) => a + b));
~~~

~~~text الناتج
every part rounded: 143 x 7 = 1001 instead of 999
running total:      142 + 143 + 143 + 142 + 143 + 143 + 143 = 999
~~~

التقريب المنفصل زوّد ٢. الطريقة التانية بتحسب «المفروض نكون وصلنا لكام لحد هنا» وبتطرح اللي فات، فالمجموع مضبوط دايمًا والفرق بين أي جزئين واحد بالكتير. نفس الفكرة بتوزّع بكسلات على أعمدة، وفريمات على ثواني.

---

## الخلاصة

| العَرَض | السبب | الحل |
|---|---|---|
| تفاصيل رفيعة بتختفي بعد التصغير | عينة بدل متوسط | متوسط المساحة |
| حافة مغبّشة بعد التكبير | تكبير بكسلات | ارسم من المصدر بالمقاس الجديد |
| القيمة بتقف قبل ما توصل | تقريب بعد كل خطوة صغيرة | خزّن الكسر، أو dithering ببذرة |
| مجموع الأجزاء غير الأصل | تقريب كل جزء لوحده | مجموع متحرك وطرح |
| الاختبارات ناجحة والشكل غلط | محدش بص | ورقة عينات |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب بالقلم:** الصف [[255 255 0 255 255 255 0 0]]. صغّره لـ ٤ وبعدين لـ ٢ بمتوسط المساحة، وصغّره لـ ٢ بأقرب بكسل. أنهي معلومة ضاعت؟`, done: R`الأرقام طلعت صح، وقلت الصف بالطريقة التانية بيقول إيه للي بيشوفه.`, sol: R`~~~js
const row = [255, 255, 0, 255, 255, 255, 0, 0];
const area = size => Array.from({ length: row.length / size }, (_, x) => row.slice(x * size, (x + 1) * size).reduce((a, b) => a + b) / size);
console.log("by 2:", area(2).join(" "));
console.log("by 4:", area(4).join(" "));
console.log("nearest by 4:", [row[0], row[4]].join(" "));
~~~

~~~text الناتج
by 2: 255 127.5 255 0
by 4: 191.25 127.5
nearest by 4: 255 255
~~~

بالمتوسط النص اليمين أغمق من الشمال، وده حقيقي. بأقرب بكسل الاتنين [[255]]: الصورة بيضا، وكأن مفيش أي أسود. ولاحظ إن المتوسط على مرحلتين (٨ ← ٤ ← ٢) بيطلع نفس الناتج هنا، لأن كل المربعات نفس الحجم.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية الشكل:** قراءات زيارات كل دقيقة ليوم (١٤٤٠ رقم، كلهم ٢٠٠)، وفيه ٥ دقايق وصلوا ٣٠٠٠ الساعة ١٠ و ١١ دقيقة. ارسمهم كـ ٢٤ عمود بتلات طرق: عينة كل ساعة، ومتوسط، وأعلى قيمة. أنهي واحد تحطه في لوحة مراقبة؟`, done: R`عندك التلات أرقام لساعة ١٠، واخترت وقلت ليه.`, sol: R`~~~js
const nearest = (row, size) => Array.from({ length: size }, (_, x) => row[Math.floor((x * row.length) / size)]);
const area = (row, size) => Array.from({ length: size }, (_, x) => {
  const step = row.length / size, part = row.slice(Math.floor(x * step), Math.ceil((x + 1) * step));
  return Math.round(part.reduce((a, b) => a + b) / part.length);
});
const traffic = Array(1440).fill(200);
for (let minute = 611; minute < 616; minute++) traffic[minute] = 3000;
const small = area(traffic, 24), picked = nearest(traffic, 24);
const peak = Array.from({ length: 24 }, (_, h) => Math.max(...traffic.slice(h * 60, (h + 1) * 60)));
console.log("hour 10, one sample an hour:", picked[10]);
console.log("hour 10, average:           ", small[10]);
console.log("hour 10, highest:           ", peak[10]);
~~~

~~~text الناتج
hour 10, one sample an hour: 200
hour 10, average:            433
hour 10, highest:            3000
~~~

العينة قالت كل حاجة عادية. المتوسط قال فيه زيادة، بس مش قال إن فيه ٣٠٠٠. في المراقبة اعرض **المتوسط والأعلى مع بعض**: الأول للحمل العام، والتاني للأزمات القصيرة. ده سبب إن أدوات المراقبة بتسألك avg ولا max لما تكبّر المدى.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** بنصغّر صورة قصّيت خلفيتها، وكل حوافها طلع عليها إطار رمادي على صفحة بيضا. الكود بياخد متوسط الأربع قنوات (أحمر، أخضر، أزرق، شفافية) كل واحدة لوحدها. جرّب على بكسلين: أبيض معتم، وشفاف مخزّن أسود.`, done: R`بعد الإصلاح نص البكسل على صفحة بيضا بيطلع أبيض مش رمادي.`, sol: R`~~~js
const over = (top, under) => {
  const a = top[3] / 255;
  return [0, 1, 2].map(i => Math.round(top[i] * a + under[i] * (1 - a))).join(" ");
};
const inside = [255, 255, 255, 255], outside = [0, 0, 0, 0], page = [255, 255, 255];
const plain = [0, 1, 2, 3].map(i => (inside[i] + outside[i]) / 2);
const weighted = (() => {
  const a = (inside[3] + outside[3]) / 2;
  return [...[0, 1, 2].map(i => (inside[i] * inside[3] + outside[i] * outside[3]) / 2 / a), a];
})();
console.log("plain average:   ", plain.join(" "), " on a white page:", over(plain, page));
console.log("weighted by alpha:", weighted.join(" "), " on a white page:", over(weighted, page));
~~~

~~~text الناتج
plain average:    127.5 127.5 127.5 127.5  on a white page: 191 191 191
weighted by alpha: 255 255 255 127.5  on a white page: 255 255 255
~~~

البكسل الشفاف لونه المخزّن أسود (محدش بيشوفه)، والمتوسط العادي خلطه مع الأبيض فطلع رمادي [[127.5]]. الإصلاح: كل لون يتوزن بشفافيته، فالشفاف تمامًا وزنه صفر وملوش رأي. الفكرة دي اسمها premultiplied alpha، والمتصفح بيخزّن الـ canvas بيها من جوه لنفس السبب.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** للتقسيم: دالة [[split(total, parts)]] على ٢٠٠٠ حالة عشوائية: المجموع بيساوي الأصل بالظبط، ومفيش جزئين بينهم أكتر من ١، وكل الأجزاء أعداد صحيحة. وجرّبها على النسخة اللي بتقرّب كل جزء وشوفها بتقع فين.`, done: R`النسخة الصح عدّت كل الحالات، والتانية وقعت وطبعت أول حالة.`, sol: R`~~~js
const split = (total, parts) => Array.from({ length: parts }, (_, i) => Math.floor(((i + 1) * total) / parts) - Math.floor((i * total) / parts));
const roundEach = (total, parts) => Array(parts).fill(Math.round(total / parts));
let seed = 17;
const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
function check(make) {
  for (let i = 1; i <= 2000; i++) {
    const total = random(100000), parts = 1 + random(12), list = make(total, parts);
    const good = list.length === parts && list.every(Number.isInteger) && Math.max(...list) - Math.min(...list) <= 1 && list.reduce((a, b) => a + b) === total;
    if (!good) return "case " + i + " fails: " + total + " / " + parts + " gives " + list.reduce((a, b) => a + b);
  }
  return "2000 cases pass";
}
console.log("running total: ", check(split));
console.log("round each one:", check(roundEach));
console.log("100 / 4:       ", split(100, 4).join(" "), "and", roundEach(100, 4).join(" "));
~~~

~~~text الناتج
running total:  2000 cases pass
round each one: case 2 fails: 16057 / 8 gives 16056
100 / 4:        25 25 25 25 and 25 25 25 25
~~~

الاختبار بيوصف **القواعد** مش أمثلة: مهما الأرقام اتغيرت المجموع لازم يطلع. ولو كتبت مثال واحد ([[split(100, 4)]]) كانت النسخة الغلط هتعدّيه، لأن ١٠٠ على ٤ مفيهاش كسر أصلًا.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const W = 12, H = 12;
const picture = Array.from({ length: H }, () => Array(W).fill(255));
for (let y = 0; y < H; y++) picture[y][4] = 0;

function shrinkNearest(source, size) {
  const step = source.length / size;
  return Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => source[Math.floor(y * step)][Math.floor(x * step)]));
}
function shrinkArea(source, size) {
  const step = source.length / size;
  return Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => {
      let sum = 0, count = 0;
      for (let sy = Math.floor(y * step); sy < (y + 1) * step; sy++)
        for (let sx = Math.floor(x * step); sx < (x + 1) * step; sx++) {
          sum += source[sy][sx];
          count++;
        }
      return Math.round(sum / count);
    }));
}
console.log("one row before:", picture[0].join(" "));
console.log("nearest to 4:  ", shrinkNearest(picture, 4)[0].join(" "));
console.log("area to 4:     ", shrinkArea(picture, 4)[0].join(" "));`,
              expect: [R`nearest to 4:   255 255 255 255`, R`area to 4:      255 170 255 255`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`let rounded = 200, exact = 200;
const seen = [];
for (let dab = 1; dab <= 400; dab++) {
  rounded = Math.round(rounded + (0 - rounded) * 0.01);
  exact = exact + (0 - exact) * 0.01;
  if (dab % 50 === 0) seen.push(dab + ": " + rounded + " / " + exact.toFixed(1));
}
console.log("dabs: rounded each time / kept as a fraction");
console.log(seen.join("\n"));`,
              expect: [R`400: 50 / 3.6`] },
          ],
        },
        {
          cmd: "ارسم اللي اتغيّر بس",
          title: "غيّرت عنصر من ٢٠٠٠ والصفحة كلها بتتحسب من الأول: قيس، واحسب الفرق، واثبت إنه صح",
          learn: R`تقيس كل مرحلة قبل ما تحسّن، وتطلّع الفرق بين قايمتين بمقارنة سريعة، وتعيد حساب الجزء المتأثر بس، وتثبت بمئات الحالات العشوائية إن النتيجة نفس الحساب الكامل.`,
          out: R`نفس الصورة بالبايت، بشغل أقل بأكتر من ١٠ مرات، واختبار بيمسك النسخة اللي بتسيب آثار.`,
          ref: [
            { t: "MDN: performance.now()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now" },
            { t: "MDN: Array.prototype.with()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/with" },
            { t: "MDN: CanvasRenderingContext2D.clip()", url: "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/clip" },
          ],
          pre: [
            { to: "dsa/two pointers (sorted)", why: R`المقارنة من الأول ومن الآخر هي مؤشرين بيقربوا` },
            { to: "dsa/Big-O", why: R`هنا هتشوف إمتى نفس الـ Big-O بيفرق ١٠ مرات` },
          ],
          desc: R`عندك ٢٠٠٠ شكل على صفحة، والمستخدم حرّك واحد. أسهل كود: امسح كل حاجة وارسم الـ ٢٠٠٠ من الأول. صح دايمًا، وبطيء.

البديل بيمشي على تلات أسئلة:
1. **إيه اللي اتغيّر؟** قارن القايمة القديمة بالجديدة.
2. **أثّر على أنهي حتة؟** المستطيل اللي فيه القديم **و** الجديد.
3. **احسب الحتة دي بس**، بنفس كود الرسم الكامل.

الفكرة دي ورا React (بيقارن الشجرتين)، والـ incremental build، وأي تقرير بيتحدّث من غير ما يعيد حساب السنة كلها. وليها شرط: تثبت إن الناتج **نفس** الحساب الكامل، وإلا كسبت سرعة وخسرت الثقة.`,
          example: R`const W = 400, H = 300;
const boxOf = s => ({ x0: s.x - s.r, y0: s.y - s.r, x1: s.x + s.r + 1, y1: s.y + s.r + 1 });
const union = (a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) });
const clip = (a, b) => ({ x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1) });
const PAGE = { x0: 0, y0: 0, x1: W, y1: H };

function draw(pixels, shapes, box) {
  for (let y = box.y0; y < box.y1; y++) pixels.fill(0, y * W + box.x0, y * W + box.x1);
  for (const s of shapes) {
    const part = clip(boxOf(s), box);
    for (let y = part.y0; y < part.y1; y++)
      for (let x = part.x0; x < part.x1; x++)
        if ((x - s.x) ** 2 + (y - s.y) ** 2 <= s.r * s.r) pixels[y * W + x] = s.color;
  }
}
function changes(before, after) {
  const shorter = Math.min(before.length, after.length);
  let head = 0, tail = 0;
  while (head < shorter && before[head] === after[head]) head++;
  while (tail < shorter - head && before.at(-1 - tail) === after.at(-1 - tail)) tail++;
  return [...before.slice(head, before.length - tail), ...after.slice(head, after.length - tail)];
}
function update(pixels, before, after) {
  const touched = changes(before, after);
  if (touched.length === 0) return;
  const box = clip(touched.map(boxOf).reduce(union), PAGE);
  if (box.x0 < box.x1 && box.y0 < box.y1) draw(pixels, after, box);
}
const shapes = [{ x: 60, y: 60, r: 20, color: 1 }, { x: 200, y: 150, r: 30, color: 2 }, { x: 330, y: 90, r: 25, color: 3 }];
const moved = shapes.with(1, { ...shapes[1], x: 215 });
const quick = new Uint8Array(W * H), sure = new Uint8Array(W * H);
draw(quick, shapes, PAGE);
update(quick, shapes, moved);
draw(sure, moved, PAGE);
console.log("changed shapes:", changes(shapes, moved).length, "| same as a full redraw:", Buffer.compare(quick, sure) === 0);`,
          lines: [
            R`مقاس الصفحة بالبكسل: عرض وارتفاع.`,
            R`المستطيل اللي حوالين دايرة: من [[x - r]] لـ [[x + r]]. والـ [[+ 1]] لأن النهاية مش داخلة في العد.`,
            R`أصغر مستطيل بيضم اتنين.`,
            R`الجزء المشترك بين مستطيلين. لو مفيش، [[x0]] بيطلع أكبر من [[x1]].`,
            R`الصفحة كلها كمستطيل واحد، للرسم الكامل.`,
            R`الرسم: بيرسم **جوه مستطيل معيّن بس**. الرسم الكامل هو نفس الدالة مع [[PAGE]].`,
            R`امسح المستطيل صف صف. البكسلات array واحدة، والخانة [[(x, y)]] رقمها [[y * W + x]].`,
            R`ارسم كل الأشكال بترتيبها، عشان اللي فوق يفضل فوق.`,
            R`الجزء من الشكل اللي جوه المستطيل. لو بعيد، الـ loops اللي تحت مش هتلف ولا مرة.`,
            R`لف على صفوف الجزء ده...`,
            R`...وعلى كل عمود في الصف...`,
            R`...ولو البكسل جوه الدايرة لوّنه (فيثاغورس من غير جذر: أسرع ونفس النتيجة).`,
            R`نهاية الشكل.`,
            R`نهاية الرسم.`,
            R`إيه اللي اتغيّر بين القايمتين؟`,
            R`طول القايمة الأقصر، عشان العدّادين ميخرجوش برّه أي واحدة.`,
            R`عدّاد من الأول وعدّاد من الآخر.`,
            R`امشي من الأول طول ما **نفس الـ object** في الاتنين.`,
            R`ومن الآخر برضه، من غير ما تتخطى اللي اتعد من الأول.`,
            R`اللي في النص: القديم اللي اتشال + الجديد اللي دخل. الاتنين مهمين.`,
            R`نهاية [[changes]].`,
            R`حدّث الصورة اللي على الشاشة من القايمة القديمة للجديدة.`,
            R`الأشكال اللي ليها علاقة بالتغيير.`,
            R`مفيش تغيير: متعملش حاجة.`,
            R`مستطيل واحد بيضم كل المتغيّر، قديم وجديد، ومقصوص على الصفحة.`,
            R`لو فيه منه جزء باين، ارسم الأشكال الجديدة جواه بس.`,
            R`نهاية [[update]].`,
            R`تلات دواير للتجربة، كل واحدة بلون (رقم).`,
            R`النسخة الجديدة: [[with]] بترجّع array جديدة فيها عنصر واحد متغيّر، والباقي نفس الـ objects بالظبط.`,
            R`صورتين: واحدة هنحدّثها، وواحدة هنرسمها كاملة للمقارنة.`,
            R`ارسم القديم كله على الصورة الأولى.`,
            R`وحدّث الجزء المتغيّر بس.`,
            R`والصورة التانية من الأول خالص.`,
            R`قارن الصورتين بايت بايت.`,
          ],
          try: R`شغّل المثال. وبعدين غيّر الشكل في مكانه ([[shapes[1].x = 215]]) بدل [[with]]، وناده [[update(quick, shapes, shapes)]]. إيه اللي حصل وليه؟`,
          sol: R`~~~text الناتج
changed shapes: 2 | same as a full redraw: true
~~~

شكلين في الفرق: الدايرة القديمة والجديدة.

ولما بتغيّر في المكان، [[update]] مش بتعمل أي حاجة: القايمتين فيهم نفس الـ objects، و [[===]] بتقارن **هوية** الـ object مش محتواه. ده السطر الأخير في تجربة الفرق:

~~~text الناتج
replace the middle: c c2
add at the end:     c
remove the first:   a
nothing changed:    (nothing)
two far changes:    a b c d e a2 b c d e2
edited in place:    (nothing)
~~~

عشان كده React وغيرها بيطلبوا منك متعدّلش الـ state في مكانها: السرعة كلها مبنية على إن «نفس الـ object = نفس المحتوى».`,
          flag: "script",
          deep: {
            why: R`أول ما البيانات تكبر، «احسب كل حاجة كل مرة» بتبدأ تتأخر: جدول بيتهته مع كل حرف، وتقرير بياخد دقيقة عشان فاتورة واحدة اتعدلت. والحل الغلط إنك تحسّن الحساب نفسه ٢٠٪. الحل الصح متعملوش أصلًا للي متغيّرش.`,
            how: R`المقارنة من الناحيتين بتاخد [[O(n)]]، بس كل خطوة فيها مقارنة عنوانين وبس، فـ ٢٠٠٠ عنصر بياخدوا أجزاء صغيرة من المللي ثانية. والرسم هو الغالي: كل شكل فيه مئات البكسلات. فبنشتري شغل رخيص عشان نوفّر الغالي.

المستطيل تقريب: ممكن يضم بكسلات متغيرتش، وده مش غلط، شوية شغل زيادة بس. المهم إنه عمره ما **ينقص** عن المتغيّر.`,
            when: R`لما القياس يقول إن إعادة الحساب هي الغالية، والتغييرات صغيرة بالنسبة للكل. لو كل حاجة بتتغير كل مرة (فيديو، لعبة)، الفرق مش هيوفّر حاجة. ولو العملية أصلًا مللي ثانية، سيبها كاملة: كود أبسط ومفيش باجات آثار.`,
            mistakes: R`تحسّن قبل ما تقيس. وترسم مكان الشكل الجديد وتنسى القديم. وتقارن وانت بتعدّل في المكان. وتختبر على مثالين بإيدك. وتنسى إن تعديلين بعيد عن بعض بيعملوا مستطيل بحجم الصفحة. وتخلي كود «الجزء» غير كود «الكل»، فيختلفوا مع الوقت.`,
          },
          teach: R`> **عشان تشغّل بلوكات الدرس:** انقل الثوابت والدوال من المثال لملف اسمه [[dirty-lib.mjs]] (من غير سطور التجربة والطباعة اللي في الآخر)، وآخر سطر فيه [[export { W, H, PAGE, boxOf, union, clip, draw, changes, update };]]. أي بلوك بيبدأ بـ [[import]] من الملف ده، احفظه جنبه بأي اسم آخره [[.mjs]] وشغّله بـ [[node]].

## ١. قيس الأول

الشكوى: «التحريك بيقطّع». وأول تخمين كان نسخ القايمة، لأنها ٢٠٠٠ object جديدة كل فريم. قبل ما نلمس حاجة، نقيس كل مرحلة لوحدها:

~~~js
import { W, H, PAGE, draw } from "./dirty-lib.mjs";
const shapes = Array.from({ length: 2000 }, (_, i) => ({ x: (i * 97) % W, y: (i * 61) % H, r: 6 + (i % 9), color: 1 + (i % 200) }));
const pixels = new Uint8Array(W * H);
const spent = {};
function stage(name, work) {
  const start = performance.now(), result = work();
  spent[name] = (spent[name] ?? 0) + performance.now() - start;
  return result;
}
for (let frame = 0; frame < 60; frame++) {
  const list = stage("copy the list", () => shapes.map(s => ({ ...s })));
  stage("sort by colour", () => list.toSorted((a, b) => a.color - b.color));
  stage("draw the page", () => draw(pixels, list, PAGE));
  stage("save as text", () => JSON.stringify(list));
}
const total = Object.values(spent).reduce((a, b) => a + b);
for (const [name, ms] of Object.entries(spent).sort((a, b) => b[1] - a[1]))
  console.log(name.padEnd(16), (ms / 60).toFixed(2).padStart(6), "ms per frame", Math.round((ms / total) * 100) + "%");
~~~

~~~text الناتج (Node 24 على ويندوز، الأرقام بتختلف من جهاز لجهاز)
draw the page      6.77 ms per frame 84%
save as text       0.82 ms per frame 10%
sort by colour     0.33 ms per frame 4%
copy the list      0.16 ms per frame 2%
~~~

النسخ ٢٪. لو كنا خلّيناه بصفر، المستخدم مش هيحس بأي فرق. والرسم ٨٤٪: هنا الشغل.

[[stage]] حيلة صغيرة تنفع في أي مكان: بتشغّل الدالة وتجمع وقتها تحت اسم. قيس **المجموع على فريمات كتير**، مش فريم واحد.

---

## ٢. الفرق بين قايمتين

~~~js
import { changes } from "./dirty-lib.mjs";
const [a, b, c, d, e] = ["a", "b", "c", "d", "e"].map(name => ({ name }));
const names = list => list.map(s => s.name).join(" ") || "(nothing)";
const newC = { name: "c2" };
console.log("replace the middle:", names(changes([a, b, c, d, e], [a, b, newC, d, e])));
console.log("add at the end:    ", names(changes([a, b], [a, b, c])));
console.log("remove the first:  ", names(changes([a, b, c], [b, c])));
console.log("nothing changed:   ", names(changes([a, b, c], [a, b, c])));
console.log("two far changes:   ", names(changes([a, b, c, d, e], [{ name: "a2" }, b, c, d, { name: "e2" }])));
c.name = "changed in place";
console.log("edited in place:   ", names(changes([a, b, c], [a, b, c])));
~~~

~~~text الناتج
replace the middle: c c2
add at the end:     c
remove the first:   a
nothing changed:    (nothing)
two far changes:    a b c d e a2 b c d e2
edited in place:    (nothing)
~~~

بنشيل المتشابه من الأول، والمتشابه من الآخر، واللي في النص هو المتغيّر. بسيطة، وبتجاوب صح على أغلب التعديلات اليومية: تغيير عنصر، أو إضافة، أو حذف.

بص على [[two far changes]]: عنصرين بعيد عن بعض اتغيّروا، فكل اللي بينهم اتحسب متغيّر. مش غلط، بس بيضيّع الفايدة. نقيسها على ٢٠٠٠ شكل، واحد من الأول وواحد من الآخر اتحركوا:

~~~js
import { W, H, PAGE, draw, changes, update } from "./dirty-lib.mjs";
const shapes = Array.from({ length: 2000 }, (_, i) => ({ x: (i * 97) % W, y: (i * 61) % H, r: 6 + (i % 9), color: 1 + (i % 200) }));
const one = shapes.with(3, { ...shapes[3], x: shapes[3].x + 5 });
const both = one.with(1996, { ...one[1996], x: one[1996].x + 5 });
const pixels = new Uint8Array(W * H);
draw(pixels, shapes, PAGE);
function median(run) {
  const times = [];
  for (let i = 0; i < 31; i++) { draw(pixels, shapes, PAGE); const start = performance.now(); run(); times.push(performance.now() - start); }
  return times.sort((a, b) => a - b)[15].toFixed(2);
}
console.log("two far edits, one update: ", changes(shapes, both).length, "shapes,", median(() => update(pixels, shapes, both)), "ms");
console.log("two far edits, two updates:", changes(shapes, one).length + changes(one, both).length, "shapes,", median(() => { update(pixels, shapes, one); update(pixels, one, both); }), "ms");
~~~

~~~text الناتج (Node 24 على ويندوز، وسيط ٣١ تشغيلة)
two far edits, one update:  3988 shapes, 3.34 ms
two far edits, two updates: 4 shapes, 0.13 ms
~~~

الحل لو بتحصل كتير: حدّث بعد كل تعديل لوحده، أو اعمل مفتاح لكل عنصر وقارن بيه (اللي [[key]] في React بيعمله).

---

## ٣. الحتة المتأثرة، ومنها المكان القديم

~~~js
const box = clip(touched.map(boxOf).reduce(union), PAGE);
~~~

من جوه لبرة: مستطيل لكل شكل متغيّر، وبعدين [[reduce(union)]] بيضمهم اتنين اتنين لحد ما يبقى واحد، وبعدين نقصه على الصفحة.

والمكسب:

~~~js
import { W, H, PAGE, draw, update } from "./dirty-lib.mjs";
const shapes = Array.from({ length: 2000 }, (_, i) => ({ x: (i * 97) % W, y: (i * 61) % H, r: 6 + (i % 9), color: 1 + (i % 200) }));
const moved = shapes.with(1000, { ...shapes[1000], x: 210, y: 140 });
const pixels = new Uint8Array(W * H);
draw(pixels, shapes, PAGE);
function median(run) {
  const times = [];
  for (let i = 0; i < 31; i++) { const start = performance.now(); run(i); times.push(performance.now() - start); }
  return times.sort((a, b) => a - b)[15];
}
const whole = median(() => draw(pixels, moved, PAGE));
const part = median(i => (i % 2 ? update(pixels, moved, shapes) : update(pixels, shapes, moved)));
console.log("whole page:", whole.toFixed(2), "ms | changed box only:", part.toFixed(2), "ms |", Math.round(whole / part) + "x");
~~~

~~~text الناتج (Node 24 على ويندوز، وسيط ٣١ تشغيلة)
whole page: 6.83 ms | changed box only: 0.28 ms | 24x
~~~

---

## ٤. أهم جزء: الإثبات

أشهر باج في الطريقة دي **الأثر**: الشكل اتحرك وسايب وراه نسخة قديمة، لأننا رسمنا مكانه الجديد ونسينا نمسح القديم. وده ممكن يعدّي من تجربة سريعة، لو المكانين متداخلين.

بدل ما نفكر في كل الحالات، نخلي الكمبيوتر يلاقيها: ٥٠٠ تعديل عشوائي (تغيير وحذف وإضافة)، وبعد كل واحد نقارن بالرسم الكامل بايت بايت:

~~~js
import { W, H, PAGE, boxOf, union, clip, draw, changes, update } from "./dirty-lib.mjs";
let seed = 3;
const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
const shape = () => ({ x: random(W), y: random(H), r: 3 + random(20), color: 1 + random(250) });
function firstDifference(fast, rounds) {
  let list = Array.from({ length: 40 }, shape);
  const quick = new Uint8Array(W * H), sure = new Uint8Array(W * H);
  draw(quick, list, PAGE);
  for (let i = 1; i <= rounds; i++) {
    const at = random(list.length), kind = random(3);
    const next = kind === 0 ? list.with(at, shape()) : kind === 1 && list.length > 5 ? list.toSpliced(at, 1) : list.toSpliced(at, 0, shape());
    fast(quick, list, next);
    draw(sure, next, PAGE);
    if (Buffer.compare(quick, sure) !== 0) return "differs at edit " + i;
    list = next;
  }
  return "same in all " + rounds + " edits";
}
function newBoxOnly(pixels, before, after) {
  const touched = changes(before, after).filter(s => after.includes(s));
  if (touched.length > 0) draw(pixels, after, clip(touched.map(boxOf).reduce(union), PAGE));
}
console.log("update:      ", firstDifference(update, 500));
console.log("new box only:", firstDifference(newBoxOnly, 500));
~~~

~~~text الناتج
update:       same in all 500 edits
new box only: differs at edit 2
~~~

النسخة اللي نسيت القديم وقعت عند التعديل التاني. الفكرة اسمها **اختبار تفاضلي**: عندك طريقة بطيئة مضمونة وطريقة سريعة، فالبطيئة هي الإجابة النموذجية. ومش محتاج تعرف الناتج الصح، محتاج الاتنين يتفقوا بس.

---

## ٥. نفس الفكرة من غير رسم

مجموع عربة فيها ١٠٠٠ سطر، واتغيّر سطر:

~~~js
let work = 0;
const lineTotal = line => { work++; return line.price * line.count; };
function createCart(lines) {
  let total = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  return {
    get total() { return total; },
    replace(at, next) {
      total += lineTotal(next) - lineTotal(lines[at]);
      lines = lines.with(at, next);
    },
    recount: () => lines.reduce((sum, line) => sum + line.price * line.count, 0),
  };
}
const cart = createCart(Array.from({ length: 1000 }, (_, i) => ({ price: 5 + (i % 7), count: 1 + (i % 3) })));
console.log("first count:", work, "lines, total", cart.total);
work = 0;
cart.replace(500, { price: 10, count: 4 });
console.log("one change: ", work, "lines, total", cart.total, cart.total === cart.recount() ? "(same as a full recount)" : "(WRONG)");
~~~

~~~text الناتج
first count: 1000 lines, total 15985
one change:  2 lines, total 16001 (same as a full recount)
~~~

اطرح القديم، وزوّد الجديد: سطرين بدل ألف. و [[recount]] موجودة عشان نتأكد. ومع فلوس بكسور خد بالك: الجمع والطرح المتكرر بيجمّع أخطاء تقريب صغيرة، فاحسب بالقروش (أعداد صحيحة)، أو أعد الحساب الكامل كل فترة.

ونفسها في تنعيم صف أرقام: كل نقطة متوسط جيرانها، والمجموع بيتزحلق (اطرح اللي خرج وزوّد اللي دخل) بدل ما يتجمع من الأول:

~~~js
let reads = 0;
const row = Array.from({ length: 2000 }, (_, i) => (i % 50 < 25 ? 200 : 40));
const read = i => { reads++; return row[Math.min(row.length - 1, Math.max(0, i))]; };
function blurAgain(radius) {
  return row.map((_, x) => { let sum = 0; for (let k = -radius; k <= radius; k++) sum += read(x + k); return sum / (2 * radius + 1); });
}
function blurSliding(radius) {
  let sum = 0;
  for (let k = -radius; k <= radius; k++) sum += read(k);
  return row.map((_, x) => { const value = sum / (2 * radius + 1); sum += read(x + radius + 1) - read(x - radius); return value; });
}
for (const radius of [2, 20, 200]) {
  reads = 0; const a = blurAgain(radius); const slow = reads;
  reads = 0; const b = blurSliding(radius);
  console.log("radius", String(radius).padStart(3), " from the start:", String(slow).padStart(6), "reads | sliding:", reads, "reads |", a.every((v, i) => Math.abs(v - b[i]) < 1e-9) ? "same result" : "DIFFERENT");
}
~~~

~~~text الناتج
radius   2  from the start:  10000 reads | sliding: 4005 reads | same result
radius  20  from the start:  82000 reads | sliding: 4041 reads | same result
radius 200  from the start: 802000 reads | sliding: 4401 reads | same result
~~~

مع نص قطر ٢٠٠ القراءات قلّت من ٨٠٢ ألف لـ ٤ آلاف، والأهم إن التكلفة بقت **مش بتزيد** مع نص القطر.

---

## الخلاصة

| الخطوة | القاعدة |
|---|---|
| قبل أي تحسين | قيس كل مرحلة، واشتغل على الأكبر |
| إيه اتغيّر؟ | متشابه من الأول ومن الآخر، والباقي متغيّر |
| الشرط | متعدّلش في المكان: object جديد لكل تغيير |
| الحتة المتأثرة | القديم **و** الجديد |
| نفس الكود | الرسم الكامل = الجزئي مع مستطيل الصفحة |
| الإثبات | مئات التعديلات العشوائية ضد الحساب الكامل |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب:** دايرة نص قطرها ١٠ اتحركت من [[(50, 40)]] لـ [[(80, 40)]]. اكتب مستطيل القديم، والجديد، والضم. كام بكسل هيتعاد من صفحة ٤٠٠ × ٣٠٠؟`, done: R`التلات مستطيلات صح، والنسبة أقل من ١٪.`, sol: R`~~~js
import { boxOf, union } from "./dirty-lib.mjs";
const before = { x: 50, y: 40, r: 10 }, after = { x: 80, y: 40, r: 10 };
const box = union(boxOf(before), boxOf(after));
console.log(JSON.stringify(boxOf(before)), JSON.stringify(boxOf(after)));
console.log(JSON.stringify(box), (box.x1 - box.x0) * (box.y1 - box.y0), "pixels of", 400 * 300);
~~~

الملف [[dirty-lib.mjs]] فيه دوال المثال.

~~~text الناتج
{"x0":40,"y0":30,"x1":61,"y1":51} {"x0":70,"y0":30,"x1":91,"y1":51}
{"x0":40,"y0":30,"x1":91,"y1":51} 1071 pixels of 120000
~~~

[[1071]] من ١٢٠ ألف: ٠.٩٪. لو مستطيل القديم اتنسى، الجزء من ٤٠ لـ ٧٠ هيفضل فيه نص الدايرة القديمة.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** قايمة HTML فيها ١٠٠٠ صف، وكل صف نصه بيتبني من object. اكتب [[buildList(rows, cache)]] بتعيد بناء الصفوف الجديدة بس، وبتعدّ بنت كام. والنص النهائي لازم يساوي البناء الكامل.`, done: R`أول مرة ١٠٠٠، وبعد تعديل واحد ١، والنصين متطابقين، والصف القديم مش قاعد في الكاش.`, sol: R`~~~js
function buildList(rows, before) {
  let asked = 0;
  const cache = before ?? new Map();
  const next = new Map(rows.map(row => {
    if (cache.has(row)) return [row, cache.get(row)];
    asked++;
    return [row, "<li>" + row.name + ": " + row.price + "</li>"];
  }));
  return { html: [...next.values()].join(""), cache: next, asked };
}
const rows = Array.from({ length: 1000 }, (_, i) => ({ name: "item " + i, price: i }));
const first = buildList(rows, null);
const edited = rows.with(400, { ...rows[400], price: 9 });
const second = buildList(edited, first.cache);
console.log("first time:", first.asked, "rows built | one edit:", second.asked, "row built");
console.log("same as building everything:", second.html === buildList(edited, null).html);
console.log("the old row is still in the cache:", second.cache.has(rows[400]));
~~~

~~~text الناتج
first time: 1000 rows built | one edit: 1 row built
same as building everything: true
the old row is still in the cache: false
~~~

مفتاح الكاش هو الـ object نفسه، فأي صف متغيّرش بيرجع جاهز. و [[next]] بيتبني من جديد كل مرة من الصفوف الموجودة بس، فالصفوف المحذوفة بتخرج لوحدها والذاكرة متكبرش. لو كنت بتضيف على نفس الـ [[Map]] كان هيكبر للأبد.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** زميلك كتب:
~~~js
function newBoxOnly(pixels, before, after) {
  const touched = changes(before, after).filter(s => after.includes(s));
  if (touched.length > 0) draw(pixels, after, clip(touched.map(boxOf).reduce(union), PAGE));
}
~~~
فيه حالتين غلط، واحدة للتحريك وواحدة للحذف. اوصفهم، وصلّح.`, done: R`وصفت الحالتين بمثال لكل واحدة، والاختبار العشوائي عدّى ٥٠٠ تعديل بعد التصليح.`, sol: R`1. **تحريك:** [[filter]] شالت الشكل القديم، فالمستطيل حوالين الجديد بس، والقديم فاضل على الصفحة.
2. **حذف:** مفيش أي شكل جديد، فـ [[touched]] فاضية ومفيش رسم أصلًا، والشكل المحذوف لسه باين.

~~~js
function update(pixels, before, after) {
  const touched = changes(before, after);
  if (touched.length === 0) return;
  const box = clip(touched.map(boxOf).reduce(union), PAGE);
  if (box.x0 < box.x1 && box.y0 < box.y1) draw(pixels, after, box);
}
~~~

~~~text الناتج
update:       same in all 500 edits
new box only: differs at edit 2
~~~

اللي بيغلّط هنا إن [[filter]] شكلها منطقي: «ارسم الموجود بس». بس المستطيل مش «هرسم إيه»، هو «**همسح فين**»، والمسح محتاج القديم.` },
            { lvl: 'تحدي', t: R`**قارن وقرر:** في المثال، المكسب حوالي ١٠ لـ ٢٥ مرة. قلل الأشكال لـ ٥٠ بدل ٢٠٠٠ وقيس تاني. هل لسه يستاهل الكود الزيادة؟ اكتب قرارك في سطرين بالأرقام.`, done: R`عندك رقمين بالمللي ثانية للـ ٥٠، وقرار مربوط بميزانية الفريم (حوالي ١٦ مللي).`, sol: R`~~~js
import { W, H, PAGE, draw, update } from "./dirty-lib.mjs";
const shapes = Array.from({ length: 50 }, (_, i) => ({ x: (i * 97) % W, y: (i * 61) % H, r: 6 + (i % 9), color: 1 + (i % 200) }));
const moved = shapes.with(25, { ...shapes[25], x: 210, y: 140 });
const pixels = new Uint8Array(W * H);
draw(pixels, shapes, PAGE);
function median(run) {
  const times = [];
  for (let i = 0; i < 31; i++) { const start = performance.now(); run(i); times.push(performance.now() - start); }
  return times.sort((a, b) => a - b)[15];
}
const whole = median(() => draw(pixels, moved, PAGE));
const part = median(i => (i % 2 ? update(pixels, moved, shapes) : update(pixels, shapes, moved)));
console.log("whole page:", whole.toFixed(2), "ms | changed box only:", part.toFixed(2), "ms |", Math.round(whole / part) + "x");
~~~

~~~text الناتج (Node 24 على ويندوز)
whole page: 0.22 ms | changed box only: 0.05 ms | 4x
~~~

إجابة نموذجية: «مع ٥٠ شكل الرسم الكامل أقل بكتير من ١٦ مللي ثانية، فالمستخدم مش هيحس بأي فرق، ومش هنضيف كود يتصان واختبار عشان حاجة مش محسوسة. هنراجع القرار لو الأشكال عدّت الألف.» النسبة لوحدها بتخدع: «أسرع ٤ مرات» من رقم صغير جدًا لرقم أصغر مش مكسب.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const W = 400, H = 300;
const boxOf = s => ({ x0: s.x - s.r, y0: s.y - s.r, x1: s.x + s.r + 1, y1: s.y + s.r + 1 });
const union = (a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) });
const clip = (a, b) => ({ x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1) });
const PAGE = { x0: 0, y0: 0, x1: W, y1: H };

function draw(pixels, shapes, box) {
  for (let y = box.y0; y < box.y1; y++) pixels.fill(0, y * W + box.x0, y * W + box.x1);
  for (const s of shapes) {
    const part = clip(boxOf(s), box);
    for (let y = part.y0; y < part.y1; y++)
      for (let x = part.x0; x < part.x1; x++)
        if ((x - s.x) ** 2 + (y - s.y) ** 2 <= s.r * s.r) pixels[y * W + x] = s.color;
  }
}
function changes(before, after) {
  const shorter = Math.min(before.length, after.length);
  let head = 0, tail = 0;
  while (head < shorter && before[head] === after[head]) head++;
  while (tail < shorter - head && before.at(-1 - tail) === after.at(-1 - tail)) tail++;
  return [...before.slice(head, before.length - tail), ...after.slice(head, after.length - tail)];
}
function update(pixels, before, after) {
  const touched = changes(before, after);
  if (touched.length === 0) return;
  const box = clip(touched.map(boxOf).reduce(union), PAGE);
  if (box.x0 < box.x1 && box.y0 < box.y1) draw(pixels, after, box);
}
const shapes = [{ x: 60, y: 60, r: 20, color: 1 }, { x: 200, y: 150, r: 30, color: 2 }, { x: 330, y: 90, r: 25, color: 3 }];
const moved = shapes.with(1, { ...shapes[1], x: 215 });
const quick = new Uint8Array(W * H), sure = new Uint8Array(W * H);
draw(quick, shapes, PAGE);
update(quick, shapes, moved);
draw(sure, moved, PAGE);
console.log("changed shapes:", changes(shapes, moved).length, "| same as a full redraw:", Buffer.compare(quick, sure) === 0);`,
              expect: [R`changed shapes: 2 | same as a full redraw: true`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`let work = 0;
const lineTotal = line => { work++; return line.price * line.count; };
function createCart(lines) {
  let total = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  return {
    get total() { return total; },
    replace(at, next) {
      total += lineTotal(next) - lineTotal(lines[at]);
      lines = lines.with(at, next);
    },
    recount: () => lines.reduce((sum, line) => sum + line.price * line.count, 0),
  };
}
const cart = createCart(Array.from({ length: 1000 }, (_, i) => ({ price: 5 + (i % 7), count: 1 + (i % 3) })));
console.log("first count:", work, "lines, total", cart.total);
work = 0;
cart.replace(500, { price: 10, count: 4 });
console.log("one change: ", work, "lines, total", cart.total, cart.total === cart.recount() ? "(same as a full recount)" : "(WRONG)");`,
              expect: [R`one change:  2 lines`, R`(same as a full recount)`] },
          ],
        },
      ]
    },
]);
