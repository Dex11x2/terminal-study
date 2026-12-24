// تكملة تاب ai: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ai/01.js (شرح حقول الدرس في أوله)
MORE("ai", [
    {
      t: "كلام مسموع لنص بأوقاته",
      l: 2,
      n: "ناتج أداة تحويل الكلام لنص: تطابقه بنص عندك، وتقطع التسجيل، وتقيس قبل ما تصدّق",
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
