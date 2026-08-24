import Link from "next/link";
import { HeroBanner } from "@/components/public/hero-banner";
import { ProductRail } from "@/components/public/product-rail";
import { MediaImage } from "@/components/ui/media-image";
import { GoldRule } from "@/components/ui/states";
import { BRAND_NAME } from "@/lib/constants";
import {
  getActiveBanners,
  getActiveOffers,
  getFeaturedProducts,
  getGalleryItems,
  getNewArrivals,
  getShopSettings,
} from "@/lib/queries/public";
import { formatAddress } from "@/lib/utils";

export default async function HomePage() {
  const [shop, banners, featured, arrivals, offers, gallery] = await Promise.all([
    getShopSettings(),
    getActiveBanners(),
    getFeaturedProducts(),
    getNewArrivals(),
    getActiveOffers(),
    getGalleryItems(),
  ]);
  const offer = offers[0];

  return (
    <>
      <HeroBanner banners={banners} />
      <ProductRail eyebrow="Featured" title="The Collection" href="/shop" products={featured} />
      <ProductRail eyebrow="Just In" title="New Arrivals" href="/shop?new=1" products={arrivals} />
      {offer ? (
        <section className="bg-[var(--forest)] text-[var(--ivory)]">
          <div className="mx-auto grid max-w-6xl md:grid-cols-2">
            <div className="relative min-h-72">
              <MediaImage src={offer.image_url} alt={offer.title} fill sizes="50vw" />
            </div>
            <div className="flex flex-col justify-center px-6 py-16 md:px-12">
              <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold)]">Special Offer</p>
              <h2 className="mt-3 font-serif text-4xl">{offer.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ivory)]/80">{offer.description}</p>
              {offer.discount_text ? (
                <p className="mt-6 text-lg tracking-[0.2em] text-[var(--gold)]">{offer.discount_text}</p>
              ) : null}
              <Link href="/offers" className="mt-8 inline-flex h-12 w-fit items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase">
                Explore Collection
              </Link>
            </div>
          </div>
        </section>
      ) : null}
      {gallery.length ? (
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="mb-10 text-center">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Boutique</p>
            <h2 className="mt-3 font-serif text-3xl text-[var(--forest)] md:text-4xl">Gallery</h2>
            <GoldRule className="mt-5" />
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.slice(0, 6).map((item) => (
              <Link key={item.id} href="/gallery" className="relative aspect-[3/4] overflow-hidden">
                <MediaImage src={item.image_url} alt={item.title || "Gallery"} fill sizes="33vw" zoom />
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="border-y border-[var(--line)] bg-[var(--ivory-deep)]">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-24">
          <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Our Story</p>
          <h2 className="mt-3 font-serif text-3xl text-[var(--forest)]">About {BRAND_NAME}</h2>
          <GoldRule className="mt-5" />
          <p className="mt-6 text-sm leading-relaxed text-neutral-700 md:text-base">{shop.about_text}</p>
          <Link href="/about" className="mt-8 inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">
            Read More
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
        <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Visit</p>
        <h2 className="mt-3 font-serif text-3xl text-[var(--forest)]">Our Store</h2>
        <GoldRule className="mt-5" />
        <p className="mt-6 whitespace-pre-line text-sm leading-relaxed">{formatAddress(shop)}</p>
        {shop.opening_hours ? <p className="mt-3 text-sm text-neutral-600">{shop.opening_hours}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {shop.phone ? (
            <a href={`tel:${shop.phone}`} className="inline-flex h-11 items-center bg-[var(--forest)] px-6 text-[11px] tracking-[0.2em] text-[var(--ivory)]">
              Call Now
            </a>
          ) : null}
          <Link href="/contact" className="inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">
            Get Directions
          </Link>
        </div>
      </section>
    </>
  );
}
