import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { BeatBox } from "@/components/beat-box";
import { VerifyForm } from "@/components/verify-form";
import { pageMetadata } from "@/lib/seo";

const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: "400" });

/** The QR code on the Beat silencer opens this page. Never change its address: printed codes would stop working. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Verify Your Beat Silencer | ABMS, Lahore",
    description: "Thank you for buying a Beat exhaust from ABMS, Lahore. Enter your WhatsApp number and our team will help you check that your silencer is genuine.",
    path: "/verify",
  }),
  robots: { index: false },
};

export default function VerifyPage() {
  return (
    <section className="overflow-hidden bg-ink bg-[radial-gradient(50rem_38rem_at_72%_45%,#5c0a0a,transparent_72%)] text-white">
      <div className="wrap grid items-center gap-x-12 pt-2 pb-10 lg:min-h-[calc(100dvh-7rem)] lg:grid-cols-2 lg:py-12">
        <div className="lg:col-start-2">
          <BeatBox />
        </div>
        <div className="mt-1 text-center lg:col-start-1 lg:row-start-1 lg:mt-0">
          <h1 className="slant text-[clamp(2.75rem,6vw,5rem)] leading-[0.92]">
            Verify your <span className="text-yellow">Beat silencer</span>
          </h1>
          <p lang="ur" dir="rtl" className={`${nastaliq.className} mt-1 text-xl leading-[2.1] text-yellow lg:mt-3 lg:text-3xl lg:leading-[2.1]`}>
            آپ کے دلوں کی دھڑکن
          </p>
          <p className="mt-1.5 mb-4 text-[15px] text-white/90 max-[359px]:text-[13px] sm:text-lg lg:mt-3 lg:mb-6">Thank you for buying a Beat exhaust from ABMS.</p>
          <div className="mx-auto max-w-lg">
            <VerifyForm />
          </div>
        </div>
      </div>
    </section>
  );
}
