import type { Metadata, Viewport } from "next";
import InstallApp from "@/components/admin/InstallApp";

// The app files are linked here only, so the shop itself is not installable.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
  manifest: "/admin.webmanifest",
  icons: { icon: "/admin-icons/icon-192.png", apple: "/admin-icons/apple-180.png" },
  appleWebApp: { capable: true, title: "LA Admin" },
};

export const viewport: Viewport = { themeColor: "#5d3e29" };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <InstallApp />
      {children}
    </>
  );
}
