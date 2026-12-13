create table if not exists public.photo_submissions (
  id uuid primary key default gen_random_uuid(),
  object_path text not null unique,
  display_name text not null default '',
  caption text not null default '',
  status text not null default 'uploading'
    check (status in ('uploading', 'pending', 'approved', 'rejected')),
  upload_token_hash text,
  approved_path text,
  created_at timestamptz not null default now()
);

alter table public.photo_submissions enable row level security;
grant select, update on public.photo_submissions to authenticated;
grant all on public.photo_submissions to service_role;

drop policy if exists "Admins can review guest photo submissions" on public.photo_submissions;
create policy "Admins can review guest photo submissions"
  on public.photo_submissions
  for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'::public.app_role))
  with check (public.has_role(auth.uid(), 'admin'::public.app_role));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'wedding-photo-submissions',
  'wedding-photo-submissions',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = false,
  file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "Admins can manage guest photo submissions" on storage.objects;
create policy "Admins can manage guest photo submissions"
  on storage.objects
  for all
  to authenticated
  using (
    bucket_id = 'wedding-photo-submissions'
    and public.has_role(auth.uid(), 'admin'::public.app_role)
  )
  with check (
    bucket_id = 'wedding-photo-submissions'
    and public.has_role(auth.uid(), 'admin'::public.app_role)
  );
