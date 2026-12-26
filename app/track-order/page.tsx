import type { Metadata } from "next";
import ActionForm from "@/components/admin/ActionForm";
import Shell from "@/components/store/Shell";
import { trackOrder } from "./actions";

export const revalidate = 60;
export const metadata: Metadata = { title: "Track Your Order", description: "Check the status of your LittleAttire.pk order.", alternates: { canonical: "/track-order" } };

export default function TrackPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-md px-4 py-6">
        <h1 className="mb-4 text-3xl font-semibold">Track Your Order</h1>
        <ActionForm action={trackOrder} label="Track order">
          <label className="block"><span className="label">Order number</span><input className="input" name="number" type="number" inputMode="numeric" required /></label>
          <label className="block"><span className="label">Mobile number used on the order</span><input className="input" name="phone" type="tel" required /></label>
        </ActionForm>
      </div>
    </Shell>
  );
}
