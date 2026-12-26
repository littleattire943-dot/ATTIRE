"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { cleanHtml } from "@/lib/content";
import { BUCKET, slugify } from "@/lib/utils";

export type PostInput = { id?: string; title: string; content: string; description: string; coverPath: string | null; published: boolean };

export async function savePost(input: PostInput): Promise<{ error?: string }> {
  const { supabase } = await requireAdmin();
  const title = input.title.trim();
  const slug = slugify(title);
  if (!slug) return { error: "Use a title with English letters or numbers." };
  if (input.coverPath && !/^blogs\/[\w-]+\.(webp|jpg)$/.test(input.coverPath)) return { error: "Invalid image path." };
  const row = {
    title, content: cleanHtml(input.content), seo_description: input.description.trim() || null,
    cover_path: input.coverPath, is_published: input.published,
  };
  const old = input.id
    ? (await supabase.from("blogs").select("cover_path").eq("id", input.id).single()).data?.cover_path
    : null;
  // The URL stays the same when the title changes, so shared links keep working.
  const { error } = input.id
    ? await supabase.from("blogs").update(row).eq("id", input.id)
    : await supabase.from("blogs").insert({ ...row, slug });
  if (error) return { error: error.code === "23505" ? "A post with this title already exists." : error.message };
  if (old && old !== input.coverPath) await supabase.storage.from(BUCKET).remove([old]);
  revalidatePath("/", "layout");
  return {};
}

export async function deletePost(form: FormData) {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("blogs").delete().eq("id", String(form.get("id"))).select("cover_path").single();
  if (error) throw new Error(error.message);
  if (data.cover_path) await supabase.storage.from(BUCKET).remove([data.cover_path]);
  revalidatePath("/", "layout");
}
