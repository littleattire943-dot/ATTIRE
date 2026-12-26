import type { Metadata } from "next";
import Checkout from "@/components/store/Checkout";
import { toCartProducts } from "@/components/store/cart-lines";
import Shell from "@/components/store/Shell";
import { getProducts, getSettings } from "@/lib/catalog";

export const revalidate = 60;
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return (
    <Shell>
      <div className="mx-auto max-w-xl px-4 py-6">
        <h1 className="mb-4 text-3xl font-semibold">Checkout</h1>
        <Checkout products={toCartProducts(products)} fee={settings.shippingFee} freeShipping={settings.freeShipping} />
      </div>
    </Shell>
  );
}
