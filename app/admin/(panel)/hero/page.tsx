import HeroForm from "@/components/admin/HeroForm";
import { requireAdmin } from "@/lib/auth";

export default async function HeroPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("banners").select("*").order("position").limit(1).maybeSingle();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Homepage banner</h1>
      <HeroForm initial={{
        id: data?.id, heading: data?.heading ?? "Perfect for Every Little One", subheading: data?.subheading ?? "",
        ctaLabel: data?.cta_label ?? "", ctaHref: data?.cta_href ?? "", imagePath: data?.image_path ?? null, mobilePath: data?.mobile_image_path ?? null, showText: data?.show_text ?? false,
      }} />
    </div>
  );
}
