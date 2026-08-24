import type {
  Banner,
  Category,
  GalleryItem,
  Offer,
  ProductWithRelations,
  ShopSettings,
} from "@/types/database";
import { DEFAULT_SHOP } from "@/lib/constants";

const now = "2026-01-01T00:00:00.000Z";

export const DEMO_SHOP: ShopSettings = {
  id: "demo-shop",
  boutique_name: DEFAULT_SHOP.boutique_name,
  tagline: DEFAULT_SHOP.tagline,
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  instagram_url: DEFAULT_SHOP.instagram_url,
  address: DEFAULT_SHOP.address,
  city: DEFAULT_SHOP.city,
  state: DEFAULT_SHOP.state,
  pincode: "495668",
  google_maps_url:
    "https://maps.google.com/?q=Near+Canal+Bridge+Champa+Road+Janjgir",
  opening_hours: DEFAULT_SHOP.opening_hours,
  about_text: DEFAULT_SHOP.about_text,
  logo_url: "/placeholders/logo.svg",
  updated_at: now,
};

export const DEMO_CATEGORIES: Category[] = [
  { id: "c1", name: "Sarees", slug: "sarees", description: "Silk and festive drapes.", image_url: "/placeholders/cat-sarees.svg", is_active: true, created_at: now, updated_at: now },
  { id: "c2", name: "Dresses", slug: "dresses", description: "Contemporary silhouettes.", image_url: "/placeholders/cat-dresses.svg", is_active: true, created_at: now, updated_at: now },
  { id: "c3", name: "Kurtis", slug: "kurtis", description: "Everyday elegance.", image_url: "/placeholders/cat-kurtis.svg", is_active: true, created_at: now, updated_at: now },
  { id: "c4", name: "Lehengas", slug: "lehengas", description: "Occasion wear.", image_url: "/placeholders/cat-lehengas.svg", is_active: true, created_at: now, updated_at: now },
  { id: "c5", name: "Suits", slug: "suits", description: "Embroidered sets.", image_url: "/placeholders/cat-suits.svg", is_active: true, created_at: now, updated_at: now },
  { id: "c6", name: "Party Wear", slug: "party-wear", description: "Evening looks.", image_url: "/placeholders/cat-party.svg", is_active: true, created_at: now, updated_at: now },
  { id: "c7", name: "New Arrivals", slug: "new-arrivals", description: "Just in.", image_url: "/placeholders/cat-new.svg", is_active: true, created_at: now, updated_at: now },
];

function cat(slug: string) {
  return DEMO_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

function product(
  partial: Omit<
    ProductWithRelations,
    "images" | "sizes" | "colors" | "category" | "created_at" | "updated_at" | "category_id"
  > & {
    image: string;
    categorySlug: string;
    colors: { color_name: string; color_code: string }[];
  },
): ProductWithRelations {
  const category = cat(partial.categorySlug);
  return {
    id: partial.id,
    name: partial.name,
    slug: partial.slug,
    description: partial.description,
    price: partial.price,
    offer_price: partial.offer_price,
    category_id: category?.id ?? null,
    is_featured: partial.is_featured,
    is_new: partial.is_new,
    is_offer: partial.is_offer,
    is_available: partial.is_available,
    created_at: now,
    updated_at: now,
    category,
    images: [
      { id: `${partial.id}-i1`, product_id: partial.id, image_url: `/placeholders/${partial.image}-1.svg`, display_order: 0, created_at: now },
      { id: `${partial.id}-i2`, product_id: partial.id, image_url: `/placeholders/${partial.image}-2.svg`, display_order: 1, created_at: now },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"].map((size, i) => ({
      id: `${partial.id}-s${size}`,
      product_id: partial.id,
      size: size as ProductWithRelations["sizes"][number]["size"],
      available: size !== "XXL",
    })),
    colors: partial.colors.map((c, i) => ({
      id: `${partial.id}-c${i}`,
      product_id: partial.id,
      color_name: c.color_name,
      color_code: c.color_code,
      available: true,
    })),
  };
}

export const DEMO_PRODUCTS: ProductWithRelations[] = [
  product({ id: "p1", name: "Emerald Embroidered Anarkali", slug: "emerald-embroidered-anarkali", description: "A flowing anarkali in deep emerald with gold threadwork, made for festive evenings.", price: 6490, offer_price: 4990, categorySlug: "party-wear", is_featured: true, is_new: true, is_offer: true, is_available: true, image: "emerald-embroidered-anarkali", colors: [{ color_name: "Emerald Green", color_code: "#1B4D3E" }] }),
  product({ id: "p2", name: "Maroon Festive Dress", slug: "maroon-festive-dress", description: "A structured festive dress in burgundy with champagne piping.", price: 4290, offer_price: 3590, categorySlug: "dresses", is_featured: true, is_new: true, is_offer: true, is_available: true, image: "maroon-festive-dress", colors: [{ color_name: "Maroon", color_code: "#6B2D3C" }, { color_name: "Black", color_code: "#1A1A1A" }] }),
  product({ id: "p3", name: "Beige Designer Kurti", slug: "beige-designer-kurti", description: "Ivory-beige kurti with delicate floral motifs for daytime gatherings.", price: 2490, offer_price: null, categorySlug: "kurtis", is_featured: true, is_new: false, is_offer: false, is_available: true, image: "beige-designer-kurti", colors: [{ color_name: "Beige", color_code: "#D8C3A5" }] }),
  product({ id: "p4", name: "Green Party Wear Dress", slug: "green-party-wear-dress", description: "Forest-green party dress with a refined neckline and soft drape.", price: 5190, offer_price: 4390, categorySlug: "party-wear", is_featured: true, is_new: true, is_offer: true, is_available: true, image: "green-party-wear-dress", colors: [{ color_name: "Forest Green", color_code: "#16382C" }, { color_name: "Black", color_code: "#1A1A1A" }] }),
  product({ id: "p5", name: "Traditional Embroidered Suit", slug: "traditional-embroidered-suit", description: "A classic three-piece suit with traditional embroidery in maroon and gold.", price: 5790, offer_price: null, categorySlug: "suits", is_featured: false, is_new: false, is_offer: false, is_available: true, image: "traditional-embroidered-suit", colors: [{ color_name: "Maroon", color_code: "#6B2D3C" }] }),
  product({ id: "p6", name: "Premium Silk Saree", slug: "premium-silk-saree", description: "Premium silk in ivory and forest tones with a champagne gold border.", price: 8990, offer_price: 7490, categorySlug: "sarees", is_featured: true, is_new: false, is_offer: true, is_available: true, image: "premium-silk-saree", colors: [{ color_name: "Ivory", color_code: "#F4EFE4" }] }),
  product({ id: "p7", name: "Floral Printed Dress", slug: "floral-printed-dress", description: "A light floral print on cream — contemporary and effortless.", price: 3290, offer_price: null, categorySlug: "dresses", is_featured: false, is_new: true, is_offer: false, is_available: true, image: "floral-printed-dress", colors: [{ color_name: "Cream Floral", color_code: "#EFE6D6" }] }),
  product({ id: "p8", name: "Designer Lehenga", slug: "designer-lehenga", description: "A designer lehenga in maroon and gold for weddings and grand evenings.", price: 14990, offer_price: 12990, categorySlug: "lehengas", is_featured: true, is_new: true, is_offer: true, is_available: true, image: "designer-lehenga", colors: [{ color_name: "Maroon", color_code: "#6B2D3C" }] }),
  product({ id: "p9", name: "Festive Anarkali", slug: "festive-anarkali", description: "A festive anarkali with subtle sequin bloom along the yoke.", price: 6990, offer_price: null, categorySlug: "party-wear", is_featured: false, is_new: true, is_offer: false, is_available: true, image: "festive-anarkali", colors: [{ color_name: "Champagne Gold", color_code: "#C4A574" }] }),
  product({ id: "p10", name: "Elegant Evening Dress", slug: "elegant-evening-dress", description: "An evening dress in charcoal and gold — understated and polished.", price: 5590, offer_price: 4790, categorySlug: "dresses", is_featured: true, is_new: false, is_offer: true, is_available: true, image: "elegant-evening-dress", colors: [{ color_name: "Charcoal", color_code: "#2C2C2C" }, { color_name: "Black", color_code: "#1A1A1A" }] }),
  product({ id: "p11", name: "Ivory Silk Kurti", slug: "ivory-silk-kurti", description: "A silk kurti in ivory with a whisper of gold along the hem.", price: 2890, offer_price: null, categorySlug: "kurtis", is_featured: false, is_new: true, is_offer: false, is_available: true, image: "ivory-silk-kurti", colors: [{ color_name: "Ivory", color_code: "#F4EFE4" }] }),
  product({ id: "p12", name: "Forest Green Saree", slug: "forest-green-saree", description: "Deep forest green saree with a champagne pallu — a house signature drape.", price: 7790, offer_price: null, categorySlug: "sarees", is_featured: true, is_new: false, is_offer: false, is_available: true, image: "forest-green-saree", colors: [{ color_name: "Forest Green", color_code: "#16382C" }] }),
];

export const DEMO_BANNERS: Banner[] = [
  {
    id: "b1",
    title: "THE HOUSE OF FLORA",
    subtitle: "STYLE THAT BLOOMS",
    description: "Discover elegant styles curated specially for you.",
    image_url: "/placeholders/hero.svg",
    button_text: "Explore Collection",
    button_link: "/shop",
    is_active: true,
    display_order: 1,
    created_at: now,
    updated_at: now,
  },
];

export const DEMO_OFFERS: Offer[] = [
  {
    id: "o1",
    title: "Festive Collection",
    description: "Celebrate the season in embroidered silhouettes and jewel tones.",
    image_url: "/placeholders/offer-festive.svg",
    discount_text: "UP TO 30% OFF",
    start_date: "2026-01-01",
    end_date: "2026-12-31",
    is_active: true,
    created_at: now,
    updated_at: now,
  },
];

export const DEMO_GALLERY: GalleryItem[] = [
  { id: "g1", title: "Boutique Floor", description: "Warm woods and quiet luxury.", image_url: "/placeholders/gallery-01.svg", display_order: 1, is_active: true, created_at: now, updated_at: now },
  { id: "g2", title: "Draped Silks", description: "Sarees in forest and gold.", image_url: "/placeholders/gallery-02.svg", display_order: 2, is_active: true, created_at: now, updated_at: now },
  { id: "g3", title: "Evening Atelier", description: "Party wear under soft light.", image_url: "/placeholders/gallery-03.svg", display_order: 3, is_active: true, created_at: now, updated_at: now },
  { id: "g4", title: "New Arrivals", description: "This week on the rack.", image_url: "/placeholders/gallery-04.svg", display_order: 4, is_active: true, created_at: now, updated_at: now },
  { id: "g5", title: "Store Interior", description: "A calm space to choose.", image_url: "/placeholders/gallery-05.svg", display_order: 5, is_active: true, created_at: now, updated_at: now },
  { id: "g6", title: "Floral Details", description: "Embroidery that blooms.", image_url: "/placeholders/gallery-06.svg", display_order: 6, is_active: true, created_at: now, updated_at: now },
];
