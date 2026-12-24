import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { SectionHeading } from "./section-heading";

type Props = { title?: string; items?: { q: string; a: string }[]; schema?: boolean };

/** Mark each set of questions up on one page only: pass schema={false} where it is repeated. */
export function Faqs({ title = "Common questions", items = faqs, schema = true }: Props) {
  return (
    <section className="bg-mist py-16 sm:py-24">
      {schema && <JsonLd data={faqSchema(items)} />}
      <div className="wrap grid gap-x-14 lg:grid-cols-[1fr_1.6fr]">
        <div><SectionHeading title={title} text="Anything else? Ask us on WhatsApp." /></div>
        <div className="border-t border-ink/20">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-ink/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-red transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
