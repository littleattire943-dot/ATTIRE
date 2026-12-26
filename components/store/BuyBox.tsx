"use client";

import { useState } from "react";

// Cart and checkout arrive in Phase 3. Until then customers order on WhatsApp.
export default function BuyBox({ name, sizes, stock, whatsapp }: {
  name: string; sizes: { size: string; stock: number }[]; stock: number; whatsapp: string | null;
}) {
  const [size, setSize] = useState("");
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
                  checked={size === s.size} onChange={() => setSize(s.size)} />
                <span className="flex min-h-11 items-center rounded-full border border-mocha/30 bg-white px-4 font-bold peer-checked:border-orange peer-checked:bg-peach peer-focus-visible:outline-3 peer-focus-visible:outline-orange peer-disabled:line-through peer-disabled:opacity-50">
                  {s.size}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {stock === 0 ? <p className="font-bold text-red-700">Out of stock</p>
        : !whatsapp ? <p className="rounded-xl bg-peach p-3 font-bold">Online ordering is opening soon ♥</p>
        : needsSize ? <button type="button" className="btn w-full" disabled>Choose a size first</button>
        : <a className="btn w-full" href={`${whatsapp.split("?")[0]}?text=${encodeURIComponent(message)}`}>Order on WhatsApp</a>}
    </div>
  );
}
