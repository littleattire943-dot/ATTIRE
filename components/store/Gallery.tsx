"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-peach">
        <Image src={images[active]} alt={name} fill priority sizes="(min-width: 768px) 500px, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto p-1">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-label={`Show photo ${i + 1}`} aria-pressed={i === active}
              className={`shrink-0 overflow-hidden rounded-xl ring-2 ${i === active ? "ring-orange" : "ring-transparent"}`}>
              <Image src={src} alt="" width={72} height={72} className="size-18 object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
