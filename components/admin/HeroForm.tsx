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

  async function pick(key: "imagePath" | "mobilePath", file?: File) {
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const path = await uploadImage(file, "banners");
      setForm((f) => ({ ...f, [key]: path }));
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
      {([["imagePath", "Computer banner (1920 × 800)"], ["mobilePath", "Phone banner (1080 × 1350)"]] as const).map(([key, label]) => (
        <fieldset key={key} className="space-y-2 rounded-2xl bg-cream p-3">
          <legend className="label">{label}</legend>
          {form[key] && (
            <>
              <Image src={imageUrl(form[key])} alt={label} width={400} height={400} className="h-auto w-full max-w-sm rounded-2xl" />
              <button type="button" className="font-bold text-red-700" onClick={() => setForm({ ...form, [key]: null })}>Remove photo</button>
            </>
          )}
          <input type="file" accept="image/jpeg,image/png,image/webp" aria-label={label} className="block max-w-full"
            disabled={uploading} onChange={(e) => { pick(key, e.target.files?.[0]); e.target.value = ""; }} />
        </fieldset>
      ))}
      <label className="flex min-h-11 items-center gap-2">
        <input type="checkbox" className="size-5" checked={form.showText} onChange={(e) => setForm({ ...form, showText: e.target.checked })} />
        Show heading and button on top of the image
      </label>
      <p className="text-sm text-mocha">Leave unticked if your text is already designed inside the image.</p>
      <button className="btn w-full" disabled={saving || uploading} aria-busy={saving || uploading}>{uploading ? "Uploading…" : saving ? "Saving…" : "Save"}</button>
      {message && <p role="status" className="font-bold">{message}</p>}
    </form>
  );
}
