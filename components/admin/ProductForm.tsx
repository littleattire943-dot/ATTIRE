"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveProduct, type ProductInput } from "@/app/admin/(panel)/products/actions";
import { AGES, categoryTree } from "@/lib/categories";
import { uploadImage } from "@/lib/upload";
import { BADGES, imageUrl } from "@/lib/utils";
import RichText from "./RichText";

const empty: ProductInput = {
  name: "", slug: "", description: "", price: 0, compareAt: null, categoryId: "", stock: 0,
  badges: [], isFeatured: false, isActive: true, seoTitle: "", seoDescription: "", variants: [], images: [],
};

export default function ProductForm({ categories, initial = empty }: {
  categories: { id: string; name: string; parentId: string | null }[];
  initial?: ProductInput;
}) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, startSaving] = useTransition();

  const set = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));
  const setVariant = (index: number, patch: Partial<ProductInput["variants"][number]>) =>
    set("variants", form.variants.map((v, i) => (i === index ? { ...v, ...patch } : v)));

  async function addImages(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setError("");
    try {
      for (const file of Array.from(files)) {
        const path = await uploadImage(file, "products");
        setForm((f) => ({ ...f, images: [...f.images, path] }));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    startSaving(async () => {
      const result = await saveProduct(form);
      if (result.error) {
        // Keep the new id so a retry updates the same product.
        if (result.id) set("id", result.id);
        setError(result.error);
      } else {
        router.push("/admin/products");
      }
    });
  }

  const text = (label: string, key: "name" | "slug" | "seoTitle", props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">
      <span className="label">{label}</span>
      <input className="input" value={form[key]} onChange={(e) => set(key, e.target.value)} {...props} />
    </label>
  );

  const number = (label: string, value: number | null, onChange: (n: number | null) => void, required = false) => (
    <label className="block">
      <span className="label">{label}</span>
      <input className="input" type="number" inputMode="numeric" min={0} step={1} required={required}
        value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} />
    </label>
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      <section className="card space-y-3">
        {text("Product name", "name", { required: true })}
        <RichText initial={initial.description} onChange={(html) => set("description", html)} />
        <label className="block">
          <span className="label">Category</span>
          <select className="input" value={form.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
            <option value="">No category</option>
            {categoryTree(categories).flatMap((m) => [
              <option key={m.id} value={m.id}>{m.name}</option>,
              ...m.children.map((c) => <option key={c.id} value={c.id}>— {c.name}</option>),
            ])}
          </select>
        </label>
        <label className="block">
          <span className="label">For</span>
          <select className="input" value={form.gender ?? ""} onChange={(e) => set("gender", e.target.value)}>
            <option value="">Not set</option>
            <option value="boys">Baby Boys</option>
            <option value="girls">Baby Girls</option>
            <option value="both">Boys and Girls</option>
          </select>
        </label>
      </section>

      <section className="card grid gap-3 sm:grid-cols-2">
        {number("Selling price (PKR)", form.price || null, (n) => set("price", n ?? 0), true)}
        {number("Old price, shown crossed out (optional)", form.compareAt, (n) => set("compareAt", n))}
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Sizes and stock</h2>
        {form.variants.length === 0 && number("Stock quantity", form.stock, (n) => set("stock", n ?? 0))}
        {form.variants.map((v, i) => (
          <div key={i} className="flex items-end gap-2">
            <label className="min-w-0 flex-1">
              <span className="label">Size</span>
              <input className="input" value={v.size} placeholder="0-3 months" onChange={(e) => setVariant(i, { size: e.target.value })} />
            </label>
            <div className="w-24">{number("Stock", v.stock, (n) => setVariant(i, { stock: n ?? 0 }))}</div>
            <button type="button" aria-label={`Remove size ${v.size}`} className="btn-light"
              onClick={() => set("variants", form.variants.filter((_, x) => x !== i))}>✕</button>
          </div>
        ))}
        <p className="label">Tap an age to add it as a size</p>
        <div className="flex flex-wrap gap-2">
          {AGES.map((a) => `${a} months`).map((size) => (
            <button key={size} type="button" className="btn-light" disabled={form.variants.some((v) => v.size === size)}
              onClick={() => set("variants", [...form.variants, { size, stock: 0 }])}>+ {size}</button>
          ))}
        </div>
        <button type="button" className="btn-light" onClick={() => set("variants", [...form.variants, { size: "", stock: 0 }])}>
          Add size
        </button>
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Photos</h2>
        <p className="text-sm text-mocha">Best size: 1200 × 1200 pixels (square). The first photo is the main one.</p>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {form.images.map((path, i) => (
            <li key={path} className="space-y-1">
              <Image src={imageUrl(path)} alt={`Product photo ${i + 1}`} width={200} height={200} className="aspect-square w-full rounded-xl object-cover" />
              {i === 0 ? <p className="text-center text-xs font-bold">Main</p> : (
                <button type="button" className="w-full text-xs font-bold underline"
                  onClick={() => set("images", [path, ...form.images.filter((p) => p !== path)])}>Make main</button>
              )}
              <button type="button" className="w-full text-xs font-bold text-red-700"
                onClick={() => set("images", form.images.filter((p) => p !== path))}>Remove</button>
            </li>
          ))}
        </ul>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={uploading}
          aria-label="Upload product photos" onChange={(e) => { addImages(e.target.files); e.target.value = ""; }} />
        {uploading && <p role="status">Uploading…</p>}
      </section>

      <section className="card space-y-3">
        <fieldset className="flex flex-wrap gap-4">
          <legend className="label">Badges and visibility</legend>
          {BADGES.map((b) => (
            <label key={b.value} className="flex min-h-11 items-center gap-2">
              <input type="checkbox" className="size-5" checked={form.badges.includes(b.value)}
                onChange={(e) => set("badges", e.target.checked ? [...form.badges, b.value] : form.badges.filter((x) => x !== b.value))} />
              {b.label}
            </label>
          ))}
          <label className="flex min-h-11 items-center gap-2">
            <input type="checkbox" className="size-5" checked={form.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} />
            Featured
          </label>
          <label className="flex min-h-11 items-center gap-2">
            <input type="checkbox" className="size-5" checked={form.isActive} onChange={(e) => set("isActive", e.target.checked)} />
            Visible in shop
          </label>
        </fieldset>
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Google search (optional)</h2>
        {text("Page URL (filled from the name if empty)", "slug", { placeholder: "baby-fur-carry-nest" })}
        {text("SEO title", "seoTitle", { maxLength: 70 })}
        <label className="block">
          <span className="label">Meta description</span>
          <textarea className="input" rows={3} maxLength={170} value={form.seoDescription}
            onChange={(e) => set("seoDescription", e.target.value)} />
        </label>
      </section>

      {error && <p role="alert" className="rounded-xl bg-beige p-3 font-bold">{error}</p>}
      <button className="btn w-full" disabled={saving || uploading} aria-busy={saving || uploading}>{saving ? "Saving…" : "Save product"}</button>
    </form>
  );
}
