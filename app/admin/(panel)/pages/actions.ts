"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { cleanHtml, POLICIES } from "@/lib/content";

export async function savePolicy(slug: string, html: string) {
  const { supabase } = await requireAdmin();
  if (!Object.hasOwn(POLICIES, slug)) return "Unknown page.";
  const content = cleanHtml(html);
  if (!content.replace(/<[^>]+>|&nbsp;/g, "").trim()) return "The page cannot be empty.";
  const { error } = await supabase.from("pages").upsert({ slug, content, updated_at: new Date().toISOString() });
  if (error) return error.message;
  revalidatePath("/", "layout");
  return "Saved ♥";
}
