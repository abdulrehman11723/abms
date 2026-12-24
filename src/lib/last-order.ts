"use client";

import { useMemo, useSyncExternalStore } from "react";

export type LastOrder = {
  channel: "whatsapp" | "email";
  /** Opens the written message again. */
  url: string;
  name: string;
  items: { title: string; qty: number; price: string }[];
  total: string | null;
  isService: boolean;
  /** True until the cart this order came from has been emptied. */
  fromCart: boolean;
};

const KEY = "abms-last-order";
// Also kept in memory, in case the browser blocks storage.
let memory: string | null = null;

export function saveLastOrder(order: LastOrder) {
  memory = JSON.stringify(order);
  try {
    sessionStorage.setItem(KEY, memory);
  } catch {}
}

function read() {
  if (memory) return memory;
  try {
    memory = sessionStorage.getItem(KEY);
  } catch {}
  return memory;
}

const subscribe = () => () => {};

export function useLastOrder(): LastOrder | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as LastOrder) : null;
    } catch {
      return null;
    }
  }, [raw]);
}
