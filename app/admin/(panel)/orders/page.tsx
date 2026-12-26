import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { formatPKR, ORDER_STATUSES } from "@/lib/utils";

const PER_PAGE = 30;

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  const { status = "", page = "1" } = await searchParams;
  const current = Math.max(1, Number.parseInt(page, 10) || 1);
  const { supabase } = await requireAdmin();
  let query = supabase.from("orders").select("id, order_number, customer_name, city, total, status, created_at", { count: "exact" })
    .order("created_at", { ascending: false }).range((current - 1) * PER_PAGE, current * PER_PAGE - 1);
  if (status) query = query.eq("status", status);
  const { data, count, error } = await query;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Orders</h1>
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {["", ...ORDER_STATUSES].map((s) => (
          <Link key={s} href={`/admin/orders?status=${s}`} aria-current={s === status ? "page" : undefined}
            className={s === status ? "btn capitalize" : "btn-light capitalize"}>{s || "All"}</Link>
        ))}
      </nav>
      {error && <p role="alert" className="card">{error.message}</p>}
      {data?.length === 0 && <p className="card">No orders here.</p>}
      <ul className="space-y-3">
        {data?.map((o) => (
          <li key={o.id}>
            <Link href={`/admin/orders/${o.id}`} className="card flex flex-wrap justify-between gap-2">
              <span><strong>#{o.order_number}</strong> {o.customer_name}, {o.city}</span>
              <span>{formatPKR(o.total)} · <span className="font-bold capitalize">{o.status}</span></span>
              <span className="w-full text-sm text-mocha">{new Date(o.created_at).toLocaleString("en-PK", { timeZone: "Asia/Karachi" })}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex justify-between">
        {current > 1 ? <Link href={`/admin/orders?status=${status}&page=${current - 1}`} className="btn-light">Previous</Link> : <span />}
        {(count ?? 0) > current * PER_PAGE && <Link href={`/admin/orders?status=${status}&page=${current + 1}`} className="btn-light">Next</Link>}
      </div>
    </div>
  );
}
