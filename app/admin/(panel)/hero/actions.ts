"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { BUCKET } from "@/lib/utils";

export type HeroInput = { id?: string; heading: string; subheading: string; ctaLabel: string; ctaHref: string; imagePath: string | null };

export async function saveHero(input: HeroInput): Promise<{ id?: string; error?: string }> {
  const { supabase } = await requireAdmin();
  const href = input.ctaHref.trim();
  if (!input.heading.trim()) return { error: "Heading is required." };
  if (href && !/^\/(?!\/)/.test(href)) return { error: "Button link must be a page on your site, for example /sale" };
  if (input.imagePath && !/^banners\/[\w-]+\.(webp|jpg)$/.test(input.imagePath)) return { error: "Invalid image path." };

  const row = {
    heading: input.heading.trim(), subheading: input.subheading.trim() || null,
    cta_label: input.ctaLabel.trim() || null, cta_href: href || null, image_path: input.imagePath, is_active: true,
  };
  const old = input.id
    ? (await supabase.from("banners").select("image_path").eq("id", input.id).single()).data?.image_path
    : null;
  const query = input.id ? supabase.from("banners").update(row).eq("id", input.id) : supabase.from("banners").insert(row);
  const { data, error } = await query.select("id").single();
  if (error) return { error: error.message };
  if (old && old !== input.imagePath) await supabase.storage.from(BUCKET).remove([old]);
  revalidatePath("/", "layout");
  return { id: data.id };
}
