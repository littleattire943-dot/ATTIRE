import { requireAdmin } from "@/lib/auth";
import { formatPKR } from "@/lib/utils";

export default async function DashboardPage() {
  const { supabase } = await requireAdmin();
  const [products, orders, recent, sales] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("id, order_number, customer_name, total, status")
      .order("created_at", { ascending: false }).limit(5),
    // Supabase returns at most 1000 rows by default. Phase 3 replaces this with a database total.
    supabase.from("orders").select("total").neq("status", "cancelled"),
  ]);
  const failed = products.error ?? orders.error ?? recent.error ?? sales.error;
  const salesTotal = (sales.data ?? []).reduce((sum, o) => sum + o.total, 0);
  const stats = [
    ["Products", products.count ?? 0],
    ["Orders", orders.count ?? 0],
    ["Sales", formatPKR(salesTotal)],
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      {failed && <p role="alert" className="card">Could not load data: {failed.message}</p>}
      <dl className="grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="card">
            <dt className="label">{label}</dt>
            <dd className="text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="card">
        <h2 className="mb-2 text-lg font-semibold">Recent orders</h2>
        {recent.data?.length ? (
          <ul className="divide-y divide-peach">
            {recent.data.map((o) => (
              <li key={o.id} className="flex justify-between gap-3 py-2">
                <span>#{o.order_number} {o.customer_name}</span>
                <span>{formatPKR(o.total)} · {o.status}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-mocha">No orders yet. Checkout arrives in Phase 3.</p>}
      </section>
    </div>
  );
}
