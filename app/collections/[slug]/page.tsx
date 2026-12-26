import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Listing, { type Filters } from "@/components/store/Listing";
import { getCategories, getProducts } from "@/lib/catalog";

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
  const [category, filters, products] = await Promise.all([find(params), searchParams, getProducts()]);
  if (!category) notFound();
  return (
    <Listing title={category.name} path={`/collections/${category.slug}`} fixedCategory
      filters={{ ...filters, category: "" }} products={products.filter((p) => p.categoryId === category.id)} />
  );
}
