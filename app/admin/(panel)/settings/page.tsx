import ActionForm from "@/components/admin/ActionForm";
import { requireAdmin } from "@/lib/auth";
import { saveSettings } from "./actions";

const fields = [
  ["store_name", "Store name", "text"],
  ["whatsapp_number", "WhatsApp number (example 03001234567)", "tel"],
  ["free_shipping_threshold", "Free shipping above (PKR, empty for none)", "number"],
  ["shipping_fee", "Delivery charge (PKR)", "number"],
  ["announcement", "Top bar message (empty for automatic)", "text"],
  ["support_hours", "Support hours", "text"],
  ["contact_email", "Contact email", "email"],
  ["instagram_url", "Instagram link", "url"],
  ["facebook_url", "Facebook link", "url"],
] as const;

export default async function SettingsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("settings").select("*").eq("id", 1).single();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      {error ? <p role="alert" className="card">{error.message}</p> : (
        <ActionForm action={saveSettings}>
          {fields.map(([name, label, type]) => (
            <label key={name} className="block">
              <span className="label">{label}</span>
              <input className="input" name={name} type={type} min={type === "number" ? 0 : undefined} defaultValue={data[name] ?? ""} />
            </label>
          ))}
        </ActionForm>
      )}
    </div>
  );
}
