"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BRAND_NAME } from "@/lib/constants";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: String(form.get("email") ?? ""),
        password: String(form.get("password") ?? ""),
      });
      if (authError) throw authError;
      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in. Check your details or Supabase setup.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm border border-[var(--line)] bg-white p-8">
        <p className="text-center font-serif text-2xl tracking-[0.12em] text-[var(--forest)]">{BRAND_NAME}</p>
        <p className="mt-2 text-center text-[11px] tracking-[0.24em] uppercase text-[var(--gold-deep)]">Admin</p>
        <label className="mt-8 block text-[11px] tracking-[0.18em] uppercase text-[var(--forest)]">Email</label>
        <input name="email" type="email" required className="mt-2 h-11 w-full border border-[var(--line)] px-3 text-sm" />
        <label className="mt-4 block text-[11px] tracking-[0.18em] uppercase text-[var(--forest)]">Password</label>
        <input name="password" type="password" required className="mt-2 h-11 w-full border border-[var(--line)] px-3 text-sm" />
        {error ? <p className="mt-4 text-sm text-[var(--burgundy)]">{error}</p> : null}
        <button type="submit" disabled={loading} className="mt-6 h-11 w-full bg-[var(--forest)] text-[11px] tracking-[0.2em] text-[var(--ivory)]">
          {loading ? "SIGNING IN…" : "SIGN IN"}
        </button>
        <p className="mt-6 text-center text-[10px] text-neutral-400">Created by Amey</p>
      </form>
    </div>
  );
}
