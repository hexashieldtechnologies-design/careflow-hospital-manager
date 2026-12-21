-- Roles
create type public.app_role as enum ('super_admin','admin','doctor','nurse','receptionist','pharmacist','lab_tech','accountant','patient');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  email text,
  is_active boolean not null default true,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
grant select, insert, update, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles r
    join public.profiles p on p.id = r.user_id and p.is_active
    where r.user_id = auth.uid() and r.role in ('super_admin','admin')
  )
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles r
    join public.profiles p on p.id = r.user_id and p.is_active
    where r.user_id = auth.uid() and r.role <> 'patient'
  )
$$;

create or replace function public.can_register_patients()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles r
    join public.profiles p on p.id = r.user_id and p.is_active
    where r.user_id = auth.uid() and r.role in ('super_admin','admin','receptionist')
  )
$$;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.is_staff() from public, anon;
revoke execute on function public.can_register_patients() from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
grant execute on function public.is_admin() to authenticated, service_role;
grant execute on function public.is_staff() to authenticated, service_role;
grant execute on function public.can_register_patients() to authenticated, service_role;

create policy "Own profile, staff or admin can read profiles" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_staff()));
create policy "Admins add profiles" on public.profiles for insert to authenticated
  with check ((select public.is_admin()));
create policy "Admins edit profiles" on public.profiles for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete profiles" on public.profiles for delete to authenticated
  using ((select public.is_admin()));

create policy "Own roles or admin can read roles" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "Admins add roles" on public.user_roles for insert to authenticated
  with check ((select public.is_admin()));
create policy "Admins edit roles" on public.user_roles for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete roles" on public.user_roles for delete to authenticated
  using ((select public.is_admin()));

-- updated_at helper
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Patients
create table public.patients (
  id uuid primary key default gen_random_uuid(),
  uhid text unique,
  first_name text not null,
  last_name text not null,
  dob date not null,
  gender text not null check (gender in ('Male','Female','Other')),
  blood_group text check (blood_group in ('A+','A-','B+','B-','O+','O-','AB+','AB-')),
  mobile text not null unique,
  email text unique,
  address jsonb not null default '{}'::jsonb,
  emergency_contact jsonb not null default '{}'::jsonb,
  allergies text[] not null default '{}',
  chronic_conditions text[] not null default '{}',
  photo_url text,
  is_active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index patients_created_at_idx on public.patients (created_at desc);
create index patients_created_by_idx on public.patients (created_by);
create index patients_name_idx on public.patients (lower(first_name), lower(last_name));
grant select, insert on public.patients to authenticated;
grant all on public.patients to service_role;
alter table public.patients enable row level security;
create policy "Staff read patients" on public.patients for select to authenticated
  using ((select public.is_staff()));
create policy "Front desk and admins register patients" on public.patients for insert to authenticated
  with check ((select public.can_register_patients()));
create trigger patients_set_updated_at before update on public.patients
  for each row execute function public.set_updated_at();

-- UHID: HMS-YYYYMM-00001, numbered within each month
create or replace function public.assign_patient_uhid()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  prefix text := 'HMS-' || to_char(now(), 'YYYYMM') || '-';
  last_seq int;
begin
  if new.uhid is not null and new.uhid <> '' then
    return new;
  end if;
  perform pg_advisory_xact_lock(hashtext('patients_uhid'));
  select max(substring(uhid from length(prefix) + 1)::int) into last_seq
  from public.patients
  where uhid like prefix || '%' and substring(uhid from length(prefix) + 1) ~ '^[0-9]+$';
  new.uhid := prefix || lpad((coalesce(last_seq, 0) + 1)::text, 5, '0');
  return new;
end $$;
revoke execute on function public.assign_patient_uhid() from public, anon, authenticated;
create trigger patients_assign_uhid before insert on public.patients
  for each row execute function public.assign_patient_uhid();

-- Appointments
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  doctor_id uuid not null references public.profiles(id) on delete restrict,
  date timestamptz not null,
  time_slot text not null,
  type text not null default 'OPD' check (type in ('OPD','IPD','Emergency','Follow-up')),
  status text not null default 'Scheduled' check (status in ('Scheduled','Confirmed','Completed','Cancelled','No-Show')),
  notes text,
  department text not null,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index appointments_patient_id_idx on public.appointments (patient_id);
create index appointments_doctor_id_idx on public.appointments (doctor_id);
create index appointments_date_idx on public.appointments (date);

-- Beds
create table public.beds (
  id uuid primary key default gen_random_uuid(),
  ward text not null,
  room text not null,
  number text not null unique,
  status text not null default 'Available' check (status in ('Available','Occupied','Cleaning','Reserved')),
  patient_id uuid references public.patients(id) on delete set null,
  admitted_at timestamptz,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index beds_ward_idx on public.beds (ward, number);
create index beds_status_idx on public.beds (status);
create index beds_patient_id_idx on public.beds (patient_id);

-- Consultations
create table public.consultations (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id) on delete set null,
  patient_id uuid not null references public.patients(id) on delete cascade,
  doctor_id uuid not null references public.profiles(id) on delete restrict,
  subjective text not null default '',
  objective text not null default '',
  assessment text not null default '',
  plan text not null default '',
  diagnosis text,
  icd_code text,
  prescriptions jsonb not null default '[]'::jsonb,
  status text not null default 'Draft' check (status in ('Draft','Finalized')),
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index consultations_patient_id_idx on public.consultations (patient_id, created_at desc);
create index consultations_doctor_id_idx on public.consultations (doctor_id);
create index consultations_appointment_id_idx on public.consultations (appointment_id);

-- Invoices
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  invoice_number text unique,
  items jsonb not null default '[]'::jsonb,
  total numeric(12,2) not null,
  paid_amount numeric(12,2) not null default 0,
  status text not null default 'Pending' check (status in ('Paid','Partial','Pending','Overdue')),
  payment_method text,
  notes text,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index invoices_patient_id_idx on public.invoices (patient_id);
create index invoices_status_idx on public.invoices (status);
create index invoices_created_at_idx on public.invoices (created_at desc);

-- Invoice number: INV-YYYY-0001
create or replace function public.assign_invoice_number()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  n bigint;
begin
  if new.invoice_number is not null and new.invoice_number <> '' then
    return new;
  end if;
  perform pg_advisory_xact_lock(hashtext('invoices_number'));
  select count(*) into n from public.invoices;
  loop
    n := n + 1;
    new.invoice_number := 'INV-' || to_char(now(), 'YYYY') || '-' || lpad(n::text, 4, '0');
    exit when not exists (select 1 from public.invoices where invoice_number = new.invoice_number);
  end loop;
  return new;
end $$;
revoke execute on function public.assign_invoice_number() from public, anon, authenticated;
create trigger invoices_assign_number before insert on public.invoices
  for each row execute function public.assign_invoice_number();

-- Lab orders
create table public.lab_orders (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  doctor_id uuid not null references public.profiles(id) on delete restrict,
  tests text[] not null default '{}',
  priority text not null default 'Routine' check (priority in ('Routine','Urgent','STAT')),
  status text not null default 'Ordered' check (status in ('Ordered','Sample Collected','In Progress','Completed','Cancelled')),
  results text,
  notes text,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index lab_orders_patient_id_idx on public.lab_orders (patient_id);
create index lab_orders_doctor_id_idx on public.lab_orders (doctor_id);
create index lab_orders_status_idx on public.lab_orders (status, created_at desc);

-- Medicines
create table public.medicines (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  generic_name text,
  category text,
  batch text not null,
  expiry date not null,
  stock integer not null default 0,
  price numeric(12,2) not null,
  manufacturer text,
  reorder_level integer not null default 100,
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index medicines_name_idx on public.medicines (lower(name));

grant select, insert, update, delete on public.appointments, public.beds, public.consultations, public.invoices, public.lab_orders, public.medicines to authenticated;
grant all on public.appointments, public.beds, public.consultations, public.invoices, public.lab_orders, public.medicines to service_role;

alter table public.appointments enable row level security;
alter table public.beds enable row level security;
alter table public.consultations enable row level security;
alter table public.invoices enable row level security;
alter table public.lab_orders enable row level security;
alter table public.medicines enable row level security;

do $$
declare t text;
begin
  foreach t in array array['appointments','beds','consultations','invoices','lab_orders','medicines'] loop
    execute format('create policy "Staff read %1$s" on public.%1$I for select to authenticated using ((select public.is_staff()))', t);
    execute format('create policy "Staff add %1$s" on public.%1$I for insert to authenticated with check ((select public.is_staff()))', t);
    execute format('create policy "Staff edit %1$s" on public.%1$I for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()))', t);
    execute format('create policy "Staff delete %1$s" on public.%1$I for delete to authenticated using ((select public.is_staff()))', t);
    execute format('create trigger %1$s_set_updated_at before update on public.%1$I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;