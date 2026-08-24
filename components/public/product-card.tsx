import Link from "next/link";
import { SaveButton } from "@/components/public/save-button";
import { MediaImage } from "@/components/ui/media-image";
import { formatInr } from "@/lib/utils";
import type { ProductWithRelations } from "@/types/database";

export function ProductCard({ product }: { product: ProductWithRelations }) {
  const image = product.images[0]?.image_url;
  const hasOffer = Boolean(product.offer_price && product.offer_price < product.price);

  return (
    <article className="group relative flex flex-col">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[3/4] overflow-hidden bg-[var(--ivory-deep)]">
        <MediaImage
          src={image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          zoom
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.is_new ? (
            <span className="bg-[var(--forest)] px-2 py-1 text-[9px] tracking-[0.16em] text-[var(--ivory)]">
              NEW
            </span>
          ) : null}
          {product.is_offer || hasOffer ? (
            <span className="bg-[var(--burgundy)] px-2 py-1 text-[9px] tracking-[0.16em] text-white">
              OFFER
            </span>
          ) : null}
        </div>
        <div className="absolute right-1 top-1">
          <SaveButton productId={product.id} />
        </div>
        {!product.is_available ? (
          <div className="absolute inset-x-0 bottom-0 bg-black/50 py-2 text-center text-[10px] tracking-[0.16em] text-white">
            CURRENTLY UNAVAILABLE
          </div>
        ) : null}
      </Link>
      <div className="flex flex-col gap-1 px-0.5 pt-3">
        {product.category ? (
          <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--gold-deep)]">
            {product.category.name}
          </p>
        ) : null}
        <Link href={`/product/${product.slug}`} className="font-serif text-base leading-snug text-[var(--forest)] sm:text-lg">
          {product.name}
        </Link>
        <p className="text-sm text-[var(--charcoal)]">
          {hasOffer ? (
            <>
              <span className="mr-2 text-neutral-400 line-through">
                {formatInr(product.price)}
              </span>
              <span className="text-[var(--burgundy)]">
                {formatInr(product.offer_price)}
              </span>
            </>
          ) : (
            formatInr(product.price)
          )}
        </p>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: ProductWithRelations[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
