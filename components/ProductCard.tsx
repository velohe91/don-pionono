"use client";

import Image from "next/image";
import { useState } from "react";
import { formatProductPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type Props = {
  product: Product;
  onSelect: (product: Product) => void;
  layout?: "tile" | "feature";
};

export function ProductCard({ product, onSelect, layout = "tile" }: Props) {
  const [failed, setFailed] = useState(false);
  const className = layout === "feature" ? `${styles.card} ${styles.feature}` : styles.card;

  return (
    <button type="button" className={className} onClick={() => onSelect(product)}>
      <span className={styles.media}>
        {failed ? (
          <span className={styles.fallback}>{product.name}</span>
        ) : (
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(max-width: 900px) 50vw, 280px"
            style={{ objectFit: "cover" }}
            onError={() => setFailed(true)}
          />
        )}
        {layout === "tile" && product.highlight ? (
          <span className={styles.highlight}>{product.highlight}</span>
        ) : null}
      </span>
      <span className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <span className={styles.name}>{product.name}</span>
        {layout === "feature" ? <span className={styles.excerpt}>{product.description}</span> : null}
        <span className={styles.price}>{formatProductPrice(product)}</span>
      </span>
    </button>
  );
}
