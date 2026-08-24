-- THE HOUSE OF FLORA — demo seed
-- Placeholder imagery lives in /public/placeholders (original, non-copyrighted artwork).

insert into public.shop_settings (
  boutique_name, tagline, phone, whatsapp, instagram_url,
  address, city, state, pincode, google_maps_url, opening_hours, about_text, logo_url
)
select
  'THE HOUSE OF FLORA',
  'STYLE THAT BLOOMS',
  '+91 90000 00000',
  '+91 90000 00000',
  'https://instagram.com/thehouse.of.flora',
  'Near Canal Bridge, Champa Road',
  'Janjgir',
  'C.G.',
  '495668',
  'https://maps.google.com/?q=Near+Canal+Bridge+Champa+Road+Janjgir',
  'Mon – Sat, 11:00 AM – 8:00 PM' || E'\n' || 'Sunday by appointment',
  'THE HOUSE OF FLORA is a women''s fashion boutique in Janjgir, Chhattisgarh. We curate elegant Indian wear — sarees, anarkalis, lehengas, kurtis and party ensembles — for celebrations, everyday grace, and everything in between. Style that blooms, season after season.',
  '/placeholders/logo.svg'
where not exists (select 1 from public.shop_settings);

insert into public.categories (name, slug, description, image_url, is_active)
values
  ('Sarees', 'sarees', 'Draped silhouettes in silk and festive weaves.', '/placeholders/cat-sarees.svg', true),
  ('Dresses', 'dresses', 'Contemporary dresses for day and evening.', '/placeholders/cat-dresses.svg', true),
  ('Kurtis', 'kurtis', 'Refined kurtis for everyday elegance.', '/placeholders/cat-kurtis.svg', true),
  ('Lehengas', 'lehengas', 'Occasion lehengas with artisan detail.', '/placeholders/cat-lehengas.svg', true),
  ('Suits', 'suits', 'Embroidered suits and festive sets.', '/placeholders/cat-suits.svg', true),
  ('Party Wear', 'party-wear', 'Evening looks for celebrations.', '/placeholders/cat-party.svg', true),
  ('New Arrivals', 'new-arrivals', 'The latest from the boutique floor.', '/placeholders/cat-new.svg', true)
on conflict (slug) do nothing;

insert into public.banners (
  title, subtitle, description, image_url, button_text, button_link, is_active, display_order
)
select
  'THE HOUSE OF FLORA',
  'STYLE THAT BLOOMS',
  'Discover elegant styles curated specially for you.',
  '/placeholders/hero.svg',
  'EXPLORE COLLECTION',
  '/shop',
  true,
  1
where not exists (select 1 from public.banners);

insert into public.offers (
  title, description, image_url, discount_text, start_date, end_date, is_active
)
select
  'Festive Collection',
  'Celebrate the season in embroidered silhouettes and jewel tones.',
  '/placeholders/offer-festive.svg',
  'UP TO 30% OFF',
  current_date - 7,
  current_date + 60,
  true
where not exists (select 1 from public.offers);

insert into public.gallery (title, description, image_url, display_order, is_active)
select * from (
  values
    ('Boutique Floor', 'Warm woods and quiet luxury.', '/placeholders/gallery-01.svg', 1, true),
    ('Draped Silks', 'Sarees in forest and gold.', '/placeholders/gallery-02.svg', 2, true),
    ('Evening Atelier', 'Party wear under soft light.', '/placeholders/gallery-03.svg', 3, true),
    ('New Arrivals', 'This week on the rack.', '/placeholders/gallery-04.svg', 4, true),
    ('Store Interior', 'A calm space to choose.', '/placeholders/gallery-05.svg', 5, true),
    ('Floral Details', 'Embroidery that blooms.', '/placeholders/gallery-06.svg', 6, true)
) as g(title, description, image_url, display_order, is_active)
where not exists (select 1 from public.gallery);

with cats as (
  select id, slug from public.categories
),
seed_products as (
  insert into public.products (
    name, slug, description, price, offer_price, category_id,
    is_featured, is_new, is_offer, is_available
  )
  select * from (
    values
      (
        'Emerald Embroidered Anarkali',
        'emerald-embroidered-anarkali',
        'A flowing anarkali in deep emerald with gold threadwork. Crafted for festive evenings and family celebrations.',
        6490, 4990,
        (select id from cats where slug = 'party-wear'),
        true, true, true, true
      ),
      (
        'Maroon Festive Dress',
        'maroon-festive-dress',
        'A structured festive dress in burgundy, finished with champagne piping and a graceful A-line fall.',
        4290, 3590,
        (select id from cats where slug = 'dresses'),
        true, true, true, true
      ),
      (
        'Beige Designer Kurti',
        'beige-designer-kurti',
        'Ivory-beige kurti with delicate floral motifs. Easy luxury for daytime gatherings.',
        2490, null,
        (select id from cats where slug = 'kurtis'),
        true, false, false, true
      ),
      (
        'Green Party Wear Dress',
        'green-party-wear-dress',
        'Forest-green party dress with a refined neckline and soft drape — made to bloom after dusk.',
        5190, 4390,
        (select id from cats where slug = 'party-wear'),
        true, true, true, true
      ),
      (
        'Traditional Embroidered Suit',
        'traditional-embroidered-suit',
        'A classic three-piece suit with traditional embroidery in maroon and gold.',
        5790, null,
        (select id from cats where slug = 'suits'),
        false, false, false, true
      ),
      (
        'Premium Silk Saree',
        'premium-silk-saree',
        'A premium silk saree in ivory and forest tones with a champagne gold border.',
        8990, 7490,
        (select id from cats where slug = 'sarees'),
        true, false, true, true
      ),
      (
        'Floral Printed Dress',
        'floral-printed-dress',
        'A light floral print on cream — contemporary, feminine, and effortless.',
        3290, null,
        (select id from cats where slug = 'dresses'),
        false, true, false, true
      ),
      (
        'Designer Lehenga',
        'designer-lehenga',
        'A designer lehenga in maroon and gold, tailored for weddings and grand evenings.',
        14990, 12990,
        (select id from cats where slug = 'lehengas'),
        true, true, true, true
      ),
      (
        'Festive Anarkali',
        'festive-anarkali',
        'A festive anarkali with subtle sequin bloom along the yoke and sleeves.',
        6990, null,
        (select id from cats where slug = 'party-wear'),
        false, true, false, true
      ),
      (
        'Elegant Evening Dress',
        'elegant-evening-dress',
        'An elegant evening dress in charcoal and gold — understated, polished, unforgettable.',
        5590, 4790,
        (select id from cats where slug = 'dresses'),
        true, false, true, true
      ),
      (
        'Ivory Silk Kurti',
        'ivory-silk-kurti',
        'A silk kurti in ivory with a whisper of gold along the hem.',
        2890, null,
        (select id from cats where slug = 'kurtis'),
        false, true, false, true
      ),
      (
        'Forest Green Saree',
        'forest-green-saree',
        'Deep forest green saree with a champagne pallu — a house signature drape.',
        7790, null,
        (select id from cats where slug = 'sarees'),
        true, false, false, true
      )
  ) as v(name, slug, description, price, offer_price, category_id, is_featured, is_new, is_offer, is_available)
  where not exists (select 1 from public.products p where p.slug = v.slug)
  returning id, slug
)
select 1 from seed_products;

insert into public.product_images (product_id, image_url, display_order)
select p.id, '/placeholders/' || p.slug || '-1.svg', 0
from public.products p
where not exists (select 1 from public.product_images i where i.product_id = p.id);

insert into public.product_images (product_id, image_url, display_order)
select p.id, '/placeholders/' || p.slug || '-2.svg', 1
from public.products p
where not exists (
  select 1 from public.product_images i where i.product_id = p.id and i.display_order = 1
);

insert into public.product_sizes (product_id, size, available)
select p.id, s.size, s.available
from public.products p
cross join (
  values
    ('S', true),
    ('M', true),
    ('L', true),
    ('XL', true),
    ('XXL', false)
) as s(size, available)
where not exists (select 1 from public.product_sizes z where z.product_id = p.id);

insert into public.product_colors (product_id, color_name, color_code, available)
select p.id, c.color_name, c.color_code, true
from public.products p
join (
  values
    ('emerald-embroidered-anarkali', 'Emerald Green', '#1B4D3E'),
    ('maroon-festive-dress', 'Maroon', '#6B2D3C'),
    ('beige-designer-kurti', 'Beige', '#D8C3A5'),
    ('green-party-wear-dress', 'Forest Green', '#16382C'),
    ('traditional-embroidered-suit', 'Maroon', '#6B2D3C'),
    ('premium-silk-saree', 'Ivory', '#F4EFE4'),
    ('floral-printed-dress', 'Cream Floral', '#EFE6D6'),
    ('designer-lehenga', 'Maroon', '#6B2D3C'),
    ('festive-anarkali', 'Champagne Gold', '#C4A574'),
    ('elegant-evening-dress', 'Charcoal', '#2C2C2C'),
    ('ivory-silk-kurti', 'Ivory', '#F4EFE4'),
    ('forest-green-saree', 'Forest Green', '#16382C')
) as c(slug, color_name, color_code) on c.slug = p.slug
where not exists (select 1 from public.product_colors x where x.product_id = p.id);

insert into public.product_colors (product_id, color_name, color_code, available)
select p.id, 'Black', '#1A1A1A', true
from public.products p
where p.slug in ('maroon-festive-dress', 'elegant-evening-dress', 'green-party-wear-dress')
  and not exists (
    select 1 from public.product_colors x
    where x.product_id = p.id and x.color_name = 'Black'
  );
