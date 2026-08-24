import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ShopSettings } from "@/types/database";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatInr(amount: number | string | null | undefined) {
  const value = Number(amount ?? 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function isOfferLive(startDate?: string | null, endDate?: string | null) {
  const now = new Date();
  if (startDate && new Date(startDate) > now) return false;
  if (endDate && new Date(endDate) < now) return false;
  return true;
}

export function whatsappLink(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function telLink(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function isRemoteImage(src?: string | null) {
  return Boolean(src && /^https?:\/\//.test(src));
}

export function formatAddress(shop: Partial<ShopSettings>) {
  return [shop.address, shop.city, shop.state, shop.pincode]
    .filter(Boolean)
    .join("\n");
}

export function instagramHref(url?: string | null) {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `https://instagram.com/${url.replace("@", "")}`;
}
