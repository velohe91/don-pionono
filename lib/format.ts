import type { Product } from "@/types/product";

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatProductPrice(
  product: Pick<Product, "price" | "priceSuffix">,
): string {
  const amount = formatPrice(product.price);
  return product.priceSuffix ? `${amount} ${product.priceSuffix}` : amount;
}
