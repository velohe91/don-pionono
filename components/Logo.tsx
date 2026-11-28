import Image from "next/image";
import Link from "next/link";
import styles from "./Logo.module.css";

type Props = {
  tone?: "dark" | "light";
};

export function Logo({ tone = "dark" }: Props) {
  const className = tone === "light" ? `${styles.brand} ${styles.light}` : styles.brand;

  return (
    <Link href="/" className={className} aria-label="Don Pionono, inicio">
      {/*
        Logo principal de color.
        Para usar el archivo oficial, reemplaza public/images/logo.svg
        o cambia el src si el archivo es logo.png.
      */}
      <Image src="/images/logo.svg" alt="" width={46} height={46} />
      <span className={styles.wordmark}>
        Don Pionono
        <small>pastelería artesanal</small>
      </span>
    </Link>
  );
}
