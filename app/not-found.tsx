import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h1 className="font-serif text-4xl text-[var(--forest)]">Page not found.</h1>
      <p className="mt-3 text-sm text-neutral-600">This style or page is not available.</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center border border-[var(--gold)] px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--forest)]">
        Back home
      </Link>
    </div>
  );
}
