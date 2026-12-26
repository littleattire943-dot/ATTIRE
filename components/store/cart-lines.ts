import type { Product } from "@/lib/catalog";
import type { CartItem } from "@/lib/cart";

export type CartProduct = Pick<Product, "id" | "name" | "slug" | "price" | "stock" | "sizes"> & { image: string | null };

export const toCartProducts = (products: Product[]): CartProduct[] =>
  products.map(({ id, name, slug, price, stock, sizes, images }) => ({ id, name, slug, price, stock, sizes, image: images[0] ?? null }));

// Joins saved cart items with today's prices and stock. Deleted products drop out.
export function cartLines(items: CartItem[], products: CartProduct[]) {
  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return [];
    const variant = product.sizes.find((s) => s.size === item.size);
    const available = product.sizes.length ? variant?.stock ?? 0 : product.stock;
    return [{ ...item, product, available }];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  return { lines, subtotal, problem: lines.some((l) => l.quantity > l.available) };
}

export const shippingFor = (subtotal: number, fee: number, free: number | null) =>
  free !== null && subtotal >= free ? 0 : fee;
