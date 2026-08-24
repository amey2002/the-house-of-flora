import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { getShopSettings } from "@/lib/queries/public";

export default async function StoreLayout({ children }: LayoutProps<"/">) {
  const shop = await getShopSettings();
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter shop={shop} />
    </>
  );
}
