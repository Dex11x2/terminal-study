// تكملة تاب dsa: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/dsa/01.js (شرح حقول الدرس في أوله)
MORE("dsa", [
    {
      t: "الشبكات والصور: خوارزميات على بكسلات",
      l: 3,
      n: "التلوين والتحديد، وسد الفتحات بالمسافات، وتصغير الصور والتقريب، ورسم اللي اتغيّر بس",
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
            R`زوّد العدّاد.`,
            R`حط الجيران الأربعة: تحت وفوق ويمين وشمال. الفحص بيحصل لما ييجي دورهم.`,
            R`نهاية الـ while: الـ stack فضي، يعني مفيش خانة متصلة فاضلة.`,
            R`رجّع عدد الخانات اللي اتلوّنت.`,
            R`نهاية الدالة.`,
            R`الرسمة: [[#]] خط، و [[.]] فاضي.`,
            R`صف فاضي فوق الشكل.`,
            R`الحافة اللي فوق.`,
            R`جوه الشكل ٤ خانات فاضية. الضغطة هنا.`,
            R`الشكل بيوسع ناحية اليمين.`,
            R`٦ خانات فاضية في الصف ده.`,
            R`الحافة اللي تحت.`,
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

التضييق: نفس الضغطة بلون تاني بتخلص على طول. الفرق الوحيد هو إن اللون الجديد = القديم. نجرّبها على ٤ خانات من غير سطر الحماية، ونوقفها بعد ١٠٠ ألف قراية:

~~~text الناتج
another colour: done after 22 reads
same colour: 100000 reads and still running
~~~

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
            R`...ومن الشمال لليمين.`,
            R`المسافة = أقل حاجة من: اللي معاك، أو جار اتحسب قبلك (شمال أو فوق) + 3، أو ركن من فوق + 4.`,
            R`المرور التاني: من تحت لفوق...`,
            R`...ومن اليمين للشمال.`,
            R`نفس الحسبة بالجيران التانيين (يمين وتحت وركنين تحت)، فالمسافة بتوصل من كل النواحي.`,
            R`رجّع جدول المسافات.`,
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
            R`...بص على جيرانها.`,
            R`متلوّنة أو معروف إنها ورا فتحة: سيبها.`,
            R`الجيب: كل المتصل بالجار ده ولسه متلوّنش.`,
            R`لو كل خانات الجيب ضيقة، يبقى طرف مدبب من نفس الشكل. لو فيه مكان واسع، يبقى أوضة تانية ورا الفتحة.`,
            R`ضيف الجيب كله للمجموعة اللي يخصها.`,
            R`نهاية المشي على الجيران.`,
            R`ارسم النتيجة: الخانة المتلوّنة [[o]]، والباقي زي ما هو.`,
            R`قطّع النص الطويل لصفوف تاني، والصفوف تحت بعض.`,
            R`نهاية الجردل.`,
            R`رسمة التجربة: أوضة بابها في الناحية اليمين بعرض خانة واحدة.`,
            R`صف فاضي برّه.`,
            R`الحيطة اللي فوق.`,
            R`أول صف جوه.`,
            R`هنا الباب: مفيش [[#]] في الآخر.`,
            R`آخر صف جوه.`,
            R`الحيطة اللي تحت.`,
            R`صف فاضي برّه.`,
            R`نهاية الرسمة.`,
            R`جردل من غير سد: هيغرّق الصفحة.`,
            R`جردل بيسد فتحة عرضها 1.`,
          ],
          try: R`شغّل المثال. وبعدين وسّع الباب لخانتين تلاتة (احذف [[#]] من الصف اللي فوقه واللي تحته)، وجرّب [[gap]] من 0 لـ 4. من عند أنهي رقم اللون بيقف؟`,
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

ولو جرّبت كل عرض باب مع كل [[gap]] على أوضة أكبر:

~~~text الناتج
gap 0 hole 1 leaks | hole 2 leaks | hole 3 leaks | hole 4 leaks | hole 5 leaks
gap 1 hole 1 closed | hole 2 closed | hole 3 leaks | hole 4 leaks | hole 5 leaks
gap 2 hole 1 closed | hole 2 closed | hole 3 leaks | hole 4 leaks | hole 5 leaks
gap 3 hole 1 closed | hole 2 closed | hole 3 closed | hole 4 closed | hole 5 leaks
gap 4 hole 1 closed | hole 2 closed | hole 3 closed | hole 4 closed | hole 5 leaks
gap 5 hole 1 closed | hole 2 closed | hole 3 closed | hole 4 closed | hole 5 closed
~~~

لاحظ إن [[gap 1]] بيسد باب بعرض 2 كمان، و [[gap 3]] بيسد 4: المسافة بتتقاس من الناحيتين، فخانة في باب بعرض 1 وخانة في باب بعرض 2 الاتنين جنب خط على طول ([[d = 3]]). الإعداد معناه «سد **على الأقل** العرض ده».`,
          flag: "script",
          deep: {
            why: R`ده مثال على حركة بتتكرر في الخوارزميات: لما السؤال المباشر («فاضية ولا لأ؟») مش كفاية، احسب الأول رقم أغنى لكل خانة، وبعدين القرار يبقى سطر. نفس الجدول ينفع في «ابعد عن الحيطان وانت بتلاقي طريق»، وفي «اعمل حد حوالين النص»، وفي قياس سُمك خط.`,
            how: R`المسافة الحقيقية محتاجة تقارن كل خانة بكل خط. بدلها بنمشي مرورين، وكل خانة بتاخد من جيرانها اللي اتحسبوا قبلها. الخطوة المستقيمة بـ 3 والركن بـ 4، لأن 4 ÷ 3 = 1.33 قريبة من طول القطر الحقيقي 1.41، وبأرقام صحيحة. الاسم المعروف chamfer 3-4.

الوقت [[O(rows × cols)]] ومش بيزيد مع عدد الخطوط: الشبكة بتتمشي مرتين وخلاص.`,
            when: R`جردل في برنامج رسم أو تلوين، وعزل قطع في صورة ممسوحة ضوئيًا، ومسار روبوت لازم يبعد عن الحيطة. ولو الرسمة أشكال فيكتور والخطوط عندك كإحداثيات، ممكن تقفل الفتحة بمد طرف الخط بدل ما تشتغل على البكسلات.`,
            mistakes: R`تقف عند الخطوة ١ وتفتكر إنك خلصت، فالأطراف تطلع فاضية. وتخلي السد شغال دايمًا من غير إعداد، فاللي عنده باب مقصود ميعرفش يلوّن منه. وتنسى حالة الضغط جنب الخط، فالجردل ميعملش حاجة. وتفتكر إن رقم الإعداد عرض الفتحة بالظبط. وتقرّر إن الخط «قسم الشكل» من منتصفه، والمستخدم شايف طرفه المدوّر واصل للحافة.`,
          },
          teach: R`## العَرَض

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

لو الفتحة جنب الطرف المدبب بالظبط، الطرف واللي برّه بيبقوا جيب واحد فيه مكان واسع، فالطرف بيفضل فاضي:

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

ده اختيار: نسيب حتة صغيرة المستخدم يكمّلها بضغطة، أحسن ما اللون يغرّق الصفحة. واكتب الحد ده في الوثائق، متسيبهوش مفاجأة.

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

والمقارنة بـ [[distanceToWall]] من المثال (بنقسم على 3 عشان نرجع لوحدة الخانة):

~~~js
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

الخطأ أقل من ٦٪، وفي فتحة عرضها خانات قليلة ده مش هيغيّر القرار. والوقت الفرق فيه بيكبر مع الصورة: الدقيقة بتضرب عدد الخانات في عدد الخطوط، والمرورين عدد الخانات بس.` },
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
      ]
    },
    {
      t: "الحركة والإحداثيات",
      l: 3,
      n: "easing و lerp، والتنصيف على دالة متزايدة، والتحويل بين الإحداثيات المحلية والعالمية، وتنعيم القراءات من غير تأخير",
      items: [
        {
          cmd: "lerp و easing",
          title: "أي حركة = رقم بين رقمين: lerp للمكان، و easing للإحساس",
          learn: R`تحوّل الوقت لنسبة من 0 لـ 1، وتحسب أي قيمة بين طرفين بـ [[lerp]]، وتكتب أربع دوال easing من دماغك، وتعرف إمتى الزوم محتاج معادلة تانية، وليه حركة «قرّب ١٠٪ كل فريم» بتختلف من شاشة لشاشة.`,
          out: R`أربع كور بتمشي نفس المسافة في نفس الوقت بأربع أحاسيس مختلفة، ودالة [[valueAt(tween, now)]] تنفع لأي قيمة.`,
          ref: [
            { t: "MDN: easing-function (CSS)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
            { t: "MDN: requestAnimationFrame()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame" },
            { t: "W3C: CSS Easing Functions Level 2 (فيها linear() لأشكال زي الارتداد)", url: "https://www.w3.org/TR/css-easing-2/" },
          ],
          pre: [
            { to: "js/canvas: ارسم أشكال وحرّكها", why: R`هناك حرّكنا بالسرعة × الوقت، وهنا الحركة ليها بداية ونهاية معروفين` },
            { to: "css/cubic-bezier و steps و linear", why: R`نفس الفكرة لما المتصفح هو اللي بيحسبها` },
          ],
          desc: R`قايمة بتنزل، ورقم بيعدّ لحد ١٠٠، ولون بيفتّح: كلهم نفس السؤال: «القيمة كانت كام، وهتبقى كام، واحنا فين دلوقتي؟».

الإجابة خطوتين:
• **النسبة** [[t]]: فات قد إيه من المدة، من 0 (البداية) لـ 1 (النهاية).
• **[[lerp(a, b, t)]]** (اختصار linear interpolation): القيمة اللي عند النسبة دي بين [[a]] و [[b]].

وبينهم دالة صغيرة اسمها **easing** بتغيّر النسبة نفسها: تبدأ بالراحة، أو تنتهي بالراحة. هي اللي بتفرّق بين حركة آلية وحركة طبيعية.`,
          example: R`const lerp = (a, b, t) => a + (b - a) * t;
const ease = {
  linear: t => t,
  in: t => t * t,
  out: t => t * (2 - t),
  inOut: t => t * t * (3 - 2 * t),
};
function valueAt(tween, now) {
  const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
  return lerp(tween.from, tween.to, ease[tween.ease](t));
}
for (const name of Object.keys(ease)) {
  const tween = { from: 0, to: 100, start: 0, length: 1000, ease: name };
  const row = [0, 250, 500, 750, 1000].map(now => valueAt(tween, now).toFixed(1).padStart(6));
  console.log(name.padEnd(7), row.join(""));
}`,
          lines: [
            R`القيمة بين [[a]] و [[b]]: ابدأ من [[a]]، وزوّد جزء [[t]] من المسافة. عند [[t = 0]] الناتج [[a]]، وعند 1 الناتج [[b]].`,
            R`الدوال الأربعة في object واحد، عشان نختار بالاسم.`,
            R`من غير easing: النسبة زي ما هي، والسرعة ثابتة.`,
            R`بيبدأ بطيء: مربع رقم أقل من 1 بيبقى أصغر منه ([[0.25]] بتبقى [[0.0625]]).`,
            R`بينتهي بطيء: عكسها، بيجري في الأول ويهدّى قبل ما يوصل.`,
            R`بطيء من الناحيتين. اسمها المعروف smoothstep.`,
            R`نهاية الـ object.`,
            R`القيمة دلوقتي: بتاخد وصف الحركة، والوقت الحالي.`,
            R`النسبة = اللي فات ÷ المدة. و [[Math.max(0, ...)]] و [[Math.min(1, ...)]] بيمنعوها تخرج برّه 0 و 1 (قبل ما الحركة تبدأ، أو بعد ما تخلص).`,
            R`عدّي النسبة على دالة الـ easing المختارة، وبعدين [[lerp]] بين الطرفين.`,
            R`نهاية الدالة.`,
            R`جرّب الأربع دوال على نفس الحركة.`,
            R`وصف الحركة: من 0 لـ 100، في ١٠٠٠ مللي ثانية. مفيش أي كود متكرر، بس بيانات.`,
            R`القيمة عند ٥ أوقات، برقم عشري واحد، ومتحاذية.`,
            R`اطبع الاسم والقيم.`,
            R`نهاية الـ loop.`,
          ],
          try: R`شغّل المثال، وبص على عمود النص (٥٠٠ مللي ثانية). وبعدين زوّد حركة لون: [[mix(from, to, t)]] بتاخد لونين [[#rrggbb]] وبترجّع اللون اللي بينهم. جرّبها على نص الطريق من [[#0f766e]] للأبيض.`,
          sol: R`~~~text الناتج
linear     0.0  25.0  50.0  75.0 100.0
in         0.0   6.3  25.0  56.3 100.0
out        0.0  43.8  75.0  93.8 100.0
inOut      0.0  15.6  50.0  84.4 100.0
~~~

في النص بالظبط: [[in]] لسه عند ٢٥، و [[out]] وصل ٧٥، و [[inOut]] عند ٥٠ زي [[linear]] بس وصلها من طريق تاني. وكلهم 0 في الأول و 100 في الآخر.

واللون تلات أرقام (أحمر وأخضر وأزرق)، فهو [[lerp]] تلات مرات:

~~~text الناتج
#0f766e #87bbb7 #ffffff
#050505
~~~

[[parseInt(..., 16)]] بيقرا الرقم السداسي، و [[toString(16)]] بيرجّعه. و [[padStart(2, "0")]] مهمة: من غيرها [[05]] هتتكتب [[5]] واللون يبوظ، وده باين في السطر التاني من الناتج.`,
          solCode: R`const lerp = (a, b, t) => a + (b - a) * t;
const hex = text => [1, 3, 5].map(i => parseInt(text.slice(i, i + 2), 16));
function mix(from, to, t) {
  const a = hex(from), b = hex(to);
  return "#" + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, "0")).join("");
}
console.log(mix("#0f766e", "#ffffff", 0), mix("#0f766e", "#ffffff", 0.5), mix("#0f766e", "#ffffff", 1));
console.log(mix("#000000", "#0a0a0a", 0.5));`,
          flag: "script",
          deep: {
            why: R`كل مكتبات الحركة (GSAP و Framer Motion والـ keyframes في CSS) مبنية على السطرين دول. اللي فاهمهم بيعرف يصلّح حركة «بتنط» أو «بتمشي أسرع عند ناس»، وبيعرف يحرّك أي حاجة مش CSS: رقم، أو رسمة canvas، أو صوت بيوطى.`,
            how: R`الـ easing دالة بتاخد [[t]] وبترجّع [[t]] تانية، بشرط واحد: [[e(0) = 0]] و [[e(1) = 1]]. اللي بينهم حر. دالة [[inOut]] هي [[t * t * (3 - 2 * t)]]: ميلها صفر عند الطرفين، فالحركة بتبدأ وتقف من غير خبطة.

والمتصفح بيعمل نفس الحاجة في [[transition-timing-function]]، بس شكل الدالة منحنى Bezier (الدرس الجاي بيحسبه).`,
            when: R`للـ hover وفتح القوايم استخدم CSS transition، المتصفح أشطر فيها. اكتبها بإيدك لما القيمة مش CSS (رقم في نص، أو canvas، أو سكرول)، أو لما الحركة لازم تتزامن مع حاجة تانية، أو في لعبة. الـ [[out]] مناسبة لحاجة داخلة الشاشة، والـ [[in]] لحاجة خارجة، و [[inOut]] لحاجة بتتنقل من مكان لمكان.

ومش كل حاجة بتتخلط: صورتين ملهمش «نص»، فبتتبدّل عند لحظة معينة ([[step]] في CSS).`,
            mistakes: R`تنسى تثبّت [[t]] بين 0 و 1، فالعنصر يكمّل بعد مكانه. وتزوّد نسبة ثابتة كل فريم بدل ما تحسب من الوقت. وتعمل [[lerp]] للزوم فيبان سريع في الأول وبطيء في الآخر. وتشغّل حركة عكسية بنفس الـ easing. وتنسى اللي طالب تقليل الحركة ([[prefers-reduced-motion]]): خلّيه يوصل للنهاية على طول.`,
          },
          teach: R`## المشكلة

عايز كارت يتحرك من 0 لـ ١٠٠ بكسل في ثانية. أول فكرة: زوّد بكسلين كل فريم. بس الفريمات مش ثابتة (٦٠ في الثانية على شاشة، و ١٤٤ على تانية، وأقل لو الجهاز مزحوم)، ولو وقفت المتصفح ثانية الحركة تتأخر. الأسلم نقلب السؤال: مش «أزوّد كام؟»، لكن **«المفروض أكون فين دلوقتي؟»**.

---

## ١. من الوقت لنسبة، ومن النسبة لقيمة

~~~js
const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
return lerp(tween.from, tween.to, ease[tween.ease](t));
~~~

خدها من جوه لبرة، والحركة من 0 لـ 100 في ١٠٠٠ مللي ثانية، والوقت ٢٥٠:

| الخطوة | الحسبة | الناتج |
|---|---|---|
| اللي فات | [[250 - 0]] | ٢٥٠ |
| النسبة | [[250 / 1000]] | 0.25 |
| التثبيت | [[min(1, max(0, 0.25))]] | 0.25 |
| الـ easing ([[in]]) | [[0.25 * 0.25]] | 0.0625 |
| الـ lerp | [[0 + (100 - 0) * 0.0625]] | 6.25 |

المثال بيطبعها [[6.3]]. والسطر كله مفيش فيه «الفريم اللي فات»، فلو فاتك ١٠ فريمات المكان لسه صح.

---

## ٢. الأربع دوال بالعين

نحط علامة كل عُشر من الوقت. العلامات القريبة من بعض = سرعة بطيئة:

~~~js
const ease = { linear: t => t, in: t => t * t, out: t => t * (2 - t), inOut: t => t * t * (3 - 2 * t) };
for (const [name, e] of Object.entries(ease)) {
  const track = Array(41).fill(".");
  for (let frame = 0; frame <= 10; frame++) track[Math.round(e(frame / 10) * 40)] = "o";
  console.log(name.padEnd(7) + track.join(""));
}
~~~

~~~text الناتج
linear o...o...o...o...o...o...o...o...o...o...o
in     o.o.o.o...o...o.....o.....o.....o.......o
out    o.......o.....o.....o.....o...o...o.o.o.o
inOut  oo..o....o....o.....o.....o....o....o..oo
~~~

- [[in]]: زحمة في الأول وفاضي في الآخر، يعني بدأ بطيء وبيجري.
- [[out]]: العكس.
- [[inOut]]: زحمة في الطرفين وسريع في النص.

ونفسها شغالة (دوس الزرار):

~~~live 320 الأربع دوال جنب بعض
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>
  body { font: 16px sans-serif; margin: 12px }
  .track { direction: ltr; background: #e2e8f0; border-radius: 99px; height: 26px; margin: 4px 0 12px }
  .dot { width: 26px; height: 26px; border-radius: 50%; background: #0f766e }
</style>
<button id="go">شغّل</button>
<div id="lanes"></div>
<script>
const ease = { linear: t => t, in: t => t * t, out: t => t * (2 - t), inOut: t => t * t * (3 - 2 * t) };
for (const name of Object.keys(ease)) lanes.insertAdjacentHTML('beforeend', name + '<div class="track"><div class="dot" data-ease="' + name + '"></div></div>');
go.onclick = () => {
  let start = null;
  requestAnimationFrame(function frame(now) {
    start ??= now;
    const t = Math.min(1, (now - start) / 1600);
    for (const dot of document.querySelectorAll('.dot')) {
      const room = dot.parentElement.clientWidth - dot.offsetWidth;
      dot.style.transform = 'translateX(' + room * ease[dot.dataset.ease](t) + 'px)';
    }
    if (t < 1) requestAnimationFrame(frame);
  });
};
</script>
</html>
~~~

---

## ٣. حالة: الحركة أسرع عند زميلي

الكود ده منتشر جدًا لأنه سطر واحد وبيبان ناعم: كل فريم قرّب ١٠٪ من الباقي.

~~~js
function chase(fps, seconds) {
  let x = 0;
  for (let frame = 0; frame < fps * seconds; frame++) x += (100 - x) * 0.1;
  return x;
}
function byTime(fps, seconds) {
  let now = 0;
  for (let frame = 0; frame < fps * seconds; frame++) now += 1 / fps;
  const t = Math.min(1, now / 1);
  return 100 * t * (2 - t);
}
for (const fps of [30, 60, 144])
  console.log(String(fps).padStart(3) + " fps, after 0.5 s:  x += 0.1 of the rest -> " + chase(fps, 0.5).toFixed(1) + "   from the clock -> " + byTime(fps, 0.5).toFixed(1));
~~~

~~~text الناتج
 30 fps, after 0.5 s:  x += 0.1 of the rest -> 79.4   from the clock -> 75.0
 60 fps, after 0.5 s:  x += 0.1 of the rest -> 95.8   from the clock -> 75.0
144 fps, after 0.5 s:  x += 0.1 of the rest -> 99.9   from the clock -> 75.0
~~~

بعد نص ثانية: شاشة ٣٠ فريم وصلت ٧٩، وشاشة ١٤٤ خلصت تقريبًا. السبب إن الـ ١٠٪ بتتاخد **مرة لكل فريم**، فاللي عنده فريمات أكتر بياخدها مرات أكتر. ونفس الحركة محسوبة من الساعة طلعت ٧٥ عند الكل.

لو محتاج إحساس «بيقرّب» والهدف نفسه بيتحرك (كاميرا ورا لاعب)، خلي النسبة تعتمد على الوقت: درس «تنعيم القراءات» بيحسبها.

---

## ٤. الزوم مش lerp

زوم من 1× لـ 4×. بـ [[lerp]] النص 2.5×، بس العين بتحس بالزوم **كنسبة**: من 1 لـ 2 زي من 2 لـ 4 بالظبط، الاتنين «الضعف». فالنص الصح 2×:

~~~js
const lerp = (a, b, t) => a + (b - a) * t;
const zoomLerp = (a, b, t) => a * (b / a) ** t;
const show = values => values.map(v => v.toFixed(2).padStart(6)).join("");
const steps = [0, 0.25, 0.5, 0.75, 1];
const straight = steps.map(t => lerp(1, 4, t)), byRatio = steps.map(t => zoomLerp(1, 4, t));
const growth = v => v.slice(1).map((x, i) => x / v[i]);
console.log("lerp        ", show(straight), "  grew by", show(growth(straight)));
console.log("a*(b/a)^t   ", show(byRatio), "  grew by", show(growth(byRatio)));
~~~

~~~text الناتج
lerp           1.00  1.75  2.50  3.25  4.00   grew by   1.75  1.43  1.30  1.23
a*(b/a)^t      1.00  1.41  2.00  2.83  4.00   grew by   1.41  1.41  1.41  1.41
~~~

بـ [[lerp]] أول ربع كبّر الصورة 1.75 مرة، وآخر ربع 1.23 بس، فبيبان بيجري وبعدين يفرمل. والمعادلة [[a * (b / a) ** t]] ([[**]] يعني أُس) بتكبّر نفس النسبة كل مرة: 1.41. استخدمها لأي حاجة بتتضرب مش بتتجمع: زوم، وتردد صوت.

---

## ٥. bake: تحوّل الحركة لقيم جاهزة

ساعات محتاج الحركة كقايمة أرقام (تصديرها لبرنامج تاني، أو تعديل فريم واحد بالإيد). الطريقة المباشرة إنك تلف على الفريمات وتكتب كل قيمة مكانها. وفيها فخ:

~~~js
const lerp = (a, b, t) => a + (b - a) * t;
const inOut = t => t * t * (3 - 2 * t);
function valueAt(keys, frame) {
  const next = keys.findIndex(k => k.frame >= frame);
  if (next <= 0) return keys[next === -1 ? keys.length - 1 : 0].value;
  const a = keys[next - 1], b = keys[next];
  const t = (frame - a.frame) / (b.frame - a.frame);
  return lerp(a.value, b.value, a.ease ? a.ease(t) : t);
}
const original = [{ frame: 0, value: 0, ease: inOut }, { frame: 6, value: 60 }];
const want = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f).toFixed(1));

const wrong = [...original];
for (let f = 1; f < 6; f++) {
  wrong.push({ frame: f, value: valueAt(wrong, f), ease: inOut });
  wrong.sort((a, b) => a.frame - b.frame);
}
const values = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f));
const right = values.map((value, frame) => ({ frame, value }));

const read = keys => [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(keys, f).toFixed(1));
console.log("before the bake     ", want.join("  "));
console.log("write while reading ", read(wrong).join("  "), read(wrong).join() === want.join() ? "same" : "DIFFERENT");
console.log("compute, then write ", read(right).join("  "), read(right).join() === want.join() ? "same" : "DIFFERENT");
~~~

~~~text الناتج
before the bake      0.0  4.4  15.6  30.0  44.4  55.6  60.0
write while reading  0.0  4.4  10.2  18.0  28.9  44.4  60.0 DIFFERENT
compute, then write  0.0  4.4  15.6  30.0  44.4  55.6  60.0 same
~~~

الكتابة وانت بتقرا بوّظت الأرقام: أول قيمة اتكتبت بقت هي «البداية» الجديدة للي بعدها. الإصلاح ترتيب بس: **احسب كل القيم من الأصل، وبعدين اكتبها**. القاعدة دي أوسع من الحركة: متعدّلش قايمة وانت بتحسب منها.

---

## ٦. اختبار الـ easing

~~~js
import test from "node:test";
import assert from "node:assert/strict";
const ease = { linear: t => t, in: t => t * t, out: t => t * (2 - t), inOut: t => t * t * (3 - 2 * t) };
for (const [name, e] of Object.entries(ease))
  test(name + ": starts at 0, ends at 1, never goes back", () => {
    assert.equal(e(0), 0);
    assert.equal(e(1), 1);
    for (let i = 1; i <= 100; i++) assert.ok(e(i / 100) >= e((i - 1) / 100));
  });
test("in is late at the middle, out is early", () => {
  assert.ok(ease.in(0.5) < 0.5);
  assert.ok(ease.out(0.5) > 0.5);
});
~~~

~~~text الناتج
✔ linear: starts at 0, ends at 1, never goes back (1.2314ms)
✔ in: starts at 0, ends at 1, never goes back (0.1709ms)
✔ out: starts at 0, ends at 1, never goes back (0.7922ms)
✔ inOut: starts at 0, ends at 1, never goes back (0.1873ms)
✔ in is late at the middle, out is early (0.1876ms)
~~~

شرط «مش بيرجع لورا» صح للأربعة دول، ومش صح لدوال زي الارتداد: الكورة بتقرّب وترجع كذا مرة. عشان كده الارتداد عمره ما يتعمل بمنحنى [[cubic-bezier]] واحد، وبيتكتب كدالة فيها أكتر من جزء (أو بـ [[linear()]] في CSS):

~~~js
function bounceOut(t) {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}
let turns = 0, direction = 1, previous = 0;
const row = [];
for (let i = 1; i <= 100; i++) {
  const value = bounceOut(i / 100), now = Math.sign(value - previous);
  if (now !== 0 && now !== direction) { turns++; direction = now; }
  previous = value;
  if (i % 10 === 0) row.push(value.toFixed(2));
}
console.log(row.join("  "));
console.log("changes of direction:", turns);
~~~

~~~text الناتج
0.08  0.30  0.68  0.91  0.77  0.77  0.93  0.94  0.99  1.00
changes of direction: 6
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| النسبة | [[(now - start) / length]] متثبتة بين 0 و 1 |
| قيمة بين اتنين | [[a + (b - a) * t]] |
| زوم | [[a * (b / a) ** t]] |
| يبدأ بطيء / ينتهي بطيء | [[t * t]] / [[t * (2 - t)]] |
| الاتنين | [[t * t * (3 - 2 * t)]] |
| bake | احسب الكل، وبعدين اكتب |`,
          practice: [
            { lvl: 'سريع', t: R`**من غير ما تبص:** اكتب [[inOut]]، واحسب بالقلم قيمتها عند 0.5، ومكان عنصر رايح من ٤٠ لـ ١٠٠ في اللحظة دي. وبعدين اطبع ٥ قيم وقارن.`, done: R`حسبت ٧٠ بالقلم، والكود وافق.`, sol: R`~~~js
const inOut = t => t * t * (3 - 2 * t);
console.log("t:       0   0.25  0.5  0.75  1");
console.log("inOut:  ", [0, 0.25, 0.5, 0.75, 1].map(t => inOut(t).toFixed(3)).join(" "));
console.log("halfway of 40 -> 100:", 40 + (100 - 40) * inOut(0.5));
~~~

~~~text الناتج
t:       0   0.25  0.5  0.75  1
inOut:   0.000 0.156 0.500 0.844 1.000
halfway of 40 -> 100: 70
~~~

[[0.5 * 0.5 * (3 - 1)]] = [[0.25 * 2]] = 0.5، وبعدين [[40 + 60 * 0.5]] = 70. الغلطة الشائعة [[lerp]] من غير طرح: [[a + b * t]]، وبتطلع 90، ولأن [[a = 0]] في أغلب التجارب محدش بيلاحظها.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** عدّاد في صفحة بيعدّ من 0 لـ 1250 في ثانية ونص بـ [[out]]، بأرقام صحيحة، ولازم يقف على 1250 بالظبط. ولو المستخدم طالب تقليل الحركة، يكتب 1250 على طول.`, done: R`الرقم بيجري ويهدّى، وآخر قيمة [[1,250]] مش [[1,249]].`, sol: R`~~~live 180 العدّاد
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>body { font: 16px sans-serif; text-align: center } output { font-size: 48px; font-weight: 700; color: #0f766e }</style>
<p>طلبات الشهر</p>
<output id="orders">0</output>
<script>
function countTo(element, target, length) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let start = null;
  requestAnimationFrame(function frame(now) {
    start ??= calm ? now - length : now;
    const t = Math.min(1, (now - start) / length);
    element.textContent = Math.round(target * t * (2 - t)).toLocaleString('en');
    if (t < 1) requestAnimationFrame(frame);
  });
}
countTo(orders, 1250, 1500);
</script>
</html>
~~~

- [[Math.round]] لأن الرقم بين الطرفين كسر، والمستخدم مستني عدد صحيح.
- آخر فريم [[t]] فيه 1 بالظبط بسبب [[Math.min]]، فالقيمة 1250 بالظبط. من غيرها آخر فريم ممكن يعدّي الثانية ونص بشوية والرقم يطلع أكبر.
- [[matchMedia("(prefers-reduced-motion: reduce)").matches]] بيقول المستخدم اختار تقليل الحركة من إعدادات جهازه، فبنبدأ من آخر الحركة.
- اتجرّب في Chrome: آخر نص مكتوب [[1,250]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حركة فيها مرحلتين، وزرار «شغّل بالعكس» بيعكس ترتيب المفاتيح بس. القيم في النص طالعة غلط. ليه؟ وإيه اللي ناقص؟`, done: R`القيم بالعكس بقت هي هي قيم الذهاب مقلوبة، فريم بفريم.`, sol: R`~~~js
function reverse(keys, length) {
  return keys.map((key, i) => {
    const from = i === 0 ? null : keys[i - 1];
    return { frame: length - key.frame, value: key.value, ease: from?.ease };
  }).reverse();
}
const linear = t => t, fastStart = t => t * (2 - t);
const flip = e => t => 1 - e(1 - t);
function valueAt(keys, frame) {
  const next = keys.findIndex(k => k.frame >= frame);
  if (next === 0) return keys[0].value;
  const a = keys[next - 1], b = keys[next], t = (frame - a.frame) / (b.frame - a.frame);
  return a.value + (b.value - a.value) * (a.ease ?? linear)(t);
}
const keys = [{ frame: 0, value: 0, ease: fastStart }, { frame: 4, value: 80, ease: linear }, { frame: 8, value: 100 }];
const all = list => Array.from({ length: 9 }, (_, f) => valueAt(list, f).toFixed(0));
const want = all(keys).reverse();
const wrong = reverse(keys, 8);
const right = wrong.map(k => ({ ...k, ease: k.ease && flip(k.ease) }));
console.log("forward           ", all(keys).join(" "));
console.log("wanted backwards  ", want.join(" "));
console.log("same ease         ", all(wrong).join(" "), all(wrong).join() === want.join() ? "same" : "DIFFERENT");
console.log("ease flipped too  ", all(right).join(" "), all(right).join() === want.join() ? "same" : "DIFFERENT");
~~~

~~~text الناتج
forward            0 35 60 75 80 85 90 95 100
wanted backwards   100 95 90 85 80 75 60 35 0
same ease          100 95 90 85 80 45 20 5 0 DIFFERENT
ease flipped too   100 95 90 85 80 75 60 35 0 same
~~~

حاجتين لازم يحصلوا مع بعض: الـ easing مكتوب على المفتاح اللي **بيبدأ** المرحلة، فلما نعكس لازم ينتقل للطرف التاني ([[keys[i - 1].ease]]). والدالة نفسها بتتقلب: [[1 - e(1 - t)]]، فاللي كان بيبدأ سريع بقى ينتهي سريع. السطر التالت عمل الأولى بس، فالمرحلة اللي easing بتاعها [[linear]] طلعت صح والتانية غلط، وده بيخلي الباج يعدّي لو جرّبت مرحلة واحدة.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك كتب [[x += (target - x) * 0.1]] جوه [[requestAnimationFrame]] وبيقول «شغالة تمام عندي». اكتب له رد في ٤ سطور: المشكلة، وإزاي يشوفها على جهازه، والحل.`, done: R`الرد فيه طريقة يعيد بيها المشكلة من غير ما يشتري شاشة تانية.`, sol: R`إجابة نموذجية:

«السطر بياخد ١٠٪ من الباقي مرة كل فريم، فشاشة ١٤٤ هرتز بتاخدها ١٤٤ مرة في الثانية وشاشتك ٦٠، والحركة عندهم أسرع بكتير. تقدر تشوفها عندك من غير شاشة: شغّل السطر في loop بعدد فريمات مختلف واطبع [[x]] بعد نص ثانية، هتلاقي ٧٩ مع ٣٠ فريم و ٩٩.٩ مع ١٤٤. لو الحركة ليها بداية ونهاية، احسبها من الوقت: [[t = (now - start) / length]]. ولو الهدف بيتحرك، خلي النسبة تتحسب من [[dt]] بدل ما تبقى 0.1 ثابتة.»

الأرقام من ناتج القسم ٣.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const lerp = (a, b, t) => a + (b - a) * t;
const ease = {
  linear: t => t,
  in: t => t * t,
  out: t => t * (2 - t),
  inOut: t => t * t * (3 - 2 * t),
};
function valueAt(tween, now) {
  const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
  return lerp(tween.from, tween.to, ease[tween.ease](t));
}
for (const name of Object.keys(ease)) {
  const tween = { from: 0, to: 100, start: 0, length: 1000, ease: name };
  const row = [0, 250, 500, 750, 1000].map(now => valueAt(tween, now).toFixed(1).padStart(6));
  console.log(name.padEnd(7), row.join(""));
}`,
              expect: [R`in         0.0   6.3  25.0  56.3 100.0`, R`inOut      0.0  15.6  50.0  84.4 100.0`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const lerp = (a, b, t) => a + (b - a) * t;
const inOut = t => t * t * (3 - 2 * t);
function valueAt(keys, frame) {
  const next = keys.findIndex(k => k.frame >= frame);
  if (next <= 0) return keys[next === -1 ? keys.length - 1 : 0].value;
  const a = keys[next - 1], b = keys[next];
  const t = (frame - a.frame) / (b.frame - a.frame);
  return lerp(a.value, b.value, a.ease ? a.ease(t) : t);
}
const original = [{ frame: 0, value: 0, ease: inOut }, { frame: 6, value: 60 }];
const want = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f).toFixed(1));

const wrong = [...original];
for (let f = 1; f < 6; f++) {
  wrong.push({ frame: f, value: valueAt(wrong, f), ease: inOut });
  wrong.sort((a, b) => a.frame - b.frame);
}
const values = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f));
const right = values.map((value, frame) => ({ frame, value }));

const read = keys => [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(keys, f).toFixed(1));
console.log("before the bake     ", want.join("  "));
console.log("write while reading ", read(wrong).join("  "), read(wrong).join() === want.join() ? "same" : "DIFFERENT");
console.log("compute, then write ", read(right).join("  "), read(right).join() === want.join() ? "same" : "DIFFERENT");`,
              expect: [R`44.4  60.0 DIFFERENT`, R`55.6  60.0 same`] },
          ],
          check: { lang: "js",
            starter: R`const lerp = (a, b, t) => 0; // القيمة اللي عند النسبة t بين a و b
const easeInOut = t => 0;    // بطيئة من الناحيتين
function valueAt(tween, now) {
  // tween = { from, to, start, length }، بـ easeInOut، والنسبة متثبتة بين 0 و 1
}`,
            tests: R`const near = (a, b) => Math.abs(a - b) < 1e-9;
test("lerp(40, 100, 0.5) = 70", () => expect(lerp(40, 100, 0.5)).toBe(70));
test("easeInOut: 0 و 0.5 و 1", () => expect([easeInOut(0), easeInOut(0.5), easeInOut(1)]).toEqual([0, 0.5, 1]));
test("easeInOut بتبدأ بطيئة", () => expect(easeInOut(0.1) < 0.1 && easeInOut(0.9) > 0.9).toBe(true));
test("ربع الوقت من 200 لـ 100", () => expect(near(valueAt({ from: 200, to: 100, start: 1000, length: 400 }, 1100), 84.375 + 100)).toBe(true));
test("قبل البداية وبعد النهاية", () => { const m = { from: 5, to: 9, start: 100, length: 50 }; expect([valueAt(m, 0), valueAt(m, 999)]).toEqual([5, 9]); });`,
            solution: R`const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = t => t * t * (3 - 2 * t);
function valueAt(tween, now) {
  const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
  return lerp(tween.from, tween.to, easeInOut(t));
}` },
        },
        {
          cmd: "التنصيف (bisection)",
          title: "عندك الناتج وعايز المدخل: دالة بتزيد دايمًا بتتحل بالتنصيف",
          learn: R`تحل [[f(t) = القيمة]] لأي دالة بتزيد باستمرار من غير ما تعرف معادلتها العكسية، وتحسب بيها منحنى [[cubic-bezier]] زي المتصفح بالظبط، وتعرف إمتى التنصيف بيكدب، وليه «سماحية» الضغط لازم تتقارن بخطوة البحث.`,
          out: R`دالة [[cubicBezier(0.25, 0.1, 0.25, 1)]] بترجّع نفس أرقام [[ease]] في Chrome لأربع خانات عشرية.`,
          ref: [
            { t: "W3C: CSS Easing Functions Level 1 (تعريف cubic-bezier)", url: "https://www.w3.org/TR/css-easing-1/" },
            { t: "MDN: easing-function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
          ],
          pre: [
            { to: "dsa/binary search on answer", why: R`نفس الفكرة على أعداد صحيحة، وهنا على أرقام بكسور` },
            { to: "dsa/lerp و easing", why: R`الدرس اللي بيبدأ بيه الـ easing، والمنحنى ده نوع منه` },
          ],
          desc: R`عندك دالة تعرف تحسبها في اتجاه واحد: من السعر للإجمالي بعد الضريبة والرسوم، أو من حجم الخط لارتفاع النص. والسؤال جاي بالعكس: «عايز الإجمالي ١٠٠٠، يبقى السعر كام؟».

لو الدالة **بتزيد باستمرار** (مدخل أكبر = ناتج أكبر)، مش محتاج تحل المعادلة: جرّب النص، لو الناتج قليل روح للنص الكبير، ولو كتير روح للصغير. كل خطوة بتقفل نص الاحتمالات، وبعد ٢٠ خطوة المدى بقى جزء من مليون. دي **bisection**، أخت الـ binary search بس على أرقام مش على array.`,
          example: R`const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;

function solveIncreasing(f, target, rounds = 20) {
  let low = 0, high = 1;
  for (let i = 0; i < rounds; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

function cubicBezier(x1, y1, x2, y2) {
  return x => {
    if (x <= 0 || x >= 1) return Math.min(1, Math.max(0, x));
    const t = solveIncreasing(t => bezier(x1, x2, t), x);
    return bezier(y1, y2, t);
  };
}

const cssEase = cubicBezier(0.25, 0.1, 0.25, 1);
for (const x of [0, 0.25, 0.5, 0.75, 1]) console.log(x, cssEase(x).toFixed(4));`,
          lines: [
            R`إحداثي نقطة على منحنى Bezier بدايته 0 ونهايته 1: [[p1]] و [[p2]] مكان نقطتي الشد، و [[t]] رقم من 0 لـ 1 بيمشي على المنحنى. [[**]] يعني أُس.`,
            R`الدالة العامة: دور على مدخل بين 0 و 1 بيخلي [[f]] يساوي [[target]].`,
            R`المدى اللي الإجابة أكيد جواه.`,
            R`كرّر عدد ثابت من المرات.`,
            R`نص المدى.`,
            R`الناتج أقل من المطلوب: الإجابة في النص الكبير، فارفع البداية.`,
            R`وإلا الإجابة في النص الصغير، فنزّل النهاية.`,
            R`نهاية الـ loop: المدى بقى صغير جدًا.`,
            R`رجّع نص المدى اللي فاضل.`,
            R`نهاية الدالة.`,
            R`الدالة اللي زي CSS: بتاخد نقطتين الشد.`,
            R`وبترجّع دالة جديدة: اديها [[x]] (نسبة الوقت) تديك [[y]] (نسبة الحركة).`,
            R`عند الطرفين مفيش حساب: 0 بتفضل 0 و 1 بتفضل 1، وأي حاجة برّه بتتثبّت.`,
            R`السؤال العكسي: أنهي [[t]] بيخلي [[x(t)]] يساوي الوقت بتاعنا؟`,
            R`وبعد ما عرفنا [[t]]، نحسب بيه [[y]].`,
            R`نهاية الدالة اللي جوه.`,
            R`نهاية [[cubicBezier]].`,
            R`نفس أرقام الكلمة [[ease]] في CSS.`,
            R`اطبع القيمة عند ٥ أوقات.`,
          ],
          try: R`شغّل المثال. وبعدين استخدم نفس الفكرة لسؤال فلوس: الإجمالي = السعر + ضريبة ١٤٪ + رسوم (٣٪ من السعر وأقلها ٢٥) + ٥ جنيه تغليف. عايز الإجمالي يطلع ١٠٠٠ بالظبط: السعر كام؟ وخلي الدالة ترفض لو الإجابة مش جوه المدى.`,
          sol: R`المثال:

~~~text الناتج
0 0.0000
0.25 0.4085
0.5 0.8024
0.75 0.9605
1 1.0000
~~~

والسعر:

~~~text الناتج
price 850.43 -> total 1000.00 in 20 rounds
RangeError: the answer is not between 0 and 500
~~~

معادلة الرسوم فيها [[Math.max]]، يعني «لو» مستخبية، وحلها بالإيد محتاج حالتين. التنصيف مش فارق معاه، المهم إن الإجمالي بيزيد مع السعر. و [[closeEnough]] نص قرش: نقف لما المدى يبقى أصغر من أصغر عملة.

وفحص الطرفين في الأول هو اللي بيمسك المدى الغلط: من ٠ لـ ٥٠٠ الإجمالي عمره ما يوصل ١٠٠٠، ومن غير الفحص كانت هترجّع ٥٠٠ على إنها إجابة.`,
          solCode: R`function solveIncreasing(f, target, low, high, closeEnough) {
  if (f(low) > target || f(high) < target) throw new RangeError("the answer is not between " + low + " and " + high);
  let rounds = 0;
  while (high - low > closeEnough) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
    rounds++;
  }
  return { value: (low + high) / 2, rounds };
}
const total = price => price * 1.14 + Math.max(25, price * 0.03) + 5;
const answer = solveIncreasing(total, 1000, 0, 5000, 0.005);
console.log("price", answer.value.toFixed(2), "-> total", total(answer.value).toFixed(2), "in", answer.rounds, "rounds");
try { solveIncreasing(total, 1000, 0, 500, 0.005); } catch (error) { console.log(error.name + ": " + error.message); }`,
          flag: "script",
          deep: {
            why: R`أسئلة كتير في الشغل شكلها عكسي: أكبر حجم خط يكفي المكان، وأقل ضغط للصورة يخلي حجمها تحت ميجا، وأنهي سعر يدّي الربح المطلوب. وكلها عندك فيها دالة بتحسب في اتجاه واحد، وغالبًا مفيش معادلة عكسية أصلًا (الدالة بترسم أو بتضغط فعلًا).`,
            how: R`كل خطوة بتقسم المدى على 2، فبعد [[n]] خطوة عرضه [[(high - low) / 2 ** n]]. من 0 لـ 1 بعد ٢٠ خطوة: حوالي [[0.00000095]]. يعني عايز ٣ أرقام صح زيادة؟ ١٠ خطوات زيادة ([[2 ** 10]] حوالي ألف).

فيه طرق أسرع (Newton) بتوصل في ٣ أو ٤ خطوات، بس محتاجة ميل الدالة، وممكن تتوه لو الميل قريب من الصفر. التنصيف أبطأ ومضمون.`,
            when: R`أي دالة بتزيد (أو بتقل) باستمرار، وعارف مدى الإجابة جواه. لو الناتج أعداد صحيحة، استخدم «binary search on answer». ولو الدالة بتطلع وتنزل، التنصيف مش مناسب: قسّمها لأجزاء كل جزء في اتجاه واحد.`,
            mistakes: R`تستخدمها على دالة بتطلع وتنزل فترجّع إجابة من الاتنين من غير ما تقولك. وتنسى تتأكد إن الإجابة جوه المدى. وتكتب [[while (low !== high)]] على أرقام بكسور، فممكن متخلصش أبدًا. وتحسب [[y]] من [[x]] على طول في cubic-bezier وتفتكر إن [[t]] هي الوقت.`,
          },
          teach: R`## المشكلة: منحنى CSS فيه حاجة مستخبية

في CSS بنكتب [[transition: transform 1s cubic-bezier(0.25, 0.1, 0.25, 1)]]. الأرقام دي نقطتين شد: الأولى [[(0.25, 0.1)]] والتانية [[(0.25, 1)]]. المنحنى بيبدأ من [[(0, 0)]] ويخلص عند [[(1, 1)]]، والمحور الأفقي هو **الوقت** والرأسي هو **الحركة**.

السؤال اللي المتصفح بيجاوبه كل فريم: «فات ٢٥٪ من الوقت، الحركة كام؟» يعني عندنا [[x]] وعايزين [[y]]. بس معادلة المنحنى مش [[y = f(x)]]، هي معادلتين فيهم متغير تالت [[t]] بيمشي على المنحنى:

~~~js
const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
~~~

[[x(t)]] بأرقام الـ x، و [[y(t)]] بأرقام الـ y. يعني لازم الأول نلاقي [[t]] اللي بيدّي الـ [[x]] بتاعنا.

### الغلطة الأولى: تعتبر [[t]] هي الوقت

~~~js
const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
for (const x of [0.1, 0.25, 0.5, 0.75]) {
  let low = 0, high = 1;
  for (let i = 0; i < 20; i++) { const m = (low + high) / 2; if (bezier(0.25, 0.25, m) < x) low = m; else high = m; }
  console.log("x =", x, "  y(t = x) =", bezier(0.1, 1, x).toFixed(3), "  y(x) =", bezier(0.1, 1, low).toFixed(3));
}
~~~

~~~text الناتج
x = 0.1   y(t = x) = 0.052   y(x) = 0.095
x = 0.25   y(t = x) = 0.198   y(x) = 0.409
x = 0.5   y(t = x) = 0.537   y(x) = 0.802
x = 0.75   y(t = x) = 0.858   y(x) = 0.960
~~~

عند ربع الوقت الحركة الحقيقية [[0.409]]، والحسبة الغلط [[0.198]]: الضعف. وبتبان «شغالة»، لأن الطرفين صح والحركة ناعمة، بس مش نفس الحركة اللي المصمم اختارها.

---

## ١. الحل: نص، ونص النص

[[x(t)]] بتزيد دايمًا مع [[t]] (CSS بيشترط إن رقمين الـ x بين 0 و 1 عشان كده بالظبط). يبقى نقدر ندوّر. عايزين [[x(t) = 0.5]]:

~~~text الناتج
round  1 t = 0.500000  x(t) = 0.312500 too small, go right
round  2 t = 0.750000  x(t) = 0.562500 too big, go left
round  3 t = 0.625000  x(t) = 0.419922 too small, go right
round  4 t = 0.687500  x(t) = 0.486084 too small, go right
round  5 t = 0.718750  x(t) = 0.522919 too big, go left
round  6 t = 0.703125  x(t) = 0.504169 too big, go left
round 20 t = 0.699573  x(t) = 0.500000 too big, go left
width of the last range: 9.5367431640625e-7
~~~

كل سطر بيسأل سؤال واحد: «النص ده ناتجه أقل ولا أكبر؟». في ٦ خطوات قرّبنا من [[0.70]]، وبعد ٢٠ خطوة المدى عرضه أقل من جزء من مليون.

والدالة العامة [[solveIncreasing]] متعرفش أي حاجة عن Bezier: بتاخد أي [[f]] بتزيد، والهدف، وعدد الخطوات.

---

## ٢. التأكيد من مصدر تاني

مش كفاية إن الأرقام شكلها معقول. خلّينا Chrome يحسب نفس المنحنى: صفحة فيها عنصر عرضه بيتحرك من 0 لـ ١٠٠٠ بكسل بـ [[easing: 'ease']]، ووقّفنا الحركة عند كل لحظة بـ [[currentTime]] وقرينا العرض:

~~~html
<div id="box" style="height:10px;background:teal"></div>
<pre id="out"></pre>
<script>
const move = box.animate([{ width: '0px' }, { width: '1000px' }], { duration: 1000, easing: 'ease', fill: 'both' });
move.pause();
out.textContent = [250, 500, 750].map(ms => {
  move.currentTime = ms;
  return ms / 1000 + ' ' + (parseFloat(getComputedStyle(box).width) / 1000).toFixed(4);
}).join('\n');
</script>
~~~

| الوقت | الدالة بتاعتنا | Chrome |
|---|---|---|
| 0.25 | 0.4085 | 0.4085 |
| 0.5 | 0.8024 | 0.8024 |
| 0.75 | 0.9605 | 0.9605 |

---

## ٣. إمتى التنصيف بيكدب؟

الشرط «بتزيد باستمرار» مش تفصيلة. ربح بيزيد مع السعر لحد نقطة وبعدين بيقل، فالقيمة ٥٠٠ بتحصل عند سعرين:

~~~js
const profit = price => -((price - 40) ** 2) + 900;
let low = 0, high = 100;
for (let i = 0; i < 30; i++) { const m = (low + high) / 2; if (profit(m) < 500) low = m; else high = m; }
console.log("bisection says", low.toFixed(3), "with profit", profit(low).toFixed(1));
console.log("real answers: 20 and 60, with profit", profit(20), "and", profit(60));
~~~

~~~text الناتج
bisection says 20.000 with profit 500.0
real answers: 20 and 60, with profit 500 and 500
~~~

رجّع واحدة من الاتنين، من غير أي تحذير. فقبل ما تستخدمه: ارسم الدالة أو اطبع ١٠ قيم منها وبص هل بترجع لورا.

---

## ٤. حالة: الخط الطويل مش بيتمسك

العَرَض: في محرر رسم، الضغط على خط قصير بيحدده دايمًا، وعلى خط طويل بيشتغل في أماكن وأماكن لأ.

الكود بيدوّر على أقرب نقطة بإنه ياخد ٢٠ نقطة على المنحنى ويقيس بُعد كل واحدة عن الضغطة، والسماحية ٦ بكسل:

~~~js
const pointAt = (p, t) => {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * p[0].x + b * p[1].x + c * p[2].x + d * p[3].x, y: a * p[0].y + b * p[1].y + c * p[2].y + d * p[3].y };
};
function isHit(curve, click, reach, samples) {
  for (let i = 0; i <= samples; i++) {
    const p = pointAt(curve, i / samples);
    if (Math.hypot(p.x - click.x, p.y - click.y) <= reach) return true;
  }
  return false;
}
function samplesFor(curve, reach) {
  let length = 0;
  for (let i = 1; i < curve.length; i++) length += Math.hypot(curve[i].x - curve[i - 1].x, curve[i].y - curve[i - 1].y);
  return Math.min(2000, Math.max(8, Math.ceil((3 * length) / reach)));
}
~~~

التضييق: بدل ما نجرّب بالإيد، ضغطنا على ١٠٠٠ نقطة **على الخط نفسه**، فكلهم لازم يتمسكوا:

~~~text الناتج
20 samples:   short curve missed 0 of 1000, long curve missed 720 of 1000
by length:    short curve missed 0 of 1000, long curve missed 0 of 1000
samples used: 30 and 450 | spacing on the long curve at 20 samples: 45 px, reach 6 px
~~~

السبب في آخر سطر: على خط طوله ٩٠٠ بكسل المسافة بين كل نقطة واللي بعدها ٤٥ بكسل، والسماحية ٦. فبين كل نقطتين فيه منطقة ميتة. والخط القصير كان مغطّي على المشكلة.

الإصلاح: عدد النقط يتحسب من الطول ومن السماحية ([[samplesFor]])، وبحد أقصى. البديل اللي اترفض: نكبّر السماحية لـ ٢٥، وساعتها الضغط جنب الخط بعيد عنه بيمسكه. القاعدة: **أي سماحية لازم تبقى أكبر من نص خطوة البحث.** ونفس الغلطة موجودة في أي حاجة بتاخد عينات: فحص كل ساعة مش هيشوف وقعة مدتها ١٠ دقايق.

---

## الخلاصة

| الموضوع | القاعدة |
|---|---|
| عايز المدخل من الناتج | الدالة بتزيد؟ نصّف |
| عدد الخطوات | ٢٠ خطوة = جزء من مليون من المدى |
| قبل ما تبدأ | الإجابة جوه المدى؟ افحص الطرفين |
| cubic-bezier | [[x]] ← دوّر على [[t]] ← احسب [[y]] |
| السماحية | أكبر من نص المسافة بين العينات |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب:** المدى من ٠ لـ ٥٠٠٠ جنيه، وعايز الإجابة لأقرب نص قرش ([[0.005]]). كام خطوة؟ احسبها قبل ما تبص على ناتج السعر.`, done: R`طلعت ٢٠ خطوة، وعرفت تقول إيه اللي يحصل لو المدى بقى الضعف.`, sol: R`~~~js
console.log(Math.ceil(Math.log2(5000 / 0.005)));
console.log(Math.ceil(Math.log2(10000 / 0.005)));
~~~

~~~text الناتج
20
21
~~~

[[Math.log2(n)]] بترجّع «٢ أُس كام يساوي [[n]]». المدى فيه مليون خانة من نص قرش، فمحتاج ٢٠ تنصيف. ولو المدى اتضاعف بتزيد خطوة واحدة بس، فمتخافش تاخد مدى واسع.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الدالة دي بتعلّق أحيانًا. ليه؟ وصلّحها.
~~~js
function solve(f, target, low, high) {
  while (low !== high) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return low;
}
~~~`, done: R`شرحت ليه [[low]] و [[high]] ممكن ميتساووش أبدًا، والنسخة الجديدة بتخلص في عدد خطوات معروف.`, sol: R`~~~js
function solve(f, target, low, high, rounds = 60) {
  for (let i = 0; i < rounds; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return high;
}
console.log(solve(x => x * x, 2, 0, 2), Math.SQRT2);

let low = 0, high = 2, turns = 0;
while (low !== high && turns < 100000) {
  const middle = (low + high) / 2;
  if (middle * middle < 2) low = middle; else high = middle;
  turns++;
}
console.log("the old loop after", turns, "turns: low", low, "high", high);
~~~

~~~text الناتج
1.4142135623730951 1.4142135623730951
the old loop after 100000 turns: low 1.414213562373095 high 1.4142135623730951
~~~

الأرقام في JavaScript ليها دقة محدودة. لما [[low]] و [[high]] يبقوا رقمين ورا بعض، مفيش رقم بينهم، فالنص بيطلع واحد منهم: لو طلع [[low]] والشرط قال [[low = middle]]، مفيش حاجة اتغيرت والـ loop بتلف للأبد. الحل: وقّف لما المدى يبقى «صغير كفاية» أو بعد عدد خطوات ثابت.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** أكبر حجم خط (عدد صحيح من ٨ لـ ٦٠) يخلي نص طوله ١٢٠ حرف يدخل في صندوق عرضه ٣٠٠ وارتفاعه ١٥٠. استخدم قياس تقريبي: الحرف عرضه [[0.55]] من الحجم، والسطر ارتفاعه [[1.4]] منه. وعدّ ندهت القياس كام مرة.`, done: R`الحجم اللي طلع بيدخل، واللي أكبر منه بواحد لأ، وعدد القياسات أقل من ٨.`, sol: R`~~~js
let calls = 0;
const heightFor = size => { calls++; const perLine = Math.floor(300 / (size * 0.55)); return Math.ceil(120 / perLine) * size * 1.4; };
function largestThatFits(room) {
  let low = 8, high = 60;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (heightFor(middle) <= room) low = middle;
    else high = middle - 1;
  }
  return low;
}
const size = largestThatFits(150);
console.log("size", size, "-> height", heightFor(size).toFixed(1), "| size", size + 1, "-> height", heightFor(size + 1).toFixed(1), "| measured", calls - 2, "times instead of 53");
~~~

~~~text الناتج
size 21 -> height 147.0 | size 22 -> height 154.0 | measured 5 times instead of 53
~~~

دي نسخة الأعداد الصحيحة: [[Math.ceil]] في النص و [[high = middle - 1]] عشان المدى يصغر كل مرة، ومن غير [[Math.ceil]] كانت هتعلّق لما [[high = low + 1]]. وفي صفحة حقيقية [[heightFor]] بتغيّر الحجم وتقرا [[scrollHeight]]، وده بيكلّف المتصفح حساب للصفحة، فـ ٥ قياسات بدل ٥٣ فرق محسوس.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اختبار بيضغط على ٢٠٠ نقطة على كل منحنى من ٥٠ منحنى عشوائي بأطوال مختلفة، ويفشل لو نقطة واحدة متمسكتش. شغّله على ٢٠ عينة ثابتة وبعدين على [[samplesFor]].`, done: R`الأول فشل، والتاني عدّى على كل المنحنيات.`, sol: R`~~~js
let seed = 21;
const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
const curves = Array.from({ length: 50 }, (_, i) => Array.from({ length: 4 }, () => ({ x: random(20 + i * 30), y: random(20 + i * 20) })));
function failures(samplesOf) {
  return curves.filter(curve => {
    for (let k = 0; k < 200; k++)
      if (!isHit(curve, pointAt(curve, (k + 0.5) / 200), 6, samplesOf(curve))) return true;
    return false;
  }).length;
}
console.log("20 samples: ", failures(() => 20), "of 50 curves have a dead spot");
console.log("samplesFor: ", failures(curve => samplesFor(curve, 6)), "of 50 curves have a dead spot");
~~~

الدوال [[pointAt]] و [[isHit]] و [[samplesFor]] من القسم ٤.

~~~text الناتج
20 samples:  44 of 50 curves have a dead spot
samplesFor:  0 of 50 curves have a dead spot
~~~

البذرة ثابتة ([[seed = 21]]) عشان لو الاختبار وقع، يقع بنفس الشكل كل مرة وتعرف تصلّحه. وأهم حاجة إن النقط في أماكن مش مرتبطة بأماكن العينات: [[(k + 0.5) / 200]]. لو اختبرنا على [[i / 20]] كان هيعدّي، لأننا بنسأل عند العينات نفسها.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;

function solveIncreasing(f, target, rounds = 20) {
  let low = 0, high = 1;
  for (let i = 0; i < rounds; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

function cubicBezier(x1, y1, x2, y2) {
  return x => {
    if (x <= 0 || x >= 1) return Math.min(1, Math.max(0, x));
    const t = solveIncreasing(t => bezier(x1, x2, t), x);
    return bezier(y1, y2, t);
  };
}

const cssEase = cubicBezier(0.25, 0.1, 0.25, 1);
for (const x of [0, 0.25, 0.5, 0.75, 1]) console.log(x, cssEase(x).toFixed(4));`,
              expect: [R`0.25 0.4085`, R`0.5 0.8024`, R`0.75 0.9605`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const pointAt = (p, t) => {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * p[0].x + b * p[1].x + c * p[2].x + d * p[3].x, y: a * p[0].y + b * p[1].y + c * p[2].y + d * p[3].y };
};
function isHit(curve, click, reach, samples) {
  for (let i = 0; i <= samples; i++) {
    const p = pointAt(curve, i / samples);
    if (Math.hypot(p.x - click.x, p.y - click.y) <= reach) return true;
  }
  return false;
}
function samplesFor(curve, reach) {
  let length = 0;
  for (let i = 1; i < curve.length; i++) length += Math.hypot(curve[i].x - curve[i - 1].x, curve[i].y - curve[i - 1].y);
  return Math.min(2000, Math.max(8, Math.ceil((3 * length) / reach)));
}
const short = [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 40, y: 0 }, { x: 60, y: 0 }];
const long = [{ x: 0, y: 0 }, { x: 300, y: 0 }, { x: 600, y: 0 }, { x: 900, y: 0 }];
function missed(curve, samplesOf) {
  let miss = 0;
  for (let i = 0; i < 1000; i++) {
    const on = pointAt(curve, (i + 0.5) / 1000);
    if (!isHit(curve, on, 6, samplesOf(curve))) miss++;
  }
  return miss;
}
console.log("20 samples:   short curve missed", missed(short, () => 20), "of 1000, long curve missed", missed(long, () => 20), "of 1000");
console.log("by length:    short curve missed", missed(short, c => samplesFor(c, 6)), "of 1000, long curve missed", missed(long, c => samplesFor(c, 6)), "of 1000");
console.log("samples used:", samplesFor(short, 6), "and", samplesFor(long, 6), "| spacing on the long curve at 20 samples:", 900 / 20, "px, reach 6 px");`,
              expect: [R`long curve missed 720 of 1000`, R`long curve missed 0 of 1000`] },
          ],
        },
        {
          cmd: "إحداثيات محلية وعالمية",
          title: "العلم اللي على العربية: مكانه جواها، ومكانه على الصفحة، والرجوع بينهم",
          learn: R`تحوّل نقطة من إحداثيات الأب للصفحة والعكس، وتركّب عنصر على عنصر من غير ما ينط، وترفض الحلقات، وتختبر التحويل برحلة رايح جاي بسماحية، وتعمل زوم ثابت تحت الماوس.`,
          out: R`رسمة عربية بتلف والعلم ماشي معاها، ودالتين [[toParent]] و [[toLocal]] كل واحدة عكس التانية.`,
          ref: [
            { t: "MDN: Canvas transformations", url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Transformations" },
            { t: "MDN: CanvasRenderingContext2D.transform()", url: "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/transform" },
            { t: "MDN: DOMMatrix", url: "https://developer.mozilla.org/en-US/docs/Web/API/DOMMatrix" },
          ],
          pre: [
            { to: "js/canvas: ارسم أشكال وحرّكها", why: R`الإحداثيات بتبدأ من فوق شمال و y بيزيد لتحت` },
            { to: "dsa/cycle detection", why: R`القسم ٤ بيمنع عنصر يبقى أب لأبوه` },
          ],
          desc: R`عربية عليها علم. لو العربية اتحركت، العلم لازم يروح معاها. تقدر تحرّك الاتنين بإيدك كل مرة، بس لو فيه عشر حاجات على العربية وكل واحدة عليها حاجات، هتضيع.

الحل المستخدم في كل برامج الرسم والألعاب، وفي SVG و CSS نفسها: **العلم مكانه متسجّل بالنسبة للعربية** (إحداثيات محلية)، ومكانه على الصفحة (إحداثيات عالمية) بيتحسب وقت الرسم: كبّر، وبعدين لف، وبعدين انقل. ولما المستخدم يضغط على الصفحة نعمل العكس عشان نعرف ضغط فين على العربية.`,
          example: R`function toParent(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const x = p.x * place.scaleX, y = p.y * place.scaleY;
  return { x: place.x + cos * x - sin * y, y: place.y + sin * x + cos * y };
}
function toLocal(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const dx = p.x - place.x, dy = p.y - place.y;
  return { x: (cos * dx + sin * dy) / place.scaleX, y: (-sin * dx + cos * dy) / place.scaleY };
}
const show = p => "(" + p.x.toFixed(2) + ", " + p.y.toFixed(2) + ")";
const cart = { x: 100, y: 50, angle: Math.PI / 2, scaleX: 2, scaleY: 2 };
const flag = { x: 10, y: 0 };
const onScreen = toParent(cart, flag);
console.log("flag in the cart ", show(flag));
console.log("flag on the page ", show(onScreen));
console.log("and back again   ", show(toLocal(cart, onScreen)));`,
          lines: [
            R`من جوه لبرة: بتاخد وضع الأب ([[place]]) ونقطة بإحداثياته، وبترجّع مكانها على الصفحة.`,
            R`جيب التمام والجيب لزاوية الأب، مرة واحدة. الزاوية بالـ radian (٩٠ درجة = [[Math.PI / 2]]).`,
            R`الخطوة ١: كبّر النقطة بحجم الأب.`,
            R`الخطوة ٢ و ٣: لفّها، وبعدين زوّد مكان الأب.`,
            R`نهاية الدالة.`,
            R`من برّه لجوه: نقطة على الصفحة، عايز مكانها بالنسبة للأب.`,
            R`نفس الجيب وجيب التمام.`,
            R`العكس بيبدأ من الآخر: شيل مكان الأب الأول.`,
            R`وبعدين لف الناحية التانية (علامة [[sin]] اتقلبت)، وبعدين اقسم على الحجم.`,
            R`نهاية الدالة.`,
            R`طباعة نقطة برقمين عشريين.`,
            R`العربية: مكانها [[(100, 50)]]، وملفوفة ٩٠ درجة، وحجمها الضعف.`,
            R`العلم: ١٠ وحدات قدّام مركز العربية، بإحداثيات العربية.`,
            R`احسب مكانه على الصفحة.`,
            R`اطبع مكانه جوه العربية.`,
            R`واطبعه على الصفحة.`,
            R`وارجع بيه تاني: لازم يطلع زي الأول.`,
          ],
          try: R`شغّل المثال. وبعدين اكتب [[zoomAt(view, mouse, factor)]]: زوم على لوحة بعجلة الماوس، بحيث **النقطة اللي تحت الماوس تفضل تحته**. الـ [[view]] فيه [[x]] و [[y]] و [[zoom]]، من غير لف.`,
          sol: R`~~~text الناتج
flag in the cart  (10.00, 0.00)
flag on the page  (100.00, 70.00)
and back again    (10.00, 0.00)
~~~

العلم على بُعد ١٠، والحجم ضعف فبقى ٢٠، واللفة ٩٠ درجة خلّت «قدّام» تبقى «تحت»، فراح ٢٠ لتحت: [[50 + 20 = 70]].

والزوم:

~~~text الناتج
under the mouse before: 300.0, 200.0
zoom number only:       150.0, 100.0
zoomAt:                 300.0, 200.0 {"zoom":2,"x":-300,"y":-200}
and back:               {"zoom":1,"x":0,"y":0}
~~~

الفكرة: قبل الزوم احسب النقطة اللي تحت الماوس بإحداثيات الصفحة (نفس [[toLocal]] من غير لف)، وبعد الزوم حط الـ [[view]] في المكان اللي يخلي نفس النقطة تطلع تحت الماوس. لو غيّرت [[zoom]] لوحده، اللوحة بتكبر من ركنها فوق شمال واللي كنت بتبص عليه بيهرب، وده السطر التاني في الناتج.`,
          solCode: R`function zoomAt(view, mouse, factor) {
  const page = { x: (mouse.x - view.x) / view.zoom, y: (mouse.y - view.y) / view.zoom };
  const zoom = view.zoom * factor;
  return { zoom, x: mouse.x - page.x * zoom, y: mouse.y - page.y * zoom };
}
const under = (view, mouse) => ((mouse.x - view.x) / view.zoom).toFixed(1) + ", " + ((mouse.y - view.y) / view.zoom).toFixed(1);
let view = { x: 0, y: 0, zoom: 1 };
const mouse = { x: 300, y: 200 };
console.log("under the mouse before:", under(view, mouse));
console.log("zoom number only:      ", under({ ...view, zoom: 2 }, mouse));
view = zoomAt(view, mouse, 2);
console.log("zoomAt:                ", under(view, mouse), JSON.stringify(view));
view = zoomAt(view, mouse, 0.5);
console.log("and back:              ", JSON.stringify(view));`,
          flag: "script",
          deep: {
            why: R`أول مرة تعمل محرر، أو خريطة بزوم، أو لعبة، أو رسم بياني بيتسحب، هتحتاج السؤالين: «أرسم ده فين؟» و «المستخدم ضغط على إيه؟». الاتنين نفس التحويل رايح وجاي. واللي بيكتبهم بالتخمين بيقعد يزوّد وينقّص أرقام لحد ما «تظبط»، وتبوظ مع أول لفة.`,
            how: R`الترتيب ثابت: حجم، وبعدين لف، وبعدين نقل. والعكس بالترتيب المقلوب: شيل النقل، وعكس اللف، وقسمة على الحجم. زي ما بتلبس الشراب وبعدين الجزمة، وبتقلع الجزمة الأول.

معادلة اللف: النقطة [[(x, y)]] بعد لفة بزاوية [[A]] بتبقى [[(cos*x - sin*y, sin*x + cos*y)]]. ومع [[y]] لتحت (زي الشاشة) الزاوية الموجبة بتلف مع عقارب الساعة.`,
            when: R`لو بترسم على canvas، [[ctx.save()]] و [[translate]] و [[rotate]] و [[scale]] بيعملوا اتجاه الرسم عنك، وفي CSS خاصية [[transform]]. بس اتجاه الضغط ([[toLocal]]) محتاجه بإيدك، أو بـ [[DOMMatrix]] و [[inverse()]] لو السلسلة طويلة أو فيها ميل.`,
            mistakes: R`تعمل النقل قبل اللف. وتركّب عنصر على أب من غير ما تحوّل مكانه، فينط. وتنسى إن الحجم صفر بيخلي القسمة [[Infinity]]. وتقارن الرايح جاي بـ [[===]]. وتجمع الزوايا والأب مقلوب كمراية. وتسمح بأب يتبع ابنه، فالـ loop مبتخلصش.`,
          },
          teach: R`## المشكلة

علم على عربية. مكانه على الصفحة بيتغير كل ما العربية تتحرك أو تلف أو تكبر، بس مكانه **على العربية** ثابت. فنسجّل الثابت، ونحسب المتغير.

~~~live 330 العربية والعلم
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>body { font: 16px sans-serif; margin: 12px } canvas { background: #eef2f7; border-radius: 12px; max-width: 100% }</style>
<label>زاوية العربية: <input id="angle" type="range" min="-60" max="60" value="-15"></label>
<p id="say"></p>
<canvas id="board" width="320" height="180"></canvas>
<script>
const ctx = board.getContext('2d');
function toParent(o, p) {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle);
  return { x: o.x + cos * p.x - sin * p.y, y: o.y + sin * p.x + cos * p.y };
}
function draw() {
  const cart = { x: 160, y: 110, angle: angle.value * Math.PI / 180 };
  const line = (points, color, width) => {
    ctx.beginPath();
    points.map(p => toParent(cart, p)).forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.stroke();
  };
  ctx.clearRect(0, 0, 320, 180);
  line([{ x: -50, y: -15 }, { x: 50, y: -15 }, { x: 50, y: 15 }, { x: -50, y: 15 }, { x: -50, y: -15 }], '#334155', 5);
  line([{ x: 30, y: -15 }, { x: 30, y: -70 }], '#64748b', 4);
  line([{ x: 30, y: -70 }, { x: 60, y: -58 }, { x: 30, y: -46 }], '#e11d48', 5);
  const tip = toParent(cart, { x: 60, y: -58 });
  say.textContent = 'طرف العلم جوه العربية: (60, -58)، وعلى الصفحة: (' + tip.x.toFixed(0) + ', ' + tip.y.toFixed(0) + ')';
}
angle.addEventListener('input', draw);
draw();
</script>
</html>
~~~

حرّك الزاوية وبص على الرقمين: [[(60, -58)]] مش بيتغير أبدًا، والتاني بيتغير. الكود فيه مكان واحد بس للزاوية.

---

## ١. تلات خطوات، والترتيب مهم

~~~js
const show = p => "(" + p.x.toFixed(2) + ", " + p.y.toFixed(2) + ")";
const turn = (p, a) => ({ x: Math.cos(a) * p.x - Math.sin(a) * p.y, y: Math.sin(a) * p.x + Math.cos(a) * p.y });
const scale = (p, s) => ({ x: p.x * s, y: p.y * s });
const move = (p, x, y) => ({ x: p.x + x, y: p.y + y });
const flag = { x: 10, y: 0 }, quarter = Math.PI / 2;
const a = scale(flag, 2), b = turn(a, quarter), c = move(b, 100, 50);
console.log("scale", show(a), " turn", show(b), " move", show(c));
const d = move(flag, 100, 50), e = turn(d, quarter), f = scale(e, 2);
console.log("move", show(d), " turn", show(e), " scale", show(f));
~~~

~~~text الناتج
scale (20.00, 0.00)  turn (0.00, 20.00)  move (100.00, 70.00)
move (110.00, 50.00)  turn (-50.00, 110.00)  scale (-100.00, 220.00)
~~~

السطر الأول: كبّر ([[10]] بقت [[20]])، لف ٩٠ درجة (بقى لتحت)، انقل لمكان العربية: [[(100, 70)]]. ده ناتج المثال.

السطر التاني نفس الأرقام بترتيب معكوس: النقطة راحت [[(-100, 220)]]، برّه الشاشة خالص. لأن اللف دايمًا **حوالين نقطة الصفر**: لو نقلت الأول، بقيت بتلف حوالين ركن الصفحة مش حوالين العربية. ده أشهر سبب لـ «العنصر بيلف في دايرة كبيرة بدل ما يلف في مكانه».

---

## ٢. الرجوع، وليه مش بـ [[===]]

[[toLocal]] بتعمل العكس بالترتيب المقلوب. إزاي تتأكد إن الاتنين عكس بعض فعلًا؟ **رحلة رايح جاي** على نقط كتير، منها أحجام مختلفة وأب مقلوب:

~~~js
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const toLocal = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), dx = p.x - o.x, dy = p.y - o.y;
  return { x: (cos * dx + sin * dy) / o.scaleX, y: (-sin * dx + cos * dy) / o.scaleY };
};
let exact = 0, close = 0, worst = 0;
for (let i = 0; i < 1000; i++) {
  const place = { x: i, y: -i / 3, angle: i / 7, scaleX: 0.5 + (i % 5), scaleY: i % 2 ? 1.5 : -1.5 };
  const p = { x: (i * 37) % 101, y: (i * 53) % 97 };
  const back = toLocal(place, toParent(place, p));
  const miss = Math.max(Math.abs(back.x - p.x), Math.abs(back.y - p.y));
  if (back.x === p.x && back.y === p.y) exact++;
  if (miss < 1e-6) close++;
  worst = Math.max(worst, miss);
}
console.log("=== equal:", exact, "of 1000 | within 1e-6:", close, "of 1000 | worst miss:", worst.toExponential(1));
~~~

~~~text الناتج
=== equal: 114 of 1000 | within 1e-6: 1000 of 1000 | worst miss: 1.6e-13
~~~

لو كنا كتبنا الاختبار بـ [[===]] كان هيفشل في ٨٨٦ حالة من ١٠٠٠، والكود سليم. الـ [[sin]] و [[cos]] أرقام مقرّبة، فالناتج بيفرق في الرقم السادس عشر. اختبر بسماحية ([[1e-6]] يعني واحد على مليون)، والفرق الحقيقي هنا أصغر منها بملايين المرات.

---

## ٣. تركيب عنصر من غير ما ينط

العَرَض: يافطة مرسومة على الصفحة، المستخدم سحبها وقال «ركّبها على العربية»، فاليافطة طارت لآخر الشاشة.

~~~js
const cart = { x: 200, y: 100, angle: Math.PI / 6, scaleX: 1, scaleY: 1 };
const sign = { x: 260, y: 80 };
const wrong = toParent(cart, sign);
const local = toLocal(cart, sign);
const right = toParent(cart, local);
console.log("before attaching      ", show(sign));
console.log("attached as it is     ", show(wrong));
console.log("converted, then attached", show(right), "stored as", show(local));
~~~

~~~text الناتج
before attaching       (260.0, 80.0)
attached as it is      (385.2, 299.3)
converted, then attached (260.0, 80.0) stored as (42.0, -47.3)
~~~

السبب: مكان اليافطة [[(260, 80)]] بإحداثيات **الصفحة**، وبعد التركيب نفس الأرقام اتقرت بإحداثيات **العربية**. الإصلاح: ساعة التركيب حوّل المكان بـ [[toLocal]] وسجّل الناتج. ولو العنصر عنده حركة متسجلة (كذا مكان على كذا وقت)، كل مكان منهم لازم يتحوّل، مش الحالي بس. وعند الفك اعمل العكس.

---

## ٤. سلسلة، وحلقة

إيد على دراع على عربية: امشي لفوق في السلسلة، وكل أب يحوّل النقطة لإحداثيات اللي فوقه.

~~~js
const items = {
  cart: { parent: null, x: 100, y: 0, angle: 0, scaleX: 1, scaleY: 1 },
  arm: { parent: "cart", x: 20, y: 0, angle: Math.PI / 2, scaleX: 1, scaleY: 1 },
  hand: { parent: "arm", x: 10, y: 0, angle: 0, scaleX: 1, scaleY: 1 },
};
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
function toWorld(name, p) {
  for (let at = name; at !== null; at = items[at].parent) p = toParent(items[at], p);
  return p;
}
function attach(child, parent) {
  for (let at = parent; at !== null; at = items[at].parent)
    if (at === child) throw new Error(child + " cannot follow " + parent + ": it is above it already");
  items[child].parent = parent;
}
const tip = toWorld("hand", { x: 5, y: 0 });
console.log("tip of the hand:", tip.x.toFixed(1), tip.y.toFixed(1));
try { attach("cart", "hand"); } catch (error) { console.log(error.message); }
~~~

~~~text الناتج
tip of the hand: 120.0 15.0
cart cannot follow hand: it is above it already
~~~

[[attach]] بتمشي من الأب الجديد لفوق قبل ما تركّب: لو قابلت العنصر نفسه، يبقى كده هيبقى أب لنفسه و [[toWorld]] عمرها ما هتوصل لـ [[null]]. ارفض **قبل** ما تكتب، برسالة فيها الاسمين.

---

## ٥. الأب المقلوب كمراية

الحجم السالب ([[scaleX: -1]]) بيقلب الرسمة يمين وشمال. لو بتحوّل نقطة نقطة، كل حاجة بتطلع صح لوحدها. المشكلة لو بتجمع الزوايا الأول عشان ترسم صورة الابن مرة واحدة:

~~~js
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const arm = { x: 10, y: 0, angle: Math.PI / 6, scaleX: 1, scaleY: 1 }, tip = { x: 20, y: 0 };
const body = { x: 0, y: 0, angle: 0, scaleX: 1, scaleY: 1 }, flipped = { ...body, scaleX: -1 };
const byPoints = toParent(flipped, toParent(arm, tip));
console.log("normal                ", show(toParent(body, toParent(arm, tip))));
console.log("flipped, by the points", show(byPoints));
function combine(parent, child, minus) {
  const at = toParent(parent, child);
  return { ...at, angle: parent.angle + (minus ? -child.angle : child.angle), scaleX: parent.scaleX * child.scaleX, scaleY: parent.scaleY * child.scaleY };
}
console.log("angles added          ", show(toParent(combine(flipped, arm, false), tip)));
console.log("child angle reversed  ", show(toParent(combine(flipped, arm, true), tip)));
~~~

~~~text الناتج
normal                 (27.3, 10.0)
flipped, by the points (-27.3, 10.0)
angles added           (-27.3, -10.0)
child angle reversed   (-27.3, 10.0)
~~~

في المراية، اللي بيلف مع عقارب الساعة بيبان بيلف عكسها. فلو الأب مقلوب في محور واحد، زاوية الابن بتتطرح مش بتتجمع. والاختبار مش محتاج عينك: طرف الدراع المقلوب لازم يبقى نفس الأصل وعلامة [[x]] معكوسة، وده السطر التاني.

### وحاجة لازم متلفش

ضل كارت لازم يقع تحت يمين على الشاشة مهما الكارت لف. لو الضل بيترسم جوه الكارت وبعدين الكارت كله بيتلف، لف الإزاحة الأول بسالب الزاوية:

~~~js
const turn = (p, a) => ({ x: Math.cos(a) * p.x - Math.sin(a) * p.y, y: Math.sin(a) * p.x + Math.cos(a) * p.y });
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const shadow = { x: 6, y: 8 };
for (const degrees of [0, 90, 180]) {
  const a = (degrees * Math.PI) / 180;
  const naive = turn(shadow, a);
  const fixed = turn(turn(shadow, -a), a);
  console.log("card at", String(degrees).padStart(3), " drawn inside:", show(naive).padEnd(14), " turned back first:", show(fixed));
}
~~~

~~~text الناتج
card at   0  drawn inside: (6.0, 8.0)      turned back first: (6.0, 8.0)
card at  90  drawn inside: (-8.0, 6.0)     turned back first: (6.0, 8.0)
card at 180  drawn inside: (-6.0, -8.0)    turned back first: (6.0, 8.0)
~~~

---

## ٦. صورة: امشي من الناتج للأصل

عايز تكبّر صورة صغيرة. الطريقة الطبيعية: كل بكسل في الأصل حطه في مكانه الجديد. والنتيجة:

~~~js
const picture = ["......", ".AAAA.", ".A..A.", ".AAAA.", ".A....", ".A...."];
const size = 6, middle = (size - 1) / 2;
function rotate(degrees, scale) {
  const a = (degrees * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const forward = Array.from({ length: size }, () => Array(size).fill("."));
  const inverse = Array.from({ length: size }, () => Array(size).fill("."));
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const dx = x - middle, dy = y - middle;
      const toX = Math.round(middle + scale * (cos * dx - sin * dy)), toY = Math.round(middle + scale * (sin * dx + cos * dy));
      if (picture[y][x] !== "." && forward[toY]?.[toX]) forward[toY][toX] = picture[y][x];
      const fromX = Math.round(middle + (cos * dx + sin * dy) / scale), fromY = Math.round(middle + (-sin * dx + cos * dy) / scale);
      inverse[y][x] = picture[fromY]?.[fromX] ?? ".";
    }
  return forward.map((line, y) => line.join("") + "   " + inverse[y].join("")).join("\n");
}
console.log("source -> output   output <- source");
console.log(rotate(0, 1.6));
~~~

~~~text الناتج
source -> output   output <- source
A.AA.A   AAAAAA
......   A....A
A....A   A....A
A.AA.A   AAAAAA
......   AAAAAA
A.....   A.....
~~~

على الشمال فيه خروم: بكسلات الناتج أكتر من بكسلات الأصل، ففيه أماكن محدش راح لها. على اليمين العكس: لكل بكسل في **الناتج** اسأل «أنا جاي منين؟» بالتحويل العكسي، فمفيش خانة بتفوت. دي الطريقة اللي بيشتغل بيها أي محرك صور، واسمها inverse mapping.

---

## الخلاصة

| عايز | اعمل |
|---|---|
| جوه ← برّه | حجم، وبعدين لف، وبعدين نقل |
| برّه ← جوه | شيل النقل، وعكس اللف، واقسم على الحجم |
| تركيب على أب | [[toLocal]] مرة ساعة التركيب |
| حلقة | امشي لفوق قبل الكتابة، وارفض |
| اختبار | رايح جاي بسماحية |
| تكبير صورة | من الناتج للأصل |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب في دماغك:** النقطة [[(3, 1)]] بعد لفة ٩٠ درجة، و ١٨٠، و ٢٧٠. من غير [[sin]] و [[cos]].`, done: R`التلاتة طلعوا صح، وعندك قاعدة لكل لفة.`, sol: R`~~~js
const turn = (p, degrees) => {
  const a = (degrees * Math.PI) / 180;
  return { x: Math.cos(a) * p.x - Math.sin(a) * p.y, y: Math.sin(a) * p.x + Math.cos(a) * p.y };
};
for (const degrees of [90, 180, 270]) {
  const p = turn({ x: 3, y: 1 }, degrees);
  console.log(degrees, Math.round(p.x), Math.round(p.y));
}
~~~

~~~text الناتج
90 -1 3
180 -3 -1
270 1 -3
~~~

٩٠: [[(x, y)]] بتبقى [[(-y, x)]]. و ١٨٠: العلامتين بيتقلبوا. و ٢٧٠: [[(y, -x)]]. القواعد دي بتكشف غلطة العلامة بسرعة: لو كتبت المعادلة ومش متأكد، جرّبها على [[(3, 1)]] وبص هل طلعت [[(-1, 3)]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** كارت المفروض يلف في مكانه، بس بيلف في دايرة كبيرة حوالين ركن الصفحة:
~~~js
ctx.rotate(angle);
ctx.translate(card.x, card.y);
ctx.fillRect(-40, -25, 80, 50);
~~~
صلّحه، واشرح ليه [[fillRect]] بتبدأ من سالب.`, done: R`الكارت بيلف حوالين منتصفه، وقلت الجملة اللي فيها «اللف حوالين الصفر».`, sol: R`~~~js
ctx.save();
ctx.translate(card.x, card.y);
ctx.rotate(angle);
ctx.fillRect(-40, -25, 80, 50);
ctx.restore();
~~~

في canvas أوامر التحويل بتتكتب من برّه لجوه: انقل الصفر لمكان الكارت، وبعدين لف حواليه. و [[(-40, -25)]] نص العرض ونص الطول بالسالب، عشان **منتصف** المستطيل يبقى على الصفر؛ لو بدأت من [[(0, 0)]] هيلف حوالين ركنه. و [[save]] و [[restore]] عشان التحويل ميفضلش على الرسمة اللي بعدها.

اتأكد بالحساب من [[ctx.getTransform().transformPoint(new DOMPoint(0, 0))]]: مع [[card = { x: 200, y: 100 }]] وزاوية ٩٠، الترتيب الغلط بيحط المنتصف عند [[(-100, 200)]]، والصح عند [[(200, 100)]] (اتقاست في Chrome).` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** لـ [[toParent]] و [[toLocal]]: ٥٠٠ وضع عشوائي بأحجام موجبة وسالبة، والرايح جاي بسماحية [[1e-6]]. وبعدين اقلب علامة واحدة في [[toLocal]] واتأكد إن الاختبار بيقع.`, done: R`الاختبار بيعدّي على السليم، وبيقع على النسخة المكسورة، وبيطبع أول وضع وقع عنده.`, sol: R`~~~js
let seed = 4;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const backWith = sign => (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), dx = p.x - o.x, dy = p.y - o.y;
  return { x: (cos * dx + sin * dy) / o.scaleX, y: (sign * sin * dx + cos * dy) / o.scaleY };
};
function roundTrip(toLocal) {
  for (let i = 1; i <= 500; i++) {
    const size = () => (1 + random()) * (random() < 0.5 ? -1 : 1);
    const place = { x: random() * 500, y: random() * 500, angle: random() * 7, scaleX: size(), scaleY: size() };
    const p = { x: random() * 100, y: random() * 100 }, back = toLocal(place, toParent(place, p));
    if (Math.hypot(back.x - p.x, back.y - p.y) > 1e-6) return "fails at place " + i + ", angle " + place.angle.toFixed(2);
  }
  return "500 places pass";
}
console.log("toLocal:       ", roundTrip(backWith(-1)));
console.log("one sign wrong:", roundTrip(backWith(1)));
~~~

~~~text الناتج
toLocal:        500 places pass
one sign wrong: fails at place 1, angle 1.54
~~~

كسر الكود عن قصد هو اللي بيثبت إن الاختبار بيشوف حاجة. واختيار الحجم [[1 + random()]] بعلامة عشوائية مقصود: لو سمحت بصفر، القسمة هتطلع [[Infinity]] والاختبار هيقع لسبب تاني.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك عايز يسجّل مكان كل عنصر على الصفحة (العالمي) بدل المحلي، ويقول «أسهل في الرسم». اكتب في ٤ سطور: إيه اللي هيبقى أسهل، وإيه اللي هيبوظ لما الأب يلف ١٠٠٠ مرة بزاوية صغيرة؟`, done: R`ذكرت إن كل الأبناء لازم تتعدّل مع كل حركة، وإن الغلط الصغير بيتجمع.`, sol: R`إجابة نموذجية:

«الرسم فعلًا هيبقى أسهل: مفيش تحويل. بس أي حركة للأب لازم تعدّل كل الأبناء وأبنائهم، ولو نسينا واحد هيتفك من مكانه. والأخطر إن كل تعديل فيه تقريب صغير بيتكتب فوق اللي قبله، فبعد آلاف اللفات الشكل بيبعد عن أصله. مع المحلي بنعدّل زاوية واحدة، والأبناء مبتتلمسش، والحساب كل مرة من الأرقام الأصلية.»

القاعدة العامة: خزّن اللي **مبيتغيّرش**، واحسب الباقي.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function toParent(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const x = p.x * place.scaleX, y = p.y * place.scaleY;
  return { x: place.x + cos * x - sin * y, y: place.y + sin * x + cos * y };
}
function toLocal(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const dx = p.x - place.x, dy = p.y - place.y;
  return { x: (cos * dx + sin * dy) / place.scaleX, y: (-sin * dx + cos * dy) / place.scaleY };
}
const show = p => "(" + p.x.toFixed(2) + ", " + p.y.toFixed(2) + ")";
const cart = { x: 100, y: 50, angle: Math.PI / 2, scaleX: 2, scaleY: 2 };
const flag = { x: 10, y: 0 };
const onScreen = toParent(cart, flag);
console.log("flag in the cart ", show(flag));
console.log("flag on the page ", show(onScreen));
console.log("and back again   ", show(toLocal(cart, onScreen)));`,
              expect: [R`flag on the page  (100.00, 70.00)`, R`and back again    (10.00, 0.00)`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const arm = { x: 10, y: 0, angle: Math.PI / 6, scaleX: 1, scaleY: 1 }, tip = { x: 20, y: 0 };
const body = { x: 0, y: 0, angle: 0, scaleX: 1, scaleY: 1 }, flipped = { ...body, scaleX: -1 };
const byPoints = toParent(flipped, toParent(arm, tip));
console.log("normal                ", show(toParent(body, toParent(arm, tip))));
console.log("flipped, by the points", show(byPoints));
function combine(parent, child, minus) {
  const at = toParent(parent, child);
  return { ...at, angle: parent.angle + (minus ? -child.angle : child.angle), scaleX: parent.scaleX * child.scaleX, scaleY: parent.scaleY * child.scaleY };
}
console.log("angles added          ", show(toParent(combine(flipped, arm, false), tip)));
console.log("child angle reversed  ", show(toParent(combine(flipped, arm, true), tip)));`,
              expect: [R`child angle reversed   (-27.3, 10.0)`] },
          ],
        },
        {
          cmd: "تنعيم القراءات (EMA و One Euro)",
          title: "تشيل الرعشة من غير ما الحركة تتأخر: من المتوسط لـ One Euro filter",
          learn: R`تنعّم قراءات بترعش (قلم، ماوس، GPS، حساس حرارة) بسطر واحد، وتقيس تمن التنعيم بالبكسل، وتخلي قوة التنعيم تتغير مع السرعة، وتظبطها على الوقت مش على عدد القراءات.`,
          out: R`جدول فيه الرعشة والتأخير لكل طريقة، و One Euro واخد أحسن الاتنين.`,
          ref: [
            { t: "1€ Filter (Casiez, Roussel, Vogel): الصفحة الرسمية والمعادلات", url: "https://gery.casiez.net/1euro/" },
          ],
          pre: [
            { to: "dsa/lerp و easing", why: R`السطر [[s + alpha * (v - s)]] هو lerp، والهدف بيتحرك` },
            { to: "dsa/fixed sliding window", why: R`متوسط آخر N قراية هو window بيتزحلق` },
          ],
          desc: R`أي حساس بيرعش: القلم واقف مكانه والقراءات ١٠٠، ١٠٢، ٩٩، ١٠١. لو رسمت القراءات زي ما هي الخط يطلع مهزوز. فبننعّم: كل قيمة جديدة خليط من القراية والقيمة اللي قبلها.

بس التنعيم له تمن: **التأخير**. كل ما الخليط ياخد من القديم أكتر، الرسمة تمشي ورا إيدك. الدرس بيقيس الاتنين مع بعض، وبعدين يستخدم فكرة بسيطة وذكية: الرعشة بتبان وانت بطيء، والتأخير بيبان وانت سريع. يبقى **نعّم جامد وانت بطيء، وسيب وانت سريع**. ده One Euro filter.`,
          example: R`function lowPass() {
  let last = null;
  return (value, alpha) => (last = last === null ? value : last + alpha * (value - last));
}
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));

function oneEuro({ minCutoff = 1, beta = 0.01, speedCutoff = 1 } = {}) {
  const smoothValue = lowPass(), smoothSpeed = lowPass();
  let previous = null;
  return (value, dt) => {
    const rawSpeed = previous === null ? 0 : (value - previous) / dt;
    previous = value;
    const speed = smoothSpeed(rawSpeed, alphaFor(speedCutoff, dt));
    const cutoff = minCutoff + beta * Math.abs(speed);
    return smoothValue(value, alphaFor(cutoff, dt));
  };
}

const filter = oneEuro();
console.log([100, 102, 99, 101, 100, 98].map(v => filter(v, 1 / 100).toFixed(2)).join("  "));`,
          lines: [
            R`فلتر صغير بيفتكر آخر قيمة طلّعها. كل نداء لـ [[lowPass()]] بيعمل فلتر مستقل بذاكرته (closure).`,
            R`لسه مفيش قيمة قديمة.`,
            R`القيمة الجديدة = القديمة + جزء [[alpha]] من الفرق. أول قراية بتعدّي زي ما هي. والقوسين حوالين [[last = ...]] بيخزّنوا ويرجّعوا في نفس السطر.`,
            R`نهاية الفلتر.`,
            R`بيحوّل «تردد القطع» ([[cutoff]] بالهرتز) لـ [[alpha]]، حسب الوقت بين القرايتين [[dt]]. تردد أقل = تنعيم أقوى.`,
            R`إعدادات One Euro: [[minCutoff]] التنعيم وانت واقف، و [[beta]] قد إيه يخف مع السرعة، و [[speedCutoff]] تنعيم السرعة نفسها. والـ [[= {}]] عشان تنفع من غير أي إعدادات.`,
            R`فلترين: واحد للقيمة، وواحد للسرعة.`,
            R`القراية اللي فاتت، عشان نحسب منها السرعة.`,
            R`الدالة اللي هتستخدمها: القراية، والوقت اللي فات من اللي قبلها بالثواني.`,
            R`السرعة = الفرق ÷ الوقت (بكسل في الثانية). أول مرة 0.`,
            R`احفظ القراية للمرة الجاية.`,
            R`نعّم السرعة، لأن الرعشة بتعمل سرعة كدابة.`,
            R`قلب الفكرة: كل ما السرعة تزيد، تردد القطع يعلى، يعني تنعيم أقل. [[Math.abs]] عشان الاتجاه مش مهم.`,
            R`نعّم القيمة بالقوة اللي لسه حاسبينها.`,
            R`نهاية الدالة اللي جوه.`,
            R`نهاية [[oneEuro]].`,
            R`فلتر بالإعدادات الافتراضية.`,
            R`٦ قراءات بترعش حوالين ١٠٠، كل واحدة بعد ١ على ١٠٠ من الثانية.`,
          ],
          try: R`شغّل المثال. وبعدين جرّب عدو تاني: قراية واحدة طايرة. حساس حرارة قال [[20.1, 20.0, 20.2, 85.0, 20.1, 20.3, 20.2, 20.1]]. نعّمها بـ EMA بـ [[alpha = 0.3]]، وبالوسيط (median) لآخر ٣، وقارن.`,
          sol: R`القراءات بين ٩٨ و ١٠٢، والناتج بين ٩٩.٩٧ و ١٠٠.١٣:

~~~text الناتج
100.00  100.13  100.06  100.12  100.11  99.97
~~~

والقراية الطايرة:

~~~text الناتج
readings     20.1  20.0  20.2  85.0  20.1  20.3  20.2  20.1
ema 0.3      20.1  20.1  20.1  39.6  33.7  29.7  26.9  24.8
median of 3  20.1  20.1  20.1  20.2  20.2  20.3  20.2  20.2
~~~

الـ EMA صدّق الـ ٨٥ وفضل متأثر بيها ٥ قراءات. الوسيط رماها، لأنه بيرتّب آخر ٣ وياخد اللي في النص، والطاير عمره ما يبقى في النص. فاختار حسب نوع الغلط: رعشة صغيرة حوالين القيمة الصح = EMA أو One Euro. قراية غلط خالص = وسيط الأول، وبعدين نعّم.`,
          solCode: R`const readings = [20.1, 20.0, 20.2, 85.0, 20.1, 20.3, 20.2, 20.1];
let s = null;
const ema = readings.map(v => (s = s === null ? v : s + 0.3 * (v - s)));
const median = readings.map((_, i) => {
  const three = readings.slice(Math.max(0, i - 2), i + 1).sort((a, b) => a - b);
  return three[Math.floor(three.length / 2)];
});
const row = values => values.map(v => v.toFixed(1).padStart(6)).join("");
console.log("readings   " + row(readings));
console.log("ema 0.3    " + row(ema));
console.log("median of 3" + row(median));`,
          flag: "script",
          deep: {
            why: R`نفس المشكلة في حتت كتير: مؤشر بيمشي ورا إيدك، ورقم سرعة نت بيرقص في الواجهة، ونقطة على الخريطة بتنط، ومقياس صوت. الناس بتزوّد التنعيم لحد ما الرعشة تختفي، وبعدين يجي لها شكوى «بقى تقيل»، وترجع تقلله. اللي بيقيس الاتنين مع بعض بيخرج من الدايرة دي.`,
            how: R`الـ EMA (exponential moving average) بيفتكر قيمة واحدة بس، مش آخر N قراية. كل قراية تأثيرها بيقل مع الوقت: بعد خطوة [[1 - alpha]] منها، وبعد خطوتين [[(1 - alpha) ** 2]].

و [[alpha]] بتتحسب من تردد القطع: [[alpha = 1 / (1 + tau / dt)]] و [[tau = 1 / (2 * PI * cutoff)]]. ده بيخلي الإعداد «بالهرتز» ومش مرتبط بعدد القراءات في الثانية.`,
            when: R`قلم وماوس وإيد وكاميرا: One Euro. رقم بيتعرض للمستخدم (سرعة تحميل، وقت باقي): EMA بسيط كفاية. قراءات فيها قيم طايرة: وسيط قبل أي حاجة. تحليل بعد ما البيانات كلها جت: متستخدمش أي واحد من دول، خد متوسط من الناحيتين (قبل وبعد) فميبقاش فيه تأخير أصلًا.`,
            mistakes: R`تثبّت [[alpha]] وتنسى إن جهاز تاني بيبعت قراءات أكتر. وتظبط [[beta]] على زوم ١٠٠٪ بس. وتنعّم اللي هيتحفظ وترمي الأصل، فمتقدرش ترجع. وتبدأ الفلتر من 0 بدل أول قراية، فالخط يبدأ من ركن الصفحة. وتقيس الرعشة بس من غير التأخير.`,
          },
          teach: R`## المشكلة، والمحاولة الأولى

أول فكرة في دماغ أي حد: متوسط آخر ٥ قراءات. بتشتغل، وبتأخّر. ليه؟ لأن في وسط الخمسة فيه أربعة **قدام**، فالمتوسط هو مكانك من شوية.

الأخف منها سطر واحد، EMA: امشي جزء ثابت من المسافة ناحية القراية الجديدة.

~~~js
let smooth = null;
for (const reading of [100, 100, 200, 200, 200, 200, 200]) {
  smooth = smooth === null ? reading : smooth + 0.3 * (reading - smooth);
  console.log("reading", reading, " smooth", smooth.toFixed(1));
}
~~~

~~~text الناتج
reading 100  smooth 100.0
reading 100  smooth 100.0
reading 200  smooth 130.0
reading 200  smooth 151.0
reading 200  smooth 165.7
reading 200  smooth 176.0
reading 200  smooth 183.2
~~~

القراية نطت من ١٠٠ لـ ٢٠٠. الناتج مشي ٣٠٪ من الفرق، وبعدين ٣٠٪ من الباقي، وهكذا. بعد ٥ قراءات لسه عند ١٨٣. ده هو التأخير بعينه.

---

## ١. قيس الاتنين مع بعض

معمل بتجربتين: قلم **واقف** بيرعش بكسلين في أي ناحية (نقيس الرعشة اللي فضلت)، وقلم **سريع** ماشي ١٥٠٠ بكسل في الثانية من غير رعشة (نقيس الناتج متأخر عنه كام بكسل):

~~~js
const DT = 1 / 100;
let seed = 11;
const noise = size => { seed = (seed * 1103515245 + 12345) % 2147483648; return (seed / 2147483648 - 0.5) * 2 * size; };
const still = Array.from({ length: 300 }, () => 500 + noise(2));
const fast = Array.from({ length: 300 }, (_, i) => i * DT * 1500);

const last = [];
const none = () => v => v;
const average = n => () => { const box = []; return v => { box.push(v); if (box.length > n) box.shift(); return box.reduce((a, b) => a + b) / box.length; }; };
const ema = alpha => () => { let s = null; return v => (s = s === null ? v : s + alpha * (v - s)); };
const alphaFor = cutoff => 1 / (1 + 1 / (2 * Math.PI * cutoff * DT));
const euro = (minCutoff, beta) => () => {
  let value = null, speed = 0, previous = null;
  return v => {
    const raw = previous === null ? 0 : (v - previous) / DT;
    previous = v;
    speed += alphaFor(1) * (raw - speed);
    return (value = value === null ? v : value + alphaFor(minCutoff + beta * Math.abs(speed)) * (v - value));
  };
};
function measure(name, make) {
  const calm = make(), a = still.map(v => calm(v)).slice(100);
  const run = make(), b = fast.map(v => run(v));
  const shake = Math.max(...a) - Math.min(...a);
  const behind = fast[299] - b[299];
  console.log(name.padEnd(22), "shake", shake.toFixed(2).padStart(5), "px | behind", behind.toFixed(1).padStart(6), "px");
}
measure("no filter", none);
measure("average of 5", average(5));
measure("average of 20", average(20));
measure("ema 0.3", ema(0.3));
measure("ema 0.06", ema(0.06));
measure("one euro 1 / 0.01", euro(1, 0.01));
measure("one euro 1 / 0.05", euro(1, 0.05));
~~~

~~~text الناتج
no filter              shake  3.94 px | behind    0.0 px
average of 5           shake  2.48 px | behind   30.0 px
average of 20          shake  0.98 px | behind  142.5 px
ema 0.3                shake  2.25 px | behind   35.0 px
ema 0.06               shake  0.70 px | behind  235.0 px
one euro 1 / 0.01      shake  0.74 px | behind   14.9 px
one euro 1 / 0.05      shake  0.89 px | behind    3.1 px
~~~

بص على الأربع سطور اللي في النص: كل ما الرعشة تقل، التأخير يزيد. متوسط ٢٠ قراية شال ٣ أرباع الرعشة وأخّر الخط ١٤٢ بكسل، يعني حوالي ٤ سنتي على شاشة عادية. مفيش رقم [[alpha]] بيكسب الاتنين.

وآخر سطرين كسروا القاعدة دي: رعشة أقل من بكسل، وتأخير ١٥ أو ٣ بكسل.

---

## ٢. ليه One Euro كسبت؟

لأنها مش بتستخدم [[alpha]] واحدة. بص على السطر ده:

~~~js
const cutoff = minCutoff + beta * Math.abs(speed);
~~~

| الحالة | السرعة | cutoff | النتيجة |
|---|---|---|---|
| واقف وبيرعش | حوالي 0 بعد تنعيمها | حوالي [[minCutoff]] = 1 | تنعيم جامد، والتأخير مش باين لأنك أصلًا واقف |
| ماشي بسرعة ١٥٠٠ | ١٥٠٠ | [[1 + 0.01 * 1500]] = 16 | تنعيم خفيف، والرعشة مش باينة لأنك بتتحرك |

### تظبطها في خطوتين

1. [[beta = 0]]، وامسك القلم ثابت، وقلل [[minCutoff]] لحد ما الرعشة تروح.
2. حرّك بسرعة، وزوّد [[beta]] لحد ما التأخير ميبقاش مضايق.

ده الترتيب المكتوب في الصفحة الرسمية للفلتر. ولو عكسته هتلف حوالين نفسك.

---

## ٣. حالة: ناعم عندي ومهزوز عند غيري

نفس الكود، وجهاز بيبعت ٦٠ قراية في الثانية وجهاز ٢٤٠:

~~~js
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
function after(seconds, rate, alphaOf) {
  let s = 0;
  for (let i = 0; i < seconds * rate; i++) s += alphaOf(1 / rate) * (100 - s);
  return s.toFixed(1);
}
for (const rate of [60, 120, 240])
  console.log(String(rate).padStart(3), "readings/s:  fixed alpha 0.1 ->", after(0.1, rate, () => 0.1), "  alpha from dt ->", after(0.1, rate, dt => alphaFor(1.5, dt)));
~~~

~~~text الناتج
 60 readings/s:  fixed alpha 0.1 -> 46.9   alpha from dt -> 58.3
120 readings/s:  fixed alpha 0.1 -> 71.8   alpha from dt -> 59.6
240 readings/s:  fixed alpha 0.1 -> 92.0   alpha from dt -> 60.3
~~~

[[alpha]] الثابتة بتتطبق مرة لكل قراية، فاللي بيبعت ٢٤٠ وصل ٩٢ في عُشر ثانية والتاني ٤٧: يعني عند واحد تنعيم خفيف وعند التاني تقيل. ولما [[alpha]] بتتحسب من [[dt]] الأرقام بتقرّب من بعض (٥٨ و ٦٠ و ٦٠). دي نفس غلطة «قرّب ١٠٪ كل فريم» في درس الـ easing.

---

## ٤. فخ الزوم

المستخدم قرّب ١٦ مرة عشان يرسم تفاصيل، والقلم بقى يتأخر:

~~~js
const DT = 1 / 100, alphaFor = cutoff => 1 / (1 + 1 / (2 * Math.PI * cutoff * DT));
function behind(zoom, beta) {
  let value = 0, speed = 0, previous = 0, now = 0;
  for (let i = 1; i < 300; i++) {
    now = (i * DT * 1500) / zoom;
    speed += alphaFor(1) * ((now - previous) / DT - speed);
    previous = now;
    value += alphaFor(1 + beta * Math.abs(speed)) * (now - value);
  }
  return ((now - value) * zoom).toFixed(1);
}
for (const zoom of [1, 4, 16]) console.log("zoom", String(zoom).padStart(2), " behind on the screen:", behind(zoom, 0.01), "px,  with beta * zoom:", behind(zoom, 0.01 * zoom), "px");
~~~

~~~text الناتج
zoom  1  behind on the screen: 14.9 px,  with beta * zoom: 14.9 px
zoom  4  behind on the screen: 50.3 px,  with beta * zoom: 14.9 px
zoom 16  behind on the screen: 123.2 px,  with beta * zoom: 14.9 px
~~~

الفلتر شغال على إحداثيات **الرسمة**، ومع زوم ١٦ حركة ١٥٠٠ بكسل على الشاشة بقت ٩٤ وحدة بس على الرسمة. السرعة اللي بيشوفها قلت، فافتكرك بطيء ونعّم جامد. [[beta]] وحدتها «لكل بكسل في الثانية»، فلو البكسل اتغير معناه لازم تتضرب في الزوم. القاعدة: أي إعداد ليه وحدة، اسأل الوحدة دي بتتغير مع إيه.

---

## الخلاصة

| عندك | استخدم |
|---|---|
| رقم بيرقص في الواجهة | EMA: [[s += alpha * (v - s)]] |
| قلم أو إيد أو كاميرا | One Euro |
| قراية طايرة | median لآخر ٣ أو ٥ |
| أجهزة بسرعات مختلفة | [[alpha]] من [[dt]] |
| زوم | [[beta * zoom]] |
| قبل ما تختار | قيس الرعشة **و** التأخير |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب:** EMA بـ [[alpha = 0.5]]، والقيمة الحالية ١٠، وجت ٣ قراءات كلهم ٢٠. الناتج بعد كل واحدة؟ وهيوصل ٢٠ إمتى؟`, done: R`التلات أرقام صح، وقلت ليه «عمره ما يوصل بالظبط» نظريًا.`, sol: R`~~~js
let s = 10;
for (const reading of [20, 20, 20]) { s = s + 0.5 * (reading - s); console.log(s); }
~~~

~~~text الناتج
15
17.5
18.75
~~~

كل مرة بيقطع نص الباقي، فالباقي ٥ وبعدين ٢.٥ وبعدين ١.٢٥. نظريًا بيقرّب للأبد. ولو الواجهة لازم تقف (عشان متفضلش ترسم)، حط شرط: لو الفرق أقل من [[0.01]] خد القيمة نفسها.` },
            { lvl: 'تطبيق', t: R`**ابني وقيس:** البديل القديم اسمه «الحبل»: سن القلم مربوط بحبل طوله ١٠ بكسل، ومش بيتحرك غير لما الإيد تبعد أكتر من كده. اكتبه، وقيس التأخير على ٢٠٠ و ٢٠٠٠ بكسل في الثانية.`, done: R`عرفت التأخير بيساوي إيه، وليه الناس اشتكت منه.`, sol: R`~~~js
function deadZone(length) {
  let tip = null;
  return value => {
    if (tip === null) tip = value;
    const away = value - tip;
    if (Math.abs(away) > length) tip = value - Math.sign(away) * length;
    return tip;
  };
}
const still = deadZone(10), moving = deadZone(10);
console.log("shaking:", [100, 103, 98, 101, 97].map(v => still(v)).join(" "));
console.log("slow:   ", [0, 5, 10, 15, 20, 25, 30].map(v => moving(v)).join(" "));
for (const speed of [200, 2000]) {
  const rope = deadZone(10);
  let last = 0, tip = 0;
  for (let i = 0; i <= 100; i++) { last = (i * speed) / 100; tip = rope(last); }
  console.log("speed", speed, "px/s, behind", last - tip, "px");
}
~~~

~~~text الناتج
shaking: 100 100 100 100 100
slow:    0 0 0 5 10 15 20
speed 200 px/s, behind 10 px
speed 2000 px/s, behind 10 px
~~~

الرعشة راحت خالص، بس التأخير طول الحبل **مهما كانت السرعة**. حتى في الحركة البطيئة الدقيقة السن وراك ١٠ بكسل. ينفع لما التأخير الثابت مقصود (خط زخرفي ناعم)، ومش كإعداد افتراضي للكتابة.` },
            { lvl: 'تطبيق', t: R`**refactor:** كاميرا لعبة بتمشي ورا اللاعب بـ [[camera += (player - camera) * 0.1]] كل فريم. خلّيها تدّي نفس النتيجة على ٣٠ و ٦٠ و ١٤٤ فريم.`, done: R`بعد نص ثانية الأرقام التلاتة قريبة من بعض أو متساوية.`, sol: R`~~~js
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
function follow(rate, step) {
  let camera = 0;
  for (let i = 0; i < rate / 2; i++) camera = step(camera, 100, 1 / rate);
  return camera.toFixed(1);
}
const perFrame = (x, target) => x + 0.1 * (target - x);
const byTime = (x, target, dt) => x + (1 - Math.exp(-6 * dt)) * (target - x);
const lowPass = (x, target, dt) => x + alphaFor(1, dt) * (target - x);
for (const rate of [30, 60, 144]) console.log(String(rate).padStart(3), "fps  per frame", follow(rate, perFrame), " 1 - e^(-6 dt)", follow(rate, byTime), " cutoff 1 Hz", follow(rate, lowPass));
~~~

~~~text الناتج
 30 fps  per frame 79.4  1 - e^(-6 dt) 95.0  cutoff 1 Hz 94.2
 60 fps  per frame 95.8  1 - e^(-6 dt) 95.0  cutoff 1 Hz 95.0
144 fps  per frame 99.9  1 - e^(-6 dt) 95.0  cutoff 1 Hz 95.4
~~~

[[1 - Math.exp(-6 * dt)]] هي الصيغة الدقيقة: الباقي بيقل بنفس النسبة في نفس الوقت مهما قسمته على كام فريم، فالتلات أرقام متطابقين. ومعادلة [[cutoff]] تقريب ليها، بيقرّب كل ما [[dt]] تصغر. الـ ٦ معناها السرعة: أكبر = كاميرا أسرع.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك عايز ينعّم خط بعد ما المستخدم خلّص رسمه (النقط كلها موجودة)، وبيسأل يستخدم One Euro بأنهي أرقام. رد عليه في ٣ سطور.`, done: R`قلت له إن المشكلة مش الأرقام، وإن فيه حل من غير تأخير.`, sol: R`إجابة نموذجية:

«One Euro معمولة للحالة اللي مش عارف فيها اللي جاي. انت عندك النقط كلها، فكل نقطة تقدر تاخد متوسطها من اللي قبلها **واللي بعدها** ([[(a + 2 * b + c) / 4]] وتكررها مرتين تلاتة)، وكده مفيش تأخير في أي اتجاه. بس ثبّت أول نقطة وآخر نقطة والأركان الحادة، وإلا الخط هيقصر والزوايا هتتدوّر. واحفظ النقط الأصلية جنب الناتج عشان تقدر تغيّر قوة التنعيم بعدين.»` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function lowPass() {
  let last = null;
  return (value, alpha) => (last = last === null ? value : last + alpha * (value - last));
}
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));

function oneEuro({ minCutoff = 1, beta = 0.01, speedCutoff = 1 } = {}) {
  const smoothValue = lowPass(), smoothSpeed = lowPass();
  let previous = null;
  return (value, dt) => {
    const rawSpeed = previous === null ? 0 : (value - previous) / dt;
    previous = value;
    const speed = smoothSpeed(rawSpeed, alphaFor(speedCutoff, dt));
    const cutoff = minCutoff + beta * Math.abs(speed);
    return smoothValue(value, alphaFor(cutoff, dt));
  };
}

const filter = oneEuro();
console.log([100, 102, 99, 101, 100, 98].map(v => filter(v, 1 / 100).toFixed(2)).join("  "));`,
              expect: [R`100.00  100.13  100.06  100.12  100.11  99.97`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const DT = 1 / 100;
let seed = 11;
const noise = size => { seed = (seed * 1103515245 + 12345) % 2147483648; return (seed / 2147483648 - 0.5) * 2 * size; };
const still = Array.from({ length: 300 }, () => 500 + noise(2));
const fast = Array.from({ length: 300 }, (_, i) => i * DT * 1500);

const last = [];
const none = () => v => v;
const average = n => () => { const box = []; return v => { box.push(v); if (box.length > n) box.shift(); return box.reduce((a, b) => a + b) / box.length; }; };
const ema = alpha => () => { let s = null; return v => (s = s === null ? v : s + alpha * (v - s)); };
const alphaFor = cutoff => 1 / (1 + 1 / (2 * Math.PI * cutoff * DT));
const euro = (minCutoff, beta) => () => {
  let value = null, speed = 0, previous = null;
  return v => {
    const raw = previous === null ? 0 : (v - previous) / DT;
    previous = v;
    speed += alphaFor(1) * (raw - speed);
    return (value = value === null ? v : value + alphaFor(minCutoff + beta * Math.abs(speed)) * (v - value));
  };
};
function measure(name, make) {
  const calm = make(), a = still.map(v => calm(v)).slice(100);
  const run = make(), b = fast.map(v => run(v));
  const shake = Math.max(...a) - Math.min(...a);
  const behind = fast[299] - b[299];
  console.log(name.padEnd(22), "shake", shake.toFixed(2).padStart(5), "px | behind", behind.toFixed(1).padStart(6), "px");
}
measure("no filter", none);
measure("average of 5", average(5));
measure("average of 20", average(20));
measure("ema 0.3", ema(0.3));
measure("ema 0.06", ema(0.06));
measure("one euro 1 / 0.01", euro(1, 0.01));
measure("one euro 1 / 0.05", euro(1, 0.05));`,
              expect: [R`one euro 1 / 0.05      shake  0.89 px | behind    3.1 px`] },
          ],
        },
      ]
    },
]);
