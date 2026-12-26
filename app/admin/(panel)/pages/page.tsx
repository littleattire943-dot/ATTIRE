import PolicyForm from "@/components/admin/PolicyForm";
import { requireAdmin } from "@/lib/auth";
import { POLICIES, type PolicySlug } from "@/lib/content";

export default async function AdminPagesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("pages").select("slug, content");
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Policy pages</h1>
      <p className="text-mocha">These start as drafts. Read each one and change it to match how you really work.</p>
      {error ? <p role="alert" className="card">{error.message}. Run supabase/phase4.sql first.</p> :
        (Object.keys(POLICIES) as PolicySlug[]).map((slug) => (
          <PolicyForm key={slug} slug={slug} title={POLICIES[slug].title}
            initial={data?.find((p) => p.slug === slug)?.content ?? POLICIES[slug].draft} />
        ))}
    </div>
  );
}
