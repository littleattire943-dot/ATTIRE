import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyBox from "@/components/store/BuyBox";
import Gallery from "@/components/store/Gallery";
import { Teddy } from "@/components/store/Icon";
import JsonLd from "@/components/store/JsonLd";
import { Badges, ProductGrid } from "@/components/store/ProductCard";
import Shell from "@/components/store/Shell";
import { getProducts, getSettings, whatsappLink } from "@/lib/catalog";
import { formatPKR, SITE_URL } from "@/lib/utils";

export const revalidate = 60;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return (await getProducts()).find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  const description = p.seoDescription ?? p.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 155);
  return {
    title: p.seoTitle ?? p.name,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: p.name, description, ...(p.images[0] && { images: [p.images[0]] }) },
  };
}

export default async function ProductPage({ params }: Props) {
  const [product, all, settings] = await Promise.all([find(params), getProducts(), getSettings()]);
  if (!product) notFound();
  const related = all.filter((p) => p.id !== product.id && p.categoryId === product.categoryId).slice(0, 4);

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Product", name: product.name,
          ...(product.images.length && { image: product.images }),
          offers: {
            "@type": "Offer", price: product.price, priceCurrency: "PKR", url: `${SITE_URL}/products/${product.slug}`,
            availability: `https://schema.org/${product.stock > 0 ? "InStock" : "OutOfStock"}`,
          },
        }} />
        <Link href="/shop" className="inline-block py-2 text-sm font-bold underline">← All products</Link>
        <div className="grid gap-6 md:grid-cols-2">
          {product.images.length
            ? <Gallery images={product.images} name={product.name} />
            : <div className="aspect-square rounded-3xl bg-peach"><Teddy className="h-full w-full p-16" /></div>}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1"><Badges badges={product.badges} /></div>
            <h1 className="text-3xl font-semibold">{product.name}</h1>
            <p className="flex items-baseline gap-3">
              <span className="text-2xl font-bold">{formatPKR(product.price)}</span>
              {product.compareAt && <s className="text-mocha">{formatPKR(product.compareAt)}</s>}
            </p>
            <BuyBox id={product.id} name={product.name} sizes={product.sizes} stock={product.stock}
              whatsapp={whatsappLink(settings.whatsapp, product.name)} />
            <ul className="card space-y-1 text-sm font-bold">
              <li>♥ Cash on Delivery nationwide</li>
              <li>♥ Delivery in 2–4 working days</li>
              <li>♥ 7-day easy replacement</li>
            </ul>
            {/* Description is cleaned on the server before it is saved. */}
            <div className="rich" dangerouslySetInnerHTML={{ __html: product.description }} />
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-2xl font-semibold">You may also love</h2>
            <ProductGrid products={related} />
          </section>
        )}
      </div>
    </Shell>
  );
}
