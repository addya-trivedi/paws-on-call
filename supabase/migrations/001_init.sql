-- Paws on Call MVP schema (PostgreSQL / Supabase)
-- Run this in the Supabase SQL editor or via the Supabase CLI.
--
-- NOTE: The demo seed INSERTs at the bottom are meant for a fresh database.
--       Running them twice will duplicate the dummy vets/orgs rows.

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  animal_type text not null,
  description text,
  latitude double precision not null,
  longitude double precision not null,
  city text not null,
  pincode text,
  created_at timestamptz not null default now(),
  constraint reports_animal_type_check check (
    animal_type in ('Dog', 'Cat', 'Bird', 'Reptile', 'Wildlife', 'Cattle', 'Other')
  )
);

create table if not exists public.vets (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  clinic_name text not null,
  phone text not null,
  email text not null,
  address text not null,
  city text not null,
  pincode text not null,
  latitude double precision not null,
  longitude double precision not null,
  animal_types text[] not null,
  availability_note text,
  created_at timestamptz not null default now()
);

create table if not exists public.orgs (
  id uuid primary key default gen_random_uuid(),
  org_name text not null,
  contact_person text not null,
  phone text not null,
  email text not null,
  address text not null,
  city text not null,
  pincode text not null,
  latitude double precision not null,
  longitude double precision not null,
  animal_types text[] not null,
  description text,
  created_at timestamptz not null default now()
);

alter table public.reports enable row level security;
alter table public.vets enable row level security;
alter table public.orgs enable row level security;

create policy "reports_insert_anon" on public.reports for insert to anon with check (true);
create policy "reports_select_anon" on public.reports for select to anon using (true);

create policy "vets_insert_anon" on public.vets for insert to anon with check (true);
create policy "vets_select_anon" on public.vets for select to anon using (true);

create policy "orgs_insert_anon" on public.orgs for insert to anon with check (true);
create policy "orgs_select_anon" on public.orgs for select to anon using (true);

-- Seed: 3 vets + 2 orgs across Mumbai, Delhi, and Bengaluru (approximate coordinates)

insert into public.vets (
  full_name, clinic_name, phone, email, address, city, pincode, latitude, longitude, animal_types, availability_note
) values
(
  'Dr. Ananya Mehta',
  'Harbour Pet Clinic',
  '9812345678',
  'ananya.mehta@example.invalid',
  '12 Horniman Circle, Fort',
  'Mumbai',
  '400001',
  18.9432,
  72.8356,
  array['Dog','Cat','Bird']::text[],
  'Weekday evenings after 6pm; call first.'
),
(
  'Dr. Rohit Khanna',
  'Old Delhi Veterinary Services',
  '9876501234',
  'rohit.khanna@example.invalid',
  '45 Chandni Chowk Road, Old Delhi',
  'New Delhi',
  '110006',
  28.6619,
  77.2273,
  array['Dog','Cattle','Wildlife']::text[],
  null
),
(
  'Dr. Sanjana Iyer',
  'Koramangala Stray Care Clinic',
  '9900112233',
  'sanjana.iyer@example.invalid',
  '80 Feet Road, Koramangala 4th Block',
  'Bengaluru',
  '560095',
  12.9352,
  77.6245,
  array['Dog','Cat','Reptile','Other']::text[],
  'Sat & Sun mornings; emergencies by phone.'
);

insert into public.orgs (
  org_name, contact_person, phone, email, address, city, pincode, latitude, longitude, animal_types, description
) values
(
  'Mumbai Stray Relief',
  'Neha Patil',
  '9123456789',
  'contact@example.invalid',
  'Unit 3, Linking Road, Bandra West',
  'Mumbai',
  '400050',
  19.0896,
  72.8656,
  array['Dog','Cat','Bird']::text[],
  'Pickup help for injured dogs and cats in western suburbs.'
),
(
  'Bengaluru Wildlife Assist',
  'Karthik Rao',
  '9988776655',
  'hello@example.invalid',
  '14 MG Road, near Cubbon Park',
  'Bengaluru',
  '560001',
  12.9719,
  77.5937,
  array['Bird','Wildlife','Other']::text[],
  'Volunteer network for birds and urban wildlife.'
);
