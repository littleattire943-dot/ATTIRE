"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export async function saveSettings(_prev: string, form: FormData) {
  const { supabase } = await requireAdmin();
  const text = (k: string) => String(form.get(k) ?? "").trim() || null;
  const money = (k: string) => (text(k) === null ? null : Number(text(k)));
  const freeShipping = money("free_shipping_threshold");
  const fee = money("shipping_fee") ?? 0;
  if ([freeShipping ?? 0, fee].some((n) => !Number.isInteger(n) || n < 0)) return "Amounts must be whole numbers.";
  for (const k of ["instagram_url", "facebook_url"]) {
    if (text(k) && !text(k)!.startsWith("https://")) return "Social links must start with https://";
  }

  const { error } = await supabase.from("settings").update({
    store_name: text("store_name") ?? "LittleAttire.pk",
    whatsapp_number: text("whatsapp_number"),
    free_shipping_threshold: freeShipping,
    shipping_fee: fee,
    instagram_url: text("instagram_url"),
    facebook_url: text("facebook_url"),
    contact_email: text("contact_email"),
    support_hours: text("support_hours"),
    announcement: text("announcement"),
  }).eq("id", 1);
  if (error) return error.message;
  revalidatePath("/", "layout");
  return "Saved ♥";
}
