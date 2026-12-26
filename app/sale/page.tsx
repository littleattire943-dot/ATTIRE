import type { Metadata } from "next";
import Listing, { type Filters } from "@/components/store/Listing";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Sale", description: "Offers on baby clothes and newborn gifts in Pakistan.", alternates: { canonical: "/sale" } };

export default async function Page({ searchParams }: { searchParams: Promise<Filters> }) {
  const [filters, products] = await Promise.all([searchParams, getProducts()]);
  return <Listing title="Sale" path="/sale" filters={filters} products={products.filter((p) => p.badges.includes("sale") || p.compareAt !== null)} />;
}
