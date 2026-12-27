import Link from "next/link";
import type { ReactNode } from "react";
import { bikes, formatPrice, products } from "@/lib/products";
import { SectionHeading } from "./section-heading";

const priceRows = [
  { category: "front-shocks", label: "Front shock" },
  { category: "rear-shocks", label: "Rear shock" },
  { category: "shock-pumps", label: "Shock pump" },
  { category: "springs", label: "Rear shock spring" },
];

function A({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="border-b-2 border-red font-semibold hover:text-red">{children}</Link>;
}

/** Built from the product list, so the prices here are always the current ones. */
export function PriceTable() {
  return (
    <section className="bg-coal py-16 text-white sm:py-24">
      <div className="wrap">
        <SectionHeading
          title="Bike shock price in Lahore"
          text="Compare front shock, rear shock, pump and spring prices for your bike. Press a price to see the part."
          href="/shop"
          linkLabel="See all prices"
        />
        <table className="w-full table-fixed text-left sm:text-lg">
          <caption className="sr-only">Shock part prices for CD 70, CG 125 and China bikes in rupees</caption>
          <thead>
            <tr className="border-b-2 border-red">
              <th scope="col" className="py-4 pr-2 align-bottom font-semibold">Part</th>
              {bikes.map((b) => (
                <th key={b.slug} scope="col" className="py-4 pr-2 align-bottom">
                  <Link href={`/shop/${b.slug}`} className="slant text-xl text-yellow hover:underline sm:text-3xl">{b.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {priceRows.map((row) => (
              <tr key={row.category} className="border-b border-white/15">
                <th scope="row" className="py-4 pr-2 font-medium">
                  <Link href={`/shop/${row.category}`} className="hover:text-yellow">{row.label}</Link>
                </th>
                {bikes.map((b) => {
                  const p = products.find((x) => x.category === row.category && x.bike === b.slug && x.price !== null);
                  return (
                    <td key={b.slug} className="py-4 pr-2 font-bold tabular-nums">
                      {p ? (
                        <Link href={`/products/${p.slug}`} aria-label={`${p.title}, ${formatPrice(p.price)}`} className="hover:text-yellow">
                          {formatPrice(p.price)}
                        </Link>
                      ) : (
                        "Ask us"
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 text-white/80">Prices do not include delivery. The China front shock is for the JH 90.</p>
      </div>
    </section>
  );
}

const guide: { title: string; body: ReactNode }[] = [
  {
    title: "Honda CD 70 shocks",
    body: (
      <>
        The CD 70 is a light bike that often carries a whole family. The back usually gets tired first: it sits low, then
        starts to knock on speed breakers. Look at the <A href="/products/rear-shock-genuine-cd-70">CD 70 rear shock</A> if
        everything is worn, or a new <A href="/products/abms-rear-shock-pump-cd-70">CD 70 shock pump</A> if only the bounce
        is the problem. For the front, we have the genuine <A href="/products/front-shock-genuine-cd-70">CD 70 front shock</A>.
      </>
    ),
  },
  {
    title: "Honda CG 125 shocks",
    body: (
      <>
        A 125 runs faster and brakes harder, so weak shocks show up as a loose back in turns and a front that dives. Start
        with the <A href="/products/cg-125-rear-shock">CG 125 rear shock</A> and check the{" "}
        <A href="/products/front-shock-genuine-cg-125">CG 125 front shock</A> rods for scratches and oil. Riders who carry
        load should also look at the <A href="/products/rear-shock-spring-cg-125">CG 125 shock spring</A>.
      </>
    ),
  },
  {
    title: "China bike shocks",
    body: (
      <>
        Chinese 70cc and 125cc bikes look alike but do not always share sizes. Before you buy a{" "}
        <A href="/products/rear-shock-china-bike">China bike rear shock</A>, measure the old one from eye to eye or send us
        its photo. Our <A href="/blog/china-bike-spare-parts-guide">China bike parts guide</A> shows where to measure.
      </>
    ),
  },
  {
    title: "Genuine or ABMS parts?",
    body: (
      <>
        Parts with &quot;genuine&quot; in the name are the genuine versions for that bike. Parts with ABMS in the name are our own,
        such as the ABMS shock pump, CDI unit and <A href="/shop/locks">safety locks</A>, and they carry our
        name. If anything is wrong, you know exactly who to call.
      </>
    ),
  },
];

export function HomeGuide() {
  return (
    <>
      <section className="wrap pb-16 sm:pb-24">
        <SectionHeading
          title="Motorcycle spare parts in Lahore"
          text="ABMS sells and fits the parts that everyday bikes wear out first."
        />
        <div className="grid gap-x-16 gap-y-10 text-lg lg:grid-cols-2">
          <div>
            <h3 className="slant text-3xl">Front and rear bike shocks</h3>
            <p className="mt-3">
              Lahore&apos;s speed breakers, dug-up roads and three-person rides are hard on a bike, and the shocks feel it first.
              We keep complete <A href="/shop/front-shocks">front shocks</A> and <A href="/shop/rear-shocks">rear shocks</A>, and
              also the parts inside them: <A href="/shop/shock-pumps">shock pumps</A>, <A href="/shop/springs">shock springs</A>,{" "}
              <A href="/shop/oil-seals">oil seals</A> and <A href="/shop/shock-parts">nozzles</A>. That means you can change one
              worn part and leave the good ones alone. Read when a <A href="/blog/bike-shock-repair-lahore">bike shock repair</A> is enough.
            </p>
          </div>
          <div>
            <h3 className="slant text-3xl">Beat silencer for your bike</h3>
            <p className="mt-3">
              The <A href="/shop/silencers">Beat silencer</A> is the ABMS muffler in chrome finish. The Beat heart is stamped
              into the metal, so you can check that yours is the real one. Send us your bike&apos;s model and year and we will
              confirm the fitting before you order. Our <A href="/blog/bike-silencer-buying-guide-lahore">silencer guide</A> shows what to check.
            </p>
          </div>
          <div>
            <h3 className="slant text-3xl">Bike tuning and service</h3>
            <p className="mt-3">
              Low pickup, hard starting or poor petrol average? Book a <A href="/products/cg-125-tuning">CG 125 tuning</A> or a{" "}
              <A href="/products/cd-70-tuning">CD 70 tuning</A> with our mechanics, or ask about <A href="/products/cg-125-engine-repair">CG 125 engine repair</A>. If the bike cuts out when it gets hot, tell us,
              because the <A href="/shop/electrical">CDI unit</A> may be the cause and not the tuning. Before you book, try our <A href="/blog/increase-bike-petrol-average">petrol average tips</A>.
            </p>
          </div>
          <div>
            <h3 className="slant text-3xl">Locks and bike accessories</h3>
            <p className="mt-3">
              Markets and streets are where most bikes disappear. A second metal <A href="/shop/locks">bike safety lock</A> makes
              yours a harder target, and so do these ways to <A href="/blog/prevent-bike-theft-lahore">prevent bike theft</A>. We also have <A href="/shop/accessories">bike accessories</A> such as the CD 70 footrest,
              the extended CG 125 mud flap and the <A href="/shop/cupsets">handle cupset</A>.
            </p>
          </div>
        </div>
      </section>

      <PriceTable />

      <section className="wrap py-16 sm:py-24">
        <SectionHeading title="How to choose the right shocks" text="What to look at for each bike before you spend any money." />
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {guide.map((g) => (
            <div key={g.title}>
              <h3 className="slant text-3xl">{g.title}</h3>
              <p className="mt-3 text-lg">{g.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
