"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function SearchForm({ q }: { q: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <form role="search" className="flex gap-2" onSubmit={(e) => {
      e.preventDefault();
      const value = String(new FormData(e.currentTarget).get("q") ?? "");
      start(() => router.push(`/admin/products?q=${encodeURIComponent(value)}`));
    }}>
      <input className="input" name="q" defaultValue={q} placeholder="Search by name" aria-label="Search products" />
      <button className="btn-light" disabled={pending} aria-busy={pending}>Search</button>
    </form>
  );
}
