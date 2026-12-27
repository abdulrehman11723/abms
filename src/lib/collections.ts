import { bikes, categories, products, type Product } from "./products";

type Faq = { q: string; a: string };

/** Text and SEO for each /shop/<slug> page. `keyword` is the phrase the page is written for. */
export type Collection = {
  slug: string;
  name: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** The text can hold [links](/path). */
  sections: { heading: string; text: string }[];
  faqs: Faq[];
};

const pages: Record<string, Omit<Collection, "slug" | "name">> = {
  "front-shocks": {
    keyword: "bike front shock price in lahore",
    title: "Bike Front Shock Price in Lahore | CD 70 & CG 125 | ABMS",
    description: "Front shock price in Lahore for Honda CD 70, CG 125 and China JH 90 bikes. Genuine front shocks from ABMS. See prices and order on WhatsApp.",
    h1: "Front shocks in Lahore",
    intro: "Front shocks for Honda CD 70, CG 125 and China JH 90, from a shop that works on shocks every day.",
    sections: [
      { heading: "When to change a front shock", text: "Change the front shock when the rod is bent, the chrome is pitted or the front still dips after new oil and seals. After an accident, check both sides. A slightly bent rod makes the bike pull to one side and wears the new oil seal in a short time. If oil is already showing, read our guide to [front shock oil leaks](/blog/bike-front-shock-oil-leak)." },
      { heading: "Repair or replace?", text: "If the rod is straight and clean, new [oil seals](/shop/oil-seals) and fresh oil are often enough. If the rod is damaged, a new seal will leak again, so a full front shock is the better use of your money. Send us a photo of the rod and we will tell you which one you need." },
    ],
    faqs: [
      { q: "Is the CD 70 front shock the same as the CG 125 front shock?", a: "No. They are different sizes and are not interchangeable. Choose the one with your bike's name in the title." },
      { q: "Why is oil leaking from my front shock?", a: "The oil seal is worn or the rod is scratched. A new seal fixes the first problem. A scratched rod will cut the new seal too, so the shock itself needs changing." },
    ],
  },
  "rear-shocks": {
    keyword: "cg 125 rear shock price in lahore",
    title: "Rear Shock Price in Lahore | CG 125 & CD 70 Back Shocks | ABMS",
    description: "Rear shock price in Lahore for Honda CG 125, CD 70 and China bikes. Compare back shocks, see today's prices and order from ABMS on WhatsApp.",
    h1: "Rear shocks in Lahore",
    intro: "Rear shocks, also called back shocks, for CG 125, CD 70 and China bikes that carry family and load every day.",
    sections: [
      { heading: "Signs of a worn back shock", text: "The bike bounces more than once after a speed breaker, the back sits low with a passenger, or you hear a knock on every bump. Press the seat down hard and let go. A healthy shock comes up once and stops. See all [7 signs of bad bike shocks](/blog/signs-of-bad-bike-shocks)." },
      { heading: "Full shock, pump or spring?", text: "The rear shock has two working parts. The [spring](/shop/springs) carries the weight and the [pump](/shop/shock-pumps) controls the bounce. If only one is worn you can change it alone and spend less. If the cover, bushes and chrome are also finished, a full rear shock makes more sense." },
    ],
    faqs: [
      { q: "What is the difference between a rear shock and a shock pump?", a: "The rear shock is the full unit with spring, cover and pump. The pump is only the oil-filled part inside. We sell both." },
      { q: "Should I change both rear shocks together?", a: "Yes. If one side is new and the other is weak, the bike leans in turns and the new shock wears faster." },
    ],
  },
  "shock-pumps": {
    keyword: "shock pump price in lahore",
    title: "Rear Shock Pump Price in Lahore | CG 125 & CD 70 | ABMS",
    description: "ABMS rear shock pump price in Lahore for CG 125, CD 70 and China bikes. Stop the bouncing without buying a full shock. Order on WhatsApp.",
    h1: "Shock pumps in Lahore",
    intro: "ABMS rear shock pumps. Keep your spring and cover, and change only the part that is worn.",
    sections: [
      { heading: "What a new shock pump fixes", text: "A new pump stops the bounce. If your bike keeps moving after a speed breaker, or the back feels loose at speed, the oil inside the old pump is no longer controlling the spring. Our [shock pump vs shock spring](/blog/shock-pump-vs-shock-spring) guide helps you check which one is worn." },
      { heading: "Why riders choose a pump over a full shock", text: "On most everyday bikes the spring and cover last longer than the pump. Changing the pump alone costs less than a full [rear shock](/shop/rear-shocks) and brings back the control. Our ABMS pumps come in a printed box with our name on it, so you know what you are getting." },
    ],
    faqs: [
      { q: "How do I know the pump is worn and not the spring?", a: "If the bike bounces again and again, it is usually the pump. If it sits low or hits the bottom, it is usually the spring." },
      { q: "Can I fit a shock pump at home?", a: "The spring is under pressure and can cause injury without the right tool. We advise having it fitted by a mechanic." },
    ],
  },
  springs: {
    keyword: "rear shock spring price in lahore",
    title: "Shock Spring Price in Lahore | CD 70, CG 125, China | ABMS",
    description: "Rear shock spring and control spring price in Lahore for CD 70, CG 125 and China bikes. Fix a low or bottoming bike. Order from ABMS on WhatsApp.",
    h1: "Shock springs in Lahore",
    intro: "Rear shock springs and front control springs for CD 70, CG 125 and China bikes.",
    sections: [
      { heading: "Why a shock spring gets weak", text: "Heavy loads and broken roads slowly compress the spring. Over time it does not return to its full length, so the bike sits lower and hits the bottom on speed breakers, especially with two or three people on it. If it bounces instead, look at the [shock pump](/shop/shock-pumps)." },
      { heading: "Rear spring and control spring", text: "The rear shock spring is the large coil you can see on the back of the bike. The control spring is a small spring inside the [front shock](/shop/front-shocks). Check which one you need before you order, and compare its size with the old one." },
    ],
    faqs: [
      { q: "Will a new spring make my bike higher?", a: "It brings the bike back to its normal height if the old spring had gone weak. It is not a lift kit." },
      { q: "Do CD 70 and CG 125 use the same rear spring?", a: "No. Each bike has its own spring, so order the one with your bike's name." },
    ],
  },
  silencers: {
    keyword: "bike silencer price in lahore",
    title: "Bike Silencer Price in Lahore | Beat Chrome Silencer | ABMS",
    description: "Bike silencer price in Lahore: the Beat chrome silencer by ABMS, with the name stamped in the metal. Ask about fitting for your bike on WhatsApp.",
    h1: "Bike silencers in Lahore",
    intro: "Beat silencers by ABMS, in chrome finish. The name is stamped into the metal, not only on a sticker.",
    sections: [
      { heading: "The Beat silencer by ABMS", text: "Beat is our own muffler brand. Look for the Beat heart stamped into the chrome and the ABMS sticker with the QR code. If a silencer has the sticker but no stamp, ask us before you buy it. Our [bike silencer buying guide](/blog/bike-silencer-buying-guide-lahore) lists what else to check." },
      { heading: "Before you change your silencer", text: "Tell us your bike model and year so we can confirm the fitting. Check the exhaust gasket at the same time. A leaking gasket makes a popping sound that people often blame on the new silencer. If the bike is also slow, it may need a [tuning](/shop/services)." },
    ],
    faqs: [
      { q: "What is the Beat silencer price?", a: "The current price is shown on the product on this page. Delivery is separate and confirmed on WhatsApp." },
      { q: "Will the Beat silencer fit my bike?", a: "Send us your bike model and year on WhatsApp. We confirm the fitting before you order." },
    ],
  },
  locks: {
    keyword: "bike safety lock price in lahore",
    title: "Bike Safety Lock Price in Lahore | Chrome & Black | ABMS",
    description: "Bike safety lock price in Lahore. ABMS chrome, black and heavy duty mini locks, supplied with keys. Protect your motorcycle. Order on WhatsApp.",
    h1: "Bike safety locks in Lahore",
    intro: "Small metal locks with the ABMS name engraved on the body, supplied with keys.",
    sections: [
      { heading: "A second lock makes theft slower", text: "The handle lock on most bikes is easy to break. A second metal lock takes time and makes noise, and most thieves look for the bike that takes the least time. Use both locks, even for a short stop at a shop. Read more ways to [prevent bike theft in Lahore](/blog/prevent-bike-theft-lahore)." },
      { heading: "Chrome, black or heavy duty mini", text: "The chrome and black safety locks do the same job in a different finish. The heavy duty mini lock is a separate model. Tell us your bike and we will advise which one suits it." },
    ],
    faqs: [
      { q: "How many keys come with an ABMS lock?", a: "The keys that come with each lock are shown in its photo. Keep one at home as a spare." },
      { q: "Does the lock fit every bike?", a: "Fitting depends on the bike. Send us your model on WhatsApp and we will confirm it." },
    ],
  },
  cupsets: {
    keyword: "bike handle cupset in lahore",
    title: "Bike Handle Cupset in Lahore | ABMS Cone & Cup Set",
    description: "Bike handle cupset in Lahore by ABMS: cups and caged steel balls for smooth steering. Send your bike model on WhatsApp for the price and size.",
    h1: "Bike handle cupsets in Lahore",
    intro: "The ABMS cone and cup set for the handle, with our name on the box and on the metal.",
    sections: [
      { heading: "Signs of a worn handle cupset", text: "The handle clicks into the middle, feels rough when you turn it slowly, or knocks when you brake. Lift the front wheel and turn the handle from side to side. It should move freely, with no step. If the handle shakes at speed, our guide to [bike handle shaking](/blog/bike-handle-shaking-cupset) lists the other causes too." },
      { heading: "What to check at the same time", text: "To change the cupset, the wheel, the [front shocks](/shop/front-shocks) and the handle have to come off. That makes it the right moment to look at the [oil seals](/shop/oil-seals) and the shock rods, so you pay for the work only once." },
    ],
    faqs: [
      { q: "What comes in the ABMS handle cupset box?", a: "The photo shows the set as it comes: metal cups and cones, and two rings of steel balls held in cages." },
      { q: "Which bikes does the ABMS cupset fit?", a: "Send us your bike model and year on WhatsApp. We confirm the size before you order." },
    ],
  },
  accessories: {
    keyword: "bike accessories in lahore",
    title: "Bike Accessories in Lahore | Footrest, Mud Flap | ABMS",
    description: "Bike accessories in Lahore for Honda CD 70 and CG 125: the wide MT footrest and the extended mud flap. See photos and prices, and order on WhatsApp.",
    h1: "Bike accessories in Lahore",
    intro: "Footrests and mud flaps for everyday Honda bikes.",
    sections: [
      { heading: "Small parts that change the daily ride", text: "A wide footrest gives a passenger a proper place for their feet. An extended mud flap keeps rain and road dirt off the engine and your shoes. A fresh [handle cupset](/shop/cupsets) makes the steering turn smoothly again. If yours clicks or sticks, read about [bike handle shaking](/blog/bike-handle-shaking-cupset)." },
      { heading: "Check the fitting first", text: "Accessories are made for a particular bike. The footrest here is for CD 70 and the mud flap is for CG 125. See everything for the [CD 70](/shop/cd-70) or the [CG 125](/shop/cg-125). If you ride another model, message us before you order." },
    ],
    faqs: [
      { q: "Why does my handle feel stuck in the middle?", a: "This usually means the handle cupset is worn. The steering bearings have made small dents in it, and changing the set solves the problem." },
      { q: "Is the extended mud flap for CD 70 too?", a: "The one listed here is for CG 125. Ask us on WhatsApp about other bikes." },
    ],
  },
  electrical: {
    keyword: "bike cdi unit price in lahore",
    title: "Bike CDI Unit Price in Lahore | ABMS Genuine CDI",
    description: "Bike CDI unit price in Lahore. ABMS genuine CDI for a steady spark and easy starting. Send us your bike model on WhatsApp to confirm the fitting.",
    h1: "Bike CDI units in Lahore",
    intro: "ABMS CDI units for a steady spark, with our name printed on every one.",
    sections: [
      { heading: "Signs of a faulty CDI", text: "The bike starts when cold but cuts out when hot, misses at high speed, or has no spark at all. Before you change the CDI, check the spark plug, the plug cap and the wiring, because they show the same signs and cost less. Our guide to [CDI fault symptoms](/blog/bike-cdi-fault-symptoms) gives the order." },
      { heading: "Match the connector", text: "CDI units look alike but the wiring is different from bike to bike. Compare the connector in the photo with the one on your bike, or send us a photo of your old CDI. If the bike runs badly all the time, book a [bike tuning](/shop/services) first." },
    ],
    faqs: [
      { q: "Can a bad CDI stop a bike from starting?", a: "Yes. The CDI fires the spark plug. If it fails, there is no spark and the engine will not start." },
      { q: "Which bikes does the ABMS CDI fit?", a: "Send us your bike model and a photo of the connector. We confirm the match before you order." },
    ],
  },
  "oil-seals": {
    keyword: "bike front shock oil seal lahore",
    title: "Bike Front Shock Oil Seal in Lahore | CD 70, CG 125 | ABMS",
    description: "Front shock oil seals in Lahore for CD 70, CG 125 and China bikes. Stop oil leaking from your bike's front shock. Ask ABMS for the price on WhatsApp.",
    h1: "Shock oil seals in Lahore",
    intro: "Front shock oil seals for CD 70, CG 125 and China bikes.",
    sections: [
      { heading: "Do not leave a leaking seal", text: "Once oil leaks, the shock loses its control and the oil can reach the front brake. A seal is a small part, and changing it early often saves the whole [front shock](/shop/front-shocks). Here is [why front shocks leak oil](/blog/bike-front-shock-oil-leak)." },
      { heading: "Change seals in pairs", text: "Both sides have done the same distance, so if one is leaking the other is close behind. Change both together and put in fresh shock oil at the same time." },
    ],
    faqs: [
      { q: "Why does my new oil seal leak again?", a: "The shock rod is usually scratched, rusted or bent. The rough surface cuts the new seal." },
      { q: "Do all bikes use the same oil seal?", a: "No. We list separate seals for CD 70, CG 125 and China bikes." },
    ],
  },
  "shock-parts": {
    keyword: "front shock nozzle cg 125 lahore",
    title: "Front Shock Nozzle in Lahore | CD 70 & CG 125 | ABMS",
    description: "Front shock nozzles in Lahore for Honda CD 70 and CG 125. Fix a front shock that dips too fast. Ask ABMS for the price on WhatsApp.",
    h1: "Shock parts in Lahore",
    intro: "Front shock nozzles for CD 70 and CG 125, for repairing your own shock instead of buying a new one.",
    sections: [
      { heading: "What the nozzle does", text: "The nozzle is the long tube inside the front shock. Oil passes through its small holes, and that is what slows the shock down. When it is worn or blocked, the front dips quickly or feels hard. Our [bike shock repair guide](/blog/bike-shock-repair-lahore) explains when a repair is worth it." },
      { heading: "Repair the shock in one go", text: "The shock has to be opened to reach the nozzle. Check the [control spring](/shop/springs) and the [oil seal](/shop/oil-seals) at the same time, because you will not want to open it twice." },
    ],
    faqs: [
      { q: "Is it better to repair a front shock or buy a new one?", a: "If the rod and the body are in good condition, a repair costs less. If the rod is bent, buy a full shock." },
      { q: "Is the CD 70 nozzle the same as the CG 125 nozzle?", a: "No. Order the one with your bike's name." },
    ],
  },
  services: {
    keyword: "bike tuning in lahore",
    title: "Bike Tuning in Lahore | CG 125 & CD 70 Tuning | ABMS",
    description: "Bike tuning in Lahore for Honda CG 125 and CD 70 by ABMS mechanics. Hard starting, low pickup or high petrol use? Book your tuning on WhatsApp.",
    h1: "Bike tuning in Lahore",
    intro: "Regular and general tuning for Honda CG 125 and CD 70, and engine repair for the CG 125. Tell us the problem on WhatsApp and book a time.",
    sections: [
      { heading: "When your bike needs tuning", text: "Book a tuning if the bike is hard to start in the morning, has lost its pickup, uses more petrol than before or does not hold a steady idle. A bike that is ridden every day in city traffic needs it more often than one used on open roads. See what a full job includes in our [bike tuning guide](/blog/bike-tuning-guide-lahore)." },
      { heading: "Tell us before you come", text: "Send your bike's model year and describe the problem. A short video of the engine sound helps our mechanics a lot. If the bike cuts out when hot, the [CDI unit](/shop/electrical) may be the cause. We will reply with a time." },
    ],
    faqs: [
      { q: "How much does bike tuning cost?", a: "The prices for regular and general tuning are in the price list on this page, for CD 70 and CG 125. If the bike also needs parts, we tell you their price first." },
      { q: "Do I need to book a tuning?", a: "Please message us first so we can give you a time and you do not have to wait." },
    ],
  },
  "cd-70": {
    keyword: "cd 70 parts in lahore",
    title: "Honda CD 70 Parts in Lahore | Shocks, Springs & More | ABMS",
    description: "Honda CD 70 parts in Lahore: front shock, rear shock, shock pump, spring, oil seal and footrest. See CD 70 parts prices and order on WhatsApp.",
    h1: "CD 70 parts in Lahore",
    intro: "Shocks, pumps, springs, seals and a footrest for the Honda CD 70, plus CD 70 tuning.",
    sections: [
      { heading: "Keep your CD 70 comfortable", text: "The CD 70 is light, so tired shocks are easy to feel with a passenger or on a broken street. If the ride has gone hard or bouncy, start with the rear [pumps](/shop/shock-pumps) and [springs](/shop/springs) before you spend on a full set. Our [CD 70 shocks guide](/blog/cd-70-shocks-comfortable-ride) shows the order." },
      { heading: "Parts chosen for the CD 70", text: "Everything on this page is for the CD 70. Many Chinese 70cc bikes look the same but can differ in size, so if yours is not a Honda, send us a photo or see the [China bike parts](/shop/china-bike) page." },
    ],
    faqs: [
      { q: "Do CD 70 parts fit China 70cc bikes?", a: "Some do and some do not. Send us your bike's make and a photo of the old part and we will check." },
      { q: "Which CD 70 shock part should I change first?", a: "If the bike bounces, change the rear pumps. If it sits low, change the springs. If oil shows on the front rods, change the oil seals." },
    ],
  },
  "cg-125": {
    keyword: "cg 125 parts in lahore",
    title: "Honda CG 125 Parts in Lahore | Shocks, Pumps & More | ABMS",
    description: "Honda CG 125 parts in Lahore: front shock, rear shock, shock pump, spring, oil seal and mud flap. See 125 parts prices and order on WhatsApp.",
    h1: "CG 125 parts in Lahore",
    intro: "Shocks, pumps, springs, seals and a mud flap for the Honda CG 125, plus CG 125 tuning and engine repair.",
    sections: [
      { heading: "Shock parts for a hard-working 125", text: "The CG 125 often carries more weight and speed than a 70, so its shocks do more work. Check the rear pumps if the back moves around in turns, and the [front shocks](/shop/front-shocks) if the bike dives when you brake. Read how to choose the [best shocks for CG 125](/blog/best-shocks-for-cg-125)." },
      { heading: "Which CG 125 do you have?", text: "Tell us the model year when you order. We check the part against your bike before we confirm, so you do not have to send it back. Still choosing a bike? Compare the [CG 125 vs CD 70](/blog/cg-125-vs-cd-70)." },
    ],
    faqs: [
      { q: "What is the CG 125 rear shock price?", a: "The current price is in the price list on this page. Delivery is separate and confirmed on WhatsApp." },
      { q: "Do you tune CG 125 bikes?", a: "Yes. Choose regular or general tuning on this page and send us your model year and the problem." },
    ],
  },
  "china-bike": {
    keyword: "china bike parts in lahore",
    title: "China Bike Parts in Lahore | Shocks, Pumps, Springs | ABMS",
    description: "China bike parts in Lahore: JH 90 front shock, rear shock, shock pump, spring and oil seal. See prices and check the fitting with ABMS on WhatsApp.",
    h1: "China bike parts in Lahore",
    intro: "Shocks, pumps, springs and seals for Chinese bikes sold under different names in Pakistan.",
    sections: [
      { heading: "Buying parts for a China bike", text: "Chinese bikes are sold under many brand names, and two bikes that look the same can use different sizes. That is why we ask for your bike's name and a photo of the old part before we confirm an order." },
      { heading: "What to send us", text: "Take one photo of the bike from the side and one of the old part next to a ruler or a phone. It takes a minute and saves you from ordering the wrong size. Our [China bike spare parts guide](/blog/china-bike-spare-parts-guide) shows what to measure." },
    ],
    faqs: [
      { q: "Do you have parts for my China bike brand?", a: "Send us the brand and model on WhatsApp. If we have a part that fits, we will tell you the price." },
      { q: "Is the JH 90 front shock for all China bikes?", a: "It is made for the China JH 90. Ask us before ordering it for another model." },
    ],
  },
};

export const collections: Collection[] = [...categories, ...bikes].map(({ slug, name }) => ({ slug, name, ...pages[slug] }));

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export const collectionProducts = (slug: string): Product[] =>
  products.filter((p) => p.category === slug || p.bike === slug);

export const collectionCover = (slug: string): string | null =>
  categories.find((c) => c.slug === slug)?.cover ??
  { "cd-70": "rear-shock-genuine-cd-70", "cg-125": "cg-125-rear-shock", "china-bike": "rear-shock-china-bike" }[slug] ??
  null;
