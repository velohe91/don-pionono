import { WhatsAppIcon } from "@/components/icons";
import { whatsappHref } from "@/lib/order";
import styles from "./OrderNote.module.css";

export function OrderNote() {
  const href = whatsappHref("Hola Don Pionono, quiero armar un pedido.");

  return (
    <section className={styles.section} aria-labelledby="pedido-titulo">
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 id="pedido-titulo">¿Tienes algo especial en mente?</h2>
          <p>Cuéntanos tu idea y preparemos algo a tu gusto. ¡Hagamos de tu ocasión algo especial!</p>
        </div>
        <a className="dp-btn dp-btn-orange" href={href} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Armar pedido
        </a>
      </div>
    </section>
  );
}
