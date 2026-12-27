import { requireAdmin } from "@/lib/auth";
import ProductForm from "@/components/admin/ProductForm";

export default async function NewProductPage() {
  const { supabase } = await requireAdmin();
  const { data: categories } = await supabase.from("categories").select("*").order("position").order("name");
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Add product</h1>
      <ProductForm categories={(categories ?? []).map((c) => ({ id: c.id, name: c.name, parentId: c.parent_id ?? null }))} />
    </>
  );
}
