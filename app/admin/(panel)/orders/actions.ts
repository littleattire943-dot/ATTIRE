"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { ORDER_STATUSES } from "@/lib/utils";

export async function updateStatus(_prev: string, form: FormData) {
  const { supabase } = await requireAdmin();
  const status = String(form.get("status"));
  if (!ORDER_STATUSES.includes(status as (typeof ORDER_STATUSES)[number])) return "Unknown status.";
  const { error } = await supabase.from("orders").update({ status }).eq("id", String(form.get("id")));
  if (error) return error.code === "23514" ? "Not enough stock to re-open this order." : error.message;
  revalidatePath("/", "layout");
  return "Saved ♥";
}
