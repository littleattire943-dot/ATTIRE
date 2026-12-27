"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { BUCKET } from "@/lib/utils";

export type HeroInput = { id?: string; heading: string; subheading: string; ctaLabel: string; ctaHref: string; imagePath: string | null; mobilePath: string | null; showText: boolean };

export async function saveHero(input: HeroInput): Promise<{ id?: string; error?: string }> {
  const { supabase } = await requireAdmin();
  const href = input.ctaHref.trim();
  if (!input.heading.trim()) return { error: "Heading is required." };
  if (href && !/^\/(?!\/)/.test(href)) return { error: "Button link must be a page on your site, for example /sale" };
  const paths = [input.imagePath, input.mobilePath];
  if (paths.some((p) => p && !/^banners\/[\w-]+\.(webp|jpg)$/.test(p))) return { error: "Invalid image path." };

  const row = {
    heading: input.heading.trim(), subheading: input.subheading.trim() || null,
    cta_label: input.ctaLabel.trim() || null, cta_href: href || null, image_path: input.imagePath, mobile_image_path: input.mobilePath, show_text: input.showText, is_active: true,
  };
  const old = input.id
    ? (await supabase.from("banners").select("*").eq("id", input.id).single()).data
    : null;
  const query = input.id ? supabase.from("banners").update(row).eq("id", input.id) : supabase.from("banners").insert(row);
  const { data, error } = await query.select("id").single();
  if (error) {
    const missing = /mobile_image_path|show_text/.test(error.message);
    return { error: missing ? "Run supabase/phase5.sql in Supabase first." : error.message };
  }
  const unused = [old?.image_path, old?.mobile_image_path].filter((p): p is string => !!p && !paths.includes(p));
  if (unused.length) await supabase.storage.from(BUCKET).remove(unused);
  revalidatePath("/", "layout");
  return { id: data.id };
}
