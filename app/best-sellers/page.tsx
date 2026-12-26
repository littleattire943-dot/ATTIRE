import type { Metadata } from "next";
import Listing, { type Filters } from "@/components/store/Listing";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Best Sellers", description: "Parents' favourite baby clothes and gifts.", alternates: { canonical: "/best-sellers" } };

export default async function Page({ searchParams }: { searchParams: Promise<Filters> }) {
  const [filters, products] = await Promise.all([searchParams, getProducts()]);
  return <Listing title="Best Sellers" path="/best-sellers" filters={filters} products={products.filter((p) => p.badges.includes("hot"))} />;
}
