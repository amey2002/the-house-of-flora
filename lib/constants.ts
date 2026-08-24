export const BRAND_NAME = "THE HOUSE OF FLORA";
export const BRAND_TAGLINE = "STYLE THAT BLOOMS";
export const DEVELOPER_CREDIT = "Created by Amey";

export const PRODUCT_SIZES = ["S", "M", "L", "XL", "XXL"] as const;

export const DEFAULT_SHOP = {
  boutique_name: BRAND_NAME,
  tagline: BRAND_TAGLINE,
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  instagram_url: "https://instagram.com/thehouse.of.flora",
  address: "Near Canal Bridge, Champa Road",
  city: "Janjgir",
  state: "C.G.",
  pincode: "495668",
  google_maps_url: "https://maps.google.com/?q=Near+Canal+Bridge+Champa+Road+Janjgir",
  opening_hours: "Mon – Sat, 11:00 AM – 8:00 PM",
  about_text:
    "THE HOUSE OF FLORA is a boutique dedicated to elegant Indian fashion — curated styles that bloom with every season.",
  logo_url: "/placeholders/logo.svg",
};

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price Low → High" },
  { value: "price-desc", label: "Price High → Low" },
  { value: "name-asc", label: "Name A → Z" },
] as const;
