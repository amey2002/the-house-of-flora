import Link from "next/link";
import { requireAdmin } from "@/lib/queries/admin";
import { redirect } from "next/navigation";

export default async function AdminPlaceholder({
  title,
}: {
  title: string;
}) {
  const { isAdmin } = await requireAdmin();
  if (!isAdmin) redirect("/admin/login");
  return (
    <div>
      <h1 className="font-serif text-3xl text-[var(--forest)]">{title}</h1>
      <p className="mt-3 text-sm text-neutral-600">Connect Supabase, then add and edit items here.</p>
      <Link href="/admin/dashboard" className="mt-6 inline-flex h-11 items-center border border-[var(--gold)] px-5 text-[11px] tracking-[0.16em] text-[var(--forest)]">
        Back to dashboard
      </Link>
    </div>
  );
}
