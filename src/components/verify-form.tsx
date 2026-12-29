"use client";

import { ArrowRight, BadgeCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { verifyMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

/** Starts as one button. The form takes its place when it is pressed. */
export function VerifyForm() {
  const [started, setStarted] = useState(false);
  const [url, setUrl] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const link = whatsappUrl(verifyMessage(get("name"), get("city"), get("phone")));
    setUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  if (!started)
    return (
      <button
        type="button"
        data-own-chat
        onClick={() => setStarted(true)}
        className="btn min-h-16 w-full bg-red px-8 text-2xl text-white shadow-[0_0_1.5rem_#ff2a1a80] animate-beat hover:bg-red-dark sm:w-auto"
      >
        <BadgeCheck className="size-7" aria-hidden="true" /> Verify now <ArrowRight className="size-6" aria-hidden="true" />
      </button>
    );

  return (
    <form onSubmit={submit} data-own-chat className="rounded-xl bg-white p-5 text-left text-ink sm:p-6">
      <h2 className="slant text-3xl">Authenticate your product</h2>
      <label className="mt-4 grid gap-1.5 font-medium">
        Your name
        <input name="name" required autoFocus pattern=".*\S.*" title="Enter your name" maxLength={80} autoComplete="name" className="field text-lg font-normal" />
      </label>
      <label className="mt-4 grid gap-1.5 font-medium">
        Your city
        <input name="city" required pattern=".*\S.*" title="Enter your city" maxLength={60} placeholder="Lahore" autoComplete="address-level2" className="field text-lg font-normal" />
      </label>
      <label className="mt-4 grid gap-1.5 font-medium">
        Your WhatsApp number
        <input
          name="phone"
          type="tel"
          required
          pattern="[+0-9][0-9 \-]{9,16}"
          title="Enter a phone number, e.g. 0300 1234567"
          placeholder="0300 1234567"
          autoComplete="tel"
          className="field text-lg font-normal"
        />
      </label>
      <button type="submit" className="btn mt-4 w-full bg-wa text-lg text-white hover:bg-wa-dark">
        <WhatsAppIcon /> Send on WhatsApp
      </button>
      <p role="status" className="mt-3 text-muted">
        {url ? (
          <>
            Press send in WhatsApp. Our team will check your silencer and reply to you there.{" "}
            <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-wa underline">
              Open WhatsApp again
            </a>
          </>
        ) : (
          "WhatsApp opens with your message ready. Our team checks your silencer and replies to you there."
        )}
      </p>
    </form>
  );
}
