import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import sanitizeHtml from "sanitize-html";
import { isDemo } from "./catalog";
import { imageUrl } from "./utils";

export const POLICIES = {
  privacy: {
    title: "Privacy Policy",
    draft: "<p>We collect your name, mobile number, address and, if you give it, your email, so we can confirm and deliver your order.</p><h3>Who sees it</h3><p>Our team, the courier delivering your parcel, and the services that host this website. We do not sell your details.</p><h3>Your browser</h3><p>Your cart is saved on your own device. We may use analytics tools to understand how the website is used.</p><h3>Your choice</h3><p>Contact us if you want your details corrected or deleted.</p>",
  },
  shipping: {
    title: "Shipping Policy",
    draft: "<p>We deliver all over Pakistan with Cash on Delivery.</p><p>Delivery usually takes 2–4 working days. The delivery charge, if any, is shown at checkout before you place your order.</p><p>We may contact you to confirm your order before sending it.</p>",
  },
  returns: {
    title: "Returns and Replacement",
    draft: "<p>You can ask for a replacement within 7 days of receiving your order.</p><p>Please contact us with your order number before sending anything back. Keep the item unused, unwashed and with its tags and packing.</p>",
  },
} as const;
export type PolicySlug = keyof typeof POLICIES;

export type Post = { id: string; title: string; slug: string; content: string; cover: string | null; description: string; date: string };

const db = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  { auth: { persistSession: false } },
);

export const cleanHtml = (html: string) => sanitizeHtml(html, {
  allowedTags: ["p", "br", "div", "b", "strong", "i", "em", "ul", "ol", "li", "h3"],
  allowedAttributes: {},
});

// Page titles are h1, so headings inside the text are shown as h2.
export const asArticle = (html: string) => html.replace(/<(\/?)h3>/g, "<$1h2>");

export const excerpt = (html: string) =>
  sanitizeHtml(html.replace(/</g, " <"), { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim().slice(0, 150);

export const getPosts = cache(async (): Promise<Post[]> => {
  if (isDemo) return [];
  const { data, error } = await db().from("blogs").select("*").eq("is_published", true)
    .order("created_at", { ascending: false }).limit(100);
  if (error) console.error("blogs:", error.message);
  return (data ?? []).map((b) => ({
    id: b.id, title: b.title, slug: b.slug, content: b.content, date: b.created_at,
    cover: b.cover_path ? imageUrl(b.cover_path) : null,
    description: b.seo_description ?? excerpt(b.content),
  }));
});

export async function getPolicy(slug: PolicySlug): Promise<string> {
  const data = isDemo ? null : (await db().from("pages").select("content").eq("slug", slug).maybeSingle()).data;
  return data?.content ?? POLICIES[slug].draft;
}
