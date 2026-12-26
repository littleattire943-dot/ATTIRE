"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import Icon from "./Icon";

export default function CartLink() {
  const count = useCart().reduce((n, i) => n + i.quantity, 0);
  return (
    <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative flex size-11 items-center justify-center">
      <Icon name="bag" />
      {count > 0 && <span className="absolute right-0 top-0 min-w-5 rounded-full bg-orange px-1 text-center text-xs font-bold text-white">{count}</span>}
    </Link>
  );
}
