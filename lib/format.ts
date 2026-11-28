import type { Product } from "@/types/product";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatProductPrice(product: Pick<Product, "price">): string {
  return formatPrice(product.price);
}
