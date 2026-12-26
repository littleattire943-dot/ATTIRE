import type { Metadata } from "next";
import Listing, { type Filters } from "@/components/store/Listing";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop All", description: "Baby clothes, newborn gift sets, bedding, feeding items and toys with Cash on Delivery in Pakistan.", alternates: { canonical: "/shop" } };

export default async function Page({ searchParams }: { searchParams: Promise<Filters> }) {
  const [filters, products] = await Promise.all([searchParams, getProducts()]);
  return <Listing title="Shop All" path="/shop" filters={filters} products={products} />;
}
