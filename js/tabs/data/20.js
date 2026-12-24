// تكملة تاب data: قضايا من شغل حقيقي، متعادة في معامل صغيرة (شرح حقول الدرس في js/tabs/data/01.js)
MORE("data", [
    {
      t: "قضايا: القاعدة هي الحارس",
      l: 3,
      n: "خمس قضايا فلوس وصلاحيات من شغل حقيقي، متعادة في معامل صغيرة: السعر اللي جاي من المتصفح، والرحلة الناقصة المعروضة للبيع، والصف اللي نصه سر، وكود الخصم اللي اتاخد تمن مرات، والضريبة",
      goal: [R`تقدر تشاور على أي عمود في قاعدتك وتقول مين مسموحله يكتبه ومين يقراه، والقاعدة نفسها بترفض الغلط مهما كان جاي من أنهي شاشة. وعندك اختبار بيثبت ده.`],
      projects: [
        { lvl: 'صغير', t: R`فاتورة أرقامها بتقفل`, what: R`أمر [[node invoice.mjs order.json]] بيقرا طلب (أصناف وكميات وخصم ونسبة ضريبة) ويطبع فاتورة: سطر لكل صنف، والصافي، والضريبة، والإجمالي. من درس «شامل الضريبة».`, done: R`مجموع السطور = الصافي، والصافي + الضريبة = الإجمالي، بالقرش. وطلب فيه كمية سالبة بيترفض بـ exit code 1.`, sol: R`## شكله وهو شغال

~~~text node invoice.mjs order.json
Notebook      3 x    33.33 -   8.55 =     91.44
Pen           2 x     7.50 -   1.28 =     13.72
Eraser        1 x     1.99 -   0.17 =      1.82
----------------------------------------------
net                                     106.98
tax 15%                                  16.05
TOTAL                                   123.03
~~~

~~~text node invoice.mjs bad.json
refused: bad item
exit 1
~~~

## الكود

[[tax.mjs]] هو نفس ملف الدرس.

~~~js invoice.mjs
// node invoice.mjs order.json : prints an invoice whose numbers always add up
import fs from "node:fs";
import { withTax, taxOf } from "./tax.mjs";

const money = (c) => (c / 100).toFixed(2);
function share(prices, off) {
  const sum = prices.reduce((a, b) => a + b, 0);
  if (!Number.isInteger(off) || off < 0 || off > sum) throw new Error("bad discount");
  const exact = prices.map((p) => (p * off) / (sum || 1)), out = exact.map(Math.floor);
  let left = off - out.reduce((a, b) => a + b, 0);
  for (const [, i] of exact.map((x, i) => [x - out[i], i]).sort((a, b) => b[0] - a[0])) if (left > 0) { out[i]++; left--; }
  return out;
}
export function build(order) {
  if (!order.items?.length) throw new Error("no items");
  const gross = order.items.map(({ price, qty }) => {
    if (!Number.isInteger(price) || price < 0 || !Number.isInteger(qty) || qty < 1) throw new Error("bad item");
    return price * qty;
  });
  const off = share(gross, order.discount ?? 0);
  const net = gross.reduce((a, b) => a + b, 0) - off.reduce((a, b) => a + b, 0);
  const lines = order.items.map((it, i) => ({ ...it, off: off[i], net: gross[i] - off[i] }));
  const inv = { lines, net, tax: taxOf(net, order.rate), total: withTax(net, order.rate) };
  if (lines.reduce((a, l) => a + l.net, 0) !== inv.net || inv.net + inv.tax !== inv.total) throw new Error("numbers don't add up");
  return inv;
}
if (process.argv[2]) {
  try {
    const order = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), inv = build(order);
    for (const l of inv.lines) console.log(l.name.padEnd(12), String(l.qty).padStart(2), "x", money(l.price).padStart(8), "-", money(l.off).padStart(6), "=", money(l.net).padStart(9));
    console.log("-".repeat(46));
    for (const [k, v] of [["net", inv.net], [$__bttax $__{order.rate}%$__bt, inv.tax], ["TOTAL", inv.total]]) console.log(k.padEnd(36), money(v).padStart(9));
  } catch (e) { console.error("refused:", e.message); process.exitCode = 1; }
}
~~~

~~~json order.json
{ "rate": 15, "discount": 1000, "items": [ { "name": "Notebook", "price": 3333, "qty": 3 }, { "name": "Pen", "price": 750, "qty": 2 }, { "name": "Eraser", "price": 199, "qty": 1 } ] }
~~~

~~~json bad.json
{ "rate": 15, "items": [ { "name": "Pen", "price": 750, "qty": -2 } ] }
~~~

## الشرح

- [[share]] بتوزّع الخصم على السطور بنسبة أسعارها، والقروش الباقية بتروح لأكبر كسر. فمجموع الخصومات = الخصم بالظبط.
- الضريبة بتتحسب **مرة** على الصافي، مش على كل سطر.
- [[numbers don't add up]]: [[build]] بتراجع نفسها **قبل** الطباعة، ففاتورة أرقامها مش بتقفل متتطبعش أصلًا.
- [[order.discount ?? 0]]: الخصم اختياري. [[??]] بتاخد البديل لو القيمة ناقصة بس، ولو صفر بتفضل صفر.

**الغلطة الشائعة:** تطبع كل رقم بـ [[toFixed(2)]] من حسابات بكسور، والأرقام المطبوعة لو اتجمعت بإيدك تطلع قرش زيادة.` },
        { lvl: 'صغير', t: R`جدول طرق دفع ميقبلش رقم وهمي`, what: R`جدول [[pay_methods]] فيه IBAN ورقم موبايل، والقاعدة بترفض IBAN غلط فيه رقم، ورقم زي [[01222222222]]، وطريقة مفعّلة من غير حساب. من درس «منع نشر حاجة ناقصة».`, done: R`الحساب السليم اتضاف، وأربع محاولات غلط اترفضوا كل واحدة باسم الـ constraint بتاعها.`, sol: R`## شكله وهو شغال

~~~text الناتج
 code | enabled
------+---------
 bank | t
(1 row)

ERROR:  new row for relation "pay_methods" violates check constraint "iban_ok"
DETAIL:  Failing row contains (bank2, t, EG380019000500000000263180003, null).
ERROR:  new row for relation "pay_methods" violates check constraint "iban_ok"
DETAIL:  Failing row contains (bank3, t, EG3800190005, null).
ERROR:  new row for relation "pay_methods" violates check constraint "phone_ok"
DETAIL:  Failing row contains (wallet, t, null, 01222222222).
ERROR:  new row for relation "pay_methods" violates check constraint "enabled_has_account"
DETAIL:  Failing row contains (wallet, t, null, null).
  code  | enabled
--------+---------
 wallet | f
(1 row)
~~~

## الكود

~~~sql iban.sql
create function is_iban(raw text) returns boolean language plpgsql immutable as $$
declare
  t text := upper(regexp_replace(raw, '\s', '', 'g'));
  digits text := '';
  rest int := 0;
  ch text;
begin
  if t is null then return null; end if;
  if t !~ '^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$' then return false; end if;
  if left(t, 2) = 'EG' and length(t) <> 29 then return false; end if;
  -- country and check digits go to the end, letters become numbers (A=10 .. Z=35), then mod 97 must be 1
  foreach ch in array string_to_array(substr(t, 5) || left(t, 4), null) loop
    digits := digits || case when ch between '0' and '9' then ch else (ascii(ch) - 55)::text end;
  end loop;
  foreach ch in array string_to_array(digits, null) loop
    rest := (rest * 10 + ch::int) % 97;
  end loop;
  return rest = 1;
end $$;

create table pay_methods (
  code text primary key, enabled boolean not null default false, iban text, phone text,
  constraint iban_ok check (iban is null or is_iban(iban)),
  constraint phone_ok check (phone is null or (phone ~ '^01[0125][0-9]{8}$' and phone !~ '(.)\1{6}')),
  constraint enabled_has_account check (not enabled or coalesce(iban, phone) is not null)
);
~~~

~~~sql test.sql
insert into pay_methods values ('bank', true, 'EG38 0019 0005 0000 0000 2631 8000 2') returning code, enabled;
insert into pay_methods values ('bank2', true, 'EG380019000500000000263180003');
insert into pay_methods values ('bank3', true, 'EG3800190005');
insert into pay_methods values ('wallet', true, null, '01222222222');
insert into pay_methods values ('wallet', true);
insert into pay_methods values ('wallet', false) returning code, enabled;
~~~

## الشرح

- الـ IBAN فيه رقمين مراجعة بعد كود البلد. الحساب: انقل أول ٤ حروف للآخر، وبدّل كل حرف برقم (A=10 لحد Z=35)، والرقم الطويل باقي قسمته على ٩٧ لازم يبقى ١. غلطة في رقم واحد بتغيّر الباقي، وعشان كده الصف التاني اترفض وهو شكله سليم.
- الرقم أطول من أي [[int]]، فبنحسب الباقي خانة خانة: [[(rest * 10 + ch) % 97]].
- [[length = 29]] لمصر: الطول ثابت لكل بلد.
- [[(.)\1{6}]]: نفس الرقم ٧ مرات ورا بعض. ده بيمسك أغلب أرقام التجربة، ومش كلها.
- الـ [[null]] بيعدّي من الـ [[check]] بالقصد، والقيد التالت هو اللي بيقول «لو مفعّلة لازم حساب».

**الغلطة الشائعة:** تفحص الشكل بس ([[EG]] وبعدها ٢٧ رقم). الصف التاني شكله مظبوط، والحساب هو اللي كشفه.

**حدود الحل:** رقم سليم الشكل ممكن يبقى بتاع حد تاني. مفيش بديل عن إن صاحب الشغل يبعت لنفسه تحويل صغير قبل الافتتاح. (رقم الـ IBAN هنا هو المثال المنشور لشكل IBAN مصر، مش حساب حد.)` },
        { lvl: 'متوسط', t: R`مواعيد عيادة متزامنة مع الحجوزات`, what: R`عيادة بيطرية: جدول مواعيد منشورة وجدول زيارات. لما زيارة تتحجز أو تتنقل أو تتلغي، الموعد يتحجز أو يفضى لوحده، ومفيش زيارتين متداخلتين لنفس الدكتور. من درس «منع نشر حاجة ناقصة».`, done: R`تسع خطوات ورا بعض، وبعد كل واحدة حالة المواعيد مكتوبة، والقاعدة في الآخر فاضية زي ما كانت.`, sol: R`## شكله وهو شغال

~~~text الناتج
ERROR:  RESULTS
book 10:00        ok               10:00=1 10:30=- 11:00=- 11:30=-
same time again   visit_conflict   10:00=1 10:30=- 11:00=- 11:30=-
book 10:30        ok               10:00=1 10:30=3 11:00=- 11:30=-
move 1 to 11:00   ok               10:00=- 10:30=3 11:00=1 11:30=-
only a note       ok               10:00=- 10:30=3 11:00=1 11:30=-
move 3 onto 1     visit_conflict   10:00=- 10:30=3 11:00=1 11:30=-
make 3 an hour    visit_conflict   10:00=- 10:30=3 11:00=1 11:30=-
cancel 1          ok               10:00=- 10:30=3 11:00=- 11:30=-
evening, no slot  ok               10:00=- 10:30=3 11:00=- 11:30=-

 visits_left
-------------
           0
(1 row)
~~~

كل سطر: الخطوة، ونتيجتها، والمواعيد بعدها. [[10:00=1]] يعني الموعد ده واخداه الزيارة رقم ١، و [[-]] فاضي.

## الكود

~~~sql schema.sql
create table slots (id int generated always as identity primary key, vet int not null, starts_at timestamptz not null, minutes int not null, taken_by int, unique (vet, starts_at));
create table visits (id int primary key, vet int not null, starts_at timestamptz not null, minutes int not null, status text not null default 'booked', note text);

create function span(a timestamptz, m int) returns tstzrange language sql stable as $$ select tstzrange(a, a + make_interval(mins => m)) $$;

create function sync_slot() returns trigger language plpgsql as $$
declare
  s slots;
begin
  if tg_op = 'UPDATE' and new.starts_at = old.starts_at and new.minutes = old.minutes and new.status = old.status and new.vet = old.vet then return new; end if;

  update slots set taken_by = null where taken_by = new.id;       -- let the old time go
  if new.status = 'cancelled' then return new; end if;

  if exists (select 1 from visits v where v.vet = new.vet and v.id <> new.id and v.status <> 'cancelled'
             and span(v.starts_at, v.minutes) && span(new.starts_at, new.minutes)) then
    raise exception 'visit_conflict';
  end if;
  select * into s from slots where vet = new.vet and span(starts_at, minutes) @> span(new.starts_at, new.minutes) for update;
  if found then
    if s.taken_by is not null then raise exception 'slot_unavailable'; end if;
    update slots set taken_by = new.id where id = s.id;
  end if;
  return new;
end $$;
create trigger v1_sync before insert or update on visits for each row execute function sync_slot();

insert into slots (vet, starts_at, minutes) select 1, timestamptz '2027-01-04 10:00+02' + g * interval '30 min', 30 from generate_series(0, 3) g;
~~~

~~~sql test.sql
do $t$
declare
  r text := '';
  step text;
  cmd text;
begin
  foreach step in array array[
    'book 10:00|insert into visits values (1, 1, ''2027-01-04 10:00+02'', 30)',
    'same time again|insert into visits values (2, 1, ''2027-01-04 10:15+02'', 30)',
    'book 10:30|insert into visits values (3, 1, ''2027-01-04 10:30+02'', 30)',
    'move 1 to 11:00|update visits set starts_at = ''2027-01-04 11:00+02'' where id = 1',
    'only a note|update visits set note = ''bring papers'' where id = 1',
    'move 3 onto 1|update visits set starts_at = ''2027-01-04 11:00+02'' where id = 3',
    'make 3 an hour|update visits set minutes = 60 where id = 3',
    'cancel 1|update visits set status = ''cancelled'' where id = 1',
    'evening, no slot|insert into visits values (4, 1, ''2027-01-04 20:00+02'', 30)'
  ] loop
    cmd := split_part(step, '|', 2);
    begin
      execute cmd;
      r := r || rpad(split_part(step, '|', 1), 18) || rpad('ok', 17);
    exception when others then r := r || rpad(split_part(step, '|', 1), 18) || rpad(sqlerrm, 17);
    end;
    r := r || (select string_agg(to_char(starts_at at time zone 'Africa/Cairo', 'HH24:MI') || '=' || coalesce(taken_by::text, '-'), ' ' order by starts_at) from slots) || E'\n';
  end loop;
  raise exception E'RESULTS\n%', r;
end $t$;
select count(*) as visits_left from visits;
~~~

## الشرح

- [[span]] بتعمل مدة من بداية وعدد دقايق. و [[&&]] = «المدتين بيتداخلوا»، و [[@>]] = «الأولى جواها التانية». المدة بتشمل البداية ومبتشملش النهاية، فزيارة ١٠:٠٠ وزيارة ١٠:٣٠ مش متداخلتين.
- أول سطر في الدالة: لو الوقت والمدة والحالة والدكتور متغيروش، اخرج. نسيان **المدة** هنا غلطة سهلة: زيارة نص ساعة تتمد لساعة فوق اللي بعدها، والدالة تخرج من غير ما تفحص. تعديل الملاحظة ملوش دعوة بالمواعيد.
- الترتيب: سيب القديم، وبعدين افحص، وبعدين خد الجديد. ولو الفحص رمى خطأ، القديم بيرجع معاه لأن الكل أمر واحد. بص على «move 3 onto 1»: الزيارة ٣ فضلت في ١٠:٣٠.
- زيارة المسا مالهاش موعد منشور، واتقبلت: الأدمن مسموحله يحجز بره المواعيد. لو عندك ممنوع، زوّد [[else raise exception 'no_slot']].
- الاختبار قايمة نصوص [[الاسم|الأمر]]، و [[execute]] بينفذها، فزيادة حالة = سطر.

**الغلطة الشائعة:** الفحص بـ [[exists]] مبيمسكش طلبين في نفس اللحظة. لو المواعيد بتتحجز من موقع عام، زوّد قيد [[EXCLUDE]] على المدة (تاب «بناء مشروع كامل»، وحدة «تدريب system design»). وكمان المسح: [[delete from visits]] محتاج trigger يفضّي الموعد.` },
        { lvl: 'متوسط', t: R`آراء العملاء بموافقة قبل النشر`, what: R`كل حساب ليه رأي واحد. بيتكتب «مستني»، والأدمن ينشره، ولو صاحبه عدّله يرجع مستني. والزائر يشوف المنشور بس ومعاه المتوسط وعلامة «اشترى». من درس «جزء من الصف للزوار».`, done: R`صاحب الرأي مقدرش ينشره لنفسه، والزائر شاف المنشور من غير أي رقم حساب، والتعديل شال النشر، ومسح الحساب مسح الرأي.`, sol: R`## شكله وهو شغال

~~~text الناتج
ERROR:  RESULTS
adel writes        : pending
approves himself   : forbidden
reads the table    : permission denied for table reviews
visitor sees       : {"count": 1, "items": [{"body": "Clear maps <script>alert(1)$__lt/script>", "name": "Adel", "stars": 5, "bought": true}], "average": 5.0}
visitor writes     : permission denied for function save_review
after his edit     : 0 published
account deleted    : 0 reviews
~~~

~~~text node card.mjs (الكارت في الصفحة)
<li><b>Adel</b> ★★★★★ <small>bought it</small><p>Clear maps &lt;script&gt;alert(1)&lt;/script&gt;</p></li>
~~~

## الكود

~~~sql supa.sql
create role anon nologin; create role authenticated nologin;
create schema auth;
create table auth.users (id int primary key, email text);
create function auth.uid() returns int language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::int $$;
grant usage on schema auth to anon, authenticated;
insert into auth.users values (1, 'noha@lab.test'), (2, 'adel@lab.test'), (3, 'mai@lab.test');
create table library (user_id int references auth.users on delete cascade, item text);
insert into library values (2, 'atlas');
alter table library enable row level security;           -- "bought it" is read from here, so nobody writes here
create function is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select auth.uid() = 1 $$;
~~~

~~~sql reviews.sql
create table reviews (
  user_id int primary key references auth.users on delete cascade,
  name text not null check (length(name) between 2 and 40),
  stars int not null check (stars between 1 and 5),
  body text not null check (length(body) between 5 and 600),
  status text not null default 'pending' check (status in ('pending', 'published', 'hidden')),
  updated_at timestamptz not null default now()
);
alter table reviews enable row level security;          -- no policy at all: only the functions below touch it
revoke all on reviews from anon, authenticated;         -- Supabase may have granted these by default

create function save_review(p_name text, p_stars int, p_body text) returns text language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'login_first'; end if;
  insert into public.reviews (user_id, name, stars, body) values (auth.uid(), trim(p_name), p_stars, trim(p_body))
  on conflict (user_id) do update set name = excluded.name, stars = excluded.stars, body = excluded.body, status = 'pending', updated_at = now();
  return 'pending';
end $$;

create function public_reviews() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'count', count(*), 'average', round(avg(stars), 1),
    'items', coalesce(jsonb_agg(jsonb_build_object('name', name, 'stars', stars, 'body', body,
      'bought', exists (select 1 from public.library l where l.user_id = r.user_id)) order by updated_at desc), '[]'))
  from public.reviews r where status = 'published'
$$;

create function set_review_status(p_user int, p_status text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'forbidden'; end if;
  update public.reviews set status = p_status where user_id = p_user;
  if not found then raise exception 'no_such_review'; end if;
end $$;
revoke execute on function save_review(text, int, text), set_review_status(int, text) from public, anon;
grant execute on function save_review(text, int, text), set_review_status(int, text) to authenticated;
grant execute on function public_reviews() to anon, authenticated;
~~~

~~~sql test.sql
do $t$
declare
  r text := '';
begin
  perform set_config('request.jwt.claim.sub', '2', true); set local role authenticated;
  r := r || 'adel writes        : ' || save_review('Adel', 5, 'Clear maps <script>alert(1)$__lt/script>') || E'\n';
  begin perform set_review_status(2, 'published'); r := r || E'approves himself   : ALLOWED\n'; exception when others then r := r || format(E'approves himself   : %s\n', sqlerrm); end;
  begin perform count(*) from reviews; r := r || E'reads the table    : ALLOWED\n'; exception when others then r := r || format(E'reads the table    : %s\n', sqlerrm); end;

  perform set_config('request.jwt.claim.sub', '1', true);
  perform set_review_status(2, 'published');
  perform set_config('request.jwt.claim.sub', '', true); set local role anon;
  r := r || 'visitor sees       : ' || public_reviews() || E'\n';
  begin perform save_review('X', 1, 'hello there'); r := r || E'visitor writes     : ALLOWED\n'; exception when others then r := r || format(E'visitor writes     : %s\n', sqlerrm); end;

  perform set_config('request.jwt.claim.sub', '2', true); set local role authenticated;
  perform save_review('Adel', 1, 'I changed my mind');
  r := r || 'after his edit     : ' || (public_reviews()->>'count') || E' published\n';

  reset role;
  delete from auth.users where id = 2;
  r := r || 'account deleted    : ' || (select count(*) from reviews) || E' reviews\n';
  raise exception E'RESULTS\n%', r;
end $t$;
~~~

~~~js card.mjs
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const card = (r) => $__bt<li><b>$__{esc(r.name)}</b> $__{"★".repeat(r.stars)}$__{r.bought ? " <small>bought it</small>" : ""}<p>$__{esc(r.body)}</p></li>$__bt;
console.log(card({ name: "Adel", stars: 5, body: "Clear maps <script>alert(1)$__lt/script>", bought: true }));
~~~

## الشرح

- **RLS شغالة ومفيش ولا سياسة** = الجدول مقفول على الكل، والوصول من التلات دوال بس. كل دالة بتجاوب على سؤال واحد.
- [[user_id primary key]]: رأي واحد لكل حساب، من غير أي كود يعدّ. و [[on delete cascade]] بيمسحه مع الحساب.
- **[[status = 'pending']] جوه [[do update]]** هو قلب المشروع: من غيرها حد ينشر «ممتاز»، وبعد الموافقة يغيّرها لإعلان.
- [[bought]] بتتحسب من جدول المشتريات، مش من خانة في الفورم. و [[public_reviews]] مبترجّعش [[user_id]] خالص.
- النص اتخزن زي ما اتكتب، ومنه الـ [[<script>]]. الأمان في **العرض**: [[esc]] بتحوّل العلامات لنص. لو هتستخدم [[innerHTML]] من غيرها، الكود ده هيشتغل عند كل زائر.
- الترتيب في الاختبار مهم: الصلاحيات بتتجرّب **بدور** [[authenticated]] و [[anon]]، وآخر جزء بعد [[reset role]] عشان المسح والعدّ.

**الغلطة الشائعة:** [[coalesce(is_admin(), false)]]. الزائر رقمه [[null]]، و [[null = 1]] نتيجتها [[null]]، و [[if not null]] مبتدخلش: من غير [[coalesce]] الزائر كان هيعدّي لو الدالة مفتوحة له.` },
        { lvl: 'كبير', t: R`متجر كامل قاعدته بتحرسه، و ١٧ هجمة`, what: R`متجر أدوات رسم رقمية من غير سيرفر في النص (زي Supabase): منتجات، وملفات، وأكواد خصم، وطلبات، ورف لكل عميل. كل قواعد الوحدة في قاعدة واحدة، ومعاها ملف بيهاجمها ١٧ مرة ويقارن.`, done: R`[[wrong = 0]] من ١٧. وجرّبت تشيل تلات حراس، واحد واحد، وشفت أنهي هجمة بتنجح.`, ext: R`زوّد: استرجاع بيشيل المنتج من الرف، وحد أدنى لكود الخصم، وصفحة HTML بتنادي [[pack_contents]] من API حقيقي.`, sol: R`## شكله وهو شغال

~~~text run 3-attacks.sql (من غير سطور act الفاضية)
 n  |            what            |                   got                    | verdict
----+----------------------------+------------------------------------------+---------
  1 | publish the empty box      | pack_is_empty                            | ok
  2 | publish the real packs     | 2                                        | ok
  3 | member edits a price       | 0                                        | ok
  4 | order, sending a price     | permission denied for table orders       | ok
  5 | order, marked paid         | permission denied for table orders       | ok
  6 | expired coupon             | coupon_not_valid                         | ok
  7 | normal order with a coupon | 15000 pending                            | ok
  8 | the same coupon again      | coupon_used_up                           | ok
  9 | file path before paying    | 0                                        | ok
 10 | member calls mark_paid     | permission denied for function mark_paid | ok
 11 | server, wrong amount       | needs_review                             | ok
 12 | server, right amount       | paid                                     | ok
 13 | server, same notice again  | already_paid                             | ok
 14 | file paths after paying    | f/ink1.zip,f/ink2.zip                    | ok
 15 | free pack opens at once    | paid                                     | ok
 16 | visitor reads titles       | Ink 1,Ink 2                              | ok
 17 | visitor reads coupons      | permission denied for table coupons      | ok
(17 rows)
 wrong | total
-------+-------
     0 |    17
(1 row)
~~~

## الملفات

~~~text
store/
  1-schema.sql    الجداول والبيانات
  2-rules.sql     كل الحراس: دوال و triggers وسياسات وصلاحيات
  3-attacks.sql   ١٧ محاولة، وكل واحدة ومعاها الرد المطلوب
~~~

~~~sql 1-schema.sql
create role anon nologin; create role authenticated nologin;
create schema auth;
create function auth.uid() returns int language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::int $$;
grant usage on schema auth to anon, authenticated;

create table members (id int primary key, name text not null, is_admin boolean not null default false);
create table packs (id int primary key, title text not null, price_cents int not null check (price_cents >= 0), is_live boolean not null default false);
create table pack_files (id int primary key, pack_id int not null references packs on delete cascade, title text not null, path text not null);
create table coupons (code text primary key, percent int not null check (percent between 1 and 100), max_uses int, ends_on date not null);
create table orders (
  id int generated always as identity primary key, buyer int not null references members, pack_id int not null references packs,
  coupon text references coupons, amount_cents int not null, status text not null default 'pending' check (status in ('pending', 'paid', 'cancelled'))
);
create unique index one_open_order on orders (buyer, pack_id) where status <> 'cancelled';
create table shelf (member int references members, pack_id int references packs, primary key (member, pack_id));

insert into members values (1, 'Noha', true), (2, 'Adel', false), (3, 'Mai', false);
insert into packs values (1, 'Free brushes', 0, false), (2, 'Ink set', 30000, false), (3, 'Empty box', 9900, false);
insert into pack_files values (11, 1, 'Soft brush', 'f/soft.zip'), (21, 2, 'Ink 1', 'f/ink1.zip'), (22, 2, 'Ink 2', 'f/ink2.zip');
insert into coupons values ('ONE', 50, 1, '2099-12-31'), ('OLD', 50, null, '2020-01-01');
~~~

~~~sql 2-rules.sql
create function is_admin() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.members where id = auth.uid() and is_admin) $$;

-- a pack goes live only with files in it
create function guard_live() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.pack_files where pack_id = new.id) then raise exception 'pack_is_empty'; end if;
  return null;
end $$;
create constraint trigger packs_live after insert or update on packs for each row when (new.is_live) execute function guard_live();

-- one place that knows the price
create function price_for(p_pack int, p_code text) returns int language plpgsql stable security definer set search_path = '' as $$
declare
  price int;
  c public.coupons;
begin
  select price_cents into price from public.packs where id = p_pack and is_live;
  if not found then raise exception 'not_for_sale'; end if;
  if p_code is null then return price; end if;
  select * into c from public.coupons where code = p_code;
  if not found or now() >= (c.ends_on + 1)::timestamp at time zone 'Africa/Cairo' then raise exception 'coupon_not_valid'; end if;
  if (select count(*) from public.orders where coupon = c.code and status <> 'cancelled') >= c.max_uses then raise exception 'coupon_used_up'; end if;
  return price - round(price * c.percent / 100.0)::int;
end $$;

create function write_order() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.coupon := upper(nullif(trim(new.coupon), ''));
  perform 1 from public.coupons where code = new.coupon for update;
  new.buyer := auth.uid();
  new.amount_cents := public.price_for(new.pack_id, new.coupon);
  new.status := case when new.amount_cents = 0 then 'paid' else 'pending' end;
  return new;
end $$;
create trigger o1_write before insert on orders for each row execute function write_order();

create function open_pack() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'paid' then insert into public.shelf values (new.buyer, new.pack_id) on conflict do nothing; end if;
  return null;
end $$;
create trigger o2_open after insert or update on orders for each row execute function open_pack();

-- the gateway's notice ends here: only the server may call it
create function mark_paid(p_order int, p_cents int) returns text language plpgsql security definer set search_path = '' as $$
declare
  o public.orders;
begin
  select * into o from public.orders where id = p_order for update;
  if not found then return 'unknown_order'; end if;
  if o.status = 'paid' then return 'already_paid'; end if;
  if o.status <> 'pending' or o.amount_cents <> p_cents then return 'needs_review'; end if;   -- cancelled, or another amount
  update public.orders set status = 'paid' where id = p_order;
  return 'paid';
end $$;

-- titles for everyone, paths for owners
create function pack_contents(p_pack int) returns table (title text) language sql stable security definer set search_path = '' as $$
  select f.title from public.pack_files f join public.packs p on p.id = f.pack_id where p.id = p_pack and (p.is_live or public.is_admin()) order by f.id
$$;

alter table members enable row level security; alter table packs enable row level security; alter table pack_files enable row level security;
alter table coupons enable row level security; alter table orders enable row level security; alter table shelf enable row level security;
create policy "live packs" on packs for select using (is_live or is_admin());
create policy "admin edits packs" on packs for update using (is_admin());
create policy "owners get files" on pack_files for select using (is_admin() or exists (select 1 from shelf where member = auth.uid() and pack_id = pack_files.pack_id));
create policy "my orders" on orders for select using (buyer = auth.uid() or is_admin());
create policy "order for me" on orders for insert to authenticated with check (buyer = auth.uid());
create policy "my shelf" on shelf for select using (member = auth.uid());
revoke all on all tables in schema public from public, anon, authenticated;     -- start from nothing, then open by name
grant select on packs, pack_files, orders, shelf to anon, authenticated;
grant insert (pack_id, coupon) on orders to authenticated;
grant update (title, price_cents, is_live) on packs to authenticated;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function is_admin(), pack_contents(int) to anon, authenticated;
~~~

~~~sql 3-attacks.sql
create table lab_results (n int generated always as identity, what text, got text, want text);
create function act(p_who int, p_what text, p_sql text, p_want text) returns void language plpgsql as $$
declare
  got text;
begin
  perform set_config('request.jwt.claim.sub', coalesce(p_who::text, ''), true);
  execute format('set local role %I', case when p_who is null then 'anon' else 'authenticated' end);
  begin execute p_sql into got; got := coalesce(got, 'nothing'); exception when others then got := sqlerrm; end;
  reset role;
  insert into lab_results (what, got, want) values (p_what, got, p_want);
end $$;

select act(1, 'publish the empty box',      'update packs set is_live = true where id = 3', 'pack_is_empty');
select act(1, 'publish the real packs',     'with u as (update packs set is_live = true where id < 3 returning 1) select count(*) from u', '2');
select act(2, 'member edits a price',       'with u as (update packs set price_cents = 1 where id = 2 returning 1) select count(*) from u', '0');
select act(2, 'order, sending a price',     'insert into orders (pack_id, amount_cents) values (2, 1)', 'permission denied for table orders');
select act(2, 'order, marked paid',         'insert into orders (pack_id, status) values (2, ''paid'')', 'permission denied for table orders');
select act(2, 'expired coupon',             'insert into orders (pack_id, coupon) values (2, ''old'') returning amount_cents', 'coupon_not_valid');
select act(2, 'normal order with a coupon', 'insert into orders (pack_id, coupon) values (2, '' one '') returning amount_cents || '' '' || status', '15000 pending');
select act(3, 'the same coupon again',      'insert into orders (pack_id, coupon) values (2, ''ONE'') returning amount_cents', 'coupon_used_up');
select act(2, 'file path before paying',    'select count(*) from pack_files', '0');
select act(2, 'member calls mark_paid',     'select mark_paid(1, 15000)', 'permission denied for function mark_paid');
insert into lab_results (what, got, want) select 'server, wrong amount', mark_paid(id, 100), 'needs_review' from orders where buyer = 2;
insert into lab_results (what, got, want) select 'server, right amount', mark_paid(id, 15000), 'paid' from orders where buyer = 2;
insert into lab_results (what, got, want) select 'server, same notice again', mark_paid(id, 15000), 'already_paid' from orders where buyer = 2;
select act(2, 'file paths after paying',    'select string_agg(path, '','' order by id) from pack_files', 'f/ink1.zip,f/ink2.zip');
select act(3, 'free pack opens at once',    'insert into orders (pack_id) values (1) returning status', 'paid');
select act(null, 'visitor reads titles',    'select string_agg(title, '','') from pack_contents(2)', 'Ink 1,Ink 2');
select act(null, 'visitor reads coupons',   'select count(*) from coupons', 'permission denied for table coupons');

select n, what, got, case when got = want then 'ok' else 'WRONG, want ' || want end as verdict from lab_results order by n;
select count(*) filter (where got is distinct from want) as wrong, count(*) as total from lab_results;
~~~

~~~bash
docker run -d --rm --name pg-lab -e POSTGRES_PASSWORD=lab postgres:18
until docker exec pg-lab pg_isready -q -h 127.0.0.1; do sleep 1; done
run() { docker exec -i pg-lab psql -U postgres -q -v SHOW_CONTEXT=never < "$1"; }
run 1-schema.sql; run 2-rules.sql; run 3-attacks.sql
~~~

## الشرح بترتيب البناء

1. **الجداول الأول، وفيها أسهل الحراس:** [[check]] على السعر والحالة، و [[unique index]] بيمنع طلبين مفتوحين لنفس المنتج. دول بيشتغلوا حتى لو نسيت كل اللي بعدهم.
2. **[[price_for]]:** المكان الوحيد اللي عارف السعر. مش مفتوحة للناس، الـ triggers بس بتناديها.
3. **[[write_order]]:** بتكتب المشتري والسعر والحالة. وقبلها [[for update]] على صف الكود عشان آخر استخدام ميتاخدش مرتين.
4. **[[mark_paid]]:** آخر خطوة في إشعار البوابة. بترجّع كلمة لكل حالة، وبتقارن المبلغ. وطلب اتلغى وبعدين وصلت فلوسه بيروح للمراجعة، مش بيتفتح لوحده.
5. **السياسات والصلاحيات في الآخر:** [[grant insert (pack_id, coupon)]] معناها إن العميل يقدر يقول «أنهي منتج وأنهي كود» بس. وعشان كده الهجمتين ٤ و ٥ وقعوا قبل ما يوصلوا للـ trigger. والـ [[revoke all on all tables]] اللي قبلها مهمة: مشاريع Supabase الموجودة بتدّي الأدوار دي صلاحية كاملة على أي جدول جديد، وصلاحية على الجدول كله بتلغي معنى [[grant]] على عمودين.
6. **[[revoke ... on all functions]]** وبعدها [[grant]] لاتنين بالاسم. على Supabase زوّد [[grant execute on function mark_paid(int, int) to service_role]]: لو سيرفرك كان بياخد الصلاحية من [[public]] هيترفض، ولو كانت باسمه السطر مش هيضر.

[[act]] بتلبس دور الشخص، وتنفّذ الأمر، وتسجّل الرد أو الخطأ. والـ [[want]] مكتوب بالظبط، فلو الرفض حصل لسبب تاني السطر هيبان [[WRONG]].

## الاختبار بيمسك فعلًا؟

شلنا حارس واحد كل مرة من [[2-rules.sql]] وشغّلنا الهجمات من الأول على قاعدة جديدة:

| اللي اتشال | سطور [[WRONG]] |
|---|---|
| [[packs_live]] (نشر علبة فاضية) | ١ |
| مقارنة المبلغ في [[mark_paid]] | ٢ |
| حد استخدام الكود | ١ |
| تاريخ انتهاء الكود | ٣ |
| سطر [[revoke]] | ١ |
| [[(pack_id, coupon)]] من الـ [[grant]] | ٢ |
| RLS على [[pack_files]] | ٢ |
| [[is_admin()]] من سياسة تعديل المنتجات | ٥ |
| **[[for update]]** | **٠** |

آخر سطر أهم واحد: الهجمات بتتنفذ ورا بعض، والـ [[for update]] بيحمي من طلبين **في نفس اللحظة**. فاختبار كله أخضر مش دليل عليه، ومحتاج اختبار سباق لوحده (درس «كود خصم من أوله لآخره»).

**حصل وإحنا بنبنيه:** تعديل عضو للسعر (٣) مرجّعش خطأ، رجّع صفر صفوف: الـ RLS بتخبّي الصف. لو الاختبار كان مستني «خطأ»، كان هيقول إن فيه ثغرة وهي مش موجودة. عشان كده بنعدّ الصفوف.

**الغلطة الشائعة:** تختبر الهجمات بس. ٦ سطور من الـ ١٧ (٢ و ٧ و ١٢ و ١٤ و ١٥ و ١٦) بيتأكدوا إن الشغل السليم شغال. متجر رافض كل حاجة مقفول، مش آمن.` },
        { lvl: 'فكرة', t: R`جرد الأعمدة اللي ليها تمن`, what: R`استعلام بيطلّع كل عمود اسمه يوحي بفلوس أو صلاحية (سعر، حالة، درجة، دور) والزوار أو الأعضاء يقدروا يكتبوا فيه، ومعاه: فيه حارس ولا لأ؟`, done: R`على القاعدة التجريبية: [[profiles.role]] المفتوح للزائر في أول سطر، والأعمدة المحروسة في الآخر.`, ext: R`شغّله كل يوم، وابعت تنبيه لو ظهر سطر جديد مش في قايمة «اتراجع عليه».`, sol: R`## شكله وهو شغال

~~~text الناتج
 table_name | column_name  |     role      |      can      |        guard
------------+--------------+---------------+---------------+----------------------
 profiles   | role         | anon          | insert,update | RLS IS OFF
 profiles   | role         | authenticated | insert,update | RLS IS OFF
 attempts   | score        | authenticated | insert,update | policy only
 orders     | amount_cents | authenticated | insert        | has a before trigger
 orders     | status       | authenticated | insert        | has a before trigger
(5 rows)
~~~

## الكود

~~~sql demo.sql
create role anon nologin; create role authenticated nologin;
create table orders (id int, amount_cents int, status text); alter table orders enable row level security;
create table attempts (id int, answers jsonb, score int); alter table attempts enable row level security;
create table profiles (id int, name text, role text);
create table plans (id int, price_cents int); alter table plans enable row level security;
grant select, insert on orders to authenticated; grant select, insert, update on attempts to authenticated;
grant all on profiles to anon, authenticated; grant select on plans to anon, authenticated;
create function keep() returns trigger language plpgsql as $$ begin return new; end $$;
create trigger t1 before insert on orders for each row execute function keep();
~~~

~~~sql audit.sql
select * from (
select c.table_name, c.column_name, r.role,
       concat_ws(',', case when has_column_privilege(r.role, format('public.%I', c.table_name), c.column_name, 'insert') then 'insert' end,
                      case when has_column_privilege(r.role, format('public.%I', c.table_name), c.column_name, 'update') then 'update' end) as can,
       case when not t.relrowsecurity then 'RLS IS OFF'
            when exists (select 1 from pg_trigger g where g.tgrelid = t.oid and not g.tgisinternal and g.tgtype & 2 = 2) then 'has a before trigger'
            else 'policy only' end as guard
from information_schema.columns c
join pg_class t on t.relname = c.table_name and t.relnamespace = 'public'::regnamespace and t.relkind = 'r'
cross join (values ('anon'), ('authenticated')) r(role)
where c.table_schema = 'public'
  and c.column_name ~ 'price|cents|amount|total|status|score|role|admin|paid|balance|points|discount'
  and (has_column_privilege(r.role, format('public.%I', c.table_name), c.column_name, 'insert')
    or has_column_privilege(r.role, format('public.%I', c.table_name), c.column_name, 'update'))
) x order by case guard when 'RLS IS OFF' then 1 when 'policy only' then 2 else 3 end, 1, 2, 3;
~~~

## الشرح

- [[has_column_privilege]] بتسأل Postgres نفسه: الدور ده يقدر يكتب العمود ده؟ وبتحسب صلاحية الجدول كله وصلاحية العمود لوحده.
- [[relrowsecurity]]: الـ RLS متشغّلة على الجدول؟ جدول بـ [[grant all]] ومن غير RLS = أي زائر يخلّي نفسه أدمن. ده السطر الأول.
- [[tgtype & 2]]: رقم فيه معلومات الـ trigger، والخانة دي معناها [[BEFORE]].
- [[cross join (values ...)]]: كل عمود مع كل دور.

**ليه التصميم ده:** النتيجة قايمة أسئلة مش أحكام. [[has a before trigger]] معناها «فيه حارس، اقراه»، مش «آمن» (هنا الـ trigger مبيعملش حاجة أصلًا). و [[policy only]] على [[score]] هو تمرين ٢ في درس «السعر من القاعدة» بالظبط. والاسم اللي مش في الـ regex مش هيظهر، فزوّد كلمات مشروعك.

**الغلطة الشائعة:** تشوف سياسة على الجدول وتطمن. السياسة بتقول «مين يكتب»، والسؤال هنا «ويكتب **إيه**؟».` },
      ],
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
            mistakes: R`تصلّح الزرار في الصفحة (المهاجم مبيفتحش الصفحة). تقفل الـ INSERT وتنسى الـ UPDATE (تمرين ١). تسيب [[if auth.uid() is null then return new]] مع جدول الزائر مسموحله يكتب فيه: الزائر برضه [[auth.uid()]] بتاعه [[null]]، فهيعدّي من غير حساب سعر. تسيب جدول الأسعار نفسه من غير RLS، فاللي ميقدرش يكتب السعر في الطلب يكتبه في المنتج. وتنسى [[set search_path = '']] في دالة [[security definer]].`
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
alter table patterns enable row level security;                     -- the price list itself: read it, never write it
create policy "anyone reads prices" on patterns for select using (true);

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

وجدول الأسعار نفسه عليه RLS، وفيه سياسة قراية بس. ده مش زيادة: مشاريع Supabase الموجودة بتدّي [[anon]] و [[authenticated]] صلاحية كتابة على أي جدول جديد لوحدها (من وثائقهم)، والـ RLS هي اللي بتوقفها. من غيرها حد يخلّي سعر المعطف صفر في [[patterns]] نفسه، وكل اللي هنبنيه تحت هيقرا الصفر ده بأمانة.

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

## التأكيد: نفس الهجوم، وهجمتين تانيين، والطريق السليم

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
alter table questions enable row level security;   -- no policy: nobody reads it through the API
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
- [[security definer]] ضرورية: الطالب ملوش صلاحية على [[questions]]، والدالة بتقراه بصلاحيات صاحبها. ده السطر الأخير في الناتج.
- **لسه فيه حيلة:** الدرجة بترجع بعد كل تعديل، فاللي عنده وقت يبدّل إجابة إجابة لحد ما الرقم يعلى. في اختبار حقيقي زوّد عمود [[submitted_at]]، وبعد التسليم الـ trigger يرفض أي تعديل، والدرجة متظهرش قبله.` },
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
            { t: "Supabase Docs: Securing your API (default grants)", url: "https://supabase.com/docs/guides/api/securing-your-api" },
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
            mistakes: R`ترجّع [[false]] بس من غير ما تقول الناقص، فالمستخدم يخمّن. تكتب الشرط مرتين (واحدة في الواجهة وواحدة في القاعدة) فيختلفوا مع الوقت. تنسى الرحلات المنشورة أصلًا وهي ناقصة قبل ما تركّب الحماية (تمرين ٣). تفحص من غير ما تقفل صف الرحلة: واحد بينشر وواحد بيمسح محطة في نفس اللحظة، وكل واحد شايف الدنيا سليمة ([[for update]] في [[check_live_trip]] بيحلها). وتسيب الدوال [[security invoker]] على قاعدة عليها RLS: اللي بيمسح ممكن ميكونش شايف الرحلة، فالحارس يفتكرها مش منشورة ويعدّيه.`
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

الرحلة منشورة وناقصة تاني، والـ trigger بتاعنا منطقش: محدش لمس جدول [[trips]]. أي شرط على كذا جدول محتاج حارس على **كل جدول** يقدر يكسره: المحطات (مسح أو نقل)، والأيام (مسح يوم كامل، أو إضافة يوم فاضي).

~~~sql door2-fix.sql
create function check_live_trip(t int) returns void language plpgsql as $$
begin
  perform 1 from trips where id = t for update;      -- wait for anyone publishing it right now
  if exists (select 1 from trips where id = t and is_published) and cardinality(trip_missing(t)) > 0 then
    raise exception 'trip_incomplete' using detail = array_to_string(trip_missing(t), ','), hint = 'unpublish the trip first';
  end if;
end $$;

create function guard_stops() returns trigger language plpgsql as $$
begin
  perform check_live_trip((select trip_id from days where id = old.day_id));
  return null;
end $$;
create constraint trigger stops_guard after delete or update of day_id on stops
  deferrable initially deferred
  for each row execute function guard_stops();

create function guard_days() returns trigger language plpgsql as $$
begin
  perform check_live_trip(old.trip_id);
  perform check_live_trip(new.trip_id);
  return null;
end $$;
create constraint trigger days_guard after insert or delete or update of trip_id on days
  deferrable initially deferred
  for each row execute function guard_days();
~~~

- [[check_live_trip]]: السؤال المشترك «الرحلة دي منشورة وناقصة؟» في دالة واحدة، والحارسين بينادوها. ([[perform]] = نفّذ ومش عايز النتيجة.)
- [[for update]] بيقفل صف الرحلة لحد آخر الـ transaction. لو حد بينشرها في اللحظة دي، بنستناه يخلص وبعدين نسأل.
- [[old.day_id]]: في المسح مفيش [[new]]، الصف القديم في [[old]]. وفي الإضافة العكس: [[old.trip_id]] بتبقى [[null]]، والدالة مش هتلاقي رحلة فمش هتعمل حاجة.
- [[initially deferred]]: هنا العكس، الفحص بيستنى لآخر الـ transaction. عشان اللي بيبدّل محطة بمحطة (يمسح وبعدين يضيف) ميترفضش في النص.

~~~sql door2-test.sql
delete from stops where id = 101;
begin;
delete from stops where id = 101;
insert into stops values (102, 10, 'Tea house');
commit;
delete from days where id = 10;
insert into days values (12, 1, 'Empty day');
select place from stops where day_id = 10 order by id;
~~~

~~~text الناتج
ERROR:  trip_incomplete
DETAIL:  day_needs_2_stops
HINT:  unpublish the trip first
ERROR:  trip_incomplete
DETAIL:  no_days
HINT:  unpublish the trip first
ERROR:  trip_incomplete
DETAIL:  day_needs_2_stops
HINT:  unpublish the trip first
   place
-----------
 Gate
 Tea house
(2 rows)
~~~

المسح لوحده اترفض عند الـ commit، والتبديل عدّى. وبعدهم رفضين من حارس الأيام: مسح اليوم الوحيد، وإضافة يوم فاضي.

ليه حارس المحطات لوحده مكانش كفاية؟ مسح يوم بيمسح محطاته معاه ([[cascade]])، ولما [[guard_stops]] ييجي يسأل «اليوم ده تبع أنهي رحلة؟» اليوم نفسه يكون اختفى، فميلاقيش رحلة ويعدّي. جرّبناها من غير [[days_guard]]: الرحلة ١ فضلت منشورة ومن غير ولا يوم.

**لو قاعدتك عليها RLS** (زي Supabase): اكتب الحراس [[security definer set search_path = '']] وأسامي الجداول بـ [[public.]]. الدالة العادية بتشوف اللي المستخدم يشوفه بس، ولو الرحلة مش باينة له الحارس هيفتكر إنها مش منشورة ويعدّيه. شوف [[guard_live]] في مشروع «متجر كامل قاعدته بتحرسه» في مشاريع الوحدة دي.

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
            mistakes: R`تنسى جوه الدالة شرط «الورشة منشورة»: هي بتتخطى الـ RLS، فالمسودات هتطلع. تعمل [[select *]] في [[returns setof lessons]]. تعمل view عادي وتفتكره محمي (تمرين ٣). تنسخ الإيميل من [[auth.users]] لجدول عام عشان لوحة الأدمن. تنقل السر بـ trigger وتنسى تسأل مين يقدر يكتب في الجدول العام. وتخفي العمود في الواجهة بس: الـ API بيرجّعه لأي حد يفتح تبويب Network.`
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

alter table members enable row level security;           -- no policy: only is_admin() and admin_members() read it
alter table workshops enable row level security;
alter table lessons enable row level security;
alter table seats enable row level security;
create policy "published or admin" on workshops for select using (published or is_admin());
create policy "my seats" on seats for select using (user_id = auth.uid());
create policy "preview, member or admin" on lessons for select using (
  (is_preview and exists (select 1 from workshops w where w.id = lessons.workshop_id)) or is_admin() or exists (select 1 from seats s where s.workshop_id = lessons.workshop_id and s.user_id = auth.uid())
);
grant select on workshops, seats, lessons to anon, authenticated;
~~~

نهى أدمن، وعادل اشترى الورشة، ومي عندها حساب بس. والورشة ٢ لسه مسودة، وسياسة [[workshops]] بتخفيها عن الكل ما عدا الأدمن. ولما سياسة الدروس تسأل [[workshops]]، بتشوف اللي الزائر يشوفه بس، فدرس المعاينة بتاع مسودة ميظهرش.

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
alter table sessions enable row level security;
create policy "everyone reads" on sessions for select using (true);
create policy "admin writes" on sessions for all to authenticated using (is_admin()) with check (is_admin());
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
- سياسة [["seat holders"]] معناها «أي حد حاجز في أي ورشة»، لأن المواعيد دي للأعضاء كلهم. لو الميعاد تابع لورشة واحدة، زوّد [[workshop_id]] وقارنه جوه الـ [[exists]]، وإلا اللي اشترى ورشة هيدخل ميعاد ورشة تانية.
- **سياسة [["admin writes"]] بقت أهم من الأول.** [[hide_link]] بتكتب في الجدول الخاص بصلاحيات صاحبها، فأي حد يقدر يعدّل [[sessions]] يقدر يبدّل الرابط السري. جرّبناها من غير السياسة: مي، اللي مش حاجزة حاجة، حطت رابط من عندها، وعادل كان هيفتحه وهو فاكره الاجتماع.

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
select set_config('request.jwt.claim.sub', '3', true) as mai;
with u as (update sessions set meeting_url = 'https://fake.lab.test' where id = 1 returning 1) select count(*) as rows_mai_changed from u;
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

 mai
-----
 3
(1 row)

 rows_mai_changed
------------------
                0
(1 row)
~~~

الزائر شايف الميعادين من غير روابط، والجدول الخاص مقفول في وشه، وعادل اللي دافع شايف الرابطين. ومنهم الميعاد التاني اللي اتضاف **بالطريقة القديمة** بعد الإصلاح. ومي حاولت تبدّل الرابط ولمست صفر صفوف.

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
docker exec pg-lab sh -c 'pgbench -U postgres -n -c 8 -j 8 -t 1 -f /tmp/buy.sql postgres'`,
          flag: "script",
          try: R`قبل ما تكمّل: كود [[ends_on = '2026-12-31']]، والسيرفر UTC، والعميل في الرياض (UTC+3). اكتب الساعة اللي الكود المفروض يقف فيها بتوقيت السيرفر. وبعدين شغّل [[ends.sql]] وقارن.`,
          deep: {
            why: R`الخصم بيغيّر السعر، يعني كل قواعد «السعر من القاعدة» بتنطبق عليه، وفوقها حاجة السعر العادي مفيهوش: حد أقصى للاستخدام، يعني طلبين بيتنافسوا على آخر مرة. وده بيحصل فعلًا: الكود بيتنشر في بوست والناس بتدخل في نفس الدقيقة.`,
            how: R`دالة [[coupon_price]] بترجّع حاجتين: السعر النهائي، وسبب الرفض لو فيه. الصفحة بتناديها عشان تعرض، ودالة الطلب بتناديها تاني وقت الدفع. مفيش نسختين من الحساب.

والسباق: [[select ... for update]] بيقفل **صف الكود**. اللي بعده بيستنى لحد ما الأول يعمل commit، وساعتها العدّ بتاعه بيشوف طلب الأول.`,
            when: R`أي حاجة ليها «عدد محدود»: أكواد، ومقاعد، وهدايا أول ١٠٠ عميل. ولو مجرد رقم بينقص، الأمر الواحد في درس «atomic UPDATE» أبسط. هنا بنعدّ الطلبات نفسها عشان الطلب الملغي يرجّع المرة بتاعته لوحده.`,
            mistakes: R`تعدّ وبعدين تحفظ من غير قفل. تقارن بـ [[ends_on]] من غير منطقة زمنية. تبعت السعر بعد الخصم من الصفحة. تحط الأكواد في جدول أو ملف إعدادات الزائر بيقراه، فكل الأكواد معروفة. تنسى الطلبات اللي اتسابت من غير دفع، فهي ماسكة المرات. تسيب خانة الكود من غير rate limit، فحد يجرّب آلاف الأكواد (درس «8. Rate limiting» في تاب «الأمان»). وتبعت بوابة الدفع مبلغ صفر لما الخصم ١٠٠٪: الطلب ده بيتأكد من عندك من غير بوابة.`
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

~~~sql count.sql
select count(*) as orders_with_last1 from orders where coupon = 'LAST1' and status <> 'cancelled';
~~~

~~~bash race.sh
docker cp buy.sql pg-lab:/tmp/buy.sql
docker exec pg-lab sh -c 'pgbench -U postgres -n -c 8 -j 8 -t 1 -f /tmp/buy.sql postgres' > pgbench.log 2>&1
run count.sql
~~~

- [[-c 8]]: ٨ عملاء، و [[-j 8]]: كل واحد في thread. و [[-t 1]]: كل عميل مرة واحدة. و [[-f]]: السكربت اللي بينفذه. و [[-n]]: متحاولش تنضّف جداول pgbench (مش عندنا).
- [[:client_id]]: رقم العميل، pgbench بيحطه لوحده.
- [[. ./race.sh]] بالنقطة، مش [[bash race.sh]]: السكربت بينادي [[run]]، ودي دالة في الترمنال بتاعك، و [[bash]] بيفتح ترمنال جديد ميعرفهاش.
- [[sh -c '...']]: Git Bash على ويندوز بيشوف كلمة زي [[/tmp/buy.sql]] ويحوّلها لمسار ويندوز قبل ما توصل لـ docker، فـ pgbench يقول [[could not open file "C:/Users/..."]]. جوه علامات التنصيص بيسيبها في حالها. ولو العدد طلع صفر، أول حاجة تبص فيها [[pgbench.log]].

~~~text . ./race.sh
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

~~~text . ./race.sh بعد الإصلاح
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

**وليها وش تاني:** الطلب المستني ([[pending]]) ماسك المرة بتاعته، حتى لو صاحبه قفل صفحة الدفع ومرجعش. يعني حد يعمل ٢٠ طلب من غير ما يدفع ويخلّص كود «أول ٢٠ عميل». الغي كل طلب مستني من أكتر من نص ساعة مثلًا (job بيشتغل كل كام دقيقة)، ومتسمحش لنفس الحساب بأكتر من طلب بنفس الكود (تمرين ٢).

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

الدالة دي السيرفر بس هو اللي يناديها. قفلناها على الكل، وطلع السيرفر اتقفل معاهم:

~~~sql perms.sql
create role anon nologin; create role authenticated nologin; create role service_role nologin;
select has_function_privilege('service_role', 'make_order(text,int,text)', 'execute') as before;
revoke execute on function make_order(text, int, text) from public, anon, authenticated;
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

[[service_role]] (دور السيرفر في Supabase) كان هنا بياخد الصلاحية من [[public]]، زيه زي الكل، فراحت معاها.

ليه كتبنا التلاتة: [[from public, anon, authenticated]]؟ الناتج ده من Postgres عادي، ومشاريع Supabase الموجودة بتدّي كل دور من التلاتة صلاحية **باسمه** على أي دالة جديدة (من وثائقهم). هناك [[from public]] لوحدها بتسيب الزائر ينادي الدالة عادي، وانت فاكرها مقفولة. وهما نفسهم بيغيّروا الافتراضي ده في المشاريع الجديدة، فمتحفظش، اسأل.

بعد أي [[revoke]] اسأل بـ [[has_function_privilege]] عن اللي لازم يتقفل **وعن اللي لازم يفضل شغال**. و [[proacl]] = قايمة الصلاحيات الحقيقية: [[X]] يعني تنفيذ، والاسم اللي بعد الـ [[/]] هو اللي ادّاها.

ونفس السؤال على الجداول: [[coupons]] متتقريش من المتصفح (كل الأكواد هتتعرف)، و [[orders]] متتكتبش منه. على Supabase شغّل الـ RLS على الاتنين من غير سياسة كتابة، والصفحة تسأل عن السعر من خلال السيرفر.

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

وده بيحل السباق كمان من غير [[for update]]: لو نفس العميل داس مرتين، القاعدة هي اللي بترفض. وخد بالك إن [[who]] لازم يبقى رقم الحساب: لو إيميل مكتوب بإيده، [[huda@]] و [[Huda@]] اتنين. (أرقام الـ [[id]] عندك هتختلف حسب عملت كام طلب قبلها.)` },
            { lvl: 'تحدي', t: R`**قيس:** عندك ٥٠ عميل على كود [[max_uses = 20]]. عدّل السباق وشغّله على النسخة الصح، واثبت حاجتين: اتباع ٢٠ بالظبط، والـ ٣٠ التانيين أخدوا [[coupon_used_up]] مش error. وقيس الوقت الكلي، وفسّره.`, done: R`رقمين (٢٠ و ٣٠) ووقت، وجملة بتفسّر الوقت.`, sol: R`~~~bash race50.sh
cat > prep.sql <<'SQL'
insert into coupons values ('FIRST20', 'percent', 50, 0, 20, '2026-12-01', '2026-12-31');
create table answers (reply text);
SQL
run prep.sql
echo "insert into answers select make_order('client ' || :client_id, 10000, 'FIRST20');" > buy50.sql
docker cp buy50.sql pg-lab:/tmp/buy50.sql
time docker exec pg-lab sh -c 'pgbench -U postgres -n -c 50 -j 8 -t 1 -f /tmp/buy50.sql postgres' > pgbench.log 2>&1
echo "select reply, count(*) from answers group by reply order by 2;" > answers.sql
run answers.sql
~~~

~~~text . ./race50.sh (سطر الوقت من سطر real بتاع time)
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
            { t: "Supabase Docs: Securing your API (default grants)", url: "https://supabase.com/docs/guides/api/securing-your-api" },
          ],
        },
        {
          cmd: "شامل الضريبة",
          title: R`السعر «شامل الضريبة»: ترجع لأصله إزاي، وليه مجموع الفاتورة بيفرق قرش`,
          pre: [{ to: "data/numeric للفلوس", why: R`ليه الفلوس مش [[float]]، وليه بنخزنها بالقرش` }],
          learn: R`تطلّع السعر قبل الضريبة من الإجمالي صح، وتختار «سعر أساسي + نسبة خصم» بيوصّلوا للرقم اللي عايزه بالظبط، وتتأكد إن رقم الكارت هو رقم الدفع.`,
          out: R`٤٦٠ شامل ١٥٪ أصلها [[400.00]] مش [[391.00]]. ومن كل مليون إجمالي ممكن، ١٣٠٤٣٥ رقم زي [[99.01]] مستحيل يطلع من نظام بيخزّن قبل الضريبة.`,
          desc: R`صاحب متجر قال: «عايز الباقة بـ ٣٤٠ شامل الضريبة». النظام بيخزّن السعر **قبل** الضريبة وبيضيفها وقت الدفع. حد شال ١٥٪ من ٣٤٠ وكتب ٢٨٩، فالعميل دفع ٣٣٢٫٣٥.

الغلطة إن الـ ١٥٪ محسوبة من السعر قبل الضريبة، مش من الإجمالي. الصح قسمة: ٣٤٠ ÷ ١٫١٥. والباقي في الدرس عن القرش اللي بيضيع في التقريب.`,
          example: R`import { fromTotal, withTax } from "./tax.mjs";
const { net, tax } = fromTotal(34000, 15);
console.log(net, tax);
console.log(withTax(net, 15) === 34000);`,
          flag: "script",
          try: R`من غير ما تشغّل حاجة: سعر ١١٤ شامل ضريبة ١٤٪. كام قبل الضريبة؟ وكام لو حد شال ١٤٪؟ وبعدين افتح أي فاتورة عندك وشوف: «الإجمالي قبل الضريبة» × النسبة = الضريبة المكتوبة؟`,
          deep: {
            why: R`الرقم ده بيظهر في تلات حتت: كارت المنتج، وصفحة الدفع، والفاتورة. لو كل واحدة حسبته بطريقتها، العميل بيشوف ٣٤٠ ويدفع ٣٣٢٫٣٥ أو ٣٤٠٫٠١، ويبعت لك صورة.`,
            how: R`الضريبة نسبة من الأصل: [[الإجمالي = الأصل × (1 + النسبة)]]. فالرجوع قسمة: [[الأصل = الإجمالي ÷ (1 + النسبة)]]. طرح النسبة من الإجمالي بيشيل ١٥٪ من رقم أكبر، فبيشيل زيادة.

والأصل غالبًا بيطلع بكسر طويل ([[365.2173...]])، ولازم يتقرّب لقرش. التقريب بيضيّع حتة صغيرة، وعشان كده فيه إجماليات مفيش أصل بيوصّل لها.`,
            when: R`أي شاشة فيها سعر وضريبة. وقبل ما تكتب كود، اسأل سؤالين: السعر المتخزّن قبل ولا بعد الضريبة؟ والكارت بيعرض أنهي واحد؟ واكتب الإجابة جنب العمود في القاعدة.`,
            mistakes: R`[[total * 0.85]]. تحسب الضريبة بـ [[float]] وتقارن بـ [[===]]. تحسبها في الواجهة مرة وفي السيرفر مرة. تخزّن الأصل المتقرّب وتستنى يرجع لأي إجمالي. وتكتب سعر مشطوب محدش دفعه قبل كده عشان الخصم يبان كبير: في بلاد كتير ده مخالف لقوانين حماية المستهلك، اسأل قبل ما تعمله.`
          },
          teach: R`## ١. الغلط والصح جنب بعض

~~~js wrong.mjs
const RATE = 0.15;
for (const total of [460, 340, 920]) {
  const wrong = total * (1 - RATE);
  const right = total / (1 + RATE);
  console.log(total, "| minus 15%:", wrong.toFixed(2), "-> customer pays", (wrong * (1 + RATE)).toFixed(2),
    "| divided:", right.toFixed(2), "-> customer pays", (right * (1 + RATE)).toFixed(2));
}
~~~

~~~text node wrong.mjs
460 | minus 15%: 391.00 -> customer pays 449.65 | divided: 400.00 -> customer pays 460.00
340 | minus 15%: 289.00 -> customer pays 332.35 | divided: 295.65 -> customer pays 340.00
920 | minus 15%: 782.00 -> customer pays 899.30 | divided: 800.00 -> customer pays 920.00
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

- كل الأرقام عدد صحيح من القروش: ٣٤٠ جنيه = [[34000]]. درس «numeric للفلوس» فيه السبب.
- [[fromTotal]]: الإجمالي × ١٠٠ ÷ ١١٥، وده نفس القسمة على ١٫١٥ من غير كسر في النسبة.
- **[[tax: total - net]]**: الضريبة بالطرح مش بحساب تاني. كده الأصل + الضريبة = الإجمالي دايمًا، ومفيش قرش بيقع بينهم.

ليه مش أرقام عادية بكسور؟

~~~js float.mjs
console.log(1649.99 * 0.3, 0.1 + 0.2, 1.005 * 100);
console.log((1.005).toFixed(2), "|", (494.99699999999996).toFixed(2));
~~~

~~~text node float.mjs
494.99699999999996 0.30000000000000004 100.49999999999999
1.00 | 495.00
~~~

[[1649.99 × 0.3]] المفروض ٤٩٤٫٩٩٧، وطلع بديل طويل ليه. والأخطر [[(1.005).toFixed(2)]]: طلعت ١٫٠٠ مش ١٫٠١، لأن الكمبيوتر مخزّن ١٫٠٠٥ أقل بشعرة. التقريب نفسه بيغلط لو الرقم داخل [[float]].

---

## ٣. فيه أرقام مستحيلة

لو النظام بيخزّن الأصل وبيضيف الضريبة، هل يقدر يوصل لأي إجمالي؟ جرّبنا كل رقم من قرش لـ ١٠ آلاف:

~~~js split.mjs
import { fromTotal, withTax } from "./tax.mjs";
const money = (c) => (c / 100).toFixed(2);
for (const total of [46000, 34000, 9999]) {
  const r = fromTotal(total, 15);
  console.log(money(total), "= net", money(r.net), "+ tax", money(r.tax), "| net back to total:", money(withTax(r.net, 15)));
}
const lost = [];
for (let total = 1; total <= 1_000_000; total++) if (withTax(fromTotal(total, 15).net, 15) !== total) lost.push(total);
console.log("totals up to 10000.00 with no matching net:", lost.length, "like", lost.filter((t) => t > 9900).slice(0, 3).map(money).join(", "));
~~~

~~~text node split.mjs
460.00 = net 400.00 + tax 60.00 | net back to total: 460.00
340.00 = net 295.65 + tax 44.35 | net back to total: 340.00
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

~~~text node pick.mjs 99.01 (أول ٤ سطور، والباقي زيهم)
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
const plan = { id: "p90", base: 73913, off: 60 };            // what the dashboard stores
const net = plan.base - Math.round((plan.base * plan.off) / 100);
const card = { was: withTax(plan.base, 15), now: withTax(net, 15) };
const checkout = { net, tax: withTax(net, 15) - net, total: withTax(net, 15) };
console.log("card    ", card);
console.log("checkout", checkout);
console.log(card.now === checkout.total ? "same number" : "DIFFERENT");
~~~

~~~text node card.mjs
card     { was: 85000, now: 34000 }
checkout { net: 29565, tax: 4435, total: 34000 }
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
            R`٣٤٠ جنيه بالقرش، ونسبة ١٥. بترجّع الأصل والضريبة مع بعض.`,
            R`[[29565 4435]]، يعني ٢٩٥٫٦٥ + ٤٤٫٣٥.`,
            R`الاختبار الحقيقي: الأصل ده لما النظام يضيف عليه الضريبة، يرجع ٣٤٠ بالظبط؟ [[true]].`,
          ],
          sol: R`١١٤ ÷ ١٫١٤ = [[100]]. ولو حد شال ١٤٪: [[98.04]]، والعميل هيدفع [[111.77]].

الفاتورة: لو «قبل الضريبة × النسبة» فرق قرش عن المكتوب، غالبًا الضريبة متقرّبة على كل سطر (الخطوة ٥)، ودي مش غلطة.

اتشغّل على Node 24.`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح:** زميل كتب في SQL [[select total * 0.85 as net]]. اكتب الاستعلام الصح لـ ٤٦٠ و ٣٤٠ و ٩٩٫٠١، ومعاه عمود [[back]] بيضيف الضريبة تاني. أنهي صف [[back]] فيه مش زي [[total]]؟`, done: R`تلات صفوف، وواحد بس مختلف وانت عارف ليه.`, sol: R`~~~sql sql.sql
select total, round(total / 1.15, 2) as net, total - round(total / 1.15, 2) as tax,
       round(round(total / 1.15, 2) * 1.15, 2) as back
from (values (460.00), (340.00), (99.01)) t(total);
~~~

~~~text الناتج
 total  |  net   |  tax  |  back
--------+--------+-------+--------
 460.00 | 400.00 | 60.00 | 460.00
 340.00 | 295.65 | 44.35 | 340.00
  99.01 |  86.10 | 12.91 |  99.02
(3 rows)
~~~

الصف التالت: ٩٩٫٠١ بترجع ٩٩٫٠٢. ده من الأرقام المستحيلة في الخطوة ٣. الحساب صح، والمشكلة في اختيار الرقم.

[[numeric]] في Postgres دقيق، فـ [[round(x, 2)]] عليه مظبوط. و [[(values ...) t(total)]] جدول صغير في السطر، بدل ما تعمل [[create table]] عشان تلات أرقام.` },
            { lvl: 'تطبيق', t: R`**حلّها:** صاحب الشغل: «عايز ٣٤٠ شامل، والخصم يبان ٦٠٪». هات السعر الأساسي اللي يتكتب في اللوحة والسعر المشطوب. وبعدين جرّب تكتب الأساسي مقرّب لأقرب جنيه: العميل هيدفع كام؟`, done: R`رقم أساسي بيوصّل لـ ٣٤٠ بالظبط، ورقم تاني بيقول التقريب خسّرك أو زوّدك كام.`, sol: R`~~~bash
node pick.mjs 340 | grep "^60%"
~~~

~~~text الناتج
60% off   739.13 | crossed out with tax: 850.00
~~~

الأساسي [[739.13]]، والمشطوب [[850.00]]. ولو اتكتب ٧٣٩ بس: ٧٣٩ × ٠٫٤ = ٢٩٥٫٦٠، وبالضريبة **٣٣٩٫٩٤**. ١٣ قرش في خانة الأساسي بقوا ٦ قروش في الدفع، والإعلان مكتوب عليه ٣٤٠.

~~~js
import { withTax } from "./tax.mjs";
console.log(withTax(73900 - Math.round(73900 * 0.6), 15));   // 33994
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
