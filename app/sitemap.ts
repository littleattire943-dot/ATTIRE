import type { MetadataRoute } from "next";
import { getCategories, getProducts, isDemo } from "@/lib/catalog";
import { SITE_URL } from "@/lib/utils";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/shop", "/new-arrivals", "/best-sellers", "/sale", "/track-order"];
  const [categories, products] = isDemo ? [[], []] : await Promise.all([getCategories(), getProducts()]);
  return [
    ...pages,
    ...categories.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
