import Link from "next/link";
import { ProductGrid } from "@/components/public/product-card";
import { EmptyState } from "@/components/ui/states";
import { SORT_OPTIONS } from "@/lib/constants";
import { getActiveCategories, getShopProducts } from "@/lib/queries/public";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : undefined;
  const category = typeof params.category === "string" ? params.category : undefined;
  const size = typeof params.size === "string" ? params.size : undefined;
  const color = typeof params.color === "string" ? params.color : undefined;
  const sort = typeof params.sort === "string" ? params.sort : "newest";
  const isNew = params.new === "1";
  const isOffer = params.offer === "1";
  const [categories, result] = await Promise.all([
    getActiveCategories(),
    getShopProducts({ q, category, size, color, sort, isNew, isOffer, page: 1, pageSize: 24 }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
      <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Collection</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">Shop</h1>
      <form className="mt-8 grid gap-3 md:grid-cols-4" action="/shop">
        <input name="q" defaultValue={q} placeholder="Search styles, colours…" className="h-11 border border-[var(--line)] bg-white px-3 text-sm md:col-span-2" aria-label="Search products" />
        <select name="category" defaultValue={category ?? ""} className="h-11 border border-[var(--line)] bg-white px-3 text-sm" aria-label="Category">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className="h-11 border border-[var(--line)] bg-white px-3 text-sm" aria-label="Sort">
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <select name="size" defaultValue={size ?? ""} className="h-11 border border-[var(--line)] bg-white px-3 text-sm" aria-label="Size">
          <option value="">All sizes</option>
          {["S", "M", "L", "XL", "XXL"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input name="color" defaultValue={color} placeholder="Colour" className="h-11 border border-[var(--line)] bg-white px-3 text-sm" aria-label="Colour" />
        <label className="flex h-11 items-center gap-2 text-sm">
          <input type="checkbox" name="new" value="1" defaultChecked={isNew} /> New arrivals
        </label>
        <label className="flex h-11 items-center gap-2 text-sm">
          <input type="checkbox" name="offer" value="1" defaultChecked={isOffer} /> Special offers
        </label>
        <button type="submit" className="h-11 bg-[var(--forest)] text-[11px] tracking-[0.2em] text-[var(--ivory)]">APPLY</button>
      </form>
      <div className="mt-10">
        {result.products.length ? (
          <ProductGrid products={result.products} />
        ) : (
          <EmptyState
            title="No products available."
            description="Try another search or browse the full collection."
            action={<Link href="/shop" className="inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">Explore Collection</Link>}
          />
        )}
      </div>
    </div>
  );
}
