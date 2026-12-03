-- Tunas Routine: online save (optional)
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.
-- It is safe to run again: it only creates what is missing and refreshes the rules.
-- Setup guide: docs/online-save.md

-- 1. One row per player. It holds the same backup the app makes with Download backup.
create table if not exists public.saves (
  user_id    uuid        primary key references auth.users (id) on delete cascade,
  data       jsonb       not null,
  updated_at timestamptz not null default now(),
  -- A phone can only hold about 5 MB, so a bigger save is a mistake or abuse.
  constraint saves_data_size check (octet_length(data::text) <= 5000000)
);

-- 2. Keep updated_at honest: the server sets it on every change.
create or replace function public.saves_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists saves_touch on public.saves;
create trigger saves_touch
  before insert or update on public.saves
  for each row execute function public.saves_touch();

-- 3. Row Level Security: each signed-in player can only see and change their own row.
--    Nobody who is signed out can read or write anything.
alter table public.saves enable row level security;

revoke all on table public.saves from anon;
grant select, insert, update, delete on table public.saves to authenticated;

drop policy if exists "Players read their own save"   on public.saves;
drop policy if exists "Players add their own save"    on public.saves;
drop policy if exists "Players change their own save" on public.saves;
drop policy if exists "Players delete their own save" on public.saves;

create policy "Players read their own save" on public.saves
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Players add their own save" on public.saves
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Players change their own save" on public.saves
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Players delete their own save" on public.saves
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 4. "Delete my online data and account" in the app calls this.
--    It removes only the signed-in player's own account; their save row goes with it (on delete cascade).
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
