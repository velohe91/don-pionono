"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";
import styles from "./ProductBrowser.module.css";

type Props = {
  products: Product[];
  featured?: Product[];
};

export function ProductBrowser({ products, featured = [] }: Props) {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <>
      <div className={`container ${styles.catalog}`}>
        <ul className={styles.grid}>
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onSelect={setSelected} />
            </li>
          ))}
        </ul>
        <p className={styles.priceNote}>Precios de referencia. Te confirmamos el total por WhatsApp.</p>
      </div>

      {featured.length > 0 ? (
        <section className={styles.band} aria-labelledby="mas-pedidos">
          <div className="container">
            <div className={styles.bandHead}>
              <p className={styles.eyebrow}>Recomendados</p>
              <h2 id="mas-pedidos">Los más pedidos</h2>
              <p>Nuestros favoritos, elegidos una y otra vez. ¡Descubre por qué todos los quieren!</p>
            </div>
            <ul className={styles.featureGrid}>
              {featured.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} onSelect={setSelected} layout="feature" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  );
}
