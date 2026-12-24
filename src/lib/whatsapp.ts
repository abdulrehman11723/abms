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
    return site.url ? `${row}\n   ${site.url}/products/${product.slug}` : row;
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
  return [
    `Assalam o Alaikum ${site.name}, I want to ${lines.every((l) => l.product.category === "services") ? "book" : "buy"}:`,
    items.join("\n"),
    ...(total ? [`*Total: ${formatPrice(total)}* (without delivery${hasUnpriced(lines) ? " and items with no price" : ""})`] : []),
    ...(details.length ? [details.join("\n")] : []),
  ].join("\n\n");
}
