import { formatPrice, type Product } from "./products";
import { site } from "./site";

export type OrderLine = { product: Product; qty: number };
export type Customer = { name: string; phone: string; address: string; note: string };

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const orderTotal = (lines: OrderLine[]) =>
  lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.qty, 0);

export const hasUnpriced = (lines: OrderLine[]) => lines.some((l) => l.product.price === null);

export const emailUrl = (subject: string, message: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replace(/\*/g, "").replace(/\n/g, "\r\n"))}`;

export function orderMessage(lines: OrderLine[], customer?: Customer) {
  const items = lines.map(({ product, qty }, i) => {
    const row = `${i + 1}. *${product.title}*\n   Qty: ${qty}${product.price === null ? ", please tell me the price" : ` x ${formatPrice(product.price)} = ${formatPrice(product.price * qty)}`}`;
    return `${row}\n   ${site.url}/products/${product.slug}`;
  });
  const details = customer
    ? [
        `Name: ${customer.name}`,
        `Phone: ${customer.phone}`,
        ...(customer.address ? [`Address: ${customer.address}`] : []),
        ...(customer.note ? [`Note: ${customer.note}`] : []),
      ]
    : [];
  const total = orderTotal(lines);
  const onlyServices = lines.every((l) => l.product.category === "services");
  const notIncluded = [...(onlyServices ? [] : ["delivery"]), ...(hasUnpriced(lines) ? ["items with no price"] : [])];
  return [
    `Assalam o Alaikum ${site.name}, I want to ${onlyServices ? "book" : "buy"}:`,
    items.join("\n"),
    ...(total ? [`*Total: ${formatPrice(total)}*${notIncluded.length ? ` (without ${notIncluded.join(" and ")})` : ""}`] : []),
    ...(details.length ? [details.join("\n")] : []),
  ].join("\n\n");
}

/** Sent from /verify, the page behind the QR code on the Beat silencer. */
export const verifyMessage = ({ name, phone, code, status }: { name: string; phone: string; code: string; status: "new" | "again" | "used" }) =>
  [
    `Assalam o Alaikum ${site.name}, I bought a *Beat silencer*${status === "used" ? ". The website says my code was used before. Please check it." : " and want to verify it."}`,
    `Name: ${name}\nWhatsApp number: ${phone}\nCode: *${code}*`,
  ].join("\n\n");
