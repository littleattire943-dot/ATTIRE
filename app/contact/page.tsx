import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/store/Shell";
import { getSettings, whatsappLink } from "@/lib/catalog";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact LittleAttire.pk for help with baby clothes, gift sets and your order.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSettings();
  const chat = whatsappLink(s.whatsapp, "Assalam o Alaikum! I need help from LittleAttire.pk");
  return (
    <Shell>
      <div className="mx-auto max-w-xl space-y-4 px-4 py-6">
        <h1 className="text-3xl font-semibold">Contact Us</h1>
        <p>We are happy to help with sizes, gifts and your orders ♥</p>
        <div className="card space-y-3">
          {chat && <a href={chat} className="btn w-full">Chat on WhatsApp</a>}
          {s.email && <p>Email: <a href={`mailto:${s.email}`} className="font-bold underline">{s.email}</a></p>}
          {s.supportHours && <p>Hours: {s.supportHours}</p>}
          {s.instagram && <a href={s.instagram} className="block py-2 font-bold underline">Instagram</a>}
          {s.facebook && <a href={s.facebook} className="block py-2 font-bold underline">Facebook</a>}
          {!chat && !s.email && <p>Our contact details are coming soon.</p>}
          <Link href="/track-order" className="block py-2 font-bold underline">Track your order</Link>
        </div>
      </div>
    </Shell>
  );
}
