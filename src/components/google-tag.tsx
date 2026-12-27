import Script from "next/script";
import { site } from "@/lib/site";

/** Google Tag Manager, with Google Analytics inside it. Runs on the live site only, so our own tests are not counted as visits. */
export function GoogleTag() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <>
      <Script id="google-tag">{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}</Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${site.googleTag}`} />
    </>
  );
}
