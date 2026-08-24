import Link from "next/link";
import { MediaImage } from "@/components/ui/media-image";
import { GoldRule } from "@/components/ui/states";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants";
import type { Banner } from "@/types/database";

export function HeroBanner({ banners }: { banners: Banner[] }) {
  const banner = banners[0];
  const title = banner?.title || BRAND_NAME;
  const subtitle = banner?.subtitle || BRAND_TAGLINE;
  const description =
    banner?.description || "Discover elegant styles curated specially for you.";
  const href = banner?.button_link || "/shop";
  const cta = banner?.button_text || "Explore Collection";
  const image = banner?.image_url || "/placeholders/hero.svg";

  return (
    <section className="relative min-h-[78vh] overflow-hidden bg-[var(--forest)] text-[var(--ivory)] md:min-h-[86vh]">
      <MediaImage
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--forest-deep)]/90 via-[var(--forest)]/35 to-transparent" />
      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col items-center justify-end px-6 pb-16 text-center md:min-h-[86vh] md:items-start md:pb-24 md:text-left">
        <p className="text-[11px] tracking-[0.42em] text-[var(--gold)]">{subtitle}</p>
        <GoldRule className="mx-0 my-5 bg-[var(--gold)] md:mx-0" />
        <h1 className="max-w-xl font-serif text-4xl leading-tight md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ivory)]/85 md:text-base">
          {description}
        </p>
        <Link
          href={href}
          className="mt-8 inline-flex h-12 items-center border border-[var(--gold)] px-8 text-[11px] tracking-[0.24em] uppercase text-[var(--ivory)] hover:bg-[var(--gold)] hover:text-[var(--forest-deep)]"
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}
