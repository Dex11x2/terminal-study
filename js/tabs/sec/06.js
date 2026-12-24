// تكملة تاب sec: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/sec/01.js (شرح حقول الدرس في أوله)
MORE("sec", [
    {
      t: "قضايا: الحماية موجودة ومش شغالة",
      l: 3,
      n: "سبع حالات من شغل حقيقي، متعادة في متجر ومنصة معمل: الكود فيه فحص توقيع، وفحص توكن، وسياسات صلاحيات، ومع كده الباب مفتوح ومفيش ولا error",
      goal: [R`تعرف تسأل عن أي حماية سؤالين: «لو الفحص نفسه مقدرش يشتغل، بيرفض ولا بيعدّي؟» و «إيه الاختبار اللي هيقع لو شلت الفحص ده؟». وتكتب الاختبار ده.`],
      projects: [
        { lvl: 'صغير', t: R`حارس بداية السيرفر [[boot-check.mjs]]`, what: R`ملف بيقرا إعدادات السيرفر من الـ environment، ولو فيه اسم بيئة مش معروف، أو سر ناقص أو قصير أو لسه placeholder، أو مفتاح «للتطوير بس» متساب مفتوح، يرفض التشغيل ويقول كل المشاكل مرة واحدة. من درس «إشعار دفع مزوّر بيعدّي» و «التحقق رجّع valid من غير سر».`, done: R`خمس تشغيلات: السليم بيرجع 0، والأربعة التانيين بيرجعوا 1 والرسالة فيها اسم المتغير، ومفيش أي قيمة سر في الناتج.`, sol: R`## شكله

~~~text bash demo.sh
== good
settings ok, starting
exit 0
== a typo
REFUSED APP_ENV="prodution" is not one of development, staging, production
exit 1
== empty secret
REFUSED PAY_SECRET is missing
exit 1
== skip left on
REFUSED PAY_SKIP_SIGNATURE is for development only
exit 1
== short, spaced
REFUSED PAY_SECRET has a space or a new line around it
REFUSED JWT_SECRET is 5 characters, needs 32
exit 1
~~~

## الكود

~~~js boot-check.mjs
// boot-check: read the settings a server needs, or refuse to start
const RULES = {
  APP_ENV: { oneOf: ["development", "staging", "production"] },
  PAY_SECRET: { min: 16 },
  JWT_SECRET: { min: 32 },
};
const PLACEHOLDERS = /^(change-?me|secret|test|password|x+|todo)$/i;
const DEV_ONLY = ["PAY_SKIP_SIGNATURE", "AUTH_FAKE_USER"];

export function check(env) {
  const errors = [];
  for (const [name, rule] of Object.entries(RULES)) {
    const value = env[name] ?? "";
    if (!value) errors.push($__bt$__{name} is missing$__bt);
    else if (value !== value.trim()) errors.push($__bt$__{name} has a space or a new line around it$__bt);
    else if (rule.oneOf && !rule.oneOf.includes(value)) errors.push($__bt$__{name}="$__{value}" is not one of $__{rule.oneOf.join(", ")}$__bt);
    else if (rule.min && PLACEHOLDERS.test(value)) errors.push($__bt$__{name} is still a placeholder$__bt);
    else if (rule.min && value.length < rule.min) errors.push($__bt$__{name} is $__{value.length} characters, needs $__{rule.min}$__bt);
  }
  for (const name of DEV_ONLY) if (env[name] && env.APP_ENV !== "development") errors.push($__bt$__{name} is for development only$__bt);
  return errors;
}

if (process.argv[1]?.endsWith("boot-check.mjs")) {
  const errors = check(process.env);
  for (const e of errors) console.error("REFUSED", e);
  if (!errors.length) console.log("settings ok, starting");
  process.exitCode = errors.length ? 1 : 0;
}
~~~

~~~bash demo.sh
P=lab-pay-secret-0001
J=lab-jwt-secret-lab-jwt-secret-0001
show() { echo "== $1"; shift; env "$@" node boot-check.mjs 2>&1; echo "exit $?"; }
show "good"            APP_ENV=production PAY_SECRET=$P JWT_SECRET=$J
show "a typo"          APP_ENV=prodution PAY_SECRET=$P JWT_SECRET=$J
show "empty secret"    APP_ENV=production PAY_SECRET= JWT_SECRET=$J
show "skip left on"    APP_ENV=production PAY_SECRET=$P JWT_SECRET=$J PAY_SKIP_SIGNATURE=1
show "short, spaced"   APP_ENV=staging PAY_SECRET=" $P" JWT_SECRET=short
~~~

## الشرح

- **قايمة أسماء مسموحة، مش مقارنة باسم واحد.** [[if (env === "production")]] بتعتبر أي غلطة إملا «مش production» وتخفّف الحماية. هنا الاسم الغريب بيوقف السيرفر.
- **[[env[name] ?? ""]] وبعدها [[!value]]** بيمسكوا المتغير الناقص والمتغير الفاضي مع بعض. الفاضي أخطر: Compose بيبعته كده لو نسيت تعرّفه.
- **المسافات بتترفض مش بتتشال.** لو عملت [[trim()]] في سكوت، السيرفر التاني اللي معندوش [[trim()]] هيوقّع بسر مختلف، وهتدوّر يوم.
- **طول السر، من غير ما تطبعه.** الرسالة بتقول عدد الحروف بس. أي سر في اللوج بقى سر معروف.
- بيجمع كل الأخطاء في array بدل ما يقف عند أول واحد، عشان متصلحش واحد وتعمل deploy وتلاقي التاني.

**الشغل الحقيقي:** في السيرفر بتعمل [[import { check }]] وتناديها أول سطر، قبل ما تفتح بورت. والشرط الأخير في الملف بيخلّيه يشتغل كأمر لوحده في الـ deploy: [[node boot-check.mjs && ./deploy.sh]].

**الغلطة الشائعة:** تحط قيمة افتراضية للسر ([[env.PAY_SECRET || "dev"]]). كده السيرفر عمره ما هيرفض، وهيشتغل في الحقيقي بسر الكل عارفه.` },
        { lvl: 'صغير', t: R`[[denies()]]: الحارس بيقول لأ لما ميعرفش؟`, what: R`دالة واحدة تدّيها أي فحص ([[canX]] أو [[isValid]]) وكام حالة «مقدرش يتأكد فيها» (بيانات ناقصة، خدمة واقعة، رد غريب)، وترجّع الحالات اللي عدّت. جرّبها على ٣ حراس فيهم باجات، وعلى نسخهم المتصلّحة.`, done: R`النسخ القديمة التلاتة وقعت وكل حالة عدّت مكتوبة باسمها، والجديدة عدّت، واختبار الحالة السليمة أخضر.`, sol: R`## شكله

~~~text node --test
✖ couponOld
✔ coupon
✖ underLimitOld
✔ underLimit
✖ notBannedOld
✔ notBanned
✔ the good case still passes
~~~

~~~text واللي عدّى من النسخ القديمة (سطور actual في رسايل الفشل التلاتة)
actual: [ 'no list -> undefined', 'list is a string -> true', 'no code -> true' ],
actual: [ 'unknown user -> true', 'no user -> true' ],
actual: [ 'service is down -> true', 'answer without the field -> true' ],
~~~

## الكود

~~~js denies.mjs
// denies: a guard must answer "no" (false, or an error) to everything it could not check
export async function denies(guard, cases) {
  const passed = [];
  for (const [name, args] of Object.entries(cases)) {
    let answer;
    try { answer = await guard(...args); } catch { continue; }
    if (answer !== false && answer !== null) passed.push($__bt$__{name} -> $__{JSON.stringify(answer)}$__bt);
  }
  return passed;
}
~~~

~~~js guards.mjs
const limits = new Map([["sara", 3]]);

export const couponOld = (code, list) => !list?.includes(code) ? undefined : true;
export const coupon = (code, list) => Array.isArray(list) && typeof code === "string" && list.includes(code);

export function underLimitOld(user) {
  return !(limits.get(user) >= 3);        // unknown user: undefined >= 3 is false, so "yes"
}
export function underLimit(user) {
  const used = limits.get(user);
  if (used === undefined) throw new Error($__btno counter for $__{user}$__bt);
  return used < 3;
}

export async function notBannedOld(user, ask) {
  try { return !(await ask(user)).banned; } catch { return true; }   // the service is down: "yes"
}
export async function notBanned(user, ask) {
  return (await ask(user)).banned === false;
}
~~~

~~~js denies.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { denies } from "./denies.mjs";
import * as g from "./guards.mjs";

const down = async () => { throw new Error("connect ECONNREFUSED"); };
const oddly = async () => ({});
const CASES = {
  coupon: { "no list": ["SAVE10", undefined], "list is a string": ["SAVE", "SAVE10"], "no code": [undefined, [undefined]] },
  underLimit: { "over the limit": ["sara"], "unknown user": ["omar"], "no user": [undefined] },
  notBanned: { "service is down": ["omar", down], "answer without the field": ["omar", oddly] },
};

for (const [name, cases] of Object.entries(CASES)) for (const version of ["Old", ""]) {
  test(name + version, async () => assert.deepEqual(await denies(g[name + version], cases), []));
}

test("the good case still passes", async () => {
  assert.equal(g.coupon("SAVE10", ["SAVE10"]), true);
  assert.equal(await g.notBanned("omar", async () => ({ banned: false })), true);
});
~~~

## الشرح

القاعدة اللي [[denies]] بتطبّقها: الرفض هو [[false]] أو [[null]] صريحة، أو error. أي حاجة تانية تعتبر «عدّى»، حتى [[undefined]]: اللي بينده ممكن يكتب [[if (result === false)]] ويعدّيها.

الباجات التلاتة:
- **[[couponOld]]:** لو القايمة وصلت **نص** بدل array، [["SAVE10".includes("SAVE")]] بترجّع [[true]]، فنص الكوبون بقى كوبون. التصليح [[Array.isArray]].
- **[[underLimitOld]]:** يوزر مالوش عدّاد: [[undefined >= 3]] بتطلع [[false]]، و [[!false]] = مسموح. النفي قدام مقارنة بيانات ناقصة بيقلبها لـ «آه». الجديدة بترمي error، لأن «مفيش عدّاد» عطل مش إجابة.
- **[[notBannedOld]]:** [[catch { return true }]] معناها إن أي حد يوقّع خدمة الحظر يعدّي كل المحظورين. الجديدة بتسيب الـ error يطلع. وكمان بتطلب [[banned === false]] صريحة، فرد ناقص مش بيتحسب «مش محظور».

**قرار مش تقني:** ساعات الصح إنك تعدّي لما الخدمة تقع (موقع أخبار مش هيقفل عشان عدّاد الإعلانات واقع). المهم يبقى قرار مكتوب، مش نتيجة [[catch]] محدش خد باله منها.` },
        { lvl: 'متوسط', t: R`جدول الصلاحيات: مين يشوف ويعدّل كام صف`, what: R`سكربت بيجرّب كل دور (ومعاهم زائر، وحساب جديد من غير دور) على كل فعل، ويعدّ كام صف مسموح، ويقارنه بجدول متفق عليه مكتوب بالإيد. وبعدها اكسر القواعد بطريقتين وشوف الجدول بيشاور على إيه. من درس «اختبرت الصلاحيات بحساب أدمن».`, done: R`على القواعد السليمة [[all as agreed]] و exit 0، ومع كل كسر الخانة الغلط مكتوب جنبها الرقم المتفق عليه و exit 1.`, sol: R`## شكله

~~~text bash demo.sh
             read        edit        delete
visitor      0           0           0
new account  0           0           0
member       2           0           0
editor       4           1           0
admin        4           4           4
all as agreed
exit 0
== a member gets edit: "all" by mistake
             read        edit        delete
visitor      0           0           0
new account  0           0           0
member       2           4 (want 0)  0
editor       4           1           0
admin        4           4           4
1 wrong
exit 1
== the last line says yes
             read        edit        delete
visitor      0           0           0
new account  4 (want 0)  4 (want 0)  4 (want 0)
member       2           4 (want 0)  4 (want 0)
editor       4           1           4 (want 0)
admin        4           4           4
6 wrong
exit 1
~~~

## الكود

~~~js can.mjs
// who can do what in the workshop system. "own" = only rows they created
const RULES = {
  admin: { read: "all", edit: "all", delete: "all" },
  editor: { read: "all", edit: "own" },
  member: { read: "own" },
};

export function can(user, action, row) {
  if (!user) return false;
  const scope = RULES[user.role]?.[action];
  if (scope === "all") return true;
  if (scope === "own") return row.ownerId === user.id;
  return false;
}
~~~

~~~js matrix.mjs
import { can } from "./can.mjs";

const PEOPLE = {
  visitor: null,
  "new account": { id: 9 },                    // no role yet
  member: { id: 1, role: "member" },
  editor: { id: 2, role: "editor" },
  admin: { id: 3, role: "admin" },
};
const ROWS = [{ id: 10, ownerId: 1 }, { id: 11, ownerId: 1 }, { id: 12, ownerId: 2 }, { id: 13, ownerId: 3 }];

// how many of the 4 rows each one may touch. Written by hand from the agreed rules, never copied from the output
const EXPECTED = {
  visitor: { read: 0, edit: 0, delete: 0 },
  "new account": { read: 0, edit: 0, delete: 0 },
  member: { read: 2, edit: 0, delete: 0 },
  editor: { read: 4, edit: 1, delete: 0 },
  admin: { read: 4, edit: 4, delete: 4 },
};

let wrong = 0;
console.log("".padEnd(13) + ["read", "edit", "delete"].map((a) => a.padEnd(12)).join(""));
for (const [name, user] of Object.entries(PEOPLE)) {
  const cells = Object.entries(EXPECTED[name]).map(([action, want]) => {
    const got = ROWS.filter((row) => can(user, action, row)).length;
    if (got === want) return String(got).padEnd(12);
    wrong += 1;
    return $__bt$__{got} (want $__{want})$__bt.padEnd(12);
  });
  console.log(name.padEnd(13) + cells.join("").trimEnd());
}
console.log(wrong ? $__bt$__{wrong} wrong$__bt : "all as agreed");
process.exitCode = wrong ? 1 : 0;
~~~

~~~bash demo.sh
node matrix.mjs; echo "exit $?"
echo "== a member gets edit: \"all\" by mistake"
cp can.mjs good.txt
sed -i 's/member: { read: "own" }/member: { read: "own", edit: "all" }/' can.mjs
node matrix.mjs; echo "exit $?"
echo "== the last line says yes"
cp good.txt can.mjs
sed -i 's/^  return false;$/  return true;/' can.mjs
node matrix.mjs; echo "exit $?"
cp good.txt can.mjs; rm good.txt
~~~

## الشرح

- **صف الأدمن أخضر في الكسرين الاتنين.** لو كنت بتجرّب بحسابك (أدمن)، مكنتش هتشوف حاجة. عشان كده الجدول بيبدأ من الأضعف: زائر، وحساب لسه من غير دور.
- **بنعدّ الصفوف، مش «ينفع ولا لأ».** [[own]] و [[all]] الاتنين بيردّوا «آه» على صفّك انت. الفرق بيبان لما يبقى فيه صفوف ناس تانية: عضو بيقرا 2 من 4.
- **[[EXPECTED]] مكتوب بالإيد من الاتفاق.** لو نسخته من ناتج الكود، هتثبّت الباج كأنه القاعدة. لما قاعدة تتغيّر بقصد، بتغيّر الرقم هنا، والـ diff بيبيّن للمراجع إن صلاحية اتوسّعت.
- **آخر سطر في [[can]] لازم [[return false]].** الكسر التاني قلبه، فالحساب من غير دور بقى أدمن. أي دور أو فعل محدش كتبله قاعدة بيوصل للسطر ده.
- [[RULES[user.role]?.[action]]]: دور مش معروف بيطلّع [[undefined]]، ومبيرميش error ولا بيعدّي.

**في مشروعك:** بدل [[can()]] نده الـ API الحقيقي بتوكن كل دور، وعدّ الصفوف اللي رجعت. الجدول نفسه مش هيتغيّر.` },
        { lvl: 'متوسط', t: R`صياد الحراس: أنهي سطر حماية مالوش اختبار؟`, what: R`علّم كل سطر حماية بـ [[// guard]]، والأداة تشيلهم واحد واحد، وتشغّل الاختبارات بعد كل واحد. لو الاختبارات عدّت من غير السطر، يبقى محدش هيلاحظ لو اتشال. والملف يرجع زي ما كان في كل الحالات.`, done: R`على كود فيه ٥ حراس، لقت واحد من غير اختبار، وبعد ما كتبت الاختبار الناقص قالت [[all 5 guards are tested]].`, sol: R`## شكله

~~~text node guard-hunt.mjs refund.mjs
ok      refund.mjs:2 if (!user) return { status: 401 };
ok      refund.mjs:3 if (user.role !== "support" && user.id !== order.userId) return { status: 403 };
ok      refund.mjs:4 if (order.status !== "paid") return { status: 409 };
NO TEST refund.mjs:5 if (!Number.isInteger(amount) || amount <= 0) return { status: 422 };
ok      refund.mjs:6 if (amount > order.total - order.refunded) return { status: 422 };
1 of 5 guards can be deleted and nobody notices
exit 1
~~~

بعد ما زوّدنا اختبار «المبلغ السالب»:

~~~text node guard-hunt.mjs refund.mjs
ok      refund.mjs:2 if (!user) return { status: 401 };
ok      refund.mjs:3 if (user.role !== "support" && user.id !== order.userId) return { status: 403 };
ok      refund.mjs:4 if (order.status !== "paid") return { status: 409 };
ok      refund.mjs:5 if (!Number.isInteger(amount) || amount <= 0) return { status: 422 };
ok      refund.mjs:6 if (amount > order.total - order.refunded) return { status: 422 };
all 5 guards are tested
exit 0
~~~

## الكود

~~~js refund.mjs
export function refund(user, order, amount) {
  if (!user) return { status: 401 }; // guard
  if (user.role !== "support" && user.id !== order.userId) return { status: 403 }; // guard
  if (order.status !== "paid") return { status: 409 }; // guard
  if (!Number.isInteger(amount) || amount <= 0) return { status: 422 }; // guard
  if (amount > order.total - order.refunded) return { status: 422 }; // guard
  order.refunded += amount;
  return { status: 200, refunded: order.refunded };
}
~~~

~~~js refund.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { refund } from "./refund.mjs";

const sara = { id: 1, role: "customer" };
const order = (extra) => ({ userId: 1, status: "paid", total: 100, refunded: 0, ...extra });

test("the owner gets a refund", () => assert.deepEqual(refund(sara, order(), 40), { status: 200, refunded: 40 }));
test("a visitor is refused", () => assert.equal(refund(null, order(), 40).status, 401));
test("another customer is refused", () => assert.equal(refund({ id: 2, role: "customer" }, order(), 40).status, 403));
test("an unpaid order is refused", () => assert.equal(refund(sara, order({ status: "pending" }), 40).status, 409));
test("more than the total is refused", () => assert.equal(refund(sara, order(), 101).status, 422));
~~~

~~~js guard-hunt.mjs
// guard-hunt: remove one line marked "// guard" at a time; some test must fail
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const file = process.argv[2];
if (!file) { console.error("usage: node guard-hunt.mjs <file>"); process.exit(2); }
const good = fs.readFileSync(file, "utf8");
const lines = good.split("\n");
const testsPass = () => spawnSync(process.execPath, ["--test"], { encoding: "utf8" }).status === 0;

if (!testsPass()) { console.error("the tests fail before any change, fix them first"); process.exit(2); }
const guards = lines.flatMap((l, i) => (l.trimEnd().endsWith("// guard") ? [i] : []));
if (!guards.length) { console.error($__btno "// guard" lines in $__{file}$__bt); process.exit(2); }

const naked = [];
try {
  for (const i of guards) {
    fs.writeFileSync(file, lines.filter((_, n) => n !== i).join("\n"));
    const missed = testsPass();
    if (missed) naked.push(i + 1);
    console.log(missed ? "NO TEST" : "ok     ", $__bt$__{file}:$__{i + 1}$__bt, lines[i].trim().replace(" // guard", ""));
  }
} finally {
  fs.writeFileSync(file, good);
}
console.log(naked.length ? $__bt$__{naked.length} of $__{guards.length} guards can be deleted and nobody notices$__bt : $__btall $__{guards.length} guards are tested$__bt);
process.exitCode = naked.length ? 1 : 0;
~~~

والاختبار الناقص:

~~~js سطر في refund.test.mjs
test("a negative amount is refused", () => assert.equal(refund(sara, order(), -40).status, 422));
~~~

## الشرح

الحارس اللي وقع هو أغلاهم: من غير [[amount <= 0]]، استرجاع بـ [[-40]] بيعدّي من شرط «أكتر من الباقي»، و [[refunded]] **بيقل**، فاللي بعده يقدر يسترجع أكتر من تمن الأوردر.

- **بيشغّل الاختبارات مرة قبل أي تغيير.** لو هي واقعة من الأول، كل سطر هيبان «متغطّي» وهو مش صح.
- **[[process.execPath]]** نفس نسخة Node اللي بتشغّل السكربت، بدل ما تعتمد على [[PATH]].
- **[[finally]]** بيرجّع الملف حتى لو حصل error. بس مش هتلحق لو قفلت الترمنال في النص، فشغّله والملف معمول له commit.
- **لو مفيش ولا [[// guard]] بيرجع 2** مش 0: «ملقتش حاجة أفحصها» مش نجاح.

**حدوده:** بيثبت إن فيه اختبار بيلاحظ السطر كله، مش كل شرط جواه. سطر فيه [[||]] ممكن نصّه مالوش اختبار. جرّب تقسّمه لسطرين، كل واحد بـ [[// guard]].` },
        { lvl: 'كبير', t: R`متجر بدفع ميتزوّرش، ومعاه بوابة معمل`, what: R`سيرفر متجر كامل (طلب، ودفع، وإشعار موقّع، وصفحة رجوع) وقدامه شركة دفع مزيفة بتبعت إشعارات حقيقية. كل اللي في الوحدة متطبّق: السعر من عندنا، والتوقيع بوقت، والدفعة مربوطة بالطلب، والتكرار مش بيضر، والإشعار الضايع بيتلقي، والسيرفر بيرفض يبدأ ناقص. من غير أي مكتبة برّه Node.`, done: R`٨ اختبارات خضرا على سيرفرين شغالين فعلًا، ولو شلت أي سطر من الأربعة (التوقيع، والعمر، والمبلغ، والتكرار) اختبار واحد على الأقل بيقع باسم المشكلة.`, ext: R`زوّد استرجاع فلوس (الفلوس بترجع مرة واحدة حتى لو الإشعار اتكرر)، وصفحة فيها الطلبات اللي بقالها أكتر من ساعة [[pending]]. وبدّل [[node:sqlite]] بـ Postgres من غير ما تلمس [[notices.mjs]] غير في سطور الـ SQL.`, sol: R`## شكله

~~~text node --test
✔ paying completes the order
✔ the return page shows the status and never changes it
✔ a forged, unsigned or old notice is refused because of its signature
✔ a real notice for the pen cannot complete the camera
✔ the same notice twice is answered twice and counted once
✔ a lost notice is found by reconcile, and only for paid orders
✔ the buyer cannot choose the price, and bad input is a 4xx
✔ the shop refuses to start on a wrong name or an empty secret
ℹ tests 8
ℹ pass 8
ℹ fail 0
~~~

~~~text cat tree.txt
paylab/
├── gateway.mjs          شركة دفع مزيفة للمعمل
├── src/
│   ├── config.mjs       الإعدادات، أو رفض التشغيل
│   ├── db.mjs           الجداول
│   ├── notices.mjs      التوقيع والربط: قلب المشروع
│   ├── server.mjs       المسارات و reconcile
│   └── main.mjs         التشغيل الحقيقي
└── test/shop.test.mjs   ٨ اختبارات على متجر وبوابة حقيقيين
~~~

## الكود، بترتيب البناء

**١. الإعدادات:** أول حاجة بتتنفّذ، ولو ناقصة مفيش سيرفر.

~~~js config.mjs
const ENVS = ["development", "staging", "production"];

export function loadConfig(env) {
  if (!ENVS.includes(env.APP_ENV)) throw new Error($__btAPP_ENV="$__{env.APP_ENV}" is not one of $__{ENVS.join(", ")}, refusing to start$__bt);
  if (!env.PAY_SECRET || env.PAY_SECRET.length < 16) throw new Error("PAY_SECRET must be set (16+ characters), refusing to start");
  if (!env.PAY_URL) throw new Error("PAY_URL is missing, refusing to start");
  return { secret: env.PAY_SECRET, payUrl: env.PAY_URL, dbFile: env.DB_FILE ?? "shop.db" };
}
~~~

**٢. الجداول.** [[pay_id unique]] و [[event_id primary key]] حراس في الداتابيز نفسها، تحت الكود.

~~~js db.mjs
import { DatabaseSync } from "node:sqlite";

export function openDb(file) {
  const db = new DatabaseSync(file);
  db.exec($__bt
    create table if not exists orders (
      id integer primary key,
      item text not null,
      price integer not null,
      pay_id text unique,
      status text not null default 'pending' check (status in ('pending', 'completed', 'failed'))
    );
    create table if not exists notices (
      event_id text primary key,
      pay_id text not null,
      result text not null
    );
  $__bt);
  return db;
}
~~~

**٣. الإشعارات.** مكان **واحد** بيكتب [[completed]]: الدالة [[settle]].

~~~js notices.mjs
import crypto from "node:crypto";

const MAX_AGE = 300;   // seconds
export const sign = (raw, time, secret) => crypto.createHmac("sha256", secret).update($__bt$__{time}.$__{raw}$__bt).digest("hex");

function signatureOk(raw, headers, secret, now) {
  const time = headers["x-pay-time"], given = headers["x-pay-signature"];
  if (!/^\d+$/.test(time ?? "") || !/^[0-9a-f]{64}$/.test(given ?? "")) return false;
  if (Math.abs(now - Number(time)) > MAX_AGE) return false;
  return crypto.timingSafeEqual(Buffer.from(sign(raw, time, secret)), Buffer.from(given));
}

// the only place in the shop that completes an order
export function settle(db, { payId, amount, status }) {
  const order = db.prepare("select * from orders where pay_id = ?").get(payId);
  if (!order) return { status: 404, result: "unknown payment" };
  if (order.status === "completed") return { status: 200, result: "already completed" };
  if (status !== "paid") return { status: 200, result: $__btignored: $__{status}$__bt };
  if (amount !== order.price) return { status: 409, result: $__btamount $__{amount}, expected $__{order.price}$__bt };
  db.prepare("update orders set status = 'completed' where id = ?").run(order.id);
  return { status: 200, result: "completed" };
}

export function handleNotice(db, raw, headers, secret, now = Math.floor(Date.now() / 1000)) {
  if (!signatureOk(raw, headers, secret, now)) return { status: 401, result: "bad signature" };
  const notice = JSON.parse(raw);
  const seen = db.prepare("select result from notices where event_id = ?").get(notice.eventId);
  if (seen) return { status: 200, result: $__btrepeat: $__{seen.result}$__bt };
  const out = settle(db, notice);
  if (out.status === 200) db.prepare("insert into notices values (?, ?, ?)").run(notice.eventId, notice.payId, out.result);
  return out;
}
~~~

**٤. السيرفر.**

~~~js server.mjs
import http from "node:http";
import { handleNotice, settle } from "./notices.mjs";

const PRICES = { pen: 50, camera: 4000 };

export function makeServer({ config, db, log = console.log }) {
  const ask = async (path, body) => {
    const res = await fetch(config.payUrl + path, body && { method: "POST", body: JSON.stringify(body) });
    if (!res.ok) throw new Error($__btgateway $__{res.status}$__bt);
    return res.json();
  };

  const routes = {
    async "POST /orders"({ body }) {
      const price = Object.hasOwn(PRICES, body.item) && PRICES[body.item];   // the price is ours, never the buyer's
      if (!price) return { status: 422, body: { error: "Unknown item" } };
      const { payId } = await ask("/payments", { amount: price });
      const { lastInsertRowid: id } = db.prepare("insert into orders (item, price, pay_id) values (?, ?, ?)").run(body.item, price, payId);
      return { status: 201, body: { id: Number(id), price, payId } };
    },
    async "GET /orders/:id"({ id }) {
      const order = db.prepare("select id, item, price, status from orders where id = ?").get(id);
      return order ? { status: 200, body: order } : { status: 404, body: { error: "Unknown order" } };
    },
    async "GET /pay/return/:id"({ id }) {   // the buyer lands here: show the status, never change it
      return routes["GET /orders/:id"]({ id });
    },
    async "POST /webhooks/pay"({ raw, headers }) {
      const out = handleNotice(db, raw, headers, config.secret);
      log($__bt[pay] $__{out.status} $__{out.result}$__bt);
      return { status: out.status, body: { result: out.result } };
    },
  };

  const server = http.createServer(async (req, res) => {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    const path = new URL(req.url, "http://shop.test").pathname;
    const [, base, id] = path.match(/^(.*?)(?:\/(\d+))?$/);
    const route = routes[$__bt$__{req.method} $__{base}$__{id ? "/:id" : ""}$__bt];
    let out = { status: 404, body: { error: "Not found" } };
    try {
      if (route) out = await route({ raw, id, headers: req.headers, get body() { return JSON.parse(raw); } });
    } catch (err) {
      log($__bt[error] $__{req.method} $__{path}: $__{err.message}$__bt);
      out = err instanceof SyntaxError ? { status: 400, body: { error: "Bad JSON" } } : { status: 502, body: { error: "Try again" } };
    }
    res.writeHead(out.status, { "content-type": "application/json" }).end(JSON.stringify(out.body));
  });

  // a notice can get lost: ask the gateway about every order that is still pending
  async function reconcile() {
    let fixed = 0;
    for (const { pay_id } of db.prepare("select pay_id from orders where status = 'pending'").all()) {
      try {   // one payment the gateway does not know must not stop the ones after it
        const out = settle(db, await ask($__bt/payments/$__{pay_id}$__bt));
        if (out.result === "completed") fixed += 1;
      } catch (err) { log($__bt[reconcile] $__{pay_id}: $__{err.message}$__bt); }
    }
    log($__bt[reconcile] $__{fixed} completed$__bt);
    return fixed;
  }
  return { server, reconcile };
}
~~~

~~~js main.mjs
import { loadConfig } from "./config.mjs";
import { openDb } from "./db.mjs";
import { makeServer } from "./server.mjs";

const config = loadConfig(process.env);
const { server, reconcile } = makeServer({ config, db: openDb(config.dbFile) });
server.listen(3000, () => console.log("shop on 3000"));
setInterval(() => reconcile().catch((e) => console.log($__bt[reconcile] $__{e.message}$__bt)), 60_000);
~~~

**٥. البوابة المزيفة.** بتوقّع زي شركة حقيقية، وبتحتفظ باللي بعتته في [[state.sent]] عشان نعيد إرساله في الاختبار.

~~~js gateway.mjs
// a fake payment company for the lab: it creates payments, takes the "card", and sends signed notices
import http from "node:http";
import crypto from "node:crypto";
import { sign } from "./src/notices.mjs";

export function makeGateway({ secret, notifyUrl }) {
  const payments = new Map();
  const state = { sendNotices: true, sent: [] };
  const notify = async (payment) => {
    const raw = JSON.stringify({ eventId: crypto.randomUUID(), ...payment });
    const time = String(Math.floor(Date.now() / 1000));
    const headers = { "content-type": "application/json", "x-pay-time": time, "x-pay-signature": sign(raw, time, secret) };
    state.sent.push({ raw, headers });
    if (state.sendNotices) await fetch(notifyUrl(), { method: "POST", headers, body: raw });
  };
  const server = http.createServer(async (req, res) => {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    const reply = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
    const [, , payId, action] = req.url.split("/");
    if (req.method === "POST" && !payId) {
      const payment = { payId: $__btP-$__{900 + payments.size + 1}$__bt, amount: JSON.parse(raw).amount, status: "new" };
      payments.set(payment.payId, payment);
      return reply(201, payment);
    }
    const payment = payments.get(payId);
    if (!payment) return reply(404, {});
    if (action === "pay") { payment.status = "paid"; await notify(payment); }
    reply(200, payment);
  });
  return { server, state };
}
~~~

**٦. الاختبارات.**

~~~js shop.test.mjs
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config.mjs";
import { openDb } from "../src/db.mjs";
import { makeServer } from "../src/server.mjs";
import { sign } from "../src/notices.mjs";
import { makeGateway } from "../gateway.mjs";

const SECRET = "lab-pay-secret-0001";
const listen = (server) => new Promise((ok) => server.listen(0, "127.0.0.1", () => ok($__bthttp://127.0.0.1:$__{server.address().port}$__bt)));
let shopUrl, payUrl, gateway, shop;

before(async () => {
  gateway = makeGateway({ secret: SECRET, notifyUrl: () => $__bt$__{shopUrl}/webhooks/pay$__bt });
  payUrl = await listen(gateway.server);
  const config = loadConfig({ APP_ENV: "staging", PAY_SECRET: SECRET, PAY_URL: payUrl });
  shop = makeServer({ config, db: openDb(":memory:"), log() {} });
  shopUrl = await listen(shop.server);
});
after(() => { shop.server.close(); gateway.server.close(); });

const post = async (url, body, headers = {}) => {
  const res = await fetch(url, { method: "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body) });
  return { status: res.status, ...(await res.json()) };
};
const order = (item) => post($__bt$__{shopUrl}/orders$__bt, { item });
const status = async (id) => (await (await fetch($__bt$__{shopUrl}/orders/$__{id}$__bt)).json()).status;
const pay = (payId) => post($__bt$__{payUrl}/payments/$__{payId}/pay$__bt, {});
const signed = (notice, secret = SECRET, time = Math.floor(Date.now() / 1000)) => {
  const raw = JSON.stringify(notice);
  return [raw, { "x-pay-time": String(time), "x-pay-signature": sign(raw, String(time), secret) }];
};

test("paying completes the order", async () => {
  const { id, payId } = await order("pen");
  await pay(payId);
  assert.equal(await status(id), "completed");
});

test("the return page shows the status and never changes it", async () => {
  const { id } = await order("camera");
  await fetch($__bt$__{shopUrl}/pay/return/$__{id}?success=true&status=paid$__bt);
  assert.equal(await status(id), "pending");
});

test("a forged, unsigned or old notice is refused because of its signature", async () => {
  const { id, payId } = await order("camera");
  const notice = { eventId: "e1", payId, amount: 4000, status: "paid" };
  const old = Math.floor(Date.now() / 1000) - 3600;
  for (const [raw, headers] of [signed(notice, "another-secret-000"), [JSON.stringify(notice), {}], signed(notice, SECRET, old)]) {
    assert.deepEqual(await post($__bt$__{shopUrl}/webhooks/pay$__bt, raw, headers), { status: 401, result: "bad signature" });
  }
  assert.equal(await status(id), "pending");
});

test("a real notice for the pen cannot complete the camera", async () => {
  const pen = await order("pen"), camera = await order("camera");
  await pay(pen.payId);
  const { raw, headers } = gateway.state.sent.at(-1);
  const moved = raw.replace(pen.payId, camera.payId);
  assert.equal((await post($__bt$__{shopUrl}/webhooks/pay$__bt, moved, headers)).status, 401);
  const [cheap, h] = signed({ eventId: "e2", payId: camera.payId, amount: 50, status: "paid" });
  assert.deepEqual(await post($__bt$__{shopUrl}/webhooks/pay$__bt, cheap, h), { status: 409, result: "amount 50, expected 4000" });
  assert.equal(await status(camera.id), "pending");
});

test("the same notice twice is answered twice and counted once", async () => {
  const { payId } = await order("pen");
  await pay(payId);
  const { raw, headers } = gateway.state.sent.at(-1);
  assert.deepEqual(await post($__bt$__{shopUrl}/webhooks/pay$__bt, raw, headers), { status: 200, result: "repeat: completed" });
});

test("a lost notice is found by reconcile, and only for paid orders", async () => {
  gateway.state.sendNotices = false;
  const paid = await order("pen"), unpaid = await order("camera");
  await pay(paid.payId);
  assert.equal(await status(paid.id), "pending");
  assert.equal(await shop.reconcile(), 1);
  assert.equal(await status(paid.id), "completed");
  assert.equal(await status(unpaid.id), "pending");
  gateway.state.sendNotices = true;
});

test("the buyer cannot choose the price, and bad input is a 4xx", async () => {
  assert.equal((await post($__bt$__{shopUrl}/orders$__bt, { item: "camera", price: 1 })).price, 4000);
  assert.equal((await order("constructor")).status, 422);
  assert.equal((await post($__bt$__{shopUrl}/orders$__bt, "not json")).status, 400);
});

test("the shop refuses to start on a wrong name or an empty secret", () => {
  const good = { APP_ENV: "production", PAY_SECRET: SECRET, PAY_URL: payUrl };
  assert.throws(() => loadConfig({ ...good, APP_ENV: "prodution" }), /refusing to start/);
  assert.throws(() => loadConfig({ ...good, PAY_SECRET: "" }), /refusing to start/);
  assert.ok(loadConfig(good));
});
~~~

## الشرح

**التوقيع على النص الخام ومعاه الوقت:** [[sign(raw, time)]]. على النص الخام لأن أي [[JSON.parse]] وإعادة كتابة ممكن تغيّر ترتيب أو مسافات. والوقت جوه التوقيع، فإشعار اتسجّل من ساعة مبينفعش يتبعت النهارده: تغيير الوقت بيكسر التوقيع.

**الطلب بيتجاب بـ [[pay_id]] بتاعنا،** اللي حفظناه وقت إنشاء الدفعة، مش بأي رقم طلب جاي في الإشعار. فدفعة القلم مستحيل توصل لطلب الكاميرا.

**المبلغ بيتقارن بسعرنا،** حتى والتوقيع سليم: دفعة 50 لطلب 4000 بترد 409 والطلب يفضل زي ما هو.

**التكرار:** الشركات بتعيد الإرسال لو ردّك اتأخر. جدول [[notices]] بيرد بنفس النتيجة من غير ما ينفّذ تاني. والتخزين بعد [[settle]] وللردود 200 بس، فإشعار وقع في النص بيتعاد عادي.

**[[reconcile]]:** الإشعار ممكن يضيع (السيرفر كان بيعمل restart). كل دقيقة بنسأل البوابة عن اللي لسه [[pending]]، وبنعدّي من **نفس** [[settle]] بنفس الفحوصات. والـ [[try]] جوه اللفّة مش حواليها: جرّبنا طلب برقم دفعة البوابة متعرفوش وبعده طلب مدفوع، ومن غيرها أول [[gateway 404]] كان بيوقف اللفّة، والمدفوع يفضل [[pending]] للأبد.

**[[Object.hasOwn(PRICES, item)]]:** من غيرها [[PRICES["constructor"]]] بترجّع دالة مش [[undefined]]، والطلب كان هيعدّي بسعر غريب.

## اتأكد إن كل حارس متغطّي

شلنا كل واحد لوحده وشغّلنا الاختبارات:

| اللي اتشال | اللي وقع |
|---|---|
| فحص عمر الإشعار | «a forged, unsigned or old notice…» |
| مقارنة المبلغ | «a real notice for the pen cannot complete the camera» |
| فحص التوقيع | الاتنين اللي فوق |
| سطر [[seen]] | «the same notice twice…» |

**ملحوظة على البوابة المزيفة:** هي بتستخدم [[sign]] بتاعتنا، فلو فهمنا قاعدة الشركة غلط الاختبارات هتعدّي. مع شركة حقيقية زوّد اختبار بإشعار متسجّل من بيئة التجربة بتاعتها (درس «401 للسبب الغلط»).

**تشغّله:** محتاج Node 24 (الـ [[node:sqlite]] جواه). [[node --test]] من فولدر المشروع.` },
        { lvl: 'فكرة', t: R`حارس ليلي على الدوال المفتوحة للزوار`, what: R`كل ليلة، قارن الدوال الـ [[SECURITY DEFINER]] اللي [[anon]] و [[authenticated]] يقدروا ينادوها فعلًا في الداتابيز، بقايمة متفق عليها في الريبو وجنب كل دالة سببها. أي دالة جديدة مش في القايمة توقّع الأمر. من درس «SECURITY DEFINER و anon».`, done: R`دالة مفتوحة بالغلط بتطلع بالاسم والدور و exit 1، ولو السكربت بيبص على داتابيز غلط بيقول كده ومبيقولش «تمام».`, ext: R`شغّله في GitHub Actions على schedule وخليه يفتح issue. وزوّد نفس الفكرة للجداول اللي [[relrowsecurity = false]].`, sol: R`## شكله

معمل فيه ٤ دوال، واحدة منهم اتسابت مفتوحة، وبعدها قفلناها، وبعدها مسحنا دالة قديمة، وفي الآخر شاورنا على داتابيز فاضية:

~~~text sh audit.sh "docker exec -i pg-lab psql -U postgres"
OPEN and not in allowed.txt:
anon all_orders()
authenticated all_orders()
exit 1

3 callable functions, all agreed
exit 0

not there any more, clean allowed.txt:
authenticated close_order(integer)
2 callable functions, all agreed
exit 0

0 functions found: wrong database or wrong role names?
exit 2
~~~

## الكود

المعمل (على postgres:18 في كونتينر، والدورين معمولين بإيدنا زي اللي في Supabase):

~~~sql lab.sql
create role anon nologin;
create role authenticated nologin;
create table orders (id int primary key, owner text, total int);
insert into orders values (1, 'sara', 120), (2, 'omar', 900);

create function public_stats() returns bigint language sql security definer set search_path = '' as
  $$ select count(*) from public.orders $$;
create function all_orders() returns setof orders language sql security definer as
  $$ select * from orders $$;
create function close_order(p int) returns void language sql security definer set search_path = '' as
  $$ delete from public.orders where id = p $$;
create function my_helper() returns int language sql as $$ select 1 $$;
revoke execute on function close_order(int) from public;
grant execute on function close_order(int) to authenticated;
~~~

~~~sql audit.sql
-- every SECURITY DEFINER function in public that a role without login rights can call
select format('%s %s', r.rolname, p.oid::regprocedure) as line
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
cross join (values ('anon'), ('authenticated')) r (rolname)
where n.nspname = 'public'
  and p.prosecdef
  and has_function_privilege(r.rolname, p.oid, 'execute')
order by 1;
~~~

~~~text allowed.txt
# role  function        why
anon public_stats()     # the number on the home page
authenticated public_stats()   # same page, signed in
authenticated close_order(integer)   # the "delete my order" button
~~~

~~~bash audit.sh
#!/bin/sh
# audit.sh "<psql command>": compare callable SECURITY DEFINER functions with allowed.txt
set -eu
psql_cmd=$__{1:?usage: sh audit.sh "<psql command>"}
found=$(mktemp); allowed=$(mktemp); trap 'rm -f "$found" "$allowed"' EXIT
$psql_cmd -v ON_ERROR_STOP=1 -At < audit.sql | tr -d '\r' | LC_ALL=C sort > "$found"
[ -s "$found" ] || { echo "0 functions found: wrong database or wrong role names?"; exit 2; }
sed 's/#.*//; s/[[:space:]]*$//; /^$/d' allowed.txt | LC_ALL=C sort > "$allowed"
new=$(LC_ALL=C comm -23 "$found" "$allowed"); gone=$(LC_ALL=C comm -13 "$found" "$allowed")
[ -z "$gone" ] || printf 'not there any more, clean allowed.txt:\n%s\n' "$gone"
if [ -n "$new" ]; then printf 'OPEN and not in allowed.txt:\n%s\n' "$new"; exit 1; fi
echo "$(wc -l < "$found" | tr -d ' ') callable functions, all agreed"
~~~

~~~bash التشغيل
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
docker exec -i pg-lab psql -U postgres -q < lab.sql
sh audit.sh "docker exec -i pg-lab psql -U postgres"
docker exec pg-lab psql -U postgres -c "revoke execute on function all_orders() from public"
sh audit.sh "docker exec -i pg-lab psql -U postgres"
docker exec pg-lab psql -U postgres -c "drop function close_order(int)"
sh audit.sh "docker exec -i pg-lab psql -U postgres"
docker exec pg-lab psql -U postgres -c "create database empty_lab"
sh audit.sh "docker exec -i pg-lab psql -U postgres -d empty_lab"
docker stop pg-lab
~~~

## الشرح، وليه التصميم ده

- **بنسأل الداتابيز الحقيقية مش ملفات الـ migrations.** [[has_function_privilege]] بترد بالصلاحية **الفعلية** بعد كل [[grant]] و [[revoke]]، وفيها [[public]] اللي بتيجي لوحدها مع أي دالة جديدة. ده بالظبط اللي بيتنسي.
- **قايمة مسموح مش قايمة ممنوع.** الدالة الجديدة حالتها الافتراضية «اسأل عنها». والسبب المكتوب جنبها بيخلّي اللي يراجع بعد سنة يعرف يشيلها.
- **[[my_helper()]] مظهرتش:** مش SECURITY DEFINER، فبتشتغل بصلاحية اللي ناداها، وسياسات الصفوف شغالة عليها.
- **صفر دوال = exit 2.** غلطة في اسم الداتابيز كانت هتطلّع «كله تمام» كل ليلة. الأداة اللي ملقتش حاجة تفحصها لازم تشتكي.
- **[[oid::regprocedure]]** بيكتب الدالة بأنواع الـ arguments، لأن [[f(int)]] و [[f(text)]] دالتين بصلاحيتين.
- [[comm -23]] = اللي في الأول بس، و [[-13]] = اللي في التاني بس. ولازم الاتنين مترتبين بنفس الطريقة، عشان كده [[LC_ALL=C]] في الناحيتين.

**اخترت سكربت shell مش أداة كبيرة** عشان يشتغل على أي [[psql]]: كونتينر، أو سيرفر، أو Supabase بـ connection string، بتغيير argument واحد.` },
      ],
      items: [
        {
          cmd: "إشعار دفع مزوّر بيعدّي",
          title: R`التوقيع بيتفحص، والإشعار المزوّر عدّى: NODE_ENV اسمه production-b`,
          pre: [{ to: "node/التحقق من التوقيع", why: R`الـ HMAC بيتحسب ويتقارن إزاي. هنا هنشوف الفحص ده وهو مكتوب صح ومش بيتنفّذ` }],
          learn: R`تلاقي أي حماية معلّقة على مقارنة نص بيتكتب بإيد، وتقلبها من «بتعدّي لو مش متأكد» لـ «بترفض لو مش متأكد»، وتثبت ده باختبار.`,
          out: R`نفس الـ POST المزوّر: قبل، [[HTTP 200]] والطلب بقى [[completed]]. بعد، [[HTTP 401]] ولسه [[pending]]، وأربع اختبارات بيقعوا لو رجّعت الكود القديم.`,
          desc: R`متجر معمل شغال: الناس بتدفع والطلبات بتكتمل، ومفيش ولا error. وفي مراجعة الكود طلع سطر: «لو [[NODE_ENV === "production"]] ارفض التوقيع الغلط، غير كده حذّر وكمّل». والسيرفر الحقيقي متسجّل عليه [[NODE_ENV=production-b]].

يعني من يوم ما السيرفر اتعمل، أي حد يبعت POST يقدر يخلّي أي طلب «مدفوع». الدرس عن السبب ([[fail-open]]: الفحص بيعدّي لما يبقى مش متأكد)، وعن باب تاني لنفس الغرفة: صفحة الرجوع من الدفع.`,
          example: R`curl -s http://127.0.0.1:3000/health
curl -s http://127.0.0.1:3000/orders/A-2
curl -s -w 'HTTP %{http_code}\n' -X POST http://127.0.0.1:3000/webhooks/pay -H 'x-signature: abababab' -d '{"orderId":"A-2","success":true}'
curl -s http://127.0.0.1:3000/orders/A-2
grep -c 'signature BAD' server.log
node --test`,
          try: R`اعمل [[pay.js]] القديم و [[server.js]] في فولدر، وشغّله مرة بـ [[NODE_ENV=production-b]] ومرة بـ [[NODE_ENV=production]]، وابعت نفس الـ POST المزوّر في المرتين. وبعدها حط [[pay.js]] الجديد وكرّر. **على جهازك بس**: متبعتش إشعار مزوّر لسيرفر شغال، حتى لو بتاعك.`,
          deep: {
            why: R`الثغرة دي ملهاش أي عَرَض. الدفع الحقيقي شغال، والاختبارات على جهاز المطوّر شغالة، والموقع سريع. اللي بيلاقيها واحد من اتنين: مراجعة كود، أو حد خد منتج ببلاش. عشان كده لازم اختبار يفضل يسأل السؤال ده كل يوم.`,
            how: R`أي فحص أمان ليه تلات إجابات مش اتنين: «سليم»، و «مزوّر»، و «معرفتش أفحص» (السر ناقص، البيئة غريبة، الخدمة واقعة). السؤال كله: التالتة بتروح فين؟

**fail-open:** بتروح مع «سليم». أي غلطة إعداد بتفتح الباب في صمت.
**fail-closed:** بتروح مع «مزوّر»، أو السيرفر ميقومش أصلًا. نفس الغلطة بتطلع error من أول دقيقة.

المقارنة [[=== "production"]] جوه شرط أمان دايمًا fail-open: فيه قيمة واحدة بتقفل، وكل القيم التانية في الدنيا بتفتح.`,
            when: R`دوّر على النمط ده في أي مشروع بتستلمه: [[grep -rn "NODE_ENV" src]]، وبص على كل سطر جنبه [[return]] أو [[next()]]. وقبل ما تفرض توقيع على نظام شغال، عدّ من اللوج الأول.`,
            mistakes: R`تصلّح الاسم لـ [[production]] وتقفل: هيتكرر مع [[staging]] ومع أول سيرفر جديد. تفرض التوقيع من غير ما تعدّ اللوج: لو التحقق نفسه كان بيغلط، هتوقف كل الدفع الحقيقي. تعمل المتغير اللي بيتخطّى الفحص مسموح في أي بيئة. وتختبر رقم الرد بس ([[401]]) من غير ما تتأكد إن الطلب نفسه متغيّرش.`
          },
          teach: R`## المتجر

طلبين في الذاكرة ([[A-1]] بـ ٥٠ و [[A-2]] بـ ٤٠٠٠)، وبوابة دفع مخترعة بتبعت إشعار على [[/webhooks/pay]] وتوقيع في header اسمه [[x-signature]].

~~~js pay.js (القديم)
const crypto = require("node:crypto");

const sign = (raw, secret) => crypto.createHmac("sha256", secret).update(raw).digest("hex");

function handleNotice(raw, signature, orders, env) {
  const ok = signature === sign(raw, env.PAY_SECRET);
  const notice = JSON.parse(raw);
  console.log($__bt[pay] signature $__{ok ? "ok" : "BAD"} order=$__{notice.orderId}$__bt);
  if (!ok && env.NODE_ENV === "production") return { status: 401, body: { error: "Invalid signature" } };
  const order = orders.get(notice.orderId);
  if (order && notice.success) order.status = "completed";
  return { status: 200, body: { received: true } };
}

function handleReturn(query, orders) {
  const order = orders.get(query.get("order"));
  if (order && query.get("success") === "true") order.status = "completed";
  return { status: 200, body: { order: query.get("order"), status: order?.status } };
}

module.exports = { sign, handleNotice, handleReturn };
~~~

~~~js server.js (القديم)
const http = require("node:http");
const { handleNotice, handleReturn } = require("./pay.js");

const orders = new Map([
  ["A-1", { price: 50, status: "pending" }],
  ["A-2", { price: 4000, status: "pending" }],
]);

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://lab-shop.test");
  let raw = "";
  for await (const chunk of req) raw += chunk;
  let out = { status: 404, body: { error: "Not found" } };
  if (url.pathname === "/health") out = { status: 200, body: { ok: true, env: process.env.NODE_ENV } };
  if (url.pathname === "/webhooks/pay") out = handleNotice(raw, req.headers["x-signature"], orders, process.env);
  if (url.pathname === "/pay/return") out = handleReturn(url.searchParams, orders);
  if (url.pathname.startsWith("/orders/")) out = { status: 200, body: orders.get(url.pathname.slice(8)) };
  res.writeHead(out.status, { "content-type": "application/json" }).end(JSON.stringify(out.body) + "\n");
}).listen(3000, () => console.log($__btlab-shop on 3000, env=$__{process.env.NODE_ENV}$__bt));
~~~

الـ HMAC نفسه محسوب صح. المشكلة في السطر اللي بعده: [[!ok && env.NODE_ENV === "production"]]. الرفض محتاج **الشرطين** مع بعض.

---

## التضييق: من الكود لاسم البيئة

١. اقرا الكود واسأل: «إمتى التوقيع الغلط ميترفضش؟» الإجابة: لما [[NODE_ENV]] ميبقاش بالظبط [[production]].
٢. يبقى السؤال الجاي: السيرفر الحقيقي متسمّي إيه؟ لو عندك endpoint زي [[/health]] بيقول البيئة، طلب قراية واحد كفاية:

~~~bash
NODE_ENV=production-b PAY_SECRET=lab-secret node server.js > server.log &
curl -s http://127.0.0.1:3000/health
~~~

~~~text الناتج
{"ok":true,"env":"production-b"}
~~~

حد سمّاها كده عشان يفرّق بين سيرفرين. بالنسبة للكود، [[production-b]] زي [[development]] بالظبط.

٣. الإثبات، **على جهازك بس**:

~~~bash
curl -s http://127.0.0.1:3000/orders/A-2
curl -s -w 'HTTP %{http_code}\n' -X POST http://127.0.0.1:3000/webhooks/pay \
  -H 'x-signature: abababab' -d '{"orderId":"A-2","success":true}'
curl -s http://127.0.0.1:3000/orders/A-2
~~~

~~~text الناتج (NODE_ENV=production-b)
{"price":4000,"status":"pending"}
{"received":true}
HTTP 200
{"price":4000,"status":"completed"}
~~~

طلب بـ ٤٠٠٠ بقى مدفوع بتوقيع [[abababab]]. الطلبات في الذاكرة، فاقفل السيرفر وشغّله تاني بالاسم الصح عشان يبدأ من الأول، وكرّر نفس الطلبات بالظبط:

~~~bash
kill %1
NODE_ENV=production PAY_SECRET=lab-secret node server.js > server.log &
~~~

(كل الأوامر هنا شكل Bash: على ويندوز شغّلها من Git Bash. [[&]] بتشغّل السيرفر في الخلفية، و [[kill %1]] بتقفله. واستنى ثانية بعد التشغيل قبل أول [[curl]].)

~~~text الناتج
{"error":"Invalid signature"}
HTTP 401
{"price":4000,"status":"pending"}
~~~

ليه متجرّبهاش على السيرفر الحقيقي؟ لأن لو نجحت، غيّرت طلب حقيقي عند عميل حقيقي. الكود واسم البيئة كفاية كدليل، والتجربة مكانها المعمل.

---

## الباب التاني: صفحة الرجوع

بعد الدفع البوابة بترجّع متصفح العميل على [[/pay/return?order=A-1&success=true]]. و [[handleReturn]] القديمة بتصدّق الكلمة اللي في اللينك:

~~~bash
curl -s "http://127.0.0.1:3000/pay/return?order=A-1&success=true"
~~~

~~~text الناتج
{"order":"A-1","status":"completed"}
~~~

هنا مفيش توقيع خالص، واللينك بيتكتب في شريط العنوان. القاعدة: **الرجوع للعرض، والإشعار الموقّع هو اللي بيغيّر الحالة.** العميل أصلًا ممكن يقفل المتصفح قبل ما يرجع، فالاعتماد على الصفحة دي غلط حتى من غير تزوير.

---

## قبل التصليح: عدّ من اللوج

لو فرضت التوقيع دلوقتي على سيرفر شغال من شهور، هيحصل إيه للإشعارات الحقيقية؟ مش عارف لحد ما تعدّ:

~~~bash
grep -c 'signature ok' server.log
grep -c 'signature BAD' server.log
~~~

- كله [[ok]]: افرض التوقيع وانت مطمن.
- فيه [[BAD]] كتير وهي دفعات حقيقية: التحقق نفسه مكتوب غلط (سر قديم، ترتيب حقول) ومحدش شافه لأن الكود كان بيكمّل. صلّحه الأول، وإلا التصليح الأمني هيوقف الدفع كله.

---

## الحل

~~~js pay.js (الجديد)
const crypto = require("node:crypto");

const sign = (raw, secret) => crypto.createHmac("sha256", secret).update(raw).digest("hex");

function loadConfig(env) {
  if (!env.PAY_SECRET) throw new Error("PAY_SECRET is missing, refusing to start");
  const skipSignature = env.PAY_SKIP_SIGNATURE === "1";
  if (skipSignature && env.NODE_ENV !== "development") {
    throw new Error($__btPAY_SKIP_SIGNATURE is for development only (NODE_ENV=$__{env.NODE_ENV}), refusing to start$__bt);
  }
  return { secret: env.PAY_SECRET, skipSignature };
}

function signatureOk(raw, signature, secret) {
  if (typeof signature !== "string" || !/^[0-9a-f]{64}$/.test(signature)) return false;
  return crypto.timingSafeEqual(Buffer.from(sign(raw, secret)), Buffer.from(signature));
}

function handleNotice(raw, signature, orders, config) {
  if (!config.skipSignature && !signatureOk(raw, signature, config.secret)) {
    console.warn("[pay] signature BAD, rejected");
    return { status: 401, body: { error: "Invalid signature" } };
  }
  const notice = JSON.parse(raw);
  const order = orders.get(notice.orderId);
  if (!order) return { status: 404, body: { error: "Unknown order" } };
  if (notice.success) order.status = "completed";
  return { status: 200, body: { received: true } };
}

// the browser comes back here after paying: show the status, never change it
function handleReturn(query, orders) {
  const order = orders.get(query.get("order"));
  return { status: 200, body: { order: query.get("order"), status: order?.status ?? "unknown" } };
}

module.exports = { sign, loadConfig, handleNotice, handleReturn };
~~~

وفي [[server.js]] سطرين: [[const config = loadConfig(process.env);]] قبل [[orders]]، و [[handleNotice(..., orders, config)]] بدل [[process.env]].

| القرار | ليه |
|---|---|
| الرفض مبقاش فيه [[NODE_ENV]] | مفيش اسم بيئة في الدنيا يفتح الباب |
| التخطّي بمتغير لوحده [[PAY_SKIP_SIGNATURE=1]] | حاجة خطر لازم حد يكتبها بالقصد، مش تحصل لأن كلمة ناقصة |
| والمتغير ده بيتقبل في [[development]] بس | هنا المقارنة بنص آمنة: القيمة الغريبة بتوقف السيرفر مش بتفتحه |
| الفحص وقت التشغيل ([[loadConfig]]) | سر ناقص = السيرفر ميقومش، وتعرف وقت الـ deploy مش بعد شهر |
| [[JSON.parse]] بعد التوقيع | مفيش سبب تفك كلام حد لسه متعرفوش |

~~~text الناتج (السيرفر الجديد، NODE_ENV=production-b، نفس الـ POST المزوّر)
{"error":"Invalid signature"}
HTTP 401
{"price":4000,"status":"pending"}
~~~

~~~text الناتج (تشغيل بإعداد ناقص، أو بالتخطّي برّه التطوير)
Error: PAY_SECRET is missing, refusing to start
Error: PAY_SKIP_SIGNATURE is for development only (NODE_ENV=production-b), refusing to start
~~~

---

## الاختبار اللي يمنع رجوعها

~~~js pay.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { sign, loadConfig, handleNotice, handleReturn } = require("./pay.js");

const env = { NODE_ENV: "production-b", PAY_SECRET: "lab-secret" };
const freshOrders = () => new Map([["A-2", { price: 4000, status: "pending" }]]);
const raw = JSON.stringify({ orderId: "A-2", success: true });

test("a forged notice changes nothing, whatever NODE_ENV is called", () => {
  const orders = freshOrders();
  const res = handleNotice(raw, "ab".repeat(32), orders, loadConfig(env));
  assert.equal(orders.get("A-2").status, "pending");
  assert.deepEqual(res, { status: 401, body: { error: "Invalid signature" } });
});

test("a notice with no signature changes nothing", () => {
  const orders = freshOrders();
  assert.equal(handleNotice(raw, undefined, orders, loadConfig(env)).status, 401);
  assert.equal(orders.get("A-2").status, "pending");
});

test("a signed notice completes the order", () => {
  const orders = freshOrders();
  assert.equal(handleNotice(raw, sign(raw, "lab-secret"), orders, loadConfig(env)).status, 200);
  assert.equal(orders.get("A-2").status, "completed");
});

test("the return page shows the status and never changes it", () => {
  const orders = freshOrders();
  handleReturn(new URLSearchParams("order=A-2&success=true"), orders);
  assert.equal(orders.get("A-2").status, "pending");
});

test("the server refuses to start without a secret or with skip outside development", () => {
  assert.throws(() => loadConfig({ NODE_ENV: "production" }), /PAY_SECRET is missing/);
  assert.throws(() => loadConfig({ ...env, PAY_SKIP_SIGNATURE: "1" }), /development only/);
  assert.equal(loadConfig({ NODE_ENV: "development", PAY_SECRET: "x", PAY_SKIP_SIGNATURE: "1" }).skipSignature, true);
});
~~~

الاختبار الأول بيبص على **الطلب نفسه** قبل رقم الرد: المهم إن مفيش حاجة اتغيرت. و [[NODE_ENV]] فيه هي القيمة اللي وقّعتنا.

~~~text الناتج (الكود الجديد)
✔ a forged notice changes nothing, whatever NODE_ENV is called
✔ a notice with no signature changes nothing
✔ a signed notice completes the order
✔ the return page shows the status and never changes it
✔ the server refuses to start without a secret or with skip outside development
~~~

~~~text نفس الاختبارات على الكود القديم (زوّدنا في pay.js القديم: const loadConfig = (env) => env; عشان الملف يتحمّل)
✖ a forged notice changes nothing, whatever NODE_ENV is called
✖ a notice with no signature changes nothing
✔ a signed notice completes the order
✖ the return page shows the status and never changes it
✖ the server refuses to start without a secret or with skip outside development
~~~

التشغيل التاني هو الدليل إن الاختبارات بتمسك الثغرة فعلًا. واللي نجح في الاتنين هو الدفع الطبيعي: عشان كده محدش كان واخد باله.

---

## الخلاصة

| اللي ميتلخبطش | |
|---|---|
| [[if (bad && env === "production") reject]] | fail-open: أي قيمة تانية بتعدّي |
| [[if (bad) reject]] | fail-closed: مفيش استثناء بالغلط |
| صفحة الرجوع | للعرض بس |
| قبل ما تفرض فحص | عدّ في اللوج كام حقيقي هيقع |
| الدليل | اختبار بيقع على الكود القديم |`,
          lines: [
            R`اسأل السيرفر هو شايف البيئة إيه. ده طلب قراية، آمن على أي سيرفر.`,
            R`حالة الطلب قبل أي تجربة. من غير السطر ده مش هتعرف مين اللي غيّره.`,
            R`إشعار بتوقيع أي كلام، على المعمل بس. [[-w 'HTTP %{http_code}\n']] بيطبع رقم الرد بعد الـ body، و [[-d]] هي البيانات.`,
            R`نفس القراية تاني. ده السطر المهم: [[pending]] يعني الحماية شغالة، مهما كان رقم الرد.`,
            R`[[grep -c]] بيعدّ السطور بدل ما يطبعها. كام إشعار توقيعه غلط لحد دلوقتي؟`,
            R`شغّل كل ملفات [[*.test.js]] في الفولدر بـ test runner اللي جوه Node.`,
          ],
          sol: R`بـ [[production-b]] الطلب بيبقى [[completed]] ورد [[HTTP 200]]، وبـ [[production]] بيفضل [[pending]] ورد [[HTTP 401]]. نفس الكود ونفس الـ POST، والفرق كام حرف زيادة في متغير بيئة. بعد [[pay.js]] الجديد: [[401]] و [[pending]] في الحالتين.

اتشغّل كله في [[node:24-alpine]] بـ [[curl]]، والاختبارات بـ [[node --test]] على Node 24.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الكود القديم، والقيم دي لـ [[NODE_ENV]]: [["production"]]، و [["Production"]]، و [["prod"]]، و [["production "]] (بمسافة في الآخر)، و [["staging"]]، ومش متسجّل خالص. أنهي واحدة بترفض التوقيع المزوّر؟ اكتب توقعك وبعدين شغّلها في loop.`, done: R`واحدة بس من الستة بترفض، والسكربت طبع ده.`, sol: R`~~~js names.js
const { handleNotice } = require("./pay.js");
console.log = () => {};
const raw = JSON.stringify({ orderId: "A-2", success: true });
for (const NODE_ENV of ["production", "Production", "prod", "production ", "staging", undefined]) {
  const orders = new Map([["A-2", { status: "pending" }]]);
  const res = handleNotice(raw, "forged", orders, { NODE_ENV, PAY_SECRET: "lab-secret" });
  process.stdout.write($__bt$__{JSON.stringify(NODE_ENV) ?? "undefined"} -> $__{res.status} $__{orders.get("A-2").status}\n$__bt);
}
~~~

~~~text الناتج
"production" -> 401 pending
"Production" -> 200 completed
"prod" -> 200 completed
"production " -> 200 completed
"staging" -> 200 completed
undefined -> 200 completed
~~~

أخطرهم [["production "]]: المسافة اللي في آخر السطر في ملف إعدادات مبتبانش بالعين. وآخر واحدة بتحصل لما حد ينسى المتغير خالص. مقارنة بنص بتقفل على قيمة واحدة وبتفتح على كل الباقي.

عطّلنا [[console.log]] عشان لوج الدالة ميدخلش في الجدول، وطبعنا بـ [[process.stdout.write]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ده لوج المتجر قبل فرض التوقيع. كام سليم وكام غلط؟ وإيه أرقام الطلبات اللي توقيعها غلط؟ وإيه اللي تعمله قبل الـ deploy؟

~~~text pay.log
2026-08-01T09:12:03Z [pay] signature ok order=A-101
2026-08-01T11:40:19Z [pay] signature ok order=A-102
2026-08-02T08:05:44Z [pay] signature BAD order=A-103
2026-08-02T15:22:10Z [pay] signature ok order=A-104
2026-08-03T02:31:55Z [pay] signature BAD order=A-250
2026-08-03T10:00:07Z [pay] signature BAD order=A-105
~~~`, done: R`٣ و ٣، ومعاك التلات أرقام، وقرار مكتوب بيقول هتدوّر على إيه في لوحة البوابة.`, sol: R`~~~bash
grep -c "signature ok" pay.log
grep -c "signature BAD" pay.log
grep "signature BAD" pay.log | sed 's/.*order=//'
~~~

~~~text الناتج
3
3
A-103
A-250
A-105
~~~

[[sed 's/.*order=//']] بيمسح كل اللي قبل رقم الطلب.

النص غلط، فمتفرضش التوقيع لسه. افتح لوحة البوابة ودوّر على التلات طلبات: اللي موجود هناك كدفعة حقيقية معناه إن **حسبتك** للتوقيع بتغلط في حالات (صلّحها الأول)، واللي مش موجود هناك إشعار مزوّر، والطلب ده لازم يتراجع بإيدك. الغلطة الشائعة إنك تعتبر كل الـ [[BAD]] هجوم وتفرض الفحص، فالدفع الحقيقي يقف.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نفس النمط في مكان تاني: [[if (env.NODE_ENV !== "production") return true; return user.role === "admin";]] جوه [[canRefund(user, env)]]. خلّيها fail-closed، وسيب للمطوّر طريقة صريحة يتخطّى بيها على جهازه. واكتب الفحوص.`, done: R`عضو عادي بيترفض في الخمس بيئات، والتخطّي بيرمي error برّه [[development]].`, sol: R`~~~js refund.js
const assert = require("node:assert/strict");

function canRefund(user, env) {
  if (env.SKIP_ROLE_CHECK === "1") {
    if (env.NODE_ENV !== "development") throw new Error("SKIP_ROLE_CHECK is for development only");
    return true;
  }
  return user?.role === "admin";
}

const member = { role: "member" }, admin = { role: "admin" };
for (const NODE_ENV of ["production", "prod", "staging", undefined, "development"]) {
  assert.equal(canRefund(member, { NODE_ENV }), false, NODE_ENV);
  assert.equal(canRefund(undefined, { NODE_ENV }), false, NODE_ENV);
  assert.equal(canRefund(admin, { NODE_ENV }), true, NODE_ENV);
}
assert.throws(() => canRefund(member, { NODE_ENV: "staging", SKIP_ROLE_CHECK: "1" }), /development only/);
assert.equal(canRefund(member, { NODE_ENV: "development", SKIP_ROLE_CHECK: "1" }), true);
console.log("ok");
~~~

~~~text الناتج
ok
~~~

[[user?.role]] مهمة: لو مفيش مستخدم خالص الإجابة [[false]] مش error. والكود القديم كان أسوأ من بتاع التوقيع، لأنه بيفتح على **أي** قيمة غير [[production]] ومن غير حتى تحذير في اللوج.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك شايف إن الحل «نصلّح الاسم لـ production وخلاص، دقيقة شغل». اكتبله رد في ٤ سطور يقنعه، فيه حالة واحدة محددة الثغرة هترجع فيها، والتصليح بتاعك بياخد قد إيه.`, done: R`الرد فيه سيناريو محدد (مين هيعمل إيه)، ومفيهوش «best practice».`, sol: R`رد نموذجي:

«صلّح الاسم دلوقتي فعلًا، ده بيقفل الباب النهارده. بس الشهر الجاي هنعمل سيرفر [[staging]] متوصل بنفس البوابة، والكود هيرجع يقبل أي توقيع هناك من غير ولا error، زي ما حصل المرة دي. التصليح سطر واحد: نشيل [[NODE_ENV]] من شرط الرفض، والتخطّي يبقى بمتغير لوحده مسموح في [[development]] بس. ومعاه اختبار بـ [[NODE_ENV=production-b]] عشان لو حد رجّع الشرط، الـ CI يقع قبل العميل.»

الحلوة في الرد إنه بيوافق على الخطوة السريعة وبيقول ليه مش كفاية. والغلطة الشائعة إنك ترفض اقتراحه كله، فالباب يفضل مفتوح لحد ما تتفقوا.` },
          ],
          ref: [
            { t: "OWASP Top 10 2025: A10 Mishandling of Exceptional Conditions", url: "https://owasp.org/Top10/2025/A10_2025-Mishandling_of_Exceptional_Conditions/" },
            { t: "OWASP: Fail securely", url: "https://owasp.org/www-community/Fail_securely" },
            { t: "Node.js: crypto.timingSafeEqual", url: "https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`import crypto from "node:crypto";
const sign = (raw, s) => crypto.createHmac("sha256", s).update(raw).digest("hex");
const raw = '{"orderId":"A-2","success":true}';
const oldAccepts = (sig, env) => sig === sign(raw, "lab-secret") || env !== "production";
const newAccepts = (sig) => /^[0-9a-f]{64}$/.test(sig) && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(raw, "lab-secret")));
const envs = ["production", "Production", "prod", "production ", "staging", undefined];
console.log("old lets a forged notice in for", envs.filter((e) => oldAccepts("forged", e)).length, "of", envs.length);
console.log("new:", newAccepts("ab".repeat(32)), newAccepts("forged"), newAccepts(sign(raw, "lab-secret")));`, expect: [R`old lets a forged notice in for 5 of 6`, R`new: false false true`] },
          ],
        },
        {
          cmd: "إشعار موقّع لطلب تاني",
          title: R`التوقيع سليم والدفعة حقيقية، بس الطلب اللي اكتمل مش هو اللي اتدفع`,
          pre: ["sec/إشعار دفع مزوّر بيعدّي", { to: "node/إعادة الإرسال والتكرار", why: R`نفس الإشعار لنفس الطلب مرتين. هنا نفس الإشعار لطلب **تاني**` }],
          learn: R`تعرف أنهي حقول التوقيع بيحميها وأنهي لأ، وتربط كل دفعة بطلب واحد من عندك انت، مش من الكلام اللي جاي في الإشعار.`,
          out: R`العميل دفع ٥٠ في قلم، ونفس الإشعار بتوقيعه بعد تغيير حقل واحد خلّى كاميرا بـ ٤٠٠٠ [[completed]]. بعد التصليح: [[409 Payment belongs to another order]].`,
          desc: R`المرة دي الـ webhook بيرفض أي توقيع غلط، من غير استثناءات. ومع كده فيه ثغرة: التوقيع بيغطي **بعض** حقول الإشعار، ورقم الطلب بتاعك ([[merchantRef]]) مش منهم. والعميل بيشوف نفس القيم ونفس التوقيع في لينك الرجوع في متصفحه.

يعني يقدر يدفع حاجة رخيصة بجد، وياخد الإشعار الموقّع بتاعها، ويبعته ليك برقم طلب أغلى. التوقيع هيطلع سليم، لأنه فعلًا سليم.`,
          example: R`node covered.js
node demo.js ./old/pay.js
node demo.js ./new/pay.js
node --test`,
          try: R`شغّل [[covered.js]] على الدالة اللي في الشرح، وقبل ما تبص على الناتج اكتب: لو انت العميل، أنهي حقل تغيّره عشان تكسب؟ وبعدين شغّل [[demo.js]] على القديم والجديد.`,
          deep: {
            why: R`«التوقيع سليم» بيجاوب سؤال واحد: القيم **دي بالذات** طلعت من البوابة ومتغيرتش. مبيقولش حاجة عن باقي الحقول اللي جت معاها في نفس الـ JSON، ومبيقولش الإشعار ده بتاع أنهي طلب عندك.`,
            how: R`وقت ما بتطلب من البوابة تعمل دفعة، هي بترجّعلك رقم الدفعة عندها ([[payId]]). الرقم ده من جوه الحقول الموقّعة. فالربط الصح:

١. وقت الإنشاء: [[order.payId = الرقم اللي رجع]]، ويتحفظ في الداتابيز قبل ما تحوّل العميل للدفع.
٢. وقت الإشعار: رقم الدفعة الموقّع لازم يساوي المحفوظ على الطلب ده.

كده [[merchantRef]] بقى مجرد طريقة تلاقي بيها الطلب، والقرار مبني على قيمة العميل ميقدرش يغيّرها من غير ما التوقيع يتكسر.`,
            when: R`مع كل بوابة دفع بتوقّع حقول مختارة مش الـ body كله. افتح صفحة الـ webhook في وثائقها، وانقل قايمة الحقول الموقّعة في comment فوق الكود. ولو بتوقّع الـ body الخام كله، حقل [[merchantRef]] محمي، بس اربط بالرقم المحفوظ برضه.`,
            mistakes: R`تفتكر إن مقارنة المبلغ كفاية: طلبين بنفس السعر بيعدّوا (أول تمرين). تدوّر على الطلب بـ [[merchantRef]] وتصدّقه. تعمل [[order.payId = n.payId]] لما تلاقيه فاضي: ده بيدّي العميل نفسه حق الربط. ترد [[200]] على الرقم الغلط من غير ما تسجّل: لازم حد يشوفه. وتسيب صفحة الرجوع تغيّر الحالة، فكل ده يبقى من غير فايدة.`
          },
          teach: R`## الإشعار والتوقيع

بوابة مخترعة اسمها labpay. الإشعار فيه أربع حقول، وصفحة وثائقها بتقول إنها بتوقّع **تلاتة**:

~~~js old/pay.js
const crypto = require("node:crypto");

// labpay signs these three fields, in this order. merchantRef is NOT in the list.
const SIGNED = ["amount", "payId", "success"];
const sign = (n, secret) => crypto.createHmac("sha256", secret).update(SIGNED.map((k) => String(n[k])).join("|")).digest("hex");

function signatureOk(n, signature, secret) {
  if (typeof signature !== "string" || !/^[0-9a-f]{64}$/.test(signature)) return false;
  return crypto.timingSafeEqual(Buffer.from(sign(n, secret)), Buffer.from(signature));
}

function handleNotice(n, signature, orders, secret) {
  if (!signatureOk(n, signature, secret)) return { status: 401, error: "Invalid signature" };
  const order = orders.get(n.merchantRef);
  if (!order) return { status: 404, error: "Unknown order" };
  if (n.success) order.status = "completed";
  return { status: 200 };
}

module.exports = { sign, handleNotice };
~~~

- [[SIGNED.map(...).join("|")]]: بياخد التلات حقول بترتيبهم ويلزقهم بـ [[|]]، وده النص اللي بيتوقّع.
- [[payId]]: رقم الدفعة **عند البوابة**. [[merchantRef]]: رقم الطلب **عندك**، انت بعته لها وهي بترجّعهولك.
- الكود بيلاقي الطلب بـ [[orders.get(n.merchantRef)]]: الحقل الوحيد اللي محدش وقّع عليه.

كل حاجة تانية هنا صح: hex متفحص، و [[timingSafeEqual]]، ومفيش استثناء لبيئة.

---

## أنهي حقول محمية؟ متخمّنش

غيّر كل حقل لوحده وشوف التوقيع بيتغير ولا لأ:

~~~js covered.js
const { sign } = require("./old/pay.js");
const notice = { payId: "P-901", amount: 50, success: true, merchantRef: "A-1", currency: "EGP", paidAt: "2026-08-03T10:00:00Z" };
const base = sign(notice, "lab-secret");
for (const key of Object.keys(notice)) {
  const changed = sign({ ...notice, [key]: "changed" }, "lab-secret") !== base;
  console.log(key.padEnd(12), changed ? "signed" : "NOT signed");
}
~~~

~~~text الناتج
payId        signed
amount       signed
success      signed
merchantRef  NOT signed
currency     NOT signed
paidAt       NOT signed
~~~

أي حقل [[NOT signed]] اعتبره كلام من المتصفح: تعرضه، ومتبنيش عليه قرار. ولو البوابة مش بتوقّع العملة، والمتجر بيبيع بعملتين، يبقى دي كمان تتقارن باللي عندك.

---

## الثغرة

~~~js demo.js
const { sign, handleNotice } = require(process.argv[2]);
const SECRET = "lab-secret";
// payId is what labpay returned when each payment was created
const orders = new Map([
  ["A-1", { item: "pen", price: 50, payId: "P-901", status: "pending" }],
  ["A-2", { item: "camera", price: 4000, payId: "P-902", status: "pending" }],
]);

// the buyer pays for the pen. labpay signs this, and the buyer sees it all in the return link
const real = { payId: "P-901", amount: 50, success: true, merchantRef: "A-1" };
const signature = sign(real, SECRET);
console.log("real notice        ", handleNotice(real, signature, orders, SECRET), orders.get("A-1").status);

// the same values and the same signature, only merchantRef is different
const resent = { ...real, merchantRef: "A-2" };
console.log("resent for camera  ", handleNotice(resent, signature, orders, SECRET), orders.get("A-2").status);

// for contrast: changing a signed field
console.log("amount changed     ", handleNotice({ ...resent, amount: 4000 }, signature, orders, SECRET));
~~~

~~~text node demo.js ./old/pay.js
real notice         { status: 200 } completed
resent for camera   { status: 200 } completed
amount changed      { status: 401, error: 'Invalid signature' }
~~~

السطر التاني هو الثغرة: دفعة ٥٠ خلّصت طلب بـ ٤٠٠٠. لاحظ إن العميل ميعرفش السر ومكسرش أي تشفير. والسطر التالت بيوري إن التوقيع نفسه شغال تمام في اللي بيغطيه.

الـ idempotency (درس «إعادة الإرسال والتكرار») مبتمسكش دي لوحدها لو العميل بعت الإشعار المعدّل **قبل** ما الأصلي يوصل: أول مرة يتشاف فيها [[P-901]] هتبقى مع الطلب الغلط.

---

## الحل: اربط برقم محفوظ عندك

~~~js new/pay.js
const crypto = require("node:crypto");

// labpay signs these three fields, in this order. merchantRef is NOT in the list.
const SIGNED = ["amount", "payId", "success"];
const sign = (n, secret) => crypto.createHmac("sha256", secret).update(SIGNED.map((k) => String(n[k])).join("|")).digest("hex");

function signatureOk(n, signature, secret) {
  if (typeof signature !== "string" || !/^[0-9a-f]{64}$/.test(signature)) return false;
  return crypto.timingSafeEqual(Buffer.from(sign(n, secret)), Buffer.from(signature));
}

function handleNotice(n, signature, orders, secret) {
  if (!signatureOk(n, signature, secret)) return { status: 401, error: "Invalid signature" };
  const order = orders.get(n.merchantRef);
  if (!order) return { status: 404, error: "Unknown order" };
  if (!order.payId) { order.review = "notice arrived but no payId was saved"; return { status: 202 }; }
  if (order.payId !== n.payId) return { status: 409, error: "Payment belongs to another order" };
  if (n.amount !== order.price) return { status: 409, error: "Amount does not match the order" };
  if (order.status === "completed") return { status: 200 };
  if (n.success) order.status = "completed";
  return { status: 200 };
}

module.exports = { sign, handleNotice };
~~~

| السطر | بيرد على | ليه الرقم ده |
|---|---|---|
| [[!order.payId]] | طلب قديم من قبل التعديل، أو حفظ الرقم فشل | [[202]] = «استلمت، ولسه». بيستنى إنسان، لا بيكمّل ولا بيضيع |
| [[order.payId !== n.payId]] | الثغرة | [[409 Conflict]]: الطلب مفهوم بس متعارض مع اللي عندي |
| [[n.amount !== order.price]] | دفع جزئي، أو سعر اتغير | نفس السبب. ده سور تاني مش بديل للأول |
| [[status === "completed"]] | نفس الإشعار مرتين | [[200]] من غير شغل، عشان البوابة تبطّل تعيد |

~~~text node demo.js ./new/pay.js
real notice         { status: 200 } completed
resent for camera   { status: 409, error: 'Payment belongs to another order' } pending
amount changed      { status: 401, error: 'Invalid signature' }
~~~

الترتيب مهم: التوقيع الأول قبل أي قراية من الداتابيز، وبعده الربط، وبعده المبلغ.

---

## الاختبار

احفظه في [[new/pay.test.js]]، وانسخه زي ما هو في [[old/]] كمان. وشغّل [[node --test]] من جوه كل فولدر لوحده:

~~~js pay.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { sign, handleNotice } = require("./pay.js");

const SECRET = "lab-secret";
const shop = () => new Map([
  ["A-1", { price: 50, payId: "P-901", status: "pending" }],
  ["A-2", { price: 4000, payId: "P-902", status: "pending" }],
  ["A-3", { price: 50, status: "pending" }],
]);
const send = (orders, notice) => handleNotice(notice, sign(notice, SECRET), orders, SECRET);

test("a real signed notice moved to another order is refused", () => {
  const orders = shop();
  const res = send(orders, { payId: "P-901", amount: 50, success: true, merchantRef: "A-2" });
  assert.equal(orders.get("A-2").status, "pending");
  assert.deepEqual(res, { status: 409, error: "Payment belongs to another order" });
});

test("the right payment completes its order, and sending it again is harmless", () => {
  const orders = shop();
  const notice = { payId: "P-901", amount: 50, success: true, merchantRef: "A-1" };
  assert.equal(send(orders, notice).status, 200);
  assert.equal(send(orders, notice).status, 200);
  assert.equal(orders.get("A-1").status, "completed");
});

test("a paid amount that differs from our price is refused", () => {
  const orders = shop();
  assert.equal(send(orders, { payId: "P-902", amount: 40, success: true, merchantRef: "A-2" }).status, 409);
  assert.equal(orders.get("A-2").status, "pending");
});

test("an order with no saved payId waits for a person", () => {
  const orders = shop();
  assert.equal(send(orders, { payId: "P-777", amount: 50, success: true, merchantRef: "A-3" }).status, 202);
  assert.equal(orders.get("A-3").status, "pending");
  assert.match(orders.get("A-3").review, /no payId/);
});
~~~

~~~text الكود الجديد، وبعده نفس الاختبارات على القديم
✔ a real signed notice moved to another order is refused
✔ the right payment completes its order, and sending it again is harmless
✔ a paid amount that differs from our price is refused
✔ an order with no saved payId waits for a person

✖ a real signed notice moved to another order is refused
✔ the right payment completes its order, and sending it again is harmless
✖ a paid amount that differs from our price is refused
✖ an order with no saved payId waits for a person
~~~

[[send]] بتوقّع بنفس دالة [[sign]] بتاعتنا، فالاختبارات دي **مبتثبتش** إن ترتيب الحقول زي البوابة. ده ليه اختبار لوحده بمثال من وثائقها، في درس «401 للسبب الغلط» في كورس الجودة.

---

## اللي اترفض

| البديل | ليه لأ |
|---|---|
| مقارنة المبلغ بس | طلبين بنفس السعر بيعدّوا |
| نخبّي التوقيع من لينك الرجوع | مش في إيدك، البوابة هي اللي بتحطه |
| [[merchantRef]] طويل عشوائي | بيصعّب التخمين، والعميل أصلًا عارف أرقام طلباته هو |
| نسأل البوابة عن كل دفعة بـ API | صح ومفيد كتأكيد إضافي، بس لازم برضه تقارن الرقم اللي هترجعه بالمحفوظ |

---

## الخلاصة

- التوقيع بيحمي الحقول اللي **جواه** بس. اعرفهم بالاسم.
- كل دفعة مربوطة بطلب من وقت الإنشاء، والربط محفوظ عندك.
- رقم غلط = [[409]] وسطر في اللوج، مش [[200]] في صمت.
- لينك الرجوع للعرض، عمره ما يغيّر حالة.`,
          lines: [
            R`بيغيّر كل حقل لوحده ويحسب التوقيع تاني، ويقولك أنهي حقول محمية.`,
            R`الكود القديم: الإشعار الحقيقي، وبعده نفس الإشعار لطلب تاني، وبعده تغيير حقل موقّع. [[process.argv[2]]] جوه السكربت بياخد المسار ده.`,
            R`نفس التلات خطوات على الجديد. المفروض السطر التاني بس هو اللي يتغير.`,
            R`الاختبارات. شغّلها على القديم كمان عشان تتأكد إنها بتقع عليه.`,
          ],
          sol: R`الحقل هو [[merchantRef]]: مش موقّع، وهو اللي بيحدد أنهي طلب يكتمل. تغيير [[amount]] كان هيبان على طول ([[401]]) لأنه جوه التوقيع.

اتشغّل على Node 24 في ويندوز وفي [[node:24-alpine]]. labpay بوابة مخترعة؛ قايمة حقول بوابتك من وثائقها.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** زميلك صلّحها بسطر واحد: [[if (n.amount !== order.price) return 409]] من غير [[payId]]. عندك تلات طلبات: [[A-1]] بـ ٥٠ و [[A-2]] بـ ٤٠٠٠ و [[A-7]] بـ ٥٠. العميل دفع [[A-1]] وبعت الإشعار للتلاتة. مين يكتمل؟`, done: R`توقعت الناتج قبل التشغيل، وعندك جملة بتقول ليه المبلغ مش كفاية.`, sol: R`~~~js same.js
const { sign } = require("./new/pay.js");
const SECRET = "lab-secret";

// the only defence here is comparing the amount
function amountOnly(n, signature, orders) {
  if (signature !== sign(n, SECRET)) return 401;
  const order = orders.get(n.merchantRef);
  if (n.amount !== order.price) return 409;
  order.status = "completed";
  return 200;
}

const orders = new Map([
  ["A-1", { price: 50, status: "pending" }],
  ["A-7", { price: 50, status: "pending" }],
  ["A-2", { price: 4000, status: "pending" }],
]);
const paid = { payId: "P-901", amount: 50, success: true, merchantRef: "A-1" };
const signature = sign(paid, SECRET);
for (const ref of ["A-1", "A-2", "A-7"]) {
  console.log(ref, amountOnly({ ...paid, merchantRef: ref }, signature, orders), orders.get(ref).status);
}
~~~

~~~text الناتج
A-1 200 completed
A-2 409 pending
A-7 200 completed
~~~

الكاميرا اتحمت، بس دفعة واحدة بـ ٥٠ خلّصت **طلبين** بـ ٥٠. في متجر كل اشتراكاته بنفس السعر، الحماية دي صفر. المبلغ بيقول «الرقم مظبوط»، مش «الدفعة دي بتاعة الطلب ده».` },
            { lvl: 'تطبيق', t: R`**ابني:** بوابة تانية بتوقّع الـ body كله ومعاه وقت الإرسال: [[HMAC(time + "." + body)]]، والوقت بيوصل بالثواني في header. اكتب [[check(raw, time, signature, secret, now)]] ترجّع [["ok"]] أو [["bad signature"]] أو [["too old"]] (أكتر من ٥ دقايق). [[now]] بيتبعت من برّه عشان تختبرها.`, done: R`خمس حالات عدّت، منهم وقت جديد مع توقيع قديم، وتوقيع فيه حروف مش إنجليزي.`, sol: R`~~~js fresh.js
const crypto = require("node:crypto");
const assert = require("node:assert/strict");

const sign = (time, raw, secret) => crypto.createHmac("sha256", secret).update($__bt$__{time}.$__{raw}$__bt).digest("hex");

function check(raw, time, signature, secret, now = Date.now()) {
  const expected = sign(time, raw, secret);
  if (typeof signature !== "string" || !/^[0-9a-f]{64}$/.test(signature)) return "bad signature";
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) return "bad signature";
  if (Math.abs(now - Number(time) * 1000) > 5 * 60_000) return "too old";
  return "ok";
}

const now = Date.parse("2026-08-03T10:00:00Z");
const t = (minutes) => String(now / 1000 + minutes * 60);
const raw = '{"payId":"P-901","merchantRef":"A-1"}';
assert.equal(check(raw, t(-1), sign(t(-1), raw, "s"), "s", now), "ok");
assert.equal(check(raw, t(-6), sign(t(-6), raw, "s"), "s", now), "too old");
assert.equal(check(raw, t(0), sign(t(-6), raw, "s"), "s", now), "bad signature");
assert.equal(check(raw.replace("A-1", "A-2"), t(-1), sign(t(-1), raw, "s"), "s", now), "bad signature");
assert.equal(check(raw, t(-1), "é".repeat(64), "s", now), "bad signature");
console.log("5 cases ok");
~~~

~~~text الناتج
5 cases ok
~~~

الوقت **جوه** التوقيع، فمحدش يقدر يجدد إشعار قديم (الحالة التالتة). و [[Math.abs]] بترفض كمان وقت جاي من المستقبل.

أول نسخة كتبناها كانت بتفحص [[signature.length !== 64]] بدل الـ regex، والحالة الخامسة وقّعتها بـ [[ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH]]: ٦٤ حرف [[é]] طولهم ٦٤ حرف بس ١٢٨ بايت.

وخد بالك: الخمس دقايق بتقلل وقت إعادة الإرسال، ومبتمنعهاش. الربط بـ [[payId]] لسه لازم.` },
            { lvl: 'تحدي', t: R`**صلّح نظام شغال:** عندك ٢٠٠ طلب [[pending]] من قبل التعديل ومعندهمش [[payId]] محفوظ. اكتب خطة نشر من ٤ خطوات بحيث مفيش دفعة حقيقية تضيع، ومفيش يوم الثغرة فيه مفتوحة.`, done: R`الخطة بتقول الطلب القديم بيحصله إيه لما إشعاره يوصل، ومين بيشوفه، وإمتى السطر المؤقت يتشال.`, sol: R`إجابة نموذجية:

1. **احفظ الأول:** انشر تعديل صغير بيحفظ [[payId]] على كل طلب جديد وقت إنشاء الدفع. من غير أي رفض لسه.
2. **املا القديم من المصدر:** من لوحة البوابة أو الـ API بتاعها، هات الدفعات المعلّقة وحط [[payId]] لكل طلب منهم. مش من الإشعارات اللي بتوصل، لأن دي اللي مش واثقين فيها.
3. **ارفض:** انشر [[handleNotice]] الجديدة. طلب مالوش [[payId]] بيروح لقايمة مراجعة ([[202]] و [[review]])، وحد مسؤول بيبص عليها كل يوم.
4. **اقفل:** لما مفيش [[pending]] من غير [[payId]]، خلّي العمود [[NOT NULL]] للطلبات اللي اتبعتت للدفع، والحالة دي متبقاش ممكنة أصلًا.

الخطوتين ١ و ٣ منفصلين بالقصد: لو نشرتهم مرة واحدة، أي عميل كان في نص الدفع وقت الـ deploy هيترفض. والغلطة الشائعة هي «املا [[payId]] من أول إشعار يوصل»: ده بالظبط اللي الثغرة محتاجاه.

الخطة دي متكتبة مش متشغّلة؛ اللي اتشغّل هو حالة [[202]] في الاختبار الرابع.` },
          ],
          ref: [
            { t: "Stripe Docs: Webhook signatures and replay attacks", url: "https://docs.stripe.com/webhooks#replay-attacks" },
            { t: "MDN: 409 Conflict", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`import crypto from "node:crypto";
const SIGNED = ["amount", "payId", "success"];
const sign = (n) => crypto.createHmac("sha256", "lab-secret").update(SIGNED.map((k) => String(n[k])).join("|")).digest("hex");
const real = { payId: "P-901", amount: 50, success: true, merchantRef: "A-1" };
const moved = { ...real, merchantRef: "A-2" };
console.log("moved notice keeps a valid signature:", sign(moved) === sign(real));
console.log("changed amount keeps it:", sign({ ...real, amount: 4000 }) === sign(real));
const saved = { "A-1": "P-901", "A-2": "P-902" };
console.log("bound to the order:", saved[real.merchantRef] === real.payId, saved[moved.merchantRef] === moved.payId);`, expect: [R`moved notice keeps a valid signature: true`, R`changed amount keeps it: false`, R`bound to the order: true false`] },
          ],
        },
        {
          cmd: "حساب دفع واحد لموقعين",
          title: R`اتباع طبق بـ ١٩ يورو فاتفتح كورس بـ ٢٧٥: حساب Stripe واحد لموقعين، والإشعارات بتوصل للاتنين`,
          pre: ["sec/إشعار دفع مزوّر بيعدّي", "sec/إشعار موقّع لطلب تاني", { to: "next/webhook", why: R`الـ route نفسها، وليه الـ body خام، وليه مش من success_url` }],
          learn: R`تربط كل إشعار بطلبك انت وبموقعك انت، وتكتب فحص توقيع Stripe بإيدك لما المكتبة متنفعش في مكانك وتثبت إنه زيها، وتغيّر السر من غير ما يضيع إشعار.`,
          out: R`قبل: [[طبق من المحل التاني → paid: 1042]]. بعد: [[ignored: app kiln-shop]]. وفحصنا مقابل المكتبة الرسمية على ١٤ حالة: [[مختلفين: 0]].`,
          desc: R`ورشة خزف عندها موقعين: محل بيبيع أطباق، وموقع كورسات. وحساب Stripe واحد. عميلة اشترت طبق، وفي نفس الثانية واحد تاني خالص اتفتحله كورس مدفعش فيه حاجة.

التوقيع سليم. الدفع حقيقي. والمكتبة الرسمية شغالة صح. اللي ناقص سؤال محدش سأله: «الدفعة دي **بتاعتي**؟».`,
          example: R`node two-sites.mjs ./fulfil-old.mjs
node two-sites.mjs ./fulfil.mjs
node compare.mjs
node rotate.mjs`,
          try: R`افتح الـ webhook بتاعك ودوّر: بيلاقي الطلب بإيه؟ لو برقم زي [[1042]]، فيه أي نظام تاني على نفس حساب الدفع بيعدّ من ١؟`,
          deep: {
            why: R`الـ webhook endpoint في Stripe بيتسجّل على **الحساب**، مش على موقع: الوثائق بتسمّي نطاقه [[Your account]]، «أحداث الموارد اللي في حسابك». والحساب ميعرفش إن عندك موقعين، فكل endpoint مسجّل على نوع حدث بيوصله من الاتنين.`,
            how: R`التوقيع بيثبت «Stripe بعتته». مبيثبتش «ده لموقعك». فلازم ٣ حاجات من عندك: علامة تطبيقك في [[metadata]]، ورقم الجلسة محفوظ على الطلب من وقت ما اتعمل، والمبلغ والعملة.`,
            when: R`حساب واحد لأكتر من موقع، أو موقع قديم وجديد مع بعض وقت النقل، أو نسخة تجربة وإنتاج على نفس الحساب.`,
            mistakes: R`تلاقي الطلب برقم متسلسل بيتكرر في الموقعين. ترد [[500]] على إشعار الموقع التاني، فـ Stripe تفضل تعيده. تكتب فحص توقيع وتجرّبه على حالة واحدة سليمة. وتدوّر السر وتمسح القديم في نفس اللحظة.`
          },
          teach: R`## المعمل

مفيش حساب ولا مفتاح حقيقي. المكتبة الرسمية بتعرف تعمل توقيع اختبار على جهازك ([[generateTestHeaderString]])، والأحداث مخترعة على شكل الوثائق.

~~~bash
npm init -y
npm i stripe
~~~

الـ webhook القديم، بعد ما التوقيع عدّى:

~~~js fulfil-old.mjs
export function fulfil(event, db) {
  if (event.type !== "checkout.session.completed") return "ignored: " + event.type;
  const session = event.data.object;
  if (session.payment_status !== "paid") return "waiting";
  const done = db.prepare("update orders set status = 'paid' where id = ?").run(session.client_reference_id);
  return done.changes ? "paid: " + session.client_reference_id : "no such order";
}
~~~

وده بيبعتله ٧ إشعارات:

~~~js two-sites.mjs
import { DatabaseSync } from "node:sqlite";
const { fulfil } = await import(process.argv[2]);

const db = new DatabaseSync(":memory:");
db.exec($__btcreate table orders (id text primary key, session_id text unique, item text, total int, currency text, status text default 'pending');
  insert into orders (id, session_id, item, total, currency) values
    ('1042', 'cs_lab_course', 'كورس الخزف', 27500, 'eur'),
    ('1043', 'cs_lab_glaze', 'كورس التزجيج', 18000, 'eur');$__bt);

const event = (over, type = "checkout.session.completed") => ({ id: "evt_lab", type, data: { object: {
  id: "cs_lab_glaze", client_reference_id: "1043", amount_total: 18000, currency: "eur", payment_status: "paid", metadata: { app: "kiln-courses" }, ...over } } });

const plate = { id: "cs_lab_plate", client_reference_id: "1042", amount_total: 1900, metadata: { app: "kiln-shop" } };
console.log("طبق من المحل التاني  ", fulfil(event(plate), db));
console.log("كورس التزجيج، اتدفع  ", fulfil(event({}), db));
console.log("نفس الإشعار تاني     ", fulfil(event({}), db));
console.log("لسه مستني البنك       ", fulfil(event({ id: "cs_lab_course", client_reference_id: "1042", amount_total: 27500, payment_status: "unpaid" }), db));
console.log("مبلغ مختلف           ", fulfil(event({ id: "cs_lab_course", client_reference_id: "1042", amount_total: 100 }), db));
console.log("عملة تانية           ", fulfil(event({ id: "cs_lab_course", client_reference_id: "1042", amount_total: 27500, currency: "huf" }), db));
console.log("جلسة مش عندنا        ", fulfil(event({ id: "cs_lab_other", client_reference_id: "1042" }), db));
for (const o of db.prepare("select id, item, status from orders").all()) console.log(" ", o.id, o.item, o.status);
~~~

~~~text node two-sites.mjs ./fulfil-old.mjs
طبق من المحل التاني   paid: 1042
كورس التزجيج، اتدفع   paid: 1043
نفس الإشعار تاني      paid: 1043
لسه مستني البنك        waiting
مبلغ مختلف            paid: 1042
عملة تانية            paid: 1042
جلسة مش عندنا         paid: 1042
  1042 كورس الخزف paid
  1043 كورس التزجيج paid
~~~

أول سطر هو اللي حصل. الموقعين بيعدّوا طلباتهم من ١، فالمحل عنده [[1042]] (طبق) والكورسات عندها [[1042]] (كورس الخزف). و Stripe بعتت حدث الطبق للاتنين.

وبص على آخر ٣ سطور: مبلغ ١ يورو فتح كورس بـ ٢٧٥، و ٢٧٥ فورنت مجري ([[huf]]، أقل من يورو) فتحوه، وجلسة منعرفهاش فتحته برضه. **نفس الباب، ٤ مفاتيح.**

---

## التصليح: ٣ أسئلة قبل الفتح

~~~js fulfil.mjs
const APP = "kiln-courses";                                     // the same word goes into metadata when we create the session
const PAID = ["checkout.session.completed", "checkout.session.async_payment_succeeded"];

export function fulfil(event, db) {
  if (!PAID.includes(event.type)) return "ignored: " + event.type;
  const session = event.data.object;
  if (session.metadata?.app !== APP) return "ignored: app " + (session.metadata?.app ?? "missing");
  if (session.payment_status !== "paid") return "waiting";
  const find = db.prepare("select * from orders where session_id = ?");
  const order = find.get(session.id);
  if (!order) return "ALERT: our app, unknown session";
  if (order.total !== session.amount_total || order.currency !== session.currency) return "ALERT: wrong amount";
  const done = db.prepare("update orders set status = 'paid' where id = ? and status = 'pending'").run(order.id);
  if (done.changes) return "paid: " + order.id;
  const now = find.get(session.id).status;                      // somebody was faster, or the order is not waiting for money any more
  return now === "paid" ? "already done" : "ALERT: money arrived, order is " + now;
}
~~~

~~~text node two-sites.mjs ./fulfil.mjs
طبق من المحل التاني   ignored: app kiln-shop
كورس التزجيج، اتدفع   paid: 1043
نفس الإشعار تاني      already done
لسه مستني البنك        waiting
مبلغ مختلف            ALERT: wrong amount
عملة تانية            ALERT: wrong amount
جلسة مش عندنا         ALERT: our app, unknown session
  1042 كورس الخزف pending
  1043 كورس التزجيج paid
~~~

1. **الدفعة لتطبيقي؟** [[metadata.app]] بنكتبها احنا وقت إنشاء الجلسة على السيرفر. مش بتاعتنا = تجاهل، وده طبيعي مش خطأ.
2. **أنهي طلب؟** بـ [[session.id]] المحفوظ على الطلب، مش برقم في الإشعار. رقم الجلسة مبيتكررش بين الموقعين.
3. **المبلغ والعملة زي ما كتبنا؟** لو مشغّل أكواد خصم أو ضرايب من عند Stripe، [[amount_total]] هيطلع غير السعر اللي كتبته والعميل دافع صح. ساعتها قارن [[amount_subtotal]] (المجموع قبل الخصم والضريبة، من وثائق الجلسة).

و [[PAID]] فيها حدثين مش واحد: التحويل البنكي بيخلّص الصفحة الأول و [[payment_status]] لسه [[unpaid]] (السطر الرابع: [[waiting]])، ولما الفلوس توصل بعد أيام بييجي [[checkout.session.async_payment_succeeded]]. لو سمعت للأول بس، العميل ده يدفع ومياخدش حاجة.

(مثال Stripe بيفحص [[!= 'unpaid']] مش [[=== 'paid']]، عشان فيه قيمة تالتة [[no_payment_required]] لجلسات مفيهاش دفع دلوقتي. احنا بنبيع مرة واحدة بفلوس، فالأشد أنسب. لو عندك اشتراكات، راجع السطر ده.)

**ونفس الإشعار لو وصل مرتين في نفس اللحظة؟** [[where … and status = 'pending']] جوه الـ [[update]] نفسه: القاعدة بتخلّي واحد بس يلاقي [[pending]]، والتاني [[changes]] عنده صفر. لو سألت الأول وعدّلت بعدها، الاتنين ممكن يعدّوا. قسناها في آخر تمرين. ولو الطلب مبقاش مستني فلوس (اتلغى مثلًا) والفلوس وصلت، دي [[ALERT]] كمان: عميل دفع ومحتاج فلوسه ترجع أو طلبه يرجع.

ولو الجلسة عليها علامتنا ومش عندنا، دي [[ALERT]] مش [[ignored]]: فلوس اتدفعت وطلب ضايع، ولازم حد يشوفه. وفي الحالتين رد بـ [[200]]، لأن الإعادة مش هتغيّر الإجابة. (أي رد غير [[2xx]] بيخلّي Stripe تعيد لحد ٣ أيام.)

> أشهر سبب للـ [[ALERT]] ده: العميل فتح الدفع مرتين. كل مرة جلسة جديدة، وانت حفظت رقم التانية فوق الأولى، وهو دفع في التاب القديمة. الحل: قبل ما تعمل جلسة جديدة اقفل القديمة ([[stripe.checkout.sessions.expire(id)]])، أو احفظ الجلسات في جدول لوحدها: طلب واحد وأكتر من جلسة.

وقت الإنشاء (الشكل من وثائق Stripe، ومش متجرّب هنا لأنه محتاج حساب):

~~~js
const session = await stripe.checkout.sessions.create({
  mode: "payment",
  line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: order.total, product_data: { name: order.item } } }],
  metadata: { app: "kiln-courses" },
  success_url, cancel_url,
});
// save session.id on the order BEFORE sending the buyer to session.url
~~~

ولو هتصلّح نظام شغال: ابعت [[metadata.app]] من الموقعين **الأول**، وسيبه يوم، وبعدين ارفض اللي من غيرها. لو عكست، الجلسات اللي اتعملت قبل التعديل هتترفض وأصحابها دافعين.

---

## التوقيع بإيدك، من غير ما تصدّق نفسك

لو تقدر تستعمل [[constructEvent]] استعملها. بس ساعات بتكتب function في مكان مفيهوش npm، أو عايز ملف من غير dependencies. الـ header شكله كده، واللي بيتوقّع هو [[الوقت.الـ body الخام]]:

~~~text
Stripe-Signature: t=1800000000,v1=5f0c…,v1=a91b…
~~~

~~~js verify.mjs
import { createHmac, timingSafeEqual } from "node:crypto";

// Stripe-Signature: t=<seconds>,v1=<hex>[,v1=<hex>]   signed text = $__bt$__{t}.$__{raw body}$__bt
export function verify(raw, header, secret, { tolerance = 300, now = Date.now() } = {}) {
  if (!secret) throw new Error("no webhook secret");            // our mistake, not the sender's
  const parts = String(header ?? "").split(",").map((p) => p.split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  if (!/^\d+$/.test(t ?? "")) return "no timestamp";
  const want = createHmac("sha256", secret).update($__bt$__{t}.$__bt).update(raw).digest();
  const ok = parts.some(([k, v]) => k === "v1" && /^[0-9a-f]{64}$/.test(v ?? "") && timingSafeEqual(Buffer.from(v, "hex"), want));
  if (!ok) return "bad signature";
  if (now / 1000 - Number(t) > tolerance) return "too old";
  return "ok";
}
~~~

- **[[timingSafeEqual]]** بتاخد نفس الوقت لو أول حرف غلط أو آخر حرف. وبترمي error لو الطولين مختلفين، عشان كده الـ regex قبلها.
- **السر الفاضي بيرمي error.** ده غلطنا احنا، ولازم يبان [[500]] في اللوج، مش «توقيع غلط».
- **[[some]] مش [[find]]:** ممكن ييجي أكتر من [[v1]] (تحت).

والاختبار مش «جرّبته واشتغل». نفس الحالات على المكتبة الرسمية وعلى بتاعنا، ونعدّ الاختلاف:

~~~js compare.mjs
import Stripe from "stripe";
import { verify } from "./verify.mjs";

const stripe = new Stripe("lab-key-not-real");
const SECRET = "lab-webhook-secret", NEXT = "lab-webhook-secret-2";
const raw = JSON.stringify({ id: "evt_lab", object: "event", type: "checkout.session.completed", data: { object: { id: "cs_lab", note: "طبق" } } });
const now = Math.floor(Date.now() / 1000);
const head = (secret, timestamp = now, payload = raw) => stripe.webhooks.generateTestHeaderString({ payload, secret, timestamp });
const v1 = (h) => h.split(",").find((p) => p.startsWith("v1="));
const good = head(SECRET);

const cases = {
  "سليم": [raw, good],
  "حرف اتغيّر في الـ body": [raw.replace("cs_lab", "cs_lob"), good],
  "نفس الـ JSON بمسافات": [JSON.stringify(JSON.parse(raw), null, 2), good],
  "سر تاني": [raw, head(NEXT)],
  "من ٦ دقايق": [raw, head(SECRET, now - 360)],
  "الوقت اتغيّر بس": [raw, head(SECRET, now - 360).replace(/t=\d+/, "t=" + now)],
  "بعد ٦ دقايق (ساعة غلط)": [raw, head(SECRET, now + 360)],
  "تدوير: الجديد الأول": [raw, $__btt=$__{now},$__{v1(head(NEXT))},$__{v1(good)}$__bt],
  "تدوير: القديم الأول": [raw, $__btt=$__{now},$__{v1(good)},$__{v1(head(NEXT))}$__bt],
  "خانات زيادة في الـ header": [raw, good + ",v0=00,secret=whsec_***,destination=we_lab,payload=a25aefc6"],
  "التوقيع باسم v0": [raw, good.replace("v1=", "v0=")],
  "توقيع مقصوص": [raw, good.slice(0, -2)],
  "header فاضي": [raw, ""],
  "من غير header": [raw, undefined],
};
let different = 0;
for (const [name, [body, header]] of Object.entries(cases)) {
  let theirs = "ok";
  try { stripe.webhooks.constructEvent(body, header, SECRET); } catch { theirs = "refused"; }
  const ours = verify(body, header, SECRET), same = (ours === "ok") === (theirs === "ok");
  if (!same) different++;
  console.log(same ? "=" : "≠", name.padEnd(26), theirs.padEnd(8), ours);
}
for (const empty of ["", undefined]) {
  let ours, theirs;
  try { ours = verify(raw, head("x"), empty); } catch (e) { ours = "throws: " + e.message; }
  try { theirs = stripe.webhooks.constructEvent(raw, good, empty) && "ok"; } catch (e) { theirs = "refused"; }
  console.log("سر", JSON.stringify(empty) ?? "undefined", "|", theirs, "|", ours);
}
console.log("مختلفين:", different);
~~~

~~~text node compare.mjs
= سليم                       ok       ok
= حرف اتغيّر في الـ body     refused  bad signature
= نفس الـ JSON بمسافات       refused  bad signature
= سر تاني                    refused  bad signature
= من ٦ دقايق                 refused  too old
= الوقت اتغيّر بس            refused  bad signature
= بعد ٦ دقايق (ساعة غلط)     ok       ok
= تدوير: الجديد الأول        ok       ok
= تدوير: القديم الأول        ok       ok
= خانات زيادة في الـ header  ok       ok
= التوقيع باسم v0            refused  bad signature
= توقيع مقصوص                refused  bad signature
= header فاضي                refused  no timestamp
= من غير header              refused  no timestamp
سر "" | refused | throws: no webhook secret
سر undefined | refused | throws: no webhook secret
مختلفين: 0
~~~

المقارنة دي مسكت علينا غلطة فعلًا. أول نسخة كان فيها [[Math.abs]] حوالين فرق الوقت، «عشان نرفض المستقبل كمان»، وطلع:

~~~text
≠ بعد ٦ دقايق (ساعة غلط)     ok       too old
~~~

شكلها أأمن، وهي أسوأ. الوقت جوه التوقيع، فمحدش يقدر يغيّره غير Stripe. «المستقبل» معناه حاجة واحدة: **ساعة سيرفرنا متأخرة**. والنسخة دي كانت هترفض كل الدفعات الحقيقية يومها. (واظبط الساعة بـ NTP برضه، الوثائق بتطلبها: لو بقت سابقة ٦ دقايق هترفض كله.)

---

## السر بيتقري إمتى؟

ضفت السر في لوحة الاستضافة، والـ function لسه بتقول «مفيش سر». فين القراية؟

~~~js late.mjs
import http from "node:http";
const atTop = process.env.PAY_HOOK_SECRET;                      // read once, when the file loads
http.createServer((req, res) => {
  const inside = process.env.PAY_HOOK_SECRET;                   // read on every request
  res.end(JSON.stringify({ atTop: Boolean(atTop), inside: Boolean(inside) }));
}).listen(4330, async () => {
  const ask = async (when) => console.log(when, await (await fetch("http://localhost:4330")).text());
  await ask("before:");
  process.env.PAY_HOOK_SECRET = "added-later";                  // stands in for adding the secret while the function is warm
  await ask("after: ");
  process.exit();
});
~~~

~~~text node late.mjs
before: {"atTop":false,"inside":false}
after:  {"atTop":false,"inside":true}
~~~

سطر فوق الملف بيتقري **مرة** لما النسخة تقوم. (المعمل بيغيّر المتغير جوه نفس البرنامج. في الاستضافة الحقيقية بعضها بيقوّم نسخة جديدة مع كل تغيير وبعضها لأ، فالقراية جوه الطلب بتشتغل مع الاتنين.)

ولاحظ إن الرد [[true/false]] بس. كده بتتأكد إن السر وصل من غير ما تطبعه، ولا حتى «أول ٤ حروف».

## الاتنين مع بعض في سيرفر

[[verify]] و [[fulfil]] محتاجين حد يناديهم بالترتيب الصح: البايتات الخام، التوقيع، وبعدين الـ JSON.

~~~js server.mjs
import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import { verify } from "./verify.mjs";
import { fulfil } from "./fulfil.mjs";

const db = new DatabaseSync(":memory:");                        // your real database goes here
db.exec($__btcreate table orders (id text primary key, session_id text unique, item text, total int, currency text, status text default 'pending');
  insert into orders (id, session_id, item, total, currency) values ('1043', 'cs_lab_glaze', 'كورس التزجيج', 18000, 'eur');$__bt);

http.createServer(async (req, res) => {
  const reply = (status, text) => { console.log(status, text); res.writeHead(status).end(); };
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      if ((size += chunk.length) > 1_000_000) return reply(413, "too big");
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks);                          // the bytes as they arrived, before any JSON.parse
    const verdict = verify(raw, req.headers["stripe-signature"], process.env.PAY_HOOK_SECRET);
    if (verdict !== "ok") return reply(400, verdict);
    reply(200, fulfil(JSON.parse(raw), db));
  } catch (error) {
    reply(500, "error: " + error.message);                      // no secret, or the database is down: Stripe tries again later
  }
}).listen(4331, () => console.log("http://localhost:4331"));
~~~

~~~ini hook.env
PAY_HOOK_SECRET=lab-webhook-secret
~~~

وده بيخبط عليه ٦ خبطات، والمكتبة الرسمية هي اللي بتوقّع:

~~~js knock.mjs
import Stripe from "stripe";
const stripe = new Stripe("lab-key-not-real");
const body = (session) => JSON.stringify({ id: "evt_lab", object: "event", type: "checkout.session.completed", data: { object: { payment_status: "paid", currency: "eur", ...session } } });
const course = body({ id: "cs_lab_glaze", amount_total: 18000, metadata: { app: "kiln-courses" } });
const plate = body({ id: "cs_lab_plate", amount_total: 1900, metadata: { app: "kiln-shop" } });
const sign = (payload, secret) => stripe.webhooks.generateTestHeaderString({ payload, secret });

const knock = async (name, payload, signature) => {
  const res = await fetch("http://localhost:4331", { method: "POST", body: payload, headers: signature ? { "stripe-signature": signature } : {} });
  console.log(res.status, name);
};
await knock("مزوّر من غير توقيع", course);
await knock("مزوّر بسر من عنده", course, sign(course, "guess"));
await knock("كورس التزجيج، سليم", course, sign(course, "lab-webhook-secret"));
await knock("نفسه تاني", course, sign(course, "lab-webhook-secret"));
await knock("طبق من المحل", plate, sign(plate, "lab-webhook-secret"));
await knock("مليون حرف وزيادة", "x".repeat(1_100_000));
~~~

شغّل [[node --env-file=hook.env server.mjs]] في ترمنال، و [[node knock.mjs]] في ترمنال تاني:

~~~text node knock.mjs
400 مزوّر من غير توقيع
400 مزوّر بسر من عنده
200 كورس التزجيج، سليم
200 نفسه تاني
200 طبق من المحل
413 مليون حرف وزيادة
~~~

~~~text لوج السيرفر
400 no timestamp
400 bad signature
200 paid: 1043
200 already done
200 ignored: app kiln-shop
413 too big
~~~

- **السبب في اللوج بس.** اللي بره بياخد رقم من غير كلام، فاللي بيجرّب يزوّر ميعرفش وقف فين.
- **[[raw]] بايتات ([[Buffer]])** مش object. لو حطيت middleware بيعمل [[JSON.parse]] قبلها، كل التوقيعات هتقع (سطر «نفس الـ JSON بمسافات» فوق).
- **[[413]]:** العنوان ده مفتوح للإنترنت كله، فأي حد يقدر يبعتله ملف كبير يملا الذاكرة. الحد بيتشاف **وهو بيقرا**، مش بعد ما يخلص.

دلوقتي شغّل السيرفر من غير [[--env-file]]، يعني السر ناقص: الخمسة الأولانيين بيرجعوا [[500]] و [[error: no webhook secret]]. وده اللي عايزينه: محدش بيعدّي، و Stripe بتعيد لوحدها، فلما تحط السر الدفعات اللي فاتت بتوصل. لو كنا بنرد [[200]] كانت ضاعت.

## تدوير السر

وثائق Stripe: لما تعمل Roll secret بتختار القديم يموت فورًا، أو يعيش معاك لحد ٧ أيام. في المدة دي بيوصلك **توقيع لكل سر**:

~~~js rotate.mjs
import { createHmac } from "node:crypto";
import { verify } from "./verify.mjs";

const raw = '{"id":"evt_lab"}', t = Math.floor(Date.now() / 1000);
const sign = (...secrets) => $__btt=$__{t},$__bt + secrets.map((s) => "v1=" + createHmac("sha256", s).update($__bt$__{t}.$__{raw}$__bt).digest("hex")).join(",");
const plans = {
  "القديم يموت فورًا": [["بعد التدوير", ["new"], "old"], ["غيّرنا السر عندنا", ["new"], "new"]],
  "القديم عايش مؤقتًا": [["بعد التدوير", ["new", "old"], "old"], ["غيّرنا السر عندنا", ["new", "old"], "new"], ["القديم مات", ["new"], "new"]],
  "نسينا نغيّره عندنا": [["بعد التدوير", ["new", "old"], "old"], ["القديم مات", ["new"], "old"]],
};
for (const [plan, steps] of Object.entries(plans)) {
  console.log(plan);
  for (const [step, signedWith, ours] of steps) console.log("  ", step.padEnd(20), verify(raw, sign(...signedWith), ours));
}
~~~

~~~text node rotate.mjs
القديم يموت فورًا
   بعد التدوير          bad signature
   غيّرنا السر عندنا    ok
القديم عايش مؤقتًا
   بعد التدوير          ok
   غيّرنا السر عندنا    ok
   القديم مات           ok
نسينا نغيّره عندنا
   بعد التدوير          ok
   القديم مات           bad signature
~~~

«فورًا» معناها إن كل إشعار بين الدوسة والـ deploy بيترفض. اختارها بس لو السر اتسرّب. غير كده: دوّر، غيّره عندك، **واتأكد من اللوج إن الجديد شغال قبل ما القديم يموت**. الحالة التالتة هي اللي بتنسى فيها، وبتقع بعد أسبوع لما محدش فاكر.`,
          lines: [
            R`٧ إشعارات على الكود القديم: أول واحد طبق من موقع تاني، وبيفتح كورس.`,
            R`نفس الـ ٧ على الجديد.`,
            R`فحص التوقيع بتاعنا قصاد المكتبة الرسمية، حالة بحالة.`,
            R`التدوير بـ ٣ خطط، وإمتى الإشعارات بتترفض.`,
          ],
          sol: R`رقم متسلسل ([[1042]]) مشترك بين نظامين = لازم تصليح. رقم الجلسة أو UUID محفوظ على الطلب = كويس، وزوّد [[metadata.app]] عشان تعرف تفرّق بين «مش بتاعي» و «بتاعي وضايع».

اتجرّب على Node 24 ومكتبة stripe 23.4.0 من غير أي اتصال بـ Stripe. إنشاء الجلسة وقفلها، ومدة الـ ٧ أيام، والإعادة ٣ أيام، ومين بيوصله الحدث: من الوثائق.`,
          practice: [
            { lvl: 'سريع', t: R`**مين مسموح يرجع لجهازه؟** وقت التطوير عايز صفحة الرجوع من الدفع تبقى على جهازك، فالدالة بتقبل [[Origin]] محلي وتحطه في [[success_url]]. ٣ أشكال للفحص: [[startsWith]]، و regex من غير [[$]]، و regex كامل. مين فيهم بيعدّي [[http://127.0.0.1.evil.example]]؟ وليه الـ regex من غير [[\.]] مشكلة كمان؟`, done: R`جدول فيه ٣ فحوصات × ٨ عناوين، وعمود واحد بس سليم.`, sol: R`~~~js origin.mjs
const rules = {
  "startsWith": (o) => o.startsWith("http://127.0.0.1") || o.startsWith("http://localhost"),
  "regex من غير $": (o) => /^http:\/\/(127.0.0.1|localhost)/.test(o),
  "regex كامل": (o) => /^http:\/\/(127\.0\.0\.1|localhost)(:\d{2,5})?$/.test(o),
};
const origins = ["http://localhost:5500", "http://127.0.0.1:5500", "http://127.0.0.1.evil.example", "http://localhost.evil.example", "http://127x0y0z1", "https://localhost:5500", "null", ""];
console.log("".padEnd(32), Object.keys(rules).join(" | "));
for (const o of origins) console.log((o || "(فاضي)").padEnd(32), Object.values(rules).map((f) => (f(o) ? "يعدّي" : "-")).join(" | "));
~~~

~~~text
                                 startsWith | regex من غير $ | regex كامل
http://localhost:5500            يعدّي | يعدّي | يعدّي
http://127.0.0.1:5500            يعدّي | يعدّي | يعدّي
http://127.0.0.1.evil.example    يعدّي | يعدّي | -
http://localhost.evil.example    يعدّي | يعدّي | -
http://127x0y0z1                 - | يعدّي | -
https://localhost:5500           - | - | -
null                             - | - | -
(فاضي)                           - | - | -
~~~

- [[127.0.0.1.evil.example]] دومين عادي أي حد يشتريه، وأوله شبه جهازك. من غير [[$]] الفحص بيبص على **الأول** بس.
- [[127x0y0z1]] عدّى لأن النقطة في الـ regex معناها «أي حرف».
- [[null]] قيمة حقيقية بتيجي من iframe معزول أو ملف محلي. متقارنهاش بنص وتقبلها.

والأنضف في الإنتاج: متبنيش [[success_url]] من الطلب خالص. خدها من الإعدادات، وخلّي القبول المحلي ده في بيئة التطوير بس.` },
            { lvl: 'تطبيق', t: R`**اللي فات:** الثغرة كانت شغالة شهور. عندك جدول طلبات، وملف الجلسات اللي نزّلته من Stripe. طلّع: مين اتسلّم من غير ما يدفع عندك، ومين دفع ومتسلّمش.`, done: R`٣ صفوف: اتنين اتفتحوا غلط، وواحد دافع ومستني.`, sol: R`~~~js audit.mjs
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(":memory:");
db.exec($__btcreate table orders (id text, item text, total int, status text);
  insert into orders values ('1042','كورس الخزف',27500,'paid'),('1043','كورس التزجيج',18000,'paid'),('1044','ورشة العجلة',9000,'pending'),('1045','كورس الراكو',31000,'paid');
  create table sessions (id text, app text, client_reference_id text, amount_total int, payment_status text);   -- exported from Stripe
  insert into sessions values ('cs_lab_a','kiln-shop','1042',1900,'paid'),('cs_lab_b','kiln-courses','1043',18000,'paid'),('cs_lab_c','kiln-courses','1044',9000,'paid'),('cs_lab_d','kiln-shop','1045',31000,'paid');$__bt);
const rows = db.prepare($__bt
  select o.id, o.item, o.total, o.status, count(s.id) as payments
  from orders o left join sessions s on s.client_reference_id = o.id and s.app = 'kiln-courses' and s.amount_total = o.total and s.payment_status = 'paid'
  group by o.id having (o.status = 'paid') <> (count(s.id) > 0)$__bt).all();
for (const r of rows) console.log(r.status === "paid" ? "اتسلّم من غير دفع:" : "اتدفع ومتسلّمش:", r.id, r.item, r.total / 100);
~~~

~~~text
اتسلّم من غير دفع: 1042 كورس الخزف 275
اتدفع ومتسلّمش: 1044 ورشة العجلة 90
اتسلّم من غير دفع: 1045 كورس الراكو 310
~~~

- الـ [[join]] فيه كل شروط الفتح الجديدة: التطبيق، والمبلغ، والحالة. لو حطيت [[s.app = …]] في [[where]] بدل [[on]]، الطلبات اللي مالهاش دفعة هتختفي، وهي بالظبط اللي بتدوّر عليها.
- [[1045]] ملفت: المبلغ **نفسه** ٣١٠، بس من المحل. فحص المبلغ لوحده كان هيعدّيه.
- ابدأ بـ [[1044]]: ده عميل دفع ومستني. اللي اتفتحلهم غلط مش حرامية، ده غلطنا، فالقرار مع صاحب الموقع مش [[update]] في الخباثة.` },
            { lvl: 'تحدي', t: R`**اكسر [[verify]]:** غيّر سطر واحد في [[verify.mjs]] كل مرة، وشوف [[compare.mjs]] بيمسك مين: (أ) [[some]] تبقى بتبص على أول [[v1]] بس، (ب) تشيل فحص الوقت، (ج) تشيل [[if (!secret)]]، (د) توقّع [[raw]] من غير الوقت. أنهي واحدة خطيرة؟`, done: R`الأربعة بيبانوا، وقلت أنهي بيدخّل مزوّر وأنهي بيرفض حقيقي.`, sol: R`~~~js mutate.mjs
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const source = fs.readFileSync("verify.mjs", "utf8");
const breaks = {
  "(أ) أول v1 بس": ["parts.some(", 'parts.filter(([k]) => k === "v1").slice(0, 1).some('],
  "(ب) من غير وقت": [/ {2}if \(now.*\n/, ""],
  "(ج) من غير فحص السر": [/ {2}if \(!secret\).*\n/, ""],
  "(د) من غير الوقت في النص": [".update($__bt$__{t}.$__bt)", ""],
};
try {
  for (const [name, [from, to]] of Object.entries(breaks)) {
    const broken = source.replace(from, to);
    if (broken === source) throw new Error("nothing changed: " + name);        // a mutation that changes nothing proves nothing
    fs.writeFileSync("verify.mjs", broken);
    const out = execFileSync("node", ["compare.mjs"], { encoding: "utf8" });
    console.log(name);
    for (const line of out.split("\n")) if (line.startsWith("≠") || (line.startsWith("سر ") && !line.includes("no webhook secret"))) console.log("   " + line);
  }
} finally {
  fs.writeFileSync("verify.mjs", source);                       // put the real file back, even after an error
}
~~~

~~~text node mutate.mjs
(أ) أول v1 بس
   ≠ تدوير: الجديد الأول        ok       bad signature
(ب) من غير وقت
   ≠ من ٦ دقايق                 refused  ok
(ج) من غير فحص السر
   سر "" | refused | bad signature
   سر undefined | refused | throws: The "key" argument must be of type string or an instance of ArrayBuffer, Buffer, TypedArray, DataView, KeyObject, or CryptoKey. Received undefined
(د) من غير الوقت في النص
   ≠ سليم                       ok       bad signature
   ≠ بعد ٦ دقايق (ساعة غلط)     ok       bad signature
   ≠ تدوير: الجديد الأول        ok       bad signature
   ≠ تدوير: القديم الأول        ok       bad signature
   ≠ خانات زيادة في الـ header  ok       bad signature
~~~

السكريبت بيغيّر الملف الحقيقي وبيرجّعه في [[finally]]، وبيقف لو التغيير مغيّرش حاجة: تخريب محصلش وطالع «سليم» بيخدعك.


- **(أ) بيرفض حقيقي:** وقت التدوير بس، ولما الجديد ييجي الأول. يعني غلطة نايمة لحد أول مرة تغيّر السر.
- **(ب) بيقبل قديم:** إشعار اتسرق من لوج من شهر بيشتغل تاني. الـ [[status = 'pending']] بيقلل الضرر، والوقت بيقفله.
- **(ج)** النص الفاضي مفتاح صالح في HMAC، فأي حد يوقّع بيه وانت ناسي السر **بيعدّي**. دي أخطر واحدة، و [[secret ?? ""]] في أي مكان كفاية عشان تفتحها. و [[compare]] ورّتك اختلاف الرسالة بس، فجرّبها كمهاجم:

~~~js empty-key.mjs
import { createHmac } from "node:crypto";
import { verify } from "./verify.mjs";
const raw = '{"fake":true}', t = Math.floor(Date.now() / 1000);
const v1 = createHmac("sha256", "").update($__bt$__{t}.$__{raw}$__bt).digest("hex");      // the attacker needs no secret
try { console.log(verify(raw, $__btt=$__{t},v1=$__{v1}$__bt, "")); } catch (e) { console.log("throws:", e.message); }
~~~

~~~text node empty-key.mjs (بعد ما تشيل سطر if (!secret) بإيدك)
ok
~~~

~~~text node empty-key.mjs (والسطر في مكانه)
throws: no webhook secret
~~~

- **(د) بيرفض كله**، فهتتمسك من أول دقيقة. الغلط اللي بيوقّف كل حاجة أرخص من الغلط الساكت.` },
            { lvl: 'تحدي', t: R`**إشعارين في نفس اللحظة:** Stripe ممكن تبعت نفس الحدث مرتين، وانت مشغّل نسختين من السيرفر على نفس القاعدة. زميلك كتب «اقرا الطلب، لو مش [[paid]] خلّيه [[paid]] وابعت الكورس». اكتب [[race.mjs]] يشغّل نسختين بجد، يبعت لهم ٢٠٠ إشعار مع بعض، ويعدّ كام مرة الكورس اتبعت. وقارنها بـ [[fulfil]].`, done: R`بـ [[fulfil]]: ٢٠٠ طلب و ٢٠٠ فتحة، كل مرة تشغّله. وبطريقة زميلك العدد بيعدّي الـ ٢٠٠.`, sol: R`~~~js race.mjs
// node race.mjs        the same event reaches two copies of the server together, 200 times
import fs from "node:fs";
import { fork } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { fulfil } from "./fulfil.mjs";

const ROUNDS = 200, FILE = "race.db";
const careless = (event, db) => {                               // asks first, writes after
  const order = db.prepare("select * from orders where session_id = ?").get(event.data.object.id);
  if (order.status === "paid") return "already done";
  db.prepare("update orders set status = 'paid' where id = ?").run(order.id);
  return "paid: " + order.id;
};
const open = () => { const db = new DatabaseSync(FILE); db.exec("pragma busy_timeout = 5000"); return db; };

if (process.argv[2]) {                                          // one copy of the server
  const db = open(), run = process.argv[2] === "careless" ? careless : fulfil;
  let opened = 0;
  process.on("message", (n) => {
    if (n === "end") { process.send({ opened }); process.disconnect(); return; }
    const event = { type: "checkout.session.completed", data: { object: { id: "cs_" + n, amount_total: 18000, currency: "eur", payment_status: "paid", metadata: { app: "kiln-courses" } } } };
    if (run(event, db).startsWith("paid")) opened++;
  });
  process.send("ready");
} else for (const which of ["careless", "fulfil"]) {
  fs.rmSync(FILE, { force: true });
  const db = open();
  db.exec("create table orders (id text primary key, session_id text unique, total int, currency text, status text default 'pending')");
  for (let n = 0; n < ROUNDS; n++) db.prepare("insert into orders (id, session_id, total, currency) values (?, ?, 18000, 'eur')").run("o" + n, "cs_" + n);
  db.close();
  const copies = [1, 2].map(() => fork("race.mjs", [which]));
  await Promise.all(copies.map((c) => new Promise((ok) => c.once("message", ok))));
  const totals = copies.map((c) => new Promise((ok) => c.on("message", (m) => ok(m.opened))));
  for (let n = 0; n < ROUNDS; n++) for (const c of copies) c.send(n);
  for (const c of copies) c.send("end");
  console.log(which.padEnd(9), "orders:", ROUNDS, "| opened:", (await Promise.all(totals)).reduce((a, b) => a + b, 0));
}
~~~

~~~text node race.mjs، تلات مرات ورا بعض
careless  orders: 200 | opened: 201
fulfil    orders: 200 | opened: 200
careless  orders: 200 | opened: 201
fulfil    orders: 200 | opened: 200
careless  orders: 200 | opened: 202
fulfil    orders: 200 | opened: 200
~~~

- **[[fork]]** بيشغّل نفس الملف كبرنامج تاني، فدول نسختين حقيقيتين على نفس ملف القاعدة، مش دالتين ورا بعض.
- **[[careless]]:** فيه لحظة بين «اقرا» و «اكتب». لو النسخة التانية قرت في اللحظة دي، هتشوف [[pending]] هي كمان، والاتنين يبعتوا. رقمك هيختلف عن رقمي، وممكن مرة يطلع 200 بالصدفة. ده اللي بيخلّي الغلطة دي تعدّي من أي تجربة عادية.
- **[[fulfil]]:** السؤال والتعديل في أمر واحد، والقاعدة بتنفّذ الأوامر على نفس الصف واحد ورا التاني. اللي [[changes]] عنده 1 هو بس اللي يبعت.
- **[[busy_timeout]]** خاص بـ SQLite: لو الملف مقفول، استنى بدل ما تقع.

**الغلط الشائع:** تحط متغير [[let done = new Set()]] في السيرفر عشان تفتكر الأحداث. كل نسخة ليها ذاكرتها، وبتتمسح مع كل إعادة تشغيل.` },
          ],
          ref: [
            { t: "Stripe: Webhooks (verify manually, roll secrets)", url: "https://docs.stripe.com/webhooks" },
            { t: "Stripe: Fulfill orders", url: "https://docs.stripe.com/checkout/fulfillment" },
            { t: "Stripe: Checkout Session object", url: "https://docs.stripe.com/api/checkout/sessions/object" },
            { t: "Stripe: Metadata", url: "https://docs.stripe.com/metadata" },
            { t: "stripe-node: Webhooks.ts", url: "https://github.com/stripe/stripe-node/blob/master/src/Webhooks.ts" },
            { t: "Node.js: crypto.timingSafeEqual", url: "https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`import { createHmac, timingSafeEqual } from "node:crypto";

// Stripe-Signature: t=<seconds>,v1=<hex>[,v1=<hex>]   signed text = $__bt$__{t}.$__{raw body}$__bt
function verify(raw, header, secret, { tolerance = 300, now = Date.now() } = {}) {
  if (!secret) throw new Error("no webhook secret");            // our mistake, not the sender's
  const parts = String(header ?? "").split(",").map((p) => p.split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  if (!/^\d+$/.test(t ?? "")) return "no timestamp";
  const want = createHmac("sha256", secret).update($__bt$__{t}.$__bt).update(raw).digest();
  const ok = parts.some(([k, v]) => k === "v1" && /^[0-9a-f]{64}$/.test(v ?? "") && timingSafeEqual(Buffer.from(v, "hex"), want));
  if (!ok) return "bad signature";
  if (now / 1000 - Number(t) > tolerance) return "too old";
  return "ok";
}
const raw = "{\"id\":\"evt_lab\"}", now = 1800000000000, t = 1800000000;
const sign = (s, at = t, body = raw) => createHmac("sha256", s).update($__bt$__{at}.$__{body}$__bt).digest("hex");
const run = (name, header, body = raw) => console.log(name + ":", verify(body, header, "new", { now }));
run("good", $__btt=$__{t},v1=$__{sign("new")}$__bt);
run("rolling", $__btt=$__{t},v1=$__{sign("old")},v1=$__{sign("new")}$__bt);
run("tampered", $__btt=$__{t},v1=$__{sign("new")}$__bt, raw + " ");
run("old", $__btt=$__{t - 301},v1=$__{sign("new", t - 301)}$__bt);
run("retimed", $__btt=$__{t},v1=$__{sign("new", t - 301)}$__bt);
run("none", undefined);`, expect: ["good: ok", "rolling: ok", "tampered: bad signature", "old: too old", "retimed: bad signature", "none: no timestamp"] },
          ],
        },
        {
          cmd: "التحقق رجّع valid من غير سر",
          title: R`JWT_SECRET فاضي، فدالة التحقق قالت valid لأي توكن`,
          pre: ["sec/إشعار دفع مزوّر بيعدّي", { to: "web/localStorage و JWT", why: R`لو لسه معرفتش الـ JWT شكله إيه وبيتخزن فين` }],
          learn: R`تصمم دالة تحقق مفيهاش إجابة تتفهم غلط، وتخلّي السر الناقص يوقف السيرفر، وتختبر كل طريق بيوصل لـ «مش متأكد».`,
          out: R`كلمة [[garbage]] مكان التوكن رجّعت طلبات **كل** العملاء بـ [[200]] لما السر كان فاضي. بعد التصليح: السيرفر مبيقومش، ولو السر اختفى وهو شغال الدالة بترمي error.`,
          desc: R`دالة تحقق من JWT في منصة معمل بترجّع [[{ valid, decoded }]]. لو متغير السر فاضي، الدالة بتكتب تحذير وترجّع [[{ valid: true, decoded: null }]]: «مفيش سر، يبقى مفيش حاجة أفحصها».

الكود اللي بينادي بيبص على [[valid]] بس. و [[decoded?.sub]] بقت [[undefined]]، والفلتر اللي بعدها فهم «مفيش مستخدم محدد» على إنها «هات الكل». تلات سطور كل واحد فيهم شكله معقول، ومع بعض بيفتحوا الداتا كلها.`,
          example: R`node demo-old.js
docker compose config
docker compose -f strict.yaml config
node --test`,
          try: R`شغّل [[demo-old.js]] من الشرح. قبل ما تقرا الناتج: السطر التالت (سر فاضي + [[garbage]]) هيرجّع كام طلب، وليه مش صفر؟`,
          deep: {
            why: R`السر الفاضي مش حالة نادرة: ملف [[.env]] متنسخش، أو اسم المتغير اتغيّر، أو [[docker compose]] مالقاهوش فحط نص فاضي وكمّل. المكتبات المعروفة بترمي error في الحالة دي. الثغرة بتيجي من الغلاف الصغير اللي بنكتبه حواليها عشان «مايوقعش على جهاز المطوّر».`,
            how: R`المشكلة في شكل الإجابة. [[{ valid: true, decoded: null }]] فيها معلومتين بيكدّبوا بعض، واللي بينادي لازم يفتكر يبص على الاتنين.

التصميم الأأمن بيرجّع حاجة واحدة:
**payload** = اتفحص على سرك وطلع سليم.
**null** = مرفوض، أيًا كان السبب.
**throw** = معرفتش أفحص، ودي غلطة إعداد مش غلطة مستخدم.

كده مفيش طريقة تاخد «سليم» من غير ما يبقى معاك مستخدم.`,
            when: R`أي دالة اسمها [[verify]] أو [[check]] أو [[is...Allowed]] أو [[validate]]: اسأل بترجّع إيه لو الإعداد ناقص، أو الخدمة اللي بتسألها واقعة، أو رمت error جواها. دوّر على [[catch { return true }]] و [[if (!secret) return]].`,
            mistakes: R`تحط سر افتراضي في الكود: [[process.env.JWT_SECRET || "secret"]]. ده أسوأ من الفاضي، لأن أي حد قرا الكود يقدر يعمل توكن سليم. تعتبر تحذير في اللوج حماية. تفحص وقت التشغيل بس وتسيب الدالة نفسها بتعدّي. تستخدم [[jwt.decode]] مكان [[jwt.verify]]: دي بتفك وبس. وتكتب فلتر معناه «لو مفيش مستخدم هات الكل».`
          },
          teach: R`## الكود

~~~js old/auth.js
const crypto = require("node:crypto");

const b64 = (x) => Buffer.from(x).toString("base64url");
const mac = (data, secret) => crypto.createHmac("sha256", secret).update(data).digest("base64url");

function signToken(payload, secret) {
  const data = b64('{"alg":"HS256","typ":"JWT"}') + "." + b64(JSON.stringify(payload));
  return data + "." + mac(data, secret);
}

function verifyToken(token, secret) {
  if (!secret) {
    console.warn("[auth] JWT_SECRET is not set, skipping check");
    return { valid: true, decoded: null };
  }
  const [head, body, sig] = String(token).split(".");
  if (sig !== mac($__bt$__{head}.$__{body}$__bt, secret)) return { valid: false, decoded: null };
  return { valid: true, decoded: JSON.parse(Buffer.from(body, "base64url")) };
}

module.exports = { signToken, verifyToken };
~~~

~~~js old/app.js
const { verifyToken } = require("./auth.js");

const ORDERS = [
  { id: 1, userId: "sara", total: 120 },
  { id: 2, userId: "omar", total: 900 },
];

function listOrders(token, env) {
  const { valid, decoded } = verifyToken(token, env.JWT_SECRET);
  if (!valid) return { status: 401 };
  const userId = decoded?.sub;
  return { status: 200, orders: ORDERS.filter((o) => !userId || o.userId === userId) };
}

module.exports = { listOrders };
~~~

الـ JWT تلات أجزاء بينهم نقطة: الرأس، والبيانات، والتوقيع. كتبنا الـ HMAC بـ [[node:crypto]] عشان تشوف كل خطوة؛ في مشروعك استخدم مكتبة ([[jose]] أو [[jsonwebtoken]]).

---

## التشغيل: تلات حالات

~~~js demo-old.js
const { signToken } = require("./old/auth.js");
const { listOrders } = require("./old/app.js");
const secret = "a-long-lab-secret-of-32-characters!!";
const sara = signToken({ sub: "sara" }, secret);
console.log("secret set,   sara's token:", JSON.stringify(listOrders(sara, { JWT_SECRET: secret })));
console.log("secret set,   garbage     :", JSON.stringify(listOrders("garbage", { JWT_SECRET: secret })));
console.log("secret empty, garbage     :", JSON.stringify(listOrders("garbage", { JWT_SECRET: "" })));
~~~

~~~text الناتج
secret set,   sara's token: {"status":200,"orders":[{"id":1,"userId":"sara","total":120}]}
secret set,   garbage     : {"status":401}
[auth] JWT_SECRET is not set, skipping check
secret empty, garbage     : {"status":200,"orders":[{"id":1,"userId":"sara","total":120},{"id":2,"userId":"omar","total":900}]}
~~~

أول سطرين هما اللي أي حد هيجرّبهم، والاتنين سليمين. التالت بيحصل بس لما الإعداد ينقص، ومفيش ولا error: تحذير في لوج محدش بيقراه، ورد [[200]].

امشي مع السلسلة:

| الخطوة | القيمة | شكلها لوحدها |
|---|---|---|
| [[verifyToken]] | [[{ valid: true, decoded: null }]] | «مفيش سر على جهازي، عدّيها» |
| [[if (!valid)]] | مدخلش | «فحصنا الـ valid» |
| [[decoded?.sub]] | [[undefined]] | «[[?.]] عشان مايوقعش» |
| [[!userId \|\| ...]] | [[true]] لكل الصفوف | «الأدمن بيشوف الكل من غير فلتر» |

[[?.]] هنا خبّت المشكلة: من غيرها الكود كان هيقع بـ [[TypeError]] ومحدش كان هيشوف داتا حد.

---

## السر بيبقى فاضي إزاي؟

~~~yaml compose.yaml
services:
  api:
    image: node:24-alpine
    environment:
      JWT_SECRET: $__{JWT_SECRET}
~~~

والمتغير مش موجود على الجهاز:

~~~text docker compose config (من غير الوقت وسطور name و networks)
level=warning msg="The \"JWT_SECRET\" variable is not set. Defaulting to a blank string."
services:
  api:
    environment:
      JWT_SECRET: ""
    image: node:24-alpine
~~~

[[docker compose]] حط نص فاضي وكمّل برقم خروج ٠. خلّيه يقف:

~~~yaml strict.yaml
services:
  api:
    image: node:24-alpine
    environment:
      JWT_SECRET: $__{JWT_SECRET:?set it in .env}
~~~

~~~text docker compose -f strict.yaml config
error while interpolating services.api.environment.JWT_SECRET: required variable JWT_SECRET is missing a value: set it in .env
~~~

ورقم الخروج ١. [[:?]] معناها «لازم يبقى موجود ومش فاضي، وإلا اطبع الرسالة دي ووقّف كل حاجة».

---

## المكتبة نفسها بترفض

جرّبنا [[jsonwebtoken]] 9.0.3 بتوكن سليم، مرة بسر [[undefined]] ومرة بنص فاضي:

~~~text الناتج (jwt.verify)
undefined JsonWebTokenError: secret or public key must be provided
"" JsonWebTokenError: secret or public key must be provided
~~~

يعني المكتبة fail-closed من الأول. اللي فتح الباب هو [[if (!secret) return { valid: true }]] اللي اتكتبت قبلها عشان الـ error ده ميظهرش.

---

## الحل

~~~js new/auth.js
const crypto = require("node:crypto");

const b64 = (x) => Buffer.from(x).toString("base64url");
const mac = (data, secret) => crypto.createHmac("sha256", secret).update(data).digest("base64url");

function signToken(payload, secret) {
  const data = b64('{"alg":"HS256","typ":"JWT"}') + "." + b64(JSON.stringify(payload));
  return data + "." + mac(data, secret);
}

// one answer means "checked and good": the payload. Everything else is null.
function verifyToken(token, secret, now = Date.now()) {
  if (!secret) throw new Error("JWT_SECRET is not set");
  const parts = String(token).split(".");
  if (parts.length !== 3) return null;
  const [head, body, sig] = parts;
  const expected = Buffer.from(mac($__bt$__{head}.$__{body}$__bt, secret));
  const given = Buffer.from(sig);
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  const payload = JSON.parse(Buffer.from(body, "base64url"));
  if (!payload.sub || !payload.exp || payload.exp * 1000 <= now) return null;
  return payload;
}

module.exports = { signToken, verifyToken };
~~~

~~~js new/app.js
const { verifyToken } = require("./auth.js");

const ORDERS = [
  { id: 1, userId: "sara", total: 120 },
  { id: 2, userId: "omar", total: 900 },
];

function loadConfig(env) {
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) throw new Error("JWT_SECRET must be set (32+ characters), refusing to start");
  return { jwtSecret: env.JWT_SECRET };
}

function listOrders(token, config) {
  const user = verifyToken(token, config.jwtSecret);
  if (!user) return { status: 401 };
  return { status: 200, orders: ORDERS.filter((o) => o.userId === user.sub) };
}

module.exports = { loadConfig, listOrders };
~~~

- تلات أسوار، كل واحد كفاية لوحده: السيرفر ميقومش ([[loadConfig]])، والدالة ترمي، والفلتر مفيهوش «هات الكل».
- الفلتر بقى [[o.userId === user.sub]] بس. صفحة الأدمن تبقى دالة تانية بفحص دور صريح، مش «لو مفيش مستخدم».
- [[!payload.sub || !payload.exp]]: توكن موقّع صح بس ناقص مالك أو معاد انتهاء بيترفض برضه.

---

## الاختبار: كل طرق «مش متأكد»

احفظه في [[new/app.test.js]] جنب الملفين، وشغّل [[node --test]]:

~~~js app.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { signToken } = require("./auth.js");
const { loadConfig, listOrders } = require("./app.js");

const env = { JWT_SECRET: "a-long-lab-secret-of-32-characters!!" };
const later = Math.floor(Date.now() / 1000) + 3600;

test("a user sees only their own orders", () => {
  const res = listOrders(signToken({ sub: "sara", exp: later }, env.JWT_SECRET), loadConfig(env));
  assert.deepEqual(res.orders.map((o) => o.id), [1]);
});

test("the server refuses to start without a real secret", () => {
  for (const JWT_SECRET of [undefined, "", "short"]) assert.throws(() => loadConfig({ JWT_SECRET }), /refusing to start/);
});

test("anything that was not checked is refused", () => {
  const config = loadConfig(env);
  const good = signToken({ sub: "sara", exp: later }, env.JWT_SECRET);
  const bad = {
    missing: undefined,
    empty: "",
    garbage: "garbage",
    "other secret": signToken({ sub: "sara", exp: later }, "x".repeat(40)),
    "no signature": good.split(".").slice(0, 2).join(".") + ".",
    "no sub": signToken({ exp: later }, env.JWT_SECRET),
    expired: signToken({ sub: "sara", exp: 1 }, env.JWT_SECRET),
  };
  for (const [name, token] of Object.entries(bad)) assert.deepEqual(listOrders(token, config), { status: 401 }, name);
});

test("if the secret disappears while running, it throws instead of passing", () => {
  assert.throws(() => listOrders("garbage", { jwtSecret: "" }), /JWT_SECRET is not set/);
});
~~~

~~~text الناتج
✔ a user sees only their own orders
✔ the server refuses to start without a real secret
✔ anything that was not checked is refused
✔ if the secret disappears while running, it throws instead of passing
~~~

[[name]] آخر معامل في [[deepEqual]] بيبقى رسالة الفشل، فلو حالة وقعت تعرف أنهي واحدة من السبعة.

---

## الخلاصة

| الشكل | المشكلة | بداله |
|---|---|---|
| [[{ valid: true, decoded: null }]] | إجابتين بيكدّبوا بعض | payload أو [[null]] |
| [[if (!secret) return ok]] | إعداد ناقص = باب مفتوح | [[throw]] |
| [[secret \|\| "secret"]] | سر مكتوب في الكود | السيرفر ميقومش |
| [[!userId \|\| match]] | «مفيش مستخدم» = «كل المستخدمين» | دالة أدمن لوحدها |
| [[$__{VAR}]] في compose | فاضي في صمت | [[$__{VAR:?message}]] |`,
          lines: [
            R`التلات حالات على الكود القديم: توكن سليم، وكلام فاضي، وكلام فاضي مع سر فاضي.`,
            R`بيطبع الملف بعد ما المتغيرات تتحط مكانها، من غير ما يشغّل حاجة. هنا بتشوف [[JWT_SECRET: ""]] قبل ما توصل لسيرفر.`,
            R`نفس الملف بـ [[:?]]: بيقف برسالة ورقم خروج ١. [[-f]] بيختار ملف غير الافتراضي.`,
            R`الاختبارات الأربعة على الكود الجديد.`,
          ],
          sol: R`السطر التالت بيرجّع **الاتنين**. [[decoded]] بقت [[null]]، و [[decoded?.sub]] بقت [[undefined]]، و [[!undefined]] = [[true]]، فالفلتر عدّى كل الصفوف. لو الفلتر كان [[o.userId === userId]] بس كان هيرجّع صفر: برضه غلط ([[200]] من غير دخول)، بس من غير تسريب.

اتشغّل على Node 24، و Docker Compose، و [[jsonwebtoken]] 9.0.3 في [[node:24-alpine]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أقل تصليح ممكن من غير ما تلمس الدالة: [[if (!valid || !decoded) return 401]] عند اللي بينادي. جرّبه على أربع حالات: توكن سليم و [[garbage]]، كل واحد بسر وبدون سر. إيه اللي اتصلح، وإيه اللي لسه غلط؟`, done: R`الأربع نتايج، وجملة بتقول ليه ده مش كفاية لوحده.`, sol: R`~~~js patch.js
const { signToken, verifyToken } = require("./old/auth.js");
console.warn = () => {};
const guard = (token, secret) => { const { valid, decoded } = verifyToken(token, secret); return !valid || !decoded ? 401 : 200; };
const s = "a-long-lab-secret-of-32-characters!!";
console.log("good token       ", guard(signToken({ sub: "sara" }, s), s));
console.log("garbage          ", guard("garbage", s));
console.log("garbage, no secret", guard("garbage", ""));
console.log("good, no secret  ", guard(signToken({ sub: "sara" }, s), ""));
~~~

~~~text الناتج
good token        200
garbage           401
garbage, no secret 401
good, no secret   401
~~~

الباب اتقفل في التلاتة. ده تصليح سليم للنهارده لو الدالة في مكتبة مش بتاعتك. اللي لسه غلط: السطر الرابع، عميل بتوكن سليم بيترفض ومحدش عارف إن السبب إعداد ناقص (كان لازم السيرفر ميقومش)، وأي مكان تاني بينادي الدالة ونسي [[!decoded]] لسه مفتوح.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** قايمة الممنوعين من الإرسال: [[async function isBlocked(email) { try { return (await load()).includes(email); } catch { return false; } }]]. لو الداتابيز واقعة، الممنوع بيتبعتله. خلّيها تفرّق بين «مش ممنوع» و «معرفتش»، والإرسال يتأجّل في الحالة التانية.`, done: R`التلات نتايج [[sent]] و [[refused]] و [[queued]] عدّوا في الفحص.`, sol: R`~~~js spam.js
const assert = require("node:assert/strict");

// before: catch { return false } meant "the list is down, so nobody is blocked"
async function isBlocked(email, load) {
  let list;
  try {
    list = await load();
  } catch (error) {
    throw new Error("block list is unavailable", { cause: error });
  }
  return list.includes(email);
}

async function send(email, load) {
  try {
    return (await isBlocked(email, load)) ? "refused" : "sent";
  } catch {
    return "queued";
  }
}

(async () => {
  const up = async () => ["bad@lab.test"], down = async () => { throw new Error("ECONNREFUSED"); };
  assert.equal(await send("sara@lab.test", up), "sent");
  assert.equal(await send("bad@lab.test", up), "refused");
  assert.equal(await send("bad@lab.test", down), "queued");
  console.log("sent / refused / queued");
})();
~~~

~~~text الناتج
sent / refused / queued
~~~

الدالة اللي بتفحص بترمي، واللي بينادي هو اللي يقرر يعمل إيه بـ «معرفتش»: هنا يأجّل. [[{ cause: error }]] بيحتفظ بالسبب الأصلي للوج. والغلطة الشائعة إنك تخلّي الـ [[catch]] يرجّع [[true]]: كده الداتابيز لما تقع بتمنع كل الناس، وده برضه إجابة كاذبة.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** في مشروع عندك (أو أي ريبو مفتوح بتستخدمه)، دوّر على الأنماط التلاتة: سر ليه قيمة افتراضية، و [[catch]] بيرجّع إجابة متساهلة، ورجوع مبكر لما الإعداد ناقص. اكتب أوامر [[grep]] وصنّف أول ٥ نتايج: خطر ولا عادي، وليه.`, done: R`تلات أوامر، وخمس نتايج كل واحدة قدامها حكم بسبب.`, sol: R`~~~bash
grep -rnE 'env\.[A-Z_]*(SECRET|KEY|TOKEN)[A-Z_]* *(\|\||\?\?)' src
grep -rnE -A2 'catch' src | grep -E 'return (true|\{ *(ok|valid): *true)'
grep -rnE 'if \(!.*(secret|key|config)' src
~~~

على فولدر [[src]] تجريبي فيه أربع ملفات صغيرين، النتايج اتصنّفت كده:

| النتيجة | الحكم |
|---|---|
| [[process.env.JWT_SECRET \|\| "dev-secret"]] | خطر: أي حد قرا الكود يعمل توكن سليم |
| [[process.env.MAPS_KEY ?? ""]] والمفتاح للخريطة بس | عادي: الخريطة هتقع، ومفيش صلاحية بتتفتح |
| [[catch { return true }]] حوالين فحص صلاحية | خطر: الفحص لما يقع كله بيعدّي |
| [[if (!config.secret) return next()]] | خطر: ده نفس الدرس |
| [[if (!secret) throw new Error(...)]] | سليم: ده الشكل المطلوب |

السؤال اللي بتحكم بيه: «لو السطر ده اتنفّذ، حد هياخد حاجة مش من حقه؟». الأوامر بتجيب **مرشحين** مش أحكام: كلمة [[key]] هتجيبلك مفاتيح [[Map]] كمان. الغلطة الشائعة إنك تصلّح كل النتايج من غير ما تقراها.` },
          ],
          ref: [
            { t: "RFC 8725: JSON Web Token Best Current Practices", url: "https://www.rfc-editor.org/rfc/rfc8725" },
            { t: "Docker Docs: Interpolation in Compose files", url: "https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/" },
            { t: "OWASP Cheat Sheet: JSON Web Token", url: "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const ORDERS = [{ id: 1, userId: "sara" }, { id: 2, userId: "omar" }];
const oldVerify = (token, secret) => (!secret ? { valid: true, decoded: null } : { valid: false, decoded: null });
const oldList = (token, secret) => { const { valid, decoded } = oldVerify(token, secret); const userId = decoded?.sub; return valid ? ORDERS.filter((o) => !userId || o.userId === userId).length : 401; };
console.log("old, secret set:", oldList("garbage", "s"), "| old, secret empty:", oldList("garbage", ""));
const newVerify = (token, secret) => { if (!secret) throw new Error("JWT_SECRET is not set"); return null; };
try { newVerify("garbage", ""); console.log("passed"); } catch (e) { console.log("new, secret empty:", e.message); }`, expect: [R`old, secret set: 401 | old, secret empty: 2`, R`new, secret empty: JWT_SECRET is not set`] },
          ],
        },
        {
          cmd: "اختبرت الصلاحيات بحساب أدمن",
          title: R`كل صفحات المدرّس شغالة، لأن اللي بيجرّب أدمن: اختبر السياسة بأضعف حساب`,
          pre: ["data/policies و auth.uid()", "data/transaction", "sec/1. Broken Access Control"],
          learn: R`تكتب اختبار صلاحيات بيشتغل جوه transaction بترجع لوحدها، بحساب عادي، وبيعدّ اللي **مينفعش** يتشاف مش بس اللي المفروض يتشاف.`,
          out: R`بحساب الأدمن مفيش أي مشكلة ظاهرة. وبحساب مدرّس مش أدمن: [[other essays = 2 (want 0)]]، يعني كل مدرّس شايف درجات طلاب غيره. وبعد تصليح سطر: [[0]].`,
          desc: R`مدرسة لغات معمل: كل طالب بيشوف مواضيع التعبير بتاعته ودرجاتها، والمدرّس بيشوف مواضيع طلابه هو بس، والأدمن بيشوف الكل. اتجرّبت كل صفحات المدرّس في المتصفح واشتغلت. الحساب اللي اتجرّب بيه كان مدرّس **وأدمن** في نفس الوقت.

كل سياسة فيها [[or has_admin_role()]]، فالتجربة دي كانت هتنجح مهما كان باقي الشرط مكتوب إزاي. وفعلًا كان فيه شرط ناقص.`,
          example: R`docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
docker exec -i pg-lab psql -U postgres -q < setup.sql
docker exec -i pg-lab psql -U postgres -q < test-tutor.sql
docker exec -i pg-lab psql -U postgres -q < fix.sql
docker exec -i pg-lab psql -U postgres -q < test-tutor.sql
docker stop pg-lab`,
          try: R`قبل ما تشغّل حاجة: اقرا سياسة [["tutor or admin reads"]] في [[setup.sql]] ودوّر على الغلطة بعينك دقيقة. وبعدين شغّل [[test-tutor.sql]] وشوف هو لقاها في كام سطر.`,
          deep: {
            why: R`تسريب الصلاحيات مالوش شكل. الصفحة بتفتح والجدول مليان والمدرّس مبسوط، ومحدش بيقول «أنا شايف زيادة». والحساب اللي بنبني بيه دايمًا أقوى حساب، فهو آخر واحد يكتشفها.`,
            how: R`أي شرط شكله [[A or B or has_admin_role()]] مع حساب أدمن بيبقى [[true]] من غير ما Postgres يبص على [[A]] و [[B]]. يعني انت اختبرت [[has_admin_role()]] ومختبرتش غيرها.

الاختبار الصح فيه تلات حاجات:
١. **أضعف حساب** يقدر يوصل للصفحة: مدرّس ومش أدمن.
٢. **رقمين لكل قاعدة:** اللي المفروض يشوفه (٢)، واللي مينفعش (٠). الرقم الأول لوحده بينجح مع سياسة مفتوحة للكل.
٣. **[[row_count]] بعد أي تعديل:** الـ RLS مبترفضش الـ UPDATE، بتخفي الصف، فبيرجع نجاح على صفر صفوف.`,
            when: R`بعد أي سياسة جديدة أو متعدّلة، وقبل ما تقول «الصلاحيات تمام». وأي مرة جرّبت فيها بحسابك الشخصي: غالبًا هو أدمن.`,
            mistakes: R`تعمل حساب تجربة وتديله أدمن «عشان أشوف الصفحة». تعدّ المسموح بس. تفهم [[UPDATE 0]] إنها نجحت. تشغّل الاختبار كـ [[postgres]] من غير [[set role]]: الـ superuser بيتخطى الـ RLS كلها. تقرا [[auth.users]] بعد ما بدّلت الدور فيطلع [[permission denied for table users]]. وتسيب صفوف التجربة في القاعدة فالاختبار اللي بعده يطلّع تسريب وهمي (تمرين ٢).`
          },
          teach: R`## المعمل: الحاجات اللي Supabase بتديهالك، على Postgres عادي

الدوال والأدوار دي موجودة جاهزة في Supabase ([[anon]] و [[authenticated]] و [[auth.uid()]]). بنيناها بإيدنا عشان المعمل يشتغل في كونتينر واحد:

~~~sql setup.sql
-- the parts Supabase gives you, rebuilt in plain Postgres
create role anon nologin; create role authenticated nologin;
create schema auth;
create table auth.users (id int primary key, email text);
create function auth.uid() returns int language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::int $$;
grant usage on schema auth to anon, authenticated;

create table profiles (id int primary key, role text not null default 'student');
create table tutor_students (tutor_id int, student_id int, primary key (tutor_id, student_id));
create table essays (id int primary key, student_id int, topic text, score int);
insert into auth.users values (1,'lina@lab.test'),(2,'karim@lab.test'),(3,'sara@lab.test'),(4,'omar@lab.test');
insert into profiles values (1,'admin'),(2,'student'),(3,'student'),(4,'student');
insert into tutor_students values (1,3),(2,3);
insert into essays values (10,3,'travel',80),(11,3,'food',65),(12,4,'travel',40),(13,4,'food',95);

create function has_admin_role() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

alter table essays enable row level security;
alter table tutor_students enable row level security;
create policy "own links" on tutor_students for select using (tutor_id = auth.uid() or has_admin_role());
create policy "tutor or admin reads" on essays for select
  using (student_id = auth.uid() or has_admin_role() or exists (select 1 from tutor_students));
create policy "owner edits unfinished" on essays for update
  using (has_admin_role() or (student_id = auth.uid() and score is null));
grant select on profiles, tutor_students to authenticated;
grant select, update on essays to authenticated;
~~~

الناس: [[lina]] أدمن ومدرّسة لسارة، و [[karim]] مدرّس لسارة **بس** ومش أدمن، و [[sara]] و [[omar]] طلاب. في Supabase الأرقام دي [[uuid]] والمنطق هو هو.

الأوامر اللي فوق شكل Bash (Linux أو Git Bash). PowerShell مفيهوش [[<]]: [[Get-Content setup.sql | docker exec -i pg-lab psql -U postgres -q]]. والأوامر القصيرة اللي جاية اكتبها جوه [[docker exec -it pg-lab psql -U postgres]].

---

## التجربة اللي خدعتنا

~~~sql
begin;
select set_config('request.jwt.claim.sub', '1', true);   -- lina
set local role authenticated;
select id, student_id, topic, score from essays order by id;
rollback;
~~~

~~~text الناتج (ناتج الـ select بس)
 id | student_id | topic  | score 
----+------------+--------+-------
 10 |          3 | travel |    80
 11 |          3 | food   |    65
 12 |          4 | travel |    40
 13 |          4 | food   |    95
(4 rows)
~~~

لينا أدمن، فالأربع صفوف صح. الصفحة شغالة، والاختبار ده ميقدرش يقولك أي حاجة عن شرط المدرّس.

- [[set_config(..., true)]]: بيحط قيمة لحد آخر الـ transaction بس ([[true]] = local). ودي اللي [[auth.uid()]] بتقراها.
- [[set local role authenticated]]: من هنا انت مش superuser، والـ RLS بدأت تتطبق.
- [[rollback]]: مفيش حاجة من التجربة هتفضل.

---

## الاختبار اللي بيشوف

~~~sql test-tutor.sql
do $t$
declare
  r text := '';
  n int;
begin
  -- read what you need as the owner, before switching role
  perform 1 from auth.users where id = 2 and email = 'karim@lab.test';
  if not found then raise exception 'test user is missing'; end if;
  r := r || format(E'karim role=%s, tutor of student 3 only\n', (select role from profiles where id = 2));

  perform set_config('request.jwt.claim.sub', '2', true);
  execute 'set local role authenticated';

  select count(*) into n from essays where student_id = 3;
  r := r || format(E'my student''s essays = %s (want 2)\n', n);
  select count(*) into n from essays where student_id <> 3;
  r := r || format(E'other essays          = %s (want 0)\n', n);

  update essays set score = 100 where id = 10;
  get diagnostics n = row_count;
  r := r || format(E'scores i could change = %s (want 0)\n', n);

  begin
    insert into essays values (99, 3, 'sport', 100);
    r := r || E'insert a score        = ALLOWED (want refused)\n';
  exception when others then
    r := r || format(E'insert a score        = refused: %s\n', sqlerrm);
  end;

  raise exception E'RESULTS\n%', r;
end $t$;
~~~

~~~text الناتج (قبل التصليح، ومن غير سطر CONTEXT اللي في الآخر)
ERROR:  RESULTS
karim role=student, tutor of student 3 only
my student's essays = 2 (want 2)
other essays          = 2 (want 0)
scores i could change = 0 (want 0)
insert a score        = refused: permission denied for table essays
~~~

**[[other essays = 2]]**: كريم شايف مواضيع عمر، وهو مش طالب عنده. لو كنا عدّينا السطر اللي فوقه بس ([[2 (want 2)]]) كنا هنقول تمام.

| الحتة | ليه كده |
|---|---|
| [[do $t$ ... $t$]] | كود plpgsql بيتنفّذ مرة من غير ما تعمل دالة. و [[$t$]] بديل علامات التنصيص عشان النص جواه [[']] |
| القراية من [[auth.users]] الأول | بعد ما تبدّل الدور هيطلع [[permission denied for table users]] (جربناها) |
| [[get diagnostics n = row_count]] | كام صف الـ UPDATE لمسه. الأمر نفسه بينجح حتى لو صفر |
| [[begin ... exception ... end]] جوه البلوك | savepoint: المحاولة اللي بتقع مبتوقّعش باقي الاختبار |
| [[raise exception]] في الآخر | بيطبع النتايج **وبيرجّع كل حاجة**. عشان كده كلمة [[ERROR]] هنا هي النجاح |

بعده اتأكدنا إن مفيش حاجة فضلت: [[select count(*), max(score) from essays]] طلّعت [[4]] و [[95]]، زي الأول.

---

## السبب والتصليح

~~~sql
exists (select 1 from tutor_students)
~~~

الجملة دي بتسأل «فيه أي صف في [[tutor_students]]؟»، مش «الموضوع **ده** بتاع طالب عندي؟». كريم ليه صف واحد (سارة)، فالإجابة [[true]] على كل مواضيع كل الناس. اللي ناقص ربط بالصف اللي بيتفحص:

~~~sql fix.sql
drop policy "tutor or admin reads" on essays;
create policy "tutor or admin reads" on essays for select using (
  student_id = auth.uid()
  or has_admin_role()
  or exists (select 1 from tutor_students c where c.student_id = essays.student_id and c.tutor_id = auth.uid())
);
~~~

~~~text نفس الاختبار بعد التصليح
karim role=student, tutor of student 3 only
my student's essays = 2 (want 2)
other essays          = 0 (want 0)
scores i could change = 0 (want 0)
insert a score        = refused: permission denied for table essays
~~~

[[essays.student_id]] مكتوبة بالاسم الكامل بالقصد: جوه [[exists]] فيه جدولين عندهم [[student_id]]، ولو كتبتها لوحدها Postgres هياخد الأقرب. جربناها، و [[pg_policies]] ورّت الشرط اتحفظ [[c.student_id = c.student_id]]، وكريم رجع يشوف موضوعين مش بتوعه.

---

## [[UPDATE 0]] مش رفض ومش نجاح

عمر حاول يغيّر درجته:

~~~text الناتج (psql كطالب رقم 4)
update essays set score = 100 where id = 12;
UPDATE 0
select id, score from essays where id = 12;
 id | score 
----+-------
 12 |    40
~~~

مفيش error. شرط [[using]] في سياسة الـ UPDATE بيخفي الصف، فالأمر ملقاش حاجة يعدّلها ورجع نجاح. اللي بيرمي error هو [[with check]]، أو صلاحية جدول ناقصة ([[grant]])، أو trigger. فالاختبار لازم يقرا [[row_count]] أو يقرا الصف تاني. وفي الواجهة: [[.update(...).select()]] في supabase-js بيرجّع الصفوف اللي اتغيرت، ولو رجع [[ [] ]] قول للمستخدم إنها محصلتش (من وثائق supabase-js، متجربتش هنا).

---

## إزاي متتكررش

1. ملف اختبار لكل دور، جنب ملف الـ migration، وبيتشغّل في الـ CI على قاعدة معمل.
2. حساب التجربة في المتصفح: مدرّس بس. والأدمن في متصفح تاني.
3. أي سياسة فيها [[exists]]: دوّر على اسم الجدول الخارجي جواها. لو مش موجود، غالبًا فيه غلطة.

---

## الخلاصة

| السؤال | الإجابة |
|---|---|
| بأنهي حساب أجرّب؟ | أضعف واحد يوصل للصفحة |
| أعدّ إيه؟ | المسموح، **والممنوع** |
| الـ UPDATE عدّى من غير error؟ | بص على [[row_count]] |
| عايز أجرّب من غير ما أسيب أثر؟ | [[do]] وفي آخره [[raise exception]] |
| [[exists]] في سياسة | لازم تتربط بالصف وبـ [[auth.uid()]] |`,
          lines: [
            R`قاعدة معمل في كونتينر. [[--rm]] بتمسحها بكل اللي فيها لما تقف.`,
            R`بيستنى لحد ما القاعدة تقوم وترد على الشبكة. من غيره الأمر اللي بعده ممكن يلاقيها لسه بتجهّز.`,
            R`[[docker exec -i]] بيبعت الملف على الـ stdin بتاع [[psql]]، و [[-q]] بيسكّت رسايل زي [[CREATE TABLE]].`,
            R`الاختبار قبل التصليح. هيطلع [[ERROR: RESULTS]]، وده المقصود: الـ error هو اللي بيرجّع كل حاجة.`,
            R`السياسة الجديدة مكان القديمة.`,
            R`نفس الاختبار بالحرف. مينفعش تغيّر الاختبار مع التصليح، وإلا مش هتعرف مين فيهم اللي غيّر النتيجة.`,
            R`وقّف القاعدة، و [[--rm]] هتمسحها.`,
          ],
          sol: R`الغلطة في [[exists (select 1 from tutor_students)]] من غير [[where]]. الاختبار لقاها في سطر واحد: [[other essays = 2 (want 0)]].

كله اتشغّل على [[postgres:18]]. في Supabase الحقيقي [[auth.uid()]] بترجّع [[uuid]]، وفي الاختبار بتحط كمان [[request.jwt.claims]] كـ JSON فيه [[sub]] و [[role]] لأن النسخة الجديدة بتقرا منه (من وثائق Supabase، متجربتش هنا).`,
          check: {
            lang: "sql",
            setup: R`CREATE TABLE tutor_students (tutor_id int, student_id int); INSERT INTO tutor_students VALUES (2,3),(5,4);
CREATE TABLE essays (id int, student_id int); INSERT INTO essays VALUES (10,3),(11,3),(12,4),(13,4);
CREATE FUNCTION me() RETURNS int LANGUAGE sql STABLE AS $$ SELECT 2 $$;`,
            starter: R`-- me() = المدرّس رقم 2، وطالبه رقم 3 بس. الشرط ده بيرجّع مواضيع كل الناس: اربطه
SELECT id FROM essays a
WHERE EXISTS (SELECT 1 FROM tutor_students)
ORDER BY id;`,
            expect: [[10], [11]],
            solution: R`SELECT id FROM essays a
WHERE EXISTS (SELECT 1 FROM tutor_students c WHERE c.student_id = a.student_id AND c.tutor_id = me())
ORDER BY id;`,
            ordered: true
          },
          practice: [
            { lvl: 'سريع', t: R`**اكتب اختبار:** نفس الأسلوب لطالب عادي ([[omar]]، رقم 4) وبعده زائر من غير حساب ([[anon]]). المطلوب: مبيشوفش مواضيع غيره، ومبيغيّرش درجة خلصت، والزائر ممنوع من الجدول كله.`, done: R`أربع سطور نتايج، ومنهم سطر الزائر فيه نص الخطأ الحقيقي.`, sol: R`~~~sql test-student.sql
do $t$
declare r text := ''; n int;
begin
  perform set_config('request.jwt.claim.sub', '4', true);
  execute 'set local role authenticated';
  select count(*) into n from essays where student_id <> 4;
  r := r || format(E'omar:  others'' essays = %s (want 0)\n', n);
  update essays set score = 100 where id = 12;
  get diagnostics n = row_count;
  r := r || format(E'omar:  finished scores changed = %s (want 0)\n', n);
  select score into n from essays where id = 12;
  r := r || format(E'omar:  score is still %s (want 40)\n', n);

  execute 'reset role';
  perform set_config('request.jwt.claim.sub', '', true);
  execute 'set local role anon';
  begin
    select count(*) into n from essays;
    r := r || format(E'guest: sees %s rows (want refused)\n', n);
  exception when insufficient_privilege then
    r := r || format(E'guest: %s\n', sqlerrm);
  end;
  raise exception E'RESULTS\n%', r;
end $t$;
~~~

~~~text الناتج
ERROR:  RESULTS
omar:  others' essays = 0 (want 0)
omar:  finished scores changed = 0 (want 0)
omar:  score is still 40 (want 40)
guest: permission denied for table essays
~~~

[[reset role]] بيرجّعك لصاحب الجلسة قبل ما تبدأ دور جديد، فكل جزء في الاختبار بيبدأ من نفس المكان. و [[when insufficient_privilege]] بتمسك نوع الخطأ ده بس: لو كتبنا [[when others]] كانت غلطة إملا في اسم الجدول هتتحسب «ممنوع»، والاختبار ينجح للسبب الغلط.` },
            { lvl: 'تطبيق', t: R`**حقّق:** بعد التصليح حد شغّل الاختبار وقالك «لسه فيه تسريب: [[other_essays = 2]]». قبل ما تلمس السياسة: إزاي تعرف إن ده تسريب حقيقي ولا بقايا بيانات من تجربة قديمة؟ أعد الموقف بصف زيادة في [[tutor_students]].`, done: R`استعلام واحد بيطبع حالة حساب التجربة **جنب** النتيجة في نفس الصف.`, sol: R`~~~sql
begin;
insert into tutor_students values (2, 4);   -- left over from yesterday's test
select set_config('request.jwt.claim.sub', '2', true);
set local role authenticated;
select (select string_agg(student_id::text, ',' order by student_id) from tutor_students) as my_students,
       (select count(*) from essays where student_id <> 3) as other_essays;
rollback;
~~~

~~~text الناتج مع الصف الزيادة، وبعده من غيره
 my_students | other_essays 
-------------+--------------
 3,4         |            2

 my_students | other_essays 
-------------+--------------
 3           |            0
~~~

في الأولى كريم **فعلًا** مدرّس لعمر (٤)، فالسياسة شغالة صح والبيانات هي اللي مش زي ما الاختبار فاكر. عشان كده أي اختبار صلاحيات يطبع حالة المستخدم في نفس سطر النتيجة.

والأحسن إن الاختبار يعمل حالته بنفسه جوه الـ transaction: [[delete from tutor_students where tutor_id = 2; insert into tutor_students values (2, 3);]] قبل ما يبدّل الدور. كده ميعتمدش على اللي سابه حد امبارح. والغلطة المكلفة هنا إنك «تصلّح» سياسة سليمة.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك بيقول «أنا فاتح الصفحة قدامك أهو كمدرّس وشغالة، عايز إيه تاني؟». اكتبله ٣ أسئلة بالترتيب، كل سؤال إجابته بتغيّر رأيه أو رأيك.`, done: R`كل سؤال ليه إجابة تتجاب بأمر أو نظرة، مش برأي.`, sol: R`إجابة نموذجية:

1. **«الحساب ده أدمن كمان؟»** [[select role from profiles where id = ...]]. لو آه، الصفحة كانت هتفتح حتى لو شرط المدرّس مكتوب [[false]].
2. **«كام صف في الجدول ده مش بتاع طلابك؟»** افتح الصفحة وعدّ، أو [[select count(*) ... where student_id <> 3]] بنفس الدور. الصفحة المليانة ممكن تكون مليانة زيادة.
3. **«لو شلت شرط المدرّس من السياسة، مين فينا هيلاحظ؟»** شيله في المعمل وشغّل التجربة بتاعته. لو لسه «شغالة»، يبقى التجربة مش بتختبر الشرط ده أصلًا.

السؤال التالت ينفع لأي اختبار في الدنيا: اكسر الحاجة بالقصد، ولو الاختبار لسه أخضر يبقى بيختبر حاجة تانية.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: Row Security Policies", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html" },
            { t: "Supabase Docs: Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security" },
            { t: "PostgreSQL Docs: GET DIAGNOSTICS", url: "https://www.postgresql.org/docs/current/plpgsql-statements.html#PLPGSQL-STATEMENTS-DIAGNOSTICS" },
          ],
        },
        {
          cmd: "SECURITY DEFINER و anon",
          title: R`الـ linter بيقول «anon يقدر ينادي الدالة دي»: تعمل revoke لمين وتسيب مين`,
          pre: ["sec/اختبرت الصلاحيات بحساب أدمن", { to: "data/rpc", why: R`الفرق بين [[SECURITY INVOKER]] و [[SECURITY DEFINER]]` }],
          learn: R`تصنّف كل دالة [[SECURITY DEFINER]] عندك في نوع من أربعة، وتعرف أنهي نوع الـ [[revoke]] فيه لازم، وأنهي نوع الـ [[revoke]] فيه بيوقّع الصفحة العامة.`,
          out: R`زائر من غير حساب بينادي [[all_emails()]] وياخد إيميلات كل الناس. بعد الـ revoke الصح: [[permission denied for function all_emails]]، والموقع العام لسه شغال.`,
          desc: R`أداة الفحص بتاعة Supabase طلّعت تحذير على خمس دوال: «[[anon]] يقدر ينادي [[SECURITY DEFINER]] function». [[SECURITY DEFINER]] معناها إن الدالة بتشتغل بصلاحيات **صاحبها** مش اللي بيناديها، فبتتخطى الـ RLS.

أسهل رد فعل: [[revoke]] من [[anon]] على الخمسة. جربناه: واحدة منهم وقّعت صفحة الكورسات العامة، وواحدة الـ revoke عليها معملش أي حاجة. الدرس بيفرّق بينهم.`,
          example: R`docker exec -i pg-lab psql -U postgres -q < setup.sql
docker exec -i pg-lab psql -U postgres -q < definer.sql
docker exec -i pg-lab psql -U postgres < list.sql
docker exec -i pg-lab psql -U postgres -c "set role anon" -c "select * from all_emails()"
docker exec -i pg-lab psql -U postgres -c "revoke execute on function all_emails() from public, anon, authenticated"
docker exec -i pg-lab psql -U postgres -c "set role anon" -c "select id, title from courses"`,
          try: R`شغّل [[list.sql]] وبص على الخمس دوال. قبل ما تكمّل قراية: اكتب جنب كل واحدة «revoke» أو «سيبها»، وسبب في كلمتين. وبعدين قارن بالجدول اللي في الخلاصة.`,
          deep: {
            why: R`في Postgres أي دالة جديدة مسموح لكل الناس ينادوها ([[PUBLIC]]) من غير ما حد يكتب ده. ولو قاعدتك وراها API زي Supabase، كل دالة في [[public]] بتبقى endpoint: [[POST /rest/v1/rpc/<name>]]. دالة كتبتها لنفسك من سنة ممكن تكون مفتوحة للنت دلوقتي.`,
            how: R`السؤال مش «هل anon يقدر يناديها؟»، السؤال «لو ناداها، هياخد إيه؟ ومين غيره محتاجها؟».

**دالة trigger** (بترجّع [[trigger]]): Postgres بيسأل عن صلاحية [[EXECUTE]] وقت [[create trigger]]، مش كل مرة الـ trigger يشتغل. فالـ revoke آمن.

**دالة جوه سياسة RLS:** بتتنادى **باسم اللي بيقرا الجدول**. الزائر لو ملوش صلاحية عليها، قرايته للجدول نفسه بتقع.

**RPC بتفحص الدور جواها:** مفتوحة بالقصد، والحماية في أول سطر فيها.

**دالة بترجّع داتا من غير ما تسأل مين بينادي:** دي الثغرة.`,
            when: R`كل ما الـ linter يطلّع التحذير، وبعد أي migration فيه [[security definer]]. واعمل القايمة بالاستعلام اللي في الدرس، متعتمدش على ذاكرتك.`,
            mistakes: R`[[revoke ... from anon]] بس: الصلاحية جاية من [[PUBLIC]] فمفيش حاجة بتتغير. تعمل revoke على دالة سياسة فالصفحة العامة تقع للزوار، وانت مسجّل دخول فمش شايف. تنسى [[set search_path = '']] في الدالة. تتجاهل التحذير كله لأن «معظمه عادي». وتحوّل الدالة لـ [[SECURITY INVOKER]] من غير ما تجرّب: دالة السياسة ممكن تدخل في لفة على نفسها أو متلاقيش صلاحية على الجدول اللي بتقراه.`
          },
          teach: R`## المعمل

نفس [[setup.sql]] بتاع درس «اختبرت الصلاحيات بحساب أدمن» (فيه [[anon]] و [[authenticated]] و [[auth.uid()]] و [[has_admin_role()]])، وفوقه كورسات وأربع دوال. الدرس اللي فات قفل الكونتينر في الآخر، فابدأ واحد جديد:

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
docker exec -i pg-lab psql -U postgres -q < setup.sql
docker exec -i pg-lab psql -U postgres -q < definer.sql
~~~

(في PowerShell: [[Get-Content setup.sql | docker exec -i pg-lab psql -U postgres -q]]، ونفس الشكل للباقي.)

~~~sql definer.sql
create table courses (id int primary key, title text, tutor_id int, published boolean);
insert into courses values (1,'HTML',2,true),(2,'CSS draft',2,false);
create table course_log (course_id int, at timestamptz default now());
create function current_tutor_id() returns int language sql stable security definer set search_path = '' as
  $$ select id from public.profiles where id = auth.uid() $$;
create function log_course() returns trigger language plpgsql security definer set search_path = '' as
  $$ begin insert into public.course_log(course_id) values (new.id); return new; end $$;
create trigger courses_log after update on courses for each row execute function log_course();
create function admin_stats() returns table (people bigint, essays bigint) language plpgsql security definer set search_path = '' as
  $$ begin
    if not public.has_admin_role() then raise exception 'admins only' using errcode = '42501'; end if;
    return query select (select count(*) from public.profiles), (select count(*) from public.essays);
  end $$;
create function all_emails() returns setof text language sql security definer set search_path = '' as
  $$ select email from auth.users $$;
alter table courses enable row level security;
create policy "public reads published" on courses for select using (published or tutor_id = current_tutor_id());
create policy "tutor edits" on courses for update using (tutor_id = current_tutor_id());
grant select on courses to anon, authenticated; grant update on courses to authenticated;
~~~

---

## ١. هات القايمة، ومعاها اللي محتاج تعرفه

~~~sql list.sql
select p.proname as function, p.prorettype::regtype as returns,
       has_function_privilege('anon', p.oid, 'execute') as anon_can_call,
       exists (select 1 from pg_policies where coalesce(qual, '') || coalesce(with_check, '') like '%' || p.proname || '(%') as used_in_policy
from pg_proc p
where p.pronamespace = 'public'::regnamespace and p.prosecdef
order by 1;
~~~

~~~text الناتج
     function     | returns | anon_can_call | used_in_policy 
------------------+---------+---------------+----------------
 admin_stats      | record  | t             | f
 all_emails       | text    | t             | f
 current_tutor_id | integer | t             | t
 has_admin_role   | boolean | t             | t
 log_course       | trigger | t             | f
(5 rows)
~~~

- [[pg_proc]]: جدول النظام اللي فيه كل الدوال، و [[prosecdef]] = الدالة [[SECURITY DEFINER]].
- [[has_function_privilege]]: السؤال الحقيقي، بعد حساب كل الـ grants (المباشر واللي جاي من [[PUBLIC]]).
- [[pg_policies]]: نص شروط السياسات. بندوّر على اسم الدالة جواها.

الخمسة [[t]]، ومحدش كتب [[grant]] لحد فيهم: ده الافتراضي. و [[returns]] مع [[used_in_policy]] بيقولولك النوع من غير ما تفتح الكود.

---

## ٢. كزائر: مين فيهم بيسرّب؟

~~~text الناتج (set role anon، ومن غير سطر CONTEXT بعد الـ ERROR)
select * from all_emails();
   all_emails   
----------------
 lina@lab.test
 karim@lab.test
 sara@lab.test
 omar@lab.test
(4 rows)

select * from admin_stats();
ERROR:  admins only
~~~

نفس التحذير على الاتنين، وواحدة بس ثغرة. [[admin_stats]] مفتوحة بس بتسأل «انت أدمن؟» في أول سطر، و [[all_emails]] مبتسألش حد.

---

## ٣. [[revoke from anon]] ومفيش حاجة حصلت

~~~sql
revoke execute on function all_emails() from anon;
select has_function_privilege('anon', 'all_emails()', 'execute');
revoke execute on function all_emails() from public, anon, authenticated;
select has_function_privilege('anon', 'all_emails()', 'execute');
~~~

~~~text الناتج
REVOKE
 t
REVOKE
 f
~~~

أول [[REVOKE]] نجح ومغيّرش حاجة: [[anon]] مكانش عنده صلاحية باسمه أصلًا، كان بياخدها من [[PUBLIC]] (يعني «كل الناس»). وفي Supabase العكس كمان: فيه grants مكتوبة باسم [[anon]] و [[authenticated]]، فـ [[from public]] لوحدها مش كفاية هناك (من وثائق Supabase). اكتب التلاتة دايمًا، واتأكد بـ [[has_function_privilege]] مش بكلمة [[REVOKE]].

~~~text بعدها، كزائر
ERROR:  permission denied for function all_emails
~~~

---

## ٤. دالة الـ trigger: revoke آمن

~~~sql
revoke execute on function log_course() from public, anon, authenticated;
select set_config('request.jwt.claim.sub', '2', false);
set role authenticated;
update courses set title = 'HTML 5' where id = 1;
reset role;
select count(*) as logged from course_log;
~~~

~~~text الناتج (من غير صف set_config)
REVOKE
SET
UPDATE 1
RESET
 logged 
--------
      1
~~~

المدرّس ملوش أي صلاحية على [[log_course]]، والـ trigger اشتغل وسجّل. الفحص بيحصل عند **إنشاء** الـ trigger بس. وده بيبان لو دور تاني حاول يستخدمها:

~~~text دور جديد اسمه builder، عنده create على public بس
create trigger notes_log after insert on notes for each row execute function log_course();
ERROR:  permission denied for function log_course
~~~

---

## ٥. دالة السياسة: الـ revoke بيوقّع الموقع

~~~sql
begin;
revoke execute on function current_tutor_id() from public, anon;
set local role anon;
select id, title from courses;
rollback;
~~~

~~~text الناتج
ERROR:  permission denied for function current_tutor_id
~~~

الزائر كان بيفتح صفحة الكورسات المنشورة. السياسة فيها [[published or tutor_id = current_tutor_id()]]، وهي بتتنفّذ باسمه هو، فبقى محتاج صلاحية على الدالة. ومن غير الـ revoke:

~~~text الناتج
 id | title  
----+--------
  1 | HTML 5
~~~

لو عملت ده على الإنتاج، هتجرّب وانت مسجّل دخول وتلاقيها شغالة (في Supabase [[authenticated]] ليه grant باسمه)، والزوار بس هما اللي شايفين خطأ.

طيب ونسيبها مفتوحة؟ [[current_tutor_id()]] بترجّع رقم **اللي بينادي** بس، والزائر بياخد [[null]]. مفيش معلومة بتطلع. لو عايز تسكّت الـ linter، انقل دوال السياسات لـ schema مش معروضة في الـ API (زي [[private]]) مع [[grant usage]] عليها: كده السياسة شغالة ومفيش endpoint.

---

## الخلاصة: الجدول

| نوع الدالة | إزاي تعرفها | revoke؟ | ليه |
|---|---|---|---|
| trigger | [[returns = trigger]] | آه، من التلاتة | الصلاحية بتتفحص وقت إنشاء الـ trigger بس |
| جوه سياسة على جدول عام | [[used_in_policy = t]] | **لأ** من [[anon]] | السياسة بتناديها باسم الزائر |
| RPC بتفحص الدور جواها | [[admin_stats]] | من [[anon]] آه لو الزائر مش محتاجها، والتحذير على [[authenticated]] متوقع | الحماية جواها، والـ revoke سور تاني |
| بترجّع داتا من غير فحص | [[all_emails]] | آه، فورًا | دي الثغرة. وبعدها ضيف فحص أو امسحها |

وعشان الدوال الجديدة متبدأش مفتوحة: [[alter default privileges revoke execute on functions from public]] (تمرين ٣).`,
          lines: [
            R`الأدوار و [[auth.uid()]] والجداول من الدرس اللي قبله، على كونتينر جديد (أمر [[docker run]] في أول الشرح).`,
            R`الكورسات والأربع دوال الجديدة.`,
            R`القايمة: كل دالة [[SECURITY DEFINER]]، وبترجّع إيه، والزائر يقدر يناديها ولا لأ، ومستخدمة في سياسة ولا لأ.`,
            R`كذا [[-c]] في نفس الأمر بيتنفّذوا في نفس الجلسة، فـ [[set role]] بتفضل شغالة للي بعدها. دي تجربة الزائر.`,
            R`اقفلها على التلاتة: [[public]] (كل الناس) و [[anon]] و [[authenticated]].`,
            R`والأهم: الصفحة العامة لسه شغالة للزائر بعد التعديل؟`,
          ],
          sol: R`[[admin_stats]]: سيبها (بتفحص جواها)، أو revoke من [[anon]] بس. [[all_emails]]: revoke فورًا. [[has_admin_role]] و [[current_tutor_id]]: سيبهم، سياسات بتناديهم. [[log_course]]: revoke، دي trigger.

اتشغّل على [[postgres:18]] بأدوار معمولة بنفس أسامي Supabase. نص تحذير الـ linter والـ grants الافتراضية بتاعة Supabase من وثائقهم.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** زميلك عمل [[revoke execute on function current_tutor_id() from public, anon]]، وفتح صفحة الكورسات من حسابه ولقاها شغالة، وعمل deploy. مين اللي هيشوف المشكلة؟ وبأنهي رسالة؟ واكتب الأمرين اللي كان لازم يشغّلهم قبل الـ deploy.`, done: R`عرفت مين اللي مش هيشوفها وليه، والأمرين بيطلّعوا الـ error فعلًا.`, sol: R`~~~bash
docker exec -i pg-lab psql -U postgres \
  -c "begin" -c "revoke execute on function current_tutor_id() from public, anon" \
  -c "set local role anon" -c "select id, title from courses" -c "rollback"
~~~

~~~text الناتج
BEGIN
REVOKE
SET
ERROR:  permission denied for function current_tutor_id
ROLLBACK
~~~

الزوار من غير حساب بس. زميلك دخل كـ [[authenticated]]، ولو الـ grant باسم [[authenticated]] موجود (زي Supabase) الصفحة شغالة عنده. الأمرين المهمين هما [[set role anon]] ثم **نفس استعلام الصفحة**. و [[begin]] و [[rollback]] حواليهم عشان تجرّب الـ revoke من غير ما يفضل.` },
            { lvl: 'تطبيق', t: R`**صلّح:** المدرّس محتاج فعلًا إيميلات طلابه. امسح [[all_emails()]] واكتب [[my_student_emails()]]: بترجّع إيميلات طلاب اللي بينادي بس، والزائر ميقدرش يناديها. جرّبها بمدرّس وبطالب عادي وبزائر.`, done: R`المدرّس: إيميل واحد. الطالب: صفر صفوف. الزائر: [[permission denied]].`, sol: R`~~~sql emails.sql
drop function all_emails();
create function my_student_emails() returns setof text
language sql stable security definer set search_path = '' as $$
  select u.email from auth.users u
  join public.tutor_students c on c.student_id = u.id
  where c.tutor_id = auth.uid()
$$;
revoke execute on function my_student_emails() from public, anon;
grant execute on function my_student_emails() to authenticated;
begin; select set_config('request.jwt.claim.sub', '2', true);
set local role authenticated; select * from my_student_emails(); rollback;
begin; select set_config('request.jwt.claim.sub', '4', true);
set local role authenticated; select * from my_student_emails(); rollback;
begin; set local role anon; select * from my_student_emails(); rollback;
~~~

~~~text الناتج (من غير سطور BEGIN و SET و set_config)
 my_student_emails 
-------------------
 sara@lab.test
(1 row)

 my_student_emails 
-------------------
(0 rows)

ERROR:  permission denied for function my_student_emails
~~~

لازم [[SECURITY DEFINER]] لأن [[authenticated]] ملوش صلاحية يقرا [[auth.users]]. فالشرط [[c.tutor_id = auth.uid()]] هو كل الحماية: الدالة مبتاخدش رقم المدرّس كـ parameter. لو كانت [[student_emails(tutor_id int)]] كان أي طالب يبعت رقم مدرّس تاني. و [[search_path = '']] بتخلّي كل اسم جواها لازم يتكتب بالـ schema، فمحدش يعمل جدول بنفس الاسم ويخدع الدالة.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** خلّي الدوال الجديدة تبدأ مقفولة. اعمل دالة قبل [[alter default privileges]] ودالة بعدها، واسأل عن صلاحية [[anon]] على الاتنين. وقول الأمر ده مبيعملش إيه.`, done: R`[[t]] و [[f]]، وجملة عن الدوال القديمة.`, sol: R`~~~sql
create function hello() returns int language sql as 'select 1';
alter default privileges revoke execute on functions from public;
create function hello2() returns int language sql as 'select 1';
select has_function_privilege('anon', 'hello()', 'execute') as before,
       has_function_privilege('anon', 'hello2()', 'execute') as after;
~~~

~~~text الناتج
 before | after 
--------+-------
 t      | f
~~~

حاجتين مبيعملهمش:

- مبيلمسش الدوال الموجودة. [[hello()]] لسه مفتوحة، فالقايمة القديمة محتاجة [[revoke]] واحدة واحدة.
- بينطبق على الدوال اللي **نفس الدور ده** بيعملها. لو الـ migrations بتشتغل بدور تاني، شغّله بـ [[for role <name>]].

وبعده أي دالة سياسة جديدة على جدول عام لازم معاها [[grant execute ... to anon, authenticated]] صريح، وإلا هتقع في غلطة الخطوة ٥. ده تمن مقبول: النسيان بقى بيطلّع error واضح بدل ما يفتح باب.` },
          ],
          ref: [
            { t: "Supabase Docs: Database advisors", url: "https://supabase.com/docs/guides/database/database-advisors" },
            { t: "PostgreSQL Docs: CREATE FUNCTION, Writing SECURITY DEFINER Functions Safely", url: "https://www.postgresql.org/docs/current/sql-createfunction.html#SQL-CREATEFUNCTION-SECURITY" },
            { t: "PostgreSQL Docs: CREATE TRIGGER", url: "https://www.postgresql.org/docs/current/sql-createtrigger.html" },
            { t: "PostgreSQL Docs: ALTER DEFAULT PRIVILEGES", url: "https://www.postgresql.org/docs/current/sql-alterdefaultprivileges.html" },
          ],
        },
{
          cmd: "معرّفات جهازك في ملف منشور",
          title: "نسخت ناتج أمر في README، وفيه MAC و InstanceId و IPv6 بتوع جهازك: البحث عن «password» مش هيلاقيهم. اجمع معرّفات الجهاز في الذاكرة ودوّر عليها كلها قبل كل push",
          pre: [{ to: "sec/.env اترفع على Git", why: R`السر بيتلغي ويتغيّر. هنا الكلام عن أرقام ثابتة مبتتغيّرش` }, { to: "git/git hooks", why: R`الـ [[pre-push]] اللي هنكتبه نوع من الـ hooks` }],
          learn: R`تعرف أنهي أرقام في ناتج الأوامر بتدل على جهازك إنت، وليه البحث عن كلمات في بالك مش بيمسكها، وتكتب سكربت بيجمعها في الذاكرة بس ويدوّر عليها في أي commit، وتقرا نتيجته (تسريب ولا إنذار كداب)، وتشغّله قبل كل push.`,
          out: R`البحث بالكلمات: ولا سطر. السكربت: [[LEAK HEAD README.md:7 MacAddress : <MAC>]] و [[3 leak(s)]] و [[exit=1]]، من غير ما يطبع ولا قيمة. وبعد التصليح والـ hook: الـ push اللي فيه commit قديم متسرّب بيقف لوحده.`,
          desc: R`كتبت شرح في [[README]] لريبو عام، ونسخت فيه ناتج أمر من جهازك «عشان القارئ يشوف الشكل». الناتج فيه عنوان كارت الشبكة ورقمه في ويندوز وعنوان IPv6 بتاعه. مفيش باسورد، بس فيه أرقام مفيش جهاز تاني في الدنيا عنده زيها.
1. **العَرَض:** قبل النشر دوّرت على [[password]] و [[token]] و [[192.168.]]، وطلع نضيف. والأرقام منشورة.
2. **ليه؟** إنت بتدوّر على الكلمات اللي فاكرها. محدش فاكر الـ MAC بتاعه، ولا الـ [[InstanceId]].
3. **الطريقة:** سكربت يسأل الجهاز نفسه «معرّفاتك إيه؟»، يمسكها في الذاكرة، ويدوّر عليها كلها مرة واحدة بـ [[git grep]].
4. **قراية النتيجة:** رقم طويل = تسريب. اسم قصير (اسم الجهاز، اسم الـ Wi-Fi) = بص على السياق، غالبًا جزء من كلمة تانية.
5. **التصليح:** قيم مخترعة بنفس الشكل. والقديم لسه في تاريخ git، فالفحص بيبص على كل commit هيترفع مش على آخر واحد بس.`,
          example: R`git grep -niE "password|secret|token|192\.168\." HEAD
node ~/scrub.mjs --self-test
node ~/scrub.mjs
git log --oneline -S"00-00-5E-00-53-0A" --all
git rev-list --all | node ~/scrub.mjs -`,
          lines: [
            R`البحث المعتاد: كلمات من دماغك، في الملفات اللي في آخر commit. [[-n]] رقم السطر، و [[-i]] من غير تفرقة بين الكبير والصغير، و [[-E]] عشان [[|]] تبقى «أو». مفيش ناتج هنا معناه «الكلمات دي مش موجودة»، مش «الملف نضيف».`,
            R`قبل ما تصدّق إن السكربت قال «نضيف»: يجرّب نفسه على كل قيمة جمعها. لازم الرقمين يبقوا متساويين.`,
            R`الفحص نفسه على آخر commit. [[LEAK]] بيخلّي رقم الخروج 1، و [[check]] للمراجعة بالعين بس.`,
            R`[[-S"نص"]]: الـ commits اللي النص ده ظهر فيها أو اختفى. مفيد لما تبقى عارف القيمة.`,
            R`[[git rev-list --all]] بيطبع هاش كل commit، و [[-]] بتقول للسكربت: خد القايمة من الـ pipe وافحص كل واحد فيها. ده السؤال الصح لريبو اتنشر.`,
          ],
          try: R`في فولدر جديد، اعمل [[scrub.mjs]] وريبو صغير فيه الـ MAC الحقيقي بتاعك (على جهازك بس، من غير push)، وشغّل الفحص. وبعدها حط الـ hook واثبت إنه بيوقف الـ push حتى لو مسحت الرقم في commit تاني.`,
          teach: R`## ١. إيه اللي في الناتج ده بيدل عليك؟

الأمثلة هنا من كونتينر معمل اسمه [[station]] ومستخدمه [[nabil]]، والـ MAC فيه [[00-00-5E-00-53-0A]] من النطاق المحجوز للأمثلة في RFC 9542. ده الـ README اللي اتنشر:

~~~text README.md
# garden

Check the network card before you start:

$__bt$__bt$__bttext
Name         : Ethernet
MacAddress   : 00-00-5E-00-53-0A
LinkLocal    : fe80::200:5eff:fe00:530a%eth0
$__bt$__bt$__bt

Open the site: http://station:3000
~~~

| المعرّف | شكله | ليه يهم |
|---|---|---|
| MAC | ٦ أزواج hex | ثابت في كارت الشبكة، وأي شبكة الجهاز دخلها شافته |
| IPv6 من نوع link-local | بيبدأ بـ [[fe80::]] | ساعات الـ MAC نفسه جواه (تحت) |
| [[InstanceId]] في ويندوز | [[PCI\VEN_…\…]] | آخر حتة فيه ممكن تبقى السيريال بتاع القطعة |
| SID | [[S-1-5-21-…]] | رقم تسطيبة ويندوز بتاعتك |
| machine-id / MachineGuid / UUID | GUID أو ٣٢ hex | رقم الجهاز أو التسطيبة |
| سيريال الـ BIOS والديسك والـ volume | حروف وأرقام | السيريال بيربط الجهاز بالفاتورة والضمان |
| اسم الجهاز، والمستخدم، والـ Wi-Fi | كلمات عادية | اسم الـ Wi-Fi ممكن يحدد مكان بيتك على خرايط الشبكات |

مش «باسورد»، ومحدش هيخترق جهازك بالـ MAC لوحده. المشكلة إن نفس الرقم في README وفي سكرين شوت قديمة وفي تقرير خطأ = نفس الشخص. وعكس الباسورد، مينفعش «تغيّره وخلاص».

### الـ MAC مستخبي جوه الـ IPv6

[[00:00:5e:00:53:0a]] و [[fe80::200:5eff:fe00:530a]] نفس الرقم. الطريقة اسمها EUI-64: خد الـ MAC، حط [[ff:fe]] في النص، واقلب bit واحد في أول byte ([[00]] بقت [[02]]). فلو مسحت سطر الـ MAC وسبت سطر الـ [[fe80]]، الرقم لسه منشور. الأنظمة الجديدة بتعمل عنوان عشوائي بدل كده، بس متعتمدش على ده.

## ٢. ليه البحث بالكلمات فشل

~~~bash
git grep -niE "password|secret|token|192\.168\." HEAD; echo "exit=$?"
~~~

~~~text الناتج
exit=1
~~~

[[exit=1]] في [[grep]] معناها «ملقتش». والبحث صح: مفيش ولا كلمة من دول. السؤال هو اللي غلط. إنت كتبت ٤ كلمات من دماغك، والجهاز عنده عشرات القيم اللي عمرك ما شفتها. يبقى اللي يكتب قايمة البحث هو **الجهاز**.

## ٣. السكربت

تلات قواعد قبل الكود:

- **القيم في الذاكرة بس.** لو كتبتها في [[my-ids.txt]]، عملت ملف فيه كل اللي بتحاول تخبيه.
- **الناتج مايطبعهاش.** بيطبع [[<MAC>]] مكان القيمة، عشان الناتج نفسه بيتنسخ في لوجات و issues.
- **متبقاش في سطر الأمر.** أي حاجة في الـ arguments بتبان في لستة البروسيسات. [[git grep -f -]] بيقرا الأنماط من الـ stdin.

محتاج Node 24 و git. حطه في الـ home بتاعك (بره أي ريبو):

~~~js scrub.mjs
// scrub.mjs: look for THIS machine's identifiers in the files of a commit.
// The values stay in memory: never written to disk, never printed.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";

const ids = [];                       // { kind, text, strong }
const add = (kind, text, strong = true) => {
  text = String(text ?? "").trim();
  if (text.length < 5 || /^(default string|to be filled|none|0+$)|serial number$/i.test(text)) return;
  if (!ids.some(i => i.text.toLowerCase() === text.toLowerCase())) ids.push({ kind, text, strong });
};
const addMac = mac => {
  const hex = String(mac ?? "").replace(/[^0-9a-f]/gi, "").toLowerCase();
  if (hex.length !== 12 || /^0+$/.test(hex)) return;
  const two = hex.match(/../g);
  add("MAC", two.join(":")); add("MAC", two.join("-")); add("MAC", hex);
  const b = two.map(h => parseInt(h, 16)); b[0] ^= 2;                            // the same number inside an IPv6 address (EUI-64)
  const eui = [...b.slice(0, 3), 0xff, 0xfe, ...b.slice(3)];
  add("IPv6", [0, 2, 4, 6].map(i => (eui[i] * 256 + eui[i + 1]).toString(16)).join(":"));
};

const user = os.userInfo().username;
add("host name", os.hostname(), false);
add("user name", user, false);
for (const root of ["Users\\", "Users/", "Users\\\\", "/home/"]) add("home path", root + user);
for (const list of Object.values(os.networkInterfaces())) for (const n of list) {
  if (n.internal) continue;
  addMac(n.mac);
  if (n.family === "IPv6") add("IPv6", n.address);
}

if (process.platform === "win32") {
  const ps = $__bt
    [Console]::OutputEncoding = [Text.Encoding]::UTF8
    $o = @()
    $o += 'SID|' + [Security.Principal.WindowsIdentity]::GetCurrent().User.AccountDomainSid.Value
    $o += 'BIOS serial|' + (Get-CimInstance Win32_BIOS).SerialNumber
    $o += 'machine GUID|' + (Get-CimInstance Win32_ComputerSystemProduct).UUID
    $o += 'machine GUID|' + (Get-ItemProperty HKLM:\\SOFTWARE\\Microsoft\\Cryptography).MachineGuid
    Get-CimInstance Win32_DiskDrive | ForEach-Object { $o += 'disk serial|' + $_.SerialNumber }
    Get-CimInstance Win32_LogicalDisk | Where-Object VolumeSerialNumber | ForEach-Object {
      $o += 'volume serial|' + $_.VolumeSerialNumber
      $o += 'volume serial|' + $_.VolumeSerialNumber.Insert(4, '-') }
    Get-CimInstance Win32_NetworkAdapter | ForEach-Object {
      $o += 'MAC|' + $_.MACAddress; $o += 'InstanceId|' + $_.PNPDeviceID; $o += 'adapter GUID|' + "$($_.GUID)".Trim('{}') }
    netsh wlan show profiles | Where-Object { $_ -match ' : (.+)$' } | ForEach-Object { $o += 'Wi-Fi name|' + $Matches[1] }
    $o$__bt;
  const out = execFileSync("powershell", ["-NoProfile", "-Command", ps], { encoding: "utf8" });
  for (const line of out.split(/\r?\n/)) {
    const cut = line.indexOf("|"), kind = line.slice(0, cut), text = line.slice(cut + 1);
    if (cut < 1) continue;
    if (kind === "MAC") addMac(text); else add(kind, text, kind !== "Wi-Fi name");
  }
} else {
  for (const [kind, file] of [["machine id", "/etc/machine-id"], ["BIOS serial", "/sys/class/dmi/id/product_serial"], ["machine GUID", "/sys/class/dmi/id/product_uuid"]])
    try { add(kind, fs.readFileSync(file, "utf8")); } catch {}      // some need root, some are missing
  try { for (const id of fs.readdirSync("/dev/disk/by-uuid")) add("volume serial", id); } catch {}
}

const count = {};
for (const i of ids) count[i.kind] = (count[i.kind] ?? 0) + 1;
console.log("looking for:", Object.entries(count).map(([k, n]) => $__bt$__{k} x$__{n}$__bt).join(", "));

const hits = line => ids.filter(i => line.toLowerCase().includes(i.text.toLowerCase()));
if (process.argv.includes("--self-test")) {
  const missed = ids.filter(i => !hits($__btbefore $__{i.text.toUpperCase()} after$__bt).length);
  console.log($__btself-test: $__{ids.length - missed.length} of $__{ids.length} found$__bt);
  process.exit(missed.length ? 1 : 0);
}

// git grep reads the patterns from stdin (-f -): nothing on disk, nothing on the command line
const args = process.argv.slice(2);                                             // "-": one commit per line on our own stdin
const revs = args[0] === "-" ? fs.readFileSync(0, "utf8").split(/\s+/).filter(Boolean) : args.length ? args : ["HEAD"];
let out = "";
for (let at = 0; at < revs.length; at += 200) {                                 // 200 at a time: Windows limits the command line
  const r = spawnSync("git", ["-c", "core.quotepath=off", "grep", "-n", "-I", "-i", "-F", "-f", "-", ...revs.slice(at, at + 200), "--", ":(top)", ":(top,exclude,glob)**/node_modules/**"],
    { input: ids.map(i => i.text).join("\n") + "\n", encoding: "utf8", maxBuffer: 1 << 28 });
  if (r.status !== 0 && r.status !== 1) { console.error((r.stderr || String(r.error)).trim()); process.exit(2); }
  out += r.stdout;
}

let bad = 0;
for (const line of out.split(/\r?\n/).filter(Boolean)) {
  const [, rev, file, no, text] = line.match(/^([^:]*):(.*?):(\d+):(.*)$/);
  const found = hits(text).sort((a, b) => b.text.length - a.text.length);   // longest first
  let shown = text;
  for (const i of found) shown = shown.replace(new RegExp(RegExp.escape(i.text), "gi"), $__bt<$__{i.kind}>$__bt);
  const leak = found.some(i => i.strong);
  console.log($__bt$__{leak ? "LEAK " : "check"} $__{rev.slice(0, 7)} $__{file}:$__{no}  $__{shown.trim().slice(0, 90)}$__bt);
  if (leak) bad++;
}
console.log(bad ? $__bt$__{bad} leak(s)$__bt : $__btno leaks in $__{revs.length} commit(s)$__bt);
process.exit(bad ? 1 : 0);
~~~

الحتت المهمة:

- **[[add(kind, text, strong)]]:** بيرمي القيم اللي أقصر من ٥ حروف (اسم زي [[ali]] هيطلع في كل ملف)، والقيم الوهمية اللي بعض المصانع بتسيبها ([[To be filled by O.E.M.]]).
- **[[addMac]]:** نفس الـ MAC بيتكتب بنقطتين في لينكس، وبشرطة في ويندوز، وساعات من غير فواصل. لو دوّرت على شكل واحد هتفوّت الباقي. ومعاهم الشكل اللي جوه الـ IPv6، بيتحسب من الـ MAC، فبيتمسك حتى لو الكارت دلوقتي عنوانه عشوائي.
- **[[strong]]:** الأرقام الطويلة [[true]]، والأسامي [[false]]. الفرق ده هو اللي بيفصل بين «وقّف الـ push» و «بص بعينك».
- **ويندوز:** بينده [[powershell]] (موجود على كل ويندوز) مرة واحدة ويطلّع كل القيم. ولينكس: ملفات [[/etc/machine-id]] و [[/sys/class/dmi/id]]. سيريال الـ BIOS في لينكس محتاج root، فالـ [[catch]] بيعدّيه.
- **[[git grep … -f - HEAD]]:** [[-F]] نص حرفي مش regex (النقطة نقطة)، و [[-I]] يسيب الملفات الـ binary، و [[-f -]] الأنماط من الـ stdin. و [[HEAD]] معناها الملفات **زي ما هي في الـ commit**، مش اللي على الديسك.
- **[[:(top)]]:** الريبو كله، حتى لو شغّلته من فولدر جواه. من غيرها [[git grep]] بيبص على الفولدر اللي انت فيه بس، ويقول «no leaks» والتسريب في الـ README اللي فوق.
- **[[:(top,exclude,glob)**/node_modules/**]]:** كود مش بتاعك. ده غير إن المفروض ميبقاش في الريبو أصلًا.
- **[[-]] و ٢٠٠ في المرة:** القايمة بتيجي من الـ pipe وبتتقسم. ويندوز ليه حد لطول سطر الأمر: ١٠٠٠ هاش على السطر وقفوا بـ [[Argument list too long]].
- **الترتيب بالأطول:** [[/home/nabil]] تتغطى قبل [[nabil]]، وإلا هيبقى [[/home/<user name>]] ويضيع إن ده مسار.

## ٤. جرّبه

لينكس أو WSL (الملف في الـ home، و [[git config --global user.name]] و [[user.email]] متظبطين):

~~~bash
mkdir garden && cd garden && git init -q -b main
MAC=$(cat /sys/class/net/*/address | grep -v 00:00:00:00:00:00 | head -1)
printf '# garden\nMacAddress : %s\nlogs are in %s/garden/logs\n' "$MAC" "$HOME" > README.md
git add README.md && git commit -qm "docs: network check"
node ~/scrub.mjs; echo "exit=$?"
~~~

ويندوز (PowerShell 7 أو 5.1):

~~~powershell
mkdir garden | Out-Null; cd garden; git init -q -b main
$n = Get-CimInstance Win32_NetworkAdapter -Filter "PhysicalAdapter=True" | Select-Object -First 1
@("# garden", "MacAddress : $($n.MACAddress)", "InstanceId : $($n.PNPDeviceID)") | Set-Content README.md
git add README.md; git commit -qm "docs: card"
node "$HOME\scrub.mjs"; "exit=$LASTEXITCODE"
~~~

[[$HOME]] مش [[~]]: PowerShell 5.1 مبيفكّش [[~]] لبرنامج زي [[node]]، فبيقول [[Cannot find module '…\garden\~\scrub.mjs']]. في أي أمر [[node ~/scrub.mjs]] تحت، اكتبها كده على 5.1.

~~~text آخر الناتج على ويندوز
LEAK  HEAD README.md:2  MacAddress : <MAC>
LEAK  HEAD README.md:3  InstanceId : <InstanceId>
2 leak(s)
exit=1
~~~

عايز نفس المعمل بالظبط بالقيم المخترعة؟ احفظ الـ README بتاع القسم ١ باسم [[README.md]] جنب [[scrub.mjs]]، ومن نفس الفولدر افتح كونتينر:

~~~bash لينكس وماك و Git Bash
MSYS_NO_PATHCONV=1 docker run --rm -it --hostname station --mac-address 00:00:5e:00:53:0a -v "$PWD:/lab:ro" node:24-alpine sh
~~~

~~~powershell PowerShell
docker run --rm -it --hostname station --mac-address 00:00:5e:00:53:0a -v "$__{PWD}:/lab:ro" node:24-alpine sh
~~~

وجواه ([[su - nabil]] بتخليك المستخدم ده):

~~~bash
apk add -q git
echo 5d0c1fb2a9e84c7d9b3e6f1204a7c8d1 > /etc/machine-id
adduser -D nabil
su - nabil
~~~

~~~bash
cp /lab/scrub.mjs ~/
git config --global user.name Lab
git config --global user.email lab@example.test
mkdir garden && cd garden && git init -q -b main && mkdir src
cp /lab/README.md .
echo 'export const workstationId = "w-1";' > src/log.js
echo "logs are in /home/nabil/garden/logs" > src/notes.txt
git add README.md src && git commit -qm "docs: network check"
~~~

[[src/log.js]] فيه [[workstationId]] و [[src/notes.txt]] فيه مسار، والاتنين هنحتاجهم في القسم ٥. الفحص:

~~~text node ~/scrub.mjs; echo "exit=$?"
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
LEAK  HEAD README.md:7  MacAddress   : <MAC>
LEAK  HEAD README.md:8  LinkLocal    : fe80::<IPv6>%eth0
check HEAD README.md:11  Open the site: http://<host name>:3000
check HEAD src/log.js:1  export const work<host name>Id = "w-1";
LEAK  HEAD src/notes.txt:1  logs are in <home path>/garden/logs
3 leak(s)
exit=1
~~~

السطر الأول بيقول جمع إيه وكام، من غير القيم. لو طلع [[MAC x0]] مثلًا، يبقى «no leaks» ملهاش معنى.

### يعرف يلاقي أصلًا؟

~~~text node ~/scrub.mjs --self-test
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
self-test: 11 of 11 found
~~~

بيحط كل قيمة في سطر (بحروف كبيرة) ويشوف هيلاقيها ولا لأ. فحص عمره ما وقع ممكن يكون مش شغال. وفعلًا أول نسخة من السكربت ده كانت بتقع على ويندوز بـ [[TypeError: object null is not iterable]]: الملفات هناك بتنتهي بـ [[\r\n]]، والنقطة في الـ regex مبتطابقش [[\r]]. على لينكس كانت شغالة ١٠٠٪.

## ٥. اقرا النتيجة قبل ما تبدّل

| السطر | الحكم | ليه |
|---|---|---|
| [[MacAddress : <MAC>]] | تسريب | ١٢ رقم hex مبيطلعوش بالصدفة |
| [[LinkLocal : fe80::<IPv6>]] | تسريب | نفس الـ MAC بشكل تاني |
| [[logs are in <home path>/…]] | تسريب | فيه اسم المستخدم، ومش هيشتغل عند غيرك أصلًا |
| [[http://<host name>:3000]] | تسريب بس صغير | هنا قاصد الجهاز فعلًا: بدّله بـ [[localhost]] |
| [[work<host name>Id]] | إنذار كداب | [[station]] جزء من [[workstationId]]، ملوش علاقة بالجهاز |

لو عملت «بدّل الكل» بـ [[sed]] على اسم الجهاز، [[workstationId]] هتبوظ والكود معاها. عشان كده الأسامي بتطلع [[check]] ومبتوقفش حاجة.

## ٦. التصليح: نفس الشكل، قيمة مخترعة

~~~bash
sed -i 's/^MacAddress .*/MacAddress   : 00-00-5E-00-53-FF/; s/^LinkLocal .*/LinkLocal    : fe80::200:5eff:fe00:53ff%eth0/' README.md
sed -i 's|/home/nabil|/home/user|' src/notes.txt
node ~/scrub.mjs | tail -1
git commit -qam "docs: use example values"
node ~/scrub.mjs; echo "exit=$?"
~~~

~~~text الناتج
3 leak(s)
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
check HEAD README.md:11  Open the site: http://<host name>:3000
check HEAD src/log.js:1  export const work<host name>Id = "w-1";
no leaks in 1 commit(s)
exit=0
~~~

- أول سطر لسه [[3 leak(s)]] مع إن الملف اتصلّح: الفحص بيقرا الـ commit مش الديسك. ده المطلوب، لأن اللي بيترفع هو الـ commit.
- القيم البديلة من نطاقات محجوزة للأمثلة، فمستحيل تبقى جهاز حد: MAC من [[00-00-5E-00-53-00]] لـ [[00-00-5E-00-53-FF]]، و IPv6 من [[2001:db8::/32]]، و IPv4 من [[192.0.2.0/24]]، ودومينات [[example.com]] و [[.test]].
- سبت الشكل زي ما هو عشان القارئ يعرف يقارن بناتجه. [[XXXXXX]] بتقول أقل.

| البديل | ليه لأ |
|---|---|
| تمسح الناتج كله من الشرح | القارئ محتاج يشوف الشكل. القيمة هي المشكلة مش السطر |
| تغطيها في سكرين شوت بمستطيل | تمام للصورة، بس النص بيتبحث فيه وده أهم |
| gitleaks أو أي أداة أسرار | بتدوّر على أشكال مفاتيح معروفة. الـ MAC واسم جهازك مش سر بالنسبة لها |

## ٧. القديم لسه في التاريخ

~~~bash
git log --oneline -S"00-00-5E-00-53-0A" --all
git rev-list --all | node ~/scrub.mjs -; echo "exit=$?"
~~~

~~~text الناتج (سطور check متشالة)
5ae7765 docs: use example values
0ecf213 docs: network check
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
LEAK  0ecf213 README.md:7  MacAddress   : <MAC>
LEAK  0ecf213 README.md:8  LinkLocal    : fe80::<IPv6>%eth0
LEAK  0ecf213 src/notes.txt:1  logs are in <home path>/garden/logs
3 leak(s)
exit=1
~~~

[[-S]] طلّع الاتنين: اللي القيمة دخلت فيه واللي خرجت فيه. (كتابة القيمة في الأمر بتسيبها في الـ history بتاع الـ shell عندك. السكربت مبيعملش كده.) على PowerShell السطر التاني: [[git rev-list --all | node "$HOME\scrub.mjs" -]]، ورقم الخروج في [[$LASTEXITCODE]].

- **لسه متعملش push:** ادمج الـ commits قبل ما ترفع. هنا كانوا اتنين: [[git reset --soft HEAD~1]] وبعدها [[git commit --amend]]، فبقوا commit واحد نضيف. ولأكتر من كده [[git rebase -i]].
- **اترفع لريبو عام:** إعادة كتابة التاريخ ([[git filter-repo]]) بتشيله من الريبو بتاعك، مش من الـ forks ولا من نسخ الناس. وثائق GitHub نفسها بتقول كده. مع باسورد الحل إنك تلغيه. هنا مفيش إلغاء، فقرر على حسب القيمة: MAC في مشروع صغير ممكن تصلّحه للأمام وتكمّل، واسم الـ Wi-Fi بتاع بيتك يستاهل التنضيف.

## ٨. قبل كل push

~~~bash .git/hooks/pre-push
#!/bin/sh
# $1 is the remote's name. One line per pushed ref: <local ref> <local sha> <remote ref> <remote sha>
while read -r lref lsha rref rsha; do
  case "$lsha" in *[!0]*) ;; *) continue ;; esac      # deleting a branch: nothing to scan
  new=$(git rev-list "$lsha" --not --remotes="$1") || exit 1
  [ -z "$new" ] && continue
  echo "$new" | node "$HOME/scrub.mjs" - || { echo "pre-push: stopped, clean these commits first" >&2; exit 1; }
done
~~~

[[chmod +x .git/hooks/pre-push]] على لينكس وماك.

- git بيبعت للـ hook سطر لكل فرع هيترفع: الاسم والهاش عندك، والاسم والهاش هناك.
- مسح فرع بييجي بهاش كله أصفار. [[*[!0]*]] = «فيه أي حرف غير الصفر».
- [[git rev-list X --not --remotes="$1"]]: الـ commits اللي عندك ومش موجودة على الـ remote **ده**، يعني اللي هيترفع فعلًا. [[$1]] اسم الـ remote، و git بيبعته للـ hook.
- **ليه مش [[--remotes]] لوحدها؟** معناها «مش موجودة على أي remote». عندك ريبو private اسمه [[origin]]، وزوّدت [[public]]؟ كل الـ commits موجودة على [[origin]]، فالقايمة فاضية، والـ hook بيعدّي من غير ما يفحص. جرّبناها: الـ MAC اترفع للريبو العام و [[exit=0]].

الاختبار المهم: رقم دخل في commit، واتشال في اللي بعده. آخر commit نضيف:

~~~text node ~/scrub.mjs HEAD | tail -1   وبعدها   git push origin main
no leaks in 1 commit(s)
LEAK  88c22ae README.md:12  card: <MAC>
1 leak(s)
pre-push: stopped, clean these commits first
error: failed to push some refs to '../remote.git'
exit=1
~~~

لو الـ hook كان بيفحص [[HEAD]] بس، الرقم كان اترفع. والـ hook ده على جهازك بس (فولدر [[.git]] مبيترفعش)، وده مناسب هنا: القيم أصلًا بتاعة جهازك. وبياخد حوالي ثانية على ويندوز.

## ٩. اللي السكربت ده مبيشوفوش

- **بيانات الـ commit:** اسمك وإيميلك في [[git log]] (التمرين الرابع).
- **ملف UTF-16:** [[>]] في PowerShell 5.1 بيكتب بالشكل ده، و git بيشوفه binary، فـ [[-I]] بيعدّيه والسكربت بيقول «no leaks» والـ MAC جواه. احفظ بـ [[| Out-File -Encoding utf8]] أو استخدم PowerShell 7. والأمر ده بيطلّع كل ملف git شايفه binary (بيبدأ بـ [[-]]): [[git diff --numstat $(git hash-object -t tree /dev/null) HEAD]].
- **الصور والـ PDF:** [[-I]] بيعدّيهم. الصورة ممكن يكون فيها GPS في الـ EXIF، والسكرين شوت فيه اسم المستخدم في شريط العنوان.
- **أجهزة تانية:** بيعرف الجهاز اللي شغال عليه بس. ناتج منسوخ من السيرفر محتاج الفحص يتشغّل هناك.
- **قيم اتغيّرت:** لو بدّلت كارت الشبكة، الرقم القديم مبقاش معروف.

## الخلاصة

| اللي ميتلخبطش | |
|---|---|
| «دوّرت وملقتش» | على قايمة من دماغك. خلّي الجهاز يكتب القايمة |
| [[LEAK]] و [[check]] | رقم طويل، واسم قصير محتاج سياق |
| الديسك والـ commit | اللي بيترفع هو الـ commit، وكل commit في الطريق |
| أول تشغيل | [[--self-test]] قبل ما تصدّق «no leaks» |`,
          deep: {
            why: R`الناتج المنسوخ أحسن حاجة في أي شرح، عشان كده الكل بينسخه. والأدوات الجاهزة بتدوّر على أسرار (مفاتيح وتوكنات)، ومعرّفات الجهاز مش سر بالمعنى ده، فبتعدّي من كل الفحوص. وهي ثابتة: نفس الـ MAC في تلات أماكن بيربطهم ببعض بعد سنين.`,
            how: R`اسأل الجهاز عن معرّفاته ([[os.networkInterfaces()]] في Node، و CIM في ويندوز، و [[/etc]] و [[/sys]] في لينكس)، كل قيمة بكل أشكالها، وابعتها لـ [[git grep -F -f -]] على كل commit هيترفع، واطبع النوع بدل القيمة.`,
            when: R`قبل ما تحوّل ريبو من private لـ public (على [[git rev-list --all]])، وقبل كل push لو بتكتب شرح أو توثيق، وقبل ما تلزق لوج في issue. ونفس الفكرة بتنفع لبيانات العميل: قايمة من الداتابيز بدل قايمة من دماغك.`,
            mistakes: R`- تحفظ المعرّفات في ملف «عشان الفحص».
- تطبع القيمة في ناتج الفحص، وبعدين تلزق الناتج في issue.
- [[sed]] على اسم الجهاز في الريبو كله، فتبوظ أسامي متغيرات.
- تدوّر على الـ MAC بنقطتين بس، وهو مكتوب بشرطة.
- تصلّح الملف وتفحص [[HEAD]] وتنسى الـ commit اللي قبله.
- [[--not --remotes]] من غير اسم الـ remote في الـ hook، وعندك ريبو private وريبو عام.
- تمسح الـ MAC وتسيب [[fe80::…ff:fe…]] تحته.`,
          },
          sol: R`المعمل: كونتينر [[node:24-alpine]] فيه git 2.56، باسم وMAC ومستخدم مخترعين، والـ remote ريبو [[--bare]] في فولدر جنبه. والسكربت اتشغّل كمان على ويندوز 11 من PowerShell 7 و 5.1 ومن Git Bash على ريبو مؤقت فيه قيم حقيقية اتمسح بعدها؛ الناتج مبيطبعش القيم، فاللي فوق هو الناتج زي ما هو. و [[--self-test]] هناك لقى كل القيم اللي جمعها. جزء الـ forks من وثائق GitHub.`,
          ref: [
            { t: "git grep (-f, -F, -I)", url: "https://git-scm.com/docs/git-grep" },
            { t: "githooks: pre-push", url: "https://git-scm.com/docs/githooks#_pre_push" },
            { t: "Microsoft Learn: Instance IDs", url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/install/instance-ids" },
            { t: "RFC 4291: IPv6 addressing (Appendix A: EUI-64)", url: "https://www.rfc-editor.org/rfc/rfc4291#appendix-A" },
            { t: "RFC 9542: MAC addresses for documentation", url: "https://www.rfc-editor.org/rfc/rfc9542" },
            { t: "GitHub Docs: Removing sensitive data from a repository", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** اكتب دالة [[macFromLinkLocal(ip)]] ترجّع الـ MAC لو العنوان معمول بـ EUI-64، أو [[null]] لو عشوائي. جرّبها على [[fe80::200:5eff:fe00:530a%eth0]] و [[fe80::8c1d:42aa:9b07:e6f3]].`, done: R`الأول طلّع [[00:00:5e:00:53:0a]] والتاني [[null]].`, sol: R`~~~js mac.mjs
function macFromLinkLocal(ip) {
  const parts = ip.split("%")[0].replace(/^fe80::/i, "").split(":");
  if (parts.length !== 4) return null;
  const hex = parts.map(p => p.padStart(4, "0")).join("");
  if (hex.slice(6, 10).toLowerCase() !== "fffe") return null;     // random address: no MAC inside
  const bytes = (hex.slice(0, 6) + hex.slice(10)).match(/../g).map(b => parseInt(b, 16));
  bytes[0] ^= 2;                                                  // flip the universal/local bit back
  return bytes.map(b => b.toString(16).padStart(2, "0")).join(":");
}
console.log(macFromLinkLocal("fe80::200:5eff:fe00:530a%eth0"));
console.log(macFromLinkLocal("fe80::8c1d:42aa:9b07:e6f3"));
~~~

~~~text node mac.mjs
00:00:5e:00:53:0a
null
~~~

- [[split("%")[0]]] بيشيل اسم الكارت من الآخر.
- [[padStart(4, "0")]]: IPv6 بيشيل الأصفار اللي في الأول ([[200]] أصلها [[0200]]). من غيرها الترتيب كله بيتزحلق، ودي الغلطة الشائعة هنا.
- [[fffe]] في النص هي علامة EUI-64. العنوان العشوائي مفيهوش (إلا بصدفة نادرة).
- [[bytes[0] ^= 2]]: بيرجّع الـ bit اللي اتقلب.

الدالة دي سطرين فكرة وعشرة كود، بس بتثبت إن سطر الـ [[fe80]] لوحده كفاية عشان الـ MAC يتعرف.` },
            { lvl: 'تطبيق', t: R`**احكم على نتيجة حقيقية الشكل:** اسم شبكة الـ Wi-Fi عند زميلك [[Garden]]، واسم جهازه [[orion]]. دي نتيجة الفحص. اكتب جنب كل سطر: تصلّح ولا تسيب، وليه، والتصليح إيه.

~~~text
check HEAD package.json:2  "name": "<Wi-Fi name>-shop",
check HEAD docs/setup.md:14  Connect to <Wi-Fi name> first, then open the printer page
check HEAD src/users.js:40  const pri<host name>al = 0;
LEAK  HEAD docs/setup.md:22  PCI\VEN_ABCD&DEV_1234\<MAC>00
check HEAD deploy.sh:3  scp dist.zip <host name>:/srv/www
~~~`, done: R`خمس أحكام: اتنين يتسابوا، وتلاتة يتصلّحوا بقيمة بديلة مكتوبة.`, sol: R`| السطر | الحكم | ليه والتصليح |
|---|---|---|
| [[package.json:2]] | سيبه | المشروع اسمه garden-shop. الشبكة هي اللي اسمها كلمة عادية |
| [[setup.md:14]] | صلّح | الجملة دي قاصدة الشبكة نفسها. اكتب «شبكة المكتب» |
| [[users.js:40]] | سيبه | [[priorional]]: حروف [[orion]] جت في نص كلمة |
| [[setup.md:22]] | صلّح | [[LEAK]]: رقم الكارت في ويندوز وجواه الـ MAC. اكتب [[PCI\VEN_ABCD&DEV_1234\0000]] |
| [[deploy.sh:3]] | صلّح | اسم جهاز حقيقي في سكربت، ومش هيشتغل عند حد تاني. خليه متغير: [[scp dist.zip "$DEPLOY_HOST:/srv/www"]] |

نفس الكلمة [[Garden]] طلعت مرة إنذار كداب ومرة تسريب. مفيش regex بيعرف الفرق ده، عشان كده السكربت بيقول [[check]] ويسيب الحكم ليك. والغلطة الشائعة إنك تزهق من الإنذارات فتشيل النوع كله من الفحص؛ الأحسن تسيبه [[check]] وتبص عليه وقت النشر.` },
            { lvl: 'تطبيق', t: R`**صلّح الـ hook البايظ:** زميلك كتب الـ [[pre-push]] ده: [[node "$HOME/scrub.mjs" HEAD]] وبس. اعمل commit فيه الـ MAC، وبعده commit بيمسحه، وارفع على ريبو [[--bare]] جنبك. الرقم وصل ولا لأ؟ اثبت ده من الريبو التاني، وصلّح.`, done: R`مع القديم: الـ push عدّى و [[git log -S]] على الـ remote لقى commit فيه الرقم. مع الجديد: وقف بـ [[pre-push: stopped]].`, sol: R`~~~bash
MAC=$(grep -oiE '([0-9a-f]{2}[:-]){5}[0-9a-f]{2}' README.md | head -1)
printf '#!/bin/sh\nnode "$HOME/scrub.mjs" HEAD\n' > .git/hooks/pre-push; chmod +x .git/hooks/pre-push
git init -q -b main --bare ../remote.git; git remote add origin ../remote.git
printf '# garden\n' > README.md; git commit -qam "docs: clean"
git push -q origin main; echo "exit=$?"
git -C ../remote.git log --oneline -S"$MAC"
~~~

~~~text الناتج (الـ hook القديم)
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
no leaks in 1 commit(s)
exit=0
1210ef6 docs: clean
1ab2b74 docs: network check
~~~

الـ hook قال «نضيف» وكان عنده حق عن [[HEAD]]. بس الـ push بيرفع كل الـ commits اللي ناقصة هناك، و [[1ab2b74]] فيه الرقم وأي حد يقدر يفتحه.

التصليح هو الـ hook بتاع القسم ٨: يقرا السطور اللي git بيبعتها في الـ stdin، ويفحص [[git rev-list "$lsha" --not --remotes="$1"]]. حطه مكان القديم، وجرّب على ريبو فاضي تاني، لأن الأول وصله كل حاجة خلاص:

~~~bash
git init -q -b main --bare ../second.git; git remote add second ../second.git
git push -q second main; echo "exit=$?"
git -C ../second.git log --all --oneline
~~~

~~~text الناتج (الـ hook الجديد)
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
LEAK  1ab2b74 README.md:2  MacAddress : <MAC>
1 leak(s)
pre-push: stopped, clean these commits first
error: failed to push some refs to '../second.git'
exit=1
~~~

الأمر الأخير ساكت: الريبو التاني فاضي.` },
            { lvl: 'تحدي', t: R`**كمّل الأداة:** اسم الجهاز ممكن يبقى في الـ commit نفسه مش في الملفات (إيميل زي [[nabil@station.local]]، أو رسالة فيها مسار). زوّد نسخة [[scrub-log.mjs]] بتفحص المؤلف (author) واللي عمل الـ commit (committer) والرسالة لكل commit وتطبع النوع بس.`, done: R`ريبو فيه commit بإيميل من اسم الجهاز، و commit رسالته فيها مسار: [[scrub.mjs]] يقول نضيف، و [[scrub-log.mjs]] يلاقي الاتنين و [[exit=1]].`, sol: R`انسخ [[scrub.mjs]] باسم [[scrub-log.mjs]]، وامسح من سطر [[// git grep reads the patterns]] لآخر الملف، وحط مكانه:

~~~js آخر scrub-log.mjs
// messages and authors are not in any file, so git grep never sees them
const SEP = "\x1f";
const log = execFileSync("git", ["log", "--all", "--format=%h" + SEP + "%an <%ae>" + SEP + "%cn <%ce>" + SEP + "%B%x00"], { encoding: "utf8", maxBuffer: 1 << 28 });
let bad = 0;
for (const entry of log.split("\0")) {
  const [hash, author, committer, message] = entry.trim().split(SEP);
  if (!hash) continue;
  for (const [where, text] of [["author", author], ["committer", committer], ["message", message]])
    for (const i of hits(text)) { console.log($__bt$__{hash} $__{where}: $__{i.kind}$__bt); bad++; }
}
console.log(bad ? $__bt$__{bad} place(s) to look at$__bt : "log is clean");
process.exit(bad ? 1 : 0);
~~~

المعمل: commit بـ [[git -c user.name=nabil -c user.email=nabil@station.local commit]]، والتاني رسالته [[fix: log path /home/nabil/garden]]:

~~~text الناتج
$ node scrub.mjs; echo "exit=$?"
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
no leaks in 1 commit(s)
exit=0
$ node scrub-log.mjs; echo "exit=$?"
looking for: host name x1, user name x1, home path x4, MAC x3, IPv6 x1, machine id x1
8158614 message: user name
8158614 message: home path
542cb3a author: host name
542cb3a author: user name
542cb3a committer: host name
542cb3a committer: user name
6 place(s) to look at
exit=1
~~~

- [[%x00]] و [[\x1f]] فواصل مستحيل تيجي في رسالة. لو فصلت بسطر جديد، الرسالة اللي فيها أكتر من سطر هتتقسم غلط.
- **ليه الـ committer كمان؟** [[git commit --amend --author="…"]] بيغيّر الـ author بس. جرّبناها: [[git log]] العادي بقى نضيف، والإيميل القديم لسه في الـ committer.
- الإيميل ده بيتكتب لوحده: لو [[user.email]] مش متظبط، git ممكن يركّبه من اسم المستخدم واسم الجهاز. الحل قبل أول commit: [[git config --global user.email]] بالإيميل اللي عايز الناس تشوفه (GitHub بيديك واحد بينتهي بـ [[users.noreply.github.com]]).
- هنا كل الأنواع بتخلّي الخروج 1، لأن بيانات المؤلف سطر واحد قصير ومراجعته مش متعبة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/gc" GIT_CONFIG_NOSYSTEM=1
git config --global user.name Lab; git config --global user.email lab@example.test; git config --global init.defaultBranch main; git config --global core.autocrlf false
git init -q r && cd r
printf 'MacAddress : 00-00-5E-00-53-0A\n' > README.md; git add -A; git commit -qm one
printf 'clean\n' > README.md; git commit -qam two
printf '00:00:5e:00:53:0a\n00-00-5e-00-53-0a\n' | git grep -niIF -f - HEAD || echo "HEAD is clean"
printf '00:00:5e:00:53:0a\n00-00-5e-00-53-0a\n' | git grep -niIF -f - $(git rev-list --all) | sed 's/^[^:]*://'`, expect: [R`HEAD is clean`, R`README.md:1:MacAddress : 00-00-5E-00-53-0A`] },
          ],
        }]
    }
]);
