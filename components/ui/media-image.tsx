"use client";

import Image from "next/image";
import { cn, isRemoteImage } from "@/lib/utils";

export function MediaImage({
  src,
  alt,
  className,
  fill,
  sizes,
  priority,
  zoom,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  zoom?: boolean;
}) {
  const url = src || "/placeholders/hero.svg";
  const isSvg = url.endsWith(".svg");
  const remote = isRemoteImage(url);

  if (!fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={url} alt={alt} className={cn("h-full w-full object-cover", className)} loading={priority ? "eager" : "lazy"} />
    );
  }

  if (isSvg || !remote) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt={alt}
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          zoom && "transition-transform duration-500 hover:scale-[1.03]",
          className,
        )}
        loading={priority ? "eager" : "lazy"}
      />
    );
  }

  return (
    <Image
      src={url}
      alt={alt}
      fill
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      className={cn(
        "object-cover",
        zoom && "transition-transform duration-500 hover:scale-[1.03]",
        className,
      )}
      priority={priority}
    />
  );
}
