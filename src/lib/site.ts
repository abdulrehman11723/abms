const address = {
  street: "Sultan Mehmood Road, Bijli Ghar, near Hascol petrol pump, Sukh Nehar stop",
  area: "Shalimar Bagh",
  city: "Lahore",
};
const fullAddress = `${address.street}, ${address.area}, ${address.city}`;

export const site = {
  name: "ABMS",
  fullName: "Abdul Rehman Auto & Shock Specialist",
  description:
    "Beat silencers, shocks, shock pumps, springs, cupsets and locks for CD 70, CG 125 and China bikes. Order directly on WhatsApp.",
  /** Orders are sent to this number. Country code first, digits only. */
  whatsapp: "923144712975",
  /** Orders sent by email go here. The email button stays hidden while this is empty. */
  email: "",
  tiktok: "https://www.tiktok.com/@abdulrehman.abms.beat",
  phoneDisplay: "0314-4712975",
  address,
  fullAddress,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  /** Google Search Console: proves that the site is ours. */
  googleVerification: "w33Uk3U3hgw0mrjrlO72vx1eDXwxNFZNOCak9jsTfp0",
  /** Google Tag Manager container. Google Analytics is set up inside it. */
  googleTag: "GTM-TM5T336Q",
  /** The live address, without a slash at the end. Canonical links, the sitemap, robots.txt, llms.txt and schema all use it. */
  url: "https://www.abmsmotorcycleparts.com",
};
