import type { Category, Product } from "./catalog";

// Shown only while Supabase is not connected, so the design can be previewed.
export const demoCategories: Category[] = [
  ["Newborn Gift Sets", "newborn-gift-sets"],
  ["Baby Boys", "baby-boys"],
  ["Baby Girls", "baby-girls"],
  ["Accessories", "accessories"],
  ["Bedding", "bedding"],
  ["Feeding", "feeding"],
  ["Toys", "toys"],
].map(([name, slug]) => ({ id: slug, name, slug, image: null, parentId: null }));

const make = (name: string, category: string, price: number, compareAt: number | null, badges: string[]): Product => ({
  id: name,
  name,
  slug: name.toLowerCase().replaceAll(" ", "-"),
  description: "<p>This is a sample product for previewing the design. Add your real products in the admin panel.</p>",
  price,
  compareAt,
  categoryId: category,
  gender: null,
  stock: 10,
  badges,
  isFeatured: true,
  images: [],
  sizes: [{ size: "0-3 months", stock: 5 }, { size: "3-6 months", stock: 5 }],
  seoTitle: null,
  seoDescription: null,
});

export const demoProducts: Product[] = [
  make("Sample Welcome Gift Set", "newborn-gift-sets", 3499, 3999, ["hot", "sale"]),
  make("Sample Cotton Romper", "baby-boys", 1299, null, ["new"]),
  make("Sample Bow Frock", "baby-girls", 1799, 2199, ["hot"]),
  make("Sample Fur Carry Nest", "bedding", 2899, null, ["hot"]),
  make("Sample Mittens and Cap", "accessories", 699, null, ["new"]),
  make("Sample Feeding Set", "feeding", 1499, 1699, ["sale"]),
  make("Sample Soft Teddy", "toys", 1199, null, ["new"]),
  make("Sample Sleep Suit", "baby-boys", 1599, null, ["hot"]),
];
