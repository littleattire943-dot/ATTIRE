"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { BUCKET, slugify } from "@/lib/utils";

export type CategoryInput = { id?: string; name: string; position: number; imagePath: string | null };

export async function saveCategory(input: CategoryInput): Promise<{ error?: string }> {
  const { supabase } = await requireAdmin();
  const name = input.name.trim();
  const slug = slugify(name);
  if (!slug) return { error: "Use a name with English letters or numbers." };
  if (!Number.isInteger(input.position)) return { error: "Position must be a whole number." };
  if (input.imagePath && !/^categories\/[\w-]+\.(webp|jpg)$/.test(input.imagePath))
    return { error: "Invalid image path." };

  const row = { name, position: input.position, image_path: input.imagePath };
  let oldPath: string | null = null;
  let error;

  if (input.id) {
    const old = await supabase.from("categories").select("image_path").eq("id", input.id).single();
    if (old.error) return { error: old.error.message };
    oldPath = old.data.image_path;
    // The URL stays the same after a rename, so Google links keep working.
    ({ error } = await supabase.from("categories").update(row).eq("id", input.id));
  } else {
    ({ error } = await supabase.from("categories").insert({ ...row, slug }));
  }
  if (error) return { error: error.code === "23505" ? "A category with this name already exists." : error.message };

  if (oldPath && oldPath !== input.imagePath) await supabase.storage.from(BUCKET).remove([oldPath]);
  revalidatePath("/", "layout");
  return {};
}

export async function deleteCategory(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("categories").delete()
    .eq("id", String(formData.get("id"))).select("image_path").single();
  if (error) throw new Error(error.message);
  if (data.image_path) await supabase.storage.from(BUCKET).remove([data.image_path]);
  revalidatePath("/", "layout");
}
