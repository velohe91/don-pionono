import styles from "./Welcome.module.css";

export function Welcome() {
  return (
    <section className={`container ${styles.welcome}`}>
      <p className={styles.eyebrow}>Don Pionono</p>
      <h1>¿Qué se te antoja hoy?</h1>
      <p className={styles.lead}>
        Repostería, galletas, cupcakes y más. Preparados con mucho cariño. ¡Elige tu favorito y haz tu pedido!
      </p>
    </section>
  );
}
