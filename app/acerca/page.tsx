import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Nuestra Historia",
  description:
    "Conoce la historia de Don Pionono, un negocio familiar de panadería y repostería nacido en 2001 en Santa Ana.",
};

export default function AboutPage() {
  return (
    <article className="container">
      <PageHeader
        eyebrow="La casa"
        title="Nuestra Historia"
        lead="Una historia familiar que comenzó en 2001 y que, desde entonces, sigue creciendo alrededor del pan, la repostería y el cariño por lo que hacemos."
      />

      <div className={styles.story}>
        <p>
          Don Pionono tiene sus raíces en un negocio familiar que nació en 2001, después del terremoto del 13 de enero.
          Lo que comenzó como una pequeña panadería y repostería familiar, con pan tradicional y una variedad de
          productos horneados, poco a poco se convirtió en mucho más.
        </p>
        <p>
          Con el paso de los años, nuestro trabajo comenzó a llegar a más personas. Recibimos pedidos para distribuir
          nuestros productos en diferentes tiendas locales y seguimos creciendo, aprendiendo y perfeccionando cada
          receta.
        </p>
        <p>
          Después de más de dos décadas de experiencia en panadería y repostería, decidimos darle un nombre a todo ese
          camino: Don Pionono.
        </p>
        <p>
          Hoy somos un negocio familiar ubicado en el departamento de Santa Ana, donde seguimos compartiendo con las
          familias pan de calidad, elaborado con recetas propias que hemos mejorado y cuidado a lo largo de los años.
        </p>
        <p>
          Actualmente puedes encontrarnos en PedidosYa para entregas en Santa Ana y también realizar tus pedidos
          directamente por WhatsApp.
        </p>
      </div>

      <blockquote className={styles.quote}>
        <p>Más de dos décadas de tradición, dedicación y sabor familiar.</p>
      </blockquote>

      <section className={styles.section} aria-labelledby="filosofia">
        <h2 id="filosofia">Lo que nos importa</h2>
        <ul className={styles.values}>
          <li className={styles.value}>
            <h3>Ingredientes claros</h3>
            <p>
              Buscamos ingredientes de calidad para crear sabores únicos y especiales. Porque creemos que lo bueno comienza desde la elección de cada ingrediente.
            </p>
          </li>
          <li className={styles.value}>
            <h3>Recetas con historia</h3>
            <p>
              Cada receta guarda años de experiencia, tradición familiar y pequeños detalles que hemos perfeccionado con el tiempo.
            </p>
          </li>
          <li className={styles.value}>
            <h3>Empaque con cariño</h3>
            <p>
              Nos encanta cuidar cada detalle para que tu pedido llegue tan especial como el momento en que decides compartirlo.
            </p>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="proceso">
        <h2 id="proceso">Cómo sale un pedido</h2>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span>1</span>
            <div>
              <h3>Haces tu pedido</h3>
              <p>
                Puedes elegir tus favoritos directamente desde nuestro menú en PedidosYa. ¿Tienes algo especial en mente? Escríbenos por WhatsApp y cuéntanos qué se te antoja, para cuántas personas y para cuándo lo necesitas.
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span>2</span>
            <div>
              <h3>Lo preparamos</h3>
              <p>
                Preparamos nuestras mezclas, masas y rellenos, cuidando cada detalle para que disfrutes productos frescos y recién hechos.
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span>3</span>
            <div>
              <h3>Lo horneamos</h3>
              <p>
                Cada producto tiene su propio tiempo de horneado para lograr ese sabor, textura y aroma que tanto disfrutas.
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span>4</span>
            <div>
              <h3>Lo empacamos</h3>
              <p>
                Preparamos cada pedido con el empaque adecuado y lo dejamos listo para que llegue hasta ti y puedas disfrutarlo.
              </p>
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
