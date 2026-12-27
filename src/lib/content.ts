import { site } from "./site";

type CategoryContent = { intro: string; about: string; checks: string[] };

const fitChecks = [
  "Check that your bike model matches the one in the product name.",
  "If you are not sure, send us a photo of your old part on WhatsApp.",
];

export const categoryContent: Record<string, CategoryContent | undefined> = {
  "front-shocks": {
    intro: "Front shocks for CD 70, CG 125 and China JH 90. They carry the front wheel through every bump and every hard brake.",
    about: "The front shock connects the front wheel to the handle. It absorbs bumps and keeps the tyre on the road when you brake.",
    checks: [...fitChecks, "Oil on the shock rod usually means the [oil seal](/shop/oil-seals) needs changing too."],
  },
  "rear-shocks": {
    intro: "Rear shocks for daily riding, family trips and loaded bikes.",
    about: "The rear shocks carry the rider, the passenger and the load. The spring takes the bump and the pump inside stops the bike from bouncing afterwards.",
    checks: [...fitChecks, "If only the [pump](/shop/shock-pumps) or the [spring](/shop/springs) is worn, we also sell those separately."],
  },
  "shock-pumps": {
    intro: "Rear shock pumps, including ABMS branded pumps. Replace the pump and keep your spring and cover.",
    about: "The pump is the oil-filled part inside the rear shock. It slows the spring down, so the bike settles after a bump instead of bouncing.",
    checks: [...fitChecks, "Check your [spring](/shop/springs) at the same time. A weak spring makes a new pump feel soft."],
  },
  springs: {
    intro: "Rear shock springs for bikes that sit low or hit the bottom with a passenger.",
    about: "The spring holds up the weight of the bike and rider. When it gets weak, the back sits low and the shock hits the bottom on bumps.",
    checks: [...fitChecks, "If the bike keeps bouncing after a bump, the [pump](/shop/shock-pumps) may be worn, not the spring."],
  },
  silencers: {
    intro: "Beat silencers by ABMS, in chrome finish.",
    about: "Beat is the ABMS muffler brand. This one has a chrome finish, with the Beat name stamped into the metal.",
    checks: ["Tell us your bike model and year, and we will confirm the fitting.", "Ask us on WhatsApp for a sound video before you order."],
  },
  locks: {
    intro: "Compact ABMS locks in chrome and black, supplied with keys.",
    about: "A small metal lock with the ABMS name engraved on the body. It comes with the keys shown in the photo.",
    checks: ["Tell us your bike model so we can confirm where the lock fits.", "Keep one key at home as a spare."],
  },
  cupsets: {
    intro: "ABMS handle cupsets for smooth, steady steering.",
    about: "The cupset is the set of steel cups and balls in the neck of the frame. It lets the handle turn smoothly and without play.",
    checks: ["Tell us your bike model and year so we can confirm the size.", "Change the full set, not only the balls.", "The front of the bike has to come apart to fit it, so ask a mechanic to do the work."],
  },
  accessories: {
    intro: "Footrests and mud flaps for CD 70 and CG 125.",
    about: "A bolt-on part for your bike, shown exactly as it comes in the photo.",
    checks: fitChecks,
  },
  electrical: {
    intro: "ABMS CDI units for a reliable spark.",
    about: "The CDI unit controls when the spark plug fires. A faulty one can cause hard starting, misfiring or an engine that cuts out.",
    checks: ["Tell us your bike model so we can confirm the CDI matches your wiring.", "Compare the connector in the photo with the one on your bike."],
  },
  "oil-seals": {
    intro: "Oil seals for CD 70, CG 125 and China bikes.",
    about: "The oil seal keeps the oil inside the shock and the dust out. When it wears, oil shows on the shock rod and the front goes soft.",
    checks: [...fitChecks, "Change both sides together, and refill the shock oil at the same time."],
  },
  "shock-parts": {
    intro: "Front shock nozzles for CD 70 and CG 125.",
    about: "The nozzle sits inside the front shock and controls how the oil moves. It decides how fast the shock goes down and comes back up.",
    checks: [...fitChecks, "The shock has to be opened to fit this part, so ask a mechanic if you have not done it before."],
  },
  services: {
    intro: "Tuning for CD 70 and CG 125, and CG 125 engine repair, at our workshop.",
    about: "Bring your bike to our workshop and our mechanics will tune it. Send us a message first so we can give you a time.",
    checks: ["Write your bike's model year in the note.", "Tell us the problem, such as hard starting, low pickup or high petrol use."],
  },
};

export const faqs = [
  { q: "Where is the ABMS shop?", a: `Our workshop is at ${site.fullAddress}. Message us on WhatsApp before you come, so we can check that your part is in stock.` },
  { q: "How do I place an order?", a: "Open a product, fill in the order form and send it. You can also add several parts to the cart and send them together. Your message opens already written, so you only press send." },
  { q: "Which part fits my bike?", a: "Most products have the bike name in the title: CD 70, CG 125 or China Bike. If yours is a different model or you are not sure, send us a photo of the old part." },
  { q: "How much is delivery?", a: "Delivery depends on your city and the size of the parcel. We tell you the charges on WhatsApp before you confirm the order." },
  { q: "Should I change the full shock or only the pump?", a: "If the body and spring are in good condition, a new pump is often enough. If the rod is bent or the body is damaged, change the full shock. Send us a photo or video and we will advise you." },
  { q: "Do you fit parts and tune bikes?", a: "Yes. Our workshop does fitting, service, tuning and CG 125 engine repair. Message us your bike model and the problem first." },
];

export const shockSigns = [
  { title: "It keeps bouncing", text: "The bike moves up and down two or three times after a bump. The pump is usually worn.", href: "/shop/shock-pumps", link: "See shock pumps" },
  { title: "It hits the bottom", text: "You feel a hard knock with a passenger or on a speed breaker. The spring may be weak.", href: "/shop/springs", link: "See springs" },
  { title: "Oil on the front rod", text: "Oil is leaking past the seal. Left alone, the front goes soft and braking gets worse.", href: "/shop/front-shocks", link: "See front shocks" },
];

/** Shown on the home page only. The contact page has its own set, so no question is marked up twice. */
export const homeFaqs = [
  { q: "Where can I buy bike shocks in Lahore?", a: "You can order front and rear bike shocks from ABMS on this website. Choose your bike, open the part and send the form on WhatsApp. We confirm the price and availability before you pay." },
  { q: "What is the price of CG 125 and CD 70 shocks?", a: "The price table on this page shows the current price of front shocks, rear shocks, pumps and springs for CD 70, CG 125 and China bikes. Delivery is separate." },
  { q: "How long do bike shocks last?", a: "It depends on the load and the roads. Do not go by age. Check for bouncing, a low back, knocking or oil on the rods, and change the part when you see one of these signs." },
  { q: "Can I ride with a leaking front shock?", a: "It is not safe to leave it. The front goes soft, braking gets worse and oil can reach the front brake. Change the oil seal as soon as you notice it." },
  { q: "Do you sell parts for bikes other than Honda?", a: "Yes. We have shocks, pumps, springs and seals for China bikes. Send us the brand and a photo of the old part so we can match the size." },
  { q: "How do I know an ABMS part is original?", a: "ABMS locks, CDI units and pump boxes carry our name, and the Beat silencer has the Beat heart stamped into the metal. If you are not sure, send us a photo on WhatsApp." },
];
