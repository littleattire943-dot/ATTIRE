"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { saveHero, type HeroInput } from "@/app/admin/(panel)/hero/actions";
import { uploadImage } from "@/lib/upload";
import { imageUrl } from "@/lib/utils";

const fields = [
  ["heading", "Heading"],
  ["subheading", "Small text"],
  ["ctaLabel", "Button text (default: Shop Now)"],
  ["ctaHref", "Button link (example: /sale)"],
] as const;

export default function HeroForm({ initial }: { initial: HeroInput }) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, startSaving] = useTransition();

  async function pick(file?: File) {
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const imagePath = await uploadImage(file, "banners");
      setForm((f) => ({ ...f, imagePath }));
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form className="card space-y-3" onSubmit={(e) => {
      e.preventDefault();
      setMessage("");
      startSaving(async () => {
        const res = await saveHero(form);
        if (res.error) return setMessage(res.error);
        setForm((f) => ({ ...f, id: res.id }));
        setMessage("Saved ♥");
      });
    }}>
      {fields.map(([key, label]) => (
        <label key={key} className="block">
          <span className="label">{label}</span>
          <input className="input" required={key === "heading"} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        </label>
      ))}
      {form.imagePath && (
        <>
          <Image src={imageUrl(form.imagePath)} alt="Current banner" width={400} height={400} className="h-auto w-full max-w-sm rounded-2xl" />
          <button type="button" className="font-bold text-red-700" onClick={() => setForm({ ...form, imagePath: null })}>Remove photo</button>
        </>
      )}
      <p className="text-sm text-mocha">Photo 1080 × 1350 works best. Without one, the files in public/images are used.</p>
      <input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Banner photo" className="block max-w-full"
        disabled={uploading} onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
      <button className="btn w-full" disabled={saving || uploading}>{uploading ? "Uploading…" : saving ? "Saving…" : "Save"}</button>
      {message && <p role="status" className="font-bold">{message}</p>}
    </form>
  );
}
