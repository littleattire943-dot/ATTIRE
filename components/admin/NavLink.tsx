"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";

function Label({ text }: { text: string }) {
  const { pending } = useLinkStatus();
  return <>{pending && <span className="spinner" aria-hidden="true" />}{text}</>;
}

// Admin menu button: spins while the page loads and stays dark on the current page.
export default function NavLink({ href, label }: { href: string; label: string }) {
  const path = usePathname();
  const active = href === "/admin" ? path === href : path.startsWith(href);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={active ? "btn" : "btn-light"}>
      <Label text={label} />
    </Link>
  );
}
