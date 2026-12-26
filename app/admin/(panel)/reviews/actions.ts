"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export async function addReview(_prev: string, form: FormData) {
  const { supabase } = await requireAdmin();
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const rating = Number(text("rating"));
  if (!text("customer_name") || !text("body")) return "Name and review are required.";
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return "Choose 1 to 5 stars.";
  const { error } = await supabase.from("reviews")
    .insert({ customer_name: text("customer_name"), city: text("city") || null, rating, body: text("body") });
  if (error) return error.message;
  revalidatePath("/", "layout");
  return "Saved ♥";
}

export async function deleteReview(form: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("reviews").delete().eq("id", String(form.get("id")));
  if (error) throw new Error(error.message);
  revalidatePath("/", "layout");
}
