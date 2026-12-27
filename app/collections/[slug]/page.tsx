import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Listing, { type Filters } from "@/components/store/Listing";
import { getCategories, getProducts } from "@/lib/catalog";
import { inCategory } from "@/lib/categories";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Filters> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return (await getCategories()).find((c) => c.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return c
    ? { title: c.name, description: `Shop ${c.name} at LittleAttire.pk with Cash on Delivery in Pakistan.`, alternates: { canonical: `/collections/${c.slug}` } }
    : {};
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const [category, filters, products, all] = await Promise.all([find(params), searchParams, getProducts(), getCategories()]);
  if (!category) notFound();
  // Show this category's sub-categories, or the neighbours of a sub-category.
  const subs = all.filter((c) => c.parentId === (category.parentId ?? category.id));
  const chips = subs.length > 0 && (
    <nav aria-label="Sub-categories" className="flex flex-wrap gap-2">
      {subs.map((c) => (
        <Link key={c.id} href={`/collections/${c.slug}`} className={c.id === category.id ? "btn" : "btn-light"}>{c.name}</Link>
      ))}
    </nav>
  );

  return (
    <Listing extra={chips} title={category.name} path={`/collections/${category.slug}`} fixedCategory
      filters={{ ...filters, category: "" }} products={products.filter((p) => inCategory(p, category, all))} />
  );
}
