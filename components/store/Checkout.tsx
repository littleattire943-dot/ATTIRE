"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { placeOrder } from "@/app/checkout/actions";
import { useCart, useCartReady, writeCart } from "@/lib/cart";
import { track } from "@/lib/track";
import { formatPKR } from "@/lib/utils";
import { cartLines, shippingFor, type CartProduct } from "./cart-lines";

const fields = [
  ["name", "Full name", "name", "text", true, 80],
  ["phone", "Mobile number (03001234567)", "tel", "tel", true, 16],
  ["address", "Complete address", "street-address", "text", true, 300],
  ["city", "City", "address-level2", "text", true, 60],
  ["email", "Email (optional)", "email", "email", false, 120],
  ["notes", "Note for us (optional)", "off", "text", false, 300],
] as const;

export default function Checkout({ products, fee, freeShipping }: {
  products: CartProduct[]; fee: number; freeShipping: number | null;
}) {
  const items = useCart();
  const ready = useCartReady();
  const { lines, subtotal, problem } = cartLines(items, products);
  const [error, setError] = useState("");
  const [done, setDone] = useState(0);
  const [pending, start] = useTransition();
  const shipping = shippingFor(subtotal, fee, freeShipping);

  const hasItems = lines.length > 0;
  useEffect(() => { if (hasItems) track("begin_checkout"); }, [hasItems]);

  if (done) {
    return (
      <div role="status" className="card space-y-3 text-center">
        <h2 className="text-2xl font-semibold">Thank you ♥</h2>
        <p>Your order number is <strong>{done}</strong>. Please save it. We may contact you to confirm.</p>
        <Link href="/track-order" className="btn">Track your order</Link>
      </div>
    );
  }
  if (!ready) return <p className="card text-center">Loading your cart…</p>;
  if (!lines.length) return <p className="card text-center">Your cart is empty. <Link href="/shop" className="font-bold underline">Shop now</Link></p>;

  return (
    <form className="space-y-3" onSubmit={(e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      setError("");
      start(async () => {
        const res = await placeOrder(data, lines.map(({ productId, size, quantity }) => ({ productId, size, quantity })));
        if (res.error) return setError(res.error);
        track("purchase", { transaction_id: String(res.number), value: subtotal + shipping, shipping, currency: "PKR" });
        setDone(res.number!);
        writeCart([]);
        window.scrollTo(0, 0);
      });
    }}>
      <div className="card space-y-3">
        {fields.map(([name, label, auto, type, required, max]) => (
          <label key={name} className="block">
            <span className="label">{label}</span>
            <input className="input" name={name} type={type} autoComplete={auto} required={required} maxLength={max} />
          </label>
        ))}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      </div>
      <div className="card space-y-1">
        {lines.map((l) => (
          <p key={l.productId + l.size} className="flex justify-between gap-3 text-sm">
            <span>{l.quantity} × {l.product.name}{l.size && ` (${l.size})`}</span>
            <span className="shrink-0">{formatPKR(l.product.price * l.quantity)}</span>
          </p>
        ))}
        <p className="flex justify-between pt-2"><span>Delivery</span><span>{shipping ? formatPKR(shipping) : "Free"}</span></p>
        <p className="flex justify-between text-lg font-bold"><span>Total (pay on delivery)</span><span>{formatPKR(subtotal + shipping)}</span></p>
      </div>
      {error && <p role="alert" className="rounded-xl bg-beige p-3 font-bold">{error}</p>}
      {problem && <p className="font-bold text-red-700">Some items are out of stock. <Link href="/cart" className="underline">Fix your cart</Link></p>}
      <button className="btn w-full" disabled={pending || problem} aria-busy={pending}>{pending ? "Placing order…" : "Place order"}</button>
    </form>
  );
}
