-- THE HOUSE OF FLORA — RLS
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_sizes enable row level security;
alter table public.product_colors enable row level security;
alter table public.banners enable row level security;
alter table public.offers enable row level security;
alter table public.gallery enable row level security;
alter table public.shop_settings enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "public read active categories" on public.categories;
create policy "public read active categories"
  on public.categories for select
  using (is_active = true or public.is_admin());

drop policy if exists "admin write categories" on public.categories;
create policy "admin write categories"
  on public.categories for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read available products" on public.products;
create policy "public read available products"
  on public.products for select
  using (is_available = true or public.is_admin());

drop policy if exists "admin write products" on public.products;
create policy "admin write products"
  on public.products for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read product images" on public.product_images;
create policy "public read product images"
  on public.product_images for select
  using (true);

drop policy if exists "admin write product images" on public.product_images;
create policy "admin write product images"
  on public.product_images for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read product sizes" on public.product_sizes;
create policy "public read product sizes"
  on public.product_sizes for select
  using (true);

drop policy if exists "admin write product sizes" on public.product_sizes;
create policy "admin write product sizes"
  on public.product_sizes for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read product colors" on public.product_colors;
create policy "public read product colors"
  on public.product_colors for select
  using (true);

drop policy if exists "admin write product colors" on public.product_colors;
create policy "admin write product colors"
  on public.product_colors for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read active banners" on public.banners;
create policy "public read active banners"
  on public.banners for select
  using (is_active = true or public.is_admin());

drop policy if exists "admin write banners" on public.banners;
create policy "admin write banners"
  on public.banners for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read active offers" on public.offers;
create policy "public read active offers"
  on public.offers for select
  using (
    (is_active = true and (start_date is null or start_date <= current_date) and (end_date is null or end_date >= current_date))
    or public.is_admin()
  );

drop policy if exists "admin write offers" on public.offers;
create policy "admin write offers"
  on public.offers for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read active gallery" on public.gallery;
create policy "public read active gallery"
  on public.gallery for select
  using (is_active = true or public.is_admin());

drop policy if exists "admin write gallery" on public.gallery;
create policy "admin write gallery"
  on public.gallery for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "public read shop settings" on public.shop_settings;
create policy "public read shop settings"
  on public.shop_settings for select
  using (true);

drop policy if exists "admin write shop settings" on public.shop_settings;
create policy "admin write shop settings"
  on public.shop_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admin read admin users" on public.admin_users;
create policy "admin read admin users"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());
