// تكملة تاب apis: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/apis/01.js (شرح حقول الدرس في أوله)
MORE("apis", [
    {
      t: "التكامل مع خدمة مش بتاعتك",
      l: 3,
      n: "شكل الخطأ الحقيقي، و mock متسجّل من الخدمة نفسها، وتحديثات بتوصل بالعكس، وتوقيع متجرّب بمثال رسمي",
      goal: [R`تكتب كود التعامل مع خدمة خارجية على ردودها الحقيقية، مش على تخيّلك للـ docs.`],
      items: [
        {
          cmd: "جرّب خطأ الخدمة الحقيقي",
          title: R`التكامل نجح على السيرفر الوهمي ووقع على الحقيقي: خد شكل الخطأ من الخدمة نفسها`,
          pre: [{ to: "api/msw و nock", why: R`يعني إيه سيرفر وهمي في الاختبارات. هنا بنشوف امتى بيكدب عليك` }, { to: "apis/4xx صح", why: R`معنى 401 و 404 و 502` }, { to: "apis/توقيع webhooks صادرة", why: R`شكل التوقيع اللي بنختبره في الآخر` }],
          learn: R`تستفز أخطاء الخدمة الخارجية بأمان (مفتاح غلط وطلب قراية)، وتسجّل الردود وتخلّي الـ mock يعيدها، وتستقبل تحديثات متأخرة ومكررة، وتختبر التوقيع بإجابة مش من كودك.`,
          out: R`نفس العميل على ٣ سيرفرات: ناجح على الوهمي المتخيّل، وواقع في ٣ حالات من ٤ على الحقيقي، وبعد التصليح الأربعة مفهومين.`,
          desc: R`متجر «ورق وقلم» ربط شركة شحن. قرينا الـ docs، وعملنا سيرفر وهمي زيها، وكل الاختبارات خضرا. أول يوم شغل المفتاح كان ناقص حرف، والشاشة قالت [[unknown error]]. وأوردر مش موجود اتعرض للعميل فاضي من غير أي رسالة.

السيرفر الوهمي كان بيقول اللي **احنا متخيّلينه**. والعميل متكتب على نفس الخيال، فطبيعي الاتنين يتفقوا.`,
          example: R`# مفتاح غلط + طلب قراية = خطأ حقيقي من غير ما نغيّر أي حاجة عندهم
curl -s -w '\nHTTP %{http_code} %{content_type}\n' -H "Authorization: Bearer wrong" https://api.github.com/user
curl -s -w '\nHTTP %{http_code} %{content_type}\n' https://api.github.com/repos/nodejs/no-such-repo-lab`,
          try: R`خد أي خدمة خارجية في مشروعك، واطلب منها طلب قراية بمفتاح [[wrong]]. قارن الرد بالـ [[if]] المكتوبة عندك في الكود. لو مش نفس الشكل، لقيت عطل قبل العميل ما يلاقيه.`,
          deep: {
            why: R`أغلب كود التعامل مع الأخطاء عمره ما اتشغّل على خطأ حقيقي. بيتكتب من الـ docs، والـ docs بتشرح النجاح كويس والأخطاء باختصار.`,
            how: R`الـ mock والعميل كاتبهم نفس الشخص من نفس الفهم. لو الفهم غلط، الاتنين غلط **بنفس الطريقة**، والاختبار بيقارن غلط بغلط فينجح. لازم حاجة واحدة على الأقل تيجي من برّه: رد حقيقي، أو مثال رسمي بإجابته.`,
            when: R`قبل ما تكتب أول [[if]] على خطأ خدمة خارجية. ولما الخدمة تطلّع version جديد. ولما اللوج يبقى مليان [[unknown]].`,
            mistakes: R`تجرّب بطلب [[POST]] حقيقي: ممكن يعمل شحنة أو يبعت رسالة. قراية بس، أو الـ sandbox بتاعهم. تلفّ بمفتاح غلط مئات المرات: ممكن يحظروا الـ IP بتاعك، وطلب واحد كفاية. تسجّل الرد وفيه المفتاح الحقيقي أو بيانات عميل وترفعه على git. وتقارن نص الرسالة ([[message === "…"]]): الرسايل بتتغيّر، الـ status والـ code لأ.`
          },
          teach: R`## الأول: شكل حقيقي من خدمة حقيقية

أمرين المثال فوق على GitHub:

~~~text 401 من مفتاح غلط
{
  "message": "Bad credentials",
  "documentation_url": "https://docs.github.com/rest",
  "status": "401"
}
HTTP 401 application/json; charset=utf-8
~~~

~~~text 404
{
  "message": "Not Found",
  "documentation_url": "https://docs.github.com/rest/repos/repos#get-a-repository",
  "status": "404"
}

HTTP 404 application/json; charset=utf-8
~~~

[[-w]] بيطبع اللي تحدده بعد الرد: رقم الـ status والـ [[content-type]]. لو كنت بتخمّن، كنت هتكتب [[message === "Unauthorized"]]، والرد الحقيقي [[Bad credentials]].

ليه المفتاح الغلط آمن؟ الخدمة بترفض الطلب على الباب، فمفيش حاجة بتتعمل. ومع [[GET]] كمان، حتى لو المفتاح طلع سليم بالغلط، إنت بتقرا بس.

---

## المعمل: شركة شحن بتخالف الـ docs

مش هنستنى خدمة حقيقية تقع. دي نسخة بتعمل اللي شركات كتير بتعمله:

~~~js provider.js
// stands in for the real delivery company. It does not behave exactly like its docs, and that is the point
const http = require("node:http");

const send = (res, status, body) => {
  const json = typeof body !== "string";
  res.writeHead(status, { "content-type": json ? "application/json" : "text/html" });
  res.end(json ? JSON.stringify(body) : body);
};
module.exports = http.createServer((req, res) => {
  const key = req.headers.authorization?.replace("Bearer ", "");
  if (req.url === "/v1/down") return send(res, 502, "<html><h1>502 Bad Gateway</h1></html>");
  if (key !== "lab-key") return send(res, 401, { error: { code: "bad_key", detail: "API key not recognised" } });
  if (req.url === "/v1/shipments/404") return send(res, 200, { ok: false, error: { code: "not_found" } });
  send(res, 200, { ok: true, id: "SH-1", status: "created" });
});
~~~

بتخالف توقّعنا في تلات حاجات:

- الخطأ جوه [[error.code]] مش [[message]].
- الأوردر الناقص بيرجع **200**، والرفض جوه الـ body: [[ok: false]].
- لما السيرفر بتاعهم يقع، الرد صفحة HTML من البروكسي اللي قدامه، مش JSON.

وده الوهمي اللي كتبناه من خيالنا، والعميل اللي اتكتب عليه:

~~~js mock.js
// what we imagined after reading the docs
const http = require("node:http");

module.exports = http.createServer((req, res) => {
  const json = (status, body) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
  if (req.headers.authorization !== "Bearer lab-key") return json(401, { message: "Unauthorized" });
  if (req.url === "/v1/shipments/404") return json(404, { message: "Not found" });
  json(200, { id: "SH-1", status: "created" });
});
~~~

~~~js client-old.js
async function getShipment(base, key, id) {
  const res = await fetch($__bt$__{base}/v1/$__{id}$__bt, { headers: { authorization: $__btBearer $__{key}$__bt } });
  const body = await res.json();
  if (res.status === 401 && body.message === "Unauthorized") throw new Error("auth_failed");
  if (res.status === 404) throw new Error("not_found");
  if (!res.ok) throw new Error("unknown");
  return { id: body.id, status: body.status };
}
module.exports = { getShipment };
~~~

والسكربت اللي بيجرّب أي عميل على أي سيرفر بأربع طلبات:

~~~js try.js
// node try.js <client> <server>: four calls, and what our code makes of each answer
const { getShipment } = require(process.argv[2]);
const server = require(process.argv[3]);

const calls = {
  "good": ["lab-key", "shipments/1"],
  "wrong key": ["wrong", "shipments/1"],
  "missing": ["lab-key", "shipments/404"],
  "their server is down": ["lab-key", "down"],
};
server.listen(0, async () => {
  const base = $__bthttp://127.0.0.1:$__{server.address().port}$__bt;
  for (const [name, [key, id]] of Object.entries(calls)) {
    const said = await getShipment(base, key, id).then((r) => JSON.stringify(r), (e) => $__btERROR $__{e.message}$__bt);
    console.log(name.padEnd(21), said);
  }
  server.close();
});
~~~

[[listen(0)]] معناها «أي بورت فاضي»، و [[server.address().port]] بيقول طلع كام.

~~~text على الوهمي
$ node try.js ./client-old.js ./mock.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR auth_failed
missing               ERROR not_found
their server is down  {"id":"SH-1","status":"created"}
~~~

التلاتة الأوائل زي الفل. بس بص على الرابعة: سألنا «لو سيرفرهم واقع؟» والوهمي رد **بنجاح**، لأنه ميعرفش الحالة دي أصلًا.

~~~text على الحقيقي
$ node try.js ./client-old.js ./provider.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR unknown
missing               {}
their server is down  ERROR Unexpected token '<', "<html><h1>"... is not valid JSON
~~~

- مفتاح غلط ← [[unknown]]: اللي بيصلّح مش هيعرف إن المشكلة في المفتاح.
- أوردر ناقص ← [[{}]] من غير أي خطأ. **دي الأخطر**: الكود كمّل كأنه نجح، والعميل شاف صفحة فاضية.
- سيرفرهم واقع ← [[Unexpected token '<']]. العطل عندهم، والرسالة بتقول إن الـ JSON بتاعنا بايظ.

---

## اسأل قبل ما تكتب

قبل أي [[if]]، تلات أسئلة:

~~~bash probe.sh
# what the service really answers: status, type and body. A wrong key changes nothing on their side
probe() { echo "== $1"; shift; curl -s -w '\nHTTP %{http_code} %{content_type}\n' "$@"; }
probe "wrong key" -H "Authorization: Bearer wrong"   "$BASE/v1/shipments/1"
probe "no key"                                       "$BASE/v1/shipments/1"
probe "missing"   -H "Authorization: Bearer lab-key" "$BASE/v1/shipments/404"
~~~

[[probe()]] دالة صغيرة: أول كلمة عنوان بنطبعه، و [[shift]] بتشيلها، والباقي ([["$@"]]) بيروح لـ [[curl]]. [[$BASE]] عنوان الخدمة، وهنا السيرفر المحلي.

~~~text الناتج
== wrong key
{"error":{"code":"bad_key","detail":"API key not recognised"}}
HTTP 401 application/json
== no key
{"error":{"code":"bad_key","detail":"API key not recognised"}}
HTTP 401 application/json
== missing
{"ok":false,"error":{"code":"not_found"}}
HTTP 200 application/json
~~~

مبقاش فيه تخمين. العميل بيتكتب على ده:

~~~js client.js
class DeliveryError extends Error {
  constructor(kind, { status, detail }) {
    super($__bt$__{kind} ($__{status ? $__btHTTP $__{status}$__bt : "no answer"}): $__{detail}$__bt);
    this.kind = kind;
  }
}

async function getShipment(base, key, id) {
  let res, text;
  try {
    res = await fetch($__bt$__{base}/v1/$__{id}$__bt, { headers: { authorization: $__btBearer $__{key}$__bt }, signal: AbortSignal.timeout(5000) });
    text = await res.text();
  } catch (e) { throw new DeliveryError("try_later", { detail: e.cause?.code ?? e.name }); }
  let body = null;
  try { body = JSON.parse(text); } catch { /* an HTML page from a proxy: the text itself goes into the error */ }

  if (res.ok && body?.ok) return { id: body.id, status: body.status };
  const code = body?.error?.code, detail = body?.error?.detail ?? code ?? text.slice(0, 80);
  if (res.status === 401 || res.status === 403) throw new DeliveryError("auth_failed", { status: res.status, detail });
  if (code === "not_found" || res.status === 404) throw new DeliveryError("not_found", { status: res.status, detail });
  if (res.status >= 500 || res.status === 429) throw new DeliveryError("try_later", { status: res.status, detail });
  throw new DeliveryError("unexpected", { status: res.status, detail });
}
module.exports = { getShipment, DeliveryError };
~~~

بالترتيب:

1. [[res.text()]] مش [[res.json()]]: بناخد النص زي ما هو الأول. لو مش JSON، لسه معانا النص نحطه في الرسالة.
2. النجاح شرطين: الـ HTTP نجح **والـ body** قال [[ok]]. أي حاجة تانية مش نجاح.
3. الحالات اللي نعرفها بيبقى ليها أسامي **من عندنا** ([[auth_failed]] و [[not_found]] و [[try_later]]). باقي المشروع بيتعامل مع الأسامي دي، وميعرفش شكل ردود الشركة. لو غيّرنا الشركة، الملف ده بس اللي بيتغيّر.
4. آخر سطر [[unexpected]] ومعاه الـ status وأول النص. الحالة الجديدة هتقول عن نفسها في اللوج.
5. [[AbortSignal.timeout(5000)]] عشان منستناش للأبد.
6. الـ [[try]] اللي حوالين [[fetch]]: لو مفيش رد أصلًا، [[fetch]] نفسها بترمي، ومفيش status نقراه. ده كمان [[try_later]]، والسبب في [[e.cause.code]] أو اسم الـ error.

~~~text client.js على الحقيقي
$ node try.js ./client.js ./provider.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR auth_failed (HTTP 401): API key not recognised
missing               ERROR not_found (HTTP 200): not_found
their server is down  ERROR try_later (HTTP 502): <html><h1>502 Bad Gateway</h1></html>
~~~

وفاضل حالتين مش في [[try.js]]، لأن السيرفر فيهم **مبيردّش**: مفيش حد على البورت، أو حد بيقبل الاتصال ويسكت.

~~~js silent.js
const net = require("node:net");
const { getShipment } = require(process.argv[2]);
const say = (name, base) => getShipment(base, "lab-key", "shipments/1").then(JSON.stringify, (e) => $__btERROR $__{e.message}$__bt).then((s) => console.log(name.padEnd(21), s));

const server = net.createServer(() => {}).listen(0, async () => {
  await say("nobody is listening", "http://127.0.0.1:59999");
  await say("silent for 5 seconds", $__bthttp://127.0.0.1:$__{server.address().port}$__bt);
  process.exit(0);
});
~~~

~~~text الناتج
$ timeout 12 node silent.js ./client-old.js; echo "exit $?"
nobody is listening   ERROR fetch failed
exit 124
$ node silent.js ./client.js
nobody is listening   ERROR try_later (no answer): ECONNREFUSED
silent for 5 seconds  ERROR try_later (no answer): TimeoutError
~~~

القديم قال [[fetch failed]] من غير سبب، ومع السيرفر الساكت فضل مستني لحد ما [[timeout]] قفله ([[exit 124]]).

---

## الـ mock يعيد كلامهم، مش كلامنا

الوهمي لسه مهم: سريع ومن غير نت. الغلط كان إن محتواه خيال. بنسجّل مرة ونعيد:

~~~js record.js
// node record.js <base>: saves what the service really said, so the mock repeats it instead of guessing
const fs = require("node:fs");

const base = process.argv[2];
const calls = [
  { url: "/v1/shipments/1", key: "wrong" },
  { url: "/v1/shipments/404", key: "lab-key" },
  { url: "/v1/shipments/1", key: "lab-key" },
];
(async () => {
  const saved = [];
  for (const { url, key } of calls) {
    const res = await fetch(base + url, { headers: { authorization: $__btBearer $__{key}$__bt } });
    saved.push({ url, goodKey: key === "lab-key", status: res.status, type: res.headers.get("content-type"), body: await res.text() });
  }
  fs.writeFileSync("recorded.json", JSON.stringify(saved, null, 2));
  console.log(saved.length, "answers saved");
})();
~~~

~~~js mock-recorded.js
const http = require("node:http");
const saved = require("./recorded.json");

module.exports = http.createServer((req, res) => {
  const goodKey = req.headers.authorization === "Bearer lab-key";
  const answer = saved.find((a) => a.goodKey === goodKey && (a.url === req.url || !goodKey))
    ?? { status: 500, type: "text/plain", body: $__btnothing recorded for $__{req.url}$__bt };
  res.writeHead(answer.status, { "content-type": answer.type });
  res.end(answer.body);
});
~~~

- بنسجّل **هل المفتاح سليم** ([[goodKey]]) ومبنسجّلش المفتاح نفسه، لأن الملف ده هيترفع على git. ولو الردود فيها بيانات ناس، بدّلها قبل ما تحفظ.
- طلب متسجّلش ← الوهمي بيرد 500 وبيقول ليه. مش بيرد بنجاح من دماغه زي الأولاني.
- صفحة الـ [[502]] مش هتعرف تستفزها بنفسك. أول مرة تحصل بجد، خد الرد من اللوج وزوّده في [[recorded.json]] بإيدك.

~~~text العميل القديم على الوهمي الجديد
$ node try.js ./client-old.js ./mock-recorded.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR unknown
missing               {}
their server is down  ERROR Unexpected token 'o', "nothing rec"... is not valid JSON
~~~

دلوقتي نفس الأعطال اللي كانت هتظهر عند العميل بتظهر على جهازك، في ثانية.

**بدايل مرفوضة:** الاختبارات تكلّم الخدمة الحقيقية كل مرة (بطيئة، وبتقع لما هم يقعوا، وبتاكل من حصتك). أو نصلّح الـ [[if]] ونسيب الـ mock زي ما هو (الاختبار الجاي هيقيس على نفس الخيال).

**يفضل صح إزاي؟** شغّل [[record.js]] كل شهر على الـ sandbox، وبص في [[git diff recorded.json]]. لو فيه فرق، هم اللي غيّروا، وعرفت قبل العميل.`,
          lines: [
            R`طلب قراية بمفتاح غلط: [[-s]] من غير شريط التحميل، و [[-w]] بيطبع الـ status ونوع الرد في الآخر.`,
            R`حاجة مش موجودة، من غير مفتاح خالص. شكل الـ 404 ساعات بيختلف عن شكل الـ 401، فلازم الاتنين.`,
          ],
          sol: R`لو طلعلك الرد [[text/html]] في حالة خطأ، يبقى اللي رد مش التطبيق بتاعهم، ده حاجة قدامه (proxy أو CDN أو حماية). دي حالة لازم كودك يستحملها.

GitHub اتجرّب فعلًا يوم الكتابة. وباقي المعمل على Node 24.`,
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** قاعدة الرسايل قالت إن الحملة نجحت لـ ٦ ناس، و ٣ منهم إنت عاملهم حظر. المنصة بتقبل الإرسال ليهم وتقول [[ok]]، ومبيوصلش. اكتب سكربت يقرا قايمة المحظورين **كلها** (المنصة بتديك ٢ في الصفحة) ويتخطاهم، وقارن بين: من غير قايمة، وأول صفحة بس، والقايمة كلها.`, done: R`في آخر سطر عدد [[ok]] بيساوي عدد اللي وصل.`, sol: R`~~~js blocked.js
// a fake messaging platform: it takes a message to someone we blocked, and says ok
const people = ["mona", "nour", "omar", "sara", "tarek", "yara"];
const blockedOnPlatform = ["omar", "sara", "yara"];
const inbox = new Set();
const platform = {
  send(to) { if (!blockedOnPlatform.includes(to)) inbox.add(to); return { ok: true }; },
  blocked(offset, limit = 2) { return { count: blockedOnPlatform.length, people: blockedOnPlatform.slice(offset, offset + limit) }; },
};

function readBlocked() {
  const all = [];
  for (;;) {
    const page = platform.blocked(all.length);
    all.push(...page.people);
    if (all.length >= page.count || page.people.length === 0) return new Set(all);
  }
}
function campaign(name, skip) {
  inbox.clear();
  const sent = people.filter((p) => !skip.has(p)).filter((p) => platform.send(p).ok);
  console.log(name.padEnd(17), "platform said ok:", sent.length, "| arrived:", inbox.size, "| skipped:", [...skip].join(", ") || "-");
}
campaign("no list", new Set());
campaign("first page only", new Set(platform.blocked(0).people));
campaign("the whole list", readBlocked());
~~~

~~~text node blocked.js
no list           platform said ok: 6 | arrived: 3 | skipped: -
first page only   platform said ok: 4 | arrived: 3 | skipped: omar, sara
the whole list    platform said ok: 3 | arrived: 3 | skipped: omar, sara, yara
~~~

- [[ok: true]] معناها «استلمت طلبك»، مش «الرسالة وصلت». الفرق ده موجود في الإيميل والـ SMS والـ push برضه.
- أول صفحة بس = لسه واحدة محظورة بتعدّي. الرد كان فيه [[count: 3]] وإحنا أخدنا اتنين، يعني الرد نفسه كان بيقول إن فيه باقي. اقرا **كل** حقول الرد مش أول حقل شكله منطقي.
- شرط [[page.people.length === 0]] مهم: لو حد اتشال من القايمة وإحنا بنقرا، [[count]] ممكن منوصلوش أبدًا، والـ loop تلف للأبد.` },
            { lvl: 'تطبيق', t: R`**تحديثات بالعكس:** شركة الشحن بتبعت webhook لكل حالة، والشبكة بتوصّلهم بأي ترتيب، وساعات مرتين. وساعات حالة إنت متعرفهاش. اكتب [[apply(shipment, event)]] بحيث العميل ميشوفش «في الطريق» بعد «اتسلّم»، وجرّب **كل** الترتيبات.`, done: R`٦ ترتيبات لتلات أحداث، وكل حدث مرتين، والنتيجة دايمًا [[delivered]].`, sol: R`~~~js events.js
const RANK = { created: 0, picked_up: 1, on_the_way: 2, delivered: 3, returned: 4 };
const FINAL = new Set(["delivered", "returned"]);

function applyOld(shipment, event) {
  shipment.status = event.status;
  return "applied";
}
function apply(shipment, event) {
  if (shipment.seen.has(event.id)) return "ignored: seen before";
  shipment.seen.add(event.id);
  if (!Object.hasOwn(RANK, event.status)) return $__btignored: unknown status "$__{event.status}"$__bt;
  const sameTimeButEarlier = event.at === shipment.at && RANK[event.status] < RANK[shipment.status];
  if (event.at < shipment.at || sameTimeButEarlier) return $__btignored: older than what we have ($__{shipment.status})$__bt;
  if (FINAL.has(shipment.status)) return $__btignored: already $__{shipment.status}$__bt;
  Object.assign(shipment, { status: event.status, at: event.at });
  return "applied";
}
module.exports = { apply };

if (require.main === module) {
  const events = [
    { id: "e1", status: "picked_up", at: "2027-01-05T09:00:00Z" },
    { id: "e3", status: "delivered", at: "2027-01-05T14:00:00Z" },
    { id: "e2", status: "on_the_way", at: "2027-01-05T10:00:00Z" },
    { id: "e3", status: "delivered", at: "2027-01-05T14:00:00Z" },
    { id: "e4", status: "customs_hold", at: "2027-01-05T15:00:00Z" },
  ];
  for (const [name, f] of [["old", applyOld], ["new", apply]]) {
    const s = { status: "created", at: "", seen: new Set() };
    console.log(name);
    for (const e of events) console.log(" ", e.id, e.status.padEnd(12), "->", f(s, e));
    console.log("  the customer sees:", s.status);
  }
}
~~~

~~~text node events.js
old
  e1 picked_up    -> applied
  e3 delivered    -> applied
  e2 on_the_way   -> applied
  e3 delivered    -> applied
  e4 customs_hold -> applied
  the customer sees: customs_hold
new
  e1 picked_up    -> applied
  e3 delivered    -> applied
  e2 on_the_way   -> ignored: older than what we have (delivered)
  e3 delivered    -> ignored: seen before
  e4 customs_hold -> ignored: unknown status "customs_hold"
  the customer sees: delivered
~~~

النسخة القديمة خلّت العميل يشوف [[customs_hold]] على شحنة في إيده.

- **الوقت من جوه الحدث** ([[at]]) مش وقت ما وصلنا. وقت الوصول هو بالظبط الحاجة اللي مش موثوق فيها. والمقارنة [[<]] بين نصين شغّالة لأن كل الأوقات بنفس الشكل وكلها UTC (آخرها [[Z]]). لو خدمتك بتبعت [[+02:00]] مرة و [[Z]] مرة، حوّل بـ [[Date.parse]] الأول.
- [[RANK]] ترتيب الحالات، وبنرجعله بس لو حدثين ليهم **نفس الوقت** بالظبط: ساعتها الحالة الأبعد هي اللي تكسب.
- [[seen]] بيرمي المكرر. في الحقيقة ده عمود [[event_id]] عليه [[UNIQUE]] في القاعدة.
- حالة مش معروفة: مبتتطبقش، ومبتوقّعش السيرفر، وبترجّع سبب نكتبه في اللوج.
- [[FINAL]] قرار شغل: هنا اللي اتسلّم مبيتغيّرش. لو عندكم مرتجع بعد التسليم، الشرط ده لازم يسمح بيه.

وبدل ما نختار ترتيب واحد، نجرّبهم كلهم:

~~~js events-check.js
const assert = require("node:assert/strict");
const { apply } = require("./events.js");

const day = (h) => $__bt2027-01-05T$__{String(h).padStart(2, "0")}:00:00Z$__bt;
const events = [
  { id: "a", status: "picked_up", at: day(9) },
  { id: "b", status: "on_the_way", at: day(10) },
  { id: "c", status: "delivered", at: day(14) },
];
const orders = (list) => (list.length < 2 ? [list] : list.flatMap((x, i) => orders(list.filter((_, j) => j !== i)).map((rest) => [x, ...rest])));

let tried = 0;
for (const order of orders(events)) {
  const s = { status: "created", at: "", seen: new Set() };
  for (const e of [...order, ...order]) apply(s, e); // every event arrives twice
  assert.equal(s.status, "delivered", order.map((e) => e.status).join(" > "));
  tried++;
}
console.log(tried, "orders, each event twice: always delivered");
~~~

~~~text node events-check.js
6 orders, each event twice: always delivered
~~~` },
            { lvl: 'تحدي', t: R`**إجابة من برّه:** اختبار التوقيع عندك بيوقّع بدالة، ويتأكد بنفس الدالة. اثبت إنه بينجح حتى لو الدالة غلط، وبعدين اختبره بمثال GitHub الرسمي (السر [[It's a Secret to Everybody]] والـ body [[Hello, World!]]، والإجابة مكتوبة في صفحة الـ docs).`, done: R`دالة غلط بتنجح في اختبارك وتقع في اختبار المثال الرسمي.`, sol: R`~~~js hmac.js
const crypto = require("node:crypto");
const hex = (secret, body) => crypto.createHmac("sha256", secret).update(body).digest("hex");

// signs AND checks with the same helper, and the helper trims the body
const oldSign = (secret, body) => hex(secret, body.trim());
const oldTest = (body) => oldSign("k", body) === oldSign("k", body);
console.log("test with our own signature:", oldTest("Hello, World!\n") ? "PASS" : "FAIL");

// GitHub prints one secret, one body and the answer in its docs. That answer does not come from us
const sample = {
  secret: "It's a Secret to Everybody", body: "Hello, World!",
  expected: "757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17",
};
console.log("test with the docs' sample :", hex(sample.secret, sample.body) === sample.expected ? "PASS" : "FAIL");

const wrong = (secret, body) => crypto.createHash("sha256").update(secret + body).digest("hex");
console.log("a wrong idea of HMAC, ours :", wrong("k", "x") === wrong("k", "x") ? "PASS" : "FAIL");
console.log("a wrong idea of HMAC, docs :", wrong(sample.secret, sample.body) === sample.expected ? "PASS" : "FAIL");

// a real webhook whose body ends with a new line, signed by the sender over the exact bytes
const body = "Hello, World!\n";
console.log("a body ending in a new line:", oldSign("k", body) === hex("k", body) ? "PASS" : "FAIL");
~~~

~~~text node hmac.js
test with our own signature: PASS
test with the docs' sample : PASS
a wrong idea of HMAC, ours : PASS
a wrong idea of HMAC, docs : FAIL
a body ending in a new line: FAIL
~~~

[[wrong]] بيلزق السر في الـ body ويعمل hash عادي. ده مش HMAC (الـ HMAC بيدخّل السر على مرحلتين)، ومع ذلك اختبارنا قال [[PASS]]، لأنه بيسأل الدالة «هل إنتي زي نفسك؟».

و [[oldSign]] فيها غلطة تانية أهدى: [[trim()]] بيشيل سطر فاضي من آخر الـ body. الاختبار بتاعنا ناجح، وآخر سطر في الناتج بيوريك webhook سليم آخره سطر جديد وهو بيترفض. التوقيع بيتحسب على الـ body **زي ما وصل بالبايت**.

القاعدة: في التوقيع والتشفير وحساب الفلوس، لازم اختبار واحد على الأقل إجابته من برّه كودك. لو الخدمة مش كاتبة مثال، سجّل webhook حقيقي من الـ sandbox بتوقيعه واستخدمه.` },
          ],
          ref: [
            { t: "GitHub: Troubleshooting the REST API", url: "https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api" },
            { t: "GitHub: Validating webhook deliveries (المثال الرسمي للتوقيع)", url: "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries" },
            { t: "MDN: Response.text()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/text" },
            { t: "curl: --write-out", url: "https://curl.se/docs/manpage.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`import http from "node:http"; import crypto from "node:crypto";
const s = http.createServer((q, r) => { if (q.url === "/down") { r.writeHead(502); return r.end("<html>502</html>"); } r.end(JSON.stringify({ ok: false, error: { code: "not_found" } })); });
const old = async (u) => { const r = await fetch(u); const b = await r.json(); if (!r.ok) throw new Error("unknown"); return JSON.stringify({ id: b.id }); };
const now = async (u) => { const r = await fetch(u); const t = await r.text(); let b = null; try { b = JSON.parse(t); } catch {} if (r.ok && b?.ok) return "ok"; throw new Error(b?.error?.code ?? "HTTP " + r.status); };
const say = (p) => p.catch((e) => "ERROR " + e.message.split(",")[0]);
s.listen(0, async () => { const u = "http://127.0.0.1:" + s.address().port;
  console.log("old:", await say(old(u + "/x")), "|", await say(old(u + "/down")));
  console.log("new:", await say(now(u + "/x")), "|", await say(now(u + "/down")));
  console.log(crypto.createHmac("sha256", "It's a Secret to Everybody").update("Hello, World!").digest("hex").slice(0, 12)); s.close(); });`, expect: [R`old: {} | ERROR Unexpected token '<'`, R`new: ERROR not_found | ERROR HTTP 502`, R`757107ea0eb2`] },
          ],
        },
      ]
    },
]);
