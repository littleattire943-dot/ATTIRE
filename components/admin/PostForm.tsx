"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { savePost, type PostInput } from "@/app/admin/(panel)/blog/actions";
import { uploadImage } from "@/lib/upload";
import { imageUrl } from "@/lib/utils";
import RichText from "./RichText";

const empty: PostInput = { title: "", content: "", description: "", coverPath: null, published: false };

export default function PostForm({ initial = empty }: { initial?: PostInput }) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, startSaving] = useTransition();

  async function pick(file?: File) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const coverPath = await uploadImage(file, "blogs");
      setForm((f) => ({ ...f, coverPath }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form className="card space-y-3" onSubmit={(e) => {
      e.preventDefault();
      setError("");
      startSaving(async () => {
        const res = await savePost(form);
        if (res.error) return setError(res.error);
        router.push("/admin/blog");
      });
    }}>
      <label className="block">
        <span className="label">Title</span>
        <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      </label>
      <RichText label="Post text" initial={initial.content} onChange={(content) => setForm((f) => ({ ...f, content }))} />
      <label className="block">
        <span className="label">Short description for Google (optional)</span>
        <textarea className="input" rows={2} maxLength={170} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </label>
      {form.coverPath && (
        <>
          <Image src={imageUrl(form.coverPath)} alt="Cover" width={400} height={300} className="h-auto w-full max-w-sm rounded-2xl" />
          <button type="button" className="font-bold text-red-700" onClick={() => setForm({ ...form, coverPath: null })}>Remove photo</button>
        </>
      )}
      <p className="text-sm text-mocha">Cover photo size: 1200 × 800 pixels.</p>
      <input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Cover photo" className="block max-w-full"
        disabled={uploading} onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
      <label className="flex min-h-11 items-center gap-2">
        <input type="checkbox" className="size-5" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
        Published (visible on website)
      </label>
      {error && <p role="alert" className="rounded-xl bg-beige p-3 font-bold">{error}</p>}
      <button className="btn w-full" disabled={saving || uploading} aria-busy={saving || uploading}>{uploading ? "Uploading…" : saving ? "Saving…" : "Save post"}</button>
    </form>
  );
}
