import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { demoCategories, demoProducts } from "./demo";
import { imageUrl } from "./utils";

export type Category = { id: string; name: string; slug: string; image: string | null; parentId: string | null };
export type Product = {
  id: string; name: string; slug: string; description: string;
  price: number; compareAt: number | null; categoryId: string | null; gender: string | null;
  stock: number; badges: string[]; isFeatured: boolean; images: string[];
  sizes: { size: string; stock: number }[];
  seoTitle: string | null; seoDescription: string | null;
};
export type Settings = {
  storeName: string; whatsapp: string | null; freeShipping: number | null; shippingFee: number;
  instagram: string | null; facebook: string | null; email: string | null;
  supportHours: string | null; announcement: string | null;
};
export type Hero = { heading: string; subheading: string | null; ctaLabel: string | null; ctaHref: string | null; image: string | null; mobileImage: string | null; showText: boolean };
export type Review = { id: string; customer_name: string; city: string | null; rating: number; body: string };

export const isDemo = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// No cookies here, so shop pages can be cached and load fast.
const db = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  { auth: { persistSession: false } },
);

export const getCategories = cache(async (): Promise<Category[]> => {
  if (isDemo) return demoCategories;
  const { data, error } = await db().from("categories").select("*").order("position").order("name");
  if (error) console.error("categories:", error.message);
  return (data ?? []).map((c) => ({ id: c.id, name: c.name, slug: c.slug, image: c.image_path ? imageUrl(c.image_path) : null, parentId: c.parent_id ?? null }));
});

// Good for a catalogue of up to 1000 products. Filtering happens on the server.
export const getProducts = cache(async (): Promise<Product[]> => {
  if (isDemo) return demoProducts;
  const { data, error } = await db().from("products")
    .select("*, product_images(path, position), product_variants(size, stock, position)")
    .eq("is_active", true).order("created_at", { ascending: false });
  if (error) console.error("products:", error.message);
  const byPosition = (a: { position: number }, b: { position: number }) => a.position - b.position;
  return (data ?? []).map((p) => ({
    id: p.id, name: p.name, slug: p.slug, description: p.description,
    price: p.price, compareAt: p.compare_at_price, categoryId: p.category_id, gender: p.gender ?? null,
    stock: p.stock, badges: p.badges, isFeatured: p.is_featured,
    images: [...p.product_images].sort(byPosition).map((i) => imageUrl(i.path)),
    sizes: [...p.product_variants].sort(byPosition).map((v) => ({ size: v.size, stock: v.stock })),
    seoTitle: p.seo_title, seoDescription: p.seo_description,
  }));
});

export const getSettings = cache(async (): Promise<Settings> => {
  const data = isDemo ? null : (await db().from("settings").select("*").eq("id", 1).maybeSingle()).data;
  return {
    storeName: data?.store_name ?? "LittleAttire.pk",
    whatsapp: data?.whatsapp_number ?? null,
    freeShipping: data?.free_shipping_threshold ?? null,
    shippingFee: data?.shipping_fee ?? 0,
    instagram: data?.instagram_url ?? null,
    facebook: data?.facebook_url ?? null,
    email: data?.contact_email ?? null,
    supportHours: data?.support_hours ?? null,
    announcement: data?.announcement ?? null,
  };
});

export async function getHero(): Promise<Hero | null> {
  if (isDemo) return null;
  const { data } = await db().from("banners").select("*").eq("is_active", true).order("position").limit(1).maybeSingle();
  return data && {
    heading: data.heading, subheading: data.subheading, ctaLabel: data.cta_label, ctaHref: data.cta_href,
    image: data.image_path ? imageUrl(data.image_path) : null,
    mobileImage: data.mobile_image_path ? imageUrl(data.mobile_image_path) : null,
    showText: data.show_text ?? false,
  };
}

export async function getReviews(): Promise<Review[]> {
  if (isDemo) return [];
  const { data, error } = await db().from("reviews").select("*").order("created_at", { ascending: false }).limit(10);
  if (error) console.error("reviews:", error.message);
  return data ?? [];
}

export const whatsappLink = (number: string | null, message: string) => {
  if (!number) return null;
  const digits = number.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "92");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};
