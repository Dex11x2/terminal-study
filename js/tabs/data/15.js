// تكملة تاب data: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/data/01.js (شرح حقول الدرس في أوله)
MORE("data", [
    {
      t: "Supabase من الكود",
      l: 3,
      n: "الـ frontend بيكلّم Postgres مباشرة بـ supabase-js، والحماية كلها في RLS: أنهي key يروح فين، و policies لكل عملية، ودوال بـ rpc، وملفات و realtime",
      items: [
        {
          cmd: "supabase-js",
          title: "اقرا واكتب من الـ frontend، وأنهي key يروح فين",
          desc: R`Supabase بيدّيك Postgres ومعاه API جاهز (PostgREST) على كل جدول في [[public]]. من الكود بتستخدم [[@supabase/supabase-js]]: [[supabase.from("orders").select(...)]] بيتحول لطلب HTTP، والـ API بيحوله SQL.

المفاتيح: [[publishable key]] (بيبدأ بـ [[sb_publishable_]]، وده بديل الـ [[anon]] key القديم) مكانه الـ frontend، ومفيش مشكلة إن أي حد يشوفه. هو بس بيقول «الطلب ده من تطبيقك»، والصلاحيات بتتحدد بالـ RLS وباليوزر اللي عامل login. أما [[secret key]] (بيبدأ بـ [[sb_secret_]]، بديل [[service_role]]) بيعدّي RLS خالص، ومكانه السيرفر بس: backend، أو Edge Function، أو سكربت. الاتنين القدام (anon و service_role) لسه شغالين في المشاريع القديمة لحد ما تقفلهم.

و [[select]] بيجيب العلاقات بالـ FK: [[select("id, total, order_items(quantity, products(name))")]] بيرجّع الأوردر وجواه بنوده وجوا كل بند المنتج، في طلب واحد.`,
          example: R`import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
if (authError) throw authError;

const { data: orders, error } = await supabase
  .from("orders")
  .select("id, total, status, created_at, order_items(quantity, products(name))")
  .eq("status", "paid")
  .order("created_at", { ascending: false })
  .limit(20);
if (error) throw error;

const { data: note, error: insertError } = await supabase
  .from("notes")
  .insert({ body: "hello" })
  .select()
  .single();

// على السيرفر بس:
const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});`,
          try: R`في مشروع Supabase (أو [[supabase start]] محليًا، درس Supabase CLI في تاب «PostgreSQL»)، اعمل جدول [[notes]] من غير RLS، واقرا منه بالـ publishable key من غير login. وبعدين فعّل RLS من غير policies واقرا تاني. وآخر حاجة اقرا بالـ secret key من سكربت Node. قارن التلات نتايج، وبص على [[error]] في كل مرة.`,
          sol: R`من غير RLS: هترجع كل الصفوف لأي حد معاه الـ publishable key، حتى من غير login. يعني أي حد فتح DevTools وخد الـ key من الـ JS بتاع موقعك يقدر يقرا الجدول كله (وممكن يكتب ويمسح كمان لو الجدول ليه صلاحيات كتابة). ده أشهر ثغرة في مشاريع Supabase.

بعد RLS من غير policies: [[data]] هيرجع [[[]]] و [[error]] هيبقى [[null]]. مش error. الـ RLS بيفلتر الصفوف بهدوء، فالواجهة هتعرض «مفيش داتا» ومحدش هيعرف ليه. لو عملت insert هتاخد error فيه [[new row violates row-level security policy]].

وبالـ secret key: كل الصفوف هترجع رغم الـ RLS، لأن الـ secret key بيعدّي RLS. عشان كده مكانه السيرفر بس، والـ secret keys الجديدة بترفض لو اتبعتت من متصفح (401).

ولو الجدول مش ظاهر للـ API خالص (error فيه إن الـ relation مش موجودة أو permission denied)، ده غالبًا بسبب الـ grants: Supabase بيغيّر الافتراضي عشان الجداول الجديدة متبقاش مكشوفة للـ API لوحدها، فممكن تحتاج [[grant select on public.notes to anon, authenticated]]. تأكد من إعدادات مشروعك.`,
          solCode: R`create table public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null
);
insert into public.notes (user_id, body) select id, 'secret note' from auth.users limit 1;

// من المتصفح أو Node بالـ publishable key:
const { data, error } = await supabase.from("notes").select("*");
console.log(data, error);

alter table public.notes enable row level security;

// بالـ secret key من السيرفر:
const { data: all } = await admin.from("notes").select("*");
console.log(all.length);`,
          flag: "script",
          deep: {
            why: "Supabase بيشيل عنك كتابة backend لـ CRUD: الـ auth والـ API والملفات والـ realtime جاهزين. بس ده معناه إن الـ frontend بيكلّم القاعدة تقريبًا مباشرة، فكل الأمان اللي كان في الـ backend (مين يشوف إيه) لازم يبقى في القاعدة نفسها. لو فهمت أنهي key بيعمل إيه، هتتجنب أغلب الكوارث.",
            how: R`كل طلب من supabase-js بيروح لـ [[https://xxx.supabase.co/rest/v1/orders?select=...]] ومعاه الـ key، ولو اليوزر عامل login معاه JWT بتاعه. الـ API بيحوّل الطلب SQL وبيشغّله بـ role حسب الـ JWT: [[anon]] لو مفيش login، و [[authenticated]] لو فيه. والـ RLS بتطبّق بـ [[auth.uid()]] اللي جاي من الـ JWT. أما الـ secret key بيشغّل الطلب بـ role [[service_role]] اللي عنده [[BYPASSRLS]].

كل دالة بترجّع [[{ data, error }]] ومش بترمي exception. لازم تتحقق من [[error]] كل مرة، وإلا الفشل هيعدّي كأن مفيش داتا.

الفلاتر: [[eq]] و [[neq]] و [[gt]] و [[gte]] و [[lt]] و [[like]] و [[ilike]] و [[in]] و [[is]] و [[or("status.eq.paid,total.gt.500")]]. و [[range(0, 19)]] للـ pagination بالـ offset. و [[single()]] بيرجّع object بدل array ويرمي error لو مش صف واحد بالظبط، و [[maybeSingle()]] بيسمح بصفر.

العلاقات في select بتمشي على الـ FKs. و [[products!inner(name)]] بيخليها INNER JOIN (الأوردر اللي ملوش منتج مطابق بيختفي)، فتقدر تفلتر بعمود في جدول مرتبط.

والـ types: [[supabase gen types typescript]] بيولّد types من القاعدة، وبتدّيها لـ [[createClient<Database>]] فالـ select والـ insert يبقوا typed.

الـ insert والـ update مش بيرجّعوا الصفوف غير لو كتبت [[.select()]] بعدهم. وخلي بالك: الـ select بعد الـ insert محتاج policy للـ SELECT كمان، وإلا الـ insert هينجح والـ select يرجع فاضي أو error.`,
            when: "تطبيقات من غير backend خاص (أو backend صغير)، وتطبيقات موبايل، ولوحات أدمن داخلية، والـ MVPs. ولو المنطق معقد (دفع، وحسابات، وصلاحيات متشابكة) خلي الـ frontend ينادي Edge Function أو backend بتاعك، واللي بيستخدم الـ secret key.",
            mistakes: R`الـ secret key أو service_role في الـ frontend أو في متغير بيبدأ بـ [[NEXT_PUBLIC_]] أو [[VITE_]]: كده أي حد عنده صلاحيات أدمن على القاعدة. جدول في public من غير RLS. تتجاهل [[error]]. [[single()]] على استعلام ممكن يرجع صفر فيطلع error. تعتمد على فلتر في الـ frontend ([[eq("user_id", myId)]]) كأنه أمان، وده سهل أي حد يشيله من الطلب. الأمان هو RLS بس.`
          },
          teach: R`## الفكرة: كل سطر في supabase-js بيتحوّل طلب HTTP

[[supabase-js]] مش بيكلّم Postgres مباشرة. هو مكتبة بتبني **رابط** و **headers** وتبعتهم لسيرفر Supabase، وهناك فيه API اسمه PostgREST بيحوّل الرابط ده SQL، ويشغّله بصلاحيات اليوزر، ويرجّع النتيجة JSON. فعشان تفهم المثال، هنشوف كل سطر بيتحوّل لإيه بالظبط.

**إزاي جرّبناه:** مفيش مشروع Supabase حقيقي هنا، فشغّلنا [[@supabase/supabase-js]] (نسخة 2.117) في Node بـ [[tsx]]، وأدّيناه [[fetch]] مزيف (الـ option [[global.fetch]]) بيطبع كل طلب قبل ما يتبعت ويرجّع رد شكله زي رد Supabase. يعني **الطلبات** اللي تحت حقيقية من المكتبة نفسها، أما **الردود** فإحنا اللي كتبناها على شكل الردود في الـ docs.

---

## ١. السطر الأول: [[import { createClient } ...]]

~~~js
import { createClient } from "@supabase/supabase-js";
~~~

[[import { X } from "pkg"]] معناها «هات الدالة اللي اسمها X من المكتبة دي» (الأقواس [[{ }]] هنا بتختار اسم واحد من حاجات كتير المكتبة بتصدّرها). و [[createClient]] هي الدالة اللي بتعمل «العميل»: object فيه كل اللي هتستخدمه بعد كده ([[from]] و [[auth]] و [[rpc]] و [[storage]]).

---

## ٢. الـ client: [[createClient(URL, KEY)]]

~~~js
const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
~~~

بياخد حاجتين:

| الـ argument | هو إيه | شكله |
|---|---|---|
| الأول | رابط المشروع | [[https://abcd.supabase.co]] |
| التاني | الـ publishable key | بيبدأ بـ [[sb_publishable_]] |

و [[import.meta.env]] ده بتاع Vite: بيحط مكانه قيم من ملف [[.env]] وقت الـ build. و Vite بيكشف للمتصفح بس المتغيرات اللي بتبدأ بـ [[VITE_]]، فأي حاجة اسمها كده **هتبقى جوه الـ JavaScript اللي أي حد يقدر يقراه**. وده عادي للـ publishable key، لأنه مش سر: هو بس بيقول «الطلب ده جاي لمشروعي».

وبعد كده كل طلب بيطلع ومعاه الـ key في header اسمه [[apikey]]. ده من الطلبات اللي اتطبعت:

~~~text الطلب قبل الـ login
GET https://abcd.supabase.co/rest/v1/orders?...
  apikey: sb_publishable_xxx | authorization: Bearer sb_publishable_xxx
~~~

---

## ٣. الـ login: [[signInWithPassword]]

~~~js
const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
if (authError) throw authError;
~~~

حتة حتة:

- [[supabase.auth]]: الجزء المسؤول عن اليوزرز (اسمه Supabase Auth).
- [[signInWithPassword({ email, password })]]: login بإيميل وباسورد. و [[{ email, password }]] اختصار لـ [[{ email: email, password: password }]]: لو اسم المتغير زي اسم المفتاح، تكتبه مرة واحدة.
- [[await]]: الطلب بيروح للنت وبيرجع بعد شوية، و [[await]] بتستنى الرد قبل ما تكمّل السطر اللي بعده.
- [[const { error: authError } = ...]]: الدالة بترجّع object فيه [[data]] و [[error]]. الأقواس دي اسمها destructuring: «طلّع منه [[error]]»، و [[: authError]] معناها «وسمّيه authError»، عشان هنحتاج اسم [[error]] تاني تحت.

الطلب اللي اتبعت فعلًا:

~~~text الطلب
POST https://abcd.supabase.co/auth/v1/token?grant_type=password
  body: {"email":"sara@example.com","password":"wrong","gotrue_meta_security":{}}
~~~

ولما خلّينا الرد «باسورد غلط» (status [[400]]):

~~~text الناتج
authError: AuthApiError 400 Invalid login credentials
~~~

**المهم هنا:** الدالة **مرمتش** exception. رجّعت [[error]] وكمّلت عادي. عشان كده السطر [[if (authError) throw authError;]]: لو فيه error ارميه بنفسك ووقّف. من غيره الكود هيكمّل كأن اليوزر عامل login.

ولما الـ login نجح، الرد فيه [[access_token]] (ده الـ JWT بتاع اليوزر)، والمكتبة بتحفظه وتبعته بداله في كل طلب بعد كده:

~~~text الطلب بعد الـ login
GET https://abcd.supabase.co/rest/v1/orders?... | authorization: Bearer eyJhbGciOi.USER_JWT
~~~

ده اللي بيخلّي الـ RLS في القاعدة تعرف مين اللي بيسأل: الـ API بيقرا الـ JWT ويشغّل الاستعلام بدور [[authenticated]]، و [[auth.uid()]] بترجّع id اليوزر ده (الدرس الجاي).

---

## ٤. القراية: سلسلة [[from().select().eq()...]]

~~~js
const { data: orders, error } = await supabase
  .from("orders")
  .select("id, total, status, created_at, order_items(quantity, products(name))")
  .eq("status", "paid")
  .order("created_at", { ascending: false })
  .limit(20);
if (error) throw error;
~~~

كل نقطة في أول السطر بتكمّل على اللي قبلها (اسمها method chaining): كل دالة بترجّع نفس الـ object بعد ما تضيف عليه شرط، ومفيش حاجة بتتبعت لحد الـ [[await]]. والطلب اللي طلع:

~~~text الطلب
GET https://abcd.supabase.co/rest/v1/orders?select=id,total,status,created_at,order_items(quantity,products(name))&status=eq.paid&order=created_at.desc&limit=20
~~~

قارن كل دالة بالحتة بتاعتها في الرابط:

| في الكود | في الرابط | الـ SQL اللي بيطلع |
|---|---|---|
| [[.from("orders")]] | [[/rest/v1/orders]] | [[FROM orders]] |
| [[.select("id, total, ...")]] | [[select=id,total,...]] | الأعمدة |
| [[order_items(quantity, products(name))]] | جوه الـ select | JOIN على الـ FKs |
| [[.eq("status", "paid")]] | [[status=eq.paid]] | [[WHERE status = 'paid']] |
| [[.order("created_at", { ascending: false })]] | [[order=created_at.desc]] | [[ORDER BY created_at DESC]] |
| [[.limit(20)]] | [[limit=20]] | [[LIMIT 20]] |

[[eq]] من equal (يساوي). و [[ascending: false]] يعني مش تصاعدي، يعني الأحدث الأول.

### الحتة اللي جوه الأقواس: العلاقات

[[order_items(quantity, products(name))]] معناها: «من جدول [[order_items]] اللي ليه FK على [[orders]] هات [[quantity]]، ومن جدول [[products]] اللي [[order_items]] ليه FK عليه هات [[name]]». PostgREST بيعرف الربط لوحده من الـ foreign keys، فمش محتاج تكتب شرط JOIN. والنتيجة بتيجي متداخلة كده (الرد ده كتبناه بإيدنا على الشكل اللي الـ docs بتوصفه):

~~~text شكل data
[
  {
    "id": 7,
    "total": 450,
    "status": "paid",
    "created_at": "2026-10-01T10:00:00+00:00",
    "order_items": [
      { "quantity": 2, "products": { "name": "Hoodie" } }
    ]
  }
]
~~~

[[order_items]] جه array (الأوردر ليه بنود كتير)، و [[products]] جه object (البند ليه منتج واحد).

### [[{ data: orders, error }]]

نفس الـ destructuring: خد [[data]] وسمّيها [[orders]]، وخد [[error]] زي ما هو. ولو الـ RLS مخبية كل الصفوف، [[data]] هتيجي [[[]]] و [[error]] هتيجي [[null]]. يعني «مفيش داتا» مش error، وده بيلخبط ناس كتير.

---

## ٥. الكتابة: [[insert().select().single()]]

~~~js
const { data: note, error: insertError } = await supabase
  .from("notes")
  .insert({ body: "hello" })
  .select()
  .single();
~~~

الطلب اللي طلع:

~~~text الطلب
POST https://abcd.supabase.co/rest/v1/notes?select=*
  prefer: return=representation | accept: application/vnd.pgrst.object+json
  body: {"body":"hello"}
~~~

| الحتة | بتعمل إيه | بتبان فين في الطلب |
|---|---|---|
| [[.insert({ body: "hello" })]] | صف جديد، [[user_id]] مش مبعوت لأن الـ default في القاعدة [[auth.uid()]] | [[POST]] والـ body |
| [[.select()]] | رجّعلي الصف اللي اتعمل (من غيرها الـ insert مبيرجّعش داتا) | [[select=*]] و [[prefer: return=representation]] |
| [[.single()]] | رجّعه object مش array، ولازم يبقى صف واحد بالظبط | [[accept: application/vnd.pgrst.object+json]] |

ولما خلّينا الرد زي رد Supabase لما الـ RLS ترفض (status [[403]]):

~~~text الناتج
error: {
  code: '42501',
  details: null,
  hint: null,
  message: 'new row violates row-level security policy for table "notes"'
},
data: null,
status: 403
~~~

[[42501]] كود Postgres لـ «مفيش صلاحية» (insufficient privilege). والـ message دي هي نفس رسالة Postgres بالحرف، لأن الـ API بيعدّيها زي ما هي.

---

## ٦. الـ client بتاع السيرفر: الـ secret key

~~~js
const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});
~~~

- [[process.env]] متغيرات البيئة في Node (env = environment). القيمة جاية من السيرفر نفسه مش من كود بيتبعت للمتصفح، فمحدش يشوفها.
- [[SUPABASE_SECRET_KEY]] بيبدأ بـ [[sb_secret_]]. Supabase بيشغّل طلباته بدور [[service_role]] اللي عنده [[BYPASSRLS]]، يعني الـ RLS مش بتتطبق عليه خالص.
- التالت argument options. [[auth: { persistSession: false }]]: متحفظش session (في المتصفح كانت هتتحفظ في localStorage). السكربت ده مش يوزر بيعمل login، فملوش session أصلًا.

والطلب بيطلع بالـ key ده:

~~~text الطلب
GET https://abcd.supabase.co/rest/v1/orders?select=id | authorization: Bearer sb_secret_yyy
~~~

---

## مين يروح فين

| | publishable ([[sb_publishable_]]) | secret ([[sb_secret_]]) |
|---|---|---|
| مكانه | الـ frontend، عادي يبان | السيرفر بس (backend، Edge Function، سكربت) |
| الدور في القاعدة | [[anon]]، أو [[authenticated]] بعد الـ login | [[service_role]] |
| الـ RLS | بتتطبق | بيعدّيها |
| لو اتسرّب | مفيش مشكلة لو الـ RLS صح | أي حد بقى أدمن على القاعدة |
| الاسم القديم | [[anon]] key | [[service_role]] key |

---

## الخلاصة

- كل دالة في supabase-js بتبني طلب HTTP، والـ API بيحوّله SQL بدور اليوزر.
- [[{ data, error }]] دايمًا، ومفيش exceptions: اتحقق من [[error]] بإيدك.
- [[data]] فاضية مع [[error = null]] غالبًا معناها RLS خبّت الصفوف، مش إن الطلب فشل.
- [[.select()]] بعد [[insert]] عشان يرجّع الصف، و [[.single()]] عشان يرجّعه object.
- الـ publishable للواجهة، والـ secret للسيرفر بس، ومش في متغير بيبدأ بـ [[VITE_]] أو [[NEXT_PUBLIC_]].`,
          lines: [
            "المكتبة.",
            "client برابط المشروع والـ publishable key (عادي يبقوا في كود الواجهة).",
            "login بإيميل وباسورد: من هنا ورايح الطلبات معاها JWT اليوزر.",
            "الدوال مش بترمي error، فاتحقق بنفسك.",
            "اقرا الأوردرات:",
            "من جدول orders،",
            "الأعمدة دي، وجواها البنود، وجوا كل بند اسم المنتج (بالـ FKs)،",
            "المدفوعة بس،",
            "الأحدث الأول،",
            "٢٠ بس. والـ RLS هتفلتر لأوردرات اليوزر ده لوحدها لو الـ policy كده.",
            "اتحقق من الـ error.",
            "ضيف note:",
            "في جدول notes،",
            "الـ body بس، والـ user_id بياخد auth.uid() كـ default في القاعدة،",
            "ورجّع الصف اللي اتعمل (محتاج policy للـ SELECT كمان)،",
            "كـ object مش array.",
            "client بالـ secret key: بيعدّي RLS، ومكانه السيرفر بس ومن env مش في الكود،",
            "ومن غير حفظ session، لأنه مش يوزر.",
            "قفلة."
          ]
        },
        {
          cmd: "policies و auth.uid()",
          title: "policy لكل عملية: مين يقرا ومين يكتب ومين يعدّل",
          desc: R`درس Row Level Security في تاب «PostgreSQL» شرح الفكرة وعمل policy واحدة [[FOR ALL]]. في مشروع حقيقي غالبًا كل عملية ليها قاعدة مختلفة: الكل يقرا الـ notes العامة، وصاحب الـ note بس يقرا الخاصة بتاعته، وأي حد عامل login يضيف note باسمه هو بس، وصاحبها بس يعدّل ويمسح.

عشان كده بتعمل policy لكل عملية ([[FOR SELECT]] و [[FOR INSERT]] و [[FOR UPDATE]] و [[FOR DELETE]]) ولكل role ([[TO anon, authenticated]]).

[[USING]] بيحدد الصفوف الموجودة اللي تقدر تشوفها أو تعدّلها أو تمسحها. [[WITH CHECK]] بيحدد شكل الصف الجديد المسموح بيه بعد INSERT أو UPDATE. و [[auth.uid()]] هو id اليوزر من الـ JWT، و NULL لو مش عامل login.`,
          example: R`CREATE TABLE notes (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id   uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  body      text NOT NULL,
  is_public boolean NOT NULL DEFAULT false
);
CREATE INDEX notes_user_id_idx ON notes (user_id);
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read public or own" ON notes FOR SELECT TO anon, authenticated
  USING (is_public OR user_id = (select auth.uid()));
CREATE POLICY "insert as self" ON notes FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "update own" ON notes FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "delete own" ON notes FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));
BEGIN;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub": "11111111-1111-1111-1111-111111111111", "role": "authenticated"}', true);
SELECT body FROM notes;
UPDATE notes SET body = 'hacked' WHERE user_id <> (select auth.uid());
ROLLBACK;`,
          try: R`في SQL Editor بتاع Supabase (أو [[supabase start]])، اعمل يوزرين من لوحة Auth، وضيف لكل واحد note خاصة وواحد منهم note عامة. استخدم الـ BEGIN و [[SET LOCAL ROLE]] اللي في المثال بالـ id بتاع اليوزر الأول، وجرّب: SELECT، و UPDATE على note اليوزر التاني، و INSERT بـ user_id اليوزر التاني، و UPDATE يغيّر user_id بتاع note بتاعته لليوزر التاني. وبعدين جرّب SELECT كـ [[anon]] من غير claims.`,
          sol: R`كيوزر أول: الـ SELECT هيرجّع الـ notes بتاعته (الخاصة والعامة) والـ notes العامة بتاعة غيره، ومش هيرجّع الخاصة بتاعة اليوزر التاني.

الـ UPDATE على note غيره هيرجّع [[UPDATE 0]] من غير error: الـ USING خبّى الصف، فالأمر ملقاش حاجة يعدّلها. نفس الحاجة للـ DELETE.

الـ INSERT بـ user_id حد تاني: [[new row violates row-level security policy for table "notes"]]، لأن الـ WITH CHECK رفض.

تغيير user_id بتاع note بتاعته لحد تاني: نفس الـ error. الـ USING سمح له يوصل للصف (هو بتاعه)، بس الـ WITH CHECK رفض الشكل الجديد. لو مكتبتش WITH CHECK خالص في policy الـ UPDATE، Postgres بيستخدم شرط الـ USING للصف الجديد كمان، فبيترفض برضه. اللي بيفتح الباب إنك تكتبها أوسع من الـ USING: مع [[WITH CHECK (true)]] قدر «يرمي» note عامة على حساب حد تاني ([[UPDATE 1]]). الخاصة اترفضت برضه مع [[WHERE id = …]]، لأن Postgres بيقرا الصف بشرط الـ SELECT كمان، فالصف الجديد لازم يفضل ظاهر له. متعتمدش على ده: [[UPDATE]] من غير WHERE عدّى على الاتنين.

وكـ anon من غير claims: [[auth.uid()]] بيرجّع NULL، فالشرط بيبقى [[is_public OR NULL]]، فيرجع العام بس.

ولو كل حاجة رجعت، اتأكد إنك مش شغال كـ postgres: الـ superuser وصاحب الجدول بيعدّوا RLS، عشان كده الـ SET LOCAL ROLE مهم في الاختبار.`,
          solCode: R`BEGIN;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub": "<id اليوزر الأول>", "role": "authenticated"}', true);
SELECT body, is_public FROM notes;
UPDATE notes SET body = 'hacked' WHERE user_id = '<id اليوزر التاني>';
INSERT INTO notes (user_id, body) VALUES ('<id اليوزر التاني>', 'fake');
ROLLBACK;

BEGIN;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub": "<id اليوزر الأول>", "role": "authenticated"}', true);
UPDATE notes SET user_id = '<id اليوزر التاني>' WHERE user_id = (select auth.uid());
ROLLBACK;

BEGIN;
SET LOCAL ROLE anon;
SELECT body FROM notes;
ROLLBACK;`,
          flag: "script",
          deep: {
            why: "الـ RLS هو الـ backend بتاعك في Supabase. policy واحدة FOR ALL سهلة بس غالبًا غلط: يا إما بتقفل حاجة المفروض تبقى عامة، يا بتفتح كتابة لحد المفروض يقرا بس. ولما كل عملية ليها policy، القواعد بتبان زي متطلبات البيزنس بالظبط، وسهل تراجعها.",
            how: R`الـ policies بتتجمع بـ OR: لو فيه اتنين FOR SELECT، الصف بيظهر لو أي واحدة سمحت (دي الـ PERMISSIVE، الافتراضي). وفيه [[AS RESTRICTIVE]] بتتجمع بـ AND، مفيدة لشرط لازم يتحقق دايمًا (زي «الحساب مش موقوف»).

[[FOR SELECT]] بتاخد USING بس. [[FOR INSERT]] بتاخد WITH CHECK بس. [[FOR UPDATE]] بتاخد الاتنين. [[FOR DELETE]] بتاخد USING بس. وفي UPDATE و DELETE، Postgres محتاج يقرا الصف الأول، فالـ SELECT policy بتأثر عليهم كمان.

[[(select auth.uid())]] بين قوسين بـ select: Postgres بيحسبها مرة واحدة للاستعلام كله (initPlan) بدل مرة لكل صف. على جدول فيه مليون صف الفرق كبير. ونفس الحاجة لـ [[auth.jwt()]].

[[auth.uid()]] في Supabase دالة بتقرا [[request.jwt.claims]] من إعدادات الـ session، والـ API بيحطها من الـ JWT مع كل طلب. عشان كده الاختبار في SQL بيبقى بـ [[set_config('request.jwt.claims', ...)]] و [[SET LOCAL ROLE authenticated]] جوه transaction.

الأداء: كل شرط في policy بيتضاف على كل استعلام. index على [[user_id]] ضروري. والـ policies اللي فيها subquery على جدول تاني ([[EXISTS (SELECT 1 FROM members WHERE ...)]]) لازم يكون عليها index، أو تحطها في دالة [[security definer]] بتتعمل مرة.

[[DEFAULT auth.uid()]] على user_id بيخلي الـ frontend ميبعتش user_id خالص. والـ WITH CHECK بيضمن إنه لو بعته، يكون هو.`,
            when: "كل جدول في public في مشروع Supabase، من أول migration. ابدأ بـ «مقفول» (ENABLE RLS)، وافتح كل عملية لوحدها باللي محتاجه. وحط الـ policies في ملفات migrations مش من اللوحة بإيدك، عشان تبقى في git وتتراجع.",
            mistakes: R`UPDATE policy فيها [[WITH CHECK (true)]] عشان «الـ error يروح»: كده صف ممكن يتنقل لحد تاني. [[TO public]] أو من غير TO فتنطبق على anon كمان من غير ما تقصد. [[auth.uid()]] من غير select حواليها فالاستعلام يبطأ على جداول كبيرة. تختبر من SQL Editor كـ postgres فكل حاجة تعدّي. من غير index على user_id. شرط بيعتمد على [[user_metadata]] في الـ JWT: ده اليوزر يقدر يعدّله بنفسه، فمتستخدموش للصلاحيات. استخدم [[app_metadata]] أو جدول أدوار.`
          },
          teach: R`## الفكرة: ٤ قواعد، واحدة لكل عملية

المثال بيعمل جدول [[notes]]، ويقفله بـ RLS، ويفتح كل عملية (قراية، إضافة، تعديل، مسح) بقاعدة لوحدها. وفي الآخر بيختبر القواعد دي من SQL كأنه يوزر جاي من الـ API.

**إزاي جرّبناه:** على [[postgres:18]] في Docker، مش على Supabase. فعملنا بإيدنا الحاجات اللي Supabase بيعملها لوحده: الأدوار [[anon]] و [[authenticated]] و [[service_role]]، وجدول [[auth.users]] فيه يوزرين (سارة [[1111...]] وعمر [[2222...]])، ودالة [[auth.uid()]] بنفس تعريف Supabase (بتقرا الـ [[sub]] من إعداد اسمه [[request.jwt.claims]]). والـ notes: سارة عندها note خاصة، وعمر عنده واحدة خاصة وواحدة عامة.

---

## ١. الجدول

~~~sql
CREATE TABLE notes (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id   uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  body      text NOT NULL,
  is_public boolean NOT NULL DEFAULT false
);
~~~

| العمود | الحتة | معناها |
|---|---|---|
| [[id]] | [[GENERATED ALWAYS AS IDENTITY]] | رقم بيزيد لوحده، ومحدش يقدر يبعته بإيده |
| [[user_id]] | [[uuid]] | نفس نوع الـ id في [[auth.users]] |
| | [[DEFAULT auth.uid()]] | لو الـ insert مبعتش user_id، خد id اليوزر اللي عامل الطلب |
| | [[REFERENCES auth.users (id)]] | FK: لازم يكون يوزر موجود |
| | [[ON DELETE CASCADE]] | لو اليوزر اتمسح، notes بتاعته تتمسح معاه |
| [[is_public]] | [[DEFAULT false]] | الـ note خاصة إلا لو قلت غير كده |

~~~sql
CREATE INDEX notes_user_id_idx ON notes (user_id);
~~~

كل policy تحت فيها [[user_id = ...]]، يعني الشرط ده هيتضاف على **كل** استعلام على الجدول. فالـ index عليه مش رفاهية.

---

## ٢. اقفل الجدول: [[ENABLE ROW LEVEL SECURITY]]

~~~sql
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
~~~

من اللحظة دي، أي دور مش صاحب الجدول ومش superuser **مش هيشوف ولا صف** لحد ما policy تسمح. ده الوضع الآمن: مقفول، وبتفتح بالواحدة.

---

## ٣. الـ policies حتة حتة

كل policy ليها نفس الهيكل:

~~~text هيكل CREATE POLICY
CREATE POLICY "الاسم" ON الجدول  FOR العملية  TO مين  USING (...)  WITH CHECK (...)
~~~

- [[FOR]]: العملية: [[SELECT]] أو [[INSERT]] أو [[UPDATE]] أو [[DELETE]] (أو [[ALL]]).
- [[TO]]: الأدوار اللي القاعدة دي ليهم. لو مكتبتهاش يبقى [[PUBLIC]]، يعني الكل.
- [[USING]]: شرط على الصفوف **الموجودة**: تشوف أنهي، وتعدّل أنهي، وتمسح أنهي.
- [[WITH CHECK]]: شرط على الصف **الجديد** بعد INSERT أو UPDATE.

### القراية

~~~sql
CREATE POLICY "read public or own" ON notes FOR SELECT TO anon, authenticated
  USING (is_public OR user_id = (select auth.uid()));
~~~

الصف يبان لو عام، **أو** بتاعي. و [[TO anon, authenticated]] يعني حتى اللي مش عامل login يقرا (بس هيشوف العام بس، تحت هنشوف ليه).

### ليه [[(select auth.uid())]] مش [[auth.uid()]] بس؟

لو كتبتها من غير [[select]]، Postgres ممكن يناديها مرة لكل صف. بالقوسين والـ [[select]] بتبقى subquery مستقلة، فبيحسبها **مرة واحدة** للاستعلام كله. شوف خطة التنفيذ:

~~~sql
EXPLAIN (COSTS OFF) SELECT body FROM notes WHERE is_public OR user_id = (select auth.uid());
~~~

~~~text الناتج
 Seq Scan on notes
   Filter: (is_public OR (user_id = (InitPlan 1).col1))
   InitPlan 1
     ->  Result
~~~

[[InitPlan 1]] يعني «احسب ده الأول مرة واحدة»، والفلتر بيقارن بالنتيجة الجاهزة [[(InitPlan 1).col1]]. ([[Seq Scan]] هنا عادي لأن الجدول فيه ٣ صفوف بس.)

### الإضافة

~~~sql
CREATE POLICY "insert as self" ON notes FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()));
~~~

[[TO authenticated]] بس: الـ anon ميضيفش. و [[WITH CHECK]] بيقول: الصف الجديد لازم [[user_id]] بتاعه يبقى أنا. الـ INSERT ملهوش USING لأنه مفيش صف قديم.

### التعديل

~~~sql
CREATE POLICY "update own" ON notes FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
~~~

الاتنين هنا: [[USING]] «تعدّل صفوفك بس»، و [[WITH CHECK]] «وبعد التعديل الصف لازم يفضل بتاعك». لو شلت التانية، Postgres بيطبّق شرط الـ [[USING]] على الصف الجديد كمان (جرّبناها: نفس الـ error). كتابتها أوضح للي بيراجع. والخطر الحقيقي [[WITH CHECK (true)]]: ساعتها تقدر تحوّل [[user_id]] بتاع note عامة لحد تاني (والخاصة كمان لو الـ [[UPDATE]] من غير WHERE).

### المسح

~~~sql
CREATE POLICY "delete own" ON notes FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));
~~~

الـ DELETE ملهوش صف جديد، فـ USING بس.

| العملية | USING | WITH CHECK |
|---|---|---|
| SELECT | أيوه | لأ |
| INSERT | لأ | أيوه |
| UPDATE | أيوه | أيوه |
| DELETE | أيوه | لأ |

---

## ٤. الاختبار: نتظاهر إننا يوزر جاي من الـ API

لو شغّلت SELECT كده على طول وانت [[postgres]]، هتشوف كل حاجة، لأن الـ superuser وصاحب الجدول بيعدّوا الـ RLS:

~~~text الناتج كـ postgres
     body
--------------
 sara private
 omar private
 omar public
(3 rows)
~~~

عشان كده بنعمل اللي الـ API بيعمله مع كل طلب:

~~~sql
BEGIN;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub": "11111111-1111-1111-1111-111111111111", "role": "authenticated"}', true);
~~~

- [[BEGIN]]: افتح transaction، عشان كل اللي جاي يتلغي في الآخر.
- [[SET LOCAL ROLE authenticated]]: اشتغل بدور [[authenticated]]. و [[LOCAL]] يعني لحد آخر الـ transaction بس.
- [[set_config(الاسم, القيمة, true)]]: حط قيمة في إعداد اسمه [[request.jwt.claims]]. القيمة JSON زي اللي جوه الـ JWT، و [[sub]] (من subject) هو id اليوزر. و [[true]] التالتة معناها «للـ transaction دي بس» زي [[LOCAL]].

وناتج [[set_config]] هو القيمة نفسها:

~~~text الناتج
 {"sub": "11111111-1111-1111-1111-111111111111", "role": "authenticated"}
~~~

من هنا [[auth.uid()]] بترجّع [[11111111-...]]، يعني احنا سارة.

### SELECT كسارة

~~~sql
SELECT body FROM notes;
~~~

~~~text الناتج
     body
--------------
 sara private
 omar public
(2 rows)
~~~

بتاعتها، والعامة بتاعة عمر. الخاصة بتاعة عمر اختفت، **من غير error**.

### UPDATE على صفوف غيرها

~~~sql
UPDATE notes SET body = 'hacked' WHERE user_id <> (select auth.uid());
ROLLBACK;
~~~

[[<>]] يعني «لا يساوي». الأمر بيحاول يعدّل كل notes الناس التانية:

~~~text الناتج
UPDATE 0
ROLLBACK
~~~

[[UPDATE 0]]: صفر صفوف اتعدّلت، ومفيش error. الـ USING خلّى صفوف عمر مش موجودة بالنسبة لها أصلًا. و [[ROLLBACK]] بيلغي الـ transaction ويرجّع الدور الطبيعي.

### باقي التجارب (من الـ sol، اتشغّلت على نفس القاعدة)

| التجربة كسارة | الناتج | مين منع |
|---|---|---|
| [[INSERT]] بـ [[user_id]] عمر | [[ERROR: new row violates row-level security policy for table "notes"]] | WITH CHECK بتاع INSERT |
| [[INSERT INTO notes (body) VALUES (...) RETURNING ...]] من غير user_id | اتعمل و [[user_id]] = [[1111...]] | الـ DEFAULT خد [[auth.uid()]] |
| [[UPDATE]] يحوّل note بتاعتها لعمر | نفس الـ ERROR | WITH CHECK بتاع UPDATE |
| [[DELETE]] note عمر الخاصة | [[DELETE 0]] | USING بتاع DELETE |

### كـ anon

~~~sql
BEGIN;
SET LOCAL ROLE anon;
SELECT auth.uid();
SELECT body FROM notes;
~~~

~~~text الناتج
 uid
-----

(1 row)

    body
-------------
 omar public
(1 row)
~~~

مفيش claims، فـ [[auth.uid()]] رجعت فاضية (NULL). والشرط بقى [[is_public OR user_id = NULL]]، والمقارنة بـ NULL عمرها ما تبقى true، فالعام بس هو اللي ظهر. ولو الـ anon حاول INSERT: نفس رسالة الـ RLS، لأن مفيش INSERT policy ليه أصلًا.

---

## الخلاصة

- [[ENABLE ROW LEVEL SECURITY]] الأول، وبعدين policy لكل عملية ولكل دور ([[TO]]).
- [[USING]] للصفوف الموجودة، و [[WITH CHECK]] للصف الجديد، و UPDATE محتاج الاتنين.
- الرفض في SELECT و UPDATE و DELETE **صامت** (صفوف أقل أو [[UPDATE 0]])، وفي INSERT أو تغيير الصاحب **error**.
- [[(select auth.uid())]] بتتحسب مرة واحدة، و index على [[user_id]].
- اختبر بـ [[SET LOCAL ROLE]] و [[set_config('request.jwt.claims', ...)]] جوه [[BEGIN]]/[[ROLLBACK]]، مش كـ postgres.`,
          lines: [
            "جدول notes:",
            "رقم،",
            "صاحبها: افتراضيًا اليوزر اللي عامل الطلب، ومسح اليوزر يمسح notes بتاعته،",
            "النص،",
            "وعامة ولا خاصة.",
            "قفلة.",
            "index على user_id: كل policy هتفلتر بيه.",
            "اقفل الجدول: مفيش صف لحد لحد ما تضيف policy.",
            "القراية: للـ anon والـ authenticated،",
            "العامة، أو بتاعتي أنا.",
            "الإضافة: للي عامل login بس،",
            "والصف الجديد لازم يكون باسمي.",
            "التعديل: الصفوف اللي أوصلها بتاعتي،",
            "والشكل الجديد لازم يفضل بتاعي (ممنوع تحوّلها لحد تاني).",
            "المسح: للي عامل login،",
            "بتاعتي بس.",
            "اختبار من SQL: transaction،",
            "اشتغل بدور authenticated (زي ما الـ API بيعمل)،",
            "وحط الـ JWT claims: auth.uid() هترجّع الـ sub ده.",
            "هيرجّع العام وبتاعي بس.",
            "هيرجّع UPDATE 0: صفوف غيري مستخبية.",
            "ارجع من غير ما تحفظ أي حاجة."
          ]
        },
        {
          cmd: "rpc",
          title: "نادي دالة Postgres من الـ frontend: security invoker ولا definer",
          desc: R`لما عملية محتاجة كذا خطوة لازم تحصل مع بعض (خصم مخزون وإنشاء أوردر)، أو حساب على داتا كتير (إجمالي، ترتيب)، مينفعش تعملها بكذا طلب من الـ frontend. بتكتبها function في Postgres (درس CREATE FUNCTION في المستوى التاني) وتناديها: [[supabase.rpc("place_order", { p_product_id: 5, p_qty: 2 })]].

أسماء الـ parameters في الـ object لازم تبقى نفس أسماء الـ parameters في الدالة. والنتيجة في [[data]]: قيمة، أو array لو الدالة بترجّع جدول.

الأمان: الافتراضي [[SECURITY INVOKER]]، يعني الدالة بتشتغل بصلاحيات اليوزر اللي ناداها، والـ RLS بتتطبق جواها. [[SECURITY DEFINER]] بتشتغل بصلاحيات صاحبها (غالبًا postgres) وبتعدّي RLS، فلازم تتحقق جواها بنفسك مين بينادي، وتقفلها بـ [[REVOKE EXECUTE]] عن اللي مش المفروض يناديها.`,
          example: R`CREATE FUNCTION public.my_notes_count() RETURNS bigint
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = '' AS $$
  SELECT count(*) FROM public.notes WHERE user_id = (select auth.uid());
$$;
CREATE FUNCTION public.all_notes_count() RETURNS bigint
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT count(*) FROM public.notes;
$$;
REVOKE EXECUTE ON FUNCTION public.all_notes_count() FROM PUBLIC, anon, authenticated;
BEGIN;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub": "22222222-2222-2222-2222-222222222222"}', true);
SELECT public.my_notes_count();
SELECT public.all_notes_count();
ROLLBACK;`,
          try: R`اعمل الدالتين في مشروعك. من supabase-js وانت عامل login، نادي [[rpc("my_notes_count")]] و [[rpc("all_notes_count")]]. وبعدين من سكربت على السيرفر بالـ secret key نادي التانية. وبعدين شيل سطر الـ REVOKE (اعمل الدالة من جديد) ونادي [[all_notes_count]] من المتصفح تاني.`,
          sol: R`[[my_notes_count]] هترجّع عدد الـ notes بتاعتك بس، لأنها INVOKER والـ RLS شغالة، والشرط كمان جواها بـ auth.uid().

[[all_notes_count]] من المتصفح هترجّع error: [[permission denied for function all_notes_count]] (في supabase-js هتلاقيها في [[error.message]] و [[error.code]] = [[42501]]). ومن السيرفر بالـ secret key هترجّع العدد الكلي لكل اليوزرز، لأن service_role عنده صلاحيات والدالة DEFINER.

من غير الـ REVOKE: أي يوزر (وحتى anon) يقدر يناديها ويعرف عدد كل الـ notes في النظام. هنا العدد بس، بس تخيّل دالة DEFINER بترجّع صفوف أو بتعدّل: ده يبقى bypass كامل للـ RLS من الـ frontend. عشان كده أي دالة DEFINER في public يا إما جواها check على [[auth.uid()]]، يا إما مقفولة بـ REVOKE. وخد بالك إن Postgres بيدّي [[EXECUTE]] لـ [[PUBLIC]] افتراضيًا على أي دالة جديدة، و Supabase كمان بيدّي anon و authenticated، فلازم الـ REVOKE يشيل الاتنين.`,
          solCode: R`// في الواجهة، واليوزر عامل login
const mine = await supabase.rpc("my_notes_count");
console.log(mine.data, mine.error);
const all = await supabase.rpc("all_notes_count");
console.log(all.data, all.error?.code, all.error?.message);

// على السيرفر بالـ secret key
const adminAll = await admin.rpc("all_notes_count");
console.log(adminAll.data);`,
          flag: "script",
          deep: {
            why: "من غير backend، الـ rpc هو الطريقة الوحيدة تعمل عملية ذرية (atomic) من الـ frontend: عشر طلبات insert و update ورا بعض من المتصفح ممكن نصهم ينجح ونصهم يفشل، أو اليوزر يقفل الصفحة في النص. والدالة بتشتغل في transaction واحدة جوه القاعدة.",
            how: R`[[supabase.rpc(name, args)]] بيبعت POST لـ [[/rest/v1/rpc/name]] والـ args JSON، والـ API بيطابق أسماء المفاتيح بأسماء الـ parameters. لو الاسم غلط هتاخد error إن الدالة مش موجودة بالتوقيع ده. ولو الدالة بترجّع جدول تقدر تكمّل عليها فلاتر: [[rpc("search_notes", { q }).select("id, body").limit(10)]].

[[SET search_path = '']] مهم جدًا مع DEFINER: من غيره، حد يقدر يعمل object بنفس الاسم في schema تانية ويخلي دالتك تستخدمه بصلاحيات postgres. عشان كده كل الأسماء جوه الدالة بتتكتب كاملة ([[public.notes]]). و Security Advisor في لوحة Supabase بينبّهك لأي دالة من غير search_path.

إمتى DEFINER؟ لما الدالة محتاجة تقرا جدول اليوزر مش مسموح له يقراه مباشرة، زي «هل أنا عضو في الفريق ده؟» على جدول members، أو trigger على [[auth.users]] بيعمل profile. وفي الحالة دي الدالة بترجّع أقل حاجة ممكنة (boolean مثلًا)، ومش بتاخد id يوزر كـ parameter (خدها من [[auth.uid()]]، وإلا أي حد هيبعت id غيره).

الأخطاء: [[RAISE EXCEPTION 'OUT_OF_STOCK']] بترجع في [[error.message]]، فتقدر تتعامل معاها في الواجهة. ومتحطش فيها داتا حساسة.

والـ Edge Functions بديل لما المنطق محتاج API برّه (دفع أو إيميل) أو مكتبات JavaScript. الـ rpc للمنطق اللي كله داتا.`,
            when: "عمليات من كذا خطوة (أوردر، تحويل رصيد، حجز)، وبحث أو تقارير فيها SQL معقد (full-text، و pg_trgm، و window functions)، وأي حاجة محتاجة تبقى atomic أو أسرع من كذا رحلة للسيرفر.",
            mistakes: R`DEFINER من غير search_path ومن غير REVOKE. دالة DEFINER بتاخد [[p_user_id]] من الـ client وتثق فيه. أسماء parameters مختلفة بين الدالة والـ object. تتجاهل [[error]]. تعمل الدالة من اللوحة ومحدش عارف إنها موجودة؛ حطها في migration. ودالة بترجّع [[SETOF notes]] وهي DEFINER، فبترجّع كل الـ notes لأي حد.`
          },
          teach: R`## الفكرة: دالة في القاعدة، والـ frontend يناديها بالاسم

المثال بيعمل دالتين بيعدّوا notes: واحدة بتشتغل **بصلاحيات اللي بينادي** ([[SECURITY INVOKER]])، وواحدة **بصلاحيات صاحبها** ([[SECURITY DEFINER]]). وبعدين بيقفل التانية ويختبر الاتنين كيوزر عادي.

**إزاي جرّبناه:** نفس قاعدة الدرس اللي فات على [[postgres:18]] في Docker (الأدوار و [[auth.uid()]] متعملين بإيدنا زي Supabase، وجدول notes بالـ policies بتاعته وفيه ٣ صفوف: لسارة واحدة، ولعمر اتنين). وكمان نفس صلاحيات Supabase الافتراضية: أي دالة جديدة في [[public]] بتاخد [[EXECUTE]] لـ [[anon]] و [[authenticated]] و [[service_role]]. وجزء supabase-js اتشغّل بـ fetch مزيف بيطبع الطلب.

---

## ١. الدالة الأولى: INVOKER

~~~sql
CREATE FUNCTION public.my_notes_count() RETURNS bigint
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = '' AS $$
  SELECT count(*) FROM public.notes WHERE user_id = (select auth.uid());
$$;
~~~

حتة حتة:

| الحتة | معناها |
|---|---|
| [[public.my_notes_count()]] | اسم الدالة في schema [[public]] (الـ API بيكشف الـ schema دي)، ومن غير parameters |
| [[RETURNS bigint]] | بترجّع رقم واحد. [[count(*)]] نوعه [[bigint]] |
| [[LANGUAGE sql]] | جسمها SQL عادي (مش plpgsql)، آخر SELECT هو النتيجة |
| [[STABLE]] | مش بتعدّل حاجة، ونفس المدخلات في نفس الاستعلام بتدّي نفس النتيجة. الـ API بيشغّل الدوال الـ STABLE في transaction للقراية بس |
| [[SECURITY INVOKER]] | بصلاحيات اللي بينادي، فالـ RLS بتتطبق جواها. ده الافتراضي لو مكتبتهوش |
| [[SET search_path = '']] | جوه الدالة مفيش schema افتراضية، فلازم كل اسم يتكتب كامل ([[public.notes]]) |
| [[AS $$ ... $$]] | [[$$]] علامة بداية ونهاية لجسم الدالة، بدل الـ quotes، عشان تقدر تكتب [[']] جواه عادي |

---

## ٢. الدالة التانية: DEFINER

~~~sql
CREATE FUNCTION public.all_notes_count() RETURNS bigint
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT count(*) FROM public.notes;
$$;
~~~

الفرق كلمة واحدة: [[SECURITY DEFINER]]. الدالة بتشتغل بصلاحيات **صاحبها**، واللي عملها هنا [[postgres]] (وده صاحب الجدول كمان)، فالـ RLS مش بتتطبق جواها والعد بيشمل الكل.

وهنا [[search_path = '']] بقى ضروري: الدالة دي بتشتغل كـ postgres، فلو بتدوّر على الأسماء في schemas تانية، حد ممكن يعمل جدول أو دالة بنفس الاسم في schema هو بيتحكم فيها ويخليها تتنفذ بصلاحيات postgres.

### مين يقدر ينادي الدالة دلوقتي؟

~~~sql
SELECT proname, proacl FROM pg_proc WHERE proname LIKE '%notes_count';
~~~

[[pg_proc]] جدول النظام اللي فيه كل الدوال، و [[proacl]] صلاحياتها (acl = Access Control List).

~~~text الناتج
     proname     |                       proacl
-----------------+----------------------------------------------------------------
 my_notes_count  | {=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}
 all_notes_count | {=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}
~~~

اقرا كل حتة كده: [[مين=صلاحيات/مين اداها]]. و [[X]] يعني EXECUTE. و [[=X/postgres]] اللي مفيش قبل الـ [[=]] اسم ده [[PUBLIC]]، يعني **أي دور**. يعني الدالة اللي بتعدّي الـ RLS، أي حد يقدر يناديها.

---

## ٣. اقفلها: [[REVOKE EXECUTE]]

~~~sql
REVOKE EXECUTE ON FUNCTION public.all_notes_count() FROM PUBLIC, anon, authenticated;
~~~

اسحب صلاحية التنفيذ من التلاتة. لازم الاتنين: [[PUBLIC]] (الافتراضي بتاع Postgres) و [[anon, authenticated]] (اللي Supabase اداهم). لو شلت واحد بس، التاني لسه بيفتحها.

~~~text proacl بعد الـ REVOKE
 all_notes_count | {postgres=X/postgres,service_role=X/postgres}
~~~

فضل [[postgres]] و [[service_role]] (اللي بيستخدمه الـ secret key) بس.

---

## ٤. الاختبار كيوزر

~~~sql
BEGIN;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub": "22222222-2222-2222-2222-222222222222"}', true);
SELECT public.my_notes_count();
SELECT public.all_notes_count();
ROLLBACK;
~~~

نفس طريقة الدرس اللي فات: دور [[authenticated]]، و [[sub]] هو id عمر.

~~~text الناتج
 my_notes_count
----------------
              2
(1 row)

ERROR:  permission denied for function all_notes_count
ROLLBACK
~~~

- [[my_notes_count]] رجّعت [[2]]: notes عمر بس.
- [[all_notes_count]] اترفضت قبل ما تتنفذ، لأن [[authenticated]] ملوش EXECUTE.

ونفس الدالة بدور [[service_role]]:

~~~text الناتج
 all_notes_count
-----------------
               3
~~~

[[3]]: كل الـ notes لكل اليوزرز.

### ولو نسيت الـ REVOKE؟

رجّعنا الصلاحية لـ [[anon]] وجرّبنا بدوره (من غير login خالص):

~~~text الناتج كـ anon
 all_notes_count
-----------------
               3

 count
-------
     1
~~~

نفس الدور: [[SELECT count(*) FROM notes]] مباشرة رجّع [[1]] (العامة بس، الـ RLS شغالة)، بس الدالة رجّعت [[3]]. يعني الدالة DEFINER فتحت باب حوالين الـ RLS.

---

## ٥. من الـ frontend: [[supabase.rpc]]

~~~js
const mine = await supabase.rpc("my_notes_count");
console.log(mine.data, mine.error);
const all = await supabase.rpc("all_notes_count");
console.log(all.data, all.error?.code, all.error?.message);
~~~

الطلبات اللي supabase-js بعتها فعلًا:

~~~text الطلبات
POST https://abcd.supabase.co/rest/v1/rpc/my_notes_count
  body: {}
POST https://abcd.supabase.co/rest/v1/rpc/place_order
  body: {"p_product_id":5,"p_qty":2}
~~~

[[rpc("اسم", { ... })]] بيبقى [[POST]] على [[/rest/v1/rpc/اسم]]، والـ object بيتبعت JSON، والـ API بيطابق كل مفتاح باسم parameter في الدالة. فلو الدالة [[place_order(p_product_id bigint, p_qty int)]]، المفاتيح لازم [[p_product_id]] و [[p_qty]] بالحرف.

والردود (إحنا اللي كتبناها على شكل رد Supabase، وفيها نفس رسالة Postgres اللي فوق):

~~~text الناتج
2 null
null 42501 permission denied for function all_notes_count
~~~

و [[?.]] في [[all.error?.code]] اسمها optional chaining: «لو [[error]] موجود هات [[code]]، ولو [[null]] رجّع [[undefined]] من غير ما تقع».

---

## الخلاصة

| | INVOKER (الافتراضي) | DEFINER |
|---|---|---|
| بصلاحيات مين | اللي بينادي | صاحب الدالة |
| الـ RLS جواها | بتتطبق | بتتعدّي |
| محتاجة إيه | ولا حاجة زيادة | [[search_path = '']]، و [[REVOKE]] أو check على [[auth.uid()]] جواها |

- Postgres بيدّي EXECUTE لـ [[PUBLIC]] على أي دالة جديدة، و Supabase بيدّي [[anon]] و [[authenticated]]، فالـ REVOKE لازم يشيل التلاتة.
- [[rpc]] = [[POST /rest/v1/rpc/الاسم]]، وأسماء المفاتيح = أسماء الـ parameters.
- الـ error بيرجع في [[error]] زي أي طلب، و [[42501]] = مفيش صلاحية.`,
          lines: [
            "دالة بتعدّ notes اليوزر اللي بينادي،",
            "INVOKER (بصلاحياته والـ RLS شغالة)، و search_path فاضي عشان الأمان.",
            "العد بـ auth.uid()، والأسماء كاملة بالـ schema.",
            "قفلة.",
            "دالة بتعدّ كل الـ notes في النظام،",
            "DEFINER: بتشتغل بصلاحيات postgres وبتعدّي RLS.",
            "العد من غير أي شرط.",
            "قفلة.",
            "اقفلها: محدش من الـ frontend يقدر يناديها (السيرفر بالـ secret key بس).",
            "اختبار:",
            "كيوزر عامل login،",
            "بالـ id ده.",
            "بترجّع notes بتاعته بس.",
            "error: permission denied.",
            "ارجع."
          ]
        },
        {
          cmd: "Storage و Realtime",
          title: "ارفع صورة البروفايل في فولدر اليوزر، واسمع الأوردرات الجديدة لحظة بلحظة",
          desc: R`Storage: ملفات في buckets. الـ bucket ممكن يبقى public (أي حد معاه الرابط يشوف الملف) أو private (بتطلب رابط مؤقت [[createSignedUrl]]). والصلاحيات بـ RLS برضه، بس على جدول [[storage.objects]]: كل ملف صف، واسم الملف (المسار) في عمود [[name]]. النمط المشهور: كل يوزر يرفع في فولدر اسمه الـ id بتاعه، والـ policy بتقارن أول جزء من المسار بـ [[auth.uid()]].

Realtime: [[postgres_changes]] بيبعتلك كل INSERT أو UPDATE أو DELETE على جدول لحظة ما يحصل، عن طريق websocket. الجدول لازم يتضاف لـ publication اسمها [[supabase_realtime]]، والـ RLS بتتطبق: كل يوزر بيوصله بس التغييرات على الصفوف اللي يقدر يقراها.`,
          example: R`const path = $__bt$__{user.id}/avatar.png$__bt;
const { error: upError } = await supabase.storage
  .from("avatars")
  .upload(path, file, { upsert: true, contentType: file.type });
const { data: signed } = await supabase.storage.from("avatars").createSignedUrl(path, 60 * 60);

const channel = supabase
  .channel("my-orders")
  .on("postgres_changes", { event: "INSERT", schema: "public", table: "orders" }, (payload) => {
    console.log("new order", payload.new);
  })
  .subscribe();

await supabase.removeChannel(channel);`,
          try: R`اعمل bucket private اسمه [[avatars]]، وضيف policies على storage.objects للـ INSERT والـ SELECT والـ UPDATE بشرط [[(storage.foldername(name))[1] = (select auth.uid())::text]]. ارفع صورة في فولدرك، وبعدين جرّب ترفع في [[other-user-id/avatar.png]]. وبعدين فعّل realtime على جدول orders ([[alter publication supabase_realtime add table orders]])، وافتح الصفحة في تابين بيوزرين مختلفين، وضيف أوردر ليوزر منهم.`,
          sol: R`الرفع في فولدرك هينجح. الرفع في فولدر حد تاني هيرجّع error فيه [[new row violates row-level security policy]] (بـ status 403). ولو الرفع العادي نفسه فشل بنفس الرسالة رغم إن INSERT policy صح، غالبًا ناقصك SELECT policy: الـ Storage API بيعمل INSERT ومعاه RETURNING، فمحتاج يقدر يقرا الصف اللي اتعمل. و [[upsert: true]] (استبدال الصورة) محتاج UPDATE policy كمان.

الـ signed URL هيشتغل ساعة وبعدين يرجّع error. الرابط العادي ([[getPublicUrl]]) مش هيشتغل لأن الـ bucket private.

وفي realtime: التاب بتاع صاحب الأوردر هيطبع [[new order]] ومعاه الصف، والتاب التاني مش هيوصله حاجة، لو الـ RLS على orders بتسمح لكل يوزر يقرا أوردراته بس. لو ولا تاب وصله حاجة: الجدول مش في الـ publication، أو الـ subscribe فشل (بص على الـ status في callback الـ subscribe). ولو الاتنين وصلهم: الـ RLS مش متفعلة أو فيها policy فاتحة.`,
          solCode: R`create policy "avatar read own" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar upload own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar replace own" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

alter publication supabase_realtime add table public.orders;

// في الواجهة
const bad = await supabase.storage.from("avatars").upload("someone-else/avatar.png", file);
console.log(bad.error?.message);`,
          flag: "script",
          deep: {
            why: "كل تطبيق تقريبًا فيه صور بروفايل أو مرفقات، وكتير فيهم «تحديث لحظي» (أوردر جديد في لوحة المطعم، رسالة جديدة). Supabase بيدّيك الاتنين من غير سيرفر ملفات ولا websocket server، بس نفس قاعدة الأمان: كله RLS، وأي policy ناقصة يا إما بتقفل الخدمة يا بتفتحها للكل.",
            how: R`Storage: الملفات نفسها في object storage (زي S3)، والـ metadata صف في [[storage.objects]] (bucket_id و name و owner). كل عملية من الـ client بتتحول عملية على الجدول ده، فالـ RLS بتحكم: upload = INSERT، و download و list = SELECT، و upsert = SELECT و UPDATE، و remove = DELETE.

[[storage.foldername(name)]] بتقسم المسار لـ array فولدرات، و [[(...)[1]]] أول فولدر (Postgres arrays بتبدأ من 1). والمقارنة بـ [[auth.uid()::text]] لأن الـ uid نوعه uuid والمسار نص.

الـ public bucket: القراية مش محتاجة policy ولا login، أي حد عنده الرابط. مناسب للصور العامة (صور منتجات). الـ private: [[createSignedUrl(path, ثواني)]] رابط مؤقت. ومتحطش حاجة حساسة (بطايق، وعقود) في public أبدًا. الـ URL ممكن يتخمن أو يتسرّب.

Realtime postgres_changes: Postgres بيكتب التغييرات في الـ WAL، وسيرفر Realtime بيقراها من publication [[supabase_realtime]]، ولكل subscriber بيتأكد من RLS قبل ما يبعت. و [[filter: "user_id=eq." + id]] بيقلل اللي بيتبعت. للـ DELETE، الـ payload فيه الـ primary key بس، إلا لو عملت [[REPLICA IDENTITY FULL]] على الجدول.

الحدود: postgres_changes بيشيّك RLS لكل subscriber على كل تغيير، فمع آلاف المشتركين بيبقى تقيل. Supabase بينصح بـ [[Broadcast]] (رسايل بتبعتها انت، أو من trigger في القاعدة) للحاجات الكبيرة زي الشات، و [[Presence]] لـ «مين أونلاين».

والـ realtime مش بديل للداتا: لو الـ websocket اتقطع، اللي حصل وقتها ضاع. لما يرجع اعمل fetch للحالة الحالية.`,
            when: "Storage: صور بروفايل، ومرفقات، وملفات بتترفع من اليوزر. Realtime: لوحات بتتحدث لوحدها (أوردرات، تذاكر دعم)، وإشعارات جوه التطبيق، وحاجات تعاونية بسيطة.",
            mistakes: R`bucket public لملفات خاصة. policy للـ INSERT بس فالرفع يفشل (ناقص SELECT) أو الاستبدال يفشل (ناقص UPDATE). مسار الملف من غير فولدر اليوزر، فمفيش طريقة تكتب policy. تنسى تضيف الجدول للـ publication. تنسى [[removeChannel]] لما الـ component يتشال، فالـ subscriptions تتراكم. وتعتمد على realtime لوحده من غير fetch بعد إعادة الاتصال.`
          },
          teach: R`## الفكرة: الملفات صفوف في جدول، والتغييرات بتوصلك لوحدها

المثال فيه جزئين: **Storage** بيرفع صورة في فولدر باسم اليوزر ويطلع لها رابط مؤقت، و **Realtime** بيشترك في أي أوردر جديد. والاتنين محكومين بنفس حاجة الدروس اللي فاتت: الـ RLS.

**إزاي جرّبناه:** الطلبات اللي supabase-js بيبعتها اتطبعت فعلًا بـ fetch مزيف (المكتبة حقيقية والردود إحنا اللي كتبناها). والـ policies اتشغّلت على [[postgres:18]] في Docker على جدول [[storage.objects]] مبسّط عملناه بإيدنا، ومعاه دالة [[storage.foldername]] بنفس تعريف Supabase. أما الـ Realtime نفسه (الـ websocket) فمحتاج سيرفر Realtime بتاع Supabase، فاللي عنه هنا من الـ docs، ما عدا الـ publication اللي جربناها في Postgres.

---

## ١. المسار: [[$__bt$__{user.id}/avatar.png$__bt]]

~~~js
const path = $__bt$__{user.id}/avatar.png$__bt;
~~~

ده template string في JavaScript: النص بين علامتين backtick، و [[$__{...}]] جواه بيتحط مكانها قيمة. فلو [[user.id]] هو [[1111...]]، المسار [[1111.../avatar.png]].

ليه الـ id أول جزء؟ عشان الـ policy تقدر تقول «أول فولدر في المسار لازم يبقى أنا». من غير كده مفيش طريقة تعرف الملف ده بتاع مين.

---

## ٢. الرفع: [[storage.from().upload()]]

~~~js
const { error: upError } = await supabase.storage
  .from("avatars")
  .upload(path, file, { upsert: true, contentType: file.type });
~~~

| الحتة | معناها |
|---|---|
| [[supabase.storage]] | جزء الملفات |
| [[.from("avatars")]] | الـ bucket (زي فولدر رئيسي ليه إعدادات: public ولا private، وحجم أقصى، وأنواع مسموحة) |
| [[path]] | المسار جوه الـ bucket |
| [[file]] | الملف نفسه، غالبًا من [[<input type="file">]] |
| [[upsert: true]] | لو فيه ملف بنفس المسار استبدله (من update + insert). من غيرها الرفع التاني يفشل لأن الملف موجود |
| [[contentType: file.type]] | نوع الملف ([[image/png]]) عشان المتصفح يعرضه صح لما يتفتح |

الطلب اللي طلع:

~~~text الطلب
POST https://abcd.supabase.co/storage/v1/object/avatars/u1/avatar.png | x-upsert: true
~~~

[[upsert: true]] بقت header اسمه [[x-upsert]]. والرد اتحوّل لـ:

~~~text الناتج
upload: { path: 'u1/avatar.png', id: 'x', fullPath: 'avatars/u1/avatar.png' } null
~~~

### الرفع ده في القاعدة بقى INSERT

كل ملف بيترفع بيبقى صف في [[storage.objects]]، والاسم (المسار) في عمود [[name]]. فالصلاحيات policies عادية على الجدول ده. أول حاجة الدالة اللي بتقسم المسار:

~~~sql
SELECT storage.foldername('11111111-1111-1111-1111-111111111111/avatar.png') AS f,
       (storage.foldername('11111111-1111-1111-1111-111111111111/avatar.png'))[1] AS first,
       storage.foldername('a/b/c.png') AS deep, storage.foldername('avatar.png') AS root;
~~~

~~~text الناتج
                   f                    |                first                 | deep  | root
----------------------------------------+--------------------------------------+-------+------
 {11111111-1111-1111-1111-111111111111} | 11111111-1111-1111-1111-111111111111 | {a,b} | {}
~~~

[[foldername]] بترجّع array الفولدرات من غير اسم الملف. و [[[1]]] أول عنصر، لأن الـ arrays في Postgres بتبدأ من 1 مش 0. وملف من غير فولدر بيرجّع [[{}]] فاضي، فـ [[[1]]] بتبقى NULL وأي policy هترفضه.

### policy الرفع لوحدها مش كفاية

عملنا policy الـ INSERT بس من الـ solCode:

~~~sql
create policy "avatar upload own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
~~~

[[::text]] تحويل نوع: [[auth.uid()]] نوعها [[uuid]]، والمسار نص، فلازم نحوّل عشان نقارن. وكسارة جرّبنا INSERT عادي، وبعده INSERT ومعاه [[RETURNING]] (يعني «رجّعلي الصف اللي اتعمل»):

~~~text الناتج
INSERT 0 1
ERROR:  new row violates row-level security policy for table "objects"
~~~

العادي نجح، واللي فيه RETURNING اترفض بنفس رسالة الـ RLS. لأن RETURNING معناها قراية، والقراية محتاجة SELECT policy. والـ Storage API بيعمل INSERT بـ RETURNING، فالرفع بيفشل. بعد ما ضفنا policy الـ SELECT:

~~~text الناتج
 11111111-1111-1111-1111-111111111111/avatar.png
(1 row)

INSERT 0 1
ERROR:  new row violates row-level security policy for table "objects"
~~~

في فولدرها نجح، وفي فولدر عمر ([[2222.../avatar.png]]) اترفض. و [[upsert]] بيحتاج كمان UPDATE policy عشان الاستبدال.

---

## ٣. رابط مؤقت: [[createSignedUrl]]

~~~js
const { data: signed } = await supabase.storage.from("avatars").createSignedUrl(path, 60 * 60);
~~~

[[60 * 60]] = 3600 ثانية = ساعة. الطلب:

~~~text الطلب
POST https://abcd.supabase.co/storage/v1/object/sign/avatars/u1/avatar.png
  body: {"expiresIn":3600}
~~~

والناتج رابط فيه [[token]] بيخلص بعد ساعة:

~~~text الناتج
signed: {
  signedUrl: 'https://abcd.supabase.co/storage/v1/object/sign/avatars/u1/avatar.png?token=eyJ...'
}
~~~

وقارنه بـ [[getPublicUrl]] اللي بيرجّع [[.../storage/v1/object/public/avatars/u1/avatar.png]] من غير token ومن غير ما يكلّم السيرفر أصلًا. ده بيشتغل بس لو الـ bucket public.

---

## ٤. Realtime: اشترك في الأوردرات الجديدة

~~~js
const channel = supabase
  .channel("my-orders")
  .on("postgres_changes", { event: "INSERT", schema: "public", table: "orders" }, (payload) => {
    console.log("new order", payload.new);
  })
  .subscribe();
~~~

(الجزء ده من الـ docs.)

| الحتة | معناها |
|---|---|
| [[.channel("my-orders")]] | قناة على websocket واحد. الاسم أي حاجة بتختارها |
| [[.on("postgres_changes", ...)]] | اسمع تغييرات في جداول Postgres |
| [[event: "INSERT"]] | الإضافات بس. وفيه [["UPDATE"]] و [["DELETE"]] و [["*"]] للكل |
| [[schema]] و [[table]] | أنهي جدول. وممكن تزود [[filter: "user_id=eq.<id>"]] |
| [[(payload) => { ... }]] | arrow function بتتنادي مع كل تغيير، و [[payload.new]] الصف الجديد |
| [[.subscribe()]] | ابدأ فعلًا. ممكن تدّيها callback بياخد الحالة ([[SUBSCRIBED]] أو [[CHANNEL_ERROR]] أو [[TIMED_OUT]]) |

### الجدول لازم يبقى في الـ publication

سيرفر Realtime بيقرا التغييرات من publication اسمها [[supabase_realtime]]. عملناها في Postgres وضفنا الجدول:

~~~sql
alter publication supabase_realtime add table public.orders;
SELECT * FROM pg_publication_tables;
~~~

~~~text الناتج
      pubname      | schemaname | tablename |      attnames      | rowfilter
-------------------+------------+-----------+--------------------+-----------
 supabase_realtime | public     | orders    | {id,user_id,total} |
~~~

(Postgres طلّع كمان [[WARNING: "wal_level" is insufficient to publish logical changes]] وقت ما عملنا الـ publication، لأن الـ container العادي [[wal_level = replica]]. في Supabase الإعداد ده [[logical]] جاهز.)

### إلغاء الاشتراك

~~~js
await supabase.removeChannel(channel);
~~~

لما الصفحة أو الـ component يتقفل. من غيره كل مرة الـ component يتعمل من جديد بيفتح اشتراك زيادة، والرسايل بتوصل مرتين وتلاتة.

---

## الخلاصة

| عملية الـ Storage | في القاعدة | الـ policy اللي محتاجها |
|---|---|---|
| [[upload]] | INSERT ... RETURNING | INSERT و SELECT |
| [[upload]] بـ [[upsert: true]] | INSERT أو UPDATE | INSERT و SELECT و UPDATE |
| [[download]] و [[list]] و [[createSignedUrl]] | SELECT | SELECT |
| [[remove]] | DELETE | DELETE |

- المسار يبدأ بـ id اليوزر، والـ policy تقارن [[(storage.foldername(name))[1]]] بـ [[auth.uid()::text]].
- private bucket + [[createSignedUrl]] للملفات الخاصة، و public للصور العامة بس.
- Realtime: الجدول في [[supabase_realtime]]، والـ RLS بتحدد مين يوصله إيه، و [[removeChannel]] لما تخلص.`,
          lines: [
            "المسار: فولدر باسم id اليوزر، وجواه الصورة.",
            "ارفع:",
            "في bucket اسمه avatars،",
            "الملف في المسار ده، واستبدله لو موجود (محتاج UPDATE policy).",
            "رابط مؤقت لمدة ساعة (للـ bucket الـ private).",
            "اشترك في التغييرات:",
            "channel باسم،",
            "كل INSERT على جدول orders (والـ RLS بتحدد أنهي صفوف توصلك)،",
            "الصف الجديد في payload.new.",
            "قفلة الـ callback.",
            "ابدأ الاشتراك.",
            "لما تخلص (الـ component اتشال): الغي الاشتراك."
          ]
        },
{
          cmd: "دخول بـ Google من صفحة static",
          title: "موقع HTML من غير سيرفر، والمستخدم يدخل بـ Google عن طريق Supabase Auth: ليه التوكن بيرجع في الـ # ويكسر صفحاتك، والـ PKCE بأربع طلبات fetch، وإزاي تقرا حالة المشروع من الترمنال",
          pre: [{ to: "data/supabase-js", why: R`المكتبة الجاهزة لنفس الكلام. هنا هنشوف هي بتبعت إيه` }, { to: "apis/discovery document", why: R`يعني إيه identity provider و redirect` }],
          learn: R`تعمل دخول بحساب خارجي من صفحة static بملف واحد من غير مكتبة، وتعرف كل طلب بيروح لمين وفيه إيه، وليه الـ [[code]] لوحده مبينفعش حد، وتجدّد الجلسة من غير ما تخرّج واحد النت قطع عنده، وتشخّص مشروع Supabase من الترمنال قبل ما تفتح اللوحة.`,
          out: R`بالطريقة العادية: [[Page not found: #access_token=eyJ…]]. بالـ PKCE: [[Signed in as mona@example.test]] والعنوان نضيف. و [[bad_code_verifier]] للي معاه الـ code بس، و ٣ اختبارات بيمسكوا غلطتين مشهورتين في التجديد.`,
          desc: R`صفحة على GitHub Pages أو أي استضافة ملفات، من غير سيرفر بتاعك. عايز الناس تدخل بـ Google عشان بياناتها تتحفظ. Supabase Auth هو السيرفر اللي بيكلّم Google، والصفحة بتكلمه بـ [[fetch]].
1. **أول فخ:** الطريقة العادية (implicit) بترجّع التوكن بعد الـ [[#]]. وموقعك أصلًا بيتنقل بالـ [[#]] ([[#/list]])، فالراوتر بيشوف [[#access_token=…]] ويقول «الصفحة مش موجودة». والتوكن بقى في شريط العنوان.
2. **الحل PKCE:** بيرجع [[?code=…]] في الـ query، بيتستخدم مرة واحدة، ومعاه سر فضل في المتصفح.
3. **أربع طلبات بس:** [[/authorize]]، و [[/token?grant_type=pkce]]، و [[/token?grant_type=refresh_token]]، و [[/logout]].
4. **فخ الإيميل:** رسايل التأكيد اللي جاية مع Supabase بتتبعت لأعضاء فريقك بس. الدخول بـ Google مبيحتاجش إيميل خالص.
5. **التشخيص:** [[curl]] واحد على [[/auth/v1/settings]] بيقول أنهي طريقة دخول مفتوحة.`,
          example: R`docker compose up -d
curl -s -H "apikey: lab-publishable-key" http://localhost:8800/auth/v1/settings
curl -s "http://localhost:8800/auth/v1/authorize?provider=google&redirect_to=http://localhost:5500/"
curl -s -H "apikey: lab-publishable-key" "http://localhost:8800/rest/v1/reading_log?select=*"
bash flow.sh
docker compose down`,
          lines: [
            R`بيشغّل المعمل: سيرفر الدخول الحقيقي بتاع Supabase، والـ Data API، وقاعدة، ومزوّد هوية مزيف بدل Google، والموقع.`,
            R`إعدادات الدخول المفتوحة للكل: [["google":false]] يعني لسه متفعّلش. طلب قراية، آمن على مشروع حقيقي.`,
            R`أول طلب في الدخول. لو الـ provider مقفول بيرد [[400]] بدل ما يحوّلك.`,
            R`بيسأل الـ Data API عن جدول. [[PGRST205]] يعني الجدول مش موجود (أو الـ API لسه مشافوش).`,
            R`الدخول كله من الترمنال: نفس طلبات المتصفح بـ [[curl]] و [[openssl]].`,
            R`بيقفل المعمل ويمسح الكونتينرات بتاعته (القاعدة كانت في الذاكرة).`,
          ],
          try: R`شغّل المعمل، وافتح [[http://localhost:5500/]] واضغط Sign in والـ Network مفتوح. وبعدين افتح لينك الـ implicit اللي في القسم ٢ وشوف شريط العنوان.`,
          teach: R`## ١. المعمل: Supabase Auth على جهازك

المشروع الحقيقي على [[https://<ref>.supabase.co]]. هنا نفس البرامج مفتوحة المصدر في كونتينرات، ومزوّد هوية مزيف مكان Google بيقول «أيوه، دي Mona» من غير صفحة باسورد. في فولدر جديد:

~~~yaml compose.yaml
name: notes-lab
services:
  db:
    image: postgres:18
    environment: { POSTGRES_PASSWORD: lab-only }
    tmpfs: /var/lib/postgresql
    volumes: ["./init.sql:/docker-entrypoint-initdb.d/init.sql:ro"]
    healthcheck: { test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "postgres"], interval: 1s, retries: 60 }
  auth:                                       # the login server Supabase itself runs
    image: supabase/gotrue:v2.183.0
    depends_on: { db: { condition: service_healthy } }
    environment:
      GOTRUE_API_HOST: 0.0.0.0
      PORT: "9999"
      API_EXTERNAL_URL: http://localhost:8800/auth/v1
      GOTRUE_DB_DRIVER: postgres
      GOTRUE_DB_DATABASE_URL: postgres://supabase_auth_admin:lab-only@db:5432/postgres
      GOTRUE_SITE_URL: http://localhost:5500/
      GOTRUE_URI_ALLOW_LIST: http://localhost:5500/**
      GOTRUE_JWT_SECRET: lab-jwt-secret-with-at-least-32-characters
      GOTRUE_JWT_EXP: "3600"
      GOTRUE_JWT_AUD: authenticated
      GOTRUE_JWT_DEFAULT_GROUP_NAME: authenticated
      GOTRUE_EXTERNAL_KEYCLOAK_ENABLED: "true"  # stands in for Google
      GOTRUE_EXTERNAL_KEYCLOAK_CLIENT_ID: notes-lab
      GOTRUE_EXTERNAL_KEYCLOAK_SECRET: lab-client-secret
      GOTRUE_EXTERNAL_KEYCLOAK_REDIRECT_URI: http://localhost:8800/auth/v1/callback
      GOTRUE_EXTERNAL_KEYCLOAK_URL: http://idp.localhost:8801
  rest:                                       # the Data API
    image: postgrest/postgrest:v14.1
    depends_on: { db: { condition: service_healthy } }
    environment:
      PGRST_DB_URI: postgres://authenticator:lab-only@db:5432/postgres
      PGRST_DB_SCHEMAS: public
      PGRST_DB_ANON_ROLE: anon
      PGRST_JWT_SECRET: lab-jwt-secret-with-at-least-32-characters
  edge:                                       # gateway on 8800, fake identity provider on 8801, the static site on 5500
    image: node:24-alpine
    command: node /lab/edge.mjs
    volumes: [".:/lab:ro"]
    networks: { default: { aliases: [idp.localhost] } }
    ports: ["127.0.0.1:8800:8800", "127.0.0.1:8801:8801", "127.0.0.1:5500:5500"]
~~~

~~~sql init.sql
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create role authenticator login noinherit password 'lab-only';
grant anon, authenticated, service_role to authenticator;
create role supabase_auth_admin login password 'lab-only' createrole;
create schema auth authorization supabase_auth_admin;
alter role supabase_auth_admin set search_path = auth;
grant usage on schema public to anon, authenticated;
~~~

~~~js edge.mjs
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };
const body = async req => { const parts = []; for await (const p of req) parts.push(p); return Buffer.concat(parts); };

// 8800: what https://<ref>.supabase.co does: check apikey, then pass the request to auth or rest
http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return res.writeHead(204, cors).end();
  const url = new URL(req.url, "http://x");
  const needsKey = !/^\/auth\/v1\/(authorize|callback|verify)/.test(url.pathname);   // the browser opens these as pages
  if (needsKey && req.headers.apikey !== "lab-publishable-key") return res.writeHead(401, { ...cors, "content-type": "application/json" }).end('{"message":"No API key found in request"}');
  const to = url.pathname.startsWith("/auth/v1/") ? ["http://auth:9999", 8] : url.pathname.startsWith("/rest/v1/") ? ["http://rest:3000", 8] : null;
  if (!to) return res.writeHead(404, cors).end();
  const headers = { ...req.headers }; for (const h of ["host", "connection", "content-length"]) delete headers[h];
  const r = await fetch(to[0] + req.url.slice(to[1]), { method: req.method, headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : await body(req), redirect: "manual" }).catch(() => null);
  if (!r) return res.writeHead(502, cors).end("not ready yet");            // auth is still starting
  const out = { ...cors }; for (const [k, v] of r.headers) if (!/^(access-control|content-encoding|content-length|transfer-encoding|connection)/.test(k)) out[k] = v;
  console.log(req.method, url.pathname, r.status);
  res.writeHead(r.status, out).end(Buffer.from(await r.arrayBuffer()));
}).listen(8800);

// 8801: a fake identity provider. No password page: it says "yes" as mona and sends the browser back
http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x"), json = o => res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(o));
  if (url.pathname.endsWith("/auth")) {
    const back = new URL(url.searchParams.get("redirect_uri")); back.searchParams.set("code", "idp-code-1"); back.searchParams.set("state", url.searchParams.get("state"));
    return res.writeHead(302, { location: back.href }).end();
  }
  if (url.pathname.endsWith("/token")) return json({ access_token: "idp-token-1", token_type: "bearer", expires_in: 60 });
  if (url.pathname.endsWith("/userinfo")) return json({ sub: "idp-user-7", name: "Mona", email: "mona@example.test", email_verified: true });
  res.writeHead(404).end();
}).listen(8801);

// 5500: the static site
http.createServer((req, res) => {
  const name = path.basename(new URL(req.url, "http://x").pathname) || "index.html";
  fs.readFile("/lab/site/" + name, (e, b) => res.writeHead(e ? 404 : 200, { "content-type": name.endsWith(".js") ? "text/javascript" : "text/html; charset=utf-8" }).end(b));
}).listen(5500, () => console.log("site on http://localhost:5500"));
~~~

- [[auth]] هو GoTrue، برنامج الدخول اللي Supabase بيشغّله. و [[rest]] هو PostgREST، الـ Data API.
- [[edge.mjs]]: Supabase بيحط قدامهم بوابة بتطلب [[apikey]] في كل طلب ما عدا الصفحات اللي المتصفح بيفتحها بنفسه.
- [[idp.localhost]]: أي اسم آخره [[.localhost]] بيروح لجهازك في Chrome و curl، وجوه Docker الـ alias بيوصّله لنفس الكونتينر. فالاسم واحد من الناحيتين.
- المفاتيح دي للمعمل، ومكتوبة في الملف عشان كل حاجة على [[127.0.0.1]].

~~~bash
docker compose up -d
until curl -sf -o /dev/null -H "apikey: lab-publishable-key" http://localhost:8800/auth/v1/health; do sleep 1; done
~~~

~~~powershell بدل السطر التاني على PowerShell
while ((curl.exe -s -o NUL -w "%{http_code}" -H "apikey: lab-publishable-key" http://localhost:8800/auth/v1/health) -ne "200") { Start-Sleep 1 }
~~~

## ٢. الفخ: التوكن في الـ [[#]]

الموقع بيتنقل بالـ hash: [[#/list]] و [[#/about]]. حط فولدر [[site]] فيه الملفين دول:

~~~html site/index.html
<!doctype html>
<meta charset="utf-8">
<title>notes-lab</title>
<nav><a href="#/list">List</a> <a href="#/about">About</a> <button id="in">Sign in</button> <button id="out">Sign out</button></nav>
<h1 id="page"></h1>
<p id="who"></p>
<script type="module">
import { login, logout, finishLogin, user } from "./auth.js";
const PAGES = { "": "List", "#/list": "List", "#/about": "About" };
const route = () => { page.textContent = PAGES[location.hash] ?? "Page not found: " + location.hash.slice(0, 40); };
const show = () => { who.textContent = user() ? "Signed in as " + user().email : "Not signed in"; };
document.getElementById("in").onclick = () => login("keycloak");      // "google" on a real project
document.getElementById("out").onclick = async () => { await logout(); show(); };
addEventListener("hashchange", route);
try { await finishLogin(); } catch (e) { alert(e.message); }          // before the first route()
route(); show();
</script>
~~~

و [[auth.js]] في القسم ٣. جرّب الأول الدخول بالشكل اللي أغلب الأمثلة القديمة عليه: لينك من غير أي حاجة زيادة. افتح في المتصفح:

~~~text
http://localhost:8800/auth/v1/authorize?provider=keycloak&redirect_to=http://localhost:5500/
~~~

~~~text اللي حصل (التوكن مقصوص هنا)
http://localhost:5500/#access_token=eyJhbGciOiJIUzI...&expires_in=3600&refresh_token=d5gydbzpwq32&token_type=bearer
<h1>  Page not found: #access_token=eyJhbGciOiJIUzI1NiIsInR5cC
<p>   Not signed in
~~~

مشكلتين في سطر واحد:

- **الراوتر:** فاكر إن [[#access_token=…]] اسم صفحة.
- **الأمان:** التوكن الكامل (ومعاه [[refresh_token]] اللي بيجدّده) بقى في شريط العنوان، وفي الـ history، وفي أي سكرين شوت.

السبب إن ده الـ implicit flow: السيرفر بيرمي التوكن للمتصفح في لينك. الـ [[#]] مبيتبعتش للسيرفرات، ودي كانت ميزته زمان، بس هو بالظبط المكان اللي موقعك بيستخدمه.

## ٣. الحل: PKCE

الفكرة: المتصفح يعمل **سر عشوائي** ويخليه عنده ([[verifier]])، ويبعت بصمته بس ([[challenge]]). اللي بيرجع في اللينك كود مؤقت، والكود ده مبيتبدلش بتوكن إلا مع السر.

~~~text الطريق
الصفحة     ->  /auth/v1/authorize    provider, redirect_to, code_challenge
Supabase   ->  Google                اختار حسابك
Google     ->  /auth/v1/callback
Supabase   ->  الصفحة                ?code=36561d…
الصفحة     ->  /auth/v1/token        auth_code + code_verifier   ->   التوكن
~~~

~~~js site/auth.js
// auth.js: sign in with Supabase Auth from a static page, no library (PKCE)
const URL_ = "http://localhost:8800", KEY = "lab-publishable-key";     // https://<ref>.supabase.co and the publishable key
const SESSION = "notes.session", VERIFIER = "notes.verifier";

const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const read = () => JSON.parse(localStorage.getItem(SESSION) ?? "null");
const save = s => s ? localStorage.setItem(SESSION, JSON.stringify(s)) : localStorage.removeItem(SESSION);
export const user = () => read()?.user ?? null;

async function call(path, body, token) {
  const headers = { apikey: KEY, "content-type": "application/json" };
  if (token) headers.authorization = "Bearer " + token;
  const res = await fetch(URL_ + "/auth/v1" + path, { method: "POST", headers, body: JSON.stringify(body) });
  const text = await res.text(), data = text ? JSON.parse(text) : null;
  if (!res.ok) throw Object.assign(new Error(data?.msg ?? data?.message ?? "HTTP " + res.status), { status: res.status, code: data?.error_code });
  return data;
}
const keep = t => save({ access: t.access_token, refresh: t.refresh_token, until: Date.now() + t.expires_in * 1000, user: { id: t.user.id, email: t.user.email } });

export async function login(provider) {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));                               // the secret, stays here
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  sessionStorage.setItem(VERIFIER, verifier);
  const q = new URLSearchParams({ provider, redirect_to: location.origin + location.pathname, code_challenge: b64url(new Uint8Array(hash)), code_challenge_method: "s256" });
  location.assign(URL_ + "/auth/v1/authorize?" + q);
}

export async function finishLogin() {
  const q = new URLSearchParams(location.search), code = q.get("code"), problem = q.get("error_description");
  if (!code && !problem) return;
  history.replaceState(null, "", location.pathname + location.hash);    // the code works once: a refresh must not send it again
  if (problem) throw new Error(problem);
  const verifier = sessionStorage.getItem(VERIFIER);
  sessionStorage.removeItem(VERIFIER);
  if (!verifier) throw new Error("This sign-in started in another tab. Try again.");
  keep(await call("/token?grant_type=pkce", { auth_code: code, code_verifier: verifier }));
}

let refreshing;                                                         // two requests at once share one refresh
export async function token() {
  const s = read();
  if (!s) return null;
  if (s.until - Date.now() > 60_000) return s.access;
  refreshing ??= call("/token?grant_type=refresh_token", { refresh_token: s.refresh })
    .then(keep, e => { if (e.status === 400) save(null); else throw e; })   // 400 = the session is over. Offline is not
    .finally(() => { refreshing = null; });
  await refreshing;
  return read()?.access ?? null;
}

export async function logout() {
  const t = await token().catch(() => null);
  save(null);
  if (t) await call("/logout?scope=local", {}, t).catch(() => {});
}
~~~

حتة حتة:

- **[[crypto.getRandomValues]]:** ٣٢ بايت عشوائي حقيقي. [[Math.random]] متوقّعة ومتنفعش لسر.
- **[[b64url]]:** base64 بس [[+]] و [[/]] و [[=]] متبدّلين، عشان الناتج يعيش في لينك.
- **[[sessionStorage]] للـ verifier:** للتاب ده بس، وبيتمسح أول ما يتستخدم. عشان كده اللي بيبدأ في تاب ويكمّل في تاني بياخد رسالة واضحة.
- **[[redirect_to: location.origin + location.pathname]]:** من غير الـ hash. والعنوان ده لازم يبقى في لستة Redirect URLs في إعدادات المشروع.
- **[[history.replaceState]] قبل أي حاجة:** بيشيل [[?code=]] من العنوان. من غيرها، Refresh هيبعت نفس الكود تاني ويقع.
- **[[finishLogin]] قبل أول [[route()]]:** عشان الصفحة تترسم مرة واحدة بالحالة الصح.
- **[[keep]]:** بيخزّن وقت الانتهاء ([[until]]) بساعة جهازك، مش [[expires_in]] الخام.

~~~text الطلبات في Network بعد الضغط على Sign in (القيم مقصوصة)
GET   localhost:8800/auth/v1/authorize?provider=keycloak&redirect_to=…&code_challenge=g7vcAZ…&code_challenge_method=s256
GET   idp.localhost:8801/protocol/openid-connect/auth?client_id=notes-lab&…&state=eyJhbG…
GET   localhost:8800/auth/v1/callback?code=idp-co…&state=eyJhbG…
GET   localhost:5500/?code=36561d…
POST  localhost:8800/auth/v1/token?grant_type=pkce   {"auth_code":"36561d7f…","code_verifier":"5vXzGgvG…"}
~~~

والصفحة بعدها: [[Signed in as mona@example.test]] والعنوان [[http://localhost:5500/]]. وعلى مشروع حقيقي بتغيّر تلات حاجات: [[URL_]]، و [[KEY]] (الـ publishable key، معمول عشان يبقى في الصفحة)، و [["google"]] بدل [["keycloak"]].

## ٤. اثبت إن الكود لوحده مبينفعش

نفس الطريق من الترمنال (Git Bash أو لينكس أو ماك):

~~~bash flow.sh
B=http://localhost:8800/auth/v1
b64url() { openssl base64 -A | tr '+/' '-_' | tr -d '='; }
verifier=$(openssl rand 32 | b64url)
challenge=$(printf %s "$verifier" | openssl dgst -sha256 -binary | b64url)
# walk the redirects like the browser does, and stop at our own site
back=$(curl -s -o /dev/null -L --max-redirs 3 -w '%{url_effective}' "$B/authorize?provider=keycloak&redirect_to=$__{1:-http://localhost:5500/}&code_challenge=$challenge&code_challenge_method=s256")
echo "came back to: $back" | sed 's/code=\([^&]\{8\}\).*/code=\1.../'
code=$__{back##*code=}
exchange() { curl -s -w ' HTTP %{http_code}\n' -H 'apikey: lab-publishable-key' -H 'content-type: application/json' "$B/token?grant_type=pkce" -d "{\"auth_code\":\"$code\",\"code_verifier\":\"$1\"}" | cut -c1-110; }
echo "someone who only saw the code:"; exchange "$(openssl rand 32 | b64url)"
echo "us:"; exchange "$verifier"
echo "same code again:"; exchange "$verifier"
~~~

~~~text bash flow.sh
came back to: http://localhost:5500/?code=38a1a54e...
someone who only saw the code:
{"code":400,"error_code":"bad_code_verifier","msg":"code challenge does not match previously saved code verifi
us:
{"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMTEwZWFkNi0yMWJjLTRiODgtODc3ZS01Nzc0MzE1MGZl
same code again:
{"code":404,"error_code":"flow_state_not_found","msg":"invalid flow state, no valid flow state found"} HTTP 40
~~~

(السطور مقصوصة بـ [[cut]] عند ١١٠ حرف.) اللي شاف الكود من غير الـ verifier اترفض، وصاحبه نجح بعدها، والمرة التانية بنفس الكود اترفضت.

ولو [[redirect_to]] مش في اللستة؟ مفيش error خالص:

~~~text bash flow.sh http://other.test/app/   (أول سطر)
came back to: http://localhost:5500/?code=c8a41d6b...
~~~

رجّعك على الـ Site URL في صمت. ده تفسير الشكوى المشهورة «بدخل من الموقع الجديد وبيوديني القديم» أو «بيوديني localhost»: العنوان مش متضاف في Redirect URLs. (في المعمل ده [[http://localhost:5501/]] عدّى من غير ما يبقى في اللستة، لأن المضيف هو نفس مضيف الـ Site URL.)

## ٥. التجديد: غلطتين بيخرّجوا الناس

الـ [[access_token]] عمره ساعة. [[token()]] بيجدّده قبلها بدقيقة. والغلطتين:

| الغلطة | اللي بيحصل | الحل في الكود |
|---|---|---|
| أي فشل = خروج | المستخدم في المترو، النت قطع، لقى نفسه برّه | نمسح الجلسة على [[400]] بس. [[Failed to fetch]] بيترمي زي ما هو والجلسة قاعدة |
| كل طلب يجدّد لوحده | الصفحة فتحت بـ ٣ طلبات، ٣ تجديدات بنفس الـ refresh token | [[refreshing ??= …]]: أول واحد يبدأ، والباقي يستنوه |

الـ refresh token بيتبدّل كل مرة. لو القديم اتبعت تاني بعد شوية، Supabase بيعتبره مسروق ويقفل الجلسة (فيه فترة سماح صغيرة، من الوثائق). فالطلبات المكررة مش بس ضايعة، دي ممكن تخرّج المستخدم.

## ٦. اقرا حالة المشروع من غير لوحة

التلات طلبات دول قراية بس، وبيشتغلوا على أي مشروع بالـ publishable key:

~~~bash
B=http://localhost:8800; K="apikey: lab-publishable-key"
curl -s $B/auth/v1/settings
curl -s -H "$K" $B/auth/v1/settings
curl -s "$B/auth/v1/authorize?provider=google&redirect_to=http://localhost:5500/"
curl -s -H "$K" "$B/rest/v1/reading_log?select=*"
~~~

~~~text الناتج (الـ settings مقصوص)
{"message":"No API key found in request"}
{"external":{…,"google":false,"keycloak":true,…,"email":true,…},"disable_signup":false,"mailer_autoconfirm":false,…}
{"code":400,"error_code":"validation_failed","msg":"Unsupported provider: provider is not enabled"}
{"code":"PGRST205","details":null,"hint":null,"message":"Could not find the table 'public.reading_log' in the schema cache"}
~~~

| الرد | اللي ناقص |
|---|---|
| [["google":false]] أو [[provider is not enabled]] | فعّل Google في Authentication، بـ Client ID و Secret من Google Cloud |
| [[PGRST205]] | الـ migration ماتشغلتش، أو الـ cache بتاع الـ API لسه قديم |
| [["mailer_autoconfirm":false]] | التسجيل بإيميل محتاج رسالة تأكيد |

## ٧. فخ الإيميل

لو قررت «إيميل وباسورد» بدل Google، من وثائق Supabase: خدمة الإيميل الجاهزة للتجربة بس. بتبعت لعناوين **فريق المشروع** بس، وأي حد تاني بيرجعله [[email_address_not_authorized]]، والحد رسالتين في الساعة ([[over_email_send_rate_limit]]). يعني بتجرّب بإيميلك فتشتغل، وأول زائر حقيقي مبيوصلوش حاجة. الحل SMTP بتاعك (أي خدمة إرسال)، أو دخول بحساب خارجي زي هنا من غير إيميلات أصلًا.

~~~bash لما تخلص
docker compose down
~~~

## الخلاصة

| اللي ميتلخبطش | |
|---|---|
| implicit | التوكن في الـ [[#]]: بيكسر الراوتر وبيبان في العنوان |
| PKCE | كود في الـ query + سر في المتصفح |
| publishable key | مش سر. اللي بيحمي البيانات هو RLS، وده الدرس الجاي |
| [[redirect_to]] مرفوض | مفيش error، بيرجع على الـ Site URL |
| خروج المستخدم | على [[400]] من التجديد بس |`,
          deep: {
            why: R`موقع static معندوش مكان يخبّي فيه client secret: أي حاجة في الـ JS بيقراها أي حد. PKCE اتعمل للحالة دي بالظبط: السر بيتولد جديد لكل دخول، فمفيش حاجة ثابتة تتسرق. والمكتبة الرسمية بتعمل نفس الطلبات دي، بس لما يحصل عطل لازم تعرف الطلب اللي وقع.`,
            how: R`(١) [[verifier]] عشوائي في [[sessionStorage]]. (٢) تحويل على [[/authorize]] بالـ [[challenge]]. (٣) الرجوع بـ [[?code=]]، تنضيف العنوان، واستبدال الكود بالتوكن. (٤) [[token()]] واحدة كل طلباتك بتعدّي عليها، بتجدّد مرة واحدة لكل اللي مستنيين.`,
            when: R`صفحة static أو أداة صغيرة مش عايز تشيل فيها مكتبة، أو لما الدخول بالمكتبة بايظ وعايز تعرف فين. في تطبيق كبير استخدم [[supabase-js]] بـ [[flowType: "pkce"]]. ولو عندك سيرفر، الأحسن الجلسة تبقى cookie من السيرفر بدل [[localStorage]]، لأن أي XSS يقدر يقرا [[localStorage]].`,
            mistakes: R`- تخزّن الـ verifier في متغير: التحويل بيمسح الصفحة كلها.
- تسيب [[?code=]] في العنوان.
- [[Math.random]] للسر.
- [[catch { signOut() }]] على أي خطأ في التجديد.
- تحط الـ [[service_role]] أو الـ secret key في الصفحة بدل الـ publishable. ده بيعدّي كل حماية.
- تجرّب على localhost بس وتنسى تضيف دومين الموقع في Redirect URLs.`,
          },
          sol: R`المعمل اشتغل على Docker Desktop: [[supabase/gotrue:v2.183.0]] و [[postgrest/postgrest:v14.1]] و [[postgres:18]] و [[node:24-alpine]]، والصفحة في Chrome 159 headless، و [[flow.sh]] من Git Bash. مزوّد الهوية مزيف (Keycloak وهمي)، فصفحة اختيار الحساب عند Google وإعدادها في اللوحة من الوثائق. وحدود الإيميل وفترة سماح الـ refresh token من وثائق Supabase، مش من تجربة.`,
          ref: [
            { t: "Supabase Docs: PKCE flow", url: "https://supabase.com/docs/guides/auth/sessions/pkce-flow" },
            { t: "Supabase Docs: Login with Google", url: "https://supabase.com/docs/guides/auth/social-login/auth-google" },
            { t: "Supabase Docs: Redirect URLs", url: "https://supabase.com/docs/guides/auth/redirect-urls" },
            { t: "Supabase Docs: Send emails with custom SMTP", url: "https://supabase.com/docs/guides/auth/auth-smtp" },
            { t: "Supabase Docs: Auth error codes", url: "https://supabase.com/docs/guides/auth/debugging/error-codes" },
            { t: "RFC 7636: PKCE", url: "https://www.rfc-editor.org/rfc/rfc7636" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** RFC 7636 فيه مثال رسمي: الـ verifier هو [[dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk]]. احسب الـ challenge بسطر واحد من الترمنال، واتأكد إنه [[E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM]].`, done: R`نفس النص بالحرف، من غير [[=]] في الآخر.`, sol: R`~~~bash
printf %s dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk | openssl dgst -sha256 -binary | openssl base64 -A | tr '+/' '-_' | tr -d '='
~~~

~~~text الناتج
E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
~~~

- [[printf %s]] مش [[echo]]: الـ [[echo]] بيزوّد سطر جديد، فالبصمة تطلع لنص تاني خالص. دي أشهر غلطة هنا.
- [[-binary]]: البايتات نفسها، مش حروف الـ hex. لو نسيتها الناتج هيبقى أطول بكتير.
- مثال من المواصفة أحسن اختبار لدالة زي [[b64url]]: مش محتاج سيرفر عشان تعرف إنها صح.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** زميلك بيقول «الدخول شغال عندي على localhost، ولما رفعت الموقع على [[https://notes.example]] بيرجّعني على localhost». من غير ما تشوف كوده: السبب إيه؟ واثبته من المعمل بأمر واحد.`, done: R`السبب: العنوان مش في Redirect URLs. والإثبات: [[flow.sh]] بعنوان غريب رجع على الـ Site URL.`, sol: R`~~~bash
bash flow.sh http://other.test/app/ | head -1
~~~

~~~text الناتج
came back to: http://localhost:5500/?code=c8a41d6b...
~~~

طلبنا [[other.test]] ورجعنا [[localhost:5500]]، من غير أي رسالة. السيرفر بيقارن [[redirect_to]] بلستة مسموحة، ولو مش فيها بيستخدم الـ Site URL. وده مقصود: من غير اللستة، أي حد يعمل لينك دخول بيرجّع الكود على موقعه هو.

التصليح في إعدادات المشروع: Site URL = الدومين الحقيقي، وفي Redirect URLs الاتنين: [[https://notes.example/**]] و [[http://localhost:5500/**]]. والغلطة الشائعة إنك تدوّر في الـ JS ساعة، وهو باعت العنوان الصح.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** من غير سيرفر ولا متصفح، اختبر [[token()]] في تلات حالات: ٣ نداءات مع بعض، والنت مقطوع، و refresh token مرفوض. وبعدين بوّظ الكود في نسخة واتأكد إن الاختبار بيقع.`, done: R`٣ ناجحين. ومن غير [[??=]]: [[3 !== 1]]. ومع «أي خطأ = خروج»: اختبار الـ offline بيقع.`, sol: R`~~~js auth.test.mjs
import test from "node:test"; import assert from "node:assert/strict";
const store = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) }; };
Object.assign(globalThis, { localStorage: store(), sessionStorage: store() });
const { token, user } = await import("./site/auth.js");
const old = () => localStorage.setItem("notes.session", JSON.stringify({ access: "old", refresh: "r1", until: 0, user: { id: "u1", email: "mona@example.test" } }));
const answer = (status, data) => async () => { calls++; return new Response(JSON.stringify(data), { status }); };
let calls;

test("three requests at once refresh once", async () => {
  old(); calls = 0;
  globalThis.fetch = answer(200, { access_token: "new", refresh_token: "r2", expires_in: 3600, user: { id: "u1", email: "mona@example.test" } });
  assert.deepEqual(await Promise.all([token(), token(), token()]), ["new", "new", "new"]);
  assert.equal(calls, 1);
});
test("offline does not sign the reader out", async () => {
  old(); globalThis.fetch = async () => { throw new TypeError("Failed to fetch"); };
  await assert.rejects(token(), /Failed to fetch/);
  assert.equal(user().email, "mona@example.test");
});
test("a refused refresh token does", async () => {
  old(); globalThis.fetch = answer(400, { error_code: "refresh_token_not_found", msg: "Invalid Refresh Token" });
  assert.equal(await token(), null);
  assert.equal(user(), null);
});
~~~

~~~text node --test auth.test.mjs
✔ three requests at once refresh once
✔ offline does not sign the reader out
✔ a refused refresh token does
~~~

~~~text بعد ما خلّيت refreshing ??= بقت refreshing =
✖ three requests at once refresh once
  3 !== 1
~~~

~~~text بعد ما خلّيت أي خطأ يعمل save(null)
✖ offline does not sign the reader out
~~~

- [[localStorage]] و [[fetch]] مزيفين بيتحطوا على [[globalThis]] **قبل** الـ [[import]]، عشان كده الـ import جوه [[await import()]].
- [[Response]] موجودة في Node، فالرد المزيف فيه [[ok]] و [[status]] و [[text()]] زي الحقيقي.
- النسختين المكسورين هما الدليل إن الاختبار بيشوف الغلطتين. (الملف [[package.json]] مش لازم هنا: Node 24 بيعرف إن [[auth.js]] module من الـ [[import]]/[[export]].)` },
            { lvl: 'تحدي', t: R`**ابني:** بعد الدخول، زوّد في الصفحة زرار بيقرا جدول من الـ Data API بالتوكن، ولو الجدول مش موجود يقول «شغّل الـ migration الأول» بدل ما يطبع الخطأ الخام. اكتب [[api(path)]] واحدة كل القراية تعدّي عليها.`, done: R`داخل: الرسالة العربي بسبب [[PGRST205]]. وطلب الـ API فيه [[authorization: Bearer]].`, sol: R`زوّد في آخر [[auth.js]]:

~~~js آخر site/auth.js
export async function api(path) {
  const t = await token();
  const headers = { apikey: KEY };
  if (t) headers.authorization = "Bearer " + t;
  const res = await fetch(URL_ + "/rest/v1" + path, { headers });
  const data = await res.json();
  if (data?.code === "PGRST205") throw new Error("الجدول مش موجود: شغّل الـ migration الأول");
  if (!res.ok) throw new Error(data?.message ?? "HTTP " + res.status);
  return data;
}
~~~

وفي الصفحة زرار [[<button id="load">Load</button>]] وفقرة [[<p id="out2"></p>]]، وفي السكربت (وزوّد [[api]] في سطر الـ import):

~~~js
document.getElementById("load").onclick = async () => {
  try { out2.textContent = JSON.stringify(await api("/reading_log?select=*")); }
  catch (e) { out2.textContent = e.message; }
};
~~~

~~~text اللي ظهر في الصفحة بعد الدخول
الجدول مش موجود: شغّل الـ migration الأول
~~~

- [[await token()]] في كل طلب: لو الساعة خلصت بيتجدّد لوحده، ومحدش بره [[auth.js]] بيشوف التوكن.
- لو مش داخل، الطلب بيروح بالـ [[apikey]] بس، فالدور في القاعدة [[anon]].
- الرسالة بتتاخد من [[code]] الثابت مش من نص الرسالة: النص ممكن يتغيّر مع أي تحديث.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const challenge = async v => b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v))));
console.log("rfc 7636:", await challenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"));
const v = b64url(crypto.getRandomValues(new Uint8Array(32)));
console.log("verifier:", v.length, /^[A-Za-z0-9_-]+$/.test(v));`, expect: [R`rfc 7636: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM`, R`verifier: 43 true`] },
          ],
        },
        {
          cmd: "رابط تأكيد الإيميل راح localhost",
          title: R`العميل داس «أكّد إيميلك» فلقى localhost:3000 مش شغال: إعدادين في لوحة Supabase، و route واحدة، وخمس حالات لازم تمشي كلها`,
          pre: ["data/supabase-js", { to: "data/دخول بـ Google من صفحة static", why: R`الـ PKCE والـ verifier اتشرحوا هناك` }],
          learn: R`تقرا رابط التأكيد نفسه وتعرف منه الإعداد الغلط، وتكتب [[/auth/confirm]] اللي بيستقبله، وتتصرف صح لما يتفتح من جهاز تاني أو يكون انتهى، وتقول للعميل سبب مفهوم لما الإيميل ميتبعتش.`,
          out: R`قبل: [[Failed to connect to localhost:3000]]. بعد: العميل بيرجع لـ [[/checkout?item=basil]] وهو داخل، حتى لو سجّل من اللابتوب وفتح الإيميل من الموبايل.`,
          desc: R`محل بذور وشتلات فتح التسجيل. أول عميلة سجّلت، ووصلها الإيميل، وداست على الرابط، والمتصفح قالها «الموقع ده مش متاح». افتكرت إن التسجيل باظ ومشيت.

الحقيقة إن إيميلها **اتأكد** فعلًا. اللي وقع هو الخطوة اللي بعدها: Supabase رجّعها على [[http://localhost:3000]]، يعني على جهازها هي.`,
          example: R`node --env-file=default.env fake-auth.mjs
node site.mjs
bash walk.sh A
node check-link.mjs https://basil.example "الرابط اللي في الإيميل"`,
          try: R`هات أي إيميل تأكيد وصلك من موقعك، واعمل Copy للرابط من غير ما تفتحه. دوّر فيه على [[redirect_to]]. رايح فين؟`,
          deep: {
            why: R`انت دايمًا مسجّل بحسابك القديم، فمبتشوفش الرحلة دي. وعلى جهازك [[localhost:3000]] شغال، فالرابط الغلط بيشتغل معاك انت بس.`,
            how: R`الرابط بيروح Supabase الأول، يأكّد الإيميل، وبعدين يحوّل على العنوان اللي طلبته في [[emailRedirectTo]] **لو** في قايمة Redirect URLs. لو مش فيها بيرجع لبديل، وعلى السيرفر البديل ده هو الـ Site URL. وقيمتها من يوم ما عملت المشروع [[http://localhost:3000]].`,
            when: R`أي رابط بيخرج في إيميل: تأكيد، نسيت كلمة السر، تغيير الإيميل، دعوة. كلهم بيعدّوا من نفس الإعدادين.`,
            mistakes: R`تصلّح الـ Site URL بس، فالرابط يفتح الرئيسية والعميل مش داخل. تقول «الرابط غلط» للي فتحه من جهاز تاني وإيميله اتأكد. تقارن نص رسالة الخطأ بدل [[error.code]]. تبني [[emailRedirectTo]] من الـ Host header. وتفتكر إن خدمة الإيميل اللي مع المشروع للإنتاج.`
          },
          teach: R`## المعمل، وإيه الحقيقي فيه

مش هنلمس مشروع Supabase شغال. عندنا سيرفرين:

- **[[fake-auth.mjs]]** واقف مكان Supabase. مكتوب من الوثائق وفيه بس المسارات اللي محتاجينها. **ده تقليد**.
- **[[site.mjs]]** موقعنا، وبيستعمل المكتبة الحقيقية [[@supabase/ssr]]. يعني أكواد الأخطاء اللي هتشوفها هي اللي المكتبة بتطلّعها فعلًا.

~~~bash
npm init -y
npm i @supabase/supabase-js@2 @supabase/ssr
~~~

~~~js fake-auth.mjs
// A stand-in for <ref>.supabase.co/auth/v1: four routes, written from the docs. Lab only.
import http from "node:http";
import { createHash, randomBytes } from "node:crypto";

const { SITE_URL = "http://localhost:3000", REDIRECT_URLS = "", TEMPLATE = "ConfirmationURL", PER_HOUR = "2" } = process.env;
const ME = "http://localhost:4321/auth/v1";
const allowed = REDIRECT_URLS.split(",").filter(Boolean);
const users = new Map(), tokens = new Map(), codes = new Map(), sessions = new Map();
let sent = 0, outbox = "";

// "**" matches anything, everything else is literal
const ok = (url) => allowed.some((p) => new RegExp("^" + p.split("**").map(RegExp.escape).join(".*") + "$").test(url));

http.createServer(async (req, res) => {
  const url = new URL(req.url, ME), q = url.searchParams;
  const json = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  const go = (to, extra) => { const u = new URL(to); for (const k in extra) u.searchParams.set(k, extra[k]); res.writeHead(303, { location: u.href }).end(); };
  let body = ""; for await (const part of req) body += part;
  body = body ? JSON.parse(body) : {};

  if (url.pathname === "/outbox") return res.end(outbox);

  if (url.pathname.endsWith("/signup")) {
    const old = users.get(body.email);
    if (old && Date.now() - old.at < 60_000) return json(429, { code: 429, error_code: "over_email_send_rate_limit", msg: "For security purposes, you can only request this after 60 seconds." });
    if (sent >= Number(PER_HOUR)) return json(429, { code: 429, error_code: "over_email_send_rate_limit", msg: "email rate limit exceeded" });
    sent++;
    const asked = q.get("redirect_to"), back = asked && ok(asked) ? asked : SITE_URL;
    const user = { id: "user-" + sent, email: body.email, at: Date.now(), confirmed: false, challenge: body.code_challenge };
    const token = randomBytes(8).toString("hex");
    users.set(body.email, user); tokens.set(token, user);
    outbox = TEMPLATE === "ConfirmationURL"
      ? $__bt$__{ME}/verify?token=$__{token}&type=signup&redirect_to=$__{encodeURIComponent(back)}$__bt
      : $__bt$__{back}$__{back.includes("?") ? "&" : "?"}token_hash=$__{token}&type=email$__bt;
    return json(200, { id: user.id, email: user.email, confirmation_sent_at: new Date().toISOString() });
  }

  if (url.pathname.endsWith("/verify")) {
    const token = q.get("token") ?? body.token_hash, user = tokens.get(token);
    tokens.delete(token);                                       // a link works once
    const back = q.get("redirect_to") ?? SITE_URL;
    const gone = { error_code: "otp_expired", msg: "Email link is invalid or has expired" };
    if (!user) return req.method === "GET" ? go(back, { error: "access_denied", error_code: gone.error_code, error_description: gone.msg }) : json(403, { code: 403, ...gone });
    user.confirmed = true;                                      // confirmed here, before your site hears about it
    if (req.method === "POST") return json(200, session(user));
    const code = randomBytes(8).toString("hex"); codes.set(code, user);
    return go(back, { code });
  }

  if (url.pathname.endsWith("/token")) {
    const user = codes.get(body.auth_code);
    if (!user) return json(404, { code: 404, error_code: "flow_state_not_found", msg: "invalid flow state, no valid flow state found" });
    if (createHash("sha256").update(body.code_verifier).digest("base64url") !== user.challenge) return json(400, { code: 400, error_code: "bad_code_verifier", msg: "code challenge does not match previously saved code verifier" });
    codes.delete(body.auth_code);
    return json(200, session(user));
  }
  if (url.pathname.endsWith("/user")) {
    const user = sessions.get(req.headers.authorization?.replace("Bearer ", ""));
    return user ? json(200, user) : json(403, { code: 403, error_code: "bad_jwt", msg: "invalid JWT" });
  }
  json(404, {});
}).listen(4321);

const part = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const session = ({ id, email }) => {
  const access_token = $__bt$__{part({ alg: "none" })}.$__{part({ sub: id, exp: Date.now() / 1000 + 3600 | 0 })}.lab$__bt, user = { id, email };
  sessions.set(access_token, user);
  return { access_token, token_type: "bearer", expires_in: 3600, refresh_token: "lab-refresh", user };
};
~~~

~~~js auth-help.mjs
// Pick the text by error.code. The message is for the log only.
const TEXT = {
  over_email_send_rate_limit: "بعتنا رسايل كتير في وقت قصير. بص في الـ Spam، وجرّب تاني بعد شوية.",
  over_request_rate_limit: "محاولات كتير من عندك. استنى كام دقيقة وجرّب تاني.",
  email_address_not_authorized: "مش قادرين نبعت رسايل دلوقتي. كلّمنا.",
  weak_password: "كلمة السر ضعيفة.",
};
export const explain = (error) => TEXT[error.code] ?? "حصلت مشكلة عندنا، ومسجّلة. جرّب تاني.";

// "next" comes from the address bar: keep it only when it stays inside our site
export function inside(raw, site) {
  if (!raw || !raw.startsWith("/")) return "/";
  const url = URL.parse(raw, site);
  return url && url.origin === new URL(site).origin && !url.pathname.startsWith("//") ? url.pathname + url.search + url.hash : "/";
}
~~~

~~~js site.mjs
import http from "node:http";
import { createServerClient, parseCookieHeader, serializeCookieHeader } from "@supabase/ssr";
import { explain, inside } from "./auth-help.mjs";

const SITE = process.env.SITE ?? "http://localhost:4320";       // from settings, never from the Host header

http.createServer(async (req, res) => {
  const url = new URL(req.url, SITE), q = url.searchParams, cookies = [];
  const go = (path) => res.writeHead(303, { location: SITE + path, "set-cookie": cookies }).end();
  const say = (text) => res.writeHead(200, { "content-type": "text/plain; charset=utf-8", "set-cookie": cookies }).end(text + "\n");
  const supabase = createServerClient("http://localhost:4321", "lab-publishable-key", {
    cookies: {
      getAll: () => parseCookieHeader(req.headers.cookie ?? ""),
      setAll: (list) => { for (const { name, value, options } of list) cookies.push(serializeCookieHeader(name, value, options)); },
    },
  });

  if (url.pathname === "/signup" && req.method === "POST") {
    let body = ""; for await (const part of req) body += part;
    const form = new URLSearchParams(body);
    const { error } = await supabase.auth.signUp({
      email: form.get("email"), password: form.get("password"),
      options: { emailRedirectTo: $__bt$__{SITE}/auth/confirm?next=$__{encodeURIComponent(inside(form.get("next"), SITE))}$__bt },
    });
    if (error) console.error("signUp", error.code, error.status, error.message);
    return say(error ? explain(error) : "بعتنالك رسالة. افتحها وأكّد إيميلك.");
  }

  if (url.pathname === "/auth/confirm") {
    const next = inside(q.get("next"), SITE);
    if (q.get("error_code")) return go("/login?notice=" + (q.get("error_code") === "otp_expired" ? "expired" : "failed"));
    if (!q.get("token_hash") && !q.get("code")) return go("/login?notice=failed");
    const { error } = q.get("token_hash")
      ? await supabase.auth.verifyOtp({ type: "email", token_hash: q.get("token_hash") })
      : await supabase.auth.exchangeCodeForSession(q.get("code"));
    if (!error) return go(next);
    console.error("confirm", error.code, error.message.split(".")[0]);
    const notice = error.code === "pkce_code_verifier_not_found" ? "other-device" : error.code === "otp_expired" ? "expired" : "failed";
    return go($__bt/login?notice=$__{notice}&next=$__{encodeURIComponent(next)}$__bt);
  }

  const { data } = await supabase.auth.getUser();
  if (url.pathname === "/login") return say({
    "other-device": "لو ضغطت على رابط التأكيد فإيميلك اتأكد. سجّل دخولك من هنا.",
    expired: "الرابط انتهى أو اتستعمل قبل كده. جرّب تسجّل دخولك، ولو منفعش اطلب رسالة جديدة.",
    failed: "الرابط ده منفعش. اطلب رسالة جديدة.",
  }[q.get("notice")] ?? "سجّل دخولك");
  say($__bt$__{url.pathname} | $__{data.user ? "داخل: " + data.user.email : "زائر"}$__bt);
}).listen(new URL(SITE).port);
~~~

والإعدادات اللي في لوحة Supabase (Authentication ثم URL Configuration) هنا ملف لكل حالة:

~~~ini default.env
SITE_URL=http://localhost:3000
REDIRECT_URLS=
TEMPLATE=ConfirmationURL
~~~

~~~ini right.env
SITE_URL=http://localhost:4320
REDIRECT_URLS=http://localhost:4320/auth/confirm**
TEMPLATE=ConfirmationURL
~~~

~~~ini hash.env
SITE_URL=http://localhost:4320
REDIRECT_URLS=http://localhost:4320/auth/confirm**
TEMPLATE=TokenHash
~~~

وده بيمشي الرحلة ويطبع كل تحويلة. [[A]] و [[B]] متصفحين: كل واحد ملف cookies لوحده.

~~~bash walk.sh
# walk.sh: sign up in browser A, open the email in A or B, and print every hop
rm -f A B
where() { curl -s -o /dev/null -w '%{redirect_url}' -b "$1" -c "$1" "$2"; }
curl -s -o /dev/null -b A -c A http://localhost:4320/signup -d email=mona@example.test -d password=lab-pass-1 --data-urlencode 'next=/checkout?item=basil'
link=$(curl -s http://localhost:4321/outbox); echo "email: $link" | sed -E 's/[0-9a-f]{16}/TOKEN/g'
who=$__{1:-A}
while [ -n "$link" ]; do
  next=$(where "$who" "$link"); [ -n "$next" ] && echo "$who -> $next" | sed -E 's/[0-9a-f]{16}/TOKEN/g'
  last=$link; link=$next
  case $link in http://localhost:3000*) echo "$who: $(curl -sS "$link" 2>&1)"; exit;; esac
done
curl -s -b "$who" "$last"
~~~

(على Windows شغّله من Git Bash.)

---

## التضييق: اقرا الرابط

~~~text node --env-file=default.env fake-auth.mjs + node site.mjs + bash walk.sh A
email: http://localhost:4321/auth/v1/verify?token=TOKEN&type=signup&redirect_to=http%3A%2F%2Flocalhost%3A3000
A -> http://localhost:3000/?code=TOKEN
A: curl: (7) Failed to connect to localhost:3000 after 1 ms: Could not connect to server
~~~

السطر الأول كفاية: [[redirect_to]] جوه الرابط بيقول [[localhost:3000]] **قبل ما حد يدوس**. واحنا في الكود طالبين [[/auth/confirm]]. يبقى Supabase رفض طلبنا ورجع للـ Site URL، ومقالش.

**نصلّح الـ Site URL بس؟** ده أول حاجة أي حد بيعملها:

~~~text SITE_URL=http://localhost:4320 و REDIRECT_URLS فاضية
email: http://localhost:4321/auth/v1/verify?token=TOKEN&type=signup&redirect_to=http%3A%2F%2Flocalhost%3A4320
A -> http://localhost:4320/?code=TOKEN
/ | زائر
~~~

بقى أسوأ بشكل ما: مفيش خطأ. فتحت الرئيسية وفي العنوان [[?code=…]] محدش بيقراه، والعميلة «زائر». الإعدادين مع بعض:

~~~text right.env
email: http://localhost:4321/auth/v1/verify?token=TOKEN&type=signup&redirect_to=http%3A%2F%2Flocalhost%3A4320%2Fauth%2Fconfirm%3Fnext%3D%252Fcheckout%253Fitem%253Dbasil
A -> http://localhost:4320/auth/confirm?next=%2Fcheckout%3Fitem%3Dbasil&code=TOKEN
A -> http://localhost:4320/checkout?item=basil
/checkout | داخل: mona@example.test
~~~

| الإعداد | القيمة على الإنتاج |
|---|---|
| Site URL | [[https://basil.example]] |
| Redirect URLs | [[https://basil.example/auth/confirm**]]، ومعاها [[http://localhost:4320/**]] للتطوير |

الـ [[**]] عشان بعدها [[?next=…]] بيتغيّر. النجمة الواحدة بتقف عند [[/]] و [[.]]. والوثائق بتنصح بمسار محدد في الإنتاج، مش [[https://basil.example/**]].

---

## الـ route: خمس حالات

[[/auth/confirm]] في [[site.mjs]] مش «بدّل الـ code وخلاص»:

| وصل بـ | معناه | بنعمل إيه |
|---|---|---|
| [[?code=]] من نفس المتصفح | كله تمام | [[exchangeCodeForSession]] وبعدها [[next]] |
| [[?code=]] من جهاز تاني | الإيميل اتأكد، بس مفيش جلسة | صفحة الدخول برسالة مناسبة |
| [[?token_hash=]] | القالب متغيّر (تحت) | [[verifyOtp]] وبعدها [[next]] |
| [[?error_code=otp_expired]] | انتهى أو اتستعمل | «جرّب تدخل، ولو منفعش اطلب جديد» |
| ولا حاجة | حد فتح العنوان بإيده | رسالة عامة |

**الجهاز التاني** أكتر حالة بتتنسي:

~~~text right.env و bash walk.sh B
email: http://localhost:4321/auth/v1/verify?token=TOKEN&type=signup&redirect_to=http%3A%2F%2Flocalhost%3A4320%2Fauth%2Fconfirm%3Fnext%3D%252Fcheckout%253Fitem%253Dbasil
B -> http://localhost:4320/auth/confirm?next=%2Fcheckout%3Fitem%3Dbasil&code=TOKEN
B -> http://localhost:4320/login?notice=other-device&next=%2Fcheckout%3Fitem%3Dbasil
لو ضغطت على رابط التأكيد فإيميلك اتأكد. سجّل دخولك من هنا.
~~~

~~~text في الـ log
confirm pkce_code_verifier_not_found PKCE code verifier not found in storage
~~~

الـ code محتاج نصّه التاني، وهو cookie في المتصفح اللي **سجّل**. وده حماية: اللي سرق الـ code لوحده ميدخلش. بس الإيميل اتأكد عند Supabase قبل ما موقعك يعرف.

وليه الرسالة «**لو** ضغطت على رابط التأكيد فإيميلك اتأكد» مش «إيميلك اتأكد»؟ عشان جرّبنا نفتح [[/auth/confirm?code=anything]] بإيدينا، وراح لنفس الصفحة. الموقع ميعرفش هل الـ code حقيقي، فميأكّدش حاجة مشافهاش.

(الوثائق بتوري تفاصيل الخطأ بعد الـ [[#]]، والجزء ده **مبيوصلش للسيرفر**. لو رابط منتهي وصلك من غير [[error_code]] في الـ query، صفحة الدخول تقراه من [[location.hash]].)

## الأحسن: رابط بيشتغل من أي جهاز

وثائق Supabase للمواقع اللي ليها سيرفر بتغيّر قالب الإيميل (Authentication ثم Emails ثم Confirm signup):

~~~html
<a href="{{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=email">أكّد إيميلك</a>
~~~

الرابط بيروح **لموقعك** على طول، والسيرفر هو اللي يسأل Supabase:

~~~text hash.env و bash walk.sh B
email: http://localhost:4320/auth/confirm?next=%2Fcheckout%3Fitem%3Dbasil&token_hash=TOKEN&type=email
B -> http://localhost:4320/checkout?item=basil
/checkout | داخل: mona@example.test
~~~

سجّلت من A، وفتحت من B، ودخلت من B ورجعت لنفس الشتلة. الـ [[&]] شغالة هنا لأن رابطنا دايمًا فيه [[?next=]]. لو بتبعت رابط من غير query تبقى [[?token_hash=]].

---

## «حصلت مشكلة»: الإيميل اللي متبعتش

المدير جرّب يسجّل كذا مرة ورا بعض (شغّل [[fake-auth.mjs]] من جديد بـ [[right.env]] عشان العدّاد يبدأ من صفر):

~~~bash
for w in mona mona sara omar; do
  echo "$w: $(curl -s http://localhost:4320/signup -d email=$w@example.test -d password=lab-pass-1)"
done
~~~

~~~text
mona: بعتنالك رسالة. افتحها وأكّد إيميلك.
mona: بعتنا رسايل كتير في وقت قصير. بص في الـ Spam، وجرّب تاني بعد شوية.
sara: بعتنالك رسالة. افتحها وأكّد إيميلك.
omar: بعتنا رسايل كتير في وقت قصير. بص في الـ Spam، وجرّب تاني بعد شوية.
~~~

الواجهة قالت نفس الجملة في المرتين، بس الـ log بيقول إنهم رسالتين مختلفتين، **ونفس الـ code**:

~~~text في الـ log
signUp over_email_send_rate_limit 429 For security purposes, you can only request this after 60 seconds.
signUp over_email_send_rate_limit 429 email rate limit exceeded
~~~

واجهة بتدوّر على [[rate limit]] في النص هتمسك واحدة وتقول على التانية «خطأ غير معروف». وثائق Supabase صريحة: قارن بـ [[error.code]]، والنص بيتغيّر.

والحدين دول غير بعض:

- **٦٠ ثانية** بين رسالة ورسالة لنفس العميل. طبيعي، وعطّل زرار «ابعت تاني» وقتها.
- **رسالتين في الساعة للمشروع كله** مع خدمة الإيميل الجاهزة. ومش بس كده: مبتبعتش غير لأعضاء فريقك. الوثائق بتقول إنها مش للإنتاج. الحل SMTP خاص بيك، وبعده راجع الحد: من اللوحة بيبقى ٣٠ في الساعة، وبيتزوّد من Rate Limits.

(الأرقام من الوثائق وقت كتابة الدرس، وممكن تتغيّر.)

---

## امنع التكرار

فحص على رابط من إيميل **حقيقي**، بعد أي تغيير في الدومين أو القالب:

~~~js check-link.mjs
// node check-link.mjs <site> <link copied from a real confirmation email>
const [site, link] = process.argv.slice(2);
const url = new URL(link), back = url.searchParams.get("redirect_to"), target = new URL(back ?? link);
const problems = [];
if (target.origin !== new URL(site).origin) problems.push($__btبيرجع على $__{target.origin} بدل $__{site}$__bt);
if (target.pathname !== "/auth/confirm") problems.push($__btبيرجع على $__{target.pathname} بدل /auth/confirm: الرابط اللي بعتّه اترفض، ودي الـ Site URL$__bt);
console.log(problems.length ? "FAIL\n  " + problems.join("\n  ") : "PASS " + target.pathname + target.search.replace(/token_hash=\w+/, "token_hash=…"));
process.exitCode = problems.length ? 1 : 0;
~~~

~~~text على ٣ روابط: قبل، ونص تصليح، وبعد
FAIL
  بيرجع على http://localhost:3000 بدل https://basil.example
  بيرجع على / بدل /auth/confirm: الرابط اللي بعتّه اترفض، ودي الـ Site URL
exit 1
FAIL
  بيرجع على / بدل /auth/confirm: الرابط اللي بعتّه اترفض، ودي الـ Site URL
exit 1
PASS /auth/confirm?next=/checkout
exit 0
~~~

ومتستعجلش: بعد تغيير القالب ممكن ييجي إيميل أو اتنين بالشكل القديم، فاعمل حساب جديد وبص تاني قبل ما تقول «منفعش».`,
          lines: [
            R`بديل Supabase بالإعدادات زي ما بتبقى يوم ما تعمل المشروع: Site URL على localhost والقايمة فاضية.`,
            R`موقعنا، في ترمنال تاني.`,
            R`سجّل من المتصفح A، وافتح الإيميل منه، واطبع كل تحويلة. [[B]] = افتحه من جهاز تاني.`,
            R`الفحص: الرابط بيرجع على موقعك وعلى [[/auth/confirm]]؟`,
          ],
          sol: R`المفروض تلاقي دومينك وبعده [[/auth/confirm]]. لو لقيت [[localhost]] تبقى الـ Site URL متغيّرتش، ولو لقيت الدومين لوحده يبقى الرابط مش في Redirect URLs. ولو مفيش [[redirect_to]] أصلًا فالقالب متغيّر والرابط بيروح لموقعك مباشرة، بص على الدومين نفسه.

اتجرّب على Node 24 و supabase-js 2.121 و @supabase/ssr 0.12.7 و curl. سيرفر الدخول هنا تقليد من الوثائق. لو عايز الحقيقي، درس «دخول بـ Google من صفحة static» بيشغّله في Docker.`,
          practice: [
            { lvl: 'سريع', t: R`زميلك غيّر Site URL لـ [[https://basil.example]] وقال «اتحلت، مبقاش بيروح localhost». العملاء دلوقتي بيقولوا «بأكّد وبيفتحلي الموقع بس مش داخل». من غير ما تفتح اللوحة، إيه الإعداد الناقص؟ وإيه الدليل اللي في العنوان؟`, done: R`سمّيت الإعداد، والدليل حاجة تتشاف في شريط العنوان.`, sol: R`الناقص [[https://basil.example/auth/confirm**]] في **Redirect URLs**.

الدليل: العميل وصل على [[https://basil.example/?code=…]]. فيه [[code]]، يعني التأكيد تم. والمسار [[/]] مش [[/auth/confirm]]، يعني الرابط اللي الكود بعته اترفض ورجع للـ Site URL. والصفحة الرئيسية مش بتقرا [[code]].

ده بالظبط اللي طلع في المعمل:

~~~text
email: http://localhost:4321/auth/v1/verify?token=TOKEN&type=signup&redirect_to=http%3A%2F%2Flocalhost%3A4320
A -> http://localhost:4320/?code=TOKEN
/ | زائر
~~~

**الحل الغلط:** إنك تخلي الرئيسية تقرا [[?code=]]. هتشتغل، بس [[next]] ضاعت، وكل صفحة هتوصلها هتحتاج نفس الكود.` },
            { lvl: 'تطبيق', t: R`**هاجم الـ route:** من غير أي إيميل، ابعت لـ [[/auth/confirm]] الحاجات دي وشوف كل واحدة بتودّي فين: رابط منتهي، code من دماغك، ولا حاجة خالص، token من دماغك، و [[next]] لموقع تاني بـ ٣ أشكال. فيه واحدة بتدخّل حد أو بتخرّجه برّه الموقع؟`, done: R`٧ طلبات، كلهم على [[http://localhost:4320/login]].`, sol: R`~~~bash
for x in "error=access_denied&error_code=otp_expired" "code=anything" "next=/checkout" "token_hash=nope" \
         "code=x&next=//evil.example" 'code=x&next=/\evil.example' "code=x&next=https://evil.example"; do
  echo "$x"
  curl -s -o /dev/null -w '   -> %{redirect_url}\n' "http://localhost:4320/auth/confirm?$x"
done
~~~

~~~text
error=access_denied&error_code=otp_expired
   -> http://localhost:4320/login?notice=expired
code=anything
   -> http://localhost:4320/login?notice=other-device&next=%2F
next=/checkout
   -> http://localhost:4320/login?notice=failed
token_hash=nope
   -> http://localhost:4320/login?notice=expired&next=%2F
code=x&next=//evil.example
   -> http://localhost:4320/login?notice=other-device&next=%2F
code=x&next=/\evil.example
   -> http://localhost:4320/login?notice=other-device&next=%2F
code=x&next=https://evil.example
   -> http://localhost:4320/login?notice=other-device&next=%2F
~~~

ولا واحدة. و [[next]] الشريرة بقت [[/]] **قبل** ما تتحط في رابط صفحة الدخول، وده مهم: لو سبتها تعدّي هنا، صفحة الدخول هي اللي هتنفّذها.

و [[SITE]] جاية من الإعدادات. لو بنيتها من [[req.headers.host]]، اللي يبعت طلب تسجيل بـ Host مزوّر بيحاول يخلي **إيميلك انت** يشاور على موقعه. قايمة Redirect URLs الضيقة هي الحارس التاني.` },
            { lvl: 'تحدي', t: R`**الرابط منتهي من أول دوسة:** عملاء شركة معينة كلهم بيقولوا «الرابط انتهى»، وهم لسه مستلمينه. برنامج الحماية بتاع إيميل الشركة بيفتح كل رابط قبلهم. قلّد ده بـ [[hash.env]]: افتح الرابط مرة من غير cookies، وبعدين من متصفح العميل. وصلّحه من غير ما تقفل الحماية.`, done: R`قبل: «الرابط انتهى». بعد: فتح الرابط من برنامج الحماية مش بيستهلكه، والعميل داخل.`, sol: R`الرابط بيشتغل مرة واحدة، والـ GET بيستهلكه. فخلّي **الفتح** ميعملش حاجة، و**الدوسة** هي اللي تأكّد. في [[site.mjs]] بعد سطر [[const next]] في [[/auth/confirm]]:

~~~js
if (q.get("token_hash") && req.method === "GET") {          // opening the page changes nothing
  res.writeHead(200, { "content-type": "text/html; charset=utf-8", "referrer-policy": "no-referrer" });
  return res.end('<!doctype html><meta charset="utf-8"><form method="post"><button>أكّد إيميلي</button></form>');
}
~~~

والـ form من غير [[action]] بيبعت POST لنفس العنوان بالـ query بتاعه، فيكمّل لـ [[verifyOtp]].

~~~bash
rm -f A
curl -s -o /dev/null -b A -c A http://localhost:4320/signup -d email=mona@example.test -d password=lab-pass-1 --data-urlencode 'next=/checkout?item=basil'
link=$(curl -s http://localhost:4321/outbox)
curl -s -L -o /dev/null "$link"              # برنامج الحماية
curl -s -L -b A -c A "$link"                 # العميل، على النسخة القديمة
curl -s -L -b A -c A -d ok=1 "$link"         # العميل داس الزرار، على النسخة الجديدة
~~~

~~~text
القديمة:  الرابط انتهى أو اتستعمل قبل كده. جرّب تسجّل دخولك، ولو منفعش اطلب رسالة جديدة.
الجديدة:  /checkout | داخل: mona@example.test
~~~

وثائق Supabase مسمّية المشكلة Email prefetching، وبتقترح حل تاني: ابعت كود يتكتب بدل رابط. و [[no-referrer]] عشان الـ token اللي في العنوان ميتبعتش لأي موقع تاني الصفحة بتنده عليه.` },
          ],
          ref: [
            { t: "Supabase: Redirect URLs", url: "https://supabase.com/docs/guides/auth/redirect-urls" },
            { t: "Supabase: Password-based Auth", url: "https://supabase.com/docs/guides/auth/passwords" },
            { t: "Supabase: PKCE flow", url: "https://supabase.com/docs/guides/auth/sessions/pkce-flow" },
            { t: "Supabase: Auth error codes", url: "https://supabase.com/docs/guides/auth/debugging/error-codes" },
            { t: "Supabase: Email templates", url: "https://supabase.com/docs/guides/auth/auth-email-templates" },
            { t: "Supabase: Send emails with custom SMTP", url: "https://supabase.com/docs/guides/auth/auth-smtp" },
            { t: "Supabase: Auth rate limits", url: "https://supabase.com/docs/guides/auth/rate-limits" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`// Pick the text by error.code. The message is for the log only.
const TEXT = {
  over_email_send_rate_limit: "بعتنا رسايل كتير في وقت قصير. بص في الـ Spam، وجرّب تاني بعد شوية.",
  over_request_rate_limit: "محاولات كتير من عندك. استنى كام دقيقة وجرّب تاني.",
  email_address_not_authorized: "مش قادرين نبعت رسايل دلوقتي. كلّمنا.",
  weak_password: "كلمة السر ضعيفة.",
};
const explain = (error) => TEXT[error.code] ?? "حصلت مشكلة عندنا، ومسجّلة. جرّب تاني.";

// "next" comes from the address bar: keep it only when it stays inside our site
function inside(raw, site) {
  if (!raw || !raw.startsWith("/")) return "/";
  const url = URL.parse(raw, site);
  return url && url.origin === new URL(site).origin && !url.pathname.startsWith("//") ? url.pathname + url.search + url.hash : "/";
}
const site = "https://basil.example";
for (const next of ["/checkout?item=basil", "//evil.example", "/\\evil.example", "https://evil.example/x", null]) console.log(next, "->", inside(next, site));
const old = (error) => /rate limit/.test(error.message) ? "limit" : "unknown";
for (const message of ["email rate limit exceeded", "For security purposes, you can only request this after 60 seconds."]) {
  const error = { code: "over_email_send_rate_limit", message };
  console.log("text:", old(error), "| code:", explain(error).startsWith("بعتنا رسايل"));
}`, expect: ["/checkout?item=basil -> /checkout?item=basil", "//evil.example -> /", "https://evil.example/x -> /", "text: limit | code: true", "text: unknown | code: true"] },
          ],
        },
        {
          cmd: "أدمن جديد على موقع شغال",
          title: R`«ضيف منى أدمن» على Supabase: اقرا قبل ما تكتب، ارفع شخص واحد بالظبط، واكتشف إن أي عضو كان يقدر يرفع نفسه`,
          pre: ["data/policies و auth.uid()", { to: "data/رابط تأكيد الإيميل راح localhost", why: R`الحساب بيتأكد إزاي في العادي` }],
          learn: R`تفحص المشروع بـ query للقراية بس، وترفع حساب واحد في أمر بيقولك مين اترفع، وتجرّب بصلاحية عضو عادي إنه ميقدرش يعمل نفس الحركة، وتشيل أدمن من غير ما تسيب الموقع من غير حد.`,
          out: R`صف واحد: [[mona@example.test | admin]]. وعضو عادي بيحاول يرفع نفسه: قبل [[Karim | admin]]، وبعد [[permission denied for table profiles]].`,
          desc: R`محل خزف شغال على Supabase، وانضمت مديرة جديدة. الطلب سطر: «اعمل لمنى حساب أدمن».

الإغراء إنك تفتح الـ SQL Editor وتكتب [[INSERT]] في [[auth.users]]. وفي الآخر عندك حساب مبيدخلش، أو أدمن غلط، والاتنين على قاعدة فيها عملاء حقيقيين.`,
          example: R`docker exec -i q-lab-pg psql -U postgres -q < look.sql
docker exec -i q-lab-pg psql -U postgres -q -v id="$ID" -v email=mona@example.test < promote.sql
docker exec -i q-lab-pg psql -U postgres -q < attack.sql
docker exec -i q-lab-pg psql -U postgres -q < close.sql`,
          try: R`على مشروعك: [[select grantee, privilege_type from information_schema.role_table_grants where table_name = 'profiles']]. قراية بس. [[authenticated]] معاه [[UPDATE]] على الجدول كله؟ يبقى كمّل الدرس النهارده.`,
          deep: {
            why: R`أدمن = كل حاجة. فالسؤال مش «إزاي أزوّد واحد» بس، ده «مين كمان يقدر يبقى أدمن من غير ما حد يعرف؟».`,
            how: R`الحساب عايش في ٣ جداول: [[auth.users]] (الإيميل والباسورد)، و [[auth.identities]] (بيدخل بإيه)، و [[public.profiles]] بتاعك (الاسم والدور). التسجيل العادي بيملاهم كلهم، الأول والتاني من Supabase، والتالت من trigger كتبته انت. فسيب التسجيل يعمل شغله، وعدّل بعده **حقلين بس**.`,
            when: R`أدمن جديد، نقل ملكية موقع، ومراجعة صلاحيات كل كام شهر.`,
            mistakes: R`تكتب في [[auth.users]] بإيدك. تعدّل بالإيميل من غير ما تبص كام صف. تفتكر إن الـ policy بتحدد الأعمدة: هي بتحدد **الصفوف** بس. تقرا الدور من [[user_metadata]] اللي العضو بيكتبه بنفسه. وتشيل الأدمن القديم قبل ما الجديد يدخل فعلًا.`
          },
          teach: R`## المعمل، وإيه الحقيقي فيه

Postgres حقيقي، و **تقليد صغير** للي Supabase بيديهولك جاهز (schema اسمها [[auth]] وجدولين ودالتين):

~~~sql stand-in.sql (للمعمل بس)
-- What Supabase already gives you, small. Lab only: never run this on a real project.
create role anon nologin;
create role authenticated nologin;
create schema auth;
grant usage on schema auth, public to anon, authenticated;
create table auth.users (
  id uuid primary key default gen_random_uuid(), email text unique not null, encrypted_password text,
  email_confirmed_at timestamptz, raw_app_meta_data jsonb, raw_user_meta_data jsonb, created_at timestamptz default now());
create table auth.identities (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade, provider text not null, provider_id text not null);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;

-- stands in for POST /auth/v1/signup: the user row and its identity together
create function lab_signup(p_email text, p_meta jsonb default '{}') returns uuid language sql as $$
  with u as (insert into auth.users (email, encrypted_password, raw_app_meta_data, raw_user_meta_data)
             values (p_email, 'lab-hash', '{"provider":"email","providers":["email"]}', p_meta) returning id),
       i as (insert into auth.identities (user_id, provider, provider_id) select id, 'email', id::text from u)
  select id from u $$;
~~~

~~~sql shop.sql (بتاعنا احنا)
create table public.profiles (id uuid primary key references auth.users on delete cascade, full_name text, role text not null default 'member' check (role in ('member', 'admin')));
create table public.orders (id int primary key, buyer uuid not null references public.profiles, total int not null);

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin') $$;

alter table profiles enable row level security;
alter table orders enable row level security;
create policy "own profile" on profiles for select to authenticated using (id = (select auth.uid()) or (select is_admin()));
create policy "edit own profile" on profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "own orders" on orders for select to authenticated using (buyer = (select auth.uid()) or (select is_admin()));
grant select, insert, update, delete on profiles, orders to anon, authenticated;   -- like older Supabase projects

select lab_signup('hoda@example.test', '{"full_name":"Hoda"}'), lab_signup('karim@example.test', '{"full_name":"Karim"}');
update auth.users set email_confirmed_at = now();
insert into orders select 1, id, 640 from profiles where full_name = 'Karim';
~~~

~~~bash
docker run -d --rm --name q-lab-pg -e POSTGRES_PASSWORD=lab-only postgres:18
until docker exec q-lab-pg pg_isready -h 127.0.0.1 -U postgres -q; do sleep 1; done
docker exec -i q-lab-pg psql -U postgres -q < stand-in.sql
docker exec -i q-lab-pg psql -U postgres -q < shop.sql
~~~

(علامة [[<]] في Git Bash و Linux و Mac. في PowerShell: [[Get-Content look.sql | docker exec -i …]].)

---

## ١. اقرا الأول

~~~sql look.sql
begin read only;
select u.email, u.email_confirmed_at is not null as confirmed, count(i.id) as logins, p.role
from auth.users u left join auth.identities i on i.user_id = u.id left join public.profiles p on p.id = u.id
group by u.id, p.role order by u.created_at, u.email;
select tgname, tgfoid::regproc as runs from pg_trigger where tgrelid = 'auth.users'::regclass and not tgisinternal;
select prosrc from pg_proc where proname = 'is_admin';
select grantee, string_agg(privilege_type, ', ' order by privilege_type) as can from information_schema.role_table_grants
where table_name = 'profiles' and grantee in ('anon', 'authenticated') group by grantee;
select policyname, cmd, qual, with_check from pg_policies where tablename = 'profiles';
commit;
~~~

[[begin read only]]: لو نسخت سطر تعديل بالغلط، القاعدة نفسها هترفضه. ومفيش [[encrypted_password]] في الـ select: مش محتاجينه، ومش عايزينه في سجل ولا screenshot.

~~~text
       email        | confirmed | logins |  role  
--------------------+-----------+--------+--------
 hoda@example.test  | t         |      1 | member
 karim@example.test | t         |      1 | member
(2 rows)

        tgname        |      runs       
----------------------+-----------------
 on_auth_user_created | handle_new_user
(1 row)

                                              prosrc                                               
---------------------------------------------------------------------------------------------------
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin') 
(1 row)

    grantee    |              can               
---------------+--------------------------------
 anon          | DELETE, INSERT, SELECT, UPDATE
 authenticated | DELETE, INSERT, SELECT, UPDATE
(2 rows)

    policyname    |  cmd   |                                   qual                                   |             with_check             
------------------+--------+--------------------------------------------------------------------------+------------------------------------
 own profile      | SELECT | ((id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin)) | 
 edit own profile | UPDATE | (id = ( SELECT auth.uid() AS uid))                                       | (id = ( SELECT auth.uid() AS uid))
(2 rows)
~~~

خمس أسئلة، وكل واحد بيحدد الخطوة الجاية:

1. **الإيميل موجود؟** لأ، فمنى محتاجة حساب. لو موجود: ارفعه وخلاص.
2. **الـ profile بيتعمل إزاي؟** من trigger، فمش هنعمله بإيدينا. لو خانة [[role]] فاضية قدام حد، يبقى حسابه أقدم من الـ trigger.
3. **الصلاحية بتتقري منين؟** من [[profiles.role]]. لو كانت من مكان تاني، تعديل الجدول مكانش هيعمل حاجة.
4. **مين معاه UPDATE؟** [[authenticated]] معاه الجدول كله. افتكر دي.
5. **الـ policy بتقول إيه؟** «عدّل الصف بتاعك». أي عمود؟ مقالتش.

---

## ٢. الحساب من باب التسجيل

منى تسجّل بنفسها من الموقع، وده الأحسن: هي بس اللي تعرف كلمة السر. أو من لوحة Supabase: Authentication ثم Users ثم Add user. أو من سيرفر بـ [[auth.admin.createUser()]] (الاتنين دول من الوثائق). في المعمل:

~~~bash
ID=$(docker exec -i q-lab-pg psql -U postgres -At -c "select lab_signup('mona@example.test', '{\"full_name\":\"Mona\"}')")
echo "$ID"
~~~

الـ id ده هو اللي هنشتغل بيه. الإيميل بيتكتب غلط، والـ id بيتنسخ.

**ليه مش [[INSERT]] في [[auth.users]]؟** جرّبناه:

~~~sql half.sql
insert into auth.users (email, encrypted_password, email_confirmed_at) values ('nour@example.test', 'typed-by-hand', now());
select u.email, u.email_confirmed_at is not null as confirmed from auth.users u
where not exists (select 1 from auth.identities i where i.user_id = u.id);
delete from auth.users where email = 'nour@example.test';
~~~

~~~text
       email       | confirmed 
-------------------+-----------
 nour@example.test | t
(1 row)
~~~

الحساب شكله كامل و «متأكد»، ومالوش صف في [[identities]]، يعني Supabase معندوش طريقة دخول مسجّلة ليه. ده غير إن كلمة السر بقت في سجل الـ queries. الـ schema دي ملك Supabase وممكن تتغيّر من غير ما يقولك.

---

## ٣. الرفع: أمر واحد، والناتج هو الدليل

~~~sql promote.sql
-- psql -v id=… -v email=… -f promote.sql
with c as (
  update auth.users set email_confirmed_at = coalesce(email_confirmed_at, now())
  where id = :'id' and email = :'email' returning id
), p as (
  update public.profiles set role = 'admin'
  where id in (select id from c) returning id, role
)
select u.email, p.role, count(i.id) as logins
from p join auth.users u using (id) left join auth.identities i on i.user_id = p.id group by u.email, p.role;
~~~

- **[[where id = … and email = …]]:** الاتنين لازم يتفقوا. نسخت id غلط؟ مفيش حاجة هتحصل.
- **[[where id in (select id from c)]]:** الرفع بياخد اللي اتأكد في السطر اللي فوقه بس.
- **[[coalesce]]:** لو أكّدت إيميلها قبلك، التاريخ الأصلي بيفضل.
- **أمر واحد:** يا الاتنين يحصلوا يا ولا واحد.

~~~text الإيميل فيه حرف غلط
 email | role | logins 
-------+------+--------
(0 rows)
~~~

~~~text مظبوط
       email       | role  | logins 
-------------------+-------+--------
 mona@example.test | admin |      1
(1 row)
~~~

**صفر صفوف = وقّف واقرا.** ولو الـ profile مش موجود أصلًا هتشوف صفر برضه مع إن الإيميل اتأكد، عشان كده السؤال ٢ جه الأول. في الـ SQL Editor بتاع Supabase مفيش [[:'id']]، فاكتب القيم مكانها بين علامتين.

والتأكيد الأخير مش من القاعدة: منى تدخل من صفحة الدخول الحقيقية وتفتح [[/admin]].

---

## ٤. هاجم: مين كمان يقدر؟

كريم عميل عادي. هنلبس صلاحيته ونجرّب نفس التعديل:

~~~sql attack.sql
select id as karim from auth.users where email = 'karim@example.test' \gset
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', :'karim', true) \g /dev/null
select role as before, (select count(*) from orders) as orders from profiles;
update profiles set role = 'admin' where id = auth.uid() returning full_name, role;
select count(*) as profiles_he_sees from profiles;
rollback;
~~~

~~~text
 before | orders 
--------+--------
 member |      1
(1 row)

 full_name | role  
-----------+-------
 Karim     | admin
(1 row)

 profiles_he_sees 
------------------
                3
(1 row)
~~~

**كريم بقى أدمن**، وشاف بيانات الكل. من المتصفح ده سطر في الـ Console: [[supabase.from('profiles').update({ role: 'admin' }).eq('id', myId)]]، بالمفتاح العلني اللي في الصفحة.

الـ policy شغالة زي ما اتكتبت: «عدّل صفك». والـ [[role]] عمود في صفه. الـ RLS بيختار **صفوف**، والأعمدة شغلة الـ [[GRANT]]:

~~~sql close.sql
revoke all on profiles from anon, authenticated;
grant select, update (full_name) on profiles to authenticated;
~~~

~~~text نفس الهجوم بعد القفل
 before | orders 
--------+--------
 member |      1
(1 row)

ERROR:  permission denied for table profiles
ERROR:  current transaction is aborted, commands ignored until end of transaction block
~~~

الـ [[select]] لسه شغال، والـ [[update]] اترفض. والسطر الأخير مش مشكلة تانية: لما أمر يقع جوه [[begin]]، Postgres بيتجاهل كل اللي بعده لحد الـ [[rollback]].

وعشان القفل ميكسرش الموقع، جرّبنا تعديل الاسم، وزائر من غير حساب:

~~~sql name.sql
select id as karim from auth.users where email = 'karim@example.test' \gset
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', :'karim', true) \g /dev/null
update profiles set full_name = 'Karim A.' where id = auth.uid() returning full_name, role;
rollback;
begin;
set local role anon;
select * from profiles;
rollback;
~~~

~~~text
 full_name |  role  
-----------+--------
 Karim A.  | member
(1 row)

ERROR:  permission denied for table profiles
~~~

وبعد ما اتقفل، **راجع مين أدمن دلوقتي**: لو حد استغلها قبلك، القفل مبيشيلوش.

~~~sql
select u.email, p.role from profiles p join auth.users u using (id) where p.role = 'admin';
~~~

~~~text
       email       | role  
-------------------+-------
 mona@example.test | admin
(1 row)
~~~

(وثائق Supabase بتفضّل حل تاني للمشاريع الجديدة: الأدوار في جدول لوحدها، والأعضاء مالهمش عليه أي صلاحية كتابة. نفس الفكرة، ومش هتنسى عمود. ومع صلاحيات الأعمدة خد بالك: عمود جديد مش بيتعدّل غير لما تزوّده في الـ grant.)

## نضّف، بعد ما تخلّص التمارين

~~~bash
docker stop q-lab-pg
~~~

وامسح أي سكربت اتعمل للمهمة وفيه كلمة سر، و [[grep -rlF "كلمة السر" .]] في فولدر المشروع: الملفات اللي git متجاهلها بتتنسي.`,
          lines: [
            R`قراية بس: مين موجود، والـ profile بييجي منين، ومين معاه يعدّل.`,
            R`أكّد وارفع حساب واحد بالـ id والإيميل. الناتج لازم صف واحد.`,
            R`نفس التعديل بصلاحية عميل عادي. لازم يترفض.`,
            R`العميل يعدّل اسمه بس، وباقي الأعمدة مقفولة.`,
          ],
          sol: R`لو [[authenticated]] قدامه [[UPDATE]] وعندك policy تعديل «صفك»، يبقى أي عمود في الصف بيتعدّل من المتصفح: الدور، الرصيد، [[is_vip]]، تاريخ الاشتراك. القفل: [[revoke update]] وبعدها [[grant update (الأعمدة المسموحة)]].

اتجرّب على postgres:18 في Docker. الـ schema [[auth]] هنا تقليد فيه اللي الدرس محتاجه بس. إنشاء الحساب من اللوحة و [[createUser]] من وثائق Supabase من غير تشغيل.`,
          practice: [
            { lvl: 'سريع', t: R`**الدور من التسجيل:** زميلك خلّى الـ trigger يقرا الدور من بيانات التسجيل عشان «الموظفين يسجّلوا بدورهم»:

~~~sql
values (new.id, new.raw_user_meta_data ->> 'full_name', coalesce(new.raw_user_meta_data ->> 'role', 'member'));
~~~

مين بيكتب [[raw_user_meta_data]]؟ اثبت المشكلة بتسجيل واحد.`, done: R`حساب جديد غريب طلع [[admin]]، وبالـ trigger بتاعنا طلع [[member]].`, sol: R`~~~sql meta.sql
begin;
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data ->> 'full_name', coalesce(new.raw_user_meta_data ->> 'role', 'member'));
  return new;
end $$;
select lab_signup('stranger@example.test', '{"full_name":"X","role":"admin"}') \g /dev/null
select full_name, role from profiles where full_name = 'X';
rollback;
select lab_signup('stranger@example.test', '{"full_name":"X","role":"admin"}') \g /dev/null
select full_name, role from profiles where full_name = 'X';
delete from auth.users where email = 'stranger@example.test';
~~~

~~~text
 full_name | role  
-----------+-------
 X         | admin
(1 row)

 full_name |  role  
-----------+--------
 X         | member
(1 row)
~~~

اللي بيكتبها هو **اللي بيسجّل**: دي الـ [[data]] في [[signUp({ options: { data: { role: "admin" } } })]]. الجدول الأول بالـ trigger بتاع الزميل، والتاني بتاعنا.

وقفل الأعمدة مش بينقذك هنا: الـ trigger [[security definer]]، بيكتب بصلاحية صاحبه. وثائق Supabase بتقول متستعملش [[user_metadata]] في أي قرار صلاحيات. اللي العضو ميقدرش يكتبه هو [[app_metadata]].` },
            { lvl: 'تطبيق', t: R`**شاشة المدير محتاجة تغيّر الأدوار:** بعد القفل، منى نفسها (وهي أدمن) مش قادرة ترفع حد من لوحة الموقع، لأنها [[authenticated]] زي كريم. اكتب دالة [[set_role(p_id, p_role)]] تشتغل للأدمن بس، وجرّبها بـ ٣ أشخاص: منى، كريم، وزائر من غير حساب.`, done: R`منى بترفع هدى، وكريم والزائر بيترفضوا، وكل واحد برسالته.`, sol: R`~~~sql set-role.sql
create function public.set_role(p_id uuid, p_role text) returns text language plpgsql security definer set search_path = '' as $$
begin
  if public.is_admin() is not true then raise exception 'admins only'; end if;
  update public.profiles set role = p_role where id = p_id;
  return case when found then p_role else 'no such member' end;
end $$;
revoke execute on function public.set_role(uuid, text) from public, anon;
grant execute on function public.set_role(uuid, text) to authenticated;

select id as hoda from profiles where full_name = 'Hoda' \gset
select id as mona from profiles where full_name = 'Mona' \gset
select id as karim from profiles where full_name = 'Karim' \gset
\set VERBOSITY terse
\pset tuples_only on
set role authenticated;
select set_config('request.jwt.claim.sub', :'mona', false) \g /dev/null
\echo Mona
select set_role(:'hoda', 'admin');
select set_role(:'hoda', 'owner');
\echo Karim
select set_config('request.jwt.claim.sub', :'karim', false) \g /dev/null
select set_role(:'karim', 'admin');
\echo visitor
set role anon;
select set_role(:'karim', 'admin');
~~~

~~~text
Mona
 admin

ERROR:  new row for relation "profiles" violates check constraint "profiles_role_check"
Karim
ERROR:  admins only
visitor
ERROR:  permission denied for function set_role
~~~

- **[[security definer]]** بتديها صلاحية صاحبها، فالفحص **جواها** هو الحارس الوحيد. من غيره تبقى فتحت الباب أوسع من الأول.
- **[[is not true]]** بدل [[not is_admin()]]: لو الدالة رجّعت [[null]] لأي سبب، [[not null]] بـ [[null]] والـ [[if]] بيعدّيها.
- **[[revoke … from public, anon]]:** أي دالة جديدة بتتولد مسموحة للكل. الزائر بيترفض من الباب، قبل ما الكود يشتغل.
- الدور الغلط بيمسكه الـ [[check]] اللي على العمود.` },
            { lvl: 'تحدي', t: R`**شيل أدمن من غير ما تسيب الموقع فاضي:** اكتب [[remove_admin(p_id)]] بترفض تشيل آخر أدمن. وبعدين هاجمها: أدمنين اتنين، وكل واحد بيتشال من ترمنال في نفس اللحظة.`, done: R`واحد بيتشال والتاني [[refused: last admin]]، وباقي أدمن واحد.`, sol: R`~~~sql remove.sql
create or replace function public.remove_admin(p_id uuid) returns text language plpgsql set search_path = '' as $$
begin
  perform 1 from public.profiles where role = 'admin' order by id for update;       -- everyone who removes an admin waits here
  if not exists (select 1 from public.profiles where role = 'admin' and id <> p_id) then return 'refused: last admin'; end if;
  update public.profiles set role = 'member' where id = p_id and role = 'admin';
  return case when found then 'removed' else 'was not an admin' end;
end $$;
revoke execute on function public.remove_admin(uuid) from public, anon, authenticated;
~~~

شغّلها، وبعدين الهجوم. [[race.sh]] بيعمل نسخة تانية من الدالة من غير سطر القفل ([[remove_naive]])، ويجرّب الاتنين: يخلّي هدى ومنى أدمن، ويشيلهم من ترمنالين مع بعض.

~~~bash race.sh
# race.sh: two admins removed at the same moment, without the lock and with it
q() { docker exec -i q-lab-pg psql -U postgres -qAt "$@"; }
sed 's/remove_admin/remove_naive/; /perform 1/d' remove.sql | q        # the same function without its lock line
for f in remove_naive remove_admin; do
  echo "== $f"
  q -c "update profiles set role = 'admin' where full_name in ('Hoda', 'Mona')"
  for who in Hoda Mona; do
    q -c "begin; select '$who: ' || $f((select id from profiles where full_name = '$who')); select pg_sleep(1); commit" | grep . &
  done; wait
  q -c "select 'admins left: ' || count(*) from profiles where role = 'admin'"
done
~~~

~~~bash
docker exec -i q-lab-pg psql -U postgres -q < remove.sql
bash race.sh
~~~

~~~text
== remove_naive
Hoda: removed
Mona: removed
admins left: 0
== remove_admin
Hoda: removed
Mona: refused: last admin
admins left: 1
~~~

**مين اللي اتشال ومين اترفض؟ دي بالصدفة:** الاتنين بيتسابقوا على القفل، واللي وصل الأول هو اللي بيتشال. شغّلناها ٤ مرات: ٣ مرات هدى سبقت، ومرة منى. وترتيب السطرين ممكن يتبدّل عندك. اللي لازم يفضل ثابت: واحد [[removed]]، وواحد [[refused]]، و [[admins left: 1]].

- **[[sed '…; /perform 1/d']]:** بيبدّل اسم الدالة ويمسح سطر القفل، فالفرق بين الاتنين سطر واحد بالظبط.
- **[[select pg_sleep(1)]] جوه الـ transaction:** بيسيب الأول ماسك القفل ثانية، فالتاني يوصل وهو لسه ماسكه.
- **[[&]] و [[wait]]:** شغّل الاتنين مع بعض، واستنى لحد ما يخلصوا.

من غير القفل الاتنين بيعدّوا لنفس اللحظة، وكل واحد شايف التاني لسه أدمن، فبيتشالوا الاتنين. سطر [[perform 1 … for update]] بيمسك صفوف الأدمنز، والتاني بيستنى لحد ما الأول يخلّص، وبعدين **يعدّ من جديد**. و [[order by id]] عشان الاتنين يمسكوا الصفوف بنفس الترتيب وميقفلوش على بعض.

و [[revoke execute]] في الآخر: دي مالهاش فحص أدمن جواها، فمتتندهش من المتصفح أصلًا.

~~~text عضو عادي بيجرّبها
ERROR:  permission denied for function remove_admin
~~~

**وفاضل باب تاني.** [[set_role]] بتاعة التمرين اللي فات بتقبل [[member]]، ومفيهاش سؤال «ده آخر أدمن؟». جرّبناها: منى وهي الأدمن الوحيدة نادت [[set_role(منى, 'member')]]، والموقع بقى فيه صفر أدمن. الحل إن النزول ليه طريق واحد:

~~~sql set-role-2.sql
create or replace function public.set_role(p_id uuid, p_role text) returns text language plpgsql security definer set search_path = '' as $$
begin
  if public.is_admin() is not true then raise exception 'admins only'; end if;
  if p_role = 'member' then return public.remove_admin(p_id); end if;       -- one door out, with one guard on it
  update public.profiles set role = p_role where id = p_id;
  return case when found then p_role else 'no such member' end;
end $$;

update profiles set role = case when full_name = 'Mona' then 'admin' else 'member' end;
select id as mona from profiles where full_name = 'Mona' \gset
select id as hoda from profiles where full_name = 'Hoda' \gset
\pset tuples_only on
set role authenticated;
select set_config('request.jwt.claim.sub', :'mona', false) \g /dev/null
select set_role(:'mona', 'member');
select set_role(:'hoda', 'admin');
select set_role(:'mona', 'member');
~~~

~~~text
 refused: last admin

 admin

 removed

~~~

منى لوحدها: مرفوض. رفعت هدى، وبعدها نزلت هي عادي. و [[remove_admin]] مقفولة على المتصفح، بس [[set_role]] بتقدر تناديها لأنها [[security definer]]: بتشتغل بصلاحية صاحبها.

**الغلط الشائع:** تحط الحراسة في الدالة الجديدة وتنسى إن فيه دالة أقدم بتعمل نفس الحاجة. دوّر على كل مكان بيكتب في [[role]]: [[select proname from pg_proc where prosrc ilike '%set role =%']].` },
          ],
          ref: [
            { t: "Supabase: User Management", url: "https://supabase.com/docs/guides/auth/managing-user-data" },
            { t: "Supabase: Users", url: "https://supabase.com/docs/guides/auth/users" },
            { t: "Supabase: Column Level Security", url: "https://supabase.com/docs/guides/database/postgres/column-level-security" },
            { t: "Supabase: auth.admin.createUser", url: "https://supabase.com/docs/reference/javascript/auth-admin-createuser" },
            { t: "PostgreSQL: WITH Queries", url: "https://www.postgresql.org/docs/current/queries-with.html" },
          ],
        },
{
          cmd: "حفظ تقدّم كل مستخدم: الجدول والدمج",
          title: "جدول بيتكتب فيه من المتصفح مباشرة: grant و RLS وحد للطول وحد للعدد، كلهم متجرّبين في Postgres جوه Node من غير Docker. وبعدها السؤال الأصعب: بيانات الجهاز وبيانات الحساب مختلفين، مين يكسب؟",
          pre: [{ to: "data/policies و auth.uid()", why: R`السياسات الأربعة متشرحة هناك حتة حتة. هنا بنستخدمها` }, { to: "data/دخول بـ Google من صفحة static", why: R`المستخدم دخل ومعاه توكن. هنا هنحفظله حاجة` }, { to: "data/CREATE TRIGGER", why: R`هنعمل اتنين` }],
          learn: R`تكتب جدول يستحمل إن أي حد معاه المفتاح العام يبعتله أي حاجة، وتختبر الحماية نفسها في ثواني بـ PGlite، وتكتب دالة دمج واضحة لتلات حالات: أول ربط، ونفس الحساب، وحساب تاني على نفس الجهاز.`,
          out: R`٥ اختبارات حماية و ٦ اختبارات دمج، كلهم ناجحين، ونسخ مكسورة بالقصد بتوقّعهم. وعلى الـ API الحقيقي: [[401 permission denied]] لغير الداخل، و [[403 new row violates row-level security policy]] لمحاولة الكتابة باسم حد تاني.`,
          desc: R`الصفحة static، فالمتصفح بيكتب في القاعدة مباشرة عن طريق الـ Data API بالمفتاح العام. يعني أي حد يفتح DevTools يقدر يبعت أي طلب. مفيش كود سيرفر بتاعك في النص يقول «لأ»، فالقاعدة نفسها لازم تقولها.
1. **أربع أقفال:** [[grant]] (مين يلمس الجدول أصلًا)، و RLS (أنهي صفوف)، و [[check]] (شكل القيمة)، و trigger (كام صف).
2. **التجربة من غير Docker:** PGlite هو Postgres حقيقي في npm package. [[auth.uid()]] بتتعمل بإيدنا، والاختبار بيشتغل بدور [[authenticated]] زي الـ API.
3. **فخ:** الـ trigger بتاع الحد بيمنع كمان **تعديل** صف موجود لو بتبعت upsert والقايمة مليانة.
4. **الدمج:** نفس الشخص عنده بيانات على الموبايل وعلى اللاب. القاعدة بتتغيّر حسب سؤال واحد: الجهاز ده اتربط بالحساب ده قبل كده؟`,
          example: R`npm init -y && npm pkg set type=module
npm install @electric-sql/pglite
node --test rls.test.mjs
node --test merge.test.mjs
docker compose exec -T db psql -U postgres -v ON_ERROR_STOP=1 < schema.sql
docker compose exec -T db psql -U postgres -c "notify pgrst, 'reload schema'"`,
          lines: [
            R`مشروع npm فاضي، و [[type=module]] عشان [[import]] تشتغل في ملفات [[.js]].`,
            R`Postgres كامل في package واحدة (حوالي ٢٧ ميجا). بيشتغل جوه بروسيس Node، من غير سيرفر ولا بورت.`,
            R`اختبارات الحماية. كل اختبار بيعمل قاعدة جديدة في الذاكرة.`,
            R`اختبارات الدمج: دالة عادية من غير قاعدة خالص.`,
            R`بيشغّل نفس الملف على قاعدة المعمل بتاع الدرس اللي فات. [[-T]] عشان الـ [[<]] يوصل، و [[ON_ERROR_STOP=1]] يقف عند أول غلطة.`,
            R`بيقول للـ Data API «الجداول اتغيّرت، اقراها تاني». من غيرها ممكن تفضل تشوف [[PGRST205]] شوية.`,
          ],
          try: R`انسخ [[schema.sql]] و [[rls.test.mjs]]، وشغّلهم. وبعدين بوّظ سطر في الـ schema (شيل سطر [[if exists]] من الـ trigger، أو خلّي سياسة الـ update فيها [[with check (true)]]) وشوف أنهي اختبار بيقع.`,
          teach: R`## ١. الجدول

الموقع بيحفظ «وصلت لصفحة كام في كل كتاب». صف لكل كتاب لكل قارئ:

~~~sql schema.sql
create table reading_log (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  book       text not null check (length(book) between 1 and 80),
  page       text not null check (length(page) <= 200),
  updated_at timestamptz not null default now(),
  primary key (user_id, book)
);

revoke all on reading_log from anon, authenticated;
grant select, insert, update, delete on reading_log to authenticated;

alter table reading_log enable row level security;
create policy "read own"   on reading_log for select to authenticated using (user_id = (select auth.uid()));
create policy "add own"    on reading_log for insert to authenticated with check (user_id = (select auth.uid()));
create policy "change own" on reading_log for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "delete own" on reading_log for delete to authenticated using (user_id = (select auth.uid()));

create function reading_log_stamp() returns trigger language plpgsql as $$
begin
  new.updated_at := now();                       -- the server's clock, whatever the page sent
  return new;
end $$;
create trigger stamp before insert or update on reading_log for each row execute function reading_log_stamp();

create function reading_log_limit() returns trigger language plpgsql as $$
begin
  if exists (select 1 from reading_log where user_id = new.user_id and book = new.book) then return new; end if;   -- an upsert of a row we already have
  if (select count(*) from reading_log where user_id = new.user_id) >= tg_argv[0]::int then
    raise exception 'reading_log: too many books for one reader' using errcode = 'check_violation';
  end if;
  return new;
end $$;
create trigger max_rows before insert on reading_log for each row execute function reading_log_limit(300);
~~~

| القفل | السطر | بيوقّف إيه |
|---|---|---|
| [[grant]] / [[revoke]] | [[revoke all … from anon]] | اللي مش داخل مبيلمسش الجدول أصلًا، حتى لو نسيت سياسة |
| RLS | ٤ سياسات | قارئ يشوف أو يكتب صفوف غيره |
| [[check]] | [[length(page) <= 200]] | حد يحط ملف ميجا في خانة رقم صفحة |
| trigger | [[max_rows]] | حد يكتب مليون صف ويملا القاعدة |
| trigger | [[stamp]] | ساعة جهاز غلط (أو كدابة) تبقى «أحدث تعديل» |

ليه [[grant]] و RLS مع بعض؟ الاتنين بيتفحصوا، والاتنين لازم يعدّوا. الـ [[grant]] لوحده بيدّي الجدول كله، و RLS لوحده على جدول من غير grant بيرد [[permission denied]] حتى لصاحب الصف. وبتتكتب صريحة لأن الافتراضي بيختلف بين مشروع Supabase والتاني: فيه مشاريع بتدّي الأدوار دي صلاحيات تلقائي على كل جدول جديد.

[[tg_argv[0]]] في الـ trigger: القيمة اللي بين القوسين في [[create trigger … reading_log_limit(300)]]. الحد برّه الدالة، فالاختبار يقدر يستخدم ٣ بدل ٣٠٠.

## ٢. جرّب الحماية من غير Docker

PGlite مفيهوش الحاجات اللي Supabase بيعملها قبلك: الدورين، وجدول [[auth.users]]، ودالة [[auth.uid()]]. بنعملهم في أول كل اختبار:

~~~js rls.test.mjs
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
import { PGlite } from "@electric-sql/pglite";
const MONA = "11111111-1111-4111-8111-111111111111", OMAR = "22222222-2222-4222-8222-222222222222";

// what Supabase already has before our migration runs
const SUPABASE = $__bt
  create role anon nologin; create role authenticated nologin;
  create schema auth; grant usage on schema auth, public to anon, authenticated;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable as
    $$ select (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')::uuid $$;
  grant execute on function auth.uid() to anon, authenticated;
  insert into auth.users values ('$__{MONA}'), ('$__{OMAR}');$__bt;

async function fresh(limit = 300) {
  const db = new PGlite();                                              // a new Postgres in memory for every test
  await db.exec(SUPABASE);
  await db.exec(fs.readFileSync("schema.sql", "utf8").replace("reading_log_limit(300)", $__btreading_log_limit($__{limit})$__bt));
  // run one statement the way the Data API does: a role and a token, inside a transaction
  const as = (sub, sql, params) => db.transaction(async tx => {
    await tx.exec($__btset local role $__{sub ? "authenticated" : "anon"}$__bt);
    await tx.query("select set_config('request.jwt.claims', $1, true)", [sub ? JSON.stringify({ sub }) : ""]);
    return tx.query(sql, params);
  });
  return { db, as };
}
const add = (as, who, book, page = "1") => as(who, "insert into reading_log (book, page) values ($1, $2)", [book, page]);

test("each reader sees and adds only their own rows", async () => {
  const { as } = await fresh();
  await add(as, MONA, "Sea"); await add(as, OMAR, "Desert");
  assert.deepEqual((await as(MONA, "select book from reading_log")).rows, [{ book: "Sea" }]);
  await assert.rejects(as(MONA, "insert into reading_log (user_id, book, page) values ($1, 'x', '1')", [OMAR]), /new row violates row-level security policy for table "reading_log"/);
});
test("a row cannot be moved to another reader, or changed by them", async () => {
  const { as } = await fresh();
  await add(as, MONA, "Sea");
  await assert.rejects(as(MONA, "update reading_log set user_id = $1", [OMAR]), /row-level security/);
  assert.equal((await as(OMAR, "update reading_log set page = 'hacked'")).affectedRows, 0);
});
test("someone who is not signed in gets an error, not an empty list", async () => {
  const { as } = await fresh();
  await assert.rejects(as(null, "select * from reading_log"), /permission denied for table reading_log/);
});
test("long values and too many rows are refused, an upsert at the limit is not", async () => {
  const { as } = await fresh(3);
  await assert.rejects(add(as, MONA, "Sea", "9".repeat(201)), /violates check constraint "reading_log_page_check"/);
  for (const b of ["a", "b", "c"]) await add(as, MONA, b);
  await assert.rejects(add(as, MONA, "d"), /too many books for one reader/);
  await as(MONA, "insert into reading_log (book, page) values ('b', '42') on conflict (user_id, book) do update set page = excluded.page");
  assert.equal((await as(MONA, "select page from reading_log where book = 'b'")).rows[0].page, "42");
  await add(as, OMAR, "a");                                             // the limit is per reader
});
test("the server decides updated_at", async () => {
  const { as } = await fresh();
  await as(MONA, "insert into reading_log (book, page, updated_at) values ('Sea', '1', '2099-01-01')");
  const { rows } = await as(MONA, "select updated_at < now() + interval '1 minute' as ok from reading_log");
  assert.equal(rows[0].ok, true);
});
~~~

- **[[as(sub, sql)]]** قلب الملف: بتعمل اللي الـ Data API بيعمله مع كل طلب. transaction، ودور، والتوكن في إعداد [[request.jwt.claims]]. من غيرها هتجرّب كـ صاحب القاعدة، وصاحب القاعدة بيعدّي RLS، فكل اختباراتك هتنجح وهي مش بتختبر حاجة.
- **التلات أشكال للرفض مختلفين:** insert غلط = error، و update على صفوف حد تاني = صفر صفوف من غير error ([[affectedRows]])، و anon = [[permission denied]].
- **[[fresh(3)]]:** نفس الملف بحد ٣ بدل ٣٠٠.

~~~text node --test rls.test.mjs
✔ each reader sees and adds only their own rows
✔ a row cannot be moved to another reader, or changed by them
✔ someone who is not signed in gets an error, not an empty list
✔ long values and too many rows are refused, an upsert at the limit is not
✔ the server decides updated_at
~~~

### اثبت إن الاختبارات بتمسك

| التخريب | اللي وقع |
|---|---|
| [[with check (true)]] في سياسة الـ update | [[a row cannot be moved…]]: [[Missing expected rejection]] |
| شيل سطر [[if exists …]] من الـ trigger | [[… an upsert at the limit is not]]: [[too many books for one reader]] |
| شيل [[with check]] من سياسة الـ update خالص | **ولا حاجة وقعت** |

التالتة مش عيب في الاختبار: لو [[with check]] مش مكتوبة في سياسة update، Postgres بيستخدم شرط الـ [[using]] للصف الجديد. فالحماية لسه موجودة. الخطر في [[(true)]] مش في النسيان.

## ٣. فخ الـ upsert والحد

الصفحة بتبعت «احفظ الصفحة ٤٢ لكتاب b» كـ upsert: لو الصف موجود عدّله، ولو لأ ضيفه. وفي Postgres:

~~~sql
insert into reading_log (book, page) values ('b', '42')
on conflict (user_id, book) do update set page = excluded.page;
~~~

الـ trigger [[before insert]] بيشتغل **قبل** ما Postgres يعرف إن فيه تعارض. فقارئ وصل للحد وعايز يحدّث كتاب موجود عنده بياخد «عندك كتب كتير»، ومن ساعتها تقدّمه مبيتحفظش. ده بيحصل لأكتر ناس بتستخدم الموقع بس، وعمره ما هيبان عندك. الحل السطر [[if exists (…) then return new]]: لو الكتاب موجود أصلًا، ده تعديل مش زيادة.

## ٤. على الـ API الحقيقي

لو معمل الدرس اللي فات شغال (فولدر فيه [[compose.yaml]])، حط [[schema.sql]] جنبه وشغّل آخر سطرين من المثال. على PowerShell 5.1 و 7 مفيش [[<]]: استخدم [[Get-Content schema.sql -Raw | docker compose exec -T db psql -U postgres -v ON_ERROR_STOP=1]].

~~~bash rest.sh
B=http://localhost:8800/auth/v1; R=http://localhost:8800/rest/v1/reading_log; K="apikey: lab-publishable-key"; J="content-type: application/json"
b64url() { openssl base64 -A | tr '+/' '-_' | tr -d '='; }
v=$(openssl rand 32 | b64url); c=$(printf %s "$v" | openssl dgst -sha256 -binary | b64url)
back=$(curl -s -o /dev/null -L --max-redirs 3 -w '%{url_effective}' "$B/authorize?provider=keycloak&redirect_to=http://localhost:5500/&code_challenge=$c&code_challenge_method=s256")
T="authorization: Bearer $(curl -s -H "$K" -H "$J" "$B/token?grant_type=pkce" -d "{\"auth_code\":\"$__{back##*code=}\",\"code_verifier\":\"$v\"}" | sed 's/.*"access_token":"\([^"]*\)".*/\1/')"
echo "not signed in:"; curl -s -w ' HTTP %{http_code}\n' -H "$K" "$R?select=book"
echo "save two books:"; curl -s -w 'HTTP %{http_code}\n' -H "$K" -H "$T" -H "$J" -H 'Prefer: resolution=merge-duplicates' "$R" -d '[{"book":"Sea","page":"12"},{"book":"Hills","page":"7"}]'
echo "save one again:"; curl -s -w 'HTTP %{http_code}\n' -H "$K" -H "$T" -H "$J" -H 'Prefer: resolution=merge-duplicates' "$R" -d '[{"book":"Sea","page":"40"}]'
echo "read:"; curl -s -H "$K" -H "$T" "$R?select=book,page&order=book"; echo
echo "as someone else:"; curl -s -w ' HTTP %{http_code}\n' -H "$K" -H "$T" -H "$J" "$R" -d '[{"user_id":"22222222-2222-4222-8222-222222222222","book":"x","page":"1"}]'
~~~

~~~text bash rest.sh
not signed in:
{"code":"42501","details":null,"hint":null,"message":"permission denied for table reading_log"} HTTP 401
save two books:
HTTP 201
save one again:
HTTP 200
read:
[{"book":"Hills","page":"7"}, 
 {"book":"Sea","page":"40"}]
as someone else:
{"code":"42501","details":null,"hint":null,"message":"new row violates row-level security policy for table \"reading_log\""} HTTP 403
~~~

- [[Prefer: resolution=merge-duplicates]]: ده اللي بيخلّي الـ POST يبقى upsert على الـ primary key.
- مبعتناش [[user_id]] خالص: [[default auth.uid()]] بيملاه من التوكن.
- نفس رسايل PGlite بالحرف. الاختبار السريع كان بيقول الحقيقة.

## ٥. الدمج: مين يكسب؟

المستخدم كان بيقرا من غير حساب (البيانات في [[localStorage]])، وبعدين دخل. أو دخل من جهاز تاني. الإغراء: «الأحدث يكسب». بس الأحدث بأنهي ساعة؟ وكتاب اتمسح على الموبايل، هيرجع من اللاب؟

السؤال اللي بيحل: **الجهاز ده اتربط قبل كده؟ وبمين؟** عشان كده بنحفظ جنب البيانات [[owner]] (رقم آخر حساب)، وجنب كل كتاب [[unsent]] (اتغيّر هنا ولسه ماتبعتش):

~~~js merge.js
// local:  { book: { page, unsent } }   what this device has. unsent: changed here and not saved to the account yet
// remote: { book: page }               what the account has
// owner:  the user id this device was last linked to, or null
export function merge(local, remote, owner, uid) {
  if (owner && owner !== uid) return { ask: true };                     // someone else's data is on this device
  const linked = owner === uid, items = {}, send = {};
  for (const [book, page] of Object.entries(remote)) items[book] = { page, unsent: false };
  for (const [book, mine] of Object.entries(local)) {
    if (linked && !mine.unsent) continue;                               // already saved once: the account is newer or equal
    items[book] = { page: mine.page, unsent: remote[book] !== mine.page };   // still unsent until the save succeeds
    if (remote[book] !== mine.page) send[book] = mine.page;
  }
  return { items, send };
}
~~~

| الحالة | القاعدة | ليه |
|---|---|---|
| أول ربط ([[owner]] فاضي) | الاتنين مع بعض، والجهاز بيكسب في التعارض | المستخدم لسه عامل الشغل ده قدامه. ضياعه أسوأ من رقم قديم |
| نفس الحساب | الحساب بيكسب، إلا اللي [[unsent]] | أي حاجة اتبعتت قبل كده الحساب عنده أحدث منها. واللي ماتبعتش محدش يعرفها غير الجهاز |
| حساب تاني | اسأل، ومتلمسش حاجة | جهاز العيلة: دمج تلقائي = تقدّم أختك دخل في حسابك |

~~~js merge.test.mjs
import test from "node:test"; import assert from "node:assert/strict"; import { merge } from "./merge.js";
const at = (page, unsent = false) => ({ page, unsent });
const pages = r => Object.fromEntries(Object.entries(r.items).map(([b, x]) => [b, x.page]));

test("first link: both sides are kept, this device wins a clash", () => {
  const r = merge({ Sea: at("40"), Hills: at("7") }, { Sea: "12", Desert: "90" }, null, "mona");
  assert.deepEqual(pages(r), { Sea: "40", Desert: "90", Hills: "7" });
  assert.deepEqual(r.send, { Sea: "40", Hills: "7" });
});
test("same account: the account wins, except what is still unsent here", () => {
  const r = merge({ Sea: at("12"), Hills: at("9", true) }, { Sea: "55", Hills: "7" }, "mona", "mona");
  assert.deepEqual(pages(r), { Sea: "55", Hills: "9" });
  assert.deepEqual(r.send, { Hills: "9" });
});
test("same account: a book deleted on another device stays deleted", () => {
  const r = merge({ Sea: at("12") }, {}, "mona", "mona");
  assert.deepEqual(pages(r), {}); assert.deepEqual(r.send, {});
});
test("a save that failed is sent again on the next visit", () => {
  const first = merge({ Sea: at("40", true) }, { Sea: "12" }, "mona", "mona");
  const next = merge(first.items, { Sea: "12" }, "mona", "mona");         // the request never arrived
  assert.deepEqual(next.send, { Sea: "40" });
});
test("another account on this device: ask, touch nothing", () => {
  assert.deepEqual(merge({ Sea: at("12") }, { Desert: "90" }, "mona", "omar"), { ask: true });
});
test("empty device or empty account", () => {
  assert.deepEqual(pages(merge({}, { Sea: "1" }, null, "mona")), { Sea: "1" });
  assert.deepEqual(merge({ Sea: at("1") }, {}, null, "mona").send, { Sea: "1" });
});
~~~

~~~text node --test merge.test.mjs
✔ first link: both sides are kept, this device wins a clash
✔ same account: the account wins, except what is still unsent here
✔ same account: a book deleted on another device stays deleted
✔ a save that failed is sent again on the next visit
✔ another account on this device: ask, touch nothing
✔ empty device or empty account
~~~

التالت هو اللي بيبيّن فرق القاعدتين: لو استخدمت «الاتنين مع بعض» كل مرة، أي كتاب يتمسح على جهاز يرجع من التاني للأبد.

والدالة مبتبعتش حاجة ومبتحفظش حاجة: بترجّع [[items]] (اللي يتعرض ويتحفظ) و [[send]] (اللي يتبعت). فالست حالات اتجرّبوا من غير متصفح ولا سيرفر.

**إمتى [[unsent]] تبقى [[false]]؟** بعد ما الطلب يرجع بنجاح، مش قبله. لو [[merge]] رجّعتها [[false]] على طول، والنت قطع قبل ما الطلب يوصل، الزيارة الجاية هتقول «اتبعت خلاص، الحساب أحدث» والتعديل يضيع. الاختبار الرابع بيمسك دي.

## الخلاصة

| اللي ميتلخبطش | |
|---|---|
| المفتاح العام مع الكل | اللي بيحمي هو القاعدة: grant و RLS و check و trigger |
| الاختبار كـ postgres | مبيختبرش حاجة. لازم [[set local role]] |
| [[before insert]] | بيشتغل في الـ upsert كمان |
| [[updated_at]] | من السيرفر |
| الدمج | اسأل «اتربط بمين؟» قبل «مين الأحدث؟» |`,
          deep: {
            why: R`في موقع عادي السيرفر بيراجع كل طلب. هنا المتصفح بيكلّم القاعدة على طول، فأي قاعدة مش مكتوبة في القاعدة مش موجودة. والحدود (طول وعدد) بتتنسي لأنها مش «أمان» بالمعنى المشهور، بس من غيرها حساب واحد مجاني يقدر يملا القاعدة كلها.`,
            how: R`جدول بـ primary key ([[user_id]], [[book]])، و [[default auth.uid()]]، والأقفال الأربعة، واختبار PGlite بيشغّل ملف الـ migration نفسه. والدمج دالة بتاخد التلات حاجات (محلي، حساب، مين المالك) وترجّع التلاتة (اللي يتعرض، اللي يتبعت، أو «اسأل»).`,
            when: R`Supabase أو أي Data API فوق Postgres، وأي تطبيق بيشتغل offline ويتزامن بعدين. لو بياناتك فيها أكتر من شخص بيعدّل نفس الصف (مستند مشترك)، القواعد دي مش كفاية، وده موضوع تاني (CRDT أو قفل).`,
            mistakes: R`- تختبر السياسات من SQL Editor، فكله بيعدّي.
- [[with check (true)]] عشان error يروح.
- تصدّق [[updated_at]] اللي جاي من المتصفح.
- تعلّم التعديل «اتبعت» قبل ما الطلب ينجح: أول ما النت يقطع، يضيع.
- دمج «الاتنين مع بعض» كل مرة: الممسوح بيرجع.
- حساب تاني على نفس الجهاز بيتدمج في صمت.
- تعتبر العدّ في الـ trigger مضبوط ١٠٠٪: طلبين مع بعض بيعدّوا الحد (التمرين التالت).`,
          },
          sol: R`اختبارات الحماية على [[@electric-sql/pglite]] بـ Node 24 على ويندوز، ونفس [[schema.sql]] على [[postgres:18]] ورا [[postgrest:v14.1]] والتوكن من GoTrue (معمل درس الدخول). الأسامي والكتب مخترعة. [[npm install]] ممكن ياخد دقيقة أو أكتر على نت بطيء.`,
          ref: [
            { t: "PostgreSQL Docs: CREATE POLICY (USING و WITH CHECK)", url: "https://www.postgresql.org/docs/current/sql-createpolicy.html" },
            { t: "Supabase Docs: Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security" },
            { t: "Supabase Docs: Securing your API", url: "https://supabase.com/docs/guides/api/securing-your-api" },
            { t: "PGlite Docs", url: "https://pglite.dev/docs/" },
            { t: "PostgreSQL Docs: Advisory locks", url: "https://www.postgresql.org/docs/current/explicit-locking.html#ADVISORY-LOCKS" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الجهاز فيه [[Sea: 12]] (اتبعت قبل كده) و [[Hills: 9]] (لسه [[unsent]]). الحساب فيه [[Sea: 55]] و [[Hills: 7]] و [[Desert: 90]]. اكتب [[items]] و [[send]] لو: (أ) [[owner]] هو نفس الحساب، (ب) [[owner]] فاضي. وبعدين شغّل [[merge]].`, done: R`(أ) Sea=55 و Hills=9 و Desert=90، والمبعوت Hills بس. (ب) Sea=12 و Hills=9 و Desert=90، والمبعوت الاتنين.`, sol: R`~~~js guess.mjs
import { merge } from "./merge.js";
const local = { Sea: { page: "12", unsent: false }, Hills: { page: "9", unsent: true } };
const remote = { Sea: "55", Hills: "7", Desert: "90" };
for (const owner of ["mona", null]) {
  const r = merge(local, remote, owner, "mona");
  console.log("owner", owner, JSON.stringify(Object.fromEntries(Object.entries(r.items).map(([b, x]) => [b, x.page]))), "send", JSON.stringify(r.send));
}
~~~

~~~text node guess.mjs
owner mona {"Sea":"55","Hills":"9","Desert":"90"} send {"Hills":"9"}
owner null {"Sea":"12","Hills":"9","Desert":"90"} send {"Sea":"12","Hills":"9"}
~~~

نفس البيانات ونتيجتين. في (أ) الـ [[Sea: 12]] اتبعت زمان، والحساب بيقول ٥٥ لأنك كمّلت على جهاز تاني، فالحساب أصدق. في (ب) الجهاز عمره ما اتكلم مع الحساب ده، فـ [[12]] ممكن تكون شغل النهارده، ومفيش دليل يقول إنها قديمة. القاعدة هنا بتختار اللي ضرره أقل: رقم صفحة قديم بيتصلّح بضغطة.` },
            { lvl: 'تطبيق', t: R`**ابني:** المسح. لو القارئ مسح كتاب وهو offline، ورجع النت، [[merge]] هيرجّعه من الحساب. زوّد [[remove(local, book)]] و [[visible(items)]] بحيث المسح نفسه يتبعت، من غير ما تغيّر [[merge]].`, done: R`[[send]] فيه [[{"Sea":null}]]، والقارئ شايف [[Hills]] بس.`, sol: R`~~~js merge-gone.js
// page: null means "deleted here". It stays in the list until the account has heard about it
export function remove(local, book) { return { ...local, [book]: { page: null, unsent: true } }; }
export function visible(items) { return Object.entries(items).filter(([, x]) => x.page !== null).map(([book]) => book); }
~~~

~~~js gone.mjs
import { merge } from "./merge.js"; import { remove, visible } from "./merge-gone.js";
const local = remove({ Sea: { page: "12", unsent: false } }, "Sea");
const r = merge(local, { Sea: "12", Hills: "7" }, "mona", "mona");
console.log("send:", JSON.stringify(r.send)); console.log("reader sees:", visible(r.items));
console.log("plain delete:", visible(merge({}, { Sea: "12", Hills: "7" }, "mona", "mona").items));
for (const [book, page] of Object.entries(r.send)) console.log(page === null ? $__btDELETE /reading_log?book=eq.$__{encodeURIComponent(book)}$__bt : $__btPOST $__{book}=$__{page}$__bt);
~~~

~~~text node gone.mjs
send: {"Sea":null}
reader sees: [ 'Hills' ]
plain delete: [ 'Sea', 'Hills' ]
DELETE /reading_log?book=eq.Sea
~~~

المسح معلومة زي أي معلومة: لو شلت الصف من الجهاز، مبقاش فيه أثر إن حاجة حصلت، والدمج مش هيفرّق بين «اتمسح هنا» و «لسه موصلش هنا» (سطر [[plain delete]]). الاسم المشهور للعلامة دي tombstone. بعد ما الـ [[DELETE]] ينجح، شيلها من [[localStorage]].` },
            { lvl: 'تحدي', t: R`**صلّح:** الحد ٣ وقارئ عنده ٢. ابعت ٣ إضافات **في نفس اللحظة** من ٣ اتصالات وعدّ الصفوف. وبعدين صلّح الـ trigger.`, done: R`قبل: [[rows: 5 (limit 3)]]. بعد: [[rows: 3 (limit 3)]] و سطرين [[too many books]].`, sol: R`على معمل الدرس اللي فات، بـ trigger حده ٣:

~~~sql
insert into auth.users (id, email) values ('33333333-3333-4333-8333-333333333333', 'lab@example.test') on conflict do nothing;
drop trigger max_rows on reading_log;
create trigger max_rows before insert on reading_log for each row execute function reading_log_limit(3);
~~~

~~~bash race.sh
P="docker compose exec -T db psql -U postgres"
U=33333333-3333-4333-8333-333333333333
$P -q -c "delete from reading_log where user_id = '$U'" -c "insert into reading_log (user_id, book, page) values ('$U','a','1'), ('$U','b','1')"
for b in c d e; do
  $P -qc "begin; insert into reading_log (user_id, book, page) values ('$U','$b','1'); select pg_sleep(1.5); commit" 2>&1 | grep -o 'too many.*' &
done; wait
echo "rows: $($P -Atc "select count(*) from reading_log where user_id = '$U'") (limit 3)"
~~~

~~~text bash race.sh
rows: 5 (limit 3)
~~~

كل واحد عدّ قبل ما التانيين يعملوا commit، فكلهم شافوا ٢. التصليح: أول سطر في الدالة بعد [[begin]]:

~~~sql
perform pg_advisory_xact_lock(hashtextextended('reading_log:' || new.user_id, 0));   -- one writer per reader at a time
~~~

~~~text bash race.sh (بعد create or replace function)
too many books for one reader
too many books for one reader
rows: 3 (limit 3)
~~~

- القفل على رقم مشتق من القارئ، فالقرّاء مبيستنوش بعض. و [[xact]]: بيتفك لوحده مع آخر الـ transaction.
- الـ [[select count]] بعد القفل بياخد صورة جديدة من القاعدة، فبيشوف اللي اتعمله commit وهو مستني. لو العدّ كان قبل القفل، ماكانش هيفرق.
- يستاهل هنا؟ الحد ده للحماية من واحد بيملا القاعدة، و ٣٠٢ بدل ٣٠٠ مش مشكلة. يستاهل لو الحد فلوس أو أماكن محدودة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`function merge(local, remote, owner, uid) {
  if (owner && owner !== uid) return { ask: true };
  const linked = owner === uid, items = {}, send = {};
  for (const [book, page] of Object.entries(remote)) items[book] = { page, unsent: false };
  for (const [book, mine] of Object.entries(local)) {
    if (linked && !mine.unsent) continue;
    items[book] = { page: mine.page, unsent: remote[book] !== mine.page };
    if (remote[book] !== mine.page) send[book] = mine.page;
  }
  return { items, send };
}
const local = { Sea: { page: "12" }, Hills: { page: "9", unsent: true } }, remote = { Sea: "55", Hills: "7", Desert: "90" };
console.log("same:", JSON.stringify(merge(local, remote, "mona", "mona")));
console.log("first:", JSON.stringify(merge(local, remote, null, "mona")));
console.log("other:", JSON.stringify(merge(local, remote, "omar", "mona")));`, expect: [R`same: {"items":{"Sea":{"page":"55","unsent":false},"Hills":{"page":"9","unsent":true},"Desert":{"page":"90","unsent":false}},"send":{"Hills":"9"}}`, R`first: {"items":{"Sea":{"page":"12","unsent":true},"Hills":{"page":"9","unsent":true},"Desert":{"page":"90","unsent":false}},"send":{"Sea":"12","Hills":"9"}}`, R`other: {"ask":true}`] },
          ],
        }]
    }
]);
