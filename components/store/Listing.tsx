import Link from "next/link";
import { getCategories, type Product } from "@/lib/catalog";
import { AGES, categoryTree, inCategory, sizeFitsAge } from "@/lib/categories";
import { ProductGrid } from "./ProductCard";
import Shell from "./Shell";

export type Filters = { q?: string; category?: string; min?: string; max?: string; stock?: string; sort?: string; page?: string; age?: string };
const PER_PAGE = 24;

export default async function Listing({ title, intro, path, products, filters, fixedCategory, extra }: {
  title: string; intro?: string; path: string; products: Product[]; filters: Filters; fixedCategory?: boolean; extra?: React.ReactNode;
}) {
  const categories = await getCategories();
  const { q = "", category = "", min = "", max = "", stock = "", sort = "", age = "" } = filters;
  const chosen = categories.find((c) => c.slug === category);

  const list = products.filter((p) =>
    (!q || p.name.toLowerCase().includes(String(q).toLowerCase())) &&
    (!category || (!!chosen && inCategory(p, chosen, categories))) &&
    (!age || p.sizes.some((s) => sizeFitsAge(s.size, String(age)) && s.stock > 0)) &&
    (!min || p.price >= Number(min)) &&
    (!max || p.price <= Number(max)) &&
    (!stock || p.stock > 0));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number.parseInt(filters.page ?? "1", 10) || 1));
  const link = (n: number) => `${path}?${new URLSearchParams({ q, category, min, max, stock, sort, age, page: String(n) })}`;

  return (
    <Shell>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-6">
        <div>
          <h1 className="text-3xl font-semibold">{title}</h1>
          {intro && <p className="text-mocha">{intro}</p>}
        </div>

        {extra}

        <form id="search" role="search" action={path} className="flex gap-2">
          <input className="input" name="q" defaultValue={q} placeholder="Search baby clothes, gifts…" aria-label="Search products" />
          <button className="btn">Search</button>
        </form>

        <nav aria-label="Shop by age" className="flex gap-2 overflow-x-auto p-1">
          {["", ...AGES].map((a) => (
            <Link key={a} href={`${path}?${new URLSearchParams({ q, category, min, max, stock, sort, age: a })}`}
              aria-current={a === age ? "true" : undefined} className={`shrink-0 ${a === age ? "btn" : "btn-light"}`}>
              {a ? `${a} M` : "All ages"}
            </Link>
          ))}
        </nav>

        <details className="card">
          <summary className="min-h-8 cursor-pointer font-bold">Filter and sort</summary>
          <form action={path} className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {q && <input type="hidden" name="q" value={q} />}
            {!fixedCategory && (
              <label className="col-span-2 md:col-span-1">
                <span className="label">Category</span>
                <select className="input" name="category" defaultValue={category}>
                  <option value="">All</option>
                  {categoryTree(categories).flatMap((m) => [
                    <option key={m.id} value={m.slug}>{m.name}</option>,
                    ...m.children.map((c) => <option key={c.id} value={c.slug}>— {c.name}</option>),
                  ])}
                </select>
              </label>
            )}
            <label>
              <span className="label">Age</span>
              <select className="input" name="age" defaultValue={age}>
                <option value="">All ages</option>
                {AGES.map((a) => <option key={a} value={a}>{a} months</option>)}
              </select>
            </label>
            <label><span className="label">Min price</span><input className="input" type="number" name="min" min={0} defaultValue={min} /></label>
            <label><span className="label">Max price</span><input className="input" type="number" name="max" min={0} defaultValue={max} /></label>
            <label>
              <span className="label">Availability</span>
              <select className="input" name="stock" defaultValue={stock}><option value="">All</option><option value="in">In stock</option></select>
            </label>
            <label>
              <span className="label">Sort</span>
              <select className="input" name="sort" defaultValue={sort}>
                <option value="">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
              </select>
            </label>
            <button className="btn col-span-2 md:col-span-3">Apply</button>
          </form>
        </details>

        <p className="text-sm text-mocha">{list.length} {list.length === 1 ? "product" : "products"}</p>
        <h2 className="sr-only">Products</h2>
        {list.length
          ? <ProductGrid products={list.slice((page - 1) * PER_PAGE, page * PER_PAGE)} />
          : <p className="card">Nothing here yet. <Link href="/shop" className="font-bold underline">See all products</Link></p>}
        {pages > 1 && (
          <nav aria-label="Pages" className="flex items-center justify-between">
            {page > 1 ? <Link href={link(page - 1)} className="btn-light">Previous</Link> : <span />}
            <span>{page} / {pages}</span>
            {page < pages ? <Link href={link(page + 1)} className="btn-light">Next</Link> : <span />}
          </nav>
        )}
      </div>
    </Shell>
  );
}
