import { WhatsAppIcon } from "@/components/icons";
import { whatsappHref } from "@/lib/order";
import styles from "./WhatsAppFloat.module.css";

export function WhatsAppFloat() {
  const href = whatsappHref("Hola Don Pionono, quiero hacer un pedido.");

  return (
    <a
      className={styles.float}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir por WhatsApp"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
