-- THE HOUSE OF FLORA — storage buckets and policies
insert into storage.buckets (id, name, public)
values
  ('products', 'products', true),
  ('gallery', 'gallery', true),
  ('banners', 'banners', true),
  ('branding', 'branding', true)
on conflict (id) do update set public = true;

drop policy if exists "public read flora images" on storage.objects;
create policy "public read flora images"
  on storage.objects for select
  using (bucket_id in ('products', 'gallery', 'banners', 'branding'));

drop policy if exists "admin upload flora images" on storage.objects;
create policy "admin upload flora images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('products', 'gallery', 'banners', 'branding')
    and public.is_admin()
  );

drop policy if exists "admin update flora images" on storage.objects;
create policy "admin update flora images"
  on storage.objects for update
  to authenticated
  using (
    bucket_id in ('products', 'gallery', 'banners', 'branding')
    and public.is_admin()
  );

drop policy if exists "admin delete flora images" on storage.objects;
create policy "admin delete flora images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id in ('products', 'gallery', 'banners', 'branding')
    and public.is_admin()
  );
