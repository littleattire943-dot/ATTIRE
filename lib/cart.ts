"use client";

import { useSyncExternalStore } from "react";

export type CartItem = { productId: string; size: string; quantity: number };

const KEY = "la-cart";
let memory = "[]"; // used if the browser blocks storage

const read = () => {
  try { return localStorage.getItem(KEY) ?? "[]"; } catch { return memory; }
};

export function writeCart(items: CartItem[]) {
  memory = JSON.stringify(items);
  try { localStorage.setItem(KEY, memory); } catch {}
  window.dispatchEvent(new Event(KEY));
}

const subscribe = (cb: () => void) => {
  window.addEventListener(KEY, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(KEY, cb);
    window.removeEventListener("storage", cb);
  };
};

const parse = (raw: string): CartItem[] => {
  try {
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((i) => i?.productId && i.quantity > 0) : [];
  } catch {
    return [];
  }
};

export const useCart = () => parse(useSyncExternalStore(subscribe, read, () => "[]"));

// False on the server and during the first paint, before the saved cart can be read.
export const useCartReady = () => useSyncExternalStore(subscribe, () => true, () => false);

export function addToCart(productId: string, size: string) {
  const items = parse(read());
  const found = items.find((i) => i.productId === productId && i.size === size);
  if (found) found.quantity = Math.min(10, found.quantity + 1);
  else items.push({ productId, size, quantity: 1 });
  writeCart(items.slice(0, 20));
}
