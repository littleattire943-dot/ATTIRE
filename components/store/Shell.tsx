import { hasImage } from "@/lib/has-image";
import Link from "next/link";
import Image from "next/image";
import { getCategories, getSettings, isDemo, whatsappLink } from "@/lib/catalog";
import { categoryTree } from "@/lib/categories";
import { formatPKR } from "@/lib/utils";
import Analytics from "./Analytics";
import CartLink from "./CartLink";
import Icon from "./Icon";
import Menu from "./Menu";

const nav = [
  ["Shop All", "/shop"],
  ["New Arrivals", "/new-arrivals"],
  ["Best Sellers", "/best-sellers"],
  ["Sale", "/sale"],
] as const;

export default async function Shell({ children }: { children: React.ReactNode }) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  const tree = categoryTree(categories);
  const logo = hasImage("logo.png");
  const chat = whatsappLink(settings.whatsapp, "Assalam o Alaikum! I have a question about LittleAttire.pk");
  const announcement = settings.announcement
    ?? (settings.freeShipping ? `Free Shipping on orders above ${formatPKR(settings.freeShipping)}` : "Cash on Delivery all over Pakistan");
  const brand = logo
    ? <Image src="/images/logo.png" alt={settings.storeName} width={150} height={50} />
    : <span className="font-display text-xl font-semibold">{settings.storeName}</span>;

  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
      {isDemo && <p className="bg-sage px-4 py-1 text-center text-xs font-bold">Preview mode: sample products. Connect Supabase to show yours.</p>}
      <p className="bg-cocoa px-4 py-2 text-center text-sm font-bold text-cream">{announcement} ♥</p>

      <header className="relative z-20 border-b border-sand bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
          <Menu className="lg:hidden" label={<><Icon name="menu" /><span className="sr-only">Menu</span></>}>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-b border-sand bg-white p-4 shadow-lg">
              {nav.map(([label, href]) => <Link key={href} href={href} className="block py-3 font-bold">{label}</Link>)}
              <Link href="/blog" className="block py-3 font-bold">Blog</Link>
              <Link href="/contact" className="block py-3 font-bold">Contact Us</Link>
              <p className="label mt-2">Shop by category</p>
              <Link href="/collections" className="block py-2 text-sm font-bold underline">All categories</Link>
              <div className="space-y-2">
                {tree.map((m) => m.children.length === 0
                  ? <Link key={m.id} href={`/collections/${m.slug}`} className="block rounded-xl bg-sand px-3 py-3 text-sm font-bold">{m.name}</Link>
                  : (
                    <details key={m.id} className="rounded-xl bg-sand px-3">
                      <summary className="cursor-pointer py-3 text-sm font-bold">{m.name}</summary>
                      <Link href={`/collections/${m.slug}`} className="block py-2 text-sm font-bold underline">View all</Link>
                      {m.children.map((c) => <Link key={c.id} href={`/collections/${c.slug}`} className="block py-2 text-sm">{c.name}</Link>)}
                    </details>
                  ))}
              </div>
            </nav>
          </Menu>

          <Link href="/" className="mr-auto flex items-center gap-2 lg:mr-0">{brand}</Link>

          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
            <Menu label={<>Categories <span aria-hidden="true">▾</span></>}>
              <div className="absolute inset-x-0 top-full border-b border-sand bg-white shadow-lg">
                <div className="mx-auto grid max-h-[70dvh] max-w-6xl grid-cols-4 gap-3 overflow-y-auto p-6">
                  {tree.map((m) => (
                    <div key={m.id} className="rounded-2xl bg-cream p-3">
                      <Link href={`/collections/${m.slug}`} className="block font-bold hover:text-choco">{m.name}</Link>
                      {m.children.map((c) => <Link key={c.id} href={`/collections/${c.slug}`} className="block py-1 text-sm hover:text-choco">{c.name}</Link>)}
                    </div>
                  ))}
                </div>
              </div>
            </Menu>
            {nav.map(([label, href]) => <Link key={href} href={href} className="font-bold hover:text-choco">{label}</Link>)}
          </nav>

          <div className="flex">
            <Link href="/shop#search" aria-label="Search" className="flex size-11 items-center justify-center"><Icon name="search" /></Link>
            <CartLink />
          </div>
        </div>
      </header>

      <Analytics />
      <main id="content">{children}</main>

      <footer className="mt-12 bg-cocoa text-cream">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold">{settings.storeName}</p>
            <p className="mt-2 text-sm">Made with Love ♥ Soft things for every little one.</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-bold">Shop</p>
            {nav.map(([label, href]) => <Link key={href} href={href} className="block py-2 text-sm">{label}</Link>)}
          </nav>
          <div className="text-sm">
            <p className="font-bold">Help</p>
            <Link href="/collections" className="block py-2 underline">All categories</Link>
            <Link href="/contact" className="block py-2 underline">Contact Us</Link>
            <Link href="/blog" className="block py-2 underline">Blog</Link>
            <Link href="/policies/shipping" className="block py-2 underline">Shipping Policy</Link>
            <Link href="/policies/returns" className="block py-2 underline">Returns and Replacement</Link>
            <Link href="/policies/privacy" className="block py-2 underline">Privacy Policy</Link>
            <Link href="/track-order" className="block py-2 underline">Track your order</Link>
            <p className="py-2">Cash on Delivery · 7-day replacement</p>
            {settings.supportHours && <p className="py-1">{settings.supportHours}</p>}
            {chat && <a href={chat} className="block py-2 underline">WhatsApp us</a>}
            {settings.email && <a href={`mailto:${settings.email}`} className="block py-2 underline">{settings.email}</a>}
            {settings.instagram && <a href={settings.instagram} className="block py-2 underline">Instagram</a>}
            {settings.facebook && <a href={settings.facebook} className="block py-2 underline">Facebook</a>}
          </div>
        </div>
        <p className="border-t border-cream/20 px-4 py-4 text-center text-xs">© {new Date().getFullYear()} {settings.storeName}</p>
      </footer>

      {chat && (
        <a href={chat} aria-label="Chat on WhatsApp"
          className="fixed bottom-4 right-4 z-30 flex size-14 items-center justify-center rounded-full bg-[#0f7a43] text-white shadow-lg">
          <Icon name="chat" size={28} />
        </a>
      )}
    </>
  );
}
