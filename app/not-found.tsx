import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container not-found">
      <p className="eyebrow">404</p>
      <h1>Esta página no está en el menú</h1>
      <p>El enlace se fue al horno. Vuelve al inicio y elige un postre.</p>
      <Link href="/" className="dp-btn dp-btn-teal">
        Volver al inicio
      </Link>
    </div>
  );
}
