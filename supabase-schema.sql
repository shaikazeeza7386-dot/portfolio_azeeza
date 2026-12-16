-- Supabase PostgreSQL schema for Azeeza Shaik Portfolio Contact Database
-- Run this SQL in your Supabase Dashboard -> SQL Editor

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default 'Portfolio Inquiry',
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Allow portfolio visitors to submit new messages safely
create policy "Allow anonymous inserts"
on public.contact_messages
for insert
to anon
with check (true);
