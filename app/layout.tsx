import { hasImage } from "@/lib/has-image";
import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { SITE_URL } from "@/lib/utils";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "LittleAttire.pk | Baby Clothes & Newborn Gifts in Pakistan", template: "%s | LittleAttire.pk" },
  description: "Soft, skin-friendly baby clothes, newborn gift sets and accessories. Cash on Delivery across Pakistan.",
  openGraph: {
    siteName: "LittleAttire.pk", locale: "en_PK", type: "website",
    ...(hasImage("og-image.jpg") && { images: ["/images/og-image.jpg"] }),
  },
  ...(hasImage("icon.png") && { icons: { icon: "/images/icon.png", apple: "/images/icon.png" } }),
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#fff8ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
