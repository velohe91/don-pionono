import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Acerca de",
  description:
    "La historia de Don Pionono: pastelería artesanal en tandas pequeñas, con calma y empaques hechos a mano.",
};

export default function AboutPage() {
  return (
    <article className="container">
      <PageHeader
        eyebrow="La casa"
        title="Endulzamos despacio"
        lead="Pastelería, panadería y postres artesanales. La misma cocina de siempre, con caja turquesa y sticker redondo."
      />

      <div className={styles.story}>
        <p>
          Don Pionono nace de una cocina que se queda chica los domingos. De bandejas que esperan su turno, de recetas
          escritas al margen y de esa pregunta que siempre aparece: ¿alcanza para compartir?
        </p>
        <p>
          Seguimos horneando así. En tandas pequeñas, con el horno de la casa y el tiempo que cada masa pide. La caja
          turquesa, el sticker circular y el tag del cupcake no son un disfraz: son la forma de llevar ese cuidado hasta
          la puerta.
        </p>
      </div>

      <blockquote className={styles.quote}>
        <p>Si un brownie pide cinco minutos más, se los damos.</p>
      </blockquote>

      <section className={styles.section} aria-labelledby="filosofia">
        <h2 id="filosofia">Lo que nos importa</h2>
        <ul className={styles.values}>
          <li className={styles.value}>
            <h3>Ingredientes claros</h3>
            <p>
              Mantequilla, chocolate, huevos, azúcar, vainilla. Si no lo diríamos en voz alta, no entra en la receta.
            </p>
          </li>
          <li className={styles.value}>
            <h3>Tandas pequeñas</h3>
            <p>Preferimos hornear de nuevo a tener una vitrina cansada. Lo que sale, sale ese día.</p>
          </li>
          <li className={styles.value}>
            <h3>Empaque con cariño</h3>
            <p>La caja, la bolsa y el sticker se arman a mano. También son parte del regalo.</p>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="proceso">
        <h2 id="proceso">Cómo sale un pedido</h2>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span>1</span>
            <div>
              <h3>Nos escribes</h3>
              <p>Por WhatsApp nos dices qué se te antoja, para cuántos y para cuándo.</p>
            </div>
          </li>
          <li className={styles.step}>
            <span>2</span>
            <div>
              <h3>Lo preparamos</h3>
              <p>Masas, rellenos y cubiertas salen en la cantidad del pedido, no de más.</p>
            </div>
          </li>
          <li className={styles.step}>
            <span>3</span>
            <div>
              <h3>Lo horneamos</h3>
              <p>Si pide unos minutos más, se queda. No apuramos un brownie ni una galleta.</p>
            </div>
          </li>
          <li className={styles.step}>
            <span>4</span>
            <div>
              <h3>Lo empacamos</h3>
              <p>Caja, bolsa o tag, y te avisamos cuando está listo para pasar o para regalar.</p>
            </div>
          </li>
        </ol>
      </section>

      <div className={styles.actions}>
        <Link href="/menu" className="dp-btn dp-btn-teal">
          Ver el menú
        </Link>
        <Link href="/contacto" className="dp-btn dp-btn-orange">
          Hacer un pedido
        </Link>
      </div>
    </article>
  );
}
