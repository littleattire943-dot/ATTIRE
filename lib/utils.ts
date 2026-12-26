export const BUCKET = "store-images";

export const BADGES = [
  { value: "hot", label: "HOT SELLING" },
  { value: "new", label: "New" },
  { value: "sale", label: "Sale" },
] as const;

export const ORDER_STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"] as const;

export const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export const imageUrl = (path: string) =>
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
