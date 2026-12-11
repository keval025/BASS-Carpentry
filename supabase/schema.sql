create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text,
  project_type text,
  budget text,
  message text not null
);
alter table public.contact_submissions enable row level security;
create policy "Anyone can submit the contact form"
  on public.contact_submissions for insert
  to anon with check (true);
-- No select/update/delete policies: the public cannot read submissions.
