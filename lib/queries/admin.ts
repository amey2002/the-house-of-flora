import { createClient } from "@/lib/supabase/server";
import type {
  Banner,
  Category,
  GalleryItem,
  Offer,
  ProductWithRelations,
  ShopSettings,
} from "@/types/database";

export async function requireAdmin() {
  const supabase = await createClient();
  if (!supabase) {
    return { supabase: null, user: null, isAdmin: false as const };
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { supabase, user: null, isAdmin: false as const };
  }
  const { data } = await supabase
    .from("admin_users")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();
  return { supabase, user, isAdmin: Boolean(data) };
}

export async function getAdminStats() {
  const supabase = await createClient();
  if (!supabase) {
    return {
      totalProducts: 0,
      activeProducts: 0,
      categories: 0,
      offers: 0,
      gallery: 0,
    };
  }
  const [products, active, categories, offers, gallery] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("is_available", true),
    supabase.from("categories").select("id", { count: "exact", head: true }),
    supabase.from("offers").select("id", { count: "exact", head: true }),
    supabase.from("gallery").select("id", { count: "exact", head: true }),
  ]);
  return {
    totalProducts: products.count ?? 0,
    activeProducts: active.count ?? 0,
    categories: categories.count ?? 0,
    offers: offers.count ?? 0,
    gallery: gallery.count ?? 0,
  };
}

export async function getAdminProducts(params: {
  q?: string;
  categoryId?: string;
  available?: string;
}) {
  const supabase = await createClient();
  if (!supabase) return [];
  let query = supabase
    .from("products")
    .select(
      `*, category:categories(*), product_images(*), product_sizes(*), product_colors(*)`,
    )
    .order("created_at", { ascending: false });
  if (params.q) {
    query = query.ilike("name", `%${params.q}%`);
  }
  if (params.categoryId) {
    query = query.eq("category_id", params.categoryId);
  }
  if (params.available === "available") query = query.eq("is_available", true);
  if (params.available === "unavailable") query = query.eq("is_available", false);
  const { data } = await query;
  return (data ?? []).map((row) => {
    const r = row as ProductWithRelations & {
      product_images?: ProductWithRelations["images"];
      product_sizes?: ProductWithRelations["sizes"];
      product_colors?: ProductWithRelations["colors"];
      category?: ProductWithRelations["category"] | ProductWithRelations["category"][];
    };
    return {
      ...r,
      category: Array.isArray(r.category) ? (r.category[0] ?? null) : r.category ?? null,
      images: r.product_images ?? r.images ?? [],
      sizes: r.product_sizes ?? r.sizes ?? [],
      colors: r.product_colors ?? r.colors ?? [],
    } satisfies ProductWithRelations;
  });
}

export async function getAdminProduct(id: string) {
  const products = await getAdminProducts({});
  return products.find((p) => p.id === id) ?? null;
}

export async function getAdminCategories(): Promise<Category[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase.from("categories").select("*").order("name");
  return (data as Category[]) ?? [];
}

export async function getAdminBanners(): Promise<Banner[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("banners")
    .select("*")
    .order("display_order");
  return (data as Banner[]) ?? [];
}

export async function getAdminOffers(): Promise<Offer[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("offers")
    .select("*")
    .order("created_at", { ascending: false });
  return (data as Offer[]) ?? [];
}

export async function getAdminGallery(): Promise<GalleryItem[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("gallery")
    .select("*")
    .order("display_order");
  return (data as GalleryItem[]) ?? [];
}

export async function getAdminShopSettings(): Promise<ShopSettings | null> {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.from("shop_settings").select("*").limit(1).maybeSingle();
  return data as ShopSettings | null;
}
