"use client";

import { useState } from "react";
import { MediaImage } from "@/components/ui/media-image";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/database";

export function ProductGallery({
  images,
  name,
}: {
  images: ProductImage[];
  name: string;
}) {
  const list = images.length
    ? images
    : [
        {
          id: "fallback",
          product_id: "",
          image_url: "/placeholders/hero.svg",
          display_order: 0,
          created_at: "",
        },
      ];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex snap-x snap-mandatory overflow-x-auto md:hidden">
        {list.map((image, i) => (
          <div
            key={image.id}
            className="relative aspect-[3/4] min-w-full snap-center bg-[var(--ivory-deep)]"
          >
            <MediaImage
              src={image.image_url}
              alt={`${name} ${i + 1}`}
              fill
              sizes="100vw"
              priority={i === 0}
            />
          </div>
        ))}
      </div>

      <div className="relative hidden aspect-[3/4] overflow-hidden bg-[var(--ivory-deep)] md:block">
        <MediaImage
          src={list[active]?.image_url}
          alt={`${name} ${active + 1}`}
          fill
          sizes="50vw"
          priority
          zoom
        />
      </div>

      {list.length > 1 ? (
        <div className="hidden gap-2 md:flex">
          {list.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                "relative h-20 w-16 overflow-hidden border",
                i === active ? "border-[var(--gold)]" : "border-transparent opacity-70",
              )}
            >
              <MediaImage src={image.image_url} alt="" fill sizes="64px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
