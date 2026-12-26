import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import Icon, { Teddy } from "@/components/store/Icon";
import JsonLd from "@/components/store/JsonLd";
import { ProductGrid } from "@/components/store/ProductCard";
import Shell from "@/components/store/Shell";
import { getCategories, getHero, getProducts, getReviews, getSettings, whatsappLink } from "@/lib/catalog";

import { SITE_URL } from "@/lib/utils";

export const revalidate = 60;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const has = (file: string) => existsSync(join(process.cwd(), "public", "images", file));
const tints = ["bg-peach", "bg-blush", "bg-sky"];

const trust = [
  ["cash", "Cash on Delivery", "Pay when it arrives"],
  ["truck", "Fast Delivery", "2–4 working days"],
  ["swap", "Easy Replacement", "Within 7 days"],
  ["chat", "WhatsApp Support", "We are happy to help"],
] as const;

const care = [
  ["Soft cotton", "Gentle fabrics chosen for delicate newborn skin."],
  ["Skin-friendly", "Comfortable pieces made for all-day cuddles."],
  ["Picked with care", "Every item is selected with little ones in mind."],
];

const faqs = [
  ["How long does delivery take?", "Orders usually arrive in 2–4 working days anywhere in Pakistan."],
  ["Do you offer Cash on Delivery?", "Yes. Cash on Delivery is available nationwide."],
  ["Can I replace an item?", "Yes, within 7 days. Contact us and we will help you."],
  ["Is the fabric safe for newborns?", "We choose soft, skin-friendly fabrics. Please wash new clothes before first use and check each product description."],
];

function Section({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-7">
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
        {href && <Link href={href} className="shrink-0 py-2 text-sm font-bold underline">View all</Link>}
      </div>
      {children}
    </section>
  );
}

export default async function HomePage() {
  const [hero, categories, products, reviews, settings] = await Promise.all(
    [getHero(), getCategories(), getProducts(), getReviews(), getSettings()]);
  const hot = products.filter((p) => p.badges.includes("hot")).slice(0, 4);
  const featured = products.filter((p) => p.isFeatured).slice(0, 8);
  const chat = whatsappLink(settings.whatsapp, "Assalam o Alaikum! I would like help choosing a gift.");

  // An image set in Admin > Hero wins. Otherwise the files in public/images are used.
  const mobile = hero?.image ?? (has("hero-mobile.jpg") ? "/images/hero-mobile.jpg" : null);
  const desktop = hero?.image ?? (has("hero-desktop.jpg") ? "/images/hero-desktop.jpg" : null);
  const image = mobile ?? desktop;

  const shared = { alt: "Baby clothes and gift sets from LittleAttire", sizes: "(min-width: 768px) 560px, 100vw" };

  return (
    <Shell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "OnlineStore", name: settings.storeName, url: SITE_URL }} />
      <section className="mx-auto max-w-6xl px-4 pt-4">
        <div className="grid overflow-hidden rounded-3xl bg-peach md:grid-cols-2 md:items-center">
          {image ? (
            <picture className="block md:order-2">
              {desktop && <source media="(min-width: 768px)" srcSet={getImageProps({ ...shared, src: desktop, width: 1920, height: 800 }).props.srcSet} sizes={shared.sizes} />}
              <img {...getImageProps({ ...shared, src: image, width: 1080, height: 1350 }).props} alt={shared.alt}
                fetchPriority="high" loading="eager" className="h-auto max-h-[60dvh] w-full object-cover" />
            </picture>
          ) : <Teddy className="mx-auto w-44 pt-6 md:order-2 md:w-72 md:py-8" />}
          <div className="space-y-3 p-6 md:p-10">
            <p className="font-bold text-orange">Made with Love ♥</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{hero?.heading ?? "Perfect for Every Little One"}</h1>
            <p className="text-lg text-mocha">{hero?.subheading ?? "Soft newborn clothes and gift sets, delivered to your door."}</p>
            <Link href={hero?.ctaHref || "/shop"} className="btn">{hero?.ctaLabel || "Shop Now"}</Link>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <Section title="Shop by Collection">
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {categories.map((c, i) => (
              <li key={c.id}>
                <Link href={`/collections/${c.slug}`} className="block text-center">
                  <span className={`relative block aspect-square overflow-hidden rounded-3xl ${tints[i % 3]}`}>
                    {c.image
                      ? <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 150px, 33vw" className="object-cover" />
                      : <Teddy className="h-full w-full p-4" />}
                  </span>
                  <span className="mt-2 block text-sm font-bold leading-tight">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Why Parents Trust Us">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {trust.map(([icon, title, text]) => (
            <li key={title} className="card text-center">
              <span className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-peach text-orange"><Icon name={icon} /></span>
              <h3 className="font-medium">{title}</h3>
              <p className="text-sm text-mocha">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {hot.length > 0 && <Section title="Best Sellers" href="/best-sellers"><ProductGrid products={hot} /></Section>}

      <Section title="Perfect Gifts for Every Little One">
        <div className="grid grid-cols-2 gap-3">
          {([["For Baby Boys", "boys", "bg-sky"], ["For Baby Girls", "girls", "bg-blush"]] as const).map(([label, key, tint]) => {
            const c = categories.find((x) => x.slug.includes(key));
            return (
              <Link key={key} href={c ? `/collections/${c.slug}` : "/shop"} className={`${tint} rounded-3xl p-5 text-center`}>
                <span aria-hidden="true" className="mb-2 flex justify-center text-orange"><Icon name="heart" size={40} /></span>
                <span className="font-display block text-xl font-semibold">{label}</span>
                <span className="text-sm font-bold underline">Shop now</span>
              </Link>
            );
          })}
        </div>
      </Section>

      {featured.length > 0 && <Section title="Featured Products" href="/shop"><ProductGrid products={featured} /></Section>}

      <Section title="Purity & Care">
        <ul className="grid gap-3 sm:grid-cols-3">
          {care.map(([title, text], i) => (
            <li key={title} className={`${tints[i]} rounded-3xl p-5`}><h3 className="text-lg font-semibold">{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </Section>

      <Section title="Customer Reviews">
        {reviews.length ? (
          <ul className="flex snap-x gap-3 overflow-x-auto pb-2" tabIndex={0} aria-label="Reviews, scroll sideways">
            {reviews.map((r) => (
              <li key={r.id} className="card w-72 shrink-0 snap-start">
                <p className="text-orange" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                <p className="my-2">{r.body}</p>
                <p className="text-sm font-bold">{r.customer_name}{r.city ? `, ${r.city}` : ""}</p>
              </li>
            ))}
          </ul>
        ) : <p className="card text-mocha">Real reviews from our parents will appear here ♥</p>}
      </Section>

      <Section title="Questions Parents Ask">
        <div className="space-y-2">
          {faqs.map(([q, a]) => (
            <details key={q} className="card">
              <summary className="min-h-8 cursor-pointer font-bold">{q}</summary>
              <p className="mt-2 text-mocha">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Need help choosing?">
        <div className="rounded-3xl bg-sky p-6 text-center">
          <p className="mb-3">Tell us the baby&apos;s age and your budget, and we will suggest a gift.</p>
          {chat ? <a href={chat} className="btn">Chat on WhatsApp</a> : <p className="font-bold">WhatsApp chat is coming soon.</p>}
        </div>
      </Section>

      <Section title="Join Our Little Family">
        <div className="rounded-3xl bg-blush p-6 text-center">
          <p className="mb-3">New arrivals, gift ideas and sweet moments ♥</p>
          {settings.instagram ? <a href={settings.instagram} className="btn">Follow on Instagram</a> : <p className="font-bold">Our Instagram page is coming soon.</p>}
        </div>
      </Section>
    </Shell>
  );
}
