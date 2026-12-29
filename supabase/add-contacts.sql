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
