import { getShopSettings } from "@/lib/queries/public";
import { formatAddress, telLink, whatsappLink } from "@/lib/utils";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const shop = await getShopSettings();
  const wa = shop.whatsapp ? whatsappLink(shop.whatsapp, "Hello from THE HOUSE OF FLORA website.") : null;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:py-16">
      <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Visit Us</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">{shop.boutique_name}</h1>
      <p className="mt-6 whitespace-pre-line text-sm leading-relaxed">{formatAddress(shop)}</p>
      {shop.opening_hours ? <p className="mt-4 text-sm text-neutral-600">{shop.opening_hours}</p> : null}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {shop.phone ? (
          <a href={telLink(shop.phone)} className="inline-flex h-12 items-center justify-center bg-[var(--forest)] px-6 text-[11px] tracking-[0.2em] text-[var(--ivory)]">CALL NOW</a>
        ) : null}
        {wa ? (
          <a href={wa} className="inline-flex h-12 items-center justify-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] text-[var(--forest)]">WHATSAPP</a>
        ) : null}
        {shop.google_maps_url ? (
          <a href={shop.google_maps_url} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center border border-[var(--line)] px-6 text-[11px] tracking-[0.2em]">GET DIRECTIONS</a>
        ) : null}
      </div>
      {shop.google_maps_url ? (
        <div className="mt-10 overflow-hidden border border-[var(--line)]">
          <iframe title="Store map" src={shop.google_maps_url} className="h-72 w-full" loading="lazy" />
        </div>
      ) : null}
    </div>
  );
}
