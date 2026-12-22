create table if not exists public.registrations (
  id bigint generated always as identity primary key,
  name text not null,
  phone text not null,
  screenshot text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Only the server (secret key) can read or write
alter table public.registrations enable row level security;
grant select, insert, update on public.registrations to service_role;

-- Private storage for the screenshots
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('screenshots', 'screenshots', false, 4000000,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
