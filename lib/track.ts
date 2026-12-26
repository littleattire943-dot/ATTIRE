// Sends shop events to Google Analytics and/or Tag Manager, only if their IDs are set.
declare global {
  interface Window { dataLayer?: unknown[] }
}

export function track(event: "add_to_cart" | "begin_checkout" | "purchase" | "whatsapp_click", data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (process.env.NEXT_PUBLIC_GA_ID) {
    // gtag.js reads "arguments" objects from the data layer.
    (function () { window.dataLayer!.push(arguments); } as (...args: unknown[]) => void)("event", event, data);
  }
  if (process.env.NEXT_PUBLIC_GTM_ID) window.dataLayer.push({ event, ...data });
}
