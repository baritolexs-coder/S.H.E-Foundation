-- S.H.E Empowered. Run the whole file in the SQL Editor of a NEW Supabase project. Safe to run again.
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  reference text not null unique,
  form text not null check (form in ('volunteer','partner','propose','donate','contact','newsletter','rsvp')),
  email text,
  status text not null default 'Pending' check (status in ('Pending','Reviewing','Shortlisted','Approved','Declined')),
  data jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists public.staff (
  user_id uuid primary key references auth.users on delete cascade,
  email text not null,
  name text,
  role text not null check (role in ('founder','executive','projects','volunteers','communications','finance'))
);
create table if not exists public.notes (
  id bigint generated always as identity primary key,
  submission_id bigint not null references public.submissions on delete cascade,
  body text not null check (length(body) between 1 and 2000),
  author text not null default (auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
create table if not exists public.tasks (
  id bigint generated always as identity primary key,
  title text not null check (length(title) between 1 and 300),
  assignee uuid not null references public.staff on delete cascade,
  due date,
  done boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.activity (
  id bigint generated always as identity primary key,
  actor text,
  action text not null,
  created_at timestamptz not null default now()
);

create or replace function public.my_role() returns text language sql stable security definer set search_path = public as
$$ select role from staff where user_id = auth.uid() $$;

-- Which forms each role may open.
create or replace function public.can_see(f text) returns boolean language sql stable security definer set search_path = public as
$$ select coalesce(case public.my_role()
     when 'founder' then true
     when 'executive' then true
     when 'projects' then f in ('propose','partner','rsvp')
     when 'volunteers' then f in ('volunteer','rsvp')
     when 'communications' then f in ('contact','newsletter','rsvp')
     when 'finance' then f = 'donate'
   end, false) $$;

-- What a signed-in volunteer can see about her own applications (never team notes).
create or replace function public.my_applications()
returns table (reference text, form text, status text, created_at timestamptz)
language sql stable security definer set search_path = public as
$$ select s.reference, s.form, s.status, s.created_at from submissions s
   join auth.users u on u.id = auth.uid() and u.email_confirmed_at is not null and lower(u.email) = lower(s.email)
   where s.form <> 'newsletter' order by s.created_at desc $$;

create or replace function public.user_id_by_email(e text) returns uuid language sql security definer set search_path = public as
$$ select id from auth.users where lower(email) = lower(e) limit 1 $$;

create or replace function public.log_change() returns trigger language plpgsql security definer set search_path = public as
$$ begin
  if tg_table_name = 'submissions' then
    if new.status is distinct from old.status then
      insert into activity (actor, action) values (auth.jwt() ->> 'email', new.reference || ': ' || old.status || ' → ' || new.status);
    end if;
  elsif tg_op = 'DELETE' then
    insert into activity (actor, action) values (auth.jwt() ->> 'email', 'Removed ' || old.email || ' from the team');
  else
    insert into activity (actor, action) values (auth.jwt() ->> 'email', new.email || ' set as ' || new.role);
  end if;
  return coalesce(new, old);
end $$;
drop trigger if exists log_status on public.submissions;
create trigger log_status after update on public.submissions for each row execute function public.log_change();
drop trigger if exists log_staff on public.staff;
create trigger log_staff after insert or update or delete on public.staff for each row execute function public.log_change();

alter table public.submissions enable row level security;
alter table public.staff enable row level security;
alter table public.notes enable row level security;
alter table public.tasks enable row level security;
alter table public.activity enable row level security;

revoke all on public.submissions, public.staff, public.notes, public.tasks, public.activity from anon, authenticated;
grant select, update (status) on public.submissions to authenticated;
grant select on public.staff, public.activity to authenticated;
grant select, insert on public.notes to authenticated;
grant select, insert, update (done), delete on public.tasks to authenticated;
grant all on public.submissions, public.staff, public.notes, public.tasks, public.activity to service_role;

revoke execute on function public.my_role(), public.can_see(text), public.my_applications(), public.user_id_by_email(text) from public, anon, authenticated;
grant execute on function public.my_role(), public.can_see(text), public.my_applications() to authenticated, service_role;
grant execute on function public.user_id_by_email(text) to service_role;

drop policy if exists sub_read on public.submissions;
create policy sub_read on public.submissions for select to authenticated using (public.can_see(form));
drop policy if exists sub_status on public.submissions;
create policy sub_status on public.submissions for update to authenticated using (public.can_see(form)) with check (public.can_see(form));
drop policy if exists staff_read on public.staff;
create policy staff_read on public.staff for select to authenticated using (public.my_role() is not null);
drop policy if exists notes_read on public.notes;
create policy notes_read on public.notes for select to authenticated using (exists (select 1 from public.submissions s where s.id = submission_id));
drop policy if exists notes_add on public.notes;
create policy notes_add on public.notes for insert to authenticated with check (author = auth.jwt() ->> 'email' and exists (select 1 from public.submissions s where s.id = submission_id));
drop policy if exists task_rw on public.tasks;
create policy task_rw on public.tasks for all to authenticated
  using (public.my_role() is not null and (assignee = auth.uid() or public.my_role() in ('founder','executive')))
  with check (public.my_role() is not null and (assignee = auth.uid() or public.my_role() in ('founder','executive')));
drop policy if exists activity_read on public.activity;
create policy activity_read on public.activity for select to authenticated using (public.my_role() in ('founder','executive'));

-- Website pictures: anyone can view them; only the founder and communications can change them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-photos', 'site-photos', true, 5242880, array['image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists site_photos_read on storage.objects;
create policy site_photos_read on storage.objects for select to authenticated
  using (bucket_id = 'site-photos' and public.my_role() in ('founder','communications'));
drop policy if exists site_photos_add on storage.objects;
create policy site_photos_add on storage.objects for insert to authenticated
  with check (bucket_id = 'site-photos' and public.my_role() in ('founder','communications'));
drop policy if exists site_photos_change on storage.objects;
create policy site_photos_change on storage.objects for update to authenticated
  using (bucket_id = 'site-photos' and public.my_role() in ('founder','communications'))
  with check (bucket_id = 'site-photos' and public.my_role() in ('founder','communications'));
drop policy if exists site_photos_remove on storage.objects;
create policy site_photos_remove on storage.objects for delete to authenticated
  using (bucket_id = 'site-photos' and public.my_role() in ('founder','communications'));

-- Outreach sign-ups (also upgrades a database made with an earlier version).
alter table public.submissions drop constraint if exists submissions_form_check;
alter table public.submissions add constraint submissions_form_check check (form in ('volunteer','partner','propose','donate','contact','newsletter','rsvp'));

-- Gifts and events, edited from the team dashboard. The website shows only active / published ones.
create table if not exists public.gifts (
  id bigint generated always as identity primary key,
  title text not null check (length(title) between 1 and 120),
  description text not null default '' check (length(description) <= 600),
  amount integer not null check (amount between 1 and 100000000),
  active boolean not null default true,
  position integer not null default 0
);
create table if not exists public.events (
  id bigint generated always as identity primary key,
  title text not null check (length(title) between 1 and 120),
  starts date,
  place text not null default '' check (length(place) <= 200),
  details text not null default '' check (length(details) <= 1500),
  published boolean not null default false
);
alter table public.gifts enable row level security;
alter table public.events enable row level security;
revoke all on public.gifts, public.events from anon, authenticated;
grant select, insert, update, delete on public.gifts, public.events to authenticated;
grant all on public.gifts, public.events to service_role;
drop policy if exists gifts_read on public.gifts;
create policy gifts_read on public.gifts for select to authenticated using (public.my_role() is not null);
drop policy if exists gifts_write on public.gifts;
create policy gifts_write on public.gifts for all to authenticated
  using (public.my_role() in ('founder','finance','communications')) with check (public.my_role() in ('founder','finance','communications'));
drop policy if exists events_read on public.events;
create policy events_read on public.events for select to authenticated using (public.my_role() is not null);
drop policy if exists events_write on public.events;
create policy events_write on public.events for all to authenticated
  using (public.my_role() in ('founder','communications','projects')) with check (public.my_role() in ('founder','communications','projects'));

-- Price changes are written to the activity log.
create or replace function public.log_gift() returns trigger language plpgsql security definer set search_path = public as
$$ begin
  if tg_op = 'INSERT' then insert into activity (actor, action) values (auth.jwt() ->> 'email', 'Added gift "' || new.title || '" at ₦' || new.amount);
  elsif tg_op = 'DELETE' then insert into activity (actor, action) values (auth.jwt() ->> 'email', 'Deleted gift "' || old.title || '"');
  elsif new.amount is distinct from old.amount then insert into activity (actor, action) values (auth.jwt() ->> 'email', 'Gift "' || new.title || '": ₦' || old.amount || ' → ₦' || new.amount);
  end if;
  return coalesce(new, old);
end $$;
drop trigger if exists log_gift on public.gifts;
create trigger log_gift after insert or update or delete on public.gifts for each row execute function public.log_gift();

-- Contact details edited from the team dashboard. Safe to run again.
create table if not exists public.contacts (
  id integer primary key default 1 check (id = 1),
  email text not null default '' check (email = '' or email ~ '^[^ @]+@[^ @]+\.[^ @]+$'),
  whatsapp text not null default '' check (whatsapp ~ '^[0-9]{0,15}$'),
  instagram text not null default '' check (instagram = '' or instagram like 'https://%'),
  linkedin text not null default '' check (linkedin = '' or linkedin like 'https://%'),
  x text not null default '' check (x = '' or x like 'https://%'),
  tiktok text not null default '' check (tiktok = '' or tiktok like 'https://%')
);
insert into public.contacts (id) values (1) on conflict (id) do nothing;
alter table public.contacts enable row level security;
revoke all on public.contacts from anon, authenticated;
grant select, update on public.contacts to authenticated;
grant all on public.contacts to service_role;
drop policy if exists contacts_read on public.contacts;
create policy contacts_read on public.contacts for select to authenticated using (public.my_role() is not null);
drop policy if exists contacts_write on public.contacts;
create policy contacts_write on public.contacts for update to authenticated
  using (public.my_role() in ('founder','communications')) with check (public.my_role() in ('founder','communications'));
