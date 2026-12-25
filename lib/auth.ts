import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Call in every admin page and server action. The database (RLS) enforces this too.
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") redirect("/admin/login?error=not-admin");

  return { supabase, user };
}
