"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Heart, Menu, Search, X } from "lucide-react";
import { BRAND_NAME } from "@/lib/constants";
import { useSaved } from "@/components/public/saved-provider";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/offers", label: "Offers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useSaved();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    setSearchOpen(false);
    setOpen(false);
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--ivory)]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-[4.5rem]">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-serif text-lg tracking-[0.18em] text-[var(--forest)] md:static md:translate-x-0 md:text-xl"
        >
          {BRAND_NAME}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-[11px] tracking-[0.2em] uppercase text-[var(--charcoal)] hover:text-[var(--forest)]",
                pathname === item.href && "text-[var(--forest)]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <button
            type="button"
            className="hidden h-11 w-11 items-center justify-center md:inline-flex"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="h-4 w-4" />
          </button>
          <Link
            href="/saved"
            className="relative inline-flex h-11 w-11 items-center justify-center"
            aria-label="Saved styles"
          >
            <Heart className="h-5 w-5" strokeWidth={1.4} />
            {count > 0 ? (
              <span className="absolute right-1.5 top-1.5 h-4 min-w-4 rounded-full bg-[var(--burgundy)] px-1 text-[9px] leading-4 text-white">
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      {searchOpen ? (
        <form onSubmit={onSearch} className="hidden border-t border-[var(--line)] px-4 py-3 md:block">
          <div className="mx-auto flex max-w-6xl gap-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search styles, colours, fabrics…"
              className="h-11 flex-1 border border-[var(--line)] bg-white px-3 text-sm"
              aria-label="Search products"
            />
            <button type="submit" className="h-11 bg-[var(--forest)] px-5 text-[11px] tracking-[0.2em] text-[var(--ivory)]">
              SEARCH
            </button>
          </div>
        </form>
      ) : null}

      {open ? (
        <div className="border-t border-[var(--line)] bg-[var(--ivory)] px-4 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.18em] uppercase text-[var(--forest)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <form onSubmit={onSearch} className="mt-6 flex gap-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the collection"
              className="h-11 flex-1 border border-[var(--line)] bg-white px-3 text-sm"
              aria-label="Search products"
            />
            <button type="submit" className="h-11 bg-[var(--forest)] px-4 text-[11px] tracking-[0.16em] text-[var(--ivory)]">
              GO
            </button>
          </form>
        </div>
      ) : null}
    </header>
  );
}
