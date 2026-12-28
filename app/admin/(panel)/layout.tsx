import LogoutButton from "@/components/admin/LogoutButton";
import NavLink from "@/components/admin/NavLink";
import PageHelp from "@/components/admin/PageHelp";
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
          {links.map((l) => <NavLink key={l.href} href={l.href} label={l.label} />)}
        </nav>
        <form action={logout} className="ml-auto">
          <LogoutButton />
        </form>
      </header>
      <main>
        <PageHelp />
        {children}
      </main>
    </div>
  );
}
