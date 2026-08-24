import { MediaImage } from "@/components/ui/media-image";
import { EmptyState } from "@/components/ui/states";
import { getGalleryItems } from "@/lib/queries/public";

export const metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const items = await getGalleryItems();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
      <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold-deep)]">Boutique</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--forest)]">Gallery</h1>
      {items.length ? (
        <div className="mt-10 columns-2 gap-3 md:columns-3">
          {items.map((item) => (
            <figure key={item.id} className="mb-3 break-inside-avoid">
              <div className="relative aspect-[3/4]">
                <MediaImage src={item.image_url} alt={item.title || "Gallery"} fill sizes="33vw" />
              </div>
              {item.title ? (
                <figcaption className="mt-2 text-sm text-[var(--forest)]">{item.title}</figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : (
        <EmptyState title="Gallery coming soon." />
      )}
    </div>
  );
}
