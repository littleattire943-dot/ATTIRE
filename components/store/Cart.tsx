"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, useCartReady, writeCart } from "@/lib/cart";
import { formatPKR } from "@/lib/utils";
import { cartLines, type CartProduct } from "./cart-lines";
import { Teddy } from "./Icon";

export default function Cart({ products, freeShipping }: { products: CartProduct[]; freeShipping: number | null }) {
  const items = useCart();
  const ready = useCartReady();
  const { lines, subtotal, problem } = cartLines(items, products);
  const change = (productId: string, size: string, quantity: number) =>
    writeCart(items.map((i) => (i.productId === productId && i.size === size ? { ...i, quantity } : i)).filter((i) => i.quantity > 0));

  if (!ready) return <p className="card text-center">Loading your cart…</p>;
  if (!lines.length) {
    return <div className="card space-y-3 text-center"><p>Your cart is empty ♥</p><Link href="/shop" className="btn">Start shopping</Link></div>;
  }

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {lines.map((l) => (
          <li key={l.productId + l.size} className="card flex gap-3">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-peach">
              {l.product.image
                ? <Image src={l.product.image} alt="" fill sizes="80px" className="object-cover" />
                : <Teddy className="h-full w-full p-2" />}
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/products/${l.product.slug}`} className="font-bold">{l.product.name}</Link>
              {l.size && <p className="text-sm text-mocha">Size {l.size}</p>}
              <p className="font-bold">{formatPKR(l.product.price * l.quantity)}</p>
              <div className="flex items-center gap-2">
                <button type="button" className="btn-light" aria-label={`Less ${l.product.name}`} onClick={() => change(l.productId, l.size, l.quantity - 1)}>−</button>
                <span aria-live="polite" className="w-6 text-center font-bold">{l.quantity}</span>
                <button type="button" className="btn-light" aria-label={`More ${l.product.name}`} disabled={l.quantity >= Math.min(10, l.available)}
                  onClick={() => change(l.productId, l.size, l.quantity + 1)}>+</button>
                <button type="button" className="ml-auto min-h-11 text-sm font-bold text-red-700" onClick={() => change(l.productId, l.size, 0)}>Remove</button>
              </div>
              {l.quantity > l.available && <p className="text-sm font-bold text-red-700">{l.available ? `Only ${l.available} left` : "Out of stock. Please remove."}</p>}
            </div>
          </li>
        ))}
      </ul>
      <div className="card space-y-2">
        <p className="flex justify-between text-lg font-bold"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></p>
        {freeShipping !== null && (
          <p className="text-sm">{subtotal >= freeShipping ? "You get free shipping ♥" : `Add ${formatPKR(freeShipping - subtotal)} more for free shipping.`}</p>
        )}
        {problem
          ? <p className="font-bold text-red-700">Please fix the items marked above.</p>
          : <Link href="/checkout" className="btn w-full">Checkout (Cash on Delivery)</Link>}
      </div>
    </div>
  );
}
