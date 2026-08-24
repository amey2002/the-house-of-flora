import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/queries/admin";
import { BRAND_NAME } from "@/lib/constants";

const LINKS = [
  ["/admin/dashboard", "Dashboard"],
  ["/admin/products", "Products"],
  ["/admin/categories", "Categories"],
  ["/admin/banners", "Banners"],
  ["/admin/offers", "Offers"],
  ["/admin/gallery", "Gallery"],
  ["/admin/shop-settings", "Shop settings"],
] as const;

export default async function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  const { isAdmin } = await requireAdmin();
  if (!isAdmin) redirect("/admin/login");
  return (
    <div className="min-h-screen bg-[var(--ivory)] md:grid md:grid-cols-[220px_1fr]">
      <aside className="border-b border-[var(--line)] bg-[var(--forest)] px-4 py-5 text-[var(--ivory)] md:border-b-0 md:border-r md:border-white/10">
        <p className="font-serif text-lg tracking-[0.12em]">{BRAND_NAME}</p>
        <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[var(--gold)]">Admin</p>
        <nav className="mt-6 flex gap-3 overflow-x-auto md:flex-col md:gap-2">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="whitespace-nowrap py-2 text-[11px] tracking-[0.16em] uppercase text-[var(--ivory)]/80 hover:text-[var(--gold)]">
              {label}
            </Link>
          ))}
        </nav>
        <p className="mt-8 hidden text-[10px] text-white/40 md:block">Created by Amey</p>
      </aside>
      <div className="p-4 md:p-8">{children}</div>
      <p className="px-4 pb-4 text-right text-[10px] text-neutral-400 md:hidden">Created by Amey</p>
    </div>
  );
}
