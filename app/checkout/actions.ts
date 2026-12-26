"use server";

import { revalidatePath } from "next/cache";
import { isDemo } from "@/lib/catalog";
import type { CartItem } from "@/lib/cart";
import { createClient } from "@/lib/supabase/server";

export async function placeOrder(form: FormData, items: CartItem[]): Promise<{ number?: number; error?: string }> {
  if (isDemo) return { error: "Preview mode: connect Supabase to take orders." };
  const text = (k: string) => String(form.get(k) ?? "");
  if (text("website")) return { error: "Could not place the order." }; // hidden field only bots fill

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("place_order", {
    p_name: text("name"), p_phone: text("phone"), p_email: text("email"),
    p_address: text("address"), p_city: text("city"), p_notes: text("notes"), p_items: items,
  });
  if (error) {
    // P0001 = our own readable messages from the database.
    if (error.code !== "P0001") console.error("place_order:", error.message);
    return { error: error.code === "P0001" ? error.message : "Could not place the order. Please try again or message us on WhatsApp." };
  }
  revalidatePath("/", "layout");
  return { number: Number(data) };
}
