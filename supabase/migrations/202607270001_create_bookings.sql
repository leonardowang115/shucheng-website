create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique,
  idempotency_key uuid not null unique,
  duration_minutes integer not null check (duration_minutes in (15, 30)),
  slot_start timestamptz not null,
  slot_end timestamptz not null,
  timezone text not null default 'Asia/Shanghai',
  name text not null,
  phone text not null,
  email text not null,
  company text,
  status text not null default 'confirmed' check (status in ('confirmed','completed','no_answer','cancelled','spam','failed')),
  customer_email_status text not null default 'pending' check (customer_email_status in ('pending','sent','failed')),
  internal_email_status text not null default 'pending' check (internal_email_status in ('pending','sent','failed')),
  consent_at timestamptz not null,
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blocked_slots (
  slot_start timestamptz primary key,
  slot_end timestamptz not null,
  booking_id uuid unique references public.bookings(id) on delete cascade,
  reason text,
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;
alter table public.blocked_slots enable row level security;

create table if not exists public.booking_attempts (
  attempt_key text not null,
  attempted_at timestamptz not null default now()
);
create index if not exists booking_attempts_key_time_idx on public.booking_attempts(attempt_key, attempted_at);
alter table public.booking_attempts enable row level security;

create or replace function public.allow_booking_attempt(p_attempt_key text) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_count integer;
begin
  perform pg_advisory_xact_lock(hashtext(p_attempt_key));
  delete from public.booking_attempts where attempted_at < now() - interval '10 minutes';
  select count(*) into v_count from public.booking_attempts where attempt_key = p_attempt_key and attempted_at >= now() - interval '10 minutes';
  if v_count >= 5 then return false; end if;
  insert into public.booking_attempts(attempt_key) values (p_attempt_key);
  return true;
end $$;

create or replace function public.reserve_booking(
  p_idempotency_key uuid, p_reference_no text, p_duration_minutes integer,
  p_slot_start timestamptz, p_slot_end timestamptz, p_name text,
  p_phone text, p_email text, p_company text, p_source text
) returns table(id uuid, reference_no text, created boolean)
language plpgsql security definer set search_path = public as $$
declare v_booking public.bookings%rowtype;
begin
  select * into v_booking from public.bookings b where b.idempotency_key = p_idempotency_key;
  if found then return query select v_booking.id, v_booking.reference_no, false; return; end if;

  insert into public.blocked_slots(slot_start, slot_end)
    values (p_slot_start, p_slot_end)
    on conflict do nothing;
  if not found then raise exception using errcode = '23P01', message = 'slot_conflict'; end if;

  insert into public.bookings(reference_no,idempotency_key,duration_minutes,slot_start,slot_end,name,phone,email,company,consent_at,source)
    values(p_reference_no,p_idempotency_key,p_duration_minutes,p_slot_start,p_slot_end,p_name,p_phone,p_email,nullif(p_company,''),now(),p_source)
    returning * into v_booking;
  update public.blocked_slots set booking_id = v_booking.id where slot_start = p_slot_start;
  return query select v_booking.id, v_booking.reference_no, true;
end $$;

revoke all on function public.reserve_booking from public, anon, authenticated;
revoke all on function public.allow_booking_attempt from public, anon, authenticated;
