import Link from "next/link";
import { ProductGrid } from "@/components/public/product-card";
import { GoldRule } from "@/components/ui/states";
import type { ProductWithRelations } from "@/types/database";

export function ProductRail({
  eyebrow,
  title,
  href,
  products,
}: {
  eyebrow: string;
  title: string;
  href: string;
  products: ProductWithRelations[];
}) {
  if (!products.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-10 text-center">
        <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl text-[var(--forest)] md:text-4xl">{title}</h2>
        <GoldRule className="mt-5" />
      </div>
      <ProductGrid products={products} />
      <div className="mt-10 text-center">
        <Link
          href={href}
          className="inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]"
        >
          View Collection
        </Link>
      </div>
    </section>
  );
}
