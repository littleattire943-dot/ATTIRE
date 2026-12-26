"use server";

import { isDemo } from "@/lib/catalog";
import { createClient } from "@/lib/supabase/server";
import { formatPKR } from "@/lib/utils";

export async function trackOrder(_prev: string, form: FormData) {
  if (isDemo) return "Preview mode: connect Supabase to track orders.";
  const number = Number(form.get("number"));
  if (!Number.isSafeInteger(number) || number < 1) return "Enter your order number.";
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("track_order", { p_number: number, p_phone: String(form.get("phone") ?? "") });
  if (error) return "Could not check right now. Please try again.";
  if (!data) return "No order found. Check the order number and mobile number.";
  const items = (data.items as { name: string; size: string | null; quantity: number }[])
    .map((i) => `${i.quantity} × ${i.name}${i.size ? ` (${i.size})` : ""}`).join(", ");
  return `Order ${number} is ${String(data.status).toUpperCase()}. ${items}. Total ${formatPKR(data.total)}.`;
}
