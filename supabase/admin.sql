-- Visitors, how far they get, ratings, messages, and the owner's page (js/people.js).
-- Run once in the project's SQL Editor, after progress.sql. Safe to run again.
-- Who can do what: nobody reaches a table directly (RLS on, no policy, no grant). A visitor can only call the four small
-- functions that write (beat, rate, send_message, forget_me) and read the average stars; everything that reads other people's rows
-- asks is_admin() first, inside Postgres, so hiding a page in the browser is never what protects it.
-- A visitor is a random number made by their browser (vid): no name, no address, no IP is kept.

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
create table if not exists public.visits (
  day     date    not null,
  vid     uuid    not null,
  user_id uuid    references auth.users (id) on delete cascade,
  seconds integer not null default 0 check (seconds between 0 and 86400),
  primary key (day, vid)
);
create index if not exists visits_user on public.visits (user_id) where user_id is not null;
create index if not exists visits_vid on public.visits (vid);
-- one row per visitor and course: how many lessons they finished, and the last one they opened
create table if not exists public.reach (
  vid      uuid        not null,
  tab      text        not null check (tab ~ '^[a-z0-9]{2,12}$'),
  user_id  uuid        references auth.users (id) on delete cascade,
  done     integer     not null default 0 check (done between 0 and 5000),
  total    integer     not null check (total between 1 and 5000),
  last_cmd text        check (char_length(last_cmd) <= 200),
  first_at timestamptz not null default now(),
  last_at  timestamptz not null default now(),
  primary key (vid, tab)
);
create index if not exists reach_tab on public.reach (tab);
create index if not exists reach_user on public.reach (user_id) where user_id is not null;
create table if not exists public.ratings (
  vid     uuid        not null,
  tab     text        not null check (tab ~ '^[a-z0-9]{2,12}$'),
  user_id uuid        references auth.users (id) on delete cascade,
  stars   smallint    not null check (stars between 1 and 5),
  note    text        check (char_length(note) <= 1000),
  at      timestamptz not null default now(),
  primary key (vid, tab)
);
create index if not exists ratings_user on public.ratings (user_id) where user_id is not null;
create index if not exists ratings_at on public.ratings (at);
create table if not exists public.messages (
  id      bigint      generated always as identity primary key,
  vid     uuid        not null,
  user_id uuid        references auth.users (id) on delete cascade,
  kind    text        not null check (kind in ('fix', 'idea', 'course', 'other')),
  tab     text        check (tab ~ '^[a-z0-9]{2,12}$'),
  cmd     text        check (char_length(cmd) <= 200),
  body    text        not null check (char_length(body) between 3 and 2000),
  contact text        check (char_length(contact) <= 200),
  status  text        not null default 'new' check (status in ('new', 'doing', 'done')),
  at      timestamptz not null default now()
);
create index if not exists messages_at on public.messages (at);
create index if not exists messages_user on public.messages (user_id) where user_id is not null;

alter table public.admins   enable row level security;
alter table public.visits   enable row level security;
alter table public.reach    enable row level security;
alter table public.ratings  enable row level security;
alter table public.messages enable row level security;
revoke all on table public.admins, public.visits, public.reach, public.ratings, public.messages from public, anon, authenticated;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()))
$$;

-- the day as the owner counts it
create or replace function public.site_day() returns date
language sql stable set search_path = '' as $$ select (now() at time zone 'Africa/Cairo')::date $$;

/* ---------- what a visitor may write ---------- */
-- once when the site opens, then once a minute while it is on the screen
create or replace function public.beat(p_vid uuid, p_sec integer default 0, p_tab text default null, p_done integer default null, p_total integer default null, p_cmd text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare d date := public.site_day(); s integer := least(greatest(coalesce(p_sec, 0), 0), 90);
begin
  if p_vid is null then return; end if;
  update public.visits v set seconds = least(v.seconds + s, 57600), user_id = coalesce(auth.uid(), v.user_id) where v.day = d and v.vid = p_vid;
  if not found then
    -- a full day (someone calling this in a loop) stops counting new visitors, and nothing else breaks
    if (select count(*) from public.visits v where v.day = d) >= 20000 then return; end if;
    insert into public.visits (day, vid, user_id, seconds) values (d, p_vid, auth.uid(), s) on conflict do nothing;
  end if;
  if p_tab ~ '^[a-z0-9]{2,12}$' and p_total between 1 and 5000 and p_done between 0 and p_total then
    if not exists (select 1 from public.reach r where r.vid = p_vid and r.tab = p_tab)
       and (select count(*) from public.reach r where r.vid = p_vid) >= 100 then return; end if;
    insert into public.reach as r (vid, tab, user_id, done, total, last_cmd) values (p_vid, p_tab, auth.uid(), p_done, p_total, left(p_cmd, 200))
    on conflict (vid, tab) do update set done = excluded.done, total = excluded.total, last_cmd = coalesce(excluded.last_cmd, r.last_cmd),
      user_id = coalesce(excluded.user_id, r.user_id), last_at = now();
  end if;
end $$;

-- one rating per visitor and course; sending again changes it
create or replace function public.rate(p_vid uuid, p_tab text, p_stars integer, p_note text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_vid is null then raise exception 'no visitor' using errcode = '22023'; end if;
  if not exists (select 1 from public.ratings r where r.vid = p_vid and r.tab = p_tab)
     and (select count(*) from public.ratings r where r.at > now() - interval '1 day') >= 500 then
    raise exception 'too many today' using errcode = '54000';
  end if;
  insert into public.ratings as r (vid, tab, user_id, stars, note) values (p_vid, p_tab, auth.uid(), p_stars, nullif(left(btrim(p_note), 1000), ''))
  on conflict (vid, tab) do update set stars = excluded.stars, note = excluded.note, user_id = coalesce(excluded.user_id, r.user_id), at = now();
end $$;

create or replace function public.send_message(p_vid uuid, p_kind text, p_body text, p_tab text default null, p_cmd text default null, p_contact text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_vid is null then raise exception 'no visitor' using errcode = '22023'; end if;
  if (select count(*) from public.messages m where m.vid = p_vid and m.at > now() - interval '1 day') >= 10
     or (select count(*) from public.messages m where m.at > now() - interval '1 day') >= 300 then
    raise exception 'too many today' using errcode = '54000';
  end if;
  insert into public.messages (vid, user_id, kind, tab, cmd, body, contact)
  values (p_vid, auth.uid(), p_kind, p_tab, p_cmd, btrim(p_body), nullif(btrim(p_contact), ''));
end $$;

-- «امسح بياناتي»: this browser's rows; for a signed-in reader the account too (progress and the rest go with it)
create or replace function public.forget_me(p_vid uuid default null, p_account boolean default false)
returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  delete from public.visits   where vid = p_vid;
  delete from public.reach    where vid = p_vid;
  delete from public.ratings  where vid = p_vid;
  delete from public.messages where vid = p_vid;
  if p_account and u is not null then delete from auth.users where id = u; end if;
end $$;

-- the stars a course page shows: only a course at least five people rated
create or replace function public.course_stars() returns table (tab text, stars numeric, n bigint)
language sql stable security definer set search_path = '' as $$
  select r.tab, round(avg(r.stars), 1), count(*) from public.ratings r group by r.tab having count(*) >= 5
$$;

/* ---------- what the owner reads ---------- */
create or replace function public.admin_overview() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare d date := public.site_day(); r jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  select jsonb_build_object(
    'day', d,
    'today',   (select count(*) from public.visits where day = d),
    'week',    (select count(distinct vid) from public.visits where day > d - 7),
    'month',   (select count(distinct vid) from public.visits where day > d - 30),
    'all',     (select count(distinct vid) from public.visits),
    'back',    (select count(*) from (select vid from public.visits where day > d - 30 group by vid having count(*) > 1) b),
    'members', (select count(*) from auth.users),
    'hours',   (select round(coalesce(sum(seconds), 0) / 3600.0, 1) from public.visits where day > d - 30),
    'new_messages', (select count(*) from public.messages where status = 'new'),
    'stars',   (select jsonb_build_object('avg', round(avg(stars), 1), 'n', count(*)) from public.ratings),
    'days',    (select jsonb_agg(jsonb_build_object('d', g.g, 'n', coalesce(v.n, 0), 'm', coalesce(v.m, 0)) order by g.g)
                from (select (d - i) as g from generate_series(0, 29) i) g
                left join (select day, count(*) n, round(sum(seconds) / 60.0) m from public.visits where day > d - 30 group by day) v on v.day = g.g),
    'courses', (select coalesce(jsonb_agg(to_jsonb(c) order by c.started desc, c.tab), '[]'::jsonb) from (
                 select x.tab, count(*) as started, count(*) filter (where x.done > 0) as one,
                   count(*) filter (where x.done * 4 >= x.total) as q1, count(*) filter (where x.done * 2 >= x.total) as half,
                   count(*) filter (where x.done >= x.total) as full, count(*) filter (where x.last_at > now() - interval '7 days') as active
                 from public.reach x group by x.tab) c),
    'rated',   (select coalesce(jsonb_object_agg(q.tab, jsonb_build_object('avg', q.a, 'n', q.n)), '{}'::jsonb)
                from (select tab, round(avg(stars), 1) a, count(*) n from public.ratings group by tab) q)
  ) into r;
  return r;
end $$;

-- where people stop in a course: not finished, and nothing for a week
create or replace function public.admin_stops(p_tab text) returns table (cmd text, n bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select r.last_cmd, count(*) from public.reach r
    where r.tab = p_tab and r.done < r.total and r.last_cmd is not null and r.last_at < now() - interval '7 days'
    group by r.last_cmd order by count(*) desc, r.last_cmd limit 15;
end $$;

create or replace function public.admin_messages(p_status text default null) returns table (id bigint, kind text, tab text, cmd text, body text, contact text, status text, at timestamptz, who text)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select m.id, m.kind, m.tab, m.cmd, m.body, m.contact, m.status, m.at,
      coalesce(u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', u.email::text)
    from public.messages m left join auth.users u on u.id = m.user_id
    where p_status is null or m.status = p_status order by m.at desc limit 300;
end $$;

create or replace function public.admin_message_set(p_id bigint, p_status text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if p_status = 'gone' then delete from public.messages where id = p_id;
  else update public.messages set status = p_status where id = p_id; end if;
end $$;

create or replace function public.admin_ratings() returns table (tab text, stars smallint, note text, at timestamptz, who text)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select r.tab, r.stars, r.note, r.at, coalesce(u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', u.email::text)
    from public.ratings r left join auth.users u on u.id = r.user_id order by (r.note is null), r.at desc limit 300;
end $$;

create or replace function public.admin_members() returns table (name text, email text, joined timestamptz, seen date, seconds bigint, lessons bigint, courses jsonb)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select coalesce(u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name'), u.email::text, u.created_at,
      (select max(v.day) from public.visits v where v.user_id = u.id),
      (select coalesce(sum(v.seconds), 0)::bigint from public.visits v where v.user_id = u.id),
      (select count(*) from public.progress p where p.user_id = u.id and p.k like 'done:%' and p.v = '1'),
      (select jsonb_object_agg(q.tab, q.n) from (select split_part(p.k, ':', 2) as tab, count(*) as n from public.progress p
        where p.user_id = u.id and p.k like 'done:%' and p.v = '1' group by 1) q)
    from auth.users u order by u.created_at desc limit 500;
end $$;

/* ---------- who may call what ---------- */
-- a new function can be called by everyone until this is said
revoke execute on function public.is_admin(), public.site_day(), public.beat(uuid, integer, text, integer, integer, text), public.rate(uuid, text, integer, text),
  public.send_message(uuid, text, text, text, text, text), public.forget_me(uuid, boolean), public.course_stars(), public.admin_overview(), public.admin_stops(text),
  public.admin_messages(text), public.admin_message_set(bigint, text), public.admin_ratings(), public.admin_members() from public, anon, authenticated;
grant execute on function public.beat(uuid, integer, text, integer, integer, text), public.rate(uuid, text, integer, text),
  public.send_message(uuid, text, text, text, text, text), public.forget_me(uuid, boolean), public.course_stars() to anon, authenticated;
grant execute on function public.is_admin(), public.admin_overview(), public.admin_stops(text), public.admin_messages(text),
  public.admin_message_set(bigint, text), public.admin_ratings(), public.admin_members() to authenticated;

-- the last step, once, after your own first sign-in with Google (put your address in place of the one here, and keep it out of the repo):
--   insert into public.admins select id from auth.users where email = 'owner@example.com';
notify pgrst, 'reload schema';
