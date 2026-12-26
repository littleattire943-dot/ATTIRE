import Link from "next/link";
import DeleteButton from "@/components/admin/DeleteButton";
import { requireAdmin } from "@/lib/auth";
import { deletePost } from "./actions";

export default async function AdminBlogPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("blogs").select("id, title, is_published").order("created_at", { ascending: false });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Blog</h1>
        <Link href="/admin/blog/new" className="btn">New post</Link>
      </div>
      {error && <p role="alert" className="card">{error.message}</p>}
      {data?.length === 0 && <p className="card">No posts yet.</p>}
      {data?.map((p) => (
        <div key={p.id} className="card flex flex-wrap items-center gap-3">
          <p className="min-w-0 flex-1 font-bold">{p.title}{!p.is_published && <span className="font-normal text-mocha"> · Draft</span>}</p>
          <Link href={`/admin/blog/${p.id}`} className="btn-light">Edit</Link>
          <DeleteButton action={deletePost} id={p.id} name={p.title} />
        </div>
      ))}
    </div>
  );
}
