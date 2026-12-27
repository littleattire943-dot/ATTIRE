"use server";

import { revalidatePath } from "next/cache";
import sanitizeHtml from "sanitize-html";
import { requireAdmin } from "@/lib/auth";
import { keepLiveStock, type Stock } from "@/lib/stock";
import { BADGES, BUCKET, slugify } from "@/lib/utils";

export type ProductInput = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAt: number | null;
  categoryId: string;
  gender?: string;
  hadGender?: boolean;
  stock: number;
  badges: string[];
  isFeatured: boolean;
  isActive: boolean;
  seoTitle: string;
  seoDescription: string;
  variants: { size: string; stock: number }[];
  images: string[];
  loaded?: Stock; // stock as it was when the edit page opened
};

const isCount = (n: number) => Number.isInteger(n) && n >= 0 && n <= 10_000_000;

export async function saveProduct(input: ProductInput): Promise<{ id?: string; error?: string }> {
  const { supabase } = await requireAdmin();

  const name = input.name.trim();
  const slug = slugify(input.slug || name);
  let variants = input.variants
    .map((v) => ({ size: v.size.trim(), stock: v.stock }))
    .filter((v) => v.size);

  if (!name) return { error: "Product name is required." };
  if (!slug) return { error: "Add a page URL using English letters or numbers." };
  if (!isCount(input.price) || input.price === 0) return { error: "Enter a price in whole rupees." };
  if (input.compareAt !== null && (!isCount(input.compareAt) || input.compareAt <= input.price))
    return { error: "The old price must be higher than the selling price." };
  if (!isCount(input.stock) || variants.some((v) => !isCount(v.stock)))
    return { error: "Stock must be 0 or a whole number." };
  if (new Set(variants.map((v) => v.size)).size !== variants.length)
    return { error: "Each size can be listed only once." };
  if (input.images.some((p) => !/^products\/[\w-]+\.(webp|jpg)$/.test(p)))
    return { error: "Invalid image path." };

  let stock = variants.length ? variants.reduce((s, v) => s + v.stock, 0) : input.stock;
  if (input.id && input.loaded) {
    const live = await supabase.from("products").select("stock, product_variants(size, stock)").eq("id", input.id).single();
    if (live.error) return { error: live.error.message };
    ({ stock, variants } = keepLiveStock(
      { stock: input.stock, variants },
      input.loaded,
      { stock: live.data.stock, variants: live.data.product_variants },
    ));
  }

  const row = {
    name,
    slug,
    description: sanitizeHtml(input.description, {
      allowedTags: ["p", "br", "div", "b", "strong", "i", "em", "ul", "ol", "li", "h3"],
      allowedAttributes: {},
    }),
    price: input.price,
    compare_at_price: input.compareAt,
    category_id: input.categoryId || null,
    stock,
    // Only sent when used, so saving still works before phase6.sql is run.
    ...((input.gender === "boys" || input.gender === "girls" || input.gender === "both" || input.hadGender) && { gender: input.gender || null }),
    badges: input.badges.filter((b) => BADGES.some((x) => x.value === b)),
    is_featured: input.isFeatured,
    is_active: input.isActive,
    seo_title: input.seoTitle.trim() || null,
    seo_description: input.seoDescription.trim() || null,
  };

  const query = input.id
    ? supabase.from("products").update(row).eq("id", input.id)
    : supabase.from("products").insert(row);
  const { data, error } = await query.select("id").single();
  if (error) return { error: error.code === "23505" ? "Another product already uses this page URL." : error.message };
  const id: string = data.id;

  // Sizes: add or update the listed ones, then remove the rest.
  const oldSizes = await supabase.from("product_variants").select("id, size").eq("product_id", id);
  if (oldSizes.error) return { id, error: oldSizes.error.message };
  if (variants.length) {
    const res = await supabase.from("product_variants").upsert(
      variants.map((v, position) => ({ ...v, position, product_id: id })),
      { onConflict: "product_id,size" },
    );
    if (res.error) return { id, error: res.error.message };
  }
  const staleSizes = oldSizes.data.filter((o) => !variants.some((v) => v.size === o.size)).map((o) => o.id);
  if (staleSizes.length) {
    const res = await supabase.from("product_variants").delete().in("id", staleSizes);
    if (res.error) return { id, error: res.error.message };
  }

  // Images: same approach. Files are deleted only after the database is updated.
  const oldImages = await supabase.from("product_images").select("id, path").eq("product_id", id);
  if (oldImages.error) return { id, error: oldImages.error.message };
  if (input.images.length) {
    const res = await supabase.from("product_images").upsert(
      input.images.map((path, position) => ({ path, position, product_id: id })),
      { onConflict: "product_id,path" },
    );
    if (res.error) return { id, error: res.error.message };
  }
  const staleImages = oldImages.data.filter((o) => !input.images.includes(o.path));
  if (staleImages.length) {
    const res = await supabase.from("product_images").delete().in("id", staleImages.map((i) => i.id));
    if (res.error) return { id, error: res.error.message };
    await supabase.storage.from(BUCKET).remove(staleImages.map((i) => i.path));
  }

  revalidatePath("/", "layout");
  return { id };
}

export async function deleteProduct(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id"));
  const { data: images } = await supabase.from("product_images").select("path").eq("product_id", id);
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
  if (images?.length) await supabase.storage.from(BUCKET).remove(images.map((i) => i.path));
  revalidatePath("/", "layout");
}
