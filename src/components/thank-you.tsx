"use client";

import { Check, Mail } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { clearCart } from "@/lib/cart";
import { saveLastOrder, useLastOrder } from "@/lib/last-order";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

export function ThankYou() {
  const order = useLastOrder();

  useEffect(() => {
    if (!order?.fromCart) return;
    clearCart();
    saveLastOrder({ ...order, fromCart: false });
  }, [order]);

  const byEmail = order?.channel === "email";
  const app = byEmail ? "your email app" : "WhatsApp";
  const steps = [
    { title: "Press send", text: `Your message is written and waiting in ${app}. We only get it once you press send.` },
    order?.isService
      ? { title: "We reply", text: "We confirm the price and a time for your bike." }
      : { title: "We reply", text: "We confirm the parts, the price and delivery charges for your city." },
    order?.isService
      ? { title: "Come to the workshop", text: "Bring your bike at the time we agreed." }
      : { title: "You confirm", text: "Nothing is sent until you say yes." },
  ];

  return (
    <>
      <section className="bg-ink text-white">
        <div className="wrap py-14 sm:py-20">
          <span className="grid size-16 place-items-center rounded-full bg-wa sm:size-20">
            <Check className="size-9 sm:size-11" strokeWidth={3} aria-hidden="true" />
          </span>
          <h1 className="slant mt-6 text-6xl break-words sm:text-8xl">
            Thank you{order?.name ? <>, <span className="text-yellow">{order.name}</span></> : ""}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/90 sm:text-xl">
            One last step: press send in {app} so your {order?.isService ? "booking" : "order"} reaches us.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={order?.url ?? whatsappUrl(`Assalam o Alaikum ${site.name}, I have a question about my order.`)}
              target={byEmail ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="btn bg-wa px-6 text-lg hover:bg-wa-dark"
            >
              {byEmail ? <Mail className="size-5" /> : <WhatsAppIcon />}
              {order ? "Open my message again" : "Message us on WhatsApp"}
            </a>
            <Link href="/shop" className="btn border border-white/60 px-6 text-lg hover:bg-white hover:text-ink">
              Continue shopping
            </Link>
          </div>
        </div>
      </section>

      <section className={`wrap grid gap-12 py-14 sm:py-20 ${order ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}>
        <div>
          <h2 className="slant text-4xl sm:text-5xl">What happens next</h2>
          <ol className="mt-8 grid gap-7">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span aria-hidden="true" className="slant w-9 shrink-0 text-6xl text-red">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 max-w-md text-lg">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {order && (
          <div className="self-start rounded-xl bg-mist p-5 sm:p-7">
            <h2 className="slant text-3xl">{order.isService ? "Your booking" : "Your order"}</h2>
            <ul className="mt-4">
              {order.items.map((item) => (
                <li key={item.title} className="flex justify-between gap-4 border-b border-line py-3">
                  <span>
                    {item.title}
                    {!order.isService && <span className="text-muted"> x {item.qty}</span>}
                  </span>
                  <span className="shrink-0 font-semibold">{item.price}</span>
                </li>
              ))}
            </ul>
            {order.total && (
              <p className="mt-4 flex items-baseline justify-between">
                <span className="text-lg font-medium">Total</span>
                <span className="text-2xl font-bold">{order.total}</span>
              </p>
            )}
          </div>
        )}
      </section>
    </>
  );
}
