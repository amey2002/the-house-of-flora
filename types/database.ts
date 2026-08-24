import type { PRODUCT_SIZES } from "@/lib/constants";

export type ProductSizeValue = (typeof PRODUCT_SIZES)[number];

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  offer_price: number | null;
  category_id: string | null;
  is_featured: boolean;
  is_new: boolean;
  is_offer: boolean;
  is_available: boolean;
  created_at: string;
  updated_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  image_url: string;
  display_order: number;
  created_at: string;
};

export type ProductSize = {
  id: string;
  product_id: string;
  size: ProductSizeValue;
  available: boolean;
};

export type ProductColor = {
  id: string;
  product_id: string;
  color_name: string;
  color_code: string | null;
  available: boolean;
};

export type Banner = {
  id: string;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  image_url: string | null;
  button_text: string | null;
  button_link: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type Offer = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  discount_text: string | null;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type GalleryItem = {
  id: string;
  title: string | null;
  description: string | null;
  image_url: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type ShopSettings = {
  id: string;
  boutique_name: string;
  tagline: string | null;
  phone: string | null;
  whatsapp: string | null;
  instagram_url: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  google_maps_url: string | null;
  opening_hours: string | null;
  about_text: string | null;
  logo_url: string | null;
  updated_at: string;
};

export type AdminUser = {
  id: string;
  user_id: string;
  email: string;
  role: "admin";
  created_at: string;
};

export type ProductWithRelations = Product & {
  category: Category | null;
  images: ProductImage[];
  sizes: ProductSize[];
  colors: ProductColor[];
};
