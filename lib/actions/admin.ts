"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/queries/admin";
import { slugify } from "@/lib/utils";
import { PRODUCT_SIZES } from "@/lib/constants";

async function adminClient() {
  const { supabase, isAdmin } = await requireAdmin();
  if (!supabase || !isAdmin) {
    throw new Error("Unauthorized");
  }
  return supabase;
}

export type ProductInput = {
  name: string;
  description: string;
  price: string;
  offer_price: string;
  category_id: string;
  is_featured: boolean;
  is_new: boolean;
  is_offer: boolean;
  is_available: boolean;
  images: string[];
  sizes: { size: string; available: boolean }[];
  colors: { color_name: string; color_code: string; available: boolean }[];
};

export async function saveProduct(id: string | null, input: ProductInput) {
  const supabase = await adminClient();
  const slug = slugify(input.name);
  const payload = {
    name: input.name.trim(),
    slug,
    description: input.description || null,
    price: Number(input.price),
    offer_price: input.offer_price ? Number(input.offer_price) : null,
    category_id: input.category_id || null,
    is_featured: input.is_featured,
    is_new: input.is_new,
    is_offer: input.is_offer,
    is_available: input.is_available,
  };

  let productId = id;
  if (id) {
    const { error } = await supabase.from("products").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await supabase
      .from("products")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    productId = data.id as string;
  }

  if (!productId) throw new Error("Could not save product.");

  await supabase.from("product_images").delete().eq("product_id", productId);
  if (input.images.length) {
    const { error } = await supabase.from("product_images").insert(
      input.images.map((image_url, display_order) => ({
        product_id: productId,
        image_url,
        display_order,
      })),
    );
    if (error) throw new Error(error.message);
  }

  await supabase.from("product_sizes").delete().eq("product_id", productId);
  const { error: sizeError } = await supabase.from("product_sizes").insert(
    PRODUCT_SIZES.map((size) => ({
      product_id: productId,
      size,
      available: input.sizes.find((s) => s.size === size)?.available ?? false,
    })),
  );
  if (sizeError) throw new Error(sizeError.message);

  await supabase.from("product_colors").delete().eq("product_id", productId);
  const colors = input.colors.filter((c) => c.color_name.trim());
  if (colors.length) {
    const { error } = await supabase.from("product_colors").insert(
      colors.map((c) => ({
        product_id: productId,
        color_name: c.color_name.trim(),
        color_code: c.color_code || null,
        available: c.available,
      })),
    );
    if (error) throw new Error(error.message);
  }

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
  if (slug) revalidatePath(`/product/${slug}`);
  return { id: productId, slug };
}

export async function deleteProduct(id: string) {
  const supabase = await adminClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}

export async function toggleProductAvailability(id: string, is_available: boolean) {
  const supabase = await adminClient();
  const { error } = await supabase.from("products").update({ is_available }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function saveCategory(form: {
  id?: string;
  name: string;
  description: string;
  image_url: string;
  is_active: boolean;
}) {
  const supabase = await adminClient();
  const payload = {
    name: form.name.trim(),
    slug: slugify(form.name),
    description: form.description || null,
    image_url: form.image_url || null,
    is_active: form.is_active,
  };
  const { error } = form.id
    ? await supabase.from("categories").update(payload).eq("id", form.id)
    : await supabase.from("categories").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/shop");
  revalidatePath("/admin/categories");
}

export async function deleteCategory(id: string) {
  const supabase = await adminClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
}

export async function saveBanner(form: {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  button_text: string;
  button_link: string;
  is_active: boolean;
  display_order: number;
}) {
  const supabase = await adminClient();
  const payload = {
    title: form.title || null,
    subtitle: form.subtitle || null,
    description: form.description || null,
    image_url: form.image_url || null,
    button_text: form.button_text || null,
    button_link: form.button_link || null,
    is_active: form.is_active,
    display_order: form.display_order,
  };
  const { error } = form.id
    ? await supabase.from("banners").update(payload).eq("id", form.id)
    : await supabase.from("banners").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin/banners");
}

export async function deleteBanner(id: string) {
  const supabase = await adminClient();
  const { error } = await supabase.from("banners").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin/banners");
}

export async function saveOffer(form: {
  id?: string;
  title: string;
  description: string;
  image_url: string;
  discount_text: string;
  start_date: string;
  end_date: string;
  is_active: boolean;
}) {
  const supabase = await adminClient();
  const payload = {
    title: form.title.trim(),
    description: form.description || null,
    image_url: form.image_url || null,
    discount_text: form.discount_text || null,
    start_date: form.start_date || null,
    end_date: form.end_date || null,
    is_active: form.is_active,
  };
  const { error } = form.id
    ? await supabase.from("offers").update(payload).eq("id", form.id)
    : await supabase.from("offers").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/offers");
  revalidatePath("/admin/offers");
}

export async function deleteOffer(id: string) {
  const supabase = await adminClient();
  const { error } = await supabase.from("offers").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/offers");
  revalidatePath("/admin/offers");
}

export async function saveGalleryItem(form: {
  id?: string;
  title: string;
  description: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}) {
  const supabase = await adminClient();
  const payload = {
    title: form.title || null,
    description: form.description || null,
    image_url: form.image_url,
    display_order: form.display_order,
    is_active: form.is_active,
  };
  const { error } = form.id
    ? await supabase.from("gallery").update(payload).eq("id", form.id)
    : await supabase.from("gallery").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

export async function deleteGalleryItem(id: string) {
  const supabase = await adminClient();
  const { error } = await supabase.from("gallery").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

export async function saveShopSettings(form: {
  id?: string;
  boutique_name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  instagram_url: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  google_maps_url: string;
  opening_hours: string;
  about_text: string;
  logo_url: string;
}) {
  const supabase = await adminClient();
  const payload = {
    boutique_name: form.boutique_name.trim() || "THE HOUSE OF FLORA",
    tagline: form.tagline || "STYLE THAT BLOOMS",
    phone: form.phone || null,
    whatsapp: form.whatsapp || null,
    instagram_url: form.instagram_url || null,
    address: form.address || null,
    city: form.city || null,
    state: form.state || null,
    pincode: form.pincode || null,
    google_maps_url: form.google_maps_url || null,
    opening_hours: form.opening_hours || null,
    about_text: form.about_text || null,
    logo_url: form.logo_url || null,
  };
  const { error } = form.id
    ? await supabase.from("shop_settings").update(payload).eq("id", form.id)
    : await supabase.from("shop_settings").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin/shop-settings");
}

export async function uploadAdminImage(formData: FormData) {
  const supabase = await createClient();
  const { isAdmin } = await requireAdmin();
  if (!supabase || !isAdmin) {
    return { error: "Unauthorized" };
  }
  const file = formData.get("file");
  const bucket = String(formData.get("bucket") ?? "products");
  if (!(file instanceof File)) {
    return { error: "No file provided." };
  }
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"];
  if (!allowed.includes(file.type)) {
    return { error: "Please upload a JPEG, PNG, WebP or SVG image." };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { error: "Image must be smaller than 5MB." };
  }
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type,
  });
  if (error) return { error: error.message };
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl };
}
