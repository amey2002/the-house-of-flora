import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/public/product-gallery";
import { ProductRail } from "@/components/public/product-rail";
import { SaveButton } from "@/components/public/save-button";
import { formatInr, whatsappLink } from "@/lib/utils";
import { getProductBySlug, getRelatedProducts, getShopSettings } from "@/lib/queries/public";
import { ProductOptions } from "@/components/public/product-options";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description ?? product.name };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, shop] = await Promise.all([getProductBySlug(slug), getShopSettings()]);
  if (!product) notFound();
  const related = await getRelatedProducts(product);
  const hasOffer = Boolean(product.offer_price && product.offer_price < product.price);
  const wa = shop.whatsapp
    ? whatsappLink(shop.whatsapp, `Hi, I am interested in ${product.name} from THE HOUSE OF FLORA.`)
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          {product.category ? (
            <p className="text-[11px] tracking-[0.28em] uppercase text-[var(--gold-deep)]">{product.category.name}</p>
          ) : null}
          <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">{product.name}</h1>
          <p className="mt-4 text-lg">
            {hasOffer ? (
              <>
                <span className="mr-3 text-neutral-400 line-through">{formatInr(product.price)}</span>
                <span className="text-[var(--burgundy)]">{formatInr(product.offer_price)}</span>
              </>
            ) : (
              formatInr(product.price)
            )}
          </p>
          <ProductOptions product={product} />
          <p className="mt-6 text-sm leading-relaxed text-neutral-700">{product.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SaveButton productId={product.id} label />
            {wa ? (
              <a href={wa} className="inline-flex h-11 items-center bg-[var(--forest)] px-6 text-[11px] tracking-[0.18em] text-[var(--ivory)]">WHATSAPP</a>
            ) : null}
            <Link href="/contact" className="inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.18em] text-[var(--forest)]">VISIT STORE</Link>
          </div>
          <p className="mt-6 text-sm text-neutral-600">
            {product.is_available ? "Available at the boutique." : "Currently unavailable."}
          </p>
        </div>
      </div>
      <ProductRail eyebrow="More" title="You May Also Like" href="/shop" products={related} />
    </div>
  );
}
