import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/hero", label: "Banner" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/pages", label: "Policies" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <header className="flex flex-wrap items-center gap-2 py-4">
        <nav aria-label="Admin" className="flex flex-wrap gap-2">
          {links.map((l) => <Link key={l.href} href={l.href} className="btn-light">{l.label}</Link>)}
        </nav>
        <form action={logout} className="ml-auto">
          <button className="min-h-11 px-3 font-bold underline">Log out</button>
        </form>
      </header>
      <main>{children}</main>
    </div>
  );
}
