// تكملة تاب diag: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/diag/01.js (شرح حقول الدرس في أوله)
MORE("diag", [
    {
      t: "قضايا بالقياس: بطيء، وبيبطأ، وواقف",
      l: 3,
      n: "كود اتسرّع والبصمة كشفت إنه غيّر الناتج، واستيراد بيبطأ كل ما يشتغل، وبرنامج واقف من غير ولا رسالة",
      goal: [R`تبدأ أي مشكلة أداء برقم، وتكسر فرضياتك بالقياس واحدة واحدة، وتثبت إن التصليح مغيّرش حاجة تانية.`],
      projects: [
        { lvl: 'صغير', t: R`[[same.mjs]]: الجديد أسرع؟ وبيقول نفس الكلام؟`, what: R`أداة بتاخد أمرين، القديم والجديد، وتقول حاجتين مع بعض: الفرق في الوقت، وهل الناتج هو هو حرف بحرف. من درس «سرّع من غير ما تغيّر الناتج».`, done: R`نسخة أسرع وناتجها زي القديم عدّت، ونسخة أسرع نسيت الترتيب اتمسكت بأول سطر مختلف، والأمر اللي بيطبع الوقت اترفضت مقارنته من الأول.`, sol: R`## شكله

~~~text bash demo
$ node same.mjs "node report.js old" "node report.js new"
old 284 ms, new 164 ms (the middle of 5 runs), 1.7x
same output: 3ba496152870, 15190 bytes
$ node same.mjs "node report.js old" "node report.js wrong"
old 341 ms, new 177 ms (the middle of 5 runs), 1.9x
DIFFERENT output, line 2:
  old: فرع 1: 1746
  new: فرع 7: 1559
exit 1
$ node same.mjs "node report.js dated" "node report.js new"
the OLD command gives a different output every time, so it cannot be compared yet
line 1:
  old: printed at 20174762487700
  new: printed at 20174943619000
exit 2
~~~

بص على التانية: [[1.9x]] رقم حلو، والناتج غلط. لو الأداة بتقيس الوقت بس كنت هتفرح بيها.

## الكود

~~~js same.mjs
// node same.mjs "<old command>" "<new command>" [runs]: is the new one faster, and does it still say the same thing?
import { spawnSync } from "node:child_process"; import crypto from "node:crypto";

const [oldCmd, newCmd, runs = 5] = process.argv.slice(2);
if (!newCmd) { console.error('usage: node same.mjs "<old command>" "<new command>" [runs]'); process.exit(2); }

function once(cmd) {
  const start = performance.now(), r = spawnSync(cmd, { shell: true, maxBuffer: 1 << 28 });
  if (r.status !== 0) { console.error($__bt"$__{cmd}" failed with $__{r.status}: $__{r.stderr.toString().trim().split("\n").at(-1)}$__bt); process.exit(2); }
  return { ms: performance.now() - start, bytes: r.stdout.length, hash: crypto.createHash("sha256").update(r.stdout).digest("hex").slice(0, 12), text: r.stdout.toString() };
}
const middle = (list) => list.map((r) => r.ms).sort((a, b) => a - b)[Math.floor(list.length / 2)];
const firstDifference = (a, b) => { const x = a.split("\n"), y = b.split("\n"), i = x.findIndex((l, n) => l !== y[n]); return i < 0 ? $__btline $__{x.length + 1}: the new one goes on$__bt : $__btline $__{i + 1}:\n  old: $__{x[i]?.slice(0, 80)}\n  new: $__{y[i]?.slice(0, 80) ?? "(nothing)"}$__bt; };

// the old one against itself first: if it never says the same thing twice, a comparison proves nothing
const a = once(oldCmd), b = once(oldCmd);
if (a.hash !== b.hash) { console.log($__btthe OLD command gives a different output every time, so it cannot be compared yet\n$__{firstDifference(a.text, b.text)}$__bt); process.exit(2); }
if (a.bytes === 0) { console.log("the old command prints nothing, so there is nothing to compare"); process.exit(2); }

const olds = [a, b], news = [];
for (let i = 0; i < runs; i++) { news.push(once(newCmd)); if (olds.length < runs) olds.push(once(oldCmd)); }   // one of each, so a busy minute hits both
const wrong = news.find((r) => r.hash !== a.hash);

console.log($__btold $__{middle(olds).toFixed(0)} ms, new $__{middle(news).toFixed(0)} ms (the middle of $__{runs} runs), $__{(middle(olds) / middle(news)).toFixed(1)}x$__bt);
console.log(wrong ? $__btDIFFERENT output, $__{firstDifference(a.text, wrong.text)}$__bt : $__btsame output: $__{a.hash}, $__{a.bytes} bytes$__bt);
process.exitCode = wrong ? 1 : 0;
~~~

~~~js report.js (التقرير بأربع طرق)
// the same report written four ways: node report.js old | new | wrong | dated
const sales = Array.from({ length: 6000 }, (_, i) => ({ branch: $__btفرع $__{(i * 7) % 900}$__bt, total: (i * 37) % 500 }));
const ways = {
  old() {
    const names = [...new Set(sales.map((s) => s.branch))].sort();
    return names.map((n) => $__bt$__{n}: $__{sales.filter((s) => s.branch === n).map((s) => s.total).reduce((a, b) => a + b, 0)}$__bt);
  },
  new() {
    const sums = new Map();
    for (const s of sales) sums.set(s.branch, (sums.get(s.branch) ?? 0) + s.total);
    return [...sums].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([n, t]) => $__bt$__{n}: $__{t}$__bt);
  },
  wrong() {
    const sums = new Map();
    for (const s of sales) sums.set(s.branch, (sums.get(s.branch) ?? 0) + s.total);
    return [...sums].map(([n, t]) => $__bt$__{n}: $__{t}$__bt);
  },
  dated: () => [$__btprinted at $__{process.hrtime.bigint()}$__bt, ...ways.new()],
};
console.log(ways[process.argv[2]]().join("\n"));
~~~

## ليه كده

- **القديم قدام نفسه الأول:** لو الأمر بيطبع التاريخ أو رقم عشوائي، ناتجه هيختلف كل مرة، وأي مقارنة بعد كده ملهاش معنى. فبنرفض بـ [[exit 2]] بدل ما نقول «الجديد غلط» وهو بريء.
- **[[exit 1]] غير [[exit 2]]:** الأول معناه «الناتج اتغيّر»، والتاني «معرفتش أحكم».
- **مرة من ده ومرة من ده:** لو شغّلنا الخمسة القدام ورا بعض وبعدهم الخمسة الجداد، وبرنامج تاني اشتغل في النص، هيظلم واحد فيهم بس.
- **الرقم اللي في النص (median)** مش المتوسط: تشغيلة واحدة بطيئة مبتحرّكوش.

## الغلطة المستخبية في [[wrong]]

[[Map]] بتحتفظ بترتيب أول ظهور، والتقرير القديم كان مرتّب بالاسم. فالأرقام كلها صح والترتيب اتغيّر، وده من أكتر الحاجات اللي بتضيع في التسريع.

## حدوده

الوقت هنا فيه تشغيل Node نفسه، وده أكتر من ١٠٠ ملّي في كل مرة، فالفرق الحقيقي بين الكودين أكبر من [[1.7x]]. عشان تقيس الدالة لوحدها شوف المشروع الكبير تحت.` },
        { lvl: 'صغير', t: R`[[rate.js]]: عدّاد بيقولك «أنا ببطأ»`, what: R`دالة [[tick()]] تحطها جوه أي لفّة طويلة: كل ألف عنصر تطبع الألف دول أخدوا قد إيه، ولو الوقت بيزيد تنبّهك مرة واحدة. من درس «بيبطأ كل ما يشتغل».`, done: R`لفّة بتدوّر في قايمة بتكبر اتقال عليها [[SLOWING DOWN]]، والاختبارات بتثبت إن سطر واحد بطيء مبيعملش إنذار.`, sol: R`## شكله

~~~text bash demo
$ node import.js
   1000       5 ms  sent=1000
   2000      19 ms  sent=2000
   3000      16 ms  sent=3000
   4000      23 ms  sent=4000
   5000      24 ms  sent=5000
   6000      38 ms  sent=6000
   7000      44 ms  sent=7000
         SLOWING DOWN: 1000 items took 16 ms at the start and take 38 ms now. What grows with every item?
   8000      50 ms  sent=8000
$ node --test rate.test.js
✔ steady work says nothing
✔ one slow line is not a trend
✔ a steady climb is reported once
ℹ tests 3
ℹ pass 3
ℹ fail 0
ℹ skipped 0
~~~

## الكود

~~~js rate.js
// const tick = rate({ every: 500 }); … tick() after every item: prints how fast the last ones were, and says when it is slowing down
function rate({ every = 500, print = console.log, now = () => performance.now(), warnAt = 1.5 } = {}) {
  const speeds = [];
  let count = 0, last = now(), warned = false;
  return function tick(extra = {}) {
    if (++count % every) return;
    const t = now(), ms = t - last;
    last = t;
    speeds.push(ms);
    const more = Object.entries(extra).map(([k, v]) => $__bt  $__{k}=$__{typeof v === "function" ? v() : v}$__bt).join("");
    print($__bt$__{String(count).padStart(7)}  $__{ms.toFixed(0).padStart(6)} ms$__{more}$__bt);

    // compare the middle of the first three with the middle of the last three: one slow line is not a trend
    if (warned || speeds.length < 6) return;
    const middle = (a) => [...a].sort((x, y) => x - y)[1];
    const first = middle(speeds.slice(0, 3)), recent = middle(speeds.slice(-3));
    if (recent > first * warnAt) {
      warned = true;
      print($__bt         SLOWING DOWN: $__{every} items took $__{first.toFixed(0)} ms at the start and take $__{recent.toFixed(0)} ms now. What grows with every item?$__bt);
    }
  };
}
module.exports = { rate };
~~~

~~~js import.js (اللفّة اللي بتبطأ)
const { rate } = require("./rate.js");
const tick = rate({ every: 1000 }), sent = [];
for (let i = 1; i <= 8000; i++) {
  if (!sent.includes($__btorder-$__{i}$__bt)) sent.push($__btorder-$__{i}$__bt);   // looks through everything we sent before
  tick({ sent: () => sent.length });
}
~~~

~~~js rate.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { rate } = require("./rate.js");

// a clock we move by hand: the test does not depend on how busy the machine is
function play(times) {
  let clock = 0;
  const lines = [], tick = rate({ every: 1, print: (l) => lines.push(l), now: () => clock });
  for (const ms of times) { clock += ms; tick(); }
  return lines.filter((l) => l.includes("SLOWING"));
}
test("steady work says nothing", () => assert.equal(play([100, 104, 98, 101, 99, 103, 100, 102]).length, 0));
test("one slow line is not a trend", () => assert.equal(play([100, 100, 100, 100, 900, 100, 100, 100]).length, 0));
test("a steady climb is reported once", () => assert.equal(play([100, 130, 160, 190, 220, 250, 280, 310]).length, 1));
~~~

## ليه كده

- **وقت آخر ألف، مش الوقت الكلي:** «خلّص ٨٠٠٠ في ٢٠٠ ملّي» مبيقولش حاجة. «الألف كانت بـ ١٦ ودلوقتي بـ ٣٨» بيقول إن فيه حاجة بتكبر.
- **أول ٣ قدام آخر ٣، والرقم اللي في النص من كل واحدة:** كده سطر واحد بطيء (الجهاز انشغل ثانية) مبيتحسبش اتجاه.
- **[[now]] من برّه:** الاختبار بيحرّك الساعة بإيده، فمش بينام ومش بيتأثر بزحمة الجهاز.
- **[[extra]]:** اطبع جنب الوقت حجم أي حاجة بتشك فيها ([[sent=7000]]). لما الرقمين يكبروا مع بعض، بقى عندك مشتبه فيه.

## وتصليح اللفّة

[[sent.includes(…)]] بتبص على كل اللي فات. غيّر [[sent]] لـ [[Set]] و [[includes]] لـ [[has]]، والسطور هتثبت.

## غلطة شائعة

[[every]] صغيرة قوي. جرّبنا نفس اللفّة بـ [[every: 20]]، والإنذار طلع بدري والسطر كله أصفار: [[20 items took 0 ms at the start and take 0 ms now]]. وجرّبنا [[every: 10]] على شغل ثابت مبيبطأش، وزعق برضه. وقت أقل من ملّي أغلبه دوشة. كبّر [[every]] لحد ما كل سطر ياخد ١٠ ملّي على الأقل.

## حدوده

بيقول **إن** فيه حاجة بتكبر، مش **إيه** هي. الخطوة اللي بعدها [[node --cpu-prof]] زي الدرس.` },
        { lvl: 'متوسط', t: R`[[watchdog.mjs]]: ساكت ليه؟ بيحسب ولا مستني؟`, what: R`غلاف لأي أمر: لو سكت أكتر من كام ثانية، يقيس المعالج، ويقول «بيلف في لفّة» ولا «مستني حد»، ويكتب آخر سطر اتطبع، ويوقّفه. من درس «واقف من غير رسالة خطأ».`, done: R`لفّة ملهاش آخر طلعت [[COMPUTING]]، وطلب لسيرفر مبيردّش طلع [[WAITING]]، وأمر خلص عادي رجّع كود الخروج بتاعه زي ما هو.`, sol: R`## شكله

~~~text bash demo (Windows)
$ node watchdog.mjs 2 -- node loop.js
step 1: read
step 2: plan
watchdog: silent for 2 s, processor 96% → COMPUTING: look for a loop whose end never comes
          last line: step 2: plan
exit 124
$ node watchdog.mjs 2 -- node wait.js
step 1: ask the server
watchdog: silent for 2 s, processor 0% → WAITING: look for a request, a lock or a timer without a limit
          last line: step 1: ask the server
exit 124
$ node watchdog.mjs 2 -- node parent.js
step 1: read
step 2: plan
watchdog: silent for 2 s, processor 102% → COMPUTING: look for a loop whose end never comes
          last line: step 2: plan
exit 124
$ node watchdog.mjs 2 -- node fine.js
done
exit 3
~~~

واتجرّب على Linux كمان (في [[docker run node:24-alpine]]): [[wait.js]] طلع [[0%]]، و [[npm run job]] اللي بيشغّل [[loop.js]] طلع [[100%]].

## الكود

~~~js watchdog.mjs
// node watchdog.mjs <seconds of silence> -- <command…>: if the command goes quiet, say whether it is computing or waiting, then stop it
import fs from "node:fs"; import { spawn, spawnSync, execFileSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const cut = process.argv.indexOf("--"), quiet = Number(process.argv[2]), [cmd, ...args] = process.argv.slice(cut + 1);
if (cut < 0 || !(quiet > 0) || !cmd) { console.error("usage: node watchdog.mjs <seconds of silence> -- <command>"); process.exit(2); }

// how many seconds of processor time the command and everything it started have used: npm waits while its child computes
function cpuSeconds(pid) {
  try {
    if (process.platform === "win32") {
      const all = JSON.parse(execFileSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process | Select-Object ProcessId,ParentProcessId,@{n='cpu';e={($_.KernelModeTime+$_.UserModeTime)/1e7}} | ConvertTo-Json -Compress"], { encoding: "utf8", maxBuffer: 1 << 26 }));
      const sum = (id) => all.filter((p) => p.ParentProcessId === id).reduce((s, p) => s + sum(p.ProcessId), all.find((p) => p.ProcessId === id)?.cpu ?? 0);
      return sum(pid);
    }
    if (process.platform === "linux") return fs.readdirSync("/proc").filter((d) => /^\d+$/.test(d)).reduce((s, d) => {
      try { const f = fs.readFileSync($__bt/proc/$__{d}/stat$__bt, "utf8").split(") ").at(-1).split(" "); return Number(f[2]) === pid ? s + (Number(f[11]) + Number(f[12])) / 100 : s; } catch { return s; }   // f[2] is the group
    }, 0);
    return execFileSync("ps", ["-A", "-o", "pgid=,time="], { encoding: "utf8" }).trim().split("\n").map((l) => l.trim().split(/\s+/)).filter(([g]) => Number(g) === pid)
      .reduce((s, [, time]) => s + time.split(":").reduce((n, x) => n * 60 + Number(x), 0), 0);
  } catch { return NaN; }
}
// stop the whole family too
const stop = (pid) => (process.platform === "win32" ? spawnSync("taskkill", ["/PID", String(pid), "/T", "/F"]) : process.kill(-pid, "SIGKILL"));

const child = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"], detached: process.platform !== "win32" });
let lastSound = performance.now(), lastLine = "(nothing)", over = false;
for (const [from, to] of [[child.stdout, process.stdout], [child.stderr, process.stderr]]) from.on("data", (d) => {
  lastSound = performance.now(); to.write(d);
  lastLine = d.toString().trim().split("\n").at(-1) || lastLine;
});
child.on("error", (e) => { console.error($__btwatchdog: could not start $__{cmd}: $__{e.code}$__bt); process.exit(2); });
child.on("close", (code) => { over = true; process.exitCode ??= code ?? 1; });

while (!over) {
  await sleep(200);
  if (over || performance.now() - lastSound < quiet * 1000) continue;
  const c1 = cpuSeconds(child.pid), t1 = performance.now();
  await sleep(1500);
  const share = Math.round((100_000 * (cpuSeconds(child.pid) - c1)) / (performance.now() - t1));
  if (over || performance.now() - lastSound < quiet * 1000) continue;                 // it spoke while we were measuring
  const verdict = Number.isNaN(share) ? "could not measure" : share > 50 ? "COMPUTING: look for a loop whose end never comes" : "WAITING: look for a request, a lock or a timer without a limit";
  console.error($__btwatchdog: silent for $__{quiet} s, processor $__{share}% → $__{verdict}\n          last line: $__{lastLine}$__bt);
  process.exitCode = 124;
  stop(child.pid);
  break;
}
~~~

والأربعة اللي جرّبنا عليهم:

~~~js loop.js
console.log("step 1: read"); console.log("step 2: plan");
setTimeout(() => { for (let i = 0; i >= 0; i = (i + 1) % 10); }, 100);
~~~

~~~js wait.js
const net = require("node:net");
console.log("step 1: ask the server");
const s = net.createServer(() => {}).listen(0, () => fetch($__bthttp://127.0.0.1:$__{s.address().port}$__bt).then(() => console.log("answered")));
~~~

~~~js fine.js
console.log("done"); process.exitCode = 3;
~~~

~~~js parent.js
require("node:child_process").spawn(process.execPath, ["loop.js"], { stdio: "inherit" });   // like npm: it only waits for its child
~~~

## ليه كده

- **السكوت مش الوقت الكلي:** build بياخد ١٠ دقايق وهو بيطبع سليم. اللي بيقلق إنه يسكت.
- **وقت المعالج اتقاس مرتين:** الرقم اللي النظام بيدّيه هو مجموع من أول ما البرنامج اشتغل. فبناخد قراءتين بينهم ثانية ونص، والفرق هو شغله **دلوقتي**.
- **[[124]]** هو نفس الكود اللي أمر [[timeout]] في Linux بيرجّعه لما الوقت يخلص، فأي سكربت عارفه هيفهمه.
- **بنوقّف العيلة كلها:** [[npm test]] بيشغّل [[node]]، ولو وقّفت [[npm]] بس الباقي بيفضل شغّال. على ويندوز [[taskkill /T]]، وعلى Linux و Mac [[detached]] بتدّي العيلة رقم مجموعة، و [[kill(-pid)]] بالسالب بيوقّف المجموعة.
- **لو اتكلم واحنا بنقيس بنرجع في كلامنا:** السطر اللي فيه [[it spoke while we were measuring]].

## الغلطة اللي وقعنا فيها

أول نسخة كانت بتقيس **أول** عملية بس. جرّبناها على [[npm run job]] اللي جواه لفّة ملهاش آخر، وقالت:

~~~text
watchdog: silent for 3 s, processor 0% → WAITING: look for a request, a lock or a timer without a limit
~~~

حكم غلط وبثقة: [[npm]] فعلًا مستني، اللي بيلف هو ابنه. عشان كده [[parent.js]] بقى حالة من اللي بنجرّب عليهم، و [[cpuSeconds]] بتجمع وقت العيلة كلها.

## حدوده

- على ويندوز [[npm]] نفسه ملف [[npm.cmd]]، فالأداة بترد [[could not start npm: ENOENT]]. ادّيها الأمر اللي جواه: [[node …]].
- آخر سطر في [[cpuSeconds]] (أمر [[ps]]) معمول للـ Mac. جرّبناه في Linux واشتغل، ومتجرّبش على جهاز Mac.
- [[/proc]] بيعدّ الوقت بالـ tick، والكود مفترض ١٠٠ في الثانية. [[getconf CLK_TCK]] بتقولك رقم جهازك.` },
        { lvl: 'متوسط', t: R`[[growing.js]]: مين اللي بيكبر ومبينزلش؟`, what: R`سيرفر بيبطأ مع الأيام غالبًا فيه [[Map]] أو قايمة أو مستمعين محدش بيشيلهم. اعمل سجل تكتب فيه كل حاجة بتكبر عندك، وهو يبص عليهم كل دقيقة ويبلّغ عن اللي بيزيد كل مرة. من درس «بيبطأ كل ما يشتغل».`, done: R`من ٣ حاجات متسجّلين، اتمسك واحد بس: المستمعين اللي محدش بيشيلهم. والعربيات اللي بتطلع وتنزل، وآخر ١٠٠ بحث اللي ليها سقف، محدش زعق عليهم.`, sol: R`## شكله

~~~text bash demo
$ node server.js
GROWING: price listeners went 350 → 750 → 1050 → 1400 → 1800 → 2100 and never came down (about +350 each time)
after 8 minutes: {"open carts":20,"price listeners":2850,"recent searches":100}
$ FIX=1 node server.js
after 8 minutes: {"open carts":20,"price listeners":20,"recent searches":100}
~~~

[[2850]] مستمع والعربيات المفتوحة ٢٠. يعني كل سعر بيتغيّر بينده ٢٨٣٠ دالة لناس مشيت.

## الكود

~~~js growing.js
// const watch = growing(); watch.add("carts", () => carts.size); … watch.look() every minute: which of our numbers only goes up?
function growing({ keep = 6, print = console.log } = {}) {
  const things = new Map(), told = new Set();
  return {
    add(name, count) { if (things.has(name)) throw new Error($__bt"$__{name}" is already watched$__bt); things.set(name, { count, seen: [] }); },
    look() {
      for (const [name, t] of things) {
        t.seen = [...t.seen, t.count()].slice(-keep);
        const steps = t.seen.slice(1).map((n, i) => n - t.seen[i]);
        const up = t.seen.length === keep && steps.every((d) => d > 0);
        if (!up) { if (told.delete(name)) print($__btok again: $__{name} = $__{t.seen.at(-1)}$__bt); continue; }
        if (told.has(name)) continue;
        told.add(name);
        print($__btGROWING: $__{name} went $__{t.seen.join(" → ")} and never came down (about +$__{Math.round(steps.reduce((a, b) => a + b, 0) / steps.length)} each time)$__bt);
      }
    },
    table: () => Object.fromEntries([...things].map(([name, t]) => [name, t.seen.at(-1)])),
  };
}
module.exports = { growing };
~~~

~~~js server.js (سيرفر صغير، ٨ دقايق في لحظة)
const { EventEmitter } = require("node:events");
const { growing } = require("./growing.js");

const prices = new EventEmitter().setMaxListeners(0), carts = new Map(), recent = [];
const watch = growing();
watch.add("open carts", () => carts.size);
watch.add("price listeners", () => prices.listenerCount("price"));
watch.add("recent searches", () => recent.length);

function visit(id) {
  const cart = { id, total: 0 }, onPrice = (p) => { cart.total += p; };
  carts.set(id, cart); prices.on("price", onPrice);
  recent.push($__btsearch $__{id}$__bt); if (recent.length > 100) recent.shift();   // has a limit
  return () => { carts.delete(id); if (process.env.FIX) prices.off("price", onPrice); };
}
let id = 0;
for (let minute = 1; minute <= 8; minute++) {
  const leave = Array.from({ length: 300 + (minute % 3) * 50 }, () => visit(++id));
  leave.slice(20).forEach((f) => f());   // most of them leave in the same minute
  watch.look();
  leave.slice(0, 20).forEach((f) => f());
}
console.log("after 8 minutes:", JSON.stringify(watch.table()));
~~~

## ليه كده

- **«بيزيد كل مرة» مش «كبير»:** قايمة فيها ١٠ آلاف وثابتة سليمة، وقايمة فيها ٣٥٠ وبتزيد كل دقيقة هي المشكلة. عشان كده مفيش رقم «أقصى حد» تكتبه بإيدك.
- **٦ قراءات ورا بعض ([[keep]]):** أول دقيقتين أي سيرفر بيكبر فيهم، ده طبيعي.
- **بيبلّغ مرة واحدة، وبيقول [[ok again]] لما تنزل.** سطر كل دقيقة بيتحوّل لدوشة، والناس بتبطّل تقراه.
- **[[add]] بترفض الاسم المكرر:** غالبًا معناه إنك بتسجّل جوه دالة بتتنده كتير، ودي نفسها هتبقى الحاجة اللي بتكبر.

## التصليح

كل [[on]] ليها [[off]] بـ **نفس الدالة**. عشان كده [[onPrice]] ليها اسم. لو كتبت [[prices.on("price", (p) => …)]] من غير اسم، مش هتعرف تشيلها.

و [[setMaxListeners(0)]] اللي في أول [[server.js]] هي اللي خبّت المشكلة: Node من نفسه بيطبع [[MaxListenersExceededWarning]] بعد ١٠ مستمعين على نفس الحدث، وحد «سكّت التحذير» بدل ما يسأل ليه. لو شفتها في كود، دي أول حتة تدوّر فيها.

## في الحقيقة

في سيرفر شغّال: [[setInterval(watch.look, 60_000).unref()]]. و [[unref]] عشان العدّاد ده ميمنعش البرنامج إنه يقفل (زي درس «واقف من غير رسالة خطأ»).` },
        { lvl: 'كبير', t: R`[[gate.mjs]]: بوابة للتسريع، الناتج الأول وبعدين الوقت`, what: R`كل مرة حد يسرّع دالة، البوابة بتشغّل القديمة والجديدة على مدخلات محفوظة: لو حرف واحد اتغيّر، أو مدخل بقى أبطأ من المسموح، تقفل بـ [[exit 1]]. تتحط في CI. من درس «سرّع من غير ما تغيّر الناتج».`, done: R`نسخة أسرع ٤٠ مرة اترفضت عشان قلبت ترتيب صنفين، والنسخة المظبوطة عدّت، ونسخة ناتجها سليم وأبطأ اترفضت، وفولدر مدخلات ناقص اترفض الحكم عليه.`, ext: R`شغّلها في GitHub Actions على كل PR بيلمس الملف ده. وزوّد خانة لأعلى استهلاك ذاكرة. وللـ portfolio: اكتب في الـ README قصة «أسرع ٤٠ مرة وغلط»، وحط الجدولين.`, sol: R`## شكله

~~~text bash demo
$ node make.mjs
$ node gate.mjs --save
saved 4 fingerprints of top-old.mjs
┌─────────┬──────────────────┬────────┬────────┬───────┬─────────────┐
│ (index) │ input            │ old ms │ new ms │ ratio │ output      │
├─────────┼──────────────────┼────────┼────────┼───────┼─────────────┤
│ 0       │ '1-empty.json'   │ 0      │ 0      │ 1.36  │ 'same'      │
│ 1       │ '2-small.json'   │ 0      │ 0      │ 0.66  │ 'same'      │
│ 2       │ '3-numbers.json' │ 0      │ 0      │ 0.67  │ 'DIFFERENT' │
│ 3       │ '4-big.json'     │ 383.6  │ 9.7    │ 0.03  │ 'same'      │
└─────────┴──────────────────┴────────┴────────┴───────┴─────────────┘
✗ 3-numbers.json: DIFFERENT output
    old: …"\":19},{\"name\":\"25\",\"qty\":17},{\"name\":\"12"
    new: …"\":19},{\"name\":\"12\",\"qty\":17},{\"name\":\"25"
exit 1
$ sed -i 's/top-new.mjs/top-new2.mjs/' gate.json
$ node gate.mjs
┌─────────┬──────────────────┬────────┬────────┬───────┬────────┐
│ (index) │ input            │ old ms │ new ms │ ratio │ output │
├─────────┼──────────────────┼────────┼────────┼───────┼────────┤
│ 0       │ '1-empty.json'   │ 0      │ 0      │ 1.61  │ 'same' │
│ 1       │ '2-small.json'   │ 0      │ 0      │ 0.84  │ 'same' │
│ 2       │ '3-numbers.json' │ 0.1    │ 0      │ 0.53  │ 'same' │
│ 3       │ '4-big.json'     │ 370.6  │ 8.7    │ 0.02  │ 'same' │
└─────────┴──────────────────┴────────┴────────┴───────┴────────┘
✓ same output, and nothing got slower than allowed
$ sed -i 's/top-new2.mjs/top-slow.mjs/' gate.json
$ node gate.mjs
┌─────────┬──────────────────┬────────┬────────┬───────┬────────┐
│ (index) │ input            │ old ms │ new ms │ ratio │ output │
├─────────┼──────────────────┼────────┼────────┼───────┼────────┤
│ 0       │ '1-empty.json'   │ 0      │ 0      │ 2.14  │ 'same' │
│ 1       │ '2-small.json'   │ 0      │ 0      │ 1.82  │ 'same' │
│ 2       │ '3-numbers.json' │ 0      │ 0      │ 2.01  │ 'same' │
│ 3       │ '4-big.json'     │ 339.8  │ 480.1  │ 1.41  │ 'same' │
└─────────┴──────────────────┴────────┴────────┴───────┴────────┘
✗ 4-big.json: SLOWER, 340 → 480 ms (allowed ×1.2)
exit 1
$ rm inputs/4-big.json && node gate.mjs
CANNOT JUDGE: 3 inputs in inputs/, expected at least 4
exit 2
~~~

## النسخة اللي كانت هتعدّي

[[top-new.mjs]] أسرع حوالي ٤٠ مرة على المدخل الكبير، وناتجها **صح عليه**. وقعت بس على [[3-numbers]]، مدخل صغير فيه أصناف أسماؤها أرقام ([["12"]] و [["25"]]):

- الاتنين اتباع منهم ١٧. القاعدة بتقول المتساويين بترتيب ظهورهم، و [[25]] ظهر الأول.
- الـ object في JavaScript بيقدّم المفاتيح اللي شكلها رقم صحيح ويرتّبها من الصغير للكبير، مهما كان ترتيب إضافتها. فـ [[12]] سبق.
- [[Map]] مبتعملش كده: بتحتفظ بترتيب الإضافة لأي مفتاح. وده كل الفرق بين [[top-new]] و [[top-new2]].

لو كنت جرّبت بأسماء زي «item 5» بس، عمرك ما كنت هتشوفها. **قيمة البوابة في المدخلات الغريبة، مش في الكبيرة.**

## الملفات

~~~text
gate.mjs       البوابة
gate.json      مين القديم ومين الجديد، والحدود
prints.json    بصمات القديم (بيتعمل بـ --save)
inputs/        المدخلات المحفوظة (بيعملها make.mjs مرة واحدة)
top-old.mjs    الكود الشغّال، و top-new.mjs وإخواته المرشحين
~~~

~~~js gate.mjs
// node gate.mjs [--save]: the same job over the saved inputs, old code against new code: output identical first, then speed
import fs from "node:fs"; import path from "node:path"; import { createHash } from "node:crypto"; import { pathToFileURL } from "node:url";
const cfg = JSON.parse(fs.readFileSync("gate.json", "utf8")), save = process.argv.includes("--save");
const load = async (f) => (await import(pathToFileURL(path.resolve(f)))).default;
const [oldJob, newJob] = [await load(cfg.old), await load(cfg.new)];
const hash = (v) => createHash("sha256").update(typeof v === "string" ? v : JSON.stringify(v)).digest("hex").slice(0, 12);
const median = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
const once = (job, input) => { const t = performance.now(); const out = job(input); return [performance.now() - t, out]; };

const files = fs.readdirSync(cfg.inputs).filter((f) => f.endsWith(".json")).sort();
if (files.length < cfg.minInputs) { console.error($__btCANNOT JUDGE: $__{files.length} inputs in $__{cfg.inputs}/, expected at least $__{cfg.minInputs}$__bt); process.exit(2); }

const printsFile = "prints.json", prints = fs.existsSync(printsFile) ? JSON.parse(fs.readFileSync(printsFile, "utf8")) : {};
const problems = [], rows = [];
for (const f of files) {
  const raw = fs.readFileSync(path.join(cfg.inputs, f), "utf8"), input = () => JSON.parse(raw);   // a fresh copy each time: a job may change its input
  const [, first] = once(oldJob, input()), [, again] = once(oldJob, input()), [, fresh] = once(newJob, input());
  if (hash(first) !== hash(again)) { console.error($__btCANNOT JUDGE: $__{cfg.old} gives two outputs for $__{f}; fix the clock or the random numbers first$__bt); process.exit(2); }
  if (save) prints[f] = hash(first);
  else if (!prints[f]) problems.push($__bt$__{f}: no saved fingerprint, run with --save on code you trust$__bt);
  else if (prints[f] !== hash(first)) problems.push($__bt$__{f}: the old code itself no longer gives the saved output$__bt);
  const same = hash(first) === hash(fresh);
  if (!same) problems.push($__bt$__{f}: DIFFERENT output\n    old: $__{around(first, fresh)}\n    new: $__{around(fresh, first)}$__bt);
  const times = { old: [], new: [] };
  for (let i = 0; i < cfg.runs; i++) for (const [k, job] of i % 2 ? [["new", newJob], ["old", oldJob]] : [["old", oldJob], ["new", newJob]]) times[k].push(once(job, input())[0]);
  const o = median(times.old), n = median(times.new);
  rows.push({ input: f, "old ms": +o.toFixed(1), "new ms": +n.toFixed(1), ratio: +(n / o).toFixed(2), output: same ? "same" : "DIFFERENT" });
  if (o >= cfg.ignoreUnderMs && n / o > cfg.maxRatio) problems.push($__bt$__{f}: SLOWER, $__{o.toFixed(0)} → $__{n.toFixed(0)} ms (allowed ×$__{cfg.maxRatio})$__bt);
}
function around(a, b) {
  const [x, y] = [a, b].map((v) => (typeof v === "string" ? v : JSON.stringify(v)));
  let i = 0; while (i < x.length && x[i] === y[i]) i++;
  return $__bt…$__{JSON.stringify(x.slice(Math.max(0, i - 15), i + 25))}$__bt;
}
if (save) { fs.writeFileSync(printsFile, JSON.stringify(prints, null, 1) + "\n"); console.log($__btsaved $__{files.length} fingerprints of $__{cfg.old}$__bt); }
console.table(rows);
for (const p of problems) console.error($__bt✗ $__{p}$__bt);
if (!problems.length) console.log("✓ same output, and nothing got slower than allowed");
process.exitCode = problems.length ? 1 : 0;
~~~

~~~json gate.json
{ "old": "top-old.mjs", "new": "top-new.mjs", "inputs": "inputs", "minInputs": 4, "runs": 7, "maxRatio": 1.2, "ignoreUnderMs": 5 }
~~~

- [[minInputs]]: أقل عدد مدخلات. فولدر فاضي كان هيطلّع ✓ على ولا حاجة (درس «٠ نتيجة مش دليل» في تاب quality).
- [[maxRatio]]: الجديد مسموحله يبقى أبطأ لحد ٢٠٪، عشان زحمة الجهاز.
- [[ignoreUnderMs]]: المدخلات الصغيرة بتخلص في أقل من ملّي، ونسبتها كلام فاضي ([[1.61]] على [[0]] ملّي في التشغيلة السليمة). بنقارن ناتجها ومبنحكمش على وقتها.

~~~js top-old.mjs
// the ten most sold items: { name, qty }, biggest first, equal quantities in the order they first appeared
export default function top(orders) {
  const all = [];
  for (const o of orders) for (const line of o.lines) {
    const seen = all.find((x) => x.name === line.name);
    if (seen) seen.qty += line.qty; else all.push({ name: line.name, qty: line.qty });
  }
  return all.sort((a, b) => b.qty - a.qty).slice(0, 10);
}
~~~

~~~js top-new.mjs (أسرع وغلط)
export default function top(orders) {
  const all = {};
  for (const o of orders) for (const line of o.lines) all[line.name] = (all[line.name] ?? 0) + line.qty;
  return Object.entries(all).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 10);
}
~~~

~~~js top-new2.mjs (أسرع وصح)
export default function top(orders) {
  const all = new Map();
  for (const o of orders) for (const line of o.lines) all.set(line.name, (all.get(line.name) ?? 0) + line.qty);
  return [...all].map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 10);
}
~~~

~~~js top-slow.mjs (صح وأبطأ)
import old from "./top-old.mjs";
export default (orders) => { old(orders.slice(0, orders.length / 2)); return old(orders); };   // someone left a trial call behind
~~~

~~~js make.mjs (بيعمل المدخلات مرة واحدة)
// builds the inputs once, from a fixed seed; then the files are committed and never rebuilt by the gate
import fs from "node:fs";
let s = 7; const rnd = (n) => { s = (s * 48271) % 2147483647; return s % n; };
const orders = (n, names) => Array.from({ length: n }, () => ({ lines: Array.from({ length: 1 + rnd(4) }, () => ({ name: names(rnd), qty: 1 + rnd(5) })) }));
fs.mkdirSync("inputs", { recursive: true });
const put = (f, v) => fs.writeFileSync($__btinputs/$__{f}.json$__bt, JSON.stringify(v));
put("1-empty", []);
put("2-small", orders(20, (r) => $__btitem $__{r(8)}$__bt));
put("3-numbers", orders(40, (r) => String(10 + r(30))));          // items named by a number: "24", "12"
put("4-big", orders(20_000, (r) => $__btitem $__{r(6000)}$__bt));
~~~

## ترتيب البناء

1. المدخلات الأول، وفيها الغريب: الفاضي، والمتساويين، والأسماء اللي شكلها أرقام. اعملها مرة واعملها commit.
2. البصمة، والقديم قدام نفسه مرتين. لو اختلف قف.
3. الجديد قدام القديم، واطبع **فين** الفرق مش «فيه فرق». دالة [[around]] بتطبع ٤٠ حرف حوالين أول اختلاف.
4. الوقت في الآخر: ٧ مرات لكل واحد، بالتبادل، والرقم اللي في النص.
5. [[prints.json]]: بصمات القديم محفوظة. لو حد عدّل القديم نفسه «عشان يعدّي»، بصمته مش هتطابق.

## غلطات شائعة

- **تمرّر نفس المدخل للاتنين:** لو القديم بيرتّب القايمة وهي في مكانها، الجديد هياخدها مترتّبة جاهزة. عشان كده [[input()]] بتعمل نسخة جديدة كل مرة، وده برّه الوقت المقيوس.
- **تحكم على الوقت لو الناتج غلط:** الجدول بيعرضه، بس القرار بيبدأ بالناتج.
- **[[--save]] على كود لسه مش واثق فيه:** البصمة بتثبت إنه **متغيّرش**، مش إنه صح.` },
        { lvl: 'فكرة', t: R`[[growth.mjs]]: هيعمل إيه لما الداتا تكبر ١٠ مرات؟`, what: R`أداة بتشغّل دالتك على أحجام كل واحد ضعف اللي قبله، وتحسب الوقت بيكبر بأنهي شكل، وتتوقّع وقت حجم أكبر ١٠ مرات قبل ما يحصل عندك. ده تصميم واحد، وفيه غيره.`, done: R`[[indexOf]] جوه لفّة طلعت [[n^2]]، و [[Set]] طلعت أهدى بكتير، والأحجام الصغيرة الأداة رفضت تحكم عليها. وقارنت التوقّع بتشغيلة حقيقية.`, ext: R`اعرض النقط كرسمة في صفحة HTML والمحورين لوغاريتم، وهتشوف الخط المستقيم بعينك. أو شغّلها على استعلام SQL بجداول أحجامها مختلفة، مرة بفهرس ومرة من غيره.`, sol: R`## شكله

~~~text bash demo
$ node growth.mjs pairs.mjs
    2000      32.62 ms 
    4000     188.91 ms ×5.8
    8000    1080.29 ms ×5.7
   16000    1975.40 ms ×1.8
grows like n^2.03; at 160,000 expect about 210.5 s
$ node growth.mjs set.mjs
   50000       4.59 ms 
  100000      13.31 ms ×2.9
  200000      38.18 ms ×2.9
  400000     128.78 ms ×3.4
grows like n^1.60; at 4,000,000 expect about 5.1 s
$ node growth.mjs tiny.mjs
     100       0.11 ms 
     200       0.35 ms ×3.2
     400       1.72 ms ×4.9
     800      10.99 ms ×6.4
CANNOT JUDGE: fewer than 3 sizes took a full millisecond; use bigger sizes
exit 2
~~~

## اقرا الأرقام

- [[×2]] مع كل ضعف: الوقت ماشي مع الحجم ([[n^1]]). ضعف الداتا، ضعف الوقت.
- [[×4]]: [[n^2]]. عشر أضعاف الداتا = **مية** ضعف الوقت.
- الرقم اللي في الآخر هو ميل الخط بعد ما ناخد اللوغاريتم للحجم وللوقت، وده بيستخدم كل النقط بدل نقطتين.

## الكود

~~~js growth.mjs
// node growth.mjs <file.mjs>: how does the time grow when the input doubles? the file exports { make(n), work(input), sizes }
import path from "node:path"; import { pathToFileURL } from "node:url";
const { make, work, sizes } = await import(pathToFileURL(path.resolve(process.argv[2])));
const best = (n) => {                                                   // the fastest of several runs: noise only ever adds time
  const input = make(n); let b = Infinity;
  for (let i = 0; i < 7; i++) { const t = performance.now(); work(input); b = Math.min(b, performance.now() - t); }
  return b;
};
best(sizes[0]);                                                         // warm up
const pts = sizes.map((n) => [n, best(n)]);
for (const [i, [n, t]] of pts.entries()) console.log(String(n).padStart(8), t.toFixed(2).padStart(10), "ms", i ? $__bt×$__{(t / pts[i - 1][1]).toFixed(1)}$__bt : "");
const use = pts.filter(([, t]) => t >= 1);
if (use.length < 3) { console.log("CANNOT JUDGE: fewer than 3 sizes took a full millisecond; use bigger sizes"); process.exit(2); }
// slope of the line through (log n, log t): 1 → doubling doubles the time, 2 → doubling makes it four times
const xs = use.map(([n]) => Math.log(n)), ys = use.map(([, t]) => Math.log(t)), avg = (a) => a.reduce((p, c) => p + c, 0) / a.length, [mx, my] = [avg(xs), avg(ys)];
const k = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0);
const [n1, t1] = pts.at(-1);
console.log($__btgrows like n^$__{k.toFixed(2)}; at $__{(n1 * 10).toLocaleString("en")} expect about $__{((t1 * 10 ** k) / 1000).toFixed(1)} s$__bt);
~~~

~~~js pairs.mjs (كام إيميل مكرر؟ بالبطيء)
export const sizes = [2000, 4000, 8000, 16000];
export const make = (n) => Array.from({ length: n }, (_, i) => $__btuser$__{i}@example.com$__bt);
export const work = (list) => list.filter((m, i) => list.indexOf(m) !== i).length;
~~~

~~~js set.mjs (نفس السؤال بـ Set)
export const sizes = [50_000, 100_000, 200_000, 400_000];
export { make } from "./pairs.mjs";
export const work = (list) => { const seen = new Set(); let again = 0; for (const m of list) seen.has(m) ? again++ : seen.add(m); return again; };
~~~

~~~js tiny.mjs (نفس البطيء بأحجام صغيرة)
export const sizes = [100, 200, 400, 800];
export { make, work } from "./pairs.mjs";
~~~

## التوقّع طلع صح؟

متصدّقش الأداة قبل ما تختبرها. تشغيلة واحدة حقيقية بالحجم اللي اتوقّعته:

~~~js check.mjs
// node check.mjs <file.mjs> <n>: one real run, to see whether the estimate was right
import path from "node:path"; import { pathToFileURL } from "node:url";
const { make, work } = await import(pathToFileURL(path.resolve(process.argv[2])));
const input = make(Number(process.argv[3])), t = performance.now();
work(input);
console.log(((performance.now() - t) / 1000).toFixed(1), "s");
~~~

~~~text bash demo
$ node check.mjs pairs.mjs 160000
186.4 s
$ node check.mjs set.mjs 4000000
2.5 s
~~~

البطيء: اتوقّعت ٢١٠ ثانية وطلع ١٨٦. والـ [[Set]]: اتوقّعت ٥ وطلع ٢٫٥. يعني التوقّع بيقولك «ثواني ولا دقايق»، مش الرقم بالثانية. وده كفاية تاخد بيه قرار: ٣ دقايق على ١٦٠ ألف إيميل مش هينفع.

## غلطة شائعة

تحكم من سطرين. في أول تشغيلة البطيء عمل [[×5.8]] وبعدها [[×5.7]] وبعدها [[×1.8]]، ومفيش واحد فيهم ٤. النسبة الواحدة بتتهز مع زحمة الجهاز، والميل على كل النقط طلع [[2.03]]. خد ٤ أحجام على الأقل.

## ليه كده

- **أسرع تشغيلة من ٧، مش الوسط:** هنا عايزين شكل الكود، والزحمة عمرها ما بتسرّع، بتبطّأ بس.
- **أقل من ملّي = مبيتحسبش:** القياس نفسه وتسخين الكود بياكلوا الرقم. [[tiny]] شكلها [[×6.4]] وده مش حقيقي.
- **الـ [[Set]] مطلعتش ١ بالظبط:** على الورق هي [[n^1]]، وعندنا بين 1.4 و 1.7 في كذا تشغيلة. أقرب تفسير إن الجدول كبر عن الذاكرة السريعة جوه المعالج، وده تخمين مقسناهوش. الورقة بتعدّ الخطوات، والأداة بتقيس جهازك.` },
      ],
      items: [
        {
          cmd: "سرّع من غير ما تغيّر الناتج",
          title: R`من ٧ ثواني لـ ٥٠ مللي، وبصمة تثبت إن ولا حرف اتغيّر`,
          pre: [{ to: "diag/node --cpu-prof", why: R`المثال بيشغّل البروفايلر ويقرا ملفه` }, "sweng/refactor بأمان", { to: "quality/ميزانية الزمن", why: R`المتوسط والأسوأ، وإمتى مش محتاج تسرّع أصلًا` }],
          learn: R`تسرّع كود بأربع خطوات: قيس كل المدخلات، واعرف الوقت راح فين، وغيّر حاجة واحدة، وقارن بصمة الناتج قبل وبعد. وتعرف تقف إمتى.`,
          out: R`بناء صفحات ٦ متاجر نزل من ٧٦١٩ لـ ٤٩٫٩ مللي بنفس الناتج بالحرف. ونسخة تانية بنفس السرعة كانت **غلط**، والبصمة مسكتها، ومكانتش هتبان لو قارنّا متجر واحد.`,
          desc: R`سكربت بيبني صفحة لكل متجر بياخد ٧ ثواني. الإغراء إنك تفتح الكود، وتلاقي حاجة «شكلها بطيء»، وتغيّرها. ساعتها فيه احتمالين، ومفيش واحد فيهم هيقولك إنه حصل: إنك سرّعت حتة بتاخد ١٪ من الوقت، أو إنك سرّعت الكل **وغيّرت الناتج**.

كود سريع بيطلّع حاجة غلط مش أسرع، ده كود تاني.`,
          example: R`node build.js
node build.js --hash > before.txt
node --cpu-prof --cpu-prof-dir=prof build.js
node top.js prof/*.cpuprofile
RENDER=./render4.js node build.js --hash > after.txt
diff before.txt after.txt && echo "same output"`,
          try: R`أبطأ سكربت عندك في المشروع: قبل ما تفتح كوده، شغّله وخد بصمة الناتج ([[sha1sum]] على الملفات)، وقيسه على **كل** المدخلات. اكتب توقعك للسطر البطيء، وبعدين شغّل البروفايلر. طلع هو؟`,
          deep: {
            why: R`التخمين في الأداء بيغلط أكتر ما بيصيب، حتى مع الخبرة: العين بتشوف الكود المعقّد، والوقت بيروح في سطر بسيط بيتنفّذ ٩ آلاف مرة.`,
            how: R`البروفايلر (sampling profiler) بيوقف البرنامج كل حوالي مللي ثانية ويسأل: انت في أنهي دالة دلوقتي؟ بعد آلاف المرات، الدالة اللي طلعت كتير هي اللي بتاكل الوقت. ولكل دالة رقمين:

- **own:** الوقت جوه سطور الدالة نفسها.
- **total:** هي وكل اللي بتنده عليه.

[[own]] عالي = السطور دي هي الشغل. [[total]] عالي و [[own]] قليل = المشكلة في حاجة بتندهها.

والبصمة (hash) رقم قصير بيتحسب من النص كله. حرف واحد يتغيّر، الرقم كله يتغيّر. فمقارنة ٦ سطور = مقارنة كل الصفحات.`,
            when: R`لما فيه شكوى حقيقية أو رقم فوق الميزانية. ولو الدالة بتاخد ٢ مللي من صفحة بتفتح في ٣ ثواني، سيبها في حالها.`,
            mistakes: R`تقيس على ملف واحد صغير. تقيس بطريق غير اللي البرنامج ماشي فيه. تغيّر ٣ حاجات مع بعض ومتعرفش مين نفع. تقارن الناتج بعينك. تاخد البصمة **بعد** أول تعديل. تصدّق رقم من تشغيلة واحدة. وتوزّع على threads قبل ما تشيل الشغل اللي ملوش لازمة.`
          },
          teach: R`## المعمل

ستة متاجر، أصغرهم ٤٠ منتج وأكبرهم ٩٠٠٠. كل كارت فيه «منتجات شبهه»: أكتر ٣ مبيعًا من نفس القسم.

~~~js make.js
// builds the lab's data: 6 shops, always the same numbers
const fs = require("node:fs");
let a = 11;
const rnd = (n) => { a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff; return a % n; };

fs.mkdirSync("shops", { recursive: true });
fs.writeFileSync("card.html", '<article><h2>{{name}}</h2><p>{{category}} | {{price}} EGP</p><small>{{related}}</small></article>\n');
for (const [shop, count] of [["corner", 40], ["bakery", 60], ["flowers", 90], ["toys", 300], ["books", 700], ["parts", 9000]]) {
  const categories = Array.from({ length: Math.ceil(count / 60) }, (_, id) => ({ id, name: $__btcat $__{id}$__bt }));
  const products = Array.from({ length: count }, (_, id) => ({ id, name: $__bt$__{shop} $__{id}$__bt, price: 10 + rnd(500), sold: rnd(50), category: rnd(categories.length), hidden: rnd(10) < 4 }));
  fs.writeFileSync($__btshops/$__{shop}.json$__bt, JSON.stringify({ categories, products }));
}
~~~

~~~js render.js (القديم)
const fs = require("node:fs");

function render(shop) {
  let html = "";
  for (const p of shop.products) {
    const template = fs.readFileSync("card.html", "utf8");
    const related = shop.products
      .filter((o) => o.category === p.category && o.id !== p.id)
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 3);
    const category = shop.categories.find((c) => c.id === p.category);
    if (p.hidden) continue;
    html += template
      .replace("{{name}}", p.name)
      .replace("{{category}}", category.name)
      .replace("{{price}}", p.price)
      .replace("{{related}}", related.map((r) => r.name).join(", "));
  }
  return html;
}
module.exports = { render };
~~~

والبرنامج اللي بيشغّله، وفيه القياس والبصمة:

~~~js build.js
// node build.js: one page per shop. The same loop prints the time and the fingerprint of each page.
const fs = require("node:fs");
const crypto = require("node:crypto");
const { render } = require(process.env.RENDER ?? "./render.js");

const rows = [];
for (const file of fs.readdirSync("shops")) {
  const shop = JSON.parse(fs.readFileSync($__btshops/$__{file}$__bt, "utf8"));
  const start = performance.now();
  const html = render(shop);
  const ms = performance.now() - start;
  rows.push({ file, ms, hash: crypto.createHash("sha1").update(html).digest("hex").slice(0, 12) });
}
const total = rows.reduce((s, r) => s + r.ms, 0);
if (process.argv.includes("--hash")) for (const r of rows) console.log(r.hash, r.file);
else {
  for (const r of rows.toSorted((a, b) => b.ms - a.ms)) console.log($__bt$__{r.ms.toFixed(1).padStart(8)} ms $__{String(Math.round((100 * r.ms) / total)).padStart(3)}%  $__{r.file}$__bt);
  console.log($__bt$__{total.toFixed(1).padStart(8)} ms total$__bt);
}
~~~

- [[process.env.RENDER ?? "./render.js"]]: عشان نجرّب نسخة تانية من غير ما نلمس القديمة.
- القياس حوالين [[render]] **جوه البرنامج نفسه**. لو كتبنا سكربت قياس لوحده، ممكن يفتح الملف بطريقة تانية ويقيس حاجة المستخدم مش بيشغّلها أصلًا.

---

## ١. قيس الكل ورتّب

~~~text node build.js
  6719.4 ms  88%  parts.json
   609.6 ms   8%  books.json
   135.5 ms   2%  toys.json
    62.5 ms   1%  bakery.json
    62.1 ms   1%  flowers.json
    30.2 ms   0%  corner.json
  7619.3 ms total
~~~

متجر واحد ٨٨٪ من الوقت. لو كنا جرّبنا على [[corner]] (٣٠ مللي) كنا هنقول «سريع».

وبص على النسبة بين الحجمين: [[parts]] أكبر من [[books]] بـ ١٣ مرة في عدد المنتجات، ووقته أكتر بـ ١١ مرة. فاكرها، هنرجعلها.

## ٢. البصمة قبل أي حاجة

~~~text node build.js --hash > before.txt
342e54708f68 bakery.json
e0ada6d4c6b6 books.json
a700c14eba1a corner.json
03d9f2b5fcfa flowers.json
138ff49af9f5 parts.json
fe223a53b30f toys.json
~~~

ده التعريف بتاعنا لـ «نفس الناتج». لازم يتاخد من الكود **القديم**، قبل أول تعديل.

## ٣. الوقت راح فين؟

~~~js top.js
// node top.js <file.cpuprofile>: where the time went, own (inside the function itself) and total (with what it calls)
const fs = require("node:fs");
const { nodes, samples, timeDeltas } = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));

const byId = new Map(nodes.map((n) => [n.id, n]));
const own = new Map(nodes.map((n) => [n.id, 0]));
samples.forEach((id, i) => own.set(id, own.get(id) + timeDeltas[i] / 1000));

const name = (n) => $__bt$__{n.callFrame.functionName || "(anonymous)"} $__{n.callFrame.url.split("/").pop()}:$__{n.callFrame.lineNumber + 1}$__bt;
const totals = new Map();
(function walk(id, above) {
  const node = byId.get(id), key = name(node);
  let sum = own.get(id);
  for (const child of node.children ?? []) sum += walk(child, new Set([...above, key]));
  const t = totals.get(key) ?? { own: 0, total: 0 };
  t.own += own.get(id);
  if (!above.has(key)) t.total += sum;   // a function that calls itself is counted once
  totals.set(key, t);
  return sum;
})(nodes[0].id, new Set());

console.log("  own ms  total ms");
for (const [key, t] of [...totals].sort((a, b) => b[1].own - a[1].own).slice(0, 8)) {
  console.log(t.own.toFixed(0).padStart(8), t.total.toFixed(0).padStart(9), "", key);
}
~~~

ملف الـ [[cpuprofile]] فيه شجرة نداءات ([[nodes]]) وقايمة عيّنات ([[samples]]) وكل عيّنة وقتها. [[walk]] بتمشي في الشجرة وتجمع.

~~~text node top.js prof/*.cpuprofile
  own ms  total ms
   14083     14083  readFileUtf8 :0
    2360     17638  render render.js:3
     742       742  (anonymous) render.js:8
     128     14465  readFileSync node:fs:473
     107       127  wrappedFn errors:538
      83        83  (anonymous) render.js:9
      80        80  isInt32 validators:47
      62     17758  (anonymous) build.js:1
~~~

كنت هتراهن على مين؟ على الـ [[filter]] والـ [[sort]] جوه اللفّة غالبًا. الأول هو [[readFileUtf8]]: **قراية [[card.html]] من الديسك، نفس الملف، مع كل منتج**. ١٠ آلاف مرة.

الأرقام هنا أكبر من القياس (١٧ ثانية بدل ٧): البروفايلر نفسه بيبطّأ، وقراية الملفات أكتر حاجة بتتأثر. فخد منه **الترتيب**، والأرقام خدها من [[build.js]].

---

## ٤. تعديل واحد، وقيس

التعديل الأول: اقرا القالب مرة واحدة برّه اللفّة. ومعاه [[if (p.hidden) continue]] اتنقل لأول اللفّة: كنا بنحسب «منتجات شبهه» لمنتج مخفي، ونرميه. **الشرط الأرخص الأول.**

~~~js render2.js
const fs = require("node:fs");

function render(shop) {
  const template = fs.readFileSync("card.html", "utf8");
  let html = "";
  for (const p of shop.products) {
    if (p.hidden) continue;
    const related = shop.products
      .filter((o) => o.category === p.category && o.id !== p.id)
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 3);
    const category = shop.categories.find((c) => c.id === p.category);
    html += template
      .replace("{{name}}", p.name)
      .replace("{{category}}", category.name)
      .replace("{{price}}", p.price)
      .replace("{{related}}", related.map((r) => r.name).join(", "));
  }
  return html;
}
module.exports = { render };
~~~

كل تعديل بعده نفس السطرين: القياس، وبعده مقارنة البصمة ([[same output]] بيطبعها الأمر التاني لو مفيش فرق):

~~~bash
RENDER=./render2.js node build.js
RENDER=./render2.js node build.js --hash > after.txt; diff before.txt after.txt && echo "same output"
~~~

~~~text الناتج
  1741.7 ms  96%  parts.json
    48.6 ms   3%  books.json
    21.8 ms   1%  toys.json
     4.1 ms   0%  bakery.json
     0.7 ms   0%  flowers.json
     0.3 ms   0%  corner.json
  1817.3 ms total
same output
~~~

من ٧٫٦ ثانية لـ ١٫٨. وبص على النسبة تاني: [[parts]] دلوقتي أبطأ من [[books]] بـ **٣٦ مرة**، وهو أكبر بـ ١٣ بس. الوقت بيزيد أسرع من الداتا، ودي علامة لفّة جوه لفّة: كل منتج بيلف على كل المنتجات.

التعديل التاني: رتّب وقسّم مرة واحدة برّه.

~~~js render3.js (الجزء اللي اتغيّر)
const names = new Map(shop.categories.map((c) => [c.id, c.name]));
const best = Map.groupBy(shop.products.toSorted((a, b) => b.sold - a.sold), (p) => p.category);
// inside the loop
const related = best.get(p.category).slice(0, 3).filter((o) => o.id !== p.id);
~~~

[[Map.groupBy]] بتعمل قاموس: كل قسم وقايمة منتجاته، وهم مترتبين أصلًا.

~~~text RENDER=./render3.js node build.js
    36.3 ms  74%  parts.json
    11.6 ms  24%  books.json
     0.5 ms   1%  bakery.json
     0.4 ms   1%  toys.json
     0.2 ms   0%  flowers.json
     0.1 ms   0%  corner.json
    49.2 ms total
~~~

٤٩ مللي! خلصنا؟

~~~text diff before.txt after.txt
1,3c1,3
< 342e54708f68 bakery.json
< e0ada6d4c6b6 books.json
< a700c14eba1a corner.json
---
> d7078eb095b5 bakery.json
> 62887978028a books.json
> a2777614dc8d corner.json
5,6c5,6
< 138ff49af9f5 parts.json
< fe223a53b30f toys.json
---
> 640128fbeae9 parts.json
> 4df169e04863 toys.json
~~~

خمسة من ستة اتغيّروا. الغلطة: خدنا أول ٣ **وبعدين** شلنا المنتج نفسه. فالمنتجات الأكتر مبيعًا بقى جنبها اتنين بدل تلاتة. الصفحة شكلها تمام، ومحدش هيلاحظ غير بالصدفة.

وبص على اللي ناقص من الـ diff: **[[flowers.json]] بصمته زي ما هي**. لو قارنّا متجر واحد وطلع هو، كنا هننشر.

~~~diff
-    const related = best.get(p.category).slice(0, 3).filter((o) => o.id !== p.id);
+    const related = best.get(p.category).slice(0, 4).filter((o) => o.id !== p.id).slice(0, 3);
~~~

بناخد ٤، ونشيل المنتج نفسه لو كان فيهم، وبعدين أول ٣. الملف كامل:

~~~js render4.js
const fs = require("node:fs");

function render(shop) {
  const template = fs.readFileSync("card.html", "utf8");
  const names = new Map(shop.categories.map((c) => [c.id, c.name]));
  const best = Map.groupBy(shop.products.toSorted((a, b) => b.sold - a.sold), (p) => p.category);
  let html = "";
  for (const p of shop.products) {
    if (p.hidden) continue;
    const related = best.get(p.category).slice(0, 4).filter((o) => o.id !== p.id).slice(0, 3);
    html += template
      .replace("{{name}}", p.name)
      .replace("{{category}}", names.get(p.category))
      .replace("{{price}}", p.price)
      .replace("{{related}}", related.map((r) => r.name).join(", "));
  }
  return html;
}
module.exports = { render };
~~~

~~~text render4.js: القياس، وبعده مقارنة البصمة
    43.9 ms  88%  parts.json
     4.9 ms  10%  books.json
     0.5 ms   1%  bakery.json
     0.3 ms   1%  toys.json
     0.1 ms   0%  flowers.json
     0.1 ms   0%  corner.json
    49.9 ms total
same output
~~~

| النسخة | الوقت | الناتج |
|---|---|---|
| [[render.js]] | 7619 ms | الأصل |
| [[render2.js]] قالب مرة واحدة والمخفي الأول | 1817 ms | نفسه |
| [[render3.js]] ترتيب مرة واحدة | 49 ms | **غلط** |
| [[render4.js]] | 50 ms | نفسه |

---

## ٥. اقف

٥٠ مللي في برنامج بيقوم في ٣٠ أصلًا. أي تسريع بعد كده محدش هيحس بيه، وهيصعّب الكود. التمرين الأول بيوريك ده بالأرقام.

## ميرجعش تاني

- [[before.txt]] بيدخل الـ repo، واختبار بيقارنه. لو حد غيّر شكل الكارت **بالقصد**، بيحدّث الملف في نفس الـ commit، والمراجع بيشوفه.
- شرط في الـ CI: أكبر متجر تحت ٥٠٠ مللي. رقم واسع عشان ميقعش من جهاز مزحوم، ويقع لو اللفّة رجعت.`,
          lines: [
            R`قيس كل المتاجر من جوه البرنامج نفسه، مترتبين من الأبطأ.`,
            R`بصمة ناتج الكود القديم في ملف. قبل أول تعديل.`,
            R`شغّل ومعاك البروفايلر، والنتيجة ملف في فولدر [[prof]].`,
            R`لخّص الملف: كل دالة خدت كام لوحدها، وكام بالمجموع.`,
            R`نفس البصمات من النسخة الجديدة. [[RENDER=…]] قدام الأمر متغيّر للأمر ده بس.`,
            R`مفيش فرق؟ [[diff]] بيسكت ويخرج بـ 0، فـ [[&&]] بتطبع [[same output]]. فيه فرق؟ هتشوف أنهي متجر.`,
          ],
          sol: R`لو توقعك طلع غلط فده العادي. أشهر تلات مفاجآت: قراية ملف أو استعلام جوه لفّة، و [[JSON.parse]] لنفس النص كذا مرة، و regex بيتبني من جديد كل لفّة.

اتشغّل على Node 24.22 على ويندوز. الأرقام هتختلف عندك (القديم طلع من ٥ لـ ١٢ ثانية في تشغيلات مختلفة على نفس الجهاز)، والترتيب والبصمات لأ. و [[RENDER=…]] من Git Bash؛ في PowerShell [[$env:RENDER = "./render4.js"]] في سطر قبله.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** قسّم وقت البرنامج كله لمراحل: تشغيل Node، وقراية، و [[JSON.parse]]، و [[render]]، وكتابة. شغّله على القديم و [[render4.js]]. وبعدين جاوب: لو سرّعت [[render]] كمان ١٠ مرات، البرنامج كله هيكسب كام في المية؟`, done: R`جدولين، ورقم للسؤال.`, sol: R`~~~js phases.js
const t0 = performance.now();
const fs = require("node:fs");
const { render } = require(process.env.RENDER ?? "./render.js");

const marks = { "start node": t0, read: 0, parse: 0, render: 0, write: 0 };
const timed = (name, work) => { const s = performance.now(); const out = work(); marks[name] += performance.now() - s; return out; };

fs.mkdirSync("out", { recursive: true });
for (const file of fs.readdirSync("shops")) {
  const text = timed("read", () => fs.readFileSync($__btshops/$__{file}$__bt, "utf8"));
  const shop = timed("parse", () => JSON.parse(text));
  const html = timed("render", () => render(shop));
  timed("write", () => fs.writeFileSync($__btout/$__{file.replace(".json", ".html")}$__bt, html));
}
for (const [name, ms] of Object.entries(marks)) console.log(name.padEnd(11), ms.toFixed(1).padStart(8), "ms");
~~~

~~~text node phases.js
start node      40.3 ms
read            10.8 ms
parse            7.5 ms
render       12034.2 ms
write            7.6 ms
~~~

~~~text RENDER=./render4.js node phases.js
start node      30.1 ms
read             5.2 ms
parse            6.3 ms
render          20.0 ms
write            5.0 ms
~~~

المجموع الجديد حوالي ٦٧ مللي. لو [[render]] بقت ٢ بدل ٢٠، هنكسب ١٨، يعني حوالي ٢٧٪ من حاجة بتخلص قبل ما ترمش. وأول مرة كانت ٩٩٪ من الوقت، فأي تعديل فيها كان بيبان.

القاعدة (اسمها Amdahl): أقصى مكسب من تسريع حتة = نصيبها من الوقت. فقبل ما تسرّع أي حاجة اسأل على نصيبها.

و [[performance.now()]] في أول سطر بيقول كام مللي عدّت من ساعة ما العملية قامت، وده وقت تشغيل Node نفسه.` },
            { lvl: 'تطبيق', t: R`**ناتج عمره ما بيتشابه:** صفحة آخرها [[<!-- built 1767… -->]] وقت البناء. البصمة بتختلف في كل تشغيل **من غير أي تعديل**. اثبت ده، وصلّحه من غير ما تشيل الوقت من الصفحة.`, done: R`أول بصمتين مختلفتين، وآخر اتنين زي بعض.`, sol: R`~~~bash stamp.sh
print_page() { echo "<p>كشري 45</p>"; echo "<!-- built $(date +%s%N) -->"; }

print_page | sha1sum
print_page | sha1sum
echo "--- without the build time"
print_page | sed 's/<!-- built .* -->//' | sha1sum
print_page | sed 's/<!-- built .* -->//' | sha1sum
~~~

~~~text bash stamp.sh
8b098ff8bdcdd8f5af064cdfb6754defcdf99f6a *-
c9bd849306b2350736f97a5e7c3117c54f5155b2 *-
--- without the build time
dfeb7d720aa59dbbfe903afd4be915c07edf082a *-
dfeb7d720aa59dbbfe903afd4be915c07edf082a *-
~~~

قبل ما تستخدم بصمة كدليل، شغّل **القديم مرتين** وقارنه بنفسه. لو اختلف، المقياس مش جاهز. دي نفس فكرة «جرّب المقياس على إجابة معروفة».

[[sed]] بتشيل الجزء المتغيّر من النسخة اللي بنحسبلها البصمة بس، والصفحة زي ما هي. وحاجات تانية بتعمل نفس المشكلة: أرقام عشوائية، و ids متولّدة، وترتيب ملفات راجع من [[readdir]]، وترتيب نتايج طلبات اتبعتت مع بعض.

والحل الأقوى لو الكود بتاعك: الوقت يدخل الدالة كمعامل ([[render(shop, now)]])، فالاختبار بيبعت وقت ثابت.` },
            { lvl: 'تحدي', t: R`**نوزّع على ٦ threads؟** اكتب نسخة بتدّي كل متجر لـ [[Worker]] لوحده، وقيسها على [[render2.js]] (البطيء) و [[render4.js]] (السريع). كسبت كام في كل واحدة؟ وليه مش ٦ مرات؟`, done: R`أربع أرقام، وواحد منهم بيقول إن التوزيع **بطّأ**.`, sol: R`~~~js workers.js
const { Worker, isMainThread, parentPort, workerData } = require("node:worker_threads");
const fs = require("node:fs");

if (!isMainThread) {
  const { render } = require(workerData.render);
  let size = 0;
  for (const f of workerData.files) size += render(JSON.parse(fs.readFileSync($__btshops/$__{f}$__bt, "utf8"))).length;
  parentPort.postMessage(size);
} else {
  const files = fs.readdirSync("shops");
  const run = (render, groups) => Promise.all(groups.map((g) => new Promise((ok, no) => {
    const w = new Worker(__filename, { workerData: { render, files: g } });
    w.on("message", ok).on("error", no);
  })));
  const one = (render) => {
    const f = require(render).render;
    return files.map((x) => f(JSON.parse(fs.readFileSync($__btshops/$__{x}$__bt, "utf8"))).length);
  };
  (async () => {
    for (const render of ["./render2.js", "./render4.js"]) {
      let t = performance.now(); one(render); const alone = performance.now() - t;
      t = performance.now(); await run(render, files.map((f) => [f])); const six = performance.now() - t;
      console.log(render, $__btone thread $__{alone.toFixed(0)} ms, six workers $__{six.toFixed(0)} ms$__bt);
    }
  })();
}
~~~

~~~text node workers.js
./render2.js one thread 883 ms, six workers 480 ms
./render4.js one thread 35 ms, six workers 76 ms
~~~

على البطيء: ضعف السرعة تقريبًا، مش ٦ أضعاف. متجر واحد كان ٩٦٪ من الوقت، ومتجر واحد = worker واحد، فالخمسة التانيين خلصوا وقعدوا يتفرّجوا. عشان تكسب بجد لازم تقسم المتجر الكبير نفسه لحتت.

وعلى السريع: **أبطأ بمرتين**. كل worker بيقوم بنسخة Node لوحده، وده بياخد وقت أكتر من الشغل كله.

والمقارنة اللي تهم: [[render4]] على thread واحد (٣٥) أسرع من [[render2]] على ستة (٤٨٠) بأكتر من ١٠ مرات. شيل الشغل الزيادة الأول. التوزيع بييجي في الآخر، وعلى شغل كبير، وبحد أدنى للحجم.` },
          ],
          ref: [
            { t: "Node.js: --cpu-prof", url: "https://nodejs.org/api/cli.html" },
            { t: "MDN: Map.groupBy()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy" },
            { t: "Node.js: worker_threads", url: "https://nodejs.org/api/worker_threads.html" },
            { t: "V8: Sample-based profiling", url: "https://v8.dev/docs/profile" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`import crypto from "node:crypto";
const items = Array.from({ length: 3000 }, (_, id) => ({ id, cat: id % 7, sold: (id * 37) % 50 }));
const old = () => items.map((p) => items.filter((o) => o.cat === p.cat && o.id !== p.id).sort((a, b) => b.sold - a.sold).slice(0, 3).map((o) => o.id)).join("|");
const group = () => Map.groupBy(items.toSorted((a, b) => b.sold - a.sold), (p) => p.cat);
const wrong = () => { const g = group(); return items.map((p) => g.get(p.cat).slice(0, 3).filter((o) => o.id !== p.id).map((o) => o.id)).join("|"); };
const right = () => { const g = group(); return items.map((p) => g.get(p.cat).slice(0, 4).filter((o) => o.id !== p.id).slice(0, 3).map((o) => o.id)).join("|"); };
const run = (f) => { const t = performance.now(), s = f(); return { ms: performance.now() - t, hash: crypto.createHash("sha1").update(s).digest("hex") }; };
const a = run(old), b = run(wrong), c = run(right);
console.log("wrong same output:", b.hash === a.hash, "| right same output:", c.hash === a.hash, "| right faster:", c.ms < a.ms / 3);`, expect: [R`wrong same output: false | right same output: true | right faster: true`] },
          ],
        },
        {
          cmd: "بيبطأ كل ما يشتغل",
          title: R`أول ٥٠٠ عنصر في ١١٦ مللي، وآخر ٥٠٠ في ٤٠٤: تتبّع المعدل مش المجموع`,
          pre: [{ to: "diag/سرّع من غير ما تغيّر الناتج", why: R`هناك الكود بطيء من أوله. هنا بيبدأ سريع` }, "diag/leak في الذاكرة"],
          learn: R`تسجّل الوقت كل كام عنصر فتشوف البطء وهو بيكبر، وتكسر الفرضيات واحدة واحدة بإنك تقفل كل جزء لوحده، وتتوقع التشغيلة الطويلة من عيّنة صغيرة، وتفرّق بين برنامج بيحسب وبرنامج مستني.`,
          out: R`استيراد منتجات بيبطأ مع الوقت. أول شك (البحث عن المكرر) طلع بريء بالقياس، والسبب كان الحفظ التلقائي. بعد التصليح المعدل ثابت، وعيّنة ٢٠٠٠ عنصر توقعت إن ٦٠٠٠ هياخدوا ٤٫٧ ثانية، وخدوا ٤٫٥.`,
          desc: R`سكربت بيستورد منتجات. جرّبته على ٥٠٠ منتج: طيارة. سيبته بالليل على الكتالوج كله، والصبح لقيته لسه في النص، وبيكتب منتج كل كام ثانية.

المجموع مبيقولش حاجة: «خد ساعتين» مش معلومة. المعلومة في **المعدل**: هل كل ٥٠٠ بياخدوا نفس الوقت؟ لو بيزيد، فيه حاجة في البرنامج حجمها بيكبر مع كل عنصر، والسؤال بقى: إيه هي؟`,
          example: R`node import.js
OFF=find node import.js
OFF=save node import.js
PARTS=1 node import.js
node import.js 2000 | node predict.js 6000`,
          try: R`أي سكربت طويل عندك (نقل داتا، بناء، إرسال رسايل): زوّد فيه سطر يطبع الوقت كل ٥٠٠ عنصر. شغّله على ٣٠٠٠. الأرقام ثابتة، ولا بتزيد؟`,
          deep: {
            why: R`ده البطء اللي مبيبانش في التجربة وبيبان في الإنتاج، لأن التجربة دايمًا صغيرة. ولما بيبان بيبقى البرنامج شغّال من ساعات ومحدش عايز يوقّفه.`,
            how: R`لو كل عنصر بيعمل شغل ثابت، الوقت بيمشي خط مستقيم. لو كل عنصر بيعدّي على **كل اللي قبله** (يحفظهم، يدوّر فيهم، يبعتلهم إشعار)، العنصر رقم ٣٠٠٠ بيعمل شغل أكبر ٣٠٠٠ مرة من الأول. والمجموع بيكبر مع **مربع** العدد: ضعف العدد = أربع أضعاف الوقت.

وفيه نوع تاني من البطء: المعالج فاضي. البرنامج مش بيحسب، هو **مستني**: قفل، أو قاعدة، أو دور في طابور. ده بتشوفه من نسبة الـ CPU للوقت.`,
            when: R`أي شغل طويل على عناصر كتير. حط سطر المعدل من أول يوم، مش يوم المشكلة: ثمنه سطر، وبيوفّر ليلة.`,
            mistakes: R`تصلّح أول حاجة شكّيت فيها من غير ما تقفلها وتقيس. تقيس عند أول عنصر بس. تجرّب على ١٠٠ وتضرب في ١٠٠. تقلّل عدد مرات الحفظ وتقول اتصلّحت: الميل قل، ولسه ميل. وتشوف CPU واطي فتقول «البرنامج سريع والجهاز تعبان».`
          },
          teach: R`## البرنامج

~~~js import.js
// node import.js [count]: imports products into a catalog and saves it as it goes
const fs = require("node:fs");
const crypto = require("node:crypto");

const count = Number(process.argv[2] ?? 3000);
const off = new Set((process.env.OFF ?? "").split(","));
const items = [], spent = { work: 0, find: 0, save: 0 };
const timed = (name, work) => { const s = performance.now(); const out = work(); spent[name] += performance.now() - s; return out; };

function download(i) {
  let hash = $__btproduct $__{i}$__bt;
  for (let k = 0; k < 80; k++) hash = crypto.createHash("sha256").update(hash).digest("hex");
  return { sku: $__btP-$__{i}$__bt, hash, text: hash.repeat(12) };
}

let last = performance.now();
for (let i = 1; i <= count; i++) {
  const item = timed("work", () => download(i));
  const same = off.has("find") ? null : timed("find", () => items.find((x) => x.sku === item.sku));
  if (!same) items.push(item);
  if (i % 10 === 0 && !off.has("save")) timed("save", () => fs.writeFileSync("catalog.json", JSON.stringify(items, null, 2)));

  if (i % 500 === 0) {
    const now = performance.now(), ms = (n) => String(Math.round(spent[n])).padStart(5);
    const parts = process.env.PARTS ? $__bt | work $__{ms("work")}  find $__{ms("find")}  save $__{ms("save")}$__bt : "";
    console.log($__bt$__{String(i).padStart(5)}  $__{String(Math.round(now - last)).padStart(5)} ms$__{parts}$__bt);
    last = now;
    for (const n in spent) spent[n] = 0;
  }
}
~~~

- [[download]] شغل حقيقي ثابت لكل منتج (بيحسب sha256 تمانين مرة، مكان تنزيل صورة وتجهيزها).
- [[items.find(…)]] بيدوّر على المنتج في اللي اتضاف قبله، عشان ميضيفوش مرتين.
- كل ١٠ منتجات بيحفظ **الكتالوج كله** في ملف، عشان لو وقع ميضيعش شغله.
- [[OFF]] و [[PARTS]] متغيرين للتشخيص: الأول بيقفل جزء، والتاني بيقسّم الوقت.

## ١. المعدل

~~~text node import.js (كل سطر: وصلنا كام، وآخر ٥٠٠ خدوا كام)
  500    116 ms
 1000    158 ms
 1500    221 ms
 2000    258 ms
 2500    351 ms
 3000    404 ms
~~~

نفس العدد في كل سطر، والوقت بيزيد في كل سطر. لو كان فيه سطر واحد عالي كنا قلنا الجهاز اتشغل. الزيادة المنتظمة معناها حاجة **بتكبر**.

## ٢. الفرضيات، واحدة واحدة

فيه حاجتين حجمهم بيكبر: القايمة اللي بندوّر فيها، والملف اللي بنكتبه. أول شك طبيعي هو [[find]]: لفّة جوه لفّة، أي حد شاف الدرس اللي فات هيشاور عليها. متصلّحهاش. **اقفلها وقيس:**

~~~text OFF=find node import.js
  500    115 ms
 1000    157 ms
 1500    212 ms
 2000    279 ms
 2500    314 ms
 3000    351 ms
~~~

نفس الشكل بالظبط، من ١١٥ لـ ٣٥١. (الأرقام ممكن تنطّ عندك من سطر لسطر لو الجهاز مشغول، فبص على الاتجاه مش على رقم لوحده.) الفرضية وقعت، ووفّرت على نفسك ساعة في تحويل القايمة لـ [[Map]] وانت فاكر إنك صلّحت.

~~~text OFF=save node import.js
  500     74 ms
 1000     54 ms
 1500     57 ms
 2000     59 ms
 2500     59 ms
 3000     63 ms
~~~

خط مستقيم. الحفظ هو السبب.

## ٣. اتأكد بالتقسيم

القفل بيقول «مين»، والتقسيم بيقول «قد إيه»، والاتنين لازم يتفقوا:

~~~text PARTS=1 node import.js
  500    120 ms | work    57  find     2  save    60
 1000    186 ms | work    47  find     6  save   130
 1500    218 ms | work    40  find     8  save   168
 2000    264 ms | work    43  find     8  save   212
 2500    341 ms | work    44  find    12  save   284
 3000    391 ms | work    44  find    15  save   331
~~~

[[work]] ثابت. [[find]] بيزيد فعلًا، بس من ٢ لـ ١٥ مللي: شكّنا كان صح في الاتجاه وغلط في الحجم. و [[save]] من ٦٠ لـ ٣٣١، وبقى أكتر من ٨٠٪ من آخر سطر.

السبب: عند المنتج ٣٠٠٠ بنحوّل ٣٠٠٠ منتج لنص JSON واحد، ونكتبه كله، عشان نحفظ **١٠** جداد. وكمان النص ده كله بيتعمل في الذاكرة جنب الداتا، فلو الكتالوج كبير هتشوف الذاكرة بتنط مع كل حفظ.

---

## ٤. التصليح

~~~js import3.js
// node import3.js [count]: the same import, every item is written once
const fs = require("node:fs");
const { download, report } = require("./lab.js");

const count = Number(process.argv[2] ?? 3000);
const file = "catalog.jsonl";
const items = new Map();
if (fs.existsSync(file)) for (const line of fs.readFileSync(file, "utf8").split("\n").filter(Boolean)) { const x = JSON.parse(line); items.set(x.sku, x); }
if (items.size) console.log($__bt$__{items.size} already saved$__bt);

const tick = report();
let fresh = [];
for (let i = 1; i <= count; i++) {
  if (!items.has($__btP-$__{i}$__bt)) {
    const item = download(i);
    items.set(item.sku, item);
    fresh.push(JSON.stringify(item) + "\n");
  }
  if (fresh.length === 10 || i === count) { fs.appendFileSync(file, fresh.join("")); fresh = []; }
  tick(i);
}
~~~

والجزء المشترك في ملف لوحده: [[download]] زي ما هي، و [[report]] بترجّع دالة بتطبع سطر كل ٥٠٠:

~~~js lab.js
const crypto = require("node:crypto");

function download(i) {
  let hash = $__btproduct $__{i}$__bt;
  for (let k = 0; k < 80; k++) hash = crypto.createHash("sha256").update(hash).digest("hex");
  return { sku: $__btP-$__{i}$__bt, hash, text: hash.repeat(12) };
}
function report(every = 500) {
  let last = performance.now();
  return (i) => {
    if (i % every) return;
    const now = performance.now();
    console.log($__bt$__{String(i).padStart(5)}  $__{String(Math.round(now - last)).padStart(5)} ms$__bt);
    last = now;
  };
}
module.exports = { download, report };
~~~

كل منتج سطر JSON لوحده (الشكل ده اسمه JSONL)، و [[appendFileSync]] بيزوّد في آخر الملف من غير ما يلمس اللي قبله. فحفظ ١٠ منتجات تمنه تمن ١٠ منتجات، سواء كانوا أول ١٠ ولا آخرهم. و [[Map]] مكان [[find]] بالمرّة.

~~~text node import3.js
  500     97 ms
 1000     69 ms
 1500     70 ms
 2000     72 ms
 2500     87 ms
 3000     79 ms
~~~

ثابت. ومعاه هدية: لو وقع في النص، بيكمّل. وقّفناه عند ١٢٠٠ وشغّلناه تاني:

~~~text node import3.js (تاني مرة)
1200 already saved
  500      0 ms
 1000      0 ms
 1500     55 ms
 2000     84 ms
 2500     68 ms
 3000     65 ms
~~~

وفيه حالة واحدة محتاجة عناية: الكهربا قطعت **في نص سطر**. آخر سطر في الملف هيبقى ناقص، والتشغيلة الجاية هتقع بـ [[SyntaxError: Unterminated string in JSON]]. قبل القراية، اقطع أي كلام بعد آخر [[\n]] (المنتج ده هينزل تاني وخلاص):

~~~js
const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
const whole = text.slice(0, text.lastIndexOf("\n") + 1);
if (whole !== text) fs.truncateSync(file, Buffer.byteLength(whole));
~~~

بنقصّ الملف نفسه مش النص اللي في الذاكرة بس، وإلا أول سطر جديد هيلزق في السطر المقطوع. وقارنها بالبرنامج القديم: لو الكهربا قطعت وهو بيكتب الملف كله من أوله، الكتالوج **كله** بيروح.

**بدايل مرفوضة** (اتقاسوا بـ [[PARTS=1]] في نفس القعدة، وعمود [[save]] في القديم كان من 60 لـ 331):

| الاقتراح | اللي بيحصل |
|---|---|
| احفظ كل ١٠٠ بدل ١٠ | [[save]] من 7 لـ 69. أصغر، ولسه بيزيد، ولو وقع بتخسر ١٠٠ |
| JSON من غير مسافات (شيل [[null, 2]]) | [[save]] من 71 لـ 279، نفس الشكل |
| احفظ في الآخر بس | مستقيم، وأول وقعة بتضيّع كل حاجة |

---

## ٥. «البيانات كبيرة» مش سبب

قبل ما تقول «عشان المنتجات بقت تقيلة»، غيّر الحجم واثبّت العدد. نفس البرنامج القديم، ووصف كل منتج أصغر بكتير ([[small.js]] = نسخة من [[import.js]] فيها [[hash.repeat(12).slice(0, 100)]]):

~~~text node small.js (الوصف ١٠٠ حرف بدل ٧٦٨)
  500     81 ms
 1000     91 ms
 1500    109 ms
 2000    133 ms
 2500    160 ms
 3000    161 ms
~~~

كله أسرع، و **لسه بيزيد بنفس الشكل** (الضعف من الأول للآخر). يبقى الحجم بيكبّر الأرقام، والميل نفسه من العدد. من غير تشغيلة المقارنة دي (اسمها baseline) كنت هتصدّق أي سبب معقول.`,
          lines: [
            R`المعدل: وقت كل ٥٠٠ عنصر لوحدهم، مش المجموع.`,
            R`اقفل أول مشتبه فيه وقيس. لو الشكل متغيّرش، هو بريء، حتى لو كوده وحش.`,
            R`اقفل التاني. خط مستقيم = لقيناه.`,
            R`كله شغّال، والوقت متقسّم على الأجزاء: لازم يقول نفس الكلام.`,
            R`عيّنة ٢٠٠٠، وتوقّع لـ ٦٠٠٠، قبل ما تسيبه بالليل.`,
          ],
          sol: R`لو ثابتة، سيب السطر مكانه: يوم ما حد يزوّد حاجة تكبر، هتشوفها. ولو بتزيد، دوّر على تلات حاجات بالترتيب: حفظ أو إرسال «كل حاجة»، وبحث في قايمة بتكبر، و [[on(…)]] من غير [[off]].

اتشغّل على Node 24.22 على ويندوز. الأرقام المطلقة بتاعة جهازنا، والشكل هيطلع عندك زي هنا.`,
          practice: [
            { lvl: 'سريع', t: R`**توقّع قبل ما تسيبه بالليل:** اكتب [[predict.js]] ياخد أول ٤ سطور (لحد ٢٠٠٠)، ويقول ٦٠٠٠ هياخدوا قد إيه لو الزيادة كملت بنفس الميل، وهياخدوا قد إيه لو كان ثابت. وبعدين شغّل ٦٠٠٠ بجد وقارن.`, done: R`عندك توقّع ورقم حقيقي قريبين من بعض (لو الفرق أكبر من ٢٠٪ والجهاز مشغول، خد العيّنة تاني).`, sol: R`~~~js predict.js
// node predict.js <count>: reads "items  time ms" lines from stdin, fits a line, and says how long <count> would take
const rows = require("node:fs").readFileSync(0, "utf8").trim().split("\n").map((l) => l.trim().split(/\s+/).map(parseFloat));
const count = Number(process.argv[2]), step = rows[0][0];

const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const mx = mean(rows.map((r) => r[0])), my = mean(rows.map((r) => r[1]));
const slope = rows.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / rows.reduce((s, [x]) => s + (x - mx) ** 2, 0);

let total = 0;
for (let i = step; i <= count; i += step) total += Math.max(0, my + slope * (i - mx));
console.log($__bteach $__{step} items costs $__{(slope * step).toFixed(0)} ms more than the $__{step} before$__bt);
console.log($__bt$__{count} items: about $__{(total / 1000).toFixed(1)} s (flat would be $__{((rows[0][1] * count) / step / 1000).toFixed(1)} s)$__bt);
~~~

~~~text node import.js 2000 | node predict.js 6000
  500     98 ms
 1000    145 ms
 1500    193 ms
 2000    261 ms
---
each 500 items costs 54 ms more than the 500 before
6000 items: about 4.7 s (flat would be 1.2 s)
---
really: 4.5 s
 6000    639 ms
~~~

(سطور العيّنة مكتوبة فوق عشان تشوفها. الأنبوبة بتوديها لـ [[predict.js]] مش للشاشة.)

[[slope]] هو أحسن خط مستقيم يعدّي على النقط: لكل نقطة، بعدها عن المتوسط في العدد × بعدها عن المتوسط في الوقت. وبعدين بنجمع الخط لحد ٦٠٠٠.

الدرس في السطر الأخير: «لو كان ثابت» قال ١٫٢ ثانية، والحقيقة ٤٫٥. وعلى ٦٠ ألف، نفس العيّنة بتقول ٣٩٥ ثانية (٦ دقايق ونص) مقابل ١٢ لو كان ثابت. ضرب عيّنة صغيرة في عدد كبير بيفترض إن الخط مستقيم، فاتأكد من ده الأول.` },
            { lvl: 'تطبيق', t: R`**بيحسب ولا مستني؟** اكتب [[measure(name, work)]] بتطبع وقت الشغل، ونسبة الـ CPU من الوقت ده. جرّبها على ١٠٠ حسبة تقيلة، وعلى ١٠٠ استعلام وهمي (٢٠ مللي انتظار) بيعدّوا من طابور بيسمح بـ ١ و ٥ و ٥٠ مع بعض.`, done: R`٤ سطور، وتعرف من رقم الـ CPU لوحده مين هيستفيد من جهاز أقوى.`, sol: R`~~~js waiting.js
const crypto = require("node:crypto");
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

// at most $__btsize$__bt jobs at the same time, the rest stand in line
function pool(size) {
  const line = [];
  let busy = 0;
  return async (job) => {
    if (busy < size) busy++;
    else await new Promise((ok) => line.push(ok));   // whoever finishes hands us the place
    try { return await job(); } finally { if (line.length) line.shift()(); else busy--; }
  };
}
const query = () => sleep(20);
const count = () => { let h = "x"; for (let i = 0; i < 6000; i++) h = crypto.createHash("sha256").update(h).digest("hex"); };

async function measure(name, work) {
  const cpu = process.cpuUsage(), start = performance.now();
  await work();
  const wall = performance.now() - start, { user, system } = process.cpuUsage(cpu);
  console.log($__bt$__{name.padEnd(22)} $__{wall.toFixed(0).padStart(5)} ms, cpu $__{Math.round((user + system) / 10 / wall)}%$__bt);
}
(async () => {
  const jobs = Array.from({ length: 100 });
  await measure("computing", async () => { for (const _ of jobs) count(); });
  for (const size of [1, 5, 50]) {
    const run = pool(size);
    await measure($__btwaiting, pool of $__{size}$__bt, () => Promise.all(jobs.map(() => run(query))));
  }
})();
~~~

~~~text node waiting.js
computing               1101 ms, cpu 102%
waiting, pool of 1      3075 ms, cpu 1%
waiting, pool of 5       616 ms, cpu 0%
waiting, pool of 50       60 ms, cpu 0%
~~~

أول سطرين الاتنين «بطيء»، وعلاجهم عكس بعض:

- **CPU حوالي ١٠٠٪:** الكود بيحسب. الحل كود أقل، أو جهاز أسرع.
- **CPU ١٪ و ٣ ثواني:** واقف في طابور. ضعف المعالج مش هيفرق مللي. الحل توسيع الطابور أو إنك متستناش بالدور.

[[process.cpuUsage()]] بترجّع ميكروثانية (واحد على مليون)، فالقسمة على ١٠ وعلى الوقت بالمللي بتطلّع النسبة المئوية. و 102٪ عادي: Node عنده threads تانية صغيرة.

وفي [[pool]] تفصيلة: اللي بيخلص **بيسلّم مكانه** للي واقف أول الطابور، ومبينقّصش [[busy]] غير لو مفيش حد واقف. لو نقّصها وبعدين صحّى اللي في الطابور، ممكن طلب جديد ياخد المكان في اللحظة اللي بينهم، ويبقى فيه اتنين شغالين والحد واحد. جرّبناها وحصلت.

ومتوسّعش الطابور لـ ٥٠ على قاعدة حقيقية عشان الرقم حلو: القاعدة ليها حد، والطابور ممكن يكون موجود عشان يحميها.` },
            { lvl: 'تحدي', t: R`**بطء من غير لفّة باينة:** سيرفر كل طلب فيه بيفتح سلة وبيسمع حدث تغيّر السعر. بيبطأ مع الوقت، ومفيش [[find]] ولا حفظ. لاقي الحاجة اللي بتكبر، واطبعها جنب المعدل، وصلّحها.

~~~js shop.js
const { EventEmitter } = require("node:events");
const prices = new EventEmitter();
if (process.env.QUIET) prices.setMaxListeners(0);

function openCart(id) {
  const cart = { id, total: 0 };
  const onPrice = (p) => { cart.total += p; };
  prices.on("price", onPrice);
  return { cart, close: () => { if (process.env.FIX) prices.off("price", onPrice); } };
}

let last = performance.now();
for (let i = 1; i <= 20000; i++) {
  const { close } = openCart(i);
  prices.emit("price", 1);
  close();
  if (i % 5000 === 0) {
    const now = performance.now();
    console.log($__bt$__{i} requests, last 5000: $__{(now - last).toFixed(0)} ms, listeners: $__{prices.listenerCount("price")}$__bt);
    last = now;
  }
}
~~~`, done: R`عمود جنب الوقت بيكبر معاه بالظبط، وبعد التصليح الاتنين ثابتين.`, sol: R`~~~text QUIET=1 node shop.js
5000 requests, last 5000: 178 ms, listeners: 5000
10000 requests, last 5000: 387 ms, listeners: 10000
15000 requests, last 5000: 658 ms, listeners: 15000
20000 requests, last 5000: 1000 ms, listeners: 20000
~~~

~~~text FIX=1 node shop.js
5000 requests, last 5000: 9 ms, listeners: 0
10000 requests, last 5000: 13 ms, listeners: 0
15000 requests, last 5000: 7 ms, listeners: 0
20000 requests, last 5000: 6 ms, listeners: 0
~~~

[[prices.on(…)]] من غير [[off]]: السلة خلصت، والدالة بتاعتها لسه مسجّلة. بعد ٢٠ ألف طلب، كل تغيير سعر بينده ٢٠ ألف دالة لسلات ميتة. وده بطء **و** تسريب ذاكرة، لأن كل دالة ماسكة السلة بتاعتها.

[[listenerCount]] هو العمود اللي قفل القضية: لما تشك في حاجة بتكبر، اطبع **عددها** جنب الوقت.

و [[QUIET]] في الكود ده مش تفصيلة. من غيره Node بيقولك بنفسه: [[MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 price listeners added]]. حد زمان زهق من التحذير وكتب [[setMaxListeners(0)]]، فالإنذار سكت والحريقة كملت. لو لقيت السطر ده في مشروع، ابدأ منه.` },
          ],
          ref: [
            { t: "Node.js: process.cpuUsage()", url: "https://nodejs.org/api/process.html" },
            { t: "Node.js: EventEmitter.setMaxListeners", url: "https://nodejs.org/api/events.html" },
            { t: "JSON Lines", url: "https://jsonlines.org/" },
            { t: "MDN: Map", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`// count the work instead of the milliseconds, so the check does not depend on the machine
function run(save, n = 3000) {
  let bytes = 0, last = 0; const items = [], rates = [];
  for (let i = 1; i <= n; i++) {
    items.push("x".repeat(100));
    if (i % 10 === 0) bytes += save === "all" ? JSON.stringify(items).length : JSON.stringify(items.slice(-10)).length;
    if (i % 1000 === 0) { rates.push(bytes - last); last = bytes; }
  }
  return rates;
}
const all = run("all"), fresh = run("new");
console.log("whole file grows:", all[2] > all[0] * 4, "| new lines only are flat:", new Set(fresh).size === 1);
const { EventEmitter } = await import("node:events"); const e = new EventEmitter(); e.setMaxListeners(0);
for (let i = 0; i < 50; i++) e.on("price", () => {});
console.log("listeners left:", e.listenerCount("price"));`, expect: [R`whole file grows: true | new lines only are flat: true`, R`listeners left: 50`] },
          ],
        },
        {
          cmd: "واقف من غير رسالة خطأ",
          title: R`البرنامج مش بيقع ومش بيخلص: بيلف، ولا مستني، ولا خلص ومحدش قالك؟`,
          pre: [{ to: "diag/بيبطأ كل ما يشتغل", why: R`الفرق بين برنامج بيحسب وبرنامج مستني` }, "diag/exit code"],
          learn: R`تفرّق بين تلات حالات شكلهم واحد على الشاشة: لفّة ملهاش آخر، وبرنامج مستني حاجة مش هتيجي، وبرنامج خلص والخرج محبوس. ولكل واحدة أمر بيكشفها وتصليح.`,
          out: R`[[exit 124]] من [[timeout]]، وآخر سطر [[start design]] من غير [[done]]، والحلقة بالاسم: [[design > photos > design]]. و [[still open: [ 'Timeout' ]]] لبرنامج خلص ومخرجش.`,
          desc: R`سكربت بيمشي على مهام مشروع، ويعدّ كل مهمة وراها كام مهمة، كان بيخلص في ثانية. النهارده شغّلناه وقعد. مفيش error، ومفيش stack trace، والمؤشر بيرعش. نستنى؟ قد إيه؟

لما البرنامج بيقع، بيقولك فين. لما بيعلّق **مبيقولش حاجة**، فأول شغلتك إنك تخلّيه يتكلم. وفيه تلات أسباب مختلفين تمامًا، وعلاج كل واحد مبينفعش للتاني.`,
          example: R`timeout 5 node plan.js loop.json; echo "exit $?"
TRACE=1 timeout 5 node plan.js loop.json
node plan2.js loop.json
WHO=1 timeout 8 node job.js
work | grep --line-buffered step`,
          try: R`آخر سكربت علّق معاك: شغّله بـ [[timeout 30]] قدامه، واطبع سطر قبل كل خطوة كبيرة وسطر بعدها. آخر «قبل» من غير «بعد» هو مكان المشكلة. ولو كل سطر ليه «بعد»، البرنامج خلص أصلًا، والسؤال بقى مين ماسكه.`,
          deep: {
            why: R`في الـ CI التعليق بياكل دقايق مدفوعة لحد ما الحد الأقصى يقفل، وفي cron بتتراكم نسخ فوق بعض. وفي الحالتين اللوج فاضي.`,
            how: R`اسأل سؤال واحد الأول: **المعالج شغّال؟**

- **CPU حوالي ١٠٠٪:** بيلف. لفّة شرط وقوفها مبيتحققش، أو ماشي في علاقات بترجع لنفسها.
- **CPU صفر:** مستني. رد من سيرفر، أو قفل، أو مؤقّت، أو حد يكتب في الترمنال.
- **وفيه حالة تالتة:** خلص، بس فيه حاجة مفتوحة ماسكة العملية، أو الخرج واقف في أنبوبة.

و Node بيخرج لوحده لما ميبقاش عنده حاجة يستناها. أي [[setInterval]] أو سيرفر أو اتصال قاعدة مفتوح = لسه عنده.`,
            when: R`أول ما أمر ياخد أكتر من ضعف وقته المعتاد. وحط [[timeout]] من الأول على أي أمر في سكربت أو CI.`,
            mistakes: R`تقفله بـ Ctrl+C وتشغّله تاني من غير ما تعرف كان بيعمل إيه. [[process.exit(0)]] في آخر كل سكربت: بيقفل، وبيخبّي اتصال نسيته، وممكن يقطع كتابة لسه مخلصتش. تمنع الحلقة عند الإضافة وتنسى الملفات **المحفوظة قبل كده**. تطبع بـ [[console.log]] قبل لفّة لا نهائية والخرج أنبوبة: ممكن السطر ميطلعش أبدًا.`
          },
          teach: R`## الحالة ١: بيلف

مهام مشروع. كل مهمة ليها أب ([[parent]]، المجموعة اللي هي جواها)، وممكن تستنى مهمة تانية ([[waits]]):

~~~js plan.js
const fs = require("node:fs");
const tasks = JSON.parse(fs.readFileSync(process.argv[2] ?? "tasks.json", "utf8"));

// how many tasks have to exist before this one works: itself, its parent, the task it waits for, and so on back
function tasksBehind(id) {
  let count = 0;
  const line = [id];
  while (line.length) {
    const t = tasks[line.shift()];
    count += 1;
    if (t.parent) line.push(t.parent);
    if (t.waits) line.push(t.waits);
  }
  return count;
}
for (const id of Object.keys(tasks)) {
  if (process.env.TRACE) fs.writeSync(2, $__btstart $__{id}\n$__bt);
  console.log(id, tasksBehind(id));
  if (process.env.TRACE) fs.writeSync(2, $__btdone  $__{id}\n$__bt);
}
~~~

~~~json tasks.json (ملف سليم)
{
  "launch": { "parent": null, "waits": null },
  "site": { "parent": "launch", "waits": null },
  "photos": { "parent": "launch", "waits": "site" },
  "logo": { "parent": "site", "waits": null },
  "print": { "parent": "photos", "waits": "logo" }
}
~~~

~~~json loop.json (الملف اللي بيعلّق)
{
  "launch": { "parent": null, "waits": null },
  "site": { "parent": "launch", "waits": null },
  "design": { "parent": "launch", "waits": "photos" },
  "photos": { "parent": "design", "waits": null }
}
~~~

### خلّيه يقف الأول

~~~text timeout 5 node plan.js loop.json; echo "exit $?"
launch 1
site 2
exit 124
~~~

[[timeout 5]] بيقفل الأمر بعد ٥ ثواني ويخرج بـ [[124]]. الرقم ده معناه «أنا قفلته»، مش «وقع». (على ويندوز [[timeout]] ده من Git Bash. اللي في cmd أمر تاني خالص بيستنى وبس.)

### وبعدين خلّيه يتكلم

~~~text TRACE=1 timeout 5 node plan.js loop.json
start launch
launch 1
done  launch
start site
site 2
done  site
start design
~~~

[[start design]] من غير [[done]]. اتحددت في مهمة واحدة. ليه كاتبين [[fs.writeSync(2, …)]] مش [[console.log]]؟ [[console.log]] ساعات بيأجّل الكتابة للحظة البرنامج يفضى فيها، وبرنامج بيلف مبيفضاش. من وثائق Node: بيحصل على أنبوبة في لينكس وماك، وعلى الترمنال في ويندوز. [[writeSync]] بيكتب ويرجع. و [[2]] = stderr، عشان ميدخلش في النتيجة.

### السبب

اتبع [[design]] بصباعك: مستنية [[photos]]، و [[photos]] جوه [[design]]، و [[design]] مستنية [[photos]]…

المفاجأة إن كل علاقة لوحدها **سليمة**: لو مشيت على [[parent]] بس بتوصل لـ [[launch]] وتقف، ولو على [[waits]] بس بتقف عند [[photos]]. الحلقة في الاتنين مع بعض. كود الإضافة كان بيراجع كل علاقة لوحدها، فعدّتها.

### التصليح على مستويين

~~~js plan2.js
const fs = require("node:fs");
const next = (tasks, id) => [tasks[id].parent, tasks[id].waits].filter(Boolean);

// the tasks on the way from $__btfrom$__bt to $__btto$__bt, or null. $__btseen$__bt makes sure no task is visited twice.
function path(tasks, from, to) {
  const seen = new Set(), line = [[from]];
  while (line.length) {
    const way = line.shift(), id = way.at(-1);
    if (id === to) return way;
    if (seen.has(id)) continue;
    seen.add(id);
    for (const n of next(tasks, id)) line.push([...way, n]);
  }
  return null;
}

// a new link is refused if the other side already leads back to us
function link(tasks, id, kind, target) {
  const back = path(tasks, target, id);
  if (back) throw new Error($__bt$__{id} cannot have $__{kind} $__{target}: $__{[id, ...back].join(" > ")}$__bt);
  tasks[id][kind] = target;
}

function loops(tasks) {
  return Object.keys(tasks).flatMap((id) => next(tasks, id).map((n) => path(tasks, n, id)).filter(Boolean).map((way) => [id, ...way].join(" > ")));
}
module.exports = { link, loops };

if (require.main === module) {
  const tasks = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
  const bad = loops(tasks);
  if (bad.length) { console.log("this file has a loop:"); for (const b of bad) console.log("  " + b); process.exit(1); }
  console.log("no loops");
  try { link(tasks, "site", "waits", "print"); } catch (e) { console.log("refused:", e.message); }
}
~~~

~~~text node plan2.js loop.json
this file has a loop:
  design > photos > design
  photos > design > photos
exit 1
~~~

~~~text node plan2.js tasks.json (ملف سليم، وبنحاول نضيف علاقة غلط)
no loops
refused: site cannot have waits print: site > print > photos > site
~~~

1. **الباب:** [[link]] بترفض العلاقة لو الناحية التانية بتوصل لينا أصلًا، على [[parent]] و [[waits]] **مع بعض**. والرسالة فيها السلسلة كاملة، فاللي بيستخدم البرنامج يعرف يصلّح إيه.
2. **الماشي نفسه:** [[seen]] بتضمن إن مفيش مهمة تتزار مرتين، فالمشي عمره ما يعدّي عدد المهام. والبرنامج الأصلي بياخد الاتنين: يفحص الملف وهو بيفتحه، ويعدّ بـ [[seen]]:

~~~js plan3.js
const fs = require("node:fs");
const { loops } = require("./plan2.js");
const file = process.argv[2] ?? "tasks.json";
const tasks = JSON.parse(fs.readFileSync(file, "utf8"));

const bad = loops(tasks);
if (bad.length) { console.error($__bt$__{file} has a loop: $__{bad[0]}$__bt); process.exit(1); }

function tasksBehind(id) {
  const seen = new Set(), line = [id];
  while (line.length) {
    const at = line.shift();
    if (seen.has(at)) continue;
    seen.add(at);
    line.push(...[tasks[at].parent, tasks[at].waits].filter(Boolean));
  }
  return seen.size;
}
for (const id of Object.keys(tasks)) console.log(id, tasksBehind(id));
~~~

~~~text الناتج
$ node plan3.js loop.json; echo "exit $?"
loop.json has a loop: design > photos > design
exit 1
$ node plan3.js tasks.json
launch 1
site 2
photos 3
logo 3
print 5
~~~

ومعاها هدية: [[plan.js]] على الملف **السليم** كان بيقول [[print 8]]، والملف كله فيه ٥ مهام. [[launch]] و [[site]] كانوا بيتعدّوا كل مرة نوصلهم من طريق. نفس السبب اللي علّقه في ملف، كان بيغلّطه في سكوت في ملف تاني.

**حل مرفوض:** الباب لوحده. الملف [[loop.json]] اتحفظ من النسخة القديمة، وهيفضل يعلّق البرنامج عند كل واحد عنده ملف زيه.

---

## الحالة ٢: خلص ومخرجش

~~~js job.js
const http = require("node:http");

const server = http.createServer((req, res) => res.end("ok"));
const cleaner = setInterval(() => {}, 60_000);   // the app cleans old sessions every minute

server.listen(0, async () => {
  const res = await fetch($__bthttp://127.0.0.1:$__{server.address().port}/$__bt);
  console.log("all steps passed:", await res.text());
  server.close();
  if (process.env.WHO) setTimeout(() => console.log("still open:", process.getActiveResourcesInfo()), 500).unref?.();
  if (process.env.FIX) clearInterval(cleaner);
});
~~~

~~~text timeout 8 node job.js; echo "exit $?"
all steps passed: ok
exit 124
~~~

كل الخطوات عدّت، والسيرفر اتقفل، والعملية قاعدة. الـ CPU صفر. نسأل Node نفسه «مين ماسكك؟»:

~~~text WHO=1 timeout 8 node job.js
all steps passed: ok
still open: [ 'Timeout' ]
~~~

[[process.getActiveResourcesInfo()]] بترجّع أنواع الحاجات المفتوحة. لو شغّلتها في ترمنال عادي من غير أنبوبة هتلاقي معاها [[TTYWrap]]: دي الشاشة نفسها، ومبتمسكش العملية، فسيبها. [[Timeout]] = مؤقّت، ودوّرنا على [[setInterval]] في الكود: تنضيف الجلسات كل دقيقة. و [[server.close()]] ملهاش دعوة بيه.

~~~text FIX=1 timeout 8 node job.js
all steps passed: ok
exit 0
~~~

[[clearInterval(cleaner)]] في الآخر، أو [[cleaner.unref()]] من الأول («متستناش المؤقّت ده لو مفيش غيره»). و [[process.exit(0)]] مقبول في آخر سكربت اختبار، بس بعد ما تعرف مين المفتوح، مش بدل ما تعرف.

---

## الحالة ٣: شغّال، والخرج محبوس

[[work | grep step]]، ومفيش ولا سطر. البرنامج واقف؟

~~~bash buffer.sh
work() { for i in 1 2 3; do echo "step $i"; sleep 1; done; }
stamp() { start=$(date +%s); while read -r line; do echo "after $(( $(date +%s) - start ))s: $line"; done; }

echo "grep:";                 work | grep step | stamp
echo "grep --line-buffered:"; work | grep --line-buffered step | stamp
~~~

~~~text bash buffer.sh
grep:
after 3s: step 1
after 3s: step 2
after 3s: step 3
grep --line-buffered:
after 1s: step 1
after 2s: step 2
after 3s: step 3
~~~

نفس الشغل. [[grep]] لما بيكتب في أنبوبة بيجمّع الخرج في مخزن (حوالي ٤ كيلو) ويبعته مرة واحدة، عشان السرعة. فشغل نص ساعة بيطلع كله في الآخر، وشكله واقف.

[[--line-buffered]] بيبعت كل سطر لوحده. والأضمن مع الشغل الطويل: اكتب في ملف ([[node job.js > job.log 2>&1]]) واتفرّج بـ [[tail -f job.log]] من ترمنال تاني.

---

## الترتيب

| اسأل | بالأمر | لو آه |
|---|---|---|
| الخرج معدّي على أنبوبة؟ | شيل [[grep]] و [[head]] وشغّله | كان محبوس |
| كل خطوة ليها «بعد»؟ | سطور [[start]] و [[done]] | خلص. مين ماسكه؟ [[getActiveResourcesInfo]] |
| المعالج شغّال؟ | [[top]]، أو Task Manager | بيلف. دوّر على شرط الوقوف |
| غير كده | | مستني. مين المفروض يرد؟ وفين الـ timeout؟ |

قسناهم على البرنامجين اللي فوق وهما «واقفين»: [[plan.js]] خد ٣٫٤٥ ثانية معالج في ٣٫٥ ثانية، وبرنامج فيه [[setInterval]] بس خد أقل من عُشر ثانية، وده وقت قيامه.`,
          lines: [
            R`متستناش: اقفله بعد ٥ ثواني. [[124]] = [[timeout]] هو اللي قفله.`,
            R`نفس التشغيلة بسطر قبل كل خطوة وسطر بعدها. آخر [[start]] من غير [[done]] هو المكان.`,
            R`افحص الداتا نفسها: فيها حلقة؟ وبتطبعها بالاسم.`,
            R`لو كله خلص والعملية قاعدة: اسأل Node إيه اللي لسه مفتوح.`,
            R`لو الخرج هو اللي محبوس: [[grep]] يبعت كل سطر أول ما ييجي. ([[work]] هنا مكان أمرك انت.)`,
          ],
          sol: R`في أغلب السكربتات اللي بتكلّم شبكة بيطلع طلب من غير حد للوقت. التمرين الأول عليه.

اتشغّل على Node 24.22 في Git Bash على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سيرفر بيقبل الاتصال ومبيردّش أبدًا. أنهي واحدة من التلاتة هتقف بعد نص ثانية: [[fetch(url)]]، ولا [[fetch(url, { timeout: 500 })]]، ولا [[fetch(url, { signal: AbortSignal.timeout(500) })]]؟`, done: R`جرّبت التلاتة، واحدة بس وقفت، واسم الـ error قدامك.`, sol: R`~~~js silent.js
const net = require("node:net");
const { setTimeout: sleep } = require("node:timers/promises");

// accepts the connection and never says a word
const server = net.createServer(() => {}).listen(0, async () => {
  const url = $__bthttp://127.0.0.1:$__{server.address().port}/$__bt;
  const tries = { "fetch(url)": {}, "{ timeout: 500 }": { timeout: 500 }, "AbortSignal.timeout(500)": { signal: AbortSignal.timeout(500) } };

  await Promise.all(Object.entries(tries).map(async ([name, options]) => {
    const start = performance.now();
    const answer = fetch(url, options).then(() => "answered", (e) => $__bt$__{e.name}: $__{e.message}$__bt);
    const result = await Promise.race([answer, sleep(3000, "still waiting")]);
    console.log(name.padEnd(25), $__bt$__{((performance.now() - start) / 1000).toFixed(1)}s$__bt, result);
  }));
  process.exit(0);
});
~~~

~~~text node silent.js
AbortSignal.timeout(500)  0.4s TimeoutError: The operation was aborted due to timeout
fetch(url)                3.1s still waiting
{ timeout: 500 }          3.0s still waiting
~~~

[[{ timeout: 500 }]] مش اختيار موجود في [[fetch]]، و JavaScript مبتشتكيش من مفتاح زيادة في object. فالكود شكله محمي، ومش محمي. الاختيار ده موجود في مكتبات تانية ([[axios]]، و [[node-fetch]] نسخة ٢)، وكده بيتنقل بالنسخ من مشروع لمشروع.

الأوحش من غياب الحماية حماية محدش جرّبها. سيرفر صامت زي ده ١٠ سطور، وبيقولك الحقيقة في ٣ ثواني.` },
            { lvl: 'تطبيق', t: R`**ابني فحص قبل الفتح:** ملف أقسام متجر: كل قسم ليه [[parent]]. حد عدّل في الداتابيز بإيده وعمل قسم أبوه ابنه. اكتب [[breadcrumb(id)]] بترجّع المسار ([[الرئيسية > ملابس > قمصان]])، ومتعلّقش أبدًا، وتقول في الـ error مين اللي بيلف.`, done: R`المسار السليم بيطلع، والبايظ بيرمي error فيه الحلقة، والسكربت خلص.`, sol: R`~~~js crumbs.js
const cats = {
  1: { name: "الرئيسية", parent: null },
  2: { name: "ملابس", parent: 1 },
  3: { name: "قمصان", parent: 2 },
  4: { name: "شتوي", parent: 5 },
  5: { name: "جواكت", parent: 4 },
};

function breadcrumb(id) {
  const way = [];
  while (id) {
    if (way.includes(id)) throw new Error($__btcategory loop: $__{[...way.slice(way.indexOf(id)), id].join(" > ")}$__bt);
    way.push(id);
    id = cats[id].parent;
  }
  return way.reverse().map((i) => cats[i].name).join(" > ");
}
for (const id of [3, 4]) {
  try { console.log(id, breadcrumb(id)); } catch (e) { console.log(id, "ERROR", e.message); }
}
~~~

~~~text node crumbs.js
3 الرئيسية > ملابس > قمصان
4 ERROR category loop: 4 > 5 > 4
~~~

[[while (id)]] لوحدها بتثق في الداتا. [[way.includes(id)]] بتسأل قبل كل خطوة «عدّيت من هنا؟».

حل أبسط ناس بتكتبه: [[for (let i = 0; i < 100; i++)]]. بيقف فعلًا، بس بيرجّع مسار فيه ١٠٠ قسم مكرر كإنه سليم. الوقوف لوحده مش كفاية، لازم يقول إن فيه مشكلة.

ولو الداتا في Postgres: نفس الفخ في [[WITH RECURSIVE]]، والحل هناك [[CYCLE id SET is_cycle USING path]].` },
            { lvl: 'تحدي', t: R`**مين ماسك العملية؟** اكتب [[who.js]] بيقوم سيرفر، و [[setInterval]]، و [[setTimeout]] لبكرة. اقفلهم واحد واحد، واطبع [[getActiveResourcesInfo()]] بعد كل قفلة. وفي الآخر العملية لازم تخرج لوحدها من غير [[process.exit]]. وجرّب [[unref]] على واحد فيهم: بيختفي من القايمة؟`, done: R`القايمة فضيت خطوة خطوة، والأمر خرج بـ 0 لوحده.`, sol: R`~~~js who.js
const http = require("node:http");
const { setImmediate: nextRound } = require("node:timers/promises");
const show = (what) => console.log(what.padEnd(16), process.getActiveResourcesInfo().filter((r) => !/TTY|Pipe|File/.test(r)));

const server = http.createServer().listen(0, async () => {
  const often = setInterval(() => {}, 60_000);
  const tomorrow = setTimeout(() => {}, 86_400_000);
  show("all open");
  server.close();
  show("close() called");
  await nextRound(); await nextRound();
  show("two rounds later");
  clearInterval(often); show("interval cleared");
  tomorrow.unref(); show("timeout unref");
});
process.on("exit", (code) => console.log("left by itself, exit", code));
~~~

~~~text node who.js
all open         [ 'TCPServerWrap', 'Timeout', 'Timeout' ]
close() called   [ 'TCPServerWrap', 'Timeout', 'Timeout' ]
two rounds later [ 'Timeout', 'Timeout' ]
interval cleared [ 'Timeout' ]
timeout unref    []
left by itself, exit 0
~~~

[[close() called]] لسه فيها السيرفر: [[server.close()]] طلب، والقفل بيتم في لفّة تانية من الـ event loop. [[nextRound()]] بتستنى لفّة، وبعد اتنين اختفى من القايمة.

القايمة أنواع مش أسامي: [[Timeout]] ممكن يكون أي مؤقّت في المشروع أو في مكتبة. فبتستخدمها عشان تعرف **نوع** اللي تدوّر عليه، وبعدها [[grep -rn "setInterval" src]].

[[unref()]] مبيوقّفش المؤقّت: بيقول لـ Node «متفضلش عايش عشانه». مناسب للتنضيف الدوري، وغلط لشغل لازم يحصل، لأن العملية ممكن تخرج قبله.` },
          ],
          ref: [
            { t: "Node.js: process.getActiveResourcesInfo()", url: "https://nodejs.org/api/process.html" },
            { t: "timeout(1)", url: "https://man7.org/linux/man-pages/man1/timeout.1.html" },
            { t: "MDN: AbortSignal.timeout()", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static" },
            { t: "PostgreSQL: WITH queries, cycle detection", url: "https://www.postgresql.org/docs/current/queries-with.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`printf 'const n={a:"b",b:"a"};let i="a";require("fs").writeSync(1,"start a\\n");while(i)i=n[i];console.log("done a")' > loop.js
timeout 2 node loop.js; echo "loop: exit $?"
printf 'const t=setInterval(()=>{},1000);setTimeout(()=>{console.log("open:",process.getActiveResourcesInfo().join());if(process.env.FIX)clearInterval(t)},100)' > job.js
timeout 3 node job.js; echo "open timer: exit $?"
FIX=1 timeout 3 node job.js; echo "closed: exit $?"`, expect: [R`start a`, R`loop: exit 124`, R`open: Timeout`, R`open timer: exit 124`, R`closed: exit 0`] },
          ],
        },
      ]
    },
]);
