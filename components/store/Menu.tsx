"use client";

import { usePathname } from "next/navigation";

// A <details> menu that closes itself after you move to another page or tap a link.
export default function Menu({ label, className, children }: {
  label: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  return (
    <details key={path} className={className}
      onClick={(e) => { if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false; }}>
      <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-1 font-bold [&::-webkit-details-marker]:hidden">
        {label}
      </summary>
      {children}
    </details>
  );
}
