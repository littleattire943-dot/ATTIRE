"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { track } from "@/lib/track";

export default function BuyBox({ id, name, sizes, stock, whatsapp }: {
  id: string; name: string; sizes: { size: string; stock: number }[]; stock: number; whatsapp: string | null;
}) {
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const needsSize = sizes.length > 0 && !size;
  const message = `Assalam o Alaikum! I want to order: ${name}${size ? ` (size ${size})` : ""}`;

  return (
    <div className="space-y-3">
      {sizes.length > 0 && (
        <fieldset>
          <legend className="label">Choose size</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <label key={s.size} className="cursor-pointer">
                <input type="radio" name="size" className="peer sr-only" value={s.size} disabled={s.stock === 0}
                  checked={size === s.size} onChange={() => { setSize(s.size); setAdded(false); }} />
                <span className="flex min-h-11 items-center rounded-full border border-mocha/30 bg-white px-4 font-bold peer-checked:border-orange peer-checked:bg-peach peer-focus-visible:outline-3 peer-focus-visible:outline-orange peer-disabled:line-through peer-disabled:opacity-50">
                  {s.size}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {stock === 0 ? <p className="font-bold text-red-700">Out of stock</p> : (
        <>
          <button type="button" className="btn w-full" disabled={needsSize}
            onClick={() => { addToCart(id, size); setAdded(true); track("add_to_cart", { currency: "PKR", items: [{ item_id: id, item_name: name, item_variant: size }] }); }}>
            {needsSize ? "Choose a size first" : "Add to Cart"}
          </button>
          <p role="status">
            {added && <span className="block rounded-xl bg-peach p-3 text-center font-bold">Added ♥ <Link href="/cart" className="underline">View cart</Link></span>}
          </p>
          {whatsapp && !needsSize && (
            <a className="btn-light w-full" href={`${whatsapp.split("?")[0]}?text=${encodeURIComponent(message)}`}>Order on WhatsApp</a>
          )}
        </>
      )}
    </div>
  );
}
