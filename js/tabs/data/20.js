// تكملة تاب data: قضايا من شغل حقيقي، متعادة في معامل صغيرة (شرح حقول الدرس في js/tabs/data/01.js)
MORE("data", [
    {
      t: "قضايا: القاعدة هي الحارس",
      l: 3,
      n: "خمس قضايا فلوس وصلاحيات من شغل حقيقي، متعادة في معامل صغيرة: السعر اللي جاي من المتصفح، والرحلة الناقصة المعروضة للبيع، والصف اللي نصه سر، وكود الخصم اللي اتاخد تمن مرات، والضريبة",
      goal: [R`تقدر تشاور على أي عمود في قاعدتك وتقول مين مسموحله يكتبه ومين يقراه، والقاعدة نفسها بترفض الغلط مهما كان جاي من أنهي شاشة. وعندك اختبار بيثبت ده.`],
      items: [
        {
          cmd: "السعر من القاعدة",
          title: R`أي حد مسجّل بيقدر ياخد المنتج المدفوع ببلاش: خلّي القاعدة هي اللي تكتب السعر والحالة`,
          pre: [{ to: "data/policies و auth.uid()", why: R`الـ RLS و [[auth.uid()]]` }, { to: "data/CREATE TRIGGER", why: R`يعني إيه [[BEFORE]] و [[NEW]]` }],
          learn: R`تفرّق بين اختيار المستخدم (المنتج، الكوبون، الإجابات) والقيمة اللي ليها تمن (السعر، الحالة، الدرجة)، وتكتب [[BEFORE]] trigger بيحسب التانية بنفسه مهما كان اللي اتبعت.`,
          out: R`نفس الأمر اللي كان بيفتح منتج بـ ٤٥٠ جنيه ببلاش: بعد الـ trigger بيرجّع [[not_free]]، واللي بيبعت سعر [[1]] بيلاقي في الصف [[45000]] و [[pending]].`,
          desc: R`متجر باترونات خياطة معمل، والصفحة بتكلّم القاعدة على طول (زي Supabase). الباترون المجاني بيتفتح فورًا: الصفحة بتبعت طلب حالته [[completed]] وطريقة دفعه [[free]]، والسياسة بتسمح بده. محدش سأل القاعدة: هو الباترون ده مجاني أصلًا؟

أي حد معاه حساب يقدر يفتح الـ console ويبعت نفس الطلب برقم الباترون الغالي. الحل: القاعدة تحسب السعر والحالة بنفسها، وتتجاهل اللي جه من المتصفح.`,
          example: R`create trigger t1_price before insert on orders for each row execute function price_order();
new.buyer := auth.uid();
new.amount_cents := real_price;
new.status := 'pending';
revoke execute on function price_order(), open_pattern() from public, anon, authenticated;`,
          flag: "script",
          try: R`قبل ما تشغّل [[attack.sql]]: اقرا سياسة [["buyer orders"]] في [[setup.sql]] وقول إيه الجملة اللي ناقصة فيها. وبعدين فكّر: لو زوّدتها، فاضل إيه لسه جاي من المتصفح ومحدش راجعه؟`,
          deep: {
            why: R`لما المتصفح بيكلّم القاعدة من غير سيرفر في النص، الـ RLS هي السيرفر. وسياسة [[with check]] بتجاوب على «مين يكتب؟»، ومحدش بيفتكر يسألها «واللي مكتوب ده صح؟».`,
            how: R`الـ [[BEFORE INSERT]] trigger بيستلم الصف قبل ما يتخزّن في متغير اسمه [[NEW]]، وأي تعديل عليه هو اللي بيتخزن. وهو بيشتغل قبل فحص [[with check]] في السياسة، فالسياسة بتراجع الصف بعد التصليح.

و [[security definer]] بتخلّيه يقرا جدول الأسعار بصلاحيات صاحب الدالة حتى لو المشتري مش مسموحله يقراه (زي جدول إجابات الاختبار في تمرين ٢).`,
            when: R`أي عمود ليه تمن: سعر، حالة دفع، درجة، نقط، دور ([[role]])، تاريخ انتهاء. اسأل نفسك: «لو المستخدم كتب القيمة دي بإيده، هيكسب إيه؟».`,
            mistakes: R`تصلّح الزرار في الصفحة (المهاجم مبيفتحش الصفحة). تقفل الـ INSERT وتنسى الـ UPDATE (تمرين ١). تسيب [[if auth.uid() is null then return new]] مع جدول الزائر مسموحله يكتب فيه: الزائر برضه [[auth.uid()]] بتاعه [[null]]، فهيعدّي من غير حساب سعر. وتنسى [[set search_path = '']] في دالة [[security definer]].`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
~~~

[[run]] دالة صغيرة بدل ما نكتب السطر الطويل كل مرة: بتشغّل ملف SQL جوه الكونتينر. [[-q]] بتسكّت كلمات زي [[CREATE TABLE]]، و [[SHOW_CONTEXT=never]] بتشيل السطر اللي بيقول الخطأ حصل في أنهي سطر جوه الدالة. في PowerShell: [[Get-Content setup.sql | docker exec -i pg-lab psql -U postgres -q]].

~~~sql setup.sql
-- the parts Supabase gives you, rebuilt in plain Postgres
create role anon nologin; create role authenticated nologin;
create schema auth;
create function auth.uid() returns int language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::int $$;
grant usage on schema auth to anon, authenticated;

create table patterns (id int primary key, title text, price_cents int not null);
insert into patterns values (1, 'Free pocket', 0), (2, 'Winter coat', 45000);
create table orders (
  id int generated always as identity primary key,
  buyer int not null, pattern_id int not null references patterns,
  amount_cents int not null, method text not null, status text not null default 'pending'
);
create table library (user_id int, pattern_id int, primary key (user_id, pattern_id));

create function open_pattern() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'completed' then
    insert into public.library values (new.buyer, new.pattern_id) on conflict do nothing;
  end if;
  return null;
end $$;
create trigger t2_open after insert or update on orders for each row execute function open_pattern();

alter table orders enable row level security;
alter table library enable row level security;
create policy "buyer reads" on orders for select to authenticated using (buyer = auth.uid());
create policy "buyer orders" on orders for insert to authenticated
  with check (buyer = auth.uid() and (status = 'pending' or (status = 'completed' and method = 'free')));
create policy "my library" on library for select to authenticated using (user_id = auth.uid());
grant select on patterns to anon, authenticated;
grant select, insert on orders to authenticated;
grant select on library to authenticated;
~~~

اقراه من تحت لفوق: المشتري يقدر يضيف طلب باسمه، وحالته يا [[pending]] يا [[completed]] بس مع [[free]]. ولما طلب يبقى [[completed]]، الـ trigger [[t2_open]] بيحط الباترون في مكتبته.

---

## العَرَض: معطف بـ ٤٥٠ جنيه، ببلاش

~~~sql attack.sql
begin;
select set_config('request.jwt.claim.sub', '7', true) as me;
set local role authenticated;
insert into orders (buyer, pattern_id, amount_cents, method, status)
values (7, 2, 0, 'free', 'completed')
returning id, pattern_id, amount_cents, status;
select * from library;
rollback;
~~~

~~~text الناتج
 me
----
 7
(1 row)

 id | pattern_id | amount_cents |  status
----+------------+--------------+-----------
  1 |          2 |            0 | completed
(1 row)

 user_id | pattern_id
---------+------------
       7 |          2
(1 row)
~~~

ده نفس اللي بيعمله سطر واحد في الـ console بتاع المتصفح:

~~~js
await supabase.from("orders").insert({ buyer: myId, pattern_id: 2, amount_cents: 0, method: "free", status: "completed" })
~~~

[[set_config]] و [[set local role]] بيخلّوا الجلسة تبقى «المستخدم رقم ٧ وهو داخل بحسابه»، و [[rollback]] بترجّع كل حاجة.

---

## التضييق

١. **دي غلطة في الـ trigger اللي بيفتح الباترون؟** لأ، هو عمل شغله: طلب [[completed]] يعني افتح.

٢. **السياسة سمحت بإيه بالظبط؟** اقراها كجملة: «الطلب باسمك، ويا إما مستني، يا إما خلصان وطريقته free». كلمة [[free]] دي **المشتري هو اللي كاتبها**. السياسة قارنت كلام المشتري بكلام المشتري.

٣. **إيه تاني جاي من المتصفح؟** [[amount_cents]]. حتى لو قفلنا [[completed]]، حد يبعت طلب [[pending]] بقرش واحد، ويدفع القرش فعلًا.

يعني السبب مش شرط ناقص، السبب إن **السعر والحالة مينفعش ييجوا من بره أصلًا**.

---

## الحل: القاعدة تكتبهم

~~~sql fix.sql
create function price_order() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  real_price int;
begin
  if auth.uid() is null then return new; end if;   -- our own server or the SQL editor

  select price_cents into real_price from public.patterns where id = new.pattern_id;
  if not found then raise exception 'unknown_pattern'; end if;

  new.buyer := auth.uid();
  new.amount_cents := real_price;
  if real_price = 0 then
    new.method := 'free';  new.status := 'completed';
  else
    if new.method = 'free' then raise exception 'not_free'; end if;
    new.status := 'pending';
  end if;
  return new;
end $$;
create trigger t1_price before insert on orders for each row execute function price_order();
revoke execute on function price_order(), open_pattern() from public, anon, authenticated;
~~~

حتة حتة:

- [[declare real_price int]]: متغير هنحط فيه السعر الحقيقي.
- [[if auth.uid() is null then return new]]: السيرفر بتاعنا (اللي بيستقبل إشعار بوابة الدفع) ومحرر الـ SQL مش داخلين كمستخدم، فبنسيبهم يكتبوا اللي عايزينه.
- [[select ... into real_price]]: السعر من جدول [[patterns]]، برقم الباترون. الرقم ده **اختيار** المشتري، وده الحاجة الوحيدة اللي بناخدها منه.
- [[if not found]]: [[found]] متغير جاهز في plpgsql: [[true]] لو آخر استعلام رجّع صف.
- [[new.buyer := auth.uid()]]: حتى اسم المشتري بيتكتب من الجلسة.
- الشرط الأخير: السعر الحقيقي هو اللي بيقرر الطلب مجاني ولا لأ، مش كلمة [[free]].
- الاسم [[t1_price]] مقصود: لما كذا trigger يكونوا على نفس الحدث، Postgres بيشغّلهم بترتيب الحروف.
- [[revoke execute]]: الدالتين دول للـ triggers بس. من غيره كانوا هيبانوا في الـ API كـ [[/rpc/price_order]]، والـ trigger مش محتاج الصلاحية دي (درس «SECURITY DEFINER و anon» في تاب «الأمان»).

---

## التأكيد: نفس الهجوم، وتلات هجمات تانية

~~~sql test.sql
do $t$
declare
  r text := '';
  o record;
begin
  perform set_config('request.jwt.claim.sub', '7', true);
  set local role authenticated;

  begin
    insert into orders (buyer, pattern_id, amount_cents, method, status) values (7, 2, 0, 'free', 'completed');
    r := r || E'paid as free       : ALLOWED\n';
  exception when others then r := r || format(E'paid as free       : refused, %s\n', sqlerrm);
  end;

  insert into orders (buyer, pattern_id, amount_cents, method, status) values (7, 2, 1, 'card', 'completed') returning * into o;
  r := r || format(E'coat for 1 cent    : %s, %s\n', o.amount_cents, o.status);
  insert into orders (buyer, pattern_id, amount_cents, method) values (99, 1, 0, 'free') returning * into o;
  r := r || format(E'free, as buyer 99  : buyer %s, %s\n', o.buyer, o.status);
  r := r || format(E'my library         : %s\n', (select array_agg(pattern_id) from library));

  reset role;
  perform set_config('request.jwt.claim.sub', '', true);
  update orders set status = 'completed' where pattern_id = 2 and buyer = 7;
  r := r || format(E'server says paid   : %s\n', (select array_agg(pattern_id order by pattern_id) from library));
  raise exception E'RESULTS\n%', r;
end $t$;
~~~

~~~text الناتج بعد fix.sql
ERROR:  RESULTS
paid as free       : refused, not_free
coat for 1 cent    : 45000, pending
free, as buyer 99  : buyer 7, completed
my library         : {1}
server says paid   : {1,2}
~~~

الخطأ [[ERROR: RESULTS]] مقصود: [[raise exception]] في الآخر بترجّع كل الطلبات التجريبية، وبتطلّع التقرير في رسالة الخطأ (الطريقة كلها في تاب «PostgreSQL»، درس «جرّب ورجّع»). اقرا السطور:

- **الأول** اتقفل. **التاني** أهم: المهاجم بعت قرش و [[completed]]، ومفيش خطأ، بس الصف اتخزن بالسعر الحقيقي و [[pending]].
- **التالت** بعت طلب باسم المستخدم ٩٩، والصف اتكتب باسمه هو.
- **الأخير** مهم زي الأول: الطريق السليم لسه شغال. السيرفر لما أكّد الدفع، المعطف اتفتح. حماية بتقفل على الزبون الحقيقي مش حماية.

وعشان متتكررش: [[test.sql]] يتشغّل في الـ CI على قاعدة فاضية بعد كل migration، وأي جدول جديد فيه عمود ليه تمن يتزوّد سطره فيه.

---

## البدايل

| البديل | رأينا |
|---|---|
| دالة RPC واحدة [[create_order(pattern_id)]] ونقفل الـ INSERT خالص | أنضف تصميم لو بتبدأ من الأول. هنا الواجهة شغالة وفيها كذا مكان بيعمل [[insert]]، والـ trigger بيصلّحهم كلهم من غير ما نلمسها |
| صلاحية INSERT على أعمدة معينة بس | سور تاني كويس (تمرين ٣)، بس لسه محتاج حد يحط السعر |
| نزوّد في السياسة [[amount_cents = (select price_cents ...)]] | بترفض الغلط، ومبتصلّحوش. وكل عمود جديد عايز شرط، واللي ينسى شرط يفتح الباب تاني |
| نشيل اختيار [[completed]] من الواجهة | المهاجم مش بيستخدم الواجهة |

---

## الخلاصة

| جاي من المستخدم | القاعدة بتحسبه |
|---|---|
| اخترت أنهي منتج، وأنهي كوبون | السعر بعد الخصم |
| إجاباتي | درجتي |
| عايز ألغي | الحالة الجديدة، لو مسموح |
| | أنا مين ([[auth.uid()]]) |`,
          lines: [
            R`قبل ما الصف يتخزن، نادي [[price_order]]. والـ [[t1]] في الاسم عشان يشتغل قبل أي trigger تاني من نفس النوع.`,
            R`جوه الدالة: صاحب الطلب هو صاحب الجلسة، مهما كان الرقم اللي اتبعت.`,
            R`السعر اللي اتقرا من جدول المنتجات بيتكتب فوق اللي جه من المتصفح. [[:=]] يعني «حط القيمة دي في».`,
            R`أي منتج مش مجاني بيبدأ مستني. السيرفر بس هو اللي بيخلّيه [[completed]] بعد إشعار الدفع.`,
            R`دوال الـ triggers متتنادش من بره.`,
          ],
          sol: R`الجملة الناقصة في السياسة: «والباترون ده سعره صفر فعلًا». ولو زوّدتها، لسه [[amount_cents]] في الطلب المدفوع جاي من المتصفح. عشان كده الحل بيكتب الأعمدة بدل ما يراجعها واحد واحد.

كل النواتج من [[postgres:18]] بأدوار معمولة بنفس أسامي Supabase. الـ API نفسه بتاع Supabase متجربش هنا.`,
          check: {
            lang: "sql",
            setup: R`CREATE TABLE kits (id int PRIMARY KEY, price int); INSERT INTO kits VALUES (1, 0), (2, 300);
CREATE TABLE sales (kit_id int, amount int, status text);`,
            starter: R`-- كمّل الدالة: السعر من جدول kits، والحالة completed للمجاني بس
CREATE FUNCTION set_sale() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RETURN NEW;
END $$;
CREATE TRIGGER t1 BEFORE INSERT ON sales FOR EACH ROW EXECUTE FUNCTION set_sale();

INSERT INTO sales VALUES (2, 0, 'completed'), (1, 50, 'pending');
SELECT kit_id, amount, status FROM sales;`,
            expect: [[2, 300, "pending"], [1, 0, "completed"]],
            solution: R`CREATE FUNCTION set_sale() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  SELECT price INTO NEW.amount FROM kits WHERE id = NEW.kit_id;
  NEW.status := CASE WHEN NEW.amount = 0 THEN 'completed' ELSE 'pending' END;
  RETURN NEW;
END $$;
CREATE TRIGGER t1 BEFORE INSERT ON sales FOR EACH ROW EXECUTE FUNCTION set_sale();

INSERT INTO sales VALUES (2, 0, 'completed'), (1, 50, 'pending');
SELECT kit_id, amount, status FROM sales;`
          },
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** زميلك زوّد زرار «عدّل طلبك»، ومعاه سياسة [[for update using (buyer = auth.uid())]] و [[grant update on orders]]. الـ trigger بتاعنا [[before insert]]. إيه اللي المشتري يقدر يعمله دلوقتي؟ اكتبه وجرّبه.`, done: R`المعطف في المكتبة من غير دفع، وعندك جملة بتقول إيه اللي هتغيّره.`, sol: R`~~~sql update.sql
begin;
create policy "buyer edits" on orders for update to authenticated using (buyer = auth.uid());
grant update on orders to authenticated;
select set_config('request.jwt.claim.sub', '7', true) as me;
set local role authenticated;
insert into orders (buyer, pattern_id, amount_cents, method) values (7, 2, 0, 'card') returning status, amount_cents;
update orders set status = 'completed', amount_cents = 0 returning status, amount_cents;
select * from library;
rollback;
~~~

~~~text الناتج
 me
----
 7
(1 row)

 status  | amount_cents
---------+--------------
 pending |        45000
(1 row)

  status   | amount_cents
-----------+--------------
 completed |            0
(1 row)

 user_id | pattern_id
---------+------------
       7 |          2
(1 row)
~~~

الطلب اتعمل سليم ([[pending]] و [[45000]])، وبعدها أمر UPDATE واحد خلّاه [[completed]] بصفر، والمعطف اتفتح. الـ trigger مبيشتغلش غير على الإضافة.

الحل: متدّيش UPDATE على الطلبات أصلًا. لو المشتري محتاج يلغي، اعمل دالة [[cancel_order(id)]] بتغيّر الحالة من [[pending]] لـ [[cancelled]] بس. الغلطة الشائعة هي [[for all]] في السياسة: بتدّي الأربع عمليات وانت كنت محتاج اتنين.` },
            { lvl: 'تطبيق', t: R`**ابني:** نفس الفكرة لاختبار: جدول [[questions(id, body, answer)]] و [[attempts(student, answers jsonb, score)]]، والطالب ليه [[for all]] على صفوفه. خلّي الدرجة تتحسب من الإجابات في الإضافة والتعديل، والطالب ميقدرش يقرا الإجابات الصح.`, done: R`الطالب بعت [[score: 100]] مرتين واتخزن ١، ولما صلّح إجابته بقى ٢، وقراية [[questions]] مرفوضة.`, sol: R`~~~sql quiz.sql
create table questions (id int primary key, body text, answer text not null);
insert into questions values (1, 'needle for denim?', 'jeans'), (2, 'seam allowance in cm?', '1.5');
create table attempts (
  id int generated always as identity primary key,
  student int not null, answers jsonb not null default '{}', score int
);
alter table attempts enable row level security;
create policy "my attempts" on attempts for all to authenticated
  using (student = auth.uid()) with check (student = auth.uid());
grant select, insert, update on attempts to authenticated;

create function grade_attempt() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return new; end if;
  select count(*) into new.score
  from public.questions q where new.answers->>(q.id::text) = q.answer;
  return new;
end $$;
create trigger t1_grade before insert or update on attempts for each row execute function grade_attempt();

begin;
select set_config('request.jwt.claim.sub', '7', true) as me;
set local role authenticated;
insert into attempts (student, answers, score) values (7, '{"1":"jeans","2":"3"}', 100) returning answers, score;
update attempts set score = 100 returning score;
update attempts set answers = '{"1":"jeans","2":"1.5"}' returning score;
select body, answer from questions;
rollback;
~~~

~~~text الناتج
 me
----
 7
(1 row)

         answers          | score
--------------------------+-------
 {"1": "jeans", "2": "3"} |     1
(1 row)

 score
-------
     1
(1 row)

 score
-------
     2
(1 row)

ERROR:  permission denied for table questions
~~~

- هنا الـ trigger [[before insert or update]]، لأن الطالب مسموحله يعدّل إجاباته، والدرجة لازم تتحسب تاني كل مرة.
- [[new.answers->>(q.id::text)]] بياخد إجابة السؤال ده من الـ JSON كنص. لو الطالب مجاوبش، النتيجة [[null]] ومش هتساوي حاجة، فمش هتتعدّ.
- [[security definer]] ضرورية: الطالب ملوش صلاحية على [[questions]]، والدالة بتقراه بصلاحيات صاحبها. ده السطر الأخير في الناتج.` },
            { lvl: 'تحدي', t: R`**قارن:** بدل الـ trigger، جرّب صلاحيات الأعمدة: [[grant insert (buyer, pattern_id, method)]] بس. شغّل الهجوم القديم، وبعده طلب عادي، والاتنين مرة مع وجود الـ trigger. ليه الاتنين مع بعض أحسن من واحد؟`, done: R`الهجوم وقع قبل ما يوصل للـ trigger، والطلب العادي السعر فيه صح.`, sol: R`~~~sql columns.sql
begin;
revoke insert on orders from authenticated;
grant insert (buyer, pattern_id, method) on orders to authenticated;
select set_config('request.jwt.claim.sub', '7', true) as me;
set local role authenticated;
savepoint a;
insert into orders (buyer, pattern_id, amount_cents, method, status) values (7, 2, 0, 'free', 'completed');
rollback to a;
insert into orders (buyer, pattern_id, method) values (7, 2, 'card') returning pattern_id, amount_cents, status;
rollback;
~~~

~~~text الناتج
 me
----
 7
(1 row)

ERROR:  permission denied for table orders
 pattern_id | amount_cents | status
------------+--------------+---------
          2 |        45000 | pending
(1 row)
~~~

[[savepoint a]] علامة جوه الـ transaction: لما أمر يقع، [[rollback to a]] بيرجع لها بدل ما كل اللي بعده يترفض.

- الصلاحيات بترفض أي طلب **ذكر** [[status]] أو [[amount_cents]]، من غير ما تشغّل كود. لو حد عطّل الـ trigger بالغلط في migration، السور ده لسه موجود.
- الـ trigger هو اللي بيحط السعر. من غيره الطلب العادي كان هيقع، لأن [[amount_cents]] ملوش قيمة و [[not null]].

الصلاحيات بتقول «العمود ده مش بتاعك»، والـ trigger بيقول «وقيمته كذا». وخد بالك: لو الواجهة القديمة لسه بتبعت [[amount_cents]]، صلاحيات الأعمدة هتوقّعها، والـ trigger لوحده لأ.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: Overview of Trigger Behavior", url: "https://www.postgresql.org/docs/current/trigger-definition.html" },
            { t: "PostgreSQL Docs: Row Security Policies", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html" },
            { t: "Supabase Docs: Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security" },
          ],
        },
        {
          cmd: "منع نشر حاجة ناقصة",
          title: R`رحلة فاضية معروضة للبيع: القاعدة ترفض النشر وتقول ناقص إيه`,
          pre: [{ to: "data/CREATE TRIGGER", why: R`الـ triggers و [[RAISE EXCEPTION]]` }, { to: "data/constraints", why: R`[[CHECK]] لحد فين بيكفي` }],
          learn: R`تكتب شرط «جاهز للنشر» مرة واحدة في القاعدة، ويتستخدم في تلات حتت: قايمة ✓/✗ في الواجهة، ومنع النشر، ومنع البيع. وتقفل الباب التاني: حد يشيل حاجة بعد النشر.`,
          out: R`[[ERROR: trip_incomplete]] ومعاها [[DETAIL: day_needs_2_stops]] لأي نشر ناقص، مهما كان جاي من أنهي زرار أو API.`,
          desc: R`موقع رحلات معمل. رحلة «مخيم الصحراء» اتنشرت واتباعت، واليوم التاني فيها فاضي: حد داس «نشر» قبل ما يكمّل. زرار النشر كان مفروض يتأكد، بس الرحلة دي اتنشرت من شاشة تانية.

الشرط ده بيخص كذا جدول (الرحلة وأيامها ومحطاتها)، فـ [[CHECK]] العادي ميقدرش عليه. الحل دالة بتقول الناقص، و trigger بيسألها.`,
          example: R`select trip_missing(2);
create constraint trigger trips_guard after insert or update on trips
  deferrable initially immediate
  for each row when (new.is_published) execute function guard_publish();
update trips set is_published = true where id = 2;`,
          flag: "script",
          try: R`شغّل [[setup.sql]] و [[fix.sql]]، وبعدين انشر رحلة ١ (كاملة) ورحلة ٢ (ناقصة). وبعدها امسح محطة من رحلة ١ **بعد** ما اتنشرت. القاعدة رفضت؟ والرحلة لسه كاملة؟`,
          deep: {
            why: R`قاعدة زي «ميتنشرش غير الكامل» لو مكتوبة في الواجهة بس، هي مكتوبة في زرار واحد. شاشة الموبايل، وسكربت الاستيراد، ومحرر الـ SQL، والزميل اللي هيكتب شاشة تانية بعد سنة: كلهم بيعدّوا من غيرها. القاعدة هي المكان الوحيد اللي الكل بيعدّي عليه.`,
            how: R`[[CHECK]] بيشوف صف واحد بس، ومينفعش يبص في جدول تاني. الـ trigger دالة كاملة، فبيقدر يعمل استعلامات.

و [[constraint trigger]] نوع من الـ [[AFTER]] trigger: بيشتغل بعد ما الصف اتكتب، وممكن فحصه **يتأجل** لآخر الـ transaction ([[deferrable]])، زي الـ foreign key بالظبط. ولو رمى خطأ، الأمر كله بيترجع.`,
            when: R`أي حالة بتتغير من «مسودة» لحاجة الناس بتعتمد عليها: نشر، إرسال، إقفال شهر، تفعيل طريقة دفع. لو الشرط في صف واحد استخدم [[CHECK]] (تمرين ٢)، ولو في كذا جدول استخدم trigger.`,
            mistakes: R`ترجّع [[false]] بس من غير ما تقول الناقص، فالمستخدم يخمّن. تكتب الشرط مرتين (واحدة في الواجهة وواحدة في القاعدة) فيختلفوا مع الوقت. تنسى الرحلات المنشورة أصلًا وهي ناقصة قبل ما تركّب الحماية (تمرين ٣). وتفتكر إن ده بيحمي من حاجتين في نفس اللحظة: لو حد بينشر وحد بيمسح محطة في transaction تانية لسه مخلصتش، كل واحد شايف الدنيا سليمة. لو ده وارد عندك، اقفل صف الرحلة بـ [[select ... for update]] في الدالتين.`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
~~~

~~~sql setup.sql
create table trips (id int primary key, title text not null, price_cents int not null, is_published boolean not null default false);
create table days (id int primary key, trip_id int not null references trips, title text not null);
create table stops (id int primary key, day_id int not null references days on delete cascade, place text not null);
create table bookings (id int generated always as identity primary key, trip_id int not null references trips, who text not null);

insert into trips values (1, 'Old city walk', 30000, false), (2, 'Desert camp', 120000, false);
insert into days values (10, 1, 'Morning'), (20, 2, 'Drive'), (21, 2, 'Sunrise');
insert into stops values (100, 10, 'Gate'), (101, 10, 'Market'), (200, 20, 'Rest house'), (201, 20, 'Camp');
~~~

---

## العَرَض

~~~sql symptom.sql
update trips set is_published = true where id = 2;
insert into bookings (trip_id, who) values (2, 'huda') returning *;
select d.title, count(s.id) as stops from days d left join stops s on s.day_id = d.id where d.trip_id = 2 group by d.id order by d.id;
~~~

~~~text الناتج
 id | trip_id | who
----+---------+------
  1 |       2 | huda
(1 row)

  title  | stops
---------+-------
 Drive   |     2
 Sunrise |     0
(2 rows)
~~~

رحلة منشورة، وعليها حجز بفلوس، ويوم «شروق الشمس» فيه صفر محطات. نضّف التجربة قبل ما تكمّل: [[run undo.sql]].

~~~sql undo.sql
delete from bookings; update trips set is_published = false;
~~~

---

## التضييق

١. **الزرار مبيفحصش؟** بيفحص. يبقى النشر جه من طريق تاني، ومش هنلف على كل الطرق.

٢. **ينفع [[CHECK]]؟** الشرط «كل يوم فيه محطتين» محتاج يعدّ صفوف في جدول تاني. وثائق Postgres بتقول إن الـ [[CHECK]] للصف نفسه بس، ولو لفّيت حواليها بدالة، مش هيتفحص تاني لما الجدول التاني يتغيّر.

٣. يبقى trigger. فاضل سؤال: قبل الكتابة ولا بعدها؟ في الـ INSERT، الـ [[BEFORE]] بيشتغل والرحلة لسه مش في الجدول، فالدالة لما تدوّر على سعرها مش هتلاقيها. نختار **بعد**، والخطأ بيرجّع الأمر كله في الحالتين.

---

## الحل: دالة بتقول الناقص، وحارس بيسألها

~~~sql fix.sql
create function trip_missing(p_trip int) returns text[] language sql stable as $$
  select array_remove(array[
    case when not exists (select 1 from days where trip_id = p_trip) then 'no_days' end,
    case when exists (
      select 1 from days d where d.trip_id = p_trip
        and (select count(*) from stops s where s.day_id = d.id) < 2
    ) then 'day_needs_2_stops' end,
    case when (select price_cents from trips where id = p_trip) <= 0 then 'no_price' end
  ], null)
$$;

create function guard_publish() returns trigger language plpgsql as $$
declare
  missing text[] := trip_missing(new.id);
begin
  if cardinality(missing) > 0 then
    raise exception 'trip_incomplete' using detail = array_to_string(missing, ','), errcode = 'P0001';
  end if;
  return null;
end $$;

create constraint trigger trips_guard after insert or update on trips
  deferrable initially immediate
  for each row when (new.is_published) execute function guard_publish();
~~~

**[[trip_missing]] بتطلّع قايمة بأكواد الناقص:**

- [[case when ... then 'no_days' end]]: لو الشرط متحقق بيطلع الكود، ولو لأ بيطلع [[null]].
- [[array[...]]] بيجمعهم، و [[array_remove(..., null)]] بيشيل الفاضي. رحلة كاملة = [[{}]] (قايمة فاضية).
- الأكواد إنجليزي وثابتة. الواجهة هي اللي بتترجم [[day_needs_2_stops]] لـ «كل يوم محتاج محطتين على الأقل».

**[[guard_publish]]:**

- [[missing text[] := trip_missing(new.id)]]: متغير نوعه قايمة نصوص، وبياخد قيمته من الدالة.
- [[cardinality]]: عدد العناصر. أكبر من صفر = فيه ناقص.
- [[raise exception 'trip_incomplete' using detail = ...]]: الرسالة كود ثابت الكود بيقارن بيه، والتفاصيل في [[DETAIL]] لوحدها.

**الـ trigger:**

- [[when (new.is_published)]]: المسودة تتعدّل براحتها من غير أي فحص.
- [[deferrable initially immediate]]: بيفحص فورًا في العادي، وينفع حد يأجّله لآخر الـ transaction (تمرين ١).

~~~sql test.sql
update trips set is_published = true where id = 2;
insert into trips values (3, 'Empty box', 0, true);
update trips set is_published = true where id = 1 returning id, title, is_published;
select id, title, trip_missing(id) from trips order by id;
~~~

~~~text الناتج (الرحلة ٣ اترفضت فمش موجودة)
ERROR:  trip_incomplete
DETAIL:  day_needs_2_stops
ERROR:  trip_incomplete
DETAIL:  no_days,no_price
 id |     title     | is_published
----+---------------+--------------
  1 | Old city walk | t
(1 row)

 id |     title     |    trip_missing
----+---------------+---------------------
  1 | Old city walk | {}
  2 | Desert camp   | {day_needs_2_stops}
(2 rows)
~~~

السطر الأخير هو نفسه قايمة ✓/✗ اللي الواجهة بتعرضها قبل ما تفتح زرار النشر: دالة واحدة، ومفيش نسختين من الشرط.

---

## الباب التاني: النشر كان سليم، وبعدها حد مسح

~~~sql door2.sql
begin;
delete from stops where id = 101;
select id, is_published, trip_missing(id) from trips where id = 1;
rollback;
~~~

~~~text الناتج
 id | is_published |    trip_missing
----+--------------+---------------------
  1 | t            | {day_needs_2_stops}
(1 row)
~~~

الرحلة منشورة وناقصة تاني، والـ trigger بتاعنا منطقش: محدش لمس جدول [[trips]]. أي شرط على كذا جدول محتاج حارس على **كل جدول** يقدر يكسره.

~~~sql door2-fix.sql
create function guard_stops() returns trigger language plpgsql as $$
declare
  t int := (select trip_id from days where id = old.day_id);
begin
  if exists (select 1 from trips where id = t and is_published) and cardinality(trip_missing(t)) > 0 then
    raise exception 'trip_incomplete' using detail = array_to_string(trip_missing(t), ','), hint = 'unpublish the trip first';
  end if;
  return null;
end $$;
create constraint trigger stops_guard after delete or update of day_id on stops
  deferrable initially deferred
  for each row execute function guard_stops();
~~~

- [[old.day_id]]: في المسح مفيش [[new]]، الصف القديم في [[old]].
- [[initially deferred]]: هنا العكس، الفحص بيستنى لآخر الـ transaction. عشان اللي بيبدّل محطة بمحطة (يمسح وبعدين يضيف) ميترفضش في النص.

~~~sql door2-test.sql
delete from stops where id = 101;
begin;
delete from stops where id = 101;
insert into stops values (102, 10, 'Tea house');
commit;
select place from stops where day_id = 10 order by id;
~~~

~~~text الناتج
ERROR:  trip_incomplete
DETAIL:  day_needs_2_stops
HINT:  unpublish the trip first
   place
-----------
 Gate
 Tea house
(2 rows)
~~~

المسح لوحده اترفض عند الـ commit، والتبديل عدّى. وعلى جدول [[days]] محتاج حارس زيه لما حد يضيف يوم فاضي لرحلة منشورة: سطر واحد [[create constraint trigger]] بنفس الفكرة.

---

## آخر سور: البيع نفسه

~~~sql booking.sql
create function guard_booking() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from trips where id = new.trip_id and is_published) then
    raise exception 'trip_not_for_sale';
  end if;
  return new;
end $$;
create trigger b_guard before insert on bookings for each row execute function guard_booking();
insert into bookings (trip_id, who) values (2, 'huda');
insert into bookings (trip_id, who) values (1, 'huda') returning trip_id, who;
~~~

~~~text الناتج
ERROR:  trip_not_for_sale
 trip_id | who
---------+------
       1 | huda
(1 row)
~~~

حتى لو حد معاه لينك قديم لرحلة اتشالت من العرض، الحجز بيترفض. ده غير منع النشر: الأول بيحمي الصفحة، وده بيحمي الفلوس.

---

## في الواجهة

~~~js
const { error } = await publish(tripId);
if (error?.message === "trip_incomplete") {
  showMissing(error.details.split(","));   // ["day_needs_2_stops"]
}
~~~

قارن بالكود [[trip_incomplete]]، ومتعرضش رسالة القاعدة للناس. (شكل [[error.details]] هنا بتاع supabase-js. في مكتبة [[pg]] بتاعة Node اسمه [[error.detail]].)

---

## الخلاصة

| الشرط بيبص على | استخدم |
|---|---|
| صف واحد | [[CHECK]] |
| صفين في نفس الجدول ميتكرروش | [[UNIQUE]] أو [[EXCLUDE]] |
| كذا جدول | دالة + [[constraint trigger]] على كل جدول يقدر يكسر الشرط |
| «ينفع يتباع دلوقتي؟» | [[BEFORE INSERT]] على جدول الطلبات |`,
          lines: [
            R`الناقص في رحلة ٢، كقايمة أكواد. الواجهة بتنادي نفس الدالة.`,
            R`[[constraint trigger]]: بعد الإضافة أو التعديل، وينفع فحصه يتأجل.`,
            R`في العادي بيفحص فورًا، واللي محتاج يأجّله بيقول [[set constraints trips_guard deferred]].`,
            R`المنشور بس هو اللي بيتفحص، والمسودة لأ.`,
            R`النشر ناقص فهيترفض، والصف يفضل زي ما كان.`,
          ],
          sol: R`مع [[fix.sql]] بس: المسح بيعدّي، والرحلة تفضل منشورة وناقصة. الـ trigger على [[trips]]، والمسح حصل في [[stops]]. بعد [[door2-fix.sql]] المسح بيترفض بـ [[trip_incomplete]] و [[HINT: unpublish the trip first]].

اتشغّل كله على [[postgres:18]]، ما عدا كود الواجهة.`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح:** سكربت الاستيراد بيضيف رحلة منشورة وبعدها أيامها ومحطاتها، والحماية الجديدة وقّعته من أول سطر. خلّيه يشتغل من غير ما تشيل الحماية ولا تغيّر ترتيب الـ INSERT.`, done: R`نفس الأوامر عدّت جوه transaction، والرحلة [[{}]].`, sol: R`~~~sql import.sql
insert into trips values (5, 'Lake day', 20000, true);

begin;
set constraints trips_guard deferred;
insert into trips values (5, 'Lake day', 20000, true);
insert into days values (50, 5, 'All day');
insert into stops values (500, 50, 'Boats'), (501, 50, 'Lunch');
commit;
select id, is_published, trip_missing(id) from trips where id = 5;
~~~

~~~text الناتج
ERROR:  trip_incomplete
DETAIL:  no_days
 id | is_published | trip_missing
----+--------------+--------------
  5 | t            | {}
(1 row)
~~~

أول أمر وقع: الرحلة منشورة ولسه مالهاش أيام. جوه الـ transaction، [[set constraints trips_guard deferred]] بتقول «افحص الحارس ده وأنا بعمل commit»، وساعتها كل حاجة بقت موجودة.

ده بيشتغل لأننا كتبنا [[deferrable]] من الأول، ومع [[constraint trigger]] بس. ولو الاستيراد ناقص بجد، الـ [[commit]] نفسه هو اللي هيترفض.` },
            { lvl: 'تطبيق', t: R`**ابني:** جدول [[pay_methods(code, enabled, account)]]. طريقة الدفع متتفعّلش من غير رقم حساب، والحجز ميتعملش بطريقة متعطلة. فكّر: أنهي شرط فيهم [[CHECK]] وأنهي trigger؟`, done: R`تفعيل المحفظة من غير حساب مرفوض، والحجز بيها مرفوض، والحجز بالكارت شغال.`, sol: R`~~~sql pay.sql
create table pay_methods (code text primary key, enabled boolean not null default false, account text);
insert into pay_methods values ('card', true, 'gateway'), ('wallet', false, null);
alter table pay_methods add constraint enabled_needs_account check (not enabled or account is not null);
alter table bookings add column method text not null default 'card' references pay_methods;

create or replace function guard_booking() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from trips where id = new.trip_id and is_published) then
    raise exception 'trip_not_for_sale';
  end if;
  if not exists (select 1 from pay_methods where code = new.method and enabled) then
    raise exception 'method_not_available';
  end if;
  return new;
end $$;

update pay_methods set enabled = true where code = 'wallet';
insert into bookings (trip_id, who, method) values (1, 'omar', 'wallet');
insert into bookings (trip_id, who, method) values (1, 'omar', 'card') returning who, method;
~~~

~~~text الناتج
ERROR:  new row for relation "pay_methods" violates check constraint "enabled_needs_account"
DETAIL:  Failing row contains (wallet, t, null).
ERROR:  method_not_available
 who  | method
------+--------
 omar | card
(1 row)
~~~

- «مفعّلة يعني ليها حساب» شرط جوه نفس الصف، فـ [[CHECK]] بيكفي: [[not enabled or account is not null]] يعني «يا متعطلة، يا ليها حساب».
- «الحجز بطريقة شغالة» بيبص على جدول تاني، فدخل في [[guard_booking]].
- الـ foreign key بيمنع طريقة مش موجودة، ومبيمنعش طريقة متعطلة. ناس كتير بتفتكره كفاية.

الفرق اللي بتحسه: صفحة دفع مفتوحة من امبارح في متصفح العميل لسه عارضة المحفظة اللي اتقفلت النهارده. الواجهة مش هتعرف، والقاعدة هتعرف.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** عندك جدول فيه صفوف قديمة بتكسر قاعدة جديدة، و [[alter table ... add constraint ... check]] بيترفض. لاقي في الوثائق كلمتين بيركّبوا القاعدة على الجديد بس، وجرّب: هل الصف القديم الغلط لسه يتعدّل فيه؟`, done: R`القاعدة اتركّبت، وعندك استعلام بيطلّع الصفوف القديمة الغلط.`, sol: R`~~~sql uncheck.sql
create table t (id int primary key, live boolean, body text);
insert into t values (1, true, null), (2, false, null);
alter table t add constraint live_needs_body check (not live or body is not null);
alter table t add constraint live_needs_body check (not live or body is not null) not valid;
update t set live = true where id = 2;
update t set live = live where id = 1;
select id from t where not (not live or body is not null);
~~~

~~~text الناتج
ERROR:  check constraint "live_needs_body" of relation "t" is violated by some row
ERROR:  new row for relation "t" violates check constraint "live_needs_body"
DETAIL:  Failing row contains (2, t, null).
ERROR:  new row for relation "t" violates check constraint "live_needs_body"
DETAIL:  Failing row contains (1, t, null).
 id
----
  1
(1 row)
~~~

- أول محاولة اترفضت: صف ١ منشور من غير نص.
- [[not valid]] بتركّب القاعدة من غير ما تفحص القديم. أي كتابة بعدها بتتفحص، **ومنها تعديل الصف القديم الغلط**: حتى [[set live = live]] اترفضت. يعني الصف القديم مجمّد لحد ما يتصلّح، ودي مفاجأة للي مش عارفها.
- الاستعلام الأخير هو قايمة الشغل. بعد ما تصلّحهم: [[alter table t validate constraint live_needs_body]].

والـ triggers نفس الفكرة: مبتفحصش القديم خالص. بعد ما تركّب [[trips_guard]] شغّل [[select id from trips where is_published and cardinality(trip_missing(id)) > 0]] وصلّح اللي يطلع.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: CREATE TRIGGER (CONSTRAINT)", url: "https://www.postgresql.org/docs/current/sql-createtrigger.html" },
            { t: "PostgreSQL Docs: Check Constraints", url: "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-CHECK-CONSTRAINTS" },
            { t: "PostgreSQL Docs: SET CONSTRAINTS", url: "https://www.postgresql.org/docs/current/sql-set-constraints.html" },
          ],
        },
        {
          cmd: "جزء من الصف للزوار",
          title: R`الـ RLS بتخفي الصف كله، والصفحة محتاجة حتة منه: دالة بأعمدة آمنة، أو جدول جنبه`,
          pre: [{ to: "data/policies و auth.uid()", why: R`سياسات الـ RLS` }, { to: "sec/SECURITY DEFINER و anon", why: R`الدالة اللي هنكتبها من النوع ده، ولازم تتقفل صح` }],
          learn: R`تعرف إن الـ RLS بتشتغل على الصف مش على العمود، وتختار بين دالة [[security definer]] بترجّع أعمدة آمنة، وجدول خاص جنب الجدول العام، وتثبت بعدّ الصفوف إن مفيش حاجة سرية طلعت.`,
          out: R`الزائر بيقرا جدول الدروس فيلاقي ١، وبينادي [[workshop_outline]] فيلاقي ٤ عناوين من غير روابط الفيديو. ورابط الاجتماع اللي كان ظاهر للكل بقى [[null]].`,
          desc: R`ورشة نجارة أونلاين معمل. صفحة الورشة مصممة تعرض كل الدروس وعليها قفل، والزائر شايف درس واحد ومش عارف هيشتري إيه. السياسة صح: بتخفي الدرس المدفوع عشان رابط الفيديو. بس بتخفي الصف **كله**، ومعاه العنوان.

وفي نفس الموقع العكس: جدول المواعيد عام، وجواه عمود فيه رابط الاجتماع. المشكلتين واحدة: السر والعام في نفس الصف.`,
          example: R`create function workshop_outline(p_workshop int)
returns table (pos int, title text, minutes int, is_preview boolean)
language sql stable security definer set search_path = '' as $$ ... $$;
revoke execute on function workshop_outline(int) from public;
grant execute on function workshop_outline(int) to anon, authenticated;`,
          flag: "script",
          try: R`زميلك اقترح: «نزوّد سياسة [[using (true)]] على الدروس، والواجهة متعرضش [[video_url]]». جرّبها كزائر بـ [[open.sql]] واكتبله رد في سطرين، ومعاه الناتج.`,
          deep: {
            why: R`الـ RLS معناها Row Level Security: القرار على **الصف**. مفيش فيها «الصف ده ظاهر بس من غير العمود ده». وصلاحيات الأعمدة ([[grant select (title)]]) بتتدّي للدور كله، والأدمن والعضو العادي في Supabase نفس الدور: [[authenticated]]. فمتقدرش تفرّق بينهم بيها.`,
            how: R`دالة [[security definer]] بتقرا الجدول بصلاحيات صاحبها (بتتخطى الـ RLS)، وبعدين بترجّع **الأعمدة المكتوبة في [[returns table]] بس**. يعني انت كتبت بإيدك إيه اللي يطلع، وأي عمود جديد في الجدول مش هيظهر لوحده.

والجدول الخاص بيعمل العكس: يطلّع السر من الصف العام خالص، ويحطه في جدول ليه سياسته.`,
            when: R`**دالة:** الصف سري وعايز تعرض منه ملخص (قايمة دروس، عدد أماكن فاضية، إيميلات للأدمن). **جدول جنبه:** الصف عام وفيه عمود أو اتنين سر (رابط، رقم تليفون، ملاحظات داخلية).`,
            mistakes: R`تنسى جوه الدالة شرط «الورشة منشورة»: هي بتتخطى الـ RLS، فالمسودات هتطلع. تعمل [[select *]] في [[returns setof lessons]]. تعمل view عادي وتفتكره محمي (تمرين ٣). تنسخ الإيميل من [[auth.users]] لجدول عام عشان لوحة الأدمن. وتخفي العمود في الواجهة بس: الـ API بيرجّعه لأي حد يفتح تبويب Network.`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
~~~

~~~sql setup.sql
-- the parts Supabase gives you, rebuilt in plain Postgres
create role anon nologin; create role authenticated nologin;
create schema auth;
create table auth.users (id int primary key, email text);
create function auth.uid() returns int language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::int $$;
grant usage on schema auth to anon, authenticated;

insert into auth.users values (1, 'noha@lab.test'), (2, 'adel@lab.test'), (3, 'mai@lab.test');
create table members (id int primary key, name text, is_admin boolean not null default false);
insert into members values (1, 'Noha', true), (2, 'Adel', false), (3, 'Mai', false);
create function is_admin() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.members where id = auth.uid() and is_admin) $$;

create table workshops (id int primary key, title text, published boolean);
create table seats (workshop_id int references workshops, user_id int, primary key (workshop_id, user_id));
create table lessons (id int primary key, workshop_id int references workshops, pos int, title text, minutes int, is_preview boolean, video_url text);
insert into workshops values (1, 'Build a chair', true), (2, 'Draft: lamp', false);
insert into seats values (1, 2);
insert into lessons values
  (11, 1, 1, 'Tools you need', 6, true,  'v/11.mp4'), (12, 1, 2, 'Cutting the legs', 14, false, 'v/12.mp4'),
  (13, 1, 3, 'Joints', 22, false, 'v/13.mp4'),        (14, 1, 4, 'Sanding', 9, false, 'v/14.mp4'),
  (21, 2, 1, 'Wiring', 12, false, 'v/21.mp4');

alter table lessons enable row level security;
alter table seats enable row level security;
create policy "my seats" on seats for select using (user_id = auth.uid());
create policy "preview, member or admin" on lessons for select using (
  is_preview or is_admin() or exists (select 1 from seats s where s.workshop_id = lessons.workshop_id and s.user_id = auth.uid())
);
grant select on workshops, seats, lessons to anon, authenticated;
~~~

نهى أدمن، وعادل اشترى الورشة، ومي عندها حساب بس. والورشة ٢ لسه مسودة.

---

## ١. الصفحة شايفة درس واحد

~~~sql symptom.sql
begin;
set local role anon;
select pos, title, minutes from lessons where workshop_id = 1 order by pos;
rollback;
~~~

~~~text الناتج
 pos |     title      | minutes
-----+----------------+---------
   1 | Tools you need |       6
(1 row)
~~~

الورشة فيها أربع دروس، والزائر بيشوف المعاينة بس. مفيش خطأ: الـ RLS مبترفضش القراية، بتشيل الصفوف في سكوت.

**الحل اللي بييجي في البال الأول:** نفتح السياسة ونخفي الرابط في الواجهة.

~~~sql open.sql
begin;
create policy "everyone sees the list" on lessons for select using (true);
set local role anon;
select title, video_url from lessons where workshop_id = 1 order by pos;
rollback;
~~~

~~~text الناتج
      title       | video_url
------------------+-----------
 Tools you need   | v/11.mp4
 Cutting the legs | v/12.mp4
 Joints           | v/13.mp4
 Sanding          | v/14.mp4
(4 rows)
~~~

كل روابط الفيديو المدفوعة طلعت لزائر من غير حساب، في استعلام واحد. اللي الواجهة «متعرضهوش» وصل المتصفح خلاص.

---

## ٢. دالة بترجّع أعمدة آمنة

~~~sql outline.sql
create function workshop_outline(p_workshop int)
returns table (pos int, title text, minutes int, is_preview boolean)
language sql stable security definer set search_path = '' as $$
  select l.pos, l.title, l.minutes, l.is_preview
  from public.lessons l join public.workshops w on w.id = l.workshop_id
  where w.id = p_workshop and (w.published or public.is_admin())
  order by l.pos
$$;
revoke execute on function workshop_outline(int) from public;
grant execute on function workshop_outline(int) to anon, authenticated;
~~~

- [[returns table (...)]]: دي قايمة اللي هيطلع، بالاسم. [[video_url]] مش فيها، فمستحيل يطلع.
- [[security definer]] و [[set search_path = '']]: بتقرا بصلاحيات صاحبها، وكل اسم جدول مكتوب بالـ schema بتاعه.
- [[w.published or public.is_admin()]]: لأن الـ RLS مش شغالة جوه الدالة، **الشرط بتاعها لازم يتكتب هنا بإيدك**. من غيره المسودات كلها مفتوحة.
- [[revoke ... from public]] وبعدها [[grant]] للي محتاجينها: الدالة هنا مقصود إن الزائر يناديها.

~~~sql outline-test.sql
begin;
set local role anon;
select * from workshop_outline(1);
select count(*) as draft_rows from workshop_outline(2);
select count(*) as direct_rows from lessons where workshop_id = 1;
select video_url from lessons where id = 12;
rollback;
~~~

~~~text الناتج
 pos |      title       | minutes | is_preview
-----+------------------+---------+------------
   1 | Tools you need   |       6 | t
   2 | Cutting the legs |      14 | f
   3 | Joints           |      22 | f
   4 | Sanding          |       9 | f
(4 rows)

 draft_rows
------------
          0
(1 row)

 direct_rows
-------------
           1
(1 row)

 video_url
-----------
(0 rows)
~~~

أربع أرقام، وكل واحد بيثبت حاجة: ٤ عناوين طلعت، والمسودة صفر، والقراية المباشرة لسه ١، ورابط الدرس المدفوع لسه مش باين. الصفحة بقت تقرا القايمة من الدالة، وتقرا محتوى الدرس المفتوح من الجدول.

---

## ٣. العكس: عمود سري في جدول عام

~~~sql link.sql
create table sessions (id int primary key, title text, starts_at timestamptz, meeting_url text);
grant select on sessions to anon, authenticated;
grant insert, update on sessions to authenticated;   -- the admin page writes here
insert into sessions values (1, 'Live Q&A', '2027-01-10 18:00+02', 'https://meet.lab.test/abc');
~~~

[[select meeting_url from sessions]] كزائر بيرجّع الرابط. ومينفعش نعمل [[revoke select (meeting_url)]] من [[authenticated]]، لأن صفحة الأدمن والعضو اللي دافع داخلين بنفس الدور.

نطلّع السر في جدول لوحده، ونخلّي القاعدة هي اللي تنقله، عشان صفحة الأدمن القديمة اللي لسه بتكتب في العمود متسربش حاجة:

~~~sql link-fix.sql
create table sessions_private (
  session_id int primary key references sessions on delete cascade deferrable initially deferred,
  meeting_url text not null
);
alter table sessions_private enable row level security;
create policy "seat holders" on sessions_private for select to authenticated
  using (is_admin() or exists (select 1 from seats where user_id = auth.uid()));
grant select on sessions_private to authenticated;

create function hide_link() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.meeting_url is not null then
    insert into public.sessions_private values (new.id, new.meeting_url)
      on conflict (session_id) do update set meeting_url = excluded.meeting_url;
    new.meeting_url := null;
  end if;
  return new;
end $$;
create trigger s1_hide before insert or update on sessions for each row execute function hide_link();
revoke execute on function hide_link() from public, anon, authenticated;

update sessions set meeting_url = meeting_url;   -- move the rows that are already there
~~~

- [[hide_link]]: لو حد كتب رابط في الجدول العام، بيتنقل للخاص، والعمود العام بيتخزن [[null]].
- [[on conflict ... do update]]: لو للميعاد رابط قديم، يتحدّث. [[excluded]] هي القيمة اللي كنا بنحاول نضيفها.
- [[deferrable initially deferred]]: الـ trigger [[BEFORE]]، يعني بيكتب في الجدول الفرعي والميعاد نفسه **لسه متكتبش**. الـ foreign key لو فحص فورًا هيرفض، فبنقوله افحص في آخر الـ transaction.
- السطر الأخير: تعديل مبيغيّرش حاجة، بس بيشغّل الـ trigger على الصفوف القديمة فتتنقل.

~~~sql link-test.sql
insert into sessions values (2, 'Tool check', '2027-01-17 18:00+02', 'https://meet.lab.test/xyz');
begin;
set local role anon;
select id, title, meeting_url from sessions order by id;
savepoint a;
select * from sessions_private;
rollback to a;
reset role;
select set_config('request.jwt.claim.sub', '2', true) as adel;
set local role authenticated;
select * from sessions_private order by session_id;
rollback;
~~~

~~~text الناتج
 id |   title    | meeting_url
----+------------+-------------
  1 | Live Q&A   |
  2 | Tool check |
(2 rows)

ERROR:  permission denied for table sessions_private
 adel
------
 2
(1 row)

 session_id |        meeting_url
------------+---------------------------
          1 | https://meet.lab.test/abc
          2 | https://meet.lab.test/xyz
(2 rows)
~~~

الزائر شايف الميعادين من غير روابط، والجدول الخاص مقفول في وشه، وعادل اللي دافع شايف الرابطين. ومنهم الميعاد التاني اللي اتضاف **بالطريقة القديمة** بعد الإصلاح.

ولو نسيت [[deferrable]]، ده اللي هيحصل:

~~~text الناتج من غير deferrable
ERROR:  insert or update on table "sessions_private" violates foreign key constraint "sessions_private_session_id_fkey"
DETAIL:  Key (session_id)=(3) is not present in table "sessions".
~~~

---

## ٤. لوحة الأدمن عايزة إيميل العضو

الإيميل في [[auth.users]]، والـ API مبيوصلش للجدول ده. فيه حلّين: تنسخه في جدول [[members]] (غلطة واحدة في سياسة الجدول ده وكل الإيميلات بره)، أو دالة بتسأل الأول:

~~~sql emails.sql
create function admin_members() returns table (id int, name text, email text)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'admins only' using errcode = '42501'; end if;
  return query select m.id, m.name, u.email from public.members m join auth.users u on u.id = m.id order by m.id;
end $$;
revoke execute on function admin_members() from public, anon;
grant execute on function admin_members() to authenticated;

begin;
select set_config('request.jwt.claim.sub', '1', true) as noha;
set local role authenticated;
select * from admin_members();
savepoint a;
select email from auth.users;
rollback to a;
select set_config('request.jwt.claim.sub', '2', true) as adel;
savepoint b;
select * from admin_members();
rollback to b;
set local role anon;
select * from admin_members();
rollback;
~~~

~~~text الناتج
 noha
------
 1
(1 row)

 id | name |     email
----+------+---------------
  1 | Noha | noha@lab.test
  2 | Adel | adel@lab.test
  3 | Mai  | mai@lab.test
(3 rows)

ERROR:  permission denied for table users
 adel
------
 2
(1 row)

ERROR:  admins only
ERROR:  permission denied for function admin_members
~~~

- الأدمن بيشوف التلاتة من الدالة، ونفس الأدمن لو قرا [[auth.users]] مباشرة بيترفض.
- العضو العادي بيوصل للدالة (هو [[authenticated]])، وأول سطر فيها بيرفضه: [[admins only]].
- الزائر مبيوصلهاش أصلًا.

هنا كتبناها [[plpgsql]] مش [[sql]] عشان محتاجين [[if ... raise]] قبل الاستعلام.

---

## الخلاصة

| الوضع | الحل | اللي لازم تتأكد منه |
|---|---|---|
| الصف سري، وعايز ملخص منه للكل | دالة بـ [[returns table]] | شرط النشر مكتوب جواها، وعدد صفوف المسودة صفر |
| الصف عام، وفيه عمود سري | جدول [[_private]] + trigger بينقل | الزائر بيشوف [[null]]، والصفوف القديمة اتنقلت |
| بيانات للأدمن من جدول مقفول | دالة بأول سطر بيفحص الدور | بحساب عضو عادي: خطأ، مش قايمة فاضية |`,
          lines: [
            R`دالة بتاخد رقم الورشة. البادئة [[p_]] عشان الاسم ميتلخبطش مع عمود بنفس الاسم.`,
            R`الأعمدة اللي هتطلع، ومفيش غيرها. دي الحماية كلها.`,
            R`[[stable]]: بتقرا بس. [[security definer]]: بصلاحيات صاحبها، فبتشوف الصفوف المخفية.`,
            R`اقفلها على الكل الأول، لأن أي دالة جديدة مفتوحة لـ [[public]].`,
            R`وافتحها بالاسم للي محتاجها.`,
          ],
          sol: R`الرد: «السياسة دي بتطلّع [[video_url]] للأربع دروس لزائر من غير حساب، حتى لو الصفحة مبتعرضوش: الناتج فوق طالع من [[set local role anon]]. نعمل دالة [[workshop_outline]] بترجّع العنوان والمدة بس، والسياسة تفضل زي ما هي.»

النواتج من [[postgres:18]] بأدوار معمولة بنفس أسامي Supabase.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في [[outline.sql]] امسح [[and (w.published or public.is_admin())]]. أنهي رقم من أرقام [[outline-test.sql]] هيتغير؟ وهل فيه أي خطأ هيظهر؟`, done: R`قلت الرقم الجديد قبل ما تشغّل.`, sol: R`[[draft_rows]] هتبقى [[1]] بدل [[0]]، ومفيش أي خطأ.

~~~sql
begin;
create or replace function workshop_outline(p_workshop int)
returns table (pos int, title text, minutes int, is_preview boolean)
language sql stable security definer set search_path = '' as $$
  select l.pos, l.title, l.minutes, l.is_preview
  from public.lessons l join public.workshops w on w.id = l.workshop_id
  where w.id = p_workshop order by l.pos
$$;
set local role anon; select count(*) as draft_rows from workshop_outline(2); rollback;
~~~

~~~text الناتج
 draft_rows
------------
          1
(1 row)
~~~

الورشة المسودة بقت مكشوفة لأي حد يخمّن رقمها. جوه [[security definer]] مفيش RLS بتنقذك، فكل شرط كان في السياسة لازم ييجي معاك. وعشان كده الاختبار فيه سطر بيعدّ اللي **مينفعش** يطلع.` },
            { lvl: 'تطبيق', t: R`**ابني:** الزائر محتاج يشوف «فاضل كام مكان» في كل ورشة (الحد ٣ أماكن)، من غير ما يعرف مين اللي حجز. اعمل [[seats_left(p_workshop)]] وجرّبها، واتأكد إن جدول [[seats]] لسه مقفول.`, done: R`الدالة بترجّع [[2]]، والقراية المباشرة صفر صفوف.`, sol: R`~~~sql seats.sql
create function seats_left(p_workshop int) returns bigint
language sql stable security definer set search_path = '' as $$
  select case when published then 3 - (select count(*) from public.seats where workshop_id = p_workshop) end
  from public.workshops where id = p_workshop
$$;
revoke execute on function seats_left(int) from public;
grant execute on function seats_left(int) to anon, authenticated;

begin;
set local role anon;
select seats_left(1) as chair, seats_left(2) as draft_lamp;
select count(*) as direct from seats;
rollback;
~~~

~~~text الناتج
 chair | draft_lamp
-------+------------
     2 |
(1 row)

 direct
--------
      0
(1 row)
~~~

- الدالة بترجّع رقم واحد ([[returns bigint]])، فمفيش أي عمود يتسرب.
- [[case when published]]: المسودة بترجّع [[null]] بدل رقم. لو رجّعت ٣ يبقى الزائر عرف إن فيه ورشة برقم ٢.
- القراية المباشرة [[0]] من غير خطأ: السياسة بتقول «أماكني أنا»، والزائر ملوش أماكن.` },
            { lvl: 'تحدي', t: R`**قارن:** بدل الدالة، اعمل [[view]] فيه نفس الأعمدة الآمنة، وادّي الزائر [[select]] عليه. كام صف هيشوف؟ والمسودة فيهم؟ وبعدين حط على الـ view [[security_invoker = true]] وقارن.`, done: R`رقمين مختلفين، وتفسير لكل واحد.`, sol: R`~~~sql view.sql
create view lesson_list as select id, workshop_id, pos, title, minutes, is_preview from lessons;
grant select on lesson_list to anon;
begin; set local role anon; select count(*) as plain_view, count(*) filter (where workshop_id = 2) as from_draft from lesson_list; rollback;
alter view lesson_list set (security_invoker = true);
begin; set local role anon; select count(*) as invoker_view from lesson_list; rollback;
~~~

~~~text الناتج
 plain_view | from_draft
------------+------------
          5 |          1
(1 row)

 invoker_view
--------------
            1
(1 row)
~~~

- **view عادي:** بيشتغل بصلاحيات اللي عمله، فبيتخطى الـ RLS زي [[security definer]] بالظبط. الزائر شاف ٥ صفوف، ومنهم درس من المسودة. ده باب ناس كتير مش عارفة إنه مفتوح.
- **[[security_invoker = true]]** (من Postgres 15): بيشتغل بصلاحيات اللي بيقرا، فالـ RLS رجعت، والزائر شاف ١. يعني آمن، ومحلّش مشكلتنا.

الـ view العادي ينفع بشرط تكتب جواه [[where published]]، بس هو مبيقدرش يسأل «انت أدمن؟» بوضوح زي الدالة. ولو عندك views قديمة على جداول محمية: راجعهم واحد واحد.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: Row Security Policies", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html" },
            { t: "PostgreSQL Docs: CREATE VIEW (security_invoker)", url: "https://www.postgresql.org/docs/current/sql-createview.html" },
            { t: "Supabase Docs: Database Functions", url: "https://supabase.com/docs/guides/database/functions" },
          ],
        },
        {
          cmd: "كود خصم من أوله لآخره",
          title: R`كود خصم: دالة واحدة بتحسب، وآخر مرة ميتاخدش مرتين، وآخر يوم يفضل شغال لآخره`,
          pre: [{ to: "data/CREATE FUNCTION", why: R`دوال [[plpgsql]]` }, { to: "data/SELECT FOR UPDATE", why: R`قفل الصف، وده اللي بيحل السباق` }, { to: "data/دوال التاريخ", why: R`[[timestamptz]] و [[at time zone]]` }],
          learn: R`تبني كود خصم فيه نسبة أو مبلغ، وحد أدنى، وتاريخين، وعدد مرات، وتختبره بعشر حالات، وتثبت بـ ٨ طلبات في نفس اللحظة إن الكود اللي لمرة واحدة بيتاخد مرة واحدة.`,
          out: R`نفس الاختبار بـ ٨ عملاء مع بعض على كود لمرة واحدة: النسخة الأولى باعت ٨ مرات، والنسخة بسطر [[for update]] باعت مرة.`,
          desc: R`كود الخصم شكله سطر حساب، وهو أكتر حتة في المتجر فيها غلطات بتخسّر فلوس: كود «لأول واحد بس» بياخده تمانية، وكود «لحد ٣١ ديسمبر» بيموت الساعة ٣ الفجر أول اليوم ده، والسعر بعد الخصم بيتحسب في الصفحة مرة وفي الدفع مرة والرقمين مختلفين.

هنبنيه في القاعدة: دالة بتحسب، ودالة بتعمل الطلب، واختبار لكل غلطة من دول.`,
          example: R`select * from coupon_price('SAVE20', 10000);
select make_order('huda', 10000, 'LAST1');
perform 1 from coupons where code = upper(trim(p_code)) for update;
docker exec pg-lab pgbench -U postgres -n -c 8 -j 8 -t 1 -f /tmp/buy.sql postgres`,
          flag: "script",
          try: R`قبل ما تكمّل: كود [[ends_on = '2026-12-31']]، والسيرفر UTC، والعميل في الرياض (UTC+3). اكتب الساعة اللي الكود المفروض يقف فيها بتوقيت السيرفر. وبعدين شغّل [[ends.sql]] وقارن.`,
          deep: {
            why: R`الخصم بيغيّر السعر، يعني كل قواعد «السعر من القاعدة» بتنطبق عليه، وفوقها حاجة السعر العادي مفيهوش: حد أقصى للاستخدام، يعني طلبين بيتنافسوا على آخر مرة. وده بيحصل فعلًا: الكود بيتنشر في بوست والناس بتدخل في نفس الدقيقة.`,
            how: R`دالة [[coupon_price]] بترجّع حاجتين: السعر النهائي، وسبب الرفض لو فيه. الصفحة بتناديها عشان تعرض، ودالة الطلب بتناديها تاني وقت الدفع. مفيش نسختين من الحساب.

والسباق: [[select ... for update]] بيقفل **صف الكود**. اللي بعده بيستنى لحد ما الأول يعمل commit، وساعتها العدّ بتاعه بيشوف طلب الأول.`,
            when: R`أي حاجة ليها «عدد محدود»: أكواد، ومقاعد، وهدايا أول ١٠٠ عميل. ولو مجرد رقم بينقص، الأمر الواحد في درس «atomic UPDATE» أبسط. هنا بنعدّ الطلبات نفسها عشان الطلب الملغي يرجّع المرة بتاعته لوحده.`,
            mistakes: R`تعدّ وبعدين تحفظ من غير قفل. تقارن بـ [[ends_on]] من غير منطقة زمنية. تبعت السعر بعد الخصم من الصفحة. تحط الأكواد في جدول أو ملف إعدادات الزائر بيقراه، فكل الأكواد معروفة. تسيب خانة الكود من غير rate limit، فحد يجرّب آلاف الأكواد (درس «8. Rate limiting» في تاب «الأمان»). وتبعت بوابة الدفع مبلغ صفر لما الخصم ١٠٠٪: الطلب ده بيتأكد من عندك من غير بوابة.`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
run price.sql
~~~

~~~sql setup.sql
create table coupons (
  code text primary key,
  kind text not null check (kind in ('percent', 'fixed')),
  value int not null check (value > 0),
  min_cents int not null default 0,
  max_uses int,
  starts_on date not null, ends_on date not null
);
create table orders (
  id int generated always as identity primary key, who text not null,
  price_cents int not null, final_cents int not null,
  coupon text references coupons, status text not null default 'pending'
);
insert into coupons values
  ('SAVE20',  'percent', 20,    0,     null, '2026-12-01', '2026-12-31'),
  ('MINUS50', 'fixed',   5000,  20000, null, '2026-12-01', '2026-12-31'),
  ('GIFT',    'percent', 100,   0,     null, '2026-12-01', '2026-12-31'),
  ('LAST1',   'percent', 50,    0,     1,    '2026-12-01', '2026-12-31');
~~~

الفلوس كلها بالقرش ([[int]])، زي درس «numeric للفلوس». و [[max_uses]] الفاضية = من غير حد.

---

## ١. دالة واحدة بتحسب

~~~sql price.sql
create function coupon_price(p_code text, p_cents int, p_now timestamptz default now())
returns table (final_cents int, problem text) language plpgsql stable as $$
declare
  c coupons;
  off int;
begin
  select * into c from coupons where code = upper(trim(p_code));
  if not found then return query select p_cents, 'coupon_unknown'; return; end if;

  if p_now < c.starts_on::timestamp at time zone 'Asia/Riyadh' then
    return query select p_cents, 'coupon_not_started'; return; end if;
  if p_now >= (c.ends_on + 1)::timestamp at time zone 'Asia/Riyadh' then
    return query select p_cents, 'coupon_expired'; return; end if;
  if p_cents < c.min_cents then
    return query select p_cents, 'order_too_small'; return; end if;
  if (select count(*) from orders o where o.coupon = c.code and o.status <> 'cancelled') >= c.max_uses then
    return query select p_cents, 'coupon_used_up'; return; end if;

  off := case c.kind when 'percent' then round(p_cents * c.value / 100.0) else c.value end;
  return query select greatest(p_cents - off, 0), null::text;
end $$;
~~~

- [[c coupons]]: متغير شكله صف كامل من جدول [[coupons]]، فبنكتب [[c.kind]] و [[c.value]].
- [[upper(trim(p_code))]]: العميل بينسخ الكود من واتساب ومعاه مسافة، أو بيكتبه صغير.
- [[return query select ...; return;]]: الأولى بتحط صف في النتيجة، والتانية بتخرج من الدالة. من غير التانية كانت هتكمّل وترجّع صفين.
- [[count(*) ... >= c.max_uses]]: لو [[max_uses]] فاضية، المقارنة نتيجتها [[null]]، و [[if null]] مبتدخلش. يعني «من غير حد» شغالة لوحدها.
- [[100.0]] مش [[100]]: القسمة على عدد صحيح في Postgres بترمي الكسر. وبعدها [[round]].
- [[greatest(..., 0)]]: خصم ٥٠ جنيه على حاجة بـ ٣٠ ميطلعش بالسالب.
- [[p_now]]: الوقت داخل من بره وليه قيمة افتراضية. ده اللي هيخلّينا نختبر «آخر دقيقة» من غير ما نستنى ٣١ ديسمبر.

~~~sql cases.sql
with t(what, code, cents, at) as (values
  ('20 percent',         'SAVE20',  9999,  timestamptz '2026-12-10 12:00+03'),
  ('spaces, lowercase',  ' save20', 10000, '2026-12-10 12:00+03'),
  ('fixed amount',       'MINUS50', 30000, '2026-12-10 12:00+03'),
  ('under the minimum',  'MINUS50', 15000, '2026-12-10 12:00+03'),
  ('100 percent',        'GIFT',    30000, '2026-12-10 12:00+03'),
  ('typo',               'SAVE2O',  10000, '2026-12-10 12:00+03'),
  ('day before start',   'SAVE20',  10000, '2026-11-30 23:59+03'),
  ('first minute',       'SAVE20',  10000, '2026-12-01 00:00+03'),
  ('last day, 23:59',    'SAVE20',  10000, '2026-12-31 23:59+03'),
  ('one minute later',   'SAVE20',  10000, '2027-01-01 00:00+03')
)
select what, cents, final_cents, problem from t, coupon_price(code, cents, at);
~~~

~~~text الناتج
       what        | cents | final_cents |      problem
-------------------+-------+-------------+--------------------
 20 percent        |  9999 |        7999 |
 spaces, lowercase | 10000 |        8000 |
 fixed amount      | 30000 |       25000 |
 under the minimum | 15000 |       15000 | order_too_small
 100 percent       | 30000 |           0 |
 typo              | 10000 |       10000 | coupon_unknown
 day before start  | 10000 |       10000 | coupon_not_started
 first minute      | 10000 |        8000 |
 last day, 23:59   | 10000 |        8000 |
 one minute later  | 10000 |       10000 | coupon_expired
(10 rows)
~~~

كل سطر حالة حقيقية. الدالة بترجّع **كود المشكلة** مش جملة، والصفحة هي اللي بتقول «الكود ده خلص».

---

## ٢. آخر يوم

الكود مكتوب عليه «لحد ٣١ ديسمبر». ده اللي بيحصل لو اتقارن التاريخ على طول:

~~~sql ends.sql
set timezone = 'UTC';
select '2026-12-31'::timestamptz as naive_end,
       '2026-12-31'::timestamptz at time zone 'Asia/Riyadh' as on_a_riyadh_clock,
       ('2026-12-31'::date + 1)::timestamp at time zone 'Asia/Riyadh' as real_end_utc;
~~~

~~~text الناتج
       naive_end        |  on_a_riyadh_clock  |      real_end_utc
------------------------+---------------------+------------------------
 2026-12-31 00:00:00+00 | 2026-12-31 03:00:00 | 2026-12-31 21:00:00+00
(1 row)
~~~

[['2026-12-31']] من غير ساعة = **أول** لحظة في اليوم، وبتوقيت السيرفر. على ساعة عميل في الرياض: ٣ الفجر يوم ٣١. الكود بيموت قبل نهاية اليوم بـ ٢١ ساعة. ونفس الفخ في JavaScript:

~~~js ends.mjs
const end = new Date("2026-12-31");
const clock = (d) => d.toLocaleString("en-GB", { timeZone: "Asia/Riyadh" });
console.log("naive end :", clock(end));
console.log("real end  :", clock(new Date("2026-12-31T23:59:59+03:00")));
console.log("noon, last day:", new Date("2026-12-31T12:00:00+03:00") < end ? "valid" : "expired");
~~~

~~~text node ends.mjs
naive end : 31/12/2026, 03:00:00
real end  : 31/12/2026, 23:59:59
noon, last day: expired
~~~

الحل اللي في الدالة بيتقري كده: [[c.ends_on + 1]] يعني اليوم اللي بعده، و [[::timestamp]] منتصف الليل، و [[at time zone 'Asia/Riyadh']] يعني «منتصف الليل ده على ساعة الرياض». والمقارنة [[p_now >=]] كده، فآخر يوم كله جوه. بالطريقة دي مفيش [[23:59:59]] ومفيش ثانية ضايعة. حط منطقة زباينك: [['Africa/Cairo']] لمصر.

---

## ٣. السباق على آخر مرة

[[LAST1]] ليه [[max_uses = 1]]. أول نسخة من دالة الطلب:

~~~sql order-bad.sql
create function make_order(p_who text, p_cents int, p_code text) returns text language plpgsql as $$
declare
  r record;
begin
  select * into r from coupon_price(p_code, p_cents, '2026-12-10 12:00+03');
  if r.problem is not null then return r.problem; end if;
  perform pg_sleep(0.2);   -- the other work a real order does
  insert into orders (who, price_cents, final_cents, coupon) values (p_who, p_cents, r.final_cents, upper(trim(p_code)));
  return 'ok';
end $$;
~~~

شكلها سليم: بتسأل، وبعدين بتحفظ. و [[pg_sleep(0.2)]] مكان الشغل اللي أي طلب حقيقي بيعمله في النص. [[pgbench]] أداة جاهزة في صورة Postgres، هنستخدمها تفتح ٨ اتصالات وتنادي الدالة في نفس اللحظة:

~~~sql buy.sql
select make_order('client ' || :client_id, 10000, 'LAST1');
~~~

~~~bash race.sh
docker cp buy.sql pg-lab:/tmp/buy.sql
docker exec pg-lab pgbench -U postgres -n -c 8 -j 8 -t 1 -f /tmp/buy.sql postgres > pgbench.log 2>&1
run count.sql
~~~

- [[-c 8]]: ٨ عملاء، و [[-j 8]]: كل واحد في thread. و [[-t 1]]: كل عميل مرة واحدة. و [[-f]]: السكربت اللي بينفذه. و [[-n]]: متحاولش تنضّف جداول pgbench (مش عندنا).
- [[:client_id]]: رقم العميل، pgbench بيحطه لوحده.

~~~text bash race.sh
 orders_with_last1
-------------------
                 8
(1 row)
~~~

كود لمرة واحدة اتاخد **٨ مرات**. التمانية عدّوا والرقم لسه صفر، وبعدين التمانية حفظوا.

الإصلاح سطر واحد في أول الدالة:

~~~sql order-good.sql
create or replace function make_order(p_who text, p_cents int, p_code text) returns text language plpgsql as $$
declare
  r record;
begin
  perform 1 from coupons where code = upper(trim(p_code)) for update;   -- one at a time per coupon
  select * into r from coupon_price(p_code, p_cents, '2026-12-10 12:00+03');
  if r.problem is not null then return r.problem; end if;
  perform pg_sleep(0.2);   -- the other work a real order does
  insert into orders (who, price_cents, final_cents, coupon) values (p_who, p_cents, r.final_cents, upper(trim(p_code)));
  return 'ok';
end $$;
~~~

[[perform 1 ... for update]] بيقفل صف الكود. ([[perform]] = نفّذ استعلام ومش عايز نتيجته.) السبعة التانيين بيقفوا على السطر ده، وكل واحد لما دوره ييجي بيعدّ من الأول. امسح الطلبات ([[delete from orders]]) وأعد:

~~~text bash race.sh بعد الإصلاح
 orders_with_last1
-------------------
                 1
(1 row)
~~~

القفل على كود واحد: ناس بأكواد مختلفة مبيستنوش بعض.

**اللي اترفض:** قفل الجدول كله ([[lock table]]) بيوقّف كل المتجر. و «نتأكد بعد الحفظ ونلغي الزيادة» بيبعت لعميل إيميل «مبروك» وبعده «معلش». وعمود [[used_count]] بيتزوّد شغال (atomic UPDATE)، بس محتاج حد يفتكر ينقّصه مع كل إلغاء. هنا بنعدّ الطلبات اللي مش ملغية، فالإلغاء بيرجّع المرة لوحده:

~~~sql release.sql
update orders set status = 'cancelled' where coupon = 'LAST1';
select make_order('omar', 10000, 'LAST1') as omar, make_order('mai', 10000, 'LAST1') as mai;
~~~

~~~text الناتج
 omar |      mai
------+----------------
 ok   | coupon_used_up
(1 row)
~~~

---

## ٤. تزوّد parameter على دالة شغالة

عندك [[quote(p_cents)]] والموقع القديم بيناديها، وعايز تزوّد كود الخصم بقيمة افتراضية:

~~~sql signature.sql
create function quote(p_cents int) returns int language sql as 'select p_cents';
create function quote(p_cents int, p_code text default null) returns int language sql as
  'select final_cents from coupon_price(coalesce(p_code, ''''), p_cents, ''2026-12-10 12:00+03'')';
select quote(10000);

begin;
drop function quote(int);
drop function quote(int, text);
create function quote(p_cents int, p_code text default null) returns int language sql as
  'select final_cents from coupon_price(coalesce(p_code, ''''), p_cents, ''2026-12-10 12:00+03'')';
commit;
select quote(10000) as old_call, quote(10000, 'SAVE20') as new_call;
~~~

~~~text الناتج
ERROR:  function quote(integer) is not unique
LINE 1: select quote(10000);
               ^
HINT:  Could not choose a best candidate function. You might need to add explicit type casts.
 old_call | new_call
----------+----------
    10000 |     8000
(1 row)
~~~

Postgres بيعتبر الدالتين مختلفتين لأن الـ parameters مختلفة ([[overloading]])، و [[create or replace]] نفسها مكانتش هتستبدل القديمة. فالنداء القديم بقى ينفع للاتنين ومش عارف يختار، والموقع **القديم** هو اللي وقع. الحل: [[drop]] و [[create]] في نفس الـ transaction، ومحدش يشوف لحظة من غير دالة.

---

## ٥. مين ينادي دالة الطلب

الدالة دي السيرفر بس هو اللي يناديها. قفلناها على الكل... وقفلناها على السيرفر معاهم:

~~~sql perms.sql
create role anon nologin; create role service_role nologin;
select has_function_privilege('service_role', 'make_order(text,int,text)', 'execute') as before;
revoke execute on function make_order(text, int, text) from public;
select has_function_privilege('anon', 'make_order(text,int,text)', 'execute') as anon,
       has_function_privilege('service_role', 'make_order(text,int,text)', 'execute') as server;
grant execute on function make_order(text, int, text) to service_role;
select has_function_privilege('service_role', 'make_order(text,int,text)', 'execute') as server_now;
select proacl from pg_proc where proname = 'make_order';
~~~

~~~text الناتج
 before
--------
 t
(1 row)

 anon | server
------+--------
 f    | f
(1 row)

 server_now
------------
 t
(1 row)

                    proacl
-----------------------------------------------
 {postgres=X/postgres,service_role=X/postgres}
(1 row)
~~~

[[service_role]] (دور السيرفر في Supabase) كان بياخد الصلاحية من [[public]]، زيه زي الكل. بعد أي [[revoke ... from public]] اسأل بـ [[has_function_privilege]] عن اللي **لازم** يفضل شغال، مش بس اللي لازم يتقفل. و [[proacl]] = قايمة الصلاحيات الحقيقية: [[X]] يعني تنفيذ، والاسم اللي بعد الـ [[/]] هو اللي ادّاها.

---

## الخلاصة

| الغلطة | بتبان إمتى | الحارس |
|---|---|---|
| السعر بعد الخصم جاي من الصفحة | حد فتح الـ console | الطلب بينادي [[coupon_price]] بنفسه |
| عدّ وبعدين حفظ | أول بوست ناجح | [[for update]] على صف الكود |
| تاريخ من غير منطقة | آخر يوم الصبح | [[(ends_on + 1) at time zone]] |
| دالتين بنفس الاسم | بعد الـ migration على طول | [[drop]] + [[create]] في transaction |`,
          lines: [
            R`السعر النهائي وسبب الرفض. الصفحة بتناديها كل ما العميل يكتب كود.`,
            R`بتعمل الطلب فعلًا، وبتعيد الحساب جواها. السعر مش [[parameter]] جاي من الصفحة.`,
            R`السطر اللي بيمنع السباق: اقفل صف الكود لحد آخر الـ transaction.`,
            R`٨ عملاء في نفس اللحظة. ده الاختبار اللي بيفرّق بين النسختين.`,
          ],
          sol: R`الكود المفروض يقف الساعة [[21:00]] UTC يوم ٣١، يعني منتصف الليل بين ٣١ ديسمبر و ١ يناير على ساعة الرياض. والمقارنة العادية بتوقفه [[00:00]] UTC يوم ٣١: قبلها بـ ٢١ ساعة.

اتشغّل على [[postgres:18]] و Node 24. عدد الـ ٨ في النسخة الغلط ممكن يطلع ٧ أو أقل على جهاز بطيء، المهم إنه أكبر من واحد.`,
          check: {
            lang: "sql",
            setup: R`CREATE TABLE coupons (code text, percent int, ends_on date); INSERT INTO coupons VALUES ('SAVE20', 20, '2026-12-31'), ('SPRING', 10, '2026-04-30');`,
            starter: R`-- كام كود لسه شغال الساعة 8 بالليل يوم 31 ديسمبر على ساعة الرياض؟ صلّح الشرط
SELECT code FROM coupons
WHERE timestamptz '2026-12-31 20:00+03' < ends_on::timestamptz;`,
            expect: [["SAVE20"]],
            solution: R`SELECT code FROM coupons
WHERE timestamptz '2026-12-31 20:00+03' < (ends_on + 1)::timestamp AT TIME ZONE 'Asia/Riyadh';`
          },
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في [[coupon_price]] غيّر [[p_cents * c.value / 100.0]] لـ [[/ 100]]، ونادي [[SAVE20]] على ٩٩٩٩. الناتج هيفرق كام قرش؟ وفي صالح مين؟`, done: R`كتبت الرقمين قبل التشغيل.`, sol: R`~~~sql
select 9999 * 20 / 100 as int_division, 9999 * 20 / 100.0 as real_value, round(9999 * 20 / 100.0) as rounded;
~~~

~~~text الناتج
 int_division |      real_value       | rounded
--------------+-----------------------+---------
         1999 | 1999.8000000000000000 |    2000
(1 row)
~~~

القسمة الصحيحة بترمي الكسر: الخصم ١٩٩٩ بدل ٢٠٠٠، والعميل بيدفع ٨٠٠٠ بدل ٧٩٩٩. قرش في صالح المتجر، ومحدش هيشتكي منه. المشكلة لما الصفحة حاسباه بـ [[Math.round]] وعارضة ٧٩.٩٩ والفاتورة ٨٠.٠٠: رقمين مختلفين، وده اللي العميل بيشتكي منه. دالة واحدة = رقم واحد.` },
            { lvl: 'تطبيق', t: R`**ابني:** «الكود مرة واحدة لكل عميل». امنعها في القاعدة من غير كود، ومن غير ما تمنع نفس العميل يعمل طلبات من غير كود، والطلب الملغي ميتحسبش.`, done: R`تاني طلب بنفس الكود لنفس العميل اترفض، وطلبين من غير كود عدّوا.`, sol: R`~~~sql once.sql
create unique index one_coupon_per_person on orders (who, coupon) where coupon is not null and status <> 'cancelled';
insert into orders (who, price_cents, final_cents, coupon) values ('huda', 10000, 8000, 'SAVE20');
insert into orders (who, price_cents, final_cents, coupon) values ('huda', 10000, 8000, 'SAVE20');
insert into orders (who, price_cents, final_cents, coupon) values ('huda', 10000, 10000, null), ('huda', 7000, 7000, null) returning id, coupon;
~~~

~~~text الناتج
ERROR:  duplicate key value violates unique constraint "one_coupon_per_person"
DETAIL:  Key (who, coupon)=(huda, SAVE20) already exists.
 id | coupon
----+--------
 13 |
 14 |
(2 rows)
~~~

[[unique index ... where]] اسمه partial index: القيد شغال على الصفوف اللي الشرط بتاعها متحقق بس. من غير الشرط على [[status]]، عميل لغى طلبه كان هيتحرم من الكود للأبد.

وده بيحل السباق كمان من غير [[for update]]: لو نفس العميل داس مرتين، القاعدة هي اللي بترفض. وخد بالك إن [[who]] لازم يبقى رقم الحساب: لو إيميل مكتوب بإيده، [[huda@]] و [[Huda@]] اتنين.` },
            { lvl: 'تحدي', t: R`**قيس:** عندك ٥٠ عميل على كود [[max_uses = 20]]. عدّل السباق وشغّله على النسخة الصح، واثبت حاجتين: اتباع ٢٠ بالظبط، والـ ٣٠ التانيين أخدوا [[coupon_used_up]] مش error. وقيس الوقت الكلي، وفسّره.`, done: R`رقمين (٢٠ و ٣٠) ووقت، وجملة بتفسّر الوقت.`, sol: R`~~~bash race50.sh
cat > prep.sql <<'SQL'
insert into coupons values ('FIRST20', 'percent', 50, 0, 20, '2026-12-01', '2026-12-31');
create table answers (reply text);
SQL
run prep.sql
echo "insert into answers select make_order('client ' || :client_id, 10000, 'FIRST20');" > buy50.sql
docker cp buy50.sql pg-lab:/tmp/buy50.sql
time docker exec pg-lab pgbench -U postgres -n -c 50 -j 8 -t 1 -f /tmp/buy50.sql postgres > pgbench.log 2>&1
echo "select reply, count(*) from answers group by reply order by 2;" > answers.sql
run answers.sql
~~~

~~~text bash race50.sh (سطر الوقت من سطر real بتاع time)
4.6 seconds
     reply      | count
----------------+-------
 ok             |    20
 coupon_used_up |    30
(2 rows)
~~~

- كل نداء جوه [[insert ... select]] عشان يسجّل رده في جدول [[answers]]، وبعدين عدّينا.
- الوقت: كل طلب ناجح ماسك القفل ٠٫٢ ثانية، والناس بتقف طابور على **نفس الصف**، فـ ٢٠ طلب ناجح لازم ياخدوا حوالي ٤ ثواني. والـ ٣٠ اللي بعدهم بيترفضوا بسرعة، لأنهم بيخرجوا قبل [[pg_sleep]].

يعني القفل ليه تمن. الحل مش إنك تشيله: قلّل الشغل اللي بيحصل وانت ماسكه (نداء بوابة الدفع والإيميل يبقوا **بعد** الـ commit).` },
          ],
          ref: [
            { t: "PostgreSQL Docs: Explicit Locking (row-level locks)", url: "https://www.postgresql.org/docs/current/explicit-locking.html" },
            { t: "PostgreSQL Docs: Date/Time Functions, AT TIME ZONE", url: "https://www.postgresql.org/docs/current/functions-datetime.html" },
            { t: "PostgreSQL Docs: Function Overloading", url: "https://www.postgresql.org/docs/current/xfunc-overload.html" },
            { t: "PostgreSQL Docs: pgbench", url: "https://www.postgresql.org/docs/current/pgbench.html" },
          ],
        },
        {
          cmd: "شامل الضريبة",
          title: R`السعر «شامل الضريبة»: ترجع لأصله إزاي، وليه مجموع الفاتورة بيفرق قرش`,
          pre: [{ to: "data/numeric للفلوس", why: R`ليه الفلوس مش [[float]]، وليه بنخزنها بالقرش` }],
          learn: R`تطلّع السعر قبل الضريبة من الإجمالي صح، وتختار «سعر أساسي + نسبة خصم» بيوصّلوا للرقم اللي عايزه بالظبط، وتتأكد إن رقم الكارت هو رقم الدفع.`,
          out: R`٤٦٠ شامل ١٥٪ أصلها [[400.00]] مش [[391.00]]. ومن كل مليون إجمالي ممكن، ١٣٠٤٣٥ رقم زي [[99.01]] مستحيل يطلع من نظام بيخزّن قبل الضريبة.`,
          desc: R`صاحب متجر قال: «عايز الباقة بـ ٤٢٠ شامل الضريبة». النظام بيخزّن السعر **قبل** الضريبة وبيضيفها وقت الدفع. حد شال ١٥٪ من ٤٢٠ وكتب ٣٥٧، فالعميل دفع ٤١٠٫٥٥.

الغلطة إن الـ ١٥٪ محسوبة من السعر قبل الضريبة، مش من الإجمالي. الصح قسمة: ٤٢٠ ÷ ١٫١٥. والباقي في الدرس عن القرش اللي بيضيع في التقريب.`,
          example: R`import { fromTotal, withTax } from "./tax.mjs";
const { net, tax } = fromTotal(42000, 15);
console.log(net, tax);
console.log(withTax(net, 15) === 42000);`,
          flag: "script",
          try: R`من غير ما تشغّل حاجة: سعر ١١٤ شامل ضريبة ١٤٪. كام قبل الضريبة؟ وكام لو حد شال ١٤٪؟ وبعدين افتح أي فاتورة عندك وشوف: «الإجمالي قبل الضريبة» × النسبة = الضريبة المكتوبة؟`,
          deep: {
            why: R`الرقم ده بيظهر في تلات حتت: كارت المنتج، وصفحة الدفع، والفاتورة. لو كل واحدة حسبته بطريقتها، العميل بيشوف ٤٢٠ ويدفع ٤١٠٫٥٥ أو ٤٢٠٫٠١، ويبعت لك صورة.`,
            how: R`الضريبة نسبة من الأصل: [[الإجمالي = الأصل × (1 + النسبة)]]. فالرجوع قسمة: [[الأصل = الإجمالي ÷ (1 + النسبة)]]. طرح النسبة من الإجمالي بيشيل ١٥٪ من رقم أكبر، فبيشيل زيادة.

والأصل غالبًا بيطلع بكسر طويل ([[365.2173...]])، ولازم يتقرّب لقرش. التقريب بيضيّع حتة صغيرة، وعشان كده فيه إجماليات مفيش أصل بيوصّل لها.`,
            when: R`أي شاشة فيها سعر وضريبة. وقبل ما تكتب كود، اسأل سؤالين: السعر المتخزّن قبل ولا بعد الضريبة؟ والكارت بيعرض أنهي واحد؟ واكتب الإجابة جنب العمود في القاعدة.`,
            mistakes: R`[[total * 0.85]]. تحسب الضريبة بـ [[float]] وتقارن بـ [[===]]. تحسبها في الواجهة مرة وفي السيرفر مرة. تخزّن الأصل المتقرّب وتستنى يرجع لأي إجمالي. وتكتب سعر مشطوب محدش دفعه قبل كده عشان الخصم يبان كبير: في بلاد كتير ده مخالف لقوانين حماية المستهلك، اسأل قبل ما تعمله.`
          },
          teach: R`## ١. الغلط والصح جنب بعض

~~~js wrong.mjs
const RATE = 0.15;
for (const total of [460, 420, 690]) {
  const wrong = total * (1 - RATE);
  const right = total / (1 + RATE);
  console.log(total, "| minus 15%:", wrong.toFixed(2), "-> customer pays", (wrong * (1 + RATE)).toFixed(2),
    "| divided:", right.toFixed(2), "-> customer pays", (right * (1 + RATE)).toFixed(2));
}
~~~

~~~text node wrong.mjs
460 | minus 15%: 391.00 -> customer pays 449.65 | divided: 400.00 -> customer pays 460.00
420 | minus 15%: 357.00 -> customer pays 410.55 | divided: 365.22 -> customer pays 420.00
690 | minus 15%: 586.50 -> customer pays 674.47 | divided: 600.00 -> customer pays 690.00
~~~

اقرا أول سطر: ٤٦٠ ناقص ١٥٪ = ٣٩١. ولما النظام ضاف عليها ١٥٪ رجعت ٤٤٩٫٦٥، مش ٤٦٠. أما ٤٦٠ ÷ ١٫١٥ = ٤٠٠، والـ ١٥٪ بتاعتها ٦٠، والمجموع ٤٦٠.

طريقة تحفظها: لو السعر **زاد** ١٥٪ وبعدين **نقص** ١٥٪، مش بيرجع لمكانه، لأن النقص اتحسب من رقم أكبر.

(النسبة هنا ١٥٪ كمثال. حط نسبة بلدك ونوع منتجك.)

---

## ٢. دالتين، بالقرش

~~~js tax.mjs
// all money in halalas/piasters (integers), rate in whole percent
export const taxOf = (net, rate) => Math.round((net * rate) / 100);
export const withTax = (net, rate) => net + taxOf(net, rate);
export function fromTotal(total, rate) {
  const net = Math.round((total * 100) / (100 + rate));
  return { net, tax: total - net, total };
}
~~~

- كل الأرقام عدد صحيح من القروش: ٤٢٠ جنيه = [[42000]]. درس «numeric للفلوس» فيه السبب.
- [[fromTotal]]: الإجمالي × ١٠٠ ÷ ١١٥، وده نفس القسمة على ١٫١٥ من غير كسر في النسبة.
- **[[tax: total - net]]**: الضريبة بالطرح مش بحساب تاني. كده الأصل + الضريبة = الإجمالي دايمًا، ومفيش قرش بيقع بينهم.

ليه مش أرقام عادية بكسور؟

~~~js float.mjs
console.log(1953.33 * 0.3, 0.1 + 0.2, 1.005 * 100);
console.log((1.005).toFixed(2), "|", (585.9989999999999).toFixed(2));
~~~

~~~text node float.mjs
585.9989999999999 0.30000000000000004 100.49999999999999
1.00 | 586.00
~~~

[[1953.33 × 0.3]] المفروض ٥٨٥٫٩٩٩، وطلع بديل طويل ليه. والأخطر [[(1.005).toFixed(2)]]: طلعت ١٫٠٠ مش ١٫٠١، لأن الكمبيوتر مخزّن ١٫٠٠٥ أقل بشعرة. التقريب نفسه بيغلط لو الرقم داخل [[float]].

---

## ٣. فيه أرقام مستحيلة

لو النظام بيخزّن الأصل وبيضيف الضريبة، هل يقدر يوصل لأي إجمالي؟ جرّبنا كل رقم من قرش لـ ١٠ آلاف:

~~~js split.mjs
import { fromTotal, withTax } from "./tax.mjs";
const money = (c) => (c / 100).toFixed(2);
for (const total of [46000, 42000, 9999]) {
  const r = fromTotal(total, 15);
  console.log(money(total), "= net", money(r.net), "+ tax", money(r.tax), "| net back to total:", money(withTax(r.net, 15)));
}
const lost = [];
for (let total = 1; total <= 1_000_000; total++) if (withTax(fromTotal(total, 15).net, 15) !== total) lost.push(total);
console.log("totals up to 10000.00 with no matching net:", lost.length, "like", lost.filter((t) => t > 9900).slice(0, 3).map(money).join(", "));
~~~

~~~text node split.mjs
460.00 = net 400.00 + tax 60.00 | net back to total: 460.00
420.00 = net 365.22 + tax 54.78 | net back to total: 420.00
99.99 = net 86.95 + tax 13.04 | net back to total: 99.99
totals up to 10000.00 with no matching net: 130435 like 99.01, 99.09, 99.17
~~~

- الأرقام اللي فوق رجعت مظبوطة.
- **١٣٠٤٣٥** رقم من المليون (١٣٪) مفيش أصل بالقرش بيوصّل لهم. مثلًا ٩٩٫٠١: أصل ٨٦٫١٠ بيدّي ٩٩٫٠٢، و ٨٦٫٠٩ بيدّي ٩٩٫٠٠. مش غلطة في الكود، ده حساب.

يعني لو صاحب الشغل طلب رقم منهم، عندك اختيارين: تخزّن **الإجمالي** وتطلّع الأصل منه وقت الفاتورة ([[fromTotal]])، أو تقوله أقرب رقم. والأول أنضف لو كل أسعارك «شامل».

---

## ٤. سعر أساسي + نسبة خصم

لوحات كتير بتخزّن سعر أساسي ونسبة خصم صحيحة، والسعر النهائي نتيجة. عايز النهائي ٤٦٠ شامل: أنهي أساسي وأنهي خصم؟

~~~js pick.mjs
// the shop stores: base price + whole discount percent. Which pairs give exactly this total?
import { fromTotal, withTax } from "./tax.mjs";
const money = (c) => (c / 100).toFixed(2);
const total = Math.round(Number(process.argv[2]) * 100), rate = 15;
const { net } = fromTotal(total, rate);
console.log("net", money(net));
for (let off = 0; off <= 80; off += 5) {
  const base = Math.round((net * 100) / (100 - off));
  const paid = withTax(base - Math.round((base * off) / 100), rate);
  const round = base % 100 === 0 ? "  <- whole number" : "";
  if (paid === total) console.log(String(off).padStart(2) + "% off", money(base).padStart(8), "| crossed out with tax:", money(withTax(base, rate)) + round);
  else console.log(String(off).padStart(2) + "% off", money(base).padStart(8), "| pays", money(paid), "not", money(total));
}
~~~

[[process.argv[2]]] أول كلمة بعد اسم الملف في الأمر. والحسبة بالعكس: الأساسي = الأصل ÷ (١ − الخصم). وبعدين [[paid]] بتمشي في نفس طريق الدفع الحقيقي (خصم، تقريب، ضريبة، تقريب) وتتأكد إنها وصلت للرقم.

~~~text node pick.mjs 460
net 400.00
 0% off   400.00 | crossed out with tax: 460.00  <- whole number
 5% off   421.05 | crossed out with tax: 484.21
10% off   444.44 | crossed out with tax: 511.11
15% off   470.59 | crossed out with tax: 541.18
20% off   500.00 | crossed out with tax: 575.00  <- whole number
25% off   533.33 | crossed out with tax: 613.33
30% off   571.43 | crossed out with tax: 657.14
35% off   615.38 | crossed out with tax: 707.69
40% off   666.67 | crossed out with tax: 766.67
45% off   727.27 | crossed out with tax: 836.36
50% off   800.00 | crossed out with tax: 920.00  <- whole number
55% off   888.89 | crossed out with tax: 1022.22
60% off  1000.00 | crossed out with tax: 1150.00  <- whole number
65% off  1142.86 | crossed out with tax: 1314.29
70% off  1333.33 | crossed out with tax: 1533.33
75% off  1600.00 | crossed out with tax: 1840.00  <- whole number
80% off  2000.00 | crossed out with tax: 2300.00  <- whole number
~~~

اللي قدامهم [[whole number]] ينفعوا يتكتبوا في اللوحة نضاف: أساسي ٥٠٠ بخصم ٢٠٪. ومع ٩٩٫٠١ الأداة بتقول الحقيقة:

~~~text node pick.mjs 99.01
net 86.10
 0% off    86.10 | pays 99.02 not 99.01
 5% off    90.63 | pays 99.02 not 99.01
10% off    95.67 | pays 99.02 not 99.01
~~~

---

## ٥. فاتورة فيها كذا صنف

~~~js lines.mjs
import { taxOf } from "./tax.mjs";
const items = [110, 110, 110];                      // three things at 1.10
const perLine = items.reduce((sum, net) => sum + taxOf(net, 15), 0);
const onTotal = taxOf(items.reduce((a, b) => a + b, 0), 15);
console.log("tax per line:", perLine, "| tax on the sum:", onTotal);
~~~

~~~text node lines.mjs
tax per line: 51 | tax on the sum: 50
~~~

تلات حاجات بـ ١٫١٠. لو قرّبت الضريبة على كل سطر وجمعت: ٥١ قرش. ولو جمعت وبعدين حسبت: ٥٠. الاتنين طريقتين معروفتين، والمهم **واحدة** في النظام كله. أنهي واحدة؟ بيحددها نظام الفواتير في بلدك أو المحاسب، مش المبرمج.

---

## التأكيد: الكارت = الدفع

~~~js card.mjs
import { withTax } from "./tax.mjs";
const plan = { id: "p90", base: 121740, off: 70 };           // what the dashboard stores
const net = plan.base - Math.round((plan.base * plan.off) / 100);
const card = { was: withTax(plan.base, 15), now: withTax(net, 15) };
const checkout = { net, tax: withTax(net, 15) - net, total: withTax(net, 15) };
console.log("card    ", card);
console.log("checkout", checkout);
console.log(card.now === checkout.total ? "same number" : "DIFFERENT");
~~~

~~~text node card.mjs
card     { was: 140001, now: 42000 }
checkout { net: 36522, tax: 5478, total: 42000 }
same number
~~~

الاتنين بينادوا نفس [[withTax]]. لو صفحة المنتج في الواجهة وصفحة الدفع في السيرفر، خلّي السيرفر يبعت الرقمين جاهزين. وقبل ما تقول «خلصت»، افتح صفحة الدفع الحقيقية لكل باقة وقارن الرقم بالكارت.

وعشان متتكررش، اختبار مش بيقارن أمثلة بس، بيلف على آلاف الأرقام:

~~~js tax.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { fromTotal, withTax } from "./tax.mjs";

test("known totals", () => {
  assert.deepEqual(fromTotal(46000, 15), { net: 40000, tax: 6000, total: 46000 });
  assert.deepEqual(fromTotal(0, 15), { net: 0, tax: 0, total: 0 });
  assert.equal(fromTotal(11400, 14).net, 10000);
});
test("net + tax is the total, always", () => {
  for (let t = 1; t < 50000; t++) { const r = fromTotal(t, 15); assert.equal(r.net + r.tax, t); }
});
test("adding tax then taking it out gives the same net", () => {
  for (let n = 1; n < 50000; n++) assert.equal(fromTotal(withTax(n, 15), 15).net, n);
});
~~~

~~~text node --test (من غير الأزمنة)
✔ known totals
✔ net + tax is the total, always
✔ adding tax then taking it out gives the same net
ℹ tests 3
ℹ pass 3
ℹ fail 0
~~~

الاختبار التالت مهم: الأصل اللي بتضيف عليه الضريبة وترجع تشيلها لازم يطلع هو هو. ده بيثبت إن الفاتورة لما تتقري تاني مش هتتغير.

---

## الخلاصة

| معاك | عايز | الحساب |
|---|---|---|
| الأصل | الإجمالي | الأصل × ١٫١٥ |
| الإجمالي | الأصل | الإجمالي **÷** ١٫١٥ |
| الأصل المطلوب والخصم | الأساسي | الأصل ÷ (١ − الخصم) |
| الإجمالي والأصل | الضريبة | طرح، مش حساب تاني |`,
          lines: [
            R`الدالتين من ملف واحد بيستخدمه الكارت والدفع والفاتورة.`,
            R`٤٢٠ جنيه بالقرش، ونسبة ١٥. بترجّع الأصل والضريبة مع بعض.`,
            R`[[36522 5478]]، يعني ٣٦٥٫٢٢ + ٥٤٫٧٨.`,
            R`الاختبار الحقيقي: الأصل ده لما النظام يضيف عليه الضريبة، يرجع ٤٢٠ بالظبط؟ [[true]].`,
          ],
          sol: R`١١٤ ÷ ١٫١٤ = [[100]]. ولو حد شال ١٤٪: [[98.04]]، والعميل هيدفع [[111.77]].

الفاتورة: لو «قبل الضريبة × النسبة» فرق قرش عن المكتوب، غالبًا الضريبة متقرّبة على كل سطر (الخطوة ٥)، ودي مش غلطة.

اتشغّل على Node 24.`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح:** زميل كتب في SQL [[select total * 0.85 as net]]. اكتب الاستعلام الصح لـ ٤٦٠ و ٤٢٠ و ٩٩٫٠١، ومعاه عمود [[back]] بيضيف الضريبة تاني. أنهي صف [[back]] فيه مش زي [[total]]؟`, done: R`تلات صفوف، وواحد بس مختلف وانت عارف ليه.`, sol: R`~~~sql sql.sql
select total, round(total / 1.15, 2) as net, total - round(total / 1.15, 2) as tax,
       round(round(total / 1.15, 2) * 1.15, 2) as back
from (values (460.00), (420.00), (99.01)) t(total);
~~~

~~~text الناتج
 total  |  net   |  tax  |  back
--------+--------+-------+--------
 460.00 | 400.00 | 60.00 | 460.00
 420.00 | 365.22 | 54.78 | 420.00
  99.01 |  86.10 | 12.91 |  99.02
(3 rows)
~~~

الصف التالت: ٩٩٫٠١ بترجع ٩٩٫٠٢. ده من الأرقام المستحيلة في الخطوة ٣. الحساب صح، والمشكلة في اختيار الرقم.

[[numeric]] في Postgres دقيق، فـ [[round(x, 2)]] عليه مظبوط. و [[(values ...) t(total)]] جدول صغير في السطر، بدل ما تعمل [[create table]] عشان تلات أرقام.` },
            { lvl: 'تطبيق', t: R`**حلّها:** صاحب الشغل: «عايز ٤٢٠ شامل، والخصم يبان ٧٠٪». هات السعر الأساسي اللي يتكتب في اللوحة والسعر المشطوب. وبعدين جرّب تكتب الأساسي مقرّب لأقرب جنيه: العميل هيدفع كام؟`, done: R`رقم أساسي بيوصّل لـ ٤٢٠ بالظبط، ورقم تاني بيقول التقريب خسّرك أو زوّدك كام.`, sol: R`~~~bash
node pick.mjs 420 | grep "^70%"
~~~

~~~text الناتج
70% off  1217.40 | crossed out with tax: 1400.01
~~~

الأساسي [[1217.40]]، والمشطوب [[1400.01]]. ولو اتكتب ١٢١٧ بس: ١٢١٧ × ٠٫٣ = ٣٦٥٫١٠، وبالضريبة **٤١٩٫٨٧**. ٤٠ قرش في خانة الأساسي بقوا ١٣ قرش في الدفع، والإعلان مكتوب عليه ٤٢٠.

~~~js
import { withTax } from "./tax.mjs";
console.log(withTax(121700 - Math.round(121700 * 0.7), 15));   // 41987
~~~

الغلطة الشائعة: تقرّب الرقم في النص عشان شكله أنضف. قرّب مرة واحدة، في الآخر.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اكتب دالة [[splitDiscount(lines, off)]] بتوزّع خصم إجمالي (بالقرش) على أصناف الفاتورة بنسبة أسعارها، بشرط مجموع الأنصبة = الخصم بالظبط، ومفيش صنف ياخد خصم أكبر من سعره. واكتبلها اختبار بألف فاتورة عشوائية.`, done: R`الألف فاتورة عدّوا، ولو شلت خطوة توزيع الباقي الاختبار بيقع.`, sol: R`~~~js discount.mjs
export function splitDiscount(prices, off) {
  const sum = prices.reduce((a, b) => a + b, 0);
  if (off > sum) throw new RangeError("discount is bigger than the invoice");
  const exact = prices.map((p) => (sum ? (p * off) / sum : 0));
  const share = exact.map(Math.floor);
  let left = off - share.reduce((a, b) => a + b, 0);
  const byRest = exact.map((x, i) => [x - share[i], i]).sort((a, b) => b[0] - a[0]);
  for (const [, i] of byRest) { if (left === 0) break; share[i]++; left--; }
  return share;
}

console.log(splitDiscount([110, 110, 110], 100));
const rand = (n) => Math.floor(Math.random() * n);
let bad = 0, roundBad = 0;
for (let k = 0; k < 1000; k++) {
  const prices = Array.from({ length: 1 + rand(9) }, () => 1 + rand(50000));
  const sum = prices.reduce((a, b) => a + b, 0), off = rand(sum + 1);
  const share = splitDiscount(prices, off);
  if (share.reduce((a, b) => a + b, 0) !== off || share.some((s, i) => s < 0 || s > prices[i])) bad++;
  if (prices.reduce((a, p) => a + Math.round((p * off) / sum), 0) !== off) roundBad++;
}
console.log("broken invoices:", bad, "| with Math.round only:", roundBad > 300 ? "hundreds" : roundBad);
~~~

~~~text node discount.mjs
[ 34, 33, 33 ]
broken invoices: 0 | with Math.round only: hundreds
~~~

- [[Math.floor]] لكل نصيب: المجموع بيطلع أقل من الخصم أو يساويه، عمره ما يزيد.
- الباقي (أقل من عدد الأصناف) بيتوزّع قرش قرش على اللي كسره أكبر. دي طريقة «أكبر باقي».
- النسخة اللي بـ [[Math.round]] بس مجموعها مش مظبوط في فواتير كتير: دي الفواتير اللي المحاسب هيرجّعها لك.
- الاختبار مش بيقول «الناتج كذا»، بيقول «القاعدة دي متتكسرش». ده بيلاقي حالات مكنتش هتفكر فيها.` },
          ],
          ref: [
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
            { t: "PostgreSQL Docs: Numeric Types", url: "https://www.postgresql.org/docs/current/datatype-numeric.html" },
            { t: "MDN: Number.prototype.toFixed()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const withTax = (net, rate) => net + Math.round((net * rate) / 100);
const fromTotal = (total, rate) => Math.round((total * 100) / (100 + rate));
let lost = 0, wrongBack = 0;
for (let t = 1; t <= 1_000_000; t++) if (withTax(fromTotal(t, 15), 15) !== t) lost++;
for (let n = 1; n < 50000; n++) if (fromTotal(withTax(n, 15), 15) !== n) wrongBack++;
console.log("net of 460:", fromTotal(46000, 15), "| unreachable:", lost, "| nets that change:", wrongBack);
console.log("99.01 comes back as", withTax(fromTotal(9901, 15), 15));
console.log((1.005).toFixed(2));`, expect: [R`net of 460: 40000 | unreachable: 130435 | nets that change: 0`, R`99.01 comes back as 9902`, R`1.00`] },
          ],
        },
      ]
    }
]);
