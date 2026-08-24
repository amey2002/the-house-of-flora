"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProductGrid } from "@/components/public/product-card";
import { useSaved } from "@/components/public/saved-provider";
import { EmptyState } from "@/components/ui/states";
import { loadSavedProducts } from "@/lib/actions/saved";
import type { ProductWithRelations } from "@/types/database";

export default function SavedPage() {
  const { ids } = useSaved();
  const [products, setProducts] = useState<ProductWithRelations[]>([]);

  useEffect(() => {
    if (!ids.length) {
      setProducts([]);
      return;
    }
    loadSavedProducts(ids).then(setProducts);
  }, [ids]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
      <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Favourites</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">Saved Styles</h1>
      {products.length ? (
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      ) : (
        <EmptyState
          title="No saved styles yet."
          description="Tap the heart on a look you love."
          action={
            <Link href="/shop" className="inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">
              Explore Collection
            </Link>
          }
        />
      )}
    </div>
  );
}
