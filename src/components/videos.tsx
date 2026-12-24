import { SectionHeading } from "./section-heading";
import { VideoRow } from "./video-row";

export function Videos() {
  return (
    <section className="wrap py-16 sm:py-24">
      <SectionHeading title="Videos from the workshop" text="Shocks, silencers and engine work, from our TikTok." />
      <VideoRow />
    </section>
  );
}
