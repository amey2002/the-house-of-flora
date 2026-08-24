import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse bg-[var(--ivory-deep)]", className)} />;
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <h2 className="font-serif text-2xl text-[var(--forest)]">{title}</h2>
      {description ? (
        <p className="max-w-md text-sm text-neutral-600">{description}</p>
      ) : null}
      {action}
    </div>
  );
}

export function GoldRule({ className }: { className?: string }) {
  return (
    <div
      className={cn("mx-auto h-px w-16 bg-[var(--gold)]", className)}
      aria-hidden
    />
  );
}
