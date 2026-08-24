import Link from "next/link";
import { MediaImage } from "@/components/ui/media-image";
import { EmptyState } from "@/components/ui/states";
import { getActiveOffers, getOfferProducts } from "@/lib/queries/public";
import { ProductGrid } from "@/components/public/product-card";

export const metadata = { title: "Offers" };

export default async function OffersPage() {
  const [offers, products] = await Promise.all([getActiveOffers(), getOfferProducts()]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
      <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Seasonal</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">Special Offers</h1>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {offers.map((offer) => (
          <article key={offer.id} className="overflow-hidden border border-[var(--line)]">
            <div className="relative aspect-[16/9]">
              <MediaImage src={offer.image_url} alt={offer.title} fill sizes="50vw" />
            </div>
            <div className="p-6">
              {offer.discount_text ? (
                <p className="text-[11px] tracking-[0.24em] text-[var(--burgundy)]">{offer.discount_text}</p>
              ) : null}
              <h2 className="mt-2 font-serif text-2xl text-[var(--forest)]">{offer.title}</h2>
              <p className="mt-3 text-sm text-neutral-600">{offer.description}</p>
              <Link href="/shop?offer=1" className="mt-5 inline-flex h-11 items-center border border-[var(--gold)] px-5 text-[11px] tracking-[0.18em] uppercase text-[var(--forest)]">
                Explore Collection
              </Link>
            </div>
          </article>
        ))}
      </div>
      {products.length ? (
        <div className="mt-16">
          <h2 className="mb-8 font-serif text-3xl text-[var(--forest)]">Offer Styles</h2>
          <ProductGrid products={products} />
        </div>
      ) : !offers.length ? (
        <EmptyState title="No special offers right now." description="Browse the collection for current styles." />
      ) : null}
    </div>
  );
}
