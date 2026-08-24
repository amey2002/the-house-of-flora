import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminStats, requireAdmin } from "@/lib/queries/admin";

export default async function AdminDashboardPage() {
  const { isAdmin } = await requireAdmin();
  if (!isAdmin) redirect("/admin/login");
  const stats = await getAdminStats();
  const cards = [
    ["Total Products", stats.totalProducts],
    ["Active Products", stats.activeProducts],
    ["Categories", stats.categories],
    ["Special Offers", stats.offers],
    ["Gallery Images", stats.gallery],
  ] as const;

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl text-[var(--forest)]">Dashboard</h1>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="border border-[var(--line)] bg-white p-4">
            <p className="text-[10px] tracking-[0.16em] uppercase text-[var(--gold-deep)]">{label}</p>
            <p className="mt-2 font-serif text-3xl text-[var(--forest)]">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/admin/products/new" className="inline-flex h-11 items-center bg-[var(--forest)] px-5 text-[11px] tracking-[0.16em] text-[var(--ivory)]">+ Add Product</Link>
        <Link href="/admin/offers" className="inline-flex h-11 items-center border border-[var(--gold)] px-5 text-[11px] tracking-[0.16em] text-[var(--forest)]">+ Add Offer</Link>
        <Link href="/admin/gallery" className="inline-flex h-11 items-center border border-[var(--gold)] px-5 text-[11px] tracking-[0.16em] text-[var(--forest)]">+ Gallery</Link>
        <Link href="/admin/banners" className="inline-flex h-11 items-center border border-[var(--gold)] px-5 text-[11px] tracking-[0.16em] text-[var(--forest)]">Edit Homepage</Link>
      </div>
    </div>
  );
}
