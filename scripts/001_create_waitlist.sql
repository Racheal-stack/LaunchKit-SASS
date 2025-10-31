-- Create the waitlist table to store email signups
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable row level security
alter table public.waitlist enable row level security;

-- Policy to allow anyone to insert emails (public signup)
create policy "allow_public_insert" on public.waitlist
  for insert with check (true);

-- Policy to allow public to read (for admin with token verification)
create policy "allow_public_select" on public.waitlist
  for select using (true);
