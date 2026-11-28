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
      <span className={styles.mark}>
        {/* Logo principal de color: public/images/logo.png */}
        <Image
          src="/images/logo.png"
          alt=""
          width={1080}
          height={1080}
          priority
          className={styles.image}
        />
      </span>
    </Link>
  );
}
