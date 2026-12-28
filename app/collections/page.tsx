import type { Metadata } from "next";
import CategoryGrid from "@/components/store/CategoryGrid";
import Shell from "@/components/store/Shell";
import { getCategories } from "@/lib/catalog";
import { categoryTree } from "@/lib/categories";

export const revalidate = 60;
export const metadata: Metadata = { title: "Categories", description: "Browse all baby clothing and accessory categories at LittleAttire.pk.", alternates: { canonical: "/collections" } };

export default async function CategoriesPage() {
  const tree = categoryTree(await getCategories());
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="mb-5 text-center text-3xl font-semibold">Categories</h1>
        {tree.length ? <CategoryGrid categories={tree} /> : <p className="card text-center">Categories are coming soon.</p>}
      </div>
    </Shell>
  );
}
