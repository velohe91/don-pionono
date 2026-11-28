export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Precio en dólares estadounidenses. */
  price: number;
  /** Ruta pública, por ejemplo /images/galletas.png */
  image: string;
  imageAlt: string;
  category: string;
  /** Sale también en "Los más pedidos" del inicio. */
  featured?: boolean;
  /** Etiqueta corta sobre la foto, por ejemplo "Para regalar". */
  highlight?: string;
};
