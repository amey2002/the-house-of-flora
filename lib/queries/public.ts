import { createClient } from "@/lib/supabase/server";
import { isOfferLive } from "@/lib/utils";
import { DEFAULT_SHOP } from "@/lib/constants";
import {
  DEMO_BANNERS,
  DEMO_CATEGORIES,
  DEMO_GALLERY,
  DEMO_OFFERS,
  DEMO_PRODUCTS,
  DEMO_SHOP,
} from "@/lib/demo-data";
import type {
  Banner,
  Category,
  GalleryItem,
  Offer,
  Product,
  ProductColor,
  ProductImage,
  ProductSize,
  ProductWithRelations,
  ShopSettings,
} from "@/types/database";

export type ShopFilters = {
  q?: string;
  category?: string;
  size?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  isNew?: boolean;
  isOffer?: boolean;
  available?: boolean;
  sort?: string;
  page?: number;
  pageSize?: number;
};

function mapProduct(
  row: Product & {
    category?: Category | Category[] | null;
    product_images?: ProductImage[];
    product_sizes?: ProductSize[];
    product_colors?: ProductColor[];
  },
): ProductWithRelations {
  const category = Array.isArray(row.category)
    ? (row.category[0] ?? null)
    : (row.category ?? null);
  return {
    ...row,
    category,
    images: (row.product_images ?? []).sort(
      (a, b) => a.display_order - b.display_order,
    ),
    sizes: row.product_sizes ?? [],
    colors: row.product_colors ?? [],
  };
}

const PRODUCT_SELECT = `
  *,
  category:categories(*),
  product_images(*),
  product_sizes(*),
  product_colors(*)
`;

export async function getShopSettings(): Promise<ShopSettings> {
  const supabase = await createClient();
  if (!supabase) {
    return DEMO_SHOP;
  }
  const { data } = await supabase.from("shop_settings").select("*").limit(1).maybeSingle();
  return (data as ShopSettings | null) ?? {
    id: "local",
    ...DEFAULT_SHOP,
    updated_at: new Date().toISOString(),
  };
}

export async function getActiveBanners(): Promise<Banner[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_BANNERS;
  const { data } = await supabase
    .from("banners")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  return (data as Banner[]) ?? [];
}

export async function getActiveOffers(): Promise<Offer[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_OFFERS.filter((offer) => isOfferLive(offer.start_date, offer.end_date));
  const { data } = await supabase
    .from("offers")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  return ((data as Offer[]) ?? []).filter((offer) =>
    isOfferLive(offer.start_date, offer.end_date),
  );
}

export async function getActiveCategories(): Promise<Category[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_CATEGORIES;
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("name");
  return (data as Category[]) ?? [];
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_GALLERY;
  const { data } = await supabase
    .from("gallery")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  return (data as GalleryItem[]) ?? [];
}

export async function getFeaturedProducts(): Promise<ProductWithRelations[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_PRODUCTS.filter((p) => p.is_featured && p.is_available).slice(0, 8);
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_available", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(8);
  return ((data as Parameters<typeof mapProduct>[0][]) ?? []).map(mapProduct);
}

export async function getNewArrivals(): Promise<ProductWithRelations[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_PRODUCTS.filter((p) => p.is_new && p.is_available).slice(0, 8);
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_available", true)
    .eq("is_new", true)
    .order("created_at", { ascending: false })
    .limit(8);
  return ((data as Parameters<typeof mapProduct>[0][]) ?? []).map(mapProduct);
}

export async function getOfferProducts(): Promise<ProductWithRelations[]> {
  const supabase = await createClient();
  if (!supabase) return DEMO_PRODUCTS.filter((p) => p.is_offer && p.is_available).slice(0, 8);
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_available", true)
    .eq("is_offer", true)
    .order("created_at", { ascending: false })
    .limit(8);
  return ((data as Parameters<typeof mapProduct>[0][]) ?? []).map(mapProduct);
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductWithRelations | null> {
  const supabase = await createClient();
  if (!supabase) return DEMO_PRODUCTS.find((p) => p.slug === slug) ?? null;
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .maybeSingle();
  if (!data) return null;
  return mapProduct(data as Parameters<typeof mapProduct>[0]);
}

export async function getProductsByIds(
  ids: string[],
): Promise<ProductWithRelations[]> {
  if (!ids.length) return [];
  const supabase = await createClient();
  if (!supabase) return DEMO_PRODUCTS.filter((p) => ids.includes(p.id));
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .in("id", ids);
  return ((data as Parameters<typeof mapProduct>[0][]) ?? []).map(mapProduct);
}

export async function getRelatedProducts(
  product: ProductWithRelations,
): Promise<ProductWithRelations[]> {
  const supabase = await createClient();
  if (!supabase) {
    return DEMO_PRODUCTS.filter(
      (p) => p.is_available && p.id !== product.id && p.category_id === product.category_id,
    ).slice(0, 4);
  }
  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_available", true)
    .neq("id", product.id)
    .limit(4);
  if (product.category_id) {
    query = query.eq("category_id", product.category_id);
  }
  const { data } = await query;
  return ((data as Parameters<typeof mapProduct>[0][]) ?? []).map(mapProduct);
}

export async function getShopProducts(filters: ShopFilters) {
  const supabase = await createClient();
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = filters.pageSize ?? 12;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  if (!supabase) {
    let products = [...DEMO_PRODUCTS];
    if (filters.available !== false) products = products.filter((p) => p.is_available);
    if (filters.isNew) products = products.filter((p) => p.is_new);
    if (filters.isOffer) products = products.filter((p) => p.is_offer);
    if (filters.minPrice != null) products = products.filter((p) => p.price >= filters.minPrice!);
    if (filters.maxPrice != null) products = products.filter((p) => p.price <= filters.maxPrice!);
    if (filters.category) products = products.filter((p) => p.category?.slug === filters.category);
    if (filters.size) {
      products = products.filter((p) =>
        p.sizes.some((s) => s.size === filters.size && s.available),
      );
    }
    if (filters.color) {
      const color = filters.color.toLowerCase();
      products = products.filter((p) =>
        p.colors.some(
          (c) =>
            c.available &&
            (c.color_name.toLowerCase().includes(color) ||
              (c.color_code ?? "").toLowerCase() === color),
        ),
      );
    }
    if (filters.q) {
      const q = filters.q.toLowerCase();
      products = products.filter((p) => {
        const hay = [p.name, p.description ?? "", p.category?.name ?? "", ...p.colors.map((c) => c.color_name)]
          .join(" ")
          .toLowerCase();
        return hay.includes(q) || q.split(/\s+/).every((part) => hay.includes(part));
      });
    }
    switch (filters.sort) {
      case "price-asc":
        products.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        products.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    const total = products.length;
    products = products.slice(from, to + 1);
    return { products, total, page, pageSize };
  }

  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT, { count: "exact" });

  if (filters.available !== false) {
    query = query.eq("is_available", true);
  }
  if (filters.isNew) query = query.eq("is_new", true);
  if (filters.isOffer) query = query.eq("is_offer", true);
  if (filters.minPrice != null) query = query.gte("price", filters.minPrice);
  if (filters.maxPrice != null) query = query.lte("price", filters.maxPrice);
  if (filters.category) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", filters.category)
      .maybeSingle();
    if (cat) query = query.eq("category_id", cat.id);
    else query = query.eq("category_id", "00000000-0000-0000-0000-000000000000");
  }
  if (filters.q) {
    const q = filters.q.replace(/,/g, " ").trim();
    query = query.or(
      `name.ilike.%${q}%,description.ilike.%${q}%`,
    );
  }

  switch (filters.sort) {
    case "price-asc":
      query = query.order("price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false });
      break;
    case "name-asc":
      query = query.order("name", { ascending: true });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  const { data, count } = await query.range(from, to);
  let products = ((data as Parameters<typeof mapProduct>[0][]) ?? []).map(
    mapProduct,
  );

  if (filters.size) {
    products = products.filter((p) =>
      p.sizes.some((s) => s.size === filters.size && s.available),
    );
  }
  if (filters.color) {
    const color = filters.color.toLowerCase();
    products = products.filter((p) =>
      p.colors.some(
        (c) =>
          c.available &&
          (c.color_name.toLowerCase().includes(color) ||
            (c.color_code ?? "").toLowerCase() === color),
      ),
    );
  }
  if (filters.q) {
    const q = filters.q.toLowerCase();
    products = products.filter((p) => {
      const hay = [
        p.name,
        p.description ?? "",
        p.category?.name ?? "",
        ...p.colors.map((c) => c.color_name),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q) || q.split(/\s+/).every((part) => hay.includes(part));
    });
  }

  return { products, total: count ?? products.length, page, pageSize };
}

export async function getAllProductSlugs() {
  const supabase = await createClient();
  if (!supabase) return DEMO_PRODUCTS.filter((p) => p.is_available).map((p) => p.slug);
  const { data } = await supabase.from("products").select("slug").eq("is_available", true);
  return (data ?? []).map((row) => row.slug as string);
}
