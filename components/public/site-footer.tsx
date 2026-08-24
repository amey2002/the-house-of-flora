import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants";
import { formatAddress, instagramHref } from "@/lib/utils";
import type { ShopSettings } from "@/types/database";

export function SiteFooter({ shop }: { shop: ShopSettings }) {
  const instagram = instagramHref(shop.instagram_url);

  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--forest)] text-[var(--ivory)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl tracking-[0.16em]">{shop.boutique_name || BRAND_NAME}</p>
          <p className="mt-2 text-[11px] tracking-[0.28em] text-[var(--gold)]">
            {shop.tagline || BRAND_TAGLINE}
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--ivory)]/80">
            {shop.about_text?.slice(0, 180)}
            {shop.about_text && shop.about_text.length > 180 ? "…" : ""}
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--gold)]">Visit</p>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--ivory)]/85">
            {formatAddress(shop)}
          </p>
          {shop.opening_hours ? (
            <p className="mt-3 text-sm text-[var(--ivory)]/75">{shop.opening_hours}</p>
          ) : null}
        </div>
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--gold)]">Connect</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {shop.phone ? (
              <a href={`tel:${shop.phone}`} className="hover:text-[var(--gold)]">
                {shop.phone}
              </a>
            ) : null}
            {instagram ? (
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--gold)]"
              >
                <span aria-hidden>IG</span>
                {shop.instagram_url?.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@")}
              </a>
            ) : null}
            <Link href="/contact" className="hover:text-[var(--gold)]">
              Contact
            </Link>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[10px] tracking-[0.14em] text-[var(--ivory)]/50">
        <span>© {new Date().getFullYear()} {BRAND_NAME}</span>
        <span>Created by Amey</span>
      </div>
    </footer>
  );
}
