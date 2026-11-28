import { OrderNote } from "@/components/OrderNote";
import { ProductBrowser } from "@/components/ProductBrowser";
import { Welcome } from "@/components/Welcome";
import { featuredProducts, products } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Welcome />
      <ProductBrowser products={products} featured={featuredProducts} />
      <OrderNote />
    </>
  );
}
