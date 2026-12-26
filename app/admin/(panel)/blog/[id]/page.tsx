import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { requireAdmin } from "@/lib/auth";

export default async function PostEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  if (id === "new") return <PostForm />;
  const { data: p } = await supabase.from("blogs").select("*").eq("id", id).maybeSingle();
  if (!p) notFound();
  return <PostForm initial={{ id: p.id, title: p.title, content: p.content, description: p.seo_description ?? "", coverPath: p.cover_path, published: p.is_published }} />;
}
