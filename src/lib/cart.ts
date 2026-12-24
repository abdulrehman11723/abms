"use client";

import { useSyncExternalStore } from "react";
import { getProduct } from "./products";
import type { OrderLine } from "./whatsapp";

type Cart = Record<string, number>;

const KEY = "abms-cart";
const EMPTY: Cart = {};
export const MAX_QTY = 99;

let cart: Cart | null = null;
const listeners = new Set<() => void>();

function load(): Cart {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    if (!raw || typeof raw !== "object") return {};
    return Object.fromEntries(
      Object.entries(raw).filter(
        ([slug, qty]) => getProduct(slug) && Number.isInteger(qty) && qty > 0 && qty <= MAX_QTY,
      ),
    );
  } catch {
    return {};
  }
}

const read = () => (cart ??= load());

function write(next: Cart) {
  cart = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the cart still works until the page is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    cart = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setQty(slug: string, qty: number) {
  const next = { ...read() };
  if (qty <= 0) delete next[slug];
  else next[slug] = Math.min(qty, MAX_QTY);
  write(next);
}

export const addToCart = (slug: string, qty = 1) => setQty(slug, (read()[slug] ?? 0) + qty);
export const clearCart = () => write({});

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const lines: OrderLine[] = Object.entries(items).flatMap(([slug, qty]) => {
    const product = getProduct(slug);
    return product ? [{ product, qty }] : [];
  });
  return { lines, count: lines.reduce((n, l) => n + l.qty, 0) };
}
