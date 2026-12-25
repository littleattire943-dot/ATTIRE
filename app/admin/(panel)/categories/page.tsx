import { requireAdmin } from "@/lib/auth";
import CategoryForm from "@/components/admin/CategoryForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteCategory } from "./actions";

export default async function CategoriesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("categories").select("*").order("position").order("name");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Categories</h1>
      {error && <p role="alert" className="card">{error.message}</p>}
      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">Add category</h2>
        <CategoryForm />
      </section>
      {data?.map((c) => (
        <section key={c.id} className="card space-y-2">
          <h2 className="text-lg font-semibold">{c.name}</h2>
          <CategoryForm initial={{ id: c.id, name: c.name, position: c.position, imagePath: c.image_path }} />
          <DeleteButton action={deleteCategory} id={c.id} name={c.name} />
        </section>
      ))}
    </div>
  );
}
