"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/cart";

export function QtyStepper({ qty, onChange, label }: { qty: number; onChange: (qty: number) => void; label: string }) {
  const button = "grid size-11 place-items-center hover:bg-mist disabled:opacity-35";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-md border border-[#a19cad]">
      <button type="button" className={button} disabled={qty <= 1} onClick={() => onChange(qty - 1)} aria-label="Decrease quantity">
        <Minus className="size-4" />
      </button>
      <output className="w-9 text-center font-semibold tabular-nums">{qty}</output>
      <button type="button" className={button} disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)} aria-label="Increase quantity">
        <Plus className="size-4" />
      </button>
    </div>
  );
}
