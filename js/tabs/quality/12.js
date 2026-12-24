// تكملة تاب quality: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/quality/01.js (شرح حقول الدرس في أوله)
MORE("quality", [
    {
      t: "رحلة المستخدم من أول ضغطة لآخر صف",
      l: 3,
      n: "اختبار واجهة ميقعش من نفسه، وميبقاش أخضر على صفحة بايظة: تلاقي الزرار باسمه، وتستنى علامة، وتنضّف وراك، وتتأكد من عين المستخدم ومن قاعدة البيانات",
      goal: [R`تكتب رحلة كاملة في متصفح حقيقي (فورم، ودفع، وموافقة) متقعش من تغيير في الشكل، وآخرها صف في الجدول مش رسالة على الشاشة، وتعرف تثبت إنها بتمسك العيب.`],
      projects: [
        { lvl: 'صغير', t: R`[[snap.mjs]]: صورة شاشة، بس لو الصفحة جاهزة`, what: R`أمر بياخد عنوان، وعلامة «جاهزة»، واسم صورة. بيصوّر **بس** لما العلامة تظهر، ولو مظهرتش بيقول: بايظة، ولا لسه بتشتغل؟ من درس «استنى علامة مش مدة».`, done: R`٣ صفحات طلّعوا ٣ أكواد خروج مختلفة (0 و 1 و 2)، ومفيش صورة اتحفظت غير للجاهزة.`, sol: R`## شكله

~~~text bash
$ node snap.mjs http://127.0.0.1:4350/good 'ul[aria-busy="false"]' good.png 3
READY after 1.1s, saved good.png
exit 0
$ node snap.mjs http://127.0.0.1:4350/broken 'ul[aria-busy="false"]' broken.png 3
BROKEN after 0.1s, no picture
  500 from /api/missing
  script error: the list did not come
exit 1
$ node snap.mjs http://127.0.0.1:4350/slow 'ul[aria-busy="false"]' slow.png 3
NOT READY after 3.1s, no picture. Still waiting for: /api/slow
exit 2
$ node snap.mjs http://127.0.0.1:4350/good '.done' x.png 2
NOT READY after 2.1s, no picture. Still waiting for: nothing: is the sign right?
exit 2
~~~

آخر واحد هو أشيك سطر: الصفحة سليمة، والعلامة اللي كتبتها هي الغلط.

## الكود

~~~text الملفات
snap.mjs      الأداة
server.mjs    ٣ صفحات نجرّب عليها
~~~

~~~js snap.mjs
// node snap.mjs <url> <css of the ready sign> <picture.png> [seconds]
// 0: the picture is of a ready page. 1: the page is broken. 2: it was still working when the time ended
import { chromium } from "@playwright/test";

const [url, sign, file, seconds = "10"] = process.argv.slice(2);
if (!file) { console.error("usage: snap <url> <ready sign> <picture.png> [seconds]"); process.exit(64); }

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
const waiting = new Set(), errors = [];
page.on("request", (r) => waiting.add(r));
page.on("requestfinished", (r) => waiting.delete(r));
page.on("requestfailed", (r) => { waiting.delete(r); errors.push($__btrequest failed: $__{new URL(r.url()).pathname}$__bt); });
page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith("/favicon.ico")) errors.push($__bt$__{r.status()} from $__{new URL(r.url()).pathname}$__bt); });
page.on("pageerror", (e) => errors.push($__btscript error: $__{e.message}$__bt));

let code = 0;
const t0 = performance.now(), took = () => $__bt$__{((performance.now() - t0) / 1000).toFixed(1)}s$__bt;
try {
  await page.goto(url, { waitUntil: "commit" });
  const end = Date.now() + Number(seconds) * 1000;
  while (!(await page.locator(sign).first().isVisible())) {
    if (errors.length && !waiting.size) { code = 1; break; }
    if (Date.now() > end) { code = 2; break; }
    await page.waitForTimeout(50);
  }
} catch (e) { errors.push(e.message.split("\n")[0]); code = 1; }

if (code === 0) {
  await page.screenshot({ path: file });
  console.log($__btREADY after $__{took()}, saved $__{file}$__bt);
} else if (code === 1) {
  console.log($__btBROKEN after $__{took()}, no picture\n  $__{errors.join("\n  ")}$__bt);
} else {
  console.log($__btNOT READY after $__{took()}, no picture. Still waiting for: $__{[...waiting].map((r) => new URL(r.url()).pathname).join(" ") || "nothing: is the sign right?"}$__bt);
}
await browser.close();
process.exitCode = code;
~~~

~~~js server.mjs
import http from "node:http";

const page = (api) => $__bt<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>مواعيد النهارده</title>
<body><h1>مواعيد النهارده</h1><ul aria-busy="true"><li>…</li></ul><script type="module">
const r = await fetch("$__{api}");
if (!r.ok) throw new Error("the list did not come");
const list = document.querySelector("ul");
list.replaceChildren(...(await r.json()).map((t) => Object.assign(document.createElement("li"), { textContent: t })));
list.ariaBusy = "false";
</script></body></html>$__bt;

http.createServer((req, res) => {
  const html = { "/good": "/api/list", "/broken": "/api/missing", "/slow": "/api/slow" }[req.url];
  if (html) return res.writeHead(200, { "content-type": "text/html" }).end(page(html));
  if (req.url === "/api/missing") return res.writeHead(500).end();
  if (req.url === "/api/slow") return setTimeout(() => res.end("[]"), 30_000);
  if (req.url === "/api/list") return setTimeout(() => res.end('["كشف ٥ العصر","متابعة ٦ العصر"]'), 800);
  res.writeHead(404).end();
}).listen(4350, "127.0.0.1");
~~~

التشغيل: [[npm i -D @playwright/test]]، و [[node server.mjs]] في ترمنال، والأداة في التاني.

## ليه كده

- [[waitUntil: "commit"]]: ارجع أول ما الرد يبدأ. إحنا اللي هنقرر إمتى جاهزة، مش [[load]].
- [[waiting]] فيها كل طلب لسه مرجعش. **بايظة** = فيه خطأ **ومفيش** حاجة مستنيينها. لو لسه فيه طلبات، بنصبر: ممكن الخطأ يكون في إعلان مالوش دعوة.
- [[process.exitCode]] في الآخر بدل [[process.exit]]: عشان المتصفح يتقفل والكلام يتكتب كله.
- [[favicon.ico]] متشالة من الأخطاء: المتصفح بيطلبها لوحده، ومعظم صفحات التجربة مفيهاش.

**الغلط الشائع:** تاخد الصورة دايمًا، وتكتب جنبها «مكانتش جاهزة». بعد أسبوع حد هيفتح الصورة من غير السطر، ويفتح بلاغ على صفحة سليمة.` },
        { lvl: 'صغير', t: R`[[brittle.mjs]]: سطور في اختباراتك هتقع من غير سبب`, what: R`أداة بتلف على ملفات الاختبارات، وتطلّع كل سطر فيه عنوان هش أو انتظار بمدة، ومعاه البديل. واستثناء بسبب مكتوب. من درسين «اضغط بالاسم مش بالمكان» و «استنى علامة مش مدة».`, done: R`٦ سطور على ملف تجربة وخرجت بـ 1، و ٠ على رحلة الدفع، والسطر اللي عليه استثناء بسبب متحسبش.`, sol: R`## شكله

~~~text node brittle.mjs tests
cart.spec.mjs:5  waits for a time, not for a sign
    await page.waitForTimeout(2000);
    instead: expect(…).toBeVisible() or toHaveText()
cart.spec.mjs:6  clicks even if something covers it
    await page.locator("main > div:nth-child(3) button").click({ force: true });
    instead: find what covers it
cart.spec.mjs:6  depends on the order of the page
    await page.locator("main > div:nth-child(3) button").click({ force: true });
    instead: getByRole inside its section
cart.spec.mjs:7  looks once and does not wait
    expect(await page.locator("#count").textContent()).toBe("1");
    instead: await expect(locator).toHaveText / toBeVisible / toHaveCount
cart.spec.mjs:11  a fixed point on the screen
    await page.mouse.click(310, 220);
    instead: getByRole, or a position worked out from the page
cart.spec.mjs:12  takes one of many, whichever it is
    await page.getByRole("img").first().click();
    instead: a better name, or its section
6 brittle lines in 1 test files
exit 1
~~~

## الكود

~~~text الملفات
brittle.mjs
tests/cart.spec.mjs    اختبار فيه الـ ٦
~~~

~~~js brittle.mjs
// node brittle.mjs <folder>: lines in your tests that break, or lie, when nothing is wrong with the page
import fs from "node:fs";
import path from "node:path";

const rules = [
  [/mouse\.(click|dblclick|move|down)\(\s*\d/, "a fixed point on the screen", "getByRole, or a position worked out from the page"],
  [/waitForTimeout\(/, "waits for a time, not for a sign", "expect(…).toBeVisible() or toHaveText()"],
  [/force:\s*true/, "clicks even if something covers it", "find what covers it"],
  [/locator\((["'$__bt])[^"'$__bt]*(nth-|\s>\s)/, "depends on the order of the page", "getByRole inside its section"],
  [/expect\(\s*await\s.*\.(textContent|isVisible|count|innerText)\(/, "looks once and does not wait", "await expect(locator).toHaveText / toBeVisible / toHaveCount"],
  [/\bgetBy\w+\([^\n]*\)\.(first|last|nth)\(/, "takes one of many, whichever it is", "a better name, or its section"],
];

const root = process.argv[2] ?? "tests";
const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.(spec|test)\.[mc]?[jt]sx?$/.test(f));
let found = 0;
for (const file of files) {
  fs.readFileSync(path.join(root, file), "utf8").split("\n").forEach((line, i) => {
    if (line.trim().startsWith("//")) return;
    const ok = line.match(/\/\/ brittle-ok: (.{8,})/);
    for (const [pattern, why, instead] of rules) {
      if (!pattern.test(line) || ok) continue;
      found++;
      console.log($__bt$__{file.replaceAll("\\", "/")}:$__{i + 1}  $__{why}\n    $__{line.trim()}\n    instead: $__{instead}$__bt);
    }
  });
}
console.log($__bt$__{found} brittle lines in $__{files.length} test files$__bt);
if (!files.length || found) process.exitCode = 1;
~~~

~~~js tests/cart.spec.mjs
import { test, expect } from "@playwright/test";

test("add to the cart", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(2000);
  await page.locator("main > div:nth-child(3) button").click({ force: true });
  expect(await page.locator("#count").textContent()).toBe("1");
});
test("open the photo", async ({ page }) => {
  await page.goto("/");
  await page.mouse.click(310, 220);
  await page.getByRole("img").first().click();
  await page.waitForTimeout(300); // brittle-ok: the photo fades in, and the video of the bug needs it
  await expect(page.getByRole("dialog")).toBeVisible();
});
~~~

## ليه كده

- كل قاعدة ٣ حاجات: نمط، وليه وحش، **وتعمل إيه بداله**. أداة بتقول «غلط» وتسكت، الناس بتقفلها.
- الاستثناء [[// brittle-ok: …]] لازم وراه سبب من ٨ حروف على الأقل. بيتقري في المراجعة زي الكود.
- [[!files.length]] بترجّع 1: فولدر غلط مش «٠ سطور هشة».

دي أداة نصوص: بتبص على شكل السطر، ومش فاهمة الكود. سطر مقسوم على سطرين هيعدّي منها. لو مشروعك فيه ESLint، بص على [[eslint-plugin-playwright]]: بتقرا الكود نفسه وفيها قواعد للحاجات دي.

**الغلط الشائع:** تشغّلها على مشروع قديم وتطلّع ٣٠٠ سطر وتقف. شغّلها على الملفات اللي اتغيّرت في الـ PR بس.` },
        { lvl: 'متوسط', t: R`[[mailbox.mjs]]: صندوق بريد مبيوصّلش لحد`, what: R`سيرفر إيميل وهمي: تطبيقك بيبعت عليه زي أي سيرفر، وهو بيمسك الرسالة ويوريهالك في JSON. واختبار «نسيت كلمة السر» من أول الطلب، لحد ما اللينك اللي في الإيميل يغيّر كلمة السر فعلًا.`, done: R`٦ اختبارات عدّت من غير نت ومن غير ما إيميل واحد يخرج، منها اسم مستخدم فيه [[<script>]] واتحيّد، ولينك اشتغل مرة واحدة بس.`, sol: R`## شكله

الإيميل زي ما المستخدم هيشوفه:

~~~view 170 الإيميل
<div dir="rtl" lang="ar"><p>أهلًا منى &#60;b&#62;</p><p><a href="#">غيّر كلمة السر</a></p><p>اللينك شغال نص ساعة.</p></div>
~~~

واللي الصندوق مسكه (المستخدمة اسمها [[منى <b>]] بالقصد):

~~~json node show.mjs
[
  {
    "to": [
      "mona@example.com"
    ],
    "text": "أهلًا منى <b>\r\nافتح اللينك ده خلال نص ساعة:\r\nhttps://library.example/reset?token=…",
    "html": "<div dir=\"rtl\" lang=\"ar\"><p>أهلًا منى &#60;b&#62;</p><p><a href=\"https://library.example/reset?token=…\">غيّر كلمة السر</a></p><p>اللينك شغال نص ساعة.</p></div>",
    "from": "مكتبة الحي <hello@library.example>",
    "subject": "تغيير كلمة السر"
  }
]
~~~

~~~text node --test account.test.mjs
✔ the mail is right: who, subject, direction, link (124.6668ms)
✔ a name cannot put code in the mail (77.8245ms)
✔ the link in the mail really changes the password, once (243.8763ms)
✔ changing it kills the other mail that was waiting (139.3609ms)
✔ after half an hour the link is dead (129.5021ms)
✔ a stranger gets no mail (56.6193ms)
~~~

## الكود

~~~text الملفات
mailbox.mjs         سيرفر الإيميل الوهمي
account.mjs         التطبيق: مستخدمين و «نسيت كلمة السر»
account.test.mjs    الاختبارات
show.mjs            يبعت رسالة ويطبع اللي اتمسك
~~~

[[npm init -y]] و [[npm pkg set type=module]] و [[npm i nodemailer]] (اتجرّب على 11.1).

~~~js mailbox.mjs
// a mail server that delivers to nobody: SMTP on one port, what it caught on another
import net from "node:net";
import http from "node:http";

// quoted-printable: =D8=B3 is one letter in two bytes, and a "=" at the end of a line joins it to the next
const unquote = (s) => Buffer.from(s.replace(/=\r?\n/g, "").replace(/=([0-9A-F]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))), "latin1").toString("utf8");
const decode = (text, how = "") => (/base64/i.test(how) ? Buffer.from(text, "base64").toString("utf8") : /quoted/i.test(how) ? unquote(text) : text);
const words = (s) => s.replace(/\?=\s+=\?/g, "?==?").replace(/=\?utf-8\?([BQ])\?(.*?)\?=/gi, (_, kind, t) => (kind.toUpperCase() === "B" ? decode(t, "base64") : decode(t.replace(/_/g, " "), "quoted")));

function split(raw) {
  const at = raw.indexOf("\r\n\r\n"), headers = {};
  for (const line of raw.slice(0, at).replace(/\r\n[ \t]+/g, " ").split("\r\n")) {
    const colon = line.indexOf(":");
    headers[line.slice(0, colon).toLowerCase()] = line.slice(colon + 1).trim();
  }
  return { headers, body: raw.slice(at + 4) };
}
function read(raw, mail) {
  const { headers, body } = split(raw);
  const bound = /boundary="?([^";]+)/.exec(headers["content-type"] ?? "")?.[1];
  if (bound) for (const part of body.split("--" + bound).slice(1, -1)) read(part.replace(/^\r\n/, ""), mail);
  else mail[/text\/html/i.test(headers["content-type"]) ? "html" : "text"] = decode(body, headers["content-transfer-encoding"]).trim();
  return headers;
}

export async function mailbox({ smtp = 1025, api = 8025 } = {}) {
  let caught = [];
  const post = net.createServer((socket) => {
    let to = [], data = null, rest = "";
    const say = (line) => socket.write(line + "\r\n");
    socket.setEncoding("latin1");
    socket.on("error", () => {});
    say("220 lab mailbox");
    socket.on("data", (chunk) => {
      rest += chunk;
      let end;
      while ((end = rest.indexOf("\r\n")) >= 0) {
        const line = rest.slice(0, end);
        rest = rest.slice(end + 2);
        if (data !== null) {
          if (line !== ".") { data.push(line.replace(/^\.\./, ".")); continue; }
          const mail = { to, text: "", html: "" }, headers = read(Buffer.from(data.join("\r\n"), "latin1").toString("utf8"), mail);
          caught.push({ ...mail, from: words(headers.from ?? ""), subject: words(headers.subject ?? "") });
          data = null; to = [];
          say("250 kept, delivered to nobody");
        } else if (/^(EHLO|HELO|MAIL FROM|RSET|NOOP)/i.test(line)) say("250 ok");
        else if (/^RCPT TO:/i.test(line)) { to.push(/<(.*?)>/.exec(line)?.[1] ?? ""); say("250 ok"); }
        else if (/^DATA/i.test(line)) { data = []; say("354 go on"); }
        else if (/^QUIT/i.test(line)) { say("221 bye"); socket.end(); }
        else say("502 not here");
      }
    });
  });
  const web = http.createServer((req, res) => {
    if (req.method === "DELETE") caught = [];
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" }).end(JSON.stringify(caught, null, 2));
  });
  await Promise.all([[post, smtp], [web, api]].map(([s, port]) => new Promise((ok, no) => s.once("error", no).listen(port, "127.0.0.1", ok))));
  return { mails: () => caught, clear: () => { caught = []; }, close: () => { post.close(); web.close(); } };
}
if (process.argv[1]?.endsWith("mailbox.mjs")) { await mailbox(); console.log("SMTP 1025, read it on http://127.0.0.1:8025"); }
~~~

~~~js account.mjs
import crypto from "node:crypto";
import nodemailer from "nodemailer";

const { SMTP_HOST = "127.0.0.1", SMTP_PORT = "1025", SITE = "https://library.example" } = process.env;
const post = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: false, ignoreTLS: true });

const users = new Map(), tokens = new Map();
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex");
const safe = (s) => s.replace(/[&<>"']/g, (c) => $__bt&#$__{c.charCodeAt(0)};$__bt);
const scrypt = (password, salt) => crypto.scryptSync(password, salt, 32);

export function addUser(email, name, password) {
  const salt = crypto.randomBytes(16);
  users.set(email, { name, salt, key: scrypt(password, salt) });
}
export function login(email, password) {
  const u = users.get(email);
  return Boolean(u) && crypto.timingSafeEqual(u.key, scrypt(password, u.salt));
}
export async function forgot(email, now = Date.now()) {
  const u = users.get(email);
  if (!u) return;                       // the caller says the same words either way
  const token = crypto.randomBytes(24).toString("base64url");
  tokens.set(hash(token), { email, until: now + 30 * 60_000 });
  const link = $__bt$__{SITE}/reset?token=$__{token}$__bt;
  await post.sendMail({
    from: '"مكتبة الحي" <hello@library.example>', to: email, subject: "تغيير كلمة السر",
    text: $__btأهلًا $__{u.name}\nافتح اللينك ده خلال نص ساعة:\n$__{link}$__bt,
    html: $__bt<div dir="rtl" lang="ar"><p>أهلًا $__{safe(u.name)}</p><p><a href="$__{link}">غيّر كلمة السر</a></p><p>اللينك شغال نص ساعة.</p></div>$__bt,
  });
}
export function reset(token, password, now = Date.now()) {
  if (!password.trim()) return false;   // an empty box must not become the password, or burn the link
  const key = hash(token), t = tokens.get(key);
  tokens.delete(key);                   // one use, even a late one
  if (!t || now > t.until) return false;
  for (const [k, other] of tokens) if (other.email === t.email) tokens.delete(k);   // older mails die too
  addUser(t.email, users.get(t.email).name, password);
  return true;
}
~~~

~~~js account.test.mjs
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { mailbox } from "./mailbox.mjs";
import { addUser, login, forgot, reset } from "./account.mjs";

let box;
before(async () => { box = await mailbox(); });
after(() => box.close());
beforeEach(() => { box.clear(); addUser("mona@example.com", 'منى <script>alert("x")</script>', "old-one"); });

const token = (mail) => new URL(/https:\/\/\S+/.exec(mail.text)[0]).searchParams.get("token");

test("the mail is right: who, subject, direction, link", async () => {
  await forgot("mona@example.com");
  const [mail, ...more] = box.mails();
  assert.equal(more.length, 0);
  assert.deepEqual(mail.to, ["mona@example.com"]);
  assert.equal(mail.subject, "تغيير كلمة السر");
  assert.match(mail.html, /<div dir="rtl"/);
  assert.ok(mail.html.includes($__bthttps://library.example/reset?token=$__{token(mail)}"$__bt));
});
test("a name cannot put code in the mail", async () => {
  await forgot("mona@example.com");
  assert.ok(!box.mails()[0].html.includes("<script>"));
  assert.ok(box.mails()[0].html.includes("&#60;script&#62;"));
});
test("the link in the mail really changes the password, once", async () => {
  await forgot("mona@example.com");
  const t = token(box.mails()[0]);
  assert.equal(reset(t, ""), false);
  assert.equal(reset(t, "new-one"), true);
  assert.deepEqual([login("mona@example.com", "old-one"), login("mona@example.com", "new-one")], [false, true]);
  assert.equal(reset(t, "again"), false);
});
test("changing it kills the other mail that was waiting", async () => {
  await forgot("mona@example.com");
  await forgot("mona@example.com");
  const [first, second] = box.mails().map(token);
  assert.equal(reset(second, "new-one"), true);
  assert.equal(reset(first, "thief"), false);
});
test("after half an hour the link is dead", async () => {
  await forgot("mona@example.com", 0);
  assert.equal(reset(token(box.mails()[0]), "late", 31 * 60_000), false);
  assert.equal(login("mona@example.com", "old-one"), true);
});
test("a stranger gets no mail", async () => {
  await forgot("nobody@example.com");
  assert.deepEqual(box.mails(), []);
});
~~~

~~~js show.mjs
import { mailbox } from "./mailbox.mjs";
import { addUser, forgot } from "./account.mjs";

const box = await mailbox();
addUser("mona@example.com", "منى <b>", "old-one");
await forgot("mona@example.com");
console.log(JSON.stringify(box.mails(), null, 2));
process.exit();
~~~

## إزاي شغال

**الإيميل محادثة بالسطور.** العميل بيقول [[EHLO]] و [[MAIL FROM]] و [[RCPT TO]] و [[DATA]]، والسيرفر بيرد على كل واحدة برقم: [[250]] تمام، و [[354]] ابعت الرسالة. الرسالة بتخلص بسطر فيه نقطة لوحدها. عشان كده لو سطر في الرسالة بيبدأ بنقطة، العميل بيزوّد نقطة، وإحنا بنشيلها ([[replace(/^\.\./, ".")]]).

**العربي بيسافر متشفّر.** نص الرسالة بييجي [[quoted-printable]] أو [[base64]]، والعنوان بييجي [[=?UTF-8?…?=]]. دوال [[decode]] و [[words]] بترجّعهم حروف. من غيرها الاختبار كان هيقارن بـ [[=D8=AA=D8=BA]].

**في [[account.mjs]]:**

- بنخزّن [[hash(token)]] مش الـ token: اللي يقرا قاعدة البيانات ميعرفش يغيّر كلمة سر حد.
- [[tokens.delete(key)]] قبل فحص الوقت: اللينك بيشتغل مرة، حتى لو جه متأخر وفشل. خانة فاضية بس هي اللي مبتحرقوش: من غير السطر ده [[reset(token, "")]] كانت بترجّع [[true]]، والحساب يفتح من غير كلمة سر.
- بعد التغيير بنموّت كل لينكات نفس الإيميل. أول نسخة مكانتش بتعمل كده: طلبت إيميلين، واستخدمت واحد، والتاني فضل شغال نص ساعة.
- إيميل مش موجود: مفيش رسالة، والصفحة تقول نفس الكلام في الحالتين، عشان محدش يعرف مين مشترك. **بس الوقت بيفضح:** قسنا [[forgot]]، الإيميل الموجود أخد ٨ مللي (بتستنى الإرسال) والغريب صفر. في الصفحة رد على الزائر الأول، وابعت بعدها من غير ما يستنى: [[forgot(email).catch(log)]] (و [[log]] بتكتب الخطأ عندك).
- [[now]] داخلة كـ parameter، فبنختبر «بعد نص ساعة» من غير ما نستنى.

**جاهز بدل ما تكتبه؟** [[Mailpit]] نفس الفكرة ومعاه صفحة تتفرج منها، وبيرد على [[GET /api/v1/messages]] (من وثائقه، ومجرّبناهوش هنا). استخدمه في الشغل. كتبناه بإيدنا عشان تشوف إن مفيش سحر، وعشان يشتغل من غير Docker.

**الغلط الشائع:** تعمل mock لدالة الإرسال نفسها ([[sendMail = () => true]]). ده بيثبت إنك ندهت الدالة، ومش بيشوف العنوان الغلط ولا اللينك المكسور ولا الاسم اللي فيه كود.` },
        { lvl: 'متوسط', t: R`[[matrix.mjs]]: كل رسالة مهمة، على كل شاشة، في الوضعين`, what: R`جدول بيجاوب سؤال واحد: الزائر **شايف** الرسالة دي؟ لكل رسالة مهمة، على ٣ مقاسات، فاتح وغامق، ومن المكان اللي هو واقف فيه. من درس «toBeVisible مش معناه باين».`, done: R`صفحة طلب فيها عيبين مختلفين: واحد في الغامق بس، وواحد على الموبايل بس. الجدول وراهم في ٥ خانات، وبعد التصليح ١٨ من ١٨.`, sol: R`## شكله

~~~text node matrix.mjs
                phone light   phone dark    tablet light  tablet dark   laptop light  laptop dark   
address saved   seen          NOT SEEN      seen          NOT SEEN      seen          NOT SEEN      
phone is short  NOT SEEN      NOT SEEN      seen          seen          seen          seen          
the total       seen          seen          seen          seen          seen          seen          
5 to fix
exit 1
~~~

اقراه كصورة: **عمود** غامق كله = لون. و **خانتين** تحت الموبايل = مكان. شكل الجدول بيقولك نوع العيب قبل ما تفتح CSS.

## الكود

~~~text الملفات
matrix.mjs              الأداة
seen.mjs                من الدرس زي ما هو
messages.mjs            الرسايل، وإزاي نخلّي كل واحدة تظهر
pages/checkout.html     الصفحة
~~~

التسطيب: [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~js matrix.mjs
// node matrix.mjs: is every message really seen, on every screen and theme, from where the visitor stands?
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { page_, messages } from "./messages.mjs";
import { seen } from "./seen.mjs";

const screens = { phone: { width: 360, height: 560 }, tablet: { width: 768, height: 700 }, laptop: { width: 1280, height: 720 } };
const themes = ["light", "dark"];
const url = pathToFileURL(process.argv[2] ?? page_).href;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
let bad = 0;
console.log("".padEnd(16) + Object.keys(screens).flatMap((s) => themes.map((t) => $__bt$__{s} $__{t}$__bt.padEnd(14))).join(""));
for (const { name, find, make } of messages) {
  let line = name.padEnd(16);
  for (const size of Object.values(screens)) for (const colorScheme of themes) {
    await page.setViewportSize(size);
    await page.emulateMedia({ colorScheme });
    await page.goto(url);
    await make(page);
    const message = page.locator(find);
    const there = await message.waitFor({ timeout: 1000 }).then(() => true, () => false);
    const result = !there ? "never came" : await seen(message) ? "seen" : "NOT SEEN";
    if (result !== "seen") bad++;
    line += result.padEnd(14);
  }
  console.log(line);
}
await browser.close();
console.log(bad ? $__bt$__{bad} to fix$__bt : "every message is seen everywhere");
process.exitCode = bad ? 1 : 0;
~~~

~~~js seen.mjs
// does the visitor see it right now? hide it for a moment: if no pixel changes, nobody was seeing it
export async function seen(locator) {
  const page = locator.page();
  const el = await locator.elementHandle();
  const shot = () => page.screenshot({ animations: "disabled" });
  const before = await shot();
  const old = await el.evaluate((e) => { const v = e.style.visibility; e.style.visibility = "hidden"; return v; });
  const without = await shot();
  await el.evaluate((e, v) => { e.style.visibility = v; }, old);
  return !before.equals(without);
}
~~~

~~~js messages.mjs
// every message the visitor must not miss: how to make it appear, and where it is
export const page_ = "pages/checkout.html";
export const messages = [
  { name: "address saved", find: "#saved", make: async (page) => { await page.locator("#address").fill("شارع ٩"); await page.keyboard.press("Tab"); } },
  { name: "phone is short", find: "#phone-error", make: async (page) => { await page.locator("#phone").fill("0100"); await page.locator("#check").click(); } },
  { name: "the total", find: ".bar", make: async () => {} },
];
~~~

~~~html pages/checkout.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>إتمام الطلب</title>
<style>
  :root { color-scheme: light dark; --page: #fff; --ink: #1c1917; }
  @media (prefers-color-scheme: dark) { :root { --page: #1c1917; --ink: #fafaf9; } }
  body { margin: 0; font: 16px/24px system-ui; background: var(--page); color: var(--ink); }
  main { padding: 16px; max-width: 640px; margin: auto; }
  .field { height: 96px; }
  .bar { position: fixed; inset: auto 0 0; padding: 12px 16px; background: #0f766e; color: #fff; }
  @media (min-width: 900px) { .bar { position: static; } }
  #phone-error { color: #b91c1c; }
  #saved { color: #1c1917; }
</style>
</head>
<body>
<main>
  <h1>إتمام الطلب</h1>
  <p id="saved" role="status" hidden>العنوان اتحفظ</p>
  <div class="field"><label>الاسم <input></label></div>
  <div class="field"><label>العنوان <input id="address"></label></div>
  <div class="field"><label>علامة مميزة <input></label></div>
  <div class="field"><label>الموبايل <input id="phone"></label></div>
  <button id="check">راجع البيانات</button>
  <p id="phone-error" role="alert" hidden>الموبايل ناقص</p>
</main>
<div class="bar">الإجمالي 240 جنيه</div>
<script>
  address.onchange = () => { saved.hidden = false; };
  check.onclick = () => { document.querySelector("#phone-error").hidden = phone.value.length === 11; };
</script>
</body>
</html>
~~~

## العيبين

- **«العنوان اتحفظ»** لونها [[#1c1917]] مكتوب بإيد، وده نفس لون الخلفية الغامقة. التصليح: امسح السطر، فتاخد [[var(--ink)]].
- **«الموبايل ناقص»** آخر حاجة في الصفحة، وعلى الموبايل فيه شريط الإجمالي [[fixed]] تحت بيغطيها. التصليح حاجتين: مساحة فاضية قد الشريط ([[padding-bottom: 96px]] في سطر [[main]]، بعد [[padding: 16px]])، والرسالة تيجي لنص الشاشة أول ما تظهر:

~~~js checkout.html (بعد التصليح)
  check.onclick = () => {
    const error = document.querySelector("#phone-error");
    error.hidden = phone.value.length === 11;
    error.scrollIntoView({ block: "center" });
  };
~~~

~~~text node matrix.mjs (بعد التصليح)
                phone light   phone dark    tablet light  tablet dark   laptop light  laptop dark   
address saved   seen          seen          seen          seen          seen          seen          
phone is short  seen          seen          seen          seen          seen          seen          
the total       seen          seen          seen          seen          seen          seen          
every message is seen everywhere
exit 0
~~~

## ليه كده

- [[messages.mjs]] لوحده: بكرة رسالة جديدة = سطر، ومحدش بيلمس الأداة.
- [[never came]] غير [[NOT SEEN]]: الأولى معناها إن [[make]] معملتش شغلها أو الكود بايظ، والتانية الرسالة موجودة ومستخبية.
- [[goto]] لكل خانة: صفحة نضيفة، ورسالة ظهرت في مقاس متأثّرش على اللي بعده.

الأداة بتقول «فيه بكسل باين»، مش «مقروءة كويس»: نص رسالة باين من ورا الشريط هيتكتب [[seen]].

**الغلط الشائع:** تجرّب المقاسات كلها على رسالة ظهرت مرة واحدة ([[setViewportSize]] من غير [[goto]] و [[make]]). ساعتها بتقيس الرسالة من غير الـ scroll اللي المستخدم عمله.` },
        { lvl: 'كبير', t: R`[[patterns]]: من صورة الإيصال لحد الملف المفتوح`, what: R`متجر باترونات بيقبل تحويل: الزبونة ترفع صورة الإيصال، والموظف يشوفها ويوافق أو يرفض بسبب، والباترون يتفتح. والمهم الاختبارات: رحلة فيها شخصين في متصفحين، ومحاولات غش، وتنضيف بيتأكد إنه نضّف. من القسم كله.`, done: R`٥ رحلات خضرا في أقل من ربع دقيقة، وبعدها [[left.mjs]] بيقول [[rows: 0, files: 0]]. ولما شلنا سطر الـ index، رحلة الرفع المتزامن وقعت.`, ext: R`زوّد دور تالت (مدير بيشوف مين وافق على إيه وإمتى)، وخلّي «موافقة» تبعت إيميل على [[mailbox.mjs]]، واختبر اللينك اللي فيه. وللـ portfolio: ازرع ٥ عيوب زي [[breaks.mjs]] في درس الدفع، وحط الجدول في الـ README.`, sol: R`## شكله

~~~text npx playwright test
  ok 1 tests\race.spec.mjs:4:1 › two slow uploads at the same moment are one order (1.7s)
[WebServer] POST /orders ECONNRESET
  ok 2 tests\race.spec.mjs:16:1 › a buyer who leaves in the middle of an upload does not close the shop (1.6s)
  ok 3 tests\receipt.spec.mjs:3:1 › from the receipt to the pattern (2.7s)
  ok 4 tests\receipt.spec.mjs:29:1 › refused, with a reason, then a second try (2.5s)
  ok 5 tests\receipt.spec.mjs:43:1 › what must be refused (2.5s)

  5 passed (12.7s)
~~~

~~~text node left.mjs test-data
rows: 0, files: 0
~~~

~~~text اللي الموظف شايفه (من ariaSnapshot)
- heading "إيصالات للمراجعة: 1" [level=1]
- article "رضوى 1798124889673":
  - heading "رضوى 1798124889673" [level=2]
  - img "إيصال رضوى 1798124889673"
  - text: السبب لو رفض
  - textbox "السبب لو رفض"
  - button "موافقة"
  - button "رفض"
~~~

## الملفات

~~~text
app.mjs                  المتجر كله: صفحات، ورفع، ومراجعة
playwright.config.mjs
tests/
  people.mjs             متصفح لكل شخص، وتنضيف وراه
  receipt.spec.mjs       الرحلات
  race.spec.mjs          رفعتين في نفس اللحظة، ورفعة اتقطعت في النص
left.mjs                 عد اللي اتساب
~~~

التسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]].

~~~js app.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const { PORT = "4360", DATA = "data", CLERK_KEY = "lab-clerk" } = process.env;
fs.mkdirSync(path.join(DATA, "receipts"), { recursive: true });
const db = new DatabaseSync(path.join(DATA, "shop.db"));
db.exec("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, who TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'waiting', why TEXT)");
db.exec("CREATE UNIQUE INDEX IF NOT EXISTS one_open_order ON orders (who) WHERE status <> 'refused'");

const MAX = 300 * 1024;
const kinds = { png: [0x89, 0x50, 0x4e, 0x47], jpg: [0xff, 0xd8, 0xff] };   // the first bytes, not the file name
const kindOf = (bytes) => Object.keys(kinds).find((k) => kinds[k].every((b, i) => bytes[i] === b));

const sessions = new Map();
const text = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => $__bt&#$__{c.charCodeAt(0)};$__bt);
const page = (res, code, body) => res.writeHead(code, { "content-type": "text/html; charset=utf-8" })
  .end($__bt<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>باترونات</title></head><body>$__{body}</body></html>$__bt);
const go = (res, to, headers = {}) => res.writeHead(303, { location: to, ...headers }).end();
async function read(req, max) {
  const parts = []; let size = 0;
  for await (const c of req) { size += c.length; if (size <= max) parts.push(c); }   // keep reading, stop keeping
  return size > max ? null : Buffer.concat(parts);
}
const form = async (req) => new URLSearchParams((await read(req, 4096))?.toString() ?? "");

const upload = $__bt<label>صورة الإيصال <input type="file" id="receipt" disabled></label><p role="status">بنجهّز الصفحة</p><script type="module">
  const input = document.querySelector("#receipt"), say = (t) => { document.querySelector("[role=status]").textContent = t; };
  input.onchange = async () => {
    say("بيترفع…");
    try {
      const r = await fetch("/orders", { method: "POST", body: input.files[0] });
      if (r.status === 201) location.reload(); else say(await r.text());
    } catch { say("مفيش اتصال، الإيصال متبعتش"); }
  };
  input.disabled = false; say("اختار صورة الإيصال");
</script>$__bt;

async function handle(req, res) {
  const { pathname } = new URL(req.url, "http://x"), at = $__bt$__{req.method} $__{pathname}$__bt;
  const me = sessions.get(/sid=([\w-]+)/.exec(req.headers.cookie ?? "")?.[1]);

  if (at === "POST /login") {
    const f = await form(req), name = f.get("name")?.trim(), sid = crypto.randomUUID();
    if (!name) return page(res, 400, "<p>الاسم مطلوب</p>");
    sessions.set(sid, { name, clerk: f.get("key") === CLERK_KEY });
    return go(res, "/", { "set-cookie": $__btsid=$__{sid}; HttpOnly; SameSite=Lax; Path=/$__bt });
  }
  if (!me) return page(res, pathname === "/" ? 200 : 401, $__bt<form method="post" action="/login"><label>اسمك <input name="name"></label> <label>مفتاح الموظف <input name="key" type="password"></label> <button>ادخل</button></form>$__bt);

  const mine = db.prepare("SELECT * FROM orders WHERE who = ? ORDER BY rowid DESC").get(me.name);
  if (at === "GET /" && !me.clerk) {
    const states = {
      waiting: $__bt<h1>الإيصال بيتراجع</h1>$__bt,
      approved: $__bt<h1>اتفتحلك الباترون</h1><a href="/pattern">افتحه</a>$__bt,
      refused: $__bt<h1>الإيصال اترفض</h1><p>$__{text(mine?.why)}</p>$__{upload}$__bt,
    };
    return page(res, 200, states[mine?.status] ?? $__bt<h1>باترون شنطة قماش</h1><p>حوّل ٦٥ جنيه وارفع الإيصال</p>$__{upload}$__bt);
  }
  if (at === "POST /orders" && !me.clerk) {
    if (mine && mine.status !== "refused") return res.writeHead(409).end("عندك إيصال بيتراجع");
    const bytes = await read(req, MAX);
    if (!bytes) return res.writeHead(413).end("الصورة أكبر من 300 كيلو");
    const kind = kindOf(bytes);
    if (!kind) return res.writeHead(415).end("ارفع صورة PNG أو JPG");
    const id = crypto.randomUUID();
    const file = path.join(DATA, "receipts", id);
    fs.writeFileSync(file, bytes);                                       // the picture first: an order without one cannot be reviewed
    const { changes } = db.prepare("INSERT OR IGNORE INTO orders (id, who) VALUES (?, ?)").run(id, me.name);
    if (!changes) {                                                      // two uploads raced: the index let one in
      fs.rmSync(file);
      return res.writeHead(409).end("عندك إيصال بيتراجع");
    }
    return res.writeHead(201).end();
  }
  if (at === "GET /pattern") {
    const ok = db.prepare("SELECT 1 FROM orders WHERE who = ? AND status = 'approved'").get(me.name);
    return ok ? page(res, 200, "<h1>الباترون: ٤ قطع قماش</h1>") : page(res, 403, "<h1>مش متاح ليك</h1>");
  }

  // from here on: the clerk only
  if (!me.clerk) return page(res, 403, "<h1>للموظف بس</h1>");
  if (at === "GET /") {
    const rows = db.prepare("SELECT id, who FROM orders WHERE status = 'waiting'").all();
    return page(res, 200, $__bt<h1>إيصالات للمراجعة: $__{rows.length}</h1>$__bt + rows.map((o) => $__bt<article aria-label="$__{text(o.who)}"><h2>$__{text(o.who)}</h2>
      <img src="/receipts/$__{o.id}" alt="إيصال $__{text(o.who)}">
      <form method="post" action="/orders/$__{o.id}"><label>السبب لو رفض <input name="why"></label> <button name="to" value="approved">موافقة</button> <button name="to" value="refused">رفض</button></form></article>$__bt).join(""));
  }
  const id = /\/([0-9a-f-]{36})$/.exec(pathname)?.[1];
  if (id && at === $__btGET /receipts/$__{id}$__bt) {
    const file = path.join(DATA, "receipts", id);
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    const bytes = fs.readFileSync(file);
    return res.writeHead(200, { "content-type": kindOf(bytes) === "png" ? "image/png" : "image/jpeg", "x-content-type-options": "nosniff" }).end(bytes);
  }
  if (id && at === $__btPOST /orders/$__{id}$__bt) {
    const f = await form(req), to = f.get("to"), why = f.get("why")?.trim() ?? "";
    if (!["approved", "refused"].includes(to)) return page(res, 400, "<h1>قرار مش معروف</h1>");
    if (to === "refused" && !why) return page(res, 400, "<h1>اكتب سبب الرفض</h1>");
    const { changes } = db.prepare("UPDATE orders SET status = ?, why = ? WHERE id = ? AND status = 'waiting'").run(to, why, id);
    return changes ? go(res, "/") : page(res, 409, "<h1>الطلب ده اتراجع قبل كده</h1>");
  }
  page(res, 404, "<h1>مش موجودة</h1>");
}
// one broken request must not close the shop for everybody
http.createServer((req, res) => handle(req, res).catch((e) => {
  console.error(req.method, req.url, e.code ?? e.message);
  if (res.headersSent) res.destroy(); else res.writeHead(500).end();
})).listen(Number(PORT), "127.0.0.1", () => console.log("patterns shop on " + PORT));
~~~

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 15_000,
  reporter: "list",
  expect: { timeout: 3000 },
  use: { channel: "chrome", baseURL: "http://127.0.0.1:4360" },
  webServer: { command: "node app.mjs", url: "http://127.0.0.1:4360", env: { DATA: "test-data" } },
});
~~~

~~~js tests/people.mjs
import fs from "node:fs";
import path from "node:path";
import { test as base, expect } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";

const run = Date.now(), DATA = "test-data";
export const db = () => new DatabaseSync(path.join(DATA, "shop.db"));

// "person(name)" opens a clean browser for that person. When the test ends, his rows and files go
export const test = base.extend({
  person: async ({ browser, baseURL }, use) => {
    const contexts = [], names = [];
    await use(async (name, key = "") => {
      const context = await browser.newContext({ baseURL }), page = await context.newPage(), full = $__bt$__{name} $__{run}$__bt;
      contexts.push(context); names.push(full);
      await page.goto("/");
      await page.getByLabel("اسمك").fill(full);
      await page.getByLabel("مفتاح الموظف").fill(key);
      await page.getByRole("button", { name: "ادخل" }).click();
      await expect(page.getByRole("heading").first()).toBeVisible();
      return { page, name: full, title: page.getByRole("heading").first() };
    });
    for (const c of contexts) await c.close();
    const d = db();
    for (const who of names) {
      for (const { id } of d.prepare("SELECT id FROM orders WHERE who = ?").all(who)) fs.rmSync(path.join(DATA, "receipts", id), { force: true });
      d.prepare("DELETE FROM orders WHERE who = ?").run(who);
    }
    d.close();
  },
});
export { expect };

// a real picture: a 1x1 PNG
export const picture = { name: "receipt.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64") };
export async function send(page, file) {
  await expect(page.getByRole("status")).toHaveText("اختار صورة الإيصال");
  await page.getByLabel("صورة الإيصال").setInputFiles(file);
}
~~~

~~~js tests/receipt.spec.mjs
import { test, expect, picture, send, db } from "./people.mjs";

test("from the receipt to the pattern", async ({ person }) => {
  const buyer = await person("رضوى"), clerk = await person("موظف", "lab-clerk");

  await test.step("closed before anything", async () => {
    expect((await buyer.page.request.get("/pattern")).status()).toBe(403);
  });
  await test.step("the receipt goes up, and opens nothing by itself", async () => {
    await send(buyer.page, picture);
    await expect(buyer.title).toHaveText("الإيصال بيتراجع");
    expect((await buyer.page.request.get("/pattern")).status()).toBe(403);
  });
  await test.step("the clerk sees the picture, not a broken frame", async () => {
    await clerk.page.reload();
    const card = clerk.page.getByRole("article", { name: buyer.name });
    const img = card.getByRole("img");
    await expect.poll(() => img.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
    await card.getByRole("button", { name: "موافقة" }).click();
    await expect(clerk.page.getByRole("article", { name: buyer.name })).toHaveCount(0);
  });
  await test.step("the buyer opens it", async () => {
    await buyer.page.reload();
    await buyer.page.getByRole("link", { name: "افتحه" }).click();
    await expect(buyer.title).toHaveText("الباترون: ٤ قطع قماش");
  });
});

test("refused, with a reason, then a second try", async ({ person }) => {
  const buyer = await person("جنى"), clerk = await person("موظف", "lab-clerk");
  await send(buyer.page, picture);
  await expect(buyer.title).toHaveText("الإيصال بيتراجع");
  await clerk.page.reload();
  const card = clerk.page.getByRole("article", { name: buyer.name });
  await card.getByLabel("السبب لو رفض").fill("المبلغ ناقص");
  await card.getByRole("button", { name: "رفض" }).click();
  await buyer.page.reload();
  await expect(buyer.page.getByText("المبلغ ناقص")).toBeVisible();
  await send(buyer.page, picture);
  await expect(buyer.title).toHaveText("الإيصال بيتراجع");
});

test("what must be refused", async ({ person }) => {
  const buyer = await person("تامر"), clerk = await person("موظف", "lab-clerk");
  await send(buyer.page, { name: "receipt.png", mimeType: "image/png", buffer: Buffer.from("<script>alert(1)</script>") });
  await expect(buyer.page.getByRole("status")).toHaveText("ارفع صورة PNG أو JPG");
  await buyer.page.getByLabel("صورة الإيصال").setInputFiles({ ...picture, buffer: Buffer.concat([picture.buffer, Buffer.alloc(300 * 1024)]) });
  await expect(buyer.page.getByRole("status")).toHaveText("الصورة أكبر من 300 كيلو");

  await buyer.page.getByLabel("صورة الإيصال").setInputFiles(picture);
  await expect(buyer.title).toHaveText("الإيصال بيتراجع");
  const { id } = db().prepare("SELECT id FROM orders WHERE who = ?").get(buyer.name);
  const as = async (who, path, form) => (await who.page.request.post(path, { form, maxRedirects: 0 })).status();
  expect(await as(buyer, $__bt/orders/$__{id}$__bt, { to: "approved" })).toBe(403);
  expect((await buyer.page.request.get($__bt/receipts/$__{id}$__bt)).status()).toBe(403);
  expect(await as(clerk, $__bt/orders/$__{id}$__bt, { to: "refused" })).toBe(400);
  expect(await as(clerk, $__bt/orders/$__{id}$__bt, { to: "approved" })).toBe(303);
  expect(await as(clerk, $__bt/orders/$__{id}$__bt, { to: "refused", why: "غيّرت رأيي" })).toBe(409);
});
~~~

~~~js tests/race.spec.mjs
import http from "node:http";
import { test, expect, picture } from "./people.mjs";

test("two slow uploads at the same moment are one order", async ({ person, baseURL }) => {
  const buyer = await person("شهد");
  const cookie = (await buyer.page.context().cookies()).map((c) => $__bt$__{c.name}=$__{c.value}$__bt).join("; ");
  const up = () => new Promise((ok, no) => {
    const req = http.request(baseURL + "/orders", { method: "POST", headers: { cookie } }, (res) => { res.resume(); ok(res.statusCode); });
    req.on("error", no);
    req.write(picture.buffer.subarray(0, 20));                       // both are inside the server now, half way
    setTimeout(() => req.end(picture.buffer.subarray(20)), 200);
  });
  expect((await Promise.all([up(), up()])).sort()).toEqual([201, 409]);
});

test("a buyer who leaves in the middle of an upload does not close the shop", async ({ person, baseURL }) => {
  const buyer = await person("ندى");
  const cookie = (await buyer.page.context().cookies()).map((c) => $__bt$__{c.name}=$__{c.value}$__bt).join("; ");
  const req = http.request(baseURL + "/orders", { method: "POST", headers: { cookie, "content-length": 5000 } });
  req.on("error", () => {});
  req.write(picture.buffer);
  await buyer.page.waitForTimeout(200);
  req.destroy();                                                     // the phone lost the network
  await buyer.page.waitForTimeout(200);
  await buyer.page.reload();
  await expect(buyer.title).toHaveText("باترون شنطة قماش");
});
~~~

~~~js left.mjs
// node left.mjs <data folder>: did the tests leave anything behind?
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const data = process.argv[2];
const { n } = new DatabaseSync(path.join(data, "shop.db"), { readOnly: true }).prepare("SELECT count(*) AS n FROM orders").get();
const files = fs.readdirSync(path.join(data, "receipts")).length;
console.log($__btrows: $__{n}, files: $__{files}$__bt);
process.exitCode = n || files ? 1 : 0;
~~~

## ترتيب البناء

1. الصفحات والدخول، من غير رفع. الدخول هنا بالاسم والموظف بمفتاح في متغيّر بيئة: معمل، مش نظام دخول.
2. الرفع: الحجم الأول، وبعدين أول بايتات في الملف ([[kindOf]]). اسم الملف ونوعه جايين من المتصفح، يعني المستخدم يقدر يكتبهم زي ما هو عايز.
3. شاشة الموظف.
4. [[people.mjs]]، وبعدها الرحلات واحدة واحدة.

## أهم الحتت

- **[[if (!me.clerk) return …]] سطر واحد وكل اللي تحته للموظف.** أحسن من شرط في كل صفحة: الصفحة الجديدة اللي هتزوّدها بكرة محمية من غير ما تفتكر.
- **[[naturalWidth]]:** عنصر [[<img>]] موجود وباين حتى لو الصورة نفسها مرجعتش. [[naturalWidth]] أكبر من صفر معناها إن المتصفح **فك** الصورة. وبـ [[expect.poll]] عشان التحميل بياخد وقت.
- **[[INSERT OR IGNORE]] والـ unique index:** [[mine]] اتقرت قبل ما الملف يوصل. رفعتين بطيئين مع بعض: الاتنين قروا «مفيش طلب»، والاتنين كتبوا. من غير سطر الـ index:

~~~text npx playwright test race (من غير الـ index، وفولدر بيانات جديد)
  x  1 tests\race.spec.mjs:4:1 › two slow uploads at the same moment are one order (1.7s)
        201,
    -   409,
    +   201,
~~~

  الفحص في الكود لوحده مش كفاية، لأن بينه وبين الكتابة فيه [[await]]. قاعدة البيانات هي اللي بتقول «واحد بس».
- **[[handle(…).catch(…)]]:** طلب اتقطع في نصه بيرمي خطأ جوه [[for await]]. وخطأ محدش مسكه في دالة [[async]] بيقفل Node كله. جرّبنا من غير الـ [[catch]]: زبونة نتها قطع وهي بترفع، والمتجر وقع على **كل** الناس ([[ECONNRESET]]). دلوقتي الطلب ده بس هو اللي بيفشل، وسطره في اللوج.
- **الصورة بتتكتب قبل الصف.** لو العكس والكتابة فشلت، الموظف هيلاقي طلب من غير صورة. وصورة من غير صف مبتضايقش حد.
- **الخانة [[disabled]] لحد ما السكربت يبقى جاهز،** والاختبار بيستنى نفس الكلام اللي الزبونة بتستناه.
- **fixture [[person]]** بتنضّف بعد [[use]]: صفوف وملفات، حتى لو الاختبار وقع.

## غلطات حصلت

أول نسخة من اختبار السباق كانت طلبين [[request.post]] مع بعض، وعدّت **من غير** الـ index: الملف صغير، فالأول كان بيخلص قبل ما التاني يبدأ. اختبار بيعدّي على كود فيه العيب مش اختبار. لما بعتنا نص الملف واستنينا، وقع. وبعدها عدّى تاني غلط، لأن [[test-data]] القديم كان فيه الـ index من تشغيلة قبلها: امسح الفولدر لما تغيّر شكل الجداول.

**الغلط الشائع:** الموظف في الاختبار يوافق بـ [[UPDATE]] على قاعدة البيانات «عشان أسرع». ساعتها محدش جرّب إن الموظف يقدر يشوف الصورة أصلًا.` },
        { lvl: 'فكرة', t: R`[[score.mjs]]: إمتى نقول خلصنا؟`, what: R`بتعيد بناء صفحة قديمة بكود جديد، ولازم تطلع **زيها**. كل ما تبص تلاقي فرق جديد، ومفيش آخر. اعمل عدّاد: صفحات القديم هي المرجع، والجديد بيتقارن بيها بكسل ببكسل، ورقم واحد بيقول فاضل كام. والفرق اللي قررتوا تسيبوه بيتكتب بسببه.`, done: R`الرقم طلع من ٧ لـ ١٣ من ١٥، والاتنين الباقيين مقبولين بسبب مكتوب، وتشغيلتين ورا بعض طلّعوا نفس الرقم.`, ext: R`شغّله في CI، وامنع أي PR ينزّل الرقم. وجرّبه على حاجة مش صور: دالة أسعار قديمة وجديدة على ١٠٠٠ طلب.`, sol: R`## شكله

~~~text node score.mjs (أول يوم)
7 of 15 the same, 0 accepted, 8 open
open: sale@320 (b01602eda1e3), sale@480 (b8f425c9ed05), sale@900 (e4adcada5930), long@320 (91fe5f5aad78), long@480 (ca6990f48175), sale-note@320 (5e49ee5e2bb3), sale-note@480 (1293fb7f2cd2), sale-note@900 (3baaafb86cef)
not done
~~~

~~~text آخر يوم
13 of 15 the same, 2 accepted, 0 open
DONE
~~~

## الكود

~~~text الملفات
page-old.mjs     القديم: المرجع، ومحدش بيلمسه
page-new.mjs     الجديد
cases.json       الحالات
accepted.json    الفروق اللي قبلناها
score.mjs        العدّاد
~~~

التسطيب: [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~js page-old.mjs
// the page as the old site draws it: this is the reference, nobody edits it
export const card = (p) => $__bt<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>$__{p.name}</title><style>
body { margin: 0; font: 16px/24px system-ui; } table { width: 100%; border-collapse: collapse; }
td { padding: 16px; vertical-align: top; } .price { font-weight: 700; text-align: left; } del { color: #78716c; margin-left: 8px; }
</style><table><tr><td>$__{p.name}$__{p.note ? $__bt<br><small>$__{p.note}</small>$__bt : ""}</td><td class="price">$__{p.was ? $__bt<del>$__{p.was}</del>$__bt : ""}$__{p.price} جنيه</td></tr></table></html>$__bt;
~~~

~~~js page-new.mjs (أول يوم)
// the rewrite: flex instead of a table. Our job is to make it draw the same thing
export const card = (p) => $__bt<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>$__{p.name}</title><style>
body { margin: 0; font: 16px/24px system-ui; } .card { display: flex; justify-content: space-between; padding: 16px; }
.price { font-weight: 700; } del { color: #78716c; }
</style><div class="card"><div>$__{p.name}$__{p.note ? $__bt<br><small>$__{p.note}</small>$__bt : ""}</div><div class="price">$__{p.was ? $__bt<del>$__{p.was}</del>$__bt : ""}$__{p.price} جنيه</div></div></html>$__bt;
~~~

~~~json cases.json
[
  { "id": "plain", "name": "كوب", "price": 45 },
  { "id": "note", "name": "طبق", "price": 80, "note": "ينفع في الميكروويف" },
  { "id": "sale", "name": "برطمان", "price": 60, "was": 75 },
  { "id": "long", "name": "طقم فناجين قهوة تركي ست قطع بالأطباق وصينية خشب", "price": 320 },
  { "id": "sale-note", "name": "فازة", "price": 150, "was": 190, "note": "آخر قطعتين" }
]
~~~

~~~js score.mjs
// node score.mjs: how many cases does the rewrite draw exactly like the reference? One number, the same every run
import fs from "node:fs";
import crypto from "node:crypto";
import { chromium } from "@playwright/test";
import { card as oldCard } from "./page-old.mjs";
import { card as newCard } from "./page-new.mjs";

const TARGET = 1;   // decided before the work: every case matches, or is accepted by name with a reason
const cases = JSON.parse(fs.readFileSync("cases.json", "utf8"));
const accepted = JSON.parse(fs.readFileSync("accepted.json", "utf8"));
const widths = [320, 480, 900];
const print = (picture) => crypto.createHash("sha256").update(picture).digest("hex").slice(0, 12);

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const draw = async (html, width) => {
  await page.setViewportSize({ width, height: 160 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot();
};
fs.rmSync("diff", { recursive: true, force: true });
fs.mkdirSync("diff");
let same = 0, known = 0, total = 0;
const open = [], used = new Set();
for (const c of cases) for (const width of widths) {
  total++;
  const id = $__bt$__{c.id}@$__{width}$__bt, want = await draw(oldCard(c), width), got = await draw(newCard(c), width);
  if (want.equals(got)) { same++; continue; }
  const deal = accepted[id];   // we accepted this one picture, not whatever comes later
  if (deal?.why?.length >= 15 && deal.picture === print(got)) { known++; used.add(id); continue; }
  open.push($__bt$__{id} ($__{print(got)})$__bt);
  fs.writeFileSync($__btdiff/$__{id}-want.png$__bt, want);
  fs.writeFileSync($__btdiff/$__{id}-got.png$__bt, got);
}
await browser.close();
const stale = Object.keys(accepted).filter((id) => !used.has(id));
console.log($__bt$__{same} of $__{total} the same, $__{known} accepted, $__{open.length} open$__bt);
if (open.length) console.log("open:", open.join(", "));
if (stale.length) console.log("accepted for nothing, or without a reason:", stale.join(" "));
const done = total > 0 && (same + known) / total >= TARGET && !stale.length;
console.log(done ? "DONE" : "not done");
process.exitCode = done ? 0 : 1;
~~~

[[accepted.json]] بيبدأ [[{}]].

## الطريق من ٧ لـ ١٥

**١. اقرا القايمة، مش الصور.** ٦ من الـ ٨ اسمهم فيه [[sale]]: عيب واحد، مش ستة. المسافة بين السعر القديم والجديد ناقصة: [[margin-left: 8px]] على [[del]]. الرقم بقى ١٣.

**٢. الاتنين الباقيين:** افتح [[diff/long@320-want.png]] وجنبها [[-got.png]]. القديم كاسر السعر على سطرين («320» وتحتها «جنيه»)، عند ٤٨٠ كمان والمكان واسع. الجدول هو اللي عمل كده.

نقلّد العيب؟ ده قرار مش كود. سألنا صاحب المتجر: السعر في سطر أحسن. فزوّدنا [[white-space: nowrap]]، وكتبنا القرار:

~~~json accepted.json
{
  "long@320": {
    "why": "the old table broke the price over two lines, the shop agreed to one line",
    "picture": "b8a3e604e5cc"
  },
  "long@480": {
    "why": "the old table broke the price over two lines, the shop agreed to one line",
    "picture": "ca6990f48175"
  }
}
~~~

~~~js page-new.mjs (آخر يوم)
// the rewrite: flex instead of a table. Our job is to make it draw the same thing
export const card = (p) => $__bt<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>$__{p.name}</title><style>
body { margin: 0; font: 16px/24px system-ui; } .card { display: flex; justify-content: space-between; padding: 16px; }
.price { font-weight: 700; white-space: nowrap; } del { color: #78716c; margin-left: 8px; }
</style><div class="card"><div>$__{p.name}$__{p.note ? $__bt<br><small>$__{p.note}</small>$__bt : ""}</div><div class="price">$__{p.was ? $__bt<del>$__{p.was}</del>$__bt : ""}$__{p.price} جنيه</div></div></html>$__bt;
~~~

بصمات الصور عندك هتبقى مختلفة، لأن الخطوط بتترسم بشكل مختلف من جهاز لجهاز. خدها من سطر [[open:]].

## ليه التصميم ده

- **خط النهاية متحدد قبل الشغل:** [[TARGET = 1]]، كل حالة زي المرجع أو مقبولة بالاسم. لو حددته بعد ما تتعب، هتحدده مكان ما وقفت.
- **القبول لصورة بعينها، مش لحالة.** أول نسخة كانت بتقبل الاسم بس. يعني أي كسر جديد في [[long@320]] كان هيستخبى ورا القبول القديم للأبد. لما غيّرنا حجم خط السعر، القبولين وقعوا فورًا:

~~~text بعد font-size: 15px (مختصر)
0 of 15 the same, 0 accepted, 15 open
accepted for nothing, or without a reason: long@320 long@480
not done
~~~

- **الرقم لازم يبقى ثابت:** شغّله مرتين من غير تعديل. لو اختلف، فيه حاجة بتتحرك (ساعة، أو صورة بتتأخر)، والعدّاد مينفعش لحد ما تثبّتها.
- **الحالات من الحقيقة:** أطول اسم عندك، والخصم، والملاحظة. حالة واحدة سهلة ×٣ مقاسات كانت هتقول ٣ من ٣ في أول ساعة.

**الغلط الشائع:** تصلّح «اللي شكله غلط» بالعين. كل تصليح حقيقي، والإحساس دايمًا إن فاضل شوية. العدّاد بيقولك فاضل كام، وبيقولك لو تصليح النهارده كسر حاجة امبارح كانت سليمة.` },
      ],
      items: [
        {
          cmd: "اضغط بالاسم مش بالمكان",
          title: R`صف واحد زاد في الصفحة، واختبار زرار سليم وقع`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`بتلاقي العنصر بدوره واسمه، وده الحل اللي هنوصله` }, { to: "quality/الضغطة راحت لعنصر تاني", why: R`إزاي تعرف مين اللي أخد الضغطة` }],
          learn: R`تختار عنوان للعنصر بيستحمل تغيير الصفحة، وتفرّق بين «مش لاقيه» و «دوست على حاجة تانية»، وتحسب المكان بدل ما تكتبه لما يكون مفيش اسم.`,
          out: R`جدول من ٥ طرق × ٦ نسخ من نفس الصفحة: الإحداثيات داست غلط مرتين، والاسم والـ [[data-testid]] عمرهم ما داسوا غلط.`,
          desc: R`زوّدنا صف «يوم الإجازة» في صفحة الإعدادات. بعدها بدقيقة اختبار زرار «وقّف الاستقبال» وقع. الزرار محدش لمسه، ولو دوست عليه بإيدك شغال.

الاختبار كان مكتوب بالمكان: «دوس على النقطة 74 و 222». الصفحة نزلت سطر، والنقطة فضلت مكانها.`,
          example: R`// قبل
await page.mouse.click(74, 222);
// بعد
await page.getByRole("button", { name: "وقّف الاستقبال" }).click();`,
          lines: [
            R`بيدوس على نقطة في الشاشة، أيًا كان اللي فيها. مفيش حاجة في السطر بتقول احنا عايزين مين.`,
            R`بيدوّر على زرار اسمه كده، وبعدين يحسب مكانه بنفسه. لو الصفحة اتحركت، المكان بيتحسب من جديد.`,
          ],
          try: R`دوّر في اختباراتك على [[mouse.click(]] و [[nth-child]] و [[nth(]]. لكل واحد اسأل: لو زوّدت صف فوق، هيدوس على مين؟`,
          flag: "script",
          deep: {
            why: R`اختبار بيقع من غير سبب بيعلّم الفريق يتجاهل الأحمر. والأسوأ إنه ممكن **ميقعش**: لو اللي نزل مكان الزرار زرار تاني، الاختبار هيدوس عليه ويكمّل.`,
            how: R`أي عنوان لعنصر بيعتمد على حاجة في الصفحة. الإحداثيات بتعتمد على **كل** اللي فوق العنصر. المسار ([[details:nth-of-type(2) > .row > button]]) بيعتمد على الترتيب والتغليف. الـ class بيعتمد على اسم بيختاره اللي بيصمّم. والدور والاسم بيعتمدوا على الكلام اللي المستخدم بيقراه، وده آخر حاجة بتتغيّر من غير قصد.

ولما الاسم يتغيّر بجد، الاختبار بيقع بـ «مش لاقيه». ده وقوع صادق: فعلًا فيه حاجة اتغيّرت قدام المستخدم.`,
            when: R`كل اختبار بيدوس على حاجة. وأول ما تسجّل اختبار بأداة تسجيل، بص على العناوين اللي كتبتها قبل ما تحفظه.`,
            mistakes: R`تحدّث الرقم من 222 لـ 266 وتمشي: هيقع تاني مع الصف الجاي. تكتب [[.first()]] عشان تسكّت رسالة «فيه اتنين». وتحكم إن «الزرار بايظ» من الاختبار بس، من غير ما تفتح الصفحة وتدوس بإيدك.`
          },
          teach: R`## الصفحة

شاشة إعدادات مخبز، فيها قسمين بيتطووا ([[<details>]]، والعنوان اللي بتدوس عليه اسمه [[<summary>]]):

~~~html panel.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>إعدادات المخبز</title>
<style>
  body { margin: 0; font: 16px/24px system-ui; }
  main { width: 400px; padding: 16px; }
  summary { height: 40px; line-height: 40px; background: #e2e8f0; padding: 0 12px; margin-bottom: 8px; }
  .row { display: flex; justify-content: space-between; align-items: center; height: 44px; padding: 0 12px; }
</style>
</head>
<body>
<main>
  <details open>
    <summary>المواعيد</summary>
    <div class="row"><label for="from">بنفتح الساعة</label> <input id="from" type="time" value="07:30"></div>
    <div class="row"><label for="to">بنقفل الساعة</label> <input id="to" type="time" value="22:00"></div>
  </details>
  <details open>
    <summary>الطلبات</summary>
    <div class="row"><span>طلبات أونلاين</span> <button class="btn" data-testid="stop" onclick="stopOrders()">وقّف الاستقبال</button></div>
  </details>
  <p role="status">المخبز بيستقبل طلبات</p>
</main>
<script>
  function stopOrders() {
    document.querySelector("[role=status]").textContent = "الاستقبال واقف";
  }
</script>
</body>
</html>
~~~

النسخة الجديدة [[panel-new.html]] هي نفس الملف، وزيادة سطر واحد في آخر قسم «المواعيد»:

~~~html panel-new.html (السطر الزيادة)
    <div class="row"><label for="off">يوم الإجازة</label> <select id="off"><option>الجمعة</option></select></div>
~~~

والإعدادات:

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 10_000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500, viewport: { width: 440, height: 480 } },
});
~~~

[[channel: "chrome"]] بيستخدم Chrome اللي عندك. التسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]].

## الاختبار القديم

~~~js tests/old.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test("stop taking orders", async ({ page }) => {
  await page.goto(pathToFileURL(process.env.PAGE ?? "panel.html").href);
  await page.mouse.click(74, 222);
  await expect(page.getByRole("status")).toHaveText("الاستقبال واقف");
});
~~~

[[process.env.PAGE]] عشان نشغّل نفس الاختبار على الصفحتين:

~~~bash
npx playwright test old
PAGE=panel-new.html npx playwright test old
~~~

(في PowerShell: [[$env:PAGE="panel-new.html"; npx playwright test old]].)

~~~text الناتج (مختصر)
  ok 1 tests\old.spec.mjs:4:1 › stop taking orders (638ms)

  x  1 tests\old.spec.mjs:4:1 › stop taking orders (2.2s)
    Expected: "الاستقبال واقف"
    Received: "المخبز بيستقبل طلبات"
~~~

---

## التضييق: الزرار بايظ، ولا الاختبار؟

**١. افتح الصفحة ودوس بإيدك.** الزرار شغال. نص الاحتمالات راح في ٥ ثواني، ومن غير ما تفتح الكود.

**٢. اسأل الصفحة: مين تحت النقطة دي؟ وإيه اللي اتغيّر بعدها؟**

~~~js where.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const [file, x, y] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 440, height: 480 } });
await page.goto(pathToFileURL(file).href);

const state = () => page.evaluate(() => ({
  status: document.querySelector("[role=status]").textContent,
  open: [...document.querySelectorAll("details")].map((d) => d.open),
}));
const hit = await page.evaluate(([x, y]) => {
  const el = document.elementFromPoint(x, y);
  return $__bt$__{el.tagName.toLowerCase()} "$__{el.textContent.trim()}"$__bt;
}, [Number(x), Number(y)]);

console.log("before", await state());
console.log("under the point:", hit);
await page.mouse.click(Number(x), Number(y));
console.log("after ", await state());
await page.screenshot({ path: "after.png" });
await browser.close();
~~~

- [[document.elementFromPoint(x, y)]] بترجّع العنصر اللي فوق في النقطة دي، يعني اللي هياخد الضغطة.
- [[state()]] بتقرا كل حاجة ممكن تتغيّر، مش الحاجة اللي مستنيينها بس.

~~~text node where.mjs panel.html 74 222
before { status: 'المخبز بيستقبل طلبات', open: [ true, true ] }
under the point: button "وقّف الاستقبال"
after  { status: 'الاستقبال واقف', open: [ true, true ] }
~~~

~~~text node where.mjs panel-new.html 74 222
before { status: 'المخبز بيستقبل طلبات', open: [ true, true ] }
under the point: summary "الطلبات"
after  { status: 'المخبز بيستقبل طلبات', open: [ true, false ] }
~~~

**السبب:** الصف الجديد طوله ٤٤ بكسل، فنزّل كل اللي تحته ٤٤. النقطة بقت على **عنوان القسم**، والضغطة طوته، والزرار اختفى جواه.

ولو كنت بصيت على الصورة بعد الضغطة بس ([[after.png]])، كنت هتشوف قسم مقفول ومفيهوش زرار، وتقول «الصف الجديد كسر الصفحة». الصورة صادقة، بس دي صورة اللي الاختبار عمله، مش اللي المستخدم شايفه.

---

## أنهي عنوان بيستحمل؟

بدل ما نتناقش، نقيس. ٥ طرق للوصول لنفس الزرار، على ٦ نسخ من نفس الصفحة: زي ما هي، وبصف فوق، وباسم class جديد، وبـ [[div]] حواليه، وبزرار تاني قبله، وبكلام جديد على الزرار.

~~~js survive.mjs
import fs from "node:fs";
import { chromium } from "@playwright/test";

const html = fs.readFileSync("panel.html", "utf8");
const change = (from, to) => { if (!html.includes(from)) throw new Error("not in the page: " + from); return html.replace(from, to); };

const pages = {
  "today": html,
  "a row above": change("  </details>", '    <div class="row"><label for="off">يوم الإجازة</label> <select id="off"><option>الجمعة</option></select></div>\n  </details>'),
  "class renamed": change('class="btn"', 'class="button-danger"'),
  "a div around": change('<div class="row"><span>طلبات أونلاين', '<div class="card"><div class="row"><span>طلبات أونلاين').replace("</button></div>", "</button></div></div>"),
  "a button before": change("    <summary>الطلبات</summary>", '    <summary>الطلبات</summary>\n    <div class="row"><span>رسالة الترحيب</span> <button class="btn">وقّف الرسالة</button></div>'),
  "text changed": change("وقّف الاستقبال</button>", "اقفل الطلبات</button>"),
};
const ways = {
  "point (74, 222)": (page) => page.mouse.click(74, 222),
  "nth-of-type path": (page) => page.locator("details:nth-of-type(2) > .row:nth-of-type(1) > button").click(),
  ".btn": (page) => page.locator(".btn").first().click(),
  "role + name": (page) => page.getByRole("button", { name: "وقّف الاستقبال" }).click(),
  "test id": (page) => page.getByTestId("stop").click(),
};

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 440, height: 480 } });
page.setDefaultTimeout(700);
const cell = (s) => s.padEnd(17);
console.log(cell("") + Object.keys(pages).map(cell).join(""));
for (const [name, click] of Object.entries(ways)) {
  let line = cell(name);
  for (const source of Object.values(pages)) {
    await page.setContent(source);
    const found = await click(page).then(() => true, () => false);
    const done = await page.getByRole("status").textContent() === "الاستقبال واقف";
    line += cell(done ? "ok" : found ? "WRONG PLACE" : "not found");
  }
  console.log(line);
}
await browser.close();
~~~

- [[change(from, to)]] بترجّع نسخة من الصفحة فيها تعديل واحد. ولو النص مش موجود بتقف، عشان منقيسش على صفحة متغيّرتش وإحنا فاكرينها اتغيّرت.
- [[page.setContent(source)]] بتحط الـ HTML في الصفحة من غير سيرفر.
- بنفرّق بين ٣ نتايج: [[ok]]، و [[not found]] (الضغطة متنفّذتش)، و [[WRONG PLACE]] (اتنفّذت والطلبات موقفتش).

~~~text node survive.mjs
                 today            a row above      class renamed    a div around     a button before  text changed     
point (74, 222)  ok               WRONG PLACE      ok               ok               WRONG PLACE      ok               
nth-of-type path ok               ok               ok               not found        WRONG PLACE      ok               
.btn             ok               ok               not found        ok               WRONG PLACE      ok               
role + name      ok               ok               ok               ok               ok               not found        
test id          ok               ok               ok               ok               ok               ok               
~~~

اقرا الجدول بالطريقة دي: **[[not found]] مش وحش، [[WRONG PLACE]] هو الوحش.** الأول بيقول «ملقيتوش» وانت هتروح تشوف. التاني داس على حاجة تانية وكمّل.

| الطريقة | امتى |
|---|---|
| الدور والاسم | الأول دايمًا. بيقع لما الكلام يتغيّر، وده تغيير المستخدم شايفه |
| [[data-testid]] | لو الكلام بيتغيّر كتير، أو مترجم لكذا لغة. بيستحمل كل حاجة، بس **مبيقولكش** لو الاسم اختفى أو بقى غلط |
| class أو مسار | لو الصفحة مش بتاعتك ومفيش غيرهم |
| إحداثيات | رسم على [[canvas]] بس، ومحسوبة (تمرين تحت) |

---

## الاختبار الجديد

~~~js tests/panel.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

const section = (page, title) => page.locator("details", { has: page.locator("summary", { hasText: title }) });

test.beforeEach(({ page }) => page.goto(pathToFileURL(process.env.PAGE ?? "panel.html").href));

test("stop taking orders", async ({ page }) => {
  await section(page, "الطلبات").getByRole("button", { name: "وقّف الاستقبال" }).click();
  await expect(page.getByRole("status")).toHaveText("الاستقبال واقف");
});
~~~

[[section]] بتجيب القسم اللي عنوانه كذا، وبندوّر على الزرار **جواه**. لو بكرة قسم تاني بقى فيه زرار بنفس الاسم، الاختبار ده مش هيتلخبط. و [[hasText]] بتطابق جزء من الكلام، فلو عندك «الطلبات» و «الطلبات القديمة» استخدم regex: [[hasText: /^الطلبات$/]].

~~~text npx playwright test panel.spec (على الصفحتين)
  ok 1 tests\panel.spec.mjs:8:1 › stop taking orders (858ms)
  ok 1 tests\panel.spec.mjs:8:1 › stop taking orders (790ms)
~~~

**بدايل مرفوضة:** نغيّر [[222]] لـ [[266]] (يعيش لحد الصف الجاي). ونزوّد انتظار (المشكلة مش وقت). ونمنع حد يزوّد صفوف فوق (الاختبار بقى بيتحكم في التصميم).

---

## نفس الغلطة بشكل تاني: اختبار بيمسح الشاشة

ناس بتكتب «دوس كل ٤٠ بكسل لحد ما تلاقي زرار شغال»:

~~~js sweep.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 440, height: 480 } });
await page.goto(pathToFileURL("panel.html").href);

for (let y = 20; y <= 300; y += 40) {
  await page.mouse.click(74, y);
  const now = await page.evaluate(() => [...document.querySelectorAll("details")].map((d) => (d.open ? "open" : "closed")).join(" "));
  console.log($__bty=$__{y}$__bt.padEnd(6), now, "|", await page.getByRole("status").textContent());
}
await browser.close();
~~~

~~~text node sweep.mjs
y=20   closed open | المخبز بيستقبل طلبات
y=60   closed open | المخبز بيستقبل طلبات
y=100  closed closed | المخبز بيستقبل طلبات
y=140  closed closed | المخبز بيستقبل طلبات
y=180  closed closed | المخبز بيستقبل طلبات
y=220  closed closed | المخبز بيستقبل طلبات
y=260  closed closed | المخبز بيستقبل طلبات
y=300  closed closed | المخبز بيستقبل طلبات
~~~

الضغطة التالتة قفلت آخر قسم، والزرار اختفى **قبل** ما نوصله. النتيجة «مفيش زرار شغال في الصفحة»، وهو موجود وسليم. **كل ضغطة بتغيّر الصفحة اللي الضغطة اللي بعدها هتدوس عليها.** لو عايز تجرّب كل الزراير، هات قايمتهم بالاسم، وابدأ من صفحة جديدة لكل واحد (تاني تمرين).

## ميرجعش تاني

سطر في مراجعة الكود: مفيش رقم جوه [[click(]] إلا لو طالع من حساب. ومعاه أمر واحد: [[grep -rnE "mouse\.click\([0-9]" tests]].`,
          sol: R`الرد السليم لكل سطر واحد من تلاتة: «هيدوس على نفس الزرار» (اسم أو testid)، أو «هيقول مش لاقيه» (مقبول)، أو «هيدوس على غيره» (غيّره النهارده).

اتشغّل على Playwright 1.66 و Chrome 159 و Node 24.22 على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** هنبدّل القسمين: «الطلبات» يبقى فوق و «المواعيد» تحت. كل طريقة من الخمسة هتطلّع إيه: [[ok]] ولا [[WRONG PLACE]] ولا [[not found]]؟ اكتب توقعك وبعدين شغّل.`, done: R`عرفت ليه [[.btn]] عدّت هنا ووقعت في عمود «زرار تاني قبله».`, sol: R`~~~js swap.mjs
import fs from "node:fs";
import { chromium } from "@playwright/test";

const html = fs.readFileSync("panel.html", "utf8");
const [times, orders] = html.match(/ {2}<details open>[\s\S]*?<\/details>\r?\n/g);
const swapped = html.replace(times + orders, orders + times);

const ways = {
  "point (74, 222)": (page) => page.mouse.click(74, 222),
  "nth-of-type path": (page) => page.locator("details:nth-of-type(2) > .row:nth-of-type(1) > button").click(),
  ".btn": (page) => page.locator(".btn").first().click(),
  "role + name": (page) => page.getByRole("button", { name: "وقّف الاستقبال" }).click(),
  "test id": (page) => page.getByTestId("stop").click(),
};
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 440, height: 480 } });
page.setDefaultTimeout(700);
for (const [name, click] of Object.entries(ways)) {
  await page.setContent(swapped);
  const found = await click(page).then(() => true, () => false);
  const done = await page.getByRole("status").textContent() === "الاستقبال واقف";
  console.log(name.padEnd(17), done ? "ok" : found ? "WRONG PLACE" : "not found");
}
await browser.close();
~~~

~~~text node swap.mjs
point (74, 222)   WRONG PLACE
nth-of-type path  not found
.btn              ok
role + name       ok
test id           ok
~~~

- النقطة وقعت على حاجة في «المواعيد».
- المسار بيقول «القسم التاني، أول صف، زرار». القسم التاني بقى المواعيد، وصفوفه فيها [[input]] مش زرار: مش لاقيه.
- [[.btn]] عدّت لأنها الوحيدة في الصفحة، مش لأنها عنوان كويس. أول ما زرار تاني ياخد نفس الـ class قبلها، بتدوس عليه.

الغلطة الشائعة: تستنتج من تجربة واحدة إن [[.btn]] كفاية.` },
            { lvl: 'تطبيق', t: R`**ابني أداة:** [[buttons.mjs <صفحة>]] تجيب كل زراير الصفحة بالاسم، وتدوس كل واحد في صفحة **جديدة**، وتقول مين منهم معملش أي حاجة.`, done: R`الأداة لقت زرار «وقّف الاستقبال» سليم (المسح فوق ملقاهوش)، وعلى صفحة فيها زراير ميتة خرجت بـ 1.`, sol: R`~~~js buttons.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const url = pathToFileURL(process.argv[2]).href;
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const look = () => page.locator("body").ariaSnapshot();

await page.goto(url);
const total = await page.getByRole("button").count();
let dead = 0;
for (let i = 0; i < total; i++) {
  await page.goto(url);
  const button = page.getByRole("button").nth(i);
  const name = (await button.getAttribute("aria-label")) ?? (await button.textContent()).trim();
  const before = await look();
  await button.click();
  const changed = (await look()) !== before;
  if (!changed) dead++;
  console.log(changed ? "ok  " : "DEAD", name || "(no name)");
}
console.log($__bt$__{total} buttons, $__{dead} did nothing$__bt);
await browser.close();
if (!total || dead) process.exitCode = 1;
~~~

~~~text node buttons.mjs panel.html
ok   وقّف الاستقبال
1 buttons, 0 did nothing
~~~

~~~text node buttons.mjs icons-named.html (الصفحة في التمرين الجاي)
DEAD عدّل البيت
ok   امسح البيت
DEAD عدّل الشغل
ok   امسح الشغل
4 buttons, 2 did nothing
~~~

- [[ariaSnapshot()]] وصف نصي للصفحة زي ما قارئ الشاشة شايفها. بنقارنه قبل وبعد.
- [[page.goto(url)]] جوه اللوب: كل زرار بياخد صفحة نضيفة، فمسح «البيت» مبيأثرش على اللي بعده.
- [[!total]]: صفحة مفيهاش ولا زرار بترجّع 1، مش «كله تمام».

حدودها: زرار بيبعت طلب من غير ما يغيّر الصفحة هيتكتب [[DEAD]]. وهي بتدوس بجد على «امسح»، فشغّلها على نسخة تجربة بس.` },
            { lvl: 'تطبيق', t: R`**صلّح الصفحة مش الاختبار:** في [[icons.html]] كل عنوان ليه زرارين فيهم أيقونة [[svg]] من غير كلام. اكتب اختبار بيمسح «الشغل»… بالاسم. مش هتعرف. ليه؟ وإيه اللي يتغيّر؟

~~~html icons.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>العناوين</title></head>
<body>
<ul>
  <li>البيت <button data-do="edit"><svg width="16" height="16"><path d="M2 14 L12 4"/></svg></button>
    <button data-do="delete"><svg width="16" height="16"><path d="M3 3 L13 13"/></svg></button></li>
  <li>الشغل <button data-do="edit"><svg width="16" height="16"><path d="M2 14 L12 4"/></svg></button>
    <button data-do="delete"><svg width="16" height="16"><path d="M3 3 L13 13"/></svg></button></li>
</ul>
<script>
  document.onclick = (e) => { if (e.target.closest("[data-do=delete]")) e.target.closest("li").remove(); };
</script>
</body>
</html>
~~~`, done: R`[[getByRole("button", { name: "امسح الشغل" })]] بقى بيلاقي زرار واحد، والمستخدم اللي بيستخدم قارئ شاشة بقى يسمع اسمه.`, sol: R`~~~html icons-named.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>العناوين</title></head>
<body>
<ul>
  <li>البيت <button data-do="edit" aria-label="عدّل البيت"><svg aria-hidden="true" width="16" height="16"><path d="M2 14 L12 4"/></svg></button>
    <button data-do="delete" aria-label="امسح البيت"><svg aria-hidden="true" width="16" height="16"><path d="M3 3 L13 13"/></svg></button></li>
  <li>الشغل <button data-do="edit" aria-label="عدّل الشغل"><svg aria-hidden="true" width="16" height="16"><path d="M2 14 L12 4"/></svg></button>
    <button data-do="delete" aria-label="امسح الشغل"><svg aria-hidden="true" width="16" height="16"><path d="M3 3 L13 13"/></svg></button></li>
</ul>
<script>
  document.onclick = (e) => { if (e.target.closest("[data-do=delete]")) e.target.closest("li").remove(); };
</script>
</body>
</html>
~~~

~~~js names.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
for (const file of ["icons.html", "icons-named.html"]) {
  await page.goto(pathToFileURL(file).href);
  console.log(file + "\n" + await page.locator("body").ariaSnapshot());
}
await page.getByRole("button", { name: "امسح الشغل" }).click();
console.log("left:", (await page.getByRole("listitem").allTextContents()).map((t) => t.trim()));
await browser.close();
~~~

~~~text node names.mjs
icons.html
- list:
  - listitem:
    - text: البيت
    - button:
      - img
    - button:
      - img
  - listitem:
    - text: الشغل
    - button:
      - img
    - button:
      - img
icons-named.html
- list:
  - listitem:
    - text: البيت
    - button "عدّل البيت"
    - button "امسح البيت"
  - listitem:
    - text: الشغل
    - button "عدّل الشغل"
    - button "امسح الشغل"
left: [ 'البيت' ]
~~~

الزراير من غير اسم: قارئ الشاشة بيقول «زرار، زرار، زرار، زرار». الاختبار مش عارف يلاقيها **لنفس السبب** اللي مستخدم حقيقي مش عارف يستخدمها.

- [[aria-label]] اسم للزرار مش بيبان على الشاشة. وفيه اسم العنوان، عشان «امسح» الأولى تفرق عن التانية.
- [[aria-hidden="true"]] على الأيقونة: زينة، متتقريش.

الغلطة الشائعة: [[page.locator("li").nth(1).locator("button").last()]]. بيعدّي، والصفحة لسه مش صالحة لناس.` },
            { lvl: 'تحدي', t: R`**مفيش أسماء خالص:** قاعة سينما مرسومة على [[canvas]]. الكراسي بكسل مش عناصر، فـ [[getByRole]] مش هيشوفها. اكتب [[clickSeat(page, row, col)]] من غير ولا رقم مكتوب بإيدك، وتفضل شغالة لو حد زوّد سطر إعلان فوق القاعة.

~~~html seats.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>اختار كرسيك</title>
<style>body { font: 16px/24px system-ui; margin: 24px; } canvas { border: 1px solid #94a3b8; }</style>
</head>
<body>
<h1>عرض الخميس</h1>
<canvas id="hall" width="280" height="160"></canvas>
<p role="status">مفيش كرسي متاختار</p>
<script>
  const SIZE = 40, GAP = 10;
  const seatBox = (row, col) => ({ x: GAP + (col - 1) * (SIZE + GAP), y: GAP + (row - 1) * (SIZE + GAP), size: SIZE });

  const hall = document.querySelector("#hall"), pen = hall.getContext("2d");
  let chosen = null;
  function draw() {
    for (let row = 1; row <= 3; row++) for (let col = 1; col <= 5; col++) {
      const b = seatBox(row, col);
      pen.fillStyle = chosen === row + "-" + col ? "#0f766e" : "#cbd5e1";
      pen.fillRect(b.x, b.y, b.size, b.size);
    }
  }
  hall.onclick = (e) => {
    for (let row = 1; row <= 3; row++) for (let col = 1; col <= 5; col++) {
      const b = seatBox(row, col);
      if (e.offsetX < b.x || e.offsetX > b.x + b.size || e.offsetY < b.y || e.offsetY > b.y + b.size) continue;
      chosen = row + "-" + col;
      document.querySelector("[role=status]").textContent = "صف " + row + " كرسي " + col;
    }
    draw();
  };
  draw();
</script>
</body>
</html>
~~~`, done: R`٣ كراسي اتختاروا صح، ونفس الـ ٣ عدّوا بعد ما زوّدت سطر فوق.`, sol: R`~~~js tests/seats.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

async function clickSeat(page, row, col) {
  const box = await page.evaluate(([row, col]) => seatBox(row, col), [row, col]);
  await page.locator("#hall").click({ position: { x: box.x + box.size / 2, y: box.y + box.size / 2 } });
}

for (const [row, col] of [[1, 1], [3, 5], [2, 4]]) {
  test($__btrow $__{row} seat $__{col}$__bt, async ({ page }) => {
    await page.goto(pathToFileURL("seats.html").href);
    if (process.env.BANNER) await page.evaluate(() => document.body.insertAdjacentHTML("afterbegin", "<p>خصم على أول حجز</p>"));
    await clickSeat(page, row, col);
    await expect(page.getByRole("status")).toHaveText($__btصف $__{row} كرسي $__{col}$__bt);
  });
}
~~~

~~~text npx playwright test seats
  ok 1 tests\seats.spec.mjs:10:3 › row 1 seat 1 (906ms)
  ok 2 tests\seats.spec.mjs:10:3 › row 3 seat 5 (412ms)
  ok 3 tests\seats.spec.mjs:10:3 › row 2 seat 4 (269ms)
~~~

~~~text BANNER=1 npx playwright test seats
  ok 1 tests\seats.spec.mjs:10:3 › row 1 seat 1 (792ms)
  ok 2 tests\seats.spec.mjs:10:3 › row 3 seat 5 (461ms)
  ok 3 tests\seats.spec.mjs:10:3 › row 2 seat 4 (364ms)
~~~

(في PowerShell: [[$env:BANNER="1"; npx playwright test seats]]، وبعدها [[Remove-Item Env:BANNER]].)

رقمين محتاجين حساب، وكل واحد جه من صاحبه:

- **مكان الكرسي جوه القاعة:** من [[seatBox]]، نفس الدالة اللي الصفحة بترسم بيها. لو المقاس اتغيّر، الاختبار بيتغيّر معاه.
- **مكان القاعة في الصفحة:** [[click({ position })]] بيحسبها Playwright من ركن العنصر، مش من ركن الشاشة.

الثمن: لو [[seatBox]] نفسها غلط، الرسم والاختبار هيغلطوا مع بعض. فاختبرها لوحدها بأرقام كتبتها انت.

والأحسن للمستخدمين: حط فوق الـ canvas قايمة زراير حقيقية (أو [[<fieldset>]] بـ radio) مخفية بصريًا، يستخدمها اللي مش شايف. ساعتها [[getByRole]] هيشتغل كمان.` },
          ],
          ref: [
            { t: "Playwright: Locators", url: "https://playwright.dev/docs/locators" },
            { t: "Playwright: Best Practices", url: "https://playwright.dev/docs/best-practices" },
            { t: "MDN: Document.elementFromPoint()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/elementFromPoint" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const rows = (n) => [...Array(n)].map((_, i) => ({ name: "row " + i, h: 44 })).concat({ name: "title", h: 40 }, { name: "button", h: 44 });
const at = (list, y) => { for (const r of list) { if (y < r.h) return r.name; y -= r.h; } };
const byName = (list, name) => list.find((r) => r.name === name).name;
console.log("2 rows, y=150:", at(rows(2), 150), "| 3 rows, y=150:", at(rows(3), 150));
console.log("by name:", byName(rows(2), "button"), byName(rows(3), "button"));`, expect: [R`2 rows, y=150: button | 3 rows, y=150: title`, R`by name: button button`] },
          ],
        },
        {
          cmd: "استنى علامة مش مدة",
          title: R`الاختبار رفع الملف، ومحصلش أي حاجة، ومن غير ولا خطأ`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`الـ [[expect]] اللي بيستنى لوحده` }, { to: "js/addEventListener", why: R`يعني إيه حدث، ومين بيسمعه` }],
          learn: R`تختار علامة تثبت إن الصفحة جاهزة فعلًا، وتفرّق بين «لسه مش جاهزة» و «بايظة»، وتعرف إمتى التصليح في الصفحة مش في الاختبار.`,
          out: R`نفس الرفع بـ [[sleep(1000)]]: ملف ضاع لما السيرفر اتأخر. وبالعلامة: ٣ من ٣. والصفحة نفسها اتصلّحت، لأن زائر سريع كان هيضيع ملفه برضه.`,
          desc: R`اختبار بيرفع صورة إيصال. الملف اتحط في الخانة، والصفحة فضلت كاتبة «مستنيين الإيصال». مفيش error لا في الاختبار ولا في الـ Console. ومرة بيعدّي ومرة لأ.

الخانة كانت موجودة وباينة. اللي مكانش موجود هو الكود اللي بيسمعها.`,
          example: R`await page.goto("/?slow=700");
await expect(page.locator("#limit")).toContainText("أقصى حجم");
await page.getByLabel("صورة الإيصال").setInputFiles(receipt);
await expect(page.getByRole("status")).toHaveText("وصل: receipt.png");`,
          lines: [
            R`افتح الصفحة. [[goto]] بيرجع لما الـ HTML والسكربتات يتحمّلوا، مش لما الصفحة تخلص شغلها.`,
            R`العلامة: السطر ده بيتكتب **آخر حاجة** في السكربت، يعني لو باين يبقى كل اللي قبله حصل.`,
            R`دلوقتي الرفع ليه حد يسمعه.`,
            R`والنتيجة برضه علامة: بنستنى الكلام نفسه، مش نص ثانية.`,
          ],
          try: R`افتح صفحة عندك فيها فورم، ومن Network اختار [[Slow 4G]]، واعمل refresh، ودوس على الزرار أول ما يظهر. حصل حاجة؟`,
          flag: "script",
          deep: {
            why: R`الانتظار بمدة بيخسّرك في الاتجاهين: جهاز سريع بيستنى على الفاضي، وجهاز بطيء بيقع. وكل اختبار بيقع «ساعات» بيتاخد عليه نفس القرار: زوّد المدة. بعد سنة الاختبارات بتاخد ربع ساعة ولسه بتقع.`,
            how: R`الصفحة بتمشي على مراحل: الـ HTML يوصل، والعناصر تظهر، والسكربت يشتغل، ويطلب بيانات، ويستنى الرد، **وبعدين** يربط الأحداث ([[addEventListener]]). بين «الخانة ظهرت» و «حد بيسمعها» فيه فترة، والحدث اللي بيحصل فيها بيضيع: المتصفح مبيخزّنش أحداث لحد ما حد يسمع.

فالعلامة لازم تبقى حاجة بتحصل **بعد** اللي انت محتاجه. ومش أي حاجة بتظهر في الأول.`,
            when: R`قبل أول ضغطة أو رفع أو صورة شاشة في أي سكربت. وقبل ما تقول «الموقع واقع» من لقطة شاشة واحدة.`,
            mistakes: R`[[waitForTimeout]] كحل. تستنى العنصر اللي هتستخدمه بدل اللي بيثبت إنه اشتغل. تستنى علامة موجودة من الأول (عدد سطور الهيكل الرمادي مثلًا). وتصلّح الاختبار وبس، والزائر السريع لسه بيضيع ملفه.`
          },
          teach: R`## الصفحة والسيرفر

فولدر جديد، والتسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~html upload.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>ارفع الإيصال</title>
</head>
<body>
<h1>ارفع الإيصال</h1>
<label>صورة الإيصال <input type="file" id="receipt"></label>
<p id="limit">…</p>
<p role="status">مستنيين الإيصال</p>
<script type="module">
  const slow = new URLSearchParams(location.search).get("slow") ?? 0;
  const { maxKb } = await (await fetch("/limits?slow=" + slow)).json();

  const input = document.querySelector("#receipt");
  const say = (text) => { document.querySelector("[role=status]").textContent = text; };
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return say("مستنيين الإيصال");   // he took it back
    say(file.size > maxKb * 1024 ? "الصورة كبيرة" : "وصل: " + file.name);
  });
  document.querySelector("#limit").textContent = "أقصى حجم " + maxKb + " كيلو";
</script>
</body>
</html>
~~~

السكربت بيعمل ٣ حاجات بالترتيب: يسأل السيرفر عن أقصى حجم، وبعدين يربط [[change]] بالخانة، وبعدين يكتب الحد على الشاشة. و [[await]] الأولى هي النقطة المهمة: **مفيش حد بيسمع الخانة لحد ما الرد يوصل.**

~~~js server.mjs
import http from "node:http";
import fs from "node:fs";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/limits") {
    await wait(Number(url.searchParams.get("slow")));
    return res.writeHead(200, { "content-type": "application/json" }).end('{"maxKb":600}');
  }
  const file = { "/": "upload.html", "/fixed": "upload-fixed.html" }[url.pathname];
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(fs.readFileSync(file));
}).listen(4310, "127.0.0.1", () => console.log("ready on http://127.0.0.1:4310"));
~~~

[[?slow=700]] بيخلّي السيرفر يستنى ٧٠٠ مللي قبل الرد، عشان نقلّد نت بطيء كل مرة بنفس الشكل.

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 10_000,
  reporter: "list",
  expect: { timeout: 3000 },
  use: { channel: "chrome", baseURL: "http://127.0.0.1:4310" },
  webServer: { command: "node server.mjs", url: "http://127.0.0.1:4310" },
});
~~~

[[webServer]] بيشغّل السيرفر قبل الاختبارات ويقفله بعدهم.

## الاختبار

~~~js tests/upload.spec.mjs
import { test, expect } from "@playwright/test";

const path = process.env.FIXED ? "/fixed" : "/";
const receipt = { name: "receipt.png", mimeType: "image/png", buffer: Buffer.alloc(2048) };

for (const slow of [0, 700]) {
  test($__btupload, the limits take $__{slow}ms$__bt, async ({ page }) => {
    await page.goto($__bt$__{path}?slow=$__{slow}$__bt);
    await page.getByLabel("صورة الإيصال").setInputFiles(receipt);
    await expect(page.getByRole("status")).toHaveText("وصل: receipt.png");
  });
}
~~~

[[setInputFiles]] بتحط ملف في الخانة زي ما المستخدم بيختاره. و [[Buffer.alloc(2048)]] ملف من ٢ كيلو فاضي: محتواه مش مهم هنا.

~~~text npx playwright test upload (مختصر)
  ok 1 tests\upload.spec.mjs:7:3 › upload, the limits take 0ms (452ms)
  x  2 tests\upload.spec.mjs:7:3 › upload, the limits take 700ms (3.4s)
    Expected: "وصل: receipt.png"
    Received: "مستنيين الإيصال"
~~~

نفس الكود. الفرق الوحيد سرعة الرد.

---

## التضييق: بايظة، ولا لسه؟

لقطة شاشة واحدة مش هتجاوب، لأن الحالتين شكلهم واحد. اسأل كذا مرة، ومعاها سؤالين: فيه طلب لسه مستنيين رده؟ وفيه خطأ حصل؟

~~~js watch.mjs
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const waiting = new Set();
page.on("request", (r) => waiting.add(r.url()));
page.on("requestfinished", (r) => waiting.delete(r.url()));
page.on("requestfailed", (r) => { waiting.delete(r.url()); console.log("  failed:", r.url(), r.failure().errorText); });
page.on("pageerror", (e) => console.log("  page error:", e.message));

const [url, block] = process.argv.slice(2);
if (block) await page.route(block, (route) => route.abort());
await page.goto(url);
for (let i = 0; i < 4; i++) {
  console.log($__btlimit: $__{await page.locator("#limit").textContent()} | still waiting for: $__{[...waiting].map((u) => new URL(u).pathname).join(" ") || "nothing"}$__bt);
  await page.waitForTimeout(300);
}
await browser.close();
~~~

[[Set]] فيها كل طلب اتبعت ولسه مرجعش: بنضيف في [[request]] وبنشيل في [[requestfinished]] و [[requestfailed]].

~~~text node watch.mjs "http://127.0.0.1:4310/?slow=700"
limit: … | still waiting for: /limits
limit: … | still waiting for: /limits
limit: أقصى حجم 600 كيلو | still waiting for: nothing
limit: أقصى حجم 600 كيلو | still waiting for: nothing
~~~

~~~text node watch.mjs "http://127.0.0.1:4310/?slow=700" "**/limits*"
  failed: http://127.0.0.1:4310/limits?slow=700 net::ERR_FAILED
  page error: Failed to fetch
limit: … | still waiting for: nothing
limit: … | still waiting for: nothing
limit: … | still waiting for: nothing
limit: … | still waiting for: nothing
~~~

(شغّل السيرفر الأول في ترمنال تاني: [[node server.mjs]]. والأمر التاني بيقطع طلب [[/limits]] بالقصد. واقفله بـ [[Ctrl+C]] قبل ما ترجع لـ [[npx playwright test]]: [[webServer]] بيشغّل سيرفره هو، ولو البورت مشغول بيقف بـ [[http://127.0.0.1:4310 is already used]].)

| شايف إيه | المعنى |
|---|---|
| [[…]] ومستني طلب | **لسه مش جاهزة**. اصبر |
| [[…]] ومش مستني حاجة | **بايظة**. اقرا الخطأ |

أول سطر في الحالتين واحد. لو أخدت صورة ساعتها وقلت «الصفحة بايظة»، هتبقى صح مرة وغلط مرة.

## السبب

حدث [[change]] حصل والسكربت لسه واقف على [[await fetch]]. محدش كان بيسمع، والحدث عدّى ومش هيتكرر. الملف فعلًا في الخانة، بس الصفحة متعرفش.

---

## الحل الأول: الاختبار يستنى علامة

~~~js tests/wait.spec.mjs
import { test, expect } from "@playwright/test";

const receipt = { name: "receipt.png", mimeType: "image/png", buffer: Buffer.alloc(2048) };

test("upload after the page says it is ready", async ({ page }) => {
  await page.goto("/?slow=700");
  await expect(page.locator("#limit")).toContainText("أقصى حجم");
  await page.getByLabel("صورة الإيصال").setInputFiles(receipt);
  await expect(page.getByRole("status")).toHaveText("وصل: receipt.png");
});
~~~

~~~text npx playwright test wait
  ok 1 tests\wait.spec.mjs:5:1 › upload after the page says it is ready (1.3s)
~~~

وليه مش [[sleep]]؟ قسنا الاتنين على ٣ سرعات:

~~~js waits.mjs
import { chromium } from "@playwright/test";

const receipt = { name: "receipt.png", mimeType: "image/png", buffer: Buffer.alloc(2048) };
const ways = {
  "sleep 1000": (page) => page.waitForTimeout(1000),
  "the sign": (page) => page.locator("#limit", { hasText: "أقصى حجم" }).waitFor(),
};
const browser = await chromium.launch({ channel: "chrome" });
for (const [name, wait] of Object.entries(ways)) for (const slow of [100, 600, 1500]) {
  const page = await browser.newPage();
  await page.goto("http://127.0.0.1:4310/?slow=" + slow);
  const t0 = performance.now();
  await wait(page);
  const waited = Math.round(performance.now() - t0);
  await page.locator("#receipt").setInputFiles(receipt);
  await page.waitForTimeout(50);
  const got = await page.getByRole("status").textContent();
  console.log(name.padEnd(11), $__btlimits in $__{slow}ms$__bt.padEnd(18), $__btwaited $__{waited}ms$__bt.padEnd(15), got.startsWith("وصل") ? "ok" : "LOST THE FILE");
  await page.close();
}
await browser.close();
~~~

~~~text node waits.mjs
sleep 1000  limits in 100ms    waited 1006ms   ok
sleep 1000  limits in 600ms    waited 1008ms   ok
sleep 1000  limits in 1500ms   waited 1010ms   LOST THE FILE
the sign    limits in 100ms    waited 138ms    ok
the sign    limits in 600ms    waited 929ms    ok
the sign    limits in 1500ms   waited 1926ms   ok
~~~

[[sleep]] ضيّع ٩ أعشار الثانية لما السيرفر كان سريع، ووقع لما كان بطيء. والعلامة استنت على القد، بزيادة بسيطة لأن Playwright بيسأل كل شوية مش كل لحظة.

## الحل التاني: الصفحة نفسها

استنى. الاختبار بقى أخضر، بس إحنا عملنا إيه؟ علّمنا **الروبوت** يصبر. الزائر اللي نته بطيء واختار صورته بسرعة، مين هيقوله استنى؟ هيختار الملف، ويشوف «مستنيين الإيصال»، ويقفل.

فالاختبار الأول، اللي بيستعجل، كان كاشف عيب حقيقي. انسخ [[upload.html]] لـ [[upload-fixed.html]]، وبدّل كتلة [[input.addEventListener(…)]] كلها بدي:

~~~js upload-fixed.html (الجزء اللي اتغيّر)
  const read = () => {
    const file = input.files[0];
    if (!file) return say("مستنيين الإيصال");   // he took it back
    say(file.size > maxKb * 1024 ? "الصورة كبيرة" : "وصل: " + file.name);
  };
  input.addEventListener("change", read);
  if (input.files.length) read();   // the visitor was faster than the script
~~~

الحدث ضاع، بس **الحالة** موجودة: [[input.files]] فيها الملف. فأول ما نبدأ نسمع، نبص على اللي فات.

~~~text FIXED=1 npx playwright test upload
  ok 1 tests\upload.spec.mjs:7:3 › upload, the limits take 0ms (413ms)
  ok 2 tests\upload.spec.mjs:7:3 › upload, the limits take 700ms (1.2s)
~~~

(الشكل ده لـ bash. في PowerShell: [[$env:FIXED="1"; npx playwright test]]، وبعدها [[Remove-Item Env:FIXED]].)

احتفظ بالاختبارين: المستعجل بيحمي الزائر، والصبور بيحمي باقي الرحلة.

**بديل مقبول:** تحط [[disabled]] على الخانة في الـ HTML وتشيلها آخر السكربت. واضح للزائر، بس لو السكربت وقع الخانة بتفضل مقفولة، فلازم معاه رسالة. **وبديل مرفوض:** نقدّم [[addEventListener]] قبل الـ [[await]] ونسيب [[maxKb]] متغيّر فاضي: الحدث هيتسمع، والمقارنة بـ [[undefined]] هتقبل أي حجم.

## ميرجعش تاني

كل صفحة فيها شغل في الأول تحط علامة واحدة ثابتة لما تخلص (زي [[aria-busy="false"]] على الجزء اللي بيتحمّل). الاختبارات كلها بتستنى نفس العلامة، وقارئ الشاشة بيستفيد منها.`,
          sol: R`لو محصلش حاجة، يبقى زرارك ظاهر قبل ما السكربت يربطه. [[<button type="submit">]] جوه [[<form action="…">]] بيشتغل حتى من غير JavaScript، وده أحسن حل لما ينفع.

اتشغّل على Playwright 1.66 و Chrome 159 و Node 24.22 على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أنهي علامة من الأربعة هتنقذ الملف مع [[slow=700]]؟ الصفحة اتحمّلت ([[load]])، ولا الخانة باينة، ولا الشبكة هادية ([[networkidle]])، ولا الحد اتكتب؟`, done: R`عرفت أنهي اتنين بيضيّعوا الملف، وليه [[networkidle]] عدّت ومع ذلك مش بنختارها.`, sol: R`~~~js signs.mjs
import { chromium } from "@playwright/test";

const receipt = { name: "receipt.png", mimeType: "image/png", buffer: Buffer.alloc(2048) };
const ways = {
  "load": (page) => page.waitForLoadState("load"),
  "the input is visible": (page) => page.locator("#receipt").waitFor(),
  "networkidle": (page) => page.waitForLoadState("networkidle"),
  "the limit is written": (page) => page.locator("#limit", { hasText: "أقصى حجم" }).waitFor(),
};
const browser = await chromium.launch({ channel: "chrome" });
for (const [name, wait] of Object.entries(ways)) {
  const page = await browser.newPage();
  const t0 = performance.now();
  await page.goto("http://127.0.0.1:4310/?slow=700");
  await wait(page);
  const at = Math.round(performance.now() - t0);
  await page.locator("#receipt").setInputFiles(receipt);
  await page.waitForTimeout(50);
  const got = await page.getByRole("status").textContent();
  console.log(name.padEnd(22), $__bt$__{at}ms$__bt.padEnd(8), got.startsWith("وصل") ? "ok" : "LOST THE FILE");
  await page.close();
}
await browser.close();
~~~

~~~text node signs.mjs
load                   91ms     LOST THE FILE
the input is visible   323ms    LOST THE FILE
networkidle            1286ms   ok
the limit is written   953ms    ok
~~~

- [[load]]: الـ HTML والسكربت وصلوا. السكربت لسه مستني رد.
- الخانة باينة: هي في الـ HTML من الأول، فدي علامة إن **الـ HTML** وصل وبس.
- [[networkidle]]: بتستنى نص ثانية من غير طلبات. عدّت هنا، بس أول ما حد يزوّد شات أو إحصائيات بتبعت كل شوية، مش هتهدى أبدًا. وثائق Playwright نفسها كاتبة جنبها إنها مش للاختبارات.
- الحد اتكتب: آخر سطر في السكربت.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[start(command, args, url)]] بتشغّل سيرفر وترجع لما يرد. ومحتاجة ٣ نهايات مختلفة: جاهز، ومات (وقال إيه قبل ما يموت)، وساكت زيادة عن اللزوم. وبعدها هاجمها: اسم أمر غلط، وسيرفر قديم ماسك نفس البورت.`, done: R`السيرفر اللي مات اتعرف في نص ثانية ومعاه سببه، ومستناش المهلة كلها. والسيرفر القديم متحسبش إنه بتاعك.`, sol: R`~~~js start.mjs
import { spawn } from "node:child_process";

// starts a command and waits until the address answers. Three endings: ready, died, or silent for too long
export async function start(command, args, url, ms = 5000) {
  const ask = () => fetch(url, { signal: AbortSignal.timeout(1000) }).then((r) => (r.ok ? "ok" : "answers"), () => null);
  if (await ask()) throw new Error($__btsomeone else already answers on $__{url}$__bt);

  const app = spawn(command, args, { stdio: ["ignore", "ignore", "pipe"] });
  let died = null, said = "";
  app.stderr.on("data", (d) => { said += d; });
  app.once("exit", (code) => { died = code ?? "killed"; });
  app.once("error", (e) => { died = e.code; });            // it never started: a wrong command name

  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (died !== null) throw new Error($__btdied with $__{died} after $__{Date.now() - t0}ms: $__{said.trim()}$__bt);
    if (await ask() === "ok") return { app, ms: Date.now() - t0 };
    await new Promise((r) => setTimeout(r, 50));
  }
  app.kill();
  throw new Error($__btstill no answer from $__{url} after $__{ms}ms, and it did not die$__bt);
}
~~~

سيرفر تجربة بيتأخر، أو بيموت:

~~~js late.mjs
import http from "node:http";
const [port, ms, dies] = process.argv.slice(2);
setTimeout(() => {
  if (dies) { console.error("DB_URL is empty"); process.exit(1); }
  http.createServer((req, res) => res.end("hi")).listen(port);
}, Number(ms));
~~~

~~~js try-start.mjs
import http from "node:http";
import { start } from "./start.mjs";

const url = "http://127.0.0.1:4311/";
const attempt = async (name, command, args) => {
  try {
    const { app, ms } = await start(command, args, url, 2500);
    console.log(name.padEnd(13), $__btready after $__{ms}ms$__bt);
    app.kill();
    await new Promise((r) => app.once("exit", r));
  } catch (e) { console.log(name.padEnd(13), e.message); }
};
await attempt("ready", "node", ["late.mjs", "4311", "800"]);
await attempt("dies", "node", ["late.mjs", "4311", "300", "yes"]);
await attempt("wrong port", "node", ["late.mjs", "4312", "100"]);
await attempt("wrong command", "nodde", ["late.mjs", "4311", "100"]);

const old = http.createServer((req, res) => res.end("yesterday's server")).listen(4311);
await new Promise((r) => old.once("listening", r));
await attempt("port taken", "node", ["late.mjs", "4311", "100"]);
old.close(); old.closeAllConnections();
~~~

~~~text node try-start.mjs
ready         ready after 935ms
dies          died with 1 after 430ms: DB_URL is empty
wrong port    still no answer from http://127.0.0.1:4311/ after 2500ms, and it did not die
wrong command died with ENOENT after 56ms: 
port taken    someone else already answers on http://127.0.0.1:4311/
~~~

[[died]] هي اللي بتفرّق. من غيرها الحالة التانية كانت هتستنى المهلة كلها، وتقولك «السيرفر مردش»، والسبب مكتوب في [[stderr]] ومحدش بيقراه.

- **آخر سطر هو أخطرهم.** أول نسخة مكانتش بتسأل قبل ما تشغّل، وقالت [[ready after 21ms]]: اللي رد كان سيرفر امبارح، والجديد مات لأن البورت مشغول. يعني كنت هتختبر كود قديم وانت فاكره الجديد.
- حدث [[error]]: الأمر مش موجود أصلًا ([[ENOENT]])، و [[exit]] مبتحصلش. من غير مستمع ليه Node كله بيقع.
- [[code ?? "killed"]]: لو اتقتل بـ signal، [[code]] بتبقى [[null]].
- [[AbortSignal.timeout(1000)]]: سيرفر قبل الاتصال ومبيردش ميعلّقش اللوب.
- [[app.kill()]] قبل الـ [[throw]] الأخيرة: متسيبش وراك سيرفر شغال ماسك بورت.` },
            { lvl: 'تحدي', t: R`**العلامة اللي بتكدب:** صفحة «طلباتي» بتعرض ٣ سطور رمادي لحد ما الطلبات توصل. اكتب اختبار بيتأكد إن الطلبين ظهروا. وقبلها أثبت إن [[expect(rows.first()).toBeVisible()]] مش علامة.

~~~html orders.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>طلباتي</title></head>
<body>
<ul aria-label="طلباتي" aria-busy="true"><li>…</li><li>…</li><li>…</li></ul>
<script>
  setTimeout(() => {
    const list = document.querySelector("ul");
    list.innerHTML = "<li>فطير بالجبنة</li><li>كحك</li>";
    list.setAttribute("aria-busy", "false");
  }, 600);
</script>
</body>
</html>
~~~`, done: R`الاختبار الغلط طبع ٣ سطور كلهم [[…]] وهو أخضر، والصح قرا الاسمين.`, sol: R`~~~js tests/orders.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("orders.html").href));

test("wrong: counts whatever is there", async ({ page }) => {
  const rows = page.getByRole("list", { name: "طلباتي" }).getByRole("listitem");
  await expect(rows.first()).toBeVisible();
  console.log("   rows:", await rows.count(), await rows.allTextContents());
});
test("right: waits until the list is not busy", async ({ page }) => {
  const list = page.getByRole("list", { name: "طلباتي" });
  await expect(list).toHaveAttribute("aria-busy", "false");
  await expect(list.getByRole("listitem")).toHaveText(["فطير بالجبنة", "كحك"]);
});
~~~

~~~text npx playwright test orders
   rows: 3 [ '…', '…', '…' ]
  ok 1 tests\orders.spec.mjs:6:1 › wrong: counts whatever is there (463ms)
  ok 2 tests\orders.spec.mjs:11:1 › right: waits until the list is not busy (1.3s)
~~~

السطور الرمادي (skeleton) موجودة بالظبط عشان **تشبه** المحتوى، فأي علامة من نوع «ظهر سطر» بتتخدع. تخيّل إن الطلبات ٣: حتى [[toHaveCount(3)]] كان هيعدّي على الهيكل.

[[aria-busy]] بتقول الحقيقة، ومعاها [[toHaveText([…])]] بتقرا **الكلام** مش العدد. ولو الصفحة مش بتاعتك ومفيهاش [[aria-busy]]، الكلام لوحده كفاية.` },
          ],
          ref: [
            { t: "Playwright: Auto-waiting", url: "https://playwright.dev/docs/actionability" },
            { t: "Playwright: Page.waitForLoadState()", url: "https://playwright.dev/docs/api/class-page" },
            { t: "MDN: aria-busy", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const input = new EventTarget(); input.files = [];
const pick = (name) => { input.files = [name]; input.dispatchEvent(new Event("change")); };
let old = "nothing", fixed = "nothing";
pick("receipt.png");
input.addEventListener("change", () => { old = input.files[0]; });
const read = () => { fixed = input.files[0]; };
input.addEventListener("change", read);
if (input.files.length) read();
console.log("old:", old, "| fixed:", fixed);`, expect: [R`old: nothing | fixed: receipt.png`] },
          ],
        },
        {
          cmd: "الـ mock لسه شغال",
          title: R`خطأ مستحيل: الصفحة بتقول «فشل» والسيرفر مشافش طلب أصلًا`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`شكل اختبار Playwright` }, { to: "quality/vi.mock", why: R`يعني إيه نبدّل حاجة حقيقية بواحدة وهمية وقت الاختبار` }],
          learn: R`تعرف مين اللي رد على الطلب: السيرفر ولا أداة الاختبار، وتنضّف اللي اختبار سابه للي بعده، وتتعامل مع [[confirm()]] اللي الأداة بترفضها من وراك.`,
          out: R`«ضيف عضو» بيقع لما يشتغل بعد اختبار تاني، وبيعدّي لوحده. وسطر واحد بيقول السبب: [[answered by: nobody on the network]].`,
          desc: R`اختبارين. الأول بيتأكد إن فتح الصفحة مبيكتبش حاجة. والتاني بيضيف عضو. التاني وقع: الصفحة كاتبة «حصل خطأ، جرّب تاني».

فتحنا لوج السيرفر: **ولا طلب إضافة وصل**. الصفحة سليمة، والسيرفر سليم، وبينهم حد تالت بيرد.`,
          example: R`test.beforeEach(async () => {
  await page.unrouteAll();
  page.removeAllListeners("dialog");
  await page.goto("/");
});`,
          lines: [
            R`قبل **كل** اختبار: كل واحد بيضمن بدايته بنفسه، ومش معتمد إن اللي قبله نضّف وراه.`,
            R`شيل كل الردود الوهمية المتسجّلة على الصفحة دي بـ [[page.route]].`,
            R`وشيل أي حد كان بيجاوب على رسايل [[confirm]] و [[alert]].`,
            R`وابدأ من صفحة متحمّلة من جديد.`,
            R`قفلة التجهيز.`,
          ],
          try: R`دوّر في اختباراتك على [[beforeAll]] فيها [[newPage()]]. دي صفحة مشتركة. شغّل كل اختبار في الملف لوحده بـ [[-g "اسمه"]]، وبعدين الملف كله. النتيجة نفسها؟`,
          flag: "script",
          deep: {
            why: R`ده من الأعطال اللي بتاكل يوم كامل، لأنك بتدوّر في مكانين سليمين. وأول علامة عليه إن الخطأ **مستحيل**: الكود بيقول إنه مينفعش يحصل.`,
            how: R`[[page.route]] بيقعد بين الصفحة والشبكة: أي طلب شبه النمط بيتسلّم للدالة بتاعتك بدل ما يخرج من المتصفح. ومتسجّل على **الصفحة**، مش على الاختبار، فبيفضل شغال لحد ما الصفحة تتقفل أو تشيله بإيدك.

في الوضع العادي Playwright بيدّي كل اختبار صفحة جديدة، فمفيش حاجة بتتسرّب. المشكلة بتيجي لما تشارك صفحة واحدة عشان السرعة، أو لما تشتغل من سكربت طويل أو متصفح مفتوح طول اليوم.`,
            when: R`أول ما اختبار يعدّي لوحده ويقع مع إخواته. وأول ما تلاقي نتيجة الكود ميعرفش يطلّعها.`,
            mistakes: R`تصلّح كود الصفحة عشان يستحمل [[202]] فاضي عمر السيرفر ما هيبعته. تزوّد [[retries]]. وتسجّل [[page.on("dialog")]] جديدة في كل اختبار على نفس الصفحة، فاتنين يجاوبوا على نفس السؤال.`
          },
          teach: R`## التطبيق

قايمة أعضاء مكتبة: إضافة، وحذف بيسأل قبل ما يحذف.

فولدر جديد، والتسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~html members.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>أعضاء المكتبة</title></head>
<body>
<h1>أعضاء المكتبة</h1>
<form><label>الاسم <input name="name" required></label> <button>ضيف عضو</button></form>
<p role="status"></p>
<ul aria-label="الأعضاء"></ul>
<script>
  const say = (text) => { document.querySelector("[role=status]").textContent = text; };
  async function show() {
    const members = await (await fetch("/api/members")).json();
    document.querySelector("ul").replaceChildren(...members.map(({ id, name }) => {
      const li = document.createElement("li"), button = document.createElement("button");
      li.append(name + " ");
      button.textContent = "احذف " + name;
      button.onclick = async () => {
        if (!confirm("تحذف " + name + "؟")) return say("متحذفش حد");
        await fetch("/api/members/" + id, { method: "DELETE" });
        say("اتحذف " + name);
        show();
      };
      li.append(button);
      return li;
    }));
  }
  document.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    try {
      const r = await fetch("/api/members", { method: "POST", body: JSON.stringify({ name: e.target.name.value }) });
      const member = await r.json();
      say("اتضاف " + member.name);
      show();
    } catch { say("حصل خطأ، جرّب تاني"); }
  };
  show();
</script>
</body>
</html>
~~~

~~~js server.mjs
import http from "node:http";
import fs from "node:fs";

const members = [{ id: 1, name: "نهى" }];
let next = 2;
const send = (res, code, data) => res.writeHead(code, { "content-type": "application/json" }).end(JSON.stringify(data));

http.createServer(async (req, res) => {
  if (req.url === "/") return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(fs.readFileSync("members.html"));
  if (!req.url.startsWith("/api/members")) return res.writeHead(404).end();
  if (req.method !== "GET") fs.appendFileSync("writes.log", $__bt$__{req.method} $__{req.url}\n$__bt);
  if (req.method === "POST") {
    let body = "";
    for await (const chunk of req) body += chunk;
    const member = { id: next++, name: JSON.parse(body).name };
    members.push(member);
    return send(res, 201, member);
  }
  if (req.method === "DELETE") {
    const at = members.findIndex((m) => m.id === Number(req.url.split("/").pop()));
    if (at >= 0) members.splice(at, 1);
    return send(res, 200, { deleted: at >= 0 });
  }
  send(res, 200, members);
}).listen(4320, "127.0.0.1");
~~~

السيرفر بيكتب سطر في [[writes.log]] لكل طلب بيغيّر حاجة. ده شاهد **بره** المتصفح، وهنحتاجه.

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 10_000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", baseURL: "http://127.0.0.1:4320" },
  webServer: { command: "node server.mjs", url: "http://127.0.0.1:4320" },
});
~~~

## الاختبارين

~~~js tests/shared.spec.mjs
import { test, expect } from "@playwright/test";

let page;
test.beforeAll(async ({ browser }) => {
  page = await browser.newPage({ baseURL: "http://127.0.0.1:4320" });
});

test("opening the page writes nothing", async () => {
  let writes = 0;
  await page.route("**/api/**", (route) => {
    if (route.request().method() === "GET") return route.continue();
    writes++;
    return route.fulfill({ status: 202 });
  });
  await page.goto("/");
  await expect(page.getByRole("listitem")).toHaveCount(1);
  expect(writes).toBe(0);
});

test("add a member", async () => {
  await page.goto("/");
  await page.getByLabel("الاسم").fill("ياسين");
  await page.getByRole("button", { name: "ضيف عضو" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف ياسين");
});
~~~

- [[beforeAll]] بتفتح صفحة واحدة، والاختبارين بيستخدموها.
- [[page.route("**/api/**", …)]]: أي طلب لـ [[/api/]] يعدّي على الدالة دي. القراية بتكمّل ([[continue]])، وأي حاجة تانية بنعدّها ونرد عليها بـ [[202]] من عندنا، عشان لو الصفحة كتبت حاجة بالغلط متوصلش.

~~~text npx playwright test shared (مختصر)
  ok 1 tests\shared.spec.mjs:8:1 › opening the page writes nothing (172ms)
  x  2 tests\shared.spec.mjs:20:1 › add a member (1.9s)
    Expected: "اتضاف ياسين"
    Received: "حصل خطأ، جرّب تاني"
~~~

---

## التضييق

**١. الطلب وصل السيرفر؟** [[writes.log]] مش موجود أصلًا. يبقى مفيش داعي تقرا كود السيرفر ولا قاعدة البيانات. وفّرت نص اليوم.

**٢. الاختبار بيقع لوحده؟**

~~~text npx playwright test shared -g "add a member"
  ok 1 tests\shared.spec.mjs:20:1 › add a member (687ms)
~~~

[[-g]] (grep) بيشغّل اللي اسمه فيه الكلام ده بس. لوحده بيعدّي، و [[writes.log]] بقى فيه [[POST /api/members]]. يبقى السبب حاجة **الاختبار اللي قبله سابها**.

**٣. طيب مين اللي رد؟** الصفحة خدت رد من حد. اسأل الرد نفسه جاي منين:

~~~js who.mjs
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("response", async (r) => {
  if (!r.url().includes("/api/") || r.request().method() === "GET") return;
  const from = await r.serverAddr();
  console.log(r.request().method(), r.status(), $__btbody: $__{(await r.body()).length} bytes$__bt, "answered by:", from ? $__bt$__{from.ipAddress}:$__{from.port}$__bt : "nobody on the network");
});
const add = async (name) => {
  await page.goto("http://127.0.0.1:4320/");
  await page.getByLabel("الاسم").fill(name);
  await page.getByRole("button", { name: "ضيف عضو" }).click();
  await page.getByRole("status").filter({ hasText: /./ }).waitFor();
  console.log("  page says:", await page.getByRole("status").textContent());
};
const block = (route) => (route.request().method() === "GET" ? route.fallback() : route.fulfill({ status: 202 }));

await page.route("**/api/**", block);
await add("ياسين");
await page.unrouteAll();
await add("مريم");
await browser.close();
~~~

[[response.serverAddr()]] بترجّع عنوان السيرفر اللي رد. والرد المتألّف جوه الأداة مالوش عنوان، فبترجّع [[null]].

~~~text node who.mjs
POST 202 body: 0 bytes answered by: nobody on the network
  page says: حصل خطأ، جرّب تاني
POST 201 body: 26 bytes answered by: 127.0.0.1:4320
  page says: اتضاف مريم
~~~

(شغّل [[node server.mjs]] في ترمنال تاني قبلها، واقفله بـ [[Ctrl+C]] قبل أي [[npx playwright test]]، لأنه بيشغّل سيرفره على نفس البورت. ولـ [[dialogs.mjs]] تحت شغّله من جديد، عشان الأعضاء ترجع زي الأول.)

## السبب

الـ [[route]] بتاع الاختبار الأول لسه على الصفحة. طلب الإضافة رجعله [[202]] من غير محتوى، و [[r.json()]] على محتوى فاضي بترمي خطأ، والـ [[catch]] كتب «حصل خطأ».

لاحظ إن الـ [[catch]] في الصفحة ساهم في التوهة: كتب رسالة للزائر (كويس)، ومكتبش السبب في الـ Console (وحش). سطر [[console.error(e)]] كان هيقولك [[Unexpected end of JSON input]] من أول مرة.

---

## نفس العيلة: [[confirm()]] اتجاوب عليها من وراك

عايزين نختبر الحذف. الزرار بيسأل «تحذف نهى؟» برسالة المتصفح. قسنا ٣ طرق:

~~~js dialogs.mjs
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ baseURL: "http://127.0.0.1:4320" });
context.setDefaultTimeout(2000);

async function attempt(title, prepare) {
  const page = await context.newPage();
  await page.goto("/");
  await prepare(page);
  const result = await page.getByRole("button", { name: "احذف نهى" }).click().then(() => "clicked", (e) => e.message.split("\n")[0]);
  await page.waitForTimeout(200);
  const names = await (await context.request.get("/api/members")).json();
  console.log($__bt$__{title}\n  click: $__{result}\n  page: $__{await page.getByRole("status").textContent({ timeout: 300 }).catch(() => "(stuck)")} | server still has: $__{names.some((m) => m.name === "نهى")}$__bt);
  await page.close();
}

await attempt("no listener", () => {});
await attempt("a listener that only prints", (page) => page.on("dialog", (d) => console.log("  asked:", d.message())));
await attempt("a listener that accepts", (page) => page.once("dialog", (d) => d.accept()));
await browser.close();
~~~

~~~text node dialogs.mjs
no listener
  click: clicked
  page: متحذفش حد | server still has: true
  asked: تحذف نهى؟
a listener that only prints
  click: locator.click: Timeout 2000ms exceeded.
  page: (stuck) | server still has: true
a listener that accepts
  click: clicked
  page: اتحذف نهى | server still has: false
~~~

| عملت إيه | اللي حصل |
|---|---|
| ولا حاجة | Playwright بيدوس **إلغاء** لوحده. الضغطة «نجحت» ومحدش اتحذف |
| سمعت ومجاوبتش | الصفحة كلها واقفة مستنية رد، وأي أمر بعدها بيخلص وقته |
| [[page.once("dialog", (d) => d.accept())]] قبل الضغطة | اتحذف |

الأولى هي الخطر: مفيش error. لو اختبارك آخره [[click()]]، هيبقى أخضر على زرار حذف بايظ. والتانية بتبان كإن المتصفح علّق. ولو بتستخدم أداة متصفح تانية ولقيتها بترفض كل أمر بعد ضغطة، دوّر على رسالة مستنية رد.

وليه [[once]] مش [[on]]؟ بتجاوب على سؤال واحد وتتشال. [[on]] على صفحة مشتركة بتتراكم (أول تمرين).

---

## الاختبارات بعد التصليح

~~~js tests/clean.spec.mjs
import { test, expect } from "@playwright/test";

let page;
test.beforeAll(async ({ browser }) => {
  page = await browser.newPage({ baseURL: "http://127.0.0.1:4320" });
});
test.beforeEach(async () => {
  await page.unrouteAll();
  page.removeAllListeners("dialog");
  await page.goto("/");
});
test.afterAll(() => page.close());

test("opening the page writes nothing", async () => {
  let writes = 0;
  await page.route("**/api/**", (route) => {
    if (route.request().method() === "GET") return route.continue();
    writes++;
    return route.fulfill({ status: 202 });
  });
  await page.reload();
  await expect(page.getByRole("listitem")).toHaveCount(1);
  expect(writes).toBe(0);
});

test("add a member", async ({ request }) => {
  await page.getByLabel("الاسم").fill("ياسين");
  await page.getByRole("button", { name: "ضيف عضو" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف ياسين");
  expect(await (await request.get("/api/members")).json()).toContainEqual({ id: 2, name: "ياسين" });
});

test("delete him", async ({ request }) => {
  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "احذف ياسين" }).click();
  await expect(page.getByRole("status")).toHaveText("اتحذف ياسين");
  expect(await (await request.get("/api/members")).json()).toEqual([{ id: 1, name: "نهى" }]);
});
~~~

~~~text npx playwright test clean
  ok 1 tests\clean.spec.mjs:14:1 › opening the page writes nothing (167ms)
  ok 2 tests\clean.spec.mjs:26:1 › add a member (389ms)
  ok 3 tests\clean.spec.mjs:33:1 › delete him (318ms)
~~~

- [[request]] عميل HTTP من Playwright **مش بيعدّي على الصفحة**، فمفيش route بتلمسه. بنسأل بيه السيرفر: العضو موجود فعلًا؟ الشاشة ممكن تقول «اتحذف» والصف لسه مكانه.
- [[page.reload()]] في الأول: الصفحة اتفتحت في [[beforeEach]] قبل ما نحط العدّاد، فلازم تتفتح تاني قدامه.

**الأبسط من كل ده:** متشاركش الصفحة. اكتب [[async ({ page }) =>]] وكل اختبار هياخد صفحة جديدة. شارك بس لو قست ولقيت إن فتح الصفحة هو اللي مبطّأ، زي تسجيل دخول تقيل (وده ليه حل أنضف: درس [[storageState]]).

**بديل مرفوض:** نرتّب الاختبارات بحيث اللي بيحط mock يبقى الأخير. هيشتغل لحد ما حد يزوّد اختبار بعده.

## ميرجعش تاني

لما تشوف خطأ مستحيل، اسأل بالترتيب ده: الطلب وصل؟ مين رد؟ الاختبار لوحده بيعمل إيه؟ التلاتة بياخدوا دقيقتين، وبيقولولك تفتح أنهي كود.`,
          sol: R`لو النتيجة اختلفت، حط [[await page.unrouteAll()]] في أول الاختبار اللي بيقع. عدّى؟ لقيت النوع. لسه بيقع؟ يبقى اللي اتسرّب حاجة تانية: كوكي، أو [[localStorage]]، أو صف في قاعدة البيانات.

اتشغّل على Playwright 1.66 و Chrome 159 و Node 24.22 على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة بتسأل ٣ أسئلة: [[alert]] و [[confirm]] و [[prompt]] (وقيمته المقترحة «ضيف»). هترجّع إيه من غير ولا مستمع؟ وبعد [[on("dialog")]] بيقبل؟ وبعد تاني مستمع بيقبل برضه؟`, done: R`عرفت الرد على السؤال من غير مستمع، وشفت رسالة المستمع التاني.`, sol: R`~~~js three.mjs
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.setContent("<title>x</title>");
const ask = () => page.evaluate(() => [alert("خلي بالك"), confirm("متأكد؟"), prompt("اسمك؟", "ضيف")]);

console.log("no listener:   ", await ask());
page.on("dialog", (d) => d.accept(d.type() === "prompt" ? "رنا" : undefined));
console.log("one accepts:   ", await ask());
page.on("dialog", (d) => d.accept().catch((e) => console.log("  second listener:", e.message.split("\n")[0])));
console.log("two accept:    ", await ask());
await browser.close();
~~~

~~~text node three.mjs
no listener:    [ undefined, false, null ]
one accepts:    [ undefined, true, 'رنا' ]
  second listener: dialog.accept: Cannot accept dialog which is already handled!
  second listener: dialog.accept: Cannot accept dialog which is already handled!
  second listener: dialog.accept: Cannot accept dialog which is already handled!
two accept:     [ undefined, true, 'رنا' ]
~~~

من غير مستمع: [[confirm]] بترجّع [[false]] و [[prompt]] بترجّع [[null]]، زي بالظبط لما حد يدوس «إلغاء».

والمستمع التاني بيقع لأن السؤال اتجاوب خلاص. من غير [[catch]] ده بيبقى خطأ في اختبار مالوش علاقة، ودي نتيجة [[on]] متسجّلة مرتين على صفحة مشتركة.` },
            { lvl: 'تطبيق', t: R`**ابني حارس بينضّف وراه:** fixture اسمها [[readOnly]]. الاختبار اللي يطلبها أي كتابة فيه بتتمنع، وبتوقّعه بالاسم، ومبتسيبش حاجة على الصفحة بعده.`, done: R`اختبار القراية عدّى، واختبار بيكتب وقع ومكتوب جنبه [[POST /api/members]]، ولو مسحت [[writes.log]] قبلها، مش هيتعمل من جديد: السيرفر مشافش كتابة.`, sol: R`~~~js tests/fixture.spec.mjs
import { test as base, expect } from "@playwright/test";

const test = base.extend({
  readOnly: async ({ page }, use) => {
    const tried = [];
    const guard = (route) => {
      const r = route.request();
      if (["GET", "HEAD"].includes(r.method())) return route.fallback();
      tried.push($__bt$__{r.method()} $__{new URL(r.url()).pathname}$__bt);
      return route.abort();
    };
    await page.route("**/*", guard);
    await use(tried);
    await page.unroute("**/*", guard);
    expect(tried, "this test must not write anything").toEqual([]);
  },
});

test("looking around", async ({ page, readOnly }) => {
  await page.goto("/");
  await expect(page.getByRole("listitem")).toHaveCount(1);
});
test("this one writes", async ({ page, readOnly }) => {
  await page.goto("/");
  await page.getByLabel("الاسم").fill("ياسين");
  await page.getByRole("button", { name: "ضيف عضو" }).click();
  await expect(page.getByRole("status")).toHaveText("حصل خطأ، جرّب تاني");
});
~~~

~~~text npx playwright test fixture (مختصر)
  ok 1 tests\fixture.spec.mjs:19:1 › looking around (400ms)
  x  2 tests\fixture.spec.mjs:23:1 › this one writes (496ms)
    Error: this test must not write anything
    + Array [
    +   "POST /api/members",
    + ]
~~~

الاختبار التاني مكتوب عشان يقع: ده اللي بيثبت إن الحارس بيمسك.

- [[base.extend]] بتزوّد حاجة جديدة جنب [[page]]. اللي قبل [[use]] تجهيز، واللي بعدها تنضيف، والاتنين في مكان واحد فمحدش بينسى التاني.
- [[route.fallback()]] بتقول «مش شغلي»، فلو فيه route تاني متسجّل ياخد دوره. [[continue()]] كانت هتبعت الطلب للشبكة على طول وتتخطّاه.
- [[abort()]] مش [[202]]: طلب مقطوع بيبان للصفحة إنه مقطوع. الـ [[202]] كدب، وهو اللي لخبطنا من الأول.` },
            { lvl: 'تحدي', t: R`**التنضيف اللي بيتنط:** زميلك مش بيستخدم [[playwright test]]. بيشغّل المتصفح من [[node --test]] وصفحة واحدة لكل الاختبارات، وكاتب [[page.unroute(…)]] في آخر سطر في الاختبار الأول. اكسر الاختبار الأول بالقصد (عدد غلط)، وشوف كام اختبار هيقع. وبعدين خلّيه واحد بس.`, done: R`قبل التصليح: ٢ وقعوا لعيب واحد. وبعد [[finally]]: واحد بس.`, sol: R`~~~js shared.test.mjs
import { test, before, after } from "node:test";
import { chromium, expect } from "@playwright/test";

const FINALLY = process.env.FINALLY === "1", COUNT = Number(process.env.COUNT ?? 1);
let browser, page;
before(async () => {
  browser = await chromium.launch({ channel: "chrome" });
  page = await browser.newPage({ baseURL: "http://127.0.0.1:4320" });
});
after(() => browser.close());

test("opening the page writes nothing", async () => {
  let writes = 0;
  const count = (route) => {
    if (route.request().method() === "GET") return route.continue();
    writes++;
    return route.abort();
  };
  const look = async () => {
    await page.goto("/");
    await expect(page.getByRole("listitem")).toHaveCount(COUNT, { timeout: 1500 });
    expect(writes).toBe(0);
  };
  await page.route("**/api/**", count);
  if (FINALLY) {
    try { await look(); } finally { await page.unroute("**/api/**", count); }
  } else {
    await look();
    await page.unroute("**/api/**", count);
  }
});

test("add a member", async () => {
  await page.goto("/");
  await page.getByLabel("الاسم").fill("ياسين");
  await page.getByRole("button", { name: "ضيف عضو" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف ياسين", { timeout: 1500 });
});
~~~

شغّل السيرفر في ترمنال تاني ([[node server.mjs]])، وشغّله من جديد قبل كل تجربة (الأعضاء اللي بيتضافوا بيفضلوا فيه). وفي PowerShell المتغيرات بتتكتب كده: [[$env:COUNT="5"; $env:FINALLY="0"; node --test shared.test.mjs]].

~~~text COUNT=5 FINALLY=0 node --test shared.test.mjs
✖ opening the page writes nothing (2131.8897ms)
✖ add a member (1607.8976ms)
ℹ pass 0
ℹ fail 2
~~~

~~~text COUNT=5 FINALLY=1 node --test shared.test.mjs
✖ opening the page writes nothing (2080.6183ms)
✔ add a member (113.4045ms)
ℹ pass 1
ℹ fail 1
~~~

[[finally]] بتتنفّذ سواء اللي فوقها عدّى أو رمى خطأ. من غيرها، أول [[expect]] يقع بينطّ على سطر التنضيف، والاختبار اللي بعده يقع معاه لسبب مالوش علاقة: عيب واحد شكله عيبين، وانت بتبدأ بالغلط منهم.

**وليه مع [[playwright test]] مش هتشوفها؟** لأنه لما اختبار يقع بيقفل الـ worker كله ويبدأ واحد جديد، و [[beforeAll]] بتتنفّذ تاني بصفحة جديدة. جرّبتها: نفس الكود من غير [[finally]] وقع منه واحد بس. يعني الأداة سترت عليك، مش الكود سليم.` },
          ],
          ref: [
            { t: "Playwright: Mock APIs", url: "https://playwright.dev/docs/mock" },
            { t: "Playwright: Dialogs", url: "https://playwright.dev/docs/dialogs" },
            { t: "Playwright: Test isolation", url: "https://playwright.dev/docs/browser-contexts" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const r = new Response(null, { status: 202 });
try { await r.json(); } catch (e) { console.log(r.ok, e.name + ": " + e.message); }`, expect: [R`true SyntaxError: Unexpected end of JSON input`] },
          ],
        },
        {
          cmd: "toBeVisible مش معناه باين",
          title: R`الاختبار بيقول الرسالة ظهرت، والناس مش شايفاها`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`[[toBeVisible]] و [[toHaveText]]` }, { to: "css/z-index", why: R`مين بيترسم فوق مين` }],
          learn: R`تعرف [[toBeVisible]] بيفحص إيه بالظبط وإيه لأ، وتكتب فحص بيسأل عن البكسل، وتسأل الخاصية السؤال اللي المستخدم سأله.`,
          out: R`٦ طرق بيستخبى بيها عنصر: [[toBeVisible]] مسك واحدة، و [[seen()]] مسك الستة كلهم. ونفس الرسالة اتصلّحت مرتين، لأن أول تصليح كان بيجاوب على سؤال تاني.`,
          desc: R`صفحة وصفة فيها زرار «احفظ الوصفة»، وبعده بتظهر رسالة «الوصفة اتحفظت». الاختبار أخضر من يوم ما اتكتب. والناس بتشتكي: «بدوس احفظ ومحصلش حاجة»، وبيحفظوا نفس الوصفة ٤ مرات.

الاختبار بيأكد اللي إحنا **افترضناه**: العنصر موجود وليه مقاس. مسألش اللي المستخدم بيسأله: **أنا شايفه؟**`,
          example: R`await page.getByRole("button", { name: "احفظ الوصفة" }).click();
await expect(page.getByRole("status")).toHaveText("الوصفة اتحفظت");
expect(await seen(page.getByRole("status"))).toBe(true);`,
          lines: [
            R`Playwright بينزّل الصفحة لحد الزرار الأول، زي ما المستخدم بيعمل. وده مهم: الرسالة لازم تبان **من هنا**.`,
            R`الكلام مظبوط؟ ده بيقرا من الـ HTML، مش من الشاشة.`,
            R`وباين؟ [[seen]] بتاخد صورة، وتخفي العنصر، وتاخد صورة تانية. لو مفيش بكسل اتغيّر، محدش كان شايفه.`,
          ],
          try: R`خد رسالة نجاح أو خطأ في مشروعك، وافتح الصفحة على موبايل (أو [[Device Toolbar]]) ونزّل لحد الزرار ودوس. شايفها من غير ما تطلع لفوق؟`,
          flag: "script",
          deep: {
            why: R`رسالة محدش شايفها أسوأ من مفيش رسالة: الفريق مطمّن إن المستخدم بيتقاله، والمستخدم بيعيد نفس الحاجة وبيعمل ٤ نسخ. والاختبار الأخضر بيمنع حد يدوّر.`,
            how: R`[[toBeVisible]] عند Playwright ليه تعريف محدد: العنصر ليه مربع مش فاضي، ومفيش [[visibility: hidden]]. وبس. مبيسألش: متغطّي؟ لونه زي الخلفية؟ شفاف؟ بره الشاشة؟

[[toBeInViewport]] بتزوّد سؤال: جوه الجزء اللي باين من الصفحة؟ و [[elementFromPoint]] بيزوّد: مين فوق في النقطة دي؟ والمقارنة بالبكسل بتسأل السؤال الأخير: وجوده فرق في اللي اترسم؟`,
            when: R`الرسايل اللي بيتبني عليها قرار: اتحفظ، واترفض، وفيه خطأ، والسعر النهائي. وأي حاجة [[position: absolute]] أو [[fixed]] أو ليها [[z-index]]. مش لازم لكل عنصر في الصفحة.`,
            mistakes: R`تصدّق كلمة visible بمعناها في القاموس. تجرّب على شاشة كبيرة من غير scroll، وده شكل محدش بيستخدمه. تقول «أيوه الميزة شغالة» من اسم الدالة من غير ما تجرّب السؤال نفسه. وتقارن صور صفحة كاملة فيها ساعة أو إعلان بيتحرك (آخر تمرين).`
          },
          teach: R`## الصفحة

فولدر جديد، والتسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~html recipe.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>وصفة الشهر</title>
<style>
  body { margin: 0; font: 16px/24px system-ui; background: #fff; }
  header { position: sticky; top: 0; z-index: 10; height: 56px; line-height: 56px; padding: 0 16px; background: #7c2d12; color: #fff; }
  main { padding: 16px; }
  li { height: 60px; }
  #toast { position: absolute; top: 8px; left: 16px; z-index: 5; padding: 8px 16px; background: #fde68a; color: #1c1917; }
</style>
</head>
<body>
<header>مطبخ نهى</header>
<main>
  <h1>أم علي</h1>
  <ol><li>قطّع الرقاق</li><li>سخّن اللبن</li><li>زوّد المكسرات</li><li>حطها في الصينية</li><li>صب اللبن</li><li>الفرن ٢٠ دقيقة</li><li>سيبها تهدى</li><li>قدّمها</li></ol>
  <button>احفظ الوصفة</button>
</main>
<div id="toast" role="status" hidden>الوصفة اتحفظت</div>
<script>
  document.querySelector("button").onclick = () => { document.querySelector("#toast").hidden = false; };
</script>
</body>
</html>
~~~

الهيدر [[sticky]]: بيفضل لازق فوق وانت بتنزل. والرسالة [[absolute]] في أول الصفحة، و [[hidden]] لحد ما تدوس.

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 10_000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", viewport: { width: 400, height: 480 } },
});
~~~

الشاشة ٤٠٠ × ٤٨٠، قريبة من موبايل والكيبورد مفتوح.

~~~js tests/save.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test("saving shows a message", async ({ page }) => {
  await page.goto(pathToFileURL(process.env.FILE ?? "recipe.html").href);
  await page.getByRole("button", { name: "احفظ الوصفة" }).click();
  await expect(page.getByRole("status")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("الوصفة اتحفظت");
  await page.screenshot({ path: "after-save.png" });
});
~~~

~~~text npx playwright test save
  ok 1 tests\save.spec.mjs:4:1 › saving shows a message (921ms)
~~~

## العرض: افتح الصورة

السطر الأخير بيحفظ [[after-save.png]]. افتحها: الهيدر، والخطوات، والزرار. **مفيش رسالة.** والاختبار لسه قايل إنها [[visible]].

## التضييق: مش موجودة، ولا مش باينة؟

الكلام اتأكدنا منه ([[toHaveText]] عدّت)، فهي موجودة في الصفحة. يبقى حاجة من دول: متغطّية، أو شفافة، أو لونها زي الخلفية، أو بره الشاشة. بدل ما نجرّب واحدة واحدة، نسأل كل فحص عن كل حالة ونشوف مين بيمسك إيه.

### الأداة: [[seen]]

~~~js seen.mjs
// does the visitor see it right now? hide it for a moment: if no pixel changes, nobody was seeing it
export async function seen(locator) {
  const page = locator.page();
  const el = await locator.elementHandle();
  const shot = () => page.screenshot({ animations: "disabled" });
  const before = await shot();
  const old = await el.evaluate((e) => { const v = e.style.visibility; e.style.visibility = "hidden"; return v; });
  const without = await shot();
  await el.evaluate((e, v) => { e.style.visibility = v; }, old);
  return !before.equals(without);
}
~~~

الفكرة في سطر: **لو خفيته ومفيش بكسل اتغيّر، يبقى محدش كان شايفه.**

- [[page.screenshot()]] بترجّع الصورة كـ [[Buffer]] (بايتات). و [[animations: "disabled"]] بتوقّف أي حركة عشان متفرقش بين الصورتين.
- [[visibility: hidden]] بتخفي العنصر وتسيب مكانه، فالباقي مبيتحركش. لو استخدمنا [[display: none]]، الصفحة كلها كانت هتطلع لفوق والصور هتختلف دايمًا.
- [[before.equals(without)]] مقارنة بايت ببايت.
- حدّها: عنصر جواه ابن عليه [[visibility: visible]] مكتوبة بالإيد مش هيستخبى معاه، فالأداة هتقول «مش باين» وهو باين. اسألها عن الابن نفسه.
- [[elementHandle()]]: إيد ماسكة **العنصر نفسه**. وده مش اختياري، ودي قصته:

~~~js trap.mjs
import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.setContent('<p role="status">اتحفظت</p>');
const byRole = page.getByRole("status"), byCss = page.locator("[role=status]");
console.log("before:", await byRole.count(), await byCss.count());
await byRole.evaluate((el) => { el.style.visibility = "hidden"; });
console.log("hidden:", await byRole.count(), await byCss.count());
await browser.close();
~~~

~~~text node trap.mjs
before: 1 1
hidden: 0 1
~~~

أول نسخة من [[seen]] كانت بتستخدم الـ locator في الآخر عشان ترجّع العنصر، ووقفت ١٠ ثواني وماتت. السبب: الـ locator بيدوّر **من جديد** كل مرة، و [[getByRole]] مبيشوفش اللي مخفي. خفيناه، فبقى مش موجود بالنسبة له، ومعرفناش نرجّعه.

### ٧ حالات × ٤ فحوصات

~~~js ways.mjs
import { chromium, expect } from "@playwright/test";
import { seen } from "./seen.mjs";

const css = {
  "normal": "",
  "display: none": "display: none",
  "opacity: 0": "opacity: 0",
  "white on white": "background: #fff; color: #fff",
  "behind the header": "top: 8px; z-index: 5",
  "below the screen": "top: 900px",
  "left: -999px": "left: -999px",
};
const yes = (promise) => promise.then(() => "yes", () => "no");
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 400, height: 480 } });
console.log("".padEnd(20) + "toBeVisible  toBeInViewport  on top  seen");
for (const [name, style] of Object.entries(css)) {
  await page.setContent($__bt<body style="margin:0;height:1200px"><header style="position:fixed;inset:0 0 auto;height:56px;background:#7c2d12;z-index:10"></header>
    <p role="status" style="position:absolute;top:72px;left:16px;margin:0;background:#fde68a;z-index:20;$__{style}">الوصفة اتحفظت</p>$__bt);
  const message = page.locator("[role=status]");
  const top = await message.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
  });
  console.log(name.padEnd(20)
    + (await yes(expect(message).toBeVisible({ timeout: 300 }))).padEnd(13)
    + (await yes(expect(message).toBeInViewport({ timeout: 300 }))).padEnd(16)
    + (top ? "yes" : "no").padEnd(8) + (await seen(message) ? "yes" : "no"));
}
await browser.close();
~~~

~~~text node ways.mjs
                    toBeVisible  toBeInViewport  on top  seen
normal              yes          yes             yes     yes
display: none       no           no              no      no
opacity: 0          yes          yes             yes     no
white on white      yes          yes             yes     no
behind the header   yes          yes             no      no
below the screen    yes          no              no      no
left: -999px        yes          no              no      no
~~~

من ٦ حالات محدش هيشوف فيها حاجة، [[toBeVisible]] مسك **واحدة**. دي مش غلطة في Playwright: الاسم أوسع من اللي بيتفحص، والوثائق كاتبة التعريف بالظبط.

---

## السبب الأول والتصليح الأول

الرسالة [[top: 8px]] و [[z-index: 5]]، والهيدر [[z-index: 10]] وطوله ٥٦: مغطّيها بالكامل. انسخ الصفحة لـ [[recipe-2.html]] وغيّر السطر:

~~~css recipe-2.html (السطر اللي اتغيّر)
  #toast { position: absolute; top: 72px; left: 16px; z-index: 20; padding: 8px 16px; background: #fde68a; color: #1c1917; }
~~~

فتحناها على اللابتوب، ودوسنا، والرسالة ظهرت. خلصنا؟

## اسأل السؤال اللي المستخدم سأله

المستخدم مقالش «الرسالة ورا الهيدر». قال «**بدوس احفظ** ومحصلش حاجة». وهو بيدوس احفظ وهو فين؟ تحت، بعد ما نزّل ٨ خطوات. فالاختبار لازم يقف في نفس المكان، على نفس الشاشة:

~~~js tests/seen.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { seen } from "../seen.mjs";

for (const height of [900, 480]) {
  test($__btthe visitor sees the message, screen height $__{height}$__bt, async ({ page }) => {
    await page.setViewportSize({ width: 400, height });
    await page.goto(pathToFileURL(process.env.FILE ?? "recipe.html").href);
    await page.getByRole("button", { name: "احفظ الوصفة" }).click();
    await expect(page.getByRole("status")).toHaveText("الوصفة اتحفظت");
    expect(await seen(page.getByRole("status"))).toBe(true);
  });
}
~~~

~~~text FILE=recipe.html npx playwright test seen (مختصر)
  x  1 the visitor sees the message, screen height 900 (441ms)
  x  2 the visitor sees the message, screen height 480 (992ms)
~~~

~~~text FILE=recipe-2.html npx playwright test seen (مختصر)
  ok 1 the visitor sees the message, screen height 900 (424ms)
  x  2 the visitor sees the message, screen height 480 (337ms)
~~~

(الشكل ده لـ bash. في PowerShell: [[$env:FILE="recipe-2.html"; npx playwright test]]، وبعدها [[Remove-Item Env:FILE]].)

على شاشة طويلة ([[900]]) تمام. على الموبايل لأ: [[absolute]] بتتحسب من أول **الصفحة**، والمستخدم نازل تحت، فالرسالة ظهرت فوق بره الشاشة. التصليح الأول حل نص المشكلة، ولو كنا جرّبنا على اللابتوب بس كنا هنقفل البلاغ والناس لسه بتشتكي.

## التصليح التاني

~~~css recipe-3.html (السطر اللي اتغيّر)
  #toast { position: fixed; top: 72px; left: 16px; z-index: 20; padding: 8px 16px; background: #fde68a; color: #1c1917; }
~~~

[[fixed]] بتتحسب من **الشاشة** مش الصفحة.

~~~text FILE=recipe-3.html npx playwright test
  ok 1 tests\save.spec.mjs:4:1 › saving shows a message (1.1s)
  ok 2 tests\seen.spec.mjs:6:3 › the visitor sees the message, screen height 900 (461ms)
  ok 3 tests\seen.spec.mjs:6:3 › the visitor sees the message, screen height 480 (352ms)
~~~

**بدايل مرفوضة:** نطلّع المستخدم لأول الصفحة بعد الحفظ (بيضيّع مكانه). ونعمل [[alert()]] (بيوقّف الصفحة عشان خبر كويس). **وبديل كويس:** نكتب الرسالة جنب الزرار نفسه، من غير [[position]] خالص.

## قاعدة لأي سؤال «هي بتعمل كذا؟»

حد سألك: «الرسالة بتبان على الموبايل؟». فيه إجابتين بـ «أيوه»:

- أيوه، فيه عنصر اسمه toast وعليه اختبار. دي إجابة على **الاسم**.
- أيوه، فتحت على ٤٠٠ × ٤٨٠، ونزلت، ودوست، ودي الصورة. دي إجابة على **السؤال**.

الأولى هي اللي خلّت البلاغ يقعد شهور. لو مجرّبتش، قول «معتقد آه، ومجرّبتهاش من تحت».`,
          sol: R`لو مش شايفها: [[position: fixed]]، أو اكتبها جنب الزرار. واتأكد إن عليها [[role="status"]] عشان قارئ الشاشة يقراها كمان، ده «باين» بالنسبة لناس تانية.

اتشغّل على Playwright 1.66 و Chrome 159 على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اشرحها:** زميلك شاف الجدول وقال «يبقى [[toBeVisible]] مالهاش لازمة، نشيلها ونحط [[seen]] في كل حتة». رد عليه في ٣ سطور.`, done: R`كتبت حاجة [[toBeVisible]] بتعملها و [[seen]] مبتعملهاش، وتمن [[seen]].`, sol: R`رد نموذجي:

> [[toBeVisible]] بتستنى لوحدها لحد ما العنصر يظهر، ورخيصة، وبتمسك أشهر حالة: الكود معملش حاجة أصلًا. [[seen]] بتاخد صورتين وبتجاوب مرة واحدة، فلازم تيجي **بعدها** مش بدالها. هنحطها على الرسايل اللي المستخدم بياخد عليها قرار، مش على كل عنوان في الصفحة.

ولو حطيتها لوحدها من غير [[expect]] قبلها، هتقيس قبل ما الرسالة تظهر وتقولك «مش باينة»، وده رجوع لدرس «استنى علامة مش مدة».` },
            { lvl: 'تطبيق', t: R`**لاقي العيب بالاختبار:** صفحة الاشتراك شغالة من سنة، ومن أسبوع زوّدنا وضع غامق. اكتب اختبار واحد بيتشغّل على الوضعين، وقول مين فيهم فيه عيب، وصلّحه.

~~~html dark.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>اشتراكك</title>
<style>
  :root { color-scheme: light dark; }
  body { font: 16px/24px system-ui; background: #fff; color: #1c1917; }
  @media (prefers-color-scheme: dark) { body { background: #1c1917; color: #fafaf9; } }
  .note { color: #1c1917; }
</style>
</head>
<body>
<h1>اشتراكك</h1>
<p class="note">بيتجدد يوم ٣ من كل شهر</p>
</body>
</html>
~~~`, done: R`اختبار وقع على وضع واحد بس، وبعد التصليح ٢ من ٢.`, sol: R`~~~js tests/dark.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { seen } from "../seen.mjs";

for (const colorScheme of ["light", "dark"]) {
  test($__btthe renewal day can be read, $__{colorScheme}$__bt, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto(pathToFileURL("dark.html").href);
    const note = page.getByText("بيتجدد يوم");
    await expect(note).toBeVisible();
    expect(await seen(note)).toBe(true);
  });
}
~~~

~~~text npx playwright test dark (مختصر)
  ok 1 the renewal day can be read, light (1.1s)
  x  2 the renewal day can be read, dark (525ms)
~~~

[[.note]] لونها [[#1c1917]] مكتوب بإيد، وخلفية الوضع الغامق نفس اللون بالظبط. الكلام موجود، و [[toBeVisible]] قالت آه.

**التصليح:** امسح سطر [[.note]]، فتاخد لونها من [[body]] في الوضعين:

~~~text بعد ما اتمسح
  ok 1 the renewal day can be read, light (1.1s)
  ok 2 the renewal day can be read, dark (423ms)
~~~

[[emulateMedia({ colorScheme })]] بتقول للصفحة إن الجهاز غامق أو فاتح.

حدود الأداة: لون **قريب** من الخلفية (رمادي على رمادي) هيعدّي، لأن فيه بكسل اتغيّر. قابلية القراية فحص تاني: التباين، وأداته [[@axe-core/playwright]] ليها درس في التاب ده.` },
            { lvl: 'تحدي', t: R`**اكسر [[seen]]:** صفحة فيها عدّاد بيتغيّر كل ١٠ مللي، وعنصر [[opacity: 0]]. [[seen]] هتقول إيه على العنصر المخفي؟ وليه؟ اكتب نسخة أحسن.`, done: R`القديمة قالت [[true]] على عنصر محدش شايفه، والجديدة قالت [[false]]، ولما سألتها على العدّاد نفسه قالت إنها مش عارفة.`, sol: R`~~~js clock.mjs
import { chromium } from "@playwright/test";
import { seen } from "./seen.mjs";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 400, height: 200 } });
await page.setContent($__bt<p id="clock"></p><p id="ghost" style="opacity:0">مش باين</p>
  <script>setInterval(() => { clock.textContent = performance.now().toFixed(0); }, 10);</script>$__bt);
const ghost = page.locator("#ghost");
console.log("whole page:", await seen(ghost));

async function seenHere(locator) {
  const el = await locator.elementHandle();
  const clip = await el.boundingBox();
  const shot = () => page.screenshot({ animations: "disabled", clip });
  const before = await shot();
  const again = await shot();
  if (!before.equals(again)) return "cannot tell: it changes by itself";
  await el.evaluate((e) => { e.style.visibility = "hidden"; });
  const without = await shot();
  await el.evaluate((e) => { e.style.visibility = ""; });
  return !before.equals(without);
}
console.log("only its box:", await seenHere(ghost));
console.log("the clock:", await seenHere(page.locator("#clock")));
await browser.close();
~~~

~~~text node clock.mjs
whole page: true
only its box: false
the clock: cannot tell: it changes by itself
~~~

الصورتين اختلفوا بسبب **العدّاد**، والأداة نسبت الفرق للعنصر. نفس غلطة أي تجربة فيها حاجتين بيتغيّروا مع بعض.

تصليحين:

- [[clip]]: صوّر مربع العنصر بس. العدّاد بره المربع.
- صورتين من غير ما نغيّر حاجة. لو مختلفين لوحدهم، المقياس مينفعش هنا، والأمانة إنه يقول «مش عارف» مش يخمّن.

[[clip]] ليها تمن: [[boundingBox()]] لعنصر بره الشاشة بيرجّع مكان بره الصورة، والتصوير بيرمي خطأ. فافحص [[toBeInViewport]] الأول.` },
          ],
          ref: [
            { t: "Playwright: Actionability (تعريف Visible)", url: "https://playwright.dev/docs/actionability" },
            { t: "Playwright: LocatorAssertions", url: "https://playwright.dev/docs/api/class-locatorassertions" },
            { t: "MDN: position", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`// a tiny screen: the last painted layer wins
const paint = (layers) => [0, 1, 2, 3].map((x) => layers.filter((l) => l.on && x >= l.from && x <= l.to).at(-1)?.color ?? "white");
const seen = (layers, name) => {
  const hide = layers.map((l) => (l.name === name ? { ...l, on: false } : l));
  return paint(layers).join() !== paint(hide).join();
};
const toast = { name: "toast", from: 1, to: 2, color: "gold", on: true }, header = { name: "header", from: 0, to: 3, color: "brown", on: true };
console.log("toast on top:", seen([header, toast], "toast"), "| under the header:", seen([toast, header], "toast"), "| white on white:", seen([{ ...toast, color: "white" }], "toast"));`, expect: [R`toast on top: true | under the header: false | white on white: false`] },
          ],
        },
        {
          cmd: "صفحة الشكر مش دليل",
          title: R`الفورم شغال والزائر شاف «حجزك وصل»، والجدول فاضي`,
          pre: [{ to: "web/Network", why: R`هتشوف الطلب اتبعت ولا لأ` }, { to: "quality/احفظ وافتح تاني", why: R`نفس الفكرة: رسالة النجاح مش هي النجاح` }],
          learn: R`تتبع بيان من الفورم لحد الصف في الجدول، وتكتب اختبار آخره الصف مش الصفحة، وتمنع نسخة تجريبية تتنشر على إنها حقيقية.`,
          out: R`٣ نسخ من نفس الفورم، وكلهم بيقولوا شكرًا: الأولى مبتبعتش حاجة، والتانية بتبعت ومبتقراش الرد، والتالتة شكرًا فيها معناها صف.`,
          desc: R`موقع مركز لغات فيه فورم «احجز حصة تجربة». جرّبناه: كتبنا الاسم والموبايل، ودوسنا، وطلعت «شكرًا، حجزك وصل». سلّمنا الموقع. بعد أسبوعين صاحب المركز سأل: ليه مفيش ولا حجز؟

محدش كدب. بس كل واحد بص على **صفحة الشكر**، ومحدش بص في الجدول.`,
          example: R`await expect(page.getByRole("heading")).toHaveText("شكرًا، حجزك وصل");
expect(rowsOf(name)).toEqual([{ name, phone: "01000000001" }]);`,
          lines: [
            R`نص الدليل: الزائر اتقاله إن الحجز وصل.`,
            R`النص التاني: الصف موجود فعلًا، مرة واحدة، وبنفس البيانات. [[rowsOf]] بتقرا من قاعدة البيانات على طول، مش من الموقع.`,
          ],
          try: R`افتح أي فورم انت عامله، وافتح تاب Network، وابعته ببيانات تجربة. فيه طلب [[POST]]؟ رجع كام؟ والصف وصل فين؟ التلات إجابات لازم تيجي من ٣ أماكن مختلفة.`,
          flag: "script",
          deep: {
            why: R`الغلطة دي بتكلّف من أول ساعة ومبتبانش. زائر الفورم وقع قدامه هيكلمك. زائر شاف «شكرًا» هيستنى مكالمة مش هتيجي، وبعدين يروح لحد تاني.`,
            how: R`الفورم رحلة من ٤ محطات: المتصفح يبعت، والسيرفر يستقبل ويفحص، والصف يتكتب، والزائر يتقاله. صفحة الشكر المفروض تبقى **نتيجة** للمحطات اللي قبلها. في الكود ده هي مجرد صفحة بتتفتح: مفيش سطر بيربط ظهورها بإن الصف اتكتب.

والوضع التجريبي (demo) فكرة كويسة وقت التصميم. مشكلته لما شكله يبقى **زي** الحقيقي بالظبط، فمحدش يعرف هو في أنهي واحد.`,
            when: R`قبل تسليم أي موقع فيه فورم. وبعد أي تغيير في عنوان الخدمة أو مفتاحها. وأول ما حد يقول «مفيش طلبات بقالها فترة».`,
            mistakes: R`تختبر لحد صفحة الشكر وبس. [[console.warn("demo mode")]]: محدش بيفتح الـ Console في موقع اتسلّم. تعتبر [[fetch]] اللي ماوقعتش يعني نجحت: هي مبتقعش مع 400 ولا 500. وتجرّب ببيانات سليمة بس.`
          },
          teach: R`## الموقع

فولدر جديد، والتسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~html site/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>حصة تجربة مجانية</title></head>
<body>
<h1>احجز حصة تجربة</h1>
<form>
  <label>الاسم <input name="name" required></label>
  <label>الموبايل <input name="phone" required></label>
  <button>احجز</button>
</form>
<p role="alert"></p>
<script src="config.js"></script>
<script src="form.js"></script>
</body>
</html>
~~~

~~~js site/config.js
window.SITE = { endpoint: "" };
~~~

~~~js site/form.js
const form = document.querySelector("form");
form.onsubmit = async (e) => {
  e.preventDefault();
  if (!SITE.endpoint) return location.assign("thanks.html");   // no service yet: just show the page
  await fetch(SITE.endpoint, { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
  location.assign("thanks.html");
};
~~~

~~~html site/thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>شكرًا</title></head>
<body><h1>شكرًا، حجزك وصل</h1><p>هنكلمك خلال يوم</p></body>
</html>
~~~

[[config.js]] فيه عنوان الخدمة اللي بتستقبل الحجوزات. [[FormData]] بتلم الخانات، و [[Object.fromEntries]] بتحوّلها لـ object عادي.

والسيرفر، ومعاه قاعدة بيانات SQLite في ملف:

~~~js server.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const [site = "site", port = "4330"] = process.argv.slice(2);
const db = new DatabaseSync("bookings.db");
db.exec("CREATE TABLE IF NOT EXISTS bookings (id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL)");

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
const json = (res, code, data) => res.writeHead(code, { "content-type": "application/json" }).end(JSON.stringify(data));

async function handle(req, res) {
  if (req.method === "POST" && req.url === "/api/bookings") {
    let body = "";
    for await (const chunk of req) body += chunk;
    let b;
    try { b = JSON.parse(body); } catch { return json(res, 400, { error: "not JSON" }); }
    if (typeof b?.name !== "string" || !b.name.trim() || typeof b.phone !== "string" || !/^01\d{9}$/.test(b.phone)) return json(res, 400, { error: "الاسم والموبايل مطلوبين" });
    const { lastInsertRowid } = db.prepare("INSERT INTO bookings (name, phone) VALUES (?, ?)").run(b.name.trim(), b.phone);
    return json(res, 201, { id: Number(lastInsertRowid) });
  }
  const name = path.basename(new URL(req.url, "http://x").pathname) || "index.html";
  const file = path.join(site, name);
  if (!fs.existsSync(file)) return res.writeHead(404).end("not found");
  res.writeHead(200, { "content-type": types[path.extname(file)] }).end(fs.readFileSync(file));
}
// one broken request fails alone, the site stays open
http.createServer((req, res) => handle(req, res).catch((e) => { console.error(e.message); res.destroy(); })).listen(Number(port), "127.0.0.1", () => console.log($__bt$__{site} on http://127.0.0.1:$__{port}$__bt));
~~~

- [[node:sqlite]] جاية مع Node 24 من غير تسطيب.
- [[?]] في الـ [[INSERT]]: القيم بتتبعت لوحدها، فاسم فيه علامات SQL مبيبوظش حاجة.
- الرد [[201]] ومعاه رقم الصف، و [[400]] لو الموبايل مش ١١ رقم بيبدأ بـ 01.
- [[typeof b.phone !== "string"]] قبل الـ regex: [[.test()]] بتحوّل أي حاجة لنص، فـ [[{"phone":["01000000001"]}]] كانت بتعدّي منها، وتوصل للـ [[INSERT]] قايمة مش نص، والسيرفر يقع. و [[handle(…).catch(…)]] بتخلّي أي خطأ تاني يوقّع الطلب بتاعه بس.
- [[path.basename]] بتاخد آخر جزء من العنوان بس، فمحدش يخرج من فولدر الموقع.

~~~js rows.mjs
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("bookings.db");
console.table(db.prepare("SELECT * FROM bookings").all());
~~~

## الاختبار اللي طمّنّا

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

const site = process.env.SITE ?? "site";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 10_000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", baseURL: "http://127.0.0.1:4330" },
  webServer: { command: $__btnode server.mjs $__{site}$__bt, url: "http://127.0.0.1:4330" },
});
~~~

~~~js tests/looks-fine.spec.mjs
import { test, expect } from "@playwright/test";

test("booking says thanks", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("الاسم").fill("عادل");
  await page.getByLabel("الموبايل").fill("01000000001");
  await page.getByRole("button", { name: "احجز" }).click();
  await expect(page.getByRole("heading")).toHaveText("شكرًا، حجزك وصل");
});
~~~

~~~text npx playwright test looks
  ok 1 tests\looks-fine.spec.mjs:3:1 › booking says thanks (962ms)
~~~

~~~text node rows.mjs
┌─────────┐
│ (index) │
├─────────┤
└─────────┘
~~~

أخضر، والجدول فاضي.

---

## التضييق: الحجز وقف في أنهي محطة؟

ابدأ من النص، بسؤال بيقسم الرحلة نصين: **فيه طلب خرج من المتصفح أصلًا؟** بإيدك من تاب Network، أو بسكربت:

~~~js requests.mjs
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("request", (r) => console.log(r.method().padEnd(5), new URL(r.url()).pathname));
await page.goto("http://127.0.0.1:4330/");
await page.getByLabel("الاسم").fill("عادل");
await page.getByLabel("الموبايل").fill("01000000001");
console.log("--- click");
await page.getByRole("button", { name: "احجز" }).click();
await page.waitForURL("**/thanks.html");
await browser.close();
~~~

~~~text node requests.mjs
GET   /
GET   /config.js
GET   /form.js
--- click
GET   /thanks.html
~~~

(السكربت ده محتاج [[node server.mjs]] شغال في ترمنال تاني. اقفله بـ [[Ctrl+C]] بعده: [[npx playwright test]] بيشغّل سيرفره بنفسه على نفس البورت.)

بعد الضغطة فيه طلب واحد: صفحة الشكر. **مفيش [[POST]].** يبقى السيرفر وقاعدة البيانات بريئين، ومش محتاج تفتحهم. المشكلة في المتصفح، وفي ملف من اتنين.

[[form.js]]: لو مفيش [[endpoint]]، روح لصفحة الشكر. و [[config.js]]: [[endpoint: ""]].

**السبب:** سطر اتكتب أيام التصميم، قبل ما يبقى فيه خدمة. والموقع اتنشر والخانة لسه فاضية.

---

## التصليح السهل، وليه مش كفاية

املا الخانة. انسخ [[site]] لـ [[site-2]]:

~~~js site-2/config.js
window.SITE = { endpoint: "/api/bookings" };
~~~

والمرة دي اختبار آخره الصف، ومعاه السؤال العكسي: **لو مفيش صف، يبقى مفيش شكرًا.**

~~~js tests/lands.spec.mjs
import { test, expect } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("bookings.db");
const rowsOf = (name) => db.prepare("SELECT name, phone FROM bookings WHERE name = ?").all(name).map((r) => ({ ...r }));

async function book(page, name, phone) {
  await page.goto("/");
  await page.getByLabel("الاسم").fill(name);
  await page.getByLabel("الموبايل").fill(phone);
  await page.getByRole("button", { name: "احجز" }).click();
}

test("thanks means there is a row", async ({ page }) => {
  const name = "تجربة " + Date.now();
  await book(page, name, "01000000001");
  await expect(page.getByRole("heading")).toHaveText("شكرًا، حجزك وصل");
  expect(rowsOf(name)).toEqual([{ name, phone: "01000000001" }]);
});

test("no row means no thanks", async ({ page }) => {
  const name = "تجربة " + Date.now();
  await book(page, name, "0100 000");
  await expect(page.getByRole("alert")).toHaveText("الاسم والموبايل مطلوبين");
  expect(rowsOf(name)).toEqual([]);
});
test.afterAll(() => db.exec("DELETE FROM bookings WHERE name LIKE 'تجربة %'"));
~~~

- الاسم فيه [[Date.now()]]، فكل تشغيلة بتدوّر على صفها هي.
- [[{ ...r }]] بتحوّل صف SQLite لـ object عادي عشان [[toEqual]].
- [[afterAll]] بيمسح صفوف التجربة. لو قاعدة البيانات حقيقية، ده مش اختياري.

~~~text SITE=site-2 npx playwright test lands (مختصر)
  ok 1 tests\lands.spec.mjs:14:1 › thanks means there is a row (795ms)
  x  2 tests\lands.spec.mjs:21:1 › no row means no thanks (1.9s)
~~~

(الشكل ده لـ bash. في PowerShell: [[$env:SITE="site-2"; npx playwright test]]، وبعدها [[Remove-Item Env:SITE]].)

موبايل ناقص: السيرفر رفضه بـ [[400]]، والزائر شاف «شكرًا». الكود بيعمل [[await fetch]] وبعدها على طول صفحة الشكر، ومبصّش على الرد. و [[fetch]] مبترميش خطأ مع 400 ولا 500: هي نجحت في إنها **توصّل وترجّع رد**.

لو كنا وقفنا عند ملء الخانة، كنا هنخسر حجوزات أقل، وهيبقى أصعب بكتير إننا نلاحظ.

## التصليح كله

انسخ [[site-2]] لـ [[site-3]]، وده [[form.js]] الجديد:

~~~js site-3/form.js
const form = document.querySelector("form"), button = form.querySelector("button");
const say = (text) => { document.querySelector("[role=alert]").textContent = text; };

form.onsubmit = async (e) => {
  e.preventDefault();
  if (!SITE.endpoint) return say("نسخة تجريبية: الحجز ده مش هيتسجل");
  button.disabled = true;
  say("");
  try {
    const r = await fetch(SITE.endpoint, { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const data = await r.json().catch(() => null);
    if (r.status === 201 && Number.isInteger(data?.id)) return location.assign("thanks.html?booking=" + data.id);
    say(r.status === 400 && data?.error ? data.error : "الحجز متسجلش، كلمنا على الموبايل");
  } catch {
    say("مفيش اتصال، الحجز متسجلش. جرّب تاني");
  }
  button.disabled = false;
};
~~~

| السطر | ليه |
|---|---|
| [[if (!SITE.endpoint) return say(…)]] | الوضع التجريبي لسه موجود، بس شكله مختلف وبيقول على نفسه |
| [[button.disabled = true]] | ضغطتين ورا بعض = حجز واحد (تاني تمرين) |
| [[r.json().catch(() => null)]] | رد مش JSON (صفحة خطأ من الاستضافة) ميوقّعش الكود |
| [[r.status === 201 && Number.isInteger(data?.id)]] | شكرًا ليها شرط: السيرفر قال «اتعمل» **ومعاه رقم الصف** |
| [[r.status === 400 && data?.error]] | رسالة السيرفر بتتعرض للزائر في 400 بس. تفاصيل 500 متخصّهوش |
| [[catch]] | النت قطع: الزائر لازم يعرف إن الحجز متسجلش |

~~~text SITE=site-3 npx playwright test lands
  ok 1 tests\lands.spec.mjs:14:1 › thanks means there is a row (991ms)
  ok 2 tests\lands.spec.mjs:21:1 › no row means no thanks (372ms)
~~~

**بدايل مرفوضة:** نشيل الوضع التجريبي خالص (المصمم محتاجه). ونكتب تحذير في الـ Console (محدش هيشوفه).

---

## ميرجعش تاني: بوابة قبل الرفع

الاختبار بيشتغل على جهازك بإعدادات جهازك. اللي بيتنشر ممكن يكون غيرها. فالفحص ده بيقرا الملف اللي **هيترفع فعلًا**:

~~~js check-site.mjs
// node check-site.mjs <folder>: refuses a site whose form goes nowhere. Run it before the upload
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const window = {};
vm.runInNewContext(fs.readFileSync(path.join(process.argv[2], "config.js"), "utf8"), { window });
const endpoint = window.SITE?.endpoint;
if (typeof endpoint !== "string" || !/^(https:\/\/|\/(?!\/))[^\s]+/.test(endpoint)) {
  console.error($__btSTOP: endpoint is $__{JSON.stringify(endpoint)}, bookings would be lost$__bt);
  process.exit(1);
}
console.log("ok, bookings go to", endpoint);
~~~

[[vm.runInNewContext]] بتشغّل [[config.js]] في صندوق لوحده، وتدّيه [[window]] فاضية يكتب فيها. (ده عزل للأسامي مش حماية: شغّله على ملفك انت بس.) والـ regex بتقبل [[https://…]] أو مسار بيبدأ بـ [[/]] واحدة. [[//host/x]] مرفوضة، لأن المتصفح بيفهمها موقع تاني خالص.

~~~text node check-site.mjs site
STOP: endpoint is "", bookings would be lost
exit 1
~~~

~~~text node check-site.mjs site-3
ok, bookings go to /api/bookings
exit 0
~~~

حطه قبل أمر الرفع بـ [[&&]]. وبعد الرفع اعمل حجز واحد بإيدك على الموقع الحقيقي، وشوف الصف، وامسحه. البوابة بتتأكد إن العنوان **مكتوب**، مش إن اللي وراه شغال.`,
          sol: R`لو لقيت [[POST]] ورجع [[200]] ومش لاقي الصف: السيرفر بيقول آه من غير ما يكتب، أو بيكتب في قاعدة تانية (شوف متغيّر [[DATABASE_URL]] في النسخة المنشورة).

اتشغّل على Node 24.22 و Playwright 1.66 و Chrome 159 على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** السيرفر ممكن يرد ٥ ردود: [[201]] برقم، و [[200]] ومعاه صفحة HTML، و [[201]] من غير رقم، و [[500]]، ومفيش اتصال. الفورم القديم ([[site-2]]) والجديد ([[site-3]]) هيعملوا إيه مع كل واحد؟`, done: R`جدولين من ٥ سطور، وعرفت كام رد من القديم كان «شكرًا» وهو مفيش صف.`, sol: R`شغّل [[node server.mjs site-2]] في ترمنال، وده في التاني:

~~~js answers.mjs
import { chromium } from "@playwright/test";

const answers = {
  "201 with an id": { status: 201, json: { id: 7 } },
  "200 and a page": { status: 200, contentType: "text/html", body: "<h1>الرئيسية</h1>" },
  "201, no id": { status: 201, json: {} },
  "500 and an error": { status: 500, json: { error: "db is down" } },
  "no connection": "abort",
};
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.setDefaultTimeout(1500);
page.on("pageerror", () => {});
for (const [name, answer] of Object.entries(answers)) {
  await page.unrouteAll();
  await page.route("**/api/bookings", (route) => (answer === "abort" ? route.abort() : route.fulfill(answer)));
  await page.goto("http://127.0.0.1:4330/");
  await page.getByLabel("الاسم").fill("عادل");
  await page.getByLabel("الموبايل").fill("01000000001");
  await page.getByRole("button", { name: "احجز" }).click();
  await page.waitForTimeout(400);
  const thanked = page.url().includes("thanks");
  console.log(name.padEnd(16), thanked ? "THANKS" : "stayed: " + (await page.getByRole("alert").textContent() || "(says nothing)"));
}
await browser.close();
~~~

~~~text الفورم القديم (site-2)
201 with an id   THANKS
200 and a page   THANKS
201, no id       THANKS
500 and an error THANKS
no connection    stayed: (says nothing)
~~~

~~~text الفورم الجديد (site-3)
201 with an id   THANKS
200 and a page   stayed: الحجز متسجلش، كلمنا على الموبايل
201, no id       stayed: الحجز متسجلش، كلمنا على الموبايل
500 and an error stayed: الحجز متسجلش، كلمنا على الموبايل
no connection    stayed: مفيش اتصال، الحجز متسجلش. جرّب تاني
~~~

٣ من ٤ «شكرًا» في القديم كانوا كدب. والخامس أغرب: الزائر بيدوس ومفيش أي حاجة بتحصل.

حالة [[200]] وصفحة مش خيال: استضافات كتير بترجّع الصفحة الرئيسية لأي عنوان متعرفوش. لو كتبت العنوان غلط، [[r.ok]] لوحدها هتقول «تمام».` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** زائر داس على «احجز» مرتين بسرعة، والسيرفر بياخد ٣٠٠ مللي. كام صف؟ شغّله على القديم والجديد.`, done: R`القديم [[Received: 2]]، والجديد عدّى.`, sol: R`~~~js tests/twice.spec.mjs
import { test, expect } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";

test("two fast clicks are one booking", async ({ page }) => {
  const db = new DatabaseSync("bookings.db"), name = "مرتين " + Date.now();
  await page.route("**/api/bookings", async (route) => { await new Promise((r) => setTimeout(r, 300)); await route.continue(); });
  await page.goto("/");
  await page.getByLabel("الاسم").fill(name);
  await page.getByLabel("الموبايل").fill("01000000001");
  await page.getByRole("button", { name: "احجز" }).dblclick();
  await page.waitForTimeout(1000);
  const { n } = db.prepare("SELECT count(*) AS n FROM bookings WHERE name = ?").get(name);
  db.prepare("DELETE FROM bookings WHERE name = ?").run(name);
  expect(n).toBe(1);
});
~~~

~~~text SITE=site-2 npx playwright test twice (مختصر)
  x  1 tests\twice.spec.mjs:4:1 › two fast clicks are one booking (2.0s)
    Expected: 1
    Received: 2
~~~

~~~text SITE=site-3 npx playwright test twice
  ok 1 tests\twice.spec.mjs:4:1 › two fast clicks are one booking (1.8s)
~~~

الـ [[route]] بيأخّر الطلب من غير ما يلمس السيرفر، عشان الضغطة التانية تلحق.

[[button.disabled]] بيحمي من الإيد المستعجلة وبس. زائر فتح تابين، أو النت قطع بعد ما الصف اتكتب فجرّب تاني: هيبقوا صفين. الحماية الكاملة في السيرفر: رقم للمحاولة بيتولّد مع الفورم وعليه [[UNIQUE]] (idempotency key، ليها درس في تاب apis).` },
            { lvl: 'تحدي', t: R`**كام حجز ضاع؟** الموقع كان شغال كده أسبوعين. عندك لوج الزيارات وجدول الحجوزات. اكتب [[lost.mjs]] تقدّر كام واحد شاف «شكرًا» وملوش صف.

~~~text access.log
198.51.100.4 - - [02/Feb/2027:10:01:12 +0200] "GET / HTTP/1.1" 200 610
198.51.100.4 - - [02/Feb/2027:10:02:40 +0200] "GET /thanks.html HTTP/1.1" 200 188
198.51.100.9 - - [02/Feb/2027:13:20:05 +0200] "GET /thanks.html HTTP/1.1" 200 188
198.51.100.9 - - [02/Feb/2027:13:20:09 +0200] "GET /thanks.html HTTP/1.1" 200 188
203.0.113.20 - - [03/Feb/2027:09:11:55 +0200] "GET /thanks.html?booking=1 HTTP/1.1" 200 188
203.0.113.31 - - [03/Feb/2027:18:44:02 +0200] "GET / HTTP/1.1" 200 610
~~~`, done: R`طلع رقم تقريبي لكل يوم، والسكربت خرج بـ 1، وزائر عمل refresh اتحسب مرة.`, sol: R`ابدأ بجدول فيه صف واحد: امسح [[bookings.db]]، وشغّل [[node server.mjs site-3]]، واحجز مرة من المتصفح، واقفله.

~~~js lost.mjs
// node lost.mjs <access.log>: visitors who saw "thanks", against the bookings that really arrived
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";

const days = new Map();
for (const line of fs.readFileSync(process.argv[2], "utf8").split("\n")) {
  const m = line.match(/^(\S+) .*?\[([^:]+):.*?"GET \/thanks\.html\S* /);
  if (!m) continue;
  if (!days.has(m[2])) days.set(m[2], new Set());
  days.get(m[2]).add(m[1]);
}
let thanked = 0;
for (const [day, people] of days) { console.log(day, people.size, "thanked"); thanked += people.size; }
const { n } = new DatabaseSync("bookings.db", { readOnly: true }).prepare("SELECT count(*) AS n FROM bookings").get();
console.log($__bt$__{thanked} thanked, $__{n} rows, about $__{Math.max(0, thanked - n)} lost$__bt);
if (thanked > n) process.exitCode = 1;
~~~

~~~text node lost.mjs access.log
02/Feb/2027 2 thanked
03/Feb/2027 1 thanked
3 thanked, 1 rows, about 2 lost
exit 1
~~~

- [[Set]] من عناوين الـ IP لكل يوم: [[198.51.100.9]] فتح الصفحة مرتين واتحسب واحد.
- [[\S*]] بعد [[thanks.html]] عشان تمسك الشكل القديم والجديد اللي فيه [[?booking=1]].

الرقم **تقريبي** ولازم يتقال كده: اتنين من نفس الشبكة ليهم نفس الـ IP، وواحد ممكن يكون فتح الصفحة من غير حجز. فايدته إنه بيجاوب «بنخسر ولا لأ؟»، ومينفعش يرجّع الأسامي: دي مكانتش بتتبعت أصلًا.

شغّله كل يوم من cron: ده الإنذار اللي كان هيمسكها في أول يوم بدل بعد أسبوعين.` },
          ],
          ref: [
            { t: "MDN: Using the Fetch API (Checking that the fetch was successful)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" },
            { t: "Node.js: SQLite", url: "https://nodejs.org/api/sqlite.html" },
            { t: "Playwright: Writing tests", url: "https://playwright.dev/docs/writing-tests" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`import http from "node:http";
const server = http.createServer((req, res) => res.writeHead(400, { "content-type": "application/json" }).end('{"error":"phone"}'));
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + server.address().port;
const old = await fetch(url, { method: "POST" }).then(() => "THANKS", () => "stayed");
const r = await fetch(url, { method: "POST" }), data = await r.json();
console.log("old:", old, "| new:", r.status === 201 && Number.isInteger(data?.id) ? "THANKS" : "stayed");
server.close();`, expect: [R`old: THANKS | new: stayed`] },
          ],
        },
        {
          cmd: "رحلة دفع كاملة",
          title: R`من «اشتري» لحد «كمّل القراية»: رحلة شراء كاملة في المتصفح ببوابة دفع وهمية`,
          pre: ["quality/صفحة الشكر مش دليل", "quality/استنى علامة مش مدة", { to: "node/التحقق من التوقيع", why: R`الـ webhook بيتأكد منه إزاي` }],
          learn: R`تعمل بوابة دفع وهمية بتتصرف زي الحقيقية، وتكتب رحلة شراء من ٥ خطوات، وتجرّب الطرق اللي حد ممكن ياخد بيها الكتاب من غير ما يدفع، وتثبت إن الاختبار بيمسكها.`,
          out: R`رحلة كاملة في حوالي ٣ ثواني ومن غير ولا جنيه، و ٦ عيوب مزروعة بالقصد في المتجر: الاختبار مسك الـ ٦، وقال كل واحد في أنهي خطوة.`,
          desc: R`متجر بيبيع كتاب. اختبار الدفع أخضر، واختبار القراية أخضر، واختبار صفحة الحساب أخضر. وعميل دفع والكتاب لسه مقفول عنده، وواحد تاني فتح الكتاب من لينك بعتهوله صاحبه.

كل اختبار شاف محطة. والعيبين دول عايشين **بين** المحطات.`,
          example: R`await page.getByRole("button", { name: "كارت سليم" }).click();
await expect(title).toHaveText("الدفع وصل");
expect(orders(buyer).sort()).toEqual(["new", "paid"]);
expect((await other.goto("http://127.0.0.1:4340/book?page=2")).status()).toBe(403);`,
          lines: [
            R`المستخدم بيدفع في صفحة البوابة، مش في صفحتنا.`,
            R`بيستنى الكلام ده لحد ٤ ثواني، لأن خبر الدفع بيوصل من طريق تاني وممكن يتأخر.`,
            R`والدليل من قاعدة البيانات: طلب اترفض كارته لسه [[new]]، وطلب اتدفع بقى [[paid]].`,
            R`وواحد تاني بنفس اللينك بالظبط: ممنوع. [[status()]] رقم رد السيرفر نفسه.`,
          ],
          try: R`ارسم رحلة الشراء عندك على ورقة: كل محطة، ومين بينقل للي بعدها. وحط علامة على أي نقلة مفيش اختبار بيعدّي عليها.`,
          flag: "script",
          deep: {
            why: R`الدفع أكتر مكان الغلطة فيه بتكلّف فلوس من الناحيتين: حد دفع ومخدش، أو حد خد ومدفعش. والاختبار على البوابة الحقيقية بطيء، ومحتاج نت، ومبيعرفش يعمل «الكارت اترفض» أو «الخبر اتأخر ثانية» وقت ما انت عايز.`,
            how: R`فيه طريقين للخبر بعد الدفع. **المتصفح** بيرجع لصفحتنا (return URL)، و**سيرفر البوابة** بيكلّم سيرفرنا (webhook) برسالة عليها توقيع. الأول بيعدّي على إيد المستخدم، فمينفعش نصدّقه. التاني بس هو اللي بيفتح الكتاب.

والاتنين مالهمش ترتيب مضمون: المتصفح ممكن يرجع قبل الـ webhook. فصفحة الرجوع لازم تعرف تقول «بنتأكد» وتستنى.

البوابة الوهمية بتعمل نفس الكلام: صفحة فيها زرارين، ورسالة موقّعة، ورجوع. من غير فلوس، وبتحكّم في كل حالة.`,
            when: R`أي حاجة بتتباع أو بتتفتح بعد موافقة: كورس، واشتراك، وإيصال بيراجعه موظف. والرحلة دي واحدة في المشروع، مش واحدة لكل صفحة: بطيئة شوية وقيمتها في إنها كاملة.`,
            mistakes: R`تحط [[paid=true]] في لينك الرجوع وتصدّقه. تعمل mock للـ webhook جوه المتجر نفسه ([[if (test) markPaid()]]): ده بيتخطّى التوقيع والمبلغ، ودول اللي محتاجين اختبار. تختبر المشتري وبس، ومتجرّبش واحد غريب. وتعتمد على الوهمية لوحدها: قبل الإطلاق رحلة واحدة على وضع التجربة (sandbox) بتاع البوابة الحقيقية، لأن الوهمية بتقلّد **فهمك** ليها.`
          },
          teach: R`## الأجزاء

فولدر جديد، والتسطيب: [[npm init -y]] و [[npm pkg set type=module]] و [[npm i -D @playwright/test]] (وبيستخدم Chrome اللي عندك).

~~~text
المتصفح  --- POST /orders --->  المتجر 4340       طلب جديد: new
المتصفح  <-- روح للبوابة ------  المتجر
المتصفح  --- POST /pay ------>  البوابة 4341
البوابة  --- POST /webhook -->  المتجر            موقّعة: paid
المتصفح  <-- ارجع للمتجر -----  البوابة
~~~

### المتجر

~~~js shop.mjs
import http from "node:http";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const { GATEWAY = "http://127.0.0.1:4341", SECRET = "lab-only", DB = "shop.db" } = process.env;
const PRICE = 85, PAGES = 12;
const db = new DatabaseSync(DB);
db.exec($__btCREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, who TEXT NOT NULL, amount INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new');
         CREATE TABLE IF NOT EXISTS progress (who TEXT PRIMARY KEY, page INTEGER NOT NULL)$__bt);

const people = new Map();   // session id -> name. A lab login: no password
const read = async (req) => { let s = ""; for await (const c of req) s += c; return s; };
const page = (res, code, body) => res.writeHead(code, { "content-type": "text/html; charset=utf-8" })
  .end($__bt<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>كتاب الفطاير</title></head><body>$__{body}</body></html>$__bt);
const go = (res, to, headers = {}) => res.writeHead(303, { location: to, ...headers }).end();
const owns = (who) => db.prepare("SELECT 1 FROM orders WHERE who = ? AND status = 'paid'").get(who) !== undefined;

async function handle(req, res) {
  const url = new URL(req.url, "http://x"), at = $__bt$__{req.method} $__{url.pathname}$__bt;
  const who = people.get(/sid=([\w-]+)/.exec(req.headers.cookie ?? "")?.[1]);

  if (at === "POST /webhook") {
    const body = await read(req);
    const good = Buffer.from(crypto.createHmac("sha256", SECRET).update(body).digest("hex"));
    const got = Buffer.from(String(req.headers["x-signature"] ?? ""));
    if (got.length !== good.length || !crypto.timingSafeEqual(got, good)) return res.writeHead(401).end();
    let m = null;
    try { m = JSON.parse(body); } catch { /* signed, but not JSON */ }
    if (typeof m?.order !== "string" || !Number.isInteger(m.amount)) return res.writeHead(400).end();
    if (m.paid === true) db.prepare("UPDATE orders SET status = 'paid' WHERE id = ? AND amount = ? AND status = 'new'").run(m.order, m.amount);
    return res.writeHead(200).end();
  }
  if (at === "POST /login") {
    const sid = crypto.randomUUID();
    people.set(sid, new URLSearchParams(await read(req)).get("name"));
    return go(res, "/", { "set-cookie": $__btsid=$__{sid}; HttpOnly; SameSite=Lax; Path=/$__bt });
  }
  if (!who) return page(res, 200, $__bt<form method="post" action="/login"><label>اسمك <input name="name"></label> <button>ادخل</button></form>$__bt);
  if (at === "GET /") {
    return page(res, 200, $__bt<h1>أهلًا $__{who.replace(/[<>&"]/g, "")}</h1>$__bt + (owns(who)
      ? $__bt<a href="/book">كمّل القراية</a>$__bt
      : $__bt<form method="post" action="/orders"><button>اشتري الكتاب بـ $__{PRICE} جنيه</button></form>$__bt));
  }
  if (at === "POST /orders") {
    if (owns(who)) return go(res, "/");        // an old tab: do not sell him the same book twice
    const id = crypto.randomUUID();
    db.prepare("INSERT INTO orders (id, who, amount) VALUES (?, ?, ?)").run(id, who, PRICE);
    return go(res, $__bt$__{GATEWAY}/pay?$__{new URLSearchParams({ order: id, amount: PRICE, back: $__bthttp://$__{req.headers.host}/done?order=$__{id}$__bt })}$__bt);
  }
  if (at === "GET /done") {
    const order = db.prepare("SELECT status FROM orders WHERE id = ? AND who = ?").get(url.searchParams.get("order"), who);
    if (!order) return page(res, 404, "<h1>مفيش طلب كده</h1>");
    return page(res, 200, order.status === "paid"
      ? $__bt<h1>الدفع وصل</h1><a href="/book">افتح الكتاب</a>$__bt
      : $__bt<h1>بنتأكد من الدفع</h1><script>setTimeout(() => location.reload(), 300)</script>$__bt);
  }
  if (at === "GET /book") {
    if (!owns(who)) return page(res, 403, "<h1>الكتاب ده مش معاك</h1>");
    const saved = db.prepare("SELECT page FROM progress WHERE who = ?").get(who)?.page ?? 1;
    const n = Math.min(PAGES, Math.max(1, Math.trunc(url.searchParams.get("page")) || saved));
    db.prepare("INSERT INTO progress (who, page) VALUES (?, ?) ON CONFLICT (who) DO UPDATE SET page = excluded.page").run(who, n);
    return page(res, 200, $__bt<h1>صفحة $__{n} من $__{PAGES}</h1>$__bt + (n < PAGES ? $__bt<a href="/book?page=$__{n + 1}">الصفحة الجاية</a>$__bt : ""));
  }
  page(res, 404, "<h1>مش موجودة</h1>");
}
// one broken request must not close the shop for everybody
http.createServer((req, res) => handle(req, res).catch((e) => {
  console.error(req.method, req.url, e.code ?? e.message);
  if (res.headersSent) res.destroy(); else res.writeHead(500).end();
})).listen(4340, "127.0.0.1", () => console.log("shop on 4340"));
~~~

أهم الحتت:

- **الدخول** هنا بالاسم بس ومن غير باسورد، عشان المعمل. في الحقيقي ده نظام الدخول بتاعك. [[sid]] رقم عشوائي في كوكي، والسيرفر عارف الرقم ده مين.
- [[owns(who)]] السؤال الوحيد اللي بيفتح الكتاب: فيه طلب **بتاعك انت** حالته [[paid]]؟
- [[/webhook]] بيحسب التوقيع بنفسه من الرسالة والسر المشترك ([[createHmac]])، ويقارنه باللي وصل بـ [[timingSafeEqual]]. مش متساويين: [[401]].
- [[WHERE id = ? AND amount = ? AND status = 'new']] فيها ٣ حمايات في سطر: الطلب ده، وبالمبلغ **اللي إحنا سجلناه**، ولسه ماتدفعش. رسالة اتبعتت مرتين مبتعملش حاجة تاني مرة.
- [[/done]] بتقرا الحالة من قاعدة البيانات، ومبتصدّقش أي حاجة في اللينك غير رقم الطلب. ولو لسه، بتعمل refresh كل ٣٠٠ مللي.
- [[handle(…).catch(…)]]: نت قطع في نص طلب بيرمي خطأ، وخطأ من غير [[catch]] في دالة [[async]] بيقفل السيرفر كله. كده الطلب ده بس هو اللي بيقع.
- [[/book]] بيحفظ آخر صفحة، ولو جيت من غير رقم بيكمّل منها.

### البوابة الوهمية

~~~js gateway.mjs
import http from "node:http";
import crypto from "node:crypto";

const { SHOP = "http://127.0.0.1:4340", SECRET = "lab-only", LATE = "0" } = process.env;
const read = async (req) => { let s = ""; for await (const c of req) s += c; return s; };

async function tellShop(message) {
  const body = JSON.stringify(message);
  const signature = crypto.createHmac("sha256", SECRET).update(body).digest("hex");
  const r = await fetch(SHOP + "/webhook", { method: "POST", headers: { "x-signature": signature }, body });
  console.log("webhook", body, "->", r.status);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x"), q = url.searchParams;
  if (url.pathname !== "/pay") return res.writeHead(200).end("fake gateway");
  if (req.method === "GET") {
    return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end($__bt<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>بوابة تجربة</title></head><body>
      <h1>المطلوب $__{Number(q.get("amount"))} جنيه</h1>
      <form method="post"><button name="card" value="ok">كارت سليم</button> <button name="card" value="no">كارت مرفوض</button></form></body></html>$__bt);
  }
  const paid = new URLSearchParams(await read(req)).get("card") === "ok";
  const message = { order: q.get("order"), amount: Number(q.get("amount")), paid };
  if (LATE === "0") await tellShop(message); else setTimeout(tellShop, Number(LATE), message);
  res.writeHead(303, { location: q.get("back") }).end();
}).listen(4341, "127.0.0.1", () => console.log("fake gateway on 4341"));
~~~

[[LATE]] بيأخّر الخبر: المتصفح يرجع الأول، والـ webhook ييجي بعده. الحالة دي بتحصل في الحقيقة، وصعب تعملها بالقصد مع بوابة حقيقية.

و [[SECRET]] قيمته [[lab-only]] عشان المعمل. الحقيقي بييجي من متغيّرات البيئة ومبيتكتبش في الكود.

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 15_000,
  reporter: "list",
  expect: { timeout: 4000 },
  use: { channel: "chrome", baseURL: "http://127.0.0.1:4340" },
  webServer: [
    { command: "node shop.mjs", url: "http://127.0.0.1:4340", env: { DB: "test.db" } },
    { command: "node gateway.mjs", url: "http://127.0.0.1:4341", env: { LATE: process.env.LATE ?? "0" } },
  ],
});
~~~

سيرفرين، فـ [[webServer]] قايمة. و [[DB: "test.db"]]: قاعدة للاختبار لوحدها.

---

## الرحلة

~~~js tests/journey.spec.mjs
import { test, expect } from "@playwright/test";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("test.db");
const orders = (who) => db.prepare("SELECT status FROM orders WHERE who = ?").all(who).map((o) => o.status);
const run = Date.now();
const buyer = $__btسلمى $__{run}$__bt, stranger = $__btهاني $__{run}$__bt;

async function login(browser, name) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("http://127.0.0.1:4340/");
  await page.getByLabel("اسمك").fill(name);
  await page.getByRole("button", { name: "ادخل" }).click();
  await expect(page.getByRole("heading")).toHaveText($__btأهلًا $__{name}$__bt);
  return page;
}

test.afterAll(() => {
  for (const table of ["orders", "progress"]) db.prepare($__btDELETE FROM $__{table} WHERE who IN (?, ?)$__bt).run(buyer, stranger);
});

test("buy the book and read it", async ({ browser }) => {
  const page = await login(browser, buyer);
  const title = page.getByRole("heading");

  await test.step("locked before paying", async () => {
    expect((await page.goto("http://127.0.0.1:4340/book")).status()).toBe(403);
  });
  await test.step("a refused card opens nothing", async () => {
    await page.goto("http://127.0.0.1:4340/");
    await page.getByRole("button", { name: "اشتري الكتاب" }).click();
    await expect(title).toHaveText("المطلوب 85 جنيه");
    await page.getByRole("button", { name: "كارت مرفوض" }).click();
    await expect(title).toHaveText("بنتأكد من الدفع");
    expect(orders(buyer)).toEqual(["new"]);
    expect((await page.goto("http://127.0.0.1:4340/book")).status()).toBe(403);
  });
  await test.step("a good card opens the book", async () => {
    await page.goto("http://127.0.0.1:4340/");
    await page.getByRole("button", { name: "اشتري الكتاب" }).click();
    await page.getByRole("button", { name: "كارت سليم" }).click();
    await expect(title).toHaveText("الدفع وصل");
    expect(orders(buyer).sort()).toEqual(["new", "paid"]);
  });
  await test.step("reading continues where it stopped", async () => {
    await page.getByRole("link", { name: "افتح الكتاب" }).click();
    for (const n of [2, 3]) {
      await page.getByRole("link", { name: "الصفحة الجاية" }).click();
      await expect(title).toHaveText($__btصفحة $__{n} من 12$__bt);
    }
    const again = await login(browser, buyer);
    await again.getByRole("link", { name: "كمّل القراية" }).click();
    await expect(again.getByRole("heading")).toHaveText("صفحة 3 من 12");
  });
  await test.step("the direct link is useless to someone else", async () => {
    const other = await login(browser, stranger);
    expect((await other.goto("http://127.0.0.1:4340/book?page=2")).status()).toBe(403);
  });
});

test("nobody can say «paid» but the gateway", async ({ browser, request }) => {
  const page = await login(browser, stranger);
  await page.getByRole("button", { name: "اشتري الكتاب" }).click();
  const order = new URL(page.url()).searchParams.get("order");
  const sign = (body, secret) => crypto.createHmac("sha256", secret).update(body).digest("hex");
  const post = async (message, secret) => {
    const body = JSON.stringify(message);
    return (await request.post("/webhook", { headers: { "x-signature": sign(body, secret) }, data: Buffer.from(body) })).status();
  };

  await page.goto($__bthttp://127.0.0.1:4340/done?order=$__{order}&paid=true$__bt);
  await expect(page.getByRole("heading")).toHaveText("بنتأكد من الدفع");
  expect(await post({ order, amount: 85, paid: true }, "guess")).toBe(401);
  expect(await post({ order, amount: 1, paid: true }, "lab-only")).toBe(200);
  expect(orders(stranger)).toEqual(["new"]);

  expect(await post({ order, amount: 85, paid: true }, "lab-only")).toBe(200);
  expect(await post({ order, amount: 85, paid: true }, "lab-only")).toBe(200);
  expect(orders(stranger)).toEqual(["paid"]);
});
~~~

- [[test.step]] بيسمّي كل خطوة، فلما تقع بتعرف وقعت فين من غير ما تعد السطور.
- [[browser.newContext()]] متصفح نضيف لكل واحد: كوكيز سلمى مش عند هاني. دي الطريقة الوحيدة تجرّب بيها **شخصين**.
- [[page.goto(…)]] بترجّع الرد، فـ [[.status()]] هو رقم السيرفر. لو فحصنا الكلام بس، صفحة كاتبة «ممنوع» وبترجّع الكتاب معاها كانت هتعدّي.

~~~text npx playwright test journey
  ok 1 tests\journey.spec.mjs:23:1 › buy the book and read it (2.4s)
  ok 2 tests\journey.spec.mjs:62:1 › nobody can say «paid» but the gateway (503ms)

  2 passed (5.8s)
~~~

~~~text LATE=1200 npx playwright test journey
  ok 1 tests\journey.spec.mjs:23:1 › buy the book and read it (4.1s)
  ok 2 tests\journey.spec.mjs:62:1 › nobody can say «paid» but the gateway (625ms)

  2 passed (8.1s)
~~~

(الشكل ده لـ bash. في PowerShell: [[$env:LATE="1200"; npx playwright test]]، وبعدها [[Remove-Item Env:LATE]].)

الخبر اتأخر ثانية وخُمس، والرحلة عدّت برضه، لأن [[toHaveText("الدفع وصل")]] بتستنى، والصفحة بتسأل تاني لوحدها.

## ليه الخطوات دي بالذات؟

| الخطوة | العيب اللي بتمسكه |
|---|---|
| مقفول قبل الدفع | الصفحة مفتوحة لأي حد عمل حساب |
| كارت مرفوض مبيفتحش حاجة | المتجر بيعتبر أي رجوع من البوابة نجاح |
| كارت سليم بيفتح | العميل دفع ومخدش |
| بيكمّل من مكانه، من متصفح جديد | التقدم متخزّن في المتصفح مش في الحساب |
| نفس اللينك لواحد تاني | لينك الكتاب بيتبعت في جروب |

والاختبار التاني بيحاول ياخد الكتاب بـ ٣ طرق: لينك رجوع متزوّد فيه [[paid=true]]، ورسالة بتوقيع متألّف، ورسالة بتوقيع سليم ومبلغ جنيه واحد. ولا واحدة فتحت. وبعدين رسالة سليمة **مرتين**: دفعة واحدة.

---

## نضّف وعِد

[[afterAll]] بيمسح صفوف الشخصين دول بالاسم. وبعد كل التشغيلات:

~~~js count.mjs
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("test.db");
console.log(db.prepare("SELECT (SELECT count(*) FROM orders) AS o, (SELECT count(*) FROM progress) AS p").get());
~~~

~~~text node count.mjs
[Object: null prototype] { o: 0, p: 0 }
~~~

العد مهم: لو طلع رقم غير صفر، فيه رحلة بتسيب وراها حاجة. ومفيش [[DELETE FROM orders]] من غير [[WHERE]] أبدًا: يوم ما حد يشغّل الاختبار على قاعدة غلط، السطر ده هيمسح شغل ناس.

## مش بوابة؟ موظف بيوافق على الإيصال؟

نفس الرحلة. بدل البوابة، شخص تالت: سياق للموظف يفتح الطلب، ويتأكد إن صورة الإيصال **اتحمّلت فعلًا** ([[naturalWidth]] أكبر من صفر، مش بس العنصر موجود)، ويدوس موافقة. والباقي زي ما هو.`,
          sol: R`أكتر نقلتين بينسوهم الناس: «رجع من البوابة والخبر لسه موصلش»، و «دفع من الموبايل وفتح من اللابتوب».

اتشغّل على Node 24.22 و Playwright 1.66 و Chrome 159 على ويندوز. البوابة وهمية بالكامل: مفيش أي خدمة دفع حقيقية اتكلمت.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** زميلك كتب في صفحة الرجوع [[expect(await title.textContent()).toBe("الدفع وصل")]] بدل [[await expect(title).toHaveText(…)]]. هتعدّي مع [[LATE=0]]؟ ومع [[LATE=1200]]؟`, done: R`عرفت ليه الاختبار ده هيقع في يوم مالوش علاقة بالكود.`, sol: R`غيّر السطر في نسخة من الرحلة وشغّلها على الاتنين:

~~~text LATE=0 (مختصر)
  ok 1 tests\now.spec.mjs:23:1 › buy the book and read it (3.1s)
~~~

~~~text LATE=1200 (مختصر)
  x  1 tests\now.spec.mjs:23:1 › buy the book and read it (1.9s)
    Expected: "الدفع وصل"
    Received: "بنتأكد من الدفع"
~~~

[[textContent()]] بتقرا **مرة واحدة**. مع [[LATE=0]] البوابة بتبلّغ المتجر قبل ما ترجّع المتصفح، فالكلام جاهز. أول ما الترتيب يتقلب، بتقرا «بنتأكد من الدفع».

[[await expect(title).toHaveText()]] بتعيد القراية لحد ٤ ثواني. الفرق في مكان [[await]]: بره [[expect]] بيستنى، وجواها لأ.` },
            { lvl: 'تطبيق', t: R`**هاجم:** المبلغ مكتوب في لينك البوابة ([[amount=85]]). اكتب اختبار بيغيّره لـ [[1]] من المتصفح ويدفع. الكتاب هيتفتح؟`, done: R`البوابة عرضت «المطلوب 1 جنيه» وقبلت الكارت، والكتاب فضل [[403]].`, sol: R`~~~js tests/cheap.spec.mjs
import { test, expect } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";

test("changing the amount in the address buys nothing", async ({ page }) => {
  const who = "نادر " + Date.now(), db = new DatabaseSync("test.db");
  await page.goto("/");
  await page.getByLabel("اسمك").fill(who);
  await page.getByRole("button", { name: "ادخل" }).click();
  await page.getByRole("button", { name: "اشتري الكتاب" }).click();
  const url = new URL(page.url());
  url.searchParams.set("amount", "1");
  await page.goto(url.href);
  await expect(page.getByRole("heading")).toHaveText("المطلوب 1 جنيه");
  await page.getByRole("button", { name: "كارت سليم" }).click();
  await expect(page.getByRole("heading")).toHaveText("بنتأكد من الدفع");
  expect(db.prepare("SELECT status FROM orders WHERE who = ?").all(who).map((o) => o.status)).toEqual(["new"]);
  expect((await page.goto("/book")).status()).toBe(403);
  db.prepare("DELETE FROM orders WHERE who = ?").run(who);
});
~~~

~~~text npx playwright test cheap
  ok 1 tests\cheap.spec.mjs:4:1 › changing the amount in the address buys nothing (1.7s)
~~~

البوابة وقّعت على رسالة فيها [[amount: 1]]، والتوقيع **سليم**. اللي وقّفها [[AND amount = ?]]: بنقارن باللي إحنا سجلناه وقت الطلب، مش باللي جه.

البوابات الحقيقية بتقفل الباب ده من الأول: السيرفر بتاعك بيعمل الطلب عندها بالمبلغ، والمتصفح بياخد رقم بس. بس المقارنة عندك تفضل موجودة برضه.

وفيه حاجة ناقصة هنا قصد: الراجل دفع جنيه، والطلب لسه [[new]]، ومحدش اتقاله. في الحقيقي الحالة دي لازم تتسجّل عشان حد يرجّعله فلوسه.` },
            { lvl: 'تحدي', t: R`**اختبر الاختبار:** اكتب [[breaks.mjs]] يزرع ٦ عيوب في [[shop.mjs]] واحد واحد، ويشغّل الرحلة، ويقول كل عيب اتمسك في أنهي خطوة. والملف الأصلي لازم يرجع مهما حصل.`, done: R`٦ سطور [[caught]]، وبعدها الرحلة على المتجر الأصلي لسه خضرا.`, sol: R`~~~js breaks.mjs
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const good = fs.readFileSync("shop.mjs", "utf8");
const breaks = [
  ["the return address is trusted", $__btif (at === "GET /done") {$__bt, $__btif (at === "GET /done") {\n    if (url.searchParams.get("paid") === "true") db.prepare("UPDATE orders SET status = 'paid' WHERE id = ?").run(url.searchParams.get("order"));$__bt],
  ["the signature is not checked", $__btif (got.length !== good.length || !crypto.timingSafeEqual(got, good))$__bt, $__btif (false)$__bt],
  ["the amount is not compared", $__btAND amount = ? AND$__bt, $__btAND ? > 0 AND$__bt],
  ["the book opens for any login", $__btif (!owns(who)) return$__bt, $__btif (!who) return$__bt],
  ["a refused card counts", $__btif (m.paid === true) db$__bt, $__btif (true) db$__bt],
  ["reading always starts at page 1", $__bt?.page ?? 1$__bt, $__bt?.nothing ?? 1$__bt],
];
try {
  for (const [name, from, to] of breaks) {
    if (good.split(from).length !== 2) throw new Error($__bt"$__{from}" must be in shop.mjs exactly once$__bt);
    fs.writeFileSync("shop.mjs", good.replace(from, () => to));
    const r = spawnSync("npx playwright test journey --reporter=json", { encoding: "utf8", shell: true });
    const failed = [];
    const walk = (steps) => { for (const s of steps ?? []) if (s.error) failed.push(s.title); };
    const report = JSON.parse(r.stdout);
    for (const spec of report.suites[0].specs) for (const t of spec.tests) for (const x of t.results) {
      walk(x.steps);
      if (x.status !== "passed" && !x.steps?.some((s) => s.error)) failed.push(spec.title);
    }
    console.log(failed.length ? "caught" : "MISSED", "|", name, "|", failed.join(" + "));
  }
} finally { fs.writeFileSync("shop.mjs", good); }
~~~

~~~text node breaks.mjs
caught | the return address is trusted | nobody can say «paid» but the gateway
caught | the signature is not checked | nobody can say «paid» but the gateway
caught | the amount is not compared | nobody can say «paid» but the gateway
caught | the book opens for any login | locked before paying
caught | a refused card counts | a refused card opens nothing
caught | reading always starts at page 1 | reading continues where it stopped
~~~

- [[good.split(from).length !== 2]]: النص اللي هنكسره لازم يبقى موجود مرة واحدة بالظبط. من غير الفحص ده، كسر مكتوب غلط مبيغيّرش حاجة، والرحلة بتعدّي، وتطلع [[MISSED]] كدابة.
- [[finally]] بيرجّع الأصلي حتى لو السكربت وقع. ومع ذلك اعمل commit قبلها: [[Ctrl+C]] في النص بيتخطّى [[finally]].
- [[replace(from, () => to)]] بدالة، لأن [[$]] جوه نص التبديل ليها معنى خاص.

دي أهم نتيجة في الدرس: رحلة خضرا بتقول «مشفتش عيب». الجدول ده بيقول «ولو فيه عيب من دول، **هشوفه**».` },
          ],
          ref: [
            { t: "Playwright: Test steps (test.step)", url: "https://playwright.dev/docs/api/class-test" },
            { t: "Playwright: Isolation (كذا شخص في اختبار واحد)", url: "https://playwright.dev/docs/browser-contexts" },
            { t: "Node.js: crypto.timingSafeEqual()", url: "https://nodejs.org/api/crypto.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`import crypto from "node:crypto";
const SECRET = "lab-only", order = { id: "o1", amount: 85, status: "new" };
const sign = (body, secret) => crypto.createHmac("sha256", secret).update(body).digest("hex");
function webhook(body, signature) {
  const good = Buffer.from(sign(body, SECRET)), got = Buffer.from(signature);
  if (got.length !== good.length || !crypto.timingSafeEqual(got, good)) return 401;
  const m = JSON.parse(body);
  if (m.paid === true && m.order === order.id && m.amount === order.amount && order.status === "new") order.status = "paid";
  return 200;
}
const full = JSON.stringify({ order: "o1", amount: 85, paid: true }), cheap = JSON.stringify({ order: "o1", amount: 1, paid: true });
console.log("guess:", webhook(full, sign(full, "guess")), order.status, "| cheap:", webhook(cheap, sign(cheap, SECRET)), order.status, "| real:", webhook(full, sign(full, SECRET)), order.status);`, expect: [R`guess: 401 new | cheap: 200 new | real: 200 paid`] },
          ],
        },
      ],
    },
]);
