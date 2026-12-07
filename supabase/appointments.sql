-- Run once per salon project: Supabase dashboard -> SQL Editor -> New query -> paste -> Run.
-- Creates the table the "Book Appointment" form writes to.

create table if not exists public.appointments (
  id                bigint generated always as identity primary key,
  created_at        timestamptz not null default now(),
  name              text not null check (char_length(name) between 2 and 100),
  phone             text not null check (char_length(phone) between 7 and 30),
  service           text not null check (char_length(service) between 2 and 120),
  appointment_date  date not null,
  appointment_time  time not null,
  status            text not null default 'requested'
                    check (status in ('requested', 'confirmed', 'completed', 'cancelled', 'no_show')),
  notes             text
);

create index if not exists appointments_date_time_idx
  on public.appointments (appointment_date, appointment_time);

-- Security: website visitors can only INSERT new requests (always with status
-- 'requested', no staff notes, and not in the past). Nobody can read, change or
-- delete bookings through the public key; staff manage them in the Supabase dashboard.
alter table public.appointments enable row level security;

drop policy if exists "Anyone can request an appointment" on public.appointments;
create policy "Anyone can request an appointment"
  on public.appointments
  for insert
  to anon
  with check (
    status = 'requested'
    and notes is null
    and appointment_date >= (now() at time zone 'Asia/Karachi')::date
    and appointment_date <= (now() at time zone 'Asia/Karachi')::date + 60
  );
