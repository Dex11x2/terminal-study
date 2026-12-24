// تكملة تاب ai: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ai/01.js (شرح حقول الدرس في أوله)
MORE("ai", [
    {
      t: "كلام مسموع لنص بأوقاته",
      l: 2,
      n: "ناتج أداة تحويل الكلام لنص: تطابقه بنص عندك، وتقطع التسجيل، وتقيس قبل ما تصدّق",
      projects: [
        { lvl: 'صغير', t: R`ملف ترجمة SRT من أوقات الكلمات`, what: R`[[toSrt(cues(words))]]: من قايمة كلمات بأوقاتها لملف ترجمة تفتحه مع أي فيديو. السطر بيتقطع عند نهاية الجملة، أو السكتة، أو لما يطول. أوقات الكلمات مخترعة بنفس شكل اللي أدوات الكلام بترجّعه، فمش محتاج أي نموذج. من درس «محاذاة نص بكلام مسموع».`, done: R`كل الكلام موجود بترتيبه، ومفيش سطرين على الشاشة في نفس الوقت، ومفيش سطر أطول من ٤٢ حرف، ووقت زي 59.9996 بيتكتب دقيقة مش [[00:00:59,1000]].`, sol: R`**هتشوف إيه:** ٢٤ كلمة بقوا أربع سطور ترجمة، وفي الآخر تلات اختبارات.

~~~js srt.mjs
import assert from "node:assert/strict";
const words = [                                              // invented times, in the shape the speech tools give: seconds
  ["Water", 0.42, 0.8], ["the", 0.8, 0.92], ["plants", 0.92, 1.4], ["before", 1.44, 1.9], ["the", 1.9, 2.0], ["sun", 2.0, 2.35], ["gets", 2.35, 2.6], ["hot.", 2.6, 3.1],
  ["Then", 3.3, 3.6], ["close", 3.6, 3.95], ["the", 3.95, 4.05], ["gate,", 4.05, 4.5], ["and", 5.7, 5.9], ["leave", 5.9, 6.2], ["the", 6.2, 6.3], ["key", 6.3, 6.6], ["under", 6.6, 6.9], ["the", 6.9, 7.0], ["blue", 7.0, 7.3], ["pot", 7.3, 7.6], ["near", 7.6, 7.9], ["the", 7.9, 8.0], ["old", 8.0, 8.2], ["door.", 8.2, 8.9996],
].map(([text, start, end]) => ({ text, start, end }));

export function time(seconds) {
  const ms = Math.round(seconds * 1000), two = n => String(n).padStart(2, "0");      // round once, then only whole numbers
  return two(Math.floor(ms / 3600000)) + ":" + two(Math.floor(ms / 60000) % 60) + ":" + two(Math.floor(ms / 1000) % 60) + "," + String(ms % 1000).padStart(3, "0");
}
export function cues(words, { chars = 42, pause = 0.7, longest = 6 } = {}) {
  const list = [];
  let now = null;
  for (const w of words) {
    const last = now?.at(-1);
    const full = now && (now.map(x => x.text).join(" ") + " " + w.text).length > chars;
    if (!now || full || w.start - last.end > pause || w.end - now[0].start > longest || /[.!?؟]$/.test(last.text)) list.push(now = []);
    now.push(w);
  }
  return list.map(c => ({ start: c[0].start, end: c.at(-1).end, text: c.map(w => w.text).join(" ") }));
}
export const toSrt = list => list.map((c, i) => i + 1 + "\n" + time(c.start) + " --> " + time(c.end) + "\n" + c.text + "\n").join("\n");

const list = cues(words);
console.log(toSrt(list));
assert.equal(list.map(c => c.text).join(" "), words.map(w => w.text).join(" "));
assert.ok(list.every((c, i) => c.end > c.start && (i === 0 || c.start >= list[i - 1].end)));
assert.equal(time(59.9996), "00:01:00,000");
assert.equal(time(3725.04), "01:02:05,040");
console.log("no word lost, no two lines at the same time, times are right");
~~~

~~~text الناتج: node srt.mjs
1
00:00:00,420 --> 00:00:03,100
Water the plants before the sun gets hot.

2
00:00:03,300 --> 00:00:04,500
Then close the gate,

3
00:00:05,700 --> 00:00:07,900
and leave the key under the blue pot near

4
00:00:07,900 --> 00:00:09,000
the old door.

no word lost, no two lines at the same time, times are right
~~~

**ليه اتقطع هنا؟**

- بعد [[hot.]] و [[door.]]: نهاية جملة ([[/[.!?؟]$/]]).
- بعد [[gate,]]: سكتة ١.٢ ثانية. القارئ بيحس إن السطر خلص مع صوت المتكلم.
- بعد [[near]]: لو ضفنا [[the]] السطر هيعدّي ٤٢ حرف. ده رقم شايع لسطر الترجمة الواحد، وغيّره براحتك.

**كل حتة بتعمل إيه:**

- [[time]]: بنقرّب **مرة واحدة** لأقرب مللي ثانية، وبعدها كل حاجة أرقام صحيحة. لو قسمت الأول وقرّبت الكسر لوحده، 59.9996 بتطلع [[59,1000]]، والمشغّل يرفض الملف أو يعرض السطر غلط.
- صيغة SRT بتطلب **فاصلة** قبل المللي ثانية مش نقطة، وسطر فاضي بين كل ترجمة والتانية. و WebVTT (بتاع المتصفح) بالنقطة، وأوله سطر [[WEBVTT]].
- وقت السطر هو بداية أول كلمة ونهاية آخر كلمة، مش بيتوزّع بالتساوي. عشان كده السطر بيختفي في السكتة.

**حد معروف:** السطر الأخير تلات كلمات بس، وده شكله وحش. إصلاحه إنك توزّع الجملة على سطرين متقاربين بدل ما تملى الأول للآخر، وده تمرين حلو بعد ما تخلّص.` },
        { lvl: 'صغير', t: R`كام كلمة في المية غلط؟ (word error rate)`, what: R`عندك النص الصح، ونص طلع من أداة تحويل كلام. [[compare(right, heard)]] بترجّع نسبة الغلط **وقايمة الأغلاط نفسها**: كلمة اتغيّرت، أو ناقصة، أو زيادة. بيها تختار بين أداتين على تسجيلاتك انت بدل ما تصدّق أرقام الإعلانات. من درس «محاذاة نص بكلام مسموع».`, done: R`الحروف الكبيرة والعلامات مبتتحسبش غلط، والقايمة بتقول أنهي كلمة، ونص فاضي بيدّي ١٠٠٪، ولما تجمع كذا نص بتقسم **كل الأغلاط على كل الكلمات**.`, sol: R`**هتشوف إيه:** تلات أدوات (نصوص مخترعة) على نفس الجملة، وبعدين الفرق بين طريقتين لحساب المتوسط.

~~~js wer.mjs
import assert from "node:assert/strict";
export const clean = text => text.toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, " ").split(/\s+/).filter(Boolean);

export function compare(right, heard) {
  const a = clean(right), b = clean(heard), cost = [];
  for (let i = 0; i <= a.length; i++) {
    cost.push([]);
    for (let j = 0; j <= b.length; j++)
      cost[i][j] = i === 0 ? j : j === 0 ? i : Math.min(cost[i - 1][j] + 1, cost[i][j - 1] + 1, cost[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  const changes = [];
  for (let i = a.length, j = b.length; i || j;) {              // walk back from the corner and write down every step
    if (i && j && cost[i][j] === cost[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      i--; j--;
      if (a[i] !== b[j]) changes.unshift("changed " + a[i] + " -> " + b[j]);
    } else if (i && cost[i][j] === cost[i - 1][j] + 1) changes.unshift("missing " + a[--i]);
    else changes.unshift("extra " + b[--j]);
  }
  return { words: a.length, changes, rate: changes.length / Math.max(1, a.length) };
}
const percent = n => (n * 100).toFixed(1) + "%";

const right = "Meet me at the north gate at seven, and bring the two small boxes.";
const tools = {
  "tool one": "meet me at the north gate at seven and bring the two small boxes",
  "tool two": "Meet me at north gate at eleven and bring the two small foxes",
  "tool three": "meet me at the north gate at seven and and bring the to small box is thank you",
};
for (const [name, heard] of Object.entries(tools)) {
  const { changes, rate } = compare(right, heard);
  console.log(name.padEnd(11), percent(rate).padStart(6), "|", changes.join(", ") || "all right");
}
const texts = [[right, tools["tool two"]], ["Yes.", "yet"], ["Close the shed.", "close the shed"]].map(([a, b]) => compare(a, b));
const errors = texts.reduce((n, t) => n + t.changes.length, 0), total = texts.reduce((n, t) => n + t.words, 0);
console.log("average of the rates:", percent(texts.reduce((n, t) => n + t.rate, 0) / texts.length), "| all errors / all words:", percent(errors / total));

assert.equal(compare("a b c", "a b c").rate, 0);
assert.deepEqual(compare("a b c", "").changes, ["missing a", "missing b", "missing c"]);
assert.deepEqual(compare("a", "x a y").changes, ["extra x", "extra y"]);
assert.ok(compare("a", "x y z").rate > 1);
~~~

~~~text الناتج: node wer.mjs
tool one      0.0% | all right
tool two     21.4% | missing the, changed seven -> eleven, changed boxes -> foxes
tool three   42.9% | extra and, changed two -> to, extra box, extra is, extra thank, changed boxes -> you
average of the rates: 40.5% | all errors / all words: 22.2%
~~~

**اقرا الناتج:**

- «أداة اتنين» غلطت في ٣ كلمات من ١٤. بس [[seven -> eleven]] غيّرت الميعاد، و [[missing the]] مغيّرتش حاجة. النسبة بتساويهم ببعض، عشان كده القايمة أهم من الرقم.
- «أداة تلاتة» آخرها [[thank you]] محدش قالها. دي حاجة معروفة في أدوات الكلام: بتخترع كلام في السكوت. والقايمة كتبتها [[extra thank]] و [[boxes -> you]]: فيه كذا طريق بنفس عدد الأغلاط، والرجوع بياخد واحد منهم. العدد مظبوط، والتفصيلة ممكن تتقري بأكتر من شكل.
- **آخر سطر فخ حقيقي:** متوسط النسب ٤٠٪ والرقم الصح ٢٢٪. نص من كلمة واحدة غلط بـ ١٠٠٪، ودخل المتوسط بنفس وزن جملة فيها ١٤ كلمة.

**كل حتة بتعمل إيه:**

- نفس جدول Levenshtein اللي في الدرس، بس الخانة **كلمة** مش حرف.
- [[clean]] بـ [[\p{L}]]: أي حرف في أي لغة، فبيشتغل على العربي كمان. في العربي زوّد عليها توحيد «أ إ آ» وشيل التشكيل، وإلا هتعدّ «احمد» و «أحمد» غلطة.
- الرجوع من الركن: كل خانة جت من واحدة من تلاتة، فبنمشي بالعكس ونكتب الخطوة. من غيره عندك رقم ومش عارف تصلّح إيه.
- النسبة ممكن تعدّي ١٠٠٪ لو الأداة زوّدت كلام أكتر من الأصل. ده صح، مش bug.

**متنساش:** اكتب النص الصح بإيدك من التسجيل. لو خدته من أداة وصلّحته، هتميل للأداة دي من غير ما تاخد بالك.` },
        { lvl: 'متوسط', t: R`قصّ تسجيل طويل عند السكتات`, what: R`[[node split.mjs long.wav]] بتلاقي السكتات بـ ffmpeg وبتطلّع كل حتة صوت في ملف مترقّم. تنفع لتسجيل فيه إجابات ورا بعض، أو شريط قديم. من درس «محاذاة نص بكلام مسموع».`, done: R`كل صوت طلع في ملف ومفيش ملف فاضي، والسكتة الصغيرة جوه الكلام مبتقصّش، والملفات مفيهاش طقّة في الأول والآخر، وملف مش موجود أو بايظ بيطلّع رسالة وكود غير صفر.`, sol: R`**هتشوف إيه:** هنعمل بـ ffmpeg ملف فيه أربع صفارات بأطوال مختلفة وبينهم سكوت (صفارات بس، مفيش كلام)، ونقصّه، وبعدين نتأكد من كل ملف طلع. الصفارة الرابعة جواها سكتة خُمس ثانية، ولازم تفضل حتة واحدة.

~~~js split.mjs
import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, existsSync, readdirSync } from "node:fs";

function ffmpeg(args) {
  const run = spawnSync("ffmpeg", ["-nostdin", "-hide_banner", ...args], { encoding: "utf8" });
  if (run.error) throw new Error("can not start ffmpeg: " + run.error.message);
  if (run.status !== 0) throw new Error("ffmpeg failed: " + run.stderr.trim().split("\n").at(-1));
  return run.stderr;
}
export function readSilences(log) {
  const list = [];
  for (const [, word, value] of log.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
    if (word === "start") list.push({ start: Math.max(0, Number(value)), end: Infinity });
    else list.at(-1).end = Number(value);
  }
  return list;
}
// parts of sound = what is left between the silences, with a little air around each one
export function parts(silences, seconds, air = 0.1) {
  const list = [];
  let from = 0;
  for (const s of [...silences, { start: seconds, end: seconds }]) {
    if (s.start - from > 0.05) list.push({ from: Math.max(0, from - air), to: Math.min(seconds, s.start + air) });
    from = s.end;
  }
  return list;
}

const [file, folder = "parts", quiet = "-40"] = process.argv.slice(2);
if (!file || !existsSync(file)) { console.error("usage: node split.mjs <file> [folder] [quiet, like -40]"); process.exit(2); }
const log = ffmpeg(["-i", file, "-af", "silencedetect=noise=" + quiet + "dB:d=0.4", "-f", "null", "-"]);
const [, h, m, s] = log.match(/Duration: (\d+):(\d+):([\d.]+)/), seconds = h * 3600 + m * 60 + Number(s);
const list = parts(readSilences(log), seconds);
mkdirSync(folder, { recursive: true });
for (const name of readdirSync(folder)) if (/^\d+\.wav$/.test(name)) rmSync(folder + "/" + name);      // only our own old parts
list.forEach((p, i) => {
  const out = folder + "/" + String(i + 1).padStart(2, "0") + ".wav", long = p.to - p.from;
  ffmpeg(["-v", "error", "-y", "-ss", String(p.from), "-t", String(long), "-i", file, "-af", "afade=t=in:d=0.01,afade=t=out:st=" + (long - 0.02).toFixed(3) + ":d=0.02", out]);
  console.log(out, p.from.toFixed(2).padStart(6), "->", p.to.toFixed(2).padStart(6), " ", long.toFixed(2), "s");
});
console.log(list.length + " parts from " + seconds + " s");
~~~

~~~text اعمل ملف التجربة وقصّه
$ ffmpeg -nostdin -v error -y -f lavfi -i "aevalsrc='0.3*sin(2*PI*(300+100*floor(t/3))*t)*(lt(mod(t,3),0.8+0.3*floor(t/3))+between(t,10.9,11.4))':s=16000:d=12" long.wav
$ node split.mjs long.wav
parts/01.wav   0.00 ->   0.90   0.90 s
parts/02.wav   2.90 ->   4.20   1.30 s
parts/03.wav   5.90 ->   7.50   1.60 s
parts/04.wav   8.90 ->  11.50   2.60 s
4 parts from 12 s
~~~

~~~text اتأكد: أعلى صوت وعدد العيّنات في كل ملف
$ for f in parts/*.wav; do echo "$f $(ffmpeg -nostdin -v error -i $f -f s16le - | wc -c) bytes, $(ffmpeg -nostdin -hide_banner -i $f -af volumedetect -f null - 2>&1 | grep -o 'max_volume.*')"; done
parts/01.wav 28800 bytes, max_volume: -10.5 dB
parts/02.wav 41598 bytes, max_volume: -10.5 dB
parts/03.wav 51198 bytes, max_volume: -10.5 dB
parts/04.wav 83198 bytes, max_volume: -10.5 dB
~~~

~~~text الغلط: ملف مش موجود، وملف مش صوت
$ node split.mjs nothing.wav; echo "exit $?"
usage: node split.mjs <file> [folder] [quiet, like -40]
exit 2
$ echo hello > bad.wav
$ node split.mjs bad.wav 2>&1 | grep "Error:"
Error: ffmpeg failed: Error opening input files: Invalid data found when processing input
$ node split.mjs bad.wav 2>/dev/null; echo "exit $?"
exit 1
~~~

**كل حتة بتعمل إيه:**

- [[spawnSync]] بقايمة arguments مش سطر واحد: اسم ملف فيه مسافة أو علامة [[&]] مبيعملش مشكلة، ومحدش يقدر يحقن أمر من اسم ملف.
- [[-nostdin]]: ffmpeg بيقرا من الكيبورد وهو شغال. جوه script أو loop ده بيخليه يعلّق أو ياكل باقي الدخل.
- [[silencedetect]] بيكتب على **stderr**، فبنقرا [[run.stderr]]. و [[d=0.4]]: أي سكتة أقصر من كده جوه الكلام وبنسيبها.
- [[readSilences]]: بداية من غير نهاية ممكنة لو الملف خلص وهو ساكت، فالنهاية [[Infinity]] لحد ما نلاقيها.
- [[parts]] بتقلب السكتات: الصوت هو اللي بينهم. و [[air]] بيسيب عُشر ثانية قبل وبعد، لأن أول الحرف بيبدأ أهدى من ٤٠- dB وكان هيتقصّ.
- قبل ما نكتب بنمسح **قطعنا القديمة بس** ([[01.wav]] وأخواتها)، عشان لو القصّ الجديد طلع أقل ميفضلش ملف من المرة اللي فاتت. مسح الفولدر كله أسهل في الكتابة، بس لو حد كتب [[node split.mjs long.wav .]] هيمسح كل حاجة جنبه.
- [[afade]] ١٠ مللي ثانية في الأول و ٢٠ في الآخر: القطع المفاجئ جوه موجة بيطلّع طقّة.

**على Windows:** أمر [[ffmpeg]] الأول و [[split.mjs]] بيشتغلوا في PowerShell زي ما هم. لفّة التأكد ([[for … do]]) و [[grep]] من Git Bash.

**لو القصّ طلع غلط:** كل الملف حتة واحدة = التسجيل فيه وش (دوشة) أعلى من ٤٠- dB، فجرّب [[-30]] في تالت argument. وحتت كتير صغيرة = العكس، أو زوّد [[d]]. واعرف مستوى الوش بـ [[volumedetect]] على ثانية ساكتة.

**الفرق عن الدرس:** هنا مش عارفين كل ملف فيه إيه، بس مرتّبين. لو محتاج «الملف ده هو الجملة رقم ٧»، ده مشروع «من تسجيل واحد لقطعة لكل جملة» تحت.` },
        { lvl: 'متوسط', t: R`كشف البنك قدام الفواتير`, what: R`عندك فواتير، وكشف حساب من البنك أسماؤه مقطوعة ومكتوبة على مزاجه. اكتب أداة تقول: دي اتدفعت، ودي لأ، ودي **اسأل عنها**. نفس فكرة الدرس على حاجة تانية خالص: قايمتين مش متطابقين، وتشابه، وحد أدنى، وتقرير بيقول «مش متأكد».`, done: R`المبلغ لازم يتطابق بالقرش مهما الاسم قريب، وكل سطر بنك بيروح لفاتورة واحدة بس، واحتمالين قريبين بيطلعوا سؤال مش تخمين، وكل فاتورة ظهرت في التقرير مرة واحدة.`, sol: R`**هتشوف إيه:** ست فواتير وست سطور بنك (بيانات مخترعة): تلاتة واضحين، وسطر ممكن يكون لفاتورتين، وتحويل فرقه ٤٥ قرش بسبب رقمين اتقلبوا، ورسوم ماكينة.

~~~js match.mjs
// invented data. Amounts are in piastres
const invoices = [
  { id: "F-101", name: "Nile Paper Supplies", amount: 125000, date: "2030-03-01" },
  { id: "F-102", name: "Blue Door Bakery", amount: 48000, date: "2030-03-03" },
  { id: "F-103", name: "Hany Workshop", amount: 48000, date: "2030-03-04" },
  { id: "F-104", name: "Green Yard", amount: 90050, date: "2030-03-10" },
  { id: "F-105", name: "Sara Prints", amount: 30000, date: "2030-03-12" },
  { id: "F-106", name: "Sara Prints", amount: 30000, date: "2030-03-13" },
];
const bank = [
  { line: 1, text: "TRF NILE PAPER SUPPL", amount: 125000, date: "2030-03-04" },
  { line: 2, text: "HANY WORKSHP REF 77", amount: 48000, date: "2030-03-05" },
  { line: 3, text: "BLUE DOOR BKRY", amount: 48000, date: "2030-03-05" },
  { line: 4, text: "GREEN YARD", amount: 90005, date: "2030-03-11" },
  { line: 5, text: "SARA PRINTS", amount: 30000, date: "2030-03-14" },
  { line: 6, text: "ATM FEE", amount: 500, date: "2030-03-14" },
];
const words = text => text.toLowerCase().match(/[a-z]{3,}/g) ?? [];
function likeWord(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
// how much of the invoice's name is in the bank's text: 0 to 1. The bank adds and cuts words
const likeName = (name, text) => {
  const found = words(text), own = words(name);
  return found.length ? own.reduce((sum, w) => sum + Math.max(...found.map(f => likeWord(w, f))), 0) / own.length : 0;
};
const days = (a, b) => (Date.parse(b) - Date.parse(a)) / 86400000;

export function match(invoices, bank, { early = 1, late = 10, least = 0.6, clear = 0.1 } = {}) {
  const pairs = [];
  for (const inv of invoices) for (const pay of bank) {
    const gap = days(inv.date, pay.date);
    if (inv.amount !== pay.amount || gap < -early || gap > late) continue;       // the money must be exact, always
    const name = likeName(inv.name, pay.text);
    if (name >= least) pairs.push({ inv, pay, score: name - Math.abs(gap) / 100 });
  }
  pairs.sort((a, b) => b.score - a.score);
  const sure = [], ask = [], used = new Set();
  for (const p of pairs) {
    if (used.has(p.inv) || used.has(p.pay)) continue;
    const others = pairs.filter(o => o !== p && !used.has(o.inv) && !used.has(o.pay) && (o.inv === p.inv || o.pay === p.pay) && p.score - o.score < clear);
    if (others.length) { ask.push({ pay: p.pay, choices: [p, ...others].map(o => o.inv.id) }); for (const o of [p, ...others]) { used.add(o.inv); used.add(o.pay); } }
    else { sure.push(p); used.add(p.inv); used.add(p.pay); }
  }
  return { sure, ask, unpaid: invoices.filter(i => !used.has(i)), unknown: bank.filter(b => !used.has(b)) };
}

const r = match(invoices, bank);
for (const p of r.sure) console.log("paid   ", p.inv.id, "<- line", p.pay.line, " ", p.score.toFixed(2), p.pay.text);
for (const a of r.ask) console.log("ASK     line", a.pay.line, "is one of", a.choices.join(" or "));
for (const i of r.unpaid) console.log("unpaid ", i.id, i.name);
for (const b of r.unknown) {
  const near = r.unpaid.find(i => likeName(i.name, b.text) > 0.8);
  console.log("unknown line", b.line, b.text, near ? "| looks like " + near.id + " but the amount is off by " + Math.abs(near.amount - b.amount) / 100 : "");
}
const count = r.sure.length + r.unpaid.length + r.ask.reduce((n, a) => n + a.choices.length, 0);
console.log("every invoice is in the report once:", count === invoices.length);
~~~

~~~text الناتج: node match.mjs
paid    F-103 <- line 2   0.93 HANY WORKSHP REF 77
paid    F-102 <- line 3   0.87 BLUE DOOR BKRY
paid    F-101 <- line 1   0.84 TRF NILE PAPER SUPPL
ASK     line 5 is one of F-106 or F-105
unpaid  F-104 Green Yard
unknown line 4 GREEN YARD | looks like F-104 but the amount is off by 0.45
unknown line 6 ATM FEE
every invoice is in the report once: true
~~~

**اقرا السطور المهمة:**

- سطر ٢ وسطر ٣ نفس المبلغ ونفس اليوم. الاسم بس هو اللي فرّقهم، رغم إن البنك كاتب [[WORKSHP]] و [[BKRY]].
- سطر ٥: فاتورتين لنفس الشركة بنفس المبلغ وبينهم يوم. مفيش معلومة تفرّق، فالأداة بتسأل. **دي أهم سطر في المشروع:** أداة بتخمّن هنا هتقفل فاتورة غلط ومحدش هياخد باله.
- سطر ٤: الاسم مظبوط والمبلغ 900.05 بدل 900.50. متحسبتش مدفوعة، بس التقرير قال «شبه F-104» فالمحاسب عارف يبص فين.

**كل حتة بتعمل إيه:**

- **الشروط القاطعة قبل التشابه:** المبلغ والمدة. التشابه بيرتّب اللي عدّى بس. لو دخّلت فرق المبلغ في الدرجة، اسم متطابق هيعوّض فلوس ناقصة.
- [[likeName]]: لكل كلمة في اسم **الفاتورة**، أقرب كلمة في نص البنك، وناخد المتوسط. كلام البنك الزيادة ([[TRF]] و [[REF 77]]) مبينزّلش الدرجة.
- [[Math.abs(gap) / 100]]: اليوم بيفرق بواحد من المية، فالتاريخ بيرجّح بين اتنين شبه بعض، ومبيغلبش الاسم.
- الترتيب من الأعلى للأقل وبعدين الاختيار: الزوج الأوضح بيتحجز الأول. ومفيش هنا ترتيب للقايمتين زي النص والمسموع، فمحاذاة الدرس (اللي بتمشي لقدام بس) متنفعش.
- [[clear = 0.1]]: لو تاني أحسن اختيار أقل من الأول بأقل من كده، اسأل.
- آخر سطر فحص للأداة نفسها: مفيش فاتورة وقعت في النص.

**حدود النسخة:** دفعة واحدة لفاتورتين، أو فاتورة على دفعتين، بيطلعوا «مش معروف». والأسماء العربي محتاجة تغيير [[/[a-z]{3,}/]] لـ [[/\p{L}{3,}/gu]].` },
        { lvl: 'كبير', t: R`من تسجيل واحد لقطعة لكل جملة`, what: R`فولدر فيه [[script.txt]] (الجمل المطلوبة)، و [[heard.json]] (الكلمات بأوقاتها من أداة تحويل كلام)، و [[audio.wav]]. الأداة بتطلّع ملف لكل جملة، وتقرير، وبتقول أنهي جملة ناقصة وأنهي محتاجة ودانك، وبتقبل تصليح بإيدك. المشروع ده هو الدرس كله من أوله لآخره.`, done: R`الكلمات الغلط مبتحرّكش القصّ، والجملة المنسية بتطلع «ناقصة» واللي حواليها سليم، والبداية المعادة مبتدخلش في أي ملف، والتشغيل التاني مبيعملش ولا ملف من جديد، وتصليح جملة بيعيد ملفها هي بس، وكود الخروج 1 طول ما فيه حاجة محتاجة عين.`, ext: R`زوّد صفحة HTML بتعرض التقرير وزرار تشغيل لكل قطعة، ووحّد مستوى الصوت بـ [[loudnorm]]، وطلّع mp3. ولو عندك أداة تحويل كلام على جهازك، جرّبها على تسجيل بصوتك انت.`, sol: R`**هتشوف إيه:** تسجيل مخترع: كل «كلمة» فيه صفارة، فإحنا عارفين الحقيقة بالظبط من غير صوت حد ولا أي نموذج. فيه أربع مشاكل مزروعة: كلمات مسموعة غلط، وسكتة قصيرة بين جملتين، وجملة اتنسيت، وجملة بدأت مرتين.

~~~text الشكل النهائي: التقرير
$ node make-sample.mjs
words: 30, seconds: 14.08, what was really said and when: [[0.5,1.81],[2.56,4.36],[4.71,6.27],[7.02,7.92],[8.67,10.81],[11.56,13.33]]
$ node clips.mjs garden; echo "exit $?"
  1 ok       100%   0.25-2.13   Open the garden gate.
  2 ok       100%   2.29-4.54   Water the tomato plants first.
  3 ok       100%   4.54-6.59   Then clean the old shed.
  4 missing   17%       -       Do not touch the blue ladder.
  5 ok       100%   8.40-11.13  Put the tools back on the shelf.
  6 ok       100%  11.29-13.65  Lock the door and go home.
heard, but in no line: put@7.05 the@7.34 tools@7.63
made 5, kept 0 | ok 5, fixed 0, check 0, missing 1
exit 1
$ ls garden garden/clips
garden:
audio.wav
clips
heard.json
report.json
script.txt

garden/clips:
001.wav
002.wav
003.wav
005.wav
006.wav
~~~

**شجرة الملفات:**

~~~text clips/
align.mjs         مين بتاع مين: المحاذاة، وحالة كل جملة، ومكان القصّ. حساب بس
audio.mjs         كل كلام مع ffmpeg في مكان واحد
clips.mjs         البرنامج: اقرا، واحسب التقرير، واعمل الناقص، واطبع
make-sample.mjs   بيعمل فولدر garden للتجربة
clips.test.mjs    اختبار align.mjs من غير أي صوت
~~~

ترتيب البناء: [[make-sample.mjs]] الأول (من غير حقيقة معروفة مش هتعرف إنك غلطان)، وبعدين [[align.mjs]] واختبارها، وبعدين التقرير مطبوع من غير قصّ، وآخر حاجة ffmpeg.

~~~js align.mjs
export const clean = text => text.toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, " ").split(/\s+/).filter(Boolean);
function similarity(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
// the lesson's align: pairs [place in the script, place in the recording], always moving forward
export function align(script, heard, least = 0.5) {
  const score = Array.from({ length: script.length + 1 }, () => Array(heard.length + 1).fill(0));
  const like = script.map(s => heard.map(h => similarity(s, h)));
  for (let i = script.length - 1; i >= 0; i--) for (let j = heard.length - 1; j >= 0; j--)
    score[i][j] = Math.max(like[i][j] >= least ? like[i][j] + score[i + 1][j + 1] : 0, score[i + 1][j], score[i][j + 1]);
  const pairs = [];
  for (let i = 0, j = 0; i < script.length && j < heard.length;) {
    if (like[i][j] >= least && score[i][j] === like[i][j] + score[i + 1][j + 1]) pairs.push([i++, j++]);
    else if (score[i][j] === score[i + 1][j]) i++;
    else j++;
  }
  return pairs;
}
// every line of the script -> which heard words belong to it, and how sure we are.
// one small word that matches by luck ("the") is not a line, so under a third means missing
export function place(lines, heard, sure = 0.7) {
  const all = lines.flatMap((text, line) => clean(text).map(word => ({ word, line })));
  const pairs = align(all.map(w => w.word), heard.map(w => clean(w.text)[0] ?? ""));
  return lines.map((text, line) => {
    const mine = pairs.filter(([i]) => all[i].line === line).map(([, j]) => j), share = mine.length / clean(text).length;
    const status = share < 1 / 3 ? "missing" : share < sure ? "check" : "ok";
    return { text, status, share: Math.round(share * 100), first: mine[0], last: mine.at(-1) };
  });
}
// where to cut: the middle of the longest silence between the two words, or null if there is none
export function cutBetween(before, after, silences) {
  const inside = silences.map(s => ({ from: Math.max(s.from, before - 0.05), to: Math.min(s.to, after + 0.05) })).filter(s => s.to - s.from > 0.08);
  if (!inside.length) return null;
  const best = inside.reduce((a, b) => (b.to - b.from > a.to - a.from ? b : a));
  return Math.round((best.from + best.to) / 2 * 1000) / 1000;
}
~~~

~~~js audio.mjs
import { spawnSync } from "node:child_process";
export function ffmpeg(args) {
  const run = spawnSync("ffmpeg", ["-nostdin", "-hide_banner", ...args], { encoding: "utf8" });
  if (run.error) throw new Error("can not start ffmpeg: " + run.error.message);
  if (run.status !== 0) throw new Error("ffmpeg failed: " + run.stderr.trim().split("\n").at(-1));
  return run.stderr;
}
export function listen(file, quiet = -40, shortest = 0.1) {
  const log = ffmpeg(["-i", file, "-af", "silencedetect=noise=" + quiet + "dB:d=" + shortest, "-f", "null", "-"]);
  const [, h, m, s] = log.match(/Duration: (\d+):(\d+):([\d.]+)/), seconds = h * 3600 + m * 60 + Number(s), silences = [];
  for (const [, word, value] of log.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
    if (word === "start") silences.push({ from: Math.max(0, Number(value)), to: seconds });
    else silences.at(-1).to = Number(value);
  }
  return { seconds, silences };
}
export function cut(file, from, to, out) {
  const long = to - from;
  ffmpeg(["-v", "error", "-y", "-ss", String(from), "-t", long.toFixed(3), "-i", file, "-af", "afade=t=in:d=0.01,afade=t=out:st=" + (long - 0.02).toFixed(3) + ":d=0.02", out]);
}
~~~

~~~js clips.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync, unlinkSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { clean, place, cutBetween } from "./align.mjs";
import { listen, cut } from "./audio.mjs";

const folder = process.argv[2];
if (!folder) { console.error("usage: node clips.mjs <folder with script.txt, heard.json, audio.wav>"); process.exit(2); }
const at = name => join(folder, name), json = name => JSON.parse(readFileSync(at(name), "utf8"));
for (const name of ["script.txt", "heard.json", "audio.wav"]) if (!existsSync(at(name))) { console.error("missing file: " + at(name)); process.exit(2); }

const lines = readFileSync(at("script.txt"), "utf8").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
const heard = json("heard.json"), fixes = existsSync(at("fixes.json")) ? json("fixes.json") : {};
const audioHash = createHash("sha256").update(readFileSync(at("audio.wav"))).digest("hex");
const { seconds, silences } = listen(at("audio.wav"));
const placed = place(lines, heard), used = new Set(), AIR = 0.3;             // never more than 0.3 s of silence around a clip

const report = placed.map((p, i) => {
  const row = { n: i + 1, text: p.text, status: p.status, share: p.share + "%" }, fix = fixes[i + 1];
  if (fix) {
    for (let j = 0; j < heard.length; j++) if (heard[j].start >= fix[0] && heard[j].end <= fix[1]) used.add(j);
    return { ...row, status: "fixed", from: fix[0], to: fix[1] };
  }
  if (p.status === "missing") return row;
  for (let j = p.first; j <= p.last; j++) used.add(j);
  const { start } = heard[p.first], { end } = heard[p.last];
  const left = cutBetween(heard[p.first - 1]?.end ?? 0, start, silences), right = cutBetween(end, heard[p.last + 1]?.start ?? seconds, silences);
  const from = Math.max(left ?? start, start - AIR), to = Math.min(right ?? end, end + AIR);
  if (left === null || right === null) return { ...row, status: "check", why: "no silence to cut in", from, to };
  const extra = p.last - p.first + 1 - clean(p.text).length;
  return { ...row, ...(extra > 1 ? { status: "check", why: extra + " extra words inside" } : {}), from, to };
});

// make only what changed: the key is everything the clip depends on. Add 1 to RECIPE when cut() changes
const RECIPE = 1;
mkdirSync(at("clips"), { recursive: true });
const old = existsSync(at("report.json")) ? Object.fromEntries(json("report.json").map(r => [r.file, r.key])) : {};
let made = 0, kept = 0;
for (const row of report) {
  if (row.from === undefined) continue;
  row.file = "clips/" + String(row.n).padStart(3, "0") + ".wav";
  row.key = createHash("sha256").update([RECIPE, audioHash, row.from, row.to].join("|")).digest("hex").slice(0, 16);
  if (old[row.file] === row.key && existsSync(at(row.file))) { kept++; continue; }
  if (!(row.to > row.from)) { row.status = "check"; row.why = "the end is before the start"; delete row.file; delete row.key; continue; }
  cut(at("audio.wav"), row.from, row.to, at(row.file + ".part.wav"));
  renameSync(at(row.file + ".part.wav"), at(row.file));
  made++;
}
const wanted = new Set(report.map(r => r.file));
for (const name of readdirSync(at("clips"))) if (/^\d+\.wav$/.test(name) && !wanted.has("clips/" + name)) unlinkSync(at("clips/" + name));
writeFileSync(at("report.json.tmp"), JSON.stringify(report, null, 2)); renameSync(at("report.json.tmp"), at("report.json"));

for (const r of report) console.log(String(r.n).padStart(3), r.status.padEnd(8), r.share.padStart(4), r.from === undefined ? "      -      " : r.from.toFixed(2).padStart(6) + "-" + r.to.toFixed(2).padEnd(6), r.text, r.why ? "(" + r.why + ")" : "");
const left = heard.filter((w, j) => !used.has(j)).map(w => w.text + "@" + w.start);
if (left.length) console.log("heard, but in no line: " + left.join(" "));
const count = status => report.filter(r => r.status === status).length;
console.log("made " + made + ", kept " + kept + " | ok " + count("ok") + ", fixed " + count("fixed") + ", check " + count("check") + ", missing " + count("missing"));
process.exitCode = count("check") + count("missing") ? 1 : 0;
~~~

~~~js make-sample.mjs
// an invented recording: every spoken word is one beep, so we know the truth. No voice and no speech model
import { writeFileSync, mkdirSync } from "node:fs";
const script = ["Open the garden gate.", "Water the tomato plants first.", "Then clean the old shed.", "Do not touch the blue ladder.", "Put the tools back on the shelf.", "Lock the door and go home."];
// what the reader really said (line 4 was forgotten, line 5 was started twice), and [what the tool wrote] where it was wrong
const said = [["open", "the", "garden", "gate[gates]"], ["water", "the", "tomato[tomorrow]", "plants", "first"], ["then", "clean", "the", "old", "shed[shade]"],
  ["put", "the", "tools"], ["put", "the", "tools", "back", "on", "the", "shelf[self]"], ["lock", "the", "door", "and", "go", "home"]];
const RATE = 16000, heard = [], truth = [], beeps = [];
let t = 0.5;
said.forEach((words, line) => {
  const start = t;
  words.forEach((w, i) => {
    const [, word, wrong] = w.match(/^(\w+)(?:\[(\w+)\])?$/), long = 0.12 + word.length * 0.04;
    beeps.push({ from: t, to: t + long, hz: 220 + 40 * ((line * 3 + i) % 9) });
    heard.push({ text: wrong ?? word, start: +(t + 0.03).toFixed(2), end: +(t + long + 0.02).toFixed(2) });     // the tools are always a little off
    t += long + 0.05;
  });
  truth.push([+start.toFixed(2), +(t - 0.05).toFixed(2)]);
  t += line === 1 ? 0.3 : 0.7;
});
const samples = new Int16Array(Math.round(t * RATE));
for (const b of beeps) for (let i = Math.round(b.from * RATE); i < b.to * RATE; i++) samples[i] = 9000 * Math.sin(2 * Math.PI * b.hz * i / RATE);
const head = Buffer.alloc(44);
head.write("RIFF", 0); head.writeUInt32LE(36 + samples.byteLength, 4); head.write("WAVEfmt ", 8); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22);
head.writeUInt32LE(RATE, 24); head.writeUInt32LE(RATE * 2, 28); head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34); head.write("data", 36); head.writeUInt32LE(samples.byteLength, 40);
mkdirSync("garden", { recursive: true });
writeFileSync("garden/audio.wav", Buffer.concat([head, Buffer.from(samples.buffer)]));
writeFileSync("garden/script.txt", script.join("\n") + "\n");
writeFileSync("garden/heard.json", JSON.stringify(heard));
console.log("words: " + heard.length + ", seconds: " + t.toFixed(2) + ", what was really said and when:", JSON.stringify(truth));
~~~

~~~js clips.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { place, cutBetween } from "./align.mjs";
const spoken = text => text.split(" ").map((text, i) => ({ text, start: i, end: i + 0.8 }));

test("wrong words do not move the lines", () => {
  const p = place(["open the gate", "close the shed"], spoken("open the gates close a shed"));
  assert.deepEqual(p.map(x => [x.status, x.first, x.last]), [["ok", 0, 2], ["check", 3, 5]]);
});
test("a forgotten line is missing and its neighbours stay right", () => {
  const p = place(["one apple", "seven yellow birds", "two pears"], spoken("one apple two pears"));
  assert.deepEqual(p.map(x => x.status), ["ok", "missing", "ok"]);
});
test("nothing heard: every line is missing", () => assert.deepEqual(place(["a b"], []).map(x => x.status), ["missing"]));
test("the cut is inside a silence, or it is null", () => {
  const silences = [{ from: 1, to: 1.1 }, { from: 1.5, to: 2.1 }];
  assert.equal(cutBetween(0.9, 2.2, silences), 1.8);
  assert.equal(cutBetween(1.2, 1.4, silences), null);
});
~~~

~~~text الناتج: مرة تانية، وبعدين تصليح جملة ٦ بإيدك
$ node clips.mjs garden | tail -1
made 0, kept 5 | ok 5, fixed 0, check 0, missing 1
$ echo '{"6":[11.4,13.5]}' > garden/fixes.json
$ node clips.mjs garden | tail -3
  6 fixed    100%  11.40-13.50  Lock the door and go home.
heard, but in no line: put@7.05 the@7.34 tools@7.63
made 1, kept 4 | ok 4, fixed 1, check 0, missing 1
$ node clips.mjs garden | tail -1
made 0, kept 5 | ok 4, fixed 1, check 0, missing 1
~~~

~~~text الناتج: node --test clips.test.mjs (شيلنا الأوقات)
✔ wrong words do not move the lines
✔ a forgotten line is missing and its neighbours stay right
✔ nothing heard: every line is missing
✔ the cut is inside a silence, or it is null
ℹ tests 4
ℹ pass 4
ℹ fail 0
~~~

(الأوامر من Git Bash. في PowerShell اكتب [[fixes.json]] من المحرر، لأن [[>]] في Windows PowerShell القديم بيكتب الملف UTF-16 و [[JSON.parse]] مش هتقراه.)

**قارن التقرير بالحقيقة:** أول سطر مطبوع هو أوقات الكلام الفعلي: خمس جمل قالها، وبينهم (الرابع في القايمة) البداية المعادة 7.02–7.92. كل قطعة جواها جملتها كاملة، ومفيش قطعة داخلة على جملة جنبها، والبداية المعادة مش في أي ملف.

**القرارات المهمة:**

- **تلات حالات مش اتنين:** [[ok]] و [[check]] و [[missing]]. الجملة ٤ اتطابقت منها كلمة واحدة بالصدفة ([[the]])، يعني ١٧٪. أول نسخة كتبناها كانت بتعتبر أي تطابق «موجودة»، فعملت ملف للجملة ٤ جواه كلام تاني خالص. الحد (التلت) جه من الغلطة دي.
- **القصّ جنب الكلمة المسموعة اللي قبلها على طول**، مش جنب الجملة اللي قبلها. لو أخدت المسافة بين الجملتين، البداية المعادة هتبقى جواها وتدخل في ملف الجملة ٥.
- **[[AIR]]:** بنقصّ في نص السكتة، بس بحد أقصى ٠.٣ ثانية هوا. من غيره تسجيل فيه دقيقة سكوت في الأول هيدّي قطعة أولها نص دقيقة سكوت.
- **«كلام مش في أي جملة» بيتطبع.** غالبًا بداية معادة، بس ممكن يكون جملة نسيت تكتبها في [[script.txt]].
- **[[fixes.json]] فوق الحساب ومش بيتمسح.** لو صلّحت [[report.json]] بإيدك، التشغيل الجاي هيكتب فوقه. القاعدة: ملف البرنامج بيكتبه، وملف انت بتكتبه، ومحدش فيهم بيكتب في بتاع التاني.
- **[[key]]:** بصمة كل اللي القطعة معتمدة عليه: الصوت، والبداية، والنهاية، ورقم الوصفة. لو كلهم زي ما هم والملف موجود، مبنعملوش تاني. ولو سجّلت من جديد، البصمة بتتغيّر وكله بيتعمل.
- **اسم مؤقت وبعدين [[renameSync]]** للقطع وللتقرير: لو قفلت البرنامج في النص، مفيش قطعة ناقصة بإسم سليم. والاسم المؤقت آخره [[.wav]] لأن ffmpeg بيعرف الصيغة من الاسم.
- **القطع الزيادة بتتمسح** (جملة كانت موجودة وبقت ناقصة)، بس اللي اسمها أرقام و [[.wav]] وبس.

**اللي متجرّبش هنا:** كلام بني آدم حقيقي. الصفارات بتثبت إن الحساب والقصّ سليمين، ومبتثبتش إن ٤٠- dB مناسب لأوضتك ولا إن أداة تحويل الكلام دقيقة على لهجتك. أول ما تشغّلها على تسجيل حقيقي، اسمع القطع كلها مرة، وظبّط [[quiet]] و [[sure]].` },
        { lvl: 'فكرة', t: R`نص بينوّر مع الصوت (karaoke)`, what: R`صفحة فيها صوت ونص، وكل كلمة بتنوّر وهي بتتقال، والضغط على كلمة بيروح لمكانها في الصوت. تنفع لتعليم القراية، أو كلمات أغنية كتبتها، أو محاضرة عايز تدوّر فيها. بعد الدرس، عندك أوقات الكلمات، ودي أول حاجة تتعمل بيهم.`, done: R`التنوير ماشي مع الصوت حتى لو قدّمت أو رجّعت أو سرّعت، وفي السكتة مفيش كلمة منوّرة، والضغط على كلمة بيشتغل من الكيبورد كمان، وإيجاد الكلمة سريع في نص طويل.`, ext: R`خلي الصفحة تنزل لوحدها مع السطر اللي بيتقري (ومتشدّش القارئ لو هو بيقرا فوق)، وزوّد وضع «كرّر الجملة دي»، وحمّل الأوقات من [[heard.json]] بتاع المشروع اللي فات مع تسجيل بصوتك.`, sol: R`**هتشوف إيه:** نسخة نموذجية. الصوت صفارات الصفحة نفسها بتولّدها، صفارة لكل كلمة، فمفيش ملف صوت ولا صوت حد. اضغط تشغيل، وبعدين اضغط على «سمك»، وغيّر السرعة من قايمة المشغّل.

~~~view 420 النص المنوّر الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اقرا مع الصوت</title>
<style>
body { font: 16px/1.6 system-ui, sans-serif; margin: 16px; max-width: 560px; color: #0f172a }
audio { width: 100% }
#text { font-size: 26px; line-height: 2.1 }
#text button { font: inherit; color: #64748b; background: none; border: 0; padding: 0 5px; border-radius: 8px; cursor: pointer }
#text button.done { color: #0f172a }
#text button.now { background: #fde047; color: #0f172a }
</style>
</head>
<body>
<audio id="sound" controls></audio>
<p id="text"></p>
<p id="say" role="status">اضغط تشغيل، أو اضغط على أي كلمة.</p>
<script>
// the last word that has started at this moment, or -1. Bisection: a one hour text has 9000 words and this runs 60 times a second
function wordAt(words, time) {
  let low = 0, high = words.length;
  while (low < high) { const middle = (low + high) >> 1; if (words[middle].start <= time) low = middle + 1; else high = middle; }
  return low - 1;
}
if (typeof module !== "undefined") module.exports = { wordAt };
</script>
<script>
const sound = document.getElementById("sound"), text = document.getElementById("text"), say = document.getElementById("say");
// invented timing: one beep for every word, and a pause after each comma. A real page gets this list from a file
let t = 0.4;
const words = "الشمس طلعت، والبحر هادي، والمركب الصغيرة رجعت ومعاها سمك كتير، والعيال بيجروا على الرملة.".split(" ").map((w, i) => {
  const start = t, end = t + 0.18 + w.length * 0.04;
  t = end + (/[،.]$/.test(w) ? 0.6 : 0.06);
  return { text: w, start, end, hz: [262, 294, 330, 392, 440][(i * 2) % 5] };
});
function beeps() {                                            // a small WAV file made here, so the page needs no sound file
  const rate = 8000, data = new Int16Array(Math.ceil(t * rate)), head = new DataView(new ArrayBuffer(44));
  for (const w of words) for (let i = Math.round(w.start * rate); i < w.end * rate; i++)
    data[i] = 7000 * Math.sin(2 * Math.PI * w.hz * i / rate) * Math.min(1, (i / rate - w.start) / 0.02, (w.end - i / rate) / 0.04);
  [..."RIFF"].forEach((c, i) => head.setUint8(i, c.charCodeAt())); head.setUint32(4, 36 + data.byteLength, true);
  [..."WAVEfmt "].forEach((c, i) => head.setUint8(8 + i, c.charCodeAt())); head.setUint32(16, 16, true); head.setUint16(20, 1, true); head.setUint16(22, 1, true);
  head.setUint32(24, rate, true); head.setUint32(28, rate * 2, true); head.setUint16(32, 2, true); head.setUint16(34, 16, true);
  [..."data"].forEach((c, i) => head.setUint8(36 + i, c.charCodeAt())); head.setUint32(40, data.byteLength, true);
  return new Blob([head, data], { type: "audio/wav" });
}
const buttons = words.map(w => {
  const b = document.createElement("button");
  b.textContent = w.text; b.onclick = () => { sound.currentTime = w.start; sound.play().catch(() => {}); };
  text.append(b, " ");
  return b;
});
let shown = -2;
function show() {
  const at = wordAt(words, sound.currentTime), now = at >= 0 && sound.currentTime < words[at].end + 0.15 ? at : -1;
  if (at * 2 + (now >= 0) === shown) return;                  // most frames change nothing: do not touch the page
  shown = at * 2 + (now >= 0);
  buttons.forEach((b, i) => { b.classList.toggle("now", i === now); b.classList.toggle("done", i <= at); });
}
function loop() { show(); if (!sound.paused && !sound.ended) requestAnimationFrame(loop); }
sound.addEventListener("play", loop);
for (const name of ["seeked", "pause", "ended"]) sound.addEventListener(name, show);
sound.addEventListener("error", () => { say.textContent = "الصوت متفتحش."; });
sound.src = URL.createObjectURL(beeps());
</script>
</body>
</html>
~~~

~~~js karaoke.js
// the last word that has started at this moment, or -1. Bisection: a one hour text has 9000 words and this runs 60 times a second
function wordAt(words, time) {
  let low = 0, high = words.length;
  while (low < high) { const middle = (low + high) >> 1; if (words[middle].start <= time) low = middle + 1; else high = middle; }
  return low - 1;
}
if (typeof module !== "undefined") module.exports = { wordAt };
~~~

~~~js karaoke.test.js
const test = require("node:test"), assert = require("node:assert/strict");
const { wordAt } = require("./karaoke.js");
const words = [0.5, 1, 1.4, 3].map(start => ({ start, end: start + 0.3 }));
test("before the first word, on an edge, in a pause, after the end", () => {
  assert.deepEqual([0, 0.49, 0.5, 1.39, 1.4, 2.5, 3, 99].map(t => wordAt(words, t)), [-1, -1, 0, 1, 2, 2, 3, 3]);
  assert.equal(wordAt([], 1), -1);
});
test("same answer as looking at every word, 9000 words", () => {
  const many = Array.from({ length: 9000 }, (_, i) => ({ start: i * 0.4 + (i % 3) * 0.05 }));
  for (let i = 0; i < 500; i++) {
    const t = i * 7.3 - 5;
    assert.equal(wordAt(many, t), many.filter(w => w.start <= t).length - 1);
  }
});
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اقرا مع الصوت</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<audio id="sound" controls></audio>
<p id="text"></p>
<p id="say" role="status">اضغط تشغيل، أو اضغط على أي كلمة.</p>
<script src="karaoke.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.6 system-ui, sans-serif; margin: 16px; max-width: 560px; color: #0f172a }
audio { width: 100% }
#text { font-size: 26px; line-height: 2.1 }
#text button { font: inherit; color: #64748b; background: none; border: 0; padding: 0 5px; border-radius: 8px; cursor: pointer }
#text button.done { color: #0f172a }
#text button.now { background: #fde047; color: #0f172a }
~~~

~~~js app.js
const sound = document.getElementById("sound"), text = document.getElementById("text"), say = document.getElementById("say");
// invented timing: one beep for every word, and a pause after each comma. A real page gets this list from a file
let t = 0.4;
const words = "الشمس طلعت، والبحر هادي، والمركب الصغيرة رجعت ومعاها سمك كتير، والعيال بيجروا على الرملة.".split(" ").map((w, i) => {
  const start = t, end = t + 0.18 + w.length * 0.04;
  t = end + (/[،.]$/.test(w) ? 0.6 : 0.06);
  return { text: w, start, end, hz: [262, 294, 330, 392, 440][(i * 2) % 5] };
});
function beeps() {                                            // a small WAV file made here, so the page needs no sound file
  const rate = 8000, data = new Int16Array(Math.ceil(t * rate)), head = new DataView(new ArrayBuffer(44));
  for (const w of words) for (let i = Math.round(w.start * rate); i < w.end * rate; i++)
    data[i] = 7000 * Math.sin(2 * Math.PI * w.hz * i / rate) * Math.min(1, (i / rate - w.start) / 0.02, (w.end - i / rate) / 0.04);
  [..."RIFF"].forEach((c, i) => head.setUint8(i, c.charCodeAt())); head.setUint32(4, 36 + data.byteLength, true);
  [..."WAVEfmt "].forEach((c, i) => head.setUint8(8 + i, c.charCodeAt())); head.setUint32(16, 16, true); head.setUint16(20, 1, true); head.setUint16(22, 1, true);
  head.setUint32(24, rate, true); head.setUint32(28, rate * 2, true); head.setUint16(32, 2, true); head.setUint16(34, 16, true);
  [..."data"].forEach((c, i) => head.setUint8(36 + i, c.charCodeAt())); head.setUint32(40, data.byteLength, true);
  return new Blob([head, data], { type: "audio/wav" });
}
const buttons = words.map(w => {
  const b = document.createElement("button");
  b.textContent = w.text; b.onclick = () => { sound.currentTime = w.start; sound.play().catch(() => {}); };
  text.append(b, " ");
  return b;
});
let shown = -2;
function show() {
  const at = wordAt(words, sound.currentTime), now = at >= 0 && sound.currentTime < words[at].end + 0.15 ? at : -1;
  if (at * 2 + (now >= 0) === shown) return;                  // most frames change nothing: do not touch the page
  shown = at * 2 + (now >= 0);
  buttons.forEach((b, i) => { b.classList.toggle("now", i === now); b.classList.toggle("done", i <= at); });
}
function loop() { show(); if (!sound.paused && !sound.ended) requestAnimationFrame(loop); }
sound.addEventListener("play", loop);
for (const name of ["seeked", "pause", "ended"]) sound.addEventListener(name, show);
sound.addEventListener("error", () => { say.textContent = "الصوت متفتحش."; });
sound.src = URL.createObjectURL(beeps());
~~~

~~~text الناتج: node --test karaoke.test.js (شيلنا الأوقات)
✔ before the first word, on an edge, in a pause, after the end
✔ same answer as looking at every word, 9000 words
ℹ tests 2
ℹ pass 2
ℹ fail 0
~~~

**كل حتة بتعمل إيه:**

- **[[sound.currentTime]] هو المصدر الوحيد.** في كل فريم بنسأل الصوت «انت فين؟» ونحسب الكلمة. الغلطة المشهورة [[setTimeout]] لكل كلمة: أول ما حد يوقف أو يقدّم أو يسرّع، كل المواعيد بقت غلط.
- [[wordAt]] تنصيف من درس «التنصيف»: آخر كلمة بدأت قبل اللحظة دي. ٩٠٠٠ كلمة = ١٤ مقارنة بالكتير بدل ٩٠٠٠، ستين مرة في الثانية.
- بنستخدم [[requestAnimationFrame]] مش حدث [[timeupdate]]: المتصفح بيبعت [[timeupdate]] كام مرة بس في الثانية (المواصفة سايباه بين ٤ و ٦٦)، وكلمة قصيرة ممكن تعدّي بين مرتين.
- [[shown]]: بنلمس الصفحة لما الكلمة تتغيّر بس، مش كل فريم.
- [[+ 0.15]]: الكلمة بتفضل منوّرة عُشر ونص بعد نهايتها، وإلا التنوير بيرعش بين كل كلمتين. وفي السكتة الطويلة بيطفي.
- الكلمات [[button]] مش [[span]]: بتتوصلها بـ Tab وتشغّلها بـ Enter من غير أي كود.
- [[beeps]]: ملف WAV هو ٤٤ byte وصف وبعدهم العيّنات. اختارناه عشان المشروع يشتغل لوحده، ومع تسجيلك هتمسح الدالة وتحط [[<audio src="…">]].

**اتجرّب في Chrome:** شغّلناها للآخر بسرعة ضعف: 283 فريم، والكلمة المنوّرة هي الصح فيهم كلهم (سمحنا بـ ٦٠ مللي ثانية عند حواف الكلمة)، والـ ١٤ كلمة نوّروا. والضغط على الكلمة التاسعة وصّل لوقتها، وفي نص السكتة مفيش كلمة منوّرة.` },
      ],
      items: [
        {
          cmd: "محاذاة نص بكلام مسموع",
          title: "تسجيل واحد طويل وقايمة جمل: تعرف كل جملة بدأت وخلصت فين",
          learn: R`تطابق كلام طالع من أداة تحويل صوت لنص (زي whisper) بنص عندك، وانت عارف إن الأداة بتغلط، وتقطع في السكتات مش على أوقات الكلمات، وتطلّع تقرير بالمشكوك فيه بس، وتقيس أي طريقة تقريبية على إجابات معروفة قبل ما تصدّقها.`,
          out: R`تقرير فيه وقت كل جملة وكام كلمة اتسمعت منها، وعلامة CHECK على اللي محتاج مراجعة.`,
          ref: [
            { t: "faster-whisper (README): word_timestamps و vad_filter", url: "https://github.com/SYSTRAN/faster-whisper" },
            { t: "OpenAI Whisper model card: حدود الموديل والكلام اللي بيتألّف", url: "https://github.com/openai/whisper/blob/main/model-card.md" },
            { t: "FFmpeg filters: silencedetect و afade و areverse", url: "https://ffmpeg.org/ffmpeg-filters.html" },
          ],
          pre: [
            { to: "dsa/LCS (2D table)", why: R`المحاذاة هي LCS، بس «متشابهين» بدل «متساويين»` },
            { to: "ai/رد الموديل مش موثوق", why: R`ناتج أداة الصوت مدخل محتاج تحقق زي أي رد من موديل` },
          ],
          desc: R`عندك ٦٠ جملة، والمسجّل قراهم ورا بعض في ملف صوت واحد. وعايز ملف صغير لكل جملة. أداة زي whisper بتسمع الملف وتطلّع كلمات، وكل كلمة وقتها. بس الناتج مش هو النص بتاعك: كلمة اتسمعت غلط، ورقم اتكتب [[24]] بدل كلمتين، وجملة اتبلعت.

الدرس عن اللي بييجي **بعد** الأداة: إزاي تطابق قايمتين كلمات فيهم اختلافات، وتعرف كل جملة فين، ومين تصدّق ومين تراجع. نفس الخوارزمية بتطابق ترجمة بفيديو، ونسختين من مستند، وكشف حساب بفواتير.

الموديل نفسه مش هنشغّله هنا: الدرس شغال على قايمة كلمات بأوقاتها، مخترعة وفيها نفس أنواع الأخطاء. وخيارات الأداة المذكورة من وثائقها الرسمية (اللينكات تحت).`,
          example: R`function similarity(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
function align(script, heard, least = 0.5) {
  const score = Array.from({ length: script.length + 1 }, () => Array(heard.length + 1).fill(0));
  const like = script.map(s => heard.map(h => similarity(s, h)));
  for (let i = script.length - 1; i >= 0; i--)
    for (let j = heard.length - 1; j >= 0; j--) {
      const pair = like[i][j] >= least ? like[i][j] + score[i + 1][j + 1] : 0;
      score[i][j] = Math.max(pair, score[i + 1][j], score[i][j + 1]);
    }
  const pairs = [];
  for (let i = 0, j = 0; i < script.length && j < heard.length;) {
    if (like[i][j] >= least && score[i][j] === like[i][j] + score[i + 1][j + 1]) pairs.push([i++, j++]);
    else if (score[i][j] === score[i + 1][j]) i++;
    else j++;
  }
  return pairs;
}
const script = "open the garden gate then lock the shed".split(" ");
const heard = "open a garden gates and then lock the shade".split(" ");
for (const [i, j] of align(script, heard)) console.log(script[i].padEnd(8), "<-", heard[j]);`,
          lines: [
            R`تشابه كلمتين من 0 لـ 1، بعدد التعديلات اللي بتحوّل واحدة للتانية (Levenshtein).`,
            R`الصف الأول: عشان توصل من نص فاضي لأول [[j]] حرف محتاج [[j]] إضافة.`,
            R`حرف حرف من الكلمة الأولى.`,
            R`صف جديد، وأوله [[i]] حذف.`,
            R`قدام كل حرف من التانية.`,
            R`أقل تلاتة: احذف، أو ضيف، أو بدّل (والتبديل ببلاش لو الحرفين متساويين).`,
            R`الصف الجديد بقى هو القديم للّفة الجاية.`,
            R`نهاية الـ loop.`,
            R`حوّل عدد التعديلات لنسبة: 1 متطابقين، و 0 مفيش أي شبه.`,
            R`نهاية الدالة.`,
            R`المحاذاة: كلمات النص، والكلمات المسموعة، وأقل تشابه نقبله.`,
            R`جدول: [[score[i][j]]] = أحسن مجموع ممكن من أول الكلمة [[i]] في النص و [[j]] في المسموع لحد الآخر.`,
            R`احسب التشابه بين كل كلمتين مرة واحدة.`,
            R`امشي في النص من الآخر للأول...`,
            R`...وفي المسموع من الآخر للأول، عشان اللي بعدنا يبقى محسوب.`,
            R`لو الكلمتين متشابهين كفاية: خد تشابههم + أحسن حاجة بعدهم. غير كده الاختيار ده بصفر.`,
            R`الأحسن من تلاتة: طابقهم، أو فوّت كلمة من النص، أو فوّت كلمة من المسموع.`,
            R`نهاية حساب الجدول.`,
            R`قايمة فاضية هنجمّع فيها الأزواج المتطابقة.`,
            R`امشي في الجدول من الأول، ولو أي قايمة خلصت اقف.`,
            R`لو المطابقة هي اللي جابت الرقم ده، سجّل الزوج واتقدم في الاتنين.`,
            R`كلمة في النص متسمعتش: فوّتها.`,
            R`كلمة مسموعة زيادة: فوّتها.`,
            R`نهاية المشي.`,
            R`رجّع أزواج أرقام: مكان الكلمة في النص، ومكانها في المسموع.`,
            R`نهاية المحاذاة.`,
            R`النص اللي عندنا، كلمة كلمة.`,
            R`واللي الأداة قالت إنها سمعته: فيه كلمة زيادة، وكلمتين مختلفين شوية.`,
            R`اطبع كل كلمة وقدامها اللي اتطابقت معاه.`,
          ],
          try: R`شغّل المثال. وبعدين اكتب [[compare(expected, heard)]] لمراجعة تسجيل جملة واحدة: النسبة اللي اتسمعت، والكلمات الناقصة، والزيادة، والمتغيّرة. جرّبها على تسجيل سليم، وتسجيل ناقص كلمة، وتسجيل في آخره كلام مش من النص.`,
          sol: R`~~~text الناتج
open     <- open
garden   <- garden
gate     <- gates
then     <- then
lock     <- lock
the      <- the
shed     <- shade
~~~

[[gates]] و [[shade]] اتطابقوا مع [[gate]] و [[shed]] رغم الاختلاف، و [[a]] و [[and]] اتفوّتوا. ولاحظ إن [[the]] الأولى ملهاش سطر: اتسمعت [[a]]، ومفيش بينهم أي شبه.

والمقارنة (بتستورد [[toWords]] و [[align]] من ملفات القسمين ١ و ٢):

~~~text الناتج
{"score":"100%","missing":"-","extra":"-","changed":"-"}
{"score":"88%","missing":"at","extra":"-","changed":"harbour/harbor"}
{"score":"100%","missing":"-","extra":"thank you for watching","changed":"-"}
{"score":"13%","missing":"the train to the harbour leaves nine","extra":"green bottle","changed":"at/a"}
~~~

التسجيل التالت نتيجته ١٠٠٪ وفيه مشكلة: [[thank you for watching]]. فالنسبة لوحدها مش كفاية، [[extra]] لازم تتبص. ولو الجملة مش هي خالص (السطر الأخير) النسبة ١٣٪ من كلمة واحدة بالصدفة، فحط حد زي ٨٠٪ وراجع اللي تحته.`,
          solCode: R`import { toWords } from "./words-lib.mjs";
import { align } from "./align-lib.mjs";
function compare(expected, heard) {
  const a = toWords(expected), b = toWords(heard), pairs = align(a, b);
  const usedA = new Set(pairs.map(p => p[0])), usedB = new Set(pairs.map(p => p[1]));
  return {
    score: Math.round((pairs.length / a.length) * 100) + "%",
    missing: a.filter((_, i) => !usedA.has(i)).join(" ") || "-",
    extra: b.filter((_, j) => !usedB.has(j)).join(" ") || "-",
    changed: pairs.filter(([i, j]) => a[i] !== b[j]).map(([i, j]) => a[i] + "/" + b[j]).join(" ") || "-",
  };
}
const line = "The train to the harbour leaves at 9";
for (const heard of ["The train to the harbour leaves at nine.", "The train to the harbor leaves nine", "The train to the harbour leaves at nine thank you for watching", "A green bottle"])
  console.log(JSON.stringify(compare(line, heard)));`,
          flag: "script",
          deep: {
            why: R`أي حد هيبني حاجة على ناتج موديل (صوت، صور، مستندات) هيقابل نفس الموقف: الناتج صح ٩٥٪، ومش عارف أنهي ٥٪ غلط. الحل مش «موديل أكبر»، لكن خطوة بعده بتقارن بحاجة انت عارفها، وتوديك للمشكوك فيه بس.`,
            how: R`المحاذاة هي LCS (أطول تسلسل مشترك) مع فرق واحد: المطابقة بتاخد درجة من التشابه بدل نعم/لأ. الترتيب محفوظ دايمًا: كلمة في آخر النص مش ممكن تتطابق قبل كلمة في أوله، وده اللي بيخلي كلمة مكررة زي [[the]] تروح لمكانها الصح.

الوقت والذاكرة [[O(n × m)]]. ١٠٠٠ كلمة قدام ١٠٠٠ يعني مليون خانة، وأخدت حوالي ثانيتين على جهاز التجربة. لملف طويل جدًا قسّمه عند سكتات كبيرة، أو طابق في نافذة حوالين المكان المتوقع بس.`,
            when: R`لما عندك النص الأصلي. لو معندكش نص، مفيش محاذاة، وساعتها ثقتك في ناتج الأداة لازم تيجي من مراجعة عينة. ولو القايمتين متساويين بالحرف استخدم diff عادي.`,
            mistakes: R`تقطع على وقت الكلمة من الأداة. وتقارن [[24]] بـ [[twenty four]] من غير تحويل. وتصدّق سطر عليه ok وجاره عليه CHECK. وتعيد تشغيل الموديل على كل حاجة مع كل تعديل بدل ما تحفظ ناتجه في ملف. وتقيس طريقتك على بيانات مش عارف إجابتها.`,
          },
          teach: R`## المشكلة

ست جمل اتقروا ورا بعض. وده اللي أداة الصوت رجّعته (مخترع، بنفس أنواع الأخطاء اللي بتحصل): الرقم ٧ اتكتب رقم، ورقم التليفون لزق في بعضه [[01255]]، و [[hall]] بقت [[hole]]، والجملة الرابعة كلها ([[The heater]]) **مش موجودة**.

عايزين نعرف كل جملة بدأت وخلصت فين.

البيانات دي متولّدة بكود، فاحنا عارفين الأوقات الحقيقية ([[truth]]) ونقدر نقيس بيها. لو هتشغّل معانا، اعمل فولدر وحط فيه الملفات دي، وكل ملف اسمه مكتوب فوق الكود بتاعه. وأي بلوك فيه [[console.log]] من غير اسم، احفظه بأي اسم آخره [[.mjs]] في نفس الفولدر وشغّله بـ [[node]].

~~~js align-data.mjs
export const lines = ["The small door opens at seven", "Call the office on zero one two five five", "There are twenty four chairs in the hall", "The heater", "The heater is broken", "Please close the window"];
const spoken = lines.map(line => line.toLowerCase().split(" "));
export const truth = [];
let at = 0.4;
spoken.forEach((words, line) => {
  words.forEach((word, i) => {
    truth.push({ line, word, start: at, end: at + 0.3 });
    at += 0.3 + (line === 2 && i === 3 ? 0.35 : 0.08);
  });
  at += 0.6;
});
const seconds = at;
export const loudness = Array.from({ length: Math.ceil(seconds * 100) }, (_, i) => {
  const t = i / 100, speaking = truth.some(w => t >= w.start && t < w.end);
  return speaking ? -20 + (i % 5) : -58 + (i % 4);
});
const wrongBy = [-0.15, 0.12, -0.2, 0.18, 0.1];
const typed = [["the"], ["small"], ["door"], ["opens"], ["at"], ["7"], ["call"], ["the"], ["office"], ["on"], ["01255", 5], ["there"], ["are"], ["24", 2], ["chairs"], ["in"], ["the"], ["hole"], ["the", 1, 4], ["heater"], ["is"], ["broken"], ["please"], ["closed"], ["the"], ["window"]];
export const heard = [];
let k = 0;
for (const [text, covers = 1, line] of typed) {
  if (line !== undefined) k = truth.findIndex(w => w.line === line);
  const shift = wrongBy[heard.length % wrongBy.length];
  heard.push({ text, start: +(truth[k].start + shift).toFixed(2), end: +(truth[k + covers - 1].end + shift).toFixed(2) });
  k += covers;
}
~~~

- [[truth]]: كل كلمة وقتها الحقيقي. كل كلمة ٠.٣ ثانية، وبين الجمل سكتة ٠.٦٨.
- [[loudness]]: مستوى الصوت كل ١٠ مللي ثانية. كلام حوالين ٢٠- dB، وسكوت حوالين ٥٦- dB.
- [[typed]]: الكلام زي ما الأداة كتبته. الرقم اللي بعد النص بيقول كام كلمة منطوقة اتلمّت فيه ([[["24", 2]]])، والرقم التالت بيقول ابدأ من أول جملة رقم كام (العد من صفر)، وبيه نطّينا الجملة اللي اتبلعت.
- [[heard]]: اللي «الأداة» سمعته، بأوقات غلطانة لحد ٠.٢ ثانية ([[wrongBy]]).

مش محتاج تحفظ الملف ده: هو بديل عن تسجيل حقيقي وأداة صوت، عشان الدرس يشتغل على أي جهاز.

---

## ١. إزاي المحاذاة بتشتغل؟

لو قلنا «الكلمة الأولى قدام الأولى والتانية قدام التانية»، أول كلمة زيادة بتزحلق كل اللي بعدها. المحاذاة بتسأل عند كل كلمتين: أطابقهم؟ أفوّت من النص؟ أفوّت من المسموع؟ وبتختار اللي مجموعه أكبر **لحد آخر الملف**، مش اللي شكله أحسن دلوقتي.

التشابه بيتحسب بعدد التعديلات. [[shed]] و [[shade]]: نبدّل [[e]] بـ [[a]]، ونضيف [[e]] في الآخر. تعديلين على أطول كلمة (٥ حروف): [[1 - 2/5 = 0.6]]. والحد [[0.5]] بيقبلها. لو الحد عالي ([[0.9]])، كل كلمة اتسمعت غلط شوية هتضيع، والكلمة دي لسه بتقول «انت هنا».

الكود هو كود المثال. انقل منه الدالتين [[similarity]] و [[align]] لملف اسمه [[align-lib.mjs]]، وآخر سطر فيه:

~~~js align-lib.mjs (آخر سطر)
export { similarity, align };
~~~

---

## ٢. الأرقام

الأداة بتكتب [[24]]، والنص عندنا [[twenty four]]، ومفيش أي تشابه حروف بينهم. فقبل المقارنة حوّل الاتنين لنفس الشكل:

~~~js words-lib.mjs
const ones = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function numberWords(digits) {
  if (digits.length > 2 || (digits.length > 1 && digits[0] === "0")) return [...digits].map(d => ones[d]);
  const n = Number(digits);
  if (n < 20) return [ones[n]];
  return n % 10 === 0 ? [tens[n / 10]] : [tens[Math.floor(n / 10)], ones[n % 10]];
}
function toWords(text) {
  return text.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean).flatMap(w => (/^\d+$/.test(w) ? numberWords(w) : [w]));
}
export { numberWords, toWords };
~~~

وتجربته:

~~~js
import { toWords } from "./words-lib.mjs";
console.log(toWords("Room 24, please."));
console.log(toWords("Call 01255"));
console.log(toWords("It's 7 o'clock"));
~~~

~~~text الناتج
[ 'room', 'twenty', 'four', 'please' ]
[ 'call', 'zero', 'one', 'two', 'five', 'five' ]
[ "it's", 'seven', "o'clock" ]
~~~

[[numberWords]] بتقرا العدد من خانتين كعدد ([[24]])، والأطول أو اللي بيبدأ بصفر رقم رقم (تليفون). [[flatMap]] بتخلي الكلمة الواحدة ممكن تبقى كذا كلمة.

وبعدين كلمات كل الجمل في قايمة واحدة، وكل كلمة فاكرة جملتها:

~~~js match-lib.mjs
import { align } from "./align-lib.mjs";
import { toWords } from "./words-lib.mjs";
export function matchLines(lines, heard, words = toWords) {
  const script = lines.flatMap((text, line) => toWords(text).map(word => ({ line, word })));
  const spoken = heard.flatMap(h => words(h.text).map(word => ({ word, start: h.start, end: h.end })));
  const found = lines.map((text, line) => ({ line, text, total: toWords(text).length, hits: [] }));
  for (const [i, j] of align(script.map(s => s.word), spoken.map(s => s.word))) found[script[i].line].hits.push(spoken[j]);
  return found;
}
~~~

ونجرّب على التسجيل مرتين: مرة والأرقام زي ما هي، ومرة بعد ما حوّلناها لكلام:

~~~js
import { matchLines } from "./match-lib.mjs";
import { lines, heard } from "./align-data.mjs";
const report = found => found.map(f => {
  const span = f.hits.length > 0 ? f.hits[0].start.toFixed(2) + " - " + f.hits.at(-1).end.toFixed(2) : "not heard";
  return String(f.line + 1) + "  " + (f.hits.length + "/" + f.total).padEnd(5) + span.padEnd(15) + (f.hits.length < f.total ? "CHECK  " : "ok     ") + f.text;
}).join("\n");
console.log("numbers left as digits:\n" + report(matchLines(lines, heard, text => [text])));
console.log("numbers turned into words:\n" + report(matchLines(lines, heard)));
~~~

~~~text الناتج
numbers left as digits:
1  5/6  0.25 - 2.32    CHECK  The small door opens at seven
2  4/9  3.40 - 4.82    CHECK  Call the office on zero one two five five
3  6/8  7.42 - 10.33   CHECK  There are twenty four chairs in the hall
4  2/2  12.75 - 13.35  ok     The heater
5  2/4  13.18 - 14.13  CHECK  The heater is broken
6  4/4  14.49 - 15.98  ok     Please close the window
numbers turned into words:
1  6/6  0.25 - 2.45    ok     The small door opens at seven
2  9/9  3.40 - 6.47    ok     Call the office on zero one two five five
3  8/8  7.42 - 10.33   ok     There are twenty four chairs in the hall
4  2/2  12.75 - 13.35  ok     The heater
5  2/4  13.18 - 14.13  CHECK  The heater is broken
6  4/4  14.49 - 15.98  ok     Please close the window
~~~

مع الأرقام زي ما هي، الجملة ٢ لقت ٤ كلمات من ٩ وانتهت عند 4.82، والحقيقة إنها بتخلص بعد 6.47. لو قطعت على ده، نص رقم التليفون هيروح للجملة اللي بعدها.

---

## ٣. اقرا التقرير صح

الجملة ٥ عليها CHECK، والجملة ٤ عليها ok وكاملة ٢ من ٢. مين الغلطان؟

الجملتين بيبدأوا بنفس الكلمتين ([[The heater]])، والأداة سمعتهم مرة واحدة. المحاذاة ادّت الكلمتين للجملة ٤، وسابت للخامسة [[is broken]] بس. يعني **الـ ok هو الغلط**: وقت الجملة ٤ المكتوب هو في الحقيقة بداية الخامسة. القاعدة: لما سطر يبقى عليه CHECK، راجع اللي قبله واللي بعده.

نشوف السكتات الطويلة في المنطقة دي:

~~~js
import { matchLines } from "./match-lib.mjs";
import { lines, heard, loudness } from "./align-data.mjs";
const quiet = [];
for (let i = 0; i < loudness.length; i++) {
  const from = i;
  while (i < loudness.length && loudness[i] < -40) i++;
  if (i - from >= 30) quiet.push([from / 100, i / 100]);
}
const found = matchLines(lines, heard);
const from = found[2].hits.at(-1).end, to = found[5].hits[0].start;
console.log("long pauses between line 3 and line 6:");
console.log(quiet.filter(([a, b]) => a > from - 0.5 && b < to + 0.5).map(([a, b]) => a.toFixed(2) + " - " + b.toFixed(2)).join("\n"));
~~~

~~~text الناتج
long pauses between line 3 and line 6:
10.54 - 11.22
11.90 - 12.58
14.02 - 14.70
~~~

بين نهاية الجملة ٣ وبداية ٦ فيه تلات سكتات، يعني قطعتين كلام: هما ٤ و ٥. فنكتب الأوقات بالإيد في ملف تصليحات، منفصل عن الناتج، عشان يعيش لو أعدنا التشغيل:

~~~js
import { matchLines } from "./match-lib.mjs";
import { lines, heard } from "./align-data.mjs";
const fixes = { 4: [10.88, 12.24], 5: [12.24, 14.36] };
const clips = matchLines(lines, heard).map(f => {
  const number = f.line + 1;
  if (fixes[number]) return { number, from: fixes[number][0], to: fixes[number][1], how: "by hand" };
  if (f.hits.length < f.total) return { number, how: "MISSING" };
  return { number, from: f.hits[0].start, to: f.hits.at(-1).end, how: "matched" };
});
for (const c of clips) console.log(c.number, c.how.padEnd(8), c.from?.toFixed(2) ?? "", c.to?.toFixed(2) ?? "");
const unused = Object.keys(fixes).filter(n => !clips.some(c => c.number === Number(n)));
console.log("fixes for lines that do not exist:", unused.length);
~~~

~~~text الناتج
1 matched  0.25 2.45
2 matched  3.40 6.47
3 matched  7.42 10.33
4 by hand  10.88 12.24
5 by hand  12.24 14.36
6 matched  14.49 15.98
fixes for lines that do not exist: 0
~~~

والسطر الأخير حماية: تصليح لجملة اتشالت أو اترقّمت من جديد لازم يبان، مش يتطبّق على جملة تانية.

---

## ٤. تقطع فين؟

أوقات الكلمات من الأداة تقريبية، ممكن تغلط بأعشار الثانية. فالقطع عليها بيبلع آخر حرف. السكتة نفسها بتتقاس من الصوت: كل ١٠ مللي ثانية مستوى، وأي ١٥٠ مللي أو أكتر تحت حد معيّن = سكتة. (بين الكلمات هنا ٨٠ مللي بس، فمش بتتحسب.)

~~~js
import { matchLines } from "./match-lib.mjs";
import { lines, heard, truth, loudness } from "./align-data.mjs";
function silences(loudness, quiet = -40, shortest = 0.15) {
  const list = [];
  for (let i = 0; i < loudness.length; i++) {
    if (loudness[i] > quiet) continue;
    const from = i;
    while (i < loudness.length && loudness[i] <= quiet) i++;
    if ((i - from) / 100 >= shortest) list.push({ start: from / 100, end: i / 100 });
  }
  return list;
}
function cutBetween(before, after, gaps) {
  const middle = (before + after) / 2;
  const near = gaps.filter(g => g.end > before - 0.5 && g.start < after + 0.5);
  if (near.length === 0) return { at: middle, how: "GUESS" };
  const longest = near.reduce((a, b) => (b.end - b.start > a.end - a.start ? b : a));
  return { at: (longest.start + longest.end) / 2, how: "silence" };
}
const insideWord = t => truth.some(w => t > w.start && t < w.end);
const found = matchLines(lines, heard).filter(f => f.hits.length === f.total);
const gaps = silences(loudness);
for (let i = 0; i + 1 < found.length; i++) {
  if (found[i + 1].line !== found[i].line + 1) continue;
  const end = found[i].hits.at(-1).end, start = found[i + 1].hits[0].start;
  const cut = cutBetween(end, start, gaps);
  console.log("after line", found[i].line + 1, "| word time", end.toFixed(2), insideWord(end) ? "CUTS A WORD" : "clear      ", "|", cut.how, cut.at.toFixed(2), insideWord(cut.at) ? "CUTS A WORD" : "clear");
}
~~~

~~~text الناتج
after line 1 | word time 2.45 CUTS A WORD | silence 2.94 clear
after line 2 | word time 6.47 CUTS A WORD | silence 6.96 clear
after line 3 | word time 10.33 CUTS A WORD | silence 10.88 clear
~~~

التلات قطعات على وقت الكلمة وقعوا جوه كلمة، والتلاتة على السكتة سلام. و [[cutBetween]] بتبص على السكتات اللي لحد نص ثانية حوالين المكان، وبتاخد **أطولهم** (السكتة اللي بين جملتين أطول من نَفَس في نص الجملة)، وبتقطع في نصها. الأداة بتقول **حوالين فين**، والصوت بيقول **فين بالظبط**. ولو مفيش سكتة قريبة، الدالة بتقول GUESS بدل ما تخبّي.

### نفس الحكاية على ملف صوت حقيقي

ملف فيه تلات صفارات (١.٤ ثانية صوت، و ٠.٦ سكوت)، اتعمل بـ ffmpeg:

~~~bash
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.3*sin(2*PI*440*t)*(lt(mod(t,2),1.4))':s=16000:d=6" beeps.wav
ffmpeg -hide_banner -i beeps.wav -af silencedetect=noise=-40dB:d=0.3 -f null - 2>&1 | grep silence_
ffmpeg -v error -y -ss 1.7 -to 3.7 -i beeps.wav -af "afade=t=in:d=0.01,areverse,afade=t=in:d=0.02,areverse" part2.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 part2.wav
ffmpeg -v error -i part2.wav -f s16le -ac 1 -ar 16000 - | wc -c
~~~

~~~text الناتج (ffmpeg 9.0.2، Git Bash على ويندوز، شيلنا رقم الذاكرة اللي بعد اسم الفلتر)
[Parsed_silencedetect_0] silence_start: 1.4
[Parsed_silencedetect_0] silence_end: 2.000062 | silence_duration: 0.600063
[Parsed_silencedetect_0] silence_start: 3.4
[Parsed_silencedetect_0] silence_end: 4.000063 | silence_duration: 0.600063
[Parsed_silencedetect_0] silence_start: 5.4
[Parsed_silencedetect_0] silence_end: 6 | silence_duration: 0.6
2.000000
64000
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[silencedetect=noise=-40dB:d=0.3]] | يطبع كل سكتة أهدى من ٤٠- dB وأطول من ٠.٣ ثانية |
| [[-f null -]] | اقرا الملف كله ومتكتبش ناتج |
| [[-ss 1.7 -to 3.7]] | من نص السكتة الأولى لنص التانية |
| [[afade=t=in:d=0.01]] | دخول ناعم في أول ١٠ مللي، عشان ميبقاش فيه طقة |
| [[areverse,afade...,areverse]] | اقلب، ودخول ناعم ٢٠ مللي، واقلب تاني = خروج ناعم من غير ما نعرف طول الملف |
| [[-f s16le -ac 1 -ar 16000 -]] | أرقام الصوت خام على stdout: قناة واحدة و ١٦ ألف رقم في الثانية، وكل رقم ٢ بايت. ثانيتين = ٦٤٠٠٠ بايت |

السطر الأخير هو اللي بيدّيك الأرقام اللي بتحسب منها المستوى في كودك.

---

## ٥. الجملة اللي متسمعتش، والكلمة اللي اتطابقت بالصدفة

قاعدتين للفراغات، والاتنين بيقولوا «متصدّقش نقطة لوحدها»:

~~~js
function repair(found) {
  const good = f => f.hits / f.total >= 0.5;
  return found.map((f, i) => {
    const near = found.slice(Math.max(0, i - 3), i + 4).filter((_, k) => k !== Math.min(3, i));
    if (f.hits > 0 && !good(f) && !near.some(good)) return { ...f, verdict: "drop: weak and alone" };
    if (f.hits > 0) return { ...f, verdict: good(f) ? "keep" : "review" };
    let a = i, b = i;
    while (a >= 0 && found[a].hits === 0) a--;
    while (b < found.length && found[b].hits === 0) b++;
    const run = b - a - 1;
    return { ...f, verdict: a >= 0 && b < found.length && run <= 3 ? "between its neighbours" : "missing" };
  });
}
const row = counts => counts.map(([hits, total]) => ({ hits, total }));
const print = list => console.log(list.map((f, i) => i + 1 + " " + f.hits + "/" + f.total + " " + f.verdict).join("\n"));
print(repair(row([[5, 5], [0, 4], [6, 6], [2, 7]])));
console.log("---");
print(repair(row([[4, 4], [0, 5], [0, 5], [0, 5], [0, 5], [0, 5], [1, 8]])));
~~~

~~~text الناتج
1 5/5 keep
2 0/4 between its neighbours
3 6/6 keep
4 2/7 review
---
1 4/4 keep
2 0/5 missing
3 0/5 missing
4 0/5 missing
5 0/5 missing
6 0/5 missing
7 1/8 drop: weak and alone
~~~

- جملة ناقصة بين جملتين كويسين: مكانها معروف، بينهم. لحد ٣ ورا بعض، وأكتر من كده يبقى فيه حاجة كبيرة غلط، فتفضل [[missing]].
- مطابقة ضعيفة (كلمة من ٨) ومفيش حواليها أي جملة كويسة: غالبًا كلمة زي [[the]] اتطابقت بالصدفة. ارميها.

---

## ٦. قبل ما تصدّق طريقة أسهل، قيسها

اقتراح منطقي: «من غير أداة خالص. وزّع وقت الملف على الجمل حسب طول النص». نجرّبه على التسجيل ده، لأننا **عارفين إجابته**:

~~~js
import { lines, truth } from "./align-data.mjs";
const starts = lines.map((_, line) => truth.find(w => w.line === line).start);
const total = truth.at(-1).end + 0.6;
const letters = lines.map(text => text.length), all = letters.reduce((a, b) => a + b);
let before = 0;
const guess = letters.map(n => { const at = (before / all) * total; before += n; return at; });
const miss = guess.map((g, i) => Math.abs(g - starts[i])).slice(1);
console.log("real starts:   ", starts.map(t => t.toFixed(2)).join("  "));
console.log("by text length:", guess.map(t => t.toFixed(2)).join("  "));
console.log("median miss", miss.toSorted((a, b) => a - b)[2].toFixed(2), "s, worst", Math.max(...miss).toFixed(2), "s, and the pause between lines is 0.68 s");
~~~

~~~text الناتج
real starts:    0.40  3.28  7.30  11.21  12.57  14.69
by text length: 0.00  2.98  7.18  11.29  12.32  14.37
median miss 0.25 s, worst 0.32 s, and the pause between lines is 0.68 s
~~~

الوسيط ربع ثانية، والأسوأ ٠.٣٢ (من غير أول جملة، لأن تخمينها صفر دايمًا). شكلها كويس، بس بص على **الاتجاه** مش على الحجم بس. التخمين البدري بيقع في السكتة اللي قبل الجملة، فسليم. والجملة الرابعة تخمينها [[11.29]] وهي بدأت [[11.21]]: متأخر ٠.٠٨ بس، وده كفاية يقص أول الكلمة.

وده على تسجيل صناعي كل كلمة فيه نفس الطول. كلام حقيقي سرعته بتتغيّر، فمتعتمدش عليه من غير نفس القياس على تسجيل حقيقي عندك. الفكرة العامة: أي طريقة جديدة تتجرّب على حالات إجابتها معروفة، ويتكتب رقم، وبعدين القرار.

---

## ٧. من وثائق الأدوات

الجزء ده من الوثائق الرسمية، متشغّلش هنا:

- في faster-whisper: [[word_timestamps=True]] بيدّي وقت لكل كلمة، و [[vad_filter=True]] بيشيل الأجزاء اللي مفيهاش كلام قبل ما الموديل يسمع. مفيد لو التسجيل فيه سكوت طويل.
- صفحة حدود الموديل بتقول إن الناتج ممكن يكون فيه كلام **متقالش أصلًا** (hallucination). فلو لقيت جملة زيادة، سمّع المقطع القصير لوحده للأداة تاني، أو اسمعه بودنك.
- سماع الموديل هو الخطوة الغالية: احفظ ناتجه في ملف JSON (مفتاحه اسم ملف الصوت وحجمه)، وعدّل المحاذاة براحتك من غير ما تعيده.

---

## الخلاصة

| الخطوة | القاعدة |
|---|---|
| قبل المقارنة | نفس الشكل: حروف صغيرة، ومن غير علامات، والأرقام كلام |
| المطابقة | متشابه كفاية (٠.٥)، والترتيب محفوظ |
| التقرير | كام من كام، و CHECK بيشمل الجيران |
| القطع | جوه سكتة متقاسة من الصوت |
| التصليح اليدوي | في ملف لوحده |
| طريقة أسهل | قيسها على إجابة معروفة |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب بإيدك:** التشابه بين [[gate]] و [[gates]]، وبين [[the]] و [[a]]. وليه الحد ٠.٥ قبل الأولى ورفض التانية؟`, done: R`الرقمين صح، وعرفت تقول إيه اللي يحصل لو الحد بقى صفر.`, sol: R`~~~js
function similarity(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
console.log("gate / gates:", similarity("gate", "gates"));
console.log("the / a:     ", similarity("the", "a"));
~~~

~~~text الناتج
gate / gates: 0.8
the / a:      0
~~~

[[gates]] زيادة حرف واحد على ٥. و [[the]] و [[a]]: ٣ تعديلات على ٣ حروف، صفر. لو الحد صفر أي كلمتين هيتقبلوا، والمحاذاة هتملا الفراغات بأزواج ملهاش معنى، فالتقرير هيقول إن كل حاجة اتسمعت.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** الأداة ممكن تكتب [[1st]] و [[22nd]] و [[1987]]. اكتب [[ordinalWords]] و [[yearWords]] يحوّلوهم لكلام. خد بالك من [[twelfth]] و [[thirtieth]] و [[1905]] و [[1900]].`, done: R`السبع حالات طلعوا صح.`, sol: R`~~~js
import { numberWords } from "./words-lib.mjs";
const special = { first: 1, second: 2, third: 3, fifth: 5, eighth: 8, ninth: 9, twelfth: 12 };
function ordinalWords(text) {
  const words = numberWords(text.replace(/(st|nd|rd|th)$/, ""));
  const last = words.at(-1);
  const fixed = Object.keys(special).find(k => numberWords(String(special[k]))[0] === last);
  const ending = fixed ?? (last.endsWith("y") ? last.slice(0, -1) + "ieth" : last + "th");
  return [...words.slice(0, -1), ending];
}
function yearWords(year) {
  const head = numberWords(year.slice(0, 2)), tail = year.slice(2);
  if (tail === "00") return [...head, "hundred"];
  return [...head, ...(tail[0] === "0" ? ["oh", ...numberWords(tail[1])] : numberWords(tail))];
}
for (const text of ["1st", "22nd", "30th", "12th"]) console.log(text, "->", ordinalWords(text).join(" "));
for (const year of ["1987", "1905", "1900"]) console.log(year, "->", yearWords(year).join(" "));
~~~

الملف [[words-lib.mjs]] من القسم ٢.

~~~text الناتج
1st -> first
22nd -> twenty second
30th -> thirtieth
12th -> twelfth
1987 -> nineteen eighty seven
1905 -> nineteen oh five
1900 -> nineteen hundred
~~~

الشواذ (first و second و third و fifth و eighth و ninth و twelfth) في جدول، والباقي قاعدتين: [[y]] بتبقى [[ieth]]، وغير كده ضيف [[th]]. ومتعممش: ٢٠٠٥ بتتقال «two thousand five» عند أغلب الناس، فالكود ده هيقولها غلط. لو عندك سنين كده ضيفها في الجدول، والمحاذاة هتستحمل كلمة أو اتنين غلط.` },
            { lvl: 'تطبيق', t: R`**اقرا التقرير:** السطور: [[7: 6/6 ok]]، [[8: 1/7 CHECK]]، [[9: 0/5 CHECK]]، [[10: 5/5 ok]]. ونهاية ٧ عند 41.2، وبداية ١٠ عند 49.0، والسكتات الطويلة بينهم: [[41.3-42.0]]، [[45.1-45.8]]، [[48.2-48.9]]. قسّم الأوقات.`, done: R`كتبت بداية ونهاية ٨ و ٩، وقلت هتتأكد منهم إزاي.`, sol: R`تلات سكتات بينهم قطعتين كلام، وعندنا جملتين ناقصين: ٨ و ٩ بالترتيب. بنقطع في نص كل سكتة:

~~~js
const pauses = [[41.3, 42.0], [45.1, 45.8], [48.2, 48.9]];
const cuts = pauses.map(([a, b]) => (a + b) / 2);
console.log(cuts.map(t => t.toFixed(2)).join("  "));
~~~

~~~text الناتج
41.65  45.45  48.55
~~~

كده ٨ من 41.65 لـ 45.45، و ٩ من 45.45 لـ 48.55. لو كان فيه ٤ سكتات (٣ قطع كلام)، يبقى واحدة من الجملتين فيها سكتة في نصها ومينفعش تخمّن: اسمع. والتأكد: اسمع المقطعين، أو سمّعهم للأداة كل واحد لوحده وقارن بـ [[compare]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** نفس الخوارزمية على فلوس: كشف حساب من البنك فيه ٢٠٠ حركة، وعندك ١٩٥ فاتورة. التواريخ بتفرق يومين، والوصف مكتوب بشكل مختلف. اكتب في ٥ سطور: إيه مقابل «الكلمة»، و«التشابه»، و CHECK؟ وإيه اللي **مينفعش** تتساهل فيه؟`, done: R`قلت إن المبلغ لازم يتساوى بالظبط، وإن الترتيب مش مضمون زي الصوت.`, sol: R`إجابة نموذجية:

«الكلمة هي الحركة. التشابه بيتحسب من قرب التاريخ (لحد ٣ أيام) وشبه الوصف. بس **المبلغ لازم يتساوى بالظبط**: ١٠٠ و ١٠١ مش «متشابهين» في الحسابات. CHECK هي أي حركة ملهاش فاتورة أو ليها اتنين ينفعوا، ودي بتروح لإنسان. وفيه فرق مهم: في الصوت الترتيب محفوظ، وفي البنك حركتين ممكن يتبدّلوا، فالمحاذاة بالترتيب ممكن تفوّت مطابقة صح. الأحسن هنا تجمّع بالمبلغ الأول ([[Map]] مفتاحها المبلغ)، وبعدين تختار الأقرب تاريخًا.»` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function similarity(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
function align(script, heard, least = 0.5) {
  const score = Array.from({ length: script.length + 1 }, () => Array(heard.length + 1).fill(0));
  const like = script.map(s => heard.map(h => similarity(s, h)));
  for (let i = script.length - 1; i >= 0; i--)
    for (let j = heard.length - 1; j >= 0; j--) {
      const pair = like[i][j] >= least ? like[i][j] + score[i + 1][j + 1] : 0;
      score[i][j] = Math.max(pair, score[i + 1][j], score[i][j + 1]);
    }
  const pairs = [];
  for (let i = 0, j = 0; i < script.length && j < heard.length;) {
    if (like[i][j] >= least && score[i][j] === like[i][j] + score[i + 1][j + 1]) pairs.push([i++, j++]);
    else if (score[i][j] === score[i + 1][j]) i++;
    else j++;
  }
  return pairs;
}
const script = "open the garden gate then lock the shed".split(" ");
const heard = "open a garden gates and then lock the shade".split(" ");
for (const [i, j] of align(script, heard)) console.log(script[i].padEnd(8), "<-", heard[j]);`,
              expect: [R`gate     <- gates`, R`shed     <- shade`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function repair(found) {
  const good = f => f.hits / f.total >= 0.5;
  return found.map((f, i) => {
    const near = found.slice(Math.max(0, i - 3), i + 4).filter((_, k) => k !== Math.min(3, i));
    if (f.hits > 0 && !good(f) && !near.some(good)) return { ...f, verdict: "drop: weak and alone" };
    if (f.hits > 0) return { ...f, verdict: good(f) ? "keep" : "review" };
    let a = i, b = i;
    while (a >= 0 && found[a].hits === 0) a--;
    while (b < found.length && found[b].hits === 0) b++;
    const run = b - a - 1;
    return { ...f, verdict: a >= 0 && b < found.length && run <= 3 ? "between its neighbours" : "missing" };
  });
}
const row = counts => counts.map(([hits, total]) => ({ hits, total }));
const print = list => console.log(list.map((f, i) => i + 1 + " " + f.hits + "/" + f.total + " " + f.verdict).join("\n"));
print(repair(row([[5, 5], [0, 4], [6, 6], [2, 7]])));
console.log("---");
print(repair(row([[4, 4], [0, 5], [0, 5], [0, 5], [0, 5], [0, 5], [1, 8]])));`,
              expect: [R`2 0/4 between its neighbours`, R`7 1/8 drop: weak and alone`] },
          ],
        },
      ]
    },
]);
