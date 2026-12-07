-- Run once per client project: Supabase dashboard -> SQL Editor -> New query -> paste -> Run.
-- Creates the table the contact form writes to.

create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 100),
  phone       text not null check (char_length(phone) between 7 and 30),
  email       text check (email is null or char_length(email) <= 150),
  message     text not null check (char_length(message) between 5 and 2000),
  handled     boolean not null default false
);

-- Security: website visitors can only INSERT. Nobody can read messages
-- through the public key; you read them in the Supabase dashboard.
alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can send a contact message" on public.contact_messages;
create policy "Anyone can send a contact message"
  on public.contact_messages
  for insert
  to anon
  with check (true);
