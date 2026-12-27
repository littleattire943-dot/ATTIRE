import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const [{ data: p }, { data: categories }] = await Promise.all([
    supabase.from("products")
      .select("*, product_variants(size, stock, position), product_images(path, position)")
      .eq("id", id).maybeSingle(),
    supabase.from("categories").select("*").order("position").order("name"),
  ]);
  if (!p) notFound();

  const byPosition = (a: { position: number }, b: { position: number }) => a.position - b.position;

  const variants = [...p.product_variants].sort(byPosition).map((v) => ({ size: v.size, stock: v.stock }));

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Edit product</h1>
      <ProductForm
        categories={(categories ?? []).map((c) => ({ id: c.id, name: c.name, parentId: c.parent_id ?? null }))}
        initial={{
          id: p.id,
          name: p.name,
          slug: p.slug,
          description: p.description,
          price: p.price,
          compareAt: p.compare_at_price,
          categoryId: p.category_id ?? "",
          stock: p.stock,
          gender: p.gender ?? "",
          hadGender: !!p.gender,
          badges: p.badges,
          isFeatured: p.is_featured,
          isActive: p.is_active,
          seoTitle: p.seo_title ?? "",
          seoDescription: p.seo_description ?? "",
          variants,
          loaded: { stock: p.stock, variants },
          images: [...p.product_images].sort(byPosition).map((i) => i.path),
        }}
      />
    </>
  );
}
