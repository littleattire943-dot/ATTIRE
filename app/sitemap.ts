import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";

// Products, categories and blogs are added here in Phase 4.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }];
}
