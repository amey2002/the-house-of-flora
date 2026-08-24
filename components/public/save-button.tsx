"use client";

import { Heart } from "lucide-react";
import { useSaved } from "@/components/public/saved-provider";
import { cn } from "@/lib/utils";

export function SaveButton({
  productId,
  className,
  label,
}: {
  productId: string;
  className?: string;
  label?: boolean;
}) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(productId);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
      }}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved" : "Save style"}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-[var(--burgundy)] transition-opacity hover:opacity-80",
        className,
      )}
    >
      <Heart
        className={cn("h-5 w-5", saved && "fill-current")}
        strokeWidth={1.4}
      />
      {label ? (
        <span className="text-[11px] tracking-[0.18em] uppercase">
          {saved ? "Saved" : "Save"}
        </span>
      ) : null}
    </button>
  );
}
