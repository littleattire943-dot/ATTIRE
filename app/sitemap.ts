import type { MetadataRoute } from "next";
import { getCategories, getProducts, isDemo } from "@/lib/catalog";
import { getPosts, POLICIES } from "@/lib/content";
import { SITE_URL } from "@/lib/utils";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/shop", "/collections", "/new-arrivals", "/best-sellers", "/sale", "/track-order", "/blog", "/contact", ...Object.keys(POLICIES).map((s) => `/policies/${s}`)];
  const [categories, products] = isDemo ? [[], []] : await Promise.all([getCategories(), getProducts()]);
  const posts = await getPosts();
  return [
    ...pages,
    ...posts.map((p) => `/blog/${p.slug}`),
    ...categories.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
