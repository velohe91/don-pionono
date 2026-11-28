import styles from "./Welcome.module.css";

export function Welcome() {
  return (
    <section className={`container ${styles.welcome}`}>
      <p className={styles.eyebrow}>Don Pionono</p>
      <h1>¿Qué se te antoja hoy?</h1>
      <p className={styles.lead}>
        Pasteles, galletas, cupcakes y brownies. Hechos a mano, en tandas chicas, listos para pedir por WhatsApp.
      </p>
    </section>
  );
}
