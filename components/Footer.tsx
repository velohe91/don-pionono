import Link from "next/link";
import { cacheLife } from "next/cache";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { whatsappHref } from "@/lib/order";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const whatsapp = whatsappHref("Hola Don Pionono, vi la página y quiero hacer un pedido.");

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <Logo tone="light" />
          <p className={styles.blurb}>Repostería, galletas, cupcakes y más. Preparados con mucho cariño.</p>
        </div>
        <nav aria-label="Pie de página">
          <p className={styles.colTitle}>Descubre Don Pionono</p>
          <div className={styles.links}>
            <Link href="/menu">Menú</Link>
            <Link href="/acerca">Nuestra Historia</Link>
            <Link href="/contacto">Contacto</Link>
          </div>
        </nav>
        <div>
          <p className={styles.colTitle}>Pedido y redes</p>
          <div className={styles.social}>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {site.phoneDisplay}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </div>
      <div className="container">
        <p className={styles.copy}>© {year} Don Pionono. Hecho con calma.</p>
      </div>
    </footer>
  );
}
