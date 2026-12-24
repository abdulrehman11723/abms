/** The address set by hand, or the main domain of the Vercel project when there is none. */
const vercelDomain = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "")).replace(/\/$/, "");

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
    "Shocks, shock pumps, springs, silencers and locks for CD 70, CG 125 and China bikes. Order directly on WhatsApp.",
  /** Orders are sent to this number. Country code first, digits only. */
  whatsapp: "923144712975",
  /** Orders sent by email go here. The email button stays hidden while this is empty. */
  email: "",
  tiktok: "https://www.tiktok.com/@abdulrehman.abms.beat",
  phoneDisplay: "0314-4712975",
  address,
  fullAddress,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  url: siteUrl,
};
