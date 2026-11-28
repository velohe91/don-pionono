import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappHref } from "@/lib/order";
import { site } from "@/lib/site";
import styles from "./ContactDetails.module.css";

export function ContactDetails() {
  const href = whatsappHref("Hola Don Pionono, quiero hacer un pedido.");

  return (
    <aside className={styles.card}>
      <p className={styles.eyebrow}>Directo</p>
      <h2>WhatsApp e Instagram</h2>
      <p className={styles.text}>
        El camino más rápido es el chat. Ahí confirmamos sabor, cantidad y el momento de pasar.
      </p>
      <a className={styles.phone} href={`tel:+${site.whatsappE164}`}>
        {site.phoneDisplay}
      </a>
      <a className={`dp-btn dp-btn-orange ${styles.big}`} href={href} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Pedir por WhatsApp
      </a>
      <a className={styles.social} href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
        <InstagramIcon />
        {site.instagramHandle}
      </a>
    </aside>
  );
}
