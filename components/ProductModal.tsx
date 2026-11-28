"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { formatProductPrice } from "@/lib/format";
import { productOrderMessage, whatsappHref } from "@/lib/order";
import type { Product } from "@/types/product";
import styles from "./ProductModal.module.css";

type Props = {
  product: Product | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const [failedId, setFailedId] = useState<string | null>(null);
  const imageFailed = product !== null && failedId === product.id;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!product) return;

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
      previous?.focus();
    };
  }, [product]);

  if (!product) return null;

  const href = whatsappHref(productOrderMessage(product));

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        aria-describedby="product-modal-description"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={trapFocus}
      >
        <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Cerrar">
          <span aria-hidden="true">×</span>
        </button>
        <div className={styles.photo}>
          {imageFailed ? (
            <span className={styles.fallback}>{product.name}</span>
          ) : (
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 800px) 100vw, 480px"
              style={{ objectFit: "cover" }}
              onError={() => setFailedId(product.id)}
            />
          )}
        </div>
        <div className={styles.info}>
          <p className={styles.category}>{product.category}</p>
          <h2 id="product-modal-title">{product.name}</h2>
          <p id="product-modal-description" className={styles.description}>
            {product.description}
          </p>
          <p className={styles.price}>{formatProductPrice(product)}</p>
          <p className={styles.note}>Precio de referencia. Te confirmamos el total por WhatsApp.</p>
          <a className={`dp-btn dp-btn-orange ${styles.cta}`} href={href} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
