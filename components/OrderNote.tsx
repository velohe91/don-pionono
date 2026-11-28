import { WhatsAppIcon } from "@/components/icons";
import { whatsappHref } from "@/lib/order";
import styles from "./OrderNote.module.css";

export function OrderNote() {
  const href = whatsappHref("Hola Don Pionono, quiero armar un pedido.");

  return (
    <section className={styles.section} aria-labelledby="pedido-titulo">
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 id="pedido-titulo">¿Lo quieres para hoy o para regalo?</h2>
          <p>Escríbenos y lo armamos juntos. Te confirmamos sabor, horario y total en el chat.</p>
        </div>
        <a className="dp-btn dp-btn-orange" href={href} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Armar pedido
        </a>
      </div>
    </section>
  );
}
