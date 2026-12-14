-- Progress of signed-in readers: the same keys the page keeps in localStorage (done:…, lp:…, srs:…), one row per key.
-- Run once in the project's SQL Editor. Safe to run again (every statement checks first).
-- Who can do what: a signed-in reader reads and writes only their own rows (RLS); a visitor who isn't signed in
-- (role anon) can't reach the table at all. Anyone can sign up, so every value has a size limit and every reader a row limit.

create table if not exists public.progress (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  k          text        not null check (char_length(k) between 1 and 200),
  v          text        not null check (char_length(v) <= 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, k)
);

alter table public.progress enable row level security;

-- the Data API only reaches a table a role has a grant on; anon gets nothing
revoke all on table public.progress from anon;
grant select, insert, update, delete on table public.progress to authenticated;

drop policy if exists "progress: read own"   on public.progress;
drop policy if exists "progress: add own"    on public.progress;
drop policy if exists "progress: change own" on public.progress;
drop policy if exists "progress: delete own" on public.progress;
create policy "progress: read own"   on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "progress: add own"    on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "progress: change own" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "progress: delete own" on public.progress for delete to authenticated using ((select auth.uid()) = user_id);

-- at most 20000 keys per reader (the whole site has about 5000 lessons; a full run of every course stays far below it)
create or replace function public.progress_row_limit() returns trigger
language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.progress where user_id = new.user_id) >= 20000 then
    raise exception 'progress: row limit reached' using errcode = '54000';
  end if;
  return new;
end $$;
drop trigger if exists progress_row_limit on public.progress;
create trigger progress_row_limit before insert on public.progress for each row execute function public.progress_row_limit();

-- updated_at always set by the server, so a wrong clock on a phone can't win a merge
create or replace function public.progress_touch() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists progress_touch on public.progress;
create trigger progress_touch before insert or update on public.progress for each row execute function public.progress_touch();
