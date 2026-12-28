import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { BADGES, formatPKR } from "@/lib/utils";
import { Teddy } from "./Icon";

export function Badges({ badges }: { badges: string[] }) {
  return (
    <>
      {BADGES.filter((b) => badges.includes(b.value)).map((b) => (
        <span key={b.value} className="rounded-full bg-choco px-2 py-1 text-[11px] font-bold uppercase text-white">{b.label}</span>
      ))}
    </>
  );
}

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <li>
      <Link href={`/products/${p.slug}`} className="block h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-taupe/60">
        <div className="grad-ivory relative aspect-square">
          {p.images[0]
            ? <Image src={p.images[0]} alt={p.name} fill sizes="(min-width: 1024px) 270px, 50vw" className="object-cover" />
            : <Teddy className="h-full w-full p-8" />}
          <div className="absolute left-2 top-2 flex flex-wrap gap-1"><Badges badges={p.badges} /></div>
        </div>
        <div className="p-3 text-center">
          <h3 className="text-sm font-medium leading-snug sm:text-base">{p.name}</h3>
          <p className="mt-1 flex flex-wrap items-baseline justify-center gap-x-2">
            <span className="font-bold">{formatPKR(p.price)}</span>
            {p.compareAt && <s className="text-sm text-mocha">{formatPKR(p.compareAt)}</s>}
          </p>
          {p.stock === 0 && <p className="text-sm font-bold text-red-700">Out of stock</p>}
        </div>
      </Link>
    </li>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </ul>
  );
}
