-- Add mandatory address for vet/org registrations (run if 001_init.sql was already applied).

alter table public.vets add column if not exists address text;
alter table public.orgs add column if not exists address text;

update public.vets set address = 'Address not provided' where address is null;
update public.orgs set address = 'Address not provided' where address is null;

alter table public.vets alter column address set not null;
alter table public.orgs alter column address set not null;
