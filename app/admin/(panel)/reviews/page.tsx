import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { requireAdmin } from "@/lib/auth";
import { addReview, deleteReview } from "./actions";

export default async function ReviewsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("reviews").select("*").order("created_at", { ascending: false });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Reviews</h1>
      <p className="text-mocha">Add only words your real customers sent you, with their permission.</p>
      {error && <p role="alert" className="card">{error.message}</p>}
      <ActionForm action={addReview}>
        <label className="block"><span className="label">Customer name</span><input className="input" name="customer_name" required /></label>
        <label className="block"><span className="label">City</span><input className="input" name="city" /></label>
        <label className="block">
          <span className="label">Stars given by the customer</span>
          <select className="input" name="rating" required defaultValue="">
            <option value="" disabled>Choose</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <label className="block"><span className="label">Review</span><textarea className="input" name="body" rows={3} maxLength={400} required /></label>
      </ActionForm>
      {data?.map((r) => (
        <div key={r.id} className="card flex items-start justify-between gap-3">
          <p><strong>{r.customer_name}</strong> ({r.rating}★): {r.body}</p>
          <DeleteButton action={deleteReview} id={r.id} name={`review by ${r.customer_name}`} />
        </div>
      ))}
    </div>
  );
}
