-- Create table for storing CGPA calculation records
create table if not exists cgpa_records (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  total_credits numeric not null,
  current_cgpa numeric not null,
  new_cgpa numeric not null,
  subjects jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table cgpa_records enable row level security;

-- Allow anyone to insert records (no auth required for this simple app)
create policy "Anyone can insert cgpa_records" on cgpa_records
  for insert with check (true);

-- Allow anyone to read records
create policy "Anyone can read cgpa_records" on cgpa_records
  for select using (true);
