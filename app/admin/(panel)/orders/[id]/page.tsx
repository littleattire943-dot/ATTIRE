import { notFound } from "next/navigation";
import ActionForm from "@/components/admin/ActionForm";
import { requireAdmin } from "@/lib/auth";
import { whatsappLink } from "@/lib/catalog";
import { formatPKR, ORDER_STATUSES } from "@/lib/utils";
import { updateStatus } from "../actions";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: o } = await supabase.from("orders").select("*, order_items(*)").eq("id", id).maybeSingle();
  if (!o) notFound();
  const items = o.order_items as { id: string; product_name: string; size: string | null; quantity: number; unit_price: number }[];
  const confirm = whatsappLink(o.phone,
    `Assalam o Alaikum ${o.customer_name}! Please confirm your LittleAttire.pk order #${o.order_number}. Total ${formatPKR(o.total)}, Cash on Delivery.`)!;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Order #{o.order_number}</h1>
      <section className="card space-y-1">
        <p className="font-bold">{o.customer_name}</p>
        <p><a className="underline" href={`tel:${o.phone}`}>{o.phone}</a>{o.email && ` · ${o.email}`}</p>
        <p>{o.address}, {o.city}</p>
        {o.notes && <p className="text-mocha">Note: {o.notes}</p>}
        <a className="btn-light" href={confirm} target="_blank" rel="noopener noreferrer">Confirm on WhatsApp</a>
      </section>
      <section className="card space-y-1">
        {items.map((i) => (
          <p key={i.id} className="flex justify-between gap-3">
            <span>{i.quantity} × {i.product_name}{i.size && ` (${i.size})`}</span>
            <span>{formatPKR(i.quantity * i.unit_price)}</span>
          </p>
        ))}
        <p className="flex justify-between"><span>Delivery</span><span>{formatPKR(o.shipping)}</span></p>
        <p className="flex justify-between font-bold"><span>Total (COD)</span><span>{formatPKR(o.total)}</span></p>
      </section>
      <ActionForm action={updateStatus}>
        <input type="hidden" name="id" value={o.id} />
        <label className="block">
          <span className="label">Status (cancelling returns the stock)</span>
          <select key={o.status} className="input capitalize" name="status" defaultValue={o.status}>
            {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </ActionForm>
    </div>
  );
}
