import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProductBrowser } from "@/components/ProductBrowser";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Menú",
  description:
    "Menú de Don Pionono: pasteles, galletas artesanales, cupcakes y brownies. Precios de referencia y pedidos por WhatsApp.",
};

export default function MenuPage() {
  return (
    <>
      <div className="container">
        <PageHeader
          eyebrow="La vitrina"
          title="Menú"
          lead="Todo lo que puedes pedir hoy. Los precios son de referencia."
        />
      </div>
      <ProductBrowser products={products} />
    </>
  );
}
