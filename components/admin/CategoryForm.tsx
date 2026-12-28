"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { saveCategory, type CategoryInput } from "@/app/admin/(panel)/categories/actions";
import { uploadImage } from "@/lib/upload";
import { imageUrl } from "@/lib/utils";

const empty: CategoryInput = { name: "", position: 0, imagePath: null };

export default function CategoryForm({ initial = empty, parents = [] }: {
  initial?: CategoryInput;
  parents?: { id: string; name: string }[];
}) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, startSaving] = useTransition();

  async function pick(file?: File) {
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const imagePath = await uploadImage(file, "categories");
      setForm((f) => ({ ...f, imagePath }));
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    startSaving(async () => {
      const { error } = await saveCategory(form);
      if (error) return setMessage(error);
      setMessage("Saved ♥");
      if (!form.id) setForm(empty);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-[1fr_6rem] gap-2">
        <label>
          <span className="label">Name</span>
          <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          <span className="label">Position</span>
          <input className="input" type="number" value={form.position} onChange={(e) => setForm({ ...form, position: Number(e.target.value) })} />
        </label>
      </div>
      <label className="block">
        <span className="label">Inside which main category?</span>
        <select className="input" value={form.parentId ?? ""} onChange={(e) => setForm({ ...form, parentId: e.target.value })}>
          <option value="">None (this is a main category)</option>
          {parents.filter((p) => p.id !== form.id).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      {form.imagePath && (
        <div className="flex items-center gap-3">
          <Image src={imageUrl(form.imagePath)} alt="" width={80} height={80} className="size-20 rounded-xl object-cover" />
          <button type="button" className="font-bold text-red-700" onClick={() => setForm({ ...form, imagePath: null })}>Remove photo</button>
        </div>
      )}
      <p className="text-sm text-mocha">Photo size: 1000 × 1000 pixels (square), with no text on it.</p>
      <input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Category photo" className="block max-w-full"
        disabled={uploading} onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
      <div className="flex items-center gap-3">
        <button className="btn" disabled={saving || uploading} aria-busy={saving || uploading}>{uploading ? "Uploading…" : saving ? "Saving…" : "Save"}</button>
        {message && <p role="status" className="font-bold">{message}</p>}
      </div>
    </form>
  );
}
