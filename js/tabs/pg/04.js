// تكملة تاب pg: قضايا من شغل على قواعد شغالة (شرح حقول الدرس في js/tabs/pg/01.js)
MORE("pg", [
    {
      t: "قضايا: تعديل على قاعدة شغالة",
      l: 3,
      n: "قاعدة عليها ناس وبيانات قديمة، وعايز تغيّر فيها: إزاي تجرّب من غير أثر، وتعرف مين بيشاور على إيه، وتعدّل بالجملة من غير ما القديم يتكسر، وتتأكد إن الأمر عمل حاجة أصلًا",
      goal: [R`قبل أي تعديل على قاعدة حقيقية عندك تلات حاجات: تجربة بترجع لوحدها، ونسخة تتقارن بيها، ورقم بيقول اتغير إيه بالظبط.`],
      projects: [
        { lvl: 'صغير', t: R`السكريبت ده هيلمس أنهي جداول؟`, what: R`أمر [[./touched.sh change.sql]] بيشغّل ملف SQL جوه transaction، ويقارن **كل** جداول القاعدة قبل وبعد، ويقول أنهي جدول اتلمس، وبعدين يرجّع كل حاجة. من درس «جرّب ورجّع».`, done: R`بيمسك جدول انت مش متوقعه (حذف بالـ cascade)، وبيقول [[NOTHING changed]] لو الشرط غلط، والقاعدة بعده زي ما كانت.`, sol: R`## شكله وهو شغال

~~~text الناتج
$ ./touched.sh clean.sql
orders: 3 -> 1 rows
plans: 3 -> 2 rows
2 tables touched (rolled back)
$ ./touched.sh typo.sql
NOTHING changed
$ ./touched.sh bad.sql
bad.sql ends the transaction itself: remove that line first
$ ./touched.sh err.sql
ERROR:  relation "plan" does not exist
LINE 1: delete from plan;
                    ^
the change failed, nothing was applied
exit code: 1
~~~

الملف الأول بيمسح باقة قديمة، والأمر كشف إن **طلبين** هيتمسحوا معاها. والتاني فيه حرف مقلوب في الـ id.

## الكود

~~~sql setup.sql
create table plans (id text primary key, title text, price_cents int);
create table orders (id int generated always as identity primary key, plan_id text not null references plans on delete cascade, buyer text);
create table settings (id int primary key, data jsonb);
create table notes (id int primary key, body text);
insert into plans values ('start', 'Starter', 9900), ('plus', 'Plus', 19900), ('old', 'Old offer', 100);
insert into orders (plan_id, buyer) values ('start', 'mai'), ('old', 'adel'), ('old', 'huda');
insert into settings values (1, '{"title": "Maps shop"}');
~~~

~~~sql clean.sql
delete from plans where id = 'old';
update plans set price_cents = 10900 where id = 'start';
~~~

~~~sql typo.sql
update plans set price_cents = 10900 where id = 'strat';
~~~

~~~bash
echo 'commit;' > bad.sql               # two files that must be refused
echo 'delete from plan;' > err.sql
~~~

~~~sql fingerprint.sql
select format('select %L, count(*), left(md5(coalesce(string_agg(t::text, chr(10) order by t::text), %L)), 8) from %s t', oid::regclass, '', oid::regclass)
from pg_class where relkind = 'r' and relnamespace = 'public'::regnamespace order by relname
\gexec
~~~

~~~bash touched.sh
#!/usr/bin/env bash
# ./touched.sh change.sql : run it, see every table it touched, undo it
set -euo pipefail
file=$__{1:?usage: ./touched.sh change.sql}
# the file without function bodies and comments: a plpgsql "end;" is not the end of a transaction
plain=$(perl -0pe 's/\$(\w*)\$.*?\$\1\$//gs; s/--.*//g' "$file")
ends='(^|;)[[:space:]]*(commit|rollback|abort|end)([[:space:]]+(work|transaction|and|no|chain))*[[:space:]]*;'
if grep -qiE "$ends" <<<"$plain"; then echo "$file ends the transaction itself: remove that line first" >&2; exit 1; fi

{ echo 'begin;'; cat fingerprint.sql; echo '\echo =='; echo '\o /dev/null'; cat "$file"; echo; echo '\o'; cat fingerprint.sql; echo '\echo end'; echo 'rollback;'; } |
  docker exec -i "$__{DB:-pg-lab}" psql -U postgres -qAtF ' ' -v ON_ERROR_STOP=1 |
  awk '
    $1 == "=="  { after = 1; next }
    $1 == "end" { done = 1; next }
    !after     { rows[$1] = $2; sum[$1] = $3; next }
               { seen[$1] = 1 }
    !($1 in rows)      { print $1 ": new table, " $2 " rows"; n++; next }
    rows[$1] != $2     { print $1 ": " rows[$1] " -> " $2 " rows"; n++; next }
    sum[$1] != $3      { print $1 ": same " $2 " rows, different content"; n++ }
    END {
      if (!done) { print "the change failed, nothing was applied"; exit 1 }
      for (t in rows) if (!(t in seen)) { print t ": dropped"; n++ }
      print n ? n " tables touched (rolled back)" : "NOTHING changed"
    }'
~~~

## الشرح

- **[[\gexec]]** أمر من [[psql]]: بياخد كل خانة في ناتج الاستعلام وينفّذها هي كأمر SQL. فبنكتب استعلام بيكتب استعلامات، واحد لكل جدول.
- البصمة: عدد الصفوف، و [[md5]] لنصوصها كلها مترتبة. العدد لوحده مبيمسكش [[update]].
- [[%L]] بتحط النص بين علامات تنصيص، و [[%s]] بتحطه زي ما هو.
- [[\o /dev/null]] بيرمي ناتج ملفك عشان ميتخلطش بالبصمات، و [[\echo ==]] علامة بين الـ «قبل» والـ «بعد».
- [[\echo end]]: لو ملفك وقع في النص، [[ON_ERROR_STOP]] بيوقّف قبل ما العلامة دي تتطبع. من غيرها أول نسخة عندنا قالت إن **كل الجداول اتمسحت**، لأنها ملقتش بصمات «بعد».
- [[DB]] متغيّر اختياري لاسم الكونتينر، والعادي [[pg-lab]] (معمل الدرس).

**حدوده:** بيقرا كل الجداول كلها مرتين، فهو لنسخة تجربة، مش لقاعدة فيها ملايين. والـ sequences بتتقدم حتى مع [[rollback]].

- [[plain]] و [[ends]]: قبل أي تشغيل بنشيل أجسام الدوال (اللي بين [[$$]] و [[$$]]) والتعليقات، وندوّر على أي أمر بيقفل الـ transaction: [[commit]] أو [[rollback]] أو [[abort]] أو [[end]]، في أول السطر أو بعد [[;]].

**الغلطة الشائعة:** ملف جواه [[commit;]]. الـ [[rollback]] اللي بعده مش هيلاقي حاجة يرجّعها، فالسكريبت بيرفضه من الأول. وأول نسخة عندنا كانت بتبص على أول السطر بس، فسطر زي [[select 1; commit; delete from orders;]] عدّى ومسح الطلبات بجد.` },
        { lvl: 'صغير', t: R`كشف على كل العدّادات`, what: R`استعلام واحد يلف على كل عمود بيترقّم لوحده في القاعدة، ويقارن الرقم الجاي بأكبر رقم موجود، ويكتبلك أمر الإصلاح. من درس «نجح ومعملش حاجة».`, done: R`لقى العدّادين الواقفين ورا البيانات، وبعد تشغيل اللي كتبه الإضافة نجحت وكله بقى [[ok]].`, sol: R`## شكله وهو شغال

~~~text الناتج
      col       | next | biggest |                        fix
----------------+------+---------+---------------------------------------------------
 members.number | 1000 |    1001 | select setval('public.members_number_seq', 1001);
 orders.id      |    3 |       4 | select setval('public.orders_id_seq', 4);
 notes.id       |    1 |         | ok
(3 rows)
~~~

وبعد الإصلاح:

~~~text run health.sql تاني
      col       | next | biggest | fix
----------------+------+---------+-----
 members.number | 1003 |    1002 | ok
 notes.id       |    1 |         | ok
 orders.id      |    6 |       5 | ok
(3 rows)
~~~

## الكود

~~~sql setup.sql
create table orders (id serial primary key, item text);
create table members (number int generated by default as identity (start with 1000) primary key, name text);
create table notes (id int generated always as identity primary key, body text);
create table codes (code text primary key);
insert into orders (item) values ('atlas'), ('globe');
insert into orders values (3, 'moved from the old site'), (4, 'moved from the old site');
insert into members values (1000, 'Mai'), (1001, 'Adel');
~~~

~~~sql health.sql
create temp table health (col text, seq text, next bigint, biggest bigint);

select format($q$insert into health
  select %L, %L, coalesce(last_value + increment_by, start_value), (select max(%I) from %I)
  from pg_sequences where format('%%I.%%I', schemaname, sequencename)::regclass = %L::regclass$q$,
  table_name || '.' || column_name, seq, column_name, table_name, seq)
from (
  select table_name, column_name, pg_get_serial_sequence(quote_ident(table_name), column_name) as seq
  from information_schema.columns where table_schema = 'public'
) c
where seq is not null order by 1
\gexec

select col, next, biggest,
       case when biggest is null or next > biggest then 'ok' else format('select setval(%L, %s);', seq, biggest) end as fix
from health order by biggest is null or next > biggest, col;
~~~

~~~sql fix.sql
insert into orders (item) values ('new order');
select setval('public.members_number_seq', 1001);
select setval('public.orders_id_seq', 4);
insert into orders (item) values ('new order') returning id;
insert into members (name) values ('Huda') returning number;
~~~

~~~text الناتج
ERROR:  duplicate key value violates unique constraint "orders_pkey"
DETAIL:  Key (id)=(3) already exists.
 setval
--------
   1001
(1 row)

 setval
--------
      4
(1 row)

 id
----
  5
(1 row)

 number
--------
   1002
(1 row)
~~~

## الشرح

- نقل بيانات من موقع قديم بيكتب الـ id بإيده، والعدّاد ميعرفش. فأول إضافة عادية بتقع في [[duplicate key]]، ودي أول رسالة في الناتج.
- [[pg_get_serial_sequence]]: اسم العدّاد بتاع العمود ده، أو [[null]] لو العمود عادي. فجدول [[codes]] مظهرش.
- [[last_value]] بيبقى [[null]] لو العدّاد عمره ما اتسحب منه، وساعتها الرقم الجاي هو [[start_value]].
- [[$q$ ... $q$]] طريقة تانية لكتابة نص من غير ما تهرّب كل علامة تنصيص. و [[%%I]] جوه [[format]] بتطلع [[%I]] للـ [[format]] اللي جواها.
- الترتيب بيحط المشاكل فوق.

**الغلطة الشائعة:** تشغّل [[setval(..., (select max(id) from t))]] على جدول فاضي: [[max]] بترجّع [[null]]، والأمر مبيعملش حاجة ومبيقولش. هنا الجدول الفاضي مكتوب قدامه [[ok]] أصلًا.` },
        { lvl: 'متوسط', t: R`نتيجة استبيان ردوده رسايل حرة`, what: R`مدربة سألت عملاءها في الشات «تقيّم الخطة كام من ١٠؟»، والردود رسايل عادية مش فورم. طلّع: كام اتسأل، وكام كتب، وكام **قيّم** فعلًا، والمتوسط، وملف لـ Excel.`, done: R`كل رسالة اتقرت واتسجّل حكمها في جدول، والمتوسط مكتوب جنبه عدد اللي قيّموا، والرقم اتقارن بمتابعة عادية بنفس المهلة.`, sol: R`## شكله وهو شغال

~~~text الناتج
 not_read_yet
--------------
            0
(1 row)

 asked | wrote | rated | average |   scores   | regex_average
-------+-------+-------+---------+------------+---------------
     8 |     6 |     4 |     9.0 | 10 10 10 6 |          25.2
(1 row)
~~~

من ٨ اتسألوا: ٦ كتبوا، و ٤ قيّموا، والمتوسط ٩. وآخر عمود هو اللي كان هيطلع لو سبنا regex يقرا الأرقام: ٢٥ من ١٠.

## ١. البيانات

~~~sql setup.sql
create table clients (id int primary key, code text, name text not null);
create table sends (id int primary key, client_id int references clients, kind text, at timestamptz);
create table messages (id int primary key, client_id int references clients, from_client boolean, body text, at timestamptz);
insert into clients values (1,'A1','Mai'),(2,'A2','Adel'),(3,'A3','Huda'),(4,'A4','Omar'),(5,null,'Lina'),(6,'A6','Sara'),(7,'A7','Karim'),(8,'A8','Noha');
insert into sends select id, id, 'check-in', '2026-12-01 10:00+02' from clients;
insert into sends select 10 + id, id, 'survey', '2026-12-10 10:00+02' from clients;
insert into sends values (19, 1, 'survey', '2026-12-11 10:00+02');     -- sent to Mai twice
insert into messages values
  (1, 1, true, 'fine', '2026-12-01 12:00+02'), (2, 2, true, 'ok', '2026-12-01 13:00+02'), (3, 4, true, 'all good', '2026-12-02 09:00+02'),
  (4, 5, true, 'yes', '2026-12-02 20:00+02'), (5, 8, true, 'going well', '2026-12-03 11:00+02'),
  (11, 1, true, '10/10 thank you', '2026-12-11 12:00+02'),
  (12, 2, true, 'I trained 7 days this week', '2026-12-10 15:00+02'),
  (13, 3, true, '🔟', '2026-12-10 18:00+02'),
  (14, 4, true, '100 out of 10', '2026-12-11 09:00+02'),
  (15, 5, true, '=)  lost 3 kilos already', '2026-12-12 21:00+02'),
  (16, 8, true, 'hi', '2026-12-10 11:00+02'), (17, 8, false, 'hello Noha', '2026-12-10 11:05+02'), (18, 8, true, 'good, but the app is slow. 6', '2026-12-10 11:20+02'),
  (19, 7, true, '9', '2026-12-13 19:00+02');                           -- 81 hours later
~~~

## ٢. النسبة، ومقارنتها بالعادي

~~~sql rate.sql
with asked as (
  select distinct on (kind, client_id) kind, client_id, at from sends order by kind, client_id, at
)
select kind, count(*) as asked,
       count(*) filter (where exists (
         select 1 from messages m where m.client_id = a.client_id and m.from_client and m.at > a.at and m.at <= a.at + interval '72 hours')) as wrote
from asked a group by kind order by kind;
~~~

~~~text الناتج
   kind   | asked | wrote
----------+-------+-------
 check-in |     8 |     5
 survey   |     8 |     6
(2 rows)
~~~

- [[distinct on (kind, client_id)]] مع [[order by ... at]]: أول إرسال لكل عميل. مي اتبعتلها مرتين، ولو عدّيت الصفوف كنت هتقول ٩.
- [[count(*) filter (where exists ...)]]: عدّ العملاء اللي **ليهم** رسالة في المهلة، مش الرسايل. نهى كتبت مرتين واتعدّت مرة.
- «٦ من ٨» كويسة ولا وحشة؟ المتابعة العادية بنفس الـ ٧٢ ساعة جابت ٥. من غير السطر ده مفيش حكم.

## ٣. اقرا الرسايل

~~~sql read.sql
create view survey_replies as
with asked as (
  select distinct on (client_id) client_id, at from sends where kind = 'survey' order by client_id, at
)
select m.id, m.client_id, m.body, m.at - a.at as after
from asked a join messages m on m.client_id = a.client_id and m.from_client and m.at > a.at and m.at <= a.at + interval '72 hours';

select r.id, r.client_id as client, r.body, substring(r.body from '\d+') as regex_says from survey_replies r order by r.id;

select c.name, f.body as first_reply, f.after
from clients c left join lateral (select body, after from survey_replies r where r.client_id = c.id order by r.after limit 1) f on true
order by c.id;
~~~

~~~text الناتج
 id | client |             body             | regex_says
----+--------+------------------------------+------------
 11 |      1 | 10/10 thank you              | 10
 12 |      2 | I trained 7 days this week   | 7
 13 |      3 | 🔟                           |
 14 |      4 | 100 out of 10                | 100
 15 |      5 | =)  lost 3 kilos already     | 3
 16 |      8 | hi                           |
 18 |      8 | good, but the app is slow. 6 | 6
(7 rows)

 name  |        first_reply         |      after
-------+----------------------------+-----------------
 Mai   | 10/10 thank you            | 1 day 02:00:00
 Adel  | I trained 7 days this week | 05:00:00
 Huda  | 🔟                         | 08:00:00
 Omar  | 100 out of 10              | 23:00:00
 Lina  | =)  lost 3 kilos already   | 2 days 11:00:00
 Sara  |                            |
 Karim |                            |
 Noha  | hi                         | 01:00:00
(8 rows)
~~~

- عمود [[regex_says]] غلط في أربعة من سبعة: ٧ أيام، و ٣ كيلو، و ١٠٠ من ١٠، والإيموجي مالوش رقم أصلًا.
- [[left join lateral (... limit 1)]]: لكل عميل، أول رسالة ليه. والـ [[left]] بيسيب اللي مردّش بخانة فاضية.
- وأول رسالة من نهى «hi»، وتقييمها في التانية. فاللي بيتقري كل الرسايل، مش الأولى بس.
- كريم كتب 9 بعد ٨١ ساعة، فبره المهلة. القاعدة اتحددت **قبل** ما نشوف الأرقام، ومبنمدّهاش عشان رقم عاجبنا.

## ٤. سجّل حكمك في جدول

~~~sql score.sql
create table ratings (message_id int primary key references messages, score int check (score between 0 and 10), note text);
insert into ratings values
  (11, 10, null), (12, null, 'days, not a rating'), (13, 10, 'emoji'), (14, 10, 'joking: 100 out of 10'),
  (15, null, 'kilos, not a rating'), (16, null, 'greeting'), (18, 6, 'the app is slow');

select (select count(*) from survey_replies r left join ratings g on g.message_id = r.id where g.message_id is null) as not_read_yet;

select (select count(distinct client_id) from sends where kind = 'survey') as asked, count(distinct r.client_id) as wrote, count(g.score) as rated,
       round(avg(g.score), 1) as average, string_agg(g.score::text, ' ' order by g.score desc) as scores,
       round(avg(substring(r.body from '\d+')::int), 1) as regex_average
from survey_replies r join ratings g on g.message_id = r.id;
~~~

سبع رسايل بتتقري بالعين في دقيقة. الحكم بيتكتب في [[ratings]] ومعاه السبب، والحساب بيفضل على الكود، فأي حد يقدر يراجعك. و [[not_read_yet]] بتقول لو رسالة جديدة لسه محدش قراها.

## ٥. ملف لـ Excel

~~~sql excel.sql
copy (
  select c.code || '/' || c.id as broken_label, concat_ws('/', c.code, c.id) as label, c.name,
         case when r.body ~ '^[=+@-]' then '''' || r.body else r.body end as body, g.score
  from survey_replies r join clients c on c.id = r.client_id join ratings g on g.message_id = r.id order by r.id
) to stdout with (format csv, header);
~~~

~~~bash
{ printf '\xEF\xBB\xBF'; docker exec -i pg-lab psql -U postgres -q < excel.sql; } > replies.csv
~~~

~~~text أول ٣ بايت من replies.csv، وبعدين الباقي
 ef bb bf
broken_label,label,name,body,score
A1/1,A1/1,Mai,10/10 thank you,10
A2/2,A2/2,Adel,I trained 7 days this week,
A3/3,A3/3,Huda,🔟,10
A4/4,A4/4,Omar,100 out of 10,10
,5,Lina,'=)  lost 3 kilos already,
A8/8,A8/8,Noha,hi,
A8/8,A8/8,Noha,"good, but the app is slow. 6",6
~~~

- [[||]] مع [[null]] نتيجتها [[null]]: لينا مالهاش كود، فأول خانة عندها فاضية خالص. [[concat_ws]] بتعدّي الـ [[null]].
- الـ ٣ بايت الأولانيين (BOM) علامة بيعرف منها Excel إن الملف UTF-8، ومن غيرها العربي بيطلع رموز.
- خانة بتبدأ بـ [[=]] أو [[+]] أو [[-]] أو [[@]] ممكن Excel يفهمها معادلة، والنص ده كاتبه حد من بره. فبنحط قبلها [[']].

(الملف نفسه متفتحش في Excel هنا. النقطتين الأخيرتين من توصية OWASP عن CSV Injection ومن سلوك Excel المعروف.)

**الغلطة الشائعة:** تكتب «المتوسط ٩ من ١٠» وتسكت. اكتب معاها «٤ قيّموا من ٨».` },
        { lvl: 'متوسط', t: R`تقرير الروابط: ناقص index، وناقص foreign key`, what: R`ملف SQL تشغّله على أي قاعدة يطلّع قايمتين: foreign keys من غير index، وأعمدة شكلها رابط ومش مربوطة، ومعاها عدد الصفوف اللي بتشاور على حد مش موجود. من درس «مين بيشاور على الصف ده».`, done: R`لقى شهادتين لمستخدمين اتمسحوا، وتذكير لإيميل مش موجود، وكتب أمر الـ index لكل عمود ناقص.`, sol: R`## شكله وهو شغال

~~~text الناتج
1. foreign keys with no index behind them
    table     |  column   | rows |                          fix
--------------+-----------+------+--------------------------------------------------------
 lessons      | course_id | 5000 | create index concurrently on lessons (course_id);
 enrolments   | course_id |    3 | create index concurrently on enrolments (course_id);
 certificates | course_id |    3 | create index concurrently on certificates (course_id);
(3 rows)

2. columns that look like a link and are not one
    table     | column  | should point at | rows pointing at nobody
--------------+---------+-----------------+-------------------------
 certificates | user_id | users.id        |                       2
 reminders    | email   | users.email     |                       1
(2 rows)
~~~

## الكود

~~~sql setup.sql
create table users (id int primary key, email text unique);
create table courses (id int primary key, title text);
create table lessons (id int primary key, course_id int not null references courses on delete cascade, title text);
create table enrolments (user_id int references users on delete cascade, course_id int references courses, primary key (user_id, course_id));
create table certificates (id int primary key, user_id int, course_id int references courses, issued date);
create table reminders (id int primary key, email text, body text);
insert into users values (1, 'mai@lab.test'), (2, 'adel@lab.test');
insert into courses values (1, 'Bread'), (2, 'Cakes');
insert into lessons select g, 1 + g % 2, 'lesson ' || g from generate_series(1, 5000) g;
insert into enrolments values (1, 1), (2, 1), (2, 2);
insert into certificates values (1, 1, 1, '2026-11-01'), (2, 9, 1, '2026-10-01'), (3, 8, 2, '2026-10-01');
insert into reminders values (1, 'mai@lab.test', 'Lesson 3 is waiting'), (2, 'gone@lab.test', 'We miss you');
analyze;
~~~

~~~sql links.sql
\echo 1. foreign keys with no index behind them
select c.conrelid::regclass as "table", a.attname as "column", t.reltuples::int as rows,
       format('create index concurrently on %s (%I);', c.conrelid::regclass, a.attname) as fix
from pg_constraint c join pg_class t on t.oid = c.conrelid
join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
where c.contype = 'f' and c.connamespace = 'public'::regnamespace
  and not exists (select 1 from pg_index i where i.indrelid = c.conrelid and i.indkey[0] = c.conkey[1])
order by rows desc, 1, 2;

\echo 2. columns that look like a link and are not one
create temp table loose as
select t.oid::regclass as tab, a.attname as col,
       case when a.attname = 'email' then 'users' else replace(a.attname, '_id', 's') end as parent,
       case when a.attname = 'email' then 'email' else 'id' end as parent_col, null::int as strays
from pg_class t join pg_attribute a on a.attrelid = t.oid and a.attnum > 0 and not a.attisdropped
where t.relkind = 'r' and t.relnamespace = 'public'::regnamespace and (a.attname like '%\_id' or a.attname = 'email')
  and not exists (select 1 from pg_constraint c where c.conrelid = t.oid and c.contype = 'f' and a.attnum = any (c.conkey));
delete from loose where to_regclass(parent) is null or tab = to_regclass(parent);

select format('update loose set strays = (select count(*) from %s x where x.%I is not null and not exists (select 1 from %s p where p.%I = x.%I)) where tab = %L::regclass and col = %L',
              tab, col, parent, parent_col, col, tab, col) from loose
\gexec
select tab as "table", col as "column", parent || '.' || parent_col as "should point at", strays as "rows pointing at nobody" from loose order by strays desc, 1;
~~~

## الشرح

- **القايمة الأولى:** [[i.indkey[0] ]] أول عمود في الـ index. الـ primary key بتاع [[enrolments]] هو [[(user_id, course_id)]]، فبيخدم البحث بـ [[user_id]] بس، و [[course_id]] ظهر في القايمة.
- [[reltuples]] عدد تقريبي بيتحدّث مع [[analyze]]. كفاية للترتيب: ابدأ بـ [[lessons]]، وجدول فيه ٣ صفوف ممكن يستنى.
- [[create index concurrently]] مبيوقفش الكتابة على الجدول، ومينفعش جوه transaction.
- **القايمة التانية:** تخمين بالاسم: [[user_id]] يبقى [[users.id]]. لو جدول بالاسم ده مش موجود، السطر بيتشال ([[to_regclass]] بترجّع [[null]] بدل خطأ).
- [[%\_id]]: الـ [[_]] في [[like]] معناها «أي حرف»، والـ [[\]] بيخليها شرطة عادية.
- [[\gexec]] بينفّذ عدّ لكل عمود، ويحط الرقم في مكانه.

بعد التقرير: قرّر الصفوف الضايعة الأول (تتمسح ولا تتربط؟)، وبعدين حط الـ foreign key. لو عكست، هيترفض: القاعدة بتراجع الصفوف القديمة كلها.

**الغلطة الشائعة:** تعامل القايمة كأنها أحكام. [[reminders.email]] ممكن يكون مقصود (تذكير لحد لسه مسجّلش). التقرير بيسأل، وانت بتجاوب. والاسم اللي مش ماشي على القاعدة (زي [[owner]]) مش هيظهر.` },
        { lvl: 'كبير', t: R`[[safe-change]]: تعديل على قاعدة شغالة وليه رجوع`, what: R`أداة سطر أوامر: [[try]] تجرّب ملف SQL وتوريك الفرق صف بصف وترجّع، و [[apply]] تنفّذ وتحتفظ بنسخة، و [[undo]] ترجّع الجدول، و [[keep]] تقفل الموضوع. ومينفعش تمسح شغل حد عدّل بعدك.`, done: R`شرط غلط بيترفض بدل ما ينجح من غير أثر، و [[undo]] رجّع الجدول زي ما كان، ولما الأدمن عدّل صف بعد التعديل، [[undo]] رفض وقال أنهي صف.`, ext: R`خلّيها تاخد كذا جدول مرة واحدة، وتقبل primary key من عمودين، وزوّد [[undo --row team]] لصف واحد.`, sol: R`## شكله وهو شغال

~~~text الناتج
$ ./safe-change.sh apply plans typo.sql
ERROR:  nothing changed in plans: check the where

$ ./safe-change.sh try plans prices.sql
  id   |            what
-------+-----------------------------
 old   | deleted
 plus  | price_cents: 19900 -> 21890
 start | price_cents: 9900 -> 10890
 team  | price_cents: 49900 -> 54890
 year  | added

tried and rolled back

$ ./safe-change.sh apply plans prices.sql
  id   |            what
-------+-----------------------------
 old   | deleted
 plus  | price_cents: 19900 -> 21890
 start | price_cents: 9900 -> 10890
 team  | price_cents: 49900 -> 54890
 year  | added

applied. next: undo plans, or keep plans

$ ./safe-change.sh apply plans prices.sql
ERROR:  plans has an open change: undo it or keep it first

$ ./safe-change.sh undo plans
plans is back as it was

$ select * from plans order by price_cents;
  id   |   title   | price_cents
-------+-----------+-------------
 old   | Old offer |         900
 start | Starter   |        9900
 plus  | Plus      |       19900
 team  | Team      |       49900
~~~

والأهم: حد عدّل بعدك.

~~~text الناتج
$ ./safe-change.sh apply plans prices.sql
  id   |            what
-------+-----------------------------
 old   | deleted
 plus  | price_cents: 19900 -> 21890
 start | price_cents: 9900 -> 10890
 team  | price_cents: 49900 -> 54890
 year  | added

applied. next: undo plans, or keep plans

$ update plans set title = 'Team of five' where id = 'team';
$ ./safe-change.sh undo plans
ERROR:  someone edited plans after you: team (title: Team -> Team of five)

$ ./safe-change.sh diff plans
  id   |                           what
-------+----------------------------------------------------------
 old   | deleted
 plus  | price_cents: 19900 -> 21890
 start | price_cents: 9900 -> 10890
 team  | title: Team -> Team of five, price_cents: 49900 -> 54890
 year  | added


$ ./safe-change.sh keep plans
kept, copies dropped
~~~

## الملفات

~~~text
safe-change/
  safe.sql          الدوال، بتتشغّل مرة واحدة على القاعدة
  safe-change.sh    الأمر اللي بتكتبه
  setup.sql         جدول التجربة
  prices.sql        تعديل حقيقي: زيادة، وحذف، وإضافة
  typo.sql          تعديل الشرط بتاعه غلط
~~~

~~~sql setup.sql
create table plans (id text primary key, title text not null, price_cents int not null check (price_cents > 0));
insert into plans values ('start', 'Starter', 9900), ('plus', 'Plus', 19900), ('team', 'Team', 49900), ('old', 'Old offer', 900);
~~~

~~~sql prices.sql
update plans set price_cents = round(price_cents * 1.1) where id <> 'old';
delete from plans where id = 'old';
insert into plans values ('year', 'Whole year', 99900);
~~~

~~~sql typo.sql
update plans set price_cents = 10900 where id = 'strat';
~~~

~~~sql safe.sql
create schema safe;            -- not public: the API never sees these copies

create function safe.pk(t regclass) returns text language sql stable as $$
  select min(a.attname) from pg_index i join pg_attribute a on a.attrelid = i.indrelid and a.attnum = any (i.indkey)
  where i.indrelid = t and i.indisprimary having count(*) = 1
$$;
create function safe.name(t regclass, part text) returns text language sql stable as $$
  select format('safe.%I', relname || '_' || part) from pg_class where oid = t
$$;

-- row by row difference between two copies of one table
create function safe.diff(was text, now text, pk text) returns table (id text, what text) language plpgsql as $$
begin
  return query execute format($q$
    select coalesce(a.k, b.k),
           case when a.k is null then 'added' when b.k is null then 'deleted'
                else (select string_agg(format('%%s: %%s -> %%s', n.key, a.r ->> n.key, n.value), ', ') from jsonb_each_text(b.r) n where a.r ->> n.key is distinct from n.value) end
    from (select x.%1$I::text as k, to_jsonb(x) as r from %2$s x) a
    full join (select x.%1$I::text as k, to_jsonb(x) as r from %3$s x) b on a.k = b.k
    where a.r is distinct from b.r order by 1 $q$, pk, was, now);
end $$;

create procedure safe.start(t regclass) language plpgsql as $$
begin
  if safe.pk(t) is null then raise exception '% needs a primary key of one column', t; end if;
  if to_regclass(safe.name(t, 'before')) is not null then raise exception '% has an open change: undo it or keep it first', t; end if;
  execute format('lock table %s in share row exclusive mode', t);      -- nobody else writes until commit
  execute format('create table %s as table %s', safe.name(t, 'before'), t);
end $$;

create procedure safe.finish(t regclass) language plpgsql as $$
begin
  if not exists (select 1 from safe.diff(safe.name(t, 'before'), t::text, safe.pk(t))) then raise exception 'nothing changed in %: check the where', t; end if;
  execute format('create table %s as table %s', safe.name(t, 'after'), t);
end $$;

create procedure safe.undo(t regclass) language plpgsql as $$
declare
  k text := safe.pk(t);
  edited text;
  cols text;
begin
  execute format('lock table %s in share row exclusive mode', t);
  select string_agg(d.id || ' (' || d.what || ')', '; ') into edited from safe.diff(safe.name(t, 'after'), t::text, k) d;
  if edited is not null then raise exception 'someone edited % after you: %', t, edited; end if;

  select string_agg(format('%1$I = excluded.%1$I', attname), ', ') into cols
  from pg_attribute where attrelid = t and attnum > 0 and not attisdropped and attgenerated = '';
  execute format('delete from %1$s x where not exists (select 1 from %2$s b where b.%3$I = x.%3$I)', t, safe.name(t, 'before'), k);
  execute format('insert into %1$s overriding system value select * from %2$s on conflict (%3$I) do update set %4$s', t, safe.name(t, 'before'), k, cols);
  if exists (select 1 from safe.diff(safe.name(t, 'before'), t::text, k)) then raise exception 'undo did not bring everything back'; end if;
  call safe.keep(t);
end $$;

create procedure safe.keep(t regclass) language plpgsql as $$
begin
  execute format('drop table %s, %s', safe.name(t, 'before'), safe.name(t, 'after'));
end $$;
~~~

~~~bash safe-change.sh
#!/usr/bin/env bash
# ./safe-change.sh try|apply <table> <change.sql>     ./safe-change.sh diff|undo|keep <table>
set -euo pipefail
usage() { sed -n 2p "$0" >&2; exit 2; }
[ $# -ge 2 ] || usage
cmd=$1 table=$2
sql() { docker exec -i "$__{DB:-pg-lab}" psql -U postgres -q -P footer=off -v ON_ERROR_STOP=1 -v SHOW_CONTEXT=never -v t="$table"; }
changes="select * from safe.diff(safe.name(:'t', 'before'), :'t', safe.pk(:'t'));"

case $cmd in
  try|apply)
    file=$__{3:-}; [ -f "$file" ] || usage
    plain=$(perl -0pe 's/\$(\w*)\$.*?\$\1\$//gs; s/--.*//g' "$file")          # without function bodies and comments
    ends='(^|;)[[:space:]]*(commit|rollback|abort|end)([[:space:]]+(work|transaction|and|no|chain))*[[:space:]]*;'
    if grep -qiE "$ends" <<<"$plain"; then echo "$file ends the transaction itself: remove that line" >&2; exit 1; fi
    [ "$cmd" = apply ] && last='commit;' || last='rollback;'
    { echo "begin; call safe.start(:'t');"; cat "$file"; echo; echo "call safe.finish(:'t'); $changes $last"; } | sql
    [ "$cmd" = apply ] && echo "applied. next: undo $table, or keep $table" || echo "tried and rolled back" ;;
  diff) echo "$changes" | sql ;;
  undo) echo "call safe.undo(:'t');" | sql; echo "$table is back as it was" ;;
  keep) echo "call safe.keep(:'t');" | sql; echo "kept, copies dropped" ;;
  *) usage ;;
esac
~~~

~~~bash
run setup.sql; run safe.sql      # run من معمل الوحدة
./safe-change.sh try plans prices.sql
~~~

## الشرح

1. **[[safe.start]]** بتقفل الجدول على الكتابة لحد آخر الـ transaction، وتاخد نسخة. القراية شغالة عادي، فالموقع مبيقفش.
2. ملفك بيتنفّذ بعدها في **نفس** الـ transaction. لو وقع في النص، النسخة نفسها بتختفي معاه.
3. **[[safe.finish]]** بتقارن، ولو مفيش فرق ترمي خطأ. وبعدين تاخد نسخة تانية: «شكل الجدول بعدي».
4. **[[safe.diff]]** بتحوّل كل صف لـ [[jsonb]]، فتقارن أي جدول من غير ما تعرف أعمدته. و [[full join]] بيجيب الصفوف اللي في ناحية واحدة بس، ودي المضاف والمحذوف.
5. **[[safe.undo]]** بتقارن الجدول دلوقتي بنسخة «بعدي». لو مختلفين، يبقى حد عدّل، وترفض. غير كده: تمسح المضاف، وترجّع المحذوف، وتعدّل المتغيّر، وتقارن بالأصل قبل ما تخلص.
6. النسخ في schema اسمه [[safe]] مش [[public]]، عشان متبقاش مفتوحة من الـ API.

**ليه نسختين مش واحدة؟** بنسخة «قبل» بس، الأداة مش هتعرف تفرّق بين تعديلك وتعديل الأدمن، و [[undo]] كان هيمسح «Team of five» من غير ما يقول.

**حدودها:** بترجّع جدول واحد. لو الحذف مسح صفوف في جداول تانية بالـ [[cascade]]، دي مش هترجع. جرّب بـ [[touched.sh]] (المشروع الأول) الأول. ودي مش بديل عن نسخة احتياطية كاملة.

**الغلطة الشائعة:** تنسى [[keep]]. النسخة بتفضل، وفيها بيانات ناس، والتعديل الجاي هيترفض لحد ما تقفل القديم. وده مقصود.` },
        { lvl: 'فكرة', t: R`مين غيّر السعر ده؟`, what: R`trigger واحد ينفع مع أي جدول: بيسجّل مين غيّر إيه وإمتى، القيم اللي اتغيّرت بس. وتسأله: الصف ده كان شكله إيه قبل كده؟`, done: R`أربع تعديلات اتسجّل منهم تلاتة (واحد مغيّرش حاجة)، ورجّعت صف ممسوح من السجل.`, ext: R`صفحة «تاريخ الباقة» في لوحة الأدمن، وزرار يرجّع قيمة قديمة. وقاعدة بتمسح السجل الأقدم من سنة.`, sol: R`## شكله وهو شغال

~~~text الناتج
 n |   who    |  tab  | row_id |   op   |                          was                          |                  now
---+----------+-------+--------+--------+-------------------------------------------------------+----------------------------------------
 1 | noha     | plans | team   | UPDATE | {"price_cents": 49900}                                | {"price_cents": 54900}
 2 | adel     | plans | team   | UPDATE | {"title": "Team", "price_cents": 54900}               | {"title": "Team!", "price_cents": 100}
 3 | postgres | plans | plus   | DELETE | {"id": "plus", "title": "Plus", "price_cents": 19900} |
(3 rows)

the team plan as it was right after line 1
                      then_it_was
-------------------------------------------------------
 {"id": "team", "title": "Team", "price_cents": 54900}
(1 row)

bring back a deleted row
  id  | title | price_cents
------+-------+-------------
 plus | Plus  |       19900
 team | Team! |         100
(2 rows)
~~~

## الكود

~~~sql history.sql
create schema audit;
create table audit.history (
  n bigint generated always as identity primary key, at timestamptz not null default clock_timestamp(), who text not null,
  tab regclass not null, row_id text not null, op text not null, was jsonb, now jsonb
);
create index on audit.history (tab, row_id, n);

create function audit.log() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  o jsonb := case when tg_op <> 'INSERT' then to_jsonb(old) end;
  w jsonb := case when tg_op <> 'DELETE' then to_jsonb(new) end;
  id text := coalesce(w, o) ->> 'id';
begin
  if tg_op = 'UPDATE' then           -- keep only the columns that moved
    select jsonb_object_agg(key, o -> key), jsonb_object_agg(key, value) into o, w from jsonb_each(w) where o -> key is distinct from value;
    if w is null then return null; end if;
  end if;
  insert into audit.history (who, tab, row_id, op, was, now)
  values (coalesce(nullif(current_setting('app.who', true), ''), session_user), tg_relid, id, tg_op, o, w);
  return null;
end $$;
~~~

~~~sql demo.sql
create table plans (id text primary key, title text, price_cents int);
insert into plans values ('team', 'Team', 49900), ('plus', 'Plus', 19900);
create trigger z_history after insert or update or delete on plans for each row execute function audit.log();

set app.who = 'noha';
update plans set price_cents = 54900 where id = 'team';
update plans set price_cents = price_cents;                     -- nothing moved: no lines
set app.who = 'adel';
update plans set price_cents = 100, title = 'Team!' where id = 'team';
reset app.who;
delete from plans where id = 'plus';
~~~

~~~sql ask.sql
select n, who, tab, row_id, op, was, now from audit.history order by n;

\echo the team plan as it was right after line 1
select to_jsonb(p) || coalesce((select jsonb_object_agg(key, value) from (
         select distinct on (key) key, value from audit.history h, jsonb_each(h.was)
         where h.tab = 'plans'::regclass and h.row_id = p.id and h.n > 1 order by key, h.n) first_old), '{}') as then_it_was
from plans p where p.id = 'team';

\echo bring back a deleted row
insert into plans select r.* from audit.history h, jsonb_populate_record(null::plans, h.was) r where h.op = 'DELETE' and h.row_id = 'plus';
select * from plans order by id;
~~~

## الشرح

- [[to_jsonb(old)]] بيخلّي الدالة متعرفش أعمدة الجدول، فنفس الدالة على كل الجداول. الشرط الوحيد: عمود اسمه [[id]].
- في التعديل بنسجّل الأعمدة اللي اتحركت بس. ولو مفيش، مفيش سطر.
- «كان شكله إيه»: ابدأ من الصف دلوقتي، ولكل عمود اتغيّر **بعد** اللحظة دي خد أول قيمة قديمة ليه، وحطها فوقه بـ [[||]].
- [[jsonb_populate_record]] بتحوّل الـ [[jsonb]] لصف من نوع الجدول، فيرجع بأمر [[insert]] عادي.
- «مين»: السيرفر بيقولها بـ [[set app.who]]. مع Supabase استخدم [[auth.uid()]]. اسم مستخدم القاعدة لوحده مش كفاية، لأن كل الناس بتدخل بيه.
- اسم الـ trigger بيبدأ بـ [[z]]: الـ triggers من نفس النوع بتشتغل بترتيب الاسم.

**حدوده:** [[truncate]] مبيتسجّلش (محتاج trigger لوحده)، وصاحب القاعدة يقدر يعدّل السجل. وفيه بيانات ناس، فحذف الحساب لازم يعدّي عليه هو كمان.

**الغلطة الشائعة:** تحطه على جدول بيتكتب فيه كل ثانية. كل تعديل بقى كتابتين.` },
      ],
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
| لزق نص بنص | واحد منهم [[null]] | سطر فاضي في التقرير |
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
            setup: R`CREATE TABLE slots (barber int, hour int); CREATE UNIQUE INDEX one_slot ON slots (barber, hour); INSERT INTO slots VALUES (1, 10), (1, 12), (1, 14);`,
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
        {
          cmd: "جرّب ورجّع",
          title: R`تختبر زرار بيكتب على قاعدة الإنتاج من غير ما يفضل منه ولا صف: DO و RAISE EXCEPTION`,
          pre: ["pg/BEGIN و ROLLBACK", { to: "data/CREATE FUNCTION", why: R`كتل [[plpgsql]] والمتغيرات` }, { to: "data/policies و auth.uid()", why: R`لو هتجرّب بأدوار مستخدمين` }],
          learn: R`تكتب كتلة [[DO]] بتشغّل الخطوات الحقيقية (كمستخدم عادي وكأدمن)، وبتجمع النتايج، وبترميهم في رسالة خطأ بترجّع كل حاجة. وتعرف الحاجة الوحيدة اللي مبترجعش.`,
          out: R`التقرير طلع: العميل اترفض، والأدمن وافق، والضغطة التانية معملتش حاجة. والعدّ قبل وبعد: نفس الأرقام، وصفر إيميلات.`,
          desc: R`يوم الافتتاح، وعايز تتأكد إن زرار «وافق على الطلب» شغال على القاعدة الحقيقية. الزرار بيكتب في تلات جداول وبيبعت إيميل. قاعدة التجربة نجحت، بس الأدوار والإعدادات هناك غير هنا.

[[begin]] و [[rollback]] بيحلوها لو انت في psql. بس محرر الـ SQL في لوحات كتير بينفّذ ويعمل commit لوحده. الحل: خلّي الكتلة نفسها **تفشل** في الآخر، وتقول النتايج في رسالة الفشل.`,
          example: R`do $trial$
declare res text := '';
begin
perform set_config('request.jwt.claim.sub', '1', true);
set local role authenticated;
res := res || approve_order(900001);
reset role;
raise exception E'TRIAL\n%', res;
end $trial$;`,
          flag: "script",
          try: R`شغّل [[before.sql]]، وبعدها [[trial.sql]]، وبعدها [[before.sql]] تاني. قارن الخمس أرقام. وبعدين امسح سطر [[raise exception]] الأخير من [[trial.sql]] **على المعمل بس** وشوف إيه اللي بيفضل.`,
          deep: {
            why: R`فيه حاجات مش هتظهر غير على القاعدة الحقيقية: صلاحية ناقصة لدور، أو trigger متركّبش، أو إعداد فاضي. والبديل المعتاد «هعمل طلب تجربة وأمسحه» بيسيب وراه: رقم ضايع، وإيميل اتبعت، وسطر في التقرير.`,
            how: R`كل أمر في Postgres جوه transaction. لو الأمر رمى خطأ، كل اللي عمله بيترجع: الصفوف، والـ triggers اللي اشتغلت، وصفوف الإيميلات المستنية في جدول. [[do]] كتلة كاملة = أمر واحد، فـ [[raise exception]] في آخرها بيرجّعها كلها. ونص الرسالة بيوصلك لأنه خارج من الـ transaction مش جواها.

[[set local role]] و [[set_config(..., true)]] بيخلّوك مستخدم تاني لحد آخر الـ transaction، و [[reset role]] بترجّعك صاحب القاعدة عشان تعدّ.`,
            when: R`قبل الافتتاح، وبعد migration على صلاحيات أو triggers، ولما حد يقول «الزرار مش شغال عندي» وعايز تجرّب مكانه. لو انت في psql والموضوع أمر أو اتنين، [[begin]] و [[rollback]] أبسط.`,
            mistakes: R`تشغّل سكربت اختبار قديم مكتوب لقاعدة فاضية: بيحفظ إعدادات تجربة فوق الحقيقية. اقرا أي سكربت قبل ما يلمس الإنتاج. تنسى إن الـ [[sequence]] مبترجعش. تطوّل: الكتلة ماسكة قفل على الصفوف اللي لمستها، والناس مستنية. وتفتكر إن نداء خارجي (إيميل اتبعت فعلًا، أو دفع) هيترجع: اللي خرج من القاعدة خرج.`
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
create role authenticated nologin;
create schema auth;
create function auth.uid() returns int language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::int $$;
grant usage on schema auth to authenticated;

create table people (id int primary key, name text, is_admin boolean not null default false);
create table orders (
  number int primary key generated by default as identity (start with 1201),
  buyer int not null references people, item text not null, status text not null default 'pending'
);
create unique index one_pending on orders (buyer, item) where status = 'pending';
create table shelf (buyer int, item text, primary key (buyer, item));
create table outbox (id int generated always as identity primary key, email_to int, body text);
create table settings (id boolean primary key default true check (id), data jsonb not null);

insert into people values (1, 'Noha', true), (2, 'Adel', false), (3, 'Mai', false);
insert into orders (buyer, item) values (3, 'atlas');
insert into settings values (true, '{"card": true, "bank": {}, "title": "Maps shop"}');

create function approve_order(p_number int) returns text language plpgsql security definer set search_path = '' as $$
declare
  o public.orders;
begin
  if not exists (select 1 from public.people where id = auth.uid() and is_admin) then raise exception 'forbidden'; end if;
  update public.orders set status = 'approved' where number = p_number and status = 'pending' returning * into o;
  if not found then return 'nothing_to_approve'; end if;
  insert into public.shelf values (o.buyer, o.item);
  insert into public.outbox (email_to, body) values (o.buyer, 'Your ' || o.item || ' is ready');
  return 'ok';
end $$;
~~~

محل خرايط: مي عندها طلب حقيقي مستني (رقم ١٢٠١). ونهى أدمن، وعادل عميل. [[approve_order]] بتفحص الأدمن، وتوافق، وتحط الخريطة على رف العميل، وتكتب إيميل في [[outbox]] (جدول فيه الإيميلات المستنية، وبرنامج تاني بيبعتها).

---

## ١. خد أرقام قبل

~~~sql before.sql
select (select count(*) from orders) as orders, (select count(*) from shelf) as shelf, (select count(*) from outbox) as emails,
       (select last_value from orders_number_seq) as counter, (select md5(data::text) from settings) as settings;
~~~

~~~text الناتج
 orders | shelf | emails | counter |             settings
--------+-------+--------+---------+----------------------------------
      1 |     0 |      0 |    1201 | fd9a779773d563a312a3026940254a12
(1 row)
~~~

أربع أعداد وبصمة ([[md5]]) للإعدادات. دي اللي هتثبت في الآخر إن مفيش حاجة اتغيرت.

---

## ٢. التجربة

~~~sql trial.sql
do $trial$
declare
  res text := '';
  n int;
begin
  -- 1) things you read as the owner, before you change who you are
  insert into orders (number, buyer, item) values (900001, 2, 'compass');

  -- 2) a customer presses the admin's button
  perform set_config('request.jwt.claim.sub', '2', true);
  set local role authenticated;
  begin
    perform approve_order(900001);
    res := res || E'customer approves   : ALLOWED\n';
  exception when others then res := res || format(E'customer approves   : %s\n', sqlerrm);
  end;

  -- 3) the admin presses it, twice
  perform set_config('request.jwt.claim.sub', '1', true);
  res := res || format(E'admin approves      : %s\n', approve_order(900001));
  res := res || format(E'admin, second click : %s\n', approve_order(900001));

  -- 4) look at what happened, as the owner again
  reset role;
  select count(*) into n from shelf where buyer = 2 and item = 'compass';
  res := res || format(E'on his shelf        : %s\n', n);
  res := res || format(E'email               : %s\n', (select body from outbox where email_to = 2));

  raise exception E'TRIAL (everything rolls back)\n%', res;
end $trial$;
~~~

~~~text الناتج
ERROR:  TRIAL (everything rolls back)
customer approves   : forbidden
admin approves      : ok
admin, second click : nothing_to_approve
on his shelf        : 1
email               : Your compass is ready
~~~

حتة حتة:

- [[do $trial$ ... $trial$]]: كتلة كود بتتنفذ مرة ومبتتخزنش. الكلمة بين علامات الدولار أي اسم، بس يبقى هو هو في الأول والآخر.
- **رقم الطلب مكتوب بالإيد: [[900001]].** لو سبته للعداد كان هيستهلك رقم حقيقي، والعداد مبيرجعش (الخطوة ٤).
- [[set_config('request.jwt.claim.sub', '2', true)]]: من هنا [[auth.uid()]] بترجّع ٢. القيمة التالتة [[true]] = لحد آخر الـ transaction.
- **[[begin ... exception when others then ... end]]** جوه الكتلة: لو الخطوة رمت خطأ، بنسجّل رسالته ([[sqlerrm]]) ونكمّل. ده بيرجّع الخطوة دي بس.
- [[res := res || ...]]: كل خطوة بتزوّد سطر. و [[E'...\n']] يعني [[\n]] سطر جديد.
- الضغطة التانية متجرّبة بالقصد: ناس كتير بتدوس مرتين.
- [[reset role]] قبل العدّ: [[authenticated]] ملوش صلاحية يقرا الجداول دي مباشرة.

كلمة [[ERROR]] في الأول **دي النجاح**. لو الكتلة خلصت من غير خطأ، يبقى كل ده اتكتب بجد.

---

## ٣. اثبت إن مفيش أثر

~~~text run before.sql تاني
 orders | shelf | emails | counter |             settings
--------+-------+--------+---------+----------------------------------
      1 |     0 |      0 |    1201 | fd9a779773d563a312a3026940254a12
(1 row)
~~~

نفس الخمس أرقام. مفيش طلب ٩٠٠٠٠١، ولا حاجة على رف عادل، ولا إيميل هيخرج: الصف كان في [[outbox]] جوه نفس الـ transaction، فاترجع قبل ما أي برنامج يشوفه. (حاجة واحدة اتحركت ومش باينة هنا: عدّاد [[outbox.id]] ضاع منه رقم. مش مهم في جدول زي ده، والخطوة ٤ بتشرح ليه.)

---

## ٤. تلات فخاخ

**قريت الجدول وانت لسه مستخدم عادي، أو كسرت قيد موجود:**

~~~sql traps.sql
do $$ begin
  set local role authenticated;
  perform count(*) from orders;
end $$;
do $$ begin
  insert into orders (buyer, item) values (3, 'atlas');
end $$;
~~~

~~~text الناتج
ERROR:  permission denied for table orders
ERROR:  duplicate key value violates unique constraint "one_pending"
DETAIL:  Key (buyer, item)=(3, atlas) already exists.
~~~

الأول حله [[reset role]]. والتاني مش مشكلة في التجربة، دي القاعدة بتشتغل: طلبين مستنيين لنفس العميل والمنتج ممنوعين. اعمل طلب التجربة لعميل أو منتج تاني.

**العداد مبيرجعش:**

~~~sql counter.sql
begin;
insert into orders (buyer, item) values (2, 'globe') returning number;
rollback;
insert into orders (buyer, item) values (2, 'map case') returning number;
~~~

~~~text الناتج
 number
--------
   1203
(1 row)

 number
--------
   1204
(1 row)
~~~

الطلب الأول اترجع ومع ذلك الرقم ١٢٠٣ راح. (و ١٢٠٢ راح في الفخ اللي فوق: حتى الـ [[insert]] اللي اترفض بياخد رقم.) Postgres بيعملها بالقصد، عشان طلبين في نفس اللحظة ميستنوش بعض على الرقم. لو الأرقام المتسلسلة مهمة عندك (فواتير)، متعتمدش على [[sequence]] أصلًا.

لو مش قادر تكتب الرقم بإيدك (الدالة هي اللي بتعمل الـ [[insert]])، حرّك العداد جوه الـ transaction:

~~~sql counter-fix.sql
begin;
alter sequence orders_number_seq restart with 900001;
insert into orders (buyer, item) values (2, 'globe') returning number;
rollback;
insert into orders (buyer, item) values (3, 'globe') returning number;
~~~

~~~text الناتج
 number
--------
 900001
(1 row)

 number
--------
   1205
(1 row)
~~~

[[alter sequence ... restart]] بيترجع مع الـ [[rollback]] بعكس [[nextval]]، فالرقم الجاي كمّل من مكانه. بس الأمر ده بيقفل العداد لحد ما تخلص، يعني أي طلب جديد بيستنى، فخلّيها ثواني.

وخد بالك من الشكل التاني اللي هتلاقيه على النت: [[alter table orders alter column number restart ...]]. نفس النتيجة، بس بيقفل **الجدول كله**، حتى على اللي بيقرا بس (بصّينا في [[pg_locks]]: [[AccessExclusiveLock]] على [[orders]]). على قاعدة شغالة ده معناه الموقع واقف لحد ما الكتلة تخلص.

---

## البدايل

| البديل | إمتى |
|---|---|
| [[begin]] … [[rollback]] في psql | الأفضل لو انت متوصل بـ psql. مينفعش في محرر بيعمل commit بعد كل تشغيل |
| نسخة من القاعدة | الأفضل للتجارب الكبيرة. مبتقولش إن **إعدادات الإنتاج نفسها** سليمة |
| طلب حقيقي وتمسحه | بيسيب رقم وإيميل وتقرير، وبيحتاج حد يفتكر يمسح |
| اختبار من بره بحساب مؤقت | مكمّل للطريقة دي: القراية والصلاحيات (200 و 401 و 403) تتجرّب من الـ API نفسه. وامسح الحساب بعدها وعدّ |

---

## الخلاصة: شكل كل تجربة

1. أرقام قبل.
2. كتلة [[do]]: جهّز كصاحب القاعدة، بدّل الدور، اعمل الخطوة، سجّل.
3. جرّب اللي **مينفعش** يحصل كمان.
4. [[raise exception]] بالتقرير.
5. نفس الأرقام بعد.`,
          lines: [
            R`كتلة كود تتنفّذ مرة واحدة، ومفيش دالة بتتخزن.`,
            R`المتغير اللي هنجمع فيه التقرير، بيبدأ نص فاضي.`,
            R`بداية خطوات الكتلة، وكل اللي بينها وبين [[end]] بيتنفّذ كأنه أمر واحد.`,
            R`«أنا المستخدم رقم ١». [[perform]] = نفّذ ومش عايز النتيجة.`,
            R`وبصلاحيات عضو عادي، زي ما الـ API بيدخل.`,
            R`الخطوة الحقيقية، ونتيجتها اتزوّدت في التقرير.`,
            R`ارجع صاحب القاعدة عشان تقدر تعدّ.`,
            R`ارمي التقرير كخطأ: كل اللي فوق يترجع، والنص يوصلك.`,
            R`آخر الكتلة، بنفس الاسم اللي بدأت بيه.`,
          ],
          sol: R`الخمس أرقام هي هي. ومن غير [[raise exception]] بيفضل: طلب ٩٠٠٠٠١ حالته [[approved]]، وصف على رف عادل، وإيميل في [[outbox]] مستني يتبعت لعميل حقيقي. السطر ده هو كل الأمان في الطريقة، فاكتبه **الأول** قبل ما تكتب الخطوات.

اتشغّل على [[postgres:18]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أنهي من دول بيترجع مع [[rollback]]؟ (١) [[create table]]، (٢) [[nextval]]، (٣) صف اتضاف من trigger، (٤) [[setval]]، (٥) [[truncate]]، (٦) [[alter sequence ... restart]]. اكتب توقعك وجرّبهم في سكربت واحد.`, done: R`عندك جدول بست سطور، واتنين منهم «مبيترجعش».`, sol: R`~~~sql what.sql
create sequence a; create sequence b; create sequence c; create table t (id int); create table log (what text);
insert into t values (1);
create function note() returns trigger language plpgsql as $$ begin insert into log values ('trigger ran'); return null; end $$;
create trigger t_note after insert on t for each row execute function note();
begin;
create table fresh (id int);
select nextval('c') as took_from_c;
insert into t values (2);
select setval('a', 50) as set_a;
alter sequence b restart with 900;
truncate t;
rollback;
select to_regclass('fresh') is null as table_gone, (select count(*) from t) as rows_in_t, (select count(*) from log) as trigger_rows;
select nextval('a') as a, nextval('b') as b, nextval('c') as c;
~~~

~~~text الناتج
 took_from_c
-------------
           1
(1 row)

 set_a
-------
    50
(1 row)

 table_gone | rows_in_t | trigger_rows
------------+-----------+--------------
 t          |         1 |            0
(1 row)

 a  | b | c
----+---+---
 51 | 1 | 2
(1 row)
~~~

[[nextval]] و [[setval]] بس مبيترجعوش. العداد [[a]] كمّل من ٥١ مع إن الـ transaction اترجعت، و [[b]] رجع لـ ١.

المفاجأة لناس كتير [[truncate]] و [[create table]]: في Postgres بيترجعوا عادي، بعكس MySQL اللي أوامر الـ DDL فيه بتعمل commit لوحدها.` },
            { lvl: 'تطبيق', t: R`**ابني:** زرار «احفظ الإعدادات» بيبعت الفورم كله. اثبت على القاعدة الحقيقية إن فتح الصفحة والحفظ من غير أي تعديل مبيغيّرش حاجة: احفظ نفس الإعدادات، وقارن مفتاح مفتاح، واعرف إيه اللي بيحصل لو الفورم نسي مفتاح.`, done: R`التقرير بيقول أنهي مفاتيح اتغيرت من مجرد الحفظ، والقاعدة زي ما هي.`, sol: R`~~~sql settings.sql
create function save_settings(p jsonb) returns void language sql as $$
  update settings set data = jsonb_build_object(
    'card', coalesce((p->>'card')::boolean, false), 'title', p->>'title',
    'bank', jsonb_build_object('iban', p->'bank'->>'iban')) where id
$$;
do $t$
declare
  was jsonb := (select data from settings);
  now_is jsonb;
  res text := '';
  k text;
begin
  perform save_settings(was);                       -- save what is already there
  select data into now_is from settings;
  for k in select jsonb_object_keys(was || now_is) loop
    if was->k is distinct from now_is->k then res := res || format(E'%s: %s -> %s\n', k, was->k, now_is->k); end if;
  end loop;
  perform save_settings(was - 'card');              -- the form forgot one key
  res := res || format(E'without card key: %s\n', (select data->'card' from settings));
  raise exception E'ROUND TRIP\n%', res;
end $t$;
~~~

~~~text الناتج
ERROR:  ROUND TRIP
bank: {} -> {"iban": null}
without card key: false
~~~

- الاختبار ده اسمه round trip: اقرا، احفظ نفس اللي قريته، اقرا تاني. المفروض مفيش فرق.
- ظهر فرق: [[bank]] كانت [[{}]] وبقت فيها خانة فاضية. هنا مش ضار، بس كود بيسأل «فيه بنك؟» بـ [[bank <> '{}']] هيتلخبط.
- السطر التاني هو الخطر: فورم نسي يبعت [[card]]، و [[coalesce(..., false)]] قفلت الدفع بالكارت من غير ما حد يقصد. الحل في [[save_settings]]: المفتاح الغايب يفضل زي ما هو (درس «تعديل بالجملة»).
- [[was || now_is]] بيدمج الاتنين فنلف على كل المفاتيح القديمة والجديدة. و [[is distinct from]] عشان مفتاح مش موجود = [[null]].` },
            { lvl: 'تحدي', t: R`**ابني أداة:** [[try.sh file.sql]] بتشغّل أي ملف SQL جوه [[begin]] و [[rollback]] وتوريك ناتجه، وبترفض ملف جواه [[commit]] (هيكسر الحماية) أو أمر مينفعش يتشغّل جوه transaction.`, done: R`ملف سليم اتشغّل واترجع، وملف فيه [[commit]] اترفض بـ exit code مش صفر.`, sol: R`~~~bash try.sh
#!/usr/bin/env bash
# try.sh file.sql : run it for real, show what it did, keep nothing
set -euo pipefail
file=$__{1:?usage: try.sh file.sql}
# the file without function bodies and comments: a plpgsql "end;" is not the end of a transaction
plain=$(perl -0pe 's/\$(\w*)\$.*?\$\1\$//gs; s/--.*//g' "$file")
ends='(^|;)[[:space:]]*(commit|rollback|abort|end)([[:space:]]+(work|transaction|and|no|chain))*[[:space:]]*;'
alone='(^|;)[[:space:]]*(vacuum|create[[:space:]]+(unique[[:space:]]+)?index[[:space:]]+concurrently)'
if grep -Eiq "$ends|$alone" <<<"$plain"; then
  echo "refused: $file commits by itself or can't run in a transaction" >&2; exit 2
fi
{ echo 'begin;'; cat "$file"; echo; echo 'rollback;'; } |
  docker exec -i pg-lab psql -U postgres -v ON_ERROR_STOP=1 -v SHOW_CONTEXT=never 2>&1
~~~

~~~bash
echo "update orders set status = 'cancelled' where status = 'pending' returning number, buyer;" > cancel.sql
printf "delete from orders;\ncommit;\n" > bad.sql
bash try.sh cancel.sql; echo "exit $?"
bash try.sh bad.sql; echo "exit $?"
~~~

~~~text الناتج
BEGIN
 number | buyer
--------+-------
   1201 |     3
   1204 |     2
   1205 |     3
(3 rows)

UPDATE 3
ROLLBACK
exit 0
refused: bad.sql commits by itself or can't run in a transaction
exit 2
~~~

- [[ON_ERROR_STOP=1]]: psql يقف عند أول خطأ بدل ما يكمّل. والـ transaction المفتوحة بتترجع لما الاتصال يقفل، فمفيش حاجة بتفضل حتى لو [[rollback]] متنفّذتش.
- فحص [[commit]] هو أهم سطر: من غيره الملف التاني كان هيمسح الطلبات بجد، و [[rollback]] اللي في الآخر تيجي متأخرة.
- مش [[commit]] لوحدها: [[rollback;]] و [[abort;]] و [[end;]] في نص الملف بيقفلوا الـ transaction برضه، واللي بعدهم بيتنفّذ بجد. و [[(^|;)]] معناها «أول السطر أو بعد فاصلة منقوطة»، عشان [[select 1; commit; delete ...]] في سطر واحد.
- [[perl -0pe]] بتشيل أجسام الدوال والتعليقات **من نسخة الفحص بس**. من غيرها أي كتلة [[do]] فيها [[end;]] كانت هتترفض، ومنهم [[trial.sql]] بتاع الدرس.
- الفحص ده بالنص، فبيمسك الأشكال العادية بس. متشغّلش بيه ملف محدش قراه.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: DO", url: "https://www.postgresql.org/docs/current/sql-do.html" },
            { t: "PostgreSQL Docs: Trapping Errors", url: "https://www.postgresql.org/docs/current/plpgsql-control-structures.html#PLPGSQL-ERROR-TRAPPING" },
            { t: "PostgreSQL Docs: Sequence Manipulation Functions (nextval is never rolled back)", url: "https://www.postgresql.org/docs/current/functions-sequence.html" },
            { t: "PostgreSQL Docs: ALTER SEQUENCE", url: "https://www.postgresql.org/docs/current/sql-altersequence.html" },
          ],
        },
        {
          cmd: "مين بيشاور على الصف ده",
          title: R`قبل ما تمسح صف: اسأل القاعدة مين بيشاور عليه، ومين بيشاور عليه من غير ما القاعدة تعرف`,
          pre: [{ to: "data/ON DELETE", why: R`[[cascade]] و [[restrict]] و [[set null]]` }, { to: "sec/حذف الحساب", why: R`القرار: إيه اللي بيتمسح وإيه اللي بيفضل` }],
          learn: R`تطلّع في استعلام واحد كل foreign key بيشاور على جدول، وعدد الصفوف في كل واحد، وتلاقي المربوط بالإيميل أو بمسار ملف، وبعدها تكتب حذف مبيسيبش بيانات شخصية ومبيضيّعش سجل الفلوس.`,
          out: R`قبل: ٤ جداول بتشاور على الحساب، وجدولين فيهم إيميله من غير ربط، وملف إيصال. بعد: كله صفر، والطلبين لسه موجودين بمبالغهم، والملف في طابور المسح.`,
          desc: R`زرار «احذف حسابي» اتكتب في سطر: [[delete from users where id = 5]]. في محل خرايط معمل السطر ده بيقع، لأن العميل عنده طلبات. ولو كان نجح كان هيبقى أوحش: طلبات بفلوس مختفية من التقرير، وإيميله لسه في قايمة النشرة.

قبل أي حذف أو تعديل كبير، فيه سؤال واحد: مين بيشاور على الصف ده؟ والقاعدة بتجاوب على نصّه بس.`,
          example: R`select conrelid::regclass, conname, confdeltype from pg_constraint where contype = 'f' and confrelid = 'users'::regclass;
select * from points_at('users', 5);
alter table orders alter column user_id drop not null;
alter table orders add constraint orders_user_id_fkey foreign key (user_id) references users on delete set null;
select o.id, u.email from orders o left join users u on u.id = o.user_id;`,
          flag: "script",
          try: R`اقرا [[setup.sql]] بس، واكتب على ورقة: لو العميل ٥ مسح حسابه، إيه اللي هيحصل في كل جدول من السبعة؟ وبعدين شغّل [[refs.sql]] وقارن. أنهي جدولين مش في الناتج؟`,
          deep: {
            why: R`محدش فاكر كل الجداول. اللي بيكتب زرار الحذف بيفتكر الطلبات والمكتبة، وينسى جدول إعجابات اتعمل السنة اللي فاتت. القاعدة فاكرة كل foreign key، فاسألها بدل ذاكرتك.`,
            how: R`كل قيد متسجّل في جدول نظام اسمه [[pg_constraint]]: [[conrelid]] الجدول اللي عليه القيد، و [[confrelid]] الجدول اللي بيشاور عليه (حرف [[f]] = foreign)، و [[confdeltype]] حرف واحد بيقول يحصل إيه عند الحذف.

واللي القاعدة متعرفوش: إيميل متكرر كنص في جدول تاني، ورقم جوه [[jsonb]]، ومسار ملف على التخزين. دول بتدوّر عليهم بأسامي الأعمدة.`,
            when: R`قبل حذف حساب أو منتج أو باقة، وقبل ما تمسح صف «قديم» في جدول إعدادات، وقبل تغيير [[id]] أو [[slug]] حد كاتبه في لينك.`,
            mistakes: R`تغيّر [[restrict]] لـ [[cascade]] عشان الخطأ يختفي: مسحت سجل الفلوس. تكتب دالة حذف بتاخد رقم الحساب من الطلب وتصدّقه. تمسح الملف قبل الصف، والصف يفشل، فالطلب بيشاور على إيصال مش موجود. تنسى إن [[join]] العادي في لوحة الأدمن هيخفي الطلبات اللي صاحبها بقى [[null]]. وتسيب عمود الـ foreign key من غير index (تمرين ٣).`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
~~~

~~~sql setup.sql
create table users (id int primary key, email text unique not null, is_admin boolean not null default false);
create table orders (
  id int primary key, user_id int not null references users on delete restrict,
  amount_cents int not null, paid_from text, note text, receipt_path text
);
create table shelf (user_id int references users on delete cascade, book text, primary key (user_id, book));
create table reviews (id int primary key, author int references users on delete set null, body text);
create table review_likes (review_id int references reviews on delete cascade, user_id int references users on delete cascade, primary key (review_id, user_id));
create table newsletter (email text primary key);
create table mail_log (id int primary key, email_to text, subject text);

insert into users values (1, 'noha@lab.test', true), (5, 'adel@lab.test', false), (6, 'mai@lab.test', false);
insert into orders values (70, 5, 24000, '0100 *** 4411', 'gift for my sister', 'receipts/5/70.jpg'), (71, 5, 9000, null, null, null), (72, 6, 24000, null, null, 'receipts/6/72.jpg');
insert into shelf values (5, 'Atlas'), (5, 'Compass'), (6, 'Atlas');
insert into reviews values (90, 5, 'Great maps'), (91, 6, 'Fine');
insert into review_likes values (90, 6), (91, 5);
insert into newsletter values ('adel@lab.test'), ('mai@lab.test');
insert into mail_log values (1, 'adel@lab.test', 'Your order 70'), (2, 'mai@lab.test', 'Your order 72');
~~~

---

## العَرَض

~~~sql naive.sql
delete from users where id = 5;
~~~

~~~text الناتج
ERROR:  update or delete on table "users" violates RESTRICT setting of foreign key constraint "orders_user_id_fkey" on table "orders"
DETAIL:  Key (id)=(5) is referenced from table "orders".
~~~

الخطأ ده **خدمة**: [[on delete restrict]] على الطلبات منع سطر واحد من إنه يمسح تاريخ الفلوس. (قبل Postgres 18 الرسالة بتقول [[violates foreign key constraint]] من غير كلمة [[RESTRICT setting]].) وهو بيقف عند أول جدول، فمبيقولكش الباقي.

---

## ١. اللي القاعدة تعرفه

~~~sql refs.sql
select c.conrelid::regclass as from_table, a.attname as column,
       case c.confdeltype when 'r' then 'RESTRICT' when 'a' then 'NO ACTION' when 'c' then 'CASCADE' when 'n' then 'SET NULL' when 'd' then 'SET DEFAULT' end as on_delete,
       not a.attnotnull as can_be_null
from pg_constraint c
join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any (c.conkey)
where c.contype = 'f' and c.confrelid = 'users'::regclass
order by 1, 2;
~~~

~~~text الناتج
  from_table  | column  | on_delete | can_be_null
--------------+---------+-----------+-------------
 orders       | user_id | RESTRICT  | f
 shelf        | user_id | CASCADE   | f
 reviews      | author  | SET NULL  | t
 review_likes | user_id | CASCADE   | f
(4 rows)
~~~

- [[::regclass]]: بيحوّل رقم الجدول الداخلي لاسمه، والعكس.
- [[c.conkey]]: أرقام الأعمدة اللي عليها القيد، و [[pg_attribute]] فيه أسامي الأعمدة. و [[= any (...)]] يعني «واحد من القايمة».
- [[case ... end]]: بيترجم الحرف لكلمة.

اقرا العمودين الأخرانيين مع بعض: [[orders]] هترفض، وكمان مينفعش تبقى فاضية. دي اللي محتاجة قرار.

وعدد الصفوف الحقيقي للعميل ده:

~~~sql counts.sql
create function points_at(p_table regclass, p_id int) returns table (place text, on_delete "char", n bigint) language plpgsql stable as $$
declare
  r record;
begin
  for r in select c.conrelid::regclass as t, a.attname as col, c.confdeltype as del
           from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any (c.conkey)
           where c.contype = 'f' and c.confrelid = p_table order by 1, 2 loop
    place := format('%s.%s', r.t, r.col);
    on_delete := r.del;
    execute format('select count(*) from %s where %I = $1', r.t, r.col) into n using p_id;
    return next;
  end loop;
end $$;
select * from points_at('users', 5);
~~~

~~~text الناتج
        place         | on_delete | n
----------------------+-----------+---
 orders.user_id       | r         | 2
 shelf.user_id        | c         | 2
 reviews.author       | n         | 1
 review_likes.user_id | c         | 1
(4 rows)
~~~

الدالة بتلف على نفس الاستعلام، وتعدّ في كل جدول. [[execute format(...)]] لأن اسم الجدول متغيّر: [[%I]] بتحط الاسم بتنصيصه، و [[$1]] مكان الرقم. و [[return next]] بتزوّد صف في النتيجة. الدالة دي تنفع مع أي جدول.

---

## ٢. اللي القاعدة متعرفوش

~~~sql byname.sql
select table_name, column_name from information_schema.columns
where table_schema = 'public' and column_name ~ 'mail|user|author|owner|created_by' and table_name <> 'users'
order by 1, 2;
~~~

~~~text الناتج
  table_name  | column_name
--------------+-------------
 mail_log     | email_to
 newsletter   | email
 orders       | user_id
 review_likes | user_id
 reviews      | author
 shelf        | user_id
(6 rows)
~~~

قارن بالقايمة الأولى، هتلاقي جدولين جداد: [[mail_log.email_to]] و [[newsletter.email]]. مربوطين بالإيميل كنص من غير foreign key، فمفيش [[cascade]] هيوصل لهم.

وفي [[orders]] نفسه: [[paid_from]] (رقم اللي حوّل) و [[note]] بيانات شخصية جوه صف هيفضل، و [[receipt_path]] مسار ملف على التخزين. دي بتلاقيها بقراية أعمدة كل جدول في القايمة، مش باستعلام.

---

## ٣. القرار

| المكان | القرار | ليه |
|---|---|---|
| [[orders]] | يفضل، و [[user_id]] يبقى [[null]] | سجل مالي |
| [[paid_from]] و [[note]] | يتفضّوا | شخصي، ومش محتاجينه للحسابات |
| ملف الإيصال | يتمسح | شخصي |
| [[shelf]] و [[review_likes]] | [[cascade]] زي ما هم | ملهمش معنى من غيره |
| [[reviews]] | [[set null]] زي ما هي | الرأي يفضل من غير اسم. (لو صاحبه عايزه يتمسح، غيّرها) |
| [[newsletter]] و [[mail_log]] | يتمسحوا بالإيميل | محدش هيمسحهم غيرك |

الطلبات تفضل قد إيه؟ ده سؤال للمحاسب والقانون في بلدك، مش للكود (درس «حذف الحساب» في تاب «الأمان»).

---

## ٤. التنفيذ

~~~sql migrate.sql
begin;
alter table orders alter column user_id drop not null;
alter table orders drop constraint orders_user_id_fkey;
alter table orders add constraint orders_user_id_fkey foreign key (user_id) references users on delete set null;
create table files_to_delete (path text primary key, added_at timestamptz not null default now());
alter table files_to_delete enable row level security;      -- no policy: nobody reads these paths through an API

create function delete_account(p_user int) returns void language plpgsql as $$
declare
  u users;
begin
  select * into u from users where id = p_user for update;
  if not found then raise exception 'no_such_user'; end if;
  if u.is_admin then raise exception 'admin_account'; end if;

  insert into files_to_delete (path) select receipt_path from orders where user_id = p_user and receipt_path is not null
    on conflict (path) do nothing;                          -- two orders can share one receipt
  update orders set paid_from = null, note = null, receipt_path = null where user_id = p_user;
  delete from newsletter where email = u.email;
  delete from mail_log where email_to = u.email;
  delete from users where id = p_user;
end $$;
revoke execute on function delete_account(int) from public; -- only our server, after it checked who is asking
commit;
~~~

- الـ foreign key مبيتعدّلش قاعدة الحذف بتاعته، بيتشال ويتحط تاني. الاتنين في transaction واحدة، فمفيش لحظة من غير قيد.
- [[for update]]: لو داس الزرار مرتين، التانية تستنى الأولى وبعدها [[no_such_user]].
- حساب الأدمن ممنوع: أدمن واحد مسح نفسه = محدش يقدر يدخل اللوحة.
- **الدالة بتاخد رقم أي حد، ومبتسألش مين بينادي.** عشان كده الـ [[revoke]]: السيرفر بس هو اللي يناديها، وبرقم **الجلسة** مش برقم جاي في الطلب، وبعد ما يتأكد من كلمة السر تاني. لو الواجهة بتكلّم القاعدة على طول (Supabase)، شيل الـ parameter خالص وخد الرقم من [[auth.uid()]]، و [[revoke]] من [[anon]] بالاسم كمان. دالة حذف بتصدّق الرقم اللي جالها = أي حد يمسح أي حد.
- **الملفات في جدول [[files_to_delete]]، مش مسح على طول.** القاعدة متقدرش تمسح ملف من التخزين، والترتيب مهم: الصف الأول، ولما الـ transaction تنجح، برنامج بيقرا الجدول ويمسح الملفات. لو المسح فشل، المسار لسه متسجّل ويتجرّب تاني. ولو الحذف نفسه فشل، الملف لسه سليم.

في Supabase مسح الملف بيتعمل من الـ Storage API ([[storage.from("receipts").remove([path])]])، مش بـ [[delete from storage.objects]]: ده بيمسح السطر ويسيب الملف (من وثائق Supabase).

---

## التأكيد

~~~sql test.sql
select delete_account(1);
select delete_account(5);
select * from orders order by id;
select * from points_at('users', 5);
select (select count(*) from newsletter where email = 'adel@lab.test') as newsletter,
       (select count(*) from mail_log where email_to = 'adel@lab.test') as mail_log,
       (select array_agg(path) from files_to_delete) as files;
select id, author, body from reviews order by id;
~~~

~~~text الناتج
ERROR:  admin_account
 delete_account
----------------

(1 row)

 id | user_id | amount_cents | paid_from | note |   receipt_path
----+---------+--------------+-----------+------+-------------------
 70 |         |        24000 |           |      |
 71 |         |         9000 |           |      |
 72 |       6 |        24000 |           |      | receipts/6/72.jpg
(3 rows)

        place         | on_delete | n
----------------------+-----------+---
 orders.user_id       | n         | 0
 shelf.user_id        | c         | 0
 reviews.author       | n         | 0
 review_likes.user_id | c         | 0
(4 rows)

 newsletter | mail_log |        files
------------+----------+---------------------
          0 |        0 | {receipts/5/70.jpg}
(1 row)

 id | author |    body
----+--------+------------
 90 |        | Great maps
 91 |      6 | Fine
(2 rows)
~~~

بالترتيب: الأدمن اترفض. العميل اتمسح. الطلبين ٧٠ و ٧١ موجودين بمبالغهم من غير اسم ولا ملاحظة، وطلب مي زي ما هو. مفيش صف بيشاور عليه. والإيميل اختفى من الجدولين، والملف في الطابور، والرأي فضل من غير صاحب.

وحاجة أخيرة ناس كتير بتكتشفها بعد أسبوع: **صفحة الطلبات في لوحة الأدمن.**

~~~sql report.sql
select o.id, u.email, o.amount_cents from orders o join users u on u.id = o.user_id order by o.id;
select o.id, coalesce(u.email, '(deleted account)') as email, o.amount_cents from orders o left join users u on u.id = o.user_id order by o.id;
~~~

~~~text الناتج
 id |    email     | amount_cents
----+--------------+--------------
 72 | mai@lab.test |        24000
(1 row)

 id |       email       | amount_cents
----+-------------------+--------------
 70 | (deleted account) |        24000
 71 | (deleted account) |         9000
 72 | mai@lab.test      |        24000
(3 rows)
~~~

أول استعلام هو اللي كان في اللوحة: الطلبين اختفوا، وإجمالي المبيعات نقص. [[join]] بيشيل أي صف ملوش مقابل. [[left join]] مع [[coalesce]] بيرجّعهم. فبعد أي [[set null]]: دوّر في الكود على كل [[join]] مع الجدول ده.

---

## الخلاصة

1. [[pg_constraint]]: مين بيشاور، وهيحصل إيه.
2. [[points_at]]: كام صف فعلًا.
3. أسامي الأعمدة: مين مربوط بنص.
4. الملفات: طابور، والصف قبل الملف.
5. الـ [[join]] في التقارير.
6. عدّ تاني بعد الحذف.`,
          lines: [
            R`كل foreign key بيشاور على [[users]]: من أنهي جدول، واسمه، وحرف قاعدة الحذف.`,
            R`دالتنا: نفس القايمة ومعاها عدد الصفوف للمستخدم ٥.`,
            R`الطلب مسموح يبقى من غير صاحب.`,
            R`ولما صاحبه يتمسح، العمود يبقى [[null]] والطلب يفضل. (القيد القديم بنفس الاسم اتشال قبلها.)`,
            R`التقرير بيعرض كل الطلبات، حتى اللي صاحبها اتمسح.`,
          ],
          sol: R`[[newsletter]] و [[mail_log]]: فيهم الإيميل كنص عادي من غير [[references]]. لو سبتهم، العميل اللي مسح حسابه هيفضل يوصله إيميل عروض، وده أكتر حاجة بتخلّي الناس تشتكي.

اتشغّل على [[postgres:18]]. مسح الملف من التخزين نفسه من وثائق Supabase.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في [[refs.sql]]، [[reviews.author]] قاعدته [[SET NULL]]، والرأي ٩٠ بتاع عادل عليه إعجاب من مي. لو مسحنا **الرأي** ٩٠ مش الحساب، الإعجاب يحصله إيه؟ اكتب الاستعلام اللي يقولك من غير ما تفتح [[setup.sql]].`, done: R`جاوبت من ناتج القاعدة، مش من الملف.`, sol: R`~~~sql
select * from points_at('reviews', 90);
~~~

~~~text الناتج
         place          | on_delete | n
------------------------+-----------+---
 review_likes.review_id | c         | 1
(1 row)
~~~

حرف [[c]] = [[cascade]]: الإعجاب هيتمسح مع الرأي. نفس الدالة، وجدول تاني. ولو كان فيه جدول بيشاور على [[review_likes]] كان هيتأثر هو كمان، فكل ما تطلعلك [[c]] اسأل نفس السؤال عن الجدول ده.` },
            { lvl: 'تطبيق', t: R`**ابني:** عندك صفحة دليل [[slug]] بتاعها [[packing]] ومكتوب بالإيد في زرار الصفحة الرئيسية، وعملت نسخة جديدة منها. بدّل الجديدة مكان القديمة من غير ما اللينك يتغيّر، ومن غير ما تلمس الكود. خد بالك من [[unique]].`, done: R`نفس الـ slug بيفتح الجديدة، والقديمة لسه موجودة ومخفية.`, sol: R`~~~sql swap.sql
create table guides (id int primary key, slug text unique not null, title text, is_live boolean not null);
insert into guides values (1, 'packing', 'Packing (old)', true), (2, 'packing-2027', 'Packing 2027', false);
begin;
update guides set is_live = false, slug = 'packing-old' where id = 1 and slug = 'packing';
update guides set slug = 'packing', is_live = true where id = 2;
commit;
select * from guides order by id;
~~~

~~~text الناتج
 id |    slug     |     title     | is_live
----+-------------+---------------+---------
  1 | packing-old | Packing (old) | f
  2 | packing     | Packing 2027  | t
(2 rows)
~~~

- الترتيب إجباري: القديمة تسيب الاسم الأول ([[packing-old]])، وبعدين الجديدة تاخده. العكس بيقع في [[duplicate key]].
- الاتنين في transaction واحدة، فمفيش زائر يفتح اللينك في النص ويلاقي 404.
- [[and slug = 'packing']] في الشرط: لو حد عمل التبديل قبلك، الأمر مش هيلمس حاجة، بدل ما يغيّر اسم صف غلط.

وقبل التبديل نفس سؤال الدرس: [[select * from points_at('guides', 1)]] مين بيشاور على القديمة بالـ [[id]]، و [[grep -rn "packing"]] في الكود مين بيشاور عليها بالاسم.` },
            { lvl: 'تحدي', t: R`**قيس:** foreign key على جدول فيه مليونين صف. امسح صف واحد من الجدول الأب (عليه ٢٠ صف بيشاوروا) من غير index على عمود الربط، وبعدين مع index. وفسّر الفرق.`, done: R`رقمين بالميلي ثانية، وعندك استعلام أو طريقة تعرف بيها العمود ملوش index.`, sol: R`~~~sql plan.sql
create table maps (id int primary key);
create table map_views (id int generated always as identity primary key, map_id int references maps on delete cascade);
insert into maps select generate_series(1, 100000);
insert into map_views (map_id) select 1 + g % 100000 from generate_series(1, 2000000) g;
vacuum analyze maps, map_views;
\timing on
\echo no index
delete from maps where id = 7;
delete from maps where id = 8;
\timing off
create index on map_views (map_id);
\timing on
\echo with an index
delete from maps where id = 9;
delete from maps where id = 10;
~~~

~~~text الناتج (\echo بتطبع العنوان، وكل حالة متقاسة مرتين)
no index
Time: 76.760 ms
Time: 71.937 ms
with an index
Time: 2.232 ms
Time: 1.974 ms
~~~

Postgres بيعمل index لوحده على الناحية **اللي بيتشاور عليها** (الـ primary key)، مش على العمود اللي بيشاور. فكل حذف لصف واحد كان لازم يقرا المليونين عشان يلاقي مين بيشاور عليه. مع الـ index راح لهم على طول.

ولو جدول عليه عشر foreign keys من غير index، الحذف بيضرب في عشرة. اعرف الناقص: قارن أعمدة [[refs.sql]] بناتج [[\d map_views]]، وأي عمود ربط مش أول عمود في index محتاج واحد.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: pg_constraint", url: "https://www.postgresql.org/docs/current/catalog-pg-constraint.html" },
            { t: "PostgreSQL Docs: Foreign Keys", url: "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK" },
            { t: "Supabase Docs: Delete Objects", url: "https://supabase.com/docs/guides/storage/management/delete-objects" },
          ],
        },
        {
          cmd: "تعديل بالجملة",
          title: R`تعدّل ٢٤ صف عليهم نتايج قديمة: صلّحهم مكانهم، ومعاك نسخة تتقارن بيها`,
          pre: ["pg/مين بيشاور على الصف ده", "pg/جرّب ورجّع", { to: "data/window functions", why: R`[[row_number]] و [[partition by]]` }],
          learn: R`تكتشف القيم اللي البرنامج خمّنها بدل المستخدم، وتعدّل الصفوف بنفس الـ [[id]] بدل ما تمسح وتضيف، وتثبت بنسخة إن اللي اتغير هو المطلوب بس وإن النتيجة القديمة لسه بتتقري.`,
          out: R`المدى لكل محور من [[1..10]] و [[0..10]] بقى [[3..12]] للاتنين. والنسخة بتقول ٢١ سطر اتغيروا، وإجابات مي القديمة الستة لسه موجودة.`,
          desc: R`استبيان «أسلوب شغلك» معمل: ٦ عبارات على محورين، وكل عبارة ٤ اختيارات درجاتها من ١ لـ ٤. اتكتب بالجملة من فورم، والدرجات محدش كتبها، فالفورم حط ترتيب الاختيار من **صفر** من غير ما يقول. النتايج طالعة أقل، ومحورين مش على نفس المقياس. وفيه ناس حلّته خلاص.

الحل السهل (امسح الاختيارات وضيفها صح) بيضيّع كل النتايج القديمة، لأن الإجابة متخزّنة برقم الاختيار.`,
          example: R`create table _bak_options as table options;
update options o set score = r.rn from ranked r where r.id = o.id;
select b.id, b.score, o.score from _bak_options b left join options o using (id) where o.score is distinct from b.score;
update options o set score = b.score from _bak_options b where b.id = o.id;
drop table _bak_options;`,
          flag: "script",
          try: R`شغّل [[setup.sql]] و [[look.sql]]. من غير ما تكمّل: أنهي عبارة حد صلّحها بإيده؟ وأنهي عبارة درجاتها نازلة، وهل ده غلط ولا مقصود؟`,
          deep: {
            why: R`البيانات اللي عليها نتايج مش زي بيانات جديدة: فيه صفوف تانية حافظة رقم الصف بتاعك. [[delete]] ثم [[insert]] بيدّي نفس الشكل بأرقام جديدة، والقديم بيشاور على حاجة مش موجودة، ومفيش خطأ لأن الإجابات في array ملوش foreign key.`,
            how: R`[[row_number() over (partition by question_id order by pos)]] بيدّي كل اختيار ترتيبه جوه سؤاله: ١، ٢، ٣، ٤. ده الرقم الصح، من غير ما نكتب ٢٤ سطر بإيدنا. وبعدين [[update ... from]] بيوصّل كل رقم لصفّه بالـ [[id]].

والنسخة ([[create table ... as table ...]]) صورة من الجدول قبل ما تلمسه. فايدتها الأولى مش الرجوع، فايدتها **المقارنة**: «وريني كل اللي اتغير».`,
            when: R`أسعار، أو درجات، أو تصنيفات بتتعدّل كلها مرة واحدة، وفيه حاجة قديمة بتشاور عليها. ولو عايز تجرّب من شاشة الموقع نفسها: [[begin]] و [[rollback]] مش هينفعوا (الموقع في اتصال تاني ومش شايف اللي لسه متعملوش commit)، فالنسخة هي الطريقة.`,
            mistakes: R`تسيب جدول النسخة في [[public]] من غير [[enable row level security]] على منصة زي Supabase: بقى مفتوح في الـ API. تمسح النسخة قبل ما تعدّ. تقلب الاتجاه المعكوس وانت بتصلّح. تقول «كل عبارة نازلة تبقى معكوسة» على مقياس كله مكتوب من ٥ لـ ١ (تمرين ٣). وتقلب القيمة الافتراضية في الفورم في سكوت بدل ما تعرضها: فيه مقاييس تانية بتبدأ من صفر فعلًا.`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
~~~

~~~sql setup.sql
create table questions (id int primary key, axis text not null, pos int not null, body text not null);
create table options (id int generated always as identity (start with 101) primary key, question_id int not null references questions on delete cascade, pos int not null, label text not null, score int not null);
create table bands (id int primary key, min int, max int, title text);
create table attempts (id int primary key, who text, picks int[] not null, total int, band_id int references bands on delete set null);

insert into questions values
  (1, 'focus', 1, 'I finish one thing before the next'), (2, 'focus', 2, 'I plan my day'), (3, 'focus', 3, 'Messages pull me away'),
  (4, 'order', 4, 'My desk is clear'), (5, 'order', 5, 'I know where my files are'), (6, 'order', 6, 'I keep a list');
insert into options (question_id, pos, label, score)
select q.id, o.pos, o.label, case q.id when 1 then o.pos when 3 then 4 - o.pos else o.pos - 1 end
from questions q cross join (values (1, 'never'), (2, 'sometimes'), (3, 'often'), (4, 'always')) o(pos, label)
order by q.id, o.pos;
insert into options (question_id, pos, label, score) values (6, 5, 'always, every day', 4);

insert into bands values (1, 0, 9, 'Getting started'), (2, 10, 19, 'Steady');
insert into attempts values (1, 'mai', '{104,107,109,116,119,124}', 15, 2);
~~~

[[picks]] هي أرقام الاختيارات اللي مي اختارتها، في array. و [[bands]] نطاقات النتيجة: من ١٠ لـ ١٩ = «Steady».

---

## ١. اعرض الموجود في سطر لكل عبارة

~~~sql look.sql
select q.id, q.axis, string_agg(o.label || '=' || o.score, ' / ' order by o.pos) as options
from questions q join options o on o.question_id = q.id group by q.id order by q.pos;
~~~

~~~text الناتج
 id | axis  |                             options
----+-------+------------------------------------------------------------------
  1 | focus | never=1 / sometimes=2 / often=3 / always=4
  2 | focus | never=0 / sometimes=1 / often=2 / always=3
  3 | focus | never=3 / sometimes=2 / often=1 / always=0
  4 | order | never=0 / sometimes=1 / often=2 / always=3
  5 | order | never=0 / sometimes=1 / often=2 / always=3
  6 | order | never=0 / sometimes=1 / often=2 / always=3 / always, every day=4
(6 rows)
~~~

[[string_agg(... order by o.pos)]] بيلمّ اختيارات العبارة في سطر واحد. دلوقتي بتتقري بالعين:

- عبارة ١ بس من ١ لـ ٤: حد صلّحها بإيده.
- الباقي من صفر. في كود الفورم كان مكتوب [[score: index]]، والترتيب في JavaScript بيبدأ من صفر.
- عبارة ٣ نازلة، وده **مقصود**: «الرسايل بتشتتني» عبارة معكوسة. اللي يقول «أبدًا» هو الأكتر تركيز.
- عبارة ٦ فيها اختيار خامس زيادة.

ورقم يلخّص المشكلة، أقل وأعلى مجموع ممكن لكل محور:

~~~sql range.sql
select axis, sum(lo) as lowest, sum(hi) as highest, string_agg(distinct n::text, ',') as options_per_question
from (select q.axis, min(score) as lo, max(score) as hi, count(*) as n
      from questions q join options o on o.question_id = q.id group by q.id) t
group by axis order by axis;
~~~

~~~text الناتج
 axis  | lowest | highest | options_per_question
-------+--------+---------+----------------------
 focus |      1 |      10 | 4
 order |      0 |      10 | 4,5
(2 rows)
~~~

المفروض تلات عبارات × (١ لـ ٤) = من ٣ لـ ١٢ للاتنين. الاستعلام ده هو اختبار النجاح: هنشغّله تاني في الآخر.

---

## ٢. الطريق السهل بيعمل إيه

~~~sql wrong.sql
begin;
delete from options;
insert into options (question_id, pos, label, score)
select q.id, p, l, p from questions q cross join (values (1, 'never'), (2, 'sometimes'), (3, 'often'), (4, 'always')) o(p, l);
select a.who, cardinality(a.picks) as answered, count(o.id) as still_exist
from attempts a left join options o on o.id = any (a.picks) group by a.id;
rollback;
~~~

~~~text الناتج
 who | answered | still_exist
-----+----------+-------------
 mai |        6 |           0
(1 row)
~~~

مي جاوبت ٦، ومفيش ولا واحدة من إجاباتها موجودة. ومفيش أي خطأ. ([[rollback]]، فمحصلش حاجة.)

---

## ٣. نسخة، وبعدين التعديل

~~~sql backup.sql
create table _bak_options as table options;
create table _bak_bands as table bands;                  -- this one gets deleted, so it needs a copy too
alter table _bak_options enable row level security;
alter table _bak_bands enable row level security;
select (select count(*) from options) as live, (select count(*) from _bak_options) as copy;
~~~

~~~text الناتج
 live | copy
------+------
   25 |   25
(1 row)
~~~

الرقمين زي بعض، يعني النسخة كاملة. و [[enable row level security]] من غير أي سياسة = مقفول على الكل ما عدا صاحب القاعدة.

~~~sql change.sql
do $change$
begin
  if exists (select 1 from information_schema.columns where table_name = 'attempts' and column_name = 'band_snapshot') then
    raise exception 'already_done';
  end if;
  if exists (select 1 from attempts a join options o on o.id = any (a.picks) where o.pos = 5) then
    raise exception 'someone picked the option you are deleting';
  end if;

  -- the old result keeps its own words before the band goes
  alter table attempts add column band_snapshot jsonb;
  update attempts a set band_snapshot = to_jsonb(b) from bands b where b.id = a.band_id;
  delete from bands;

  -- same rows, same ids: only the numbers move
  with ranked as (
    select id, row_number() over (partition by question_id order by pos) as rn,
           first_value(score) over w > last_value(score) over w as falling
    from options
    window w as (partition by question_id order by pos rows between unbounded preceding and unbounded following)
  )
  update options o set score = case when r.falling then 5 - r.rn else r.rn end
  from ranked r where r.id = o.id and r.rn <= 4;

  delete from options where pos = 5;
end $change$;
~~~

بالترتيب:

- **أول شرط** بيخلّي تشغيله مرتين آمن: المرة التانية [[already_done]].
- **تاني شرط**: قبل ما نمسح الاختيار الخامس، حد اختاره؟
- **[[band_snapshot]]**: نطاق النتيجة القديم هيتمسح لأن معناه اتغير، والـ foreign key [[on delete set null]]، فمي كانت هتبقى من غير نتيجة. بننسخ النطاق **جوه** محاولتها الأول. ([[to_jsonb(b)]] = الصف كله كـ JSON.)
- **[[ranked]]**: لكل اختيار ترتيبه [[rn]]، وهل العبارة نازلة ([[falling]]): أول درجة أكبر من آخر درجة. و [[window w as (...)]] تعريف بنستخدمه مرتين بدل ما نكرره، و [[rows between ... following]] معناها «العبارة كلها» عشان [[last_value]] تشوف آخر صف فعلًا.
- **[[5 - r.rn]]** للمعكوسة: ١ بتبقى ٤، و ٤ بتبقى ١.
- كله في كتلة [[do]] واحدة: لو سطر وقع، مفيش حاجة اتغيرت.

---

## ٤. التأكيد: أربع أسئلة

**إيه اللي اتغير بالظبط؟**

~~~sql diff.sql
select b.question_id as q, b.label, b.score as was, o.score as now
from _bak_options b left join options o using (id)
where o.score is distinct from b.score order by b.id;
~~~

~~~text الناتج
 q |       label       | was | now
---+-------------------+-----+-----
 2 | never             |   0 |   1
 2 | sometimes         |   1 |   2
 2 | often             |   2 |   3
 2 | always            |   3 |   4
 3 | never             |   3 |   4
 3 | sometimes         |   2 |   3
 3 | often             |   1 |   2
 3 | always            |   0 |   1
 4 | never             |   0 |   1
 4 | sometimes         |   1 |   2
 4 | often             |   2 |   3
 4 | always            |   3 |   4
 5 | never             |   0 |   1
 5 | sometimes         |   1 |   2
 5 | often             |   2 |   3
 5 | always            |   3 |   4
 6 | never             |   0 |   1
 6 | sometimes         |   1 |   2
 6 | often             |   2 |   3
 6 | always            |   3 |   4
 6 | always, every day |   4 |
(21 rows)
~~~

عبارة ١ مش في القايمة (كانت صح)، وعبارة ٣ لسه نازلة، والاختيار الخامس بس هو اللي ملوش [[now]]. لو ظهر سطر مش متوقعه، تعرفه هنا مش من شكوى.

**المقياس بقى سليم؟** نفس [[range.sql]]:

~~~text run range.sql تاني
 axis  | lowest | highest | options_per_question
-------+--------+---------+----------------------
 focus |      3 |      12 | 4
 order |      3 |      12 | 4
(2 rows)
~~~

**القديم لسه بيتقري؟**

~~~sql old.sql
select a.who, a.total, a.band_id, a.band_snapshot->>'title' as shown_result, count(o.id) as answers_found
from attempts a left join options o on o.id = any (a.picks) group by a.id;
~~~

~~~text الناتج
 who | total | band_id | shown_result | answers_found
-----+-------+---------+--------------+---------------
 mai |    15 |         | Steady       |             6
(1 row)
~~~

الإجابات الستة موجودة بنفس أرقامها، والنتيجة «Steady» محفوظة من [[band_snapshot]]. الصفحة بتعرض: النطاق لو موجود، ولو لأ النسخة.

**حد جديد هياخد كام؟** تجربة بترجع لوحدها (درس «جرّب ورجّع»):

~~~sql member.sql
do $t$
declare
  r text;
begin
  -- the strongest answer everywhere: "always", and "never" on the reversed one
  insert into attempts (id, who, picks)
  select 900, 'trial', array_agg(id) from options where score = 4;
  select string_agg(axis || '=' || s, ', ' order by axis) into r from (
    select q.axis, sum(o.score) as s from attempts a join options o on o.id = any (a.picks) join questions q on q.id = o.question_id
    where a.id = 900 group by q.axis) t;
  insert into attempts (id, who, picks)
  select 901, 'trial', array_agg(id) from options where label = 'always';
  select r || E'\nalways to everything: ' || string_agg(axis || '=' || s, ', ' order by axis) into r from (
    select q.axis, sum(o.score) as s from attempts a join options o on o.id = any (a.picks) join questions q on q.id = o.question_id
    where a.id = 901 group by q.axis) t;
  raise exception E'TRIAL\nbest answers: %', r;
end $t$;
~~~

~~~text الناتج
ERROR:  TRIAL
best answers: focus=12, order=12
always to everything: focus=9, order=12
~~~

أحسن إجابة في كل حاجة = ١٢ في الاتنين. واللي قال «دايمًا» على كل حاجة أخد ٩ في التركيز، وده الدليل إن العبارة المعكوسة شغالة: «دايمًا بتشتت» = ١.

---

## ٥. لو حاجة طلعت غلط

التعديل عمل تلات حاجات: غيّر درجات، ومسح اختيار، ومسح نطاقات. فالرجوع لازم يرجّع التلاتة:

~~~sql restore.sql
begin;
update options o set score = b.score from _bak_options b where b.id = o.id;
insert into options overriding system value
  select b.* from _bak_options b where not exists (select 1 from options o where o.id = b.id);
insert into bands table _bak_bands;
update attempts set band_id = (band_snapshot->>'id')::int where band_id is null and band_snapshot is not null;

select (select count(*) from (table _bak_options except table options) x) as not_back_yet,
       (select count(*) from options) as options, (select count(*) from bands) as bands,
       (select band_id from attempts where who = 'mai') as mai_band;
rollback;
~~~

~~~text الناتج
 not_back_yet | options | bands | mai_band
--------------+---------+-------+----------
            0 |      25 |     2 |        2
(1 row)
~~~

- [[overriding system value]]: عشان الاختيار الممسوح يرجع **بنفس رقمه**، والعمود [[generated always]] مبيقبلش رقم مكتوب من غيرها.
- [[table a except table b]]: الصفوف اللي في الأولى ومش زيها في التانية. صفر = كل حاجة رجعت لأصلها.
- رقم نطاق مي رجع من [[band_snapshot]]، لأن مسح النطاق كان فضّاه.

جرّبناها جوه [[rollback]] عشان إحنا مبسوطين بالتعديل، وعشان نسخة محدش جرّب يرجّع منها مش نسخة. لما تتأكد، **وساعتها بس**: [[drop table _bak_options, _bak_bands]].

---

## وعشان متحصلش تاني: الفورم

- أي قيمة البرنامج بيحطها بدل المستخدم **تبان قدامه قبل الحفظ**: «مكتبتش درجات. أول اختيار ياخد ٠ ولا ١؟».
- لصق قايمة فيها عبارات موجودة أصلًا: ده تعديل ولا إضافة؟ اسأل، وقارن بعد التطبيع (تمرين ٣).
- وبعد الحفظ اعرض المدى لكل محور. رقم واحد غريب بيكشف كل ده.

---

## الخلاصة

| الخطوة | ليه |
|---|---|
| اعرض الموجود في سطر | تشوف الغلط والمقصود |
| نسخة وعدّها | مقارنة ورجوع |
| [[update]] بنفس الـ [[id]] | القديم بيشاور عليه |
| صورة من اللي هيتمسح جوه القديم | النتيجة القديمة تفضل مفهومة |
| [[diff]] و [[range]] ومحاولة تجربة | تلات أدلة، مش «شكله تمام» |`,
          lines: [
            R`صورة كاملة من الجدول، في جدول جديد. مبتنقلش الـ indexes ولا القيود، البيانات بس.`,
            R`عدّل كل صف بالرقم اللي طلعله في [[ranked]] (ترتيبه جوه سؤاله).`,
            R`قايمة بكل اللي اتغير: القديم جنب الجديد. [[left join]] عشان اللي اتمسح يبان كمان.`,
            R`الرجوع: هات درجات زمان من النسخة بنفس الـ [[id]]. (واللي اتمسح بيرجع بـ [[insert]]، الخطوة ٥.)`,
            R`آخر خطوة خالص، بعد ما الأرقام تطلع صح.`,
          ],
          sol: R`عبارة ١ هي اللي متصلّحة. وعبارة ٣ نازلة عن قصد، لأنها مكتوبة بالعكس. ولو كنت طبّقت «كله من ١ لـ ٤ طالع» كنت هتقلب معناها، والمحور كله كان هيبقى بيقيس حاجتين عكس بعض.

اتشغّل كله على [[postgres:18]].`,
          check: {
            lang: "sql",
            setup: R`CREATE TABLE options (id int PRIMARY KEY, question_id int, pos int, score int); INSERT INTO options VALUES (11, 1, 1, 0), (12, 1, 2, 1), (13, 1, 3, 2), (21, 2, 10, 0), (22, 2, 20, 1), (23, 2, 30, 2);`,
            starter: R`-- خلّي درجات كل سؤال 1 و 2 و 3 بترتيب pos، من غير ما أي id يتغير
UPDATE options SET score = pos;
SELECT id, score FROM options ORDER BY id;`,
            expect: [[11, 1], [12, 2], [13, 3], [21, 1], [22, 2], [23, 3]],
            solution: R`UPDATE options o SET score = r.rn
FROM (SELECT id, row_number() OVER (PARTITION BY question_id ORDER BY pos) AS rn FROM options) r
WHERE r.id = o.id;
SELECT id, score FROM options ORDER BY id;`
          },
          practice: [
            { lvl: 'سريع', t: R`**اكتب اختبار:** شغّل [[change.sql]] مرة تانية. إيه اللي المفروض يحصل؟ وبعدين امسح أول شرط منها **في المعمل** وتخيّل: لو اتشغّلت مرتين، أنهي سطر هو اللي هيبوّظ حاجة بجد؟`, done: R`شفت الرسالة، وعرفت السطر الخطر.`, sol: R`~~~text run change.sql تاني
ERROR:  already_done
~~~

من غير الشرط، [[alter table ... add column]] هيقع لأن العمود موجود، والكتلة كلها هتترجع. يعني فيه حماية بالصدفة. بس لو حد كتبها [[add column if not exists]] «عشان متقعش»: التصليح نفسه لو اتعاد مش هيغيّر حاجة (الترتيب هو هو)، والخطر في [[band_snapshot]]: الـ [[update]] من جدول [[bands]] الفاضي مش هيلمس صفوف، فهتعدّي. اللي بيبوّظ فعلًا هو سكربت شكله [[score = score + 1]]: كل تشغيلة بتزوّد واحد. اكتب التعديل كقيمة نهائية ([[= rn]]) مش كزيادة.` },
            { lvl: 'تطبيق', t: R`**ابني:** دالة [[save_options(jsonb)]] بتستقبل قايمة تعديلات فيها المفاتيح اللي اتغيرت بس، والمفتاح الغايب يفضل زي ما هو. ولو رقم واحد مش موجود، ولا تعديل يتحفظ.`, done: R`تعديل النص مغيّرش الدرجة والعكس، والقايمة اللي فيها رقم غلط مغيّرتش حاجة.`, sol: R`~~~sql save.sql
create function save_options(p jsonb) returns int language plpgsql as $$
declare
  o jsonb;
  n int := 0;
begin
  for o in select * from jsonb_array_elements(p) loop
    update options set
      label = case when o ? 'label' then o->>'label' else label end,
      score = case when o ? 'score' then (o->>'score')::int else score end
    where id = (o->>'id')::int;
    if not found then raise exception 'no option %', o->>'id'; end if;
    n := n + 1;
  end loop;
  return n;
end $$;
begin;
select save_options('[{"id": 101, "label": "not at all"}, {"id": 102, "score": 9}]');
select id, label, score from options where id in (101, 102) order by id;
rollback;
select save_options('[{"id": 101, "label": "lost"}, {"id": 999, "score": 1}]');
select label from options where id = 101;
~~~

~~~text الناتج
 save_options
--------------
            2
(1 row)

 id  |   label    | score
-----+------------+-------
 101 | not at all |     1
 102 | sometimes  |     9
(2 rows)

ERROR:  no option 999
 label
-------
 never
(1 row)
~~~

- [[o ? 'score']]: «المفتاح ده موجود في الـ JSON؟». ده غير «قيمته فاضية». من غيره، تعديل النص بس كان هيخلّي الدرجة [[null]].
- [[raise exception]] في النص بترجّع أول تعديل كمان: [[lost]] متحفظتش. عشان كده الحفظ في دالة واحدة مش نداء لكل صف.
- في موقع حقيقي أول سطر فيها [[if not is_admin() then raise exception 'forbidden']]، ومعاه [[revoke ... from public, anon]].` },
            { lvl: 'تحدي', t: R`**حلّ مشكلتين من الشغل:** (١) مقياس كله مكتوب من ٥ لـ ١ ما عدا عبارة واحدة: اكتب كاشف «معكوس» ميعلّمش الكل. (٢) حد بيلصق عبارات عربي موجودة أصلًا بهمزة أو تشكيل أو نقطة مختلفة: اكتشف التكرار قبل الإضافة.`, done: R`الكاشف طلّع عبارة ٤ بس، والمقارنة لقت اتنين مكررين وواحدة جديدة.`, sol: R`~~~sql flip.sql
create table s (question_id int, pos int, score int);
insert into s select q, p, case when q = 4 then p else 6 - p end from generate_series(1, 4) q, generate_series(1, 5) p;   -- a scale written 5..1
with d as (
  select question_id, (array_agg(score order by pos))[1] > (array_agg(score order by pos desc))[1] as falling from s group by question_id
), usual as (select count(*) filter (where falling) > count(*) filter (where not falling) as falling from d)
select question_id, d.falling as naive_reversed, d.falling <> u.falling as really_reversed from d, usual u order by 1;
~~~

~~~text الناتج
 question_id | naive_reversed | really_reversed
-------------+----------------+-----------------
           1 | t              | f
           2 | t              | f
           3 | t              | f
           4 | f              | t
(4 rows)
~~~

«معكوس» كلمة نسبية: معكوس **بالنسبة للباقي**. الكاشف الساذج علّم تلاتة سليمين وساب الغلط الوحيد. التاني بيعدّ الاتجاه الغالب الأول ([[usual]])، والمعكوس هو اللي عكسه.

~~~sql dup.sql
create function norm(t text) returns text language sql immutable as $$
  select regexp_replace(translate(regexp_replace(t, '[' || chr(1611) || '-' || chr(1618) || chr(1600) || ']', '', 'g'), 'أإآىة', 'ااايه'), '[[:space:][:punct:]؟،]', '', 'g')
$$;
create table bank (id int primary key, body text);
insert into bank values (1, 'أنا بخطّط ليومي'), (2, 'مكتبي نضيف');
with pasted(line) as (values ('انا بخطط ليومي.'), ('مكتبى  نضيف'), ('بعرف مكان ملفاتي'))
select line, b.id as same_as from pasted left join bank b on norm(b.body) = norm(line);
~~~

~~~text الناتج
       line       | same_as
------------------+---------
 انا بخطط ليومي.  |       1
 مكتبى  نضيف      |       2
 بعرف مكان ملفاتي |
(3 rows)
~~~

- [[translate(x, 'أإآىة', 'ااايه')]]: كل حرف في الأولى بيتبدّل باللي قصاده في التانية.
- الأرقام [[chr(1611)]] لـ [[chr(1618)]] هي علامات التشكيل، و [[chr(1600)]] هي التطويل (الشرطة اللي بتمد الكلمة).
- [[left join]]: اللي ملوش [[same_as]] جديد فعلًا، والباقي يتعرض على المستخدم: «دول موجودين، عايز تعدّلهم؟».

المقارنة للبحث بس. خزّن النص زي ما اتكتب.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: UPDATE ... FROM", url: "https://www.postgresql.org/docs/current/sql-update.html" },
            { t: "PostgreSQL Docs: Window Functions", url: "https://www.postgresql.org/docs/current/functions-window.html" },
            { t: "PostgreSQL Docs: CREATE TABLE AS", url: "https://www.postgresql.org/docs/current/sql-createtableas.html" },
            { t: "PostgreSQL Docs: JSON Functions and Operators", url: "https://www.postgresql.org/docs/current/functions-json.html" },
          ],
        },
        {
          cmd: "الـ seed على قاعدة شغالة",
          title: R`ملف الـ seed بعد أول يوم: بيرجّع تعديلات صاحب الموقع، وبيسيب أرقام وهمية قدام الزباين`,
          pre: [{ to: "data/ON CONFLICT", why: R`[[do update]] و [[do nothing]]` }, { to: "data/seed بـ faker", why: R`يعني إيه seed أصلًا` }],
          learn: R`تشوف الـ seed هيغيّر إيه قبل ما تشغّله، وتختار بين [[do nothing]] و [[do update]] حسب مين صاحب الصف، وتلاقي البيانات الوهمية اللي عدّت للإنتاج وتمنعها ترجع.`,
          out: R`معاينة بتقول: لو شغّلت الملف دلوقتي، اسم باقة وسعر باقة هيرجعوا للقديم. وبعد كلمتين تعديل: الباقة الجديدة بس هي اللي هتتضاف.`,
          desc: R`مبرمج عايز يضيف باقة جديدة، فزوّد سطر في ملف الـ seed وشغّله. الباقة اتضافت، ومعاها اسم باقة غيّره صاحب الموقع من لوحة التحكم رجع للقديم، وسعر باقة تانية نزل ٥٠ جنيه. مفيش خطأ ظهر.

ونفس الملف فيه رقم محفظة «تجربة» من أول يوم. بعد شهور كان لسه ظاهر في صفحة الدفع، يعني زبون ممكن يحوّل فلوسه لرقم حد غريب.`,
          example: R`insert into plans (id, title, price_cents) values ('year', 'Whole year', 149900) on conflict (id) do nothing;
create temp table was as table plans;
select w.id from was w full join plans p using (id) where to_jsonb(w) is distinct from to_jsonb(p);
update pay_settings set wallet_enabled = false, wallet_number = null where wallet_number = '01111111111' returning *;`,
          flag: "script",
          try: R`افتح أي مشروع عندك فيه seed. لكل جدول بيكتب فيه جاوب: «لو حد غيّر الصف ده من لوحة التحكم، مين اللي كلامه يمشي؟». وعدّ كام [[do update]] (أو [[upsert]]) في جدول صاحبه مش الكود.`,
          deep: {
            why: R`الـ seed بيتكتب يوم ما القاعدة فاضية، وساعتها هو صاحب كل صف. بعد الافتتاح صاحب الموقع بقى بيعدّل من اللوحة، والملف لسه فاكر نفسه صاحب الكلام. والملف موجود في الريبو واسمه مغري: [[seed-plans]]، فحد هيشغّله.`,
            how: R`[[on conflict (id) do update]] معناها «لو الصف موجود، ارجع اكتب قيمي». الصف مفيهوش علامة بتقول مين آخر واحد كتبه، فالقاعدة مش هتسأل ولا هتحذّر. و [[do nothing]] معناها العكس: «لو الصف موجود، سيبه زي ما هو وكمّل على اللي بعده»، فالملف بيملا الناقص بس.

والرقم الوهمي بيعيش لأنه في **صف** مش في الكود: اللي نضّف الواجهة شال القيمة الافتراضية من الصفحة، والصف المتخزن محدش لمسه.`,
            when: R`قبل ما تشغّل أي seed أو سكربت [[upsert]] على قاعدة عليها ناس، وفي قايمة ما قبل الافتتاح: دوّر على القيم الوهمية **في القاعدة نفسها**.`,
            mistakes: R`«هشغّله، ده بيضيف بس» من غير ما تقرا [[do update]]. تنضّف الوهمي بـ [[update]] من غير شرط، فتمسح رقم حقيقي حد حطه امبارح. تصلّح الصف وتسيب نفس الرقم في الـ seed، فيرجع مع أول تشغيل. وتعدّل ملف migration قديم اتشغّل خلاص: مش هيتشغّل تاني على القاعدة دي، لازم migration جديد.`
          },
          teach: R`## المعمل

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run setup.sql
run seed.sql
~~~

~~~sql setup.sql
create table plans (id text primary key, title text not null, price_cents int not null);
create table pay_settings (id boolean primary key default true check (id), wallet_enabled boolean not null, wallet_number text);
~~~

~~~sql seed.sql
insert into plans (id, title, price_cents) values
  ('start', 'Starter', 9900),
  ('plus',  'Plus',    19900),
  ('team',  'Team',    49900)
on conflict (id) do update set title = excluded.title, price_cents = excluded.price_cents;

insert into pay_settings (wallet_enabled, wallet_number) values (true, '01111111111') on conflict (id) do nothing;
~~~

---

## ١. اللي حصل

صاحب الموقع عدّل من اللوحة:

~~~sql owner.sql
update plans set title = 'Starter (3 months)' where id = 'start';
update plans set price_cents = 24900 where id = 'plus';
select * from plans order by price_cents;
~~~

~~~sql look.sql
select * from plans order by price_cents;
~~~

~~~text الناتج
  id   |       title        | price_cents
-------+--------------------+-------------
 start | Starter (3 months) |        9900
 plus  | Plus               |       24900
 team  | Team               |       49900
(3 rows)
~~~

وبعدها بشهر حد شغّل [[seed.sql]] تاني:

~~~text run seed.sql ثم run look.sql
  id   |  title  | price_cents
-------+---------+-------------
 start | Starter |        9900
 plus  | Plus    |       19900
 team  | Team    |       49900
(3 rows)
~~~

الاتنين رجعوا. [[on conflict (id) do update]] كتبت كلام الملف فوق كلام صاحب الموقع. لاحظ إن سطر المحفظة في نفس الملف مكتوب [[do nothing]]، فمكانش هيرجّع حاجة. كلمتين فرق.

---

## ٢. قبل ما تشغّل: معاينة

رجّع تعديلات صاحب الموقع ([[run owner.sql]])، والمرة دي اسأل الأول:

~~~bash preview.sh
# what would this seed change on the database as it is now?
{ echo "begin; create temp table was as table plans;"
  cat "$__{1:?usage: preview.sh seed.sql}"
  cat <<'SQL'
select coalesce(w.id, p.id) as id, to_jsonb(w) - 'id' as now, to_jsonb(p) - 'id' as after_seed
from was w full join plans p using (id) where to_jsonb(w) is distinct from to_jsonb(p) order by 1;
rollback;
SQL
} > preview.sql
run preview.sql
~~~

~~~bash
. ./preview.sh seed.sql
~~~

~~~text الناتج
  id   |                         now                          |                after_seed
-------+------------------------------------------------------+-------------------------------------------
 plus  | {"title": "Plus", "price_cents": 24900}              | {"title": "Plus", "price_cents": 19900}
 start | {"title": "Starter (3 months)", "price_cents": 9900} | {"title": "Starter", "price_cents": 9900}
(2 rows)
~~~

اقراه من جوه لبرة:

- [[create temp table was as table plans]]: نسخة من الجدول في جدول مؤقت بيختفي لوحده.
- [[cat "$1"]]: ملف الـ seed نفسه بيتنفّذ بجد، بس جوه [[begin]].
- [[full join ... using (id)]]: بيجيب الصفوف من الناحيتين: اللي اتعدّل، واللي اتضاف، واللي اتمسح.
- [[to_jsonb(w)]]: الصف كله كقيمة واحدة، فبنقارن الصف كله مرة واحدة من غير ما نكتب كل عمود. و [[- 'id']] بيشيل المفتاح ده من العرض.
- [[rollback]]: مفيش حاجة اتغيرت. بشرط: ملف الـ seed نفسه ميكونش جواه [[commit;]]، وإلا اتنفّذ بجد. بص فيه الأول، أو استخدم [[try.sh]] من درس «جرّب ورجّع».
- النقطة في الأول ([[. ./preview.sh]]) بتشغّل الملف في نفس الترمنال، عشان يشوف دالة [[run]].

النتيجة بتقول بالظبط: الملف ده هيبوّظ صفين.

---

## ٣. الحل: مين صاحب الصف؟

| الجدول | صاحبه | في الـ seed |
|---|---|---|
| دول، عملات، صلاحيات، أكواد حالات | الكود | [[do update]]: الملف هو الحقيقة |
| باقات، أسعار، نصوص، إعدادات | صاحب الموقع من اللوحة | [[do nothing]]: الملف بيبدأ بس |
| بيانات تجربة | محدش | مكانها ملف تاني، مبيتشغّلش على الإنتاج |

الباقات بتاعة صاحب الموقع، فالملف بقى:

~~~sql seed-safe.sql
insert into plans (id, title, price_cents) values
  ('start', 'Starter', 9900),
  ('plus',  'Plus',    19900),
  ('team',  'Team',    49900),
  ('year',  'Whole year', 149900)
on conflict (id) do nothing;

insert into pay_settings (wallet_enabled, wallet_number) values (true, '01111111111') on conflict (id) do nothing;
~~~

~~~text . ./preview.sh seed-safe.sql
  id  | now |                   after_seed
------+-----+------------------------------------------------
 year |     | {"title": "Whole year", "price_cents": 149900}
(1 row)
~~~

المعاينة بتقول صف واحد هيتضاف ومفيش حاجة هتتغير. دلوقتي شغّله:

~~~text run seed-safe.sql ثم run look.sql
  id   |       title        | price_cents
-------+--------------------+-------------
 start | Starter (3 months) |        9900
 plus  | Plus               |       24900
 team  | Team               |       49900
 year  | Whole year         |      149900
(4 rows)
~~~

ولو محتاج تعدّل باقة موجودة من الكود، اعمل سكربت لوحده للصف ده، يطبع الصف قبل التعديل ([[returning]] أو [[select]] الأول) عشان يبقى معاك القديم.

---

## ٤. رقم المحفظة الوهمي

~~~sql fake.sql
select * from pay_settings;
~~~

~~~text الناتج
 id | wallet_enabled | wallet_number
----+----------------+---------------
 t  | t              | 01111111111
(1 row)
~~~

شهور، ومفعّل، وظاهر في صفحة الدفع. الواجهة كانت اتنضّفت، يبقى الرقم ده جاي منين؟ الإجابة في تاريخ الريبو. ده ريبو صغير بنفس القصة تجرّب عليه:

~~~bash repo.sh
git init -q shop && mkdir shop/migrations && cp seed.sql shop/migrations/002_seed.sql
save() { git -C shop add . && git -C shop commit -qm "$1"; }
save "first data"
echo '<p>Send to 01111111111</p>' > shop/pay.html;  save "payment page"
echo '<p>Choose a way to pay</p>' > shop/pay.html;  save "remove test wallet from the page"
~~~

~~~bash trace.sh
git -C shop log --oneline -S "01111111111" -- .
git -C shop grep -n "01111111111" HEAD -- .
~~~

([[bash repo.sh]] مرة، وبعدها [[bash trace.sh]]. و [[-C shop]] = «شغّل الأمر من جوه الفولدر ده»، وفي مشروعك متحتاجهاش.)

~~~text الناتج (أول عمود رقم الـ commit، وعندك هيبقى غيره)
6007421 remove test wallet from the page
c91683e payment page
bbd0dd9 first data
HEAD:migrations/002_seed.sql:7:insert into pay_settings (wallet_enabled, wallet_number) values (true, '01111111111') on conflict (id) do nothing;
~~~

- [[git log -S "النص"]]: كل commit غيّر **عدد مرات** ظهور النص ده. طلع أول ما اتكتب، والصفحة، ويوم ما اتشال من الصفحة.
- [[git grep -n ... HEAD]]: وهو فين دلوقتي؟ لسه في ملف الـ seed.

يعني التنضيف اللي حصل كان في الكود بس. الإصلاح على تلات طبقات:

~~~sql fake-fix.sql
update pay_settings set wallet_enabled = false, wallet_number = null
where wallet_number = '01111111111' returning *;

alter table pay_settings add constraint wallet_is_real check (
  wallet_number is null
  or (wallet_number ~ '^01[0125][0-9]{8}$' and wallet_number !~ '(.)\1{6}')
);
alter table pay_settings add constraint enabled_has_number check (not wallet_enabled or wallet_number is not null);
~~~

- **الصف:** الشرط [[where wallet_number = '01111111111']] بيضمن إنك بتمسح القيمة الوهمية بس. لو صاحب الموقع حط رقمه الحقيقي قبلك بدقيقة، الأمر هيلمس صفر صفوف.
- **القاعدة:** رقم موبايل مصري (يبدأ بـ 010 أو 011 أو 012 أو 015 وبعده ٨ أرقام)، ومفيهوش رقم مكرر ٧ مرات ورا بعض. [[(.)\1{6}]] معناها «أي حرف، وبعده نفسه ٦ مرات».
- و [[enabled_has_number]]: مفيش طريقة دفع مفعّلة من غير رقم.

~~~sql fake-test.sql
update pay_settings set wallet_number = '01111111111';
update pay_settings set wallet_enabled = true;
update pay_settings set wallet_enabled = true, wallet_number = '01023456789' returning *;
~~~

~~~text الناتج
ERROR:  new row for relation "pay_settings" violates check constraint "wallet_is_real"
DETAIL:  Failing row contains (t, f, 01111111111).
ERROR:  new row for relation "pay_settings" violates check constraint "enabled_has_number"
DETAIL:  Failing row contains (t, t, null).
 id | wallet_enabled | wallet_number
----+----------------+---------------
 t  | t              | 01023456789
(1 row)
~~~

- **الملف:** والطبقة التالتة، امسح الرقم من [[seed.sql]] نفسه وخلّيها [[(false, null)]].

---

## التأكيد والوقاية

- قبل أي seed على الإنتاج: المعاينة.
- في قايمة الافتتاح: استعلام بيدوّر على الوهمي في القاعدة نفسها (تمرين ٣).
- لما صاحب الموقع يغيّر حاجة من اللوحة وانت عارف، عدّل نفس القيمة في الملف. التعديل في مكان واحد من الاتنين هو أصل المشكلة.

---

## الخلاصة

| السؤال | الجواب |
|---|---|
| أشغّل الـ seed ده؟ | شوف المعاينة الأول |
| [[do update]] ولا [[do nothing]]؟ | مين صاحب الصف بعد الافتتاح |
| الرقم ده جه منين؟ | [[git log -S]] ثم [[git grep]] |
| نضّفته، خلاص؟ | الصف، والـ constraint، والملف |`,
          lines: [
            R`ضيف الباقة لو مش موجودة، ولو موجودة متلمسهاش.`,
            R`نسخة مؤقتة من الجدول قبل التجربة. [[as table plans]] اختصار [[as select * from plans]].`,
            R`الصفوف اللي اتغيرت أو اتضافت أو اتمسحت بين النسختين.`,
            R`عطّل وامسح القيمة الوهمية بس، ووريني الصف اللي اتعدّل.`,
          ],
          sol: R`غالبًا هتلاقي جداول زي الباقات أو الأسئلة الشائعة أو الإعدادات مكتوبة [[upsert]]. دي اللي محتاجة تتحوّل لـ «ضيف لو مش موجود». في Prisma: [[upsert]] بـ [[update: {}]] فاضية بتعمل نفس [[do nothing]].

اتشغّل على [[postgres:18]] و git. سطر Prisma من وثائقهم.`,
          check: {
            lang: "sql",
            setup: R`CREATE TABLE plans (id text PRIMARY KEY, title text); INSERT INTO plans VALUES ('start', 'Name from the owner');`,
            starter: R`-- الملف ده بيضيف باقة year. خلّيه ميرجّعش اسم الباقة اللي صاحب الموقع غيّره
INSERT INTO plans VALUES ('start', 'Starter'), ('year', 'Whole year')
ON CONFLICT (id) DO UPDATE SET title = excluded.title;
SELECT id, title FROM plans;`,
            expect: [["start", "Name from the owner"], ["year", "Whole year"]],
            solution: R`INSERT INTO plans VALUES ('start', 'Starter'), ('year', 'Whole year')
ON CONFLICT (id) DO NOTHING;
SELECT id, title FROM plans;`
          },
          practice: [
            { lvl: 'سريع', t: R`**قارن:** نفس الملف متشغّل مرتين ورا بعض. [[insert]] عادي، و [[do nothing]]، و [[do update]]، و [[delete from plans]] وبعده [[insert]]. كل واحد بيعمل إيه في التشغيلة التانية؟ وأنهي واحد أخطر لو فيه طلبات بتشاور على الباقات؟`, done: R`جدول بأربع سطور، وعندك سبب للأخطر.`, sol: R`| الشكل | التشغيلة التانية |
|---|---|
| [[insert]] عادي | خطأ [[duplicate key value violates unique constraint]]، ومفيش حاجة اتغيرت |
| [[do nothing]] | ولا حاجة |
| [[do update]] | بيرجّع قيم الملف |
| [[delete]] ثم [[insert]] | نفس اللي فوق، ومعاه: لو فيه طلبات بتشاور على الباقة، يا المسح بيترفض، يا مع [[on delete cascade]] **الطلبات بتتمسح** |

الأخطر الأخير. و الـ [[insert]] العادي بيبان وحش عشان بيطلّع خطأ، وهو في الحقيقة أأمن من [[do update]]: بيقف ويقولك.` },
            { lvl: 'تطبيق', t: R`**ابني:** حالة وسط: عايز سعر الباقات اللي **محدش لمسها** يتحدّث من الملف، واللي اتعدّلت بالإيد تفضل. سجّل آخر حاجة الـ seed كتبها في جدول [[seed_log]]، وقارن بيها.`, done: R`تقرير لكل باقة: اتحدّثت، أو فضلت عشان متعدّلة بالإيد، أو زي ما هي.`, sol: R`~~~sql three-way.sql
create table seed_log (id text primary key, wrote jsonb not null);
insert into seed_log select id, to_jsonb(p) from plans p where id in ('team', 'year');   -- rows nobody edited
insert into seed_log values
  ('start', '{"id":"start","title":"Starter","price_cents":9900}'), ('plus', '{"id":"plus","title":"Plus","price_cents":19900}');

create temp table fresh (id text, title text, price_cents int);
insert into fresh values ('start', 'Starter', 10900), ('plus', 'Plus', 19900), ('team', 'Team', 59900), ('year', 'Whole year', 149900);

with changed as (
  update plans p set title = f.title, price_cents = f.price_cents
  from fresh f join seed_log l using (id)
  where p.id = f.id and to_jsonb(p) = l.wrote and to_jsonb(p) <> to_jsonb(f)
  returning p.id, to_jsonb(p) as wrote
), logged as (
  update seed_log l set wrote = c.wrote from changed c where l.id = c.id returning l.id
)
select f.id, case when c.id is not null then 'updated'
                  when to_jsonb(p) <> l.wrote then 'kept: edited by hand' else 'same' end as result
from fresh f join plans p using (id) join seed_log l using (id) left join changed c on c.id = f.id order by 1;
select * from plans order by price_cents;
~~~

~~~text الناتج
  id   |        result
-------+----------------------
 plus  | kept: edited by hand
 start | kept: edited by hand
 team  | updated
 year  | same
(4 rows)

  id   |       title        | price_cents
-------+--------------------+-------------
 start | Starter (3 months) |        9900
 plus  | Plus               |       24900
 team  | Team               |       59900
 year  | Whole year         |      149900
(4 rows)
~~~

الفكرة نفس فكرة الـ merge في Git: عندك تلات نسخ. اللي الملف كتبه آخر مرة ([[wrote]])، واللي في القاعدة دلوقتي ([[p]])، واللي الملف عايزه ([[f]]).

- [[to_jsonb(p) = l.wrote]]: الصف زي ما سبناه، يعني محدش لمسه، فنقدر نحدّثه.
- مش زي ما سبناه: حد عدّله، فنسيبه ونقول. [[team]] سعرها اتحدّث، و [[start]] و [[plus]] فضلوا.
- [[with changed as (update ... returning ...)]]: التعديل والتسجيل والتقرير في أمر واحد، يا كله يا مفيش.

السطور الأولى بتملا [[seed_log]] بالقديم عشان الجدول جديد. في الشغل، الـ seed نفسه بيكتب فيه من أول يوم.` },
            { lvl: 'تحدي', t: R`**ابني أداة:** استعلام بيلف على **كل** أعمدة النصوص في القاعدة ويدوّر على قيم وهمية: رقم مكرر ٧ مرات، و [[lorem ipsum]]، و [[@example.com]]، و [[change me]]، و [[TODO]].`, done: R`بيطبع اسم الجدول والعمود وعدد الصفوف، ومبيطلّعش الصف السليم.`, sol: R`~~~sql scan.sql
create table contact (id int, phone text, email text, about text);
insert into contact values (1, '01023456789', 'info@example.com', 'Lorem ipsum dolor'), (2, null, 'hello@maps.lab.test', 'Real words');
do $$
declare
  c record;
  n bigint;
  bad text := '(.)\1{6}|lorem ipsum|@example\.com|change.?me|\mtodo\M|your.?name';
begin
  for c in select table_name, column_name from information_schema.columns
           where table_schema = 'public' and data_type in ('text', 'character varying', 'jsonb') order by 1, 2 loop
    execute format('select count(*) from %I where %I::text ~* $1', c.table_name, c.column_name) into n using bad;
    if n > 0 then raise notice '%.%: % row(s)', c.table_name, c.column_name, n; end if;
  end loop;
end $$;
~~~

~~~text الناتج
NOTICE:  contact.about: 1 row(s)
NOTICE:  contact.email: 1 row(s)
~~~

- [[information_schema.columns]]: جدول النظام اللي فيه أسامي كل الأعمدة وأنواعها.
- [[format('... %I ...')]]: بيحط اسم الجدول والعمود بالتنصيص الصح. وده لازم للأسامي، أما القيم فبتدخل بـ [[using]] و [[$1]].
- [[~*]]: regex من غير فرق بين الحروف الكبيرة والصغيرة. و [[\m]] و [[\M]] بداية ونهاية كلمة في Postgres، عشان [[todo]] متمسكش [[mastodon]].
- الصف التاني مظهرش: محدش فيه كلمة وهمية.

شغّلها قبل الافتتاح وبعد أي نقل بيانات. وعلى جدول بملايين الصفوف هتاخد وقت، فشغّلها على نسخة.` },
          ],
          ref: [
            { t: "PostgreSQL Docs: INSERT, ON CONFLICT", url: "https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT" },
            { t: "Git Docs: git log -S", url: "https://git-scm.com/docs/git-log#Documentation/git-log.txt--Sstring" },
            { t: "Prisma Docs: Seeding", url: "https://www.prisma.io/docs/orm/prisma-migrate/workflows/seeding" },
          ],
        },
      ]
    }
]);
