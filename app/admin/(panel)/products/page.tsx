import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { formatPKR, imageUrl } from "@/lib/utils";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteProduct } from "./actions";

const PER_PAGE = 30;

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const { q = "", page = "1" } = await searchParams;
  const current = Math.max(1, Number.parseInt(page, 10) || 1);
  const { supabase } = await requireAdmin();

  let query = supabase.from("products")
    .select("id, name, price, stock, is_active, product_images(path, position)", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((current - 1) * PER_PAGE, current * PER_PAGE - 1);
  if (q) query = query.ilike("name", `%${q}%`);
  const { data, count, error } = await query;

  const pageLink = (n: number) => `/admin/products?page=${n}&q=${encodeURIComponent(q)}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link href="/admin/products/new" className="btn">Add product</Link>
      </div>
      <form role="search" className="flex gap-2">
        <input className="input" name="q" defaultValue={q} placeholder="Search by name" aria-label="Search products" />
        <button className="btn-light">Search</button>
      </form>
      {error && <p role="alert" className="card">{error.message}</p>}
      {data?.length === 0 && <p className="card">No products found.</p>}
      <ul className="space-y-3">
        {data?.map((p) => {
          const main = [...p.product_images].sort((a, b) => a.position - b.position)[0];
          return (
            <li key={p.id} className="card flex flex-wrap items-center gap-3">
              {main
                ? <Image src={imageUrl(main.path)} alt="" width={64} height={64} className="size-16 rounded-xl object-cover" />
                : <div className="size-16 rounded-xl bg-peach" />}
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{p.name}</p>
                <p className="text-sm text-mocha">
                  {formatPKR(p.price)} · {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}{!p.is_active && " · Hidden"}
                </p>
              </div>
              <Link href={`/admin/products/${p.id}`} className="btn-light">Edit</Link>
              <DeleteButton action={deleteProduct} id={p.id} name={p.name} />
            </li>
          );
        })}
      </ul>
      <div className="flex justify-between">
        {current > 1 ? <Link href={pageLink(current - 1)} className="btn-light">Previous</Link> : <span />}
        {(count ?? 0) > current * PER_PAGE && <Link href={pageLink(current + 1)} className="btn-light">Next</Link>}
      </div>
    </div>
  );
}
