-- Run this in your Supabase SQL Editor (project: dbhljxkyquelnvqojqhv)
-- to enable persistent cloud storage & auth-protected Admin updates.

create table if not exists public.client_works (
  id text primary key,
  client_name text not null,
  title text not null,
  category text not null default 'Web & UI/UX',
  services text[] not null default '{}',
  summary text not null default '',
  website_url text,
  linkedin_url text,
  cover_image text,
  grid_span integer not null default 6,
  sort_order integer not null default 0,
  show_on_home boolean not null default true,
  is_published boolean not null default true,
  blocks jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.client_works enable row level security;

create policy "Public can read published client works"
  on public.client_works
  for select
  using (is_published = true);

create policy "Authenticated admins can manage all client works"
  on public.client_works
  for all
  to authenticated
  using (true)
  with check (true);

insert into storage.buckets (id, name, public)
values ('client-media', 'client-media', true)
on conflict (id) do nothing;

create policy "Public read access for client-media"
  on storage.objects
  for select
  using (bucket_id = 'client-media');

create policy "Authenticated users can upload client-media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'client-media');
