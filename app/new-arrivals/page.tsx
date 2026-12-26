import type { Metadata } from "next";
import Listing, { type Filters } from "@/components/store/Listing";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "New Arrivals", description: "The newest baby clothes and gifts at LittleAttire.pk.", alternates: { canonical: "/new-arrivals" } };

export default async function Page({ searchParams }: { searchParams: Promise<Filters> }) {
  const [filters, products] = await Promise.all([searchParams, getProducts()]);
  return <Listing title="New Arrivals" path="/new-arrivals" filters={filters} products={products.filter((p) => p.badges.includes("new"))} />;
}
