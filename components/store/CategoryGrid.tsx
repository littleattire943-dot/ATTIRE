import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/catalog";
import { Teddy } from "./Icon";

// Photo on top, chocolate name bar below. 2 per row on phones, 3 on tablets, 4 on computers.
// An unfinished last row stays centred.
export default function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
      {categories.map((c) => (
        <li key={c.id} className="w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)]">
          <Link href={`/collections/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-choco shadow-sm">
            <span className="grad-ivory relative block aspect-square overflow-hidden">
              {c.image
                ? <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform group-hover:scale-105" />
                : <Teddy className="h-full w-full p-8" />}
            </span>
            <span className="flex min-h-14 flex-1 items-center justify-center px-2 py-2 text-center text-sm font-bold leading-tight text-cream sm:text-base">{c.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
