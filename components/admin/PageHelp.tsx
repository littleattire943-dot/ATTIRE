"use client";

import { usePathname } from "next/navigation";

const help: Record<string, string[]> = {
  "": ["Shows how many products and orders you have, your sales and the 5 newest orders."],
  orders: [
    "Tap an order to see the customer, address and items.",
    "Use Confirm on WhatsApp before sending the parcel.",
    "Change the status as the order moves. Cancelling puts the stock back.",
  ],
  products: [
    "Photos: square, 1200 × 1200 pixels. Keep the item in the middle. The first photo is the main one.",
    "Price is in whole rupees. Old price must be higher than the selling price.",
    "Add each size with its stock, for example 0-3 months. The age filter uses these sizes.",
    "Untick Visible in shop to hide a product without deleting it.",
  ],
  categories: [
    "Photo: square, 1000 × 1000 pixels. No text in the photo; the name is shown below it.",
    "A smaller Position number shows first.",
    "For a sub-category, choose its main category.",
    "Press Save after adding or changing a photo.",
  ],
  hero: [
    "Computer banner: 1920 × 800 pixels. Phone banner: 1080 × 1350 pixels. Upload both.",
    "Keep faces and text near the middle.",
    "Tick Show heading and button only if the picture has no text of its own. Press Save.",
  ],
  reviews: ["Add only real customer words, with their permission. Up to 400 characters."],
  blog: [
    "Cover photo: 1200 × 800 pixels.",
    "A post stays a Draft until you tick Published and save.",
  ],
  pages: ["Privacy, Shipping and Returns pages. Change the drafts to match how you really work, then save each one."],
  settings: [
    "Write the WhatsApp number like 03001234567. The WhatsApp button appears once it is saved.",
    "Delivery charge and free shipping amount are in whole rupees.",
    "Social links must start with https://",
  ],
};

export default function PageHelp() {
  const path = usePathname();
  const tips = help[path.split("/")[2] ?? ""];
  if (!tips) return null;
  return (
    <details key={path} className="card mb-4">
      <summary className="min-h-8 cursor-pointer font-bold">How to use this page</summary>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {tips.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </details>
  );
}
