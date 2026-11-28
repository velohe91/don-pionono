import { formatPrice, formatProductPrice } from "@/lib/format";
import { site } from "@/lib/site";
import type { Product } from "@/types/product";

/**
 * Borrador de pedido.
 * Hoy cada botón arma un solo mensaje de WhatsApp.
 * Cuando exista carrito, llena `lines` y pasa el texto a `whatsappHref`.
 * No hace falta cambiar el catálogo ni las tarjetas.
 */
export type CartLine = {
  productId: string;
  quantity: number;
  note?: string;
};

export type OrderDraft = {
  lines: CartLine[];
  customerName?: string;
  phone?: string;
  message?: string;
};

export function whatsappHref(message: string): string {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export function productOrderMessage(product: Product): string {
  return `Hola Don Pionono, quiero pedir ${product.name} (${formatProductPrice(product)}). ¿Me confirmas disponibilidad?`;
}

export function contactMessage(input: {
  name: string;
  phone: string;
  message: string;
}): string {
  return `Hola Don Pionono, soy ${input.name.trim()}. Mi teléfono es ${input.phone.trim()}.\n${input.message.trim()}`;
}

export function draftToMessage(draft: OrderDraft, catalog: Product[]): string {
  const lines = draft.lines.map((line) => {
    const product = catalog.find((item) => item.id === line.productId);
    const name = product?.name ?? line.productId;
    const total = product ? formatPrice(product.price * line.quantity) : "";
    const note = line.note ? ` (${line.note})` : "";
    return `• ${line.quantity} × ${name}${total ? ` — ${total}` : ""}${note}`;
  });

  const who = draft.customerName?.trim()
    ? ` Soy ${draft.customerName.trim()}.`
    : "";
  const phone = draft.phone?.trim() ? ` Teléfono: ${draft.phone.trim()}.` : "";
  const body = lines.length > 0 ? `\n${lines.join("\n")}` : "";
  const extra = draft.message?.trim() ? `\n${draft.message.trim()}` : "";

  return `Hola Don Pionono, quiero hacer este pedido.${who}${phone}${body}${extra}`;
}
