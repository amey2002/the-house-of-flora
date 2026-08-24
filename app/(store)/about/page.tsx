import Link from "next/link";
import { GoldRule } from "@/components/ui/states";
import { BRAND_NAME } from "@/lib/constants";
import { getShopSettings } from "@/lib/queries/public";
import { formatAddress } from "@/lib/utils";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const shop = await getShopSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center md:py-20">
      <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Our Story</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">{shop.boutique_name || BRAND_NAME}</h1>
      <GoldRule className="mt-5" />
      <p className="mt-8 text-sm leading-relaxed text-neutral-700 md:text-base">{shop.about_text}</p>
      <p className="mt-8 whitespace-pre-line text-sm">{formatAddress(shop)}</p>
      <Link href="/shop" className="mt-10 inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">
        Explore Collection
      </Link>
    </div>
  );
}
