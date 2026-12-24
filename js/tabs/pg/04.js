// تكملة تاب pg: قضايا من شغل على قواعد شغالة (شرح حقول الدرس في js/tabs/pg/01.js)
MORE("pg", [
    {
      t: "قضايا: تعديل على قاعدة شغالة",
      l: 3,
      n: "قاعدة عليها ناس وبيانات قديمة، وعايز تغيّر فيها: إزاي تجرّب من غير أثر، وتعرف مين بيشاور على إيه، وتعدّل بالجملة من غير ما القديم يتكسر، وتتأكد إن الأمر عمل حاجة أصلًا",
      goal: [R`قبل أي تعديل على قاعدة حقيقية عندك تلات حاجات: تجربة بترجع لوحدها، ونسخة تتقارن بيها، ورقم بيقول اتغير إيه بالظبط.`],
      items: [
        {
          cmd: "نجح ومعملش حاجة",
          title: R`الأمر خلص من غير خطأ ومفيش حاجة اتغيرت: خمس أوامر بتسكت، وإزاي تخليها تتكلم`,
          pre: [{ to: "data/NULL", why: R`كل عملية مع [[NULL]] نتيجتها [[NULL]]` }, { to: "data/ON CONFLICT", why: R`[[do nothing]] و [[excluded]]` }],
          learn: R`تتأكد من **أثر** الأمر مش من كلمة النجاح: عدد الصفوف اللي رجعت، وقيمة العداد نفسه، وأول خطأ في السلسلة.`,
          out: R`[[setval]] رجّع سطر فاضي والعداد مكمّل من ٤ بدل ١٠٠١. ودالة صغيرة [[must_affect]] بتحوّل الصمت لـ [[ERROR: rename: 0 rows, expected 1]].`,
          desc: R`قبل افتتاح محل حلاقة معمل، حد مسح الحجوزات التجريبية ورجّع عداد الأرقام لـ ١٠٠٠. الأمر اشتغل من غير خطأ. أول زبون حقيقي أخد رقم ٤.

الدرس فيه خمس حالات من نفس العيلة: [[setval]] على عداد مش مربوط، ومجموعة صفوف اترفضت كلها والكود مقراش الخطأ، وخانة اختفت بسبب [[NULL]]، وتعديل على صفر صفوف، ودالة شغالة عندك ومرفوضة على المنصة.`,
          example: R`select setval(pg_get_serial_sequence('tickets', 'no'), 1000, true);
select last_value, is_called from ticket_no;
alter sequence ticket_no owned by tickets.no;
insert into slots (barber, starts_at) values (1, '2027-01-04 10:00+02') on conflict (barber, starts_at) do nothing returning id;
select concat_ws('/', code, name) from clients;`,
          try: R`شغّل [[setup.sql]] و [[setval.sql]]. بص على ناتج [[setval]] قبل ما تقرا الشرح: إيه في الناتج ده كان مفروض يوقّفك؟`,
          deep: {
            why: R`الخطأ الواضح بيتصلّح في دقيقة. اللي بيسكت بيبان بعد أيام، في مكان تاني، وبرسالة ملهاش علاقة: «طريقة الدفع مش متاحة» والسبب إن الإعدادات أصلًا متحفظتش.`,
            how: R`SQL بتقول «الأمر اتنفّذ»، مش «اللي في دماغك حصل». [[UPDATE]] على صفر صفوف أمر سليم. ودوال كتير في Postgres لو جالها [[NULL]] بترجّع [[NULL]] من غير ما تشتغل أصلًا (اسمها [[strict]])، و [[setval]] واحدة منهم.

فالقاعدة: أي أمر بيغيّر حاجة، لازم وراه رقم بيقول غيّر إيه: [[returning]]، أو عدد الصفوف، أو قراية القيمة نفسها.`,
            when: R`أي سكربت بيتشغّل مرة واحدة: تجهيز افتتاح، نقل بيانات، تصليح بإيدك. وأي نداء من الكود بيكتب في القاعدة.`,
            mistakes: R`تقرا آخر خطأ في السلسلة وتصلّحه، والسبب في أول واحد. تنادي [[insert]] وتطنّش [[error]] اللي رجع. تحط [[on conflict do nothing]] وتقول للمستخدم «اتضافوا التلاتة» وهما اتنين. وتجرّب على قاعدة إعداداتها غير إعدادات المنصة اللي هتنزل عليها.`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
~~~

~~~sql setup.sql
create sequence ticket_no;
create table tickets (no bigint primary key default nextval('ticket_no'), who text);
insert into tickets (who) values ('test 1'), ('test 2'), ('test 3');

create table slots (id int generated always as identity primary key, barber int, starts_at timestamptz);
create unique index one_slot on slots (barber, starts_at);
insert into slots (barber, starts_at) values (1, '2027-01-04 10:00+02');

create table clients (id int primary key, code text, name text);
insert into clients values (7, 'VIP', 'Huda'), (8, null, 'Omar'), (9, 'NEW', 'Mai');

create table shop_settings (id boolean primary key default true check (id), data jsonb);
insert into shop_settings values (true, '{"wallet": false}');
~~~

---

## ١. [[setval]] على عداد محدش عارف صاحبه

~~~sql setval.sql
delete from tickets;
select setval(pg_get_serial_sequence('tickets', 'no'), 1000, true);
insert into tickets (who) values ('first real customer') returning no;
select pg_get_serial_sequence('tickets', 'no') is null as no_sequence_found, last_value, is_called from ticket_no;
~~~

~~~text الناتج
 setval
--------

(1 row)

 no
----
  4
(1 row)

 no_sequence_found | last_value | is_called
-------------------+------------+-----------
 t                 |          4 | t
(1 row)
~~~

المطلوب: امسح التجارب، وخلّي أول رقم حقيقي ١٠٠١. اللي حصل: ٤.

السطر الفاضي تحت [[setval]] هو الدليل. لما بتنجح بترجّع الرقم اللي حطّته. والاستعلام الأخير بيقول ليه: [[pg_get_serial_sequence]] رجّعت [[null]].

- [[sequence]]: عداد مستقل بيدّي رقم جديد لكل [[nextval]].
- [[pg_get_serial_sequence('tickets', 'no')]]: «هات العداد **المملوك** للعمود ده». الـ [[serial]] والـ [[identity]] بيعملوا الربط ده لوحدهم. هنا العداد معمول بإيدنا ومربوط بـ [[default]] بس، فمفيش مالك.
- [[setval(null, 1000, true)]]: أول قيمة [[null]]، فالدالة رجّعت [[null]] ومعملتش حاجة.

~~~sql setval-fix.sql
delete from tickets;
select setval('ticket_no', 1000, true);
insert into tickets (who) values ('first real customer') returning no;
alter sequence ticket_no owned by tickets.no;
select pg_get_serial_sequence('tickets', 'no');
~~~

~~~text الناتج
 setval
--------
   1000
(1 row)

  no
------
 1001
(1 row)

 pg_get_serial_sequence
------------------------
 public.ticket_no
(1 row)
~~~

الإصلاح السريع: اكتب اسم العداد. والإصلاح الدائم: [[owned by]]، وبعدها السؤال بيرجّع اسم، ولو الجدول اتمسح العداد بيتمسح معاه.

---

## ٢. تلات صفوف: واحد مكرر، فمفيش ولا واحد

زرار «ولّد مواعيد الأسبوع» بيضيف الصفوف مرة واحدة. بعد ما حد زوّد [[unique index]] (صح)، الزرار بقى بيخلص والقايمة متتغيرش:

~~~sql batch.sql
insert into slots (barber, starts_at) values
  (1, '2027-01-04 09:00+02'), (1, '2027-01-04 10:00+02'), (1, '2027-01-04 11:00+02');
select count(*) as slots_now from slots;
~~~

~~~text الناتج
ERROR:  duplicate key value violates unique constraint "one_slot"
DETAIL:  Key (barber, starts_at)=(1, 2027-01-04 08:00:00+00) already exists.
 slots_now
-----------
         1
(1 row)
~~~

الـ [[insert]] أمر واحد: يا كله يا مفيش. وده مش صامت في القاعدة، ده **الكود** اللي سكّته:

~~~js
await supabase.from("slots").insert(rows);          // the error is in the result, and nobody reads it
showToast("Done");
~~~

مكتبات كتير (منها supabase-js) بترجّع الخطأ جوه النتيجة مش بترميه. الإصلاح نصّين: اقرا [[error]]، وخلّي المكرر يتخطى:

~~~sql batch-fix.sql
with added as (
  insert into slots (barber, starts_at) values
    (1, '2027-01-04 09:00+02'), (1, '2027-01-04 10:00+02'), (1, '2027-01-04 11:00+02')
  on conflict (barber, starts_at) do nothing
  returning id
)
select count(*) as added, 3 - count(*) as skipped from added;
~~~

~~~text الناتج
 added | skipped
-------+---------
     2 |       1
(1 row)
~~~

- [[on conflict (barber, starts_at) do nothing]]: بتشتغل مع [[unique index]] عادي، مش لازم [[constraint]].
- [[returning id]] بترجّع اللي اتضاف **فعلًا** بس. والفرق بينه وبين اللي بعته هو اللي اتخطى.
- الشكل ده ([[with ... insert ... returning]]) بيخلّيك تعدّ نتيجة الـ [[insert]] في نفس الأمر.

وفي supabase-js: [[upsert(rows, { onConflict: "barber,starts_at", ignoreDuplicates: true }).select("id")]]، وقول للمستخدم: «اتضاف ٢، و ١ كان موجود».

---

## ٣. خانة فاضية واحدة مسحت السطر

~~~sql nulls.sql
select id, code || '/' || name as label from clients order by id;
select id, concat_ws('/', code, name) as label, coalesce(code, '-') || '/' || name as label2 from clients order by id;
~~~

~~~text الناتج
 id |  label
----+----------
  7 | VIP/Huda
  8 |
  9 | NEW/Mai
(3 rows)

 id |  label   |  label2
----+----------+----------
  7 | VIP/Huda | VIP/Huda
  8 | Omar     | -/Omar
  9 | NEW/Mai  | NEW/Mai
(3 rows)
~~~

عمر اختفى من التقرير لأن الكود بتاعه [[null]]، وأي نص [[|| null]] نتيجته [[null]]. [[concat_ws('/', ...)]] (ws = with separator) بتتخطى الفاضي وبتشيل الفاصل بتاعه، و [[coalesce(code, '-')]] بتحط بديل باين. الأولى للعرض، والتانية لو مكان العمود مهم.

---

## ٤. تعديل على صفر صفوف

~~~sql zero.sql
update clients set name = 'Omar Ali' where id = 80 returning id, name;
do $$
begin
  update clients set name = 'Omar Ali' where id = 80;
  if not found then raise exception 'client_not_found'; end if;
end $$;
~~~

~~~text الناتج
 id | name
----+------
(0 rows)

ERROR:  client_not_found
~~~

رقم العميل ٨ واتكتب ٨٠. الأمر الأول نجح ورجّع صفر صفوف. جوه الدوال، [[found]] بتقول آخر أمر لمس حاجة ولا لأ، و [[raise exception]] بتخليها توقف. ومع الـ RLS نفس الشكل: تعديل صف مش بتاعك بيرجّع نجاح على صفر صفوف.

---

## ٥. شغال عندي، ومرفوض على المنصة

~~~sql save.sql
create function save_settings(p jsonb) returns void language sql as
  $$ update shop_settings set data = p $$;
select save_settings('{"wallet": true}');
select data from shop_settings;
~~~

~~~text الناتج
 save_settings
---------------

(1 row)

       data
------------------
 {"wallet": true}
(1 row)
~~~

الدالة بتعدّل جدول إعدادات فيه صف واحد، من غير [[where]]. على Postgres عادي تمام. على منصة زي Supabase، الـ API شغال ومعاه إضافة اسمها [[safeupdate]] بترفض أي [[update]] أو [[delete]] من غير [[where]]، عشان غلطة إيد متمسحش جدول كامل.

العَرَض اللي وصل لصاحب المحل كان: «الدفع بالمحفظة مش متاح». تتبّع السلسلة من الأول للآخر: زرار الحفظ رجع عليه [[400]] ومحدش قراه ← الإعدادات فضلت قديمة ← الطلب اترفض. **أول** خطأ هو السبب، والأخير هو اللي الناس بتشتكي منه.

الإضافة مش في صورة Postgres العادية، فبنيناها من مصدرها عشان نشوف الرسالة بعينينا:

~~~dockerfile Dockerfile
FROM postgres:18
RUN apt-get update \
 && apt-get install -y --no-install-recommends gcc libc6-dev curl ca-certificates libkrb5-dev \
 && cd /tmp && apt-get download postgresql-server-dev-18 && dpkg -x postgresql-server-dev-18*.deb / \
 && curl -fsSL https://github.com/eradman/pg-safeupdate/archive/refs/heads/master.tar.gz | tar xz \
 && cd pg-safeupdate-master && ls \
 && gcc -shared -fPIC -I"$(pg_config --includedir-server)" -o "$(pg_config --pkglibdir)/safeupdate.so" safeupdate.c \
 && rm -rf /var/lib/apt/lists/*
~~~

ابنيها ([[docker build -t pg-safe .]]) وشغّل المعمل بـ [[pg-safe]] بدل [[postgres:18]] لو عايز تجرّب الخطوة دي. مش لازم لباقي الدرس. وفيها:

~~~sql platform.sql
load 'safeupdate';
select save_settings('{"wallet": false}');
delete from slots;
select data from shop_settings;
create or replace function save_settings(p jsonb) returns void language sql as
  $$ update shop_settings set data = p where id $$;
select save_settings('{"wallet": false}');
select data from shop_settings;
~~~

~~~text الناتج
ERROR:  UPDATE requires a WHERE clause
ERROR:  DELETE requires a WHERE clause
       data
------------------
 {"wallet": true}
(1 row)

 save_settings
---------------

(1 row)

       data
-------------------
 {"wallet": false}
(1 row)
~~~

[[load 'safeupdate']] بتشغّلها في الجلسة دي بس. والإصلاح كلمتين: [[where id]] (العمود [[boolean]] وقيمته [[true]])، أو [[where true]]. الاتنين بيقولوا «أنا قاصد كل الصفوف».

---

## التأكيد والوقاية

- بعد أي سكربت تجهيز، اقرا **الأثر**: [[select last_value from ticket_no]]، مش «السكربت خلص».
- أي [[update]] المفروض يلمس صف واحد: [[returning id]] وعدّ.
- اختبر على نفس المنصة أو نسخة محلية منها قبل النشر.

---

## الخلاصة

| الأمر | بيسكت إمتى | تعرف منين |
|---|---|---|
| [[setval(pg_get_serial_sequence(...))]] | العداد مش مملوك للعمود | رجّع سطر فاضي |
| [[insert]] لمجموعة | مش بيسكت، الكود اللي مقراش [[error]] | عدد [[returning]] |
| لزق نص بنص  | واحد منهم [[null]] | سطر فاضي في التقرير |
| [[update ... where]] | الشرط ملقاش حد (أو الـ RLS خبّته) | [[UPDATE 0]] |
| [[update]] من غير [[where]] | بيشتغل عندك ويترفض هناك | أول خطأ في السلسلة |`,
          lines: [
            R`حط العداد على ١٠٠٠. لو [[pg_get_serial_sequence]] رجّعت [[null]]، الأمر كله بيرجّع [[null]] ومبيعملش حاجة.`,
            R`اسأل العداد نفسه: آخر رقم كام، واتاخد ولا لسه.`,
            R`اربط العداد بالعمود، فالسؤال فوق يلاقيه المرة الجاية.`,
            R`لو الميعاد موجود اتخطاه، و [[returning]] بترجّع اللي اتضاف بس.`,
            R`بيلزق القيم بفاصل، وبيتخطى الفاضي بدل ما يضيّع السطر.`,
          ],
          sol: R`السطر الفاضي تحت كلمة [[setval]]. الدالة دي لما بتشتغل بترجّع الرقم، ففاضي معناها إن مفيش حاجة اتعملت.

اتشغّل على [[postgres:18]]، والخطوة ٥ على نفس الصورة ومعاها [[safeupdate]] من مصدرها. إن Supabase بتشغّلها على طلبات الـ API ده من التجربة اللي الدرس طالع منها ومن وثائق PostgREST عن الإضافة.`,
          check: {
            lang: "sql",
            setup: R`CREATE TABLE slots (barber int, hour int); CREATE UNIQUE INDEX one_slot ON slots (barber, hour); INSERT INTO slots VALUES (1, 10), (1, 12);`,
            starter: R`-- ضيف 9 و 10 و 11 و 12 للحلاق 1، من غير ما المكرر يوقّع الباقي، ورجّع عدد اللي اتضاف فعلًا
INSERT INTO slots VALUES (1, 9), (1, 10), (1, 11), (1, 12);
SELECT count(*) FROM slots;`,
            expect: [[2]],
            solution: R`WITH added AS (
  INSERT INTO slots VALUES (1, 9), (1, 10), (1, 11), (1, 12)
  ON CONFLICT (barber, hour) DO NOTHING RETURNING hour
)
SELECT count(*) FROM added;`
          },
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[setval('s', 1000, true)]] وبعدها [[nextval]]، وبعدين [[setval('s', 1000, false)]] وبعدها [[nextval]]. الرقمين؟ وبعد نقل جدول بأرقامه القديمة، أول [[insert]] جديد هيحصله إيه؟`, done: R`توقعت الرقمين، وعرفت رسالة الـ insert وإزاي تصلّحها.`, sol: R`~~~sql called.sql
create sequence s;
select setval('s', 1000, true);  select nextval('s') as after_true;
select setval('s', 1000, false); select nextval('s') as after_false;
create table notes (id int generated always as identity primary key, body text);
insert into notes (id, body) overriding system value values (1, 'moved'), (2, 'moved');
insert into notes (body) values ('new one');
select setval(pg_get_serial_sequence('notes', 'id'), (select max(id) from notes)) as fixed;
insert into notes (body) values ('new one') returning id;
~~~

~~~text الناتج
 setval
--------
   1000
(1 row)

 after_true
------------
       1001
(1 row)

 setval
--------
   1000
(1 row)

 after_false
-------------
        1000
(1 row)

ERROR:  duplicate key value violates unique constraint "notes_pkey"
DETAIL:  Key (id)=(1) already exists.
 fixed
-------
     2
(1 row)

 id
----
  3
(1 row)
~~~

- التالتة ([[is_called]]) معناها «الرقم ده اتاخد خلاص؟». [[true]]: اللي بعده ١٠٠١. [[false]]: هو نفسه اللي جاي، ١٠٠٠.
- الصفوف المنقولة دخلت بأرقامها، والعداد لسه على ١، فأول إضافة عادية خبطت في الصف رقم ١. و [[overriding system value]] مطلوبة لأن العمود [[generated always]].
- هنا [[pg_get_serial_sequence]] شغالة، لأن [[identity]] بيملك العداد بتاعه. ورجّعت رقم مش سطر فاضي.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** تقرير عملاء فيه «المدينة / الحي / الاسم»، والمدينة والحي ممكن يبقوا فاضيين أو [['']] (نص فاضي مش [[null]]). اكتب الاستعلام اللي يطلّع سطر نضيف لكل عميل من غير فواصل زيادة.`, done: R`أربع عملاء، ومفيش سطر فاضي ولا [[//]] ولا فاصل في الأول.`, sol: R`~~~sql labels.sql
create table people (id int, city text, area text, name text);
insert into people values (1, 'Cairo', 'Maadi', 'Huda'), (2, 'Cairo', '', 'Omar'), (3, null, 'Nasr City', 'Mai'), (4, null, null, 'Ali');
select concat_ws(' / ', city, area, name) as naive,
       concat_ws(' / ', nullif(city, ''), nullif(area, ''), name) as clean from people order by id;
~~~

~~~text الناتج
        naive         |        clean
----------------------+----------------------
 Cairo / Maadi / Huda | Cairo / Maadi / Huda
 Cairo /  / Omar      | Cairo / Omar
 Nasr City / Mai      | Nasr City / Mai
 Ali                  | Ali
(4 rows)
~~~

[[concat_ws]] بتتخطى الـ [[null]] بس. النص الفاضي [['']] قيمة عادية عندها، فكان هيطلع [[Cairo//Huda]]. [[nullif(x, '')]] بتحوّل الفاضي لـ [[null]] الأول. وفي بيانات جاية من فورم، الاتنين موجودين دايمًا.` },
            { lvl: 'تحدي', t: R`**ابني:** دالة [[must_affect(n, want, what)]] بترمي خطأ لو العدد مش هو المتوقع، ومنهم لو العدد [[null]]. استخدمها مع [[update]] صح، و [[update]] على رقم غلط، و [[setval]] الصامتة.`, done: R`الأول عدّى، والتاني والتالت وقّفوا السكربت برسالة مفهومة.`, sol: R`~~~sql quiet.sql
create function must_affect(n bigint, want bigint, what text) returns void language plpgsql as $$
begin
  if n is distinct from want then raise exception '%: % rows, expected %', what, coalesce(n::text, 'null'), want; end if;
end $$;
with u as (update clients set name = 'Omar Ali' where id = 8 returning 1) select must_affect(count(*), 1, 'rename') from u;
with u as (update clients set name = 'Omar Ali' where id = 80 returning 1) select must_affect(count(*), 1, 'rename') from u;
select must_affect(setval(pg_get_serial_sequence('tickets', 'who'), 5), 5, 'counter');
~~~

~~~text الناتج
 must_affect
-------------

(1 row)

ERROR:  rename: 0 rows, expected 1
ERROR:  counter: null rows, expected 5
~~~

- [[n is distinct from want]] مش [[<>]]: مع [[null]] الـ [[<>]] بترجّع [[null]]، والـ [[if]] مبتدخلش، ودالة كشف الصمت كانت هتسكت هي كمان.
- [[with u as (update ... returning 1) select ... from u]]: بتجمع التعديل والعدّ في أمر واحد.
- [[raise exception]] جوه transaction بترجّع كل اللي فات. حط سكربت التجهيز كله بين [[begin]] و [[commit]]، وأي خطوة ساكتة هتوقّف الكل.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: Sequence Manipulation Functions", url: "https://www.postgresql.org/docs/current/functions-sequence.html" },
            { t: "PostgreSQL Docs: INSERT, ON CONFLICT", url: "https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT" },
            { t: "PostgREST: pg-safeupdate", url: "https://docs.postgrest.org/en/stable/integrations/pg-safeupdate.html" },
            { t: "GitHub: eradman/pg-safeupdate", url: "https://github.com/eradman/pg-safeupdate" },
          ],
        },
      ]
    }
]);
