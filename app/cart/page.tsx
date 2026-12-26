import type { Metadata } from "next";
import Cart from "@/components/store/Cart";
import { toCartProducts } from "@/components/store/cart-lines";
import Shell from "@/components/store/Shell";
import { getProducts, getSettings } from "@/lib/catalog";

export const revalidate = 60;
export const metadata: Metadata = { title: "Your Cart", robots: { index: false } };

export default async function CartPage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return (
    <Shell>
      <div className="mx-auto max-w-xl px-4 py-6">
        <h1 className="mb-4 text-3xl font-semibold">Your Cart</h1>
        <Cart products={toCartProducts(products)} freeShipping={settings.freeShipping} />
      </div>
    </Shell>
  );
}
