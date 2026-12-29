"use client";

import { ArrowRight, BadgeCheck, CircleAlert, History } from "lucide-react";
import { useState, type FormEvent } from "react";
import { verify, type VerifyResult } from "@/lib/verify";
import { verifyMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

type Known = Extract<VerifyResult, { code: string }>;

const onDate = (date?: string) =>
  date ? ` on ${new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}` : "";

function answer(r: Known) {
  if (r.status === "used")
    return {
      icon: CircleAlert,
      color: "text-red",
      title: "This code was used before",
      text: `Someone already verified this code${onDate(r.date)}. Send us a message and we will check your silencer with you.`,
    };
  if (r.status === "again")
    return { icon: History, color: "text-wa", title: "You already verified this silencer", text: `You checked this code${onDate(r.date)}. It is one of our codes.` };
  return r.checked
    ? { icon: BadgeCheck, color: "text-wa", title: "Genuine Beat silencer", text: "Your code is genuine and this is its first check. Thank you for buying from ABMS." }
    : { icon: BadgeCheck, color: "text-wa", title: "Your code is correct", text: "Send it to us on WhatsApp to finish. Our team will confirm that nobody used it before." };
}

/** Starts as one button, then the form, then the answer. */
export function VerifyForm() {
  const [step, setStep] = useState<"start" | "form" | "checking">("start");
  const [problem, setProblem] = useState<"unknown" | "error" | null>(null);
  const [done, setDone] = useState<{ result: Known; url: string } | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const input = { name: get("name"), phone: get("phone"), code: get("code") };
    setStep("checking");
    setProblem(null);
    const result = await verify(input);
    setStep("form");
    if (!("code" in result)) return setProblem(result.status);
    setDone({ result, url: whatsappUrl(verifyMessage({ ...input, code: result.code, status: result.status })) });
    window.scrollTo({ top: 0 });
  }

  if (step === "start")
    return (
      <button
        type="button"
        data-own-chat
        onClick={() => setStep("form")}
        className="btn min-h-16 w-full bg-red px-8 text-2xl text-white shadow-[0_0_1.5rem_#ff2a1a80] animate-beat hover:bg-red-dark sm:w-auto"
      >
        <BadgeCheck className="size-7" aria-hidden="true" /> Verify now <ArrowRight className="size-6" aria-hidden="true" />
      </button>
    );

  if (done) {
    const { icon: Icon, color, title, text } = answer(done.result);
    return (
      <div data-own-chat data-verified={done.result.status !== "used" || undefined} className="rounded-xl bg-white p-5 text-ink sm:p-6">
        <div role="status">
          <Icon className={`mx-auto size-14 ${color}`} strokeWidth={1.75} aria-hidden="true" />
          <h2 className={`slant mt-2 text-3xl ${color}`}>{title}</h2>
          <p className="mt-2">{text}</p>
          <p className="mt-3 text-lg font-bold tracking-wide">{done.result.code}</p>
        </div>
        <a href={done.url} target="_blank" rel="noopener noreferrer" className="btn mt-4 w-full bg-wa text-lg text-white hover:bg-wa-dark">
          <WhatsAppIcon /> Send on WhatsApp
        </a>
        <button type="button" onClick={() => setDone(null)} className="mt-2 min-h-11 px-3 font-medium underline">
          Check another code
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} data-own-chat className="rounded-xl bg-white p-5 text-left text-ink sm:p-6">
      <h2 className="slant text-3xl">Authenticate your product</h2>
      <label className="mt-4 grid gap-1.5 font-medium">
        Your name
        <input name="name" required autoFocus pattern=".*\S.*" title="Enter your name" maxLength={80} autoComplete="name" className="field text-lg font-normal" />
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
      <label className="mt-4 grid gap-1.5 font-medium">
        Code on the sticker
        <input
          name="code"
          required
          pattern=".*\S.*"
          title="Enter the code on the sticker"
          maxLength={24}
          placeholder="BR-0000-XXXXXX"
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={problem === "unknown" || undefined}
          aria-describedby="verify-problem"
          className="field text-lg font-normal uppercase aria-invalid:border-red"
        />
      </label>
      <p id="verify-problem" role="alert" className="mt-2 font-medium text-red empty:hidden">
        {problem === "unknown" && "We could not find this code. Check every letter and number on the sticker and try again."}
        {problem === "error" && "We could not check the code. Check your internet and try again."}
      </p>
      <button type="submit" disabled={step === "checking"} className="btn mt-4 w-full bg-red text-lg text-white hover:bg-red-dark disabled:opacity-70">
        <BadgeCheck className="size-6" aria-hidden="true" /> {step === "checking" ? "Checking..." : "Verify"}
      </button>
      <p className="mt-3 text-sm text-muted">
        {problem ? (
          <>
            Need help?{" "}
            <a href={whatsappUrl("Assalam o Alaikum ABMS, I need help to verify my *Beat silencer*.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-wa underline">
              Message us on WhatsApp
            </a>
          </>
        ) : (
          "ABMS keeps your name and number with the code, so that nobody else can use it."
        )}
      </p>
    </form>
  );
}
