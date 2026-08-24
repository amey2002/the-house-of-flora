"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductWithRelations } from "@/types/database";

export function ProductOptions({ product }: { product: ProductWithRelations }) {
  const sizes = product.sizes.filter((s) => s.available);
  const colors = product.colors.filter((c) => c.available);
  const [size, setSize] = useState(sizes[0]?.size ?? "");
  const [color, setColor] = useState(colors[0]?.color_name ?? "");

  return (
    <div className="mt-8 space-y-6">
      {colors.length ? (
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">Colour</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setColor(c.color_name)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 border px-3 text-sm",
                  color === c.color_name ? "border-[var(--gold)]" : "border-[var(--line)]",
                )}
              >
                {c.color_code ? (
                  <span className="h-4 w-4 rounded-full border border-black/10" style={{ background: c.color_code }} />
                ) : null}
                {c.color_name}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {sizes.length ? (
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSize(s.size)}
                className={cn(
                  "inline-flex h-11 min-w-11 items-center justify-center border px-3 text-sm",
                  size === s.size ? "border-[var(--gold)] bg-[var(--forest)] text-[var(--ivory)]" : "border-[var(--line)]",
                )}
              >
                {s.size}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
