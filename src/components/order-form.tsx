"use client";

import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { saveLastOrder } from "@/lib/last-order";
import { formatPrice } from "@/lib/products";
import { site } from "@/lib/site";
import { emailUrl, hasUnpriced, orderMessage, orderTotal, whatsappUrl, type OrderLine } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

export function OrderForm({ lines, title, fromCart = false }: { lines: OrderLine[]; title: string; fromCart?: boolean }) {
  const router = useRouter();
  const onlyServices = lines.every((l) => l.product.category === "services");
  const total = orderTotal(lines);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const message = orderMessage(lines, {
      name: get("name"),
      phone: get("phone"),
      address: get("address"),
      note: get("note"),
    });
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const subject = `Order: ${lines.length === 1 ? lines[0].product.title : `${lines.length} parts`}`;
    const channel = button?.value === "email" ? "email" : "whatsapp";
    const url = channel === "email" ? emailUrl(subject, message) : whatsappUrl(message);
    // The thank-you page uses this to show the order and to open the message again.
    saveLastOrder({
      channel,
      url,
      name: get("name"),
      items: lines.map(({ product, qty }) => ({
        title: product.title,
        qty,
        price: formatPrice(product.price === null ? null : product.price * qty),
      })),
      total: total ? formatPrice(total) : null,
      isService: onlyServices,
      fromCart,
    });
    if (channel === "email") window.location.assign(url);
    else window.open(url, "_blank", "noopener,noreferrer");
    router.push("/thank-you");
  }

  return (
    <form onSubmit={submit} className="self-start rounded-xl bg-mist p-5 sm:p-7">
      <h2 className="slant text-3xl">{title}</h2>
      <div className="mt-5 grid gap-4">
        <label className="grid gap-1.5 font-medium">
          Name
          <input name="name" required pattern=".*\S.*" maxLength={80} autoComplete="name" className="field font-normal" />
        </label>
        <label className="grid gap-1.5 font-medium">
          Phone
          <input name="phone" type="tel" required pattern="[+0-9][0-9 \-]{9,16}" title="Enter a phone number, e.g. 0300 1234567" autoComplete="tel" className="field font-normal" />
        </label>
        {!onlyServices && (
          <label className="grid gap-1.5 font-medium">
            Full address with city
            <textarea name="address" required rows={2} maxLength={400} autoComplete="street-address" className="field font-normal" />
          </label>
        )}
        <label className="grid gap-1.5 font-medium">
          Note (optional)
          <input name="note" maxLength={300} placeholder="Bike model or year" className="field font-normal" />
        </label>
      </div>
      {total > 0 && (
        <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5">
          <span className="text-lg font-medium">Total</span>
          <span className="text-2xl font-bold">{formatPrice(total)}</span>
        </div>
      )}
      <p className={total > 0 ? "mt-1 text-muted" : "mt-5 text-muted"}>
        {hasUnpriced(lines) && "We will reply with the price. "}
        {!onlyServices && "Delivery charges are confirmed when you order."}
      </p>
      <div className="mt-5 grid gap-3">
        <button type="submit" value="whatsapp" className="btn bg-wa text-lg text-white hover:bg-wa-dark">
          <WhatsAppIcon /> Send on WhatsApp
        </button>
        {site.email && (
          <button type="submit" value="email" className="btn border border-ink text-lg hover:bg-ink hover:text-white">
            <Mail className="size-5" /> Send by email
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-muted">Your message opens already written. Press send to finish.</p>
    </form>
  );
}
