-- Willow Vale Media: enquiries table for Supabase.
-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name)    between 1 and 200),
  email       text not null check (char_length(email)   between 3 and 320),
  business    text check (char_length(business) <= 200),
  package     text not null default 'Not sure yet'
              check (package in ('Sprout','Grove','Canopy','Not sure yet')),
  services    text check (char_length(services) <= 300),
  message     text check (char_length(message)  <= 5000),
  status      text not null default 'new'
);

-- Lock the table down: the public site may ONLY add rows, never read them.
alter table public.enquiries enable row level security;

drop policy if exists "Website can submit enquiries" on public.enquiries;
create policy "Website can submit enquiries"
  on public.enquiries for insert
  to anon
  with check (status = 'new');

revoke all on public.enquiries from anon, authenticated;
grant insert on public.enquiries to anon;

-- You read enquiries in Supabase: Table Editor > enquiries (the dashboard
-- uses an admin role, so it is not affected by these rules).
