import { requireAdmin } from "@/lib/auth";
import CategoryForm from "@/components/admin/CategoryForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { categoryTree } from "@/lib/categories";
import { deleteCategory } from "./actions";

export default async function CategoriesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("categories").select("*").order("position").order("name");

  type Row = { id: string; name: string; position: number; image_path: string | null; parent_id?: string | null };
  const list = ((data ?? []) as Row[]).map((c) => ({ ...c, parentId: c.parent_id ?? null }));
  const tree = categoryTree(list);
  const parents = tree.map(({ id, name }) => ({ id, name }));
  const row = (c: (typeof list)[number], sub = false) => (
    <details key={c.id} className={`card ${sub ? "ml-6" : ""}`}>
      <summary className="min-h-8 cursor-pointer font-bold">{c.name}</summary>
      <div className="mt-3 space-y-2">
        <CategoryForm parents={parents} initial={{ id: c.id, name: c.name, position: c.position, imagePath: c.image_path, parentId: c.parentId ?? "", hadParent: !!c.parentId }} />
        <DeleteButton action={deleteCategory} id={c.id} name={c.name} />
      </div>
    </details>
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Categories</h1>
      {error && <p role="alert" className="card">{error.message}</p>}
      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">Add category</h2>
        <CategoryForm parents={parents} />
      </section>
      <p className="text-mocha">Tap a name to edit it.</p>
      {tree.map((m) => (
        <div key={m.id} className="space-y-2">
          {row(m)}
          {m.children.map((c) => row(c, true))}
        </div>
      ))}
    </div>
  );
}
